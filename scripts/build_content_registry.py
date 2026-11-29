#!/usr/bin/env python3
"""
Build Unified Content Registry & Minified Index for EcrioniX (Stage 2)
Source of Truth: ECRIONIX_URL_MIGRATION_MATRIX.csv (1,157 pages)
Enriched from:
  - Physical HTML files (<title>, <meta description>, <canonical>)
  - assets/ecrionix-catalog.json
  - assets/learning-paths-data.js
  - assets/problems-catalog.js (extracts problem metadata, NEVER solutions)
Generates:
  - assets/content-registry.json
  - assets/content-index.min.json
  - assets/registry/*.json (discipline and pillar chunks)
"""

import os
import sys
import csv
import json
import re

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
MATRIX_CSV = os.path.join(ROOT_DIR, 'ECRIONIX_URL_MIGRATION_MATRIX.csv')
CATALOG_JSON = os.path.join(ROOT_DIR, 'assets', 'ecrionix-catalog.json')
PROBLEMS_JS = os.path.join(ROOT_DIR, 'assets', 'problems-catalog.js')
REGISTRY_DIR = os.path.join(ROOT_DIR, 'assets', 'registry')

os.makedirs(REGISTRY_DIR, exist_ok=True)

def clean_text(t):
    if not t:
        return ''
    t = re.sub(r'<(script|style).*?>.*?</\1>', ' ', t, flags=re.DOTALL | re.IGNORECASE)
    t = re.sub(r'<[^>]+>', ' ', t)
    t = re.sub(r'\s+', ' ', t).strip()
    return t

def extract_html_metadata(full_path):
    title = ''
    meta_desc = ''
    canonical = ''
    try:
        with open(full_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read(4000)
        tm = re.search(r'<title[^>]*>(.*?)</title>', content, re.IGNORECASE | re.DOTALL)
        if tm:
            title = clean_text(tm.group(1))

        dm = re.search(r'<meta\s+name=[\'"]description[\'"]\s+content=[\'"](.*?)[\'"]', content, re.IGNORECASE | re.DOTALL)
        if not dm:
            dm = re.search(r'<meta\s+content=[\'"](.*?)[\'"]\s+name=[\'"]description[\'"]', content, re.IGNORECASE | re.DOTALL)
        if dm:
            meta_desc = dm.group(1).strip()

        cm = re.search(r'<link\s+rel=[\'"]canonical[\'"]\s+href=[\'"](.*?)[\'"]', content, re.IGNORECASE | re.DOTALL)
        if not cm:
            cm = re.search(r'<link\s+href=[\'"](.*?)[\'"]\s+rel=[\'"]canonical[\'"]', content, re.IGNORECASE | re.DOTALL)
        if cm:
            canonical = cm.group(1).strip()
    except Exception as e:
        pass
    return title, meta_desc, canonical

def parse_problems_metadata():
    """Extract problem metadata without solution code."""
    problems_map = {}
    if not os.path.exists(PROBLEMS_JS):
        return problems_map

    with open(PROBLEMS_JS, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()

    # Split roughly by problem boundaries
    blocks = re.split(r'\{\s*[\'"]slug[\'"]\s*:', content)
    for b in blocks[1:]:
        s_m = re.match(r'^\s*[\'"]([^\'"]+)[\'"]', b)
        if not s_m:
            continue
        slug = s_m.group(1)
        
        t_m = re.search(r'[\'"]title[\'"]\s*:\s*[\'"]([^\'"]+)[\'"]', b)
        title = t_m.group(1) if t_m else slug
        
        d_m = re.search(r'[\'"]difficulty[\'"]\s*:\s*[\'"]([^\'"]+)[\'"]', b)
        difficulty = d_m.group(1) if d_m else 'Intermediate'
        
        c_m = re.search(r'[\'"]category[\'"]\s*:\s*[\'"]([^\'"]+)[\'"]', b)
        category = c_m.group(1) if c_m else 'Verilog'
        
        tr_m = re.search(r'[\'"]track[\'"]\s*:\s*[\'"]([^\'"]+)[\'"]', b)
        track = tr_m.group(1) if tr_m else 'RTL'

        desc_m = re.search(r'[\'"]description[\'"]\s*:\s*[\'"]([^\'"]+)[\'"]', b)
        description = desc_m.group(1) if desc_m else f"Solve the {title} problem on EcrioniX."

        problems_map[slug] = {
            'slug': slug,
            'title': title,
            'difficulty': difficulty,
            'category': category,
            'track': track,
            'description': description
        }
    return problems_map

def generate_unique_id(pillar, discipline, url, seen_ids):
    # Derive a clean kebab slug from URL
    u_clean = url.strip('/').replace('/', '-')
    if not u_clean:
        u_clean = 'home'

    pillar_prefix_map = {
        'LEARN': 'lrn',
        'PRACTICE': 'prc',
        'BUILD': 'bld',
        'EXPLORE': 'exp',
        'RESOURCES': 'res',
        'SYSTEM': 'sys'
    }
    p_pref = pillar_prefix_map.get(pillar, 'gen')
    base_id = f"{p_pref}-{u_clean}"
    # shorten if overly long
    base_id = re.sub(r'--+', '-', base_id)
    base_id = re.sub(r'[^a-zA-Z0-9_-]', '', base_id).lower()

    unique_id = base_id
    counter = 2
    while unique_id in seen_ids:
        unique_id = f"{base_id}-{counter}"
        counter += 1
    seen_ids.add(unique_id)
    return unique_id

def main():
    print("=" * 70)
    print("BUILDING UNIFIED CONTENT REGISTRY & DISCIPLINE CHUNKS (STAGE 2)")
    print("=" * 70)

    # 1. Load legacy catalog for fallback metadata
    legacy_catalog = {}
    if os.path.exists(CATALOG_JSON):
        try:
            with open(CATALOG_JSON, 'r', encoding='utf-8') as f:
                cat_list = json.load(f)
                for item in cat_list:
                    u = item.get('url', '')
                    if u:
                        legacy_catalog[u] = item
            print(f"[INFO] Loaded {len(legacy_catalog)} items from legacy assets/ecrionix-catalog.json")
        except Exception as e:
            print(f"[WARN] Error loading legacy catalog: {e}")

    # 2. Load problems metadata (NO solutions!)
    problems_meta = parse_problems_metadata()
    print(f"[INFO] Loaded metadata for {len(problems_meta)} coding problems from assets/problems-catalog.js")

    # 3. Read ECRIONIX_URL_MIGRATION_MATRIX.csv
    if not os.path.exists(MATRIX_CSV):
        print(f"[FAIL] Missing migration matrix: {MATRIX_CSV}")
        sys.exit(1)

    matrix_rows = []
    with open(MATRIX_CSV, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            matrix_rows.append(row)

    total_pages = len(matrix_rows)
    print(f"[INFO] Processing {total_pages} pages from ECRIONIX_URL_MIGRATION_MATRIX.csv")

    seen_ids = set()
    seen_urls = set()
    full_registry_items = []
    compact_index_items = []

    # Discipline chunk containers
    chunks = {
        'learn-sta': [],
        'learn-cdc': [],
        'learn-rtl': [],
        'learn-verilog': [],
        'learn-systemverilog': [],
        'learn-digital-electronics': [],
        'learn-physical-design': [],
        'learn-dft': [],
        'learn-verification': [],
        'learn-ai-chips': [],
        'practice-problems': [],
        'practice-labs': [],
        'build-projects': [],
        'explore-semiconductors': [],
        'explore-architecture': [],
        'resources': []
    }

    for row in matrix_rows:
        rel_p = row['file_path']
        url = row['current_url']
        pillar = row['pillar']
        discipline = row['discipline']
        page_type = row['page_type']
        canon_target = row['canonical_target']
        action = row['action']

        if url in seen_urls:
            print(f"[FAIL] Duplicate URL detected in matrix: {url}")
            sys.exit(1)
        seen_urls.add(url)

        full_html_p = os.path.join(ROOT_DIR, rel_p)
        real_title, real_desc, real_canon = extract_html_metadata(full_html_p)

        # Fallback to legacy catalog metadata
        leg = legacy_catalog.get(url, {})
        title = real_title or leg.get('title') or os.path.basename(rel_p)
        desc = real_desc or leg.get('desc') or f"Explore {title} on EcrioniX."
        canonical = canon_target or real_canon or f"https://ecrionix.org{url}"
        difficulty = leg.get('difficulty') or ('Beginner' if 'intro' in url or '01' in url else ('Advanced' if 'mcmm' in url or 'aocv' in url else 'Intermediate'))
        
        # Determine slug
        slug = url.strip('/').split('/')[-1] if url != '/' else 'home'
        if not slug:
            slug = 'home'

        unique_id = generate_unique_id(pillar, discipline, url, seen_ids)

        # Check problem metadata if problem page
        prob_data = None
        if pillar == 'PRACTICE' and discipline == 'Verilog Practice' and page_type == 'Coding Problem':
            prob_slug = slug
            if prob_slug in problems_meta:
                prob_data = problems_meta[prob_slug]
                title = prob_data['title']
                difficulty = prob_data['difficulty']

        # Determine indexability
        indexable = (action != 'EXCLUDE') and ('robots' not in desc.lower()) and (rel_p != '404.html') and (rel_p != 'offline.html')

        # Full registry item matching ECRIONIX_MASTER_CONTENT_REGISTRY_DESIGN.md
        registry_item = {
            'id': unique_id,
            'slug': slug,
            'url': url,
            'title': title,
            'pillar': pillar,
            'discipline': discipline,
            'level': difficulty,
            'type': page_type,
            'prerequisites': [],
            'relatedLabs': [],
            'relatedProblems': [],
            'seo': {
                'title': title if 'EcrioniX' in title else f"{title} | EcrioniX",
                'metaDescription': desc,
                'canonical': canonical,
                'indexable': indexable
            }
        }

        # Add cross references
        if 'cdc' in url or 'fifo' in url:
            registry_item['relatedLabs'].append('/labs/fifo-visualizer/')
            registry_item['relatedProblems'].append('fifo-async')
        elif 'sta' in url:
            registry_item['relatedLabs'].append('/tools/sta-slack-calculator/')
        elif 'chiplet' in url or 'ucie' in url:
            registry_item['relatedLabs'].append('/labs/ucie-chiplet-explorer/')
        elif 'mosfet' in url or 'transistor' in url:
            registry_item['relatedLabs'].append('/labs/3d-mosfet-explorer/')

        full_registry_items.append(registry_item)

        # Compact index item (only necessary fields for fast search)
        compact_index_items.append({
            'id': unique_id,
            'title': title,
            'url': url,
            'pillar': pillar,
            'discipline': discipline,
            'level': difficulty,
            'type': page_type,
            'indexable': indexable
        })

        # Assign to discipline/pillar chunk
        u_low = url.lower()
        if pillar == 'LEARN':
            if 'sta' in u_low:
                chunks['learn-sta'].append(registry_item)
            elif 'clock-domain-crossing' in u_low or 'cdc' in u_low:
                chunks['learn-cdc'].append(registry_item)
            elif 'rtl' in u_low:
                chunks['learn-rtl'].append(registry_item)
            elif 'verilog' in u_low and 'system' not in u_low:
                chunks['learn-verilog'].append(registry_item)
            elif 'systemverilog' in u_low:
                chunks['learn-systemverilog'].append(registry_item)
            elif 'digital-electronics' in u_low:
                chunks['learn-digital-electronics'].append(registry_item)
            elif 'physical-design' in u_low:
                chunks['learn-physical-design'].append(registry_item)
            elif 'dft' in u_low:
                chunks['learn-dft'].append(registry_item)
            elif 'verification' in u_low:
                chunks['learn-verification'].append(registry_item)
            elif 'ai-chip' in u_low:
                chunks['learn-ai-chips'].append(registry_item)
            else:
                chunks['learn-rtl'].append(registry_item)
        elif pillar == 'PRACTICE':
            if discipline == 'Verilog Practice' and page_type == 'Coding Problem':
                # Strip solutions! Keep metadata only
                prob_entry = {
                    'id': unique_id,
                    'slug': slug,
                    'url': url,
                    'title': title,
                    'difficulty': difficulty,
                    'discipline': discipline,
                    'description': prob_data['description'] if prob_data else desc
                }
                chunks['practice-problems'].append(prob_entry)
            else:
                chunks['practice-labs'].append(registry_item)
        elif pillar == 'BUILD':
            chunks['build-projects'].append(registry_item)
        elif pillar == 'EXPLORE':
            if 'semiconductor' in u_low or 'finfet' in u_low or 'transistor' in u_low or 'silicon' in u_low:
                chunks['explore-semiconductors'].append(registry_item)
            else:
                chunks['explore-architecture'].append(registry_item)
        elif pillar == 'RESOURCES':
            chunks['resources'].append(registry_item)

    # 4. Write assets/content-registry.json
    full_registry_path = os.path.join(ROOT_DIR, 'assets', 'content-registry.json')
    with open(full_registry_path, 'w', encoding='utf-8') as f:
        json.dump({
            '$schema': 'https://ecrionix.org/schemas/content-registry-v1.json',
            'version': '1.0.0',
            'totalItems': len(full_registry_items),
            'items': full_registry_items
        }, f, indent=2)

    # 5. Write assets/content-index.min.json (compact minified)
    compact_index_path = os.path.join(ROOT_DIR, 'assets', 'content-index.min.json')
    with open(compact_index_path, 'w', encoding='utf-8') as f:
        json.dump(compact_index_items, f, separators=(',', ':'))

    # 6. Write chunks to assets/registry/
    for chunk_name, chunk_items in chunks.items():
        chunk_file = os.path.join(REGISTRY_DIR, f"{chunk_name}.json")
        with open(chunk_file, 'w', encoding='utf-8') as f:
            json.dump({
                'chunk': chunk_name,
                'total': len(chunk_items),
                'items': chunk_items
            }, f, indent=2)

    # Report sizes
    reg_size = os.path.getsize(full_registry_path) / 1024.0
    idx_size = os.path.getsize(compact_index_path) / 1024.0
    print(f"[SUCCESS] Generated {full_registry_path} ({reg_size:.1f} KB, {len(full_registry_items)} items)")
    print(f"[SUCCESS] Generated {compact_index_path} ({idx_size:.1f} KB, {len(compact_index_items)} items)")
    for chunk_name in sorted(chunks.keys()):
        cf = os.path.join(REGISTRY_DIR, f"{chunk_name}.json")
        c_sz = os.path.getsize(cf) / 1024.0
        print(f"  Chunk: assets/registry/{chunk_name}.json ({c_sz:5.1f} KB, {len(chunks[chunk_name]):3d} items)")

if __name__ == '__main__':
    main()

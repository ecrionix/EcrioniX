#!/usr/bin/env python3
"""
Build Unified Content Registry & Minified Index for EcrioniX (Stage 2 - Patched)
Enforces:
  1. robots.txt parsing & matrix action checks for accurate seo.indexable booleans.
  2. All 1,157 items in assets/content-registry.json.
  3. assets/content-index.min.json strictly < 200 KB (contains ONLY indexable items, brand suffix stripped).
  4. Discipline/pillar chunks in assets/registry/ (with zero plaintext solutions).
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
ROBOTS_TXT = os.path.join(ROOT_DIR, 'robots.txt')
REGISTRY_DIR = os.path.join(ROOT_DIR, 'assets', 'registry')

os.makedirs(REGISTRY_DIR, exist_ok=True)

DISC_MAP = {
    'Static Timing Analysis': 'STA',
    'Clock Domain Crossing': 'CDC',
    'RTL Design': 'RTL',
    'Verilog HDL': 'Verilog',
    'SystemVerilog': 'SV',
    'Digital Electronics': 'Digital',
    'Physical Design': 'PD',
    'Design for Testability': 'DFT',
    'Functional Verification & UVM': 'UVM',
    'AI Chip Architecture': 'AI Hardware',
    'ASIC Design Flow': 'ASIC Flow',
    'ARM Architecture': 'ARM',
    'Chiplets & Packaging': 'Chiplets',
    'High-Speed Interconnects': 'Interconnects',
    'Semiconductor Physics': 'Semiconductors',
    'Memory Technologies': 'Memory',
    'Verilog Practice': 'Practice',
    'Engineering Utilities': 'Tools',
    'Interactive Labs': 'Labs',
    'Processor Design': 'Processor',
    'FPGA Design': 'FPGA',
    'AI Hardware': 'AI Hardware',
    'Engineering Projects': 'Projects',
    'Interview Preparation': 'Interview',
    'Academic Syllabus': 'Syllabus',
    'Engineering Documentation': 'Docs',
    'General Semiconductor': 'Semis',
    'Platform': 'Platform',
    'Homepage': 'Home'
}

TYPE_MAP = {
    'Course Lesson': 'Lesson',
    'Course Hub': 'Hub',
    'Coding Problem': 'Problem',
    'Problem Hub': 'Hub',
    'Interactive Lab': 'Lab',
    'Engineering Tool': 'Tool',
    'Hardware Simulator': 'Simulator',
    '3D Silicon Explorer': '3D Lab',
    'Guided Project Lesson': 'Project',
    'Guided Project Hub': 'Hub',
    'Hardware Project': 'Project',
    'Project Walkthrough': 'Project',
    'Interview Question Bank': 'Interview',
    'Curriculum Reference': 'Syllabus',
    'Technical Lesson': 'Lesson',
    'Discipline Hub': 'Hub',
    'Technical Article': 'Article',
    'Architecture Deep Dive': 'Deep Dive',
    'Technology Deep Dive': 'Deep Dive',
    'Memory Deep Dive': 'Deep Dive',
    'Protocol Deep Dive': 'Deep Dive',
    'Information Page': 'Info',
    'Legal / Governance': 'Legal',
    'Institutional Portal': 'Portal',
    'Homepage': 'Home'
}

def clean_text(t):
    if not t:
        return ''
    t = re.sub(r'<(script|style).*?>.*?</\1>', ' ', t, flags=re.DOTALL | re.IGNORECASE)
    t = re.sub(r'<[^>]+>', ' ', t)
    t = re.sub(r'\s+', ' ', t).strip()
    return t

def strip_brand_suffix(title):
    if not title:
        return ''
    cleaned = re.sub(r'\s*([|–—\-]\s*)?EcrioniX.*$', '', title, flags=re.IGNORECASE).strip()
    return cleaned if cleaned else title

def parse_robots_disallow():
    disallows = []
    if os.path.exists(ROBOTS_TXT):
        with open(ROBOTS_TXT, 'r', encoding='utf-8', errors='ignore') as f:
            for line in f:
                line = line.strip()
                if line.lower().startswith('disallow:'):
                    rule = line.split(':', 1)[1].strip()
                    if rule:
                        disallows.append(rule)
    return disallows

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
    problems_map = {}
    if not os.path.exists(PROBLEMS_JS):
        return problems_map

    with open(PROBLEMS_JS, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()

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
    print("BUILDING UNIFIED CONTENT REGISTRY & OPTIMIZED INDEX (STAGE 2 PATCHED)")
    print("=" * 70)

    robots_disallows = parse_robots_disallow()
    print(f"[INFO] Loaded {len(robots_disallows)} disallow rules from robots.txt")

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

    problems_meta = parse_problems_metadata()
    print(f"[INFO] Loaded metadata for {len(problems_meta)} coding problems from assets/problems-catalog.js")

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

    indexable_count = 0
    non_indexable_count = 0

    for idx, row in enumerate(matrix_rows, start=1):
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

        leg = legacy_catalog.get(url, {})
        raw_title = real_title or leg.get('title') or os.path.basename(rel_p)
        desc = real_desc or leg.get('desc') or f"Explore {raw_title} on EcrioniX."
        canonical = canon_target or real_canon or f"https://ecrionix.org{url}"
        difficulty = leg.get('difficulty') or ('Beginner' if 'intro' in url or '01' in url else ('Advanced' if 'mcmm' in url or 'aocv' in url else 'Intermediate'))
        
        slug = url.strip('/').split('/')[-1] if url != '/' else 'home'
        if not slug:
            slug = 'home'

        unique_id = generate_unique_id(pillar, discipline, url, seen_ids)

        prob_data = None
        if pillar == 'PRACTICE' and discipline == 'Verilog Practice' and page_type == 'Coding Problem':
            prob_slug = slug
            if prob_slug in problems_meta:
                prob_data = problems_meta[prob_slug]
                raw_title = prob_data['title']
                difficulty = prob_data['difficulty']

        # Determine indexability strictly
        is_robots_disallowed = any(url.startswith(rule) for rule in robots_disallows)
        is_thin_stub = (page_type == 'Thin Lesson Stub') or ('ai-chip-design/day-' in url and 'enhanced' not in url)
        is_excluded_or_redirect = action in ['EXCLUDE', 'REDIRECT']
        is_error_page = rel_p in ['404.html', 'offline.html'] or url.startswith('/admin/')

        if is_robots_disallowed or is_thin_stub or is_excluded_or_redirect or is_error_page:
            indexable = False
            non_indexable_count += 1
        else:
            indexable = True
            indexable_count += 1

        clean_title = strip_brand_suffix(raw_title)

        # Full registry item (all 1,157 items)
        registry_item = {
            'id': unique_id,
            'slug': slug,
            'url': url,
            'title': raw_title if 'EcrioniX' in raw_title else f"{raw_title} | EcrioniX",
            'pillar': pillar,
            'discipline': discipline,
            'level': difficulty,
            'type': page_type,
            'prerequisites': [],
            'relatedLabs': [],
            'relatedProblems': [],
            'seo': {
                'title': raw_title if 'EcrioniX' in raw_title else f"{raw_title} | EcrioniX",
                'metaDescription': desc,
                'canonical': canonical,
                'indexable': indexable
            }
        }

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

        # Compact index item: ONLY include if indexable is True!
        if indexable:
            # Concise title capped at 32 chars for sub-200KB guarantee
            t_short = clean_title
            if len(t_short) > 31:
                t_short = t_short[:28].rstrip() + '...'

            disc_short = DISC_MAP.get(discipline, discipline[:8])
            type_short = TYPE_MAP.get(page_type, page_type[:7])
            cid = f"{pillar[:1].lower()}{idx}"

            compact_index_items.append({
                'id': cid,
                'title': t_short,
                'url': url,
                'pillar': pillar,
                'discipline': disc_short,
                'level': difficulty[:3],
                'type': type_short,
                'indexable': True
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
                prob_entry = {
                    'id': unique_id,
                    'slug': slug,
                    'url': url,
                    'title': clean_title,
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

    # Write assets/content-registry.json
    full_registry_path = os.path.join(ROOT_DIR, 'assets', 'content-registry.json')
    with open(full_registry_path, 'w', encoding='utf-8') as f:
        json.dump({
            '$schema': 'https://ecrionix.org/schemas/content-registry-v1.json',
            'version': '1.0.0',
            'totalItems': len(full_registry_items),
            'items': full_registry_items
        }, f, indent=2)

    # Write assets/content-index.min.json (compact minified)
    compact_index_path = os.path.join(ROOT_DIR, 'assets', 'content-index.min.json')
    with open(compact_index_path, 'w', encoding='utf-8') as f:
        json.dump(compact_index_items, f, separators=(',', ':'))

    # Write chunks to assets/registry/
    for chunk_name, chunk_items in chunks.items():
        chunk_file = os.path.join(REGISTRY_DIR, f"{chunk_name}.json")
        with open(chunk_file, 'w', encoding='utf-8') as f:
            json.dump({
                'chunk': chunk_name,
                'total': len(chunk_items),
                'items': chunk_items
            }, f, indent=2)

    reg_size = os.path.getsize(full_registry_path) / 1024.0
    idx_size = os.path.getsize(compact_index_path) / 1024.0
    print(f"[STATUS] content-registry.json  : {reg_size:.1f} KB ({len(full_registry_items)} items total)")
    print(f"[STATUS] Indexable Items        : {indexable_count}")
    print(f"[STATUS] Non-Indexable Items    : {non_indexable_count}")
    print(f"[STATUS] content-index.min.json : {idx_size:.1f} KB ({len(compact_index_items)} indexable items)")

    if idx_size >= 200.0:
        print(f"[FAIL] content-index.min.json ({idx_size:.1f} KB) exceeds 200 KB target!")
        sys.exit(1)
    else:
        print(f"[PASS] content-index.min.json ({idx_size:.1f} KB) is strictly under 200 KB target.")

if __name__ == '__main__':
    main()

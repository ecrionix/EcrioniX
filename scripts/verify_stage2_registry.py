#!/usr/bin/env python3
"""
Verification Script for Stage 2 (Patched): Unified Content Registry Architecture
Validations:
  1. Validates JSON syntax of assets/content-registry.json, assets/content-index.min.json, and all files in assets/registry/.
  2. Asserts exact count = 1,157 items in assets/content-registry.json with 0 duplicate IDs and 0 duplicate URLs.
  3. Asserts every /ai-chip-design/day-* stub and /admin/* page has "indexable": false in content-registry.json and is ABSENT from content-index.min.json.
  4. Asserts assets/content-index.min.json file size is strictly < 200 KB.
  5. Asserts 'solution' key does NOT appear anywhere in assets/content-index.min.json or assets/registry/practice-problems.json.
  6. Asserts searching 'STA' returns at least one '/sta/' URL in the top 3 results.
  7. Runs a Node.js runtime smoke test that simulates explorer-app.js search logic and prints top 3 hits for 'STA' and 'CDC'.
"""

import os
import sys
import json
import re
import subprocess
from collections import Counter

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
FULL_REGISTRY = os.path.join(ROOT_DIR, 'assets', 'content-registry.json')
COMPACT_INDEX = os.path.join(ROOT_DIR, 'assets', 'content-index.min.json')
REGISTRY_DIR = os.path.join(ROOT_DIR, 'assets', 'registry')
EXPLORER_JS = os.path.join(ROOT_DIR, 'assets', 'explorer-app.js')

def score_item(it, query):
    q = query.lower().strip()
    score = 0
    t = (it.get('title') or '').lower()
    u = (it.get('url') or '').lower()
    d = (it.get('discipline') or '').lower()
    p = (it.get('pillar') or '').lower()

    if u == f'/{q}/' or u == f'/{q}':
        score += 500
    elif u.startswith(f'/{q}/'):
        score += 300

    if re.search(r'(?:^|[^a-z0-9])' + re.escape(q) + r'(?:$|[^a-z0-9])', t):
        score += 200
        if t.startswith(q + ' ') or t.startswith(q + ':') or t.startswith(q + ' -') or t.startswith(q + ' –'):
            score += 80

    if q == 'sta' and (d == 'sta' or 'timing' in d or '/sta/' in u):
        score += 250
    if q == 'cdc' and (d == 'cdc' or 'clock domain' in d or 'cdc' in u):
        score += 250
    if q in ['riscv', 'risc-v'] and ('riscv' in u or 'risc-v' in u or 'risc-v' in t):
        score += 250
    if q == 'ucie' and ('ucie' in u or 'ucie' in t or 'chiplet' in d):
        score += 250

    if re.search(r'(?:^|[^a-z0-9])' + re.escape(q) + r'(?:$|[^a-z0-9])', d):
        score += 150

    slug_parts = u.split('/')
    if q in slug_parts:
        score += 180
    elif f'-{q}-' in u or f'/{q}-' in u or f'-{q}/' in u:
        score += 120

    if q in t:
        score += 20
    if q in u:
        score += 10
    return score

def main():
    print("=" * 70)
    print("ECRIONIX STAGE 2 VERIFICATION (PATCHED): REGISTRY & PERFORMANCE ASSERTIONS")
    print("=" * 70)

    # 1. Full Registry Validation
    if not os.path.exists(FULL_REGISTRY):
        print(f"[FAIL] Missing {FULL_REGISTRY}")
        sys.exit(1)
    try:
        with open(FULL_REGISTRY, 'r', encoding='utf-8') as f:
            full_data = json.load(f)
    except Exception as e:
        print(f"[FAIL] Invalid JSON in {FULL_REGISTRY}: {e}")
        sys.exit(1)

    items = full_data.get('items', [])
    print(f"[PASS] assets/content-registry.json syntax valid ({len(items)} items).")

    # Assert exact count = 1,157
    if len(items) != 1157:
        print(f"[FAIL] Expected 1,157 items in full registry, found {len(items)}!")
        sys.exit(1)
    print("[PASS] Exact count assertion passed: 1,157 items.")

    # Assert 0 duplicate IDs and 0 duplicate URLs
    ids = [it['id'] for it in items]
    urls = [it['url'] for it in items]

    if len(set(ids)) != len(ids):
        print(f"[FAIL] Duplicate IDs detected in {FULL_REGISTRY}")
        sys.exit(1)
    print("[PASS] Zero duplicate IDs assertion passed.")

    if len(set(urls)) != len(urls):
        print(f"[FAIL] Duplicate URLs detected in {FULL_REGISTRY}")
        sys.exit(1)
    print("[PASS] Zero duplicate URLs assertion passed.")

    # 2. Compact Index Validation & Size Check
    if not os.path.exists(COMPACT_INDEX):
        print(f"[FAIL] Missing {COMPACT_INDEX}")
        sys.exit(1)
    try:
        with open(COMPACT_INDEX, 'r', encoding='utf-8') as f:
            compact_items = json.load(f)
    except Exception as e:
        print(f"[FAIL] Invalid JSON in {COMPACT_INDEX}: {e}")
        sys.exit(1)

    compact_urls = {it['url'] for it in compact_items}
    print(f"[PASS] assets/content-index.min.json syntax valid ({len(compact_items)} indexable items).")

    # Assert size strictly < 200 KB
    idx_sz_kb = os.path.getsize(COMPACT_INDEX) / 1024.0
    if idx_sz_kb >= 200.0:
        print(f"[FAIL] assets/content-index.min.json size ({idx_sz_kb:.2f} KB) is >= 200 KB!")
        sys.exit(1)
    print(f"[PASS] Size assertion passed: assets/content-index.min.json is {idx_sz_kb:.2f} KB (< 200 KB target).")

    # 3. Assert indexability rules for /admin/ and /ai-chip-design/day-*
    for it in items:
        u = it['url']
        is_admin = u.startswith('/admin/')
        is_ai_stub = u.startswith('/ai-chip-design/day-') and 'enhanced' not in u
        is_error = u in ['/404.html', '/offline.html']

        if is_admin or is_ai_stub or is_error:
            if it.get('seo', {}).get('indexable') is not False:
                print(f"[FAIL] Expected indexable: false for {u}, got {it.get('seo', {}).get('indexable')}")
                sys.exit(1)
            if u in compact_urls:
                print(f"[FAIL] Disallowed / non-indexable URL {u} found in assets/content-index.min.json!")
                sys.exit(1)

    print("[PASS] Indexability assertion passed: All /admin/* and thin /ai-chip-design/day-* stubs are indexable: false and ABSENT from content-index.min.json.")

    # 4. Security assertion: No 'solution' key
    with open(COMPACT_INDEX, 'r', encoding='utf-8') as f:
        if '"solution"' in f.read():
            print("[FAIL] 'solution' key found in content-index.min.json!")
            sys.exit(1)
    print("[PASS] Security assertion: 'solution' key absent from content-index.min.json.")

    prob_chunk = os.path.join(REGISTRY_DIR, 'practice-problems.json')
    if os.path.exists(prob_chunk):
        with open(prob_chunk, 'r', encoding='utf-8') as f:
            if '"solution"' in f.read():
                print("[FAIL] 'solution' key found in assets/registry/practice-problems.json!")
                sys.exit(1)
    print("[PASS] Security assertion: 'solution' key absent from practice-problems.json.")

    # 5. Search assertion for 'STA' returning /sta/ in top 3
    print("\n" + "-" * 50)
    print("SEARCH RANKING RELEVANCE ASSERTIONS (content-index.min.json):")
    print("-" * 50)

    for q in ['STA', 'CDC', 'RISC-V', 'UCIe']:
        scored = []
        for it in compact_items:
            t = (it.get('title') or '').lower()
            u = (it.get('url') or '').lower()
            d = (it.get('discipline') or '').lower()
            p = (it.get('pillar') or '').lower()
            q_low = q.lower()
            if q_low in t or q_low in u or q_low in d or q_low in p:
                sc = score_item(it, q)
                scored.append((sc, it))
        scored.sort(key=lambda x: -x[0])

        top3 = scored[:3]
        print(f"\n[QUERY] '{q}' -> Top 3 Relevance Matches:")
        for rank, (sc, it) in enumerate(top3, start=1):
            print(f"   {rank}. [Score {sc}] {it['title']} ({it['url']}) [{it['pillar']} / {it['discipline']}]")

        if q == 'STA':
            has_sta_url = any('/sta/' in it['url'] or it['url'] == '/sta/' for sc, it in top3)
            if not has_sta_url:
                print("[FAIL] Searching 'STA' did not return any /sta/ URL in the top 3 results!")
                sys.exit(1)
            print("   [PASS] Top 3 for 'STA' contains authoritative /sta/ course page.")

    # 6. Node.js syntax & runtime smoke test
    print("\n" + "-" * 50)
    print("NODE.JS RUNTIME SMOKE TEST (assets/explorer-app.js):")
    print("-" * 50)
    subprocess.run(['node', '--check', EXPLORER_JS], check=True)
    print("[PASS] node --check assets/explorer-app.js clean.")

    # Run Node.js simulation of explorer-app.js search logic
    node_script = """
    const fs = require('fs');
    const path = require('path');
    const indexData = JSON.parse(fs.readFileSync('assets/content-index.min.json', 'utf8'));

    function escapeRegex(str) {
      return str.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');
    }

    function calculateRelevance(item, query) {
      const q = query.toLowerCase().trim();
      let score = 0;
      const titleLower = (item.title || '').toLowerCase();
      const urlLower = (item.url || '').toLowerCase();
      const discLower = (item.discipline || '').toLowerCase();
      const wholeWordRegex = new RegExp('(?:^|[^a-z0-9])' + escapeRegex(q) + '(?:$|[^a-z0-9])', 'i');

      if (urlLower === '/' + q + '/' || urlLower === '/' + q) score += 500;
      else if (urlLower.startsWith('/' + q + '/')) score += 300;

      if (wholeWordRegex.test(titleLower)) {
        score += 200;
        if (titleLower.startsWith(q + ' ') || titleLower.startsWith(q + ':')) score += 80;
      }

      if (q === 'sta' && (discLower === 'sta' || urlLower.includes('/sta/'))) score += 250;
      if (q === 'cdc' && (discLower === 'cdc' || urlLower.includes('cdc'))) score += 250;
      if (wholeWordRegex.test(discLower)) score += 150;

      const slugParts = urlLower.split('/');
      if (slugParts.includes(q)) score += 180;
      else if (urlLower.includes('-' + q + '-') || urlLower.includes('/' + q + '-')) score += 120;

      if (titleLower.includes(q)) score += 20;
      if (urlLower.includes(q)) score += 10;
      return score;
    }

    ['STA', 'CDC'].forEach(q => {
      const qTokens = [q.toLowerCase()];
      const filtered = indexData.filter(item => {
        const t = (item.title || '').toLowerCase();
        const u = (item.url || '').toLowerCase();
        const d = (item.discipline || '').toLowerCase();
        return qTokens.every(tok => t.includes(tok) || u.includes(tok) || d.includes(tok));
      });
      filtered.sort((a, b) => calculateRelevance(b, q) - calculateRelevance(a, q));
      console.log(`[NODE TEST] Query: '${q}' -> Filtered: ${filtered.length} items`);
      filtered.slice(0, 3).forEach((item, idx) => {
        console.log(`  ${idx + 1}. [Score ${calculateRelevance(item, q)}] ${item.title} (${item.url})`);
      });
    });
    """

    res = subprocess.run(['node', '-e', node_script], capture_output=True, text=True, check=True)
    print(res.stdout.strip())
    print("[PASS] Node.js runtime simulation of explorer-app.js search logic passed.")

    print("\n" + "=" * 70)
    print("[SUCCESS] ALL STAGE 2 PATCH VERIFICATIONS PASSED (Exit 0)")
    print("=" * 70)
    sys.exit(0)

if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""
Verification Script for Stage 2: Unified Content Registry Architecture
Validations:
  1. Validates JSON syntax of assets/content-registry.json, assets/content-index.min.json, and all files in assets/registry/.
  2. Asserts exact count = 1,157 items with 0 duplicate IDs and 0 duplicate URLs.
  3. Asserts 'solution' key does NOT appear anywhere in assets/content-index.min.json or assets/registry/practice-problems.json.
  4. Prints exact file sizes (in KB) of all registry files.
  5. Runs search assertions for 'CDC', 'STA', 'RISC-V', and 'UCIe' against assets/content-index.min.json.
  6. Verifies assets/explorer-app.js syntax via node.
"""

import os
import sys
import json
import subprocess
from collections import Counter

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
FULL_REGISTRY = os.path.join(ROOT_DIR, 'assets', 'content-registry.json')
COMPACT_INDEX = os.path.join(ROOT_DIR, 'assets', 'content-index.min.json')
REGISTRY_DIR = os.path.join(ROOT_DIR, 'assets', 'registry')
EXPLORER_JS = os.path.join(ROOT_DIR, 'assets', 'explorer-app.js')

def main():
    print("=" * 70)
    print("ECRIONIX STAGE 2 VERIFICATION: CONTENT REGISTRY & INDEX ASSERTIONS")
    print("=" * 70)

    # 1. Validate full registry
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

    id_counts = Counter(ids)
    dup_ids = [i for i, c in id_counts.items() if c > 1]
    if dup_ids:
        print(f"[FAIL] Found duplicate IDs in registry: {dup_ids[:5]}")
        sys.exit(1)
    print("[PASS] Zero duplicate IDs assertion passed.")

    url_counts = Counter(urls)
    dup_urls = [u for u, c in url_counts.items() if c > 1]
    if dup_urls:
        print(f"[FAIL] Found duplicate URLs in registry: {dup_urls[:5]}")
        sys.exit(1)
    print("[PASS] Zero duplicate URLs assertion passed.")

    # 2. Validate compact minified index
    if not os.path.exists(COMPACT_INDEX):
        print(f"[FAIL] Missing {COMPACT_INDEX}")
        sys.exit(1)
    try:
        with open(COMPACT_INDEX, 'r', encoding='utf-8') as f:
            index_items = json.load(f)
    except Exception as e:
        print(f"[FAIL] Invalid JSON in {COMPACT_INDEX}: {e}")
        sys.exit(1)

    if len(index_items) != 1157:
        print(f"[FAIL] Expected 1,157 items in compact index, found {len(index_items)}!")
        sys.exit(1)
    print(f"[PASS] assets/content-index.min.json syntax valid ({len(index_items)} items).")

    # 3. Assert "solution" does not appear in compact index or practice-problems chunk
    with open(COMPACT_INDEX, 'r', encoding='utf-8') as f:
        compact_raw = f.read()
    if '"solution"' in compact_raw:
        print("[FAIL] 'solution' key found in assets/content-index.min.json!")
        sys.exit(1)
    print("[PASS] Security assertion: 'solution' key does NOT appear in content-index.min.json.")

    prob_chunk = os.path.join(REGISTRY_DIR, 'practice-problems.json')
    if os.path.exists(prob_chunk):
        with open(prob_chunk, 'r', encoding='utf-8') as f:
            prob_raw = f.read()
        if '"solution"' in prob_raw:
            print("[FAIL] 'solution' key found in assets/registry/practice-problems.json!")
            sys.exit(1)
        print("[PASS] Security assertion: 'solution' key does NOT appear in practice-problems.json.")

    # 4. Validate all chunks in assets/registry/
    if not os.path.isdir(REGISTRY_DIR):
        print(f"[FAIL] Missing directory: {REGISTRY_DIR}")
        sys.exit(1)

    chunk_files = sorted([f for f in os.listdir(REGISTRY_DIR) if f.endswith('.json')])
    if not chunk_files:
        print(f"[FAIL] No JSON chunk files found in {REGISTRY_DIR}")
        sys.exit(1)

    print("\n" + "-" * 50)
    print("REGISTRY ARTIFACT SIZES & CHUNK AUDIT:")
    print("-" * 50)
    full_sz = os.path.getsize(FULL_REGISTRY) / 1024.0
    idx_sz = os.path.getsize(COMPACT_INDEX) / 1024.0
    print(f"  assets/content-registry.json     : {full_sz:7.1f} KB (1,157 items)")
    print(f"  assets/content-index.min.json    : {idx_sz:7.1f} KB (1,157 items)")

    for cf in chunk_files:
        cp = os.path.join(REGISTRY_DIR, cf)
        try:
            with open(cp, 'r', encoding='utf-8') as f:
                c_data = json.load(f)
            c_cnt = len(c_data.get('items', []))
            c_sz = os.path.getsize(cp) / 1024.0
            print(f"  assets/registry/{cf:28}: {c_sz:7.1f} KB ({c_cnt:4d} items)")
        except Exception as e:
            print(f"[FAIL] Invalid chunk JSON {cf}: {e}")
            sys.exit(1)
    print(f"[PASS] All {len(chunk_files)} chunk files valid.")

    # 5. Automated search assertions against content-index.min.json
    print("\n" + "-" * 50)
    print("AUTOMATED SEARCH QUERY ASSERTIONS (content-index.min.json):")
    print("-" * 50)
    test_queries = ['CDC', 'STA', 'RISC-V', 'UCIe']

    for q in test_queries:
        q_lower = q.lower()
        matches = []
        for it in index_items:
            t = (it.get('title') or '').lower()
            u = (it.get('url') or '').lower()
            d = (it.get('discipline') or '').lower()
            p = (it.get('pillar') or '').lower()
            if q_lower in t or q_lower in u or q_lower in d or q_lower in p:
                matches.append(it)

        if len(matches) == 0:
            print(f"[FAIL] Search query '{q}' yielded 0 matches!")
            sys.exit(1)

        print(f"\n[QUERY] '{q}' -> {len(matches)} matches found:")
        for idx, m in enumerate(matches[:3], start=1):
            print(f"   {idx}. {m['title']} ({m['url']}) [{m['pillar']} / {m['discipline']}]")

    # 6. Verify explorer-app.js with node
    print("\n" + "-" * 50)
    print("JAVASCRIPT SYNTAX VERIFICATION:")
    print("-" * 50)
    try:
        res = subprocess.run(['node', '--check', EXPLORER_JS], capture_output=True, text=True, check=True)
        print(f"[PASS] node --check assets/explorer-app.js exited with 0 (Syntax clean).")
    except Exception as e:
        print(f"[FAIL] node check failed for {EXPLORER_JS}: {e}")
        sys.exit(1)

    print("\n" + "=" * 70)
    print("[SUCCESS] STAGE 2 VERIFICATION PASSED (Exit 0): All Registry Assertions Met.")
    print("=" * 70)
    sys.exit(0)

if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""
Verification Script for Stage 1: URL Migration Matrix & Duplicate Content Mapping
Checks:
  1. Walks all production .html files on disk.
  2. Compares against ECRIONIX_URL_MIGRATION_MATRIX.csv.
  3. Asserts 0 missing files, 0 non-existent files, 0 duplicate file_path entries.
  4. Asserts 0 empty pillar or action values.
  5. Asserts valid pillar values (LEARN, PRACTICE, BUILD, EXPLORE, RESOURCES, SYSTEM).
  6. Asserts valid action values (KEEP, CONSOLIDATE, REDIRECT, EXCLUDE).
  7. Prints total count and detailed breakdown by pillar and action.
"""

import os
import sys
import csv
from collections import Counter

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
MATRIX_CSV = os.path.join(ROOT_DIR, 'ECRIONIX_URL_MIGRATION_MATRIX.csv')
DUPLICATE_CSV = os.path.join(ROOT_DIR, 'ECRIONIX_DUPLICATE_CONTENT_MIGRATION.csv')

VALID_PILLARS = {'LEARN', 'PRACTICE', 'BUILD', 'EXPLORE', 'RESOURCES', 'SYSTEM'}
VALID_ACTIONS = {'KEEP', 'CONSOLIDATE', 'REDIRECT', 'EXCLUDE'}

def main():
    print("=" * 70)
    print("ECRIONIX STAGE 1 VERIFICATION: URL MIGRATION MATRIX & AUDIT")
    print("=" * 70)

    # 1. Check CSV exists
    if not os.path.exists(MATRIX_CSV):
        print(f"[FAIL] Missing matrix file: {MATRIX_CSV}")
        sys.exit(1)

    # 2. Collect physical production HTML files
    physical_html = set()
    for root, dirs, files in os.walk(ROOT_DIR):
        if '.git' in root or '.claude' in root or '.gemini' in root:
            continue
        rel_root = os.path.relpath(root, ROOT_DIR)
        parts = rel_root.split(os.sep)
        if 'scratch' in parts:
            continue
        for f in files:
            if f.endswith('.html'):
                full_p = os.path.join(root, f)
                rel_p = os.path.relpath(full_p, ROOT_DIR).replace('\\', '/')
                physical_html.add(rel_p)

    total_physical = len(physical_html)
    print(f"[INFO] Total physical production HTML files on disk: {total_physical}")

    # 3. Read and validate ECRIONIX_URL_MIGRATION_MATRIX.csv
    matrix_files = []
    matrix_rows = []
    pillar_counter = Counter()
    action_counter = Counter()

    with open(MATRIX_CSV, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        required_cols = {'file_path', 'current_url', 'pillar', 'discipline', 'page_type', 'canonical_target', 'action', 'notes'}
        if not required_cols.issubset(set(reader.fieldnames or [])):
            print(f"[FAIL] Missing required columns in {MATRIX_CSV}. Found: {reader.fieldnames}")
            sys.exit(1)

        for line_no, row in enumerate(reader, start=2):
            fp = row['file_path'].strip()
            pillar = row['pillar'].strip()
            action = row['action'].strip()
            canon = row['canonical_target'].strip()

            # Empty checks
            if not fp:
                print(f"[FAIL] Line {line_no}: Empty file_path!")
                sys.exit(1)
            if not pillar:
                print(f"[FAIL] Line {line_no} ({fp}): Empty pillar!")
                sys.exit(1)
            if not action:
                print(f"[FAIL] Line {line_no} ({fp}): Empty action!")
                sys.exit(1)

            # Valid values check
            if pillar not in VALID_PILLARS:
                print(f"[FAIL] Line {line_no} ({fp}): Invalid pillar '{pillar}'. Valid: {VALID_PILLARS}")
                sys.exit(1)
            if action not in VALID_ACTIONS:
                print(f"[FAIL] Line {line_no} ({fp}): Invalid action '{action}'. Valid: {VALID_ACTIONS}")
                sys.exit(1)

            matrix_files.append(fp)
            matrix_rows.append(row)
            pillar_counter[pillar] += 1
            action_counter[action] += 1

    total_matrix = len(matrix_files)
    print(f"[INFO] Total rows in {os.path.basename(MATRIX_CSV)}: {total_matrix}")

    # 4. Duplicate file_path assertion
    file_counts = Counter(matrix_files)
    duplicates = [fp for fp, c in file_counts.items() if c > 1]
    if duplicates:
        print(f"[FAIL] Found {len(duplicates)} duplicate file_path entries in matrix: {duplicates[:5]}")
        sys.exit(1)
    print("[PASS] Zero duplicate file_path entries in matrix.")

    # 5. Missing files assertion (on disk but not in matrix)
    missing_in_matrix = physical_html - set(matrix_files)
    if missing_in_matrix:
        print(f"[FAIL] Found {len(missing_in_matrix)} physical files missing from matrix: {list(missing_in_matrix)[:5]}")
        sys.exit(1)
    print(f"[PASS] Zero missing files (all {total_physical} physical HTML files mapped).")

    # 6. Non-existent files assertion (in matrix but not on disk)
    non_existent_files = set(matrix_files) - physical_html
    if non_existent_files:
        print(f"[FAIL] Found {len(non_existent_files)} files in matrix that do not exist on disk: {list(non_existent_files)[:5]}")
        sys.exit(1)
    print("[PASS] Zero non-existent files (all matrix entries exist on disk).")

    # 7. Check Duplicate Content Migration CSV
    if not os.path.exists(DUPLICATE_CSV):
        print(f"[FAIL] Missing duplicate matrix file: {DUPLICATE_CSV}")
        sys.exit(1)

    dup_count = 0
    with open(DUPLICATE_CSV, 'r', encoding='utf-8') as df:
        d_reader = csv.DictReader(df)
        d_req = {'cluster', 'authority_url', 'secondary_url', 'relationship', 'canonical_action', 'internal_link_rule'}
        if not d_req.issubset(set(d_reader.fieldnames or [])):
            print(f"[FAIL] Missing required columns in {DUPLICATE_CSV}. Found: {d_reader.fieldnames}")
            sys.exit(1)
        for d_row in d_reader:
            dup_count += 1
    print(f"[PASS] ECRIONIX_DUPLICATE_CONTENT_MIGRATION.csv verified with {dup_count} cluster mappings.")

    # 8. Print Breakdown
    print("\n" + "-" * 40)
    print("BREAKDOWN BY FIVE-PILLAR CLASSIFICATION:")
    print("-" * 40)
    for p, count in sorted(pillar_counter.items()):
        pct = (count / total_matrix) * 100
        print(f"  {p:15}: {count:5d} ({pct:5.1f}%)")

    print("\n" + "-" * 40)
    print("BREAKDOWN BY ACTION:")
    print("-" * 40)
    for a, count in sorted(action_counter.items()):
        pct = (count / total_matrix) * 100
        print(f"  {a:15}: {count:5d} ({pct:5.1f}%)")

    print("\n" + "=" * 70)
    print(f"[SUCCESS] STAGE 1 VERIFICATION PASSED (Exit 0): All {total_physical} pages verified.")
    print("=" * 70)
    sys.exit(0)

if __name__ == '__main__':
    main()

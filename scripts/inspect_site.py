import csv

with open('ECRIONIX_URL_MIGRATION_MATRIX.csv', 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        if 'processor' in row['discipline'].lower() or 'processor' in row['current_url'].lower():
            print(f"Processor: {row['current_url']} ({row['file_path']})")
        if 'asic' in row['discipline'].lower() or 'asic' in row['current_url'].lower():
            print(f"ASIC: {row['current_url']} ({row['file_path']})")

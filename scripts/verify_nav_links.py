import os, re

with open('assets/global-nav.js', 'r', encoding='utf-8') as f:
    text = f.read()

hrefs = re.findall(r'href=["\']([^"\']+)["\']', text)
print(f"Total href links in global-nav.js: {len(hrefs)}")

missing = []
for h in set(hrefs):
    if h.startswith('http'):
        continue
    # Strip query and hash
    path = h.split('?')[0].split('#')[0]
    if path == '/':
        target = 'index.html'
    else:
        clean = path.strip('/')
        target = os.path.join(clean, 'index.html')
        if not os.path.exists(target):
            # Also check if clean directly is a file
            if os.path.exists(clean):
                target = clean

    if not os.path.exists(target):
        missing.append((h, target))

if missing:
    print(f"[FAIL] {len(missing)} links in global-nav.js do not resolve to physical files:")
    for h, t in missing:
        print(f"  Href: {h} -> Expected file: {t}")
    exit(1)
else:
    print("[PASS] All links in global-nav.js resolve to physical files on disk!")

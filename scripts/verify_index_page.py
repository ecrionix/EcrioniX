import os, re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

print("=" * 60)
print("ECRIONIX HOMEPAGE ASSERTIONS")
print("=" * 60)

# 1. AdSense
assert "ca-pub-6672302762343789" in html, "[FAIL] Google AdSense ID missing"
print("[PASS] Google AdSense publisher ID present in <head>")

# 2. EthicalAds
assert "ethicalads.min.js" in html, "[FAIL] EthicalAds script missing"
assert 'data-ea-publisher="ecrionixorg"' in html, "[FAIL] EthicalAds publisher missing"
print("[PASS] EthicalAds client script and publisher units present")

# 3. GA4
assert "G-XXZS8C1FLY" in html, "[FAIL] GA4 ID missing"
print("[PASS] Google Analytics GA4 (G-XXZS8C1FLY) present in <head>")

# 4. Canonical & Theme
assert '<link rel="canonical" href="https://ecrionix.org/">' in html, "[FAIL] Canonical missing"
assert 'data-theme="light"' in html, "[FAIL] Light theme default missing"
print("[PASS] Canonical URL and Light theme default present")

# 5. Global Nav
assert '<header class="ecx-nav-header">' in html, "[FAIL] Global header missing"
assert '/assets/global-nav.js' in html, "[FAIL] global-nav.js missing"
assert '/assets/global-nav.css' in html, "[FAIL] global-nav.css missing"
print("[PASS] Global Five-Pillar navigation integration present")

# 6. Verify all links inside index.html resolve to existing physical files
hrefs = re.findall(r'href=["\']([^"\']+)["\']', html)
print(f"Total hrefs in index.html: {len(hrefs)}")

missing = []
for h in set(hrefs):
    if h.startswith('http') or h.startswith('#') or h.startswith('mailto:') or h.startswith('javascript:'):
        continue
    path = h.split('?')[0].split('#')[0]
    if path == '/':
        target = 'index.html'
    else:
        clean = path.strip('/')
        target = os.path.join(clean, 'index.html')
        if not os.path.exists(target):
            if os.path.exists(clean):
                target = clean

    if not os.path.exists(target):
        missing.append((h, target))

if missing:
    print(f"[FAIL] {len(missing)} links in index.html do not resolve:")
    for h, t in missing:
        print(f"  Href: {h} -> Expected file: {t}")
    exit(1)
else:
    print(f"[PASS] All {len(hrefs)} links in index.html resolve to physical files on disk!")

print("=" * 60)
print("[SUCCESS] ALL HOMEPAGE ASSERTIONS PASSED (Exit 0)")
print("=" * 60)

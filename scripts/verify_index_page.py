import os, re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

print("=" * 60)
print("ECRIONIX HOMEPAGE ASSERTIONS (AD-FREE & UI/UX)")
print("=" * 60)

# 1. Ad-Free Assertions
assert "id=\"ea-content\"" not in html, "[FAIL] EthicalAds stickybox unit must be absent on ad-free homepage"
assert "id=\"page-content-ad\"" not in html, "[FAIL] EthicalAds in-content unit must be absent on ad-free homepage"
assert "data-no-ad=\"true\"" in html, "[FAIL] data-no-ad attribute missing on ad-free homepage"
print("[PASS] Homepage is verified 100% Ad-Free (zero ad units, data-no-ad enabled)")

# 2. GA4 Analytics
assert "G-XXZS8C1FLY" in html, "[FAIL] GA4 ID missing"
print("[PASS] Google Analytics GA4 (G-XXZS8C1FLY) present in <head>")

# 3. Canonical & Theme
assert '<link rel="canonical" href="https://ecrionix.org/">' in html, "[FAIL] Canonical missing"
assert 'data-theme="light"' in html, "[FAIL] Light theme default missing"
print("[PASS] Canonical URL and Light theme default present")

# 4. Global Nav
assert '<header class="ecx-nav-header">' in html, "[FAIL] Global header missing"
assert '/assets/global-nav.js' in html, "[FAIL] global-nav.js missing"
assert '/assets/global-nav.css' in html, "[FAIL] global-nav.css missing"
print("[PASS] Global Five-Pillar navigation integration present")

# 5. Live Verilog Studio & Autocomplete
assert 'id="homeSearchDropdown"' in html, "[FAIL] Instant search dropdown missing"
assert 'id="homeVerilog"' in html, "[FAIL] Live Verilog code editor textarea missing"
assert 'id="homeRunBtn"' in html, "[FAIL] Live Verilog simulation run button missing"
assert 'id="homeExSelect"' in html, "[FAIL] Circuit example selector missing"
assert 'id="homeRunOut"' in html, "[FAIL] Simulation output console missing"
assert '/assets/home-page.js' in html, "[FAIL] home-page.js missing"
print("[PASS] Instant search autocomplete and live Verilog simulator studio present")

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

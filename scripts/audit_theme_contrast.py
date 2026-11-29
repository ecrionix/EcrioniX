import os, re

html_issues = []
for root, dirs, files in os.walk('.'):
    if any(k in root for k in ['.git', 'node_modules', 'scratch']): continue
    for f in files:
        if f.endswith('.html'):
            p = os.path.join(root, f)
            try:
                with open(p, 'r', encoding='utf-8') as file:
                    content = file.read()
                # Find inline style attributes
                styles = re.findall(r'style=["\']([^"\']+)["\']', content)
                for s in styles:
                    # check for light color without dark background
                    has_light_color = re.search(r'(?<!background-)color\s*:\s*(#[fF]{3,6}|white|#f8fafc|#e2e8f0|#cbd5e1|#94a3b8|rgba\(255)', s)
                    if has_light_color:
                        has_dark_bg = re.search(r'background(?:-color)?\s*:\s*(#[0-2][0-9a-fA-F]{2,5}|#000|black|rgba\(0,\s*0,\s*0)', s)
                        if not has_dark_bg:
                            html_issues.append((p, s))
            except Exception as e:
                pass

print(f"Total HTML files with light inline colors: {len(html_issues)}")
for p, s in html_issues[:25]:
    print(f"[{p}] {s[:80]}")

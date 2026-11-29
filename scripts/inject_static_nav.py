import re

with open('assets/global-nav.js', 'r', encoding='utf-8') as f:
    nav_js = f.read()

# Extract NAV_HTML
nav_match = re.search(r'const NAV_HTML = `(.*?)`;', nav_js, re.DOTALL)
assert nav_match, "NAV_HTML not found"
nav_html = nav_match.group(1).strip()

# Extract DRAWER_HTML
drawer_match = re.search(r'const DRAWER_HTML = `(.*?)`;', nav_js, re.DOTALL)
assert drawer_match, "DRAWER_HTML not found"
drawer_html = drawer_match.group(1).strip()

with open('index.html', 'r', encoding='utf-8') as f:
    index = f.read()

# Replace empty header
header_replacement = f'<header class="ecx-nav-header">\n{nav_html}\n  </header>'
index = index.replace('<header class="ecx-nav-header"></header>', header_replacement)

# Add drawer before </body>
index = index.replace('</body>', f'\n  {drawer_html}\n</body>')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(index)

print("Injected static navigation and mobile drawer into index.html!")

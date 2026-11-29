import os
from playwright.sync_api import sync_playwright

SAMPLE_PAGES = [
    '/',
    '/explore/',
    '/sta/',
    '/digital-electronics/',
    '/verilog/',
    '/systemverilog/',
    '/rtl-design/',
    '/verification/',
    '/clock-domain-crossing/',
    '/physical-design/',
    '/dft/',
    '/semiconductors/',
    '/problems/',
    '/tools/',
    '/labs/',
    '/interview/',
    '/learning-paths/',
    '/store/',
    '/community/',
    '/open-source/',
    '/about/',
    '/ai-chip-design/',
    '/riscv-from-scratch/',
    '/fpga-from-scratch/'
]

def check_pages():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context(viewport={'width': 1280, 'height': 800})
        page = context.new_page()

        for path in SAMPLE_PAGES:
            url = 'http://localhost:8080' + path
            try:
                # ── 1. TEST LIGHT MODE ──
                page.goto(url, timeout=10000)
                page.evaluate("""() => {
                    try {
                        localStorage.setItem('ecrionix-theme', 'light');
                        localStorage.setItem('ecrionix-theme-explicit', 'true');
                    } catch(e) {}
                    if (window.ecxTheme && window.ecxTheme.set) {
                        window.ecxTheme.set('light');
                    } else {
                        document.documentElement.setAttribute('data-theme', 'light');
                        if (document.body) {
                            document.body.classList.add('light-theme');
                            document.body.classList.remove('dark-theme');
                        }
                    }
                }""")
                page.wait_for_timeout(400)

                issues_light = page.evaluate("""() => {
                    const found = [];
                    const allEls = document.querySelectorAll('p, span, a, h1, h2, h3, h4, h5, h6, li, td, th, label, button, input');
                    function parseRgb(colorStr) {
                        const m = colorStr.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
                        return m ? [parseInt(m[1]), parseInt(m[2]), parseInt(m[3])] : null;
                    }
                    for (let el of allEls) {
                        if (el.offsetParent === null || el.closest('svg') || el.closest('.ecx-mobile-drawer') || el.closest('pre')) continue;
                        const style = window.getComputedStyle(el);
                        const text = (el.innerText || '').trim();
                        if (!text || text.length < 2) continue;
                        const textColor = parseRgb(style.color);
                        if (!textColor) continue;

                        if (textColor[0] > 160 && textColor[1] > 160 && textColor[2] > 160) {
                            let cur = el;
                            let bg = null;
                            while (cur && cur !== document.documentElement) {
                                const curStyle = window.getComputedStyle(cur);
                                const parsedBg = parseRgb(curStyle.backgroundColor);
                                if (parsedBg && (curStyle.backgroundColor.indexOf('rgba') === -1 || curStyle.backgroundColor.indexOf('rgba(0, 0, 0, 0)') === -1)) {
                                    bg = parsedBg;
                                    break;
                                }
                                if (curStyle.backgroundImage && curStyle.backgroundImage.indexOf('gradient') !== -1) {
                                    const gradColors = curStyle.backgroundImage.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
                                    if (gradColors) {
                                        bg = [parseInt(gradColors[1]), parseInt(gradColors[2]), parseInt(gradColors[3])];
                                        break;
                                    }
                                }
                                cur = cur.parentElement;
                            }
                            if (!bg) bg = [255, 255, 255];
                            if (bg[0] > 190 && bg[1] > 190 && bg[2] > 190) {
                                found.push({
                                    tag: el.tagName.toLowerCase(),
                                    className: el.className,
                                    text: text.slice(0, 40),
                                    color: style.color,
                                    bg: `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`
                                });
                            }
                        }
                    }
                    return found;
                }""")

                # ── 2. TEST DARK MODE ──
                page.evaluate("""() => {
                    try {
                        localStorage.setItem('ecrionix-theme', 'dark');
                        localStorage.setItem('ecrionix-theme-explicit', 'true');
                    } catch(e) {}
                    if (window.ecxTheme && window.ecxTheme.set) {
                        window.ecxTheme.set('dark');
                    } else {
                        document.documentElement.setAttribute('data-theme', 'dark');
                        if (document.body) {
                            document.body.classList.add('dark-theme');
                            document.body.classList.remove('light-theme');
                        }
                    }
                }""")
                page.wait_for_timeout(400)

                issues_dark = page.evaluate("""() => {
                    const found = [];
                    const allEls = document.querySelectorAll('p, span, a, h1, h2, h3, h4, h5, h6, li, td, th, label, button, input');
                    function parseRgb(colorStr) {
                        const m = colorStr.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
                        return m ? [parseInt(m[1]), parseInt(m[2]), parseInt(m[3])] : null;
                    }
                    for (let el of allEls) {
                        if (el.offsetParent === null || el.closest('svg') || el.closest('.ecx-mobile-drawer') || el.closest('pre')) continue;
                        const style = window.getComputedStyle(el);
                        const text = (el.innerText || '').trim();
                        if (!text || text.length < 2) continue;
                        const textColor = parseRgb(style.color);
                        if (!textColor) continue;

                        // Check if text is dark (r < 90, g < 90, b < 90)
                        if (textColor[0] < 90 && textColor[1] < 90 && textColor[2] < 90) {
                            let cur = el;
                            let bg = null;
                            while (cur && cur !== document.documentElement) {
                                const curStyle = window.getComputedStyle(cur);
                                const parsedBg = parseRgb(curStyle.backgroundColor);
                                if (parsedBg && (curStyle.backgroundColor.indexOf('rgba') === -1 || curStyle.backgroundColor.indexOf('rgba(0, 0, 0, 0)') === -1)) {
                                    bg = parsedBg;
                                    break;
                                }
                                if (curStyle.backgroundImage && curStyle.backgroundImage.indexOf('gradient') !== -1) {
                                    const gradColors = curStyle.backgroundImage.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
                                    if (gradColors) {
                                        bg = [parseInt(gradColors[1]), parseInt(gradColors[2]), parseInt(gradColors[3])];
                                        break;
                                    }
                                }
                                cur = cur.parentElement;
                            }
                            if (!bg) bg = [2, 6, 23]; // default dark bg
                            if (bg[0] < 60 && bg[1] < 60 && bg[2] < 60) {
                                found.push({
                                    tag: el.tagName.toLowerCase(),
                                    className: el.className,
                                    text: text.slice(0, 40),
                                    color: style.color,
                                    bg: `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`
                                });
                            }
                        }
                    }
                    return found;
                }""")

                # Reset to light for clean state
                page.evaluate("""() => {
                    try {
                        localStorage.setItem('ecrionix-theme', 'light');
                        localStorage.setItem('ecrionix-theme-explicit', 'true');
                    } catch(e) {}
                }""")

                if issues_light:
                    print(f"\n[ALERT - LIGHT] {path}: Found {len(issues_light)} light-on-light text elements:")
                    for iss in issues_light[:5]:
                        print(f"  <{iss['tag']} class='{iss['className'][:30]}'> '{iss['text']}' ({iss['color']} on {iss['bg']})")
                else:
                    print(f"[OK - LIGHT] {path}: Clean")

                if issues_dark:
                    print(f"\n[ALERT - DARK] {path}: Found {len(issues_dark)} dark-on-dark text elements:")
                    for iss in issues_dark[:5]:
                        print(f"  <{iss['tag']} class='{iss['className'][:30]}'> '{iss['text']}' ({iss['color']} on {iss['bg']})")
                else:
                    print(f"[OK - DARK]  {path}: Clean")

            except Exception as e:
                print(f"[ERROR] {path}: {e}")

        browser.close()

if __name__ == '__main__':
    check_pages()

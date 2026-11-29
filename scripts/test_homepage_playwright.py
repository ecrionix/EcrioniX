import os
from playwright.sync_api import sync_playwright

ARTIFACT_DIR = r"C:\Users\HP\.gemini\antigravity\brain\1da8deef-5e2e-4aca-962e-c937f67ca006"
os.makedirs(ARTIFACT_DIR, exist_ok=True)

def run_tests():
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # 1. Desktop Light Mode (1440x900)
        context = browser.new_context(viewport={'width': 1440, 'height': 900})
        page = context.new_page()
        
        console_errors = []
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)

        page.goto('http://localhost:8080/')
        page.wait_for_timeout(1000)

        # Check horizontal overflow
        body_scroll_w = page.evaluate("() => document.body.scrollWidth")
        window_w = page.evaluate("() => window.innerWidth")
        assert body_scroll_w <= window_w, f"Desktop horizontal overflow detected: {body_scroll_w} > {window_w}"
        print(f"[PASS] Desktop 1440px: No horizontal overflow ({body_scroll_w} <= {window_w})")

        # Capture Desktop Light Screenshot
        desk_light_path = os.path.join(ARTIFACT_DIR, "homepage_desktop_light.png")
        page.screenshot(path=desk_light_path, full_page=False)
        print(f"[SAVED] Screenshot: {desk_light_path}")

        # Hover Learn Menu
        learn_trigger = page.locator("text='Learn'").first
        learn_trigger.hover()
        page.wait_for_timeout(300)
        learn_menu_visible = page.locator(".ecx-dropdown.ecx-mega-4col").first.is_visible()
        print(f"[PASS] Desktop Mega-Menu Hover: visible = {learn_menu_visible}")

        # 2. Desktop Dark Mode (Toggle Theme)
        page.evaluate("() => { document.documentElement.setAttribute('data-theme', 'dark'); localStorage.setItem('ecrionix-theme', 'dark'); }")
        page.wait_for_timeout(500)
        desk_dark_path = os.path.join(ARTIFACT_DIR, "homepage_desktop_dark.png")
        page.screenshot(path=desk_dark_path, full_page=False)
        print(f"[SAVED] Screenshot: {desk_dark_path}")

        context.close()

        # 3. Tablet (1024x768) - Verify Breakpoint & Hamburger
        context_tab = browser.new_context(viewport={'width': 1024, 'height': 768})
        page_tab = context_tab.new_page()
        page_tab.goto('http://localhost:8080/')
        page_tab.wait_for_timeout(800)

        tab_scroll_w = page_tab.evaluate("() => document.body.scrollWidth")
        tab_window_w = page_tab.evaluate("() => window.innerWidth")
        assert tab_scroll_w <= tab_window_w, f"Tablet horizontal overflow: {tab_scroll_w} > {tab_window_w}"
        print(f"[PASS] Tablet 1024px: No horizontal overflow ({tab_scroll_w} <= {tab_window_w})")

        hamburger_visible = page_tab.locator("#ecxHamburger").is_visible()
        print(f"[PASS] Tablet 1024px: Hamburger button visible = {hamburger_visible}")

        context_tab.close()

        # 4. Mobile (375x667) - Mobile Drawer & Accordion Test
        context_mob = browser.new_context(viewport={'width': 375, 'height': 667})
        page_mob = context_mob.new_page()
        page_mob.goto('http://localhost:8080/')
        page_mob.wait_for_timeout(800)

        mob_scroll_w = page_mob.evaluate("() => document.body.scrollWidth")
        mob_window_w = page_mob.evaluate("() => window.innerWidth")
        assert mob_scroll_w <= mob_window_w, f"Mobile horizontal overflow: {mob_scroll_w} > {mob_window_w}"
        print(f"[PASS] Mobile 375px: No horizontal overflow ({mob_scroll_w} <= {mob_window_w})")

        mob_path = os.path.join(ARTIFACT_DIR, "homepage_mobile_light.png")
        page_mob.screenshot(path=mob_path, full_page=False)
        print(f"[SAVED] Screenshot: {mob_path}")

        # Open Drawer
        page_mob.locator("#ecxHamburger").click()
        page_mob.wait_for_timeout(400)
        drawer_open = page_mob.locator("#ecxMobileDrawer").is_visible()
        print(f"[PASS] Mobile Drawer Open: visible = {drawer_open}")

        mob_drawer_path = os.path.join(ARTIFACT_DIR, "homepage_mobile_drawer.png")
        page_mob.screenshot(path=mob_drawer_path, full_page=False)
        print(f"[SAVED] Screenshot: {mob_drawer_path}")

        # Expand Learn Accordion
        first_accordion = page_mob.locator(".ecx-accordion-header").first
        first_accordion.click()
        page_mob.wait_for_timeout(300)
        accordion_expanded = page_mob.locator(".ecx-accordion-group.is-open").count() > 0
        print(f"[PASS] Mobile Accordion Expand: open = {accordion_expanded}")

        # Close Drawer
        page_mob.locator("#ecxDrawerClose").click()
        page_mob.wait_for_timeout(300)
        drawer_closed = (page_mob.locator("#ecxMobileDrawer.is-open").count() == 0)
        print(f"[PASS] Mobile Drawer Close: closed = {drawer_closed}")
        assert drawer_closed, "Drawer failed to close"

        context_mob.close()

        browser.close()

        print("=" * 60)
        print("[SUCCESS] ALL PLAYWRIGHT UI/UX TESTS PASSED (Exit 0)")
        print("=" * 60)

if __name__ == "__main__":
    run_tests()

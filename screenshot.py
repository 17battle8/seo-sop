from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)
    page = browser.new_page()
    page.goto('http://localhost:3000')
    page.wait_for_load_state('networkidle')
    page.screenshot(path='q:/临时/Code/seo-sop/screenshot.png', full_page=True)
    print("Screenshot saved to q:/临时/Code/seo-sop/screenshot.png")
    browser.close()
from playwright.sync_api import sync_playwright

def run_cuj(page):
    page.goto("http://localhost:5173")
    page.wait_for_timeout(500)

    # We should have the test from previous run saved in indexeddb
    # But since playwright uses a new browser context, indexedDB might be empty.
    # Let's quickly create and take a test first.

    # Click Create New Test
    page.get_by_text("Create New Test").click()
    page.wait_for_timeout(500)

    # Fill out form
    page.get_by_label("Test Name").fill("History Quiz")
    page.wait_for_timeout(200)
    page.get_by_label("Number of Questions").fill("2")
    page.wait_for_timeout(200)

    page.get_by_role("button", name="Create Test").click()
    page.wait_for_timeout(1000)

    # Click Take Test
    page.get_by_text("Take Test").first.click()
    page.wait_for_timeout(500)

    # Answer
    q_row1 = page.locator("div.flex.items-center.gap-3").filter(has_text="1.")
    q_row1.get_by_text("A", exact=True).click()
    page.wait_for_timeout(300)
    q_row2 = page.locator("div.flex.items-center.gap-3").filter(has_text="2.")
    q_row2.get_by_text("B", exact=True).click()
    page.wait_for_timeout(300)

    # Submit test
    page.once("dialog", lambda dialog: dialog.accept())
    page.get_by_role("button", name="Submit Test").click()
    page.wait_for_timeout(1000)

    # Click Check
    page.get_by_text("Check").first.click()
    page.wait_for_timeout(500)

    # Provide answer key (A, C)
    q_row1 = page.locator("div.flex.items-center.gap-3").filter(has_text="1.")
    q_row1.get_by_text("A", exact=True).click()
    page.wait_for_timeout(200)

    q_row2 = page.locator("div.flex.items-center.gap-3").filter(has_text="2.")
    q_row2.get_by_text("C", exact=True).click()
    page.wait_for_timeout(200)

    page.get_by_role("button", name="Save Key").click()
    page.wait_for_timeout(1000)

    # Click Edit Answer Key
    page.get_by_text("Edit Answer Key").click()
    page.wait_for_timeout(500)

    # Change answer key for Q2 to B
    q_row2 = page.locator("div.flex.items-center.gap-3").filter(has_text="2.")
    q_row2.get_by_text("B", exact=True).click()
    page.wait_for_timeout(200)

    page.get_by_role("button", name="Save Key").click()
    page.wait_for_timeout(1000)

    page.screenshot(path="/home/jules/verification/screenshots/verification2.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/home/jules/verification/videos",
            viewport={"width": 1280, "height": 720}
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()

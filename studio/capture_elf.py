"""Capture the output of the classroom ELF reader from the compiled exercise."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from test_classroom import CHROME, ROOT


def capture():
    output = ROOT / "studio" / "films" / "screens"
    output.mkdir(exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=str(CHROME) if CHROME.exists() else None)
        try:
            page = browser.new_page(viewport={"width": 1366,"height": 850},device_scale_factor=2)
            page.goto((ROOT / "index.html").as_uri()+"#arm")
            page.locator("#tab-lab").click()
            for target, machine in [("x64","62 · x86-64"),("arm","40 · ARM")]:
                page.get_by_role("button",name=f"fan-{target}.o",exact=True).click()
                table = page.locator(".clab-output table")
                assert machine in table.inner_text()
                table.screenshot(path=str(output / f"elf-{target}.png"))
        finally:
            browser.close()


if __name__ == "__main__":
    capture()

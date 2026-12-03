"""Render page.html to entry.png (1024x1024 PNG) with headless Chromium via Playwright.

Run: python render.py
"""
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page(viewport={"width": 1024, "height": 1024}, device_scale_factor=1)
    page.goto((HERE / "page.html").as_uri())
    page.wait_for_timeout(300)
    page.screenshot(path=str(HERE / "entry.png"), clip={"x": 0, "y": 0, "width": 1024, "height": 1024})
    browser.close()

size = (HERE / "entry.png").stat().st_size
print(f"entry.png written: {size} bytes")

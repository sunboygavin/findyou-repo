#!/usr/bin/env python3
"""Generate high-quality PDF versions of the resume in both Chinese and English."""

import os
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

OUTPUT_DIR = Path("/root/findyou-repo/static/pdf")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

URL = "http://localhost:5001/"
# URL = "https://www.findyou.live/"  # fallback for remote generation

PDF_OPTIONS = {
    "format": "A4",
    "print_background": True,
    "margin": {"top": "0", "right": "0", "bottom": "0", "left": "0"},
    "prefer_css_page_size": False,
}


def wait_for_fonts_and_animations(page):
    """Wait for web fonts and key animations to settle."""
    # Wait for document to be fully loaded
    page.wait_for_load_state("networkidle")
    # Give Canvas/JS animations a moment to render
    time.sleep(2.5)
    # Wait for all fonts to be ready
    page.evaluate("() => document.fonts.ready")
    time.sleep(1)


def generate_pdf(lang: str, output_path: Path):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(
            viewport={"width": 1440, "height": 900},
            device_scale_factor=2,  # Retina resolution for crisp PDF
        )

        print(f"[{lang}] Opening {URL} ...")
        page.goto(URL, wait_until="networkidle")
        wait_for_fonts_and_animations(page)

        if lang == "en":
            print(f"[{lang}] Switching to English ...")
            # Click the EN language button
            page.click('.lang-switch button[data-lang="en"]')
            # Wait for text transitions and fonts
            time.sleep(2)
            page.wait_for_load_state("networkidle")
            page.evaluate("() => document.fonts.ready")
            time.sleep(1)

        # Scroll to bottom to trigger all reveal animations
        print(f"[{lang}] Scrolling to trigger animations ...")
        page.evaluate("""
            async () => {
                const delay = ms => new Promise(r => setTimeout(r, ms));
                for (let i = 0; i <= document.body.scrollHeight; i += 400) {
                    window.scrollTo(0, i);
                    await delay(120);
                }
                window.scrollTo(0, 0);
                await delay(300);
            }
        """)
        wait_for_fonts_and_animations(page)

        # Inject GLOBAL CSS (not @media print) to force all reveal/animated elements visible.
        # Playwright's PDF renderer applies screen styles; using a global override ensures
        # scroll-triggered animations do not leave content hidden in the PDF.
        # Also disable backdrop-filter, which can cause Chromium's PDF engine to drop elements.
        page.add_style_tag(content="""
            .reveal, .reveal.active, .timeline-item, .timeline-card,
            .project-card, .skill-category, .ai-card, .showcase-feat,
            .about-card, .card, .section-header, .hero-stat, .showcase-stat,
            .skill-bar, .skill-item, .contact-item, .code-preview, .showcase-hero {
                opacity: 1 !important;
                transform: none !important;
                filter: none !important;
                visibility: visible !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }
            .lang-switch, .nav, .hero-scroll, .ai-assistant { display: none !important; }
            body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        """)
        time.sleep(1)

        print(f"[{lang}] Generating PDF: {output_path}")
        page.pdf(path=str(output_path), **PDF_OPTIONS)
        browser.close()


def main():
    files = []
    for lang, filename in [("zh", "刘俊简历-中文版.pdf"), ("en", "刘俊简历-英文版.pdf")]:
        output = OUTPUT_DIR / filename
        generate_pdf(lang, output)
        files.append(output)
        print(f"✅ Created: {output} ({output.stat().st_size / 1024:.1f} KB)")

    print("\nAll PDFs generated successfully:")
    for f in files:
        print(f"  - {f}")


if __name__ == "__main__":
    main()

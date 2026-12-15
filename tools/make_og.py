"""Chụp ảnh xem trước khi chia sẻ link (1200x630) cho từng trang.
Chạy: python3 -m http.server 8770 (ở thư mục gốc) rồi python3 tools/make_og.py"""
import asyncio, json, os
from playwright.async_api import async_playwright
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
src = open('js/data.js', encoding='utf-8').read(); d = json.loads(src[src.index('{'):src.rindex('}') + 1])
pages = [('home', '/')] + [(p['slug'], '/' + p['slug'] + '/') for p in d['positions']] + [(d['service']['slug'], '/' + d['service']['slug'] + '/')]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for slug, url in pages:
            pg = await b.new_page(viewport={'width': 1200, 'height': 900})
            await pg.goto('http://localhost:8770' + url, wait_until='networkidle'); await pg.wait_for_timeout(1500)
            await pg.add_style_tag(content='.rv{opacity:1!important;transform:none!important}.fbadge{animation:none!important}.pulse::after{display:none}')
            y = await pg.evaluate("document.querySelector('header.hero').getBoundingClientRect().top")
            await pg.screenshot(path=f'images/og/{slug}.jpg', type='jpeg', quality=85, clip={'x': 0, 'y': y, 'width': 1200, 'height': 630})
            print('og', slug)
        await b.close()
asyncio.run(main())

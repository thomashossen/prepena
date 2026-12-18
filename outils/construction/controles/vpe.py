import sys, asyncio
from playwright.async_api import async_playwright
async def main(url, sel, idx, out, h):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1200, 'height': int(h)})
        await pg.route('**/*', lambda r: r.abort() if not r.request.url.startswith('file:') else r.continue_())
        await pg.goto(url); await pg.wait_for_timeout(600)
        await pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
        await pg.evaluate("([s,i])=>document.querySelectorAll(s)[i].scrollIntoView({block:'start'})", [sel, int(idx)])
        await pg.evaluate("window.scrollBy(0,-130)"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=out)
        await b.close()
asyncio.run(main(*sys.argv[1:]))

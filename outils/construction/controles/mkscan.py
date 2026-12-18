import sys, asyncio, os, glob
from playwright.async_api import async_playwright
async def main(files):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 760, 'height': 1000})
        await pg.route('**/*', lambda r: r.abort() if not r.request.url.startswith('file:') else r.continue_())
        for f in files:
            await pg.goto('file://'+os.path.abspath(f)+'?embed=1'); await pg.wait_for_timeout(1200)
            await pg.evaluate("()=>{try{generateExercise()}catch(e){} try{toggleSol()}catch(e){}}"); await pg.wait_for_timeout(1300)
            r = await pg.evaluate("""()=>{const L=[...document.querySelectorAll('li.kit-mk-ligne')]; let bad=0;
              L.forEach(li=>{const a=li.getBoundingClientRect(); const m=getComputedStyle(li,'::before'); if(a.height>0 && li.offsetParent){/* marqueur hors du bloc ? */ }}); return L.length}""")
            if r: print(os.path.basename(f), r, flush=True)
        await b.close()
asyncio.run(main(sorted(glob.glob('generateurs/*.html'))))

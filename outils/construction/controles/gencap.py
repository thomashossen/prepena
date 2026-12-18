import sys, asyncio
from playwright.async_api import async_playwright
# usage: gencap.py fichier.html seed sélecteur_texte sortie [largeur] [hauteur]
async def main(f, seed, txt, out, w='760', h='1100'):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': int(w), 'height': int(h)})
        await pg.route('**/*', lambda r: r.abort() if not r.request.url.startswith('file:') else r.continue_())
        await pg.goto('file://'+f+'?embed=1'); await pg.wait_for_timeout(1500)
        await pg.evaluate("(sd)=>{const i=document.getElementById('seed-input'); if(i) i.value=sd; try{generateExercise()}catch(e){} try{if(!document.querySelector('.solution:not([hidden])')) toggleSol()}catch(e){} const c=document.getElementById('opt-sol'); if(c&&!c.checked){c.checked=true;c.dispatchEvent(new Event('change'))}}", seed)
        await pg.wait_for_timeout(2500)
        await pg.evaluate("(t)=>{const el=[...document.querySelectorAll('span,p,li,td,th,div')].filter(e=>e.children.length<6 && (e.textContent||'').includes(t)).pop(); if(el) el.scrollIntoView({block:'start'}); window.scrollBy(0,-40)}", txt)
        await pg.wait_for_timeout(500)
        await pg.screenshot(path=out)
        await b.close()
asyncio.run(main(*sys.argv[1:]))

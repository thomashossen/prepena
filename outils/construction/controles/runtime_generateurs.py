import sys, asyncio, json, glob, os
from playwright.async_api import async_playwright
JS = r"""()=>{
 const out=[]; const w=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 let n; while((n=w.nextNode())){
   const p=n.parentElement; if(!p) continue;
   if(p.closest('mjx-container,script,style,noscript,textarea,code,pre,mjx-assistive-mml,.MathJax,#MathJax_Message')) continue;
   if(p.closest('[hidden],template')) continue;
   const t=n.nodeValue; if(/\\[a-zA-Z%,;!]|[^\s]~[^\s]|~\\|\$/.test(t)) out.push(t.trim().slice(0,90));
 } return out;}"""
async def main(files):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1100, 'height': 1400})
        await pg.route('**/*', lambda r: r.abort() if not r.request.url.startswith('file:') else r.continue_())
        for f in files:
            await pg.goto('file://'+os.path.abspath(f)); await pg.wait_for_timeout(1800)
            nivs = await pg.evaluate("()=>{const s=document.getElementById('opt-niveau');return s?[...s.options].map(o=>o.value).filter(v=>v&&v!=='auto'&&v!=='aleatoire'):['']}")
            if not nivs: nivs=['']
            trouve=set()
            for nv in nivs:
                for seed in (1,2,3):
                    await pg.evaluate("([nv,sd])=>{const s=document.getElementById('opt-niveau'); if(s&&nv){s.value=nv;} const i=document.getElementById('seed-input'); if(i) i.value=sd; try{generateExercise()}catch(e){} const c=document.getElementById('opt-sol'); if(c&&!c.checked){c.checked=true; c.dispatchEvent(new Event('change'))} try{if(!document.querySelector('.solution:not([hidden])')) toggleSol()}catch(e){} }", [nv, seed])
                    await pg.wait_for_timeout(900)
                    for t in await pg.evaluate(JS): trouve.add(t)
            print(os.path.basename(f), json.dumps(sorted(trouve), ensure_ascii=False) if trouve else 'ok', flush=True)
        await b.close()
asyncio.run(main(sys.argv[1:]))

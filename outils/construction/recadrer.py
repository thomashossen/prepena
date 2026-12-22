"""Ajuste le cadre des figures fixes (figures_tiers.py) à la boîte réelle du dessin.

Mesure chaque dessin dans Chromium, avec les polices du site, et écrit cadres_figures.json (clef : empreinte du dessin).
À relancer après toute modification d'une figure ; un dessin sans mesure garde son cadre d'origine.
    python3 recadrer.py
"""
import json, math, re, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
import figures_tiers as F

ICI = Path(__file__).resolve().parent
MARGE = 8
JS = r"""()=>[...document.querySelectorAll('svg[data-cadre]')].map(s=>{const vb=s.viewBox.baseVal,q=s.getBoundingClientRect(),k=vb.width/q.width;let a=1e9,b=1e9,c=-1e9,d=-1e9;
for(const e of s.querySelectorAll('circle,text,line,path,rect,polygon,polyline,ellipse')){if(e.closest('defs,clipPath,marker'))continue;const st=getComputedStyle(e),r=e.getBoundingClientRect();if(!r.width&&!r.height)continue;
if(e.tagName!=='text'&&st.fill==='none'&&(st.stroke==='none'||!st.stroke))continue;
const g=(e.tagName==='text'||st.stroke==='none'?0:(parseFloat(st.strokeWidth)||0)/2)+(e.getAttribute('marker-end')||e.getAttribute('marker-start')?4:0);
a=Math.min(a,(r.left-q.left)*k+vb.x-g);b=Math.min(b,(r.top-q.top)*k+vb.y-g);c=Math.max(c,(r.right-q.left)*k+vb.x+g);d=Math.max(d,(r.bottom-q.top)*k+vb.y+g)}
return [s.dataset.cadre,a,b,c,d]})"""


def principal():
    F._CADRES = {}
    morceaux = []
    for D in (F.DESSINS_HTML, F.IMAGES_HTML, F.ECO_HTML):
        for f in D.values():
            morceaux.append(f())
    css = (ICI.parent.parent / 'assets/css/site.css').as_uri()
    pol = (ICI.parent.parent / 'assets/css/polices.css').as_uri()
    h = f'<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="{pol}"><link rel="stylesheet" href="{css}"><main style="width:900px">' + ''.join(f'<figure>{m}</figure>' for m in morceaux) + '</main>'
    with tempfile.TemporaryDirectory() as d, sync_playwright() as p:
        f = Path(d) / 'figures.html'; f.write_text(h, encoding='utf-8')
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1000, 'height': 900})
        pg.goto(f.as_uri()); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(400)
        R = pg.evaluate(JS); b.close()
    C = {}
    for k, x0, y0, x1, y1 in R:
        x, y = math.floor(x0 - MARGE), math.floor(y0 - MARGE)
        C[k] = [x, y, math.ceil(x1 + MARGE) - x, math.ceil(y1 + MARGE) - y]
    (ICI / 'cadres_figures.json').write_text(json.dumps(C, indent=0, sort_keys=True), encoding='utf-8')
    print(len(C), 'cadres')


if __name__ == '__main__':
    principal()

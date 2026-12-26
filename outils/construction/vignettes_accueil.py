# -*- coding: utf-8 -*-
"""Vignettes de la page d'accueil : dessin de chaque figure interactive, sans texte, enregistré dans assets/img/accueil/<clef>.svg.

Usage, après une construction et seulement si une figure mise en avant change : python3 vignettes_accueil.py /home/claude/prepena
(demande playwright). La page d'accueil (accueil.py) ne fait que lire les fichiers."""
import glob
import os
import re
import sys

from accueil import FIGURES

# réglages à appliquer avant la prise de vue : (sélecteur, rang, valeur) ou ('clic', texte du bouton)
REGLAGES = {'phillipsUS': [('range', 1, 'max')]}
COMPOSITIONS = ['Première année', 'Moitié-moitié', 'Toutes les économies', 'Tous les prélèvements']

JS = r"""(e)=>{
  const svgs=[...e.querySelectorAll('svg')].sort((a,b)=>b.getBoundingClientRect().height-a.getBoundingClientRect().height), s=svgs[0];
  const P=['fill','stroke','stroke-width','stroke-dasharray','opacity','fill-opacity','stroke-opacity','stroke-linejoin','stroke-linecap'];
  const D={'fill':'rgb(0, 0, 0)','stroke':'none','stroke-width':'1px','stroke-dasharray':'none','opacity':'1','fill-opacity':'1','stroke-opacity':'1','stroke-linejoin':'miter','stroke-linecap':'butt'};
  const out=[]; let X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9; const M=s.getScreenCTM().inverse();
  for(const n of s.querySelectorAll('path,line,rect,circle,polyline,polygon,ellipse')){
    if(n.closest('defs,clipPath,marker,mask,text')) continue;
    const c=getComputedStyle(n); if(c.display==='none'||c.visibility==='hidden'||c.opacity==='0') continue;
    let o=1; for(let p=n.parentElement;p&&p!==s;p=p.parentElement) {const q=getComputedStyle(p); o*=+q.opacity; if(q.display==='none') o=0;}
    if(!o) continue; if(c.fill==='none'&&c.stroke==='none') continue;
    const r=n.getBBox(); if(!r.width&&!r.height) continue;
    const m=M.multiply(n.getScreenCTM()); const a=[]; const G={path:['d'],line:['x1','y1','x2','y2'],rect:['x','y','width','height','rx'],circle:['cx','cy','r'],polyline:['points'],polygon:['points'],ellipse:['cx','cy','rx','ry']}[n.tagName];
    for(const k of G) if(n.hasAttribute(k)) a.push(k+'="'+n.getAttribute(k)+'"');
    for(const k of P){const v=c.getPropertyValue(k); if(v&&v!==D[k]&&!(k.startsWith('stroke-')&&c.stroke==='none')) a.push(k+'="'+v.replace(/px/g,'')+'"');}
    const cl=n.closest('[clip-path]'); const t=(Math.abs(m.e)>.01||Math.abs(m.f)>.01||Math.abs(m.a-1)>.001)?` transform="matrix(${[m.a,m.b,m.c,m.d,m.e,m.f].map(v=>+v.toFixed(3)).join(' ')})"`:'';
    out.push({t:n.tagName,s:'<'+n.tagName+' '+a.join(' ')+(o<1?` opacity="${o}"`:'')+t+'/>',b:[r.x+m.e,r.y+m.f,r.width,r.height],clip:!!cl,stroke:c.stroke,fill:c.fill,w:c.strokeWidth});
  }
  return {vb:s.getAttribute('viewBox'),w:s.getBoundingClientRect().width,h:s.getBoundingClientRect().height,out};
}"""


def allege(m):
    """Arrondit les coordonnées et retire un point sur deux des longues courbes."""
    d = m.group(2)
    pts = re.findall(r'[A-Za-z][^A-Za-z]*', d)
    if len(pts) > 160 and all(p[0] in 'MLml' for p in pts):
        pas = len(pts) // 110 + 1
        pts = [p for i, p in enumerate(pts) if p[0] in 'Mm' or i % pas == 0 or i == len(pts) - 1]
    d = re.sub(r'-?\d+\.\d+', lambda x: ('%.1f' % float(x.group(0))).rstrip('0').rstrip('.'), ''.join(pts))
    return m.group(1) + d + '"'


def main(base):
    from playwright.sync_api import sync_playwright
    dos = os.path.join(base, 'assets/img/accueil')
    os.makedirs(dos, exist_ok=True)
    with sync_playwright() as q:
        nav = q.chromium.launch()
        p = nav.new_context(viewport={'width': 520, 'height': 1000}).new_page()
        for clef, url, *_ in FIGURES:
            p.goto('file://' + glob.glob(os.path.join(base, url))[0])
            e = p.locator(f'[data-graphe="{clef}"]').first
            e.scroll_into_view_if_needed()
            p.wait_for_timeout(400)
            for r in REGLAGES.get(clef, []):
                if r[0] == 'clic':
                    e.get_by_text(r[1], exact=True).first.click()
                else:
                    e.locator('input[type=range]').nth(r[1]).evaluate("(x,v)=>{x.value=v==='max'?x.max:v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))}", r[2])
                p.wait_for_timeout(400)
            v = e.evaluate(JS)
            out = v['out']
            if clef == 'composerBudget':      # quatre compositions l'une sous l'autre, face au même objectif
                out = []
                for i, nom in enumerate(COMPOSITIONS):
                    e.get_by_text(nom, exact=True).first.click()
                    p.wait_for_timeout(500)
                    for o in e.evaluate(JS)['out']:
                        if o['t'] == 'rect' and o['b'][3] > 15 and o['b'][1] < 60:      # première barre seulement : les ressources trouvées
                            x, y, l, h = o['b']
                            out.append(dict(o, s=f'<rect x="{x:.1f}" y="{40 + 62 * i}" width="{l:.1f}" height="40" fill="{o["fill"]}"/>', b=[x, 40 + 62 * i, l, 40]))
                        elif o['t'] == 'line' and 'dasharray' in o['s'] and not i:
                            x = o['b'][0]
                            out.append(dict(o, s=f'<line x1="{x:.1f}" x2="{x:.1f}" y1="22" y2="284" stroke="#1D1B18" stroke-width="2" stroke-dasharray="5 5"/>', b=[x, 22, 0, 262]))
                out.append(dict(out[0], s='<line x1="14" x2="14" y1="22" y2="284" stroke="#5E584F"/>', b=[14, 22, 460, 262]))
            if clef == 'milleEuros':          # les huit premiers postes
                out = sorted((o for o in out if o['t'] == 'rect' and o['b'][3] > 10), key=lambda o: o['b'][1])[:8]
            # caches placés sous les étiquettes : inutiles sans texte ; le liseré ivoire des points prend la couleur de la vignette
            ivoire = 'rgb(248, 245, 238)'
            out = [o for o in out if not (o['t'] == 'rect' and o['fill'] == ivoire)]
            for o in out:
                o['s'] = o['s'].replace(ivoire, '#FFFDF8')
            cadre = [o for o in out if not o['clip']] or out
            x0 = min(o['b'][0] for o in cadre); y0 = min(o['b'][1] for o in cadre)
            x1 = max(o['b'][0] + o['b'][2] for o in cadre); y1 = max(o['b'][1] + o['b'][3] for o in cadre)
            print(clef, len(out), [round(t) for t in (x0, y0, x1, y1)], v['vb'], round(v['w']), round(v['h']))
            corps = re.sub(r'((?:\bd|points)=")([^"]*)"', allege, ''.join(o['s'] for o in out))
            m = 6
            svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0 - m:.0f} {y0 - m:.0f} {x1 - x0 + 2 * m:.0f} {y1 - y0 + 2 * m:.0f}">{corps}</svg>')
            open(os.path.join(dos, clef + '.svg'), 'w', encoding='utf-8').write(svg)
            print('   ', len(svg) // 1024, 'ko')
        nav.close()


if __name__ == '__main__':
    main(sys.argv[1])

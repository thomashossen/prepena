"""Interligne constant : une formule en ligne plus haute que la ligne est « tassée » par des marges négatives
(au plus 10,5 px de chaque côté), mesurées dans Chromium ; une formule encore plus haute passe sur une ligne à part."""
import os, json, hashlib

ICI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
CACHE = os.path.join(ICI, 'travail', 'hauteurs.json')
MAX = 10.5


def _cle(h):
    return hashlib.sha1(h.encode()).hexdigest()


def mesurer(htmls):
    try:
        cache = json.load(open(CACHE))
    except Exception:
        cache = {}
    manquants = [h for h in dict.fromkeys(htmls) if _cle(h) not in cache]
    if manquants:
        from playwright.sync_api import sync_playwright
        page = (f'<html><head><meta charset="utf-8"><link rel="stylesheet" href="file://{SITE}/assets/vendor/katex/katex.min.css">'
                f'<link rel="stylesheet" href="file://{SITE}/assets/css/site.css"></head><body>'
                '<div class="prose" style="width:3000px"><p id="ref"><span class="r">Ab</span> cd</p>')
        for k, h in enumerate(manquants):
            page += f'<p id="m{k}"><span class="r">Ab</span> {h} cd</p>'
        page += '</div></body></html>'
        f = os.path.join(ICI, 'travail', 'mesure.html')
        open(f, 'w', encoding='utf-8').write(page)
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page()
            pg.goto('file://' + f)
            pg.wait_for_timeout(1500)
            hs = pg.evaluate("[...document.querySelectorAll('p')].map(e=>[e.id,e.getBoundingClientRect().height,"
                             "e.querySelector('.r').getBoundingClientRect().top-e.getBoundingClientRect().top])")
            b.close()
        ref = [x for x in hs if x[0] == 'ref'][0]
        lh, r0 = ref[1], ref[2]
        for id_, hgt, rt in hs:
            if id_ == 'ref':
                continue
            h = manquants[int(id_[1:])]
            if hgt <= lh + 0.5:
                cache[_cle(h)] = None
            else:
                a = max(rt - r0, 0)
                cache[_cle(h)] = [round(a + 0.5, 1), round(max(hgt - lh - a, 0) + 0.5, 1)]
        json.dump(cache, open(CACHE, 'w'))
    return [cache[_cle(h)] for h in htmls]


def appliquer(maths, rendus, rendre_display):
    """maths : [(tex, display)] ; rendus : HTML KaTeX ; rendre_display(tex) -> HTML display. Renvoie les rendus modifiés et la liste des formules passées à la ligne."""
    idx = [i for i, (t, d) in enumerate(maths) if not d and isinstance(rendus[i], str)]
    marges = mesurer([rendus[i] for i in idx])
    promues = []
    for i, mg in zip(idx, marges):
        if mg is None:
            continue
        a, b = mg
        if a > MAX or b > MAX:
            promues.append(i)
            continue
        # marges négatives sur chaque morceau (.base) de la formule : elle reste sécable entre ses morceaux
        rendus[i] = rendus[i].replace('<span class="katex">', f'<span class="katex tasse" style="--mt:-{a}px;--mb:-{b}px">', 1)
    if promues:
        disp = rendre_display([maths[i][0] for i in promues])
        for i, h in zip(promues, disp):
            if isinstance(h, str):
                rendus[i] = f'<span class="math-bloc">{h}</span>'
    return rendus, promues

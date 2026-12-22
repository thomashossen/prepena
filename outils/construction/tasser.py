"""Interligne constant : une formule en ligne plus haute que la ligne est « tassée » par des marges négatives
(au plus 10,5 px de chaque côté), mesurées dans Chromium ; une formule encore plus haute passe sur une ligne à part."""
import os, re, json, hashlib

ICI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
CACHE = os.path.join(ICI, 'travail', 'hauteurs.json')
MAX = 10.5
MAX_INTEGRALE = 4      # une intégrale en grand format agrandit sa ligne plutôt que de mordre sur les voisines
_INT = re.compile(r'\\(?:d?int|iint|iiint|oint)(?![a-zA-Z])')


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
        if _INT.search(maths[i][0]):
            a, b = min(a, MAX_INTEGRALE), min(b, MAX_INTEGRALE)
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


def appliquer_html(pages, rendre_display):
    """Pages importées d'économétrie (KaTeX déjà rendu) : même tassement sur leurs formules en ligne."""
    from bs4 import BeautifulSoup
    champs = []
    for p in pages:
        if not p.get('eco'):
            continue
        champs.append((p, 'intro_h', None))
        champs.append((p, 'extras_h', None))
        for k in range(len(p.get('parties_h', []))):
            champs.append((p, 'parties_h', k))
    soupes = []
    for p, cle, k in champs:
        h = p[cle] if k is None else p[cle][k][1]
        s = BeautifulSoup(h or '', 'html.parser')
        els = [e for e in s.select('span.katex') if not e.find_parent(class_='katex-display') and 'tasse' not in e.get('class', [])]
        soupes.append((p, cle, k, s, els))
    tous = [str(e) for *_, els in soupes for e in els]
    marges = mesurer(tous)
    it = iter(marges)
    promues = []
    for p, cle, k, s, els in soupes:
        for e in els:
            mg = next(it)
            if mg is None:
                continue
            a, b = mg
            ann = e.find('annotation')
            if ann is not None and _INT.search(ann.get_text()):
                a, b = min(a, MAX_INTEGRALE), min(b, MAX_INTEGRALE)
            if a > MAX or b > MAX:
                if ann is not None:
                    promues.append((e, ann.get_text()))
                continue
            e['class'] = e.get('class', []) + ['tasse']
            e['style'] = f'--mt:-{a}px;--mb:-{b}px'
    if promues:
        disp = rendre_display([t for _, t in promues])
        for (e, _), h in zip(promues, disp):
            if isinstance(h, str):
                cible = e.parent if e.parent is not None and 'colle' in (e.parent.get('class') or []) else e
                cible.replace_with(BeautifulSoup(f'<span class="math-bloc">{h}</span>', 'html.parser'))
    for p, cle, k, s, els in soupes:
        if k is None:
            p[cle] = str(s)
        else:
            t, _ = p[cle][k]
            p[cle][k] = (t, str(s))
    return len(promues)

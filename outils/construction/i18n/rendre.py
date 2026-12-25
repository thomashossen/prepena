# -*- coding: utf-8 -*-
"""Version anglaise du site : écrit RACINE/en/… à partir des pages construites et de la mémoire de traduction.

Usage : python3 rendre.py RACINE [--etat] [motif…]
Une page n'est écrite que si toutes ses unités sont traduites ; sinon, les liens qui la visent mènent à la page
française. Le bouton EN des pages françaises est activé quand la page anglaise existe."""
import glob
import html as _html
import json
import os
import re
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import memoire as M
import donnees as N
import regles as R
import unites as U
import generateurs_page as G
from lxml import etree
from lxml import html as LH

JETON = re.compile(r'\{(\d+)\}|<(/?)(\w+)>')
RENV = {'i': 'em', 'b': 'strong', 'sup': 'sup', 'sub': 'sub'}


def finir_atome(e, manq):
    c = U.classes(e)
    if 'cite' in c:
        t = R.citation(''.join(e.itertext()))
        for x in list(e):
            e.remove(x)
        e.text = t
    elif 'katex' in c or 'katex-display' in c:
        R.katex(e)
        R.mots_formule(e, manq)
    elif e.tag not in ('img', 'br', 'wbr') and not U.LETTRES.search(''.join(e.itertext())):
        for x in e.iter():
            if x.text and not U.NUMERO.match(x.text.strip()):
                x.text = R.nombre(x.text)
            if x is not e and x.tail:
                x.tail = R.nombre(x.tail)


def poser(u, en, manq):
    """Remplace dans l'arbre la suite en ligne d'une unité par sa traduction."""
    en = en.replace(' –,', ' –')
    d = 1 if u.lead else 0
    p = u.parent
    if u.genre == 'attr':
        p.set(u.attr, _html.unescape(en))
        return
    if u.genre == 'simple':
        p.text = _html.unescape(en)
        return
    enfants = list(p)[u.debut:u.fin]
    tags = {x.tag for e in enfants for x in e.iter() if isinstance(x.tag, str)}   # la feuille de style distingue <b> et <strong>
    renv = {**RENV, **{c: c for c, autre in (('b', 'strong'), ('i', 'em')) if c in tags and autre not in tags}}
    avant = p.text if u.debut == 0 else p[u.debut - 1].tail
    apres = enfants[-1].tail if enfants else avant
    g = ' ' if avant and avant[:1].isspace() else ''
    q = ' ' if apres and apres[-1:].isspace() else ''
    for e in enfants:
        p.remove(e)                 # lxml retire aussi la suite (tail)
    if u.debut == 0:
        p.text = ''
    else:
        p[u.debut - 1].tail = ''
    haut = etree.Element('div')
    pile = [haut]

    def texte(t):
        t = _html.unescape(t)
        e = pile[-1]
        if len(e):
            e[-1].tail = (e[-1].tail or '') + t
        else:
            e.text = (e.text or '') + t

    texte(g)
    if u.lead:
        a = u.atomes[0]
        a.tail = None
        pile[-1].append(a)
        texte(u.lead[3:])
    pos = 0
    for m in JETON.finditer(en):
        texte(en[pos:m.start()])
        pos = m.end()
        if m.group(1):
            a = u.atomes[int(m.group(1)) - 1 + d]
            a.tail = None
            finir_atome(a, manq)
            pile[-1].append(a)
        elif not m.group(2):
            n = m.group(3)
            if n.isdigit():
                b = u.balises[int(n) - 1]
                x = etree.Element(b.tag, dict(b.attrib))
                x.text = ''
            else:
                x = etree.Element(renv[{'em': 'i', 'strong': 'b'}.get(n, n)])
            pile[-1].append(x)
            pile.append(x)
        else:
            pile.pop()
    texte(en[pos:])
    if u.tail:
        a = u.atomes[-1]
        a.tail = None
        texte(' ' if u.tail[0] == ' ' else '')
        pile[-1].append(a)
    texte(q)
    if u.debut == 0:
        p.text = haut.text
    else:
        p[u.debut - 1].tail = haut.text
    for i, e in enumerate(list(haut)):
        p.insert(u.debut + i, e)


def attributs(rac):
    """Attributs lus par les scripts (frise de la chronologie, recherche des chiffres clefs) : repris du texte anglais affiché
    (signalé par l'auteur le 23 décembre 2026 : les titres de la frise restaient en français)."""
    def txt(e):
        return re.sub(r'\s+', ' ', ''.join(e.itertext())).strip() if e is not None else ''

    def un(e, cl):
        return next((x for x in e.iter() if isinstance(x.tag, str) and cl in (x.get('class') or '').split()), None)

    for x in rac.iter('section', 'div'):
        if x.get('data-lab') and 'fr-periode' in (x.get('class') or '').split():
            x.set('data-lab', txt(x.find('.//h2')) or x.get('data-lab'))
    for x in rac.iter('li'):
        if x.get('data-t') and 'fr-ev' in (x.get('class') or '').split():
            t, d, g, c = (txt(un(x, k)) for k in ('fr-titre', 'fr-date', 'fr-tag', 'fr-texte'))
            x.set('data-t', t or x.get('data-t'))
            x.set('data-d', d or x.get('data-d') or '')
            x.set('data-q', ' '.join((d, t, c, g)).lower())
    for x in rac.iter('div'):
        if x.get('data-nom') == 'problème':
            x.set('data-nom', 'problem')
    for x in rac.iter('article'):
        if x.get('data-q') and 'cc-carte' in (x.get('class') or '').split():
            x.set('data-q', ' '.join((txt(un(x, 'cc-lib')), txt(un(x, 'cc-txt')))).lower())


def biblio(sec):
    from locale import strxfrm
    for x in sec.iter('h2', 'h3', 'h4'):
        t = (x.text or '').strip()
        if t == 'Œuvres citées dans le cours':
            x.text = 'Works cited in the course'
        if t.startswith('Bibliographie'):
            x.text = {'Bibliographie de la page': 'References', 'Bibliographie du corrigé': 'References for the model answer'}.get(t, 'References')
    import unicodedata
    cle = lambda e: ''.join(ch for ch in unicodedata.normalize('NFD', ''.join(e.itertext()).lower()) if not unicodedata.combining(ch))
    if 'biblio-generale' in (sec.get('class') or ''):
        return biblio_generale(sec, cle)
    ps = [x for x in sec if x.tag == 'p' and (x.get('id') or '').startswith('ref-')]
    if not ps:                                   # page d'auteur : notices sans ancre, dans l'ordre des dates
        for x in sec:
            if x.tag == 'p':
                R.notice(x)
    for x in ps:
        R.notice(x)
    if ps:
        i = sec.index(ps[0])
        ordre = sorted(ps, key=cle)
        for x in ps:
            sec.remove(x)
        for k, x in enumerate(ordre):
            sec.insert(i + k, x)


def biblio_generale(sec, cle):
    """Bibliographie du site : notices traduites, puis reclassées par lettre, le nom anglais des institutions changeant leur place."""
    ps = [x for x in sec.iter('p') if 'ref-gen' in (x.get('class') or '')]
    groupes = {}
    for d in [x for x in sec if 'groupe-lettre' in (x.get('class') or '')]:
        h = d.find('h2')
        groupes[(h.text or '').strip()] = d
        for x in list(d):
            if x is not h:
                d.remove(x)
    for x in ps:
        for sp in x.iter('span'):
            for l in sp.iter('a'):
                l.text = R.etiquette_annale(l.text)
                l.tail = re.sub(r'\bet (\d+) autres?\b', r'and \1 more', l.tail or '')
        R.notice(x)
        x.tail = None
    for x in sorted(ps, key=cle):
        l = re.sub(r'[^a-z]', '', cle(x))[:1].upper()
        groupes[l if l in groupes else sorted(groupes)[0]].append(x)


def nombres_libres(corps):
    """Textes sans lettres hors unités (cellules de tableaux, pastilles) : nombres à l'anglaise."""
    for e in corps.iter():
        if not isinstance(e.tag, str) or e.tag in ('script', 'style'):
            continue
        if any('katex' in U.classes(a) for a in [e] + list(e.iterancestors())[:0]):
            continue
        for a in ('text', 'tail'):
            t = getattr(e, a)
            if t and re.search(r'\d', t) and not U.LETTRES.search(t) and re.search(r'\d[,\xa0\u202f ]\d|%', t):
                if 'katex' not in ' '.join(x.get('class') or '' for x in e.iterancestors()):
                    setattr(e, a, R.nombre(t))


PARAM = {}
SANS_JS = {'L’interrogation est tirée au hasard par le navigateur : activez JavaScript pour l’afficher.': 'The quiz is drawn at random by the browser: enable JavaScript to display it.',
           'Cette page a besoin de JavaScript.': 'This page needs JavaScript.'}
CODES = re.compile(r'^(?:[a-z][A-Za-z0-9]*|[A-Z][a-z]?\d?|\d{4}(?:-\d\d-\d\d)?|[a-z]+ [a-z]+|\$[^$]*\$?|France|S0|straddle|strangle)$')


def parametres(rac, reste):
    """Textes placés dans les paramètres des graphiques (attribut data-p) : dictionnaire en/parametres.dico."""
    if not PARAM:
        for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'en', 'parametres.dico'), encoding='utf8'):
            if ' ⟶ ' in l:
                a, b = l.rstrip('\n').split(' ⟶ ', 1)
                PARAM[a] = b

    def rec(x):
        if isinstance(x, dict):
            return {(PARAM.get(k, k) if k[:1].isupper() else k): rec(v) for k, v in x.items()}     # clefs : noms de pays ou de secteurs
        if isinstance(x, list):
            return [rec(v) for v in x]
        if isinstance(x, str) and x:
            if x in PARAM:
                return PARAM[x]
            if not CODES.match(x) and U.LETTRES.search(x):
                reste.add(x)
        return x
    for e in rac.xpath('//*[@data-graphe][@data-p]'):
        e.set('data-p', json.dumps(rec(json.loads(e.get('data-p'))), ensure_ascii=False))


def adapter_liens(rac, page, existantes):
    prof = page.count('/')
    ici = os.path.dirname(page)
    for e in rac.iter():
        if not isinstance(e.tag, str):
            continue
        for a in ('href', 'src', 'data-src'):
            v = e.get(a)
            if not v or re.match(r'^(?:[a-z]+:|//|#|/)', v):
                continue
            ch = re.split(r'[?#]', v)[0]
            cible = os.path.normpath(os.path.join(ici, ch)) if ch else page
            fr = '../' * (prof + 1) + cible + v[len(ch):]          # adresse du fichier français, vue depuis en/
            if cible.endswith('.html'):
                if cible not in existantes:
                    e.set(a, fr)
            elif cible.startswith('assets/js/') and cible.count('/') == 2 or cible.startswith('assets/js/eco/') or cible in N.IMAGES:
                pass                # scripts : version anglaise dans en/assets/js
            else:
                e.set(a, fr)


def langue(rac, page, anglais):
    prof = page.count('/')
    haut = '../' * prof
    for d in rac.xpath('//div[@class="langue"]'):
        for x in list(d):
            d.remove(x)
        fr = etree.SubElement(d, 'a')
        en = etree.SubElement(d, 'a')
        fr.text, en.text = 'FR', 'EN'
        ac, au = (en, fr) if anglais else (fr, en)
        ac.set('class', 'actif')
        ac.set('href', '#')
        ac.set('aria-current', 'true')
        au.set('href', ('../' + haut + page) if anglais else (haut + 'en/' + page))
        au.set('hreflang', 'fr' if anglais else 'en')
        au.set('lang', 'fr' if anglais else 'en')
        d.set('aria-label', 'Language' if anglais else 'Langue')


GRISE = re.compile(r'<span aria-disabled="true"[^>]*lang="en"[^>]*>EN</span>')
ACTIF = re.compile(r'(<div class="langue"[^>]*><a class="actif" href="#" aria-current="true">FR</a>)<a href="[^"]*" hreflang="en" lang="en">EN</a>')


def boutons(racine, pages):
    """Active le bouton EN des pages françaises qui ont une version anglaise, et le laisse grisé sur les autres."""
    n = 0
    for f in glob.glob(os.path.join(racine, '*.html')) + glob.glob(os.path.join(racine, '*/*.html')):
        p = os.path.relpath(f, racine)
        if p.startswith(('en/', 'outils/')):
            continue
        h = open(f, encoding='utf8').read()
        if p in pages:
            lien = '<a href="' + '../' * p.count('/') + 'en/' + p + '" hreflang="en" lang="en">EN</a>'
            g = GRISE.sub(lambda m: lien, h, count=1)
            n += 1
        else:
            g = ACTIF.sub(r'\1<span aria-disabled="true" title="Version anglaise en préparation" lang="en">EN</span>', h, count=1)
        if g != h:
            open(f, 'w', encoding='utf8').write(g)
    return n


def _article_the():
    """« according to INDEC » devenu « according to Instituto Nacional… » : l'article anglais des noms écrits en toutes lettres."""
    sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    import noms_sigles
    import regles
    noms = {regles.institution(n) for n, a in noms_sigles.ARTICLES.items() if a in ("l'", 'la', 'le')}
    motif = '|'.join(sorted((re.escape(_html.escape(n, False)).replace('\\ ', '[ \u00a0]') for n in noms), key=len, reverse=True))
    return re.compile(r'(<a\b[^>]*class="cite"[^>]*>)(?=(?:' + motif + r')[ \u00a0]\()')


R_THE = None
RENVOI = re.compile(r'((?:<(?:p|li|td)\b[^>]*>|[.!?][\s\u00a0])(?:<(?:b|i|strong|em)>)?)(<a class="cite ren-doc"[^>]*>)document')
BLOC = re.compile(r'</?(?:p|h\d|li|div|td|th|section|details|summary|figcaption|blockquote|br)\b[^>]*>')


def article_the(s):
    global R_THE
    R_THE = R_THE or _article_the()

    def f(m):
        t = re.sub(r'<[^>]*>', '', BLOC.sub('. ', re.sub(r'^[^<]*>', '', s[max(0, m.start() - 160):m.start()]))).replace('\u00a0', ' ')
        if re.search(r'(?:\b(?:[Tt]he|same|association|its|French|British|American)|[(\[])\s*$', t):
            return m.group(0)
        tete = re.search(r'(?:^|[.!?])\s*$', t)
        return ('The ' if tete else 'the ') + m.group(1)
    return R_THE.sub(f, s)


def ecrire(rac, f):
    os.makedirs(os.path.dirname(f), exist_ok=True)
    s = '<!DOCTYPE html>\n' + LH.tostring(rac, encoding='unicode', method='html')
    s = RENVOI.sub(r'\1\2Document', s)                       # « Document 8 counts… » en tête de phrase
    s = s.replace('thomashossen.github.io/prepena/generateurs/', 'thomashossen.github.io/prepena/en/generateurs/')
    s = article_the(s)
    open(f, 'w', encoding='utf8').write(s)


LIGNES = {('Partners', 'in research'): ('Research', 'partners'), ('Partners', '(social)'): ('Social', 'partners')}
ANNALES = {'Problem': 'Question paper', 'Solution': 'Model answer', 'Show the solution': 'Show the model answer'}


def main():
    racine = sys.argv[1].rstrip('/')
    etat = '--etat' in sys.argv
    motifs = [a for a in sys.argv[2:] if not a.startswith('--')] or ['*.html', '*/*.html']
    mem = M.Memoire()
    manq = {}
    pages, bilan = {}, {}
    for m in motifs:
        for f in sorted(glob.glob(os.path.join(racine, m))):
            p = os.path.relpath(f, racine)
            if p.startswith(('en/', 'outils/')):
                continue
            rac = U.lire(f)
            us, bs = U.unites(rac)
            tr = [(u, mem.chercher(u.masque)) for u in us]
            n = sum(1 for _, e in tr if e is None)
            bilan[p] = (n, len(tr))
            if n == 0:
                pages[p] = (rac, tr, bs)
    print(len(pages), 'pages traduites sur', len(bilan))
    if etat:
        for p, (n, t) in sorted(bilan.items(), key=lambda x: x[1][0]):
            if 0 < n < 15:
                print('  ', p, n, '/', t)
        return
    reste_p, reste_g = set(), []
    for p, (rac, tr, bs) in pages.items():
        R.page_formules(os.path.basename(p))
        for u, en in reversed(tr):
            poser(u, en, manq)
        for b in bs:
            if 'tf-l' not in U.classes(b):          # table des figures : refaite plus bas à partir des pages anglaises
                biblio(b)
        corps = rac.find('.//body')
        for x in corps.iter('text'):            # étiquettes de dessin sur deux lignes dont l'ordre des mots change
            ts = list(x.iter('tspan'))
            v = LIGNES.get(tuple((y.text or '').strip() for y in ts))
            for y, w in zip(ts, v or ()):
                y.text = w
        if p.startswith('annales/'):            # sujets de concours : « Model answer », et non « Solution » comme pour un exercice
            for x in corps.iter('h2', 'summary'):
                if (x.text or '').strip() in ANNALES:
                    x.text = ANNALES[x.text.strip()]
        nombres_libres(corps)
        for e in corps.iter('span'):            # formules isolées, hors des unités de texte
            if 'katex' in U.classes(e):
                R.katex(e)
                R.mots_formule(e, manq)
        for x in rac.iter('noscript'):
            for y in x.iter():
                if y.text and y.text.strip() in SANS_JS:
                    y.text = SANS_JS[y.text.strip()]
        parametres(rac, reste_p)
        attributs(rac)
        rac.set('lang', 'en')
        if p == 'glossaire.html':
            N.glossaire(rac)
        adapter_liens(rac, p, pages)
        langue(rac, p, True)
        ecrire(rac, os.path.join(racine, 'en', p))
        if p.startswith('generateurs/'):
            G.page(racine, p, reste_g)
    if reste_g:
        print(len(reste_g), 'textes de générateurs non traduits :', reste_g[:6])
    if 'figures-et-tableaux.html' in pages:
        sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
        import table_figures
        table_figures.anglais(os.path.join(racine, 'en'))
    G.francaises(racine, pages)
    print('boutons EN actifs :', boutons(racine, pages))
    im = N.images(racine)
    if im:
        print('étiquettes de dessins non traduites :', im)
    if reste_p:
        print('paramètres de figures non traduits :', sorted(reste_p))
    print('restes des scripts :', N.rendre(racine, mem, pages, manq))
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
    import recherche_texte                              # index de la recherche dans le texte, sur les pages définitives
    recherche_texte.indexer(racine)
    recherche_texte.indexer(os.path.join(racine, 'en'))
    if manq:
        json.dump(manq, open('/tmp/tr/mots_formules.json', 'w'), ensure_ascii=False, indent=0)
        print(len(manq), 'mots de formules à traduire')


if __name__ == '__main__':
    main()

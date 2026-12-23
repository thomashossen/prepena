# -*- coding: utf-8 -*-
"""Page « Table des figures et des tableaux » (demande de l'auteur, 23 décembre 2026, 22 h 47), sans chapô, reliée depuis le plan du site.
Écrite après la numérotation : pour chaque chapitre, les figures puis les tableaux, avec leur légende courte (première phrase, sans la source) et leur page.
En anglais, la liste n'est pas traduite : elle est refaite à partir des légendes des pages anglaises (i18n/rendre.py, `anglais`)."""
import copy
import glob
import os
import re

from bs4 import BeautifulSoup, NavigableString

from numeros_figures import _cle

NOM = 'figures-et-tableaux.html'
TITRE = 'Table des figures et des tableaux'
FIN = re.compile(r'(?<=[^\s.A-ZÀÉ])\.\s+(?=[A-ZÀÉÈ«“])')
SOURCE = re.compile(r'\s*[,;]?\s*(?:\(?(?:d’après|selon|données(?: harmonisées)? (?:de|du|d’)|calculée?s? à partir|according to|after|from|based on|(?:harmonised )?data from|(?:harmonised )?data provided|calculated (?:from|on)|drawing on|adapted from)[^,;]*)$', re.I)


def _tronquer(racine, noeud, texte):
    """Garde `texte` à la place du nœud et retire tout ce qui le suit dans la légende."""
    neuf = NavigableString(texte)
    noeud.replace_with(neuf)
    x = neuf
    while x is not None and x is not racine:
        for y in list(x.next_siblings):
            y.extract()
        x = x.parent


def _visible(b):
    """Nœuds de texte visibles : la version MathML d'une formule est écartée."""
    return [n for n in b.find_all(string=True) if not n.find_parent(class_='katex-mathml')]


def _longueur(b):
    return len(''.join(_visible(b)))


def _couper(b, motif, mini):
    avant, prof = 0, 0
    for n in _visible(b):
        if n.find_parent(class_='katex'):                      # ponctuation collée à une formule, pour ne pas passer seule à la ligne
            if re.fullmatch(r'[\s\u00a0]*[:;]', n) and '[:;]' in motif and avant >= mini and prof == 0:
                _tronquer(b, n, '')
                return
        else:
            for m in re.finditer(motif, n):
                d = n[:m.start()]
                if avant + m.start() >= mini and prof + d.count('(') - d.count(')') == 0:
                    _tronquer(b, n, d)
                    return
        avant += len(n)
        prof += n.count('(') - n.count(')')


def courte(fc):
    b = BeautifulSoup('<span>' + ''.join(str(x) for x in copy.copy(fc).contents) + '</span>', 'html.parser').span
    for x in b.select('.fig-num'):
        x.decompose()
    for n in _visible(b):                                                             # première phrase
        if n.find_parent(class_='katex'):
            if n.strip() == '.':                                                      # point collé à une formule
                _tronquer(b, n, '')
                break
            continue
        m = FIN.search(n)
        if m and not n.find_parent('a'):
            _tronquer(b, n, n[:m.start()])
            break
    for c in b.select('a.cite'):                                                      # source : tout ce qui suit « , d'après »
        p = c.previous_sibling
        while p is not None and not isinstance(p, NavigableString):
            p = p.previous_sibling
        m = SOURCE.search(p) if p is not None else None
        if m:
            _tronquer(b, p, p[:m.start()])
            break
    # légende encore longue : l'explication qui suit « : » ou « ; » reste sur la page, puis ce qui suit la première virgule
    for seuil, motif in ((130, r'[\s\u00a0]*[:;][\s\u00a0]'), (200, r',\s')):
        if _longueur(b) > seuil:
            _couper(b, motif, 25 if seuil == 130 else 40)
    for a in b.select('a'):
        a.unwrap()
    for x in b.select('[id]'):
        del x['id']
    h = re.sub(r'\s+', ' ', b.decode_contents()).strip()
    return re.sub(r'(?:&nbsp;|[\s\u00a0,;:.])+$', '', h)


def collecter(racine):
    """{chapitre: {'figure': [(numéro, adresse, légende, page)], 'tableau': […]}}"""
    R = {}
    for d in sorted(glob.glob(os.path.join(racine, 'chapitre-*')), key=lambda x: int(x.rsplit('-', 1)[1])):
        n = d.rsplit('-', 1)[1]
        R[n] = {'figure': [], 'tableau': []}
        for f in sorted(glob.glob(os.path.join(d, '*.html')), key=_cle):
            if os.path.basename(f) in ('fiche-synthese.html', 'interrogation.html', 'feuille-problemes.html'):
                continue
            h = open(f, encoding='utf-8').read()
            if 'fig-num' not in h:
                continue
            m = re.match(r'(\d+(?:-\d+)+)-', os.path.basename(f))
            for fc in BeautifulSoup(h, 'html.parser').select('main figcaption'):
                sp, fig = fc.select_one('.fig-num'), fc.find_parent('figure')
                q = re.match(r'(Tableau|Table|Figure|Interactive figure)\b.*?(\d+\.\d+)\s*$', sp.get_text().replace('\u00a0', ' ').strip()) if sp else None
                if q and fig is not None:
                    R[n]['tableau' if q[1].startswith('Table') else 'figure'].append(
                        (q[2], f'chapitre-{n}/{os.path.basename(f)}#{fig.get("id", "")}', courte(fc), m.group(1).replace('-', '.') if m else ''))
    return R


def _ligne(x):
    return (f'<li><a href="{x[1]}"><span class="tf-n">{x[0]}</span><span class="tf-t">{x[2]}</span><span class="tf-p">{x[3]}</span></a></li>')


def ecrire(racine):
    import ecrire as E
    R = collecter(racine)
    c, nf, nt = [f'<h1 class="titre">{TITRE}</h1>'], 0, 0
    for n, l in R.items():
        h1 = BeautifulSoup(open(os.path.join(racine, f'chapitre-{n}', 'index.html'), encoding='utf-8').read(), 'html.parser').select_one('main h1')
        for x in h1.select('.n, .num, .surtitre'):
            x.decompose()
        t = re.sub(r'^\s*(?:Chapitre\s+)?\d+\s*[.:·–]?\s*', '', h1.get_text(' ', strip=True))
        c.append(f'<section class="tf-ch"><h2><span class="n">{n}</span> <a href="chapitre-{n}/index.html">{t}</a></h2>')
        for k, lab in (('figure', 'Figures'), ('tableau', 'Tableaux')):
            if l[k]:
                c.append(f'<h3>{lab}</h3><ul class="tf-l">' + ''.join(_ligne(x) for x in l[k]) + '</ul>')
        c.append('</section>')
        nf, nt = nf + len(l['figure']), nt + len(l['tableau'])
    E.ecrire_fichier(racine, NOM, E.page_simple(NOM, TITRE, ''.join(c), '', TITRE + ' du cours, chapitre par chapitre', katex=True))
    f = os.path.join(racine, 'plan-du-site.html')
    s = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    for x in s.select('p.plan-table, li.plan-table'):
        x.decompose()
    lien = f'<a href="{NOM}">{TITRE}</a>'
    s.select_one('main p.plan-fiches').insert_after(BeautifulSoup(f'<p class="plan-fiches plan-table">{lien}</p>', 'html.parser'))
    for li in s.select('ul.plan-rub li'):
        if li.a and li.a.get('href') == 'bibliographie.html':
            li.insert_before(BeautifulSoup(f'<li class="plan-table">{lien}</li>', 'html.parser'))
    open(f, 'w', encoding='utf-8').write(str(s))
    print('table des figures et des tableaux :', nf, 'figures,', nt, 'tableaux')


def anglais(racine_en):
    """Remplace les légendes de la page anglaise par celles des pages anglaises."""
    f = os.path.join(racine_en, NOM)
    L = {x[1]: x[2] for l in collecter(racine_en).values() for k in l for x in l[k]}
    s = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    n = 0
    for a in s.select('.tf-l a'):
        v = L.get(a['href'])
        if v:
            t = a.select_one('.tf-t')
            t.clear()
            t.append(BeautifulSoup(v, 'html.parser'))
        else:
            n += 1
    open(f, 'w', encoding='utf-8').write(str(s))
    if n:
        print('table des figures : légendes restées en français :', n)


if __name__ == '__main__':
    ecrire(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')))

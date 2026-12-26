# -*- coding: utf-8 -*-
"""Recherche approfondie (demande de l'auteur, 25 décembre 2026, 14 h 10) : index du texte intégral du site et page « Recherche ».

`indexer(racine)` lit les pages construites et écrit `assets/texte/<lot>.js` et `assets/texte/lots.js`. Il est appelé à la fin de i18n/rendre.py,
pour le français puis pour `en/`, donc après toutes les passes qui modifient les pages.
Une page = [adresse, étiquette, titre, rubrique, [[ancre, titre de la partie, texte], …]] ; les paragraphes d'une partie sont séparés par « \\n ».
Une formule courte est gardée entre \\x01 et \\x02 (affichée, jamais cherchée), une formule longue devient « … ».
Les éléments écartés (ECARTES) le sont aussi dans assets/js/trouver.js, qui surligne les occurrences dans la page : les deux listes doivent rester identiques,
car l'adresse d'un résultat porte le rang de l'occurrence dans la page."""
import glob
import json
import os
import re

from lxml import html as LH

NOM = 'recherche.html'
TITRE = 'Recherche'
RUBRIQUES = ['cours', 'annales', 'glossaire', 'auteurs', 'reperes', 'biblio']   # reperes : chiffres clefs et chronologie
TAILLE = 1_300_000                                                              # caractères par lot, au plus
BALISES = {'script', 'style', 'svg', 'noscript', 'button', 'iframe', 'nav', 'select', 'input', 'textarea', 'template'}
ECARTES = {'fil', 'qexp', 'probleme', 'figure-seule', 'minuteur', 'glos-pages', 'cc-barre', 'cc-pied', 'lettres', 'voisins', 'marquer', 'sur-page', 'fr-liens', 'saut', 'sr', 'appel', 'lien-ref', 'katex-mathml'}
# étiquettes suivies sans espace du texte qu'elles annoncent (« Proposition 1 », « Document 1 », une date) : une espace est ajoutée entre deux lettres ou chiffres ; même liste dans trouver.js
ETIQUETTES = {'n', 'qn', 'ann-doc-n', 'fr-date', 'pb-n', 'taf-s', 'taf-n', 'gb-lib', 'gb-titre', 'dn-n', 'gt-odd-n', 'gt-lettre'}
PORTEURS = {'g-crit', 'g-total', 'ann-resume'}
BLOCS = {'p', 'div', 'li', 'ul', 'ol', 'dl', 'dt', 'dd', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'section', 'article', 'details', 'summary',
         'figure', 'figcaption', 'blockquote', 'pre', 'header', 'footer', 'main', 'label', 'hr'}
TITRES = {'h2', 'h3', 'h4', 'h5', 'h6', 'dt', 'summary'}


def classes(e):
    return set((e.get('class') or '').split())


def etiquette(e):
    p = e.getparent()
    return bool(classes(e) & ETIQUETTES) or e.tag == 'b' or p is not None and bool(classes(p) & PORTEURS) or (e.get('href') or '').startswith('#appel')


def espacer(t):
    return re.sub(r'\x03', '', re.sub(r'(?<=[^\W_])\x03+(?=[^\W_])', ' ', t))


def ecarte(e):
    if e.tag in BALISES:
        return True
    c = classes(e)
    return bool(c & ECARTES) or e.get('id') == 'bibliographie'        # bibliographie d'une page : la bibliographie générale suffit


class Lecteur:
    """Parcours dans l'ordre du document : une liste de parties [ancre, titre, texte]."""

    def __init__(self):
        self.parties = [['', '', []]]
        self.ancre = ''

    def partie(self, ancre, titre):
        d = self.parties[-1]
        if not ''.join(d[2]).strip():
            d[0], d[1] = ancre, titre or d[1]
        else:
            self.parties.append([ancre, titre or '', []])

    def dire(self, t):
        if t:
            self.parties[-1][2].append(re.sub(r'\s+', ' ', t.replace('\u200b', '')))

    def saut(self):
        self.parties[-1][2].append('\n')

    def formule(self, e):
        v = e.xpath('.//span[contains(concat(" ",@class," ")," katex-html ")]')
        t = re.sub(r'[\s\u200b]+', '', ''.join(''.join(x.itertext()) for x in v))
        self.dire('\x01' + t + '\x02' if 0 < len(t) <= 14 else '…')

    def titre(self, e):
        def rec(x):
            if not isinstance(x.tag, str) or 'katex-mathml' in classes(x) or classes(x) & {'appel', 'lien-ref'}:
                return ''
            return (x.text or '') + ''.join(rec(c) + (c.tail or '') for c in x) + ('\x03' if etiquette(x) else '')
        return re.sub(r'\s+', ' ', espacer(rec(e))).replace('\u200b', '').strip()

    def lire(self, e):
        if not isinstance(e.tag, str) or ecarte(e):
            return
        if 'katex' in classes(e):
            self.formule(e)
            return
        bloc, avant = e.tag in BLOCS, self.ancre
        ident = e.get('id') or ''
        if e.tag == 'h1':
            return
        if e.tag in TITRES:
            t = self.titre(e)
            if e.tag == 'h2' and ident:
                self.ancre = avant = ident          # vaut pour tout ce qui suit dans la page
            self.partie(ident or self.ancre, t if len(t) <= 160 else t[:160].rsplit(' ', 1)[0] + ' …')
        elif ident and bloc and ident != 'contenu':
            self.ancre = ident
            self.partie(ident, '')
        if bloc:
            self.saut()
        if e.tag == 'br':
            self.dire(' ')
        self.dire(e.text)
        for c in e:
            self.lire(c)
            self.dire(c.tail)
        if not bloc and etiquette(e):
            self.dire('\x03')
        if bloc:
            self.saut()
        if self.ancre != avant:                     # fin d'un élément qui portait sa propre ancre
            self.ancre = avant
            self.partie(avant, '')


def parties(main):
    l = Lecteur()
    for c in main:
        l.lire(c)
        l.dire(c.tail)
    out, titre = [], {}
    for a, t, x in l.parties:
        x = re.sub(r' *\n[ \n]*', '\n', re.sub(r' {2,}', ' ', espacer(''.join(x)))).strip()
        if not x:
            continue
        titre[a] = t or titre.get(a, '')
        out.append([a, titre[a], x])
    return out


def _texte(e):
    return re.sub(r'\s+', ' ', e.text_content()).strip() if e is not None else ''


def pages(racine):
    s = open(os.path.join(racine, 'assets/js/site-donnees.js'), encoding='utf-8').read()
    D = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
    sujets = {}
    for a in D['annales']:
        sujets.setdefault(a['u'].split('#')[0], []).append(a)
    R = {r: [] for r in RUBRIQUES}

    def main(f):
        if not os.path.exists(os.path.join(racine, f)):       # page dont la traduction n'est pas complète
            return None
        return LH.parse(os.path.join(racine, f), LH.HTMLParser(encoding='utf-8')).getroot().find('.//main')

    def cle(f):
        return [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', f)]
    for f in sorted((os.path.relpath(x, racine) for x in glob.glob(os.path.join(racine, 'chapitre-*', '*.html'))), key=cle):
        b = os.path.basename(f)
        if b in ('fiche-synthese.html', 'interrogation.html', 'feuille-problemes.html'):       # reprises du cours
            continue
        m = main(f)
        if m is None:                                   # page de redirection
            continue
        h = m.find('.//h1')
        if h is None:
            h = m.getroottree().getroot().find('.//h1')
        n = h.find('span[@class="n"]')
        num = _texte(n) or f.split('/')[0].rsplit('-', 1)[1]
        t = _texte(h)
        R['cours'].append([f, num, t[len(num):].strip() if n is not None else t, parties(m)])
    for f in sorted((os.path.relpath(x, racine) for x in glob.glob(os.path.join(racine, 'annales', '*.html'))), key=cle):
        S = sujets.get(f, [])
        m = main(f)
        if m is None:
            continue
        R['annales'].append([f, S[0]['c'] if S else _texte(m.find('.//h1')), ' · '.join(x['t'] for x in S[:4]) if S else _texte(m.find('.//h1')), parties(m)])
    for a in D['auteurs']:
        if os.path.exists(os.path.join(racine, a['u'])):
            R['auteurs'].append([a['u'], '', a['n'], parties(main(a['u']))])
    g = []
    m = main('glossaire.html')
    for e in m.iter('div') if m is not None else ():
        if 'glos-entree' in classes(e) and e.get('id'):      # sans identifiant : simple renvoi vers une autre entrée
            p = parties(e)
            g.append(['glossaire.html#' + e.get('id'), '', _texte(e.find('dt')), [[e.get('id'), '', '\n'.join(x[2] for x in p)]]])
    R['glossaire'] = g
    for f in ('chiffres-clefs.html', 'chronologie.html'):
        m = main(f)
        if m is None:
            continue
        R['reperes'].append([f, '', _texte(m.find('.//h1')), parties(m)])
    m = main('bibliographie.html')
    if m is not None:
        R['biblio'].append(['bibliographie.html', '', _texte(m.find('.//h1')), parties(m)])
    return R


def indexer(racine):
    d = os.path.join(racine, 'assets/texte')
    os.makedirs(d, exist_ok=True)
    for f in glob.glob(d + '/*.js'):
        os.remove(f)
    lots, tot = [], 0
    R = pages(racine)

    def ecrire(nom, rub, L):
        nonlocal tot
        s = json.dumps([[u, n, t, rub, p] for u, n, t, p in L], ensure_ascii=False, separators=(',', ':'))
        open(os.path.join(d, nom + '.js'), 'w', encoding='utf-8').write(f'PREPENA_TEXTE("{nom}",{s});\n')
        lots.append([nom, rub, len(L)])
        tot += len(s)
    for rub in RUBRIQUES:
        L, lot, n, k = R[rub], [], 0, 0
        for i, x in enumerate(L):
            t = sum(len(b[2]) for b in x[3])
            nouveau_ch = rub == 'cours' and lot and x[0].split('/')[0] != lot[-1][0].split('/')[0]
            if lot and (nouveau_ch or n + t > TAILLE and rub != 'cours'):
                k += 1
                ecrire(f'{rub}-{k}', rub, lot)
                lot, n = [], 0
            lot.append(x)
            n += t
        if lot:
            ecrire(f'{rub}-{k + 1}', rub, lot)
    open(os.path.join(d, 'lots.js'), 'w', encoding='utf-8').write('window.PREPENA_LOTS = ' + json.dumps(lots, ensure_ascii=False) + ';\n')
    print('index de la recherche :', os.path.basename(racine.rstrip('/')) or racine, len(lots), 'lots,', sum(x[2] for x in lots), 'pages ou notions,', round(tot / 1e6, 1), 'millions de caractères')


def ecrire(racine):
    """Page « Recherche » et son lien dans le plan du site ; appelée par construire.py après table_figures.ecrire."""
    from bs4 import BeautifulSoup
    import ecrire as E
    c = (f'<h1 class="titre">{TITRE}</h1><div class="rt"><form class="rt-champ" role="search"><label class="saut" for="rt-q">Rechercher dans tout le site</label>'
         '<input id="rt-q" type="search" placeholder="Rechercher dans tout le site" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></form>'
         '<p class="rt-aide">Tout le texte du site, corrigés et annales compris. Une expression entre guillemets est cherchée telle quelle.</p>'
         '<div class="rt-filtres" id="rt-filtres" role="group" aria-label="Filtrer par rubrique"></div><p class="rt-etat" id="rt-etat" aria-live="polite"></p>'
         '<ul class="rt-liste" id="rt-liste"></ul><button type="button" class="rt-suite" id="rt-suite" hidden></button></div>')
    E.ecrire_fichier(racine, NOM, E.page_simple(NOM, TITRE, c, '', 'Rechercher un mot ou une expression dans tout le texte du site', ('assets/js/trouver.js', 'assets/js/recherche.js')))
    f = os.path.join(racine, 'plan-du-site.html')
    s = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    for x in s.select('.plan-recherche'):
        x.decompose()
    lien = f'<a href="{NOM}">Recherche</a>'
    # en bas de page seulement (demande de l'auteur, 25 décembre 2026, 23 h 19)
    # après « Chronologie » : la bibliographie générale n'est plus que dans le bas de page (auteur, 26 décembre 2026, 11 h 36)
    lis = [li for li in s.select('ul.plan-rub li') if li.a and li.a.get('href') == 'chronologie.html']
    assert len(lis) == 1, 'plan du site : rubrique « Chronologie » introuvable'
    for li in lis:
        li.insert_after(BeautifulSoup(f'<li class="plan-recherche">{lien}</li>', 'html.parser'))
    open(f, 'w', encoding='utf-8').write(str(s))


if __name__ == '__main__':
    import sys
    indexer(sys.argv[1] if len(sys.argv) > 1 else os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')))

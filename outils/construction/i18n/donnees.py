# -*- coding: utf-8 -*-
"""Données et scripts de la version anglaise : en/assets/js/*.js, et glossaire reclassé dans l'ordre anglais."""
import glob
import json
import os
import re
import unicodedata

import js_en as J
import regles as R
import unites as U
from lxml import etree
from lxml import html as LH

DONNEES = {'site-donnees': 'PREPENA', 'figures-donnees': 'PREPENA_FIGURES', 'concours-donnees': 'PREPENA_CONCOURS',
           'glossaire-donnees': 'PREPENA_GLOSSAIRE', 'qcm-donnees': 'PREPENA_QCM'}
# champs textuels de chaque fichier de données (les autres sont des adresses, des identifiants ou des nombres)
CHAMPS = {'site-donnees': {'t', 'p', 'titre', 'n', 'd', 'c'}, 'figures-donnees': {'n', 't'},
          'concours-donnees': {'nom', 'court', 'org', 'epreuve', 'duree', 'coeff', 'ref', 't', 'e', 'n'},
          'glossaire-donnees': {'t', 'd'}, 'qcm-donnees': {'q', 'o', 'e'}}
ADRESSES = {'u', 'url'}
DICOS = {'interface.dico': None, 'figures.dico': None}


def lire(racine, nom):
    s = open(os.path.join(racine, 'assets/js', nom + '.js'), encoding='utf8').read()
    return json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))


def fragment(txt):
    r = LH.fragment_fromstring('<div>' + txt + '</div>')
    s = []
    U._unites_de(r, s)
    return r, [u.normaliser() for u in s]


def interieur(r):
    s = LH.tostring(r, encoding='unicode')
    return s[s.index('>') + 1:s.rindex('</div>')]


def textes(nom, d):
    """Chaînes traduisibles d'une donnée, dans l'ordre."""
    ch = CHAMPS[nom]

    def rec(x, clef=None):
        if isinstance(x, dict):
            for k, v in x.items():
                if nom == 'site-donnees' and k in ('n', 'c') and re.match(r'^\d$', str(v)):
                    continue
                yield from rec(v, k)
        elif isinstance(x, list):
            for v in x:
                yield from rec(v, clef)
        elif isinstance(x, str) and clef in ch and x:
            yield x
    yield from rec(d)


def figures(racine, existantes):
    """Index des figures : légendes relevées dans les pages anglaises déjà écrites (même règle que numeros_figures.py)."""
    pages, out = {}, []
    for x in lire(racine, 'figures-donnees'):
        x = dict(x)
        u = x['u']
        if u in existantes:
            if u not in pages:
                pages[u] = U.lire(os.path.join(racine, 'en', u))
            fc = pages[u].xpath('//figure[@id="%s"]//figcaption' % x['a'])
            if fc:
                t = LH.fromstring(LH.tostring(fc[0], encoding='unicode'))
                for y in t.xpath('.//*[contains(concat(" ",@class," ")," fig-num ") or contains(concat(" ",@class," ")," katex-mathml ")]'):
                    y.drop_tree()
                x['t'] = re.sub(r'\s+', ' ', t.text_content()).strip()[:220]
            x['n'] = x['n'].replace('Figure interactive', 'Interactive figure').replace('Tableau', 'Table')
        else:
            x['u'] = '../' + u
        out.append(x)
    return out


def rendre(racine, mem, existantes, manq):
    """Écrit les fichiers de données et les scripts traduits. Renvoie le nombre de chaînes restées en français."""
    from rendre import poser
    dest = os.path.join(racine, 'en/assets/js')
    os.makedirs(dest + '/eco', exist_ok=True)
    reste = {}

    def tr(txt, nom):
        r, us = fragment(txt)
        if not us:
            t = R.nombre(txt)
            return t
        en = [mem.chercher(u.masque) for u in us]
        if any(e is None for e in en):
            reste[nom] = reste.get(nom, 0) + 1
            return txt
        for u, e in reversed(list(zip(us, en))):
            poser(u, e, manq)
        t = interieur(r)
        return t if '<' in txt or '&' in txt else LH.fragment_fromstring('<div>' + t + '</div>').text_content()

    def rec(x, nom, clef=None):
        if isinstance(x, dict):
            return {(k if nom != 'qcm-donnees' or k in existantes or '/' not in k else k): rec(v, nom, k) for k, v in x.items()}
        if isinstance(x, list):
            return [rec(v, nom, clef) for v in x]
        if isinstance(x, str):
            if clef in ADRESSES:
                return x if x.split('#')[0] in existantes else '../' + x
            if clef in CHAMPS[nom] and x and not (nom == 'site-donnees' and re.match(r'^\d$', x)):
                return tr(x, nom)
        return x

    for nom, var in DONNEES.items():
        f = os.path.join(racine, 'assets/js', nom + '.js')
        if not os.path.exists(f):
            continue
        s = open(f, encoding='utf8').read()
        d = figures(racine, existantes) if nom == 'figures-donnees' else rec(lire(racine, nom), nom)
        open(os.path.join(dest, nom + '.js'), 'w', encoding='utf8').write(
            s[:s.index('=') + 1] + json.dumps(d, ensure_ascii=False) + ';\n')
    for f in glob.glob(os.path.join(racine, 'assets/js/*.js')) + glob.glob(os.path.join(racine, 'assets/js/eco/*.js')):
        rel = os.path.relpath(f, os.path.join(racine, 'assets/js'))
        if rel[:-3] in DONNEES:
            continue
        D = {}
        fig = rel == 'graphes-cours.js'
        for dn in (('figures.dico',) if fig else ('exercices.dico',) if rel == 'eco/flash.js' else ('interface.dico',)):
            os.environ['DICO'] = dn
            D.update(J.dico())
        m = []
        t = J.traduire(open(f, encoding='utf8').read(), D, m, fig)
        if m:
            reste[rel] = len(m)
        open(os.path.join(dest, rel), 'w', encoding='utf8').write(t)
    return reste


def cle(t):
    t = ''.join(c for c in unicodedata.normalize('NFD', t.lower()) if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


def glossaire(rac):
    """Reclasse les entrées du glossaire selon le terme anglais et refait la barre des lettres."""
    groupes = rac.xpath('//div[@class="groupe-lettre"]')
    if not groupes:
        return
    entrees = rac.xpath('//div[contains(@class,"glos-entree")]')
    haut, i = groupes[0].getparent(), groupes[0].getparent().index(groupes[0])
    for g in groupes:
        haut.remove(g)
    par = {}
    import glossaire as _g
    for e in entrees:
        e.tail = None
        if 'glos-renvoi' in e.get('class'):                 # même règle qu'en français, sur les titres anglais
            t = ''.join(e.find('dt').itertext()).strip()
            if t in _g.SANS_ANGLAIS or not _g.renvoi_utile(t, ''.join(e.find('dd').find('a').itertext())):
                continue
        k = cle(''.join(e.find('dt').itertext()))
        par.setdefault(k[0].upper() if k[:1].isalpha() else '#', []).append((k, e))
    lettres = sorted(x for x in par if x != '#') + (['#'] if '#' in par else [])
    for j, l in enumerate(lettres):
        g = etree.Element('div', {'class': 'groupe-lettre'})
        h = etree.SubElement(g, 'h2', {'id': 'l-' + (l if l != '#' else 'autres')})
        h.text = l
        dl = etree.SubElement(g, 'dl')
        for _, e in sorted(par[l], key=lambda x: x[0]):
            dl.append(e)
        haut.insert(i + j, g)
    for nav in rac.xpath('//nav[@class="lettres"]'):
        for a in list(nav):
            nav.remove(a)
        for l in lettres:
            a = etree.SubElement(nav, 'a', {'href': '#l-' + (l if l != '#' else 'autres')})
            a.text = l


# ---------------------------------------------------------------- dessins des sujets (fichiers SVG), étiquettes traduites
IMAGES = {'assets/img/annales/%s.svg' % n for n in (
    'an-2019-depenses', 'an-2019-desendettement', 'an-2019-recettes', 'an-2021-diplomes', 'an-2021-emplois', 'an-2024-cotisations', 'an-2024-d5d1',
    'an-2024-d9d1', 'an-2024-d9d5', 'ifp-2026-inegalites-redistribution', 'ifp-2026-relance-schema', 'police-2025-raisonnement-marge',
    'police-2026-inflation-bce', 'police-2026-dette-publique')}
ETIQUETTES = {
    'Relance': 'Demand-side', 'par la demande': 'stimulus', 'Augmentation': 'Increase in', 'des dépenses': 'public', 'publiques': 'spending', 'des revenus': 'disposable', 'disponibles': 'income',
    'Hausse des dépenses': 'Higher investment', 'd’investissement et': 'and consumption', 'de consommation': 'spending', 'de la production': 'output', 'Nouveaux revenus': 'New income',
    '(dont hausse des': '(including higher', 'recettes publiques)': 'public revenue)',
    'Milliards d’euros': 'Billion euros', 'Évolution, en %': 'Change, in %', 'Dépenses (à gauche)': 'Expenditure (left)', 'Évolution (à droite)': 'Change (right)',
    'Sans diplôme supérieur': 'No higher education degree', 'Diplômés du supérieur': 'Higher education graduates', 'Peu': 'Low-', 'Moyennement': 'Medium-', 'Très': 'High-',
    'qualifiés': 'skilled', 'Premier décile': 'First decile', 'Médiane': 'Median', 'Neuvième décile': 'Ninth decile', 'Salaires net et brut': 'Net and gross wages',
    'Taux d’inflation annuel de la zone euro, en %': 'Annual inflation rate in the euro area, in %', 'Taux d’intérêt directeur de la BCE, en %': 'ECB key interest rate, in %',
    'Dette publique de la France, en % du PIB': 'French public debt, in % of GDP', 'Dette publique de la France, en milliards d’euros': 'French public debt, in billion euros',
    'octobre 2022': 'October 2022', 'mai 2024': 'May 2024', '12 juin 2024': '12 June 2024', '3ᵉ trimestre 2024': 'Third quarter of 2024', '3\u202f303 milliards': '3,303 billion',
    '1\u202f000': '1,000', '2\u202f000': '2,000', '3\u202f000': '3,000', '10,6 %': '10.6%', '2,6 %': '2.6%', '4,25 %': '4.25%', '113,7 %': '113.7%',
    'Coût salarial': 'Labour cost', 'Salaire net': 'Net wage', 'Salaire brut': 'Gross wage', 'Avant redistribution': 'Before redistribution',
    'Après redistribution': 'After redistribution', 'Production (Kpièces)': 'Output (thousand units)', 'K€': '€ thousand'}


def images(racine):
    """Copie anglaise des dessins ; renvoie les étiquettes françaises inconnues."""
    reste = set()

    def etiquette(m):
        t = m.group(2)
        k = t.strip()
        if k in ETIQUETTES:
            return m.group(1) + t.replace(k, ETIQUETTES[k]) + m.group(3)
        x = re.fullmatch(r'([−+]?\d+),(\d+)(?:[ \u00a0\u202f]+(?:Md€|milliards?(?: d’euros)?))?', k)
        if x:
            return m.group(1) + ('€' if 'M' in k or 'mill' in k else '') + x.group(1) + '.' + x.group(2) + ('bn' if 'M' in k or 'mill' in k else '') + m.group(3)
        if re.search(r'[A-Za-zÀ-ÿ]{2}', k):
            reste.add(k)
        return m.group(0)
    for n in IMAGES:
        s = open(os.path.join(racine, n), encoding='utf8').read()
        s = re.sub(r'(<text\b[^>]*>)([^<]*)(</text>)', etiquette, s)
        f = os.path.join(racine, 'en', n)
        os.makedirs(os.path.dirname(f), exist_ok=True)
        open(f, 'w', encoding='utf8').write(s)
    return sorted(reste)

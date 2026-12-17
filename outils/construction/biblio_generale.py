"""Bibliographie générale : références du cours et références des corrigés d'annales.

La partie « cours » est calculée par annexes.py (clefs citées dans les pages) et conservée dans
travail/biblio_cours.pkl ; la partie « annales » vient de annales.BIB_ANNALES (une entrée par référence
de chaque corrigé). Une référence citée à la fois dans le cours et dans un corrigé n'apparaît qu'une fois,
avec les liens vers les pages du cours et vers les corrigés qui la citent."""
import os, pickle, re, unicodedata
from html import escape as esc
from bs4 import BeautifulSoup

ICI = os.path.dirname(os.path.abspath(__file__))
PKL = os.path.join(ICI, 'travail', 'biblio_cours.pkl')


def _ascii(t):
    return unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower()


def norm(h):
    """Texte de la notice réduit à ses lettres et chiffres, sans les libellés de liens."""
    t = BeautifulSoup(h, 'html.parser').get_text(' ')
    t = re.sub(r'\((\d{4})[a-z]{1,2}([,)])', r'(\1\2', t)      # lettres a, b… propres à chaque bibliographie
    t = re.sub(r'\b(lien|pdf|doi)\b(\s*·\s*\b(lien|pdf|doi)\b)*\s*$', '', t.strip())
    return re.sub(r'[^a-z0-9]+', '', _ascii(t))[:140]


def tri_annales(h):
    t = BeautifulSoup(h, 'html.parser').get_text(' ')
    an = re.search(r'\((\d{4})', t)
    base = _ascii(t[:an.start()] if an else t)
    base = re.sub(r'^[^a-z0-9]+', '', base)
    base = re.sub(r'^(d|de|du|des|la|le|les|l)[\s’\']+', '', base)
    return (base, an.group(1) if an else '9999', 0, '')


def sauver_cours(entrees):
    pickle.dump(entrees, open(PKL, 'wb'))


def ecrire(base, ecrire_fichier, page_simple, entrees_cours=None, refs_annales=()):
    if entrees_cours is None:
        entrees_cours = pickle.load(open(PKL, 'rb'))
    lignes = []                                   # (tri, html de la notice, liens, ident)
    index = {}
    for e in entrees_cours:
        item = {'tri': e['tri'], 'h': e['h'], 'liens': list(e['liens']), 'id': f'ref-{e["k"]}'}
        lignes.append(item)
        index.setdefault(norm(e['h']), item)
    n_ann, n_fus = 0, 0
    for r in refs_annales:
        n = norm(r['h'])
        if len(n) < 12:
            continue
        lien = (r['u'], r['l'])
        if n in index:
            item = index[n]
            if item['id'].startswith('ref-ann-'):
                pass
            else:
                n_fus += 1
            if lien not in item['liens']:
                item['liens'].append(lien)
            continue
        n_ann += 1
        item = {'tri': tri_annales(r['h']), 'h': r['h'], 'liens': [lien], 'id': f'ref-ann-{n_ann}'}
        lignes.append(item)
        index[n] = item
    lignes.sort(key=lambda x: x['tri'])
    gb = {}
    for it in lignes:
        l0 = (it['tri'][0][:1] or '#').upper()
        gb.setdefault(l0 if l0.isalpha() else '#', []).append(it)

    def ligne(it):
        liens = it['liens'][:8]
        suite = f' et {len(it["liens"]) - 8} autres' if len(it['liens']) > 8 else ''
        return (f'<p id="{esc(it["id"])}" class="ref-gen">{it["h"]} <span style="font-family:var(--sans);font-size:13px;color:var(--gris)">— '
                + ', '.join(f'<a href="{{{{RACINE}}}}{u}">{esc(lab)}</a>' for u, lab in liens) + suite + '</span></p>')
    ordre = sorted(gb, key=lambda l: (l == '#', l))
    items = ''.join(f'<div class="groupe-lettre"><h2 id="b-{"autres" if l == "#" else l}">{l}</h2>' + ''.join(ligne(it) for it in gb[l]) + '</div>' for l in ordre)
    lettres_b = ''.join(f'<a href="#b-{"autres" if l == "#" else l}">{l}</a>' for l in ordre)
    corps = (f'<h1 class="titre">Bibliographie générale</h1>'
             f'<p class="prose">Toutes les références citées dans le cours et dans les corrigés des annales, avec les pages qui les citent.</p>'
             f'<label class="saut" for="filtre-bib">Filtrer</label><input id="filtre-bib" class="filtre" type="search" placeholder="Filtrer par auteur, titre ou année" data-filtre=".ref-gen">'
             f'<nav class="lettres" aria-label="Lettres">{lettres_b}</nav>'
             f'<section class="biblio biblio-generale" style="margin-top:12px">{items}</section>')
    ecrire_fichier(base, 'bibliographie.html', page_simple('bibliographie.html', 'Bibliographie générale', corps, ''))
    print(len(lignes), 'références dans la bibliographie générale, dont', n_ann, 'propres aux corrigés et', n_fus, 'communes au cours et aux corrigés')

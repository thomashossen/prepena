"""Numérotation de toutes les figures, figures interactives et tableaux du cours (demande de l'auteur, 17 décembre 2026,
22 h 00), pour la recherche et le référencement des données.

Seuls les flottants LaTeX munis d'une étiquette recevaient un numéro, compté sur les seuls flottants LaTeX ; les figures et
tableaux ajoutés à la construction (dessins, graphiques interactifs, tableaux de données) n'en avaient pas. Cette passe
finale, idempotente, renumérote tout dans l'ordre de lecture de chaque chapitre (page du chapitre, puis pages dans l'ordre
des numéros) : une suite pour les figures, statiques ou interactives (« Figure 2.4 », « Figure interactive 2.5 »), une
autre pour les tableaux (« Tableau 2.15 »). Chaque figure sans identifiant en reçoit un (figure-2-4, tableau-2-15), pour
qu'on puisse y renvoyer. Aucun renvoi du texte ne cite ces numéros (vérifié le 17 décembre 2026), si bien qu'aucun
renvoi n'est à mettre à jour.

Écrit aussi assets/js/figures-donnees.js : window.PREPENA_FIGURES = [{u, a, n, t}] (page, ancre, numéro, légende), que la
recherche du site consulte.
"""
import glob
import json
import os
import re

from bs4 import BeautifulSoup


def _cle(f):
    b = os.path.basename(f)
    if b == 'index.html':
        return (0,)
    m = re.match(r'(\d+(?:-\d+)*)-', b)
    return (1,) + tuple(int(x) for x in m.group(1).split('-')) if m else (2, b)


def _texte(fc):
    t = BeautifulSoup(str(fc), 'html.parser')
    for x in t.select('.fig-num, .katex-mathml'):
        x.decompose()
    return re.sub(r'\s+', ' ', t.get_text()).strip()


def tout(racine):
    index = []
    total = 0
    for d in sorted(glob.glob(os.path.join(racine, 'chapitre-*')), key=lambda x: int(x.rsplit('-', 1)[1])):
        ch = d.rsplit('-', 1)[1]
        nfig = ntab = 0
        for f in sorted(glob.glob(os.path.join(d, '*.html')), key=_cle):
            if os.path.basename(f) in ('fiche-synthese.html', 'interrogation.html', 'feuille-problemes.html'):
                continue
            h = open(f, encoding='utf-8').read()
            if 'fig-num' not in h:
                continue
            soup = BeautifulSoup(h, 'html.parser')
            modif = False
            url = os.path.relpath(f, racine).replace(os.sep, '/')
            for sp in soup.select('main figcaption .fig-num'):
                lab = re.sub(r'\s*\d+(\.\d+)*\s*$', '', sp.get_text()).strip()
                if lab.startswith('Tableau'):
                    ntab += 1
                    num, pref = f'{ch}.{ntab}', 'tableau'
                elif lab.startswith('Figure'):
                    nfig += 1
                    num, pref = f'{ch}.{nfig}', 'figure'
                else:
                    continue
                nouveau = f'{lab} {num}'
                if sp.get_text() != nouveau:
                    sp.string = nouveau
                    modif = True
                fig = sp.find_parent('figure')
                if fig is not None and not fig.get('id'):
                    fig['id'] = f'{pref}-{num.replace(".", "-")}'
                    modif = True
                ancre = fig.get('id') if fig is not None else ''
                index.append({'u': url, 'a': ancre, 'n': nouveau, 't': _texte(sp.find_parent('figcaption'))[:220]})
                total += 1
            if modif:
                open(f, 'w', encoding='utf-8').write(str(soup))
    js = 'window.PREPENA_FIGURES=' + json.dumps(index, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(racine, 'assets', 'js', 'figures-donnees.js'), 'w', encoding='utf-8').write(js)
    print(total, 'figures et tableaux numérotés dans le cours')
    return total


if __name__ == '__main__':
    tout(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')))

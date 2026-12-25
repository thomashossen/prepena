# -*- coding: utf-8 -*-
"""Concours blancs INET interne n° 7 à 9 (24 décembre 2026) : gratuité des transports collectifs, commande publique locale,
déserts médicaux. Énoncés, documents (références, liens et résumés rédigés) et corrigés ; les dossiers complets, mis en page dans Word,
ne figurent pas dans ce dépôt."""
from annales_reelles import epreuve
from annales_insp_cb27 import _nb
import annales_resumes_longs as R
from annales_inet_int_cb27_docs import DOCS
from annales_inet_int_cb27_corriges import CORRIGES

SUJETS = {
    'int7': (7, 'La gratuité des transports collectifs : quels effets, quel financement ?', ['territoires', 'environnement']),
    'int8': (8, 'Comment faire de la commande publique locale un levier de développement économique ?', ['territoires', 'marches']),
    'int9': (9, 'Déserts médicaux : que peuvent faire les collectivités territoriales ?', ['territoires', 'inegalites']),
}


def _id(c):
    return f'inet-int-cb{c[-1]}-2027'


def epreuves():
    for c, (n, titre, themes) in SUJETS.items():
        ident = _id(c)
        e = epreuve('inet-int', 2027, [{'titre': titre, 'themes': themes}], type_='dossier', duree=4, coef=3, label=f'Concours blanc n° {n}')
        e.update(id=ident, cb=n, officielle=False)
        e['documents'] = [{'k': i, 'ref': r, 'lien': l, 'ouvert': False, 'html': '', 'resume': ''} for i, (r, l, _) in enumerate(DOCS[c], 1)]
        for i, (_, _, res) in enumerate(DOCS[c], 1):
            R.RESUMES_DOC[f'{ident}#{i}'] = [_nb(p) for p in res]
        yield e


def corriges(ajouter):
    for c, (blocs, refs) in CORRIGES.items():
        ajouter('', list(blocs), list(refs), cle=f'{_id(c)}#1')

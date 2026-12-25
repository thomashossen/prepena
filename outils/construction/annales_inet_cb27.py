# -*- coding: utf-8 -*-
"""Concours blancs INET externe n° 7 à 9 (24 décembre 2026) : fiscalité des successions, tourisme et territoires, encadrement
des loyers. Énoncés, documents (références, liens et résumés rédigés) et corrigés ; les dossiers complets, mis en page dans Word,
ne figurent pas dans ce dépôt."""
from annales_reelles import epreuve
from annales_insp_cb27 import _nb
import annales_resumes_longs as R
from annales_inet_cb27_docs import DOCS
from annales_inet_cb27_corriges import CORRIGES

SUJETS = {
    'ext7': (7, 'Faut-il réformer la fiscalité des successions ?', ['budget', 'inegalites']),
    'ext8': (8, 'Le tourisme : richesse ou charge pour les territoires ?', ['territoires', 'environnement']),
    'ext9': (9, 'L’encadrement des loyers : protection des locataires ou frein à l’offre ?', ['marches', 'territoires']),
}


def _id(c):
    return f'inet-ext-cb{c[-1]}-2027'


def epreuves():
    for c, (n, titre, themes) in SUJETS.items():
        ident = _id(c)
        e = epreuve('inet-ext', 2027, [{'titre': titre, 'themes': themes}], type_='dossier', duree=5, coef=3, label=f'Concours blanc n° {n}')
        e.update(id=ident, cb=n, officielle=False)
        e['documents'] = [{'k': i, 'ref': r, 'lien': l, 'ouvert': False, 'html': '', 'resume': ''} for i, (r, l, _) in enumerate(DOCS[c], 1)]
        for i, (_, _, res) in enumerate(DOCS[c], 1):
            R.RESUMES_DOC[f'{ident}#{i}'] = [_nb(p) for p in res]
        yield e


def corriges(ajouter):
    for c, (blocs, refs) in CORRIGES.items():
        ajouter('', list(blocs), list(refs), cle=f'{_id(c)}#1')

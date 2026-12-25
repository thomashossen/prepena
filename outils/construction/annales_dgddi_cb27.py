# -*- coding: utf-8 -*-
"""Concours blancs DGDDI n° 9 à 11 (identifiants cb6 à cb8 de la série 2027) (24 décembre 2026) : dissertation d'économie de trois heures, sans document.
Thèmes nouveaux dans la série : l'évasion fiscale, les petits colis, l'ajustement carbone aux frontières."""
from annales_reelles import epreuve
from annales_dgddi_cb27_corriges import CORRIGES

SUJETS = {
    'cb6': (6, 'L’évasion fiscale est-elle le symptôme d’une perte de pouvoir des États ?', 'budget international'),
    'cb7': (7, 'Faut-il taxer les petits colis du commerce en ligne ?', 'international marches'),
    'cb8': (8, 'Le mécanisme d’ajustement carbone aux frontières : instrument climatique ou protection déguisée ?', 'environnement international'),
}


def _id(c):
    return f'dgddi-{c}-2027'


def epreuves():
    for c, (n, titre, themes) in SUJETS.items():
        e = epreuve('dgddi', 2027, [{'titre': titre, 'themes': themes}], duree=3, coef=4, label=f'Concours blanc n° {n}')
        e.update(id=_id(c), cb=n, officielle=False)
        yield e


def corriges(ajouter):
    for c, (blocs, refs) in CORRIGES.items():
        ajouter('', list(blocs), list(refs), cle=f'{_id(c)}#1')

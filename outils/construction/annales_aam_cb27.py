# -*- coding: utf-8 -*-
"""Concours blancs Affaires maritimes n° 1 à 3 (24 décembre 2026) : dissertation d'économie de cinq heures, sans document.
Trois thèmes absents des sessions réelles : le transport maritime et la mondialisation, la sécurité énergétique, le brevet."""
from annales_reelles import epreuve
from annales_aam_cb27_corriges import CORRIGES

SUJETS = {
    'cb1': (1, 'Le transport maritime, maillon fort ou maillon faible de la mondialisation ?', 'international marches'),
    'cb2': (2, 'La sécurité énergétique a-t-elle un prix ?', 'environnement etat'),
    'cb3': (3, 'Faut-il protéger l’innovation par le brevet ?', 'croissance marches'),
}


def _id(c):
    return f'aam-{c}-2027'


def epreuves():
    for c, (n, titre, themes) in SUJETS.items():
        e = epreuve('aam', 2027, [{'titre': titre, 'themes': themes}], duree=5, coef=6, label=f'Concours blanc n° {n}')
        e.update(id=_id(c), cb=n, officielle=False)
        yield e


def corriges(ajouter):
    for c, (blocs, refs) in CORRIGES.items():
        ajouter('', list(blocs), list(refs), cle=f'{_id(c)}#1')

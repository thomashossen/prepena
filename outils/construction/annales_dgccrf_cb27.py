# -*- coding: utf-8 -*-
"""Concours blancs DGCCRF, option économie, n° 10 à 12 (24 décembre 2026) : deux sujets, trois heures. Énoncés et corrigés."""
from annales_reelles import epreuve
from annales_dgccrf_cb27_corriges import CORRIGES

SUJETS = {
    'cb7': (10, [('L’information suffit-elle à protéger le consommateur ?', 8, ['marches', 'etat']),
                 ('Hausse des carburants : choc de pouvoir d’achat ou signal-prix ?', 12, ['environnement', 'marches'])]),
    'cb8': (11, [('L’antisélection sur les marchés d’occasion', 8, ['marches', 'pensee']),
                 ('Les marges expliquent-elles l’inflation alimentaire ?', 12, ['marches', 'monnaie'])]),
    'cb9': (12, [('L’économie de l’abonnement', 8, ['entreprise', 'marches']),
                 ('Les marchés à terme de l’énergie protègent-ils les consommateurs ?', 12, ['environnement', 'marches'])]),
}


def epreuves():
    for c, (n, sujets) in SUJETS.items():
        e = epreuve('dgccrf', 2027, [{'titre': t, 'points': p, 'themes': th} for t, p, th in sujets], type_='questions', duree=3, coef=1,
                    label=f'Concours blanc n° {n}')
        e.update(id=f'dgccrf-{c}-2027', cb=n, officielle=False)
        yield e


def corriges(ajouter):
    for k, (blocs, refs) in CORRIGES.items():
        c, q = k.split('#')
        ajouter('', list(blocs), list(refs), cle=f'dgccrf-{c}-2027#{q}')

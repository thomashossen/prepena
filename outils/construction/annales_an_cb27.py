# -*- coding: utf-8 -*-
"""Concours blancs Assemblée nationale et Sénat n° 6 à 8 (24 décembre 2026) : quatre questions, quatre heures. Énoncés et corrigés."""
from annales_reelles import epreuve
from annales_an_cb27_corriges import CORRIGES

SUJETS = {
    'cb4': (6, [('L’euro numérique, levier de souveraineté monétaire ?', ['monnaie', 'europe']),
                ('Faut-il indexer les prestations sociales sur l’inflation ?', ['inegalites', 'budget']),
                ('Les revues de dépenses sont-elles efficaces ?', ['budget', 'etat']),
                ('Durcir l’assurance chômage réduit-il le chômage ?', ['travail', 'etat'])]),
    'cb5': (7, [('Dette publique et banques : un cercle vicieux ?', ['budget', 'monnaie']),
                ('Quels effets aurait un impôt sur les très hauts patrimoines ?', ['budget', 'inegalites']),
                ('Expliquez l’écart de salaire entre les femmes et les hommes', ['travail', 'inegalites']),
                ('Aide à la pierre ou aide à la personne ?', ['territoires', 'inegalites'])]),
    'cb6': (8, [('Les effets macroéconomiques du réarmement', ['croissance', 'budget']),
                ('Les clauses miroirs dans les accords commerciaux', ['international', 'environnement']),
                ('Faut-il rendre une autonomie fiscale aux collectivités territoriales ?', ['territoires', 'budget']),
                ('L’économie comportementale au service de l’action publique', ['etat', 'pensee'])]),
}


def epreuves():
    for c, (n, sujets) in SUJETS.items():
        e = epreuve('an', 2027, [{'titre': t, 'themes': th} for t, th in sujets], type_='questions', duree=4, coef=4, label=f'Concours blanc n° {n}')
        e.update(id=f'an-{c}-2027', cb=n, officielle=False)
        yield e


def corriges(ajouter):
    for k, (blocs, refs) in CORRIGES.items():
        c, q = k.split('#')
        ajouter('', list(blocs), list(refs), cle=f'an-{c}-2027#{q}')

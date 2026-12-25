# -*- coding: utf-8 -*-
"""Concours blancs Officier de police n° 7 à 9, IFP n° 9 à 11 et CFP n° 7 à 9 (24 décembre 2026) : questions courtes. Énoncés et corrigés."""
from annales_reelles import epreuve
from annales_questions_cb27_corriges import CORRIGES

_D = 'À partir du document et de vos connaissances, '


def tableau(lignes, legende):
    h = '<div class="tableau"><table><thead><tr>' + ''.join(f'<th>{x}</th>' for x in lignes[0]) + '</tr></thead><tbody>'
    h += ''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in li) + '</tr>' for li in lignes[1:]) + '</tbody></table></div>'
    return h + f'<p class="ann-doc-legende">{legende}</p>'


DOCUMENTS = {
    'police-cb6': ('Prix des logements anciens en France : variation sur un an au quatrième trimestre (en %)',
                   [['Année', 'Ensemble', 'Appartements', 'Maisons'], ['2015', '−0,4', '−1,1', '0,2'], ['2016', '1,5', '1,6', '1,4'], ['2017', '3,3', '4,3', '2,5'],
                    ['2018', '3,2', '3,4', '3,1'], ['2019', '3,7', '5,3', '2,6'], ['2020', '6,4', '6,4', '6,5'], ['2021', '7,1', '4,6', '9,0'], ['2022', '4,6', '3,4', '5,5'],
                    ['2023', '−3,9', '−4,1', '−3,8'], ['2024', '−2,1', '−1,8', '−2,3'], ['2025', '1,1', '1,5', '0,8']],
                   'Champ : France hors Mayotte. D’après l’INSEE (2026), indices Notaires-INSEE.'),
    'police-cb7': ('Valeur d’un euro en dollars des États-Unis à quelques dates',
                   [['Date', 'Un euro vaut'], ['Janvier 1999 (création)', '1,18 dollar'], ['Octobre 2000 (plus bas)', '0,83 dollar'], ['Été 2008 (plus haut)', '1,60 dollar'],
                    ['Juillet 2022', '1,00 dollar'], ['Début de 2025', '1,03 dollar'], ['31 décembre 2025', '1,18 dollar']],
                   'D’après la Banque centrale européenne (2025). Valeurs arrondies.'),
    'police-cb8': ('La population de la France : situation et projections',
                   [['Indicateur', '2010', '2025 ou 2026', '2040', '2070'], ['Enfants par femme', '2,02', '1,56', '–', '–'], ['Population (millions)', '–', '69,1', '–', '65,9'],
                    ['Personnes de 65 ans ou plus pour 100 personnes de 20 à 64 ans', '–', '40', '49', '62'], ['Naissances', '–', '645 000', '–', '–'], ['Décès', '–', '651 000', '–', '–']],
                   'Enfants par femme en 2010 : France métropolitaine. 2040 et 2070 : scénario central. D’après l’INSEE (2026a et 2026b).'),
}
SUJETS = {
    'police-cb6': (7, [('Pourquoi l’État réglemente-t-il certains prix ?', ['marches', 'etat']), ('La tragédie des biens communs', ['environnement', 'pensee']),
                       ('Pourquoi les cartels sont-ils instables ?', ['marches', 'entreprise']),
                       (_D + 'expliquez l’évolution récente des prix de l’immobilier ancien en France et ses conséquences', ['territoires', 'monnaie'])]),
    'police-cb7': (8, [('Le bitcoin est-il un actif de diversification ?', ['monnaie', 'numerique']), ('Comment naît une bulle spéculative ?', ['monnaie', 'marches']),
                       ('Le salaire d’efficience', ['travail', 'entreprise']),
                       (_D + 'analysez les effets du taux de change de l’euro sur la compétitivité des entreprises françaises', ['international', 'entreprise'])]),
    'police-cb8': (9, [('La corruption freine-t-elle la croissance ?', ['croissance', 'etat']), ('L’aléa moral dans l’assurance', ['marches', 'pensee']),
                       ('Taxer le tabac : élasticité et recettes', ['budget', 'marches']),
                       (_D + 'expliquez l’évolution de la population par âge en France et ses conséquences économiques', ['travail', 'budget'])]),
    'ifp-cb7': (9, [('Biens publics et passager clandestin', ['etat', 'marches']), ('Qui paie vraiment l’impôt ? L’incidence fiscale', ['budget', 'marches']),
                    ('Le rôle des anticipations en économie', ['monnaie', 'pensee']), ('La valeur actuelle nette et la décision d’investir', ['entreprise', 'monnaie'])]),
    'ifp-cb8': (10, [('La courbe de Laffer', ['budget', 'pensee']), ('Actionnaires et dirigeants : la relation d’agence', ['entreprise', 'pensee']),
                     ('Un déficit courant est-il toujours un problème ?', ['international', 'croissance']), ('Besoin en fonds de roulement et trésorerie', ['entreprise', 'monnaie'])]),
    'ifp-cb9': (11, [('La fraude à la taxe sur la valeur ajoutée', ['budget', 'europe']), ('Comment se fixe le taux d’emprunt de l’État ?', ['budget', 'monnaie']),
                     ('Schumpeter et la destruction créatrice', ['pensee', 'croissance']), ('La zone euro est-elle une zone monétaire optimale ?', ['europe', 'monnaie'])]),
    'cfp-cb7': (7, [('Consommation, épargne et investissement', 'Pourquoi les ménages épargnent-ils ?', ['croissance', 'monnaie']),
                    ('Marchés et concurrence', 'Pourquoi l’État surveille-t-il les monopoles ?', ['marches', 'etat']),
                    ('Emploi et chômage', 'Comment mesure-t-on le chômage ?', ['travail', 'pensee'])]),
    'cfp-cb8': (8, [('Budget de l’État et politique budgétaire', 'À quoi sert le budget de l’État ?', ['budget', 'etat']),
                    ('Monnaie et prix', 'Inflation et déflation : quelles différences, quels effets ?', ['monnaie', 'croissance']),
                    ('Mesure de l’activité économique', 'Quelles sont les limites du produit intérieur brut ?', ['croissance', 'environnement'])]),
    'cfp-cb9': (9, [('Protection sociale et redistribution', 'Assurance et assistance dans la protection sociale : quelles différences ?', ['inegalites', 'budget']),
                    ('Échanges internationaux et change', 'Qu’est-ce qu’un taux de change ?', ['international', 'monnaie']),
                    ('Marchés et formation des prix', 'Qu’est-ce que l’élasticité-prix de la demande ?', ['marches', 'pensee'])]),
}
REGLAGES = {'police': (2, 3), 'ifp': (2.5, 3), 'cfp': (None, None)}


def epreuves():
    for c, (n, sujets) in SUJETS.items():
        k = c.split('-')[0]; duree, coef = REGLAGES[k]; L = []
        for i, s in enumerate(sujets, 1):
            if k == 'cfp':
                L.append({'titre': f'{s[0]}. {s[1]}', 'question': s[1], 'themes': s[2], 'reperes': [f'<p><em>{CORRIGES[f"{c}#{i}"][2]}</em></p>']})
            else:
                L.append({'titre': s[0], 'themes': s[1]})
        if c in DOCUMENTS:
            t, lignes, leg = DOCUMENTS[c]; L[3]['enonce'] = f'<p><strong>{t}</strong></p>' + tableau(lignes, leg)
        e = epreuve(k, 2027, L, type_='questions', duree=duree, coef=coef, label=f'Concours blanc n° {n}')
        e.update(id=f'{c}-2027', cb=n, officielle=False)
        yield e


def corriges(ajouter):
    for cle, v in CORRIGES.items():
        c, q = cle.split('#')
        ajouter('', list(v[0]), list(v[1]), cle=f'{c}-2027#{q}')

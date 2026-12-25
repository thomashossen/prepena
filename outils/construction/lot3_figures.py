# -*- coding: utf-8 -*-
"""Lot 3 de l'audit du 25 décembre 2026 : neuf figures de contexte.
Séries annuelles (naissances et décès, émissions, électricité, construction, sécurité sociale, budget de l'Union), prix outre-mer, accès aux soins de ville
et rangs de la France parmi les Vingt-Sept. Appliqué juste après lot2_figures (construire.py) ; les ancres sont lues dans l'arbre enregistré par PREPENA_DUMP."""
import re
from lot1_figures import _u


def _eurostat(titre, code):
    return {'type': 'misc', 'author': '{Eurostat}', 'year': '2026', 'title': titre, 'howpublished': f'Base de données, tableau {code}',
            'note': _u(f'https://ec.europa.eu/eurostat/databrowser/view/{code}/default/table?lang=fr')}


BIB = {
    'INSEE2026EtatCivil': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Démographie : naissances vivantes et décès, France',
        'howpublished': 'Séries annuelles 001641590 et 001641592', 'note': _u('https://www.insee.fr/fr/statistiques/serie/001641590')},
    'INSEE2026Commences': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Nombre de logements commencés, cumul sur douze mois, France hors Mayotte',
        'howpublished': 'Série 001718270, d’après le service des données et études statistiques', 'note': _u('https://bdm.insee.fr/series/sdmx/data/SERIES_BDM/001718270')},
    'Citepa2026Secten': {'type': 'misc', 'author': '{Citepa}', 'year': '2026', 'title': 'Rapport Secten, édition 2026 : données de gaz à effet de serre', 'howpublished': 'Juin 2026',
        'note': _u('https://www.citepa.org/donnees-air-climat/donnees-gaz-a-effet-de-serre/secten/')},
    'SDES2026Conjoncture': {'type': 'misc', 'author': '{Service des données et études statistiques}', 'year': '2026', 'title': 'Conjoncture mensuelle de l’énergie : électricité',
        'note': _u('https://www.statistiques.developpement-durable.gouv.fr/conjoncture-de-lenergie-0?rubrique=24')},
    'CourComptes2026RALFSS': {'type': 'misc', 'author': '{Cour des comptes}', 'year': '2026', 'title': 'Sécurité sociale 2026', 'howpublished': 'Rapport sur l’application des lois de financement de la sécurité sociale, mai 2026',
        'note': _u('https://www.ccomptes.fr/fr/publications/securite-sociale-2026')},
    'AN2026PLACSS': {'type': 'misc', 'author': '{Assemblée nationale}', 'year': '2026', 'title': 'Projet de loi portant approbation des comptes de la sécurité sociale de l’année 2025', 'howpublished': 'Texte n° 2843',
        'note': _u('https://www.assemblee-nationale.fr/dyn/opendata/PRJLANR5L17B2843.html')},
    'DREES2026APL': {'type': 'misc', 'author': '{DREES}', 'year': '2026', 'title': 'Accessibilité aux soins de premier recours en 2024', 'howpublished': 'Jeu de données, 22 juillet 2026',
        'note': _u('https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/260722-accessibilite-aux-soins-de-premier-recours-en-2024')},
    'DREES2024APL': {'type': 'misc', 'author': '{DREES}', 'year': '2024', 'title': 'Accessibilité aux soins de premier recours en 2023', 'howpublished': 'Jeu de données, 20 décembre 2024',
        'note': _u('https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/241220_DATA_accessibilite-aux-soins')},
    'Mizzon2026PLF27': {'type': 'misc', 'author': 'Mizzon, Jean-Marie', 'year': '2026', 'title': 'Participation de la France au budget de l’Union européenne (article 55)',
        'howpublished': 'Sénat, commission des finances, projet de loi de finances pour 2027, note de présentation, 3 novembre 2026',
        'note': _u('https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_Affaires_europeennes_PLF_2027.pdf')},
    'Gouvernement2024RelationsUE': {'type': 'misc', 'author': '{Gouvernement}', 'year': '2024', 'title': 'Relations financières avec l’Union européenne', 'howpublished': 'Annexe au projet de loi de finances pour 2025',
        'note': _u('https://www2.assemblee-nationale.fr/static/17/Annexes-DL/PLF2025-Jaunes/13-Jaune%20relations_financieres_UE.pdf')},
    'DufourMonziols2023': {'type': 'misc', 'author': 'Dufour, Karine and Monziols, Martin', 'year': '2023',
        'title': 'En 2022, les prix restent plus élevés dans les DOM qu’en France métropolitaine, en particulier pour les produits alimentaires', 'howpublished': 'Insee Première, n° 1958, juillet 2023',
        'note': _u('https://www.insee.fr/fr/statistiques/7648939')},
    'Eurostat2026EsperanceVie': _eurostat('Espérance de vie par âge et par sexe', 'demo_mlexpec'),
    'Eurostat2026Pauvrete': _eurostat('Taux de risque de pauvreté par seuil de pauvreté, âge et sexe', 'ilc_li02'),
    'Eurostat2026Emissions': _eurostat('Émissions nationales nettes de gaz à effet de serre', 'sdg_13_10'),
}

# ---------------------------------------------------------------- données
_ = None
# INSEE, séries 001641590 et 001641592, mises à jour les 29 et 30 octobre 2026
NAISSANCES = [826055, 831004, 823260, 775441, 787429, 796138, 805543, 795790, 800560, 796101, 793071, 790078, 774755, 741306, 740774, 759058, 764028, 757384, 767906, 775796, 807405, 803234, 792745, 793044, 799361, 806822,
              829352, 818705, 828404, 824641, 832799, 823394, 821047, 811510, 818565, 798948, 783640, 769553, 758590, 753383, 735196, 742052, 725997, 677803, 660787, 643905]
DECES = [554958, 562428, 550724, 567755, 550259, 560393, 554738, 535389, 532527, 537527, 534386, 532887, 529814, 540533, 528121, 540313, 544604, 539267, 543409, 547266, 540601, 541029, 545241, 562467, 519470, 538081,
         526920, 531162, 542575, 548541, 551218, 545057, 569868, 569236, 559293, 593680, 593865, 606274, 609648, 613243, 668922, 661585, 675122, 639269, 643168, 647818]
assert len(NAISSANCES) == len(DECES) == 46 and NAISSANCES[30] - DECES[30] == 281581 and NAISSANCES[45] - DECES[45] == -3913
_k = lambda L: [round(x / 1000, 1) for x in L]
SOLDE_NAT = _k([a - b for a, b in zip(NAISSANCES, DECES)])
# Citepa, Secten 2026, millions de tonnes d'équivalent CO2, 1990-2025 (1990, 2005, 2019, 2024 et 2025 relus sur la page du Citepa)
GES = [
    ('transports', 0, [125.4, 128.2, 132.4, 132.8, 133.5, 135.4, 137.2, 139.8, 142.2, 144.6, 144.6, 147.6, 148.6, 148.2, 148.4, 145.8, 145.6, 144.3, 138.0, 137.5, 138.5, 139.8, 138.3, 137.9, 137.5, 138.9, 139.2, 139.2, 136.3, 135.0, 114.1, 128.2, 132.4, 126.9, 125.4, 122.9]),
    ('agriculture', 3, [92.9, 91.9, 91.3, 90.2, 89.4, 90.0, 90.8, 90.8, 90.9, 91.3, 93.7, 93.4, 91.6, 88.2, 89.4, 88.7, 87.8, 88.3, 90.3, 89.3, 86.7, 86.6, 86.0, 85.9, 87.7, 87.3, 85.5, 85.0, 83.9, 82.8, 82.1, 81.8, 78.9, 78.1, 77.5, 76.6]),
    ('industrie et construction', 1, [140.1, 152.3, 139.5, 134.0, 135.1, 136.4, 138.5, 137.6, 131.5, 128.6, 125.7, 128.9, 124.8, 123.4, 118.2, 118.8, 118.0, 116.9, 109.8, 90.8, 96.7, 93.0, 89.2, 90.9, 88.2, 85.4, 85.2, 85.2, 83.9, 81.5, 72.5, 79.0, 71.6, 63.9, 61.6, 58.4]),
    ('bâtiments', 2, [92.9, 102.6, 98.8, 95.1, 88.6, 88.5, 98.4, 93.4, 98.1, 99.7, 95.9, 101.6, 97.4, 103.1, 108.1, 107.2, 102.7, 95.4, 102.6, 104.7, 103.9, 88.1, 95.4, 97.5, 80.6, 84.1, 85.0, 84.1, 79.6, 76.1, 72.2, 74.7, 62.6, 57.0, 56.1, 54.9]),
    ('production d’énergie', 5, [78.9, 80.1, 81.4, 69.1, 66.0, 68.5, 72.1, 67.7, 80.1, 73.1, 71.7, 64.8, 67.3, 70.7, 69.3, 74.4, 70.2, 69.8, 68.9, 66.8, 67.0, 61.2, 62.9, 60.8, 47.2, 50.0, 53.5, 57.3, 47.8, 46.0, 40.9, 42.9, 44.6, 36.7, 31.2, 31.4]),
    ('déchets', 4, [16.7, 17.4, 18.1, 18.8, 19.2, 19.4, 19.4, 19.3, 19.7, 20.0, 20.4, 20.6, 20.9, 21.1, 21.0, 20.8, 20.7, 20.6, 20.7, 20.2, 20.3, 19.2, 18.9, 17.0, 16.3, 15.2, 15.3, 15.3, 15.0, 16.3, 16.2, 15.7, 15.7, 15.6, 15.3, 15.3]),
]
assert all(len(s[2]) == 36 for s in GES)
_t = lambda i: sum(s[2][i] for s in GES)
_v = lambda j: round(100 * (GES[j][2][-1] / GES[j][2][0] - 1))
assert round(_t(0), 1) == 546.9 and abs(_t(35) - 359.4) < 0.2 and [_v(j) for j in range(6)] == [-2, -18, -58, -41, -60, -8]
assert round(100 * 125.4 / _t(0)) == 23 and round(100 * 122.9 / _t(35)) == 34
# SDES, conjoncture mensuelle de l'énergie, production nette en térawattheures, 2005-2025
ELEC = [
    ('nucléaire', 0, [430.0, 428.7, 418.6, 418.3, 390.0, 407.9, 421.1, 404.9, 403.7, 415.9, 416.8, 384.0, 379.1, 393.2, 379.5, 335.4, 360.7, 279.0, 320.4, 361.7, 373.0]),
    ('hydraulique', 1, [55.5, 61.7, 63.6, 68.4, 62.0, 67.7, 50.4, 63.7, 74.4, 67.4, 58.6, 63.6, 53.2, 69.5, 60.9, 66.0, 63.4, 50.5, 59.7, 76.0, 63.3]),
    ('gaz, charbon, fioul, déchets et biomasse', 4, [62.9, 56.8, 58.4, 57.0, 58.6, 63.6, 56.5, 53.6, 51.1, 33.4, 41.9, 54.4, 63.1, 53.6, 57.0, 52.8, 53.8, 63.6, 46.0, 32.2, 32.2]),
    ('éolien', 3, [1.0, 2.2, 4.1, 5.7, 7.6, 9.4, 11.6, 14.3, 15.2, 16.2, 20.2, 19.9, 22.6, 27.9, 34.3, 39.7, 36.9, 38.0, 50.8, 47.0, 49.8]),
    ('solaire', 2, [_, _, _, _, _, _, 1.9, 3.7, 4.3, 5.5, 6.7, 7.7, 8.6, 10.7, 12.1, 13.4, 14.8, 19.0, 22.0, 23.7, 33.4]),
]
assert all(len(s[2]) == 21 for s in ELEC) and round(100 * 373 / 559) == 67
# INSEE, série 001718270 : cumul à la fin de décembre, puis à la fin d'octobre 2026
CHANTIERS = [337.6, 337.2, 342.4, 363.9, 414.4, 464.9, 493.8, 488.9, 398.4, 345.6, 412.2, 430.1, 382.3, 357.9, 336.8, 340.9, 369.4, 433.9, 400.5, 385.4, 369.6, 422.5, 397.1, 302.4, 265.8, 268.1, 316.6]
assert len(CHANTIERS) == 27 and max(CHANTIERS) == CHANTIERS[6]
# régimes de base et fonds de solidarité vieillesse (Cour des comptes ; 2009 à 2021 relus dans la synthèse du rapport de 2022) ; comptes consolidés (projet de loi n° 2843)
SECU = [-24.9, -29.6, -22.6, -19.2, -16.0, -12.8, -10.2, -7.0, -4.8, -1.4, -1.7, -39.7, -24.3, -19.7, -10.8, -15.3, -21.6]
CONSOLIDE = [-5.9, -1.6, 1.4, 4.7, 8.1, 12.6, 14.9, 15.4, -22.9, -4.9, -1.3, 8.5, 1.9, -4.4]
ENDETTEMENT = [116.2, 118.0, 121.3, 120.8, 118.0, 102.9, 86.8, 74.6, 110.6, 115.3, 122.7, 113.4, 120.9, 124.5]
assert len(SECU) == 17 and len(CONSOLIDE) == len(ENDETTEMENT) == 14
# annexe au projet de loi de finances pour 2025, tableau des soldes nets, millions d'euros, 2000-2023 : ressources propres versées, paiements en France ; 2024 et 2025 : note du Sénat du 3 novembre 2026
_VERSE = [14511, 14471, 14152, 15154, 16014, 16854, 16636, 17463, 18647, 18997, 19581, 19617, 21296, 23292, 21465, 21173, 21113, 17903, 22221, 22784, 25342, 28109, 26476, 25831]
_RECU = [12378, 11675, 12156, 13359, 12945, 13621, 13496, 13897, 13722, 13632, 13105, 13162, 12890, 14239, 13479, 14468, 11275, 13505, 15036, 15086, 15849, 15729, 16892, 16498]
_SOLDE = [-2133, -2797, -1997, -1795, -3069, -3234, -3140, -3566, -4925, -5365, -6476, -6455, -8406, -9052, -7986, -6704, -9838, -4398, -7184, -7698, -9493, -12380, -9584, -9333]
assert len(_VERSE) == len(_RECU) == len(_SOLDE) == 24 and all(abs(r - v - s) <= 2 for v, r, s in zip(_VERSE, _RECU, _SOLDE))
VERSE = [x / 1000 for x in _VERSE] + [24.3, 25.9]
RECU = [x / 1000 for x in _RECU] + [16.5, 16.4]
SOLDE_UE = [x / 1000 for x in _SOLDE] + [-7.9, -9.5]
assert abs(VERSE[24] - RECU[24] + SOLDE_UE[24]) < 0.11 and abs(VERSE[25] - RECU[25] + SOLDE_UE[25]) < 0.01
# INSEE Première n° 1958 : l'indice de Fisher est la moyenne géométrique des deux paniers
DOM = ['Guadeloupe', 'Martinique', 'Guyane', 'La Réunion', 'Mayotte']
PRIX = {2010: [8.3, 9.7, 13.0, 6.2, _], 2015: [12.5, 12.3, 11.6, 7.1, 6.9], 2022: [15.8, 13.8, 13.7, 8.9, 10.3]}
ALIM = {'m': [51.3, 50.4, 51.2, 46.4, 54.4], 'f': [41.8, 40.2, 39.4, 36.7, 30.2], 'd': [32.8, 30.6, 28.5, 27.7, 9.8]}
assert all(abs(100 * (((1 + a / 100) * (1 + b / 100)) ** 0.5 - 1) - f) < 0.11 for a, b, f in zip(ALIM['m'], ALIM['d'], ALIM['f']))
# DREES : rapport entre les 10 % les mieux dotés et les 10 % les moins bien dotés
APL = [('Généralistes', 'généra-|listes', 4.1, 4.3), ('Sages-femmes', 'sages-|femmes', 5.1, 4.9), ('Infirmiers', 'infir-|miers', 6.1, 6.1), ('Kinésithérapeutes', 'kinésithé-|rapeutes', 6.7, 6.8), ('Chirurgiens-dentistes', 'chirurgiens-|dentistes', 7.8, 7.9)]
# Eurostat : les Vingt-Sept
PAYS = [('BE', 'Belgique'), ('BG', 'Bulgarie'), ('CZ', 'Tchéquie'), ('DK', 'Danemark'), ('DE', 'Allemagne'), ('EE', 'Estonie'), ('IE', 'Irlande'), ('EL', 'Grèce'), ('ES', 'Espagne'), ('FR', 'France'), ('HR', 'Croatie'), ('IT', 'Italie'),
        ('CY', 'Chypre'), ('LV', 'Lettonie'), ('LT', 'Lituanie'), ('LU', 'Luxembourg'), ('HU', 'Hongrie'), ('MT', 'Malte'), ('NL', 'Pays-Bas'), ('AT', 'Autriche'), ('PL', 'Pologne'), ('PT', 'Portugal'), ('RO', 'Roumanie'),
        ('SI', 'Slovénie'), ('SK', 'Slovaquie'), ('FI', 'Finlande'), ('SE', 'Suède')]
PIB = [113.9, 68.1, 92.3, 129.1, 116.4, 79.7, 223.5, 69.6, 93.2, 97.5, 78.4, 96.0, 103.0, 71.1, 87.5, 243.3, 76.2, 110.1, 132.0, 118.2, 81.1, 81.4, 78.0, 91.1, 75.8, 101.7, 111.1]
EMPLOI = [72.8, 77.0, 82.9, 79.8, 81.1, 81.7, 80.2, 71.0, 72.4, 75.4, 74.4, 67.6, 81.3, 78.2, 80.0, 73.6, 81.1, 83.9, 83.4, 77.6, 78.8, 79.6, 69.0, 78.3, 78.1, 76.3, 81.8]
VIE = [82.4, 75.8, 80.1, 82.0, 81.2, 79.4, 83.1, 81.9, 84.0, 83.0, 78.9, 83.7, 83.5, 76.4, 77.5, 83.2, 76.8, 83.0, 81.9, 82.1, 78.5, 82.8, 76.5, 82.1, 78.4, 82.2, 83.8]
PAUVRETE = [10.9, 21.2, 9.6, 11.8, 16.1, 19.5, 13.0, 19.6, 19.5, 16.3, 19.5, 18.6, 14.9, 22.0, 22.6, 14.8, 14.0, 16.9, 13.4, 15.9, 13.2, 15.4, 18.4, 14.3, 12.2, 13.4, 15.6]
GES_HAB = [8.3, 6.4, 8.7, 5.7, 7.8, 7.4, 9.6, 6.8, 5.5, 5.2, 6.5, 6.2, 8.9, 5.2, 6.0, 10.8, 5.6, 3.7, 7.8, 7.3, 9.3, 4.5, 5.0, 6.5, 6.3, 6.5, 4.4]
_f = [c for c, _n in PAYS].index('FR')
_rang = lambda L, haut: 1 + sum((x > L[_f]) if haut else (x < L[_f]) for x in L)
assert all(len(L) == 27 for L in (PAYS, PIB, EMPLOI, VIE, PAUVRETE, GES_HAB))
assert [_rang(PIB, 1), _rang(GES_HAB, 0), _rang(VIE, 1), _rang(PAUVRETE, 0), _rang(EMPLOI, 1)] == [12, 5, 7, 17, 20]

# clefs d'une vue : n titre, t type (l lignes, c colonnes, p colonnes empilées), a première année, y bornes, yt graduations, ly axe, d décimales, u unité lue au survol, s séries [nom, couleur, valeurs], c encadrés, o remarque
_s = lambda L: [[n, c, v] for n, c, v in L]
FIGURES = {
    'naissances-deces': ('seriesChoix', {'v': [
        {'n': 'Les naissances et les décès', 't': 'l', 'a': 1980, 'y': [480, 860], 'yt': [500, 600, 700, 800], 'ly': 'milliers (l’axe commence à 480)', 'd': 1, 'u': ' milliers', 's': [['naissances', 0, _k(NAISSANCES)], ['décès', 1, _k(DECES)]],
         'c': [[0, 2010, 2025], [1, 2010, 2025]], 'o': 'Mayotte est comprise à partir de 2014.'},
        {'n': 'Le solde naturel', 't': 'c', 'a': 1980, 'y': [-30, 330], 'yt': [0, 100, 200, 300], 'ly': 'naissances moins décès, en milliers', 'd': 1, 'u': ' milliers', 's': [['solde naturel', 1, SOLDE_NAT]], 'm': [2006, 2025],
         'c': [[0, 2006], [0, 2025]], 'o': 'Le solde naturel est égal aux naissances moins les décès. La population continue d’augmenter grâce au solde migratoire.'}]},
        'Les naissances et les décès en France de 1980 à 2025, d’après l’\\cite{INSEE2026EtatCivil}'),
    'emissions-secteurs': ('seriesChoix', {'v': [
        {'n': 'Chaque secteur', 't': 'l', 'a': 1990, 'y': [0, 160], 'yt': [0, 40, 80, 120, 160], 'ly': 'millions de tonnes d’équivalent CO₂', 'd': 1, 'u': ' Mt', 's': _s(GES), 'c': [[j, 1990, 2025] for j in range(6)],
         'o': 'Émissions produites sur le territoire, hors puits de carbone. Elles ne comptent pas les émissions contenues dans les importations.'},
        {'n': 'Le total', 't': 'p', 'a': 1990, 'y': [0, 600], 'yt': [0, 100, 200, 300, 400, 500, 600], 'ly': 'millions de tonnes d’équivalent CO₂', 'd': 1, 'u': ' Mt', 's': _s(GES), 'c': [],
         'o': 'Le total passe de 546,9 millions de tonnes en 1990 à 359,4 en 2025, soit une baisse de 34 %.'}]},
        'Les émissions françaises de gaz à effet de serre par secteur de 1990 à 2025, d’après le \\cite{Citepa2026Secten}'),
    'electricite-filieres': ('seriesChoix', {'v': [
        {'n': 'Toutes les filières', 't': 'p', 'a': 2005, 'y': [0, 600], 'yt': [0, 100, 200, 300, 400, 500, 600], 'ly': 'production nette, en térawattheures', 'd': 1, 'u': ' TWh', 's': _s(ELEC), 'c': [[0, 2005, 2025], [1, 2005, 2025], [2, 2005, 2025]],
         'o': 'La production hydraulique dépend des pluies, celle des centrales à gaz de la disponibilité des autres filières. La somme des données mensuelles s’écarte un peu du bilan annuel.'},
        {'n': 'L’éolien et le solaire', 't': 'l', 'a': 2005, 'y': [0, 60], 'yt': [0, 10, 20, 30, 40, 50, 60], 'ly': 'production nette, en térawattheures', 'd': 1, 'u': ' TWh', 's': _s(ELEC[3:]), 'c': [[0, 2015], [0, 2025], [1, 2015], [1, 2025]],
         'o': 'Le solaire n’est isolé dans la série qu’à partir de 2011.'}]},
        'La production d’électricité en France par filière de 2005 à 2025, d’après le \\cite{SDES2026Conjoncture}'),
    'mises-en-chantier': ('seriesChoix', {'v': [
        {'n': 'Les logements mis en chantier', 't': 'c', 'a': 2000, 'y': [0, 540], 'yt': [0, 100, 200, 300, 400, 500], 'ly': 'milliers de logements par an', 'd': 1, 'u': ' milliers', 's': [['mises en chantier', 1, CHANTIERS]], 'm': [2006, 2017, 2026],
         'f': {'2026': '2026 (douze mois à la fin d’octobre)'}, 'c': [[0, 2006], [0, 2017], [0, 2024]],
         'o': 'La dernière colonne porte sur les douze mois achevés à la fin d’octobre 2026 : 316,6 milliers de logements.'}]},
        'Les logements mis en chantier en France de 2000 à 2026, d’après l’\\cite{INSEE2026Commences}'),
    'comptes-securite-sociale': ('seriesChoix', {'v': [
        {'n': 'Le solde des régimes de base', 't': 'c', 'a': 2009, 'y': [-46, 5], 'yt': [-40, -30, -20, -10, 0], 'ly': 'milliards d’euros', 'd': 1, 'u': ' milliards', 's': [['solde', 0, SECU]], 'm': [2010, 2020, 2025], 'c': [[0, 2010], [0, 2020], [0, 2025]],
         'o': 'Régimes obligatoires de base et Fonds de solidarité vieillesse. C’est le déficit que cite le débat public.'},
        {'n': 'Le résultat consolidé', 't': 'c', 'a': 2012, 'y': [-28, 20], 'yt': [-20, -10, 0, 10, 20], 'ly': 'milliards d’euros', 'd': 1, 'u': ' milliards', 's': [['résultat consolidé', 0, CONSOLIDE]], 'm': [2019, 2020, 2025], 'c': [[0, 2019], [0, 2020], [0, 2025]],
         'o': 'Il ajoute aux régimes de base la Caisse d’amortissement de la dette sociale, qui rembourse les déficits passés, et le Fonds de réserve pour les retraites.'},
        {'n': 'L’endettement financier net', 't': 'c', 'a': 2012, 'y': [0, 145], 'yt': [0, 40, 80, 120], 'ly': 'milliards d’euros à la fin de l’année', 'd': 1, 'u': ' milliards', 's': [['endettement', 0, ENDETTEMENT]], 'm': [2019, 2025], 'c': [[0, 2014], [0, 2019], [0, 2025]],
         'o': 'Dette financière de l’ensemble de la sécurité sociale, diminuée de ses actifs financiers.'}]},
        'Les comptes de la sécurité sociale, d’après la \\cite{CourComptes2026RALFSS} pour le solde des régimes de base et l’\\cite{AN2026PLACSS} pour les comptes consolidés'),
    'france-budget-union': ('seriesChoix', {'v': [
        {'n': 'Ce que la France verse et reçoit', 't': 'l', 'a': 2000, 'y': [0, 30], 'yt': [0, 10, 20, 30], 'ly': 'milliards d’euros courants', 'd': 1, 'u': ' milliards', 's': [['versé par la France', 0, VERSE], ['dépensé par l’Union en France', 1, RECU]],
         'c': [[0, 2000, 2025], [1, 2000, 2025]], 'o': 'Les versements comprennent les droits de douane. Le plan de relance européen, financé par l’emprunt, n’est pas compté.'},
        {'n': 'Le solde net', 't': 'c', 'a': 2000, 'y': [-14, 2], 'yt': [-12, -8, -4, 0], 'ly': 'milliards d’euros courants', 'd': 1, 'u': ' milliards', 's': [['solde net', 0, SOLDE_UE]], 'm': [2021, 2025], 'c': [[0, 2000], [0, 2025]],
         'o': 'Dépenses de l’Union en France, frais administratifs compris, moins versements de la France. Ce solde comptable ignore les gains tirés du marché unique.'}]},
        'La France et le budget de l’Union européenne de 2000 à 2025, d’après le \\cite{Gouvernement2024RelationsUE} jusqu’en 2023, puis d’après \\cite{Mizzon2026PLF27}'),
    'prix-outre-mer': ('colonnesChoix', {'v': [
        {'n': 'L’ensemble des prix', 'y': 20, 'yt': [0, 5, 10, 15, 20], 'ly': 'écart avec la France métropolitaine, en %', 'd': 1, 'u': ' %', 'l': DOM, 's': [['2010', 4, PRIX[2010]], ['2015', 1, PRIX[2015]], ['2022', 0, PRIX[2022]]],
         'o': 'Indice de Fisher. Mayotte n’était pas dans l’enquête de 2010, et ses loyers ne sont pas comptés.'},
        {'n': 'L’alimentation en 2022, selon le panier', 'y': 62, 'yt': [0, 15, 30, 45, 60], 'ly': 'écart avec la France métropolitaine, en %', 'd': 1, 'u': ' %', 'l': DOM,
         's': [['panier métropolitain', 4, ALIM['m']], ['indice de Fisher', 0, ALIM['f']], ['panier local', 1, ALIM['d']]],
         'o': 'Le panier métropolitain est ce que consomme un ménage de métropole, le panier local ce que consomme un ménage du département. L’indice de Fisher est leur moyenne géométrique.'}]},
        'Les écarts de prix entre les départements d’outre-mer et la France métropolitaine, d’après \\cite{DufourMonziols2023}'),
    'acces-soins': ('colonnesChoix', {'v': [
        {'n': 'L’inégale accessibilité des soins de ville', 'y': 9, 'yt': [0, 2, 4, 6, 8], 'ly': 'rapport entre les 10 % les mieux dotés et les 10 % les moins bien dotés', 'd': 1, 'u': '', 'l': [x[1] for x in APL],
         's': [['2023', 4, [x[2] for x in APL]], ['2024', 0, [x[3] for x in APL]]],
         'o': 'Lecture : en 2024, les 10 % de la population les mieux dotés ont accès à 4,3 fois plus de consultations de généraliste que les 10 % les moins bien dotés, compte tenu de leur âge.'}]},
        'Les inégalités d’accès aux soins de ville, d’après la \\cite{DREES2024APL} pour 2023 et la \\cite{DREES2026APL} pour 2024'),
    'france-vingt-sept': ('rangEurope', {'pays': [list(x) for x in PAYS], 'v': [
        {'n': 'PIB par habitant', 'r': 1, 'x': PIB, 'ue': 100, 'd': 1, 'u': '', 'y': [0, 260], 'yt': [0, 50, 100, 150, 200, 250], 'ly': 'standards de pouvoir d’achat, Union = 100, 2025',
         'o': 'L’Irlande et le Luxembourg sont tirés vers le haut par les profits des multinationales et par les frontaliers, qui produisent sans être comptés dans la population.'},
        {'n': 'Taux d’emploi des 20-64 ans', 'r': 1, 'x': EMPLOI, 'ue': 76.1, 'd': 1, 'u': ' %', 'y': [64, 86], 'yt': [65, 70, 75, 80, 85], 'ly': '% des 20-64 ans, 2025 (l’axe commence à 64)', 'o': 'Le retard français vient surtout des 60-64 ans.'},
        {'n': 'Espérance de vie à la naissance', 'r': 1, 'x': VIE, 'ue': 81.5, 'd': 1, 'u': ' ans', 'y': [74, 85.5], 'yt': [74, 77, 80, 83], 'ly': 'années, 2024 (l’axe commence à 74)', 'o': 'La France est à égalité avec Malte.'},
        {'n': 'Taux de pauvreté monétaire', 'r': -1, 'x': PAUVRETE, 'ue': 16.3, 'd': 1, 'u': ' %', 'y': [0, 25], 'yt': [0, 5, 10, 15, 20, 25], 'ly': '% de la population, 2025', 'o': 'Le rang est établi du taux le plus faible au plus élevé. Le seuil est fixé dans chaque pays à 60 % du niveau de vie médian.'},
        {'n': 'Émissions par habitant', 'r': -1, 'x': GES_HAB, 'ue': 6.6, 'd': 1, 'u': ' t', 'y': [0, 12], 'yt': [0, 3, 6, 9, 12], 'ly': 'tonnes d’équivalent CO₂ par habitant, 2025', 'o': 'Le rang est établi des émissions les plus faibles aux plus élevées. La France est à égalité avec la Lettonie.'}]},
        'La France parmi les vingt-sept pays de l’Union, d’après \\cite{Eurostat2026PIBHab}, \\cite{Eurostat2026EmploiAge}, \\cite{Eurostat2026EsperanceVie}, \\cite{Eurostat2026Pauvrete} et \\cite{Eurostat2026Emissions}'),
}


def _insecables(x):
    if isinstance(x, str):
        return re.sub(r'^ | (?=%)', '\u00a0', x)
    return [_insecables(y) for y in x] if isinstance(x, list) else {k: _insecables(y) for k, y in x.items()} if isinstance(x, dict) else x


FIGURES = {k: (f, _insecables(p), leg) for k, (f, p, leg) in FIGURES.items()}

# ---------------------------------------------------------------- textes
SOINS = r"""L'accès aux soins pose un problème distinct de leur financement. La \cite{DREES2026APL} le mesure par l'\textbf{accessibilité potentielle localisée}, qui rapporte l'offre de soins de ville située à proximité de chaque commune aux besoins de ses habitants selon leur âge. En 2024, un habitant dispose en moyenne de 3.3~consultations de généraliste par an, soit 1.1~\%{} de moins qu'en 2023, parce que le nombre et l'activité des médecins diminuent alors que la population augmente. Cette moyenne masque l'essentiel: les 10~\%{} de la population les mieux dotés ont accès à 5.7~consultations, soit 4.3~fois plus que les 10~\%{} les moins bien dotés, et ce rapport a augmenté de 5.3~\%{} en un an. Il est encore plus élevé pour les infirmiers, les masseurs-kinésithérapeutes et les chirurgiens-dentistes, comme le montre la figure suivante. L'économie explique ce résultat. Les tarifs conventionnels sont à peu près les mêmes partout et l'installation des médecins est libre: le prix ne peut donc pas attirer les praticiens là où ils manquent, et leur choix dépend de l'activité attendue et de l'agrément du lieu. Trois instruments restent possibles: former davantage de médecins, dont l'effet est différé d'une dizaine d'années; compenser par des aides le désavantage des zones sous-dotées; ou réguler l'installation, solution que discute le focus placé plus bas."""

OUTREMER = r"""Les départements d'outre-mer montrent enfin ce que l'éloignement et la petite taille coûtent aux consommateurs. Selon \cite{DufourMonziols2023}, les prix y dépassaient en 2022 ceux de la France métropolitaine de 8.9~\%{} à La Réunion, de 10.3~\%{} à Mayotte, de 13.7~\%{} en Guyane, de 13.8~\%{} en Martinique et de 15.8~\%{} en Guadeloupe, et l'écart s'est creusé depuis 2010 dans les quatre départements où l'on peut le suivre. L'alimentation concentre le problème, avec un surcoût de 30.2 à 41.8~\%. La mesure dépend toutefois du panier retenu: en Guadeloupe, un ménage qui garderait ses habitudes métropolitaines paierait son alimentation 51.3~\%{} plus cher, tandis que le panier d'un ménage guadeloupéen coûte 32.8~\%{} de plus qu'en métropole; l'indice de Fisher, moyenne géométrique des deux, donne 41.8~\%. Les mécanismes sont ceux de la nouvelle économie géographique. Le coût de transport s'ajoute au prix des biens importés, le marché local est trop étroit pour que les rendements d'échelle jouent, et il ne laisse de place qu'à un petit nombre de distributeurs, dont le pouvoir de marché augmente. L'arbitrage public est donc difficile: encadrer les prix ou les marges soulage les ménages sans réduire les coûts, taxer les importations protège la production locale mais renchérit le panier, et seule une concurrence plus vive, dans la distribution comme dans le transport, ferait baisser durablement les prix. La figure suivante compare les cinq départements."""

SUITE = [   # (page, ancre, texte ajouté juste après)
    ('5.4.2.2', "1.56~enfant par femme, d'après l'\\cite{INSEE2026Bilan}.",
     r" La figure suivante, tracée d'après les séries de l'\cite{INSEE2026EtatCivil}, donne la mesure du retournement: les naissances dépassaient encore les décès de 281~600 en 2010, et le solde de 2025, révisé depuis le premier bilan, est de $-3~900$~personnes." + "\n\n@@GRAPHE-naissances-deces@@\n\n"),
    ('5.4.1.2', "sans capital ancien à remplacer.",
     r" La France illustre ces inégalités entre secteurs: selon le \cite{Citepa2026Secten}, les émissions de la production d'énergie ont diminué de 60~\%{} entre 1990 et 2025, celles de l'industrie et de la construction de 58~\%{} et celles des bâtiments de 41~\%, mais celles des transports de 2~\%{} seulement, si bien que leur part est passée, par notre calcul, de 23 à 34~\%{} du total." + "\n\n@@GRAPHE-emissions-secteurs@@\n\n"),
    ('3.2.3.1', "selon le bulletin trimestriel de \\cite{CharmaisonGabrielProult2022}.",
     r" La production s'est redressée depuis: d'après le \cite{SDES2026Energie}, le nucléaire a fourni 373~TWh en 2025, soit 67~\%{} d'une production nette de 559~TWh, et l'éolien et le photovoltaïque 49 et 33~TWh. La figure suivante replace la crise dans cette évolution." + "\n\n@@GRAPHE-electricite-filieres@@\n\n"),
    ('5.4.4.2', "solvabiliser indéfiniment une demande qui se heurte à une offre contrainte.", "\n\n@@GRAPHE-mises-en-chantier@@\n\n"),
    ('5.4.2.4', "selon les comptes présentés par la \\cite{SecuriteSociale2026Solde} et l'analyse de la \\cite{BDT2026LFSS}.",
     r" Ce déficit ne se confond pas avec le résultat consolidé, qui tient compte de la Caisse d'amortissement de la dette sociale et du Fonds de réserve pour les retraites: d'après le projet de loi transmis à l'\cite{AN2026PLACSS}, celui-ci est passé d'un excédent de 15.4~milliards d'euros en 2019 à un déficit de 4.4~milliards en 2025. La figure placée à la fin de ce paragraphe compare les deux mesures."),
    ('5.4.2.4', "laissant des territoires entiers sans offre de premier recours.", "\n\n@@GRAPHE-comptes-securite-sociale@@\n\n" + SOINS + "\n\n@@GRAPHE-acces-soins@@\n\n"),
    ('5.3.1.3', "selon l'\\cite{INSEE2025RecettesBG}.",
     r" Cette contribution a une contrepartie: l'Union a dépensé en France 16.4~milliards d'euros en 2025 hors plan de relance, dont 9.5~milliards au titre de la politique agricole commune. Le solde net est donc de $-9.5$~milliards, soit 0.31~\%{} du revenu national brut, ce qui fait de la France le deuxième contributeur net derrière l'Allemagne, selon \cite{Mizzon2026PLF27}, qui rappelle qu'elle a reçu en outre 40.3~milliards d'euros de subventions du plan de relance."),
    ('5.3.1.3', "environ 58.5~milliards d'euros par an, selon le \\cite{SEAE2025CFP}.", " La figure suivante retrace les versements de la France et les dépenses de l'Union sur son territoire depuis 2000.\n\n@@GRAPHE-france-budget-union@@\n\n"),
    ('5.1.1.2', "ou l'ampleur de leur redistribution.",
     r" La comparaison des Vingt-Sept donne la même leçon, et la figure suivante permet de la refaire. En 2025, le PIB par habitant de la France, en standards de pouvoir d'achat, équivaut à 97.5~\%{} de la moyenne de l'Union d'après \cite{Eurostat2026PIBHab}, ce qui la place au douzième rang. Elle est cinquième pour les émissions par habitant, classées de la plus faible à la plus élevée, avec 5.2~tonnes d'équivalent CO$_2$ selon \cite{Eurostat2026Emissions}, et septième pour l'espérance de vie, 83.0~ans en 2024 d'après \cite{Eurostat2026EsperanceVie}, mais dix-septième pour le taux de pauvreté monétaire, 16.3~\%{} selon \cite{Eurostat2026Pauvrete}, et vingtième pour le taux d'emploi des 20-64~ans, 75.4~\%{} d'après \cite{Eurostat2026EmploiAge}. Aucun de ces rangs ne résume les autres." + "\n\n@@GRAPHE-france-vingt-sept@@\n\n"),
]
REMPLACE = [   # (page, ancien, nouveau)
    ('5.3.3.3', "ne module l'aide exceptionnelle selon le niveau du diplôme préparé, au détriment des formations post-bac.",
     r"ne module l'aide exceptionnelle selon le niveau du diplôme préparé, au détriment des formations post-bac. L'effet est déjà visible: en 2025, pour la première fois depuis 2017, les entrées ont reculé, de 4.9~\%, à 847~000; le nombre d'apprentis est revenu à 1.017~million à la fin de l'année, et la dépense publique consacrée à l'apprentissage est passée de 24.1 à 22.2~milliards d'euros, soit 0.75~\%{} du PIB, selon \cite{OFCE2026Apprentissage}."),
    ('5.3.3.3', "porté à 889~400 entrées en 2024 contre environ 300~000 avant la réforme de 2018 d'après la \\cite{DARES2026Apprentissage}, a contribué",
     r"porté à 889~400 entrées en 2024 contre environ 300~000 avant la réforme de 2018 d'après la \cite{DARES2026Apprentissage}, avant un premier recul en 2025, a contribué"),
    ('5.4.4.2', "et c'est précisément là que la situation se dégrade. La construction reste très loin", "et c'est précisément là que la situation s'est dégradée. La construction reste très loin"),
    ('5.4.4.2', ", selon le \\cite{SDES2026ConstructionOct}, contre une moyenne mensuelle d'environ 33~000 avant la crise sanitaire (397~000 par an) et un pic historique de 502~000 sur l'année 2017, d'après le \\cite{SDES2026Construction} -- alors que",
     r", selon le \cite{SDES2026ConstructionOct}. Les mises en chantier se redressent sans avoir rattrapé leur retard, comme le montre la figure placée à la fin de ce paragraphe: 316~600 en douze mois à la fin d'octobre~2026, après un creux de 256~600 à la fin de mai~2025, contre 433~900 en 2017 et 493~800 en 2006, d'après l'\cite{INSEE2026Commences} -- alors que"),
]


def appliquer(arbres):
    pages = {p['id']: p for ch in arbres for se in ch['sections'] for su in se['sous'] for p in su['pages']}
    erreurs = []

    def remplacer(pid, ancien, nouveau):
        ob = [(pages[pid], 'intro')] + [(x, 1) for x in pages[pid]['parties']]
        k = sum((o[c] or '').count(ancien) for o, c in ob)
        if k != 1:
            erreurs.append(f'{pid} : {k} occurrence(s) : {ancien[:90]}')
            return
        for o, c in ob:
            if o[c] and ancien in o[c]:
                o[c] = o[c].replace(ancien, nouveau)

    for pid, ancien, nouveau in REMPLACE:
        remplacer(pid, ancien, nouveau)
    for pid, ancre, texte in SUITE:
        remplacer(pid, ancre, ancre + texte)
    # prix outre-mer : quatrième paragraphe de la partie sur les territoires
    q = pages['5.3.4.1']['parties'][2]
    if q[0].startswith('Métropolisation') and q[1].rstrip().endswith("de l'action publique locale."):
        q[1] = q[1].rstrip() + '\n\n' + OUTREMER + '\n\n@@GRAPHE-prix-outre-mer@@\n'
    else:
        erreurs.append('5.3.4.1 : partie sur les territoires inattendue')
    if erreurs:
        raise ValueError('lot3_figures : ' + ' || '.join(erreurs))
    return arbres


if __name__ == '__main__':
    print(len(FIGURES), 'figures,', len(BIB), 'notices ;', SOLDE_NAT[-3:], SOLDE_UE)

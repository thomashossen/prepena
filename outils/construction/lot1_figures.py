# -*- coding: utf-8 -*-
"""Sept figures interactives et mise à jour des chiffres du chapitre 5 (25 décembre 2026, demande de l'auteur à 8 h 07).
Finances publiques (5.3.1.1, 5.3.1.2, 5.4.3.3), redistribution élargie (5.1.2.2), niveau de vie (5.2.1.1), PISA (5.4.4.1), logement (5.4.4.2).
Les données viennent de l'INSEE, d'Eurostat, de la DEPP, de l'OCDE, du SDES et des annexes au projet de loi de finances ; les calculs sont refaits
ici et contrôlés par des assertions. Appliqué aux arbres du cours juste avant le contrôle des démonstrations (construire.py)."""
import math
import re


def _u(x):
    return '\\url{%s}' % x


BIB = {
    'INSEE2026ComptesAPU': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Dépenses et recettes des administrations publiques en 2025',
        'howpublished': 'Les comptes de la Nation en 2025, tableau 3.201', 'note': _u('https://www.insee.fr/fr/statistiques/8988845?sommaire=8988934')},
    'INSEE2026Fonctions': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Dépenses des administrations publiques ventilées par fonction',
        'howpublished': 'Les comptes de la Nation en 2025, tableau 3.301', 'note': _u('https://www.insee.fr/fr/statistiques/8988847?sommaire=8988934')},
    'INSEE2026APU1959': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Comptes des administrations publiques depuis 1959',
        'howpublished': 'Comptes nationaux annuels, base 2020, 29 mai 2026', 'note': _u('https://catalogue-donnees.insee.fr/fr/explorateur/DD_CNA_APU')},
    'RapportDette2027': {'type': 'misc', 'author': '{Gouvernement}', 'year': '2026', 'title': 'Rapport sur la dette des administrations publiques',
        'howpublished': 'Annexe au projet de loi de finances pour 2027', 'note': _u('https://www.vie-publique.fr/files/rapport/pdf/304888.pdf')},
    'PAP2027EFE': {'type': 'misc', 'author': '{Gouvernement}', 'year': '2026', 'title': 'Engagements financiers de l’État',
        'howpublished': 'Projet annuel de performances annexé au projet de loi de finances pour 2027',
        'note': _u('https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1128231/file/PAP%202027%20-%20Engagements%20financiers%20de%20l%27Etat.pdf')},
    'Eurostat2026PIBHab': {'type': 'misc', 'author': '{Eurostat}', 'year': '2026', 'title': 'PIB par habitant en standards de pouvoir d’achat',
        'howpublished': 'Base de données, tableau nama_10_pc', 'note': _u('https://ec.europa.eu/eurostat/databrowser/view/nama_10_pc/default/table?lang=fr')},
    'Eurostat2026Heures': {'type': 'misc', 'author': '{Eurostat}', 'year': '2026', 'title': 'Emploi et heures travaillées par branche',
        'howpublished': 'Base de données, tableau nama_10_a10_e', 'note': _u('https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10_e/default/table?lang=fr')},
    'Eurostat2026EmploiAge': {'type': 'misc', 'author': '{Eurostat}', 'year': '2026', 'title': 'Taux d’emploi par sexe, âge et nationalité',
        'howpublished': 'Base de données, tableau lfsa_ergan', 'note': _u('https://ec.europa.eu/eurostat/databrowser/view/lfsa_ergan/default/table?lang=fr')},
    'FernandezEtAl2026': {'type': 'misc', 'author': 'Fernandez, Adrien and Salles, Franck and Bernigole, Vincent and De Monestrol, Hélène', 'year': '2026',
        'title': 'PISA 2025 : les acquis des élèves de 15 ans en compréhension de l’écrit et en culture mathématique en baisse en France et dans l’OCDE',
        'howpublished': 'Note d’information n° 26.40, Direction de l’évaluation, de la prospective et de la performance, septembre 2026',
        'note': _u('https://www.education.gouv.fr/sites/default/files/document/depp-ni-2026-40pisa-mathspdf-520231.pdf')},
    'OCDE2026PISAFrance': {'type': 'misc', 'author': '{OCDE}', 'year': '2026', 'title': 'Résultats du PISA 2025 (volume I) : France',
        'howpublished': 'Notes par pays, 8 septembre 2026', 'note': _u('https://www.oecd.org/fr/publications/resultats-du-pisa-2025-volume-i_5a2c9236-fr/france_9840dc6b-fr.html')},
    'OWID2026PISA': {'type': 'misc', 'author': '{Our World in Data}', 'year': '2026', 'title': 'Average performance of 15-year-olds on PISA tests',
        'howpublished': 'Données de l’OCDE, 2000-2025', 'note': _u('https://ourworldindata.org/grapher/academic-performance?sex=both&subject=mathematics')},
    'SDES2026ParcDPE': {'type': 'misc', 'author': '{Service des données et études statistiques}', 'year': '2026',
        'title': 'Le parc de logements par classe de performance énergétique au 1er janvier 2026', 'howpublished': 'Observatoire national de la rénovation énergétique, 9 décembre 2026',
        'note': _u('https://www.statistiques.developpement-durable.gouv.fr/le-parc-de-logements-par-classe-de-performance-energetique-au-1er-janvier-2026')},
    'SDES2026ConstructionOct': {'type': 'misc', 'author': '{Service des données et études statistiques}', 'year': '2026',
        'title': 'Construction de logements : résultats à fin octobre 2026 (France entière)', 'howpublished': '27 novembre 2026',
        'note': _u('https://www.statistiques.developpement-durable.gouv.fr/construction-de-logements-resultats-fin-octobre-2026-france-entiere')},
    'INSEE2026PouvoirAchat': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Pouvoir d’achat, inégalités de revenu et pauvreté',
        'howpublished': 'Chiffres détaillés, 15 octobre 2026', 'note': _u('https://www.insee.fr/fr/statistiques/8996928')},
}

# ---------------------------------------------------------------- 1 et 2. dette publique (INSEE, base 2020)
DETTE = dict(zip(range(1978, 2026), [21.6, 21.6, 21.3, 22.6, 26.2, 27.7, 30.2, 31.9, 32.4, 34.8, 34.7, 35.5, 36.8, 37.8, 41.7, 48.2, 51.6, 57.8, 60.6, 62.0, 62.1, 61.4, 59.7, 59.3, 61.3,
    65.4, 66.9, 68.2, 65.4, 65.5, 69.8, 84.1, 86.3, 88.7, 91.7, 94.6, 96.2, 97.0, 98.1, 98.8, 98.5, 98.2, 114.9, 112.8, 111.4, 109.5, 112.6, 115.7]))
# INSEE Première n° 2106, figure 2 : solde, dépenses, recettes, 1995-2025
SDR = [(-5.1, 56.1, 50.9), (-3.9, 56.0, 52.1), (-3.7, 55.6, 51.9), (-2.4, 54.0, 51.6), (-1.5, 53.7, 52.1), (-1.3, 52.6, 51.3), (-1.4, 52.8, 51.4), (-3.2, 53.9, 50.7), (-4.1, 54.4, 50.3), (-3.6, 54.0, 50.4),
       (-3.5, 54.3, 50.8), (-2.7, 53.8, 51.1), (-3.0, 53.6, 50.6), (-3.5, 54.3, 50.8), (-7.4, 58.0, 50.6), (-7.2, 57.7, 50.6), (-5.3, 57.0, 51.7), (-5.2, 57.9, 52.7), (-4.9, 58.6, 53.7), (-4.6, 58.4, 53.8),
       (-3.9, 57.6, 53.7), (-3.8, 57.4, 53.6), (-3.4, 57.7, 54.3), (-2.3, 56.4, 54.0), (-2.4, 55.3, 53.0), (-8.9, 61.7, 52.8), (-6.6, 59.5, 52.9), (-4.7, 58.4, 53.7), (-5.4, 56.8, 51.4), (-5.8, 57.0, 51.2), (-5.1, 57.3, 52.2)]
assert len(DETTE) == 48 and len(SDR) == 31 and all(abs(d - r + s) < 0.16 for s, d, r in SDR)
# solde primaire (% du PIB) et croissance du PIB en valeur (%), 1996-2025, d'après les comptes des administrations publiques
PRIM = [-0.28, -0.16, 0.99, 1.53, 1.65, 1.64, -0.15, -1.21, -0.75, -0.79, -0.05, -0.30, -0.63, -4.83, -4.61, -2.59, -2.54, -2.61, -2.38, -1.86, -1.86, -1.57, -0.55, -0.88, -7.65, -5.20, -2.82, -3.48, -3.71, -2.87]
# déficit public (% du PIB), 1996-2025
DEFI = [3.9, 3.7, 2.4, 1.5, 1.31, 1.42, 3.18, 4.09, 3.56, 3.51, 2.66, 2.99, 3.50, 7.38, 7.15, 5.30, 5.17, 4.94, 4.57, 3.89, 3.76, 3.36, 2.32, 2.39, 8.93, 6.58, 4.74, 5.36, 5.76, 5.07]
assert all(abs(d + x[0]) < 0.06 for d, x in zip(DEFI, SDR[1:]))
GVAL = [2.74, 3.40, 4.41, 3.55, 5.63, 3.84, 3.15, 2.78, 4.54, 3.88, 4.76, 4.98, 2.70, -2.72, 3.11, 3.30, 1.27, 1.54, 1.58, 2.21, 1.38, 2.68, 2.78, 3.26, -4.68, 8.19, 5.82, 6.78, 3.58, 1.90]
PERIODES = [(1995, 2000), (2000, 2007), (2007, 2012), (2012, 2019), (2019, 2025)]


def _causes(a, b):
    """variation = déficits primaires + intérêts − effet de la croissance + autres opérations"""
    prim = -sum(PRIM[t - 1996] for t in range(a + 1, b + 1))
    inter = sum(DEFI[t - 1996] + PRIM[t - 1996] for t in range(a + 1, b + 1))
    crois = -sum(GVAL[t - 1996] / (100 + GVAL[t - 1996]) * DETTE[t - 1] for t in range(a + 1, b + 1))
    var = DETTE[b] - DETTE[a]
    return [round(x, 1) for x in (prim, inter, crois, var - prim - inter - crois, var)]


CAUSES = [_causes(a, b) for a, b in PERIODES]
TOTAL = _causes(1995, 2025)

# ---------------------------------------------------------------- 4. mille euros d'argent public (INSEE, tableaux 3.201 et 3.301, 2025, milliards d'euros)
DEPENSES = [('Retraites et grand âge', 447.383), ('Soins de ville, médicaments, maladie, handicap', 239.720), ('Écoles, collèges et lycées', 136.649), ('Hôpitaux', 111.837), ('Administration générale', 102.334),
    ('Aides à l’économie, à l’énergie, à l’agriculture', 81.922), ('Famille', 67.543), ('Intérêts de la dette', 65.076), ('Transports', 64.745), ('Enseignement supérieur et recherche', 64.256),
    ('Pauvreté et aides au logement', 61.254), ('Défense', 56.659), ('Chômage', 48.091), ('Culture, sport et loisirs', 43.578), ('Aménagement, logement, eau', 42.368), ('Police, gendarmerie, pompiers', 39.149),
    ('Déchets, eaux usées, environnement', 27.576), ('Justice et prisons', 13.976)]
RECETTES = [('Cotisations des employeurs', 304.886), ('TVA', 208.821), ('Ventes, dividendes et autres recettes', 188.464), ('CSG et CRDS', 165.853), ('Emprunt', 151.592), ('Impôt sur le revenu et sur l’épargne', 123.710),
    ('Cotisations des salariés', 106.619), ('Impôt sur les sociétés', 78.144), ('Taxes sur les salaires, transports, formation', 60.077), ('Cotisations de l’État employeur', 52.407), ('Taxe foncière', 44.179),
    ('Taxes sur l’énergie', 43.090), ('Autres impôts', 42.382), ('Cotisations des indépendants', 34.824), ('Autres impôts de production', 28.545), ('Successions et donations', 21.052), ('Taxes sur les assurances', 20.556),
    ('Droits sur les ventes immobilières', 20.207), ('Tabac et alcool', 18.704)]
assert abs(sum(v for _, v in DEPENSES) - 1714.112) < 0.02 and abs(sum(v for _, v in RECETTES) - 1714.112) < 0.02
_m = lambda L, n: round(1000 * dict(L)[n] / 1714.112)

# ---------------------------------------------------------------- 6. écart de PIB par habitant (Eurostat, 2025) : PIB par habitant en SPA (UE = 100), heures (milliers), emplois (milliers), heures par habitant
PAYS = [('FR', 'France', 97.5, 45954911, 30638.0, 666.0), ('DE', 'Allemagne', 116.4, 61309084, 45878.0, 734.1), ('NL', 'Pays-Bas', 132.0, 14856822, 10362.0, 821.3), ('ES', 'Espagne', 93.2, 37063069, 22702.0, 750.8),
        ('IT', 'Italie', 96.0, 46017005, 26796.8, 780.9), ('UE', 'Union européenne', 100.0, 354066224, 220582.37, 783.2)]
NIV = {c: (n, y, h / l, 100 * l * hh / h, y / (hh / 783.2)) for c, n, y, h, l, hh in PAYS}   # nom, PIB par habitant, heures par emploi, emplois pour 100 habitants, productivité horaire (UE = 100)
assert abs(NIV['FR'][3] - 100 * 30638 / 68998) < 0.02 and abs(NIV['FR'][4] - 114.6) < 0.15 and abs(NIV['DE'][4] - 124.1) < 0.15 and abs(NIV['NL'][4] - 125.9) < 0.15


def _ecart(c):
    f, a = NIV['FR'], NIV[c]
    r = f[1] / a[1]
    k = 100 * (r - 1) / math.log(r)
    return [round(k * math.log(f[j] / a[j]), 1) for j in (4, 2, 3)] + [round(100 * (r - 1), 1)]


EC = {c: _ecart(c) for c in ('DE', 'NL', 'ES', 'IT', 'UE')}

# ---------------------------------------------------------------- 7. PISA (OCDE) : cycles 2000 à 2025
CY = [2000, 2003, 2006, 2009, 2012, 2015, 2018, 2022, 2025]
_ = None
PISA = {
    'm': {'France': [_, 510.8, 495.5, 496.8, 495.0, 492.9, 495.4, 473.9, 457.7], 'Allemagne': [_, 503.0, 503.8, 512.8, 513.5, 506.0, 500.0, 474.8, 463.8], 'Corée du Sud': [_, 542.2, 547.5, 546.2, 553.8, 524.1, 525.9, 527.3, 522.3],
          'Espagne': [_, 485.1, 480.0, 483.5, 484.3, 485.8, _, 473.1, 457.4], 'Estonie': [_, _, 514.6, 512.1, 520.5, 519.5, 523.4, 509.9, 507.9], 'États-Unis': [_, 482.9, 474.4, 487.4, 481.4, 469.6, 478.2, 464.9, 462.8],
          'Finlande': [_, 544.3, 548.4, 540.5, 518.8, 511.1, 507.3, 484.1, 468.7], 'Italie': [_, 465.7, 461.7, 482.9, 485.3, 489.7, 486.6, 471.3, 467.8], 'Japon': [_, 534.1, 523.1, 529.0, 536.4, 532.4, 527.0, 535.6, 525.4],
          'Pologne': [_, 490.2, 495.4, 494.8, 517.5, 504.5, 515.6, 489.0, 484.1], 'Portugal': [_, 466.0, 466.2, 486.9, 487.1, 491.6, 492.5, 471.9, 459.9]},
    'l': {'France': [504.7, 496.2, 487.7, 495.6, 505.5, 499.3, 492.6, 473.9, 456.3], 'Allemagne': [484.0, 491.4, 494.9, 497.3, 507.7, 509.1, 498.3, 479.8, 465.3], 'Corée du Sud': [524.8, 534.1, 556.0, 539.3, 535.8, 517.4, 514.1, 515.4, 500.6],
          'Espagne': [492.6, 480.5, 460.8, 481.0, 487.9, 495.6, _, 474.3, 451.4], 'Estonie': [_, _, 500.7, 501.0, 516.3, 519.1, 523.0, 511.0, 499.2], 'États-Unis': [504.4, 495.2, _, 499.8, 497.6, 496.9, 505.4, 503.9, 489.5],
          'Finlande': [546.5, 543.5, 546.9, 535.9, 524.0, 526.4, 520.1, 490.2, 474.3], 'Italie': [487.5, 475.7, 468.5, 486.1, 489.8, 484.8, 476.3, 481.6, 474.3], 'Japon': [522.2, 498.1, 498.0, 519.9, 538.1, 516.0, 503.9, 515.9, 502.7],
          'Pologne': [479.1, 496.6, 507.6, 500.5, 518.2, 505.7, 511.9, 488.7, 481.5], 'Portugal': [470.2, 477.6, 472.3, 489.3, 487.8, 498.1, 491.8, 476.6, 462.0]},
    's': {'France': [_, _, 495.2, 498.2, 499.0, 495.0, 493.0, 487.2, 483.4], 'Allemagne': [_, _, 515.6, 520.4, 524.1, 509.1, 503.0, 492.4, 485.5], 'Corée du Sud': [_, _, 522.1, 538.0, 537.8, 515.8, 519.0, 527.8, 526.1],
          'Espagne': [_, _, 488.4, 488.3, 496.4, 492.8, _, 484.5, 477.1], 'Estonie': [_, _, 531.4, 527.8, 541.4, 534.2, 530.1, 525.8, 527.1], 'États-Unis': [_, _, 488.9, 502.0, 497.4, 496.2, 502.4, 499.4, 501.6],
          'Finlande': [_, _, 563.3, 554.1, 545.4, 530.7, 521.9, 511.0, 504.4], 'Italie': [_, _, 475.4, 488.8, 493.5, 480.5, 468.0, 477.5, 483.0], 'Japon': [_, _, 531.4, 539.4, 546.7, 538.4, 529.1, 546.6, 537.6],
          'Pologne': [_, _, 497.8, 508.1, 525.8, 501.4, 511.0, 499.2, 495.1], 'Portugal': [_, _, 474.3, 492.9, 489.3, 501.1, 491.7, 484.4, 481.7]}}
assert all(len(v) == 9 for d in PISA.values() for v in d.values())
_PC = ['Allemagne', 'Corée du Sud', 'Espagne', 'Estonie', 'États-Unis', 'Finlande', 'Italie', 'Japon', 'Pologne', 'Portugal']

FIGURES = {
    'dette-histoire': ('detteHistoire', {'debut': 1978, 'dette': list(DETTE.values()), 'dep': [x[1] for x in SDR], 'rec': [x[2] for x in SDR], 'solde': [x[0] for x in SDR],
        'periodes': [[1980, 1990], [1990, 2000], [2000, 2007], [2007, 2012], [2012, 2019], [2019, 2025]]},
        'La dette publique de la France de 1978 à 2025, dépenses et recettes publiques de 1995 à 2025, en pourcentage du PIB, d’après l’\\cite{INSEE2026APU1959} et l’\\cite{INSEE2026IP2106}'),
    'dette-causes': ('detteCauses', {'per': [list(p) for p in PERIODES], 'val': CAUSES},
        'Les causes de la variation de la dette publique de la France de 1995 à 2025, en points de PIB, calculées d’après l’\\cite{INSEE2026APU1959}'),
    'hausse-taux': ('hausseTaux', {'an': [3.4, 8.1, 11.8, 15.5, 19.2], 'ref': 50.9},
        'Le coût d’une hausse des taux d’intérêt pour l’État, en milliards d’euros par an, d’après le \\cite{RapportDette2027} ; les années 3 et 4 sont interpolées'),
    'mille-euros': ('milleEuros', {'dep': [list(x) for x in DEPENSES], 'rec': [list(x) for x in RECETTES], 'emprunt': 4, 'total': 1714.112},
        'Où vont et d’où viennent 1 000 euros d’argent public en France en 2025, calculé d’après les tableaux de l’\\cite{INSEE2026ComptesAPU} et de l’\\cite{INSEE2026Fonctions}'),
    'redistribution-elargie': ('avantApres', {'noms': ['pauvres', 'modestes', 'médians', 'plutôt aisés', 'aisés'], 'part': [14, 26, 26, 23, 10], 'av': [7300, 20000, 35100, 57800, 152100], 'ap': [28800, 36700, 41100, 50400, 93800]},
        'Le niveau de vie élargi avant et après transferts en France en 2023, en euros par an et par unité de consommation, d’après \\cite{AndreBarrauRenaud2026}'),
    'ecart-pib-habitant': ('ecartPIB', {'pays': [[c] + [NIV[c][0]] + [round(x, 2) for x in NIV[c][1:]] for c in ('FR', 'DE', 'NL', 'ES', 'IT', 'UE')]},
        'L’écart de PIB par habitant entre la France et ses voisins en 2025, décomposé d’après les données d’\\cite{Eurostat2026PIBHab} et d’\\cite{Eurostat2026Heures}'),
    'pisa-pays': ('pisaPays', {'cycles': CY, 'pays': ['France'] + _PC, 'val': {k: [v[n] for n in ['France'] + _PC] for k, v in PISA.items()}},
        'Les résultats de la France aux enquêtes PISA de 2000 à 2025, comparés à ceux d’un autre pays, d’après les données de l’OCDE réunies par \\cite{OWID2026PISA}'),
}


def _n(x, d=1):
    return ('%.*f' % (d, abs(x)))


_b = [c[1] + c[2] for c in CAUSES]
assert [round(x, 1) for x in TOTAL] == [50.5, 73.9, -72.6, 6.1, 57.9], TOTAL
assert CAUSES[4][0] == 25.7 and CAUSES[4][4] == 17.5 and round(_b[4], 1) == -12.3, CAUSES
assert EC['DE'][3] == -16.2 and EC['NL'][3] == -26.1, EC

# ---------------------------------------------------------------- textes nouveaux : (page, partie, ancre, position, texte)
HISTOIRE = r"""La série longue de l'\cite{INSEE2026APU1959} montre que la dette française monte par paliers, à l'occasion des récessions, et ne redescend presque jamais ensuite. Elle représentait 21.3~\%{} du PIB en 1980, 36.8~\%{} en 1990, 59.7~\%{} en 2000 et 65.5~\%{} en 2007. La Grande Récession l'a portée à 84.1~\%{} dès 2009, la pandémie de 98.2 à 114.9~\%{} en une seule année, et elle atteint 115.7~\%{} en 2025. Les phases de reflux ont été brèves: 2.8~points entre 1998 et 2001, quand la croissance dépassait 3~\%{} par an en valeur, et 5.4~points entre 2020 et 2023, sous l'effet du rebond de l'activité puis de l'inflation. La figure suivante permet d'isoler chaque période et de comparer les dépenses aux recettes publiques, dont le solde est resté négatif chaque année depuis 1995, selon l'\cite{INSEE2026IP2106}: même en 2000, au sommet du cycle, le déficit était encore de 1.3~\%{} du PIB.

@@GRAPHE-dette-histoire@@

La dynamique du ratio établie plus haut permet d'attribuer cette hausse à ses causes. Entre 1995 et 2025, le ratio a augmenté de 57.9~points de PIB. Par notre calcul, les déficits primaires cumulés en expliquent 50.5, et les autres opérations, comme la constitution de réserves de trésorerie ou les prises de participation, 6.1. Les intérêts versés, 73.9~points, ont été presque exactement compensés par la croissance du PIB en valeur, qui a réduit le ratio de 72.6~points: l'effet \og boule de neige\fg{} est donc quasi nul sur trente~ans, mais il a changé de signe. Il ajoutait 7.1~points à la dette entre 2007 et 2012; il en a retranché 12.3 entre 2019 et 2025, ce qui a masqué des déficits primaires de 25.7~points. Si les taux d'intérêt rejoignent durablement la croissance, ce facteur favorable disparaît, et le ratio augmentera chaque année du montant du déficit primaire.

@@GRAPHE-dette-causes@@"""

TAUX = r""" Deux annexes au projet de loi de finances pour 2027 mesurent cette inertie. Une hausse d'un point de tous les taux coûterait 3.4~milliards d'euros la première année, 8.1~milliards la deuxième et 19.2~milliards la cinquième, selon le \cite{RapportDette2027}, soit, par notre calcul, 38~\%{} de la charge de 2025; le projet annuel de performances présenté par le \cite{PAP2027EFE} retient, à l'arrondi près, les mêmes montants pour la première et la cinquième année. La figure suivante étend ce chiffrage à d'autres hausses, par simple proportion, puisque la charge est linéaire dans le taux.

@@GRAPHE-hausse-taux@@"""

MILLE = r"""Ramenés à 1~000~euros de dépense publique, ces montants se comparent plus facilement. Par notre calcul à partir des tableaux de l'\cite{INSEE2026Fonctions}, sur 1~000~euros dépensés en 2025, 261 financent les retraites et le grand âge, 140 les soins de ville, les médicaments, la maladie et le handicap, 65 les hôpitaux et 80 les écoles, les collèges et les lycées. Les intérêts de la dette en absorbent 38, davantage que la défense (33) ou que la police, la gendarmerie et les pompiers (23), et la justice et les prisons n'en reçoivent que 8. Du côté des recettes, les tableaux de l'\cite{INSEE2026ComptesAPU} montrent que les cotisations sociales apportent 291~euros sur 1~000, la TVA 122, la CSG et la CRDS 97, l'impôt sur le revenu et les prélèvements sur l'épargne 72 et l'impôt sur les sociétés 46, tandis que 88~euros sont empruntés. L'impôt le plus commenté, l'impôt sur le revenu, finance donc une part de la dépense inférieure à celle de l'emprunt.

@@GRAPHE-mille-euros@@"""
_r = dict(RECETTES)
assert [_m(DEPENSES, n) for n in ('Retraites et grand âge', 'Soins de ville, médicaments, maladie, handicap', 'Hôpitaux', 'Écoles, collèges et lycées', 'Intérêts de la dette', 'Défense', 'Police, gendarmerie, pompiers', 'Justice et prisons')] == [261, 140, 65, 80, 38, 33, 23, 8]
assert round(1000 * (_r['Cotisations des employeurs'] + _r['Cotisations des salariés'] + _r['Cotisations de l’État employeur'] + _r['Cotisations des indépendants']) / 1714.112) == 291
assert [_m(RECETTES, n) for n in ('TVA', 'CSG et CRDS', 'Impôt sur le revenu et sur l’épargne', 'Impôt sur les sociétés', 'Emprunt')] == [122, 97, 72, 46, 88]
assert round(100 * 19.2 / 50.9) == 38

ELARGIE = r"""La redistribution monétaire ne décrit pourtant qu'une partie des transferts. \cite{AndreBarrauRenaud2026} répartissent entre les ménages l'ensemble du revenu national: ils ajoutent aux impôts directs et aux prestations les taxes sur la consommation et la production, les retraites, et les services publics, qu'ils soient individuels, comme l'école et la santé, ou collectifs. Le niveau de vie élargi des personnes pauvres, 14~\%{} de la population, passe alors de 7~300 à 28~800~euros par an en 2023, et celui des personnes aisées, 10~\%{} de la population, de 152~100 à 93~800~euros. Le rapport entre le dixième le plus aisé et le dixième le plus modeste tombe de 26 à 3.5, ou de 14 à 3.5 si l'on traite les pensions comme un salaire différé. Au total, 56~\%{} des personnes reçoivent plus qu'elles ne versent, dont 99~\%{} du dixième le plus modeste et encore 18~\%{} du dixième le plus aisé, parce que les retraités et les familles bénéficient de ces transferts à tous les niveaux de revenu et qu'une part en est financée par l'endettement public.

@@GRAPHE-redistribution-elargie@@"""

NIVEAU_INTRO = r"La même logique comptable explique les écarts de niveau de vie entre pays, à condition de passer du produit par heure au produit par habitant."
NIVEAU = r"""\begin{proposition}[Décomposition du PIB par habitant]
Soient $Y$ le PIB, $H$ le nombre d'heures travaillées, $L$ l'emploi et $N$ la population d'un pays. Le PIB par habitant $y=\frac{Y}{N}$ est le produit de la productivité horaire $a=\frac{Y}{H}$, de la durée du travail par emploi $h=\frac{H}{L}$ et de la part de la population en emploi $e=\frac{L}{N}$. L'écart relatif entre deux pays, notés 1 et 2, est la somme de trois écarts: $\ln\frac{y_1}{y_2}=\ln\frac{a_1}{a_2}+\ln\frac{h_1}{h_2}+\ln\frac{e_1}{e_2}$.
\end{proposition}
\begin{proof}
En multipliant et en divisant par $H$ puis par $L$, on obtient $\frac{Y}{N}=\frac{Y}{H}\times\frac{H}{L}\times\frac{L}{N}$, soit $y=ahe$. Pour les deux pays, $\frac{y_1}{y_2}=\frac{a_1}{a_2}\times\frac{h_1}{h_2}\times\frac{e_1}{e_2}$, et le logarithme transforme ce produit en somme. Chaque terme mesure l'écart qui subsisterait si les deux autres facteurs étaient égaux.
\end{proof}

\noindent En 2025, le PIB par habitant de la France représente, en standards de pouvoir d'achat, 97.5~\%{} de la moyenne de l'Union européenne, contre 116.4~\%{} pour l'Allemagne et 132.0~\%{} pour les Pays-Bas, selon \cite{Eurostat2026PIBHab}. Ce retard ne tient pas d'abord à la productivité. Par notre calcul à partir des données d'\cite{Eurostat2026Heures}, un emploi représente même 1~500~heures par an en France contre 1~336 en Allemagne, mais on ne compte que 44~emplois pour 100~habitants, contre 55 en Allemagne et 57 aux Pays-Bas. L'écart de 16.2~\%{} avec l'Allemagne se décompose ainsi en @PROD@~points dus à la productivité horaire et @EMPL@~points dus à la part de la population en emploi, que la durée du travail compense à hauteur de @HEUR@~points. Le nombre d'emplois dépend de la structure par âge, mais aussi des taux d'emploi aux deux extrémités de la vie active: celui des 60-64~ans atteint 44.4~\%{} en France en 2025, contre 55.0~\%{} en moyenne dans l'Union, selon \cite{Eurostat2026EmploiAge}. La figure suivante refait ce calcul pour d'autres pays.

@@GRAPHE-ecart-pib-habitant@@"""
assert EC['DE'][0] < 0 and EC['DE'][1] > 0 and EC['DE'][2] < 0
NIVEAU = NIVEAU.replace('@PROD@', _n(EC['DE'][0])).replace('@HEUR@', _n(EC['DE'][1])).replace('@EMPL@', _n(EC['DE'][2]))
assert round(NIV['FR'][2]) == 1500 and round(NIV['DE'][2]) == 1336 and round(NIV['FR'][3]) == 44 and round(NIV['DE'][3]) == 55 and round(NIV['NL'][3]) == 57

PISA_T = r"""Les résultats, eux, se sont dégradés. L'enquête PISA évalue les compétences des élèves de quinze~ans, tous les trois ans de 2000 à 2018, puis en 2022 et en 2025. Lors du dernier cycle, la France obtient 458~points en culture mathématique et 456 en compréhension de l'écrit, contre 463 et 461 en moyenne dans l'OCDE, selon \cite{FernandezEtAl2026}, et ces résultats comptent, d'après l'\cite{OCDE2026PISAFrance}, parmi les plus faibles qu'elle ait enregistrés. La chute est particulièrement brutale en mathématiques: 21~points perdus entre 2018 et 2022, contre 15 dans l'OCDE, selon la \cite{DEPP2023PISA}, puis encore 16 entre 2022 et 2025, contre 9 dans l'OCDE; le score était de 511 en 2003. En compréhension de l'écrit, il est passé de 493 en 2018 à 474 en 2022 et 456 en 2025. Deux évolutions internes sont plus préoccupantes encore que la moyenne: la proportion d'élèves en difficulté -- situés sous le niveau~2 de l'échelle, seuil des compétences jugées nécessaires à la participation à la vie sociale -- atteint 36~\%{} en mathématiques, contre 29~\%{} trois ans plus tôt, tandis que la proportion d'élèves très performants est tombée de 15~\%{} en 2003 à 5~\%{} en 2025: le système perd simultanément par le bas et par le haut. La part de ce recul imputable à la pandémie demeure discutée, mais la tendance lui est antérieure, comme le montre la figure suivante, et se retrouve dans les évaluations nationales de début de cycle.

@@GRAPHE-pisa-pays@@"""

APRES = [   # (page, fin de l'ancre, texte ajouté juste après)
    ('5.3.1.1', "et le fera pendant toute la durée de vie de la dette, même si les taux cessent de monter.", TAUX),
    ('5.3.1.2', "la question pertinente étant celle de l'efficience.", '\n\n' + MILLE + '\n'),
]

REMPLACE = [   # (page, ancien, nouveau, nombre d'occurrences)
    # finances publiques : comptes de l'INSEE mis à jour
    ('5.3.1.1', r"sur un total de 152.5~milliards, d'après l'\cite{INSEE2026IP2106}", r"sur un total de 151.6~milliards, d'après l'\cite{INSEE2026ComptesAPU}", 1),
    ('5.3.1.2', r"les charges d'intérêts à 64.7~milliards, en hausse de 11.2~\%, et l'investissement public à 132.2~milliards, tandis que le déficit se répartit entre l'État (128.1~milliards), les organismes divers d'administration centrale (2.2~milliards), les administrations publiques locales (15.6~milliards) et les administrations de sécurité sociale (6.7~milliards), déficitaires pour la première fois depuis 2021.",
     r"et l'investissement public à 132.2~milliards. Dans les comptes révisés de l'\cite{INSEE2026ComptesAPU}, les charges d'intérêts s'élèvent à 65.7~milliards, et le déficit, de 151.6~milliards au lieu des 152.5 annoncés au printemps, se répartit entre l'État (128.1~milliards), les organismes divers d'administration centrale (2.2~milliards), les administrations publiques locales (15.6~milliards) et les administrations de sécurité sociale (5.8~milliards), déficitaires pour la première fois depuis 2021.", 1),
    ('5.3.1.2', r"n'est que de 6.7~milliards, selon l'\cite{INSEE2026IP2106}", r"n'est que de 5.8~milliards, selon l'\cite{INSEE2026ComptesAPU}", 1),
    ('5.4.3.3', r"soit 152.5~milliards d'euros, après 5.8~\%{} en 2024, et la dette 3\,460.5~milliards d'euros, soit 115.7~\%{} du PIB, selon l'\cite{INSEE2026IP2106}",
     r"soit 151.6~milliards d'euros, après 5.8~\%{} en 2024, et la dette 3\,460.1~milliards d'euros, soit 115.7~\%{} du PIB, selon l'\cite{INSEE2026ComptesAPU}", 1),
    ('5.4.3.3', r"soit 152.5~milliards d'euros, et la dette publique 3~460.5~milliards d'euros, soit 115.7~\% du PIB selon l'\cite{INSEE2026IP2106}",
     r"soit 151.6~milliards d'euros, et la dette publique 3~460.1~milliards d'euros, soit 115.7~\% du PIB selon l'\cite{INSEE2026ComptesAPU}", 1),
    # PISA 2025
    ('5.4.4.1', r"C'est toutefois sur le terrain de l'\textbf{équité} que le diagnostic est le plus sévère, et le plus spécifiquement français. L'écart de performance entre les élèves des milieux les plus favorisés et les moins favorisés atteint 113~points en culture mathématique -- 535 contre 422 --,",
     r"C'est toutefois sur le terrain de l'\textbf{équité} que le diagnostic est le plus sévère, et le plus spécifiquement français. L'écart de performance entre les élèves des milieux les plus favorisés et les moins favorisés est de 95~points en culture mathématique en 2025, contre 83 en moyenne dans l'OCDE, et de 91~points en compréhension de l'écrit, contre 77, selon \cite{FernandezEtAl2026}. Il atteignait 113~points en culture mathématique en 2022 -- 535 contre 422 --,", 1),
    ('5.4.4.1', r"l'enquête PISA 2022 attribuait à la France 474~points en mathématiques, 21 de moins qu'en 2018, selon la \cite{DEPP2023PISA}.",
     r"l'enquête PISA 2025 attribue à la France 458~points en mathématiques, 16 de moins qu'en 2022, selon \cite{FernandezEtAl2026}.", 1),
    ('5.4.4.1', r"avec une baisse de 21~points en mathématiques entre 2018 et 2022, contre 15 en moyenne dans l'OCDE, et un score en compréhension de l'écrit passé de 493 à 474~points selon la \cite{DEPP2023PISA},",
     r"avec une baisse de 37~points en mathématiques entre 2018 et 2025, contre 24 en moyenne dans l'OCDE, et un score en compréhension de l'écrit passé de 493 à 456~points, selon la \cite{DEPP2023PISA} puis \cite{FernandezEtAl2026},", 1),
    ('5.4.4.1', r"l'enquête PISA 2022 présentée par la \cite{DEPP2023PISA} lui attribue 474~points en mathématiques, 21 de moins qu'en 2018, avec l'un des écarts les plus élevés de l'OCDE entre élèves favorisés et défavorisés.",
     r"l'enquête PISA 2025 présentée par \cite{FernandezEtAl2026} lui attribue 458~points en mathématiques, 16 de moins qu'en 2022, avec un écart de 95~points entre élèves très favorisés et très défavorisés, contre 83 dans l'OCDE.", 1),
    # logement
    ('5.4.4.2', "La construction s'est effondrée: sur les douze mois s'achevant en mai~2026, 384~900~logements ont été autorisés, soit 5.7~\\%{} de moins que la moyenne des cinq années précédentes, et les mises en chantier s'établissent autour de 290~000~unités annuelles, contre une moyenne d'environ 397~000 avant la crise sanitaire et un pic historique de 502~000 en 2017, selon le \\cite{SDES2026Construction}",
     "La construction reste très loin de ses niveaux passés: sur les douze mois s'achevant en octobre~2026, 374~000~logements ont été autorisés, soit 9.7~\\%{} de moins que la moyenne des cinq années précédentes, et 28~300~ont été mis en chantier au mois d'octobre, selon le \\cite{SDES2026ConstructionOct}, contre une moyenne mensuelle d'environ 33~000 avant la crise sanitaire (397~000 par an) et un pic historique de 502~000 sur l'année 2017, d'après le \\cite{SDES2026Construction}", 1),
    # emploi des seniors : 2025
    ('5.3.3.3', r"le taux d'emploi des 60-64~ans n'est que de 42.4~\%{} selon le \cite{Senat2025Seniors}", r"le taux d'emploi des 60-64~ans n'est que de 44.4~\%{} en 2025, contre 55.0~\%{} dans l'Union, selon \cite{Eurostat2026EmploiAge}", 1),
    ('5.3.4.3', r"le taux d'emploi des 60-64~ans tombant à 42.4~\%, et celui des 65-69~ans à 11.1~\%{} selon le \cite{Senat2025Seniors}.",
     r"le taux d'emploi des 60-64~ans tombant à 42.4~\%, et celui des 65-69~ans à 11.1~\%{} selon le \cite{Senat2025Seniors}; le premier est remonté à 44.4~\%{} en 2025, contre 55.0~\%{} dans l'Union, d'après \cite{Eurostat2026EmploiAge}.", 1),
    ('5.3.4.3', r"et celui des soixante à soixante-quatre ans 42.4~\% selon le \cite{Senat2025Seniors}", r"et celui des soixante à soixante-quatre ans 44.4~\% en 2025 selon \cite{Eurostat2026EmploiAge}", 1),
    ('5.4.1.3', r"le taux d'emploi des soixante à soixante-quatre ans n'étant que de 42.4~\% selon le \cite{Senat2025Seniors}", r"le taux d'emploi des soixante à soixante-quatre ans n'étant que de 44.4~\% en 2025 selon \cite{Eurostat2026EmploiAge}", 1),
    ('5.4.2.1', r"le taux d'emploi des soixante à soixante-quatre ans n'atteint que 42.4~\% en France selon le \cite{Senat2025Seniors}", r"le taux d'emploi des soixante à soixante-quatre ans n'atteint que 44.4~\% en France en 2025 selon \cite{Eurostat2026EmploiAge}", 1),
]
DPE = (r"L'enjeu est considérable: au 1\up{er}~janvier 2026, le \cite{SDES2026ParcDPE} dénombre 3.1~millions de passoires énergétiques, 10.0~\%{} des 31.1~millions de résidences principales, dont environ 0.8~million dans le parc locatif privé, soit la même proportion de ce parc. "
       r"Un an plus tôt, le \cite{SDES2025ParcDPE} en comptait 3.9~millions, 12.7~\%{} des résidences principales et 13.8~\%{} du parc locatif privé. Près de 88~\%{} de cette baisse tient toutefois à la révision du mode de calcul du diagnostic, présentée à la page consacrée à la sélection adverse et au signal, et non à des travaux.")
EXPLIQUE_513 = r" Les comptes de l'\cite{INSEE2026ComptesAPU}, révisés en août~2026, ramènent ce déficit à 151.6~milliards d'euros, sans modifier son rapport au PIB; le tableau et les calculs de cette page conservent les comptes publiés au printemps, qui sont seuls cohérents entre tous les secteurs."


def appliquer(arbres):
    pages = {p['id']: p for ch in arbres for se in ch['sections'] for su in se['sous'] for p in su['pages']}
    erreurs = []

    def champs(p):
        return [(p, 'intro')] + [(x, 1) for x in p['parties']]

    def remplacer(pid, ancien, nouveau, n):
        k = sum((o[c] or '').count(ancien) for o, c in champs(pages[pid]))
        if k != n:
            erreurs.append(f'{pid} : {k} occurrence(s) au lieu de {n} : {ancien[:90]}')
            return
        for o, c in champs(pages[pid]):
            if o[c] and ancien in o[c]:
                o[c] = o[c].replace(ancien, nouveau)

    def paragraphe(pid, debut, nouveau):
        """remplace le paragraphe entier qui commence par « debut »"""
        n = 0
        for o, c in champs(pages[pid]):
            i = (o[c] or '').find(debut)
            if i >= 0:
                j = o[c].find('\n\n', i)
                j = len(o[c]) if j < 0 else j
                o[c] = o[c][:i] + nouveau + o[c][j:]
                n += 1
        if n != 1:
            erreurs.append(f'{pid} : paragraphe « {debut[:60]} » trouvé {n} fois')

    for pid, ancre, texte in APRES:
        remplacer(pid, ancre, ancre + texte, 1)
    for r in REMPLACE:
        remplacer(*r)
    paragraphe('5.4.4.1', 'Les résultats, eux, se sont dégradés.', PISA_T)
    # logement : phrase entière sur les passoires
    x = [q for q in pages['5.4.4.2']['parties'] if "L'enjeu est considérable: au 1" in q[1]]
    if len(x) == 1:
        i = x[0][1].index("L'enjeu est considérable: au 1")
        fin = 'présentée à la page consacrée à la sélection adverse et au signal.'
        j = x[0][1].index(fin, i) + len(fin)
        x[0][1] = x[0][1][:i] + DPE + x[0][1][j:]
    else:
        erreurs.append('5.4.4.2 : phrase sur les passoires introuvable')
    # redistribution élargie : après le tableau 5.6
    fin = "d'après l'\\cite{INSEE2025Redistribution}}\n\\end{table}"
    remplacer('5.1.2.2', fin, fin + '\n\n' + ELARGIE + '\n\n', 1)
    # PIB par habitant : après la comptabilité de la croissance, avant l'exercice qui l'applique
    a = "{décrit} ainsi la croissance sans jamais l'{expliquer}."
    remplacer('5.2.1.1', a, a + ' ' + NIVEAU_INTRO + '\n\n' + NIVEAU + '\n\n', 1)
    # quatre paragraphes au plus par titre : la dette française a sa propre partie, et trois paragraphes courts rejoignent leur voisin
    q = pages['5.4.3.3']['parties']
    a = '@@GRAPHE-dette@@'
    if q[0][1].count(a) == 1 and 'Pendant les années 2010' in q[0][1]:
        i = q[0][1].index(a) + len(a)
        q[0:1] = [[q[0][0], q[0][1][:i] + '\n'], ['La dette française depuis 1978: une hausse par paliers', HISTOIRE + '\n\n' + q[0][1][i:].lstrip()]]
    else:
        erreurs.append('5.4.3.3 : première partie inattendue')
    remplacer('5.4.3.3', "l'arithmétique de la dette, les règles budgétaires européennes et la trajectoire française,", "l'arithmétique de la dette, la hausse de la dette française depuis 1978, les règles budgétaires européennes et la trajectoire française,", 1)
    remplacer('5.3.1.2', "qui conduisent à une offre supérieure à l'optimum.\n\nLes revues successives", "qui conduisent à une offre supérieure à l'optimum. Les revues successives", 1)
    q = pages['5.1.2.2']['parties'][0]
    i, a = q[1].find("\\noindent Ce résultat, au cœur de l'analyse de \\cite{Jakobsson1976}"), "limiter les inégalités héritées entre les individus selon \\cite{Piketty2007}."
    if i > 0 and q[1].count(a) == 1:
        j = q[1].index('\n\n', i)
        t = q[1][i:j].replace('\\noindent Ce résultat, au cœur', 'Le résultat suivant, au cœur')
        q[1] = q[1][:i].rstrip() + '\n\n' + q[1][j:].lstrip('\n')
        q[1] = q[1].replace(a, a + ' ' + t)
    else:
        erreurs.append('5.1.2.2 : paragraphe de Jakobsson introuvable')
    a = r"pour un déficit de 152.5~milliards d'euros, soit 5.1~\% du PIB, selon l'\cite{INSEE2026IP2106}."
    remplacer('5.1.3.1', a, a + EXPLIQUE_513, 1)
    if erreurs:
        raise ValueError('lot1_figures : ' + ' || '.join(erreurs))
    return arbres


if __name__ == '__main__':
    print('causes', CAUSES, TOTAL); print('écarts', EC); print({c: [round(x, 1) for x in v[1:]] for c, v in NIV.items()})

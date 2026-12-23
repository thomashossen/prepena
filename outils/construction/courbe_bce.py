# -*- coding: utf-8 -*-
"""Figure 4.9, courbe des taux de la zone euro à quatre dates (demande de l'auteur, 23 décembre 2026, 20 h 53) : elle remplace celle des taux
de l'échéance constante, que la Banque de France publie mais dont la rediffusion demande l'accord écrit d'Euronext.
Taux au comptant estimés chaque jour par la Banque centrale européenne (modèle de Svensson, capitalisation continue), séries
YC.B.U2.EUR.4F.G_N_C.SV_C_YM (obligations de tous les États) et G_N_A (États notés AAA), téléchargées par l'auteur le 23 décembre 2026."""
MAT = [.25, .5, 1, 2, 3, 5, 7, 10, 15, 20, 25, 30]
COURBES = [
    {'d': '29 décembre 2023', 'an': '2023', 'taux': [3.8594, 3.552, 3.0903, 2.5865, 2.4021, 2.4156, 2.5678, 2.7881, 3.0283, 3.1567, 3.2198, 3.2431],
     'aaa': [3.783, 3.5037, 3.0454, 2.4363, 2.1047, 1.8838, 1.9174, 2.0809, 2.3002, 2.3901, 2.3931, 2.3476],
     'c': 'L’extrémité courte est inversée : emprunter à un an coûte plus cher qu’à dix ans, car les investisseurs attendent une baisse des taux directeurs.'},
    {'d': '30 décembre 2024', 'an': '2024', 'taux': [2.6958, 2.4887, 2.2615, 2.178, 2.267, 2.5222, 2.7476, 3.0008, 3.2444, 3.338, 3.3412, 3.2921],
     'aaa': [2.5752, 2.4016, 2.1786, 2.0112, 2.0061, 2.13, 2.2751, 2.4473, 2.5987, 2.6291, 2.5895, 2.5138],
     'c': 'Les taux directeurs ont commencé à baisser : les taux courts ont perdu près d’un point, et la courbe redevient croissante à partir de deux ou trois ans.'},
    {'d': '31 décembre 2025', 'an': '2025', 'taux': [2.0521, 2.0446, 2.0598, 2.1643, 2.3151, 2.6445, 2.949, 3.3226, 3.7372, 3.9536, 4.0352, 4.0287],
     'aaa': [1.9815, 1.9929, 2.0237, 2.1085, 2.2124, 2.4407, 2.663, 2.948, 3.2722, 3.4386, 3.4946, 3.4786],
     'c': 'C’est la courbe la plus pentue des quatre : les taux directeurs ont baissé, et les taux courts avec eux, tandis que les taux longs ont monté.'},
    {'d': '22 décembre 2026', 'an': '2026', 'taux': [2.8508, 2.9726, 3.0887, 3.158, 3.2171, 3.3998, 3.6045, 3.876, 4.1931, 4.3662, 4.4366, 4.4378],
     'aaa': [2.79, 2.8777, 2.9689, 3.0003, 2.9891, 3.0196, 3.1132, 3.2798, 3.5022, 3.6273, 3.6737, 3.665],
     'c': 'Après trois relèvements des taux directeurs en 2026, toute la courbe s’est déplacée vers le haut, davantage aux échéances courtes : elle est moins pentue qu’à la fin de 2025.'},
]
FIGURE = ('tauxZone', {
    'mat': MAT, 'y0': 1.5, 'y1': 5,
    'jeux': [{'nom': 'Tous les États', 'cle': 'taux'}, {'nom': 'États notés AAA', 'cle': 'aaa'}],
    'courbes': COURBES,
    'aria': 'Courbe des taux au comptant des États de la zone euro à quatre dates, de la fin de 2023 au 22 décembre 2026',
    'note': 'Taux au comptant estimés par la Banque centrale européenne, en capitalisation continue ; entre deux maturités, la courbe est interpolée.'})
BIB = {'BCE2026Courbe': {'type': 'misc', 'author': '{Banque centrale européenne}', 'year': '2026',
       'title': 'Euro area yield curves : taux au comptant des obligations d’État de la zone euro',
       'howpublished': 'Séries quotidiennes YC.B.U2.EUR.4F.G_N_C.SV_C_YM et YC.B.U2.EUR.4F.G_N_A.SV_C_YM, téléchargées le 23 décembre 2026',
       'note': '\\url{https://www.ecb.europa.eu/stats/financial_markets_and_interest_rates/euro_area_yield_curves/html/index.en.html}'}}
TEXTE = r"""Dans la zone euro, la courbe des taux des États s'est redressée puis déplacée vers le haut en trois ans. La \cite{BCE2026Courbe} l'estime chaque jour à partir des obligations de tous les pays membres. Au 29 décembre 2023, son extrémité courte était inversée: les États payaient en moyenne 3.09~\%{} à un an, mais 2.42~\%{} à cinq ans et 2.79~\%{} à dix ans, configuration habituelle lorsque les investisseurs attendent une baisse des taux directeurs. Cette baisse a eu lieu à partir de juin 2024, et les taux courts l'ont suivie, tandis que les taux longs montaient: la courbe donnait 2.26~\%{} à un an et 3.00~\%{} à dix ans à la fin de 2024, puis 2.06~\%{} à un an, 3.32~\%{} à dix ans et 4.03~\%{} à trente ans à la fin de 2025. L'écart entre les taux à deux ans et à dix ans, mesure usuelle de la \textbf{pente}, est ainsi passé de 20 à 116~points de base. En 2026, le mouvement a changé de nature: la courbe entière s'est \textbf{déplacée} vers le haut, d'un point à un an, mais de 0.55~point à dix ans, après trois relèvements des taux directeurs, que rapporte la \cite{BCE2026Decisions1217}. Au 22 décembre 2026, les États empruntaient à 3.09~\%{} à un an, à 3.88~\%{} à dix ans et à 4.44~\%{} à trente ans, et la pente était revenue à 72~points de base. Cette moyenne recouvre des écarts de crédit: les seuls États notés AAA payaient 3.28~\%{} à dix ans, alors que l'indice de la \cite{TEC2026} s'établissait la veille à 4.54~\%{} pour la France. Comme la durée de vie moyenne de la dette négociable française était de huit ans et 180~jours au 31 mai 2026, d'après l'\cite{AFT2026Encours}, un tel déplacement ne renchérit la charge d'intérêts que progressivement, à mesure que les titres anciens sont remplacés."""
LEGENDE = r"La courbe des taux des États de la zone euro à quatre dates, de la fin de 2023 au 22 décembre 2026: taux au comptant de l'ensemble des États ou des seuls États notés AAA, d'après la \cite{BCE2026Courbe}"

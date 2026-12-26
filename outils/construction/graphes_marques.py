"""Figures interactives placées dans le texte du cours par un marqueur : un paragraphe réduit à
@@GRAPHE-cle@@ dans le fichier LaTeX (chapitres rédigés pour le site). La clef renvoie au type de
graphique de assets/js/graphes-cours.js, à ses paramètres et à la légende affichée sous la figure."""

import courbe_pays
import trois_pib
import lot1_figures
import lot2_figures
import lot3_figures
import lot4_contenu

# clef -> (type de graphique, paramètres, légende)
MARQUES = {
    **lot4_contenu.FIGURES,   # immigration, emploi public, dépense par élève, souveraineté alimentaire (26 décembre 2026)
    **lot3_figures.FIGURES,   # démographie, climat, électricité, logement, santé, Union, outre-mer (25 décembre 2026)
    **lot2_figures.FIGURES,   # budget, dette, emploi, coût du travail, pouvoir d'achat (25 décembre 2026)
    **lot1_figures.FIGURES,   # finances publiques, redistribution, niveau de vie, PISA (25 décembre 2026)
    'trois-approches-pib': trois_pib.FIGURE,   # 5.1.1.1.1 (23 décembre 2026)
    'taux-dix-ans-pays': courbe_pays.FIGURE,   # figure 4.10 (23 décembre 2026)
    # chapitre 1 (22 décembre 2026)
    'rente-ricardo': ('rente', {}, 'La rente différentielle et l’état stationnaire de Ricardo : partage du produit entre salaires, profits et rente'),
    'cycles-schumpeter': ('cycles', {}, 'La superposition des cycles de Kondratiev, de Juglar et de Kitchin chez Schumpeter, représentation schématique'),
    'paradoxe-epargne': ('epargne', {}, 'Le paradoxe de l’épargne : vouloir épargner davantage réduit le revenu sans accroître l’épargne totale'),
    'multiplicateur': ('keynes', {'mode': 'equil', 'c': 0.8, 't': 0.4, 'm': 0.3}, 'Le multiplicateur des dépenses publiques en économie ouverte'),
    'phillips-us': ('phillipsUS', {}, 'Inflation et chômage aux États-Unis de 1960 à 2025, d’après le \\cite{BLS2026Chomage} et le \\cite{BLS2026IPC} ; moyennes annuelles, le chômage de 2025 étant calculé sur onze mois'),
    'taylor': ('taylor', {}, 'La règle de Taylor et le taux des fonds fédéraux observé, d’après la \\cite{FED2026Fonds}, le \\cite{BLS2026IPC} et le \\cite{BLS2026Chomage} ; moyennes annuelles'),
    'couts-de-menu': ('menu', {}, 'Les coûts de menu : une petite perte pour l’entreprise, une grande pour la collectivité'),
    'sanction-becker': ('sanction', {}, 'La sanction optimale de Becker : une amende rare et élevée dissuade autant qu’une amende fréquente et faible'),
    'moindres-carres': ('regression', {}, 'La droite des moindres carrés et la corrélation due à une cause commune, sur des données simulées'),
    'bifurcations': ('bifurcations', {}, 'L’effet cumulatif des bifurcations scolaires chez Boudon'),
    'branches': ('branches', {'debut': 1950, 'series': {'Industrie': [28.1, 30.9, 29.9, 28.4, 27.5, 27.1, 27.3, 27.6, 27.2, 28.0, 28.2, 28.3, 27.2, 27.1, 27.2, 26.7, 26.6, 26.0, 25.4, 25.2, 25.1, 25.3, 24.7, 24.9, 25.0, 24.4, 24.4, 24.2, 24.1, 23.9, 23.6, 23.2, 22.6, 22.7, 22.6, 22.7, 22.0, 21.4, 21.2, 20.9, 20.9, 20.7, 20.3, 19.7, 19.2, 19.5, 19.1, 19.2, 19.2, 18.9, 18.8, 18.2, 17.7, 17.1, 16.7, 16.2, 15.6, 15.1, 14.5, 13.8, 13.6, 13.7, 13.7, 13.7, 13.7, 13.8, 13.6, 13.3, 13.3, 13.4, 12.7, 12.5, 12.1, 14.7, 14.0, 13.5], 'Agriculture': [17.2, 15.0, 14.2, 13.8, 13.5, 12.8, 12.0, 11.5, 12.2, 10.7, 11.6, 9.9, 10.8, 9.7, 8.8, 8.5, 8.3, 8.2, 7.9, 7.3, 7.2, 6.6, 7.3, 7.3, 5.8, 5.1, 4.9, 4.6, 4.4, 4.4, 3.8, 3.7, 4.3, 3.8, 3.6, 3.6, 3.4, 3.3, 3.0, 3.3, 3.3, 2.8, 2.7, 2.4, 2.5, 2.6, 2.6, 2.5, 2.5, 2.4, 2.2, 2.2, 2.1, 1.9, 1.9, 1.8, 1.6, 1.7, 1.6, 1.4, 1.7, 1.7, 1.7, 1.5, 1.6, 1.7, 1.5, 1.6, 1.7, 1.6, 1.6, 1.7, 1.9, 1.6, 1.4, 1.6], 'Construction': [4.9, 4.6, 5.5, 5.7, 5.9, 6.5, 6.6, 7.2, 7.0, 7.2, 6.6, 6.9, 7.2, 7.0, 7.5, 8.0, 7.8, 7.8, 7.5, 7.6, 7.8, 8.1, 8.1, 7.9, 7.2, 7.7, 7.2, 7.1, 7.2, 7.2, 7.4, 6.9, 6.9, 6.5, 6.1, 5.9, 6.3, 6.5, 6.6, 6.2, 6.2, 6.2, 6.1, 5.7, 5.3, 5.2, 5.0, 4.8, 4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.2, 5.4, 5.6, 6.0, 6.3, 6.2, 6.0, 6.0, 5.9, 5.9, 5.8, 5.5, 5.5, 5.6, 5.6, 5.7, 5.6, 5.7, 5.5, 5.6, 5.5, 5.6], 'Services marchands': [36.7, 36.2, 36.7, 38.1, 39.0, 39.9, 39.8, 39.7, 39.6, 39.6, 39.6, 40.5, 40.2, 41.2, 41.4, 41.9, 42.4, 43.0, 43.4, 44.3, 44.4, 44.2, 43.9, 44.3, 45.8, 45.4, 45.5, 45.8, 45.4, 45.5, 45.9, 46.4, 45.9, 46.5, 47.1, 47.3, 47.8, 48.7, 49.4, 50.4, 50.3, 50.8, 50.9, 51.5, 51.8, 51.4, 51.7, 52.0, 52.5, 52.9, 53.7, 54.2, 54.4, 54.8, 55.2, 55.6, 56.2, 56.5, 56.8, 56.5, 56.7, 56.4, 56.4, 56.3, 56.3, 56.6, 57.1, 57.1, 57.3, 57.5, 57.1, 57.4, 58.4, 56.9, 57.6, 57.7], 'Services non marchands': [13.1, 13.2, 13.7, 14.1, 14.1, 13.7, 14.3, 14.0, 14.0, 14.5, 14.1, 14.3, 14.6, 15.1, 15.1, 14.9, 14.9, 15.0, 15.8, 15.6, 15.6, 15.8, 16.0, 15.6, 16.1, 17.4, 18.0, 18.4, 18.8, 19.0, 19.3, 19.7, 20.3, 20.5, 20.6, 20.5, 20.4, 20.2, 19.7, 19.2, 19.2, 19.6, 19.9, 20.8, 21.1, 21.3, 21.7, 21.6, 21.2, 21.1, 20.5, 20.4, 20.8, 21.0, 21.0, 21.1, 20.9, 20.7, 20.8, 22.2, 22.1, 22.1, 22.3, 22.5, 22.6, 22.3, 22.4, 22.4, 22.1, 21.7, 22.9, 22.7, 22.0, 21.2, 21.5, 21.8]}}, 'La structure de la valeur ajoutée en France de 1950 à 2025, en % du total, d’après l’\\cite{INSEE2026VABranche} ; parts calculées, 2024 semi-définitif et 2025 provisoire'),
    'mobilite': ('mobilite', {"h": [[29.3, 11.2, 12.6, 17.7, 19.8, 9.3], [0.6, 20.4, 26.8, 21.6, 25.1, 5.6], [0.7, 7.6, 53.8, 22.3, 11.4, 4.2], [0.6, 7.1, 34.1, 31.1, 19.8, 7.3], [0.6, 7.4, 17.2, 25.7, 38.2, 11.0], [1.1, 6.6, 12.6, 21.1, 39.9, 18.8], [2.4, 9.1, 27.1, 24.4, 27.7, 9.3]], "f": [[8.1, 4.1, 16.1, 24.4, 26.1, 21.3], [1.2, 9.4, 19.3, 31.7, 19.0, 19.3], [0.8, 5.6, 46.2, 30.0, 12.5, 4.9], [0.3, 4.0, 30.3, 37.3, 19.6, 8.4], [0.5, 5.5, 19.6, 30.9, 27.0, 16.6], [0.5, 3.0, 10.1, 25.4, 31.8, 29.1], [0.8, 4.5, 20.5, 29.9, 25.6, 18.8]]}, 'Les destinées sociales en France en 2023 : catégorie des personnes de 35 à 59 ans selon celle de leur père ou de leur mère, et rapport des chances relatives, d’après l’\\cite{INSEE2025MobiliteSociale}'),
    'taux': ('taux', {}, 'Composer des taux de variation et croître à taux constant'),
    'indices': ('indices', {}, 'Les indices de prix et de volume de Laspeyres, de Paasche et de Fisher pour deux biens'),
    'contributions': ('contributions', {"annees": [2021, 2022, 2023, 2024, 2025], "pib": [6.9, 2.7, 1.6, 1.5, 0.8], "contrib": [[4.5, 2.2, 0.7, -0.5], [2.4, -0.1, -0.1, 0.5], [0.8, 0.3, 1.0, -0.4], [0.8, -0.2, 1.3, -0.4], [0.3, 0.1, -0.2, 0.5]]}, 'Les contributions à la croissance du PIB en volume, en France de 2021 à 2025 et pour des valeurs au choix, d’après \\cite{INSEE2026ComptesNation} ; la consommation réunit celle des ménages et celle des administrations'),
    # section 1.4, mathématiques et statistiques (22 décembre 2026)
    # chapitres 3, 4 et 6, lots du 22 décembre 2026
    'preferences': ('indifference', {}, 'Les courbes d’indifférence et le taux marginal de substitution'),
    'productivite-marginale': ('productivite', {}, 'La loi des rendements décroissants et la demande de travail de l’entreprise'),
    'prix-plafond': ('plafond', {}, 'Un prix plafond, la pénurie et le coût de la mauvaise attribution'),
    'ordre-de-merite': ('merite', {}, 'L’ordre de mérite des centrales et le prix de l’électricité'),
    'marche-biface': ('biface', {}, 'Les prix d’une plateforme biface'),
    'samuelson': ('bienpublic', {}, 'La quantité efficace d’un bien public et les contributions volontaires'),
    'biens-communs': ('peche', {}, 'La surexploitation d’une ressource en accès libre'),
    'cout-social-carbone': ('climat', {}, 'Le taux d’actualisation et le coût social du carbone'),
    'marche-de-permis': ('permis', {}, 'Un marché de permis entre deux entreprises'),
    'marche-des-citrons': ('citrons', {}, 'Le marché des citrons : baisse du prix et retrait des meilleurs vendeurs'),
    'signal-spence': ('spence', {}, 'Le diplôme comme signal : quand sépare-t-il les deux types de travailleurs ?'),
    'monopole-naturel': ('monopoleNaturel', {}, 'Trois tarifs pour un monopole naturel'),
    'oligopole': ('oligopole', {}, 'Du monopole à la concurrence : prix et quantités dans quatre modèles'),
    'fusion': ('fusion', {}, 'Une fusion fait-elle monter le prix ?'),
    'double-marge': ('doubleMarge', {}, 'La double marginalisation entre un producteur et un distributeur'),
    'baumol-tobin': ('baumol', {}, 'La demande de monnaie de transaction selon Baumol et Tobin'),
    'multiplicateur-credit': ('credit', {}, 'Vagues de crédit et multiplicateur monétaire'),
    'taux-bce': ('tauxBCE', {'d': [['1999-01-01', 2.0, 3.0, 4.5], ['1999-01-04', 2.75, 3.0, 3.25], ['1999-01-22', 2.0, 3.0, 4.5], ['1999-04-09', 1.5, 2.5, 3.5], ['1999-11-05', 2.0, 3.0, 4.0], ['2000-02-04', 2.25, 3.25, 4.25], ['2000-03-17', 2.5, 3.5, 4.5], ['2000-04-28', 2.75, 3.75, 4.75], ['2000-06-09', 3.25, 4.25, 5.25], ['2000-09-01', 3.5, 4.5, 5.5], ['2000-10-06', 3.75, 4.75, 5.75], ['2001-05-11', 3.5, 4.5, 5.5], ['2001-08-31', 3.25, 4.25, 5.25], ['2001-09-18', 2.75, 3.75, 4.75], ['2001-11-09', 2.25, 3.25, 4.25], ['2002-12-06', 1.75, 2.75, 3.75], ['2003-03-07', 1.5, 2.5, 3.5], ['2003-06-06', 1.0, 2.0, 3.0], ['2005-12-06', 1.25, 2.25, 3.25], ['2006-03-08', 1.5, 2.5, 3.5], ['2006-06-15', 1.75, 2.75, 3.75], ['2006-08-09', 2.0, 3.0, 4.0], ['2006-10-11', 2.25, 3.25, 4.25], ['2006-12-13', 2.5, 3.5, 4.5], ['2007-03-14', 2.75, 3.75, 4.75], ['2007-06-13', 3.0, 4.0, 5.0], ['2008-07-09', 3.25, 4.25, 5.25], ['2008-10-15', 3.25, 3.75, 4.25], ['2008-11-12', 2.75, 3.25, 3.75], ['2008-12-10', 2.0, 2.5, 3.0], ['2009-01-21', 1.0, 2.0, 3.0], ['2009-03-11', 0.5, 1.5, 2.5], ['2009-04-08', 0.25, 1.25, 2.25], ['2009-05-13', 0.25, 1.0, 1.75], ['2011-04-13', 0.5, 1.25, 2.0], ['2011-07-13', 0.75, 1.5, 2.25], ['2011-11-09', 0.5, 1.25, 2.0], ['2011-12-14', 0.25, 1.0, 1.75], ['2012-07-11', 0.0, 0.75, 1.5], ['2013-05-08', 0.0, 0.5, 1.0], ['2013-11-13', 0.0, 0.25, 0.75], ['2014-06-11', -0.1, 0.15, 0.4], ['2014-09-10', -0.2, 0.05, 0.3], ['2015-12-09', -0.3, 0.05, 0.3], ['2016-03-16', -0.4, 0.0, 0.25], ['2019-09-18', -0.5, 0.0, 0.25], ['2022-07-27', 0.0, 0.5, 0.75], ['2022-09-14', 0.75, 1.25, 1.5], ['2022-11-02', 1.5, 2.0, 2.25], ['2022-12-21', 2.0, 2.5, 2.75], ['2023-02-08', 2.5, 3.0, 3.25], ['2023-03-22', 3.0, 3.5, 3.75], ['2023-05-10', 3.25, 3.75, 4.0], ['2023-06-21', 3.5, 4.0, 4.25], ['2023-08-02', 3.75, 4.25, 4.5], ['2023-09-20', 4.0, 4.5, 4.75], ['2024-06-12', 3.75, 4.25, 4.5], ['2024-09-18', 3.5, 3.65, 3.9], ['2024-10-23', 3.25, 3.4, 3.65], ['2024-12-18', 3.0, 3.15, 3.4], ['2025-02-05', 2.75, 2.9, 3.15], ['2025-03-12', 2.5, 2.65, 2.9], ['2025-04-23', 2.25, 2.4, 2.65], ['2025-06-11', 2.0, 2.15, 2.4], ['2026-06-17', 2.25, 2.4, 2.65], ['2026-09-16', 2.5, 2.65, 2.9], ['2026-12-23', 2.75, 2.9, 3.15]]}, 'Les trois taux directeurs de la Banque centrale européenne de 1999 au 23 décembre 2026'),
    'solvabilite-bancaire': ('bale', {}, 'Une banque face à des pertes : ratio de solvabilité et exigence réglementaire'),
    'van-tri': ('van', {}, 'La valeur actuelle nette et le taux de rentabilité interne'),
    'annuites-constantes': ('annuites', {}, 'Intérêts et capital dans un emprunt à annuités constantes'),
    'prix-obligation': ('obligation', {}, 'Le prix d’une obligation, sa sensibilité et sa convexité'),
    'gordon-shapiro': ('gordon', {}, 'La valeur d’une action selon Gordon et Shapiro'),
    'diversification': ('diversification', {}, 'Le risque d’un portefeuille selon le nombre de titres'),
    'couverture-change': ('couverture', {}, 'Trois façons d’aborder un risque de change'),
    'capacite-emprunt': ('capacite', {}, 'Le taux du crédit et le capital qu’un ménage peut emprunter'),
    'black-scholes': ('blackScholes', {}, 'Le prix d’un call selon Black et Scholes'),
    'appels-de-marge': ('marge', {}, 'Le dépôt de garantie d’un acheteur de contrat à terme'),
    'swap-de-taux': ('swap', {}, 'Les soldes versés par un contrat d’échange de taux d’intérêt'),
    'tranches-de-titrisation': ('titrisation', {}, 'Les pertes d’un portefeuille de prêts et leur répartition entre tranches'),
    'frais-de-gestion': ('frais', {}, 'L’effet des frais sur un placement long'),
    'attaque-blockchain': ('attaque', {}, 'La probabilité de réussite d’une attaque selon le nombre de confirmations'),
    'piscine-de-liquidite': ('piscine', {}, 'Un échange dans une piscine de liquidité à produit constant'),
    'ouverture-commerciale': ('observe', {'ly': 'exportations et importations, en % du PIB', 'unite': ' %', 'aria': 'Commerce rapporté au PIB de 1970 à 2024', 'series': [{'nom': 'monde', 'debut': 1970, 'v': [25.8, 25.8, 26.0, 29.0, 33.7, 31.9, 32.7, 33.1, 33.5, 35.7, 38.6, 39.1, 37.1, 36.2, 37.5, 37.1, 34.6, 35.9, 37.7, 38.1, 38.1, 37.8, 40.6, 40.2, 41.0, 42.7, 42.8, 44.6, 45.3, 45.8, 50.1, 49.0, 49.0, 50.7, 54.2, 56.2, 58.4, 58.7, 60.3, 51.9, 56.2, 59.3, 59.3, 58.6, 58.0, 55.6, 53.8, 55.5, 57.0, 55.8, 51.9, 56.5, 62.1, 58.1, 56.7]}, {'nom': 'France', 'debut': 1970, 'v': [32.9, 33.5, 34.0, 36.0, 44.2, 38.4, 41.4, 42.4, 41.1, 42.6, 45.2, 47.3, 47.1, 47.0, 49.4, 48.9, 42.5, 42.0, 43.2, 46.0, 44.6, 45.0, 44.0, 41.7, 43.8, 45.4, 46.1, 49.8, 51.4, 51.7, 57.8, 56.9, 55.1, 52.6, 53.7, 55.8, 57.9, 58.2, 59.2, 52.2, 56.6, 60.6, 61.7, 61.8, 62.2, 63.5, 63.3, 65.4, 66.8, 66.4, 58.8, 63.8, 76.0, 70.6, 68.1]}, {'nom': 'Chine', 'debut': 1970, 'v': [4.8, 4.9, 5.7, 8.1, 10.3, 10.0, 9.6, 9.3, 15.4, 16.5, 21.5, 23.7, 19.7, 17.9, 19.0, 20.7, 19.8, 24.8, 30.0, 25.1, 24.2, 25.9, 30.0, 35.9, 35.6, 34.1, 33.6, 34.3, 32.2, 33.2, 39.0, 38.1, 42.2, 51.1, 58.6, 61.4, 63.6, 61.3, 56.7, 44.4, 49.9, 49.9, 47.5, 45.9, 44.1, 38.7, 36.2, 37.0, 36.9, 35.5, 34.3, 36.6, 37.5, 36.7, 38.0]}, {'nom': 'États-Unis', 'debut': 1970, 'v': [10.8, 10.8, 11.3, 13.1, 16.4, 15.5, 16.0, 16.4, 17.0, 18.4, 20.1, 19.4, 17.5, 16.7, 17.5, 16.6, 16.9, 18.0, 19.1, 19.4, 19.8, 19.8, 20.0, 20.0, 21.1, 22.5, 22.7, 23.4, 22.8, 23.3, 25.1, 23.0, 22.3, 22.6, 24.4, 25.6, 27.0, 28.0, 29.9, 24.8, 28.2, 30.8, 30.7, 29.9, 29.9, 27.7, 26.5, 27.1, 27.4, 26.3, 23.1, 25.2, 26.9, 24.9, 25.0]}]}, 'Les échanges de biens et de services rapportés au PIB de 1970 à 2024'),
    'droits-en-chaine': ('chaine', {}, 'Les droits de douane s’accumulent le long d’une chaîne de valeur'),
    'melitz': ('melitz', {}, 'Survivre et exporter : les deux seuils du modèle de Melitz'),
    'gravite': ('gravite', {}, 'L’équation de gravité : taille, distance et frontière'),
    'droit-optimal': ('douaneOptimale', {}, 'Le droit de douane d’un grand pays : qui gagne, qui perd ?'),
    'union-douaniere': ('union', {}, 'Création et détournement de commerce dans une union douanière'),
    'position-exterieure': ('positionExterieure', {}, 'La trajectoire de la position extérieure nette'),
    'balassa-samuelson': ('balassa', {}, 'L’effet Balassa-Samuelson : productivité, salaires et prix des services'),
    'marshall-lerner': ('marshall', {}, 'Une dépréciation améliore-t-elle la balance commerciale ?'),
    'triangle-incompatibilite': ('trilemme', {}, 'Le triangle d’incompatibilité : quel objectif abandonner ?'),
    'attaque-speculative': ('speculation', {}, 'La date d’une attaque spéculative'),
    'crise-autorealisatrice': ('autorealisation', {}, 'Les trois zones d’une crise de change de deuxième génération'),
    'harris-todaro': ('harrisTodaro', {}, 'Créer des emplois en ville peut accroître le chômage urbain'),
    'grande-poussee': ('poussee', {}, 'La grande poussée : deux équilibres et un seuil'),
    'pauvrete-monde': ('observe', {'ly': 'population vivant avec moins de 3 dollars par jour, en %', 'unite': ' %', 'aire': 1, 'y1': 50, 'aria': 'Part de la population mondiale en situation d’extrême pauvreté de 1981 à 2024', 'series': [{'nom': 'part de la population mondiale', 'debut': 1981, 'v': [47.1, 46.7, 46.1, 45.5, 44.7, 43.8, 43.3, 42.1, 43.6, 43.4, 43.1, 42.5, 42.1, 40.7, 39.4, 38.1, 37.7, 37.9, 37.3, 36.2, 35.3, 33.7, 32.2, 30.3, 28.3, 27.0, 25.3, 24.1, 23.1, 21.0, 19.1, 17.8, 15.5, 14.5, 13.4, 12.6, 11.8, 11.1, None, 11.4, 11.3, 10.9, 10.5, 10.1]}]}, 'L’extrême pauvreté dans le monde de 1981 à 2024'),
    'dette-en-devises': ('detteDevises', {}, 'La dette extérieure en devises et la dévaluation'),
    'flux-developpement': ('observe', {'ly': 'milliards de dollars courants', 'unite': ' Md$', 'aria': 'Envois de fonds, investissements directs et aide publique reçus par les pays en développement de 1990 à 2025', 'series': [{'nom': 'envois de fonds des migrants', 'debut': 1990, 'v': [29.4, 32.3, 37.9, 39.8, 44.3, 49.7, 52.8, 62.5, 61.0, 66.4, 73.4, 80.6, 95.7, 119.4, 136.1, 162.6, 191.5, 229.3, 267.1, 258.6, 286.0, 321.3, 346.6, 361.8, 390.4, 394.2, 384.2, 417.1, 453.3, 466.9, 468.6, 532.5, 591.4, 608.0, 664.6, 703.6]}, {'nom': 'investissements directs', 'debut': 1990, 'v': [20.6, 29.2, 40.6, 59.5, 79.5, 87.7, 109.8, 143.8, 143.0, 151.1, 140.8, 155.8, 143.9, 147.5, 190.5, 271.4, 331.5, 462.4, 525.0, 381.1, 576.2, 671.9, 623.8, 671.5, 615.2, 599.2, 516.7, 504.5, 580.7, 528.0, 518.6, 724.0, 588.0, 407.5, 462.3, 494.3]}, {'nom': 'aide publique au développement', 'debut': 1990, 'v': [55.7, 59.1, 58.2, 53.6, 57.5, 56.6, 53.9, 46.9, 49.5, 51.1, 48.0, 49.8, 59.3, 68.5, 76.7, 105.1, 103.5, 104.4, 121.4, 120.7, 116.7, 135.3, 129.8, 146.7, 157.7, 143.0, 154.2, 160.4, 161.9, 158.1, 188.4, 199.5, 239.3, 251.9]}]}, 'Les ressources extérieures des pays à revenu faible et intermédiaire de 1990 à 2025'),
    'syndrome-hollandais': ('hollandais', {}, 'Le syndrome hollandais : la rente et l’emploi industriel'),
    # chapitre 2, lot 2
    'faire-faire': ('gouvernance', {}, 'Marché, forme hybride ou intégration selon la spécificité des actifs'),
    'incitation': ('agence', {}, 'La part variable optimale de la rémunération, entre incitation et assurance'),
    'masse-critique': ('reseau', {}, 'La masse critique d’une plateforme à effets de réseau'),
    'matrice-bcg': ('bcg', {}, 'La matrice du Boston Consulting Group : quatre activités d’une même entreprise'),
    'courbe-experience': ('experience', {}, 'La courbe d’expérience et l’avantage de coût du premier producteur'),
    'cump-peps': ('stocks', {}, 'Coût des ventes, stock final et marge selon la méthode de valorisation des stocks'),
    'point-de-commande': ('securite', {}, 'Le point de commande et le stock de sécurité : évolution simulée d’un stock'),
    'quantite-economique': ('wilson', {}, 'La quantité économique de commande : coût de commande, coût de possession et coût total'),
    'fractile-critique': ('vendeur', {}, 'Combien commander lorsque la demande est incertaine : le fractile critique'),
    'effet-de-levier': ('levier', {}, 'L’effet de levier financier et le risque des actionnaires'),
    'cycle-exploitation': ('bfr', {}, 'Le cycle d’exploitation et le besoin en fonds de roulement'),
    'seuil-de-rentabilite': ('seuil', {}, 'Le seuil de rentabilité et le levier opérationnel'),
    'valeur-selection': ('recrutement', {}, 'La valeur d’une méthode de sélection : note et performance de 250 candidats simulés'),
    'matrice-plan': ('matrice2', {}, 'Une matrice d’ordre 2 transforme le carré unité : ses colonnes sont les images des vecteurs de base et son déterminant mesure l’aire ; les directions propres sont conservées'),
    'transition-emploi': ('markov', {}, 'Les puissances d’une matrice de transition : le taux de chômage converge vers sa valeur stationnaire au rythme de la seconde valeur propre'),
    'projection': ('projection', {}, 'La projection orthogonale d’un vecteur sur une droite est le point de la droite le plus proche'),
    'croissances': ('croissances', {}, 'Croissance à taux constant et hausse annuelle constante, en échelle normale ou logarithmique'),
    'escalier': ('escalier', {}, 'Le diagramme en escalier d’une suite arithmético-géométrique : convergence, oscillation ou divergence'),
    'valeur-actuelle': ('rente2', {}, 'La valeur actuelle d’un versement annuel de 100 euros, somme d’une série géométrique'),
    'tangente': ('tangente', {}, 'De la sécante à la tangente : la dérivée est la limite du taux d’accroissement, comme le coût marginal'),
    'developpement': ('developpement', {}, 'Une fonction et son développement limité en zéro : l’erreur selon l’ordre et la distance'),
    'riemann': ('riemann', {}, 'L’intégrale, limite d’une somme de rectangles : l’aire sous la demande et le surplus du consommateur'),
    'isoquantes': ('isoquantes', {}, 'Isoquantes et dérivées partielles d’une fonction de production de Cobb-Douglas'),
    'forme-quadratique': ('quadratique', {}, 'Les courbes de niveau d’une forme quadratique : minimum, maximum ou point-selle selon le signe des valeurs propres'),
    'valeur-extreme': ('extreme', {}, 'Moyenne, médiane et quartiles de neuf salaires lorsqu’un seul d’entre eux augmente'),
    'deux-actifs': ('deuxActifs', {}, 'Rendement et risque d’un portefeuille de deux actifs selon leur corrélation'),
    'lois-usuelles': ('lois', {}, 'Cinq lois usuelles : probabilités ou densité, espérance et dispersion'),
    'binomiale': ('binomiale', {}, 'La loi binomiale et ses deux approximations, la loi de Poisson et la loi normale'),
    'theoreme-central-limite': ('tcl', {}, 'Le théorème central limite : distribution de la moyenne d’un échantillon pour trois lois de départ. Données simulées'),
    'intervalles-de-confiance': ('intervalles', {}, 'Quarante sondages dans la même population et leurs intervalles de confiance. Données simulées'),
    'puissance': ('puissance', {}, 'Les deux erreurs d’un test et sa puissance'),
    'perspectives': ('perspectives', {}, 'La théorie des perspectives de Tversky et Kahneman : fonction de valeur et pondération des probabilités'),
    # chapitre 3, section 3.1
    'risque': ('risque', {}, 'Espérance d’utilité et aversion au risque : la corde reliant les deux issues donne l’espérance d’utilité de la loterie, l’équivalent certain est la somme certaine qui procure la même utilité, et l’écart avec l’espérance est la prime de risque'),
    'consommateur': ('consommateur', {'forme': 'cobb', 'fixe': True}, 'Utilité de Cobb-Douglas, d’exposant α pour le bien x et 1 − α pour le bien y : la courbe d’indifférence la plus haute que le budget permet d’atteindre est tangente à la droite de budget, et la part α du revenu consacrée au bien x ne dépend ni des prix ni du revenu'),
    'consommateur-substituts': ('consommateur', {'forme': 'substituts', 'fixe': True}, 'Biens parfaitement substituables, U = αx + (1 − α)y : les courbes d’indifférence sont des droites et la solution est en général en coin, sur le bien qui procure le plus d’utilité par euro dépensé'),
    'consommateur-leontief': ('consommateur', {'forme': 'leontief', 'fixe': True}, 'Biens parfaitement complémentaires, U = min(αx, (1 − α)y) : les courbes d’indifférence sont en équerre et l’optimum se situe sur la demi-droite des proportions fixes'),
    'consommateur-quasi': ('consommateur', {'forme': 'quasi', 'fixe': True}, 'Utilité quasi-linéaire U = a ln x + y : les courbes d’indifférence se déduisent les unes des autres par translation verticale, et la demande de x ne dépend que du rapport des prix, et non du revenu, tant que celui-ci suffit à l’acheter'),
    'slutsky': ('slutsky', {}, 'Effet de substitution et effet de revenu d’une variation du prix du bien x pour une fonction de Cobb-Douglas : de A à B, le long de la courbe d’indifférence initiale, puis de B à C, par déplacement parallèle du budget'),
    'firme': ('firme', {}, 'Coûts unitaires, seuils de fermeture et de rentabilité et courbe d’offre de court terme d’une entreprise preneuse de prix'),
    # chapitre 3, section 3.2
    'marche': ('marche', {'mode': 'choc'}, 'Offre, demande et équilibre partiel : statique comparative d’un choc d’offre ou de demande et dynamique du cobweb'),
    'surplus': ('surplus', {'mode': 'taxe'}, 'Surplus du consommateur, surplus du producteur, recettes fiscales et perte sèche d’un impôt unitaire, d’un prix plafond ou d’un prix plancher'),
    'edgeworth': ('edgeworth', {'mode': 'equilibre'}, 'La boîte d’Edgeworth d’une économie d’échange de Cobb-Douglas : dotation, lentille des échanges mutuellement avantageux, courbe des contrats et équilibre concurrentiel'),
    # chapitre 3, section 3.3
    'externalite': ('externalite', {'mode': 'taxe'}, 'Externalité négative et impôt pigouvien : le marché produit au-delà de l’optimum, et un impôt égal au dommage marginal rétablit la quantité optimale'),
    'selection-assurance': ('selectionAssurance', {'mode': 'marche'}, 'Sélection adverse en assurance dans le cadre d’Einav et Finkelstein : la prime d’équilibre est au croisement de la demande et du coût moyen, et non du coût marginal'),
    'saez': ('saez', {'mode': 'recette'}, 'Le taux marginal supérieur qui maximise la recette : courbe de Laffer des hauts revenus, effet mécanique et effet de comportement'),
    # chapitre 3, section 3.4
    'chamberlin': ('chamberlin', {'horizon': 'court'}, 'Le modèle de Chamberlin : à court terme, chaque entreprise réalise un profit ; l’entrée réduit la demande adressée à chacune jusqu’à ce qu’elle soit tangente au coût moyen'),
    'meilleures-reponses': ('meilleuresReponses', {'jeu': 'poule'}, 'Correspondances de meilleure réponse en stratégies mixtes de quatre jeux à deux joueurs : leurs intersections sont les équilibres de Nash'),
    'jeu-entree': ('jeuEntree', {'mode': 'sans'}, 'Le jeu d’entrée sous forme d’arbre : induction à rebours, crédibilité de la menace de guerre des prix et effet d’un engagement préalable'),
    'monopole': ('monopole', {'mode': 'monopole'}, 'Équilibre du monopole face à une demande linéaire : perte sèche, indice de Lerner et répercussion d’un impôt unitaire'),
    'collusion': ('collusion', {'mode': 'cournot'}, 'Soutenabilité de la collusion dans un oligopole répété : seuil du facteur d’actualisation en concurrence en quantités et en prix'),
    # chapitre 5, section 5.4
    'hotelling': ('hotelling', {'mode': 'extraction'}, 'La règle de Hotelling et le paradoxe vert : sentiers d’extraction et de prix d’une ressource épuisable, sans taxe et avec une taxe carbone croissante.'),
    'dette': ('dette', {}, 'La dynamique du ratio de dette publique : trajectoire sur quarante ans selon le taux d’intérêt apparent, la croissance nominale et le solde primaire, point fixe et solde primaire stabilisant.'),
    'immigration': ('immigration', {'mode': 'court'}, 'L’immigration sur un marché du travail concurrentiel : baisse du salaire à capital donné, transfert des salariés natifs vers le capital et surplus de l’immigration.'),
    # chapitre 6, section 6.1
    'soutien-agricole': ('soutienAgricole', {'instrument': 'prix'}, 'Trois manières de soutenir le revenu agricole : prix garanti avec prélèvement et restitution, aide versée à la tonne, aide découplée. À gain égal pour les producteurs, la facture et la perte sèche diffèrent'),
    'droit-douane': ('droitDouane', {'instrument': 'droit'}, 'Effets d’un droit de douane dans un petit pays : les consommateurs perdent a+b+c+d, les producteurs gagnent a, l’État perçoit c ; la perte sèche est b+d'),
    'ricardo': ('ricardo', {'pays': 'A'}, 'Le modèle ricardien : frontière des possibilités de production, consommations accessibles au prix mondial et partage des gains'),
    # chapitre 6, section 6.3
    'surreaction': ('surreaction', {}, 'La surréaction du taux de change (modèle de Dornbusch) : effet d’une hausse permanente de la masse monétaire'),
    'courbe-j': ('courbeJ', {}, 'La courbe en J : évolution de la balance commerciale après une dévaluation'),
    'mundell-fleming-fixe': ('mundell', {'regime': 'fixe'}, 'Le modèle de Mundell-Fleming en changes fixes avec parfaite mobilité des capitaux'),
    'mundell-fleming': ('mundell', {'regime': 'flexible'}, 'Le modèle de Mundell-Fleming en changes flexibles avec parfaite mobilité des capitaux'),
    # chapitre 5 (étape C, 22 décembre 2026)
    'asad': ('asad', {}, 'Le modèle AS/AD : choc de demande, choc d’offre et retour à la production naturelle à mesure que les anticipations de prix sont révisées'),
    'chocs-france': ('chocs', {'debut': 1970,
        'pib': [6.2, 5.3, 4.5, 6.2, 4.4, -0.9, 4.3, 3.6, 3.9, 3.7, 1.7, 1.2, 2.4, 1.3, 1.6, 1.6, 2.4, 2.6, 4.8, 4.4, 2.8, 1.2, 1.5, -0.4, 2.4, 2.3, 1.4, 2.5, 3.5, 3.4, 4.1, 1.9, 1.1, 1.0, 2.9, 1.9, 2.7, 2.5, 0.4, -2.8, 2.0, 2.4, 0.2, 0.8, 1.0, 1.1, 0.9, 2.1, 1.6, 2.0, -7.4, 6.9, 2.7, 1.6, 1.5, 0.8],
        'inflation': [5.2, 5.5, 6.2, 7.3, 13.7, 11.8, 9.6, 9.4, 9.1, 10.8, 13.6, 13.4, 11.8, 9.6, 7.4, 5.8, 2.7, 3.1, 2.7, 3.6, 3.4, 3.2, 2.4, 2.1, 1.6, 1.8, 2.0, 1.2, 0.7, 0.5, 1.7, 1.7, 1.9, 2.1, 2.1, 1.8, 1.6, 1.5, 2.8, 0.1, 1.5, 2.1, 2.0, 0.9, 0.5, 0.0, 0.2, 1.0, 1.8, 1.1, 0.5, 1.6, 5.2, 4.9, 2.0, 0.9]},
        'Croissance et inflation en France de 1970 à 2025 : le sens de leurs variations aide à distinguer un choc d’offre d’un choc de demande, d’après l’\\cite{INSEE2026SeriePIB}, l’\\cite{INSEE2014TEFPrix} et l’\\cite{INSEE2026Inflation}'),
    'beveridge': ('beveridge', {}, 'Le modèle d’appariement, calé sur la France du premier trimestre 2026 : le chômage d’équilibre se lit à l’intersection de la courbe de Beveridge et de la droite de création d’emplois'),
    'oscillateur': ('oscillateur', {}, 'L’oscillateur de Samuelson : trajectoire du revenu après un choc et carte des régimes selon la propension à consommer et le coefficient d’accélération'),
    'repartition': ('repartition', {}, 'Taux de cotisation qui équilibre un régime par répartition selon le nombre de cotisants par retraité. Effectifs et pension relative de 2025 et de 2070 : Conseil d’orientation des retraites, rapport annuel de juin 2026, scénario de référence'),
    'bareme-ir': ('bareme', {'seuils': [0, 11600, 29579, 84577, 181917], 'taux': [0, 11, 30, 41, 45]}, 'Taux marginal et taux moyen de l’impôt sur le revenu, barème de 2026 pour une part de quotient familial. Seuils et taux : article 197 du code général des impôts'),
    'laffer': ('laffer', {}, 'Recettes fiscales selon le taux de l’impôt et l’élasticité de l’assiette : le sommet de la courbe de Laffer et le coût marginal des fonds publics'),
    # chapitre 5, lot 2 (22 décembre 2026)
    'malthus': ('malthus', {}, 'La trappe malthusienne : population et salaire réel après un choc de mortalité, un progrès technique isolé ou un progrès continu'),
    'maddison': ('longue', {'annees': [1820, 1850, 1870, 1900, 1913, 1950, 1973, 1990, 2000, 2010, 2022], 'series': {
        'France': [1809, 2545, 2990, 4584, 5555, 8266, 20441, 28129, 33410, 36087, 39066],
        'Royaume-Uni': [3306, 4332, 5829, 7594, 8212, 11061, 19168, 26189, 31946, 34754, 38407],
        'États-Unis': [2674, 3632, 4803, 8038, 10108, 15240, 26602, 36982, 45886, 49267, 58487],
        'Japon': [1317, 1436, 1580, 2123, 2431, 3062, 18226, 29949, 33211, 35011, 38269],
        'Chine': [882, 858, 945, 972, 985, 799, 1513, 2982, 4730, 9658, 19238],
        'Inde': [937, 947, 850, 955, 1073, 987, 1360, 2087, 2753, 4526, 7766]}},
        'PIB par habitant de six pays depuis 1820, en dollars internationaux de 2011, d’après \\cite{MaddisonProject2023} ; la valeur indienne de 1820 est celle de 1821'),
    'cycle-de-vie': ('cyclevie', {}, 'La théorie du cycle de vie : revenu, consommation et patrimoine au cours de la vie, et taux d’épargne de l’économie'),
    'conso-keynes': ('keynes', {}, 'La fonction de consommation keynésienne et le multiplicateur'),
    'fisher': ('fisher', {}, 'La relation de Fisher : valeur réelle d’un prêt à taux fixe lorsque l’inflation diffère de l’inflation anticipée'),
    'desindustrialisation': ('desindus', {'points': [[1975, 28.4], [2009, 13.2], [2024, 12.6]]}, 'La désindustrialisation par la productivité : trajectoire du modèle et parts observées en France, d’après \\cite{Hecquet2013} pour 1975 et 2009 (recensements, France métropolitaine) et l’\\cite{INSEE2025EmploiSecteurs} pour 2024 (enquête Emploi)'),
    'accelerateur': ('accelerateur', {}, 'Le principe de l’accélérateur : production et investissement net lorsque la croissance change'),
    'harrod': ('harrod', {}, 'L’instabilité de la croissance chez Harrod et sa stabilisation chez Solow : taux effectif, taux garanti et taux naturel'),
    'loisir': ('loisir', {}, 'L’arbitrage entre travail et loisir : effets de substitution et de revenu d’une variation du salaire, et courbe d’offre de travail'),
    'monopsone': ('monopsone', {}, 'Salaire minimum et emploi selon le pouvoir de marché de l’employeur : M est l’équilibre de monopsone, C l’équilibre concurrentiel'),
    'phillips': ('phillips', {}, 'La courbe de Phillips augmentée des anticipations : maintenir le chômage au-dessous de son niveau d’équilibre accélère l’inflation'),
    # chapitre 6, section 6.4
    # 1.1.3 et dernières notions de licence (23 décembre 2026, 18 h 05)
    'peste-noire': ('pesteNoire', {}, 'Après une épidémie : le salaire, la rente sur un marché libre et la rente si l’ancien salaire est imposé'),
    'production-monde': ('jalons', {'dates': [1750, 1800, 1830, 1860, 1880, 1900, 1913], 'xt': [1750, 1800, 1830, 1860, 1880, 1913], 'series': [
        {'nom': 'Chine', 'v': [32.8, 33.3, 29.8, 19.7, 12.5, 6.2, 3.6]}, {'nom': 'Royaume-Uni', 'v': [1.9, 4.3, 9.5, 19.9, 22.9, 18.5, 13.6]}, {'nom': 'États-Unis', 'v': [0.1, 0.8, 2.4, 7.2, 14.7, 23.6, 32.0]},
        {'nom': 'Inde', 'v': [24.5, 19.7, 17.6, 8.6, 2.8, 1.7, 1.4]}, {'nom': 'Allemagne', 'v': [2.9, 3.5, 3.5, 4.9, 8.5, 13.2, 14.8]}], 'y1': 36, 'unite': ' %', 'pas': 25, 'ly': 'part de la production manufacturière mondiale, en %', 'aria': 'Parts de cinq pays dans la production manufacturière mondiale de 1750 à 1913'},
        'La répartition de la production manufacturière mondiale, de 1750 à 1913, d’après \\cite{Bairoch1982}'),
    'marche-unifie': ('marcheUnifie', {}, 'Le gain d’une usine selon le coût de l’échange entre régions : l’unification du marché rend le machinisme rentable'),
    'pib-guerre': ('jalons', {'dates': [1913, 1914, 1915, 1916, 1917, 1918], 'series': [
        {'nom': 'Royaume-Uni', 'v': [100, 92.3, 94.9, 108.0, 105.3, 114.8]}, {'nom': 'États-Unis', 'v': [100, 101.0, 109.1, 111.5, 112.5, 113.2]}, {'nom': 'Allemagne', 'v': [100, 85.2, 80.9, 81.7, 81.8, 81.8]},
        {'nom': 'Russie', 'v': [100, 94.5, 95.5, 79.8, 67.7, None]}, {'nom': 'France', 'v': [100, 92.9, 91.0, 95.6, 81.0, 63.9]}], 'y0': 50, 'y1': 120, 'base': 100, 'pas': 1, 'ly': 'produit intérieur brut réel, 1913 = 100', 'aria': 'Produit intérieur brut réel de cinq pays de 1913 à 1918'},
        'Le produit intérieur brut réel des principaux belligérants, de 1913 à 1918, d’après \\cite{BroadberryHarrison2005}'),
    'variable-omise': ('variableOmise', {}, 'Salaire et années d’études : la régression qui omet le diplôme des parents surestime l’effet des études (données simulées)'),
    'ramsey': ('ramsey', {}, 'Le modèle de Ramsey, Cass et Koopmans : sentier optimal et trajectoires qui s’en écartent'),
    'programme-lineaire': ('programmeLineaire', {}, 'La programmation linéaire à deux produits : le profit maximal est atteint en un sommet'),
    'justice': ('justice', {}, 'De l’utilitarisme à Rawls : la répartition choisie selon l’aversion pour l’inégalité'),
    'lewis': ('lewis', {}, 'Le modèle dualiste de Lewis : accumulation du capital et marché du travail du secteur moderne'),
}

# légendes qui citent leur source (« …, d’après Bairoch (1982) », demande de l'auteur, 23 décembre 2026, 20 h 29) : converties à la
# construction, avec un lien vers la bibliographie de la page
LEGENDES = {}


def convertir_legendes(pages, conv):
    """conv(page) rend le convertisseur LaTeX → HTML d'une page ; les références citées rejoignent la bibliographie de la page."""
    import re
    n = 0
    for p in pages:
        h = (p.get('intro_h') or '') + ''.join(x if isinstance(x, str) else ''.join(x) for _, x in p.get('parties_h', [])) + (p.get('extras_h') or '')
        for cle in re.findall(r'@@GRAPHE-([a-z0-9-]+)@@', h):
            if cle in MARQUES and '\\cite' in MARQUES[cle][2]:
                cv = conv(p)
                LEGENDES[cle] = cv.inline(MARQUES[cle][2].replace(' %', '~\\%'))
                p['cites'] = list(p.get('cites') or []) + cv.cites
                n += 1
    absentes = [c for c, v in MARQUES.items() if '\\cite' in v[2] and c not in LEGENDES]
    assert not absentes, absentes
    print(n, 'légendes de figures qui citent leur source')

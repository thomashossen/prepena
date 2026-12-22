"""Figures interactives placées dans le texte du cours par un marqueur : un paragraphe réduit à
@@GRAPHE-cle@@ dans le fichier LaTeX (chapitres rédigés pour le site). La clef renvoie au type de
graphique de assets/js/graphes-cours.js, à ses paramètres et à la légende affichée sous la figure."""

# clef -> (type de graphique, paramètres, légende)
MARQUES = {
    # chapitre 3, section 3.1
    'risque': ('risque', {}, 'Espérance d’utilité et aversion au risque : la corde reliant les deux issues donne l’espérance d’utilité de la loterie, l’équivalent certain est la somme certaine qui procure la même utilité, et l’écart avec l’espérance est la prime de risque (le coefficient d’aversion, la probabilité et l’écart des issues peuvent être modifiés)'),
    'consommateur': ('consommateur', {'forme': 'cobb', 'fixe': True}, 'Utilité de Cobb-Douglas, d’exposant α pour le bien x et 1 − α pour le bien y : la courbe d’indifférence la plus haute que le budget permet d’atteindre est tangente à la droite de budget, et la part α du revenu consacrée au bien x ne dépend ni des prix ni du revenu (les prix, le revenu et α peuvent être modifiés)'),
    'consommateur-substituts': ('consommateur', {'forme': 'substituts', 'fixe': True}, 'Biens parfaitement substituables, U = αx + (1 − α)y : les courbes d’indifférence sont des droites et la solution est en général en coin, sur le bien qui procure le plus d’utilité par euro dépensé (les prix, le revenu et α peuvent être modifiés)'),
    'consommateur-leontief': ('consommateur', {'forme': 'leontief', 'fixe': True}, 'Biens parfaitement complémentaires, U = min(αx, (1 − α)y) : les courbes d’indifférence sont en équerre et l’optimum se situe sur la demi-droite des proportions fixes (les prix, le revenu et α peuvent être modifiés)'),
    'consommateur-quasi': ('consommateur', {'forme': 'quasi', 'fixe': True}, 'Utilité quasi-linéaire U = a ln x + y : les courbes d’indifférence se déduisent les unes des autres par translation verticale, et la demande de x ne dépend que du rapport des prix, et non du revenu, tant que celui-ci suffit à l’acheter (les prix, le revenu et a peuvent être modifiés)'),
    'slutsky': ('slutsky', {}, 'Effet de substitution et effet de revenu d’une variation du prix du bien x pour une fonction de Cobb-Douglas : de A à B, le long de la courbe d’indifférence initiale, puis de B à C, par déplacement parallèle du budget (le nouveau prix, la part budgétaire et le type de compensation peuvent être modifiés)'),
    'firme': ('firme', {}, 'Coûts unitaires, seuils de fermeture et de rentabilité et courbe d’offre de court terme d’une entreprise preneuse de prix (le prix et les coûts fixes peuvent être modifiés)'),
    # chapitre 3, section 3.2
    'marche': ('marche', {'mode': 'choc'}, 'Offre, demande et équilibre partiel : statique comparative d’un choc d’offre ou de demande et dynamique du cobweb (les chocs, les sensibilités au prix et le type d’analyse peuvent être modifiés)'),
    'surplus': ('surplus', {'mode': 'taxe'}, 'Surplus du consommateur, surplus du producteur, recettes fiscales et perte sèche d’un impôt unitaire, d’un prix plafond ou d’un prix plancher (la situation, son intensité et la pente de l’offre peuvent être modifiées)'),
    'edgeworth': ('edgeworth', {'mode': 'equilibre'}, 'La boîte d’Edgeworth d’une économie d’échange de Cobb-Douglas : dotation, lentille des échanges mutuellement avantageux, courbe des contrats et équilibre concurrentiel (les préférences, les dotations et le prix peuvent être modifiés)'),
    # chapitre 3, section 3.3
    'externalite': ('externalite', {'mode': 'taxe'}, 'Externalité négative et impôt pigouvien : le marché produit au-delà de l’optimum, et un impôt égal au dommage marginal rétablit la quantité optimale (le dommage marginal, l’impôt et la situation peuvent être modifiés)'),
    'selection-assurance': ('selectionAssurance', {'mode': 'marche'}, 'Sélection adverse en assurance dans le cadre d’Einav et Finkelstein : la prime d’équilibre est au croisement de la demande et du coût moyen, et non du coût marginal (la dispersion des risques, la prime de risque et l’organisation du marché peuvent être modifiées)'),
    'saez': ('saez', {'mode': 'recette'}, 'Le taux marginal supérieur qui maximise la recette : courbe de Laffer des hauts revenus, effet mécanique et effet de comportement (l’élasticité, le paramètre de Pareto et le taux examiné peuvent être modifiés)'),
    # chapitre 3, section 3.4
    'meilleures-reponses': ('meilleuresReponses', {'jeu': 'poule'}, 'Correspondances de meilleure réponse en stratégies mixtes de quatre jeux à deux joueurs : leurs intersections sont les équilibres de Nash (le jeu et l’un de ses gains peuvent être modifiés)'),
    'jeu-entree': ('jeuEntree', {'mode': 'sans'}, 'Le jeu d’entrée sous forme d’arbre : induction à rebours, crédibilité de la menace de guerre des prix et effet d’un engagement préalable (les gains et le coût de l’engagement peuvent être modifiés)'),
    'monopole': ('monopole', {'mode': 'monopole'}, 'Équilibre du monopole face à une demande linéaire : perte sèche, indice de Lerner et répercussion d’un impôt unitaire (le coût marginal et l’impôt peuvent être modifiés)'),
    'collusion': ('collusion', {'mode': 'cournot'}, 'Soutenabilité de la collusion dans un oligopole répété : seuil du facteur d’actualisation en concurrence en quantités et en prix (le nombre d’entreprises et le facteur d’actualisation peuvent être modifiés)'),
    # chapitre 5, section 5.4
    'hotelling': ('hotelling', {'mode': 'extraction'}, 'La règle de Hotelling et le paradoxe vert : sentiers d’extraction et de prix d’une ressource épuisable, sans taxe et avec une taxe carbone croissante (le taux d’intérêt, le stock, la taxe initiale et son rythme de croissance peuvent être modifiés).'),
    'dette': ('dette', {}, 'La dynamique du ratio de dette publique : trajectoire sur quarante ans selon le taux d’intérêt apparent, la croissance nominale et le solde primaire, point fixe et solde primaire stabilisant (tous les paramètres peuvent être modifiés).'),
    'immigration': ('immigration', {'mode': 'court'}, 'L’immigration sur un marché du travail concurrentiel : baisse du salaire à capital donné, transfert des salariés natifs vers le capital et surplus de l’immigration (la part des immigrés, l’élasticité du salaire à l’emploi et l’horizon peuvent être modifiés).'),
    # chapitre 6, section 6.1
    'droit-douane': ('droitDouane', {'instrument': 'droit'}, 'Effets d’un droit de douane dans un petit pays : les consommateurs perdent a+b+c+d, les producteurs gagnent a, l’État perçoit c ; la perte sèche est b+d (le droit, les pentes de l’offre et de la demande et l’instrument peuvent être modifiés)'),
    'ricardo': ('ricardo', {'pays': 'A'}, 'Le modèle ricardien : frontière des possibilités de production, consommations accessibles au prix mondial et partage des gains (la part β et la taille du pays B peuvent être modifiées)'),
    # chapitre 6, section 6.3
    'surreaction': ('surreaction', {}, 'La surréaction du taux de change (modèle de Dornbusch) : effet d’une hausse permanente de la masse monétaire'),
    'courbe-j': ('courbeJ', {}, 'La courbe en J : évolution de la balance commerciale après une dévaluation'),
    'mundell-fleming-fixe': ('mundell', {'regime': 'fixe'}, 'Le modèle de Mundell-Fleming en changes fixes avec parfaite mobilité des capitaux (le régime peut être changé)'),
    'mundell-fleming': ('mundell', {'regime': 'flexible'}, 'Le modèle de Mundell-Fleming en changes flexibles avec parfaite mobilité des capitaux (le régime peut être changé)'),
    # chapitre 5 (étape C, 22 décembre 2026)
    'asad': ('asad', {}, 'Le modèle AS/AD : choc de demande, choc d’offre et retour à la production naturelle à mesure que les anticipations de prix sont révisées (le scénario, les chocs, la pente de l’offre et le nombre de révisions peuvent être modifiés)'),
    'chocs-france': ('chocs', {'debut': 1970,
        'pib': [6.2, 5.3, 4.5, 6.2, 4.4, -0.9, 4.3, 3.6, 3.9, 3.7, 1.7, 1.2, 2.4, 1.3, 1.6, 1.6, 2.4, 2.6, 4.8, 4.4, 2.8, 1.2, 1.5, -0.4, 2.4, 2.3, 1.4, 2.5, 3.5, 3.4, 4.1, 1.9, 1.1, 1.0, 2.9, 1.9, 2.7, 2.5, 0.4, -2.8, 2.0, 2.4, 0.2, 0.8, 1.0, 1.1, 0.9, 2.1, 1.6, 2.0, -7.4, 6.9, 2.7, 1.6, 1.5, 0.8],
        'inflation': [5.2, 5.5, 6.2, 7.3, 13.7, 11.8, 9.6, 9.4, 9.1, 10.8, 13.6, 13.4, 11.8, 9.6, 7.4, 5.8, 2.7, 3.1, 2.7, 3.6, 3.4, 3.2, 2.4, 2.1, 1.6, 1.8, 2.0, 1.2, 0.7, 0.5, 1.7, 1.7, 1.9, 2.1, 2.1, 1.8, 1.6, 1.5, 2.8, 0.1, 1.5, 2.1, 2.0, 0.9, 0.5, 0.0, 0.2, 1.0, 1.8, 1.1, 0.5, 1.6, 5.2, 4.9, 2.0, 0.9]},
        'Croissance et inflation en France de 1970 à 2025 : le sens de leurs variations aide à distinguer un choc d’offre d’un choc de demande (l’épisode peut être choisi). Sources : INSEE, comptes nationaux annuels, base 2020 ; INSEE, indice des prix à la consommation, moyennes annuelles'),
    'beveridge': ('beveridge', {}, 'Le modèle d’appariement, calé sur la France du premier trimestre 2026 : le chômage d’équilibre se lit à l’intersection de la courbe de Beveridge et de la droite de création d’emplois (la productivité, les destructions d’emplois, l’efficacité de l’appariement, le revenu hors emploi et le pouvoir de négociation peuvent être modifiés)'),
    'oscillateur': ('oscillateur', {}, 'L’oscillateur de Samuelson : trajectoire du revenu après un choc et carte des régimes selon la propension à consommer et le coefficient d’accélération (les deux paramètres peuvent être modifiés)'),
    'repartition': ('repartition', {}, 'Taux de cotisation qui équilibre un régime par répartition selon le nombre de cotisants par retraité (les effectifs et le niveau relatif des pensions peuvent être modifiés). Effectifs et pension relative de 2025 et de 2070 : Conseil d’orientation des retraites, rapport annuel de juin 2026, scénario de référence'),
    'bareme-ir': ('bareme', {'seuils': [0, 11600, 29579, 84577, 181917], 'taux': [0, 11, 30, 41, 45]}, 'Taux marginal et taux moyen de l’impôt sur le revenu, barème de 2026 pour une part de quotient familial (le revenu et son augmentation peuvent être modifiés). Seuils et taux : article 197 du code général des impôts'),
    'laffer': ('laffer', {}, 'Recettes fiscales selon le taux de l’impôt et l’élasticité de l’assiette : le sommet de la courbe de Laffer et le coût marginal des fonds publics (les deux paramètres peuvent être modifiés)'),
    # chapitre 5, lot 2 (22 décembre 2026)
    'malthus': ('malthus', {}, 'La trappe malthusienne : population et salaire réel après un choc de mortalité, un progrès technique isolé ou un progrès continu (le scénario, l’ampleur du choc et la part de la terre peuvent être modifiés)'),
    'maddison': ('longue', {'annees': [1820, 1850, 1870, 1900, 1913, 1950, 1973, 1990, 2000, 2010, 2022], 'series': {
        'France': [1809, 2545, 2990, 4584, 5555, 8266, 20441, 28129, 33410, 36087, 39066],
        'Royaume-Uni': [3306, 4332, 5829, 7594, 8212, 11061, 19168, 26189, 31946, 34754, 38407],
        'États-Unis': [2674, 3632, 4803, 8038, 10108, 15240, 26602, 36982, 45886, 49267, 58487],
        'Japon': [1317, 1436, 1580, 2123, 2431, 3062, 18226, 29949, 33211, 35011, 38269],
        'Chine': [882, 858, 945, 972, 985, 799, 1513, 2982, 4730, 9658, 19238],
        'Inde': [937, 947, 850, 955, 1073, 987, 1360, 2087, 2753, 4526, 7766]}},
        'PIB par habitant de six pays depuis 1820, en dollars internationaux de 2011 (les pays et la période peuvent être choisis). Source : Maddison Project Database 2023 ; la valeur indienne de 1820 est celle de 1821'),
    'cycle-de-vie': ('cyclevie', {}, 'La théorie du cycle de vie : revenu, consommation et patrimoine au cours de la vie, et taux d’épargne de l’économie (les durées de vie et d’activité et la croissance peuvent être modifiées)'),
    'conso-keynes': ('keynes', {}, 'La fonction de consommation keynésienne et le multiplicateur (la propension à consommer, la consommation incompressible, l’impôt, les importations et la dépense publique peuvent être modifiés)'),
    'fisher': ('fisher', {}, 'La relation de Fisher : valeur réelle d’un prêt à taux fixe lorsque l’inflation diffère de l’inflation anticipée (le taux réel souhaité, les deux taux d’inflation et la durée peuvent être modifiés)'),
    'desindustrialisation': ('desindus', {'points': [[1975, 28.4], [2009, 13.2], [2024, 12.6]]}, 'La désindustrialisation par la productivité : trajectoire du modèle et parts observées en France (l’avance de productivité de l’industrie et la part initiale peuvent être modifiées). Sources : Hecquet (2013) pour 1975 et 2009, recensements, France métropolitaine ; INSEE (2025) pour 2024, enquête Emploi'),
    'accelerateur': ('accelerateur', {}, 'Le principe de l’accélérateur : production et investissement net lorsque la croissance change (les taux de croissance et la vitesse d’ajustement du capital peuvent être modifiés)'),
    'harrod': ('harrod', {}, 'L’instabilité de la croissance chez Harrod et sa stabilisation chez Solow : taux effectif, taux garanti et taux naturel (l’épargne, le coefficient de capital, le taux naturel et l’écart initial peuvent être modifiés)'),
    'loisir': ('loisir', {}, 'L’arbitrage entre travail et loisir : effets de substitution et de revenu d’une variation du salaire, et courbe d’offre de travail (le salaire, le revenu non salarial et l’élasticité de substitution peuvent être modifiés)'),
    'monopsone': ('monopsone', {}, 'Salaire minimum et emploi selon le pouvoir de marché de l’employeur : M est l’équilibre de monopsone, C l’équilibre concurrentiel (le salaire minimum, la pente de l’offre de travail et la productivité peuvent être modifiés)'),
    'phillips': ('phillips', {}, 'La courbe de Phillips augmentée des anticipations : maintenir le chômage au-dessous de son niveau d’équilibre accélère l’inflation (le chômage visé, le NAIRU, la pente, le choc d’offre et le nombre d’années peuvent être modifiés)'),
    # chapitre 6, section 6.4
    'lewis': ('lewis', {}, 'Le modèle dualiste de Lewis : accumulation du capital et marché du travail du secteur moderne'),
}

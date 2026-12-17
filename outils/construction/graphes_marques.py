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
    # chapitre 6, section 6.4
    'lewis': ('lewis', {}, 'Le modèle dualiste de Lewis : accumulation du capital et marché du travail du secteur moderne'),
}

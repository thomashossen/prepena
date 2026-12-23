"""Fabrique des générateurs d'exercices écrits pour le site (16 décembre 2026).

Chaque générateur est décrit par une entrée de GENERATEURS_SITE (titres, réglages) et par un fichier
gen_js/<code>.js qui définit `const GEN = { construire: function (o) { … } }`. La fonction reçoit les
réglages choisis (o.<id>) et renvoie {contexte, tableau, info, questions: [html…], corrige}. Le gabarit
(en-tête, numéro de l'énoncé, export PDF et Word, langue) est repris du générateur cycl6 : le fichier
produit dans generateurs_src/ est ensuite traité par generateurs.copier() comme les autres.
La version anglaise reprend pour l'instant le texte français (traduction du site prévue à la fin)."""
import json, os, re

ICI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ICI, 'generateurs_src')
JS = os.path.join(ICI, 'gen_js')
VERSION = 'Version du 23 décembre 2026'

# code -> métadonnées ; options : [(id, libellé, [(valeur, libellé), …])]
GENERATEURS_SITE = {
    'quant1': {
        'badge': 'MÉTHODE', 'titre': 'Taux, indices et contributions',
        'carte': 'Taux composés, taux de croissance annuel moyen, indices de Laspeyres, Paasche et Fisher, contributions à la croissance',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (Fisher, contributions)')])],
    },
    'cpt1': {
        'badge': 'COMPTABILITÉ', 'titre': 'Travaux d’inventaire',
        'carte': 'Amortissement dégressif et passage au linéaire, charges constatées d’avance, dépréciation des créances',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (créance douteuse)')])],
    },
    'int1': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Balance des paiements et position extérieure',
        'carte': 'Comptabilité extérieure d’une économie ouverte',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie')])],
    },
    'int2': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Parités de pouvoir d’achat et de taux d’intérêt',
        'carte': 'Détermination du taux de change',
        'options': [('cadre', 'Cadre', [('auto', 'Aléatoire'), ('ppa', 'PPA et Balassa-Samuelson'), ('pti', 'Parité des taux d’intérêt')])],
    },
    'int3': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Dévaluation, condition de Marshall-Lerner et courbe en J',
        'carte': 'Effets d’une dévaluation sur la balance commerciale',
        'options': [('issue', 'Issue', [('auto', 'Aléatoire'), ('ok', 'Condition vérifiée'), ('ko', 'Condition non vérifiée')])],
    },
    'int4': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le modèle de Mundell-Fleming',
        'carte': 'Politiques économiques en économie ouverte',
        'options': [('regime', 'Régime de change', [('auto', 'Aléatoire'), ('flex', 'Changes flexibles'), ('fixe', 'Changes fixes')])],
    },
    'int5': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Crise de change de première génération',
        'carte': 'Le modèle de Krugman et Flood-Garber',
        'options': [],
    },
    'int6': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Soutenabilité de la dette extérieure',
        'carte': 'Dynamique de la dette extérieure d’un pays émergent',
        'options': [('monnaie', 'Monnaie de la dette', [('auto', 'Aléatoire'), ('locale', 'Monnaie nationale'), ('devise', 'Devise étrangère')])],
    },
    'com1': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le modèle ricardien',
        'carte': 'Avantage comparatif, termes de l’échange et gains à l’échange',
        'options': [('cas', 'Équilibre', [('auto', 'Aléatoire'), ('complet', 'Spécialisation complète'), ('grand', 'Un grand pays produit les deux biens')])],
    },
    'com2': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le modèle d’Heckscher-Ohlin-Samuelson',
        'carte': 'Prix des facteurs, Stolper-Samuelson et Rybczynski à coefficients fixes',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (Heckscher-Ohlin)')])],
    },
    'com3': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Droit de douane et protection effective',
        'carte': 'Surplus, perte sèche, contingent, autolimitation et taux de protection effective',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (protection effective)')])],
    },
    'com4': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Union douanière : création et détournement de commerce',
        'carte': 'Le bilan de Viner, la comparaison avec le libre-échange et le prix seuil du partenaire',
        'options': [('cas', 'Bilan', [('auto', 'Aléatoire'), ('favorable', 'Union avantageuse'), ('defavorable', 'Union désavantageuse')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (prix seuil)')])],
    },
    'com5': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Mesurer l’ouverture',
        'carte': 'Taux d’ouverture, valeur ajoutée exportée et croissance relative des échanges',
        'options': [],
    },
    'com6': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Commerce en valeur brute et en valeur ajoutée',
        'carte': 'Chaîne de valeur d’un produit assemblé et déficits bilatéraux',
        'options': [],
    },
    'com7': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Taux de droit moyen et substitution',
        'carte': 'Taux moyen pondéré, recettes douanières et taux effectif',
        'options': [],
    },
    'com8': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'L’indice de Grubel et Lloyd',
        'carte': 'Commerce intra-branche par branche et agrégé',
        'options': [],
    },
    'com9': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'La formule des gains à l’échange',
        'carte': 'Gains à l’échange d’Arkolakis, Costinot et Rodríguez-Clare',
        'options': [],
    },
    'com10': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'L’équation de gravité',
        'carte': 'Taille, distance, accord commercial et élasticité à la distance',
        'options': [],
    },
    'com11': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Politique commerciale stratégique',
        'carte': 'Jeu de Brander et Spencer, subvention et représailles',
        'options': [('cas', 'Subvention', [('auto', 'Aléatoire'), ('suffisante', 'Suffisante'), ('insuffisante', 'Insuffisante')])],
    },
    'com12': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le coût d’un emploi protégé',
        'carte': 'Hausse des prix, surcoût pour les consommateurs et coût par emploi',
        'options': [],
    },
    'com13': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Une guerre tarifaire',
        'carte': 'Dilemme du prisonnier, accord commercial et jeu répété',
        'options': [],
    },
    'com14': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Règles d’origine',
        'carte': 'Valeur ajoutée régionale, substitution de composants et coût de la preuve',
        'options': [('cas', 'Substitution', [('auto', 'Aléatoire'), ('reste', 'La machine reste originaire'), ('perd', 'La machine perd son origine')])],
    },
    'com15': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Mesurer une barrière non tarifaire',
        'carte': 'Équivalent tarifaire, gain de surplus et limites de la méthode',
        'options': [],
    },
    'mic1': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Équivalent certain, prime de risque et assurance',
        'carte': 'Espérance d’utilité, prime de risque, demande d’assurance et approximation d’Arrow-Pratt',
        'options': [('utilite', 'Fonction d’utilité', [('auto', 'Aléatoire'), ('racine', 'Racine carrée'), ('log', 'Logarithme')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (effet de la richesse)')])],
    },
    'mic2': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Actualisation quasi-hyperbolique et renversement des préférences',
        'carte': 'Biais pour le présent, incohérence temporelle et valeur d’un dispositif d’engagement',
        'options': [('cas', 'Situation', [('auto', 'Aléatoire'), ('renversement', 'Renversement des préférences'), ('coherent', 'Choix cohérents')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (engagement)')])],
    },
    'mic3': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Le programme du consommateur',
        'carte': 'Demandes, taux marginal de substitution, solution en coin et variation compensatrice',
        'options': [('forme', 'Préférences', [('auto', 'Aléatoire'), ('cobb', 'Cobb-Douglas'), ('quasi', 'Quasi-linéaire')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie')])],
    },
    'mic4': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Effet de substitution et effet de revenu',
        'carte': 'Décompositions de Hicks et de Slutsky d’une variation de prix et équation de Slutsky',
        'options': [('sens', 'Variation du prix', [('auto', 'Aléatoire'), ('hausse', 'Hausse'), ('baisse', 'Baisse')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (équation de Slutsky)')])],
    },
    'mic5': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Élasticité-prix et recette',
        'carte': 'Élasticité le long d’une demande linéaire, effet d’une hausse de prix et recette maximale',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (élasticité constante)')])],
    },
    'mic6': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Seuils de fermeture et de rentabilité',
        'carte': 'Coûts de court terme, courbe d’offre de l’entreprise et équilibre de long terme',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (long terme)')])],
    },
    'mic7': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Équilibre, chocs et cobweb sur un marché linéaire',
        'carte': 'Équilibre partiel, élasticités, statique comparative, dynamique du cobweb et tâtonnement walrasien',
        'options': [('choc', 'Choc', [('auto', 'Aléatoire'), ('demande', 'Choc de demande'), ('offre', 'Choc d’offre')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (dynamiques d’ajustement)')])],
    },
    'mic8': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Incidence fiscale, perte sèche et prix plafond',
        'carte': 'Surplus, partage d’un impôt unitaire, triangle de Harberger et coût du rationnement',
        'options': [('redevable', 'Redevable légal de l’impôt', [('auto', 'Aléatoire'), ('producteurs', 'Producteurs'), ('consommateurs', 'Consommateurs')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (prix plafond et rationnement)')])],
    },
    'mic9': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Équilibre d’une économie d’échange',
        'carte': 'Boîte d’Edgeworth, équilibre walrasien, courbe des contrats et second théorème du bien-être',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (second théorème)')])],
    },
    'mic10': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Norme, taxe ou permis',
        'carte': 'Réduire une pollution au moindre coût : norme uniforme, taxe, marché de permis et réduction efficace',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard (deux entreprises)'), ('2', 'Approfondie (trois entreprises, réduction efficace)')])],
    },
    'mic11': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Le marché des citrons',
        'carte': 'Sélection adverse à la Akerlof : prix d’équilibre, véhicules échangés et gains perdus',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (information partielle)')])],
    },
    'mic12': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Le signal d’éducation',
        'carte': 'Modèle de Spence : équilibres séparateurs, coût social du signal et critère intuitif',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (équilibre mélangeant et critère intuitif)')])],
    },
    'mic13': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Le taux marginal supérieur optimal',
        'carte': 'Formule de Saez : effet mécanique, effet de comportement et taux qui maximise la recette',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (paramètre de Pareto estimé, poids social)')])],
    },
    'mic14': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Jeux sous forme normale',
        'carte': 'Dominance, élimination itérée, équilibres de Nash en stratégies pures et mixtes, efficacité',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard (jeu 2 × 2)'), ('2', 'Approfondie (jeu 3 × 3 et élimination itérée)')])],
    },
    'mic15': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Jeu simultané et jeu séquentiel',
        'carte': 'Induction à rebours, équilibre parfait en sous-jeux, valeur de l’engagement et menaces non crédibles',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (forme normale du jeu séquentiel)')])],
    },
    'mic16': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Collusion dans un oligopole répété',
        'carte': 'Cartel, déviation et stratégie de déclenchement en concurrence de Cournot ou de Bertrand',
        'options': [('concurrence', 'Concurrence', [('auto', 'Aléatoire'), ('cournot', 'En quantités (Cournot)'), ('bertrand', 'En prix (Bertrand)')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (concentration et collusion)')])],
    },
    'mic17': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Monopole, perte sèche et impôt',
        'carte': 'Équilibre du monopole, indice de Lerner, perte sèche et répercussion d’un impôt unitaire',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard (demande linéaire)'), ('2', 'Approfondie (demande d’élasticité constante)')])],
    },
    'mic18': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Discrimination du troisième degré',
        'carte': 'Prix discriminatoires, prix unique, élasticités et surplus sur deux marchés séparés',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard (deux marchés servis)'), ('2', 'Approfondie (marché exclu par le prix unique)')])],
    },
    'mic19': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Cournot, Stackelberg et cartel',
        'carte': 'Duopole à coûts asymétriques : meilleures réponses, meneur et suiveur, cartel, surplus',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard (duopole)'), ('2', 'Approfondie (n entreprises, Lerner et Herfindahl)')])],
    },
    'mic20': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Hotelling et Salop',
        'carte': 'Différenciation spatiale : prix d’équilibre, choix des emplacements, entrée excessive',
        'options': [('modele', 'Modèle', [('auto', 'Aléatoire'), ('hotelling', 'Ville linéaire (Hotelling)'), ('salop', 'Ville circulaire (Salop)')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie')])],
    },
    'mic21': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Fusion horizontale et concentration',
        'carte': 'Indice de Herfindahl-Hirschman, seuils des lignes directrices, paradoxe des fusions et gains d’efficacité',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard (sans gain d’efficacité)'), ('2', 'Approfondie (gains d’efficacité et surplus)')])],
    },
    'mic22': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Technologie, demandes de facteurs et coût',
        'carte': 'Rendements d’échelle, maximisation du profit, demandes conditionnelles, coût de court et de long terme (d’après ENS Cachan)',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard (long terme)'), ('2', 'Approfondie (court terme et choix de capacité)')])],
    },
    'mic23': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Arbitrage travail-loisir',
        'carte': 'Revenu complet, offre de travail, décomposition de Hicks, impôt progressif et contrainte coudée (d’après ENS Cachan)',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (impôt progressif)')])],
    },
    'mic24': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Bien collectif : optimum, souscription et vote',
        'carte': 'Condition de Samuelson, passager clandestin, électeur médian et prix de Lindahl (d’après ENS Cachan)',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (parts de Lindahl)')])],
    },
    'mic25': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Impôt sur un bien ou impôt forfaitaire',
        'carte': 'Préférences quasi-linéaires, recette fiscale, charge excédentaire et taxe uniforme (d’après ENS Cachan)',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (taxe sur l’autre bien)')])],
    },
    'mic26': {
        'badge': 'MICROÉCONOMIE', 'titre': 'Oligopole, coûts fixes et subvention',
        'carte': 'Coûts quadratiques et fixes : concurrence, Cournot, perte sèche, subvention à la production et entrée libre (d’après ENS Cachan)',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (entrée libre et nombre optimal)')])],
    },
    'cro1': {
        'badge': 'CROISSANCE ET FINANCEMENT', 'titre': 'Décomposition de Kaya et budget carbone',
        'carte': 'Taux de croissance des émissions, effort de décarbonation exigé par un objectif, budget carbone et croissance compatible',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (budget carbone)')])],
    },
    'cro2': {
        'badge': 'CROISSANCE ET FINANCEMENT', 'titre': 'Immigration, salaires et surplus',
        'carte': 'Cobb-Douglas : baisse du salaire à capital donné, transfert vers le capital, surplus des natifs, ajustement de long terme',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (deux qualifications)')])],
    },
    'cro3': {
        'badge': 'CROISSANCE ET FINANCEMENT', 'titre': 'Équilibre d’un régime par répartition',
        'carte': 'Taux de cotisation d’équilibre, leviers face au vieillissement, rendement implicite de la répartition',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (effort partagé)')])],
    },
    'cro4': {
        'badge': 'CROISSANCE ET FINANCEMENT', 'titre': 'Rendement de l’éducation',
        'carte': 'Valeur actuelle nette et taux de rendement interne d’études supplémentaires, rendement privé après impôt et rendement social',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (impôt et rendement social)')])],
    },
    'cro5': {
        'badge': 'CROISSANCE ET FINANCEMENT', 'titre': 'Acheter ou louer : le coût d’usage',
        'carte': 'Coût d’usage du logement, prix d’équilibre et ratio prix sur loyer, sensibilité aux taux, incidence des aides',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (anticipations et aides)')])],
    },
    'cro6': {
        'badge': 'CROISSANCE ET FINANCEMENT', 'titre': 'Dynamique de la dette publique',
        'carte': 'Ratio de dette, solde primaire stabilisant, convergence ou divergence selon r − g, ajustement et limite de Domar',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (ajustement, Domar)')])],
    },
    'int7': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Lisser la consommation',
        'carte': 'Approche intertemporelle du solde courant : chocs temporaire et permanent',
        'options': [],
    },
    'int8': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'La surréaction du change',
        'carte': 'Modèle de Dornbusch : change, taux d’intérêt et demi-vie',
        'options': [],
    },
    'int9': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Multiplicateur et balance commerciale',
        'carte': 'Multiplicateur ouvert, dilemme des objectifs et règle de Tinbergen',
        'options': [('cas', 'Situation initiale', [('auto', 'Aléatoire'), ('surchauffe', 'Surchauffe et excédent'), ('sousemploi', 'Sous-emploi et déficit')])],
    },
    'int10': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Un choc asymétrique',
        'carte': 'Dépréciation réelle, inflations régionales et mécanismes d’ajustement',
        'options': [('cas', 'Ajustement', [('auto', 'Aléatoire'), ('sans', 'Sans baisse des prix'), ('avec', 'Baisse des prix nécessaire')])],
    },
    'int11': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le privilège exorbitant',
        'carte': 'Position extérieure, revenus d’investissement et effet de valorisation',
        'options': [],
    },
    'int12': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Un arrêt brutal',
        'carte': 'Prix des biens non échangeables, PIB et poids de la dette en devises',
        'options': [],
    },
    'int13': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le paradoxe de Todaro',
        'carte': 'Migrations, chômage urbain et politiques de l’emploi',
        'options': [],
    },
    'int14': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Évaluer par tirage au sort',
        'carte': 'Effet moyen, test, intervalle de confiance et validité externe',
        'options': [('issue', 'Résultat', [('auto', 'Aléatoire'), ('sig', 'Effet significatif'), ('nonsig', 'Effet non significatif')])],
    },
}

import gen_licence  # seize problèmes de niveau licence (23 décembre 2026)
GENERATEURS_SITE.update(gen_licence.SITE)

SOCLE_JS = r"""
/* ============================================================
   SOCLE COMMUN DES GÉNÉRATEURS DU SITE
   ============================================================ */
const COMMUN = {
    htmlLang: "fr", locale: "fr-FR",
    "k-seed": "Seed de reproductibilité", "k-gen": "Générer",
    "k-welcome": "Configurez les paramètres et cliquez sur Générer pour créer un nouvel exercice.",
    "k-seedbadge": "Seed active :", "k-tag-ex": "Énoncé", "k-tag-sol": "Corrigé", "k-work": "Travail à faire",
    showSol: "Afficher le corrigé", hideSol: "Masquer le corrigé",
    thousands: "\\,", decimal: "{,}"
};
const I18N = { fr: Object.assign({}, COMMUN, META), en: Object.assign({}, COMMUN, META, { htmlLang: "en" }) };
let LANG = 'fr';
function detectLang() {
    try { const q = new URLSearchParams(window.location.search).get('lang'); if (q && I18N[q.toLowerCase()]) return q.toLowerCase(); } catch (e) {}
    const h = (window.location.hash || '').replace('#', '').toLowerCase();
    return I18N[h] ? h : 'fr';
}
function applyLang() {
    const D = I18N[LANG];
    document.documentElement.lang = D.htmlLang;
    document.title = D.title;
    document.querySelectorAll('[data-k]').forEach(function (el) { const k = el.getAttribute('data-k'); if (D[k] !== undefined) el.innerHTML = D[k]; });
    const btn = document.getElementById('toggle-btn');
    if (btn) btn.innerText = document.getElementById('sol-card').classList.contains('visible') ? D.hideSol : D.showSol;
    document.getElementById('flag-fr').classList.toggle('active', LANG === 'fr');
    document.getElementById('flag-en').classList.toggle('active', LANG === 'en');
}
function setLang(lang) {
    if (!I18N[lang] || lang === LANG) return;
    LANG = lang;
    try { const u = new URL(window.location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u.toString()); } catch (e) {}
    applyLang();
    if (document.getElementById('ex-area').style.display !== 'none') {
        const vis = document.getElementById('sol-card').classList.contains('visible');
        generateExercise(false);
        if (vis) toggleSol();
    }
}
/* --- générateur pseudo-aléatoire (Mulberry32) --- */
let currentSeed = 0;
function seedPRNG(seed) {
    return function () {
        let t = seed += 0x6D2B79F5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
let random = Math.random;
function randInt(a, b) { return Math.floor(random() * (b - a + 1)) + a; }
const rnd = (a, b) => a + random() * (b - a);
const pick = arr => arr[Math.floor(random() * arr.length)];
const arr = (x, d) => { const p = Math.pow(10, d || 0); return Math.round(x * p) / p + 0; };
/* nombres : texM/texN dans les formules (virgule décimale), num/numN dans le texte */
function texM(x, d) {
    if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
    const s = x < 0 ? "-" : "", parts = Math.abs(x).toFixed(d).split('.');
    const ent = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, I18N[LANG].thousands);
    return s + ent + (d > 0 ? I18N[LANG].decimal + parts[1] : "");
}
function decs(x, dmax) { dmax = dmax === undefined ? 2 : dmax; for (let d = 0; d < dmax; d++) if (Math.abs(arr(x, d) - x) < 1e-9) return d; return dmax; }
function texN(x, dmax) { return texM(arr(x, dmax === undefined ? 2 : dmax), decs(arr(x, dmax === undefined ? 2 : dmax), dmax)); }
function num(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -(d || 0))) x = 0; return x.toLocaleString(I18N[LANG].locale, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
function numN(x, dmax) { const y = arr(x, dmax === undefined ? 2 : dmax); return num(y, decs(y, dmax)); }
function pc(x, dmax) { return numN(x, dmax) + '\u00a0%'; }
function sgn(x, dmax) { return (x > 0 ? '+' : (x < 0 ? '\u2212' : '')) + numN(Math.abs(x), dmax); }
function texS(x, dmax) { return (x > 0 ? '+' : (x < 0 ? '-' : '')) + texN(Math.abs(x), dmax); }
/* blocs de mise en forme */
function tab(entetes, lignes, legende) {
    let h = '<div class="exam-table-wrap"><table class="exam-table">';
    if (entetes) h += '<tr>' + entetes.map(e => '<th>' + e + '</th>').join('') + '</tr>';
    lignes.forEach(l => { h += '<tr>' + l.map((c, i) => i === 0 ? '<td class="txt-left">' + c + '</td>' : '<td class="amt">' + c + '</td>').join('') + '</tr>'; });
    h += '</table></div>';
    if (legende) h += '<p class="table-caption">' + legende + '</p>';
    return h;
}
function boite(titre, corps) { return '<div class="calc-box"><span class="sol-sub">' + titre + '</span>' + corps + '</div>'; }
function formule(t) { return '<div class="math-formula">\\[' + t + '\\]</div>'; }
function methode(corps) { return '<div class="method-box">' + corps + '</div>'; }
function plusLoin(corps) { return '<div class="persp-box"><span class="sol-sub">Pour aller plus loin</span>' + corps + '</div>'; }
function sousq(items) { return '<ul class="sub-list">' + items.map(t => '<li>' + t + '</li>').join('') + '</ul>'; }  // lettres a, b, c entourées par la feuille de style

function generateExercise(forceNew = false) {
    if (forceNew) document.getElementById('seed-input').value = "";
    const sv = document.getElementById('seed-input').value;
    currentSeed = sv ? parseInt(sv) : Math.floor(Math.random() * 99999999);
    document.getElementById('seed-disp').innerText = currentSeed;
    document.getElementById('seed-input').value = currentSeed;
    random = seedPRNG(currentSeed);
    const o = {};
    document.querySelectorAll('.opt-gen').forEach(function (s) { o[s.id.replace(/^opt-/, '')] = s.value; });
    const R = GEN.construire(o);
    const DIC = I18N[LANG];
    document.getElementById('welcome').style.display = 'none';
    document.getElementById('ex-area').style.display = 'block';
    document.getElementById('sol-card').classList.remove('visible');
    document.getElementById('toggle-btn').innerText = DIC.showSol;
    document.getElementById('toggle-btn').classList.remove('shown');
    document.getElementById('context-text').innerHTML = R.contexte || '';
    document.getElementById('enonce-table-container').innerHTML = R.tableau || '';
    const info = document.getElementById('additional-info');
    info.innerHTML = R.info || ''; info.style.display = R.info ? '' : 'none';
    document.getElementById('events-list').innerHTML = R.questions.map(q => '<li>' + q + '</li>').join('');
    document.getElementById('sol-content').innerHTML = R.corrige;
    if (window.MathJax && typeof MathJax.typesetPromise === 'function') MathJax.typesetPromise().catch(function (e) { console.error('MathJax :', e); });
}
function toggleSol() {
    const c = document.getElementById('sol-card'), b = document.getElementById('toggle-btn');
    const v = c.classList.toggle('visible');
    b.innerText = v ? I18N[LANG].hideSol : I18N[LANG].showSol;
    b.classList.toggle('shown', v);
}
"""


def _esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def fabriquer(code, m):
    gab = open(os.path.join(SRC, 'cycl6.html'), encoding='utf-8').read()
    titre_onglet = m['titre'] + ' · Prép’ENA'
    s = re.sub(r'<title>[^<]*</title>', '<title>' + _esc(titre_onglet) + '</title>', gab, count=1)
    s = s.replace('<div class="header-badge" data-k="k-badge">CROISSANCE ET CYCLES ÉCONOMIQUES</div>',
                  f'<div class="header-badge" data-k="k-badge">{_esc(m["badge"])}</div>', 1)
    s = s.replace('<h1 data-k="k-h1">Courbe de Lorenz et indice de Gini</h1>', f'<h1 data-k="k-h1">{_esc(m["titre"])}</h1>', 1)
    s = s.replace('<p class="subtitle" data-k="k-sub">© Thomas Hossen – Version du 7 mars 2026</p>',
                  f'<p class="subtitle" data-k="k-sub">© Thomas Hossen – {VERSION}</p>', 1)
    a = s.index('    <div class="ctrl-g">\n      <span class="ctrl-lbl" data-k="k-ineq">')
    b = s.index('    <button class="btn-gen"', a)
    opts = ''
    for oid, lab, vals in m['options']:
        opts += (f'    <div class="ctrl-g">\n      <span class="ctrl-lbl">{_esc(lab)}</span>\n'
                 f'      <select class="ctrl-sel opt-gen" id="opt-{oid}">\n'
                 + ''.join(f'        <option value="{v}">{_esc(t)}</option>\n' for v, t in vals)
                 + '      </select>\n    </div>\n')
    s = s[:a] + opts + s[b:]
    for k in ('k-cardtitle', 'k-cardtitle2'):
        s = s.replace(f'data-k="{k}">Mesure de la concentration des revenus</h2>', f'data-k="{k}">{_esc(m["carte"])}</h2>', 1)
    a = s.index('<script>\n/* ============================================================\n   DICTIONNAIRE BILINGUE')
    b = s.index('</script>', a) + len('</script>')
    meta = {'title': titre_onglet, 'k-badge': m['badge'], 'k-h1': m['titre'], 'k-sub': f'© Thomas Hossen – {VERSION}',
            'k-cardtitle': m['carte'], 'k-cardtitle2': m['carte']}
    gen = open(os.path.join(JS, code + '.js'), encoding='utf-8').read()
    script = ('<script>\nconst META = ' + json.dumps(meta, ensure_ascii=False) + ';\n' + SOCLE_JS + '\n' + gen
              + '\n/* Initialisation */\nLANG = detectLang();\napplyLang();\n</script>')
    s = s[:a] + script + s[b:]
    # un énoncé sans tableau ni information complémentaire ne laisse pas de cadre vide
    s = s.replace('<div class="context-block" id="additional-info" style="margin-top:1.5rem;',
                  '<div class="context-block" id="additional-info" style="display:none;margin-top:1.5rem;', 1)
    open(os.path.join(SRC, code + '.html'), 'w', encoding='utf-8').write(s)


def tout():
    for code, m in GENERATEURS_SITE.items():
        if os.path.exists(os.path.join(JS, code + '.js')):
            fabriquer(code, m)
    return [c for c in GENERATEURS_SITE if os.path.exists(os.path.join(JS, c + '.js'))]


if __name__ == '__main__':
    print(tout())

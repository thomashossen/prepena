# -*- coding: utf-8 -*-
"""Renvois internes au cours (demande de l'auteur, 22 décembre 2026, 16 h 18).

1. ALLUSIONS : les formules vagues (« la page consacrée à l'aléa moral », « au chapitre suivant ») reçoivent le numéro cliquable de la
   section visée. « @3.3.2.3|motif@ » désigne la partie de la page 3.3.2.3 où le motif est le plus fréquent, « @3.3.2.3#2@ » sa partie 2,
   « @3.3.2.3@ » la page.
2. NOTIONS : à la première phrase d'une page qui emploie une notion approfondie ailleurs, « (voir section 3.3.2.3.1 et la QRC associée) ».
Les numéros sont calculés à la construction : ils suivent toute réorganisation du plan."""
import re

ALLUSIONS = [
    ('1.3.1.1', 'maîtrisez le circuit économique (production, revenus, dépenses) car',
     'maîtrisez le circuit économique (production, revenus, dépenses), représenté par la figure~\\ref{circuitFIG}, car'),
    ('5.1.1.1', 'En effet, toute la richesse créée est redistribuée',
     'En effet, comme le montre le circuit économique représenté par la figure~\\ref{circuitFIG}, toute la richesse créée est redistribuée'),
    ('5.1.1.1', 'vers une désinflation compétitive pour le second mouvement',      # paragraphe qui porte déjà le renvoi à la figure
     'vers une désinflation compétitive pour le second mouvement (voir section~@5.1.4.3@)'),
    ('2.4.1.1', 'C’est précisément ce que quantifie la sous-section suivante via',
     'C’est précisément ce que quantifie la section @2.4.1.1#3@ via'),
    ('3.1.1.1', 'présentées dans la page suivante',
     'présentées dans la section @3.1.1.2@'),
    ('3.1.1.1', "étudié dans la sous-section consacrée à l'État régulateur",
     'étudié dans la section @3.3.3.2|impossibilité@'),
    ('3.1.1.2', 'présentée dans la page consacrée au risque',
     'présentée dans la section @3.1.1.3|aversion aux pertes|perspectives@ consacrée au risque'),
    ('3.1.2.2', "comme on l'a vu à la page précédente",
     "comme on l'a vu dans la section @3.1.2.1|transformation|croissante@"),
    ('3.1.2.2', 'présentée à la page suivante',
     'présentée dans la section @3.1.2.3|Engel@'),
    ('3.1.2.2', 'contrairement au bouclier tarifaire étudié dans la section suivante',
     'contrairement au bouclier tarifaire étudié dans la section @3.2.1.3|bouclier@'),
    ('3.1.2.2', "l'analyse du surplus du consommateur, étudiée à la section suivante",
     "l'analyse du surplus du consommateur, étudiée dans la section @3.2.1.2|surplus du consommateur@"),
    ('3.1.3.1', 'présenté au chapitre consacré à la croissance',
     'présenté dans la section @5.2.1.3|rendements? décroissants?@'),
    ('3.1.3.1', 'présentée dans la dernière page de cette sous-section',
     'présentée dans la section @3.1.3.3|superstars?@'),
    ('3.1.3.1', "situation étudiée dans la section consacrée à l'intervention publique",
     'situation étudiée dans la section @3.3.3.1|sous-additi@'),
    ('3.1.3.2', 'que le chapitre consacré à la croissance examine dans sa sous-section sur le marché du travail',
     "qu'examine la section @5.3.3.1|allègements|exonérations@"),
    ('3.1.3.2', "étudié dans la page consacrée aux marchés de l'électricité",
     "étudié dans la section @3.2.3.1|ordre de mérite@ consacrée aux marchés de l'électricité"),
    ('3.1.3.3', "Le chapitre consacré à l'entreprise décrit",
     'La section @2.1.3.3@ décrit'),
    ('3.1.3.3', "Le chapitre consacré à l'économie internationale reviendra sur ce mécanisme",
     'La section @6.1.3.2|Melitz@ revient sur ce mécanisme'),
    ('3.1.3.3', 'que le chapitre consacré aux outils mathématiques énonce',
     'que la section @1.4.3.6@ énonce'),
    ('3.1.3.3', 'les modèles de croissance schumpétériens présentés au chapitre consacré à la croissance',
     'les modèles de croissance schumpétériens présentés dans la section @5.4.1.1|Aghion|schumpét@'),
    ('3.2.1.1', "sont détaillées dans la sous-section consacrée à l'équilibre général",
     'sont détaillées dans la section @3.2.2.3|atomicité|homogénéité@'),
    ('3.2.1.2', "comme on l'a vu dans la page consacrée aux coûts et à l'offre",
     "comme on l'a vu dans la section @3.1.3.2|maximis@"),
    ('3.2.1.2', 'présentée dans la page consacrée à la fiscalité optimale',
     'présentée dans la section @3.3.3.3|Ramsey@'),
    ('3.2.1.2', "et pourquoi la fiscalité optimale, étudiée dans la sous-section consacrée à l'État régulateur, taxe",
     'et pourquoi la fiscalité optimale taxe'),
    ('3.2.1.3', 'comme on le verra dans la section consacrée à la concurrence imparfaite',
     'comme on le verra dans la section @3.4.2.1|monopoleur@'),
    ('3.2.1.3', 'sont étudiés dans la sous-section du chapitre consacré à la croissance qui traite du marché du travail',
     'sont étudiés dans la section @5.3.3.1|salaire minimum@'),
    ('3.2.2.1', 'étudié dans la page suivante',
     'étudié dans la section @3.2.2.2|premier théorème@'),
    ('3.2.2.2', "sont étudiées dans la page consacrée aux défaillances de l'État",
     "sont étudiées dans la section @3.3.3.2|impossibilité@ consacrée aux défaillances de l'État"),
    ('3.2.2.2', 'chacune des défaillances du marché étudiées dans la section suivante viole',
     'chacune des défaillances du marché étudiées dans la section @3.3@ viole'),
    ('3.2.2.2', 'elle est présentée dans la page consacrée à la fiscalité optimale',
     'elle est présentée dans la section @3.3.3.3|Ramsey@ consacrée à la fiscalité optimale'),
    ('3.2.3.1', 'le bouclier tarifaire étudié dans la page consacrée aux prix administrés',
     'le bouclier tarifaire étudié dans la section @3.2.1.3|bouclier@ consacrée aux prix administrés'),
    ('3.2.3.2', 'étudiés au chapitre consacré à la finance',
     'étudiés dans la section @4.3.2.1|contrats? à terme|futures@'),
    ('3.2.3.3', 'et dans la section consacrée à la politique de la concurrence',
     'et dans la section @3.4.3.3|marchés numériques@'),
    ('3.3.1.2', "dont les propriétés sont étudiées dans la page consacrée aux défaillances de l'État",
     "dont les propriétés sont étudiées dans la section @3.3.3.2|vote@ consacrée aux défaillances de l'État"),
    ('3.3.1.2', 'présenté dans la page suivante',
     'présenté dans la section @3.3.1.3|frontières@'),
    ('3.3.1.3', 'toutes les difficultés étudiées dans les pages précédentes',
     'toutes les difficultés étudiées dans les sections @3.3.1.1@ et @3.3.1.2@'),
    ('3.3.2.1', 'est présenté à la page suivante',
     'est présenté dans la section @3.3.2.2|Akerlof@'),
    ('3.3.2.2', 'présenté à la page précédente',
     'présenté dans la section @3.3.2.1|Rothschild@'),
    ('3.3.2.2', 'étudiée dans la section consacrée au monopole',
     'étudiée dans la section @3.4.2.1|deuxième degré|second degré@'),
    ('3.3.2.2', 'illustration de la loi de Goodhart présentée à la page suivante',
     'illustration de la loi de Goodhart présentée dans la section @3.3.2.3|Goodhart@'),
    ('3.3.2.3', 'Présenté en assurance à la première page de cette sous-section',
     'Présenté en assurance dans la section @3.3.2.1@'),
    ('3.3.2.3', "comme le présente le chapitre consacré à l'entreprise",
     'comme le présente la section @2.1.1.1|agence@'),
    ('3.3.2.3', "comme l'expose le chapitre consacré à la monnaie et à la finance",
     "comme l'expose la section @4.1.2.3|résolution|bail-in@"),
    ('3.3.2.3', 'sont mesurés dans la page consacrée au modèle de santé',
     "sont mesurés dans la section @5.4.2.4|tarification à l'activité@ consacrée au modèle de santé"),
    ('3.3.2.3', 'à la page consacrée au monopole naturel',
     'dans la section @3.3.3.1|plafond de prix|cliquet@ consacrée au monopole naturel'),
    ('3.3.3.1', "présentée dans la page consacrée à l'aléa moral",
     "présentée dans la section @3.3.2.3|incitation@ consacrée à l'aléa moral"),
    ('3.3.3.3', 'présentée dans la section consacrée au marché',
     'présentée dans la section @3.2.1.2|incidence|taxe@'),
    ('3.4.1.1', 'étudiée dans la section précédente',
     'étudiée dans la section @3.3.1.2|contribution volontaire|passager clandestin@'),
    ('3.4.1.2', 'La résolution du paradoxe, présentée à la page suivante',
     'La résolution du paradoxe, présentée dans la section @3.4.1.3|réputation@'),
    ('3.4.1.2', 'dont les principes sont présentés dans la sous-section suivante',
     'dont les principes sont présentés dans la section @3.4.3.2|verticales?|concentrations?@'),
    ('3.4.1.2', 'présentés à la page suivante, montrent',
     'présentés dans la section @3.4.1.3|réputation@, montrent'),
    ('3.4.1.2', 'Les modèles de réputation de la page suivante formalisent',
     'Les modèles de réputation de la section @3.4.1.3|réputation@ formalisent'),
    ('3.4.2.1', 'situation de monopole naturel étudiée dans la section précédente',
     'situation de monopole naturel étudiée dans la section @3.3.3.1|sous-additi@'),
    ('3.4.2.1', "on retrouve la règle présentée au chapitre consacré à l'entreprise",
     'on retrouve la règle présentée dans la section @2.1.2.1|recette marginale|coût marginal@'),
    ('3.4.2.1', 'présenté dans la page consacrée aux institutions de la concurrence',
     'présenté dans la section @3.4.3.1|Herfindahl@ consacrée aux institutions de la concurrence'),
    ('3.4.2.1', 'et présenté au chapitre 6',
     'et présenté dans la section @6.1.1.2|proximité@'),
    ('3.4.2.1', "étudié dans la section consacrée à l'information imparfaite",
     'étudié dans la section @3.3.2.2|filtrage@ consacrée à la sélection adverse'),
    ('3.4.2.3', 'les modèles de commerce international de Krugman présentés au chapitre 6',
     'les modèles de commerce international de Krugman présentés dans la section @6.1.3.1|Krugman@'),
    ('3.4.3.1', 'comme le montre la page suivante',
     'comme le montre la section @3.4.3.2|fusion@'),
    ('3.4.3.3', 'présenté dans la page consacrée aux plateformes numériques',
     'présenté dans la section @3.2.3.3|marchés numériques@ consacrée aux plateformes numériques'),
    ('3.4.3.3', 'présentée au chapitre 5',
     'présentée dans la section @5.4.1.1|U inversé@'),
    ('5.1.1.3', 'étudiés dans la section suivante',
     'étudiés dans la section @5.2.1.3@'),
    ('5.1.1.3', 'dont la sous-partie consacrée au ralentissement contemporain de la productivité montrera',
     'dont la section @5.2.1.1|ralentissement@ montrera'),
    ('5.1.2.2', "comme l'indique la page consacrée à l'inflation",
     "comme l'indique la section @5.1.4.3|désinflation@ consacrée à l'inflation"),
    ('5.1.2.2', 'sont étudiés dans la page consacrée au marché du travail',
     'sont étudiés dans la section @5.3.3.1|salaire minimum@'),
    ('5.1.2.3', 'dont la première section sur le marché du travail a montré',
     'dont la section @5.3.3.2|temps partiel@ a montré'),
    ('5.1.2.3', 'dont la sous-partie sur le sous-emploi a montré',
     'dont la section @5.3.3.2|sous-emploi@ a montré'),
    ('5.1.3.1', 'présenté à la page suivante',
     'présenté dans la section @5.1.3.2@'),
    ('5.1.3.2', 'comme le montre la page consacrée à la fragmentation internationale de la production',
     'comme le montre la section @6.1.1.2|valeur ajoutée@ consacrée aux chaînes de valeur mondiales'),
    ('5.1.3.3', "que relie l'identité présentée à la première page de cette sous-section",
     "que relie l'identité présentée dans la section @5.1.3.1|capacité de financement@"),
    ('5.1.3.3', 'présentés à la page consacrée au tableau des entrées-sorties',
     'présentés dans la section @5.1.3.2|empreinte@ consacrée au tableau des entrées-sorties'),
    ('5.1.4.1', 'que présente la page consacrée aux retraites',
     'que présente la section @5.4.2.2|suspen@ consacrée aux retraites'),
    ('5.1.4.1', "traitée à la page consacrée à la mobilisation de l'épargne",
     "traitée dans la section @5.4.3.2|épargne@ consacrée à la mobilisation de l'épargne"),
    ('5.1.4.2', 'présenté à la page consacrée aux cycles',
     'présenté dans la section @5.2.2.2|Samuelson|oscillat@ consacrée aux cycles'),
    ('5.1.4.2', "mécanisme présenté au chapitre sur le financement de l'économie",
     'mécanisme présenté dans la section @5.2.3.1|accélérateur financier|garanties|collatéral@'),
    ('5.1.4.3', 'dont le chapitre consacré à la monnaie analyse les mécanismes',
     'dont la section @5.2.3.1|déflation@ analyse les mécanismes'),
    ('5.1.4.3', 'comme le montre la page consacrée au modèle AS/AD',
     'comme le montre la section @5.3.2.3|Phillips@ consacrée au modèle AS/AD'),
    ('5.1.4.3', 'que résume la théorie quantitative présentée au chapitre consacré à la monnaie',
     'que résume la théorie quantitative présentée dans la section @1.2.1.1|quantitative@'),
    ('5.1.4.3', 'présenté au chapitre consacré à la monnaie',
     'présenté dans la section @4.1.1.2|Baumol@'),
    ('5.1.4.3', 'dont la page consacrée aux grands chocs et à la politique économique de la France retrace',
     'dont la section @5.2.2.3|1983|franc fort@ consacrée aux grands chocs retrace'),
    ('5.1.4.3', "qu'analyse le chapitre consacré à la monnaie",
     "qu'analyse la section @5.2.3.1|déflation@"),
    ('5.2.2.2', 'étudiées dans le chapitre monétaire',
     'étudiées dans la section @4.1.2.3|macroprudentiel|contracyclique@'),
    ('5.2.2.3', 'Les théories des fluctuations présentées dans les pages précédentes',
     'Les théories des fluctuations présentées dans les sections @5.2.2.1@ et @5.2.2.2@'),
    ('5.2.2.3', 'présenté à la page consacrée à la planification',
     'présenté dans la section @3.2.2.3|Commissariat|Monnet|planification@'),
    ('5.2.2.3', 'comme le montre la page consacrée à la politique des revenus',
     'comme le montre la section @5.1.2.2|politique des revenus|partage de la valeur ajoutée@'),
    ('5.2.2.3', "présentée à la page consacrée à l'inflation",
     "présentée dans la section @5.1.4.3|désinflation@ consacrée à l'inflation"),
    ('5.2.2.3', 'et présentée à la page consacrée aux prix administrés',
     'et présentée dans la section @3.2.1.3|1986|libération des prix@'),
    ('5.2.2.3', 'comme le montre la page consacrée aux institutions du marché du travail',
     'comme le montre la section @5.3.3.3|35 heures|réduction du temps@'),
    ('5.2.2.3', 'comme le détaille la page consacrée aux crises',
     'comme le détaille la section @5.2.3.1|relance@ consacrée aux crises'),
    ('5.2.2.3', 'présenté à la page consacrée aux prix administrés',
     'présenté dans la section @3.2.1.3|bouclier@ consacrée aux prix administrés'),
    ('5.2.2.3', 'et la sous-section consacrée aux finances publiques en analyse le pilotage',
     'et la section @5.3.1.3@ en analyse le pilotage'),
    ('5.3.2.2', 'Nous avons vu au chapitre précédent',
     'Nous avons vu dans la section @4.1.2.1@'),
    ('5.3.2.2', "(voir chapitre sur l'économie internationale)",
     '(voir section @6.3.3.2|Mundell@)'),
    ('5.3.2.3', "elle a déjà été obtenue au paragraphe consacré à l'équilibre IS/LM",
     'elle a déjà été obtenue dans la section @5.3.2.1|IS/LM|IS-LM@'),
    ('5.3.3.1', "Comme on l'a déjà détaillé au chapitre 2",
     "Comme on l'a déjà détaillé dans la section @2.1.2.1#2@"),
    ('5.3.3.2', "l'objet de la sous-partie suivante",
     "l'objet de la section @5.3.3.3@"),
    ('5.4.1.1', 'thèse dont le chapitre consacré à la monnaie et à la finance a montré la portée',
     'thèse dont la section @4.1.1.3|création monétaire@ a montré la portée'),
    ('5.4.1.2', 'étudié à la page précédente',
     'étudié dans la section @5.4.1.1|Hulten@'),
    ('5.4.1.2', 'dont le chapitre 3 étudie les propriétés',
     'dont la section @3.3.1.3|quotas|taxe@ étudie les propriétés'),
    ('5.4.1.2', 'dont la sécurité économique européenne, étudiée à la page suivante',
     'dont la sécurité économique européenne, étudiée dans la section @5.4.1.3|sécurité économique|matières premières critiques@'),
    ('5.4.1.2', "Le mécanisme européen d'ajustement carbone aux frontières, étudié à la page suivante",
     "Le mécanisme européen d'ajustement carbone aux frontières, étudié dans la section @5.4.1.3|ajustement carbone@"),
    ('5.4.1.3', 'les autres besoins chiffrés dans la dernière sous-section de ce chapitre',
     'les autres besoins chiffrés dans la section @5.4.3.1@'),
    ('5.4.1.3', 'La quatrième sous-section revient',
     'La section @5.4.3.2@ revient'),
    ('5.4.2.2', 'examinée dans la dernière sous-section de ce chapitre',
     'examinée dans la section @5.4.3.2@'),
    ('5.4.2.3', 'la page suivante applique ces concepts',
     'la section @5.4.2.4@ applique ces concepts'),
    ('5.4.2.3', 'sont étudiées en général au chapitre 3',
     'sont étudiées en général dans les sections @3.3.2.2@ et @3.3.2.3@'),
    ('5.4.2.4', 'La page précédente a présenté',
     'La section @5.4.2.3@ a présenté'),
    ('5.4.2.4', "comme la sous-partie consacrée au logement l'a montré",
     'comme le montre la section @5.4.4.2|patrimoine|seniors|propriétaires@'),
    ('5.4.3.1', 'combinaison dont les pages suivantes examinent les termes',
     'combinaison dont les sections @5.4.3.2@ et @5.4.3.3@ examinent les termes'),
    ('5.4.3.1', 'que la page suivante étudie en détail',
     'que la section @5.4.3.2@ étudie en détail'),
    ('5.4.3.1', 'présenté dans le paragraphe sur la croissance endogène',
     'présenté dans la section @5.4.1.1|endogène@'),
    ('5.4.3.2', "dont la page consacrée à l'innovation a montré",
     'dont la section @5.4.1.1|capital-risque@ a montré'),
    ('5.4.3.2', "présentée dans la page consacrée à l'innovation",
     'présentée dans la section @5.4.1.1|Tibi@'),
    ('5.4.3.2', 'dont la page consacrée aux retraites a montré les vertus',
     'dont la section @5.4.2.2|répartition@ a montré les vertus'),
    ('5.4.3.2', 'décrit dans la page précédente',
     'décrit dans la section @5.4.3.1#2@'),
    ('5.4.3.3', 'discutée à la page consacrée aux effets ambivalents de la dette publique',
     'discutée dans la section @5.2.3.2|Blanchard@'),
    ('5.4.3.3', 'présentées à la page consacrée aux effets ambivalents de la dette publique',
     'présentées dans la section @5.2.3.2|Reinhart@'),
    ('5.4.3.3', "présentée à la page consacrée au mur d'investissement",
     "présentée dans la section @5.4.3.1|frein à l'endettement|allemande?@"),
    ('5.4.3.3', "l'ampleur des besoins chiffrés dans la page précédente",
     "l'ampleur des besoins chiffrés dans la section @5.4.3.1@"),
    ('5.4.4.2', "ainsi que l'a montré le chapitre consacré à la monnaie et à la finance",
     "ainsi que l'a montré la section @4.2.1.2|collatéral|immobilier@"),
    ('5.4.4.2', 'présentée à la page consacrée à la sélection adverse et au signal',
     'présentée dans la section @3.3.2.2|diagnostic|énergétique@ consacrée à la sélection adverse'),
    ('5.4.4.3', 'dont la sous-partie consacrée aux finances locales a exposé les contraintes',
     'dont la section @5.3.4.2|investissement public local|autonomie|collectivités@ a exposé les contraintes'),
    ('5.4.4.3', 'exposée dans les sous-parties précédentes',
     'exposée dans la section @6.1.2.1|spécialis@'),
    ('5.4.4.3', 'dont la sous-partie sur la fiscalité locale a montré',
     "dont la section @5.3.4.2|taxe d'habitation@ a montré"),
    ('6.1.1.1', 'étudié à la fin de cette sous-section',
     'étudié dans la section @6.1.1.3@'),
    ('6.1.1.2', 'présenté dans la page suivante',
     'présenté dans la section @6.1.1.3|slowbalisation@'),
    ('6.1.1.3', 'présentée dans la page précédente',
     'présentée dans la section @6.1.1.2|régional@'),
    ('6.1.2.1', 'comme le montre la page consacrée à la balance des paiements',
     'comme le montre la section @6.3.1.1|épargne@ consacrée à la balance des paiements'),
    ('6.1.3.1', 'présenté au chapitre 3',
     'présenté dans la section @3.4.2.3|Dixit@'),
    ('6.1.3.3', 'Le chapitre 5 prolonge ces analyses',
     'La section @5.3.4.1@ prolonge ces analyses'),
    ('6.2.1.1', 'Ces instruments sont étudiés à la page suivante',
     'Ces instruments sont étudiés dans la section @6.2.1.2|antidumping|sauvegarde@'),
    ('6.2.1.2', 'et présenté au chapitre 3',
     'et présenté dans la section @3.3.1.3|frontières@'),
    ('6.2.1.2', "comme l'autolimitation japonaise étudiée à la page précédente",
     "comme l'autolimitation japonaise étudiée dans la section @6.2.1.1|autolimitation|japonais@"),
    ('6.2.1.3', 'que le système multilatéral, étudié dans la sous-section suivante',
     'que le système multilatéral, étudié dans la section @6.2.2.1@'),
    ('6.2.2.1', 'étudiée à la page suivante',
     "étudiée dans la section @6.2.2.2|termes de l'échange|accords@"),
    ('6.2.2.2', "L'aversion aux pertes, étudiée au chapitre 3",
     "L'aversion aux pertes, étudiée dans la section @3.1.1.3|aversion aux pertes|perspectives@"),
    ('6.2.2.2', "présenté à la page sur le modèle d'Heckscher",
     "présenté dans la section @6.1.2.3|ajustement à la mondialisation|Fonds européen@ sur le modèle d'Heckscher"),
    ('6.2.3.2', "dont la signature a été présentée à la page sur la politique commerciale de l'Union",
     "dont la signature a été présentée dans la section @6.2.2.3|Mercosur@ sur la politique commerciale de l'Union"),
    ('6.3.1.1', 'de la dynamique de la dette publique étudiée au chapitre~5',
     'de la dynamique de la dette publique étudiée dans la section @5.2.3.2|solde primaire|dynamique@'),
    ('6.3.1.1', 'étudié dans la section consacrée aux crises',
     'étudié dans la section @6.4.1.2|péché originel@ consacrée aux crises'),
    ('6.3.2.1', 'étudié au chapitre~5',
     'étudié dans la section @4.1.2.1|Barro@'),
    ('6.3.2.1', 'étudiées dans la section suivante',
     'étudiées dans la section @6.4.1.1@'),
    ('6.3.2.1', 'le mécanisme des crises auto-réalisatrices étudié dans la section suivante',
     'le mécanisme des crises auto-réalisatrices étudié dans la section @6.4.1.1|auto-réalisatrice|autoréalisatrice@'),
    ('6.3.2.1', 'présentée dans la sous-section suivante',
     'présentée dans la section @6.3.3.3|zones? monétaires? optimales?@'),
    ('6.3.2.2', 'démontré dans la sous-section suivante',
     'démontré dans la section @6.3.3.2|triangle@'),
    ('6.4.1.2', 'étudiée dans la partie consacrée au prêteur en dernier ressort international',
     'étudiée dans la section @6.4.1.3|swap@'),
    ('6.4.2.1', 'étudié au chapitre~5',
     'étudié dans la section @5.2.1.3@'),
    ('6.4.2.2', 'présenté plus haut dans la section consacrée aux politiques commerciales',
     'présenté dans la section @6.2.1.2|naissante@'),
    ('6.4.2.3', 'étudié dans la dernière sous-section',
     'étudié dans la section @6.4.3.3|hollandais|malédiction|syndrome@'),
    ('6.4.2.3', 'étudié au chapitre~5 dans le cadre des théories de la croissance',
     'étudié dans la section @5.4.4.1|capital humain@ dans le cadre des théories de la croissance'),
    ('4.1.3.3', 'dont les effets sont étudiés dans la section consacrée au contrôle des prix',
     'dont les effets sont étudiés dans la section @3.2.1.3|plafonnement|prix plafonds?@'),
    ('6.2.1.2', 'objectif présenté dans la section consacrée aux chaînes de valeur',
     'objectif présenté dans la section @6.1.1.2|matières premières critiques|65@'),
]

# (motif, page où la notion est traitée, étiquette de sa QRC, nombre minimal d'occurrences dans la page qui renvoie)
NOTIONS = [
    ('théorème de Coase|\\\\cite\\{Coase1960\\}', '3.3.1.1', '', 1),
    ('externalités? (?:négatives?|positives?)|internaliser', '3.3.1.1', '', 2),
    ('biens communs|tragédie des communs|ressources? communes?', '3.3.1.2', 'oral-3-3-1-2-biens-communs', 1),
    ('biens? (?:publics?|collectifs?)(?! loca)', '3.3.1.2', '', 2),
    ('passagers? clandestins?', '3.3.1.2', '', 1),
    ('monopoles? naturels?', '3.3.3.1', 'oral-3-3-3-1-reguler-monopole-naturel', 1),
    ('capture (?:du|des) régulateurs?|théorie de la capture', '3.3.3.2', '', 1),
    ("recherche de rentes?|défaillances? de l'État|échecs? de l'État", '3.3.3.2', '', 1),
    ('aléa moral', '3.3.2.3', 'oral-3-3-2-3-crise-alea-moral', 1),
    ('sélection adverse|antisélection|anti-sélection', '3.3.2.2', '', 1),
    ('théorie du signal|(?:rôle|valeur) de signal', '3.3.2.2', '', 1),
    ("asymétries? d'information", '3.3.2.2', '', 1),
    ("théorie de l'agence|relations? d'agence|principal-agent", '2.1.1.1', '', 1),
    ('coûts? de transactions?', '2.1.1.1', '', 1),
    ('effets? de réseau|marchés? bifaces?', '3.2.3.3', '', 2),
    ("rendements d'échelle|économies d'échelle", '3.1.3.1', '', 2),
    ('marchés? contestables?', '3.4.1.2', '', 1),
    ('élasticités?-prix|élasticités? de la demande', '3.1.2.3', '', 1),
    ('pertes? sèches?|surplus du consommateur', '3.2.1.2', 'oral-3-2-1-2-surplus', 2),
    ("incidence (?:fiscale|de l'impôt)", '3.2.1.2', '', 1),
    ('encadrement des loyers|plafonnement des loyers|blocage des loyers', '3.2.1.3', 'oral-3-2-1-3-plafonnement-loyers', 1),
    ('prix plafonds?|plafonnement des prix|blocage des prix|contrôles? des prix', '3.2.1.3', '', 2),
    ('équilibre général', '3.2.2.1', '', 2),
    ('optimum de Pareto|théorèmes? du bien-être|optimalité au sens de Pareto', '3.2.2.2', '', 1),
    ('équilibres? de Nash|dilemme du prisonnier', '3.4.1.1', 'oral-3-4-1-1-theorie-des-jeux', 1),
    ('collusion', '3.4.1.3', '', 1),
    ('abus de position dominante|contrôle des concentrations|ententes? (?:entre|illicites?|anticoncurrentielles?)', '3.4.3.2', '', 2),
    ('discrimination (?:par les prix|tarifaire)', '3.4.2.1', '', 1),
    ('concurrence monopolistique', '3.4.2.3', '', 1),
    ('politiques? industrielles?', '3.4.3.3', '', 2),
    ('marchés numériques', '3.4.3.3', '', 1),
    ('théorie des perspectives|aversion aux pertes', '3.1.1.3', '', 1),
    ('économie comportementale|\\\\emph\\{nudges?\\}|biais cognitifs?|rationalité limitée', '3.1.1.2', '', 2),
    ('aversion (?:relative )?(?:au|pour le) risque', '3.1.1.3', '', 1),
    ("taux d'actualisation", '4.1.3.1', '', 2),
    ("taxe carbone|prix du carbone|marché (?:européen )?du carbone|quotas d'émission", '3.3.1.3', '', 2),
    ('ajustement carbone aux frontières', '5.4.1.3', '', 1),
    ('fiscalité optimale|impôt optimal|taxation optimale', '3.3.3.3', '', 1),
    ('impôt sur les sociétés', '3.3.3.3', 'oral-3-3-3-3-impot-societes', 2),
    ('paradis fiscaux|évasion fiscale|optimisation fiscale', '4.2.1.3', 'oral-3-3-3-3-paradis-fiscaux', 2),
    ("prix de l'électricité|marché de l'électricité", '3.2.3.1', '', 2),
    ('politique agricole commune', '3.2.3.2', '', 2),
    ('prix des matières premières|cours des matières premières', '3.2.3.2', 'oral-3-2-3-2-prix-matieres-premieres', 2),
    ('chocs? pétroliers?', '5.2.2.3', 'oral-5-2-2-3-crise-petroliere-1973', 2),
    ('indépendance (?:de la|des) banques? centrales?', '4.1.2.1', 'oral-4-1-2-1-independance-banques-centrales', 1),
    ('assouplissement quantitatif|quantitative easing|politiques? monétaires? non conventionnelles?|mesures non conventionnelles', '4.1.2.2', '', 1),
    ("taux (?:d'intérêt )?(?:nominaux )?négatifs", '4.1.2.2', 'int-neg-qrc', 1),
    ('prêteurs? (?:en|de) dernier ressort', '4.1.2.2', 'oral-4-1-2-3-preteur-dernier-ressort', 1),
    ('risque systémique', '4.1.2.3', 'oral-4-1-2-3-risque-systemique', 1),
    ('Bâle III|politiques? macroprudentielles?|réglementation prudentielle', '4.1.2.3', '', 1),
    ('création monétaire|multiplicateur (?:de crédit|monétaire)', '4.1.1.3', '', 2),
    ('théorie quantitative|équation quantitative', '1.2.1.1', 'oral-1-2-1-1-equation-quantitative', 1),
    ('préférence pour la liquidité|trappe à liquidité', '4.1.1.2', 'oral-4-1-1-2-detenir-monnaie', 1),
    ('règle de Taylor', '4.1.2.1', '', 1),
    ('valeur actuelle nette', '4.1.3.1', '', 1),
    ('coût moyen pondéré du capital|CMPC', '4.1.3.2', '', 1),
    ('MEDAF', '4.2.2.3', '', 1),
    ('efficience des marchés|marchés efficients', '4.2.2.2', 'oral-4-2-2-2-concours-de-beaute', 1),
    ('bulles? (?:spéculatives?|financières?|immobilières?)', '4.2.1.2', 'oral-4-2-1-2-bulles-speculatives', 1),
    ('crise des \\\\emph\\{subprimes?\\}|\\\\emph\\{subprimes?\\}', '4.2.1.2', 'depr-sub-qrc', 2),
    ('titrisation', '4.3.2.3', 'oral-4-3-2-3-titrisation', 2),
    ('obligations? vertes?|finance durable|investissement socialement responsable', '2.3.3.2', '', 2),
    ('taxe Tobin|taxe sur les transactions financières', '4.2.1.1', 'oral-4-2-1-3-taxe-transactions-financieres', 1),
    ('euro numérique|monnaies? numériques? de banques? centrales?', '4.4.2.1', 'cbdc-qrc', 1),
    ('cryptomonnaies?|crypto-?actifs?|bitcoin', '4.4.2.1', 'crypto-qrc', 2),
    ('Grande [Dd]épression|crise de 1929|krach de 1929', '5.2.3.1', 'depr-sub-qrc', 2),
    ('instabilité financière|moment Minsky|\\\\cite\\{Minsky1986\\}', '5.2.3.1', '', 1),
    ('PIB potentiel|production potentielle|écart de production|croissance potentielle', '5.2.2.1', 'oral-5-2-1-1-pib-potentiel', 1),
    ("multiplicateurs? (?:budgétaires?|keynésiens?|d'investissement|de dépenses?)", '5.3.2.1', 'oral-5-3-2-1-multiplicateur-investissement', 1),
    ('stabilisateurs automatiques', '5.3.2.2', 'oral-5-3-2-2-stabilisateurs-economiques', 1),
    ('équivalence (?:ricardienne|de Ricardo)|\\\\cite\\{Barro1974\\}', '5.2.3.2', '', 1),
    ('soutenabilité de la dette|endettement public|dette publique', '5.2.3.2', 'dettes-qrc', 3),
    ("effets? d'éviction", '5.3.2.2', '', 1),
    ('partage de la valeur ajoutée', '5.1.2.2', '', 2),
    ('courbe de Phillips|chômage naturel|NAIRU', '5.3.2.3', '', 1),
    ('modèle IS-LM|IS-LM', '5.3.2.1', '', 1),
    ('stagnation séculaire', '5.2.3.2', 'oral-5-2-3-1-stagnation-seculaire', 1),
    ('déflation', '5.1.4.3', 'oral-5-1-4-3-a-qui-profite-deflation', 2),
    ("pouvoir d'achat", '5.1.4.3', 'oral-5-1-4-3-pouvoir-achat', 4),
    ('inflation (?:importée|sous-jacente)|désinflation', '5.1.4.3', '', 1),
    ('productivité globale des facteurs|ralentissement de la productivité|gains de productivité', '5.2.1.1', 'prod-xxi', 3),
    ('destruction créatrice|croissance endogène', '5.4.1.1', '', 1),
    ('modèle de Solow|\\\\cite\\{Solow1956\\}', '5.2.1.3', '', 1),
    ('(?:indice|coefficient) de Gini', '5.1.2.1', '', 1),
    ('taux de pauvreté|seuil de pauvreté', '5.1.2.1', 'oral-5-1-2-1-lutte-pauvrete', 3),
    ("prime d'activité|non-recours|impôt négatif", '5.1.2.2', 'oral-5-1-2-2-impot-negatif', 1),
    ('droits de succession|impôt sur les successions|fiscalité des successions|concentration du patrimoine|héritages? reçus?', '5.1.2.2', 'oral-5-1-2-2-taxer-successions', 1),
    ('désindustrialisation|réindustrialisation|relocalisations?', '5.1.2.3', 'indus-qrc', 2),
    ('intelligence artificielle', '5.4.1.1', '', 3),
    ('brevets?', '5.4.1.1', 'oral-5-4-1-1-protection-innovations', 3),
    ('LOLF', '5.3.1.1', '', 2),
    ('règles budgétaires européennes|pacte de stabilité', '6.3.3.3', 'oral-6-3-2-3-regles-budgetaires-europeennes', 1),
    ('austérité|consolidation budgétaire', '5.3.1.3', 'oral-5-3-1-3-sortir-crise-austerite', 2),
    ('salaire minimum|SMIC', '5.3.3.1', 'smic-qrc', 3),
    ('allègements? de cotisations|allègements généraux', '5.3.3.1', 'oral-5-3-3-1-baisse-charges-bas-salaires', 1),
    ("salaires? d'efficience", '5.3.3.1', '', 1),
    ('travailleurs pauvres|pauvreté laborieuse', '5.3.3.1', 'oral-5-3-3-1-travailleurs-pauvres', 3),
    ("chômage structurel|courbe de Beveridge|modèle d'appariement", '5.3.3.2', 'oral-5-3-3-2-analyses-theoriques-chomage', 1),
    ('flexicurité|flexisécurité', '5.3.3.3', 'oral-5-3-3-3-flexicurite', 1),
    ('syndicalisation|syndicats', '5.3.3.3', 'oral-5-3-3-3-role-syndicats', 3),
    ("économies d'agglomération|métropolisation|externalités d'agglomération", '5.3.4.1', 'loc-qrc', 2),
    ('capital humain', '5.4.4.1', '', 2),
    ('systèmes? de retraites?|réforme des retraites|retraites par répartition|vieillissement', '5.4.2.2', '', 3),
    ('assurance maladie', '5.4.2.4', 'oral-5-4-2-3-privatiser-assurance-maladie', 3),
    ('transition énergétique|décarbonation', '5.4.1.2', '', 2),
    ('union des marchés de capitaux|épargne des ménages', '5.4.3.2', '', 2),
    ('pertes? de biodiversité|biodiversité', '5.1.1.2', 'oral-5-2-3-2-biodiversite', 2),
    ('générations futures', '5.2.3.2', 'oral-5-2-3-2-generations-futures', 1),
    ('immigration|immigrés', '5.4.2.1', '', 3),
    ("crise du logement|politique du logement|prix immobiliers|prix de l'immobilier", '5.4.4.2', '', 2),
    ('avantages? comparatifs?', '6.1.2.1', '', 1),
    ('Heckscher|dotations? (?:factorielles?|en facteurs)|Stolper', '6.1.2.3', '', 1),
    ('commerce intra-branche', '6.1.3.1', '', 1),
    ('(?:équation|modèle) de gravité', '6.1.3.3', '', 1),
    ('droits? de douane', '6.2.1.1', '', 3),
    ('industries? naissantes?|protectionnisme éducateur', '6.2.1.2', '', 1),
    ('Organisation mondiale du commerce|OMC', '6.2.2.1', '', 3),
    ('marché unique', '6.2.3.3', '', 3),
    ('unions? douanières?|détournement de (?:commerce|trafic)', '6.2.3.1', '', 1),
    ('chaînes? de valeur mondiales?|fragmentation (?:internationale )?de la production', '6.1.1.2', '', 1),
    ("investissements? directs? (?:à l')?étrangers?|IDE", '6.1.1.2', 'oral-6-1-1-2-ide-commerce', 3),
    ('balance des paiements|solde courant|déficits? courants?|excédents? courants?', '6.3.1.1', '', 2),
    ("parités? de(?:s)? pouvoirs? d'achat", '6.3.1.2', '', 1),
    ('dévaluations? (?:compétitives?|internes?)', '6.3.1.3', '', 1),
    ('compétitivité(?:-prix| hors-?prix)', '6.1.3.2', 'oral-6-1-3-2-economie-competitive', 2),
    ('Bretton Woods', '6.3.2.2', '', 1),
    ('étalon-or', '6.3.2.2', 'oral-6-3-3-2-role-or-smi', 1),
    ('privilège exorbitant|monnaies? de réserve|dédollarisation', '6.3.2.3', 'oral-6-3-3-3-dedollarisation', 1),
    ("triangle d'incompatibilité|trilemme", '6.3.3.2', '', 1),
    ('zones? monétaires? optimales?', '6.3.3.3', '', 1),
    ('contrôles? des (?:mouvements de )?capitaux', '6.3.3.2', 'oral-6-3-2-2-controle-capitaux', 1),
    ('crise asiatique|attaques? spéculatives?|crises? de change', '6.4.1.1', '', 1),
    ('défauts? souverains?|restructurations? de (?:la )?dettes?|crise des dettes souveraines|dette grecque|crise grecque', '6.4.1.2', 'oral-6-4-1-2-faillite-etat', 1),
    ('trappes? à pauvreté|pièges? à pauvreté|grande poussée', '6.4.2.2', '', 3),
    ('aide publique au développement', '6.4.3.2', '', 1),
    ('syndrome hollandais|malédiction des ressources|maladie hollandaise', '6.4.3.3', 'oral-6-4-2-2-ressources-naturelles', 1),
    ('institutions (?:inclusives|extractives)|qualité des institutions', '6.4.2.3', '', 1),
    ('démondialisation|fragmentation géoéconomique|fragmentation (?:du commerce|en blocs)', '6.1.1.3', '', 1),
    ('essais? (?:contrôlés? )?randomisés?|expérimentations? aléatoires?', '6.4.2.3', '', 1),
    ('responsabilité sociétale|RSE', '2.3.3.1', 'entr-cit-qrc', 3),
    ('effet de levier', '2.3.2.3', 'endet-qrc', 2),
    ('autofinancement', '2.3.2.2', 'autofin-qrc', 2),
    ('taylorisme|organisation scientifique du travail|fordisme', '2.1.2.2', 'taylor-qrc', 1),
    ('télétravail', '2.4.3.2', '', 3),
    ('écarts? de (?:rémunération|salaires?) entre (?:les )?femmes et (?:les )?hommes', '2.4.2.2', '', 1),
    ('ubérisation|travailleurs des plateformes', '2.1.1.2', 'oral-2-4-3-2-uberisation', 1),
    ('économie sociale et solidaire', '2.1.3.2', '', 2),
    ('entreprises publiques|nationalisations?|privatisations?', '2.1.3.2', 'pub-cap-qrc', 2),
    ("participation et (?:l')?intéressement|intéressement|partage de la valeur(?! ajoutée)", '2.4.2.2', 'oral-2-4-2-2-interessement', 2),
    ('35 heures|durée (?:légale )?du travail|réduction du temps de travail', '2.4.3.2', 'oral-2-4-3-2-duree-travail', 2),
    ('mobilité sociale|ascenseur social|reproduction sociale', '1.2.3.3', 'socio-ascenseur-qrc', 1),
    ('classes sociales|classes moyennes', '1.2.3.2', 'socio-fin-classes-qrc', 2),
    ('loi de Say|loi des débouchés', '1.1.2.3', 'loi-say-qrc', 1),
    ('révolution marginaliste|marginalistes?', '1.1.1.3', 'marg-rev-qrc', 1),
    ('monétarisme|monétaristes?', '1.2.1.1', '', 2),
    ('anticipations rationnelles|critique de Lucas|\\\\cite\\{Lucas1976\\}', '1.2.1.1', '', 1),
    ('école de la régulation|théorie de la régulation', '1.2.1.2', '', 1),
    ('institutionnalisme|institutionnalistes?', '1.1.2.2', '', 1),
    ('individualisme méthodologique', '1.2.3.1', 'ind-inst-qrc', 1),
]

# renvois écartés à la relecture : (page, page visée) ou (page, motif)
VETO = {
    ('1.1.1.2', '3.2.2.1'), ('1.2.2.3', '5.3.2.2'), ('2.1.1.1', '4.1.1.2'), ('2.1.2.2', '5.2.2.2'), ('2.4.3.2', '5.3.3.1'),
    ('3.2.1.3', '5.2.2.3'), ('3.3.1.1', '3.2.1.3'), ('4.1.1.2', '5.1.4.3'), ('4.1.2.3', '4.2.1.1'), ('4.2.1.2', '4.2.3.1'),
    ('4.2.1.3', '5.1.2.2'), ('4.3.3.1', '6.1.2.1'), ('4.4.2.2', '6.1.2.1'), ('5.3.3.1', '3.1.2.3'), ('5.3.3.1', '4.1.3.1'),
    ('5.3.4.2', '2.3.2.2'), ('5.4.2.4', '5.3.2.2'), ('6.4.3.3', '5.3.2.2'), ('5.4.4.3', '4.1.2.3'), ('5.2.2.2', '5.2.3.2'),
    # « coûts de transaction » au sens des marchés financiers, et non de la théorie de la firme
    *((p, '2.1.1.1') for p in ('2.3.2.2', '4.1.1.1', '4.1.1.2', '4.2.2.3', '4.3.1.2', '4.3.2.2', '4.4.3.3')),
}
SANS_RENVOI = ('1.3.', '1.4.')          # méthodologie et rappels mathématiques
MAX_PAGE, MAX_PARTIE = 4, 2
ENV_OK = {'focus', 'qrc', 'debat'}
COUPE = re.compile(r"[ ](?:qui|que|qu'|dont|où|est|sont|a|ont|ne|n'|se|s'|et|ou|puis|lorsqu|si|parce|car|par exemple|au contraire)\b|[ ]n'|[ ]qu'")
OUTIL = re.compile(r"[ '](?:qui|que|dont|où|est|sont|ainsi|donc|ensuite|puis|pas|plus|et|ou|en effet|cependant|toutefois|montre|estime|juge|soit|par exemple|en particulier|notamment|a|ont|de|d|à|par|pour|dans|sur|si)$")
CITE_FIN = re.compile(r'\\(?:cite\w*|up|ref)(?:\[[^\]]*\])*\{[^{}]*\}[)\s~]*$')


def _n(t):
    return re.sub(r'[\s~]', ' ', t.replace('’', "'"))


def _mot(motif):
    return r'(?<![\w-])(?:' + motif + r')(?![a-zà-ÿ])'


def _compte(motif, t):
    return len(re.findall(_mot(motif), _n(t)))


def _corps(parties):
    """Numéros et textes des parties, sans « Points à retenir »."""
    return [(k, t) for k, (ti, t) in enumerate(parties, 1) if not re.search(r'retenir', ti)]


class Plan:
    def __init__(self, pages, etiq):
        self.P = {p['id']: p for p in pages if not p.get('eco')}
        self.toutes = {p['id']: p for p in pages}
        self.etiq = etiq

    def label(self, pid, k=None):
        p = self.toutes.get(pid)
        if p is None:                    # sous-section ou section
            ch = pid.split('.')[0]
            lab = 'rv-' + pid
            self.etiq[lab] = (f'chapitre-{ch}/index.html', 'sec-' + pid.replace('.', '-'), pid)
            return lab
        lab = f'rv-{pid}' + (f'-{k}' if k else '')
        self.etiq[lab] = (p['url'], f'p{k}' if k else 'contenu', pid + (f'.{k}' if k else ''))
        return lab

    def partie(self, pid, motif, seuil=0):
        """Partie de la page où le motif est le plus fréquent (None si la notion est présente partout ou presque nulle part)."""
        c = [(len(re.findall(motif, _n(t), re.I)), -k) for k, t in _corps(self.P[pid]['parties'])]
        if not c or max(c)[0] == 0:
            return None
        # une partie qui ne concentre pas la notion : renvoi à la page entière
        if seuil and (max(c)[0] < 3 or max(c)[0] < seuil * sum(x[0] for x in c)):
            return None
        return -max(c)[1]

    def renvoi(self, spec):
        m = re.fullmatch(r'([\d.]+)(?:#(\d+)|\|(.*))?', spec)
        pid, k, motif = m.groups()
        if motif:
            k = self.partie(pid, motif)
        return '\\ref{' + self.label(pid, int(k) if k else None) + '}'


def _positions(t, motif):
    """Fins de la première proposition qui suit chaque occurrence du motif : (début de l'occurrence, point d'insertion)."""
    # masque : environnements interdits, formules, accolades, parenthèses, guillemets
    n = len(t)
    ok = bytearray(b'\1') * n
    pile, i, prof, par, guil, math = [], 0, 0, 0, 0, False
    while i < n:
        m = re.compile(r'\\(begin|end)\{([^}]*)\}').match(t, i)
        if m:
            if m.group(1) == 'begin':
                pile.append(m.group(2))
            elif pile:
                pile.pop()
            for j in range(i, m.end()):
                ok[j] = 0
            i = m.end()
            continue
        c = t[i]
        if t.startswith('\\[', i):
            pile.append('[')
        elif t.startswith('\\]', i) and pile and pile[-1] == '[':
            pile.pop()
        elif t.startswith('$$', i):
            if pile and pile[-1] == '$$':
                pile.pop()
            else:
                pile.append('$$')
            ok[i] = ok[i + 1] = 0
            i += 2
            continue
        elif c == '\\' and i + 1 < n and t[i + 1] in '$%&{}_#':
            ok[i] = ok[i + 1] = 1 if not (prof or par or guil or math) and all(e in ENV_OK for e in pile) else 0
            i += 2
            continue
        elif c == '$':
            math = not math
        elif c == '{':
            prof += 1
        elif c == '}':
            prof = max(0, prof - 1)
        elif c == '(':
            par += 1
        elif c == ')':
            par = max(0, par - 1)
        elif t.startswith('\\og', i):
            guil += 1
        elif t.startswith('\\fg', i):
            guil = max(0, guil - 1)
        elif c == '«':
            guil += 1
        elif c == '»':
            guil = max(0, guil - 1)
        if t.startswith('\n\n', i):
            prof = par = guil = 0
            math = False
        if prof or par or guil or math or c in '})' or any(e not in ENV_OK for e in pile):
            ok[i] = 0
        i += 1
    nt = t.replace('’', "'").replace('~', ' ').replace('\n', ' ')
    # une citation ou un mot en italique au milieu du motif garde sa place : le remplacement est lettre à lettre
    for m in re.finditer(_mot(motif), nt):
        if not ok[m.start()] and not t[m.start()] == '\\':
            continue
        j = m.end()
        fin = None
        while j < n and j - m.end() < 130:
            if t.startswith('\n\n', j):
                break
            if ok[j] and t[j] == ':':
                break
            if ok[j] and t[j] in ',;.' and (j + 1 == n or t[j + 1] in ' \n~'):
                av = t[:j]
                if CITE_FIN.search(av[-160:]) or av.rstrip()[-1:] in ')$-' or t[j:j + 3] == '...':
                    j += 1
                    continue
                fin = j
                break
            j += 1
        if fin is None:
            continue
        # le renvoi ne coupe pas une proposition : derrière une virgule, il doit suivre de près la notion
        entre = nt[m.end():fin]
        if t[fin] == ',' and (len(entre) > 40 or len(entre.split()) > 3 or COUPE.search(entre)):
            continue
        if OUTIL.search(nt[max(0, fin - 25):fin]):
            continue
        # paragraphe déjà doté d'un renvoi
        a, b = t.rfind('\n\n', 0, m.start()), t.find('\n\n', fin)
        if '\\ref{' in t[max(a, 0):b if b > 0 else n]:
            continue
        k = fin
        while t[k - 1] in ' \n~':
            k -= 1
        yield m.start(), k


def _sous(i):
    return i.rsplit('.', 1)[0]


def appliquer(pages, etiq, journal=None):
    plan = Plan(pages, etiq)
    journal = [] if journal is None else journal
    # QRC : étiquette → page
    ou = {}
    for pid, p in plan.P.items():
        for t in [p['intro']] + [x[1] for x in p['parties']]:
            for lab in re.findall(r'\\begin\{qrc\}\s*\\label\{([^}]*)\}', t):
                ou[lab] = pid
    comptes = {i: ' '.join(t for _, t in _corps(p['parties'])) for i, p in plan.P.items()}
    comptes = {i: _n(t) for i, t in comptes.items()}
    absents = []
    deja = {i: set() for i in plan.P}
    # 1. allusions
    for pid, a, n in ALLUSIONS:
        p = plan.P.get(pid)
        pat = re.compile(re.escape(_n(a)).replace(r'\ ', r'[\s~]+').replace(' ', r'[\s~]+').replace("'", "['’]"))
        neuf = re.sub(r'@([^@]+)@', lambda m: plan.renvoi(m.group(1)), n)
        nb = 0
        if p:
            nb_ = [0]

            def rep(m):
                nb_[0] += 1
                return neuf
            p['intro'] = pat.sub(rep, p['intro'])
            p['parties'] = [type(x)((x[0], pat.sub(rep, x[1]))) for x in p['parties']]
            nb = nb_[0]
        if not nb:
            absents.append((pid, a))
        else:
            deja[pid].update(re.findall(r'@(\d\.\d\.\d\.\d)', n))
            journal.append((pid, 'allusion', neuf))
    # 1 bis. numéros écrits en toutes lettres (« démontrée en 3.1.2.2 ») rendus cliquables
    for pid, p in plan.P.items():
        lie = lambda m: m.group(1) + ('\\ref{' + plan.label(m.group(2)) + '}' if m.group(2) in plan.P else m.group(2))
        for k, x in enumerate(p['parties']):
            p['parties'][k] = type(x)((x[0], re.sub(r'(\b(?:en|et)[ ~])([1-6]\.\d\.\d\.\d)(?![\d.]*\d)', lie, x[1])))
    # 2. notions
    for pid, p in plan.P.items():
        if pid.startswith(SANS_RENVOI):
            continue
        cand = []
        for r, (motif, cible, qrc, mini) in enumerate(NOTIONS):
            c = len(re.findall(_mot(motif), comptes[pid]))
            if c < mini or (pid, cible) in VETO or (pid, motif) in VETO:
                continue
            if cible == pid:
                # page de référence de la notion : renvoi vers l'autre page qui en parle le plus
                autres = sorted(((len(re.findall(_mot(motif), t)), i) for i, t in comptes.items()
                                 if _sous(i) != _sous(pid) and not i.startswith(SANS_RENVOI) and (pid, i) not in VETO), reverse=True)
                if autres and autres[0][0] >= max(5, 2 * mini):
                    cand.append((c / 4, r, motif, autres[0][1], '', True))
            elif _sous(cible) != _sous(pid):
                cand.append((c / mini, r, motif, cible, qrc, False))
        cand.sort(key=lambda x: (-x[0], x[1]))
        faits, par_partie = 0, {}
        for score, r, motif, cible, qrc, aussi in cand:
            if faits >= MAX_PAGE:
                break
            if cible in deja[pid]:
                continue
            for k, (ti, t) in enumerate(p['parties']):
                if re.search('retenir', ti) or par_partie.get(k, 0) >= MAX_PARTIE:
                    continue
                pos = next(_positions(t, motif), None)
                if not pos:
                    continue
                part = plan.partie(cible, motif, 0.6)
                lab = plan.label(cible, part)
                rv = f' (voir {"aussi " if aussi else ""}section~\\ref{{{lab}}}'
                if qrc and ou.get(qrc) == cible:
                    lq = 'rvq-' + qrc
                    etiq[lq] = (plan.P[cible]['url'], qrc, 'la QRC associée')
                    rv += f' et \\ref{{{lq}}}'
                rv += ')'
                t2 = t[:pos[1]] + rv + t[pos[1]:]
                p['parties'][k] = type(p['parties'][k])((ti, t2))
                par_partie[k] = par_partie.get(k, 0) + 1
                deja[pid].add(cible)
                faits += 1
                journal.append((pid, k + 1, re.sub(r'\s+', ' ', t[max(0, pos[0] - 60):pos[1]]) + rv, motif))
                break
    return journal, absents

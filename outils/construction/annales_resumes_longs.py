"""Résumés longs des documents protégés des dossiers d'annales (étape C2, décembre 2026).

Rédigés à partir du texte intégral des documents tels qu'ils figurent dans les énoncés des concours blancs ; le texte
original n'est pas reproduit (droits d'auteur). Chaque résumé vise au moins une page (350 à 450 mots) quand le document
est un texte ; un document réduit à un graphique ou à quelques lignes est décrit sans rien ajouter qui n'y figure pas.

RESUMES : liste de (motif cherché dans la référence du document, liste de paragraphes).
"""
import re

RESUMES = [
    # ------------------------------------------------------------------ DH 2027, CB1 : impôt et redistribution
    (r'coefficient de Gini|coefficient-de-gini', [
        "Le document est un graphique en nuage de points, repris d’une publication de l’OCDE et diffusé par Alternatives économiques, "
        "qui confronte pour une trentaine de pays deux grandeurs. En abscisse figure le coefficient de Gini, mesure synthétique des "
        "inégalités comprise entre 0 (égalité parfaite) et 1 (un seul individu détient tout le revenu) ; il s’étend ici d’environ 0,27 "
        "à près de 0,50. En ordonnée figure l’« effet redistributif des impôts », c’est-à-dire l’écart entre la répartition des revenus "
        "avant et après impôts : plus la valeur est élevée, plus l’impôt resserre la distribution.",
        "Le nuage dessine une relation croissante, résumée par une droite de tendance : les pays où la répartition est la plus inégale "
        "sont aussi, en moyenne, ceux où l’impôt redistribue le plus. Les États-Unis et Israël, dont le coefficient de Gini avoisine "
        "0,41, se situent en haut à droite avec un effet redistributif proche de 0,045 ; l’Italie, l’Irlande, l’Australie, le "
        "Royaume-Uni ou le Portugal sont dans la même zone haute. À l’inverse, plusieurs pays peu inégalitaires redistribuent pourtant "
        "beaucoup par l’impôt : la Slovénie, le Danemark, la Finlande ou la Norvège dépassent 0,035 avec un Gini inférieur à 0,30.",
        "La France occupe une position singulière : avec un coefficient de Gini d’environ 0,29, proche de la Belgique ou de "
        "l’Autriche, son effet redistributif par l’impôt n’est que d’environ 0,02, nettement sous la moyenne de l’OCDE (environ 0,03 "
        "pour un Gini proche de 0,33). Seuls quelques pays font moins : l’Islande, la Pologne, l’Espagne, le Japon, la Corée du Sud, "
        "le Chili (point isolé à droite, Gini proche de 0,50 et effet d’environ 0,01) et surtout la Chine, seule à présenter un effet "
        "légèrement négatif.",
        "Pour l’analyse, le graphique invite à distinguer deux instruments de la redistribution. Il ne retient que l’impôt : la faible "
        "position française ne signifie donc pas que la France redistribue peu, mais que sa redistribution passe surtout par les "
        "prestations sociales et par des prélèvements peu progressifs (TVA, CSG), comme le montrent les autres documents du dossier. "
        "Le document permet aussi de discuter le lien de causalité : une forte inégalité primaire peut appeler une fiscalité plus "
        "progressive, sans que l’impôt suffise à ramener ces pays au niveau des plus égalitaires.",
    ]),
    (r'Cadre inclusif pour la mise en œuvre du projet BEPS', [
        "Cette note d’information de l’OCDE, publiée en mars 2016, présente le projet de lutte contre l’érosion de la base "
        "d’imposition et le transfert de bénéfices (projet BEPS, pour <em>Base Erosion and Profit Shifting</em>) et le « cadre "
        "inclusif » destiné à le mettre en œuvre. Elle rappelle d’abord le contexte : sous l’impulsion du G20, la communauté "
        "internationale a renforcé la transparence et l’échange de renseignements fiscaux, au point que l’OCDE parle de la fin de l’ère "
        "du secret bancaire ; le Forum mondial sur la transparence, créé en 2009, réunit plus de 130 pays et juridictions et veille à "
        "l’application homogène de ces normes.",
        "La crise financière et la planification fiscale agressive des multinationales ont ensuite fait de la lutte contre le transfert "
        "de bénéfices une priorité. L’OCDE évalue, par des estimations qu’elle qualifie de prudentes, la perte de recettes entre 100 et "
        "240 milliards de dollars par an, et souligne que les pays en développement sont proportionnellement plus touchés que les pays "
        "développés. En septembre 2013, le G20 a donc approuvé un plan d’action élaboré avec l’OCDE, dont l’objectif est que les "
        "bénéfices soient imposés là où se déroulent les activités économiques et où la valeur est créée. En deux ans, un ensemble de "
        "mesures réparti en quinze actions a été négocié, avec la participation de plus de 60 pays et organisations fiscales.",
        "Ces mesures combinent plusieurs degrés d’engagement. Quatre « standards minimums » s’imposent à tous, parce que l’inaction d’un "
        "pays pénaliserait les autres : des clauses types contre l’usage abusif des conventions fiscales et le « chalandage fiscal » "
        "(passage par des sociétés relais installées dans les pays aux conventions les plus favorables) ; une déclaration pays par pays "
        "qui donne aux administrations une vue d’ensemble des bénéfices, des impôts et des activités de chaque groupe ; une revue par les "
        "pairs des régimes fiscaux dommageables, comme certaines <em>patent boxes</em>, avec échange obligatoire des rescrits ; enfin "
        "l’amélioration du règlement des différends par la procédure amiable. S’y ajoutent la révision de normes existantes (prix de "
        "transfert, conventions), des approches communes appelées à converger (dispositifs hybrides, déductibilité des intérêts) et des "
        "bonnes pratiques (déclaration obligatoire des montages, sociétés étrangères contrôlées).",
        "Entérinées par le G20 d’Antalya en novembre 2015, ces mesures entrent dans leur phase d’application. L’OCDE insiste sur "
        "l’égalité des règles du jeu entre pays, condition d’une lutte efficace contre l’évasion, et sur l’association des pays en "
        "développement, appuyés par les organisations internationales et régionales. Le document illustre ainsi la coordination "
        "fiscale internationale comme réponse à la concurrence fiscale et à la mobilité de la base imposable.",
    ]),
    (r'40 % des profits des multinationales', [
        "Dans cette tribune parue dans Le Monde en novembre 2017, l’économiste Gabriel Zucman présente les résultats de ses travaux sur "
        "le coût des paradis fiscaux. Il décrit l’essor, depuis les années 1980, d’une industrie financière et juridique installée aux "
        "îles Caïmans, au Luxembourg ou à Hong Kong, qui vend ses services aux particuliers fortunés et aux multinationales. Une partie "
        "de ces services est légale, mais l’auteur soutient qu’ils privent les autres États de recettes, creusent les inégalités et "
        "nourrissent l’instabilité financière.",
        "À partir des données macroéconomiques et des flux financiers internationaux, il estime que plus de 40 % des bénéfices des "
        "multinationales sont transférés artificiellement vers des paradis fiscaux et que 8 % de la richesse financière des ménages y "
        "est dissimulée. Le manque à gagner fiscal dépasserait 350 milliards d’euros par an dans le monde, dont 120 milliards pour "
        "l’Union européenne et 20 milliards pour la France. L’indice qui l’a mis sur la piste est le rapport entre profits et salaires : "
        "partout, les entreprises dégagent environ 50 centimes de bénéfice par euro de salaire versé, contre 3,50 euros déclarés au "
        "Luxembourg. Le mécanisme passe par les prix de transfert, censés refléter les prix de marché entre filiales mais manipulés pour "
        "loger les profits dans les territoires à faible imposition, et par la domiciliation offshore des actifs immatériels (marques, "
        "logos, algorithmes).",
        "L’auteur ne conteste pas la souveraineté fiscale de chaque pays, mais estime que des régimes dérogatoires luxembourgeois, des "
        "sociétés-écrans des îles Vierges britanniques ou des coffres suisses reviennent à s’approprier les recettes d’autres nations, "
        "les paradis fiscaux percevant au passage commissions et impôts. Il y voit un moteur majeur de la hausse des inégalités : "
        "l’optimisation profite surtout aux actionnaires, souvent âgés et aisés ; les impôts éludés doivent être compensés par une "
        "fiscalité plus lourde sur les classes moyennes ou par des coupes dans les dépenses. Les recettes perdues équivalent à la moitié "
        "de la dépense publique européenne d’enseignement supérieur, d’où un transfert des jeunes générations vers les plus âgées, qu’il "
        "rapproche de celui du changement climatique.",
        "Enfin, l’équivalent de 10 % du PIB mondial serait détenu offshore par des particuliers, le plus souvent par l’intermédiaire de "
        "sociétés-écrans, de fondations ou de trusts. Les fuites « SwissLeaks » (HSBC Suisse) et « Panama Papers » (cabinet Mossack "
        "Fonseca) montrent une concentration extrême : près de la moitié de ces avoirs appartient à des ménages dont le patrimoine dépasse "
        "50 millions d’euros, soit environ 0,01 % de la population des pays développés.",
    ]),
    (r'À quoi sert l’impôt', [
        "Cette page pédagogique de l’ONG Oxfam France, publiée en décembre 2021, présente le rôle de l’impôt en France et défend une "
        "lecture critique de la politique fiscale menée depuis 2017. Elle commence par décrire les principaux prélèvements. La TVA, "
        "acquittée par le consommateur à chaque achat, rapporterait environ 150 milliards d’euros par an au budget de l’État ; la CSG, "
        "prélevée sur tous les revenus (salaires, pensions, prestations, revenus fonciers, plus-values), rapporterait un montant voisin "
        "et finance la Sécurité sociale. Ces deux prélèvements pèsent bien plus que l’impôt sur le revenu, qui n’arrive qu’au troisième "
        "rang. Selon Oxfam, une fois tous les prélèvements additionnés, les classes populaires contribuent proportionnellement davantage "
        "que les classes moyennes, elles-mêmes davantage que les classes aisées.",
        "Le document rappelle ensuite l’usage des recettes : services publics et protection sociale, qui joue un rôle de filet de "
        "sécurité pour les plus fragiles. Sur 1 000 euros de dépense publique, 575 euros vont à la protection sociale (retraites, "
        "santé, chômage, aides au logement), 143 à des services comme les transports, la culture ou l’environnement, 96 à l’éducation et "
        "60 à la défense, à la sécurité et à la justice.",
        "La seconde partie soutient que la fiscalité française accroît les inégalités depuis 2017. Entre 2000 et 2019, les recettes de "
        "TVA auraient progressé de 25 % et celles de CSG de 370 %, deux prélèvements jugés plus lourds pour les ménages modestes, tandis "
        "que l’impôt sur les sociétés reculait de 23 %. La suppression de l’impôt de solidarité sur la fortune coûterait 3,2 milliards "
        "d’euros par an, plus de huit fois l’économie réalisée sur les APL ; l’ISF, acquitté par environ 340 000 foyers (le 1 % le plus "
        "riche, au-delà de 1,3 million d’euros de patrimoine), avait rapporté 4,8 milliards en 2016, et seuls 0,2 % de ses redevables "
        "auraient choisi l’exil fiscal au cours des dix années précédentes.",
        "Le prélèvement forfaitaire unique de 30 % sur les revenus du capital est présenté comme une rupture avec la progressivité : le "
        "patrimoine financier étant concentré en haut de la distribution, les 10 % les plus riches recevraient près des deux tiers de "
        "la baisse d’impôt, pour un coût estimé par le Gouvernement à environ 1,5 milliard d’euros par an. Le document, militant, "
        "fournit des ordres de grandeur utiles mais appelle une mise en regard avec les arguments d’attractivité et de financement de "
        "l’économie avancés en faveur de ces réformes.",
    ]),
    # ------------------------------------------------------------------ DH 2027, CB2 : régulation des cryptoactifs
    (r'Le GAFI fait le point sur la mise en œuvre de la recommandation 15', [
        "Cette note de la société d’analyse TRM Labs, publiée le 26 juin 2025, rend compte de la sixième mise à jour ciblée du Groupe "
        "d’action financière (GAFI), l’organisme qui fixe les normes mondiales de lutte contre le blanchiment de capitaux et le "
        "financement du terrorisme, sur l’application de ces normes aux actifs virtuels et à leurs prestataires de services (PSAV). Le "
        "GAFI relève des progrès réglementaires et répressifs, mais aussi des lacunes persistantes : délivrance de licences, "
        "enregistrement, identification des prestataires et surveillance des plateformes installées à l’étranger. Dans un écosystème "
        "sans frontières, une juridiction défaillante crée une vulnérabilité pour toutes les autres.",
        "Le rapport insiste sur la montée des usages illicites. Les stablecoins sont de plus en plus employés par des réseaux liés à la "
        "Corée du Nord, par des financeurs du terrorisme et par des trafiquants de drogue ; le piratage de la plateforme Bybit, attribué "
        "à la Corée du Nord, a porté sur 1,5 milliard de dollars, un record. Les fraudes et escroqueries explosent : les estimations du "
        "secteur dépassent 50 milliards de dollars d’activités illicites sur les chaînes de blocs en 2024. Des opérations comme "
        "« Destabilise », menée au Royaume-Uni, montrent l’importance de la coopération internationale et du gel des avoirs.",
        "Le GAFI a aussi actualisé, avec des données de TRM Labs, son tableau des juridictions « d’importance significative ». Il couvre "
        "désormais 67 juridictions (contre 58 auparavant), soit environ 98 % de l’activité mondiale des prestataires : les 38 membres du "
        "GAFI et 29 autres pays retenus parce qu’ils accueillent des plateformes représentant plus de 0,25 % des échanges mondiaux ou "
        "parce qu’ils figurent parmi les 30 premiers pays pour la détention d’actifs virtuels. Le GAFI précise que figurer dans ce "
        "tableau ne dit rien du niveau de risque ni de la conformité d’un pays. L’enjeu est réel : en juin 2024, 75 % des juridictions "
        "évaluées n’étaient que partiellement ou pas du tout conformes, alors que le degré d’application des règles semble lié à "
        "l’exposition au financement illicite.",
        "Parmi les 67 juridictions, 97 % ont réalisé ou engagé une évaluation des risques, 90 % ont adopté ou préparent une loi "
        "imposant agrément ou enregistrement, 76 % ont effectivement agréé ou enregistré des prestataires, 84 % ont engagé des contrôles "
        "et 75 % des mesures d’exécution. La « règle du voyage » (<em>Travel Rule</em>), qui oblige les prestataires à transmettre "
        "l’identité du donneur d’ordre et du bénéficiaire comme pour un virement bancaire, est adoptée ou en cours d’adoption dans 85 % "
        "d’entre elles (99 juridictions dans le monde) ; 9 % interdisent ou s’apprêtent à interdire les actifs virtuels. Les plateformes "
        "centralisées, points de passage entre monnaie officielle et cryptoactifs, restent la cible prioritaire de la régulation.",
    ]),
    (r'MiCA : le cadre réglementaire européen favorise', [
        "Cet article du site spécialisé Journal du Coin, publié le 15 juillet 2025, dresse un premier bilan du règlement européen MiCA "
        "(<em>Markets in Crypto-Assets</em>), pleinement applicable depuis le 30 décembre 2024 dans l’Union européenne et les trois "
        "pays associés de l’Espace économique européen. Sa thèse tient en une formule : le texte est complexe et coûteux, mais il "
        "profite à certains acteurs.",
        "MiCA impose aux plateformes d’échange des obligations proches de celles des grandes banques : déclarations nombreuses et "
        "dispositif de lutte contre le blanchiment exigeant. Pour les clients, l’article y voit des avantages concrets : virements "
        "bancaires facilités, protection renforcée des avoirs et accès plus large des investisseurs institutionnels. Le dirigeant de la "
        "plateforme Bybit explique que la licence permet d’accueillir directement le client et de faciliter dépôts et retraits depuis "
        "son compte bancaire.",
        "Le revers est le coût de la conformité, long et onéreux, qui pèse surtout sur les petits acteurs. Le règlement tend donc à "
        "renforcer les plateformes les mieux dotées, qui peuvent consolider leur position dominante. Les émetteurs de stablecoins doivent "
        "proposer des produits conformes pour répondre à la demande des investisseurs européens ; les plateformes, de leur côté, peuvent "
        "élargir leur offre à des actifs traditionnels (actions, matières premières) et attirer une clientèle plus variée. Le nombre de "
        "plateformes agréées progressant lentement, la concurrence entre elles devrait s’intensifier.",
        "L’article conclut que MiCA pourrait favoriser l’adoption des cryptoactifs et consolider le marché du bitcoin, alors que "
        "d’autres régions se dotent aussi de règles : aux États-Unis, trois propositions de loi favorables aux cryptoactifs sont "
        "discutées au Congrès. Pour l’analyse économique, le document illustre l’effet ambivalent d’une réglementation : elle réduit "
        "l’incertitude et les risques pour les utilisateurs, mais les coûts fixes de conformité créent des barrières à l’entrée et "
        "favorisent la concentration du secteur.",
    ]),
    (r'Cryptomonnaies : le régulateur américain alerte', [
        "Cette dépêche de La Tribune, publiée le 6 décembre 2024, rapporte la mise en garde du Conseil de surveillance de la stabilité "
        "financière américain (FSOC) à l’issue de sa dernière réunion de l’année et de la publication de son rapport annuel. Selon ce "
        "conseil, faute de normes appropriées de gestion des risques, les stablecoins font peser un risque potentiel sur la stabilité "
        "financière, car ils sont exposés à des retraits massifs comparables aux paniques bancaires ; leurs liens avec le reste du "
        "système financier méritent une surveillance continue.",
        "Le FSOC, présidé par la secrétaire au Trésor Janet Yellen, réunit huit responsables d’agences de régulation financière et le "
        "président de la Réserve fédérale. Il renouvelle deux recommandations au Congrès : créer un cadre prudentiel fédéral complet "
        "pour les émetteurs de stablecoins, et donner aux régulateurs fédéraux un pouvoir explicite sur le marché au comptant des "
        "cryptoactifs qui ne sont pas des titres financiers. Pour mesurer l’enjeu, le rapport indique qu’en juillet 2024 la valeur de "
        "l’ensemble des cryptoactifs atteignait un peu moins de 2 000 milliards de dollars, contre 48 000 milliards pour la "
        "capitalisation du S&amp;P 500.",
        "L’article replace cet avertissement dans le contexte du changement de majorité. Le rapport ne mentionne pas Donald Trump, mais "
        "celui-ci, qui qualifiait les cryptomonnaies d’escroquerie lors de son premier mandat, a fait campagne, en partie financé par le "
        "secteur, en promettant de faire des États-Unis la capitale mondiale du bitcoin et des cryptomonnaies. Il s’est attribué le "
        "mérite du passage du bitcoin au-dessus de 100 000 dollars et a annoncé la nomination de Paul Atkins, favorable aux cryptoactifs, "
        "à la tête de la SEC à la place de Gary Gensler ; Scott Bessent doit succéder à Janet Yellen au Trésor.",
        "Un gérant de société de gestion cité par le journal parle d’un changement de paradigme : le bitcoin deviendrait aux États-Unis "
        "un actif de réserve de valeur pour l’État. Le document oppose ainsi la logique prudentielle des régulateurs, soucieux de "
        "contagion et de paniques, à une orientation politique favorable au développement du secteur, ce qui permet de discuter les "
        "arbitrages entre innovation financière et stabilité.",
    ]),
    # ------------------------------------------------------------------ DH 2027, CB3 : croissance et transition écologique
    (r'sixième cycle de Kondratiev', [
        "Cette tribune publiée en 2021 par le site financier suisse Allnews applique au climat la théorie des cycles longs de "
        "l’économiste russe Nikolaï Kondratiev. Selon ses disciples, le monde a connu cinq grandes vagues de croissance, de la machine à "
        "vapeur aux technologies de l’information, dont les effets dépassent de loin ceux des fluctuations conjoncturelles ordinaires. "
        "L’auteur soutient que la recherche de durabilité ouvre un sixième cycle, dont tous les signes seraient réunis : les innovations "
        "de base du cycle précédent sont épuisées et la productivité ralentit ; des capitaux abondants, faute de rendement dans un monde "
        "de taux d’intérêt parfois négatifs, cherchent de nouveaux débouchés ; la numérisation et les débats environnementaux "
        "transforment la société, avec une polarisation politique et des conflits de répartition.",
        "Dans ce schéma, le changement climatique joue le rôle du « goulet d’étranglement » qui, chez Kondratiev, déclenche la vague "
        "d’innovations : une innovation ne transforme l’économie que si elle répond à un besoin pressant. L’auteur plaide pour le "
        "passage d’une croissance « parasitaire » à une croissance « symbiotique » et revendique explicitement le maintien de la "
        "croissance : seule celle-ci permettrait de réduire la faim, la pauvreté et les inégalités visées par les 17 objectifs de "
        "développement durable de l’ONU. La sobriété des pays riches ne suffirait pas : si un milliard d’Européens et de Nord-Américains "
        "consommaient moins, les six milliards et demi d’habitants des autres continents n’en vivraient pas mieux, alors que la "
        "population mondiale devrait atteindre 11 milliards en 2100 et celle de l’Afrique tripler pour atteindre 4,7 milliards.",
        "Le texte souligne aussi la rareté nouvelle de l’environnement : selon le Global Footprint Network, l’humanité consomme "
        "depuis le début des années 1970 plus que la biocapacité annuelle de la planète, aujourd’hui 1,7 fois celle-ci. L’accord de "
        "Paris de 2015 n’a pas infléchi les émissions, et le scénario tendanciel du GIEC conduit à un réchauffement de 3 à 5 °C d’ici "
        "2100. La transition a un coût : l’ONU estime entre 5 000 et 7 000 milliards de dollars par an les investissements publics et "
        "privés nécessaires pour atteindre les objectifs de 2030.",
        "L’auteur juge cette somme accessible, puisque les 3 038 signataires des Principes pour l’investissement responsable gèrent "
        "103 000 milliards de dollars d’actifs et se sont engagés à intégrer des critères de durabilité. Il conclut que les conditions "
        "d’une nouvelle vague de croissance verte sont réunies, résumées par le mot d’ordre « investir pour lutter contre le changement "
        "climatique ». Le document illustre une position de croissance verte optimiste, à confronter aux thèses de la décroissance et "
        "aux doutes sur le découplage entre croissance et émissions.",
    ]),
    (r'quatrième révolution industrielle sera verte', [
        "Cet article de The Conversation, publié en 2016, s’interroge sur la possibilité qu’une transition énergétique profonde devienne "
        "le moteur d’une nouvelle croissance. Il rappelle que la première révolution industrielle, au XIXe siècle, fut celle de la "
        "vapeur, du charbon et du chemin de fer, la deuxième celle de l’électricité, du pétrole et de l’automobile. La troisième, celle "
        "des technologies de l’information et de la communication, n’a pas provoqué de transition énergétique : elle a même renforcé "
        "les industries en place, par exemple en facilitant l’exploitation des hydrocarbures non conventionnels. Quarante ans après le "
        "premier choc pétrolier, les énergies fossiles fournissent toujours plus de 80 % de l’énergie mondiale. Or l’objectif est "
        "désormais une décarbonation profonde avant 2050, qui suppose de renouveler rapidement une grande partie des infrastructures "
        "énergétiques : frein à la croissance ou support d’une quatrième révolution industrielle « verte » ?",
        "L’auteur mobilise Schumpeter, premier économiste à placer le changement technique au cœur de la dynamique de croissance. Dès "
        "1935, en pleine Grande Dépression, il propose une interprétation des cycles longs de Kondratiev, faits d’environ 25 ans de "
        "croissance forte et de hausse des prix suivis de 25 ans de ralentissement. Il distingue l’invention, continue et aléatoire, de "
        "l’innovation, qui se diffuse par « grappes ». Écrivant au milieu d’une phase basse, il anticipe une phase haute pour les "
        "années 1950, ce que les Trente Glorieuses confirment ; en 1982, en pleine crise, le magazine L’Expansion reprend ce cadre "
        "dans un numéro spécial.",
        "Pour le début du XXIe siècle, l’article explique la forte croissance de 1998-2008 par l’entrée des pays émergents dans la "
        "deuxième révolution industrielle et par l’essor des TIC ; la crise de 2008 ouvre une phase de ralentissement que le débat sur la "
        "« stagnation séculaire » analyse sans référence aux ondes longues. Le Forum économique mondial, dans son rapport sur la "
        "quatrième révolution industrielle (2016), répond en partie au scepticisme de Robert Gordon, qui juge bien des innovations "
        "numériques secondaires (il demande à ses étudiants de choisir entre leur smartphone et le tout-à-l’égout).",
        "La thèse défendue est que cette quatrième révolution reposerait sur l’usage des technologies de l’information pour gérer plus "
        "efficacement le monde matériel : intégration massive des renouvelables, réseaux électriques intelligents, internet des objets, "
        "biomatériaux, écologie industrielle. La transformation des systèmes sociotechniques serait à la fois l’occasion et la "
        "condition d’une nouvelle croissance, qui devra, selon la formule d’Ignacy Sachs, être respectueuse de l’environnement et "
        "socialement inclusive, sous peine de se heurter aux crises sociales, écologiques et à l’épuisement des ressources.",
    ]),
    (r'Chiffrer le coût de l’inaction', [
        "Cet article du site Novethic, publié en 2015, revient sur le rapport Stern et sur sa postérité. Commandé en 2006 par le Trésor "
        "britannique non à un climatologue mais à un économiste, Nicholas Stern, ancien chef économiste de la Banque mondiale, le "
        "rapport estimait que l’inaction face au changement climatique coûterait au moins 5 % du PIB mondial chaque année et "
        "indéfiniment, et jusqu’à 20 % ou davantage si l’on élargit l’éventail des risques, alors que l’action coûterait environ 1 % du "
        "PIB par an. La fourchette s’explique par le périmètre retenu : 5 % pour les effets sur la production et les ressources "
        "naturelles, 14 % en intégrant les pertes de vies humaines et de services écologiques, 20 % en tenant compte de la vulnérabilité "
        "plus forte des pays pauvres. L’action supposait un pic des émissions mondiales au plus tard vers 2020 (concentration de 550 ppm), "
        "puis une baisse de 2,5 % par an.",
        "L’article souligne la portée du rapport : en chiffrant les dommages, il a fait sortir le climat du seul champ scientifique et "
        "obligé les décideurs politiques, économiques et financiers à l’intégrer. L’économiste Jean Gadrey y voit la première "
        "démonstration que le coût de l’inaction dépasse de très loin celui de la prévention. La méthode a pourtant été contestée. "
        "Joseph Stiglitz, Amartya Sen ou Robert Solow l’ont soutenu, mais William Nordhaus, Robert Mendelsohn ou Partha Dasgupta ont "
        "critiqué ses choix scientifiques et philosophiques ; Richard Tol et Gary Yohe lui ont reproché une sélection de la littérature "
        "orientée vers le catastrophisme ; d’autres ont dénoncé des doubles comptes, l’oubli de l’adaptation ou le poids égal accordé "
        "aux générations présentes et futures. Stern a lui-même admis deux ans plus tard avoir gravement sous-estimé les risques.",
        "Le texte montre ensuite que d’autres travaux ont confirmé l’intuition. Le GIEC, en 2007 puis en 2014, estime que l’inaction "
        "réduirait le PIB mondial de 1 à 4 % en 2030, de 2 à 6 % en 2050 et de 3 à 12 % en 2100. En 2015, une étude de Citigroup compare "
        "un scénario sans politique climatique et un scénario limitant le réchauffement à 2 °C : à l’horizon 2040, les dépenses "
        "énergétiques cumulées sont presque identiques, 190 200 milliards de dollars avec une politique climatique et 192 000 milliards "
        "sans (le document écrit par erreur « 190,2 milliards » et « 192 milliards »), grâce à la baisse du coût des renouvelables et "
        "aux gains d’efficacité ; les investissements bas carbone rapporteraient de 1 à 4 % au début, de 3 à 10 % ensuite. Les pertes "
        "de PIB croissent avec le réchauffement : 44 000 milliards de dollars dans un scénario à 2,5 °C, 72 000 milliards à 4,5 °C, "
        "alors que les engagements des États mènent vers un peu plus de 3 °C.",
        "Enfin, la Banque mondiale et le réassureur Munich Re rappellent que les catastrophes naturelles ont fait 2,5 millions de "
        "morts et coûté 3 800 milliards de dollars entre 1980 et 2012, surtout dans les pays émergents. Le document fournit ainsi les "
        "termes du débat sur l’évaluation économique du climat : actualisation, incertitude et arbitrage entre coût de l’action et "
        "coût des dommages.",
    ]),
    (r'désastre écologique est un problème de métaphore', [
        "Cet article d’idées du site Le Tote Bag, publié en 2022, soutient que la façon de nommer un problème oriente les réponses qui "
        "lui sont apportées, et se demande si l’échec des politiques climatiques ne tient pas à une mauvaise représentation du "
        "réchauffement, en s’appuyant notamment sur Bernstein et Hoffmann (2019). La métaphore dominante est celle des « biens "
        "communs ». L’auteur présente la classification des biens selon deux critères, l’excluabilité (pouvoir empêcher autrui d’accéder "
        "au bien) et la rivalité (la consommation de l’un empêche celle de l’autre) : biens privés, biens de club, biens publics et biens "
        "communs, rivaux mais non excluables. Il rattache à Garrett Hardin (1968) la « tragédie des communs » : chacun a intérêt à "
        "exploiter au plus vite une ressource libre d’accès avant que d’autres ne l’épuisent, si bien que des comportements "
        "individuellement rationnels mènent collectivement à la disparition de la ressource. Hardin préconisait la privatisation.",
        "Elinor Ostrom, prix Nobel 2009, a montré que de nombreux communs prospèrent sans privatisation ni nationalisation, grâce à des "
        "règles d’usage, de surveillance et de sanction définies par les utilisateurs eux-mêmes ; l’exemple cité est celui de paysans "
        "népalais qui répartissent l’eau d’irrigation et obtiennent de meilleurs rendements que des systèmes gérés par l’État. Transposée "
        "au climat, cette approche a structuré la diplomatie climatique : les conférences internationales cherchent à répartir entre "
        "États les droits d’émettre et les efforts, d’où des objectifs nationaux.",
        "L’auteur propose une autre métaphore, celle du verrouillage sociotechnique, théorisé par Paul David et Brian Arthur. L’exemple "
        "du clavier QWERTY, conçu pour ralentir la frappe sur les premières machines à écrire et conservé malgré des claviers plus "
        "rapides parce que les coûts de réapprentissage étaient trop élevés, montre qu’une technologie inférieure peut s’imposer. Arthur "
        "en donne les causes : rendements croissants d’adoption (économies d’échelle, apprentissage, effets de réseau), absence de "
        "transfert des gains d’une technologie à l’autre, avantage aux technologies adoptées tôt et rôle d’événements historiques ou "
        "politiques. Gregory Unruh (2000) en tire la notion de « verrouillage carbone » : un ensemble interdépendant d’institutions, "
        "d’entreprises et d’usagers perpétue les énergies fossiles malgré des alternatives viables. L’automobile en est l’illustration : "
        "matériaux, bitume, stations-service ; à la fin du XIXe siècle, la voiture électrique a perdu face au moteur thermique faute "
        "d’infrastructures, pendant la guerre entre courant continu et alternatif. Une voiture électrique reste d’ailleurs émettrice si "
        "l’électricité est produite au charbon ou au gaz.",
        "Penser le climat comme un verrou plutôt que comme un commun déplace l’attention de la victime (l’environnement non excluable) "
        "vers les causes et les responsables, et appelle une action coordonnée à plusieurs échelles, locale, nationale et "
        "internationale. Elle invite aussi à éviter un nouveau verrouillage : une taxe carbone trop faible au départ peut favoriser le gaz "
        "au détriment de solutions plus durables et ancrer les intérêts gaziers (Pahle et al., 2022). Il s’agit de réorienter les "
        "ressources financières et politiques des industries fossiles vers des activités moins polluantes.",
    ]),
    # ------------------------------------------------------------------ DH 2027, CB5 : retraites
    (r'Dépenses publiques de retraite dans l’OCDE', [
        "Cet extrait d’une note d’analyse du site Fipeco, consacré aux finances publiques, compare en 2025 les "
        "dépenses de retraite de la France à celles des grands pays de l’OCDE, à partir d’un rapport du Conseil d’orientation des "
        "retraites (COR). En 2019, dernière année permettant la comparaison, les dépenses publiques de retraite atteignaient 13,9 % du "
        "PIB en France, au deuxième rang des pays étudiés derrière l’Italie et loin devant les autres. Cet écart explique une part "
        "importante de la différence de niveau total de dépense publique entre la France et ses voisins.",
        "L’auteur discute l’objection de certains économistes : ailleurs, les actifs cotisent davantage à des régimes privés, de sorte "
        "que le total des dépenses de retraite, publiques et privées, serait comparable. Il répond que les deux ne sont pas de même "
        "nature. Financer les retraites publiques sans emprunter oblige à prélever chaque année 13,9 % de la production par des impôts "
        "et cotisations obligatoires versés à des régimes publics en monopole, alors que les primes versées à des régimes privés, "
        "souvent des fonds de pension en concurrence, sont facultatives.",
        "Sous cette réserve, la comparaison des dépenses totales reste instructive. L’ajout des dépenses privées accroît surtout le "
        "total des pays où les pensions publiques sont faibles, mais la France demeure au deuxième rang avec 14,2 % du PIB, toujours "
        "derrière l’Italie. L’organisation du système, par répartition publique plutôt que par capitalisation privée, n’explique donc "
        "qu’une partie de l’écart : la France consacre globalement davantage de ressources à ses retraités. Le document permet de "
        "discuter le poids des retraites dans les finances publiques et la distinction entre prélèvements obligatoires et épargne "
        "privée.",
    ]),
    (r'Niveau de vie des retraités de l’OCDE', [
        "Ce second extrait de la note de Fipeco (2025) sur les retraites en France et dans les grands pays de l’OCDE porte sur le niveau "
        "de vie des retraités. L’auteur rappelle que l’objectif d’un système de retraite n’est pas d’accroître le niveau de vie des "
        "retraités dans l’absolu, la capacité à lever des cotisations et des impôts étant limitée, mais de le situer par rapport à celui "
        "des actifs ou de l’ensemble de la population. Ce niveau de vie, revenu du ménage rapporté à sa taille, inclut aussi les revenus "
        "du patrimoine et, plus rarement en France, du travail.",
        "Parmi les pays étudiés par le COR, la France et l’Italie sont les seuls où le niveau de vie des plus de 65 ans est presque égal "
        "à celui de l’ensemble de la population ; il est inférieur ailleurs, jusqu’à 22 % de moins en Belgique. Le patrimoine net médian "
        "culmine en France dans la tranche des 65-74 ans et celui des plus de 65 ans y est plus élevé que dans les autres pays européens "
        "étudiés, sauf la Belgique. Selon l’OCDE, le taux de pauvreté monétaire des seniors (seuil à 50 % du revenu médian) était en "
        "2020 le plus faible aux Pays-Bas et en France (4,4 %), contre 11,0 % en Allemagne et 22,8 % aux États-Unis ; dans plusieurs "
        "pays, mais pas en France, il dépasse celui de l’ensemble de la population.",
        "Le texte se clôt sur un paradoxe tiré de l’enquête sociale européenne : rapportée à celle de l’ensemble de la population, la "
        "satisfaction dans la vie des seniors est la plus faible en France, en Italie et en Espagne, précisément les pays où leur niveau "
        "de vie relatif est le plus élevé. Le document fournit des arguments sur l’équité entre générations, sur la situation favorable "
        "des retraités français et sur les limites des indicateurs monétaires de bien-être.",
    ]),
    (r'La fragilité des fonds de pension', [
        "Cet extrait de l’éditorial du Panorama des pensions 2009 de l’OCDE, intitulé « Les retraites face à la crise », mesure les "
        "effets de la crise financière de 2008 sur les systèmes de retraite. Les fonds de pension ont perdu 23 % de la valeur de leurs "
        "placements en 2008, soit environ 5 400 milliards de dollars pour l’ensemble des pays de l’OCDE. Les marchés boursiers ont "
        "continué de baisser avant de se stabiliser vers la mi-2009 ; au 21 mai 2009, ils avaient regagné 6,4 % depuis le début de "
        "l’année.",
        "L’OCDE souligne que la crise financière s’est muée en crise économique et sociale : la production de la zone pourrait reculer "
        "de 4,3 % en 2009, sans reprise attendue avant 2011, et le taux de chômage, tombé à 5,6 % en 2007, pourrait atteindre 9,9 % en "
        "2010.",
        "Les régimes privés, exposés à la chute des actions et de l’immobilier, ont été les plus atteints ; les pays où les pensions "
        "privées tiennent une grande place, comme l’Australie, les États-Unis ou les Pays-Bas, sont donc les plus touchés. Le document "
        "illustre le risque de marché propre à la capitalisation, que la répartition fait porter plutôt sur l’emploi et la démographie, "
        "et nourrit la comparaison entre les deux modes de financement des retraites.",
    ]),
    # ------------------------------------------------------------------ INET externe 2027, CB6 : économie du crime
    (r'Understanding why crime fell in the 1990s', [
        "Cet extrait traduit d’un article de Steven Levitt paru en 2004 dans le <em>Journal of Economic Perspectives</em> cherche à "
        "expliquer la forte baisse de la criminalité aux États-Unis dans les années 1990. Après avoir écarté plusieurs explications "
        "courantes, l’auteur retient quatre facteurs : la hausse des effectifs de police, l’explosion du nombre de détenus, le reflux de "
        "l’épidémie de crack et la légalisation de l’avortement dans les années 1970.",
        "Pour la police, qui coûte plus de 60 milliards de dollars par an, les études anciennes ne trouvaient pas d’effet, faute de "
        "traiter l’endogénéité : la criminalité accroît le nombre de policiers autant que l’inverse. Les travaux récents, qui corrigent "
        "ce biais, concluent à un effet réducteur. Les effectifs ont progressé d’environ 14 % (50 000 à 60 000 agents) dans la "
        "décennie ; avec une élasticité de −0,40, cela explique une baisse de 5 à 6 % de la criminalité, soit un dixième à un cinquième du "
        "recul total. La population carcérale dépasse deux millions de personnes en 2000, quatre fois plus qu’en 1972, dont plus de la "
        "moitié de la hausse dans les années 1990. La prison agit par neutralisation (les détenus ne peuvent récidiver) et par dissuasion "
        "des délinquants rationnels ; avec des élasticités de −0,30 pour les crimes violents et −0,20 pour les crimes contre les biens, "
        "elle expliquerait une baisse de 12 % et 8 %, soit environ un tiers du recul observé.",
        "Le crack, vendu à la dose 5 à 10 dollars à partir de 1985 sur des marchés de rue tenus par des gangs, a provoqué des violences "
        "liées au contrôle des territoires : à New York en 1988, plus de 25 % des homicides lui étaient liés. Son reflux expliquerait une "
        "baisse de 2 à 6 % du total des homicides, l’effet étant concentré sur les jeunes hommes noirs. Enfin, selon Donohue et Levitt "
        "(2001), l’arrêt Roe v. Wade (1973) a réduit le nombre de naissances non désirées, plus exposées au risque de délinquance : les "
        "cinq États ayant légalisé l’avortement dès 1970 ont vu la criminalité baisser plus tôt, et l’écart entre États à taux "
        "d’avortement élevés et faibles dépasse 25 % ; l’effet serait d’environ 10 %, soit 25 à 30 % du recul.",
        "Le tableau de synthèse chiffre les contributions (en points de pourcentage, homicides / crimes violents / crimes contre les "
        "biens) : prison −12 / −12 / −8 (certitude élevée), avortement −10 sur les trois (moyenne), police −5,5 (moyenne), crack −6 / −3 "
        "/ 0 (faible), démographie 0 / −2 / −5, conjoncture 0 / 0 / −2 ; les stratégies policières (−1), la peine de mort (−1,5 pour les "
        "homicides) et les lois sur les armes (0) pèsent peu. Le total (−36 / −33,5 / −31,5) approche les baisses observées dans les "
        "crimes déclarés (−43 / −34 / −29). Le document illustre l’application de l’économie au crime et le rôle de l’identification "
        "causale.",
    ]),
    (r'Why do so many young American men commit crimes', [
        "Cet extrait traduit d’un article de Richard Freeman (<em>Journal of Economic Perspectives</em>, 1996) part d’un constat : la "
        "participation des jeunes Américains à la criminalité est massive. En 1993, 1,35 million d’hommes étaient incarcérés (910 000 en "
        "prison et 440 500 en détention provisoire), soit un pour 50 hommes de la population active. Les détenus sont surtout jeunes "
        "(2,9 % des 25-34 ans incarcérés, environ 10 % sous le contrôle de la justice pénale), souvent noirs (environ 7 % des hommes noirs "
        "adultes en prison) et peu diplômés : les deux tiers n’ont pas achevé le lycée, et 34 % des hommes noirs de 25 à 34 ans sans "
        "diplôme du secondaire étaient incarcérés. Le taux d’incarcération américain était cinq à dix fois supérieur à celui de l’Europe "
        "occidentale en 1992.",
        "Freeman souligne un paradoxe : l’incarcération de masse aurait dû réduire nettement la criminalité, ce qui n’a pas été le cas. "
        "Ses calculs pour 1977-1992 montrent que, sans hausse de la propension au crime, la croissance de la population carcérale aurait "
        "dû diviser par plus de deux le nombre de crimes par homme ; celui-ci a au contraire légèrement augmenté. La propension "
        "criminelle des hommes non détenus aurait crû de 163 % selon les crimes déclarés ou de 80 % selon les enquêtes de victimation.",
        "L’explication proposée est économique. Les débouchés légaux des hommes peu qualifiés se sont effondrés depuis le milieu des "
        "années 1970 : leurs salaires réels ont baissé de 20 à 30 % sans hausse compensatrice de l’emploi, signe d’un effondrement de la "
        "demande de travail peu qualifié. Dans le même temps, les gains du crime ont augmenté : à Boston, la part des jeunes des "
        "quartiers défavorisés pensant gagner plus « dans la rue » qu’en emploi est passée de 31 % à 63 % entre 1980 et 1989 ; le revenu "
        "criminel équivalait à environ 10 dollars de l’heure, contre 7,50 dollars bruts et 5 à 6 dollars nets pour un emploi légal, et "
        "des revendeurs de Washington gagnaient 2 000 dollars par mois.",
        "Plusieurs indices montrent que l’offre de crime réagit à ces incitations : surreprésentation des personnes aux faibles "
        "perspectives de revenu, lien entre chômage et criminalité et sortie plus fréquente de la délinquance pour ceux qui trouvent un "
        "emploi, effet des inégalités (selon Lee, leur hausse dans les années 1980 aurait accru la criminalité de 10 %), élasticité de "
        "l’offre de crime aux salaires proche de 1 selon Grogger, qui prédit une hausse de 23 % des crimes des jeunes peu qualifiés, "
        "comparable à celle de 18 % des arrestations. Si l’offre de crime est élastique, enfermer les délinquants ne suffit pas : "
        "d’autres prennent leur place, d’où l’intérêt d’agir sur les revenus légaux.",
    ]),
    (r'La théorie économique du crime', [
        "Cette note critique de Jean-Yves Caro, publiée en 1981 dans <em>Sociologie du travail</em>, présente la théorie économique du "
        "crime issue de l’article de Gary Becker « Crime and Punishment: An Economic Approach » (<em>Journal of Political Economy</em>, "
        "1968), produit de l’École de Chicago, dont l’influence chez les sociologues, criminologues, juristes et dans la presse dépasse "
        "largement le nombre de publications académiques.",
        "La théorie applique au choix de commettre une infraction le modèle néoclassique de maximisation de l’utilité sous risque ; elle "
        "relève de l’individualisme méthodologique et renouvelle l’étude du passage à l’acte. L’individu répartit son temps et ses "
        "ressources entre activités légales et illégales ; l’utilité espérée d’un délit est la moyenne de l’utilité du délit impuni et de "
        "celle du délit sanctionné, pondérées par les probabilités d’impunité et de sanction. Selon ses goûts et ses autres options, "
        "l’individu choisit un niveau d’activité criminelle nul ou positif, qui diminue quand la probabilité ou la sévérité de la sanction "
        "augmente. L’offre sociale de crimes, somme des offres individuelles, varie donc en sens inverse de la répression.",
        "Le coût social de la criminalité additionne les dommages nets (pertes des victimes moins gains des criminels), le coût de la "
        "répression (police, justice) et le coût social net des sanctions. La politique criminelle optimale choisit la nature et la "
        "sévérité des peines et la probabilité de sanction qui minimisent cette perte ; une politique non optimale régule mal la "
        "criminalité.",
        "Caro est réservé sur les tests empiriques : les statistiques criminelles, dont les criminologues ont montré les liens lâches "
        "avec la délinquance réelle, rendent faible leur valeur probante. Deux résultats lui paraissent néanmoins robustes : la "
        "criminalité baisse avec la probabilité de sanction et augmente avec la précarité socioéconomique. L’effet de la sévérité des "
        "peines, plausible mais faible, reste à confirmer, et l’effet dissuasif de la peine de mort sur les homicides demeure très "
        "discuté. Ces résultats, note-t-il, seraient aussi compatibles avec des théories criminologiques plus anciennes. Il explique "
        "enfin le succès de la théorie par son attrait idéologique (l’individualisme méthodologique séduit davantage à droite) et par sa "
        "structure de « science normale », qui offre un terrain de recherche sûr ; seul un paradigme holiste concurrent pourrait lui "
        "résister, ce qui lui fait prédire une longue vie à la théorie.",
    ]),
    (r'How immigration, level of unemployment, and income inequality', [
        "Cet extrait traduit d’un article de Mario Coccia, Ellen Cohn et Suman Kakar (<em>Crime, Law and Social Change</em>, 2024) "
        "étudie le lien entre immigration, chômage, inégalités et criminalité en Europe. Les auteurs rappellent le contexte : 1,3 million "
        "de demandeurs d’asile en Europe en 2015, venant surtout de Syrie, d’Afghanistan, de Palestine et d’Irak, et près de 70 % des "
        "migrants nés en Europe vivant dans un autre pays européen. La littérature, surtout américaine, conclut le plus souvent que "
        "l’immigration n’accroît pas la criminalité, voire la réduit.",
        "Quatre cadres théoriques sont présentés (Wortley, 2009) : l’importation d’une propension à la délinquance depuis le pays "
        "d’origine, le conflit culturel entre normes d’origine et lois du pays d’accueil, le biais du système pénal, qui expliquerait la "
        "surreprésentation des immigrés par la discrimination, et la théorie de la tension (Agnew), selon laquelle la marginalisation "
        "sociale et économique favorise la délinquance. La thèse de la marginalisation joue dans les deux sens (crainte d’expulsion "
        "dissuasive, frustration incitative) ; la privation relative lie le crime au sentiment d’injustice né de la comparaison avec "
        "autrui, même sans pauvreté réelle.",
        "L’étude porte sur 38 pays européens entre 2017 et 2020, à partir des données d’Eurostat : homicides, violences sexuelles et vols "
        "pour 100 000 habitants, PIB par habitant en parité de pouvoir d’achat, coefficient de Gini, taux de chômage et ratio "
        "d’immigrants de longue durée rapporté à la population. Des régressions log-log par moindres carrés ordinaires montrent que "
        "l’inégalité est fortement associée aux homicides (élasticité 1,43) mais négativement aux violences sexuelles et aux vols, et le chômage, modérément, aux homicides (0,26) ; le ratio "
        "d’immigration n’a pas d’effet significatif sur les homicides, mais un effet positif faiblement significatif sur les violences "
        "sexuelles (0,30) quand l’inégalité est contrôlée. Les auteurs concluent prudemment que les données semblent soutenir un lien "
        "entre immigration et criminalité en Europe, à l’inverse des résultats américains, ce qu’ils attribuent à des contextes "
        "d’intégration différents ; ils l’interprètent par la tension et la privation relative des immigrés sans emploi, tout en "
        "relevant que l’absence d’effet sur les homicides contredit les stéréotypes.",
        "Ils préconisent des politiques d’aide économique et sociale aux territoires à forte immigration et à fort chômage, et des "
        "politiques réduisant les inégalités. Ils reconnaissent des limites importantes : hétérogénéité des pratiques statistiques "
        "nationales, valeurs manquantes, données de crimes déclarés sensibles aux pratiques policières et aux préjugés (qui peuvent "
        "accroître le signalement des faits commis par des immigrés), définitions différentes des infractions selon les pays.",
    ]),
    # ------------------------------------------------------------------ INET interne 2027, CB1 : fraude et redistribution
    (r'Lutte contre la fraude fiscale, une nouvelle année record', [
        "Ce communiqué du syndicat Solidaires Finances publiques, publié le 24 février 2023, réagit à l’annonce par Gabriel Attal, "
        "alors ministre des Comptes publics, d’un montant record de 14,6 milliards d’euros mis en recouvrement au titre de la fraude "
        "fiscale en 2022, dont 9 milliards concernant les entreprises et 2,2 milliards la TVA. Le syndicat regrette de ne pas disposer "
        "des chiffres détaillés ni du rapport d’activité de l’administration, et formule plusieurs réserves.",
        "D’abord, il s’agit de montants mis en recouvrement, non de sommes effectivement encaissées par l’État. Ensuite, les lois "
        "Essoc et « fraude » de 2018 ont développé les règlements transactionnels entre administration et entreprises : ils permettent "
        "de récupérer une partie des montants, mais au prix de pertes importantes pour les finances publiques et d’une inégalité de "
        "traitement entre contribuables. Par ailleurs, la hausse des redressements de TVA serait en partie mécanique, le nombre "
        "d’entreprises assujetties étant passé d’environ 6,0 millions en 2018 à 7,6 millions en 2021 ; le Conseil des prélèvements "
        "obligatoires relève même une baisse des droits de TVA rappelés, les encaissements de 2021 étant inférieurs de 15 % à ceux de "
        "2018.",
        "Le syndicat conteste aussi l’apport de l’intelligence artificielle : en 2021, les contrôles programmés par l’exploration de "
        "données représentaient 45 % des contrôles mais à peine 9 % des redressements, ce qui plaide selon lui pour l’expertise des "
        "agents et leur connaissance du tissu fiscal local. La facturation électronique ne réglerait pas la fraude à la TVA et pose déjà "
        "des difficultés (plateformes privées, sous-effectifs, inquiétudes sur le contrôle).",
        "Enfin, Solidaires reproche au Gouvernement de cibler d’abord la fraude sociale, qui relève surtout du travail non déclaré et "
        "vise des populations précaires. Selon un rapport de l’Union syndicale Solidaires et d’Attac, elle représenterait 20 à 25 "
        "milliards d’euros, contre 80 à 100 milliards pour la fraude et l’évasion fiscales selon les estimations du syndicat. Celui-ci "
        "réclame des moyens humains, juridiques et techniques, avant le nouveau plan anti-fraude annoncé pour avril 2023. Le document, "
        "militant, invite à distinguer montants notifiés et recouvrés et à discuter les ordres de grandeur de la fraude.",
    ]),
    (r'Tax evasion\. Corruptionary', [
        "Cette fiche du glossaire de Transparency International (2023), traduite, définit deux notions souvent confondues. La fraude "
        "fiscale consiste à ne pas payer ou à sous-payer illégalement l’impôt, en général par une fausse déclaration ou une absence de "
        "déclaration : sous-évaluation des revenus, bénéfices ou plus-values, ou surévaluation des déductions. Elle expose à des "
        "sanctions pénales ou civiles. L’évasion (ou optimisation) fiscale est au contraire légale : elle cherche à réduire l’impôt en "
        "exploitant une lacune ou une exception des règles, ou une interprétation imprévue du code fiscal, en respectant la lettre de la "
        "loi mais pas son esprit. L’intention étant difficile à prouver, la frontière entre les deux est souvent floue.",
        "L’organisation souligne que la fraude est facilitée par des structures d’entreprise complexes et opaques et par la "
        "dissimulation des propriétaires réels. Elle recommande des registres publics obligatoires des bénéficiaires effectifs des "
        "sociétés et des fiducies (trusts), afin de suivre plus facilement les flux d’argent illicite. Le document fournit les "
        "définitions de base pour distinguer fraude, évasion et optimisation, et l’argument de la transparence comme instrument de "
        "lutte.",
    ]),
    # ------------------------------------------------------------------ INET interne 2027, CB2 : circuits courts (voir aussi RESUMES_DOC)
    (r'Circuits courts alimentaires : enjeux économiques et solidaires', [
        "Cet extrait d’une note d’analyse du think tank belge Pour la Solidarité (2015) présente l’essor des circuits courts "
        "alimentaires en Belgique et dans toute l’Europe. Leur intérêt tient à la diversité de leurs formes et des enjeux auxquels ils "
        "répondent : lutte contre le réchauffement climatique, la pauvreté et le gaspillage, développement de l’économie et de l’emploi "
        "locaux, apprentissage.",
        "Le document en donne une définition : un circuit court comporte au plus un intermédiaire entre producteur et consommateur, "
        "sauf en restauration collective où il peut y en avoir davantage. Il recouvre la vente directe (à la ferme, par cueillette, en "
        "paniers, en point de vente collectif, sur les marchés, à domicile) et la vente indirecte (restaurants, artisans comme bouchers "
        "et boulangers, grandes surfaces, épiceries solidaires). La proximité géographique et relationnelle en est un critère essentiel.",
        "L’économie sociale et solidaire contribue à leur développement, par une démarche participative et démocratique qui répond à la "
        "fois aux enjeux sociaux, environnementaux et économiques. La note conclut que les débouchés économiques des circuits courts "
        "sont nombreux mais encore largement sous-exploités, ce qui justifie leur promotion comme instruments de la transition.",
    ]),
    (r'Optimiser sa logistique pour faire des économies d’échelle', [
        "Cet article de l’hebdomadaire L’Action agricole picarde (12 février 2024) présente l’accompagnement proposé par la Chambre "
        "d’agriculture de la Somme sur la logistique des circuits courts, souvent sous-estimée alors qu’elle pèse lourd en temps et en "
        "argent. Selon le projet Olico-Seine (2016-2018), une exploitation consacre en moyenne 8 heures par semaine à livrer 16 points de "
        "vente ; la moitié des agriculteurs enquêtés ne connaissent pas leurs coûts logistiques et un quart ne les estiment "
        "qu’approximativement. Pour 66 % d’entre eux, les coûts de livraison dépassent la moitié des recettes du trajet, et 60 % ont déjà "
        "réorganisé leur activité pour les réduire.",
        "L’article rappelle que la logistique ne se limite pas au transport, à l’emballage et au stockage : elle englobe les flux "
        "matériels, d’information et financiers. Un maraîcher qui livre lui-même affronte les mêmes enjeux que la grande distribution, à "
        "petite échelle. Dans la Somme, la logistique des circuits courts est surtout assurée par les producteurs, selon deux schémas : "
        "en étoile (livraisons au plus près du lieu de production) ou en tournées (plusieurs clients sur un trajet).",
        "La Chambre propose un diagnostic logistique, à partir de 365 euros hors taxes, en quatre étapes : état des lieux et évaluation "
        "des coûts, cartographie des points de livraison et coût des tournées, préconisations, suivi un an après. La mutualisation des "
        "livraisons entre producteurs est encouragée, avec une vigilance réglementaire : transporter les marchandises d’autrui suppose "
        "en principe la qualification de transporteur, mais l’entraide agricole permet de transporter les produits d’une autre "
        "exploitation, avec partage des frais et dans un rayon inférieur à 100 km, sous réserve des règles sanitaires, de traçabilité, de "
        "transport sous température dirigée (ATP) et d’assurance. Un partenariat avec la plateforme La Charrette, réseau social de la "
        "logistique locale, offre une réduction sur l’abonnement. Le document illustre le poids des coûts logistiques, l’absence "
        "d’économies d’échelle des petits producteurs et l’intérêt de la mutualisation.",
    ]),
    # ------------------------------------------------------------------ INET interne 2027, CB4 : ajustement budgétaire
    (r'2025 Article IV Mission Concluding Statement', [
        "Cet extrait de la déclaration de fin de mission du FMI sur la France (consultation au titre de l’article IV, 22 mai 2025) "
        "salue l’engagement du Gouvernement de ramener le déficit public sous 3 % du PIB d’ici 2029, à condition qu’il repose sur des "
        "mesures crédibles et sur la poursuite des réformes structurelles favorables à la productivité.",
        "Les services du FMI recommandent un effort structurel concentré en début de période, de 1,1 point de PIB en 2026, puis "
        "d’environ 0,9 point par an à moyen terme, ce qui rejoint les plans des autorités et permettrait de sortir de la procédure pour "
        "déficit excessif fin 2029. Selon leur analyse de soutenabilité, cette trajectoire réduirait nettement les risques, le solde "
        "primaire stabilisant la dette étant atteint en 2027.",
        "Le FMI met en garde contre un ajustement fondé sur les impôts : le taux de prélèvements français étant parmi les plus élevés "
        "de l’Union européenne, un assainissement durable par la fiscalité, de l’ampleur requise, pèserait sur la confiance des "
        "entreprises, la consommation et la croissance potentielle. Les mesures fiscales devraient plutôt réduire les dépenses fiscales "
        "inefficaces et lutter contre l’évasion, en améliorant l’équité ; des recettes exceptionnelles et temporaires peuvent aider à "
        "amorcer l’effort. L’essentiel doit venir de la maîtrise et de l’efficacité des dépenses, à tous les niveaux (État, sécurité "
        "sociale, collectivités locales), en préservant l’investissement favorable à la croissance et les plus vulnérables. Enfin, les "
        "réformes structurelles soutiennent l’assainissement : une hausse de 0,3 point de la croissance potentielle réduirait à long "
        "terme la dette publique de près de 10 points de PIB. Le document illustre la doctrine d’une consolidation par la dépense, "
        "graduelle mais précoce.",
    ]),
    (r'Études économiques de l’OCDE : France 2024', [
        "Cet extrait de l’Étude économique de l’OCDE sur la France (juillet 2024) plaide pour une réduction plus nette de la dette "
        "publique par la maîtrise de la dépense. La France est le pays de l’OCDE où les dépenses publiques sont les plus élevées "
        "rapportées au PIB, et elles dépassent la moyenne dans toutes les grandes catégories sauf l’éducation. L’OCDE recommande de "
        "contenir la masse salariale publique, de rationaliser la protection sociale et la santé, les dépenses des collectivités "
        "locales et les dépenses fiscales, de veiller à ce que les dépenses de retraite restent compatibles avec la baisse de la dette, "
        "de rendre contraignantes les lois de programmation des finances publiques et d’appliquer pleinement les conclusions des revues "
        "de dépenses. Les marges dégagées financeraient l’éducation, le numérique et la transition écologique.",
        "Les projections sont préoccupantes : même si le déficit primaire passait de 3,9 % du PIB en 2023 à 0,5 % en 2030 et restait à "
        "ce niveau, la dette atteindrait 150 % du PIB en 2060, voire près de 170 % si les taux d’intérêt montaient davantage que prévu ; "
        "le Gouvernement vise pour sa part un solde primaire de −0,3 % du PIB en 2027. L’orientation budgétaire, expansionniste en 2023, "
        "le resterait jusqu’en 2025 avec un assainissement de 1,6 point de PIB sur deux ans, rythme jugé approprié tant que le PIB reste "
        "inférieur à son potentiel.",
        "Les recommandations portent aussi sur la fiscalité, réduire celle du travail et supprimer les impôts de production distorsifs "
        "une fois l’équilibre retrouvé, en basculant vers des assiettes larges et la fiscalité environnementale, et sur la productivité : "
        "diffusion du numérique, baisse des obstacles réglementaires élevés, concurrence dans les services et soutien à l’innovation. "
        "Le document résume la position des organisations internationales en faveur d’un ajustement graduel par la dépense, combiné à "
        "des réformes de croissance.",
    ]),
    # ------------------------------------------------------------------ INET interne 2027, CB5 : immigration
    (r'Chojnicki, X\., Docquier, F\. et Ragot|Chojni ?cki, Frédéric', [
        "Cet extrait d’un article de Xavier Chojnicki, Frédéric Docquier et Lionel Ragot (<em>Revue économique</em>, 2005) utilise un "
        "modèle d’équilibre général calculable pour évaluer si l’immigration peut alléger le coût du vieillissement en France, sur la "
        "période 2000-2100. Le modèle intègre les finances publiques, les marchés du travail et du capital et les choix éducatifs.",
        "Dans le scénario de référence (36 000 immigrés nets de plus de 15 ans par an), la part des immigrés passe de 8,5 % de la "
        "population en 2000 à 5,8 % en 2100 ; leur qualification progresse (15,6 % de diplômés du supérieur en 2000, plus de 28 % en "
        "2100) mais reste inférieure à celle des natifs. Allongement de la vie, faible fécondité et vieillissement des générations du "
        "baby-boom font baisser la population d’âge actif dès 2010 et doubler le ratio de dépendance entre 2000 et 2050. Les transferts "
        "publics passeraient de 32,4 % à environ 36 % du PIB en 2060, les pensions de 11,6 % à 15,1 % du PIB en 2040, et le taux de "
        "prélèvement sur les salaires de 41,3 % à 49,5 % en 2060 pour stabiliser la dette ; le PIB par habitant continue néanmoins de "
        "croître grâce au progrès technique et à la hausse des qualifications.",
        "Une première variante, l’« immigration de remplacement », stabilise la population active à son niveau de 2010 : il faudrait "
        "multiplier presque par quatre les entrées nettes (133 000 par an vers 2010-2020, 160 000 en 2040, environ 100 000 ensuite), la "
        "part des immigrés atteignant 12,3 % en 2050 et la population étant supérieure de 21,5 % en 2100. Le ratio de dépendance ne "
        "baisse que de 3,8 points en 2050, contre une hausse de 16 points due au vieillissement ; les transferts reculent de 0,5 à 0,9 "
        "point de PIB et le taux de prélèvement de 1 à 1,5 point, soit environ un tiers du coût du vieillissement. Une seconde variante, "
        "l’« immigration choisie », donne aux nouveaux venus la structure de qualification des natifs : le capital humain par travailleur "
        "augmente de 1,6 % en 2050 et le gain fiscal est un peu plus fort à moyen terme (0,2 à 0,3 point), mais s’inverse après 2060, "
        "la fécondité plus faible et la longévité plus élevée des qualifiés l’emportant.",
        "Les auteurs concluent que l’immigration ne réduit le fardeau fiscal du vieillissement que de moins d’un tiers, au prix de flux "
        "très importants et d’une forte transformation démographique. Les natifs gagnent toutefois en bien-être dans les deux variantes, "
        "de 1 à 2 % pour les générations nées après 2000, quel que soit leur niveau de qualification.",
    ]),
    (r'humanitaire/1410|Idées reçues sur l’immigration', [
        "Dans cet article publié en 2012 dans la revue <em>Humanitaire</em>, l’économiste Xavier Chojnicki confronte aux données "
        "plusieurs idées reçues sur l’immigration, au sortir d’une campagne électorale où celle-ci était accusée d’aggraver chômage et "
        "déficits. La France accueillerait chaque année environ 200 000 migrants, soit 3,1 pour mille de sa population, l’un des taux les "
        "plus faibles de l’OCDE après le Japon. Le solde migratoire, qui tient compte des départs, est plus parlant : passé d’environ "
        "40 000 personnes par an en 1990 à 100 000 en 2003-2004, il était redescendu à 75 000 en 2010, soit 1,2 pour mille. Au recensement "
        "de 2008, la France comptait 5,2 millions d’immigrés (8,4 % de la population), bien moins que l’Australie (21,9 %), le Canada, "
        "l’Espagne, les États-Unis ou l’Allemagne (13,1 %) ; l’immigration n’expliquerait qu’environ 20 % de la croissance de la "
        "population, le solde naturel faisant le reste.",
        "Sur le marché du travail, l’auteur rappelle que l’effet de l’immigration est très modéré. Le raisonnement simple, qui voit "
        "dans l’immigration un choc d’offre faisant baisser les salaires ou monter le chômage en cas de rigidités, néglige la "
        "complémentarité entre immigrés et natifs, les effets sur la demande et l’investissement ; la concurrence s’exerce surtout entre "
        "anciennes et nouvelles vagues d’immigrés.",
        "Quant aux finances publiques, l’idée d’un coût élevé repose sur la plus faible qualification, le chômage et la taille des "
        "familles des immigrés ; mais leur concentration aux âges actifs (55 % ont entre 25 et 55 ans, contre 40 % de la population) "
        "compense ce surcoût : leur contribution nette au budget public était positive en 2005, d’environ 3,9 milliards d’euros, mais "
        "inférieure à 0,5 % du PIB. Ni un durcissement ni une ouverture de la politique migratoire ne résoudraient donc les déficits, "
        "le chômage ou le vieillissement.",
        "L’auteur plaide pour « désinstrumentaliser » l’immigration et pour un débat apaisé, par exemple au sein d’un organe indépendant, "
        "en tirant les leçons des politiques sélectives étrangères et de l’échec français opposant immigration « choisie » et « subie ». "
        "Il souligne les difficultés d’intégration (chômage des immigrés deux fois plus élevé) et conclut que l’économie ne permet pas de "
        "définir un « bon » niveau d’immigration : le défi tient autant aux politiques d’intégration qu’aux politiques migratoires.",
    ]),
    # ------------------------------------------------------------------ INET interne 2027, CB6 : régulation des cryptoactifs
    (r'l’AMF veut harmoniser le PSAN', [
        "Cet article du Journal du Coin (août 2023) annonce le durcissement des règles françaises applicables aux prestataires de "
        "services sur actifs numériques (PSAN) pour les aligner sur le règlement européen MiCA. Les conditions d’enregistrement sont déjà "
        "exigeantes et l’agrément, plus strict, n’avait été obtenu que par Forge, filiale de la Société Générale. Le 10 août 2023, "
        "l’Autorité des marchés financiers a publié des modifications du livre VII de son règlement général pour aligner, dès le 1er "
        "janvier 2024, les obligations des PSAN agréés sur celles des prestataires de services sur crypto-actifs prévues par MiCA, "
        "applicable aux émetteurs de stablecoins à partir de juin 2024.",
        "L’enregistrement devient « renforcé » : dispositifs de sécurité et de contrôle interne, gestion des conflits d’intérêts, "
        "information claire et non trompeuse, tarifs publics, séparation des actifs des clients et de ceux de l’entreprise, interdiction "
        "d’utiliser les avoirs des clients sans leur accord exprès, convention écrite avec les clients, système informatique résilient. "
        "Les entreprises enregistrées avant le 1er janvier 2024 bénéficient d’une clause d’antériorité (« clause du grand-père ») ; "
        "l’enregistrement renforcé devient obligatoire pour les nouveaux acteurs qui fournissent l’un des quatre services concernés.",
        "L’auteur souligne que la mise en conformité sera plus lourde pour les entreprises, mais qu’elles disposent au moins de textes "
        "législatifs clairs, contrairement aux États-Unis où la SEC agirait au cas par cas sans cadre réglementaire précis. Le document "
        "montre le passage d’une régulation nationale pionnière (loi Pacte) à une harmonisation européenne.",
    ]),
    (r'l’AMF prête à accélérer sur l’obligation de l’agrément', [
        "Cet article de La Tribune (janvier 2023) rapporte les vœux de l’Autorité des marchés financiers, dont la présidente, "
        "Marie-Anne Barbat-Layani, veut en finir avec le « laisser-faire » observé chez certaines plateformes de crypto-actifs, tout en "
        "restant ouverte à l’innovation. Le contexte est celui de la faillite de FTX, qui a révélé des montages frauduleux et une "
        "pyramide de Ponzi, et de la chute du bitcoin, passé de plus de 65 000 dollars en 2021 à environ 16 000 dollars.",
        "Sous la loi Pacte, seul l’enregistrement est obligatoire pour les PSAN ; l’agrément, plus protecteur pour les investisseurs, est "
        "facultatif et long à obtenir : une cinquantaine d’acteurs sont enregistrés, aucun n’est agréé. Le règlement MiCA rendra "
        "l’agrément obligatoire dans l’Union en 2024, échéance jugée trop lointaine par des parlementaires qui veulent l’anticiper ; "
        "l’AMF soutient l’amendement du sénateur Hervé Maurey en ce sens. La présidente de la BCE, Christine Lagarde, souhaite déjà un "
        "« MiCA 2 » pour couvrir les angles morts du premier texte.",
        "L’article évoque aussi la taxation des revenus des particuliers et des nouvelles plateformes, et la crainte des entrepreneurs "
        "d’être désavantagés face à des pays moins exigeants, au point de s’y installer. Il souligne ainsi la tension entre protection des "
        "investisseurs et compétition entre États pour attirer le secteur.",
    ]),
    (r'régulation et de l’imposition des cryptomonnaies une priorité', [
        "Cet article des Échos (décembre 2022) décrit la vague de régulation et de taxation des cryptoactifs après l’effondrement de "
        "FTX. L’Italie de Giorgia Meloni prévoit de taxer à 26 % les plus-values en cryptomonnaies supérieures à 2 000 euros, alors "
        "qu’elle les imposait jusque-là comme des devises, à moins de 10 % ; 2,3 % des Italiens détiendraient des cryptomonnaies, contre "
        "3,3 % des Français. Le Portugal, réputé favorable au secteur, veut taxer à 28 % les gains de court terme ; l’Inde impose depuis "
        "avril 30 % sur les gains et 1 % de retenue à la source sur chaque transaction ; Israël étudie la création d’un régulateur et "
        "une taxation des avoirs détenus à l’étranger.",
        "Le Royaume-Uni préparerait des mesures pour restreindre la publicité, encadrer les entreprises étrangères et étendre les "
        "compétences de la Financial Conduct Authority, notamment pour faciliter la liquidation des acteurs défaillants. En France, le "
        "ministre de l’Économie Bruno Le Maire voulait faire du pays « le camp de base de la finance décentralisée en Europe », tandis que "
        "la députée européenne Aurore Lalucq appelait à légiférer.",
        "Les banques centrales et les régulateurs convergent : le gouverneur de la Banque de France juge que les effondrements "
        "successifs appellent un renforcement de la surveillance, la BCE plaide pour un cadre réglementaire mondial et l’Organisation "
        "internationale des commissions de valeurs (OICV) juge prioritaire de réguler, en saluant le règlement MiCA comme un point de "
        "départ. Le document illustre la double logique de protection des investisseurs et de recherche de recettes fiscales.",
    ]),
    (r'influenceurs ne pourront plus faire la promotion des cryptomonnaies', [
        "Cet article du site Tom’s Guide (mars 2023) rend compte de l’adoption à l’unanimité, en première lecture, de la proposition de "
        "loi encadrant l’activité des influenceurs, portée par les députés Arthur Delaporte (socialiste) et Stéphane Vojetta "
        "(Renaissance). Parmi les nouvelles règles figure l’encadrement de la promotion des cryptomonnaies sur les réseaux sociaux.",
        "L’interdiction pure et simple de la publicité pour les cryptoactifs, d’abord envisagée, a été assouplie : les influenceurs "
        "peuvent promouvoir les prestataires de services sur actifs numériques enregistrés auprès de l’AMF, soit une vingtaine "
        "d’entreprises dont Binance et Coinhouse, mais plus les plateformes non enregistrées. L’interdiction vise donc les intermédiaires "
        "plutôt que les cryptomonnaies elles-mêmes, ce qui avantage les acteurs les plus importants. Cet amendement résulte du lobbying "
        "de l’Association pour le développement des actifs numériques (Adan), dont la présidente jugeait le texte stigmatisant pour une "
        "communication importante pour la pédagogie ; le rapporteur assure au contraire vouloir soutenir le secteur en renforçant sa "
        "légitimité, entamée par l’effondrement des cours en 2022.",
        "L’article note que les NFT ne sont pas concernés par le texte. Il illustre la régulation de la publicité financière et la "
        "protection des consommateurs face aux produits spéculatifs, ainsi que le rôle des groupes d’intérêt dans la fabrique de la loi.",
    ]),
    (r'Crypto-actifs : vers un durcissement législatif et réglementaire', [
        "Cet article de Société Générale Securities Services (mai 2022) fait le point sur la régulation des crypto-actifs, dont la "
        "popularité croissante (bitcoin, NFT de marques de luxe, projets des banques centrales) attire start-up spécialisées et acteurs "
        "financiers traditionnels. Plusieurs pays européens ont légiféré (Allemagne, Luxembourg, Estonie) ; en France, la loi Pacte de "
        "2019 a créé le statut de prestataire de services sur actifs numériques (PSAN), avec un enregistrement obligatoire pour la "
        "conservation, l’achat-vente contre monnaie légale, l’échange de crypto-actifs et l’exploitation d’une plateforme, et un "
        "agrément facultatif pour les autres services.",
        "Au niveau européen, le projet de règlement MiCA harmonisera les règles : seuls les prestataires agréés pourront exercer, des "
        "exigences spécifiques s’appliqueront aux stablecoins et certaines offres de finance décentralisée seront limitées. Le « régime "
        "pilote » permet d’expérimenter les titres financiers émis sur chaîne de blocs ; en matière de lutte contre le blanchiment, la "
        "Commission a proposé en juillet 2021 d’étendre aux PSAN le règlement sur les transferts de fonds, dans la ligne des travaux du "
        "GAFI, pour éviter le choix opportuniste de juridiction.",
        "L’article relève les zones encore floues : la qualification juridique des NFT, que MiCA pourrait exclure sauf s’ils sont émis à "
        "des fins d’investissement, et les nouveaux services calqués sur la finance traditionnelle (livret en crypto-actifs, "
        "<em>staking</em> sans garantie de restitution, prêt de crypto-actifs), exclus de MiCA. Il conclut que l’harmonisation mettra les "
        "acteurs sur un pied d’égalité, mais qu’une réglementation trop restrictive pourrait pousser certains projets vers Dubaï, les "
        "îles Caïmans, Jersey, le Royaume-Uni ou Singapour.",
    ]),
    (r'Benoit-de-Jessey|L’Europe signe-t-elle la mort des cryptos', [
        "Dans cette chronique publiée par Finyear le 21 avril 2023, Benoît de Jessey commente l’adoption par le Parlement européen, la "
        "veille, du règlement MiCA et du règlement sur les transferts de fonds (TFR), dans un contexte d’intérêt croissant des "
        "institutions : stablecoin de la Société Générale (EURCV), hub international de Coinbase aux Bermudes, autorisation par la "
        "Banque centrale de Russie de paiements internationaux en cryptoactifs ; selon KPMG, un Français sur dix détient des cryptoactifs.",
        "Il présente MiCA comme le premier cadre juridique harmonisé de ce type, visant à lutter contre le blanchiment et le financement "
        "du terrorisme et à protéger les investisseurs : enregistrement auprès des autorités, transparence, responsabilité des "
        "prestataires en cas de défaillance, de piratage ou d’insolvabilité, conservation de l’historique des transactions pendant cinq "
        "ans. Les émetteurs de stablecoins adossés à des actifs devront détenir des réserves liquides équivalentes, sous la supervision de "
        "l’Autorité bancaire européenne ; l’impact environnemental des protocoles par preuve de travail est pris en compte à titre "
        "incitatif. Les stablecoins algorithmiques, la finance décentralisée et les NFT restent hors champ.",
        "L’auteur juge l’effet ambivalent : un cadre clair rassurera les investisseurs et favorisera la démocratisation, mais les acteurs "
        "installés hors de l’Union pourraient concurrencer déloyalement ceux qui s’y soumettent, et les transferts entre plateformes "
        "pourraient s’alourdir. Il cite la présidente de l’Adan, pour qui le respect des règles par tous dépendra de la supervision et des "
        "sanctions, puis conclut, à titre personnel, que MiCA est une excellente nouvelle qui donnera à l’Union un avantage par la "
        "confiance, avec une application attendue sous dix-huit mois.",
    ]),
    (r'Cryptoactifs : pour une réglementation mondiale', [
        "Dans ce billet du blog du FMI (9 décembre 2021), Tobias Adrian, Dong He et Aditya Narain constatent que les cryptoactifs "
        "transforment le système monétaire et financier international, que leurs liens avec la finance réglementée se multiplient et "
        "que leurs risques pourraient devenir systémiques dans certains pays. Leur capitalisation, près de 2 500 milliards de dollars, "
        "traduit la valeur des innovations sous-jacentes mais aussi des valorisations peut-être excessives, comme l’a montré la "
        "vente massive provoquée par l’apparition du variant Omicron.",
        "Les risques sont multiples : risques opérationnels et d’intégrité des plateformes et portefeuilles, protection des investisseurs, "
        "réserves insuffisantes et manque de données sur certains stablecoins, et, dans les pays émergents et en développement, "
        "« cryptoïsation », c’est-à-dire remplacement de la monnaie nationale par des cryptoactifs qui contournent le contrôle des "
        "changes. Les approches nationales divergent et les prestataires opèrent dans plusieurs pays, ce qui ouvre la voie à l’arbitrage "
        "réglementaire et à des flux de capitaux déstabilisateurs ; les initiatives des organismes de normalisation, comme les lignes "
        "directrices du GAFI, manquent de coordination.",
        "Les auteurs demandent au Conseil de stabilité financière de bâtir un cadre mondial cohérent, fondé sur trois éléments : "
        "l’agrément des prestataires assurant des fonctions critiques (conservation, transfert, règlement, garde des réserves), avec des "
        "règles proches de celles des services financiers ; des exigences adaptées aux usages, celles des courtiers pour les placements et "
        "celles des dépôts bancaires, sous le contrôle de la banque centrale, pour les paiements ; des règles claires pour les "
        "institutions financières réglementées exposées aux cryptoactifs (fonds propres, liquidité, limites d’exposition). Ils appellent "
        "aussi à adapter la gestion des flux de capitaux et à renforcer la coopération transfrontière, afin de préserver la stabilité "
        "financière sans renoncer aux bénéfices de l’innovation.",
    ]),
    # FIN
]

_RES = [(re.compile(m), p) for m, p in RESUMES]


RESUMES_DOC = {}   # résumés attachés à un document précis (clef « épreuve#k »), prioritaires


_CC = {
    2: [
        "Cet extrait, consacré aux liens entre circuits courts et environnement, nuance l’idée reçue selon laquelle manger local réduit "
        "toujours l’empreinte écologique. Le principe reste valable en général : manger local et de saison diminue l’impact climatique "
        "de l’alimentation. Mais le bilan doit être établi au cas par cas, car les caractéristiques économiques, géographiques et "
        "climatiques de chaque territoire pèsent dans le calcul.",
        "Deux limites sont soulignées. Le mode de production (intensif, extensif, conventionnel, raisonné, biologique) compte davantage "
        "que le transport : des fraises peuvent être cultivées presque partout grâce à la sélection variétale, mais le chauffage des "
        "serres alourdit fortement leur coût environnemental. Ensuite, la distance ne suffit pas à mesurer l’énergie consommée par le "
        "transport : le mode de transport, le taux de remplissage des véhicules et les trajets à vide comptent, si bien que les filières "
        "internationales, qui transportent de gros volumes, sont parfois moins énergivores malgré les distances. Ces réserves ne visent "
        "pas à disqualifier les circuits courts, mais à identifier les faiblesses qu’une meilleure organisation pourrait corriger.",
        "Le texte reconnaît ensuite des effets favorables. Les producteurs en circuits courts adoptent souvent des pratiques moins "
        "intensives, voire l’agriculture biologique, par conviction ou parce que la relation au consommateur change : le goût devient "
        "le critère principal, plutôt que la conservation ou la standardisation. Les circuits courts favorisent la réintroduction de "
        "variétés anciennes ou rares, adaptées aux conditions locales et absentes des rayons calibrés de la grande distribution, et "
        "facilitent la valorisation des pratiques respectueuses de l’environnement grâce à la relation directe entre producteurs et "
        "consommateurs. L’énoncé attribue ce passage au Labo de l’ESS (2021), dans lequel il n’a pas été retrouvé.",
    ],
    3: [
        "Cet extrait du second tome de l’étude du Labo de l’économie sociale et solidaire sur les circuits courts économiques et "
        "solidaires (CCES), publié en 2021, analyse leurs effets. Les CCES associent tous les acteurs de l’échange (producteurs, "
        "transformateurs, distributeurs, consommateurs, épargnants) et prennent en compte ses multiples externalités. Les auteurs "
        "reconnaissent qu’il manque encore des outils d’évaluation objectifs et proposent un questionnaire d’auto-évaluation.",
        "Quatre types d’impacts sont distingués. Sur le plan sociétal, l’échange crée des liens de confiance et une communauté "
        "d’intérêts, transforme producteurs et consommateurs en acteurs impliqués et diffuse des exigences de qualité (traçabilité, "
        "conditions de travail, gouvernance éthique) ; des travaux de l’INRA montrent que les circuits courts réduisent les inégalités "
        "alimentaires et soutiennent les agriculteurs fragiles. Sur le plan économique, ils réduisent les coûts d’intermédiation, "
        "permettent aux producteurs de capter une part de la valeur ajoutée aujourd’hui prise par la distribution, valorisent des "
        "ressources négligées et créent des emplois non délocalisables. Un cinquième des exploitations agricoles vend tout ou partie de "
        "sa production en circuit court ; plus petites, elles emploient davantage de main-d’œuvre (10 % de production biologique contre "
        "2 % en circuit long), pour un revenu par actif comparable et une trésorerie plus régulière. La présence d’un abattoir proche peut "
        "multiplier par quatre la valeur ajoutée d’un élevage bovin en circuit court ; Détroit illustre l’agriculture urbaine née de la "
        "crise.",
        "Sur le plan environnemental, les acteurs intègrent l’origine des ressources, l’énergie, les transports et les déchets ; "
        "l’exemple de la synergie plastique du bassin roannais, où dix entreprises mutualisent leurs déchets triés par une entreprise "
        "d’insertion, aurait réduit les impacts de 60 %. Sur le plan territorial, la proximité, géographique ou numérique, favorise la "
        "coopération et la résilience face aux chocs extérieurs (prix des matières premières, crises sanitaires), que des décideurs "
        "tournés vers l’exportation ont négligée.",
        "La dernière partie traite du changement d’échelle, nécessaire pour accroître l’impact mais redouté parce qu’il pourrait "
        "sacrifier la coopération et la dimension humaine, surtout s’il est imposé de l’extérieur. L’Avise identifie les attentes des "
        "entreprises sociales (comprendre les concepts, connaître l’écosystème, maîtriser et choisir les stratégies) et le Réseau rural "
        "français trois leviers : une gouvernance associant tous les acteurs, l’implication et le soutien politique du territoire, "
        "l’organisation logistique de la production à la distribution.",
    ],
    4: [
        "Cette page thématique de l’ONG CCFD-Terre Solidaire présente les circuits courts comme un levier de souveraineté alimentaire, "
        "au Nord comme au Sud. Elle les définit par un nombre limité d’intermédiaires entre producteurs et consommateurs et les place au "
        "cœur de la transition écologique et alimentaire : produits frais, locaux et de saison, soutien à l’économie locale et à "
        "l’agriculture paysanne.",
        "Le texte cite des exemples (AMAP, « ruches qui disent oui », coopératives agricoles) qui permettent aux agriculteurs de vendre "
        "directement, avec une rémunération plus juste et un lien direct avec les consommateurs, et invite ces derniers à privilégier "
        "marchés, magasins de producteurs, vente à la ferme, cueillette ou paniers. Il prête aux circuits courts plusieurs avantages : "
        "une empreinte carbone réduite par la baisse des distances, le soutien à l’agriculture biologique et à la biodiversité, la "
        "création d’emplois et de lien social, la préservation de variétés locales et de races traditionnelles délaissées par la grande "
        "distribution, la réduction des emballages et une consommation plus responsable.",
        "L’ONG insiste sur les pays du Sud tournés vers l’agriculture d’exportation, où les circuits courts ont disparu et où les "
        "paysans sont liés par des contrats d’exclusivité à des firmes agroalimentaires de plus en plus concentrées, dans un rapport de "
        "force qui leur est défavorable. Elle soutient des projets en Asie, en Afrique, dans le monde arabe et en Amérique latine pour "
        "redonner aux paysans le choix de leurs débouchés. Le document est un texte de plaidoyer : son affirmation selon laquelle les "
        "circuits courts réduisent toujours l’empreinte carbone est discutée par d’autres documents du dossier, qui soulignent le poids "
        "de la logistique.",
    ],
    5: [
        "Cet extrait de l’article d’Amélie Gonçalves, Eleonora Morganti et Corinne Blanquart (<em>Géocarrefour</em>, 2014) examine si "
        "les circuits courts qui approvisionnent les villes sont compatibles avec les « pôles logistiques alimentaires » (<em>food "
        "hubs</em>) promus par les politiques de gouvernance alimentaire urbaine. Les auteurs rappellent que les circuits courts, "
        "définis par un intermédiaire au plus et souvent par une distance de quelques dizaines de kilomètres, recouvrent des formes très "
        "diverses, ce qui complique l’action publique.",
        "Trois enjeux justifient l’intérêt pour la logistique. Environnemental : de nombreux travaux montrent que le circuit le plus "
        "court n’est pas forcément le plus sobre par kilogramme vendu, en raison du taux de chargement, des trajets à vide, de "
        "l’organisation en tournées et des déplacements des consommateurs ; au-delà de 7,4 km aller-retour pour se rendre au point de "
        "vente, une tournée de livraison devient préférable. Économique : la commercialisation alourdit le travail des producteurs et "
        "pèse sur leur rentabilité. Urbain : le transport de marchandises occupe près d’un tiers de la voirie et peut représenter "
        "jusqu’à 25 % des émissions de gaz à effet de serre en ville. Les <em>food hubs</em>, définis par Morley et al. (2009) et "
        "expérimentés à Londres, Parme ou aux États-Unis, mutualisent entreposage, groupage, commerce de gros et coordination des flux.",
        "L’analyse mobilise l’économie des conventions et les « mondes de production » de Salais et Storper (1993), appliqués à 17 "
        "entretiens et huit couples producteur-distributeur du Nord-Pas-de-Calais. Dans le monde flexible (maraîcher livrant une "
        "enseigne plusieurs fois par jour, site de commerce en ligne), délais très courts et contacts fréquents rendent le pôle "
        "logistique difficile à adopter, sauf pour le commerce en ligne. Dans le monde industriel (groupement d’arboriculteurs et "
        "grande enseigne), la concurrence par les prix et la planification s’y prêtent, mais le distributeur dispose déjà d’une "
        "logistique optimisée. Dans le monde professionnel (ferme laitière et détaillant), la sous-traitance existe déjà, mais le "
        "producteur perd le contact avec ses clients. Dans le monde immatériel (vente à la ferme, paniers, magasins de producteurs), "
        "l’adaptation permanente de l’offre exige des liens directs, même si tous souhaitent réduire des coûts de transport jugés lourds.",
        "Les auteurs concluent que la compatibilité avec un <em>food hub</em> varie selon le monde de production, et que les obstacles "
        "ne tiennent pas aux mêmes raisons d’un monde à l’autre : une politique logistique uniforme risquerait donc de manquer sa cible.",
    ],
}
for _e in ('inet-int-cb2-2027', 'insp-cb2-2027'):
    for _k, _p in _CC.items():
        RESUMES_DOC[f'{_e}#{_k}'] = _p


def resume_long(ref, cle=None):
    """Paragraphes du résumé long d'un document, ou None."""
    if cle and cle in RESUMES_DOC:
        return RESUMES_DOC[cle]
    ref = re.sub('[\u00a0\u202f]', ' ', ref or '')
    for m, p in _RES:
        if m.search(ref):
            return p
    return None


# DGCCRF : documents d'appui protégés des sujets n° 2, résumés à partir du texte de l'énoncé (18/12/2026)
RESUMES_DOC.update({
    'dgccrf-cb3-2027#s2-1': [
        'L’article rend compte de l’allocution télévisée du président de la République du mardi 9 novembre 2021, prononcée à moins de six mois de l’élection présidentielle. Le journaliste y lit une stratégie politique : en faisant du travail la « boussole » et le « fil rouge » de son action, Emmanuel Macron chercherait à disputer aux Républicains un thème qui leur est traditionnellement associé, et se comporterait déjà en candidat à sa réélection.',
        'Le premier volet concerne les retraites. Le chef de l’État relie explicitement la préservation du modèle social à un surcroît de travail et plaide de nouveau pour l’allongement des carrières. Deux précisions sont relevées : la réforme est renvoyée à 2022, c’est-à-dire à la législature suivante, et elle passerait par un relèvement de l’âge légal de départ, alors fixé à 62 ans. L’article souligne le revirement par rapport au programme de 2017, qui excluait de toucher à cet âge.',
        'Le deuxième volet porte sur le chômage. L’objectif d’un taux de 7 % est jugé insuffisant : le président vise désormais le plein-emploi et dénonce le paradoxe de difficultés de recrutement persistantes alors qu’environ 3,5 millions de personnes cherchent un poste. La réponse privilégiée est le renforcement des obligations des demandeurs d’emploi : suspension des allocations en l’absence de recherche active, et, selon la ministre du Travail Élisabeth Borne, hausse de 25 % des contrôles de Pôle emploi sur six mois, ciblés sur les secteurs en tension.',
        'Le troisième volet concerne la rémunération du travail : prolonger les mesures qui font que « le travail paie mieux » (prime d’activité revalorisée, heures supplémentaires défiscalisées) et alléger encore la fiscalité du travail, ce qui pourrait prendre la forme de baisses de cotisations sociales, piste également défendue à droite au nom du pouvoir d’achat.',
        'Pour le sujet, le document fournit trois leviers à analyser : l’augmentation de l’offre de travail par l’allongement de la vie active (financement des retraites par répartition), l’activation des dépenses d’indemnisation et le contrôle de la recherche d’emploi (théorie de la prospection, aléa moral), et l’incitation financière à la reprise d’emploi (trappes à inactivité, coin socio-fiscal). Il permet aussi d’en discuter les limites pratiques : chômage d’inadéquation, emploi des seniors, acceptabilité sociale.',
    ],
    'dgccrf-cb6-2027#s2-1': [
        'Le document reprend la présentation et des extraits d’une émission de France Culture consacrée à l’impact économique des migrations. L’animatrice, Tiphaine de Rocquigny, y reçoit deux invitées : l’économiste Emmanuelle Auriol, professeure à la Toulouse School of Economics, et la politiste Camille Hamidi, professeure à l’Université Lumière Lyon 2, coautrice d’un ouvrage de la collection Repères sur les politiques de migration. Le texte part du constat que l’immigration revient au cœur du débat à chaque élection présidentielle depuis une quarantaine d’années.',
        'Premier apport, les finances publiques. Selon Emmanuelle Auriol, les études situent la contribution budgétaire nette des immigrés dans une fourchette d’environ plus ou moins 0,5 % du PIB : l’effet est faible, et le consensus des économistes va dans ce sens pour l’ensemble des pays de l’OCDE, France comprise. L’explication avancée est démographique : arrivant jeunes, les immigrés consomment relativement peu de services publics, notamment de santé, tandis qu’ils contribuent par leur travail et leur consommation.',
        'Deuxième apport, les déterminants des migrations. Camille Hamidi discute l’idée d’un « tourisme social », selon laquelle la générosité de l’État-providence attirerait les migrants, idée souvent invoquée pour justifier des délais d’accès aux prestations comme la couverture maladie. Elle indique que les travaux empiriques jugent cet effet faible : le choix du pays de destination dépend d’abord des contraintes subies, puis des réseaux migratoires (présence de compatriotes) et de la situation du marché du travail ; le système de protection sociale reste secondaire.',
        'Troisième apport, le marché du travail. Le texte mobilise les travaux de David Card, prix Nobel 2021 : l’idée que les immigrés prendraient les emplois des moins qualifiés repose sur une vision statique de l’économie, comme si le nombre d’emplois était fixe. L’étude de l’exode de Mariel (arrivée de réfugiés cubains à Miami en 1980) ne montre pas d’effet défavorable sur l’emploi local ; le document l’illustre par la complémentarité des tâches : des services domestiques pris en charge par les nouveaux arrivants ont pu libérer du temps de travail qualifié, notamment féminin, et créer de l’activité.',
        'Le document fournit ainsi la trame d’une réponse : effets budgétaires faibles et dépendants de l’âge et de l’emploi des immigrés, faiblesse de l’attraction par les prestations, et absence d’effet d’éviction massif sur l’emploi, à condition que l’intégration sur le marché du travail soit effective. C’est cette dernière condition qu’il convient de développer pour répondre à la consigne.',
    ],
    'dgccrf-gea-cb1-2027#s2-1': [
        'L’article annonce que l’entreprise de mode éphémère Shein a été sanctionnée d’une amende de 40 millions d’euros pour pratiques commerciales trompeuses, au terme d’une enquête de la DGCCRF rendue publique le 3 juillet 2025. La sanction vise la société Infinite Style E-commerce LTD, chargée des ventes de Shein ; elle a été prononcée dans le cadre d’une transaction, avec l’accord du parquet de Paris, et constitue un montant record pour ce type d’infraction.',
        'Les griefs portent d’abord sur les réductions de prix : majoration de certains prix avant application d’une remise, prix de référence ne tenant pas compte des promotions antérieures. À partir de relevés portant sur plusieurs milliers de produits entre octobre 2022 et août 2023, la DGCCRF indique que 57 % des annonces vérifiées n’offraient en réalité aucune baisse, 19 % une baisse inférieure à celle affichée, et 11 % correspondaient à des hausses. L’enquête relève aussi des allégations environnementales trompeuses.',
        'L’article replace la sanction dans le renforcement des moyens de la DGCCRF : la loi du 30 juin 2025, entrée en vigueur le 2 juillet, lui a donné des pouvoirs d’enquête élargis et des sanctions plus lourdes, adaptées au commerce en ligne.',
        'Il rapporte enfin la réponse de l’entreprise : Shein affirme avoir corrigé les pratiques dans les deux mois suivant la notification de mars 2024, sans effet sur les prix payés par les consommateurs, et se dit attachée au respect du droit français ; la DGCCRF annonce qu’elle restera vigilante. Le document illustre les enjeux de la régulation des plateformes : asymétrie d’information, effet de signal des prix barrés, et rôle dissuasif de sanctions proportionnées au chiffre d’affaires.',
    ],
    'dgccrf-gea-cb1-2027#s2-2': [
        'L’article présente le bilan 2023-2024 des contrôles de la DGCCRF en matière d’écoblanchiment, publié le 1er octobre 2025. Plus de 3 000 établissements ont été contrôlés (textile, cosmétiques, alimentation, hôtellerie notamment) ; 15 % présentaient des manquements graves, soit plus d’un cas sur sept.',
        'Les enquêteurs relèvent surtout des allégations trop générales, imprécises ou non justifiées (« livraison éco-responsable », « préservant la planète »). L’article cite des cas plus graves : un vêtement présenté comme « upcyclé » alors qu’il s’agissait de produits neufs importés, ayant donné lieu à un procès-verbal pénal, ou un chocolatier sanctionné pour avoir vanté une décarbonation encore à l’état de projet et un approvisionnement prétendument direct.',
        'Les labels font l’objet d’une attention particulière : certifications inexistantes, ou labels valables pour une partie seulement des produits. L’article rappelle qu’à partir de 2026 la certification par un tiers indépendant deviendra obligatoire, mettant fin aux labels autoproclamés. Plus de 500 avertissements ont été adressés, et la plupart des entreprises ont corrigé leur communication.',
        'Pour 2025-2026, la DGCCRF annonce une coopération accrue avec l’Ademe (affichage environnemental du textile), des actions pédagogiques sur le site achats-durables.gouv.fr et un outil de détection du greenwashing dans les médias développé avec l’association QuotaClimat. Le document éclaire le lien entre loyauté de l’information, confiance des consommateurs et transition écologique.',
    ],
    'dgccrf-gea-cb1-2027#s2-3': [
        'Ce billet d’un cabinet d’avocats présente trois communiqués de la DGCCRF publiés à l’automne 2025. Il rappelle que la mission traditionnelle de la direction (ordre public économique, bon fonctionnement des marchés, protection du consommateur) s’étend désormais à la lutte contre l’écoblanchiment, présentée comme une condition de la confiance des consommateurs dans la transition écologique. La DGCCRF participe à la mise en œuvre du Pacte vert pour l’Europe et de la planification écologique : elle contribue aux réglementations, contrôle leur application et accompagne professionnels et consommateurs. Le texte lui prête une triple mission : protéger les consommateurs, protéger les entreprises dont les efforts environnementaux sont réels, et contribuer à la transition.',
        'Le bilan des contrôles 2023-2024 est détaillé : 3 000 établissements contrôlés, plus de 15 % de manquements graves, 430 injonctions de mise en conformité, plus de 70 amendes administratives et procès-verbaux pénaux, et plus de 500 avertissements. Les pratiques relevées sont des mentions valorisantes non justifiées, des allégations mensongères sur des produits chimiques dangereux, et des noms de marque à connotation environnementale trompeuse ; les revendications abusives de labels (par exemple une certification FSC pour du mobilier) sont aussi visées. Le billet mentionne l’amende de 40 millions d’euros infligée en 2025 à un acteur de la mode éphémère, en partie pour des allégations environnementales non justifiées.',
        'Le texte décrit ensuite les nouveaux dispositifs : vidéos pédagogiques destinées aux acheteurs publics, préparation à l’application de la directive (UE) 2024/825 qui impose une certification indépendante des labels, projet d’outil avec QuotaClimat et coopération renforcée avec l’ADEME (écoblanchiment, rénovation énergétique, économie circulaire).',
        'Il conclut par des recommandations de conformité aux entreprises : validation préalable des allégations, archivage des preuves, préparation aux audits externes et veille juridique, afin de limiter les risques de sanction et d’atteinte à la réputation. Le document permet d’aborder la régulation comme contrainte et comme opportunité stratégique pour les entreprises vertueuses.',
    ],
    'dgccrf-gea-cb3-2027#s2-1': [
        'L’article analyse le recul des ventes de LVMH au troisième trimestre 2024 : –3 %, après +1 % et +3 % aux deux trimestres précédents, soit la première baisse depuis la crise sanitaire, en deçà des attentes des analystes. Il part du terrain : stocks de sacs qui s’accumulent dans les ateliers Louis Vuitton, congés imposés aux ouvriers et réduction des heures commandées aux sous-traitants (de 400 000 à 450 000 heures prévues à 350 000 à 390 000 heures pour l’un d’eux).',
        'La division mode et maroquinerie (Louis Vuitton, Dior, Céline…) concentre les inquiétudes : elle représente près de la moitié d’un chiffre d’affaires de 86,2 milliards d’euros en 2023 et les trois quarts du résultat opérationnel, et ses ventes ont reculé de 5 % au troisième trimestre. Le ralentissement chinois, lié à la crise immobilière, et l’importance de la fin d’année aux États-Unis, premier marché du luxe, laissent présager une année sans croissance pour le secteur ; Bain & Company juge désormais optimiste sa prévision initiale.',
        'Face à ce retournement, le groupe entre dans une phase de maîtrise des coûts : sa marge opérationnelle est passée de 26,5 % fin 2023 à 25,6 % au premier semestre 2024, et des économies sont engagées (réduction des effectifs du siège chinois de Sephora, cession d’activités non prioritaires).',
        'L’article insiste enfin sur le renouvellement des équipes dirigeantes et artistiques : changements à la tête de Fendi et de Givenchy, nomination de Sarah Burton chez Givenchy, remplacement d’Hedi Slimane chez Céline malgré le doublement des ventes de la marque depuis 2018, le style étant jugé moins adapté à la clientèle chinoise. Louis Vuitton et Dior, qui pèsent ensemble environ 30 milliards d’euros de chiffre d’affaires, ne sont pas concernés. Le document permet d’analyser la stratégie d’un groupe diversifié (portefeuille de marques, différenciation par la création, dépendance géographique) face à un retournement de cycle.',
    ],
    'dgccrf-gea-cb4-2027#s2-1': [
        'L’article porte sur la place de Monoprix dans le plan stratégique du groupe Casino à l’horizon 2028, présenté le 14 novembre 2024 par son directeur général, Philippe Palazzi. Il présente Monoprix comme l’enseigne privilégiée du groupe : alors que les autres réseaux (Franprix, Cdiscount, Spar, Vival, Naturalia) restent en difficulté, ses 620 magasins ont réalisé 3,1 milliards d’euros de chiffre d’affaires sur les neuf premiers mois de 2024, en légère hausse (+0,8 %).',
        'Cette priorité se traduit dans la répartition des investissements : sur 1,2 milliard d’euros prévus pour l’ensemble du groupe sur quatre ans, Monoprix en reçoit 564 millions, soit près de la moitié, contre 216 millions pour Cdiscount, 192 millions pour Franprix et 168 millions pour les enseignes d’ultra-proximité.',
        'Ces moyens doivent financer un nouveau concept de magasin, testé dans deux points de vente parisiens, déployé progressivement et adapté à la clientèle locale : offre familiale dans les quartiers résidentiels, restauration à emporter dans les quartiers d’affaires. La restauration devient un axe de développement face à des enseignes comme Cojean ou Prêt à Manger, et Monoprix entend retrouver une place forte dans la mode, la beauté et la décoration.',
        'L’article souligne enfin l’implication directe de la direction : Philippe Palazzi a pris la présidence de Monoprix et nommé, fin septembre 2024, un nouveau directeur général, Alfred Hawawini, avec qui il avait travaillé chez Metro. Il se demande si ce traitement de faveur suffira à relancer l’ensemble du groupe. Le document se prête à une analyse de portefeuille d’activités, de différenciation et de segmentation de l’offre, ainsi que du rôle de la gouvernance dans un redressement.',
    ],
})

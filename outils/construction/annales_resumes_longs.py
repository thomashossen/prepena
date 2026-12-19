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


def _insecables(t):
    """Espaces insécables : séparateur de milliers, nombre suivi d'une unité ou d'un %, guillemets et ponctuation haute."""
    t = re.sub(r'(?<=\d) (?=\d{3}\b)', '\u202f', t)
    t = re.sub(r'(?<=\d) (?=(?:%|‰|euros?\b|dollars?\b|milliards?\b|millions?\b|mètres?\b|km|mm\b|kg\b|g\b|ans?\b|jours?\b|heures?\b|GWh|TWh|MW|hectares?\b|habitants?\b|points?\b|semaines?\b|mois\b|gigatonnes?\b))', '\u00a0', t)
    t = re.sub(r'« ', '«\u00a0', t)
    t = re.sub(r' (?=[»:;?!])', '\u00a0', t)
    return t


def resume_long(ref, cle=None):
    """Paragraphes du résumé long d'un document, ou None."""
    if cle and cle in RESUMES_DOC:
        return [_insecables(x) for x in RESUMES_DOC[cle]]
    ref = re.sub('[\u00a0\u202f]', ' ', ref or '')
    for m, p in _RES:
        if m.search(ref):
            return [_insecables(x) for x in p]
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


# INSP : documents protégés (lot C2c-2), résumés à partir du texte de l'énoncé, contenu confronté à la référence (18/12/2026)
RESUMES_DOC.update({
    'insp-cb5-2027#7': [
        'Ces extraits d’un article de la <em>Revue d’économie politique</em> dressent d’abord un état des lieux de l’immigration en France à la fin des années 1990. Au recensement de 1999, la France comptait près de 3,3 millions d’étrangers (5,6 % de la population), auxquels s’ajoutaient un peu plus de 2,3 millions de Français par acquisition, soit 8,6 % au total. La part des étrangers tend à baisser, celle des naturalisés à augmenter. En Europe, la France figure parmi les principaux pays d’accueil, derrière l’Allemagne en volume.',
        'Les auteurs insistent sur l’ancienneté de la tradition d’immigration française, liée à une démographie atone dès le XIXe siècle, avec une alternance de périodes d’appel de main-d’œuvre (1850-1880, reconstruction des années 1920, Trente Glorieuses) et de périodes restrictives associées aux récessions. Sur un siècle, l’apport démographique de l’immigration est estimé à un peu plus de dix millions de personnes. Les origines se sont diversifiées : d’abord européennes (Italie, Espagne, Pologne), puis portugaises et maghrébines.',
        'Sur le marché du travail (enquêtes Emploi 1990-1999), la situation est contrastée : les Portugais ont un taux d’activité élevé et un chômage très faible, tandis que la plupart des autres nationalités, notamment maghrébines et africaines, connaissent un chômage supérieur à celui des Français de naissance. Les ressortissants d’Europe du Nord sont plus diplômés que la moyenne, les autres sont surreprésentés parmi les emplois peu qualifiés, dans la construction, l’industrie et les services aux ménages. Les étrangers sont aussi très concentrés géographiquement, en région parisienne et dans le sud-est.',
        'La seconde partie discute la « migration de remplacement » à partir des scénarios de la Division de la population des Nations unies (2000). Le vieillissement (fécondité de 1,72 en France au début des années 1990, hausse de l’espérance de vie, départ des générations du baby-boom) doit faire passer le ratio de dépendance français de 0,23 en 1995 à environ 0,44 en 2040, et creuse le besoin de financement des retraites (rapport Charpin). Stabiliser la population française exigerait un solde migratoire d’environ 60 000 personnes par an après 2025, proche des flux des années 1990 ; stabiliser la population en âge de travailler en exigerait 136 000. En revanche, maintenir le ratio de dépendance à son niveau de 1995 supposerait plus de deux millions d’entrées par an, et 187 millions d’habitants en 2050.',
        'Les auteurs en concluent que l’immigration ne peut pas, à elle seule, compenser le vieillissement : elle doit être pensée avec les autres leviers (âge de départ, niveau des pensions et des cotisations, nature du régime de retraite).',
    ],
    'insp-cb2-2026#6': [
        'Ce document de travail de Nathaniel Hendren et Ben Sprung-Keyser (publié ensuite dans le <em>Quarterly Journal of Economics</em>) propose une méthode unique pour comparer l’efficacité de politiques publiques très différentes : la « valeur marginale des fonds publics » (MVPF). Pour chaque politique, on rapporte le bénéfice que les bénéficiaires en retirent, mesuré par leur consentement à payer, à son coût net pour les finances publiques, une fois déduits les effets en retour sur les recettes fiscales et les autres dépenses.',
        'Les auteurs appliquent cette méthode à 133 politiques mises en œuvre aux États-Unis au cours des cinquante dernières années : assurance santé, éducation, formation professionnelle, impôts et transferts, aides au logement, assurance chômage, etc. L’intérêt du cadre est de dépasser l’opposition entre politiques « efficaces » et « redistributives » : une même aune permet de comparer un crédit d’impôt, une bourse étudiante ou un programme de santé infantile.',
        'Le résultat principal porte sur le moment de l’intervention. Les investissements directs dans la santé et l’éducation des enfants de milieux modestes ont les MVPF les plus élevés : beaucoup d’entre eux se financent en tout ou partie eux-mêmes, car ils augmentent les revenus futurs des bénéficiaires, donc les impôts qu’ils paieront, et réduisent les transferts qu’ils recevront. Les politiques destinées aux adultes ont en moyenne des MVPF plus faibles, les effets de comportement venant alors plutôt alourdir leur coût.',
        'Pour le sujet, le document fournit un argument central en faveur d’un investissement précoce dans le capital humain, et un outil d’évaluation qui intègre les effets de long terme des dépenses publiques sur les recettes de l’État.',
    ],
    'insp-cb2-2026#12': [
        'Dans cet article de la revue du FMI <em>Finances et Développement</em>, Eric Hanushek et Ludger Woessmann soutiennent que les objectifs de développement durable ne pourront pas être atteints sans que tous les jeunes du monde acquièrent des compétences de base. Ils avancent trois constats : les différences de compétences expliquent les trois quarts des écarts de croissance de long terme entre pays ; au moins deux tiers des jeunes n’atteignent pas le niveau de base ; et l’atteinte de cet objectif accroîtrait le PIB mondial futur de 700 000 milliards de dollars d’ici la fin du siècle.',
        'Le premier point s’appuie sur la relation entre les résultats aux évaluations internationales (PISA, TIMSS) et la croissance du PIB par habitant entre 1960 et 2000 : les pays dont les élèves réussissent bien ont crû rapidement, et la durée de scolarité n’a plus d’effet une fois les acquis pris en compte. Les auteurs discutent la causalité : les tests antérieurs prédisent la croissance ultérieure, les dépenses supplémentaires n’améliorent pas systématiquement les acquis, et les pays dont les résultats progressent croissent ensuite plus vite.',
        'Le deuxième point repose sur un rassemblement des évaluations internationales et régionales. Le niveau de base est défini comme le niveau 1 de PISA. La part des jeunes qui ne l’atteignent pas dépasse 50 % dans 101 pays et 90 % dans 37 ; elle est d’un quart même dans les pays riches, de 94 % en Afrique subsaharienne et de 90 % en Asie du Sud. 62 % des élèves inscrits dans le secondaire n’acquièrent pas ces compétences : la scolarisation ne suffit pas, c’est la qualité de l’enseignement qui fait défaut.',
        'Le gain de 700 000 milliards de dollars représente cinq fois le PIB mondial annuel et 11 % du PIB futur actualisé. La pandémie a aggravé les retards, surtout pour les enfants pauvres et dans les pays en développement (jusqu’à deux ans de fermeture des écoles en Ouganda). Les auteurs recommandent de centrer les politiques sur les acquis : responsabilisation des établissements, choix de l’école, qualité des enseignants, rémunération des résultats, et création d’un test international régulier dans les pays du Sud.',
    ],
    'insp-cb3-2026#5': [
        'Ce document rassemble des témoignages recueillis par France Info en avril 2020, pendant le premier confinement, auprès de personnes qui envisagent de changer de vie après la crise sanitaire. Il ne s’agit pas d’une étude statistique mais d’un ensemble de récits individuels, utiles pour illustrer les aspirations nées du confinement.',
        'Chantal, 55 ans, soumise à des semaines de près de 50 heures de télétravail et à la pression de son employeur, pense démissionner pour créer une association d’accompagnement par la création artistique, et avancer son départ à la campagne avec son mari, quitte à perdre des revenus. Sophie, 39 ans, veut quitter son emploi pour s’occuper de ses deux filles et s’engager comme bénévole, en rupture avec l’idée que l’épanouissement passe nécessairement par le travail.',
        'Jean, 31 ans, dont l’épouse infirmière revient épuisée de l’hôpital, raconte avoir pris en charge les tâches domestiques et la « charge mentale » et entend conserver cette organisation. Nicolas, 36 ans, cadre toulousain confiné dans un gîte, envisage de quitter la ville pour un habitat partagé et autogéré. Clémentine, 34 ans, institutrice en Seine-Saint-Denis, se dit prête à quitter un métier qu’elle aime, faute de reconnaissance et de moyens, pour vivre à la campagne.',
        'Ensemble, ces récits illustrent plusieurs thèmes du sujet : remise en cause du rapport au travail, tentation de la démission, recherche d’un meilleur équilibre entre vie professionnelle et vie familiale, aspiration à quitter les grandes villes et à consommer autrement. Leur portée doit être relativisée par les données des autres documents du dossier.',
    ],
    'insp-cb3-2026#6': [
        'Dans ces extraits de la <em>Revue de l’OFCE</em>, Éric Heyer cherche à expliquer le dynamisme surprenant de l’emploi salarié en France depuis la crise sanitaire. Fin 2022, l’activité du secteur marchand non agricole ne dépassait son niveau d’avant-crise que de 1,2 %. Compte tenu de la tendance de productivité observée auparavant (0,9 % par an), l’emploi salarié marchand aurait dû reculer d’environ 1,6 %, soit plus de 270 000 postes ; il a au contraire progressé de près de 800 000 (+4,6 %) en trois ans. L’écart dépasse donc un million d’emplois.',
        'L’auteur avance trois explications : une durée du travail par salarié restée inférieure à son niveau d’avant-crise, qui réduit la productivité apparente ; l’essor de l’apprentissage depuis 2019 ; et les aides massives aux entreprises, qui ont pu encourager la rétention de main-d’œuvre et maintenir en vie des entreprises qui auraient dû faire faillite, comme le suggère le très faible nombre de défaillances. Faute de données sectorielles sur les aides (prêts garantis par l’État par exemple), il propose d’en mesurer l’effet à travers les défaillances et créations d’entreprises, intégrées à des équations de demande de travail.',
        'Le document souligne aussi que l’écart touche tous les secteurs, y compris l’industrie, où l’emploi a progressé alors que l’activité était encore 7 % inférieure à son niveau de fin 2019. Il rappelle enfin que les deux sources de l’INSEE divergent : les comptes nationaux trimestriels indiquent une hausse de moins d’un million de salariés en trois ans, l’estimation Flash de plus de 1,1 million, l’écart portant surtout sur les services marchands.',
        'Pour le sujet, le texte permet de nuancer l’idée d’un désengagement massif vis-à-vis du travail : l’emploi a fortement progressé, mais au prix d’un recul de la productivité dont les causes sont en partie conjoncturelles et liées aux politiques publiques.',
    ],
    'insp-cb3-2026#7': [
        'Ce communiqué de l’Organisation mondiale de la santé (OMS) et de l’Organisation internationale du Travail (OIT), publié en février 2022, présente une note de synthèse commune sur le télétravail sûr et sain. Il part du constat que la pandémie a fait basculer très rapidement une grande partie des travailleurs vers le travail à distance et que cette évolution, accélérée aussi par la transformation numérique, va durer.',
        'Le rapport recense les avantages du télétravail : meilleur équilibre entre vie professionnelle et vie personnelle, horaires plus souples, possibilité d’activité physique, moins de trajets, de trafic et de pollution. Il peut aussi accroître la productivité et réduire les coûts de fonctionnement des entreprises. Mais, sans organisation ni accompagnement, il comporte des risques : isolement, épuisement professionnel, dépression, violences domestiques, troubles musculo-squelettiques, fatigue oculaire, hausse de la consommation de tabac et d’alcool, sédentarité et prise de poids.',
        'Les responsables cités insistent sur le fait que le bilan dépend de la coopération entre gouvernements, employeurs, travailleurs et services de santé au travail. Pour l’OIT, le télétravail, surtout partiel, devrait se développer après la pandémie, ce qui offre l’occasion d’adopter de nouvelles normes.',
        'Les recommandations portent sur l’équipement des télétravailleurs, l’information et la formation aux risques psychosociaux, la formation des cadres au management à distance, l’instauration d’un droit à la déconnexion et de jours de repos suffisants, et un soutien ergonomique et psychologique des services de santé au travail, y compris par la télésanté. Le document éclaire la dimension sanitaire et organisationnelle des transformations du travail.',
    ],
    'insp-cb3-2026#8': [
        'Ces extraits d’une enquête de l’Institut Montaigne consacrée aux Français au travail portent sur le télétravail, présenté comme la principale rupture par rapport au monde d’avant la crise sanitaire. Fin 2022, 40 % des travailleurs déclarent télétravailler au moins occasionnellement (39 % des salariés, 55 % des indépendants), contre 7,4 % en 2017 selon l’INSEE. Le télétravail régulier, au moins un jour par semaine, concerne 33 % des travailleurs, contre 3 % cinq ans plus tôt.',
        'La pratique s’est diffusée dans toutes les catégories, mais reste très inégale : 66 % des cadres et professions intellectuelles supérieures télétravaillent au moins occasionnellement, et 60 % des travailleurs en restent exclus. Son intensité a augmenté, à 2,7 jours par semaine en moyenne pour les télétravailleurs réguliers, contre environ 2,2 en 2017.',
        'Les télétravailleurs jugent son effet positif sur la vie familiale, la vie professionnelle, l’efficacité et l’autonomie. L’étude ne trouve pas de lien entre télétravail et sentiment de charge de travail ou de charge psychique excessive, mais la satisfaction se dégrade au-delà de trois jours par semaine. Elle rappelle une étude de l’INSEE de 2019 : les cadres télétravaillant deux jours ou plus étaient plus souvent en arrêt maladie (50 % contre 30 %). Il existerait ainsi un « optimum » entre deux et trois jours par semaine.',
        'Une forte minorité estime que le télétravail allonge son temps de travail, sans que cela apparaisse dans les durées déclarées, ce que les auteurs attribuent à l’éclatement des horaires. Ils appellent à approfondir l’étude de ses effets sur la santé et l’absentéisme.',
    ],
    'insp-cb3-2026#11': [
        'Ces extraits du <em>Rapport mondial sur les salaires 2022-23</em> de l’Organisation internationale du Travail replacent l’évolution des salaires dans un contexte de crises simultanées : pandémie, guerre en Ukraine à partir de février 2022 et flambée du coût de la vie. Le FMI a successivement abaissé sa prévision de croissance mondiale pour 2022, de 3,6 % en avril à 3,2 % en juillet, et anticipait un ralentissement en 2023. L’emploi a rebondi au deuxième trimestre 2022, au-delà de son niveau d’avant-crise dans certains pays riches, mais restait environ 2 % en dessous dans les pays à revenu faible ou intermédiaire.',
        'L’inflation mondiale devait atteindre 8,8 % fin 2022, puis 6,5 % en 2023 et 4,1 % en 2024. Faute d’indexation suffisante, les salaires réels ont reculé au premier semestre 2022 : la baisse est de 1,4 % hors Chine ; dans les pays du G20, elle atteint 2,2 % dans les économies avancées, tandis que la croissance reste positive (0,8 %) dans les économies émergentes. Les salaires minimums ont également baissé en termes réels dans plusieurs pays, dont l’Espagne, les États-Unis et le Royaume-Uni, ce qui frappe particulièrement les travailleurs faiblement rémunérés.',
        'Le rapport mesure aussi l’évolution de la masse salariale réelle totale, qui intègre les pertes d’emploi et d’heures. Sur 28 pays, elle a diminué en 2020 dans 20 d’entre eux, de 1 à 26 % ; la baisse moyenne de 6,2 % équivaut à trois semaines de salaire par salarié. Sur 2020 et 2021, la perte cumulée représente six semaines de salaire. Elle a été plus forte dans les pays à revenu faible ou intermédiaire que dans les pays riches, où le chômage partiel et les subventions salariales ont protégé l’emploi et les salaires nominaux.',
        'Pour le sujet, le document montre que la dégradation du pouvoir d’achat est un facteur central de la relation au travail après la crise, et que les dispositifs de maintien dans l’emploi ont joué un rôle protecteur.',
    ],
})

RESUMES_DOC.update({
    'insp-cb4-2026#4': [
        'Cet article d’INRAE rappelle d’abord que le « revenu agricole » est difficile à mesurer : les agriculteurs sont des indépendants dont la rémunération dépend de la trésorerie de l’exploitation, et il faut distinguer le résultat économique de l’exploitation, la rémunération du chef d’exploitation et le revenu de son ménage. Un point fait consensus : la très forte dispersion des revenus.',
        'Entre 2010 et 2022, le résultat courant avant impôts (RCAI) moyen s’élève à 32 000 euros par équivalent temps plein non salarié, en euros de 2022. Les 20 % d’exploitations les moins performantes sont sous 6 100 euros, les 20 % les plus performantes au-dessus de 54 100 euros. Les élevages de ruminants ont les revenus les plus faibles (20 200 euros en bovins viande), les grandes cultures les plus élevés (56 300 euros), avec de fortes variations annuelles : en 2016, les céréaliers sont tombés au niveau des éleveurs. Les écarts sont aussi importants au sein de chaque filière, viticulture comprise.',
        'Le résultat dépend surtout de la productivité du travail, de l’efficience dans l’usage des intrants et de l’endettement : environ 15 % des exploitations seraient structurellement très fragiles, cumulant faible productivité, faible efficience et forte dette.',
        'Les aides directes de la PAC sont décisives : 33 700 euros par an et par exploitation en moyenne sur 2020-2022, soit 64 % du RCAI. Leur poids va de 22 % en maraîchage à 65 % en bovins lait, 78 % en grandes cultures et 210 % en bovins viande, où le résultat serait négatif sans elles. Le lien entre aides et taille s’affaiblit au fil des réformes : en grandes cultures, l’aide atteint 326 euros par hectare sous 50 hectares, contre 250 euros au-delà de 200 hectares. Un encadré présente enfin les indicateurs de revenu (excédent brut d’exploitation, RCAI, revenu disponible).',
    ],
    'insp-cb4-2026#6': [
        'Ce document pédagogique du collectif Pour une autre PAC présente la politique agricole commune. Créée en 1962 pour accroître la production et nourrir l’Europe d’après-guerre, elle reposait sur trois outils : taxes à l’importation, prix garantis aux agriculteurs et restitutions aux exportations. L’objectif a été rapidement atteint, puis dépassé, au prix d’une surproduction coûteuse, la PAC devenant le premier poste de dépense de l’Union.',
        'De nombreuses réformes, dont celle de 1992, ont modifié ses modes d’intervention et l’ont rendue compatible avec les règles de l’OMC. La PAC représente encore environ 40 % du budget européen. Elle compte deux piliers : le premier (un peu plus de 70 % de l’enveloppe en France) verse des aides directes à l’hectare, liées à la surface et non à ce qui est produit ni à la manière de produire ; le second, cofinancé par des fonds nationaux, soutient le développement rural, les zones défavorisées, l’installation et la transition environnementale. Le règlement sur l’organisation commune des marchés encadre les interventions en cas de crise et les échanges.',
        'La France, gérée par le ministère de l’Agriculture et en partie par les régions, est le premier bénéficiaire, avec environ 9 milliards d’euros par an. Le document donne des chiffres clefs : 72 % du budget français consacré aux aides directes, 63 hectares de taille moyenne des fermes, des aides représentant 77 % du revenu des agriculteurs en moyenne entre 2010 et 2019, 82 % du budget européen captés par 20 % des bénéficiaires, et une nouvelle PAC entrée en vigueur au 1er janvier 2023.',
        'Pour le sujet, le texte permet de discuter l’efficacité et l’équité de la PAC : dépendance des revenus aux aides, concentration des soutiens sur les grandes exploitations, et faiblesse de la conditionnalité aux pratiques.',
    ],
    'insp-cb4-2026#7': [
        'Publié pendant les manifestations agricoles de janvier 2024, cet article des <em>Échos</em> rassemble les chiffres qui éclairent la colère des agriculteurs, alors que la FNSEA annonce une mobilisation durable.',
        'Les revenus reculent : après deux années de forte hausse, la valeur ajoutée au coût des facteurs par actif baisse de 9 % en 2023 selon l’INSEE, qui parle de « rupture ». En 2018, le revenu disponible moyen des ménages agricoles atteignait 52 400 euros, mais un tiers seulement provenait de l’activité agricole (17 700 euros), le reste venant des salaires du conjoint, d’activités annexes ou du patrimoine ; 18 % des membres de ces ménages vivent sous le seuil de pauvreté, contre 13 % pour les ménages ayant des revenus d’activité.',
        'La profession se réduit et vieillit : les agriculteurs exploitants sont passés de 7,1 % de l’emploi en 1982 à 1,5 % en 2019 (400 000 personnes) ; 55 % ont 50 ans ou plus et ils déclarent 55 heures de travail hebdomadaire, contre 37 en moyenne. Le recensement de 2020 compte environ 389 800 exploitations en métropole, 100 000 de moins qu’en 2010, plus grandes de 14 hectares en moyenne.',
        'Enfin, l’effet ciseau entre prix et coûts pèse sur les marges : en 2023, le volume produit augmente de 2,9 % mais les prix baissent de 3,7 %, sous l’effet de la chute des cours des céréales (–28,4 % attendus après deux années de hausse), tandis que les prix des productions animales montent. Le prix des intrants a bondi de 22 % en 2022 (aliments du bétail +24,6 %, engrais +79 %, énergie +40 %) et continue de croître en 2023.',
    ],
    'insp-cb4-2026#8': [
        'Ces lignes reprennent le résumé d’une recherche universitaire québécoise consacrée aux fermes de groupe de la région du Saguenay–Lac-Saint-Jean. L’auteur part d’une question : la stratégie de développement agricole de l’État dans les années 1970, qui visait à rapprocher l’agriculture du modèle industriel, se retrouve-t-elle dans l’organisation réelle de ces fermes regroupant plusieurs exploitants ?',
        'Pour y répondre, il compare le discours de l’État et le fonctionnement des fermes de groupe selon trois critères : la main-d’œuvre agricole, la répartition des tâches et le mode de prise de décision.',
        'Il conclut à la coexistence de deux logiques, présentes à la fois dans le discours public et dans les exploitations : une logique empirique, fondée sur l’usage, l’expérience et l’initiative personnelle, et une logique entrepreneuriale, fondée sur des méthodes de gestion, de rémunération, de décision et de division du travail présentées comme rationnelles.',
        'L’agriculture de groupe apparaît ainsi comme un double mouvement d’assimilation au modèle industriel et de résistance de la structure familiale. Le document, bref, illustre pour le sujet le rôle de l’État dans la modernisation des structures agricoles et les formes collectives d’organisation de la production.',
    ],
    'insp-cb4-2026#9': [
        'Cette page du syndicat Jeunes Agriculteurs présente les aides à l’installation, en partant du constat que le capital de départ est souvent un frein pour devenir chef d’exploitation.',
        'Au titre de la PAC, le « top-up jeune » revalorise les droits à paiement de base d’environ 90 euros par hectare sur les 34 premiers hectares, soit environ 3 000 euros par an pendant les cinq premières années, pour les moins de 40 ans titulaires au moins du baccalauréat. La dotation jeune agriculteur (DJA) est une aide de trésorerie versée en deux fois (80 % la première année, 20 % la cinquième), dont le montant varie selon la zone et est modulé selon le projet (installation hors cadre familial, agroécologie, création de valeur et d’emplois, coût de reprise) ; en installation progressive, elle est versée en trois fois sous condition de revenu.',
        'Les bénéficiaires de la DJA ont droit à des avantages fiscaux : abattement de 100 % sur le bénéfice imposable l’année de versement, puis de 75 % les quatre années suivantes sous un plafond de bénéfice, et dégrèvement de 50 % de la taxe foncière sur le non-bâti, que les communes peuvent compléter. Les conditions d’éligibilité portent sur l’âge (moins de 40 ans), la capacité professionnelle, la taille économique de l’exploitation et un plan d’entreprise visant un revenu compris entre un et trois SMIC.',
        'S’y ajoutent des exonérations dégressives de cotisations sociales pendant cinq ans (de 65 % à 15 %), un livret d’épargne dédié proposé par le Crédit agricole et le financement participatif (plateforme MiiMOSA). Le document illustre les politiques de renouvellement des générations en agriculture.',
    ],
    'insp-cb4-2026#10': [
        'Dans ces extraits de la <em>Revue Tiers Monde</em>, Pierre Berthelier et Anna Lipchitz s’interrogent sur le lien entre agriculture et développement. Ils partent de la théorie du surplus de Lewis (1954) : dans une économie duale, le secteur agricole traditionnel dispose d’une main-d’œuvre excédentaire à productivité marginale nulle, que l’industrie peut employer au salaire de subsistance en dégageant des profits réinvestis, jusqu’à absorption du surplus. Les gains de productivité agricole, combinés à la loi d’Engel, réduisent les prix alimentaires et reportent la demande vers l’industrie.',
        'Cette transition suppose un transfert continu mais non excessif de ressources de l’agriculture vers l’industrie. Les auteurs rappellent les cas où il a pris la forme d’une ponction brutale (Union soviétique, Chine, Algérie, Inde), au prix de crises agricoles profondes, et notent qu’au Nord, l’agriculture devenue marginale est au contraire soutenue, avec des distorsions que seul le découplage des aides limite. Ils discutent les limites du modèle : saisonnalité du travail, activités rurales non agricoles, rôle des revenus de l’émigration.',
        'L’analyse empirique porte sur une cinquantaine de pays entre 1970 et 2000. L’écart entre poids de l’agriculture dans l’emploi et dans le PIB est faible au Nord, mais élevé en Chine, en Inde, au Vietnam ou en Thaïlande, qui disposent encore d’un réservoir de main-d’œuvre peu productive. Une étude économétrique sur la Thaïlande (1951-1995) montre que l’accumulation de capital physique explique environ 68 % du déclin relatif de l’agriculture sur longue période, mais qu’entre 1951 et 1980 la taxation de l’agriculture en expliquait 62 %.',
        'Les auteurs établissent enfin un lien significatif entre rythme de la transition agricole et croissance du PIB par tête, qui soutient le schéma de Rybczynski (accumulation du capital) plus que celui de Lewis. Une régression simple associant la transition agricole et la scolarisation secondaire explique environ la moitié des écarts de croissance ; certains pays (Taïwan, Corée du Sud, Irlande) croissent plus vite que ne le prédit leur transition, d’autres (Afrique subsaharienne, Turquie, Maroc) moins vite.',
    ],
})

RESUMES_DOC.update({
    'insp-cb2-2025#6': [
        'Cet article des Décodeurs du <em>Monde</em>, publié à l’ouverture du Mondial de l’automobile d’octobre 2022, fait le point sur la place des voitures électriques en France. Le président de la République vient d’y réaffirmer l’objectif de 100 % de ventes électriques en 2035, de viser une production nationale d’un million de véhicules électriques en 2027 puis de deux millions en 2030, et d’annoncer la hausse du bonus écologique de 6 000 à 7 000 euros pour la moitié la plus modeste des ménages.',
        'Les ventes ont nettement accéléré depuis 2020, au détriment des hybrides rechargeables : 162 106 voitures électriques neuves ont été immatriculées en 2021 et déjà plus de 140 000 sur les neuf premiers mois de 2022, contre 30 000 cinq ans plus tôt et 5 661 dix ans plus tôt. Leur part dans les immatriculations est passée de 1,5 % en 2018 à 12,7 % sur les trois premiers trimestres de 2022, et le président évoque 30 % d’ici mi-2027.',
        'Le parc reste en revanche dominé par les moteurs thermiques : sur 38,3 millions de voitures particulières, le diesel représente 57,45 % et l’essence 41,09 % ; les 244 863 voitures électriques ne pèsent que 0,64 % du parc, et les hybrides rechargeables 0,41 %.',
        'Pour la note, le document souligne l’écart entre la dynamique des ventes et l’inertie du parc, qui conditionne le rythme réel de la décarbonation des transports.',
    ],
    'insp-cb2-2025#7': [
        'Cette infographie de Statista compare les parts de marché des voitures 100 % électriques dans plusieurs pays au premier semestre 2022. Malgré les pénuries de composants, les ventes de véhicules électriques à batterie ont progressé de 24 % sur les cinq principaux marchés européens par rapport au premier semestre 2021, selon PwC, avec +56 % au Royaume-Uni et +29 % en France.',
        'La Norvège fait figure d’exception : 79 % des voitures neuves immatriculées y sont électriques. Viennent ensuite la Suède (plus de 26 %) et les Pays-Bas (20 %) ; la France se situe autour de 12 %. Hors d’Europe, la Chine dépasse 16 %, tandis que les États-Unis (4,8 %) et le Japon (1,3 %) restent en retrait.',
        'Le texte attribue le succès norvégien à un ensemble d’incitations (exonérations fiscales, péages gratuits, autres avantages), tout en jugeant le modèle difficile à transposer : il est très coûteux pour les finances publiques et repose sur un niveau de revenu parmi les plus élevés du monde, issu paradoxalement de la rente pétrolière.',
    ],
    'insp-cb2-2025#8': [
        'Cet article d’opinion du <em>Point</em>, rédigé pendant l’examen à l’Assemblée nationale du projet de loi Climat en avril 2021, critique vivement les mesures visant l’automobile. Il présente le texte comme une « inquisition verte » imposant un « diktat technologique » en faveur de l’électrique.',
        'La principale mesure visée prévoit qu’à partir de 2030, les voitures neuves émettant plus de 123 g de CO<sub>2</sub> par kilomètre (norme WLTP), c’est-à-dire la quasi-totalité des modèles thermiques non hybrides, ne pourront plus représenter que 5 % des ventes. L’auteur y voit une menace pour l’activité des usines françaises et l’emploi, et note que le diesel aurait pu respecter ce seuil s’il n’était pas déjà condamné au niveau européen.',
        'Il dénonce aussi l’extension des zones à faibles émissions aux agglomérations de plus de 150 000 habitants, soit 45 villes en 2025, l’obligation pour les véhicules utilitaires légers de s’y conformer dès 2030 (2040 pour les poids lourds) et le risque d’exclusion des véhicules de collection.',
        'L’article mentionne enfin les mesures d’accompagnement : prolongation jusqu’en 2025 des aides à l’installation de bornes de recharge, parkings relais avec stationnement vélo, et objectif de 70 % de véhicules à faibles émissions dans la flotte de l’État en 2027. Le document illustre les résistances sociales et industrielles à la transition du secteur.',
    ],
    'insp-cb2-2025#11': [
        'Cette page d’Engie présente les enjeux du recyclage des batteries de voitures électriques. Ces batteries pèsent en moyenne 300 kg, jusqu’à 600 kg pour les modèles les plus lourds, et contiennent des métaux critiques (lithium, cobalt, nickel, manganèse, cuivre). L’extraction du lithium est très consommatrice d’eau et polluante : le recyclage répond donc à un enjeu économique, réduire le coût des batteries et des véhicules, et à un enjeu environnemental.',
        'La réglementation européenne impose aux constructeurs de recycler les batteries depuis la directive 2006/66/CE, qui exige qu’au moins 50 % des matériaux soient recyclés. Le nouveau cadre, plus strict, impose de déclarer le contenu recyclé et des taux minimaux de métaux recyclés dans les batteries neuves (16 % pour le cobalt, 85 % pour le plomb, 6 % pour le lithium et le nickel), ainsi que des taux de récupération d’au moins 90 % pour le cobalt, le cuivre et le nickel et 80 % pour le lithium.',
        'En France, le code de l’environnement impose le recyclage et la collecte, et l’ADEME tient le registre national des piles et accumulateurs. Dans le cadre de France 2030 et de l’objectif de deux millions de véhicules électriques produits en 2030, l’État consacre un milliard d’euros à la production et au recyclage des métaux critiques ; le document cite les projets Veolia-Solvay (hydrométallurgie) et Mecaware-Verkor (6 000 à 8 000 tonnes de rebuts recyclés par an).',
    ],
    'insp-cb2-2025#12': [
        'Ces extraits des <em>Échos</em> portent sur les deux défis de la recharge des voitures électriques. Le premier est l’infrastructure : la France vient de franchir le cap des 100 000 points de recharge publics, avec retard sur l’objectif initial de fin 2022, ce qui la place au deuxième rang européen derrière les Pays-Bas et devant l’Allemagne. Au rythme de 3 000 à 4 000 bornes par mois, l’objectif de 400 000 points en 2030 paraît atteignable.',
        'Le retard porte surtout sur les copropriétés, lieu naturel de recharge nocturne pour les particuliers : malgré les aides existantes, elles hésitent par manque d’information ou crainte des coûts, et les énergéticiens commencent seulement à développer des offres.',
        'Le second défi tient à la batterie : l’allongement de l’autonomie suppose des batteries plus grosses, donc plus longues à recharger. Cet arbitrage entre autonomie et temps de recharge devient un argument central de concurrence entre constructeurs.',
    ],
    'insp-cb3-2025#6': [
        'Cet article des <em>Échos</em>, publié début 2023, recense les menaces qui pèsent sur les TPE et PME après une année 2022 où elles avaient bien résisté. La première est la flambée des coûts : malgré le bouclier tarifaire, l’amortisseur électricité et le guichet d’aide, le président de la CPME parle de « mur énergétique ». Les témoignages illustrent l’ampleur du choc : une facture d’électricité qui passe de 110 000 à 380 000 euros, des prix de revient en hausse de 10 à 20 %, des marges sacrifiées, des tarifs révisés tous les trois mois et des stocks constitués au détriment du remboursement des dettes.',
        'Le deuxième risque est le remboursement des prêts garantis par l’État : 40 milliards sur 143 milliards ont été remboursés, le taux de défaut avoisine 4,6 % selon la Banque de France, mais 9 % des entreprises craignent de ne pas pouvoir rembourser, et beaucoup le font en différant leurs investissements. La hausse des taux ne freine pas encore le crédit (encours en hausse de 8,6 % sur un an en octobre), mais certains dirigeants redoutent un durcissement, et les Urssaf ont repris leurs relances.',
        'Sur les salaires, les dirigeants disent ne pas pouvoir suivre l’inflation : les hausses envisagées se situent autour de 3 à 4,3 %, et une entreprise de propreté, après 13 % de hausses cumulées en dix-huit mois et une marge nette en recul, étale sa revalorisation. Enfin, les difficultés de recrutement restent fortes : plus de 372 000 emplois vacants au troisième trimestre 2022 selon la Dares, et plus de 90 % des dirigeants de PME interrogés par la CPME cherchent à recruter, au point de revaloriser fortement les salaires d’embauche.',
    ],
    'insp-cb3-2025#7': [
        'Ce communiqué de la CPME présente les résultats d’une enquête menée du 6 octobre au 10 novembre 2022 auprès de 2 566 dirigeants, dont 2 330 employeurs.',
        'Les difficultés de recrutement touchent 91 % des dirigeants qui cherchent à recruter. Elles tiennent d’abord au manque de candidats (79 %) et à l’inadéquation des profils (69 %), plus marginalement aux difficultés de logement (13 %). Pour y répondre, 67 % ont relevé le salaire à l’embauche, et un tiers déclare refuser des commandes faute de personnel. Le CDI n’est plus forcément recherché : 31 % des dirigeants se sont vu refuser un CDI proposé en fin de CDD, et 11 % (26 % dans l’hôtellerie-restauration) constatent une préférence des recrues pour le CDD.',
        'Face à l’inflation, la moitié des employeurs prévoient une hausse générale des salaires au 1er janvier 2023, d’au moins 3 % dans 55 % des cas, et 44 % envisagent de verser une prime de partage de la valeur. Les dirigeants rejettent en revanche à 68 % le projet de « dividende salarié ». Sur les réformes, 81 % approuvent la réduction de la durée d’indemnisation du chômage et 84 % jugent utile une réforme des retraites. Le document reflète le point de vue d’une organisation patronale.',
    ],
    'insp-cb4-2025#2': [
        'Ce guide de Nexity, groupe de promotion et de services immobiliers, retrace l’évolution des prix du logement en France sur dix ans. Selon l’INSEE, l’indice des prix des logements a progressé de près de 30 % entre 2013 et 2023 en France métropolitaine, tous types de biens confondus.',
        'À Paris, les prix au mètre carré ont augmenté de 29,9 % sur la période, le prix médian dépassant le seuil symbolique de 10 000 euros en 2020. Un tableau, non reproduit, présente les cinq villes où les prix de l’ancien ont le plus progressé.',
        'À l’inverse, Rouen, Marseille et Tours connaissent une relative stabilité : à Tours, le prix passe de 2 270 à 2 960 euros le mètre carré, tandis qu’à Marseille il reste quasiment inchangé, autour de 2 300 euros. Le document illustre l’hétérogénéité territoriale de la hausse des prix.',
    ],
    'insp-cb4-2025#3': [
        'Cette statistique de Statista reprend, d’après l’INSEE, l’indice des prix à la consommation du poste « logement, eau, gaz, électricité et autres combustibles », base 100 en 2015, de mars 2018 à avril 2023 ; le graphique n’est pas reproduit.',
        'L’indice passe de 105,6 en mars 2020 à 125,32 en avril 2023, soit une hausse d’environ 19 % en trois ans, qui traduit surtout la flambée des prix de l’énergie. La note précise que la suspension des relevés de prix en magasin entre le 16 mars et le 15 juin 2020 affecte la qualité des indices de ces mois. Le document sert à mesurer le poids croissant des dépenses de logement et d’énergie dans le budget des ménages.',
    ],
    'insp-cb4-2025#5': [
        'Cette note de conjoncture des Notaires de France porte sur le volume des ventes de logements anciens. À fin février 2023, il atteint 1 083 000 transactions sur douze mois. Après la période de hausse exceptionnelle qui a suivi la crise sanitaire, il se contracte depuis août 2021 et retrouve son niveau d’avant-crise.',
        'La baisse, d’environ 5,5 % sur un an depuis l’été 2022, s’est brutalement accélérée à –8,1 % fin février, ce que les notaires relient à un début d’année « profondément calme ». À ce rythme, le marché pourrait repasser sous le million de transactions à la fin de l’été. Les causes avancées sont l’inflation, la hausse des taux d’intérêt, le marasme du logement neuf et l’obligation de rénovation énergétique, dont le financement inquiète. Un graphique, non reproduit, retrace les volumes depuis 2003.',
    ],
    'insp-cb4-2025#9': [
        'Ces extraits de l’étude <em>Perspectives</em> de la Banque des Territoires (édition 2023) portent sur la situation financière et les capacités d’investissement du secteur HLM. Le parc social compte 5,6 millions de logements fin 2021, gérés surtout par des offices publics et des entreprises sociales pour l’habitat ; sa construction, financée principalement par des prêts de long terme de la Banque des Territoires, représente un peu plus d’un cinquième des mises en chantier et passe de plus en plus par la vente en l’état futur d’achèvement, ce qui le rend sensible au marché privé.',
        'La situation financière reste favorable en 2021 : l’autofinancement global atteint 19,3 % des loyers, son plus haut niveau depuis six ans, grâce aux ventes HLM, les fonds propres se renforcent et le potentiel financier atteint 1 790 euros par logement. Mais le choc inflationniste de 2022 crée un effet de ciseau : coûts de construction et de rénovation en forte hausse, recettes moins dynamiques, et charge de la dette accrue par la remontée du taux du livret A.',
        'Dans le scénario retenu (hypothèses arrêtées au 2 février 2023), les bailleurs pourraient porter la rénovation thermique jusqu’à 125 000 logements par an en 2026 et 2027, conformément à la stratégie nationale bas-carbone et à la loi Climat et résilience, mais au prix d’un renoncement à la construction : l’objectif de 100 000 logements neufs par an présenté en 2022 n’est plus finançable. À long terme, avec un livret A durablement relevé à 2 %, la production reculerait et les réhabilitations diminueraient après 2030, à politiques publiques constantes.',
    ],
    'insp-cb5-2025#1': [
        'Ce texte de <em>La Tribune</em> rapporte les analyses de spécialistes de l’économie de l’eau. Le professeur Hanemann souligne que l’eau est à la fois un bien public, acheminé par des infrastructures collectives, et un bien privé, consommé par chacun, ce qui complique sa tarification. Selon lui, le prix est une condition nécessaire mais non suffisante pour modifier les comportements : il faut combiner prix et quantités, et intégrer l’équité.',
        'Il cite le système qu’il a conçu pour Los Angeles : une tarification progressive selon le lieu de résidence (exposition au soleil) et la surface du logement, avec un volume de base peu coûteux et des tranches supérieures plus chères. L’eau reste ainsi abordable pour les petits consommateurs, tandis que les recettes tirées des gros consommateurs financent des investissements d’intérêt général ; la consommation a baissé dans la ville.',
        'Le document évoque aussi les contraintes subies, à travers l’exemple de Barcelone étudié par Kevin Grecksch : faute de pluie, la ville a dû recourir davantage à une usine de dessalement très consommatrice d’énergie, donc coûteuse, l’eau étant par ailleurs difficile à transporter, à la différence du pétrole ou du gaz.',
    ],
    'insp-cb5-2025#2': [
        'Cet article de <em>La Houille Blanche</em> synthétise les conclusions d’un colloque tenu en octobre 2015 sur les tensions liées à l’eau en Europe et dans le bassin méditerranéen d’ici 2050, dans le prolongement de travaux engagés depuis 2009 par plusieurs associations scientifiques et professionnelles. Il rappelle les usages concurrents de l’eau (alimentation, agriculture, industrie, hydroélectricité, navigation, écosystèmes) et les institutions anciennes de règlement des conflits, comme le tribunal des eaux de Valence.',
        'Les constats sont préoccupants. La pluviométrie devrait baisser de 20 à 50 % en Europe du Sud et en Méditerranée d’ici la fin du siècle ; au Maroc, elle est déjà passée de 580 à 400 mm par an depuis 1980. Les nappes sont surexploitées (à Marrakech, la nappe a baissé de 18 mètres en 24 ans), les débits d’été diminuent fortement (40 à 50 % en France au printemps et en été), et la population des rives sud et est de la Méditerranée doit passer de 235 à 420 millions d’habitants entre 2000 et 2050, alors que les eaux de surface pourraient reculer de 30 à 40 %.',
        'Les conséquences annoncées sont une réduction de l’eau disponible pour l’agriculture, un frein au développement industriel au Sud, une baisse de la production hydroélectrique (10 à 20 % sur le Rhône d’ici 2050), un exode rural accru, une dégradation de la qualité de l’eau et des tensions transfrontalières, comme entre la Turquie et ses voisins sur le Tigre et l’Euphrate. Les auteurs soulignent que les décisions sont souvent prises dans l’urgence, comme en Algérie après la crise de 2001.',
        'Parmi les mesures d’adaptation figurent le traitement et la réutilisation des eaux usées (Windhoek couvre ainsi un quart de ses besoins), le dessalement, dont le coût est tombé à environ 0,5 dollar par mètre cube (l’Algérie dispose d’une trentaine de stations), une agriculture plus économe et des réservoirs, ainsi que la lutte contre le gaspillage. Toutes ont un coût, qui suppose un consentement à payer.',
    ],
    'insp-cb5-2025#3': [
        'Dans ces extraits d’<em>Alternatives économiques</em>, Bénédicte Manier plaide pour une transformation profonde de la gestion de l’eau, en s’appuyant sur l’alerte de l’ONU selon laquelle le monde pourrait perdre 40 % de ses réserves hydriques d’ici 2030 faute de changement radical.',
        'L’agriculture est présentée comme la clef, puisqu’elle utilise environ 70 % de l’eau consommée dans le monde. Remplacer les cultures les plus gourmandes ne suffit pas : il faut remettre en cause le modèle intensif et développer l’agriculture biologique, la permaculture et l’agroforesterie, qui protègent les nappes, régénèrent les sols, réduisent la pollution par les pesticides et améliorent l’infiltration ; le GIEC recommande leur extension.',
        'L’autrice insiste aussi sur les solutions locales et participatives, souvent traditionnelles : remise en service d’anciens canaux au Pérou, rénovation de réseaux d’irrigation en Espagne et au Nouveau-Mexique, retenues de pluie en Inde, où des groupes de femmes ont rendu 110 villages autonomes en eau. Elle conclut que collectivités et société civile ont un rôle décisif, d’autant que les décisions nationales, comme le dernier plan eau français, évitent de remettre en cause le modèle agricole dominant.',
    ],
    'insp-cb5-2025#4': [
        'Cet article de <em>National Geographic</em>, publié après la sécheresse de l’été 2022, montre que la crise de l’eau en Europe est plus grave qu’il n’y paraît, car elle touche aussi les eaux souterraines. Il s’ouvre sur la réapparition, dans l’Elbe asséchée, d’une « pierre de la faim » portant l’inscription « Si tu me vois, pleure ».',
        'L’hydrologue Jay Famiglietti et ses collègues ont analysé vingt ans de données des satellites GRACE, qui mesurent les variations du champ de gravité pour estimer les stocks d’eau. Entre 2002 et 2022, la plupart des aquifères européens, Scandinavie exceptée, perdent chaque année plus d’eau qu’ils n’en reçoivent : l’Europe perdrait environ 84 gigatonnes d’eau par an, l’équivalent du lac Ontario. Selon les scientifiques de la Commission européenne, la sécheresse de 2022 a été la pire depuis 500 ans.',
        'Le changement climatique et la surexploitation se renforcent mutuellement : face aux sécheresses, agriculteurs, industriels et villes pompent davantage et plus profondément, et les nappes ne se reconstituent plus. Marc Bierkens (Université d’Utrecht) estime que l’épuisement des eaux souterraines contribue pour 10 à 15 % à la hausse du niveau des mers.',
        'Les experts soulignent enfin les limites des données satellitaires, qui décrivent bien les grandes tendances mais pas la situation locale, indispensable à une gestion durable. Ils plaident pour une meilleure connaissance des aquifères et une gestion concertée des nappes transfrontalières.',
    ],
    'insp-cb5-2025#5': [
        'Cet extrait d’une enquête du <em>Monde diplomatique</em> porte sur la consommation d’eau des fabricants de semi-conducteurs de la région grenobloise, STMicroelectronics et Soitec, à Crolles. Leurs sites consomment 29 000 mètres cubes par jour : 75 % servent au lavage des plaques de silicium, qui exige une eau ultra-pure, le reste à la climatisation. Produire cette eau consomme beaucoup d’énergie : le site de ST a utilisé 516 GWh en 2021, l’équivalent de la consommation de 230 000 Français.',
        'La qualité exceptionnelle de l’eau de Grenoble, qui ne nécessite pas de traitement, explique en partie l’implantation de ces industriels. Mais la conduite construite par les collectivités pour acheminer l’eau des champs captants arrive à saturation malgré de nouveaux investissements. Le maire de Crolles souhaite la doubler, tandis que l’élue de la métropole chargée de l’eau juge impossible d’aller au-delà des volumes actuels, pour préserver une marge de sécurité.',
        'L’article relève aussi la pollution de la nappe phréatique de Grenoble par des plates-formes chimiques (chlorates, perchlorates, PFAS…), autorisées par des arrêtés préfectoraux successifs, au point de la rendre inutilisable, et des traces de polluants près d’un captage d’eau potable. Le document illustre les conflits d’usage entre industrie, besoins des habitants et protection de la ressource.',
    ],
    'insp-cb5-2025#6': [
        'Dans cet article d’un magazine de diffusion de la recherche, Stéphane Ghiotti et Anne Rivière-Honegger analysent la gestion de l’eau en France sous l’angle de la gouvernance, c’est-à-dire des formes de coordination entre acteurs publics et privés. Ils rappellent que la France, longtemps épargnée par les problèmes d’accès à l’eau, s’inquiète désormais de sa disponibilité et de sa qualité, comme en témoignent un rapport récent du Sénat et les Assises de l’eau.',
        'Ils retracent l’histoire des politiques de l’eau : maîtrise hygiéniste et sanitaire au XIXe siècle, « mission hydraulique » fondée sur les grands ouvrages jusqu’aux années 1960, puis passage à la notion de gestion. La loi de 1964 crée six bassins hydrographiques, avec comités de bassin et agences, consacre l’unité de la ressource et introduit les redevances fondées sur le principe pollueur-payeur. La loi de 1992 instaure la planification par les SDAGE et les SAGE.',
        'La directive-cadre européenne de 2000 fixe l’objectif de bon état écologique et encourage la participation du public ; la loi sur l’eau et les milieux aquatiques de 2006 rénove l’organisation institutionnelle, et les réformes récentes transfèrent aux intercommunalités la gestion des milieux aquatiques et de la prévention des inondations ainsi que l’eau et l’assainissement.',
        'Les auteurs distinguent la gouvernance, qui concerne les pouvoirs et les responsabilités, de la gestion, qui renvoie aux ressources, plans et actions. Ils décrivent une évolution vers une approche transversale, multi-acteurs et territorialisée à l’échelle du bassin versant.',
    ],
    'insp-cb5-2025#7': [
        'Cet article introductif d’un numéro de <em>L’Europe en formation</em> consacré à l’eau en présente les enjeux économiques, politiques et sociaux. L’eau est une ressource à part : vitale, omniprésente mais disponible en quantité fixe. Sur environ 1 300 millions de km³, l’essentiel est salé ou gelé ; le cycle de l’eau fournit un flux renouvelable dont seule une partie est accessible, et la ressource est très inégalement répartie : neuf pays détiennent 60 % de l’eau douce, tandis que la Chine et l’Inde se partagent 10 % de la ressource pour près d’un tiers de la population mondiale.',
        'La rareté vient surtout de la demande : croissance démographique, irrigation (surfaces irriguées doublées en 60 ans, eau agricole triplée), hausse des niveaux de vie et changement des régimes alimentaires. L’agriculture représente 70 % des prélèvements et 93 % de la consommation ; l’écart entre offre et demande pourrait atteindre 40 % en 2030. Le problème est aussi qualitatif : le manque d’accès à une eau saine fait environ 3,6 millions de morts par an.',
        'L’auteur conclut que l’accès à l’eau est d’abord un problème de gestion d’une ressource rare et de développement, et non une fatalité : le Népal, riche en eau, est mal desservi, tandis que Singapour, en fort stress hydrique, gère efficacement sa ressource. De même, les « guerres de l’eau » trouvent leur origine ailleurs que dans l’eau elle-même. Reconnaître l’eau comme bien économique (conférence de Dublin, 1992) n’empêche pas d’en garantir l’accès comme droit humain.',
        'Il distingue deux types de solutions. Côté offre : stockage, meilleure gestion des nappes, recyclage, lutte contre la pollution, transferts entre bassins, dessalement encore coûteux. Côté demande : hausse de la productivité de l’eau, notamment par l’irrigation dans l’agriculture (l’industrie crée en moyenne 70 fois plus de valeur par litre), tarification (l’eau n’est facturée qu’à 10 à 50 % des coûts d’exploitation), droits d’usage négociables (bassin Murray-Darling en Australie), échanges d’« eau virtuelle » et suppression des subventions. Il insiste enfin sur la coopération pour les bassins transfrontaliers, la gestion intégrée à l’échelle des bassins, le besoin d’investissement (22 600 milliards de dollars d’ici 2030), le rôle encadré des opérateurs privés et l’implication des acteurs locaux, dans la lignée des travaux d’Elinor Ostrom.',
    ],
})


# Documents signalés « non reproduits » ou vides (19/12/2026) : résumés à partir de l'original
RESUMES_DOC.update({
    'insp-cb2-2025#13': [
        'Cette note d’analyse de France Stratégie (n° 115, novembre 2022), rédigée par Alice Robinet et Maxime Gérardin, chiffre à l’aide de cas types le coût de la voiture électrique pour les ménages et pour les finances publiques, au moment où l’Union a décidé la fin des ventes de voitures thermiques neuves en 2035. Elle rappelle que les transports, environ 30 % des émissions françaises en 2021, restent le seul secteur dont les émissions dépassent leur niveau de 1990, et que l’électrique ne représentait que 9,8 % des ventes de voitures neuves en 2021.',
        'Le constat central est celui d’un surcoût à l’achat élevé mais compensé à l’usage. Pour une citadine (segment B), le surcoût atteint environ 16 000 euros avant aides et 7 200 euros après aides pour un ménage intermédiaire ou aisé, tandis que l’usage fait économiser environ 1 200 euros par an (énergie et entretien), avec une essence à 1,70 euro le litre et une électricité à 0,186 euro le kWh. Sans aides, le surcoût d’une citadine n’est amorti qu’en treize ans environ ; avec les aides, en moins de six ans, et immédiatement pour un modèle d’entrée de gamme acheté par un ménage très modeste ou pour un SUV compact, dont le surcoût (environ 10 000 euros) est presque entièrement couvert par le bonus et le malus.',
        'La note détaille les aides : bonus écologique de 6 000 euros en juillet 2022, ramené à 5 000 euros en 2023, prime à la conversion (jusqu’à 5 000 euros pour les ménages très modestes), seule aide modulée selon le revenu, et aide de 300 euros à l’installation d’une borne. Elles couvrent de 50 à 100 % du surcoût. Leur coût par tonne de CO2 évitée est élevé : environ 300 euros la tonne du point de vue de l’État sur une durée de vie de seize ans, chiffre présenté comme un minorant.',
        'La recharge et l’occasion restent des freins. La France comptait environ 70 000 points de recharge publics fin septembre 2022, soit 8 points pour 100 véhicules électriques contre 69 aux Pays-Bas ; la recharge rapide coûte trois à quatre fois plus cher qu’à domicile, et les parkings collectifs sont des « zones blanches ». Les ménages modestes achètent surtout d’occasion (73 % pour le premier quintile), alors que les voitures électriques ne forment qu’environ 1 % du parc.',
        'Les auteurs recommandent de cibler le bonus sur les petits véhicules en le définissant selon la taille ou le poids plutôt que le prix, de renforcer le malus et de l’étendre au poids des voitures électriques, de créer une location sociale de petits modèles pour les ménages modestes, de donner de la visibilité sur le prix de l’électricité et le maillage des bornes, et d’accompagner les ménages contraints par les zones à faibles émissions.',
    ],
    'insp-cb3-2025#9': [
        'Ce rapport d’étape du comité de suivi et d’évaluation des mesures de soutien financier aux entreprises, présidé par Benoît Cœuré et publié par France Stratégie en avril 2021, dresse un premier bilan de dix-sept dispositifs, dont quatre principaux, sans formuler encore de recommandations. Ces quatre mesures mobilisaient 206 milliards d’euros à la fin de mars 2021, soit environ 9 % du PIB : 135 milliards de prêts garantis par l’État, 29,8 milliards d’allocations d’activité partielle, 21,4 milliards engagés au titre du fonds de solidarité, dont 6,8 milliards versés, et des reports de cotisations dont ont bénéficié 2,4 millions d’entreprises.',
        'Le rapport montre que les aides ont préservé la trésorerie : grâce aux prêts garantis, à la baisse de l’investissement et des dividendes, la trésorerie et l’endettement brut ont augmenté ensemble, l’endettement net des sociétés non financières ne progressant que de 17 milliards d’euros en 2020. Il rappelle cependant que les entreprises françaises étaient déjà très endettées (73 % du PIB fin 2019, contre 41 % en Allemagne) et que leur taux de marge a reculé de 33 % à 29 % sur les trois premiers trimestres de 2020. La Banque de France estimait alors entre 4,5 et 6 % la part des prêts garantis qui ne seraient pas remboursés.',
        'Les défaillances d’entreprises ont paradoxalement baissé de 38 % en 2020. Selon une étude de la direction générale du Trésor citée par le comité, la part d’entreprises insolvables n’aurait augmenté que de 3 points grâce aux aides, contre 8 points sans elles, et de 12 % au lieu de 30 % dans l’hébergement-restauration. Ce secteur, qui emploie environ 5 % des salariés du privé, a reçu 24 % des heures d’activité partielle et 33 % du fonds de solidarité.',
        'Le comité relève enfin des différences de recours selon la taille : les très petites entreprises ont concentré 56 % des reports de cotisations, mais 46 % des entreprises sans salarié n’ont recouru à aucune aide, et le moindre recours des entreprises les plus fragiles « reste à expliquer ». Pour le sujet, le document permet d’apprécier l’efficacité des aides d’urgence et les risques de leur sortie : endettement accru, défaillances différées et ciblage imparfait.',
    ],
    'insp-cb4-2025#11': [
        'Ce document est l’extrait du projet annuel de performances de la mission « Cohésion des territoires », annexé au projet de loi de finances pour 2023, consacré au programme 109 « Aide à l’accès au logement ». Ce programme finance pour l’essentiel les aides personnelles au logement, c’est-à-dire l’aide personnalisée au logement et les allocations de logement familiale et sociale, versées sous condition de ressources aux locataires et à certains accédants.',
        'Les crédits demandés pour 2023 s’élèvent à 13,37 milliards d’euros, en hausse de 2,2 % par rapport aux 13,08 milliards de la loi de finances pour 2022, et devaient atteindre 13,8 milliards en 2024 puis 14 milliards en 2025. Les aides au logement représentent au total 16,3 milliards d’euros en 2023, dont 13,4 milliards financés par le budget de l’État, le reste provenant des cotisations des employeurs.',
        'Le document rappelle les réformes récentes : depuis janvier 2021, les aides sont calculées sur les revenus les plus récents, réévalués chaque trimestre, ce qui a réduit la dépense ; face à l’inflation, les paramètres du barème ont été revalorisés par anticipation au 1er juillet 2022 ; les conditions d’octroi ont été adaptées pour les familles ukrainiennes accueillies en 2022.',
        'L’indicateur de performance principal est le taux d’effort net médian des ménages aidés, c’est-à-dire la part de leurs ressources consacrée au logement après aides : 18,5 % en 2020, 20,0 % en 2021, avec une cible de 19,9 % pour 2023 à 2025. Il varie fortement selon le parc, 11,2 % dans le logement social contre 25,4 % dans le parc locatif privé en 2022, ce qui éclaire le rôle du logement social et les limites des aides personnelles face à la hausse des loyers.',
    ],
})

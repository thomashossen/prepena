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
    # FIN
]

_RES = [(re.compile(m), p) for m, p in RESUMES]


def resume_long(ref):
    """Paragraphes du résumé long d'un document, ou None."""
    ref = re.sub('[\u00a0\u202f]', ' ', ref or '')
    for m, p in _RES:
        if m.search(ref):
            return p
    return None

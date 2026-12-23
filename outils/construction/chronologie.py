"""Chronologie (étape 6, 17 décembre 2026) : frise en six couloirs et huit périodes.

Chaque événement : a (année, négative avant notre ère), d (date affichée), c (couloir), t (titre court),
x (deux phrases en LaTeX, source intégrée à la phrase), p (page du cours), aut (fiche auteur), ess (indispensable).
Les événements viennent du cours, où ils sont sourcés ; pour la pensée économique, la source est l'œuvre elle-même."""

COULOIRS = [
    ('pensee', 'Pensée économique'),
    ('crises', 'Crises et grands faits'),
    ('monnaie', 'Monnaie et finance internationales'),
    ('commerce', 'Commerce et construction européenne'),
    ('france', 'France : politique économique'),
    ('techniques', 'Techniques, entreprises, environnement'),
]

PERIODES = [
    (-500, 1776, 'Avant 1776'),
    (1776, 1870, '1776-1870'),
    (1870, 1914, '1870-1914'),
    (1914, 1945, '1914-1945'),
    (1945, 1973, 'Trente Glorieuses'),
    (1973, 1990, '1973-1990'),
    (1990, 2008, '1990-2007'),
    (2008, 2027, 'Depuis 2008'),
]

E = []


def ev(a, c, t, x, p='', aut='', ess=False, d=None):
    # la partie décimale de a ne sert qu'à ordonner les événements d'une même année : jamais affichée (demande de l'auteur, 17 décembre 2026, 23 h 25)
    E.append({'a': a, 'd': d or str(int(a)), 'c': c, 't': t, 'x': x, 'p': p, 'aut': aut, 'ess': ess})


# ====================================================================== pensée économique
ev(1615, 'pensee', 'Montchrestien et l’« économie politique »',
   r"\cite{Montchrestien1615} forge l'expression d'\og économie politique\fg{} et recommande de protéger les manufactures nationales. Le mercantilisme français y trouve l'un de ses premiers exposés.",
   '6.1.2.1')
ev(1752, 'pensee', 'Hume et l’ajustement par les flux d’espèces',
   r"\cite{Hume1752} montre que l'entrée d'or dans un pays excédentaire y fait monter les prix et réduit ses exportations. Ce mécanisme ruine l'objectif mercantiliste d'accumuler durablement du métal précieux.",
   '6.1.2.1')
ev(1758, 'pensee', 'Le Tableau économique de Quesnay',
   r"Dans le \emph{Tableau économique}, \cite{Quesnay1758} représente la circulation des richesses entre la classe productive, les propriétaires et la classe stérile. La physiocratie y fonde l'idée que seule la terre dégage un produit net.",
   '1.1.1.1', 'francois-quesnay', True)
ev(1768, 'pensee', 'Turgot et les rendements décroissants',
   r"Dans ses \emph{Observations sur le mémoire de M. de Saint-Péravy}, \cite{Turgot1768} décrit les rendements décroissants des avances faites à la terre. L'intuition sera au cœur de l'économie classique anglaise.",
   '1.1.1.2', 'anne-robert-jacques-turgot')
ev(1776, 'pensee', 'La Richesse des nations d’Adam Smith',
   r"\cite{Smith1776} explique la richesse par la division du travail et l'étendue du marché, et décrit la coordination des intérêts privés par la concurrence. L'ouvrage fonde l'économie politique classique.",
   '1.1.1.2', 'adam-smith', True)
ev(1798, 'pensee', 'Malthus et le principe de population',
   r"\cite{Malthus1798} oppose la croissance géométrique de la population à la croissance arithmétique des subsistances. La misère y apparaît comme le frein qui ramène la population à ses moyens d'existence.",
   '1.1.1.2', 'thomas-robert-malthus', True)
ev(1817, 'pensee', 'Ricardo : rente, répartition et avantage comparatif',
   r"Dans ses \emph{Principes}, \cite{Ricardo1817} expose la rente différentielle et la tendance à la baisse du taux de profit. Il y démontre aussi, sur l'exemple du drap et du vin, le principe de l'avantage comparatif.",
   '1.1.1.2', 'david-ricardo', True)
ev(1819, 'pensee', 'Sismondi et les crises de surproduction',
   r"Dans ses \emph{Nouveaux principes d'économie politique}, \cite{Sismondi1819} soutient que la concurrence et la faiblesse des salaires peuvent provoquer des crises générales de surproduction. Il rompt ainsi avec l'optimisme de la loi des débouchés.",
   '1.1.1.2', 'jean-de-sismondi')
ev(1841, 'pensee', 'List et la protection des industries naissantes',
   r"\cite{List1841} justifie une protection temporaire des industries naissantes, le temps qu'elles rattrapent les concurrents plus avancés. L'argument nourrit le protectionnisme éducateur allemand et américain.",
   '6.2.1.2')
ev(1848, 'pensee', 'Les Principes de John Stuart Mill',
   r"Dans ses \emph{Principles of Political Economy}, \cite{Mill1848} complète la théorie ricardienne de l'échange par la demande réciproque. Il y juge l'état stationnaire souhaitable une fois les besoins essentiels couverts.",
   '6.1.2.2', 'john-stuart-mill')
ev(1848, 'pensee', 'Le Manifeste du parti communiste',
   r"\cite{MarxEngels1848} présentent l'histoire comme celle de la lutte des classes et annoncent le renversement de la bourgeoisie par le prolétariat. Le texte est publié à la veille des révolutions de 1848.",
   '1.2.3.2', 'karl-marx')
ev(1859, 'pensee', 'Marx, Contribution à la critique de l’économie politique',
   r"Dans la préface de la \emph{Contribution}, \cite{Marx1859} expose la conception matérialiste de l'histoire, où les rapports de production forment la base de la société. \emph{Le Capital} en développera l'analyse à partir de 1867.",
   '1.1.1.2', 'karl-marx', True)
ev(1862, 'pensee', 'Juglar et le retour périodique des crises',
   r"\cite{Juglar1862} établit, à partir des bilans bancaires et des prix, le retour périodique des crises commerciales. Le cycle d'environ dix ans portera son nom.",
   '5.2.2.2', 'clement-juglar')
ev(1871, 'pensee', 'Jevons, Menger et la révolution marginaliste',
   r"\cite{Jevons1871} et \cite{Menger1871} fondent la valeur sur l'utilité marginale, et non plus sur le travail. Avec Walras, ils ouvrent la révolution marginaliste.",
   '1.1.1.3', 'william-stanley-jevons', True)
ev(1873, 'pensee', 'Bagehot et le prêteur en dernier ressort',
   r"Dans \emph{Lombard Street}, \cite{Bagehot1873} recommande qu'en cas de panique la banque centrale prête largement, à taux élevé, contre de bonnes garanties. La règle reste la référence du prêteur en dernier ressort.",
   '5.2.3.1')
ev(1874, 'pensee', 'Walras et l’équilibre général',
   r"Dans les \emph{Éléments d'économie politique pure}, \cite{Walras1874} représente l'interdépendance de tous les marchés par un système d'équations. Le tâtonnement d'un crieur y conduit aux prix d'équilibre.",
   '3.2.2.1', 'leon-walras', True)
ev(1890, 'pensee', 'Les Principles of Economics de Marshall',
   r"\cite{Marshall1890} analyse l'équilibre partiel d'un marché par l'offre et la demande et distingue court et long terme. L'ouvrage installe la synthèse néoclassique dans l'enseignement.",
   '3.2.1.1', 'alfred-marshall', True)
ev(1893, 'pensee', 'Durkheim, De la division du travail social',
   r"\cite{Durkheim1893} oppose la solidarité mécanique des sociétés traditionnelles à la solidarité organique née de la division du travail. Il fonde l'analyse sociologique du lien social.",
   '1.2.3.1', 'emile-durkheim')
ev(1898, 'pensee', 'Wicksell : taux naturel et taux monétaire',
   r"\cite{Wicksell1898} distingue le taux d'intérêt naturel du taux pratiqué par les banques. L'écart entre les deux entretient un processus cumulatif de hausse ou de baisse des prix.",
   '5.2.2.2')
ev(1899, 'pensee', 'Veblen et la consommation ostentatoire',
   r"Dans \emph{The Theory of the Leisure Class}, \cite{Veblen1899} décrit la consommation ostentatoire des classes aisées, qui achètent pour signaler leur rang. Il fonde l'institutionnalisme américain.",
   '3.1.2.3', 'thorstein-veblen')
ev(1905, 'pensee', 'Weber, L’Éthique protestante et l’esprit du capitalisme',
   r"\cite{Weber1905} relie l'essor du capitalisme moderne à l'ascétisme du protestantisme puritain. L'ouvrage illustre sa méthode compréhensive.",
   '1.2.3.1', 'max-weber')
ev(1911, 'pensee', 'Fisher et la théorie quantitative de la monnaie',
   r"Dans \emph{The Purchasing Power of Money}, \cite{Fisher1911} formule l'équation des échanges $MV = PT$. À vitesse et volume des transactions donnés, la quantité de monnaie détermine le niveau des prix.",
   '4.1.1.2', 'irving-fisher')
ev(1911, 'pensee', 'Taylor et l’organisation scientifique du travail',
   r"\cite{Taylor1911} propose de décomposer les tâches, de les chronométrer et de rémunérer au rendement. L'organisation scientifique du travail inspire la production de masse.",
   '2.1.1.1', 'frederick-winslow-taylor')
ev(1911, 'pensee', 'Schumpeter, Théorie de l’évolution économique',
   r"\cite{Schumpeter1911} fait de l'entrepreneur innovateur le moteur du développement économique. Le crédit bancaire lui permet de détourner les ressources vers des combinaisons nouvelles.",
   '5.4.1.1', 'joseph-schumpeter', True)
ev(1916, 'pensee', 'Fayol et l’administration industrielle',
   r"\cite{Fayol1916} définit les fonctions de l'administration : prévoir, organiser, commander, coordonner et contrôler. Il fonde avec Taylor l'école classique des organisations.",
   '2.1.1.1', 'henri-fayol')
ev(1919, 'pensee', 'Heckscher et les dotations factorielles',
   r"\cite{Heckscher1919} explique la spécialisation internationale par les différences de dotations en facteurs de production. \cite{Ohlin1933} en tirera le théorème qui porte leurs deux noms.",
   '6.1.2.3')
ev(1920, 'pensee', 'Pigou et l’économie du bien-être',
   r"Dans \emph{The Economics of Welfare}, \cite{Pigou1920} distingue coût privé et coût social. Une taxe égale au dommage marginal corrige les effets externes.",
   '3.3.1.1', 'arthur-cecil-pigou', True)
ev(1920, 'pensee', 'Mises et le calcul économique socialiste',
   r"\cite{Mises1920} soutient qu'en l'absence de propriété privée des moyens de production, aucun prix ne permet de calculer l'usage rationnel des ressources. Le débat sur le calcul socialiste est lancé.",
   '3.2.2.3', 'ludwig-von-mises')
ev(1921, 'pensee', 'Knight : risque et incertitude',
   r"\cite{Knight1921} distingue le risque, probabilisable, de l'incertitude, qui ne l'est pas. Le profit rémunère l'entrepreneur qui assume cette incertitude.",
   '3.1.1.3')
ev(1933, 'pensee', 'Robinson, Chamberlin et la concurrence imparfaite',
   r"\cite{Robinson1933} et \cite{Chamberlin1933} analysent les marchés situés entre la concurrence parfaite et le monopole. La différenciation des produits donne à chaque firme un pouvoir de marché limité.",
   '3.4.2.3')
ev(1933, 'pensee', 'Fisher et la déflation par la dette',
   r"\cite{Fisher1933} explique la gravité de la Grande Dépression par la spirale du surendettement et de la déflation. La baisse des prix alourdit la dette réelle à mesure que les débiteurs remboursent.",
   '5.2.3.1', 'irving-fisher')
ev(1935, 'pensee', 'Kondratiev et les cycles longs',
   r"Dans la traduction anglaise de ses travaux, \cite{Kondratiev1935} décrit des vagues longues d'environ cinquante ans dans les prix et la production. Schumpeter les rattachera aux grappes d'innovations.",
   '5.2.2.2', 'nikolai-kondratiev')
ev(1936, 'pensee', 'La Théorie générale de Keynes',
   r"\cite{Keynes1936} montre qu'une économie peut rester durablement en sous-emploi faute de demande effective. Il justifie l'intervention de l'État pour soutenir la dépense.",
   '1.1.2.3', 'john-maynard-keynes', True)
ev(1937, 'pensee', 'Coase, La nature de la firme',
   r"\cite{Coase1937} explique l'existence des firmes par les coûts de transaction qu'entraîne le recours au marché. La frontière de la firme se fixe là où ces coûts s'égalisent avec ceux de l'organisation interne.",
   '2.1.1.1', 'ronald-coase', True)
ev(1937, 'pensee', 'Hicks et le modèle IS-LM',
   r"\cite{Hicks1937} résume la \emph{Théorie générale} par l'équilibre simultané du marché des biens et du marché de la monnaie. Le modèle IS-LM devient le cadre de la synthèse néoclassique.",
   '5.3.2.1', 'john-hicks', True)
ev(1939, 'pensee', 'Harrod et la croissance instable',
   r"\cite{Harrod1939} montre que la croissance équilibrée exige l'égalité, fortuite, entre le taux garanti et le taux naturel. Avec \cite{Domar1946}, il fonde le modèle de croissance qui porte leurs deux noms.",
   '5.2.1.2', 'roy-harrod')
ev(1942, 'pensee', 'Le rapport Beveridge',
   r"\cite{Beveridge1942} propose une sécurité sociale universelle, uniforme et unifiée, financée par l'impôt et la cotisation. Le rapport inspire les États-providence d'après-guerre.",
   '5.3.3.2', 'william-beveridge', True)
ev(1944, 'pensee', 'Polanyi, La Grande Transformation',
   r"\cite{Polanyi1944} décrit l'avènement au XIX\textsuperscript{e} siècle d'une société de marché qui traite la terre, le travail et la monnaie en marchandises fictives. Les réactions de protection sociale en sont la contrepartie.",
   '1.2.3.1', 'karl-polanyi')
ev(1945, 'pensee', 'Hayek : l’usage de la connaissance dans la société',
   r"\cite{HayekKnowledge1945} présente les prix comme un système de transmission d'une connaissance dispersée entre les individus. Aucun planificateur ne pourrait la rassembler.",
   '3.2.2.3', 'friedrich-hayek', True)
ev(1947, 'pensee', 'Simon et la rationalité limitée',
   r"Dans \emph{Administrative Behavior}, \cite{Simon1947} montre que les décideurs, faute d'information et de capacités de calcul, cherchent une solution satisfaisante plutôt qu'optimale. La rationalité limitée est née.",
   '3.1.1.2', 'herbert-simon')
ev(1950, 'pensee', 'Prebisch et la détérioration des termes de l’échange',
   r"\cite{Prebisch1950} soutient que les termes de l'échange des pays exportateurs de produits primaires se dégradent à long terme. La thèse fonde les stratégies d'industrialisation par substitution aux importations.",
   '6.4.2.2')
ev(1950, 'pensee', 'Nash et l’équilibre des jeux non coopératifs',
   r"\cite{Nash1950} démontre l'existence d'un équilibre, éventuellement en stratégies mixtes, dans tout jeu fini. L'équilibre de Nash devient le concept central de la théorie des jeux.",
   '3.4.1.1', 'john-nash', True)
ev(1951, 'pensee', 'Arrow et le théorème d’impossibilité',
   r"\cite{Arrow1951} montre qu'aucune règle d'agrégation des préférences individuelles ne satisfait à la fois quelques conditions minimales de cohérence et de démocratie. Le choix social bute sur un théorème d'impossibilité.",
   '3.3.3.2', 'kenneth-arrow')
ev(1952, 'pensee', 'Markowitz et la sélection de portefeuille',
   r"\cite{Markowitz1952} montre que l'investisseur doit choisir ses titres selon l'espérance et la variance du rendement du portefeuille entier. La diversification réduit le risque sans réduire le rendement espéré.",
   '4.2.2.2', 'harry-markowitz')
ev(1954, 'pensee', 'Arrow et Debreu : existence de l’équilibre général',
   r"\cite{ArrowDebreu1954} démontrent l'existence d'un équilibre concurrentiel sous des hypothèses générales de convexité. Le programme de Walras reçoit sa forme axiomatique.",
   '3.2.2.1', 'gerard-debreu')
ev(1954, 'pensee', 'Lewis et l’offre illimitée de travail',
   r"\cite{Lewis1954} décrit le développement comme le transfert d'une main-d'œuvre excédentaire du secteur traditionnel vers le secteur moderne. Le salaire y reste fixe tant que dure le surplus de travail.",
   '6.4.2.1', 'william-arthur-lewis')
ev(1956, 'pensee', 'Le modèle de croissance de Solow',
   r"\cite{Solow1956} montre qu'avec des rendements décroissants du capital, l'économie converge vers un état stationnaire. Seul le progrès technique explique la croissance durable du revenu par tête.",
   '5.2.1.2', 'robert-solow', True)
ev(1957, 'pensee', 'Becker et l’économie de la discrimination',
   r"\cite{Becker1957} modélise la discrimination comme un goût dont l'employeur paie le prix. La concurrence tend à éliminer les employeurs qui discriminent.",
   '5.1.2.3', 'gary-becker')
ev(1958, 'pensee', 'La courbe de Phillips',
   r"\cite{Phillips1958} met en évidence, au Royaume-Uni de 1861 à 1957, une relation décroissante entre le chômage et la hausse des salaires nominaux. Elle devient un arbitrage entre inflation et chômage.",
   '5.3.2.3', 'alban-william-phillips', True)
ev(1958, 'pensee', 'Modigliani et Miller : neutralité de la structure financière',
   r"\cite{Modigliani1958} montrent qu'en l'absence d'impôts et de frictions, la valeur d'une entreprise ne dépend pas de son endettement. Le théorème fonde la finance d'entreprise moderne.",
   '2.3.2.2', 'franco-modigliani')
ev(1960, 'pensee', 'Coase et le coût social',
   r"\cite{Coase1960} montre que, si les droits de propriété sont définis et les coûts de transaction nuls, la négociation privée corrige les effets externes. L'intervention publique se justifie par l'existence de ces coûts.",
   '3.3.1.1', 'ronald-coase')
ev(1960, 'pensee', 'Rostow et les étapes de la croissance',
   r"\cite{Rostow1960} décrit cinq étapes, de la société traditionnelle à la consommation de masse, avec un décollage décisif. Le schéma, linéaire, sera beaucoup critiqué.",
   '6.4.2.1')
ev(1961, 'pensee', 'Mundell et les zones monétaires optimales',
   r"\cite{Mundell1961} définit la zone monétaire optimale par la mobilité des facteurs qui y absorbe les chocs asymétriques. La théorie sert de grille de lecture à l'union monétaire européenne.",
   '6.3.3.3')
ev(1961, 'pensee', 'Muth et les anticipations rationnelles',
   r"\cite{Muth1961} propose de supposer que les anticipations des agents coïncident avec les prévisions du modèle économique lui-même. L'hypothèse transformera la macroéconomie des années 1970.",
   '1.2.1.1')
ev(1962, 'pensee', 'Buchanan et Tullock, The Calculus of Consent',
   r"\cite{BuchananTullock1962} analysent les règles constitutionnelles comme le choix d'individus qui maximisent leur intérêt. L'école des choix publics applique l'économie à la décision politique.",
   '3.3.3.2')
ev(1964, 'pensee', 'Sharpe et le MEDAF',
   r"\cite{Sharpe1964} déduit de l'équilibre des marchés que le rendement espéré d'un titre dépend de son seul risque systématique, mesuré par son bêta. Le modèle d'évaluation des actifs financiers est né.",
   '4.2.2.3', 'william-sharpe')
ev(1965, 'pensee', 'Olson et la logique de l’action collective',
   r"\cite{Olson1965} montre que les grands groupes peinent à défendre leurs intérêts communs, chacun préférant laisser les autres agir. Seules des incitations sélectives surmontent le passager clandestin.",
   '3.3.3.2')
ev(1970, 'pensee', 'Akerlof et le marché des voitures d’occasion',
   r"\cite{Akerlof1970} montre qu'une asymétrie d'information sur la qualité peut faire disparaître un marché. Les mauvais produits chassent les bons : c'est la sélection adverse.",
   '3.3.2.2', 'george-akerlof', True)
ev(1970, 'pensee', 'Fama et l’efficience des marchés',
   r"\cite{Fama1970} définit un marché efficient comme un marché dont les prix reflètent toute l'information disponible. Il en distingue trois formes, faible, semi-forte et forte.",
   '4.2.3.1', 'eugene-fama')
ev(1973, 'pensee', 'Black et Scholes : le prix des options',
   r"\cite{BS1973} obtiennent le prix d'une option en construisant un portefeuille sans risque qui la réplique. La formule accompagne l'essor des marchés d'options.",
   '4.3.1.2', 'fischer-black')
ev(1973, 'pensee', 'Spence et le signal d’éducation',
   r"\cite{Spence1973} montre que le diplôme peut servir de signal de productivité même s'il n'en ajoute aucune. Le coût du signal, plus faible pour les plus productifs, rend l'équilibre séparateur possible.",
   '3.3.2.2')
ev(1974, 'pensee', 'Barro et l’équivalence ricardienne',
   r"\cite{Barro1974} montre que, si les ménages anticipent les impôts futurs, une baisse d'impôt financée par la dette ne modifie pas leur consommation. La dette publique n'est alors pas une richesse nette.",
   '5.2.3.2', 'robert-barro')
ev(1976, 'pensee', 'La critique de Lucas',
   r"\cite{Lucas1976} montre que les relations estimées par les modèles macroéconométriques changent avec la politique économique, car les anticipations s'y adaptent. Les modèles doivent reposer sur des comportements fondés.",
   '1.2.1.1', 'robert-lucas', True)
ev(1977, 'pensee', 'Kydland et Prescott : règles contre discrétion',
   r"\cite{KydlandPrescott1977} montrent qu'une politique optimale aujourd'hui peut ne plus l'être demain : c'est l'incohérence temporelle. La crédibilité exige des règles ou des institutions indépendantes.",
   '4.1.2.1', 'finn-kydland', True)
ev(1979, 'pensee', 'Kahneman et Tversky : la théorie des perspectives',
   r"\cite{Kahneman1979} montrent que les individus évaluent les gains et les pertes par rapport à un point de référence et pèsent davantage les pertes. L'économie comportementale prend son essor.",
   '3.1.1.3', 'daniel-kahneman', True)
ev(1979, 'pensee', 'Krugman et la nouvelle théorie du commerce',
   r"\cite{Krugman1979} explique l'échange de produits similaires entre pays semblables par les rendements croissants et le goût pour la variété. La nouvelle théorie du commerce international est née.",
   '6.1.3.1', 'paul-krugman', True)
ev(1982, 'pensee', 'Kydland et Prescott : les cycles réels',
   r"\cite{KydlandPrescott1982} expliquent les fluctuations par des chocs de productivité dans un modèle d'équilibre général. Les cycles réels deviennent un programme de recherche majeur.",
   '5.2.2.1', 'edward-prescott')
ev(1985, 'pensee', 'Williamson et les institutions du capitalisme',
   r"\cite{Williamson1985} explique le choix entre marché, contrat et hiérarchie par la spécificité des actifs et l'opportunisme. L'économie des coûts de transaction se systématise.",
   '2.1.1.1', 'oliver-williamson')
ev(1990, 'pensee', 'Romer et la croissance endogène',
   r"\cite{Romer1990} fait du progrès technique le résultat d'investissements dans la recherche, motivés par des rentes de monopole. La croissance de long terme devient endogène.",
   '5.4.1.1', 'paul-romer', True)
ev(1990, 'pensee', 'Ostrom et la gouvernance des communs',
   r"\cite{Ostrom1990} montre, sur des cas de pêcheries ou d'irrigation, que des communautés gèrent durablement des ressources communes par leurs propres règles. La tragédie des communs n'est pas une fatalité.",
   '1.1.2.2', 'elinor-ostrom')
ev(1990, 'pensee', 'North et les institutions',
   r"\cite{North1990} définit les institutions comme les règles du jeu d'une société, formelles et informelles. Leur qualité explique les trajectoires de développement.",
   '1.1.2.2', 'douglass-north')
ev(1992, 'pensee', 'Aghion et Howitt : la destruction créatrice modélisée',
   r"\cite{AghionHowitt1992} modélisent la croissance comme une succession d'innovations qui rendent obsolètes les précédentes. Le modèle formalise la destruction créatrice de Schumpeter.",
   '1.1.2.1', 'philippe-aghion')
ev(1993, 'pensee', 'La règle de Taylor',
   r"\cite{Taylor1993} décrit la politique de la Réserve fédérale par une règle qui relève le taux directeur quand l'inflation ou l'écart de production augmentent. La règle devient une référence pour juger les banques centrales.",
   '4.1.2.1')
ev(2003, 'pensee', 'Melitz et les firmes hétérogènes',
   r"\cite{Melitz2003} montre que l'ouverture au commerce élimine les entreprises les moins productives et étend la part des plus productives. Les gains de l'échange passent aussi par cette réallocation.",
   '6.1.3.2')
ev(2006, 'pensee', 'Le rapport Stern sur le climat',
   r"\cite{Stern2006} estime qu'agir tôt contre le réchauffement coûterait bien moins que les dommages de l'inaction. Le choix d'un taux d'actualisation bas y est décisif.",
   '5.4.1.2')
ev(2013, 'pensee', r'Piketty, Le Capital au XXI\textsuperscript{e} siècle',
   r"\cite{Piketty2013} documente sur longue période la concentration des patrimoines et des revenus. Quand le rendement du capital dépasse la croissance, les patrimoines hérités pèsent de plus en plus.",
   '5.1.2.1', 'thomas-piketty', True)

# ====================================================================== France : politique économique (page 5.2.2.3 surtout)
ev(1928, 'france', 'Le franc Poincaré',
   r"La loi du 25 juin 1928 rattache de nouveau le franc à l'or, à raison de 65.5 milligrammes, d'après l'encyclopédie \cite{LarousseFranc}. Le nouveau franc ne vaut plus qu'un cinquième du franc germinal d'avant-guerre, soit une dévaluation de 80~\%{} selon \cite{Citeco1928}.",
   '5.2.2.3', '', True, '25 juin 1928')
ev(1935, 'france', 'La déflation Laval',
   r"Pour aligner les prix français sur les prix étrangers sans dévaluer, les vingt-neuf décrets-lois du 16 juillet 1935 réduisent de 10~\%{} toutes les dépenses publiques, selon \cite{Herodote2018Laval}. \cite{BeaudryPortier2002} retiennent cette coupe uniforme comme l'emblème de la politique déflationniste française.",
   '5.2.2.3', '', False, '16 juillet 1935')
ev(1936, 'france', 'Front populaire : accords Matignon et lois sociales',
   r"Les accords Matignon du 7 juin 1936 prévoient des hausses de salaires de 7 à 15~\%, et les lois de juin instituent la semaine de quarante heures, les congés payés et les conventions collectives, retrace l'\cite{AN2026FrontPopulaire}. La loi du 24 juillet 1936 place la Banque de France sous le contrôle de l'État, ce qui équivaut, selon la \cite{BDFHistoire}, à une nationalisation de fait.",
   '5.2.2.3', '', True, 'juin 1936')
ev(1936.75, 'france', 'Dévaluation Blum',
   r"Léon Blum, qui avait promis de ne recourir ni à la déflation ni à la dévaluation, dévalue le franc de 29~\%{} le 26 septembre 1936, rapporte \cite{Herodote2018Laval}. Membre du bloc-or depuis le début de la crise, la France en sort ainsi.",
   '5.2.2.3', '', False, '26 septembre 1936')
ev(1945, 'france', 'Les nationalisations de la Libération',
   r"Le \cite{SAEFNationalisations} rappelle qu'après l'ordonnance du 14 décembre 1944 sur les houillères, se succèdent la nationalisation de Renault et de la SNECMA au printemps 1945, du secteur bancaire en décembre, puis de l'électricité et du gaz en avril 1946. La loi du 2 décembre 1945, publiée par \cite{Legifrance1945BdF}, nationalise la Banque de France et les grandes banques de dépôts.",
   '5.2.2.3', '', True, '1944-1946')
ev(1948, 'france', 'Le plan Marshall',
   r"Rapporté au PIB des seize pays européens bénéficiaires, le transfert américain a représenté près de 10.5~\%{} de leur PIB entre 1948 et 1952, selon le calcul de \cite{GosseEtAl2021}. Il a contribué à moderniser l'appareil productif et à libéraliser les échanges intra-européens.",
   '5.2.2.3', '', True, '1948-1952')
ev(1949, 'france', 'Les Trente Glorieuses',
   r"Entre 1949 et 1974, le PIB de la France croît en moyenne de 5.3~\%{} par an, selon le dossier de \cite{Mahieu2014}. \cite{Fourastie1979} a baptisé cette période les \og Trente Glorieuses\fg.",
   '5.2.2.3', '', True, '1949-1974')
ev(1958, 'france', 'Le plan Pinay-Rueff et le nouveau franc',
   r"Le plan Pinay-Rueff de décembre 1958 associe une dévaluation de 17.55~\%, la création du \og franc lourd\fg{} et le rétablissement de la convertibilité externe du franc, selon \cite{Larousse1969Gaullisme}. Le nouveau franc, qui vaut cent anciens francs, entre en vigueur le 1\textsuperscript{er} janvier 1960.",
   '5.2.2.3', '', True, 'décembre 1958')
ev(1968, 'france', 'Mai 1968 et les accords de Grenelle',
   r"Aux accords de Grenelle, le salaire minimum interprofessionnel garanti est porté à 3 francs de l'heure, selon \cite{Larousse1968Finances}, soit une hausse de 35~\%{} que rappelle le rapport sénatorial de \cite{Gravier1969}. Les réserves de change de la Banque de France tombent de 30 milliards de francs en mai 1968 à 17 milliards en juin 1969, selon \cite{Larousse1969Franc}.",
   '5.2.2.3', '', True, 'mai 1968')
ev(1969, 'france', 'La dévaluation de 1969',
   r"Élu en juin 1969 alors que la hausse des prix atteint un rythme annuel de 6.5~\%, Georges Pompidou dévalue le franc de 12.5~\%{} le 8 août 1969, selon \cite{Larousse1970Devaluation}. La dévaluation réussit : l'économie croît de 8~\%{} en 1969, selon \cite{Larousse1970Reussite}.",
   '5.2.2.3', '', False, '8 août 1969')
ev(1974, 'france', 'La stagflation après le premier choc pétrolier',
   r"L'inflation atteint 13.7~\%{} en France en 1974, selon les séries longues reprises par \cite{INSEE2017InflationLongue}, et le PIB recule de 0.9~\%{} en 1975 selon l'\cite{INSEE2026SeriePIB}, première récession de l'après-guerre, comme le rappellent \cite{INSEE2010Comptes2009}. La croissance moyenne tombe à 2.2~\%{} par an entre 1974 et 2007, d'après \cite{Mahieu2014}.",
   '5.2.2.3', '', True, '1974-1975')
ev(1981, 'france', 'La relance de 1981',
   r"La relance commence le 3 juin 1981, lorsque le Conseil des ministres relève le SMIC de 10~\%, le minimum vieillesse de 20~\%{} et les allocations familiales de 25~\%, d'après la chronologie de l'\cite{Universalis1981Mesures}. Elle est menée à contre-courant des politiques des partenaires de la France.",
   '5.2.2.3', '', True, '3 juin 1981')
ev(1982, 'france', 'Blocage des prix et des revenus',
   r"La deuxième dévaluation, en juin 1982, s'accompagne d'un blocage des prix et des revenus jusqu'au 31 octobre, le SMIC étant seul revalorisé, d'après l'\cite{Universalis1982Blocage}.",
   '5.2.2.3', '', False, 'juin 1982')
ev(1983, 'france', 'Le tournant de la rigueur',
   r"Après la troisième dévaluation, en mars 1983, le choix de rester dans le système monétaire européen fait de la stabilité du franc la contrainte cardinale de la politique économique, d'après l'\cite{Universalis1982Blocage}. Avec la désindexation des salaires, l'inflation revient de 13.4~\%{} en 1981 à 2.7~\%{} en 1986, selon l'\cite{Universalis1983Desindexation}.",
   '5.2.2.3', '', True, 'mars 1983')
ev(1986, 'france', 'La liberté des prix',
   r"L'ordonnance du 1\textsuperscript{er} décembre 1986, publiée par \cite{Ordonnance1986Prix}, libère les prix. Elle s'inscrit dans la désinflation compétitive engagée en 1983.",
   '5.2.2.3', '', False, r'1\textsuperscript{er} décembre 1986')
ev(2008.92, 'france', 'Le plan de relance de 2008',
   r"Le plan de relance annoncé le 4 décembre 2008 mobilise 26 milliards d'euros, soit environ 1.3~\%{} du PIB, que \cite{CourComptes2010Relance} a évalué \emph{ex post}. Le PIB recule en 2009 de 2.8~\%{} selon les séries de l'\cite{INSEE2026SeriePIB}.",
   '5.2.2.3', '', False, '4 décembre 2008')
ev(2020, 'france', 'Le « quoi qu’il en coûte »',
   r"L'activité partielle a couvert jusqu'à 8.4 millions de salariés en avril 2020, pour un coût de 27.1 milliards d'euros sur l'année, selon \cite{Dares2021ActivitePartielle}. Le PIB recule de 7.4~\%{} en 2020 avant de rebondir de 6.9~\%{} en 2021, selon l'\cite{INSEE2026SeriePIB}.",
   '5.2.2.3', '', True, '2020')
ev(2022, 'france', 'Le bouclier tarifaire',
   r"Face au choc énergétique de 2022-2023, la \cite{CourDesComptes2024Energie} estime à près de 72 milliards d'euros le coût brut pour l'État de l'ensemble des mesures prises contre la hausse des prix de l'énergie. Le déficit public atteint encore 5.1~\%{} du PIB en 2025, selon l'\cite{INSEE2026IP2106}.",
   '3.2.1.3', '', True, '2022-2023')

# ====================================================================== crises et grands faits
ev(1637, 'crises', 'La tulipomanie',
   r"Au pic de la \og tulipmania\fg{}, durant l'hiver 1636-1637, un seul bulbe de \emph{Semper Augustus} valait plus qu'une somptueuse maison d'Amsterdam, selon \cite{Goldgar2007}. L'épisode reste l'archétype, discuté, de la bulle spéculative.",
   '4.2.1.2', '', True, 'hiver 1636-1637')
ev(1929.82, 'crises', 'Le krach de Wall Street',
   r"L'indice composite de Standard \& Poor's présentait un rapport cours-bénéfices de 32.6 en septembre 1929, selon \cite{Shiller2000}, au terme d'une bulle financée par l'achat d'actions à crédit. Le krach d'octobre ouvre une chute de 89~\%{} du Dow Jones jusqu'en 1932.",
   '4.2.1.2', '', True, 'octobre 1929')
ev(1930, 'crises', 'La Grande Dépression et les faillites bancaires',
   r"Entre 1929 et 1933, la masse monétaire américaine au sens de M2 se contracte d'un tiers, selon \cite{Wheelock1992}, et près de neuf mille banques disparaissent. \cite{Bernanke1983} explique la sévérité de la dépression par cet effondrement du crédit.",
   '4.2.1.2', '', True, '1929-1933')
ev(1932, 'crises', 'Le chômage de masse américain',
   r"Selon \cite{Bernanke1995}, le chômage aux États-Unis, proche de 3~\%{} en 1929, dépasse 25~\%{} en 1932-1933. Les prix américains chutent d'environ un quart entre 1929 et 1933.",
   '4.2.1.2', '', False, '1932-1933')
ev(1973.8, 'crises', 'Le premier choc pétrolier',
   r"Selon la \cite{FederalReserveHistory2025}, le prix du brut passe de 2.90 dollars le baril avant l'embargo à 11.65 dollars en janvier 1974, soit un quadruplement en moins de trois mois. Les économies développées entrent en stagflation.",
   '4.2.1.2', '', True, 'octobre 1973')
ev(1979, 'crises', 'Le tournant Volcker',
   r"À partir de 1979, la Réserve fédérale de Paul Volcker impose un resserrement monétaire, le taux directeur atteignant près de 20~\%{} en 1981, selon \cite{Castel2020}. L'inflation américaine est jugulée au prix d'une récession.",
   '4.2.1.2', '', True, '1979-1981')
ev(1997.5, 'crises', 'La crise asiatique',
   r"Selon la \cite{FederalReserveHistory2025a}, la crise débute en juillet 1997 quand la Thaïlande, ses réserves épuisées, laisse flotter le baht. Crise de change et crise bancaire s'y combinent, ce que \cite{KaminskyReinhart1999} appellent des crises jumelles.",
   '4.2.1.2', '', True, '2 juillet 1997')
ev(1998, 'crises', 'La faillite de LTCM',
   r"La crise de 1998 entraîne la faillite de Long-Term Capital Management, un fonds dont le levier dépassait vingt-cinq fois les fonds propres. L'épisode montre, comme le rappelle le \cite{CFAInstitute2020L1V6}, que la convergence attendue des écarts de taux peut être durablement différée en période de tension.",
   '4.3.3.1')
ev(2000.2, 'crises', 'L’éclatement de la bulle Internet',
   r"Le NASDAQ passe de 752 points fin 1994 à 5~048 points le 10 mars 2000, selon \cite{FederalReserveHistory2025b}, sans croissance comparable des profits. Le krach survient brutalement à partir de mars 2000.",
   '4.2.1.2', '', True, 'mars 2000')
ev(2008.7, 'crises', 'La faillite de Lehman Brothers',
   r"La faillite de Lehman Brothers, le 15 septembre 2008, quarante-deuxième banque mondiale avec 639 milliards de dollars d'actifs selon \cite{Couppey2018}, transforme la crise des \emph{subprimes} en crise systémique. Le S\&P~500 perd environ 40~\%{} en 2008.",
   '4.2.1.2', '', True, '15 septembre 2008')
ev(2009, 'crises', 'La grande récession',
   r"Les travaux d'\cite{EichengreenORourke2010} montrent que la production industrielle, le commerce et les cours boursiers mondiaux reculent d'abord aussi vite qu'après 1929. La riposte massive des banques centrales et des États évite cette fois la dépression.",
   '5.2.3.1', '', True, '2008-2009')
ev(2010, 'crises', 'La crise des dettes souveraines',
   r"Un prêt d'urgence de 110 milliards d'euros est accordé à la Grèce en mai 2010, suivi de la création du FESF et du MESF, selon la page consacrée à la dette publique. \cite{BlanchardLeigh2013} montreront que les prévisions accompagnant la consolidation budgétaire de 2010-2013 avaient sous-estimé les multiplicateurs.",
   '4.2.2.1', '', True, 'mai 2010')
ev(2020.2, 'crises', 'La pandémie de Covid-19',
   r"L'instrument européen SURE, adopté en mai 2020, lève jusqu'à 100 milliards d'euros pour cofinancer les dispositifs d'activité partielle, comme le détaille la page consacrée aux crises. En France, le PIB recule de 7.4~\%{} en 2020, selon l'\cite{INSEE2026SeriePIB}.",
   '5.2.3.1', '', True, '2020')
ev(2022.15, 'crises', 'L’invasion de l’Ukraine et le choc sur les matières premières',
   r"Selon \cite{FarmdocDaily2022}, la Russie et l'Ukraine représentaient ensemble près de 30~\%{} des exportations mondiales de blé entre 2017 et 2021. L'invasion de février 2022 provoque une flambée des prix agricoles et énergétiques.",
   '4.2.3.2', '', True, '24 février 2022')
ev(2026.3, 'crises', 'Le conflit au Moyen-Orient et le retour de l’inflation',
   r"Le conflit au Moyen-Orient fait peser des tensions sur l'inflation, selon la \cite{BCE2026Declaration0910}, qui relève ses taux en juin et en septembre 2026. L'inflation de la zone euro atteint 4.0~\%{} en octobre 2026, selon \cite{Eurostat2026IPCHOct}, et la BCE porte son taux de dépôt à 2.75~\%{} le 17 décembre, selon la \cite{BCE2026Decisions1217}.",
   '4.1.2.2', '', True, '2026')

# ====================================================================== monnaie et finance internationales
ev(1816, 'monnaie', 'L’étalon-or britannique',
   r"Le \emph{Coinage Act} de 1816 adopte l'étalon-or en Grande-Bretagne, et le \emph{Bank Charter Act} de 1844 consacre les thèses de la \emph{Currency school}, comme l'indique \cite{Delaplace2021}. Le système reste en vigueur jusqu'en 1914.",
   '4.1.1.1', '', True)
ev(1873, 'monnaie', 'Le déclin du bimétallisme',
   r"Selon \cite{Delaplace2021}, le rapport commercial de l'or à l'argent atteint 16 en 1873, 20 en 1886 et 38 en 1910 en France. Les fluctuations entre les deux métaux condamnent le bimétallisme, conformément à la loi de Gresham.",
   '4.1.1.1')
ev(1876, 'monnaie', 'L’étalon-or international',
   r"L'étalon-or se généralise dans les années 1870 et fonctionne jusqu'en 1914, selon la page consacrée aux systèmes monétaires. \cite{Bloomfield1959} a montré que les banques centrales n'en suivaient pas strictement les règles du jeu.",
   '6.3.2.2', '', True, 'années 1870')
ev(1913.95, 'monnaie', 'Création de la Réserve fédérale',
   r"Le \emph{Federal Reserve Act} de 1913 crée la banque centrale des États-Unis ; modifié en 1977, il lui confie un mandat dual, plein emploi et stabilité des prix. \cite{Fontana2006} l'oppose à la hiérarchie des objectifs de la BCE, où la stabilité des prix prime.",
   '4.1.2.1', '', True, '23 décembre 1913')
ev(1923, 'monnaie', 'L’hyperinflation allemande',
   r"Comme l'explique \cite{Clavert2006}, un dollar valait environ 60 marks en janvier 1921 et 4~200 milliards de marks en novembre 1923. Hjalmar Schacht crée alors le rentenmark pour stabiliser la monnaie.",
   '4.1.1.1', '', True, 'novembre 1923')
ev(1925.4, 'monnaie', 'Retour de la livre à l’or',
   r"À partir de mai 1925, l'Angleterre adopte un étalon de change-or où les billets sont convertibles en lingots d'au moins quatre cents onces, rappelle \cite{Delaplace2021}.",
   '4.1.1.1', '', False, 'mai 1925')
ev(1931.7, 'monnaie', 'La livre quitte l’or',
   r"\cite{EichengreenSachs1985} établissent que les pays qui ont quitté l'or le plus tôt, comme le Royaume-Uni en septembre 1931, se sont redressés le plus vite. Les pays du bloc-or, dont la France, ont connu une dépression plus longue.",
   '6.3.2.2', '', True, 'septembre 1931')
ev(1960, 'monnaie', 'Le dilemme de Triffin',
   r"\cite{Triffin1960} montre que les liquidités mondiales proviennent des déficits américains, qui minent la confiance dans la convertibilité du dollar en or. Le système de Bretton Woods porte en lui sa propre crise.",
   '6.3.2.2', '', True)
ev(1971.62, 'monnaie', 'La fin de la convertibilité du dollar',
   r"Le dilemme de Triffin et l'asymétrie de l'ajustement minent le système jusqu'à la suspension de la convertibilité du dollar en or le 15 août 1971, puis au flottement généralisé de mars 1973, selon la page consacrée aux systèmes monétaires. L'effondrement de Bretton Woods libère les politiques monétaires nationales, souligne \cite{Kilian2009}.",
   '6.3.2.2', '', True, '15 août 1971')
ev(1979.2, 'monnaie', 'Le Système monétaire européen',
   r"\cite{GiavazziPagano1988} analysent l'avantage, pour la France et l'Italie des années 1980, de se lier les mains au sein du Système monétaire européen, dont le mark était la monnaie pivot. La parité rendait la désinflation plus crédible.",
   '6.3.2.1', '', True, 'mars 1979')
ev(1985.7, 'monnaie', 'L’accord du Plaza',
   r"Entre 1980 et 1985, le dollar s'apprécie de 44~\%{} face aux principales monnaies, sous l'effet de la politique monétaire de Volcker et d'une politique budgétaire expansionniste, selon \cite{Frankel2015Plaza}. Les accords du Plaza en 1985 et du Louvre en 1987 sont les principaux exemples de la coordination dont \cite{Hamada1976} avait montré qu'elle peut améliorer l'équilibre non coopératif.",
   '6.3.2.2', '', True, 'septembre 1985')
ev(1992.7, 'monnaie', 'La crise du SME',
   r"Après le \og non\fg{} danois au traité de Maastricht, la livre et la lire franchissent leur cours plancher le 16 septembre 1992, retrace l'\cite{Universalis2026SME}. Le 2 août 1993, les marges de fluctuation sont élargies à plus ou moins 15~\%, selon le communiqué reproduit par les \cite{CE1993SME}.",
   '6.4.1.1', '', True, '16 septembre 1992')
ev(1997.5, 'monnaie', 'La caisse d’émission bulgare',
   r"Face à une inflation annualisée de plus de 2~000~\%{} au début de 1997, la Bulgarie institue avec le FMI une caisse d'émission, retracent \cite{EnochGulde2025}. Le régime entre en vigueur le 1\textsuperscript{er} juillet 1997, selon l'\cite{BTA2025BulgarieA}.",
   '6.3.2.1', '', False, r'1\textsuperscript{er} juillet 1997')
ev(1999, 'monnaie', 'Naissance de l’euro',
   r"Depuis 1999, la politique monétaire de la zone euro relève de l'eurosystème, composé de la BCE et des banques centrales nationales, comme le souligne \cite{Brana2014}. Le lev bulgare est rattaché à l'euro la même année, selon l'\cite{BTA2025BulgarieB}.",
   '4.1.2.1', '', True, r'1\textsuperscript{er} janvier 1999')
ev(2012.55, 'monnaie', '« Whatever it takes »',
   r"À l'été 2012, Mario Draghi déclare que l'eurosystème fera \og tout ce qu'il faut\fg{} pour sauver l'euro, et la BCE annonce un programme d'achats illimités de titres publics. Selon la \cite{BDF2024b}, ce signal contient les primes de risque de l'Espagne et de l'Italie sans que le programme soit activé.",
   '4.1.2.2', '', True, 'juillet 2012')
ev(2026, 'monnaie', 'La Bulgarie, vingt-et-unième membre de la zone euro',
   r"La zone euro compte vingt-et-un membres depuis l'entrée de la Bulgarie le 1\textsuperscript{er} janvier 2026, selon la \cite{BCE2026Bulgarie}. Le Conseil avait approuvé l'adhésion le 8 juillet 2025 au taux de 1.95583 lev pour un euro, selon la \cite{BCE2025Bulgarie}.",
   '6.3.2.1', '', True, r'1\textsuperscript{er} janvier 2026')
ev(2026.6, 'monnaie', 'Le dollar dans les réserves mondiales',
   r"Le dollar représente encore 56.7~\%{} des réserves de change officielles allouées au deuxième trimestre 2026, contre près de 65~\%{} en 2017, d'après les statistiques COFER du \cite{FMI2026COFER}. Son statut de monnaie de réserve s'érode lentement.",
   '4.1.1.1', '', False, r'2\textsuperscript{e} trimestre 2026')

# ====================================================================== commerce et construction européenne
ev(1664, 'commerce', 'Le colbertisme',
   r"\cite{Montchrestien1615} recommandait de protéger les manufactures nationales ; en France, Colbert crée des manufactures royales, relève les tarifs douaniers en 1664 et 1667 et développe les compagnies de commerce. Le mercantilisme devient une politique d'État.",
   '6.1.2.1', 'jean-baptiste-colbert', True, '1664-1667')
ev(1870, 'commerce', 'La première mondialisation',
   r"L'écart entre les prix du blé à Liverpool et à Chicago passe de 57.6~\%{} en 1870 à 15.6~\%{} en 1913, montrent \cite{ORourkeWilliamson1999}. D'après \cite{Maddison2001}, la part des exportations de marchandises dans le PIB mondial passe de 4.6~\%{} à 7.9~\%{} sur la même période.",
   '6.1.1.1', '', True, '1870-1913')
ev(1879, 'commerce', 'Le retour au protectionnisme : Bismarck et Méline',
   r"L'arrivée des blés américains et russes provoque un retour au protectionnisme sur le continent : tarif Bismarck de 1879 en Allemagne, tarif Méline de 1892 en France, comme l'analyse \cite{ORourke1997}. Le Royaume-Uni et le Danemark restent libre-échangistes.",
   '6.1.1.1', '', True, '1879-1892')
ev(1930.46, 'commerce', 'Le tarif Smoot-Hawley',
   r"Le \emph{Smoot-Hawley Tariff Act}, signé le 17 juin 1930, relève les droits de douane sur plus de vingt mille produits. \cite{Kindleberger1973} a représenté par une spirale la contraction du commerce mondial : les importations de 75 pays tombent d'environ 3 milliards de dollars-or par mois en janvier 1929 à moins d'un milliard en janvier 1933.",
   '6.1.1.1', '', True, '17 juin 1930')
ev(1950, 'commerce', 'Le commerce mondial au plus bas',
   r"D'après \cite{Maddison2001}, la part des exportations dans le PIB mondial retombe à 5.5~\%{} en 1950, en dessous de son niveau de 1913. Elle atteint 10.5~\%{} en 1973 et 17.2~\%{} en 1998.",
   '6.1.1.1')
ev(1957.23, 'commerce', 'Le traité de Rome',
   r"Le traité de Rome de 1957, l'achèvement de l'union douanière en 1968 et l'arrêt \emph{Cassis de Dijon} de 1979 préparent le marché unique, que le rapport de \cite{Cecchini1988} chiffrera. La Communauté économique européenne réunit six pays fondateurs.",
   '6.2.3.3', '', True, '25 mars 1957')
ev(1986, 'commerce', 'L’Acte unique et le marché unique',
   r"Le Livre blanc de 1985 et l'Acte unique de 1986 conduisent au marché unique du 1\textsuperscript{er} janvier 1993. Le rapport de \cite{Cecchini1988} en attendait un gain de 4.25 à 6.5~\%{} du PIB communautaire.",
   '6.2.3.3', '', True, '1986-1993')
ev(1990, 'commerce', 'L’hypermondialisation',
   r"\cite{SubramanianKessler2013} qualifient d'hypermondialisation la période de 1990 à 2008, durant laquelle le commerce mondial croît environ deux fois plus vite que le PIB. Selon la \cite{BanqueMondiale2026WDI}, le commerce passe de près de 40~\%{} du PIB mondial en 1990 à plus de 60~\%{} en 2008.",
   '6.1.1.1', '', True, '1990-2008')
ev(2001.95, 'commerce', 'La Chine entre à l’OMC',
   r"L'entrée de la Chine dans l'OMC, en 2001, accélère la substitution d'importations à la production industrielle domestique des pays avancés. \cite{Demmou2010} estime sa contribution aux pertes d'emplois industriels françaises entre 13~\%{} et un tiers selon la méthode.",
   '5.1.2.3', '', True, '11 décembre 2001')
ev(2008.5, 'commerce', 'La « slowbalisation »',
   r"\cite{ConstantinescuMattooRuta2020} estiment que l'élasticité du commerce mondial au PIB, supérieure à 2 du milieu des années 1980 à 2000, tombe à environ 1.3 ensuite. La maturité des chaînes de valeur ralentit la mondialisation des échanges.",
   '6.1.1.3', '', False, 'depuis 2008')
ev(2016.48, 'commerce', 'Le Brexit',
   r"Le Brexit, décidé par référendum en 2016 et effectif en 2020, réintroduit des barrières non tarifaires. L'\cite{OBR2024Brexit} anticipe une baisse d'environ 15~\%{} de l'intensité des échanges britanniques et de 4~\%{} de la productivité à long terme.",
   '6.2.3.3', '', True, '23 juin 2016')
ev(2019.95, 'commerce', 'L’organe d’appel de l’OMC paralysé',
   r"L'organe d'appel de l'OMC est paralysé depuis le 11 décembre 2019, et dix-neuf membres, dont l'Union européenne, créent en avril 2020 un arrangement d'appel provisoire. Selon la \cite{CE2026MPIA}, celui-ci compte 62 membres en septembre 2026, représentant 60.4~\%{} du commerce mondial.",
   '6.2.2.1', '', False, '11 décembre 2019')
ev(2022.15, 'commerce', 'La fragmentation en blocs',
   r"Selon \cite{GopinathEtAl2025}, depuis l'invasion de l'Ukraine en février 2022, le commerce entre blocs géopolitiques recule d'environ 12~\%{} de plus que le commerce à l'intérieur des blocs. \cite{Aiyar2023} estiment qu'une fragmentation sévère pourrait coûter jusqu'à 7~\%{} du PIB mondial.",
   '6.1.1.3', '', False, 'depuis 2022')
ev(2025.3, 'commerce', 'Les droits de douane américains de 2025',
   r"Le \cite{YaleBudgetLab2025} estime qu'en novembre 2025 le taux effectif moyen des droits de douane américains atteint 16.8~\%, son plus haut niveau depuis 1935. Selon \cite{TaxFoundation2026}, les droits perçus représentent 7.7~\%{} de la valeur des importations en 2025, contre 2.4~\%{} en 2024.",
   '6.1.1.3', '', True, '2025')
ev(2026.05, 'commerce', 'L’accord avec le Mercosur',
   r"Selon la \cite{CommissionEuropeenne2026Accords}, l'accord avec le Mercosur, signé le 17 janvier 2026, est appliqué provisoirement depuis mai 2026, alors que le Parlement européen a saisi la Cour de justice. L'Union applique 45 accords commerciaux avec 80 partenaires.",
   '6.2.2.3', '', True, '17 janvier 2026')
ev(2026.14, 'commerce', 'La Cour suprême invalide les droits d’urgence',
   r"Le 20 février 2026, la Cour suprême invalide les droits de douane fondés sur la loi d'urgence économique, que l'administration remplace par d'autres fondements. Le focus de la \cite{Douane2026FocusT3} fait ensuite état d'un rebond de 5~\%{} des exportations françaises vers les États-Unis au troisième trimestre 2026.",
   '6.1.1.3', '', False, '20 février 2026')
ev(2026.2, 'commerce', 'L’échec de la conférence de Yaoundé',
   r"Selon le \cite{WEF2026MC14}, la conférence ministérielle de l'OMC à Yaoundé, en mars 2026, s'achève sans prolonger le moratoire sur les droits applicables aux transmissions électroniques, en vigueur depuis 1998. L'épisode illustre la crise du multilatéralisme commercial.",
   '6.2.2.1', '', False, 'mars 2026')

# ====================================================================== techniques, entreprises, environnement
ev(1845, 'techniques', 'L’âge du chemin de fer et de l’acier',
   r"\cite{FreemanLouca2001} associent chaque cycle long à un paradigme technologique, le chemin de fer et l'acier dominant de 1845 à 1900 environ. \cite{Perez2002} montre que chaque vague s'accompagne d'une effervescence financière.",
   '1.1.2.1', '', True, '1845-1900')
ev(1913, 'techniques', 'Le fordisme',
   r"L'organisation scientifique du travail de \cite{Taylor1911} est prolongée par Ford avec la standardisation et le travail à la chaîne ; dès les années 1970, elle montre ses limites, comme le rappelle \cite{Norigeon2007}.",
   '2.1.2.2', '', True, 'années 1910')
ev(1920, 'techniques', 'La grande vague de productivité américaine',
   r"Selon \cite{Gordon2016}, la productivité horaire du travail aux États-Unis progresse de 2.8~\%{} par an entre 1920 et 1970. L'électrification et le moteur à combustion interne en sont, pour lui, les premières causes.",
   '2.1.2.2', '', False, '1920-1970')
ev(1945, 'techniques', 'L’âge de l’automobile et du pétrole',
   r"\cite{FreemanLouca2001} situent le paradigme de l'automobile, du pétrole et de la production fordiste de 1945 à 1990 environ.",
   '1.1.2.1', '', False, '1945-1990')
ev(1972, 'techniques', 'Le rapport Meadows sur les limites à la croissance',
   r"Le rapport \cite{Meadows1972} ne préconise pas la croissance zéro mais la stabilisation de l'échelle physique de l'économie. Les réexamens de Graham Turner en 2008 et 2014 concluent que son scénario de référence a suivi d'assez près l'évolution constatée.",
   '5.1.1.3', '', True)
ev(2009, 'techniques', 'La naissance de Bitcoin',
   r"Lorsque Bitcoin est créé en 2009, toutes les chaînes de blocs sont publiques, comme le mentionnent \cite{Hossen2024}. Son offre est plafonnée à 21 millions d'unités, la récompense des mineurs étant divisée par deux environ tous les quatre ans, mécanisme dont \cite{Meynkhard2019} étudie l'effet sur le cours.",
   '4.4.1.1', '', True, '2009')
ev(2015.95, 'techniques', 'L’accord de Paris sur le climat',
   r"L'accord de Paris sur le climat est signé en 2015 ; les États-Unis annoncent en janvier 2025 un nouveau retrait, effectif un an plus tard. L'\cite{AIE2024} prévoit néanmoins un pic de la demande mondiale de pétrole avant la fin de la décennie, sous l'effet des véhicules électriques et de l'efficacité énergétique.",
   '4.2.3.2', '', True, 'décembre 2015')
ev(2021.6, 'techniques', 'La loi Climat et résilience et le ZAN',
   r"La loi climat et résilience de 2021, complétée par la loi zéro artificialisation nette de 2023, impose de réduire de moitié la consommation d'espaces naturels d'ici 2031. La \cite{CourComptes2026Reindustrialisation} relève que cet objectif entre en tension avec la réindustrialisation.",
   '5.1.2.3', '', False, 'août 2021')
ev(2022.7, 'techniques', 'The Merge d’Ethereum',
   r"La mise à jour \og The Merge\fg{} du 15 septembre 2022 fait passer Ethereum de la preuve de travail à la preuve d'enjeu. L'\cite{EthereumMerge2025} rappelle qu'elle a réduit d'environ 99.95~\%{} la consommation d'énergie du réseau.",
   '4.4.1.3', '', False, '15 septembre 2022')
ev(2022, 'techniques', 'La production nucléaire au plus bas',
   r"En 2022, la production nucléaire française tombe à 279~TWh, son plus bas niveau depuis 1988, et la France devient importatrice nette d'électricité pour la première fois depuis 1980, selon \cite{RTE2023Bilan2022}. La corrosion sous contrainte et les reports de maintenance en sont la cause.",
   '3.2.3.1', '', True)
ev(2025, 'techniques', 'Les prix négatifs de l’électricité',
   r"Selon \cite{RTE2026Bilan}, la France connaît 513 heures de prix spot négatifs en 2025, contre 352 en 2024, pour une production décarbonée à 95~\%. La demande étant inélastique à court terme, les prix de gros sont très volatils et peuvent devenir négatifs.",
   '3.2.3.1', '', False)
ev(2025.45, 'techniques', 'L’IA générative dans le creux de la désillusion',
   r"Dans son cycle de la \emph{hype} consacré à l'intelligence artificielle publié en juin 2025, \cite{Gartner2025GenAI} place l'IA générative dans le creux de la désillusion. Elle occupait l'année précédente le pic des attentes exagérées.",
   '4.2.1.2', '', False, 'juin 2025')
ev(2026, 'techniques', 'Le mécanisme d’ajustement carbone aux frontières',
   r"Le mécanisme d'ajustement carbone aux frontières entre dans sa phase définitive le 1\textsuperscript{er} janvier 2026. Selon la \cite{Douanes2025MACF}, le règlement de simplification d'octobre 2025 exempte les importateurs de moins de 50 tonnes par an et reporte au 1\textsuperscript{er} février 2027 la vente des certificats.",
   '3.3.1.3', '', True, r'1\textsuperscript{er} janvier 2026')

# ====================================================================== compléments (17 décembre 2026)
ev(1890.5, 'techniques', 'Le Sherman Act',
   r"Le droit de la concurrence naît aux États-Unis avec le Sherman Act de 1890, complété en 1914 par le Clayton Act et la création de la Federal Trade Commission. Son interprétation passe de l'école de Harvard à l'école de Chicago, puis au mouvement néo-brandeisien, comme le retrace \cite{Campagnola2019}.",
   '3.4.3.1', '', True, '1890')
ev(1950.1, 'france', 'La création du SMIG',
   r"Le SMIG, ancêtre du SMIC, est créé en 1950 et indexé sur les prix en 1952 dans un contexte de forte inflation, comme l'indique \cite{Damge2023}. L'indexation protège le pouvoir d'achat des salariés les moins payés.",
   '4.1.1.2', '', False, '11 février 1950')
ev(2011.2, 'techniques', 'Fukushima et les chaînes d’approvisionnement',
   r"Comme le rappellent \cite{Brulhart2016}, le séisme et le tsunami du Tōhoku de mars 2011, suivis de la catastrophe nucléaire de Fukushima, provoquent des arrêts de production chez Toyota, Nissan et Honda. La crise révèle la fragilité des chaînes d'approvisionnement tendues.",
   '2.3.1.1', '', False, 'mars 2011')
ev(2012.2, 'commerce', 'Le traité budgétaire européen',
   r"Le traité sur la stabilité, la coordination et la gouvernance, signé en 2012 et entré en vigueur en 2013, impose un plafond de déficit structurel de 0.5~\%{} du PIB. Il est jugé excessivement procyclique par de nombreux économistes, selon \cite{BankofFinland2024}.",
   '4.2.2.1', '', True, '2 mars 2012')
ev(2013, 'france', 'Le CICE',
   r"Le crédit d'impôt pour la compétitivité et l'emploi est institué en 2013 en réponse au rapport \cite{Gallois2012} sur la compétitivité industrielle. Assis sur les salaires jusqu'à 2.5 SMIC, son taux passe de 4~\%{} en 2013 à 6~\%{} en 2014.",
   '5.3.3.1', '', True, r'1\textsuperscript{er} janvier 2013')
ev(2014.45, 'monnaie', 'Les taux négatifs de la BCE',
   r"La BCE maintient un taux de dépôt négatif de juin 2014 à juillet 2022, avec un plancher de $-0.5$~\%, et la Banque nationale suisse un taux de $-0.75$~\%{} jusqu'en septembre 2022, selon \cite{LaFinancePourTous2023}. Les banques centrales franchissent ainsi la borne du zéro.",
   '4.1.2.2', '', True, 'juin 2014')
ev(2023.4, 'monnaie', 'Le règlement MiCA',
   r"Le règlement européen MiCA de l'\cite{UE2023MiCA}, pleinement applicable depuis décembre 2024, impose aux prestataires de services sur crypto-actifs agrément, ségrégation des actifs et fonds propres. Il rapproche ces plateformes du modèle des infrastructures de marché régulées.",
   '4.4.1.3', '', False, '2023')
ev(2025.5, 'commerce', 'L’instrument SAFE et le réarmement européen',
   r"Le réarmement est financé notamment par l'instrument SAFE adopté par le \cite{Conseil2025SAFE}. Il soutient d'autant moins l'activité européenne que les équipements sont importés.",
   '5.4.1.3', '', False, '2025')
ev(2026.12, 'france', 'La réforme des retraites suspendue',
   r"La loi de financement de la sécurité sociale pour 2026 suspend jusqu'au 1\textsuperscript{er} janvier 2028 la réforme des retraites de 2023, selon \cite{ViePublique2026LFSS}. La génération 1964 part à 62 ans et 9 mois avec 170 trimestres.",
   '5.4.2.2', '', True, '2026')
ev(2026.39, 'monnaie', 'Kevin Warsh à la tête de la Réserve fédérale',
   r"La Fed est présidée depuis le 22 mai 2026 par Kevin Warsh, qui a succédé à Jerome Powell, selon \cite{CBS2026Warsh}. Christine Lagarde a annoncé qu'elle quitterait la présidence de la BCE le 7 février 2027, comme l'indique la \cite{BCE2026Lagarde}.",
   '4.1.2.1', '', False, '22 mai 2026')

# ====================================================================== sources primaires (17 décembre 2026, 11 h 20)
ev(1800.05, 'monnaie', 'Création de la Banque de France',
   r"La Banque de France est créée le 18 janvier 1800 par un groupe de banquiers, à l'instigation du Premier consul, selon l'histoire publiée par la \cite{BDF2026Histoire}. Société privée mais \og banque publique\fg, elle émet des billets payables à vue en contrepartie de l'escompte d'effets de commerce, et obtient en 1803 le privilège d'émission pour Paris.",
   '4.1.2.1', '', False, '18 janvier 1800')
ev(1803.3, 'monnaie', 'Le franc germinal',
   r"Avec la création du franc germinal en 1803, Bonaparte assigne à la monnaie un poids fixe d'argent et d'or, garant de la stabilité des transactions, rappelle la \cite{BDF2025Collections}.",
   '4.1.1.1', '', False, '1803')
ev(1806, 'france', 'La Banque de France placée sous l’autorité d’un gouverneur',
   r"Après la crise financière de 1805, les statuts de la Banque de France sont modifiés : elle est désormais dirigée par un gouverneur et deux sous-gouverneurs nommés par le chef de l'État, selon la \cite{BDF2026Histoire}. L'État prend ainsi une place prépondérante dans la direction de l'institut d'émission.",
   '4.1.2.1', '', False, '1806')
ev(1907.8, 'crises', 'La panique de 1907',
   r"Selon \cite{MoenTallman2015}, la panique de 1907 est la première crise financière mondiale du vingtième siècle : partie des sociétés fiduciaires new-yorkaises, elle transforme une récession en une contraction que seule la Grande Dépression surpassera. Elle lance le mouvement de réforme monétaire qui aboutit à la création de la Réserve fédérale.",
   '5.2.3.1', '', False, 'octobre 1907')
ev(1944.55, 'monnaie', 'La conférence de Bretton Woods',
   r"Les statuts du Fonds monétaire international sont adoptés le 22 juillet 1944 à la conférence monétaire et financière des Nations unies de Bretton Woods et entrent en vigueur le 27 décembre 1945, selon le \cite{FMI1944Statuts}. Les quarante-quatre pays représentés y créent le FMI, qui commence ses opérations en mars 1947, rappelle la chronologie du \cite{FMI2022Chronologie}.",
   '6.3.2.2', '', False, r'1\textsuperscript{er}-22 juillet 1944')
ev(1945.77, 'france', 'La création de la Sécurité sociale',
   r"Les ordonnances des 4 et 19 octobre 1945 créent le système de sécurité sociale, selon le modèle bismarckien d'une gestion par les partenaires sociaux et d'un financement par des cotisations des employeurs et des salariés, rappelle la \cite{SecuSociale2021Dates}. L'ordonnance du 4 octobre crée un régime général destiné à rassembler l'ensemble des actifs, selon la \cite{DSS2012Reperes}.",
   '5.3.1.2', '', False, '4 et 19 octobre 1945')
ev(1948, 'commerce', 'Le GATT',
   r"Les vingt-trois parties contractantes originelles concluent leurs négociations tarifaires en 1947, et l'accord général sur les tarifs douaniers et le commerce entre provisoirement en vigueur le 1\textsuperscript{er} janvier 1948, retrace l'\cite{OMC2013CreationSysteme}.",
   '6.2.2.1', '', False, r'1\textsuperscript{er} janvier 1948')
ev(1951.3, 'commerce', 'La CECA',
   r"Le traité instituant la Communauté européenne du charbon et de l'acier, signé à Paris le 18 avril 1951, entre en vigueur le 23 juillet 1952, rappelle le \cite{PE2026TraitesInitiaux}. La mise en commun du charbon et de l'acier par six pays constitue la première étape de l'intégration européenne.",
   '6.2.3.3', '', False, '18 avril 1951')
ev(1982.6, 'crises', 'La crise de la dette latino-américaine',
   r"La crise éclate en août 1982, lorsque le ministre mexicain des finances, Jesús Silva Herzog, annonce que son pays ne peut plus assurer le service de sa dette extérieure, retrace la \cite{FRH2013DetteLatine}. De nombreux pays d'Amérique latine ne peuvent plus honorer leur dette pendant les années 1980, souvent appelées la \og décennie perdue\fg.",
   '6.4.1.1', '', False, 'août 1982')
ev(1987.3, 'techniques', 'Le rapport Brundtland',
   r"La Commission mondiale sur l'environnement et le développement publie en avril 1987 son rapport \emph{Notre avenir à tous}, qui définit le développement durable, et ses recommandations conduisent au sommet de la Terre de Rio, selon l'\cite{ONU2007Brundtland}. Le rapport définit la durabilité comme la satisfaction des besoins des générations actuelles sans compromettre la capacité des générations futures à satisfaire les leurs, rappelle l'\cite{CCNUCC2024Rio}.",
   '5.2.3.2', '', False, 'avril 1987')
ev(1987.8, 'crises', 'Le lundi noir de 1987',
   r"Le 19 octobre 1987, l'indice Dow Jones perd 22.6~\%{} en une seule séance, la plus forte baisse journalière de son histoire, selon la \cite{FRH2013Crash1987}. Le lendemain, la Réserve fédérale annonce qu'elle se tient prête à fournir des liquidités au système financier.",
   '4.2.1.2', '', False, '19 octobre 1987')
ev(1988.92, 'france', 'Le revenu minimum d’insertion',
   r"La loi du 1\textsuperscript{er} décembre 1988 crée le revenu minimum d'insertion, prestation versée sous condition de ressources, selon la \cite{DSS2012Reperes}.",
   '5.1.2.2', '', False, r'1\textsuperscript{er} décembre 1988')
ev(1989.2, 'techniques', 'L’invention du Web',
   r"Tim Berners-Lee invente le World Wide Web en 1989 au CERN, et le CERN place le logiciel dans le domaine public le 30 avril 1993, selon le \cite{CERN2024Web}. Cette décision permet au Web de se diffuser librement.",
   '5.4.1.1', '', False, '1989')
ev(1992.1, 'commerce', 'Le traité de Maastricht',
   r"Le traité sur l'Union européenne, signé à Maastricht le 7 février 1992, entre en vigueur le 1\textsuperscript{er} novembre 1993, rappelle le \cite{PE2026Maastricht}. Il crée une Union européenne fondée sur trois piliers.",
   '6.3.3.3', '', False, '7 février 1992')
ev(1992.45, 'techniques', 'Le sommet de la Terre de Rio',
   r"Lors du sommet de la Terre de 1992 à Rio de Janeiro, les gouvernements fondent trois conventions, sur les changements climatiques, la diversité biologique et la lutte contre la désertification, selon l'\cite{CCNUCC2024Rio}.",
   '5.2.3.2', '', False, 'juin 1992')
ev(1993.6, 'france', 'L’indépendance de la Banque de France',
   r"La loi du 4 août 1993 donne son indépendance à la Banque de France, rappelle la \cite{BDF2025Colloque}. L'institution intègre ensuite l'Eurosystème avec la naissance de l'euro, le 1\textsuperscript{er} janvier 1999, selon la \cite{BDF2026Histoire}.",
   '4.1.2.1', '', False, '4 août 1993')
ev(1994.29, 'commerce', 'L’accord de Marrakech',
   r"L'accord de Marrakech instituant l'Organisation mondiale du commerce est signé le 15 avril 1994 et entre en vigueur le 1\textsuperscript{er} janvier 1995, selon l'\cite{OMC2016Textes}. Il conclut le cycle d'Uruguay, ouvert en 1986.",
   '6.2.2.1', '', False, '15 avril 1994')
ev(1995, 'commerce', 'La naissance de l’OMC',
   r"La création de l'OMC, le 1\textsuperscript{er} janvier 1995, marque la plus grande réforme du commerce international depuis la Seconde Guerre mondiale, selon l'\cite{OMC2022Histoire}. Alors que le GATT régissait surtout le commerce des marchandises, l'OMC couvre aussi les services et la propriété intellectuelle et ouvre de nouvelles procédures de règlement des différends.",
   '6.2.2.1', '', False, r'1\textsuperscript{er} janvier 1995')
ev(1997.95, 'techniques', 'Le protocole de Kyoto',
   r"Le protocole de Kyoto, adopté le 11 décembre 1997 et entré en vigueur le 16 février 2005, engage les pays industrialisés et les économies en transition à limiter ou réduire leurs émissions de gaz à effet de serre selon des objectifs individuels, selon l'\cite{CCNUCC2025Kyoto}. La convention-cadre ne leur demandait jusque-là que d'adopter des politiques et d'en rendre compte.",
   '3.3.1.3', '', False, '11 décembre 1997')
ev(1998.42, 'monnaie', 'La Banque centrale européenne',
   r"Le 1\textsuperscript{er} juin 1998, la Banque centrale européenne remplace l'Institut monétaire européen, dont le président, Wim Duisenberg, devient son premier président, selon la \cite{BCE2024Histoire}. Elle prépare l'introduction de l'euro le 1\textsuperscript{er} janvier 1999 et celle des billets et des pièces le 1\textsuperscript{er} janvier 2002.",
   '4.1.2.1', '', False, r'1\textsuperscript{er} juin 1998')
ev(2002, 'monnaie', 'L’euro fiduciaire',
   r"Les billets et les pièces en euros sont mis en circulation le 1\textsuperscript{er} janvier 2002, selon la \cite{BCE2024Histoire}.",
   '4.1.2.1', '', False, r'1\textsuperscript{er} janvier 2002')
ev(2005, 'techniques', 'Le marché européen du carbone',
   r"Lancé en 2005, le système d'échange de quotas d'émission de l'Union européenne est le premier marché du carbone au monde, selon la \cite{CE2026SEQE}. Il couvre la production d'électricité et de chaleur, l'industrie manufacturière et l'aviation, soit environ 40~\%{} des émissions de l'Union, et en est à sa quatrième phase (2021-2030).",
   '3.3.1.3', '', False, r'1\textsuperscript{er} janvier 2005')
ev(2015.06, 'monnaie', 'L’assouplissement quantitatif de la BCE',
   r"Le 22 janvier 2015, la BCE annonce un programme étendu d'achats d'actifs, qui ajoute les obligations souveraines à ses achats pour un total de 60 milliards d'euros par mois, prévus au moins jusqu'en septembre 2016, selon le communiqué de la \cite{BCE2015APP}, qui le présente comme destiné à remplir le mandat de stabilité des prix.",
   '4.1.2.2', '', False, '22 janvier 2015')

# ====================================================================== sources primaires, second lot (17 décembre 2026, 11 h 45)
ev(1720.9, 'crises', 'La banqueroute du système de Law',
   r"La banque d'émission de John Law fait faillite en 1720, et la \cite{BDF2023Territoires} range cet épisode parmi les tentatives infructueuses de création d'une banque centrale qui précèdent sa propre fondation, en 1800.",
   '4.1.2.1', '', False, '1720')
ev(1797.7, 'france', 'La banqueroute des deux tiers',
   r"L'hyperinflation née du financement monétaire des guerres révolutionnaires débouche en 1797 sur le défaut de l'État sur les deux tiers de sa dette publique, selon la \cite{BDF2023Territoires}. Cet épisode précède de peu la création de la Banque de France.",
   '5.4.3.3', '', False, '1797')
ev(1846.45, 'commerce', 'L’abrogation des Corn Laws',
   r"Les lois sur les blés, protectionnistes, sont abrogées en 1846 par le Premier ministre conservateur Robert Peel, sous la pression de la Ligue contre les lois sur les blés et dans le contexte de la famine irlandaise, rappelle le \cite{ParlementUK2019CornLaws}. Dès leur adoption, en mars 1815, onze pairs avaient déposé une protestation formelle à la Chambre des lords, selon la même page du \cite{ParlementUK2019CornLaws}.",
   '6.2.1.1', '', False, '1846')
ev(1948.29, 'commerce', 'L’OECE et le plan Marshall',
   r"L'Organisation européenne de coopération économique est instituée le 16 avril 1948 pour répartir l'aide américaine du plan Marshall entre ses dix-huit membres, selon l'\cite{OCDE2024OECE}. Elle est transformée en Organisation de coopération et de développement économiques par la convention signée à Paris le 14 décembre 1960, entrée en vigueur le 30 septembre 1961, rappelle l'\cite{OCDE2024Histoire}.",
   '5.2.2.3', '', False, '16 avril 1948')
ev(2001.58, 'france', 'La LOLF',
   r"La loi organique relative aux lois de finances, promulguée le 1\textsuperscript{er} août 2001, remplace l'ordonnance du 2 janvier 1959 et réorganise le budget de l'État en missions et programmes, selon \cite{ViePublique2020LOLF}. Elle s'applique pleinement à partir du 1\textsuperscript{er} janvier 2006, d'après la \cite{Budget2012GuideLOLF}.",
   '5.3.1.1', '', False, r'1\textsuperscript{er} août 2001')

# ====================================================================== sources primaires, troisième lot (17 décembre 2026, 12 h)
# --- protection sociale (Sécurité sociale, « Les grandes dates ») ---
ev(1898.27, 'france', 'La loi sur les accidents du travail',
   r"La loi du 8 avril 1898 protège les salariés de l'industrie contre les accidents du travail, rappelle la \cite{SecuSociale2021Dates}. C'est la première loi d'assurance sociale française, après le système complet créé en Allemagne par Bismarck de 1881 à 1889.",
   '5.3.1.2', '', False, '8 avril 1898')
ev(1910.26, 'france', 'Les retraites ouvrières et paysannes',
   r"La loi du 5 avril 1910 crée le premier régime de retraite interprofessionnel, destiné aux salariés modestes de l'industrie et de l'agriculture, selon la \cite{SecuSociale2021Dates}.",
   '5.4.2.2', '', False, '5 avril 1910')
ev(1928.26, 'france', 'Les assurances sociales',
   r"La loi du 5 avril 1928, complétée par celle du 30 avril 1930, institue la première assurance sociale complète et obligatoire pour les salariés de l'industrie et du commerce, selon la \cite{SecuSociale2021Dates}.",
   '5.3.1.2', '', False, '5 avril 1928')
ev(1932.19, 'france', 'Les allocations familiales obligatoires',
   r"La loi du 11 mars 1932 rend obligatoires les premières allocations familiales, financées par les employeurs, selon la \cite{SecuSociale2021Dates}.",
   '5.1.2.2', '', False, '11 mars 1932')
ev(1956.5, 'france', 'Le minimum vieillesse',
   r"La loi du 30 juin 1956 institue l'allocation minimale de vieillesse, selon la \cite{SecuSociale2021Dates}.",
   '5.4.2.2', '', False, '30 juin 1956')
ev(1967.6, 'france', 'Les ordonnances Jeanneney',
   r"Les quatre ordonnances de 1967 séparent le régime général en trois branches, maladie, vieillesse et famille, gérées par trois caisses nationales, et créent l'ACOSS, chargée de la trésorerie, selon la \cite{SecuSociale2021Dates}.",
   '5.3.1.2', '', False, '1967')
ev(1978.0, 'france', 'Des prestations familiales universelles',
   r"Depuis le 1\textsuperscript{er} janvier 1978, en application de la loi du 12 juillet 1977, tous les résidents bénéficient des prestations familiales, quelle que soit leur activité, selon la \cite{SecuSociale2021Dates}.",
   '5.1.2.2', '', False, r'1\textsuperscript{er} janvier 1978')
ev(1982.23, 'france', 'La retraite à 60 ans',
   r"L'ordonnance du 26 mars 1982 abaisse l'âge de la retraite à 60 ans, selon la \cite{SecuSociale2021Dates}.",
   '5.4.2.2', '', False, '26 mars 1982')
ev(1990.99, 'france', 'La contribution sociale généralisée',
   r"La loi du 29 décembre 1990 crée la contribution sociale généralisée, prélevée sur tous les types de revenus, selon la \cite{SecuSociale2021Dates}.",
   '5.3.1.2', '', False, '29 décembre 1990')
ev(1996.14, 'france', 'Le plan Juppé et les lois de financement de la sécurité sociale',
   r"Annoncé le 15 novembre 1995, le plan Juppé conduit à la révision constitutionnelle du 22 février 1996, qui crée les lois de financement de la sécurité sociale, et à l'ordonnance du 24 janvier 1996 qui institue la CRDS pour financer la CADES, selon la \cite{SecuSociale2021Dates}.",
   '5.3.1.2', '', False, '22 février 1996')
ev(1999.57, 'france', 'La couverture maladie universelle',
   r"La loi du 27 juillet 1999 crée la couverture maladie universelle, selon la \cite{SecuSociale2021Dates}.",
   '5.4.2.4', '', False, '27 juillet 1999')
ev(2003.64, 'france', 'La réforme des retraites de 2003',
   r"La loi du 21 août 2003 réforme les retraites en jouant sur la durée de cotisation et les départs anticipés, selon la \cite{SecuSociale2021Dates}.",
   '5.4.2.2', '', False, '21 août 2003')
ev(2008.92, 'france', 'Le revenu de solidarité active',
   r"La loi du 1\textsuperscript{er} décembre 2008 crée le revenu de solidarité active, qui remplace le revenu minimum d'insertion, selon la \cite{SecuSociale2021Dates}.",
   '5.1.2.2', '', False, r'1\textsuperscript{er} décembre 2008')
ev(2010.86, 'france', 'L’âge légal porté à 62 ans',
   r"La loi du 9 novembre 2010 relève l'âge légal de départ de 60 à 62 ans et l'âge du taux plein de 65 à 67 ans, selon la \cite{SecuSociale2021Dates}.",
   '5.4.2.2', '', False, '9 novembre 2010')
ev(2020.6, 'france', 'La cinquième branche',
   r"La loi du 7 août 2020 crée un cinquième risque de la sécurité sociale, l'autonomie, géré par la CNSA, selon la \cite{SecuSociale2021Dates}.",
   '5.4.2.4', '', False, '7 août 2020')
# --- cycles du GATT (OMC) ---
ev(1950.5, 'commerce', 'L’abandon de la charte de La Havane',
   r"Le gouvernement américain annonce en 1950 qu'il ne demandera pas au Congrès de ratifier la charte de La Havane, ce qui met fin au projet d'Organisation internationale du commerce, retrace l'\cite{OMC2026Cycles}.",
   '6.2.2.1', '', False, '1950')
ev(1960.7, 'commerce', 'Le Dillon Round',
   r"Le cycle Dillon, mené à Genève en 1960-1961, réunit vingt-six pays autour des droits de douane, selon l'\cite{OMC2026Cycles}.",
   '6.2.2.1', '', False, '1960-1961')
ev(1964.4, 'commerce', 'Le Kennedy Round',
   r"Le cycle Kennedy, mené à Genève de 1964 à 1967, réunit soixante-deux pays et porte, au-delà des droits de douane, sur les mesures antidumping, selon l'\cite{OMC2026Cycles}.",
   '6.2.2.1', '', False, '1964-1967')
ev(1973.7, 'commerce', 'Le Tokyo Round',
   r"Le cycle de Tokyo, mené de 1973 à 1979 par 102 pays, abaisse d'environ un tiers les droits de douane des neuf principaux marchés industriels, ramenant le droit moyen sur les produits industriels à 4.7~\%, selon l'\cite{OMC2026Cycles}. Il porte aussi sur les mesures non tarifaires et sur des accords-cadres.",
   '6.2.2.1', '', False, '1973-1979')
ev(1986.72, 'commerce', 'L’ouverture du cycle d’Uruguay',
   r"Le cycle d'Uruguay, huitième et plus ambitieux des cycles du GATT, s'ouvre en 1986 et dure sept ans et demi : 123 pays y négocient sur les services, la propriété intellectuelle, l'agriculture, les textiles et le règlement des différends, selon l'\cite{OMC2026Cycles}.",
   '6.2.2.1', '', False, '1986')
# --- élargissements de la zone euro (BCE) ---
ev(2001.01, 'monnaie', 'La Grèce adopte l’euro',
   r"Entrée dans l'Union en 1981, la Grèce adopte l'euro en 2001, deux ans après les onze pays fondateurs, selon la \cite{BCE2026PaysEuro}.",
   '6.3.3.3', '', False, '2001')
ev(2007.01, 'monnaie', 'La Slovénie, premier pays de l’élargissement de 2004 dans l’euro',
   r"La Slovénie, membre de l'Union depuis 2004, adopte l'euro en 2007, suivie de Chypre et de Malte en 2008 et de la Slovaquie en 2009, selon la \cite{BCE2026PaysEuro}.",
   '6.3.3.3', '', False, '2007')
ev(2011.01, 'monnaie', 'Les États baltes rejoignent l’euro',
   r"Les trois États baltes, entrés dans l'Union en 2004, adoptent l'euro l'un après l'autre : l'Estonie en 2011, la Lettonie en 2014 et la Lituanie en 2015, selon la \cite{BCE2026PaysEuro}.",
   '6.3.3.3', '', False, '2011-2015')
ev(2023.01, 'monnaie', 'La Croatie adopte l’euro',
   r"La Croatie, membre de l'Union depuis 2013, adopte l'euro en 2023 et devient le vingtième membre de la zone, selon la \cite{BCE2026PaysEuro}.",
   '6.3.3.3', '', False, '2023')
# --- crises financières (Federal Reserve History) ---
ev(1933.2, 'crises', 'Les vacances bancaires de 1933',
   r"Pendant une semaine entière, en mars 1933, toutes les opérations bancaires sont suspendues aux États-Unis, d'après la \cite{FRH2026Stabilite}, qui retrace aussi les paniques régionales devenues crise nationale à l'automne 1931.",
   '5.2.3.1', '', False, 'mars 1933')
ev(1933.45, 'monnaie', 'Le Glass-Steagall Act',
   r"Le Banking Act de 1933, couramment appelé Glass-Steagall, longuement débattu avant son adoption, compte parmi les réformes bancaires américaines de 1932-1933 que retrace la \cite{FRH2026Stabilite}.",
   '4.1.2.3', '', False, '1933')
ev(1984.4, 'crises', 'Continental Illinois, « trop grande pour faire faillite »',
   r"La crise de la banque Continental Illinois en 1984 popularise l'expression \og trop grande pour faire faillite\fg, selon la \cite{FRH2026Stabilite}, et compte parmi les grands chocs de la période de la grande modération recensés par la \cite{FRH2013GrandeModeration}.",
   '4.1.2.3', '', False, '1984')
ev(1986.5, 'crises', 'La crise des caisses d’épargne américaines',
   r"Les années 1980 sont une période de difficultés pour le secteur financier américain, en particulier pour les caisses d'épargne (\emph{savings and loans}), selon la \cite{FRH2026Stabilite}.",
   '4.1.2.3', '', False, 'années 1980')
ev(2001.7, 'crises', 'Les attentats du 11 septembre 2001',
   r"Après les attentats du 11 septembre 2001, la Réserve fédérale mène la riposte immédiate et use de ses larges pouvoirs pour limiter les répercussions économiques et soutenir le système financier, selon la \cite{FRH2026Stabilite}.",
   '4.1.2.2', '', False, '11 septembre 2001')
ev(2007.6, 'crises', 'La crise des subprimes',
   r"La crise de 2007-2010 vient en partie de l'extension des crédits hypothécaires à des emprunteurs à risque, et la Réserve fédérale y répond par une série de programmes de crédit, selon la \cite{FRH2026Stabilite}.",
   '4.2.1.2', '', False, '2007')
# --- techniques ---
ev(1948.0, 'techniques', 'Le transistor',
   r"Le prix Nobel de physique 1956 récompense William Shockley, John Bardeen et Walter Brattain, des laboratoires Bell, pour leurs recherches sur les semi-conducteurs et la découverte de l'effet transistor, selon la \cite{Nobel1956Physique}. Le discours de remise du prix situe cette découverte en 1948, rappelle la \cite{Nobel1956Ceremonie}.",
   '5.4.1.1', '', False, '1948')
ev(2007.02, 'techniques', 'L’iPhone',
   r"Le 9 janvier 2007, Apple présente l'iPhone, qui réunit un téléphone mobile, un baladeur à écran tactile et un appareil de communication sur Internet, piloté avec les doigts sur un grand écran multipoint, selon le communiqué de presse d'\cite{Apple2007iPhone}.",
   '3.2.3.3', '', False, '9 janvier 2007')
ev(2022.91, 'techniques', 'ChatGPT',
   r"OpenAI met en ligne ChatGPT le 30 novembre 2022, en accès gratuit pendant une phase de test, selon \cite{OpenAI2022ChatGPT}. En juillet 2025, l'outil compte plus de 700 millions d'utilisateurs hebdomadaires, près de 10~\%{} de la population adulte mondiale, d'après \cite{OpenAI2025Usages}.",
   '5.4.1.1', '', False, '30 novembre 2022')

# ====================================================================== sources primaires, quatrième lot (17 décembre 2026, 12 h 10)
ev(1906.53, 'france', 'Le repos hebdomadaire',
   r"La loi du 13 juillet 1906 généralise le repos hebdomadaire, selon les annexes d'un rapport publié par \cite{ViePublique2019TempsPartiel}.",
   '5.3.3.3', '', False, '13 juillet 1906')
ev(1919.31, 'france', 'La journée de huit heures',
   r"La loi du 23 avril 1919 institue la journée de huit heures, c'est-à-dire la semaine de 48 heures, rappelle le \cite{MinTravail1999HuitHeures}.",
   '5.3.3.3', '', False, '23 avril 1919')
ev(1982.04, 'france', 'Les 39 heures et la cinquième semaine de congés payés',
   r"L'ordonnance du 16 janvier 1982 fixe la durée hebdomadaire du travail à 39 heures et instaure la cinquième semaine de congés payés, selon l'histoire du ministère publiée par le \cite{MinTravail2008Histoire}.",
   '5.3.3.3', '', False, '16 janvier 1982')
ev(1998.45, 'france', 'Les 35 heures',
   r"Les lois Aubry du 13 juin 1998 et du 19 janvier 2000 réduisent la durée légale du travail à 35 heures par semaine, rappelle un article de la revue \cite{TravailEmploi2004Aubry}, qui souligne qu'elles vont bien au-delà d'une simple réduction de la durée légale.",
   '5.3.3.3', '', False, '13 juin 1998')
ev(1950.35, 'commerce', 'La déclaration Schuman',
   r"La déclaration du 9 mai 1950, par laquelle Robert Schuman propose de mettre en commun le charbon et l'acier, est considérée comme l'acte fondateur de la construction européenne, rappelle le \cite{PE2025Schuman}.",
   '6.2.3.3', '', False, '9 mai 1950')
ev(1973.0, 'commerce', 'Le premier élargissement',
   r"Le 1\textsuperscript{er} janvier 1973, le Danemark, l'Irlande et le Royaume-Uni adhèrent à la CEE, selon l'\cite{UE2025Elargissement}.",
   '6.2.3.3', '', False, r'1\textsuperscript{er} janvier 1973')
ev(1981.0, 'commerce', 'L’adhésion de la Grèce',
   r"La Grèce devient le 1\textsuperscript{er} janvier 1981 le dixième pays membre de la CEE, que rejoignent l'Espagne et le Portugal le 1\textsuperscript{er} janvier 1986, portant à douze le nombre de membres, selon l'\cite{UE2025Elargissement}.",
   '6.2.3.3', '', False, r'1\textsuperscript{er} janvier 1981')
ev(1995.01, 'commerce', 'L’Europe des Quinze',
   r"L'Autriche, la Finlande et la Suède adhèrent le 1\textsuperscript{er} janvier 1995 à l'Union européenne, qui compte alors quinze membres, selon l'\cite{UE2025Elargissement}.",
   '6.2.3.3', '', False, r'1\textsuperscript{er} janvier 1995')
ev(2004.33, 'commerce', 'Le grand élargissement',
   r"Le 1\textsuperscript{er} mai 2004, dix pays entrent dans l'Union (Chypre, l'Estonie, la Hongrie, la Lettonie, la Lituanie, Malte, la Pologne, la République tchèque, la Slovaquie et la Slovénie) : c'est le plus grand élargissement, par le nombre de pays comme de personnes, selon l'\cite{UE2025Elargissement}.",
   '6.2.3.3', '', False, r'1\textsuperscript{er} mai 2004')

# ====================================================================== sources primaires, cinquième lot (17 décembre 2026, 12 h 40)
# --- réglementation bancaire (BRI, histoire du Comité de Bâle) ---
ev(1974.95, 'monnaie', 'Le Comité de Bâle',
   r"Les gouverneurs des banques centrales du G10 créent le Comité de Bâle sur le contrôle bancaire à la fin de 1974, après la faillite de la banque Herstatt, selon la \cite{BRI2026ComiteBale}. Le concordat de 1975 répartit entre autorités nationales la surveillance des implantations bancaires à l'étranger.",
   '4.1.2.3', '', False, 'fin 1974')
ev(1988.54, 'monnaie', 'L’accord de Bâle sur les fonds propres',
   r"L'accord de Bâle sur les fonds propres, approuvé par les gouverneurs du G10 en juillet 1988, fixe aux banques des exigences minimales de capital, selon la \cite{BRI2026ComiteBale}. Le début de la crise de la dette latino-américaine avait avivé les inquiétudes sur les ratios de fonds propres des banques, rappelle la \cite{BRI2026ComiteBale}.",
   '4.1.2.3', '', False, 'juillet 1988')
ev(2004.46, 'monnaie', 'Bâle II',
   r"Le cadre révisé dit Bâle II est publié en juin 2004, et sa version complète en juin 2006, selon la \cite{BRI2026ComiteBale}.",
   '4.1.2.3', '', False, 'juin 2004')
ev(2010.95, 'monnaie', 'Bâle III',
   r"L'accord de Bâle III est approuvé par le G20 au sommet de Séoul en novembre 2010 et publié en décembre 2010, avec une mise en œuvre étalée de 2013 à 2019, selon la \cite{BRI2026ComiteBale}. Le Comité achève ses réformes de l'après-crise en 2017.",
   '4.1.2.3', '', False, 'décembre 2010')
# --- Fonds monétaire international (chronologie du FMI) ---
ev(1956.8, 'crises', 'La crise de Suez',
   r"La crise de Suez, en octobre 1956, donne lieu au premier grand afflux de prêts du FMI, accordés aux quatre pays concernés, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.4.1.2', '', False, 'octobre 1956')
ev(1978.3, 'monnaie', 'La liberté des régimes de change',
   r"En avril 1978, le FMI reconnaît à ses membres le droit de choisir leur régime de change, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.3.2.2', '', False, 'avril 1978')
ev(1994.95, 'crises', 'La crise mexicaine de 1994',
   r"La crise mexicaine de décembre 1994 conduit à un programme de stabilisation de 50~milliards de dollars, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.4.1.1', '', False, 'décembre 1994')
ev(1996.5, 'crises', 'L’initiative en faveur des pays pauvres très endettés',
   r"Lancée en 1996, l'initiative en faveur des pays pauvres très endettés a permis d'alléger la dette de 36 pays pour près de 77~milliards de dollars en 2017, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.4.3.1', '', False, '1996')
ev(1998.6, 'crises', 'La crise russe',
   r"La crise russe de 1998 donne lieu à un soutien de 22.6~milliards de dollars du FMI et d'autres prêteurs, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.4.1.1', '', False, '1998')
ev(2008.87, 'crises', 'Le G20 de Washington',
   r"Après la faillite de Lehman Brothers, le premier sommet des chefs d'État et de gouvernement du G20 se tient à Washington en novembre 2008, et le FMI prête environ 500~milliards de dollars à 90 pays, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.4.1.2', '', False, 'novembre 2008')
ev(2010.92, 'monnaie', 'La réforme de la gouvernance du FMI',
   r"En décembre 2010, une réforme de la gouvernance du FMI accroît le poids des pays émergents, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.4.1.2', '', False, 'décembre 2010')
ev(2016.75, 'monnaie', 'Le renminbi dans le panier du DTS',
   r"En septembre 2016, la monnaie chinoise entre dans le panier de devises du FMI, aux côtés du dollar, de l'euro, de la livre et du yen, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.3.2.3', '', False, 'septembre 2016')
ev(2018.4, 'crises', 'La crise argentine de 2018',
   r"La crise argentine d'avril à juin 2018 conduit le FMI à accorder un prêt de 50~milliards de dollars, porté ensuite à 57~milliards, selon la chronologie du \cite{FMI2022Chronologie}.",
   '6.4.1.1', '', False, '2018')

# ====================================================================== sources primaires, sixième lot (17 décembre 2026, 12 h 50)
ev(1936.6, 'france', 'La réforme des statuts de la Banque de France',
   r"En 1936, les régents qui représentaient les intérêts privés au sein de la Banque de France sont remplacés par des conseillers généraux, rappelle la \cite{BDF2025Depuis225ans}.",
   '4.1.2.1', '', False, '1936')
ev(1945.95, 'france', 'La nationalisation de la Banque de France',
   r"En 1945, la Banque de France est entièrement nationalisée et l'État en devient l'unique actionnaire, selon la \cite{BDF2025Depuis225ans}.",
   '4.1.2.1', '', False, '1945')
ev(1946.32, 'france', 'La création de l’INSEE',
   r"La loi de finances du 27 avril 1946 crée l'Institut national de la statistique et des études économiques, qui reprend une activité de statistique publique exercée sans discontinuité depuis 1833, selon l'\cite{INSEE2026Histoire}.",
   '5.1.3.1', '', False, '27 avril 1946')
ev(2008.1, 'france', 'Pôle emploi',
   r"Pôle emploi est créé en 2008 par la fusion de l'ANPE et des Assedics, rappelle \cite{FranceTravail2026Dates}.",
   '5.3.3.3', '', False, '2008')
ev(2024.0, 'france', 'France Travail',
   r"Au 1\textsuperscript{er} janvier 2024, en application de la loi pour le plein emploi, Pôle emploi devient France Travail, selon \cite{FranceTravail2024Nom}.",
   '5.3.3.3', '', False, r'1\textsuperscript{er} janvier 2024')


# ====================================================================== rendu
import re as _re
import unicodedata as _ud

COULEURS = {'pensee': '#B8323F', 'crises': '#2C6DB5', 'monnaie': '#D9822B', 'commerce': '#1E9A7A',
            'france': '#8C5BC7', 'techniques': '#B8961E'}   # validées (daltonisme, écarts) ; contraste compensé par les étiquettes
# aucune distinction entre événements : tous sont importants (demande de l'auteur, 17 décembre 2026, 11 h 04)


# --- septième lot (17 décembre 2026, après-midi) : faits repris de phrases sourcées du cours, avec la même source ;
# pensée économique : l'œuvre elle-même ---
ev(1930.37, 'monnaie', 'La Banque des règlements internationaux',
   r"La Banque des règlements internationaux est fondée à Bâle le 17 mai 1930 pour régler les contentieux financiers issus de la Première Guerre mondiale, selon la \cite{BDF2020BRI}. C'est la plus ancienne institution financière internationale.",
   '6.3.2.3', '', False, '17 mai 1930')
ev(1956, 'monnaie', 'La naissance du Club de Paris',
   r"Le Club de Paris naît en 1956, lorsque l'Argentine accepte de rencontrer ses créanciers publics à Paris. Selon le \cite{ClubParis2026Roles}, ce groupe informel a depuis conclu 484 accords avec 102 pays débiteurs, portant sur 616~milliards de dollars de dette.",
   '6.4.1.3')
ev(1990.01, 'monnaie', 'Le fonds souverain norvégien',
   r"Le fonds de pension public mondial de la Norvège, qui reçoit les recettes pétrolières de l'État, est créé en 1990 selon \cite{NorskPetroleum2026}. Selon la \cite{NorgesBank2026}, sa valeur atteignait 21~268~milliards de couronnes à la fin de 2025.",
   '6.4.3.3')
ev(1997.45, 'monnaie', 'Le pacte de stabilité et de croissance',
   r"Introduit en 1997 lors du Conseil européen d'Amsterdam, le pacte de stabilité et de croissance impose aux États membres des contraintes budgétaires strictes, notamment un déficit public ne dépassant pas 3~\%{} du PIB, selon \cite{Delaplace2021h}. Ses réformes successives nourrissent le débat sur la politique économique européenne.",
   '4.1.2.1')
ev(1999.3, 'monnaie', 'Le Forum de stabilité financière',
   r"Selon le \cite{CVCE2013CSF}, le Forum de stabilité financière est institué en 1999 à l'initiative du G7. Le Conseil de stabilité financière qui lui succède est hébergé par la Banque des règlements internationaux.",
   '6.3.2.3')
ev(2009.25, 'monnaie', 'Le Conseil de stabilité financière',
   r"Lors du sommet de Londres du 2 avril 2009, le \cite{G202009Londres} décide d'élargir le Forum de stabilité financière, de lui donner un mandat plus large et de le rebaptiser Conseil de stabilité financière. L'institution est ainsi née de la crise.",
   '6.3.2.3', '', False, '2 avril 2009')
ev(2010.5, 'monnaie', 'Le Semestre européen',
   r"Selon la \cite{CommissionSemestre}, le Semestre européen est créé en 2010 pour mieux coordonner les politiques économiques et budgétaires nationales. Son cycle commence à l'automne et s'achève en octobre de l'année suivante, avec les projets de plans budgétaires des États.",
   '6.3.3.3')
ev(2011.68, 'monnaie', 'Le cours plancher du franc suisse',
   r"Entre le 6 septembre 2011 et le 15 janvier 2015, le cours plancher de 1.20 franc pour un euro est l'instrument central de la politique monétaire de la Banque nationale suisse, selon \cite{Zurbrugg2015}. La Banque nationale suisse l'abandonne le 15 janvier 2015.",
   '6.3.2.3', '', False, '2011-2015')
ev(2011.9, 'monnaie', 'Le six pack',
   r"Comme l'expose \cite{Delaplace2021h}, le \emph{six pack} est un ensemble de réformes introduit par l'Union européenne en 2011 pour renforcer la surveillance économique et budgétaire des États membres de la zone euro. Il répond à la crise financière de 2008 et à la crise des dettes souveraines de 2010.",
   '4.1.2.1')
ev(2013.4, 'monnaie', 'Le two pack',
   r"Comme l'indique la \cite{CE2013}, le \emph{two pack}, ensemble de deux règlements adoptés par l'Union européenne en 2013, complète le \emph{six pack}. Il renforce la surveillance budgétaire et économique des pays de la zone euro.",
   '4.1.2.1')
ev(2014.55, 'monnaie', 'La Nouvelle banque de développement',
   r"La Nouvelle banque de développement, créée en 2014 et basée à Shanghai, est conçue comme une alternative aux institutions de Bretton Woods, selon \cite{ChicagoPolicyReview2025}. Ces institutions ont longtemps incarné le contrôle occidental sur la finance des pays en développement.",
   '4.2.1.3')
ev(2018.9, 'monnaie', 'Le virement instantané',
   r"Le virement instantané est lancé en 2018. Il s'installe dans les usages, avec près de 600 millions d'opérations en 2024, en hausse de 46.5~\%, soit 10~\%{} du nombre de virements, selon \cite{BDF2025Paiements}.",
   '4.1.1.1')
ev(2024.03, 'monnaie', 'Les ETF Bitcoin au comptant',
   r"Le 10 janvier 2024, la SEC approuve onze ETF Bitcoin \emph{spot}, dont ceux de BlackRock, de Fidelity et d'ARK Invest. Ils ont conduit à 58.4~milliards de dollars d'entrées nettes cumulées selon le \cite{Binance2025ETF}.",
   '4.4.2.1', '', False, '10 janvier 2024')
ev(1946.4, 'france', 'L’inflation de l’après-guerre',
   r"Le \cite{CheminsMemoireMarshall} rapporte que l'inflation atteint 80~\%{} en France en 1946 et que les importations doivent être interrompues pendant plusieurs semaines faute de devises convertibles. Les accords Blum-Byrnes de mai 1946 n'apportent au gouvernement français que 700 millions de dollars d'argent frais.",
   '5.2.2.3')
ev(1967.63, 'france', 'La participation des salariés',
   r"L'ordonnance du 17 août 1967 institue la participation des salariés aux résultats de l'entreprise, comme le rappelle l'\cite{AN2012Participation}. Elle est obligatoire dans les entreprises qui emploient au moins 50 salariés, selon la \cite{ServicePublicParticipation}.",
   '2.4.2.2', '', False, '17 août 1967')
ev(2001.37, 'france', 'La clémence en droit français',
   r"La loi relative aux nouvelles régulations économiques du 15 mai 2001 introduit en France le programme de clémence, d'après l'\cite{AdlC2026Clemence}. Aux États-Unis, la réforme de 1993 du programme du département de la Justice avait multiplié par vingt les demandes de clémence, selon l'\cite{OCDE2023Clemence}.",
   '3.4.3.2', '', False, '15 mai 2001')
ev(2019.55, 'france', 'L’Agence nationale de la cohésion des territoires',
   r"L'Agence nationale de la cohésion des territoires, créée par la loi du 22 juillet 2019 publiée par \cite{Legifrance2019ANCT}, est mise en place le 1\textsuperscript{er} janvier 2020, selon le \cite{Senat2022ANCT}. Elle prend la suite de l'administration de mission issue de la DATAR de 1963.",
   '5.3.4.2', '', False, '22 juillet 2019')
ev(2024.01, 'france', 'La Haute autorité de l’audit',
   r"Le 1\textsuperscript{er} janvier 2024, la Haute autorité de l'audit succède au Haut conseil du commissariat aux comptes, en application de l'ordonnance du 6 décembre 2023 qui transpose la directive sur la publication d'informations en matière de durabilité, selon la \cite{DAJ2023CSRD}. Elle supervise aussi les professionnels qui certifient ces informations.",
   '2.3.2.1', '', False, r'1\textsuperscript{er} janvier 2024')
ev(1995.24, 'commerce', 'L’espace Schengen',
   r"L'espace Schengen supprime les contrôles aux frontières intérieures entre les États qui y participent. Selon \cite{ViePublique2024Schengen}, il réunit 29 États, dont 25 membres de l'Union et quatre États non membres, l'Islande, le Liechtenstein, la Norvège et la Suisse.",
   '6.2.3.3')
ev(2013.5, 'commerce', 'Le projet BEPS et l’impôt minimum mondial',
   r"Le projet BEPS, lancé en 2013 par l'OCDE et le G20 et dont les quinze actions sont adoptées en 2015, crée des règles de fiscalité internationale pour que les profits soient taxés là où la valeur est créée, comme l'expose l'\cite{OCDE2016Expose}. Son prolongement, l'impôt minimum mondial de 15~\%{} du pilier deux, s'applique dans l'Union depuis le 1\textsuperscript{er} janvier 2024 en vertu de la directive adoptée par le \cite{UE2022Pilier2}.",
   '5.1.2.2', '', False, '2013-2024')
ev(2016.55, 'commerce', 'L’entente des camions',
   r"Selon la \cite{CE2016Camions}, les principaux constructeurs européens de camions se sont entendus de 1997 à 2011 sur les prix et sur le calendrier d'introduction des technologies de réduction des émissions. À la clôture de l'enquête, la \cite{CE2017Scania} chiffrait à 3.8~milliards d'euros le total des amendes, un record pour une entente dans l'Union.",
   '3.4.1.3', '', False, '2016-2017')
ev(2018.1, 'commerce', 'La sauvegarde américaine sur les lave-linge',
   r"Pour les lave-linge, protégés par une mesure de sauvegarde en 2018, \cite{FlaaenHortacsuTintelnot2020} estiment que les prix ont augmenté d'environ 12~\%{}, comme ceux des sèche-linge, pourtant non taxés. Selon eux, les quelque 1~800 emplois créés ont coûté environ 815~000 dollars chacun aux consommateurs.",
   '6.2.1.3')
ev(2019.56, 'commerce', 'Le CETA devant le Parlement français',
   r"L'Assemblée nationale adopte le projet de loi autorisant la ratification de l'accord avec le Canada le 23 juillet 2019, par 266 voix contre 213. Comme le retrace \cite{ViePublique2024CETA}, le Sénat rejette le 21 mars 2024, par 211 voix contre 44, l'article autorisant la ratification.",
   '6.2.3.1', '', False, '2019-2024')
ev(2022.36, 'commerce', 'Le règlement sur les accords verticaux',
   r"Le règlement 2022/720, adopté le 10 mai 2022 par la \cite{UE2022Reglement720}, succède au règlement de 2010 sur les accords verticaux. Selon \cite{ToutelaFranchise2025VBER}, il s'applique jusqu'au 31 mai 2034 et crée une zone de sécurité lorsque les parts de marché du fournisseur et de l'acheteur ne dépassent pas 30~\%.",
   '3.4.3.2', '', False, '10 mai 2022')
ev(1990.4, 'techniques', 'L’indice de développement humain',
   r"L'indice de développement humain est créé en 1990. Le rapport sur le développement humain du \cite{PNUD2024HDR} documente un événement sans précédent depuis sa création: l'IDH mondial a baissé deux années consécutives, en 2020 puis en 2021.",
   '5.1.1.2')
ev(1997.5, 'techniques', 'Le label Finansol',
   r"Le label Finansol, créé en 1997, est attribué à des produits d'épargne et non à des institutions. Il vérifie la réalité de l'affectation solidaire des fonds et la transparence de l'information fournie aux épargnants, comme l'explique \cite{FAIRLabel2025}.",
   '2.3.3.2')
ev(2017.65, 'techniques', 'L’activation de Segwit',
   r"Le protocole Segwit, activé le 24 août 2017, optimise le poids des transactions dans un bloc de validation, comme le précisent \cite{Perez2019}. Les blocs peuvent alors contenir jusqu'à 3~500, voire 4~000 transactions.",
   '4.4.1.3', '', False, '24 août 2017')
ev(2018.5, 'techniques', 'Le standard ERC-1155',
   r"Le standard ERC-1155, créé en 2018, permet de créer des collections de jetons sur Ethereum. Selon \cite{Hossen2024}, il reste moins utilisé que le standard ERC-721 pour la création de NFT.",
   '4.4.2.3')
ev(2019.3, 'techniques', 'Le plan deeptech',
   r"Le plan \emph{deeptech}, lancé en 2019 avec une dotation initiale de 1.5~milliard d'euros portée à 4.1~milliards en 2023, vise la création de 500 \emph{start-ups deeptech} par an d'ici 2030, selon le \cite{MINZEZ}. En 2024, 385 ont été créées, et plus de 1~300 depuis 2019, selon \cite{Zabala2025France2030}.",
   '4.3.3.2')
ev(2024.5, 'techniques', 'TSMC en Arizona',
   r"TSMC, le leader taïwanais des semi-conducteurs, dont Apple est le premier client, construit des usines à Phoenix, en Arizona. L'investissement est porté à 65 milliards de dollars en 2024 puis à 165 milliards en 2025 selon \cite{TSMC2025}.",
   '2.2.2.1', '', False, '2024-2025')
ev(1927, 'pensee', 'Ramsey et la fiscalité optimale',
   r"\cite{Ramsey1927} cherche les taxes sur les biens qui procurent une recette donnée au moindre coût en bien-être. Sa règle, qui taxe davantage les biens dont la demande est peu élastique, fonde la théorie de la fiscalité optimale.",
   '3.3.3.3')
ev(1929, 'pensee', 'Hotelling et la concurrence spatiale',
   r"\cite{Hotelling1929} étudie deux vendeurs installés le long d'une rue, entre lesquels les consommateurs se répartissent selon leurs coûts de transport. Le modèle fonde l'analyse de la différenciation des produits.",
   '3.4.2.3')
ev(1931.2, 'pensee', 'Gibrat et la loi de l’effet proportionnel',
   r"\cite{Gibrat1931} suppose que le taux de croissance d'une entreprise ne dépend pas de sa taille. Il en déduit que la distribution des tailles d'entreprises est approximativement log-normale, donc très asymétrique.",
   '3.1.3.3')
ev(1931.6, 'pensee', 'Hotelling et les ressources épuisables',
   r"\cite{Hotelling1931} montre que, sur un marché concurrentiel, le prix net d'une ressource épuisable doit croître au rythme du taux d'intérêt. Cette règle fonde l'économie des ressources naturelles.",
   '5.4.1.2')
ev(1934, 'pensee', 'Lerner et la mesure du pouvoir de marché',
   r"\cite{Lerner1934} mesure le pouvoir de monopole par l'écart relatif entre le prix et le coût marginal. À l'optimum du monopoleur, cet indice est égal à l'inverse de l'élasticité-prix de la demande.",
   '3.4.2.1')
ev(1936.2, 'pensee', 'Leontief et les tableaux entrées-sorties',
   r"\cite{Leontief1936} décrit l'économie américaine par un tableau des échanges entre branches. L'analyse entrées-sorties qui en découle permet de calculer les productions nécessaires pour satisfaire une demande finale donnée.",
   '5.1.3.2')
ev(1943, 'pensee', 'Rosenstein-Rodan et la grande poussée',
   r"\cite{RosensteinRodan1943} soutient que l'industrialisation d'une région en retard exige un investissement coordonné dans de nombreuses branches à la fois. Chaque industrie fournissant des débouchés aux autres, un investissement isolé ne serait pas rentable.",
   '6.4.2.2')
ev(1958.3, 'pensee', 'Mincer et la fonction de gains',
   r"\cite{Mincer1958} explique les écarts de revenus par l'investissement en formation. Les salaires devant compenser les années d'études, le logarithme du salaire croît avec la durée des études.",
   '5.4.4.1')
ev(1958.6, 'pensee', 'Tobin et la préférence pour la liquidité',
   r"\cite{Tobin1958} fonde la demande de monnaie sur l'aversion au risque: l'investisseur partage sa richesse entre la monnaie, sans risque, et des titres risqués. L'analyse annonce la théorie moderne du choix de portefeuille.",
   '4.1.1.2', 'james-tobin')
ev(1960.5, 'pensee', 'Hymer et la firme multinationale',
   r"Dans une thèse soutenue en 1960, \cite{Hymer1976} explique qu'une firme qui produit à l'étranger doit disposer d'un avantage spécifique pour compenser son handicap face aux firmes locales. Technologie, marque ou savoir-faire organisationnel fondent ainsi l'investissement direct à l'étranger.",
   '6.1.1.2', '', False, '1960')
ev(1962.5, 'pensee', 'Arrow et l’incitation à innover',
   r"\cite{Arrow1962} montre qu'une entreprise en concurrence a davantage intérêt à innover qu'un monopoleur, qui ne fait que remplacer un profit par un autre. Il souligne aussi que l'information produite par la recherche est difficile à approprier.",
   '3.4.3.3', 'kenneth-arrow')
ev(1963.9, 'pensee', 'Arrow et l’économie de la santé',
   r"\cite{Arrow1963} analyse les particularités du marché des soins: incertitude sur la maladie et sur l'efficacité des traitements, asymétrie d'information entre le médecin et le patient. Il fonde l'économie de la santé.",
   '5.4.2.3', 'kenneth-arrow')
ev(1965.9, 'pensee', 'Diamond et la dette publique',
   r"\cite{Diamond1965} étudie la dette publique dans un modèle à générations imbriquées. Il montre que la dette réduit le stock de capital et qu'une économie concurrentielle peut accumuler trop de capital.",
   '5.2.3.2')
ev(1967.4, 'pensee', 'Baumol et la maladie des coûts',
   r"\cite{Baumol1967} montre que, dans les activités où la productivité stagne, les coûts relatifs augmentent sans cesse. La part de ces activités dans l'emploi s'accroît alors à mesure que l'économie se développe.",
   '5.1.2.3')
ev(1971.2, 'pensee', 'Stigler et la capture du régulateur',
   r"\cite{Stigler1971} soutient que la réglementation est le plus souvent acquise par l'industrie et conçue à son profit. La théorie de la capture fonde l'économie politique de la régulation.",
   '3.3.3.2')
ev(1971.5, 'pensee', 'Mirrlees et l’impôt optimal sur le revenu',
   r"\cite{Mirrlees1971} cherche le barème d'imposition des revenus qui maximise le bien-être lorsque l'État n'observe pas les capacités des individus. L'arbitrage entre équité et incitation au travail devient le cœur de la théorie de la fiscalité optimale.",
   '3.3.3.3')
ev(1974.4, 'pensee', 'Krueger et la recherche de rente',
   r"\cite{Krueger1974}, qui forge l'expression de recherche de rente, montre que la concurrence pour obtenir les licences d'importation absorbe des ressources. Elle estime ces rentes à environ 7~\%{} du PIB de l'Inde en 1964.",
   '3.3.3.2')
ev(1979.3, 'pensee', 'Holmström et l’aléa moral',
   r"\cite{Holmstrom1979} montre que le contrat optimal entre un principal et un agent doit lier la rémunération à tout indicateur informatif sur l'effort. Ce principe d'informativité fonde la théorie des incitations.",
   '3.3.2.3')
ev(1981.4, 'pensee', 'Stiglitz et Weiss : le rationnement du crédit',
   r"\cite{StiglitzWeiss1981} montrent qu'une banque peut préférer rationner le crédit plutôt que relever son taux. Une hausse du taux attirerait les emprunteurs les plus risqués et inciterait à choisir des projets plus risqués.",
   '3.3.2.3', 'joseph-stiglitz')
ev(1986.4, 'pensee', 'Grossman et Hart : la propriété et les contrats incomplets',
   r"\cite{GrossmanHart1986} expliquent l'intégration verticale par l'incomplétude des contrats. La propriété des actifs confère les droits de décision résiduels, qui déterminent les incitations à investir de chaque partie.",
   '2.1.1.1')
ev(1986.6, 'pensee', 'Minsky et l’instabilité financière',
   r"\cite{Minsky1986} décrit le passage d'une finance prudente à une finance spéculative au cours de l'expansion. La stabilité engendre ainsi l'instabilité, et l'endettement devient le moteur des crises.",
   '5.2.3.1', 'hyman-minsky')
ev(1993.5, 'pensee', 'Laffont et Tirole : la régulation incitative',
   r"\cite{LaffontTirole1993} appliquent la théorie des incitations à la régulation des monopoles dont le régulateur ignore les coûts. Ils montrent comment arbitrer entre l'incitation à réduire les coûts et la rente laissée à l'entreprise.",
   '3.3.3.1', 'jean-tirole')


# --- huitième lot (22 décembre 2026) : dates manquantes signalées par la relecture des corrigés d'annales ;
# faits repris de phrases sourcées du cours ou, pour la pensée économique, de l'œuvre elle-même ---
ev(1803.5, 'pensee', 'Say et la loi des débouchés',
   r"\cite{Say1803} soutient que les produits s'échangent contre des produits, si bien que la production ouvre elle-même ses débouchés. Une crise générale de surproduction serait alors impossible, ce que contesteront Sismondi, Malthus puis Keynes.",
   '1.1.1.2', 'jean-baptiste-say', False, '1803')
ev(1838, 'pensee', 'Cournot et le duopole',
   r"En 1838, Cournot décrit deux entreprises qui choisissent simultanément leurs quantités. Ce modèle, que présente \cite{Vedie2011}, donne un prix compris entre celui du monopole et celui de la concurrence, et préfigure l'équilibre de Nash.",
   '3.4.2.2', 'antoine-augustin-cournot')
ev(1909, 'pensee', 'Pareto, Manuel d’économie politique',
   r"\cite{Pareto1909} remplace l'utilité mesurable par des courbes d'indifférence et définit une situation où l'on ne peut plus améliorer le sort de l'un sans dégrader celui d'un autre. L'optimum de Pareto devient la référence de l'économie du bien-être.",
   '3.1.2.1', 'vilfredo-pareto')
ev(1933.5, 'pensee', 'Ohlin et le commerce fondé sur les dotations',
   r"\cite{Ohlin1933} développe l'intuition d'Eli Heckscher: un pays exporte les biens qui utilisent intensément le facteur dont il est le mieux doté. L'échange tend à rapprocher les rémunérations des facteurs entre pays.",
   '6.1.2.3', 'bertil-ohlin', False, '1933')
ev(1941, 'pensee', 'Stolper et Samuelson : qui perd à l’échange ?',
   r"\cite{StolperSamuelson1941} montrent que l'ouverture relève la rémunération réelle du facteur abondant et abaisse celle du facteur rare. Le théorème sert à expliquer l'opposition des travailleurs peu qualifiés des pays riches au libre-échange.",
   '6.1.2.3', 'paul-samuelson')
ev(1954.2, 'pensee', 'Samuelson et les biens publics',
   r"\cite{Samuelson1954} définit le bien collectif, dont la consommation par l'un ne réduit pas celle des autres. La quantité efficace est atteinte lorsque la somme des avantages marginaux égale le coût marginal, ce que le marché ne permet pas.",
   '3.3.1.2', 'paul-samuelson', False, '1954')
ev(1956.2, 'pensee', 'Boiteux et la tarification des monopoles publics',
   r"\cite{Boiteux1956} montre qu'un monopole public tenu d'équilibrer ses comptes doit s'écarter davantage du coût marginal lorsque la demande est peu sensible au prix. La règle a inspiré la tarification de l'électricité française.",
   '3.3.3.1', 'marcel-boiteux', False, '1956')
ev(1956.4, 'pensee', 'Tiebout et le vote avec les pieds',
   r"\cite{Tiebout1956} soutient que les ménages mobiles choisissent la commune dont les services et les impôts leur conviennent. La concurrence entre collectivités révélerait ainsi les préférences, ce que le vote ne fait pas toujours.",
   '5.3.4.1', '', False, '1956')
ev(1962.3, 'pensee', 'Okun et le lien entre croissance et chômage',
   r"\cite{Okun1962} mesure la relation entre l'écart de production et le chômage aux États-Unis. La production doit augmenter plus vite que la productivité et la population active pour que le chômage recule.",
   '5.2.2.1', '', False, '1962')
ev(1963.2, 'pensee', 'Friedman et Schwartz relisent la crise de 1929',
   r"\cite{FriedmanSchwartz1963} attribuent une large part de la gravité de la crise à la contraction de la monnaie que la Réserve fédérale a laissée se produire. L'ouvrage fonde le renouveau monétariste.",
   '1.2.1.1', 'milton-friedman', False, '1963')
ev(1963.6, 'pensee', 'Le modèle de Mundell-Fleming',
   r"\cite{Mundell1962}, après Marcus Fleming, montre que la politique budgétaire est efficace en changes fixes et la politique monétaire en changes flexibles, lorsque les capitaux circulent librement. Il en découle le triangle d'incompatibilité.",
   '6.3.3.1', 'robert-mundell', True, '1962-1963')
ev(1964.3, 'pensee', 'L’effet Balassa-Samuelson',
   r"\cite{Balassa1964} et \cite{Samuelson1964} expliquent pourquoi les prix sont plus élevés dans les pays riches: les gains de productivité de l'industrie y tirent tous les salaires, donc le prix des services. Un pays en rattrapage connaît ainsi une appréciation réelle.",
   '6.3.1.2', '', False, '1964')
ev(1968.2, 'pensee', 'Friedman et le taux de chômage naturel',
   r"\cite{Friedman1968} montre que l'arbitrage entre inflation et chômage disparaît à long terme, quand les anticipations s'ajustent. Un gouvernement qui veut maintenir le chômage sous son niveau naturel provoque une inflation toujours plus forte.",
   '5.3.2.3', 'milton-friedman', True, '1968')
ev(1968.9, 'pensee', 'Hardin et la tragédie des communs',
   r"\cite{Hardin1968} décrit un pâturage ouvert à tous, où chaque éleveur ajoute des bêtes parce qu'il ne supporte qu'une part de la dégradation. Ostrom montrera que des communautés savent éviter cette issue en se donnant des règles.",
   '3.3.1.2', '', False, '1968')
ev(1970.2, 'pensee', 'Harris et Todaro : migrer vers le chômage urbain',
   r"\cite{HarrisTodaro1970} expliquent l'exode rural malgré le chômage des villes: les migrants comparent leur revenu au salaire urbain multiplié par la probabilité de l'obtenir. Créer des emplois en ville peut alors y accroître le chômage.",
   '6.4.2.1', '', False, '1970')
ev(1971.7, 'pensee', 'Schelling et la ségrégation spontanée',
   r"\cite{Schelling1971} montre que des préférences très modérées sur le voisinage suffisent à séparer complètement deux groupes. Le résultat collectif peut donc être bien plus tranché que ce que chacun souhaitait.",
   '1.2.3.1', 'thomas-schelling', False, '1971')
ev(1976.5, 'pensee', 'Dornbusch et la surréaction du change',
   r"\cite{Dornbusch1976} montre que, si les prix s'ajustent lentement, une expansion monétaire déprécie d'abord la monnaie au-delà de son niveau de long terme. La volatilité des changes flottants n'est donc pas nécessairement irrationnelle.",
   '6.3.1.2', '', False, '1976')
ev(1979.2, 'pensee', 'Krugman et les crises de change',
   r"\cite{Krugman1979Crises} montre qu'une parité incompatible avec la politique budgétaire s'effondre par une attaque soudaine, avant l'épuisement naturel des réserves. Obstfeld ajoutera en 1996 des crises que les anticipations suffisent à provoquer.",
   '6.4.1.1', 'paul-krugman', False, '1979')
ev(1982.3, 'pensee', 'Baumol, Panzar et Willig : les marchés contestables',
   r"\cite{baumol1982} soutiennent qu'une entreprise seule sur son marché se comporte de façon concurrentielle si un rival peut entrer et sortir sans coût. La théorie a servi à justifier l'ouverture à la concurrence des réseaux.",
   '3.4.2.1', 'william-baumol', False, '1982')
ev(1984.3, 'pensee', 'Shapiro et Stiglitz : le chômage comme discipline',
   r"\cite{ShapiroStiglitz1984} montrent que les employeurs versent un salaire supérieur à l'équilibre pour dissuader les salariés de relâcher leur effort. Le chômage qui en résulte donne sa force à la menace de licenciement.",
   '5.3.3.2', 'joseph-stiglitz', False, '1984')
ev(1991.3, 'pensee', 'Krugman et la géographie économique',
   r"\cite{Krugman1991} explique la concentration des activités par la rencontre des rendements croissants et des coûts de transport. Quand ceux-ci diminuent, une région peut attirer l'essentiel de l'industrie sans avantage naturel.",
   '5.3.4.1', 'paul-krugman', False, '1991')
ev(1994.7, 'pensee', 'Card et Krueger : le salaire minimum détruit-il l’emploi ?',
   r"\cite{CardKrueger1994} comparent les restaurants rapides du New Jersey, où le salaire minimum passe de 4.25 à 5.05 dollars de l'heure en avril 1992, à ceux de Pennsylvanie. Ils n'observent aucune baisse de l'emploi, ce qui relance l'hypothèse du monopsone.",
   '1.2.2.3', 'david-card', True, '1994')
ev(2001.9, 'pensee', 'Acemoglu, Johnson et Robinson : les institutions coloniales',
   r"\cite{AcemogluJohnsonRobinson2001} relient la prospérité actuelle des anciennes colonies aux institutions que les colons y ont établies, selon qu'ils pouvaient ou non s'y installer. Les trois auteurs reçoivent le prix Nobel d'économie en 2024.",
   '6.4.2.3', 'daron-acemoglu', False, '2001')
ev(2003.4, 'pensee', 'Rochet et Tirole : les plateformes',
   r"\cite{RochetTirole2003} étudient les marchés bifaces, où une plateforme met en relation deux groupes d'utilisateurs et peut rendre gratuit l'accès de l'un pour attirer l'autre. Leur analyse fonde la régulation des grandes entreprises du numérique.",
   '3.2.3.3', 'jean-tirole', False, '2003')
ev(2013.6, 'pensee', 'Autor, Dorn et Hanson : le choc chinois',
   r"\cite{AutorDornHanson2013} estiment que la concurrence des importations chinoises explique environ un quart du recul de l'emploi manufacturier américain entre 1990 et 2007. Les pertes sont concentrées dans quelques bassins d'emploi et y durent.",
   '6.1.1.1', '', True, '2013')
# ------------------------------------------------------------------ crises, monnaie, commerce, France, techniques
ev(1989.99, 'crises', 'Le sommet de la bulle japonaise',
   r"Le 29 décembre 1989, l'indice Nikkei clôt à 38~915.87~points, au sommet de la bulle japonaise. Il ne retrouve ce niveau que le 22 février 2024, plus de trente-quatre ans plus tard, selon \cite{Nippon2024Nikkei}.",
   '1.2.1.2', '', True, '29 décembre 1989')
ev(2012.2, 'crises', 'La restructuration de la dette grecque',
   r"En mars 2012, les créanciers privés de la Grèce acceptent une décote nominale de 53.5~\%{} sur 205.6~milliards d'euros de titres. L'allègement de 107~milliards d'euros est le plus important jamais consenti par des créanciers privés, selon \cite{ChengESM2020}.",
   '5.2.3.2', '', False, 'mars 2012')
ev(2022.65, 'crises', 'Le record du prix de l’électricité',
   r"Le 26 août 2022, l'électricité livrable en 2023 atteint 1~115~euros par mégawattheure sur le marché à terme français, d'après la \cite{CRE2022PrixTerme}. Le gaz fixe alors le prix de gros, au moment où une partie des réacteurs nucléaires est à l'arrêt.",
   '3.2.3.1', '', False, '26 août 2022')
ev(2023.19, 'crises', 'La faillite de la Silicon Valley Bank',
   r"La veille de sa fermeture, le 10 mars 2023, la banque californienne fait face à des retraits attendus de plus de 150~milliards de dollars, selon \cite{Barr2025SVB}. Quelques jours plus tard, la Banque nationale suisse accorde 168~milliards de francs de liquidités à Credit Suisse, d'après le \cite{FMI2026SBC}.",
   '4.1.2.2', '', True, 'mars 2023')
ev(1844, 'monnaie', 'Le Bank Charter Act',
   r"La loi bancaire britannique de 1844 consacre la victoire de la \emph{Currency school}, pour laquelle l'émission de billets doit être strictement couverte par l'or. L'étalon-or fait de la livre sterling une monnaie internationale, selon \cite{Delaplace2021}.",
   '4.1.1.1')
ev(2020.2, 'monnaie', 'Le programme d’achats d’urgence de la BCE',
   r"En mars 2020, la Banque centrale européenne lance un programme d'achats de titres de 750~milliards d'euros, porté à 1~850~milliards en décembre, comme l'indique \cite{Blot2021}. Il évite une nouvelle crise des dettes souveraines pendant la pandémie.",
   '4.1.2.2', '', True, 'mars 2020')
ev(2022.55, 'monnaie', 'La fin des taux négatifs',
   r"En juillet 2022, la Banque centrale européenne relève ses taux pour la première fois depuis 2011. Le taux de la facilité de dépôt passe de $-0.5$~\%{} à 4~\%{} en quatorze mois, d'après la série de la \cite{BCE2026TauxDirecteurs}.",
   '4.1.2.2', '', True, 'juillet 2022')
ev(2026.945, 'monnaie', 'L’accord sur l’euro numérique',
   r"Dans la nuit du 9 au 10 décembre 2026, le \cite{ConseilUE2026EuroNumerique} et le Parlement européen trouvent un accord provisoire sur le cadre juridique de l'euro numérique. Un pilote pourrait commencer au second semestre 2027 et une première émission intervenir en 2029, selon \cite{Cipollone2026}.",
   '4.1.1.1', '', True, '10 décembre 2026')
ev(2026.97, 'monnaie', 'La BCE relève ses taux pour la troisième fois de l’année',
   r"Le 17 décembre 2026, la \cite{BCE2026Decisions1217} porte le taux de la facilité de dépôt à 2.75~\%{} à compter du 23 décembre. L'inflation de la zone euro atteignait 4.0~\%{} en octobre, selon \cite{Eurostat2026IPCHOct}.",
   '4.1.2.1', '', True, '17 décembre 2026')
ev(1962.1, 'commerce', 'La politique agricole commune',
   r"Créée en 1962, la politique agricole commune soutient les prix au point d'absorber 73.2~\%{} des dépenses communautaires en 1980, selon la \cite{CE2024PACDepenses}. Les excédents imposent ensuite de passer du soutien des prix à celui des revenus.",
   '3.2.3.2', '', True, '1962')
ev(1992.4, 'commerce', 'La réforme MacSharry de la PAC',
   r"La réforme de 1992 baisse les prix garantis de 35~\%{} pour les céréales et de 15~\%{} pour la viande bovine, selon \cite{Bureau2018PAC}. Des aides directes à l'hectare et à la tête de bétail compensent cette baisse.",
   '3.2.3.2', '', False, '1992')
ev(2019.4, 'commerce', 'La zone de libre-échange continentale africaine',
   r"En vigueur depuis 2019, la zone de libre-échange continentale africaine pourrait accroître les revenus du continent de 7~\%{} et sortir 30~millions de personnes de l'extrême pauvreté d'ici 2035, estime la \cite{BanqueMondiale2020ZLECAf}. Encore faut-il que les obstacles logistiques et réglementaires reculent.",
   '6.2.3.2', '', False, '2019')
ev(2024.82, 'commerce', 'Les droits européens sur les véhicules électriques chinois',
   r"Le règlement publié par l'\cite{UE2024Reg2754} institue des droits compensateurs de 7.8 à 35.3~\%{} sur les véhicules électriques à batterie importés de Chine. Ils répondent aux subventions relevées par l'enquête de la Commission et incitent des constructeurs chinois à produire en Europe.",
   '6.1.1.2', '', True, 'octobre 2024')
ev(2025.57, 'commerce', 'L’accord entre l’Union européenne et les États-Unis',
   r"L'accord du 27 juillet 2025 fixe un droit de 15~\%{} sur la plupart des produits européens, comme le retrace la \cite{Douane2026Historique}. L'aéronautique en est dispensée, ce qui explique la stabilité des exportations françaises en 2025.",
   '6.1.1.3', '', True, '27 juillet 2025')
ev(2026.96, 'commerce', 'L’accord avec l’Inde',
   r"Conclu le 27 janvier 2026, l'accord de libre-échange entre l'Union européenne et l'Inde est signé à Bruxelles le 16 décembre, comme le rapporte \cite{IntelliNews2026Inde}. D'après le \cite{Conseil2026Inde}, il couvre environ 180~milliards d'euros d'échanges annuels et épargnerait environ 4~milliards d'euros de droits par an aux exportateurs européens.",
   '6.2.2.3', '', False, '16 décembre 2026')
ev(2026.46, 'commerce', 'L’accord tarifaire avec les États-Unis approuvé',
   r"Le 16 juin 2026, le Parlement européen adopte, par 440 voix contre 151 et 50 abstentions, le règlement qui supprime les droits européens sur les produits industriels américains. Selon le \cite{PE2026Turnberry}, ces préférences expirent à la fin de 2029 et peuvent être suspendues si les États-Unis dépassent le plafond de 15~\%.",
   '6.2.2.3', '', True, '16 juin 2026')
ev(2026.89, 'commerce', 'Le rapprochement entre le Royaume-Uni et l’Union',
   r"Le sommet du 20 novembre 2026 crée un espace sanitaire et phytosanitaire commun et raccorde les deux marchés du carbone, comme l'explique la \cite{Lords2026Sommet}. Le Royaume-Uni s'aligne en contrepartie sur les règles européennes concernées.",
   '6.2.3.3', '', True, '20 novembre 2026')
ev(1914.5, 'france', 'L’impôt sur le revenu',
   r"L'impôt sur le revenu est créé en 1914. Progressif et modulé par le quotient familial, il est prélevé à la source depuis 2019 et a rapporté 92.6~milliards d'euros en 2025, selon \cite{ViePublique2026IR}.",
   '5.3.1.2', '', True, '1914')
ev(1968.05, 'france', 'La généralisation de la TVA',
   r"Inventée par Maurice Lauré, la taxe sur la valeur ajoutée est généralisée en 1968. Premier impôt français, elle représente 211~milliards d'euros en 2025, selon la \cite{DGFiP2026TVA}.",
   '5.3.1.2', '', True, '1968')
ev(2012.1, 'france', 'Le quatrième opérateur mobile',
   r"L'arrivée de Free Mobile en 2012 fait baisser les prix des services mobiles de 11.4~\%{} en moyenne sur l'année, mesure l'\cite{Arcep2013Prix}. L'épisode est devenu l'exemple français d'un choc de concurrence.",
   '3.4.2.2', '', False, '2012')
ev(2018.02, 'france', 'La réforme de la fiscalité du capital',
   r"La loi de finances pour 2018 remplace l'impôt de solidarité sur la fortune par un impôt sur la fortune immobilière et soumet les revenus du capital à un prélèvement forfaitaire unique de 30~\%, comme l'indique \cite{ViePublique2017LF2018}. L'évaluation de \cite{FranceStrategie2023ISF} ne détecte pas d'effet sur l'investissement.",
   '5.2.2.3', '', True, '2018')
ev(2019.39, 'france', 'La loi Pacte',
   r"La loi du 22 mai 2019 dispose que la société est gérée en prenant en considération les enjeux sociaux et environnementaux de son activité, selon le texte publié par \cite{LoiPacte2019Art169}. Elle crée la raison d'être et la société à mission, et regroupe des seuils d'effectifs.",
   '2.1.2.2', '', True, '22 mai 2019')
ev(2021.99, 'france', 'La modernisation de la LOLF',
   r"La loi organique du 28 décembre 2021 ouvre chaque loi de finances par un article liminaire qui porte sur l'ensemble des administrations publiques, comme le présente \cite{ViePublique2021LOLF}. Elle crée la loi de finances de fin de gestion.",
   '5.3.1.1', '', False, '28 décembre 2021')
ev(2026.915, 'france', 'Territoires zéro chômeur de longue durée pérennisé',
   r"La loi du 30 novembre 2026, présentée par \cite{ViePublique2026TZCLD}, rend permanent un dispositif expérimenté depuis la loi du 29 février 2016. Il confie à des entreprises à but d'emploi des activités utiles que le marché n'assure pas.",
   '5.3.4.3', '', False, '30 novembre 2026')
ev(1971.87, 'techniques', 'Le microprocesseur',
   r"L'annonce du microprocesseur d'Intel, en 1971, marque pour \cite{Perez2002} le début de l'âge de l'information et des télécommunications. Cette vague porte la révolution numérique, puis la bulle Internet de 2000.",
   '5.2.2.2', '', False, '1971')
ev(2024.54, 'techniques', 'Le règlement européen sur l’intelligence artificielle',
   r"Le règlement (UE) 2024/1689 de l'\cite{euai2024} classe les usages de l'intelligence artificielle selon le risque qu'ils présentent. Le recrutement et la gestion du personnel figurent parmi les usages à haut risque, soumis à des obligations de transparence et de contrôle humain.",
   '2.4.2.1', '', False, '2024')
ev(2025.31, 'techniques', 'Les premières amendes du règlement sur les marchés numériques',
   r"Le 23 avril 2025, la \cite{CE2025DMA} inflige 500~millions d'euros d'amende à Apple et 200~millions à Meta. Ce sont les premières sanctions prises au titre du règlement qui impose des obligations préventives aux plus grandes plateformes.",
   '3.2.2.3', '', True, '23 avril 2025')


def _slug(t):
    t = _ud.normalize('NFKD', _re.sub(r'\\[a-z]+\{[^}]*\}|[$\\~{}]', ' ', t)).encode('ascii', 'ignore').decode().lower()
    return _re.sub(r'[^a-z0-9]+', '-', t).strip('-')[:50]


def _texte(h):
    return _re.sub(r'\s+', ' ', _re.sub(r'<[^>]+>', '', h)).strip()


def periode(a):
    for i, (lo, hi, _) in enumerate(PERIODES):
        if a < hi:
            return i
    return len(PERIODES) - 1


def convertir(cv):
    vus, out = set(), []
    for e in sorted(E, key=lambda e: e['a']):
        s = f"{int(e['a'])}-{_slug(e['t'])}"
        while s in vus:
            s += '-b'
        vus.add(s)
        out.append(dict(e, id=s, t_h=cv.inline(e['t']), d_h=cv.inline(e['d']), x_h=cv.inline(e['x']), per=periode(e['a'])))
    return out


def page(evs, pages, chapitres, cites, bib, bibliographie, esc):
    par_id = {p['id']: p for p in pages}
    noms_c = dict(COULOIRS)
    noms_ch = {str(ch['num']): ch['titre'] for ch in chapitres}
    distinguer = False
    nb_ess = sum(e['ess'] for e in evs)
    h = ['<h1 class="titre">Chronologie</h1><div class="cc-barre fr-barre" id="fr-barre">',
         '<div class="cc-ligne"><div class="cc-bascule" role="group" aria-label="Affichage">'
         '<button type="button" data-vue="frise" aria-pressed="true">Frise</button>'
         '<button type="button" data-vue="liste" aria-pressed="false">Liste</button></div>'
         '<label class="cc-rech"><span class="sr">Rechercher un événement</span><input type="search" id="fr-q" placeholder="Rechercher : Keynes, 1929, euro…" autocomplete="off"></label></div>',
         '<div class="cc-ligne">'
         + (f'<label class="cc-case"><input type="checkbox" id="fr-ess"> Les {nb_ess} à connaître</label>' if distinguer else '') +
         '<span class="fr-zoom" role="group" aria-label="Zoom de la frise"><button type="button" id="fr-moins" aria-label="Réduire">−</button>'
         '<button type="button" id="fr-plus" aria-label="Agrandir">+</button></span>'
         + ('<span class="fr-legende" aria-hidden="true"><span class="fr-pastille plein"></span> à connaître <span class="fr-pastille"></span> autre événement</span>' if distinguer else '') + '</div>',
         '<div class="fr-couloirs" role="group" aria-label="Couloirs">'
         + ''.join(f'<label class="fr-c" style="--c:{COULEURS[c]}"><input type="checkbox" checked data-c="{c}"><span>{esc(n)}</span></label>' for c, n in COULOIRS) +
         '</div></div>',
         '<div class="fr-frise" id="fr-frise" aria-label="Frise chronologique"></div>',
         '<div class="fr-detail" id="fr-detail" hidden aria-live="polite"></div>',
         '<p class="cc-vide" id="fr-vide" hidden>Aucun événement ne correspond à ces critères.</p>',
         '<div class="fr-liste" id="fr-liste">']
    for i, (lo, hi, lab) in enumerate(PERIODES):
        items = []
        for e in [e for e in evs if e['per'] == i]:
            p = par_id.get(e['p'])
            liens = []
            if p:
                liens.append(f'<a href="{{{{RACINE}}}}{p["url"]}">Cours : {p["id"]} {p["titre_h"]}</a>')
            if e['aut']:
                liens.append(f'<a href="{{{{RACINE}}}}auteurs/{e["aut"]}.html">Fiche de l’auteur</a>')
            ch = e['p'].split('.')[0] if e['p'] else ''
            q = ' '.join([_texte(e['d_h']), _texte(e['t_h']), _texte(e['x_h']), noms_c[e['c']]]).lower()
            items.append(
                f'<li class="fr-ev" id="e-{e["id"]}" data-a="{e["a"]}" data-c="{e["c"]}" data-ch="{ch}" data-ess="{1 if (e["ess"] or not distinguer) else 0}"'
                f' data-t="{esc(_texte(e["t_h"]))}" data-d="{esc(_texte(e["d_h"]))}" data-q="{esc(q)}" style="--c:{COULEURS[e["c"]]}">'
                f'<div class="fr-ev-tete"><span class="fr-date">{e["d_h"]}</span><span class="fr-tag">{esc(noms_c[e["c"]])}</span></div>'
                f'<h3 class="fr-titre">{e["t_h"]}</h3><p class="fr-texte">{e["x_h"]}</p>'
                + (f'<p class="fr-liens">{" · ".join(liens)}</p>' if liens else '') + '</li>')
        h.append(f'<section class="fr-periode" data-per="{i}" data-lo="{lo}" data-hi="{hi}" data-lab="{esc(lab)}"><div class="cc-tete"><h2>{esc(lab)}</h2>'
                 f'<button type="button" class="cc-imp" data-per="{i}">Imprimer la période</button></div><ol class="fr-ol">{"".join(items)}</ol></section>')
    h.append('</div>')
    h.append('<section class="fr-exos" id="fr-exos" aria-labelledby="fr-exos-t"><div class="cc-tete"><h2 id="fr-exos-t">S’entraîner</h2></div>'
             '<div class="cc-bascule" role="group" aria-label="Exercice"><button type="button" data-exo="ordre" aria-pressed="true">Remettre dans l’ordre</button>'
             '<button type="button" data-exo="date" aria-pressed="false">Quelle date ?</button></div><div id="fr-exo" class="fr-exo"></div></section>')
    h.append(bibliographie(cites, bib, 'Sources de la chronologie'))
    return ''.join(h)

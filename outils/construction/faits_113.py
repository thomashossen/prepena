# -*- coding: utf-8 -*-
"""1.1.3 « Les faits économiques, du Néolithique à 1945 » : sous-section rédigée pour le site (demande de l'auteur,
23 décembre 2026, 18 h 05). Trois pages, qui racontent et comparent, puis renvoient aux pages qui traitent déjà un épisode
(5.1.1.3 révolution industrielle, 6.1.1.1 première mondialisation, 4.2.1.2 crise de 1929, 5.2.2.3 France depuis 1900).
Sources consultées le 23 décembre 2026."""

BIB = {
    'BowlesChoi2019': {'type': 'article', 'author': 'Bowles, Samuel and Choi, Jung-Kyoo', 'year': '2019',
        'title': 'The Neolithic Agricultural Revolution and the Origins of Private Property', 'journal': 'Journal of Political Economy',
        'volume': '127', 'number': '5', 'pages': '2186--2228', 'doi': '10.1086/701789'},
    'BowlesFochesato2024': {'type': 'techreport', 'author': 'Bowles, Samuel and Fochesato, Mattia', 'year': '2024',
        'title': 'The Origins of Enduring Economic Inequality', 'institution': 'Santa Fe Institute', 'type_rapport': 'Document de travail',
        'note': '\\url{https://sites.santafe.edu/~bowles/wp-content/uploads/Text-JEL-31-Jan-sent-.pdf}'},
    'ScheidelFriesen2009': {'type': 'article', 'author': 'Scheidel, Walter and Friesen, Steven J.', 'year': '2009',
        'title': 'The Size of the Economy and the Distribution of Income in the Roman Empire', 'journal': 'Journal of Roman Studies',
        'volume': '99', 'pages': '61--91', 'note': '\\url{https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1299313}'},
    'JedwabJohnsonKoyama2022': {'type': 'article', 'author': 'Jedwab, Remi and Johnson, Noel D. and Koyama, Mark', 'year': '2022',
        'title': 'The Economic Impact of the Black Death', 'journal': 'Journal of Economic Literature', 'volume': '60', 'number': '1',
        'pages': '132--178', 'doi': '10.1257/jel.20201639',
        'note': '\\url{https://www2.gwu.edu/~iiep/assets/docs/papers/2020WP/JedwabIIEP2020-14.pdf}'},
    'EdwardsOgilvie2012': {'type': 'article', 'author': 'Edwards, Jeremy and Ogilvie, Sheilagh', 'year': '2012',
        'title': 'What Lessons for Economic Development Can We Draw from the Champagne Fairs?', 'journal': 'Explorations in Economic History',
        'volume': '49', 'number': '2', 'pages': '131--148',
        'note': '\\url{https://sheilaghogilvie.com/wp-content/uploads/publications/Edwards-Ogilvie-2012-Champagne-Fairs.pdf}'},
    'Ogilvie2015Champagne': {'type': 'misc', 'author': 'Ogilvie, Sheilagh', 'year': '2015', 'title': 'Medieval Champagne Fairs: Lessons for Development',
        'howpublished': 'VoxEU, CEPR, 23 décembre 2015', 'note': '\\url{https://cepr.org/voxeu/columns/medieval-champagne-fairs-lessons-development}'},
    'ORourkeWilliamson2002': {'type': 'article', 'author': "O'Rourke, Kevin H. and Williamson, Jeffrey G.", 'year': '2002',
        'title': "After Columbus: Explaining Europe's Overseas Trade Boom, 1500--1800", 'journal': 'The Journal of Economic History',
        'volume': '62', 'number': '2', 'pages': '417--456', 'note': '\\url{https://ideas.repec.org/a/cup/jechis/v62y2002i02p417-456_00.html}'},
    'ORourkePradosDaudin2008': {'type': 'techreport', 'author': "O'Rourke, Kevin H. and Prados de la Escosura, Leandro and Daudin, Guillaume", 'year': '2008',
        'title': 'Trade and Empire, 1700--1870', 'institution': 'OFCE', 'type_rapport': 'Document de travail', 'number': '2008-24',
        'note': '\\url{https://sciencespo.hal.science/hal-03459838v1/document}'},
    'AcemogluEtAl2005Atlantique': {'type': 'article', 'author': 'Acemoglu, Daron and Johnson, Simon and Robinson, James A.', 'year': '2005',
        'title': 'The Rise of Europe: Atlantic Trade, Institutional Change, and Economic Growth', 'journal': 'American Economic Review',
        'volume': '95', 'number': '3', 'pages': '546--579', 'note': '\\url{https://ideas.repec.org/a/aea/aecrev/v95y2005i3p546-579.html}'},
    'BnF2027Traite': {'type': 'misc', 'author': '{Bibliothèque nationale de France}', 'year': '2027', 'title': 'Traite des esclaves',
        'howpublished': 'France-Amériques, patrimoines partagés', 'note': '\\url{https://heritage.bnf.fr/france-ameriques/traite-esclaves}'},
    'Bairoch1982': {'type': 'article', 'author': 'Bairoch, Paul', 'year': '1982', 'title': 'International Industrialization Levels from 1750 to 1980',
        'journal': 'Journal of European Economic History', 'volume': '11', 'number': '2', 'pages': '269--333',
        'note': '\\url{https://www.socionauki.ru/upload/socionauki.ru/book/files/k_waves_5_en/003_Komlosy.pdf}'},
    'JuhaszSteinwender2023': {'type': 'techreport', 'author': 'Juhász, Réka and Steinwender, Claudia', 'year': '2023',
        'title': 'Industrial Policy and the Great Divergence', 'institution': 'National Bureau of Economic Research', 'type_rapport': 'Working Paper', 'number': '31736',
        'note': '\\url{https://www.nber.org/system/files/working_papers/w31736/revisions/w31736.rev0.pdf}'},
    'KellerShiue2014': {'type': 'article', 'author': 'Keller, Wolfgang and Shiue, Carol H.', 'year': '2014',
        'title': "Endogenous Formation of Free Trade Agreements: Evidence from the Zollverein's Impact on Market Integration",
        'journal': 'The Journal of Economic History', 'volume': '74', 'number': '4', 'pages': '1168--1204', 'note': '\\url{https://spot.colorado.edu/~shiue/Zoll.pdf}'},
    'JuhaszSakabeWeinstein2024': {'type': 'techreport', 'author': 'Juhász, Réka and Sakabe, Shogo and Weinstein, David', 'year': '2024',
        'title': 'Codification, Technology Absorption, and the Globalization of the Industrial Revolution',
        'institution': 'National Bureau of Economic Research', 'type_rapport': 'Working Paper', 'number': '32667',
        'note': '\\url{https://www.rjuhasz.com/research/Meiji%20Paper%2024-07-09_NBER.pdf}'},
    'MinTravail2027Loi1841': {'type': 'misc', 'author': '{Ministère du Travail}', 'year': '2027',
        'title': 'Loi du 22 mars 1841 relative au travail des enfants employés dans les manufactures, usines ou ateliers', 'howpublished': 'Texte de la loi',
        'note': '\\url{https://travail-emploi.gouv.fr/sites/travail-emploi/files/files-spip/pdf/loi_22_mars_1841-2.pdf}'},
    'Brochard2025': {'type': 'misc', 'author': '{Cabinet Brochard}', 'year': '2025', 'title': "Les grandes dates de l'histoire du droit du travail",
        'note': '\\url{https://brochard-avocat.com/les-grandes-dates-de-lhistoire-du-droit-du-travail/}'},
    'BroadberryHarrison2005': {'type': 'incollection', 'author': 'Broadberry, Stephen and Harrison, Mark', 'year': '2005', 'title': 'The Economics of World War I: An Overview',
        'booktitle': 'The Economics of World War I', 'editor': 'Broadberry, Stephen and Harrison, Mark', 'publisher': 'Cambridge University Press',
        'note': '\\url{https://warwick.ac.uk/fac/soc/economics/staff/mharrison/public/ww1overview2005.pdf}'},
    'CheremukhinEtAl2013': {'type': 'techreport', 'author': 'Cheremukhin, Anton and Golosov, Mikhail and Guriev, Sergei and Tsyvinski, Aleh', 'year': '2013',
        'title': "Was Stalin Necessary for Russia's Economic Development?", 'institution': 'National Bureau of Economic Research', 'type_rapport': 'Working Paper',
        'number': '19425', 'note': '\\url{https://www.nber.org/system/files/working_papers/w19425/w19425.pdf}'},
    'Ritschl2002': {'type': 'article', 'author': 'Ritschl, Albrecht', 'year': '2002', 'title': 'Deficit Spending in the Nazi Recovery, 1933--1938: A Critical Reassessment',
        'journal': 'Journal of the Japanese and International Economies', 'volume': '16', 'number': '4', 'pages': '559--582',
        'note': '\\url{https://www.research-collection.ethz.ch/server/api/core/bitstreams/2b29eba1-623f-4e23-8e0d-bca770870cd7/content}'},
    'SanzBas2011': {'type': 'article', 'author': 'Sanz Bas, David', 'year': '2011', 'title': 'An Austrian Analysis of the Nazi Economic Recovery (1933--1939)',
        'journal': 'Procesos de Mercado', 'note': '\\url{https://procesosdemercado.com/revista/articulo/494/galley/244}'},
    'OcchinoEtAl2008': {'type': 'article', 'author': 'Occhino, Filippo and Oosterlinck, Kim and White, Eugene N.', 'year': '2008',
        'title': 'How Much Can a Victor Force the Vanquished to Pay? France under the Nazi Boot', 'journal': 'The Journal of Economic History',
        'volume': '68', 'number': '1', 'pages': '1--45',
        'note': '\\url{https://scispace.com/pdf/how-much-can-a-victor-force-the-vanquished-to-pay-france-ngoc2qpxdf.pdf}'},
}

# =============================================================================================
# 1.1.3.1
# =============================================================================================
ANTIQUITE = r"""
La \textbf{révolution néolithique} désigne le passage de la chasse et de la cueillette à la culture et à l'élevage, qui commence en Eurasie occidentale il y a près de douze mille ans. On l'explique souvent par la productivité: les hommes seraient devenus paysans parce que la terre cultivée nourrissait mieux que la forêt. \cite{BowlesChoi2019} défendent une autre hypothèse. L'agriculture a pu s'imposer sans rendre le travail plus productif, parce qu'il est plus facile de posséder et de défendre un champ, un grenier ou un troupeau que des ressources sauvages dispersées. Les premiers paysans auraient donc été des chasseurs-cueilleurs déjà sédentaires, chez qui existait une forme de propriété. La technique et l'institution ont progressé ensemble: sans droit reconnu sur la récolte, personne n'aurait eu intérêt à semer. La propriété n'a pourtant pas créé aussitôt de grandes inégalités. À partir de la taille des maisons, des greniers, des terres et des objets déposés dans les tombes, \cite{BowlesFochesato2024} estiment que les débuts de l'agriculture ne se sont pas accompagnés d'une forte concentration des richesses. Celle-ci est venue plus tard, avec des biens que l'on accumule et que l'on transmet, et avec des pouvoirs politiques capables de prélever.

L'Empire romain montre jusqu'où une économie agraire peut s'étendre. Selon \cite{ScheidelFriesen2009}, la production annuelle y équivaut, au deuxième siècle, à 50~millions de tonnes de blé, ou à près de 20~milliards de sesterces. Pour environ 70~millions d'habitants, cela représente 0.7~tonne de blé par personne et par an, environ le double du strict minimum vital, que les auteurs évaluent à 335~kilogrammes. Ce surplus modeste est très inégalement réparti. Les élites, 1.5~\%{} de la population, reçoivent un cinquième du revenu total, soit treize fois le revenu moyen. Un groupe intermédiaire, d'environ 10~\%{} de la population, en reçoit un autre cinquième. Les neuf dixièmes restants se partagent le reste, avec un revenu inférieur d'un tiers à la moyenne. L'économie antique n'est donc pas une économie sans marché ni richesse: elle connaît la monnaie frappée, le crédit, le grand commerce maritime et de très grandes villes. Mais la richesse y vient surtout de la terre, du travail des esclaves et de la proximité du pouvoir.

Pourquoi cette économie n'est-elle pas entrée dans une croissance durable? Parce qu'un progrès, lorsqu'il survient, nourrit davantage d'hommes sans élever longtemps le niveau de vie. C'est le mécanisme décrit par Malthus, que présente la section 5.1.1.3.1: quand le revenu par habitant augmente, la population augmente aussi, et les rendements décroissants de la terre ramènent le revenu vers le minimum nécessaire. Les séries de \cite{Maddison2001} en donnent la mesure, puisque le revenu mondial par habitant n'a pas doublé entre le premier siècle et 1820. Les écarts tiennent alors moins à la technique qu'à la répartition: ce qui distingue une société agraire d'une autre, c'est la manière dont le produit de la terre se partage entre ceux qui la travaillent, ceux qui la possèdent et ceux qui gouvernent. L'histoire économique du Moyen Âge est d'abord celle de ce partage.
"""

MEDIEVAL = r"""
Vers 1300, l'Europe occidentale est une économie de paysans. D'après la synthèse de \cite{JedwabJohnsonKoyama2022}, un habitant sur dix seulement vit en ville, contre un sur quatre dans les pays pauvres d'aujourd'hui, et le revenu par habitant est proche de celui des pays à bas revenu actuels. La \textbf{seigneurie} organise la production: le seigneur accorde une terre et sa protection, et reçoit en échange du travail, une part de la récolte ou une redevance en argent. Le \textbf{servage}, qui attache le paysan à la terre, est alors présent partout. Dans une Europe très peuplée, où les bras abondent, les salaires sont bas et les paysans ont peu de moyens de négocier. Dans les villes, les corporations réglementent les métiers et limitent l'arrivée de nouveaux travailleurs. Les revenus dépendent donc autant des statuts que des marchés.

Le commerce à longue distance se développe pourtant dès le douzième siècle. Les \textbf{foires de Champagne}, à mi-chemin entre l'Italie et la Flandre, sont à leur apogée au treizième siècle le principal lieu d'échange et de règlement du commerce européen, avant de redevenir de simples marchés régionaux après 1300. Comment des marchands qui ne se connaissaient pas ont-ils pu se faire confiance? Paul Milgrom, Douglass North et Barry Weingast ont soutenu que des juges privés, choisis par les marchands, tenaient à jour la réputation de chacun. \cite{EdwardsOgilvie2012} contestent cette lecture: les contrats étaient garantis par les tribunaux des comtes de Champagne, ouverts à tous. \cite{Ogilvie2015Champagne} souligne que les foires ont fonctionné pendant quatre-vingts ans sans représailles collectives connues contre une communauté de marchands. Leur déclin commence lorsque le pouvoir accorde des privilèges à certains et en exclut d'autres. La leçon vaut encore: un marché étendu repose sur des institutions qui protègent tout le monde de la même manière.

La \textbf{peste noire} bouleverse cet équilibre. Entre 1347 et 1352, elle tue environ 40~\%{} de la population européenne, selon l'estimation la plus prudente que retiennent \cite{JedwabJohnsonKoyama2022}. Le premier effet est une désorganisation générale: en Angleterre, les salaires réels baissent d'environ 20~\%{} en deux ans. Puis la main-d'œuvre, devenue rare, se fait payer plus cher. Les pouvoirs publics tentent de l'empêcher: l'Angleterre plafonne les salaires dès 1349, la France réglemente les salaires et les prix en 1351. Les salaires réels anglais augmentent néanmoins jusqu'au milieu du quinzième siècle, et la part du patrimoine détenue par les 10~\%{} les plus riches passe, dans les régions étudiées, de 65 à 70~\%{} au début du quatorzième siècle à environ 50~\%{} vers 1450. La proposition suivante montre pourquoi le même choc peut enrichir les paysans ou, au contraire, renforcer l'intérêt des seigneurs à les contraindre.

\begin{proposition}[Choc démographique et partage du produit agricole]
Une économie agricole produit $Y=A\,T^{1-\alpha}N^{\alpha}$, où $T$ est la quantité de terre, fixe, $N$ le nombre de travailleurs, $A>0$ et $0<\alpha<1$. Les marchés sont concurrentiels. Une épidémie fait disparaître une fraction $m\in\,]0,1[$ des travailleurs, sans modifier $A$ ni $T$.
\begin{enumerate}
\item Le salaire est multiplié par $(1-m)^{-(1-\alpha)}>1$, tandis que la production et la rente foncière sont multipliées par $(1-m)^{\alpha}<1$.
\item Si les propriétaires imposent par la force le salaire d'avant l'épidémie, leur rente est plus élevée que sur le marché libre d'un montant égal, rapporté à la production initiale, à $\alpha\left[(1-m)^{\alpha}-(1-m)\right]>0$.
\end{enumerate}
\end{proposition}
\begin{proof}
1. En concurrence, le travail est payé à sa productivité marginale: $w=\alpha A\,T^{1-\alpha}N^{\alpha-1}$. Remplacer $N$ par $(1-m)N$ multiplie donc le salaire par $(1-m)^{\alpha-1}$ et la production par $(1-m)^{\alpha}$. La rente est ce qui reste après paiement des salaires, $Y-wN=(1-\alpha)Y$: elle varie comme la production.

2. Notons $Y$ la production initiale. Les salaires versés avant l'épidémie valent $wN=\alpha Y$. Au salaire ancien, les survivants reçoivent au total $\alpha Y(1-m)$, et la rente vaut $(1-m)^{\alpha}Y-\alpha(1-m)Y$. Sur le marché libre, elle vaut $(1-\alpha)(1-m)^{\alpha}Y$. La différence est $\alpha Y\left[(1-m)^{\alpha}-(1-m)\right]$, strictement positive puisque $0<1-m<1$ et $\alpha<1$.
\end{proof}

Prenons $\alpha=0.5$ et une mortalité de 40~\%. Le salaire augmente de 29~\%, la production et la rente baissent de 23~\%. En imposant l'ancien salaire, les propriétaires obtiendraient une rente supérieure de 23~\%{} à celle du marché. La rareté du travail crée donc deux forces contraires: elle enrichit les travailleurs s'ils peuvent changer de maître, et elle donne aux seigneurs une raison de les en empêcher. L'Europe a connu les deux issues. À l'ouest, malgré la répression des révoltes de 1358 en France et de 1381 en Angleterre, l'entente entre seigneurs s'est défaite, et le servage avait presque disparu en 1500. À l'est, il s'est au contraire étendu et durci après cette date. L'économie ne suffit pas à départager ces trajectoires: \cite{JedwabJohnsonKoyama2022} insistent sur le rapport de force politique.

@@GRAPHE-peste-noire@@

\begin{qrc}\label{peste-noire-qrc}
\textbf{La peste noire a-t-elle enrichi les survivants?}

La peste noire a tué environ 40~\%{} des Européens entre 1347 et 1352. Une catastrophe d'une telle ampleur peut-elle avoir amélioré le sort de ceux qui l'ont traversée? L'analyse économique répond oui pour les travailleurs, à condition que les institutions les aient laissés profiter de leur rareté.

Dans une économie agraire, la terre est fixe. Lorsque les hommes disparaissent, chaque survivant dispose de plus de terre et sa productivité augmente: le salaire monte, tandis que la rente du propriétaire diminue. L'Angleterre illustre ce mécanisme. Après deux années de désorganisation, au cours desquelles ils baissent de 20~\%, les salaires réels augmentent jusqu'au milieu du quinzième siècle, d'après \cite{JedwabJohnsonKoyama2022}. Les inégalités se réduisent aussi: dans les régions étudiées, les 10~\%{} les plus riches possédaient 65 à 70~\%{} du patrimoine au début du quatorzième siècle, et environ la moitié vers 1450. Les paysans consomment mieux, travaillent moins de jours par an, et les autorités édictent des lois somptuaires pour rappeler à chacun son rang.

Cet enrichissement n'a cependant été ni immédiat, ni général. En Espagne, où la population était déjà peu dense, le revenu par habitant a reculé, car l'épidémie a surtout détruit des échanges et des villes. À l'est de l'Europe, les seigneurs ont répondu à la pénurie de main-d'œuvre par la contrainte, et le servage s'y est renforcé après 1500. Partout, les pouvoirs ont d'abord cherché à bloquer les salaires. La rareté donne un pouvoir de négociation, mais ce sont les institutions qui décident si l'on peut s'en servir. La question n'a pas perdu son intérêt: le vieillissement démographique raréfie à nouveau le travail, et ses effets sur les salaires dépendront, eux aussi, des règles du marché du travail.
\end{qrc}
"""

MARCHAND = r"""
À partir de 1500, l'Europe organise un commerce à l'échelle du monde. D'après les calculs de \cite{ORourkeWilliamson2002}, ses échanges avec l'Asie et les Amériques augmentent de 1.06~\%{} par an en moyenne entre 1500 et 1800, alors que sa production ne croît que d'environ 0.4~\%, selon \cite{ORourkePradosDaudin2008}. La différence paraît faible, mais elle s'accumule: en trois siècles, ce commerce est multiplié par plus de vingt, et la production par un peu plus de trois. Peut-on déjà parler de mondialisation? Les prix ne convergent pas d'un continent à l'autre: les transports restent coûteux, et les États confient chaque route à une compagnie qui en détient le monopole. L'essor des échanges vient surtout de la demande européenne de produits rares, comme les épices, le sucre ou les étoffes. L'intégration des marchés, mesurée par le rapprochement des prix, n'arrive qu'au dix-neuvième siècle, comme le montre la section 6.1.1.1.2.

Ce commerce a changé les pays qui le dominaient. \cite{AcemogluEtAl2005Atlantique} montrent que l'avance prise par l'Europe de l'Ouest entre 1500 et 1850 est, pour l'essentiel, celle des nations tournées vers l'Atlantique, surtout de celles qui ont conquis des colonies et pratiqué le grand commerce maritime. L'effet des profits eux-mêmes est resté limité; celui des institutions a été décisif. En Angleterre et aux Provinces-Unies, où le pouvoir du souverain était déjà contrôlé, le commerce a enrichi des marchands indépendants, qui ont obtenu des garanties pour la propriété et des limites à l'arbitraire. En Espagne et au Portugal, il a surtout enrichi la Couronne, qui en gardait le monopole. Une même richesse a donc renforcé ici le parlement, là le roi. Les idées ont suivi les intérêts: le mercantilisme, étudié à la section 1.1.1.1.2, est la doctrine d'États qui voient dans le commerce un instrument de puissance.

Le capitalisme marchand repose aussi sur la violence. Selon la \cite{BnF2027Traite}, plus de 12.5~millions d'hommes et de femmes ont été déportés d'Afrique vers les Amériques entre le début du seizième siècle et la fin du dix-neuvième. La France, troisième puissance négrière après le Portugal et la Grande-Bretagne, a embarqué 1~381~404~personnes au cours de 4~118~traversées, soit 11~\%{} du total, et environ 13~\%{} d'entre elles sont mortes pendant le voyage. La \textbf{traite} fournit une main-d'œuvre contrainte aux plantations de sucre, de tabac puis de coton, là où la terre abonde et où les hommes manquent: c'est, sous une forme extrême, la situation que décrit la proposition précédente, dans laquelle les propriétaires gagnent à supprimer la liberté du travail. Sa contribution à l'industrialisation de l'Europe reste débattue. \cite{Pomeranz2000} insiste moins sur les profits de la traite que sur les terres des Amériques, dont les produits ont desserré la contrainte agricole de l'Europe. À la veille de la révolution industrielle, le monde est donc déjà relié, mais par des monopoles, des empires et le travail forcé.

\begin{retenir}
Dans les sociétés agraires, la terre est fixe et le progrès nourrit davantage d'hommes plutôt qu'il n'élève le niveau de vie: l'essentiel se joue dans le partage du produit. L'agriculture elle-même a pu naître de la propriété autant que de la productivité, selon \cite{BowlesChoi2019}, et dans l'Empire romain 1.5~\%{} de la population recevait un cinquième du revenu, d'après \cite{ScheidelFriesen2009}. La peste noire, qui a tué environ 40~\%{} des Européens, a fait monter les salaires à l'ouest, où le servage a reculé, alors qu'il s'est renforcé à l'est: selon \cite{JedwabJohnsonKoyama2022}, un même choc a des effets opposés selon le rapport de force entre seigneurs et paysans. Après 1500, le commerce européen avec l'Asie et les Amériques augmente de 1.06~\%{} par an, sans que les prix convergent, selon \cite{ORourkeWilliamson2002}. Il enrichit les marchands et renforce les institutions là où le souverain est contrôlé, comme le montrent \cite{AcemogluEtAl2005Atlantique}, mais il repose aussi sur la déportation de plus de 12.5~millions d'Africains, rappelle la \cite{BnF2027Traite}.
\end{retenir}
"""

PAGE_1 = ("Des économies agraires au capitalisme marchand",
          r"""\noindent Pendant des millénaires, presque toute la richesse est venue de la terre, et le niveau de vie n'a guère changé. Cette page suit trois moments de cette longue histoire: la naissance de l'agriculture et l'économie antique, l'essor puis la crise de l'économie médiévale, et l'expansion européenne à partir de 1500. Une même question les relie: quand la production n'augmente presque pas, qu'est-ce qui détermine le partage entre ceux qui travaillent, ceux qui possèdent et ceux qui gouvernent?""",
          [("De l'agriculture aux économies antiques", ANTIQUITE.strip()),
           ("L'économie médiévale: seigneuries, foires et peste noire", MEDIEVAL.strip()),
           ("Grand commerce, colonies et traite", MARCHAND.strip())])

# =============================================================================================
# 1.1.3.2
# =============================================================================================
BASCULE = r"""
En 1750, l'atelier du monde se trouve en Asie. D'après les estimations de \cite{Bairoch1982}, la Chine et l'Inde assurent à elles deux 57~\%{} de la production manufacturière mondiale, et le Royaume-Uni moins de 2~\%. Un siècle et demi plus tard, la hiérarchie s'est inversée. Le Royaume-Uni égale la Chine en 1860, avec 20~\%{} de la production chacun, et atteint 23~\%{} en 1880. Il est ensuite dépassé par les États-Unis, qui fournissent près du quart de la production mondiale en 1900 et près du tiers en 1913, puis par l'Allemagne. La France, à 8~\%{} en 1860, revient à 6~\%{} en 1913. Le Japon reste stable, autour de 2.5~\%, ce qui est déjà remarquable: après 1860, les parts de la Chine et de l'Inde sont divisées par plus de cinq.

@@GRAPHE-production-monde@@

Ces parts doivent être lues avec prudence. Une part qui diminue ne signifie pas toujours une production qui recule: elle peut seulement croître moins vite que celle des autres. En Inde, cependant, la baisse est absolue lorsqu'on la rapporte à la population. Avec un indice égal à 100 pour le Royaume-Uni de 1900, \cite{Bairoch1982} évalue la production industrielle par habitant de l'Inde à 7 en 1750 et à 1 en 1900: les filés et les tissus de coton britanniques, produits à la machine, ont ruiné une partie de l'artisanat textile. Les historiens parlent de \textbf{grande divergence} pour désigner cet écart nouveau entre l'Europe et l'Asie. Ses causes, du prix du charbon au rôle des institutions, sont discutées à la section 5.1.1.3.2. On s'intéresse ici à la question suivante: comment certains pays ont-ils rattrapé le Royaume-Uni?

Le rattrapage n'avait rien d'automatique, car l'avance technique était protégée. Le Royaume-Uni a interdit l'émigration des ouvriers qualifiés jusqu'en 1825 et l'exportation des machines jusqu'en 1843, rappellent \cite{JuhaszSteinwender2023}. Les pays suiveurs ont dû contourner l'obstacle: importer des machines en contrebande, recruter des ingénieurs britanniques, envoyer des espions et des étudiants. Il leur fallait aussi un marché assez grand pour rentabiliser des usines coûteuses, alors que leurs territoires étaient morcelés par les péages, les douanes intérieures et les mauvaises routes. Le rattrapage a donc demandé trois choses: accéder aux techniques, unifier le marché et trouver des capitaux. Chaque pays a combiné ces moyens à sa manière, et l'État y a presque toujours joué un rôle, même là où il se disait libéral.
"""

VOIES = r"""
La France et l'Allemagne ont agi d'abord sur l'étendue et la protection de leur marché. En France, le blocus imposé pendant les guerres napoléoniennes a coupé certaines régions de la concurrence britannique plus que d'autres. Selon la synthèse de \cite{JuhaszSteinwender2023}, les régions les mieux protégées ont développé davantage la filature mécanique, et elles sont restées plus riches jusque vers 1860: une protection temporaire peut donc avoir des effets durables, sans que ce résultat vaille pour toutes les industries. L'Allemagne, divisée en dizaines d'États, a commencé par supprimer ses frontières intérieures. Le \textbf{Zollverein}, union douanière créée en 1834 autour de la Prusse, abolit les droits de douane entre ses membres et fixe un tarif commun. \cite{KellerShiue2014} ont mesuré son effet sur quarante villes: y adhérer a réduit d'environ un tiers les écarts de prix du blé. Le chemin de fer a ensuite complété l'union: d'après les travaux d'Erik Hornung, que rapportent \cite{JuhaszSteinwender2023}, la population des villes prussiennes qu'il desservait a augmenté d'un à deux points de plus par an, et leurs entreprises étaient près de deux fois plus grandes.

\begin{proposition}[Taille du marché et passage à l'usine]
Un pays compte $n\geq2$ régions identiques, qui consomment chacune une quantité $D$ d'un bien. Des artisans le produisent partout au coût unitaire $c_0$. Une usine, installée dans une région, le produirait au coût unitaire $c_1<c_0$, mais demande une dépense fixe $F$. Vendre une unité dans une autre région coûte $t\geq0$, transport et droits compris, et le prix ne peut pas dépasser $c_0$. Si $(c_0-c_1)D<F$, l'usine n'est pas rentable sur le seul marché local, et elle le devient si et seulement si:
\[ t\leq t^*=c_0-c_1-\frac{F-(c_0-c_1)D}{(n-1)D}. \]
\end{proposition}
\begin{proof}
Au prix maximal $c_0$, l'usine gagne $(c_0-c_1)D$ dans sa région et $(c_0-c_1-t)D$ dans chacune des $n-1$ autres, si cette marge est positive; sinon, elle n'y vend rien. Si $t\geq c_0-c_1$, seul le marché local compte, et l'usine perd de l'argent par hypothèse. Si $t<c_0-c_1$, elle est rentable lorsque:
$$(c_0-c_1)D+(n-1)(c_0-c_1-t)D\geq F$$
En isolant $t$, on obtient $t\leq t^*$. Enfin, $t^*<c_0-c_1$ puisque $F>(c_0-c_1)D$: la condition $t\leq t^*$ garantit que l'on est bien dans ce second cas.
\end{proof}

Avec $c_0=10$, $c_1=6$, $D=100$, $F=1000$ et quatre régions, le seuil vaut $t^*=2$: une usine qui ne pouvait pas vivre du marché local, où elle gagne 400, devient rentable dès que l'échange entre régions coûte 2 au lieu de 3. Une union douanière, un canal ou une voie ferrée peuvent ainsi déclencher l'industrialisation, même si aucune technique nouvelle n'apparaît.

@@GRAPHE-marche-unifie@@

Les États-Unis disposaient d'emblée d'un immense territoire, encore fallait-il le relier et le protéger. Les droits de douane, qui fournissaient environ 90~\%{} des recettes fédérales jusqu'à la guerre de Sécession, ont servi à la fois à financer l'État et à abriter l'industrie. Le chemin de fer a fait du pays un marché unique. D'après le calcul de Dave Donaldson et Richard Hornbeck, que rapportent \cite{JuhaszSteinwender2023}, supprimer le réseau de 1890 aurait diminué de 60~\%{} la valeur des terres agricoles et de 3.2~\%{} le produit national annuel. Ce second chiffre surprend par sa modestie: aucune innovation, à elle seule, n'explique la croissance américaine. La normalisation compte autant que les rails: au Sud, près de 13~000~miles de voies, soit environ 21~000~kilomètres, ont été mis à l'écartement standard en trente-six heures.

Le Japon ne pouvait pas suivre la même route. Les traités inégaux signés avec les puissances occidentales lui interdisaient de relever ses droits de douane. Le régime de \textbf{Meiji}, installé en 1868, a donc misé sur les connaissances. L'État a payé des ingénieurs et des professeurs étrangers, jusqu'à 520 en 1870, créé des usines pilotes, qui ont perdu de l'argent mais formé des techniciens, et surtout fait traduire les ouvrages techniques. \cite{JuhaszSakabeWeinstein2024} montrent qu'en 1890 il existait plus de livres techniques en japonais que dans toute autre langue, l'anglais et le français exceptés. La productivité des industries japonaises n'a commencé à augmenter comme celle de l'Occident qu'une fois ces connaissances disponibles en japonais. Le Japon a été le seul pays non occidental à s'industrialiser au cours de la première mondialisation: l'accès au savoir a compté autant que la protection.

\begin{qrc}\label{rattrapage-etat-qrc}
\textbf{Un pays en retard peut-il s'industrialiser sans l'État?}

Au dix-neuvième siècle, la France, l'Allemagne, les États-Unis et le Japon ont rattrapé le Royaume-Uni. Ont-ils réussi grâce à l'État ou malgré lui? L'histoire suggère que l'action publique a été utile lorsqu'elle levait un obstacle précis, et inefficace lorsqu'elle prétendait remplacer les entreprises.

L'État a d'abord fait ce que le marché ne pouvait pas faire seul. Unifier un territoire suppose de renoncer à des péages dont profitent des intérêts locaux: seul un pouvoir politique peut l'imposer, comme l'a montré le Zollverein, qui a réduit d'un tiers les écarts de prix du blé entre villes allemandes selon \cite{KellerShiue2014}. Les connaissances techniques sont un bien collectif, que personne n'a intérêt à traduire pour tous: au Japon, c'est l'État qui les a rendues accessibles, et l'industrie n'a décollé qu'ensuite, d'après \cite{JuhaszSakabeWeinstein2024}. \cite{Gerschenkron1962} en a tiré une règle: plus un pays part tard, plus des institutions nouvelles, banques ou État, doivent remplacer les entrepreneurs et l'épargne qui lui manquent.

L'intervention n'est cependant ni suffisante, ni toujours efficace. Les usines pilotes japonaises ont été déficitaires, puis vendues à des entreprises privées. Une protection trop longue abrite des producteurs qui n'ont plus de raison de progresser, et l'effet positif du blocus en France s'est effacé après 1860. Le Royaume-Uni et la Prusse ont d'ailleurs d'abord laissé la construction des chemins de fer à l'initiative privée, rappellent \cite{JuhaszSteinwender2023}. L'État est donc utile s'il crée un marché, diffuse le savoir et sait se retirer. Le débat actuel sur la politique industrielle, étudié à la section 5.4.1.3, repose les mêmes questions: quel obstacle veut-on lever, pour combien de temps, et comment saura-t-on qu'il faut arrêter?
\end{qrc}
"""

SOCIAL = r"""
L'industrialisation change aussi la taille des entreprises. Les chemins de fer, l'acier, le pétrole et la chimie demandent des capitaux considérables et une production continue. \cite{Chandler1990} a montré que la \textbf{grande entreprise} naît de ces techniques: pour amortir ses installations, elle doit produire en masse, donc organiser elle-même ses achats et ses ventes, et confier sa gestion à des cadres salariés. La main visible des dirigeants remplace alors une partie du marché. Les États ont réagi de façon opposée à cette concentration. Aux États-Unis, le Sherman Act de 1890 interdit les ententes, ce qui pousse les entreprises à fusionner. En Allemagne, une décision de la Cour suprême de 1897 permet au contraire de faire respecter en justice les accords de cartel, et le pays devient la terre des cartels, rappellent \cite{JuhaszSteinwender2023}. Le droit de la concurrence, présenté à la section 3.4.3.1, est né de ce débat.

Les gains de la croissance n'ont pas été partagés aussitôt. Au Royaume-Uni, la production par travailleur augmente de 46~\%{} entre 1780 et 1840, et le salaire réel de 12~\%{} seulement: c'est la pause d'Engels, étudiée par \cite{AllenEngels2009} et présentée à la section 5.1.1.3.2. La misère ouvrière devient alors une \textbf{question sociale}, que les enquêtes décrivent et que les premières lois tentent de traiter. En France, la loi du 22 mars 1841, dont le \cite{MinTravail2027Loi1841} publie le texte, interdit d'employer des enfants de moins de huit ans dans les manufactures, limite la journée à huit heures de huit à douze ans et à douze heures de douze à seize ans. Elle ne vise que les établissements de plus de vingt salariés. Il faut attendre 1884 pour que la loi reconnaisse les syndicats, comme le rappelle la section 5.3.3.3.2, et 1898 pour que les accidents du travail soient indemnisés sans que l'ouvrier ait à prouver une faute, d'après la chronologie du \cite{Brochard2025}.

Pourquoi des États libéraux ont-ils fini par protéger les travailleurs? \cite{Polanyi1944} parle d'un \textbf{double mouvement}: plus le marché s'étend au travail, à la terre et à la monnaie, plus la société cherche à s'en protéger. L'exemple le plus net est celui de l'Allemagne de Bismarck, qui crée des assurances obligatoires contre la maladie en 1883, les accidents en 1884, puis l'invalidité et la vieillesse en 1889. Le chancelier veut attacher les ouvriers à l'État et affaiblir le mouvement socialiste, qu'il combat par ailleurs. Ces assurances reposent sur le travail et les cotisations: elles se distinguent du modèle britannique de 1942, fondé sur la citoyenneté et l'impôt, que compare la section 3.3.2.1. L'\textbf{État social} n'est donc pas né contre l'industrialisation, mais avec elle: il a rendu acceptable une économie où la plupart des hommes ne vivent plus que de leur salaire.

\begin{retenir}
Entre 1750 et 1913, la part de la Chine et de l'Inde dans la production manufacturière mondiale passe de 57 à 5~\%, tandis que les États-Unis atteignent 32~\%, l'Allemagne 15~\%{} et le Royaume-Uni 14~\%, selon \cite{Bairoch1982}. Les pays suiveurs ont combiné trois moyens, que décrivent \cite{JuhaszSteinwender2023}: unifier leur marché, le protéger, accéder aux techniques. Le Zollverein a réduit d'environ un tiers les écarts de prix du blé entre villes allemandes, d'après \cite{KellerShiue2014}; au Japon, privé de l'arme douanière, la traduction des connaissances techniques a précédé la croissance industrielle, selon \cite{JuhaszSakabeWeinstein2024}. Élargir le marché peut suffire à rendre rentable une usine dont la dépense fixe est élevée. La grande entreprise, analysée par \cite{Chandler1990}, et la question sociale naissent du même mouvement, auquel répondent les premières lois sur le travail et les assurances sociales allemandes des années 1880: c'est le double mouvement que décrit \cite{Polanyi1944}.
\end{retenir}
"""

PAGE_2 = ("Les voies de l'industrialisation, de 1750 à 1914",
          r"""\noindent En un siècle et demi, le centre de l'industrie mondiale est passé de l'Asie à l'Europe, puis à l'Amérique du Nord. Cette page mesure ce basculement, compare la manière dont la France, l'Allemagne, les États-Unis et le Japon ont rattrapé le Royaume-Uni, puis étudie deux conséquences de l'industrialisation: la grande entreprise et la question sociale. Les causes de la révolution industrielle britannique sont présentées à la section 5.1.1.3.2.""",
          [("Un basculement mondial", BASCULE.strip()),
           ("Rattraper le Royaume-Uni: quatre voies nationales", VOIES.strip()),
           ("Grande entreprise, question sociale et État social", SOCIAL.strip())])

# =============================================================================================
# 1.1.3.3
# =============================================================================================
GUERRE14 = r"""
En août 1914, les gouvernements prévoient une guerre courte, payée par l'emprunt et livrée avec les stocks existants. En quelques mois, les munitions manquent, et l'État prend la direction de l'économie: il passe des commandes, répartit les matières premières, fixe des prix, rationne. Les dépenses publiques, qui représentaient moins de 10~\%{} du PIB en Allemagne et au Royaume-Uni en 1913, en dépassent la moitié pendant la guerre, selon \cite{BroadberryHarrison2005}. Le tableau suivant montre l'ampleur de ce changement. En quatre ans, des pays attachés au laissez-faire ont appris à organiser la production depuis un ministère. Beaucoup de responsables, d'ingénieurs et de syndicalistes en ont gardé l'idée qu'une économie peut être dirigée.

\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrr}
\hline
\textbf{En \% du PIB}&\textbf{1913}&\textbf{1915}&\textbf{1917}&\textbf{1918}\\\hline
France&10.0&46.4&49.9&53.5\\
Allemagne&9.8&43.8&59.0&50.1\\
Royaume-Uni&8.2&52.4&61.3&49.4\\
États-Unis&1.8&1.9&3.2&16.6\\
\hline
\end{tabular}}
\caption{Les dépenses publiques pendant la Première Guerre mondiale, d'après \cite{BroadberryHarrison2005}}
\end{table}

Tous les belligérants n'ont pas supporté l'effort de la même façon. Entre 1913 et 1918, la production augmente de 15~\%{} au Royaume-Uni et de 13~\%{} aux États-Unis, mais elle baisse de 18~\%{} en Allemagne, soumise au blocus, de 27~\%{} en Autriche et de 36~\%{} en France, dont le nord industriel est occupé; en Russie, elle a déjà perdu un tiers en 1917. \cite{BroadberryHarrison2005} en tirent une conclusion simple: dans une guerre longue, le revenu par habitant pèse autant que les armées. Les pays pauvres mobilisent moins, car l'essentiel de leur production sert à nourrir la population. Leurs petites industries travaillent pour l'armée, et les paysans, qui ne trouvent plus rien à acheter, cessent de vendre leurs récoltes. La faim qui frappe les villes russes, allemandes et autrichiennes vient ainsi moins d'un manque de nourriture que d'une mauvaise répartition, aggravée par des prix agricoles fixés trop bas.

@@GRAPHE-pib-guerre@@

\begin{proposition}[Revenu par habitant et effort de guerre]
La production par habitant vaut $y\,(1-m)^a$ lorsqu'une part $m\in[0,1]$ de la population est mobilisée, avec $y>0$ et $0<a<1$. Chaque habitant consomme au moins $\bar c>0$, et chaque mobilisé doit être équipé, ce qui coûte $e>0$. Si $y\leq\bar c$, aucune mobilisation n'est possible. Si $y>\bar c$, il existe un effort maximal $m^*\in\,]0,1[$, solution unique de:
\[ y\,(1-m)^a=\bar c+e\,m, \]
et $m^*$ augmente avec le revenu par habitant $y$.
\end{proposition}
\begin{proof}
Une mobilisation $m$ est possible si la production couvre la consommation minimale et l'équipement, c'est-à-dire si $h(m)=y(1-m)^a-\bar c-e\,m\geq0$. La fonction $h$ est continue et strictement décroissante, avec $h(0)=y-\bar c$ et $h(1)=-\bar c-e<0$. Si $y\leq\bar c$, elle est négative pour tout $m>0$. Si $y>\bar c$, elle s'annule une seule fois, en $m^*\in\,]0,1[$, et l'effort est possible si et seulement si $m\leq m^*$. Lorsque $y$ augmente, $h$ augmente en tout point $m<1$: la nouvelle fonction est strictement positive en l'ancien $m^*$, donc son point d'annulation est plus grand.
\end{proof}

Fixons, à titre d'illustration, $a=0.7$, $\bar c=700$ et $e=2500$~dollars. Avec un revenu de 1~379~dollars par habitant, moyenne des Alliés en novembre 1914 selon \cite{BroadberryHarrison2005}, un pays peut mobiliser jusqu'à 19~\%{} de sa population. Avec 2~489~dollars, moyenne des Empires centraux, il peut aller jusqu'à 41~\%. L'avantage initial de l'Allemagne vient de là; celui des Alliés tient à leur taille, puis à l'entrée en guerre des États-Unis, beaucoup plus riches.

La paix n'a pas ramené l'économie d'avant-guerre. La France a perdu près de 60~\%{} de son capital physique intérieur, l'Allemagne 3~\%{} seulement, mais on lui réclame des réparations qui représentent la moitié du sien, d'après \cite{BroadberryHarrison2005}. Fixées en 1921 à 132~milliards de marks-or, elles deviennent un conflit permanent: la France occupe la Ruhr en 1923 pour se faire livrer du charbon, l'Allemagne finance la grève en créant de la monnaie, et le mark s'effondre dans une hyperinflation que décrit la section 4.1.1.1. Des dettes entre alliés, des monnaies instables et des industries en surcapacité: l'économie des années 1920 porte en elle la crise suivante.
"""

CRISE30 = r"""
La crise de 1929, dont la section 4.2.1.2.1 présente le déroulement et les causes, met en doute la capacité du capitalisme à se corriger seul. Les démocraties y répondent sans plan d'ensemble. Le Royaume-Uni abandonne l'or en 1931, les États-Unis en 1933, et \cite{Eichengreen1992b} a montré que les pays qui l'ont quitté les premiers sont aussi ceux qui se sont redressés le plus vite. Le New Deal de Roosevelt combine sauvetage des banques, grands travaux, soutien des prix et droits nouveaux pour les salariés: la section 1.1.2.2.3 en montre les origines institutionnalistes. En France, le Front populaire réduit la durée du travail et augmente les salaires, avant de devoir dévaluer, comme l'explique la section 5.2.2.3.1. Ces politiques ont en commun de chercher un équilibre entre marché et État. Deux régimes choisissent au contraire de soumettre l'économie au pouvoir politique.

L'\textbf{Union soviétique} engage en 1928 une industrialisation forcée. L'État collectivise les terres, prélève les récoltes et dirige l'investissement vers l'industrie lourde, dans le cadre de plans quinquennaux impératifs. Les usines se multiplient alors que l'Occident est en crise, ce qui impressionne beaucoup d'observateurs. Était-ce le prix nécessaire de la modernisation? \cite{CheremukhinEtAl2013} ont comparé cette trajectoire avec celle qu'aurait suivie la Russie si les tendances d'avant 1913 s'étaient poursuivies. Leur réponse est nette: la politique de Staline a coûté aux Soviétiques l'équivalent de 24~\%{} de leur consommation entre 1928 et 1940, surtout parce que la collectivisation a effondré la productivité. Les gains apparaissent après 1941, de l'ordre de 16~\%{} de la consommation; pour la génération née en 1928, le bilan reste négatif, d'environ 1~\%{} de la consommation. Et ce calcul ne tient pas compte des millions de victimes de la famine et de la répression.

L'\textbf{Allemagne nazie} semble offrir l'exemple d'une relance réussie: le pays compte près de six millions de chômeurs lorsque Hitler arrive au pouvoir, en 1933, et le plein emploi est atteint en quelques années. \cite{Ritschl2002} a cependant montré que cette reprise n'a pas grand-chose de keynésien. Les déficits publics ont été trop faibles pour l'expliquer: d'après ses estimations, l'activité se serait redressée à peu près au même rythme sans eux. L'argent est allé aux armes plutôt qu'aux ménages. Dès 1934, le réarmement dépasse les dépenses civiles de création d'emplois, et l'armée absorbe 51~\%{} des dépenses de l'État en 1934-1935, selon les données que rassemble \cite{SanzBas2011}. Les salaires et les prix sont bloqués, les syndicats interdits, les importations contrôlées, et la consommation privée est délibérément contenue. L'emploi augmente beaucoup plus que le niveau de vie: une économie peut fonctionner à pleine capacité sans produire ce dont la population a besoin.

\begin{qrc}\label{economie-guerre-qrc}
\textbf{L'économie de guerre peut-elle servir de modèle en temps de paix?}

Pendant les deux guerres mondiales, les États ont dirigé la production, réparti les matières premières et supprimé le chômage. Cette efficacité explique que l'on invoque souvent l'économie de guerre, contre une pandémie ou contre le changement climatique. Ses leçons sont réelles, mais elles sont limitées.

L'économie de guerre prouve qu'une mobilisation rapide est possible. Au Royaume-Uni, les dépenses publiques passent de 8 à 61~\%{} du PIB entre 1913 et 1917, d'après \cite{BroadberryHarrison2005}, et la production augmente au lieu de s'effondrer. L'État sait donner une priorité, garantir des débouchés aux entreprises et coordonner des investissements que chacune hésiterait à faire seule. Cette expérience a nourri les politiques de l'après-guerre, de la planification française à la protection sociale. Elle garde un intérêt chaque fois qu'il faut transformer vite un appareil productif, à condition que l'objectif soit clair et accepté.

Mais ce modèle ne se prolonge pas sans dommage. Il fonctionne lorsqu'il n'existe qu'un seul client, l'armée, et un seul critère, la victoire; en temps de paix, les besoins sont multiples et changeants, et les prix transmettent une information que l'administration ne possède pas, comme l'a soutenu \cite{HayekKnowledge1945}. Il repose en outre sur la compression de la consommation: l'exemple allemand montre que le plein emploi peut s'accompagner d'un niveau de vie stagnant, et l'exemple soviétique que l'industrialisation forcée a coûté 24~\%{} de la consommation entre 1928 et 1940, selon \cite{CheremukhinEtAl2013}. L'économie de guerre est donc une référence utile pour agir vite, non pour organiser durablement une société libre.
\end{qrc}
"""

GUERRE39 = r"""
La Seconde Guerre mondiale pousse plus loin la logique de la première. Selon \cite{Harrison1998}, la guerre a absorbé, au plus fort du conflit, plus de la moitié du PIB au Royaume-Uni, en Allemagne et en Union soviétique, et environ 40~\%{} aux États-Unis. L'économie américaine y parvient presque sans réduire la consommation, car elle partait d'un chômage élevé et de capacités inutilisées: elle produit à la fois du beurre et des canons, et fournit ses alliés. Les autres puissances doivent choisir. Le Royaume-Uni rationne, bloque les prix et taxe fortement; l'Union soviétique déplace ses usines vers l'est et accepte une chute terrible du niveau de vie. L'Allemagne, elle, compte sur le pillage des pays qu'elle occupe.

La France en est le meilleur exemple. L'armistice de 1940 met à sa charge les frais d'entretien des troupes d'occupation, à un niveau bien supérieur à leur coût réel. \cite{OcchinoEtAl2008} évaluent ces versements à 19.5~\%{} du PIB en 1940, à 37~\%{} en 1941 et en 1942, puis à 55.5~\%{} en 1943 et à 28~\%{} en 1944: c'est l'un des plus grands transferts jamais imposés à un pays vaincu. Pour payer, l'État emprunte et fait créer de la monnaie par la Banque de France, tandis que le rationnement et le contrôle des prix empêchent les Français de dépenser leurs francs. L'inflation est donc contenue pendant la guerre, et éclate à la Libération. À la fin du conflit, cette dette atteint 97~\%{} du PIB. L'expérience contredit l'idée, tirée des réparations de 1919, qu'un vaincu ne peut pas payer: il le peut, si le vainqueur occupe le territoire et contrôle l'administration.

En 1945, l'expérience de trente années de crises change les règles du jeu. Personne ne souhaite revenir au monde d'avant 1914. Les accords de Bretton Woods, signés en juillet 1944 et présentés à la section 6.3.2.2.2, organisent une coopération monétaire pour éviter les dévaluations en chaîne. Le rapport \cite{Beveridge1942} et l'ordonnance du 4 octobre 1945 fondent la sécurité sociale, étudiée à la section 3.3.2.1. Les nationalisations et le Plan donnent à l'État français les moyens d'orienter l'investissement, comme le raconte la section 5.2.2.3.1. \cite{Polanyi1944} avait vu dans les années 1930 la fin d'un marché livré à lui-même; l'après-guerre invente une \textbf{économie mixte}, dans laquelle le marché reste la règle et l'État garantit l'emploi, la protection et l'investissement. Les faits rejoignent ici les idées: la théorie de Keynes, présentée à la section 1.1.2.3, est née de cette période, et elle va guider les trente années suivantes.

\begin{retenir}
La Première Guerre mondiale a fait passer les dépenses publiques de 10~\%{} du PIB au plus à la moitié ou davantage au Royaume-Uni, en France et en Allemagne, selon \cite{BroadberryHarrison2005}, et elle a montré qu'un pays peut mobiliser d'autant plus que son revenu par habitant est élevé. Face à la crise des années 1930, les démocraties corrigent le marché, alors que deux dictatures le soumettent. L'industrialisation soviétique a coûté l'équivalent de 24~\%{} de la consommation entre 1928 et 1940, d'après \cite{CheremukhinEtAl2013}. La reprise allemande doit peu aux déficits, comme le montre \cite{Ritschl2002}: elle a donné la priorité aux armes sur la consommation. La France occupée a versé à l'Allemagne jusqu'à 55.5~\%{} de son PIB en 1943, selon \cite{OcchinoEtAl2008}. De ces trente années naît une économie mixte, qui réunit coopération monétaire, sécurité sociale et intervention de l'État.
\end{retenir}
"""

PAGE_3 = ("Guerres, crise et économies dirigées, de 1914 à 1945",
          r"""\noindent Entre 1914 et 1945, deux guerres mondiales et une crise sans précédent mettent fin au libéralisme du dix-neuvième siècle. Cette page montre comment la Première Guerre mondiale a appris aux États à diriger l'économie, comment l'Union soviétique et l'Allemagne nazie ont poussé cette logique jusqu'à la contrainte, puis comment la Seconde Guerre mondiale a préparé l'économie mixte de l'après-guerre. Le cas de la France est développé à la section 5.2.2.3.""",
          [("La Première Guerre mondiale, laboratoire de l'économie dirigée", GUERRE14.strip()),
           ("Répondre à la crise des années 1930: réformer ou contraindre", CRISE30.strip()),
           ("De l'économie de guerre à l'économie mixte, 1939-1945", GUERRE39.strip())])

INTRO_113 = r"""\noindent Les idées économiques répondent à des faits. Les mercantilistes écrivent au temps des grandes compagnies, Smith à la veille de la révolution industrielle, Marx devant la misère ouvrière, Keynes face au chômage de masse. Cette sous-section raconte ces faits, du Néolithique à 1945. Elle s'arrête à cette date parce que la suite est étudiée ailleurs dans le cours: les Trente Glorieuses et les crises récentes à la section 5.2.2.3, la mondialisation à la section 6.1.1.1 et le système monétaire international à la section 6.3.2.2."""

SOUS_113 = ("Les faits économiques, du Néolithique à 1945", INTRO_113, [PAGE_1, PAGE_2, PAGE_3])
TITRE_11 = "Une brève histoire de la pensée et des faits économiques: des débuts à 1945"
AJOUT_INTRO_11 = r""" Il doit aussi être un peu historien: une théorie se comprend mieux lorsqu'on connaît les faits auxquels elle répond. Les deux premières sous-sections présentent donc l'histoire des idées, et la troisième celle des faits."""


def inserer(arbres):
    """Ajoute la sous-section 1.1.3, élargit le titre de la partie 1.1 et complète son introduction."""
    se = arbres[0]['sections'][0]
    assert se['id'] == '1.1' and len(se['sous']) == 2, 'faits_113 : plan de la partie 1.1 inattendu'
    titre, intro, pages = SOUS_113
    t = lambda x: x.replace("'", '’')
    su = {'titre': t(titre), 'intro': '\n' + intro + '\n', 'pages': [], 'label': None, 'id': '1.1.3'}
    for k, (pt, pintro, parties) in enumerate(pages, 1):
        su['pages'].append({'titre': t(pt), 'intro': '\n' + pintro + '\n', 'parties': [[t(a), '\n' + b + '\n'] for a, b in parties], 'label': None, 'id': f'1.1.3.{k}'})
    se['sous'].append(su)
    se['titre'] = t(TITRE_11)
    fin = "ce champ disciplinaire se positionne donc à l’interface de nombreux champs complémentaires."
    x = se['intro'].replace("'", '’')
    assert x.count(fin) == 1, 'faits_113 : introduction de 1.1 inattendue'
    i = x.index(fin) + len(fin)
    se['intro'] = se['intro'][:i] + AJOUT_INTRO_11 + se['intro'][i:]

# -*- coding: utf-8 -*-
"""Partie II des notes opérationnelles de l'INSP (demande de l'auteur du 24 décembre 2026, 10 h 40).

La sous-partie B « Décider, financer et sécuriser la mise en œuvre », la même dans seize notes, disparaît : chaque note a deux
sous-parties qui portent sur le fond, et les options écartées, les coûts, les risques et les acteurs rejoignent la mesure
qu'ils concernent. Le calendrier récapitulatif et la liste finale d'éléments de langage, déjà donnés dans chaque proposition,
sont retirés de toutes les notes, sauf le plan d'action ou l'annexe que demande l'énoncé.

PLANS[clef] = (titre de II, blocs). Un bloc est un titre ((2, …) ou (3, …)), un numéro de proposition (entier) ou un paragraphe.
Dans un paragraphe, {a.b} reprend la phrase b du a-ième paragraphe de l'ancienne partie II, {a.b-c} les phrases b à c, {a} tout."""
import re

PLANS = {
'insp-cb1-2027': ('Optimiser la redistribution sans alourdir les prélèvements', [
 (2, 'Recentrer les avantages fiscaux et rendre l’impôt lisible'), '{3.1}',
 (3, 'Un quotient conjugal plafonné, des niches coûteuses réexaminées'),
 '{3.2} {8.1}', 1,
 '{3.3} {8.3} Avec le plafonnement du quotient conjugal, le total, proche de 5 milliards, financerait en priorité le recours aux droits, puisque la moitié des foyers éligibles à la prime d’activité ne la perçoivent pas, établit Gayet (2026). Les retraités s’opposeront à la réduction de leur abattement, d’où une entrée en vigueur étalée sur 3 ans.', 2,
 (3, 'Un avis d’impôt qui montre ce que chacun paie et reçoit'),
 '{4.1-2} La TVA, proportionnelle à la consommation, y figurerait aussi : elle a rapporté 211 milliards d’euros en 2025, selon la Direction générale des Finances publiques (2026), plus du double de l’impôt sur le revenu. {4.3}', 3,
 (2, 'Soumettre à la progressivité les revenus qui y échappent'), '{5.1}',
 (3, 'Les bénéfices conservés dans les holdings, maillon manquant de l’impôt progressif'), '{5.2-4}',
 '{8.2} La mesure proposée doit elle-même respecter la Constitution : l’article 13 de la Déclaration de 1789, publié par le Conseil constitutionnel (1789), impose de tenir compte des facultés contributives, et la quote-part des bénéfices de holdings devra viser un revenu dont le foyer dispose réellement.', 4,
 (3, 'Une lutte contre l’évitement jugée sur les sommes encaissées'), '{6} Le Conseil des prélèvements obligatoires évaluerait l’ensemble un an après son entrée en vigueur.', 5, 6]),

'insp-cb2-2027': ('Donner aux circuits courts la logistique, les débouchés et les terres qui leur manquent', [
 (2, 'Mutualiser la logistique et ouvrir les cantines aux producteurs locaux'), '{3.1}',
 (3, 'Une plateforme partagée, construite après engagement d’achat'),
 '{3.2} {3.4} Ces crédits n’y suffiront pas : ils représentent environ 65 000 euros par projet, soit de quoi payer une étude et un poste d’animation, non une légumerie. {8.6} Une capacité réservée à 60 % avant les travaux écarterait le risque de sous-utilisation.', 1,
 '{3.3} Une subvention à chaque livraison est en revanche écartée, car elle soutiendrait des tournées mal organisées sans les réformer.', 2,
 (3, 'Des marchés de restauration collective à la taille des producteurs'),
 '{4}', 'Une préférence locale inscrite dans les marchés serait annulée : le Conseil d’État (2018) n’admet un critère de proximité que s’il est objectivement nécessaire à l’exécution du marché et sans effet discriminatoire. Les gestionnaires de cantines craignent les ruptures et la hausse du coût des repas : les premières se préviennent par des lots attribués à deux producteurs au moins, la seconde se compense par la réduction du gaspillage et par des menus de saison.', 3,
 (2, 'Garantir l’offre dans la durée et vérifier ses effets'), '{5.1}',
 (3, 'Des terres protégées aux portes des villes'), '{5.2-3}', 4,
 (3, 'Des soutiens attribués selon les résultats mesurés'), '{6} {9.8}', 5]),

'insp-cb3-2027': ('Dépenser mieux pour l’apprentissage et former ceux qui y accèdent le moins', [
 (2, 'Réserver l’effort aux jeunes peu qualifiés et aux formations qui insèrent'), '{3.1}',
 (3, 'Des aides modulées plutôt que supprimées'), '{3.2-4}',
 '{8.1} {8.2} {8.3} {8.5} {8.6} Une dégressivité continue éviterait un effet de seuil autour de 250 salariés.', 1,
 (3, 'Des centres de formation jugés sur leurs résultats'), '{4} Ces résultats doivent être corrigés du niveau initial des apprentis, faute de quoi les centres écarteraient les plus fragiles. Le suivi de la réforme tiendrait en trois indicateurs : la part des contrats préparant un diplôme de niveau baccalauréat ou inférieur, le taux de rupture et l’emploi à 12 mois.', 2,
 (2, 'Former les salariés des petites entreprises et ouvrir les apprentis à l’Europe'), '{5.1}',
 (3, 'Un service de formation partagé entre petites entreprises'), '{5.2-3} La moitié des 200 millions d’euros économisés sur les aides financerait ce service et la mobilité des apprentis, l’autre reviendrait au budget, à condition que ces économies ne servent pas d’abord à combler le déficit de France compétences.', 3,
 (3, 'Une mobilité européenne financée d’avance'), '{6}', 4]),

'insp-cb4-2027': ('Une stratégie d’ajustement crédible, centrée sur la dépense et favorable à la croissance', [
 (2, 'Tenir un rythme soutenable, protégé des échéances électorales'), '{3.1}',
 (3, 'Un effort de 112 milliards d’euros étalé sur sept ans'),
 '{3.2} Réparti sur sept ans, cet effort demande environ 16 milliards par an, un peu plus de 0,5 point de PIB. {8.2} Concentrer l’ajustement sur trois ans ferait plus que doubler cette perte annuelle d’activité : l’option est écartée.',
 '{3.3} {4}', 2,
 (3, 'Des écarts constatés par une institution indépendante et corrigés d’office'),
 'La trajectoire doit être inscrite dans une loi de programmation dont les plafonds de dépenses soient contraignants, et dont les écarts déclenchent automatiquement des mesures correctrices. {9.1-5} {9.7}', 1,
 (2, 'Économiser là où l’activité en souffre le moins et protéger l’investissement'), '{5.1}',
 (3, 'Des dépenses à faible multiplicateur, un effort réparti entre administrations'), '{5.2-3}',
 'Une hausse d’impôts exclusive est écartée, car elle prolongerait le choix de 2025, que la Cour des comptes juge fragile. {8.5} {9.6}', 3, 4,
 (3, 'Des investissements sanctuarisés parce que leur rentabilité est établie'), '{6}', 5]),

'insp-cb5-2027': ('Faire de l’emploi le cœur de la politique d’intégration', [
 (2, 'Lever dès l’arrivée les obstacles de la langue et du diplôme'), '{3.1}',
 (3, 'Des cours de français tournés vers le métier visé'), '{3.2-5}',
 'Conditionner davantage les titres au niveau de langue sans augmenter l’offre de cours reviendrait à sanctionner les files d’attente : l’option est écartée. {8.5} {8.3} {8.6}', 1,
 (3, 'Des compétences acquises à l’étranger validées rapidement'), '{4}', 2,
 (2, 'Ouvrir les recrutements et suivre les parcours'), '{5.1}',
 (3, 'Les métiers en tension et l’activité des femmes, deux réserves d’emploi'), '{5.2}', 3,
 '{5.3} La saturation des crèches se contourne par des places réservées dans les centres de formation, et l’accompagnement renforcé serait limité aux personnes sans emploi depuis 6 mois, afin d’éviter les effets d’aubaine.', 4,
 (3, 'Des discriminations mesurées, un pilotage unique'), '{6}', '{9.1} {9.3} {9.7} {9.9}', 5]),

'insp-cb6-2027': ('Faire du cadre européen un instrument de protection et de souveraineté', [
 (2, 'Appliquer partout le même règlement et protéger les épargnants'), '{3.1}',
 (3, 'Une supervision européenne réservée aux plus grands acteurs'), '{3.2-4}',
 'Interdire les crypto-actifs aux particuliers déplacerait les échanges vers des plateformes hors d’atteinte ; s’en tenir à la seule supervision nationale laisserait 27 autorités rivaliser pour attirer les mêmes entreprises. {8.2-4} {9.1}', 1,
 (3, 'Des contrôles effectifs sur la publicité et les plateformes non agréées'), '{4} Les échanges peuvent aussi fuir vers des services décentralisés, que le règlement ne couvre pas, d’où l’intérêt de surveiller les points d’entrée en monnaie officielle.', 2,
 (2, 'Préserver la souveraineté monétaire et la base fiscale'), '{5.1}',
 (3, 'L’euro numérique et des jetons en euros face au dollar'), '{5.2-5}',
 'Une nouvelle crise de liquidité reste possible : l’ACPR et la Banque de France doivent simuler chaque année un retrait massif de 10 % des encours et vérifier que les réserves suffisent. La lenteur de l’euro numérique laisserait en outre le terrain à ses concurrents pendant plusieurs années.', 3,
 (3, 'Des données fiscales exploitées, des entreprises accompagnées vers l’agrément'), '{6.1} Cette exploitation demande des moyens : une équipe de 30 agents à la direction générale des finances publiques, soit 2,4 millions d’euros par an à 80 000 euros par agent, serait vite couverte par les plus-values non déclarées. {6.2}', 4]),

'insp-cb2-2026': ('Investir tôt, former les professeurs et mieux orienter pour relancer la productivité', [
 (2, 'Relever le niveau là où le rendement est le plus fort'), '{3.1}',
 (3, 'Agir tôt en éducation prioritaire, évaluer avant d’étendre'), '{3.2-5}', 1,
 'La généralisation immédiate des groupes au collège est écartée, car elle engagerait de nombreux postes sans preuve d’efficacité. Un protocole d’évaluation serait arrêté en trois mois, l’expérimentation conduite dans cinq académies à la rentrée et le rapport rendu deux ans plus tard. L’impatience est ici le plus grand danger : Martin et al. (2022) montrent que le niveau baisse depuis plus de trente ans, et un élève qui entre en CP n’arrivera sur le marché du travail que dans une quinzaine d’années.', 2,
 (3, 'Des professeurs mieux formés, à crédits redéployés'), '{4}',
 'Une hausse générale des crédits, déjà égaux à 6,8 % du PIB, ne garantit rien si les pratiques ne changent pas. {8.3-4} À titre d’illustration, former 100 000 professeurs pendant cinq jours, à 250 euros par jour, coûte 125 millions d’euros. Le manque de professeurs de mathématiques limite cette formation, d’où un recours à des formateurs itinérants.', 3,
 (2, 'Guider les élèves et les places vers les formations qui insèrent'), '{5.1}',
 (3, 'Des choix d’orientation éclairés par l’emploi et les salaires'), '{5.2-4} L’affichage des salaires peut détourner d’études utiles mais peu payées, ce qu’atténue la publication du taux d’emploi.', 4,
 (3, 'Des places financées selon la demande et les débouchés'), '{6} Ouvrir 10 000 places scientifiques demanderait ainsi 87 millions d’euros par an.', 5]),

'insp-cb3-2026': ('Préparer le prochain choc et faire de la reprise une amélioration durable des emplois', [
 (2, 'Fixer avant la crise des aides temporaires et ciblées'), '{3.1}',
 (3, 'Une activité partielle dégressive, assortie de formation'), '{3.2-3} Rendre permanente l’activité partielle de crise est écarté, car elle subventionnerait des secteurs en déclin. La dégressivité prépare en revanche l’avenir : si elle avait épargné 10 % des dépenses de 2020, le gain aurait été de 2,5 milliards d’euros.', 1,
 (3, 'Des aides proportionnées aux pertes, reprises en cas d’excès'), '{4}', 2,
 (2, 'Rendre les emplois plus attractifs pour recruter et retenir'), '{5.1}',
 (3, 'Un coût des arrêts courts partagé, une prévention récompensée'), '{5.2-4}',
 'Porter le délai de carence à sept jours est écarté, parce que l’effort pèserait sur les salariés sans accord de branche. La fin de l’indemnisation publique des arrêts de moins de huit jours est préférée : un tiers des 470 millions économisés, soit environ 155 millions, financerait la prévention dans les petites entreprises. {9.1} Des salariés malades peuvent toutefois continuer de travailler, ce que des enquêtes régulières doivent détecter.', 3,
 (3, 'Des reconversions financées, des salaires minimaux relevés dans les métiers en tension'), '{6}', 4,
 'Une conférence de branches peut rester sans effet, d’où une clause de rendez-vous à un an, assortie d’une réduction des allégements de cotisations pour les branches dont les minima demeurent sous le SMIC. Le nombre des emplois vacants servirait de premier indicateur.', 5]),

'insp-cb4-2026': ('Payer les services environnementaux et installer une nouvelle génération d’agriculteurs', [
 (2, 'Rémunérer la transition et partager le risque climatique'), '{3.1}',
 (3, 'Des aides versées pour des pratiques, non pour des hectares'), '{3.2-4}',
 'Compenser la baisse européenne sur le budget national est écarté : passer de 65 à 50,9 milliards d’euros en sept ans, comme le calcule le Sénat, commission des affaires européennes (2026), retire environ 2 milliards par an. {8.3} L’effort serait donc déplacé par étapes : transférer chaque année 2 points de l’aide à l’hectare vers les services environnementaux réorienterait 10 % des crédits en cinq ans, sans rupture pour les exploitations. {8.5} {9.1}', 1,
 (3, 'Une assurance étendue aux filières les moins couvertes'), '{4} {8.6}', 2,
 (2, 'Mieux répartir la valeur et préparer la relève'), '{5.1}',
 (3, 'Des prix qui couvrent les coûts, des cantines comme débouché stable'), '{5.2-5}', 3, 4,
 (3, 'Des terres accessibles à ceux qui s’installent'), '{6}',
 'L’intervention des sociétés d’aménagement foncier limiterait l’agrandissement des fermes voisines lors des départs, et une aide dégressive sur trois ans compenserait la perte de revenu pendant la transition. Le nombre d’exploitants, que la loi publiée par Légifrance (2025) veut maintenir à 500 000 en 2035, mesurera le résultat.', 5]),

'insp-cb2-2025': ('Accompagner une transition efficace, juste et favorable à l’industrie européenne', [
 (2, 'Rendre la voiture électrique accessible aux ménages modestes'), '{3.1}',
 (3, 'Des aides recentrées sur les véhicules légers et les revenus modestes'), '{3.2-4}', 1,
 'Prolonger le bonus pour tous est écarté, car il profiterait à des acheteurs qui auraient de toute façon choisi l’électrique. Un calcul simple donne l’ordre de grandeur de la location sociale : 50 000 véhicules aidés de 7 000 euros chacun représentent 350 millions d’euros par an, portés par les certificats d’économies d’énergie. {8.5} {8.7}', 2,
 (3, 'Des bornes dans les territoires délaissés, un marché de l’occasion fiable'), '{4} {8.6} Un réseau électrique local saturé peut retarder ces bornes, ce qui impose d’associer son gestionnaire dès l’appel à projets.', 3,
 (2, 'Consolider une filière européenne, de la batterie au véhicule'), '{5.1}',
 (3, 'Un recyclage organisé pour réduire la dépendance aux matériaux critiques'), '{5.2-4}', 4,
 (3, 'Une échéance de 2035 maintenue, des sous-traitants accompagnés'), '{6}',
 'Repousser l’échéance ferait perdre aux constructeurs le bénéfice des usines déjà financées : l’option est écartée. Le critère d’empreinte de fabrication évite, de son côté, de financer des modèles importés. Un tableau semestriel suivrait la part des trois premiers déciles parmi les bénéficiaires, celle des véhicules assemblés en Europe et le nombre de bornes rurales.', 5]),

'insp-cb3-2025': ('Passer des aides d’urgence à un soutien qui rend les PME moins vulnérables', [
 (2, 'Réduire l’exposition à l’énergie et libérer la trésorerie'), '{3.1}',
 (3, 'Financer les économies d’énergie plutôt que les factures'), '{3.2-4}',
 'Rétablir un bouclier sur les prix de l’énergie est écarté, car il soutiendrait aussi les entreprises capables de répercuter leurs coûts. {8.5}', 1, 2,
 (3, 'Faire payer les grands clients à temps et prévenir les défaillances'), '{4.1-2} Le respect des délais de paiement est un levier peu coûteux : les retards des grands clients reportent sur les PME la charge de financer leur besoin en fonds de roulement, au moment où le crédit est le plus cher. Sans eux, les PME et les microentreprises auraient disposé de 13 milliards d’euros de trésorerie supplémentaire en 2024, selon l’Observatoire des délais de paiement (2026).',
 'Supprimer la moitié de ces retards rendrait aux petites et moyennes entreprises 6,5 milliards de trésorerie, davantage qu’aucune subvention envisageable. Les fournisseurs hésitent à dénoncer un grand client, d’où des contrôles déclenchés sans plainte. Avec 68 296 défaillances en un an recensées par la Banque de France (2025), l’étalement des prêts garantis doit être réservé aux entreprises dont l’exploitation reste bénéficiaire. Un interlocuteur unique par département, placé auprès du préfet, réunirait la Banque de France, l’URSSAF, les finances publiques et la chambre de commerce.', 3,
 (2, 'Aider les PME à recruter, à exporter et à grandir'), '{5.1}',
 (3, 'Une formation et des compétences rares mises en commun'), '{5.2-4}', 4,
 (3, 'Un accompagnement vers l’export et des effets de seuil atténués'), '{6} Une baisse générale des impôts de production serait plus simple, mais elle est hors de portée dans l’état des finances publiques.', 5]),

'insp-cb4-2025': ('Préserver le pouvoir d’achat des ménages en relançant l’offre', [
 (2, 'Protéger les ménages exposés sans alimenter les prix'), '{3.1}',
 (3, 'Une aide sur les charges, des logements vacants remis en location'), '{3.2-4}', 1,
 '{7.2-3} Ces deux options sont donc écartées. {7.6-7}', 2,
 (3, 'Une accession sans achat du terrain, à règles de crédit inchangées'), '{4.1} {4.3} Les assouplir ferait monter les prix. {4.2}', 3,
 (2, 'Redonner aux communes et aux bailleurs sociaux un intérêt à construire'), '{5.1}',
 (3, 'Une dotation communale versée à l’ouverture du chantier'), '{5.2-3} {8.1} Verser 1 500 euros à une commune pour chacun des 40 000 logements supplémentaires coûterait 60 millions d’euros, une part infime des 43,1 milliards d’aides publiques. Des autorisations peuvent toutefois rester sans construction : seuls 290 000 logements environ sont mis en chantier pour 384 900 autorisés, d’après le SDES, Ministère de la Transition écologique (2026), d’où un versement à l’ouverture du chantier. Le zonage évite enfin de financer des logements là où la demande manque.', 4,
 (3, 'Un prélèvement allégé pour les bailleurs sociaux qui s’engagent à produire'), '{5.4} Deux indicateurs suffiront pour suivre l’ensemble : les mises en chantier par zone et le taux d’effort du premier quart des locataires.', 5]),

'insp-cb5-2025': ('Partager l’eau selon des règles connues et réduire ce qui se perd', [
 (2, 'Fixer les règles et le prix du partage'), '{3.1}',
 (3, 'Des volumes décidés par bassin, des retenues sous conditions'), '{3.2-5}', 1,
 '{7.3} La réparation des réseaux n’y suffira pas : l’essentiel devra venir de l’agriculture, de l’industrie et du refroidissement des centrales, ce qu’il faut dire clairement. {8.1-2} Publier les volumes prélevables avant l’enquête réduirait enfin le contentieux.', 2,
 (3, 'Un prix qui augmente avec la rareté'), '{4} Un barème par personne évite de pénaliser les familles nombreuses. {7.1-2}', 3,
 (2, 'Moderniser les réseaux et réutiliser l’eau'), 'Les économies d’eau les plus rapides passent par la réduction des fuites et la réutilisation des eaux usées.',
 (3, 'Un fonds réservé aux réseaux les plus fuyards'), 'Les fuites représentent près d’un cinquième de l’eau distribuée. {5.4} Les réduire d’un tiers, alors qu’elles atteignent 900 millions de mètres cubes selon l’Office international de l’eau (2024), en économiserait 300 millions, soit un dixième de l’effort attendu. Affecter aux réseaux 10 % des recettes des agences, soit 235 millions d’euros par an, ferait plus que doubler les 180 millions annoncés en 2023, sans créer de prélèvement. {8.6}', 4,
 (3, 'Des autorisations plus rapides pour réutiliser les eaux usées'), 'Le retard français dans la réutilisation des eaux usées traitées prive des territoires en tension d’une ressource disponible. {5.3} Un compte rendu publierait chaque année, bassin par bassin, les volumes prélevés et les fuites réparées.', 5]),

'insp-officiel-2026-concours-externe': ('Garder la règle de concurrence, en adapter l’application aux enjeux industriels', [
 (2, 'Employer pleinement le droit en vigueur'), '{3.1}',
 (3, 'L’innovation reconnue comme argument, à condition d’être prouvée'), '{3.2-3} Remplacer le critère de concurrence par un critère politique est écarté, car les opérations dépendraient alors du rapport de force entre grands États. L’innovation peut toutefois être invoquée sans preuve, d’où des engagements vérifiés au bout de trois ans et sanctionnés par des cessions d’actifs.', 1,
 (3, 'Des moyens pour contrôler les subventions et les rachats étrangers'), '{4}', '{8.5} Une enquête peut en outre provoquer des représailles, ce qui impose une motivation juridique précise.', 2,
 (2, 'Coordonner les aides et protéger les secteurs critiques'), '{5.1}',
 (3, 'Des aides européennes, transparentes et ouvertes aux petites entreprises'), '{5.2-4}',
 '{9.1-2} Une politique de champions nationaux peut cependant revenir sous un autre nom, alors que l’OCDE (2024) ne trouve pas d’arguments empiriques suffisants en sa faveur. {9.8}', 3, 4,
 (3, 'Un avis de résilience, distinct du contrôle de la concurrence'), '{6} {8.7}', 5, 6]),

'insp-officiel-2026-concours-interne': ('Orienter l’IA vers la complémentarité avec le travail et partager ses gains', [
 (2, 'Donner aux actifs les compétences qui complètent l’IA'), '{3.1}',
 (3, 'Une formation ciblée sur les métiers exposés et les petites entreprises'), '{3.2-4}',
 'Attendre des effets certains ferait manquer la période où la formation est la plus utile. {8.4-6} Des formations peuvent n’avoir aucun rapport avec le poste, d’où une liste validée par les branches. L’écart peut aussi se creuser entre grandes et petites entreprises, puisque 58 % des premières utilisaient déjà ces technologies en 2025 d’après l’INSEE (2026), d’où la priorité donnée aux PME.', 1, 2,
 (3, 'Des reconversions préparées avant la perte d’emploi'), '{4}', 3,
 (2, 'Répartir les gains et associer les salariés aux choix techniques'), '{5.1}',
 (3, 'Des marchés ouverts et une fiscalité qui ne pénalise plus le travail'), '{5.2-4} Une taxe sur les robots est écartée, car elle freinerait l’adoption dans des entreprises qui créent des emplois. Le risque de dépendre de quelques fournisseurs appelle, lui, des achats publics exigeant la portabilité des données.', 4,
 (3, 'Une négociation avant le déploiement, un suivi des effets'), '{6} {9.1-2} Un an après, un rapport comparerait, par âge, l’emploi des métiers exposés et celui des autres.', 5]),

'insp-officiel-2026-troisième-concours': ('Amplifier, diversifier et mieux orienter le financement privé de l’ESS', [
 (2, 'Diriger davantage d’épargne vers les fonds propres'), '{3.1}',
 (3, 'Des supports solidaires proposés à chaque épargnant'), '{3.2-3} Porter cette part à 0,7 % ferait passer l’encours de 34 à environ 46 milliards d’euros, sans dépense publique. Une obligation d’investir imposée aux assureurs est écartée, car elle ferait supporter le risque aux épargnants sans leur accord. Les banques et les assureurs accepteront une présentation obligatoire si elle tient en une page. L’affichage solidaire peut toutefois rester sans contenu, d’où un contrôle annuel des supports.', 1,
 (3, 'Une garantie publique des quasi-fonds propres, financée par un avantage fiscal recentré'), '{4}',
 'Une nouvelle hausse de l’avantage fiscal est écartée, car elle creuserait le déficit et irait encore aux mêmes structures. {8.5} Le recentrage de l’avantage fiscal suffirait à la financer. Une part réservée aux entités de moins de 50 salariés éviterait que les fonds se concentrent sur les grandes structures.', 2, 3,
 (2, 'Réduire l’incertitude qui éloigne prêteurs et donateurs'), '{5.1}',
 (3, 'Une cotation élargie et des indicateurs d’impact communs'), '{5.2-4}', 4,
 (3, 'Un abondement visible à la place d’une réduction d’impôt mal perçue'), '{6} L’abondement peut remplacer des dons au lieu d’en susciter, d’où la présence d’un groupe témoin dans l’expérimentation.', 5]),
}


def phrases(t):
    return re.split(r'(?<=[.!?»])\s+(?=[A-ZÀ-Ý«])', t)


def _prop(x):
    return isinstance(x, dict) and 'prop' in x


def _refaire(p, titre, plan):
    i = [n for n, x in enumerate(p) if isinstance(x, tuple) and x[0] == 1][1]
    b = p[i + 1:]
    T = [x for x in b if isinstance(x, str) and x != 'CALENDRIER']
    P = [x for x in b if _prop(x)]
    reste = [x for x in b if isinstance(x, dict) and not _prop(x)]
    if sorted(x for x in plan if isinstance(x, int)) != list(range(1, len(P) + 1)):
        raise ValueError('propositions oubliées ou répétées')

    def texte(m):
        a, d, f = int(m.group(1)), m.group(2), m.group(3)
        s = phrases(T[a - 1])
        if d is None:
            return ' '.join(s)
        d, f = int(d), int(f or d)
        if f > len(s):
            raise ValueError(f'phrase {a}.{f} absente')
        return ' '.join(s[d - 1:f])
    r = [P[x - 1] if isinstance(x, int) else x if isinstance(x, tuple) else re.sub(r'\{(\d+)(?:\.(\d+)(?:-(\d+))?)?\}', texte, x) for x in plan]
    return p[:i] + [(1, titre), T[0]] + r + [T[-1]] + reste


def appliquer(REPRISE):
    for k, (titre, plan) in PLANS.items():
        c = k + '#1'
        try:
            REPRISE[c] = dict(REPRISE[c], p=_refaire(list(REPRISE[c]['p']), titre, plan))
        except (ValueError, IndexError) as e:
            raise ValueError(f'partie II de {k} : {e}') from None
    n = 0
    for c, r in REPRISE.items():
        q = [x for x in r['p'] if x != 'CALENDRIER' and not (isinstance(x, dict) and 'langage' in x)]
        if len(q) != len(r['p']):
            REPRISE[c] = dict(r, p=q)
            n += 1
    print(f'PARTIE II : {len(PLANS)} notes INSP réorganisées ; récapitulatifs retirés de {n} notes')

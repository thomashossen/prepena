# -*- coding: utf-8 -*-
"""Plan des corrigés (demande de l'auteur du 23 décembre 2026, 1 h 02) : deux parties, deux sous-parties, au besoin deux
sous-sous-parties, un à deux paragraphes par titre final ; jamais de C. Une phrase d'annonce sépare toujours deux titres
(annales_plan_chapeaux.py).

FUSIONS  notes INSP : les propositions, réparties jusqu'ici entre II.A et II.B, forment une seule sous-partie II.A à deux
         sous-sous-parties ; « Décider, financer et sécuriser la mise en œuvre » devient II.B.
DETAILS  dissertations de quatre et cinq heures : les sous-parties de trois ou quatre paragraphes reçoivent deux
         sous-sous-titres. Chaque entrée donne, pour I.A, I.B, II.A et II.B, (titre 1, nombre de paragraphes, titre 2).
MOITIES  secondes questions de la DGCCRF : chaque partie d'un seul bloc est partagée en A et B.
Appliqué à la fin d'annales_niveaux.appliquer(), quand les textes ont leur forme définitive."""

from annales_plan_chapeaux import CHAPEAUX

FUSIONS = {
    'insp-cb1-2027#1': ('Mieux cibler l’impôt et lui rendre sa progressivité',
                        'Les mesures corrigent d’abord les avantages fiscaux mal ciblés, puis l’imposition des plus hauts revenus.'),
    'insp-cb2-2027#1': ('Organiser l’offre locale, de la terre à l’assiette',
                        'Les propositions agissent sur la logistique et les débouchés, puis sur le foncier et le suivi des résultats.'),
    'insp-cb3-2027#1': ('Concentrer les moyens sur la qualité et élargir l’accès à la formation',
                        'Les mesures traitent d’abord l’apprentissage lui-même, puis la formation continue et la mobilité.'),
    'insp-cb4-2027#1': ('Programmer un ajustement crédible et bien composé',
                        'La stratégie fixe d’abord un rythme que l’État puisse tenir, puis le choix des économies et des dépenses à protéger.'),
    'insp-cb5-2027#1': ('Lever les obstacles à l’emploi et ouvrir les recrutements',
                        'Les mesures suivent le parcours de l’arrivant : la langue et les diplômes, puis l’accès à l’emploi.'),
    'insp-cb6-2027#1': ('Protéger les épargnants et préserver la souveraineté monétaire',
                        'Les propositions portent sur l’application du règlement, puis sur les risques qu’il ne couvre pas entièrement.'),
    'insp-cb2-2026#1': ('Mieux former et mieux orienter',
                        'Les leviers agissent sur les apprentissages fondamentaux, puis sur le choix des filières et le nombre de places.'),
    'insp-cb3-2026#1': ('Préparer la prochaine crise et améliorer les emplois',
                        'Les mesures portent d’abord sur les aides d’urgence, puis sur les conditions de travail et les recrutements.'),
    'insp-cb4-2026#1': ('Rémunérer la transition et garantir les revenus',
                        'Les propositions portent sur l’usage des aides et la gestion des risques, puis sur les revenus et l’installation.'),
    'insp-cb2-2025#1': ('Rendre la voiture électrique accessible et consolider la filière',
                        'Les recommandations s’adressent aux ménages, puis aux constructeurs et à leurs fournisseurs.'),
    'insp-cb3-2025#1': ('Soulager la trésorerie et préparer l’avenir',
                        'Les mesures répondent d’abord à l’urgence, puis aux faiblesses durables des petites et moyennes entreprises.'),
    'insp-cb4-2025#1': ('Protéger les ménages et relancer la construction',
                        'Les actions soulagent d’abord les ménages les plus exposés, puis rendent à l’offre les moyens qui lui manquent.'),
    'insp-cb5-2025#1': ('Partager la ressource et moderniser les réseaux',
                        'Les pistes portent sur les règles et le prix de l’eau, puis sur les infrastructures et la gouvernance.'),
    'insp-officiel-2026-concours-externe#1': ('Utiliser les instruments existants et proposer des évolutions ciblées',
                        'Les propositions exploitent d’abord le droit en vigueur, puis précisent les changements que la France peut défendre.'),
    'insp-officiel-2026-concours-interne#1': ('Former les actifs et partager les gains de l’intelligence artificielle',
                        'Les leviers concernent d’abord les compétences, puis les règles qui protègent la concurrence et les salariés.'),
    'insp-officiel-2026-troisième-concours#1': ('Mobiliser l’épargne et mieux informer les financeurs',
                        'Les propositions agissent sur les fonds disponibles, puis sur l’information et les procédures.'),
}

DETAILS = {
    # -------------------------------------------------------------------- INET externe, concours blancs
    'inet-ext|prelevements obligatoires et redistribution': [
        ('Une contribution croissante avec le revenu', 1, 'Des justifications théoriques et un choix familial discuté'),
        ('Des prestations aux cotisations, deux logiques de redistribution', 2, 'La part de chaque instrument'),
        ('Une structure dominée par des prélèvements peu progressifs', 2, 'Des dépenses fiscales et une fiscalité du capital contestées'),
        ('Une charge qui se déplace, des bases qui s’échappent', 2, 'Des recettes perdues et des droits non demandés')],
    'inet-ext|la transition energetique peut elle devenir le moteur dun nouveau cycle de croissance': [
        ('Un capital productif à reconstruire', 1, 'Des capitaux publics et privés déjà engagés'),
        ('Des techniques devenues compétitives', 2, 'Une réglementation qui peut susciter l’innovation'),
        ('Un même service, sans gain de productivité assuré', 2, 'Des emplois localisés ailleurs, un capital ancien qui résiste'),
        ('Des politiques à coordonner, un coût de l’inaction à compter', 2, 'Le rôle des collectivités territoriales')],
    'inet-ext|la regulation prudentielle et la stabilite financiere mondiale enjeux instruments et limites': [
        ('Des banques fragiles par nature', 1, 'Des cycles financiers longs, des paniques plus rapides'),
        ('Des exigences de fonds propres et des tests de résistance', 2, 'Des progrès mesurés, un niveau encore discuté'),
        ('Un transfert vers la finance non bancaire', 2, 'Des superviseurs parfois défaillants'),
        ('Des règles communes, inégalement appliquées', 2, 'Un calendrier qui diverge entre l’Europe et les États-Unis')],
    'inet-ext|les defis economiques poses par lessor des crypto actifs': [
        ('Des actifs volatils, un marché encore modeste', 2, 'Des épargnants exposés aux escroqueries'),
        ('Des jetons qui échouent aux tests de la monnaie', 1, 'Un risque de dépendance, éclairé par l’histoire monétaire'),
        ('Un cadre européen protecteur, mais coûteux', 2, 'Une coopération internationale incomplète'),
        ('Deux coûts que les marchés ignorent', 1, 'Des flux illicites et une empreinte à réduire')],
    'inet-ext|le financement par repartition des retraites en france frein ou gage de stabilite economique': [
        ('Des pensions indépendantes des marchés', 2, 'Des ressources diversifiées'),
        ('Des revenus maintenus pendant les récessions', 2, 'Un effet sur la demande à ne pas surestimer'),
        ('Un rapport démographique qui se dégrade', 2, 'Un poids croissant dans les finances publiques'),
        ('Des règles d’ajustement connues à l’avance', 2, 'L’emploi des seniors, marge la plus large')],
    'inet-ext|quels sont les determinants socio economiques de la criminalite etude comparee entre leurope et les etats unis': [
        ('Le calcul du gain et de la sanction', 1, 'Ce que montrent les données'),
        ('Un lien entre inégalités et criminalité, confirmé en partie', 2, 'Une concentration dans les quartiers pauvres'),
        ('Des armes à feu bien plus répandues', 1, 'Des marchés de la drogue plus meurtriers'),
        ('Des choix opposés, au rendement inégal', 2, 'Les limites de la prison, le rôle des collectivités')],
    # -------------------------------------------------------------------- INET externe, sujets officiels
    'inet-ext-officiel-2020#1': [
        ('Des rendements décroissants dans une économie de services', 2, 'Moins d’innovations majeures, moins de demande'),
        ('L’innovation, difficile à prévoir', 2, 'Une croissance mal mesurée, des idées inépuisables'),
        ('Une limite que l’efficacité technique ne lève pas', 2, 'Un prix du carbone plutôt qu’une décroissance'),
        ('Un poids décisif, des territoires inégaux', 2, 'Quatre mesures locales et leur coût')],
    'inet-ext-officiel-2021#1': [
        ('Des taux longtemps inférieurs à la croissance', 2, 'Des seuils discrédités, une dette parfois utile'),
        ('Des intérêts et des engagements qui s’alourdissent', 2, 'Une trajectoire mise à l’épreuve par les règles européennes'),
        ('Commencer tôt, sans étouffer l’activité', 2, 'Choisir les dépenses et réexaminer les niches fiscales'),
        ('Une dette encadrée, des situations fragiles', 2, 'Des emprunts à surveiller, quatre règles à suivre')],
    'inet-ext-officiel-2022#1': [
        ('Une raison écologique', 2, 'Une raison sociale'),
        ('Un climat mal protégé, des pays pauvres pénalisés', 2, 'Un coût social et des emplois perdus'),
        ('Un prix du carbone, à condition qu’il soit compris', 2, 'Des activités à trier, des indicateurs à changer'),
        ('Le sol et les transports, premiers leviers', 2, 'Quatre orientations et leur coût politique')],
    'inet-ext-officiel-2023#1': [
        ('Un panier de dépenses très exposé à l’énergie', 2, 'Les salaires et les intérêts, relais plus lents'),
        ('Trois régimes d’indexation, des écarts durables', 2, 'Pas d’appauvrissement général, mais des montants trompeurs'),
        ('L’investissement et l’impôt, amortisseurs silencieux', 2, 'Des tarifs figés, un risque reporté sur les entreprises'),
        ('Réduire l’exposition et répartir le risque', 2, 'Stabiliser les règles entre l’État et les collectivités')],
    'inet-ext-officiel-2024#1': [
        ('Des à-coups venus de l’énergie et du commerce mondial', 2, 'Un solde qui se prête aux contresens'),
        ('Une industrie réduite, une compétitivité insuffisante', 2, 'Des exportateurs trop peu nombreux et trop petits'),
        ('Les leviers de l’État', 2, 'Les leviers de l’Union'),
        ('Quatre actions au service des bassins industriels', 2, 'Un financement à cibler, des limites à reconnaître')],
    'inet-ext-officiel-2025#1': [
        ('Une activité sans gain de productivité, aux coûts fixes élevés', 2, 'Une pente que les élus ont contenue'),
        ('Des emplois et de l’attractivité', 2, 'Un lien social et une valeur d’existence'),
        ('Des conditions rarement réunies, un faible retour fiscal', 2, 'Un public que la gratuité n’élargit guère'),
        ('Partager la charge et dimensionner juste', 2, 'Cinq décisions, une évaluation annuelle')],
    # -------------------------------------------------------------------- directeur d'hôpital et D3S
    'dh|prelevements obligatoires et redistribution': [
        ('Une contribution croissante avec le revenu', 1, 'Des justifications théoriques, et leurs limites'),
        ('Des prestations aux cotisations, deux logiques de redistribution', 2, 'La part de chaque instrument'),
        ('Une structure dominée par des prélèvements peu progressifs', 2, 'Des dépenses fiscales qui profitent aux ménages aisés'),
        ('Une charge réelle souvent déplacée', 1, 'Des bases imposables mobiles, des recettes perdues')],
    'dh|la transition energetique peut elle devenir le moteur dun nouveau cycle de croissance': [
        ('Un capital productif à reconstruire', 1, 'Des capitaux publics et privés déjà engagés'),
        ('Des effets d’apprentissage et d’échelle', 1, 'Des énergies renouvelables devenues compétitives'),
        ('Un même service, sans gain de productivité assuré', 2, 'Des emplois et des retombées localisés ailleurs'),
        ('Donner un prix au carbone et financer la transition', 1, 'Compter le coût de l’inaction')],
    'dh|la regulation prudentielle et la stabilite financiere mondiale enjeux instruments et limites': [
        ('Des banques fragiles par nature', 1, 'Des cycles financiers amples et longs'),
        ('Des exigences de fonds propres et des tests de résistance', 2, 'Des progrès mesurables'),
        ('Des activités transférées hors des banques', 1, 'Un déplacement d’ampleur mondiale'),
        ('Des règles communes, inégalement appliquées', 1, 'Les leçons du rapport Larosière')],
    'dh|les defis economiques poses par lessor des crypto actifs': [
        ('Des actifs volatils et des plateformes opaques', 1, 'Un marché modeste, mais relié à la finance traditionnelle'),
        ('Des jetons qui échouent aux tests de la monnaie', 1, 'Un risque de dépendance envers le dollar'),
        ('Un cadre européen protecteur, mais coûteux', 2, 'Une coopération internationale incomplète'),
        ('Deux coûts que les marchés ignorent', 1, 'Des flux illicites difficiles à arrêter')],
    'dh|le financement par repartition des retraites en france frein ou gage de stabilite economique': [
        ('Des pensions indépendantes des marchés', 1, 'La leçon de la crise de 2008'),
        ('Des revenus maintenus pendant les récessions', 1, 'La démonstration de 2020'),
        ('Un équilibre qui dépend du nombre de cotisants', 1, 'Des projections préoccupantes'),
        ('Des règles d’ajustement connues à l’avance', 2, 'L’emploi des seniors, marge la plus large')],
    'dh-officiel-2025-externe#1': [
        ('Des coûts plus faibles, des consommateurs gagnants', 2, 'Une confiance à construire'),
        ('Des effets de réseau renforcés par les coûts de changement', 2, 'Des données qui creusent l’écart sans le rendre définitif'),
        ('Des repères et des seuils inadaptés', 2, 'Des sanctions peu dissuasives'),
        ('Des obligations préalables, limitées à quelques acteurs', 2, 'Des principes applicables à l’hôpital')],
    'dh-officiel-2026-externe#1': [
        ('Des biens et des composants plus chers', 2, 'Une perte inégalement répartie'),
        ('Des points de PIB perdus, confirmés par l’histoire', 2, 'Des chocs concentrés et une incertitude coûteuse'),
        ('Des emplois perdus, des approvisionnements fragiles', 2, 'Un coût environnemental ignoré'),
        ('Corriger chaque défaillance à sa source', 2, 'Des aides sous conditions, une coopération à relancer')],
    'd3s-officiel-2026-externe#1': [
        ('Un financement de long terme et une réserve de précaution', 2, 'Un patrimoine dont l’emploi compte plus que le montant'),
        ('Une hausse subie, qui freine la demande', 2, 'L’inquiétude suscitée par les finances publiques'),
        ('Faire connaître un livret qui protège de l’inflation', 2, 'Préparer la retraite et la perte d’autonomie'),
        ('Financer l’investissement européen', 2, 'Mieux employer l’épargne réglementée et celle des retraités')],
    'd3s-officiel-2025-externe#1': [
        ('Une relance aux effets limités', 2, 'Un lien entre croissance et emploi qui s’est déformé'),
        ('Un chômage structurel incertain, qui s’entretient lui-même', 2, 'Une rotation des contrats qui cloisonne le marché'),
        ('L’activité partielle et une indemnisation liée à la conjoncture', 2, 'L’exemple danois, indemniser et accompagner'),
        ('Des réformes utiles, à évaluer', 2, 'Les jeunes, les seniors et les métiers du soin')],
    # -------------------------------------------------------------------- administrateur des affaires maritimes
    'aam|quelle politique de concurrence pour leurope communautaire de demain': [
        ('Une théorie solide, des sanctions à rendre dissuasives', 2, 'Des résultats tangibles'),
        ('Le numérique, angle mort des outils classiques', 2, 'La rivalité industrielle et la course aux aides'),
        ('Juger les fusions sur la durée, agir à temps', 2, 'Évaluer la politique sur ses résultats'),
        ('Achever le marché unique et cibler les aides', 2, 'Définir strictement la souveraineté')],
    'aam|contraintes et enjeux economiques de la mer et des oceans': [
        ('Des marchandises et des données', 2, 'Des ports que la géographie ne suffit pas à faire vivre'),
        ('L’éolien en mer et les grands fonds', 2, 'Un espace immense, une flotte à soutenir'),
        ('Des routes vulnérables, un secteur concentré', 2, 'Des ressources dégradées, des usages concurrents'),
        ('Des règles qui supposent un contrôle', 2, 'La haute mer, sans propriétaire ni gendarme')],
    'aam|le role de letat dans la defense de lenvironnement et la gestion des ressources naturelles': [
        ('L’externalité et le libre accès', 2, 'La biodiversité, qui cumule les défaillances'),
        ('La norme, la taxe et le quota', 2, 'L’investissement public et la subvention'),
        ('Un manque d’information et de prévoyance', 2, 'La négociation et les droits d’usage'),
        ('Un État garant, des collectivités qui agissent', 2, 'Des accords internationaux à faire respecter')],
    'aam|lefficacite de la concurrence dans la regulation des marches': [
        ('Des prix qui coordonnent les décisions', 2, 'Des rentes que l’entrée fait disparaître'),
        ('Moins de gaspillages, une sélection des entreprises', 2, 'Une innovation stimulée'),
        ('L’ignorance des clients et le pouvoir des acheteurs', 2, 'Les rendements croissants et les rachats'),
        ('Protéger la concurrence par la sanction', 2, 'La construire et aider les clients à s’en servir')],
    'aam|lexces dendettement': [
        ('Un transfert utile, jusqu’à un certain seuil', 2, 'Une dynamique commandée par les taux et la croissance'),
        ('Des cycles nourris par la prospérité', 2, 'La dérive lente de la dette française'),
        ('Des crises plus profondes, des ménages fragilisés', 2, 'Une perte de liberté pour les États'),
        ('Des règles qui agissent avant la crise', 2, 'Quatre voies de désendettement')],
    'aam|faut il reglementer les monopoles': [
        ('Des prix trop élevés, une rente transférée', 2, 'Une position défendue contre l’innovation'),
        ('Des réseaux que l’on ne peut dupliquer', 2, 'Des tarifs qui incitent à l’efficacité'),
        ('L’innovation, récompensée pour un temps', 2, 'La règle, source possible de rentes'),
        ('Supprimer, contrôler ou concéder', 2, 'Un régime propre au numérique')],
    'aam|comment gerer les ressources communes ou les biens communs': [
        ('Des biens rivaux, ouverts à tous', 2, 'Un même dilemme, du climat à la nappe'),
        ('La limitation et le prix, fixés par la puissance publique', 2, 'Les droits de propriété'),
        ('Des réussites et leurs conditions', 2, 'Des atouts et des limites'),
        ('Des accords sans autorité mondiale', 2, 'Une gouvernance à plusieurs niveaux')],
}

# (titre de A, titre de B, début de B dans le texte, nouveau début de B ou None) pour la partie I puis la partie II
MOITIES = {
    'dgccrf|le low cost est il un modele economique viable': [
        ('Des coûts unitaires réduits au minimum', 'Des recettes annexes et une concurrence avivée', 'Les suppléments payants', None),
        ('Des chocs et des imitateurs', 'Des coûts sociaux et environnementaux', 'La compression des coûts suscite enfin', None)],
    'dgccrf|existe t il une taille optimale dentreprise': [
        ('Des économies d’échelle qui s’épuisent', 'Des coûts de transaction et un contrôle du droit', 'Coase (1937) explique ensuite', None),
        ('Une limite qui porte sur le rythme, non sur la taille', 'Des tailles que déplacent la technique et les politiques publiques', 'Les technologies modifient en outre', None)],
    'dgccrf|emmanuel macron met la valeur travail au centre de son action 7 points': [
        ('Inciter à reprendre un emploi', 'Former les jeunes et élargir l’assiette', 'Le contrat d’engagement jeune et', None),
        ('Des incitations aux effets incertains', 'Une demande de travail et un financement fragiles', 'La « valeur travail » ne réduit enfin', None)],
    'dgccrf|va t on vers une de mondialisation': [
        ('Un commerce qui plafonne, des chaînes de valeur fragiles', 'Un protectionnisme et une rivalité politique en hausse', 'Le protectionnisme a fait son retour', None),
        ('Des échanges qui progressent et se réorientent', 'Des services en essor, des relocalisations limitées', 'Elle se déplace aussi des biens', 'La mondialisation se déplace aussi des biens')],
    'dgccrf|limmigration profite t elle a leconomie': [
        ('Un emploi et des salaires peu affectés', 'Une contribution budgétaire proche de l’équilibre', 'Les effets sur les finances publiques sont également', None),
        ('L’accès à l’emploi et la qualification', 'L’adéquation aux besoins du pays', 'La troisième tient à l’adéquation', 'La troisième condition tient à l’adéquation')],
    'dgccrf|la regulation des geants du numerique entre necessite et craintes pour linnovation': [
        ('Des positions dominantes difficiles à contester', 'Une concurrence à préserver avant qu’il ne soit trop tard', 'Aghion et al. (2005) mettent en évidence', None),
        ('Des coûts de conformité et moins de capital-risque', 'Des règles ciblées, proportionnées et prévisibles', 'Le rapport de Draghi (2024) souligne ainsi', None)],
    'dgccrf|en quoi les monnaies virtuelles impactent le systeme monetaire': [
        ('Des fonctions monétaires mal remplies', 'Trois risques pour l’avenir', 'Le risque est différent', None),
        ('Protéger les utilisateurs', 'Proposer un euro numérique', 'La réponse la plus profonde', None)],
    'dgccrf|apres avoir rappele la loi': [
        ('Un prix qui égalise les quantités', 'Un prix instable lorsque la demande est rigide', 'Le prix varie quand les conditions changent', None),
        ('Le rôle de la dernière centrale appelée', 'Les causes de la hausse et son effet sur la facture', 'Trois causes se sont additionnées', None)],
    'dgccrf|en vous appuyant notamment sur larticle des echos': [
        ('Un choc énergétique et des faiblesses industrielles', 'Un déficit à relativiser', 'Ce déficit doit être relativisé', None),
        ('Réduire la facture énergétique', 'Renforcer l’offre productive', 'Le deuxième est l’offre productive', 'Le deuxième levier est l’offre productive')],
    'dgccrf-gea|analyse de documents en vous appuyant sur les documents fournis et vos connaissances vous analyserez les enjeux': [
        ('Une information loyale, du prix barré à l’argument écologique', 'Des contrôles et des pouvoirs étendus', 'La DGCCRF s’est adaptée', None),
        ('Des contrôles nationaux face à des vendeurs mondiaux', 'Un relais européen indispensable', 'La régulation efficace des grandes plateformes relève donc', None)],
    'dgccrf-gea|analyse de textes en vous appuyant': [
        ('Des pouvoirs d’enquête adaptés au numérique', 'Un droit de la concurrence appliqué aux plateformes', 'Le document 2 illustre', None),
        ('Des sanctions tardives, des moyens limités', 'Un équilibre à trouver avec la liberté d’entreprendre', 'Le renforcement des pouvoirs soulève aussi', None)],
    'dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise lvmh': [
        ('Un portefeuille diversifié de marques', 'Une différenciation et une distribution maîtrisées', 'Le groupe mène sur chaque marque', None),
        ('Un recul de la mode et de la clientèle occasionnelle', 'Miser sur la désirabilité plutôt que sur les prix', 'LVMH répond par', None)],
    'dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise monoprix': [
        ('Un magasin de centre-ville au positionnement original', 'Des investissements et des services nouveaux', 'Le plan de Casino fait', None),
        ('Des clients plus sensibles aux prix, des rivaux plus proches', 'Des moyens limités par la situation de Casino', 'La situation financière de Casino', None)],
    'dgccrf-gea|analyse de documents a partir de lextrait de laudition au senat': [
        ('Une présence sur toute la chaîne de valeur', 'Des gaz verts et des renouvelables en forte croissance', 'Le groupe vise ainsi 10 TWh', None),
        ('Des investissements lourds, suspendus aux règles', 'Une concurrence internationale et des prix volatils', 'Le dirigeant insiste aussi sur la compétitivité', None)],
    'dgccrf-gea|analyse de documents a partir des documents ci dessous proposez une analyse des forces': [
        ('Des forces : un groupe solide et une avance dans la finance durable', 'Des opportunités ouvertes par la transition énergétique', 'Les opportunités découlent', None),
        ('Des faiblesses : la taille et l’exposition aux marchés', 'Des menaces : la concurrence et les exigences réglementaires', 'Les menaces tiennent à la concurrence', None)],
    'dgccrf-gea|en vous appuyant sur les articles ci apres documents 1 a 3': [
        ('Des formes avec prise de contrôle', 'Des formes plus souples, et le choix entre elles', 'La croissance externe peut aussi prendre des formes plus souples', None),
        ('Une croissance horizontale, verticale ou conglomérale', 'Des synergies souvent surestimées', 'Ces opérations comportent cependant des risques', None)],
}

# phrases placées dans la partie A à laquelle elles se rapportent : (clef, phrase, insérée après, nouvelle forme ou None)
DEPLACEES = [
    ('dgccrf|la regulation des geants du numerique entre necessite et craintes pour linnovation',
     'L’écart d’adoption est déjà sensible : en 2025, 18 % seulement des entreprises implantées en France utilisent au moins une technologie d’intelligence artificielle, contre 20 % dans l’Union, selon l’INSEE (2026).',
     'contribue au retard technologique de l’Europe.', None),
    ('dgccrf-gea|analyse de textes en vous appuyant',
     'Le bilan de l’Autorité de la concurrence (2026) relativise d’ailleurs le poids de cette décision : l’amende ne représente qu’environ 1,2 % des sanctions prononcées en 2025.',
     'au titre du règlement sur les marchés numériques.',
     'Le bilan de l’Autorité de la concurrence (2026) relativise d’ailleurs le poids de la décision Doctolib : l’amende ne représente qu’environ 1,2 % des sanctions prononcées en 2025.'),
    ('dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise monoprix',
     'La sensibilité aux prix s’explique par le choc subi : les prix à la consommation ont augmenté de 5,2 % en 2022 et de 4,9 % en 2023, avant de revenir à 0,9 % en 2025, selon l’INSEE (2026).',
     'ce qui suppose de rogner ses marges.', None),
    ('dgccrf-gea|analyse de documents a partir de lextrait de laudition au senat',
     'Le document chiffre l’effort à 3 milliards d’euros d’investissements cumulés de 2023 à 2030 pour le biométhane, auxquels s’ajoutent 4 milliards pour l’hydrogène, avec un objectif de 4 GW de production d’hydrogène renouvelable en 2030, selon le Sénat (2023). Ces certificats de production de biogaz ont été créés par la loi n° 2021-1104 du 22 août 2021 portant lutte contre le dérèglement climatique.',
     'dans les pôles industriels et portuaires.',
     'Le document chiffre l’effort à 3 milliards d’euros d’investissements cumulés de 2023 à 2030 pour le biométhane, auxquels s’ajoutent 4 milliards pour l’hydrogène, avec un objectif de 4 GW de production d’hydrogène renouvelable en 2030, selon le Sénat (2023). Les certificats de production de biogaz ont été créés par la loi n° 2021-1104 du 22 août 2021 portant lutte contre le dérèglement climatique.'),
    ('dgccrf-gea|analyse de documents a partir des documents ci dessous proposez une analyse des forces',
     'L’article L. 511-1 du code monétaire et financier définit les établissements de crédit, statut dont relève Natixis au sein du groupe.',
     'entre fin 2020 et fin 2024.', None),
    ('dgccrf-gea|en vous appuyant sur les articles ci apres documents 1 a 3',
     'Ces opérations sont étroitement contrôlées, mais rarement interdites : entre 2009 et 2019, la Commission européenne n’a refusé que sept concentrations sur les 2 991 qu’elle a examinées, selon Toute l’Europe (2019). L’article L. 236-1 du code de commerce définit la fusion par absorption ou par création d’une société nouvelle, et l’article L. 233-1 qualifie de filiale la société dont une autre détient plus de la moitié du capital.',
     'sous le contrôle d’une société mère.', None),
]

# paragraphes réunis : (clef, début du premier, début du second)
REUNIS = [
    ('dgccrf|quels sont les effets des politiques protectionnistes dans le cadre dune economie mondialisee', 'Le cas des lave-linge', 'Cette dispersion des coûts'),
    ('dgccrf|quels sont les effets des politiques protectionnistes dans le cadre dune economie mondialisee', 'La mondialisation ajoute un effet', 'Les entreprises exportatrices sont touchées'),
]


def _cle(REPRISE, k):
    if k in REPRISE:
        return k
    c = [x for x in REPRISE if x.startswith(k)]
    if len(c) != 1:
        raise KeyError(f'plan : {len(c)} corrigé(s) pour « {k[:90]} »')
    return c[0]


def _t(x, n):
    return isinstance(x, tuple) and x[0] == n


def _fusion(p, titre, chapo):
    i2 = [i for i, x in enumerate(p) if _t(x, 1)][1]
    s = [i for i, x in enumerate(p) if _t(x, 2) and i > i2]
    if len(s) != 3:
        raise ValueError(f'plan : {len(s)} sous-parties en II')

    def bloc(a, b):
        """Une ancienne sous-partie : son titre passe au niveau 3, ses anciens sous-titres disparaissent."""
        r = [x for x in p[a + 1:b] if not _t(x, 3)]
        t = [i for i, x in enumerate(r) if isinstance(x, str)]
        n = len(t)
        if not 2 <= n <= 3 or t[1] != 1:
            raise ValueError(f'plan : {n} paragraphes dans « {p[a][1]} »')
        return [(3, p[a][1]), r[0].strip() + ' ' + r[1].strip()] + r[2:]
    return p[:s[0]] + [(2, titre), chapo] + bloc(s[0], s[1]) + bloc(s[1], s[2]) + p[s[2]:]


def _detail(p, d, chap):
    s = [i for i, x in enumerate(p) if _t(x, 2)]
    if len(s) != 4 or any(_t(x, 3) for x in p):
        raise ValueError(f'plan : {len(s)} sous-parties')
    r = p[:s[0]]
    for j, a in enumerate(s):
        fin = s[j + 1] if j < 3 else len(p) - 1          # le dernier paragraphe est la conclusion
        if j == 1:
            fin = next(i for i in range(a, fin + 1) if _t(p[i], 1)) if any(_t(p[i], 1) for i in range(a, fin)) else fin
        b = p[a + 1:fin]
        t1, n, t2 = d[j]
        if not all(isinstance(x, str) for x in b) or not 1 <= n <= 2 or not 1 <= len(b) - n <= 2:
            raise ValueError(f'plan : {len(b)} paragraphes sous « {p[a][1]} »')
        r += [p[a], chap[j], (3, t1)] + b[:n] + [(3, t2)] + b[n:]
        if j == 1:
            r += p[fin:s[2]]
    return r + p[-1:]


def _moities(p, d, chap):
    s = [i for i, x in enumerate(p) if _t(x, 1)]
    if len(s) != 2 or any(_t(x, 2) for x in p):
        raise ValueError(f'plan : {len(s)} parties')
    r = p[:s[0]]
    for j, a in enumerate(s):
        fin = s[1] if j == 0 else len(p) - 1
        ta, tb, debut, neuf = d[j]
        A, B, vu = [], [], False
        for x in p[a + 1:fin]:
            if vu:
                B.append(x)
            elif debut in x:
                i = x.index(debut)
                if x[:i].strip():
                    A.append(x[:i].strip())
                B.append((neuf or debut) + x[i + len(debut):])
                vu = True
            else:
                A.append(x)
        if not (1 <= len(A) <= 2 and 1 <= len(B) <= 2):
            raise ValueError(f'plan : « {debut} » introuvable ou mal placé ({len(A)}, {len(B)})')
        r += [p[a], chap[j], (2, ta)] + A + [(2, tb)] + B
    return r + p[-1:]


def appliquer(REPRISE):
    def pose(k, f):
        c = _cle(REPRISE, k)
        try:
            REPRISE[c] = dict(REPRISE[c], p=f(list(REPRISE[c]['p'])))
        except ValueError as e:
            raise ValueError(f'{c[:100]} : {e}') from None
    for k, phrase, apres, neuf in DEPLACEES:
        def f(p):
            if sum(x.count(phrase) for x in p if isinstance(x, str)) != 1 or sum(x.count(apres) for x in p if isinstance(x, str)) != 1:
                raise ValueError(f'phrase à déplacer introuvable : {phrase[:60]}')
            p = [x.replace(phrase, '').replace('  ', ' ').strip() if isinstance(x, str) else x for x in p]
            return [x.replace(apres, apres + ' ' + (neuf or phrase)) if isinstance(x, str) else x for x in p]
        pose(k, f)
    for k, a, b in REUNIS:
        def f(p):
            i = [i for i, x in enumerate(p) if isinstance(x, str) and x.startswith(a)]
            if len(i) != 1 or not str(p[i[0] + 1]).startswith(b):
                raise ValueError(f'paragraphes à réunir introuvables : {a}')
            return p[:i[0]] + [p[i[0]].strip() + ' ' + p[i[0] + 1].strip()] + p[i[0] + 2:]
        pose(k, f)
    for k, (t, c) in FUSIONS.items():
        pose(k, lambda p: _fusion(p, t, c))
    for k, d in DETAILS.items():
        pose(k, lambda p: _detail(p, d, CHAPEAUX[k]))
    for k, d in MOITIES.items():
        pose(k, lambda p: _moities(p, d, CHAPEAUX[k]))
    print(f'PLAN : {len(FUSIONS)} notes INSP, {len(DETAILS)} dissertations détaillées, {len(MOITIES)} secondes questions de la DGCCRF')

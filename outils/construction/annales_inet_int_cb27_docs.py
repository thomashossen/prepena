# -*- coding: utf-8 -*-
"""Concours blancs INET interne n° 7 à 9 (24 décembre 2026) : références, liens et résumés des documents, rédigés d'après
les documents eux-mêmes ; les dossiers complets, en Word, ne figurent pas dans ce dépôt."""
from annales_inet_int_cb27_bib import BIB as _B

_u = lambda k: _B[k]['note'][5:-1]   # adresse de la notice (\\url{…})
DOCS = {}

# --- n° 7 : la gratuité des transports collectifs
_TCU = 'https://www.vie-publique.fr/files/rapport/pdf/300187.pdf'
_RTCU = 'Cour des comptes (2025, septembre). <em>La contribution des usagers au financement des transports collectifs urbains</em> '
DOCS['int7'] = [
    ('Banque des Territoires (2026, septembre). <em>Gratuité des transports publics : une idée qui fait son chemin</em> (extraits). Localtis.', _u('BdT2025Gratuite'), [
        'En septembre 2024, 45 réseaux proposaient une gratuité totale, pour 370 communes et environ 2 millions d’habitants, contre 37 en 2022. La mesure n’appartient à aucun camp politique, mais ses motifs varient : justice sociale, attractivité du centre-ville ou lutte contre la pollution. Elle est rarement remise en cause une fois adoptée.',
        'Les transports urbains de province ont coûté 11,5 milliards d’euros en 2023. Le versement mobilité en a payé 40 %, les concours publics 28 % et les usagers 13 %. Les besoins supplémentaires sont estimés à 23 milliards d’ici à 2035. À Dunkerque, la fréquentation a gagné 85 % en un an, mais la ville avait investi 65 millions d’euros en deux ans dans son réseau.']),
    (_RTCU + '(extraits du chapitre I).', _TCU, [
        'Les transports collectifs urbains gardent une place modeste. En 2019, les jours de semaine, ils assuraient 9,1 % des déplacements, contre 62,8 % pour la voiture et 23,7 % pour la marche. Hors d’Île-de-France, leur part n’est que de 5,5 %.',
        'Leur intérêt écologique est net : ils émettent 1 % du CO<sub>2</sub> du transport intérieur de voyageurs et parcourent 4,4 % des kilomètres. Ils occupent aussi moins d’espace en ville.']),
    (_RTCU + '(extraits du chapitre I).', _TCU, [
        'Fin 2024, les territoires passés à la gratuité totale comptaient plus de 2,8 millions d’habitants. Jusqu’en 2017, il s’agissait surtout de petites communes. Montpellier, puis le syndicat de l’Artois (645 000 habitants, 2026) ont changé l’échelle. Six petits territoires sont revenus en arrière.',
        'D’autres réseaux préfèrent une gratuité partielle, pour les jeunes, les ménages modestes ou le week-end. À Lille, la gratuité des moins de 18 ans a coûté 8 millions d’euros en 2022, soit 10 % des recettes tarifaires. Ces décisions ont souvent été prises sans étude préalable de leurs conséquences.']),
    (_RTCU + '(extraits de la synthèse et du chapitre II).', _TCU, [
        'La part payée par les usagers diminue. Les recettes tarifaires couvraient 41 % des dépenses de fonctionnement en 2019 : 45 % en Île-de-France, mais 18 % dans les réseaux de moins de 100 000 habitants. Investissements compris, l’usager ne supporte que 22 % du coût. Les tarifs augmentent moins vite que l’inflation, et les réductions se multiplient.',
        'Le versement mobilité, prélevé sur les salaires des entreprises d’au moins onze salariés, a pris le relais : 9,3 milliards d’euros en 2019, soit 46 % du coût total. Son taux atteint le plafond légal dans les grandes agglomérations. Les budgets locaux servent donc de variable d’ajustement, et la Cour plaide pour une contribution plus forte des usagers, avec des tarifs protégés pour les plus modestes.']),
    (_RTCU + '(extraits du chapitre II).', _TCU, [
        'Le tableau compare cinq réseaux devenus gratuits et deux réseaux qui ont écarté cette solution. À Gaillac (15 000 habitants), la gratuité a fait perdre 22 000 euros de recettes ; la fréquentation a plus que doublé et les ressources publiques n’ont augmenté que de 7 %. À Montpellier, qui percevait 40 millions d’euros, la fréquentation a gagné 33 % et les ressources publiques 52 %.',
        'Dans un petit réseau, les véhicules circulent à moitié vides et l’offre peut rester stable. Dans un grand réseau comme Lyon, qui compte 8,7 voyages par kilomètre, il faudrait ajouter des bus et des rames. À Calais, la chambre régionale des comptes juge que la gratuité et l’extension du réseau ont fragilisé les finances de l’autorité de transport.']),
    (_RTCU + '(extraits du chapitre III).', _TCU, [
        'La fréquentation augmente partout la première année : 23 % à Niort, 84 % à Calais, 88 % à Dunkerque. Comme l’offre a souvent été développée en même temps, le Groupement des autorités responsables de transport n’attribue à la gratuité que la moitié de cette hausse, qui se stabilise au bout de deux ou trois ans.',
        'Le report depuis la voiture reste limité. À Montpellier, 33 % des trajets supplémentaires se faisaient auparavant en voiture, 39 % à pied, à vélo ou en trottinette, et 28 % sont entièrement nouveaux. L’enquête de Dunkerque donne 48 %, mais elle ne porte que sur 2 000 usagers. À Tallinn, le recul de la voiture n’a pas duré.']),
    ('Boiron, F. (2026). Sait-on mesurer les effets de la gratuité des transports en commun ? (extraits). <em>Métropolitiques</em>.', _u('Boiron2026Gratuite'), [
        'L’auteur critique les évaluations de la gratuité, qui la jugent presque toujours sur un seul critère, le nombre d’automobilistes convertis. Les villes poursuivent pourtant d’autres buts : l’accès de tous au service, le pouvoir d’achat, l’animation du centre.',
        'Cette exigence ne vise que les transports collectifs. La route est elle aussi presque partout gratuite, et personne ne lui demande de se justifier. La gratuité n’est donc ni efficace ni inefficace en soi : tout dépend du cadre retenu pour la juger.']),
    ('Sénat (2026). <em>Transports collectifs : pour une billettique levier de solidarité, de simplicité, d’efficacité</em> (extraits). Rapport d’information n° 783.', _u('Senat2026Billettique'), [
        'Les économies de billetterie ne financent pas la gratuité. Elle supprime des distributeurs, des valideurs et une partie du contrôle, mais il faut toujours informer les voyageurs et compter les entrées pour ajuster l’offre. À Aubagne, la mesure a économisé 230 000 euros et entraîné 1,3 million d’euros de dépenses supplémentaires entre 2009 et 2011.',
        'La gratuité partielle conserve presque tous les frais, puisqu’il faut vérifier les droits de chacun. À Montpellier, les habitants reçoivent un passe gratuit et les visiteurs paient toujours. Les rapporteurs concluent que la décision est politique et ne se réduit pas à un calcul.']),
    (_RTCU + '(extraits de la synthèse et du chapitre III).', _TCU, [
        'Beaucoup de réductions dépendent d’un statut, comme l’âge ou les études, et non des ressources. L’obligation légale d’offrir une réduction d’au moins 50 % aux 10 % des habitants les plus modestes n’est pas toujours respectée. La Cour préfère une tarification solidaire à la gratuité : elle aide les mêmes personnes et garde des recettes pour développer le réseau.',
        'Encore faut-il que les bénéficiaires demandent leur droit. Les justificatifs en découragent beaucoup, et l’échec du tarif solidaire a conduit Dunkerque à la gratuité. L’échange de données entre administrations permettrait une attribution automatique, comme à Brest pour les étudiants.']),
    (_RTCU + '(extraits du chapitre III et de l’annexe 9).', _TCU, [
        'Les études jugent l’offre plus efficace que le prix. Dans un grand réseau, 10 % d’offre en plus augmentent la fréquentation de 20 à 30 %, alors qu’une baisse de 10 % du tarif ne l’augmente que de 3 à 4 % à court terme. Dans les petits réseaux, l’offre a peu d’effet et le prix un peu plus. Ces mesures ne valent que pour des variations limitées, non pour la suppression du prix.',
        'Lyon a relevé ses tarifs plus vite que l’inflation, développé ses lignes et découragé l’usage de la voiture. Entre 2006 et 2015, la part des transports collectifs est passée de 15 à 18 % des déplacements, et celle de la voiture de 50 à 44 %. Les recettes couvraient 63 % des dépenses d’exploitation en 2019, avant un recul de 13 points jusqu’en 2023.']),
    (_RTCU + '(extraits de la synthèse et du chapitre III).', _TCU, [
        'Pour la Cour, augmenter l’offre et la financer en partie par les tarifs est une stratégie plus solide que la gratuité dans les réseaux importants. La gratuité peut en revanche se défendre là où les bus roulent presque à vide, car elle y accroît la fréquentation à faible coût.',
        'Les usagers confirment cette analyse : 52 % des automobilistes et des non-usagers se disent prêts à changer si l’offre s’améliore, et 47 % si l’usage de la voiture devient plus contraignant. Le stationnement, la vitesse et les restrictions de circulation comptent donc autant que le prix du ticket.']),
]

# --- n° 8 : la commande publique locale
_CP = _u('Senat2025Commande')
_RCP = 'Sénat (2025, juillet). <em>L’urgence d’agir pour éviter la sortie de route : piloter la commande publique au service de la souveraineté économique</em> (extraits). L’essentiel sur le rapport de la commission d’enquête.'
DOCS['int8'] = [
    ('Banque des Territoires (2025, juillet). <em>Les 67 recettes du Sénat pour mettre la commande publique au service de l’économie</em> (extraits). Localtis.', _u('BanqueTerritoires2025Commande'), [
        'La commande publique représenterait 400 milliards d’euros par an, dont 80 % dépendent des collectivités pour la partie recensée. La commission d’enquête du Sénat constate qu’aucune administration ne la pilote et présente 67 propositions : confier ce rôle au Premier ministre, mutualiser les achats entre communes, former les acheteurs.',
        'Les sénateurs veulent aussi une préférence européenne, une exception pour l’alimentation et une part d’au moins 30 % réservée aux petites et moyennes entreprises. Les acheteurs publieraient leurs intentions sur trois ans. Les jeunes entreprises innovantes n’ont reçu que 1,75 milliard d’euros de commandes en 2022.']),
    (_RCP, _CP, [
        'Les marchés d’au moins 90 000 euros ont atteint 170 milliards d’euros en 2023, deux fois plus qu’en 2014. Les collectivités en représentent 80 %, l’État 8 %. À dépense égale, leurs achats profitent davantage aux petites et moyennes entreprises.',
        'Le droit repose sur l’égalité de traitement, la liberté d’accès et la transparence. La procédure dépend du montant : négociation directe au-dessous de 40 000 euros hors taxes (100 000 euros pour les travaux), procédure adaptée jusqu’aux seuils européens, appel d’offres au-delà.']),
    ('Assemblée nationale (2026, février). <em>Proposition de loi visant à simplifier la gestion de la commande publique par les acheteurs publics et les opérateurs économiques</em> (extraits de l’exposé des motifs), n° 2491.', _u('AN2026CommandePublique'), [
        'Les très petites, petites et moyennes entreprises forment plus de 99 % du tissu économique. Elles obtiennent environ 60 % des marchés publics en nombre, mais 30 % en valeur. L’Inspection générale des finances estime que les collectivités économiseraient jusqu’à 10 % de leurs achats, soit 5 milliards d’euros, en organisant mieux cette fonction.',
        'Le texte autorise une clause de non-exclusivité dans les accords-cadres, crée un label « achat public local et responsable » et porte à 30 % l’avance versée aux petites et moyennes entreprises. Le minimum est aujourd’hui de 30 % pour l’État et de 10 % pour les collectivités.']),
    (_RCP, _CP, [
        'Les élus consultés demandent des règles stables et simples. Moins de 10 % des maires disposent d’un acheteur professionnel. Beaucoup de communes s’en remettent à un prestataire extérieur, ce qui coûte cher et peut créer des conflits d’intérêts.',
        'La crainte du juge freine l’initiative. Le délit de favoritisme, puni de deux ans de prison et de 200 000 euros d’amende, peut sanctionner une simple erreur de droit. Il n’a donné lieu qu’à 211 condamnations entre 2014 et 2023, mais il pousse les acheteurs à éviter la négociation et l’innovation.']),
    ('Sénat (2025, décembre). <em>Proposition de loi visant à mettre la commande publique au service de la souveraineté économique</em> (extraits de l’exposé des motifs), n° 211.', _u('Senat2025PPLCommande'), [
        'Le texte assouplit les groupements de commandes entre communes et intercommunalités, pour que les plus petites profitent d’une expertise commune. Un « passeport commande publique » vérifierait en ligne la situation fiscale et sociale des candidats ; le temps gagné servirait à mieux définir les besoins et à rencontrer les fournisseurs locaux.',
        'L’exposé rappelle le risque d’entente : la commande publique a fourni 42,3 % des indices de pratiques anticoncurrentielles relevés par la DGCCRF en 2024, contre 33 % en 2020. Il s’inquiète aussi de la hausse des honoraires d’architecte depuis qu’ils se négocient après le concours.']),
    (_RCP, _CP, [
        'Les obligations environnementales sont peu appliquées. En 2023, les cantines publiques étaient loin de respecter la loi Egalim. Pour le réemploi, 7 % des acheteurs atteignent le minimum exigé dans le textile et 11 % dans l’informatique.',
        'La loi Climat et résilience prévoit, à partir du 22 août 2026, une clause et un critère environnementaux dans chaque marché. Les petites communes y sont mal préparées. Le Sénat craint, comme la Cour des comptes, des clauses écrites pour la forme.']),
    (_RCP, _CP, [
        'La commission d’enquête prend pour modèle les États-Unis, qui réservent leurs achats fédéraux aux producteurs nationaux, sauf prix déraisonnable, et une part de ces marchés aux petites entreprises depuis 1953. Elle demande une préférence européenne générale et une exception alimentaire, pour faciliter les circuits courts dans les cantines.',
        'L’allotissement, le groupement d’entreprises et le relèvement des seuils ont déjà fait leurs preuves en France. Les sénateurs veulent aller plus loin et réserver au moins 30 % de la valeur des marchés aux petites et moyennes entreprises, ce qui suppose de modifier le droit européen.']),
    (_RCP, _CP, [
        'Trois directives de 2014 encadrent les marchés publics. La Cour des comptes européenne juge qu’elles n’ont ni simplifié les procédures ni renforcé la concurrence. Une révision, annoncée en 2024, doit aboutir d’ici à 2027. Le Parlement européen reste attaché à une conception purement économique.',
        'Les jeunes entreprises innovantes accèdent mal aux marchés : les appels d’offres sont conçus pour de grands groupes, jugés plus sûrs. Le partenariat d’innovation et le régime des achats innovants existent, mais ils sont peu employés.']),
    (_RCP, _CP, [
        'Les plus gros marchés sont ceux que l’on ne peut presque jamais négocier. Le Sénat propose d’ouvrir la négociation à tous les acheteurs et d’autoriser par principe les variantes, c’est-à-dire les offres qui répondent autrement au besoin.',
        'Les retards de paiement fragilisent les petites entreprises, et certains acheteurs repoussent le point de départ du délai. Les sénateurs demandent le versement automatique des intérêts de retard et la publication de la méthode de notation des offres.']),
    ('Sénat (2025). <em>Élus locaux : comment faire face aux surcoûts de la construction publique ?</em> (extraits). L’essentiel sur le rapport d’information n° 120.', _u('Senat2025Construction'), [
        'Les dépenses de construction des collectivités ont augmenté de 66,8 % entre 2005 et 2024, contre 42,6 % pour les prix à la consommation. Entre 2020 et 2024, leurs investissements ont progressé de 39,8 %, mais leur épargne brute de 11,7 % seulement. Des communes renoncent à des projets.',
        'Les entreprises du bâtiment ont relevé leurs marges en 2023. Le poids des normes, réel dans la rénovation, reste difficile à chiffrer. Sans changer la loi, une collectivité peut définir précisément ses besoins, raisonner en coût global et partager l’expertise de ses acheteurs.']),
    (_RCP, _CP, [
        'L’État connaît mal les achats publics. Jusqu’en 2025, seuls les marchés de plus de 90 000 euros devaient être déclarés ; le seuil passe à 40 000 euros, voire 25 000. La région Bretagne montre qu’un suivi complet est possible : son observatoire décrit ses marchés dès le premier euro, avec leurs effets sur l’environnement et sur les entreprises proches.',
        'Le Sénat veut généraliser cette pratique, mesurer où se crée la valeur au lieu de se fier au siège du titulaire, et obtenir des acheteurs une programmation publique de leurs achats, sur trois ans au moins pour l’État.']),
]

# --- n° 9 : les déserts médicaux
_C23, _C24 = _u('CourComptes2023Collectivites'), 'https://www.vie-publique.fr/files/rapport/pdf/294141.pdf'
_R23 = 'Cour des comptes (2023, mars). <em>Mieux coordonner et hiérarchiser les interventions des collectivités territoriales dans l’accès aux soins de premier recours</em> (extraits). Rapport public annuel, chapitre 7.'
_R24 = 'Cour des comptes (2024, mai). <em>L’organisation territoriale des soins de premier recours</em> (extraits).'
_RI, _UI = 'Imbert, C. (2026, mai). <em>Rapport fait au nom de la commission des affaires sociales sur la proposition de loi visant à lutter contre les déserts médicaux</em> (extraits). Sénat, n° 668.', 'https://www.senat.fr/rap/l25-668/l25-6681.pdf'
DOCS['int9'] = [
    (_RI, _UI, [
        'La population vieillit et consulte davantage, tandis que les médecins formés dans les années 1990 et 2000 sont trop peu nombreux. La densité de généralistes a baissé de 18 % entre 2000 et 2021, et 6,4 millions d’assurés n’ont pas de médecin traitant en 2025. Les 10 % d’habitants les mieux dotés ont accès à 5,6 consultations par an, les 10 % les moins bien dotés à 1,4.',
        'Les délais suivent la même carte : un à trois jours en Gironde, plus de huit dans le Cher ou la Nièvre. La moitié des généralistes formés dans les années 2000 exercent à moins de 85 kilomètres de leur commune de naissance et à moins de 43 kilomètres de leur lieu d’internat.']),
    ('Sénat (2026). <em>Réforme des agences régionales de santé : construire la proximité</em> (extraits). Rapport d’information n° 657.', _u('Senat2026ARS'), [
        'Un territoire manque de médecins quand un habitant dispose de moins de 2,5 consultations par an. Au 1<sup>er</sup> janvier 2026, 245 847 médecins étaient en activité, 14 % de plus qu’en 2010. La hausse profite surtout aux Hautes-Alpes ou à la Haute-Savoie, alors que la Creuse en a perdu 19,3 %. On compte 175 médecins pour 100 000 habitants dans l’Ain et 918 à Paris.',
        'Les collectivités agissent surtout par le logement, les transports, la formation ou la gestion de centres de santé. Les zones ouvrant droit aux aides couvrent plus de 85 % des communes, ce qui revient à ne plus rien cibler. Les aides locales entretiennent la concurrence entre territoires sans améliorer la répartition.']),
    (_RI, _UI, [
        'La proposition de loi soumettait toute installation à l’accord de l’agence régionale de santé. La rapporteure s’y oppose. Pour les infirmiers et les masseurs-kinésithérapeutes, une règle comparable a freiné les arrivées dans les zones denses sans remplir les autres, et la densité varie toujours de 1 à 3 entre départements.',
        'La commission préfère demander aux médecins qui choisissent une zone bien dotée d’exercer aussi à temps partiel là où il en manque. La suppression du numerus clausus, décidée en 2020, ne produira ses premiers effets que dans les années 2030.']),
    (_R23, _C23, [
        'L’organisation des soins relève de l’État. La loi autorise depuis 2005 les collectivités à aider les soignants, mais le juge n’admet leur intervention qu’en cas de carence de l’initiative privée. Leur effort net atteint 150 millions d’euros, soit 0,5 % des soins de premier recours remboursés par l’assurance maladie et six fois moins que celui des agences régionales de santé.',
        'Les élus interviennent sous la pression des habitants. L’absence de médecin nourrit un sentiment d’abandon et nuit à l’attractivité de territoires déjà fragiles.']),
    (_R24, _C24, [
        'Les aides se sont multipliées et ouvertes à presque tout le pays : les deux zonages couvrent 75 % de la population, alors que 6 à 20 % des habitants rencontrent un véritable problème d’accès. Dans le Loiret, 25 professionnels, dont 14 généralistes, ont reçu 8 850 euros en moyenne entre 2017 et 2020.',
        'Le résultat déçoit. Malgré 32 millions d’euros d’aides de l’assurance maladie en 2020, la part des généralistes installés dans les zones prioritaires est passée de 13 % en 2015 à moins de 12,5 % en 2021. Un médecin redoute d’abord l’isolement, la charge de travail et les gardes. L’argent vient après la présence de collègues, de services publics ou d’un hôpital.']),
    ('Cour des comptes (2025, novembre). <em>Les aides à l’installation des médecins libéraux</em> (extraits de la présentation).', _u('CourComptes2025AidesMedecins'), [
        'Une quinzaine d’aides nationales se superposent, sans compter les aides locales. Elles ont coûté 205 millions d’euros en 2023, pour 15 000 médecins et 2 000 étudiants, avec une efficacité limitée.',
        'L’exercice en équipe, dans une maison ou un centre de santé, compte bien plus que l’avantage financier. À moyen terme, la Cour conseille d’accueillir des étudiants et des internes en stage dans les territoires concernés ; à long terme, de susciter des vocations dans les lycées ruraux.']),
    (_R23, _C23, [
        'La maison de santé réunit des soignants libéraux dans un même lieu. Elle réussit quand ils portent eux-mêmes le projet : en Aubrac, elle a arrêté le recul de l’offre ; à Beaulieu-sur-Dordogne, elle a ramené de deux à quatre le nombre de médecins.',
        'Elle échoue quand la collectivité ne fait que financer des murs. À Mayenne, des praticiens déjà installés ont réduit leurs charges, et trois cabinets restaient vides en 2021. En Ariège, deux intercommunalités voisines se disputent les soignants. Peu de collectivités suivent les résultats.']),
    (_R23, _C23, [
        'Quand les médecins libéraux manquent, une collectivité peut en salarier. À Vierzon, huit médecins, soit quatre temps pleins, suivent 7 200 patients, et chaque médecin assure une trentaine de consultations par jour. Leur rémunération dépend de l’activité, et le centre a été excédentaire dès la première année.',
        'En Saône-et-Loire, le centre départemental est passé de 22 000 consultations en 2018 à 100 000 en 2021. Ses médecins, payés de façon fixe, assurent 11,4 actes par jour, et chaque consultation coûte 30,30 euros au département. À Châteaudun, le centre municipal concurrence la maison de santé voisine et coûte 13 euros par consultation à la commune.']),
    ('Réponse du président du conseil départemental de Saône-et-Loire (extraits). Dans ' + _R23.replace(' (extraits)', ''), _C23, [
        'Le président défend un choix politique. En 2016, le département manquait gravement de médecins et personne n’agissait. Grâce au centre, 30 000 habitants ont retrouvé un médecin traitant.',
        'Il explique le déficit par la rapidité du développement, par des patients plus malades et plus pauvres que la moyenne et par les missions de service public, qui occupent 20 % de l’activité sans être facturées. Les recettes couvrent déjà près des deux tiers des charges.']),
    (_R23, _C23, [
        'Les régions Occitanie et Centre-Val de Loire recrutent elles aussi des médecins. La première visait 200 professionnels de santé et avait engagé 27 généralistes fin 2022. La seconde avait ouvert sept centres en juin 2022, dont deux près de Tours, dans le secteur le mieux doté de la région. Leurs recettes de 2021 ne couvraient qu’un tiers des salaires.',
        'D’autres outils restent rares. L’Aveyron accompagne les stagiaires puis leur installation et a soutenu 42 maisons de santé, à hauteur de 95 000 euros en moyenne. Le Loiret finance des consultations itinérantes. En Saône-et-Loire, la bourse contre engagement n’a attiré que deux internes en cinq ans.']),
    (_R24, _C24, [
        'Dans les territoires les plus enclavés, la Cour propose de confier aux hôpitaux l’ouverture de centres de santé. Ils apportent un plateau technique et une gestion solide. Les hôpitaux de proximité manquent de moyens, d’où l’idée de s’appuyer sur les groupements hospitaliers de territoire. Le centre doit compléter les cabinets existants, sans leur faire concurrence.',
        'La rémunération peut dépendre en partie de l’activité, à condition que cette part ne dépasse pas la moitié du revenu. La Cour recommande aussi de financer des cabinets secondaires, où des médecins installés ailleurs viendraient consulter à temps partiel.']),
    (_R23, _C23, [
        'La Cour veut réserver les aides locales aux locaux et au matériel, car la prime individuelle attise la concurrence entre territoires. Le département établirait un plan des locaux avec l’agence régionale de santé, et l’aide dépendrait d’un contrat local de santé signé à l’échelle de l’intercommunalité.',
        'La Première ministre refuse d’inscrire cette limite dans la loi : les collectivités doivent pouvoir adapter leurs aides à des situations très inégales.']),
]

"""Dossiers documentaires des annales réelles de 2026 (demande de l'auteur, 19/12/2026).

DGCCRF, épreuve n° 2, option A (gestion et administration des entreprises), 13 janvier 2026 : les trois articles
du sujet n° 1, d'après le sujet publié par le ministère de l'Économie.
INSP, note opérationnelle d'économie, concours externe, interne et troisième concours 2026 : les neuf documents de
chaque dossier, d'après les sujets publiés par l'INSP. Les textes ne sont pas reproduits : chaque document est
résumé, avec un lien vers l'original quand il est en accès libre, sinon vers le sujet officiel qui le contient.
"""
import annales_resumes_longs as R

DGCCRF_SUJET = ('https://www.economie.gouv.fr/files/files/directions_services/rejoignez-nous/DGCCRF/recrutement-par-concours/'
                'categorie-A_licence/inspecteur-DGCCRF/2026_sujet%20ECO_E2_A_GestiondesEntreprises%20-%20VF%20LM.pdf')
INSP = 'https://www.insp.gouv.fr/files/files/concours/ressources-utiles/sujets-meilleurs-copies/sujets-2026/voie-generale/'
INSP_EXT = INSP + 'voie_generale_concours_externe_2026_economie.pdf'
INSP_INT = INSP + 'voie_generale_concours_interne_2026_economie.pdf'
INSP_3 = INSP + 'voie_generale_troisieme_concours_2026_economie.pdf'


def _doc(k, ref, lien):
    return {'k': k, 'ref': ref, 'lien': lien, 'ouvert': False, 'html': '', 'resume': ''}


# ------------------------------------------------------------------ DGCCRF 2026, option A, sujet n° 1
DGCCRF_DOCS = [
    ('Reuters (2025, 4 février). M&A : dans le monde et en France, les entreprises s’adaptent à l’incertitude, selon Bain. <em>Investir – Les Échos</em>.',
     'https://investir.lesechos.fr/conseils-boursiers/recommandations-des-analystes/ma-dans-le-monde-et-en-france-les-entreprises-sadaptent-a-lincertitude-bain-2146416'),
    ('Lethuillier, Y. (2025, 19 août). Et si ce constructeur chinois relançait Stellantis\u00a0? <em>Auto Plus</em>.',
     'https://www.autoplus.fr/actualite/et-si-ce-constructeur-chinois-relancait-stellantis-1394062.html'),
    ('Danton, L. (2024, 1er octobre). Croissance externe et nouveaux contrats pour JCDecaux. <em>Le Figaro Bourse</em>.',
     'https://bourse.lefigaro.fr/actu-conseils/croissance-externe-et-nouveaux-contrats-pour-jcdecaux-20241001'),
]
R.RESUMES_DOC.update({
    'dgccrf-gea-officiel-2026#s1-1': [
        'Cette dépêche présente une étude du cabinet Bain sur les fusions-acquisitions. En 2024, le marché mondial est resté contraint\u00a0: un peu plus de 7\u202f200 opérations de plus de 30 millions de dollars ont été conclues, soit 9\u00a0% de plus qu’en 2023, pour une valeur totale de 3\u202f600 milliards de dollars (+13\u00a0%), encore inférieure à la moyenne de dix ans (4\u202f090 milliards). Les taux d’intérêt ont baissé moins vite qu’attendu, les valorisations sont restées élevées (10,4 fois l’excédent brut d’exploitation) et les contraintes réglementaires ont allongé les délais, ce qui a incité les fonds de capital-investissement à conserver leurs participations.',
        'Bain attend une reprise en 2025, portée par l’assouplissement des contraintes et par des tendances de fond qui poussent à la consolidation\u00a0: géopolitique, nouvelles technologies, transformation des marchés. L’étude souligne l’essor des formes «\u00a0alternatives\u00a0» à l’acquisition pure\u00a0: coentreprises, participations minoritaires, contrats de licence, ainsi que l’usage de l’intelligence artificielle générative pour accélérer les rachats et en limiter les risques.',
        'En France, la valeur des opérations a progressé de 21\u00a0% pour atteindre 96 milliards de dollars, dont la moitié (49 milliards) pour des rachats de groupes étrangers par des entreprises françaises. L’incertitude politique et des bilans solides ont poussé ces dernières à accroître leur présence géographique, notamment aux États-Unis pour produire sur place et échapper aux droits de douane\u00a0; les rachats à l’étranger posent en outre moins de difficultés de concurrence. L’écart de valorisation entre l’Europe et les États-Unis oblige toutefois les acquéreurs à justifier ces opérations auprès de leurs actionnaires et pourrait, en sens inverse, favoriser le rachat de groupes français par des entreprises étrangères.',
    ],
    'dgccrf-gea-officiel-2026#s1-2': [
        'L’article examine la participation de Stellantis dans le constructeur chinois Leapmotor. Au premier semestre 2025, les ventes de Stellantis ont reculé de 13\u00a0% sur un an, signe des difficultés d’un groupe qui réunit quinze marques aux résultats inégaux. Leapmotor, fondé en 2015 à Hangzhou et coté à Hong Kong, a vu son action progresser de plus de 200\u00a0% depuis son point bas d’août 2024\u00a0; après 290\u202f000 véhicules livrés en 2024, il vise 500\u202f000 ventes en 2025, ce qui en ferait son premier exercice bénéficiaire.',
        'Le constructeur chinois a fait le choix d’une intégration verticale poussée\u00a0: il produit lui-même une grande partie de ses composants, ce qui réduit sa dépendance aux fournisseurs, lui permet de maîtriser ses coûts et de consacrer davantage de moyens à la recherche-développement. Il privilégie des véhicules accessibles, adaptés au ralentissement de la consommation en Chine, et sa citadine électrique T03 s’est hissée en juillet en tête des ventes de voitures électriques dans certains pays européens, dont l’Italie.',
        'Stellantis a pris en 2023 20\u00a0% du capital de Leapmotor et 51\u00a0% de Leapmotor International, la coentreprise chargée des ventes hors de Chine. Cette alliance lui donne accès à une plateforme entièrement électrique et à un savoir-faire industriel qui lui manquent, soit un raccourci technologique dans la transition vers la mobilité zéro émission. L’auteur y voit à la fois un relais de croissance externe et un levier de compétitivité interne, engagé sous Carlos Tavares et poursuivi par son successeur Antonio Filosa.',
    ],
    'dgccrf-gea-officiel-2026#s1-3': [
        'L’article fait le point sur le développement de JCDecaux, numéro un mondial de la communication extérieure. Le groupe a annoncé une prise de participation de 70\u00a0% dans IMC, l’un des leaders du secteur en Amérique centrale et numéro un au Costa Rica, présent aussi au Guatemala, au Salvador, au Honduras et au Nicaragua. Les conditions financières ne sont pas publiées. L’opération s’accompagne de la création d’une coentreprise réunissant toutes les activités de JCDecaux en Amérique centrale, détenue à 51\u00a0% par le groupe aux côtés de ses partenaires Publigrafik et Top Media et des actionnaires historiques d’IMC.',
        'JCDecaux a également remporté deux appels d’offres en septembre 2024\u00a0: le contrat publicitaire des abribus de Londres, attribué par Transport for London pour huit ans avec deux années optionnelles (le groupe en était titulaire depuis 2016\u00a0; c’est le deuxième contrat de ce type au monde, avec 4\u202f700 abribus), puis celui des abribus de Stockholm (plus de 1\u202f500 faces) et des principales stations de métro de la ville, pour sept ans. L’article associe ainsi croissance externe par acquisition et coentreprise, et croissance interne par le gain de nouveaux contrats.',
    ],
})


# ------------------------------------------------------------------ INSP 2026, concours externe
INSP_EXT_DOCS = [
    ('Deffains, B., d’Ormesson, O. et Perroud, T. (2020, janvier). Politique de concurrence et politique industrielle\u00a0: pour une réforme du droit européen. <em>Question d’Europe</em>, 543. Fondation Robert Schuman (extraits).',
     'https://server.www.robert-schuman.eu/storage/fr/doc/questions-d-europe/qe-543-fr.pdf'),
    ('Dupré, M., Kalinowski, W. et Péron, M. (2025). Le nouvel interventionnisme économique européen. <em>L’Économie politique</em>, 105 (extraits). Cairn.', 'https://www.calameo.com/books/0011913871c16286306de'),
    ('Draghi, M. (2024, septembre). <em>L’avenir de la compétitivité européenne</em>, partie B [traduit de l’anglais par le jury]. Commission européenne (extraits).',
     'https://commission.europa.eu/topics/eu-competitiveness/draghi-report_en'),
    ('OCDE (2024, 15 juillet). Politique industrielle proconcurrentielle\u00a0: note de référence. Comité de la concurrence (extraits).',
     'https://one.oecd.org/document/DAF/COMP(2024)3/fr/pdf'),
    ('OCDE (2025, 26 juin). Les gains d’efficacité dans le contrôle des fusions\u00a0: note par la France. Comité de la concurrence (extraits).',
     'https://one.oecd.org/document/DAF/COMP/WP3/WD(2025)9/fr/pdf'),
    ('OCDE (2024, 15 juillet). Politique industrielle proconcurrentielle\u00a0: note de référence. Comité de la concurrence (autre extrait).',
     'https://one.oecd.org/document/DAF/COMP(2024)3/fr/pdf'),
    ('Commission européenne (2024, 24 septembre). La Commission autorise, sous conditions, l’acquisition de parties de PPF Telecom par e&, en vertu du règlement relatif aux subventions étrangères [communiqué de presse IP/24/4842].', 'https://ec.europa.eu/commission/presscorner/detail/fr/ip_24_4842'),
    ('Direction générale du Trésor (2025). <em>Contrôle des investissements étrangers en France\u00a0: rapport annuel</em> (extraits).', 'https://www.tresor.economie.gouv.fr/Articles/2025/07/30/publication-du-rapport-annuel-sur-le-controle-ief-en-2024'),
    ('Commission européenne (2025, 11 décembre). La Commission se félicite de l’accord politique sur le renforcement du cadre de filtrage des investissements étrangers [communiqué de presse IP/25/3007].', 'https://ec.europa.eu/commission/presscorner/detail/fr/ip_25_3007'),
]
R.RESUMES_DOC.update({
    'insp-officiel-2026-concours-externe#1': [
        'Les auteurs retracent la primauté prise par le droit européen de la concurrence\xa0: «\xa0droit émergent\xa0» dans les années 1970-1980, il est devenu dominant, porté par le principe de primauté du droit de l’Union et par les larges pouvoirs que les articles 101 à 109 du TFUE confient à la Commission (sanction des ententes et abus de position dominante, récupération des aides d’État). L’article 173, consacré à la politique industrielle, ne donne en revanche qu’un pouvoir de coordination à la Commission et interdit toute mesure qui entraînerait des distorsions de concurrence\xa0: la politique industrielle est donc subordonnée à la politique de concurrence. Le retrait de la «\xa0concurrence libre et non faussée\xa0» des objectifs de l’Union par le traité de Lisbonne n’y a rien changé, la Cour de justice s’appuyant sur le protocole n°\xa027.',
        'Ce déséquilibre s’explique par l’histoire\xa0: l’Allemagne ordolibérale a défendu les règles de concurrence dès 1956-1957 et lors du règlement 17/62, tandis que la France privilégiait la politique agricole commune\xa0; en 1989 puis en 2004, toute référence à la politique industrielle a été écartée du règlement sur les concentrations. L’affaire Alstom/Siemens, qui opposait la création d’un champion capable d’affronter le chinois CRRC à la protection des consommateurs européens, en est l’illustration récente.',
        'La seconde partie examine l’«\xa0efficiency defence\xa0», qui permet de justifier une pratique ou une concentration par ses gains d’efficience, statiques (économies d’échelle) ou dynamiques (innovation, qualité). Elle existe pour les ententes au titre de l’article 101 §\xa03 du TFUE et, de façon limitée, dans le règlement 139/2004 (considérant 29 et article 2), mais la Commission l’applique de manière très restrictive, au point de la transformer parfois en «\xa0efficiency offence\xa0»\xa0; une fusion interdite en Europe peut être autorisée aux États-Unis. Pour les auteurs, une véritable prise en compte des gains d’efficacité supposerait de modifier le règlement «\xa0Concentrations\xa0».',
    ],
    'insp-officiel-2026-concours-externe#2': [
        'Les auteurs, de l’Institut Veblen, voient dans les rapports Draghi et Letta l’abandon de la pensée ordolibérale au profit d’une politique économique plus active. Le rapport Draghi chiffre le «\xa0décrochage\xa0» européen (un PIB inférieur de 17\xa0% à celui des États-Unis en 2002, de 30\xa0% en 2023) et avance plus de 170 propositions dans dix secteurs\xa0; les auteurs saluent ce diagnostic, mais regrettent qu’il réduise la transition à la décarbonation, s’appuie sur le seul PIB et pousse à la dérégulation au détriment du Pacte vert. Ils soulignent les divisions européennes face à la Chine et aux États-Unis\xa0: l’Allemagne s’est opposée aux droits de douane sur les voitures électriques chinoises, soutenue par la Hongrie, qui a reçu 44\xa0% des investissements directs chinois en Europe en 2023.',
        'Ils passent en revue les instruments de ce nouvel interventionnisme. En politique commerciale, l’Union a renforcé sa défense commerciale (antisubventions, réciprocité dans les marchés publics, anticoercition) et adopté des mesures miroirs, alors qu’elle comptait fin 2023 42 accords préférentiels avec 74 pays, couvrant 46\xa0% de son commerce\xa0; l’accord avec le Mercosur prévoit toutefois un mécanisme de rééquilibrage qui pourrait neutraliser ces mesures. Sur les aides d’État, les assouplissements de la crise énergétique ont permis aux États membres de dépenser 730 milliards d’euros entre mars 2022 et juin 2023, dont près de 50\xa0% par l’Allemagne et 73\xa0% avec la France.',
        'Ils approuvent l’extension des projets importants d’intérêt européen commun (PIIEC), à condition de mieux encadrer leur gouvernance, aujourd’hui opaque et favorable aux grandes entreprises et aux États les plus riches, et de relever leurs exigences environnementales. Ils insistent enfin sur la commande publique, qui représente 15\xa0% du PIB de l’Union, et sur les achats groupés (sur le modèle d’AggregateEU pour le gaz), outils pour façonner la demande, introduire des critères hors prix et préserver l’autonomie dans les secteurs essentiels.',
    ],
    'insp-officiel-2026-concours-externe#3': [
        'Mario Draghi juge la politique de concurrence toujours fondée, mais appelle à l’adapter\u00a0: la concentration et les marges ont augmenté dans le monde, et les marchés numériques, à coûts fixes élevés, tendent à se réduire à quelques entreprises dominantes. Il propose que le contrôle des concentrations tienne davantage compte de l’innovation future, avec une «\u00a0défense fondée sur l’innovation\u00a0» assortie d’engagements d’investissement vérifiables a posteriori, qui ne saurait justifier un surcroît de concentration au profit des entreprises déjà dominantes.',
        'Il recommande aussi de simplifier la coopération entre entreprises (achats groupés de matières premières critiques, normalisation dans la défense), de confier l’appréciation des critères de sécurité et de résilience à un organe distinct pour les secteurs sensibles, de garder un contrôle rigoureux des aides d’État mais de mieux les coordonner par les projets importants d’intérêt européen commun (PIIEC), dont le champ serait élargi, d’approfondir le marché unique des services et de doter de moyens suffisants le règlement sur les marchés numériques et celui sur les subventions étrangères. Il rappelle que plus de 400 mesures d’urgence sur l’énergie et le gaz ont été prises en 2021-2023, au détriment de l’intégration du marché selon l’ACER.',
    ],
    'insp-officiel-2026-concours-externe#4': [
        'La note de l’OCDE montre que la politique de concurrence peut renforcer l’efficacité de la politique industrielle, qui donne ses meilleurs résultats sur des marchés concurrentiels. Le débat porte surtout sur le contrôle des fusions\xa0: doit-il tenir compte des objectifs industriels, au risque d’autoriser des «\xa0champions\xa0» qui faussent la concurrence\xa0? L’interdiction du rachat d’Alstom par Siemens en février 2019, fondée sur le seul critère de concurrence, a ravivé ce débat, après les affaires Aérospatiale-Alenia/de Havilland (interdite en 1991), Boeing/McDonnell Douglas (autorisée sous conditions en 1997) et General Electric/Honeywell (interdite en 2001).',
        'Après Siemens/Alstom, l’Union a publié en 2020 une nouvelle stratégie industrielle sans modifier sa politique de concurrence, les données empiriques ne justifiant pas une politique de champions nationaux\xa0; elle a en revanche adopté en 2022 le règlement relatif aux subventions étrangères. La note constate ensuite la renaissance de la politique industrielle et en tire un rôle accru pour les autorités de concurrence\xa0: au-delà de la répression des pratiques et du contrôle des fusions, elles peuvent conseiller les pouvoirs publics sur le choix et la conception des instruments, signaler les défaillances de marché et chiffrer les coûts des distorsions, faute de quoi la politique industrielle risque de produire des résultats sous-optimaux.',
    ],
    'insp-officiel-2026-concours-externe#5': [
        'La France rappelle que son contrôle des concentrations admet depuis longtemps de compenser une atteinte à la concurrence par des gains d’efficience\xa0: dès la loi du 19 juillet 1977, puis, depuis 2008, à l’article L.\xa0430-6 du code de commerce, l’Autorité de la concurrence apprécie, lors de l’examen approfondi, si l’opération apporte au progrès économique une contribution suffisante pour compenser ses effets\xa0; l’article L.\xa0430-7 lui permet aussi de l’imposer par des prescriptions, ce qu’elle n’a jamais fait. Depuis 2009, l’Autorité est seule compétente, mais elle n’a encore jamais autorisé une opération problématique sur le seul fondement de ces gains.',
        'La jurisprudence du Conseil d’État (Coca-Cola en 1999, Pernod Ricard en 2000, sur le rachat d’Orangina) et les lignes directrices de 2020 fixent trois critères\xa0: des gains quantifiables et vérifiables, propres à l’opération et en partie répercutés aux consommateurs. L’article L.\xa0430-7-1 donne en outre au ministre de l’Économie un pouvoir d’évocation pour des motifs d’intérêt général autres que la concurrence (développement industriel, compétitivité, emploi)\xa0; il ne l’a exercé qu’une fois, en 2018, pour autoriser sans conditions le rachat d’une partie d’Agripole par Cofigeo afin de préserver l’emploi. La note s’inscrit dans la révision des lignes directrices européennes demandée par le rapport Draghi et la boussole pour la compétitivité de janvier 2025.',
    ],
    'insp-officiel-2026-concours-externe#6': [
        'Cet encadré de l’OCDE présente le règlement européen relatif aux subventions étrangères, entré en vigueur le 12 janvier 2023 et appliqué depuis le 12 juillet 2023. Il prévoit trois mécanismes\xa0: la notification préalable des concentrations d’une certaine ampleur bénéficiant de subventions étrangères substantielles (entreprise réalisant au moins 500 millions d’euros de chiffre d’affaires dans l’Union et plus de 50 millions d’euros de subventions étrangères sur trois ans), la déclaration des subventions reçues pour les marchés publics de plus de 250 millions d’euros et des enquêtes d’office de la Commission.',
        'La Commission met en balance les effets négatifs d’une subvention et ses effets positifs, par exemple sur les transitions verte et numérique, selon un critère proche de celui des aides d’État. L’analyse suit quatre étapes\xa0: caractériser la subvention et l’avantage sélectif qu’elle confère, établir la distorsion de concurrence, mettre en balance ses effets, puis fixer les engagements ou mesures correctives.',
    ],
    'insp-officiel-2026-concours-externe#7': [
        'Le 24 septembre 2024, la Commission a autorisé, au titre du règlement sur les subventions étrangères et après une enquête approfondie, la prise de contrôle de PPF Telecom (siège aux Pays-Bas, activités en Bulgarie, Hongrie, Serbie et Slovaquie, plus de 10 millions de clients) par l’opérateur émirati e&, contrôlé par le fonds souverain Emirates Investment Authority (EIA), à l’exclusion des activités tchèques. Elle a constaté que e& et l’EIA avaient reçu des subventions des Émirats, notamment une garantie d’État illimitée et des prêts\xa0; ces subventions n’ont pas faussé le processus d’acquisition (e& était seul soumissionnaire et disposait de fonds propres suffisants), mais auraient pu fausser ensuite la concurrence sur le marché intérieur, par exemple dans les enchères de fréquences ou les acquisitions.',
        'Les engagements, valables dix ans et prolongeables cinq ans, soumettent e& au droit commun des faillites émirati (ce qui supprime la garantie illimitée), interdisent tout financement de l’EIA et d’e& aux activités européennes de PPF, sauf exceptions, et obligent e& à informer la Commission de ses futures acquisitions non notifiables\xa0; un mandataire indépendant en assure le suivi. Il s’agit de la première décision finale prise sur le fondement de ce règlement.',
    ],
    'insp-officiel-2026-concours-externe#8': [
        'Le rapport du Trésor rappelle que le règlement (UE) 2019/452, en vigueur depuis le 11 octobre 2020, organise une coopération entre États membres et Commission sur les investissements directs étrangers soumis à un contrôle national\xa0: États et Commission échangent des informations et peuvent émettre des avis, mais chaque État reste seul décideur. La Commission a proposé le 24 janvier 2024 une révision visant à doter chaque État d’un mécanisme de filtrage, à laquelle la France participe activement.',
        'Selon le quatrième rapport annuel de la Commission (octobre 2024), les flux d’investissements directs étrangers entrant dans l’Union ont reculé en 2023 pour la deuxième année consécutive, mais les demandes d’autorisation sont passées de 1\u202f444 en 2022 à 1\u202f808 en 2023, et 24 États disposaient d’un mécanisme de filtrage. Sept États (France, Allemagne, Italie, Espagne, Autriche, Danemark, Roumanie) représentaient 85\xa0% des notifications\xa0; 56\xa0% des opérations ont été jugées éligibles au contrôle (contre 29\xa0% en 2021) et 10\xa0% des autorisations ont été assorties de conditions.',
    ],
    'insp-officiel-2026-concours-externe#9': [
        'La Commission salue l’accord politique entre le Parlement et le Conseil sur un cadre renforcé de filtrage des investissements étrangers. Le filtrage deviendra obligatoire dans tous les États membres, avec des règles nationales harmonisées et un champ minimal de secteurs sensibles. Il couvrira aussi les investisseurs établis dans l’Union mais contrôlés en dernier ressort par des personnes de pays tiers, ainsi que certaines opérations intra-européennes.',
        'Le texte ajoute des critères communs d’examen, des obligations de transparence et une harmonisation minimale des procédures\u00a0; il s’appliquera dix-huit mois après son entrée en vigueur. Plus de 3\u202f000 opérations ont été examinées au niveau national en 2024. Le communiqué rattache explicitement cette réforme au rapport Draghi de 2024.',
    ],
})


# ------------------------------------------------------------------ INSP 2026, concours interne
INSP_INT_DOCS = [
    ('Commission de l’intelligence artificielle (2024, mars). <em>IA\u00a0: notre ambition pour la France</em> (extraits).', 'https://www.economie.gouv.fr/files/files/directions_services/cge/commission-IA.pdf'),
    ('Aghion, P. (2025, octobre). L’impact économique de l’intelligence artificielle [entretien]. <em>Revue d’économie financière</em>, 159 (extraits).', 'https://doi.org/10.3917/ecofi.159.0029'),
    ('Besson, L., Dozias, A., Faivre, C., Gallezot, C., Gouy-Waz, J. et Vidalenc, B. (2024, avril). Les enjeux économiques de l’intelligence artificielle. <em>Trésor-Éco</em>, 341 (extraits).', 'https://www.tresor.economie.gouv.fr/Articles/2024/04/02/les-enjeux-economiques-de-l-intelligence-artificielle'),
    ('OCDE (2023, 11 juillet). <em>Perspectives de l’emploi de l’OCDE 2023\u00a0: intelligence artificielle et marché du travail</em> (extraits).', 'https://doi.org/10.1787/aae5dba0-fr'),
    ('OCDE (2025, 9 juillet). <em>Perspectives de l’emploi de l’OCDE 2025\u00a0: pouvons-nous surmonter la crise démographique\u00a0?</em> (extraits).', 'https://doi.org/10.1787/79445578-fr'),
    ('Pôle emploi (2023, 15 juin). Les employeurs face à l’intelligence artificielle (extraits).', 'https://www.francetravail.org/statistiques-analyses/entreprises/metiers/les-employeurs-face-a-lintelligence-artificielle.html'),
    ('Acemoglu, D. et Johnson, S. (2023, décembre). Rééquilibrer l’intelligence artificielle. <em>Finances et Développement</em>. FMI (extrait).', 'https://www.imf.org/fr/Publications/fandd/issues/2023/12/Rebalancing-AI-Acemoglu-Johnson'),
    ('Guellec, D. et Ralle, P. (2003). <em>Les nouvelles théories de la croissance</em> (5e éd.). La Découverte (extraits).', 'https://catalogue.bnf.fr/ark:/12148/cb390762331'),
    ('Spence, M. (2024, septembre). L’économie mondiale et les promesses de l’intelligence artificielle. <em>Finances et Développement</em>. FMI.', 'https://www.imf.org/-/media/files/publications/fandd/article/2024/09/spence.pdf'),
]
R.RESUMES_DOC.update({
    'insp-officiel-2026-concours-interne#1': [
        'La Commission de l’intelligence artificielle attend de l’IA des gains de productivité par l’automatisation de tâches\u00a0: une étude américaine relève 25\u00a0% de productivité en plus pour des conseillers clientèle assistés d’une IA générative, et des travaux sur des salariés très qualifiés font état de gains de 25 à 35\u00a0% avec ChatGPT\u00a0; 72\u00a0% des employeurs utilisateurs interrogés par Pôle emploi constatent une amélioration des performances. Par analogie avec les vagues technologiques passées, elle estime que la croissance de la productivité pourrait gagner 0,8 à 1,3 point par an, contre une productivité potentielle française d’environ 0,5\u00a0%, soit 250 à 420 milliards d’euros de PIB supplémentaire à l’horizon 2034.',
        'Ce gain resterait transitoire, sauf si l’IA automatisait aussi la production d’idées. Sur l’emploi, les données de l’INSEE montrent que les entreprises françaises qui adoptent l’IA ont davantage créé d’emplois, surtout de nouveaux postes, mais les professions intermédiaires administratives et commerciales reculent, et la commission signale l’exposition des emplois de bureau et de certaines fonctions d’encadrement.',
    ],
    'insp-officiel-2026-concours-interne#2': [
        'Philippe Aghion observe que les entreprises françaises qui adoptent l’IA sont plus grandes, plus productives et plus qualifiées, et se concentrent dans l’informatique, les activités scientifiques et la vente en ligne. Sans concurrence, le potentiel de croissance de l’IA serait bridé et les grandes entreprises en capteraient l’essentiel\u00a0: la politique de concurrence doit donc s’adapter. L’IA peut accélérer l’innovation en recombinant les idées existantes et en triant les pistes nouvelles. Pour en diffuser les bénéfices sur l’emploi, il préconise d’améliorer l’éducation et d’adopter une flexisécurité à la danoise.',
    ],
    'insp-officiel-2026-concours-interne#3': [
        'Les technologies précédentes (mécanisation, robotisation, informatisation) ont favorisé les plus qualifiés et polarisé le marché du travail au détriment des emplois intermédiaires routiniers. L’IA s’en distingue\u00a0: elle peut se substituer à des tâches cognitives non routinières très qualifiées, comme le diagnostic ou la traduction, même si ces travailleurs sont aussi les mieux placés pour en tirer parti et changer d’emploi. Les leviers proposés portent sur la formation initiale et continue, les compétences socio-comportementales et l’accompagnement des réallocations.',
        'La note met en garde contre la concentration\u00a0: le numérique a profité à quelques entreprises «\u00a0superstars\u00a0», et l’IA pourrait renforcer les acteurs dominants qui contrôlent la puissance de calcul, les données et les talents. La politique de concurrence doit donc arbitrer entre les gains de court terme pour le consommateur et l’innovation de long terme.',
    ],
    'insp-officiel-2026-concours-interne#4': [
        'L’OCDE envisage des effets positifs de l’IA sur l’emploi par un meilleur appariement entre offres et demandes (tri plus rapide, lecture plus large des CV), susceptible d’abaisser le chômage d’équilibre. Dans la finance et l’industrie manufacturière, la majorité des salariés utilisateurs d’IA font état d’une plus grande satisfaction au travail et de meilleures décisions, et estiment que l’IA automatise plus de tâches répétitives qu’elle n’en crée.',
        'La plupart signalent toutefois une intensification du rythme de travail, et les études de cas relèvent des risques d’isolement et des effets contrastés sur la santé. Le rapport souligne que ces résultats ne portent que sur les salariés restés en poste et ne sont donc pas représentatifs de l’ensemble des travailleurs exposés.',
    ],
    'insp-officiel-2026-concours-interne#5': [
        'L’édition 2025 montre que l’ajustement du marché du travail repose surtout sur les jeunes\u00a0: les travailleurs âgés sont surreprésentés dans les métiers en déclin (l’âge moyen augmente dans l’artisanat, dont la demande a baissé de 20\u00a0%), utilisent moins les compétences numériques avancées à métier égal et passent moins souvent vers les emplois verts. Le rapport l’explique par des compétences spécifiques à leur métier, les pertes de salaire en cas de reconversion, l’horizon de carrière plus court, la protection de l’emploi et la discrimination par l’âge.',
        'Il cite des politiques\u00a0: programme australien de transition pour les plus de 45 ans, prise en charge en Lettonie de 90 à 95\u00a0% des frais de formation des seniors peu qualifiés, qualifications fondées sur les compétences en Finlande, dispositif britannique de retour à l’emploi, reconnaissance des acquis aux Pays-Bas et en France.',
    ],
    'insp-officiel-2026-concours-interne#6': [
        'Pôle emploi a interrogé par téléphone, en mai 2023, 3\u202f000 établissements d’au moins dix salariés sur les effets de l’IA. Les employeurs utilisateurs jugent positifs ses effets sur l’évolution des compétences (74\u00a0%), la performance des salariés (72\u00a0%), la santé et la sécurité (66\u00a0%), l’automatisation des tâches fastidieuses (63\u00a0%), la relation client (58\u00a0%) et le risque d’erreur (51\u00a0%)\u00a0; 40\u00a0% citent une baisse du coût du travail, 9\u00a0% un effet négatif sur ce point.',
    ],
    'insp-officiel-2026-concours-interne#7': [
        'Daron Acemoglu et Simon Johnson estiment que, sur sa trajectoire actuelle, l’IA risque d’accroître les inégalités dans les pays avancés sans créer plus d’emplois qu’elle n’en détruit, pour un effet modeste sur la croissance et des conséquences potentiellement néfastes pour les pays à revenu faible ou intermédiaire. Ils proposent d’orienter l’IA vers la complémentarité avec le travail plutôt que vers son remplacement, par cinq leviers\u00a0: réformer les modèles économiques (droits sur les données, taxation de la publicité numérique, concurrence), taxer travail et capital de façon plus symétrique, donner voix aux salariés et encadrer les usages non éprouvés de l’IA en gestion des ressources humaines et en surveillance, financer la recherche sur l’IA complémentaire de l’humain et développer l’expertise publique.',
    ],
    'insp-officiel-2026-concours-interne#8': [
        'Dans la théorie néoclassique, le progrès technique est exogène et l’accumulation du capital est la seule source explicite de croissance. Les modèles de croissance endogène en ajoutent plusieurs\u00a0: capital physique, capital public, capital humain, apprentissage par la pratique, division du travail et recherche-développement. La technologie est largement un bien non rival, au coût marginal de reproduction faible, tandis que le rendement du capital humain est surtout privé\u00a0; infrastructures publiques et éducation soutiennent la croissance privée. Les auteurs soulignent que ces sources peuvent être substituables ou complémentaires, ce qui compte pour la politique économique, alors que les modèles les traitent souvent séparément.',
    ],
    'insp-officiel-2026-concours-interne#9': [
        'Michael Spence voit dans l’IA le moyen d’inverser le ralentissement de la productivité, frein majeur depuis la crise financière, avec des effets visibles probablement d’ici la fin de la décennie. Trois forces dessinent les perspectives\u00a0: les chocs (pandémie, géopolitique, coût des relocalisations), les tendances longues (vieillissement, pénuries de main-d’œuvre, dette élevée) et les technologies numériques, biomédicales et vertes.',
        'Technologie à usage général, l’IA doit selon lui être pensée comme une collaboration entre l’humain et la machine, sans tomber dans le «\u00a0piège de Turing\u00a0» de l’automatisation intégrale\u00a0; les emplois intermédiaires seront les plus touchés et les métiers se transformeront plus qu’ils ne disparaîtront. Il recommande de diffuser l’IA dans tous les secteurs, PME et services publics compris, de stimuler la concurrence et la reconversion, et pointe le retard européen en financement de la recherche, puissance de calcul et intégration du marché.',
    ],
})


# ------------------------------------------------------------------ INSP 2026, troisième concours
INSP_3_DOCS = [
    ('Loi n°\u00a02014-856 du 31 juillet 2014 relative à l’économie sociale et solidaire, dite loi Hamon (version en vigueur au 5 janvier 2026). Légifrance (extrait).',
     'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000029313296'),
    ('Baaklini, N. et Millard, E. (2025, octobre). L’économie sociale et solidaire\u00a0: une réponse aux enjeux démocratiques, sociaux et environnementaux\u00a0? <em>Trésor-Éco</em>, 372 (extraits).', 'https://www.tresor.economie.gouv.fr/Articles/2025/10/23/l-economie-sociale-et-solidaire-une-reponse-aux-enjeux-democratiques-sociaux-et-environnementaux'),
    ('Cour des comptes (2025, septembre). <em>Les soutiens publics à l’économie sociale et solidaire 2018-2024</em> (extraits).', 'https://www.ccomptes.fr/sites/default/files/2025-09/20250918-Soutiens-publics-a-economie-sociale-et-solidaire.pdf'),
    ('Observatoire national de l’ESS (2023, novembre). Améliorer la connaissance statistique des données comptables et financières des entreprises de l’ESS. ESS France (extraits).', 'https://www.ess-france.org/system/files/2023-12/FINAL_ONESS_etude_compta_2023.pdf'),
    ('Banque de France (2025, mars). La finance solidaire (extraits).', 'https://www.banque-france.fr/system/files/2025-04/mda_finance-solidaire-VF.pdf'),
    ('Inspection générale des finances (2023, octobre). Évaluation des réductions d’impôt sur le revenu Madelin [rapport] (extrait).', 'https://www.vie-publique.fr/files/rapport/pdf/293818.pdf'),
    ('Opération Milliard (2024, février). <em>Le Grand Recueil</em> (extraits).', 'https://avise.org/sites/default/files/media/document/Grand-Recueil_VF.pdf'),
    ('Charnacé, N. et Loiseau, R. (2024, janvier). Dons et mécénat de 2011 à 2021. <em>DGFiP Analyses</em> (extraits).', 'https://www.impots.gouv.fr/dgfip-analyses-dons-et-mecenat-de-2011-2021'),
    ('Fack, G., Landais, C. et Myczkowski, A. (2018, octobre). <em>Biens publics, charité privée\u00a0: comment l’État peut-il réguler le charity business\u00a0?</em> Éditions Rue d’Ulm, collection du Cepremap (extraits).',
     'https://econ.lse.ac.uk/staff/clandais/cgi-bin/Articles/CEP48-BiensPublics.pdf'),
]
R.RESUMES_DOC.update({
    'insp-officiel-2026-troisième-concours#1': [
        'La loi du 31 juillet 2014, dite loi Hamon, définit l’économie sociale et solidaire par trois conditions cumulatives\xa0: un but autre que le seul partage des bénéfices, une gouvernance démocratique et une gestion qui consacre majoritairement les bénéfices au maintien ou au développement de l’activité, avec des réserves obligatoires impartageables. Elle y inclut les coopératives, mutuelles, fondations et associations, ainsi que les sociétés commerciales qui respectent ces principes, recherchent une utilité sociale et affectent au moins 20\xa0% de leurs bénéfices à un fonds de développement et au moins 50\xa0% au report bénéficiaire et aux réserves.',
        'L’article 2, modifié en février 2025, définit l’utilité sociale par cinq objectifs\xa0: soutenir les personnes fragiles, préserver le lien social et la cohésion territoriale, contribuer à l’éducation à la citoyenneté, concourir au développement durable, à la transition énergétique, à la promotion culturelle ou à la solidarité internationale lorsque cela produit aussi un impact social, et préserver les monuments historiques et sites protégés.',
    ],
    'insp-officiel-2026-troisième-concours#2': [
        'La note du Trésor présente l’ESS comme un mode d’entreprendre né au XIXe siècle, qui réunit associations, coopératives, mutuelles, fondations et sociétés commerciales de l’ESS autour d’une gouvernance démocratique, de l’utilité sociale et du réinvestissement des bénéfices. La loi de 2014 lui a donné une définition légale, renforcé le Conseil supérieur de l’ESS et les chambres régionales, et permis à l’INSEE et à la Banque de France d’en assurer le suivi statistique.',
        'En 2019, l’ESS employait près de 2,6 millions de salariés, soit 10,2\xa0% de l’emploi total et 13,6\xa0% de l’emploi salarié privé, dans 149\u202f752 unités légales employeuses, surtout dans l’action sociale (39,4\xa0% des effectifs), l’enseignement et la finance\xa0; elle pèse jusqu’à 15 à 25\xa0% de l’emploi dans certains départements ruraux et mobilise 22 millions de bénévoles. Elle concentre 73\xa0% des établissements de l’insertion par l’activité économique et utilise massivement les contrats aidés, qui jouent un rôle contracyclique en période de crise mais refluent depuis 2021 (95\u202f700 entrées en 2023, soit 48\xa0% de moins qu’en 2021).',
    ],
    'insp-officiel-2026-troisième-concours#3': [
        'La Cour des comptes constate que l’État a réussi à orienter des financements privés vers l’ESS, notamment par les fonds solidaires «\xa090-10\xa0» de l’épargne salariale et, depuis 2022, de l’assurance vie. L’épargne solidaire a presque doublé depuis 2019 pour atteindre 27,5 milliards d’euros fin 2023, soit 0,5\xa0% de l’épargne financière des ménages\xa0; elle provient pour 56\xa0% de l’épargne salariale, tandis que les contrats d’assurance vie solidaires (3,9 milliards d’euros) ne représentent que 0,2\xa0% des encours de l’assurance vie.',
        'Les dons aux entreprises de l’ESS proposés aux détenteurs de livrets de développement durable et solidaire depuis 2020 n’ont atteint que 2 millions d’euros en 2023, pour 149 milliards d’euros d’encours, et seuls 22\xa0% des Français connaissent l’épargne solidaire. La réduction d’impôt Madelin, bonifiée à 25\xa0% pour les entreprises solidaires d’utilité sociale, a attiré environ 60 millions d’euros d’investissements en 2021, dont la moitié vers cinq entreprises, surtout dans l’immobilier.',
    ],
    'insp-officiel-2026-troisième-concours#4': [
        'L’Observatoire national de l’ESS cherche à combler les lacunes statistiques sur les comptes des entreprises du secteur. Parmi les entreprises cotées par la Banque de France, celles de l’ESS font moins souvent défaut à trois ans (1,19\u00a0% contre 2,09\u00a0%). Environ 865 structures de l’ESS, surtout des associations, ont connu une procédure collective en 2019. Leur rentabilité est plus faible (taux de marge médian de 14,3\u00a0% contre 18,5\u00a0%\u00a0; environ 5\u00a0% pour les associations), et les associations, peu présentes parmi les entreprises cotées, restent mal couvertes par la statistique publique.',
    ],
    'insp-officiel-2026-troisième-concours#5': [
        'La Banque de France définit la finance solidaire comme l’orientation de capitaux vers des projets socialement utiles que la finance classique ne financerait pas, le rendement financier n’étant pas la priorité. Elle passe par l’épargne (livrets et produits de partage, fonds solidaires de l’assurance vie et de l’épargne salariale) ou par l’investissement direct (dons, prêts, microcrédit, capital), ainsi que par le financement participatif. Le label Finansol, créé en 1997, en identifie les produits.',
    ],
    'insp-officiel-2026-troisième-concours#6': [
        'L’Inspection générale des finances distingue, d’après une étude de FAIR (Finansol), quatre profils d’investisseurs dans les entreprises de l’ESS\xa0: le donateur ponctuel, qui investit une fois pour soutenir un projet\xa0; le donateur diversifié, qui inscrit cet investissement dans son budget annuel\xa0; l’épargnant solidaire, engagé à long terme et attentif à la gouvernance\xa0; l’investisseur solidaire, qui regarde la nature du projet, la sécurité du placement, la rentabilité et la fiscalité. Tous sont sensibles, à des degrés divers, à la finalité du projet, à la transparence, au couple risque-rentabilité et à l’incitation fiscale, qui augmente les montants investis.',
    ],
    'insp-officiel-2026-troisième-concours#7': [
        'L’enquête d’Opération Milliard auprès de 510 structures de la transition juste évalue leurs besoins de financement à 1,4 milliard d’euros sur cinq ans, la trésorerie et les fonds propres préoccupant la plupart d’entre elles. Les freins tiennent à des critères d’investisseurs inadaptés, au faible attrait d’une gouvernance à lucrativité limitée, au manque de financement de l’innovation sociale et de la consolidation des structures, à la baisse des subventions et à la charge administrative. L’initiative vise à mobiliser un milliard d’euros par de nouveaux fonds dédiés.',
    ],
    'insp-officiel-2026-troisième-concours#8': [
        'L’étude de la DGFiP rappelle que les dons des particuliers ouvrent droit à une réduction d’impôt sur le revenu de 66\xa0% dans la limite de 20\xa0% du revenu imposable, et de 75\xa0% pour les organismes d’aide aux personnes en difficulté\xa0; les dons des entreprises donnent droit à une réduction de 60\xa0% (40\xa0% au-delà de 2 millions d’euros), plafonnée à 5\xa0‰ du chiffre d’affaires ou 20\u202f000 euros. Le mécénat peut aussi prendre la forme de dons en nature ou de mécénat de compétences.',
        'Entre 2011 et 2021, les dons déclarés sont passés de 3,3 à 5,9 milliards d’euros (+79\xa0%) et les réductions d’impôt correspondantes de 1,9 à 3,0 milliards. En 2021, 5,2 millions de foyers fiscaux et plus de 109\u202f000 entreprises ont déclaré des dons\xa0; le nombre d’entreprises donatrices a plus que triplé depuis 2011, quand celui des foyers est resté à peu près stable.',
    ],
    'insp-officiel-2026-troisième-concours#9': [
        'Les auteurs comparent la générosité selon les pays\xa0: la part des dons déclarés dans le revenu reste bien plus faible en France qu’aux États-Unis, y compris pour les 10\xa0% de ménages les plus aisés. Les études récentes, fondées sur des données de panel, situent l’élasticité-prix des dons entre 0,5 et 1 aux États-Unis, mais seulement entre 0,2 et 0,5 en France\xa0: la hausse du taux de réduction d’impôt de 50 à 66\xa0% en 2003 puis 2005 n’a guère infléchi la tendance des dons. Ils en concluent que la subvention des dons par l’impôt sur le revenu est trop élevée si l’élasticité reste aussi faible.',
        'Ils montrent enfin que la présentation de l’aide compte\xa0: à coût égal pour l’État, un abondement versé directement à l’association (comme le Gift Aid britannique) suscite davantage de dons qu’une réduction d’impôt, les individus donnant 1,2 à 2 fois plus en laboratoire selon Eckel et Grossman, d’autant que les contribuables ignorent souvent les changements fiscaux.',
    ],
})


# ------------------------------------------------------------------ DGCCRF 2022 et 2023, option économie, question n° 2 (22/12/2026)
DGCCRF_ECO_DOCS = {
    'dgccrf-officiel-2022': [('Créti, A. (2021, 15 octobre). « Il est fallacieux de reprocher au marché la hausse actuelle des prix de l’électricité ». <em>Le Monde</em>.',
                              'https://www.lemonde.fr/idees/article/2021/10/15/il-est-fallacieux-de-reprocher-au-marche-la-hausse-actuelle-des-prix-de-l-electricite_6098518_3232.html')],
    'dgccrf-officiel-2023': [('Fouquet, C. (2022, 8 novembre). L’envolée des importations d’électricité fait plonger le déficit commercial de la France. <em>Les Échos</em>.',
                              'https://www.lesechos.fr/economie-france/conjoncture/lenvolee-des-importations-denergie-fait-plonger-le-deficit-commercial-de-la-france-1876809')],
}
R.RESUMES_DOC.update({
    'dgccrf-officiel-2022#s2-1': [
        'L’économiste Anna Créti répond à une question simple\u00a0: pourquoi l’ouverture à la concurrence n’a-t-elle pas fait baisser le prix de l’électricité\u00a0? Elle rappelle que la directive de 1996 visait la liberté de choix du fournisseur, l’accès équitable aux réseaux et la sécurité d’approvisionnement, et qu’aucun texte ne promettait de baisse des prix. La production et la fourniture sont ouvertes à la concurrence, tandis que le transport et la distribution restent régulés.',
        'La construction de ce marché est difficile. L’électricité ne se stocke pas, elle est nécessaire à tout instant et les réseaux ont été conçus dans un cadre national, avec des choix techniques différents\u00a0: nucléaire en France, charbon en Allemagne, gaz en Espagne et en Italie, hydraulique en Suède. Depuis les années 2000 s’ajoute l’objectif de décarbonation, par le développement des énergies renouvelables et le marché des permis d’émission.',
        'Le prix de gros se forme en bourse selon l’ordre de mérite. Les centrales sont appelées de la moins chère à la plus chère, et la dernière nécessaire, dite marginale, fixe le prix de toutes. C’est souvent une centrale à gaz, qui supporte aussi le coût des permis d’émission. Le nucléaire français et l’hydraulique suédois, reliés à ces bourses, ne peuvent donc pas empêcher la hausse. Le prix payé par les ménages comprend d’autres éléments\u00a0: la fourniture d’énergie en représente 35\u00a0%, les taxes 33\u00a0% et l’acheminement 32\u00a0%.',
        'L’auteure conclut que la hausse de 2021, due à la reprise économique et au renchérissement du gaz, ne révèle pas une défaillance du marché\u00a0: celui-ci transmet l’état réel de l’offre et de la demande, et aucun comportement anticoncurrentiel n’est démontré. Elle admet que le consommateur, qui n’a pas de substitut à ce bien essentiel, en supporte la charge plus que les industriels, mieux placés pour négocier.',
    ],
    'dgccrf-officiel-2023#s2-1': [
        'L’article commente les chiffres des Douanes pour septembre 2022. Le déficit mensuel atteint 16,8\u00a0milliards d’euros, après 15,9\u00a0milliards en août, et le déficit du troisième trimestre 47,6\u00a0milliards, soit 7,3\u00a0milliards de plus qu’au trimestre précédent. Il se creuse pour le septième trimestre de suite. Sur douze mois, il avoisine 150\u00a0milliards, alors que le Gouvernement en prévoyait 156 pour l’année entière et qu’il s’élevait à 85\u00a0milliards en 2021, déjà un record.',
        'L’énergie explique la moitié de la hausse des importations, qui atteignent 207,5\u00a0milliards sur le trimestre. Contrairement aux mois précédents, l’électricité en est la première cause\u00a0: ses achats augmentent de 178\u00a0%, et son solde devient déficitaire de 4,8\u00a0milliards. L’arrêt de plus de la moitié des réacteurs, pour entretien ou à cause de problèmes de corrosion, se conjugue avec la hausse du prix du gaz sur le marché européen. Les achats de produits manufacturés progressent aussi, notamment dans l’automobile.',
        'Le journaliste relève un signe favorable. Les exportations augmentent de 5,1\u00a0% sur le trimestre, à 153,1\u00a0milliards d’euros, plus vite que celles des voisins allemands, espagnols et italiens. L’aéronautique et l’automobile portent ce mouvement, et les ventes agricoles atteignent un niveau record grâce au cours élevé du blé. Il rappelle enfin que la France est en déficit depuis dix-neuf ans, et que la dépréciation de l’euro et le ralentissement du commerce mondial s’ajoutent à la facture énergétique.',
    ],
})


MISES = {
    'insp-officiel-2026-concours-externe': [
        'Adjoint(e) au chef de bureau chargé des enjeux de concurrence à la Direction générale du Trésor, vous êtes chargé(e) de rédiger une note opérationnelle à destination du cabinet du ministre de l’Économie, des Finances et de la Souveraineté industrielle, énergétique et numérique, en vue d’un entretien du ministre avec la commissaire européenne chargée de la politique de concurrence, en marge d’un sommet européen.',
        'Votre note doit\u00a0: rappeler la justification et le cadre de mise en œuvre de la politique de concurrence au sein de l’Union européenne\u00a0; expliciter les tensions existant entre la politique de concurrence, d’une part, et les politiques industrielles et de souveraineté, d’autre part\u00a0; montrer comment ces politiques peuvent être réconciliées à l’aide de moyens déjà en place et d’évolutions que vous recommanderez.',
        'Il ne vous est pas demandé d’éléments de langage pour le ministre.',
    ],
    'insp-officiel-2026-concours-interne': [
        'Vous êtes chargé(e) de mission auprès du Haut-Commissaire à la Stratégie et au Plan qui vous demande de rédiger une note opérationnelle analysant les conséquences potentielles de l’intelligence artificielle sur l’emploi.',
        'Cette note présentera également de façon argumentée les leviers de politique économique permettant d’accompagner ces effets.',
    ],
    'insp-officiel-2026-troisième-concours': [
        'Nous sommes au premier trimestre 2026. Très prochainement, la France publiera sa stratégie nationale de l’économie sociale et solidaire à l’horizon 2035. Cette stratégie intégrera un volet financement et des mécanismes de suivi pour mesurer son impact dans la durée. Des consultations nationales, régionales et citoyennes ont été lancées dans ce cadre par l’État.',
        'Vous êtes chef(fe) du bureau de l’économie sociale et solidaire et de l’investissement à impact, au sein de la Direction générale du Trésor. Il vous est demandé de rédiger, à l’attention du ou de la ministre chargé(e) de l’économie sociale et solidaire, une note opérationnelle sur le financement privé des entités de l’économie sociale et solidaire. Elle comportera des propositions visant à le renforcer et sur cette base, en annexe, un plan d’action succinct.',
    ],
}

# ------------------------------------------------------------------ Police 2024, 2025 et 2026 : images des documents
def _fig(nom, alt, legende):
    return (f'<figure class="ann-figure"><img src="../assets/img/annales/{nom}" alt="{alt}" loading="lazy">'
            f'<figcaption>{legende}</figcaption></figure>')


_LIG = lambda n, t, v: ('<tr><th scope="row">' + n + ' · ' + t + '</th>' + ''.join(f'<td>{x}</td>' for x in v) + '</tr>')
POLICE_ENONCES = {
    ('police-officiel-2024', '3'): (
        '<p>La figure ci-dessous est extraite d’un rapport de la DARES (direction de l’animation de la recherche, des études et des statistiques) '
        'sur <em>Les métiers en 2030</em>. Elle présente les métiers où les déséquilibres sont les plus importants entre besoins de recrutements '
        'et arrivées de jeunes diplômés.</p>'
        + _fig('police-2024-metiers-2030.png',
               'Diagramme en barres : créations nettes d’emploi, départs en fin de carrière, jeunes débutants et déséquilibre potentiel par métier entre 2019 et 2030. '
               'Aides à domicile : 98 000 créations nettes, 207 000 départs, 81 000 jeunes débutants.',
               'Document du sujet : France Stratégie et Direction de l’animation de la recherche, des études et des statistiques (2022), <em>Les métiers en 2030</em>, figure D, scénario de référence, France métropolitaine.')),
    ('police-officiel-2025', '3'): (
        _fig('police-2025-raisonnement-marge.svg',
             'Courbes de coût marginal (1), de coût moyen (2), de recette marginale (3) et de recette moyenne (4) pour une production de 1 000 à 10 000 pièces',
             'Document du sujet (« document d’auteur »).')
        + '<div class="tableau"><table><thead><tr><th>Production (Kpièces)</th>' + ''.join(f'<th>{i}</th>' for i in range(1, 11)) + '</tr></thead><tbody>'
        + _LIG('1', 'coût marginal', [100, 60, 40, 20, 40, 60, 100, '', '', '']) + _LIG('2', 'coût moyen', [100, 75, 60, 45, 37, 35, 45, 60, 75, 100])
        + _LIG('3', 'recette marginale', [140, 125, 110, 95, 80, 65, 50, 35, 20, 5]) + _LIG('4', 'recette moyenne', [140, 130, 120, 110, 100, 90, 80, 70, 60, 50])
        + '</tbody></table></div><p>Note de lecture\u00a0: pour 1\u202f000 pièces produites, le coût moyen de production s’établit à 100\u202f000\u00a0€. '
        '1\u00a0Kpièces = 1\u202f000 pièces et 1\u00a0K€ = 1\u202f000\u00a0€.</p>'),
    ('police-officiel-2026', '3'): _fig(
        'police-2026-inflation-bce.svg',
        'Taux d’inflation annuel de la zone euro et taux directeur de la BCE de 2011 à 2024 : inflation de 10,6 % en octobre 2022 et de 2,6 % en mai 2024, taux directeur porté de 0 à 4,5 % puis abaissé à 4,25 % le 12 juin 2024',
        'Document du sujet\u00a0: Brief.eco avec François Prosper, d’après la Banque centrale européenne.'),
    ('police-officiel-2026', '4'): _fig(
        'police-2026-dette-publique.svg',
        'Dette publique de la France de 2000 à 2024, en pourcentage du PIB et en milliards d’euros : environ 60 % du PIB en 2000, 113,7 % et 3 303 milliards d’euros au troisième trimestre 2024',
        'Document du sujet\u00a0: Veracash, d’après la Banque de France, la DGFiP et l’INSEE.'),
}
POLICE_TITRES = {   # libellés exacts des sujets
    ('police-officiel-2024', '4'): 'Dans les dernières décennies, les grandes entreprises ont externalisé différentes fonctions. Quelles sont les logiques de ces stratégies\u00a0?',
    ('police-officiel-2026', '3'): 'Décrivez l’évolution de l’inflation et du taux directeur de la BCE sur la période et discutez des effets possibles sur la croissance et l’emploi en zone euro',
}


def police(d):
    for e in d['epreuves']:
        for s in e['sujets']:
            cle = (e['id'], str(s['n']))
            if cle in POLICE_ENONCES:
                s['enonce'] = POLICE_ENONCES[cle]
            if cle in POLICE_TITRES:
                s['titre'] = POLICE_TITRES[cle]


def _gea():
    import annales_reprise_gea_off as gea
    out = {}
    for an, docs in gea.DOCS.items():
        out[f'dgccrf-gea-officiel-{an}'] = docs
        for j, (_, _, res) in enumerate(docs, 1):
            R.RESUMES_DOC[f'dgccrf-gea-officiel-{an}#s1-{j}'] = res
    return out


GEA_DOCS = {}


def appliquer(d):
    """Ajoute les dossiers aux épreuves ; renvoie le nombre de documents ajoutés."""
    n = 0
    GEA_DOCS.update(_gea())
    police(d)
    for e in d['epreuves']:
        if e['id'] == 'dgccrf-gea-officiel-2026':
            s1, s2 = e['sujets'][0], e['sujets'][1]
            s1['points'], s2['points'] = '12', '8'
            s1['titre'] = 'En vous appuyant sur les articles ci-après (documents 1 à 3), vous présenterez les différentes formes de croissance externe'
            s2['titre'] = 'La politique de prix\u00a0: stratégies, fixation des prix de vente et des marges en 2025 (sans document)'
            s1['support'] = {'mots': [], 'docs': [_doc(j, r, l) for j, (r, l) in enumerate(DGCCRF_DOCS, 1)]}
            n += len(DGCCRF_DOCS)
        if e['id'] in GEA_DOCS:
            e['sujets'][0]['support'] = {'mots': [], 'docs': [_doc(j, r, l) for j, (r, l, _) in enumerate(GEA_DOCS[e['id']], 1)]}
            n += len(GEA_DOCS[e['id']])
        if e['id'] in DGCCRF_ECO_DOCS:
            docs_ = DGCCRF_ECO_DOCS[e['id']]
            e['sujets'][1]['support'] = {'mots': [], 'docs': [_doc(j, r, l) for j, (r, l) in enumerate(docs_, 1)]}
            n += len(docs_)
        for ident, docs in (('insp-officiel-2026-concours-externe', INSP_EXT_DOCS),
                            ('insp-officiel-2026-concours-interne', INSP_INT_DOCS),
                            ('insp-officiel-2026-troisième-concours', INSP_3_DOCS)):
            if e['id'] == ident:
                e['documents'] = [_doc(k, r, l) for k, (r, l) in enumerate(docs, 1)]
                e['mise'] = MISES[ident]
                e['consigne'] = list(MISES[ident])
                n += len(docs)
    return n

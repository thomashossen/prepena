"""Corrigés DGCCRF (économie et gestion) : une référence à un article de droit dans chaque paragraphe
(demande de l'auteur du 19/12/2026 : « il faut aussi dans chaque paragraphe une référence à un article de loi en
plus (y a du droit !) »).

DROIT[clef du corrigé repris] = {indice du paragraphe : phrase ajoutée à la fin du paragraphe}. Les indices sont
ceux des paragraphes du corrigé après tous les autres renforts ; un indice absent ou un paragraphe trop court
arrête la construction, rien n'est ajouté en silence. La référence est intégrée à la phrase, jamais entre
parenthèses."""
import annales_reprise as R
import droit_sources

DROIT = {
    'dgccrf|pourquoi la france sest elle desindustrialisee': {
        0: "L’article 173 du traité sur le fonctionnement de l’Union européenne fait d’ailleurs de la compétitivité de l’industrie un objectif commun de l’Union et des États membres.",
        2: "Le droit en tire les conséquences : l’article L. 1233-3 du code du travail range les mutations technologiques et la réorganisation nécessaire à la sauvegarde de la compétitivité parmi les motifs économiques de licenciement.",
        4: "La loi encadre les conséquences sociales de ces suppressions d’emplois : l’article L. 1233-61 du code du travail impose un plan de sauvegarde de l’emploi aux entreprises d’au moins cinquante salariés qui envisagent au moins dix licenciements sur trente jours.",
        6: "Ces activités confiées à des prestataires relèvent souvent de la loi n° 75-1334 du 31 décembre 1975, dont l’article 1er définit la sous-traitance comme l’opération par laquelle un entrepreneur confie à un autre l’exécution de tout ou partie d’un contrat.",
        8: "Les aides mobilisées à cette fin restent encadrées par l’article 107 du traité sur le fonctionnement de l’Union européenne, qui déclare incompatibles avec le marché intérieur les aides d’État faussant la concurrence, sauf dérogations.",
        10: "Le plancher de ce coût est le salaire minimum, dont l’article L. 3231-8 du code du travail garantit une progression annuelle au moins égale à la moitié de celle du pouvoir d’achat du salaire horaire moyen des ouvriers et des employés.",
        12: "Le crédit d’impôt recherche, prévu à l’article 244 quater B du code général des impôts, complète ces outils en soutenant la compétitivité hors coût.",
        13: "La loi n° 2023-973 du 23 octobre 2023 relative à l’industrie verte traduit cette orientation, en accélérant notamment les procédures d’implantation des sites industriels.",
    },
    'dgccrf|lefficacite de la politique monetaire en europe': {
        0: "L’article 127 du traité sur le fonctionnement de l’Union européenne assigne au Système européen de banques centrales l’objectif principal de maintenir la stabilité des prix.",
        4: "Ces achats de titres sur le marché secondaire respectent l’article 123 du même traité, qui interdit à la BCE d’acquérir directement des titres de dette auprès des États.",
        6: "Cette indépendance est garantie par l’article 130 du traité sur le fonctionnement de l’Union européenne, qui interdit à la BCE et aux banques centrales nationales de solliciter ou d’accepter des instructions des gouvernements.",
        8: "L’article 119 du même traité fait des prix stables et des finances publiques saines des principes directeurs communs à la politique monétaire et aux politiques économiques.",
        10: "Le cadre budgétaire commun repose sur l’article 126 du traité sur le fonctionnement de l’Union européenne, qui impose aux États membres d’éviter les déficits publics excessifs.",
        12: "Sans préjudice de la stabilité des prix, l’article 127 du traité invite toutefois le Système européen de banques centrales à apporter son soutien aux politiques économiques générales de l’Union.",
        13: "L’article 121 du traité organise cette coordination, en faisant des politiques économiques des États membres une question d’intérêt commun.",
    },
    'dgccrf|les enjeux economiques du commerce entre lunion europeenne et la chine': {
        0: "La politique commerciale relève de la compétence exclusive de l’Union, en vertu des articles 3 et 207 du traité sur le fonctionnement de l’Union européenne.",
        2: "L’article 206 du même traité assigne d’ailleurs à l’Union l’objectif de contribuer à la suppression progressive des restrictions aux échanges internationaux.",
        4: "Ces importations sont soumises au tarif douanier commun et au code des douanes de l’Union, établi par le règlement (UE) n° 952/2013.",
        6: "Le Fonds européen d’ajustement à la mondialisation, régi par le règlement (UE) 2021/691, cofinance l’accompagnement des salariés licenciés à la suite de restructurations.",
        8: "Pour s’en protéger, l’Union dispose du règlement (UE) 2016/1037 relatif à la défense contre les importations qui font l’objet de subventions.",
        10: "Les droits compensateurs sur les véhicules électriques chinois reposent sur ce règlement (UE) 2016/1037, et le règlement (UE) 2022/2560 vise les subventions étrangères qui faussent le marché intérieur.",
        12: "Le règlement (UE) 2024/1252 sur les matières premières critiques fixe ainsi l’objectif qu’aucun pays tiers ne fournisse plus de 65 % de la consommation de l’Union pour chaque matière première stratégique.",
        13: "Le règlement (UE) 2023/2675 relatif à la protection contre la coercition économique complète cet arsenal, en permettant de riposter aux pressions d’un pays tiers.",
    },
    'dgccrf|les inegalites sont elles un obstacle a la croissance': {
        0: "L’article 13 de la Déclaration des droits de l’homme et du citoyen de 1789 veut que la contribution commune soit également répartie entre tous les citoyens, en raison de leurs facultés.",
        2: "L’article 197 du code général des impôts organise cette progressivité, avec un barème de l’impôt sur le revenu dont le taux marginal atteint 45 %.",
        4: "Le prélèvement forfaitaire de 12,8 % sur les revenus du capital, prévu à l’article 200 A du code général des impôts, illustre le choix d’alléger la taxation de l’épargne.",
        6: "Le revenu de solidarité active tient compte de cet arbitrage : l’article L. 262-1 du code de l’action sociale et des familles lui assigne à la fois d’assurer des moyens convenables d’existence et de favoriser l’insertion sociale et professionnelle.",
        8: "Le onzième alinéa du préambule de la Constitution de 1946 garantit d’ailleurs à tous la protection de la santé, la sécurité matérielle, le repos et les loisirs.",
        10: "L’article L. 111-1 du code de l’éducation fait de l’éducation la première priorité nationale et charge le service public de l’éducation de contribuer à l’égalité des chances.",
        12: "La contribution exceptionnelle sur les hauts revenus, prévue à l’article 223 sexies du code général des impôts, prolonge cette progressivité au sommet de la distribution.",
        13: "Le treizième alinéa du préambule de 1946 garantit l’égal accès de l’enfant et de l’adulte à l’instruction et à la formation professionnelle.",
    },
    'dgccrf|le low cost est il un modele economique viable': {
        0: "Cette libéralisation a été parachevée par le règlement (CEE) n° 2408/92, qui a ouvert aux transporteurs communautaires l’accès aux liaisons intracommunautaires, remplacé depuis par le règlement (CE) n° 1008/2008.",
        2: "Le règlement (CE) n° 1008/2008 consacre la liberté tarifaire des transporteurs aériens, tout en exigeant que le prix affiché inclue les taxes et frais inévitables.",
        4: "Le règlement (CE) n° 261/2004 impose en outre aux compagnies, même à bas coût, d’indemniser les passagers en cas d’annulation ou de retard important.",
        5: "L’article L. 121-2 du code de la consommation sanctionne à cet égard les pratiques commerciales trompeuses, comme un prix d’appel qui masquerait des suppléments obligatoires.",
    },
    'dgccrf|existe t il une taille optimale dentreprise': {
        0: "Ces catégories sont définies par l’article 51 de la loi n° 2008-776 du 4 août 2008 de modernisation de l’économie et par son décret d’application n° 2008-1354.",
        2: "Le droit encadre cette croissance : l’article L. 430-2 du code de commerce soumet au contrôle de l’Autorité de la concurrence, dans sa rédaction en vigueur depuis le 29 novembre 2026, les concentrations dont les parties réalisent ensemble plus de 250 millions d’euros de chiffre d’affaires mondial, dont au moins 80 millions d’euros en France pour deux d’entre elles.",
        4: "Les seuils sociaux pèsent aussi sur la taille : l’article L. 2311-2 du code du travail impose un comité social et économique à partir de onze salariés, et la loi PACTE de 2019 a regroupé la plupart des seuils à onze, cinquante et deux cent cinquante salariés.",
        5: "L’article L. 420-2 du code de commerce prohibe d’ailleurs l’abus de position dominante, ce qui borne les avantages qu’une entreprise peut tirer de sa taille.",
    },
    'dgccrf|emmanuel macron met la valeur travail au centre de son action 7 points': {
        0: "L’article L. 5422-1 du code du travail réserve l’allocation d’assurance aux personnes involontairement privées d’emploi, aptes au travail, à la recherche d’un emploi et justifiant d’une durée minimale d’activité.",
        2: "Le décret n° 2023-33 du 26 janvier 2023 a ainsi introduit la modulation de la durée d’indemnisation selon la conjoncture, réduite de 25 % lorsque le chômage est bas.",
        4: "L’article L. 5411-6-1 du code du travail encadre d’ailleurs l’offre raisonnable d’emploi, définie par la nature et les caractéristiques de l’emploi recherché, la zone géographique privilégiée et le salaire attendu.",
        5: "La loi n° 2023-1196 du 18 décembre 2023 pour le plein emploi a prolongé cette orientation, en inscrivant automatiquement les demandeurs d’emploi et les bénéficiaires du RSA auprès de France Travail.",
    },
    'dgccrf|va t on vers une de mondialisation': {
        0: "Ce mouvement s’est appuyé sur les règles multilatérales, à commencer par l’article premier de l’accord général sur les tarifs douaniers et le commerce (GATT), qui pose la clause de la nation la plus favorisée.",
        2: "L’article XXI du GATT autorise d’ailleurs un État à déroger aux règles commerciales pour protéger les intérêts essentiels de sa sécurité, une exception de plus en plus invoquée.",
        4: "En France, l’article L. 151-3 du code monétaire et financier soumet à autorisation préalable les investissements étrangers dans les activités sensibles.",
        5: "Le règlement (UE) 2019/452 établit un cadre pour le filtrage des investissements directs étrangers dans l’Union, au nom de la sécurité et de l’ordre public.",
    },
    'dgccrf|limmigration profite t elle a leconomie': {
        0: "L’article L. 421-1 du code de l’entrée et du séjour des étrangers et du droit d’asile délivre la carte de séjour « salarié » à l’étranger titulaire d’un contrat de travail à durée indéterminée.",
        2: "L’article L. 1132-1 du code du travail interdit en outre toute discrimination à l’embauche ou dans la rémunération en raison de l’origine.",
        4: "L’article L. 435-4 du code de l’entrée et du séjour des étrangers et du droit d’asile, issu de la loi du 26 janvier 2024, permet ainsi, à titre expérimental jusqu’au 31 décembre 2026, l’admission exceptionnelle au séjour de travailleurs exerçant dans des métiers en tension.",
        5: "L’article L. 5221-2 du code du travail subordonne l’entrée en France d’un étranger en vue d’y exercer une profession salariée à la présentation d’un contrat de travail visé par l’administration ou d’une autorisation de travail.",
    },
    'dgccrf|la regulation des geants du numerique entre necessite et craintes pour linnovation': {
        0: "L’article 30 du règlement (UE) 2022/1925 sur les marchés numériques permet à la Commission d’infliger aux contrôleurs d’accès des amendes pouvant atteindre 10 % de leur chiffre d’affaires mondial.",
        2: "L’article 102 du traité sur le fonctionnement de l’Union européenne et l’article L. 420-2 du code de commerce prohibent l’abus de position dominante, qui peut consister à verrouiller ces marchés.",
        4: "L’article 57 du règlement (UE) 2024/1689 sur l’intelligence artificielle prévoit en ce sens des bacs à sable réglementaires, pour tester des systèmes innovants sous la supervision des autorités.",
        5: "L’article 34 du règlement (UE) 2022/2065 sur les services numériques complète cet ensemble, en imposant aux très grandes plateformes une évaluation annuelle des risques systémiques.",
    },
    'dgccrf|leconomie sociale et solidaire peut elle etre une alternative au capitalisme': {
        0: "L’article 1er de la loi n° 2014-856 du 31 juillet 2014 exige des entreprises de l’ESS un but autre que le seul partage des bénéfices, une gouvernance démocratique et des réserves impartageables.",
        2: "L’article 2 de la même loi définit l’utilité sociale, condition d’accès des sociétés commerciales à l’ESS.",
        4: "La règle « une personne, une voix » découle de la loi n° 47-1775 du 10 septembre 1947 portant statut de la coopération, qui attribue une voix à chaque membre coopérateur à l’assemblée générale.",
        6: "L’article L. 312-1 du code de l’action sociale et des familles énumère les établissements sociaux et médico-sociaux, souvent associatifs, que l’article L. 313-1 soumet à autorisation.",
        8: "L’article L. 3332-17-1 du code du travail réserve l’agrément « entreprise solidaire d’utilité sociale », qui ouvre l’accès à l’épargne salariale solidaire, aux entreprises qui respectent des conditions de rémunération et de rentabilité.",
        10: "L’article L. 210-10 du code de commerce offre d’ailleurs aux sociétés capitalistes le statut de société à mission, qui les rapproche des objectifs de l’ESS.",
        12: "Les banques mutualistes relèvent pourtant du statut d’établissement de crédit défini à l’article L. 511-1 du code monétaire et financier et des mêmes exigences prudentielles que les banques capitalistes.",
        13: "L’article 1835 du code civil permet d’ailleurs à toute société d’inscrire dans ses statuts une raison d’être, signe de cette hybridation.",
    },
    'dgccrf|lexistence dentreprises publiques est elle compatible avec le capitalisme': {
        0: "Cette situation est permise par l’article 345 du traité sur le fonctionnement de l’Union européenne, selon lequel les traités ne préjugent en rien le régime de la propriété dans les États membres.",
        2: "L’article 106 du même traité soumet les entreprises publiques aux règles de concurrence, sauf si leur application fait échec à leur mission de service d’intérêt économique général.",
        4: "Le neuvième alinéa du préambule de la Constitution de 1946 prévoit que toute entreprise dont l’exploitation a les caractères d’un service public national ou d’un monopole de fait doit devenir la propriété de la collectivité.",
        6: "L’article 34 de la Constitution réserve à la loi les règles relatives aux nationalisations et aux transferts de propriété d’entreprises du secteur public au secteur privé.",
        8: "L’article 107 du traité sur le fonctionnement de l’Union européenne interdit en outre à l’État actionnaire d’accorder à ses entreprises des avantages qui faussent la concurrence.",
        10: "Les privatisations ont été organisées par la loi n° 86-912 du 6 août 1986, qui a créé la Commission de la privatisation, devenue la Commission des participations et des transferts.",
        12: "L’ordonnance n° 2014-948 du 20 août 2014 fixe les règles de gouvernance des sociétés à participation publique et de représentation de l’État dans leurs conseils.",
        13: "L’article 14 du traité sur le fonctionnement de l’Union européenne et son protocole n° 26 reconnaissent enfin le rôle des services d’intérêt économique général, qui fonde la place durable de ces entreprises.",
    },
    'dgccrf|le protectionnisme economique opportunite ou menace': {
        0: "Ces droits s’écartent de l’article II du GATT, par lequel chaque membre s’engage à ne pas dépasser les droits consolidés inscrits dans sa liste de concessions.",
        2: "L’article XIX du GATT de 1994 prévoit d’ailleurs des mesures de sauvegarde temporaires, de quatre ans et de huit au plus, face à un afflux d’importations qui menace une branche nationale.",
        4: "L’article XVIII du GATT autorise ainsi les pays en développement à protéger temporairement une branche de production naissante.",
        6: "L’article 207 du traité sur le fonctionnement de l’Union européenne confie à l’Union la politique commerciale commune, ce qui interdit aux États membres de mener seuls une telle politique.",
        10: "Dans l’Union, ces droits sont perçus au titre du code des douanes de l’Union, établi par le règlement (UE) n° 952/2013.",
        12: "L’article XXIII du GATT et le mémorandum d’accord sur le règlement des différends encadrent ces représailles, qui ne devraient intervenir qu’avec l’autorisation de l’OMC.",
        13: "Le règlement (UE) 2023/2675 relatif à la protection contre la coercition économique donne à cet égard à l’Union un instrument de riposte proportionnée.",
    },
    'dgccrf|leconomie circulaire peut elle reellement concilier croissance et sobriete': {
        0: "L’article L. 110-1-1 du code de l’environnement définit la transition vers une économie circulaire, qui vise à dépasser le modèle linéaire.",
        2: "L’article L. 541-1 du code de l’environnement fixe la hiérarchie des modes de traitement des déchets : prévention, réemploi, recyclage, autres valorisations, puis élimination.",
        4: "L’indice de réparabilité est prévu à l’article L. 541-9-2 du code de l’environnement, issu de la loi n° 2020-105 du 10 février 2020 relative à la lutte contre le gaspillage et à l’économie circulaire.",
        6: "L’article L. 541-10 du code de l’environnement organise la responsabilité élargie des producteurs, qui finance ces filières de collecte et de recyclage.",
        8: "L’article L. 441-2 du code de la consommation interdit l’obsolescence programmée, l’un des leviers de la durée de vie des produits.",
        10: "L’article L. 217-3 du code de la consommation impose une garantie légale de conformité de deux ans, qui incite les fabricants à allonger la durée de vie des biens.",
        12: "Le système européen d’échange de quotas, établi par la directive 2003/87/CE, donne un prix au carbone qui renchérit l’usage des ressources fossiles.",
        13: "Le règlement (UE) 2024/1781 sur l’écoconception des produits durables étend enfin ces exigences à la plupart des biens vendus dans l’Union.",
    },
    'dgccrf|la guerre commerciale sino americaine est elle terminee': {
        0: "Une grande partie de ces droits avait été décidée en vertu de l’International Emergency Economic Powers Act de 1977, jusqu’à ce que la Cour suprême juge, le 20 février 2026, que cette loi d’urgence n’autorise pas le président à instituer des droits de douane.",
        2: "Le droit américain encadre aussi ces mesures : la section 122 du Trade Act de 1974 plafonne à 15 % et à 150 jours les surtaxes destinées à corriger un déséquilibre de la balance des paiements.",
        4: "La section 301 du Trade Act de 1974 autorise le représentant américain au commerce à riposter aux pratiques étrangères jugées déraisonnables ou discriminatoires.",
        6: "La section 232 du Trade Expansion Act de 1962, invoquée pour l’acier et l’aluminium, permet aussi de restreindre les importations qui menaceraient la sécurité nationale.",
        7: "L’article XXVIII du GATT permet d’ailleurs de renégocier des concessions tarifaires moyennant des compensations, plutôt que de recourir à des représailles.",
        9: "L’article XXI du GATT, relatif à la sécurité nationale, sert de fondement à une part croissante de ces mesures.",
        11: "La section 307 du Trade Act de 1974 prévoit en outre un réexamen des mesures prises au titre de la section 301 au bout de quatre ans, ce qui permet de les reconduire.",
        13: "Ces droits compensateurs ont été institués par le règlement d’exécution (UE) 2024/2754 de la Commission, sur le fondement du règlement (UE) 2016/1037.",
        14: "L’Export Control Reform Act de 2018 fonde par ailleurs les restrictions américaines aux exportations de technologies sensibles vers la Chine.",
        15: "Le mémorandum d’accord sur le règlement des différends de l’OMC, dont l’organe d’appel est paralysé depuis la fin de 2019, n’offre plus de cadre pour arbitrer ce conflit.",
    },
    'dgccrf|prelevements obligatoires et redistribution': {
        0: "L’article 34 de la Constitution réserve à la loi la fixation de l’assiette, du taux et des modalités de recouvrement des impositions de toutes natures.",
        2: "L’article 197 du code général des impôts fixe le barème progressif de l’impôt sur le revenu, dont les taux vont de 0 à 45 %.",
        4: "L’article 13 de la Déclaration de 1789, qui répartit la contribution commune en raison des facultés de chacun, fonde l’exigence d’équité verticale.",
        5: "Le Conseil constitutionnel contrôle cette progressivité au regard du même article 13, qui interdit une charge excessive au regard des facultés contributives.",
        7: "L’article L. 262-1 du code de l’action sociale et des familles donne ainsi au revenu de solidarité active l’objet d’assurer à ses bénéficiaires des moyens convenables d’existence et de lutter contre la pauvreté.",
        8: "L’article L. 136-1 du code de la sécurité sociale soumet à la contribution sociale généralisée les revenus d’activité et de remplacement, que les articles suivants étendent aux revenus du patrimoine.",
        10: "L’article 256 du code général des impôts, repris à droit constant dans le code des impositions sur les biens et services à compter du 1er janvier 2027, soumet à la TVA les livraisons de biens et les prestations de services effectuées à titre onéreux.",
        12: "L’article 278 du code général des impôts, repris à droit constant dans le code des impositions sur les biens et services à compter du 1er janvier 2027, fixe le taux normal de TVA à 20 %, que des taux réduits complètent pour les produits de première nécessité.",
        13: "L’article 223 sexies du code général des impôts institue la contribution exceptionnelle sur les hauts revenus.",
        15: "L’article 219 du code général des impôts fixe le taux normal de l’impôt sur les sociétés à 25 %.",
        16: "Les articles 223 VJ et suivants du code général des impôts transposent l’impôt minimum mondial de 15 % sur les bénéfices des grands groupes.",
        17: "L’article 14 de la Déclaration de 1789 reconnaît enfin aux citoyens le droit de constater la nécessité de la contribution publique et d’en suivre l’emploi.",
    },
    'dgccrf|intelligence artificielle et marche du travail': {
        0: "L’article 3 du règlement (UE) 2024/1689 sur l’intelligence artificielle définit le système d’IA comme un système automatisé capable de déduire, à partir des données qu’il reçoit, des contenus, des prédictions ou des décisions.",
        2: "L’article L. 6321-1 du code du travail oblige l’employeur à assurer l’adaptation des salariés à leur poste et à veiller au maintien de leur capacité à occuper un emploi, au regard notamment de l’évolution des technologies.",
        4: "L’article L. 1233-3 du code du travail reconnaît d’ailleurs les mutations technologiques comme un motif économique de licenciement.",
        5: "La loi prévoit aussi la gestion des emplois et des parcours professionnels, que l’article L. 2242-20 du code du travail impose de négocier tous les trois ans dans les entreprises d’au moins trois cents salariés.",
        7: "L’article 22 du règlement général sur la protection des données reconnaît à toute personne le droit de ne pas faire l’objet d’une décision fondée exclusivement sur un traitement automatisé.",
        8: "L’article L. 3322-2 du code du travail rend obligatoire la participation des salariés aux résultats dans les entreprises d’au moins cinquante salariés, l’un des instruments de ce partage.",
        10: "L’article L. 1222-4 du code du travail interdit de collecter une information concernant un salarié par un dispositif qui n’a pas été préalablement porté à sa connaissance.",
        12: "L’article 4 du règlement (UE) 2024/1689 impose aux fournisseurs et aux déployeurs de systèmes d’IA de garantir un niveau suffisant de maîtrise de l’IA à leur personnel.",
        13: "Le crédit d’impôt recherche de l’article 244 quater B du code général des impôts soutient ces investissements complémentaires en recherche et développement.",
        15: "L’article 26 du même règlement impose en outre aux employeurs qui déploient un système à haut risque d’en informer les représentants du personnel et les travailleurs concernés.",
        16: "L’article L. 1221-8 du code du travail oblige aussi l’employeur à informer le candidat des méthodes et techniques d’aide au recrutement utilisées à son égard.",
        17: "L’article L. 6111-1 du code du travail fait de la formation professionnelle tout au long de la vie une obligation nationale, condition de cet accompagnement.",
    },
    'dgccrf-gea|forces et faiblesses de lorganisation taylorienne du travail': {
        0: "Cette organisation s’exerce aujourd’hui dans le cadre de l’article L. 4121-1 du code du travail, qui oblige l’employeur à protéger la santé physique et mentale des travailleurs.",
        2: "L’article L. 3121-18 du code du travail limite la durée quotidienne de travail effectif à dix heures, ce qui borne l’intensification du travail à la chaîne.",
        4: "Le salaire au rendement reste permis, mais le salaire minimum de croissance, dont l’article L. 3231-2 du code du travail définit les finalités, s’impose quel que soit le mode de rémunération.",
        6: "L’article L. 3121-27 du code du travail fixe la durée légale du travail à trente-cinq heures par semaine, aboutissement d’une réduction du temps de travail que ces gains de productivité ont permise.",
        8: "L’article L. 4161-1 du code du travail range ainsi le travail répétitif parmi les facteurs de risques professionnels, et l’article L. 4163-1 en fait l’un de ceux qui ouvrent droit au compte professionnel de prévention.",
        10: "L’article L. 4121-2 du code du travail impose d’ailleurs à l’employeur d’adapter le travail à l’homme, en limitant le travail monotone et le travail cadencé.",
        12: "L’article L. 2312-8 du code du travail impose de consulter le comité social et économique sur l’organisation du travail et l’introduction de nouvelles technologies.",
        13: "L’article L. 1222-9 du code du travail encadre désormais le télétravail, l’une des formes d’organisation qui s’écartent le plus du modèle taylorien.",
    },
    'dgccrf-gea|le role de lautofinancement dans linvestissement des entreprises': {
        0: "L’article L. 232-10 du code de commerce impose de doter la réserve légale d’au moins un vingtième du bénéfice, jusqu’à ce qu’elle atteigne le dixième du capital, ce qui contribue à l’autofinancement.",
        2: "L’article L. 232-11 du code de commerce définit le bénéfice distribuable, dont l’assemblée décide la part mise en réserve et la part distribuée.",
        4: "L’affectation du résultat relève de l’assemblée générale, qui détermine selon l’article L. 232-12 du code de commerce la part attribuée aux associés sous forme de dividendes.",
        6: "L’article 39 du code général des impôts admet la déduction des intérêts d’emprunt du bénéfice imposable, ce qui rend la dette fiscalement avantageuse et nuance la neutralité du mode de financement.",
        8: "Les délais de paiement, plafonnés par l’article L. 441-10 du code de commerce, pèsent aussi sur la trésorerie et donc sur la capacité d’autofinancement.",
        10: "Le crédit d’impôt recherche, prévu à l’article 244 quater B du code général des impôts, allège pour ces entreprises le coût de leurs programmes de recherche.",
        12: "L’article L. 225-38 du code de commerce soumet les conventions entre la société et ses dirigeants à l’autorisation préalable du conseil, ce qui limite les risques de détournement des ressources.",
        13: "La réduction d’impôt de l’article 199 terdecies-0 A du code général des impôts encourage enfin l’apport de fonds propres externes aux PME.",
    },
    'dgccrf-gea|rse et performance financiere': {
        0: "L’article L. 232-6-3 du code de commerce, issu de l’ordonnance n° 2023-1142 du 6 décembre 2023, a transposé cette obligation de rapport de durabilité.",
        2: "L’article 1833 du code civil impose d’ailleurs que la société soit gérée dans son intérêt social, en prenant en considération les enjeux sociaux et environnementaux de son activité.",
        4: "L’article 1835 du code civil permet aux sociétés d’inscrire dans leurs statuts une raison d’être, qui formalise cet engagement envers les parties prenantes.",
        6: "L’article L. 533-22-1 du code monétaire et financier impose aux sociétés de gestion de portefeuille de publier leur politique de prise en compte des critères environnementaux, sociaux et de qualité de gouvernance.",
        8: "L’article L. 225-102-1 du code de commerce, qui reprend depuis le 1er janvier 2025 le devoir de vigilance, impose aux plus grandes sociétés un plan de vigilance couvrant les atteintes aux droits humains et à l’environnement.",
        10: "L’article L. 121-2 du code de la consommation sanctionne les allégations environnementales trompeuses, ce qui expose l’écoblanchiment à des poursuites.",
        12: "L’article L. 210-10 du code de commerce permet aux sociétés de se déclarer société à mission, sous le contrôle d’un organisme tiers indépendant.",
        13: "Le règlement (UE) 2019/2088 sur la publication d’informations en matière de durabilité dans le secteur financier renforce enfin la transparence attendue par les investisseurs.",
    },
    'dgccrf-gea|le teletravail remet il en question les fondamentaux du management pour les entreprises': {
        0: "L’article L. 1222-9 du code du travail le définit comme toute forme d’organisation dans laquelle un travail qui aurait pu être exécuté dans les locaux de l’employeur est effectué hors de ces locaux, de façon volontaire, grâce aux technologies de l’information.",
        4: "L’article L. 1222-4 du code du travail interdit de collecter des informations sur un salarié par un dispositif qui ne lui a pas été préalablement annoncé.",
        6: "L’article L. 6223-5 du code du travail confie la formation de l’apprenti à un maître d’apprentissage, dont l’accompagnement suppose une part de travail sur site.",
        8: "L’article L. 1222-9 précise aussi que le télétravailleur a les mêmes droits que le salarié qui exécute son travail dans les locaux de l’entreprise.",
        10: "L’article L. 1222-11 du code du travail permet, en cas de circonstances exceptionnelles, notamment de menace d’épidémie, de considérer le télétravail comme un aménagement du poste rendu nécessaire pour assurer la continuité de l’activité.",
        12: "L’article L. 2242-17 du code du travail inscrit le droit à la déconnexion parmi les thèmes de la négociation sur l’égalité professionnelle et la qualité de vie au travail.",
        13: "L’accord national interprofessionnel du 26 novembre 2020 complète enfin l’article L. 1222-9 en précisant les conditions de mise en œuvre du télétravail.",
    },
    'dgccrf-gea|la gestion des stocks et des approvisionnements face au retour de linflation depuis la crise du covid 19': {
        0: "L’article L. 123-12 du code de commerce oblige d’ailleurs tout commerçant à contrôler au moins une fois tous les douze mois l’existence et la valeur de ses stocks par un inventaire.",
        2: "L’article L. 441-10 du code de commerce plafonne les délais de paiement entre entreprises, ce qui conditionne le financement des stocks.",
        4: "L’article L. 123-18 du code de commerce impose d’enregistrer les stocks à leur valeur d’entrée, coût d’acquisition ou de production, base du coût de possession retenu dans ces calculs.",
        6: "Le règlement (UE) 2023/1781 sur les semi-conducteurs vise à porter à 20 % la part de l’Union dans la production mondiale de puces d’ici à 2030.",
        8: "L’article L. 442-1 du code de commerce sanctionne la rupture brutale d’une relation commerciale établie, ce qui encadre le changement de fournisseurs.",
        10: "L’article L. 441-8 du code de commerce impose une clause de renégociation des prix dans les contrats de plus de trois mois portant sur des produits dont les prix dépendent des cours des matières premières.",
        12: "L’article L. 441-10 prévoit à cet égard des pénalités de retard, qui renchérissent les impayés.",
        13: "Le règlement (UE) 2024/1252 sur les matières premières critiques invite enfin les grandes entreprises à évaluer les risques de leur chaîne d’approvisionnement.",
    },
    'dgccrf-gea|la strategie des entreprises face a la reglementation europeenne': {
        0: "L’article 114 du traité sur le fonctionnement de l’Union européenne fonde l’essentiel de cette réglementation, qui rapproche les législations nationales pour assurer le fonctionnement du marché intérieur.",
        2: "L’article 288 du même traité distingue le règlement, directement applicable dans tous les États, de la directive, qui les lie quant au résultat à atteindre.",
        4: "L’article 83 du règlement général sur la protection des données fixe des amendes pouvant atteindre 4 % du chiffre d’affaires annuel mondial.",
        6: "En France, l’article 18-2 de la loi n° 2013-907 du 11 octobre 2013, issu de la loi Sapin 2, définit les représentants d’intérêts, tenus de s’inscrire auprès de la Haute Autorité pour la transparence de la vie publique.",
        8: "Le règlement (UE) 2020/852 établit la taxonomie des activités durables, qui permet aux entreprises de faire valoir leurs investissements verts.",
        10: "La directive (UE) 2022/2464 a élargi les obligations de publication d’informations de durabilité, que les entreprises peuvent valoriser auprès des investisseurs.",
        12: "L’article 3 du règlement (UE) 2016/679 étend son application aux entreprises établies hors de l’Union qui traitent les données de personnes qui s’y trouvent, illustration de cet effet d’extension.",
        13: "L’article 5 du traité sur l’Union européenne soumet enfin l’action de l’Union aux principes de subsidiarité et de proportionnalité, qui doivent guider cette réglementation.",
    },
    'dgccrf-gea|la politique de prix strategies fixation des prix de ventes et des marges en 2025': {
        0: "L’article L. 410-2 du code de commerce pose le principe de la liberté des prix, déterminés par le jeu de la concurrence.",
        4: "L’article L. 112-1 du code de la consommation oblige le vendeur à informer le consommateur sur les prix, quelle que soit la méthode qui les fixe.",
        6: "L’article L. 420-5 du code de commerce prohibe les prix abusivement bas qui ont pour objet ou pour effet d’éliminer un concurrent, ce qui limite les stratégies de pénétration.",
        8: "L’article L. 112-1-1 du code de la consommation impose que toute annonce de réduction de prix indique le prix antérieur, le plus bas pratiqué au cours des trente derniers jours.",
        10: "L’article L. 420-1 du code de commerce interdit aux concurrents de s’entendre sur les prix, ce qui oblige chaque entreprise à fixer seule sa politique tarifaire.",
        12: "L’article L. 442-5 du code de commerce interdit la revente à perte.",
        13: "L’article L. 441-1 du code de commerce impose enfin la communication des conditions générales de vente à tout acheteur professionnel qui en fait la demande, socle de la négociation commerciale.",
    },
    'dgccrf-gea|analyse de documents en vous appuyant sur les documents fournis et vos connaissances vous analyserez les enjeux et les limites de la regulation des pratiques commerciales des plateformes numeriques par la dgccrf dans un contexte de transformation numerique de leconomie': {
        0: "L’article L. 121-2 du code de la consommation qualifie de trompeuses les pratiques qui reposent sur des allégations fausses relatives au prix ou aux caractéristiques du produit.",
        2: "L’article L. 111-7 du code de la consommation impose aux fournisseurs de place de marché en ligne et de comparateur en ligne une information loyale, claire et transparente sur les modalités de classement des offres.",
        4: "L’article L. 521-3-1 du code de la consommation permet à la DGCCRF d’ordonner le déréférencement ou le blocage d’une interface en ligne qui enfreint la loi.",
        5: "Le règlement (UE) 2017/2394 sur la coopération entre autorités de protection des consommateurs organise cette action coordonnée à l’échelle européenne.",
    },
    'dgccrf-gea|analyse de textes en vous appuyant sur les documents fournis et vos connaissances vous analyserez comment le renforcement des pouvoirs de la dgccrf et lintensification de laction de lautorite de la concurrence traduisent une adaptation de la regulation economique aux defis poses par la numerisation de leconomie tout en interrogeant les limites et les risques de ces evolutions pour lequilibre entre protection des consommateurs et liberte dentreprendre': {
        0: "L’article L. 511-3 du code de la consommation habilite les agents de la DGCCRF à rechercher et constater les infractions aux règles qui protègent les consommateurs.",
        2: "L’article L. 464-2 du code de commerce permet à l’Autorité de la concurrence d’infliger des sanctions pouvant atteindre 10 % du chiffre d’affaires mondial.",
        4: "L’article L. 462-5 du code de commerce permet aussi à l’Autorité de se saisir d’office, sur proposition du rapporteur général, ce qui pourrait accélérer son intervention.",
        5: "L’article 8 de la Déclaration de 1789, qui exige des peines strictement et évidemment nécessaires, encadre ces pouvoirs de sanction au nom de la proportionnalité.",
    },
    'dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise lvmh': {
        0: "L’article L. 233-3 du code de commerce définit le contrôle d’une société, notion qui structure ce groupe de maisons détenues majoritairement.",
        2: "L’article L. 711-1 du code de la propriété intellectuelle protège la marque, actif central de cette stratégie, et le règlement (UE) 2022/720 encadre la distribution sélective.",
        4: "L’article L. 716-4 du code de la propriété intellectuelle sanctionne la contrefaçon, menace directe pour la valeur de ces marques.",
        5: "L’article L. 420-1 du code de commerce borne enfin ce contrôle de la distribution, en prohibant les ententes qui font obstacle à la fixation des prix par le libre jeu du marché, comme l’imposition de prix de revente.",
    },
    'dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise monoprix': {
        0: "Cette restructuration a été conduite dans le cadre d’une procédure de sauvegarde accélérée, régie par les articles L. 628-1 et suivants du code de commerce.",
        2: "L’article L. 752-1 du code de commerce soumet à autorisation d’exploitation commerciale les magasins de plus de 1 000 mètres carrés, ce qui protège en partie les implantations de centre-ville.",
        4: "L’article L. 441-3 du code de commerce encadre la convention écrite conclue avec les fournisseurs pour un, deux ou trois ans, qui détermine une part des prix pratiqués.",
        5: "L’article L. 442-5 du code de commerce et le relèvement du seuil de revente à perte contraignent aussi les prix que l’enseigne peut pratiquer.",
    },
    'dgccrf-gea|analyse de documents a partir de lextrait de laudition au senat de sebastien arbola directeur general adjoint dengie du mercredi 5 avril 2023 et de vos propres connaissances vous presenterez les enjeux du secteur de lenergie pour lentreprise engie en france et en europe': {
        0: "L’article L. 100-4 du code de l’énergie fixe l’objectif de porter à au moins 10 % la part des énergies renouvelables dans la consommation de gaz en 2030.",
        2: "L’article L. 100-1 du code de l’énergie assigne à la politique énergétique la sécurité d’approvisionnement et la lutte contre le changement climatique, ce qui oriente ces investissements.",
        4: "Ces certificats de production de biogaz ont été créés par la loi n° 2021-1104 du 22 août 2021 portant lutte contre le dérèglement climatique.",
        5: "La directive (UE) 2023/2413 sur les énergies renouvelables fixe enfin à l’Union un objectif d’au moins 42,5 % d’énergies renouvelables en 2030.",
    },
    'dgccrf-gea|analyse de documents a partir des documents ci dessous proposez une analyse des forces des faiblesses des opportunites et des menaces que doit prendre en compte natixis': {
        0: "L’article L. 512-106 du code monétaire et financier institue l’organe central du groupe BPCE, auquel sont affiliés les réseaux des Banques populaires et des Caisses d’épargne.",
        2: "L’article L. 511-1 du code monétaire et financier définit les établissements de crédit, statut dont relève Natixis au sein du groupe.",
        4: "L’article 92 du règlement (UE) n° 575/2013 impose aux banques des ratios minimaux de fonds propres, dont un ratio de fonds propres de base de catégorie 1 de 4,5 %.",
        5: "Le règlement (UE) 2019/2088 impose enfin aux acteurs financiers de publier des informations sur la durabilité de leurs produits, ce qui conditionne leur développement dans la finance verte.",
    },
    'dgccrf-gea|en vous appuyant sur les articles ci apres documents 1 a 3 vous presenterez les differentes formes de croissance externe': {
        0: "L’article L. 430-1 du code de commerce définit la concentration, qui résulte d’une fusion, d’une prise de contrôle ou de la création d’une entreprise commune de plein exercice.",
        2: "L’article L. 236-1 du code de commerce définit la fusion par absorption ou par création d’une société nouvelle, et l’article L. 233-1 qualifie de filiale la société dont une autre détient plus de la moitié du capital.",
        4: "L’article L. 430-6 du code de commerce permet à l’Autorité de la concurrence de tenir compte de la contribution de l’opération au progrès économique, quelle que soit sa direction.",
        5: "Le règlement (CE) n° 139/2004 soumet enfin à la Commission européenne les concentrations de dimension européenne.",
    },
}


def corriger():
    n = nb = 0
    for cle, ajouts in DROIT.items():
        if cle not in R.REPRISE:
            raise KeyError(f'renfort_droit : corrigé introuvable : {cle[:80]}')
        ps = R.REPRISE[cle]['p']
        for i, phrase in ajouts.items():
            p = ps[i]
            if not isinstance(p, str) or len(p) < 200:
                raise KeyError(f'renfort_droit : paragraphe {i} absent ou trop court dans {cle[:60]}')
            if phrase in p:
                continue
            ps[i] = (p[:-4].rstrip() + ' ' + phrase + '</p>') if p.endswith('</p>') else (p.rstrip() + ' ' + phrase)
            n += 1
        refs = R.REPRISE[cle]['refs']
        for notice in droit_sources.notices(cle, list(ajouts.values())):
            if notice not in refs:
                refs.append(notice)
                nb += 1
    print('DROIT :', n, 'références juridiques ajoutées aux corrigés DGCCRF ;', nb, 'notices Légifrance, EUR-Lex et autres en bibliographie')

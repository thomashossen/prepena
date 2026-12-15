"""Résumés des documents protégés des dossiers (rédigés pour le site : le texte original n'est pas reproduit).

Clef : fragment distinctif de la référence du document ; valeur : résumé en une ou deux phrases.
"""
RESUMES = {
    'Écart entre la répartition des revenus avant et après impôts': "Graphique croisant, pour plusieurs pays, le coefficient de Gini et l’écart entre la répartition des revenus avant et après impôts : les pays où la répartition primaire est la plus inégale sont aussi ceux où l’impôt redistribue le plus.",
    'Cadre inclusif pour la mise en œuvre du projet BEPS': "Note de présentation du projet BEPS de l’OCDE et du G20 contre l’érosion de la base d’imposition et le transfert de bénéfices, et du cadre inclusif qui associe tous les pays volontaires à sa mise en œuvre.",
    '40 % des profits des multinationales': "Tribune de Gabriel Zucman selon laquelle environ 40 % des bénéfices des multinationales sont transférés vers des paradis fiscaux, avec les pertes de recettes et la hausse des inégalités qui en découlent pour les autres pays.",
    'À quoi sert l’impôt': "Présentation pédagogique des principaux prélèvements français (TVA, CSG, impôt sur le revenu…), de leur rendement et de leur rôle dans le financement des services publics et la réduction des inégalités.",
    'Lutte contre la fraude fiscale, une nouvelle année record': "Communiqué syndical qui interroge le montant record de 14,6 milliards d’euros mis en recouvrement au titre de la fraude fiscale en 2022, annoncé par le ministre, et invite à analyser ce que recouvrent ces chiffres.",
    'Le sixième cycle de Kondratiev': "Tribune présentant la transition écologique comme le moteur possible d’un sixième cycle long de Kondratiev, après les cinq cycles allant de la machine à vapeur aux technologies de l’information.",
    'La quatrième révolution industrielle sera verte': "Article qui retrace les trois premières révolutions industrielles et soutient que la quatrième ne réussira que si elle s’accompagne d’une transition énergétique.",
    'Chiffrer le coût de l’inaction': "Article revenant sur le rapport Stern (2006), qui chiffrait le coût de l’inaction climatique entre 5 % et 20 % du PIB mondial contre environ 1 % pour l’action, et sur son influence dans la prise de conscience climatique.",
    'Le désastre écologique est un problème de métaphore': "Article d’idées soutenant que les métaphores employées pour décrire la crise écologique, comme la « tragédie des biens communs », orientent et parfois limitent les réponses politiques.",
    'Le GAFI fait le point sur la mise en œuvre de la recommandation 15': "Synthèse de la sixième mise à jour du GAFI sur l’application de ses normes de lutte contre le blanchiment et le financement du terrorisme aux actifs virtuels et à leurs prestataires.",
    'MiCA : le cadre réglementaire européen favorise': "Article sur les effets du règlement MiCA six mois après son entrée en vigueur : des coûts de mise en conformité élevés pour les plateformes, qui avantagent les acteurs les mieux dotés.",
    'le régulateur américain alerte': "Dépêche sur la mise en garde du Conseil de surveillance de la stabilité financière américain contre les risques que les crypto-actifs, et surtout les stablecoins, font peser sur la stabilité financière faute de normes.",
    'Dépenses publiques de retraite dans l’OCDE': "Extrait d’une note de Fipeco comparant les dépenses publiques de retraite de la France (13,9 % du PIB en 2019) à celles des grands pays de l’OCDE, et leurs déterminants.",
    'Niveau de vie des retraités de l’OCDE': "Extrait de la même note de Fipeco consacré au niveau de vie des retraités en France et dans les grands pays de l’OCDE, comparé à celui de l’ensemble de la population.",
    'La fragilité des fonds de pension': "Éditorial du Panorama des pensions 2009 de l’OCDE sur les effets de la crise financière : les fonds de pension ont perdu 23 % de la valeur de leurs placements en 2008, soit environ 5 400 milliards de dollars.",
    'Tax evasion. Corruptionary': "Définitions de la fraude fiscale, illégale, et de l’évasion ou optimisation fiscale, légale, avec leurs conséquences pour les finances publiques.",
    'Les voitures électriques représentent 12 %': "Article chiffrant la place des voitures électriques (12 % des ventes de voitures neuves, moins de 1 % du parc) au moment où le président de la République annonce un nouveau plan de soutien à la filière.",
    'Mobilité électrique : la Norvège mène la charge': "Infographie sur la progression des ventes de voitures électriques en Europe au premier semestre 2022, la Norvège restant en tête pour la part de marché.",
    'Comment la loi climat va laminer l’automobile': "Tribune critique à l’égard de la loi Climat et résilience, jugée trop pénalisante pour l’automobile thermique et la filière.",
    'recyclage des batteries de voiture électrique': "Fiche pratique sur la composition des batteries de voitures électriques (lithium, cobalt, nickel…) et sur leur recyclage.",
    'le double défi de la recharge': "Article sur le cap des 100 000 bornes de recharge publiques franchi par la France et sur les défis du déploiement, avec l’objectif de 400 000 points de recharge en 2030.",
    'l’année de tous les dangers pour les PME': "Article sur les difficultés attendues des TPE et PME en 2023 : hausse des salaires, coûts de l’énergie, remboursement des prêts garantis par l’État et pénurie de main-d’œuvre.",
    'enquête CPME sur la situation de l’emploi': "Résultats d’une enquête de la CPME (2 566 réponses, automne 2022) sur les difficultés de recrutement, qui touchent 91 % des dirigeants qui recrutent, et sur l’évolution des salaires dans les TPE et PME.",
    'L’évolution des prix de l’immobiliser sur 10 ans': "Article sur la hausse d’environ 30 % des prix des logements en France entre 2013 et 2023, avec les villes où les prix ont le plus augmenté.",
    'Indice des prix à la consommation du logement et des énergies': "Graphique de l’indice des prix à la consommation du logement, de l’eau et de l’énergie en France de 2018 à 2023 (de 105,6 en mars 2020 à 125,3 en avril 2023).",
    'Transactions immobilières en France (hors Mayotte)': "Note de conjoncture des notaires : 1 083 000 transactions de logements anciens sur douze mois à fin février 2023, en recul de 8,1 % sur un an.",
    'Production, réhabilitation, vente et démolition de logements': "Étude prospective sur le logement social : niveau d’investissement, réhabilitations, et contraintes financières liées à l’inflation et à la remontée des taux d’intérêt.",
    'Bien gérer l’eau, ce bien public': "Entretien sur l’économie de l’eau, à la fois bien public et bien privé, et sur les limites du signal-prix pour en réguler l’usage.",
    'Les tensions sur l’eau en Europe et dans le bassin méditerranéen': "Article de revue présentant une démarche prospective sur les tensions liées à l’eau en Europe et en Méditerranée d’ici 2050.",
    'Dans un monde qui a soif': "Tribune appelant à changer de modèle agricole, l’agriculture utilisant environ 70 % de l’eau consommée dans le monde.",
    'Crise de l’eau en Europe': "Article sur la sécheresse de 2022 en Europe et sur des données satellitaires montrant une baisse des réserves d’eau douce plus forte que prévu.",
    'Ces puces électroniques qui accaparent': "Enquête sur la consommation d’eau des usines de semi-conducteurs de l’Isère (STMicroelectronics, Soitec), qui prélèvent environ 29 000 m³ par jour, surtout pour produire l’eau ultrapure de lavage des plaques.",
    'L’eau douce, gestion d’une ressource menacée': "Article de synthèse sur la gouvernance de l’eau et les dynamiques territoriales, à partir des travaux de géographes, d’historiens et de politistes.",
    'La bonne gestion de l’eau : un enjeu majeur': "Article de revue présentant la bonne gestion de l’eau comme un enjeu majeur du développement durable, notamment à l’échelle européenne.",
    'l’AMF veut harmoniser le PSAN': "Article sur le durcissement, par l’AMF, des conditions d’enregistrement et d’agrément des prestataires de services sur actifs numériques (PSAN) pour les aligner sur le règlement MiCA.",
    'l’AMF prête à accélérer sur l’obligation de l’agrément': "Article sur la volonté de l’AMF d’accélérer l’obligation d’agrément des plateformes de crypto-actifs, sur fond de concurrence entre États pour attirer le secteur.",
    'Les Etats font de la régulation et de l’imposition des cryptomonnaies': "Article sur la multiplication des projets de régulation et de fiscalité des cryptomonnaies après la faillite de FTX.",
    'les influenceurs ne pourront plus faire la promotion': "Article sur la loi encadrant l’activité des influenceurs, qui leur interdit de promouvoir des plateformes de cryptomonnaies non enregistrées auprès de l’AMF.",
    'Crypto-actifs : vers un durcissement législatif': "Note sur le renforcement attendu du cadre législatif et réglementaire des crypto-actifs face à leur popularité croissante.",
    'L’Europe signe-t-elle la mort des cryptos': "Tribune sur l’adoption du règlement MiCA par le Parlement européen et ses effets possibles, entre contrainte et légitimation des crypto-actifs.",
    'pour une réglementation mondiale complète': "Billet du blog du FMI plaidant pour une réglementation mondiale, cohérente et coordonnée des crypto-actifs, compte tenu de leurs liens croissants avec le système financier.",
    'Welfare Analysis of Government Policies': "Article de recherche qui compare l’efficacité de 133 politiques publiques américaines à l’aide d’un indicateur unique, la valeur marginale des fonds publics.",
    'Le déficit des compétences de base': "Article montrant l’ampleur du déficit mondial de compétences de base et son coût pour la croissance, au regard des objectifs de développement durable.",
    'Rapport mondial sur les salaires': "Extraits du Rapport mondial sur les salaires 2022-2023 de l’OIT sur les effets de l’inflation et de la crise du Covid-19 sur les salaires réels et le pouvoir d’achat.",
    'Résultat économique des exploitations agricoles': "Article de l’INRAE sur la très forte hétérogénéité des résultats économiques des exploitations et des revenus des agriculteurs.",
    'Comprendre la PAC': "Présentation de la politique agricole commune : objectifs initiaux de 1962, instruments et réformes successives.",
    'Crise des agriculteurs : ces chiffres': "Article rassemblant des chiffres sur la crise agricole de janvier 2024 : revenus, structure des exploitations et difficultés du secteur.",
    'l’agriculture de groupe': "Article de recherche sur l’« agriculture de groupe » au Saguenay–Lac-Saint-Jean, au Québec, et sur le rôle de l’État dans la modernisation agricole des années 1970.",
    'Jeunes Agriculteurs': "Page présentant les aides et financements accessibles aux jeunes qui s’installent comme agriculteurs.",
    'Quel rôle joue l’agriculture dans la croissance': "Article de la Revue Tiers Monde sur le rôle de l’agriculture dans la croissance et le développement, de la théorie du surplus aux transitions agricoles observées au Nord et au Sud.",
    'OCDE édition 2021': "Fiche « France » des Perspectives des migrations internationales 2021 de l’OCDE : 291 000 nouveaux immigrés à titre permanent en 2019 et répartition par motif d’admission.",
    'Perspectives des migrations internationales 2021': "Fiche « France » des Perspectives des migrations internationales 2021 de l’OCDE : 291 000 nouveaux immigrés à titre permanent en 2019 et répartition par motif d’admission.",
    'Revue économique 2005': "Simulations à l’horizon 2100 des effets démographiques et macroéconomiques de l’immigration en France selon plusieurs scénarios migratoires.",
    'humanitaire/1410': "Article déconstruisant plusieurs idées reçues sur l’immigration et ses effets économiques.",
    'Idées reçues sur l’immigration': "Article déconstruisant plusieurs idées reçues sur l’immigration et ses effets économiques.",
    'revue-d-economie-politique-2001': "Article sur la présence immigrée en France et ses effets économiques sur l’emploi, les salaires et les finances publiques.",
    'L’immigration, quels effets économiques': "Article sur la présence immigrée en France et ses effets économiques sur l’emploi, les salaires et les finances publiques.",
    'Circuits courts alimentaires : enjeux économiques et solidaires': "Note sur l’essor des circuits courts alimentaires en Belgique et en Europe et sur leurs enjeux économiques, sociaux et environnementaux.",
    'Les circuits courts économiques et solidaires': "Étude sur les circuits courts économiques et solidaires, notamment leur impact environnemental et l’intérêt de consommer local et de saison.",
    'Circuits courts alimentaires : une opportunité': "Texte sur les effets économiques, sociaux et environnementaux des circuits courts économiques et solidaires pour l’ensemble des acteurs de l’échange.",
    'perspectives et enjeux pour les grandes villes': "Article sur les circuits courts alimentaires comme moyen d’offrir des conditions plus équitables aux producteurs face à la grande distribution.",
    'Optimiser sa logistique pour faire des économies d’échelle': "Article sur le poids de la logistique dans les circuits courts et sur l’accompagnement des producteurs de la Somme pour la rationaliser.",
    'Article IV Mission Concluding Statement': "Déclaration de fin de mission du FMI au titre de l’article IV (mai 2025) : le Fonds salue l’objectif d’un déficit inférieur à 3 % du PIB d’ici 2029 et appelle à des mesures crédibles et à des réformes structurelles.",
    'Études économiques de l’OCDE : France 2024': "Étude économique de la France 2024 de l’OCDE : recommandations pour réduire le déficit et la dette publics en agissant sur la masse salariale, les dépenses sociales et locales et les dépenses fiscales.",
    'Imposition des couples et statut marital': "Article d’Économie et Statistique simulant trois réformes du quotient familial et leurs effets sur l’imposition des couples selon leur statut marital.",
    'Voiture électrique : à quel coût': "Note d’analyse de France Stratégie comparant le coût complet d’une voiture électrique et d’une voiture thermique pour les ménages et pour la collectivité.",
}

RESUMES.update({
    'article du Monde du 10 novembre 2021': "Article du Monde rendant compte de l’allocution télévisée du 9 novembre 2021, où le président de la République a mis en avant la « valeur travail » : réforme de l’assurance chômage, report à 2022 de la réforme des retraites et ambition de faire baisser le chômage sous 7 %.",
    'podcast de Radio France du 11 avril 2022': "Transcription d’une émission de France Culture (« Entendez-vous l’éco ? ») consacrée aux effets économiques de l’immigration ; elle rapporte notamment, d’après Emmanuelle Auriol, que les études situent la contribution nette des immigrés aux finances publiques entre –0,5 % et +0,5 % du PIB.",
    'Le géant du luxe LVMH': "Article du Monde sur le premier recul du chiffre d’affaires de LVMH depuis 2020 : baisse d’activité de la division mode et maroquinerie, commandes réduites aux sous-traitants et renouvellement des directeurs artistiques au sein du groupe.",
    'Monoprix : pourquoi Casino investit': "Article du Monde sur la feuille de route de Casino à l’horizon 2028, qui concentre l’essentiel des investissements du groupe sur l’enseigne Monoprix.",
    'Droits de douane : environ 2000 entreprises': "Article du Figaro sur l’exposition des entreprises françaises aux droits de douane américains : environ 2 000 entreprises, qui réalisent la moitié des exportations françaises vers les États-Unis, y font au moins 10 % de leur chiffre d’affaires.",
    'Le plan secret de Decathlon': "Article de Challenges sur le plan stratégique de Decathlon : suppression d’une trentaine de marques, développement de la location avec abonnement et montée en gamme pour concurrencer Nike et Adidas.",
    'Shein, le géant de l': "Article du Monde sur l’amende de 40 millions d’euros infligée à Shein par la DGCCRF pour pratiques commerciales trompeuses (prix barrés, promotions permanentes).",
    'Greenwashing : la DGCCRF durcit le ton': "Article de The Good sur les contrôles de la DGCCRF contre l’écoblanchiment : plus de 3 000 établissements contrôlés en 2023 et 2024, avec des manquements graves dans plus d’un cas sur sept.",
    'réaffirme son rôle dans la transition écologique': "Article d’un cabinet d’avocats présentant trois communiqués de la DGCCRF sur la lutte contre l’écoblanchiment et sur son rôle dans la planification écologique.",
    'Les pouvoirs renforcés de la DGCCRF dans l': "Article sur l’extension des pouvoirs de la DGCCRF dans l’espace numérique et sur ses limites : effectifs insuffisants, acteurs internationaux, respect de la liberté d’entreprendre.",
})


def resume(*textes):
    import re
    def n(t):
        return re.sub(r'\s+', ' ', t.replace("'", '’').replace(' ', ' ')).lower()
    for t in textes:
        tt = n(t or '')
        for cle, r in RESUMES.items():
            if n(cle) in tt:
                return r
    return ''

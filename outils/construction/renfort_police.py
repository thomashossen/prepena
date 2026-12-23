"""Lot C3 : corrigés Police renforcés (un chiffre sourcé au moins dans chaque partie)."""
from annales_renfort import R, k
from annales_reprise import REPRISE

def P(debut):
    c = [x for x in REPRISE if x.startswith('police|' + debut)]
    assert len(c) == 1, debut
    return c[0]

ARCAND2015 = ('Arcand, J.-L., Berkes, E. et Panizza, U. (2015). Too Much Finance? <em>Journal of Economic Growth</em>, '
              '<em>20</em>(2), 105–148.')

R(P('les analyses dadam smith'),
  "alors que les rendements croissants et les effets de réseau favorisent aujourd’hui la concentration de marchés entiers.",
  "alors que les rendements croissants et les effets de réseau favorisent aujourd’hui la concentration de marchés entiers, comme l’illustre l’amende de 4,34 milliards d’euros infligée à Google pour abus de position dominante par la Commission européenne (2018).",
  ['CommissionEuropeenne2018'])

R(P('le low cost'),
  "et un taux de remplissage élevé répartit les coûts fixes sur un grand nombre de passagers.",
  "et un taux de remplissage élevé, supérieur à 90 % chez les transporteurs les plus productifs selon Majerová et Jirásek (2023), répartit les coûts fixes sur un grand nombre de passagers.",
  ['MajerovaJirasek2023'])
R(P('le low cost'),
  "la crise sanitaire de 2020 a cloué les flottes au sol,",
  "la crise sanitaire de 2020 a cloué les flottes au sol, dans une économie française dont le PIB a reculé de 13,8 % au deuxième trimestre selon l’INSEE (2020),",
  ['INSEE2020PIBT2'])

R(P('leconomie sociale et solidaire'),
  "C’est pourquoi l’ESS domine l’action sociale, l’aide à domicile et l’insertion.",
  "C’est pourquoi l’ESS domine l’action sociale, l’aide à domicile et l’insertion, où elle rassemble 59,5 % des emplois selon l’Observatoire national de l’économie sociale et solidaire (2025).")
R(P('leconomie sociale et solidaire'),
  "Elle reste concentrée dans quelques secteurs",
  "Elle reste concentrée dans quelques secteurs, quand les grandes entreprises et les entreprises de taille intermédiaire produisent 58 % de la valeur ajoutée des 5,2 millions d’entreprises françaises, selon l’INSEE (2025),",
  ['INSEE2025Entreprises'])

R(P('analysez les forces et les faiblesses de lorganisation taylorienne'),
  "Ce modèle a porté la forte croissance des Trente Glorieuses dans les pays industrialisés.",
  "Ce modèle a porté la forte croissance des Trente Glorieuses dans les pays industrialisés, alors que l’industrie ne regroupe plus aujourd’hui que 12,6 % des personnes en emploi en France, contre 76,6 % pour le tertiaire, selon l’INSEE (2025).",
  ['INSEE2025EmploiSecteurs'])

R(P('lentreprise moderne est elle une organisation bureaucratique'),
  "L’entreprise moderne demeure largement bureaucratique, parce que la bureaucratie répond aux exigences de la grande taille.",
  "L’entreprise moderne demeure largement bureaucratique, parce que la bureaucratie répond aux exigences de la grande taille : les entreprises de taille intermédiaire emploient à elles seules 3,44 millions de personnes en France en 2022, selon la Banque des Territoires (2025).",
  ['FranceStrategie2025'])

R(P('etudiez les politiques de prix'),
  "L’approche par la concurrence aligne enfin le prix sur celui des concurrents,",
  "Les marges varient selon la taille : dans le commerce de détail, les microentreprises affichent un taux de marge commerciale de 35 %, contre 27 % pour les grandes entreprises, selon l’INSEE (2023). L’approche par la concurrence aligne enfin le prix sur celui des concurrents,",
  ['INSEE2023marges'])

R(P('lexistence dentreprises publiques'),
  "Le droit européen est d’ailleurs neutre à l’égard du régime de propriété,",
  "L’État y finance aussi des priorités industrielles : le plan France 2030 est doté de 54 milliards d’euros, dont la moitié pour la décarbonation, selon le Sénat (2026). Le droit européen est d’ailleurs neutre à l’égard du régime de propriété,",
  ['Senat2026France2030'])
R(P('lexistence dentreprises publiques'),
  "L’État actionnaire est en outre en conflit d’intérêts",
  "Les entreprises publiques ne pèsent d’ailleurs qu’à la marge dans un tissu de 5,2 millions d’entreprises, selon l’INSEE (2025). L’État actionnaire est en outre en conflit d’intérêts",
  ['INSEE2025Entreprises'])

R(P('la finance produit elle des externalites'),
  "ce qui explique que le développement financier soit associé, jusqu’à un certain seuil, à une croissance plus forte.",
  "ce qui explique que le développement financier soit associé à une croissance plus forte jusqu’à un seuil que Arcand et al. (2015) situent vers un crédit au secteur privé de 100 % du PIB.",
  [ARCAND2015])
R(P('la finance produit elle des externalites'),
  "et d’une forte hausse de la dette publique, que supportent les contribuables",
  "et d’une forte hausse de la dette publique, de 86 % en moyenne dans les trois années qui suivent, que supportent les contribuables")

R(P('lentreprise peut elle porter la transition'),
  "les entreprises pionnières peuvent ainsi conquérir de nouveaux marchés, comme les batteries ou les énergies renouvelables.",
  "les entreprises pionnières peuvent ainsi conquérir de nouveaux marchés, comme les batteries ou les énergies renouvelables, que l’État soutient : la moitié des 54 milliards d’euros du plan France 2030 finance la décarbonation et les technologies vertes, selon le Sénat (2026).",
  ['Senat2026France2030'])

R(P('dhier a aujourdhui'),
  "La croissance des économies industrielles n’a pas buté sur une insuffisance chronique de la demande :",
  "La croissance des économies industrielles n’a pas buté sur une insuffisance chronique de la demande, même si son rythme dépend de l’offre, la croissance française passant de 2,33 % par an avant 2008 à 0,88 % ensuite selon l’INSEE (2026) :",
  ['INSEEcroiss'])

R(P('existe t il une taille optimale'),
  "La taille minimale efficace varie fortement selon les secteurs :",
  "La taille minimale efficace varie fortement selon les secteurs, ce que traduit la structure du tissu productif : 96,5 % des 5,2 millions d’entreprises françaises sont des microentreprises, mais les grandes entreprises et les entreprises de taille intermédiaire produisent 58 % de la valeur ajoutée, selon l’INSEE (2025) ;",
  ['INSEE2025Entreprises'])

R(P('les crypto actifs institutionnalisation'),
  "mais leur diffusion priverait les banques centrales de leur maîtrise des conditions monétaires.",
  "mais leur diffusion priverait les banques centrales de leur maîtrise des conditions monétaires, et celle des stablecoins en dollars renforcerait une monnaie qui représente déjà 56,7 % des réserves de change mondiales, selon le Fonds monétaire international (2026).",
  ['FMI2026COFER'])

R(P('peut on concilier croissance'),
  "d’où l’intérêt de mesurer l’empreinte carbone.",
  "d’où l’intérêt de mesurer l’empreinte carbone, dont un peu plus de la moitié provient en France des émissions importées, selon Grenier et al. (2026).",
  ['INSEE2026Empreinte'])

R(P('quel peut etre le lien entre protectionnisme'),
  "En économie ouverte, une partie de la demande supplémentaire se porte sur les importations.",
  "En économie ouverte, une partie de la demande supplémentaire se porte sur les importations, et la tentation protectionniste est revenue : le droit de douane moyen appliqué par les États-Unis atteint 18 à 20 % en 2025, selon la Banque de France (2025).",
  ['BDF2025Protectionnisme'])
R(P('quel peut etre le lien entre protectionnisme'),
  "une partie de la relance profite aux producteurs étrangers et creuse le déficit extérieur, comme en 1981.",
  "une partie de la relance profite aux producteurs étrangers et creuse le déficit extérieur, comme en 1981, dans un pays dont le déficit des échanges de biens atteint encore 69,2 milliards d’euros en 2025 selon la Direction générale des douanes et droits indirects (2026).",
  ['Douane2026Bilan2025'])
R(P('quel peut etre le lien entre protectionnisme'),
  "ont suscité des représailles qui ont contribué à l’effondrement du commerce mondial pendant la Grande Dépression.",
  "ont suscité des représailles qui ont contribué à l’effondrement du commerce mondial pendant la Grande Dépression ; plus près de nous, le volume des échanges mondiaux a chuté de 12,2 % en 2009, selon l’OMC (2010).",
  ['OMC2010'])

R(P('inegalites economiques et croissance'),
  "Les écarts de rémunération récompensent en outre l’effort,",
  "Les 10 % de ménages les plus riches détiennent ainsi près de la moitié du patrimoine brut, selon Cheloudko et al. (2024). Les écarts de rémunération récompensent en outre l’effort,",
  ['CheChe2024'])
R(P('inegalites economiques et croissance'),
  "La croissance elle-même peut accroître les inégalités,",
  "En France, 47,6 % des fils d’ouvriers sont eux-mêmes devenus ouvriers, selon l’INSEE (2023), signe que les inégalités se transmettent. La croissance elle-même peut accroître les inégalités,",
  ['INSEE2023MobiliteFQP'])

R(P('la recomposition des chaines de valeur'),
  "ont mis en lumière la fragilité de ces chaînes.",
  "ont mis en lumière la fragilité de ces chaînes, dont la part dans les exportations mondiales était déjà passée de 42 % en 2008 à 38 % en 2015, selon Cigna et al. (2022).",
  ['BCE2022'])

R(P('relance keynesienne et lutte contre le chomage'),
  "Or le chômage français est en grande partie structurel, comme le montre l’écart réduit entre chômage effectif et chômage structurel.",
  "Or le chômage français est en grande partie structurel : la Banque de France (2026) estime le chômage structurel à 7,8 % en 2025, à peine en dessous du taux effectif de 8,2 % au troisième trimestre 2026 mesuré par l’INSEE (2026).")

R(P('les effets economiques de limmigration'),
  "alors que les entreprises de certains secteurs peinent à recruter.",
  "alors que les entreprises de certains secteurs peinent à recruter et déclarent environ 435 800 emplois vacants au premier trimestre 2026, selon la Direction de l’animation de la recherche, des études et des statistiques (2026).",
  ['DARES2026Vacancies'])

R(P('les conditions defficacite de la politique monetaire'),
  "La deuxième condition tient aux canaux de transmission.",
  "La deuxième condition tient aux canaux de transmission, dont la puissance est réelle : selon le modèle Mésange présenté par Bardaji et al. (2017), une hausse durable de 100 points de base des taux réduit le PIB de 3 % à long terme.",
  ['Bardaji2017'])

R(P('les risques pour linnovation dune regulation'),
  "Cunningham et al. (2021) montrent que certaines acquisitions visent à supprimer des projets concurrents, ce qu’ils appellent des acquisitions prédatrices.",
  "Cunningham et al. (2021) montrent que 5,3 à 7,4 % des acquisitions pharmaceutiques visent à supprimer des projets concurrents, ce qu’ils appellent des acquisitions prédatrices, alors que les géants du numérique ont racheté quatre-vingt-dix sociétés en 2016, contre dix-huit en 2000, selon Hyppolite et Michon (2018).",
  ['HyppoliteMichon2018'])

R(P('limpact du niveau des taux directeurs'),
  "notamment face à un choc d’offre.",
  "notamment face à un choc d’offre, comme celui de 2026, qui porte l’inflation de la zone euro à 4,0 % en octobre selon Eurostat (2026).",
  ['Eurostat2026IPCHOct'])

R(P('la delimitation du marche pertinent'),
  "Les autorités s’appuient sur les caractéristiques des produits,",
  "Sur le marché ainsi défini, la concentration se mesure par l’indice de Herfindahl-Hirschman, qui varie de 0 à 10 000 en cas de monopole, selon Spector (2019). Les autorités s’appuient sur les caractéristiques des produits,",
  ['Spector2019'])
R(P('la delimitation du marche pertinent'),
  "La délimitation est enfin un enjeu stratégique :",
  "La délimitation est enfin un enjeu stratégique, comme l’a montré l’amende de 4,34 milliards d’euros infligée à Google par la Commission européenne (2018) sur un marché des systèmes d’exploitation mobiles sous licence :",
  ['CommissionEuropeenne2018'])

R(P('les risques pour la stabilite des monnaies nationales'),
  "et la domination des stablecoins en dollars renforcerait l’influence monétaire des États-Unis.",
  "et la domination des stablecoins en dollars renforcerait l’influence monétaire des États-Unis, dont la monnaie représente déjà 56,7 % des réserves de change mondiales, selon le Fonds monétaire international (2026).",
  ['FMI2026COFER'])

R(P('la banque est elle encore'),
  "contre 1,7 % pour les PME.",
  "contre 1,7 % pour les PME, selon la Banque de France (2026).")

R(P('en quoi les specificites du marche du travail'),
  "ce qui explique la coexistence de chômeurs et d’emplois vacants, que l’on observe aujourd’hui en France.",
  "ce qui explique la coexistence de chômeurs et d’emplois vacants, que l’on observe aujourd’hui en France, où le taux de chômage atteint 8,2 % au troisième trimestre 2026, selon l’INSEE (2026).",
  ['INSEE2026Chomage3T'])

R(P('une situation dinformation imparfaite'),
  "L’aléa moral, enfin, conduit un agent assuré ou protégé à prendre plus de risques.",
  "L’aléa moral, enfin, conduit un agent assuré ou protégé à prendre plus de risques. Ces frictions pèsent sur les entreprises françaises : les défaillances atteignent environ 71 000 sur un an, soit près de 20 % au-dessus de la moyenne 2010-2019, selon la Banque de France (2026).",
  ['BDF2026DefaillancesOct'])
R(P('une situation dinformation imparfaite'),
  "et Stigler (1971) montre que les régulateurs peuvent être capturés par les entreprises qu’ils contrôlent.",
  "et Stigler (1971) montre que les régulateurs peuvent être capturés par les entreprises qu’ils contrôlent. Les crises bancaires rappellent le coût des défaillances non corrigées : la dette publique augmente de 86 % en moyenne dans les trois ans qui suivent, selon Reinhart et Rogoff (2009).",
  ['ReinhartRogoff2009'])

R(P('dans quelles mesures lintervention'),
  "La fonction de redistribution corrige les inégalités produites par le marché,",
  "La fonction de redistribution corrige les inégalités produites par le marché : en tenant compte des services publics, 56 % des personnes reçoivent plus qu’elles ne versent, selon l’INSEE (2026a),",
  ['INSEE2026Redistribution@a', 'INSEE2026IP2106@b'])
R(P('dans quelles mesures lintervention'),
  "Le niveau élevé de la dépense publique et du déficit en France",
  "Le niveau élevé de la dépense publique, de 1 744 milliards d’euros en 2026 selon le Sénat (2026), et du déficit en France",
  ['Senat2026PLFG'])

R(P('quels peuvent etre les freins'),
  "comme lors de la relance française de 1981.",
  "comme lors de la relance française de 1981 ; la France affiche encore un déficit des échanges de biens de 69,2 milliards d’euros en 2025, selon la Direction générale des douanes et droits indirects (2026).",
  ['Douane2026Bilan2025'])
R(P('quels peuvent etre les freins'),
  "Avec une dette élevée, toute relance accroît la charge d’intérêts",
  "Avec une dette de 119,6 % du PIB à la fin du troisième trimestre 2026, selon l’INSEE (2026), toute relance accroît la charge d’intérêts",
  ['INSEE2026Dette'])

R(P('a quelles strategies les entreprises du secteur'),
  "Ces stratégies se heurtent cependant à la contrainte de financement :",
  "Ces stratégies se heurtent cependant à la contrainte de financement, dans un contexte où le SMIC atteint déjà 62,5 % du salaire médian, selon le Groupe d’experts sur le SMIC (2025) :",
  ['GroupeExpertsSMIC2025'])

R(P('dans les dernieres decennies les entreprises'),
  "Les prestataires spécialisés bénéficient en effet d’économies d’échelle et d’expérience,",
  "Demmou (2010) attribue à ce mouvement environ 25 % du recul de l’emploi industriel français entre 1980 et 2007. Les prestataires spécialisés bénéficient en effet d’économies d’échelle et d’expérience,")
R(P('dans les dernieres decennies les entreprises'),
  "comme l’ont montré les crises récentes pour les approvisionnements.",
  "comme l’ont montré les crises récentes pour les approvisionnements, le commerce mondial de biens ayant reculé de 18,5 % entre les premiers semestres 2019 et 2020, selon l’OMC (2020).",
  ['OMC2020'])

R(P('dans quelles mesures lintervention'), "INSEE (2026). L’interv", "INSEE (2026b). L’interv")

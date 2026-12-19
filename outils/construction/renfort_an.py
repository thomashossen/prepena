"""Lot C3 : corrigés AN renforcés."""
from annales_renfort import R
from annales_reprise import REPRISE

def A(debut):
    c = [x for x in REPRISE if x.startswith('an|' + debut)]
    assert len(c) == 1, debut
    return c[0]

R(A('analysez les determinants des choix de localisation'),
  "Une baisse des coûts de transport peut alors renforcer la concentration plutôt que la réduire,",
  "L’Île-de-France illustre cette logique : elle concentre environ 31 % du PIB national pour 19 % de la population, selon l’INSEE (2026). Une baisse des coûts de transport peut alors renforcer la concentration plutôt que la réduire,")
R(A('analysez les determinants des choix de localisation'),
  "Les politiques territoriales cherchent aussi à orienter les localisations,",
  "Les politiques territoriales cherchent aussi à orienter les localisations, notamment vers les quartiers prioritaires de la politique de la ville, qui comptent 5,3 millions d’habitants selon l’INSEE (2024),")

R(A('discutez la pertinence dune lecture de la crise globale'),
  "si bien que l’activité a rebondi dès 2021.",
  "si bien que l’activité a rebondi dès 2021, après un recul du PIB français de 13,8 % au deuxième trimestre 2020 selon l’INSEE (2020).")

R(A('analysez dans quelle mesure les politiques publiques peuvent accroitre'),
  "Les investissements dans les facteurs ont un effet plus durable que les aides ponctuelles,",
  "L’État soutient aussi l’innovation localisée par le plan France 2030, doté de 54 milliards d’euros, selon le Sénat (2026). Les investissements dans les facteurs ont un effet plus durable que les aides ponctuelles,",
  ['Senat2026France2030'])
R(A('analysez dans quelle mesure les politiques publiques peuvent accroitre'),
  "À l’échelle nationale, une politique d’attractivité n’est donc efficace que si elle attire des activités nouvelles, notamment étrangères,",
  "À l’échelle nationale, une politique d’attractivité n’est donc efficace que si elle attire des activités nouvelles, notamment étrangères, comme les 93 milliards d’euros d’investissements annoncés au sommet Choose France de 2026, selon la Direction générale des entreprises (2026),")

R(A('analysez dans quelle mesure lintelligence artificielle'),
  "L’accompagnement des transitions professionnelles est l’autre enjeu :",
  "L’accompagnement des transitions professionnelles est l’autre enjeu, alors que 18 % seulement des entreprises implantées en France utilisent l’intelligence artificielle en 2025, selon l’INSEE (2026a) :")

R(A('les enjeux economiques du commerce entre lunion europeenne'),
  "Ces échanges ont contribué à la désinflation des années 2000 et 2010 et au dynamisme des exportations européennes.",
  "Ces échanges ont contribué à la désinflation des années 2000 et 2010 et au dynamisme des exportations européennes, dans un commerce mondial passé d’environ un quart du PIB mondial en 1970 à plus de 60 % en 2008, selon la Banque mondiale (2026).",
  ['BanqueMondiale2026WDI'])
R(A('les enjeux economiques du commerce entre lunion europeenne'),
  "Ces pertes, concentrées sur les travailleurs peu qualifiés des régions industrielles,",
  "Autor et al. (2013) attribuent ainsi au choc chinois environ un quart du recul de l’emploi manufacturier américain entre 1990 et 2007. Ces pertes, concentrées sur les travailleurs peu qualifiés des régions industrielles,")
R(A('les enjeux economiques du commerce entre lunion europeenne'),
  "Elle a donc adopté une stratégie de réduction des risques plutôt que de découplage :",
  "La Chine dégage d’ailleurs un excédent commercial record d’environ 1 190 milliards de dollars en 2025, selon Reuters (2026). L’Union a donc adopté une stratégie de réduction des risques plutôt que de découplage :")

R(A('les risques pour la stabilite des monnaies nationales'),
  "la domination des stablecoins en dollars renforcerait en outre l’influence monétaire des États-Unis,",
  "la domination des stablecoins en dollars renforcerait en outre l’influence monétaire des États-Unis, dont la monnaie représente déjà 56,7 % des réserves de change mondiales selon le Fonds monétaire international (2026),",
  ['FMI2026COFER'])

R(A('appreciez la capacite des entreprises'),
  "La transition est ainsi une source d’opportunités pour les entreprises capables d’anticiper, autant qu’une contrainte.",
  "La transition est ainsi une source d’opportunités pour les entreprises capables d’anticiper, autant qu’une contrainte, d’autant que l’État y consacre environ 27 milliards d’euros du plan France 2030, selon le Sénat (2026).",
  ['Senat2026France2030'])
R(A('appreciez la capacite des entreprises'),
  "Ces instruments transforment progressivement la gouvernance des entreprises,",
  "Ils répondent à un enjeu mesurable : l’empreinte carbone de la France atteint encore 571 millions de tonnes en 2025, dont un peu plus de la moitié importée, selon Grenier et al. (2026). Ces instruments transforment progressivement la gouvernance des entreprises,",
  ['INSEE2026Empreinte'])

R(A('analysez les externalites produites par la finance'),
  "Cette information est un bien public en partie :",
  "L’enjeu est européen : les fonds de capital-risque ont levé 130 milliards de dollars dans l’Union entre 2013 et 2023, contre 924 milliards aux États-Unis, selon la Commission européenne (2025). Cette information est un bien public en partie :",
  ['CommissionUEI2025'])
R(A('analysez les externalites produites par la finance'),
  "et d’une forte hausse de la dette publique, que supportent les contribuables",
  "et d’une forte hausse de la dette publique, de 86 % en moyenne dans les trois années qui suivent, que supportent les contribuables")

R(A('expliquez le ralentissement des gains'),
  "Ces explications rendent compte d’un ralentissement durable,",
  "En France, la croissance est ainsi passée de 2,33 % par an avant 2008 à 0,88 % ensuite, selon l’INSEE (2026). Ces explications rendent compte d’un ralentissement durable,")

R(A('discutez les effets dune augmentation du salaire minimum'),
  "cette prédiction trouve une pertinence particulière en France, où le salaire minimum est élevé,",
  "cette prédiction trouve une pertinence particulière en France, où le salaire minimum, qui concerne environ 2,2 millions de salariés selon la DARES (2025), atteint 62,5 % du salaire médian selon le Groupe d’experts sur le SMIC (2025),")
R(A('discutez les effets dune augmentation du salaire minimum'),
  "Le salaire minimum peut aussi réduire le turnover",
  "Card et Krueger (1994) observent même une légère hausse de l’emploi dans le New Jersey. Le salaire minimum peut aussi réduire le turnover")

R(A('lefficacite de la politique monetaire en europe'),
  "La zone euro n’est pas une zone monétaire optimale au sens de Mundell (1961),",
  "La zone euro, qui compte vingt-et-un membres depuis 2026, n’est pas une zone monétaire optimale au sens de Mundell (1961),")
R(A('lefficacite de la politique monetaire en europe'),
  "La BCE doit donc arbitrer :",
  "Le modèle Mésange présenté par Bardaji et al. (2017) chiffre cet effet : une hausse durable de 100 points de base réduit le PIB de 3 % à long terme. La BCE doit donc arbitrer :",
  ['Bardaji2017'])

R(A('discutez les enjeux pour linnovation de la regulation'),
  "ce qu’ils appellent des acquisitions prédatrices :",
  "ce qu’ils appellent des acquisitions prédatrices, entre 5,3 et 7,4 % des rachats dans la pharmacie, alors que les géants du numérique ont racheté quatre-vingt-dix sociétés en 2016, contre dix-huit en 2000, selon Hyppolite et Michon (2018) :",
  ['HyppoliteMichon2018'])
R(A('discutez les enjeux pour linnovation de la regulation'),
  "Le droit de la concurrence, qui sanctionne après coup des abus longs à établir, s’est révélé trop lent",
  "Le droit de la concurrence, qui sanctionne après coup des abus longs à établir, comme l’amende de 4,34 milliards d’euros infligée à Google par la Commission européenne (2018), s’est révélé trop lent",
  ['CommissionEuropeenne2018'])

R(A('pourquoi la france sest elle desindustrialisee'),
  "Les grandes entreprises françaises ont enfin souvent préféré produire à l’étranger",
  "La France ne compte d’ailleurs que 152 500 entreprises exportatrices au troisième trimestre 2025, contre environ 300 000 en Allemagne, selon Got et Lakrafi (2026). Les grandes entreprises françaises ont enfin souvent préféré produire à l’étranger",
  ['GotLakrafi2026'])

R(A('analysez la recomposition des chaines de valeur'),
  "ont mis en lumière la fragilité de chaînes optimisées pour le seul coût.",
  "ont mis en lumière la fragilité de chaînes optimisées pour le seul coût, dont la part dans les exportations mondiales était déjà passée de 42 % en 2008 à 38 % en 2015, selon Cigna et al. (2022).",
  ['BCE2022'])
R(A('analysez la recomposition des chaines de valeur'),
  "La fermeture d’une usine ou d’un port suffisait à interrompre la production de secteurs entiers à l’autre bout du monde.",
  "La fermeture d’une usine ou d’un port suffisait à interrompre la production de secteurs entiers à l’autre bout du monde, et le commerce mondial de biens a reculé de 18,5 % entre les premiers semestres 2019 et 2020, selon l’OMC (2020).",
  ['OMC2020'])
R(A('analysez la recomposition des chaines de valeur'),
  "Les relocalisations restent donc rares et ciblées sur les produits stratégiques,",
  "Les relocalisations restent donc rares et ciblées sur les produits stratégiques, à l’image des 8,7 milliards d’euros d’aides publiques programmées pour les semi-conducteurs de 2018 à 2025, selon la Cour des comptes (2026),")

R(A('les inegalites sont elles un obstacle'),
  "Dans une économie ouverte aux capitaux, ce lien s’affaiblit toutefois,",
  "La concentration reste forte : les 10 % de ménages les plus riches détiennent près de la moitié du patrimoine brut, selon Cheloudko et al. (2024). Dans une économie ouverte aux capitaux, ce lien s’affaiblit toutefois,",
  ['CheChe2024'])
R(A('les inegalites sont elles un obstacle'),
  "Il suggère que l’enjeu n’est pas de supprimer les inégalités,",
  "À l’échelle mondiale, les 10 % les plus riches perçoivent 52 % du revenu et détiennent 76 % du patrimoine, selon Chancel et al. (2022). Il suggère que l’enjeu n’est pas de supprimer les inégalités,",
  ['WIL2022'])
R(A('les inegalites sont elles un obstacle'),
  "que freinent les inégalités de patrimoine et de réussite scolaire.",
  "que freinent les inégalités de patrimoine et de réussite scolaire : 47,6 % des fils d’ouvriers sont eux-mêmes devenus ouvriers, selon l’INSEE (2023).",
  ['INSEE2023MobiliteFQP'])

R(A('discutez des effets economiques de limmigration'),
  "Dans une population vieillissante, l’immigration soutient en outre la population active",
  "Dans une population vieillissante, où le solde naturel est devenu négatif en 2025 avec 645 000 naissances pour 651 000 décès selon l’INSEE (2026), l’immigration soutient en outre la population active")
R(A('discutez des effets economiques de limmigration'),
  "La politique migratoire a donc moins intérêt à se focaliser sur les flux",
  "Les besoins existent : les entreprises déclarent environ 435 800 emplois vacants au premier trimestre 2026, selon la DARES (2026). La politique migratoire a donc moins intérêt à se focaliser sur les flux",
  ['DARES2026Vacancies'])

R(A('la transition energetique peut elle devenir'),
  "dont la facture pèse sur la balance commerciale",
  "dont la facture, de 44,2 milliards d’euros en 2025 selon la Direction générale du Trésor (2026), pèse sur la balance commerciale",
  ['DGTresor2026Resultats'])
R(A('la transition energetique peut elle devenir'),
  "Pisani-Ferry et Mahfouz (2023) soulignent ainsi que la transition aura des coûts à court terme,",
  "Pisani-Ferry et Mahfouz (2023) chiffrent l’effort à 66 milliards d’euros par an, soit 2,3 points de PIB, et soulignent que la transition aura des coûts à court terme,")
R(A('la transition energetique peut elle devenir'),
  "Elle exige un financement massif, public et privé,",
  "Elle exige un financement massif, public et privé, que le rapport de Draghi (2024) chiffre, avec la défense et le numérique, à 750 à 800 milliards d’euros supplémentaires par an pour l’Union,")

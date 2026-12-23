"""Lot C3 : notes INSP et INET — fidélité au dossier et renforts."""
from annales_renfort import R

CC = ('inet-int-cb2-2027#1', 'insp-cb2-2027#1')   # même dossier « circuits courts »
for c in CC:
    # le Pôle interministériel de prospective et d’anticipation des mutations économiques (2017) ne donne aucune part de l'approvisionnement local des chaînes de la grande distribution
    R(c, " : les grandes surfaces vendent encore près des deux tiers des produits alimentaires, selon le Céreq (2022), et leurs chaînes s’approvisionnent localement pour moins de 5 % de leurs achats, selon le Pôle interministériel de prospective et d’anticipation des mutations économiques (2017).",
      " : les grandes surfaces vendent encore près des deux tiers des produits alimentaires, selon le Céreq (2022).")
    # le chiffre de 5 % est une estimation d'Interbio Normandie citée par le rapport
    R(c, "ne s’approvisionne qu’à hauteur d’environ 5 % en produits locaux, selon le Pôle interministériel de prospective et d’anticipation des mutations économiques (2017)",
      "ne s’approvisionne qu’à hauteur d’environ 5 % en produits locaux, selon une estimation d’Interbio Normandie reprise par le Pôle interministériel de prospective et d’anticipation des mutations économiques (2017)")
    # 10 % de bio contre 2 % : Pour la Solidarité (2015) et le CIRAD cité par CCFD-Terre Solidaire (doc. 3)
    R(c, "selon le même document et le Labo de l’ESS (2021).",
      "selon le même document et le CIRAD, cité par la page de CCFD-Terre Solidaire (2024).")

# --- Propositions étoffées par des sources extérieures au dossier ---
R('insp-cb1-2027#1', "Les dépenses fiscales doivent être réexaminées selon leur coût et leur ciblage,",
  "Les dépenses fiscales, dont les 474 mesures recensées ont coûté 105,6 milliards d’euros en 2025 contre 54,6 milliards en 2005 selon la Cour des comptes résumée par Péan (2026), doivent être réexaminées selon leur coût et leur ciblage,",
  ['Pean2026Legifiscal'])
R('insp-cb2-2027#1', "Il n’y a pas de circuits courts sans terres agricoles proches des villes.",
  "Il n’y a pas de circuits courts sans terres agricoles proches des villes, alors que 320 000 hectares d’espaces naturels, agricoles et forestiers ont été consommés entre 2009 et 2022, selon l’INSEE (2024).",
  ['INSEE2024Artificialisation'])
R('insp-cb3-2027#1', "Le dossier montre que les salariés des petites entreprises accèdent moins à la formation continue.",
  "Les salariés des petites entreprises accèdent moins à la formation continue : les très petites entreprises emploient près d’un quart des salariés, mais ne regroupent que 10 % des salariés formés, selon Dubois (2025).",
  ['Cereq2025TPE'])
R('insp-cb5-2027#1', "Le déclassement des immigrés tient en partie à la non-reconnaissance de leurs diplômes et de leur expérience.",
  "Le taux d’emploi des immigrés de 15 à 64 ans n’est que de 62,4 % en 2024, contre 71,4 % pour les personnes sans ascendance migratoire directe, selon l’INSEE (2025), et leur déclassement tient en partie à la non-reconnaissance de leurs diplômes et de leur expérience.",
  ['INSEE2025EmploiImmigres'])
R('insp-cb6-2027#1', "inciterait les acteurs à choisir le régulateur le moins exigeant.",
  "inciterait les acteurs à choisir le régulateur le moins exigeant. L’enjeu est réel : à la fin de la période transitoire, 283 prestataires avaient été autorisés dans l’Union, dont 31 par la France, deuxième pays d’implantation, selon l’Autorité des marchés financiers (2026).",
  ['AMF2026MiCA'])
R('insp-cb3-2026#1', "elle devient coûteuse et retarde les réallocations nécessaires lorsqu’elle se prolonge dans des secteurs en déclin.",
  "elle devient coûteuse, 25 milliards d’euros en 2020 et 9 milliards en 2021 selon Fontaine et Roux (2022), et retarde les réallocations nécessaires lorsqu’elle se prolonge dans des secteurs en déclin.",
  ['FontaineRoux2022'])
R('insp-cb3-2026#1', "Pour une prochaine crise, les aides devraient être calibrées",
  "Les principaux dispositifs mobilisaient 206 milliards d’euros à la fin de mars 2021, soit 9 % du PIB, selon France Stratégie (2021). Pour une prochaine crise, les aides devraient être calibrées",
  ['FranceStrategie2021Coeure'])
R('insp-cb4-2026#1', "L’assurance et les fonds de mutualisation permettent de partager ce risque, mais leur diffusion reste incomplète, notamment dans l’élevage et l’arboriculture.",
  "L’assurance et les fonds de mutualisation permettent de partager ce risque, mais leur diffusion reste incomplète : l’assurance récolte ne couvrait que 17 % de la surface agricole utile en 2022, malgré une enveloppe publique portée à 600 millions d’euros en 2025, selon Benoît et al. (2026).",
  ['AN2026AssuranceRecolte'])
R('insp-cb4-2026#1', "Le départ à la retraite d’un exploitant sur deux d’ici 2030",
  "Le départ à la retraite d’un exploitant sur deux d’ici 2030, la moitié des exploitations étant dirigées par au moins un exploitant de 55 ans ou plus selon l’INSEE (2024a),",
  ['INSEE2024ExploitantsAgri@a'])
R('insp-cb2-2025#1', "Le déploiement des bornes doit désormais viser",
  "La France comptait 185 501 points de recharge ouverts au public à la fin de 2025, en hausse de 20 % sur un an, selon l’Avere-France (2026). Le déploiement des bornes doit désormais viser",
  ['Avere2026Recharge'])
R('insp-cb2-2025#1', "et que les sous-traitants de la motorisation thermique, les plus menacés, soient accompagnés dans leur reconversion.",
  "et que les sous-traitants de la motorisation thermique, les plus menacés, soient accompagnés dans leur reconversion. L’enjeu industriel est d’autant plus net qu’en 2025, les immatriculations de voitures électriques neuves ont dépassé de moitié la production française, selon l’INSEE (2026).",
  ['INSEE2026ProductionVE'])
R('insp-cb3-2025#1', "au moment où le crédit est le plus cher.",
  "au moment où le crédit est le plus cher : sans retards de paiement, les PME et les microentreprises auraient disposé de 13 milliards d’euros de trésorerie supplémentaire en 2024, selon l’Observatoire des délais de paiement (2026).",
  ['ODP2026Rapport'])
R('insp-cb4-2025#1', "ce qui suppose d’alléger la réduction de loyer de solidarité en contrepartie d’engagements de production.",
  "ce qui suppose de poursuivre l’allègement de la réduction de loyer de solidarité, ramenée de 1,3 à 1,1 milliard d’euros pour 2025 selon le ministère du Logement (2025), en contrepartie d’engagements de production.",
  ['MinLogement2025RLS'])
R('insp-cb5-2025#1', "Le prix payé pour prélever l’eau doit refléter sa rareté,",
  "Le prix moyen de l’eau et de l’assainissement atteint 4,89 euros le mètre cube au 1er janvier 2025, selon l’Observatoire des services publics d’eau et d’assainissement (2026), mais le prix payé pour prélever l’eau doit aussi refléter sa rareté,",
  ['OFB2026SISPEA'])
R('insp-officiel-2026-concours-externe#1', "qui avantage les pays disposant des plus grandes marges budgétaires, est la principale menace pour le marché intérieur.",
  "qui avantage les pays disposant des plus grandes marges budgétaires, est la principale menace pour le marché intérieur : entre mars et juillet 2020, l’Allemagne a concentré 58 % des plafonds d’aides d’État autorisés par la Commission, contre 14 % pour la France, selon Hermet et de Franclieu (2020).",
  ['HermetFranclieu2020'])
R('insp-officiel-2026-concours-interne#1', "Aghion (2025) observe que les entreprises françaises qui adoptent l’IA",
  "En 2025, 18 % seulement des entreprises implantées en France utilisent au moins une technologie d’intelligence artificielle, contre 20 % dans l’Union, selon l’INSEE (2026), alors que l’OCDE (2026) en attend un gain de productivité de 0,2 à 0,6 point par an. Aghion (2025) observe que les entreprises françaises qui adoptent l’IA",
  ['INSEE2026TIC', 'OCDE2026IA'])
R('insp-officiel-2026-troisième-concours#1', "le principal frein est l’absence de proposition.",
  "le principal frein est l’absence de proposition : l’épargne solidaire atteint 34 milliards d’euros à la fin de 2025, en hausse de 15 %, mais ne représente que 0,52 % de l’épargne financière des ménages, selon l’association Financer Accompagner Impacter Rassembler (2026).",
  ['FAIR2026Barometre'])

"""Lot C3-5 : derniers paragraphes faibles des corrigés IFP, Police et CFP (chiffres vérifiés dans le cours ou le recueil)."""
from annales_renfort import R
from annales_reprise import REPRISE

def K(debut):
    c = [x for x in REPRISE if x.startswith(debut)]
    assert len(c) == 1, debut
    return c[0]

R(K('ifp|les enjeux economiques du commerce entre'),
  "comme les terres rares, le graphite ou les composants de batteries,",
  "comme les terres rares, dont la Chine assure 69,2 % de la production mondiale en 2024 et traite environ 90 %, selon l’U.S. Geological Survey (2025), le graphite ou les composants de batteries,",
  ['USGS2025REE'])
R(K('ifp|la fiscalite face aux choix'),
  "Pour les entreprises et les capitaux, très mobiles, la concurrence fiscale conduit les États à baisser leurs taux pour attirer les bases,",
  "Pour les entreprises et les capitaux, très mobiles, la concurrence fiscale conduit les États à baisser leurs taux pour attirer les bases, comme la France, dont le taux normal de l’impôt sur les sociétés est de 25 % depuis 2022 pour un produit de 62 milliards d’euros en 2025, selon Vie publique (2026),",
  ['ViePublique2026Recettes'])
R(K('ifp|les risques pour la stabilite des monnaies'),
  "et l’effondrement de TerraUSD en mai 2022 a montré la fragilité des jetons algorithmiques.",
  "et l’effondrement de TerraUSD en mai 2022, qui a effacé 99 % de sa valeur selon Hossen et Gauthier (2024), a montré la fragilité des jetons algorithmiques.",
  ['Hossen2024'])
R(K('ifp|limmigration profite'),
  "L’effet sur les finances publiques est en général faible,",
  "Leur insertion reste incomplète : le taux d’emploi des immigrés de 15 à 64 ans est de 62,4 % en 2024, contre 71,4 % pour les personnes sans ascendance migratoire directe, selon l’INSEE (2025). L’effet sur les finances publiques est en général faible,",
  ['INSEE2025EmploiImmigres'])
R(K('ifp|pourquoi la separation'),
  "c’est un aléa moral, qui pousse à une taille excessive et fait du contribuable l’assureur des pertes de marché.",
  "c’est un aléa moral, qui pousse à une taille excessive et fait du contribuable l’assureur des pertes de marché, alors que le coût budgétaire net médian d’une crise bancaire systémique atteint 10 % du PIB, selon Laeven et Valencia (2020).",
  ['LaevenValencia2020'])
R(K('ifp|les facteurs structurels'),
  "La désindustrialisation désigne le recul de la part de l’industrie dans l’emploi et la valeur ajoutée.",
  "La désindustrialisation désigne le recul de la part de l’industrie dans l’emploi et la valeur ajoutée : en France, l’industrie manufacturière représente 9,3 % du PIB en 2023, selon Esratty et al. (2025), contre 22,3 % de la valeur ajoutée en 1970, selon Rignols (2016).",
  ['INSEE2025EntreprisesIndustrielles', 'INSEE2016PoidsManufacturier'])
R(K('police|les risques pour la stabilite des monnaies'),
  "c’est une forme de dollarisation numérique,",
  "c’est une forme de dollarisation numérique, qui prolonge une dollarisation ancienne : Reinhart et al. (2003) recensaient au début des années 2000 vingt-deux économies où les actifs en devises dépassaient largement la moitié des dépôts ou de la dette publique ;",
  ['Reinhart2003'])
R(K('police|les crypto actifs institutionnalisation'),
  "et soumet les émetteurs de stablecoins à des exigences de réserves.",
  "et soumet les émetteurs de stablecoins à des exigences de réserves : à la fin de la période transitoire, 283 prestataires y étaient autorisés dans l’Union, dont 31 en France, selon l’Autorité des marchés financiers (2026).",
  ['AMF2026MiCA'])
R(K('police|les effets economiques de limmigration'),
  "mais plus souvent au chômage, ce qui réduit leurs cotisations.",
  "mais plus souvent au chômage, ce qui réduit leurs cotisations : leur taux d’emploi n’est que de 62,4 % en 2024, contre 71,4 % pour les personnes sans ascendance migratoire directe, selon l’INSEE (2025).",
  ['INSEE2025EmploiImmigres'])
R(K('cfp|fluctuations economiques la prevision'),
  "et Kaminsky et Reinhart (1999) que les crises bancaires précèdent souvent les crises de change.",
  "et Kaminsky et Reinhart (1999) que les crises bancaires précèdent souvent les crises de change. L’enjeu est considérable : Laeven et Valencia (2020) recensent 151 crises bancaires systémiques entre 1970 et 2017, dont la perte de production cumulée dépasse en moyenne 25 % du PIB tendanciel.",
  ['LaevenValencia2020'])

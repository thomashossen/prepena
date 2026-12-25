# -*- coding: utf-8 -*-
"""Chiffres cités dans les corrigés des nouveaux concours blancs (« document 4 ») et absents du résumé du document :
une phrase les donne à la fin du résumé, pour que chaque renvoi mène au chiffre (demande de l'auteur, 24 décembre 2026, 14 h 02)."""
import annales_cb14_docs as _14, annales_cb15_docs as _15, annales_cb16_docs as _16, annales_cb17_docs as _17
import annales_fph_cb27_docs as _F

REPERES = {
 ('insp14', 2): 'Autres chiffres du document : les naissances ont reculé de 21 % depuis 2014, alors que le nombre de femmes de 20 à 40 ans a très peu varié. Au terme de leur vie féconde, les femmes nées en 1990 auraient entre 1,89 et 1,98 enfant, celles nées en 1995 entre 1,63 et 1,87.',
 ('insp14', 3): 'Autre chiffre du document : avec un solde migratoire de 230 000 personnes par an, au lieu de 150 000, la population ne diminuerait qu’à partir de 2053.',
 ('insp14', 4): 'Autres chiffres du document : le déficit passerait de 0,2 point de PIB en 2030 à 0,9 point en 2045, puis à 2,4 points en 2070.',
 ('insp14', 7): 'Autres chiffres du document : la prestation partagée d’éducation de l’enfant s’élevait à 450,67 euros par mois en 2024. Un mois de congé de maternité de plus libérerait 35 000 places d’accueil.',
 ('insp14', 8): 'Autres chiffres du document : dans les jeunes générations, le nombre idéal d’enfants se situe autour de 2,3, contre 2,7 il y a vingt-cinq ans. La Hongrie consacrait 2,3 % de son PIB aux familles en 2021. En France, 57 % des enfants de moins de trois ans bénéficiaient d’un accueil formel en 2023 ; la part est de 19 % pour les familles pauvres et de 71 % pour celles où les deux parents travaillent.',
 ('insp15', 1): 'Autres chiffres du document : les transports ont émis 123 millions de tonnes d’équivalent CO2 en 2025. L’âge moyen des voitures était de 11,4 ans au début de 2025.',
 ('insp15', 3): 'Autres chiffres du document : l’aide maximale atteignait 13 000 euros en 2024. Une voiture électrique neuve aidée coûtait 36 150 euros en moyenne, et 60 % des bénéficiaires du leasing social appartenaient aux quatrième et cinquième déciles.',
 ('insp15', 4): 'Autres chiffres du document : sur les 95 millions d’euros de gains, 39 viennent de la baisse des particules fines et 18 de celle du CO2. Les diesels forment 72 % des voitures mises au rebut. L’acquéreur économise en moyenne 551 euros de carburant et 256 euros d’entretien.',
 ('insp15', 5): 'Autres chiffres du document : les certificats d’économies d’énergie ont coûté 164 euros par consommateur en 2023. En 2024, l’aide visait des loyers de 100 euros par mois ; les offres commençaient à 54 euros. La prime « coup de pouce » compte 200 000 bénéficiaires par an, pour 3 181 euros chacun, dont 58 % dans la moitié la plus aisée des ménages.',
 ('insp15', 6): 'Autre chiffre du document : l’Espagne et la Slovaquie ont assemblé plus de 60 % des véhicules loués en 2024.',
 ('insp16', 3): 'Autre chiffre du document : 4 113 licences ont été accordées en 2025.',
 ('insp16', 6): 'Autres chiffres du document : la commission se prononce aussi sur près de 2 500 demandes de modification par an. En séance plénière, elle ajourne sa décision dans 34,5 % des cas. Les refus de 2025 sont au nombre de 10.',
 ('insp17', 6): 'Autre chiffre du document : 12 % des conducteurs contrôlés après un accident mortel sont positifs aux stupéfiants.',
 ('insp17', 15): 'Autres chiffres du document : en 2010, 225 tonnes de cannabis avaient été consommées, pour 1 117 millions d’euros ; en 2023, 397 tonnes, pour 2 735 millions.',
 ('ext6', 1): 'Autre chiffre du document : le financement de l’assurance maladie obligatoire représente 11 % du revenu des ménages.',
 ('ext6', 2): 'Autre chiffre du document : en 2017, 37 % des nouvelles admissions en affection de longue durée concernaient des personnes déjà reconnues pour une autre maladie.',
 ('ext6', 3): 'Autres chiffres du document : entre 2015 et 2025, le taux de remboursement est resté proche de 90 % pour les assurés en affection de longue durée ; pour les autres, il est passé de 62,2 à 58,9 %. Les premiers gardent 840 euros par an à leur charge et renoncent 2,5 fois moins souvent à se soigner. Le dispositif représente 5,6 % de la dépense courante de santé.',
 ('ext7', 5): 'Autres chiffres du document : la France distinguait 2 297 groupes de malades, contre 1 200 en Allemagne.',
 ('ext7', 7): 'Autre chiffre du document : l’objectif annoncé est de ramener à 50 % la part du financement liée à l’activité.',
 ('ext8', 1): 'Autres chiffres du document : l’aide à domicile laissait aux bénéficiaires une charge égale à 2,5 % de leurs ressources en 2019. Les établissements médicalisés comptaient 640 000 places en 2021. Entre 2015 et 2022, le nombre de personnes en perte d’autonomie vivant à domicile a baissé de 180 000.',
 ('ext8', 2): 'Autres chiffres du document : 1,39 million de personnes percevaient l’allocation personnalisée d’autonomie à la fin de 2024. La fraction de contribution sociale généralisée versée à la branche, 2,08 %, rapporte 38,6 milliards d’euros, et la journée de solidarité 2,4 milliards.',
 ('ext8', 6): 'Autre chiffre du document : les exonérations de cotisations pour l’emploi à domicile représentent 2 milliards d’euros.',
 ('int1', 2): 'Autre chiffre du document : d’après une enquête de 2025, 84 % des soignants attribuent à leurs conditions de travail la dégradation de leur santé mentale.',
 ('int1', 3): 'Autres chiffres du document : l’hôpital public assure à lui seul 75 % des heures travaillées par les infirmières. Un meilleur soutien social réduit de 2,3 points l’effet de la charge de travail sur les épisodes dépressifs majeurs.',
 ('int2', 1): 'Autres chiffres du document : un établissement de 90 à 119 résidents peut obtenir trois programmes. Plus de 425 établissements y participent déjà. L’assurance maladie supporte 1,5 des 2 milliards d’euros que coûtent les chutes.',
 ('int3', 2): 'Autres chiffres du document : les plus modestes ont 1,6 fois plus de maladies respiratoires chroniques. Entre 2014 et 2021, on comptait 157 coloscopies pour 10 000 personnes chez les 10 % les plus modestes, et 256 chez les 10 % les plus aisés.',
 ('int3', 3): 'Autres chiffres du document : 50,4 % des personnes en difficulté financière jugent leur santé bonne. Elles sont 30 % à fumer chaque jour, contre 10,1 % des plus aisées. Le conseil de bouger trente minutes par jour est connu de 66,4 % des plus diplômés et de 47,5 % des moins diplômés.',
 ('int3', 5): 'Autres chiffres du document : dans les communes les plus défavorisées, le diabète est 1,4 fois plus fréquent chez les hommes et 1,7 fois chez les femmes que dans les plus favorisées.',
}

_D = {'insp14': _14.DOCS, 'insp15': _15.DOCS, 'insp16': _16.DOCS, 'insp17': _17.DOCS, **_F.DOCS}
for (_k, _n), _t in REPERES.items():
    _p = _D[_k][_n - 1][2]
    if _t not in _p:
        _p.append(_t)

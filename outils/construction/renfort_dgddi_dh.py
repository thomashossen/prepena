"""Lot C3 : corrigés DGDDI et DH renforcés (les dissertations communes sont propagées par annales_renfort)."""
from annales_renfort import R
from annales_reprise import REPRISE

def X(pref, debut):
    c = [x for x in REPRISE if x.startswith(pref + '|' + debut)]
    assert len(c) == 1, debut
    return c[0]

R(X('dgddi', 'le systeme financier'),
  "réduisent leurs dépenses pour se désendetter.",
  "réduisent leurs dépenses pour se désendetter. Laeven et Valencia (2020) chiffrent ainsi à plus de 25 % du PIB tendanciel, en moyenne, la perte de production cumulée des 151 crises bancaires systémiques survenues entre 1970 et 2017.",
  ['LaevenValencia2020'])
R(X('dgddi', 'lemploi des seniors'),
  "Le comportement des employeurs est décisif.",
  "Le comportement des employeurs est décisif, alors que le taux d’emploi des 60-64 ans n’était que de 42,4 % en 2024, selon le Sénat (2025).",
  ['Senat2025Seniors'])
R(X('dgddi', 'lemploi des seniors'),
  "ce que les économistes appellent le sophisme de la masse fixe de travail.",
  "ce que les économistes appellent le sophisme de la masse fixe de travail. Le taux d’emploi des 55-64 ans a d’ailleurs atteint 60,4 % en 2024, son plus haut niveau depuis 1975, selon le Sénat (2025), même s’il reste inférieur à la moyenne européenne de 65,2 %.")
R(X('dgddi', 'leffacement industriel'),
  "Le recul de la part de l’industrie ne signifie donc pas nécessairement un déclin de la production :",
  "En France, l’industrie manufacturière ne représente plus que 9,3 % du PIB en 2023, selon Esratty et al. (2025), contre 22,3 % de la valeur ajoutée en 1970, selon Rignols (2016). Ce recul de la part de l’industrie ne signifie pas nécessairement un déclin de la production :",
  ['INSEE2025EntreprisesIndustrielles', 'INSEE2016PoidsManufacturier'])
R(X('dgddi', 'la regulation prudentielle'),
  "La faillite d’une banque se propage en outre aux autres,",
  "Le coût en est considérable : selon Laeven et Valencia (2020), le coût budgétaire net médian d’une crise bancaire systémique atteint 10 % du PIB. La faillite d’une banque se propage en outre aux autres,")
R(X('dh', 'le financement par repartition'),
  "dont la valeur serait soumise aux bulles et aux krachs,",
  "dont la valeur serait soumise aux bulles et aux krachs, comme les 63 100 milliards de dollars d’actifs des plans de retraite par capitalisation des pays de l’OCDE fin 2024, dont 71 % aux États-Unis, selon l’OCDE (2025),",
  ['OCDE2025Pensions'])
R(X('dh', 'dividendes'),
  "La théorie financière relativise l’opposition entre dividendes et investissement.",
  "La théorie financière relativise l’opposition entre dividendes et investissement, même si Fazzari et al. (1988), sur 422 entreprises manufacturières américaines entre 1970 et 1984, montrent que l’investissement des entreprises qui distribuent peu dépend davantage de leurs ressources internes.",
  ['FazzariHubbardPetersen1988'])
R(X('dh', 'la transition energetique'),
  "Cet effort d’investissement répond précisément au diagnostic de stagnation séculaire.",
  "Cet effort d’investissement, que l’État soutient déjà en consacrant environ 27 des 54 milliards d’euros de France 2030 à la décarbonation et aux technologies vertes selon le Sénat (2026), répond précisément au diagnostic de stagnation séculaire.",
  ['Senat2026France2030'])

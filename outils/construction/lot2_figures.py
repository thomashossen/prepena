# -*- coding: utf-8 -*-
"""Lot 2 de l'audit du 25 décembre 2026 : budget, dette, emploi, coût du travail et mesure du pouvoir d'achat.
Sept figures interactives, un tableau des redressements budgétaires, une partie nouvelle en 5.3.1.3 et la question d'oral « Faut-il annuler la dette publique ? ».
Appliqué juste après lot1_figures (construire.py) ; les ancres sont lues dans l'arbre enregistré par PREPENA_DUMP."""
from lot1_figures import _u

BIB = {
    'JaravelEtAl2026': {'type': 'misc', 'author': 'Jaravel, Xavier and Ragot, Xavier and Tavernier, Jean-Luc and Valla, Natacha', 'year': '2026',
        'title': 'Situation tendancielle des finances publiques à horizon 2030', 'howpublished': 'Mission sur la transparence des finances publiques, juillet 2026',
        'note': _u('https://www.igf.gouv.fr/files/igf/files/contributed/Rapports%20de%20mission/2026/Transparence-finances-publiques.pdf')},
    'AuclertEtAl2026Focus': {'type': 'misc', 'author': 'Auclert, Adrien and Jaravel, Xavier and Philippon, Thomas and Ragot, Xavier and Taugourdeau, Emmanuelle', 'year': '2026',
        'title': 'Maîtriser les finances publiques : fixer une trajectoire crédible et transformer la gouvernance', 'howpublished': 'Conseil d’analyse économique, Focus n° 147, octobre 2026',
        'note': _u('https://cae-eco.fr/static/pdf/Focus_147_Synthese_Fipu_261008.pdf')},
    'HCSP2026Focus': {'type': 'misc', 'author': '{Haut-commissariat à la stratégie et au plan}', 'year': '2026', 'title': 'Finances publiques : faire des choix budgétaires à la hauteur des défis des 10 et 25 prochaines années',
        'howpublished': 'France 2035-2050, Focus, juillet 2026', 'note': _u('https://www.strategie-plan.gouv.fr/files/files/Publications/2026/2026-07-17%20-%20Focus%20Finances%20publiques/HCSP-2026-FRANCE%202035-2050_Focus-Finances%20publiques_0.pdf')},
    'CAE2026Education': {'type': 'misc', 'author': '{Conseil d’analyse économique}', 'year': '2026', 'title': 'Réformes éducatives : chiffrages budgétaires et effets sur le niveau scolaire et les inégalités',
        'howpublished': 'Focus n° 139, septembre 2026', 'note': _u('https://cae-eco.fr/static/pdf/Focus_Reformes-educatives_260903.pdf')},
    'Malaterre2026Indice': {'type': 'misc', 'author': 'Malaterre, Marie', 'year': '2026', 'title': 'Une augmentation de 1 % du point d’indice des fonctionnaires coûterait 2,4 milliards d’euros',
        'howpublished': 'Acteurs publics, 9 novembre 2026', 'note': _u('https://acteurspublics.fr/articles/une-augmentation-de-1-du-point-dindice-des-fonctionnaires-couterait-24-milliards-deuros/')},
    'Rexecode2025CPO': {'type': 'misc', 'author': '{Rexecode}', 'year': '2025', 'title': 'Le plan du Conseil des prélèvements obligatoires pour soutenir l’industrie en France sans creuser le déficit',
        'howpublished': 'Document de la semaine', 'note': _u('https://www.rexecode.fr/site/conjoncture-previsions/archives/document-de-la-semaine/le-plan-du-conseil-des-prelevements-obligatoires-pour-soutenir-l-industrie-en-france-sans-creuser-le-deficit')},
    'CourComptes2026SPFP': {'type': 'misc', 'author': '{Cour des comptes}', 'year': '2026', 'title': 'La situation et les perspectives des finances publiques', 'howpublished': 'Juin 2026',
        'note': _u('https://www.vie-publique.fr/files/rapport/pdf/303867.pdf')},
    'Godard2025': {'type': 'misc', 'author': 'Godard, François', 'year': '2025', 'title': 'Comment sort-on d’une crise budgétaire ? Les leçons de la Suède et du Canada',
        'howpublished': 'Le Grand Continent, 24 juillet 2025', 'note': _u('https://legrandcontinent.eu/fr/2025/07/24/comment-sort-on-dune-crise-budgetaire-les-lecons-de-la-suede-et-du-canada/')},
    'Eurostat2026Detenteurs': {'type': 'misc', 'author': '{Eurostat}', 'year': '2026', 'title': 'Structure de la dette publique par détenteur',
        'howpublished': 'Base de données, tableau gov_10dd_ggd', 'note': _u('https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_ggd/default/table?lang=fr')},
    'Urssaf2026Taux': {'type': 'misc', 'author': '{Urssaf}', 'year': '2026', 'title': 'Taux de cotisations : secteur privé',
        'note': _u('https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-cotisations-secteur-prive.html')},
    'FichePaie2026': {'type': 'misc', 'author': '{Fiche-paie.fr}', 'year': '2026', 'title': 'Calcul des charges patronales en 2026',
        'note': _u('https://fiche-paie.fr/calcul-charges-patronales')},
    'INSEE2026Menages': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Données diverses sur les ménages en 2025',
        'howpublished': 'Comptes nationaux annuels, base 2020, 29 mai 2026', 'note': _u('https://www.insee.fr/fr/statistiques/8988849')},
    'INSEE2026PouvoirAchatSerie': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Évolution de la dépense et du pouvoir d’achat des ménages',
        'howpublished': 'Données annuelles de 1960 à 2025', 'note': _u('https://www.insee.fr/fr/statistiques/2385829')},
    'BCE2021Aubry': {'type': 'misc', 'author': '{Banque centrale européenne}', 'year': '2021', 'title': '[Lettre de la présidente à Mme Aubry sur l’annulation de dettes publiques]',
        'howpublished': 'Correspondance avec le Parlement européen, 5 février 2021', 'note': _u('https://www.ecb.europa.eu/ecb/access_to_documents/document/correspondence/shared/data/ecb.dr.cor20210205Aubry.fr.pdf')},
    'ClubJuristes2021': {'type': 'misc', 'author': '{Club des juristes}', 'year': '2021', 'title': '« Milliards magiques » : le droit permet-il une annulation de la dette COVID ?',
        'note': _u('https://www.leclubdesjuristes.com/archives-cdj/milliards-magiques-le-droit-permet-il-une-annulation-de-la-dette-covid-3344/')},
    'Euronews2026Lagarde': {'type': 'misc', 'author': '{Euronews}', 'year': '2026', 'title': 'Christine Lagarde contre la proposition de Jean-Luc Mélenchon d’annuler la dette française',
        'howpublished': '11 septembre 2026', 'note': _u('https://fr.euronews.com/my-europe/2026/09/11/christine-lagarde-contre-la-proposition-de-jean-luc-melenchon-dannuler-la-dette-francaise')},
    'GrandContinent2026BCE': {'type': 'misc', 'author': '{Le Grand Continent}', 'year': '2026', 'title': 'Pour réaliser le rapport Draghi, la BCE doit-elle effacer 3 000 milliards de dette ?',
        'howpublished': '28 octobre 2026', 'note': _u('https://legrandcontinent.eu/fr/2026/10/28/pour-realiser-le-rapport-draghi-la-bce-doit-elle-effacer-3-000-milliards-de-dette/')},
    'PublicSenat2026Annulation': {'type': 'misc', 'author': '{Public Sénat}', 'year': '2026', 'title': 'Dette publique : la piste d’une annulation partielle, défendue par Jean-Luc Mélenchon, se heurte à de nombreuses difficultés',
        'note': _u('https://www.publicsenat.fr/actualites/politique/dette-publique-la-piste-dune-annulation-partielle-defendue-par-jean-luc-melenchon-se-heurte-a-de-nombreuses-difficultes')},
    'BNPParibas2021Annulation': {'type': 'misc', 'author': '{BNP Paribas}', 'year': '2021', 'title': 'Le coût de l’annulation de la dette publique (et du débat qu’elle suscite)',
        'howpublished': 'Eco week, n° 21-07, 19 février 2021', 'note': _u('https://economic-research.bnpparibas.com/pdf/fr-FR/cout-annulation-dette-publique-debat-suscite-19/02/2021,41805')},
    'Blancheton2015': {'type': 'misc', 'author': 'Blancheton, Bertrand', 'year': '2015', 'title': 'La loi de 1973 sur l’indépendance de la Banque de France. Le mythe de la fin des avances',
        'howpublished': 'Cahiers du GREThA, n° 2015-03, université de Bordeaux', 'note': _u('https://cahiersdugretha.u-bordeaux.fr/2015/2015-03.pdf')},
}

# ---------------------------------------------------------------- données
# INSEE Première n° 2106 : [impôts et cotisations, transferts reçus, autres recettes, emprunt], transferts versés
ADM = [('État et organismes nationaux', ['État et', 'organismes'], [458.0, 6.0, 86.8, 130.3], 63.0), ('Collectivités locales', ['collectivités', 'locales'], [181.6, 60.0, 78.3, 15.6], 6.1),
       ('Sécurité sociale', ['sécurité', 'sociale'], [740.6, 23.4, 32.6, 6.7], 20.3)]
assert [round(sum(a[2]), 1) for a in ADM] == [681.1, 335.5, 803.3] and abs(sum(a[2][1] for a in ADM) - sum(a[3] for a in ADM)) < 0.05 and abs(sum(a[2][3] for a in ADM) - 152.6) < 0.05
DETTE_ADM = [('État', 2822.7), ('Sécurité sociale', 293.1), ('Collectivités locales', 275.7), ('Organismes nationaux', 69.0)]
assert abs(sum(v for _, v in DETTE_ADM) - 3460.5) < 0.05
# Eurostat, gov_10dd_ggd, fin 2025, milliards d'euros
DETENT = [('Non-résidents', 1880.5), ('Banques françaises', 576.7), ('Banque de France', 571.9), ('Assureurs, fonds et autres organismes financiers', 391.1), ('Ménages, entreprises et associations', 39.9)]
assert abs(sum(v for _, v in DETENT) - 3460.1) < 0.06 and [round(100 * v / 3460.1, 1) for _, v in DETENT] == [54.3, 16.7, 16.5, 11.3, 1.2]
# Eurostat, lfsa_ergan, 2025
AGES = ['15-24', '25-54', '55-59', '60-64', '65-69']
EMPLOI = [('France', [34.5, 83.0, 78.8, 44.4, 10.8]), ('Allemagne', [50.8, 84.9, 83.1, 67.6, 23.2]), ('Pays-Bas', [76.0, 86.7, 81.9, 69.5, 29.5]), ('Espagne', [25.4, 79.7, 70.9, 53.0, 12.4]),
          ('Italie', [17.9, 74.9, 70.9, 50.4, 18.0]), ('Union européenne', [34.5, 82.7, 77.3, 55.0, 17.3])]
# coût du travail : taux de l'employeur (entreprise de moins de onze salariés) et du salarié, sous le plafond de la sécurité sociale
PAT = [13.0, 5.25, 8.55, 2.11, 2.0, 4.0, 0.25, 4.72, 1.29, 0.10, 0.55, 0.68, 0.30]
SAL = 6.90 + 0.40 + 3.15 + 0.86 + 9.7 * 0.9825
CT = {'smic': 1897.35, 'plafond': 4005, 'ref': 1823.03, 'tmin': 0.02, 'td': 0.3781, 'pat': round(sum(PAT) / 100, 5), 'sal': round(SAL / 100, 5)}


def _red(w):
    return w * (CT['tmin'] + CT['td'] * (0.5 * (3 * CT['ref'] / w - 1)) ** 1.75)


def _cout(w):
    return w * (1 + CT['pat']) - _red(w)


_w = CT['smic']
assert round(_red(_w)) == 683 and round(_w * (1 - CT['sal'])) == 1502 and round(_cout(_w)) == 2026      # 683 et 1 502 euros : valeurs publiées
_marge = lambda w: 100 * (_cout(w + 1) - _cout(w)) / (1 - CT['sal'])
assert round(_marge(_w)) == 250 and round(_marge(3000)) == 207
# pouvoir d'achat, variations annuelles 2014-2025 (INSEE)
PA = [('au total', [1.3, 0.9, 1.5, 1.7, 0.9, 2.6, 0.2, 3.4, 0.4, 1.0, 2.7, -0.4]), ('par personne', [0.8, 0.5, 1.1, 1.3, 0.5, 2.2, -0.2, 3.1, -0.1, 0.6, 2.4, -0.7]),
      ('par unité de consommation', [0.7, 0.4, 1.0, 1.2, 0.3, 2.0, -0.3, 2.8, -0.3, 0.4, 2.2, -0.7]), ('par ménage', [0.5, 0.1, 0.7, 0.8, 0.0, 1.7, -0.7, 2.5, -0.6, 0.1, 1.9, -1.0])]


def _indice(L):
    s = [100.0]
    for z in L:
        s.append(s[-1] * (1 + z / 100))
    return [round(x, 2) for x in s]


assert [round(_indice(L)[-1] - 100, 1) for _, L in PA] == [17.4, 12.0, 10.1, 6.1]

ETAPES = [   # mois depuis janvier N−1, phase, nom court, titre sous l'axe, texte
    (3.2, 0, 'Cadrage et conférences budgétaires', 'printemps de l’année N − 1', 'La direction du budget confronte les demandes des ministères au cadrage fixé par le Premier ministre.'),
    (5.6, 0, 'Lettres plafonds', 'début de l’été', 'Les arbitrages fixent le plafond de crédits de chaque ministère.'),
    (6.5, 0, 'Débat d’orientation des finances publiques', 'avant le 15 juillet', 'Le Parlement reçoit les plafonds envisagés par mission et débat de la trajectoire.'),
    (8.1, 0, 'Avis du Haut Conseil et Conseil des ministres', 'septembre', 'Le Haut Conseil des finances publiques juge le réalisme des prévisions, puis le projet est délibéré en Conseil des ministres.'),
    (9.1, 1, 'Dépôt à l’Assemblée nationale', 'premier mardi d’octobre au plus tard', 'Le texte comporte deux parties : les recettes et l’équilibre d’abord, les crédits ensuite.'),
    (10.4, 1, 'Examen au Parlement', 'soixante-dix jours au plus', 'L’article 47 de la Constitution accorde quarante jours à l’Assemblée nationale en première lecture et quinze au Sénat. L’article 40 interdit les amendements qui aggravent une charge.'),
    (11.8, 1, 'Promulgation ou loi spéciale', 'avant le 1er janvier', 'Le Conseil constitutionnel peut être saisi avant la promulgation. Sans budget au 1er janvier, une loi spéciale permet de percevoir les impôts, et un décret ouvre les services votés.'),
    (17.0, 2, 'Exécution et régulation', 'toute l’année N', 'Les ordonnateurs engagent les dépenses, les comptables publics les paient. Le Gouvernement peut mettre des crédits en réserve, les transférer ou en annuler une partie.'),
    (22.6, 2, 'Loi de fin de gestion', 'automne de l’année N', 'Elle ajuste les crédits de l’année en cours, en plus ou en moins.'),
    (27.2, 3, 'Certification des comptes', 'printemps de l’année N + 1', 'La Cour des comptes certifie les comptes de l’État ; elle a rendu le 7 avril 2026 son opinion sur ceux de 2025.'),
    (28.6, 3, 'Loi d’approbation des comptes', 'printemps et été de l’année N + 1', 'Le Parlement arrête définitivement les recettes, les dépenses et le résultat de l’année.'),
]
PHASES = [(2, 9, 'préparation'), (9, 12, 'vote'), (12, 24, 'exécution'), (24, 30, 'contrôle')]

# Auclert et al. (2026), Focus n° 147 du CAE, annexes D1 (réformes structurelles), D2 (dépenses et recettes) et D4 (dépenses fiscales) : montants une fois la mesure en régime de croisière.
# Une famille = [nom, leviers]. Un levier = [type, libellé, nature, valeurs, départ] ; types : 'an' (gel de 0 à 5 ans, montants cumulés), 'pt' (points, montant par point), 'is' (taux de 25 à 33,5 %),
# 'c' (case à cocher). Natures : 0 dépenses et retraites, 1 consommation et énergie, 2 revenus et patrimoine des ménages, 3 entreprises. Années 2 à 4 des gels : interpolation entre la première et la cinquième.
def _gel(a, b): return [round(a + (b - a) * k / 4, 2) for k in range(5)]
FAMILLES = [
  ['Retraites', [['an', 'Pensions de base non indexées pendant', 0, _gel(4.5, 20.7), 1], ['c', 'Porter l’âge légal de départ à 65 ans', 0, 11.7], ['c', 'Supprimer l’abattement fiscal de 10 % sur les pensions', 2, 4.7],
    ['c', 'Aligner le taux de CSG de 8,3 % des retraités sur celui de 9,2 % des salariés', 2, 1.3]]],
  ['Santé', [['c', 'Mieux contrôler les prescriptions médicales', 0, 4], ['c', 'Baisser le prix des produits de santé', 0, 2.65], ['c', 'Resserrer la prise en charge des affections de longue durée', 0, 2.3],
    ['c', 'Réduire les indemnités d’arrêt maladie', 0, 2], ['c', 'Baisser les tarifs des secteurs de soins les plus rentables', 0, 2]]],
  ['Prestations, chômage et logement', [['an', 'Prestations sociales non indexées pendant', 0, _gel(2, 8), 0], ['c', 'Ramener de 24 à 20 mois la période de référence de l’assurance chômage', 0, 2.3], ['c', 'Baisser de 5 % les allocations chômage', 0, 2.2],
    ['c', 'Plafonner l’allocation chômage à 2 500 euros par mois', 0, 1.5], ['c', 'Supprimer les allocations familiales au-delà de 5,2 SMIC', 0, 0.5], ['c', 'Baisser les aides au logement de 5 euros par mois', 0, 0.34]]],
  ['État et collectivités', [['an', 'Budget de l’État gelé en volume pendant', 0, _gel(7, 35), 1], ['an', 'Budget des collectivités gelé en volume pendant', 0, _gel(4, 19), 1],
    ['c', 'Ramener de 75 à 50 % la part publique du financement de l’enseignement privé', 0, 3.5], ['c', 'Porter à 30 % la part des usagers dans le coût des transports en commun', 0, 1.1]]],
  ['Consommation et énergie', [['pt', 'Tous les taux de TVA relevés de', 1, 11.4, 0.5], ['c', 'Supprimer le taux réduit de TVA sur les travaux, hors rénovation énergétique', 1, 4.5], ['c', 'Supprimer le taux réduit de TVA dans la restauration', 1, 4.2],
    ['c', 'Supprimer les tarifs réduits du gazole professionnel', 1, 3.7], ['c', 'Taxer le carburant des avions', 1, 3.5], ['c', 'Diviser par deux le plafond de la franchise de TVA', 1, 2.2], ['c', 'Créer une écotaxe pour les poids lourds', 1, 1]]],
  ['Revenus des ménages', [['pt', 'CSG relevée de', 2, 14.6, 0.5], ['pt', 'Tous les taux de l’impôt sur le revenu relevés de', 2, 6.8, 0], ['c', 'Supprimer le quotient conjugal', 2, 10.6], ['c', 'Geler une année le barème de l’impôt sur le revenu', 2, 3.6],
    ['c', 'Imposer les revenus du capital au barème progressif', 2, 3.2], ['c', 'Renforcer la lutte contre la fraude fiscale des particuliers', 2, 2.8], ['c', 'Imposer les heures supplémentaires', 2, 1.8], ['c', 'Réduire le crédit d’impôt pour l’emploi à domicile', 2, 1.7]]],
  ['Patrimoine', [['c', 'Rétablir la taxe d’habitation pour les 20 % les plus aisés', 2, 9.3], ['c', 'Rétablir l’impôt de solidarité sur la fortune', 2, 5.6], ['c', 'Créer un impôt minimum de 2 % sur les patrimoines de plus de 100 millions d’euros', 2, 5.5],
    ['c', 'Appliquer les droits de succession à l’assurance-vie', 2, 4], ['c', 'Supprimer les abattements pour durée de détention sur les plus-values immobilières', 2, 3.6], ['c', 'Ramener de 75 à 50 % l’exonération des transmissions d’entreprises (pacte Dutreil)', 2, 1.3]]],
  ['Entreprises', [['is', 'Taux de l’impôt sur les sociétés', 3, 12, 25], ['c', 'Geler les allègements de cotisations au niveau du SMIC de 2026', 3, 4.9], ['c', 'Lutter contre la manipulation des prix de transfert', 3, 4.6],
    ['c', 'Reconduire la contribution exceptionnelle des grandes entreprises', 3, 4.3], ['c', 'Réduire de moitié le crédit d’impôt recherche des grandes entreprises', 3, 1.5], ['c', 'Imposer les armateurs dans les conditions de droit commun', 3, 1.4]]]]
NB_LEVIERS = sum(len(f[1]) for f in FAMILLES); assert (len(FAMILLES), NB_LEVIERS) == (8, 46), NB_LEVIERS
# Second volet, les mesures qui coûtent. Natures : 4 dépenses nouvelles, 5 baisses d'impôts ; 'pc' : pour cent, de 0 à 5 ; 'pt5' : points, de 0 à 5.
# Besoins de 2035 en euros de 2025, en plus de la tendance : HCSP (2026), tableau 1. Écoles : CAE (2026), Focus n° 139 (coût annuel en 2035 ; classes 759 + 714 + 470 millions, formation 714 et accompagnement 721).
# 63 ans : Focus n° 147, annexe D1 (8,8 de recettes et 4,2 de dépenses). Point d'indice : Malaterre (2026). C3S et CVAE : effet net, Rexecode (2025) d'après le CPO. Successions : Sénat (2025l).
# TVA, CSG, impôt sur le revenu et impôt sur les sociétés : montants par point du Focus n° 147, pris dans l'autre sens.
COUTS = [
  ['Défense, climat et recherche', [['c', 'Porter les dépenses de défense à 3,5 % du PIB', 4, 36], ['c', 'Financer la part publique de la transition écologique', 4, 34], ['c', 'Porter la recherche publique à 1 % du PIB', 4, 11]]],
  ['École, formation et petite enfance', [['c', 'Couvrir l’ensemble des besoins d’éducation et de formation professionnelle', 4, 13], ['c', 'Créer 200 000 places d’accueil des jeunes enfants', 4, 5], ['c', 'Ramener les classes du primaire à 19 élèves en moyenne', 4, 1.94],
    ['c', 'Former et accompagner les enseignants du CP à la troisième', 4, 1.44], ['c', 'Offrir un tutorat individuel aux 10 % d’élèves les plus en difficulté', 4, 0.71]]],
  ['Retraites, prestations et salaires publics', [['pc', 'Point d’indice des fonctionnaires relevé de', 4, 2.4, 0], ['c', 'Fixer l’âge légal de départ à 63 ans au lieu de 64', 4, 13], ['c', 'Indexer les prestations sociales sur la croissance', 4, 6], ['c', 'Réduire le non-recours aux prestations sociales', 4, 2]]],
  ['Baisses d’impôts des ménages', [['pt', 'Tous les taux de TVA abaissés de', 5, 11.4, 0], ['pt', 'CSG abaissée de', 5, 14.6, 0], ['pt', 'Tous les taux de l’impôt sur le revenu abaissés de', 5, 6.8, 0], ['c', 'Supprimer les droits de succession et de donation', 5, 20]]],
  ['Baisses d’impôts des entreprises', [['pt5', 'Taux de l’impôt sur les sociétés abaissé de', 5, round(12 / 8.5, 3), 0], ['c', 'Supprimer la contribution sociale de solidarité des sociétés', 5, 4.4], ['c', 'Supprimer la cotisation sur la valeur ajoutée des entreprises', 5, 3.3]]]]
NB_COUTS = sum(len(f[1]) for f in COUTS); assert (len(COUTS), NB_COUTS, NB_LEVIERS + NB_COUTS) == (5, 19, 65), NB_COUTS
# mesures qui s'excluent : choisir l'une annule l'autre
def _rang(debut):
    t = [[fi, li] for fi, (_, L) in enumerate(FAMILLES + COUTS) for li, l in enumerate(L) if l[1] == debut or l[1].startswith(debut + ' ') and debut != 'Taux de l’impôt sur les sociétés']; assert len(t) == 1, (debut, t); return t[0]
EXCLUSIONS = [_rang(a) + _rang(b) for a, b in (('Porter l’âge légal de départ', 'Fixer l’âge légal'), ('Prestations sociales non', 'Indexer les prestations'), ('Tous les taux de TVA relevés', 'Tous les taux de TVA abaissés'), ('CSG relevée', 'CSG abaissée'),
    ('Tous les taux de l’impôt sur le revenu relevés', 'Tous les taux de l’impôt sur le revenu abaissés'), ('Taux de l’impôt sur les sociétés', 'Taux de l’impôt sur les sociétés abaissé'))]
def _total(regle): return sum(regle(fi, li, l) for fi, (_, L) in enumerate(FAMILLES) for li, l in enumerate(L))
def _depart(fi, li, l): return (l[3][l[4] - 1] if l[4] else 0) if l[0] == 'an' else l[3] * l[4] if l[0] == 'pt' else 0
assert abs(_total(_depart) - 28.5) < 0.01             # 28 milliards prévus en 2027 par la mission
# compositions toutes faites : la valeur de chaque levier (curseur, ou 1 pour une case cochée)
def _comp(regle): return [[regle(l) for l in L] for _, L in FAMILLES]
def _somme(comp): return sum((l[3][v - 1] if v else 0) if l[0] == 'an' else l[3] * (v - 25) / 8.5 if l[0] == 'is' else l[3] * v for (_, L), C in zip(FAMILLES, comp) for l, v in zip(L, C))
_nul = lambda l: 25 if l[0] == 'is' else 0
_MOITIE = {'Pensions de base': 3, 'Prestations sociales': 3, 'Budget de l’État': 3, 'Budget des coll': 3, 'Tous les taux de TVA': 0.5, 'CSG relevée': 1, 'Tous les taux de l’impôt': 0.5, 'Supprimer l’abattement fiscal': 1, 'Supprimer le taux réduit de TVA dans': 1,
           'Supprimer le quotient': 1, 'Appliquer les droits': 1, 'Créer un impôt minimum': 1, 'Geler les allègements': 1, 'Reconduire': 1, 'Mieux contrôler': 1, 'Baisser le prix': 1, 'Resserrer': 1, 'Réduire les indemnités': 1, 'Baisser les tarifs': 1}
COMPOSITIONS = [['Première année', _comp(lambda l: l[4] if len(l) > 4 else 0)],
  ['Moitié-moitié', _comp(lambda l: next((v for k, v in _MOITIE.items() if l[1].startswith(k)), _nul(l)))],
  ['Toutes les économies', _comp(lambda l: _nul(l) if l[2] else 5 if l[0] == 'an' else 1)],
  ['Tous les prélèvements', _comp(lambda l: 0 if not l[2] else 33.5 if l[0] == 'is' else 1)],
  ['Tout effacer', _comp(_nul)]]
SOMMES = [round(_somme(c), 1) for _, c in COMPOSITIONS]; assert SOMMES == [28.5, 125.0, 118.8, 139.6, 0], SOMMES
# deux compositions avec des mesures qui coûtent : la même demi-mesure de chaque côté, puis un redressement complet avec des dépenses d'avenir
_ECHANGE = {'Pensions de base': 2, 'Budget de l’État': 2, 'Budget des coll': 2, 'Mieux contrôler': 1, 'Tous les taux de TVA': 0.5, 'CSG relevée': 1, 'Tous les taux de l’impôt': 0.5, 'Supprimer les tarifs réduits': 1, 'Imposer les revenus du capital': 1, 'Reconduire': 1, 'Créer une écotaxe': 1}
_AVENIR = dict(_MOITIE, **{'Pensions de base': 4, 'Budget de l’État': 4, 'Renforcer la lutte': 1, 'Lutter contre la manip': 1, 'Imposer les heures': 1})
def _choix(d): return _comp(lambda l: next((v for k, v in d.items() if l[1].startswith(k)), _nul(l)))
def _couts(debuts): return [[1 if any(l[1].startswith(k) for k in debuts) else 0 for l in L] for _, L in COUTS]
_zero = _couts(())
COMPOSITIONS = [[n, c + _zero] for n, c in COMPOSITIONS[:4]] + [
  ['Défense et climat financés', _choix(_ECHANGE) + _couts(('Porter les dépenses de défense', 'Financer la part publique'))],
  ['Redresser et investir', _choix(_AVENIR) + _couts(('Porter la recherche', 'Créer 200 000', 'Ramener les classes', 'Former et accompagner'))],
  ['Tout effacer', COMPOSITIONS[4][1] + _zero]]
def _sommes(c): n = len(FAMILLES); return round(_somme(c[:n]), 1), round(sum(l[3] * v for (_, L), C in zip(COUTS, c[n:]) for l, v in zip(L, C)), 1)
DEUX = [_sommes(c) for _, c in COMPOSITIONS]; print('composer-budget :', DEUX)
LEVIERS = {'fam': FAMILLES + COUTS, 'n': len(FAMILLES), 'ex': EXCLUSIONS, 'comp': COMPOSITIONS, 'pib': 3430, 'cible': 126, 'eps': 0.57}

FIGURES = {
    'annee-budget': ('anneeBudget', {'et': [list(e) for e in ETAPES], 'ph': [list(x) for x in PHASES]},
        'Le calendrier du budget de l’État, de la préparation à l’approbation des comptes, d’après la \\cite{FIPECO2024LOLF}'),
    'ressources-apu': ('ressourcesAPU', {'adm': [list(a) for a in ADM], 'dette': [list(x) for x in DETTE_ADM]},
        'Les ressources et la dette des administrations publiques en 2025, en milliards d’euros, d’après l’\\cite{INSEE2026IP2106}'),
    'composer-budget': ('composerBudget', LEVIERS,
        'Composer un budget : montants annuels des mesures en régime de croisière, en milliards d’euros, d’après \\cite{AuclertEtAl2026Focus} pour les mesures qui rapportent, le \\cite{HCSP2026Focus}, le \\cite{CAE2026Education}, \\cite{Malaterre2026Indice}, \\cite{Rexecode2025CPO} et le \\cite{Senat2025PPL190} pour celles qui coûtent, et \\cite{JaravelEtAl2026} pour l’objectif'),
    'detenteurs-dette': ('detenteursDette', {'det': [list(x) for x in DETENT]}, 'Les détenteurs de la dette publique française à la fin de 2025, d’après \\cite{Eurostat2026Detenteurs}'),
    'emploi-age': ('emploiAge', {'ages': AGES, 'pays': [n for n, _ in EMPLOI], 'val': [v for _, v in EMPLOI]}, 'Le taux d’emploi par âge en 2025, d’après \\cite{Eurostat2026EmploiAge}'),
    'cout-travail': ('coutTravail', CT, 'Du coût du travail au salaire net entre le SMIC et le plafond de la sécurité sociale, calculé d’après les barèmes de l’\\cite{Urssaf2026Taux} et de \\cite{FichePaie2026}'),
    'quatre-mesures': ('quatreMesures', {'debut': 2013, 'noms': [n for n, _ in PA], 'val': [_indice(L) for _, L in PA]},
        'Le pouvoir d’achat des ménages de 2013 à 2025 selon quatre mesures, calculé d’après l’\\cite{INSEE2026PouvoirAchatSerie} et l’\\cite{INSEE2026Menages}'),
}

# ---------------------------------------------------------------- textes
REDRESSER_TITRE = 'Redresser les comptes: l’effort, les leviers et leur coût'
REDRESSER = r"""L'ampleur d'un redressement dépend de l'objectif visé. \cite{JaravelEtAl2026}, chargés d'une mission sur la transparence des finances publiques, estiment que stabiliser la dette en 2032 suppose un excédent primaire structurel de 0.8~\%{} du PIB et un effort de 125 à 126~milliards d'euros de 2030, soit 3.6 à 3.7~points de PIB; sans effort, la dette passerait de 118.4~\%{} du PIB en 2026 à 130.5~\%{} en 2030. Pour le Conseil d'analyse économique, \cite{AuclertEtAl2026Focus} chiffrent des dizaines de mesures possibles. Un point de plus sur tous les taux de TVA rapporterait 11.4~milliards d'euros par an, un point de CSG 14.6~milliards, et le relèvement du taux de l'impôt sur les sociétés de 25 à 33.5~\%{} 12~milliards; cinq ans de gel en volume du budget de l'État, hors charge de la dette, dégageraient 35~milliards, et cinq ans sans indexation des retraites de base 20.7~milliards. Aucune mesure ne suffit donc à elle seule. La figure ci-après en réunit quarante-six, rangées en huit familles. Toutes les économies retenues, gels portés à cinq ans, totalisent 119~milliards d'euros, et tous les prélèvements, avec un point de plus pour la TVA, la CSG et l'impôt sur le revenu, 140~milliards, par notre calcul: chaque voie, suivie seule, suppose d'employer presque tous ses leviers. Ce n'est qu'un exercice: les auteurs avertissent que ces ordres de grandeur ne s'additionnent pas toujours et qu'ils laissent de côté les effets sur l'activité et sur la répartition des revenus.

Un budget ne se résume pourtant pas à un redressement: toute dépense nouvelle et toute baisse d'impôt s'ajoutent à l'effort. Le \cite{HCSP2026Focus} évalue à 36~milliards d'euros par an en 2035 le surcroît de dépenses, par rapport à la tendance, qu'exigerait une défense portée à 3.5~\%{} du PIB, à 34~milliards celui de la transition écologique, dont 13 de recettes perdues, et à 11~milliards celui d'une recherche publique portée à 1~\%{} du PIB. À l'école, ramener les classes du primaire à dix-neuf élèves en moyenne coûterait 1.9~milliard par an selon le \cite{CAE2026Education}. Fixer l'âge légal de la retraite à 63~ans au lieu de 64 priverait les comptes publics d'environ 13~milliards en 2035, cotisations perdues comprises, d'après \cite{AuclertEtAl2026Focus}, et relever de 1~\%{} le point d'indice des fonctionnaires coûterait 2.4~milliards, rapporte \cite{Malaterre2026Indice}. Une baisse d'impôt pèse de la même façon: supprimer la contribution sociale de solidarité des sociétés priverait les administrations de 4.4~milliards nets selon \cite{Rexecode2025CPO}, et abolir les droits de succession et de donation, de 20~milliards environ, le montant que le \cite{Senat2025PPL190} leur attribue. L'effort grandit donc vite: qui finance à la fois la défense et la transition écologique tout en stabilisant la dette doit trouver 196~milliards au lieu de 126, par notre calcul. La figure ajoute dix-neuf mesures de ce type aux précédentes, afin que chaque dépense choisie trouve sa contrepartie.

@@GRAPHE-composer-budget@@

Ces effets sont pourtant décisifs, et la semi-élasticité étudiée plus haut permet de mesurer le premier. Un effort d'un point de PIB réduit l'activité de $m$~points, où $m$ désigne le multiplicateur budgétaire; les recettes diminuent avec elle, et le solde public ne s'améliore, à court terme, que de $1-0.57\,m$~point: 0.72~point si le multiplicateur vaut 0.5, et 0.43~point s'il vaut~1. Or \cite{BlanchardLeigh2013} ont montré que les prévisionnistes l'avaient sous-estimé pendant la crise de la zone euro. Trois choix en découlent. Le premier est le rythme: étaler l'effort limite la récession, au prix d'une dette plus élevée entre-temps et d'une crédibilité plus difficile à établir. Le deuxième est la composition: les ajustements fondés sur la baisse des dépenses se sont révélés moins récessifs que ceux qui reposent sur les impôts, d'après \cite{Alesina2018}, mais couper dans l'investissement réduit la croissance future. Le troisième est la répartition: geler les prestations pèse d'abord sur les ménages modestes, taxer le patrimoine ou les bénéfices sur les plus aisés et sur les entreprises, et ce partage relève d'un choix politique que le calcul économique éclaire sans le trancher.

Les expériences étrangères montrent qu'un redressement durable tient autant aux circonstances qu'à la volonté. Au Canada, le budget de 1995 prévoyait 25~milliards de dollars canadiens d'économies en trois ans pour 3.7~milliards de prélèvements nouveaux; en Suède, le programme de la même année associait 36~milliards de couronnes de prélèvements et 26~milliards d'économies, selon \cite{Godard2025}. Les deux pays ont retrouvé l'équilibre en quatre à cinq ans, portés par la reprise mondiale, et la Suède avait laissé flotter sa monnaie dès 1992. Dans la zone euro, sans dévaluation possible, l'ajustement a coûté davantage: la \cite{CourComptes2026SPFP} relève au Portugal 16.8~points de PIB de mesures entre 2010 et 2014, une récession plus profonde que prévu et un chômage monté de 7.6 à 17.2~\%. La dette portugaise n'a nettement reculé qu'ensuite, de 116.1~\%{} du PIB en 2019 à 89.7~\%{} en 2025, grâce aussi à l'inflation et à une croissance supérieure au taux d'intérêt. L'Italie, dont les trois quarts de l'effort ont porté sur les recettes, a stabilisé sa dette sans la réduire, faute de croissance.

\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lllll}
\hline
\textbf{Pays}&\textbf{Période}&\textbf{Solde}&\textbf{Dette}&\textbf{Moyens}\\\hline
Canada&1993-2000&$-9$ à 0&100 à 80&surtout des économies\\
Suède&1993-1998&$-11$ à $+1$&69 à 50&impôts et économies\\
Allemagne&2010-2019&$-1.2$ à $+1.5$*&81.0 à 58.7&règle constitutionnelle\\
Portugal&2010-2025&$-8.2$ à $+1.8$*&132.5 à 89.7&deux tiers d'économies prévues\\
Italie&2010-2025&jusqu'à $+2.3$*&130 à 138&trois quarts de recettes\\
\hline
\end{tabular}}
\caption{Cinq redressements budgétaires, en \%{} du PIB, d'après \cite{Godard2025} pour le Canada et la Suède et la \cite{CourComptes2026SPFP} pour la zone euro. L'astérisque signale le solde primaire corrigé du cycle, atteint en 2013 au Portugal; la dette portugaise est celle de 2014 et de 2025}
\end{table}"""
assert round(1 - 0.57 * 0.5, 2) in (0.71, 0.72) and round(1 - 0.57, 2) == 0.43

ANNULER = r"""\begin{qrc}\label{oral-5-4-3-3-annuler-dette}
\textbf{Faut-il annuler la dette publique ?}
À la fin de 2025, la dette publique française atteignait 3~460.1~milliards d'euros, soit 115.7~\% du PIB, et les administrations publiques ont versé dans l'année 65.7~milliards d'euros d'intérêts, selon l'\cite{INSEE2026ComptesAPU}. L'idée d'en effacer une partie revient régulièrement dans le débat : en février 2021, plus d'une centaine d'économistes ont demandé l'annulation des titres publics détenus par la Banque centrale européenne, comme le rappelle le \cite{ClubJuristes2021}, et la proposition a été reprise en France en 2026, d'après \cite{Euronews2026Lagarde}. Annuler une dette publique consiste à renoncer, en tout ou en partie, au remboursement du capital ou au paiement des intérêts. Le mot recouvre toutefois trois opérations différentes. La répudiation est décidée par l'emprunteur seul ; la restructuration est négociée avec les créanciers, qui acceptent une perte ; l'annulation des titres détenus par la banque centrale ne toucherait, elle, aucun créancier privé. Aucune ne se confond avec l'inflation, qui réduit la valeur réelle de la dette sans modifier les contrats. Tout dépend donc de l'identité des créanciers : à la fin de 2025, 54.3~\% de la dette appartenaient à des non-résidents, 16.7~\% aux banques françaises et 16.5~\%, soit 571.9~milliards d'euros, à la Banque de France, d'après \cite{Eurostat2026Detenteurs}. L'enjeu dépasse la technique financière, car une dette publique est à la fois une charge pour les contribuables, une épargne pour ceux qui la détiennent et un engagement de l'État envers eux. Faut-il annuler la dette publique ? On montrera d'abord que l'annulation peut se justifier lorsqu'une dette est devenue insoutenable, et que ses partisans avancent des arguments sérieux pour la part que détient la banque centrale, avant de montrer qu'elle serait, dans le cas de la France, contraire aux traités, sans gain réel pour cette part et très coûteuse pour le reste.

En premier lieu, l'annulation d'une dette publique peut se justifier lorsque celle-ci est devenue insoutenable. L'argument théorique est celui du surendettement, que \cite{Krugman1988Surendettement} a formalisé à propos des pays en développement des années 1980 : un État surendetté sait que toute amélioration de sa situation profitera d'abord à ses créanciers, ce qui le décourage d'investir et de réformer, si bien qu'effacer une partie de la créance peut accroître la valeur de ce qui reste et servir les deux parties. Si un pays doit 100 et que ses créanciers n'espèrent en récupérer que 40, ramener la créance à 60 peut porter le remboursement attendu à 50, dès lors que le pays retrouve un intérêt à l'effort. L'histoire lui donne raison dans plusieurs cas. \cite{ReinhartRogoff2009}, qui étudient soixante-six pays sur huit siècles, établissent que les défauts sur la dette publique sont un phénomène récurrent, y compris en Europe. Le plan Brady de 1989 a réduit la dette de dix-sept pays, pour la plupart latino-américains : selon \cite{ShenaiBolhuis2023}, leur dette publique a diminué, dans la décennie suivante, de 20~points de PIB par rapport à celle des autres pays émergents, bien plus que la réduction consentie, parce que la confiance et la croissance sont revenues. L'initiative en faveur des pays pauvres très endettés, engagée en 1996, a coûté 76.2~milliards de dollars aux créanciers, d'après le \cite{FMI2019PPTE}, et le service de la dette des pays bénéficiaires a baissé d'environ 1.5~point de PIB entre 2001 et 2015, selon le \cite{FMI2023PPTE}. La zone euro elle-même y a recouru : en 2012, 95.7~\% des titres grecs éligibles ont été échangés contre des titres de moindre valeur, soit un allègement de 107~milliards d'euros, selon \cite{ChengESM2020}. Ces accords sont devenus moins difficiles : les clauses d'action collective, obligatoires dans les titres des États de la zone euro depuis 2013, permettent à une majorité qualifiée de créanciers d'engager tous les autres. Un deuxième argument porte sur la seule dette détenue par la banque centrale. L'État verse des intérêts à la Banque de France, dont il est l'unique actionnaire et qui lui reverse une partie de ses résultats : l'effacement de ces titres semble donc indolore, puisque l'État se doit cette somme à lui-même. Ses partisans ajoutent qu'une banque centrale, qui crée la monnaie de ses paiements, ne peut pas faire faillite dans sa propre monnaie, et que la baisse du ratio affiché redonnerait des marges pour financer la transition écologique ou l'investissement. Une tribune publiée par \cite{GrandContinent2026BCE} souligne en outre que la dette inscrite à l'actif d'une banque centrale est à l'abri des mouvements de marché, ce qui protège en partie l'État contre la hausse des taux. Un troisième argument est celui de l'équité : les intérêts, payés par tous les contribuables, vont à ceux qui détiennent un patrimoine financier, et le service d'une dette ancienne pèse sur des générations qui ne l'ont pas décidée. Ces arguments ont une part de vérité. Ils rappellent que le poids d'une dette dépend de l'identité de celui qui la détient autant que de son montant, et que le remboursement intégral n'a pas toujours été la meilleure solution, même pour les créanciers. Ainsi, l'annulation d'une dette publique est parfois efficace, mais les expériences réussies réunissent trois conditions : un État réellement insolvable, un accord négocié avec la plupart des créanciers et des réformes qui rétablissent la croissance.

Ils ne s'appliquent pourtant pas à la dette française, en second lieu, pour des raisons de droit, de comptabilité et de financement. L'obstacle juridique est le plus net : l'article 123 du traité sur le fonctionnement de l'Union européenne interdit le financement monétaire des États. La banque centrale peut acheter des titres publics sur le marché, mais renoncer à leur remboursement reviendrait à un don à l'État. La \cite{BCE2021Aubry} en déduit que l'annulation de ses titres serait incompatible avec les traités, position que sa présidente a répétée en septembre 2026. Cette interdiction a une raison économique : en Argentine, après des années de financement du Trésor par la banque centrale, la hausse des prix a atteint 211.4~\% en 2023, selon l'\cite{INDEC2026IPC}. L'obstacle comptable est moins connu. Si la Banque de France renonçait à 571.9~milliards d'euros d'actifs, les réserves des banques, qu'elle a créées pour les acheter et qu'elle rémunère, resteraient à son passif : l'État gagnerait des intérêts et perdrait autant de dividendes futurs, ce qui en fait un jeu à somme nulle, selon les économistes interrogés par \cite{PublicSenat2026Annulation} ; l'opération serait donc inutile, conclut \cite{BNPParibas2021Annulation}. Annuler les 83.5~\% restants serait un véritable défaut. Il frapperait les banques et les assureurs qui gèrent l'épargne des ménages, et \cite{PanizzaSturzeneggerZettelmeyer2009} montrent que les défauts s'accompagnent de récessions profondes, de crises bancaires lorsque les banques détiennent la dette publique et d'une hausse durable du coût de l'emprunt. Il fermerait surtout l'accès au marché, car un État rembourse pour pouvoir emprunter de nouveau, comme l'ont établi \cite{EatonGersovitz1981}. Or la France en a besoin : même si elle ne payait plus aucun intérêt, il lui resterait à financer, par notre calcul, un déficit primaire de 85.9~milliards d'euros en 2025, qu'il faudrait supprimer du jour au lendemain. La seule menace d'une annulation aurait un prix, car les prêteurs exigeraient aussitôt une prime de risque plus élevée : une hausse d'un point de tous les taux coûterait 3.4~milliards d'euros la première année et 19.2~milliards la cinquième, selon le \cite{RapportDette2027}. Deux idées reçues faussent enfin le débat. La loi du 3 janvier 1973 n'a pas livré l'État aux marchés : \cite{Blancheton2015} rappelle qu'une convention de la même année a maintenu 20.5~milliards de francs d'avances de la Banque de France, dont la moitié gratuites, et attribue la hausse de la dette au ralentissement de la croissance et à la répétition des déficits. Un État n'est pas non plus un ménage : il ne rembourse pas sa dette, il la renouvelle, et ce qui compte est sa capacité à la stabiliser. Il existe d'ailleurs d'autres manières d'en alléger le poids. Une croissance supérieure au taux d'intérêt réduit le ratio sans léser personne ; des taux plus favorables s'obtiennent par la crédibilité de la trajectoire budgétaire ; et un impôt sur les revenus de l'épargne corrige les effets redistributifs des intérêts mieux qu'un défaut, qui frapperait sans distinction le petit épargnant et le grand investisseur. Ainsi, aucune des trois conditions qui ont fait réussir les annulations passées n'est réunie en France : l'État n'est pas insolvable, ses créanciers n'ont aucune raison de négocier, et l'opération remplacerait un effort budgétaire étalé dans le temps par un ajustement brutal.

En conclusion, il ne faut pas annuler la dette publique française. L'annulation est un remède de dernier recours, qui a un sens pour un État insolvable, après négociation avec ses créanciers, comme en Grèce en 2012. La France emprunte encore chaque semaine : effacer les titres détenus par la Banque de France serait contraire aux traités et ne changerait rien à la situation d'ensemble du secteur public, tandis qu'un défaut sur les autres titres lui ferait perdre l'accès au crédit dont dépend son déficit. Le vrai sujet est la trajectoire : un solde primaire compatible avec l'écart entre le taux d'intérêt et la croissance suffit à stabiliser la dette sans la rembourser. Rien n'interdit en revanche de débattre de son usage, en distinguant les emprunts qui financent l'investissement de ceux qui couvrent des dépenses courantes, ni d'approfondir l'endettement commun européen, qui répond au même besoin d'investissement sans rompre la parole de l'État.
\end{qrc}"""
assert round(151.6 - 65.7, 1) == 85.9 and round(100 - 16.5, 1) == 83.5

QUATRE = r"""Un chiffre exact peut enfin conduire à une conclusion fausse, si l'on n'indique pas ce qu'il mesure. Le pouvoir d'achat en donne le meilleur exemple. Entre 2013 et 2025, il a augmenté, par notre calcul, de 17.4~\%{} pour l'ensemble des ménages, d'après la série de l'\cite{INSEE2026PouvoirAchatSerie}, mais de 12.0~\%{} par personne, de 10.1~\%{} par unité de consommation et de 6.1~\%{} par ménage, d'après l'\cite{INSEE2026Menages}. Ces quatre chiffres sont justes et décrivent la même réalité; ils ne répondent pas à la même question. Le premier convient pour expliquer la consommation totale, le troisième pour parler du niveau de vie, puisqu'il tient compte des économies de la vie en commun. Avant de citer un chiffre, vérifiez donc quatre points: ce qu'il mesure, à quoi il est rapporté, sur quelle période, et qui l'a produit. Une demi-phrase suffit à le dire dans la copie: \og selon l'INSEE, le pouvoir d'achat par unité de consommation a augmenté de 10~\%{} environ en douze ans\fg{}.

@@GRAPHE-quatre-mesures@@"""

SUITE = [   # (page, ancre, texte ajouté juste après)
    ('5.3.1.1', "permet au Gouvernement d'engager sa responsabilité.", " La figure suivante replace ces étapes sur trente mois, du premier cadrage à l'approbation des comptes.\n\n@@GRAPHE-annee-budget@@\n\n"),
    ('5.3.1.2', "ayant été adoptée sans recours à l'article 49, alinéa~3, selon \\cite{ViePublique2026LFSS}.",
     r" La figure suivante compare ces ressources à celles des autres administrations. Par notre calcul à partir des comptes publiés au printemps par l'\cite{INSEE2026IP2106}, les impôts et les cotisations couvrent 92~\%{} des dépenses des administrations de sécurité sociale en 2025, 67~\%{} de celles de l'État et de ses organismes, qui versent 63.0~milliards d'euros aux autres administrations et en empruntent 130.3, et 54~\%{} de celles des collectivités locales, qui reçoivent 60.0~milliards de transferts." + "\n\n@@GRAPHE-ressources-apu@@\n\n"),
    ('4.2.2.1', "à la fin du troisième trimestre 2026, soit 119,6~\\% du PIB.",
     r" Cette dette est détenue d'abord hors de France: selon \cite{Eurostat2026Detenteurs}, 54.3~\%{} appartenaient à des non-résidents à la fin de 2025, 16.7~\%{} aux banques françaises, 16.5~\%{} à la Banque de France, 11.3~\%{} aux assureurs, aux fonds et aux autres organismes financiers, et 1.2~\%{} seulement aux ménages, aux entreprises et aux associations. D'autres chiffres circulent, parce que leur périmètre diffère: les non-résidents détiennent 52.7~\%{} de la dette publique d'après les données du Fonds monétaire international que reprend le \cite{RapportDette2027}, et 55.3~\%{} des obligations assimilables du Trésor, c'est-à-dire de la seule dette à moyen et long terme de l'État, d'après l'\cite{AFT2026Bulletin}." + "\n\n@@GRAPHE-detenteurs-dette@@\n\n"),
    ('5.1.2.3', "ou de la Suède (78.1~\\%), selon le \\cite{Senat2025Seniors}.",
     r" L'écart ne s'ouvre en réalité qu'après 60~ans: en 2025, selon \cite{Eurostat2026EmploiAge}, 78.8~\%{} des 55-59~ans sont en emploi en France, contre 77.3~\%{} dans l'Union, mais 44.4~\%{} seulement des 60-64~ans, contre 55.0~\%{} dans l'Union et 67.6~\%{} en Allemagne, comme le montre la figure placée à la fin de ce paragraphe."),
    ('5.1.2.3', "reposant précisément sur l'allongement de l'activité que le marché du travail peine à absorber.", "\n\n@@GRAPHE-emploi-age@@\n\n"),
    ('1.3.2.4', "c'est la densité que le correcteur attend.", '\n\n' + QUATRE + '\n'),
]


def appliquer(arbres):
    pages = {p['id']: p for ch in arbres for se in ch['sections'] for su in se['sous'] for p in su['pages']}
    erreurs = []

    def remplacer(pid, ancien, nouveau, n=1):
        ob = [(pages[pid], 'intro')] + [(x, 1) for x in pages[pid]['parties']]
        k = sum((o[c] or '').count(ancien) for o, c in ob)
        if k != n:
            erreurs.append(f'{pid} : {k} occurrence(s) au lieu de {n} : {ancien[:90]}')
            return
        for o, c in ob:
            if o[c] and ancien in o[c]:
                o[c] = o[c].replace(ancien, nouveau)

    for pid, ancre, texte in SUITE:
        remplacer(pid, ancre, ancre + texte)
    # partie nouvelle de 5.3.1.3, après la programmation pluriannuelle
    q = pages['5.3.1.3']['parties']
    if q[0][0].startswith('Programmation pluriannuelle') and len(q) == 3:
        q.insert(1, [REDRESSER_TITRE, REDRESSER + '\n'])
    else:
        erreurs.append('5.3.1.3 : parties inattendues')
    remplacer('5.3.1.3', "les instruments du pilotage pluriannuel, les finances des collectivités locales", "les instruments du pilotage pluriannuel, l'effort et le coût d'un redressement des comptes, les finances des collectivités locales")
    remplacer('5.3.1.3', "juge le réalisme des prévisions. Les collectivités, soumises",
              r"juge le réalisme des prévisions. Stabiliser la dette en 2032 demanderait un effort de 125 à 126~milliards d'euros de 2030, selon \cite{JaravelEtAl2026}, dont l'effet sur le solde est réduit à court terme par la baisse de l'activité. Les collectivités, soumises")
    # question d'oral, à la fin de la partie sur la dette française
    q = pages['5.4.3.3']['parties'][1]
    if q[0].startswith('La dette française depuis 1978') and '55.3~\\%{} des OAT' in q[1]:
        q[1] = q[1].rstrip() + '\n\n' + ANNULER + '\n'
    else:
        erreurs.append('5.4.3.3 : deuxième partie inattendue')
    # coût du travail : à la fin du paragraphe de texte courant qui précède le focus sur les allègements
    q = pages['5.3.3.1']['parties'][1]
    i = q[1].find('La question du \\myind{coût du travail} occupe de fait')
    j = q[1].find('\n\n', i)
    if i >= 0 and j > 0:
        q[1] = q[1][:j].rstrip() + (r" La figure suivante applique les barèmes de l'\cite{Urssaf2026Taux} et de \cite{FichePaie2026}. Au SMIC de décembre 2026, soit 1~897~euros brut, un salarié d'une petite entreprise reçoit 1~502~euros nets et coûte, par notre calcul, 2~026~euros à son employeur, qui en paierait 683 de plus sans la réduction générale. "
            r"Mais cette réduction diminue dès que le salaire augmente: 100~euros nets supplémentaires coûtent 250~euros au niveau du SMIC, contre 207 pour un salaire de 3~000~euros brut.") + '\n\n@@GRAPHE-cout-travail@@\n\n' + q[1][j:].lstrip('\n')
    else:
        erreurs.append('5.3.3.1 : paragraphe sur le coût du travail introuvable')
    if erreurs:
        raise ValueError('lot2_figures : ' + ' || '.join(erreurs))
    return arbres


if __name__ == '__main__':
    print(CT, round(_cout(_w), 1), round(_marge(_w)), round(_marge(3000)), _depart)

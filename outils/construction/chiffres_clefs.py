"""Chiffres clefs (étape 6, 17 décembre 2026) : données tirées des pages du cours, où elles sont expliquées et sourcées.

Chaque entrée : t (thème), lib (ce que mesure le chiffre), ret (chiffre à retenir, affiché en gros), det (valeur exacte,
date, évolution), phr (phrase prête pour une copie, source intégrée à la phrase), cmp (comparaison ou repère, facultatif),
page (page du cours qui l'explique), ess (indispensable : affiché par défaut et repris dans l'encadré du chapitre).
Les textes suivent les conventions des sources LaTeX du cours (point décimal, « ~\\%{} », \\cite{…}) et passent par le
même convertisseur."""

THEMES = [
    ('croissance', 'Croissance et activité'),
    ('emploi', 'Emploi, chômage, salaires'),
    ('prix', 'Prix, monnaie, taux'),
    ('fp', 'Finances publiques'),
    ('protection', 'Protection sociale'),
    ('inegalites', 'Inégalités, revenus, patrimoine'),
    ('entreprises', 'Entreprises et financement'),
    ('commerce', 'Commerce extérieur et mondialisation'),
    ('europe', 'Europe et zone euro'),
    ('monde', 'Économie mondiale'),
    ('demo', 'Démographie, énergie, environnement'),
]

C = []


def ch(t, lib, ret, det, phr, page, ess=False, cmp=''):
    C.append({'t': t, 'lib': lib, 'ret': ret, 'det': det, 'phr': phr, 'page': page, 'ess': ess, 'cmp': cmp})


# ------------------------------------------------------------------ croissance et activité
ch('croissance', 'Croissance du PIB en volume', r'0.8~\%{}', r'2025, après 1.5~\%{} en 2024 et 1.6~\%{} en 2023',
   r"Le PIB a progressé de 0.8~\%{} en volume en 2025, après 1.5~\%{} en 2024, selon \cite{INSEE2026ComptesNation}.",
   '5.1.1.1', True, r"Après le rebond de 2021 (6.9~\%), la croissance n'a cessé de ralentir, d'après la série de l'\cite{INSEE2026SeriePIB}.")
ch('croissance', 'Croissance trimestrielle du PIB', r'−0.2~\%', r'3\textsuperscript{e} trimestre 2026, après 0.0~\%{} au 2\textsuperscript{e} ; acquis de croissance pour 2026 : +0.1~\%',
   r"Le PIB en volume recule de 0.2~\%{} au troisième trimestre 2026, après une stabilité au trimestre précédent, et l'acquis de croissance pour 2026 n'est que de 0.1~\%, selon l'\cite{INSEE2026PIBT3}.",
   '5.1.1.1', True)
ch('croissance', 'PIB en valeur', r'3~000~Md€', r'2~991.1~milliards d’euros en 2025',
   r"Le PIB de la France atteint 2~991.1~milliards d'euros en 2025, selon \cite{INSEE2026ComptesNation}.", '5.1.1.1', True)
ch('croissance', 'Taux d’épargne des ménages', r'18~\%', r'17.9~\%{} en 2025, après 18.5~\%{} en 2024 et 17.0~\%{} en 2023',
   r"Le taux d'épargne des ménages atteint 17.9~\%{} de leur revenu disponible brut en 2025, après 18.5~\%{} en 2024, selon \cite{INSEE2026ComptesNation}.",
   '5.1.4.1', True)
ch('croissance', 'Croissance tendancielle de la productivité du travail par salarié', r'0.2~\%{} par an',
   r'années 2010 (jusqu’en 2022), contre 0.8~\%{} dans les années 2000 et 1.3~\%{} dans les années 1990',
   r"La croissance tendancielle de la productivité du travail par salarié est tombée en France de 1.3~\%{} par an dans les années 1990 à 0.2~\%{} dans les années 2010, comme l'explique \cite{BergeaudCetteLecat2018}.",
   '5.2.1.1', True)
ch('croissance', 'Investissement (FBCF) en volume', r'+0.5~\%', r'2025, après $-0.9$~\%{} en 2024 ; logement des ménages : $-9.8$~\%{} en 2024',
   r"La formation brute de capital fixe progresse de 0.5~\%{} en volume en 2025, après une baisse de 0.9~\%{} en 2024, celle des ménages reculant encore après $-9.8$~\%{} en 2024, selon \cite{INSEE2026ComptesNation}.",
   '5.1.4.2')

# ------------------------------------------------------------------ emploi, chômage, salaires
ch('emploi', 'Taux de chômage (BIT)', r'8.2~\%', r'3\textsuperscript{e} trimestre 2026, après 8.1~\%{} au 1\textsuperscript{er} et 8.3~\%{} au 2\textsuperscript{e}',
   r"Le taux de chômage au sens du BIT atteint 8.2~\%{} de la population active au troisième trimestre 2026, selon l'\cite{INSEE2026Chomage3T}. De plus, il s'élevait à 8.1~\%{} au premier trimestre, selon l'\cite{INSEE2026Chomage}.",
   '5.3.3.2', True)
ch('emploi', 'Taux de chômage des 15-24 ans', r'21~\%', r'21.0~\%{} au 3\textsuperscript{e} trimestre 2026, contre 7.3~\%{} chez les 25-49 ans',
   r"Au troisième trimestre 2026, le taux de chômage atteint 21.0~\%{} chez les 15-24 ans, contre 7.3~\%{} chez les 25-49 ans, selon l'\cite{INSEE2026Chomage3T}.",
   '1.2.3.3', True)
ch('emploi', 'Taux d’emploi des 15-64 ans', r'69.5~\%', r'1\textsuperscript{er} trimestre 2026',
   r"Au premier trimestre 2026, le taux d'emploi des 15-64 ans atteint 69.5~\%{} en France, un niveau élevé en perspective historique, selon l'\cite{INSEE2026Chomage}.",
   '5.3.3.1', True)
ch('emploi', 'Taux d’emploi des 60-64 ans', r'44~\%', r'44.4~\%{} en 2025, contre 55.0~\%{} dans l’Union européenne',
   r"Le taux d'emploi des 60-64 ans n'est que de 44.4~\%{} en 2025, contre 55.0~\%{} en moyenne dans l'Union européenne, selon \cite{Eurostat2026EmploiAge}.", '5.3.3.3')
ch('emploi', 'Chômage structurel', r'7.8~\%', r'2025',
   r"La \cite{BanqueFrance2026Structurel} estime le chômage structurel français à 7.8~\%{} en 2025, soit près de trois points au-dessus de la cible de plein emploi.",
   '5.3.3.3', True)
ch('emploi', 'Chômeurs (BIT) et inscrits à France Travail', r'2.6 contre 5.7~millions',
   r'1\textsuperscript{er} trimestre 2026 : 5.73~millions d’inscrits en catégories A, B et C, dont 3.30~millions en catégorie A',
   r"Au premier trimestre 2026, les 5.73~millions de demandeurs d'emploi inscrits en catégories A, B et C, que recense \cite{DARES2026Vacants}, représentent plus du double des 2.6~millions de chômeurs au sens du BIT, comme l'indique l'\cite{INSEEChomageEssentiel2026}.",
   '5.3.3.2', True)
ch('emploi', 'Apprentis', r'1~million', r'1.017~million fin 2025, après 1~048~800 fin 2024 ; 847~000 entrées en 2025, après 889~400 en 2024 et environ 300~000 avant la réforme de 2018',
   r"Les entrées en apprentissage sont passées d'environ 300~000 par an avant la réforme de 2018 à 889~400 en 2024, d'après la \cite{DARES2026Apprentissage}. De plus, elles ont reculé pour la première fois en 2025, à 847~000, et le nombre d'apprentis est revenu à 1.017~million, selon \cite{OFCE2026Apprentissage}.",
   '5.3.3.3', True)
ch('emploi', 'SMIC mensuel brut', r'1~897~€', r'depuis le 1\textsuperscript{er} décembre 2026 (hausse de 1.6~\%, coup de pouce compris), après 1~867.02~€ au 1\textsuperscript{er} juin 2026',
   r"Le décret du 25~novembre 2026 porte le SMIC mensuel brut à 1~897.35 euros au 1\textsuperscript{er} décembre 2026, soit une hausse de 1.6~\%, selon la \cite{DILA2026SmicDec}. Il avait été porté à 1~867.02 euros au 1\textsuperscript{er} juin 2026 par la revalorisation automatique de 2.41~\%, d'après le \cite{InfoGouv2026SMICJuin}, et à 1~823.03 euros au 1\textsuperscript{er} janvier 2026, selon le \cite{InfoGouv2025SMIC}.",
   '5.1.2.2', True)
ch('emploi', 'Salaire net moyen dans le secteur privé (équivalent temps plein)', r'2~733~€', r'2024 : 4~630~€ pour les cadres, 1~940~€ pour les employés, 2~050~€ pour les ouvriers',
   r"Le salaire net moyen en équivalent temps plein du secteur privé atteint 2~733 euros par mois en 2024, en hausse de 0.8~\%{} en euros constants, selon l'\cite{INSEE2025Salaires2024}.",
   '5.1.2.1', True)

# ------------------------------------------------------------------ prix, monnaie, taux
ch('prix', 'Inflation en France sur un an (dernier mois connu)', r'2.8~\%', r'novembre 2026 (résultat définitif), après 3.4~\%{} en octobre',
   r"Les prix à la consommation augmentent de 2.8~\%{} sur un an en novembre 2026, après 3.4~\%{} en octobre, selon le tableau de bord de la conjoncture de l'\cite{INSEE2026TableauBord}.",
   '5.1.3.3', True)
ch('prix', 'Inflation en France (prix à la consommation)', r'0.9~\%', r'2025, après 2.0~\%{} en 2024, 4.9~\%{} en 2023 et 5.2~\%{} en 2022',
   r"La hausse des prix à la consommation est revenue à 0.9~\%{} en 2025, après 5.2~\%{} en 2022 et 4.9~\%{} en 2023, d'après l'\cite{INSEE2026Inflation}.",
   '5.1.3.3', True)
ch('prix', 'Taux moyen des nouveaux crédits à l’habitat', r'3.4~\%', r'3.37~\%{} en octobre 2026',
   r"Le taux moyen des nouveaux crédits à l'habitat s'établit à 3.37~\%{} en octobre 2026, selon les données de la \cite{BDF2026CreditsOct}.",
   '4.1.3.3', True)
ch('prix', 'Croissance de la masse monétaire M3 de la zone euro', r'3.6~\%{} sur un an', r'octobre 2026 ; elle était tombée à $-1.3$~\%{} en août 2023',
   r"La croissance sur un an de l'agrégat M3 de la zone euro s'établit à 3.6~\%{} en octobre 2026, selon la \cite{BCE2026M3}.",
   '4.1.1.1')
ch('prix', 'Taux du livret A', r'1.7~\%', r'depuis le 1\textsuperscript{er} août 2026, après 1.5~\%{} de février à juillet 2026',
   r"Le taux du livret A, ramené à 1.5~\%{} en février 2026, a été relevé à 1.7~\%{} au 1\textsuperscript{er} août 2026, selon la \cite{DILA2026Epargne}.",
   '4.1.1.2', True)
ch('prix', 'Taux du livret d’épargne populaire (LEP)', r'2.5~\%', r'depuis février 2026, maintenu en août 2026 (la formule aurait donné 2.2~\%)',
   r"Le livret d'épargne populaire est rémunéré à 2.5~\%{} depuis février 2026, taux maintenu en août 2026 alors que la formule aurait conduit à 2.2~\%, selon la \cite{DILA2026Epargne}.",
   '4.1.1.2')
ch('prix', 'Résultat de la Banque de France', r'−7.7~Md€', r'2024, conséquence de la hausse des taux de 2022-2023',
   r"La hausse du taux de la facilité de dépôt de $-0.5$~\%{} à 4~\%{} entre juillet 2022 et septembre 2023 a fait dépasser à la charge des dépôts le rendement des titres détenus, d'où une perte de 7.7~milliards d'euros pour la Banque de France en 2024, selon la \cite{BanqueFrance2025Comptes}.",
   '4.1.2.2')

# ------------------------------------------------------------------ finances publiques
ch('fp', 'Déficit public', r'5.1~\%{} du PIB', r'2025, après 5.8~\%{} en 2024 ; 151.6~milliards d’euros, dont 128.1 pour l’État',
   r"Le déficit public atteint 5.1~\%{} du PIB en 2025, soit 151.6~milliards d'euros, après 5.8~\%{} en 2024, selon l'\cite{INSEE2026ComptesAPU}.", '5.1.3.3', True)
ch('fp', 'Dette publique (au sens de Maastricht)', r'119.6~\%{} du PIB', r'3~631.2~milliards d’euros à la fin du 3\textsuperscript{e} trimestre 2026',
   r"La dette publique au sens de Maastricht atteint 3~631.2~milliards d'euros à la fin du troisième trimestre 2026, soit 119.6~\%{} du PIB, selon l'\cite{INSEE2026Dette}.",
   '4.2.2.1', True)
ch('fp', 'Taux de prélèvements obligatoires', r'43.6~\%{} du PIB', r'2025, en hausse de 0.9~point, dont 0.8~point de mesures nouvelles (23~milliards d’euros)',
   r"Le taux de prélèvements obligatoires atteint 43.6~\%{} du PIB en 2025, en hausse de 0.9~point, selon l'\cite{INSEE2026IP2106}.",
   '5.3.1.2', True, r"Avec un ratio impôts/PIB de 44.2~\%{} en 2025 au sens de l'organisation, contre 34.2~\%{} en moyenne, la France occupe le premier rang des pays de l'OCDE, selon l'\cite{OCDE2026Recettes}.")
ch('fp', 'Besoin de financement de l’État', r'128~Md€', r'2025, sur 151.6~milliards d’euros pour l’ensemble des administrations publiques',
   r"En 2025, le besoin de financement de l'État atteint 128.1~milliards d'euros sur un total de 151.6~milliards, d'après l'\cite{INSEE2026ComptesAPU}.",
   '5.3.1.1')
ch('fp', 'Charge de la dette', r'51~Md€', r'2025',
   r"La charge de la dette atteint 50.9~milliards d'euros en 2025, selon \cite{Juvin2026PLRG}.", '5.3.1.1', True)
ch('fp', 'Dette négociable de l’État', r'2~737~Md€', r'fin 2025, contre 2~430~milliards fin 2023 ; durée de vie moyenne : 8~ans et 184~jours',
   r"L'encours de la dette négociable de l'État atteint 2~737~milliards d'euros fin 2025, dont 307~milliards de titres indexés, selon l'\cite{AFT2026Bulletin434}.",
   '5.3.1.1')
ch('fp', 'Programme de financement de l’État', r'310~Md€', r'2026 : 135.5~milliards de déficit et 169.8~milliards d’amortissements',
   r"Le programme de financement de l'État pour 2026 s'élève à 309.9~milliards d'euros, dont 135.5~milliards de déficit et 169.8~milliards d'amortissements de dette, selon le projet de loi de fin de gestion transmis au \cite{Senat2026PLFG}.",
   '5.3.1.1')
ch('fp', 'Déficit des régimes de base de la Sécurité sociale', r'21.6~Md€', r'2025 ; la CADES doit encore amortir 121.7~milliards d’ici 2033',
   r"Le déficit des régimes de base de la sécurité sociale atteint 21.6~milliards d'euros en 2025, selon le \cite{Senat2026PLACSS}.", '5.3.1.2', True)
ch('fp', 'ONDAM (objectif national de dépenses d’assurance maladie)', r'266~Md€', r'2025 : 265.9~milliards votés, 265.4~milliards exécutés',
   r"L'ONDAM de 265.9~milliards d'euros a été exécuté à 265.4~milliards en 2025, selon le \cite{Senat2026PLACSS}.", '5.3.1.2')

# ------------------------------------------------------------------ protection sociale
ch('protection', 'Dépenses de retraite', r'14~\%{} du PIB', r'422.2~milliards d’euros en 2025, soit 14.1~\%{} du PIB ; 15.3~\%{} prévus en 2070',
   r"Le \cite{COR2026} évalue les dépenses de retraite à 422.2~milliards d'euros en 2025, soit 14.1~\%{} du PIB, qui atteindraient 15.3~\%{} en 2070, et prévoit un déficit de 0.2~point de PIB en 2030 et de 2.4~points en 2070.",
   '5.4.2.2', True)
ch('protection', 'Pension moyenne de droit direct', r'1~626~€ nets', r'fin 2024 : 1~752~euros bruts, 1~626~euros nets par mois',
   r"La pension moyenne de droit direct s'établit fin 2024 à 1~752~euros bruts, soit 1~626~euros nets par mois, selon la \cite{DREES2026Retraites}.",
   '1.2.3.3', True)
ch('protection', 'Écart de pension entre femmes et hommes', r'−37.5~\%', r'2023, contre $-50$~\%{} en 2004 ; $-25.4$~\%{} avec la réversion',
   r"En 2023, la pension de droit direct des femmes demeure inférieure de 37.5~\%{} à celle des hommes, contre 50~\%{} en 2004, écart ramené à 25.4~\%{} avec la réversion, selon la \cite{DREES2025Retraites}.",
   '5.1.2.3')
ch('protection', 'Âge légal de départ à la retraite', r'62~ans et 9~mois', r'génération 1964, avec 170~trimestres ; réforme de 2023 suspendue jusqu’au 1\textsuperscript{er} janvier 2028',
   r"La réforme de 2023, qui portait l'âge légal de 62 à 64~ans, a été suspendue par la loi de financement de la sécurité sociale pour 2026 jusqu'au 1\textsuperscript{er} janvier 2028, la génération 1964 partant à 62~ans et 9~mois avec 170~trimestres, selon \cite{ViePublique2026LFSS}.",
   '5.4.2.2', True)
ch('protection', 'Consommation de soins et de biens médicaux (CSBM)', r'255~Md€', r'2024, soit 3~723~euros par habitant ; 79.4~\%{} financés par la Sécurité sociale',
   r"La consommation de soins et de biens médicaux atteint 255~milliards d'euros en 2024, soit 3~723~euros par habitant, dont 79.4~\%{} financés par la Sécurité sociale, selon la \cite{DREES2025Sante}.",
   '5.4.2.3', True)
ch('protection', 'Aides au logement (compte du logement)', r'46~Md€', r'2025, dont 16.4~milliards d’aides personnelles',
   r"Le compte du logement du \cite{SDES2026Logement} évalue l'ensemble des aides au logement à 45.9~milliards d'euros en 2025, dont 16.4~milliards d'aides personnelles.",
   '3.2.1.2')
ch('protection', 'Cotisations dans les recettes de la Sécurité sociale', r'49~\%', r'48.7~\%{} des recettes en 2025, soit 316~milliards d’euros',
   r"Les cotisations représentent 48.7~\%{} des recettes de la sécurité sociale en 2025, soit 316~milliards d'euros, selon le \cite{Senat2026PLACSS}.", '5.3.1.2')

# ------------------------------------------------------------------ inégalités, revenus, patrimoine
ch('inegalites', r'Taux de pauvreté monétaire (seuil de 60~\%{} du niveau de vie médian)', r'15.4~\%', r'2024, comme en 2023, après 14.4~\%{} en 2022, soit 9.8~millions de personnes ; plus haut niveau depuis 1996',
   r"Le taux de pauvreté monétaire se maintient à 15.4~\%{} en 2024, son plus haut niveau depuis 1996, soit 9.8~millions de personnes, selon \cite{INSEE2026NiveauVie2024}. De plus, il avait augmenté de 14.4 à 15.4~\%{} entre 2022 et 2023, d'après \cite{INSEE2025NiveauVie}.",
   '5.1.2.3', True)
ch('inegalites', r'Seuil de pauvreté (60~\%{} du niveau de vie médian)', r'1~337~€ par mois', r'2024 ; 1~288~euros en 2023',
   r"Le seuil de pauvreté à 60~\%{} du niveau de vie médian s'établit à 1~337~euros par mois en 2024, d'après \cite{INSEE2026NiveauVie2024}.", '5.1.2.1', True)
ch('inegalites', 'Indice de Gini des niveaux de vie', r'0.302', r'2024, après 0.297 en 2023 ; plus haut niveau depuis trente ans',
   r"L'indice de Gini des niveaux de vie atteint 0.302 en 2024, le niveau d'inégalité le plus élevé depuis trente ans, selon \cite{INSEE2026NiveauVie2024}. De plus, il était de 0.297 en 2023 et de 0.298 en 2011, d'après \cite{INSEE2025NiveauVie}.",
   '5.1.2.3', True)
ch('inegalites', 'Rapport interdécile des niveaux de vie (D9/D1)', r'3.5', r'3.49 en 2023, contre 3.41 en 2022 ; les 20~\%{} les plus aisés perçoivent 4.5~fois la masse des 20~\%{} les plus modestes',
   r"Le rapport interdécile des niveaux de vie atteint 3.49 en 2023, contre 3.41 en 2022, et les 20~\%{} les plus aisés perçoivent 4.5~fois la masse des niveaux de vie des 20~\%{} les plus modestes, selon \cite{INSEE2025NiveauVie}.", '5.1.2.1', True)
ch('inegalites', 'Concentration du patrimoine', r'la moitié', r'part du patrimoine brut détenue par les 10~\%{} de ménages les plus riches ; les 10~\%{} les plus modestes ont moins de 4~400~euros',
   r"Les 10~\%{} de ménages les plus riches détiennent près de la moitié du patrimoine brut, quand les 10~\%{} les plus modestes disposent de moins de 4~400~euros, comme le montrent \cite{CheChe2024}.",
   '5.1.2.1', True)
ch('inegalites', 'Inégalités mondiales', r'52~\%{} et 76~\%', r'part des 10~\%{} les plus riches dans le revenu et dans le patrimoine mondiaux',
   r"Les 10~\%{} les plus riches perçoivent 52~\%{} du revenu mondial et détiennent 76~\%{} du patrimoine mondial, selon les données de \cite{WIL2022}.", '1.1.1.2', True)
ch('inegalites', 'Écart de salaire entre femmes et hommes à poste comparable', r'4~\%', r'à poste et temps de travail comparables',
   r"L'écart de salaire entre femmes et hommes est ramené à environ 4~\%{} à poste et temps de travail comparables, selon \cite{INSEE2025EcartsFH}.", '5.1.2.3')
ch('inegalites', 'Ménages ayant hérité', r'3 sur 10', r'leur patrimoine brut est en moyenne près de deux fois supérieur à celui des ménages qui n’ont jamais hérité',
   r"Près de trois ménages sur dix ont reçu un héritage au cours de leur vie, et ils possèdent en moyenne un patrimoine brut presque deux fois supérieur à celui des ménages n'ayant jamais hérité, comme l'expliquent \cite{CheChe2024}.",
   '5.1.2.1')

# ------------------------------------------------------------------ entreprises et financement
ch('entreprises', 'Taux de marge des sociétés non financières', r'32~\%', r'32.2~\%{} de la valeur ajoutée en 2025, après 32.7~\%{} en 2024 et 32.8~\%{} en 2023',
   r"Le taux de marge des sociétés non financières s'établit à 32.2~\%{} de leur valeur ajoutée en 2025, selon \cite{INSEE2026ComptesNation}.", '5.1.3.1', True)
ch('entreprises', 'Taux d’autofinancement des sociétés non financières', r'89~\%', r'88.8~\%{} en 2025, après 90.8~\%{} en 2024',
   r"En 2025, le taux d'autofinancement des sociétés non financières revient à 88.8~\%, après 90.8~\%{} en 2024, selon \cite{INSEE2026ComptesNation}.", '2.3.2.2', True)
ch('entreprises', 'Endettement brut des sociétés non financières', r'76.5~\%{} du PIB', r'2\textsuperscript{e} trimestre 2026, contre 53.8~\%{} dans la zone euro',
   r"Au deuxième trimestre 2026, le taux d'endettement brut des sociétés non financières françaises atteint 76.5~\%{} du PIB, contre 53.8~\%{} dans la zone euro, selon la \cite{BDF2026Endettement}.",
   '2.3.2.3', True)
ch('entreprises', 'Défaillances d’entreprises', r'71~000 sur un an', r'71~153 en cumul sur douze mois à fin octobre 2026, soit 4.5~\%{} de plus qu’un an plus tôt et près de 20~\%{} au-dessus de la moyenne 2010-2019',
   r"Les défaillances d'entreprises atteignent 71~153 en cumul sur douze mois à fin octobre 2026, soit près de 20~\%{} au-dessus de la moyenne 2010-2019, selon la \cite{BDF2026DefaillancesOct}.",
   '2.3.2.4', True)
ch('entreprises', 'Créations d’entreprises', r'1.17~million', r'2025, record : 1~165~800 créations, dont 758~600 micro-entrepreneurs et 301~300 sociétés',
   r"Les créations d'entreprises ont battu un nouveau record en 2025, avec 1~165~800 entreprises, dont 758~600 immatriculations de micro-entrepreneurs, selon l'\cite{INSEE2026Creations}.",
   '2.1.3.1', True)
ch('entreprises', 'Nombre d’entreprises en France', r'5.2~millions', r'2023 : 96.5~\%{} de microentreprises ; grandes entreprises et ETI produisent 58~\%{} de la valeur ajoutée',
   r"La France compte 5.2~millions d'entreprises en 2023, dont 96.5~\%{} de microentreprises, les grandes entreprises et les entreprises de taille intermédiaire générant 58~\%{} de la valeur ajoutée, selon l'\cite{INSEE2025Entreprises}.",
   '2.1.3.1')
ch('entreprises', 'Crédit d’impôt recherche', r'8~Md€', r'8.07~milliards d’euros en 2025, première des 474 dépenses fiscales (105.6~milliards au total)',
   r"Le crédit d'impôt recherche, avec 8.07~milliards d'euros, est la plus coûteuse des 474 dépenses fiscales recensées en 2025, selon la note de la Cour des comptes du 9 novembre 2026 que résume \cite{Pean2026Legifiscal}.",
   '5.3.1.2')
ch('entreprises', 'Emplois vacants', r'436~000', r'1\textsuperscript{er} trimestre 2026 : taux de vacance de 2.2~\%{} des postes du secteur privé',
   r"Au premier trimestre 2026, les entreprises du secteur privé déclarent environ 435~800 emplois vacants, soit un taux de vacance de 2.2~\%{} des postes, selon la \cite{DARES2026Vacancies}.",
   '5.3.3.2')

# ------------------------------------------------------------------ commerce extérieur et mondialisation
ch('commerce', 'Solde des transactions courantes de la France', r'−11.6~Md€', r'2025, soit $-0.4$~\%{} du PIB',
   r"La France a enregistré en 2025 un déficit courant de 11.6~milliards d'euros, soit 0.4~\%{} du PIB, selon la \cite{BDF2026BDP}.", '6.3.1.1', True)
ch('commerce', 'Position extérieure nette de la France', r'−30~\%{} du PIB', r'$-29.7$~\%{} fin 2025 ; les non-résidents détiennent 56.1~\%{} de la dette négociable de l’État',
   r"La position extérieure nette de la France atteignait $-29.7$~\%{} du PIB à la fin de 2025, et les non-résidents détenaient 56.1~\%{} des titres de dette négociables de l'État, selon la \cite{BDF2026BDP}.",
   '6.3.1.1', True)
ch('commerce', 'Entreprises exportatrices françaises', r'152~500', r'3\textsuperscript{e} trimestre 2025, sur 5.2~millions d’entreprises ; environ 200~000 en Italie et 300~000 en Allemagne',
   r"La France compte 152~500 entreprises exportatrices au troisième trimestre 2025, sur quelque 5.2~millions d'entreprises, selon le rapport de \cite{GotLakrafi2026}. De plus, l'Italie en compte environ 200~000 et l'Allemagne environ 300~000, d'après le même rapport de \cite{GotLakrafi2026}.",
   '6.1.3.2', True)
ch('commerce', 'Volume du commerce mondial de marchandises', r'+4.6~\%', r'2025, porté par les biens liés à l’intelligence artificielle',
   r"Le volume du commerce mondial de marchandises a crû de 4.6~\%{} en 2025, porté par les biens liés à l'intelligence artificielle, d'après l'\cite{OMC2026Perspectives}.",
   '6.1.1.3', True)
ch('commerce', 'Flux mondiaux d’investissements directs étrangers', r'1~600~Md\$', r'2025, en hausse de 6~\%{} après deux années de baisse ; plus de 80~\%{} vers les vingt premières économies d’accueil',
   r"Les flux mondiaux d'investissements directs étrangers ont progressé de 6~\%{} en 2025, à 1~600~milliards de dollars, après deux années de baisse, selon la \cite{CNUCED2026WIR}. De plus, les vingt premières économies d'accueil en ont reçu plus de 80~\%, selon la \cite{CNUCED2026WIR}.",
   '6.1.1.2', True)
ch('commerce', 'Part du dollar dans les réserves de change mondiales', r'57~\%', r'56.7~\%{} des réserves allouées au 2\textsuperscript{e} trimestre 2026, contre près de 65~\%{} en 2017',
   r"Le dollar représente encore 56.7~\%{} des réserves de change officielles allouées au deuxième trimestre 2026, contre près de 65~\%{} en 2017, d'après les statistiques COFER du \cite{FMI2026COFER}.",
   '4.1.1.1', True)

# ------------------------------------------------------------------ Europe et zone euro
ch('europe', 'Inflation de la zone euro', r'4.0~\%', r'octobre 2026, après 3.8~\%{} en septembre et 3.2~\%{} en août ; estimation rapide de novembre : 3.7~\%',
   r"L'inflation de la zone euro atteint 4.0~\%{} en octobre 2026, sous l'effet du renchérissement de l'énergie, selon \cite{Eurostat2026IPCHOct}.", '4.1.2.2', True,
   r"L'estimation rapide publiée par \cite{Eurostat2026FlashNov} la ramène à 3.7~\%{} en novembre 2026, contre 2.1~\%{} un an plus tôt.")
ch('europe', 'Taux de la facilité de dépôt de la BCE', r'2.75~\%', r'à compter du 23 décembre 2026 (décision du 17 décembre), après 2.5~\%{} le 16 septembre et 2.25~\%{} le 17 juin 2026',
   r"La BCE a relevé son taux de dépôt à 2.25~\%{} en juin 2026 puis à 2.5~\%{} en septembre, d'après la \cite{BDF2026TauxDirecteurs}. De plus, elle l'a porté à 2.75~\%{} le 17 décembre 2026, à compter du 23 décembre, en raison de la persistance du choc énergétique, selon la \cite{BCE2026Decisions1217}.",
   '4.1.2.2', True, r"Huit baisses, entre juin 2024 et juin 2025, avaient auparavant ramené ce taux de 4~\%{} à 2~\%, d'après la \cite{BDF2026TauxDirecteurs}.")
ch('europe', 'Membres de la zone euro', r'21', r'depuis l’entrée de la Bulgarie le 1\textsuperscript{er} janvier 2026',
   r"La zone euro compte vingt-et-un membres depuis l'entrée de la Bulgarie le 1\textsuperscript{er} janvier 2026, selon la \cite{BCE2026Bulgarie}.", '6.2.3.3', True)
ch('europe', 'Prévision d’inflation de la Commission pour la zone euro', r'3.2~\%{} en 2026', r'puis 3.1~\%{} en 2027 et 2.1~\%{} en 2028 ; croissance du PIB de 1.2~\%{} en 2026 et 2027',
   r"La \cite{CommissionEuropeenne2026Automne} prévoit une inflation de 3.2~\%{} dans la zone euro en 2026 et de 3.1~\%{} en 2027, avant un reflux à 2.1~\%{} en 2028.", '4.1.2.2')
ch('europe', 'Prélèvements obligatoires dans l’Union européenne', r'45.3~\%{} du PIB en France', r'2024 : deuxième rang derrière le Danemark (45.8~\%), moyenne de l’Union 40.4~\%',
   r"Les prélèvements obligatoires atteignent 45.3~\%{} du PIB en France en 2024, au deuxième rang de l'Union européenne derrière le Danemark (45.8~\%), pour une moyenne européenne de 40.4~\%, selon \cite{Eurostat2025Tax}.",
   '5.1.2.2', True)
ch('europe', 'Besoin d’investissement supplémentaire chiffré par le rapport Draghi', r'750 à 800~Md€ par an', r'environ 4.4 à 4.7~\%{} du PIB de l’Union en 2023',
   r"Le rapport \cite{Draghi2024} chiffre à 750 à 800~milliards d'euros par an, soit environ 4.4 à 4.7~\%{} du PIB de l'Union en 2023, l'effort d'investissement supplémentaire nécessaire pour combler l'écart avec les États-Unis et la Chine.",
   '5.1.2.3', True)
ch('europe', 'Cadre financier pluriannuel proposé pour 2028-2034', r'2~000~Md€', r'sur sept ans, soit 1.26~\%{} du revenu national brut de l’Union, remboursement de NextGenerationEU compris',
   r"La proposition de cadre financier pluriannuel pour 2028-2034 porte le budget de l'Union à près de 2~000~milliards d'euros sur sept ans, soit 1.26~\%{} du revenu national brut de l'Union, selon la présentation de la \cite{CommissionCFP2025}.",
   '5.4.3.3')
ch('europe', 'Contribution de la France au budget de l’Union', r'26 → 36~Md€ par an', r'moyenne actuelle et prévue pour 2028-2034 ; 42~milliards sans nouvelles ressources propres',
   r"La contribution française au budget de l'Union passerait de 26 à 36~milliards d'euros par an en moyenne sur 2028-2034, voire 42~milliards si les nouvelles ressources propres n'étaient pas adoptées, selon \cite{Mizzon2026CFP}.",
   '5.3.1.3')

# ------------------------------------------------------------------ économie mondiale
ch('monde', 'Croissance mondiale', r'3.1~\%', r'prévision pour 2026, puis 3.4~\%{} en 2027 ; moyenne 2000-2019 : 3.8~\%',
   r"Dans ses Perspectives d'octobre 2026, le \cite{FMI2026PEM} table sur une croissance mondiale de 3.1~\%{} en 2026 et de 3.4~\%{} en 2027. De plus, ce rythme reste inférieur à la moyenne de 3.8~\%{} des années 2000-2019, que rappelait le \cite{FMI2023GNE}.", '1.1.2.3', True)
ch('monde', 'Extrême pauvreté dans le monde', r'831~millions', r'2025, soit environ une personne sur dix, contre 2.3~milliards en 1990',
   r"Environ 831~millions de personnes vivaient en 2025 sous le seuil d'extrême pauvreté, soit environ une personne sur dix, contre quelque 2.3~milliards en 1990, selon la \cite{BanqueMondiale2025Pauvrete}.",
   '6.4.2.1', True)
ch('monde', 'Aide publique au développement des pays du CAD', r'174~Md\$', r'2025 : $-23.1$~\%{} en termes réels, la plus forte baisse de son histoire ; 0.26~\%{} du RNB, contre un objectif de 0.7~\%',
   r"L'aide publique au développement des pays du Comité d'aide au développement a reculé en 2025 de 23.1~\%{} en termes réels, la plus forte baisse de son histoire, à 174.3~milliards de dollars, soit 0.26~\%{} de leur revenu national brut, loin de l'objectif de 0.7~\%{} fixé par les Nations unies en 1970, selon les données préliminaires de l'\cite{OCDE2026APD}.",
   '6.4.3.2', True)
ch('monde', 'Envois de fonds des migrants vers les pays à revenu faible et intermédiaire', r'729~Md\$', r'2025 : près du double d’il y a dix ans, plus de quatre fois l’aide publique au développement',
   r"Les migrants ont envoyé 728.6~milliards de dollars vers les pays à revenu faible et intermédiaire en 2025, plus de quatre fois l'aide publique au développement mondiale, selon le \cite{FIDA2026}.",
   '6.4.3.2', True)
ch('monde', 'Dette extérieure des pays à revenu faible et intermédiaire', r'9~400~Md\$', r'fin 2025, en hausse de 5.5~\%{} ; service de la dette : 1~400~milliards de dollars en 2025',
   r"La dette extérieure des pays à revenu faible et intermédiaire a atteint 9~400~milliards de dollars fin 2025, en hausse de 5.5~\%, selon la \cite{BanqueMondiale2026Dette}.",
   '6.4.3.1', True)
ch('monde', 'Fécondité mondiale', r'2.25 enfants par femme', r'2024, contre 3.31 en 1990 ; 2.07 attendus en 2050',
   r"La fécondité mondiale est tombée de 3.31~enfants par femme en 1990 à 2.25 en 2024 et devrait atteindre le seuil de remplacement, 2.07, dès 2050, selon les projections des Nations unies relayées par l'\cite{INED2024Projections}.", '5.1.1.3', False,
   r"L'Afrique subsaharienne présente encore une fécondité moyenne de 4.3~enfants par femme, et le Niger dépasse six~enfants, selon l'\cite{ONU2024WPP}.")

# ------------------------------------------------------------------ démographie, énergie, environnement
ch('demo', 'Naissances et décès en France', r'645~000 contre 651~000', r'2025 : solde naturel négatif pour la première fois depuis 1945',
   r"La France a enregistré en 2025 645~000 naissances pour 651~000 décès, si bien que le solde naturel est devenu négatif pour la première fois depuis 1945, selon l'\cite{INSEE2026Bilan}.",
   '1.2.3.3', True)
ch('demo', 'Empreinte carbone de la France', r'571~Mt', r'2025, soit 8.3~tonnes par personne ; émissions des unités résidentes : 398~Mt (5.8~tonnes par personne)',
   r"L'empreinte carbone de la France atteindrait 571~millions de tonnes en 2025, en baisse de 0.6~\%{} sur un an, soit 8.3~tonnes par personne, pour des émissions des unités résidentes de 398~millions de tonnes, selon l'\cite{INSEE2026Empreinte}.",
   '5.1.1.2', True, r"Un peu plus de la moitié de l'empreinte provient des émissions importées, selon \cite{GrenierLarrieuBaude2026}.")
ch('demo', 'Valeur de l’action pour le climat (valeur tutélaire du carbone)', r'256~€ la tonne', r'2025, en euros de 2023, contre 187 dans la trajectoire de 2019 ; elle croît ensuite de 3.2~\%{} par an',
   r"La nouvelle trajectoire de la valeur de l'action pour le climat part de 256~euros de 2023 la tonne en 2025, contre 187 dans la trajectoire de 2019, selon l'analyse de \cite{SequeiraReynes2025}.",
   '5.4.3.1', True)
ch('demo', 'Heures de prix spot négatifs de l’électricité', r'513 heures', r'2025, contre 352 en 2024 ; production de 547.5~TWh décarbonée à 95~\%',
   r"La France a connu 513 heures de prix spot négatifs de l'électricité en 2025, contre 352 en 2024, pour une production de 547.5~TWh décarbonée à 95~\%, selon \cite{RTE2026Bilan}.",
   '3.2.3.1', True)
ch('demo', 'Production nucléaire au plus bas', r'279~TWh', r'2022 : plus bas niveau depuis 1988, la France devenant importatrice nette d’électricité pour la première fois depuis 1980',
   r"En 2022, la production nucléaire française est tombée à 279~TWh, son plus bas niveau depuis 1988, et la France a été importatrice nette d'électricité pour la première fois depuis 1980, selon \cite{RTE2023Bilan2022}.",
   '3.2.3.1')
ch('demo', 'Espérance de vie en France', r'83~ans', r'1.9~an de plus que la moyenne de l’OCDE',
   r"L'espérance de vie atteint 83~ans en France, 1.9~an de plus que la moyenne de l'OCDE, selon la note par pays de l'\cite{OCDE2025France}.", '5.4.2.4')

# ------------------------------------------------------------------ grands impôts (finances publiques)
ch('fp', 'Recettes de TVA', r'211~Md€', r'2025, TVA économique',
   r"La TVA a rapporté 211~milliards d'euros en 2025, selon la \cite{DGFiP2026TVA}.", '5.3.1.2', True)
ch('fp', 'Impôt sur le revenu', r'93~Md€', r'2025 : 92.6~milliards d’euros, acquittés par 47.7~\%{} des foyers',
   r"L'impôt sur le revenu a rapporté 92.6~milliards d'euros en 2025, acquittés par 47.7~\%{} des foyers, selon \cite{ViePublique2026IR}.", '5.3.1.2', True)
ch('fp', 'Impôt sur les sociétés', r'62~Md€', r'2025, au taux normal de 25~\%, plus 7.5~milliards de contribution exceptionnelle des grandes entreprises',
   r"L'impôt sur les sociétés, au taux normal de 25~\%{} depuis 2022, a rapporté 62~milliards d'euros en 2025, auxquels s'ajoutent 7.5~milliards de contribution exceptionnelle sur les bénéfices des grandes entreprises, selon \cite{ViePublique2026Recettes}.",
   '5.3.1.2')
ch('fp', 'Dépenses fiscales', r'106~Md€', r'2025 : 105.6~milliards d’euros, contre 54.6~milliards en 2005',
   r"Les 474 dépenses fiscales recensées en 2025 ont coûté 105.6~milliards d'euros, contre 54.6~milliards en 2005, selon la note de la Cour des comptes du 9 novembre 2026 que résume \cite{Pean2026Legifiscal}.", '5.3.1.2')

# ------------------------------------------------------------------ compléments (17 décembre 2026)
ch('croissance', 'Consommation des ménages et pouvoir d’achat par unité de consommation', r'+0.4~\% et −0.7~\%', r'2025, en volume',
   r"La consommation des ménages n'augmente que de 0.4~\%{} en volume en 2025, alors que le pouvoir d'achat du revenu disponible brut par unité de consommation recule de 0.7~\%, selon \cite{INSEE2026ComptesNation}.",
   '5.1.3.3')
ch('croissance', 'Structure de la valeur ajoutée', r'58~\%{} pour les services marchands', r'2025 : services non marchands 21.8~\%, industrie 13.5~\%, construction 5.6~\%, agriculture 1.6~\%',
   r"En 2025, les services principalement marchands représentaient 57.7~\%{} de la valeur ajoutée, les services non marchands 21.8~\%, l'industrie 13.5~\%, la construction 5.6~\%{} et l'agriculture 1.6~\%, d'après l'\cite{INSEE2026VABranche}.",
   '2.1.3.1', True)
ch('croissance', 'Poids de l’Île-de-France', r'31~\%{} du PIB', r'pour 19~\%{} de la population ; 860~milliards d’euros en 2023, 69~300~euros par habitant',
   r"L'Île-de-France concentre environ 31~\%{} du PIB national pour 19~\%{} de la population, avec un PIB par habitant de 69~300~euros en 2023, près du double de celui du reste de la métropole, selon l'\cite{INSEE2026IDF}.",
   '5.3.4.1')
ch('croissance', 'Chute du PIB pendant le premier confinement', r'−13.8~\%', r'2\textsuperscript{e} trimestre 2020, après −5.9~\%{} au 1\textsuperscript{er}',
   r"Le PIB français a reculé de 13.8~\%{} au deuxième trimestre 2020, après un recul de 5.9~\%{} au premier, selon l'\cite{INSEE2020PIBT2}.",
   '5.2.2.2')
ch('emploi', 'Taux d’emploi des 55-64 ans', r'60~\%', r'60.4~\%{} en 2024, plus haut niveau depuis 1975 ; moyenne européenne : 65.2~\%, Allemagne 75.2~\%',
   r"Le taux d'emploi des 55-64~ans atteint 60.4~\%{} en 2024, son plus haut niveau depuis 1975, mais demeure inférieur à la moyenne européenne de 65.2~\%, selon le \cite{Senat2025Seniors}.",
   '5.1.2.3')
ch('emploi', 'Taux de syndicalisation', r'10~\%', r'10.3~\%{} en 2019 : 18.4~\%{} dans la fonction publique, 7.8~\%{} dans le secteur privé',
   r"Le taux de syndicalisation s'établissait à 10.3~\%{} en 2019, avec un écart considérable entre la fonction publique (18.4~\%) et le secteur privé (7.8~\%), selon \cite{DARES2023Syndicalisation}.",
   '1.2.3.3')
ch('emploi', 'Journées de grève', r'62 pour 1~000 salariés', r'2024, en baisse de 64~\%{} sur un an',
   r"En 2024, le nombre de journées individuelles non travaillées pour fait de grève s'est établi à 62 pour 1~000 salariés, en baisse de 64~\%{} par rapport à l'année précédente, selon la \cite{DARES2026Greves}.",
   '1.2.3.3')
ch('emploi', 'Embauches en CDI', r'4.2 sur 45.9~millions', r'contrats signés en 2024 dans le privé : 21.5~millions de CDD, 20.3~millions de missions d’intérim',
   r"Sur les 45.9~millions de contrats signés en 2024 dans les établissements du secteur privé de France métropolitaine, on ne compte que 4.2~millions de CDI, contre 21.5~millions de CDD et 20.3~millions de missions d'intérim, selon l'\cite{INSEE2025Embauches}.",
   '5.3.3.3', True)
ch('fp', 'Dépense publique hors crédits d’impôt', r'1~744~Md€', r'2026, contre 1~705~milliards prévus par la loi de programmation ; solde structurel estimé à −5.1~points',
   r"Le projet de loi de fin de gestion estime la dépense publique hors crédits d'impôt à 1~744~milliards d'euros en 2026, contre 1~705~milliards prévus, et le solde structurel à $-5.1$~points, selon le texte transmis au \cite{Senat2026PLFG}.",
   '5.3.1.3')
ch('fp', 'Dette de l’Urssaf Caisse nationale', r'59~Md€', r'fin 2025, après 34.6~milliards fin 2024 ; jusqu’à 82.3~milliards fin 2026',
   r"La dette de l'Urssaf Caisse nationale est passée de 34.6~milliards d'euros fin 2024 à 59.4~milliards fin 2025 et pourrait atteindre 82.3~milliards fin 2026, selon le \cite{Senat2026PLACSS}.",
   '5.3.1.2')
ch('fp', 'Budget des armées', r'63~Md€ en 2027', r'63.3~milliards d’euros, le double de 2017 ; loi du 16 août 2026 : +36~milliards sur 2024-2030',
   r"La loi du 16 août 2026 actualisant la programmation militaire a ajouté 36~milliards d'euros aux 413~milliards prévus pour 2024-2030, le budget des armées devant atteindre 63.3~milliards d'euros en 2027, soit le double de 2017, selon \cite{ViePublique2026LPM}.",
   '5.4.1.3', True)
ch('entreprises', 'Plan France 2030', r'54~Md€', r'dont environ 27~milliards pour la décarbonation et les technologies vertes',
   r"La moitié des 54~milliards d'euros de France 2030, soit environ 27~milliards, finance la décarbonation et les technologies vertes, selon la doctrine d'investissement rappelée par le \cite{Senat2026France2030}.",
   '5.1.2.3')


# ------------------------------------------------------------------ cinquante-cinq chiffres ajoutés (17 décembre 2026, 12 h 30),
# repris de phrases sourcées du cours (demande de l'auteur de 11 h 47 : au moins 150 chiffres)
ch('croissance', 'Croissance moyenne de la France avant et après 2008', r'2.33~\%{} puis 0.88~\%{} par an', '',
   r"La croissance moyenne de la France, de 2.33~\%{} par an entre 1975 et 2007, est tombée à 0.88~\%{} sur la période 2008-2022, d'après la série annuelle du PIB en volume de l'\cite{INSEEcroiss}.", '5.4.1.2')
ch('croissance', 'Révision de la croissance de 2023', r'0.9 → 1.4~\%', '',
   r"La croissance de 2023, estimée à 0.9~\%{} par le compte provisoire de mai 2024, a été portée à 1.4~\%{} par le compte semi-définitif de mai 2025, rappelle l'\cite{INSEE2026BlogProductivite}.", '5.1.3.1')
ch('croissance', 'Taux d’utilisation des capacités dans l’industrie', r'76.6~\%', '',
   r"Le taux d'utilisation des capacités de production dans l'industrie s'établit à 76.6~\%{} en octobre 2026, selon la \cite{BDF2026EMCNov}.", '2.3.2.4')
ch('croissance', 'Poids de l’industrie manufacturière', r'9.3~\%{} du PIB', '',
   r"L'industrie manufacturière représente 9.3~\%{} du PIB en 2023 selon \cite{INSEE2025EntreprisesIndustrielles}, contre 22.3~\%{} de la valeur ajoutée en 1970 selon \cite{INSEE2016PoidsManufacturier}.", '5.2.2.2')
ch('croissance', 'Investissement numérique et croissance', r'0.7 contre 0.1~point', '',
   r"L'investissement des entreprises en actifs numériques a expliqué environ un tiers de la croissance américaine en 2025, soit 0.7~point, contre une contribution de l'ordre de 0.1~point en France, selon l'\cite{INSEE2026IA}.", '5.4.1.1')
ch('emploi', 'Part du tertiaire dans l’emploi', r'76.6~\%', '',
   r"Le tertiaire regroupe 76.6~\%{} des personnes en emploi en 2024, contre 12.6~\%{} pour l'industrie, 6.6~\%{} pour la construction et 2.3~\%{} pour l'agriculture, selon l'\cite{INSEE2025EmploiSecteurs}.", '5.1.2.3')
ch('emploi', 'Cadres et ouvriers dans l’emploi', r'23~\%{} contre 18~\%', '',
   r"Les cadres représentent 23.8~\%{} des personnes en emploi, part désormais supérieure à celle des ouvriers, tombée à 17.5~\%, en 2025, selon l'enquête Emploi exploitée par l'\cite{INSEE2026Professions}.", '1.2.3.2')
ch('emploi', 'Coût horaire de la main-d’œuvre', r'43.7~€', '',
   r"En 2024, le coût horaire de la main-d'œuvre s'établit à 43.7 euros en France, contre 33.5 euros en moyenne dans l'Union européenne, selon l'\cite{INSEE2025CoutTravail}.", '5.3.3.1')
ch('emploi', 'SMIC rapporté au salaire médian', r'62.5~\%', '',
   r"Le SMIC atteint 62.5~\%{} du salaire médian en 2024, l'un des rapports les plus élevés d'Europe selon le \cite{GroupeExpertsSMIC2025}.", '5.3.3.1')
ch('emploi', 'Salariés rémunérés au SMIC', r'2.2~millions', '',
   r"La revalorisation du 1\textsuperscript{er} novembre 2024 a bénéficié directement à 2.2~millions de salariés, soit 12.4~\%{} de l'effectif du secteur privé non agricole, contre 17.3~\%{} en janvier 2023, selon la \cite{DARES2025SMIC}.", '5.3.3.1')
ch('emploi', 'Dépenses en faveur de l’emploi', r'190~Md€', '',
   r"La France consacre aux politiques de l'emploi, passives et actives, 190.1~milliards d'euros en 2023, soit 6.7~\%{} du PIB, après 144.1~milliards en 2019, selon la \cite{DARES2025Depenses}.", '5.3.3.3')
ch('emploi', 'Ruptures conventionnelles', r'514~600', '',
   r"La France a compté 514~627 ruptures conventionnelles en 2024, contre 315~203 en 2015, selon la \cite{DARES2026RC}.", '5.3.3.3')
ch('prix', 'Inflation sous-jacente en France', r'1.2~\%', '',
   r"L'inflation sous-jacente s'établit à 1.2~\%{} en 2025, pour une inflation d'ensemble de 0.9~\%, selon l'\cite{INSEE2026IPCAnnuel}.", '5.1.4.3')
ch('prix', 'Taux de l’OAT à dix ans', r'4.54~\%', r'21 décembre 2026, après 3.56~\%{} fin 2025 et 3.21~\%{} fin 2024',
   r"L'État français empruntait à dix ans à 4.54~\%{} le 21 décembre 2026, selon l'indice de la \cite{TEC2026}, contre 3.21~\%{} à la fin de 2024, d'après la \cite{TEC2024}.", '4.2.2.1')
ch('prix', 'Encours de l’épargne réglementée', r'947.5~Md€', '',
   r"L'encours de l'épargne réglementée a reculé de 0.9~\%{} en 2025, à 947.5~milliards d'euros, la collecte nette étant devenue négative (−8.2~milliards), selon la \cite{BDF2026ER}.", '4.1.1.2')
ch('prix', 'Part des espèces dans les achats en magasin', r'43~\%', '',
   r"Les espèces servaient encore en 2024 à régler 43~\%{} des achats des ménages en point de vente, selon l'enquête de la BCE reprise par \cite{BDF2025Paiements}.", '4.1.1.1')
ch('prix', 'Effet d’une hausse du pétrole sur les prix', r'+0.4~point', '',
   r"Une hausse de 10 euros du prix du baril entraîne une augmentation d'environ 0.4~point du niveau des prix à la consommation en France et dans la zone euro, selon la \cite{BanqueFrance2024}.", '4.2.3.2')
ch('fp', 'Dépenses de fonctionnement des collectivités', r'212~Md€', '',
   r"Les dépenses de fonctionnement des collectivités territoriales atteignent 212.2~milliards d'euros en 2023, en hausse de 5.9~\%{} sur un an, selon la \cite{CourComptes2024FinancesLocales}.", '5.3.4.2')
ch('fp', 'Dette des collectivités territoriales', r'194.5~Md€', '',
   r"La dette des collectivités s'élève à 194.5~milliards d'euros fin 2024, soit 7.4~\%{} du PIB, selon la \cite{CourComptes2025FinancesLocales}.", '5.3.4.2')
ch('fp', 'Dépense intérieure d’éducation', r'197~Md€', '',
   r"La dépense intérieure d'éducation s'établit à 197.1~milliards d'euros en 2024, soit 6.8~\%{} du PIB et 10~920 euros par élève ou étudiant, selon l'\cite{INSEE2025DepensesEduc}.", '5.4.4.1')
ch('fp', 'Contribution différentielle sur les hauts revenus', r'20~\%', '',
   r"La contribution différentielle garantit aux contribuables dont le revenu de référence dépasse 250~000 euros, ou 500~000 euros pour un couple, un taux moyen d'imposition de 20~\%, selon la \cite{BOFiP2026CDHR}.", '5.3.1.2')
ch('protection', 'Dépenses de santé en part du PIB', r'11.5~\%', '',
   r"La France consacre 11.5~\%{} de son PIB à la santé en 2024, contre 17.2~\%{} aux États-Unis et 9.3~\%{} en moyenne dans l'OCDE, selon l'\cite{OCDE2025Panorama}.", '5.4.2.4')
ch('protection', 'Protection sociale hors santé dans la dépense publique', r'693~Md€', '',
   r"La protection sociale hors santé représente en 2024 41~\%{} de la dépense publique, soit 693~milliards d'euros, la santé 16~\%{} et l'enseignement 9~\%, selon l'\cite{INSEE2026IP2093}.", '5.3.1.2')
ch('protection', 'Indemnisation du chômage', r'47.1~Md€', '',
   r"Le soutien au revenu des personnes privées d'emploi représente 47.1~milliards d'euros en 2023, selon la \cite{DARES2025Depenses}.", '5.3.3.2')
ch('protection', 'Protection sociale dans l’Union', r'29~\%{} du PIB', '',
   r"Dans l'Union européenne, les dépenses de protection sociale représentent en moyenne 29~\%{} du PIB en 2021, d'après l'\cite{INZEE2024}.", '1.1.1.2')
ch('protection', 'Personnes âgées en perte d’autonomie en 2050', r'2.8~millions', '',
   r"À l'horizon 2050, près de 23~millions de personnes auront 60 ans ou plus et le nombre de seniors en perte d'autonomie approcherait 2.8~millions dans une trajectoire médiane, selon la \cite{DREES2025Autonomie}.", '5.4.2.3')
ch('inegalites', 'Redistribution élargie', r'56~\%', '',
   r"La redistribution élargie, qui tient compte des services publics, conduit 56~\%{} des personnes à recevoir plus qu'elles ne versent, pour un gain moyen de 23~900 euros par an, selon l'\cite{INSEE2026Redistribution}.", '5.1.3.3')
ch('inegalites', 'Patrimoine économique national', r'20~196~Md€', '',
   r"Fin 2025, le patrimoine économique national atteint 20~196~milliards d'euros, dont 15~654~milliards pour les ménages, soit 8.5 années de leur revenu disponible net, selon \cite{ViePublique2026Patrimoine}.", '5.1.3.3')
ch('inegalites', 'Reproduction sociale chez les ouvriers', r'47.6~\%', '',
   r"Selon l'enquête Formation et qualification professionnelle exploitée par l'\cite{INSEE2023MobiliteFQP}, 47.6~\%{} des fils d'ouvriers sont eux-mêmes devenus ouvriers.", '5.1.2.3')
ch('inegalites', 'Écart d’espérance de vie selon le niveau de vie', r'13~ans', '',
   r"Sur la période 2020-2024, l'espérance de vie à la naissance des hommes atteint 85.0 ans parmi les 5~\%{} les plus aisés, contre 72.0 ans parmi les 5~\%{} les plus modestes, selon l'\cite{INSEE2025IP2085}.", '5.4.2.4')
ch('inegalites', 'Habitants des quartiers prioritaires', r'5.3~millions', '',
   r"Les 1~362 quartiers prioritaires de la politique de la ville rassemblent 5.3~millions d'habitants en France métropolitaine, soit 8~\%{} de la population, selon l'\cite{INSEE2024QPV}.", '5.3.4.3')
ch('entreprises', 'Salariés des entreprises de taille intermédiaire', r'3.44~millions', '',
   r"Les entreprises de taille intermédiaire françaises emploient 3.44~millions de personnes en 2022, des effectifs en hausse de 59~\%{} en trente ans, selon la \cite{FranceStrategie2025}.", '2.1.3.3')
ch('entreprises', 'Entreprises utilisant l’intelligence artificielle', r'18~\%', '',
   r"En 2025, 18~\%{} seulement des entreprises implantées en France utilisent au moins une technologie d'intelligence artificielle, contre 20~\%{} dans l'Union, selon l'\cite{INSEE2026TIC}.", '5.4.1.1')
ch('entreprises', 'Crédit bancaire aux PME', r'+1.7~\%', '',
   r"À fin septembre 2026, l'encours de crédit bancaire ne progresse sur un an que de 1.7~\%{} pour les PME, contre 4.6~\%{} pour les grandes entreprises, selon la \cite{BDF2026Financement}.", '2.3.2.2')
ch('entreprises', 'Aides publiques aux entreprises', r'211~Md€', '',
   r"L'ensemble des aides publiques aux entreprises, subventions, dépenses fiscales, exonérations de cotisations, prêts et garanties, atteint 211~milliards d'euros en 2023 selon un rapport du \cite{Senat2025AidesEntreprises}.", '5.1.2.3')
ch('entreprises', 'Aides à la filière des semi-conducteurs', r'8.7~Md€', '',
   r"La \cite{CourComptes2026SemiConducteurs} a recensé 8.7~milliards d'euros d'aides publiques programmées en faveur de la filière des semi-conducteurs de 2018 à 2025.", '5.4.1.3')
ch('entreprises', 'Interventions de Bpifrance', r'60~Md€', '',
   r"Bpifrance a injecté 60~milliards d'euros dans l'économie en 2024, selon le bilan de \cite{Bpifrance2024Bilan}.", '4.3.3.2')
ch('commerce', 'Déficit des échanges de biens de la France', r'69.2~Md€', '',
   r"Le déficit des échanges de biens s'est réduit de 10~milliards d'euros en 2025, à 69.2~milliards, selon la \cite{Douane2026Bilan2025}.", '6.1.1.1')
ch('commerce', 'Facture énergétique et excédent aéronautique', r'44.2 et 32.6~Md€', '',
   r"En 2025, la facture énergétique de la France est revenue de 55.4 à 44.2~milliards d'euros et l'excédent du secteur aéronautique et spatial a atteint le niveau record de 32.6~milliards, selon la \cite{DGTresor2026Resultats}.", '6.1.1.1')
ch('commerce', 'Excédent commercial de la Chine', r'1~190~Md\$', '',
   r"La Chine a dégagé en 2025 un excédent commercial record d'environ 1~190~milliards de dollars, selon ses statistiques douanières rapportées par \cite{Reuters2026Chine}.", '6.1.1.1')
ch('commerce', 'Exportations françaises vers les États-Unis', r'46.2~Md€', '',
   r"Les exportations françaises de biens vers les États-Unis ont atteint 46.2~milliards d'euros en 2025, un niveau stable par rapport à 2024, selon la \cite{Douane2026FocusA2025}.", '6.1.1.3')
ch('commerce', 'Droit de douane moyen des États-Unis en 2025', r'18 à 20~\%', '',
   r"Le relèvement des droits de douane américains en 2025 a porté le droit moyen appliqué par les États-Unis entre 18 et 20~\%, un niveau comparable à celui du tarif Smoot-Hawley de 1930, selon la \cite{BDF2025Protectionnisme}.", '2.2.2.1')
ch('commerce', 'Fragmentation du commerce mondial', r'−12~\%', '',
   r"Depuis février 2022, le commerce entre blocs géopolitiques a reculé d'environ 12~\%{} de plus que le commerce à l'intérieur des blocs, et les investissements directs d'environ 20~\%, selon \cite{GopinathEtAl2025}.", '6.1.1.3')
ch('commerce', 'Accords commerciaux de l’Union', r'45 accords', '',
   r"L'Union dispose de 45 accords commerciaux en vigueur avec 80 partenaires, selon la \cite{CommissionEuropeenne2026Accords}.", '6.2.2.3')
ch('commerce', 'Accords commerciaux régionaux en vigueur', r'388', '',
   r"388 accords commerciaux régionaux notifiés étaient en vigueur dans le monde au 1\textsuperscript{er} octobre 2026, selon l'\cite{OMC2026ACR}, contre moins de 50 en 1990.", '6.2.3.1')
ch('commerce', 'Échanges de biens entre États membres de l’Union', r'4~143~Md€', '',
   r"Les échanges de biens entre États membres ont atteint 4~143~milliards d'euros en 2025, une fois et demie les exportations de l'Union vers le reste du monde, selon \cite{Eurostat2026Echanges}.", '6.2.3.3')
ch('commerce', 'Mesures européennes de défense commerciale', r'232', '',
   r"L'Union avait 232 mesures de défense commerciale en vigueur à la fin de 2025, dont 159 antidumping, selon la \cite{CE2026Defense}.", '6.2.2.3')
ch('commerce', 'Droits de douane perçus dans l’Union', r'30.7~Md€', '',
   r"Les douanes de l'Union ont perçu 30.7~milliards d'euros de droits en 2025, dont 23~milliards ont été versés au budget européen, selon la \cite{CE2026Douanes}.", '6.2.2.3')
ch('commerce', 'Effet du Brexit sur le PIB britannique', r'−6 à −8~\%', '',
   r"En 2025, le Brexit avait réduit le PIB britannique par habitant de 6 à 8~\%{} par rapport à ce qu'il aurait été, selon \cite{BloomEtAl2025Brexit}.", '6.2.3.3')
ch('commerce', 'Sommet Choose France 2026', r'93~Md€', '',
   r"Le sommet Choose France de juin 2026 a donné lieu à l'annonce de 71 projets et de 93~milliards d'euros d'investissements, assortis de 15~600 créations d'emplois prévues, selon la \cite{DGE2026ChooseFrance}.", '6.3.1.1')
ch('commerce', 'Commerce mondial rapporté au PIB', r'60~\%', '',
   r"Le commerce de biens et de services est passé d'environ un quart du PIB mondial en 1970 à plus de 60~\%{} en 2008, niveau qu'il n'a retrouvé que ponctuellement depuis, selon la \cite{BanqueMondiale2026WDI}.", '6.1.1.1')
ch('europe', 'Dette publique de la zone euro', r'87.4~\%{} du PIB', '',
   r"Au quatrième trimestre 2024, la zone euro affichait un ratio de dette publique de 87.4~\%{} du PIB, selon \cite{EurostatQ42024}.", '4.2.2.1')
ch('europe', 'Barrières au sein du marché unique', r'44~\%{} et 110~\%', '',
   r"Les barrières intra-européennes équivaudraient à un droit de douane d'environ 44~\%{} sur les biens et 110~\%{} sur les services, selon les estimations de \cite{FMI2025Integration}.", '5.4.1.3')
ch('europe', 'Versements de NextGenerationEU', r'225~Md€', '',
   r"L'évaluation à mi-parcours de février 2024 faisait état de 225~milliards d'euros versés au titre de NextGenerationEU et de plus de 1~150 jalons atteints, selon la \cite{CommissionNGEU2026}.", '5.4.1.3')
ch('europe', 'Dépôts bancaires des ménages européens', r'10~000~Md€', '',
   r"Les ménages de l'Union détiennent environ 10~000~milliards d'euros de dépôts bancaires, selon la \cite{CommissionUEI2025}.", '5.4.3.2')
ch('europe', 'Capital-risque en Europe et aux États-Unis', r'130 contre 924~Md\$', '',
   r"Les fonds de capital-risque ont levé 130~milliards de dollars dans l'Union entre 2013 et 2023, contre 924~milliards aux États-Unis, selon les chiffres du FMI repris par la \cite{CommissionUEI2025}.", '5.4.3.2')
ch('monde', 'Réserves de change mondiales', r'13~220~Md\$', '',
   r"Les réserves de change mondiales atteignaient 13~220~milliards de dollars au deuxième trimestre 2026, dont 20.60~\%{} en euros, selon le \cite{FMI2026COFER}.", '6.3.2.3')
ch('monde', 'Actifs des fonds de pension de l’OCDE', r'63~100~Md\$', '',
   r"Les actifs accumulés dans les plans de retraite par capitalisation des pays de l'OCDE atteignaient 63~100~milliards de dollars fin 2024, dont 71~\%{} aux États-Unis, selon l'\cite{OCDE2025Pensions}.", '5.4.2.2')
ch('monde', 'Gain de productivité attendu de l’IA', r'0.2 à 0.6~point', '',
   r"L'\cite{OCDE2026IA} retient un gain de productivité de l'intelligence artificielle compris entre 0.2 et 0.6~point par an.", '5.4.1.1')
ch('demo', 'Naissances en France en 2024', r'660~800', '',
   r"Le nombre de naissances est tombé à 660~800 en 2024, soit 21.9~\%{} de moins qu'en 2010 et le niveau le plus bas depuis la fin de la Seconde Guerre mondiale, et 59.7~\%{} des enfants sont nés hors mariage, selon l'\cite{INSEE2025Naissances}.", '1.2.3.3')
ch('demo', 'Baisse de l’empreinte carbone depuis 1990', r'−20~\%', '',
   r"L'empreinte carbone de la France a diminué de 20~\%{} depuis 1990, sous l'effet de la réduction des émissions intérieures (−34~\%), selon le \cite{SDESEmpreinte2024}.", '5.1.1.2')
ch('demo', 'Coût annuel de la décarbonation', r'66~Md€ par an', '',
   r"Atteindre la neutralité carbone en 2050 coûterait à la France 66~milliards d'euros par an, soit 2.3~points de PIB, selon l'estimation de \cite{Pisani2023}.", '5.4.1.2')
ch('demo', 'Logements vacants', r'3.0~millions', '',
   r"La France compte 3.0~millions de logements vacants en 2025, selon l'\cite{INSEEParcLogements2025}.", '4.2.3.3')
ch('demo', 'Rénovations d’ampleur aidées par l’Anah', r'91~900', '',
   r"En 2024, 91~900 logements ont engagé une rénovation d'ampleur aidée par l'Agence nationale de l'habitat, pour 2.4~milliards d'euros de subventions et un taux moyen de prise en charge de 63~\%, selon le \cite{SDES2026Anah}.", '3.3.1.3')
ch('demo', 'Taux de circularité des métaux dans l’Union', r'24.7~\%', '',
   r"Le taux de circularité des métaux atteint 24.7~\%{} en moyenne dans l'Union en 2023, le plus élevé de toutes les catégories de matériaux, selon \cite{Eurostat2025MAT}.", '4.2.3.2')

# ====================================================================== rendu


# ------------------------------------------------------------------ ajouts du 22 décembre 2026 (relecture des corrigés d'annales)
ch('emploi', 'Chômeurs de longue durée', r'626~000', r'1\textsuperscript{er} trimestre 2026, sans emploi depuis un an ou plus ; +36~000 en un trimestre',
   r"Le chômage de longue durée, un an ou davantage, concerne 626~000 personnes au premier trimestre 2026, en hausse de 36~000 sur le trimestre, selon l'\cite{INSEE2026Chomage}.", '5.3.3.2')
ch('emploi', 'Contrats temporaires', r'9.5~\%', r'part des CDD et de l’intérim parmi les personnes en emploi, 2024',
   r"En 2024, 9.5~\%{} des personnes en emploi occupaient un contrat à durée déterminée ou une mission d'intérim, selon l'\cite{INSEE2025ECRT}.", '1.2.3.3')
ch('fp', 'Dépenses des administrations publiques', r'57.3~\%{} du PIB', r'2025, après +2.5~\%{} en valeur sur un an',
   r"Les dépenses des administrations publiques ont atteint 57.3~\%{} du PIB en 2025, pour un déficit de 151.6~milliards d'euros, selon l'\cite{INSEE2026ComptesAPU}.", '5.1.3.1')
ch('fp', 'Investissement des collectivités locales', r'70.7~Md€', r'2025, soit 54~\%{} de l’investissement public',
   r"L'investissement des administrations publiques locales atteint 70.7~milliards d'euros en 2025, soit 54~\%{} de l'investissement public et 2.4~\%{} du PIB, selon \cite{FIPECO2026Invest}.", '5.3.4.2')
ch('fp', 'Dotation globale de fonctionnement', r'27.2~Md€', r'2025, sur 38.2~milliards de concours de l’État aux collectivités',
   r"L'État a versé en 2025 38.2~milliards d'euros de concours aux collectivités locales, dont 27.2~milliards de dotation globale de fonctionnement, sur 244.4~milliards de ressources de fonctionnement, selon la \cite{DGCL2026BIS211}.", '5.3.1.3')
ch('fp', 'Commande publique', r'233.3~Md€', r'2024, soit environ 8~\%{} du PIB, dont 100.7~milliards pour le secteur public local',
   r"Les acheteurs publics ont conclu 223~383 marchés en 2024 pour 233.3~milliards d'euros, dont 100.7~milliards pour le secteur public local, selon l'\cite{OECP2026}.", '5.3.4.2')
ch('protection', 'Foyers bénéficiaires de la prime d’activité', r'4.73~millions', r'juin 2026 ; environ la moitié des foyers éligibles ne la percevait pas fin 2021',
   r"La prime d'activité est perçue par 4.73~millions de foyers en juin 2026, selon la \cite{DREES2026Suivi}, alors que la moitié des foyers éligibles ne la percevait pas à la fin de 2021, d'après \cite{Gayet2026NonRecours}.", '5.1.2.1')
ch('protection', 'Effet de la redistribution sur la pauvreté', r'−6.9~points', r'2024, de 22.3~\%{} à 15.4~\%{} de la population',
   r"Les prestations sociales ont réduit le taux de pauvreté monétaire de 22.3~\%{} à 15.4~\%{} en 2024, selon l'\cite{INSEE2026PouvoirAchat}.", '5.1.2.1')
ch('entreprises', 'Sommes rendues aux actionnaires par le CAC~40', r'107.5~Md€', r'2025, dont 34.8~milliards par des rachats d’actions',
   r"Les groupes du CAC~40 ont rendu 107.5~milliards d'euros à leurs actionnaires en 2025, en hausse de 9.5~\%, dont 34.8~milliards par des rachats d'actions, selon \cite{Vernimmen2026Retours}.", '2.1.1.1')
ch('entreprises', 'Poids des grandes entreprises', r'342 entreprises', r'2024 : 33~\%{} de la valeur ajoutée, 58.3~\%{} des exportations, 28~\%{} des salariés',
   r"En 2024, 342 grandes entreprises réalisaient 33~\%{} de la valeur ajoutée et 58.3~\%{} des exportations des entreprises marchandes, avec 28~\%{} des salariés, selon \cite{Oparowski2026}.", '3.4.3.2')
ch('entreprises', 'Dépense de recherche et développement', r'2.18~\%{} du PIB', r'2024, soit 64.1~milliards d’euros ; objectif de 3~\%',
   r"La dépense intérieure de recherche et développement atteint 64.1~milliards d'euros en 2024, soit 2.18~\%{} du PIB, contre un objectif de 3~\%, selon le \cite{SIES2026DIRD}.", '5.4.1.1')
ch('commerce', 'Part du dollar dans les transactions de change', r'89.2~\%', r'avril 2025, contre 88.4~\%{} en 2022 ; 9~600~milliards de dollars échangés chaque jour',
   r"Le dollar intervenait dans 89.2~\%{} des transactions de change en avril 2025, pour un volume quotidien de 9~600~milliards de dollars, selon la \cite{BRI2025Communique}.", '6.3.2.3')
ch('commerce', 'Position extérieure nette des États-Unis', r'−23~180~Md\$', r'fin du 3\textsuperscript{e} trimestre 2026',
   r"Les engagements des États-Unis envers le reste du monde dépassaient leurs avoirs de 23~180~milliards de dollars à la fin du troisième trimestre 2026, selon le \cite{BEA2026PEN}.", '6.3.1.1')
ch('commerce', 'Principes actifs des médicaments fabriqués hors de l’Union', r'60 à 80~\%', r'contre environ 20~\%{} il y a trente ans',
   r"De 60 à 80~\%{} des principes actifs sont fabriqués hors de l'Union européenne, surtout en Chine et en Inde, contre environ 20~\%{} il y a trente ans, selon le \cite{Senat2023Medicaments}.", '5.1.2.3')
ch('europe', 'Mesures européennes de défense commerciale', r'232 mesures', r'fin 2025 ; 32 enquêtes ouvertes dans l’année',
   r"À la fin de 2025, 232 mesures de défense commerciale étaient en vigueur dans l'Union, qui avait ouvert 32 enquêtes dans l'année, selon la \cite{CE2026RapportTDI}.", '6.2.1.2')
ch('europe', 'Prix du carbone sur le marché européen', r'74~€ la tonne', r'moyenne 2025, +13~\%{} sur un an',
   r"Le prix moyen du quota européen s'est établi à 74~euros la tonne en 2025, en hausse de 13~\%, selon l'\cite{ESMA2026}.", '3.3.1.3')
ch('europe', 'Prêts de l’instrument SURE', r'98.4~Md€', r'2020-2022, à 19 États membres',
   r"L'instrument SURE a prêté 98.4~milliards d'euros à 19 États membres pour financer l'activité partielle, et soutenu environ 31.5~millions de travailleurs en 2020, selon la \cite{CommissionEuropeenne2023SURE}.", '6.3.3.3')
ch('demo', 'Émissions de gaz à effet de serre de la France', r'359~Mt', r'2025, −2.1~\%{} sur un an après −3.0~\%{} en 2024, en équivalent CO$_2$ hors puits ; il faudrait environ −5~\%{} par an',
   r"Les émissions françaises ont reculé de 2.1~\%{} en 2025, à 359~millions de tonnes d'équivalent CO$_2$ hors puits de carbone, selon \cite{GrenierLarrieuBaude2026}, alors que l'objectif de 2030 demande une baisse d'environ 5~\%{} par an.", '5.4.1.2')
ch('demo', 'Passoires énergétiques', r'3.1~millions', r'au 1\textsuperscript{er} janvier 2026, soit 10.0~\%{} des résidences principales, contre 12.7~\%{} un an plus tôt (baisse due à 88~\%{} au nouveau mode de calcul)',
   r"La France compte 3.1~millions de passoires énergétiques au 1\textsuperscript{er} janvier 2026, soit 10.0~\%{} des résidences principales, contre 12.7~\%{} un an plus tôt, mais près de 88~\%{} de la baisse vient du nouveau mode de calcul, selon le \cite{SDES2026ParcDPE}.", '5.4.4.2')
ch('monde', 'Consommation électrique des centres de données', r'415 → 945~TWh', r'de 2024 à 2030',
   r"La consommation mondiale d'électricité des centres de données passerait d'environ 415~térawattheures en 2024 à 945 en 2030, selon l'\cite{OCDE2026IA}.", '5.4.1.1')
ch('monde', 'Stocks de poissons exploités durablement', r'62.3~\%', r'2021, contre 90~\%{} en 1974',
   r"La part des stocks marins exploités à un niveau durable est tombée de 90~\%{} en 1974 à 62.3~\%{} en 2021, selon la \cite{FAO2024SOFIA}.", '3.3.1.2')

ch('demo', 'Logements mis en chantier', r'316~600', r'douze mois à la fin d’octobre 2026, contre 433~900 en 2017 et 493~800 en 2006',
   r"En douze mois, 316~600 logements ont été mis en chantier à la fin d'octobre 2026, après un creux de 256~600 en mai 2025, mais contre 433~900 en 2017, selon l'\cite{INSEE2026Commences}.", '5.4.4.2')
ch('demo', 'Part des transports dans les émissions françaises', r'34~\%', r'2025, contre 23~\%{} en 1990 ; émissions en baisse de 2~\%{} seulement en trente-cinq ans',
   r"Les transports représentent 34~\%{} des émissions françaises de gaz à effet de serre en 2025, contre 23~\%{} en 1990, par notre calcul d'après le \cite{Citepa2026Secten}.", '5.4.1.2')
ch('prix', 'Écart de prix entre l’outre-mer et la métropole', r'8.9 à 15.8~\%', r'2022, ensemble des prix ; de 30.2 à 41.8~\%{} pour l’alimentation',
   r"En 2022, les prix dépassaient ceux de la France métropolitaine de 8.9~\%{} à La Réunion et de 15.8~\%{} en Guadeloupe, et l'écart atteignait 30.2 à 41.8~\%{} pour l'alimentation, selon \cite{DufourMonziols2023}.", '5.3.4.1')
ch('protection', 'Inégalité d’accès aux médecins généralistes', r'De 1 à 4.3', r'2024 : écart entre les 10~\%{} de la population les moins bien dotés et les 10~\%{} les mieux dotés ; moyenne de 3.3~consultations par an',
   r"Les 10~\%{} de la population les mieux dotés ont accès à 4.3~fois plus de consultations de généraliste que les 10~\%{} les moins bien dotés en 2024, selon la \cite{DREES2026APL}.", '5.4.2.4')
ch('europe', 'Solde net de la France avec le budget de l’Union', r'−9.5~Md€', r'2025, soit 0.31~\%{} du revenu national brut ; deuxième contributeur net',
   r"En 2025, la France a versé au budget de l'Union 9.5~milliards d'euros de plus qu'elle n'en a reçu, soit 0.31~\%{} de son revenu national brut, selon \cite{Mizzon2026PLF27}.", '5.3.1.3')


MAJ = '25 décembre 2026'
SEUIL_DISTINCTION = 100   # en deçà, aucun tri entre indispensables et autres chiffres
import re as _re
import unicodedata as _ud


def _slug(t):
    t = _ud.normalize('NFKD', _re.sub(r'\\[a-z]+\{[^}]*\}|[$\\~{}]', ' ', t)).encode('ascii', 'ignore').decode().lower()
    return _re.sub(r'[^a-z0-9]+', '-', t).strip('-')[:48]


def convertir(cv):
    """Convertit les champs LaTeX (citations, nombres, maths) avec le convertisseur du cours."""
    vus, out = set(), []
    for e in C:
        s = _slug(e['lib'])
        while s in vus:
            s += '-b'
        vus.add(s)
        d = dict(e, id=s, maj=e.get('maj', MAJ))
        for k in ('lib', 'ret', 'det', 'phr', 'cmp'):
            d[k + '_h'] = cv.inline(e[k]) if e[k] else ''
        out.append(d)
    return out


def _texte(h):
    return _re.sub(r'\s+', ' ', _re.sub(r'<[^>]+>', '', h)).strip()


def page(chiffres, pages, chapitres, cites, bib, bibliographie, esc):
    par_id = {p['id']: p for p in pages}
    noms_ch = {str(ch['num']): ch['titre'] for ch in chapitres}
    nb = {t: [c for c in chiffres if c['t'] == t] for t, _ in THEMES}
    # moins de 100 chiffres : tous sont à connaître, sans distinction (demande de l'auteur, 17 décembre 2026, 10 h 40)
    # aucune distinction entre chiffres, même au-delà de 100 : les filtres ont été retirés pour alléger la page
    # (demandes de l'auteur du 17 décembre 2026, 11 h 04 à 11 h 32) ; à rétablir sur demande
    distinguer = False
    h = ['<h1 class="titre">Chiffres clefs</h1>',
         '<div class="cc-barre" id="cc-barre">',
         '<div class="cc-ligne">'
         + ('<div class="cc-bascule" role="group" aria-label="Chiffres affichés">'
            f'<button type="button" data-vue="ess" aria-pressed="true">Indispensables · {sum(c["ess"] for c in chiffres)}</button>'
            f'<button type="button" data-vue="tout" aria-pressed="false">Tous les chiffres · {len(chiffres)}</button></div>' if distinguer else '') +
         '<label class="cc-rech"><span class="sr">Rechercher un chiffre</span><input type="search" id="cc-q" placeholder="Rechercher : chômage, dette, Gini…" autocomplete="off"></label></div>',
         '<div class="cc-ligne">'
         '<label class="cc-case" id="cc-conc-l" hidden><input type="checkbox" id="cc-conc"> <span id="cc-conc-t">Programme de mon concours</span></label>'
         '<label class="cc-case"><input type="checkbox" id="cc-rev"> Mode révision</label></div>',
         '<nav class="cc-themes" aria-label="Thèmes">' + ''.join(f'<a href="#t-{t}" data-theme="{t}">{esc(n)}</a>' for t, n in THEMES) + '</nav>',
         '</div><p class="cc-vide" id="cc-vide" hidden>Aucun chiffre ne correspond à ces critères.</p>']
    for t, nom in THEMES:
        cartes = []
        for c in nb[t]:
            p = par_id.get(c['page'])
            lien = (f'<a href="{{{{RACINE}}}}{p["url"]}">{p["id"]} {p["titre_h"]}</a>' if p else '')
            cle = ' '.join(_texte(c[k + '_h']) for k in ('lib', 'phr', 'cmp'))
            ess = c['ess'] or not distinguer
            cartes.append(
                f'<article class="cc-carte{" cc-ess" if ess and distinguer else ""}" id="c-{c["id"]}" data-t="{t}" data-ch="{c["page"].split(".")[0]}" data-p="{c["page"]}"'
                f' data-ess="{1 if ess else 0}" data-q="{esc(cle.lower())}">'
                f'<h3 class="cc-lib">{c["lib_h"]}</h3>'
                f'<div class="cc-cache"><div class="cc-val">{c["ret_h"]}</div>'
                f'<p class="cc-phr"><span class="cc-txt">{c["phr_h"]}</span></p>'
                + (f'<p class="cc-cmp">{c["cmp_h"]}</p>' if c['cmp_h'] else '') +
                f'<div class="cc-pied">{lien}</div></div>'
                f'<button type="button" class="cc-voir">Afficher le chiffre</button></article>')
        h.append(f'<section class="cc-theme" id="t-{t}" data-theme="{t}"><div class="cc-tete"><h2>{esc(nom)}</h2>'
                 f'<button type="button" class="cc-imp" data-theme="{t}">Imprimer la fiche</button></div>'
                 f'<div class="cc-grille">{"".join(cartes)}</div></section>')
    h.append(bibliographie(cites, bib, 'Sources des chiffres'))
    return ''.join(h)


def encadre_chapitre(chiffres, num):
    """Encadré « Chiffres à connaître » de la page d'ouverture d'un chapitre : les indispensables de ses pages."""
    sel = [c for c in chiffres if c['ess'] and c['page'].split('.')[0] == str(num)]
    if not sel:
        return ''
    items = ''.join(f'<li><a class="cc-e-val" href="{{{{RACINE}}}}chiffres-clefs.html#c-{c["id"]}">{c["ret_h"]}</a>'
                    f'<span class="cc-e-txt">{c["phr_h"].replace(chr(34) + "#ref-", chr(34) + "{{RACINE}}chiffres-clefs.html#ref-")}</span></li>' for c in sel)
    return (f'<aside class="cc-encadre" aria-labelledby="cc-e-t"><h2 id="cc-e-t">Chiffres à connaître</h2><ul>{items}</ul>'
            f'<p class="cc-e-plus"><a href="{{{{RACINE}}}}chiffres-clefs.html">Tous les chiffres clefs</a></p></aside>')

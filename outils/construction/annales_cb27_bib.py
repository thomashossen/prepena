# -*- coding: utf-8 -*-
"""Références des concours blancs INSP n° 14 à 17 (24 décembre 2026). Chacune a été vérifiée à la source."""


def _u(u):
    return '\\url{' + u + '}'


def _m(auteur, annee, titre, ou='', url=''):
    return {'type': 'misc', 'author': auteur, 'year': str(annee), 'title': titre, 'howpublished': ou, 'note': _u(url) if url else ''}


def _a(auteur, annee, titre, revue, vol, num, pages, doi):
    return {'type': 'article', 'author': auteur, 'year': str(annee), 'title': titre, 'journal': revue, 'volume': vol, 'number': num, 'pages': pages, 'doi': doi}


BIB = {
    # ---- n° 14 : natalité
    'Bauernschuster2016': _a('Bauernschuster, Stefan and Hener, Timo and Rainer, Helmut', 2016,
                             'Children of a (Policy) Revolution: The Introduction of Universal Child Care and Its Effect on Fertility',
                             'Journal of the European Economic Association', '14', '4', '975--1005', '10.1111/jeea.12158'),
    'BoinetDesaunettes2026': _m('Boinet, C. and Desaunettes, C.', 2026, 'Baisse de la natalité : adapter les politiques familiales sans normer les choix',
                                'La Note d’analyse, n° 160, Haut-Commissariat à la Stratégie et au Plan',
                                'https://www.strategie-plan.gouv.fr/publications/baisse-de-la-natalite-adapter-les-politiques-familiales-sans-normer-les-choix'),
    'CNAF2025Onape': _m('{Caisse nationale des allocations familiales}', 2025,
                        'Rapport de l’Onape : les derniers travaux et chiffres de référence sur l’accueil des jeunes enfants', '',
                        'https://caf.fr/professionnels/presse/publications/rapport-de-l-onape-les-derniers-travaux-et-chiffres-de-reference-sur-l-accueil-des-jeunes-enfants'),
    'ConseilUE2022Barcelone': _m('{Conseil de l’Union européenne}', 2022,
                                 'Recommandation du 8 décembre 2022 concernant l’éducation et l’accueil de la petite enfance : les objectifs de Barcelone pour 2030', 'Journal officiel de l’Union européenne, C 484',
                                 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32022H1220%2801%29'),
    'CourComptes2024JeuneEnfant': _m('{Cour des comptes}', 2024, 'La politique d’accueil du jeune enfant', 'Évaluation de politique publique',
                                     'https://www.vie-publique.fr/files/rapport/pdf/296579.pdf'),
    'Esteban2024': _m('Esteban, L.', 2024, 'L’articulation entre vies familiale et professionnelle repose toujours fortement sur les mères',
                      'Études et Résultats, n° 1298, Direction de la recherche, des études, de l’évaluation et des statistiques',
                      'https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats/larticulation-entre-vies-familiale-et'),
    'Eurostat2026Fertility': _m('{Eurostat}', 2026, 'Fertility statistics', 'Statistics Explained',
                                'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Fertility_statistics'),
    'INSEE2026Naissances': _m('{INSEE}', 2026, 'Les naissances en 2025 : poursuite de la baisse des naissances', 'Insee Focus, n° 383',
                              'https://www.insee.fr/fr/statistiques/9017867'),
    # ---- n° 15 : leasing social
    'Legifrance2026CEE': _m('{Légifrance}', 2026, 'Arrêté du 14 avril 2026 portant création d’un programme dans le cadre du dispositif des certificats d’économies d’énergie',
                            'Journal officiel du 16 avril 2026', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053901063'),
    'AN2026FondsSocialClimat': _m('{Assemblée nationale}', 2026, 'Fonds social pour le climat européen : avancement du plan français', 'Question écrite n° 17653',
                                  'https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE17653.pdf'),
    'BDT2026Leasing': _m('{Banque des Territoires}', 2026, 'Voitures électriques : objectif atteint de 50 000 véhicules subventionnés au titre du leasing social 2025', '',
                         'https://www.banquedesterritoires.fr/voitures-electriques-objectif-atteint-de-50000-vehicules-subventionnes-au-titre-du-leasing-social'),
    'ColletVolat2026': _m('Collet, R. and Volat, G.', 2026, 'En 2024, 67 % des aides de l’État à l’acquisition d’une voiture électrique ont bénéficié à des ménages modestes',
                          'Datalab Essentiel, Service des données et études statistiques', 'https://www.statistiques.developpement-durable.gouv.fr/media/9057/download?inline'),
    'CourComptes2026Automobile': _m('{Cour des comptes}', 2026, 'Le soutien de l’État à la filière automobile', 'Communication à la commission des finances du Sénat',
                                    'https://www.senat.fr/rap/r25-504/r25-504-annexe.pdf'),
    'Didou2026': _m('Didou, O.', 2026, '40 millions de voitures en circulation en France au 1er janvier 2026', 'Service des données et études statistiques',
                    'https://www.statistiques.developpement-durable.gouv.fr/40-millions-de-voitures-en-circulation-en-france-au-1er-janvier-2026'),
    'Garoscio2026': _m('Garoscio, P.', 2026, 'Leasing social : il y a encore beaucoup de voitures disponibles', 'Économie Matin',
                       'https://www.economiematin.fr/leasing-social-voiture-electrique-39000-commandes-opportunite'),
    'MascaroHermine2024': _m('Mascaro, M. and Hermine, J.-P.', 2024, 'Première édition du leasing social : leçons d’un succès mal anticipé', 'Iddri',
                             'https://www.iddri.org/fr/publications-et-evenements/billet-de-blog/premiere-edition-du-leasing-social-lecons-dun-succes-mal'),
    'Motamedi2025': _m('Motamedi, K. and Rouchaud, D. and Touati, E.', 2025, 'Prime à la conversion des véhicules : bilan socio-économique et environnemental pour 2023',
                       'Théma Essentiel, Commissariat général au développement durable',
                       'https://www.ecologie.gouv.fr/sites/default/files/publications/thema_essentiel_42_prime_%C3%A0_la_conversion_des_v%C3%A9hicules_bilan_socio_%C3%A9conomique_et_environnemental_pour_2023_oct2025.pdf'),
    'MuehleggerRapson2022': _a('Muehlegger, Erich and Rapson, David S.', 2022,
                               'Subsidizing low- and middle-income adoption of electric vehicles: Quasi-experimental evidence from California',
                               'Journal of Public Economics', '216', '', '104752', '10.1016/j.jpubeco.2022.104752'),
    'SDES2026ClesTransports': _m('{Service des données et études statistiques}', 2026, 'Chiffres clés des transports : émissions de gaz à effet de serre du transport', '',
                                 'https://www.statistiques.developpement-durable.gouv.fr/edition-numerique/chiffres-cles-transports/fr/18-emissions-de-gaz-a-effet'),
    'TEIddri2023': _m('{Transport \\& Environment} and {Iddri}', 2023, 'Leasing social : propositions pour un mécanisme social et industriel innovant et écologique', '',
                      'https://uploads.transportenvironment.org/production/files/FR-Briefing-leasing-social-2023_2024-04-29-184739_vczh.pdf'),
    # ---- n° 16 : exportations d'armement
    'CE2026DoubleUsage': _m('{Commission européenne}', 2026, 'Report highlights EU’s continued efforts to improve effective control of exports of sensitive items', '',
                            'https://policy.trade.ec.europa.eu/news/report-highlights-eus-continued-efforts-improve-effective-control-exports-sensitive-items-2026-06-25_en'),
    'CAE2026Defense': _m('{Conseil d’analyse économique}', 2026, 'Réarmer l’Europe : relever le défi de l’intégration économique et de l’innovation', 'Communiqué sur la Note n° 88',
                         'https://cae-eco.fr/static/pdf/Communique-presse-N88_260304_def.pdf'),
    'CourComptes2023Armement': _m('{Cour des comptes}', 2023, 'Le soutien aux exportations de matériel militaire', '',
                                  'https://www.ccomptes.fr/system/files/2023-01/20230127-soutien-exportations-armement.pdf'),
    'GarciaAlonsoLevine2007': {'type': 'incollection', 'author': 'García-Alonso, María D. C. and Levine, Paul', 'year': '2007', 'title': 'Arms Trade and Arms Races: A Strategic Analysis',
                               'editor': 'Hartley, Keith and Sandler, Todd', 'booktitle': 'Handbook of Defense Economics, vol. 2', 'pages': '941--971', 'publisher': 'Elsevier', 'doi': '10.1016/S1574-0013(06)02029-1'},
    'HummelsSchaur2013': _a('Hummels, David L. and Schaur, Georg', 2013, 'Time as a Trade Barrier', 'American Economic Review', '103', '7', '2935--2959', '10.1257/aer.103.7.2935'),
    'CodeDefenseL2335': _m('{Légifrance}', 2026, 'Code de la défense, articles L. 2335-2 et suivants', '', 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006071307'),
    'Armees2026Exportations': _m('{Ministère des Armées et des Anciens combattants}', 2026, 'Rapport au Parlement sur les exportations d’armement de la France', '',
                                 'https://www.vie-publique.fr/files/rapport/pdf/304339_0.pdf'),
    'Senat2026Licences': _m('{Sénat}', 2026, 'Délais de traitement des licences d’exportation', 'Question orale n° 774',
                            'https://www.senat.fr/questions/base/2025/qSEQ25100774S.html'),
    'ToutelEurope2026Armes': _m('{Toute l’Europe}', 2026, 'Défense : quels pays européens importent et exportent le plus d’armes ?', '',
                                'https://www.touteleurope.eu/l-ue-dans-le-monde/defense-quels-sont-les-pays-europeens-qui-exportent-le-plus-d-armes/'),
    'Wright1936': _a('Wright, Theodore P.', 1936, 'Factors Affecting the Cost of Airplanes', 'Journal of the Aeronautical Sciences', '3', '4', '122--128', '10.2514/8.155'),
    # ---- n° 17 : cannabis récréatif
    'AN2021Cannabis': _m('{Assemblée nationale}', 2021, 'Rapport d’information n° 4283 sur la réglementation et l’impact des différents usages du cannabis', '',
                         'https://www.assemblee-nationale.fr/dyn/docs/RINFANR5L15B4283.raw'),
    'Auriol2023': _a('Auriol, Emmanuelle and Mesnard, Alice and Perrault, Tiffanie', 2023, 'Weeding out the Dealers? The Economics of Cannabis Legalization',
                     'Journal of Economic Behavior & Organization', '216', '', '62--101', '10.1016/j.jebo.2023.09.027'),
    'BenLakhdarMassin2025': _m('Ben Lakhdar, Christian and Massin, Sophie', 2025, 'Taille des marchés des drogues illicites en France (2010-2023)',
                               'Observatoire français des drogues et des tendances addictives', 'https://en.ofdt.fr/sites/ofdt/files/2025-12/note-marches-stupefiants-2025_0.pdf'),
    'BEH2025Comportements': _m('{Bulletin épidémiologique hebdomadaire}', 2025, 'Épidémiologie des facteurs de risque cardiovasculaire : les facteurs de risque comportementaux',
                               'Santé publique France, hors-série n° 7', 'https://beh.santepubliquefrance.fr/beh/2025/HS/2025_HS_7.html'),
    'EURLex2004Drogue': _m('{EUR-Lex}', 2004, 'Décision-cadre 2004/757/JAI du Conseil du 25 octobre 2004 concernant le trafic de drogue', '', 'https://eur-lex.europa.eu/eli/dec_framw/2004/757/oj'),
    'GruberKoszegi2001': _a('Gruber, Jonathan and Köszegi, Botond', 2001, 'Is Addiction “Rational”? Theory and Evidence', 'Quarterly Journal of Economics', '116', '4', '1261--1303',
                            '10.1162/003355301753265570'),
    'Hadorn2025': _m('Hadorn, S. and Mavrot, C. and Novet, B.', 2025, 'Analyse des résultats des essais pilotes de cannabis dans les villes suisses. Deuxième partie, mi-2024 à mi-2025',
                     'Office fédéral de la santé publique', 'https://www.bag.admin.ch/dam/fr/sd-web/l6svZGPjJ1bp/Analyse_Pilotversuche_Cannabis_Executive%20Summary_2025_FR.pdf'),
    'Kopp2023': _m('Kopp, Pierre', 2023, 'Le coût social des drogues : estimation en France en 2019', 'Observatoire français des drogues et des tendances addictives',
                   'https://www.ofdt.fr/sites/ofdt/files/2023-08/field_media_document-3235-doc_num--explnum_id-34082-.pdf'),
    'CSPStupefiants': _m('{Légifrance}', 2026, 'Code de la santé publique, articles L. 3421-1 et L. 3423-1', '', 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072665'),
    'OFDT2025Espad': _m('{Observatoire français des drogues et des tendances addictives}', 2025, 'Les usages de drogues en Europe à 16 ans : résultats ESPAD 2024', '',
                        'https://www.ofdt.fr/publication/2025/les-usages-de-drogues-en-europe-16-ans-resultats-espad-2024-2608'),
    'ONISR2025Infractions': _m('{Observatoire national interministériel de la sécurité routière}', 2025, 'Bilan des infractions au code de la route en France 2023-2024', '',
                               'https://www.onisr.securite-routiere.gouv.fr/sites/default/files/2025-12/Bilan%20des%20infractions%20au%20code%20de%20la%20route%202024.pdf'),
    'SanteCanada2024Enquete': _m('{Santé Canada}', 2024, 'Enquête canadienne sur le cannabis de 2024 : sommaire', '',
                                 'https://www.canada.ca/fr/sante-canada/services/drogues-medicaments/cannabis/recherches-donnees/enquete-canadienne-cannabis-2024-sommaire.html'),
    'SanteCanada2024Comite': _m('{Santé Canada}', 2024, 'Examen législatif de la Loi sur le cannabis : rapport final du comité d’experts', '',
                                'https://www.canada.ca/fr/sante-canada/services/publications/drogues-medicaments/examen-legislatif-loi-cannabis-rapport-final-comite-experts.html'),
    'Tubingen2026KCanG': _m('{Université de Tübingen}', 2026, 'Neue Zwischenergebnisse zur Evaluation des Konsumcannabisgesetzes (KCanG)', '',
                            'https://uni-tuebingen.de/universitaet/aktuelles-und-publikationen/attempto-online/newsfullview-attempto/article/neue-zwischenergebnisse-zur-evaluation-des-konsumcannabisgesetzes-kcang'),
    'ViePublique2026Ripost': _m('{Vie publique}', 2026, 'Loi du 18 août 2026 visant à offrir des réponses immédiates aux phénomènes troublant l’ordre public, la sécurité et la tranquillité', '',
                                'https://www.vie-publique.fr/loi/302565-projet-de-loi-ripost-ordre-public-securite-et-tranquillite'),
}

"""Sources juridiques des phrases de droit ajoutées aux corrigés DGCCRF (renfort_droit.py).

Demande de l'auteur du 19/12/2026 : « Revérifie chaque article cité DGCCRF avec référence Legifrance à ajouter en
biblio ». Chaque article de code cité a été relu dans sa version en vigueur au 19 décembre 2026 (miroir git des codes
de Légifrance, git.tricoteuses.fr) ; ARTICLES donne, par corrigé, son identifiant LEGIARTI, d'où l'adresse
Légifrance de l'article. AUTRES associe aux autres textes cités (traités, règlements et directives de l'Union, lois,
décrets, ordonnances, textes constitutionnels, accords de l'OMC, lois américaines) une notice et un motif qui les
repère dans les phrases ajoutées. notices(cle, phrases) rend les notices à ajouter à la bibliographie du corrigé."""
import re

ARTICLES = {
 "dgccrf|pourquoi la france sest elle desindustrialisee": [
  [
   "Code du travail",
   "Article L. 1233-3",
   "LEGIARTI000036762081"
  ],
  [
   "Code du travail",
   "Article L. 1233-61",
   "LEGIARTI000036261733"
  ],
  [
   "Code du travail",
   "Article L. 3231-8",
   "LEGIARTI000006902839"
  ],
  [
   "Code général des impôts",
   "Article 244 quater B",
   "LEGIARTI000053544409"
  ]
 ],
 "dgccrf|les inegalites sont elles un obstacle a la croissance": [
  [
   "Code général des impôts",
   "Article 197",
   "LEGIARTI000053542636"
  ],
  [
   "Code général des impôts",
   "Article 200 A",
   "LEGIARTI000053546896"
  ],
  [
   "Code de l’action sociale et des familles",
   "Article L. 262-1",
   "LEGIARTI000031087769"
  ],
  [
   "Code de l’éducation",
   "Article L. 111-1",
   "LEGIARTI000043982767"
  ],
  [
   "Code général des impôts",
   "Article 223 sexies",
   "LEGIARTI000036427364"
  ]
 ],
 "dgccrf|le low cost est il un modele economique viable": [
  [
   "Code de la consommation",
   "Article L. 121-2",
   "LEGIARTI000044563114"
  ]
 ],
 "dgccrf|existe t il une taille optimale dentreprise": [
  [
   "Code de commerce",
   "Article L. 430-2",
   "LEGIARTI000055164217"
  ],
  [
   "Code du travail",
   "Article L. 2311-2",
   "LEGIARTI000035609353"
  ],
  [
   "Code de commerce",
   "Article L. 420-2",
   "LEGIARTI000038725501"
  ]
 ],
 "dgccrf|emmanuel macron met la valeur travail au centre de son action 7 points": [
  [
   "Code du travail",
   "Article L. 5422-1",
   "LEGIARTI000048590547"
  ],
  [
   "Code du travail",
   "Article L. 5411-6-1",
   "LEGIARTI000048590565"
  ]
 ],
 "dgccrf|va t on vers une de mondialisation": [
  [
   "Code monétaire et financier",
   "Article L. 151-3",
   "LEGIARTI000038589686"
  ]
 ],
 "dgccrf|limmigration profite t elle a leconomie": [
  [
   "Code de l’entrée et du séjour des étrangers et du droit d’asile",
   "Article L. 421-1",
   "LEGIARTI000042776797"
  ],
  [
   "Code du travail",
   "Article L. 1132-1",
   "LEGIARTI000045391841"
  ],
  [
   "Code de l’entrée et du séjour des étrangers et du droit d’asile",
   "Article L. 435-4",
   "LEGIARTI000049044146"
  ],
  [
   "Code du travail",
   "Article L. 5221-2",
   "LEGIARTI000006903732"
  ]
 ],
 "dgccrf|la regulation des geants du numerique entre necessite et craintes pour linnovation": [
  [
   "Code de commerce",
   "Article L. 420-2",
   "LEGIARTI000038725501"
  ]
 ],
 "dgccrf|leconomie sociale et solidaire peut elle etre une alternative au capitalisme": [
  [
   "Code de l’action sociale et des familles",
   "Article L. 312-1",
   "LEGIARTI000054137518"
  ],
  [
   "Code de l’action sociale et des familles",
   "Article L. 313-1",
   "LEGIARTI000049392047"
  ],
  [
   "Code du travail",
   "Article L. 3332-17-1",
   "LEGIARTI000049720096"
  ],
  [
   "Code de commerce",
   "Article L. 210-10",
   "LEGIARTI000038528238"
  ],
  [
   "Code monétaire et financier",
   "Article L. 511-1",
   "LEGIARTI000043706789"
  ],
  [
   "Code civil",
   "Article 1835",
   "LEGIARTI000038589926"
  ]
 ],
 "dgccrf|leconomie circulaire peut elle reellement concilier croissance et sobriete": [
  [
   "Code de l’environnement",
   "Article L. 110-1-1",
   "LEGIARTI000041598662"
  ],
  [
   "Code de l’environnement",
   "Article L. 541-1",
   "LEGIARTI000043974936"
  ],
  [
   "Code de l’environnement",
   "Article L. 541-9-2",
   "LEGIARTI000041555848"
  ],
  [
   "Code de l’environnement",
   "Article L. 541-10",
   "LEGIARTI000049464284"
  ],
  [
   "Code de la consommation",
   "Article L. 441-2",
   "LEGIARTI000044330817"
  ],
  [
   "Code de la consommation",
   "Article L. 217-3",
   "LEGIARTI000044142579"
  ]
 ],
 "dgccrf|prelevements obligatoires et redistribution": [
  [
   "Code général des impôts",
   "Article 197",
   "LEGIARTI000053542636"
  ],
  [
   "Code de l’action sociale et des familles",
   "Article L. 262-1",
   "LEGIARTI000031087769"
  ],
  [
   "Code de la sécurité sociale",
   "Article L. 136-1",
   "LEGIARTI000033712581"
  ],
  [
   "Code général des impôts",
   "Article 256",
   "LEGIARTI000044983615"
  ],
  [
   "Code général des impôts",
   "Article 278",
   "LEGIARTI000026950057"
  ],
  [
   "Code général des impôts",
   "Article 223 sexies",
   "LEGIARTI000036427364"
  ],
  [
   "Code général des impôts",
   "Article 219",
   "LEGIARTI000053542939"
  ],
  [
   "Code général des impôts",
   "Article 223 VJ",
   "LEGIARTI000048846056"
  ]
 ],
 "dgccrf|intelligence artificielle et marche du travail": [
  [
   "Code du travail",
   "Article L. 6321-1",
   "LEGIARTI000052437104"
  ],
  [
   "Code du travail",
   "Article L. 1233-3",
   "LEGIARTI000036762081"
  ],
  [
   "Code du travail",
   "Article L. 2242-20",
   "LEGIARTI000043975202"
  ],
  [
   "Code du travail",
   "Article L. 3322-2",
   "LEGIARTI000038613208"
  ],
  [
   "Code du travail",
   "Article L. 1222-4",
   "LEGIARTI000006900861"
  ],
  [
   "Code général des impôts",
   "Article 244 quater B",
   "LEGIARTI000053544409"
  ],
  [
   "Code du travail",
   "Article L. 1221-8",
   "LEGIARTI000006900847"
  ],
  [
   "Code du travail",
   "Article L. 6111-1",
   "LEGIARTI000046774796"
  ]
 ],
 "dgccrf-gea|forces et faiblesses de lorganisation taylorienne du travail": [
  [
   "Code du travail",
   "Article L. 4121-1",
   "LEGIARTI000035640828"
  ],
  [
   "Code du travail",
   "Article L. 3121-18",
   "LEGIARTI000033020428"
  ],
  [
   "Code du travail",
   "Article L. 3231-2",
   "LEGIARTI000006902832"
  ],
  [
   "Code du travail",
   "Article L. 3121-27",
   "LEGIARTI000033020376"
  ],
  [
   "Code du travail",
   "Article L. 4161-1",
   "LEGIARTI000035640694"
  ],
  [
   "Code du travail",
   "Article L. 4163-1",
   "LEGIARTI000035640669"
  ],
  [
   "Code du travail",
   "Article L. 4121-2",
   "LEGIARTI000033019913"
  ],
  [
   "Code du travail",
   "Article L. 2312-8",
   "LEGIARTI000043975196"
  ],
  [
   "Code du travail",
   "Article L. 1222-9",
   "LEGIARTI000047864720"
  ]
 ],
 "dgccrf-gea|le role de lautofinancement dans linvestissement des entreprises": [
  [
   "Code de commerce",
   "Article L. 232-10",
   "LEGIARTI000051322888"
  ],
  [
   "Code de commerce",
   "Article L. 232-11",
   "LEGIARTI000006229026"
  ],
  [
   "Code de commerce",
   "Article L. 232-12",
   "LEGIARTI000006229031"
  ],
  [
   "Code général des impôts",
   "Article 39",
   "LEGIARTI000053542680"
  ],
  [
   "Code de commerce",
   "Article L. 441-10",
   "LEGIARTI000038414392"
  ],
  [
   "Code général des impôts",
   "Article 244 quater B",
   "LEGIARTI000053544409"
  ],
  [
   "Code de commerce",
   "Article L. 225-38",
   "LEGIARTI000029329315"
  ],
  [
   "Code général des impôts",
   "Article 199 terdecies-0 A",
   "LEGIARTI000053543691"
  ]
 ],
 "dgccrf-gea|rse et performance financiere": [
  [
   "Code de commerce",
   "Article L. 232-6-3",
   "LEGIARTI000051559591"
  ],
  [
   "Code civil",
   "Article 1833",
   "LEGIARTI000038589931"
  ],
  [
   "Code civil",
   "Article 1835",
   "LEGIARTI000038589926"
  ],
  [
   "Code monétaire et financier",
   "Article L. 533-22-1",
   "LEGIARTI000048533586"
  ],
  [
   "Code de commerce",
   "Article L. 225-102-1",
   "LEGIARTI000048535098"
  ],
  [
   "Code de la consommation",
   "Article L. 121-2",
   "LEGIARTI000044563114"
  ],
  [
   "Code de commerce",
   "Article L. 210-10",
   "LEGIARTI000038528238"
  ]
 ],
 "dgccrf-gea|le teletravail remet il en question les fondamentaux du management pour les entreprises": [
  [
   "Code du travail",
   "Article L. 1222-9",
   "LEGIARTI000047864720"
  ],
  [
   "Code du travail",
   "Article L. 1222-4",
   "LEGIARTI000006900861"
  ],
  [
   "Code du travail",
   "Article L. 6223-5",
   "LEGIARTI000033024684"
  ],
  [
   "Code du travail",
   "Article L. 1222-11",
   "LEGIARTI000035643952"
  ],
  [
   "Code du travail",
   "Article L. 2242-17",
   "LEGIARTI000043893940"
  ]
 ],
 "dgccrf-gea|la gestion des stocks et des approvisionnements face au retour de linflation depuis la crise du covid 19": [
  [
   "Code de commerce",
   "Article L. 123-12",
   "LEGIARTI000006219304"
  ],
  [
   "Code de commerce",
   "Article L. 441-10",
   "LEGIARTI000038414392"
  ],
  [
   "Code de commerce",
   "Article L. 123-18",
   "LEGIARTI000006219310"
  ],
  [
   "Code de commerce",
   "Article L. 442-1",
   "LEGIARTI000054716237"
  ],
  [
   "Code de commerce",
   "Article L. 441-8",
   "LEGIARTI000047381807"
  ]
 ],
 "dgccrf-gea|la politique de prix strategies fixation des prix de ventes et des marges en 2025": [
  [
   "Code de commerce",
   "Article L. 410-2",
   "LEGIARTI000019798129"
  ],
  [
   "Code de la consommation",
   "Article L. 112-1",
   "LEGIARTI000032227331"
  ],
  [
   "Code de commerce",
   "Article L. 420-5",
   "LEGIARTI000055164221"
  ],
  [
   "Code de la consommation",
   "Article L. 112-1-1",
   "LEGIARTI000044549592"
  ],
  [
   "Code de commerce",
   "Article L. 420-1",
   "LEGIARTI000006231970"
  ],
  [
   "Code de commerce",
   "Article L. 442-5",
   "LEGIARTI000051467834"
  ],
  [
   "Code de commerce",
   "Article L. 441-1",
   "LEGIARTI000038414469"
  ]
 ],
 "dgccrf-gea|analyse de documents en vous appuyant sur les documents fournis et vos connaissances vous analyserez les enjeux et les limites de la regulation des pratiques commerciales des plateformes numeriques par la dgccrf dans un contexte de transformation numerique de leconomie": [
  [
   "Code de la consommation",
   "Article L. 121-2",
   "LEGIARTI000044563114"
  ],
  [
   "Code de la consommation",
   "Article L. 111-7",
   "LEGIARTI000049571125"
  ],
  [
   "Code de la consommation",
   "Article L. 521-3-1",
   "LEGIARTI000049571083"
  ]
 ],
 "dgccrf-gea|analyse de textes en vous appuyant sur les documents fournis et vos connaissances vous analyserez comment le renforcement des pouvoirs de la dgccrf et lintensification de laction de lautorite de la concurrence traduisent une adaptation de la regulation economique aux defis poses par la numerisation de leconomie tout en interrogeant les limites et les risques de ces evolutions pour lequilibre entre protection des consommateurs et liberte dentreprendre": [
  [
   "Code de la consommation",
   "Article L. 511-3",
   "LEGIARTI000032225197"
  ],
  [
   "Code de commerce",
   "Article L. 464-2",
   "LEGIARTI000043539806"
  ],
  [
   "Code de commerce",
   "Article L. 462-5",
   "LEGIARTI000055164208"
  ]
 ],
 "dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise lvmh": [
  [
   "Code de commerce",
   "Article L. 233-3",
   "LEGIARTI000031564650"
  ],
  [
   "Code de la propriété intellectuelle",
   "Article L. 711-1",
   "LEGIARTI000039381546"
  ],
  [
   "Code de la propriété intellectuelle",
   "Article L. 716-4",
   "LEGIARTI000039381676"
  ],
  [
   "Code de commerce",
   "Article L. 420-1",
   "LEGIARTI000006231970"
  ]
 ],
 "dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise monoprix": [
  [
   "Code de commerce",
   "Article L. 628-1",
   "LEGIARTI000044052816"
  ],
  [
   "Code de commerce",
   "Article L. 752-1",
   "LEGIARTI000037671151"
  ],
  [
   "Code de commerce",
   "Article L. 441-3",
   "LEGIARTI000047381742"
  ],
  [
   "Code de commerce",
   "Article L. 442-5",
   "LEGIARTI000051467834"
  ]
 ],
 "dgccrf-gea|analyse de documents a partir de lextrait de laudition au senat de sebastien arbola directeur general adjoint dengie du mercredi 5 avril 2023 et de vos propres connaissances vous presenterez les enjeux du secteur de lenergie pour lentreprise engie en france et en europe": [
  [
   "Code de l’énergie",
   "Article L. 100-4",
   "LEGIARTI000047717642"
  ],
  [
   "Code de l’énergie",
   "Article L. 100-1",
   "LEGIARTI000043215036"
  ]
 ],
 "dgccrf-gea|analyse de documents a partir des documents ci dessous proposez une analyse des forces des faiblesses des opportunites et des menaces que doit prendre en compte natixis": [
  [
   "Code monétaire et financier",
   "Article L. 512-106",
   "LEGIARTI000027643529"
  ],
  [
   "Code monétaire et financier",
   "Article L. 511-1",
   "LEGIARTI000043706789"
  ]
 ],
 "dgccrf-gea|en vous appuyant sur les articles ci apres documents 1 a 3 vous presenterez les differentes formes de croissance externe": [
  [
   "Code de commerce",
   "Article L. 430-1",
   "LEGIARTI000006232013"
  ],
  [
   "Code de commerce",
   "Article L. 236-1",
   "LEGIARTI000047590816"
  ],
  [
   "Code de commerce",
   "Article L. 233-1",
   "LEGIARTI000030927196"
  ],
  [
   "Code de commerce",
   "Article L. 430-6",
   "LEGIARTI000019295172"
  ]
 ]
}

LEGI = 'https://www.legifrance.gouv.fr/codes/article_lc/'
EUR = 'https://eur-lex.europa.eu/eli/'
CONST = 'https://www.legifrance.gouv.fr/Droit-francais/Constitution'
OMC = 'https://www.wto.org/french/docs_f/legal_f/legal_f.htm'
USC = 'https://www.law.cornell.edu/uscode/text/{}/{}'
JO = 'Journal officiel de la République française'
JOUE = 'Journal officiel de l’Union européenne'


def _ue(nature, annee, num, eli='reg'):
    return f'{nature} {annee}/{num}. ({annee}). {JOUE}. {EUR}{eli}/{annee}/{num}/oj'


def _loi(texte, annee, eli):
    return f'{texte}. ({annee}). {JO}. https://www.legifrance.gouv.fr/eli/{eli}/jo/texte'


AUTRES = [
    (r'traité sur le fonctionnement|même traité|l’article \d+ du traité\b',
     f'Traité sur le fonctionnement de l’Union européenne, version consolidée. (2016). {JOUE}, C 202. https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:12016E/TXT'),
    (r'traité sur l’Union européenne',
     f'Traité sur l’Union européenne, version consolidée. (2016). {JOUE}, C 202. https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:12016M/TXT'),
    (r'952/2013', _ue('Règlement (UE) n°', 2013, 952)),
    (r'2021/691', _ue('Règlement (UE)', 2021, 691)),
    (r'2016/1037', _ue('Règlement (UE)', 2016, 1037)),
    (r'2022/2560', _ue('Règlement (UE)', 2022, 2560)),
    (r'2024/1252', _ue('Règlement (UE)', 2024, 1252)),
    (r'2023/2675', _ue('Règlement (UE)', 2023, 2675)),
    (r'2408/92', f'Règlement (CEE) n° 2408/92. (1992). Journal officiel des Communautés européennes. {EUR}reg/1992/2408/oj'),
    (r'1008/2008', f'Règlement (CE) n° 1008/2008. (2008). {JOUE}. {EUR}reg/2008/1008/oj'),
    (r'261/2004', f'Règlement (CE) n° 261/2004. (2004). {JOUE}. {EUR}reg/2004/261/oj'),
    (r'2022/1925', _ue('Règlement (UE)', 2022, 1925)),
    (r'2022/2065', _ue('Règlement (UE)', 2022, 2065)),
    (r'2024/1689', _ue('Règlement (UE)', 2024, 1689)),
    (r'2019/452', _ue('Règlement (UE)', 2019, 452)),
    (r'2016/679|règlement général sur la protection des données', _ue('Règlement (UE)', 2016, 679)),
    (r'2020/852', _ue('Règlement (UE)', 2020, 852)),
    (r'2022/2464', _ue('Directive (UE)', 2022, 2464, 'dir')),
    (r'2019/2088', _ue('Règlement (UE)', 2019, 2088)),
    (r'2017/2394', _ue('Règlement (UE)', 2017, 2394)),
    (r'2022/720', _ue('Règlement (UE)', 2022, 720)),
    (r'2023/1781', _ue('Règlement (UE)', 2023, 1781)),
    (r'2024/1781', _ue('Règlement (UE)', 2024, 1781)),
    (r'2003/87/CE', f'Directive 2003/87/CE. (2003). {JOUE}. {EUR}dir/2003/87/oj'),
    (r'2023/2413', _ue('Directive (UE)', 2023, 2413, 'dir')),
    (r'575/2013', _ue('Règlement (UE) n°', 2013, 575)),
    (r'139/2004', f'Règlement (CE) n° 139/2004. (2004). {JOUE}. {EUR}reg/2004/139/oj'),
    (r'2024/2754', _ue('Règlement d’exécution (UE)', 2024, 2754, 'reg_impl')),
    (r'\bGATT\b', f'Organisation mondiale du commerce. (1947). Accord général sur les tarifs douaniers et le commerce (GATT de 1947). {OMC}'),
    (r'mémorandum d’accord sur le règlement des différends',
     f'Organisation mondiale du commerce. (1994). Mémorandum d’accord sur les règles et procédures régissant le règlement des différends. {OMC}'),
    (r'International Emergency Economic Powers Act',
     'International Emergency Economic Powers Act, 50 U.S.C. § 1701 et suivants. (1977). ' + USC.format(50, 1701)),
    (r'section 122 du Trade Act', 'Section 122 du Trade Act of 1974, 19 U.S.C. § 2132. (1974). ' + USC.format(19, 2132)),
    (r'section 301 du Trade Act', 'Section 301 du Trade Act of 1974, 19 U.S.C. § 2411. (1974). ' + USC.format(19, 2411)),
    (r'section 307 du Trade Act', 'Section 307 du Trade Act of 1974, 19 U.S.C. § 2417. (1974). ' + USC.format(19, 2417)),
    (r'section 232 du Trade Expansion Act', 'Section 232 du Trade Expansion Act of 1962, 19 U.S.C. § 1862. (1962). ' + USC.format(19, 1862)),
    (r'Export Control Reform Act', 'Export Control Reform Act of 2018, 50 U.S.C. § 4801 et suivants. (2018). ' + USC.format(50, 4801)),
    (r'Déclaration (des droits de l’homme et du citoyen )?de 1789', 'Déclaration des droits de l’homme et du citoyen. (1789). Conseil constitutionnel. https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789'),
    (r'préambule (de la Constitution )?de 1946', 'Préambule de la Constitution du 27 octobre 1946. (1946). Conseil constitutionnel. https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/preambule-de-la-constitution-du-27-octobre-1946'),
    (r'article 34 de la Constitution', 'Constitution du 4 octobre 1958. (1958). Conseil constitutionnel. https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur'),
    (r'75-1334', f'Loi n° 75-1334 du 31 décembre 1975 relative à la sous-traitance. (1975). {JO}.'),
    (r'2023-973', _loi('Loi n° 2023-973 du 23 octobre 2023 relative à l’industrie verte', 2023, 'loi/2023/10/23/2023-973')),
    (r'2008-776', _loi('Loi n° 2008-776 du 4 août 2008 de modernisation de l’économie', 2008, 'loi/2008/8/4/2008-776')),
    (r'2008-1354', _loi('Décret n° 2008-1354 du 18 décembre 2008', 2008, 'decret/2008/12/18/2008-1354')),
    (r'2023-33\b', _loi('Décret n° 2023-33 du 26 janvier 2023 relatif au régime d’assurance chômage', 2023, 'decret/2023/1/26/2023-33')),
    (r'2023-1196', _loi('Loi n° 2023-1196 du 18 décembre 2023 pour le plein emploi', 2023, 'loi/2023/12/18/2023-1196')),
    (r'47-1775', f'Loi n° 47-1775 du 10 septembre 1947 portant statut de la coopération. (1947). {JO}. https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000684004'),
    (r'2014-856', _loi('Loi n° 2014-856 du 31 juillet 2014 relative à l’économie sociale et solidaire', 2014, 'loi/2014/7/31/2014-856')),
    (r'86-912', f'Loi n° 86-912 du 6 août 1986 relative aux modalités des privatisations. (1986). {JO}.'),
    (r'2014-948', _loi('Ordonnance n° 2014-948 du 20 août 2014', 2014, 'ordonnance/2014/8/20/2014-948')),
    (r'2020-105', _loi('Loi n° 2020-105 du 10 février 2020 relative à la lutte contre le gaspillage et à l’économie circulaire', 2020, 'loi/2020/2/10/2020-105')),
    (r'2013-907', _loi('Loi n° 2013-907 du 11 octobre 2013 relative à la transparence de la vie publique', 2013, 'loi/2013/10/11/2013-907')),
    (r'2023-1142', _loi('Ordonnance n° 2023-1142 du 6 décembre 2023', 2023, 'ordonnance/2023/12/6/2023-1142')),
    (r'2021-1104', _loi('Loi n° 2021-1104 du 22 août 2021 portant lutte contre le dérèglement climatique et renforcement de la résilience face à ses effets', 2021, 'loi/2021/8/22/2021-1104')),
    (r'loi PACTE', _loi('Loi n° 2019-486 du 22 mai 2019 relative à la croissance et la transformation des entreprises', 2019, 'loi/2019/5/22/2019-486')),
    (r'loi du 26 janvier 2024', _loi('Loi n° 2024-42 du 26 janvier 2024 pour contrôler l’immigration, améliorer l’intégration', 2024, 'loi/2024/1/26/2024-42')),
    (r'code des impositions sur les biens et services',
     'Direction générale des Finances publiques. (2026). TVA – Recodification au sein du code des impositions sur les biens et services (BOI-RES-TVA-000253-20261007). Bulletin officiel des finances publiques-impôts. https://bofip.impots.gouv.fr/bofip/14901-PGP.html/identifiant=BOI-RES-TVA-000253-20261007'),
]


_RE_FR = re.compile(r'^(?P<t>.+?)\.\s*\((?P<a>\d{4})\)\.\s*(?:Journal officiel de la République française|Légifrance)\.?\s*(?P<r>.*)$')
_RE_UE = re.compile(r'^(?P<t>.+?)\.\s*\((?P<a>\d{4})\)\.\s*(?P<j>Journal officiel de l’Union européenne|Journal officiel des Communautés européennes)(?P<n>, [^.]+)?\.\s*(?P<r>.*)$')


# Titres complets des textes de l'Union (demande de l'auteur, 21 décembre 2026, 13 h 48 et 13 h 54), relevés sur EUR-Lex
# ou repris des notices du cours.
TITRES_UE = {
    '952/2013': 'Règlement (UE) n° 952/2013 du Parlement européen et du Conseil du 9 octobre 2013 établissant le code des douanes de l’Union',
    '2021/691': 'Règlement (UE) 2021/691 du Parlement européen et du Conseil du 28 avril 2021 relatif au Fonds européen d’ajustement à la mondialisation en faveur des travailleurs licenciés (FEM) et abrogeant le règlement (UE) n° 1309/2013',
    '2016/1037': 'Règlement (UE) 2016/1037 du Parlement européen et du Conseil du 8 juin 2016 relatif à la défense contre les importations qui font l’objet de subventions de la part de pays non membres de l’Union européenne',
    '2022/2560': 'Règlement (UE) 2022/2560 du Parlement européen et du Conseil du 14 décembre 2022 relatif aux subventions étrangères faussant le marché intérieur',
    '2024/1252': 'Règlement (UE) 2024/1252 du Parlement européen et du Conseil du 11 avril 2024 établissant un cadre visant à garantir un approvisionnement sûr et durable en matières premières critiques',
    '2023/2675': 'Règlement (UE) 2023/2675 du Parlement européen et du Conseil du 22 novembre 2023 relatif à la protection de l’Union et de ses États membres contre la coercition économique exercée par des pays tiers',
    '2408/92': 'Règlement (CEE) n° 2408/92 du Conseil du 23 juillet 1992 concernant l’accès des transporteurs aériens communautaires aux liaisons aériennes intracommunautaires',
    '1008/2008': 'Règlement (CE) n° 1008/2008 du Parlement européen et du Conseil du 24 septembre 2008 établissant des règles communes pour l’exploitation de services aériens dans la Communauté',
    '261/2004': 'Règlement (CE) n° 261/2004 du Parlement européen et du Conseil du 11 février 2004 établissant des règles communes en matière d’indemnisation et d’assistance des passagers en cas de refus d’embarquement et d’annulation ou de retard important d’un vol',
    '2022/1925': 'Règlement (UE) 2022/1925 du Parlement européen et du Conseil du 14 septembre 2022 relatif aux marchés contestables et équitables dans le secteur numérique (règlement sur les marchés numériques)',
    '2022/2065': 'Règlement (UE) 2022/2065 du Parlement européen et du Conseil du 19 octobre 2022 relatif à un marché unique des services numériques (règlement sur les services numériques)',
    '2024/1689': 'Règlement (UE) 2024/1689 du Parlement européen et du Conseil du 13 juin 2024 établissant des règles harmonisées concernant l’intelligence artificielle (règlement sur l’intelligence artificielle)',
    '2019/452': 'Règlement (UE) 2019/452 du Parlement européen et du Conseil du 19 mars 2019 établissant un cadre pour le filtrage des investissements directs étrangers dans l’Union',
    '2016/679': 'Règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l’égard du traitement des données à caractère personnel et à la libre circulation de ces données (règlement général sur la protection des données)',
    '2020/852': 'Règlement (UE) 2020/852 du Parlement européen et du Conseil du 18 juin 2020 sur l’établissement d’un cadre visant à favoriser les investissements durables et modifiant le règlement (UE) 2019/2088',
    '2022/2464': 'Directive (UE) 2022/2464 du Parlement européen et du Conseil du 14 décembre 2022 modifiant le règlement (UE) n° 537/2014 et les directives 2004/109/CE, 2006/43/CE et 2013/34/UE en ce qui concerne la publication d’informations en matière de durabilité par les entreprises',
    '2019/2088': 'Règlement (UE) 2019/2088 du Parlement européen et du Conseil du 27 novembre 2019 sur la publication d’informations en matière de durabilité dans le secteur des services financiers',
    '2017/2394': 'Règlement (UE) 2017/2394 du Parlement européen et du Conseil du 12 décembre 2017 sur la coopération entre les autorités nationales chargées de veiller à l’application de la législation en matière de protection des consommateurs',
    '2022/720': 'Règlement (UE) 2022/720 de la Commission du 10 mai 2022 concernant l’application de l’article 101, paragraphe 3, du traité sur le fonctionnement de l’Union européenne à des catégories d’accords verticaux et de pratiques concertées',
    '2023/1781': 'Règlement (UE) 2023/1781 du Parlement européen et du Conseil du 13 septembre 2023 établissant un cadre de mesures pour renforcer l’écosystème européen des semi-conducteurs (règlement sur les semi-conducteurs)',
    '2024/1781': 'Règlement (UE) 2024/1781 du Parlement européen et du Conseil du 13 juin 2024 établissant un cadre pour la fixation des exigences en matière d’écoconception applicables aux produits durables',
    '2003/87/CE': 'Directive 2003/87/CE du Parlement européen et du Conseil du 13 octobre 2003 établissant un système d’échange de quotas d’émission de gaz à effet de serre dans la Communauté',
    '2023/2413': 'Directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2023 modifiant la directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de l’énergie produite à partir de sources renouvelables',
    '575/2013': 'Règlement (UE) n° 575/2013 du Parlement européen et du Conseil du 26 juin 2013 concernant les exigences prudentielles applicables aux établissements de crédit et aux entreprises d’investissement',
    '139/2004': 'Règlement (CE) n° 139/2004 du Conseil du 20 janvier 2004 relatif au contrôle des concentrations entre entreprises',
    '2024/2754': 'Règlement d’exécution (UE) 2024/2754 de la Commission du 29 octobre 2024 instituant un droit compensateur définitif sur les importations de véhicules électriques à batterie neufs conçus pour le transport de personnes originaires de la République populaire de Chine',
}
TITRES_UE['2013/952'] = TITRES_UE['952/2013']   # _ue() écrivait « n° 2013/952 » : numéro inversé
TITRES_UE['2013/575'] = TITRES_UE['575/2013']


def _reformer(notice):
    """Auteur institutionnel en tête de notice (demande de l'auteur, 21 décembre 2026, 13 h 42 à 13 h 54) : « Légifrance »
    pour les textes français, « Union européenne » pour ceux de l'Union, le titre complet du texte venant ensuite."""
    m = _RE_FR.match(notice)
    if m:
        return f"Légifrance. ({m['a']}). {m['t']}." + (f" {m['r']}" if m['r'] else '')
    m = _RE_UE.match(notice)
    if m:
        t = m['t']
        num = re.search(r'(\d{2,4}/\d+(?:/CE)?)', t)
        if num and num.group(1) in TITRES_UE:
            t = TITRES_UE[num.group(1)]
        return f"Union européenne. ({m['a']}). {t}. {m['j']}{m['n'] or ''}." + (f" {m['r']}" if m['r'] else '')
    return notice


def _notice_article(code, art, lid):
    # trait d'union insécable dans le numéro : la typographie des notices change sinon « 121-2 » en intervalle « 121–2 »
    # année de dernière révision de l'article (annees_articles.py, décision du 21 décembre 2026)
    import annees_articles
    an = annees_articles.ANNEES.get(lid)
    if an is None:
        print(f'ATTENTION article sans année de révision : {code}, {art} ({lid})')
        an = 2027
    return f"Légifrance. ({an}). {art.replace('-', '\u2011')} du {code[0].lower() + code[1:]}. {LEGI}{lid}"


def _cle_lettre(n):
    """Clef commune avec biblio_generale.aat : auteur, année et début du titre réduits à leurs lettres et chiffres."""
    import unicodedata
    m = re.match(r'^(Légifrance|Union européenne)\. \((\d{4})\)\. (.*?)(?:\s+https?://\S+)?$', n)
    if not m:
        return None
    red = lambda t: re.sub(r'[^a-z0-9]+', '', unicodedata.normalize('NFKD', t.lower()).encode('ascii', 'ignore').decode())
    return f"{red(m.group(1))}|{m.group(2)}|{red(m.group(3))[:80]}"


def _avec_lettre(n):
    """Lettre a, b… attribuée par la bibliographie générale (lettres_annales.json), qui classe ensemble les notices du
    cours et des corrigés de même auteur et de même année ; sans lettre tant que le fichier n'existe pas."""
    import json, os
    try:
        lettres = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lettres_annales.json'), encoding='utf-8'))
    except (OSError, ValueError):
        return n
    l = lettres.get(_cle_lettre(n) or '')
    return re.sub(r'^(Légifrance|Union européenne)\. \((\d{4})\)', lambda m: f"{m.group(1)}. ({m.group(2)}{l})", n) if l else n


def notices(cle, phrases):
    """Notices des textes cités par les phrases ajoutées à un corrigé : articles de codes (Légifrance), puis autres textes."""
    out = [_avec_lettre(_notice_article(code, art, lid)) for code, art, lid in ARTICLES.get(cle, [])]
    texte = ' '.join(phrases)
    for motif, notice in AUTRES:
        n = _avec_lettre(_reformer(notice))
        if re.search(motif, texte) and n not in out:
            out.append(n)
    return out


def _plat(h):
    t = re.sub(r'<[^>]+>', '', h).replace('\u00a0', ' ').replace('\u202f', ' ')
    return re.sub(r'\s+', ' ', t).strip()


_PREFIXE = re.compile(r'^(Légifrance|Union européenne)\.?\s*\(\d{4}[a-z]{0,2}\)\.\s*')


def _ancre(notice_texte):
    """Motif qui repère, dans le texte du corrigé, le passage renvoyant à cette notice (None si la notice n'est pas juridique)."""
    t0 = _PREFIXE.sub('', notice_texte)
    m = re.match(r'Article ((?:[LRD]\. )?\S+(?: (?:bis|ter|quater|sexies|terdecies[-‑]0|[A-Z]{1,2}))*) du code ', t0)
    if m:
        num = re.escape(m.group(1).replace('\u2011', '-').replace('–', '-')).replace(r'\ ', r'\s').replace(r'\-', '[-‑–]')
        return r'\barticles?\s' + num + r'(?![\w-])'
    norme = lambda t: re.sub(r'\.?\s*\(', ' (', t)[:40]
    for motif, notice in AUTRES:
        if norme(_PREFIXE.sub('', _plat(_reformer(notice)))) == norme(t0):
            return motif
    return None


# Intitulés abrégés qui suivent le nom d'un texte dans les corrigés (« article 127 du traité sur le fonctionnement de
# l'Union européenne », « règlement (UE) 2022/1925 sur les marchés numériques ») : la mention « accessible sur… »
# se place après eux pour ne pas couper le nom du texte.
SUFFIXES = sorted([
    'sur le fonctionnement de l’Union européenne', 'sur l’Union européenne',
    'relatif à la protection contre la coercition économique',
    'relative à la lutte contre le gaspillage et à l’économie circulaire',
    'sur l’écoconception des produits durables', 'portant statut de la coopération',
    'relative à l’industrie verte', 'sur la coopération entre autorités de protection des consommateurs',
    'de la Commission', 'sur les marchés numériques', 'sur les services numériques', 'sur l’intelligence artificielle',
    'sur la publication d’informations en matière de durabilité dans le secteur financier',
    'relatif à la défense contre les importations qui font l’objet de subventions',
    'sur les matières premières critiques', 'sur les semi-conducteurs',
    'portant lutte contre le dérèglement climatique et renforcement de la résilience face à ses effets',
    'portant lutte contre le dérèglement climatique', 'sur les énergies renouvelables',
], key=len, reverse=True)


def lier(corps, bib, n):
    """Rattache, dans le corrigé, le premier renvoi à chaque texte juridique de la bibliographie à sa notice. Pour les
    textes français et ceux de l'Union (21 décembre 2026, 13 h 42 à 13 h 54), le nom du texte reste dans la phrase et
    il est suivi de « accessible sur Légifrance (année) » ou de « accessible sur le Journal officiel de l'Union
    européenne (année) », seule la clef étant cliquable ; pour les autres textes, le renvoi lui-même devient cliquable.
    Une référence non citée est retirée de la bibliographie du corrigé."""
    morceaux = re.split(r'(<a\b[^>]*>.*?</a>|<[^>]+>)', corps, flags=re.S)
    insertions = {}
    for i, h in enumerate(bib, 1):
        t = _plat(h)
        motif = _ancre(t)
        if not motif or f'href="#bib-{n}-{i}"' in corps:
            continue
        mlab = re.match(r'^(Légifrance|Union européenne)\.?\s*\((\d{4}[a-z]{0,2})\)', t)
        ma = re.match(r'^(?:Légifrance|Union européenne)\.?\s*\(\d{4}[a-z]{0,2}\)\.\s*Article .*? du (code [^.]*)\.', t)
        for j, m in enumerate(morceaux):
            if m.startswith('<'):
                continue
            r = re.search(motif, m, flags=re.I)
            if not r and ma and motif.startswith(r'\barticles?\s'):
                # article cité dans une énumération (« articles L. 4121-1 et L. 4121-2 du code du travail »)
                r = re.search(r'(?:(?<=\set\s)|(?<=,\s))' + motif[len(r'\barticles?\s'):], m)
            if not r:
                continue
            if not mlab:
                deb = r.start()
                avant = re.search(r'(?:règlement|directive)(?: d’exécution)?(?: \((?:UE|CE|CEE)\))?(?: n°)?\s*$', m[:deb], flags=re.I)
                if avant and re.match(r'[\d/]+(?:/CE)?$', r.group(0)):
                    deb = avant.start()
                morceaux[j] = m[:deb] + f'<a class="cite" href="#bib-{n}-{i}">{m[deb:r.end()]}</a>' + m[r.end():]
                break
            fin = r.end()
            reste = m[fin:]
            if ma:
                mm = re.match(r'(?:(?:\s*,\s*|\s+et\s+)(?:[LRD]\.\s?)?\d[\d‑–-]*(?:\s(?:bis|ter|quater|sexies|[A-Z]{1,2}))*)*\s+du\s+'
                              + re.escape(ma.group(1)), reste, flags=re.I)
            else:
                mm = re.match(r'(?:\s+de\s+l[’\']Union\s+européenne)?(?:\s+(?:du|des)\s+\d{1,2}(?:er)?\s+[a-zéû]+\s+\d{4})?', reste)
            if mm:
                fin += mm.end()
            # intitulé abrégé qui fait partie du nom du texte : la mention « accessible sur… » vient après lui
            ms = re.match(r',?\s+(?:' + '|'.join(re.escape(x) for x in SUFFIXES) + ')', m[fin:])
            if ms:
                fin += ms.end()
            insertions.setdefault((j, fin), []).append((i, mlab.group(1), mlab.group(2)))
            break
    for (j, fin), items in sorted(insertions.items(), key=lambda x: (x[0][0], -x[0][1])):
        m = morceaux[j]
        auteur = items[0][1]
        if len(items) == 1:
            lien = f'<a class="cite" href="#bib-{n}-{items[0][0]}">{auteur} ({items[0][2]})</a>'
        else:
            lien = auteur + ' (' + ', '.join(f'<a class="cite" href="#bib-{n}-{i}">{y}</a>' for i, _, y in items) + ')'
        s_ = 's' if len(items) > 1 else ''
        if auteur == 'Union européenne':
            if len(items) == 1:
                lien = f'<a class="cite" href="#bib-{n}-{items[0][0]}">Union européenne ({items[0][2]})</a>'
            ins = f', accessible{s_} sur le Journal officiel de l’' + lien
        else:
            ins = f', accessible{s_} sur ' + lien
        if not re.match(r'\s*(?:[,.;:)!?»]|$)', m[fin:]):
            ins += ','
        morceaux[j] = m[:fin] + ins + m[fin:]
    return ''.join(morceaux)

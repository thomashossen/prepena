"""Chiffres répétés dans un même corrigé (lot C3-7, 19 décembre 2026).

Les renforts successifs et leur propagation aux corrigés jumeaux ont parfois fait revenir, deux fois dans le même
corrigé, le même chiffre avec la même source, voire la même phrase dans un même paragraphe. Chaque entrée remplace la
seconde occurrence (ancien, nouveau) dans tous les corrigés qui la contiennent ; la première, avec sa source, est
conservée. Appliqué après renfort_lettres.
"""
import annales_reprise as R

D = [
    # même phrase insérée deux fois (deux renforts propagés au même paragraphe)
    # « où » se rapportait, après l'insertion du coût horaire, à l'Union et non plus à l'Allemagne
    ("), où la modération salariale et les réformes du marché du travail", "). En Allemagne, la modération salariale et les réformes du marché du travail"),
    ("selon l’INSEE (2023). En France, 47,6 % des fils d’ouvriers sont eux-mêmes devenus ouvriers, selon l’INSEE (2023), signe que",
     "selon l’INSEE (2023), signe que"),
    # ESS
    ("où elle rassemble 59,5 % des emplois selon l’Observatoire national de l’économie sociale et solidaire (2025).",
     "où elle rassemble la majorité des emplois ; elle emploie au total 2,7 millions de salariés, soit 13,7 % de l’emploi salarié privé, selon ESS France (2026).",
     ['ESSFrance2026Conjoncture']),
    # ETI
    ("les entreprises de taille intermédiaire emploient 3,44 millions de personnes en 2022, des effectifs en hausse de 59 % en trente ans, selon la Banque des Territoires (2025).",
     "les effectifs des entreprises de taille intermédiaire ont progressé de 59 % en trente ans, selon la Banque des Territoires (2025)."),
    # seuil d'Arcand et al.
    ("jusqu’à un seuil que Arcand et al. (2015) situent vers un crédit au secteur privé de 100 % du PIB.",
     "jusqu’au seuil identifié par Arcand et al. (2015)."),
    ("ce qui permet de financer des projets rentables que les épargnants ne pourraient évaluer seuls.",
     "ce qui permet de financer des projets rentables que les épargnants ne pourraient évaluer seuls : en France, les financements accordés aux sociétés non financières ont progressé de 3,1 % en 2025, selon la Banque de France (2026).",
     ['BDF2026FinancementEntreprises']),
    ("Arcand et al. (2015) identifient un seuil, autour d’un crédit au secteur privé de 100 % du PIB, au-delà duquel le développement financier freine la croissance.",
     "Au-delà du seuil identifié par Arcand et al. (2015), le développement financier freine même la croissance."),
    ("comme les opérations de marché qui reposent sur la rapidité d’exécution.",
     "comme les opérations de marché qui reposent sur la rapidité d’exécution ; Philippon (2015) montre ainsi que le coût de l’intermédiation financière aux États-Unis, de 1,5 à 2 % des actifs intermédiés par an, n’a guère baissé en cent trente ans, malgré les progrès des technologies de l’information.",
     ['Philippon2015']),
    # tissu productif
    ("ce que traduit la structure du tissu productif : 96,5 % des 5,2 millions d’entreprises françaises sont des microentreprises, mais les grandes entreprises et les entreprises de taille intermédiaire produisent 58 % de la valeur ajoutée, selon l’INSEE (2025) ; très élevée",
     "très élevée"),
    ("faible dans les services de proximité. Coase (1937)",
     "faible dans les services de proximité ; les seules grandes entreprises réalisent 34,1 % de la valeur ajoutée en 2023, selon Léveillé et Oparowski (2025). Coase (1937)",
     ['LeveilleOparowski2025']),
    # chômage effectif et structurel
    ("la Banque de France (2026) estime le chômage structurel à 7,8 % en 2025, à peine en dessous du taux effectif de 8,2 % au troisième trimestre 2026 mesuré par l’INSEE (2026).",
     "l’écart entre le taux de chômage effectif et le chômage structurel estimé par la Banque de France (2026) n’est que d’environ 0,4 point."),
    ("Le chômage structurel reste élevé, à 7,8 % selon la Banque de France (2026), parce que",
     "Le chômage structurel reste élevé, parce que"),
    # modèle Mésange
    ("dont la puissance est réelle : selon le modèle Mésange présenté par Bardaji et al. (2017), une hausse durable de 100 points de base des taux réduit le PIB de 3 % à long terme.",
     "dont la puissance est réelle : dans le modèle Mésange présenté par Bardaji et al. (2017), une telle hausse des taux réduit l’investissement de 2,7 % à trois ans."),
    ("réduit le PIB de 3 % à long terme et l’investissement de 2,7 % à trois ans, d’après Bardaji et al. (2017).",
     "réduit le PIB de 3 % à long terme, d’après Bardaji et al. (2017)."),
    # SMIC
    ("dans un contexte où le SMIC atteint déjà 62,5 % du salaire médian, selon le Groupe d’experts sur le SMIC (2025) :",
     "dans un contexte où le SMIC est déjà élevé au regard du salaire médian :"),
    ("où le salaire minimum, qui concerne environ 2,2 millions de salariés selon la Direction de l’animation de la recherche, des études et des statistiques (2025), atteint 62,5 % du salaire médian selon le Groupe d’experts sur le SMIC (2025),",
     "où le salaire minimum atteint 62,5 % du salaire médian selon le Groupe d’experts sur le SMIC (2025),"),
    ("en France, le SMIC atteint 62,5 % du salaire médian en 2024, l’un des rapports les plus élevés d’Europe, selon le Groupe d’experts sur le SMIC (2025).",
     "en France, le rapport du SMIC au salaire médian est l’un des plus élevés d’Europe, selon le Groupe d’experts sur le SMIC (2025)."),
    # quartiers prioritaires
    ("de la politique de la ville, qui comptent 5,3 millions d’habitants selon l’INSEE (2024), par des",
     "de la politique de la ville, par des"),
    ("Givord et al. (2013) montrent que les zones franches urbaines ont accru l’activité",
     "Givord et al. (2013) montrent que les 41 zones franches urbaines créées en 2004 ont accru l’activité"),
    # covid
    ("si bien que l’activité a rebondi dès 2021, après un recul du PIB français de 13,8 % au deuxième trimestre 2020 selon l’INSEE (2020).",
     "si bien que l’activité a rebondi dès 2021, le PIB progressant de 6,9 % sur l’année, selon l’INSEE (2026).", ['INSEE2026SeriePIB']),
    # excédent chinois
    (" La Chine dégage d’ailleurs un excédent commercial record d’environ 1 190 milliards de dollars en 2025, selon Reuters (2026).", ""),
    ("et que Pékin peut restreindre pour exercer une pression.",
     "et que Pékin peut restreindre pour exercer une pression : 98 % des aimants en terres rares de l’Union proviennent de Chine, selon les données de la Commission européenne rapportées par Euronews (2026).",
     ['Euronews2026TerresRares']),
    # croissance française avant et après 2008
    ("En France, la croissance est ainsi passée de 2,33 % par an avant 2008 à 0,88 % ensuite, selon l’INSEE (2026). ", ""),
    ("la vague des technologies de l’information aurait produit l’essentiel de ses gains entre 1995 et 2005.",
     "la vague des technologies de l’information aurait produit l’essentiel de ses gains entre 1995 et 2005. Aux États-Unis, la productivité horaire du travail, qui progressait de 2,82 % par an de 1920 à 1970, n’a plus augmenté que de 1,62 % par an de 1970 à 2014, selon ses calculs."),
    # semi-conducteurs
    ("ciblées sur les produits stratégiques, à l’image des 8,7 milliards d’euros d’aides publiques programmées pour les semi-conducteurs de 2018 à 2025, selon la Cour des comptes (2026), comme les médicaments essentiels",
     "ciblées sur les produits stratégiques, comme les semi-conducteurs, les médicaments essentiels"),
    ("ou les composants électroniques, car elles renchérissent les coûts et donc les prix.",
     "ou les composants électroniques, car elles renchérissent les coûts et donc les prix : les chaînes de valeur mondiales représentent près de 50 % des échanges internationaux, même si leur essor plafonne depuis 2008, selon la Banque mondiale (2020).",
     ['BanqueMondiale2020WDR']),
    # transition énergétique
    ("Pisani-Ferry et Mahfouz (2023) chiffrent l’effort à 66 milliards d’euros par an, soit 2,3 points de PIB, et soulignent que",
     "Pisani-Ferry et Mahfouz (2023) soulignent en outre que"),
    ("soulignent en outre que la transition aura des coûts à court terme, avant de produire ses bénéfices,",
     "soulignent en outre que la transition aura des coûts à court terme, au point de pouvoir alourdir la dette publique d’environ 25 points de PIB en 2040 si elle est financée par l’emprunt, avant de produire ses bénéfices,"),
    ("que le rapport de Draghi (2024) chiffre, avec la défense et le numérique, à 750 à 800 milliards d’euros supplémentaires par an pour l’Union, à un moment",
     "que le rapport de Draghi (2024) évalue, avec la défense et le numérique, à 4,4 à 4,7 % du PIB de l’Union chaque année, à un moment"),
    # retraites
    ("Avec 14,1 % du PIB, les dépenses de retraite françaises figurent",
     "Les dépenses de retraite françaises figurent"),
    ("les dépenses de retraite représentent déjà 14,1 % du PIB, et le Conseil d’orientation des retraites prévoit qu’elles atteignent 15,3 % en 2070.",
     "le Conseil d’orientation des retraites prévoit que les dépenses de retraite atteignent 15,3 % du PIB en 2070."),
    # inflation de 2025
    ("Le reflux de l’inflation, revenue à 0,9 % en 2025, réduit", "Le reflux de l’inflation réduit"),
    ("Le reflux de l’inflation, revenue à 0,9 % en 2025, rend", "Le reflux de l’inflation rend"),
    # Doctolib et bilan de l'Autorité (4,665 / 379 ≈ 1,2 %)
    ("l’amende de 4,665 millions d’euros infligée à Doctolib intervient", "l’amende infligée à Doctolib intervient"),
    ("Le bilan de l’Autorité relativise d’ailleurs le poids de cette décision : en 2025, elle a rendu 9 décisions contentieuses et prononcé 379 millions d’euros de sanctions, selon l’Autorité de la concurrence (2026).",
     "Le bilan de l’Autorité de la concurrence (2026) relativise d’ailleurs le poids de cette décision : l’amende ne représente qu’environ 1,2 % des sanctions prononcées en 2025."),
    ("La compatibilité dépend surtout du poids des entreprises publiques, faible en France au regard des 5,2 millions d’entreprises recensées par l’INSEE (2025).",
     "La compatibilité dépend surtout du poids des entreprises publiques, qui reste faible en France : fin 2022, les 1 888 sociétés contrôlées majoritairement par l’État employaient près de 572 000 salariés, soit 2,1 % de l’emploi salarié, selon l’INSEE (2024).",
     ['INSEE2024SocietesEtat']),
    # aides au logement
    ("et elles portent à elles seules 15,6 % de la réduction des inégalités.",
     "et elles comptent parmi les premiers contributeurs à la réduction des inégalités."),
    # part des immigrés
    ("puis à 10,7 % en 2023, après une stabilisation entre le milieu des années 1970 et la fin des années 1990",
     "puis a repris sa progression après une stabilisation entre le milieu des années 1970 et la fin des années 1990"),
    # voitures neuves
    ("Le cadre européen est clair : le Conseil de l’Union européenne (2023) a fixé une réduction de 55 % des émissions des voitures neuves en 2030 et de 100 % en 2035.",
     "Les voitures électriques ont représenté 19,9 % des immatriculations de voitures neuves en 2025, selon le SDES (2026), et le cadre européen est clair : le Conseil de l’Union européenne (2023) a fixé pour 2035 l’objectif de voitures neuves sans émissions.",
     ['SDES2026Immatriculations']),
    # inflation de 2022 (accroche ; le chiffre est donné plus loin avec sa source)
    ("une inflation de 5,2 % en 2022 et un resserrement monétaire rapide",
     "une inflation au plus haut depuis le milieu des années 1980 et un resserrement monétaire rapide"),
]


def corriger():
    vus = {j: 0 for j in range(len(D))}
    for v in R.REPRISE.values():
        ps = v.get('p')
        if not isinstance(ps, list):
            continue
        for i, p in enumerate(ps):
            if not isinstance(p, str):
                continue
            for j, e in enumerate(D):
                a, b = e[0], e[1]
                for x in (a if isinstance(a, tuple) else (a,)):
                    if x in p:
                        p = p.replace(x, b)
                        vus[j] += 1
                        for r in (e[2] if len(e) > 2 else ()):
                            if r not in v['refs']:
                                v['refs'].append(r)
            ps[i] = p
    manque = [str(D[j][0])[:70] for j, n in vus.items() if not n]
    if manque:
        print('DEDOUBLONNAGE … 0 occurrence(s) :', manque)

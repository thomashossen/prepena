# -*- coding: utf-8 -*-
"""Une longueur par épreuve (demandes de l'auteur du 22 décembre 2026, 23 h 01 et 23 h 10).

Longueurs visées, bibliographie non comprise : IFP 250 à 280 mots par question (30 lignes au maximum), CFP 210
(20 lignes), épreuves de 3 heures 1 250 à 1 700, de 4 heures environ 2 000 (FPH directeur d'hôpital, D3S externe),
de 5 heures environ 2 400 (INET externe, AAM), notes INSP 2 800 au maximum.

COURTS remplace le corrigé entier ; AJOUTS insère des paragraphes après celui qui commence par « après ». Appliqué
après annales_renfort, si bien qu'aucun de ces textes n'est propagé d'un concours à l'autre."""
from annales_reprise import REPRISE, norm

COURTS = {}
AJOUTS = []     # (clef, début du paragraphe précédent, [paragraphes], [références])
AVANT = []      # (clef, débuts possibles du paragraphe suivant, [blocs], [références])
COUPES = []     # (clef, texte à remplacer, nouveau texte), pour une seule des épreuves qui partagent un corrigé


def court(concours, titre, p, refs, premier=2):
    """Réponse courte en deux paragraphes, comme toutes celles de l'IFP et de la CFP (demande de l'auteur du 23 décembre
    2026, 1 h 04) : les « premier » premiers blocs forment le premier paragraphe, les suivants le second."""
    COURTS[f'{concours}|{norm(titre)}'] = ([' '.join(p[:premier]), ' '.join(p[premier:])], refs)


def ajout(cle, apres, paragraphes, refs):
    AJOUTS.append((cle, apres, paragraphes, refs))


def avant(cle, debuts, blocs, refs):
    AVANT.append((cle, debuts, blocs, refs))


def coupe(cle, ancien, nouveau=''):
    COUPES.append((cle, ancien, nouveau))


# ------------------------------------------------------------------------------------------------ IFP, concours 2027
court('ifp', 'Pourquoi la stabilité des prix est-elle un objectif important des banques centrales ? Quelles sont les limites de cette politique ?', [
    "La stabilité des prix est une situation où le niveau général des prix évolue assez lentement pour ne plus influencer les décisions des ménages et des entreprises. La Banque centrale européenne (2025) la définit par une inflation de 2 % à moyen terme. Deux raisons justifient cette priorité. Une inflation forte brouille l’information transmise par les prix et frappe d’abord les ménages modestes, dont l’alimentation et l’énergie absorbent une grande part du budget. Elle s’entretient ensuite elle-même : Friedman (1968) a montré que les salariés anticipent la hausse des prix et réclament des compensations, si bien que l’inflation ne procure aucun gain durable d’emploi.",
    "Confier cette mission à une institution indépendante la rend crédible, parce qu’un gouvernement peut être tenté par une relance à l’approche d’une élection. Alesina et Summers (1993) ont constaté, sur 16 pays entre 1955 et 1988, que les banques centrales les plus indépendantes avaient obtenu une inflation plus faible, sans perte de croissance.",
    "Cette politique a trois limites. La première tient à la nature du choc : la Banque centrale européenne (2026) a porté son taux de dépôt à 2,75 % en décembre pour contenir une inflation venue de l’énergie, alors qu’un taux plus élevé ralentit l’activité sans produire ni gaz ni pétrole. La deuxième est le plancher des taux : Krugman (1998) a expliqué, à propos du Japon, qu’une banque centrale ne peut plus stimuler l’économie par le taux nominal lorsqu’il est nul. La troisième est financière : des prix à la consommation stables n’empêchent pas les bulles, et la crise de 2008 a suivi une longue période d’inflation faible. Borio (2014) recommande donc de surveiller aussi le crédit. La stabilité des prix demeure un objectif nécessaire ; elle ne garantit ni la stabilité financière, ni la croissance.",
], ['BCE2025Strategie', 'Friedman1968', 'AlesinaSummers1993', 'BCE2026Decisions1217', 'Krugman1998', 'Borio2014'])

court('ifp', 'Selon Joseph Stiglitz, « la mondialisation peut être une force bénéfique pour le monde entier, mais elle n’a pas été gérée de manière équitable ». Quels sont les avantages et les limites de la mondialisation économique et financière pour les pays ?', [
    "La mondialisation est l’intégration croissante des marchés de biens, de services, de capitaux et, plus lentement, du travail. Le commerce mondial est passé d’environ un quart de la production en 1970 à plus de 60 % en 2008, avant de plafonner, d’après la Banque mondiale (2026). Stiglitz (2002) n’en conteste pas le principe : il reproche aux pays riches d’en avoir fixé les règles à leur avantage.",
    "Ses avantages sont établis. Ricardo (1817) a montré que chaque pays gagne à se spécialiser là où il est relativement le plus efficace. L’ouverture élargit les marchés, abaisse les prix et diffuse les techniques. Frankel et Romer (1999) estiment qu’une hausse d’un point de la part des échanges dans la production élève le revenu par habitant de 0,5 % à 2 %. La libre circulation des capitaux permet, de son côté, d’investir plus que l’on n’épargne.",
    "Ses limites sont tout aussi documentées. Les gains sont mal partagés : la concurrence chinoise explique environ un quart du recul de l’emploi manufacturier américain entre 1990 et 2007, mesurent Autor et al. (2013), et les régions touchées ne s’en sont guère remises. La finance est plus instable encore : des capitaux peuvent repartir en quelques semaines, comme en Asie en 1997, et Rey (2013) a montré que ces mouvements suivent la politique monétaire américaine plus que la situation des pays.",
    "Gérer la mondialisation avec équité suppose donc des règles communes, sur la fiscalité des multinationales, le climat ou la dette des pays pauvres, et des politiques qui accompagnent les salariés et les territoires exposés. Rodrik (2011) avertit que, sans ces protections, les électeurs finissent par rejeter l’ouverture elle-même : la multiplication des droits de douane depuis 2018 lui donne raison.",
], ['BanqueMondiale2026WDI', 'Stiglitz2002', 'Ricardo1817', 'FrankelRomer1999', 'AutorDornHanson2013', 'Rey2013', 'Rodrik2011'])

court('ifp', 'La croissance économique entraîne-t-elle toujours des créations d’emplois ?', [
    "Entre la fin de 2019 et la fin de 2024, la France a créé 1,7 million d’emplois, compte l’INSEE (2025), alors que la production n’avait augmenté que modérément ; à d’autres périodes, l’activité a progressé sans que l’emploi suive. La croissance peut en effet provenir d’un plus grand nombre d’heures travaillées ou d’une productivité plus élevée. L’emploi ne progresse donc que si la production augmente plus vite que la productivité, à durée du travail inchangée.",
    "La relation est positive en général. Okun (1962) a mesuré ce lien aux États-Unis et constaté qu’il fallait une croissance supérieure à un certain seuil pour que le chômage diminue, parce qu’il faut absorber les gains de productivité et les nouveaux actifs. La France l’a vérifié : avec une croissance de 0,8 % en 2025 selon Eguienta et al. (2026), elle n’a pas pu faire reculer le chômage.",
    "Ce lien varie toutefois beaucoup. Autor et al. (2003) ont montré que l’informatique supprime des tâches routinières et en développe d’autres, si bien que les emplois créés n’occupent ni les mêmes personnes, ni les mêmes lieux. À l’inverse, la croissance récente de la France a été très riche en emplois : Devulder et Zuber (2024) évaluent à 8,5 % l’écart entre la productivité observée en 2023 et sa tendance antérieure à la crise sanitaire, en raison notamment de l’essor de l’apprentissage. Les politiques publiques y contribuent, comme la baisse des cotisations sur les bas salaires, qui coûtait 75 milliards d’euros en 2023 d’après Bozio et Wasmer (2024).",
    "La croissance crée donc souvent des emplois, sans que ce soit automatique. Une croissance très riche en emplois a d’ailleurs un revers, puisque le retard de productivité de 8,5 % mesuré par Devulder et Zuber (2024) freine les salaires et les recettes sociales : l’objectif utile est de réunir davantage de personnes au travail et un travail plus productif.",
], ['INSEE2025ECRT', 'Okun1962', 'AutorLevyMurnane2003', 'DevulderZuber2024', 'INSEE2026ComptesNation', 'BozioWasmer2024'])

court('ifp', 'Par quels moyens l’État peut-il réduire les inégalités économiques et sociales ? Quelles sont les limites de son intervention ? Appuyez-vous sur le graphique ci-dessous et vos connaissances personnelles', [
    "Le graphique présente, de 1996 à 2021, le rapport entre le revenu plancher des 10 % les plus aisés et le revenu plafond des 10 % les plus modestes. Avant impôts et prestations, il est compris entre 5 et 6 environ ; après redistribution, il reste proche de 3,5 et s’établit à 3,41 en 2021. L’intervention de l’État réduit donc l’écart d’environ 40 %. Le rapport est néanmoins remonté à 3,49 en 2023, observent Rieg et Rousset (2025).",
    "L’État dispose de quatre moyens. Les deux premiers sont le prélèvement progressif et la prestation sociale, qui ont réduit ensemble le taux de pauvreté de 21,3 % à 14,4 % en 2022, estiment Blasco et al. (2025). Le troisième, absent du graphique, est le service public gratuit : en comptant l’école et l’hôpital, le rapport entre les revenus moyens des 10 % extrêmes tombe de treize à trois, établissent Accardo et al. (2021). Le dernier consiste à agir sur la formation des revenus, par le salaire minimum, la lutte contre les discriminations et l’éducation. Heckman (2006) a montré que les dépenses en faveur des jeunes enfants défavorisés sont les plus rentables.",
    "Cette action a des limites. Elles sont budgétaires, avec une dette proche de 120 % du produit intérieur brut, et tiennent aux comportements : un impôt trop lourd peut décourager l’activité, une aide qui disparaît d’un coup rend la reprise d’un emploi peu avantageuse. Elles tiennent aussi à l’efficacité, puisque la moitié des foyers éligibles à la prime d’activité ne la demandaient pas à la fin de 2021, d’après Gayet (2026). La redistribution corrige enfin les revenus d’une année, sans effacer les inégalités de patrimoine ou d’éducation : il est plus efficace de réduire les écarts à la source, par l’école, la santé et l’accès à l’emploi.",
], ['INSEE2025NiveauVie', 'DREES2025Minima', 'AccardoEtAl2021', 'Heckman2006', 'Gayet2026NonRecours'])

# ------------------------------------------------------------------------------------------------ CFP, session 2026
court('ifp', 'L’analyse marxiste des crises', [
    "Pour Marx (1867), les crises ne sont pas des accidents, mais une propriété du capitalisme. Le capitaliste avance une somme d’argent pour acheter des machines et du travail, puis vend les produits plus cher : la production est commandée par le profit, non par les besoins. L’écart, la plus-value, vient du travail non payé des salariés. Une première cause de crise est la surproduction : les salaires, contenus pour préserver le profit, ne suffisent pas à acheter ce qui est produit.",
    "La seconde est la baisse tendancielle du taux de profit, exposée par Marx (1894). Ce taux rapporte la plus-value pl au capital avancé, soit pl/(c + v), où c désigne les machines et les matières premières et v les salaires. La concurrence pousse à mécaniser, donc à accroître c plus vite que v, alors que seul le travail crée de la plus-value : le taux baisse si l’exploitation ne s’intensifie pas. La crise détruit alors le capital en excès, rétablit la rentabilité et prépare la reprise.",
    "Cette analyse éclaire encore la suraccumulation et la place prise par la finance, que Harvey (1982) a étudiées et que la crise de 2008 a remises au premier plan. Deux objections la limitent. Okishio (1961) a montré qu’une innovation qui réduit les coûts ne peut pas abaisser le taux de profit tant que les salaires réels ne montent pas. Les faits, de leur côté, évoquent des cycles plus qu’un déclin : en France, le taux de marge des sociétés non financières, tombé à 31 % en 2022 selon Collet et al. (2024), atteint 32,2 % en 2025 selon Eguienta et al. (2026). L’endettement et les bulles d’actifs expliquent souvent mieux les crises récentes.",
], ['Marx1867', 'Marx18673', 'Harvey1982', 'Okishio, N. (1961). Technical Changes and the Rate of Profit. <em>Kobe University Economic Review</em>, <em>7</em>, 85–99.', 'BDF2023TM', 'INSEE2026ComptesNation'])

court('cfp', 'Définissez le concept de mondialisation. S’agit-il d’un phénomène linéaire ?', [
    "La mondialisation est le processus par lequel les économies deviennent plus dépendantes les unes des autres, à travers les échanges de biens et de services, les mouvements de capitaux, les migrations et la circulation des informations. On la mesure souvent par le poids du commerce dans la production mondiale, passé d’environ un quart en 1970 à plus de 60 % en 2008, selon la Banque mondiale (2026).",
    "Le phénomène n’est pas linéaire. Une première mondialisation, portée par le bateau à vapeur, le télégraphe et l’étalon-or, s’est développée entre 1870 et 1914. Les guerres et la crise de 1929 l’ont interrompue ; Eichengreen et Irwin (2010) décrivent la montée des droits de douane qui a alors contracté les échanges. Une deuxième phase s’ouvre après 1945 avec les accords commerciaux, puis s’accélère dans les années 1990 grâce au conteneur, à l’internet et à l’entrée de la Chine dans le commerce mondial.",
    "Depuis la crise de 2008, la part du commerce ne progresse plus guère, situation que The Economist (2019) a nommée « slowbalisation ». Gopinath et al. (2025) observent que le commerce recule davantage entre pays politiquement éloignés qu’entre pays proches. Les services numériques circulent pourtant de plus en plus. La mondialisation avance donc par vagues, au rythme des techniques et des choix politiques : elle change de forme plus qu’elle ne disparaît.",
], ['BanqueMondiale2026WDI', 'EichengreenIrwin2010', 'Economist2019Slowbalisation', 'GopinathEtAl2025'], premier=1)

court('cfp', 'La Slovaquie a un coefficient de Gini de 0,232. Pouvez-vous expliquer ce que cela signifie ?', [
    "Le coefficient de Gini mesure l’inégalité d’une répartition, le plus souvent celle des revenus. Il serait égal à 0 si tous les habitants avaient le même revenu, et à 1 si une seule personne recevait tout. Il se calcule à partir de la courbe de Lorenz (1905), qui indique quelle part du revenu total perçoivent les 10 %, 20 % ou 50 % les plus modestes : plus cette courbe s’éloigne de la droite d’égalité parfaite, plus le coefficient est élevé.",
    "Une valeur de 0,232 signale une répartition peu inégalitaire. Si l’on tire au hasard deux habitants, l’écart moyen entre leurs revenus est égal à deux fois le coefficient, soit environ 46 % du revenu moyen. La comparaison le confirme : en 2025, le coefficient de la Slovaquie, de 0,230, était le plus bas de l’Union européenne, dont la valeur s’élevait à 0,292 ; il atteignait 0,304 en France et 0,377 en Bulgarie, d’après Eurostat (2026).",
    "Ce résultat doit être interprété avec prudence. Le coefficient ne dit rien du niveau de vie : un pays peut être à la fois plus égalitaire et moins riche. Deux répartitions différentes peuvent donner la même valeur. Le chiffre dépend enfin de ce que l’on mesure : le patrimoine est toujours beaucoup plus inégalement réparti que le revenu, puisque les 10 % les plus riches en possèdent 76 % dans le monde, d’après Chancel et al. (2022).",
], ['Lorenz1905', 'Eurostat2026Gini', 'WIR2022'], premier=1)

court('cfp', 'Décrivez les fonctions de la monnaie internationale', [
    "Une monnaie est internationale lorsqu’elle est utilisée en dehors du pays qui l’émet, par des résidents d’autres pays. Elle remplit à cette échelle les trois fonctions habituelles de la monnaie, que Krugman (1984) a déclinées pour deux catégories d’utilisateurs, les agents privés et les autorités publiques, ce qui donne six rôles.",
    "Comme unité de compte, elle sert aux entreprises à libeller leurs contrats et le prix des matières premières, tel le pétrole en dollars, et aux États de référence pour fixer le cours de leur monnaie. Comme moyen de paiement, elle règle les échanges et permet de passer d’une devise à une autre : le dollar intervenait dans 89,2 % des opérations de change en avril 2025, d’après la Banque des règlements internationaux (2025). Comme réserve de valeur, elle permet aux investisseurs de placer leur épargne et aux banques centrales de constituer des réserves, où le dollar occupait 56,7 % du total et l’euro 20,6 % au deuxième trimestre de 2026, calcule le Fonds monétaire international (2026).",
    "Ces fonctions se renforcent : plus une monnaie est utilisée, plus il est commode de l’utiliser. Le pays émetteur en tire un avantage, car il emprunte dans sa propre monnaie, et une contrainte, décrite par Triffin (1960) : il doit fournir au monde assez de monnaie, donc s’endetter, sans perdre la confiance de ceux qui la détiennent. La position extérieure nette des États-Unis atteint ainsi –23 180 milliards de dollars, d’après le Bureau of Economic Analysis (2026).",
], ['Krugman1984Dollar', 'BRI2025Communique', 'FMI2026COFER', 'Triffin1960', 'BEA2026PEN'])


def appliquer():
    import annales_niveaux_themes  # noqa: F401  (sujets communs à FPH et à l'INET externe, criminalité)
    import annales_niveaux_inet  # noqa: F401  (INET externe, sujets officiels de 2020 à 2025)
    import annales_niveaux_aam  # noqa: F401  (administrateur des affaires maritimes)
    import annales_niveaux_fph  # noqa: F401  (directeur d'hôpital, D3S)
    import annales_niveaux_insp  # noqa: F401  (INSP, troisième sous-partie opérationnelle)
    for cle, (p, refs) in COURTS.items():
        if cle not in REPRISE:
            raise KeyError(f'niveaux : corrigé introuvable : {cle}')
        REPRISE[cle]['p'] = p
        REPRISE[cle]['refs'] = refs
    # les corrigés partagés entre deux concours ont parfois la même liste : chacun reçoit la sienne avant d'être allongé
    for cle in {a[0] for a in AJOUTS}:
        if cle not in REPRISE:
            raise KeyError(f'niveaux : corrigé introuvable : {cle}')
        REPRISE[cle] = dict(REPRISE[cle], p=list(REPRISE[cle]['p']), refs=list(REPRISE[cle]['refs']))
    for cle, apres, paragraphes, refs in AJOUTS:
        if cle not in REPRISE:
            raise KeyError(f'niveaux : corrigé introuvable : {cle}')
        p = REPRISE[cle]['p']
        ii = [i for i, x in enumerate(p) if isinstance(x, str) and x.startswith(apres)]
        if len(ii) != 1:
            raise KeyError(f'niveaux : {len(ii)} paragraphe(s) pour « {apres[:60]} » dans {cle}')
        p[ii[0] + 1:ii[0] + 1] = paragraphes
        for r in refs:
            if r not in REPRISE[cle]['refs']:
                REPRISE[cle]['refs'].append(r)
    for cle, debuts, blocs, refs in AVANT:
        r = REPRISE[cle]
        ii = [i for i, x in enumerate(r['p']) if isinstance(x, str) and x.startswith(debuts)]
        if not ii:
            raise KeyError(f'niveaux : pas de paragraphe final dans {cle}')
        p = list(r['p'])
        p[ii[-1]:ii[-1]] = blocs
        REPRISE[cle] = dict(r, p=p, refs=list(r['refs']) + [k for k in refs if k not in r['refs']])
    for cle, ancien, nouveau in COUPES:
        r = REPRISE[cle]
        n = sum(x.count(ancien) for x in r['p'] if isinstance(x, str))
        if n != 1:
            raise KeyError(f'niveaux : {n} passage(s) à couper « {ancien[:60]} » dans {cle}')
        REPRISE[cle] = dict(r, p=[x.replace(ancien, nouveau).replace('  ', ' ').strip() if isinstance(x, str) else x for x in r['p']])
    import annales_plan  # deux parties, deux sous-parties, un à deux paragraphes
    annales_plan.appliquer(REPRISE)

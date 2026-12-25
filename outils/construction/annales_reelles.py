"""Sujets réels des concours transmis par l'auteur (22 décembre 2026, 9 h 38 à 9 h 57), ajoutés aux annales importées.

ajouter(d) complète d['concours'] et d['epreuves'] avant annales_reprise.appliquer(d), qui y place les corrigés rédigés
dans les modules annales_reprise_*.py. Une épreuve porte les mêmes champs que celles d'annales_donnees/epreuves.json.
"""


def epreuve(concours, annee, sujets, type_='dissertation', duree=None, coef=None, preambule='', label=None, suffixe='', consigne=None):
    ss = []
    for i, s in enumerate(sujets, 1):
        base = dict(n=str(i), titre='', question='', timbre='', objet='', points=None, difficulte=None, corrige='', plan=[], refs=[], reperes=[], enonce='')
        base.update(s if isinstance(s, dict) else {'titre': s})
        ss.append(base)
    e = dict(concours=concours, annee=annee, cb=None, corrige='', enonce=None, label=label or f'Session {annee}', type=type_, officielle=True,
             duree=duree, coef=coef, preambule=preambule, sujets=ss, annees=[annee], id=f'{concours}-officiel-{annee}{suffixe}')
    if consigne:
        e['consigne'] = list(consigne)
    return e


CONCOURS = [
    (['aam', 'Affaires maritimes', 'Administrateur des affaires maritimes', 'Sciences économiques : composition sans document.'], 'insp'),
    (['d3s', 'D3S', 'Directeur d’établissement sanitaire, social et médico-social (EHESP)', 'Sciences économiques : composition ou note opérationnelle à partir d’un dossier.'], 'dh'),
]

AAM = [
    (2025, 'Quelle politique de concurrence pour l’Europe communautaire de demain ?', 'marches europe entreprise'),
    (2024, 'Contraintes et enjeux économiques de la mer et des océans', 'environnement international'),
    (2023, 'Le rôle de l’État dans la défense de l’environnement et la gestion des ressources naturelles', 'environnement etat'),
    (2022, 'L’efficacité de la concurrence dans la régulation des marchés', 'marches etat'),
    (2021, 'L’excès d’endettement', 'budget monnaie'),
    (2020, 'Faut-il réglementer les monopoles ?', 'marches etat'),
    (2019, 'Comment gérer les ressources communes ou les biens communs ?', 'environnement etat'),
]


def _video(url):
    return f'<p>Vidéo associée au sujet : <a href="{url}" rel="noopener" target="_blank">{url.replace("https://", "")}</a></p>'


DGDDI = [
    (2026, 'Déséquilibres macro-économiques et régulation', 'international monnaie budget', ''),
    (2025, 'Le retour de l’inflation est-il un problème ou une solution ?', 'monnaie', ''),
    (2024, 'Immigration, marché du travail et croissance économique', 'travail croissance', ''),
    (2023, 'Faut-il craindre un retour du protectionnisme ?', 'international', ''),
    (2022, 'Relance économique et dette publique', 'budget', ''),
    (2021, 'Faut-il ré-industrialiser l’économie française ?', 'entreprise territoires', ''),
    (2020, 'Dette, taux négatifs : un risque à terme ?', 'budget monnaie', ''),
    (2019, 'Quels sont les enjeux de la financiarisation de l’économie ?', 'monnaie entreprise', ''),
    (2018, 'Redistribution et croissance économique', 'inegalites croissance', ''),
    (2017, 'Banques centrales et crises économiques', 'monnaie', ''),
    (2016, 'L’objectif d’une croissance économique forte est-il encore pertinent ?', 'croissance environnement', ''),
    (2015, 'Intégration et croissance économiques', 'europe croissance', ''),
    (2014, 'Peut-il y avoir un renouveau des politiques budgétaires en période de crise ?', 'budget', ''),
    (2013, 'Politique de l’emploi et compétitivité', 'travail entreprise', ''),
    (2012, 'Épargne et endettement au niveau international', 'international', ''),
    (2011, 'Mondialisation et inégalités économiques dans les pays développés', 'inegalites international', ''),
    (2010, 'Croissance économique, équité sociale et protection de l’environnement', 'croissance environnement inegalites', ''),
]


# DGCCRF, épreuve n° 2, option B (économie) : (année, [(question, barème, thèmes)])
DGCCRF = [
    (2025, [('La souveraineté économique européenne : mythe ou réalité ?', '10', 'europe international'),
            ('La croissance économique permet-elle de réduire les inégalités ?', '10', 'croissance inegalites')]),
    (2024, [('L’inflation doit-elle absolument être combattue ?', '10', 'monnaie'),
            ('Les objectifs de décarbonation de l’économie représentent-ils un frein ou une opportunité pour la croissance en Europe ?', '10', 'environnement croissance europe')]),
    (2023, [('Quels leviers mobilisés pour soutenir la réindustrialisation de l’économie française ?', '13', 'entreprise territoires'),
            ('En vous appuyant notamment sur l’article des Échos, vous expliquerez les raisons du déficit commercial structurel de la France et présenterez les outils dont disposent les pouvoirs publics afin de le réduire à l’avenir', '7', 'international')]),
    (2022, [('Quels leviers économiques pour lutter contre le réchauffement climatique ?', '13', 'environnement'),
            ('Après avoir rappelé la loi de l’offre et de la demande et la fixation du prix d’équilibre, vous expliquerez en vous servant de la tribune d’Anna Créti publiée dans Le Monde du 15 octobre 2021 les mécanismes à l’œuvre entraînant l’augmentation des tarifs de l’électricité observée depuis plusieurs mois', '7', 'marches environnement')]),
    (2021, [('Quelle relance économique pour l’Europe ?', '12', 'europe budget'),
            ('En quoi les monnaies virtuelles impactent le système monétaire ?', '8', 'monnaie numerique')]),
    (2020, [('La guerre commerciale entre la Chine et les États-Unis, un bien pour l’Europe ?', None, 'international europe'),
            ('L’ouverture à la concurrence des services publics en réseau', None, 'marches etat')]),
    (2019, [('Quels sont les effets des politiques protectionnistes dans le cadre d’une économie mondialisée ?', '20', 'international')]),
    (2018, [('Les conséquences économiques du Brexit', None, 'europe international'),
            ('Un solde public à équilibre est-il souhaitable ?', None, 'budget')]),
]

IFP_FIG = ('<figure class="ann-figure"><img src="../assets/img/annales/ifp-2026-inegalites-redistribution.svg" '
           'alt="Rapport interdécile des niveaux de vie en France de 1996 à 2021 : entre 5 et 6 environ avant redistribution, proche de 3,5 après redistribution (3,41 en 2021)" loading="lazy">'
           '<figcaption>Document du sujet : évolution des inégalités de revenus avant et après redistribution depuis 1996, d’après l’INSEE. Champ : personnes (hors ménage étudiant) '
           'vivant dans un logement ordinaire en France métropolitaine. Lecture : l’écart entre le revenu plancher des 10 % des ménages les plus aisés et le revenu plafond des 10 % des ménages '
           'les plus modestes était de 3,41 en 2021 après prélèvement des impôts directs et versement des prestations sociales.</figcaption></figure>')
IFP2026_SCHEMA = ('<figure class="ann-figure"><img src="../assets/img/annales/ifp-2026-relance-schema.svg" '
                  'alt="Schéma : relance par la demande, puis augmentation des dépenses publiques, augmentation des revenus disponibles, hausse des dépenses d’investissement et de consommation, '
                  'augmentation de la production, nouveaux revenus dont augmentation des recettes publiques" loading="lazy"></figure>')
IFP2027 = [
    dict(titre='Pourquoi la stabilité des prix est-elle un objectif important des banques centrales ? Quelles sont les limites de cette politique ?', themes='monnaie'),
    dict(titre='Selon Joseph Stiglitz, « la mondialisation peut être une force bénéfique pour le monde entier, mais elle n’a pas été gérée de manière équitable ». '
               'Quels sont les avantages et les limites de la mondialisation économique et financière pour les pays ?', themes='international'),
    dict(titre='La croissance économique entraîne-t-elle toujours des créations d’emplois ?', themes='croissance travail'),
    dict(titre='Par quels moyens l’État peut-il réduire les inégalités économiques et sociales ? Quelles sont les limites de son intervention ? '
               'Appuyez-vous sur le graphique ci-dessous et vos connaissances personnelles', themes='inegalites etat', enonce=IFP_FIG),
]
CFP2026 = [
    dict(titre='Définissez le concept de mondialisation. S’agit-il d’un phénomène linéaire ?', themes='international'),
    dict(titre='La Slovaquie a un coefficient de Gini de 0,232. Pouvez-vous expliquer ce que cela signifie ?', themes='inegalites'),
    dict(titre='Décrivez les fonctions de la monnaie internationale', themes='monnaie international'),
]


def questions():
    """Épreuves en questions : DGCCRF 2018 à 2025, IFP et CFP 2026."""
    for an, qs in DGCCRF:
        yield epreuve('dgccrf', an, [{'titre': t, 'points': p, 'themes': th} for t, p, th in qs], type_='questions', duree=3, coef=1)
    import annales_reprise_gea_off as gea
    for an, (lab, qs) in gea.SUJETS.items():
        yield epreuve('dgccrf-gea', an, [dict(q) for q in qs], type_='questions', duree=3, coef=1, label=lab)
    import annales_reprise_an_off as anof
    for an, suf, lab, cons, qs in anof.SUJETS:
        yield epreuve('an', an, [dict(q) for q in qs], type_='questions', duree=4, coef=4, label=lab, suffixe=suf, consigne=cons)
    yield epreuve('ifp', 2027, IFP2027, type_='questions', duree=2.5, coef=3, label='Session 2027',
                  consigne=['Analyse économique, questions à réponses courtes. Les quatre questions doivent être traitées, en 30 lignes au maximum chacune.'])
    yield epreuve('cfp', 2026, CFP2026, type_='questions', duree=2, coef=2, label='Session 2026',
                  consigne=['Sciences économiques et sociales, questions à réponses courtes. Les trois questions doivent être traitées, en 20 lignes au maximum chacune. '
                            'La première partie, un questionnaire à choix multiples de connaissances générales, de français, de mathématiques et de raisonnement logique, n’est pas reproduite.'])


def ajouter(d):
    presents = {c[0] for c in d['concours']}
    for c, apres in CONCOURS:
        if c[0] not in presents:
            i = next((k for k, x in enumerate(d['concours']) if x[0] == apres), len(d['concours']) - 1)
            d['concours'].insert(i + 1, list(c))
    ids = {e['id'] for e in d['epreuves']}
    n = 0
    for an, titre, th in AAM:
        e = epreuve('aam', an, [{'titre': titre, 'themes': th}], duree=5, coef=6)
        if e['id'] not in ids:
            d['epreuves'].append(e)
            n += 1
    for an, titre, th, video in DGDDI:
        e = epreuve('dgddi', an, [{'titre': titre, 'themes': th, 'enonce': _video(video) if video else ''}], duree=3, coef=4)
        if e['id'] not in ids:
            d['epreuves'].append(e)
            n += 1
    import annales_fph   # directeur d'hôpital et D3S 2025 et 2026 : épreuves, documents résumés, mises en situation
    import annales_inet   # administrateur territorial 2020 à 2025 : externe, interne, troisième concours
    import annales_insp_off   # INSP, sessions 2024 et 2025 : externe, interne, troisième concours
    import annales_insp_cb27   # concours blancs INSP n° 14 à 17
    import annales_fph_cb27   # concours blancs FPH externe n° 6 à 8 et FPH interne n° 1 à 3
    import annales_aam_cb27   # concours blancs Affaires maritimes n° 1 à 3
    import annales_dgddi_cb27   # concours blancs DGDDI n° 9 à 11
    import annales_inet_cb27   # concours blancs INET externe n° 7 à 9
    import annales_inet_int_cb27   # concours blancs INET interne n° 7 à 9
    import annales_dgccrf_cb27, annales_gea_cb27, annales_an_cb27   # DGCCRF économie 10 à 12, gestion 7 à 9, AN et Sénat 6 à 8
    import annales_questions_cb27   # Police 7 à 9, IFP 9 à 11, CFP 7 à 9
    for e in [*questions(), *annales_fph.epreuves(), *annales_inet.epreuves(), *annales_insp_off.epreuves(), *annales_insp_cb27.epreuves(), *annales_fph_cb27.epreuves(), *annales_aam_cb27.epreuves(), *annales_dgddi_cb27.epreuves(), *annales_inet_cb27.epreuves(), *annales_inet_int_cb27.epreuves(), *annales_dgccrf_cb27.epreuves(), *annales_gea_cb27.epreuves(), *annales_an_cb27.epreuves(), *annales_questions_cb27.epreuves()]:
        if e['id'] not in ids:
            d['epreuves'].append(e)
            n += 1
    for c in d['concours']:   # le concours interne de directeur d'hôpital demande une note depuis 2025
        if c[0] == 'dh':
            c[3] = 'Sciences économiques : composition ou note opérationnelle à partir d’un dossier.'
    for e in d['epreuves']:   # barème de la session 2026, d'après le sujet publié
        if e['id'] == 'dgccrf-officiel-2026':
            for s, p in zip(e['sujets'], ('12', '8')):
                s['points'] = p
    return n

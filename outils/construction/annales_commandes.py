# -*- coding: utf-8 -*-
"""Rappel de la commande en tête des notes opérationnelles (demande de l'auteur du 23 décembre 2026, 15 h 23).

« Il faudrait avant faire davantage référence à la commande du ministre ou autre. » Une ou deux phrases, tirées de l'énoncé,
précèdent l'introduction existante, qui ne change pas. Les corrigés partagés avec l'INET interne, dont l'énoncé ne contient
pas de commande, gardent leur texte : seule la version de l'INSP reçoit ce rappel.

L'énoncé du concours blanc n° 6 de 2027 demandait en outre une lettre de mission, qui manquait au corrigé : elle est ajoutée ici.
"""

COMMANDES = {
    'insp-cb1-2027': "Vous rencontrez prochainement le ministre de l’Économie, des Finances et de la Souveraineté industrielle et numérique au sujet de l’efficacité redistributive des prélèvements obligatoires. Vous avez demandé au bureau « Fiscalité et Redistribution » de vous en exposer les enjeux et les améliorations que vous pourriez lui soumettre.",
    'insp-cb2-2025': "Le ministre de la Transition écologique participera prochainement à une table ronde européenne sur l’avenir de l’industrie automobile. Vous avez demandé au bureau « Environnement et Mobilités » un état du secteur en France et en Europe, ainsi que les recommandations que le ministre pourrait y défendre.",
    'insp-cb2-2026': "Vous préparez, avec le ministre de l’Économie et celui de l’Éducation nationale, un séminaire interministériel sur la place du capital humain dans la stratégie économique de la France. En vue de cette rencontre, vous avez souhaité connaître les effets du système éducatif sur la croissance et les leviers que nous pouvons proposer.",
    'insp-cb2-2027': "Dans la perspective de votre entretien avec le ministre de l’Agriculture, vous avez demandé au bureau « Alimentation et Transitions » quelle place les circuits courts peuvent prendre dans l’approvisionnement des grandes métropoles, et ce que l’État peut faire pour les rendre plus efficaces.",
    'insp-cb3-2025': "Vous devez vous prononcer prochainement sur un plan de soutien ciblé aux petites et moyennes entreprises, face à la dégradation de la conjoncture. Vous trouverez ci-après les difficultés qu’elles rencontrent et les mesures qui pourraient composer ce plan.",
    'insp-cb3-2026': "Vous avez demandé au bureau « Emploi et Marché du Travail » de préparer votre rencontre avec le ministre de l’Économie sur les défis du marché du travail depuis la crise sanitaire. Il s’agit de vous indiquer les difficultés à lui signaler en priorité et les mesures à lui proposer.",
    'insp-cb3-2027': "Votre rencontre avec le ministre de l’Économie portera sur une question précise : l’apprentissage et la formation professionnelle répondent-ils aux besoins du marché du travail européen ? Vous avez demandé au bureau un bilan de leur efficacité et des propositions à défendre à cette occasion.",
    'insp-cb4-2025': "Vous préparez une réunion intergouvernementale sur les conséquences de l’inflation dans le secteur du logement. Vous avez demandé au bureau « Logement et Politiques urbaines » d’en mesurer les effets économiques et sociaux et de vous soumettre des actions concrètes pour les limiter.",
    'insp-cb4-2026': "Une réunion interministérielle vous rassemblera prochainement avec les ministres de l’Agriculture et de la Transition écologique, afin d’examiner les leviers de transformation du modèle agricole français. Vous avez demandé au bureau quel rôle l’État peut y jouer et quelles propositions présenter.",
    'insp-cb4-2027': "Le Premier ministre vous convie à une réunion interministérielle qui doit fixer les orientations de la trajectoire budgétaire jusqu’en 2029. Vous avez demandé au bureau comment assainir les finances publiques sans affaiblir la croissance, et quelle stratégie défendre devant les ministres et le Haut-Commissaire au Plan.",
    'insp-cb5-2025': "Vous défendrez un plan de gouvernance renouvelé lors du prochain Conseil national de l’eau. Vous avez souhaité, pour le préparer, une analyse des tensions qui pèsent sur la ressource et des améliorations que ce plan pourrait reprendre.",
    'insp-cb5-2027': "Un comité interministériel consacré aux conséquences économiques et sociales de l’évolution démographique vous réunira prochainement avec le ministre de l’Économie et le ministre de l’Intérieur. Vous avez demandé au bureau « Démographie, Immigration et Marché du Travail » quels défis économiques soulève l’immigration et quelles propositions soumettre au comité.",
    'insp-cb6-2027': "Vous envisagez de créer un groupe de travail chargé de renforcer le cadre applicable aux cryptomonnaies en France et en Europe. Vous avez demandé au préalable une analyse des enjeux réglementaires, des recommandations et un projet de lettre de mission pour le futur président du groupe, joint en annexe.",
    'insp-officiel-2026-concours-externe': "Le ministre s’entretiendra prochainement avec la commissaire européenne chargée de la politique de concurrence, en marge d’un sommet européen. Votre cabinet a demandé au bureau de rappeler la justification et le cadre de cette politique, d’expliquer ses tensions avec la politique industrielle et la souveraineté, et d’indiquer les moyens de les concilier.",
    'insp-officiel-2026-concours-interne': "Vous m’avez demandé d’analyser les conséquences que l’intelligence artificielle pourrait avoir sur l’emploi et de vous proposer les leviers de politique économique qui permettraient de les accompagner.",
    'insp-officiel-2026-troisième-concours': "La France publiera très prochainement sa stratégie nationale de l’économie sociale et solidaire à l’horizon 2035, dont un volet portera sur le financement. Pour préparer ce volet, vous avez demandé au bureau une analyse du financement privé de ces entités et des propositions pour le renforcer, reprises en annexe dans un plan d’action.",
    'dh-officiel-2025-interne': "Vous avez demandé aux directions chargées des finances et du système d’information une note commune sur les liens entre l’essor de l’économie numérique et la concurrence, en raison de ses conséquences pour le budget de l’établissement.",
    'dh-officiel-2026-interne': "Vous avez demandé à la direction des achats et à la direction de la stratégie d’évaluer les effets des politiques protectionnistes et des tensions commerciales sur la sécurité de nos approvisionnements et sur notre trajectoire financière.",
    'd3s-officiel-2025-interne': "Vous m’avez demandé des éléments qui justifient, auprès de la direction du budget, de nouvelles mesures en faveur de l’insertion professionnelle et de l’accès durable à l’emploi.",
    'd3s-officiel-2026-interne': "Vous avez demandé à la direction des finances et à la direction de la stratégie un bilan des effets, positifs et négatifs, que l’épargne des ménages peut avoir sur le financement et le fonctionnement de nos hôpitaux.",
}

LETTRE_CB6 = {'annexe': "Annexe. Projet de lettre de mission", 'lettre': [
    "Direction générale du Trésor<br>Le Directeur général",
    "Paris, le [date]",
    "<strong>Objet.</strong> Groupe de travail sur la régulation des crypto-actifs",
    "Madame la Présidente, Monsieur le Président,",
    "Le règlement européen sur les marchés de crypto-actifs a donné à ce secteur un cadre commun. Son application révèle cependant des écarts entre autorités nationales et laisse hors de son champ plusieurs activités récentes. Je souhaite vous confier la présidence d’un groupe de travail chargé de proposer les évolutions que la France pourrait défendre.",
    "Vos travaux porteront sur quatre axes : la supervision des prestataires les plus importants, la protection des épargnants, la lutte contre le blanchiment et la fraude fiscale, les services décentralisés. Pour chacun, vous distinguerez ce qui relève du droit européen, de la loi française et de la pratique des autorités, et vous évaluerez le coût des mesures pour les entreprises comme pour l’administration.",
    "Le groupe réunira une quinzaine de membres issus de l’Autorité des marchés financiers, de l’Autorité de contrôle prudentiel et de résolution, de la Banque de France, de Tracfin, des entreprises du secteur, des associations de consommateurs et de l’université. Il auditionnera les autorités d’au moins trois autres États membres. Mes services assureront le secrétariat. Chaque membre déclarera les crypto-actifs qu’il détient et ses liens avec les prestataires.",
    "Je vous serais reconnaissant de me remettre une note d’étape au quatrième mois et un rapport final au neuvième mois. Celui-ci comprendra dix propositions au plus, classées par ordre de priorité, assorties d’un calendrier et, lorsque c’est utile, d’un projet de texte.",
    "Je vous prie d’agréer, Madame la Présidente, Monsieur le Président, l’expression de ma considération distinguée.",
    "Le Directeur général du Trésor",
]}


def appliquer(REPRISE):
    for ident, texte in COMMANDES.items():
        cle = f'{ident}#1'
        if cle not in REPRISE:
            raise KeyError(f'commandes : corrigé introuvable : {cle}')
        r = REPRISE[cle]
        p = list(r['p'])
        if not isinstance(p[0], str):
            raise ValueError(f'commandes : {cle} ne commence pas par une introduction')
        p.insert(0, texte)
        if ident == 'insp-cb6-2027':
            p.append(LETTRE_CB6)
        REPRISE[cle] = dict(r, p=p)
    print(f'COMMANDES : {len(COMMANDES)} notes opérationnelles')

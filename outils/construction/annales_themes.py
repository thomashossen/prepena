"""Thématiques des sujets d'annales (demande de l'auteur du 22 décembre 2026, 10 h 02) : sélecteur de la page Annales.

Les thèmes suivent l'ordre des chapitres du cours. Un sujet en reçoit un à trois : ceux du champ « themes » du sujet
s'il existe, sinon ceux de toutes les règles dont le motif se trouve dans son intitulé. Un sujet sans thème arrête la
construction : ajouter une règle, ou un champ « themes ».
"""
import re, unicodedata

THEMES = [
    ('pensee', 'Pensée économique'),
    ('entreprise', 'Entreprise et gestion'),
    ('marches', 'Marchés et concurrence'),
    ('etat', 'Rôle de l’État et biens communs'),
    ('numerique', 'Numérique et innovation'),
    ('monnaie', 'Monnaie, banque et finance'),
    ('croissance', 'Croissance, cycles et industrie'),
    ('budget', 'Budget, dette et impôts'),
    ('travail', 'Emploi, travail et immigration'),
    ('inegalites', 'Inégalités et protection sociale'),
    ('environnement', 'Environnement, énergie et agriculture'),
    ('territoires', 'Territoires, logement et politiques locales'),
    ('international', 'Commerce et mondialisation'),
    ('europe', 'Union européenne et zone euro'),
]
ORDRE = [k for k, _ in THEMES]

REGLES = [   # (motif cherché dans l'intitulé sans accents ni majuscules, thèmes)
    (r'adam smith|marxiste|marginaliste|debouches|individualisme methodologique|rendements decroissants dans la pensee', 'pensee'),
    (r'institutions et revolution industrielle|entre institutions et revolution', 'pensee croissance'),
    (r'jeu de l ultimatum', 'pensee marches'),
    (r'delimitation du marche pertinent|taille optimale|raisonnement a la marge|low cost', 'entreprise marches'),
    (r'externalise|croissance externe|politiques? de prix|stocks et des approvisionnements|natixis|lvmh|monoprix|culture organisationnelle'
     r'|autofinancement|financement de l investissement des entreprises|bureaucratique|strategie des entreprises|internationalisation des entreprises', 'entreprise'),
    (r'tayloriennes? du travail|teletravail|aides a domiciles?', 'entreprise travail'),
    (r'rse et performance|entreprises? (a|peut elle) porter la transition', 'entreprise environnement'),
    (r'engie', 'entreprise environnement'),
    (r'competitivite des pme', 'entreprise croissance'),
    (r'internationalisation des entreprises|firmes reseaux', 'entreprise international'),
    (r'autofinancement|financement de l investissement des entreprises|natixis|principal acteur du financement', 'monnaie'),
    (r'economie sociale et solidaire', 'entreprise etat'),
    (r'pouvoirs de la dgccrf|plateformes numeriques|gafam|geants du numerique', 'marches numerique'),
    (r'politique de concurrence|efficacite de la concurrence|reglementer les monopoles', 'marches'),
    (r'reglementation europeenne|sein de l union europeenne|europe communautaire', 'europe'),
    (r'information imparfaite', 'marches etat'),
    (r'intervention economique de l etat|entreprises publiques|ex pays socialistes|ressources en eau|role de l etat|ressources communes|biens communs', 'etat'),
    (r'trafics illegaux|criminalite|economie non observee', 'etat'),
    (r'intelligence artificielle', 'numerique travail'),
    (r'gains de productivite|progres technique et emploi', 'croissance numerique'),
    (r'crypto', 'monnaie numerique'),
    (r'politique monetaire|taux directeurs?|la monnaie et sa creation|fed et bce|cultures monetaires|systeme financier|regulation prudentielle'
     r'|banques de depot|externalites (produites par )?la finance|finance produit elle|financiarisation|banques centrales|taux negatifs|financement prive', 'monnaie'),
    (r'lien entre finance et croissance|systeme financier|inflation', 'monnaie croissance'),
    (r'(politique monetaire|commerce).*europe|bce|zone euro|l euro|cultures monetaires|union europeenne|europeen\b|integration', 'europe'),
    (r'l integration (des immigres)?$', 'travail'),
    (r'sources de la croissance|systeme educatif|cycle de croissance|prevision des crises|desindustrialis|desindustrialisation|industriel|reindustrialis'
     r'|croissance economique|croissance et contrainte|encourager une croissance|valeur, volume|valeur volume|casser la croissance|a la croissance', 'croissance'),
    (r'budgetaire|dette publique|endettement public|relance|prelevements obligatoires|fiscalite', 'budget'),
    (r'relance keynesienne et lutte contre le chomage', 'travail'),
    (r'marche du travail|emploi|valeur travail|immigration|immigres|apprentissage|travail et integration|femmes|systeme educatif', 'travail'),
    (r'prelevements obligatoires|inegalites|redistribution|retraites?|equite sociale|pouvoir d achat|travail et integration sociale', 'inegalites'),
    (r'circuits courts|agricole', 'environnement territoires'),
    (r'environnement|ecologique|transition energetique|economie circulaire|ressources en eau|transition environnementale|mer et des oceans', 'environnement'),
    (r'secteur automobile', 'croissance environnement'),
    (r'logement|territoires|territoire\b|choix de localisation|metropoles|collectivites', 'territoires'),
    (r'protectionnis|guerre commerciale|chaines de valeur|mondialisation|commerce|echanges|commerciales|multilaterales|financement du developpement'
     r'|gains a l echange|firmes reseaux|economie ouverte|internationalisation|niveau international|integration et croissance|macro economiques', 'international'),
]


def norm(t):
    t = unicodedata.normalize('NFKD', t.replace('’', ' ').replace("'", ' ')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9,]+', ' ', t).strip()


# sujets que les règles classeraient trop largement ou trop étroitement : thèmes fixés (début de l'intitulé normalisé)
FIXES = {
    'identifiez et expliquez le principe illustre': 'budget international',
    'la fiscalite face aux choix': 'budget territoires',
    'la circulation de biens et de services': 'entreprise international',
    'discutez la pertinence d une lecture de la crise globale': 'croissance',
    'inegalites economiques et croissance': 'croissance inegalites',
    'en vous appuyant sur les documents fournis et vos connaissances, vous analyserez les enjeux et les limites de la regulation des pratiques': 'marches numerique',
    'union europeenne et dynamique de l integration regionale l euro': 'monnaie europe',
    'croissance, progres technique et emploi la reindustrialisation': 'croissance',
    'la banque est elle encore': 'entreprise monnaie',
    'le financement du developpement': 'monnaie international',
    'l existence d entreprises publiques': 'entreprise etat',
    'l economie circulaire peut elle': 'croissance environnement',
    'decrivez l evolution de l inflation': 'monnaie europe',
    'comment estimer le lien entre finance': 'monnaie croissance',
    'impact de l inflation dans le secteur du logement': 'territoires inegalites monnaie',
    'la gestion des stocks': 'entreprise',
    'a partir du document joint et de vos connaissances, expliquez dans quelle mesure l union': 'europe international',
    'articulation entre politique de concurrence': 'marches europe croissance',
    'quel peut etre le lien entre protectionnisme': 'international budget',
    'quels sont les determinants socio economiques de la criminalite': 'etat inegalites',
    'comment integrer de facon coherente': 'environnement territoires',
    'l efficacite de l apprentissage': 'travail europe',
    'la redistribution des prelevements': 'budget inegalites',
    'immigration, demographie': 'travail',
    'quels enjeux economiques de l integration des immigres': 'travail',
    'le financement par repartition des retraites': 'inegalites budget',
    'analysez les enjeux du systeme de retraite': 'inegalites budget',
    'l emploi des seniors': 'travail inegalites',
    'travail et emploi travail et integration sociale': 'travail inegalites',
    'renforcer le financement prive des entites': 'entreprise monnaie',
    'l efficacite de la politique monetaire en europe': 'monnaie europe',
    'defis et les opportunites associes a la regulation des cryptomonnaies': 'monnaie numerique',
    'quels sont les defis economiques et les opportunites associes a la regulation': 'monnaie numerique',
    'analysez dans quelle mesure l intelligence artificielle': 'numerique travail',
    'le role de l etat dans la transformation du modele agricole': 'environnement etat',
    'croissance, progres technique et emploi progres technique et emploi': 'croissance travail',
    'techniques quantitatives elementaires valeur': 'croissance',
}


def themes(s):
    """Thèmes d'un sujet, dans l'ordre des chapitres du cours."""
    if s.get('themes'):
        t = set(s['themes'].split() if isinstance(s['themes'], str) else s['themes'])
    else:
        n = norm(s['titre'])
        fixe = next((v for k, v in FIXES.items() if n.startswith(k)), None)
        t = set(fixe.split()) if fixe is not None else {x for m, v in REGLES if re.search(m, n) for x in v.split()}
    inconnus = t - set(ORDRE)
    if not t or inconnus:
        raise SystemExit(f'annales_themes : sujet sans thème valable ({inconnus}) : {s["titre"][:120]}')
    return [k for k in ORDRE if k in t]

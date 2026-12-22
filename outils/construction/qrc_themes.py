"""Thématiques des questions à réponse courte (demande de l'auteur, 22 décembre 2026, 15 h 36) : même sélecteur que la page Annales.

Les thèmes sont ceux d'annales_themes. Une question reçoit ceux de la première règle dont le motif se trouve dans son intitulé
(sans accents ni majuscules), sinon ceux de la section du cours où elle est placée (le préfixe le plus long l'emporte).
"""
import re
from annales_themes import ORDRE, THEMES, norm   # noqa: F401

DEFAUT = {
    '1': 'pensee', '1.2.3.2': 'inegalites', '1.2.3.3': 'inegalites',
    '2': 'entreprise', '2.4': 'entreprise travail',
    '3': 'marches', '3.3.1': 'etat environnement', '3.3.2.1': 'inegalites', '3.3.3.1': 'marches etat',
    '4': 'monnaie', '4.2.3': 'environnement marches', '4.4.2': 'monnaie numerique',
    '5': 'croissance', '5.1.2': 'inegalites', '5.3.1': 'budget', '5.3.2': 'budget', '5.3.3': 'travail', '5.3.4': 'territoires', '5.3.4.3': 'travail',
    '5.4.1': 'croissance numerique', '5.4.1.3': 'croissance europe', '5.4.2': 'inegalites', '5.4.3': 'budget', '5.4.4': 'etat',
    '6': 'international', '6.3': 'international monnaie', '6.4': 'international croissance',
}
REGLES = [
    ('analyse marxiste des crises|debouches', 'pensee croissance'), ('classiques face a la pauvrete', 'pensee inegalites'),
    ('nouvelles technologies, nouvelle forme', 'pensee numerique'), ('institutions et revolution industrielle', 'pensee croissance'),
    ('ex pays socialistes|le plan plus efficace', 'pensee etat'), ('keynesianisme', 'pensee budget'), ('equation quantitative', 'pensee monnaie'),
    ('sociologie du travail', 'pensee travail'), ('travail est il toujours socialement|la jeunesse est elle', 'travail inegalites'),
    ('solidarites familiales', 'inegalites'), ('uberisation', 'entreprise travail numerique'), ('low cost|barrieres a la sortie', 'entreprise marches'),
    ('organisation taylorienne|interessement', 'entreprise travail'), ('ecarts de remuneration', 'entreprise travail inegalites'),
    ('societe rurale', 'croissance environnement territoires'), ('entreprises publiques|economie sociale et solidaire', 'entreprise etat'),
    ('autofinancement|endettement des entreprises|titrisation', 'entreprise monnaie'), ('transition environnementale|entreprise est elle citoyenne', 'entreprise environnement'),
    ('certaines entreprises croissent', 'entreprise marches'), ('plafonnement des loyers', 'marches territoires'), ('se forment les prix des matieres premieres', 'marches environnement'),
    ('gratuite est elle', 'marches etat'), ('bien collectif mondial', 'etat environnement international'), ('alea moral', 'marches monnaie'),
    ('impot sur les societes est il', 'budget'), ('economie de rentes', 'marches inegalites'), ('innovation tue', 'marches numerique'),
    ('se passer d un etat', 'etat monnaie'), ('fed et bce|cultures monetaires', 'monnaie europe'), ('se financer directement', 'monnaie budget'),
    ('taxe mondiale sur les transactions', 'monnaie budget'), ('paradis fiscaux', 'monnaie budget international'), ('rente petroliere', 'environnement international'),
    ('matieres premieres peut il', 'monnaie environnement'), ('gouvernance de l eau', 'etat environnement'),
    ('biodiversite', 'croissance environnement'), ('malthus', 'pensee croissance'), ('heriter|successions', 'budget inegalites'),
    ('crises trouvent elles leur origine', 'croissance inegalites'), ('impot negatif', 'budget travail inegalites'), ('reindustrialiser', 'croissance entreprise'),
    ('salariat est il', 'travail'), ('contribution des administrations', 'etat croissance'), ('pouvoir d achat', 'croissance inegalites'),
    ('deflation|politiques monetaires restrictives|crise financiere a|crise de 1929', 'monnaie croissance'), ('petroliere de 1973', 'croissance environnement'),
    ('economie de guerre', 'croissance budget'), ('endettement public', 'budget'), ('generations futures', 'budget environnement'), ('regles ou discretion', 'monnaie budget'),
    ('travailleurs pauvres', 'travail inegalites'), ('charges sociales', 'budget travail'), ('inflation sur les politiques publiques', 'monnaie budget territoires'),
    ('competence culture', 'budget territoires'), ('start ups', 'entreprise numerique'), ('protection des innovations', 'marches numerique'),
    ('ecarts de taux de chomage', 'travail europe'), ('europe sociale', 'inegalites europe'), ('politique demographique', 'croissance inegalites'),
    ('vie humaine|sante est elle', 'etat inegalites'), ('infrastructures', 'budget territoires'), ('equite intergenerationnelle', 'budget inegalites'), ('education peut elle', 'etat inegalites'),
    ('investissements directs a l etranger', 'entreprise international'), ('taux mondial pour l impot', 'budget international'), ('economie competitive', 'croissance international'),
    ('commerce international au service du climat', 'environnement international'), ('clauses sociales', 'travail international'), ('convergence fiscale', 'budget europe'),
    ('solde budgetaire solde exterieur|faire faillite', 'budget international'), ('regles budgetaires europeennes', 'budget europe'), ('fonds monetaire international', 'monnaie international'),
    ('ressources naturelles et', 'environnement international'), ('plus d ide', 'entreprise international'),
]
_vues = set()


def themes(titre, page):
    n = norm(titre)
    for m, t in REGLES:
        if re.search(m, n):
            _vues.add(m)
            break
    else:
        prefixe = max((p for p in DEFAUT if page == p or page.startswith(p + '.')), key=len)
        t = DEFAUT[prefixe]
    t = set(t.split())
    if t - set(ORDRE):
        raise SystemExit(f'qrc_themes : thème inconnu pour « {titre} » : {t - set(ORDRE)}')
    return [k for k in ORDRE if k in t]


def inutiles():
    """Règles qui n'ont servi à aucune question (intitulé modifié ou question supprimée)."""
    return [m for m, _ in REGLES if m not in _vues]

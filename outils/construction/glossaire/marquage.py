"""Repérage automatique des notions du glossaire dans le texte (demande de l'auteur, 23 décembre 2026, 12 h 30).

Le script du site souligne en pointillé, sur chaque page, la première occurrence de chaque notion définie au glossaire. Les mots
trop courants ou à plusieurs sens sont écartés (JAMAIS) ou réservés au chapitre qui définit la notion (CHAPITRE)."""
import re

JAMAIS = set("""marché entreprise compte euro risque investissement secteur produits développement consommation capital action or crise
dépenses actifs gestion groupe répartition obligation organisation transfert cœur processus institutions cycle performance transaction
participation intégration distinction journal patrimoine option configuration branche stocks sensibilité charges signal circulation
entrepreneur classes pénurie rotation partenariat veille balance adresse routines standardisation passifs franchise filière filières
concession is lm segmentation filtrage socialisation sec grève loterie entrepôt numéraire grappes translation mineurs sure signalement
strike accélérateur sop swift repo bilan excédent richesse prélèvement apprentissage préférences grandes entreprises grands groupes
exclusion ciblage marketing outputs inputs attributs lettre note fonction service clause contrôle mandat effectif équipement flexibilité
leadership motivation stress équipe talent confiance culture mission vision valeur valeurs rôle statut objectifs plan programme projet
service public arrêté transport transports logistique commande livraison achat client fournisseur sla cip dualisme encastrement
monnaie comptabilité causalité futures grecques constellation capitalisation positionnement focalisation idéologie triade β-convergence dépense charge statut assujettis produit stock distinction évaluation""".split()) | {'grandes entreprises', 'service public', 'trente glorieuses'}
CHAPITRE = {'arbitrage', 'convergence', 'actualisation', 'innovations', 'maturité', 'plus-value', 'dividendes', 'soutenabilité',
            'différenciation', 'polarisation', 'bulle', 'blé', 'immobilisations', 'traçabilité', 'développement de produits', 'incertitude', 'rationalité', 'multiplicateur', 'corrélation',
            'provision', 'amortissement', 'convexité', 'syndicat', 'entente', 'clémence', 'enchère', 'heuristique', 'diversification',
            'élasticité', 'efficience', 'profit', 'rente', 'hold-up', 'bêta', 'état stationnaire', 'découplage', 'internalisation', 'externalisation',
            'polarisation', 'méta-analyse', 'liquidité', 'utilité', 'filiale', 'libéralisation', 'décentralisation', 'cartel'}


# contextes où le mot a un autre sens : expression régulière lue par site.js sur « page avant[terme]après » (page : 4-1-3-3…)
HORS = {
    'rente': r'viagère|life ann', 'profit': r'au \[', 'arbitrage': r'\[arbitrages?\] (entre|économique|public|politique|budg|between)',
    'taux de marge': r'^4-', 'décroissance': r'^(4-1-3-3|5-3-3-1)|\[décroissance\] (du|de |des)', 'déclassement': r'^5-4-4-3',
    'compte financier': r'^[24]-', 'conseil des gouverneurs': r'\] de la Réserve|Federal', 'mécanisme européen de stabilité': r'^2-', 'agence des participations de l’état': r'[Cc]ode \[',
    'allocation personnalisée d’autonomie': r'ormat|\[APA', 'irs': r'^5-|États-Unis', 'grand livre': r'^1-', 'fonction valeur': r'\] absolue',
    'centre opérationnel': r'^[^2]', 'marchés implicites': r'^2-', 'union économique et monétaire': r'ouest-|West', 'capabilités': r'^2-|allistic', '401': r'\](?!\(k)', 'capacité d’autofinancement': r'[Cc]aisse|allocations|allowance|amily',
    'droit de douane': r'(ospital|lectricity|egulated|part|ccess|etwork|nergy|gas|ocial|ale|lock|inear|feed-in|binomial) \[|^2-|\[tariffs?\] (is set|shield|structure)',
    'taux de couverture': r'^[^6]', 'capital social': r'^[24]-', 'bien inférieur': r'est \[|\] (à|aux?)(?!\w)', 'fonds de solidarité': r'^[^5]|vieillesse',
    'valeur nominale': r'^1-', 'dumping': r'\] (social|fiscal)|social \[', 'couverture partielle': r'^[^4]', 'liens faibles': r'^[^1]',
    # sigles à deux sens (25 décembre 2026) : PER (plan d'épargne retraite), TMS (gestion des transports), ORA (exploitant de la RATP), SAS (compagnie aérienne), CIR (imputation rationnelle)…
    'price earnings ratio': r'^(5-|4-2-3-3|[a-z]).*\[PER', 'taux marginal de substitution': r'^2-', 'obligations remboursables en actions': r'RATP', 'société par actions simplifiée': r'candinav',
    'crédit d’impôt recherche': r'^2-3-2-4', 'prime pour l’emploi': r'^5-4-1-2.*\[PPE', 'législation de protection de l’emploi': r'^5-3-4-2.*\[EPL', 'rct': r'^3-1-1-1', 'cpf': r'^6-',
    'intelligence artificielle': r'\] \(\d', 'choix public': r'\[(choix publics|public choices)\]', 'impôt forfaitaire': r'crédits? d.\[|\] (tax )?credit',
    'lien faible': r'^[^1]', 'convergence': r'critères de|convergence crit',
}


# mots courants en anglais : 1, jamais sur les pages anglaises ; 2, seulement dans le chapitre de la notion
ANGLAIS = {'produit dérivé': 2, 'commodities': 2, 'overnight': 2, 'overnight (au jour le jour)': 2}
ANGLAIS.update({k: 1 for k in ('forwards', 'différenciation retardée', 'power of postponement', 'sociétés de personnes', 'taux équivalent', 'float',
                               'momentum', 'warrant', 'halving', 'white paper', 'goodwill', 'duration', 'valeur vénale', 'phœnix', 'blé',
                               'biens de première nécessité', 'soutenabilité', 'provision', 'midpoint', 'gdp')})      # GDP : « gross domestic product », pas « good distribution practice »


def _r(t):
    return ' '.join(re.sub(r'[sx]$', '', w) if len(w) > 3 else w for w in t.lower().replace('’', "'").split())


_J, _C = {_r(t) for t in JAMAIS}, {_r(t) for t in CHAPITRE}
_H = {_r(k): v for k, v in HORS.items()}


_A = {_r(k): v for k, v in ANGLAIS.items()}


def anglais(cles):
    return next((_A[r] for r in (_r(re.sub(r'\s*\([^)]*\)$', '', k)) for k in cles) if r in _A), 0)


def hors(cles):
    """Contextes exclus pour une notion, ou None."""
    for k in cles:
        v = _H.get(_r(re.sub(r'\s*\([^)]*\)$', '', k)))
        if v:
            return v
    return None


def drapeau(cles):
    """1 : jamais ; 2 : seulement dans le chapitre de la notion ; 0 : partout."""
    c = {_r(re.sub(r'\s*\([^)]*\)$', '', k)) for k in cles}
    if c & _J:
        return 1
    # « Constellation (Mendras) » : notion propre à un auteur, réservée à son chapitre
    propre = any(re.search(r'\([A-ZÉ][a-zéèêï]+', k) for k in cles)
    return 2 if c & _C or propre else 0

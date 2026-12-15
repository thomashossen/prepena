"""Adresses (DOI ou lien stable) des références d'articles citées dans les corrigés.
Chaque DOI a été vérifié dans OpenAlex (titre et année concordants) le 15 décembre 2026 ;
les liens JSTOR sont ceux des articles sans DOI enregistré."""
import re

# fragment caractéristique du titre (comparaison sans accents ni ponctuation) : adresse
ADRESSES = {
    'increasing returns and economic geography': 'https://doi.org/10.1086/261763',
    'costs and returns of human migration': 'https://doi.org/10.1086/258726',
    'pure theory of local expenditures': 'https://doi.org/10.1086/257839',
    'missing profits of nations': 'https://doi.org/10.1093/restud/rdac049',
    'identifying agglomeration spillovers': 'https://doi.org/10.1086/653714',
    'local multipliers': 'https://doi.org/10.1257/aer.100.2.373',
    'evaluating state and local business incentives': 'https://doi.org/10.1257/jep.34.2.90',
    'how progressive is the us federal tax': 'https://doi.org/10.1257/jep.21.1.3',
    'porter hypothesis at 20': 'https://doi.org/10.1093/reep/res016',
    'new conception of the environment competitiveness': 'https://doi.org/10.1257/jep.9.4.97',
    'schumpeter might be right': 'https://doi.org/10.2307/2118406',
    'systemic banking crises database': 'https://doi.org/10.1057/s41308-020-00107-3',
    'are ideas getting harder to find': 'https://doi.org/10.1257/aer.20180338',
    'declining business dynamism': 'https://doi.org/10.1257/aer.p20161050',
    'challenges to mismeasurement explanations': 'https://doi.org/10.1257/jep.31.2.165',
    'effect of minimum wages on low wage jobs': 'https://doi.org/10.1093/qje/qjz014',
    'reallocation effects of the minimum wage': 'https://doi.org/10.1093/qje/qjab028',
    'positive theory of monetary policy in a natural rate': 'https://doi.org/10.1086/261167',
    'rules rather than discretion': 'https://doi.org/10.1086/260580',
    'transmission of monetary policy shocks': 'https://doi.org/10.1257/mac.20180124',
    'optimal degree of commitment to an intermediate monetary target': 'https://doi.org/10.2307/1885679',
    'contribution to the theory of economic growth': 'https://doi.org/10.2307/1884513',
    'quality uncertainty and the market mechanism': 'https://doi.org/10.2307/1879431',
    'financing constraints and corporate investment': 'https://doi.org/10.2307/2534426',
    'crime and punishment an economic approach': 'https://doi.org/10.1086/259394',
    'wealth inequality in the united states since 1913': 'https://doi.org/10.1093/qje/qjw004',
    'endogenous technological change': 'https://doi.org/10.1086/261725',
    'constitutions and commitment': 'https://doi.org/10.1017/S0022050700009451',
    'meanings of methodological individualism': 'https://doi.org/10.1080/13501780701394094',
    'firm resources and sustained competitive advantage': 'https://doi.org/10.1177/014920639101700108',
    'measuring the output responses to fiscal policy': 'https://doi.org/10.1257/pol.4.2.1',
    'are government bonds net wealth': 'https://doi.org/10.1086/260266',
    'japan s slump and the return of the liquidity trap': 'https://doi.org/10.2307/2534694',
    'too much finance': 'https://doi.org/10.1007/s10887-015-9115-2',
    'model of growth through creative destruction': 'https://doi.org/10.2307/2951599',
    'understanding why crime fell in the 1990s': 'https://doi.org/10.1257/089533004773563485',
    'why do so many young american men commit crimes': 'https://doi.org/10.1257/jep.10.1.25',
    'la theorie economique du crime': 'https://doi.org/10.3406/sotra.1981.1671',
    'unified welfare analysis of government policies': 'https://doi.org/10.1093/qje/qjaa006',
    # articles sans DOI : page stable JSTOR
    'cost of capital corporation finance and the theory of investment': 'https://www.jstor.org/stable/1809766',
    'minimum wages and employment a case study of the fast food': 'https://www.jstor.org/stable/2118030',
    'a theory of production': 'https://www.jstor.org/stable/1811556',
    'macroeconomics of unbalanced growth': 'https://www.jstor.org/stable/1812111',
}

# erreurs d'auteur relevées dans les bibliographies des corrigés
CORRECTIONS = [
    (r'Tobias A\.,\s*He,\s*D\.', 'Adrian, T., He, D.'),
    (r'(laissé à la Grèce)\.\s*RTBF\s+Slate\.\s*\(2014', r'\1. RTBF. Slate. (2014'),
]


def _norm(t):
    import unicodedata
    t = unicodedata.normalize('NFKD', re.sub(r'<[^>]+>|[\x01-\x03]', ' ', t)).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


_CLES = sorted(((_norm(k), v) for k, v in ADRESSES.items()), key=lambda kv: -len(kv[0]))


def completer(t):
    """Corrige les erreurs connues et ajoute l'adresse d'une référence qui n'en a pas."""
    for motif, rempl in CORRECTIONS:
        t = re.sub(motif, rempl, t)
    if re.search(r'https?://', t):
        return t
    n = ' ' + _norm(t) + ' '
    for cle, adr in _CLES:
        if ' ' + cle + ' ' in n:
            return t.rstrip() + ' ' + adr
    return t

"""Fonction publique hospitalière : deux rubriques, FPH externe et FPH interne, qui réunissent les concours de directeur
d'hôpital (DH) et de directeur d'établissement sanitaire, social et médico-social (D3S). Demande de l'auteur du
24 décembre 2026, 11 h 46 et 11 h 47. Les adresses des pages ne changent pas ; les sessions s'intitulent
« DH, session 2026 », « D3S, session 2025 », comme celles de l'Assemblée nationale et du Sénat.

regrouper(d) se place après la reprise des corrigés (appariés par l'ancien code de concours) et avant la numérotation
des concours blancs. Un nouveau concours blanc porte directement le code « fph-ext » ou « fph-int »."""

RUBRIQUES = [
    ['fph-ext', 'FPH externe', 'Fonction publique hospitalière, concours externes et concours Talents : directeur d’hôpital (DH) et directeur d’établissement sanitaire, social et médico-social (D3S)',
     'Sciences économiques : composition à partir d’un dossier.'],
    ['fph-int', 'FPH interne', 'Fonction publique hospitalière, concours internes et troisièmes concours : directeur d’hôpital (DH) et directeur d’établissement sanitaire, social et médico-social (D3S)',
     'Sciences économiques : note opérationnelle à partir d’un dossier.'],
]
CORPS = {'dh': ('DH', 'Directeur d’hôpital (EHESP)'), 'd3s': ('D3S', 'Directeur d’établissement sanitaire, social et médico-social (EHESP)')}
VOIE = {'fph-ext': ('externe', 'concours externe et concours Talents'), 'fph-int': ('interne', 'concours interne et troisième concours')}


def regrouper(d):
    i = next(k for k, c in enumerate(d['concours']) if c[0] in CORPS)
    d['concours'] = [c for c in d['concours'] if c[0] not in CORPS]
    d['concours'][i:i] = [list(c) for c in RUBRIQUES]
    n = 0
    for e in d['epreuves']:
        if e['concours'] not in CORPS:
            continue
        sigle, nom = CORPS[e['concours']]
        e['concours'] = 'fph-int' if e['id'].endswith('-interne') or e['type'] == 'note' else 'fph-ext'
        voie, long_ = VOIE[e['concours']]
        if e.get('officielle'):
            e['label'] = f"{sigle}, session {e['annee']}"
            e['nom'] = f'{nom}, {long_}'
            e['court_bib'] = f'{sigle} {voie}'
        else:   # concours blancs communs aux deux corps
            e['nom'] = f'Directeur d’hôpital et D3S (EHESP), {long_}'
        n += 1
    return n

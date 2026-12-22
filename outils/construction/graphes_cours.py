"""Remplacement des dessins TikZ du cours par des graphiques interactifs (assets/js/graphes-cours.js)
ou par des schémas HTML/SVG nets. Clef : empreinte du dessin (nom du fichier assets/img/dessins/<empreinte>.svg)."""
import html as _h
import json
import math
import os
import figures_tiers
import re

ICI = os.path.dirname(os.path.abspath(__file__))


def _p(k, lab, mn, mx, pas, val):
    return {'k': k, 'lab': lab, 'min': mn, 'max': mx, 'step': pas, 'val': val}


def _opt(jambes, params, reperes, aria, nom_total=None, x=(40, 160)):
    d = {'jambes': jambes, 'params': params, 'reperes': reperes, 'aria': aria, 'x': list(x)}
    if nom_total:
        d['nomTotal'] = nom_total
    return ('option', d)


K = _p('K', 'Prix d’exercice $K', 70, 130, 1, 100)
PR = _p('p', 'Prime $π', 1, 20, 0.5, 8)
S0 = _p('S0', 'Cours initial de l’action $S_{0}', 80, 120, 1, 100)
RK = [{'x': 'K', 'lab': '$K'}]

GRAPHES = {
    # options simples (4.8 à 4.11)
    'b0b7d84bc13e': _opt([{'t': 'call', 's': 1, 'K': 'K', 'pr': 'p', 'nom': 'call acheté'}], [K, PR], RK, 'Gain net à l’échéance de l’achat d’un call', 'achat d’un call'),
    '245635bec27b': _opt([{'t': 'call', 's': -1, 'K': 'K', 'pr': 'p', 'nom': 'call vendu'}], [K, PR], RK, 'Gain net à l’échéance de la vente d’un call', 'vente d’un call'),
    '3499483bcbde': _opt([{'t': 'put', 's': 1, 'K': 'K', 'pr': 'p', 'nom': 'put acheté'}], [K, PR], RK, 'Gain net à l’échéance de l’achat d’un put', 'achat d’un put'),
    '92ef4f59f073': _opt([{'t': 'put', 's': -1, 'K': 'K', 'pr': 'p', 'nom': 'put vendu'}], [K, PR], RK, 'Gain net à l’échéance de la vente d’un put', 'vente d’un put'),
    # stratégies de couverture et de combinaison (4.12 à 4.19)
    'db096c0abb6f': _opt([{'t': 'sj', 's': 1, 'S0': 'S0', 'nom': 'action achetée'}, {'t': 'put', 's': 1, 'K': 'K', 'pr': 'p', 'nom': 'put acheté'}],
                         [S0, K, _p('p', 'Prime du put $π', 1, 20, 0.5, 6)], RK + [{'x': 'S0', 'lab': '$S_{0}'}], 'Protective put : action achetée et put acheté', 'protective put'),
    'b81f54ca3804': _opt([{'t': 'sj', 's': -1, 'S0': 'S0', 'nom': 'action vendue à découvert'}, {'t': 'call', 's': 1, 'K': 'K', 'pr': 'p', 'nom': 'call acheté'}],
                         [S0, K, _p('p', 'Prime du call $π', 1, 20, 0.5, 6)], RK + [{'x': 'S0', 'lab': '$S_{0}'}], 'Protective call : vente à découvert et call acheté', 'protective call'),
    'f4e65d09da7c': _opt([{'t': 'sj', 's': 1, 'S0': 'S0', 'nom': 'action achetée'}, {'t': 'call', 's': -1, 'K': 'K', 'pr': 'p', 'nom': 'call vendu'}],
                         [S0, dict(K, val=110), _p('p', 'Prime du call $π', 1, 20, 0.5, 6)], RK + [{'x': 'S0', 'lab': '$S_{0}'}], 'Covered call : action achetée et call vendu', 'covered call'),
    '1340d1b7ef4a': _opt([{'t': 'sj', 's': -1, 'S0': 'S0', 'nom': 'action vendue à découvert'}, {'t': 'put', 's': -1, 'K': 'K', 'pr': 'p', 'nom': 'put vendu'}],
                         [S0, dict(K, val=90), _p('p', 'Prime du put $π', 1, 20, 0.5, 6)], RK + [{'x': 'S0', 'lab': '$S_{0}'}], 'Covered put : vente à découvert et put vendu', 'covered put'),
    '85130a74ce25': _opt([{'t': 'call', 's': 1, 'K': 'K', 'pr': 'C', 'nom': 'call acheté'}, {'t': 'put', 's': 1, 'K': 'K', 'pr': 'P', 'nom': 'put acheté'}],
                         [K, _p('C', 'Prime du call $C', 1, 20, 0.5, 8), _p('P', 'Prime du put $P', 1, 20, 0.5, 6)], RK, 'Straddle : call et put achetés au même prix d’exercice', 'straddle'),
    '5e4ee73797aa': _opt([{'t': 'call', 's': 1, 'K': 'Kc', 'pr': 'C', 'nom': 'call acheté'}, {'t': 'put', 's': 1, 'K': 'Kp', 'pr': 'P', 'nom': 'put acheté'}],
                         [_p('Kp', 'Prix d’exercice du put $K_{P}', 70, 100, 1, 90), _p('Kc', 'Prix d’exercice du call $K_{C}', 100, 130, 1, 110),
                          _p('C', 'Prime du call $C', 1, 20, 0.5, 5), _p('P', 'Prime du put $P', 1, 20, 0.5, 4)],
                         [{'x': 'Kp', 'lab': '$K_{P}'}, {'x': 'Kc', 'lab': '$K_{C}'}], 'Strangle : put et call achetés à des prix d’exercice différents', 'strangle'),
    '73acbd5d9949': _opt([{'t': 'call', 's': 1, 'K': 'K1', 'pr': 'C1', 'nom': 'call acheté ($K_{1}$)'}, {'t': 'call', 's': -1, 'K': 'K2', 'pr': 'C2', 'nom': 'call vendu ($K_{2}$)'}],
                         [_p('K1', 'Prix d’exercice $K_{1}', 70, 100, 1, 90), _p('K2', 'Prix d’exercice $K_{2}', 100, 130, 1, 110),
                          _p('C1', 'Prime $C_{1}', 1, 25, 0.5, 14), _p('C2', 'Prime $C_{2}', 1, 25, 0.5, 5)],
                         [{'x': 'K1', 'lab': '$K_{1}'}, {'x': 'K2', 'lab': '$K_{2}'}], 'Bull spread : call acheté au prix K1 et call vendu au prix K2', 'bull spread'),
    '55cfebdb1c96': _opt([{'t': 'call', 's': -1, 'K': 'K1', 'pr': 'C1', 'nom': 'call vendu ($K_{1}$)'}, {'t': 'call', 's': 1, 'K': 'K2', 'pr': 'C2', 'nom': 'call acheté ($K_{2}$)'}],
                         [_p('K1', 'Prix d’exercice $K_{1}', 70, 100, 1, 90), _p('K2', 'Prix d’exercice $K_{2}', 100, 130, 1, 110),
                          _p('C1', 'Prime $C_{1}', 1, 25, 0.5, 14), _p('C2', 'Prime $C_{2}', 1, 25, 0.5, 5)],
                         [{'x': 'K1', 'lab': '$K_{1}'}, {'x': 'K2', 'lab': '$K_{2}'}], 'Bear spread : call vendu au prix K1 et call acheté au prix K2', 'bear spread'),
    # IS/LM (5.5 à 5.11)
    'df0ade4d8edb': ('islm', {'base': True, 'budget': [-7.5, 6.5], 'd': 0, 'labBudget': 'Position de la courbe IS (niveau de la demande)', 'aria': 'Équilibre IS/LM et les trois segments de la courbe LM'}),
    'e9aa1ca9a28b': ('islm', {'budget': [0, 3], 'd': 2, 'labBudget': 'Ampleur de la relance budgétaire (déplacement de IS)', 'aria': 'Politique budgétaire expansionniste dans le modèle IS/LM'}),
    '918b4d37e2bf': ('islm', {'budget': [-3, 0], 'd': -2, 'labBudget': 'Ampleur de la restriction budgétaire (déplacement de IS)', 'aria': 'Politique budgétaire restrictive dans le modèle IS/LM'}),
    'db26c4afac93': ('islm', {'monnaie': [0, 3], 'c': 2, 'aria': 'Politique monétaire expansionniste dans le modèle IS/LM'}),
    'd9041674d6cb': ('islm', {'monnaie': [-3, 0], 'c': -1.5, 'aria': 'Politique monétaire restrictive dans le modèle IS/LM'}),
    '4a07f2a139c6': ('islm', {'budget': [0, 3], 'd': 2, 'monnaie': [0, 3], 'c': 2, 'labBudget': 'Relance budgétaire (déplacement de IS)', 'aria': 'Policy mix expansionniste concerté'}),
    '3911b8690703': ('islm', {'budget': [0, 3], 'd': 2, 'monnaie': [-3, 0], 'c': -2, 'labBudget': 'Relance budgétaire (déplacement de IS)', 'aria': 'Policy mix contradictoire'}),
    # Solow
    '94c14211d650': ('solow1', {'etape': 1}),
    'eb05d0b3b081': ('solow1', {'etape': 2}),
    '12a7dba0cc4f': ('solow1', {'etape': 3}),
    '0adce514edf7': ('solow1', {'etape': 4}),
    '40936695f3f4': ('solow2', {}),
    # inégalités
    '8dd916895a27': ('lorenz', {'points': [[0, 0], [0.1, 0.035], [0.2, 0.085], [0.3, 0.145], [0.4, 0.215], [0.5, 0.295], [0.6, 0.385], [0.7, 0.485], [0.8, 0.6], [0.9, 0.745], [1, 1]], 'tableau': True}),
    # sélecteur d'années (21 décembre 2026) : parts du revenu disponible équivalent par décile et du dernier vingtile,
    # Eurostat, enquête EU-SILC, table ilc_di01 (mise à jour du 8 décembre 2026) ; indice de Gini publié : table ilc_di12.
    # L'année est celle de l'enquête ; les revenus portent sur l'année civile précédente.
    'ed9eb25252cd': ('lorenz', {'points': [[0, 0], [0.1, 0.035], [0.2, 0.085], [0.3, 0.145], [0.4, 0.215], [0.5, 0.295], [0.6, 0.385], [0.7, 0.485], [0.8, 0.6], [0.9, 0.745], [0.95, 0.83], [1, 1]],
                            'gini': True, 'nomDonnees': 'Revenus des ménages (France, 2011)', 'defaut': 0,
                            'series': [
                                {'nom': 'France, enquête 2025 (Eurostat)', 'gini': 0.304, 'points': [[0, 0], [0.1, 0.031], [0.2, 0.0821], [0.3, 0.1441], [0.4, 0.2162], [0.5, 0.2983], [0.6, 0.3904], [0.7, 0.4935], [0.8, 0.6116], [0.9, 0.7538], [0.95, 0.8238], [1, 1]]},
                                {'nom': 'France, enquête 2020 (Eurostat)', 'gini': 0.292, 'points': [[0, 0], [0.1, 0.033], [0.2, 0.086], [0.3, 0.15], [0.4, 0.224], [0.5, 0.307], [0.6, 0.399], [0.7, 0.502], [0.8, 0.62], [0.9, 0.761], [0.95, 0.829], [1, 1]]},
                                {'nom': 'France, enquête 2015 (Eurostat)', 'gini': 0.292, 'points': [[0, 0], [0.1, 0.037], [0.2, 0.09], [0.3, 0.153], [0.4, 0.225], [0.5, 0.306], [0.6, 0.397], [0.7, 0.499], [0.8, 0.615], [0.9, 0.754], [0.95, 0.824], [1, 1]]},
                                {'nom': 'Revenus des ménages (France, 2011)', 'points': [[0, 0], [0.1, 0.035], [0.2, 0.085], [0.3, 0.145], [0.4, 0.215], [0.5, 0.295], [0.6, 0.385], [0.7, 0.485], [0.8, 0.6], [0.9, 0.745], [0.95, 0.83], [1, 1]]}]}),
    # entreprise
    '474cf6be50da': ('couts', {'mode': 'recette'}),
    '7b28fdd136d7': ('couts', {'mode': 'moyen'}),
    # finance
    '0f7264e1d3ed': ('frontiere', {}),
    # chômage et inflation
    '70d1271654fb': ('phase', {}),
}


def bloc_graphe(nom, params):
    return (f'<div class="graphe" data-graphe="{nom}" data-p="{_h.escape(json.dumps(params, ensure_ascii=False))}">'
            f'<p class="graphe-attente">Graphique interactif : activez JavaScript pour l’afficher.</p></div>')


# ---------------------------------------------------------------- schémas HTML/SVG

def _matrice(titre_x, titre_y, cases, ton=False):
    """Matrice 2 × 2 : cases = [haut-gauche, haut-droite, bas-gauche, bas-droite], chacune (titre, description, action)."""
    tons = ['gm-t1', 'gm-t2', 'gm-t3', 'gm-t4'] if ton else ['', '', '', '']
    cellules = ''.join(
        f'<div class="gm-case {tons[i]}"><p class="gm-titre">{t}</p><p class="gm-desc">{dsc}</p><p class="gm-action"><span aria-hidden="true">→</span> {act}</p></div>'
        for i, (t, dsc, act) in enumerate(cases))
    return (f'<div class="gd-matrice" role="group" aria-label="Matrice : {_h.escape(titre_y)} en ordonnée, {_h.escape(titre_x)} en abscisse">'
            f'<div class="gm-axe-y"><span>{titre_y}</span></div><div class="gm-grille">{cellules}</div>'
            f'<div class="gm-axe-x"><span class="gm-faible">faible</span><span>{titre_x}</span><span class="gm-fort">fort</span></div></div>')


KRALJIC = _matrice('Risque pour l’entreprise', 'Impact sur le produit', [
    ('Achats à effet de levier', 'Possibilité de substitution, grand nombre de fournisseurs', 'Exploiter le pouvoir d’achat'),
    ('Achats stratégiques', 'Disponibilité essentielle, technologie décisive, peu de fournisseurs', 'Diversifier et collaborer'),
    ('Achats non critiques', 'Produits de base, grand nombre de fournisseurs', 'Automatiser les processus'),
    ('Achats goulots', 'Spécifications particulières, difficulté de substitution, peu de fournisseurs', 'Constituer un stock de sécurité'),
], ton=True)

PARTIES_MATRICE = _matrice('Pouvoir d’influence', 'Qualité de la relation', [
    ('Soutien', 'Opinion positive, mais influence insuffisante', 'L’informer correctement pour qu’il ne devienne pas opposant'),
    ('Leader positif', 'Décideur ou influenceur allié de l’entreprise', 'S’appuyer sur son influence et sa capacité à convaincre'),
    ('Opposant', 'Contradicteur, mais avec peu d’influence', 'L’écouter pour comprendre et veiller à ce qu’il ne gagne pas en influence'),
    ('Leader négatif', 'Décideur ou influenceur qui s’oppose à l’entreprise', 'Dialoguer, sans insister pour ne pas aggraver le conflit'),
])

DOUBLE_IRLANDAIS = (
    '<ol class="gd-flux" aria-label="Circuit des bénéfices dans le montage « double irlandais »">'
    '<li class="gf-etape"><p><b>Consommateurs</b> (situés en France par exemple)</p></li>'
    '<li class="gf-fleche"><span>paient le service à la filiale irlandaise</span></li>'
    '<li class="gf-etape"><p><b>Filiale irlandaise</b> : bénéficie d’une fiscalité légère</p></li>'
    '<li class="gf-fleche"><span>transfère les bénéfices</span></li>'
    '<li class="gf-etape"><p><b><i>Holding</i> aux Pays-Bas</b> : pas d’impôt sur les transferts</p></li>'
    '<li class="gf-fleche"><span>reverse les bénéfices accumulés des filiales</span></li>'
    '<li class="gf-etape"><p><b><i>Holding</i> irlandaise</b> : la loi irlandaise permet, si la société est contrôlée par des gestionnaires étrangers, que les bénéfices circulent sans payer d’impôt</p></li>'
    '<li class="gf-fleche"><span>transfère les bénéfices</span></li>'
    '<li class="gf-etape"><p><b><i>Holding</i> aux Bermudes</b> : pas d’impôt sur les bénéfices</p></li>'
    '<li class="gf-fleche"><span>rapatrie les bénéfices</span></li>'
    '<li class="gf-etape gf-fin"><p><b>Maison mère aux États-Unis</b> : pas d’impôt sur les bénéfices rapatriés (<i>tax holiday</i>)</p></li>'
    '</ol>')

ARBRE_STOCKS = (
    '<div class="gd-arbre" role="group" aria-label="Arbre de décision : immobilisation, stock ou charge">'
    '<p class="ga-q">Le bien a-t-il une durée de vie supérieure à un an ?</p>'
    '<ul><li><span class="ga-r">Oui</span><p class="ga-f ga-immo">Immobilisation</p></li>'
    '<li><span class="ga-r">Non</span><p class="ga-q">En fin d’année, puis-je ou dois-je en faire l’inventaire ?</p>'
    '<ul><li><span class="ga-r">Oui</span><p class="ga-f ga-stock">Charge en cours d’année, valorisée en stock à la clôture</p></li>'
    '<li><span class="ga-r">Non</span><p class="ga-f">Charge</p></li></ul></li></ul></div>')


def _circuit():
    W, H = 720, 440
    agents = {'M': ('Ménages', 105, 62), 'E': ('Entreprises', 360, 62), 'R': ('Reste du monde', 615, 62),
              'F': ('Sociétés financières', 105, 378), 'A': ('Administrations publiques', 615, 378)}
    liens = [  # (a, b, flux a→b, flux b→a)
        ('M', 'E', 'travail ; paiement des biens et services', 'salaires ; biens et services'),
        ('E', 'R', 'exportations', 'importations'),
        ('F', 'E', 'prêts ; intérêts', 'remboursements ; placements'),
        ('F', 'M', 'prêts ; intérêts', 'remboursements ; placements'),
        ('A', 'M', 'prestations sociales ; services non marchands', 'prélèvements obligatoires'),
        ('A', 'E', 'subventions ; services non marchands', 'prélèvements obligatoires'),
        ('F', 'A', 'prêts', 'remboursements'),
    ]
    s = [f'<svg viewBox="0 0 {W} {H}" width="100%" role="img" aria-label="Circuit économique simplifié entre cinq agents" class="gc-svg">']
    for i, (a, b, _, _) in enumerate(liens, 1):
        _, xa, ya = agents[a]
        _, xb, yb = agents[b]
        s.append(f'<line class="gci-l" data-n="{i}" data-a="{a}" data-b="{b}" x1="{xa}" y1="{ya}" x2="{xb}" y2="{yb}"/>')
    for i, (a, b, _, _) in enumerate(liens, 1):
        _, xa, ya = agents[a]
        _, xb, yb = agents[b]
        t = 0.5 if (a, b) not in (('F', 'E'), ('A', 'M')) else (0.38 if (a, b) == ('F', 'E') else 0.62)
        cx, cy = xa + (xb - xa) * t, ya + (yb - ya) * t
        s.append(f'<g class="gci-n" data-n="{i}" tabindex="0" role="button" aria-label="Flux {i}"><circle cx="{cx:.0f}" cy="{cy:.0f}" r="14"/><text x="{cx:.0f}" y="{cy + 5:.0f}">{i}</text></g>')
    for k, (nom, x, y) in agents.items():
        lw = max(150, round(len(nom) * 8.6 + 30))
        x = min(max(x, lw / 2 + 2), W - lw / 2 - 2)
        s.append(f'<g class="gci-a" data-a="{k}" tabindex="0" role="button" aria-label="{nom}"><rect x="{x - lw / 2:.0f}" y="{y - 25}" width="{lw}" height="50" rx="8"/><text x="{x:.0f}" y="{y + 5}">{nom}</text></g>')
    s.append('</svg>')
    noms = {k: v[0] for k, v in agents.items()}
    items = ''.join(
        f'<li data-n="{i}" data-a="{a}" data-b="{b}"><span class="gci-num">{i}</span><span><b>{noms[a]} → {noms[b]}</b> : {f1}.<br><b>{noms[b]} → {noms[a]}</b> : {f2}.</span></li>'
        for i, (a, b, f1, f2) in enumerate(liens, 1))
    return f'<div class="gd-circuit">{"".join(s)}<ol class="gci-liste">{items}</ol></div>'


def _anneaux():
    """Parties prenantes : trois cercles concentriques, six secteurs ; liste par secteur sur petit écran."""
    W, Hh, cx, cy, e = 900, 820, 450, 410, 47
    secteurs = [('Clientèle', 90), ('Social', 22.5), ('Territoires', -22.5), ('Institutions', -90), ('Partenaires', 202.5), ('Économique', 157.5)]
    noms = [  # (libellé avec retours à la ligne, x, y en cm dans le schéma d'origine, cercle)
        ('Actionnaires et|investisseurs', -2, 0.75, 1), ('Salariés', 2, 0.9, 1), ('Clients|particuliers et|professionnels', 1.4, 2.25, 1),
        ('Fournisseurs', -2, -0.8, 1), ('Organismes de|certification', 1.15, -2.35, 1), ('Partenaires|de recherche', -1.15, -2.35, 1),
        ('Réseau de|distribution|privé', -1.4, 2.25, 1),
        ('ISR, analystes|financiers et|extra-financiers', -4.2, 1.45, 2), ('Partenaires|sociaux', 4.2, 1.5, 2), ('Associations de|consommateurs', 0, 4.25, 2),
        ('Enseignement|et recherche', 2.1, -3.8, 2), ('Législateurs', -2.1, -3.75, 2), ('Pouvoirs publics', 0, -4.3, 2),
        ('Fédérations|professionnelles', -4.15, -0.75, 2), ('Partenaires de|coopération et|joint-ventures', -3.65, -2.2, 2),
        ('Riverains|des sites', 4.25, -0.55, 2), ('Milieu associatif|local', 4.1, -1.45, 2), ('Collectivités|territoriales', 3.6, -2.4, 2),
        ('Sous-traitance', -5.8, -2.3, 3), ('Automobilistes et|autres usagers|de la route', 0, 6, 3), ('Médias', 3.3, -5.3, 3),
        ('ONG', -3.3, -5.3, 3), ('Experts|indépendants', 0, -6.1, 3),
    ]
    s = [f'<svg viewBox="0 0 {W} {Hh}" width="100%" role="img" aria-label="Schéma des parties prenantes de l’entreprise" class="gc-svg gpa-svg">']
    for r, cls in ((7, 'gpa-c3'), (5, 'gpa-c2'), (3.5, 'gpa-c1')):
        s.append(f'<circle class="{cls}" cx="{cx}" cy="{cy}" r="{r * e:.0f}"/>')
    for ang in (45, 135, 0, 180, -45, -135):
        a = math.radians(ang)
        s.append(f'<line class="gpa-sep" x1="{cx + 3.5 * e * 0.33 * math.cos(a):.0f}" y1="{cy - 3.5 * e * 0.33 * math.sin(a):.0f}" x2="{cx + 7.4 * e * math.cos(a):.0f}" y2="{cy - 7.4 * e * math.sin(a):.0f}"/>')
    s.append(f'<ellipse class="gpa-centre" cx="{cx}" cy="{cy}" rx="64" ry="24"/><text class="gpa-ct" x="{cx}" y="{cy + 5}">Entreprise</text>')
    for lab, x, y, _ in noms:
        lignes = lab.split('|')
        px, py = cx + x * e, cy - y * e - (len(lignes) - 1) * 8
        s.append(f'<text class="gpa-n" x="{px:.0f}" y="{py + 5:.0f}">' + ''.join(f'<tspan x="{px:.0f}" dy="{0 if i == 0 else 16}">{_h.escape(l)}</tspan>' for i, l in enumerate(lignes)) + '</text>')
    for nom, ang in secteurs:
        a = math.radians(ang)
        r = 7.75 * e
        px, py = cx + r * math.cos(a), cy - r * math.sin(a)
        rot = 0 if nom in ('Clientèle', 'Institutions') else (90 - ang if ang < 90 else 270 - ang)
        if nom in ('Social', 'Territoires', 'Économique', 'Partenaires'):
            rot = -ang if abs(ang) < 90 else 180 - ang
        s.append(f'<text class="gpa-s" x="{px:.0f}" y="{py + 6:.0f}" transform="rotate({rot:.1f} {px:.0f} {py:.0f})">{nom}</text>')
    s.append('</svg>')

    def secteur(x, y):
        ang = math.degrees(math.atan2(y, x))
        if 45 <= ang < 135:
            return 'Clientèle'
        if 0 <= ang < 45:
            return 'Social'
        if -45 <= ang < 0:
            return 'Territoires'
        if -135 <= ang < -45:
            return 'Institutions'
        if ang >= 135:
            return 'Économique'
        return 'Partenaires'
    groupes = {}
    for lab, x, y, c in noms:
        groupes.setdefault(secteur(x, y), []).append((c, lab.replace('|', ' ')))
    cercles = {1: 'premier cercle', 2: 'deuxième cercle', 3: 'troisième cercle'}
    liste = ''.join(
        f'<li><b>{nom}</b> : ' + ' ; '.join(f'{l} <span class="gpa-r">({cercles[c]})</span>' for c, l in sorted(groupes.get(nom, []))) + '</li>'
        for nom, _ in secteurs)
    return f'<div class="gd-anneaux">{"".join(s)}<ul class="gpa-liste">{liste}</ul></div>'


SCHEMAS = {
    'e4a819ce90ed': KRALJIC,
    '0231e3760de8': PARTIES_MATRICE,
    '61cf2858cfab': DOUBLE_IRLANDAIS,
    'b90464fcb3d1': ARBRE_STOCKS,
    'eb1bc8a5daee': _circuit(),
    '4aa274fcf8d6': _anneaux(),
}


def _mini(src):
    """Petits profils de gain du tableau 4.4 : SVG en ligne, nets à toute taille."""
    m = re.search(r'\\draw\[thick\]\s*((?:\([-\d.]+,[-\d.]+\)\s*(?:--\s*)?)+);', src)
    a = re.search(r'\\draw\[->\]\s*\(([-\d.]+),0\)\s*--\s*\(([-\d.]+),0\)', src)
    if not m or not a:
        return None
    pts = [tuple(map(float, q)) for q in re.findall(r'\(([-\d.]+),([-\d.]+)\)', m.group(1))]
    x0, x1 = float(a.group(1)), float(a.group(2))
    w, h, sx, sy = 84, 34, 84 / (x1 - x0), 13
    X = lambda x: (x - x0) * sx
    Y = lambda y: 17 - y * sy
    d = ' '.join(f'{"M" if i == 0 else "L"}{X(x):.1f} {Y(y):.1f}' for i, (x, y) in enumerate(pts))
    return (f'<svg class="gc-mini" viewBox="0 0 {w} {h}" width="{w}" height="{h}" aria-hidden="true">'
            f'<line x1="0" y1="17" x2="{w}" y2="17" class="gcm-axe"/><path d="{d}" class="gcm-p"/></svg>')


_SOURCES = None


def _sources():
    global _SOURCES
    if _SOURCES is None:
        try:
            _SOURCES = json.load(open(os.path.join(ICI, 'travail', 'dessins.json'), encoding='utf-8'))
        except OSError:
            _SOURCES = {}
    return _SOURCES


# ---------------------------------------------------------------- tableau périodique des actifs financiers (d'après le tableau HTML de l'auteur)

_AF_CLASSES = [  # (clé, libellé d'en-tête, libellé long, couleur de base, première ligne occupée)
    ('dev', 'Devises', 'Devises et liquidités', '#E6D5E6', 0),
    ('rf', 'Revenu fixe', 'Revenu fixe', '#B8B8D6', 1),
    ('act', 'Actions', 'Actions', '#6BA3C4', 2),
    ('ps', 'Produits<br>structurés', 'Produits structurés', '#8CB8D6', 2),
    ('ci', 'Capital-<br>investissement', 'Capital-investissement', '#7BAF8F', 2),
    ('imm', 'Immobilier', 'Immobilier', '#8FA877', 2),
    ('inf', 'Infrastructure', 'Infrastructure', '#D4D47A', 2),
    ('mp', 'Matières<br>premières', 'Matières premières', '#C4A864', 1),
    ('col', 'Objets de<br>collection', 'Objets de collection', '#C89696', 0),
]
# (colonne, ligne, symbole, nom, niveau de risque ou None)
_AF = [
    (0, 0, 'Cash', 'Dépôts', 1), (8, 0, 'Art', 'Art', None),
    (0, 1, 'ÉHR', 'Épargne haut rendement', 1), (1, 1, 'OÉ', 'Obligations d’épargne', 5), (7, 1, 'Au', 'Or', 75), (8, 1, 'Coin', 'Pièces rares', None),
    (0, 2, 'CeD', 'Certificat de dépôt', 1), (1, 2, 'BT', 'Bons du Trésor', 5), (2, 2, 'AO', 'Actions ordinaires', 74), (3, 2, 'DStr', 'Dépôts structurés', None),
    (4, 2, 'Imm', 'Fonds immobiliers', 91), (5, 2, 'Ind', 'Industriel', 67), (6, 2, 'Eau', 'Eau', 86), (7, 2, 'Ag', 'Argent', 96), (8, 2, 'Tmb', 'Timbres', None),
    (0, 3, 'MM', 'Marché monétaire', 1), (1, 3, 'OM', 'Obligations municipales', 29), (2, 3, 'FA', 'Fonds actions', 74), (3, 3, 'PLT', 'Produits liés au taux', None),
    (4, 3, 'LBO', 'Fonds LBO', 94), (5, 3, 'Res', 'Résidentiel', 90), (6, 3, 'Enr', 'Énergie', 93), (7, 3, 'Oil', 'Pétrole brut', 98), (8, 3, 'Mtr', 'Montres', None),
    (0, 4, 'BTCT', 'Bons du Trésor CT', 5), (1, 4, 'OE', 'Obligations d’entreprise', 37), (2, 4, 'AD', 'Actions à dividendes', 80), (3, 4, 'PLA', 'Produits liés aux actions', None),
    (4, 4, 'VC', 'Capital-risque', None), (5, 4, 'Com', 'Commercial', 91), (6, 4, 'Rte', 'Routes', None), (7, 4, 'Gaz', 'Gaz naturel', 99), (8, 4, 'Vin', 'Vins rares', None),
    (0, 5, 'FX', 'Devises étrangères', None), (1, 5, 'RF', 'Rentes fixes', None), (2, 5, 'APr', 'Actions privilégiées', 88), (3, 5, 'PLC', 'Produits liés au crédit', None),
    (4, 5, 'FdF', 'Fonds de fonds', None), (5, 5, 'REIT', 'SIIC', 91), (6, 5, 'Air', 'Aéroports', None), (7, 5, 'Blé', 'Blé', 99), (8, 5, 'Auto', 'Voitures de collection', None),
    (0, 6, 'Cry', 'Crypto­monnaies', 99), (1, 6, 'Junk', 'Obligations pourries', 57), (2, 6, 'ATr', 'Actions de trésorerie', None), (3, 6, 'PLM', 'Produits liés au marché', None),
    (4, 6, 'Mezz', 'Capital mezzanine', None), (5, 6, 'Terr', 'Terrain nu', None), (6, 6, 'Rail', 'Chemins de fer', None), (7, 6, 'Maïs', 'Maïs', 99), (8, 6, 'Uma', 'Chevaux de course', None),
]


def _teinte(hexa, r):
    """Teinte de la ligne r (0 à 6) : plus claire en haut, plus foncée en bas, comme le dégradé de luminosité du tableau d'origine."""
    c = [int(hexa[i:i + 2], 16) for i in (1, 3, 5)]
    f = 1.15 - 0.05 * r
    if f >= 1:
        c = [round(x + (255 - x) * (f - 1) / 0.6) for x in c]
    else:
        c = [round(x * (1 - (1 - f) * 0.9)) for x in c]
    return '#%02X%02X%02X' % tuple(max(0, min(255, x)) for x in c)


def _actifs():
    h = ['<div class="taf" role="group" aria-label="Tableau périodique des actifs financiers">',
         '<div class="taf-defil"><div class="taf-cadre"><div class="taf-risque" aria-hidden="true"><span>Moins risqué</span><span class="taf-fl">↓</span><span>Plus risqué</span></div>',
         '<div class="taf-grille">']
    for k, (cle, ent, long_, coul, r0) in enumerate(_AF_CLASSES):
        h.append(f'<button type="button" class="taf-ent" data-c="{cle}" style="grid-column:{k + 1};grid-row:{r0 + 1}" aria-pressed="false">{ent}</button>')
    for col, lig, sym, nom, risque in _AF:
        cle, ent, long_, coul, r0 = _AF_CLASSES[col]
        rq = f'<span class="taf-n">{risque}</span>' if risque is not None else ''
        nom_ = nom.replace('­', '')
        lab = f'{nom_} ({long_}) : ' + (f'niveau de risque {risque} sur 99' if risque is not None else 'niveau de risque non renseigné')
        h.append(f'<div class="taf-c" tabindex="0" role="img" aria-label="{lab}" data-c="{cle}" data-nom="{nom_}" data-classe="{long_}" data-r="{"" if risque is None else risque}" data-liq="{col + 1}" '
                 f'style="grid-column:{col + 1};grid-row:{lig + 2};background:{_teinte(coul, lig)};border-width:{1.5 + 0.375 * col:.2f}px">{rq}<span class="taf-s">{sym}</span><span class="taf-nm">{nom}</span></div>')
    h.append('</div></div>')
    h.append('<div class="taf-liq" aria-hidden="true"><span>Liquidité élevée</span><span class="taf-fl">→</span><span>Illiquidité croissante</span></div></div>')
    h.append('<p class="taf-note">Le nombre indique le niveau de risque, de 1 à 99 ; la teinte fonce à mesure que le risque augmente, de haut en bas, et la bordure s’épaissit à mesure que la liquidité diminue, de gauche à droite. Survolez une case pour la détailler, cliquez sur une catégorie pour l’isoler.</p>')
    h.append('</div>')
    return ''.join(h)


# figures du cours fournies en image (captures de graphiques) redessinées en graphiques interactifs : nom du fichier -> graphique
IMAGES = {
    'taux_20251231': ('tauxEtat', {
        'mat': [1, 2, 3, 5, 7, 10, 15, 20, 25, 30], 'y0': 2, 'y1': 5.5,
        'courbes': [
            {'d': '29 décembre 2023', 'an': '2023', 'taux': [3.35, 2.33, 2.27, 2.22, 2.29, 2.54, 2.79, 2.96, 3.00, 3.06],
             'c': 'L’extrémité courte est inversée : emprunter à un an coûte plus cher qu’à dix ans, car les investisseurs attendent une baisse des taux directeurs.'},
            {'d': '31 décembre 2024', 'an': '2024', 'taux': [2.35, 2.30, 2.43, 2.69, 2.91, 3.21, 3.47, 3.56, 3.64, 3.73],
             'c': 'Les taux directeurs ont commencé à baisser : le taux à un an a perdu un point, tandis que les taux longs ont monté. La courbe redevient croissante à partir de deux ans.'},
            {'d': '31 décembre 2025', 'an': '2025', 'taux': [2.14, 2.29, 2.46, 2.81, 3.14, 3.56, 3.96, 4.17, 4.36, 4.46],
             'c': 'C’est la courbe la plus pentue des quatre : les taux courts restent bas, les taux longs continuent de monter.'},
            {'d': '21 décembre 2026', 'an': '2026', 'taux': [3.303, 3.421, 3.559, 3.886, 4.193, 4.539, 4.915, 5.100, 5.148, 5.260],
             'c': 'Après trois relèvements des taux directeurs en 2026, toute la courbe s’est déplacée vers le haut d’environ un point, un peu plus aux échéances courtes.'}],
        'aria': 'Courbe des taux de l’État français fin 2023, fin 2024, fin 2025 et le 21 décembre 2026',
        'note': 'Taux publiés par la Banque de France ; entre deux maturités publiées, la courbe est interpolée. Le dernier jour coté de 2023 est le 29 décembre.'}),
    'actifs_financiers': ('__html__', None),
    'candle': ('bougies', {}),
    'gartner': ('hype', {
        'phases': [
            {'nom': 'Lancement technologique', 'court': ['Lancement', 'technologique'], 'fin': 1.6,
             'desc': 'Une percée technique ou une démonstration attire l’attention ; il n’existe encore ni produit utilisable ni preuve de rentabilité.'},
            {'nom': 'Pic des attentes exagérées', 'court': ['Pic des attentes', 'exagérées'], 'fin': 3.4,
             'desc': 'La publicité des premiers succès suscite un emballement : les attentes dépassent largement ce que la technologie peut livrer à court terme.'},
            {'nom': 'Creux de la désillusion', 'court': ['Creux de la', 'désillusion'], 'fin': 5.0,
             'desc': 'Les expériences déçoivent, l’intérêt retombe, les fournisseurs se concentrent ou disparaissent ; l’investissement ne se poursuit que si les survivants améliorent leur offre.'},
            {'nom': 'Pente de l’illumination', 'court': ['Pente de', 'l’illumination'], 'fin': 7.3,
             'desc': 'Les usages rentables se précisent, des produits de deuxième et de troisième génération apparaissent et les entreprises prudentes lancent des projets pilotes.'},
            {'nom': 'Plateau de productivité', 'court': ['Plateau de', 'productivité'], 'fin': 10,
             'desc': 'L’adoption se généralise : les critères de viabilité sont clairs et la technologie s’intègre aux pratiques courantes.'}],
        'jalons': [
            [0.15, 'Recherche et développement'],
            [0.55, 'Première levée de fonds des jeunes pousses'],
            [0.95, 'Produits de première génération, chers et demandant beaucoup de personnalisation'],
            [1.3, 'Les premiers adoptants commencent à investir'],
            [1.65, 'Le battage médiatique commence'],
            [2.05, 'Prolifération des fournisseurs'],
            [2.8, 'L’activité dépasse le cercle des premiers adoptants'],
            [3.2, 'La presse négative apparaît'],
            [3.6, 'Consolidation des fournisseurs et faillites'],
            [3.95, 'Deuxième et troisième tours de financement en capital-risque'],
            [4.2, 'Produits de deuxième génération, premiers services associés'],
            [4.85, 'Moins de 5 % du public potentiel a pleinement adopté l’innovation'],
            [5.6, 'Produits de troisième génération, prêts à l’emploi, suites de produits'],
            [6.4, 'Les méthodes et les bonnes pratiques se diffusent'],
            [7.6, 'Début de la forte croissance : 20 à 30 % du public potentiel a adopté l’innovation']],
        'ia': {'t': 4.5, 'texte': 'IA générative (Gartner, juin 2025)'}}),
}
IMG_COURS = re.compile(r'<img\b[^>]*\bsrc="[^"]*assets/img/cours/([^"/]+)\.webp"[^>]*/?>')


IMG = re.compile(r'<img\b[^>]*\bsrc="[^"]*assets/img/dessins/([0-9a-f]{12})\.svg"[^>]*/?>')


def remplacer(h):
    """Remplace les images de dessins par les graphiques ; renvoie (html, utilise_le_js)."""
    js = False

    def rempl(m):
        nonlocal js
        cle = m.group(1)
        if cle in figures_tiers.DESSINS_HTML:
            js = True
            return figures_tiers.DESSINS_HTML[cle]()
        if cle in GRAPHES:
            js = True
            nom, params = GRAPHES[cle]
            return bloc_graphe(nom, params)
        if cle in SCHEMAS:
            if 'gd-circuit' in SCHEMAS[cle]:
                js = True
            return SCHEMAS[cle]
        mini = _mini(_sources().get(cle, ''))
        if mini:
            return mini
        return m.group(0)
    h = IMG.sub(rempl, h)

    def rempl_img(m):
        nonlocal js
        if m.group(1) in figures_tiers.IMAGES_HTML:
            js = True
            return figures_tiers.IMAGES_HTML[m.group(1)]()
        if m.group(1) in IMAGES:
            js = True
            nom, params = IMAGES[m.group(1)]
            if nom == '__html__':
                return {'actifs_financiers': _actifs}[m.group(1)]()
            return bloc_graphe(nom, params)
        return m.group(0)
    # figures placées par un marqueur @@GRAPHE-cle@@ (chapitres rédigés pour le site)
    from graphes_marques import MARQUES

    def rempl_marque(m):
        nonlocal js
        cle = m.group(1)
        if cle not in MARQUES:
            return m.group(0)
        js = True
        nom, params, legende = MARQUES[cle]
        return (f'<figure class="fig figure"><div class="figure-seule">{bloc_graphe(nom, params)}</div>'
                f'<figcaption><span class="fig-num">Figure interactive</span> {_h.escape(legende)}</figcaption></figure>')
    h = re.sub(r'<p[^>]*>\s*@@GRAPHE-([a-z0-9-]+)@@\s*</p>', rempl_marque, h)
    noms = '|'.join(re.escape(k) for k in list(IMAGES) + list(figures_tiers.IMAGES_HTML))
    h = re.sub(r'<p>\s*(<img\b[^>]*assets/img/cours/(?:' + noms + r')\.webp"[^>]*/?>)\s*</p>', r'\1', h)
    h = IMG_COURS.sub(rempl_img, h)

    def rempl_eco(m):
        nonlocal js
        n = int(m.group(1))
        if n not in figures_tiers.ECO_HTML:
            return m.group(0)
        js = True
        return figures_tiers.ECO_HTML[n]()
    h = re.sub(r'<p(?: class="illustration")?>\s*(<img\b[^>]*assets/img/eco/latex-\d+\.svg"[^>]*/?>)\s*</p>', r'\1', h)
    h = figures_tiers.IMG_ECO.sub(rempl_eco, h)
    # diagrammes sagittaux présentés par paires (application qui a la propriété, application qui ne l'a pas)
    sag = r'<div class="gd-tiers gt-sag">.*?</svg></div>'
    h = re.sub(f'({sag})\\s*({sag})', r'<div class="gt-paire">\1\2</div>', h, flags=re.S)
    return h, js

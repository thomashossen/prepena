r"""Étape C, chapitres 3, 4 et 6 : figures interactives (22 décembre 2026).

Placées après ORDRE et FUSIONS (etoffage_56), qui numérotent les blocs de chaque partie. Positions possibles :
('prop', début du titre) : après la démonstration de la proposition et le paragraphe de texte qui la suit ;
('avant', ancre) : juste avant ce passage ; 'fin' : à la fin de la partie.
"""
import re

PLACES = [
    ('3.1.2.1', 'Utilité marginale', ('prop', 'Le taux marginal de substitution'), 'preferences'),
    ('3.1.3.1', 'La fonction de production', 'fin', 'productivite-marginale'),
    ('3.2.1.3', 'Prix plafonds', ('prop', 'Le coût du rationnement'), 'prix-plafond'),
    ('3.2.3.1', 'Un bien non stockable', ('prop', 'Ordre de mérite'), 'ordre-de-merite'),
    ('3.2.3.3', 'Marchés bifaces', ('prop', "Tarification d'une plateforme"), 'marche-biface'),
    ('3.3.1.2', 'La condition de Samuelson', ('prop', 'Contributions volontaires'), 'samuelson'),
    ('3.3.1.2', 'La tragédie', ('prop', 'Surexploitation'), 'biens-communs'),
    ('3.3.1.3', 'Le changement climatique', ('prop', 'Règle de Ramsey'), 'cout-social-carbone'),
    ('3.3.1.3', 'Le marché européen', ('prop', "Efficacité d'un marché"), 'marche-de-permis'),
    ('3.3.2.2', 'Le marché des voitures', ('prop', 'Le marché des citrons'), 'marche-des-citrons'),
    ('3.3.2.2', 'Le signal', ('prop', 'Équilibres séparateurs'), 'signal-spence'),
    ('3.3.3.1', 'Le monopole naturel', ('prop', 'Monopole naturel et'), 'monopole-naturel'),
    ('3.4.2.2', 'Le modèle de Bertrand', 'fin', 'oligopole'),
    ('3.4.3.2', 'Le contrôle des concentrations', ('prop', 'Profitabilité'), 'fusion'),
    ('3.4.3.2', 'Les restrictions verticales', ('prop', 'Double marginalisation'), 'double-marge'),
    ('4.1.1.2', 'L’analyse keynésienne', ('prop', 'Demande de monnaie de transaction'), 'baumol-tobin'),
    ('4.1.1.3', 'Multiplicateur', ('avant', 'En revanche, la théorie du diviseur monétaire'), 'multiplicateur-credit'),
    ('4.1.2.2', 'Le retour de l’inflation', ('avant', '\\medskip\n\\begin{focus}\n\\textbf{Le pilotage des taux'), 'taux-bce'),
    ('4.1.2.3', 'Banques et accords', ('avant', '\\begin{focus}\n\\textbf{\\og\\myind{Bâle IV}'), 'solvabilite-bancaire'),
    ('4.1.3.1', 'Le choix d’investissement', ('avant', '\\begin{exercice}\\label{inv-exo}'), 'van-tri'),
    ('4.1.3.3', 'Tableau d’amortissement pour un emprunt à annuités', ('prop', 'Emprunt à annuités constantes'), 'annuites-constantes'),
    ('4.2.2.1', 'Prix, duration', ('prop', 'Duration, sensibilité'), 'prix-obligation'),
    ('4.2.2.1', 'Le financement obligataire', ('avant', '\\begin{focus}\n\\textbf{La crise de la dette souveraine'), 'taux-dix-ans-pays'),   # 23 décembre 2026
    ('4.2.2.2', 'Déterminer la juste valeur', ('avant', '\\begin{exercice}\\label{gor-sha-exo}'), 'gordon-shapiro'),
    ('4.2.2.3', 'Diversification des risques', ('avant', "À l'échelle mondiale, les principaux marchés organisés"), 'diversification'),
    ('4.2.3.1', 'Exposition au risque', ('avant', "Du point de vue de l'investisseur individuel"), 'couverture-change'),
    ('4.2.3.3', 'L’état du marché immobilier', ('avant', "\\begin{focus}\n\\textbf{L'indice de référence des loyers"), 'capacite-emprunt'),
    ('4.3.1.2', 'Le modèle de Black', ('prop', 'La formule de Black'), 'black-scholes'),
    ('4.3.2.1', 'Les contrats à terme classiques', ('avant', '\\begin{exercice}\\label{margin-exo}'), 'appels-de-marge'),
    ('4.3.2.2', "Les \\emph{swaps} de taux", ('avant', '\\begin{exercice}\\label{irs-exo}'), 'swap-de-taux'),
    ('4.3.2.3', 'Quelques mots sur les produits', 'fin', 'tranches-de-titrisation'),
    ('4.3.3.1', 'Définition, origine', ('avant', '\\begin{focus}\n\\textbf{Les \\myind{fonds de fonds}'), 'frais-de-gestion'),
    ('4.4.1.2', 'La preuve de travail', ('prop', "Probabilité de rattrapage"), 'attaque-blockchain'),
    ('4.4.2.3', 'Le fonctionnement des DEX', ('avant', "L’utilisation d'un \\textbf{portefeuille}"), 'piscine-de-liquidite'),
    ('5.1.1.1', 'Les trois approches', ('avant', '\\begin{exercice}\\label{pib-compo-exo}'), 'trois-approches-pib'),   # 23 décembre 2026
    ('6.1.1.1', 'La seconde mondialisation', 'fin', 'ouverture-commerciale'),
    ('6.1.1.2', 'Les chaînes de valeur', ('prop', 'Amplification'), 'droits-en-chaine'),
    ('6.1.3.2', 'Le modèle de Melitz', ('prop', 'Seuils de productivité'), 'melitz'),
    ('6.1.3.3', 'L’équation de gravité', ('prop', 'Équation de gravité'), 'gravite'),
    ('6.2.1.1', 'Le grand pays', ('prop', 'Droit de douane optimal'), 'droit-optimal'),
    ('6.2.3.1', 'Création et détournement', ('prop', 'Union douanière'), 'union-douaniere'),
    ('6.3.1.1', 'La position extérieure', ('prop', 'Dynamique et stabilisation'), 'position-exterieure'),
    ('6.3.1.2', 'La parité des pouvoirs', ('prop', 'Effet Balassa'), 'balassa-samuelson'),
    ('6.3.1.3', 'La condition de Marshall', ('prop', 'Condition de Marshall'), 'marshall-lerner'),
    ('6.3.2.2', 'Le triangle', ('prop', "Triangle d'incompatibilité"), 'triangle-incompatibilite'),   # numéro avant l'inversion de 6.3.2 et 6.3.3
    ('6.4.1.1', 'Les crises de première', ('prop', "Date de l'attaque"), 'attaque-speculative'),
    ('6.4.1.1', 'Les crises de deuxième', ('prop', 'Crise autoréalisatrice'), 'crise-autorealisatrice'),
    ('6.4.2.1', 'Mesurer le développement', ('avant', 'Les rapports récents du PNUD'), 'pauvrete-monde'),
    ('6.4.2.1', 'Migrations et chômage', ('prop', 'Équilibre de Harris'), 'harris-todaro'),
    ('6.4.2.2', 'La grande poussée', ('prop', 'Grande poussée'), 'grande-poussee'),
    ('6.4.3.1', 'La dynamique de la dette', ('prop', 'Dynamique de la dette'), 'dette-en-devises'),
    ('6.4.3.2', 'Les envois de fonds', 'fin', 'flux-developpement'),
    ('6.4.3.3', 'Le syndrome hollandais', ('prop', 'Effet dépense'), 'syndrome-hollandais'),
]

import courbe_pays

PHRASES = [   # phrases qui introduisent les séries observées, ajoutées à la fin du paragraphe voisin
    ('4.1.2.2', "rendant l'accès au crédit plus coûteux pour les ménages et les entreprises.",
     r" La figure suivante retrace les trois taux directeurs depuis la création de l'euro, d'après la \cite{BCE2026TauxDirecteurs}: négatif de juin~2014 à juillet~2022, le taux de dépôt a ensuite augmenté de 4.5~points en quatorze mois, la hausse la plus rapide de son histoire."),
    ('4.2.2.1', "sans alourdir encore davantage la charge de la dette.", '\n\n' + courbe_pays.TEXTE),   # quatrième paragraphe, avant la figure 4.10
    ('6.1.1.1', "étudié à la fin de cette sous-section.",
     r" La figure suivante montre que ce mouvement n'a pas la même ampleur partout: d'après la \cite{BanqueMondiale2026WDI}, les échanges représentent 68~\%{} du PIB en France en 2024 et 25~\%{} aux États-Unis, alors qu'en Chine ils sont revenus de 64~\%{} en 2006 à 38~\%."),
    ('6.4.2.1', "explique l'essentiel de son recul.",
     r" D'après la \cite{BanqueMondiale2026Seuil}, dont la figure suivante reprend la série, la part de la population mondiale sous ce seuil est passée de 43.4~\%{} en 1990 à 11.1~\%{} en 2018; elle ne diminue presque plus depuis, avec 10.1~\%{} en 2024."),
    ('6.4.3.2', "que les statistiques et la surveillance financière saisissent mal.",
     r" La figure suivante replace ces envois parmi les autres ressources extérieures: selon la série de la \cite{BanqueMondiale2026Envois}, un peu inférieure à celle du FIDA, ils ont dépassé l'aide publique en 1997 et les investissements directs en 2022."),
]


def _apres_proposition(x, titre):
    debuts = [m for m in re.finditer(r'\\begin\{proposition\}\[', x) if x[m.end():].startswith(titre)]
    if len(debuts) != 1:
        raise ValueError(f'proposition « {titre} » trouvée {len(debuts)} fois')
    i = x.index('\\end{proposition}', debuts[0].end()) + len('\\end{proposition}')
    suite = re.match(r'\s*\\begin\{proof\}', x[i:])
    if suite:
        i = x.index('\\end{proof}', i) + len('\\end{proof}')
    m = re.match(r'(?:\s|\\medskip|\\noindent)*', x[i:])
    j = i + m.end()
    if j < len(x) and not x.startswith('\\begin', j) and not x.startswith('@@', j):   # paragraphe de texte qui commente le résultat
        n = x.find('\n\n', j)
        i = len(x.rstrip()) if n < 0 else n
        if x[j:i].count('\\begin{') != x[j:i].count('\\end{'):
            i = j
    return i


def placer(pages):
    erreurs = []
    for pid, ancien, ajout in PHRASES:
        cibles = [p for p in pages[pid]['parties'] if p[1].count(ancien) == 1]
        if len(cibles) != 1:
            erreurs.append(f'fragment trouvé {len(cibles)} fois en {pid} : {ancien[:60]}')
            continue
        cibles[0][1] = cibles[0][1].replace(ancien, ancien + ajout)
    for pid, debut, position, clef in PLACES:
        cibles = [p for p in pages[pid]['parties'] if p[0].startswith(debut)]
        if len(cibles) != 1:
            erreurs.append(f"partie « {debut} » trouvée {len(cibles)} fois en {pid} : {[p[0][:50] for p in pages[pid]['parties']]}")
            continue
        p, marque = cibles[0], f'@@GRAPHE-{clef}@@'
        x = p[1]
        if position == 'fin':
            k = x.find('\\begin{retenir}')   # « À retenir » reste toujours en dernier
            p[1] = x.rstrip() + '\n\n' + marque + '\n' if k < 0 else x[:k].rstrip() + '\n\n' + marque + '\n\n' + x[k:]
            continue
        if position[0] == 'prop':
            try:
                i = _apres_proposition(x, position[1])
            except ValueError as e:
                titres = re.findall(r'begin.proposition.\[([^\]]{0,60})', x)
                erreurs.append(f'{e} en {pid} « {debut} » {titres}')
                continue
        else:
            if x.count(position[1]) != 1:
                erreurs.append(f'ancre « {position[1][:70]} » trouvée {x.count(position[1])} fois en {pid} « {debut} »')
                continue
            i = x.index(position[1])
        p[1] = x[:i].rstrip() + '\n\n' + marque + '\n\n' + x[i:].lstrip('\n')
    if erreurs:
        raise ValueError('figures_ch346 : ' + ' || '.join(erreurs))

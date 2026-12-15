"""Copie des générateurs d'ecogest dans generateurs/, avec :
- l'adresse partageable (?n=…, ?seed=…, ?q=…, ?embed=1 ; numéro recopié dans l'adresse, hauteur transmise à la page) ;
- l'habillage aux couleurs du site (assets/css/generateur-theme.css) ;
- « N° » au lieu de « seed » dans l'interface."""
import os, re, shutil

ICI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
ECOGEST = os.environ.get('PREPENA_ECOGEST', '/home/claude/src/ecogest/ecogest-main')
ECONO = os.environ.get('PREPENA_ECO', '/home/claude/src/econometrie/econometrie-main')

# générateur -> (titre court, pages du cours où il est proposé)
GENERATEURS = {
    'cycl11': ('Agrégats monétaires et création monétaire', ['agreg-mon-exo']),
    'mcaf1': ('Choix d’investissement', ['inv-exo']),
    'mcaf6': ('Coût du capital et effet de levier', ['cmpc-exo']),
    'mcaf7': ('Valorisation par les flux de trésorerie actualisés', ['dcf-exo']),
    'mcaf2': ('Prêts bancaires : amortissement, annuités, différé', ['amor-const-exo']),
    'mcaf8': ('Coût de la dette à court terme', ['fin-forme-exo']),
    'mcaf3': ('Évaluation des actifs financiers', ['gor-sha-exo']),
    'mcaf5': ('Frontière efficiente et droite de marché des capitaux', ['fro-eff-exo']),
    'der2': ('Options : le modèle binomial', ['opt-bin-exo']),
    'der3': ('Options : le modèle de Black et Scholes', []),
    'der4': ('Stratégies de couverture optionnelle', []),
    'der5': ('Contrats à terme : futures, forwards et CFD', []),
    'der7': ('Les swaps', []),
    'cycl3': ('PIB nominal et PIB réel', ['pib-re-nom']),
    'cycl4': ('Contributions à la croissance', ['contr-exo']),
    'cycl5': ('Différentiels de taux de croissance', ['taux-crois-exo']),
    'cycl6': ('Courbe de Lorenz et indice de Gini', ['gini-exo']),
    'cycl2': ('Le modèle de Solow', ['solow-exo']),
    'cycl7': ('Crédibilité de la politique monétaire', ['cred-exo']),
    'cycl1': ('Le modèle IS/LM', ['islm-exo']),
    'cycl9': ('Le modèle AS/AD', ['asad-exo']),
    'cycl8': ('Arbitrage entre inflation et chômage', ['infl-exo']),
    'cycl10': ('Le rôle des anticipations', ['antici-exo']),
    'fin1': ('Soldes intermédiaires de gestion et capacité d’autofinancement', []),
    'fin2': ('Retraitements et valeur ajoutée', []),
    'fin3': ('Le bilan fonctionnel', []),
    'fin4': ('Équilibre financier et ratios', []),
    'fin5': ('Ratios et liquidité', []),
    'fin6': ('Le tableau de financement', []),
    'fin7': ('Le plan de financement', []),
    'fin8': ('Le tableau des flux de trésorerie', []),
    'fin9': ('Emprunt ou crédit-bail', []),
    'gest1': ('Le résultat différentiel', []),
    'gest2': ('Le seuil de rentabilité', []),
    'gest3': ('Le coût marginal', []),
    'gest4': ('L’imputation rationnelle des charges fixes', []),
    'gest5': ('La gestion des stocks', []),
    'gest6': ('Le choix de la structure juridique', []),
    'gest7': ('Le budget de trésorerie', []),
    'gest8': ('Les centres d’analyse', []),
}
# placement par page pour les générateurs sans exercice du LaTeX correspondant (titre de page -> générateurs)
PAR_PAGE = {
    "Décision d'achats et coûts de stockage": ['gest5'],
    "L'analyse du compte de résultat et les SIG": ['fin1', 'fin2'],
    "L'analyse du bilan": ['fin3', 'fin4', 'fin5'],
    "Quelques mots sur la comptabilité de gestion": ['gest1', 'gest2', 'gest3', 'gest4', 'gest8'],
    "La fonction comptable et financière dans l'entreprise": ['fin6', 'fin7', 'fin8', 'gest7'],
    "Le statut des entreprises": ['gest6'],
    "Les crédits indivis": ['fin9'],
    "Détermination du prix d'une option européenne": ['der3'],
    "Stratégies de couverture optionnelle": ['der4'],
    "L'engagement directionnel ferme: \\emph{futures} et \\emph{forwards}": ['der5'],
    "L'échange de flux continus: les \\emph{swaps}": ['der7'],
}


def bloc_v3():
    src = open(os.path.join(ECONO, 'generateurs', 'econ1.html'), encoding='utf-8').read()
    a = src.index('/* ==========================================================================\n   Adresse partageable')
    b = src.index('</script>', a)
    js = src[a:b]
    js = js.replace("var seed = P.get('seed');", "var seed = P.get('n') || P.get('seed');")
    js = js.replace("if (u.searchParams.get('seed') === s) return;\n    u.searchParams.set('seed', s);",
                    "if (u.searchParams.get('n') === s) return;\n    u.searchParams.delete('seed');\n    u.searchParams.set('n', s);")
    return js


CSS_EMBED = """
html.kit-embed header .header-top, html.kit-embed header h1, html.kit-embed header .subtitle { display: none !important; }
html.kit-embed header { padding-top: 1rem !important; }
html.kit-embed body { min-height: 0 !important; }
.kit-focus { outline: 2px solid #8A1E2C; outline-offset: 6px; }
"""


def theme_css():
    src = open(os.path.join(ECONO, 'assets/css/generateur-theme.css'), encoding='utf-8').read()
    rep = [('@import url(site-fonts.css);', '@import url(polices.css);'),
           ('%232448c7', '%238A1E2C'), ('#2448c7', '#8A1E2C'), ('#16318f', '#5E1320'), ('#eef2fd', '#EFE6DA'),
           ('#16181d', '#1D1B18'), ('#5f6573', '#5E584F'), ('#8a8f9b', '#8A8377'), ('#e7e9ee', '#D9D2C3'), ('#eceef2', '#D9D2C3'),
           ('#d6d9e0', '#CFC6B4'), ('#f6f7f9', '#F1EBDF'), ('#b3261e', '#A3271B'), ("'Source Serif 4'", "'Literata'"), ("'Inter'", "'Public Sans'"),
           ('background: #fff !important', 'background: #F8F5EE !important'), ('--cream: #ffffff', '--cream: #F8F5EE'),
           ('border-radius: 8px', 'border-radius: 0'), ('border-radius: 14px', 'border-radius: 0'), ('border-radius: 10px', 'border-radius: 0')]
    for a, b in rep:
        src = src.replace(a, b)
    return src


def polices_css():
    s = open(os.path.join(SITE, 'assets/css/site.css'), encoding='utf-8').read()
    return '\n'.join(l for l in s.split('\n') if l.startswith('@font-face')) + '\n'


def copier():
    out = os.path.join(SITE, 'generateurs')
    os.makedirs(out, exist_ok=True)
    js = bloc_v3()
    open(os.path.join(SITE, 'assets/css/generateur-theme.css'), 'w', encoding='utf-8').write(theme_css())
    open(os.path.join(SITE, 'assets/css/polices.css'), 'w', encoding='utf-8').write(polices_css())
    for code in GENERATEURS:
        s = open(os.path.join(ECOGEST, code + '.html'), encoding='utf-8').read()
        if 'Adresse partageable' not in s:
            s = s.replace('<!-- KIT2:JS:END -->', '<script>\n' + js + '</script>\n<!-- KIT2:JS:END -->', 1)
        s = s.replace('</head>', f'<style>{CSS_EMBED}</style>\n<link rel="stylesheet" href="../assets/css/generateur-theme.css">\n</head>', 1)
        for a, b in [('Seed de reproductibilité', 'N° de l’énoncé'), ('Seed active :', 'N° :'), ('Seed active', 'N°'), ('>Seed<', '>N°<'),
                     ('Reproducibility seed', 'Problem no.'), ('Active seed:', 'No.:')]:
            s = s.replace(a, b)
        open(os.path.join(out, code + '.html'), 'w', encoding='utf-8').write(s)
    return GENERATEURS, PAR_PAGE


if __name__ == '__main__':
    copier()
    print(len(GENERATEURS), 'générateurs copiés')

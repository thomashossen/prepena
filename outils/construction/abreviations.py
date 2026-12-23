"""Pas d'abréviations dans le texte du site (demande de l'auteur, 20 décembre 2026, 1 h 13 :
« Dans tout le site, vérifie l'absence d'abréviations. Par exemple je veux pas Md€ mais milliards d'euros »).

Passe appliquée aux pages produites (HTML), aux données JavaScript et aux index de recherche, après la construction :
- montants : Md€, Mds €, Md$, M€, M$, « milliards USD », « 51 USD le baril » → milliards d'euros, millions de dollars… ;
  « milliard » au singulier sous 2 (1,5 milliard d'euros) ;
- quantités : Mt (CO2 éq) → millions de tonnes (d'équivalent CO2) ; Md m3 → milliards de mètres cubes ;
- abréviations latines ou de commodité : cf. → voir ; i.e. → c'est-à-dire ; resp. → respectivement ; p.p. → points de
  pourcentage ; s. d. → sans date ; et suiv. → et suivantes ; scol. → scolarisation ; hab. → habitant ; min. → minimum ;
  v. 1300 → vers 1300 ; av. J.-C. → avant l’ère chrétienne ; de M. / de Mme → de Monsieur / de Madame ; T4 2007 → quatrième
  trimestre 2007, au S2 → au second semestre.
Restent, par choix éditorial : « et al. » (règle APA du site), les conventions des notices (p., vol., chap., dir., éd.),
« n° » des textes officiels, les symboles d'unités (%, €, kWh, MWh, TWh, GW, km) et les codes de devises dans les
formules et les paires de devises (EUR/USD), ainsi que les noms propres (USDT, USDC, Mt. Gox, St. Louis).
Les adresses et les attributs HTML ne sont pas touchés : la passe ne travaille que sur le texte hors balises."""
import glob
import os
import re

ESP = r"(?:\s|&nbsp;|\u00a0|\u202f|&#8239;)"
NB = '\u00a0'
NUM = r"(?<![\d,.])(?<!\\u)(?<!\\u00a)([−\-+]?\d{1,3}(?:(?:\u00a0|\u202f| |&nbsp;|&#8239;)\d{3})+(?:,\d+)?|[−\-+]?\d+(?:,\d+)?)"


def _valeur(n):
    t = re.sub(r"[^\d,]", '', n).replace(',', '.')
    try:
        return float(t)
    except ValueError:
        return 2.0


def _mot(n, sing, plur):
    return sing if _valeur(n) < 2 else plur


DEV = {'€': 'd’euros', '$': 'de dollars', 'USD': 'de dollars'}


def _montant(m):
    n, unite, dev = m.group(1), m.group(2), m.group(3)
    base = ('milliard', 'milliards') if unite.startswith('Md') else ('million', 'millions')
    return f"{n}{NB}{_mot(n, *base)} {DEV.get(dev, 'd’euros')}"


REGLES = [
    # montants précédés d'un nombre : 3 000 Md€, 8,1 Mds €, 1 600 Md$, 250 M€, 300 M$
    (re.compile(NUM + ESP + r"*(Mds?|M)" + ESP + r"*(€|\$)(?![\w])"), _montant),
    (re.compile(NUM + ESP + r"*(Mds?|Md)" + ESP + r"+(?:d[’']euros)"), lambda m: f"{m.group(1)}{NB}{_mot(m.group(1), 'milliard', 'milliards')} d’euros"),
    # libellés sans nombre : (en Md$), (M$), « Md€ » dans une étiquette de graphique
    (re.compile(r"\((?:en" + ESP + r")?Mds?" + ESP + r"?€\)"), '(en milliards d’euros)'),
    (re.compile(r"\((?:en" + ESP + r")?Mds?" + ESP + r"?\$\)"), '(en milliards de dollars)'),
    (re.compile(r"\((?:en" + ESP + r")?M" + ESP + r"?€\)"), '(en millions d’euros)'),
    (re.compile(r"\((?:en" + ESP + r")?M" + ESP + r"?\$\)"), '(en millions de dollars)'),
    (re.compile(r"(?<![\w$])Mds?" + ESP + r"?€(?![\w])"), 'milliards d’euros'),
    (re.compile(r"(?<![\w$])Md\$(?![\w])"), 'milliards de dollars'),
    (re.compile(r"(?<=[\s>(\"'])M€(?![\w])"), 'millions d’euros'),
    # dollars écrits en code ISO dans le texte
    (re.compile(r"\b(milliards?|millions?)" + ESP + r"+USD\b"), r"\1 de dollars"),
    (re.compile(NUM + ESP + r"+USD\b(?![/\w])"), lambda m: f"{m.group(1)}{NB}dollars"),
    (re.compile(r"\bIRS en USD\b"), 'IRS en dollars'),
    # quantités physiques
    (re.compile(NUM + ESP + r"*Mt" + ESP + r"*CO(?:2|<sub>2</sub>|₂)" + ESP + r"*éq\.?"), lambda m: f"{m.group(1)}{NB}{_mot(m.group(1), 'million', 'millions')} de tonnes d’équivalent CO<sub>2</sub>"),
    (re.compile(NUM + ESP + r"*Mt(?![\w.])"), lambda m: f"{m.group(1)}{NB}{_mot(m.group(1), 'million', 'millions')} de tonnes"),
    (re.compile(NUM + ESP + r"*Md" + ESP + r"*m(?:3|³|<sup>3</sup>)"), lambda m: f"{m.group(1)}{NB}{_mot(m.group(1), 'milliard', 'milliards')} de mètres cubes"),
    # abréviations de commodité
    (re.compile(r"\bcf\." + ESP), 'voir '),
    (re.compile(r"\bi\.\s?e\.(?=" + ESP + r"|,)"), 'c’est-à-dire'),
    (re.compile(r"\bresp\." + ESP), 'respectivement '),
    (re.compile(r"points de pourcentage" + ESP + r"*\(p\.\s?p\.\)"), 'points de pourcentage'),
    (re.compile(r"(?<![\w.])p\.\s?p\.(?=[\s,;.)])"), 'points de pourcentage'),
    (re.compile(r"\(s\.\s?d\.\)"), '(sans date)'),
    (re.compile(r"\bet suiv\."), 'et suivantes'),
    (re.compile(r"\bscol\."), 'scolarisation'),
    (re.compile(r"\bpar hab\."), 'par habitant'),
    (re.compile(r"\(PPA" + ESP + r"*\$" + ESP + r"*(\d{4})\)"), r"(PPA, dollars de \1)"),
    (re.compile(r"\(min\." + ESP + r"*ICC"), '(minimum ICC'),
    (re.compile(r"\bav\." + ESP + r"*J\.-C\."), 'avant l’ère chrétienne'),
    (re.compile(r"\bapr\." + ESP + r"*J\.-C\."), 'de l’ère chrétienne'),
    (re.compile(r"(?:(?<=[\s>\-–])|^)v\." + ESP + r"?(?=\d{3,4}(?:[-–\s]|$))"), 'vers '),
    (re.compile(r"\b(de|à)" + ESP + r"M\." + ESP + r"(?=[A-ZÉ][a-zé])"), r"\1 Monsieur "),
    (re.compile(r"\b(de|à)" + ESP + r"Mme" + ESP), r"\1 Madame "),
    (re.compile(r"période" + ESP + r"T4" + ESP + r"2007–T4" + ESP + r"2009"), 'période allant du quatrième trimestre 2007 au quatrième trimestre 2009'),
    (re.compile(r"\bau" + ESP + r"S2" + ESP + r"(\d{4})"), r"au second semestre \1"),
    (re.compile(r"\bau" + ESP + r"S1" + ESP + r"(\d{4})"), r"au premier semestre \1"),
]


def _texte(s):
    for r, rep in REGLES:
        s = r.sub(rep, s)
    return s


def corriger(t, html=True):
    """Applique les règles au texte situé hors des balises (HTML) ou à tout le contenu (données JavaScript, JSON)."""
    if not html:
        return _texte(t)
    morceaux = re.split(r'(<script\b.*?</script>|<style\b.*?</style>|<annotation\b.*?</annotation>|<[^>]+>)', t, flags=re.S)
    out = []
    for m in morceaux:
        if not m:
            continue
        if m.startswith('<script'):
            # données intégrées aux pages (générateurs, graphiques) : seules les chaînes de texte sont concernées
            out.append(re.sub(r"(['\"`])((?:(?!\1)[^\\]|\\.)*?)\1", lambda s: s.group(1) + _texte(s.group(2)) + s.group(1), m))
        elif m.startswith('<'):
            out.append(m)
        else:
            out.append(_texte(m))
    # abréviations en italique : <em>cf.</em>, <em>i.e.</em>
    s0 = None
    s = ''.join(out)
    s = re.sub(r"<(em|i)>cf\.</\1>", 'voir', s)
    s = re.sub(r"<(em|i)>i\.\s?e\.</\1>", 'c’est-à-dire', s)
    s = re.sub(r"<(em|i)>resp\.</\1>", 'respectivement', s)
    out = [s]
    # les règles qui portent sur des balises intérieures (CO<sub>2</sub>, m<sup>3</sup>) : second passage sur le texte brut
    s = ''.join(out)
    s = re.sub(NUM + ESP + r"*Mt" + ESP + r"*CO<sub>2</sub>" + ESP + r"*éq\.?", lambda m: f"{m.group(1)}{NB}{_mot(m.group(1), 'million', 'millions')} de tonnes d’équivalent CO<sub>2</sub>", s)
    s = re.sub(NUM + ESP + r"*Md" + ESP + r"*m<sup>3</sup>", lambda m: f"{m.group(1)}{NB}{_mot(m.group(1), 'milliard', 'milliards')} de mètres cubes", s)
    # CO2 : indice, hors des dessins, des titres d'onglet, des formules et des scripts (23 décembre 2026)
    s = ''.join(m if m.startswith('<') else re.sub(r'\bCO2\b', 'CO<sub>2</sub>', m)
                for m in re.split(r'(<svg\b.*?</svg>|<title\b.*?</title>|<option\b.*?</option>|<script\b.*?</script>|<style\b.*?</style>|<annotation\b.*?</annotation>|<[^>]+>)', s, flags=re.S) if m)
    return s


def tout(racine):
    racine = os.path.abspath(racine)
    fichiers = [f for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True)
                if '/outils/' not in f and '/vendor/' not in f and '/node_modules/' not in f and '/travail/' not in f]
    donnees = [f for f in glob.glob(os.path.join(racine, 'assets/js/*.js')) if not f.endswith('.min.js')]
    donnees += glob.glob(os.path.join(racine, 'assets/js/*.json')) + glob.glob(os.path.join(racine, 'assets/*.json'))
    modifies = []
    for f in fichiers + donnees:
        t = open(f, encoding='utf-8').read()
        u = corriger(t, html=f.endswith('.html')) if f.endswith('.html') else _donnees(t)
        if u != t:
            open(f, 'w', encoding='utf-8').write(u)
            modifies.append(f)
    print(len(modifies), 'fichiers corrigés pour les abréviations (Md€, M$, cf., resp., av. J.-C.…)')
    return modifies


def _donnees(t):
    """Fichiers JavaScript et JSON : seules les chaînes littérales sont modifiées, jamais le code."""
    return re.sub(r"(['\"`])((?:(?!\1)[^\\\n]|\\.)*?)\1", lambda s: s.group(1) + _texte(s.group(2)) + s.group(1), t)


if __name__ == '__main__':
    import sys
    tout(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

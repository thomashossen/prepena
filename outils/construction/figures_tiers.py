"""Figures redessinées pour le site : images de tiers (cartes, courbe de l'éléphant, ODD, carnet d'ordres,
schéma de Mintzberg, carte concurrentielle) et dessins LaTeX restants (TikZ des chapitres 3 et 6,
figures importées du cours d'économétrie). Chaque fonction renvoie un fragment HTML autonome (SVG en ligne
aux couleurs du site) ; les éléments porteurs d'un attribut data-info affichent une infobulle au survol
(assets/js/graphes-cours.js, fonction infobulles)."""
import html as _h
import json
import math
import os
import re

ICI = os.path.dirname(os.path.abspath(__file__))
S1, S2, S3, ENCRE, GRIS, PALE, FILET = '#9E2638', '#2C6DB5', '#C5731C', '#1D1B18', '#5E584F', '#8A8377', '#D9D2C3'
e = _h.escape


# ------------------------------------------------------------------ texte mathématique en SVG

def _atomes(s):
    """'q_1^{A}' → [(base, indice, exposant, romain)] ; \\star, \\to, \\prime reconnus ; "texte" en romain."""
    rep = {r'\star': '⋆', r'\to': '→', r'\prime': '′', '-': '−', r'\infty': '∞'}
    out = []
    for n, seg in enumerate(s.split('"')):
        if n % 2:
            out.extend((c, '', '', True) for c in seg)
            continue
        for k, v in rep.items():
            seg = seg.replace(k, v)
        i = 0

        def groupe(j):
            if j < len(seg) and seg[j] == '{':
                k = seg.index('}', j)
                return seg[j + 1:k], k + 1
            return seg[j], j + 1
        while i < len(seg):
            b = seg[i]
            i += 1
            sub = sup = ''
            while i < len(seg) and seg[i] in '_^':
                g, j = groupe(i + 1)
                if seg[i] == '_':
                    sub = g
                else:
                    sup = g
                i = j
            out.append((b, sub, sup, False))
    return out


def _lc(c):
    """Largeur approximative d'un caractère, en fraction du corps."""
    if c in '=+−→':
        return 0.62
    if c in '()[],.′ ':
        return 0.3
    if c in 'mwMW':
        return 0.8
    return 0.55


def largeur(s, fs):
    return sum(_lc(b) * fs + max(sum(_lc(c) for c in sub), sum(_lc(c) for c in sup)) * 0.68 * fs for b, sub, sup, _ in _atomes(s))


def mt(s, fs=16):
    """Contenu <tspan> d'une formule courte : lettres en italique, chiffres et signes en romain ;
    l'indice est placé avant l'exposant, qui revient au-dessus de lui."""
    h, dy0 = [], 0.0

    def tsp(t, it, dy, extra=''):
        a = ' font-style="italic"' if it else ' font-style="normal"'
        return f'<tspan{a}{extra}' + (f' dy="{dy:.1f}"' if abs(dy) > 0.01 else '') + f'>{e(t)}</tspan>'

    def ital(c, rom=False):
        return (not rom) and c.isalpha() and c not in '⋆→′∞'
    sm = f' font-size="{fs * 0.68:.1f}"'
    for b, sub, sup, rom in _atomes(s):
        h.append(tsp(b, ital(b, rom), -dy0))
        dy0 = 0.0
        if sub:
            h.append(tsp(sub, any(ital(c) for c in sub), 0.30 * fs, sm))
            dy0 = 0.30 * fs
        if sup:
            dx = f' dx="{-sum(_lc(c) for c in sub) * 0.68 * fs:.1f}"' if sub else ''
            h.append(tsp(sup, any(ital(c) for c in sup) and len(sup) == 1, -0.72 * fs if sub else -0.42 * fs, sm + dx))
            dy0 = -0.42 * fs
    return ''.join(h)


def T(x, y, s, fs=16, anchor='middle', col=ENCRE, math_=True, cls='', gras=False):
    contenu = mt(s, fs) if math_ else e(s)
    fam = 'gt-m' if math_ else 'gt-s'
    g = ' font-weight="700"' if gras else ''
    return (f'<text class="{fam} {cls}" x="{x:.1f}" y="{y:.1f}" font-size="{fs}" text-anchor="{anchor}" fill="{col}"{g} style="white-space:pre">{contenu}</text>')


def frac(x, y, num, den, fs=16, col=ENCRE, signe=True):
    """Fraction (−)num/den centrée en x, barre à la hauteur y."""
    lw = max(largeur(num, fs * 0.9), largeur(den, fs * 0.9)) + 4
    s = ''
    if signe:
        s += T(x - lw / 2 - 3, y + fs * 0.32, '-', fs, 'end', col)
    s += T(x, y - fs * 0.32, num, fs * 0.9, 'middle', col)
    s += f'<line x1="{x - lw / 2:.1f}" y1="{y:.1f}" x2="{x + lw / 2:.1f}" y2="{y:.1f}" stroke="{col}" stroke-width="1.1"/>'
    s += T(x, y + fs * 0.98, den, fs * 0.9, 'middle', col)
    return s


def formule(x, y, items, fs=16, anchor='start', col=ENCRE):
    """Formule en ligne : items = chaînes ou ('frac', num, den) ; y = ligne de base."""
    larg = [largeur(it, fs) if isinstance(it, str) else max(largeur(it[1], fs * 0.9), largeur(it[2], fs * 0.9)) + 8 for it in items]
    tot = sum(larg)
    cx = x - (tot if anchor == 'end' else (tot / 2 if anchor == 'middle' else 0))
    s = ''
    for it, w in zip(items, larg):
        if isinstance(it, str):
            s += T(cx, y, it, fs, 'start', col)
        else:
            s += frac(cx + w / 2, y - fs * 0.32, it[1], it[2], fs, col, signe=False)
        cx += w
    return s


def _cle_cadre(corps):
    import hashlib
    return hashlib.md5(corps.encode()).hexdigest()[:12]


def _cadres():
    """Cadres ajustés au dessin, mesurés par recadrer.py : sans eux, un dessin est décentré dans la colonne."""
    global _CADRES
    try:
        return _CADRES
    except NameError:
        import json
        from pathlib import Path
        f = Path(__file__).with_name('cadres_figures.json')
        _CADRES = json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}
        return _CADRES


def svg(w, h, corps, aria, cls=''):
    k = _cle_cadre(corps)
    x, y, w, h = _cadres().get(k, (0, 0, w, h))
    return (f'<svg class="gc-svg gt-svg {cls}" data-cadre="{k}" viewBox="{x} {y} {w} {h}" role="img" aria-label="{e(aria)}" '
            f'style="max-width:{w}px;margin:0 auto">{corps}</svg>')


def defs_fleche(i, col=ENCRE):
    return (f'<marker id="gtf{i}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            f'<path d="M0 0L10 5L0 10z" fill="{col}"/></marker>')


class Repere:
    """Coordonnées « TikZ » (y vers le haut) projetées en pixels."""

    def __init__(self, k, ox, oy):
        self.k, self.ox, self.oy = k, ox, oy

    def p(self, x, y):
        return self.ox + x * self.k, self.oy - y * self.k

    def ligne(self, pts, col=ENCRE, ep=2.0, tirets=None, fleche=None, fl_debut=None):
        d = 'M' + ' L'.join(f'{a:.1f} {b:.1f}' for a, b in (self.p(*q) for q in pts))
        t = f' stroke-dasharray="{tirets}"' if tirets else ''
        m = (f' marker-end="url(#{fleche})"' if fleche else '') + (f' marker-start="url(#{fl_debut})"' if fl_debut else '')
        return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{ep}" stroke-linecap="round" stroke-linejoin="round"{t}{m}/>'

    def to(self, segs, col=ENCRE, ep=2.0, tirets=None, fleche=None):
        """segs = [(P0, P3, out, in), …] : courbes « to[out=…, in=…] » de TikZ (contrôles à 0,3915 d)."""
        d = ''
        for k, (P0, P3, a, b) in enumerate(segs):
            dist = math.dist(P0, P3) * 0.3915
            c1 = (P0[0] + dist * math.cos(math.radians(a)), P0[1] + dist * math.sin(math.radians(a)))
            c2 = (P3[0] + dist * math.cos(math.radians(b)), P3[1] + dist * math.sin(math.radians(b)))
            q = [self.p(*P0), self.p(*c1), self.p(*c2), self.p(*P3)]
            d += (f'M{q[0][0]:.1f} {q[0][1]:.1f}' if k == 0 else '') + f'C{q[1][0]:.1f} {q[1][1]:.1f} {q[2][0]:.1f} {q[2][1]:.1f} {q[3][0]:.1f} {q[3][1]:.1f}'
        t = f' stroke-dasharray="{tirets}"' if tirets else ''
        m = f' marker-end="url(#{fleche})"' if fleche else ''
        return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{ep}" stroke-linecap="round"{t}{m}/>'

    def courbe(self, f, a, b, col=ENCRE, ep=2.0, tirets=None, n=80, param=False):
        pts = [f(a + (b - a) * i / n) if param else (a + (b - a) * i / n, f(a + (b - a) * i / n)) for i in range(n + 1)]
        return self.ligne(pts, col, ep, tirets)

    def point(self, x, y, col=ENCRE, r=4.5, info=None):
        px, py = self.p(x, y)
        i = f' data-info="{e(info)}" tabindex="0"' if info else ''
        return f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{r}" fill="{col}" stroke="#FFFDF8" stroke-width="1.5"{i}/>'

    def t(self, x, y, s, fs=16, anchor='middle', col=ENCRE, dx=0, dy=0, math_=True):
        px, py = self.p(x, y)
        return T(px + dx, py + dy, s, fs, anchor, col, math_)

    def frac(self, x, y, num, den, fs=15, col=ENCRE):
        px, py = self.p(x, y)
        return frac(px, py, num, den, fs, col)

    def axes(self, xmax, ymax, lx, ly, fl='gtf0', fs=17, xmin=0, ymin=0):
        return (self.ligne([(xmin, ymax), (xmin, ymin), (xmax, ymin)], ENCRE, 1.8, fleche=fl, fl_debut=fl)
                + self.t(xmin, ymax, ly, fs, 'end', dx=-8, dy=6) + self.t(xmax, ymin, lx, fs, 'middle', dy=24))


def figure(contenu, cls='', note=''):
    """Enveloppe d'une figure ; les identifiants internes (flèches, dégradés) reçoivent un préfixe propre à la figure."""
    import hashlib
    p = 'gt' + hashlib.md5(contenu.encode()).hexdigest()[:5]
    contenu = re.sub(r'(id="|url\(#)gt(f\d+|cone)\b', lambda m: m.group(1) + p + m.group(2), contenu)
    n = f'<p class="gt-note">{note}</p>' if note else ''
    return f'<div class="gd-tiers {cls}">{contenu}{n}</div>'


# ------------------------------------------------------------------ 1.2.2.1 cartes de Breteau (2019)

def cartes_correlation():
    d = json.load(open(os.path.join(ICI, 'donnees_carte_departements.json'), encoding='utf-8'))
    W, H = d['W'], d['H']
    tons = ['#F1E4DF', '#C97A80', '#8A1E2C']
    defs = ''.join(f'<path id="gtd{x["c"]}" d="{x["d"]}"/>' for x in d['deps'])
    cartes = [
        ('v', 'Exploitations comprenant des vaches laitières', 'part des exploitations agricoles',
         ['moins de 5,5 %', '5,5 à 21 %', '21 à 67 %']),
        ('f', 'Licenciés de football', 'licenciés pour 10 000 habitants',
         ['moins de 300', '300 à 380', '380 à 628']),
    ]
    blocs = []
    for k, (cle, titre, unite, classes) in enumerate(cartes):
        corps = (f'<defs>{defs}</defs>' if k == 0 else '')
        corps += ''.join(
            f'<use href="#gtd{x["c"]}" fill="{tons[x[cle]]}" class="gt-dep" tabindex="0" '
            f'data-info="{e(x["n"])} ({x["c"]}) : {e(classes[x[cle]])}{"" if cle == "v" else " licenciés pour 10 000 habitants"}"/>'
            for x in d['deps'])
        leg = ''.join(f'<span><i style="background:{tons[i]}"></i>{c}</span>' for i, c in enumerate(classes))
        blocs.append(f'<div class="gt-carte"><p class="gt-titre">{titre}</p>'
                     f'<svg class="gc-svg gt-svg" viewBox="-6 -6 {W + 12} {H + 12}" role="img" aria-label="Carte des départements : {e(titre.lower())}">{corps}</svg>'
                     f'<p class="gt-leg" aria-label="Légende : {unite}">{leg}</p><p class="gt-unite">{unite}</p></div>')
    note = ('Classes lues sur les cartes de Breteau (2019), départements de France métropolitaine, 2017 ; '
            'survoler un département affiche sa classe. Fond de carte : pygal_maps_fr (licence LGPL).')
    return figure(f'<div class="gt-cartes">{"".join(blocs)}</div>', 'gt-fig-cartes', note)


# ------------------------------------------------------------------ 5.1.2.1 courbe de l'éléphant

ELEPHANT = [(5, 15), (10, 38), (15, 39.3), (20, 42), (25, 46.2), (30, 52), (35, 59.5), (40, 64.6), (45, 66), (50, 67.5),
            (55, 76), (60, 69.8), (65, 63), (70, 59.5), (75, 27.8), (80, 1.5), (85, 3.8), (90, 5.8), (95, 16.3), (99, 27), (100, 65)]


def elephant():
    W, H, g, dr, h, b = 720, 450, 56, 20, 42, 52
    X = lambda x: g + x / 100 * (W - g - dr)
    Y = lambda y: H - b - y / 80 * (H - b - h)
    s = []
    for v in range(0, 81, 10):
        s.append(f'<line x1="{g}" x2="{W - dr}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" stroke="#E9E2D4" stroke-width="1"/>')
        s.append(T(g - 8, Y(v) + 4, f'{v} %', 12, 'end', GRIS, False))
    for v in range(0, 101, 10):
        s.append(T(X(v), H - b + 18, f'{v} %', 12, 'middle', GRIS, False))
    s.append(f'<line x1="{g}" x2="{W - dr}" y1="{Y(0):.1f}" y2="{Y(0):.1f}" stroke="#3B3732" stroke-width="1.2"/>')
    s.append(f'<line x1="{g}" x2="{W - dr}" y1="{Y(24):.1f}" y2="{Y(24):.1f}" stroke="{GRIS}" stroke-width="1.4" stroke-dasharray="5 4"/>')
    s.append(T(X(37), Y(24) - 7, 'croissance moyenne du revenu mondial, 1988-2008 : 24 %', 12, 'middle', GRIS, False))
    d = 'M' + ' L'.join(f'{X(a):.1f} {Y(v):.1f}' for a, v in ELEPHANT)
    s.append(f'<path d="{d}" fill="none" stroke="{S1}" stroke-width="2.5" stroke-linejoin="round"/>')
    for a, v in ELEPHANT:
        lib = ('les 1 % les plus riches' if a == 100 else (f'fractile {a} % (99e centile)' if a == 99 else f'fractile {a} %'))
        info = f'{lib} : revenu réel multiplié par {1 + v / 100:.2f}, soit +{v:.0f} %'.replace('.', ',')
        s.append(f'<circle cx="{X(a):.1f}" cy="{Y(v):.1f}" r="5" fill="{S1}" stroke="#FFFDF8" stroke-width="1.6"/>'
                 f'<circle cx="{X(a):.1f}" cy="{Y(v):.1f}" r="13" fill="transparent" data-info="{e(info)}" tabindex="0"/>')
    annot = [(X(55), Y(76) - 14, 'middle', ['« classe moyenne mondiale »', 'des pays émergents']),
             (X(77.6), Y(9), 'end', ['classes moyennes et populaires', 'des pays riches']),
             (X(100) - 12, Y(65) + 4, 'end', ['1 % le plus riche'])]
    for x, y, a, lignes in annot:
        s.append(f'<text class="gt-s" x="{x:.1f}" y="{y - (len(lignes) - 1) * 14:.1f}" font-size="12.5" text-anchor="{a}" fill="{ENCRE}" font-weight="600">'
                 + ''.join(f'<tspan x="{x:.1f}" dy="{0 if i == 0 else 15}">{e(l)}</tspan>' for i, l in enumerate(lignes)) + '</text>')
    s.append(T((g + W - dr) / 2, H - 10, 'fractile de la distribution mondiale des revenus', 13, 'middle', GRIS, False))
    s.append(f'<text class="gt-s" x="14" y="{(h + H - b) / 2:.0f}" font-size="13" fill="{GRIS}" text-anchor="middle" transform="rotate(-90 14 {(h + H - b) / 2:.0f})">croissance cumulée du revenu réel, 1988-2008</text>')
    tab = ''.join(f'<tr><td>{a} %</td><td>{str(v).replace(".", ",")}</td></tr>' for a, v in ELEPHANT)
    donnees = (f'<details class="gc-donnees"><summary>Données de la courbe</summary><table><thead><tr><th>Fractile</th>'
               f'<th>Croissance (%)</th></tr></thead><tbody>{tab}</tbody></table></details>')
    note = 'Valeurs lues sur la figure de l’ENS Lyon (2024), d’après les données de Lakner et Milanovic (2016) ; revenus réels en parité de pouvoir d’achat.'
    return figure(svg(W, H, ''.join(s), 'Courbe de l’éléphant : croissance du revenu réel de 1988 à 2008 selon le fractile de la distribution mondiale') + donnees, '', note)


# ------------------------------------------------------------------ 2.2.2.1 objectifs de développement durable

ODD = [  # libellés et énoncés de la figure de l'Organisation des Nations unies (2024a)
    ('Pas de pauvreté', 'Éradiquer la pauvreté sous toutes ses formes et partout dans le monde.'),
    ('Faim « zéro »', 'Fin de la faim, réaliser la sécurité alimentaire, améliorer la nutrition et promouvoir une agriculture durable.'),
    ('Bonne santé et bien-être', 'Assurer une vie saine et promouvoir le bien-être pour tous à tous les âges.'),
    ('Éducation de qualité', 'Assurer une éducation de qualité inclusive et équitable et promouvoir des opportunités d’apprentissage pour tous tout au long de la vie.'),
    ('Égalité entre les sexes', 'Réaliser l’égalité du genre et l’autonomisation des femmes et des filles.'),
    ('Eau propre et assainissement', 'Garantir l’accès de tous à l’eau et à l’assainissement et assurer une gestion durable des ressources en eau.'),
    ('Énergie propre et d’un coût abordable', 'Accélérer l’accès à une énergie abordable, fiable, durable et moderne pour tous.'),
    ('Travail décent et croissance économique', 'Promouvoir une croissance économique soutenue, inclusive et durable, le plein emploi productif et un travail décent pour tous.'),
    ('Industrie, innovation et infrastructure', 'Construire une infrastructure résiliente, promouvoir une industrialisation inclusive et durable et favoriser l’innovation.'),
    ('Inégalités réduites', 'Réduire les inégalités dans et entre les pays.'),
    ('Villes et communautés durables', 'Rendre les villes et les établissements humains inclusifs, sûrs, résilients et durables.'),
    ('Consommation et production responsables', 'Assurer des modes de consommation et de production durables.'),
    ('Mesures relatives à la lutte contre les changements climatiques', 'Prendre des mesures urgentes pour lutter contre le changement climatique et ses impacts.'),
    ('Vie aquatique', 'Conserver et utiliser durablement les océans, les mers et les ressources marines pour le développement durable.'),
    ('Vie terrestre', 'Protéger, restaurer et promouvoir l’utilisation durable des écosystèmes terrestres, la gestion durable des forêts, lutter contre la désertification et stopper et inverser la dégradation des terres et la perte de la biodiversité.'),
    ('Paix, justice et institutions efficaces', 'Promouvoir des sociétés pacifiques et inclusives pour le développement durable, permettre un accès à la justice pour tous et bâtir des institutions efficaces, redevables et inclusives à tous les niveaux.'),
    ('Partenariats pour la réalisation des objectifs', 'Renforcer les moyens de mise en œuvre et revitaliser le partenariat mondial pour le développement durable.'),
]


def odd():
    items = ''.join(f'<li><span class="gt-odd-n">{i}</span><span><b>{e(t)}</b>{e(d)}</span></li>' for i, (t, d) in enumerate(ODD, 1))
    return figure(f'<ol class="gt-odd" aria-label="Les dix-sept objectifs de développement durable">{items}</ol>', 'gt-fig-odd')


# ------------------------------------------------------------------ 4.2.2.2 carnet d'ordres BTC/EUR

VENTES = [(27078.8, 0.91317906, 15.69058816), (27077.6, 0.07680000, 14.77740910), (27077.5, 1.42431801, 14.70060910),
          (27074.7, 0.76080627, 13.27629109), (27074.6, 1.84318166, 12.51548482), (27072.0, 0.76080627, 10.67230316),
          (27071.9, 0.08080000, 9.91149689), (27070.1, 0.76082039, 9.83069689), (27069.3, 0.60870961, 9.06987650),
          (27069.2, 0.15533983, 8.46116689), (27069.0, 0.00500000, 8.30582706), (27068.1, 0.76086146, 8.30082706),
          (27067.6, 1.96500000, 7.53996560), (27066.9, 0.76114185, 5.57496560), (27066.8, 4.81382375, 4.81382375)]
ACHATS = [(27066.7, 1.00000000, 1.00000000), (27065.3, 0.00252000, 1.00252000), (27060.1, 0.03582288, 1.03834288),
          (27060.0, 1.43279779, 2.47114067), (27059.9, 0.21737430, 2.68851497), (27059.8, 0.76328387, 3.45179884),
          (27056.1, 0.08080000, 3.53259884), (27054.8, 0.55000000, 4.08259884), (27054.7, 0.01182265, 4.09442149),
          (27054.6, 0.76108685, 4.85550834), (27054.2, 0.15533434, 5.01084268), (27054.1, 0.45664719, 5.46748987),
          (27053.2, 0.76106158, 6.22855145), (27052.1, 1.03988504, 7.26843649), (27050.8, 0.76109255, 8.02952904)]


def _nb(x, d):
    return f'{x:,.{d}f}'.replace(',', ' ').replace('.', ',').replace(' ', '\u202f')


def carnet():
    W, H, g, dr, h, b = 700, 330, 58, 16, 18, 46
    p0, p1, qmax = 27049, 27080.5, 16.5
    X = lambda p: g + (p - p0) / (p1 - p0) * (W - g - dr)
    Y = lambda q: H - b - q / qmax * (H - b - h)
    s = []
    for q in range(0, 17, 4):
        s.append(f'<line x1="{g}" x2="{W - dr}" y1="{Y(q):.1f}" y2="{Y(q):.1f}" stroke="#E9E2D4"/>' + T(g - 8, Y(q) + 4, str(q), 12, 'end', GRIS, False))
    for p in range(27050, 27081, 5):
        s.append(T(X(p), H - b + 18, _nb(p, 0), 12, 'middle', GRIS, False))
    # demande cumulée (achats) : marche décroissante vers la gauche
    pts = [(X(ACHATS[0][0]), Y(0))]
    for (p, _, c) in ACHATS:
        pts += [(X(p), pts[-1][1]), (X(p), Y(c))]
    pts += [(X(p0), pts[-1][1]), (X(p0), Y(0))]
    s.append('<path d="M' + ' L'.join(f'{a:.1f} {c:.1f}' for a, c in pts) + f'Z" fill="{S2}" fill-opacity=".16" stroke="{S2}" stroke-width="2" stroke-linejoin="round"/>')
    v = sorted(VENTES)
    pts = [(X(v[0][0]), Y(0))]
    for (p, _, c) in v:
        pts += [(X(p), pts[-1][1]), (X(p), Y(c))]
    pts += [(X(p1), pts[-1][1]), (X(p1), Y(0))]
    s.append('<path d="M' + ' L'.join(f'{a:.1f} {c:.1f}' for a, c in pts) + f'Z" fill="{S1}" fill-opacity=".14" stroke="{S1}" stroke-width="2" stroke-linejoin="round"/>')
    mid = (27066.8 + 27066.7) / 2
    s.append(f'<line x1="{X(mid):.1f}" x2="{X(mid):.1f}" y1="{h}" y2="{Y(0):.1f}" stroke="{GRIS}" stroke-dasharray="4 4"/>')
    s.append(T(X(mid), h + 2, 'prix mid : 27 066,75', 12, 'middle', GRIS, False))
    s.append(f'<line x1="{g}" x2="{W - dr}" y1="{Y(0):.1f}" y2="{Y(0):.1f}" stroke="#3B3732" stroke-width="1.2"/>')
    for (p, q, c) in ACHATS:
        s.append(f'<rect x="{X(p) - 4:.1f}" y="{Y(c):.1f}" width="8" height="{Y(0) - Y(c):.1f}" fill="transparent" tabindex="0" '
                 f'data-info="Achat : {_nb(q, 8)} BTC demandés à {_nb(p, 1)} € ; {_nb(c, 8)} BTC demandés à ce prix ou plus"/>')
    for (p, q, c) in VENTES:
        s.append(f'<rect x="{X(p) - 4:.1f}" y="{Y(c):.1f}" width="8" height="{Y(0) - Y(c):.1f}" fill="transparent" tabindex="0" '
                 f'data-info="Vente : {_nb(q, 8)} BTC proposés à {_nb(p, 1)} € ; {_nb(c, 8)} BTC proposés à ce prix ou moins"/>')
    marques = {'A': (27078.8, 15.69058816, S1), 'B': (27071.9, 9.91149689, S1), 'D': (27065.3, 1.00252, S2), 'C': (27060.0, 2.47114067, S2)}
    for lettre, (p, c, col) in marques.items():
        s.append(f'<circle cx="{X(p):.1f}" cy="{Y(c) - 14:.1f}" r="10" fill="#FFFDF8" stroke="{col}" stroke-width="1.6"/>' + T(X(p), Y(c) - 9.5, lettre, 12.5, 'middle', col, False, gras=True))
    s.append(T(X(27056), Y(9.5), 'ordres d’achat (bid)', 13, 'middle', S2, False, gras=True))
    s.append(T(X(27072.5), Y(14.6), 'ordres de vente (ask)', 13, 'end', S1, False, gras=True))
    s.append(T((g + W - dr) / 2, H - 8, 'prix (euros par bitcoin)', 13, 'middle', GRIS, False))
    s.append(f'<text class="gt-s" x="14" y="{(h + H - b) / 2:.0f}" font-size="13" fill="{GRIS}" text-anchor="middle" transform="rotate(-90 14 {(h + H - b) / 2:.0f})">quantité cumulée (BTC)</text>')
    graphe = svg(W, H, ''.join(s), 'Profondeur du carnet d’ordres BTC/EUR : quantités cumulées à l’achat et à la vente selon le prix')
    lettres = {27078.8: ('A', 1), 27071.9: ('B', 2), 27060.0: ('C', 1), 27065.3: ('D', 2)}
    tables = []
    for titre, liste, cls in (('Ordres de vente (ask), prix croissants vers le haut', VENTES, 'gt-ask'), ('Ordres d’achat (bid), prix décroissants', ACHATS, 'gt-bid')):
        lignes = []
        for (p, q, c) in liste:
            l, col = lettres.get(p, ('', 0))
            m = ['', '', '']
            if l:
                m[col] = f'<span class="gt-lettre">{l}</span>'
            lignes.append(f'<tr><td>{_nb(p, 1)}</td><td>{m[1]}{_nb(q, 8)}</td><td>{m[2]}{_nb(c, 8)}</td></tr>')
        tables.append(f'<table class="gt-carnet {cls}"><caption>{titre}</caption><thead><tr><th>Prix (€)</th><th>Quantité (BTC)</th>'
                      f'<th>Cumul (BTC)</th></tr></thead><tbody>{"".join(lignes)}</tbody></table>')
    return figure(f'{graphe}<div class="gt-carnet-t">{"".join(tables)}</div>', 'gt-fig-carnet',
                  'Carnet d’ordres reconstitué à partir de la capture de la plateforme Kraken (28 janvier 2021, 21 h 22) : meilleure offre (ask) à 27 066,8 euros, meilleure demande (bid) à 27 066,7 euros. '
                  '<strong>Lecture :</strong> (A) 0,91317906 bitcoin est proposé au prix de 27 078,8 euros ; (B) 9,91149689 BTC sont proposés au prix de 27 071,9 euros ou moins ; '
                  '(C) on demande 1,432779779 bitcoin au prix de 27 060,0 euros ; (D) on demande 1,00252 bitcoin au prix de 27 065,3 euros ou plus. '
                  'Par ailleurs, le prix <em>mid</em> est égal à la moyenne entre l’<em>ask</em> et le <em>bid</em> : c’est un prix artificiel qui n’existe donc pas à proprement parler.')


# ------------------------------------------------------------------ 2.1.2.2 Mintzberg

def mintzberg():
    W, H = 600, 470
    s = [f'<path d="M300 22 C430 22 520 60 545 150 C565 225 580 300 586 360 C590 420 570 452 520 452 L80 452 C30 452 10 420 14 360 '
         f'C20 300 35 225 55 150 C80 60 170 22 300 22Z" fill="#F4EDE3" stroke="{S1}" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>',
         T(300, 48, 'IDÉOLOGIE', 13, 'middle', S1, False, gras=True)]
    zones = [
        ('Sommet stratégique', '<rect x="225" y="60" width="150" height="58" rx="12"/>', 300, 85, 'dirigeants qui définissent la stratégie et supervisent l’ensemble'),
        ('Technostructure', '<ellipse cx="160" cy="215" rx="62" ry="118" transform="rotate(14 160 215)"/>', 160, 220, 'analystes qui standardisent le travail (méthodes, planification, contrôle)'),
        ('Fonctions de support logistique', '<ellipse cx="440" cy="215" rx="62" ry="118" transform="rotate(-14 440 215)"/>', 440, 205, 'services qui appuient l’organisation hors du flux principal (juridique, paie, restauration…)'),
        ('Centre opérationnel', '<rect x="40" y="345" width="520" height="88" rx="16"/>', 300, 395, 'opérateurs qui produisent les biens et services'),
    ]
    for nom, forme, x, y, info in zones:
        f = forme.replace('/>', f' fill="#FFFDF8" stroke="{ENCRE}" stroke-width="1.8"/>')
        lignes = {'Sommet stratégique': ['Sommet', 'stratégique'], 'Fonctions de support logistique': ['Fonctions', 'de support', 'logistique']}.get(nom, [nom])
        txt = (f'<text class="gt-s" x="{x}" y="{y - (len(lignes) - 1) * 9}" font-size="15" text-anchor="middle" fill="{ENCRE}" font-weight="600">'
               + ''.join(f'<tspan x="{x}" dy="{0 if i == 0 else 18}">{l}</tspan>' for i, l in enumerate(lignes)) + '</text>')
        s.append(f'<g class="gt-zone" tabindex="0" data-info="{e(nom)} : {e(info)}">{f}{txt}</g>')
    s.append(f'<path d="M300 118 L300 345" stroke="{GRIS}" stroke-width="10" stroke-opacity=".18"/>')
    s.append(f'<g class="gt-zone" tabindex="0" data-info="Ligne hiérarchique : cadres intermédiaires qui relient le sommet au centre opérationnel">'
             f'<rect x="250" y="208" width="100" height="56" fill="transparent"/>'
             f'<text class="gt-s" x="300" y="231" font-size="15" text-anchor="middle" fill="{ENCRE}" font-weight="600"><tspan x="300">Ligne</tspan><tspan x="300" dy="18">hiérarchique</tspan></text></g>')
    return figure(svg(W, H, ''.join(s), 'Les six composantes d’une organisation selon Mintzberg : sommet stratégique, ligne hiérarchique, centre opérationnel, technostructure, fonctions de support logistique et idéologie'))


# ------------------------------------------------------------------ 2.2.1.2 carte concurrentielle

def supermarches():
    W, H, cx, cy = 720, 400, 360, 196
    s = [f'<defs>{defs_fleche(9)}</defs>',
         f'<line x1="70" y1="{cy}" x2="{W - 70}" y2="{cy}" stroke="{ENCRE}" stroke-width="1.6" marker-start="url(#gtf9)" marker-end="url(#gtf9)"/>',
         f'<line x1="{cx}" y1="{H - 30}" x2="{cx}" y2="32" stroke="{ENCRE}" stroke-width="1.6" marker-start="url(#gtf9)" marker-end="url(#gtf9)"/>',
         T(74, cy - 12, 'Discount', 15, 'start', GRIS, False, gras=True), T(W - 74, cy - 12, 'Premium', 15, 'end', GRIS, False, gras=True),
         T(cx, 22, 'Proximité', 15, 'middle', GRIS, False, gras=True), T(cx, H - 8, 'Praticité', 15, 'middle', GRIS, False, gras=True)]
    enseignes = [('E.Leclerc', 0.02, 0.78), ('Super U', 0.16, 0.52), ('Auchan', -0.02, 0.32), ('Monoprix', 0.70, 0.66),
                 ('Intermarché', -0.01, -0.42), ('Casino', 0.75, -0.44), ('Leader Price', -0.84, -0.80), ('Lidl', -0.49, -0.80)]
    for nom, x, y in enseignes:
        px, py = cx + x * (W / 2 - 90), cy - y * (H / 2 - 50)
        lw = len(nom) * 8.4 + 22
        s.append(f'<g class="gt-zone" tabindex="0" data-info="{e(nom)}"><rect x="{px - lw / 2:.0f}" y="{py - 15:.0f}" width="{lw:.0f}" height="30" rx="15" fill="#FFFDF8" stroke="{S1}" stroke-width="1.6"/>'
                 + T(px, py + 5, nom, 14, 'middle', ENCRE, False, gras=True) + '</g>')
    return figure(svg(W, H, ''.join(s), 'Carte concurrentielle des enseignes de supermarchés : axe discount–premium et axe praticité–proximité'),
                  '')  # remarque sous la figure supprimée (demande de l'auteur, 17 décembre 2026, 21 h 40)


# ------------------------------------------------------------------ 3.1.2.1 courbes d'indifférence

def indifference():
    W, H = 640, 480
    g, b, dr, h = 62, 56, 24, 16
    X = lambda x: g + (x + 0.0) / 5 * (W - g - dr)
    Y = lambda y: H - b - y / 40 * (H - b - h)
    s = []
    for v in range(0, 41, 4):
        s.append(f'<line x1="{g}" x2="{W - dr}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" stroke="#E9E2D4"/>' + (T(g - 8, Y(v) + 4, str(v), 12, 'end', GRIS, False) if v else ''))
    for v in range(1, 6):
        s.append(f'<line x1="{X(v):.1f}" x2="{X(v):.1f}" y1="{h}" y2="{Y(0):.1f}" stroke="#E9E2D4"/>' + T(X(v), Y(0) + 18, str(v), 12, 'middle', GRIS, False))
    s.append(f'<path d="M{g} {h - 6}V{Y(0):.1f}H{W - dr + 8}" fill="none" stroke="#3B3732" stroke-width="1.4"/>')
    tons = ['#E3B5B8', '#C46B74', '#9E2638', '#5E1320']
    for k, U in enumerate((1, 2, 3, 4)):
        c = math.e ** U - 1
        x0 = max(c / 40, 0.01)
        pts = [(x0 + (5 - x0) * (i / 160) ** 2, 0) for i in range(161)]
        pts = [(x, c / x) for x, _ in pts]
        d = 'M' + ' L'.join(f'{X(x):.1f} {Y(y):.1f}' for x, y in pts)
        s.append(f'<path d="{d}" fill="none" stroke="{tons[k]}" stroke-width="2.6"/>')
        info = f'Ū = {U} : y = (e^{U} − 1)/x, soit environ {c:.2f}/x'.replace('.', ',')
        s.append(f'<path d="{d}" fill="none" stroke="transparent" stroke-width="14" data-info="{e(info)}" tabindex="0"/>')
        xl = math.sqrt(c / 8)
        s.append(f'<text class="gt-m" x="{X(xl) + 7:.1f}" y="{Y(c / xl) - 7:.1f}" font-size="15" fill="{tons[k] if k else "#B0656C"}" '
                 f'paint-order="stroke" stroke="#F8F5EE" stroke-width="4"><tspan font-style="italic">U</tspan><tspan> = {U}</tspan></text>')
    s.append(T((g + W - dr) / 2, H - 12, 'quantité x de téléphones achetés', 13, 'middle', GRIS, False))
    s.append(f'<text class="gt-s" x="16" y="{(h + H - b) / 2:.0f}" font-size="13" fill="{GRIS}" text-anchor="middle" transform="rotate(-90 16 {(h + H - b) / 2:.0f})">quantité y d’ordinateurs acquis</text>')
    return figure(svg(W, H, ''.join(s), 'Courbes d’iso-utilité pour quatre niveaux d’utilité, de plus en plus éloignées de l’origine'))


# ------------------------------------------------------------------ arbres de jeux (3.4.1.2 et 3.4.1.3)

def _noeud(x, y, lab, r=17):
    return (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#F4EDE3" stroke="{ENCRE}" stroke-width="1.6"/>' + T(x, y + 5, lab, 14))


def _arete(x1, y1, x2, y2, r1=17, r2=17, lab=None, cote='g', ep=1.6):
    L = math.dist((x1, y1), (x2, y2))
    ux, uy = (x2 - x1) / L, (y2 - y1) / L
    a, b_ = (x1 + ux * r1, y1 + uy * r1), (x2 - ux * r2, y2 - uy * r2)
    s = f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b_[0]:.1f}" y2="{b_[1]:.1f}" stroke="{ENCRE}" stroke-width="{ep}"/>'
    if lab:
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        nx, ny = (uy, -ux) if cote == 'd' else (-uy, ux)
        if abs(uy) < 0.05:
            nx, ny = 0, -1
        anc = 'middle' if abs(nx) < 0.3 else ('start' if nx > 0 else 'end')
        s += T(mx + nx * 12, my + ny * 12 + 5, lab, 14, anc, GRIS, math_=not lab[0].isupper() or len(lab) <= 2)
    return s


def arbre_trois_joueurs():
    W, H = 720, 360
    s = []
    J1, J3g, J3d = (400, 34), (220, 128), (590, 128)
    J2a, J2b = (110, 222), (330, 222)
    s += [_arete(*J1, *J3g, lab='Gauche', cote='g'), _arete(*J1, *J3d, lab='Droite', cote='d'),
          _arete(*J3g, *J2a, lab='A', cote='g'), _arete(*J3g, *J2b, lab='B', cote='d')]
    feuilles = [(J2a, (60, 318), '(3,1,2)', 'Haut', 'g'), (J2a, (160, 318), '(5,4,4)', 'Bas', 'd'),
                (J2b, (280, 318), '(0,-1,7)', 'Haut', 'g'), (J2b, (380, 318), '(-2,2,0)', 'Bas', 'd'),
                (J3d, (530, 226), '(2,0,1)', 'Haut', 'g'), (J3d, (650, 226), '(-1,5,6)', 'Bas', 'd')]
    for (p, f, gain, lab, c) in feuilles:
        s.append(_arete(*p, *f, r2=0, lab=lab, cote=c))
        s.append(T(f[0], f[1] + 20, gain, 14, 'middle', S1))
    for p, lab in ((J1, 'J_1'), (J3g, 'J_3'), (J3d, 'J_3'), (J2a, 'J_2'), (J2b, 'J_2')):
        s.append(_noeud(*p, lab))
    return figure(svg(W, H, ''.join(s), 'Arbre d’un jeu séquentiel à trois joueurs J1, J3 puis J2, avec les gains à chaque issue'))


def arbre_mille_pattes():
    W, H = 720, 170
    s = []
    xs = [40, 170, 300, 430, 560]
    y = 48
    acts = [('D', 'G', 'J_1', '(1,0)'), ('d', 'g', 'J_2', '(0,1)'), ('D', 'G', 'J_1', '(3,0)'), ('d', 'g', 'J_2', '(2,4)'), ('D', 'G', 'J_1', '(6,3)')]
    for i, (arr, cont, j, gain) in enumerate(acts):
        x2 = xs[i + 1] if i < 4 else 680
        s.append(_arete(xs[i], y, x2, y, r2=17 if i < 4 else 0, lab=cont))
        s.append(_arete(xs[i], y, xs[i], 132, r2=0, lab=arr, cote='d'))
        s.append(T(xs[i], 154, gain, 14, 'middle', S1))
    s.append(T(686, y + 5, '(5,5)', 14, 'start', S1))
    for i, a in enumerate(acts):
        s.append(_noeud(xs[i], y, a[2]))
    return figure(svg(W, H, ''.join(s), 'Jeu du mille-pattes : à chaque nœud, le joueur arrête (D ou d) ou prolonge (G ou g) le jeu'))


def arbre_nature():
    W, H = 720, 334
    s = []
    N, A, B = (360, 30), (170, 120), (550, 120)
    s += [_arete(*N, *A, lab='A (1/2)', cote='g'), _arete(*N, *B, lab='B (1/2)', cote='d')]
    s.append(f'<line x1="{A[0] + 17}" y1="{A[1]}" x2="{B[0] - 17}" y2="{B[1]}" stroke="{GRIS}" stroke-width="1.4" stroke-dasharray="5 5"/>')
    # gains sous chaque feuille : joueur 1 en haut, joueur 2 en bas (remarque de l'auteur, 18 décembre 2026, 0 h 32) ;
    # u1 = s1², u2 = s1 s2 pour le type A et (s1 s2)² pour le type B
    for P, typ in ((A, 'A'), (B, 'B')):
        enf = [(P[0] - 72, 212), (P[0], 212), (P[0] + 72, 212)]
        for (q, lab, c, s1) in zip(enf, ('-2', '0', '1'), ('g', 'g', 'd'), (-2, 0, 1)):
            s.append(_arete(*P, *q, lab=lab, cote=c))
            for dx, s2 in zip((-22, 0, 22), (-2, 0, 1)):
                s.append(_arete(*q, q[0] + dx, 280, r2=0))
                u1, u2 = s1 * s1, (s1 * s2 if typ == 'A' else (s1 * s2) ** 2)
                s.append(T(q[0] + dx, 297, str(u1), 13, 'middle', S1))
                s.append(T(q[0] + dx, 315, str(u2), 13, 'middle', S2))
        s.append(f'<line x1="{enf[0][0] + 17}" y1="212" x2="{enf[2][0] - 17}" y2="212" stroke="{GRIS}" stroke-width="1.4" stroke-dasharray="5 5"/>')
        for q in enf:
            s.append(_noeud(*q, 'J_2'))
    for P in (A, B):
        s.append(_noeud(*P, 'J_1'))
    s.append(_noeud(*N, 'N'))
    return figure(svg(W, H, ''.join(s), 'Forme extensive : la nature tire le type du joueur 2, puis le joueur 1 et le joueur 2 choisissent sans observer ce qui précède ; ensembles d’information en pointillé ; sous chaque feuille, gain du joueur 1 en haut et du joueur 2 en bas'))


# ------------------------------------------------------------------ 6.1.2.2 modèle ricardien

def _ricardo(corps_fn, aria, H=450, W=520, k=40, ox=86, oy=None):
    oy = oy or H - 50
    R = Repere(k, ox, oy)
    corps = f'<defs>{defs_fleche(0)}{defs_fleche(1, S1)}{defs_fleche(2, S2)}</defs>' + corps_fn(R)
    return figure(svg(W, H, corps, aria))


def _pente(R, x0, y0, x1, y1, col, out=90, inn=-135):
    return R.to([((x0, y0), (x1, y1), out, inn)], col, 1.8, fleche={ENCRE: 'gtf0', S1: 'gtf1', S2: 'gtf2'}[col])


def cpp_a():
    def c(R):
        return (R.axes(9.25, 9.25, 'q_2^A', 'q_1^A') + R.ligne([(8, 0), (0, 8)], ENCRE, 2.4) + _pente(R, 6.8, 0, 7.2, 0.8, ENCRE)
                + R.frac(5.6, 0.9, 'a_2^A', 'a_1^A', 16) + _formule_cpp(R))
    return _ricardo(c, 'Frontière des possibilités de production d’un pays A en autarcie : droite de pente −a2A/a1A', W=600)


def _formule_cpp(R, x=4.3, y=5.9):
    px, py = R.p(x, y)
    return formule(px, py, ['q_1^A(q_2^A) = −', ('frac', 'a_2^A', 'a_1^A'), 'q_2^A + ', ('frac', 'L^A', 'a_1^A')], 16)


def autarcie_a():
    def c(R):
        s = R.axes(9.25, 9.25, 'q_2^A', 'q_1^A') + R.ligne([(8, 0), (0, 8)], ENCRE, 2.4) + _pente(R, 6.8, 0, 7.2, 0.8, ENCRE)
        s += R.frac(5.6, 0.9, 'a_2^A', 'a_1^A', 16) + _formule_cpp(R, 4.6, 7.4)
        # préférences de Cobb-Douglas (part 3/8 pour le bien 2) : courbes homothétiques, U1 tangente à la frontière en (3, 5)
        u = lambda k: (lambda x: 5 * k * (3 * k / x) ** 0.6)
        s += R.courbe(u(0.84), 0.72, 8, GRIS, 1.4, '5 4') + R.courbe(u(1.24), 1.9, 8, GRIS, 1.4, '5 4') + R.courbe(u(1), 1.13, 8, S1, 2.2, '7 4')
        s += R.ligne([(0, 5), (3, 5), (3, 0)], GRIS, 1.2, '3 4') + R.point(3, 5, S1, 5, 'Équilibre d’autarcie : la courbe d’iso-utilité U1 est tangente à la frontière')
        s += R.t(8.2, 2.1, 'U_0', 15, 'start', GRIS, dy=5) + R.t(8.2, 2.78, 'U_1', 15, 'start', S1, dy=5) + R.t(8.2, 3.92, 'U_2', 15, 'start', GRIS, dy=5)
        s += R.t(0, 5, 'D_1^A', 15, 'end', dx=-8, dy=5) + R.t(3, 0, 'D_2^A', 15, 'middle', dy=24)
        return s
    return _ricardo(c, 'Équilibre d’autarcie du pays A : point de tangence entre la frontière des possibilités de production et la courbe d’iso-utilité U1', W=600)


def deux_cpp():
    def c(R):
        s = R.axes(9.25, 9.25, 'q_2', 'q_1') + R.ligne([(5, 0), (0, 8.5)], S2, 2.4) + R.ligne([(8.5, 0), (0, 6)], S1, 2.4)
        s += _pente(R, 6.8, 0, 7.2, 0.8, S1) + _pente(R, 3.8, 0, 4.3, 1, S2)
        s += R.frac(5.9, 0.85, 'a_2^A', 'a_1^A', 16, S1) + R.frac(2.85, 0.85, 'a_2^B', 'a_1^B', 16, S2)
        s += R.t(1.5, 6.6, 'pays B', 14, 'start', S2, math_=False) + R.t(5.0, 2.9, 'pays A', 14, 'start', S1, math_=False)
        return s
    return _ricardo(c, 'Frontières des possibilités de production du pays A et du pays B, de pentes différentes')


def libre_echange_a():
    def c(R):
        s = R.axes(9.25, 9.25, 'q_2', 'q_1') + R.ligne([(8.5, 0), (0, 6)], ENCRE, 2.4)
        s += R.frac(5.85, 0.8, 'a_2^A', 'a_1^A', 16) + _pente(R, 6.8, 0, 7.2, 0.8, ENCRE)
        s += R.ligne([(8.5, 0), (0, 7.5)], S1, 2.4) + R.to([((4.2, 0), (5.3, 2.8), 90, -165)], S1, 1.8, fleche='gtf1')
        s += R.frac(3.25, 1.3, 'p_2^\\star', 'p_1^\\star', 16, S1)
        s += R.ligne([(0, 4.235), (2.5, 4.235), (2.5, 0)], GRIS, 1.2, '3 4') + R.ligne([(0, 5.294), (2.5, 5.294)], S1, 1.2, '3 4')
        s += R.t(0, 4.235, 'q_1" (aut.)"', 15, 'end', dx=-8, dy=5) + R.t(0, 5.294, 'q_1^{B\\to A}', 15, 'end', S1, dx=-8, dy=5)
        s += R.t(2.5, 0, 'q_2^{A\\star}', 15, 'middle', S1, dy=24)
        # préférences de Cobb-Douglas (part 2,5/8,5 pour le bien 2) : chaque courbe est tangente à la droite de budget
        s += R.courbe(lambda x: 4.235 * (2.5 / x) ** (2.5 / 6), 0.42, 7.5, ENCRE, 1.8, '6 4')
        s += R.courbe(lambda x: 5.294 * (2.5 / x) ** (2.5 / 6), 0.7, 8, S1, 1.8, '6 4')
        s += R.point(8.5, 0, S1, 5.5, 'Production du pays A, entièrement spécialisé dans le bien 2') + R.t(8.5, 0, 'q_2^\\star', 15, 'end', S1, dx=-8, dy=24)
        s += R.point(2.5, 5.294, S1, 4.5, 'Consommation en libre-échange') + R.point(2.5, 4.235, ENCRE, 4.5, 'Consommation en autarcie')
        s += R.ligne([(2.6, -1.6), (8.4, -1.6)], S1, 1.6, fleche='gtf1', fl_debut='gtf1') + R.t(5.5, -1.6, 'q_2^{A\\to B}', 15, 'middle', S1, dy=22)
        return s
    return _ricardo(c, 'Libre-échange du pays A : la production se spécialise dans le bien 2 et la consommation atteint une courbe d’iso-utilité plus élevée', H=510, oy=410, W=540, ox=110)


def libre_echange_b():
    def c(R):
        s = R.axes(9.75, 9.25, 'q_2', 'q_1') + R.ligne([(5, 0), (0, 8.5)], ENCRE, 2.4)
        s += R.frac(2.85, 0.8, 'a_2^B', 'a_1^B', 16) + R.to([((3.8, 0), (4.6, 0.8), 90, -155)], ENCRE, 1.8, fleche='gtf0')
        s += R.ligne([(9.25, 0), (0, 8.5)], S2, 2.4) + _pente(R, 7.8, 0, 8.2, 1, S2) + R.frac(6.85, 0.8, 'p_2^\\star', 'p_1^\\star', 16, S2)
        xa, xl = 3.25 / 1.7, 3.25 * 9.25 / 8.5  # mêmes préférences : la part du bien 1 (5,25/8,5) ne change pas avec les prix
        s += R.ligne([(0, 5.25), (xa, 5.25), (xa, 0)], GRIS, 1.2, '3 4') + R.ligne([(xa, 5.25), (xl, 5.25), (xl, 0)], S2, 1.2, '3 4')
        s += R.t(0, 5.25, 'q_1^{B\\star}', 15, 'end', S2, dx=-8, dy=5) + R.t(xa, 0, 'q_2" (aut.)"', 15, 'end', dx=4, dy=24)
        s += R.t(xl, 0, 'q_2^{A\\to B}', 15, 'start', S2, dx=4, dy=24)
        s += R.courbe(lambda x: 5.25 * (xa / x) ** (3.25 / 5.25), 0.75, 7.75, ENCRE, 1.8, '6 4')
        s += R.courbe(lambda x: 5.25 * (xl / x) ** (3.25 / 5.25), 1.45, 9, S2, 1.8, '6 4')
        s += R.point(0, 8.5, S2, 5.5, 'Production du pays B, entièrement spécialisé dans le bien 1') + R.t(0, 8.5, 'q_1^\\star', 15, 'end', S2, dx=-8, dy=5)
        s += R.point(xl, 5.25, S2, 4.5, 'Consommation en libre-échange') + R.point(xa, 5.25, ENCRE, 4.5, 'Consommation en autarcie')
        s += R.ligne([(-1.35, 5.35), (-1.35, 8.4)], S2, 1.6, fleche='gtf2', fl_debut='gtf2') + R.t(-1.35, 6.9, 'q_1^{B\\to A}', 15, 'end', S2, dx=-6, dy=5)
        return s
    return _ricardo(c, 'Libre-échange du pays B : la production se spécialise dans le bien 1 et la consommation atteint une courbe d’iso-utilité plus élevée', W=620, ox=190, H=460, oy=410)


# ------------------------------------------------------------------ 6.1.2.3 modèle HOS

def hos_cpp():
    def c(R):
        s = R.axes(9.5, 9, 'X', 'Y')
        s += R.courbe(lambda t: (8 * math.cos(math.radians(t)), 5 * math.sin(math.radians(t))), 0, 90, S1, 2.4, param=True)
        s += R.courbe(lambda t: (5 * math.cos(math.radians(t)), 8 * math.sin(math.radians(t))), 0, 90, S2, 2.4, param=True)
        s += R.ligne([(2.973, 4.909), (6.973, 2.925)], S1, 1.3, '5 4') + R.ligne([(2.108, 7.536), (4.108, 4.998)], S2, 1.3, '5 4')
        s += R.point(4.973, 3.917, S1, 5, 'Équilibre d’autarcie de la région H') + R.t(4.973, 3.917, 'A_H', 15, 'start', S1, dx=8, dy=-8)
        s += R.point(3.108, 6.267, S2, 5, 'Équilibre d’autarcie de la région F') + R.t(3.108, 6.267, 'A_F', 15, 'start', S2, dx=8, dy=-8)
        s += R.t(8.15, 1.6, 'CPP de H', 14, 'start', S1, math_=False) + R.t(5.0, 2.4, 'CPP de F', 14, 'start', S2, dx=6, math_=False)
        return s
    return figure(svg(560, 520, f'<defs>{defs_fleche(0)}</defs>' + c(Repere(52, 50, 480)), 'Frontières des possibilités de production de la région H, riche en capital, et de la région F, riche en travail, avec leurs équilibres d’autarcie'))


def hos_libre_echange():
    def c(R):
        s = R.axes(9.5, 8.5, 'X', 'Y')
        s += R.courbe(lambda t: (8 * math.cos(math.radians(t)), 5 * math.sin(math.radians(t))), 0, 90, S1, 2.4, param=True)
        s += R.ligne([(2.8, 6.248), (9.2, 0.488)], ENCRE, 2)
        s += R.courbe(lambda x: math.exp((1.457 - 0.386 * math.log(x)) / 0.614), 2.5, 8.5, GRIS, 1.4, '5 4')
        s += R.courbe(lambda x: math.exp((1.545 - 0.386 * math.log(x)) / 0.614), 2.6, 8.5, GRIS, 1.4, '5 4')
        s += R.ligne([(3.761, 5.382), (6.573, 5.382), (6.573, 2.852)], GRIS, 1.2, '2 4')
        s += R.point(4.973, 3.917, S1, 5, 'Équilibre d’autarcie') + R.t(4.973, 3.917, 'A_H', 15, 'end', S1, dx=-8, dy=18)
        s += R.point(6.573, 2.852, S1, 5, 'Production en libre-échange') + R.t(6.573, 2.852, 'Q_H', 15, 'end', S1, dx=-8, dy=18)
        s += R.point(3.761, 5.382, ENCRE, 5, 'Consommation en libre-échange') + R.t(3.761, 5.382, 'C_H', 15, 'end', dx=-8, dy=5)
        s += R.t(8.6, 3.35, 'U_1', 15, 'start', GRIS) + R.t(8.6, 2.55, 'U_0', 15, 'start', GRIS)
        s += R.t(6.7, 4.1, 'importations de Y', 13, 'start', GRIS, math_=False) + R.t(5.15, 5.42, 'exportations de X', 13, 'middle', GRIS, dy=-8, math_=False)
        return s
    return figure(svg(560, 500, f'<defs>{defs_fleche(0)}</defs>' + c(Repere(52, 50, 460)), 'Libre-échange de la région H : la production passe de A_H à Q_H, la consommation en C_H se situe sur une courbe d’indifférence plus élevée'))


# ------------------------------------------------------------------ 1.4.2.1 et 1.4.2.5 (économétrie)

SAGITTAUX = {
    # nom, points de E, points de F (décalage horizontal, rang), flèches (i, j, flèche de la courbe), étiquettes
    0: ('f', [(0, 0), (-0.1, 1), (0.1, 2)], [(0, 0), (0.1, 1), (0, 2), (0.45, 2.2)], [(0, 0, -44), (1, 1, -30), (2, 3, 56)], {}),
    1: ('g', [(0.2, 0), (0, 1), (-0.25, 2), (0.45, 2)], [(0, 0), (0.1, 1), (0.45, 0.9), (0.4, 2)], [(0, 0, -44), (1, 1, -30), (2, 3, 70), (3, 3, -6)],
        {'E2': 'x', 'E3': 'x′', 'F3': 'y'}),
    2: ('f', [(0.15, 0), (0.05, 1), (-0.15, 2), (0.3, 2)], [(0, 0), (0.1, 1), (0.35, 2.15)], [(0, 0, -44), (1, 1, -30), (2, 2, 66), (3, 2, -6)], {}),
    3: ('g', [(0, 0), (-0.1, 1), (0.1, 2)], [(0, 0), (0.1, 1), (0, 2), (0.45, 2.2)], [(0, 0, -44), (1, 1, -30), (2, 3, 56)], {'F2': 'y'}),
    4: ('f', [(0.1, 0), (0, 1), (0.15, 2)], [(0, 0), (0.05, 1), (0.4, 2.2)], [(0, 0, -44), (1, 1, -30), (2, 2, 56)], {}),
    5: ('g', [(0, 0), (-0.1, 1), (0.1, 2)], [(0, 0), (0.1, 1), (0, 2), (0.45, 2.2)], [(0, 0, -44), (1, 1, -30), (2, 3, 56)], {'F2': 'y'}),
}


def sagittal(n):
    nom, E, F, fl, lab = SAGITTAUX[n]
    W, H = 374, 262
    ex, fx, y0, dy = 92, 262, 78, 52
    s = [f'<defs>{defs_fleche(3)}</defs>',
         f'<ellipse cx="{ex}" cy="140" rx="56" ry="92" fill="#F4EDE3" stroke="{ENCRE}" stroke-width="1.6"/>',
         f'<ellipse cx="{fx + 12}" cy="140" rx="64" ry="104" fill="#F4EDE3" stroke="{ENCRE}" stroke-width="1.6"/>',
         T(ex - 70, 146, 'E', 19, 'end'), T(fx + 88, 146, 'F', 19, 'start'), T(180, 23, nom, 20)]
    PE = [(ex - 10 + a * 60, y0 + b * dy) for a, b in E]
    PF = [(fx + a * 60, y0 + b * dy) for a, b in F]
    for i, j, fle in fl:
        (x1, y1), (x2, y2) = PE[i], PF[j]
        cyc = (y1 + y2) / 2 + fle * 2
        s.append(f'<path d="M{x1 + 6:.1f} {y1 + (-3 if fle < 0 else 3):.1f} Q{(x1 + x2) / 2:.1f} {cyc:.1f} {x2 - 7:.1f} {y2 + (-4 if fle <= 0 else 4):.1f}" fill="none" stroke="{ENCRE}" stroke-width="1.5" marker-end="url(#gtf3)"/>')
    for k, (x, y) in enumerate(PE):
        s.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.6" fill="{S1}"/>')
        if f'E{k}' in lab:
            s.append(T(x - 7, y + 6, lab[f'E{k}'], 16, 'end'))
    for k, (x, y) in enumerate(PF):
        s.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.6" fill="{S1}"/>')
        if f'F{k}' in lab:
            s.append(T(x + 9, y + 6, lab[f'F{k}'], 16, 'start'))
    return figure(svg(W, H, ''.join(s), 'Diagramme sagittal de l’application ' + nom + ' de E dans F'), 'gt-sag')


def droite_affine():
    def c(R):
        s = R.axes(6.2, 3.6, 'x', 'y', xmin=-3, ymin=-1)
        s = (R.ligne([(-3, -1), (6.2, -1)], ENCRE, 1.4, fleche='gtf0') + R.ligne([(0, -1.6), (0, 3.6)], ENCRE, 1.4, fleche='gtf0')
             + R.t(6.2, -1, 'x', 16, 'start', dx=6, dy=5) + R.t(0, 3.6, 'y', 16, 'end', dx=-8, dy=4))
        a, b = 0.6, 0.33
        s += R.ligne([(-3.2, a - 3.2 * b), (6, a + 6 * b)], S1, 2.4)
        s += R.ligne([(1.5, a + 1.5 * b), (3.5, a + 1.5 * b), (3.5, a + 3.5 * b)], GRIS, 1.4, fleche=None)
        s += R.t(2.5, a + 1.5 * b, '+1', 15, 'middle', GRIS, dy=20) + R.t(3.5, a + 2.5 * b, '+b', 15, 'start', GRIS, dx=8, dy=5)
        s += R.point(0, a, S1, 4.5, 'Ordonnée à l’origine a') + R.t(0, a, 'a', 16, 'end', dx=-8, dy=-6)
        return s
    return figure(svg(560, 330, f'<defs>{defs_fleche(0)}</defs>' + c(Repere(56, 200, 230)), 'Droite d’équation y = a + bx : ordonnée à l’origine a, hausse de b quand x augmente de 1'))


def exp_ln():
    def c(R):
        s = (R.ligne([(-4, 0), (6.2, 0)], ENCRE, 1.4, fleche='gtf0') + R.ligne([(0, -4.2), (0, 6.2)], ENCRE, 1.4, fleche='gtf0')
             + R.t(6.2, 0, 'x', 16, 'start', dx=6, dy=5) + R.t(0, 6.2, 'y', 16, 'end', dx=-8, dy=4))
        s += R.ligne([(-3.8, -3.8), (5.6, 5.6)], GRIS, 1.3, '5 5') + R.t(-3.8, -3.8, 'y = x', 15, 'start', GRIS, dx=6, dy=16)
        s += R.courbe(lambda x: math.exp(x), -4, math.log(6), S1, 2.4)
        s += R.courbe(lambda x: math.log(x), math.exp(-4.1), 6, S3, 2.4, n=200)
        s += R.point(0, 1, S1, 4.5, 'e⁰ = 1') + R.t(0, 1, '(0, 1)', 14, 'end', S1, dx=-8, dy=-4)
        s += R.point(1, 0, S3, 4.5, 'ln 1 = 0') + R.t(1, 0, '(1, 0)', 14, 'start', S3, dx=6, dy=18)
        s += R.t(1.98, 5.8, 'f(x) = e^x', 15, 'start', S1) + R.t(4.1, 2.2, 'f^{-1}(x) = ln x', 15, 'start', S3)
        return s
    return figure(svg(560, 536, f'<defs>{defs_fleche(0)}</defs>' + c(Repere(48, 230, 316)), 'Courbes de la fonction exponentielle et de la fonction logarithme népérien, symétriques par rapport à la droite y = x'))


def cone():
    """Surface z = √(x² + y²) sur [−6, 6]², projection axonométrique, facettes teintées selon la hauteur."""
    W, H = 560, 440
    n, L = 16, 6.0
    az, el = math.radians(-35), math.radians(28)
    sc = 21

    def proj(x, y, z):
        xr = x * math.cos(az) - y * math.sin(az)
        yr = x * math.sin(az) + y * math.cos(az)
        return W / 2 + sc * xr, 300 - sc * (z * 1.35 * math.cos(el) + yr * math.sin(el))
    f = lambda x, y: math.sqrt(x * x + y * y)
    zmax = f(L, L)
    tons = [(0xF1, 0xE4, 0xDF), (0xC9, 0x7A, 0x80), (0x8A, 0x1E, 0x2C)]

    def teinte(z):
        t = z / zmax * 2
        i = min(int(t), 1)
        u = t - i
        c = [round(tons[i][k] + (tons[i + 1][k] - tons[i][k]) * u) for k in range(3)]
        return '#%02X%02X%02X' % tuple(c)
    pas = 2 * L / n
    faces = []
    for i in range(n):
        for j in range(n):
            x0, y0 = -L + i * pas, -L + j * pas
            q = [(x0, y0), (x0 + pas, y0), (x0 + pas, y0 + pas), (x0, y0 + pas)]
            zs = [f(*p) for p in q]
            cx, cy = x0 + pas / 2, y0 + pas / 2
            prof = cx * math.sin(az) + cy * math.cos(az)
            faces.append((prof, q, zs))
    faces.sort(key=lambda t: -t[0])
    s = []
    for prof, q, zs in faces:
        pts = ' '.join('%.1f,%.1f' % proj(x, y, z) for (x, y), z in zip(q, zs))
        s.append(f'<polygon points="{pts}" fill="{teinte(sum(zs) / 4)}" stroke="#FFFDF8" stroke-width="0.5"/>')
    for (a, b, lab, dxl, dyl) in (((-L, -L - 1.2, 0), (L + 0.5, -L - 1.2, 0), 'x', 10, 14), ((L + 1.2, -L, 0), (L + 1.2, L + 0.5, 0), 'y', 12, 4)):
        p, q = proj(*a), proj(*b)
        s.append(f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="{ENCRE}" stroke-width="1.3" marker-end="url(#gtf0)"/>')
        s.append(T(q[0] + dxl, q[1] + dyl, lab, 16, 'middle'))
        for v in (-5, 0, 5):
            t = proj(v, -L - 1.2, 0) if lab == 'x' else proj(L + 1.2, v, 0)
            s.append(T(t[0] + (0 if lab == 'x' else 12), t[1] + (16 if lab == 'x' else 12), str(v).replace('-', '−'), 12, 'middle', GRIS, False))
    p, q = proj(-L, -L, 0), proj(-L, -L, 10.5)
    s.insert(0, f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="{ENCRE}" stroke-width="1.3" marker-end="url(#gtf0)"/>'
             + T(q[0] - 8, q[1] + 4, 'f(x, y)', 15, 'end'))
    leg = (f'<defs>{defs_fleche(0)}<linearGradient id="gtcone" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F1E4DF"/>'
           f'<stop offset=".5" stop-color="#C97A80"/><stop offset="1" stop-color="#8A1E2C"/></linearGradient></defs>'
           f'<rect x="{W - 46}" y="60" width="14" height="220" fill="url(#gtcone)" stroke="{FILET}"/>'
           + ''.join(T(W - 26, 284 - 220 * v / zmax, str(v), 12, 'start', GRIS, False) for v in (0, 2, 4, 6, 8)))
    return figure(svg(W, H, leg + ''.join(s), 'Surface représentative de la fonction f(x, y) = √(x² + y²), en forme de cône renversé'))


# ------------------------------------------------------------------ tables de correspondance

IMAGES_HTML = {  # images de assets/img/cours (nom sans extension)
    'corr_caus': cartes_correlation,
    'elephant': elephant,
    '17odd': odd,
    'BTCEUR': carnet,
    'mintzberg': mintzberg,
    'concurrence_supermarches': supermarches,
}
DESSINS_HTML = {  # dessins TikZ (empreinte)
    '362f37bd4b25': indifference,
    '924546c6dfda': arbre_trois_joueurs,
    '4b8dcd6f7cd9': arbre_mille_pattes,
    '4ff5aa957804': arbre_nature,
    '7c15f4bdfc8a': cpp_a,
    'd2db36fedb81': autarcie_a,
    '07daa72ced89': deux_cpp,
    'f59c57f14172': libre_echange_a,
    'eb2662614565': libre_echange_b,
    'ee62762bd460': hos_cpp,
    '07f59a4d5f94': hos_libre_echange,
}
ECO_HTML = {0: lambda: sagittal(0), 1: lambda: sagittal(1), 2: lambda: sagittal(2), 3: lambda: sagittal(3),
            4: lambda: sagittal(4), 5: lambda: sagittal(5), 6: droite_affine, 7: exp_ln, 8: cone}
IMG_ECO = re.compile(r'<img\b[^>]*\bsrc="[^"]*assets/img/eco/latex-(\d+)\.svg"[^>]*/?>')

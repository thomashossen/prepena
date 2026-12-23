"""Graphiques du sujet d'administrateur de l'Assemblée nationale 2024 (question n° 2), retracés par lecture numérique des images
du dossier (Bozio, Breda et Guillot, 2020). À relancer seulement si le dessin change : python3 annales_an_figures.py
Les points masqués par une autre courbe sont reconstitués par l'identité D9/D1 = (D9/D5) × (D5/D1)."""
import math
import os

DEST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/img/annales')

DONNEES = {
    'taux': {
        'P10': {1967: 0.287, 1968: 0.3029, 1969: 0.3214, 1970: 0.3222, 1971: 0.3244, 1972: 0.3264, 1973: 0.3299, 1974: 0.3365, 1975: 0.3432, 1976: 0.3516, 1977: 0.3594, 1978: 0.3631, 1979: 0.38, 1980: 0.3856, 1981: 0.3868, 1982: 0.3879, 1983: 0.3973, 1984: 0.4068, 1985: 0.4093, 1986: 0.4105, 1987: 0.4169, 1988: 0.4209, 1989: 0.4234, 1990: 0.4213, 1991: 0.4193, 1992: 0.4271, 1993: 0.4295, 1994: 0.4314, 1995: 0.4185, 1996: 0.4093, 1997: 0.4059, 1998: 0.4034, 1999: 0.4057, 2000: 0.3869, 2001: 0.366, 2002: 0.366, 2003: 0.3723, 2004: 0.3714, 2005: 0.3821, 2006: 0.3764, 2007: 0.3752, 2008: 0.3756, 2009: 0.3739, 2010: 0.3799, 2011: 0.3777, 2012: 0.3784, 2013: 0.3642, 2014: 0.3555, 2015: 0.3415},
        'P50': {1967: 0.287, 1968: 0.306, 1969: 0.3208, 1970: 0.3224, 1971: 0.3238, 1972: 0.3261, 1973: 0.3298, 1974: 0.3365, 1975: 0.3436, 1976: 0.3536, 1977: 0.3614, 1978: 0.3669, 1979: 0.383, 1980: 0.3887, 1981: 0.3897, 1982: 0.3918, 1983: 0.4006, 1984: 0.4099, 1985: 0.413, 1986: 0.4156, 1987: 0.421, 1988: 0.4255, 1989: 0.428, 1990: 0.4258, 1991: 0.4247, 1992: 0.4305, 1993: 0.4413, 1994: 0.449, 1995: 0.4504, 1996: 0.4563, 1997: 0.4546, 1998: 0.4525, 1999: 0.4539, 2000: 0.448, 2001: 0.4417, 2002: 0.4396, 2003: 0.4492, 2004: 0.4562, 2005: 0.4584, 2006: 0.4583, 2007: 0.4583, 2008: 0.4582, 2009: 0.4567, 2010: 0.4601, 2011: 0.4575, 2012: 0.4616, 2013: 0.4491, 2014: 0.4433, 2015: 0.4384},
        'P90': {1967: 0.2084, 1968: 0.2291, 1969: 0.2453, 1970: 0.2496, 1971: 0.2523, 1972: 0.2564, 1973: 0.2618, 1974: 0.2695, 1975: 0.2819, 1976: 0.2867, 1977: 0.2961, 1978: 0.2978, 1979: 0.3236, 1980: 0.3307, 1981: 0.3391, 1982: 0.346, 1983: 0.3596, 1984: 0.3735, 1985: 0.3781, 1986: 0.3799, 1987: 0.3822, 1988: 0.386, 1989: 0.3922, 1990: 0.3964, 1991: 0.4002, 1992: 0.4122, 1993: 0.4238, 1994: 0.4338, 1995: 0.4388, 1996: 0.4461, 1997: 0.4463, 1998: 0.4442, 1999: 0.4489, 2000: 0.4479, 2001: 0.445, 2002: 0.4451, 2003: 0.4526, 2004: 0.4583, 2005: 0.4604, 2006: 0.4608, 2007: 0.4604, 2008: 0.46, 2009: 0.4588, 2010: 0.4618, 2011: 0.459, 2012: 0.4638, 2013: 0.4654, 2014: 0.4671, 2015: 0.4675},
    },
    'd9d1': {
        'net': {1967: 3.686, 1968: 3.585, 1969: 3.459, 1970: 3.447, 1971: 3.447, 1972: 3.401, 1973: 3.284, 1974: 3.22, 1975: 3.168, 1976: 3.149, 1977: 3.102, 1978: 3.085, 1979: 3.043, 1980: 3.017, 1982: 2.96, 1984: 2.911, 1985: 2.928, 1986: 2.973, 1987: 2.985, 1988: 2.991, 1989: 3.049, 1991: 3.028, 1992: 3.002, 1993: 2.994, 1994: 2.999, 1995: 2.942, 1996: 2.928, 1997: 2.898, 1998: 2.9, 1999: 2.912, 2000: 2.922, 2001: 2.948, 2002: 2.97, 2003: 2.968, 2004: 2.938, 2005: 2.904, 2006: 2.901, 2007: 2.911, 2008: 2.886, 2009: 2.895, 2010: 2.85, 2011: 2.938, 2012: 2.865, 2013: 2.88, 2014: 2.907, 2015: 2.925},
        'cout': {1967: 3.308, 1968: 3.219, 1969: 3.097, 1970: 3.102, 1971: 3.105, 1972: 3.068, 1973: 2.975, 1974: 2.915, 1975: 2.893, 1976: 2.847, 1977: 2.811, 1978: 2.791, 1979: 2.775, 1980: 2.758, 1982: 2.763, 1984: 2.751, 1985: 2.768, 1986: 2.807, 1987: 2.807, 1988: 2.807, 1989: 2.881, 1991: 2.925, 1992: 2.905, 1993: 2.945, 1994: 2.996, 1995: 3.039, 1996: 3.098, 1997: 3.086, 1998: 3.089, 1999: 3.119, 2000: 3.225, 2001: 3.345, 2002: 3.375, 2003: 3.383, 2004: 3.386, 2005: 3.307, 2006: 3.334, 2007: 3.347, 2008: 3.313, 2009: 3.328, 2010: 3.259, 2011: 3.363, 2012: 3.297, 2013: 3.402, 2014: 3.494, 2015: 3.593},
        'brut': {1967: 3.605, 1968: 3.492, 1969: 3.365, 1970: 3.363, 1971: 3.363, 1972: 3.315, 1973: 3.201, 1974: 3.137, 1975: 3.089, 1976: 3.071, 1977: 3.018, 1978: 3.001, 1979: 2.969, 1980: 2.952, 1982: 2.904, 1984: 2.843, 1985: 2.865, 1986: 2.904, 1987: 2.909, 1988: 2.909, 1989: 2.955, 1991: 2.946, 1992: 2.922, 1993: 2.915, 1994: 2.932, 1995: 2.886, 1996: 2.876, 1997: 2.848, 1998: 2.858, 1999: 2.87, 2000: 2.893, 2001: 2.918, 2002: 2.938, 2003: 2.938, 2004: 2.912, 2005: 2.881, 2006: 2.879, 2007: 2.89, 2008: 2.862, 2009: 2.873, 2010: 2.829, 2011: 2.918, 2012: 2.841, 2013: 2.858, 2014: 2.883, 2015: 2.898},
    },
    'd5d1': {
        'net': {1967: 1.77, 1968: 1.724, 1969: 1.677, 1970: 1.681, 1971: 1.684, 1972: 1.659, 1973: 1.632, 1974: 1.61, 1975: 1.594, 1976: 1.594, 1977: 1.585, 1978: 1.571, 1979: 1.567, 1980: 1.568, 1982: 1.537, 1984: 1.517, 1985: 1.518, 1986: 1.511, 1987: 1.505, 1988: 1.51, 1989: 1.524, 1991: 1.521, 1992: 1.521, 1993: 1.523, 1994: 1.534, 1995: 1.52, 1996: 1.518, 1997: 1.508, 1998: 1.504, 1999: 1.506, 2000: 1.506, 2001: 1.503, 2002: 1.491, 2003: 1.489, 2004: 1.476, 2005: 1.462, 2006: 1.459, 2007: 1.462, 2008: 1.462, 2009: 1.461, 2010: 1.459, 2011: 1.473, 2012: 1.452, 2013: 1.456, 2014: 1.461, 2015: 1.463},
        'cout': {1967: 1.77, 1968: 1.724, 1969: 1.677, 1970: 1.681, 1971: 1.684, 1972: 1.659, 1973: 1.632, 1974: 1.61, 1975: 1.594, 1976: 1.594, 1977: 1.585, 1978: 1.578, 1979: 1.574, 1980: 1.576, 1982: 1.545, 1984: 1.526, 1985: 1.528, 1986: 1.524, 1987: 1.517, 1988: 1.523, 1989: 1.537, 1991: 1.533, 1992: 1.534, 1993: 1.555, 1994: 1.583, 1995: 1.61, 1996: 1.644, 1997: 1.64, 1998: 1.633, 1999: 1.638, 2000: 1.665, 2001: 1.701, 2002: 1.682, 2003: 1.697, 2004: 1.701, 2005: 1.663, 2006: 1.677, 2007: 1.683, 2008: 1.682, 2009: 1.679, 2010: 1.673, 2011: 1.685, 2012: 1.673, 2013: 1.676, 2014: 1.688, 2015: 1.729},
    },
    'd9d5': {
        'net': {1967: 2.08, 1968: 2.083, 1969: 2.06, 1970: 2.052, 1971: 2.047, 1972: 2.048, 1973: 2.012, 1974: 1.999, 1975: 1.988, 1976: 1.984, 1977: 1.963, 1978: 1.962, 1979: 1.941, 1980: 1.923, 1982: 1.925, 1984: 1.919, 1985: 1.929, 1986: 1.967, 1987: 1.984, 1988: 1.982, 1989: 2.003, 1991: 1.991, 1992: 1.974, 1993: 1.966, 1994: 1.955, 1995: 1.935, 1996: 1.929, 1997: 1.922, 1998: 1.929, 1999: 1.935, 2000: 1.94, 2001: 1.959, 2002: 1.99, 2003: 1.993, 2004: 1.991, 2005: 1.986, 2006: 1.988, 2007: 1.991, 2008: 1.974, 2009: 1.982, 2010: 1.953, 2011: 1.995, 2012: 1.973, 2013: 1.979, 2014: 1.991, 2015: 2.0},
        'cout': {1967: 1.865, 1968: 1.867, 1969: 1.849, 1970: 1.846, 1971: 1.844, 1972: 1.849, 1973: 1.823, 1974: 1.809, 1975: 1.816, 1976: 1.787, 1977: 1.773, 1978: 1.768, 1979: 1.763, 1980: 1.75, 1982: 1.788, 1984: 1.804, 1985: 1.812, 1986: 1.844, 1987: 1.851, 1988: 1.842, 1989: 1.873, 1991: 1.908, 1992: 1.896, 1993: 1.893, 1994: 1.893, 1995: 1.887, 1996: 1.885, 1997: 1.883, 1998: 1.892, 1999: 1.905, 2000: 1.935, 2001: 1.967, 2002: 2.005, 2003: 1.993, 2004: 1.991, 2005: 1.988, 2006: 1.988, 2007: 1.989, 2008: 1.97, 2009: 1.981, 2010: 1.949, 2011: 1.996, 2012: 1.973, 2013: 2.032, 2014: 2.07, 2015: 2.078},
    },
}

B, BL, OC = '#8A1E2C', '#1F5673', '#B07D12'


def fr(x, d):
    return f'{x:.{d}f}'.replace('.', ',')


def tracer(nom, series, ymin, ymax, grad, dec, pct=False, W=400, H=330, L=44, R=6, T=16, Bm=None):
    """series : [(libellé, couleur, tirets, points)] ; légende en bas, valeur finale au bout de chaque courbe."""
    x0, x1 = 1967, 2015
    rangs, x = [[]], L
    for lib, coul, tirets, _ in series:   # légende sur plusieurs lignes si nécessaire
        w = 30 + 8.7 * len(lib) + 18
        if x + w > W + 18 and rangs[-1]:
            rangs.append([])
            x = L
        rangs[-1].append((x, lib, coul, tirets))
        x += w
    Bm = 44 + 23 * len(rangs)
    H += 23 * (len(rangs) - 1)
    R += 40
    fx = lambda a: L + (W - L - R) * (a - x0) / (x1 - x0)
    fy = lambda v: T + (H - T - Bm) * (ymax - v) / (ymax - ymin)
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="Public Sans, Arial, sans-serif" font-size="16" fill="#1D1B18">',
         f'<rect width="{W}" height="{H}" fill="#FFFEFB"/>']
    for g in grad:
        s.append(f'<line x1="{L}" x2="{W - R}" y1="{fy(g):.1f}" y2="{fy(g):.1f}" stroke="{"#1D1B18" if g == ymin else "#D9D4C7"}"/>'
                 f'<text x="{L - 8}" y="{fy(g) + 5.5:.1f}" text-anchor="end">{fr(g * (100 if pct else 1), 0 if pct else 1)}</text>')
    for a in (1970, 1980, 1990, 2000, 2010):
        s.append(f'<line x1="{fx(a):.1f}" x2="{fx(a):.1f}" y1="{fy(ymin):.1f}" y2="{fy(ymin) + 5:.1f}" stroke="#1D1B18"/>'
                 f'<text x="{fx(a):.1f}" y="{fy(ymin) + 22:.1f}" text-anchor="middle">{a}</text>')
    fins = []
    for lib, coul, tirets, pts in series:
        p = ' '.join(f'{fx(a):.1f},{fy(v):.1f}' for a, v in sorted(pts.items()))
        s.append(f'<polyline fill="none" stroke="{coul}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"'
                 + (f' stroke-dasharray="{tirets}"' if tirets else '') + f' points="{p}"/>')
        fins.append([fy(pts[2015]), coul, pts[2015]])
    fins.sort()
    for i in range(1, len(fins)):
        fins[i][0] = max(fins[i][0], fins[i - 1][0] + 17)
    for y, coul, v in fins:
        s.append(f'<text x="{fx(2015) + 6:.1f}" y="{y + 5:.1f}" font-size="15">{fr(v * (100 if pct else 1), dec)}</text>')
    for k, rang in enumerate(rangs):
        y = H - 14 - 23 * (len(rangs) - 1 - k)
        for x, lib, coul, tirets in rang:
            s.append(f'<line x1="{x:.0f}" x2="{x + 24:.0f}" y1="{y}" y2="{y}" stroke="{coul}" stroke-width="3"' + (f' stroke-dasharray="{tirets}"' if tirets else '') + '/>'
                     f'<text x="{x + 30:.0f}" y="{y + 5.5}">{lib}</text>')
    s.append('</svg>')
    open(os.path.join(DEST, nom), 'w', encoding='utf-8').write('\n'.join(s))


# ------------------------------------------------------------------ sujets 2019 et 2021, d'après les captures transmises le 22 décembre 2026
AN2019 = {'recettes': [(2014, 3.4), (2015, 2.8), (2016, 1.4), (2017, 2.7)],
          'depenses': [(2010, 199.1), (2011, 204.9), (2012, 210.9), (2013, 218.1), (2014, 217.9), (2015, 215.7), (2016, 212.8), (2017, 218.7)],
          'desendettement': [(2013, 5.0), (2014, 5.51), (2015, 5.49), (2016, 5.38), (2017, 5.21)]}
# variations lues sur les barres, en points ; la dernière barre (2000-2016) est en rythme décennal : multipliée par 1,6, elle redonne
# les parts publiées par Autor (2019) : peu qualifiés 31,4 → 30,6 ; moyens 38,4 → 23,3 ; très qualifiés 30,2 → 46,2
AN2021A = [(-1.0, -0.9, 0.0, 0.7), (-2.3, -4.5, -4.8, -2.3), (3.3, 5.3, 4.8, 1.6)]
AN2021B = {'sans': [(2.8, 3.5, 3.7), (-4.7, -4.5, -2.9), (1.9, 0.8, -0.9)], 'avec': [(-0.1, 1.0, 1.5), (-1.6, -3.5, -1.0), (1.7, 2.4, -0.5)]}
TETE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="Public Sans, Arial, sans-serif" font-size="16" fill="#1D1B18"><rect width="{W}" height="{H}" fill="#FFFEFB"/>'


def ecrire(nom, s):
    open(os.path.join(DEST, nom), 'w', encoding='utf-8').write('\n'.join(s + ['</svg>']))


def ligne(nom, pts, coul, ymin, ymax, dec, unite='', dessous=(), W=480, H=250, titre=''):
    L, R, T, Bm = 40, 40, 34, 40
    fx = lambda i: L + (W - L - R) * i / (len(pts) - 1)
    fy = lambda v: T + (H - T - Bm) * (ymax - v) / (ymax - ymin)
    s = [TETE.format(W=W, H=H)] + ([f'<text x="20" y="20" font-size="14.5">{titre}</text>'] if titre else [])
    s += [f'<line x1="{fx(i):.1f}" x2="{fx(i):.1f}" y1="{T}" y2="{H - Bm}" stroke="#D9D4C7"/><text x="{fx(i):.1f}" y="{H - 14}" text-anchor="middle">{a}</text>' for i, (a, _) in enumerate(pts)]
    s.append(f'<line x1="{L - 20}" x2="{W - R + 20}" y1="{H - Bm}" y2="{H - Bm}" stroke="#1D1B18"/>')
    s.append(f'<polyline fill="none" stroke="{coul}" stroke-width="2.6" stroke-linejoin="round" points="{" ".join(f"{fx(i):.1f},{fy(v):.1f}" for i, (_, v) in enumerate(pts))}"/>')
    for i, (a, v) in enumerate(pts):
        s.append(f'<circle cx="{fx(i):.1f}" cy="{fy(v):.1f}" r="5" fill="{coul}"/><text x="{fx(i):.1f}" y="{fy(v) + (26 if a in dessous else -13):.1f}" text-anchor="middle" font-weight="600">{fr(v, dec)}{unite}</text>')
    ecrire(nom, s)


def depenses(nom, pts, W=480, H=350):
    """Barres (échelle de gauche, qui commence à 185 comme dans le sujet) et évolution annuelle (échelle de droite)."""
    L, R, T, Bm = 52, 50, 40, 78
    n, pas = len(pts), (W - L - R) / len(pts)
    fg = lambda v: T + (H - T - Bm) * (225 - v) / 40
    fd = lambda v: T + (H - T - Bm) * (4 - v) / 6
    s = [TETE.format(W=W, H=H), f'<text x="6" y="20" font-size="14.5">Milliards d’euros</text><text x="{W - 6}" y="20" font-size="14.5" text-anchor="end">Évolution, en %</text>']
    for g in range(185, 226, 10):
        s.append(f'<line x1="{L}" x2="{W - R}" y1="{fg(g):.1f}" y2="{fg(g):.1f}" stroke="{"#1D1B18" if g == 185 else "#D9D4C7"}"/><text x="{L - 8}" y="{fg(g) + 5.5:.1f}" text-anchor="end">{g}</text>')
    s += [f'<text x="{W - R + 8}" y="{fd(g) + 5.5:.1f}">{str(g).replace("-", "−")}</text>' for g in range(-2, 5)]
    for i, (a, v) in enumerate(pts):
        x = L + pas * i
        s.append(f'<rect x="{x + pas * .2:.1f}" y="{fg(v):.1f}" width="{pas * .6:.1f}" height="{fg(185) - fg(v):.1f}" fill="{B}" fill-opacity=".8"/><text x="{x + pas / 2:.1f}" y="{H - Bm + 22}" text-anchor="middle">{a}</text>')
    ev = [(L + pas * (i + .5), fd(100 * (pts[i][1] / pts[i - 1][1] - 1))) for i in range(1, n)]
    s.append(f'<polyline fill="none" stroke="#FFFEFB" stroke-width="7" stroke-linejoin="round" points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in ev)}"/>')
    s.append(f'<polyline fill="none" stroke="{BL}" stroke-width="3.2" stroke-linejoin="round" points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in ev)}"/>')
    s += [f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.5" fill="{BL}" stroke="#FFFEFB" stroke-width="1.5"/>' for x, y in ev]
    y = H - 14
    s.append(f'<rect x="{L}" y="{y - 12}" width="18" height="14" fill="{B}" fill-opacity=".8"/><text x="{L + 26}" y="{y}">Dépenses (à gauche)</text><line x1="{L + 200}" x2="{L + 224}" y1="{y - 5}" y2="{y - 5}" stroke="{BL}" stroke-width="3.2"/><text x="{L + 231}" y="{y}">Évolution (à droite)</text>')
    ecrire(nom, s)


def variations(nom, panneaux, periodes, ymin, ymax, grad, W=440, hp=236):
    """panneaux : [(titre, [(valeurs peu qualifiés), (moyens), (très qualifiés)])] ; teinte de plus en plus soutenue au fil des périodes."""
    L, k = 44, len(periodes)
    dt = 26 if panneaux[0][0] else 8
    H = (hp + dt + 48) * len(panneaux) + 40
    op = [.28, .48, .7, 1][-k:] if k == 4 else [.32, .62, 1]
    s = [TETE.format(W=W, H=H)]
    for j, (titre, groupes) in enumerate(panneaux):
        x0, x1, haut = L, W - 10, (hp + dt + 48) * j + dt
        bas = haut + hp
        fy = lambda v: haut + hp * (ymax - v) / (ymax - ymin)
        if titre:
            s.append(f'<text x="{(x0 + x1) / 2:.0f}" y="{haut - 7}" text-anchor="middle" font-weight="600">{titre}</text>')
        for g in grad:
            s.append(f'<line x1="{x0}" x2="{x1:.0f}" y1="{fy(g):.1f}" y2="{fy(g):.1f}" stroke="{"#1D1B18" if g == 0 else "#D9D4C7"}"/><text x="{x0 - 8}" y="{fy(g) + 5.5:.1f}" text-anchor="end">{("+" if g > 0 else "") + str(g).replace("-", "−")}</text>')
        lg = (x1 - x0) / 3
        for q, (vals, coul, lib) in enumerate(zip(groupes, (B, OC, BL), ('Peu', 'Moyennement', 'Très'))):
            b = lg * .8 / k
            for i, v in enumerate(vals):
                x, h = x0 + lg * (q + .1) + b * i, max(1.5, abs(fy(v) - fy(0)))
                s.append(f'<rect x="{x:.1f}" y="{min(fy(v), fy(0)) if v else fy(0) - .8:.1f}" width="{b - 1.5:.1f}" height="{h:.1f}" fill="{coul}" fill-opacity="{op[i]}"/>')
            s.append(f'<text x="{x0 + lg * (q + .5):.1f}" y="{bas + 17}" text-anchor="middle" font-size="15">{lib}</text><text x="{x0 + lg * (q + .5):.1f}" y="{bas + 34}" text-anchor="middle" font-size="15">qualifiés</text>')
    w = 105
    xl = (W - w * k) / 2
    s += [f'<rect x="{xl + w * i:.0f}" y="{H - 27}" width="15" height="15" fill="#1D1B18" fill-opacity="{op[i] * .8:.2f}"/><text x="{xl + w * i + 21:.0f}" y="{H - 14}" font-size="14.5">{p}</text>' for i, p in enumerate(periodes)]
    ecrire(nom, s)


def sujets_2019_2021():
    ligne('an-2019-recettes.svg', AN2019['recettes'], B, 0, 4, 1, dessous=(2016,), titre='Milliards d’euros')
    depenses('an-2019-depenses.svg', AN2019['depenses'])
    ligne('an-2019-desendettement.svg', AN2019['desendettement'], OC, 4.6, 5.6, 2, dessous=(2013,))
    variations('an-2021-emplois.svg', [('', AN2021A)], ('1970-1980', '1980-1990', '1990-2000', '2000-2016'), -5, 6, (-4, -2, 0, 2, 4, 6))
    variations('an-2021-diplomes.svg', [('Sans diplôme supérieur', AN2021B['sans']), ('Diplômés du supérieur', AN2021B['avec'])], ('1980-1990', '1990-2000', '2000-2016'), -5, 4, (-4, -2, 0, 2, 4), hp=200)



if __name__ == '__main__':
    D = DONNEES
    tracer('an-2024-cotisations.svg', [('Premier décile', B, '', D['taux']['P10']), ('Médiane', BL, '8 5', D['taux']['P50']), ('Neuvième décile', OC, '2 5', D['taux']['P90'])],
           .20, .50, (.20, .25, .30, .35, .40, .45, .50), 0, pct=True)
    tracer('an-2024-d9d1.svg', [('Salaire net', BL, '', D['d9d1']['net']), ('Salaire brut', OC, '2 5', D['d9d1']['brut']), ('Coût salarial', B, '', D['d9d1']['cout'])],
           2.6, 3.8, (2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8), 2)
    tracer('an-2024-d5d1.svg', [('Salaires net et brut', BL, '', D['d5d1']['net']), ('Coût salarial', B, '', D['d5d1']['cout'])], 1.4, 1.8, (1.4, 1.5, 1.6, 1.7, 1.8), 2)
    tracer('an-2024-d9d5.svg', [('Salaire net', BL, '', D['d9d5']['net']), ('Coût salarial', B, '', D['d9d5']['cout'])], 1.7, 2.1, (1.7, 1.8, 1.9, 2.0, 2.1), 2)
    sujets_2019_2021()

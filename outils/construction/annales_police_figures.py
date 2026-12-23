# -*- coding: utf-8 -*-
"""Les deux graphiques du sujet d'officier de police 2026 (questions 3 et 4), tracés par lecture numérique des images du sujet
(Brief.eco et Veracash) à la demande de l'auteur (23 décembre 2026, 20 h 47). Les deux échelles superposées du sujet deviennent deux
graphiques l'un sous l'autre. Le taux directeur suit les dates d'effet publiées par la BCE ; les mois d'inflation cachés par la courbe
bleue (juillet à décembre 2011, novembre 2013, mai et juin 2014, mars 2023) sont rétablis à partir des mois voisins.
À relancer seulement si le dessin change : python3 annales_police_figures.py"""
from annales_an_figures import B, BL, TETE, ecrire, fr

INFLATION = [2.8, 2.7, 2.7, 2.6, 2.5, 3.0, 3.0, 3.0, 2.7,                                    # avril à décembre 2011
             2.7, 2.7, 2.7, 2.5, 2.4, 2.4, 2.5, 2.6, 2.6, 2.4, 2.2, 2.2,
             2.0, 1.9, 1.7, 1.2, 1.5, 1.6, 1.6, 1.3, 1.0, 0.7, 0.9, 0.8,
             0.8, 0.7, 0.5, 0.7, 0.5, 0.5, 0.4, 0.4, 0.3, 0.4, 0.3, -0.2,
             -0.6, -0.3, -0.1, 0.2, 0.6, 0.5, 0.5, 0.4, 0.2, 0.4, 0.1, 0.3,
             0.3, -0.1, 0.0, -0.3, -0.1, 0.0, 0.2, 0.2, 0.4, 0.5, 0.6, 1.1,
             1.7, 2.0, 1.5, 1.9, 1.4, 1.3, 1.3, 1.5, 1.6, 1.4, 1.5, 1.3,
             1.3, 1.1, 1.4, 1.2, 2.0, 2.0, 2.2, 2.1, 2.1, 2.3, 1.9, 1.5,
             1.4, 1.5, 1.4, 1.7, 1.2, 1.3, 1.0, 1.0, 0.8, 0.7, 1.0, 1.3,
             1.4, 1.2, 0.7, 0.3, 0.1, 0.3, 0.4, -0.2, -0.3, -0.3, -0.3, -0.3,
             0.9, 0.9, 1.3, 1.6, 2.0, 1.9, 2.2, 3.0, 3.4, 4.1, 4.9, 5.0,
             5.1, 5.9, 7.4, 7.4, 8.1, 8.6, 8.9, 9.1, 9.9, 10.6, 10.1, 9.2,
             8.6, 8.5, 6.9, 7.0, 6.1, 5.5, 5.3, 5.2, 4.3, 2.9, 2.4, 2.9,
             2.8, 2.6, 2.4, 2.4, 2.6]                                                        # janvier à mai 2024
DIRECTEUR = [(2011.28, 1.25), (2011.53, 1.5), (2011.86, 1.25), (2011.95, 1.0), (2012.53, .75), (2013.35, .5), (2013.87, .25), (2014.44, .15),
             (2014.69, .05), (2016.21, 0), (2022.57, .5), (2022.70, 1.25), (2022.84, 2.0), (2022.97, 2.5), (2023.10, 3.0), (2023.22, 3.5),
             (2023.35, 3.75), (2023.47, 4.0), (2023.58, 4.25), (2023.72, 4.5), (2024.45, 4.25)]
# premier trimestre 2000 au troisième trimestre 2024 (99 trimestres)
DETTE_PIB = [59.6, 59.4, 58.8, 58.7, 57.7, 58.7, 58.6, 58.1, 58.6, 59.9, 59.5, 60.3, 62.0, 63.9, 64.4, 64.3,
         65.1, 66.3, 65.8, 65.9, 66.8, 67.2, 66.9, 67.4, 67.0, 66.2, 65.8, 64.5, 65.8, 66.5, 65.5, 64.4,
         66.0, 66.1, 66.9, 69.5, 73.9, 79.7, 81.3, 83.2, 85.3, 87.1, 85.3, 85.3, 86.9, 88.0, 87.1, 88.1,
         90.3, 91.3, 90.0, 90.7, 92.3, 93.5, 92.7, 93.6, 94.9, 95.4, 95.0, 95.1, 96.7, 96.7, 95.9, 96.0,
         98.5, 99.5, 98.4, 98.3, 100.5, 100.6, 99.2, 98.0, 98.4, 98.3, 98.3, 97.8, 98.7, 98.9, 99.2, 97.3,
         103.4, 112.7, 114.9, 115.6, 117.0, 114.5, 114.9, 112.9, 114.4, 113.2, 113.2, 111.8, 112.4, 111.5, 111.5, 109.5,
         111.0, 112.3, 113.7]
DETTE_MD = [865, 872, 879, 886, 886, 906, 913, 913, 926, 953, 960, 974, 1008, 1042, 1062, 1069,
         1089, 1123, 1130, 1143, 1164, 1184, 1191, 1204, 1218, 1211, 1225, 1211, 1252, 1286, 1286, 1272,
         1319, 1333, 1353, 1394, 1475, 1564, 1604, 1631, 1679, 1733, 1713, 1726, 1774, 1814, 1808, 1835,
         1889, 1923, 1903, 1916, 1957, 1997, 1991, 2011, 2052, 2072, 2079, 2072, 2126, 2140, 2140, 2140,
         2187, 2221, 2208, 2194, 2255, 2282, 2282, 2262, 2296, 2309, 2330, 2323, 2364, 2377, 2418, 2391,
         2445, 2642, 2675, 2662, 2750, 2770, 2845, 2825, 2913, 2919, 2960, 2953, 3021, 3048, 3089, 3103,
         3164, 3231, 3303]


def _cadre(s, x0, x1, fy, grad, fmt, titre, haut, annees, fx, bas, base):
    s.append(f'<text x="{x0 - 40}" y="{haut - 14:.0f}" font-weight="600">{titre}</text>')
    for g in grad:
        s.append(f'<line x1="{x0}" x2="{x1}" y1="{fy(g):.1f}" y2="{fy(g):.1f}" stroke="{"#1D1B18" if g == base else "#D9D4C7"}"/>'
                 f'<text x="{x0 - 8}" y="{fy(g) + 5.5:.1f}" text-anchor="end">{fmt(g)}</text>')
    for a in annees:
        s.append(f'<line x1="{fx(a):.1f}" x2="{fx(a):.1f}" y1="{bas:.1f}" y2="{bas + 5:.1f}" stroke="#1D1B18"/>'
                 f'<text x="{fx(a):.1f}" y="{bas + 22:.1f}" text-anchor="middle">{a}</text>')


def _etiq(s, x, y, lignes, coul, ancre='end'):
    for i, (t, gras) in enumerate(lignes):
        s.append(f'<text x="{x:.1f}" y="{y + 18 * i:.1f}" text-anchor="{ancre}" fill="{coul}" font-weight="{700 if gras else 400}">{t}</text>')


def inflation():
    W, H, x0, x1 = 480, 600, 48, 462
    s = [TETE.format(W=W, H=H)]
    fx = lambda t: x0 + (x1 - x0) * (t - 2011.25) / (2024.55 - 2011.25)
    h1, b1 = 48, 318
    f1 = lambda v: h1 + (b1 - h1) * (11 - v) / 12
    ans = (2012, 2014, 2016, 2018, 2020, 2022, 2024)
    _cadre(s, x0, x1, f1, (0, 2, 4, 6, 8, 10), str, 'Taux d’inflation annuel de la zone euro, en %', h1, ans, fx, b1, 0)
    pts = [(fx(2011 + (3 + i + .5) / 12), f1(v)) for i, v in enumerate(INFLATION)]
    s.append(f'<polyline fill="none" stroke="{B}" stroke-width="2.4" stroke-linejoin="round" points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}"/>')
    i = INFLATION.index(10.6)
    s += [f'<circle cx="{pts[j][0]:.1f}" cy="{pts[j][1]:.1f}" r="4" fill="{B}"/>' for j in (i, len(pts) - 1)]
    _etiq(s, pts[i][0] - 10, pts[i][1] + 6, [('octobre 2022', 0), ('10,6 %', 1)], B)
    _etiq(s, x1, pts[-1][1] + 26, [('mai 2024', 0), ('2,6 %', 1)], B)
    h2, b2 = 400, 566
    f2 = lambda v: h2 + (b2 - h2) * (5 - v) / 5
    _cadre(s, x0, x1, f2, (0, 1, 2, 3, 4, 5), str, 'Taux d’intérêt directeur de la BCE, en %', h2, ans, fx, b2, 0)
    d = f'M{fx(DIRECTEUR[0][0]):.1f},{f2(DIRECTEUR[0][1]):.1f}' + ''.join(f'H{fx(t):.1f}V{f2(v):.1f}' for t, v in DIRECTEUR[1:])
    s.append(f'<path d="{d}" fill="none" stroke="{BL}" stroke-width="3"/><circle cx="{fx(2024.45):.1f}" cy="{f2(4.25):.1f}" r="4.5" fill="{BL}"/>')
    _etiq(s, fx(2022.4), f2(4.25) + 4, [('12 juin 2024', 0), ('4,25 %', 1)], BL)
    ecrire('police-2026-inflation-bce.svg', s)


def dette():
    W, H, x0, x1 = 480, 600, 58, 462
    s = [TETE.format(W=W, H=H)]
    n = len(DETTE_PIB)
    fx = lambda t: x0 + (x1 - x0) * (t - 2000) / (n / 4)
    ans = (2000, 2004, 2008, 2012, 2016, 2020, 2024)
    h1, b1 = 48, 288
    f1 = lambda v: h1 + (b1 - h1) * (120 - v) / 70
    _cadre(s, x0, x1, f1, (50, 60, 70, 80, 90, 100, 110, 120), str, 'Dette publique de la France, en % du PIB', h1, ans, fx, b1, 50)
    pts = [(fx(2000 + (i + .5) / 4), f1(v)) for i, v in enumerate(DETTE_PIB)]
    s.append(f'<polyline fill="none" stroke="{B}" stroke-width="2.8" stroke-linejoin="round" points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}"/>')
    s.append(f'<circle cx="{pts[-1][0]:.1f}" cy="{pts[-1][1]:.1f}" r="4" fill="{B}"/>')
    _etiq(s, x1, f1(88), [('3ᵉ trimestre 2024', 0), ('113,7 %', 1)], B)
    h2, b2 = 372, 566
    mil = lambda v: f'{v // 1000}\u202f{v % 1000:03d}' if v >= 1000 else str(v)
    f2 = lambda v: h2 + (b2 - h2) * (3900 - v) / 3900
    _cadre(s, x0, x1, f2, (0, 1000, 2000, 3000), mil, 'Dette publique de la France, en milliards d’euros', h2, ans, fx, b2, 0)
    pas = (x1 - x0) / n
    s += [f'<rect x="{x0 + pas * i + .7:.1f}" y="{f2(v):.1f}" width="{pas - 1.4:.1f}" height="{b2 - f2(v):.1f}" fill="{BL}"/>' for i, v in enumerate(DETTE_MD)]
    _etiq(s, fx(2018.6), f2(3303) + 6, [('3ᵉ trimestre 2024', 0), ('3\u202f303 milliards', 1)], BL)
    ecrire('police-2026-dette-publique.svg', s)


if __name__ == '__main__':
    inflation()
    dette()

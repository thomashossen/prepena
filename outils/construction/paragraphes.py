"""Découpe d'une partie rédigée en un seul bloc en paragraphes (trois au plus par titre), demande de l'auteur du
17 décembre 2026 (11 h 04) pour 5.3.1 « Les finances publiques » et 5.4.2.4 « Économie de la santé ».

Les blocs qui ne sont pas du texte courant (propositions et démonstrations, encadrés, « À retenir ») restent tels
quels ; les paragraphes supplémentaires vont aux blocs de texte les plus longs. Chaque coupure se fait entre deux
phrases, hors formule et hors accolade, près du tiers ou de la moitié du bloc, de préférence devant une phrase qui
ouvre une articulation (« Mais », « Ensuite », « Enfin »…)."""
import re

MARQUEURS = ('Mais', 'Ensuite', 'Enfin', 'Reste', 'Au-delà', 'En revanche', 'Ainsi', 'Encore', 'Cette', 'Ces', 'Ce ',
             'Or ', 'Toutefois', 'Pourtant', 'Par ailleurs', 'Du côté', 'En France', 'Dans', 'La troisième', 'La seconde',
             'La deuxième', 'Le second', 'Le troisième', 'D\'autre part', 'De même', 'En pratique', 'Depuis', 'À ')


def _phrases(t):
    """Positions de début de phrase sûres (hors maths, hors accolades)."""
    pos = []
    for m in re.finditer(r'(?<=[.!?])\s+(?=[A-ZÉÈÀÂÎÔÇ])', t):
        avant = t[:m.start()]
        if avant.count('$') % 2 or avant.count('{') != avant.count('}'):
            continue
        if re.search(r'(?:\b[A-Z]|p|vol|n°|cf|etc|al|art|ch)\.$', avant[-6:]):
            continue
        pos.append(m.end())
    return pos


def _couper(t, n):
    if n <= 1:
        return [t]
    pos = _phrases(t)
    if not pos:
        return [t]
    L = len(t)
    coupes, prec = [], 0
    for k in range(1, n):
        cible = L * k / n
        cand = [p for p in pos if p > prec + L * 0.15 and p < L - L * 0.12]
        if not cand:
            break
        fen = [p for p in cand if abs(p - cible) < L * 0.14 and t[p:].startswith(MARQUEURS)]
        p = min(fen or cand, key=lambda p: abs(p - cible))
        coupes.append(p)
        prec = p
    morceaux, d = [], 0
    for p in coupes:
        morceaux.append(t[d:p].rstrip())
        d = p
    morceaux.append(t[d:].strip())
    return morceaux


def en_paragraphes(texte, maxi=3):
    blocs = texte.split('\n\n')
    est_texte = [not b.lstrip().startswith('\\begin') for b in blocs]
    n = {i: 1 for i, e in enumerate(est_texte) if e}
    if not n:
        return texte
    while sum(n.values()) < maxi:
        i = max(n, key=lambda i: len(blocs[i].split()) / n[i])
        if len(blocs[i].split()) / (n[i] + 1) < 110:   # pas de paragraphe trop court
            break
        n[i] += 1
    out = []
    for i, b in enumerate(blocs):
        out.extend(_couper(b, n[i]) if i in n else [b])
    return '\n\n'.join(out)


def appliquer(structure):
    """structure : (titre, intro, [(titre, texte), …]) d'une page, ou sous-section dont les éléments sont des pages."""
    titre, intro, elements = structure
    neufs = []
    for e in elements:
        if isinstance(e[1], str) and len(e) == 2:
            neufs.append((e[0], en_paragraphes(e[1])))
        else:
            neufs.append(appliquer(e))
    return (titre, intro, neufs)

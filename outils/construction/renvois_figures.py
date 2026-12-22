"""Numéros des figures et des tableaux cités dans le texte (22 décembre 2026).

Les renvois « figure 4.17 » viennent des \\ref de la source, numérotés avant l'insertion des figures interactives et des
tableaux ajoutés au site. Cette passe finale relit le numéro porté par la légende de la figure visée et l'écrit dans le
renvoi. Elle ne touche qu'aux liens dont le texte est un numéro et dont la cible porte une légende numérotée."""
import glob
import os
import re

LIEN = re.compile(r'(<a [^>]*href="([^"#]*)#([^"]+)"[^>]*>)(\d+\.\d+)(</a>)')
LEGENDE = re.compile(r'(Figure interactive|Figure|Tableau)(?:\s|&nbsp;|\u00a0|<[^>]+>)*(\d+\.\d+)')
AVANT = re.compile(r'(?:figure|tableau|graphique)s?[^.]{0,40}$', re.I)


def _numero(page, ident):
    i = page.find('id="' + ident + '"')
    if i < 0:
        return None
    d = page.rfind('<', 0, i)
    m = LEGENDE.search(page, d, i + 80000)
    if not m:
        return None
    # une autre section commencée avant la légende : la cible n'est pas une figure
    if re.search(r'<h[23][ >]', page[d:m.start()]):
        return None
    return m.group(2)


def tout(racine):
    racine = os.path.abspath(racine)
    pages, corr, total, sans = {}, 0, 0, []
    fichiers = [f for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True) if '/outils/' not in f and '/vendor/' not in f]
    for f in fichiers:
        t = open(f, encoding='utf-8').read()

        def rep(m):
            nonlocal corr, total
            avant = re.sub(r'<[^>]+>', '', t[max(0, m.start() - 300):m.start()])[-60:]
            if not AVANT.search(avant):
                return m.group(0)
            cible = os.path.normpath(os.path.join(os.path.dirname(f), m.group(2))) if m.group(2) else f
            if cible not in pages:
                pages[cible] = open(cible, encoding='utf-8').read() if os.path.exists(cible) else ''
            n = _numero(pages[cible], m.group(3))
            total += 1
            if n is None:
                sans.append((os.path.basename(f), m.group(3)))
                return m.group(0)
            corr += n != m.group(4)
            return m.group(1) + n + m.group(5)

        u = LIEN.sub(rep, t)
        if u != t:
            open(f, 'w', encoding='utf-8').write(u)
    print('RENVOIS :', total, 'renvois à une figure ou à un tableau,', corr, 'numéros remis à jour, sans légende :', sans)

# -*- coding: utf-8 -*-
"""verif_ressources.py RACINE : chaque script, feuille de style, image, cadre et page cités par une page du site existe bien
dans le dossier livré, en français et en anglais. Écrit le 24 décembre 2026 : une livraison était partie sans en/assets/js,
et le menu, les questions courtes et les problèmes ne répondaient plus en anglais. Code de sortie 1 s'il manque un fichier."""
import collections, glob, html, os, re, sys
from urllib.parse import unquote

ATTR = re.compile(r'<(script|link|img|iframe|a|source)\b[^>]*?\s(?:data-)?(?:src|href)="([^"]+)"', re.I)
OBLIGATOIRES = ['assets/js/site.js', 'assets/js/site-donnees.js', 'assets/js/glossaire-donnees.js', 'assets/js/graphes-cours.js', 'assets/js/annales.js', 'assets/js/trouver.js', 'assets/js/recherche.js', 'assets/texte/lots.js']


def controler(racine):
    manque, vus, n = collections.Counter(), {}, 0
    for f in glob.glob(racine + '/*.html') + glob.glob(racine + '/*/*.html') + glob.glob(racine + '/en/*/*.html'):
        rel = os.path.relpath(f, racine)
        if rel.startswith('outils'):
            continue
        n += 1
        d = os.path.dirname(f)
        base = '404.html' in rel
        for m in ATTR.finditer(open(f, encoding='utf8').read()):
            u = html.unescape(m.group(2)).split('#')[0].split('?')[0]
            if not u or base or re.match(r'(?:[a-z]+:|//|/|\$)', u, re.I) or "'" in u or '{' in u:
                continue
            p = os.path.normpath(os.path.join(d, unquote(u)))
            if p not in vus:
                vus[p] = os.path.exists(p)
            if not vus[p]:
                manque[os.path.relpath(p, racine)] += 1
    for o in OBLIGATOIRES:
        for l in ('', 'en/'):
            if not os.path.exists(os.path.join(racine, l + o)):
                manque[l + o + ' (obligatoire)'] += 1
    return n, len(vus), manque


if __name__ == '__main__':
    n, r, manque = controler(sys.argv[1].rstrip('/'))
    print(f'RESSOURCES : {n} pages, {r} fichiers cités, {len(manque)} absents')
    for k, v in manque.most_common(20):
        print('  ', v, k)
    sys.exit(1 if manque else 0)

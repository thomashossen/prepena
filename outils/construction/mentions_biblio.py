# -*- coding: utf-8 -*-
"""Bibliographie : aucune mention de consultation, de téléchargement, de mise à jour ou de version datée (demande de l'auteur, 23 décembre 2026, 22 h 09).
L'année de la référence et le lien suffisent. Restent les mots qui font partie d'un titre (« Perspectives du commerce mondial et statistiques, mise à jour
d'octobre 2026 », « Version consolidée du traité… ») et les numéros de version (« Version 3.4 »). Dernière passe de la construction, après liens_morts."""
import glob
import os
import re
import sys

E = r'(?:\s|&nbsp;|\u00a0|\u202f)'
MOIS = r'(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)'
DATE = rf'(?:(?:1{E}*(?:er|<sup>er</sup>)|\d{{1,2}}){E}+{MOIS}{E}+\d{{4}}|{MOIS}{E}+\d{{4}}|\d{{1,2}}/\d{{1,2}}/\d{{4}}|\d{{4}})'
VERBE = rf"(?:[Cc]onsultée?s?|[Tt]éléchargée?s?|[Mm]ises?{E}à{E}jour|(?:[Dd]onnées{E})?[Ee]xtraites?|[Vv]ersion(?:{E}(?:modifiée|consolidée|révisée))?)"
MENTION = rf"{VERBE}{E}+(?:du|le|au|en|de|d’|d'){E}*{DATE}"
REGLES = [
    (re.compile(rf'{E}*\({MENTION}\)'), ''),                                   # (Consulté le 11 mai 2024)
    (re.compile(rf'(?:,{E}*{MENTION})+(?=[\].,;<{chr(32)}]|$)'), ''),           # , mise à jour du 8 octobre 2026
    (re.compile(rf'(?<=[.>]){E}+{MENTION}\.'), ''),                           # Mise à jour du 11 décembre 2026.
    (re.compile(rf'{E}+Page{E}de{E}la{E}BCE,{E}données{E}de{E}détention{E}mises{E}à{E}jour{E}mensuellement\.'), ''),
    (re.compile(rf'{E}*\(mise{E}à{E}jour\)'), ''),
    (re.compile(rf'{E}*\(version{E}Nov\.{E}2001\)'), ''),
    (re.compile(rf'{E}*\((?:annual{E}update{E}of|Updated){E}[A-Za-z0-9,\s\u00a0]+?20\d\d\)'), ''),   # titres anglais : (Updated October 14, 2026)
]
TITRES = re.compile(rf'mise{E}à{E}jour{E}d’octobre{E}2026')                    # titre de la publication de l'Organisation mondiale du commerce
REF = re.compile(r'<p\b[^>]*(?:id="ref-|class="ref-gen")[^>]*>.*?</p>', re.S)


def nettoyer(t):
    garde = []
    t = TITRES.sub(lambda m: garde.append(m.group(0)) or '\ue010', t)
    for r, n in REGLES:
        t = r.sub(n, t)
    return re.sub('\ue010', lambda m: garde.pop(0), t)


def passer(site, montrer=False):
    n, k = 0, 0
    for f in glob.glob(os.path.join(site, '**', '*.html'), recursive=True):
        if os.path.relpath(f, site).split(os.sep)[0] in ('outils', 'en', '.git'):
            continue
        with open(f, encoding='utf8') as h:
            s = h.read()
        c = []
        t = REF.sub(lambda m: (lambda a, b: (c.append((a, b)) if a != b else None, b)[1])(m.group(0), nettoyer(m.group(0))), s)
        if c:
            n += len(c)
            k += 1
            if montrer:
                for a, b in c:
                    print(re.sub(r'<[^>]+>', '', b)[:330])
            else:
                with open(f, 'w', encoding='utf8') as h:
                    h.write(t)
    print('MENTIONS : %d références allégées dans %d fichiers' % (n, k))


if __name__ == '__main__':
    passer(sys.argv[1], len(sys.argv) > 2)

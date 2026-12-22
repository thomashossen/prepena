# -*- coding: utf-8 -*-
"""Prépare une feuille de traduction : unités d'une série de pages absentes de la mémoire, numérotées.

Usage : python3 extraire.py RACINE NOM motif [motif…]
Un motif est un chemin de page (jokers admis) ou « qcm:préfixe », « glossaire », « site », « figures ».
Écrit /tmp/tr/lots/NOM.txt (numéro|français) et NOM.json (numéro → empreinte et texte masqué)."""
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import memoire as M
import unites as U
from lxml import html as LH

SORTIE = '/tmp/tr/lots'
DONNEES = {}


def donnees(racine, nom):
    if nom not in DONNEES:
        s = open(os.path.join(racine, 'assets/js', nom + '.js'), encoding='utf8').read()
        DONNEES[nom] = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
    return DONNEES[nom]


def fragments(txt):
    """Unités d'une chaîne HTML (donnée JSON)."""
    r = LH.fragment_fromstring('<div>' + txt + '</div>')
    s = []
    U._unites_de(r, s)
    return [u.normaliser() for u in s]


def chaines(racine, m):
    """Chaînes de texte des fichiers de données, dans l'ordre."""
    if m.startswith('qcm'):
        p = m.partition(':')[2]
        for u, qs in donnees(racine, 'qcm-donnees').items():
            if u.startswith(p):
                for q in qs:
                    yield q['q']
                    yield from q['o']
                    for c in ('e', 'm'):
                        if isinstance(q.get(c), str) and c == 'e':
                            yield q[c]
    elif m.startswith('donnees:'):
        import donnees as N
        n = m.partition(':')[2] + '-donnees'
        yield from N.textes(n, donnees(racine, n))
    elif m == 'glossaire':
        for g in donnees(racine, 'glossaire-donnees').values():
            yield g['t']
            yield g.get('d') or ''


def main():
    racine, nom, motifs = sys.argv[1], sys.argv[2], sys.argv[3:]
    mem, vus, lignes, table = M.Memoire(), set(), [], {}
    mots = 0

    def ajouter(u):
        nonlocal mots
        if mem.chercher(u.masque) is not None:
            return
        a, m, b = M.noyau(u.masque)
        x = M.COMPTE.match(m)
        if x:
            m, u.apercu = x.group(1), re.sub(r' \(\d+\)$', '', u.apercu)
        k = U.empreinte(m)
        if k in vus or k in mem.t or not U.LETTRES.search(re.sub(r'\{\d+\}|</?\w+>', '', m)):
            return
        vus.add(k)
        n = len(lignes) + 1
        ap = u.apercu[len(a):] if a else u.apercu
        if b:
            ap = ap[:len(ap) - len(b)]
        lignes.append('%d|%s' % (n, ap))
        table[n] = (k, m)
        mots += len(re.findall(r'\w{2,}', ap))

    for m in motifs:
        if m.startswith(('qcm', 'donnees:')) or m == 'glossaire':
            for t in chaines(racine, m):
                if t:
                    for u in fragments(t):
                        ajouter(u)
        else:
            for f in sorted(glob.glob(os.path.join(racine, m))):
                for u in U.unites(U.lire(f))[0]:
                    ajouter(u)
    os.makedirs(SORTIE, exist_ok=True)
    open(f'{SORTIE}/{nom}.txt', 'w', encoding='utf8').write('\n'.join(lignes) + '\n')
    json.dump(table, open(f'{SORTIE}/{nom}.json', 'w'), ensure_ascii=False)
    print(nom, len(lignes), 'unités,', mots, 'mots')


if __name__ == '__main__':
    main()

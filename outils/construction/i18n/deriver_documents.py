# -*- coding: utf-8 -*-
"""Traduction des corrigés repris par annales_renvois_documents.py, sans retraduire le paragraphe : l'anglais en mémoire reçoit les mêmes
renvois « document N » que le français. Usage : python3 i18n/deriver_documents.py RACINE (pages construites avant les renvois).
Les passages que la règle ne sait pas dériver sont écrits dans /tmp/tr/lots/renvois.txt, à traduire à la main (importer.py)."""
import glob
import json
import os
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [ICI, os.path.dirname(ICI)]
import annales
import annales_renvois_documents as A
import memoire as M
import unites as U

JOINT = re.compile(r'(\{\d+\}),? (?:included in the documents|in the documents|quoted in the documents|reproduced in the set of documents|in the document included in the set'
                   r'|in the editorial included in the documents|whose note is included in the documents|whose study is presented in the documents)(?=[,.])')
sans = lambda m: re.sub(r'</?\w+>', '', m)


def types(page):
    """Nature de chaque renvoi, dans l'ordre de la page : a (ajouté), r (à la place d'une citation), l (déjà écrit en toutes lettres)."""
    return [(m.group(1) or 'l', m.group(2)) for m in re.finditer(r'(?:<span data-r="(\w)" data-b="([^"]*)">)?<a class="cite ren-doc"', page)]


def est_renvoi(a):
    return 'ren-doc' in U.classes(a)


def deriver(u0, u1, en, ident, T, rang):
    """Anglais de u1 à partir de l'anglais de u0 ; None si une étape échoue. rang : nombre de renvois déjà rencontrés dans la page."""
    f0 = sans(u0.masque)
    for ids, _a, _b, x, y in A.REMPLACER:
        if ident in ids and x in en:
            en = en.replace(x, y)
    n0 = re.sub(r'\{(\d+)\}', lambda m: U.texte_brut(u0.atomes[int(m.group(1)) - 1]), f0)
    for ids, a, _b, x in A.AJOUTER:
        if ident in ids and n0.startswith(a):
            en += ' ' + x
    if A.DANS_LE_DOSSIER.search(re.sub(r'\u00a0', ' ', n0)):
        en = JOINT.sub(r'\1', en)
        en = re.sub(r' notes in the document included in the set\.', ' notes.', en)
    i0, ordre, carte, plains = 0, 0, {}, []
    a0, a1 = u0.atomes, u1.atomes
    suite = {}
    for j, a in enumerate(a1, 1):
        if est_renvoi(a):
            t, b = T[rang + ordre]
            ordre += 1
            if t == 'a':
                suite[i0] = j
            elif t == 'r':
                if a0[i0].get('href') != '#' + b:
                    return None, ordre, 'ordre'
                i0 += 1
                carte[i0] = ('r', j)
            else:
                plains.append((re.search(r'\d+', U.texte_brut(a)).group(0), j))
        else:
            i0 += 1
            carte[i0] = ('s', j)
    if i0 != len(a0):
        return None, ordre, 'atomes'

    def un(m):
        art, k, poss, reste = m.group(1) or '', int(m.group(2)), m.group(3) or '', en[m.end():m.end() + 40]
        t, j = carte[k]
        if t == 'r':
            return '⟦%d⟧%s' % (j, poss)
        if k in suite:
            if poss:
                raise ValueError('possessif')
            r = re.sub(r'</?\w+>', '', reste)
            v = '' if not r.strip() or re.match(r'\s*[.,;:)!?”]', r) else ','
            return '%s⟦%d⟧, ⟦%d⟧%s' % (art, j, suite[k], v)
        return '%s⟦%d⟧%s' % (art, j, poss)
    try:
        e = re.sub(r'(\b[Tt]he )?\{(\d+)\}(’s)?', un, en)
    except ValueError as x:
        return None, ordre, str(x)
    for n, j in plains:
        e2 = re.sub(r'\b[Dd]ocuments? ' + n + r'(?!\d)', '⟦%d⟧' % j, e, count=1)
        if e2 == e:                                     # « documents 8 and 9 » : le second numéro est seul
            e2 = re.sub(r'(?<=⟧)((?:, \d+)*)( and |, )' + n + r'(?!\d)', lambda m: m.group(1) + m.group(2) + '⟦%d⟧' % j, e, count=1)
        if e2 == e:
            return None, ordre, 'document ' + n
        e = e2
    e = e.replace('⟦', '{').replace('⟧', '}')
    if sorted(re.findall(r'\{\d+\}', e)) != sorted(re.findall(r'\{\d+\}', u1.masque)) or sorted(re.findall(r'<\d+>', e)) != sorted(re.findall(r'<\d+>', u1.masque)):
        return None, ordre, 'compte'
    return e, ordre, ''


def main():
    racine, mem = sys.argv[1], M.Memoire()
    ecrits, rates = [], []
    for f in sorted(glob.glob(os.path.join(racine, 'annales', '*.html'))):
        ident = os.path.basename(f)[:-5]
        s = open(f, encoding='utf8').read()
        if 'ren-doc' in s or 'ann-doc-n' not in s:
            continue
        s = A.complements(s, ident)
        T = types(annales.lier_documents(A.completer(s, ident, trace=True)))
        p1 = annales.lier_documents(A.completer(s, ident))
        U0, U1 = U.unites(U.lire(s, True))[0], U.unites(U.lire(p1, True))[0]
        if len(U0) != len(U1):
            print('ÉCART', ident, len(U0), len(U1))
            continue
        rang = 0
        C = {re.sub('[\u202f\u00a0]', ' ', fr): en for ids, _n, fr, en in A.COMPLEMENTS if ident in ids}
        for u in U1:
            m = M.noyau(u.masque)[1]
            if m in C:
                ecrits.append((U.empreinte(m), m, C.pop(m)))
        if C:
            print('COMPLÉMENT NON TROUVÉ', ident, list(C)[0][:80])
        for u0, u1 in zip(U0, U1):
            n = sum(est_renvoi(a) for a in u1.atomes or [])
            if u0.masque == u1.masque:
                rang += n
                continue
            en = mem.t.get(U.empreinte(M.noyau(u0.masque)[1]))
            x, _, motif = deriver(u0, u1, en, ident, T, rang) if en else (None, 0, 'absent')
            rang += n
            m = M.noyau(u1.masque)[1]
            if x:
                ecrits.append((U.empreinte(m), m, x))
            else:
                rates.append((ident, motif, m, en))
    if '--essai' not in sys.argv:
        M.ecrire('20-annales', ecrits)
    json.dump([list(x) for x in ecrits], open('/tmp/tr/derives.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(len(ecrits), 'paragraphes dérivés,', len(rates), 'à traduire')
    for r in rates:
        print('  ', r[0], '|', r[1], '|', r[2][:160], '||', (r[3] or '')[:200])


if __name__ == '__main__':
    main()

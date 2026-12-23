# -*- coding: utf-8 -*-
"""Lecture des littéraux d'un script (chaînes et gabarits `…${…}…`), en vue de la traduction des générateurs.

`noeuds(src)` rend la liste des littéraux de premier niveau : (début, fin, délimiteur, morceaux). Un morceau est soit une
chaîne brute, soit un tuple (début, fin) pour une expression `${…}`, dont les littéraux se lisent à leur tour avec `noeuds`."""
import re

AVANT_REGEX = re.compile(r'(?:^|[(,=:\[!&|?{};+\-*%~^<>]|\breturn|\btypeof|\bcase)\s*$')


def noeuds(src, i=0, fin=None):
    fin = len(src) if fin is None else fin
    out = []
    while i < fin:
        c = src[i]
        if c == '/' and src.startswith('//', i):
            j = src.find('\n', i)
            i = fin if j < 0 else j
        elif c == '/' and src.startswith('/*', i):
            j = src.find('*/', i + 2)
            i = fin if j < 0 else j + 2
        elif c == '/' and AVANT_REGEX.search(src[max(0, i - 40):i]):
            j, crochet = i + 1, False
            while j < fin and (src[j] != '/' or crochet):
                if src[j] == '\\':
                    j += 1
                elif src[j] == '[':
                    crochet = True
                elif src[j] == ']':
                    crochet = False
                elif src[j] == '\n':
                    break
                j += 1
            i = j + 1
        elif c in '\'"':
            j = i + 1
            while j < fin and src[j] != c:
                j += 2 if src[j] == '\\' else 1
            out.append((i, j + 1, c, [src[i + 1:j]]))
            i = j + 1
        elif c == '`':
            n = gabarit(src, i)
            out.append(n)
            i = n[1]
        else:
            i += 1
    return out


def gabarit(src, i):
    deb, j, morceaux, txt = i, i + 1, [], i + 1
    while src[j] != '`':
        if src[j] == '\\':
            j += 2
        elif src.startswith('${', j):
            morceaux.append(src[txt:j])
            k = accolade(src, j + 1)
            morceaux.append((j + 2, k))
            j = txt = k + 1
        else:
            j += 1
    morceaux.append(src[txt:j])
    return deb, j + 1, '`', morceaux


def accolade(src, i):
    """Position de l'accolade fermante de celle qui s'ouvre en i, littéraux sautés."""
    n = 0
    while True:
        c = src[i]
        if c in '\'"':
            i += 1
            while src[i] != c:
                i += 2 if src[i] == '\\' else 1
        elif c == '`':
            i = gabarit(src, i)[1] - 1
        elif c == '{':
            n += 1
        elif c == '}':
            n -= 1
            if n == 0:
                return i
        elif c == '/' and src[i + 1] not in '/*' and AVANT_REGEX.search(src[max(0, i - 40):i]):
            i += 1
            while src[i] != '/':
                i += 2 if src[i] == '\\' else 1
        i += 1

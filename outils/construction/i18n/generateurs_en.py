# -*- coding: utf-8 -*-
"""Version anglaise des générateurs écrits pour le site : textes des littéraux de gen_js, phrase par phrase.

Mémoire : en/generateurs.mem (« français masqué ⇥ anglais »). Dans un texte, {k} remplace une expression `${…}`, une formule
`$…$` ou une balise à attributs ; les mots français des formules (\\text{…}) sont des entrées à part.

  python3 generateurs_en.py --feuille NOM code…   écrit /tmp/tr/lots/NOM.txt, feuille des textes absents de la mémoire
  python3 generateurs_en.py --ranger NOM fichier  range les traductions « numéro|anglais » (« = » : inchangé)
  python3 generateurs_en.py --reste               textes encore absents, par générateur"""
import glob
import json
import os
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ICI)
import js_gabarits as J

JS = os.path.join(ICI, '..', 'gen_js')
MEMOIRE = os.path.join(ICI, 'en', 'generateurs.mem')
EXPR = 0xE000
TEXTE = re.compile(r'(\\\\(?:text|mathrm|textit|textbf)\{)([^{}]*)(\})')
BALISE = re.compile(r'<[a-z]+ [^>]*>')
LETTRES = re.compile(r'[^\W\d_]{2,}')


def memoire():
    D = {}
    if os.path.exists(MEMOIRE):
        for l in open(MEMOIRE, encoding='utf8'):
            a, _, b = l.rstrip('\n').partition('\t')
            D[a] = b
    return D


class Texte:
    """Un littéral : chaîne masquée et pièces correspondant aux repères."""

    def __init__(self, src, n):
        self.src, self.deb, self.fin, self.q, mor = src, n[0], n[1], n[2], n[3]
        self.expr = [m for m in mor if isinstance(m, tuple)]
        k, t = 0, ''
        for m in mor:
            if isinstance(m, tuple):
                t += chr(EXPR + k)
                k += 1
            else:
                t += m
        self.brut = t
        avant = src[max(0, n[0] - 12):n[0]]
        nu = re.sub(r'[\ue000-\uf8ff]', '', t)
        self.math = bool(re.search(r'formule\($', avant)) or ('$' not in nu.replace('\\$', '') and re.search(r'\\\\(?:frac|times|left|text|mathrm|beta|alpha|quad|begin|iff|leq|geq|sum|approx|Rightarrow|sqrt|bar|star|varepsilon|Delta|pi|gamma)', nu) is not None and '<p>' not in nu)
        self.pieces = []
        if self.math:
            return
        out, pos, self.suite = '', 0, []        # suite : texte et pièces dans l'ordre, sans passer par les repères
        for m in re.finditer(r'(?<!\\)\$(?:[^$]|(?<=\\)\$)*?(?<!\\)\$|<[a-z]+ [^>]*>|[\ue000-\uf8ff]', t):
            out += t[pos:m.start()] + '{%d}' % (len(self.pieces) + 1)
            self.suite += [(0, t[pos:m.start()]), (1, m.group(0))]
            self.pieces.append(m.group(0))
            pos = m.end()
        self.masque = out + t[pos:]
        self.suite.append((0, t[pos:]))

    def montrer(self):
        def v(m):
            p = self.pieces[int(m.group(1)) - 1]
            for i, (a, b) in enumerate(self.expr):
                p = p.replace(chr(EXPR + i), '${' + re.sub(r'\s+', ' ', self.src[a:b]) + '}')
            p = p.replace('\\\\', '\\')
            return '{%s=%s}' % (m.group(1), p if len(p) < 46 else p[:44] + '…')
        return re.sub(r'\{(\d+)\}', v, self.masque)


def a_traduire(masque):
    return bool(LETTRES.search(re.sub(r'\{\d+\}|</?[a-z0-9]+/?>|&[a-z]+;|\\\\u[0-9a-f]{4}|\\u[0-9a-f]{4}', ' ', masque)))


def identifiants(src):
    """Littéraux comparés ou servant de clef dans le script : jamais traduits."""
    ids = set()
    for m in re.finditer(r"(?:[=!]==?\s*|\bcase\s+|\[\s*)'([^'\\]*)'(?=\s*[\])&|?:;,]|\s*$)", src):
        if not m.group(0).startswith('['):
            ids.add(m.group(1))
    for m in re.finditer(r"'([^'\\]*)'\s*[=!]==?", src):
        ids.add(m.group(1))
    return ids


def parcourir(src, a=0, b=None):
    for n in J.noeuds(src, a, b):
        t = Texte(src, n)
        yield t
        for x, y in t.expr:
            yield from parcourir(src, x, y)


def unites(src):
    ids = identifiants(src)
    vus = set()
    for t in parcourir(src):
        for p in ([t.brut] if t.math else [p for p in t.pieces if p.startswith('$')]):
            for m in TEXTE.finditer(p):
                if LETTRES.search(m.group(2)) and m.group(2) not in vus:
                    vus.add(m.group(2))
                    yield re.sub(r'[\ue000-\uf8ff]', '{0}', m.group(2)), 'formule : ' + m.group(2), None
        if t.math or not a_traduire(t.masque) or t.masque in vus:
            continue
        if t.masque in ids or re.fullmatch(r"use strict", t.masque):
            continue
        vus.add(t.masque)
        yield t.masque, t.montrer(), t


# abréviations françaises des formules : partout, puis générateur par générateur
SIGLES = {'*': {'PIB': 'GDP', 'TMS': 'MRS', 'PPA': 'PPP', 'MR': 'BR', 'VAN': 'NPV'},
          'int1': {'CC': 'CA', 'CK': 'KA', 'CF': 'FA', 'RNDB': 'GNDI', 'RP': 'PI', 'RS': 'SI'},
          'int3': {'BC': 'TB', 'TC': 'CR'}, 'mic1': {'EC': 'CE'}, 'mic25': {'CE': 'EB'}, 'mic27': {'EC': 'CE'}, 'mic28': {'SC': 'CS'},
          'mic6': {'CF': 'FC', 'CV': 'VC', 'CM': 'AC', 'CVM': 'AVC', 'Cm': 'MC'},
          'mic22': {'CM': 'AC', 'CT': 'SR'}, 'mic26': {'CM': 'AC', 'PS': 'DWL', 'SC': 'CS', 'SP': 'PS'},
          'mic17': {'PS': 'DWL'}, 'mic8': {'SC': 'CS', 'SP': 'PS', 'PS': 'DWL'}, 'com3': {'SC': 'CS', 'SP': 'PS'}, 'com15': {'SC': 'CS', 'SP': 'PS'}}
CODE = ['*']


def sigles(p):
    d = {**SIGLES['*'], **SIGLES.get(CODE[0], {})}
    return re.sub(r'(?<![A-Za-z\\])(%s)(?![A-Za-z])' % '|'.join(sorted(d, key=len, reverse=True)), lambda m: d[m.group(1)], p)


def nombres_math(p):
    p = re.sub(r'(?<=\d)\{,\}', '.', p)
    p = re.sub(r'(?:~|\\\\[ ,;:]| )+(?=\\\\%)', '', p)
    return re.sub(r'(?<=\d)\\\\,(?=\d{3}(?!\d))', ',', p)


def typographie(t):
    t = nombres_math(re.sub(r'(?:\\u00a0|\u00a0|\u202f| )%', '%', t))
    t = re.sub(r'«[ \u00a0\u202f]*', '“', re.sub(r'[ \u00a0\u202f]*»', '”', t))
    return re.sub(r'[ \u00a0\u202f]+([;:!?])', r'\1', t)


def traduire(src, D, manq, a=0, b=None, ids=None):
    ids = identifiants(src) if ids is None else ids
    b = len(src) if b is None else b
    out, pos = '', a
    for n in J.noeuds(src, a, b):
        t = Texte(src, n)

        def exprs(s):
            return re.sub(r'[\ue000-\uf8ff]', lambda m: '${' + traduire(src, D, manq, *t.expr[ord(m.group(0)) - EXPR], ids) + '}', s)

        def math(p):
            def x(m):
                c = re.sub(r'[\ue000-\uf8ff]', '{0}', m.group(2))
                if not LETTRES.search(m.group(2)):
                    return m.group(0)
                if c not in D:
                    manq.append(c)
                    return m.group(0)
                r = D[c] if D[c] != '=' else c
                q = re.findall(r'[\ue000-\uf8ff]', m.group(2))
                for y in q:
                    r = r.replace('{0}', y, 1)
                return m.group(1) + r + m.group(3)
            return exprs(nombres_math(sigles(TEXTE.sub(x, p))))
        if t.math:
            r = math(t.brut)
        else:
            def piece(p):
                return math(p) if p[0] == '$' else exprs(p)
            en = None
            if a_traduire(t.masque) and t.masque not in ids and t.masque != 'use strict':
                en = D.get(t.masque)
                if en is None:
                    manq.append(t.masque)
            if en in (None, '='):
                r = ''.join(piece(x) if k else typographie(x) for k, x in t.suite)
            else:
                r = re.sub(r'\{(\d+)\}', lambda m: piece(t.pieces[int(m.group(1)) - 1]) if 0 < int(m.group(1)) <= len(t.pieces) else m.group(0), en)
        out += src[pos:n[0]] + t.q + r + t.q
        pos = n[1]
    return out + src[pos:b]


def typo(t):
    t = re.sub(r'(^|[\s(\[—–>/])"', r'\1“', t).replace('"', '”')
    t = re.sub(r"(^|[\s(\[—–>“])'(?=\w)", r'\1‘', t).replace("'", '’')
    return t


def ranger(nom, fichier):
    F = json.load(open(f'/tmp/tr/lots/{nom}.json', encoding='utf8'))
    D = memoire()
    n, alertes, vus = 0, [], set()
    for l in open(fichier, encoding='utf8'):
        k, _, en = l.rstrip('\n').partition('|')
        if k not in F:
            continue
        vus.add(k)
        fr, en = F[k], typo(en)
        if en != '=':
            a, b = re.findall(r'\{\d+\}', fr), re.findall(r'\{\d+\}', en)
            e = []
            if set(b) - set(a):
                alertes.append(f'{k} REFUSÉ repères inconnus {set(b) - set(a)}')
                continue
            if sorted(a) != sorted(b):
                e.append('repères ôtés ou répétés %s' % sorted(set(a) ^ set(b)) if set(a) != set(b) else 'repères répétés')
            x, y = re.findall(r'</?\w+>', fr), re.findall(r'</?\w+>', en)
            if sorted(x) != sorted(y):
                e.append('balises')
            if re.search(r'[«»`]|\d,\d{1,2}(?!\d)| [;:!?]|(?<!\\)\\(?!\\|u)', en):
                e.append('typographie')
            if e:
                alertes.append(k + ' ' + ' ; '.join(e) + ' | ' + en[:90])
            if fr[:1] in ' \u00a0' and en[:1] != fr[:1] and en[:1] not in ':;,.':
                en = fr[:1] + en
            if fr[-1:] == ' ' and not en.endswith(' '):
                en += ' '
        D[fr] = en
        n += 1
    with open(MEMOIRE, 'w', encoding='utf8') as f:
        for a in D:
            f.write(a + '\t' + D[a] + '\n')
    print(nom, n, 'rangées sur', len(F), '; mémoire', len(D), '; manquent', [int(k) for k in F if k not in vus][:12])
    print('\n'.join('   ' + x for x in alertes))


def feuille(nom, codes):
    D, vus, lignes, F = memoire(), set(), [], {}
    for c in codes:
        src = open(os.path.join(JS, c + '.js'), encoding='utf8').read()
        lignes.append('# ' + c)
        for m, vue, t in unites(src):
            if m in D or m in vus:
                continue
            vus.add(m)
            k = str(len(F) + 1)
            F[k] = m
            lignes.append(k + '|' + vue.replace('\n', '⏎'))
    open(f'/tmp/tr/lots/{nom}.txt', 'w', encoding='utf8').write('\n'.join(lignes) + '\n')
    json.dump(F, open(f'/tmp/tr/lots/{nom}.json', 'w', encoding='utf8'), ensure_ascii=False)
    print(nom, len(F), 'textes', sum(len(x.split()) for x in lignes), 'mots', os.path.getsize(f'/tmp/tr/lots/{nom}.txt'), 'octets')


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == '--feuille':
        feuille(a[1], a[2:])
    elif a[0] == '--ranger':
        ranger(a[1], a[2])
    elif a[0] == '--reste':
        D = memoire()
        for f in sorted(glob.glob(os.path.join(JS, '*.js'))):
            n = [m for m, v, t in unites(open(f, encoding='utf8').read()) if m not in D]
            if n:
                print(os.path.basename(f)[:-3], len(n))

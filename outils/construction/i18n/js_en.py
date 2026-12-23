"""Version anglaise des scripts flash.js et figures.js : chaque littéral de chaîne français est
remplacé par sa traduction (dictionnaire i18n/en/js.dico, une entrée « français ⟶ anglais » par
littéral, sans les guillemets). Usage : python3 i18n/js_en.py fichier.js [...] (réécrit sur place),
ou python3 i18n/js_en.py --manquants fichier.js [...] (liste les littéraux français non traduits).
"""
import os
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
FLECHE = ' ⟶ '
LIT = re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"")
COMMENT = re.compile(r'/\*.*?\*/|(?<![:\\])//[^\n]*', re.S)


def dico():
    out = {}
    f = os.path.join(ICI, 'en', os.environ.get('DICO', 'js.dico'))
    if os.path.exists(f):
        for ligne in open(f, encoding='utf-8').read().split('\n'):
            if FLECHE in ligne and not ligne.startswith('##'):
                a, b = ligne.split(FLECHE, 1)
                out[a] = b
    return out


def francais(s):
    t = re.sub(r'\\\\\(.*?\\\\\)|\\\\\[.*?\\\\\]|\\\\[A-Za-z]+|<[^>]*>', ' ', s)
    return bool(re.search(r"[àâéèêëîïôûùçœÀÉÈ]|\b(le|la|les|des|du|de|et|est|une?|on|par|pour|sur|avec|dans|sont|vaut|si|ou|que|qui|au|aux|en|soit|donc|puis|axe|nuage)\b", t, re.I))


def litteraux(src):
    """(début, fin, contenu, guillemet) des littéraux hors commentaires."""
    masque = COMMENT.sub(lambda m: re.sub(r'[^\n]', ' ', m.group(0)), src)
    for m in LIT.finditer(masque):
        q = "'" if m.group(1) is not None else '"'
        yield m.start(), m.end(), src[m.start() + 1:m.end() - 1], q


ESP = r'(?:\\u00a0|\\u202f|[   ])'
MONNAIE = re.compile('^' + ESP + r'(k|M|Md)?€')
UNITE = {None: '', 'k': 'k', 'M': 'm', 'Md': 'bn'}


def _operande(src, i):
    """Début de l'opérande qui précède « + » juste avant la position i (appel, identifiant ou parenthèse), sinon None."""
    j = i
    while j and src[j - 1].isspace():
        j -= 1
    if not j or src[j - 1] != '+' or src[j - 2:j] == '++':
        return None
    j -= 1
    while j and src[j - 1].isspace():
        j -= 1
    fin = j
    if src[j - 1] == ')':
        n = 0
        while j:
            j -= 1
            n += {')': 1, '(': -1}.get(src[j], 0)
            if n == 0:
                break
    while j and re.match(r'[\w.$]', src[j - 1]):
        j -= 1
    return (j, fin) if j < fin else None


def monnaies(src, D):
    """« fr(x, 0) + ' €' » devient « eurAvant(fr(x, 0)) + '' » : en anglais, le symbole précède le montant (€50, −€50, €12k)."""
    n = 0
    for a, b, s, q in reversed(list(litteraux(src))):
        m = MONNAIE.match(s)
        o = m and _operande(src, a)
        if not o:
            continue
        reste = D.get(s, s)
        reste = MONNAIE.sub('', reste) if MONNAIE.match(reste) else re.sub('^' + ESP + '?(?:thousand euros|million euros|billion euros|euros|k?€)', '', reste)
        src = src[:o[0]] + 'eurAvant(' + src[o[0]:o[1]] + ') + ' + q + UNITE[m.group(1)] + reste + q + src[b:]
        n += 1
    if n:
        src = src.replace("  'use strict';\n", "  'use strict';\n  function eurAvant(t) { return String(t).replace(/^([+−-]?)/, '$1€').replace(/^([+−-]?€\\d)(\\d{3})(?=\\.|$)/, '$1,$2'); }   // symbole monétaire devant le montant\n", 1)
    return src


def typographie(s):
    """Espaces françaises devant %, :, ; ! et ? dans un littéral affiché."""
    s = re.sub('(^|[0-9])' + ESP + '%', r'\1%', s)
    s = re.sub('«' + ESP + '?', '“', re.sub(ESP + '?»', '”', s)) if s not in ('«\\u00a0',) else s
    return re.sub('(?:' + ESP + r')([:;!?])(?=\s|$|<)', r'\1', s)


def traduire(src, D, manquants, figures=False):
    if figures:
        src = monnaies(src, D)
    for a in sorted((k for k in D if k.startswith('§')), key=len, reverse=True):
        src = src.replace(a[1:], D[a])
    out, pos = [], 0
    for a, b, s, q in litteraux(src):
        out.append(src[pos:a])
        if re.search(r'\bk: $', src[max(0, a - 4):a]):       # identifiant d'un curseur : jamais traduit
            out.append(src[a:b])
        elif s in D:
            t = D[s]
            tete = re.match(ESP, s)
            if figures and tete and re.match(r'[^\W_]', t):   # espace insécable de tête perdue à la saisie
                t = tete.group(0) + t
            out.append(q + (typographie(t) if figures else t) + q)
        else:
            if francais(s):
                manquants.append(s)
            out.append(q + typographie(s) + q if figures else src[a:b])
        pos = b
    out.append(src[pos:])
    res = ''.join(out)
    for a in sorted((k for k in D if k.startswith('¤')), key=len, reverse=True):
        res = res.replace(a[1:], D[a])
    return res


if __name__ == '__main__':
    args = sys.argv[1:]
    seul = args and args[0] == '--manquants'
    if seul:
        args = args[1:]
    D = dico()
    for f in args:
        manq = []
        res = traduire(open(f, encoding='utf-8').read(), D, manq, 'figures' in os.environ.get('DICO', ''))
        if seul:
            vus = []
            for s in manq:
                if s not in vus:
                    vus.append(s)
            print('\n'.join(vus))
        else:
            open(f, 'w', encoding='utf-8').write(res)
            print(os.path.basename(f), 'littéraux français restants :', len(manq))

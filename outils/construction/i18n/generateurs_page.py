# -*- coding: utf-8 -*-
"""Pages anglaises des générateurs : la page (libellés, menus) est traduite comme les autres par rendre.py ; ici, ses scripts.

- générateurs écrits pour le site (« const META = { ») : dictionnaire anglais relevé dans la page traduite, code passé par
  generateurs_en.traduire ;
- générateurs plus anciens : leur dictionnaire contient déjà l'anglais, il suffit d'ouvrir la page dans cette langue ;
- drapeaux : chacun mène à la page de l'autre langue, en gardant le numéro de l'énoncé."""
import json
import os
import re

import lxml.html as LH

import generateurs_en as GE

DETECTE = re.compile(r'function detectLang\(\) \{\n[\s\S]*?\n\}')
DRAPEAU = "location.href=%s+location.search"
MEM = None
# passages où la grammaire française (articles, accords) est écrite dans le code : remplacés avant la traduction
RETOUCHES = {
    'mic8': [("${bien.startsWith('le ') ? 'du ' + bien.slice(3) : (bien.startsWith('les ') ? 'des ' + bien.slice(4) : 'de ' + bien)}", '${bien}'),
             ("auprès des ${redevable}.", "auprès des ${redevable === 'producteurs' ? 'producers' : 'consumers'}."),
             ("${redevable === 'producteurs' ? 'consommateurs' : 'producteurs'}", "${redevable === 'producteurs' ? 'consumers' : 'producers'}")],
    'mic2': [("const unite = 'mois';", "const unite = 'month';")],
    'mic5': [("'la place'", "'a seat'")],
    'mic11': [("'inférieur'", "'lower'"), ("'supérieur'", "'upper'")],
    'mic25': [("'plus faible'", "'lower than'")],
    'cpt1': [("lin ? 'linéaire' : 'dégressif'", "lin ? 'straight-line' : 'declining-balance'"), ("l[2] === 'linéaire'", "l[2] === 'straight-line'")],
}


def dehors(src, a):
    """Fin du script commençant avant la position a."""
    return src.index('</script>', a)


def interne(e):
    return (e.text or '') + ''.join(LH.tostring(x, encoding='unicode') for x in e)


def commun(s, meta):
    r = LH.document_fromstring(re.sub(r'<script[\s\S]*?</script>', '', s))
    par = {e.get('data-k'): interne(e).strip() for e in r.iter() if isinstance(e.tag, str) and e.get('data-k')}
    m = {k: (r.findtext('.//title') if k == 'title' else par.get(k, v)) for k, v in meta.items()}
    c = {'htmlLang': 'en', 'locale': 'en-GB', **{k: par[k] for k in ('k-seed', 'k-gen', 'k-welcome', 'k-seedbadge', 'k-tag-ex', 'k-tag-sol', 'k-work')},
         'showSol': 'Show the solution', 'hideSol': 'Hide the solution', 'thousands': ',', 'decimal': '.'}
    return m, c


def scripts(s, code, manq):
    global MEM
    if MEM is None:
        MEM = GE.memoire()
    if 'const META = {' in s:
        i = s.index('const META = {') + len('const META = ')
        meta, fin = json.JSONDecoder().raw_decode(s[i:])
        m, c = commun(s, meta)
        s = s[:i] + json.dumps(m, ensure_ascii=False) + s[i + fin:]
        a = s.index('const COMMUN = {')
        b = s.index('\n};', a) + 3
        s = s[:a] + 'const COMMUN = ' + json.dumps(c, ensure_ascii=False, indent=4) + ';' + s[b:]
        s = s.replace('<span class="sol-sub">Pour aller plus loin</span>', '<span class="sol-sub">Going further</span>', 1)
        s = s.replace("+ '\\u00a0%'; }", "+ '%'; }", 1)
        g = s.index('/* Générateur ' + code)
        f = dehors(s, g)
        l = []
        x = s[g:f]
        for u, v in RETOUCHES.get(code, ()):
            if x.count(u) != 1:
                manq.append((code, 'retouche ' + u[:40]))
            x = x.replace(u, v)
        GE.CODE[0] = code
        t = GE.traduire(x, MEM, l)
        manq += [(code, x) for x in l]
        s = s[:g] + t + s[f:]
    else:
        s = re.sub('c[’\']est-à-dire(?=,)', 'i.e.', s)
    s = s.replace("let LANG = 'fr';", "let LANG = 'en';", 1)
    s, n = DETECTE.subn("function detectLang() {\n    return 'en';\n}", s, count=1)
    if n != 1:
        manq.append((code, 'detectLang'))
    s = s.replace("? '\\u25BE ' : '\\u25B8 ') + 'Corrigé'", "? '\\u25BE ' : '\\u25B8 ') + 'Solution'")
    s = s.replace('<w:lang w:val="fr-FR"/>', '<w:lang w:val="en-GB"/>')
    s = drapeau(s, 'fr', f"'../../generateurs/{code}.html'")
    return re.sub(r'(id="flag-)(fr|en)(")', r'\1\2\3', s.replace('class="flag-btn active" id="flag-fr"', 'class="flag-btn" id="flag-fr"').replace('class="flag-btn" id="flag-en"', 'class="flag-btn active" id="flag-en"'))


def drapeau(s, langue, cible):
    """Le drapeau de l'autre langue devient un lien vers la page correspondante."""
    return re.sub(r'''(id="flag-%s" onclick=")[^"]*(")''' % langue, lambda m: m.group(1) + DRAPEAU % cible + m.group(2), s, count=1)


def page(racine, p, manq):
    f = os.path.join(racine, 'en', p)
    s = open(f, encoding='utf8').read()
    code = os.path.basename(p)[:-5]
    s = scripts(s, code, manq)
    open(f, 'w', encoding='utf8').write(s)


def francaises(racine, pages):
    """Pages françaises : le drapeau anglais mène à la page anglaise."""
    for p in pages:
        if not p.startswith('generateurs/'):
            continue
        f = os.path.join(racine, p)
        s = open(f, encoding='utf8').read()
        t = drapeau(s, 'en', f"'../en/{p}'")
        if t != s:
            open(f, 'w', encoding='utf8').write(t)

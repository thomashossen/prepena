"""Conversion du LaTeX du cours en fragments HTML.

Chaque appel de Conv.blocs(source) renvoie du HTML ; les formules sont remplacées par
des marqueurs \x00Mn\x00 (rendus ensuite par KaTeX), les dessins TikZ par une image SVG
compilée à part (dessins.py)."""
import re, html, hashlib

NBSP = '\u00a0'
SANS_ARG = {'noindent', 'medskip', 'bigskip', 'smallskip', 'newpage', 'clearpage', 'centering', 'raggedright', 'small', 'footnotesize',
            'scriptsize', 'tiny', 'large', 'Large', 'normalsize', 'par', 'strut', 'vfill', 'hfill', 'qedhere', 'columnbreak', 'minitoc',
            'arraybackslash', 'centerfloat', 'protect', 'relax', 'linebreak', 'nolinebreak', 'break', 'selectfont', 'normalfont', 'item'}
DROP1 = {'vspace', 'hspace', 'label', 'index', 'phantom', 'fancyhead', 'setcounter', 'addcontentsline', 'markboth', 'thispagestyle',
         'pagestyle', 'cellcolor', 'rowcolor', 'color', 'setlength', 'addtolength', 'enlargethispage', 'nocite', 'hypersetup'}
SYMB = {'ldots': '…', 'dots': '…', 'oe': 'œ', 'OE': 'Œ', 'ae': 'æ', 'AE': 'Æ', 'euro': '€', 'textregistered': '®', 'texttrademark': '™',
        'copyright': '©', 'S': '§', 'P': '¶', 'og': '«' + NBSP, 'fg': NBSP + '»', 'ss': 'ß', 'textendash': '–', 'textemdash': '—',
        'textquoteright': '’', 'textdegree': '°', 'degres': '°', 'dag': '†', 'textbullet': '•', 'LaTeX': 'LaTeX', 'TeX': 'TeX',
        'quad': ' ', 'qquad': ' ', 'textbackslash': '\\', 'aa': 'å', 'o': 'ø', 'l': 'ł', 'i': 'ı', 'pounds': '£', 'textdollar': '$'}
ACCENTS = {"'": {'e': 'é', 'E': 'É', 'a': 'á', 'o': 'ó', 'i': 'í', 'u': 'ú', 'c': 'ć', 'n': 'ń', 's': 'ś', 'y': 'ý', 'z': 'ź'},
           '`': {'e': 'è', 'a': 'à', 'u': 'ù', 'E': 'È', 'A': 'À', 'o': 'ò', 'i': 'ì'},
           '^': {'e': 'ê', 'a': 'â', 'i': 'î', 'o': 'ô', 'u': 'û', 'E': 'Ê', 'A': 'Â', 'I': 'Î', 'O': 'Ô'},
           '"': {'e': 'ë', 'i': 'ï', 'u': 'ü', 'o': 'ö', 'a': 'ä', 'y': 'ÿ', 'U': 'Ü', 'O': 'Ö', 'A': 'Ä'},
           'c': {'c': 'ç', 'C': 'Ç'}, '~': {'n': 'ñ', 'a': 'ã', 'o': 'õ'}, 'v': {'s': 'š', 'c': 'č', 'z': 'ž', 'r': 'ř', 'e': 'ě'}}
BLOCS_TITRES = {'focus': 'Focus', 'retenir': 'À retenir', 'debat': 'Débat', 'exercice': 'Exercice', 'qrc': 'Question à réponse courte'}
# énoncés mathématiques (ajout du 16 décembre 2026) : \begin{proposition}[Titre] … \end{proposition}, suivi en général d'une démonstration
ENONCES_MATH = {'definition': 'Définition', 'proposition': 'Proposition', 'theoreme': 'Théorème', 'lemme': 'Lemme', 'corollaire': 'Corollaire', 'propriete': 'Propriété', 'hypothese': 'Hypothèses'}


def esc(s):
    return html.escape(s, quote=False)


def groupe(s, i, o='{', c='}'):
    """s[i] == o : renvoie (contenu, indice après)."""
    d = 0
    j = i
    n = len(s)
    while j < n:
        ch = s[j]
        if ch == '\\':
            j += 2
            continue
        if ch == o:
            d += 1
        elif ch == c:
            d -= 1
            if d == 0:
                return s[i + 1:j], j + 1
        j += 1
    return s[i + 1:], n


def args(s, i, nopt=1, nman=1):
    """Lit jusqu'à nopt arguments optionnels [..] puis nman obligatoires {..} (espaces permis)."""
    opts, mans = [], []
    j = i
    for _ in range(nopt):
        k = j
        while k < len(s) and s[k] in ' \t':
            k += 1
        if k < len(s) and s[k] == '[':
            a, j = groupe(s, k, '[', ']')
            opts.append(a)
        else:
            break
    for _ in range(nman):
        k = j
        while k < len(s) and s[k] in ' \t\n':
            k += 1
        if k < len(s) and s[k] == '{':
            a, j = groupe(s, k)
            mans.append(a)
        elif k < len(s) and s[k] == '\\':
            m = re.match(r'\\[a-zA-Z]+', s[k:])
            if m:
                mans.append(m.group(0))
                j = k + len(m.group(0))
            else:
                mans.append(s[k:k + 2])
                j = k + 2
        elif k < len(s):
            mans.append(s[k])
            j = k + 1
        else:
            mans.append('')
    return opts, mans, j


def trouver_env(s, i, nom):
    """s[i:] commence par \\begin{nom} : renvoie (options brutes, corps, fin)."""
    deb = '\\begin{' + nom + '}'
    fin = '\\end{' + nom + '}'
    j = i + len(deb)
    d = 1
    k = j
    while True:
        a = s.find(deb, k)
        b = s.find(fin, k)
        if b < 0:
            return s[j:], len(s)
        if 0 <= a < b:
            d += 1
            k = a + len(deb)
        else:
            d -= 1
            k = b + len(fin)
            if d == 0:
                return s[j:b], k


def scinder(s, sep):
    """Découpe s sur sep au niveau zéro des accolades (et hors environnements imbriqués)."""
    out, cur, d, i = [], [], 0, 0
    env = 0
    while i < len(s):
        if s.startswith('\\begin{', i):
            env += 1
        elif s.startswith('\\end{', i):
            env -= 1
        ch = s[i]
        if ch == '\\' and not s.startswith(sep, i):
            cur.append(s[i:i + 2])
            i += 2
            continue
        if ch == '{':
            d += 1
        elif ch == '}':
            d -= 1
        if d == 0 and env == 0 and s.startswith(sep, i):
            out.append(''.join(cur))
            cur = []
            i += len(sep)
            continue
        cur.append(ch)
        i += 1
    out.append(''.join(cur))
    return out


def typo_fr(t):
    """Typographie française sur un texte brut (sans balises)."""
    # espace insécable avant « : ; ! ? », sauf le point-virgule qui clôt une entité HTML (« &gt; », « &#8239; ») : sinon
    # « A &gt; rD » devenait « A > ; rD » (demande de l'auteur, 21 décembre 2026)
    t = re.sub(r'(?<=[^\s\u00a0(\[«/])\s*([:;!?])(?=[\s\u00a0)\]»,.<]|$)',
               lambda m: m.group(0) if m.group(1) == ';' and not m.group(0)[:-1] and re.search(r'&#?\w+$', t[:m.start()]) else NBSP + m.group(1), t)
    t = re.sub(r'(\d)\s+(%|€|‰)', r'\1' + NBSP + r'\2', t)
    # décimale française (pas 5.2.1) ; une décimale en fin de phrase (« un indice de 1.20. ») est aussi convertie, sauf
    # après « figure », « tableau », « section »… (renvoi numéroté) ; correction du 22 décembre 2026
    def _decimale(m, t=t):
        if re.search(r'(?i)(figure|tableau|table|section|partie|chapitre|équation|graphique|encadré|annexe|page)[\s\u00a0]*$', t[max(0, m.start() - 25):m.start()]):
            return m.group(0)
        if t[m.end():m.end() + 2] == '.,':  # numérotation énumérée : « 1., 1.1., 1.1.1. »
            return m.group(0)
        return m.group(1) + ',' + m.group(2)
    t = re.sub(r'(?<![\d.])(\d+)\.(\d+)(?!\d|\.\d)', _decimale, t)
    t = re.sub(r'(?i)\b(article|le|du|au|un)(\s|\u00a0)49,3\b(?![\d,]|[\s\u00a0]*%)', r'\1\g<2>49.3', t)  # article 49.3 de la Constitution
    t = re.sub(r'(?<![\d,.\u00a0\u202f])(\d)(\d{3})((?:,\d+)?)(?=[\s\u00a0]+(?:milliards?|millions?|euros?|€|dollars?)(?![\w]))', r'\1' + NBSP + r'\2\3', t)  # 2555 milliards → 2 555 milliards ; 1867,02 euros → 1 867,02 euros (22 décembre 2026)
    t = re.sub(r'(?i)\b(web|industrie|version|Road)(\s|\u00a0)(\d),(\d)\b', r'\1\2\3.\4', t)  # Web 3.0, industrie 4.0
    t = re.sub(r'«\s*', '«' + NBSP, t)
    t = re.sub(r'\s*»', NBSP + '»', t)
    t = t.replace(NBSP + NBSP, NBSP)
    t = re.sub(r'\bclé(s?)\b', r'clef\1', t)
    t = re.sub(r'\bClé(s?)\b', r'Clef\1', t)
    t = t.replace('Insee', 'INSEE')
    return t


_MIN = 'abcdefghijklmnopqrstuvwxyzàâäéèêëîïôöùûüçœæ'
def item_majuscule(h):
    """Élément de liste : commence par une majuscule (demande de l'auteur, 16 décembre 2026) ; un
    point-virgule final, qui suppose une énumération en minuscules, devient un point."""
    m = re.match(r'((?:\s|<(?:p|em|strong|i|b|u)(?:\s[^>]*)?>|«(?:\s|&nbsp;|\u00a0|\u202f)*)*)([a-zàâäéèêëîïôöùûüçœæ])', h)
    if m:
        h = h[:m.start(2)] + m.group(2).upper() + h[m.end(2):]
    h = re.sub(r'\s*;((?:\s*</(?:p|em|strong|i|b|u)>)*)\s*(?:\b(?:et|ou)\b\s*)?$', r'.\1', h)
    return h


def niveau_html(niv):
    """Pastille de difficulté, identique à celle des exercices de la section 1.4."""
    noms = {1: ('Facile', '●○○'), 2: ('Intermédiaire', '●●○'), 3: ('Approfondi', '●●●')}
    if niv not in noms:
        return ''
    nom, pts = noms[niv]
    return (f' <span class="niveau niveau-{niv}" title="Niveau : {nom}"><span aria-hidden="true" class="niveau-pts">{pts}</span>{nom}</span>')


class Contexte:
    """État partagé entre les pages : formules, citations, termes, notes, étiquettes, dessins."""

    def __init__(self, bib, etiquettes=None):
        self.bib = bib
        self.maths = []           # (tex, display)
        self.etiquettes = etiquettes or {}   # label -> (url, ancre, texte)
        self.dessins = {}         # hash -> source tikz
        self.images = set()
        self.termes = []          # (terme, page, phrase)
        self.avert = []
        self.niveaux = {}


class Conv:
    def __init__(self, ctx, page_id='', url=''):
        self.ctx = ctx
        self.page = page_id
        self.url = url
        self.cites = []
        self.notes = []
        self.figs = 0
        self.exercice_titres = []
        self.auteurs_cites = set()
        self.qrcs = []
        self.exercices = []

    # ---------- formules ----------
    def math(self, tex, display=False):
        tex = tex.strip()
        # aucune équation encadrée (règle de l'auteur, 21 décembre 2026, 23 h 11) : \boxed{X}, \fbox{X}, \framebox{X} -> X
        while True:
            m_ = re.search(r'\\(boxed|fbox|framebox)\s*\{', tex)
            if not m_:
                break
            i_, prof_ = m_.end(), 1
            while i_ < len(tex) and prof_:
                prof_ += {'{': 1, '}': -1}.get(tex[i_], 0)
                i_ += 1
            tex = tex[:m_.start()] + tex[m_.end():i_ - 1] + tex[i_:]
        if display:
            tex = re.sub(r'(\\\\|\s)*$', '', tex)
            tex = re.sub(r'[.,;]\s*$', '', tex)
            tex = re.sub(r'\\quad\s*$', '', tex).strip()
        tex = re.sub(r'(\d)\{\.\}(\d)', r'\1{,}\2', tex)  # 56{.}3 → 56,3
        tex = re.sub(r'(\d)\.(\d)', r'\1{,}\2', tex)
        tex = re.sub(r'(?<![\d,(\[{;])(\d+),(\d\d)(?![\d,)\]}])', r'\1{,}\2', tex)  # « 14,10 » écrit avec une virgule simple (2.3.1.1)
        tex = re.sub(r'\\(vspace|hspace)\*?\{[^}]*\}|\\(label|index)\{[^}]*\}|\\(nonumber|notag|qedhere|noindent|medskip|bigskip|smallskip|centering)\b', '', tex)
        tex = re.sub(r'@\{[^}]*\}', '', tex)
        tex = re.sub(r'(?<!\\)(\\!)+', '', tex)  # espaces négatifs de mise en page PDF : décalent et rognent les formules à l'écran
        tex = re.sub(r'\\color\{([a-zA-Z]+)![^}]*\}', r'\\color{\1}', tex)
        self.ctx.maths.append((tex, display))
        return f'\x00M{len(self.ctx.maths) - 1}\x00'

    # ---------- citations ----------
    def citer(self, keys, paren=False):
        out = []
        for k in [x.strip() for x in keys.split(',') if x.strip()]:
            self.cites.append(k)
            b = self.ctx.bib
            lab, an = b.libelle_base(k), b.annee(k)
            if k not in b.ent:
                self.ctx.avert.append(f'{self.page} : clef absente {k}')
            out.append((k, lab, an))
        if paren:
            inner = ' ; '.join(f'<a class="cite" href="#ref-{esc(k)}">{esc(l)}, {esc(a)}</a>' for k, l, a in out)
            return f'({inner})'
        return ' ; '.join(f'<a class="cite" href="#ref-{esc(k)}">{esc(l)} ({esc(a)})</a>' for k, l, a in out)

    # ---------- en ligne ----------
    def inline(self, s):
        # décimale écrite 56{.}3 dans le source : traitée ici hors des formules, par math() à l'intérieur (sinon une espace suit la virgule)
        s = re.sub(r'(\\.|\$\$.*?\$\$|\$(?:\\.|[^$\\])*\$)|(\d)\{\.\}(\d)',
                   lambda m: m.group(1) if m.group(1) is not None else m.group(2) + ',' + m.group(3), s, flags=re.S)
        # [\cite{A}, \cite{B}] ou (\cite{A} ; \cite{B}) → \citep{A,B}
        s = re.sub(r'[\[(]\s*((?:\\cite[a-z]*\{[^}]*\}\s*[,;]\s*)+\\cite[a-z]*\{[^}]*\})\s*[\])]',
                   lambda m: '\\citep{' + ','.join(re.findall(r'\\cite[a-z]*\{([^}]*)\}', m.group(1))) + '}', s)
        s = re.sub(r'\[\s*\\cite[a-z]*\{([^}]*)\}\s*\]', r'\\citep{\1}', s)
        s = re.sub(r'\(\s*\\cite[a-z]*\{([^}]*)\}\s*\)', r'\\citep{\1}', s)
        out = []
        buf = []

        def flush():
            if buf:
                out.append(esc(typo_fr(''.join(buf))))
                buf.clear()
        i, n = 0, len(s)
        while i < n:
            ch = s[i]
            if ch == '\x00':
                j = s.index('\x00', i + 1)
                flush()
                out.append(s[i:j + 1])
                i = j + 1
                continue
            if ch == '$':
                flush()
                if s.startswith('$$', i):
                    j = s.find('$$', i + 2)
                    j = n if j < 0 else j
                    out.append(self.math(s[i + 2:j], True))
                    i = j + 2
                else:
                    j = i + 1
                    while j < n and not (s[j] == '$' and s[j - 1] != '\\'):
                        j += 1
                    out.append(self.math(s[i + 1:j]))
                    i = j + 1
                continue
            if ch == '{':
                g, j = groupe(s, i)
                flush()
                out.append(self.inline(g))
                i = j
                continue
            if ch == '}':
                i += 1
                continue
            if ch == '~':
                buf.append(NBSP)
                i += 1
                continue
            if ch == '-' and s.startswith('---', i):
                buf.append('—')
                i += 3
                continue
            if ch == '-' and s.startswith('--', i):
                buf.append('–')
                i += 2
                continue
            if ch == '`' and s.startswith('``', i):
                buf.append('«' + NBSP)
                i += 2
                continue
            if ch == "'" and s.startswith("''", i):
                buf.append(NBSP + '»')
                i += 2
                continue
            if ch == "'":
                buf.append('’')
                i += 1
                continue
            if ch == '\\':
                m = re.match(r'\\([a-zA-Z@]+)(\*?)', s[i:])
                if not m:
                    c2 = s[i + 1:i + 2]
                    if c2 in ACCENTS:
                        o, a, j = args(s, i + 2, 0, 1)
                        buf.append(ACCENTS[c2].get(a[0].strip(), a[0]))
                        i = j
                        continue
                    if c2 == '\\':
                        flush()
                        out.append('<br>')
                        i += 2
                        o, a, j2 = args(s, i, 1, 0)
                        i = j2
                        continue
                    buf.append({' ': ' ', ',': '\u202f', ';': ' ', '!': '', '/': '', '-': '\u00ad'}.get(c2, c2))
                    i += 2
                    continue
                name = m.group(1)
                j = i + len(m.group(0))
                if name == 'begin':
                    mm = re.match(r'\\begin\{([^}]+)\}', s[i:])
                    if mm:
                        env = mm.group(1)
                        corps, fin = trouver_env(s, i, env)
                        flush()
                        if env == 'tikzpicture':
                            out.append(self.dessin(s[i:fin]).replace('class="dessin"', 'class="dessin dessin-mini"'))
                        else:
                            r, fin = self.environnement(env, corps, s, fin, i)
                            out.append(self.rendre_special(r) if isinstance(r, dict) else r)
                        i = fin
                        continue
                if name in SYMB:
                    if name == 'fg':
                        # \fg{} ou \fg
                        if s.startswith('{}', j):
                            j += 2
                    buf.append(SYMB[name])
                    if name in ('og',):
                        while j < n and s[j] == ' ':
                            j += 1
                    elif name in ('oe', 'OE', 'ae', 'AE'):
                        # Comme en LaTeX, l'espace qui suit une macro-lettre est absorbé : « c\oe ur » → « cœur »
                        if s.startswith('{}', j):
                            j += 2
                        elif j < n and s[j] == ' ' and j + 1 < n and s[j + 1].isalpha():
                            j += 1
                    i = j
                    continue
                if name in ACCENTS and name in ('c', 'v'):
                    o, a, j = args(s, j, 0, 1)
                    buf.append(ACCENTS[name].get(a[0].strip(), a[0]))
                    i = j
                    continue
                if name in SANS_ARG:
                    i = j
                    if name == 'par':
                        flush()
                        out.append('<br>')
                    continue
                if name in DROP1:
                    o, a, j = args(s, j, 1, 1)
                    i = j
                    continue
                if name == 'textcolor':
                    o, a, j = args(s, j, 0, 2)
                    flush()
                    out.append(self.inline(a[1]))
                    i = j
                    continue
                if name in ('textbf', 'textit', 'emph', 'textsc', 'texttt', 'uline', 'underline', 'textsuperscript', 'up',
                            'textsubscript', 'mbox', 'text', 'textup', 'textnormal', 'textrm', 'textsf', 'fbox', 'hbox', 'makebox', 'framebox'):
                    o, a, j = args(s, j, 0, 1)
                    inner = self.inline(a[0])
                    flush()
                    tag = {'textbf': ('<strong>', '</strong>'), 'textit': ('<em>', '</em>'), 'emph': ('<em>', '</em>'),
                           'textsc': ('<span class="sc">', '</span>'), 'texttt': ('<code>', '</code>'),
                           'uline': ('<em>', '</em>'), 'underline': ('<em>', '</em>'),
                           'textsuperscript': ('<sup>', '</sup>'), 'up': ('<sup>', '</sup>'), 'textsubscript': ('<sub>', '</sub>')}.get(name, ('', ''))
                    out.append(tag[0] + inner + tag[1])
                    i = j
                    continue
                if name == 'myind':
                    o, a, j = args(s, j, 0, 1)
                    inner = self.inline(a[0])
                    flush()
                    GREC = {'\\beta': 'β', '\\sigma': 'σ', '\\alpha': 'α', '\\gamma': 'γ', '\\delta': 'δ', '\\lambda': 'λ', '\\pi': 'π', '\\rho': 'ρ'}
                    terme = re.sub(r'\x00M(\d+)\x00', lambda m: GREC.get(self.ctx.maths[int(m.group(1))][0].strip(), ''), inner)
                    terme = re.sub(r'<[^>]+>', '', terme).replace('\x00', '')
                    self.ctx.termes.append((terme, self.page, self.url, None))
                    out.append(f'<strong class="terme" data-terme="{esc(terme.lower())}">{inner}</strong>')
                    i = j
                    continue
                if name in ('cite', 'citep', 'citet', 'citealt', 'citeauthor', 'citeyear'):
                    o, a, j = args(s, j, 2, 1)
                    flush()
                    out.append(self.citer(a[0], paren=(name == 'citep')))
                    i = j
                    continue
                if name == 'footnote':
                    o, a, j = args(s, j, 1, 1)
                    flush()
                    self.notes.append(self.inline(a[0]))
                    k = len(self.notes)
                    out.append(f'<sup class="appel"><a href="#note-{k}" id="appel-{k}">{k}</a></sup>')
                    i = j
                    continue
                if name == 'url':
                    o, a, j = args(s, j, 0, 1)
                    flush()
                    u = a[0].replace('\\%', '%').replace('\\_', '_').replace('\\#', '#')
                    out.append(f'<a class="url" href="{html.escape(u)}">{esc(u)}</a>')
                    i = j
                    continue
                if name == 'href':
                    o, a, j = args(s, j, 0, 2)
                    flush()
                    out.append(f'<a href="{html.escape(a[0])}">{self.inline(a[1])}</a>')
                    i = j
                    continue
                if name in ('ref', 'pageref', 'eqref', 'autoref', 'cref'):
                    o, a, j = args(s, j, 0, 1)
                    flush()
                    lab = a[0].strip()
                    cible = self.ctx.etiquettes.get(lab)
                    if cible:
                        u, anc, txt = cible
                        # « voir figure~\\ref{x} » : le libellé du renvoi contient déjà « figure 4.8 » ; on ne garde que le numéro
                        prec = out[-1] if out else ''
                        mp = re.search(r'(figures?|tableaux?|tables?|parties?|sous-sections?|sections?|chapitres?|équations?|encadrés?|annexes?)[\s\u00a0~]*$', re.sub(r'<[^>]+>', '', prec), re.I)
                        mots_ = txt.split(' ', 1)
                        if mp and len(mots_) == 2 and mots_[0][:4].lower() == mp.group(1)[:4].lower().replace('tabl', 'tabl'):
                            txt = mots_[1]
                        out.append(f'<a href="{{{{RACINE}}}}{u}#{anc}">{esc(txt)}</a>')
                    else:
                        self.ctx.avert.append(f'{self.page} : renvoi inconnu {lab}')
                        out.append('?')
                    i = j
                    continue
                if name == 'includegraphics':
                    o, a, j = args(s, j, 1, 1)
                    flush()
                    out.append(self.image(a[0], o[0] if o else ''))
                    i = j
                    continue
                if name in ('multicolumn',):
                    o, a, j = args(s, j, 0, 3)
                    flush()
                    out.append(self.inline(a[2]))
                    i = j
                    continue
                if name in ('multirow',):
                    o, a, j = args(s, j, 1, 3)
                    flush()
                    out.append(self.inline(a[2]))
                    i = j
                    continue
                if name in ('hline', 'cline', 'toprule', 'midrule', 'bottomrule', 'cmidrule'):
                    o, a, j = args(s, j, 1, 1 if name in ('cline', 'cmidrule') else 0)
                    i = j
                    continue
                if name in ('caption',):
                    o, a, j = args(s, j, 1, 1)
                    i = j
                    continue
                if name in ('diagbox',):
                    o, a, j = args(s, j, 1, 2)
                    flush()
                    # cellule coupée en diagonale : en-tête des lignes en bas à gauche, des colonnes en haut à droite
                    out.append('<span class="diagbox"><span class="db-bas">' + self.inline(a[0]) + '</span><span class="db-haut">' + self.inline(a[1]) + '</span></span>')
                    i = j
                    continue
                if name in ('star',):
                    buf.append('★')
                    i = j
                    continue
                if name in ('times',):
                    buf.append('×')
                    i = j
                    continue
                if name in ('approx',):
                    buf.append('≈')
                    i = j
                    continue
                # commande inconnue : on garde son argument éventuel
                self.ctx.avert.append(f'{self.page} : commande inconnue \\{name}')
                if j < n and s[j] == '{':
                    g, j = groupe(s, j)
                    flush()
                    out.append(self.inline(g))
                i = j
                continue
            buf.append(ch)
            i += 1
        flush()
        r = ''.join(out)
        r = re.sub(r'[ \t\n\r\f\v]+', ' ', r)
        r = re.sub(r'(</strong>|</em>|</a>|</sup>|</code>|</span>|\x00)\s*([:;!?])(?=[\s<]|$)', '\\1' + NBSP + '\\2', r)
        r = re.sub(r'(<br>\s*)+$', '', r)
        return r.strip()

    def image(self, chemin, opt):
        nom = chemin.split('/')[-1]
        self.ctx.images.add(chemin)
        base = re.sub(r'[^A-Za-z0-9_-]+', '-', re.sub(r'\.(png|jpe?g|pdf)$', '', nom, flags=re.I))
        return f'<img class="img-cours" src="{{{{RACINE}}}}assets/img/cours/{esc(base)}.webp" alt="" loading="lazy">'

    def dessin(self, src):
        h = hashlib.sha1(src.encode()).hexdigest()[:12]
        self.ctx.dessins[h] = src
        return f'<img class="dessin" src="{{{{RACINE}}}}assets/img/dessins/{h}.svg" alt="" loading="lazy">'

    # ---------- blocs ----------
    # Ponctuation autour des formules centrées (demande de l'auteur, 17 décembre 2026, 11 h 13) : jamais de point à la
    # fin d'une formule sur une ligne à part, donc jamais de point en tête de la ligne suivante ; une virgule ou un
    # point-virgule qui suit la formule passe dans la formule, pour ne pas commencer la ligne suivante.
    ENV_DISPLAY = ('equation', 'equation*', 'align', 'align*', 'gather', 'gather*', 'multline', 'multline*',
                   'flalign', 'flalign*', 'displaymath', 'eqnarray', 'eqnarray*')

    @staticmethod
    def _sans_point_final(corps):
        c = corps.rstrip()
        c2 = re.sub(r'(?:\\[,;:! ]|~|\\quad|\\qquad|\s)*\.$', '', c)
        if c2 != c and not re.search(r'\\(?:l?dots|cdots|ldots|cdot)$', c2):
            return c2
        return corps

    @staticmethod
    def _apres_formule(s, j):
        """Ponctuation qui suit une formule centrée : (signe, position après le signe)."""
        m = re.match(r'[ \t]*\n?[ \t]*([.,;])(?!\.)', s[j:])
        if not m:
            return '', j
        return m.group(1), j + m.end()

    def blocs(self, s):
        out = []
        i, n = 0, len(s)
        texte = []

        def vider():
            t = ''.join(texte)
            texte.clear()
            for para in re.split(r'\n\s*\n', t):
                if para.strip():
                    h = self.inline(para)
                    if h:
                        out.append(self.para(h))
        while i < n:
            if s[i] == '$' and (i == 0 or s[i - 1] != '\\') and not s.startswith('$$', i):
                j = i + 1
                while j < n and not (s[j] == '$' and s[j - 1] != '\\'):
                    j += 1
                texte.append(s[i:j + 1])
                i = j + 1
                continue
            if s.startswith('\\begin{', i):
                m = re.match(r'\\begin\{([^}]+)\}', s[i:])
                nom = m.group(1)
                if nom in ('math', 'displaymath'):
                    pass
                corps, fin = trouver_env(s, i, nom)
                vider()
                if nom in self.ENV_DISPLAY:
                    signe, apres = self._apres_formule(s, fin)
                    corps = self._sans_point_final(corps)
                    if signe:
                        fin = apres
                        if signe in ',;':
                            corps = corps.rstrip() + signe
                html_env, fin = self.environnement(nom, corps, s, fin, i)
                if isinstance(html_env, dict):
                    html_env = self.rendre_special(html_env)
                out.append(html_env)
                i = fin
                continue
            if s.startswith('\\[', i) and (i == 0 or s[i - 1] != '\\') or s.startswith('$$', i):
                fermant = '\\]' if s.startswith('\\[', i) else '$$'
                j = s.find(fermant, i + 2)
                vider()
                corps = self._sans_point_final(s[i + 2:j])
                signe, apres = self._apres_formule(s, j + 2)
                if signe in (',', ';'):
                    corps = corps.rstrip() + signe
                out.append(self.math_bloc(corps))
                i = apres if signe else j + 2
                continue
            if s.startswith('\\item', i) and False:
                pass
            texte.append(s[i])
            i += 1
        vider()
        return '\n'.join(x for x in out if x)

    def para(self, h):
        # un paragraphe qui ne contient qu'une formule display devient un bloc
        if re.fullmatch(r'\x00M\d+\x00', h.strip()):
            return f'<div class="formule">{h.strip()}</div>'
        # formules display en ligne ($$ dans un paragraphe) : on coupe le paragraphe
        parts = re.split(r'(\x00M\d+\x00)', h)
        res, cur = [], ''
        for p in parts:
            m = re.fullmatch(r'\x00M(\d+)\x00', p)
            if m and self.ctx.maths[int(m.group(1))][1]:
                if cur.strip():
                    res.append(f'<p>{cur.strip()}</p>')
                res.append(f'<div class="formule">{p}</div>')
                cur = ''
            else:
                cur += p
        if cur.strip():
            res.append(f'<p>{cur.strip()}</p>')
        return '\n'.join(res)

    def math_bloc(self, tex):
        return f'<div class="formule">{self.math(tex, True)}</div>'

    def titre_tete(self, corps):
        """Extrait un \\textbf{Titre.} en tête de bloc."""
        c = corps.lstrip()
        c = re.sub(r'^(\\label\{[^}]*\}\s*)+', '', c)
        labs = re.findall(r'\\label\{([^}]*)\}', corps[:200])
        if c.startswith('\\textbf{'):
            t, j = groupe(c, len('\\textbf'))
            reste = c[j:]
            titre = self.inline(t).strip()
            titre = re.sub(r'\s*[.:]\s*$', '', titre)
            return titre, reste, labs
        return '', corps, labs

    def environnement(self, nom, corps, s, fin, debut=0):
        base = nom.rstrip('*')
        if base in ('itemize', 'enumerate', 'description'):
            corps = re.sub(r'^\s*\[[^\]]*\]', '', corps)
            items = scinder(corps, '\\item')
            lis = []
            for it in items[1:]:
                lab = ''
                if it.startswith('['):
                    l, j = groupe(it, 0, '[', ']')
                    lab = f'<strong>{self.inline(l)}</strong> '
                    it = it[j:]
                contenu = self.blocs(it)
                contenu = re.sub(r'^<p>(.*?)</p>', r'\1', contenu, count=1, flags=re.S) if contenu.count('<p>') == 1 and contenu.startswith('<p>') else contenu
                contenu = item_majuscule(contenu)
                lis.append(f'<li>{lab}{contenu}</li>')
            tag = 'ol' if base == 'enumerate' else 'ul'
            return f'<{tag}>' + ''.join(lis) + f'</{tag}>', fin
        if base in ('equation', 'displaymath', 'equation*'):
            corps = re.sub(r'\\label\{[^}]*\}', '', corps)
            return self.math_bloc(corps), fin
        if base in ('align', 'align*', 'eqnarray', 'gather', 'multline', 'flalign'):
            corps = re.sub(r'\\label\{[^}]*\}|\\nonumber|\\notag', '', corps)
            if base == 'gather':
                return self.math_bloc('\\begin{gathered}' + corps + '\\end{gathered}'), fin
            return self.math_bloc('\\begin{aligned}' + corps + '\\end{aligned}'), fin
        if base in ('subequations',):
            return self.blocs(corps), fin
        if base in ('center', 'flushleft', 'minipage', 'multicols', 'scriptsize', 'small', 'footnotesize', 'adjustbox', 'landscape'):
            corps = re.sub(r'^\s*(\[[^\]]*\])?\s*(\{[^}]*\})?', '', corps, count=1) if base in ('minipage', 'multicols', 'adjustbox') else corps
            inner = self.blocs(corps)
            cl = 'centre' if base == 'center' else base
            return f'<div class="{cl}">{inner}</div>', fin
        if base == 'flushright':
            return f'<div class="adroite">{self.blocs(corps)}</div>', fin
        if base in ('tikzpicture',):
            return f'<div class="figure-seule">{self.dessin(s[debut:fin])}</div>', fin
        if base in ('figure', 'table', 'wrapfigure'):
            return self.flottant(base, corps), fin
        if base in ('tabular', 'tabularx', 'tabulary', 'longtable', 'array'):
            return self.tableau(base, corps), fin
        if base in ('focus', 'retenir', 'debat'):
            titre, reste, labs = self.titre_tete(corps)
            ident = f' id="{esc(labs[0])}"' if labs else ''
            lab = BLOCS_TITRES[base]
            th = f'<h4 class="bloc-titre">{titre}</h4>' if titre else ''
            return f'<section class="bloc {base}"{ident}><div class="bloc-lab">{lab}</div>{th}{self.blocs(reste)}</section>', fin
        if base in ENONCES_MATH:
            titre = ''
            m = re.match(r'\s*\[', corps)
            if m:
                t, j = groupe(corps, m.end() - 1, '[', ']')
                titre, corps = self.inline(t).strip(), corps[j:]
            else:
                titre, corps, _l = self.titre_tete(corps)
            labs = re.findall(r'\\label\{([^}]*)\}', corps[:200])
            corps = re.sub(r'^\s*(\\label\{[^}]*\}\s*)+', '', corps)
            ident = f' id="{esc(labs[0])}"' if labs else ''
            lab = ENONCES_MATH[base] + (f' <span class="em-titre">{titre}</span>' if titre else '')
            return f'<section class="bloc enonce-math {base}"{ident}><div class="bloc-lab">{lab}</div>{self.blocs(corps)}</section>', fin
        if base == 'qrc':
            titre, reste, labs = self.titre_tete(corps)
            ident = esc(labs[0]) if labs else 'qrc-' + hashlib.sha1(titre.encode()).hexdigest()[:8]
            contenu = self.blocs(reste)
            vide = not re.sub(r'<[^>]+>|\s', '', contenu)
            if vide:
                self.ctx.avert.append(f'{self.page} : QRC vide « {titre} »')
            return {'qrc': True, 'id': ident, 'titre': titre, 'html': contenu, 'vide': vide}, fin
        if base == 'exercice':
            mniv = re.search(r'\\niveau\{(\d)\}', corps)
            corps = re.sub(r'\\niveau\{\d\}\s*', '', corps)
            corps = re.sub(r'\\noindent\s*(?=\\textbf\{)', '', corps, count=1)      # sinon le titre reste dans l'énoncé
            titre, reste, labs = self.titre_tete(corps)
            enonce = self.blocs(reste)
            corrige = ''
            m = re.match(r'\s*\\begin\{proof\}', s[fin:])
            if m:
                pos = fin + m.end() - len('\\begin{proof}')
                pc, fin2 = trouver_env(s, pos, 'proof')
                pc = re.sub(r'^\s*\[[^\]]*\]', '', pc)
                corrige = self.blocs(pc)
                fin = fin2
            niv = int(mniv.group(1)) if mniv else 0
            if not niv:
                from niveaux_exercices import niveau_de
                niv = niveau_de(titre)
            return {'exercice': True, 'id': esc(labs[0]) if labs else '', 'titre': titre, 'enonce': enonce, 'corrige': corrige, 'niveau': niv}, fin
        if base == 'proof':
            m = re.match(r'\s*\[([^\]]*)\]', corps)
            lab = 'Démonstration'
            if m:
                lab = self.inline(m.group(1))
                corps = corps[m.end():]
            return f'<details class="demo"><summary>{lab}</summary>{self.blocs(corps)}</details>', fin
        if base in ('cases', 'pmatrix', 'aligned', 'bmatrix', 'matrix', 'vmatrix', 'split', 'gathered'):
            return self.math_bloc('\\begin{' + nom + '}' + corps + '\\end{' + nom + '}'), fin
        if base in ('axis',):
            return '', fin
        self.ctx.avert.append(f'{self.page} : environnement inconnu {nom}')
        return self.blocs(corps), fin

    def rendre_special(self, d):
        if d.get('qrc'):
            self.qrcs.append(d)
            if d['vide']:
                boutons = '<p class="qrc-attente">Corrigé en préparation.</p>'
                corr = ''
            else:
                boutons = ('<div class="qrc-boutons"><button type="button" class="b-plein" data-qrc-entrainer>S’entraîner avec le minuteur</button>'
                           '<button type="button" class="b-filet" data-qrc-corrige aria-expanded="false">Lire le corrigé</button></div>')
                corr = f'<div class="qrc-corrige" hidden>{d["html"]}</div>'
            return (f'<section class="qrc" id="{d["id"]}" data-qrc="{d["id"]}"><div class="bloc-lab">Question à réponse courte</div>'
                    f'<h4 class="qrc-titre">{d["titre"]}</h4>{boutons}{corr}</section>')
        if d.get('exercice'):
            from generateurs import REMPLACES
            if d['id'] in REMPLACES:
                d['remplace'] = True        # remplacé par le problème du simulateur, placé en fin de page
                self.exercices.append(d)
                return ''
            self.exercices.append(d)
            niv = d.get('niveau') or self.ctx.niveaux.get(d['id'], 0)
            pastille = niveau_html(niv)
            if not niv:
                self.ctx.avert.append(f'{self.page} : exercice sans niveau « {re.sub("<[^>]+>", "", d["titre"])[:60]} »')
            ident = f' id="{d["id"]}"' if d['id'] else ''
            corr = f'<details class="corrige"><summary>Corrigé</summary>{d["corrige"]}</details>' if d['corrige'] else ''
            return (f'<section class="exercice"{ident}><div class="bloc-lab">Exercice{pastille}</div>'
                    f'<h4 class="bloc-titre">{d["titre"]}</h4><div class="enonce">{d["enonce"]}</div>{corr}</section>')
        return ''

    def flottant(self, base, corps):
        corps = re.sub(r'^\s*\[[^\]]*\]', '', corps)
        cap = ''
        m = re.search(r'\\caption(\[[^\]]*\])?\{', corps)
        if m:
            c, j = groupe(corps, m.end() - 1)
            cap = self.inline(c)
            corps = corps[:m.start()] + corps[j:]
        labs = re.findall(r'\\label\{([^}]*)\}', corps)
        corps = re.sub(r'\\label\{[^}]*\}', '', corps)
        inner = self.blocs(corps)
        ident = f' id="{esc(labs[0])}"' if labs else ''
        nomf = 'Figure' if base != 'table' else 'Tableau'
        num = ''
        if labs and labs[0] in self.ctx.etiquettes:
            num = self.ctx.etiquettes[labs[0]][2].split(' ', 1)[-1]
        cap_h = f'<figcaption><span class="fig-num">{nomf}{" " + num if num else ""}</span> {cap}</figcaption>' if cap else ''
        return f'<figure class="fig {base}"{ident}>{inner}{cap_h}</figure>'

    def tableau(self, base, corps):
        corps = corps.lstrip()
        if base in ('tabularx', 'tabulary'):
            _, corps = groupe(corps, 0) if corps.startswith('{') else ('', corps)
            corps = corps.lstrip()
        if corps.startswith('['):
            _, j = groupe(corps, 0, '[', ']')
            corps = corps[j:].lstrip()
        if corps.startswith('{'):
            _, j = groupe(corps, 0)
            corps = corps[j:]
        lignes = scinder(corps, '\\\\')
        rows = []          # chaque ligne : liste de cellules {cs, rs, html, col}
        filet_plein = []   # filet complet (\hline…) au-dessus de la ligne
        filet_partiel = [] # colonnes couvertes par un \cline au-dessus de la ligne (sinon None)
        en_attente_plein, en_attente_part = False, set()
        for idx, l in enumerate(lignes):
            l2 = re.sub(r'^\s*\[[^\]]*\]', '', l)
            hl = bool(re.search(r'\\(hline|midrule|toprule)', l2))
            for m in re.finditer(r'\\(?:cline|cmidrule)(?:\([^)]*\))?\{(\d+)-(\d+)\}', l2):
                en_attente_part.update(range(int(m.group(1)), int(m.group(2)) + 1))
            en_attente_plein = en_attente_plein or hl
            l3 = re.sub(r'\\(hline|toprule|midrule|bottomrule)|\\(cline|cmidrule)(\([^)]*\))?\{[^}]*\}', '', l2).strip()
            if not l3:
                continue
            cells = scinder(l3, '&')
            tds, col = [], 1
            for c in cells:
                n = 1
                mm = re.match(r'\s*\\multicolumn\{(\d+)\}', c)
                if mm:
                    n = int(mm.group(1))
                rs = 1
                mr = re.match(r'\s*(?:\\multicolumn\{\d+\}\{[^}]*\}\{\s*)?\\multirow\{(-?\d+)\}', c)
                if mr:
                    rs = max(1, abs(int(mr.group(1))))
                mc = re.search(r'\\cellcolor(?:\[[^\]]*\])?\{([^}]*)\}', c)
                cls = ('cc-' + re.sub(r'[^a-z0-9]+', '-', mc.group(1).lower()).strip('-')) if mc else ''
                tds.append({'cs': n, 'rs': rs, 'html': self.inline(c.strip()), 'col': col, 'cls': cls})
                col += n
            rows.append(tds)
            filet_plein.append(en_attente_plein)
            filet_partiel.append(set(en_attente_part) if (en_attente_part and not en_attente_plein) else None)
            en_attente_plein, en_attente_part = False, set()
        if not rows:
            return ''
        tete = 0
        if len(rows) > 1 and filet_plein[1]:
            tete = 1
        elif len(rows) > 2 and filet_plein[2] and (filet_partiel[1] is not None or any(c['rs'] > 1 for c in rows[0])):
            tete = 2  # en-tête sur deux rangées (cellules fusionnées verticalement)
        # cellules fusionnées : \multirow, puis (dans l'en-tête) colonnes laissées ouvertes par un \cline partiel
        proprio = {}   # colonne -> (cellule, rangées restantes couvertes par un \multirow)
        for k, r in enumerate(rows):
            garde = []
            for c in r:
                cols = range(c['col'], c['col'] + c['cs'])
                p0 = proprio.get(c['col'])
                if p0 and p0[1] > 0 and not re.sub(r'<[^>]+>|\s|&nbsp;', '', c['html']):
                    continue  # place occupée par un \multirow de la rangée précédente
                ouvert = k < tete and not filet_plein[k] and not any(x in (filet_partiel[k] or ()) for x in cols)
                if ouvert and p0 and p0[0]['col'] == c['col'] and p0[0]['cs'] == c['cs'] and p0[1] <= 0:
                    txt = c['html'].strip()
                    if re.sub(r'<[^>]+>|\s|&nbsp;', '', txt):
                        hh = p0[0]['html'].rstrip()
                        mt = re.search(r'-((?:</[^>]+>)*)$', hh)
                        if mt:  # « Amortis- » + « sement » → « Amortissement »
                            p0[0]['html'] = hh[:mt.start()] + mt.group(1) + txt
                        else:
                            p0[0]['html'] = hh + ' ' + txt
                    p0[0]['rs'] += 1
                    continue
                garde.append(c)
            rows[k] = garde
            for col in list(proprio):
                cel, reste = proprio[col]
                proprio[col] = (cel, reste - 1)
            for c in garde:
                for x in range(c['col'], c['col'] + c['cs']):
                    proprio[x] = (c, c['rs'] - 1)
        # en-tête : rangées qui précèdent le premier filet complet (au plus trois)
        def attrs(c):
            return (f' colspan="{c["cs"]}"' if c['cs'] > 1 else '') + (f' rowspan="{c["rs"]}"' if c['rs'] > 1 else '') + (f' class="{c["cls"]}"' if c.get('cls') else '')
        h = ['<div class="tableau"><table>']
        if tete:
            h.append('<thead>' + ''.join('<tr>' + ''.join(f'<th{attrs(c)}>{c["html"]}</th>' for c in r) + '</tr>' for r in rows[:tete]) + '</thead>')
        h.append('<tbody>')
        for r in rows[tete:]:
            h.append('<tr>' + ''.join(f'<td{attrs(c)}>{c["html"]}</td>' for c in r) + '</tr>')
        h.append('</tbody></table></div>')
        return ''.join(h)

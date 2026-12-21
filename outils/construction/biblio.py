"""Lecture de ref.bib, libellés de citation (APA) et notices formatées."""
import re, unicodedata, html
from pylatexenc.latex2text import LatexNodes2Text

_l2t = LatexNodes2Text(math_mode='verbatim', strict_latex_spaces=True)
MOIS = {'january': 'janvier', 'february': 'février', 'march': 'mars', 'april': 'avril', 'may': 'mai', 'june': 'juin', 'july': 'juillet',
        'august': 'août', 'september': 'septembre', 'october': 'octobre', 'november': 'novembre', 'december': 'décembre',
        'jan': 'janvier', 'feb': 'février', 'mar': 'mars', 'apr': 'avril', 'jun': 'juin', 'jul': 'juillet', 'aug': 'août', 'sep': 'septembre',
        'oct': 'octobre', 'nov': 'novembre', 'dec': 'décembre'}


def _groupe(s, i):
    """s[i] == '{' : renvoie (contenu, fin)."""
    d = 0
    for j in range(i, len(s)):
        if s[j] == '{' and (j == 0 or s[j - 1] != '\\'):
            d += 1
        elif s[j] == '}' and (j == 0 or s[j - 1] != '\\'):
            d -= 1
            if d == 0:
                return s[i + 1:j], j + 1
    return s[i + 1:], len(s)


def lire(path):
    src = open(path, encoding='utf-8').read()
    ent = {}
    for m in re.finditer(r'@(\w+)\s*\{\s*([^,\s]+)\s*,', src):
        typ, key = m.group(1).lower(), m.group(2)
        if typ in ('comment', 'string', 'preamble'):
            continue
        # corps : jusqu'à l'accolade fermante équilibrée
        start = m.end() - 1
        depth = 1
        j = src.index('{', m.start())
        body, fin = _groupe(src, j)
        body = body[len(key) + 1:] if body.startswith(key) else body.split(',', 1)[1] if ',' in body else body
        champs = {}
        k = 0
        while k < len(body):
            mm = re.compile(r'\s*([A-Za-z_-]+)\s*=\s*').match(body, k)
            if not mm:
                k += 1
                continue
            name = mm.group(1).lower()
            k = mm.end()
            if k < len(body) and body[k] == '{':
                val, k = _groupe(body, k)
            elif k < len(body) and body[k] == '"':
                e = body.index('"', k + 1)
                val, k = body[k + 1:e], e + 1
            else:
                mv = re.compile(r'[^,]*').match(body, k)
                val, k = mv.group(0).strip(), mv.end()
            champs[name] = val
        if key not in ent:
            tr = champs.pop('type', None)
            ent[key] = {'type': typ, 'key': key, **champs}
            if tr:
                ent[key]['type_rapport'] = tr
    return ent


# exposants (demande de l'auteur, 17 décembre 2026, 12 h 31) : « 1\up{er} », « XXI\up{e} », « n\up{o} », \ier, \ieme…
_SUP_MACROS = [(r'\\textsuperscript\{\\textregistered\}', '®'),
               (r'\\(?:up|textsuperscript)\{([A-Za-zéèô]+)\}', '\x03\\1\x04'),
               (r'\\iers(?![A-Za-z])(?:\{\})?', '\x03ers\x04'), (r'\\ieres(?![A-Za-z])(?:\{\})?', '\x03res\x04'),
               (r'\\iere(?![A-Za-z])(?:\{\})?', '\x03re\x04'), (r'\\ier(?![A-Za-z])(?:\{\})?', '\x03er\x04'),
               (r'\\iemes(?![A-Za-z])(?:\{\})?', '\x03es\x04'), (r'\\ieme(?![A-Za-z])(?:\{\})?', '\x03e\x04')]
_ROMAIN = re.compile(r'M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$')


def _ordinaux(t):
    """Exposants des ordinaux écrits en clair dans les notices (« 1er », « 2e », « XXIe ») ; t est un segment de texte."""
    t = re.sub(r'(?<![\w.,/\x03])(\d{1,4})(ers|res|er|re|èmes|ème|es|e)(?![\w\x04])', lambda m: m.group(1) + '\x03' + m.group(2) + '\x04', t)
    def rom(m):
        r = m.group(1)
        if (len(r) >= 2 or r in ('I', 'V', 'X')) and _ROMAIN.match(r):
            return r + '\x03' + m.group(2) + '\x04'
        return m.group(0)
    return re.sub(r'(?<![\w’\'\-\x03])([IVXLC]+)(ers|er|es|e|re)(?![\w\x04])', rom, t)


def exposants_html(h):
    """Convertit les marques d'exposant et les ordinaux en clair en <sup>, hors des balises HTML."""
    morceaux = re.split(r'(<[^>]+>)', h)
    for i in range(0, len(morceaux), 2):
        morceaux[i] = _ordinaux(morceaux[i])
    h = ''.join(morceaux)
    return re.sub('\x03([^\x04]*)\x04', r'<sup>\1</sup>', h)


def texte(s, sup=False):
    if not s:
        return ''
    for motif, rempl in _SUP_MACROS:
        s = re.sub(motif, rempl, s)
    t = _texte(s)
    return t if sup else t.replace('\x03', '').replace('\x04', '')


def _texte(s):
    s = s.replace('~', ' ').replace('\\&', '\x02').replace('...', '…').replace('\\%', '\x01').replace('%', '\x01').replace('--', '–')
    s = re.sub(r'\\url\{([^}]*)\}', r'\1', s)
    try:
        t = _l2t.latex_to_text(s)
    except Exception:
        t = re.sub(r'[{}\\]', '', s)
    t = t.replace('{', '').replace('}', '')
    t = re.sub(r'\s+', ' ', t).strip()
    return re.sub(r'\s*\x01', '\u00a0%', t).replace("'", '’').replace('\x02', '&')


def urls(e):
    out = []
    for f in ('url', 'howpublished', 'note'):
        v = e.get(f, '')
        out += re.findall(r'\\url\{([^}]*)\}', v)
        if f == 'url' and v and not v.startswith('\\url'):
            out.append(v.strip())
    # « \% » et « \_ » échappés dans ref.bib : adresse inopérante si on les garde (relevé le 18 décembre 2026)
    return [re.sub(r'\\([%_&#])', r'\1', u.strip()) for u in out if u.strip()]


def _noms(auth):
    """Liste de (nom, initiales) ; un auteur entre accolades doubles est institutionnel."""
    auth = auth.strip()
    if not auth:
        return []
    # coupure sur « and » au premier niveau seulement : « {European Securities and Markets Authority} » reste un seul auteur
    parts, prof, cur, i = [], 0, '', 0
    while i < len(auth):
        c = auth[i]
        if c == '{':
            prof += 1
        elif c == '}':
            prof -= 1
        if prof == 0:
            m = re.match(r'\s+[Aa]nd\s+', auth[i:])  # « And » : coquille de saisie dans quelques entrées
            if m:
                parts.append(cur)
                cur = ''
                i += m.end()
                continue
        cur += c
        i += 1
    parts.append(cur)
    res = []
    for p in parts:
        p = p.strip()
        if p.startswith('{') and p.endswith('}'):
            res.append((texte(p[1:-1]), '', True))
            continue
        if p in ('others',):
            res.append(('et al.', '', True))
            continue
        jr = ''
        if p.count(',') >= 2:  # forme BibTeX « Nom, Jr, Prénom » (ex. « Ray, III, John J. »)
            last, jr, first = (x.strip() for x in p.split(',', 2))
        elif ',' in p:
            last, first = p.split(',', 1)
        else:
            w = p.split()
            # particules
            idx = len(w) - 1
            for i, x in enumerate(w[:-1]):
                if x in ('von', 'van', 'de', 'del', 'della', 'di', 'da', 'du', 'des', 'le', 'la', 'ten', 'der'):
                    idx = i
                    break
            last, first = ' '.join(w[idx:]), ' '.join(w[:idx])
        last, first = texte(last), texte(first)
        # Initiale du seul premier prénom (les initiales des prénoms suivants sont omises pour que chaque auteur soit cité
        # partout sous la même forme : « Hossen, T. » et non tantôt « Hossen, T. P. ») ; un prénom composé garde ses deux
        # initiales (« J.-P. »). Lot A6, 18/12/2026.
        prem = next((x for x in re.split(r'[\s]+', first) if x and x[0].isalpha()), '')
        if '-' in prem.strip('.'):
            ini = '-'.join(y[0] + '.' for y in prem.split('-') if y and y[0].isalpha())
        else:
            ini = (prem[0] + '.') if prem and not re.fullmatch(r'[A-ZÀ-ÖØ-Ý][a-z]?\.', prem) else prem
        if jr:
            ini = ini + ', ' + texte(jr)
        res.append((last, ini, False))
    return res


_INI = r'[A-ZÀ-ÖØ-Ý][a-z]?\.'


def initiale_unique(h):
    """Dans la partie auteurs d'une notice APA (avant « (année »), ne garde que l'initiale du premier prénom :
    « Hossen, T. P. et Gauthier, T. » → « Hossen, T. et Gauthier, T. » ; « J.-P. » est conservé."""
    m = re.search(r'\((?:\d{4}|s\. d\.)', h)
    if not m:
        return h
    a, r = h[:m.start()], h[m.start():]
    a = re.sub(r'(,\s+' + _INI + r'(?:-' + _INI + r')?)(?:\s*' + _INI + r')+(?=[\s,&;)]|$)', r'\1', a)
    a = re.sub(r'\b(' + _INI + r')(?:\s+' + _INI + r')+(?=\s+[A-ZÀ-ÖØ-Ý][a-zà-ÿ])', r'\1', a)   # « J. M. Keynes »
    return a + r


def lettre_apa(i):
    """Lettre distinguant les références d'un même auteur et d'une même année : a, b, …, z, puis aa, ab…"""
    s, i = '', i + 1
    while i:
        i, r = divmod(i - 1, 26)
        s = chr(97 + r) + s
    return s


class Biblio:
    def __init__(self, path):
        self.ent = lire(path)
        self.suffixe = {}

    def libelle_base(self, key):
        e = self.ent.get(key)
        if not e:
            return key
        n = _noms(e.get('author') or e.get('editor') or '')
        if not n:
            return texte(e.get('title', key))[:40]
        if len(n) == 1:
            return n[0][0]
        if len(n) == 2 and n[1][0] != 'et al.':
            return f'{n[0][0]} et {n[1][0]}'
        return f'{n[0][0]} et al.'

    def annee(self, key):
        e = self.ent.get(key, {})
        # notice sans date : on considère qu'elle est de 2027 (demande de l'auteur, 17 décembre 2026, 12 h 31)
        y = texte(e.get('year', '')) or '2027'
        return y + self.suffixe.get(key, '')

    def preparer_suffixes(self, keys):
        groupes = {}
        for k in keys:
            if k in self.ent:
                groupes.setdefault((self.libelle_base(k), texte(self.ent[k].get('year', '')) or '2027'), []).append(k)
        for g, ks in groupes.items():
            if len(ks) > 1:
                ks.sort(key=lambda k: texte(self.ent[k].get('title', '')).lower())
                for i, k in enumerate(ks):
                    self.suffixe[k] = lettre_apa(i)

    def cle_tri(self, key):
        e = self.ent.get(key, {})
        b = self.libelle_base(key)
        b = unicodedata.normalize('NFKD', b).encode('ascii', 'ignore').decode().lower()
        suf = self.suffixe.get(key, '')
        return (b, texte(e.get('year', '')) or '2027', len(suf), suf)

    def notice(self, key):
        """Notice HTML au format APA (adapté), avec liens doi / pdf."""
        e = self.ent.get(key)
        if not e:
            return html.escape(key)
        esc = lambda x: html.escape(x, quote=False)
        noms = _noms(e.get('author') or '')
        def liste(nn):
            f = [n if inst else (f'{n}, {i}' if i else n) for n, i, inst in nn]
            if len(f) > 20:
                f = f[:19] + ['…', f[-1]]
            if len(f) == 1:
                return f[0]
            return ', '.join(f[:-1]) + ' et ' + f[-1]
        aut = liste(noms) if noms else ''
        y = self.annee(key)
        date = y   # APA strict, à la demande de l'auteur (17 décembre 2026) : l'année seule, sans mois ni jour
        titre = texte(e.get('title', ''), sup=True)
        if re.search(r"[éèàùâêîôûçœ]|\b(le|la|les|des|du|une|un|et|pour|dans|sur|en)\b", titre.lower()) and not re.search(r"\b(the|of|and|in|for)\b", titre.lower()):
            titre = re.sub(r"\s*([:;!?])", "\u00a0\\1", titre)
        titre = esc(titre)
        typ = e['type']
        rev = esc(texte(e.get('journal', ''), sup=True))
        vol, num, pp = texte(e.get('volume', '')), texte(e.get('number', '')), texte(e.get('pages', '')).replace('--', '–')
        pub = esc(texte(e.get('publisher', '') or e.get('institution', '') or e.get('school', '') or e.get('organization', ''), sup=True))
        hp = e.get('howpublished', '')
        hp = '' if '\\url' in hp else esc(texte(hp, sup=True))
        # APA 7 (21 décembre 2026) : pas de lieu d'édition après l'éditeur (« Seuil, Paris » devient « Seuil »)
        _VILLES = r'(Paris|Londres|London|New York|NY|Genève|Geneva|Cambridge|Oxford|Boston|Chicago|Princeton|Bruxelles|Brussels|Lyon|Amsterdam|Berlin|Washington|Washington,? D\.? ?C\.?|Leyde|Rome|Madrid|Montréal|Québec|Lausanne|Bâle|Berne|Zurich|Vienne|Stockholm|Tokyo|New Haven|Baltimore|Philadelphie|Englewood Cliffs|Homewood|Reading|Harmondsworth|Basingstoke|Abingdon|Cheltenham|Northampton|Hoboken|Thousand Oaks|Los Angeles|San Francisco|Stanford|Berkeley|Ithaca)'
        pub = re.sub(r'(?<=\S),\s*' + _VILLES + r'(?:\s*\([^)]*\))?\s*$', '', pub)
        tete = f'{esc(aut)} ({esc(date)}). ' if aut else ''
        if typ == 'article':
            corps = f'{titre}. <i>{rev}</i>' if rev else f'<i>{titre}</i>'
            if vol:
                corps += f', <i>{esc(vol)}</i>' + (f'({esc(num)})' if num else '')
            if pp:
                corps += f', {esc(pp)}'
            corps += '.'
        elif typ in ('incollection', 'inbook', 'inproceedings'):
            bt = esc(texte(e.get('booktitle', ''), sup=True))
            ed = _noms(e.get('editor', ''))
            dans = f" Dans {esc(liste(ed))} (dir.), " if ed else ' Dans '
            if bt:
                corps = f'{titre}.{dans}<i>{bt}</i>' + (f' (p. {esc(pp)})' if pp else '') + '.' + (f' {pub}.' if pub else '')
            else:
                corps = f'<i>{titre}</i>' + (f' (p. {esc(pp)})' if pp else '') + '.' + (f' {pub}.' if pub else '')
        elif typ in ('phdthesis', 'mastersthesis'):
            corps = f'<i>{titre}</i> [{"Thèse de doctorat" if typ == "phdthesis" else "Mémoire"}{", " + pub if pub else ""}].'
        elif typ == 'techreport':
            lab = texte(e.get('type_rapport', ''))
            lab = f'{esc(lab)} ' if lab else ''
            if num:
                corps = f'<i>{titre}</i> ({lab}{esc(num)}).' + (f' {pub}.' if pub else '')
            else:
                corps = f'<i>{titre}</i>' + (f' [{lab.strip()}]' if lab else '') + '.' + (f' {pub}.' if pub else '')
        elif typ == 'juridique':
            # texte de loi ou acte de l'Union (21 décembre 2026) : titre en romain, comme dans les corrigés ; pour les actes
            # de l'Union, la référence au Journal officiel
            corps = f'{titre}.' + (f' {hp}.' if hp and 'Journal officiel de l' in hp else '')
        else:
            corps = f'<i>{titre}</i>.' + (f' {pub}.' if pub else '') + (f' {hp}.' if hp else '')
        if not aut:
            corps = f'{corps[:-1] if corps.endswith(".") else corps} ({esc(date)}).'
        liens = []
        us = urls(e)
        doi = texte(e.get('doi', ''))
        us = [u for u in us if re.match(r'(https?://|www\.)', u)]
        for u in us[:1]:
            u = re.sub(r'\s+', '', u)            # adresse coupée à la ligne dans ref.bib (« …/espace-epargnants/ comprendre-… »)
            if u.startswith('www.'):
                u = 'https://' + u
            lab = 'pdf' if re.search(r'\.pdf($|[?#])', u, re.I) else ('doi' if 'doi.org/' in u else 'lien')
            liens.append(f'<a class="lien-ref" href="{html.escape(u)}">{lab}</a>')
        if doi and not any('doi.org' in u for u in us[:1]):
            d = re.sub(r'^https?://(dx\.)?doi\.org/', '', doi)
            liens.append(f'<a class="lien-ref" href="https://doi.org/{html.escape(d)}">doi</a>')
        corps = re.sub(r'^(<i></i>|\s)*\.\s*', '', corps).replace('<i></i>', '')
        corps = re.sub(r'([.?!…])(</i>)\.', r'\1\2', corps)
        corps = corps.replace('..', '.').replace('?.', '?').replace('!.', '!').replace('….', '…')
        corps = exposants_html(corps)
        return (tete + corps + (' ' + ' · '.join(liens) if liens else '')).strip()

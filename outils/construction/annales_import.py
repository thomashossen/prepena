"""Import des concours blancs et annales (archive Word de l'auteur) vers des données JSON.

Usage : python3 annales_import.py [dossier_archive]
Par défaut, l'archive décompressée est attendue dans /home/claude/src/cb (dossiers « Archives 2025 »…).
Sortie : annales_donnees/epreuves.json et les images éventuelles dans assets/annales/.

Règles :
- les consignes administratives et toute mention de la préparation d'origine disparaissent ;
- les dossiers documentaires ne sont pas publiés : seules les références des documents sont gardées ;
- les corrigés sont ceux de l'auteur, convertis tels quels (typographie française appliquée).
"""
import glob, hashlib, json, os, re, shutil, subprocess, sys, tempfile, unicodedata
from bs4 import BeautifulSoup, NavigableString, Tag

ICI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/src/cb'
SORTIE = os.path.join(ICI, 'annales_donnees')
MEDIA = os.path.join(SITE, 'assets', 'annales')
NBSP = ' '

# ----------------------------------------------------------------------------- fichiers
FICHIERS = {}
for p in glob.glob(SRC + '/**/*', recursive=True):
    if os.path.isfile(p) and (p.endswith('.docx') or p.endswith('.tex')):
        FICHIERS[unicodedata.normalize('NFC', os.path.relpath(p, SRC))] = p


def f(rel):
    rel = unicodedata.normalize('NFC', rel)
    if rel not in FICHIERS:
        raise KeyError(rel)
    return FICHIERS[rel]


def existe(rel):
    return unicodedata.normalize('NFC', rel) in FICHIERS


# ----------------------------------------------------------------------------- concours
# concours dont les épreuves ne relèvent pas du propos du site (mathématiques, comptabilité, QCM)
RETIRES = {'ifp-compta', 'ifp-maths', 'ifp-qcm', 'cfp-compta'}
# épreuves retirées à la demande de l'auteur (17 décembre 2026, 17 h 03) : concours blancs de gestion de la DGCCRF
# sans énoncé (CB5 et CB6 2027) ou de droit commercial (CB7 2027) ; concours blancs IFP 2025, le format de l'épreuve
# ayant changé ; concours blancs de police 2025 n° 1 à 4, qui ne comptent pas assez de questions
EPREUVES_RETIREES = {'dgccrf-gea-cb5-2027', 'dgccrf-gea-cb6-2027', 'dgccrf-gea-cb7-2027',
                     'ifp-cb1-2025', 'ifp-cb2-2025', 'ifp-cb3-2025', 'ifp-cb4-2025', 'ifp-cb5-2025', 'ifp-cb6-2025',
                     'police-cb1-2025', 'police-cb2-2025', 'police-cb3-2025', 'police-cb4-2025'}
CONCOURS = [
    ('insp', 'INSP', 'Institut national du service public',
     'Deuxième épreuve d’admissibilité : note opérationnelle d’économie à partir d’un dossier.'),
    ('dgccrf', 'DGCCRF · Économie', 'Inspecteur de la concurrence, de la consommation et de la répression des fraudes',
     'Réponse à des questions et/ou commentaire d’un ou plusieurs textes.'),
    ('dgccrf-gea', 'DGCCRF · Gestion', 'Inspecteur de la concurrence, de la consommation et de la répression des fraudes',
     'Gestion et administration des entreprises : réponse à des questions et/ou commentaire de textes.'),
    ('dgddi', 'Douanes', 'Inspecteur des douanes et droits indirects', 'Épreuve d’économie : composition.'),
    ('ifp', 'IFP', 'Inspecteur des finances publiques', 'Épreuve d’économie : réponse à des questions.'),
    ('ifp-compta', 'IFP · Comptabilité', 'Inspecteur des finances publiques', 'Comptabilité et analyse financière : questions de cours et exercices.'),
    ('ifp-maths', 'IFP · Mathématiques', 'Inspecteur des finances publiques', 'Mathématiques : exercices et problèmes.'),
    ('ifp-qcm', 'IFP · QCM', 'Inspecteur des finances publiques', 'Questionnaire à choix multiples de culture administrative, économique et financière.'),
    ('cfp', 'CFP', 'Contrôleur des finances publiques', 'Sciences économiques et sociales : réponse à des questions courtes.'),
    ('cfp-compta', 'CFP · Comptabilité', 'Contrôleur des finances publiques', 'Comptabilité : questions de cours et exercices.'),
    ('an', 'Assemblée nationale et Sénat', 'Administrateur de l’Assemblée nationale et du Sénat',
     'Économie et finances publiques : réponse à des questions.'),
    ('police', 'Police', 'Officier de police', 'Économie-gestion : réponse à des questions courtes.'),
    ('dh', 'Directeur d’hôpital', 'Directeur d’hôpital (EHESP)', 'Sciences économiques : composition à partir d’un dossier.'),
    ('inet-ext', 'INET externe', 'Administrateur territorial, concours externe', 'Composition d’économie à partir d’un dossier.'),
    ('inet-int', 'INET interne', 'Administrateur territorial, concours interne',
     'Note de synthèse et de propositions à partir d’un dossier.'),
]

EPREUVES = []   # (concours, annee, cb, label, corrige, enonce, bloc_enonce, type)


def ep(concours, annee, cb, corrige, enonce=None, label=None, type_='', officielle=False):
    EPREUVES.append(dict(concours=concours, annee=annee, cb=cb, corrige=corrige, enonce=enonce,
                         label=label, type=type_, officielle=officielle))


# DGCCRF économie et gestion
for an, dos in ((2025, 'Archives 2025/CB 2025 DGCCRF/Format Word/'), (2026, 'Archives 2026/CB 2026 DGCCRF/Economie/'),
                (2027, 'Archives 2027/CB 2027 DGCCRF/Economie/')):
    for k in range(1, 7):
        ep('dgccrf', an, k, dos + f'CB{k} ECO CORRIGE.docx', dos + 'CB1 à CB6 ENONCE ECO.docx', type_='questions')
ep('dgccrf', 2026, None, 'Archives 2026/CB 2026 DGCCRF/Economie/DGCCRF économie annale 2026.docx',
   label='Session 2026', type_='questions', officielle=True)
for an in (2026, 2027):
    dos = f'Archives {an}/CB {an} DGCCRF/Gestion et administration des entreprises/'
    for k in range(1, 7):
        ep('dgccrf-gea', an, k, dos + f'CB{k} GEA CORRIGE.docx', dos + 'CB1 à CB6 ENONCE GEA.docx', type_='questions')
ep('dgccrf-gea', 2026, None, 'Archives 2026/CB 2026 DGCCRF/Gestion et administration des entreprises/DGCCRF GEA annale 2026.docx',
   label='Session 2026', type_='questions', officielle=True)
# Douanes
for an, n in ((2025, 3), (2027, 5)):
    for k in range(1, n + 1):
        ep('dgddi', an, k, f'Archives {an}/CB {an} DGDDI/Douanes économie CB{k}.docx', type_='dissertation')
# Directeur d'hôpital
for k in range(1, 6):
    d = 'Archives 2025/CB 2025 DH/'
    en = d + f'DH économie CB{k} (énoncé) V2.docx'
    if not existe(en):
        en = d + f'DH économie CB{k} (énoncé).docx'
    ep('dh', 2025, k, d + f'DH économie CB{k}.docx', en if existe(en) else None, type_='dossier')
for an in (2026, 2027):
    d = f'Archives {an}/CB {an} DH/'
    for k in range(1, 6):
        if existe(d + f'DH économie CB{k} (corrigé).docx'):
            ep('dh', an, k, d + f'DH économie CB{k} (corrigé).docx', d + f'DH économie CB{k}.docx', type_='dossier')
        else:
            ep('dh', an, k, d + f'DH économie CB{k}.docx', d + f'DH économie CB{k} (énoncé).docx', type_='dossier')
# IFP
for k in range(1, 7):
    ep('ifp', 2025, k, f'Archives 2025/CB 2025 IFP/Formats Word/CB{k} ECO (Corrigé).docx',
       'Archives 2025/CB 2025 IFP/Formats Word/CB1 à CB6 ANALYSE ECO ENONCÉ.docx', type_='questions')
for an in (2026, 2027):
    d = f'Archives {an}/CB {an} IFP/Economie/'
    for k in range(1, 7):
        ep('ifp', an, k, d + f'IFP économie CB{k} (corrigé).docx', d + 'IFP économie CB1 à CB6 (énoncés).docx', type_='questions')
ep('ifp', 2026, None, 'Archives 2026/CB 2026 IFP/Economie/IFP économie annale 2026.docx',
   label='Session de janvier 2026', type_='questions', officielle=True)
# INSP
INSP25 = {1: 'Prélèvements obligatoires et redistribution', 2: 'Automobile et transition écologique',
          3: 'Les difficultés des PME', 4: 'Logement et inflation', 5: 'La gestion de l\'eau',
          6: 'La réglementation des cryptomonnaies'}
for k, t in INSP25.items():
    d = f'Archives 2025/CB 2025 INSP/CB {k}. {t}/'
    ep('insp', 2025, k, d + f'CB {k}. Correction.docx', d + f'CB {k}. Énoncé.docx', type_='note')
for an in (2026, 2027):
    d = f'Archives {an}/CB {an} INSP/'
    for k in range(1, 7):
        ep('insp', an, k, d + f'CB {k}. Correction.docx', d + f'CB {k}. Énoncé.docx', type_='note')
for v, lab in (('externe', 'concours externe'), ('interne', 'concours interne'), ('troisième', 'troisième concours')):
    ep('insp', 2026, None, f'Archives 2026/CB 2026 INSP/INSP 2026 {v}.docx', label=f'Session 2026, {lab}',
       type_='note', officielle=True)
# Police
for an in (2025, 2027):
    d = f'Archives {an}/CB {an} Police/'
    for k in range(1, 6):
        ep('police', an, k, d + f'Police économie CB{k} (corrigé).docx', d + 'Police économie CB1 à CB5 (énoncés).docx', type_='questions')
for a in (2024, 2025, 2026):
    ep('police', a, None, f'Archives 2025/CB 2025 Police/Police économie annale {a}.docx', label=f'Session {a}',
       type_='questions', officielle=True)
# Assemblée nationale et Sénat
for an in (2026, 2027):
    d = f'Archives {an}/CB {an} AN/'
    for k in range(1, 4):
        ep('an', an, k, d + f'CB{k} ECO CORRIGE.docx', d + 'CB1 à CB3 ENONCE ECO.docx', type_='questions')
# CFP
for k in range(1, 7):
    ep('cfp', 2027, k, f'Archives 2027/CB 2027 CFP/SES/CFP SES CB {k} (corrigé).docx',
       'Archives 2027/CB 2027 CFP/SES/CFP SES CB 1 à 6 (énoncés).docx', type_='questions')
# Comptabilité (IFP, CFP) et droit commercial (DGCCRF)
for an in (2026, 2027):
    d = f'Archives {an}/CB {an} IFP/Comptabilité/'
    for k in range(1, 7):
        ep('ifp-compta', an, k, d + f'IFP comptabilité CB{k} (corrigé).docx', d + 'IFP comptabilité CB1 à CB6 (énoncés).docx', type_='compta')
ep('ifp-compta', 2026, None, 'Archives 2026/CB 2026 IFP/Comptabilité/IFP comptabilité annale 2026.docx', label='Session 2026',
   type_='compta', officielle=True)
for k in range(1, 7):
    ep('cfp-compta', 2027, k, f'Archives 2027/CB 2027 CFP/Comptabilité/CFP comptabilité CB {k} (corrigé).docx',
       'Archives 2027/CB 2027 CFP/Comptabilité/CFP comptabilité CB 1 à 6 (énoncés).docx', type_='compta')
ep('dgccrf-gea', 2027, 7, 'Archives 2027/CB 2027 DGCCRF/Gestion et administration des entreprises/CB droit commercial.docx',
   label='Concours blanc de droit commercial', type_='dissertation')
# INET
for k in range(1, 7):
    d = 'Archives 2027/CB 2027 INET/Économie externe/'
    ep('inet-ext', 2027, k, d + f'INET EXT économie CB{k} (corrigé).docx', d + f'INET EXT économie CB{k} (énoncé).docx', type_='dossier')
    d = 'Archives 2027/CB 2027 INET/Économie interne/'
    c = d + f'INET INT économie CB{k} (corrigé) v2.docx'
    if not existe(c):
        c = d + f'INET INT économie CB{k} (corrigé).docx'
    ep('inet-int', 2027, k, c, d + f'INET INT économie CB{k} (énoncé).docx', type_='note')


# ----------------------------------------------------------------------------- conversion
CACHE = os.path.join(tempfile.gettempdir(), 'annales_html')
# formules collées en image dans les corrigés, transcrites en LaTeX (empreinte md5 du fichier → TeX)
FORMULES = {
    'a97886ad9711': r'P=\frac{2{,}5}{(1-0{,}01)^{1}}+\frac{2{,}5}{(1-0{,}01)^{2}}+\frac{2{,}5}{(1-0{,}01)^{3}}+\frac{100}{(1-0{,}01)^{3}}\approx 110{,}71',
    '1ddf0c2d258b': r'D=\dfrac{\dfrac{1\times 2{,}5}{(1-0{,}01)^{1}}+\dfrac{2\times 2{,}5}{(1-0{,}01)^{2}}+\dfrac{3\times 102{,}5}{(1-0{,}01)^{3}}}{\dfrac{2{,}5}{(1-0{,}01)^{1}}+\dfrac{2{,}5}{(1-0{,}01)^{2}}+\dfrac{102{,}5}{(1-0{,}01)^{3}}}\approx 2{,}93',
    '71733b7b3186': r'P:=\frac{V_n}{(1+r)^n}+\sum_{k=1}^{n}\frac{C_k}{(1+r)^k}',
    '12ded8fb0285': r'D:=\dfrac{\dfrac{n\,V_n}{(1+r)^n}+\displaystyle\sum_{k=1}^{n}\frac{k\,C_k}{(1+r)^k}}{\dfrac{V_n}{(1+r)^n}+\displaystyle\sum_{k=1}^{n}\frac{C_k}{(1+r)^k}}',
    '87e17258d893': r'\begin{aligned}(\star)\iff{}&(1+\text{TCAM})^{t_1-t_0}=\frac{\text{PIB}_{t_1}}{\text{PIB}_{t_0}}\\\iff{}&1+\text{TCAM}=\left(\frac{\text{PIB}_{t_1}}{\text{PIB}_{t_0}}\right)^{\frac{1}{t_1-t_0}}\\\iff{}&\text{TCAM}=\left(\frac{\text{PIB}_{t_1}}{\text{PIB}_{t_0}}\right)^{\frac{1}{t_1-t_0}}-1\end{aligned}',
}
USAGES = set()
os.makedirs(CACHE, exist_ok=True)


def html_de(rel, media=False):
    p = f(rel)
    h = hashlib.md5(rel.encode()).hexdigest()[:12]
    out = os.path.join(CACHE, h + '.html')
    mdir = os.path.join(CACHE, 'media_' + h)
    if not os.path.exists(out):
        subprocess.run(['pandoc', '-f', 'docx', '-t', 'html5', '--wrap=none', '--extract-media=' + mdir, p, '-o', out], check=True)
    return BeautifulSoup(open(out, encoding='utf-8').read(), 'html.parser'), mdir


def txt(el):
    return re.sub(r'\s+', ' ', el.get_text(' ', strip=True)).replace(' ’ ', '’').replace(' ,', ',').strip()


def nettoie_inline(el):
    """Supprime soulignements, spans de direction, petites capitales (le texte reste) ; garde les formules."""
    for s in el.find_all('span'):
        cl = s.get('class') or []
        if 'math' in cl:
            tex = s.get_text()
            disp = 'display' in cl
            tex = re.sub(r'^\\[\(\[]|\\[\)\]]$', '', tex.strip())
            tex = tex.strip().strip('$').strip()
            tex = re.sub(r'(\\\s*)+$', '', tex).strip()
            tex = re.sub(r'(\d)\.(\d)', r'\1{,}\2', tex)
            tex = re.sub(r'(\d)\\ (\d{3})(?!\d)', r'\1\\,\2', tex)
            tex = re.sub(r'\\ x\\ ', r'\\times ', tex)
            tex = tex.replace('{\\tiny de transfert}', '\\text{de transfert}').replace('\\shortstack', '\\substack')
            s.attrs = {'class': 'math-tex', 'data-d': '1' if disp else '0'}
            s.string = tex
            continue
        s.unwrap()
    for u in el.find_all('u'):
        u.unwrap()
    for a in el.find_all('a'):
        href = a.get('href', '')
        if href.startswith('#') or not href or not re.match(r'(https?:|mailto:)', href):
            a.unwrap()
        else:
            a.attrs = {'href': href}
    for x in el.find_all(['strong', 'em']):
        if not x.get_text(strip=True):
            x.unwrap()
    return el


def formes(el):
    """Indicateurs de mise en forme d'un paragraphe : tout en gras, italique, petites capitales, souligné."""
    t = el.get_text('', strip=True)
    def couvre(sel):
        n = sum(len(x.get_text('', strip=True)) for x in el.select(sel) if not x.find_parent(sel.split(',')[0]))
        return t and n >= 0.9 * len(t)
    return dict(gras=couvre('strong'), ital=couvre('em'), pc=couvre('span.smallcaps'), soul=couvre('span.underline, u'))


def niveaux_docx(rel):
    """Niveau de chaque paragraphe numéroté ou titre du document Word (0 = partie, 1 = sous-partie, 2 = sous-sous-partie, 3+ = liste)."""
    import zipfile
    from lxml import etree
    W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
    try:
        z = zipfile.ZipFile(f(rel))
        doc = etree.fromstring(z.read('word/document.xml'))
        styles = etree.fromstring(z.read('word/styles.xml'))
    except Exception:
        return {}
    st = {}
    for x in styles.iter(W + 'style'):
        il = x.find('.//' + W + 'ilvl')
        nid = x.find('.//' + W + 'numId')
        st[x.get(W + 'styleId')] = (il.get(W + 'val') if il is not None else None, nid.get(W + 'val') if nid is not None else None)
    # format de numérotation de chaque (liste, niveau) : I, A, a ou 1
    fmt = {}
    try:
        num = etree.fromstring(z.read('word/numbering.xml'))
        abstr = {}
        for a in num.iter(W + 'abstractNum'):
            abstr[a.get(W + 'abstractNumId')] = {lv.get(W + 'ilvl'): (lv.find(W + 'numFmt').get(W + 'val') if lv.find(W + 'numFmt') is not None else '')
                                                 for lv in a.iter(W + 'lvl')}
        for n_ in num.iter(W + 'num'):
            aid = n_.find(W + 'abstractNumId')
            if aid is not None:
                fmt[n_.get(W + 'numId')] = abstr.get(aid.get(W + 'val'), {})
    except Exception:
        pass
    res = {}
    for par in doc.iter(W + 'p'):
        t = ''.join(x.text or '' for x in par.iter(W + 't')).strip()
        if not t or len(t) > 300:
            continue
        ppr = par.find(W + 'pPr')
        if ppr is None:
            continue
        sty = ppr.find(W + 'pStyle')
        sty = sty.get(W + 'val') if sty is not None else ''
        il = ppr.find('.//' + W + 'ilvl')
        nid = ppr.find('.//' + W + 'numId')
        if nid is not None and nid.get(W + 'val') == '0':
            continue
        if il is None and nid is None and not st.get(sty, (None, None))[1]:
            continue
        lv = int(il.get(W + 'val')) if il is not None else int(st.get(sty, (None, None))[0] or 0)
        n_id = nid.get(W + 'val') if nid is not None else st.get(sty, (None, None))[1]
        f_ = fmt.get(n_id, {}).get(str(lv), '')
        if f_ == 'upperRoman':
            lv = 0
        elif f_ == 'upperLetter':
            lv = 1
        elif f_ in ('lowerLetter', 'lowerRoman') and lv < 2:
            lv = 2
        elif f_ in ('bullet', 'none'):
            lv = max(lv, 3)
        res[cle_para(t)[:60]] = lv
    return res


def sans_numero(t):
    """Retire la numérotation saisie en tête d'un titre (I., II/, A., 1., 1.1., I.A., 2.1.2…)."""
    return re.sub(r'^\s*(?:(?:[IVX]+|[A-H]|\d+)\s*[./)\-–—]?\s*){1,3}(?<=[.)/\-–—\s])\s*', '', t) if re.match(
        r'^\s*(?:[IVX]+|[A-H]|\d+)(?:\s*[./)\-–—]\s*|\.(?:[A-H]|\d+))', t) else t


ROM = re.compile(r'^(?:Partie\s+)?(I{1,3}|IV|VI{0,3}|V)\s*[/.)\-–—]\s*(?![A-H][./])')
LET = re.compile(r'^(?:(?:I{1,3}|IV|V)\s*[./]?\s*)?([A-H])\s*[./)\-–—]\s+')
NUM = re.compile(r'^(\d+)\s*[.)\-–]\s+(?!\d)')
NUM2 = re.compile(r'^(\d+)\.(\d+)\.?\s')
NUM3 = re.compile(r'^(\d+)\.(\d+)\.(\d+)\.?\s')
SUJET = re.compile(r'^(?:\*\s*)?(Sujet|Question|Exercice)\s*(?:n\s*°|n°|no|nº)?\s*(\d+)\s*(?:\((\d+)\s*points?\))?\s*[.:—–\-]?\s*'
                   r'|^(Sujet)\s*\((\d+)\s*points?\)\s*[.:—–\-]?\s*', re.I)
GEA = re.compile(r'^(Dissertation|Analyse de documents|Analyse de textes?|Analyse d[’\']un document|Commentaire de (?:texte|document)s?|'
                 r'Étude de cas|Cas pratique)\s*[.:—–\-]?\s*', re.I)


def m_sujet(t, n_prec=0):
    """(numéro, points, reste du titre) si la ligne ouvre un sujet."""
    m = SUJET.match(t)
    if m:
        if m.group(2):
            return int(m.group(2)), m.group(3), t[m.end():]
        return n_prec + 1, m.group(5), t[m.end():]
    m = GEA.match(t)
    if m:
        reste = t[m.end():]
        if m.group(1).lower().startswith('analyse') or m.group(1).lower().startswith('comment'):
            reste = t   # la consigne entière sert de titre
        return n_prec + 1, None, reste
    return None
ROMAINS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']


def roman(n):
    return ROMAINS[n - 1] if 0 < n <= len(ROMAINS) else str(n)


def blocs(soup):
    """Séquence plate de blocs (balise, élément, niveau de liste, numéro de liste)."""
    out = []
    corps = soup.body or soup
    def visite(el, prof=0):
        for c in el.children:
            if isinstance(c, NavigableString):
                if c.strip():
                    out.append(('p', BeautifulSoup('<p>' + str(c) + '</p>', 'html.parser').p, None, None))
                continue
            if not isinstance(c, Tag):
                continue
            if c.name in ('ol', 'ul'):
                lis = c.find_all('li', recursive=False)
                # liste de titres (un seul paragraphe court par élément) ou vraie liste
                titres = all(len(txt(li)) < 260 and not li.find(['ol', 'ul']) and len(li.find_all('p')) <= 1 for li in lis)
                fmt = [formes(li) for li in lis]
                if c.name == 'ol' and len(lis) == 1 and titres and (fmt[0]['gras'] or fmt[0]['pc'] or fmt[0]['ital'] or fmt[0]['soul'] or c.get('type') == 'I'):
                    out.append(('titre-liste', lis[0], c.get('type', '1'), int(c.get('start', 1))))
                else:
                    out.append((c.name, c, None, None))
            elif c.name in ('div', 'section') and not c.get('class'):
                visite(c, prof)
            else:
                out.append((c.name, c, None, None))
    visite(corps)
    return out


ADMIN = re.compile(r'prepa-isp|ISP\b|espace réservé|copies@|CONSIGNES PREALABLES|MODALITES D|Responsable de formations|'
                   r'Bon travail|Thomas Paul HOSSEN|Formateur en|Je reste à votre disposition|Vos devoirs|Les devoirs|'
                   r'Déposer une copie|Connectez-vous|catégorie "Copies"|Recherchez le sujet|Cliquez sur|Choisissez enfin|'
                   r'Dès que votre copie|Quand votre|Il vous suffira|Pour toute difficulté|Aucune copie|Essayez autant|'
                   r'Surtout, |Nous vous conseillons|Un mail vous|corrigés types|Vous devez traiter toutes|'
                   r'Vous trouverez ci-joint|Pour correction|Points importants|Avant la réalisation|Il est essentiel d\'avoir', re.I)


def typo(t, decimales=True):
    t = t.replace("'", '’')
    t = re.sub(r'(?<![\w!])([dlnsjmtcDLNSJMTC]|[Qq]u|[Jj]usqu|[Ll]orsqu|[Pp]uisqu)!(?=[a-zàâäçéèêëîïôöûùüœh])', r'\1’', t)
    t = re.sub(r'(?<=\b[lLdDjJnNsScCmMtT])"(?=[A-Za-zÀ-ÿ])|(?<=\bqu)"(?=[A-Za-zÀ-ÿ])|(?<=\bQu)"(?=[A-Za-zÀ-ÿ])', '’', t)
    t = re.sub(r'(?<=[^\s (\[«/])\s*([;!?])(?=[\s )\]»,.]|$)', NBSP + r'\1', t)
    t = re.sub(r'(?<=[^\s (\[«/\d])\s*(:)(?=[\s )\]»]|$)', NBSP + r'\1', t)
    t = re.sub(r'(\d)\s*(%|€|‰)(?![0-9A-F]{2})', r'\1' + NBSP + r'\2', t)
    if decimales:
        t = re.sub(r'(?<![\d.,/])(\d+)\.(\d+)(?=\s| |$|[%€)\],;])(?![\d.])', r'\1,\2', t)
        t = re.sub(r'(?i)\b(web|industrie|version|Bâle)(\s| )(\d),(\d)\b', r'\1\2\3.\4', t)
    t = re.sub(r'«\s*', '«' + NBSP, t)
    t = re.sub(r'\s*»', NBSP + '»', t)
    t = t.replace(NBSP + NBSP, NBSP)
    t = re.sub(r'\bclé(s?)\b', r'clef\1', t)
    t = re.sub(r'\bClé(s?)\b', r'Clef\1', t)
    t = re.sub(r'\bInsee\b', 'INSEE', t)
    t = t.replace('Occupy Wall Stret', 'Occupy Wall Street')
    t = re.sub(r'\s*(?:par|de) la Prépa ISP', '', t)
    t = t.replace('peuvent tendent', 'peuvent tendre')
    t = unicodedata.normalize('NFC', t)
    t = re.sub(r'([À-ÿ])\u0301', r'\1', t)                      # accent aigu combinant redoublé (« marché́ »)
    t = re.sub(r'\bEtat(s?)\b', r'État\1', t)
    t = re.sub(r'(^|[.!?»]\s+|\(\s*)A (?=(l’|la |partir|ce |cet|cette|ces |titre|travers|mesure|court|moyen|long|terme|présent|noter|défaut|nouveau|l’inverse|l’heure|l’instar|l’aide|l’issue|l’échelle|l’opposé|cela|ceci|quoi|savoir|leur|son |sa |ses ))', r'\1À ', t)
    t = re.sub(r'\bsurement\b', 'sûrement', t)
    t = re.sub(r'(?<=\w) - (?=\w)', ' – ', t)
    t = re.sub(r' +,', ',', t)
    for a, b in (('interêt', 'intérêt'), ('répartation', 'répartition'), ('Tarifls', 'Tariffs'), ('RoyaumeUni', 'Royaume-Uni'),
                 ('on reitre les', 'on retire les'), ('Lorsqu’on intéresse à', 'Lorsqu’on s’intéresse à'), ('représen- tation', 'représentation'),
                 ('Shiffer', 'Schiffer'), ('« crypto-arts)', '« crypto-arts »'), ('«\u00a0crypto-arts)', '«\u00a0crypto-arts\u00a0»'), (' 1 er ', ' 1er '), ('(1 er ', '(1er '), (', 1 er ', ', 1er '), ('A Unitedé', 'A Unified'), ('A United Welfare', 'A Unified Welfare')):
        t = t.replace(a, b)
    for a, b in (('courbe de Philips', 'courbe de Phillips'), ('Philips Curve', 'Phillips Curve'), ('BC indépendance', 'BC indépendante'),
                 ('Wall Stret', 'Wall Street')):
        t = t.replace(a, b)
    t = re.sub(r'\.\.\.', '…', t)
    return t


def typo_html(el, decimales=True):
    for s in list(el.find_all(string=True)):
        if s.parent and (s.parent.name in ('a', 'code') or 'math-tex' in (s.parent.get('class') or [])):
            continue
        n = typo(str(s), decimales)
        if n != str(s):
            s.replace_with(n)
    return el


def est_refs_titre(t):
    return re.match(r'^(?:[IVX]+\.|[A-H]\.|\d+\.)?\s*(Références bibliographiques|Autres r[ée]f[ée]rences|R[ée]f[ée]rences|Bibliographie|Sources|Pour aller plus loin|Pour approfondir)\s*[.:]?\s*$', t, re.I)


def html_propre(el):
    return str(el)


class Corrige:
    """Conversion d'un fichier de corrigé en sujets."""

    def __init__(self, rel, type_, exclure=None):
        self.rel = rel
        self.type = type_
        self.exclure = exclure or set()
        self.niveaux = niveaux_docx(rel) if rel.endswith('.docx') else {}
        soup, self.mdir = html_de(rel)
        self.b = blocs(soup)
        self.entete = []      # lignes d'en-tête retirées
        self.sujets = []

    def convertir(self):
        b = self.b
        # 1. en-tête : tout ce qui précède le premier contenu substantiel
        i = 0
        titre_unique = None
        ENT_NOTE = re.compile(r'(?i)c\s?oncours|prépa|épreuve d[’\']admissibilité|^économie$|durée|note opérationnelle,|^L[’\']épreuve a pour objet|^SUJET$|'
                              r'^(Vous êtes|En tant que|À partir du dossier|A partir du dossier)')
        while self.type == 'note' and i < len(b):
            t = txt(b[i][1])
            if not t or ENT_NOTE.search(t) or (ADMIN.search(t) and len(t) < 200):
                if t:
                    self.entete.append(t)
                i += 1
                continue
            break
        while self.type != 'note' and i < len(b):
            tag, el, _, _ = b[i]
            t = txt(el)
            if tag == 'table' and len(el.find_all(['td', 'th'])) <= 2:
                break
            if m_sujet(t) or tag in ('titre-liste', 'h1', 'h2') or (tag == 'p' and len(t) > 260):
                break
            if tag in ('h3', 'h4') and not re.search(r'CORRIG|DUR[EÉ]E|CONCOURS', t, re.I):
                break
            if t:
                self.entete.append(t)
                fm = formes(el)
                if fm['gras'] and fm['ital'] and not re.search(r'CORRIG|DUR[EÉ]E|EPREUVE|ÉPREUVE', t, re.I) and len(t) > 8:
                    titre_unique = t
            i += 1
        # INSP : la correction reprend la consigne ; on repart du timbre de la note
        if False:
            for j in range(i, min(i + 12, len(b))):
                tj = txt(b[j][1])
                if tj.upper() == 'SUJET' or tj.startswith('L\'épreuve a pour objet') or tj.startswith('L’épreuve a pour objet'):
                    i = j + 1
            for j in range(i, min(i + 8, len(b))):
                tj = txt(b[j][1])
                if re.match(r'^(Vous êtes|En tant que|À partir du dossier|A partir du dossier)', tj):
                    i = j + 1
        corps = b[i:]
        # 2. découpage en sujets
        courant = None
        self.preambule = ''
        marques = 0
        for tag, el, typ, num in corps:
            t = txt(el)
            m = m_sujet(t, courant['n'] if courant and marques else 0) if tag in ('p', 'h1', 'h2', 'h3', 'h4', 'titre-liste') and len(t) < 500 else None
            if m and (tag != 'p' or formes(el)['gras'] or tag.startswith('h')):
                marques += 1
                courant = dict(n=m[0], points=m[1], titre=m[2].strip(' .—–-'), blocs=[], marque=True)
                self.sujets.append(courant)
                continue
            if courant is None:
                courant = dict(n=1, points=None, titre=titre_unique or '', blocs=[], marque=False)
                self.sujets.append(courant)
            courant['blocs'].append((tag, el, typ, num))
        # blocs précédant le premier sujet marqué : remarques générales de l'épreuve
        if len(self.sujets) > 1 and not self.sujets[0]['marque']:
            pre = self.sujets.pop(0)
            h, _, _, _ = self._html(pre['blocs'])
            self.preambule = h
        for s in self.sujets:
            self._finir(s)
        return self

    def _finir(self, s):
        # titre sur la ligne suivante (gras) si absent
        bl = s['blocs']
        if not s['titre'] and bl:
            tag, el, _, _ = bl[0]
            fm = formes(el)
            if tag in ('p', 'h3', 'h4') and len(txt(el)) < 400 and (fm['gras'] or fm['ital']):
                s['titre'] = txt(el)
                bl.pop(0)
        # deuxième ligne de titre en gras italique (CFP : thème puis question)
        if bl and bl[0][0] == 'p':
            fm = formes(bl[0][1])
            t0 = txt(bl[0][1])
            if fm['gras'] and fm['ital'] and len(t0) < 300:
                s['question'] = t0
                bl.pop(0)
        # note : timbre administratif jusqu'à la ligne « Objet »
        s['timbre'] = ''
        s['objet'] = ''
        if self.type == 'note':
            for j, (tag, el, _, _) in enumerate(bl[:16]):
                tj = txt(el)
                mo = re.match(r'^(?:\*\*)?Objet\s*[.:]\s*(.*)$', tj)
                if mo:
                    s['objet'] = typo(mo.group(1).strip())
                    lignes = []
                    for tag2, el2, _, _ in bl[:j + 1]:
                        nettoie_inline(el2)
                        typo_html(el2, False)
                        inner = el2.decode_contents().strip() if tag2 != 'titre-liste' else el2.get_text(' ')
                        inner = re.sub(r'<br\s*/?>', '<br>', inner)
                        if inner:
                            lignes.append('<p>' + inner + '</p>')
                    s['timbre'] = '<div class="timbre">' + ''.join(lignes) + '</div>'
                    del bl[:j + 1]
                    break
            if not s['timbre']:
                fin = None
                for j, (tag, el, _, _) in enumerate(bl[:14]):
                    if re.search(r'(?i)note à l[’\']attention|s/c de la voie|^(Madame|Monsieur)\b', txt(el)):
                        fin = j
                if fin is not None:
                    if fin + 1 < len(bl) and re.match(r'^(Madame|Monsieur)', txt(bl[fin + 1][1])):
                        fin += 1
                    lignes = []
                    for tag2, el2, _, _ in bl[:fin + 1]:
                        nettoie_inline(el2)
                        inner = el2.decode_contents().strip()
                        if inner:
                            lignes.append('<p>' + inner + '</p>' if tag2 != 'blockquote' else inner)
                    s['timbre'] = '<div class="timbre">' + ''.join(lignes) + '</div>'
                    del bl[:fin + 1]
        diff = re.search(r'\((\*+)\)', s['titre'])
        s['difficulte'] = len(diff.group(1)) if diff else None
        s['titre'] = re.sub(r'\s*\(\*+\)\s*', ' ', s['titre']).strip(' «»"“”')
        s['titre'] = re.sub(r'\s*\(\s*(\d+)\s*points?\s*\)\s*', ' ', s['titre']).strip()
        h, plan, refs, reperes = self._html(bl)
        s['html'] = h
        s['plan'] = plan
        s['refs'] = refs
        s['reperes'] = reperes
        del s['blocs']

    def _html(self, bl):
        # retrait Word englobant plusieurs paragraphes (et non citation) : on l'ouvre pour traiter chaque bloc
        plat = []
        for b_ in bl:
            if b_[0] == 'blockquote':
                t_ = txt(b_[1])
                citation_ = re.match(r'^[«“"]', t_) and re.search(r'[»”"]\s*[.)]?\s*$', t_) and len(t_) < 900
                if not citation_ and len(b_[1].find_all(['p', 'h1', 'h2', 'h3', 'h4', 'ol', 'ul', 'table', 'blockquote'], recursive=False)) > 1:
                    sous = BeautifulSoup('<div>' + b_[1].decode_contents() + '</div>', 'html.parser')
                    plat.extend(blocs(sous.div))
                    continue
            plat.append(b_)
        bl = plat
        out = []
        plan = []
        refs = []
        reperes = []
        mode = None           # 'refs' | 'reperes'
        cpt = [0, 0, 0]
        # niveaux des titres numérotés automatiquement : ordre d'apparition de leurs mises en forme
        sigs = []
        for tag, el, typ, num in bl:
            if tag == 'titre-liste' and typ not in ('I', 'A', 'a'):
                f_ = formes(el)
                sg = (f_['gras'], f_['ital'], f_['pc'], f_['soul'])
                if sg not in sigs:
                    sigs.append(sg)
        for tag, el, typ, num in bl:
            t = txt(el)
            if len(t) > 60 and cle_para(el.get_text(' ')) in self.exclure:
                continue
            if not out and tag == 'p' and len(t) < 260 and re.search(r'\(\s*[^()]{2,40},\s*\d{1,2}(er)?\s+\w+\s+(19|20)\d\d\s*\)\s*$', t):
                continue    # titre d'un article de presse servant de support
            if re.match(r'^~?\s*Thomas (Paul )?H(ossen|OSSEN)\s*$', t):
                continue
            if not re.sub(r'[\s\u200b\u00a0\ufeff]', '', t) and tag not in ('table', 'figure', 'img'):
                if el.find('img'):
                    pass
                else:
                    continue
            if ADMIN.search(t) and len(t) < 300 and tag in ('p', 'h3', 'h4'):
                t2 = re.sub(r'\s*(par|de) la Prépa ISP', '', t)
                if t2 == t:
                    continue
            # encadrés (tableaux d'une cellule)
            if tag == 'table':
                cells = el.find_all(['td', 'th'])
                if len(cells) <= 2 and len(el.find_all('tr')) <= 2:
                    inner = cells[0] if cells else el
                    ti = txt(inner)
                    if re.match(r'^(Références|Bibliographie)', ti, re.I):
                        for x in inner.find_all(['li', 'p']):
                            tx = txt(x)
                            if tx and not est_refs_titre(tx) and not x.find('li'):
                                refs.append(str(typo_html(nettoie_inline(x), False).decode_contents()).strip())
                        continue
                    cls = 'remarque'
                    nettoie_inline(inner)
                    contenu = ''.join(str(typo_html(x)) for x in inner.find_all(['p', 'ul', 'ol'], recursive=False)) or '<p>' + str(typo_html(inner).decode_contents()) + '</p>'
                    contenu = re.sub(r'(par|de) la Prépa ISP', '', contenu)
                    out.append(f'<div class="encadre-{cls}">{contenu}</div>')
                    continue
                nettoie_inline(el)
                tableau_propre(el)
                out.append('<div class="tableau">' + str(typo_html(el)) + '</div>')
                continue
            if est_refs_titre(t):
                mode = 'refs'
                continue
            if re.match(r'^Repères de correction', t, re.I):
                mode = 'reperes'
                continue
            if mode == 'refs':
                if tag in ('ul', 'ol'):
                    for li in el.find_all('li'):
                        refs.append(str(typo_html(nettoie_inline(li), False).decode_contents()).strip())
                    continue
                if tag == 'p' and not formes(el)['gras']:
                    refs.append(str(typo_html(nettoie_inline(el), False).decode_contents()).strip())
                    continue
                mode = None
            if mode == 'reperes':
                if tag in ('p', 'ul', 'ol'):
                    reperes.append(str(typo_html(nettoie_inline(el))))
                    continue
                mode = None
            # titres
            niv = None
            label = ''
            texte_titre = t
            fm = formes(el) if tag in ('p', 'titre-liste') else {}
            lv = self.niveaux.get(cle_para(t)[:60]) if tag in ('titre-liste', 'p', 'h1', 'h2', 'h3', 'h4', 'h5') else None
            if lv is not None and lv >= 3 and tag == 'titre-liste':
                # quatrième niveau de numérotation Word : élément de liste (éléments de langage, etc.)
                nettoie_inline(el)
                typo_html(el)
                item = '<li>' + el.decode_contents().strip() + '</li>'
                if out and out[-1].startswith('<ul class="liste-n4">'):
                    out[-1] = out[-1][:-5] + item + '</ul>'
                else:
                    out.append('<ul class="liste-n4">' + item + '</ul>')
                continue
            if lv is not None and lv <= 2 and (tag in ('titre-liste', 'h1', 'h2', 'h3', 'h4', 'h5') or
                                               (tag == 'p' and len(t) < 260 and (fm.get('gras') or fm.get('soul') or fm.get('pc') or fm.get('ital')))):
                niv = lv + 1
            elif tag == 'titre-liste':
                if typ == 'I':
                    niv, label = 1, roman(num) + '. '
                elif typ == 'A':
                    niv, label = 2, chr(64 + num) + '. '
                elif typ == 'a':
                    niv, label = 3, chr(96 + num) + ') '
                else:
                    sg = (fm['gras'], fm['ital'], fm['pc'], fm['soul'])
                    niv = min(3, sigs.index(sg) + 1) if sg in sigs else 2
            elif tag in ('h1', 'h2', 'h3', 'h4', 'h5'):
                if NUM3.match(t):
                    niv = 3
                elif NUM2.match(t):
                    niv = 2
                else:
                    niv = {'h1': 1, 'h2': 2, 'h3': 2, 'h4': 3, 'h5': 3}[tag]
                    if ROM.match(t):
                        niv = 1
                    elif LET.match(t) and len(t) < 250:
                        niv = 2
            elif tag == 'p' and len(t) < 260 and (fm.get('gras') or fm.get('soul') or (fm.get('ital') and fm.get('pc'))):
                if ROM.match(t):
                    niv = 1
                elif re.match(r'^(I{1,3}|IV|V)\s*\.?\s*[A-H]\s*[./)]', t) or (LET.match(t) and not NUM.match(t)):
                    niv = 2
                elif NUM.match(t) and (fm.get('gras') or fm.get('soul')) and not re.match(r'^\d+\s*[.)]\s*(Proposition)', t):
                    niv = 3
                elif fm.get('soul') and fm.get('gras') and len(t) < 160 and not t.endswith('.'):
                    niv = 2
            elif tag == 'p' and len(t) < 260 and re.match(r'^(I{1,3}|IV)\s*[.)/–-]\s+[A-ZÉÈÀÂÎÔ«]', t):
                # titre de partie saisi comme un paragraphe ordinaire (« I. Le système financier… »)
                niv = 1
            if niv:
                # numérotation uniforme I., II. / A., B. / 1., 2., quelle que soit la saisie d'origine
                cpt[niv - 1] += 1
                for k in range(niv, 3):
                    cpt[k] = 0
                for k in range(niv - 1):
                    cpt[k] = cpt[k] or 1
                label = (roman(cpt[0]) if niv == 1 else chr(64 + cpt[1]) if niv == 2 else str(cpt[2])) + '. '
                texte_titre = typo(casse_titre(sans_numero(t)))
                lab = label
                h = {1: 'h3', 2: 'h4', 3: 'h5'}[niv]
                out.append(f'<{h} class="c-titre">{esc(lab + texte_titre)}</{h}>')
                if niv <= 2:
                    plan.append((niv, lab + texte_titre))
                continue
            # paragraphes
            if tag == 'p':
                nettoie_inline(el)
                typo_html(el)
                m = re.match(r'^(Proposition\s*\d+\s*\.?)', t)
                if m:
                    out.append('<p class="proposition">' + el.decode_contents() + '</p>')
                    continue
                if re.match(r'^(Note|Remarques?)\s*\.', t) and len(out) == 0:
                    out.append('<div class="encadre-remarque"><p>' + el.decode_contents() + '</p></div>')
                    continue
                if fm.get('ital') and not fm.get('gras') and len(t) < 600 and out and out[-1].startswith('<h'):
                    out.append('<p class="chapeau">' + el.decode_contents() + '</p>')
                    continue
                out.append('<p>' + el.decode_contents() + '</p>')
            elif tag == 'blockquote':
                nettoie_inline(el)
                typo_html(el)
                for tb in el.find_all('table'):
                    tableau_propre(tb)
                    tb.wrap(BeautifulSoup('<div class="tableau"></div>', 'html.parser').div)
                inner = el.decode_contents().strip()
                citation = re.match(r'^[«“"]', t) and re.search(r'[»”"]\s*[.)]?\s*$', t) and len(t) < 900
                if out and out[-1].startswith('<h') and fm.get('ital', formes(el)['ital']):
                    out.append(re.sub(r'^<p>', '<p class="chapeau">', inner))
                elif citation:
                    out.append('<blockquote>' + inner + '</blockquote>')
                else:
                    out.append(inner)       # simple retrait de paragraphe dans le document Word
            elif tag in ('ul', 'ol'):
                nettoie_inline(el)
                typo_html(el)
                el.attrs = {k: v for k, v in el.attrs.items() if k in ('start', 'type')}
                for x in el.find_all(True):
                    x.attrs = {k: v for k, v in x.attrs.items() if k == 'href'}
                out.append(str(el))
            elif tag in ('figure', 'img') or (tag == 'p' and el.find('img')):
                out.append(self._image(el))
            elif tag in ('h6',):
                out.append('<p><strong>' + esc(typo(t)) + '</strong></p>')
            elif tag == 'hr':
                continue
            else:
                nettoie_inline(el)
                out.append(str(typo_html(el)))
        # images dans les paragraphes
        h = '\n'.join(out)
        h = re.sub(r'<img [^>]*src="([^"]+)"[^>]*>', lambda m: self._img_src(m.group(1)), h)
        # paragraphe coupé par un saut de page dans la source : la suite (minuscule, chiffre suivi d'unité…) rejoint le paragraphe précédent
        soup_ = BeautifulSoup(h, 'html.parser')
        prec = None
        for el_ in list(soup_.children):
            if not isinstance(el_, Tag):
                continue
            if el_.name == 'p' and not el_.get('class') and prec is not None:
                t_ = el_.get_text().lstrip()
                tp_ = prec.get_text().rstrip()
                if t_ and tp_ and not re.search(r'[.!?:»)…]$', tp_) and (re.match(r'^[a-zàâçéèêëîïôûù(,;%]', t_) or re.match(r'^[+−-]?\d[\d\s,]*\s?%', t_)):
                    prec.append(' ')
                    for c_ in list(el_.contents):
                        prec.append(c_)
                    el_.decompose()
                    continue
            prec = el_ if el_.name == 'p' and not el_.get('class') else None
        h = str(soup_)
        h = notes_de_tableau(h)
        return h, plan, refs, reperes

    def _img_src(self, src):
        if not os.path.exists(src):
            return ''
        empreinte = hashlib.md5(open(src, 'rb').read()).hexdigest()[:12]
        if empreinte in FORMULES:
            return f'<span class="math-tex" data-d="1">{esc(FORMULES[empreinte])}</span>'
        os.makedirs(MEDIA, exist_ok=True)
        ext = os.path.splitext(src)[1].lower()
        nom = hashlib.md5(open(src, 'rb').read()).hexdigest()[:12] + ext
        dst = os.path.join(MEDIA, nom)
        if ext not in ('.emf', '.wmf'):
            # images converties en WebP, 1200 px de large au plus
            nom = nom.rsplit('.', 1)[0] + '.webp'
            dst = os.path.join(MEDIA, nom)
            if not os.path.exists(dst):
                from PIL import Image
                im = Image.open(src)
                if im.mode in ('P', 'LA', 'RGBA', 'I;16', 'I', 'CMYK', '1', 'L'):
                    im = im.convert('RGBA') if im.mode in ('P', 'LA', 'RGBA') else im.convert('RGB')
                if im.width > 1200:
                    im = im.resize((1200, round(im.height * 1200 / im.width)))
                im.save(dst, 'WEBP', quality=82)
            USAGES.add(nom)
            return f'<img class="c-image" src="@RACINE@assets/annales/{nom}" alt="" loading="lazy">'
        if ext in ('.emf', '.wmf'):
            nom = nom[:-4] + '.png'
            dst = os.path.join(MEDIA, nom)
            if not os.path.exists(dst):
                tmp = tempfile.mkdtemp()
                shutil.copy(src, os.path.join(tmp, 'x' + ext))
                subprocess.run(['soffice', '--headless', '--convert-to', 'png', '--outdir', tmp, os.path.join(tmp, 'x' + ext)],
                               capture_output=True, timeout=180)
                from PIL import Image, ImageChops
                im = Image.open(os.path.join(tmp, 'x.png')).convert('RGB')
                fond = Image.new('RGB', im.size, (255, 255, 255))
                bbox = ImageChops.difference(im, fond).getbbox()
                if bbox:
                    im = im.crop((max(0, bbox[0] - 12), max(0, bbox[1] - 12), min(im.width, bbox[2] + 12), min(im.height, bbox[3] + 12)))
                im.save(dst)
        elif not os.path.exists(dst):
            shutil.copy(src, dst)
        USAGES.add(nom)
        return f'<img class="c-image" src="@RACINE@assets/annales/{nom}" alt="">'

    def _image(self, el):
        return str(el)


NUM_RE = re.compile(r'^[−\-–+]?\s?\(?[\d\s\u00a0\u202f]+(?:[,.]\d+)?\)?\s?(?:%|€|M€|Md€|pts?)?\*?$')


def tableau_propre(el):
    """Tableau Word nettoyé : pas de citations ni de paragraphes dans les cellules, nombres alignés à droite."""
    for cg in el.find_all('colgroup'):
        cg.decompose()
    for cell in el.find_all(['td', 'th']):
        for bq in cell.find_all('blockquote'):
            bq.unwrap()
        ps = cell.find_all('p', recursive=False)
        for k, p_ in enumerate(ps):
            if k:
                p_.insert_before(BeautifulSoup('<br>', 'html.parser'))
            p_.unwrap()
        t = re.sub(r'\s+', ' ', cell.get_text(' ')).strip()
        if t and NUM_RE.match(t):
            cell['class'] = 'num'
            for sx in cell.find_all(string=True):
                if re.match(r'^\s*-\s?\d', sx):
                    sx.replace_with(re.sub(r'^(\s*)-\s?', r'\1−', str(sx)))
        a = {k: v for k, v in cell.attrs.items() if k in ('colspan', 'rowspan', 'class')}
        cell.attrs = a
    for x in el.find_all(True):
        if x.name not in ('td', 'th'):
            x.attrs = {k: v for k, v in x.attrs.items() if k in ('href', 'class', 'data-d', 'src', 'alt')}
    el.attrs = {}
    return el


def cle_para(t):
    t = unicodedata.normalize('NFKD', t.lower())
    return re.sub(r'[^a-z0-9]', '', t)[:90]


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


# ----------------------------------------------------------------------------- énoncés
DUREE_MOTS = {'une': 1, 'deux': 2, 'trois': 3, 'quatre': 4, 'cinq': 5, 'six': 6}


def duree_coef(lignes):
    d = c = None
    for t in lignes:
        m = re.search(r'(?i)dur[ée]e\s*(?:de l[’\']épreuve)?\s*:?\s*(\d+|une|deux|trois|quatre|cinq|six)\s*heures?', t)
        if m and d is None:
            v = m.group(1).lower()
            d = int(v) if v.isdigit() else DUREE_MOTS[v]
        m = re.search(r'(?i)(\d)\s*heures?\s*[–—-]\s*coef', t)
        if m and d is None:
            d = int(m.group(1))
        m = re.search(r'(?i)coef(?:ficient|\.)?\s*:?\s*(\d+)', t)
        if m and c is None:
            c = int(m.group(1))
    return d, c


PARAS_SUPPORT = set()


def enonce_multi(rel, cb):
    """Bloc « CBk Énoncé » d'un fichier qui regroupe plusieurs concours blancs."""
    soup, mdir = html_de(rel)
    b = blocs(soup)
    debut = fin = None
    for i, (tag, el, _, _) in enumerate(b):
        t = txt(el)
        m = re.match(r'^CB\s*(\d+)\s*[EÉ]nonc', t)
        if m:
            if int(m.group(1)) == cb:
                debut = i + 1
            elif debut is not None and fin is None:
                fin = i - 1
                # la ligne d'intitulé du concours précède « CBk Énoncé »
    if debut is None:
        return None
    fin = fin if fin is not None else len(b)
    seq = b[debut:fin]
    # retirer la ligne d'intitulé du concours suivant en fin de bloc
    while seq and re.search(r'(?i)(DGCCRF|IFP|CFP|Officier|Administrateur|ECONOMIE|GESTION)\s*[–—-]?', txt(seq[-1][1])) and len(txt(seq[-1][1])) < 120 and formes(seq[-1][1])['gras']:
        seq = seq[:-1]
    entete = []
    sujets = []
    courant = None
    for tag, el, typ, num in seq:
        t = txt(el)
        if not t and not el.find('img'):
            continue
        m = m_sujet(t, courant['n'] if courant else 0) if len(t) < 600 else None
        if m and (formes(el)['gras'] or el.find('strong')):
            reste = m[2].strip()
            courant = dict(n=m[0], points=m[1], titre='', html=[], textes=[])
            pts = re.search(r'\((\d+)\s*points?\)', reste)
            if pts:
                courant['points'] = pts.group(1)
                reste = (reste[:pts.start()] + reste[pts.end():]).strip(' .:—–-')
            if reste:
                courant['titre'] = reste.strip(' «»')
            sujets.append(courant)
            continue
        if courant is None:
            entete.append(t)
            continue
        if re.match(r'^Difficult', t):
            continue
        if not courant['titre'] and len(t) < 400:
            courant['titre'] = re.sub(r'^«\s*|\s*»$', '', t).strip()
            continue
        nettoie_inline(el)
        typo_html(el)
        for im in el.find_all('img'):
            alt = im.get('alt', '')
            if not alt or re.search(r'(?i)description générée|une image contenant', alt):
                alt = ''
            note = BeautifulSoup(f'<span class="ann-doc-absent">Document non reproduit{" : " + esc(alt) if alt else ""}.</span>', 'html.parser')
            im.replace_with(note)
        if tag == 'table':
            tableau_propre(el)
            courant['html'].append('<div class="tableau">' + str(el) + '</div>')
        elif tag == 'titre-liste':
            courant['html'].append('<p>' + el.decode_contents() + '</p>')
        else:
            courant['html'].append(str(el))
    # texte support (article de presse, extrait) : consigne et référence gardées, texte non reproduit
    SUP = re.compile(r'(?i)(article|extrait|texte|documents?|audition|tribune|interview|entretien)s?\b[^.]{0,80}\b(ci-après|ci-dessous|suivant|joint|fourni|du Monde|des Échos|du Figaro|de Challenges|du Sénat)|en vous appuyant sur|à partir (de l[’\']extrait|du texte|des textes|de l[’\']article|des documents|du document)|à l[’\']aide du document')
    for s in sujets:
        tout = s['titre'] + ' ' + ' '.join(BeautifulSoup(h, 'html.parser').get_text(' ') for h in s['html'][:2])
        mots = sum(len(BeautifulSoup(h, 'html.parser').get_text().split()) for h in s['html'])
        if s['html'] and SUP.search(tout) and mots > 120:
            from annales_resumes import resume
            consigne = []
            docs = []
            courant = None
            for h in s['html']:
                tx = re.sub(r'\s+', ' ', BeautifulSoup(h, 'html.parser').get_text(' ')).strip()
                if not consigne and not docs and re.search(r'(?i)\bvous\b', tx) and len(tx) < 700 and not tx.startswith('Pour votre connaissance'):
                    consigne.append(h)
                    continue
                if re.fullmatch(r'[*\s]+', tx):
                    continue
                nouveau = re.match(r'^Document\s*\d+\s*:', tx) or (len(tx) < 260 and re.search(r'\((?:[^()]*?)(19|20)\d\d\)\s*$', tx))
                if nouveau:
                    courant = dict(ref=re.sub(r'\s+,', ',', re.sub(r'\(\s+', '(', tx)), html=[])
                    docs.append(courant)
                    continue
                if tx.startswith('Pour votre connaissance'):
                    if courant is None:
                        courant = dict(ref='', html=[])
                        docs.append(courant)
                    courant['lien'] = (re.search(r'https?://\S+', tx) or [''])[0]
                    continue
                if courant is None:
                    courant = dict(ref='', html=[])
                    docs.append(courant)
                courant['html'].append(h)
            for d in docs:
                for h in d['html'] + ([f"<p>{esc(d['ref'])}</p>"] if d['ref'] else []):
                    for x in BeautifulSoup(h, 'html.parser').find_all(['p', 'li', 'blockquote', 'td']) or [BeautifulSoup(h, 'html.parser')]:
                        tx = x.get_text(' ')
                        if len(tx.strip()) > 60:
                            PARAS_SUPPORT.add(cle_para(tx))
            cons_t = ' '.join(BeautifulSoup(h, 'html.parser').get_text(' ') for h in consigne) + ' ' + s['titre']
            for d in docs:
                hors_titre = re.sub(r'«[^»]*»', '', d['ref'])
                if d['ref']:
                    ouvert = editeur_ouvert(hors_titre) or bool(re.search(r'Autorité de la concurrence|Sénat|Assemblée nationale|DGCCRF\s*,', hors_titre))
                else:
                    ouvert = bool(re.search(r'(?i)Sénat|Assemblée nationale|Autorité de la concurrence|ministère', cons_t)) or \
                        not re.search(r'(?i)article|podcast|radio|monde|figaro|échos|challenges|tribune|interview', cons_t)
                d['ouvert'] = ouvert
                d['ref'] = typo(re.sub(r'^Document\s*\d+\s*:\s*', '', d['ref']), False)
                d['resume'] = '' if ouvert else (resume(d['ref'], cons_t) or 'Texte non reproduit sur le site.')
                d['html'] = '\n'.join(d['html']) if ouvert else ''
            s['support'] = dict(mots=mots, docs=docs)
            s['html'] = consigne
        s['textes'] = [BeautifulSoup(h, 'html.parser').get_text(' ') for h in s.get('html', [])]
        s['html'] = '\n'.join(s['html'])
        s['titre'] = typo(s['titre'])
    # paragraphes des textes supports (pour les retirer des corrigés qui les recopient)
    paras = set(PARAS_SUPPORT)
    d, c = duree_coef(entete)
    consigne = [typo(t) for t in entete if not re.search(r'(?i)dur[ée]e|coef|^\(|calculatrice|autorisés|interdits|téléphones|l’utilisation de tout', t)]
    return dict(entete=entete, consigne=consigne, sujets=sujets, duree=d, coef=c, paras=paras)


def blocs_ouverts(soup):
    """Comme blocs(), mais un retrait Word englobant plusieurs paragraphes (et non une citation) est ouvert."""
    res = []
    for b_ in blocs(soup):
        if b_[0] == 'blockquote':
            t_ = txt(b_[1])
            citation_ = re.match(r'^[«“"]', t_) and re.search(r'[»”"]\s*[.)]?\s*$', t_) and len(t_) < 900
            if not citation_ and len(b_[1].find_all(['p', 'h1', 'h2', 'h3', 'h4', 'ol', 'ul', 'table', 'blockquote'], recursive=False)) > 1:
                res.extend(blocs_ouverts(BeautifulSoup('<div>' + b_[1].decode_contents() + '</div>', 'html.parser').div))
                continue
        res.append(b_)
    return res


def enonce_dossier(rel):
    """Énoncé d'une épreuve sur dossier : description, sujet, consigne, références des documents."""
    soup, mdir = html_de(rel)
    b = blocs_ouverts(soup)
    lignes = []
    docs = []
    vus = set()
    sujet = []
    etat = 'entete'
    for tag, el, typ, num in b:
        t = txt(el)
        if not t:
            continue
        if ADMIN.search(t) and len(t) < 200:
            continue
        if re.match(r'(?i)^documents? joints?$|^liste des documents', t):
            etat = 'docs'
            continue
        if re.match(r'(?i)^sujet\s*:?$', t):
            etat = 'sujet'
            continue
        md = re.match(r'^(?:#\s*)?Document\s*(?:n\s*°\s*)?(\d+)\s*[.:—–-]\s*(.*)$', t)
        if etat == 'docs' and tag == 'ol':
            for k, li in enumerate(el.find_all('li', recursive=False), start=int(el.get('start', 1))):
                docs.append((k, txt(li)))
            continue
        if md:
            k = int(md.group(1))
            if k in vus:
                etat = 'corps'
                continue
            vus.add(k)
            ref = md.group(2)
            ref = re.sub(r'\s*\.{3,}\s*p\.\s*\d+\s*$', '', ref)
            ref = re.sub(r'\s+\d{1,3}$', '', ref).strip()
            docs.append((k, ref))
            etat = 'docs'
            continue
        if etat in ('docs', 'corps') and docs:
            etat = 'corps'
            continue
        if etat == 'sujet':
            sujet.append(t)
        else:
            lignes.append(t)
    d, c = duree_coef(lignes + sujet)
    titre = None
    for t in lignes:
        if t.isupper() and len(t) > 15 and not re.search(r'CORRIG|DUR[EÉ]E|EPREUVE|ÉPREUVE|CONCOURS|DIRECTEUR|INSPECTEUR|ADMINISTRATEUR', t):
            titre = t
    description = [t for t in lignes if re.match(r'^L[’\']épreuve', t)]
    nature = [t for t in lignes if re.search(r'(?i)note (de synthèse|opérationnelle)|composition', t) and len(t) < 160]
    return dict(lignes=lignes, sujet=[typo(x) for x in sujet], docs=[(k, typo(r, False)) for k, r in docs], duree=d, coef=c,
                titre=titre, description=[typo(x) for x in description], nature=[typo(x) for x in nature])


# ----------------------------------------------------------------------------- documents des dossiers
DOC_RE = re.compile(r'^(?:#\s*)?(?:Document|DOCUMENT)\s*(?:n\s*°\s*|N\s*°\s*)?(\d+)\s*[.:—–-]\s*(.*)$')
# éditeurs dont les textes sont librement réutilisables (administrations, institutions publiques, auteur du site)
EDITEURS_OUVERTS = re.compile(
    r'(?i)^\W*(INSEE|Eurostat|DARES|DREES|France Stratégie|Cour des comptes|La Cour des comptes|Sénat|Assemblée nationale|L[ée]gi[Ff]rance|'
    r'vie-publique|Minist[èe]re|Direction générale|DG Trésor|Trésor|Banque de France|La Banque de France|Banque centrale européenne|BCE|'
    r'Commission européenne|Parlement européen|Conseil de l[’\']Union|Conseil européen|Projet de loi de finances|Rapport économique, social et financier|'
    r'Haut Conseil|Haut-Commissariat|Conseil d[’\']analyse économique|CAE|CGEDD|ADEME|ACPR|AMF|Autorité des marchés financiers|'
    r'Autorité de la concurrence|Conseil d[’\']orientation des retraites|COR|CESE|IGF|Rapport IGAS|IGAS|Agence France Trésor|Banque mondiale|'
    r'World Bank|Comité de Bâle|Financial Stability Board|FSB|Rapport de Larosière|Hossen|République Française|Code de|Journal officiel|'
    r'France Travail|Pôle emploi|Agriculteur Gouv|De Warren|Bénassy-Quéré|Cœuré|Coeuré|ANIL|Céreq|PIPAME|Cedefop|IGPDE|Dossier de presse|'
    r'Interview de M\.|Conseil d[’\']État|Premier ministre|Source\s*:\s*(INSEE|Conseil d[’\']orientation|COR|DREES|DARES|Cour des comptes))')


DOMAINES_OUVERTS = re.compile(r'https?://\s*(?:[\w-]+\.)*(gouv\.fr|insee\.fr|banque-france\.fr|ccomptes\.fr|senat\.fr|assemblee-nationale\.fr|'
                              r'europa\.eu|vie-publique\.fr|cor-retraites\.fr|bis\.org|worldbank\.org|amf-france\.org|francetravail\.org|'
                              r'cae-eco\.fr|strategie\.gouv\.fr|legifrance\.gouv\.fr)\b', re.I)


# Publications sous licence libre (CC BY) bien qu'éditées par un organisme dont le catalogue n'est pas libre par défaut
LICENCE_LIBRE = re.compile(r'da2bbd99-fr')


def editeur_ouvert(ref, debut=''):
    if LICENCE_LIBRE.search(ref) or LICENCE_LIBRE.search(debut[:1200]):
        return True
    return bool(EDITEURS_OUVERTS.search(ref) or DOMAINES_OUVERTS.search(ref) or DOMAINES_OUVERTS.search(debut[:400])
                or re.search(r'France Stratégie|Économie et statistique', ref))


NOTE_TAB = re.compile(r'(?i)^\s*(champ|sources?|lecture|clé de lecture|guide de lecture|notes?|unité|données|avertissement|note de lecture|périmètre)\b\s*[:.]')


def notes_de_tableau(h):
    """Notes, champ, source et lecture qui suivent un tableau : regroupés sous le tableau, en petit."""
    soup = BeautifulSoup(h, 'html.parser')
    blocs_ = [c for c in soup.contents if isinstance(c, Tag)]
    i = 0
    modif = False
    while i < len(blocs_):
        b_ = blocs_[i]
        est_tab = b_.name == 'table' or (b_.name == 'div' and 'tableau' in (b_.get('class') or [])) or (b_.name in ('div', 'figure') and b_.find('table') is not None)
        if not est_tab:
            i += 1
            continue
        pris = []
        j = i + 1
        while j < len(blocs_):
            c_ = blocs_[j]
            t_ = c_.get_text(' ').strip()
            if c_.name in ('ol', 'ul') and all(len(li.get_text()) < 450 for li in c_.find_all('li', recursive=False)) and (pris or len(c_.find_all('li', recursive=False)) >= 1) \
                    and (pris or re.search(r'\d', t_) or len(t_) < 900):
                pris.append(c_)
            elif c_.name == 'p' and t_ and (NOTE_TAB.match(t_) or (pris and pris[-1].name in ('ol', 'ul') and re.match(r'^[<>≤≥(a-zà-ÿ]', t_) and len(t_) < 300)):
                pris.append(c_)
            elif c_.name == 'p' and t_ and len(t_) < 450 and re.match(r'^\d{1,2}\s*[.)]\s+\S', t_) and (pris or j == i + 1):
                pris.append(c_)
            elif c_.name == 'p' and t_ and pris and pris[-1].name == 'p' and re.match(r'^\d{1,2}\s*[.)]\s', pris[-1].get_text().strip()) \
                    and re.match(r'^[<>≤≥(a-zà-ÿ]', t_) and len(t_) < 300:
                pris.append(c_)
            else:
                break
            j += 1
        if pris and not (len(pris) == 1 and pris[0].name in ('ol', 'ul') and not re.search(r'\d|%', pris[0].get_text())):
            boite = soup.new_tag('div')
            boite['class'] = ['tab-notes']
            b_.insert_after(boite)
            for c_ in pris:
                t_ = c_.get_text().strip()
                m_num = re.match(r'^(\d{1,2})\s*[.)]\s+', t_) if c_.name == 'p' else None
                if m_num:
                    # note numérotée saisie comme paragraphe : élément d'une vraie liste numérotée
                    if not (boite.contents and boite.contents[-1].name == 'ol' and boite.contents[-1].get('data-p')):
                        ol_ = soup.new_tag('ol')
                        ol_['data-p'] = '1'
                        if m_num.group(1) != '1':
                            ol_['start'] = m_num.group(1)
                        boite.append(ol_)
                    li_ = soup.new_tag('li')
                    contenu = c_.decode_contents()
                    contenu = re.sub(r'^\s*(?:<(strong|b|em|span)[^>]*>)?\s*' + m_num.group(1) + r'\s*[.)]\s*(?:</(?:strong|b|em|span)>)?\s*', '', contenu, count=1)
                    li_.append(BeautifulSoup(contenu, 'html.parser'))
                    boite.contents[-1].append(li_)
                    c_.decompose()
                    continue
                # suite d'une note coupée (« …, » puis « >D9 : … ») : rattachée au dernier élément de la liste précédente
                if c_.name == 'p' and boite.contents and boite.contents[-1].name in ('ol', 'ul') and re.match(r'^[<>≤≥(a-zà-ÿ]', c_.get_text().strip()):
                    dernier = boite.contents[-1].find_all('li', recursive=False)[-1]
                    dernier.append(' ')
                    for x in list(c_.contents):
                        dernier.append(x)
                    c_.decompose()
                else:
                    boite.append(c_.extract())
            modif = True
            i = j
        else:
            i += 1
    if modif:
        for ol_ in soup.select('ol[data-p]'):
            del ol_['data-p']
    return str(soup) if modif else h


def notes_en_fin(h):
    """Document converti depuis un PDF : notes de bas de page renvoyées en fin de document, phrases coupées par la note recollées."""
    soup = BeautifulSoup(h, 'html.parser')
    blocs_ = [c for c in soup.contents if isinstance(c, Tag)]
    notes = []
    for b_ in blocs_:
        if b_.name == 'p' and b_.contents and isinstance(b_.contents[0], Tag) and b_.contents[0].name == 'sup' \
                and re.fullmatch(r'\d{1,3}', b_.contents[0].get_text().strip()) and len(b_.get_text()) < 3000:
            notes.append(b_.extract())
    if not notes:
        return h
    blocs_ = [c for c in soup.contents if isinstance(c, Tag)]
    k = 1
    while k < len(blocs_):
        a_, b_ = blocs_[k - 1], blocs_[k]
        ta, tb = a_.get_text().rstrip(), b_.get_text().lstrip()
        if a_.name == 'p' and b_.name == 'p' and not a_.get('class') and not b_.get('class') and ta and tb \
                and not re.search(r'[.!?:»)…]$', ta) and re.match(r'^[a-zàâçéèêëîïôûù(«]', tb):
            a_.append(' ')
            for c_ in list(b_.contents):
                a_.append(c_)
            b_.decompose()
            del blocs_[k]
            continue
        k += 1
    lignes = []
    for n_ in notes:
        num = n_.contents[0].get_text().strip()
        n_.contents[0].extract()
        contenu_ = n_.decode_contents().strip()
        # adresses écrites en clair : rendues cliquables (hors liens existants)
        contenu_ = re.sub(r'(?<!href=")(?<!">)(https?://[^\s<]+[^\s<.,;)])', r'<a href="\1">\1</a>', contenu_)
        lignes.append(f'<p class="doc-note"><span class="dn-n">{num}</span><span class="dn-t">{contenu_}</span></p>')
    soup.append(BeautifulSoup('<div class="doc-notes">' + ''.join(lignes) + '</div>', 'html.parser'))
    return str(soup)


def documents(rel):
    """Documents d'un dossier : [{k, ref, ouvert, html, texte}] (corps du document, références des images)."""
    soup, mdir = html_de(rel)
    b = []
    # les en-têtes « Document n° k » sont parfois logés, avec le corps du document, dans une citation Word : on l'ouvre
    for bl in blocs(soup):
        el = bl[1]
        if bl[0] == 'blockquote' and any(DOC_RE.match(txt(p_)) for p_ in el.find_all(['p', 'h1', 'h2', 'h3', 'h4'])):
            sous = BeautifulSoup('<div>' + el.decode_contents() + '</div>', 'html.parser')
            b.extend(blocs(sous.div))
        else:
            b.append(bl)
    occ = {}
    for i, (tag, el, _, _) in enumerate(b):
        if tag in ('ol', 'ul', 'table'):
            continue
        m = DOC_RE.match(txt(el))
        if m and len(txt(el)) < 500:
            occ.setdefault(int(m.group(1)), []).append(i)
    debuts = sorted((v[-1], k) for k, v in occ.items())
    res = []
    for j, (i, k) in enumerate(debuts):
        fin = debuts[j + 1][0] if j + 1 < len(debuts) else len(b)
        m = DOC_RE.match(txt(b[i][1]))
        ref = re.sub(r'\s*\.{3,}\s*p\.\s*\d+\s*$', '', m.group(2)).strip()
        if len(occ[k]) == 1:
            ref = re.sub(r'\s+\d{1,3}$', '', ref).strip()
        corps = b[i + 1:fin]
        # images ancrées dans la ligne d'en-tête (graphique placé dans le paragraphe du titre) : rendues au corps
        imgs_tete = b[i][1].find_all('img')
        if imgs_tete:
            figs_ = []
            for im_ in imgs_tete:
                p_ = BeautifulSoup('<p></p>', 'html.parser').p
                p_.append(im_.extract())
                figs_.append(('p', p_, None, None))
            # placées après le titre propre du graphique s'il suit l'en-tête (paragraphe court en gras)
            pos_ = 1 if corps and corps[0][0] == 'p' and len(txt(corps[0][1])) < 140 and corps[0][1].find(['strong', 'b']) is not None else 0
            corps = corps[:pos_] + figs_ + corps[pos_:]
        # titre courant de page (répétition du titre du document suivant) en fin de bloc
        if corps and len(txt(corps[-1][1])) < 160 and corps[-1][0] in ('p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6') and j + 1 < len(debuts):
            suiv = txt(b[debuts[j + 1][0]][1])
            if cle_para(txt(corps[-1][1]))[:25] and cle_para(txt(corps[-1][1]))[:25] in cle_para(suiv):
                corps = corps[:-1]
        # auteur, revue et titre original sur les lignes courtes qui suivent l'en-tête
        ajout_ref = []
        while corps and len(ajout_ref) < 3:
            t0 = txt(corps[0][1]) or ''
            f0 = formes(corps[0][1]) if corps[0][0] == 'p' else {}
            jetons_ = re.findall(r"[\w’'.-]+", t0)
            nom_seul = 0 < len(jetons_) <= 14 and len(t0) < 140 and \
                sum(1 for j_ in jetons_ if j_[:1].isupper() or j_ in ('et', 'de', 'van', 'von', 'der', 'da', 'del')) >= 0.85 * len(jetons_)
            if corps[0][0] == 'p' and 0 < len(t0) < 260 and (nom_seul or (f0.get('ital') and re.search(r'(19|20)\d\d|vol\.|n°|pp?\.', t0)) or re.match(r'(?i)^(extrait|traduction|titre original)', t0)):
                ajout_ref.append(re.sub(r'\s*\**\s*Extrait\s*\**\s*:?\s*$', '', t0).strip())
                corps = corps[1:]
            else:
                break
        if ajout_ref:
            ref = (ref.rstrip(' .') + '. ' + '. '.join(x.rstrip(' .') for x in ajout_ref if x) + '.').strip()
        # adresse du document sur la ligne qui suit l'en-tête (« … Accessible sur » puis l'adresse seule)
        def _ligne_adresse(bloc):
            t_ = txt(bloc) or ''
            a_ = bloc.find('a', href=re.compile(r'^https?://'))
            reste_ = re.sub(r'https?\s?://\S+|\[|\]|[\w.-]+\.(?:pdf|html?|php|aspx?)\S*|\s', '', t_)
            # adresse coupée en plusieurs liens successifs : rien hors des liens
            if a_ is not None:
                hors_ = ''.join(str(x) for x in bloc.find_all(string=True) if x.find_parent('a') is None)
                if not re.sub(r'[\s\[\]().,;:]', '', hors_):
                    reste_ = ''
            if (a_ is not None or re.search(r'https?\s?://', t_)) and len(re.sub(r'[^A-Za-zÀ-ÿ]', '', reste_)) < 4:
                if a_ is not None:
                    return a_['href']
                return re.search(r'https?\s?://\S+', t_).group(0).replace(' ', '').rstrip(').,;]')
            return None
        # « Accessible sur : adresse (pages 19-20) » en tête du document, seul ou suivi du début du texte
        if corps and not re.search(r'https?://', ref):
            el0_ = corps[0][1]
            t0_ = txt(el0_) or ''
            if re.match(r'(?is)^\s*(?:Accessible|Disponible)\s+(?:sur|à l’adresse)\s*:?\s*https?\s?://', t0_):
                a0_ = el0_.find('a', href=re.compile(r'^https?://'))
                m_u = re.search(r'https?\s?://\S+(?:(?<=[-/_.=?&])\s+[^\s(]+)*', t0_)
                u0_ = a0_['href'] if a0_ is not None else re.sub(r'\s+', '', m_u.group(0)).rstrip(').,;')
                pages_ = re.match(r'\s*(\((?:pages?|p\.)[^)]*\))', t0_[m_u.end():], re.I) if m_u else None
                ref = ref.rstrip(' .') + (' ' + pages_.group(1) if pages_ else '') + ' ' + u0_
                # retrait de la mention et de l'adresse en tête du bloc
                h0_ = el0_.decode_contents()
                h0_ = re.sub(r'^\s*(?:<[^>]+>\s*)*(?:Accessible|Disponible)\s+(?:sur|à l’adresse)\s*:?\s*(?:</?[^>]+>\s*)*', '', h0_, count=1)
                if a0_ is not None:
                    h0_ = h0_.replace(str(a0_), '', 1)
                h0_ = re.sub(r'^\s*(?:<[^>]+>\s*)*https?\s?://\S+(?:(?<=[-/_.=?&])\s+[^\s(<]+)*', '', h0_, count=1)
                h0_ = re.sub(r'^\s*(?:</?[^>]+>\s*)*\((?:pages?|p\.)[^)]*\)', '', h0_, count=1, flags=re.I)
                # fin d'adresse coupée restée en tête du texte : retirée si elle termine bien l'adresse extraite
                for _ in range(3):
                    m_frag = re.match(r'^\s*((?:</?[^>]+>\s*)*)([\w\-./?=&%#~]{6,})', h0_)
                    if m_frag and ('/' in m_frag.group(2) or m_frag.group(2).count('-') >= 2) and m_frag.group(2) in u0_:
                        h0_ = h0_[m_frag.end():]
                        h0_ = re.sub(r'^\s*(?:</?[^>]+>\s*)*\((?:pages?|p\.)[^)]*\)', '', h0_, count=1, flags=re.I)
                    else:
                        break
                if re.sub(r'<[^>]+>|\s', '', h0_):
                    el0_.clear()
                    el0_.append(BeautifulSoup(h0_.strip(), 'html.parser'))
                else:
                    corps = corps[1:]
        while corps and _ligne_adresse(corps[0][1]):
            u_ = _ligne_adresse(corps[0][1])
            ref = re.sub(r'\s*(Accessible|Disponible)\s+sur\s*:?\s*$', '', ref).rstrip() + ' ' + u_
            corps = corps[1:]
        if corps and re.match(r'(?i)^source\s*:', txt(corps[0][1])):
            ref = ref + ' — ' + txt(corps[0][1])
            src = txt(corps[0][1])
        else:
            src = ''
        html = []
        textes = []
        for tag, el, _, _ in corps:
            t = txt(el)
            if not re.sub(r'[\s\u200b\u00a0\ufeff]', '', t) and not el.find('img'):
                continue
            textes.append(t)
            nettoie_inline(el)
            typo_html(el)
            if tag == 'table':
                tableau_propre(el)
                html.append('<div class="tableau">' + str(el) + '</div>')
            elif tag == 'blockquote':
                for x in el.find_all(True):
                    x.attrs = {k2: v for k2, v in x.attrs.items() if k2 in ('href', 'src', 'alt', 'class', 'data-d')}
                for tb in el.find_all('table'):
                    tableau_propre(tb)
                    tb.wrap(BeautifulSoup('<div class="tableau"></div>', 'html.parser').div)
                html.append(el.decode_contents())
            elif tag == 'p' and len(t) < 240 and t.upper() == t and re.search(r'[A-ZÉÈ]{4}', t):
                html.append('<p class="doc-legende">' + el.decode_contents() + '</p>')
            elif tag in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'):
                html.append('<p class="doc-inter">' + el.decode_contents() + '</p>')
            elif tag == 'titre-liste':
                html.append('<p class="doc-inter">' + el.decode_contents() + '</p>')
            else:
                for x in [el] + el.find_all(True):
                    x.attrs = {k2: v for k2, v in x.attrs.items() if k2 in ('href', 'src', 'alt', 'class', 'data-d', 'colspan', 'rowspan', 'start')}
                html.append(str(el))
        h = notes_de_tableau(notes_en_fin('\n'.join(html)))
        h = re.sub(r'<img [^>]*src="([^"]+)"[^>]*>', lambda mm: Corrige._img_src(None, mm.group(1)), h)
        res.append(dict(k=k, ref=typo(ref, False), ouvert=editeur_ouvert(ref, ' '.join(textes)) or editeur_ouvert(src), html=h,
                        texte=' '.join(textes)))
    return res


# ----------------------------------------------------------------------------- mathématiques (LaTeX) et QCM
ROM_Q = {'i': 1, 'ii': 2, 'iii': 3, 'iv': 4, 'v': 5, 'vi': 6, 'vii': 7, 'viii': 8}


def renvois_questions(t):
    def rep(m):
        r = m.group(1) + m.group(2) + str(ROM_Q[m.group(3)])
        if m.group(4):
            r += '.' + m.group(4)
        if m.group(5):
            r += '.' + m.group(5)
        return r
    return re.sub(r'(questions?)(\s|~|\u00a0)\((i{1,3}|iv|vi{0,3}|v)\)(?:(?:\s|~|-|\u00a0)*\(([a-h])\)?(?:(?:\s|~)*(i{1,3}|iv|v)\b)?)?', rep, t)


def tex_soup(rel, enonce=False):
    p = f(rel)
    h = hashlib.md5(rel.encode()).hexdigest()[:12]
    out = os.path.join(CACHE, h + '.html')
    if not os.path.exists(out):
        src = open(p, encoding='utf-8', errors='replace').read()
        if enonce:
            # consignes administratives entre le titre et la première section
            src = re.sub(r'(\\maketitle)(.*?)(\\section)', r'\1\n\3', src, count=1, flags=re.S)
        src = renvois_questions(src)
        tmp = os.path.join(CACHE, h + '.tex')
        open(tmp, 'w', encoding='utf-8').write(src)
        subprocess.run(['pandoc', '-f', 'latex', '-t', 'html5', '--wrap=none', '--mathjax', tmp, '-o', out], capture_output=True)
    return BeautifulSoup(open(out, encoding='utf-8').read(), 'html.parser')


def rendre_tex(elements):
    out = []
    for el in elements:
        if not isinstance(el, Tag):
            continue
        t = txt(el)
        if el.name == 'div' and 'center' in (el.get('class') or []) and not t:
            continue
        if re.search(r'(?i)remarque importante|prépa isp|prepa-isp', t) and len(t) < 900:
            continue
        for u in el.find_all('u'):
            u.name = 'strong'
        if el.name == 'div' and 'bclogo' in (el.get('class') or []):
            premier = el.find('p')
            titre = txt(premier) if premier else ''
            if premier and len(titre) < 40:
                premier.decompose()
            nettoie_inline(el)
            typo_html(el)
            out.append(f'<div class="encadre-remarque"><p><strong>{esc(titre.strip() or "À retenir")}</strong></p>{el.decode_contents()}</div>')
            continue
        nettoie_inline(el)
        typo_html(el)
        for x in [el] + el.find_all(True):
            x.attrs = {k: v for k, v in x.attrs.items() if k in ('href', 'class', 'data-d', 'colspan', 'rowspan', 'start', 'type')}
            if x.get('class') and 'math-tex' not in x.get('class'):
                del x['class']
        if el.name == 'table':
            out.append('<div class="tableau">' + str(el) + '</div>')
        elif el.name in ('h3', 'h4', 'h5'):
            out.append('<p><strong>' + el.decode_contents() + '</strong></p>')
        else:
            out.append(str(el))
    return '\n'.join(out)


def sections_tex(soup, niveau):
    """[(titre, [éléments])] découpés sur les titres hN."""
    res, cur = [], None
    for el in list(soup.children):
        if isinstance(el, Tag) and el.name == niveau:
            cur = [txt(el), []]
            res.append(cur)
        elif cur is not None:
            cur[1].append(el)
    return res


def titre_tex(t):
    """Titre de section contenant du TeX → texte lisible."""
    def conv(m):
        x = m.group(1)
        for a, b in (('\\mathbb R', 'ℝ'), ('\\mathbb N', 'ℕ'), ('\\mathbb{R}', 'ℝ'), ('\\mathbb{N}', 'ℕ'), ('\\mathcal M', 'ℳ'),
                     ('\\mathcal{M}', 'ℳ'), ('\\times', '×'), ('\\infty', '∞'), ('\\ln', 'ln'), ('\\R', 'ℝ'), ('\\N', 'ℕ')):
            x = x.replace(a, b)
        x = re.sub(r'[{}\\]', '', x).replace('_', '').strip()
        return x
    t = re.sub(r'\\\((.*?)\\\)', conv, t)
    return re.sub(r'\s+', ' ', t).strip()


def maths_epreuves():
    eps = []
    for an in (2026, 2027):
        d = f'Archives {an}/CB {an} IFP/Maths/'
        try:
            soup = tex_soup(d + 'IFP maths CB1 à CB6 (énoncés).tex', enonce=True)
        except KeyError:
            continue
        cbs = sections_tex(soup, 'h1')
        for k, (titre_cb, els) in enumerate(cbs, 1):
            sous = BeautifulSoup('<div>' + ''.join(str(x) for x in els) + '</div>', 'html.parser').div
            intro = []
            for x in sous.children:
                if isinstance(x, Tag) and x.name == 'h2':
                    break
                intro.append(x)
            enonces = sections_tex(sous, 'h2')
            try:
                cs = sections_tex(tex_soup(d + f'IFP maths CB{k} (corrigé).tex'), 'h1')
            except KeyError:
                cs = []
            sujets = []
            for n, (t, e_els) in enumerate(enonces, 1):
                cor = cs[n - 1][1] if n - 1 < len(cs) else []
                diff = len(re.findall(r'⋆|★', t)) or None
                titre = typo(titre_tex(re.sub(r'\s*\(?[⋆★]+\)?\s*', ' ', t).strip()))
                sujets.append(dict(n=n, titre=titre, question='', timbre='', objet='', points=None, difficulte=diff,
                                   corrige=rendre_tex(cor), plan=[], refs=[], reperes=[], enonce=rendre_tex(e_els)))
            consigne = [typo(txt(x)) for x in intro if isinstance(x, Tag) and txt(x)]
            eps.append(dict(concours='ifp-maths', annee=an, cb=k, corrige='', enonce='', label=None, type='maths', officielle=False,
                            duree=3, coef=None, preambule='', consigne=consigne, sujets=sujets))
    # annale 2026 : énoncé et corrigé dans le même fichier
    try:
        s_ = sections_tex(tex_soup('Archives 2026/CB 2026 IFP/Maths/IFP maths annale 2026.tex'), 'h1')
        sujets = []
        for n, (t, els) in enumerate(s_, 1):
            sujets.append(dict(n=n, titre=typo(titre_tex(t)), question='', timbre='', objet='', points=None, difficulte=None,
                               corrige=rendre_tex(els), plan=[], refs=[], reperes=[], enonce=''))
        if sujets:
            eps.append(dict(concours='ifp-maths', annee=2026, cb=None, corrige='', enonce='', label='Session 2026', type='maths',
                            officielle=True, duree=3, coef=None, preambule='', consigne=[], sujets=sujets))
    except KeyError:
        pass
    return eps


def qcm_epreuves():
    eps = []
    try:
        soup, _ = html_de('Archives 2026/CB 2026 IFP/QCM.docx')
    except KeyError:
        return eps
    b = blocs(soup)
    cur = None
    theme = ''
    q = None
    for tag, el, _, _ in b:
        t = txt(el)
        if tag == 'h1' and re.match(r'QCM\s*\d+', t):
            cur = dict(n=int(re.search(r'\d+', t).group()), questions=[], reponses={})
            eps.append(cur)
            continue
        if cur is None:
            continue
        if tag == 'table':
            for tr in el.find_all('tr'):
                cells = [txt(c) for c in tr.find_all(['td', 'th'])]
                if len(cells) >= 2 and re.match(r'Q\d+$', cells[0]) and cells[1].strip().isdigit():
                    cur['reponses'][int(cells[0][1:])] = int(cells[1])
            continue
        m = re.match(r'^Q(\d+)\s*[:.]?\s*(.*)$', t)
        if tag == 'p' and m and re.fullmatch(r'[0-9A-D]', m.group(2).strip()):
            cur.setdefault('suite', []).append(m.group(2).strip())     # tableau des réponses saisi ligne à ligne
            continue
        if tag == 'p' and m:
            q = dict(n=int(m.group(1)), theme=theme, texte=typo(m.group(2)), options=[])
            cur['questions'].append(q)
            continue
        if tag in ('ol', 'ul') and q is not None and not q['options']:
            q['options'] = [typo(re.sub(r'^\d+\.\s*', '', txt(li))) for li in el.find_all('li', recursive=False)]
            continue
        if (tag == 'p' and re.match(r'^\d+\.\s', t) and len(t) < 120) or tag in ('h2', 'h3'):
            theme = typo(re.sub(r'^\d+\.\s*', '', t))
            continue
    # réponses vérifiées : erreurs de la grille d'origine corrigées ; question dont la figure manque retirée
    CORR = {1: {6: 1, 15: 3, 17: 3, 18: 1}, 2: {18: 3, 35: 3}, 3: {18: 3, 20: 2, 44: 4},
            4: {18: 2, 34: 2, 35: 4, 39: 4}, 5: {40: 4}, 6: {24: 2, 25: 1, 26: 3, 29: 1, 30: 4}}
    OPTIONS = {1: {7: (3, 'Loi du 6 juin 2000 sur la parité')}, 2: {7: (1, 'Lois du 11 octobre 2013 relatives à la transparence de la vie publique')},
               4: {39: (4, 'L')}}
    ENONCES = {5: {37: 'Une somme d’argent triple chaque jour. Si elle atteint 540 € au quatrième jour, quelle était la somme le premier jour ?'}}
    RETIRER = {5: {33}, 6: {31}}
    res = []
    for c in eps:
        vus = set()
        qs = []
        for q in c['questions']:
            if not q['options'] or q['texte'] in vus:
                continue
            vus.add(q['texte'])
            qs.append(q)
        c['questions'] = qs
        if c.get('suite'):
            for i, q in enumerate(qs):
                v = c['suite'][i] if i < len(c['suite']) else ''
                q['reponse'] = int(v) if v.isdigit() else None
        else:
            for q in qs:
                q['reponse'] = c['reponses'].get(q['n'])
        for i, q in enumerate(qs, 1):
            q['rang'] = i
            if i in CORR.get(c['n'], {}):
                q['reponse'] = CORR[c['n']][i]
            if i in OPTIONS.get(c['n'], {}):
                j, texte = OPTIONS[c['n']][i]
                q['options'][j - 1] = texte
            if i in ENONCES.get(c['n'], {}):
                q['texte'] = ENONCES[c['n']][i]
        c['questions'] = [q for q in qs if q['rang'] not in RETIRER.get(c['n'], set())]
        res.append(dict(concours='ifp-qcm', annee=2026, cb=c['n'], corrige='', enonce='', label=f"QCM n° {c['n']}", type='qcm',
                        officielle=False, duree=None, coef=None, preambule='', consigne=[], sujets=[], qcm=c['questions']))
    return res


# ----------------------------------------------------------------------------- titres en capitales
CAPS = {}


def depuis_capitales(t):
    if not t or not t.isupper():
        return t
    if t in CAPS:
        return CAPS[t]
    s = t.lower()
    for a, b_ in (('prelevements', 'prélèvements'), ('economique', 'économique'), ('ecologique', 'écologique'),
                  ('etat', 'État'), ('societe', 'société'), ('inegalites', 'inégalités'), ('egalite', 'égalité'),
                  ('energie', 'énergie'), ('energetique', 'énergétique'), ('marche', 'marché'), ('reforme', 'réforme'),
                  ('fiscalite', 'fiscalité'), ('regulation', 'régulation'), ('mondialisee', 'mondialisée'),
                  ('mondialisation', 'mondialisation'), ('securite', 'sécurité'), ('dette publique', 'dette publique'),
                  ('developpement', 'développement'), ('europeenne', 'européenne'), ('europe', 'Europe'),
                  ('france', 'France'), ('strategie', 'stratégie'), ('activite', 'activité'), ('specialisation', 'spécialisation'),
                  ('intermediation', 'intermédiation'), ('systeme', 'système'), ('crise', 'crise'), ('chomage', 'chômage'),
                  ('desindustrialisation', 'désindustrialisation'), ('competitivite', 'compétitivité'), ('donnees', 'données'),
                  ('numerique', 'numérique'), ('publique', 'publique'), ('depenses', 'dépenses'), ('reglementation', 'réglementation'),
                  ('liberalisation', 'libéralisation'), ('echanges', 'échanges'), ('elevee', 'élevée'), ('ecart', 'écart'),
                  ('pme', 'PME'), ('bce', 'BCE'), ('ue', 'UE')):
        s = re.sub(r'\b' + a + r'\b', b_, s)
    s = s[0].upper() + s[1:]
    return s


# titres à corriger (capitales sans accents, mises en forme mêlées)
TITRES = {
    'Prelevements obligatoires et redistribution': 'Prélèvements obligatoires et redistribution',
    'La guerre commerciale sino-americaine est-elle terminee\u00a0?': 'La guerre commerciale sino-américaine est-elle terminée\u00a0?',
    'Les defis economiques posés par l’essor des crypto-actifs': 'Les défis économiques posés par l’essor des crypto-actifs',
    'la transition énergétique peut-elle DEVENIR LE MOTEUR d’un nouveau cycle de croissance\u00a0?':
        'La transition énergétique peut-elle devenir le moteur d’un nouveau cycle de croissance\u00a0?',
    'insp-cb3-2027#1': 'L’efficacité de l’apprentissage et de la formation professionnelle face aux défis du marché du travail européen',
    'insp-cb4-2027#1': 'La trajectoire budgétaire française à l’horizon 2029\u00a0: rétablir la soutenabilité sans casser la croissance',
    'insp-cb5-2027#1': 'Immigration, démographie et marché du travail\u00a0: les défis économiques de l’intégration',
    'insp-cb3-2026#1': 'Les défis du marché du travail dans le contexte d’après Covid',
    'insp-cb4-2026#1': 'Le rôle de l’État dans la transformation du modèle agricole français',
    # flèches du schéma rétablies (demande de l'auteur, 17 décembre 2026, 17 h 04)
    'ifp-officiel-2026#1': 'Identifiez et expliquez le principe illustré par le schéma «\xa0Relance par la demande → Augmentation des dépenses publiques → Augmentation des revenus disponibles → Hausse des dépenses d’investissement et de consommation → Augmentation de la production → Nouveaux revenus (dont augmentation des recettes publiques)\xa0». Quelle en est sa limite en économie ouverte\xa0?',
}


def casse_titre(t):
    """Titre entièrement en capitales : minuscules si les accents ont été saisis (sinon on n'y touche pas)."""
    m = re.match(r'^((?:[IVX]+|[A-H]|\d+(?:\.\d+)*)\s*[.\-–/)]\s*)?(.*)$', t)
    lab, corps = m.group(1) or '', m.group(2)
    lettres = re.sub(r'[^A-Za-zÀ-ÿ]', '', corps)
    if len(lettres) > 6 and corps.upper() == corps and re.search(r'[ÉÈÊÀÂÔÎÛÇ]', corps):
        c = corps.lower()
        for a, b_ in (('état', 'État'), ('europe', 'Europe'), ('france', 'France'), ('covid', 'Covid'), ('ue', 'UE'),
                      ('bce', 'BCE'), ('pme', 'PME'), ('nécéssaire', 'nécessaire')):
            c = re.sub(r'\b' + a + r'\b', b_, c)
        corps = c[0].upper() + c[1:]
    return lab + corps

# ----------------------------------------------------------------------------- assemblage
def norm_sh(h):
    t = BeautifulSoup(h, 'html.parser').get_text(' ')
    t = unicodedata.normalize('NFKD', t.lower())
    mots = re.findall(r'[a-z]{3,}', t)
    return set(' '.join(mots[i:i + 6]) for i in range(0, max(0, len(mots) - 5)))


def jaccard(a, b):
    return len(a & b) / max(1, len(a | b))


def principal():
    res = []
    TOUS = set()
    for e in EPREUVES:
        if e['enonce'] and e['type'] not in ('dossier', 'note'):
            try:
                x = enonce_multi(e['enonce'], e['cb'])
                if x:
                    TOUS.update(x['paras'])
            except KeyError:
                pass
    for e in EPREUVES:
        en = None
        if e['enonce']:
            try:
                if e['type'] in ('dossier', 'note'):
                    en = enonce_dossier(e['enonce'])
                else:
                    en = enonce_multi(e['enonce'], e['cb'])
            except KeyError as ex:
                print('énoncé absent :', ex)
        try:
            c = Corrige(e['corrige'], e['type'], exclure=TOUS | set((en or {}).get('paras') or [])).convertir()
        except KeyError as ex:
            print('absent :', ex)
            continue
        d, co = duree_coef(c.entete)
        sujets = []
        for s in c.sujets:
            if not s['html'].strip():
                continue
            sujets.append(dict(n=s['n'], titre=depuis_capitales(typo(s['titre'])) or s['objet'], question=typo(s.get('question', '')),
                               timbre=s['timbre'], objet=s['objet'],
                               points=s['points'], difficulte=s['difficulte'], corrige=s['html'], plan=s['plan'],
                               refs=s['refs'], reperes=s['reperes'], enonce=''))
        info = dict(e)
        info['duree'] = d
        info['coef'] = co
        info['entete'] = c.entete
        pre = BeautifulSoup(c.preambule, 'html.parser').get_text(' ')
        info['preambule'] = '' if re.search(r'(?i)remarques? générales|remarque importante|volontairement détaill|proposition de corrigé n[’\']a pas été|n[’\']a pas été (réalisé|rédigé)', pre) else c.preambule
        if en and e['type'] not in ('dossier', 'note'):
            info['duree'] = info['duree'] or en['duree']
            info['coef'] = info['coef'] or en['coef']
            info['consigne'] = en['consigne']
            # appariement des sujets de l'énoncé et du corrigé
            for s in sujets:
                cand = [x for x in en['sujets'] if x['n'] == s['n']]
                if cand:
                    x = cand[0]
                    s['enonce'] = x['html']
                    s['support'] = x.get('support')
                    if x['titre'] and (not s['titre'] or len(s['titre']) < 6 or s['titre'] in ('…', '...') or
                                       (x['titre'].startswith(s['titre'].rstrip(' .…')) and len(x['titre']) > len(s['titre']))):
                        s['titre'] = x['titre']
                    s['titre_enonce'] = x['titre']
                    s['points'] = s['points'] or x['points']
            if len(en['sujets']) > len(sujets) and sujets:
                info['avert'] = f"{len(en['sujets'])} sujets à l’énoncé, {len(sujets)} corrigés"
        elif en:
            info['duree'] = info['duree'] or en['duree']
            info['coef'] = info['coef'] or en['coef']
            from annales_resumes import resume
            docs = []
            try:
                for d in documents(e['enonce']):
                    docs.append(dict(k=d['k'], ref=d['ref'], ouvert=d['ouvert'], html=d['html'] if d['ouvert'] else '',
                                     resume='' if d['ouvert'] else (resume(d['ref']) or 'Document non reproduit sur le site.')))
            except Exception as ex:
                print('documents :', e['enonce'], ex)
            if not docs:
                docs = [dict(k=k, ref=r, ouvert=False, html='', resume='') for k, r in en['docs']]
            info['documents'] = docs
            info['consigne'] = en['description'] + en['nature'] + en['sujet']
            if len(sujets) == 1 and (not sujets[0]['titre'] or sujets[0]['titre'].isupper()):
                t = en['sujet'][0] if en['sujet'] and len(en['sujet'][0]) < 200 else (en['titre'] or sujets[0]['titre'])
                sujets[0]['titre'] = depuis_capitales(t)
        if len(sujets) == 1 and not sujets[0]['titre']:
            for t in c.entete:
                if t.isupper() and not re.search(r'CORRIG|DUR[EÉ]E|EPREUVE|ÉPREUVE|CONCOURS', t):
                    sujets[0]['titre'] = depuis_capitales(t)
        info['sujets'] = sujets
        info['empreinte'] = norm_sh(' '.join(s['corrige'] for s in sujets))
        res.append(info)
    for e in []:  # épreuves de mathématiques, de comptabilité et QCM retirées du site (hors du propos du cours)
        e['empreinte'] = norm_sh(' '.join(s_['corrige'] for s_ in e['sujets']) or json.dumps(e.get('qcm', []), ensure_ascii=False))
        res.append(e)
    # dédoublonnage dans un même concours (sujet repris d'une année sur l'autre)
    garde = []
    for e in sorted(res, key=lambda x: (x['concours'], -x['annee'], x['cb'] or 99)):
        dup = None
        for g in garde:
            if g['concours'] == e['concours'] and g['cb'] == e['cb'] and not e['officielle'] and \
                    jaccard(g['empreinte'], e['empreinte']) > 0.8:
                dup = g
                break
        if dup:
            dup['annees'].append(e['annee'])
            if not dup.get('documents') and e.get('documents'):
                dup['documents'] = e['documents']
            if not dup.get('consigne') and e.get('consigne'):
                dup['consigne'] = e['consigne']
            continue
        e['annees'] = [e['annee']]
        garde.append(e)
    for e in garde:
        del e['empreinte']
        e.pop('entete', None)
        e['annees'] = sorted(set(e['annees']))
        lab = e['label'] or f"Concours blanc n° {e['cb']}"
        e['label'] = lab
        e['id'] = e['concours'] + '-' + (f"cb{e['cb']}-{e['annees'][-1]}" if e['cb'] else 'officiel-' + str(e['annee']) +
                                         ('-' + re.sub(r'\W+', '-', lab.split(',')[-1].strip().lower()) if ',' in lab else ''))
    # durées et coefficients absents : valeur la plus fréquente du concours
    import collections
    for code in set(e['concours'] for e in garde):
        for cle in ('duree', 'coef'):
            vals = collections.Counter(e[cle] for e in garde if e['concours'] == code and e[cle])
            if vals:
                v = vals.most_common(1)[0][0]
                for e in garde:
                    if e['concours'] == code and not e[cle]:
                        e[cle] = v
    for e in garde:
        if e['concours'] == 'insp' and e['cb'] and 2025 in e['annees'] and len(e['sujets']) == 1 and not e['sujets'][0]['titre']:
            e['sujets'][0]['titre'] = INSP25.get(e['cb'], '')
        for s_ in e['sujets']:
            cle = f"{e['id']}#{s_['n']}"
            if cle in TITRES:
                s_['titre'] = TITRES[cle]
            elif s_['titre'] in TITRES:
                s_['titre'] = TITRES[s_['titre']]
    for nom in os.listdir(MEDIA) if os.path.isdir(MEDIA) else []:
        if nom not in USAGES:
            os.remove(os.path.join(MEDIA, nom))
    os.makedirs(SORTIE, exist_ok=True)
    garde = [e for e in garde if e['concours'] not in RETIRES and e['type'] not in ('maths', 'compta', 'qcm')
             and e['id'] not in EPREUVES_RETIREES]
    # corrections de fond (erreurs avérées)
    import annales_corrections
    n_corr = 0
    for e in garde:
        for s_ in e['sujets']:
            s_['corrige'], k_, manq_ = annales_corrections.appliquer(s_['corrige'], e['id'], s_['n'])
            n_corr += k_
            for m_ in manq_:
                print('CORRECTION ANNALE introuvable', e['id'], s_['n'], m_)
    print(n_corr, 'corrections de fond appliquées aux corrigés')
    # plans réécrits (2 parties × 2 sous-parties ; × 2 sous-sous-parties et propositions pour les notes)
    import annales_plans, annales_plans_donnees
    fiches_plan = {} if os.environ.get('PREPENA_SANS_PLANS') else {i: fp for fp in annales_plans_donnees.PLANS.values() for i in fp['ids']}
    for e in garde:
        for s_ in e['sujets']:
            fp = fiches_plan.get(f"{e['id']}#{s_['n']}") or (fiches_plan.get(e['id']) if s_['n'] == 1 else None)
            if not fp:
                continue
            h_, plan_, av_, refs_ = annales_plans.appliquer(s_['corrige'], fp)
            s_['corrige'], s_['plan'] = h_, plan_ or s_['plan']
            for r_ in refs_:
                if r_.startswith('§URL§'):
                    if s_['refs']:
                        s_['refs'][-1] = re.sub(r'</p>$', '', s_['refs'][-1]) + ' ' + r_[5:]
                else:
                    s_['refs'].append(r_)
            if av_:
                print('PLAN', e['id'], s_['n'], av_)
            if not annales_plans.verifier_structure(h_, note=e['type'] == 'note'):
                print('PLAN NON CONFORME', e['id'], s_['n'])
    import annales_liens
    import annales_graphes
    for e in garde:
        for doc_ in e.get('documents') or []:
            annales_liens.appliquer(doc_, e['id'])
            annales_graphes.appliquer(doc_)
    import annales_corrections as _ac, annales_dois as _ad
    for e in garde:
        for s_ in e['sujets']:
            s_['refs'] = (s_.get('refs') or []) + _ad.AJOUTS.get(f"{e['id']}#{s_['n']}", [])
            if s_.get('corrige'):
                s_['corrige'] = _ac.nettoyer_ponctuation(s_['corrige'])
    import annales_sources
    for e in garde:
        for s_ in e['sujets']:
            n_src, n_sans = annales_sources.traiter(s_, s_['n'])
            if n_src or n_sans:
                print('SOURCES', e['id'], s_['n'], n_src, 'sources numérotées,', n_sans, 'appels sans source')
    json.dump(dict(concours=[c for c in CONCOURS if c[0] not in RETIRES], epreuves=garde), open(os.path.join(SORTIE, 'epreuves.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)
    return garde


if __name__ == '__main__':
    g = principal()
    import collections
    print(len(g), 'épreuves ;', sum(len(e['sujets']) for e in g), 'sujets corrigés')
    print(collections.Counter(e['concours'] for e in g))

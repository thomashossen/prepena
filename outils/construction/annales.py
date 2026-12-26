"""Pages Annales : index par concours et une page par épreuve (énoncé, minuteur, corrigés, grilles d'autoévaluation).

Données : annales_donnees/epreuves.json, produit par annales_import.py à partir de l'archive Word de l'auteur.
"""
import annales_liens_officiels
import json, os, re, subprocess, unicodedata
import annales_documents
import annales_resumes_longs
from html import escape as esc
from bs4 import BeautifulSoup
import warnings
from bs4 import MarkupResemblesLocatorWarning
warnings.filterwarnings('ignore', category=MarkupResemblesLocatorWarning)

ICI = os.path.dirname(os.path.abspath(__file__))
NB = ' '

NATURE = {
    'note': 'Note opérationnelle à partir d’un dossier',
    'dossier': 'Composition à partir d’un dossier',
    'dissertation': 'Composition',
    'questions': 'Réponse à des questions',
    'compta': 'Comptabilité et analyse financière',
    'maths': 'Mathématiques',
    'qcm': 'Questionnaire à choix multiples',
}

# ----------------------------------------------------------------------------- grilles
CRITERES = {
    'dissertation': [
        ('Introduction', 'Accroche, définition des termes du sujet, problématique explicite, annonce du plan.', 4),
        ('Plan', 'Structuré, équilibré et apparent ; chaque partie répond à la problématique.', 3),
        ('Connaissances', 'Mécanismes, modèles et auteurs mobilisés à bon escient, sans récitation.', 5),
        ('Données', 'Chiffres récents, datés et sourcés, au service de l’argument.', 3),
        ('Argumentation', 'Discussion, nuances, transitions ; le raisonnement progresse.', 3),
        ('Conclusion', 'Réponse nette à la problématique et ouverture pertinente.', 1),
        ('Expression', 'Orthographe, syntaxe, vocabulaire économique précis.', 1),
    ],
    'dossier': [
        ('Introduction', 'Accroche, définition des termes, problématique explicite, annonce du plan.', 4),
        ('Plan', 'Structuré, équilibré et apparent ; chaque partie répond à la problématique.', 3),
        ('Connaissances', 'Mécanismes, modèles et auteurs mobilisés à bon escient.', 4),
        ('Exploitation du dossier', 'Documents cités, croisés et dépassés par les connaissances personnelles.', 3),
        ('Données', 'Chiffres récents, datés et sourcés.', 2),
        ('Argumentation et conclusion', 'Discussion nuancée, transitions, réponse nette à la problématique.', 3),
        ('Expression', 'Orthographe, syntaxe, vocabulaire économique précis.', 1),
    ],
    'note': [
        ('Forme administrative', 'Timbre, destinataire, objet, plan apparent et numéroté.', 2),
        ('Introduction', 'Contexte, enjeu, problématique opérationnelle, annonce du plan.', 3),
        ('Diagnostic', 'Analyse économique rigoureuse : concepts, mécanismes, ordres de grandeur.', 5),
        ('Exploitation du dossier', 'Documents cités, croisés et dépassés par les connaissances personnelles.', 3),
        ('Propositions', 'Opérationnelles, hiérarchisées et chiffrées : acteurs, calendrier, coût, risques.', 5),
        ('Expression', 'Style administratif clair, concis et neutre.', 2),
    ],
    'questions': [
        ('Définitions', 'Les notions du sujet sont définies avec précision dès l’introduction.', 3),
        ('Problématique et structure', 'Une question directrice et une réponse en deux temps nettement articulés.', 4),
        ('Mécanismes et théorie', 'Raisonnements économiques, modèles et auteurs pertinents.', 5),
        ('Illustrations', 'Exemples et chiffres récents, datés et sourcés.', 4),
        ('Concision', 'Réponse ciblée, à la longueur attendue, sans hors-sujet.', 2),
        ('Expression', 'Orthographe, syntaxe, vocabulaire économique précis.', 2),
    ],
    'compta': [
        ('Exactitude', 'Écritures, calculs et soldes justes ; comptes et montants corrects.', 8),
        ('Démarche', 'Raisonnement posé, formules et étapes justifiées.', 5),
        ('Analyse', 'Interprétation financière ou de gestion des résultats obtenus.', 5),
        ('Présentation', 'Journal, tableaux et réponses de cours lisibles et ordonnés.', 2),
    ],
    'exercice': [
        ('Exactitude', 'Résultats justes, unités et ordres de grandeur corrects.', 10),
        ('Démarche', 'Formules posées, étapes de calcul justifiées et lisibles.', 6),
        ('Interprétation', 'Lecture économique des résultats obtenus.', 4),
    ],
}

AFF = {}
CLE_G = {}  # clé d'une notion dans les données de l'infobulle (glossaire-donnees.js)
DIFF = {1: 'sujet accessible, en deçà des exigences habituelles', 2: 'difficulté attendue au concours',
        3: 'sujet complexe', 4: 'sujet au-delà des exigences usuelles'}



def _intitule(s):
    """Intitulé d'un sujet dans les listes et au-dessus de son corrigé : celui de l'énoncé, jamais une reformulation thématique (CFP ; demande de l'auteur, 26/12/2026)."""
    return s.get('intitule') or s['titre']


def _sans_bareme(titre):
    """Titre affiché sans le barème final « ( 7 points ) » (demande de l'auteur, 22 décembre 2026, 1 h 32)."""
    return re.sub(r'\s*\(\s*\d+\s*points?\s*\)\s*$', '', titre or '')

def type_sujet(ep, s):
    if ep['type'] == 'maths':
        return 'exercice'
    if ep['type'] == 'compta':
        return 'compta'
    if s.get('enonce') and not s.get('support') and not s['plan'] and ep['type'] == 'questions' and \
            re.search(r'calcul|déterminer|matrice|équilibre|\(\d\)|taux|indice|tableau', BeautifulSoup(s['enonce'], 'html.parser').get_text(), re.I):
        return 'exercice'
    if ep['type'] == 'questions' and s.get('points') and int(s['points']) >= 11:
        return 'dissertation'
    if ep['type'] == 'questions' and ep['concours'] == 'an' and s['plan']:
        return 'dissertation'
    return ep['type'] if ep['type'] in CRITERES else 'dissertation'


# ----------------------------------------------------------------------------- outils texte
def texte(h):
    return re.sub(r'\s+', ' ', BeautifulSoup(h, 'html.parser').get_text(' ')).strip()


def norm(t):
    t = unicodedata.normalize('NFC', t.lower()).replace(' ', ' ').replace("'", '’')
    return re.sub(r'\s+', ' ', t)


def problematique(h):
    """Question(s) directrice(s) de l'introduction : phrases interrogatives avant le premier titre."""
    avant = re.split(r'<h[345]\b', h, 1)[0]
    t = texte(avant)
    phrases = re.findall(r'[^.?!…]*\?', t)
    phrases = [p.strip(' »«') for p in phrases if 25 < len(p.strip()) < 420]
    return phrases[-2:] if phrases else []


def notions(h, glos):
    """Notions du glossaire présentes dans le corrigé, les plus caractéristiques d'abord."""
    t = ' ' + norm(texte(h)) + ' '
    vus = {}
    for terme, k in glos:
        if len(terme) < 6:
            continue
        n = len(re.findall(r'(?<![\w-])' + re.escape(terme) + r'(?![\w-])', t))
        if n:
            mots = len(terme.split())
            sc = n * (1 + mots) ** 1.4
            if k not in vus or vus[k] < sc:
                vus[k] = sc
    return [k for k, _ in sorted(vus.items(), key=lambda x: -x[1])[:10]]


def auteurs_cites(h, refs, auteurs):
    t = texte(h) + ' ' + ' '.join(texte(r) for r in refs)
    res = []
    for nom, fam, slug in auteurs:
        if len(fam) < 3:
            continue
        motif = r'\b' + re.escape(fam) + r'\b[^.;()]{0,40}?[,(]\s*(?:1[5-9]|20)\d\d'
        n = len(re.findall(motif, t)) + len(re.findall(r'\b' + re.escape(nom) + r'\b', t))
        if n:
            res.append((n, nom, slug))
    res.sort(key=lambda x: -x[0])
    return [(nom, slug) for _, nom, slug in res[:8]]


# ----------------------------------------------------------------------------- formules
def rendre_formules(pages_html):
    """Rend les <span class="math-tex"> avec KaTeX (lot unique)."""
    items = []
    for h in pages_html.values():
        for m in re.finditer(r'<span class="math-tex" data-d="([01])">(.*?)</span>', h, re.S):
            items.append([BeautifulSoup(m.group(2), 'html.parser').get_text(), m.group(1) == '1'])
    if not items:
        return pages_html, 0
    tmp_in, tmp_out = '/tmp/annales_maths_in.json', '/tmp/annales_maths_out.json'
    json.dump(items, open(tmp_in, 'w'))
    subprocess.run(['node', os.path.join(ICI, 'katex_lot.js'), tmp_in, tmp_out], check=True, capture_output=True)
    rendus = json.load(open(tmp_out))
    it = iter(rendus)
    err = 0

    def rep(m):
        nonlocal err
        r = next(it)
        if isinstance(r, dict):
            err += 1
            return f'<code class="tex-brut">{esc(r["tex"])}</code>'
        return r
    out = {}
    for u, h in pages_html.items():
        out[u] = re.sub(r'<span class="math-tex" data-d="[01]">.*?</span>', rep, h, flags=re.S)
    return out, err


# ----------------------------------------------------------------------------- pages
def ann_label(ep):
    # Concours blancs : plus de millésime (demande de l'auteur, 18/12/2026) ; les sessions officielles gardent le leur
    return ep['label']


def numeroter_cb(d):
    """Renumérote les concours blancs de chaque concours en une seule suite (n° 1, 2, 3…), sans millésime,
    dans l'ordre chronologique de leur dernière proposition puis de leur numéro d'origine ; les adresses des pages ne changent pas."""
    for k in {e['concours'] for e in d['epreuves']}:
        cbs = sorted((e for e in d['epreuves'] if e['concours'] == k and not e['officielle']),
                     key=lambda e: (max(e['annees']), e['cb'] or 0, e['id']))
        for i, e in enumerate(cbs, 1):
            e['cb_n'] = i
            e['label'] = f'Concours blanc {i}'


def _duree(h):
    """« 3 h », « 2 h 30 » (heures, éventuellement décimales)."""
    m = int(h * 60) % 60
    return f'{int(h)}{NB}h' + (f'{NB}{m:02d}' if m else '')


def meta(ep, conc):
    nat = NATURE.get(ep['type'], '')
    if ep['concours'] == 'dgccrf-gea':
        nat = 'Gestion et administration des entreprises'
    elif ep['concours'] == 'inet-int':
        nat = 'Note de synthèse et de propositions à partir d’un dossier'
    parts = [nat] if nat else []
    if ep.get('duree'):
        parts.append(f"Durée{NB}: {_duree(ep['duree'])}")
    if ep.get('coef'):
        parts.append(f"Coefficient{NB}{ep['coef']}")
    return ' · '.join(parts)


def grille_html(ep, s, typ, glos_aff, ident, auteurs):
    crit = CRITERES[typ]
    cle = f"{ep['id']}#{s['n']}"
    lignes = []
    for i, (t, d, pts) in enumerate(crit):
        lignes.append(f'<div class="g-ligne"><div class="g-crit"><strong>{esc(t)}</strong><span>{esc(d)}</span></div>'
                      f'<div class="g-note"><input type="range" min="0" max="{pts}" step="0.5" value="0" aria-label="{esc(t)} (sur {pts})">'
                      f'<output>0</output><span class="g-sur">/{NB}{pts}</span></div></div>')
    att = []
    pb = problematique(s['corrige'])
    if pb:
        att.append('<dt>Problématique du corrigé</dt><dd>' + ' '.join(esc(p) for p in pb) + '</dd>')
    if s['plan']:
        items = ''.join(f'<li class="niv{n}">{esc(t)}</li>' for n, t in s['plan'])
        att.append(f'<dt>Plan du corrigé</dt><dd><ul class="g-plan">{items}</ul></dd>')
    if s.get('reperes'):
        att.append('<dt>Repères de correction</dt><dd>' + ''.join(s['reperes']) + '</dd>')
    nk = [(k, AFF.get(k, k)) for k in notions(s['corrige'], glos_aff)]
    if nk:
        att.append('<dt>Notions mobilisées</dt><dd>' + ' · '.join(
            f'<a class="notion" data-terme="{esc(CLE_G.get(k, k))}" href="../glossaire.html#{ident(k)}">{esc(aff)}</a>' for k, aff in nk) + '</dd>')
    au = auteurs_cites(s['corrige'], s['refs'], auteurs)
    if False and au:   # Lot C10 (19/12/2026) : « enlève la partie Auteurs cités »
        att.append('<dt>Auteurs cités</dt><dd>' + ' · '.join(f'<a href="../auteurs/{sl}.html">{esc(n)}</a>' for n, sl in au) + '</dd>')
    attendus = f'<dl class="g-attendus">{"".join(att)}</dl>' if att else ''
    return (f'<div class="grille" data-grille="{esc(cle)}"><p class="g-consigne">Relisez votre copie critère par critère, puis comparez-la aux attendus du corrigé.</p>'
            f'{"".join(lignes)}<div class="g-total">Total{NB}: <strong><span data-total>0</span>{NB}/{NB}{sum(c[2] for c in crit):g}</strong>'
            f'<button type="button" class="b-lien" data-raz>Remettre à zéro</button></div>{attendus}</div>')


def lier(t):
    """Échappe une référence et rend ses adresses cliquables (libellé court, comme dans la bibliographie du cours)."""
    out, pos = [], 0
    # adresses coupées par des espaces : on recolle les fragments qui ressemblent à une suite d'adresse
    t = re.sub(r'(https?://\s?\S+)((?:\s+(?=[\w/#?=&%.~+-]*[/_#=?][\w/#?=&%.~+-]*(?:\s|$))[\w/#?=&%.~+-]+)+)',
               lambda m: m.group(1) + re.sub(r'\s+', '', m.group(2)), t)
    for m in re.finditer(r'(?:URL\s*:\s*|Accessible\s*(?:sur|:)\s*:?\s*|Document complet accessible sur\s*|PDF accessible sur\s*)?(https?://\s?[^\s«»]+)', t):
        out.append(esc(t[pos:m.start()].rstrip(' .,;:')))
        u = _sans_fin(re.sub(r'\s', '', m.group(1)), '.,;)')
        lab = 'doi' if 'doi.org' in u else ('pdf' if u.lower().endswith('.pdf') else 'lien')
        out.append(f' <a class="lien-ref" href="{esc(u)}">{lab}</a>')
        pos = m.end()
    out.append(esc(t[pos:]))
    # italique des titres (références corrigées) : seule balise conservée
    return re.sub(r'&lt;(/?)em&gt;', r'<\1em>', ''.join(out).strip())


# ----------------------------------------------------------------------------- bibliographie des corrigés
PREFIXES_URL = r'(?:Disponible sur\s*:?|Accessible sur\s*:?|Accessible\s*:|URL\s*:|Récupéré (?:de|sur)\s*:?|Consulté sur\s*:?|\[en ligne\]\s*:?|En ligne\s*:|Lien\s*:|Source\s*:)\s*'


def _vers_marques(h):
    """HTML d'une référence → texte où l'italique est marqué par \x01…\x02 et les liens remplacés par leur adresse."""
    soup = BeautifulSoup(h, 'html.parser')
    for a in soup.find_all('a'):
        href = a.get('href', '')
        a.replace_with(' ' + (href if href.startswith('http') else a.get_text()) + ' ')
    for x in soup.find_all(['em', 'i']):
        x.insert_before('\x01')
        x.insert_after('\x02')
        x.unwrap()
    t = soup.get_text()
    t = t.replace('\x02\x01', '').replace('\x01\x02', '')
    return re.sub(r'\s+', ' ', t).strip()


def _url_propre(u):
    return _sans_fin(re.sub(r'\s+', '', u), '.,;)»')


def _sans_fin(u, signes):
    """Ponctuation finale retirée ; une parenthèse ouverte dans l'adresse garde sa fermeture (CELEX…H1202(01))."""
    while u and u[-1] in signes and not (u[-1] == ')' and u.count('(') >= u.count(')')):
        u = u[:-1]
    return u


def _une_ref(t):
    # adresses : espaces parasites, préfixes, libellé court
    t = re.sub(r'(https?://)\s*([^\s]*(?:\s(?=[\w%/-]*[/.-][\w%/.-]*)[\w%/.?=&#-]+)*)', lambda m: ' ' + _url_propre(m.group(1) + m.group(2)) + ' ', t)
    urls = re.findall(r'https?://\S+', t)
    t = re.sub(PREFIXES_URL + r'(?=https?://)', '', t, flags=re.I)
    t = re.sub(r'\s*https?://\S+', '', t).strip(' .,;:')
    # auteurs : « & » devient « et » avant l'année
    m = re.match(r'^(.*?)(\(\s*(?:\d{4}|s\.\s?d\.)[^)]*\))', t)
    if m:
        aut = m.group(1).replace(' & ', ' et ').replace(', et ', ' et ')
        t = aut + t[len(m.group(1)):]
    t = re.sub(r'["“”]([^"“”]{6,})["“”]', r'\1', t)
    # intervalles (pages, années) : tiret demi-cadratin, sauf dans les numéros de textes ou de rapports
    # (loi n° 2014-856, article L312-14, décision D-HCSF-2021-7), qui gardent leur trait d’union
    t = re.sub(r'(?<![\w-])(\d+)\s*-\s*(\d+)(?![\w-])',
               lambda m: m.group(0) if (m.group(1).startswith('0') or re.search(r'n[o°]\s*$', t[max(0, m.start() - 4):m.start()])) else m.group(1) + '–' + m.group(2), t)
    t = re.sub(r'\s+([,.])', r'\1', t)
    t = re.sub(r'\.\.+', '.', t)
    # italique absente : revue (article) ou titre (ouvrage, rapport, page) ; pas pour les titres entre guillemets
    if '\x01' not in t and '«' not in t:
        mr = re.search(r'\)\.?\s+(.+?[.?!])\s+([A-Z][^.,()]{2,80}?),\s*(\d+)\s*(\(\s*[^)]+\))?\s*,\s*(?:pp?\.\s*)?(\d+(?:–\d+)?)', t)
        if mr:
            t = t[:mr.start(2)] + '\x01' + mr.group(2) + '\x02, \x01' + mr.group(3) + '\x02' + (mr.group(4) or '') + ', ' + mr.group(5) + t[mr.end(5):]
        else:
            mt = re.search(r'\)\.?\s+([^.]{8,}?[.?!])(\s|$)', t)
            if mt:
                titre = mt.group(1)
                t = t[:mt.start(1)] + '\x01' + titre.rstrip('.') + '\x02' + ('.' if titre.endswith('.') else '') + t[mt.end(1):]
    t = t.strip(' ,;')
    if t and not t.endswith(('.', '?', '!', '»')):
        t += '.'
    h = esc(t).replace('\x01', '<i>').replace('\x02', '</i>')
    h = re.sub(r'<i>\s*</i>', '', h)
    h = re.sub(r'([?!])</i>\.', r'\1</i>', h)
    h = re.sub(r'<i>([^<]{3,}?), (\d+)</i>', r'<i>\1</i>, <i>\2</i>', h)
    h = re.sub(r'\s+\.', '.', h)
    for u in dict.fromkeys(urls):
        u = _url_propre(u)
        lab = 'doi' if 'doi.org' in u else ('pdf' if re.search(r'\.pdf($|\?)', u, re.I) else 'lien')
        h += f' <a class="lien-ref" href="{esc(u)}">{lab}</a>'
    return h


def _cle_tri(h):
    t = BeautifulSoup(h, 'html.parser').get_text().lower()
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode()
    return re.sub(r'^(d|de|du|des|la|le|les|l)[\s’\']+', '', re.sub(r'^[^a-z0-9]+', '', t))


def _cle_nom(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z]', '', t)


def _initiales(x):
    """« J. », « J.-C », « M. K. A. » : des capitales isolées, avec ou sans point."""
    r = re.sub(r'[\s.\-]', '', x)
    return bool(r) and r.isupper() and len(r) <= 5 and (len(r) == 1 or '.' in x or '-' in x or ' ' in x)




def libelles(notice):
    """Libellés sous lesquels une notice peut être citée dans le texte : « Musgrave », « Rieg et Rousset »,
    « Eguienta et al. », « Vie publique », « Direction générale des finances publiques »… et son année."""
    t = BeautifulSoup(notice, 'html.parser').get_text(' ')
    an = re.search(r'\((\d{4}[a-z]{0,2})[,)]', t)
    if not an:
        return [], None
    auteurs = re.sub(r'\s+', ' ', t[:an.start()]).strip().rstrip('.').strip()
    jetons = [x.strip() for x in re.split(r',\s*|\s+et\s+|\s*&(?:amp;)?\s*', auteurs) if x.strip()]
    etal = any(x.lower().rstrip('.') in ('al', 'et al') for x in jetons)
    jetons = [x for x in jetons if x.lower().rstrip('.') not in ('al', 'et al')]
    noms = [x for x in jetons if not _initiales(x)]
    personnes = len(jetons) >= 2 and any(_initiales(x) for x in jetons)
    labs = []
    if personnes and noms:
        if len(noms) >= 3 or etal:
            labs.append(noms[0] + ' et al.')
        elif len(noms) == 2:
            labs += [noms[0] + ' et ' + noms[1], noms[0] + ' & ' + noms[1]]
        labs.append(noms[0])
    else:
        labs.append(auteurs + '.' if auteurs.endswith(' et al') else auteurs)   # « Ville de Paris et al. »
        if ' – ' in auteurs:
            labs.append(auteurs.split(' – ')[0])
    return labs, an.group(1)


def lier_citations(corps, bib, n):
    """Relie chaque citation auteur-date du corrigé (« Piketty (2013) », « Vie publique (2026) »,
    « (André et Guillot, 2014) ») à son entrée de bibliographie."""
    motifs = []                      # (expression, rang de la notice)
    for i, b in enumerate(bib, 1):
        labs, an = libelles(b)
        if not an:
            continue
        for lab in labs:
            l = re.escape(lab).replace(r'\ et\ ', r'\s+et\s+(?:l[ae]\s+|l’)?').replace(r'\ ', r'\s+')
            motifs.append((re.compile(r'(?<![\wÀ-ÿ])' + l + r'\s*\(' + re.escape(an) + r'\)', re.I), i))
            motifs.append((re.compile(r'(?<![\wÀ-ÿ])' + l + r',\s*' + re.escape(an) + r'(?=\s*[;),])', re.I), i))
    # notice juridique lettrée (« Légifrance (2026d) ») seule de son auteur et de son année dans le corrigé : la
    # citation « Légifrance (2026) » du texte la rejoint et reçoit la lettre (21 décembre 2026)
    lettre_de = {}
    _bases = {}
    for i, b in enumerate(bib, 1):
        labs, an = libelles(b)
        if an and labs and len(an) > 4:
            _bases.setdefault((labs[0], an[:4]), []).append((i, labs, an))
    ambigus = []                     # (motif, [(rang, jetons du titre)]) : plusieurs notices juridiques de même année
    _norm = lambda x: re.sub(r'[\s\u00a0\u202f]+', ' ', x.replace('\u2011', '-').replace('–', '-')).lower()
    for (lab0, base), lst in _bases.items():
        if lab0 not in ('Légifrance', 'Union européenne'):
            continue
        for i, labs, an in lst:
            lettre_de[i] = (base, an[4:])
        rx = [re.compile(r'(?<![\wÀ-ÿ])' + re.escape(lab).replace(r'\ ', r'\s+') + r'\s*\(' + base + r'\)', re.I) for lab in lst[0][1]]
        if len(lst) == 1:
            motifs.extend((r_, lst[0][0]) for r_ in rx)
        else:
            # la citation rejoint la notice dont le numéro d'acte, l'article ou la date figure juste avant elle
            cands_ = []
            for i, labs, an in lst:
                titre = _norm(BeautifulSoup(bib[i - 1], 'html.parser').get_text(' '))
                jetons = re.findall(r'\d{4}-\d+|\d{4}/\d+|l\. ?\d[\d-]*\d|\d{1,2}(?:er)? [a-zéû]+ \d{4}', titre.split(')', 1)[-1])
                cands_.append((i, jetons))
            ambigus.extend((r_, cands_) for r_ in rx)
    # repli : correspondance sur le seul nom de famille, comme auparavant
    index = {}
    for i, b in enumerate(bib, 1):
        t = BeautifulSoup(b, 'html.parser').get_text(' ')
        an = re.search(r'\((\d{4}[a-z]?)[,)]', t)
        if not an:
            continue
        auteurs = t[:an.start()]
        noms = re.findall(r'([A-ZÀ-Ý][\wÀ-ÿ’\'\-]+(?:\s+[A-ZÀ-Ý][\wÀ-ÿ’\'\-]+)?),', auteurs) or [auteurs.strip().split('(')[0].strip()]
        for nom in noms[:1] + [auteurs.strip()]:
            for variante in (nom, nom.split()[-1] if nom.split() else nom):
                index.setdefault((_cle_nom(variante), an.group(1)), i)
                # « ministère de l’Agriculture » : le dernier mot sans l'élision (21 décembre 2026)
                index.setdefault((_cle_nom(re.sub(r"^[a-zA-Z][’']", '', variante)), an.group(1)), i)
    if not motifs and not index:
        return corps
    soup = BeautifulSoup(corps, 'html.parser')
    NOM = r'[A-ZÀ-Ý][\wÀ-ÿ’\'\-]+(?:\s+(?:de|von|van|d’)\s*[A-ZÀ-Ý][\wÀ-ÿ’\'\-]+)?'
    narratif = re.compile(r'(' + NOM + r')((?:\s+et\s+al\.)|(?:\s*(?:&|et)\s*' + NOM + r'))?\s*\((\d{4}[a-z]?)\)')
    entre = re.compile(r'(' + NOM + r')((?:\s+et\s+al\.)|(?:\s*(?:&|et)\s*' + NOM + r'))?,\s*(\d{4}[a-z]?)(?=\s*[;),])')
    def remplacer(texte):
        cands = []
        for rx, i in motifs:
            for m in rx.finditer(texte):
                cands.append((m.start(), m.end(), i))
        for rx, lst_ in ambigus:
            for m in rx.finditer(texte):
                avant = _norm(texte[max(0, m.start() - 300):m.start()])
                pos_ = sorted(((max([avant.rfind(j) for j in jetons] or [-1]), i) for i, jetons in lst_), reverse=True)
                if pos_ and pos_[0][0] >= 0 and (len(pos_) == 1 or pos_[1][0] < pos_[0][0]):
                    cands.append((m.start(), m.end(), pos_[0][1]))
        for m in list(narratif.finditer(texte)) + list(entre.finditer(texte)):
            i = index.get((_cle_nom(m.group(1)), m.group(3)))
            if i:
                cands.append((m.start(), m.end(), i))
        if not cands:
            return None
        cands.sort(key=lambda c: (c[0], -(c[1] - c[0])))
        morceaux, pos = [], 0
        for a, z, i in cands:
            if a < pos:
                continue
            morceaux.append(esc_txt(texte[pos:a]))
            _txt = texte[a:z]
            if i in lettre_de:
                _txt = re.sub(r'(?<!\d)' + lettre_de[i][0] + r'(?![\da-z])', lettre_de[i][0] + lettre_de[i][1], _txt, count=1)
            morceaux.append(f'<a class="cite" href="#bib-{n}-{i}">{esc_txt(re.sub(r"(?: &amp; | & )(?!Company|Case\b|Watkins)", " et ", _txt))}</a>')
            pos = z
        morceaux.append(esc_txt(texte[pos:]))
        return ''.join(morceaux)
    for noeud in list(soup.find_all(string=True)):
        if noeud.find_parent(['a', 'h3', 'h4', 'h5', 'code']) is not None:
            continue
        h = remplacer(str(noeud))
        if h is not None:
            # « S&P Global » : l'esperluette du nom appartient au lien (24 décembre 2026)
            h = re.sub(r'(\bS&amp;)(<a class="cite"[^>]*>)(?=P )', r'\2\1', h)
            noeud.replace_with(BeautifulSoup(h, 'html.parser'))
    return str(soup)


def garder_citees(corps, bib, n):
    """Une référence de la bibliographie du corrigé doit être citée (et cliquable) dans le texte : les autres
    sont retirées, et les renvois renumérotés (demande de l'auteur, 17 décembre 2026, 17 h 06)."""
    utiles = sorted({int(x) for x in re.findall(rf'href="#bib-{n}-(\d+)"', corps)})
    nouveau = {old: k for k, old in enumerate(utiles, 1)}
    corps = re.sub(rf'href="#bib-{n}-(\d+)"', lambda m: f'href="#bib-{n}-{nouveau[int(m.group(1))]}"', corps)
    return corps, [bib[i - 1] for i in utiles]


def esc_txt(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def _apa_strict(h):
    """Année seule entre parenthèses (sans mois ni jour) et INSEE en capitales, comme dans la bibliographie
    du cours (demandes de l'auteur du 17 décembre 2026, 16 h 44)."""
    h = re.sub(r'^(\s*(?:<[^>]+>)*\s*)(?:Insee|INSEE)(?:\s*[–-]\s*Institut national de la statistique et des études économiques)?\.?(?=\s*\()',
               r'\1INSEE', h)
    h = re.sub(r'\((\d{4}[a-z]{0,2}),\s*[^()]{1,40}?\)', r'(\1)', h, count=1)
    h = re.sub(r'\bVie Publique\b', 'Vie publique', h)
    h = re.sub(r'\s+·\s*\.?(?=\s*(?:<a\b|$))', '', h)       # séparateur de liens resté seul (« ·. pdf doi »)
    # « Eurostat. (2025) » : pas de point entre un auteur institutionnel et l'année, comme dans le cours
    h = re.sub(r'^((?:\s*<[^>]+>)*[^()]{0,200}?[A-Za-zÀ-ÿ’)]{2,})\.\s+\((\d{4})', r'\1 (\2', h, count=1)
    return h


import noms_sigles as _ns
_LIB_C10 = [(re.escape(_s), _n) for _s, _n in _ns.LONG.items()] + [
    (r'(?:Entreprendre[ .])?Service[- .]?[Pp]ublic(?:\.(?:gouv\.)?fr)?', 'Direction de l’information légale et administrative'),
    (r'Organisation des Nations unies pour l’alimentation et l’agriculture', 'FAO'),
    (r'Actu-[Jj]uridique', 'Actu juridique'),
    (r'Direction générale des finances publiques', 'Direction générale des Finances publiques'),
    (r'FMI', 'Fonds monétaire international'),
    (r'IRIS', 'Institut de relations internationales et stratégiques'),
    (r'Ministère de la Transition écologique et solidaire', 'Ministère de la Transition écologique'),
]


def libelles_c10(h):
    """Lot C10 (19/12/2026) : mêmes libellés d'auteur dans les appels de citation et les notices des corrigés."""
    for motif, nouveau in _LIB_C10:
        h = re.sub(r'(<a class="cite"[^>]*>|<p id="bib-[^"]*">)' + motif + r'(?=\.? \()', lambda m: m.group(1) + nouveau, h)
    h = re.sub(r'\s*\((?:site web |page |série )?consulté(?:e)? le [^)<]*\)', '', h)
    h = re.sub(r',\s*(?:page |série )?consulté(?:e)? le \d{1,2}(?:er)? \w+ \d{4}', '', h)
    return h


def _epurer_c10(t):
    """Lot C10 (19/12/2026) : DILA pour Service-public, FAO, Actu juridique ; pas de date de consultation en bibliographie."""
    t = re.sub(r'^(?:Entreprendre[ .])?Service[- .]?[Pp]ublic(?:\.(?:gouv\.)?fr)?(?= \(\d{4}|\. \(\d{4})', 'Direction de l’information légale et administrative', t)
    t = re.sub(r'^Organisation des Nations unies pour l’alimentation et l’agriculture(?= \(\d{4}|\. \(\d{4})', 'FAO', t)
    t = re.sub(r'^FMI(?= \(\d{4})', 'Fonds monétaire international', t)
    t = re.sub(r'^Observatoire français des conjonctures économiques \(OFCE\)(?= \(\d{4})', 'Observatoire français des conjonctures économiques', t)
    t = _ns.R_DEBUT.sub(lambda m: _ns.LONG[m.group(1)], t)   # sigles en toutes lettres (23 décembre 2026, 20 h 23)
    t = re.sub(r'^IRIS(?= \(\d{4})', 'Institut de relations internationales et stratégiques', t)
    t = t.replace('Ministère de la Transition écologique et solidaire', 'Ministère de la Transition écologique')
    t = t.replace('Direction générale des finances publiques', 'Direction générale des Finances publiques')
    t = t.replace('Actu-juridique', 'Actu juridique').replace('Actu-Juridique', 'Actu juridique')
    t = re.sub(r'\s*\((?:site web |page |série )?consulté(?:e)? le [^)]*\)', '', t)
    t = re.sub(r',\s*(?:page |série )?consulté(?:e)? le [^.,;]*', '', t)
    return t


def _lettre_juridique(h):
    """Notice « Légifrance (2019). … » ou « Union européenne (2019). … » d'un corrigé : même lettre a, b… que dans la
    bibliographie générale (lettres_annales.json), comme les notices de droit_sources (21 décembre 2026)."""
    import json, unicodedata
    corps = re.sub(r'<a class="lien-ref"[^>]*>[^<]*</a>', '', h)
    txt = re.sub(r'\s+', ' ', BeautifulSoup(corps, 'html.parser').get_text(' ')).strip()
    m = re.match(r'(Légifrance|Union européenne)\.? \((\d{4})\)\. (.*?)(?:\s+https?://\S+)?$', txt)
    if not m:
        return h
    try:
        lettres = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lettres_annales.json'), encoding='utf-8'))
    except (OSError, ValueError):
        return h
    red = lambda x: re.sub(r'[^a-z0-9]+', '', unicodedata.normalize('NFKD', x.lower()).encode('ascii', 'ignore').decode())
    l = lettres.get(f"{red(m.group(1))}|{m.group(2)}|{red(m.group(3))[:80]}")
    if not l:
        return h
    return re.sub(r'(' + m.group(1) + r'\.? \()' + m.group(2) + r'\)', lambda x: x.group(1) + m.group(2) + l + ')', h, count=1)


def bibliographie(refs):
    morceaux = []
    for r in refs:
        t = _epurer_c10(_vers_marques(r))
        if not t or len(t) < 12:
            continue
        # deux références collées : coupure après une adresse suivie d'un nouvel auteur daté
        t = t.replace('\u200b', '').replace('136146.\x01TBF\x02', '136–146').replace('136146.', '136–146.')
        coupes = [m.end(1) for m in re.finditer(r'(https?://\S+)\s+(?=[A-ZÉ][^()]{2,90}?\(\d{4}[^)]*\)\.)', t)]
        # deux références sans adresse collées : « … 219-237. Bénassy-Quéré, A., … (2019). … », « … RTBF Slate. (2014, août 7). … »
        for m_ in re.finditer(r'(?<=[.?!»”\x02])\s+(?=(?:[A-ZÉÀ][\w’\'-]+(?:\s[\w’\'-]+)?,\s(?:[A-ZÉ]\.\s?-?){1,3}[^()]{0,160}?|[A-ZÉ][\w’\'-]{1,30}\.\s)\(\d{4}[^)]{0,20}\)\.)', t):
            if m_.start() > 25 and re.search(r'\(\d{4}', t[:m_.start()]):
                coupes.append(m_.start())
        coupes = sorted(set(coupes))
        debut = 0
        for c in coupes:
            morceaux.append(t[debut:c])
            debut = c
        morceaux.append(t[debut:])
    # une référence coupée sur plusieurs paragraphes dans la source : la suite (titre seul, revue, adresse) rejoint son début
    recolles = []
    for t in morceaux:
        brut = re.sub(r'[\x01\x02\x03]', '', t).strip()
        sans_url = re.sub(r'https?://\S+', '', brut).strip()
        debut_ref = re.match(r'^[^()]{1,260}?\((?:\d{4}|s\.\s?d\.|n\.\s?d\.|sans date)', sans_url) is not None
        suite = False
        if recolles and not debut_ref:
            p_ = re.sub(r'[\x01\x02\x03]', '', recolles[-1]).strip()
            p_url = re.search(r'https?://', p_) is not None
            if not sans_url:
                suite = True                                   # adresse seule
            elif re.search(r'\((?:\d{4}|s\.\s?d\.)[^)]*\)\.?$', p_):
                suite = True                                   # le début ne contient que les auteurs et l'année
            elif not p_url and (not p_.endswith('.') or t.lstrip().startswith('\x01') or sans_url[:1].islower() or len(sans_url) < 80):
                suite = True                                   # titre, revue ou éditeur sur la ligne suivante
        if suite:
            recolles[-1] = recolles[-1].rstrip() + ' ' + t.strip()
        else:
            recolles.append(t)
    morceaux = recolles
    import annales_dois
    vus, sortie = set(), []
    for t in morceaux:
        t = annales_dois.completer(t)
        if not t:
            continue
        h = _apa_strict(_une_ref(t))
        # auteurs institutionnels développés et uniformisés (demandes de l'auteur, 21 décembre 2026)
        for _a, _b in ((r'SDES(?:, Ministère de la Transition écologique| \(Service des données et études statistiques\))?', 'Service des données et études statistiques'),
                       (r'Vie-publique\.fr', 'Vie publique'), (r'OMC', 'Organisation mondiale du commerce'),
                       (r'OFDT', 'Observatoire français des drogues et des tendances addictives')):
            h = re.sub(r'^((?:<[^>]+>)*)' + _a + r'(?=\.?\s*\()', lambda m_, b_=_b: m_.group(1) + b_, h)
        # actes de l'Union notés en anglais ou au nom du Parlement et du Conseil : auteur « Union européenne » et titre
        # officiel complet en français, comme les notices de droit_sources (21 décembre 2026)
        _pl = re.sub(r'<[^>]+>', '', h)
        _mu = re.match(r'\s*(?:Parlement européen et (?:du )?Conseil|European Parliament and (?:the )?Council|Union européenne)\.?\s*\((\d{4})[a-z]?\)\.\s*'
                       r'(?:Regulation|Règlement|Directive)\s*\((?:EU|UE)\)\s*(?:No\s*|n°\s*)?(\d{4}/\d+)', _pl)
        if _mu:
            import droit_sources as _ds
            if _mu.group(2) in _ds.TITRES_UE:
                _liens = ' '.join(re.findall(r'<a class="lien-ref"[^>]*>[^<]*</a>', h))
                h = f'Union européenne ({_mu.group(1)}). {_ds.TITRES_UE[_mu.group(2)]}. Journal officiel de l’Union européenne.' + (' ' + _liens if _liens else '')
        import biblio as _bb
        # raison sociale : « Bain & Company » garde son esperluette (24 décembre 2026)
        h = re.sub(r'^((?:<[^>]+>)*)(Bain|McKinsey|White|Latham) et (Company|Case|Watkins)\b', r'\1\2 &amp; \3', h)
        h = _bb.initiale_unique(h)
        h = _lettre_juridique(h)
        # APA 7 (21 décembre 2026) : pas de lieu d'édition après l'éditeur (« Dunod, Paris. » devient « Dunod. »)
        h = re.sub(r'(?<=[\w)]), (?:Paris|Londres|London|New York|Genève|Geneva|Bruxelles|Cambridge|Oxford|Boston|Chicago|Princeton|Washington)\.(?=\s*(?:<a |$))', '.', h)
        # texte juridique : titre en romain, comme dans les notices du cours (« <i>Article L</i>. 123-12 » corrigé)
        if re.match(r'\s*(?:Légifrance|Union européenne)\.? \(\d{4}[a-z]{0,2}\)\.\s*(?:<i>)?\s*(?:Articles?|Loi|Décret|Ordonnance|Code|Arrêté|Règlement|Directive|Décision)\b',
                    re.sub(r'</?(?!i\b)[^>]+>', '', h)):
            h = re.sub(r'</?i>', '', h)
        k = _cle_tri(h)[:200]
        if k in vus:
            continue
        vus.add(k)
        sortie.append(h)
    sortie.sort(key=_cle_tri)
    return sortie


def _absent_propre(h):
    """« Document non reproduit : 17 odd. » : texte de remplacement de l'image trop sibyllin retiré,
    point final doublé corrigé (demande de l'auteur, 19/12/2026)."""
    def f(m):
        alt = m.group(1).strip().rstrip('.').strip()
        if len(re.findall(r'[A-Za-zÀ-ÿ]{3,}', alt)) < 2:
            return 'Document non reproduit.'
        return f'Document non reproduit : {alt[:1].lower() + alt[1:] if not alt[:2].isupper() else alt}.'
    return re.sub(r'Document non reproduit\s*:\s*([^<]*?)\.+(?=\s*<|$)', f, h)


def doc_html(d, num, replie=False):
    tete = (f'Document{NB}{num}' if num else 'Document')      # « Document 3 », comme dans les corrigés (demande de l'auteur, 25 décembre 2026, 16 h 31)
    ref = lier(d.get('ref') or '')
    if d.get('lien'):
        _lab = f'sujet officiel, p.{NB}{d["lien_page"]}' if d.get('lien_page') else d.get('lien_lab', 'lien')
        ref += f' <a class="lien-ref" href="{esc(d["lien"])}">{_lab}</a>'
    _vide = d.get('ouvert') and d.get('html') and '<img' not in d['html'] and '<table' not in d['html'] \
        and len(re.sub(r'<[^>]+>', '', d['html']).strip()) < 200 and d.get('_cle') in annales_resumes_longs.RESUMES_DOC
    if d.get('ouvert') and d.get('html') and not _vide:
        corps = f'<div class="ann-doc-corps">{d["html"]}</div>'
    elif annales_resumes_longs.resume_long(d.get('ref'), d.get('_cle')):
        paras = annales_resumes_longs.resume_long(d.get('ref'), d.get('_cle'))
        corps = ('<div class="ann-resume-long"><p class="ann-resume-t">Résumé du document</p>' + ''.join(f'<p>{x}</p>' for x in paras)
                 + '<p class="ann-doc-absent">Texte non reproduit : ce résumé en présente le contenu.</p></div>')   # sans renvoi au lien (demande de l'auteur, 19/12/2026)
    elif d.get('resume'):
        corps = f'<p class="ann-resume"><span>Résumé</span>{esc(d["resume"])}</p><p class="ann-doc-absent">Texte non reproduit.</p>'
    else:
        corps = '<p class="ann-doc-absent">Document non reproduit.</p>'
    if replie:
        return (f'<details class="ann-doc"><summary><span class="ann-doc-n">{tete}</span><span class="ann-doc-ref">{ref}</span></summary>'
                f'{corps}</details>')
    return f'<div class="ann-doc"><p class="ann-doc-tete"><span class="ann-doc-n">{tete}</span><span class="ann-doc-ref">{ref}</span></p>{corps}</div>'


def numeroter(h):
    """Questions d'exercice « (1) … » en pastilles comme les problèmes ; sous-questions « (a) » ou « a) » en a., b., c."""
    h = re.sub(r'<p>\s*(?:<strong>)?\((\d{1,2})\)(?:</strong>)?\s*', r'<p class="q"><span class="q-n">\1</span>', h)
    h = re.sub(r'<p>\s*(?:<strong>)?(\d{1,2})\)(?:</strong>)?\s+', r'<p class="q"><span class="q-n">\1</span>', h)
    h = re.sub(r'<p>\s*(?:<strong>)?\(?([a-h])\)(?:</strong>)?\s+', r'<p class="q q2"><span class="q-l">\1.</span>', h)
    return h


def page_qcm(ep, conc):
    court, nom = conc[1], conc[2]
    h = [f'<nav class="fil" aria-label="Fil d’Ariane"><a href="../annales.html">Annales</a> › <a href="../annales.html#c-{ep["concours"]}">{esc(court)}</a></nav>',
         f'<h1 class="titre">{esc(ep["label"])}</h1>',
         f'<p class="ann-meta">{esc(nom)}<br>{len(ep["qcm"])} questions · une seule bonne réponse par question</p>',
         f'<form class="qcm" data-qcm="{esc(ep["id"])}">']
    theme = None
    for i, q in enumerate(ep['qcm'], 1):
        if q['theme'] != theme:
            theme = q['theme']
            h.append(f'<h2 class="qcm-theme">{esc(theme)}</h2>')
        opts = ''.join(f'<label class="qcm-opt"><input type="radio" name="q{i}" value="{j}"><span>{esc(o)}</span></label>'
                       for j, o in enumerate(q['options'], 1))
        h.append(f'<fieldset class="qcm-q" data-bonne="{q["reponse"] or ""}"><legend><span class="q-n">{i}</span>{esc(q["texte"])}</legend>{opts}</fieldset>')
    h.append('<div class="qcm-fin"><button type="button" class="b-plein" data-qcm-corriger>Corriger</button>'
             '<button type="button" class="b-filet" data-qcm-raz>Recommencer</button><span class="qcm-score" aria-live="polite"></span></div></form>')
    return f"{court} · {ep['label']}", ''.join(h)


BIB_ANNALES = []   # références de tous les corrigés, reprises dans la bibliographie générale


def ann_court(ep):
    """Étiquette courte d'une épreuve pour la bibliographie générale : « CB1 2027 », « 2026 »."""
    return f"CB{ep['cb_n']}" if ep.get('cb_n') else str(ep['annee'])


# Nouveaux concours blancs (24 décembre 2026) : chaque chiffre du corrigé renvoie à sa source ; « document 4 » mène au document 4
# du dossier de la page (survol : sa référence ; clic : le document s'ouvre).


def lier_documents(page):
    i = page.find('<div class="corrige-texte')
    if i < 0:
        return page
    nums = []

    def ancre(m):
        n = re.sub(r'\D', '', re.sub(r'<[^>]+>', '', m.group(1)).split('\u00a0')[-1].split(' ')[-1])
        if not n or n in nums:
            return m.group(0)
        nums.append(n)
        return f'<span class="ann-doc-n">{m.group(1)}</span><span class="ann-doc-ref" id="doc-{n}">'
    tete = re.sub(r'<span class="ann-doc-n">(.*?)</span><span class="ann-doc-ref">', ancre, page[:i], flags=re.S)
    L = re.split(r'(<[^>]+>)', page[i:])

    def lien(m):
        return f'<a class="cite ren-doc" href="#doc-{m.group(1)}">document\u00a0{m.group(1)}</a>' if m.group(1) in nums else m.group(0)
    def liens(m):                                    # « documents 8 et 9 »
        a = re.findall(r'\d+', m.group(0))
        if any(n not in nums for n in a):
            return m.group(0)
        x = f'<a class="cite ren-doc" href="#doc-{a[0]}">documents\u00a0{a[0]}</a>'
        return x + re.sub(r'\d+', lambda k: f'<a class="cite ren-doc" href="#doc-{k.group(0)}">{k.group(0)}</a>', m.group(0)[len('documents ') + len(a[0]):])
    L[::2] = [re.sub(r'\bdocuments[ \u00a0\u202f]\d{1,2}(?:, \d{1,2})* et \d{1,2}(?!\d|,\d)', liens, x) for x in L[::2]]
    L[::2] = [re.sub(r'\bdocument[ \u00a0\u202f](\d{1,2})(?!\d|,\d)', lien, x) for x in L[::2]]
    return tete + ''.join(L)


def page_epreuve(ep, conc, glos_aff, ident, auteurs):
    court, nom, nature_c = conc[1], ep.get('nom') or conc[2], conc[3]
    titre = f"{court} · {ann_label(ep)}"
    an = ep['annees']
    prop = ''
    h = [f'<nav class="fil" aria-label="Fil d’Ariane"><a href="../annales.html">Annales</a> › <a href="../annales.html#c-{ep["concours"]}">{esc(court)}</a></nav>',
         f'<h1 class="titre">{esc(ep["label"])}</h1>',
         f'<p class="ann-meta">{"<strong>" + esc(court) + "</strong> · " if not nom.startswith(court) else ""}{esc(nom)}<br>{esc(meta(ep, conc))}{"<br>" + prop if prop else ""}</p>',
         annales_liens_officiels.ligne(ep['id'])]
    # énoncé
    h.append('<section class="ann-enonce" id="enonce"><h2>Énoncé</h2>')
    def _n(x):
        return re.sub(r'\W+', '', (x or '').lower())
    titres = {_n(s['titre']) for s in ep['sujets']}
    # INSP : le vrai sujet (mise en situation « Vous êtes chargé(e) de mission… ») remplace le thème dans l'encadré ;
    # le rappel réglementaire de l'épreuve et la ligne « Note opérationnelle… Durée » sont omis (demande de l'auteur, 18/12/2026)
    mise_en_situation = []
    if ep['concours'] == 'insp':
        mise_en_situation = [c for c in ep.get('consigne') or []
                             if re.match(r'(?i)^(vous|en tant que)', c)]
    if ep.get('mise'):   # texte exact du sujet officiel (annales_officiels.py, 19/12/2026 ; annales_fph.py, 22/12/2026)
        mise_en_situation = ep['mise']
    for c in ep.get('consigne') or []:
        if re.match(r'(?i)^réponse à des', c) or (c.upper() == c and re.search(r'[A-Z]{3}', c)):
            continue   # bandeaux en capitales de la copie Word (« ADMINISTRATEUR TERRITORIAL (CONCOURS EXTERNE)… »)
        if _n(c) in titres or c in mise_en_situation:
            continue   # sujet recopié dans la consigne (INET interne) ou repris dans l'encadré (INSP)
        if re.search(r'(?i)questions? doi(?:t|vent) être traitée|ne devra(?:it)? pas excéder', c):
            continue   # rappels jugés inutiles (demande de l'auteur, 18/12/2026)
        if ep['concours'] == 'insp' and re.match(r'(?i)^(l’épreuve a pour objet|note opérationnelle, à partir|documents joints)', c):
            continue
        if re.match(r'(?i)^(l’épreuve|vous|en tant que|à partir|a partir|le candidat|les .* questions|chaque réponse)', c) or len(c) > 60:
            h.append(f'<p class="ann-consigne">{esc(c)}</p>')
    plusieurs = len(ep['sujets']) > 1
    for s in ep['sujets']:
        tete = f'<span class="pastille">{s["n"]}</span>' if plusieurs else ''
        _pt = s.get('points') or (re.search(r'\(\s*(\d+)\s*points?\s*\)', s['titre']) or [None, None])[1]
        pts = f'<span class="ann-pts">{_pt}{NB}points</span>' if _pt else ''
        diff = ''
        if False and s.get('difficulte'):   # étoiles de difficulté retirées partout (IFP le 18/12, la seule page restante police-cb5-2025 le 19/12/2026)
            d = s['difficulte']
            diff = f' <span class="ann-diff" title="Difficulté{NB}: {DIFF.get(d, "")}">{"★" * d}{"☆" * (4 - d)}</span>'
        lab = ''   # « Énoncé » coiffe déjà l'encadré : pas de libellé « Sujet » (demande de l'auteur, 19/12/2026)
        t_aff = s['titre']
        ligne = (lab + pts + diff).strip()
        ligne = f'<div class="ann-sujet-t">{ligne}</div>' if ligne else ''
        if mise_en_situation and not plusieurs:
            q = ''.join(f'<p class="ann-q ann-q-long">{esc(c)}</p>' for c in mise_en_situation)
        elif ep['concours'] == 'cfp' and s.get('question'):
            q = f'<p class="ann-q">{esc(s["question"])}</p>'   # CFP : la seule question, sans l'intitulé du thème du programme
        else:
            t_aff = s['titre']
            if True:   # tous concours (demande de l'auteur, 19/12/2026 ; DGCCRF seule le 18/12)
                # « Analyse de documents : en vous appuyant… » → la consigne seule ; un titre d'article
                # suivi du barème (« … ( 7 points ) ») cède la place à la consigne de l'énoncé (demande de l'auteur, 18/12/2026)
                t_aff = re.sub(r'(?i)^analyse de (?:documents?|textes?)\s*[.:]\s*', '', t_aff)
                t_aff = t_aff[:1].upper() + t_aff[1:]
                if ep['id'] == 'dgccrf-gea-cb4-2027':
                    t_aff = t_aff.replace('l’article du Monde ci-après', 'l’article de Capital ci-après')   # article publié par Capital (19/12/2026)
                if re.search(r'\(\s*\d+\s*points?\s*\)', t_aff) and s.get('enonce'):
                    t_aff = re.sub(r'\s+', ' ', re.sub('<[^>]+>', ' ', s['enonce'])).strip()
            q = f'<p class="ann-q">{esc(t_aff)}</p>'
            if s.get('question') and s['question'] != s['titre']:
                q += f'<p class="ann-q2">{esc(s["question"])}</p>'
        h.append(f'<div class="ann-sujet">{tete}<div class="ann-sujet-c">{ligne}{q}')
        if s.get('enonce') and ('<img' in s['enonce'] or _n(re.sub('<[^>]+>', '', s['enonce'])) not in _n(t_aff) + _n(s['titre']) + _n(s.get('question'))):   # figure sans légende : toujours affichée (24 décembre 2026)
            h.append(f'<div class="ann-enonce-texte">{numeroter(_absent_propre(s["enonce"]))}</div>')   # (consigne déjà reprise dans l'encadré : omise)
        h.append('</div></div>')
    # documents d'appui d'un sujet : hors de l'encadré, en dossier documentaire comme pour l'INSP (demande de l'auteur, 18/12/2026)
    for s in ep['sujets']:
        if s.get('support') and (s['support'].get('docs') or []):
            docs_s = s['support']['docs']
            vise = f' (sujet{NB}{s["n"]})' if plusieurs else ''
            h.append(f'<h3>Dossier documentaire{vise}</h3><div class="ann-dossier">'
                     '<p class="ann-support"><button type="button" class="b-lien" data-deplier>Tout déplier</button></p>')
            for j, d in enumerate(docs_s, 1):
                h.append(doc_html(annales_documents.traiter(d, f"{ep['id']}#s{s['n']}-{j}"), j, replie=True))
            h.append('</div>')
    docs = ep.get('documents') or []
    if docs:
        h.append('<h3>Dossier documentaire</h3><div class="ann-dossier">'
                 '<p class="ann-support"><button type="button" class="b-lien" data-deplier>Tout déplier</button></p>')
        for d in annales_documents.deplacer_notes(docs):
            h.append(doc_html(annales_documents.traiter(d, f"{ep['id']}#{d['k']}"), d['k'], replie=True))
        h.append('</div>')
    elif ep['type'] in ('note', 'dossier'):
        h.append('<p class="ann-support">Le dossier documentaire de ce sujet n’a pas pu être reconstitué document par document ; il n’est pas reproduit ici.</p>')
    if ep.get('duree'):
        h.append(f'<div class="minuteur" data-duree="{int(ep["duree"] * 3600)}"><span class="m-lab">Composer en temps limité</span>'
                 f'<span class="m-temps" aria-live="off">{int(ep["duree"])}:{int(ep["duree"] * 60) % 60:02d}:00</span>'
                 f'<button type="button" class="b-plein" data-m="go">Démarrer</button><button type="button" class="b-filet" data-m="raz">Réinitialiser</button></div>')
    h.append('</section>')
    # corrigés
    for s in ep['sujets']:
        typ = type_sujet(ep, s)
        ancre = f'sujet-{s["n"]}'
        t2 = f'Corrigé du sujet{NB}{s["n"]}' if plusieurs else 'Corrigé'
        from annales_timbres import timbre as _timbre
        corps = _timbre(ep, s) + numeroter(re.sub(r'<p class="proposition">(?:<strong>)?(Proposition\s*\d+\s*\.?)(?:</strong>)?',
                                              r'<p class="proposition"><strong>\1</strong>', s['corrige']))
        bib = bibliographie(s['refs'])
        # auteurs uniformisés dans le texte avant le rattachement des citations à la bibliographie (21 décembre 2026)
        import majuscules as _maj
        for _r, _rep in _maj.MINISTERES:
            corps = _r.sub(_rep, corps)
        if bib:
            corps = lier_citations(corps, bib, s['n'])
            import droit_sources
            corps = droit_sources.lier(corps, bib, s['n'])   # textes juridiques des corrigés DGCCRF (19/12/2026)
            # anciennes tournures (« publiée par Légifrance (2025) », « consultable sur … ») : « , accessible sur … , »
            corps = re.sub(r'(?:,\s*|\s+)(?:publiée?s?\s+par|consultables?\s+sur)\s+(<a class="cite"[^>]*>Légifrance[^<]*</a>)(\s*)(?=(.))',
                           lambda m_: ', accessible sur ' + m_.group(1) + ('' if re.match(r'[,.;:)!?»]', m_.group(3)) else ',') + m_.group(2), corps)
            corps, bib = garder_citees(corps, bib, s['n'])
            corps = re.sub(r'\b(La\s+)(<a class="cite"[^>]*>)(?=Croix\b)', r'\2\1', corps)   # « La Croix et Financer Accompagner Impacter Rassembler (2025) » : l'article fait partie du titre du journal (23/12/2026)
        for b in bib:
            BIB_ANNALES.append({'h': b, 'u': f'annales/{ep["id"]}.html#{ancre}',
                                'l': f'{ep.get("court_bib") or court} {ann_court(ep)}' + (f', sujet {s["n"]}' if plusieurs else '')})
        if bib:
            corps += ('<section class="biblio ann-biblio"><h3 class="biblio-titre">Bibliographie du corrigé</h3>'
                      + ''.join(f'<p id="bib-{s["n"]}-{i}">{b}</p>' for i, b in enumerate(bib, 1)) + '</section>')
        h.append(f'<section class="ann-corrige" id="{ancre}"><h2>{t2}</h2>'
                 + (f'<p class="ann-titre-rappel">{esc(_sans_bareme(_intitule(s)))}</p>' if plusieurs else '') +
                 f'<details class="ann-det"><summary>Afficher le corrigé</summary>'
                 + ('' if s.get('repris') else
                    '<p class="ann-avert">Rédigé hors des conditions de l’épreuve, ce corrigé est plus développé qu’une copie en temps limité : il montre ce vers quoi tendre.</p>') +
                 f'<div class="corrige-texte{" note-admin" if typ == "note" else ""}">{corps}</div></details>'
                 f'<details class="ann-det"><summary>Grille d’autoévaluation</summary>{grille_html(ep, s, typ, glos_aff, ident, auteurs)}</details>'
                 f'</section>')
    page = ''.join(h).replace('@RACINE@', '../')
    # 1er → 1<sup>er</sup> (hors balises et formules)
    page = re.sub(r'>[^<]*\b1er\b[^<]*', lambda m: re.sub(r'\b1er\b', '1<sup>er</sup>', m.group(0)), page)
    import annales_renvois_documents                 # « document N » pour toute source du dossier (25/12/2026, 14 h 49)
    page = lier_documents(annales_renvois_documents.completer(page, ep['id']))
    return titre, page


# libellés courts des concours dans la barre fixe de la page Annales
CHIPS = {'aam': 'AAM', 'an': 'AN et Sénat', 'dgccrf': 'DGCCRF économie', 'dgccrf-gea': 'DGCCRF gestion'}

# ifp-officiel-2026-qrc : devenu ifp-officiel-2027 (22/12/2026) ; ifp-officiel-2026, retiré à tort le même jour, est rétabli
SUPPRIMEES = {'dh-cb4-2026', 'dh-cb5-2026', 'dh-cb2-2025', 'ifp-officiel-2026-qrc'}


def ecrire(base, ecrire_fichier, page_simple, fiches, ident, auteurs):
    """Écrit annales.html et annales/*.html ; renvoie les entrées pour la recherche."""
    with open(os.path.join(ICI, 'annales_donnees', 'epreuves.json'), encoding='utf-8') as f_:   # faute d'accord d'un énoncé (INSP, circuits courts), 23/12/2026
        d = json.loads(f_.read().replace('l’efficacité économiques des', 'l’efficacité économique des')
                       .replace('Défis et les opportunités', 'Défis et opportunités'))
    # doublons exacts des concours blancs IFP n° 1 et 2 (mêmes sujets, mêmes corrigés), retirés le 22 décembre 2026 ; voir redirections.py
    d['epreuves'] = [e for e in d['epreuves'] if e['id'] not in ('ifp-cb3-2027', 'ifp-cb4-2027')]
    # Dissertations retirées à la demande de l'auteur (format inadapté), 18/12/2026
    d['epreuves'] = [e for e in d['epreuves'] if e['id'] not in SUPPRIMEES]
    # IFP : écrit n° 2 rénové, 2 h 30 et coefficient 3 (arrêté du 1er juillet 2024, à partir de la session 2026)
    for e in d['epreuves']:
        if e['concours'] == 'ifp' and not e.get('officielle'):
            e['duree'], e['coef'] = 2.5, 3
        if e['concours'] == 'an' and not e.get('officielle'):
            e['coef'] = 4   # coefficient de l'épreuve à l'Assemblée nationale et au Sénat (brochures des concours)
        if e['id'] == 'ifp-officiel-2026':
            e['duree'], e['coef'], e['label'] = 2.5, 3, 'Session 2026'
            e['consigne'] = ['Analyse économique, questions à réponses courtes. Les quatre questions doivent être traitées, dans l’ordre choisi par le candidat, en 20 lignes au maximum chacune.']
    for f_ in SUPPRIMEES:
        if os.path.exists(os.path.join(base, 'annales', f_ + '.html')):
            os.remove(os.path.join(base, 'annales', f_ + '.html'))
    import annales_reelles
    print(annales_reelles.ajouter(d), 'sujets réels ajoutés aux annales')
    import annales_reprise
    print(annales_reprise.appliquer(d), 'corrigés d’annales repris (étape 4 ter)')
    for e in d['epreuves']:
        if e['id'] == 'ifp-officiel-2026':   # schéma de la question n° 1 redessiné, l'intitulé d'origine rétabli (après l'appariement des corrigés par le titre)
            e['sujets'][0]['titre'] = 'Identifiez et expliquez le principe illustré par le schéma ci-dessous. Quelle en est la limite en économie ouverte ?'
            e['sujets'][0]['enonce'] = annales_reelles.IFP2026_SCHEMA
    import annales_officiels
    print(annales_officiels.appliquer(d), 'documents ajoutés aux annales réelles de 2026')
    import annales_fph_rubriques
    print(annales_fph_rubriques.regrouper(d), 'épreuves réunies dans FPH externe et FPH interne')
    numeroter_cb(d)
    # intitulés : « Analyse de documents : », « Analyse de textes. » retirés, la consigne vient directement (19/12/2026)
    for e_ in d['epreuves']:
        for s_ in e_['sujets']:
            t_ = re.sub(r'(?i)^analyse de (?:documents?|textes?)\s*[.:]\s*', '', s_['titre'])
            if e_['id'] == 'dgccrf-gea-cb4-2027':
                t_ = t_.replace('l’article du Monde ci-après', 'l’article de Capital ci-après')
            s_['titre'] = t_[:1].upper() + t_[1:]
            if e_['concours'] == 'cfp' and not e_.get('officielle'):      # la question posée, telle que dans l'énoncé (26/12/2026)
                s_['intitule'] = s_.get('question') or s_['titre'].split('. ', 1)[-1]
            if e_['id'] == 'dgccrf-cb3-2027' and s_['titre'].startswith('Emmanuel Macron met'):      # le titre était celui de l'article joint (26/12/2026) : première phrase de l'énoncé
                s_['intitule'] = 'En vous appuyant sur l’article du Monde du 10 novembre 2021 ci-après et sur vos connaissances personnelles, vous expliquerez dans quelle mesure les réformes du marché du travail proposées par le président de la République, Emmanuel Macron, pourraient permettre de maintenir le modèle de redistribution à la française d’une part, et de lutter contre le chômage d’autre part.'
                assert s_['intitule'][:60] in (s_.get('question') or s_.get('texte') or str(s_)), 'énoncé DGCCRF modifié'
    conc = {c[0]: c for c in d['concours']}
    # termes du glossaire : intitulé et clefs du cours, en minuscules
    glos = []
    for k, f in fiches.items():
        for t in {f['aff']} | set(f['cles']):
            glos.append((norm(re.sub(r'\s*\([^)]*\)\s*$', '', t)), k))
    glos.sort(key=lambda x: -len(x[0]))
    AFF.clear()
    AFF.update({k: f['aff'].replace("'", '’') for k, f in fiches.items()})
    CLE_G.clear()
    CLE_G.update({k: sorted(f['cles'])[0] for k, f in fiches.items() if f.get('cles')})
    glos_aff = glos
    pages = {}
    titres = {}
    recherche = []
    BIB_ANNALES.clear()
    for ep in d['epreuves']:
        c = conc[ep['concours']]
        if ep['type'] == 'qcm':
            t, h = page_qcm(ep, c)
            u = f'annales/{ep["id"]}.html'
            pages[u] = h
            titres[u] = t
            recherche.append({'t': ep['label'], 'u': u, 'c': c[1]})
            continue
        t, h = page_epreuve(ep, c, glos_aff, ident, auteurs)
        u = f'annales/{ep["id"]}.html'
        pages[u] = h
        titres[u] = t
        for s in ep['sujets']:
            recherche.append({'t': _sans_bareme(_intitule(s)), 'u': u + (f'#sujet-{s["n"]}' if len(ep['sujets']) > 1 else ''), 'c': f'{c[1]} · {ann_label(ep)}'})
    pages, err = rendre_formules(pages)
    os.makedirs(os.path.join(base, 'annales'), exist_ok=True)
    for f in os.listdir(os.path.join(base, 'annales')):
        if f.endswith('.html'):
            os.remove(os.path.join(base, 'annales', f))
    for u, h in pages.items():
        h = libelles_c10(h)
        ecrire_fichier(base, u, page_simple(u, titres[u], h, 'annales', scripts=('assets/js/annales.js',), katex=True))
    # index
    import annales_themes
    nb_theme = {}
    for e in d['epreuves']:
        for s in e['sujets']:
            s['_themes'] = annales_themes.themes(s)
            for t in s['_themes']:
                nb_theme[t] = nb_theme.get(t, 0) + 1
    # barre fixe : concours (repère de la section lue) et thématique (demande de l'auteur du 22 décembre 2026, 10 h 02)
    corps = ['<h1 class="titre">Annales</h1>',
             '<div class="ann-barre"><div class="ann-filtre" hidden><label for="ann-theme">Thématique</label>'
             '<select id="ann-theme"><option value="">Toutes</option>' + ''.join(
                 f'<option value="{k}">{esc(t)} ({nb_theme[k]})</option>' for k, t in annales_themes.THEMES if nb_theme.get(k)) + '</select>'
             '<span class="ann-compte" role="status"></span></div>'
             '<nav class="ann-chips" aria-label="Concours">' + ''.join(
                 f'<a href="#c-{k}">{esc(CHIPS.get(k, c[1]))}</a>' for k, c in conc.items() if any(e['concours'] == k for e in d['epreuves'])) + '</nav></div>']
    for k, c in conc.items():
        eps = [e for e in d['epreuves'] if e['concours'] == k]
        if not eps:
            continue
        eps.sort(key=lambda e: (not e['officielle'], -max(e['annees']) if e['officielle'] else e['cb_n'], e['id'].replace('d3s-', 'dz-')))
        corps.append(f'<section class="ann-concours" id="c-{k}"><h2>{esc(c[1])}<span class="ann-nom">{esc(c[2])}</span></h2>'
                     f'<p class="ann-nature">{esc(c[3])}</p><ul class="ann-liste">')
        for e in eps:
            sj = ''.join(f'<span class="ann-s" data-t="{" ".join(s["_themes"])}">{esc(_sans_bareme(_intitule(s)))}</span>' for s in e['sujets'])
            if e['type'] == 'qcm':
                themes = list(dict.fromkeys(q['theme'] for q in e['qcm']))
                sj = f'<span class="ann-s">{len(e["qcm"])} questions : {esc(", ".join(t.lower() if i else t for i, t in enumerate(themes)))}</span>'
            off = ' ann-officiel' if e['officielle'] else ''
            corps.append(f'<li class="{off.strip()}"><a href="annales/{e["id"]}.html"><span class="ann-lab">{esc(ann_label(e))}</span>{sj}</a></li>')
        corps.append('</ul></section>')
    ecrire_fichier(base, 'annales.html', page_simple('annales.html', 'Annales', ''.join(corps), 'annales', scripts=('assets/js/annales-liste.js',)))
    n_s = sum(len(e['sujets']) for e in d['epreuves'])
    n_q = sum(len(e.get('qcm') or []) for e in d['epreuves'])
    print(len(d['epreuves']), 'épreuves d’annales,', n_s, 'sujets corrigés,', n_q, 'questions de QCM,', err, 'erreurs KaTeX')
    for it in BIB_ANNALES:
        it['h'] = re.sub(r'^<p id="bib-x">|</p>$', '', libelles_c10('<p id="bib-x">' + it['h'] + '</p>'))
    json.dump(BIB_ANNALES, open(os.path.join(ICI, 'travail', 'annales_biblio.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    return recherche

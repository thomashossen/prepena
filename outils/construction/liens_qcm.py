"""Citations des questions de compréhension rendues cliquables (18 décembre 2026, contrôle de l'étape A).

Les questions de compréhension citaient leurs auteurs en texte brut (« Selon Mossin (1968), … ») : chaque citation
« Nom (année) » de la section #comprehension est reliée à la notice de la bibliographie de la page. À partir de trois
auteurs, la forme APA « Premier et al. (année) » remplace la liste complète (« Fuest, Peichl et Siegloch (2018) »).
Le libellé est celui de la bibliographie de la page ; seules les citations dont la notice est dans la page sont liées."""
import glob, html, os, re, unicodedata

NOM = r"[A-ZÉÈÀÂÎÔÙÇ][\w’'\-]+(?: [A-ZÉ][\w’'\-]+)?"
PARTICULE = r"(?:(?:[Dd]e|[Vv]an|[Vv]on|[Dd]’|[Dd]e la|[Dd]u) ?)?"


def _ascii(t):
    t = unicodedata.normalize('NFKD', t.replace("’", "'")).encode('ascii', 'ignore').decode().lower()
    # particules ignorées pour l'appariement (d'Aspremont, van der Ploeg, van 't Veld, de Loecker)
    return re.sub(r"^(?:(?:d'|de |du |de la |van der |van 't |van den |van |von |in 't )\s*)", '', t).strip()


def _labels(page):
    """{(premier nom normalisé, année avec lettre): (libellé, ancre)} d'après les citations liées et la bibliographie de la page."""
    lab = {}
    for href, t in re.findall(r'<a class="cite" href="(#ref-[^"]+)">(.*?)</a>', page, re.S):
        t = html.unescape(re.sub('<[^>]+>', '', t)).strip()
        m = re.match(r'(.+?) \((\d{4}[a-z]{0,2})\)$', t)
        if m:
            premier = re.split(r',| et ', m.group(1))[0].strip()
            lab.setdefault((_ascii(premier), m.group(2)), (t, href))
    sec = re.search(r'<section[^>]*class="biblio"[^>]*>(.*?)</section>', page, re.S)
    if sec:
        for k, t in re.findall(r'id="ref-([^"]+)"[^>]*>(.*?)</(?:p|li)>', sec.group(1), re.S):
            tx = html.unescape(re.sub('<[^>]+>', '', t)).strip()
            m = re.match(r'(.+?) \((\d{4}[a-z]{0,2})\)', tx)
            if not m:
                continue
            auteurs = m.group(1)
            noms = [re.sub(r',\s*[A-Z][\w.\- ]*$', '', a).strip() for a in re.split(r'\s(?:et|&)\s|,\s(?=[A-ZÉ][\w’\-]+,)', auteurs)]
            noms = [n.split(',')[0].strip() for n in noms if n.strip()]
            if not noms:
                continue
            if len(noms) >= 3:
                libelle = f'{noms[0]} et al. ({m.group(2)})'
            elif len(noms) == 2:
                libelle = f'{noms[0]} et {noms[1]} ({m.group(2)})'
            else:
                libelle = f'{noms[0]} ({m.group(2)})'
            lab.setdefault((_ascii(noms[0]), m.group(2)), (libelle, '#ref-' + k))
    return lab


def _relier(sec, lab, compte):
    """Relie les citations en texte brut d'un fragment HTML (hors balises et hors liens existants)."""
    morceaux = re.split(r'(<a\b.*?</a>|<[^>]+>)', sec, flags=re.S)
    # jusqu'à sept mots avant « (année) » ; le début exact du nom d'auteur est cherché ensuite, de gauche à droite
    motif = re.compile(r"((?:[\w’'\-.*]+ ){0,6}[\w’'\-.]+) \((\d{4}[a-z]{0,2})\)")

    def f(m):
        auteurs, an = m.group(1), m.group(2)
        # le motif peut avaler un mot qui précède le nom (« Selon Mossin », « de Diamond ») : on cherche le début exact
        pos = [0] + [x.end() for x in re.finditer(r"[ ’']", auteurs)]
        for d in pos:
            cand = auteurs[d:]
            if not cand or not cand[0].isupper():
                continue
            premier = re.split(r',| et ', cand)[0].strip()
            cle = (_ascii(premier), an)
            if cle not in lab and not re.search(r'[a-z]$', an):
                # année sans lettre alors que la page distingue 1951a et 1951b : lettre retenue si elle est unique
                lettres = [c for c in lab if c[0] == cle[0] and re.fullmatch(an + r'[a-z]{1,2}', c[1])]
                if len(lettres) == 1:
                    cle = lettres[0]
            if cle not in lab and cle in GENERALE:
                lab[cle] = GENERALE[cle]
            if cle in lab:
                libelle, href = lab[cle]
                compte[0] += 1
                return auteurs[:d] + f'<a class="cite" href="{href}">{libelle}</a>'
        return m.group(0)
    for i, p in enumerate(morceaux):
        if i % 2 == 0 and p:
            morceaux[i] = motif.sub(f, p)
    return ''.join(morceaux)


GENERALE = {}


def _generale(racine):
    """Repli : notices de la bibliographie générale (lien vers bibliographie.html)."""
    page = open(os.path.join(racine, 'bibliographie.html'), encoding='utf-8').read()
    for k, t in re.findall(r'<p class="ref-gen" id="ref-([^"]+)">(.*?)</p>', page, re.S):
        tx = html.unescape(re.sub('<[^>]+>', '', t)).strip()
        m = re.match(r'(.+?) \((\d{4}[a-z]{0,2})\)', tx)
        if not m:
            continue
        noms = [n.split(',')[0].strip() for n in re.split(r'\s(?:et|&)\s|,\s(?=[A-ZÉ][\w’\-]+,)', m.group(1)) if n.strip()]
        if not noms:
            continue
        lib = f'{noms[0]} et al. ({m.group(2)})' if len(noms) >= 3 else (f'{noms[0]} et {noms[1]} ({m.group(2)})' if len(noms) == 2 else f'{noms[0]} ({m.group(2)})')
        GENERALE.setdefault((_ascii(noms[0]), m.group(2)), (lib, '../bibliographie.html#ref-' + k))


def tout(racine):
    compte = [0]
    if not GENERALE and os.path.exists(os.path.join(racine, 'bibliographie.html')):
        _generale(racine)
    for f in glob.glob(os.path.join(racine, 'chapitre-*', '*.html')):
        page = open(f, encoding='utf-8').read()
        m = re.search(r'(<section class="comprehension".*?</section>)', page, re.S)
        if not m:
            continue
        lab = _labels(page)
        nouv = _relier(m.group(1), lab, compte)
        if nouv != m.group(1):
            open(f, 'w', encoding='utf-8').write(page[:m.start()] + nouv + page[m.end():])
    print(compte[0], 'citations des questions de compréhension reliées à la bibliographie de la page')

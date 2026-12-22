"""Reprise des rappels mathématiques du site econometrie (chapitre 1, sections 1.2 à 1.4) dans la section 1.4.

Les pages construites d'econometrie sont lues telles quelles (texte, formules KaTeX déjà rendues, questions,
exercices, entraînements, figures), renumérotées (1.2.k → 1.4.1.k, 1.3.k → 1.4.2.k, 1.4.k → 1.4.3.k) et
débarrassées de ce qui ne concerne que l'économétrie (encadrés « En pratique », renvois aux chapitres d'économétrie,
qui deviennent des liens vers le site d'économétrie). Les erreurs relevées à la relecture sont corrigées au passage
(corrections_maths.py)."""
import os, re, glob, shutil, html
import figures_tiers
from bs4 import BeautifulSoup, NavigableString
import cours
import corrections_maths

ECO = os.environ.get('PREPENA_ECO', '/home/claude/src/econometrie/econometrie-main')
SITE_ECO = 'https://thomashossen.github.io/econometrie/econometrie/'
CORRESP = {'1.2': '1.4.1', '1.3': '1.4.2', '1.4': '1.4.3'}


# Place de chaque exercice de fin de page (dans l'ordre d'économétrie) : indice de la partie (h3)
# après laquelle il est inséré, pour que les exercices suivent le paragraphe qu'ils illustrent.
EXO_PLACE = {
    '1.2.1': [0, 1, 2, 3, 4, 5], '1.2.2': [0, 3, 2], '1.2.3': [0, 1, 2, 3, 4, 5],
    '1.3.1': [0, 1, 5, 6, 7], '1.3.2': [7], '1.3.3': [4], '1.3.4': [5], '1.3.5': [4, 1, 2, 3], '1.3.6': [0],
    '1.3.7': [0, 1, 2, 3, 4, 5], '1.3.8': [0, 1, 2],
    '1.4.1': [2], '1.4.2': [0, 1, 2, 3, 5], '1.4.3': [0, 1, 2, 4, 5], '1.4.4': [4], '1.4.5': [2, 1], '1.4.6': [3],
}


def num_brut(n):
    for a, b in CORRESP.items():
        if n == a or n.startswith(a + '.'):
            return b + n[len(a):]
    return None


# La page « Les outils quantitatifs : taux, indices et contributions » (1.3.2.6 à la construction) devient 1.4.3.2,
# juste après les statistiques descriptives (demande de l'auteur, 17 décembre 2026, 11 h 15) : les pages d'économétrie
# 1.4.3.2 à 1.4.3.6 sont affichées de 1.4.3.3 à 1.4.3.7. Les corrections (corrections_maths) gardent les numéros bruts.
DECALAGE = ('1.4.3', 2)


def num_neuf(n):
    b = num_brut(n)
    if b is None:
        return None
    sous, debut = DECALAGE
    if b.startswith(sous + '.'):
        reste = b[len(sous) + 1:].split('.')
        if reste[0].isdigit() and int(reste[0]) >= debut:
            reste[0] = str(int(reste[0]) + 1)
            return sous + '.' + '.'.join(reste)
    return b


def pages(site_dir):
    fichiers = sorted(glob.glob(os.path.join(ECO, 'econometrie', '1-[234]-[0-9]*.html')))
    res = []
    urls = {}
    for f in fichiers:
        nom = os.path.basename(f)
        m = re.match(r'1-(\d)-(\d+)-', nom)
        ancien = f'1.{m.group(1)}.{m.group(2)}'
        neuf, brut = num_neuf(ancien), num_brut(ancien)
        b = BeautifulSoup(corrections_maths.appliquer(open(f, encoding='utf-8').read(), brut), 'lxml')
        corrections_maths.supprimer_questions(b, brut)
        titre = b.find('h1').get_text(' ').strip()
        url = f"chapitre-1/{neuf.replace('.', '-')}-{cours.slug(titre, 55)}.html"
        urls[nom] = url
        res.append({'fichier': f, 'nom': nom, 'ancien': ancien, 'id': neuf, 'titre': titre, 'url': url, 'soup': b})
    for p in res:
        p.update(transformer(p, urls, site_dir))
    for a in corrections_maths.AVERTISSEMENTS:
        print('AVERTISSEMENT', a)
    return res


def renumeroter_texte(t):
    def rep(m):
        n = num_neuf(m.group(2))
        return m.group(1) + (n if n else m.group(2))
    return re.sub(r'((?:sous-section|section|page)\s|\(|^)(1\.[234](?:\.\d+)*)(?=[\s).,;:]|$)', rep, t)


def listes_majuscules(art):
    """Éléments de liste commençant par une majuscule, point-virgule final changé en point (demande de
    l'auteur, 16 décembre 2026, 18 h 10), comme latex2html.item_majuscule pour le reste du cours."""
    from bs4 import NavigableString
    def hors_maths(s):
        return not any(par.name in ('math', 'annotation', 'script', 'style') or 'katex' in (par.get('class') or []) for par in s.parents)
    n = 0
    for li in art.find_all('li'):
        textes = [s for s in li.find_all(string=True) if hors_maths(s) and s.strip()]
        textes = [s for s in textes if s.find_parent('li') is li]
        if not textes:
            continue
        s = textes[0]
        m = re.match(r'(\s*(?:«[\s\u00a0\u202f]*)?)([a-zàâäéèêëîïôöùûüçœæ])', str(s))
        if m and s is li.find_all(string=True)[[x for x in li.find_all(string=True)].index(s)] and not str(li).split(str(s))[0].count('<math'):
            s.replace_with(NavigableString(str(s)[:m.start(2)] + m.group(2).upper() + str(s)[m.end(2):]))
            n += 1
        d = [x for x in li.find_all(string=True) if hors_maths(x) and x.strip() and x.find_parent('li') is li]
        if d:
            z = d[-1]
            nv = re.sub(r'\s*;\s*(?:\b(?:et|ou)\b\s*)?$', '.', str(z))
            if nv != str(z):
                z.replace_with(NavigableString(nv))
    return n


def transformer(p, urls, site_dir):
    b = p['soup']
    art = b.find('article')
    for s in art.select('.fil, .voisins, .en-pratique'):
        s.decompose()
    listes_majuscules(art)
    # liens
    for a in art.find_all('a', href=True):
        h = a['href']
        if h.startswith('#'):
            continue
        base, _, anc = h.partition('#')
        nom = base.split('/')[-1]
        if nom in urls:
            a['href'] = '{{RACINE}}' + urls[nom] + ('#' + anc if anc else '')
        elif base.startswith('../econometrie/'):
            a['href'] = SITE_ECO + nom + ('#' + anc if anc else '')
            a['class'] = a.get('class', []) + ['lien-externe']
        elif base.startswith('../glossaire'):
            a.unwrap()
    # termes du glossaire d'économétrie : on garde le texte
    for s in art.select('span.terme'):
        s.unwrap()
    # numéros des intertitres et renvois textuels
    for s in art.select('.hn'):
        n = num_neuf(s.get_text().strip())
        if n:
            s.string = n
            s['class'] = ['n']
    for t in art.find_all(string=True):
        if t.find_parent(class_='katex'):
            continue
        nt = renumeroter_texte(str(t))
        nt = re.sub(r'\b(du|au|le|les tests du|des tests du) chapitre (\d)\b', lambda m: f"{m.group(1)} chapitre {m.group(2)} du cours d’économétrie" if m.group(2) != '1' else m.group(0), nt)
        nt = nt.replace('tous les tests de l’économétrie (chapitre 5)', 'tous les tests de l’économétrie')
        nt = re.sub(r'\((chapitre \d)\)', r'(\1 du cours d’économétrie)', nt)
        if nt != str(t):
            t.replace_with(nt)
    # le renvoi précise « du cours d'économétrie », au lieu d'une flèche (demande de l'auteur, 22 décembre 2026, 19 h 45),
    # sauf si la phrase vient de le dire
    for a in art.select('a.lien-externe'):
        avant = ''
        for x in a.find_all_previous(string=True, limit=4):
            avant = str(x) + avant
        if not re.search(r"cours d[’']économétrie[^.]{0,30}$", avant):
            a.insert_after(NavigableString(' du cours d’économétrie'))
    # images compilées
    for im in art.find_all('img', src=True):
        src = im['src']
        if 'assets/img/latex/' in src:
            nom = src.split('/')[-1]
            mt = re.fullmatch(r'latex-(\d+)\.svg', nom)
            if mt and int(mt.group(1)) in figures_tiers.ECO_HTML:  # redessinée en SVG aux couleurs du site
                im['src'] = '{{RACINE}}assets/img/eco/' + nom
                continue
            dst = os.path.join(site_dir, 'assets/img/eco', nom)
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy(os.path.join(ECO, 'assets/img/latex', nom), dst)
            im['src'] = '{{RACINE}}assets/img/eco/' + nom
    # couleur des chevrons
    for svg in art.select('details.repli summary svg'):
        svg['stroke'] = '#8A1E2C'
    # anciennes figures interactives (encadrées, sans numéro) : reprises dans graphes-cours.js avec la présentation et la
    # numérotation des autres, voir figures_ch14.py (demande de l'auteur, 22 décembre 2026, 19 h 43)
    aide = bool(art.select('.flash, .figure-int'))
    for fi in art.select('.figure-int'):
        if fi.get('data-figure') not in ('matrice-aire', 'derivee-tangente', 'lois-usuelles', 'tlc'):
            raise SystemExit(f"import_eco : figure ancienne sans équivalent : {fi.get('data-figure')}")
        (fi.find_parent(class_='figure-bloc') or fi).decompose()
    prose = art.select_one('.prose')
    # découpage en parties (h3)
    parties, intro, cur = [], [], None
    for el in list(prose.children):
        if getattr(el, 'name', None) == 'h3':
            if cur:
                parties.append(cur)
            hn = el.select_one('.n')
            if hn:
                hn.extract()
            cur = [el.get_text(' ').strip(), []]
            continue
        (cur[1] if cur else intro).append(str(el))
    if cur:
        parties.append(cur)
    import figures_ch14
    figures_ch14.placer(p['id'], parties)   # étape C : figures interactives, avant les exercices de la partie
    extras = []
    for sec in art.find_all('section', recursive=False):
        cl = sec.get('class', [])
        h2 = sec.find('h2')
        if 'retenir' in cl:
            if h2:
                h2.decompose()
            extras.append(f'<section class="bloc retenir eco-retenir"><div class="bloc-lab">À retenir</div>{sec.decode_contents()}</section>')
        elif 'comprehension' in cl:
            extras.append(f'<section class="comprehension" id="comprehension">{sec.decode_contents()}</section>')
        elif 'entrainement' in cl:
            extras.append(f'<section class="entrainement" id="entrainement">{sec.decode_contents()}</section>')
        elif 'exercices-fin' in cl:
            places = EXO_PLACE.get(p['ancien'])
            for k, ex in enumerate(sec.select('.bloc.exo')):
                et = ex.select_one('p.etiquette')
                niv = et.select_one('.niveau')
                niv_h = str(niv) if niv else ''
                if niv:
                    niv.extract()
                titre = et.get_text(' ').strip()
                et.replace_with(BeautifulSoup(f'<div class="bloc-lab">Exercice {niv_h}</div><h4 class="bloc-titre">{html.escape(titre)}</h4>', 'html.parser'))
                ex['class'] = ['exercice', 'eco-exo']
                if places and k < len(places) and places[k] < len(parties):
                    parties[places[k]][1].append(str(ex.extract()))
            if sec.select('.exercice'):
                extras.append(f'<section class="exercices-fin" id="exercices">{sec.decode_contents()}</section>')
    return {'intro_h': ''.join(intro), 'parties_h': [(t, ''.join(h)) for t, h in parties], 'extras_h': ''.join(extras), 'eco': True,
            'titre_h': html.escape(p['titre']), 'cites': [], 'notes': [], 'qrcs': [], 'exercices': [], 'aide': aide}

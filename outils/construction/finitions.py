"""Dernière passe sur les pages produites : la ponctuation ne doit jamais se retrouver seule en début de ligne.

Une formule KaTeX en ligne est faite de boîtes (span.base) entre lesquelles le navigateur peut passer à la ligne.
La virgule, le point, le point-virgule ou la parenthèse fermante qui suivent la formule sont donc logés dans la
dernière boîte (et la parenthèse ou le guillemet ouvrants dans la première) : ils restent solidaires du symbole
voisin, tandis que la formule garde ses coupures possibles après les signes =, +, etc.
Les anciennes enveloppes span.colle (white-space: nowrap sur toute la formule), qui empêchaient toute coupure et
produisaient des lignes justifiées très lâches, sont supprimées.
"""
import os, re, sys, glob
from bs4 import BeautifulSoup, NavigableString

ESP = '   '
# ponctuation qui suit : signes simples, éventuellement précédés d'une espace insécable (; : ! ? »)
APRES = re.compile(r'^(?:[' + ESP + r']?[;:!?»]|[,.…)\]’”%]|[' + ESP + r']%)+')
# espace ordinaire avant ; : ! ? » : on la rend insécable et on colle
APRES_ESP = re.compile(r'^ ([;:!?»])')
AVANT = re.compile(r'(?:[(\[“]|«[' + ESP + r']?)$')


def _boites(k):
    h = k.find('span', class_='katex-html', recursive=False) or k.find('span', class_='katex-html')
    if h is None:
        return None, None
    bs = h.find_all('span', class_='base', recursive=False)
    return (bs[0], bs[-1]) if bs else (None, None)


def _ponct(soup, txt):
    sp = soup.new_tag('span')
    sp['class'] = ['ponct']
    sp.string = txt
    return sp


def coller(soup):
    n = 0
    for c in soup.select('span.colle'):
        c.unwrap()
    for k in soup.select('span.katex'):
        if k.find_parent(class_=('katex-display', 'math-bloc')) is not None or k.find_parent('span', class_='katex') is not None:
            continue
        prem, dern = _boites(k)
        if dern is None:
            continue
        # ponctuation qui suit
        s = k.next_sibling
        if isinstance(s, NavigableString) and str(s):
            t = str(s)
            m = APRES_ESP.match(t)
            if m:
                t = ' ' + t[1:]
            m = APRES.match(t)
            if m:
                dern.append(_ponct(soup, m.group(0)))
                reste = t[m.end():]
                if reste:
                    s.replace_with(NavigableString(reste))
                else:
                    s.extract()
                n += 1
        # ponctuation ouvrante qui précède
        s = k.previous_sibling
        if isinstance(s, NavigableString) and str(s):
            t = str(s)
            m = AVANT.search(t)
            if m:
                prem.insert(0, _ponct(soup, m.group(0)))
                reste = t[:m.start()]
                if reste:
                    s.replace_with(NavigableString(reste))
                else:
                    s.extract()
                n += 1
    return n


FIN_PONCT = set(':;,.!?…')


def _visible(el):
    """Texte visible d'un élément (sans la MathML de KaTeX)."""
    morceaux = []
    for t in el.find_all(string=True):
        if t.find_parent(class_='katex-mathml') is None:
            morceaux.append(str(t))
    return ''.join(morceaux)


def _enveloppe(d):
    """Remonte des enveloppes qui ne contiennent que la formule centrée (span.math-tasse > span.math-bloc des pages
    reprises d'économétrie, par exemple), pour trouver le texte qui la précède ou la suit vraiment."""
    t = d.get_text(strip=True)
    while d.parent is not None and d.parent.name in ('span', 'div') and 'formule' not in (d.parent.get('class') or []) \
            and d.parent.get_text(strip=True) == t:
        d = d.parent
    return d


def deux_points(soup):
    """Une ligne mathématique annoncée par le texte qui la précède est toujours introduite par deux points
    (demande de l'auteur, 16 décembre 2026) : on les ajoute quand le texte s'arrête sans ponctuation."""
    n = 0
    for d in soup.select('span.katex-display'):
        if d.find_parent(['td', 'th', 'figure']) is not None:
            continue
        cont = d.find_parent('div', class_='formule') or _enveloppe(d)
        # texte qui précède dans le même paragraphe, sinon paragraphe immédiatement précédent
        prec = _enveloppe(d).previous_sibling
        while isinstance(prec, NavigableString) and not str(prec).strip():
            prec = prec.previous_sibling
        if isinstance(prec, NavigableString):
            hote, texte = None, str(prec)
        else:
            sib = cont.previous_sibling
            while isinstance(sib, NavigableString) and not str(sib).strip():
                sib = sib.previous_sibling
            if sib is None or isinstance(sib, NavigableString) or sib.name != 'p':
                continue
            hote, texte = sib, _visible(sib)
        t = texte.rstrip(' \u00a0\u202f\u200b\n\t')
        if not t or t[-1] in FIN_PONCT:
            continue
        if hote is None:
            prec.replace_with(NavigableString(str(prec).rstrip() + '\u00a0:'))
        else:
            dernier = hote.contents[-1] if hote.contents else None
            if isinstance(dernier, NavigableString):
                dernier.replace_with(NavigableString(str(dernier).rstrip() + '\u00a0:'))
            else:
                hote.append(NavigableString('\u00a0:'))
        n += 1
    return n


def points_apres_display(soup):
    """Filet de sécurité (pages reprises d'économétrie notamment) : un point qui suit une formule centrée est retiré,
    pour qu'aucune ligne ne commence par un point (demande de l'auteur, 17 décembre 2026, 11 h 13)."""
    n = 0
    for d in soup.select('.katex-display'):
        sib = _enveloppe(d).next_sibling
        if isinstance(sib, NavigableString) and re.match(r'\s*\.(?!\.)', str(sib)):
            reste = re.sub(r'^\s*\.\s*', ' ', str(sib))
            sib.replace_with(NavigableString(reste))
            n += 1
        elif isinstance(sib, NavigableString) and re.match(r'[\s\u00a0\u202f]*[,;]', str(sib)):
            # virgule ou point-virgule : retirés, ni au bout de la formule centrée ni en tête de la ligne suivante
            # (demande de l'auteur, 17 décembre 2026, 22 h 53 : pas de virgule en fin de mathématique sur une ligne à part)
            m = re.match(r'[\s\u00a0\u202f]*([,;])[\s\u00a0\u202f]*', str(sib))
            sib.replace_with(NavigableString(' ' + str(sib)[m.end():]))
            n += 1
    return n


VIRGULES = []


def virgules_avant_display(soup, f):
    """Une formule centrée annoncée par une virgule coupe une phrase qui continue après elle : elle doit rester dans la
    phrase (demande de l'auteur, 17 décembre 2026, 23 h 39 et 23 h 40 ; seules les formules annoncées par deux points
    passent à la ligne). La construction signale chaque cas, à corriger dans la source."""
    for d in soup.select('.katex-display'):
        prev = _enveloppe(d).previous_sibling
        while isinstance(prev, NavigableString) and not str(prev).strip():
            prev = prev.previous_sibling
        t = prev.get_text() if prev is not None and not isinstance(prev, NavigableString) else str(prev or '')
        if t.rstrip().endswith(','):
            VIRGULES.append((os.path.basename(f), t.strip()[-60:]))


def deballer_blocs(soup):
    """Une formule centrée enveloppée dans le calage d'une formule en ligne (span.math-tasse, qui prend la largeur de
    son contenu) se trouvait alignée à gauche (remarque de l'auteur, 17 décembre 2026, 21 h 15, page 1.4.1.3) :
    l'enveloppe est retirée pour que la formule occupe toute la ligne et soit centrée."""
    n = 0
    for t in soup.select('span.math-tasse'):
        enfants = [c for c in t.children if not (isinstance(c, NavigableString) and not str(c).strip())]
        if len(enfants) == 1 and getattr(enfants[0], 'name', None) and 'math-bloc' in (enfants[0].get('class') or []):
            t.unwrap()
            n += 1
    return n


def traiter_fichier(f):
    h = open(f, encoding='utf-8').read()
    if 'class="katex' not in h:
        return 0
    soup = BeautifulSoup(h, 'html.parser')
    db = deballer_blocs(soup)
    virgules_avant_display(soup, f)
    pts = points_apres_display(soup) + db
    dp = deux_points(soup)
    n = coller(soup)
    if n or dp or pts or 'class="colle"' in h:
        open(f, 'w', encoding='utf-8').write(str(soup))
    return n


def tildes(racine):
    """Aucun tilde de LaTeX ne doit rester dans le texte affiché (remarque de l'auteur, 17 décembre 2026, 11 h 11) :
    « 23,1~% » devient « 23,1 % » (espace insécable) et le tilde d'approximation des corrigés (« ~3 % ») « environ 3 % »."""
    n = 0
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True):
        if '/outils/' in f or '/assets/' in f:
            continue
        h = open(f, encoding='utf-8').read()
        if '~' not in h:
            continue
        soup = BeautifulSoup(h, 'html.parser')
        k = 0
        for t in soup.find_all(string=re.compile('~')):
            if t.parent.name in ('script', 'style', 'code', 'annotation', 'pre') or t.find_parent(class_=re.compile('katex')):
                continue
            v = re.sub(r'(\d)~(?=[%‰€a-zA-Zé])', '\\1\u00a0', str(t))
            v = re.sub(r'(^|[\s(\[])~(?=\d)', '\\1environ ', v)
            if v != str(t):
                t.replace_with(NavigableString(v))
                k += 1
        if k:
            open(f, 'w', encoding='utf-8').write(str(soup))
            n += k
    print(n, 'tildes retirés du texte')
    return n


def notes_pandoc(racine):
    """Pages reprises d'économétrie : les notes de bas de page de pandoc (aside.footnotes) restaient dans le corps de
    la page, en grand caractère, et les exercices placés ensuite les suivaient (remarque de l'auteur, 17 décembre
    2026, 12 h 35). Elles prennent la forme des notes du cours (div.notes, appels sup.appel) et la même place :
    après le dernier bloc de contenu et le cadre « À retenir », avant les questions de compréhension."""
    n = 0
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True):
        if '/outils/' in f or '/assets/' in f or '/generateurs/' in f:
            continue
        h = open(f, encoding='utf-8').read()
        if 'class="footnotes"' not in h:
            continue
        soup = BeautifulSoup(h, 'html.parser')
        aside = soup.select_one('aside.footnotes')
        notes = soup.new_tag('div'); notes['class'] = 'notes'
        for k, li in enumerate(aside.select('li'), 1):
            for back in li.select('a.footnote-back'):
                back.decompose()
            ancien = li.get('id', '')
            for ref in soup.select(f'a.footnote-ref[href="#{ancien}"]'):
                sup = soup.new_tag('sup'); sup['class'] = 'appel'
                a = soup.new_tag('a', href=f'#note-{k}', id=f'appel-{k}'); a.string = str(k)
                sup.append(a)
                ref.replace_with(sup)
            p = soup.new_tag('p', id=f'note-{k}')
            a = soup.new_tag('a', href=f'#appel-{k}'); a.string = str(k)
            p.append(a)
            paras = li.find_all('p', recursive=False) or [li]
            for j, para in enumerate(paras):
                if j:
                    p.append(' ')
                for c in list(para.contents):
                    p.append(c.extract())
            # espaces de fin laissés par le lien de retour
            if p.contents and isinstance(p.contents[-1], NavigableString):
                p.contents[-1].replace_with(NavigableString(str(p.contents[-1]).rstrip()))
            notes.append(p)
        aside.decompose()
        comp = soup.select_one('section.comprehension')
        if comp is not None and comp.parent is not None and 'prose' in (comp.parent.get('class') or []):
            prose = comp.parent
            if comp.find_previous_sibling() is not None:
                neuve = soup.new_tag('div'); neuve['class'] = 'prose'
                suite = [comp] + list(comp.find_next_siblings())
                for c in suite:
                    neuve.append(c.extract())
                prose.insert_after(neuve)
                neuve.insert_before(notes)
            else:
                prose.insert_before(notes)
        else:
            dernier = soup.select('main div.prose')[-1]
            dernier.insert_after(notes)
        open(f, 'w', encoding='utf-8').write(str(soup))
        n += 1
    return n


_NUM = re.compile(r'(?<![A-Za-zÀ-ÿ])([nN])[°º](?=[\s\u00a0\u202f]?\d)|(?<![A-Za-zÀ-ÿ\d])(n)o(?=[\s\u00a0\u202f]\d)')


def numeros(racine):
    """« n° » et « no 447 » deviennent « nᵒ » avec un o en exposant, comme le « n\\up{o} » de la source (remarque de
    l'auteur, 17 décembre 2026, 13 h 22 : les numéros ne s'affichaient pas tous de la même façon)."""
    n = 0
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True):
        if '/outils/' in f or '/assets/' in f or '/generateurs/' in f:
            continue
        h = open(f, encoding='utf-8').read()
        if '°' not in h and 'º' not in h and not re.search(r'\bno[\s\u00a0\u202f]\d', h):
            continue
        soup = BeautifulSoup(h, 'html.parser')
        modif = 0
        for t in list(soup.find_all(string=True)):
            if t.parent is None or t.parent.name in ('script', 'style', 'annotation', 'sup', 'code', 'pre', 'textarea', 'title'):
                continue
            if t.find_parent(class_='katex') is not None:
                continue
            txt = str(t)
            if not _NUM.search(txt):
                continue
            morceaux, pos = [], 0
            for m in _NUM.finditer(txt):
                lettre = m.group(1) or m.group(2)
                morceaux.append(NavigableString(txt[pos:m.start()] + lettre))
                sup = soup.new_tag('sup'); sup.string = 'o'
                morceaux.append(sup)
                pos = m.end()
                modif += 1
            morceaux.append(NavigableString(txt[pos:]))
            for x in morceaux:
                t.insert_before(x)
            t.extract()
        if modif:
            open(f, 'w', encoding='utf-8').write(str(soup))
            n += modif
    return n


_ORD = re.compile(r"(?<![\w,.'’-])(1|I|\d{1,2}|[IVX]{2,6}|[VX])(ers?|res?|es?)(?![\w'’])")


_PONCT = re.compile(r'(?<!&)(?<!&nbsp)(?<!&amp)(?<=[a-zA-ZÀ-ÿ0-9’)»%])([:;!?])(?=\s|$)')
_NOTICE = re.compile(r'<(li|p|div)\b[^>]*\bid="ref-[^"]*"[^>]*>.*?</\1>', re.S)
_FERMANTES = re.compile(r'</(?:strong|em|b|i|a|sup)>')


def _ponctuer(h):
    """Texte entre balises seulement ; les mots en italique (souvent des titres anglais), les formules et les notices restent intacts."""
    out, n, pile, avant = [], 0, 0, ''
    for x in re.split(r'(<[^>]+>)', h):
        if x.startswith('<'):
            if re.match(r'<(?:em|i)\b', x):
                pile += 1
            elif re.match(r'</(?:em|i)>', x):
                pile = max(0, pile - 1)
            if not _FERMANTES.match(x):
                avant = ''
        elif x:
            if not pile:
                x0 = x
                x, k = _PONCT.subn(lambda m: m.group(0) if re.search(r'&#?\w+$', x[:m.start()]) else '\u00a0' + m.group(1), x)
                if avant and re.match(r'[:;!?](?:\s|$)', x) and re.match(r'[a-zA-ZÀ-ÿ0-9’)»%]', avant):
                    x, k = '\u00a0' + x, k + 1
                n += len(x) - len(x0)
            avant = x[-1]
        out.append(x)
    return ''.join(out), n


def ponctuation(racine):
    """« segmentation: Doeringer », « <strong>statut</strong>: » : l'espace insécable devant « : », « ; », « ! » et « ? » manquait
    devant une citation ou après un mot mis en valeur (22 décembre 2026)."""
    n = 0
    for f in glob.glob(os.path.join(racine, 'chapitre-*', '*.html')) + glob.glob(os.path.join(racine, 'glossaire*.html')) + glob.glob(os.path.join(racine, 'qrc', '*.html')):
        h = open(f, encoding='utf-8').read()
        proteges = [m.span() for m in _NOTICE.finditer(h)] + [m.span() for m in re.finditer(r'<(script|style|svg|head|textarea|code|pre)\b.*?</\1>', h, re.S)]
        proteges.sort()
        morceaux, pos, k = [], 0, 0
        for a, b in proteges:
            if a < pos:
                continue
            t, c = _ponctuer(h[pos:a])
            morceaux += [t, h[a:b]]
            k += c
            pos = b
        t, c = _ponctuer(h[pos:])
        k += c
        if k:
            open(f, 'w', encoding='utf-8').write(''.join(morceaux) + t)
            n += k
    return n


def ordinaux(racine):
    """« 1er mars », « XIXe siècle », « 3e décile » : la terminaison passe en exposant, comme dans la source LaTeX
    (remarque de l'auteur, 22 décembre 2026, 10 h 56)."""
    n = 0
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True):
        if '/outils/' in f or '/assets/' in f or '/generateurs/' in f:
            continue
        h = open(f, encoding='utf-8').read()
        soup, modif = None, 0
        if not _ORD.search(h):
            continue
        soup = BeautifulSoup(h, 'html.parser')
        for t in list(soup.find_all(string=_ORD)):
            if t.parent is None or t.parent.name in ('script', 'style', 'annotation', 'sup', 'code', 'pre', 'textarea', 'title', 'option', 'text'):
                continue
            if type(t) is not NavigableString or t.find_parent(class_='katex') is not None or t.find_parent('svg') is not None:
                continue
            txt, morceaux, pos = str(t), [], 0
            for m in _ORD.finditer(txt):
                nombre, fin = m.groups()
                if fin.startswith('er') and nombre not in ('1', 'I') or fin.startswith('re') and nombre not in ('1', 'I') or fin.startswith('e') and not fin.startswith('er') and nombre in ('1', 'I'):
                    continue
                morceaux.append(NavigableString(txt[pos:m.start()] + nombre))
                sup = soup.new_tag('sup'); sup.string = fin
                morceaux.append(sup)
                pos = m.end()
                modif += 1
            if not morceaux:
                continue
            morceaux.append(NavigableString(txt[pos:]))
            for x in morceaux:
                t.insert_before(x)
            t.extract()
        if modif:
            open(f, 'w', encoding='utf-8').write(str(soup))
            n += modif
    return n


NUM_CEL = re.compile(r'^[\s\u00a0]*[−–+-]?[\s\u00a0]?\d[\d\s\u00a0\u202f]*([,.]\d+)?[\s\u00a0]*(%|‰|€|pts?|points?)?[\s\u00a0]*$')


def aligner_nombres(soup):
    """Chiffres alignés à droite dans les tableaux (demande de l'auteur, 17 décembre 2026, 21 h 36) : toute cellule
    numérique hors première colonne prend la classe num ; l'en-tête d'une colonne entièrement numérique aussi."""
    k = 0
    for tab in soup.find_all('table'):
        lignes = tab.find_all('tr')
        simple = not tab.find(attrs={'colspan': True}) and not tab.find(attrs={'rowspan': True})
        colonnes = {}
        # colonne effective de chaque cellule, compte tenu des cellules fusionnées verticalement (rowspan) : la cellule
        # « 0 » d'une ligne qui suit « Joueur 1 » (rowspan=3) est en deuxième colonne, et non en première
        occupe, eff = {}, {}
        for i, tr in enumerate(lignes):
            col = 0
            for c in tr.find_all(['td', 'th'], recursive=False):
                while (i, col) in occupe:
                    col += 1
                eff[id(c)] = col
                rs, cs = int(c.get('rowspan', 1) or 1), int(c.get('colspan', 1) or 1)
                for di in range(rs):
                    for dj in range(cs):
                        occupe[(i + di, col + dj)] = True
                col += cs
        for tr in lignes:
            cels = tr.find_all(['td', 'th'], recursive=False)
            for j, c in enumerate(cels):
                if eff.get(id(c), j) == 0 or c.name != 'td':
                    continue
                if j == 0 and 'col-decalee' not in (c.get('class') or []):
                    c['class'] = (c.get('class') or []) + ['col-decalee']   # premier élément de sa ligne, mais pas en première colonne
                txt = c.get_text()
                vide = not txt.strip()
                num = not vide and not c.find(class_=re.compile('katex')) and bool(NUM_CEL.match(txt))
                # nombre négatif composé en mathématiques (« $-320$ ») : aligné à droite comme les autres nombres de la colonne
                if not vide and not num:
                    kx = c.select('.katex-html')
                    if len(kx) == 1 and bool(NUM_CEL.match(kx[0].get_text().replace('\u200b', '').strip())) and not c.select('.mfrac'):
                        dehors = ''.join(str(x) for x in c.find_all(string=True) if not x.find_parent(class_=re.compile('katex')))
                        num = not dehors.strip(' \u00a0\n\t.,;')
                # cellule faite d'une seule formule (ratio, fraction) : centrée (demande de l'auteur, 17 décembre 2026, 21 h 59)
                if not vide and not num and c.find(class_='katex'):
                    hors = ''.join(str(x) for x in c.find_all(string=True) if not x.find_parent(class_=re.compile('katex')))
                    if not hors.strip(' \u00a0\n\t.,;') and 'math-seule' not in (c.get('class') or []):
                        c['class'] = (c.get('class') or []) + ['math-seule']
                        k += 1
                if not vide and txt.strip() in ('–', '—', '-') and 'num' not in (c.get('class') or []) and j > 0:
                    c['class'] = (c.get('class') or []) + ['num']   # donnée absente, alignée comme les nombres de la colonne
                    colonnes.setdefault(j, []).append(True)
                    continue
                if num and 'num' not in (c.get('class') or []):
                    c['class'] = (c.get('class') or []) + ['num']
                    k += 1
                if not vide:
                    colonnes.setdefault(j, []).append(num)
        if simple and lignes:
            for tr in lignes:
                cels = tr.find_all(['td', 'th'], recursive=False)
                for j, c in enumerate(cels):
                    if c.name == 'th' and j > 0 and colonnes.get(j) and all(colonnes[j]) and 'num' not in (c.get('class') or []):
                        c['class'] = (c.get('class') or []) + ['num']
                        k += 1
                    # année isolée dans une colonne de texte (« 1960 » parmi « janvier 2022 » et « fin 2018 ») : aligné comme le texte
                    elif c.name == 'td' and j > 0 and colonnes.get(j) and sum(colonnes[j]) * 2 < len(colonnes[j]) \
                            and 'num' in (c.get('class') or []) and re.fullmatch(r'(1[5-9]|20)\d\d', c.get_text().strip()):
                        c['class'] = [x for x in c['class'] if x != 'num']
                        if not c['class']:
                            del c['class']
    return k


# Article devant une citation (règle de l'auteur : un article ne précède que les auteurs institutionnels et s'accorde avec
# l'auteur affiché) ; corrections relevées le 17 décembre 2026 (22 h 06, « selon l'Fondation IFRS ») et dans tout le site :
# nom affiché -> {article fautif : article correct}
ARTICLES_CITES = [
    ('Fondation IFRS', {'l’': 'la ', "l'": 'la '}),
    ('Gouvernement français', {'l’': 'le ', "l'": 'le '}),
    ('Parlement européen', {'l’': 'le ', "l'": 'le '}),
    ('Bozio et al.', {'l’': '', "l'": ''}),
    ('OCDE', {'le ': 'l’', 'la ': 'l’', 'du ': 'de l’'}),
    ('INSEE', {'le ': 'l’', 'la ': 'l’', 'du ': 'de l’'}),
    ('Union européenne', {'le ': 'l’', 'la ': 'l’', 'du ': 'de l’'}),
    ('Académie royale', {'le ': 'l’', 'la ': 'l’', 'du ': 'de l’'}),
    ('France Travail', {'la ': '', 'le ': '', 'l’': '', 'La ': '', 'du ': 'de ', 'de la ': 'de '}),
    ('EY ', {'l’': '', 'la ': '', 'le ': ''}),
    ('The Budget Lab', {'Le ': '', 'le ': '', 'la ': '', 'du ': 'de '}),
    ('Légifrance', {'le ': '', 'la ': '', 'l’': ''}),
    ('Direction ', {'le ': 'la ', 'Le ': 'La ', 'du ': 'de la '}),
    ('États généraux', {'du ': 'des ', 'le ': 'les ', 'la ': 'les ', 'l’': 'les ', "l'": 'les '}),
]


def articles_cites(soup):
    k = 0
    for a_ in soup.find_all('a', class_='cite'):
        nom = a_.get_text()
        regle = next((r for n, r in ARTICLES_CITES if nom.startswith(n)), None)
        if not regle:
            continue
        t = a_.previous_sibling
        if not isinstance(t, NavigableString):
            continue
        v = str(t)
        for faux, juste in regle.items():
            if re.search(r'(^|[\s(«\u00a0])' + re.escape(faux) + r'$', v):
                t.replace_with(NavigableString(v[:len(v) - len(faux)] + juste))
                k += 1
                break
    return k


def nombres_tableaux(racine):
    """Les nombres des tableaux ne se coupent plus entre les groupes de chiffres (« 2 150,7 » restait coupé en fin
    de ligne, demande de l'auteur, 17 décembre 2026, 21 h 35) : l'espace des milliers devient insécable."""
    n = 0
    motif = re.compile(r'(?<=\d) (?=\d{3}(?!\d))')
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True):
        if '/outils/' in f or '/assets/' in f or '/generateurs/' in f:
            continue
        h = open(f, encoding='utf-8').read()
        if '<td' not in h:
            continue
        soup = BeautifulSoup(h, 'html.parser')
        k = 0
        for cel in soup.find_all(['td', 'th']):
            for t in cel.find_all(string=motif):
                if t.find_parent(class_=re.compile('katex')) or t.parent.name in ('script', 'style'):
                    continue
                t.replace_with(NavigableString(motif.sub('\u00a0', str(t))))
                k += 1
        k += aligner_nombres(soup)
        if k:
            open(f, 'w', encoding='utf-8').write(str(soup))
            n += k
    print(n, 'nombres de tableaux rendus insécables ou alignés à droite')
    return n


def retenir_en_dernier(racine):
    """Le cadre « À retenir » reste le dernier bloc de la page, après les exercices et les problèmes placés en fin de
    page (remarque de l'auteur, 18 décembre 2026, 1 h 07) : s'il est suivi d'un exercice ou d'un problème, il est
    déplacé juste avant les questions de compréhension (ou la bibliographie)."""
    n = 0
    for f in glob.glob(os.path.join(racine, 'chapitre-*', '*.html')):
        b = os.path.basename(f)
        if b in ('index.html', 'fiche-synthese.html', 'interrogation.html', 'feuille-problemes.html'):
            continue
        h = open(f, encoding='utf-8').read()
        if 'bloc retenir' not in h or ('class="probleme"' not in h and 'class="exercice"' not in h):
            continue
        soup = BeautifulSoup(h, 'html.parser')
        main = soup.select_one('main')
        rets = main.select('section.bloc.retenir') if main else []
        if not rets:
            continue
        r = rets[-1]
        # borne : bloc des questions de compréhension, ou bibliographie, ou navigation
        borne = None
        for el in main.children:
            if not getattr(el, 'name', None):
                continue
            if (el.name == 'div' and el.find('h2', string=lambda t: t and 'Questions de compréhension' in t)) or \
               (el.name == 'section' and 'biblio' in (el.get('class') or [])) or el.name == 'nav':
                borne = el
                break
        suivants = []
        for el in r.find_all_next():
            if borne is not None and (el is borne or borne in el.parents):
                break
            c = el.get('class') or []
            if el.name == 'section' and ('probleme' in c or 'exercice' in c):
                suivants.append(el)
        if not suivants:
            continue
        r.extract()
        enveloppe = soup.new_tag('div', attrs={'class': 'prose'})
        enveloppe.append(r)
        if borne is not None:
            borne.insert_before(enveloppe)
        else:
            main.append(enveloppe)
        open(f, 'w', encoding='utf-8').write(str(soup))
        n += 1
    if n:
        print(n, 'cadres « À retenir » replacés après les exercices et les problèmes')
    return n


ELISION_CITE = re.compile(r'(?<![\w’\'])(de|De|que|Que|puisque|lorsque) (<a class="cite"[^>]*>)(?=[AEIOUÉÈÊÎÔÂ][a-zéèêëàâîïôûüç])')


# « la Autorité de la concurrence », « le Institut… » : l'article s'élide (les sigles anglais « U.S. », « US » gardent le leur)
ELISION_ARTICLE = re.compile(r'(?<![\w’\'])(la|le|La|Le) (<a class="cite"[^>]*>)(?=[AEIOUÉÈÊÎÔÂ])(?!U\.S\.|US |Akerlof)')
ELISION_DE_SIGLE = re.compile(r'(?<![\w’\'])(de) (<a class="cite"[^>]*>)(?=(?:AMF|INSEE|OCDE|ONU|ESMA)\b)')


def elisions_cites(racine):
    """Élision devant un auteur cité commençant par une voyelle (étape B, 21 décembre 2026) : « de Aghion et al. »
    devient « d’Aghion et al. », « que Olson » « qu’Olson ». Les sigles (INSEE, OCDE…) sont exclus par l'exigence
    d'une minuscule en deuxième lettre : ils appellent un article (« de l’INSEE »), que pose integration_cites."""
    n = 0
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True):
        if '/outils/' in f or '/assets/' in f or '/generateurs/' in f:
            continue
        h = open(f, encoding='utf-8').read()
        if 'class="cite"' not in h:
            continue
        h2, k = ELISION_CITE.subn(lambda m: m.group(1)[:-1] + '’' + m.group(2), h)
        h2, k2 = ELISION_ARTICLE.subn(lambda m: ('L' if m.group(1)[0] == 'L' else 'l') + '’' + m.group(2), h2)
        h2, k3 = ELISION_DE_SIGLE.subn(lambda m: m.group(1) + ' l’' + m.group(2), h2)
        k += k2 + k3
        if k:
            open(f, 'w', encoding='utf-8').write(h2)
            n += k
    return n


MILLIERS = re.compile(r'(?<![\d,.\u00a0\u202f])\d{1,3}(?: \d{3})+(?!\d)')


def milliers(racine):
    """« 3 887 » ne se coupe plus en fin de ligne dans le texte courant : espace fine insécable entre les groupes de
    trois chiffres, comme dans les annales importées (22 décembre 2026). Formules, scripts et zones de saisie exclus."""
    n = 0
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True):
        if '/outils/' in f or '/assets/' in f or '/generateurs/' in f:
            continue
        h = open(f, encoding='utf-8').read()
        sortie, saut, k = [], None, 0
        for bout in re.split(r'(<[^>]+>)', h):
            if bout.startswith('<'):
                m = re.match(r'<(/?)(script|style|textarea|annotation|pre|code)\b', bout)
                if m:
                    saut = None if m.group(1) else (saut or m.group(2))
                sortie.append(bout)
            elif saut or ' ' not in bout:
                sortie.append(bout)
            else:
                b2, j = MILLIERS.subn(lambda m: m.group(0).replace(' ', '\u202f'), bout)
                k += j
                sortie.append(b2)
        if k:
            open(f, 'w', encoding='utf-8').write(''.join(sortie))
            n += k
    print(n, 'nombres du texte rendus insécables (« 3 887 »)')
    return n


def tout(racine):
    racine = os.path.abspath(racine)
    ne = elisions_cites(racine)
    print(ne, 'élisions devant un auteur cité (« d’Aghion », « qu’Olson »)')
    tildes(racine)
    retenir_en_dernier(racine)
    nombres_tableaux(racine)
    na = 0
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True):
        if '/outils/' in f or '/assets/' in f or '/generateurs/' in f:
            continue
        h = open(f, encoding='utf-8').read()
        if 'class="cite"' not in h or not any(n in h for n, _ in ARTICLES_CITES):
            continue
        soup = BeautifulSoup(h, 'html.parser')
        k = articles_cites(soup)
        if k:
            open(f, 'w', encoding='utf-8').write(str(soup))
            na += k
    print(na, 'articles accordés avec l\'auteur cité')
    nb = notes_pandoc(racine)
    nn = numeros(racine)
    print(ordinaux(racine), 'ordinaux (« 1er », « XIXe ») mis en exposant')
    print(ponctuation(racine), 'espaces insécables ajoutées après un mot mis en valeur')
    if nn:
        print(nn, 'numéros « n° » mis en exposant')
    if nb:
        print(nb, 'pages aux notes de bas de page de pandoc remises en forme')
    total = 0
    fichiers = [f for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True)
                if '/outils/' not in f and '/generateurs/' not in f and '/assets/' not in f]
    for f in fichiers:
        total += traiter_fichier(f)
    print(total, 'signes de ponctuation solidarisés avec leur formule')
    milliers(racine)
    if VIRGULES:
        print(len(VIRGULES), 'formules centrées annoncées par une virgule (à remettre dans la phrase) :')
        for x in VIRGULES:
            print('   ', x)
    return total


if __name__ == '__main__':
    tout(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

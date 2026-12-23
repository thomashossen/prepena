"""Lecture des chapitres LaTeX retenus, retouches, découpage en sections et pages."""
import re, os, unicodedata, json

CHAPITRES = [
    ('1', '01_introduction', 'L’économie aux concours de la haute administration'),
    ('2', '02_entreprises', 'L’entreprise et ses enjeux'),
    ('3', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'chapitre3'), 'De la consommation au marché'),
    ('4', '04_MBF', 'Monnaie, banques, finance'),
    ('5', '05_croissance', 'Croissance et cycles économiques'),
    ('6', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'chapitre6'), 'Économie internationale'),
]

PARA_ISP_ANCIEN = re.compile(r"\\noindent Une fois ce cours maîtrisé, vous devriez être prêt à aborder les concours blancs proposés par l'ISP\..*?sur votre espace réservé dès que vous aurez déposé votre copie\.", re.S)
PARA_ISP_NOUVEAU = (r"\\noindent Une fois ce cours maîtrisé, il est temps de s'exercer sur des sujets complets : la rubrique \\textbf{Annales} "
                    r"rassemble des sujets de concours et des concours blancs, chacun accompagné d'un corrigé détaillé et d'une grille d'autoévaluation. "
                    r"Essayez autant que possible de ne pas regarder les sujets à l'avance afin de les traiter en conditions réelles. Et, même chez vous, "
                    r"\\textbf{respectez le temps imparti de l'épreuve} : ce n'est qu'en vous entraînant en conditions réelles que vous serez prêt pour le jour~J. "
                    r"Traitez de préférence les sujets d'une même matière dans l'ordre proposé, et lisez le corrigé et la grille d'un devoir avant de passer au suivant, "
                    r"afin de ne pas commettre plusieurs fois les mêmes erreurs.")


def sans_accents(s):
    return unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()


def slug(s, n=60):
    s = re.sub(r'<[^>]+>', '', s)
    s = s.replace('œ', 'oe').replace('Œ', 'Oe')
    s = sans_accents(s).lower()
    s = re.sub(r"[’']", '', s)
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:n].rstrip('-')


def sans_commentaires(src):
    out = []
    verb = False
    for line in src.split('\n'):
        if re.search(r'\\begin\{(lstlisting|verbatim)\}', line):
            verb = True
        if verb:
            out.append(line)
            if re.search(r'\\end\{(lstlisting|verbatim)\}', line):
                verb = False
            continue
        i, idx = 0, None
        while i < len(line):
            if line[i] == '\\':
                i += 2
                continue
            if line[i] == '%':
                idx = i
                break
            i += 1
        out.append(line if idx is None else line[:idx])
    return '\n'.join(out)


def titre_tex(t):
    """Titre LaTeX : apostrophe typographique hors formules."""
    morceaux = re.split(r'(\$[^$]*\$)', t.strip())
    return ''.join(m if m.startswith('$') else m.replace("'", '’') for m in morceaux)


def lire_chapitre(src_dir, fichier, num):
    chemin = os.path.join(src_dir, fichier)
    if os.path.isdir(chemin):
        # chapitre rédigé pour le site : un fichier par section, lus dans l'ordre
        s = '\n\n'.join(open(os.path.join(chemin, f), encoding='utf-8').read()
                         for f in sorted(os.listdir(chemin)) if f.endswith('.tex'))
    else:
        s = open(chemin + '.tex', encoding='utf-8').read()
    s = sans_commentaires(s)
    from corriges_qrc import CORRIGES
    for tete, corps in CORRIGES.items():
        s = re.sub(re.escape(tete) + r'\s*\\end\{qrc\}', lambda m, t=tete, c=corps: t + '\n' + c + '\n\\end{qrc}', s)
    s = re.sub(r'\\\((.*?)\\\)', lambda m: '$' + m.group(1) + '$', s, flags=re.S)
    niveaux = {}
    for m in re.finditer(r'\\noindent\\textbf\{\\large\{Liste.*?\\end\{center\}', s, re.S):
        for r in re.finditer(r'\$((?:\\star\\?!?)+)\$\s*&(.*?)&\s*\\pageref\{([^}]+)\}', m.group(0)):
            niveaux[r.group(3)] = r.group(1).count('star')
    s = re.sub(r'\\noindent\\textbf\{\\large\{Liste.*?\\end\{center\}', '', s, flags=re.S)
    s = re.sub(r'\\chapter\*?\{.*?\}\n', '', s, count=1)
    # réglages de mise en page LaTeX sans équivalent web (sinon leurs arguments s'affichent)
    s = re.sub(r'\\(?:setlength|addtolength)\s*\{?\\[a-zA-Z]+\}?\s*\{[^{}]*\}', '', s)
    s = re.sub(r'\\renewcommand\s*\{?\\arraystretch\}?\s*\{[^{}]*\}', '', s)
    s = re.sub(r'\\(?:fancyhead|fancyfoot)\[[^\]]*\]\{(?:[^{}]|\{[^{}]*\})*\}', '', s)
    s = re.sub(r'\\(?:minitoc|linespread\{[^}]*\}|selectfont)\b', '', s)
    # renvois aux questions d'exercice : (iii)-(c) devient 3.c, comme la numérotation affichée (1., a., i.)
    ROM = {'i': 1, 'ii': 2, 'iii': 3, 'iv': 4, 'v': 5, 'vi': 6, 'vii': 7, 'viii': 8}

    def renvoi(m):
        r = m.group(1) + m.group(2) + str(ROM[m.group(3)])
        if m.group(4):
            r += '.' + m.group(4)
        if m.group(5):
            r += '.' + m.group(5)
        return r
    s = re.sub(r'(questions?)(\s|~)\((i{1,3}|iv|vi{0,3}|v)\)(?:(?:\s|~|-)*\(([a-h])\)?(?:(?:\s|~)*(i{1,3}|iv|v)\b)?)?', renvoi, s)
    if num == '1':
        a = s.index(r'\paragraph{Rédiger ses copies et les faire corriger}')
        b = s.index(r'\subsection{Méthodologie des épreuves aux concours administratifs}')
        s = s[:a] + s[b:]
        s, k = PARA_ISP_ANCIEN.subn(lambda m: PARA_ISP_NOUVEAU.replace('\\\\', '\\'), s)
        assert k == 1, 'paragraphe ISP introuvable'
    return s, niveaux


def decouper(s, num):
    """Arbre : chapitre {intro, sections[{titre, intro, sous[{titre, intro, pages[{titre, intro, parties[(titre, tex)]}]}]}]}."""
    ch = {'num': num, 'intro': '', 'sections': []}
    cur_txt = []
    niveau = 'chap'
    sec = sub = page = None
    if num == '5':   # titre collé au texte dans la source : sans ce saut de ligne, il s'affichait au début du paragraphe
        s, k = re.subn(r'(\\paragraph\{La politique budgétaire\}) (?=Le modèle IS/LM)', r'\1\n\n', s)
        assert k == 1, 'titre « La politique budgétaire » introuvable'
    lignes = s.split('\n')

    def deposer():
        t = '\n'.join(cur_txt)
        cur_txt.clear()
        if niveau == 'chap':
            ch['intro'] += t
        elif niveau == 'sec':
            sec['intro'] += t
        elif niveau == 'sub':
            sub['intro'] += t
        elif niveau == 'page':
            page['intro'] += t
        elif niveau == 'partie':
            page['parties'][-1][1] += t
    for l in lignes:
        m = re.match(r'\s*\\(section|subsection|subsubsection|paragraph)\*?(?:\[[^\]]*\])?\{(.*?)\}\s*(\\label\{[^}]*\})?\s*$', l)
        if m:
            deposer()
            kind, t = m.group(1), titre_tex(m.group(2))
            lab = re.search(r'\{([^}]*)\}', m.group(3)).group(1) if m.group(3) else None
            if kind == 'section':
                sec = {'titre': t, 'intro': '', 'sous': [], 'label': lab}
                ch['sections'].append(sec)
                niveau = 'sec'
            elif kind == 'subsection':
                sub = {'titre': t, 'intro': '', 'pages': [], 'label': lab}
                sec['sous'].append(sub)
                niveau = 'sub'
            elif kind == 'subsubsection':
                page = {'titre': t, 'intro': '', 'parties': [], 'label': lab}
                sub['pages'].append(page)
                niveau = 'page'
            else:
                page['parties'].append([t, ''])
                niveau = 'partie'
            continue
        cur_txt.append(l)
    deposer()
    # numérotation
    for i, se in enumerate(ch['sections'], 1):
        se['id'] = f'{num}.{i}'
        for j, su in enumerate(se['sous'], 1):
            su['id'] = f'{num}.{i}.{j}'
            for k, p in enumerate(su['pages'], 1):
                p['id'] = f'{num}.{i}.{j}.{k}'
    return ch


def charger(src_dir):
    arbres, niveaux = [], {}
    for num, fichier, titre in CHAPITRES:
        if not fichier:
            arbres.append({'num': num, 'titre': titre, 'prepa': True, 'intro': '', 'sections': []})
            continue
        s, niv = lire_chapitre(src_dir, fichier, num)
        niveaux.update(niv)
        a = decouper(s, num)
        a['titre'] = titre
        a['prepa'] = False
        arbres.append(a)
    return arbres, niveaux

"""Corrections des rappels mathématiques (section 1.4) repris du site econometrie.

Les pages d'econometrie arrivent avec leurs formules KaTeX déjà rendues. Pour les corriger, chaque page est
d'abord mise sous une forme de travail où chaque formule est remplacée par son code TeX entre ⟦ et ⟧
(⟦⟦ et ⟧⟧ pour les formules centrées). Les corrections, écrites avec $…$ et $$…$$, s'appliquent à cette forme ;
les formules inchangées reprennent ensuite leur rendu d'origine, et les formules nouvelles ou modifiées sont
rendues à nouveau par KaTeX (katex_lot.js, avec MathML). Chaque correction indique le nombre d'occurrences
attendu : un écart est signalé à la construction.

Le relevé des erreurs corrigées figure dans le journal des corrections (« Relecture de la partie mathématique »)."""
import html as _html
import json
import os
import re
import subprocess
import tempfile

ICI = os.path.dirname(os.path.abspath(__file__))
O, F = '⟦', '⟧'
DEBUT = re.compile(r'<span class="katex(-display)?">')
ANNOT = re.compile(r'<annotation encoding="application/x-tex">(.*?)</annotation>', re.S)
JETON = re.compile(O + O + '(.*?)' + F + F + '|' + O + '(.*?)' + F, re.S)
AVERTISSEMENTS = []


def _fin_span(s, i):
    """Indice juste après le </span> qui ferme la balise <span ouverte en i."""
    d = 0
    for m in re.compile(r'<span\b|</span>').finditer(s, i):
        d += 1 if m.group(0) != '</span>' else -1
        if d == 0:
            return m.end()
    raise ValueError('span non fermé')


QUEUE = '\u2064'
COLLE = '<span class="colle">'


def vue(s):
    """Remplace chaque formule rendue par ⟦tex⟧ ; renvoie la forme de travail et les rendus d'origine.

    Quand une formule en ligne est suivie d'un signe de ponctuation, econometrie en détache le dernier bloc,
    qu'il place avec la ponctuation dans un <span class="colle"> : ce bloc détaché devient la marque QUEUE."""
    morceaux, orig, queues, pos = [], {}, {}, 0
    while True:
        m = DEBUT.search(s, pos)
        if not m:
            break
        fin = _fin_span(s, m.start())
        bloc = s[m.start():fin]
        a = ANNOT.search(bloc)
        if not a:
            morceaux.append(s[pos:fin])
            pos = fin
            continue
        tex = _html.unescape(a.group(1))
        disp = bool(m.group(1))
        morceaux.append(s[pos:m.start()])
        if not disp and s.startswith(COLLE + '<span class="katex"><span aria-hidden', fin):
            d = fin + len(COLLE)
            fq = _fin_span(s, d)
            queues.setdefault(tex, (bloc, s[d:fq]))
            morceaux.append(O + tex + F + COLLE + QUEUE)
            pos = fq
            continue
        orig.setdefault((tex, disp), bloc)
        morceaux.append((O + O + tex + F + F) if disp else (O + tex + F))
        pos = fin
    morceaux.append(s[pos:])
    return ''.join(morceaux), (orig, queues)


def _rendre(items):
    if not items:
        return []
    with tempfile.TemporaryDirectory() as d:
        fin, fout = os.path.join(d, 'in.json'), os.path.join(d, 'out.json')
        json.dump([[_macros(t), disp, True] for t, disp in items], open(fin, 'w'))
        subprocess.run(['node', os.path.join(ICI, 'katex_lot.js'), fin, fout], check=True, cwd=ICI,
                       stdout=subprocess.DEVNULL)
        res = json.load(open(fout))
    out = []
    for (t, disp), r in zip(items, res):
        if isinstance(r, dict):
            AVERTISSEMENTS.append(f'KaTeX : {r["erreur"]} dans {t}')
            r = _html.escape(t)
        elif _macros(t) != t:
            r = r.replace('>' + _html.escape(_macros(t), quote=False) + '</annotation>', '>' + _html.escape(t, quote=False) + '</annotation>')
        out.append(r)
    return out


def _macros(t):
    # macros d'econometrie absentes de katex_lot.js
    return t.replace('\\llbracket', '[\\![').replace('\\rrbracket', ']\\!]')


def revenir(v, origs):
    orig, queues = origs
    rq = re.compile(O + '([^' + F + ']*)' + F + re.escape(COLLE + QUEUE))

    def rep_q(m):
        t = m.group(1)
        if t in queues:
            return queues[t][0] + COLLE + queues[t][1]
        return O + t + F + COLLE
    v = rq.sub(rep_q, v)
    nouveaux = []
    for m in JETON.finditer(v):
        cle = (m.group(1), True) if m.group(1) is not None else (m.group(2), False)
        if cle not in orig and cle not in nouveaux:
            nouveaux.append(cle)
    rendus = dict(zip(nouveaux, _rendre(nouveaux)))
    rendus.update(orig)

    def rep(m):
        cle = (m.group(1), True) if m.group(1) is not None else (m.group(2), False)
        return rendus[cle]
    return JETON.sub(rep, v)


def _jetons(t):
    t = re.sub(r'\$\$(.+?)\$\$', lambda m: O + O + m.group(1) + F + F, t, flags=re.S)
    return re.sub(r'\$(.+?)\$', lambda m: O + m.group(1) + F, t, flags=re.S)


def appliquer(s, ident):
    corr = CORR.get(ident)
    if not corr and ident not in AJOUT_QCM:
        return s
    corr = corr or []
    v, orig = vue(s)
    for a, b, n in corr:
        # « RAW: » : texte déjà sous la forme de travail (formules ⟦…⟧ contenant elles-mêmes des $ dans des \text{…})
        a2, b2 = (a[4:] if a.startswith('RAW:') else _jetons(a)), _jetons(b)
        k = v.count(a2)
        if k != n:
            AVERTISSEMENTS.append(f'corrections_maths {ident} : {k} occurrence(s) au lieu de {n} pour « {a[:70]} »')
        if k:
            v = v.replace(a2, b2)
    ajouts = ''.join(_question(*q) for q in AJOUT_QCM.get(ident, []))
    if ajouts:
        i = v.find('class="comprehension"')
        j = v.find('<p class="qcm-actions">', i)
        if i < 0 or j < 0:
            AVERTISSEMENTS.append(f'corrections_maths {ident} : bloc de questions introuvable')
        else:
            v = v[:j] + _jetons(ajouts) + v[j:]
    return revenir(v, orig)


def _question(enonce, options, ok, explication):
    boutons = ''.join(f'<button class="qopt" data-i="{i}" type="button">{o}</button>' for i, o in enumerate(options))
    return (f'<div class="qcm" data-ok="{ok}"><p class="qq"><span class="qn">0</span>{enonce}</p>'
            f'<div class="qopts">{boutons}</div><div class="qexp" hidden=""><p>{explication}</p></div></div>')


def supprimer_questions(soup, ident):
    """Retire les questions de compréhension en double (numérotation d'origine) et renumérote toutes les questions."""
    nums = SUPPR_QCM.get(ident, [])
    if not nums and ident not in AJOUT_QCM:
        return
    sec = soup.select_one('section.comprehension')
    if not sec:
        return
    qs = sec.select('div.qcm')
    for n in sorted(nums, reverse=True):
        if n <= len(qs):
            qs[n - 1].decompose()
        else:
            AVERTISSEMENTS.append(f'corrections_maths {ident} : pas de question {n}')
    for k, q in enumerate(sec.select('div.qcm'), 1):
        qn = q.select_one('.qn')
        if qn:
            qn.string = str(k)


# Questions de compréhension retirées parce qu'elles reprennent une autre question de la même page.
SUPPR_QCM = {
    '1.4.2.1': [4],
    '1.4.2.5': [3],
    '1.4.3.2': [3],
    '1.4.3.5': [3],
}

# (texte fautif, texte corrigé, nombre d'occurrences attendu), sur la forme de travail : $…$ pour une formule
# en ligne, $$…$$ pour une formule centrée.
CORR = {
    '1.4.1.1': [
        (r'\displaystyle\sum\limits_{k=1}^{n}a_{\color{red}2\color{black},k}b_{k,\color{blue}p\color{black}}',
         r'\displaystyle\sum\limits_{k=1}^{\color{gray}m\color{black}}a_{\color{red}2\color{black},k}b_{k,\color{blue}p\color{black}}', 1),
        ('ce n’est donc pas donc pas le cas', 'ce n’est donc pas le cas', 1),
        (r'$\text{Tr}(\textbf{A}+\textbf{B})=\text{Tr}(\textbf{A})+\textbf{Tr}(\textbf{B})$<span class="colle">' + QUEUE + '.</span>',
         r'<span class="colle">$\text{Tr}(\textbf{A}+\textbf{B})=\text{Tr}(\textbf{A})+\text{Tr}(\textbf{B})$.</span>', 1),
        ('La matrice vérifie, pour toute matrice', 'La matrice nulle vérifie, pour toute matrice', 1),
        (r'$\textbf{A}+\textbf{0}_3=\textbf{A}$', r'$\textbf{A}+\textbf{0}_n=\textbf{A}$', 1),
        (r'$\textbf{0}_3\textbf{A}=\textbf{A}\textbf{0}_3=\textbf{0}_3$', r'$\textbf{0}_n\textbf{A}=\textbf{A}\textbf{0}_n=\textbf{0}_n$', 1),
        (r'alors <span class="colle">$\textbf{A}+\textbf{B}$,</span> $\textbf{BA}$ et $\textbf{AB}$ sont inversibles et on a '
         r'$(\textbf{A}+\textbf{B})^{-1}=\textbf{A}^{-1}+\textbf{B}^{-1}$<span class="colle">' + QUEUE + ',</span> '
         r'$(\textbf{A}\textbf{B})^{-1}=\textbf{B}^{-1}\textbf{A}^{-1}$ et <span class="colle">$(\textbf{B}\textbf{A})^{-1}=\textbf{A}^{-1}\textbf{B}^{-1}$.</span>',
         r'alors $\textbf{AB}$ et $\textbf{BA}$ sont inversibles et on a $(\textbf{A}\textbf{B})^{-1}=\textbf{B}^{-1}\textbf{A}^{-1}$ et '
         r'<span class="colle">$(\textbf{B}\textbf{A})^{-1}=\textbf{A}^{-1}\textbf{B}^{-1}$.</span> En revanche, la matrice $\textbf{A}+\textbf{B}$ '
         r'n’est pas nécessairement inversible (par exemple, $\textbf{I}_n+(-\textbf{I}_n)$ est la matrice nulle) et, même lorsqu’elle l’est, '
         r'on n’a pas en général <span class="colle">$(\textbf{A}+\textbf{B})^{-1}=\textbf{A}^{-1}+\textbf{B}^{-1}$.</span>', 1),
        (r'de la forme $\lambda I_n$ où', r'de la forme $\lambda\textbf{I}_n$ où', 1),
    ],
    '1.4.1.2': [
        ('Supposons que qu’on ait', 'Supposons qu’on ait', 1),
        ('dans une <em>base orthogonale</em>)', 'dans une <em>base orthonormée</em>)', 1),
        ('appelée alors <em>multiplicité de la valeur propre</em>', 'appelée alors <em>multiplicité géométrique de la valeur propre</em>', 1),
        ('des valeurs propres d’une matrice diagonale <span class="colle">', 'des valeurs propres d’une matrice diagonalisable <span class="colle">', 1),
        ('admet trois valeurs distinctes', 'admet trois valeurs propres distinctes', 1),
        ('<li><p>Supposons tout d’abord <span class="colle">$a=4$.</span>', '<li><p>Supposons ensuite <span class="colle">$a=4$.</span>', 1),
    ],
    '1.4.1.3': [
        (r'c’est-à-dire si, et seulement si, on a $\text{rg}(\textbf{A})=n$ si,', r'c’est-à-dire si, et seulement si, on a $\text{rg}(\textbf{A})=p$ si,', 1),
        ('supposée de dimension <span class="colle">$p$,</span>', 'supposée de rang <span class="colle">$p$,</span>', 1),
        ('On peut prouver qu’on a ',
         'Lorsque les vecteurs $\\textbf{X}_1,\\allowbreak \\ldots,\\allowbreak \\textbf{X}_p$ sont deux à deux orthogonaux, on peut prouver qu’on a ', 1),
        (r'est le vecteur $\widetilde{\textbf{X}}$ dont la <em>distance</em> (euclidienne) à $E$ est la plus petite possible',
         r'est le vecteur de $E$ dont la <em>distance</em> (euclidienne) à $\textbf{X}$ est la plus petite possible', 1),
        (r'\underset{\textbf{Y}\in\mathbb R^n}{\text{arg min}}', r'\underset{\textbf{Y}\in E}{\text{arg min}}', 1),
        ('Une matrice symétrique est (semi-)définie positive si', 'Une matrice symétrique est semi-définie positive si', 1),
    ],
    '1.4.2.1': [
        ('de l’ensemble de départ ait même image', 'de l’ensemble de départ aient la même image', 1),
        ('la fonction carrée ', 'la fonction carré ', 2),
        (r'est alors du signe de $a$ sur $]-\infty,\allowbreak x_1]\cup[x_2,\allowbreak +\infty[$ et du signe opposé à celui de $a$ sur $]x_1,x_2[$',
         r'est alors du signe de $a$ sur $]-\infty,\allowbreak \min(x_1,x_2)]\cup[\max(x_1,x_2),\allowbreak +\infty[$ et du signe opposé à celui de $a$ sur $]\min(x_1,x_2),\allowbreak \max(x_1,x_2)[$', 1),
        ('Enfin, s $\\Delta$', 'Enfin, si $\\Delta$', 1),
        ('pour tout réel <span class="colle">$\\alpha$,</span> on pose',
         'pour tout réel $\\alpha$ et tout réel strictement positif <span class="colle">$x$,</span> on pose', 1),
    ],
    '1.4.2.4': [
        ('justifie une approximation constante en économie', 'justifie une approximation courante en économie', 1),
    ],
    '1.4.2.5': [
        (r'on a $\frac{\partial f}{\partial x_i}|_{(a_1,\ldots,a_n)}=a_i$ (voir', r'on a $\frac{\partial f}{\partial x_i}|_{(x_1,\ldots,x_n)}=b_i$ (voir', 1),
        (r'$\tau:t\mapsto \frac{f_{a,i}(x_i)-f_{a,i}(a_i)}{x_i-a_i}$', r'$\tau:x_i\mapsto \frac{f_{a,i}(x_i)-f_{a,i}(a_i)}{x_i-a_i}$', 1),
        ('lorsque le réel non nul $x_i$ tend vers', 'lorsque le réel $x_i$, distinct de $a_i$, tend vers', 1),
        (r'$\mathbb R^*$ <span class="colle">($\alpha<0$),</span> $\mathbb R^*_+$ <span class="colle">($0<\alpha<1$),</span> $\mathbb R$ <span class="colle">($\alpha\geq 1$)</span>',
         r'$]0,+\infty[$', 1),
        ('en outre, si la fonction ', 'en outre, la fonction ', 1),
        (r'''est également dérivable sur $D$ et on a, pour tout réel $x$ de <span class="colle">$D$,</span> <span class="colle">$(f^{\alpha})'(x)=\alpha f'(x)(f(x))^{\alpha-1}$''',
         r'''est également dérivable sur $D^*_+$ et on a, pour tout réel $x$ de <span class="colle">$D^*_+$,</span> <span class="colle">$(f^{\alpha})'(x)=\alpha f'(x)(f(x))^{\alpha-1}$''', 1),
        (' (et uniquement dans ce cas là)', '', 1),
    ],
    '1.4.2.7': [
        ('est alors appelé <em>voisinage</em>', 'est alors appelée <em>voisinage</em>', 1),
        (r'Soit $\textbf{a}:=(x,y)$ un élément de $D$ (c’est-à-dire que $(x,y)$ n’est pas situé sur les bornes de l’ensemble de définition de la fonction <span class="colle">$f$).</span>',
         r'Soit $\textbf{a}$ un élément de <span class="colle">$D$.</span>', 1),
        ('En outre, la matrice $\\textbf{A}$ est définie-positive (resp.',
         'En outre, lorsque $\\textbf{A}$ est symétrique (c’est le cas des matrices hessiennes), la matrice $\\textbf{A}$ est définie-positive (resp.', 1),
        ('lorsque $f$ est concave, tout point critique est un extremum <em>global</em>', 'lorsque $f$ est concave, tout point critique est un maximum <em>global</em>', 2),
        ('lorsque $f$ est convexe, tout point critique est un extremum <em>global</em>', 'lorsque $f$ est convexe, tout point critique est un minimum <em>global</em>', 2),
        ('(c’est-à-dire si le hessien garde un signe constant sur $D$ tout entier)',
         '(c’est-à-dire si la matrice hessienne est semi-définie positive en tout point de $D$, ou semi-définie négative en tout point de $D$)', 1),
        (r'$\mathcal D\times\mathbb R^*$', r'$\mathcal D\times\mathbb R$', 2),
        ('et tout réel strictement positif <span class="colle">$\\lambda$', 'et tout réel <span class="colle">$\\lambda$', 1),
        (r'$\text{det}(H(x_1^*,\allowbreak x_2^*,\allowbreak \lambda)>0$<span class="colle">' + QUEUE + ',</span> alors $(x_1^*,x_2^*)$ constitue un minimum local',
         r'<span class="colle">$\text{det}(H(x_1^*,\allowbreak x_2^*,\allowbreak \lambda))>0$,</span> alors $(x_1^*,x_2^*)$ constitue un maximum local', 1),
        (r'$\text{det}(H(x_1^*,\allowbreak x_2^*,\allowbreak \lambda)<0$<span class="colle">' + QUEUE + ',</span> alors $(x_1^*,x_2^*)$ constitue un maximum local',
         r'<span class="colle">$\text{det}(H(x_1^*,\allowbreak x_2^*,\allowbreak \lambda))<0$,</span> alors $(x_1^*,x_2^*)$ constitue un minimum local', 1),
        (r'$\text{det}(H(x_1^*,\allowbreak x_2^*,\allowbreak \lambda)=0$<span class="colle">' + QUEUE + ',</span>',
         r'<span class="colle">$\text{det}(H(x_1^*,\allowbreak x_2^*,\allowbreak \lambda))=0$,</span>', 1),
        ('si $\\mathcal L$ est convexe (ce qui est en particulier le cas si $f$ est concave et si $g$ est affine)',
         'si $\\mathcal L$ est convexe (ce qui est en particulier le cas si $f$ est convexe et si $g$ est affine)', 1),
        ('ne se généralise pas aux fonctions des trois variables ou plus', 'ne se généralise pas aux fonctions de trois variables ou plus', 1),
    ],
    '1.4.2.8': [
        (r'$\mathcal D\times\mathbb R^*$', r'$\mathcal D\times\mathbb R$', 2),
        (r'$\mathcal E:=\mathcal D\times(\mathbb R^k)^*$', r'$\mathcal E:=\mathcal D\times\mathbb R^k$', 2),
        (r'$(\mathbb R^k)^*$', r'$\mathbb R^k$', 1),
        (r'\underset{(x_1,x_2)\in\mathcal D}{\text{arg max}}f(x_1,\ldots,x_n)', r'\underset{(x_1,\ldots,x_n)\in\mathcal D}{\text{arg max}}f(x_1,\ldots,x_n)', 3),
        ('si $\\mathcal L$ est convexe (ce qui est en particulier le cas si $f$ est concave et $g$ affine ou, plus généralement, si $f$ est concave et si $\\lambda^* g$ est convexe)',
         'si $\\mathcal L$ est convexe (ce qui est en particulier le cas si $f$ est convexe et $g$ affine ou, plus généralement, si $f$ est convexe et si $\\lambda^* g$ est concave)', 1),
        ('si $\\mathcal L$ est convexe (ce qui est en particulier le cas si $f$ est concave et si $g_1,\\ldots,g_k$ sont affines ou, plus généralement, si $f$ est concave et si $\\lambda_1g_1,\\allowbreak \\ldots,\\allowbreak \\lambda_kg_k$ sont convexes)',
         'si $\\mathcal L$ est convexe (ce qui est en particulier le cas si $f$ est convexe et si $g_1,\\ldots,g_k$ sont affines ou, plus généralement, si $f$ est convexe et si $\\lambda_1g_1,\\allowbreak \\ldots,\\allowbreak \\lambda_kg_k$ sont concaves)', 1),
        ('de même, si $\\mathcal L$ est convexe (ce qui est en particulier le cas si $f$ est concave et si $g_1,\\ldots,g_k$ sont affines ou, plus généralement, si $f$ est concave et si $g_1,\\ldots,g_k$ sont convexes), alors $(x_1^*,\\ldots,x_n^*)$ est un minimum global sous la contrainte',
         'de même, pour rechercher un minimum de $f$, on applique ce qui précède à la fonction $-f$ : si $f$ est convexe et si $g_1,\\ldots,g_k$ sont convexes (en particulier si elles sont affines), un point $(x_1^*,\\ldots,x_n^*)$ qui vérifie les conditions précédentes pour $-f$ est un minimum global de $f$ sous la contrainte', 1),
        ('Quelle méthode du cours repose', 'Quelle méthode de l’économétrie repose', 1),
        ('Ce sera l’outil des moindres carrés', 'C’est l’outil des moindres carrés', 1),
    ],
    '1.4.3.2': [
        ('l’exemple précédent avec du lancer', 'l’exemple précédent du lancer', 1),
        ('à chaque résultat distinct est associé une probabilité', 'à chaque résultat distinct est associée une probabilité', 1),
        ('Ainsi, pour tout réel <span class="colle">$x$,</span> la dérivée de la <em>fonction de répartition</em>',
         'Ainsi, en tout réel $x$ où $f$ est continue, la dérivée de la <em>fonction de répartition</em>', 1),
        ('à tout nombre fini d’événement ou de variables', 'à tout nombre fini d’événements ou de variables', 1),
        (r'si, et seulement si, on a $\P(A_1\cap\cdots\cap A_n)=\P(A_1)\times\cdots\times\P(A_n)$<span class="colle">' + QUEUE + '.</span>',
         r'si, et seulement si, pour toute partie non vide $J$ de <span class="colle">$\{1,\ldots,n\}$,</span> on a <span class="colle">$\P\big(\bigcap_{j\in J}A_j\big)=\prod_{j\in J}\P(A_j)$ :</span> '
         r'l’égalité $\P(A_1\cap\cdots\cap A_n)=\P(A_1)\times\cdots\times\P(A_n)$ ne suffit donc pas.', 1),
        ('type="button">à valeurs dans $\\mathbb R$</button>', 'type="button">continue</button>', 1),
    ],
    '1.4.3.3': [
        ('Enfin, soit $f$ une fonction de $\\mathbb R$ dans $\\mathbb R$ définie au moins en <span class="colle">$\\mathbb E[X]$.</span> Si la fonction $g(X)$ admet',
         'Enfin, soit $g$ une fonction de $\\mathbb R$ dans $\\mathbb R$ définie sur <span class="colle">$X(\\Omega)$.</span> Si la variable aléatoire $g(X)$ admet', 1),
        ('Soit $\\lambda$ un réel. On suppose que $X$ et $Y$ admettent une variance.', 'Soit $\\lambda$ et $\\mu$ deux réels. On suppose que $X$ et $Y$ admettent une variance.', 1),
        ('est symétrique réelle, donc diagonalisable : ses valeurs propres sont toutes positives ou nulles ;',
         'est symétrique réelle, donc diagonalisable ; comme, de plus, on a $\\textbf{a}^T\\text{\\textbf{Var}}(\\textbf{X})\\textbf{a}=\\text{\\textbf{Var}}(\\textbf{a}^T\\textbf{X})\\geq 0$ pour tout vecteur $\\textbf{a}$ de <span class="colle">$\\mathbb R^n$,</span> ses valeurs propres sont toutes positives ou nulles ;', 1),
    ],
    '1.4.3.5': [
        (r'Attention toutefois, si lesdites suites convergent respectivement vers des variables aléatoires $X$ et <span class="colle">$Y$,</span> on n’a pas nécessairement convergence en probabilité de la suite $(X_n+Y_n)_{n\in\mathbb N^*}$ vers la variable aléatoire <span class="colle">$X+Y$.</span>',
         r'Ce résultat reste vrai lorsque lesdites suites convergent en probabilité vers des variables aléatoires $X$ et <span class="colle">$Y$ :</span> la suite $(X_n+Y_n)_{n\in\mathbb N^*}$ converge alors en probabilité vers la variable aléatoire <span class="colle">$X+Y$.</span> Cette propriété ne vaut pas, en revanche, pour la convergence en loi.', 1),
        (r'Supposons que la suite $(X_n)_{n\in\mathbb N^*}$ et $(Y_n)_{n\in\mathbb N^*}$ converge en loi', r'Supposons que la suite $(X_n)_{n\in\mathbb N^*}$ converge en loi', 1),
        (r'et $Y$ une variable aléatoire réelle définie sur ce même espace. Supposons que la suite $(X_n)_{n\in\mathbb N^*}$ converge <em>en loi</em>',
         r'et $c$ un réel. Supposons que la suite $(X_n)_{n\in\mathbb N^*}$ converge <em>en loi</em>', 1),
        ('converge <em>en probabilité</em> vers la variable aléatoire <span class="colle">$Y$.</span>', 'converge <em>en probabilité</em> vers la constante <span class="colle">$c$.</span>', 1),
        ('vers la variable aléatoire $X+Y$ et, d’autre part', 'vers la variable aléatoire $X+c$ et, d’autre part', 1),
        ('vers la variable aléatoire <span class="colle">$XY$ :</span> ce résultat', 'vers la variable aléatoire <span class="colle">$cX$ :</span> ce résultat', 1),
    ],
    '1.4.3.6': [
        ('Le chapitre 5 applique cette démarche', 'Le chapitre 5 du cours d’économétrie applique cette démarche', 1),
        ('<span class="colle">$p$-value</span>', '<span class="colle">$p$-valeur</span>', 1),
    ],
}


# Questions ajoutées pour porter chaque page à quatre questions au moins (une seule bonne réponse ; indice de
# la bonne réponse, compté à partir de 0).
AJOUT_QCM = {
    r'1.4.1.2': [
        (r'Une matrice carrée d’ordre 3 qui admet trois valeurs propres distinctes est :',
         [r'symétrique', r'diagonalisable', r'inversible', r'nulle'], 1,
         r'Chaque valeur propre apporte au moins un vecteur propre, et des vecteurs propres associés à des valeurs propres distinctes sont linéairement indépendants : on obtient une base de vecteurs propres. La matrice n’est pas forcément inversible (0 peut être valeur propre) ni symétrique.'),
    ],
    r'1.4.2.2': [
        (r'Pour tout entier naturel non nul $n$, la somme $1+2+\cdots+n$ vaut :',
         [r'$n^2$', r'$\dfrac{n(n-1)}{2}$', r'$\dfrac{n(n+1)}{2}$', r'$\dfrac{n^2}{2}$'], 2,
         r'C’est la somme des termes d’une suite arithmétique : le nombre de termes multiplié par la moyenne du premier et du dernier, soit $n\times\frac{1+n}{2}$.'),
        (r'Pour un réel $q$ vérifiant $|q|<1$, la série $\sum_{k\geq 0}q^k$ :',
         [r'diverge', r'converge vers $\dfrac{1}{1-q}$', r'converge vers $\dfrac{q}{1-q}$', r'converge vers 1'], 1,
         r'Les sommes partielles valent $\frac{1-q^{n+1}}{1-q}$ et $q^{n+1}$ tend vers 0. C’est le calcul qui donne la valeur actuelle d’une rente.'),
    ],
    r'1.4.2.3': [
        (r'Si $f^{\prime}(x)>0$ pour tout réel $x$ d’un intervalle $I$, alors la fonction $f$ est, sur $I$ :',
         [r'positive', r'convexe', r'bornée', r'strictement croissante'], 3,
         r'Le signe de la dérivée donne le sens de variation ; il ne dit rien du signe de $f$, de sa convexité ni de ses bornes.'),
        (r'Toute fonction dérivable en un point est continue en ce point.',
         [r'Vrai', r'Faux'], 0,
         r'La réciproque est fausse : la fonction valeur absolue est continue en 0 sans y être dérivable.'),
    ],
    r'1.4.2.4': [
        (r'Au voisinage de 0, le développement limité à l’ordre 2 de $\mathrm{e}^x$ est :',
         [r'$1+x+x^2$', r'$x+\dfrac{x^2}{2}$', r'$1+x+\dfrac{x^2}{2}$', r'$1-x+\dfrac{x^2}{2}$'], 2,
         r'La formule de Taylor donne $f(0)+f^{\prime}(0)\,x+\frac{f^{\prime\prime}(0)}{2}\,x^2$, et l’exponentielle et ses dérivées valent toutes 1 en 0.'),
        (r'L’intégrale $\int_0^1 x^2\,\mathrm{d}x$ vaut :',
         [r'$\dfrac{1}{3}$', r'$\dfrac{1}{2}$', r'1', r'$\dfrac{2}{3}$'], 0,
         r'Une primitive de $x\mapsto x^2$ est $x\mapsto\frac{x^3}{3}$ ; l’intégrale vaut donc $\frac{1}{3}-0$.'),
    ],
    r'1.4.2.5': [
        (r'Pour $f(x,y)=x^2+xy+y^2$, la dérivée croisée $\frac{\partial^2 f}{\partial x\,\partial y}$ vaut :',
         [r'0', r'2', r'1', r'$x+y$'], 2,
         r'On a $\frac{\partial f}{\partial x}=2x+y$, que l’on dérive ensuite par rapport à $y$ : on obtient 1.'),
        (r'La productivité marginale du travail de la fonction de production $F(K,L)=K^{0{,}5}L^{0{,}5}$ vaut :',
         [r'$0{,}5\,K^{-0{,}5}L^{0{,}5}$', r'$0{,}5\,K^{0{,}5}L^{-0{,}5}$', r'$K^{0{,}5}L^{-0{,}5}$', r'$0{,}25\,K^{-0{,}5}L^{-0{,}5}$'], 1,
         r'On dérive par rapport à $L$ en traitant $K$ comme une constante : $\frac{\partial F}{\partial L}=0{,}5\,K^{0{,}5}L^{-0{,}5}$.'),
    ],
    r'1.4.2.6': [
        (r'Pour $f(K,L)=K^{0{,}3}L^{0{,}7}$, la quantité $K\frac{\partial f}{\partial K}+L\frac{\partial f}{\partial L}$ vaut :',
         [r'0', r'$2f(K,L)$', r'$0{,}21\,f(K,L)$', r'$f(K,L)$'], 3,
         r'La fonction est homogène de degré $0{,}3+0{,}7=1$ : le théorème d’Euler donne $1\times f(K,L)$.'),
        (r'On a $\frac{\partial f}{\partial K}=0{,}2$ et $\frac{\partial f}{\partial L}=0{,}8$. Si $K$ augmente de 1 et $L$ baisse de $0{,}5$, la différentielle totale prévoit une variation de $f$ de :',
         [r'$0{,}6$', r'$-0{,}2$', r'$0{,}2$', r'$-0{,}6$'], 1,
         r'On calcule $\mathrm{d}f=0{,}2\times 1+0{,}8\times(-0{,}5)=0{,}2-0{,}4=-0{,}2$.'),
    ],
    r'1.4.2.7': [
        (r'Une matrice symétrique dont les valeurs propres valent 1 et 3 est :',
         [r'définie-négative', r'indéfinie', r'définie-positive', r'semi-définie-négative'], 2,
         r'Une matrice symétrique est définie-positive si, et seulement si, ses valeurs propres sont toutes strictement positives.'),
    ],
    r'1.4.2.8': [
        (r'À l’optimum d’un programme de maximisation de l’utilité sous contrainte de budget, le multiplicateur de Lagrange vaut 3. Un euro de revenu supplémentaire augmente l’utilité maximale d’environ :',
         [r'1', r'3', r'$\dfrac{1}{3}$', r'0'], 1,
         r'Le multiplicateur mesure la sensibilité de la valeur optimale à un relâchement de la contrainte : c’est le prix implicite de la contrainte.'),
    ],
    r'1.4.3.1': [
        (r'La variance empirique (en divisant par $n$) de la série $(1,2,3)$ vaut :',
         [r'1', r'$\dfrac{2}{3}$', r'2', r'$\dfrac{1}{3}$'], 1,
         r'La moyenne vaut 2 et les carrés des écarts à la moyenne valent 1, 0 et 1 : leur moyenne est $\frac{2}{3}$.'),
        (r'Pour comparer la dispersion de deux séries d’ordres de grandeur très différents, on utilise de préférence :',
         [r'la variance', r'l’étendue', r'le mode', r'le coefficient de variation'], 3,
         r'Rapport de l’écart-type à la moyenne, le coefficient de variation est sans unité.'),
    ],
    r'1.4.3.2': [
        (r'Une usine produit 60 % de ses pièces sur une machine défectueuse dans 2 % des cas, et 40 % sur une machine défectueuse dans 5 % des cas. La probabilité qu’une pièce prise au hasard soit défectueuse vaut :',
         [r'3,5 %', r'3,2 %', r'7 %', r'2 %'], 1,
         r'D’après la formule des probabilités totales, elle vaut $0{,}6\times 0{,}02+0{,}4\times 0{,}05=0{,}032$.'),
    ],
    r'1.4.3.4': [
        (r'Si $X$ suit la loi de Poisson $\mathcal P(4)$, sa variance vaut :',
         [r'2', r'16', r'4', r'$\dfrac{1}{4}$'], 2,
         r'Pour une loi de Poisson, l’espérance et la variance sont toutes deux égales au paramètre.'),
        (r'Si $X$ et $Y$ sont indépendantes, de lois respectives $\mathcal N(1,4)$ et $\mathcal N(2,5)$, la variable $X+Y$ suit la loi :',
         [r'$\mathcal N(3,9)$', r'$\mathcal N(3,3)$', r'$\mathcal N(3,20)$', r'$\mathcal N(2,9)$'], 0,
         r'Les espérances s’ajoutent et, les variables étant indépendantes, les variances aussi : $1+2=3$ et $4+5=9$.'),
    ],
    r'1.4.3.6': [
        (r'L’erreur quadratique moyenne d’un estimateur est égale à :',
         [r'sa variance', r'le carré de son biais', r'sa variance augmentée du carré de son biais', r'sa variance diminuée de son biais'], 2,
         r'On a $\mathbb E\big[(\widehat{\theta}_n-\theta)^2\big]=\text{\textbf{Var}}(\widehat{\theta}_n)+\big(\mathbb E[\widehat{\theta}_n]-\theta\big)^2$.'),
        (r'Sur 400 observations, la moyenne vaut 50 et l’écart-type estimé 20. La demi-largeur de l’intervalle de confiance à 95 % de l’espérance vaut environ :',
         [r'0,98', r'1,96', r'3,92', r'39,2'], 1,
         r'L’erreur-type vaut $20/\sqrt{400}=1$ ; on la multiplie par le quantile 1,96.'),
    ],
}


# Résultats démontrés dans le texte courant mis en forme de propositions, suivies d'une démonstration repliable rédigée
# (demande de l'auteur, 17 décembre 2026, 11 h 13 et 11 h 28).
def _red(nom):
    return open(os.path.join(ICI, 'redactions', nom), encoding='utf-8').read().rstrip('\n')

CORR.setdefault('1.4.1.2', []).append(('RAW:' + _red('diag_1412_ancien.txt'), _red('diag_1412_neuf.txt'), 1))
CORR.setdefault('1.4.2.2', []).append((_red('recurrence_1422_ancien.txt'), _red('recurrence_1422_neuf.txt'), 1))

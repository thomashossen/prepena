# -*- coding: utf-8 -*-
"""Pages de garde des six chapitres (demandes de l'auteur, 24 décembre 2026, 20 h 53 et 23 h 08).

`appliquer` remplace les anciens chapôs par ceux de `gardes_textes.py`. Les passages techniques des anciens chapôs ouvrent la
page de cours qui traite le sujet (DEPLACER). Aucune référence ne disparaît, ce que vérifie la fin de la fonction. `page` écrit la page de garde : bandeau, introduction, sommaire en quatre
cartes, puis une rangée par section."""
import html
import re

from gardes_textes import CHAPOS, CIRCUIT

FIN = object()        # couper jusqu'à la fin du texte
DEBUT = object()      # couper depuis le début du texte

# (ancien chapô, page d'arrivée, corrections du texte, place : « tete », « fin » ou « joindre » au premier paragraphe)
# Seuls restent dans les pages de cours les passages techniques ; tout le reste est sur la page de garde (auteur, 24 décembre, 23 h 08).
DEPLACER = [
    ('1.3', '1.3.1.1', [('Trois observations structurent cette réflexion préparatoire.', DEBUT),
                        ('Trois observations structurent cette réflexion préparatoire.', 'Trois observations guident la préparation.'),
                        ("nous avons établi aux chapitres précédents que", "les deux premières sections du chapitre ont établi que")], 'tete'),
    ('1.3.1', '1.3.1.1', [("\\textbf{décentrer son regard}: au lieu", "\\textbf{décentrer son regard}, au lieu")], 'tete'),
    ('1.3.2', '1.3.2.4', [('À titre de remarque,', DEBUT)], 'fin'),
    ('2.3.1', '2.3.1.1', [], 'tete'),
    ('2.3.2', '2.3.2.1', [], 'tete'),
    ('2.4.1', '2.4.1.1', [], 'tete'),
    ('2.4.2', '2.4.2.1', [], 'tete'),
    ('3.4.2', '3.4.2.2', [('Une structure oligopolistique', DEBUT)], 'tete'),
    ('4.1.1', '4.1.1.1', [], 'tete'),
    ('4.1.2', '4.1.2.1', [], 'tete'),
    ('4.1.3', '4.1.3.1', [], 'joindre'),
    ('4.2.2', '4.2.2.1', [], 'tete'),
    ('4.3.1', '4.3.1.1', [], 'joindre'),
    ('4.4', '4.4.1.1', [("décrites jusqu'ici", 'décrites à la section 4.3.3'), (' Les \\myind{cryptomonnaies} -- Bitcoin depuis', FIN)], 'tete'),
    ('4.4.1', '4.4.1.1', [], 'joindre'),
    ('4.4.2', '4.4.2.1', [], 'tete'),
]
# phrases des pages de cours qui désignaient mal une partie
CORRIGER = [('5.3.4.3', 'étudiées dans la première section du chapitre', 'étudiées à la section 5.3.3.3'),
            ('2.4.3.1', 'occupe une place centrale dans ces transformations', 'occupe une place centrale dans les transformations du travail')]


def _uni(t):
    return t.replace('’', "'")


def _trouver(t, a, ou):
    n = _uni(t).count(_uni(a))
    if n != 1:
        raise ValueError(f'pages de garde : {n} occurrence(s) en {ou} de « {a[:80]} »')
    return _uni(t).index(_uni(a))


def _corriger(t, regles, ou):
    """Règles : (ancien, nouveau), (début, FIN), (début, DEBUT), (début, fin, nouveau) où « fin » est compris dans la coupe."""
    for r in regles:
        i = _trouver(t, r[0], ou)
        if len(r) == 3:
            j = len(t) if r[1] is FIN else _trouver(t, r[1], ou) + len(r[1])
            t = t[:i] + r[2] + t[j:]
        elif r[1] is FIN:
            t = t[:i]
        elif r[1] is DEBUT:
            t = t[i:]
        else:
            t = t[:i] + r[1] + t[i + len(r[0]):]
    return t


def _propre(t):
    t = re.sub(r'\\(?:newpage|bigskip)\b\s*', '', t).strip()
    return re.sub(r'^\\noindent\s*', '', t)


def _clefs(t):
    return {k.strip() for m in re.findall(r'\\cite[a-z]*(?:\[[^\]]*\])*\{([^}]+)\}', t) for k in m.split(',')}


def appliquer(arbres, accorder=lambda t: t):
    """`accorder` : accord du verbe avec le nombre d'auteurs cités (accords_cites), déjà passé sur le reste du cours."""
    noeuds, pages = {}, {}
    for ch in arbres:
        noeuds[str(ch['num'])] = ch
        for se in ch['sections']:
            noeuds[se['id']] = se
            for su in se['sous']:
                noeuds[su['id']] = su
                for p in su['pages']:
                    pages[p['id']] = p
    if set(noeuds) != set(CHAPOS):
        raise ValueError(f'pages de garde : chapôs manquants ou en trop {sorted(set(noeuds) ^ set(CHAPOS))}')
    anciens = {i: x['intro'] for i, x in noeuds.items()}
    # la question à réponse courte de 2.4.3 suit la partie sur le travail hybride (2.4.3.2)
    t = anciens['2.4.3']
    qrc = t[t.index('\\begin{qrc}'):t.index('\\end{qrc}') + len('\\end{qrc}')]
    pa = pages['2.4.3.2']['parties'][0]
    if 'hybride' not in pa[0] or '\\begin{qrc}' in pa[1]:
        raise ValueError('pages de garde : place de la question « Penser à l’envers »')
    pa[1] = pa[1].rstrip() + '\n\n' + qrc + '\n'
    # le circuit économique suit le paragraphe de 1.1.1.1 sur le Tableau économique de Quesnay (auteur, 25 décembre 2026, 6 h 06)
    pa = pages['1.1.1.1']['parties'][2]
    i = _trouver(pa[1], "L'opposition des physiocrates au mercantilisme", '1.1.1.1')
    if 'Tableau économique' not in pa[1][:i]:
        raise ValueError('pages de garde : place du circuit économique')
    pa[1] = pa[1][:i].rstrip() + '\n\n\\medskip\n' + accorder(CIRCUIT) + '\n\n\\medskip\n' + pa[1][i:]
    # textes déplacés : ceux d'une même page se suivent dans l'ordre du chapitre
    tete = {}
    for source, cible, regles, place in DEPLACER:
        x = _propre(_corriger(anciens[source], regles, source))
        if place == 'fin':
            pages[cible]['intro'] = pages[cible]['intro'].rstrip() + '\n\n' + x + '\n'
        else:
            tete.setdefault(cible, []).append((x, place))
    for cible, morceaux in tete.items():
        suite = _propre(pages[cible]['intro'])
        for x, place in reversed(morceaux):
            suite = x + (' ' if place == 'joindre' else '\n\n') + suite
        pages[cible]['intro'] = '\n\\noindent ' + suite + '\n'
    for pid, a, b in CORRIGER:
        pages[pid]['intro'] = _corriger(pages[pid]['intro'], [(a, b)], pid)
    for i, x in noeuds.items():
        x['intro'] = '\n' + accorder(CHAPOS[i]) + '\n'
    # aucune référence ni étiquette des anciens chapôs ne disparaît : elle est sur la page de garde ou dans une page de cours
    tout = ''.join(CHAPOS.values()) + ''.join(p.get('intro', '') + ''.join(y for _, y in p.get('parties', [])) for p in pages.values() if not p.get('eco'))
    vieux = ''.join(anciens.values())
    perdues = _clefs(vieux) - _clefs(tout)
    if perdues:
        raise ValueError(f'pages de garde : références perdues {sorted(perdues)}')
    etiq = set(re.findall(r'\\label\{([^}]*)\}', vieux)) - set(re.findall(r'\\label\{([^}]*)\}', tout))
    if etiq:
        raise ValueError(f'pages de garde : étiquettes perdues {sorted(etiq)}')
    notions = set(re.findall(r'\\myind\{([^}]*)\}', vieux)) - set(re.findall(r'\\myind\{([^}]*)\}', tout))
    if notions:
        print('pages de garde : notions qui ne sont plus marquées dans le cours :', sorted(notions))
    return arbres


# ---------------------------------------------------------------------------------------------------------------- mise en page
def _e(s):
    return html.escape(s, quote=True)


def _nb(n, mot):
    """Le nombre est isolé dans une balise : sa mise à jour ne change pas la phrase à traduire."""
    return f'<span class="garde-nb">{n}</span> {mot}'


def page(ch, chapitres, r, pied=''):
    """Contenu de la page de garde, sans l'en-tête ni le pied. `r` : racine relative du site ; `pied` : notes et bibliographie."""
    pages = [p for se in ch['sections'] for su in se['sous'] for p in su['pages']]
    nq = sum(len(p.get('qrcs') or []) for p in pages)
    npb = sum(len(p.get('problemes') or []) for p in pages)
    ancre = lambda i: 'sec-' + i.replace('.', '-')
    h = [f'<main class="garde" id="contenu" data-page="{ch["url"]}">',
         '<div class="bandeau"><div class="bandeau-in">'
         f'<div class="bandeau-num">{int(ch["num"]):02d}</div><div class="bandeau-titre"><div class="lab">Chapitre</div><h1>{_e(ch["titre"])}</h1></div>'
         f'<div class="bandeau-prog" data-chapitre="{ch["num"]}">Chapitre lu à <span data-pct>0</span> % · <a href="{r}progression.html">Ma progression</a>'
         '<div class="jauge"><div></div></div></div></div></div>',
         '<div class="garde-corps"><div class="garde-ouverture">',
         f'<div class="prose garde-chapo">{ch["intro_h"]}</div>',
         '<div class="garde-bref">',
         f'<div class="garde-nbs"><p>{_nb(len(pages), "pages")}</p><p>{_nb(nq, "QRC")}</p><p>{_nb(npb, "problèmes" if npb > 1 else "problème")}</p></div>',
         f'<a class="b-plein" href="{r}{pages[0]["url"]}">Commencer la lecture</a>',
         '</div></div>',
         '<nav class="garde-index" aria-label="Sections du chapitre">']
    for se in ch['sections']:
        n = sum(len(su['pages']) for su in se['sous'])
        h.append(f'<a href="#{ancre(se["id"])}"><div class="n">{se["id"]}</div><div class="garde-t">{se["titre_h"]}</div>'
                 f'<div class="garde-p">{_nb(n, "pages")}</div></a>')
    h.append('</nav>')
    for se in ch['sections']:
        h.append(f'<section class="garde-sec"><div class="garde-tete"><h2 id="{ancre(se["id"])}"><span class="n">{se["id"]}</span> {se["titre_h"]}</h2>'
                 f'<div class="prose">{se["intro_h"]}</div></div><div class="garde-sous">')
        for su in se['sous']:
            h.append(f'<div class="garde-ss"><h3 id="{ancre(su["id"])}"><span class="n">{su["id"]}</span> {su["titre_h"]}</h3>'
                     f'<div class="prose">{su["intro_h"]}</div>'
                     '<ul class="liste-pages">' + ''.join(f'<li><a href="{r}{p["url"]}" data-url="{p["url"]}"><span class="n">{p["id"]}</span>{p["titre_h"]}</a></li>' for p in su['pages'])
                     + '</ul></div>')
        h.append('</div></section>')
    rang = [c['num'] for c in chapitres].index(ch['num'])
    v = []
    if rang:
        c = chapitres[rang - 1]
        v.append(f'<a class="prec" href="{r}{c["url"]}">← Chapitre précédent<b>{_e(c["titre"])}</b></a>')
    if rang + 1 < len(chapitres):
        c = chapitres[rang + 1]
        v.append(f'<a class="suiv" href="{r}{c["url"]}">Chapitre suivant →<b>{_e(c["titre"])}</b></a>')
    h.append(f'<nav class="voisins">{"".join(v)}</nav>{pied}</div></main>')
    return ''.join(h)

"""Écriture des pages du site."""
import graphes_cours
import os, re, json, html, csv, unicodedata
from bs4 import BeautifulSoup
import gabarit, cours
import qcm_cours
from latex2html import esc, typo_fr

NB = ' '


def racine_de(url):
    return '../' * url.count('/')


def ecrire_fichier(base, url, contenu):
    p = os.path.join(base, url)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8') as f:
        f.write(contenu)


def plan_chapitre(ch, url_courante, racine):
    h = [f'<nav class="plan" aria-label="Sommaire du chapitre" id="plan">']
    for se in ch['sections']:
        ouvert = any(p['url'] == url_courante for su in se['sous'] for p in su['pages']) or url_courante == ch['url']
        h.append(f'<details{" open" if ouvert else ""}><summary>{se["id"]} {se["titre_h"]}</summary>')
        for su in se['sous']:
            h.append(f'<div class="sous-titre">{su["id"]} {su["titre_h"]}</div>')
            for p in su['pages']:
                cl = ' class="courant" aria-current="page"' if p['url'] == url_courante else ''
                h.append(f'<a href="{racine}{p["url"]}" data-url="{p["url"]}"{cl}>{p["id"]} {p["titre_h"]}</a>')
        h.append('</details>')
    h.append('</nav>')
    return ''.join(h)


def bibliographie(cles, bib, titre='Bibliographie de la page'):
    vues = []
    for k in cles:
        if k not in vues:
            vues.append(k)
    if not vues:
        return ''
    vues.sort(key=bib.cle_tri)
    items = ''.join(f'<p id="ref-{esc(k)}">{bib.notice(k)}</p>' for k in vues)
    return f'<section class="biblio" id="bibliographie" aria-labelledby="t-biblio"><h2 class="biblio-titre" id="t-biblio">{titre}</h2>{items}</section>'


def _sans_point(n):
    """Texte de note sans point ni espace parasites en tête (« . Au sens… » → « Au sens… »)."""
    return re.sub(r'^(?:\s|&nbsp;|\u00a0|\u202f)*[.·]+(?:\s|&nbsp;|\u00a0|\u202f)*', '', n)


def notes_html(notes):
    if not notes:
        return ''
    return '<div class="notes">' + ''.join(f'<p id="note-{i}"><a href="#appel-{i}">{i}</a>{_sans_point(n)}</p>' for i, n in enumerate(notes, 1)) + '</div>'


FIGURES = {
    'asad': ('avant', 'asad-exo', 'Chocs de demande et d’offre dans le modèle AS/AD'),
    'phillips': ('avant', 'infl-exo', 'La courbe de Phillips augmentée des anticipations'),
}
# les dessins TikZ du cours sont remplacés par des graphiques interactifs : voir graphes_cours.py


def placer_figures(h):
    mises = []
    for code, (ou, ident, titre) in FIGURES.items():
        bloc = (f'<div class="figure-int fp" data-fig="{code}" id="fig-{code}"><span class="fi-kicker">Figure interactive</span>'
                f'<div class="fi-titre">{titre}</div><div class="fp-zone"></div></div>')
        m = re.search(r'<(figure|section)[^>]*\bid="' + re.escape(ident) + r'"', h)
        if not m:
            continue
        if ou == 'avant':
            h = h[:m.start()] + bloc + h[m.start():]
        else:
            fin = h.index('</' + m.group(1) + '>', m.end()) + len(m.group(1)) + 3
            h = h[:fin] + bloc + h[fin:]
        mises.append(code)
    return h, mises


def bloc_probleme(code, titre, r):
    """Carte d'un problème, sur le modèle des exercices. Sur la ligne de l'étiquette « Problème » : numéro de l'énoncé,
    autre énoncé, niveau (si le générateur en a), copier le lien, PDF, Word (assets/js/site.js) ; puis le titre et le
    générateur, réduit à l'énoncé numéroté et au corrigé déroulable (demandes de l'auteur, 17 décembre 2026)."""
    return (f'<section class="probleme" id="probleme-{code}" data-gen="{code}">'
            f'<div class="probleme-tete"><span class="bloc-lab">Problème</span><span class="pb-outils">'
            f'<label class="pb-g">N°<input class="pb-n" type="text" inputmode="numeric" value="1" aria-label="Numéro de l’énoncé"></label>'
            f'<button type="button" class="pb-autre" title="Tirer un autre énoncé" aria-label="Tirer un autre énoncé">⟳</button>'
            f'<label class="pb-g pb-g-niv" hidden>Niveau<select class="pb-niv" aria-label="Niveau"></select></label>'
            f'<span class="pb-sep" aria-hidden="true"></span>'
            f'<button type="button" class="pb-lien">Copier le lien</button>'
            f'<button type="button" class="pb-pdf" title="Exporter en PDF">PDF</button>'
            f'<button type="button" class="pb-word" title="Exporter en Word">Word</button></span></div>'
            f'<h4 class="bloc-titre probleme-titre">{titre}</h4>'
            f'<iframe title="Problème : {titre}" loading="lazy" data-src="{r}generateurs/{code}.html?embed=1"></iframe></section>')


SOUS_TITRE = re.compile(r'<p><strong>\((?:i{1,3}|iv|v|vi{1,3})\)\s*(.*?)</strong></p>', re.S)


def sous_titres(h, n, i):
    """Les subdivisions (i), (ii), (iii) d'une partie deviennent des titres numérotés, 4.1.3.2.3.1, 4.1.3.2.3.2…
    (demande de l'auteur, 22 décembre 2026, 8 h 13). Renvoie le HTML et la liste (ancre, numéro, titre)."""
    sous = []

    def rempl(m):
        k = len(sous) + 1
        sous.append((f'p{i}-{k}', f'{n}.{k}', m.group(1).strip()))
        return f'<h3 class="sous-partie" id="p{i}-{k}"><span class="n">{n}.{k}</span> {m.group(1).strip()}</h3>'
    h = SOUS_TITRE.sub(rempl, h)
    if sous:   # renvois internes « établies en (i) », « à chaque étape de (ii) »
        rang = {'i': 0, 'ii': 1, 'iii': 2, 'iv': 3, 'v': 4}
        h = re.sub(r'\b(en|de)(?:\s|&nbsp;)\((i{1,3}|iv|v)\)', lambda m: f'{m.group(1)} <a href="#{sous[rang[m.group(2)]][0]}">{sous[rang[m.group(2)]][1]}</a>' if rang[m.group(2)] < len(sous) else m.group(0), h)
    return h, sous


def page_cours(p, prec, suiv, bib, maths):
    url = p['url']
    r = racine_de(url)
    ch, se, su = p['chap'], p['sec'], p['sub']
    corps = [f'<div class="prose">{p["intro_h"]}']
    sur = []
    i = 0
    import placement_problemes
    apres = {}
    for code, titre in p.get('problemes', []):
        apres.setdefault(placement_problemes.partie_de(p, code), []).append((code, titre))
    for k, (t, h) in enumerate(p['parties_h']):
        if re.sub(r'<[^>]+>', '', t).strip().lower() == 'points à retenir':
            # les points à retenir ne sont jamais numérotés, et la partie n'a pas de titre : seul reste le
            # cadre « À retenir », comme au chapitre 1 (demandes de l'auteur, 16 décembre 2026, 14 h 53 et 18 h 52)
            corps.append(f'<div id="retenir">{h}</div>')
            continue
        i += 1
        n = f'{p["id"]}.{i}'
        h, sous = sous_titres(h, n, i)
        corps.append(f'<h2 id="p{i}"><span class="n">{n}</span> {t}</h2>{h}')
        sur.append(f'<a href="#p{i}"><span class="n">{n}</span>{t}</a>')
        sur.extend(f'<a class="sur-sous" href="#{anc}"><span class="n">{num}</span>{ti}</a>' for anc, num, ti in sous)
        if apres.get(k):
            # problème placé juste après la partie qui traite ses notions (étape 4 quater, 17 décembre 2026)
            corps.append('</div>' + ''.join(bloc_probleme(c, ti, r) for c, ti in apres[k]) + '<div class="prose">')
            sur.extend(f'<a class="sur-prob" href="#probleme-{c}">Problème · {ti}</a>' for c, ti in apres[k])
    corps.append('</div>')
    if p.get('extras_h'):
        corps.append(f'<div class="prose">{p["extras_h"]}</div>')
        for sel, lab in (('class="comprehension"', 'Questions de compréhension'), ('class="entrainement"', 'Entraînement'), ('class="exercices-fin"', 'Exercices')):
            if sel in p['extras_h']:
                sur.append(f'<a href="#{ {"Questions de compréhension": "comprehension", "Entraînement": "entrainement", "Exercices": "exercices"}[lab] }">{lab}</a>')
    restants = apres.get(None, [])
    for code, titre in restants:
        corps.append(bloc_probleme(code, titre, r))
    if restants:
        sur.append(f'<a href="#probleme-{restants[0][0]}">Problème{"s" if len(restants) > 1 else ""}</a>')
    # notes : ne garder que celles dont l'appel figure dans la page (un exercice remplacé par un problème emporte ses notes), renumérotées
    texte = ''.join(corps)
    presents = [int(k) for k in re.findall(r'id="appel-(\d+)"', texte)]
    notes = p['notes']
    if len(presents) != len(notes) or presents != list(range(1, len(notes) + 1)):
        nouv = {old: i for i, old in enumerate(presents, 1)}
        def ren(m):
            k = int(m.group(1))
            return f'<sup class="appel"><a href="#note-{nouv[k]}" id="appel-{nouv[k]}">{nouv[k]}</a></sup>' if k in nouv else ''
        corps = [re.sub(r'<sup class="appel"><a href="#note-(\d+)" id="appel-\d+">\d+</a></sup>', ren, c) for c in corps]
        notes = [notes[k - 1] for k in presents if 0 < k <= len(notes)]
    corps.append(notes_html(notes))
    qh = '' if p.get('eco') else qcm_cours.html(p['id'])
    if qh:
        corps.append(f'<div class="prose">{qh}</div>')
        sur.append('<a href="#comprehension">Questions de compréhension</a>')
    restants = [x for x in p['exercices'] if not x.get('remplace')]
    if restants:
        sur.append('<a href="#' + (restants[0]['id'] or 'contenu') + '">Exercices</a>')
    b = bibliographie(p['cites'], bib)
    if b:
        sur.append('<a href="#bibliographie">Bibliographie</a>')
    vois = '<nav class="voisins" aria-label="Pages voisines">'
    if prec:
        vois += f'<a class="prec" href="{r}{prec["url"]}">← Précédent<b>{prec["id"]} {prec["titre_h"]}</b></a>'
    if suiv:
        vois += f'<a class="suiv" href="{r}{suiv["url"]}">Suivant →<b>{suiv["id"]} {suiv["titre_h"]}</b></a>'
    vois += '</nav>'
    main = (f'<main class="contenu" id="contenu" data-page="{url}">'
            f'<div class="fil"><a href="{r}{ch["url"]}#sec-{se["id"].replace(".", "-")}">{se["id"]} {se["titre_h"]}</a> › {su["id"]} {su["titre_h"]}</div>'
            f'<h1 class="titre"><span class="n">{p["id"]}</span> {p["titre_h"]}</h1>'
            + ''.join(corps) + b + vois +
            '<button type="button" class="b-plein marquer" data-marquer aria-pressed="false">Marquer comme lue</button></main>')
    droite = f'<aside class="sur-page" aria-label="Sur cette page"><div class="lab" style="color:#5E584F;margin-bottom:10px">Sur cette page</div>{"".join(sur)}</aside>' if sur else ''
    html_ = (gabarit.bandeau(r, ch['num'], ch['titre'], ch['url']) +
             f'<div class="cadre">{plan_chapitre(ch, url, r)}{main}{droite}</div>')
    html_ = maths(html_).replace('{{RACINE}}', r)
    html_, figs = placer_figures(html_)
    html_, graphes = graphes_cours.remplacer(html_)
    titre = re.sub(r'<[^>]+>', '', f'{p["id"]} {p["titre_h"]}') + " — Prép’ENA"
    sc = ('assets/vendor/katex/katex.min.js', 'assets/js/eco/compat.js', 'assets/js/eco/stats.js', 'assets/js/eco/flash.js', 'assets/js/eco/figures.js') if p.get('eco') else ()
    if qh:
        sc = sc + ('assets/js/eco/compat.js',)
    if figs:
        sc = sc + ('assets/js/figures-prepena.js',)
    if graphes:
        sc = sc + ('assets/js/graphes-cours.js',)
    return gabarit.document(titre, r, html_, 'cours', description=re.sub(r'<[^>]+>', '', p['titre_h']), scripts=sc)


def page_chapitre(ch, bib, maths, premiere):
    url = ch['url']
    r = racine_de(url)
    h = [f'<main class="contenu" id="contenu" data-page="{url}"><div class="fil"><a href="{r}index.html">Cours</a></div>',
         f'<h1 class="titre"><span class="n">Chapitre {ch["num"]}</span> {esc(ch["titre"])}</h1><div class="prose">{ch["intro_h"]}</div>', ch.get('chiffres_h', '')]
    for se in ch['sections']:
        h.append(f'<h2 id="sec-{se["id"].replace(".", "-")}"><span class="n">{se["id"]}</span> {se["titre_h"]}</h2><div class="prose">{se["intro_h"]}</div>')
        for su in se['sous']:
            h.append(f'<h3 id="sec-{su["id"].replace(".", "-")}"><span class="n">{su["id"]}</span> {su["titre_h"]}</h3><div class="prose">{su["intro_h"]}</div>')
            h.append('<ul class="liste-pages">' + ''.join(f'<li><a href="{r}{p["url"]}" data-url="{p["url"]}"><span class="n">{p["id"]}</span>{p["titre_h"]}</a></li>' for p in su['pages']) + '</ul>')
    h.append(notes_html(ch['notes']))
    h.append(bibliographie(ch['cites'], bib, 'Bibliographie de l’introduction'))
    if premiere:
        h.append(f'<nav class="voisins"><a class="suiv" href="{r}{premiere["url"]}">Commencer →<b>{premiere["id"]} {premiere["titre_h"]}</b></a></nav>')
    h.append('</main>')
    corps = gabarit.bandeau(r, ch['num'], ch['titre'], ch['url']) + f'<div class="cadre">{plan_chapitre(ch, url, r)}{"".join(h)}</div>'
    corps = maths(corps).replace('{{RACINE}}', r)
    corps, graphes = graphes_cours.remplacer(corps)
    return gabarit.document(f'Chapitre {ch["num"]} · {ch["titre"]} — Prép’ENA', r, corps, 'cours',
                            scripts=('assets/js/graphes-cours.js',) if graphes else ())


def page_simple(url, titre, contenu, actif, description='', scripts=(), katex=False):
    r = racine_de(url)
    corps = f'<div class="cadre"><main class="contenu" id="contenu" style="max-width:980px">{contenu}</main></div>'
    return gabarit.document(f"{titre} — Prép’ENA", r, corps.replace('{{RACINE}}', r), actif, description, katex=katex, scripts=scripts)


def texte_brut(h):
    return re.sub(r'\s+', ' ', BeautifulSoup(h, 'lxml').get_text(' ')).strip()


def extraire_termes(pages_html):
    """Première phrase de chaque terme \\myind, avec sa page."""
    termes = {}
    for url, titre, h in pages_html:
        soup = BeautifulSoup(h, 'lxml')
        for st in soup.select('strong.terme'):
            t = st.get_text(' ').strip()
            cle = t.lower()
            bloc = st.find_parent(['p', 'li']) or st.parent
            txt = re.sub(r'\s+', ' ', bloc.get_text(' ')).strip()
            phrases = re.split(r'(?<=[.!?])\s+(?=[A-ZÉÈÀÇ«])', txt)
            phr = next((x for x in phrases if t in x), txt)
            if len(phr) > 420:
                i = phr.find(t)
                deb = max(0, i - 180)
                phr = ('…' if deb else '') + phr[deb:deb + 400] + '…'
            e = termes.setdefault(cle, {'terme': t, 'def': phr, 'url': url, 'titre': titre, 'autres': [], 'cle': st.get('data-terme') or cle})
            if e['url'] != url and (url, titre) not in e['autres']:
                e['autres'].append((url, titre))
    return termes


def lettre(t):
    c = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode()[:1].upper()
    return c if c.isalpha() else '#'


def tout(base, chapitres, pages, ctx, bib, maths):
    # pages de cours
    rendus = []
    actives = [p for p in pages]
    for i, p in enumerate(actives):
        prec = actives[i - 1] if i > 0 else None
        suiv = actives[i + 1] if i + 1 < len(actives) else None
        doc = page_cours(p, prec, suiv, bib, maths)
        ecrire_fichier(base, p['url'], doc)
        rendus.append((p['url'], f'{p["id"]} {re.sub(r"<[^>]+>", "", p["titre_h"])}', doc))
    for ch in chapitres:
        if ch['prepa']:
            r = racine_de(ch['url'])
            c = (f'<h1 class="titre"><span class="n">Chapitre {ch["num"]}</span> {esc(ch["titre"])}</h1>'
                 f'<p class="prose">Ce chapitre est en cours de réécriture complète et sera mis en ligne prochainement.</p>')
            ecrire_fichier(base, ch['url'], page_simple(ch['url'], f'Chapitre {ch["num"]}', c, 'cours'))
            continue
        prem = next((p for p in pages if p['chap'] is ch), None)
        doc_ch = page_chapitre(ch, bib, maths, prem)
        ecrire_fichier(base, ch['url'], doc_ch)
        # les notions définies sur la page d'ouverture du chapitre entrent aussi au glossaire
        rendus.append((ch['url'], f'Ch.\u00a0{ch["num"]} {ch["titre"]}', doc_ch))
    import annexes
    annexes.ecrire(base, chapitres, pages, rendus, ctx, bib, maths, page_simple, ecrire_fichier, extraire_termes, lettre)

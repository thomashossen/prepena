"""Pages transverses : accueil, glossaire, auteurs, QRC, bibliographie, progression, plan, 404, données JS."""
import os, re, json, csv, html, unicodedata
from bs4 import BeautifulSoup
import cours
from latex2html import esc

ICI = os.path.dirname(os.path.abspath(__file__))
NB = ' '
# Auteurs homonymes ou noms ambigus : motifs à exclure du repérage, chapitres où chercher.
AMBIGUS = {
    'Frederick Winslow Taylor': {'exclure': r'règle de Taylor|John Taylor|Taylor \(1993\)'},
    'Robert C. Merton': {'chapitres': ['4']},
    'Robert J. Gordon': {'exclure': r'Gordon-Shapiro|Gordon et Shapiro|Myron Gordon'},
    'Fischer Black': {'exclure': r'Black-Litterman|Black et Litterman'},
    'Paul Romer': {'exclure': r'David Romer|Romer et Weil|Mankiw, Romer'},
    'Robert Lucas': {}, 'John Nash': {}, 'William Sharpe': {'exclure': r'ratio de Sharpe'},
    # homonymes des fiches ajoutées le 22 décembre 2026 ; « auteur » filtre les œuvres (Joan et non James Robinson)
    'Joan Robinson': {'exclure': r'(?:Johnson|Acemoglu),? et Robinson|James Robinson|Robinson \((?!1933)', 'auteur': r'Robinson, Joan'},
    'Anne Krueger': {'exclure': r'(?:Card|Alan|Katz|Grossman|Cahuc|Dale)[^.]{0,12} Krueger|Krueger \((?!1974)', 'auteur': r'Krueger, Anne'},
    'Friedrich List': {'exclure': r'List of|Price List|A-List'},
    'Frank Knight': {'exclure': r'Knight Frank', 'auteur': r'Knight, Frank'},
    'Nicholas Stern': {'exclure': r'Stern \(1962\)|NYU Stern|Stern School', 'auteur': r'Stern, Nicholas|Stern, N'},
    'Oliver Hart': {'exclure': r'Hart-Scott|Hart et Cooley'}, 'David Card': {'exclure': r'Card (?!et|\(|,|a )'},
    'Robert Boyer': {'auteur': r'Boyer, Robert'},
}




def naissance(dates):
    """Année de naissance tirée de « 1723-1790 », « né en 1943 » ou « v. 430-v. 355 av. J.-C. » (négative)."""
    m = re.search(r'\d{3,4}', dates)
    if not m:
        raise ValueError(f'auteur sans année de naissance : {dates}')
    n = int(m[0])
    return -n if 'av.' in dates or 'avant' in dates else n


def _de(nom):
    """« de » ou « d’ » devant un prénom."""
    return 'd’' if re.match(r'[AEIOUÀÂÉÈÊÎÔ]|Yv|Henr|Herb', nom) else 'de '


def _titre_js(h):
    """Titre en texte brut pour les données JavaScript (sommaire, recherche) : balises retirées ; une formule non
    rendue (marqueur \\x00Mn\\x00) ne doit jamais apparaître, on la signale et on la retire."""
    t = re.sub(r'<[^>]+>', '', h)
    if '\x00' in t:
        print('avertissement : formule dans un titre de partie ou de page, retirée des données JavaScript :', repr(t))
        t = re.sub(r'\x00M\d+\x00', '', t).replace('\x00', '')
    return t

def nom_famille(nom):
    parts = nom.replace('N. Gregory', 'Gregory').split()
    if nom in ('Xénophon', 'Platon', 'Aristote'):
        return nom
    if nom == 'Thomas d’Aquin':
        return 'Thomas d’Aquin'
    if nom.startswith('Jean de Sismondi'):
        return 'Sismondi'
    for i, w in enumerate(parts):
        if w in ('von', 'de', 'van') and i < len(parts) - 1:
            return ' '.join(parts[i + 1:]) if w == 'de' else ' '.join(parts[i:])
    return parts[-1]


def monogramme(nom):
    w = [x for x in re.split(r"[\s'-]+", nom) if x and x[0].isupper()]
    return (w[0][0] + w[-1][0]) if len(w) > 1 else w[0][:2]


def ecrire_qrc(base, ecrire_fichier, page_simple, qrcs, chapitres):
    """Page des questions à réponse courte."""
    # barre fixe : chapitres et thématique, comme sur la page Annales (demande de l'auteur du 22 décembre 2026, 15 h 36)
    import qrc_themes
    nb_theme = {}
    for q in qrcs:
        q['themes'] = qrc_themes.themes(html.unescape(q['titre']), q['page'])
        for t in q['themes']:
            nb_theme[t] = nb_theme.get(t, 0) + 1
    if qrc_themes.inutiles():
        print('QRC : règles de thème sans question :', qrc_themes.inutiles())
    corps = [f'<h1 class="titre">Questions à réponse courte</h1>',
             # phrase de présentation retirée (demande de l'auteur, 17 décembre 2026, 23 h 28)
             '<div class="ann-barre" data-nom="question"><div class="ann-filtre" hidden><label for="ann-theme">Thématique</label>'
             '<select id="ann-theme"><option value="">Toutes</option>' + ''.join(
                 f'<option value="{k}">{esc(t)} ({nb_theme[k]})</option>' for k, t in qrc_themes.THEMES if nb_theme.get(k)) + '</select>'
             '<span class="ann-compte" role="status"></span></div>'
             '<nav class="ann-chips" aria-label="Chapitres">' + ''.join(
                 f'<a href="#ch-{ch["num"]}">Chapitre {ch["num"]}</a>' for ch in chapitres if any(q['chap'] == ch['num'] for q in qrcs)) + '</nav></div>',
             '<p><button type="button" class="b-plein" data-qrc-hasard>Tirer une question au hasard</button></p>']
    for ch in chapitres:
        qs = [q for q in qrcs if q['chap'] == ch['num']]
        if not qs:
            continue
        corps.append(f'<section class="ann-concours qrc-chapitre" id="ch-{ch["num"]}"><h2>Chapitre {ch["num"]} · {esc(ch["titre"])}</h2><ul class="liste-pages">')
        for q in qs:
            corps.append(f'<li class="qrc-s" data-t="{" ".join(q["themes"])}" data-q="{q["id"]}"><a href="{{{{RACINE}}}}{q["url"]}#{q["id"]}"><span class="n">{q["page"]}</span>{esc(q["titre"])}</a>'
                         + (' <span class="etiquette">corrigé en préparation</span>' if q['vide'] else '') + '</li>')
        corps.append('</ul></section>')
    ecrire_fichier(base, 'qrc.html', page_simple('qrc.html', 'Questions à réponse courte', ''.join(corps), 'qrc', scripts=('assets/js/annales-liste.js',)))


def ecrire(base, chapitres, pages, rendus, ctx, bib, maths, page_simple, ecrire_fichier, extraire_termes, lettre):
    textes = {}
    for url, titre, doc in rendus:
        soup = BeautifulSoup(doc, 'lxml')
        main = soup.find('main')
        for s in main.select('.biblio, .voisins, .notes'):
            s.decompose()
        textes[url] = (titre, re.sub(r'\s+', ' ', main.get_text(' ')))

    # ---------- glossaire (définitions rédigées, glossaire/defs_*.py) ----------
    import glossaire
    from latex2html import typo_fr
    termes = extraire_termes([(u, t, d) for u, t, d in rendus])

    def propre(t):
        return esc(typo_fr(t.replace("'", '’')))
    fiches, sans_def = {}, []
    for e in termes.values():
        r = glossaire.chercher(e['cle']) or glossaire.chercher(e['terme'])
        if r is None:
            sans_def.append(e['cle'])
            continue
        k, aff, d = r
        f = fiches.setdefault(k, {'aff': aff, 'def': d, 'pages': [], 'cles': set()})
        f['cles'].add(e['cle'])
        for u, t in [(e['url'], e['titre'])] + e['autres']:
            if u not in [x for x, _ in f['pages']]:
                f['pages'].append((u, t))
    # notions fondamentales sans occurrence marquée (defs_21) : leurs pages sont celles du cours qui les nomment le plus
    from glossaire import defs_21
    plat = [(u, t, x.lower().replace('’', "'")) for u, (t, x) in textes.items() if u.startswith('chapitre-')]
    for cle, (aff, d) in defs_21.D.items():
        if aff == '→' or cle in fiches:
            continue
        nom = cle.lower().replace('’', "'")
        motif = re.compile(r'(?<!\w)' + r'\s+'.join(re.escape(w).replace("'", "['’]") + ('s?' if w[-1] not in "sx'" else '') for w in nom.split()) + r'(?!\w)')
        autre = {'produit intérieur brut': 'pib|produit intérieur brut', 'quota d’importation': "quotas? d['’]importation|contingents?|quotas?",
                 'différence de différences': 'différences? de différences?|doubles? différences?|différences?-en-différences?',
                 'taux marginal effectif d’imposition': 'taux marginal effectif|taux marginaux effectifs', 'insiders et outsiders': 'insiders',
                 'cycle de vie de l’épargne': 'cycle de vie'}.get(cle)
        if autre:
            motif = re.compile(r'(?<!\w)(?:' + autre + r')(?!\w)')
        n = sorted(((len(motif.findall(x)), u, t) for u, t, x in plat), key=lambda z: -z[0])
        n = [z for z in n if z[0]]
        if not n:
            print('GLOSSAIRE : notion introuvable dans le cours :', cle)
            continue
        fiches[cle] = {'aff': aff, 'def': d, 'pages': [(u, t) for _, u, t in n[:6]], 'cles': {cle}}
    # renvois : formes secondaires présentes dans le cours (sigles, synonymes)
    renvois = []
    for e in termes.values():
        kk = glossaire.INDEX.get(glossaire.norm(e['cle']))
        if kk and glossaire.DEFS[kk][0] == '→':
            r = glossaire.chercher(e['cle'])
            if r and r[0] in fiches:
                renvois.append((e['terme'], r[0]))
    def translit(t):
        for x, y in (('β', 'beta'), ('σ', 'sigma'), ('€', 'euro'), ('α', 'alpha')):
            t = t.replace(x, y)
        return re.sub(r'^[\s«»"“”\u00a0]+', '', t)

    def cle_tri(t):
        return unicodedata.normalize('NFKD', translit(t).lower()).encode('ascii', 'ignore').decode()
    def ident(k):
        return 'g-' + cours.slug(fiches[k]['aff'], 60)
    entrees = [(f['aff'], 'fiche', k) for k, f in fiches.items()]
    vus = set()
    for t, k in renvois:
        if cle_tri(t) not in vus and cle_tri(t) != cle_tri(fiches[k]['aff']) and glossaire.renvoi_utile(t, fiches[k]['aff']):
            vus.add(cle_tri(t))
            entrees.append((t[:1].upper() + t[1:] if t[:1].islower() and len(t) > 4 and not t.isupper() else t, 'renvoi', k))
    entrees.sort(key=lambda x: cle_tri(x[0]))
    groupes = {}
    for x in entrees:
        groupes.setdefault(lettre(translit(x[0])), []).append(x)
    ordre = sorted(groupes, key=lambda l: (l == '#', l))
    lettres = ''.join(f'<a href="#l-{"autres" if l == "#" else l}">{l}</a>' for l in ordre)
    corps = ['<h1 class="titre">Glossaire</h1>',
             '<label class="saut" for="filtre-glos">Filtrer</label><input id="filtre-glos" class="filtre" type="search" placeholder="Filtrer les notions" data-filtre=".glos-entree">',
             f'<nav class="lettres" aria-label="Lettres">{lettres}</nav>']
    for l in ordre:
        corps.append(f'<div class="groupe-lettre"><h2 id="l-{"autres" if l == "#" else l}">{l}</h2><dl>')
        for aff, genre, k in groupes[l]:
            f = fiches[k]
            if genre == 'renvoi':
                corps.append(f'<div class="glos-entree glos-renvoi"><dt>{propre(aff)}</dt><dd>Voir <a href="#{ident(k)}">{propre(f["aff"])}</a>.</dd></div>')
                continue
            pp = ' · '.join(f'<a href="{{{{RACINE}}}}{u}">{esc(t.split(" ")[0])}</a>' for u, t in f['pages'][:8])
            corps.append(f'<div class="glos-entree" id="{ident(k)}"><dt>{propre(aff)}</dt><dd>{propre(f["def"])}'
                         f'<span class="glos-pages">{pp}</span></dd></div>')
        corps.append('</dl></div>')
    ecrire_fichier(base, 'glossaire.html', page_simple('glossaire.html', 'Glossaire', ''.join(corps), 'glossaire'))
    from glossaire import marquage
    gl = {}
    for k, f in fiches.items():
        for c in sorted(f['cles'] | {a for a, v in glossaire.AUSSI.items() if v == k}):
            gl[c] = {'t': typo_fr(f['aff'].replace("'", '’')), 'd': typo_fr(f['def'].replace("'", '’')), 'u': f['pages'][0][0], 'a': ident(k)}
            x = marquage.drapeau({c, k, f['aff']})
            if x:
                gl[c]['x'] = x
            h = marquage.hors({c, k, f['aff']})
            if h:
                gl[c]['h'] = h
            e = marquage.anglais({c, k, f['aff']})
            if e:
                gl[c]['e'] = e
    with open(os.path.join(base, 'assets/js/glossaire-donnees.js'), 'w', encoding='utf-8') as fjs:
        fjs.write('window.PREPENA_GLOSSAIRE=' + json.dumps(gl, ensure_ascii=False) + ';\n')
    if sans_def:
        print('GLOSSAIRE : termes sans définition :', sans_def)
    print(len(fiches), 'notions au glossaire,', len(entrees) - len(fiches), 'renvois')

    # ---------- QRC ----------
    qrcs = []
    for p in pages:
        for q in p['qrcs']:
            qrcs.append({'id': q['id'], 'titre': re.sub(r'<[^>]+>', '', q['titre']), 'url': p['url'], 'page': p['id'], 'chap': p['chap']['num'], 'vide': q['vide']})
    ecrire_qrc(base, ecrire_fichier, page_simple, qrcs, chapitres)

    # ---------- auteurs ----------
    auteurs = list(csv.DictReader(open(os.path.join(base, 'assets/portraits/portraits.csv'), encoding='utf-8')))
    for a in auteurs:
        a['nom'] = a['nom'].replace("'", '’')
    # classement chronologique, par année de naissance, quel que soit l'ordre des lignes du fichier (23 décembre 2026)
    auteurs.sort(key=lambda a: naissance(a['dates']))
    cites_par_page = {p['url']: p['cites'] for p in pages}
    cartes = []
    for a in auteurs:
        nom = a['nom']
        fam = nom_famille(nom)
        regle = AMBIGUS.get(nom, {})
        motif = re.compile(r'(?<![\w-])' + re.escape(fam) + r'(?![\w-])')
        cite = []
        for url, (titre, txt) in textes.items():
            if regle.get('chapitres') and url.split('/')[0].split('-')[1] not in regle['chapitres']:
                continue
            t = re.sub(regle['exclure'], '', txt) if regle.get('exclure') else txt
            if motif.search(t):
                cite.append((url, titre))
        oeuvres = []
        initiale = nom.split()[0][0] if fam != nom else ''
        for k in sorted({k for c in cites_par_page.values() for k in c}):
            e = bib.ent.get(k)
            if not e:
                continue
            auth = e.get('author', '')
            if regle.get('auteur') and not re.search(regle['auteur'], auth):
                continue
            if re.search(r'(^|and\s+)\{?' + re.escape(fam.split()[-1]) + r'\}?,\s*' + (re.escape(initiale) if initiale else ''), auth) or \
               re.search(r'(^|and\s+)' + (re.escape(initiale) + r'[\w.]*\s+(?:[\w.]+\s+)*' if initiale else '') + re.escape(fam.split()[-1]) + r'(\s|$|\})', auth):
                oeuvres.append(k)
        slug = a['fichier'].rsplit('.', 1)[0]
        a.update({'slug': slug, 'cite': cite, 'oeuvres': oeuvres, 'fam': fam})
        img = os.path.join(base, 'assets/portraits', a['fichier'])
        portrait = (f'<img src="{{{{RACINE}}}}assets/portraits/{esc(a["fichier"])}" alt="Portrait {_de(nom)}{esc(nom)}">' if os.path.exists(img) else esc(monogramme(nom)))
        credit = ''
        if os.path.exists(img) and a.get('auteur_de_l_image'):
            src = a.get('adresse_de_la_source', '')
            credit = f'<div class="credit">{esc(a["auteur_de_l_image"])}{", " + esc(a["licence"]) if a.get("licence") else ""}, image recadrée{" · <a href=" + chr(34) + esc(src) + chr(34) + ">source</a>" if src else ""}</div>'
        c = [f'<div class="fil"><a href="{{{{RACINE}}}}auteurs.html">Auteurs</a></div><div class="fiche"><div><div class="portrait">{portrait}</div>{credit}</div>'
             f'<div style="flex:1 1 360px"><h1 class="titre" style="margin-bottom:4px">{esc(nom)}</h1><p style="font-family:var(--sans);color:var(--gris);margin:0 0 16px">{esc(a["dates"])}</p>']
        bio_p = os.path.join(ICI, 'auteurs', slug + '.html')
        if os.path.exists(bio_p):
            c.append(open(bio_p, encoding='utf-8').read())
        else:
            c.append('<p class="prose" style="color:var(--gris)">Biographie en préparation.</p>')
        c.append('</div></div>')
        if oeuvres:
            c.append('<section class="biblio"><h2 class="biblio-titre">Œuvres citées dans le cours</h2>' + ''.join(f'<p>{bib.notice(k)}</p>' for k in sorted(oeuvres, key=lambda k: bib.annee(k))) + '</section>')
        if cite:
            c.append('<h2 style="font-family:var(--sans);font-size:20px;margin-top:30px">Dans le cours</h2><ul class="liste-pages">' + ''.join(
                f'<li><a href="{{{{RACINE}}}}{u}"><span class="n">{t.split(" ")[0]}</span>{esc(t.split(" ", 1)[1])}</a></li>' for u, t in cite) + '</ul>')
        ecrire_fichier(base, f'auteurs/{slug}.html', page_simple(f'auteurs/{slug}.html', nom, ''.join(c), 'auteurs', description=f'{nom} ({a["dates"]})'))
        cartes.append(f'<a class="carte" href="{{{{RACINE}}}}auteurs/{slug}.html" data-nom="{esc(nom.lower())}"><div class="portrait" style="width:56px;height:56px;font-size:18px;flex:none">{portrait.replace("{{RACINE}}", "") if not os.path.exists(img) else portrait}</div>'
                      f'<div class="t">{esc(nom)}</div><div class="d">{esc(a["dates"])}{" · " + str(len(cite)) + " page" + ("s" if len(cite) > 1 else "") if cite else ""}</div></a>')
    corps = (f'<h1 class="titre">Auteurs</h1>'
             f'<label class="saut" for="filtre-aut">Filtrer</label><input id="filtre-aut" class="filtre" type="search" placeholder="Filtrer par nom" data-filtre=".carte">'
             f'<div class="carte-grille">{"".join(cartes)}</div>')
    ecrire_fichier(base, 'auteurs.html', page_simple('auteurs.html', 'Auteurs', corps, 'auteurs'))

    # ---------- bibliographie générale (écrite après les annales, dont elle reprend les références) ----------
    par_cle = {}
    for p in pages:
        for k in p['cites']:
            par_cle.setdefault(k, [])
            if p['url'] not in [u for u, _ in par_cle[k]]:
                par_cle[k].append((p['url'], p['id']))
    for ch in chapitres:
        for k in ch.get('cites', []):
            par_cle.setdefault(k, [])
            # citée dans l'introduction du chapitre : la page d'accueil du chapitre figure parmi les pages qui citent
            if ch['url'] not in [u for u, _ in par_cle[k]]:
                par_cle[k].append((ch['url'], f"Introduction du chapitre {ch['num']}"))
    import biblio_generale
    entrees_bib = [{'k': k, 'tri': bib.cle_tri(k), 'h': bib.notice(k), 'liens': par_cle[k]}
                   for k in sorted(par_cle, key=bib.cle_tri) if k in bib.ent]
    biblio_generale.sauver_cours(entrees_bib)

    # ---------- accueil ----------
    cartes = []
    for ch in chapitres:
        n = sum(1 for p in pages if p['chap'] is ch)
        cartes.append(f'<a class="carte{" prepa" if ch["prepa"] else ""}" href="{ch["url"]}" data-chapitre="{ch["num"]}"><div class="num">{int(ch["num"]):02d}</div><div class="t">{esc(ch["titre"])}</div>'
                      f'<div class="d">{"En préparation" if ch["prepa"] else "Lu à <span data-pct-chap=" + chr(34) + ch["num"] + chr(34) + ">0</span>" + NB + "%"}</div></a>')
    outils = [('progression.html', 'Ma progression', 'Votre concours, votre planning et vos questions à revoir'),
              ('glossaire.html', 'Glossaire', 'Les notions du cours et leur définition'), ('auteurs.html', 'Auteurs', 'Les grands noms et les pages qui les citent'),
              ('qrc.html', 'QRC', 'Les questions à réponse courte et le mode entraînement'), ('annales.html', 'Annales', 'Sujets de concours et concours blancs corrigés'),
              ('problemes.html', 'Problèmes', 'Exercices chiffrés aux valeurs renouvelables'), ('chiffres-clefs.html', 'Chiffres clefs', 'Les données à connaître, datées et sourcées'),
              ('chronologie.html', 'Chronologie', 'Auteurs, courants et grands faits économiques')]
    corps = (f'<div class="cadre"><main class="contenu" id="contenu" style="max-width:1120px">'
             f'<h1 class="titre" style="font-size:44px;margin-bottom:8px">Prép’ENA</h1>'
             f'<p style="font-family:var(--sans);font-size:19px;color:var(--gris);margin:0 0 18px">Économie pour les concours de la haute fonction publique</p>'
             f'<div id="reprendre"></div>'
             f'<h2 style="font-family:var(--sans)">Le cours</h2><div class="carte-grille">{"".join(cartes)}</div>'
             f'<h2 style="font-family:var(--sans)">S’entraîner et réviser</h2><div class="carte-grille">'
             + ''.join(f'<a class="carte" href="{u}"><div class="t">{t}</div><div class="d">{d}</div></a>' for u, t, d in outils) +
             '</div></main></div>')
    from gabarit import document
    ecrire_fichier(base, 'index.html', document("Prép’ENA — économie pour les concours de la haute fonction publique", '', corps, 'cours',
                                                "Cours d'économie, QRC, problèmes et annales pour les concours administratifs (INSP, DGFiP, DGCCRF, Police…).", katex=False))

    # ---------- pages en préparation ----------
    prep = {
    }
    for url, (t, act, txt) in prep.items():
        ecrire_fichier(base, url, page_simple(url, t, f'<h1 class="titre">{t}</h1><p class="prose">{txt}</p>', act))
    # ---------- chiffres clefs (étape 6) ----------
    import chiffres_clefs
    from ecrire import bibliographie as _biblio
    cc = chiffres_clefs.page(ctx.chiffres, pages, chapitres, ctx.chiffres_cites, bib, _biblio, esc)
    ecrire_fichier(base, 'chiffres-clefs.html', page_simple('chiffres-clefs.html', 'Chiffres clefs', maths(cc), 'chiffres',
                   'Les chiffres à connaître pour les copies de concours, classés par thème, datés et sourcés.',
                   scripts=('assets/js/concours-donnees.js', 'assets/js/chiffres-clefs.js'), katex=True))
    # ---------- chronologie (étape 6) ----------
    import chronologie
    fr = chronologie.page(ctx.chronologie, pages, chapitres, ctx.chronologie_cites, bib, _biblio, esc)
    ecrire_fichier(base, 'chronologie.html', page_simple('chronologie.html', 'Chronologie', maths(fr), 'chronologie',
                   'Frise chronologique de la pensée économique, des crises, de la monnaie, du commerce, de la politique économique française et des techniques.',
                   scripts=('assets/js/chronologie.js',), katex=True))

    # ---------- annales ----------
    import annales, pickle
    aut_ann = [(a['nom'], a['fam'], a['slug']) for a in auteurs]
    pickle.dump(({k: {'aff': f['aff'], 'cles': f['cles']} for k, f in fiches.items()}, aut_ann),
                open(os.path.join(base, 'outils', 'construction', 'travail', 'annales_ctx.pkl'), 'wb'))
    rech_annales = annales.ecrire(base, ecrire_fichier, page_simple, fiches, ident, aut_ann)
    biblio_generale.ecrire(base, ecrire_fichier, page_simple, entrees_bib, annales.BIB_ANNALES)

    # ---------- problèmes ----------
    gen = getattr(ctx, 'generateurs', {})
    ou = {}
    for p in pages:
        for code, t in p.get('problemes', []):
            ou.setdefault(code, []).append(p)
    # barre fixe : thématique et chapitres, comme dans l'onglet QRC (demande de l'auteur du 23 décembre 2026, 12 h 34)
    import problemes_themes
    par_chap = [(ch, sorted((code for code in gen if any(pp['chap'] is ch for pp in ou.get(code, []))), key=lambda k: ou[k][0]['id'])) for ch in chapitres]
    par_chap = [(ch, codes) for ch, codes in par_chap if codes]
    places = [code for _, codes in par_chap for code in codes]
    print('PROBLÈMES : sans thème, inconnus :', problemes_themes.verifier(places))
    nb = {}
    for code in places:
        for t in problemes_themes.themes(code):
            nb[t] = nb.get(t, 0) + 1
    c = ['<h1 class="titre">Problèmes</h1>',
         '<div class="ann-barre" data-nom="problème"><div class="ann-filtre" hidden><label for="ann-theme">Thématique</label>'
         '<select id="ann-theme"><option value="">Toutes</option>' + ''.join(
             f'<option value="{k}">{esc(t)} ({nb[k]})</option>' for k, t in problemes_themes.THEMES if nb.get(k)) + '</select>'
         '<span class="ann-compte" role="status"></span></div>'
         '<nav class="ann-chips" aria-label="Chapitres">' + ''.join(f'<a href="#ch-{ch["num"]}">Chapitre {ch["num"]}</a>' for ch, _ in par_chap) + '</nav></div>']
    for ch, codes in par_chap:
        c.append(f'<section class="ann-concours qrc-chapitre" id="ch-{ch["num"]}"><h2>Chapitre {ch["num"]} · {esc(ch["titre"])}</h2><ul class="liste-pages">')
        for code in codes:
            pp = ou[code][0]
            c.append(f'<li class="qrc-s" data-t="{" ".join(problemes_themes.themes(code))}"><a href="{{{{RACINE}}}}{pp["url"]}#probleme-{code}"><span class="n">{pp["id"]}</span>{esc(gen[code][0])}</a> '
                     f'<a class="etiquette" href="{{{{RACINE}}}}generateurs/{code}.html">plein écran</a></li>')
        c.append('</ul></section>')
    ecrire_fichier(base, 'problemes.html', page_simple('problemes.html', 'Problèmes', ''.join(c), 'problemes', scripts=('assets/js/annales-liste.js',)))

    # ---------- progression ----------
    corps = ('<h1 class="titre">Ma progression</h1>'
             '<p class="prose">Choisissez le concours que vous préparez : vous obtenez le planning des pages à travailler, le programme officiel rubrique par rubrique, vos questions de compréhension à revoir et les sujets d’annales correspondants.</p>'
             '<div id="progression"><noscript><p class="prose">Cette page a besoin de JavaScript.</p></noscript></div>')
    ecrire_fichier(base, 'progression.html', page_simple('progression.html', 'Ma progression', corps, '', description='Planning de révision par concours, programme officiel et questions à revoir', katex=True,
                                                      scripts=('assets/js/concours-donnees.js', 'assets/js/qcm-donnees.js', 'assets/js/page-progression.js')))

    # ---------- plan du site ----------
    # arborescence complète, du chapitre (1) aux parties des pages (1.1.1.1.1), avec un sélecteur de profondeur
    # (1.1.1, 1.1.1.1 par défaut, 1.1.1.1.1) ; les niveaux 1.1 et 1.1.1 mènent à leur première page
    # (demande de l'auteur, 16 décembre 2026, 22 h 21 et 22 h 22)
    def _sans_balises(h):
        return re.sub(r'<[^>]+>', '', h).strip()

    def _parties(p):
        out, i = [], 0
        for t, _h in p.get('parties_h', []):
            if _sans_balises(t).lower() == 'points à retenir':
                continue
            i += 1
            out.append((f'{p["id"]}.{i}', t, f'{p["url"]}#p{i}'))
        return out
    n_sec = n_sous = n_pages = n_parties = 0
    arbre = []
    for ch in chapitres:
        if ch['prepa'] or not ch['sections']:
            arbre.append(f'<section class="pc"><h2 class="pc-t"><a href="{ch["url"]}"><span class="n">{ch["num"]}</span><span>{esc(ch["titre"])}</span></a></h2>'
                         f'<p class="pc-prepa">En préparation</p></section>')
            continue
        arbre.append(f'<section class="pc"><h2 class="pc-t"><a href="{ch["url"]}"><span class="n">{ch["num"]}</span><span>{esc(ch["titre"])}</span></a></h2><ul class="niv2">')
        for se in ch['sections']:
            n_sec += 1
            pages_se = [p for su in se['sous'] for p in su['pages']]
            lien = f' href="{pages_se[0]["url"]}"' if pages_se else ''
            arbre.append(f'<li><a class="t2"{lien}><span class="n">{se["id"]}</span><span>{se["titre_h"]}</span></a><ul class="niv3">')
            for su in se['sous']:
                n_sous += 1
                lien = f' href="{su["pages"][0]["url"]}"' if su['pages'] else ''
                arbre.append(f'<li><a class="t3"{lien}><span class="n">{su["id"]}</span><span>{su["titre_h"]}</span></a>')
                if su['pages']:
                    arbre.append('<ul class="niv4">')
                    for p in su['pages']:
                        n_pages += 1
                        pa = _parties(p)
                        n_parties += len(pa)
                        arbre.append(f'<li><a class="t4" href="{p["url"]}"><span class="n">{p["id"]}</span><span>{p["titre_h"]}</span></a>')
                        if pa:
                            arbre.append('<ul class="niv5">' + ''.join(f'<li><a class="t5" href="{u}"><span class="n">{n}</span><span>{t}</span></a></li>' for n, t, u in pa) + '</ul>')
                        arbre.append('</li>')
                    arbre.append('</ul>')
                arbre.append('</li>')
            arbre.append('</ul></li>')
        arbre.append('</ul></section>')
    n_ch = sum(1 for ch in chapitres if ch['sections'])
    fr_n = lambda n: f'{n:,}'.replace(',', ' ') if n >= 10000 else str(n)
    c = ['<h1 class="titre">Plan du site</h1>',
         f'<p class="plan-chiffres"><span><b>{n_ch}</b> chapitres</span><span><b>{n_sec}</b> sections</span><span><b>{n_sous}</b> sous-sections</span>'
         f'<span><b>{n_pages}</b> pages</span><span><b>{fr_n(n_parties)}</b> parties</span></p>',
         '<div class="plan-site">',
         '<input type="radio" name="plan-prof" id="prof3" value="3"><input type="radio" name="plan-prof" id="prof4" value="4" checked><input type="radio" name="plan-prof" id="prof5" value="5">',
         '<div class="plan-prof" role="group" aria-label="Profondeur du sommaire"><span class="lab">Profondeur</span>'
         '<label for="prof3"><span class="niv">1.1.1</span><span class="quoi">sous-sections</span></label>'
         '<label for="prof4"><span class="niv">1.1.1.1</span><span class="quoi">pages</span></label>'
         '<label for="prof5"><span class="niv">1.1.1.1.1</span><span class="quoi">parties</span></label></div>',
         '<div class="arbre">', ''.join(arbre), '</div></div>']
    c.append('<h2 class="plan-rub-t">Rubriques</h2><ul class="plan-rub">' + ''.join(
        f'<li><a href="{u}">{t}</a></li>' for u, t in [('glossaire.html', 'Glossaire'), ('auteurs.html', 'Auteurs'), ('qrc.html', 'QRC'), ('annales.html', 'Annales'),
                                                      ('problemes.html', 'Problèmes'), ('chiffres-clefs.html', 'Chiffres clefs'), ('chronologie.html', 'Chronologie'),
                                                      ('bibliographie.html', 'Bibliographie générale'), ('progression.html', 'Ma progression')]) + '</ul>')
    ecrire_fichier(base, 'plan-du-site.html', page_simple('plan-du-site.html', 'Plan du site', ''.join(c), '', description='Sommaire complet du site, des chapitres aux parties de chaque page',
                                                          scripts=('assets/js/plan-site.js',)))

    # ---------- 404 ----------
    c404 = ('<h1 class="titre">Page introuvable</h1><p class="prose">Cette adresse ne correspond à aucune page du site. '
            '<a href="/prepena/index.html">Revenir à l’accueil</a> ou <a href="/prepena/plan-du-site.html">consulter le plan du site</a>.</p>')
    ecrire_fichier(base, '404.html', page_simple('404.html', 'Page introuvable', c404, '').replace('href="assets/', 'href="/prepena/assets/').replace('src="assets/', 'src="/prepena/assets/'))

    # ---------- données pour le JavaScript ----------
    donnees = {
        'pages': [{'u': p['url'], 'i': p['id'], 't': _titre_js(p['titre_h']), 'c': p['chap']['num'],
                   'p': [_titre_js(t) for t, _ in p['parties_h']]} for p in pages],
        'chapitres': [{'n': ch['num'], 't': ch['titre'], 'u': ch['url'], 'prepa': ch['prepa']} for ch in chapitres],
        'qrc': [q for q in qrcs if not q['vide']],
        'auteurs': [{'n': a['nom'], 'u': f'auteurs/{a["slug"]}.html', 'd': a['dates']} for a in auteurs],
        'annales': rech_annales,
    }
    with open(os.path.join(base, 'assets/js/site-donnees.js'), 'w', encoding='utf-8') as f:
        f.write('window.PREPENA=' + json.dumps(donnees, ensure_ascii=False) + ';\n')

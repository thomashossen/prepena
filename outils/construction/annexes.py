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
}


def nom_famille(nom):
    parts = nom.replace('N. Gregory', 'Gregory').split()
    if nom in ('Xénophon', 'Platon', 'Aristote'):
        return nom
    if nom == "Thomas d'Aquin":
        return "Thomas d'Aquin"
    if nom.startswith('Jean de Sismondi'):
        return 'Sismondi'
    for i, w in enumerate(parts):
        if w in ('von', 'de', 'van') and i < len(parts) - 1:
            return ' '.join(parts[i + 1:]) if w == 'de' else ' '.join(parts[i:])
    return parts[-1]


def monogramme(nom):
    w = [x for x in re.split(r"[\s'-]+", nom) if x and x[0].isupper()]
    return (w[0][0] + w[-1][0]) if len(w) > 1 else w[0][:2]


def ecrire(base, chapitres, pages, rendus, ctx, bib, maths, page_simple, ecrire_fichier, extraire_termes, lettre):
    textes = {}
    for url, titre, doc in rendus:
        soup = BeautifulSoup(doc, 'lxml')
        main = soup.find('main')
        for s in main.select('.biblio, .voisins, .notes'):
            s.decompose()
        textes[url] = (titre, re.sub(r'\s+', ' ', main.get_text(' ')))

    # ---------- glossaire ----------
    termes = extraire_termes([(u, t, d) for u, t, d in rendus])
    ent = sorted(termes.values(), key=lambda e: unicodedata.normalize('NFKD', e['terme'].lower()).encode('ascii', 'ignore').decode())
    groupes = {}
    for e in ent:
        groupes.setdefault(lettre(e['terme']), []).append(e)
    lettres = ''.join(f'<a href="#l-{l}">{l}</a>' for l in sorted(groupes))
    corps = [f'<h1 class="titre">Glossaire</h1><p class="prose">Les {len(ent)} notions définies dans le cours, avec la phrase qui les introduit et la page où elles sont expliquées.</p>',
             '<label class="saut" for="filtre-glos">Filtrer</label><input id="filtre-glos" class="filtre" type="search" placeholder="Filtrer les notions" data-filtre=".glos-entree">',
             f'<nav class="lettres" aria-label="Lettres">{lettres}</nav>']
    for l in sorted(groupes):
        corps.append(f'<h2 id="l-{l}">{l}</h2><dl>')
        for e in groupes[l]:
            aut = ''.join(f' · <a href="{{{{RACINE}}}}{u}">{esc(t.split(" ")[0])}</a>' for u, t in e['autres'][:6])
            corps.append(f'<div class="glos-entree" id="g-{cours.slug(e["terme"], 50)}"><dt>{esc(e["terme"])}</dt><dd>{esc(e["def"])} '
                         f'<a href="{{{{RACINE}}}}{e["url"]}">{esc(e["titre"].split(" ")[0])}</a>{aut}</dd></div>')
        corps.append('</dl>')
    ecrire_fichier(base, 'glossaire.html', page_simple('glossaire.html', 'Glossaire', ''.join(corps), 'glossaire'))
    gl = {e['terme'].lower(): {'t': e['terme'], 'd': e['def'][:300], 'u': e['url']} for e in ent}
    with open(os.path.join(base, 'assets/js/glossaire-donnees.js'), 'w', encoding='utf-8') as f:
        f.write('window.PREPENA_GLOSSAIRE=' + json.dumps(gl, ensure_ascii=False) + ';\n')

    # ---------- QRC ----------
    qrcs = []
    for p in pages:
        for q in p['qrcs']:
            qrcs.append({'id': q['id'], 'titre': re.sub(r'<[^>]+>', '', q['titre']), 'url': p['url'], 'page': p['id'], 'chap': p['chap']['num'], 'vide': q['vide']})
    corps = [f'<h1 class="titre">Questions à réponse courte</h1>',
             f'<p class="prose">{len(qrcs)} questions corrigées, classées par chapitre. Le mode entraînement tire une question au hasard, lance un minuteur et vous laisse rédiger une problématique et un plan avant de découvrir le corrigé et la grille d’autoévaluation.</p>',
             '<p><button type="button" class="b-plein" data-qrc-hasard>Tirer une question au hasard</button></p>']
    for ch in chapitres:
        qs = [q for q in qrcs if q['chap'] == ch['num']]
        if not qs:
            continue
        corps.append(f'<h2>Chapitre {ch["num"]} · {esc(ch["titre"])}</h2><ul class="liste-pages">')
        for q in qs:
            corps.append(f'<li><a href="{{{{RACINE}}}}{q["url"]}#{q["id"]}"><span class="n">{q["page"]}</span>{esc(q["titre"])}</a>'
                         + (' <span class="etiquette">corrigé en préparation</span>' if q['vide'] else '') + '</li>')
        corps.append('</ul>')
    ecrire_fichier(base, 'qrc.html', page_simple('qrc.html', 'Questions à réponse courte', ''.join(corps), 'qrc'))

    # ---------- auteurs ----------
    auteurs = list(csv.DictReader(open(os.path.join(base, 'assets/portraits/portraits.csv'), encoding='utf-8')))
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
            if re.search(r'(^|and\s+)\{?' + re.escape(fam.split()[-1]) + r'\}?,\s*' + (re.escape(initiale) if initiale else ''), auth) or \
               re.search(r'(^|and\s+)' + (re.escape(initiale) + r'[\w.]*\s+(?:[\w.]+\s+)*' if initiale else '') + re.escape(fam.split()[-1]) + r'(\s|$|\})', auth):
                oeuvres.append(k)
        slug = a['fichier'].rsplit('.', 1)[0]
        a.update({'slug': slug, 'cite': cite, 'oeuvres': oeuvres, 'fam': fam})
        img = os.path.join(base, 'assets/portraits', a['fichier'])
        portrait = (f'<img src="{{{{RACINE}}}}assets/portraits/{esc(a["fichier"])}" alt="Portrait de {esc(nom)}">' if os.path.exists(img) else esc(monogramme(nom)))
        credit = ''
        if os.path.exists(img) and a.get('auteur_de_l_image'):
            src = a.get('adresse_de_la_source', '')
            credit = f'<div class="credit">{esc(a["auteur_de_l_image"])}{", " + esc(a["licence"]) if a.get("licence") else ""}{" · <a href=" + chr(34) + esc(src) + chr(34) + ">source</a>" if src else ""}</div>'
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
    corps = (f'<h1 class="titre">Auteurs</h1><p class="prose">Les grands noms de la pensée économique, de la gestion et de la sociologie mobilisés dans le cours, par ordre chronologique de naissance.</p>'
             f'<label class="saut" for="filtre-aut">Filtrer</label><input id="filtre-aut" class="filtre" type="search" placeholder="Filtrer par nom" data-filtre=".carte">'
             f'<div class="carte-grille">{"".join(cartes)}</div>')
    ecrire_fichier(base, 'auteurs.html', page_simple('auteurs.html', 'Auteurs', corps, 'auteurs'))

    # ---------- bibliographie générale ----------
    par_cle = {}
    for p in pages:
        for k in p['cites']:
            par_cle.setdefault(k, [])
            if p['url'] not in [u for u, _ in par_cle[k]]:
                par_cle[k].append((p['url'], p['id']))
    for ch in chapitres:
        for k in ch.get('cites', []):
            par_cle.setdefault(k, [])
    cles = sorted(par_cle, key=bib.cle_tri)
    items = ''.join(f'<p id="ref-{esc(k)}" class="ref-gen">{bib.notice(k)} <span style="font-family:var(--sans);font-size:13px;color:var(--gris)">— '
                    + ', '.join(f'<a href="{{{{RACINE}}}}{u}">{i}</a>' for u, i in par_cle[k][:8]) + '</span></p>' for k in cles if k in bib.ent)
    corps = (f'<h1 class="titre">Bibliographie générale</h1><p class="prose">Les {len(cles)} références citées dans le cours, avec les pages qui les citent. Les liens « pdf » mènent directement au texte quand il est librement accessible.</p>'
             f'<label class="saut" for="filtre-bib">Filtrer</label><input id="filtre-bib" class="filtre" type="search" placeholder="Filtrer par auteur, titre ou année" data-filtre=".ref-gen">'
             f'<section class="biblio" style="margin-top:20px">{items}</section>')
    ecrire_fichier(base, 'bibliographie.html', page_simple('bibliographie.html', 'Bibliographie générale', corps, ''))

    # ---------- accueil ----------
    cartes = []
    for ch in chapitres:
        n = sum(1 for p in pages if p['chap'] is ch)
        cartes.append(f'<a class="carte{" prepa" if ch["prepa"] else ""}" href="{ch["url"]}" data-chapitre="{ch["num"]}"><div class="num">{int(ch["num"]):02d}</div><div class="t">{esc(ch["titre"])}</div>'
                      f'<div class="d">{"En préparation" if ch["prepa"] else "Lu à <span data-pct-chap=" + chr(34) + ch["num"] + chr(34) + ">0</span>" + NB + "%"}</div></a>')
    outils = [('glossaire.html', 'Glossaire', 'Les notions du cours et leur définition'), ('auteurs.html', 'Auteurs', 'Les grands noms et les pages qui les citent'),
              ('qrc.html', 'QRC', 'Les questions à réponse courte et le mode entraînement'), ('annales.html', 'Annales', 'Sujets de concours et concours blancs corrigés'),
              ('problemes.html', 'Problèmes', 'Exercices chiffrés aux valeurs renouvelables'), ('chiffres-clefs.html', 'Chiffres clefs', 'Les données à connaître, datées et sourcées'),
              ('chronologie.html', 'Chronologie', 'Auteurs, courants et grands faits économiques')]
    corps = (f'<div class="cadre"><main class="contenu" id="contenu" style="max-width:1120px">'
             f'<h1 class="titre" style="font-size:44px;margin-bottom:8px">Prép\'ENA</h1>'
             f'<p style="font-family:var(--sans);font-size:19px;color:var(--gris);margin:0 0 18px">Économie pour les concours de la haute fonction publique</p>'
             f'<div class="prose"><p>Cours complet, questions à réponse courte corrigées, problèmes aux valeurs renouvelables et annales pour préparer les épreuves d’économie des concours administratifs : INSP, Finances publiques, DGCCRF, Douanes, Police, Assemblée nationale, directeurs d’hôpital…</p>'
             f'<p>L’École nationale d’administration (ENA) a été remplacée le 1<sup>er</sup> janvier 2022 par l’Institut national du service public (INSP) ; Prép’ENA reste le nom sous lequel cette préparation est connue.</p></div>'
             f'<div id="reprendre"></div>'
             f'<h2 style="font-family:var(--sans)">Le cours</h2><div class="carte-grille">{"".join(cartes)}</div>'
             f'<h2 style="font-family:var(--sans)">S’entraîner et réviser</h2><div class="carte-grille">'
             + ''.join(f'<a class="carte" href="{u}"><div class="t">{t}</div><div class="d">{d}</div></a>' for u, t, d in outils) +
             '</div></main></div>')
    from gabarit import document
    ecrire_fichier(base, 'index.html', document("Prép'ENA — économie pour les concours de la haute fonction publique", '', corps, 'cours',
                                                "Cours d'économie, QRC, problèmes et annales pour les concours administratifs (INSP, DGFiP, DGCCRF, Police…).", katex=False))

    # ---------- pages en préparation ----------
    prep = {
        'annales.html': ('Annales', 'annales', 'Sujets de concours et concours blancs (INSP, DGFiP, DGCCRF, Douanes, Police, Assemblée nationale, directeurs d’hôpital, INET…), chacun avec un corrigé détaillé et une grille d’autoévaluation. Cette rubrique est en cours de rédaction.'),
        'chiffres-clefs.html': ('Chiffres clefs', 'chiffres', 'Les chiffres à connaître pour les copies, datés de décembre 2026 et sourcés (croissance, inflation, emploi, finances publiques, monnaie, commerce extérieur, inégalités). Cette rubrique est en cours de rédaction.'),
        'chronologie.html': ('Chronologie', 'chronologie', 'Une frise des auteurs, des courants de pensée et des grands faits économiques, de l’Antiquité à nos jours. Cette rubrique est en cours de construction.'),
    }
    for url, (t, act, txt) in prep.items():
        ecrire_fichier(base, url, page_simple(url, t, f'<h1 class="titre">{t}</h1><p class="prose">{txt}</p>', act))

    # ---------- problèmes ----------
    gen = getattr(ctx, 'generateurs', {})
    ou = {}
    for p in pages:
        for code, t in p.get('problemes', []):
            ou.setdefault(code, []).append(p)
    c = ['<h1 class="titre">Problèmes</h1><div class="prose"><p>Des problèmes d’examen dont on peut renouveler les valeurs à volonté. Chaque énoncé porte un numéro : il figure dans l’adresse de la page, ce qui permet de retrouver exactement le même sujet, de le partager ou de le refaire plus tard. Le corrigé détaillé s’affiche sous l’énoncé.</p></div>']
    for ch in chapitres:
        codes = [code for code in gen if any(pp['chap'] is ch for pp in ou.get(code, []))]
        if not codes:
            continue
        c.append(f'<h2 style="font-family:var(--sans)">Chapitre {ch["num"]} · {esc(ch["titre"])}</h2><ul class="liste-pages">')
        for code in sorted(codes, key=lambda k: ou[k][0]['id']):
            pp = ou[code][0]
            c.append(f'<li><a href="{{{{RACINE}}}}{pp["url"]}#probleme-{code}"><span class="n">{pp["id"]}</span>{esc(gen[code][0])}</a> '
                     f'<a class="etiquette" href="{{{{RACINE}}}}generateurs/{code}.html">plein écran</a></li>')
        c.append('</ul>')
    ecrire_fichier(base, 'problemes.html', page_simple('problemes.html', 'Problèmes', ''.join(c), 'problemes'))

    # ---------- progression ----------
    corps = ('<h1 class="titre">Ma progression</h1><p class="prose">Votre progression est enregistrée dans ce navigateur : pages lues, questions réussies, entraînements aux QRC. Rien n’est envoyé sur Internet.</p>'
             '<div id="progression"></div>')
    ecrire_fichier(base, 'progression.html', page_simple('progression.html', 'Ma progression', corps, '', scripts=('assets/js/page-progression.js',)))

    # ---------- plan du site ----------
    c = ['<h1 class="titre">Plan du site</h1>']
    for ch in chapitres:
        c.append(f'<h2 style="font-family:var(--sans);font-size:21px"><a href="{ch["url"]}">Chapitre {ch["num"]} · {esc(ch["titre"])}</a></h2>')
        if ch['prepa']:
            c.append('<p class="prose">En préparation.</p>')
            continue
        c.append('<ul class="liste-pages">' + ''.join(f'<li><a href="{p["url"]}"><span class="n">{p["id"]}</span>{p["titre_h"]}</a></li>' for p in pages if p['chap'] is ch) + '</ul>')
    c.append('<h2 style="font-family:var(--sans);font-size:21px">Rubriques</h2><ul class="liste-pages">' + ''.join(
        f'<li><a href="{u}">{t}</a></li>' for u, t in [('glossaire.html', 'Glossaire'), ('auteurs.html', 'Auteurs'), ('qrc.html', 'QRC'), ('annales.html', 'Annales'),
                                                      ('problemes.html', 'Problèmes'), ('chiffres-clefs.html', 'Chiffres clefs'), ('chronologie.html', 'Chronologie'),
                                                      ('bibliographie.html', 'Bibliographie générale'), ('progression.html', 'Ma progression')]) + '</ul>')
    ecrire_fichier(base, 'plan-du-site.html', page_simple('plan-du-site.html', 'Plan du site', ''.join(c), ''))

    # ---------- 404 ----------
    c404 = ('<h1 class="titre">Page introuvable</h1><p class="prose">Cette adresse ne correspond à aucune page du site. '
            '<a href="/prepena/index.html">Revenir à l’accueil</a> ou <a href="/prepena/plan-du-site.html">consulter le plan du site</a>.</p>')
    ecrire_fichier(base, '404.html', page_simple('404.html', 'Page introuvable', c404, '').replace('href="assets/', 'href="/prepena/assets/').replace('src="assets/', 'src="/prepena/assets/'))

    # ---------- données pour le JavaScript ----------
    donnees = {
        'pages': [{'u': p['url'], 'i': p['id'], 't': re.sub(r'<[^>]+>', '', p['titre_h']), 'c': p['chap']['num'],
                   'p': [re.sub(r'<[^>]+>', '', t) for t, _ in p['parties_h']]} for p in pages],
        'chapitres': [{'n': ch['num'], 't': ch['titre'], 'u': ch['url'], 'prepa': ch['prepa']} for ch in chapitres],
        'qrc': [q for q in qrcs if not q['vide']],
        'auteurs': [{'n': a['nom'], 'u': f'auteurs/{a["slug"]}.html', 'd': a['dates']} for a in auteurs],
    }
    with open(os.path.join(base, 'assets/js/site-donnees.js'), 'w', encoding='utf-8') as f:
        f.write('window.PREPENA=' + json.dumps(donnees, ensure_ascii=False) + ';\n')

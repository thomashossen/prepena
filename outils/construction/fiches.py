"""Fiches imprimables par chapitre (plan de l'auteur, étape 7 bis ; « go » du 17 décembre 2026, 22 h 31).

Pour chaque chapitre N, trois pages construites à partir des pages du cours déjà écrites (passe finale, idempotente) :
- chapitre-N/fiche-synthese.html : tous les « À retenir » du chapitre, dans l'ordre des pages, rangés par section et
  sous-section, chaque page liée ; puis les chiffres clefs du chapitre, avec leur phrase sourcée ;
- chapitre-N/interrogation.html : dix questions de compréhension tirées au hasard parmi celles du chapitre
  (assets/js/fiches.js, données qcm-donnees.js), corrigées à la volée et enregistrées dans « Ma progression » ;
  à l'impression, les réponses passent sur une page séparée ;
- chapitre-N/feuille-problemes.html : les exercices du chapitre (énoncés), les problèmes à numéro, puis les corrigés
  des exercices, sur des pages séparées à l'impression.
Les citations renvoient à la bibliographie générale, les autres ancres à la page d'origine. Une page fiches.html
rassemble les liens ; la page d'ouverture de chaque chapitre et le plan du site y renvoient.
"""
import copy
import glob
import os
import re

from bs4 import BeautifulSoup, NavigableString

import ecrire

SITE = 'https://thomashossen.github.io/prepena/'
FICHIERS = ('fiche-synthese.html', 'interrogation.html', 'feuille-problemes.html')
STANDARD = ('assets/js/site-donnees.js', 'assets/js/glossaire-donnees.js', 'assets/js/site.js')


def _cle(f):
    m = re.match(r'(\d+(?:-\d+)*)-', os.path.basename(f))
    return tuple(int(x) for x in m.group(1).split('-')) if m else (999,)


def _sans_n(tag):
    t = copy.copy(tag)
    for x in t.select('.n'):
        x.decompose()
    return re.sub(r'\s+', ' ', t.get_text()).strip()


BIB_IDS = set()


def _nettoyer(frag, base, garder_ids=False):
    """Copie d'un fragment de page : citations vers la bibliographie générale (ou, si la référence n'y figure pas, vers
    celle de la page d'origine), autres ancres vers la page d'origine, appels de notes retirés, identifiants retirés
    (ils seraient en double)."""
    for a in frag.find_all('a', href=True):
        h = a['href']
        if h.startswith('#ref-'):
            a['href'] = ('../bibliographie.html' if h[1:] in BIB_IDS else base) + h
        elif h.startswith('#'):
            a['href'] = base + h
    for s in frag.select('sup.appel'):
        s.decompose()
    if not garder_ids:
        for x in [frag] + frag.find_all(True):
            if x.has_attr('id'):
                del x['id']
            if x.has_attr('for') and x.name == 'label':
                del x['for']
    return frag


def _structure(index_html):
    s = BeautifulSoup(index_html, 'html.parser')
    titres = {}
    for h in s.select('main h2[id^="sec-"], main h3[id^="sec-"]'):
        n = h.find(class_='n')
        if n:
            titres[n.get_text().strip()] = _sans_n(h)
    h1 = s.select_one('main h1')
    return _sans_n(h1) if h1 else '', titres


def _pages(d):
    out = []
    for f in sorted(glob.glob(os.path.join(d, '*.html')), key=_cle):
        b = os.path.basename(f)
        if b == 'index.html' or b in FICHIERS:
            continue
        soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
        main = soup.find('main')
        h1 = main.select_one('h1') if main else None
        if h1 is None or not h1.find(class_='n'):
            continue
        scripts = [re.sub(r'^\.\./|\?.*$', '', x['src']) for x in soup.find_all('script', src=True)]
        out.append({'f': f, 'b': b, 'id': h1.find(class_='n').get_text().strip(), 't': _sans_n(h1), 'main': main,
                    'scripts': [x for x in scripts if x not in STANDARD]})
    return out


def _outils(autres, imprimer='Imprimer', extra=''):
    liens = ''.join(f'<a class="fiche-lien" href="{u}">{t}</a>' for u, t in autres)
    return (f'<div class="fiche-outils"><button class="b-filet" data-imprimer type="button">{imprimer}</button>{extra}'
            f'<span class="fiche-autres">{liens}</span></div>')


def _tete(n, titre_chap, nom):
    return (f'<div class="fil"><a href="../index.html">Cours</a> › <a href="index.html">Chapitre {n}</a></div>'
            f'<h1 class="titre"><span class="n">Chapitre {n}</span> {nom}</h1><p class="fiche-chap">{titre_chap}</p>')


def synthese(n, titre_chap, titres, pages, cartes):
    h = [_tete(n, titre_chap, 'Fiche de synthèse'),
         _outils([('interrogation.html', 'Interrogation'), ('feuille-problemes.html', 'Feuille de problèmes')], 'Imprimer la fiche'),
         '<div class="prose fiche-intro"><p>Les points « À retenir » de toutes les pages du chapitre, dans l’ordre du cours, '
         'puis les chiffres clefs du chapitre. Chaque titre mène à la page qui développe les notions ; les références '
         'renvoient à la bibliographie générale.</p></div>']
    sec = sous = None
    nb = 0
    for p in pages:
        blocs = p['main'].select('section.bloc.retenir, .eco-retenir')
        if not blocs:
            continue
        parts = p['id'].split('.')
        s_id, ss_id = '.'.join(parts[:2]), '.'.join(parts[:3])
        if s_id != sec:
            sec, sous = s_id, None
            h.append(f'<h2 class="fiche-h2"><span class="n">{s_id}</span> {titres.get(s_id, "")}</h2>')
        if ss_id != sous:
            sous = ss_id
            h.append(f'<h3 class="fiche-h3"><span class="n">{ss_id}</span> {titres.get(ss_id, "")}</h3>')
        corps = []
        for b in blocs:
            b = _nettoyer(copy.copy(b), p['b'])
            for lab in b.select('.bloc-lab'):
                lab.decompose()
            corps.append(''.join(str(x) for x in b.contents))
        h.append(f'<section class="fiche-bloc"><h4 class="fiche-h4"><a href="{p["b"]}"><span class="n">{p["id"]}</span> {p["t"]}</a></h4>'
                 f'<div class="prose">{"".join(corps)}</div></section>')
        nb += 1
    if cartes:
        h.append('<h2 class="fiche-h2 fiche-cc-titre">Chiffres clefs du chapitre</h2><div class="fiche-cc-liste">')
        for c in cartes:
            h.append(c)
        h.append('</div>')
    return ''.join(h), nb


def cartes_chiffres(racine, n, url_par_id):
    f = os.path.join(racine, 'chiffres-clefs.html')
    if not os.path.exists(f):
        return []
    soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    out = []
    for c in soup.select(f'article.cc-carte[data-ch="{n}"]'):
        lib = c.select_one('.cc-lib')
        val = c.select_one('.cc-val')
        txt = c.select_one('.cc-txt') or c.select_one('.cc-phr')
        if not (lib and val and txt):
            continue
        txt = _nettoyer(copy.copy(txt), '../chiffres-clefs.html')
        page = url_par_id.get(c.get('data-p', ''))
        lien = f' <a class="fiche-cc-page" href="{page}">{c.get("data-p")}</a>' if page else ''
        out.append(f'<p class="fiche-cc"><span class="fiche-cc-val">{val.get_text().strip()}</span>'
                   f'<b>{lib.get_text().strip()}.</b> {"".join(str(x) for x in txt.contents)}{lien}</p>')
    return out


def interrogation(n, titre_chap, nq):
    return ''.join([
        _tete(n, titre_chap, 'Interrogation'),
        _outils([('fiche-synthese.html', 'Fiche de synthèse'), ('feuille-problemes.html', 'Feuille de problèmes')], 'Imprimer',
                '<button class="b-filet" data-tirage type="button">Nouveau tirage</button>'),
        f'<div class="prose fiche-intro"><p>Dix questions tirées au hasard parmi les {nq} questions de compréhension du chapitre. '
        'Chaque réponse est corrigée aussitôt et enregistrée dans « Ma progression » ; « Nouveau tirage » propose dix autres questions. '
        'À l’impression, les questions tiennent sur les premières pages et les réponses, avec leur explication, sur une page séparée.</p></div>',
        f'<div class="fiche-interro" data-chap="chapitre-{n}/"><p class="qcm-score" aria-live="polite"></p><div class="fiche-qcm"></div>'
        '<section class="fiche-reponses"><h2 class="fiche-h2">Réponses</h2><ol class="fiche-rep-liste"></ol></section></div>',
        '<noscript><p>L’interrogation est tirée au hasard par le navigateur : activez JavaScript pour l’afficher.</p></noscript>'])


def _exercices(pages):
    exos, scripts = [], []
    for p in pages:
        for ex in p['main'].select('section.exercice, div.eco-exo'):
            ex = _nettoyer(copy.copy(ex), p['b'])
            lab = ex.find(class_='bloc-lab', recursive=False)
            titre = ex.find(class_='bloc-titre', recursive=False)
            corr = ex.find('details', recursive=False)
            pastille = lab.find(class_='niveau') if lab else None
            en = ex.find(class_='enonce', recursive=False)
            if en is not None:
                enonce = ''.join(str(x) for x in en.contents)
            else:
                enonce = ''.join(str(x) for x in ex.contents if x not in (lab, titre, corr))
            corrige = ''
            if corr is not None:
                sm = corr.find('summary')
                if sm:
                    sm.decompose()
                corrige = ''.join(str(x) for x in corr.contents)
            exos.append({'p': p, 'titre': titre.decode_contents() if titre else '', 'pastille': str(pastille) if pastille else '',
                         'enonce': enonce, 'corrige': corrige})
            scripts += p['scripts']
    return exos, scripts


def _problemes(pages):
    vus, out, scripts = set(), [], []
    for p in pages:
        for pb in p['main'].select('section.probleme[data-gen]'):
            code = pb.get('data-gen')
            if code in vus:
                continue
            vus.add(code)
            pb = _nettoyer(copy.copy(pb), p['b'], garder_ids=True)
            titre = pb.select_one('.probleme-titre')
            t = titre.get_text().strip() if titre else code
            impr = f'<p class="fiche-impr-seul fiche-impr-pb">« {t} » : {SITE}generateurs/{code}.html</p>'
            src = f'<p class="fiche-src-pb">D’après la page <a href="{p["b"]}">{p["id"]} {p["t"]}</a></p>'
            out.append(src + str(pb) + impr)
            scripts += p['scripts']
    return out, scripts


def feuille(n, titre_chap, pages):
    exos, sc1 = _exercices(pages)
    pbs, sc2 = _problemes(pages)
    h = [_tete(n, titre_chap, 'Feuille de problèmes'),
         _outils([('fiche-synthese.html', 'Fiche de synthèse'), ('interrogation.html', 'Interrogation')], 'Imprimer la feuille',
                 '<button class="b-filet" data-corriges type="button" aria-pressed="false">Ouvrir tous les corrigés</button>'),
         '<div class="prose fiche-intro"><p>'
         + (f'Les {len(exos)} exercices du chapitre, dans l’ordre du cours, ' if exos else 'Ce chapitre ne compte pas d’exercice rédigé ; ')
         + (f'puis ses {len(pbs)} problèmes à numéro, dont chaque tirage renouvelle les valeurs' if pbs else 'il n’a pas de problème à numéro')
         + '. Les corrigés des exercices sont regroupés à la fin ; à l’impression, ils commencent sur une nouvelle page.</p></div>']
    if exos:
        h.append('<h2 class="fiche-h2" id="exercices">Exercices</h2>')
        for k, e in enumerate(exos, 1):
            p = e['p']
            h.append(f'<section class="exercice fiche-exo"><div class="bloc-lab">Exercice {k}{e["pastille"]}'
                     f'<span class="fiche-src">· <a href="{p["b"]}">{p["id"]}</a></span></div>'
                     f'<h4 class="bloc-titre">{e["titre"]}</h4><div class="enonce">{e["enonce"]}</div></section>')
    if pbs:
        h.append('<h2 class="fiche-h2" id="problemes">Problèmes à numéro</h2>'
                 '<p class="fiche-impr-seul">Chaque problème a un énoncé et un corrigé interactifs, dont les valeurs changent à chaque tirage ; '
                 'le bouton PDF de sa carte, à l’écran, en imprime un numéro. Adresses :</p>')
        h += pbs
    if exos:
        h.append('<section class="fiche-corriges"><h2 class="fiche-h2" id="corriges">Corrigés des exercices</h2>')
        for k, e in enumerate(exos, 1):
            if e['corrige']:
                h.append(f'<details class="corrige fiche-corr"><summary>Exercice {k} · {BeautifulSoup(e["titre"], "html.parser").get_text()}</summary>'
                         f'{e["corrige"]}</details>')
        h.append('</section>')
    scripts = []
    for s in sc1 + sc2:
        if s not in scripts:
            scripts.append(s)
    return ''.join(h), len(exos), len(pbs), scripts


def _lien_chapitre(racine, n):
    f = os.path.join(racine, f'chapitre-{n}', 'index.html')
    soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    for x in soup.select('nav.fiches-chapitre'):
        x.decompose()
    h1 = soup.select_one('main h1')
    nav = BeautifulSoup('<nav class="fiches-chapitre" aria-label="Fiches imprimables du chapitre"><span class="fiches-lab">Fiches imprimables</span>'
                        '<a href="fiche-synthese.html">Fiche de synthèse</a><a href="interrogation.html">Interrogation</a>'
                        '<a href="feuille-problemes.html">Feuille de problèmes</a></nav>', 'html.parser')
    h1.insert_after(nav)
    open(f, 'w', encoding='utf-8').write(str(soup))


def _plan_du_site(racine):
    f = os.path.join(racine, 'plan-du-site.html')
    if not os.path.exists(f):
        return
    soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    for x in soup.select('p.plan-fiches'):
        x.decompose()
    ch = soup.select_one('main p.plan-chiffres') or soup.select_one('main h1')
    ch.insert_after(BeautifulSoup('<p class="plan-fiches">Pour réviser sur papier : <a href="fiches.html">les fiches imprimables de chaque chapitre</a> '
                                  '(synthèse, interrogation, feuille de problèmes).</p>', 'html.parser'))
    open(f, 'w', encoding='utf-8').write(str(soup))


def tout(racine):
    racine = os.path.abspath(racine)
    fb = os.path.join(racine, 'bibliographie.html')
    if os.path.exists(fb):
        BIB_IDS.update(re.findall(r'id="(ref-[^"]+)"', open(fb, encoding='utf-8').read()))
    nq = {}
    try:
        import json
        s = open(os.path.join(racine, 'assets/js/qcm-donnees.js'), encoding='utf-8').read()
        Q = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
        for u, l in Q.items():
            m = re.match(r'chapitre-(\d+)/', u)
            if m:
                nq[m.group(1)] = nq.get(m.group(1), 0) + len(l)
    except Exception as e:
        print('fiches : questions illisibles', e)
    liste = []
    bilan = []
    chapitres = sorted(glob.glob(os.path.join(racine, 'chapitre-*')), key=lambda d: int(d.rsplit('-', 1)[1]))
    for d in chapitres:
        n = d.rsplit('-', 1)[1]
        titre_chap, titres = _structure(open(os.path.join(d, 'index.html'), encoding='utf-8').read())
        pages = _pages(d)
        url_par_id = {p['id']: f'../chapitre-{n}/{p["b"]}' for p in pages}
        for pid, u in list(url_par_id.items()):
            if pid.startswith(n + '.'):
                url_par_id[pid] = os.path.basename(u)
        corps, nb = synthese(n, titre_chap, titres, pages, cartes_chiffres(racine, n, url_par_id))
        base = f'chapitre-{n}/'
        ecrire.ecrire_fichier(racine, base + 'fiche-synthese.html', ecrire.page_simple(
            base + 'fiche-synthese.html', f'Chapitre {n} : fiche de synthèse', f'<div class="fiche-imp fiche-synthese">{corps}</div>', 'cours',
            f'Fiche de synthèse imprimable du chapitre {n} : les points à retenir de toutes les pages et les chiffres clefs.',
            scripts=('assets/js/fiches.js',), katex=True))
        ecrire.ecrire_fichier(racine, base + 'interrogation.html', ecrire.page_simple(
            base + 'interrogation.html', f'Chapitre {n} : interrogation', f'<div class="fiche-imp fiche-interrogation">{interrogation(n, titre_chap, nq.get(n, 0))}</div>', 'cours',
            f'Interrogation imprimable du chapitre {n} : dix questions tirées au hasard, réponses sur une page séparée.',
            scripts=('assets/js/qcm-donnees.js', 'assets/js/fiches.js'), katex=True))
        corps_f, ne, npb, sc = feuille(n, titre_chap, pages)
        ecrire.ecrire_fichier(racine, base + 'feuille-problemes.html', ecrire.page_simple(
            base + 'feuille-problemes.html', f'Chapitre {n} : feuille de problèmes', f'<div class="fiche-imp fiche-feuille">{corps_f}</div>', 'cours',
            f'Feuille de problèmes imprimable du chapitre {n} : exercices, problèmes à numéro et corrigés.',
            scripts=tuple(sc) + ('assets/js/fiches.js',), katex=True))
        _lien_chapitre(racine, n)
        liste.append((n, titre_chap))
        bilan.append(f'ch. {n} : {nb} pages en synthèse, {nq.get(n, 0)} questions, {ne} exercices, {npb} problèmes')
    corps = ['<h1 class="titre">Fiches imprimables</h1><div class="prose"><p>Pour chaque chapitre, trois fiches à imprimer ou à travailler à l’écran : '
             'la fiche de synthèse rassemble les points « À retenir » et les chiffres clefs ; l’interrogation tire dix questions au hasard, '
             'réponses sur une page séparée ; la feuille de problèmes réunit les exercices, les problèmes à numéro et les corrigés.</p></div>'
             '<div class="fiches-liste">']
    for n, t in liste:
        corps.append(f'<section class="fiches-ch"><h2><span class="n">{n}</span> <a href="chapitre-{n}/index.html">{t}</a></h2>'
                     f'<p><a href="chapitre-{n}/fiche-synthese.html">Fiche de synthèse</a><a href="chapitre-{n}/interrogation.html">Interrogation</a>'
                     f'<a href="chapitre-{n}/feuille-problemes.html">Feuille de problèmes</a></p></section>')
    corps.append('</div>')
    ecrire.ecrire_fichier(racine, 'fiches.html', ecrire.page_simple('fiches.html', 'Fiches imprimables', ''.join(corps), 'cours',
                                                                   'Fiches imprimables de chaque chapitre : synthèse, interrogation et feuille de problèmes.'))
    _plan_du_site(racine)
    print('fiches imprimables :', ' ; '.join(bilan))


if __name__ == '__main__':
    tout(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')))

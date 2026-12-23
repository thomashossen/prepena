"""Bibliographie générale : références du cours et références des corrigés d'annales.

La partie « cours » est calculée par annexes.py (clefs citées dans les pages) et conservée dans
travail/biblio_cours.pkl ; la partie « annales » vient de annales.BIB_ANNALES (une entrée par référence
de chaque corrigé). Une référence citée à la fois dans le cours et dans un corrigé n'apparaît qu'une fois,
avec les liens vers les pages du cours et vers les corrigés qui la citent."""
import json, os, pickle, re, unicodedata
from html import escape as esc
from bs4 import BeautifulSoup

ICI = os.path.dirname(os.path.abspath(__file__))
PKL = os.path.join(ICI, 'travail', 'biblio_cours.pkl')


def _ascii(t):
    return unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower()


def norm(h):
    """Texte de la notice réduit à ses lettres et chiffres, sans les libellés de liens."""
    t = BeautifulSoup(h, 'html.parser').get_text(' ')
    t = re.sub(r'\((\d{4})[a-z]{1,2}([,)])', r'(\1\2', t)      # lettres a, b… propres à chaque bibliographie
    t = re.sub(r'\b(lien|pdf|doi)\b(\s*·\s*\b(lien|pdf|doi)\b)*\s*$', '', t.strip())
    return re.sub(r'[^a-z0-9]+', '', _ascii(t))[:140]


def aat(h):
    """(auteurs, année, lettre, titre) d'une notice, réduits à leurs lettres et chiffres ; None sans année."""
    t = re.sub(r'\s+', ' ', BeautifulSoup(h, 'html.parser').get_text(' ')).strip()
    m = re.search(r'\((\d{4})([a-z]{0,2})[,)]', t)
    if not m:
        return None
    reste = re.sub(r'\b(lien|pdf|doi)\b(\s*·?\s*\b(lien|pdf|doi)\b)*\s*$', '', t[m.end():].strip())
    return (re.sub(r'[^a-z0-9]+', '', _ascii(t[:m.start()])), m.group(1), m.group(2),
            re.sub(r'[^a-z0-9]+', '', _ascii(reste)))


def meme_oeuvre(a, b):
    """Même auteur, même année et titre identique au début (l'une des notices peut être plus détaillée)."""
    if not a or not b or a[:2] != b[:2]:
        return False
    x, y = a[3][:60], b[3][:60]
    return min(len(x), len(y)) >= 10 and (x.startswith(y) or y.startswith(x))


def lettre_apa(i):
    s, i = '', i + 1
    while i:
        i, r = divmod(i - 1, 26)
        s = chr(97 + r) + s
    return s


LETTRES = os.path.join(ICI, 'lettres_generales.json')


def tri_annales(h):
    t = BeautifulSoup(h, 'html.parser').get_text(' ')
    an = re.search(r'\((\d{4})', t)
    base = _ascii(t[:an.start()] if an else t)
    base = re.sub(r'^[^a-z0-9]+', '', base)
    base = re.sub(r'^(d|de|du|des|la|le|les|l)[\s’\']+', '', base)
    return (base, an.group(1) if an else '9999', 0, '')


def sauver_cours(entrees):
    pickle.dump(entrees, open(PKL, 'wb'))


def ecrire(base, ecrire_fichier, page_simple, entrees_cours=None, refs_annales=()):
    if entrees_cours is None:
        entrees_cours = pickle.load(open(PKL, 'rb'))
    lignes = []                                   # (tri, html de la notice, liens, ident)
    index = {}
    import biblio as _bb
    for e in entrees_cours:
        item = {'tri': e['tri'], 'h': _bb.initiale_unique(e['h']), 'liens': list(e['liens']), 'id': f'ref-{e["k"]}'}
        lignes.append(item)
        index.setdefault(norm(e['h']), item)
    for it in lignes:
        it['aat'] = aat(it['h'])
    n_ann, n_fus = 0, 0
    refs_annales = [dict(r, h=_bb.initiale_unique(r['h'])) for r in refs_annales]
    for r in refs_annales:
        n = norm(r['h'])
        if len(n) < 12:
            continue
        lien = (r['u'], r['l'])
        if n not in index:
            # même œuvre sous une notice un peu différente (détails en plus, autre graphie du titre)
            x = aat(r['h'])
            for it in lignes:
                if meme_oeuvre(x, it['aat']):
                    index[n] = it
                    break
        if n in index:
            item = index[n]
            if item['id'].startswith('ref-ann-'):
                pass
            else:
                n_fus += 1
            if lien not in item['liens']:
                item['liens'].append(lien)
            continue
        n_ann += 1
        item = {'tri': tri_annales(r['h']), 'h': r['h'], 'liens': [lien], 'id': f'ref-ann-{n_ann}', 'aat': aat(r['h'])}
        lignes.append(item)
        index[n] = item
    # Lettres a, b… de l'APA sur l'ensemble de la liste : deux notices d'un même auteur et d'une même année
    # ne restent jamais sans lettre. Les groupes propres au cours gardent les lettres calculées par
    # construire.py ; dans les groupes où entre une référence propre aux corrigés, les lettres sont
    # attribuées par ordre des titres, et celles des clefs du cours sont transmises à construire.py
    # (lettres_generales.json), pour que les pages du cours citent avec la même lettre.
    groupes = {}
    for it in lignes:
        if it['aat']:
            groupes.setdefault(it['aat'][:2], []).append(it)
    forcees = {}
    for (_, an), its in groupes.items():
        if len(its) < 2 or not any(it['id'].startswith('ref-ann-') for it in its):
            continue
        its.sort(key=lambda it: it['aat'][3])
        tete = min(it['tri'][0] for it in its)
        for i, it in enumerate(its):
            L = lettre_apa(i)
            it['h'] = re.sub(r'\((\d{4})[a-z]{0,2}(?=[,)])', lambda m: f'({m.group(1)}{L}', it['h'], count=1)
            it['tri'] = (tete, an, len(L), L)
            if not it['id'].startswith('ref-ann-'):
                forcees[it['id'][4:]] = L
    # lettres des notices juridiques des corrigés (« Légifrance », « Union européenne ») : transmises à droit_sources
    # (lettres_annales.json), pour que les corrigés citent ces textes avec la même lettre (21 décembre 2026)
    lettres_ann = {}
    for (_, an), its in groupes.items():
        for it in its:
            if it['aat'] and it['aat'][0] in ('legifrance', 'unioneuropeenne') and len(its) > 1:
                m_ = re.search(r'\((\d{4})([a-z]{0,2})[,)]', BeautifulSoup(it['h'], 'html.parser').get_text(' '))
                if m_ and m_.group(2):
                    lettres_ann[f"{it['aat'][0]}|{an}|{it['aat'][3][:80]}"] = m_.group(2)
    f_ann = os.path.join(ICI, 'lettres_annales.json')
    try:
        avant_ann = json.load(open(f_ann, encoding='utf-8'))
    except (OSError, ValueError):
        avant_ann = None
    if avant_ann != lettres_ann:
        json.dump(lettres_ann, open(f_ann, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
        print('lettres APA des notices juridiques des corrigés modifiées (lettres_annales.json) : relancer construire.py')
    try:
        avant = json.load(open(LETTRES, encoding='utf-8'))
    except (OSError, ValueError):
        avant = None
    if avant != forcees:
        json.dump(forcees, open(LETTRES, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
        print('lettres APA des clefs du cours modifiées (lettres_generales.json) : relancer construire.py')
    # Tri unique pour toutes les notices (cours et corrigés), lu sur la notice affichée : auteur(s) dans l'ordre
    # alphabétique, puis année, puis lettre (a, b… aa), puis titre - lot A5, 18/12/2026
    def tri_uniforme(it):
        txt = re.sub(r'\s+', ' ', BeautifulSoup(it['h'], 'html.parser').get_text(' ')).strip()
        m = re.search(r'\((\d{4})([a-z]{0,2})[,)]', txt)
        auteur = txt[:m.start()] if m else txt
        # article initial ignoré (« L’Essentiel », « La Lettre »…), mais pas une initiale suivie d’un autre signe,
        # comme « L&E Global », classé à L (demande de l’auteur, 20/12/2026, 11 h 49)
        auteur = re.sub(r"^\s*(?:[ld]\s*['’]\s*|(?:de|du|des|la|le|les)\s+)", '', _ascii(auteur.replace('’', "'")), flags=re.I)
        auteur = re.sub(r'[^a-z0-9]+', ' ', auteur).strip()
        an, lettre = (m.group(1), m.group(2)) if m else ('9999', '')
        reste = re.sub(r'[^a-z0-9]+', ' ', _ascii(txt[m.end():] if m else '')).strip()
        return (auteur, an, len(lettre), lettre, reste)
    for it in lignes:
        it['tri'] = tri_uniforme(it)
    lignes.sort(key=lambda x: x['tri'])
    gb = {}
    for it in lignes:
        l0 = (it['tri'][0][:1] or '#').upper()
        gb.setdefault(l0 if l0.isalpha() else '#', []).append(it)

    def ligne(it):
        liens = it['liens'][:8]
        suite = f' et {len(it["liens"]) - 8} autre' + ('s' if len(it["liens"]) > 9 else '') if len(it['liens']) > 8 else ''
        if not liens:
            return f'<p id="{esc(it["id"])}" class="ref-gen">{it["h"]}</p>'
        return (f'<p id="{esc(it["id"])}" class="ref-gen">{it["h"]} <span style="font-family:var(--sans);font-size:13px;color:var(--gris)">— '
                + ', '.join(f'<a href="{{{{RACINE}}}}{u}">{esc(lab)}</a>' for u, lab in liens) + suite + '</span></p>')
    ordre = sorted(gb, key=lambda l: (l == '#', l))
    items = ''.join(f'<div class="groupe-lettre"><h2 id="b-{"autres" if l == "#" else l}">{l}</h2>' + ''.join(ligne(it) for it in gb[l]) + '</div>' for l in ordre)
    lettres_b = ''.join(f'<a href="#b-{"autres" if l == "#" else l}">{l}</a>' for l in ordre)
    corps = (f'<h1 class="titre">Bibliographie générale</h1>'
                          f'<label class="saut" for="filtre-bib">Filtrer</label><input id="filtre-bib" class="filtre" type="search" placeholder="Filtrer par auteur, titre ou année" data-filtre=".ref-gen">'
             f'<nav class="lettres" aria-label="Lettres">{lettres_b}</nav>'
             f'<section class="biblio biblio-generale" style="margin-top:12px">{items}</section>')
    ecrire_fichier(base, 'bibliographie.html', page_simple('bibliographie.html', 'Bibliographie générale', corps, ''))
    print(len(lignes), 'références dans la bibliographie générale, dont', n_ann, 'propres aux corrigés et', n_fus, 'communes au cours et aux corrigés')

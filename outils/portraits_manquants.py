#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Portraits libres de droits des auteurs qui n'en ont pas encore, recadrés en 400 x 400.

Source unique : Wikidata et Wikimedia Commons, interrogés par leurs interfaces officielles.
Licences retenues : domaine public, CC0, CC BY et CC BY-SA. Tout le reste est écarté.

Installation et lancement (Terminal du Mac) :
    python3 -m venv ~/portraits-env
    ~/portraits-env/bin/pip install --only-binary :all: requests pillow 'opencv-python-headless<5'
    ~/portraits-env/bin/python ~/Downloads/portraits_manquants.py

Résultat, dans ~/Downloads/portraits_manquants/ :
    <nom>.jpg           portrait trouvé sur la fiche Wikidata de l'auteur (année de naissance vérifiée)
    a_verifier/         images trouvées seulement par une recherche de nom : à regarder une par une
    portraits.csv       crédits (auteur de l'image, licence, adresse de la source)
    planche.html        toutes les images sur une page, pour les contrôler d'un coup d'œil
    introuvables.txt    auteurs sans image libre
et le tout réuni dans ~/Downloads/portraits_manquants.zip, le fichier à joindre à la conversation.
"""
import csv
import html
import io
import re
import sys
import time
import unicodedata
import zipfile
from pathlib import Path

import requests
from PIL import Image, ImageOps

try:
    import cv2
    import numpy as np
    VISAGES = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    if VISAGES.empty():
        VISAGES = None
except Exception:                       # sans OpenCV, le recadrage se fait en haut et au centre
    VISAGES = None

SORTIE = Path.home() / 'Downloads' / 'portraits_manquants'
TAILLE = 400
WIKIDATA = 'https://www.wikidata.org/w/api.php'
COMMONS = 'https://commons.wikimedia.org/w/api.php'
LICENCES = re.compile(r'^(public domain|pd\b|pd-|cc0|cc[- ]by([- ]sa)?[- ]\d)', re.I)
REFUSEES = re.compile(r'\bnc\b|\bnd\b|noncommercial|noderiv|fair use', re.I)

# (nom du fichier, nom affiché, année de naissance, autres noms à essayer)
AUTEURS = [
    ('thomas-mun', 'Thomas Mun', 1571, []),
    ('david-hume', 'David Hume', 1711, []),
    ('vincent-de-gournay', 'Vincent de Gournay', 1712, ['Jacques Claude Marie Vincent de Gournay']),
    ('friedrich-list', 'Friedrich List', 1789, []),
    ('walter-bagehot', 'Walter Bagehot', 1826, []),
    ('knut-wicksell', 'Knut Wicksell', 1851, []),
    ('joseph-kitchin', 'Joseph Kitchin', 1861, []),
    ('eli-heckscher', 'Eli Heckscher', 1879, ['Eli F. Heckscher']),
    ('frank-knight', 'Frank Knight', 1885, ['Frank H. Knight', 'Frank Hyneman Knight']),
    ('harold-hotelling', 'Harold Hotelling', 1895, []),
    ('bertil-ohlin', 'Bertil Ohlin', 1899, []),
    ('edward-chamberlin', 'Edward Chamberlin', 1899, ['Edward H. Chamberlin', 'Edward Hastings Chamberlin']),
    ('raul-prebisch', 'Raúl Prebisch', 1901, []),
    ('joan-robinson', 'Joan Robinson', 1903, ['Joan Violet Robinson']),
    ('frank-ramsey', 'Frank Ramsey', 1903, ['Frank P. Ramsey', 'Frank Plumpton Ramsey']),
    ('charles-kindleberger', 'Charles Kindleberger', 1910, ['Charles P. Kindleberger']),
    ('robert-triffin', 'Robert Triffin', 1911, []),
    ('george-stigler', 'George Stigler', 1911, ['George J. Stigler']),
    ('evsey-domar', 'Evsey Domar', 1914, ['Evsey D. Domar']),
    ('james-buchanan', 'James Buchanan', 1919, ['James M. Buchanan', 'James McGill Buchanan']),
    ('thomas-schelling', 'Thomas Schelling', 1921, ['Thomas C. Schelling']),
    ('william-baumol', 'William Baumol', 1922, ['William J. Baumol']),
    ('marcel-boiteux', 'Marcel Boiteux', 1922, []),
    ('merton-miller', 'Merton Miller', 1923, ['Merton H. Miller']),
    ('angus-maddison', 'Angus Maddison', 1926, []),
    ('henri-mendras', 'Henri Mendras', 1927, []),
    ('robert-mundell', 'Robert Mundell', 1932, ['Robert A. Mundell']),
    ('mancur-olson', 'Mancur Olson', 1932, []),
    ('robert-castel', 'Robert Castel', 1933, []),
    ('anne-krueger', 'Anne Krueger', 1934, ['Anne Osborn Krueger', 'Anne O. Krueger']),
    ('james-mirrlees', 'James Mirrlees', 1936, []),
    ('amos-tversky', 'Amos Tversky', 1937, []),
    ('michel-aglietta', 'Michel Aglietta', 1938, []),
    ('william-nordhaus', 'William Nordhaus', 1941, ['William D. Nordhaus']),
    ('mark-granovetter', 'Mark Granovetter', 1943, []),
    ('michael-spence', 'Michael Spence', 1943, ['A. Michael Spence', 'Andrew Michael Spence']),
    ('robert-boyer', 'Robert Boyer', 1943, []),
    ('robert-barro', 'Robert Barro', 1944, ['Robert J. Barro']),
    ('richard-thaler', 'Richard Thaler', 1945, ['Richard H. Thaler']),
    ('angus-deaton', 'Angus Deaton', 1945, []),
    ('nicholas-stern', 'Nicholas Stern', 1946, ['Nicholas Stern, Baron Stern of Brentford']),
    ('peter-howitt', 'Peter Howitt', 1946, ['Peter W. Howitt']),
    ('jean-jacques-laffont', 'Jean-Jacques Laffont', 1947, []),
    ('oliver-hart', 'Oliver Hart', 1948, ['Oliver Hart economist']),
    ('bengt-holmstrom', 'Bengt Holmström', 1949, ['Bengt R. Holmström']),
    ('barry-eichengreen', 'Barry Eichengreen', 1952, []),
    ('kenneth-rogoff', 'Kenneth Rogoff', 1953, ['Kenneth S. Rogoff']),
    ('carmen-reinhart', 'Carmen Reinhart', 1955, ['Carmen M. Reinhart']),
    ('david-card', 'David Card', 1956, []),
    ('dani-rodrik', 'Dani Rodrik', 1957, []),
    ('abhijit-banerjee', 'Abhijit Banerjee', 1961, ['Abhijit V. Banerjee']),
    ('louis-chauvel', 'Louis Chauvel', 1967, []),
    ('emmanuel-saez', 'Emmanuel Saez', 1972, []),
    ('thomas-philippon', 'Thomas Philippon', 1974, []),
]

SESSION = requests.Session()
SESSION.headers['User-Agent'] = 'PrepENA-portraits/1.0 (https://github.com/thomashossen/prepena)'


def requete(url, essais=5, **params):
    """Appel poli : une pause entre les requêtes, une attente plus longue si le serveur le demande."""
    for i in range(essais):
        time.sleep(0.5)
        try:
            r = SESSION.get(url, params=params or None, timeout=40)
        except requests.RequestException:
            time.sleep(5 * (i + 1))
            continue
        if r.status_code in (429, 500, 502, 503, 504):
            attente = r.headers.get('Retry-After', '')
            time.sleep(int(attente) if attente.isdigit() else 5 * (i + 1))
            continue
        r.raise_for_status()
        return r
    raise RuntimeError('le serveur ne répond pas')


def sans_accent(t):
    return unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()


def texte(balise):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', balise or ''))
    return re.sub(r'\s+', ' ', t).strip()


# ----------------------------------------------------------------------------------------------- recherche de la personne
def valeurs(entite, propriete):
    sortie = []
    for d in entite.get('claims', {}).get(propriete, []):
        v = d.get('mainsnak', {}).get('datavalue', {}).get('value')
        if v is not None and d.get('rank') != 'deprecated':
            sortie.append(v)
    return sortie


def fiche_wikidata(noms, naissance):
    """Fiche d'un être humain né l'année attendue : c'est ce qui écarte les homonymes."""
    ids = []
    for nom in noms:
        for langue in ('fr', 'en'):
            r = requete(WIKIDATA, action='wbsearchentities', search=nom, language=langue, uselang=langue,
                        type='item', limit=30, format='json').json()
            ids += [x['id'] for x in r.get('search', []) if x['id'] not in ids]
    for i in range(0, len(ids), 50):
        r = requete(WIKIDATA, action='wbgetentities', ids='|'.join(ids[i:i + 50]), props='claims',
                    format='json').json()
        for ident in ids[i:i + 50]:
            e = r.get('entities', {}).get(ident, {})
            humain = any(v.get('id') == 'Q5' for v in valeurs(e, 'P31') if isinstance(v, dict))
            annees = [int(v['time'][:5]) for v in valeurs(e, 'P569') if isinstance(v, dict) and 'time' in v]
            if humain and any(abs(a - naissance) <= 1 for a in annees):
                return ident, e
    return None, None


def fichiers_categorie(categorie):
    r = requete(COMMONS, action='query', list='categorymembers', cmtitle=f'Category:{categorie}',
                cmtype='file', cmlimit=30, format='json').json()
    return [m['title'] for m in r.get('query', {}).get('categorymembers', [])]


def recherche_commons(nom):
    r = requete(COMMONS, action='query', list='search', srsearch=f'"{nom}" economist', srnamespace=6,
                srlimit=10, format='json').json()
    mots = sans_accent(nom).split()
    return [x['title'] for x in r.get('query', {}).get('search', [])
            if all(m in sans_accent(x['title']) for m in (mots[0], mots[-1]))]


# --------------------------------------------------------------------------------------------------- images et licences
def description(titre):
    r = requete(COMMONS, action='query', titles=titre, prop='imageinfo', iiprop='url|size|mime|extmetadata',
                iiurlwidth=1280, format='json').json()
    for p in r.get('query', {}).get('pages', {}).values():
        info = (p.get('imageinfo') or [None])[0]
        if not info or info.get('mime') not in ('image/jpeg', 'image/png', 'image/tiff', 'image/webp'):
            return None
        m = {k: v.get('value', '') for k, v in info.get('extmetadata', {}).items()}
        licence = texte(m.get('LicenseShortName'))
        if not LICENCES.search(licence) or REFUSEES.search(licence):
            return None
        if min(info.get('width', 0), info.get('height', 0)) < 200:
            return None
        return {'titre': titre, 'url': info.get('thumburl') or info['url'], 'source': info.get('descriptionurl', ''),
                'licence': licence, 'auteur': texte(m.get('Artist')) or 'Auteur inconnu'}
    return None


def visage(im):
    if VISAGES is None:
        return None
    gris = cv2.equalizeHist(cv2.cvtColor(np.array(im), cv2.COLOR_RGB2GRAY))
    mini = max(30, min(gris.shape) // 12)
    v = VISAGES.detectMultiScale(gris, 1.08, 6, minSize=(mini, mini))
    return max(v, key=lambda b: b[2] * b[3]) if len(v) else None


def recadrer(im):
    """Carré centré sur le visage quand il est repéré ; sinon, haut de l'image."""
    im = ImageOps.exif_transpose(im).convert('RGB')
    larg, haut = im.size
    v = visage(im)
    if v is not None:
        x, y, w, h = (int(n) for n in v)
        cote = min(int(max(w, h) * 2.3), larg, haut)
        gauche, dessus = x + w // 2 - cote // 2, y + int(h * 0.55) - cote // 2
    else:
        cote = min(larg, haut)
        gauche, dessus = (larg - cote) // 2, 0 if haut >= larg else (haut - cote) // 2
    gauche, dessus = max(0, min(gauche, larg - cote)), max(0, min(dessus, haut - cote))
    return im.crop((gauche, dessus, gauche + cote, dessus + cote)).resize((TAILLE, TAILLE), Image.LANCZOS), v is not None


def enregistrer(d, chemin):
    im, trouve = recadrer(Image.open(io.BytesIO(requete(d['url']).content)))
    chemin.parent.mkdir(parents=True, exist_ok=True)
    im.save(chemin, 'JPEG', quality=90)
    return trouve


# ----------------------------------------------------------------------------------------------------------- traitement
def traiter(slug, nom, naissance, autres):
    """Renvoie les lignes de crédits des images retenues : la première est la principale."""
    ident, e = fiche_wikidata([nom] + autres, naissance)
    titres, sur = [], bool(e)
    if e:
        titres = ['File:' + v for v in valeurs(e, 'P18') if isinstance(v, str)]
        for c in valeurs(e, 'P373')[:1]:
            titres += [t for t in fichiers_categorie(c) if t not in titres]
    if not titres:
        titres, sur = recherche_commons(nom), False
    lignes, k = [], 0
    for t in titres[:12]:
        d = description(t)
        if not d:
            continue
        k += 1
        fichier = f'{slug}.jpg' if k == 1 and sur else f'a_verifier/{slug}-{k}.jpg'
        try:
            vu = enregistrer(d, SORTIE / fichier)
        except Exception as err:
            print(f'      image illisible ({err})')
            k -= 1
            continue
        lignes.append({'fichier': fichier, 'nom': nom, 'dates': naissance, 'auteur_de_l_image': d['auteur'][:160],
                       'licence': d['licence'], 'adresse_de_la_source': d['source'],
                       'visage': 'oui' if vu else 'non repéré'})
        if k == 3:
            break
    return lignes


def planche(lignes):
    cartes = ''.join(
        f'<figure><img src="{html.escape(x["fichier"])}" width="200" height="200"><figcaption><b>{html.escape(x["nom"])}</b> '
        f'({x["dates"]})<br>{html.escape(x["fichier"])}<br>{html.escape(x["licence"])} · visage : {x["visage"]}<br>'
        f'<a href="{html.escape(x["adresse_de_la_source"])}">source</a></figcaption></figure>' for x in lignes)
    (SORTIE / 'planche.html').write_text(
        '<!doctype html><meta charset="utf-8"><title>Portraits</title><style>body{font:14px sans-serif;display:flex;'
        'flex-wrap:wrap;gap:18px}figure{width:200px;margin:0}</style>' + cartes, encoding='utf-8')


def main():
    SORTIE.mkdir(parents=True, exist_ok=True)
    seulement = set(sys.argv[1:])       # python portraits_manquants.py joan-robinson : un seul auteur
    credits, absents = [], []
    liste = [a for a in AUTEURS if not seulement or a[0] in seulement]
    for i, (slug, nom, naissance, autres) in enumerate(liste, 1):
        try:
            lignes = traiter(slug, nom, naissance, autres)
        except Exception as err:
            lignes = []
            print(f'      erreur : {err}')
        credits += lignes
        if not lignes:
            absents.append(nom)
        etat = 'aucune image libre' if not lignes else ('trouvé' if '/' not in lignes[0]['fichier'] else 'à vérifier')
        print(f'{i:2d}/{len(liste)}  {nom} : {etat}')
    with open(SORTIE / 'portraits.csv', 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, ['fichier', 'nom', 'dates', 'auteur_de_l_image', 'licence', 'adresse_de_la_source', 'visage'])
        w.writeheader()
        w.writerows(credits)
    (SORTIE / 'introuvables.txt').write_text('\n'.join(absents) + '\n', encoding='utf-8')
    planche(credits)
    archive = SORTIE.with_suffix('.zip')
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as z:
        for p in sorted(SORTIE.rglob('*')):
            if p.is_file() and p.name != '.DS_Store':
                z.write(p, Path(SORTIE.name) / p.relative_to(SORTIE))
    print(f'\n{sum("/" not in x["fichier"] for x in credits)} portraits sûrs, {len(absents)} auteurs sans image libre.')
    print(f'À contrôler : {SORTIE / "planche.html"}\nÀ joindre : {archive}')


if __name__ == '__main__':
    main()

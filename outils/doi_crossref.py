"""Recherche sur Crossref des DOI des articles de revue de la bibliographie qui n'en ont pas encore.

À lancer sur votre ordinateur (Python 3, sans module à installer), depuis le dossier du site :
    python3 outils/doi_crossref.py
Le script lit outils/doi_a_chercher.json, interroge api.crossref.org (une requête par seconde environ)
et écrit outils/doi_trouves.json, que l'on renvoie ensuite pour vérification et intégration. Il peut être
interrompu et relancé : les références déjà traitées sont sautées.
"""
import json, os, re, sys, time, unicodedata, urllib.parse, urllib.request

ICI = os.path.dirname(os.path.abspath(__file__))
ENTREE = os.path.join(ICI, 'doi_a_chercher.json')
SORTIE = os.path.join(ICI, 'doi_trouves.json')
AGENT = 'prepena-doi/1.0 (https://thomashossen.github.io/prepena/)'


def reduit(t):
    t = unicodedata.normalize('NFKD', t.lower()).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9 ]+', ' ', t).split()


def ressemblance(a, b):
    a, b = set(reduit(a)), set(reduit(b))
    return round(len(a & b) / max(1, len(a | b)), 3)


def chercher(ref):
    an = int(ref['annee'])
    params = {'rows': '3', 'select': 'DOI,title,container-title,volume,page,issued,author',
              'query.bibliographic': f"{ref['titre']} {ref['auteur']}",
              'filter': f'type:journal-article,from-pub-date:{an - 1},until-pub-date:{an + 1}'}
    url = 'https://api.crossref.org/works?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'User-Agent': AGENT})
    with urllib.request.urlopen(req, timeout=30) as r:
        items = json.load(r)['message']['items']
    cands = []
    for it in items:
        titre = (it.get('title') or [''])[0]
        cands.append({'doi': it.get('DOI'), 'titre': titre, 'revue': (it.get('container-title') or [''])[0],
                      'volume': it.get('volume', ''), 'pages': it.get('page', ''),
                      'annee': ((it.get('issued') or {}).get('date-parts') or [[None]])[0][0],
                      'premier_auteur': ((it.get('author') or [{}])[0]).get('family', ''),
                      'ressemblance_titre': ressemblance(titre, ref['titre'])})
    return cands


def main():
    refs = json.load(open(ENTREE, encoding='utf-8'))
    try:
        fait = json.load(open(SORTIE, encoding='utf-8'))
    except (OSError, ValueError):
        fait = {}
    for n, ref in enumerate(refs, 1):
        if ref['cle'] in fait:
            continue
        try:
            fait[ref['cle']] = {'notice': ref, 'candidats': chercher(ref)}
        except Exception as e:                       # réseau, quota : on note et on continue
            print(f"{ref['cle']} : {e}", file=sys.stderr)
            time.sleep(5)
            continue
        if n % 10 == 0:
            json.dump(fait, open(SORTIE, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
            print(f'{n}/{len(refs)}')
        time.sleep(1)
    json.dump(fait, open(SORTIE, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'terminé : {len(fait)} références dans {SORTIE}')


if __name__ == '__main__':
    main()

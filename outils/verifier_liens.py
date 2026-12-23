#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Contrôle des liens externes de Prép'ENA (Python 3.9 ou plus, sans rien installer).

    python3 outils/verifier_liens.py                     contrôle complet (de 15 à 45 minutes)
    python3 outils/verifier_liens.py --liste             compte les liens, sans aucun appel
    python3 outils/verifier_liens.py --filtre insee.fr   un seul site
    python3 outils/verifier_liens.py --limite 200        un échantillon

Le rapport est écrit dans rapport-liens.md (à lire) et rapport-liens.csv (à trier).

Chaque adresse n'est demandée qu'une fois, une seconde au moins sépare deux demandes au même site, et un site dont le
fichier robots.txt interdit la page n'est pas interrogé. Un DOI est contrôlé auprès de doi.org, sans aller chez l'éditeur.

  mort        page introuvable (404, 410), nom de domaine disparu, DOI inconnu
  accueil     l'adresse précise renvoie désormais à la page d'accueil du site
  panne       délai dépassé, erreur du serveur ou de certificat : déclaré « mort » après trois contrôles de suite
  refus       le site refuse les robots (401, 403, 429…) : le lien peut très bien fonctionner dans un navigateur
"""
import argparse, collections, concurrent.futures as cf, csv, datetime, glob, html, http.client, json, os, re, socket, ssl, sys, threading, time
import urllib.error, urllib.parse as up, urllib.request as ur, urllib.robotparser as rp

ICI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(ICI)
NOM = 'PrepENA-liens'
AGENT = 'Mozilla/5.0 (compatible; PrepENA-liens/1.0; +https://thomashossen.github.io/prepena/)'
A_NOUS = ('thomashossen.github.io',)
MORT, ACCUEIL, PANNE, REFUS, BON = 'mort', 'accueil', 'panne', 'refus', 'bon'
HREF = re.compile(r'<a\b[^>]*?\bhref=(?:"([^"]+)"|\'([^\']+)\')', re.I)
JS_HREF = re.compile(r'href=\\?["\'](https?://[^"\'\\<> ]+)')


# ------------------------------------------------------------------------------------------------ relevé des liens
def nettoyer(u):
    u = html.unescape(u).strip()
    u = up.urldefrag(u)[0]
    try:
        p = up.urlsplit(u)
    except ValueError:
        return None
    if p.scheme not in ('http', 'https') or not p.hostname or p.hostname in A_NOUS:
        return None
    chemin = up.quote(p.path, safe="/%:@!$&'()*+,;=~-._")
    requete = up.quote(p.query, safe="/%:@!$&'()*+,;=~-._?")
    hote = p.hostname.encode('idna').decode() if not p.hostname.isascii() else p.hostname
    return up.urlunsplit((p.scheme, hote + (f':{p.port}' if p.port else ''), chemin or '/', requete, ''))


def relever(racine):
    """{adresse: [pages qui la citent]} ; la version anglaise reprend les mêmes liens et n'est pas relue."""
    ou = collections.defaultdict(list)
    for f in sorted(glob.glob(os.path.join(racine, '**', '*.html'), recursive=True)) + sorted(glob.glob(os.path.join(racine, 'assets', 'js', '*donnees*.js'))):
        rel = os.path.relpath(f, racine).replace(os.sep, '/')
        if rel.split('/')[0] in ('en', 'outils', '.git'):
            continue
        with open(f, encoding='utf-8', errors='replace') as h:
            t = h.read()
        brut = JS_HREF.findall(t) if f.endswith('.js') else [a or b for a, b in HREF.findall(t)]
        for u in dict.fromkeys(filter(None, map(nettoyer, brut))):
            ou[u].append(rel)
    return ou


# ------------------------------------------------------------------------------------------------ contrôle d'une adresse
class SansRenvoi(ur.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


CTX = ssl.create_default_context()
DIRECT = ur.build_opener(ur.HTTPSHandler(context=CTX), SansRenvoi)
SUIT = ur.build_opener(ur.HTTPSHandler(context=CTX), ur.HTTPCookieProcessor())


def demander(u, methode, delai, ouvreur):
    q = ur.Request(u, method=methode, headers={'User-Agent': AGENT, 'Accept': 'text/html,application/pdf;q=0.9,*/*;q=0.8',
                                               'Accept-Language': 'fr,en;q=0.7'})
    try:
        with ouvreur.open(q, timeout=delai) as r:
            if methode == 'GET':
                r.read(2048)
            return r.status, r.geturl()
    except ur.HTTPError as e:
        e.close()
        return e.code, e.headers.get('Location') or u


def classer(code, u, final):
    if code in (404, 410):
        return MORT, f'{code}'
    if code in (400, 401, 402, 403, 405, 406, 409, 418, 423, 429, 451, 999):
        return REFUS, f'{code}'
    if code >= 500:
        return PANNE, f'{code}'
    a, b = up.urlsplit(u), up.urlsplit(final)
    profond = len(a.path.strip('/')) > 3 or a.query
    if profond and b.path.strip('/') in ('', 'fr', 'en', 'index.html', 'accueil', 'home') and not b.query:
        return ACCUEIL, final
    if re.search(r'/(404|not-?found|erreur|error|page-introuvable)(?:[./?]|$)', b.path, re.I):
        return MORT, 'page d’erreur : ' + final
    return BON, final if final != u else ''


def controler(u, delai=25, essais=2):
    if up.urlsplit(u).hostname in ('doi.org', 'dx.doi.org'):
        ouvreur, methodes = DIRECT, ('HEAD', 'GET')
    else:
        ouvreur, methodes = SUIT, ('HEAD', 'GET')
    dernier = (PANNE, 'sans réponse')
    for n in range(essais):
        for m in methodes:
            try:
                code, final = demander(u, m, delai, ouvreur)
            except urllib.error.URLError as e:
                r = e.reason
                if isinstance(r, socket.gaierror):
                    dernier = (MORT if n else PANNE, 'nom de domaine introuvable')
                    break
                dernier = (PANNE, f'{type(r).__name__} : {r}'[:120])
                continue
            except (OSError, http.client.HTTPException, ValueError) as e:
                dernier = (PANNE, f'{type(e).__name__} : {e}'[:120])
                continue
            if ouvreur is DIRECT:                 # doi.org : un renvoi vers l'éditeur prouve que le DOI existe
                if 300 <= code < 400 or code == 200:
                    return BON, ''
            elif code < 400:
                return classer(code, u, final)
            dernier = classer(code, u, final)     # certains serveurs refusent HEAD : on confirme toujours par GET
        if dernier[0] in (MORT, REFUS) and dernier[1] != 'nom de domaine introuvable':
            return dernier
        if n + 1 < essais:
            time.sleep(4)
    return dernier


# ------------------------------------------------------------------------------------------------ ensemble, un site à la fois
def robots(hote, schema, delai):
    r = rp.RobotFileParser()
    try:
        with SUIT.open(ur.Request(f'{schema}://{hote}/robots.txt', headers={'User-Agent': AGENT}), timeout=delai) as f:
            r.parse(f.read(300000).decode('utf-8', 'replace').splitlines())
        return r
    except Exception:                             # pas de robots.txt lisible : rien n'est interdit
        return None


def un_site(hote, urls, pause, delai, res, verrou, total):
    regle = None if hote in ('doi.org', 'dx.doi.org') else robots(hote, up.urlsplit(urls[0]).scheme, delai)
    if regle and regle.crawl_delay(NOM):          # rythme demandé par le site, dans la limite de dix secondes
        pause = max(pause, min(float(regle.crawl_delay(NOM)), 10))
    pannes = 0
    for u in urls:
        t0 = time.monotonic()
        if regle and not regle.can_fetch(NOM, u):
            r = (REFUS, 'robots.txt')
        elif pannes >= 6:                         # site entièrement muet : inutile d'attendre chaque adresse
            r = (PANNE, 'site muet, non réessayé')
        else:
            r = controler(u, delai)
            pannes = pannes + 1 if r[0] == PANNE else 0
        with verrou:
            res[u] = r
            if len(res) % 100 == 0 or len(res) == total:
                print(f'{len(res)}/{total}', file=sys.stderr, flush=True)
        time.sleep(max(0, pause - (time.monotonic() - t0)))


def tout(urls, fils, pause, delai):
    par = collections.defaultdict(list)
    for u in urls:
        par[up.urlsplit(u).netloc].append(u)
    res, verrou = {}, threading.Lock()
    with cf.ThreadPoolExecutor(fils) as ex:       # les sites les plus cités d'abord : ils durent le plus longtemps
        for f in [ex.submit(un_site, h, l, 0.25 if h == 'doi.org' else pause, delai, res, verrou, len(urls))
                  for h, l in sorted(par.items(), key=lambda x: -len(x[1]))]:
            f.result()
    return res


# ------------------------------------------------------------------------------------------------ mémoire et rapport
def memoriser(etat, res, jour):
    """Trois pannes de suite, à des jours différents, valent un lien mort."""
    neuf = {}
    for u, (s, d) in res.items():
        v = etat.get(u, {})
        if s in (PANNE, MORT, ACCUEIL):
            n = v.get('n', 0) + (0 if v.get('jour') == jour else 1)
            neuf[u] = {'n': n, 'jour': jour, 'depuis': v.get('depuis', jour)}
            if s == PANNE and n >= 3:
                res[u] = (MORT, f'{d} ; sans réponse depuis le {neuf[u]["depuis"]}')
    return neuf


def rapport(res, ou, etat, jour, base):
    n = collections.Counter(s for s, _ in res.values())
    L = [f'Contrôle du {jour} : {len(res)} adresses externes, {n[BON]} en état, **{n[MORT]} mortes**, {n[ACCUEIL]} renvoyées à une page d’accueil, '
         f'{n[PANNE]} en panne, {n[REFUS]} dont le site refuse les robots.', '']

    def pages(u):
        p = ou.get(u, [])
        return ', '.join(f'[{x}]({base}{up.quote(x)})' for x in p[:3]) + (f' et {len(p) - 3} autres' if len(p) > 3 else '')

    def bloc(titre, s, texte):
        l = sorted(u for u, r in res.items() if r[0] == s)
        if l:
            L.extend([f'## {titre} ({len(l)})', '', texte, ''])
            L.extend(f'- [ ] <{u}> ({res[u][1]}) : {pages(u)}' + (f' ; depuis le {etat[u]["depuis"]}' if u in etat and etat[u]['depuis'] != jour else '') for u in l)
            L.append('')
    bloc('Liens morts', MORT, 'À remplacer.')
    bloc('Renvoyés à la page d’accueil', ACCUEIL, 'La page précise a probablement disparu ou changé d’adresse.')
    bloc('En panne au moment du contrôle', PANNE, 'Rien à faire pour l’instant : ils seront déclarés morts après trois contrôles sans réponse.')
    refus = collections.Counter(up.urlsplit(u).netloc for u, r in res.items() if r[0] == REFUS)
    if refus:
        L.extend([f'## Non vérifiables par un robot ({sum(refus.values())})', '', 'Ces sites refusent les robots ; leurs liens ne sont pas signalés comme morts.', '',
                  ', '.join(f'{h} ({k})' for h, k in refus.most_common()), ''])
    return '\n'.join(L), n


def main():
    a = argparse.ArgumentParser(description='Contrôle des liens externes de Prép’ENA')
    a.add_argument('--racine', default=SITE)
    a.add_argument('--sortie', default='rapport-liens')
    a.add_argument('--etat', default='', help='fichier JSON qui garde la mémoire des pannes')
    a.add_argument('--filtre', default='', help='expression à trouver dans l’adresse')
    a.add_argument('--limite', type=int, default=0)
    a.add_argument('--fils', type=int, default=24)
    a.add_argument('--pause', type=float, default=1.0)
    a.add_argument('--delai', type=float, default=25)
    a.add_argument('--liste', action='store_true')
    o = a.parse_args()
    ou = relever(o.racine)
    urls = sorted(u for u in ou if re.search(o.filtre, u)) if o.filtre else sorted(ou)
    if o.limite:
        urls = urls[::max(1, len(urls) // o.limite)][:o.limite]
    if o.liste:
        h = collections.Counter(up.urlsplit(u).netloc for u in urls)
        print(f'{len(urls)} adresses externes, {len(h)} sites')
        print('\n'.join(f'{k:5d}  {s}' for s, k in h.most_common(25)))
        return 0
    jour = datetime.date.today().isoformat()
    etat = {}
    if o.etat and os.path.exists(o.etat):
        with open(o.etat, encoding='utf-8') as f:
            etat = json.load(f)
    res = tout(urls, o.fils, o.pause, o.delai)
    if len(res) > 20 and sum(r[1] == 'nom de domaine introuvable' for r in res.values()) > .5 * len(res):
        print('La connexion à internet semble coupée : rapport non écrit.', file=sys.stderr)
        return 2
    neuf = memoriser(etat, res, jour)
    if o.etat:
        with open(o.etat, 'w', encoding='utf-8') as f:
            json.dump(neuf, f, ensure_ascii=False, indent=0, sort_keys=True)
    texte, n = rapport(res, ou, neuf, jour, 'https://thomashossen.github.io/prepena/')
    with open(o.sortie + '.md', 'w', encoding='utf-8') as f:
        f.write(texte)
    with open(o.sortie + '.csv', 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.writer(f, delimiter=';')
        w.writerow(['état', 'détail', 'adresse', 'pages'])
        w.writerows([s, d, u, ' '.join(ou[u])] for u, (s, d) in sorted(res.items(), key=lambda x: (x[1][0], x[0])))
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a') as f:
            f.write(f'a_corriger={n[MORT] + n[ACCUEIL]}\n')
    print(texte.split('\n')[0].replace('**', ''))
    return 0


if __name__ == '__main__':
    sys.exit(main())

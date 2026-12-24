#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Contrôle des liens externes de Prép'ENA (Python 3.9 ou plus, sans rien installer).

    python3 outils/verifier_liens.py                     contrôle complet (de 15 à 45 minutes)
    python3 outils/verifier_liens.py --liste             compte les liens, sans aucun appel
    python3 outils/verifier_liens.py --filtre insee.fr   un seul site
    python3 outils/verifier_liens.py --limite 200        un échantillon
    python3 outils/verifier_liens.py --reprendre rapport-liens.csv --secours
                                                         reprend les seuls liens en défaut du rapport précédent, et ceux qui
                                                         ont été ajoutés depuis ; --secours cherche en plus, pour chacun,
                                                         une copie archivée, un DOI ou une version libre

Le rapport est écrit dans rapport-liens.md (à lire) et rapport-liens.csv (à trier).

Chaque adresse n'est demandée qu'une fois, une seconde au moins sépare deux demandes au même site, et un site dont le
fichier robots.txt interdit la page n'est pas interrogé. Un DOI est contrôlé auprès de doi.org, sans aller chez l'éditeur.

  mort        page introuvable (404, 410), nom de domaine disparu, DOI inconnu
  accueil     l'adresse précise renvoie désormais à la page d'accueil du site
  panne       délai dépassé ou erreur du serveur : déclaré « mort » après trois contrôles de suite
  refus       le site refuse les robots (401, 403, 429, ou la même erreur sur toutes ses pages, accueil compris) : le lien
              peut très bien fonctionner dans un navigateur

Un certificat que l'ordinateur ne reconnaît pas n'est pas une panne : la page est redemandée sans cette vérification.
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


def contexte(souple):
    c = ssl.create_default_context()
    if souple:                                    # simple lecture d'une page publique : ni mot de passe ni donnée envoyés
        c.check_hostname, c.verify_mode = False, ssl.CERT_NONE
        try:
            c.set_ciphers('DEFAULT:@SECLEVEL=1')
        except ssl.SSLError:
            pass
    return c


DIRECT = ur.build_opener(ur.HTTPSHandler(context=contexte(False)), SansRenvoi)
SUIT = ur.build_opener(ur.HTTPSHandler(context=contexte(False)), ur.HTTPCookieProcessor())
SOUPLE = ur.build_opener(ur.HTTPSHandler(context=contexte(True)), ur.HTTPCookieProcessor())
SOUPLES = set()                                   # sites dont le certificat n'est pas reconnu par cet ordinateur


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
    if profond and final != u and b.path.strip('/') in ('', 'fr', 'en', 'index.html', 'accueil', 'home') and not b.query:
        return ACCUEIL, final
    if re.search(r'/(404|not-?found|erreur|error|page-introuvable)(?:[./?]|$)', b.path, re.I):
        return MORT, 'page d’erreur : ' + final
    return BON, final if final != u else ''


def controler(u, delai=25, essais=2):
    if up.urlsplit(u).hostname in ('doi.org', 'dx.doi.org'):
        ouvreur, methodes = DIRECT, ('HEAD', 'GET')
    else:
        ouvreur, methodes = SOUPLE if up.urlsplit(u).netloc in SOUPLES else SUIT, ('HEAD', 'GET')
    dernier = (PANNE, 'sans réponse')
    for n in range(essais):
        for m in methodes:
            try:
                code, final = demander(u, m, delai, ouvreur)
            except urllib.error.URLError as e:
                r = e.reason
                if isinstance(r, ssl.SSLError) and ouvreur is SUIT:
                    ouvreur = SOUPLE
                    SOUPLES.add(up.urlsplit(u).netloc)
                    try:
                        code, final = demander(u, m, delai, ouvreur)
                    except (OSError, http.client.HTTPException, ValueError) as e2:
                        dernier = (PANNE, f'{type(e2).__name__} : {e2}'[:120])
                        continue
                    if code < 400:
                        return classer(code, u, final)
                    dernier = classer(code, u, final)
                    continue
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
    archive = hote == 'web.archive.org'           # Internet Archive coupe la connexion au-delà d'une dizaine de demandes par minute
    if archive:
        pause = max(pause, 6)
    pannes = 0
    for u in urls:
        t0 = time.monotonic()
        if regle and not regle.can_fetch(NOM, u):
            r = (REFUS, 'robots.txt')
        elif pannes >= 6:                         # site entièrement muet : inutile d'attendre chaque adresse
            r = (PANNE, 'site muet, non réessayé')
        else:
            r = controler(u, delai)
            for attente in (75, 150) if archive else ():
                if r[0] != PANNE and r[1] != '429':
                    break
                time.sleep(attente)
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
    for h, l in par.items():                      # toutes les pages en défaut : l'accueil dit si le site refuse les robots
        etats = {res[u][0] for u in l}
        if h in ('doi.org', 'dx.doi.org', 'web.archive.org') or not etats & {MORT, PANNE} or etats & {BON, ACCUEIL}:
            continue
        if MORT in etats and len(l) < 3:              # une ou deux pages en 404 : plutôt mortes que refusées
            continue
        s = controler(f'{up.urlsplit(l[0]).scheme}://{h}/', delai, 1)
        if s[0] == BON or s[1] == 'nom de domaine introuvable':
            continue
        res.update({u: (REFUS, f'tout le site répond aux robots par la même erreur : {res[u][1]}'[:120]) for u in l if res[u][0] in (MORT, PANNE)})
    return res


# ------------------------------------------------------------------------------------------------ remplacements possibles
ARCHIVE = 'https://web.archive.org'
CROSSREF = 'https://api.crossref.org'
HAL = 'https://api.archives-ouvertes.fr'
OPENALEX = 'https://api.openalex.org'
# adresses reconstruites d'après les renvois observés sur le même site ; elles sont essayées, jamais supposées bonnes
DEMENAGEMENTS = [
    (r'^https?://www\.banquedesterritoires\.fr/([^/?]+)$', r'https://localtis.banquedesterritoires.fr/bibliotheque-des-actualites/\1'),
    (r'^https?://(?:www\.)?ofce\.sciences-po\.fr/(.*)$', r'https://ife.eco/ofce/\1'),
    (r'^https?://www\.igf\.finances\.gouv\.fr/(.*)$', r'https://www.igf.gouv.fr/\1'),
    (r'^https?://economie\.eaufrance\.fr/(.*)$', r'https://www.eaufrance.fr/\1'),
    (r'^https?://(?:www\.)?acpr\.banque-france\.fr/(.*)$', r'https://acpr.banque-france.fr/fr/\1'),
    (r'^https?://www\.lobservatoirecreditlogement\.fr/(.*)$', r'https://lobservatoire.creditlogement.fr/\1'),
    (r'^https?://pages\.stern\.nyu\.edu/(.*)$', r'https://people.stern.nyu.edu/\1'),
    (r'^http://(.*)$', r'https://\1'),
]


def notices(racine):
    """{adresse: référence} d'après la bibliographie générale : sert à chercher un DOI ou une version libre."""
    r, f = {}, os.path.join(racine, 'bibliographie.html')
    if os.path.exists(f):
        with open(f, encoding='utf-8') as h:
            t = h.read()
        for m in re.finditer(r'<(li|p|div)\b[^>]*\bid="(ref-[^"]+)"[^>]*>(.*?)</\1>', t, re.S):
            texte = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', m[3]))).strip()
            texte = re.split(r' (?:pdf|lien|doi)(?: [·—]|$)', texte)[0].strip()
            liens = [nettoyer(a or b) for a, b in HREF.findall(m[3])]
            for u in filter(None, liens):
                r.setdefault(u, {'cle': m[2], 'notice': texte, 'autres': [x for x in liens if x and x != u]})
    return r


def lire_json(u, delai):
    for o in (SUIT, SOUPLE):
        try:
            with o.open(ur.Request(u, headers={'User-Agent': AGENT, 'Accept': 'application/json'}), timeout=delai) as r:
                return json.loads(r.read().decode('utf-8', 'replace') or 'null')
        except urllib.error.HTTPError as e:
            return {'erreur': e.code}
        except urllib.error.URLError as e:
            if not isinstance(e.reason, ssl.SSLError):
                return {'erreur': str(e.reason)[:80]}
        except (OSError, http.client.HTTPException, ValueError) as e:
            return {'erreur': str(e)[:80]}
    return {'erreur': 'certificat'}


def titre_de(notice):
    m = re.search(r'\((?:\d{4}[a-z]*|s\. ?d\.[^)]*)\)\. (.+)', notice)
    return re.split(r'(?<=[^A-Z])\. |[?!] ', m[1])[0].strip(' .') if m else ''


def s_archive(u, n, delai):
    q = up.urlencode({'url': u, 'output': 'json', 'fl': 'timestamp,original,mimetype', 'filter': 'statuscode:200', 'limit': '-2'})
    j = lire_json(f'{ARCHIVE}/cdx/search/cdx?{q}', 60)
    if isinstance(j, list):
        return [{'adresse': f'{ARCHIVE}/web/{a[0]}/{a[1]}', 'type': a[2]} for a in j[1:]]
    return j


def s_crossref(u, n, delai):
    if not n:
        return []
    q = up.urlencode({'query.bibliographic': n['notice'][:300], 'rows': 3, 'select': 'DOI,title,author,issued,container-title,volume,page,score'})
    j = lire_json(f'{CROSSREF}/works?{q}', 40)
    try:
        return [{'doi': x['DOI'], 'titre': (x.get('title') or [''])[0], 'auteurs': [a.get('family', a.get('name', '')) for a in x.get('author', [])][:5],
                 'annee': (x.get('issued', {}).get('date-parts') or [[None]])[0][0], 'revue': (x.get('container-title') or [''])[0],
                 'volume': x.get('volume'), 'pages': x.get('page')} for x in j['message']['items']]
    except (KeyError, TypeError):
        return j


def s_hal(u, n, delai):
    t = titre_de(n['notice']) if n else ''
    if len(t) < 12:
        return []
    q = up.urlencode({'q': 'title_t:(' + ' AND '.join(re.findall(r'\w{4,}', t)[:9]) + ')', 'fl': 'uri_s,title_s,authLastName_s,producedDateY_i,fileMain_s', 'wt': 'json', 'rows': 3})
    j = lire_json(f'{HAL}/search/?{q}', 40)
    return j.get('response', {}).get('docs', j) if isinstance(j, dict) else j


def s_openalex(u, n, delai):
    t = titre_de(n['notice']) if n else ''
    if len(t) < 12:
        return []
    q = up.urlencode({'search': re.sub(r'[^\w\s-]', ' ', t), 'per-page': 3, 'select': 'doi,title,publication_year,best_oa_location'})
    j = lire_json(f'{OPENALEX}/works?{q}', 40)
    try:
        return [{'doi': x.get('doi'), 'titre': x.get('title'), 'annee': x.get('publication_year'),
                 'libre': [(x.get('best_oa_location') or {}).get(k) for k in ('pdf_url', 'landing_page_url')]} for x in j['results']]
    except (KeyError, TypeError):
        return j


def s_demenagement(u, n, delai):
    r = []
    for a, b in DEMENAGEMENTS:
        if re.match(a, u):
            v = re.sub(a, b, u)
            etat = controler(v, delai, 1)
            r.append({'adresse': v, 'etat': etat[0], 'detail': etat[1]})
            time.sleep(0.5)
    return r


SERVICES = [('archive', s_archive, 2.5), ('crossref', s_crossref, 1), ('hal', s_hal, 0.7), ('openalex', s_openalex, 0.7), ('demenagement', s_demenagement, 0)]


def secours(res, ou, racine, delai):
    """Pour chaque lien en défaut : copie archivée, DOI, version libre, nouvelle adresse. Rien n'est remplacé tout seul."""
    nt = notices(racine)
    l = sorted(u for u, r in res.items() if r[0] in (MORT, ACCUEIL, PANNE) or r[1].startswith('tout le site répond'))
    d = {u: {'etat': res[u][0], 'detail': res[u][1], 'pages': ou.get(u, [])[:6], **nt.get(u, {})} for u in l}

    def service(nom, f, pause):
        for k, u in enumerate(l, 1):
            t0 = time.monotonic()
            try:
                d[u][nom] = f(u, nt.get(u), delai)
            except Exception as e:                # un service qui répond de travers ne doit pas arrêter les autres
                d[u][nom] = {'erreur': f'{type(e).__name__} {e}'[:100]}
            if k % 50 == 0 or k == len(l):
                print(f'{nom} {k}/{len(l)}', file=sys.stderr, flush=True)
            time.sleep(max(0, pause - (time.monotonic() - t0)))
    with cf.ThreadPoolExecutor(len(SERVICES)) as ex:
        for f in [ex.submit(service, *s) for s in SERVICES]:
            f.result()
    accueils = {}                                 # page d'accueil des sites qui ont perdu plusieurs pages : montre la nouvelle organisation
    for h, k in collections.Counter(up.urlsplit(u).netloc for u in l).items():
        if k > 1 and h not in ('doi.org', 'dx.doi.org'):
            try:
                with SOUPLE.open(ur.Request(f'https://{h}/', headers={'User-Agent': AGENT}), timeout=delai) as r:
                    t = r.read(600000).decode('utf-8', 'replace')
                    accueils[h] = {'code': r.status, 'adresse': r.geturl(), 'liens': list(dict.fromkeys(a or b for a, b in HREF.findall(t)))[:120]}
            except Exception as e:
                accueils[h] = {'erreur': str(e)[:100]}
    return {'liens': d, 'accueils': accueils, 'certificats': sorted(SOUPLES)}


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
    a.add_argument('--reprendre', default='', help='rapport .csv précédent : ne reprend que les liens morts, renvoyés, en panne ou ajoutés depuis')
    a.add_argument('--secours', action='store_true', help='cherche une copie archivée, un DOI ou une version libre (fichier .json)')
    o = a.parse_args()
    ou = relever(o.racine)
    urls = sorted(u for u in ou if re.search(o.filtre, u)) if o.filtre else sorted(ou)
    if o.reprendre:
        with open(o.reprendre, encoding='utf-8-sig', newline='') as f:
            avant = {r[2]: r[0] for r in csv.reader(f, delimiter=';') if len(r) > 2}
        urls = [u for u in urls if avant.get(u, MORT) in (MORT, ACCUEIL, PANNE)]
        print(f'{len(urls)} liens à reprendre', file=sys.stderr)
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
    if o.secours:
        with open(o.sortie + '.json', 'w', encoding='utf-8') as f:
            json.dump(secours(res, ou, o.racine, o.delai), f, ensure_ascii=False, indent=1)
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a') as f:
            f.write(f'a_corriger={n[MORT] + n[ACCUEIL]}\n')
    print(texte.split('\n')[0].replace('**', ''))
    return 0


if __name__ == '__main__':
    sys.exit(main())

"""Dernière passe sur les bibliographies de page : une référence sans lien reprend celui de la même référence dans la
bibliographie générale (même premier auteur, même année, même début de titre). Appelée après les finitions
(22 décembre 2026)."""
import html
import os
import re
import unicodedata

ENTREE = re.compile(r'(<(p|li)\b[^>]*\bid="((?:bib|ref)-[^"]+)"[^>]*>)(.*?)(</\2>)', re.S)
# documents de dossiers cités dans les corrigés, dont l'adresse n'est donnée qu'avec le document
DOCUMENTS = [
    ('Artus, P. (2017). Il faut arrêter de dire que le marché du travail est rigide en France.',
     'https://ses.ens-lyon.fr/actualites/rapports-etudes-et-4-pages/le-marche-du-travail-en-france-est-il-rigide-natixis-avril-2017'),
    ('Association française d’étude de la concurrence (2016). Rapport sur l’économie numérique.',
     'https://afec.asso.fr/rapport-sur-leconomie-numerique-de-lassociation-francaise-de-letude-de-la-concurrence/'),
    ('Guillou, S. (2023). Le déficit extérieur français a besoin de raison plus que d’émotion.',
     'https://www.usinenouvelle.com/blogs/sarah-guillou/le-deficit-exterieur-francais-a-besoin-de-raison-plus-que-d-emotion.N2152642'),
]
LIEN = re.compile(r'<a class="lien-ref" href="https?:[^"]*"[^>]*>[^<]*</a>')


def _cle(h):
    t = html.unescape(re.sub(r'<[^>]+>', '', h.split('<span style=')[0]))
    m = re.match(r'\s*(.+?)\s*\((\d{4})[a-z]{0,2}(?:,[^)]*)?\)\.?\s*(.+)', t, re.S)
    if not m:
        return None
    n = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
    return n(re.split(r',| et ', m.group(1))[0])[:20], m.group(2), n(m.group(3))[:28]


def passer(site):
    chemin = os.path.join(site, 'bibliographie.html')
    carte = {_cle(t): f'<a class="lien-ref" href="{u}">lien</a>' for t, u in DOCUMENTS}
    for m in ENTREE.finditer(open(chemin, encoding='utf8').read()):
        l = LIEN.findall(m.group(4))
        k = _cle(m.group(4))
        if l and k:
            carte.setdefault(k, ' · '.join(l))
    faits, reste = 0, set()
    for d, sous, fichiers in os.walk(site):
        sous[:] = [s for s in sous if s not in ('outils', '.git', 'node_modules')]
        for f in fichiers:
            if not f.endswith('.html'):
                continue
            c = os.path.join(d, f)
            s = open(c, encoding='utf8').read()
            if 'id="bib-' not in s and 'id="ref-' not in s:
                continue
            n = 0

            def rep(m):
                nonlocal n
                if 'href="http' in m.group(4):
                    return m.group(0)
                k = _cle(m.group(4))
                if k not in carte:
                    reste.add(re.sub(r'<[^>]+>', '', m.group(4).split('<span style=')[0]).strip()[:140])
                    return m.group(0)
                n += 1
                return m.group(1) + m.group(4).rstrip() + ' ' + carte[k] + m.group(5)
            s2 = ENTREE.sub(rep, s)
            if n:
                open(c, 'w', encoding='utf8').write(s2)
                faits += n
    print(faits, 'liens complétés dans les bibliographies de page ;', len(reste), 'référence(s) sans lien', sorted(reste))

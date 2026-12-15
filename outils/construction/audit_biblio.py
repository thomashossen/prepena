"""Audit hors ligne des références citées dans les chapitres 1, 2, 4, 5."""
import re, json, sys, collections
BIB, CHAP, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
src = ''
for f in ['01_introduction', '02_entreprises', '04_MBF', '05_croissance']:
    s = open(f'{CHAP}/{f}.tex', encoding='utf-8').read()
    if f.startswith('05'):
        s = s[:s.index(r'\section{Financer la croissance de demain}')]
    src += s
cites = collections.Counter()
for m in re.finditer(r'\\cite[a-z]*\{([^}]+)\}', src):
    for k in m.group(1).split(','):
        cites[k.strip()] += 1
bib = open(BIB, encoding='utf-8').read()
ent = {}
for e in re.split(r'\n(?=@)', bib):
    m = re.match(r'@(\w+)\{([^,]+),', e)
    if m:
        ent[m.group(2).strip()] = (m.group(1).lower(), e)
def champ(e, n):
    m = re.search(r'\b' + n + r'\s*=\s*', e, re.I)
    if not m: return ''
    i = m.end(); 
    if e[i] in '{"':
        o = e[i]; c = '}' if o == '{' else '"'; d = 0; j = i
        while j < len(e):
            if e[j] == '{': d += 1
            elif e[j] == '}': d -= 1
            if (o == '{' and d == 0 and e[j] == '}') or (o == '"' and j > i and e[j] == '"'): break
            j += 1
        return e[i+1:j]
    return re.match(r'[^,\n]*', e[i:]).group(0)
rep = collections.defaultdict(list)
refs = {}
for k, n in cites.items():
    if k not in ent:
        rep['clef_absente'].append(k); continue
    typ, e = ent[k]
    urls = re.findall(r'\\url\{([^}]*)\}', e)
    doi = champ(e, 'doi')
    refs[k] = {'type': typ, 'n': n, 'auteur': champ(e, 'author'), 'annee': champ(e, 'year'), 'titre': champ(e, 'title'),
               'url': urls[0] if urls else '', 'doi': doi}
    u = urls[0] if urls else ''
    if not u and not doi: rep['sans_lien'].append(k)
    d = re.sub(r'https?://', '', u).split('/')[0].lower()
    for motif, nom in [('urls.fr', 'raccourcisseur'), ('scribd.com', 'scribd'), ('digamo', 'digamo'), ('jstor.org', 'jstor'),
                       ('researchgate.net', 'researchgate'), ('cairn.info', 'cairn'), ('pageplace.de', 'extrait'), ('numilog.com', 'extrait'),
                       ('scispace.com', 'scispace'), ('books.google', 'google_livres'), ('amazon.', 'amazon'), ('fnac.', 'fnac')]:
        if motif in d: rep[nom].append(k)
    if re.search(r'publisher\s*=\s*\{JSTOR\}', e): rep['editeur_jstor'].append(k)
    y = champ(e, 'year'); ky = re.search(r'(1[5-9]\d\d|20\d\d)', k)
    if ky and y and ky.group(1) != y.strip(): rep['annee_clef_differente'].append(f'{k}={y}')
json.dump({'synthese': {c: len(v) for c, v in rep.items()}, 'detail': rep, 'refs': refs}, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(cites), 'clefs citées'); print({c: len(v) for c, v in rep.items()})
print('absentes :', rep['clef_absente']); print('éditeur JSTOR :', rep['editeur_jstor'][:30])

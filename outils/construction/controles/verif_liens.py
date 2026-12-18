"""Contrôle complet : liens internes (fichier + ancre), termes du glossaire, citations."""
import glob, os, re, json, collections, sys
from bs4 import BeautifulSoup
from urllib.parse import urlsplit, unquote
R='/home/claude/prepena'
os.chdir(R)
fichiers=[f for f in glob.glob('**/*.html', recursive=True) if not f.startswith(('outils/','generateurs/','assets/'))]
ids={}
soups={}
for f in fichiers:
    s=BeautifulSoup(open(f, encoding='utf-8').read(),'html.parser'); soups[f]=s
    ids[f]={e['id'] for e in s.find_all(id=True)}
G=json.loads(open('assets/js/glossaire-donnees.js').read().split('=',1)[1].rstrip(';\n'))
pb=collections.defaultdict(list); n=0
for f,s in soups.items():
    for a in s.find_all('a', href=True):
        h=a['href']
        if h.startswith(('http:','https:','mailto:','javascript:')): continue
        n+=1
        u=urlsplit(h); path=unquote(u.path); frag=unquote(u.fragment)
        cible=os.path.normpath(os.path.join(os.path.dirname(f), path)) if path else f
        if os.path.isdir(cible): cible=os.path.join(cible,'index.html')
        if not os.path.exists(cible): pb['fichier absent'].append((f,h)); continue
        if frag and cible in ids and frag not in ids[cible]:
            pb['ancre absente'].append((f,h,a.get_text()[:40]))
    for t in s.select('strong.terme'):
        k=t.get('data-terme')
        if k not in G: pb['terme sans définition'].append((f,k))
for k,g in G.items():
    if not os.path.exists(g['u']): pb['G: page absente'].append((k,g['u']))
    if g.get('a') and g['a'] not in ids.get('glossaire.html',set()): pb['G: ancre glossaire absente'].append((k,g['a']))
print('liens internes vérifiés :', n)
for k,v in pb.items():
    print(k, len(v))
    for x in v[:8]: print('   ', x)

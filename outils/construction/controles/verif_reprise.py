import sys,re; sys.path.insert(0,'/home/claude/prepena/outils/construction')
import annales_reprise as A
from bs4 import BeautifulSoup
import sys as _s; _s.path.insert(0, 'outils/construction'); import majuscules as _M   # texte tel qu'il est publié
b=A._bib()
def lab(r):
    h=A._ref(r) if not r.startswith('@') else r
    t=_M.corriger(BeautifulSoup(h,'html.parser').get_text(' '))
    m=re.search(r'\((\d{4}[a-z]?)[,)]',t)
    if not m: return None
    au=t[:m.start()].strip()
    first=re.split(r',| et ',au)[0].strip()
    return (first, m.group(1), au.lower())
pb=0
CIT=re.compile(r'([A-ZÀ-Ý][\wÀ-ÿ’\'\-]+(?:\s+(?:de|d’|du|des|la|le)?\s*[A-ZÀ-Ýa-zà-ÿ’\-]+){0,6}?)(?:\s+et\s+al\.|\s+et\s+[A-ZÀ-Ý][\wÀ-ÿ’\-]+)?\s*\((\d{4}[a-z]?)\)')
for k,v in A.REPRISE.items():
    for r in v['refs']:
        c=r.split('@')[0]
        if ' ' not in r and not r.startswith('@') and c not in b.ent: print('ABSENT',k[:40],r); pb+=1
    labs=[lab(r) for r in v['refs']]
    cles=[(l[0],l[1]) for l in labs if l]
    d=[l for l in set(cles) if cles.count(l)>1]
    if d: print('DOUBLON', k[:60], d); pb+=1
    blocs=v['p']
    for i in range(len(blocs)-1):
        if isinstance(blocs[i],tuple) and isinstance(blocs[i+1],tuple) and blocs[i+1][0]<=blocs[i][0]+0 or (isinstance(blocs[i],tuple) and isinstance(blocs[i+1],tuple)): print('TITRES CONSECUTIFS',k[:50]); pb+=1
    txt=_M.corriger(' '.join(A.texte_blocs(blocs)))
    for m in CIT.finditer(txt):
        an=m.group(2); mot=m.group(1).split()[-1].lower()
        cands=[l for l in labs if l and l[1]==an]
        if not cands:
            print('SANS REF', k[:50], '|', m.group(0)[-45:]); pb+=1
        elif not any(mot in l[2] or l[0].split()[0].lower() in m.group(1).lower() for l in cands):
            print('NOM ?', k[:50], '|', m.group(0)[-45:], '|', [l[0] for l in cands]); pb+=1
print('problèmes', pb)

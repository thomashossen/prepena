import glob, collections, sys, re
from bs4 import BeautifulSoup, NavigableString
def avant(d):
    t=''
    for el in d.previous_elements:
        if isinstance(el, NavigableString):
            if el.find_parent(class_='katex-display') is d: continue
            t=str(el)+t
            if len(t.strip())>=40: break
        elif getattr(el,'name',None) in ('p','li','div','section','h2','h3','h4','figcaption','td') and el.find(class_='katex-display') is None and len(t.strip())>0:
            break
    return t.strip()
def apres(d):
    t=''
    for el in d.next_elements:
        if isinstance(el, NavigableString):
            if el.find_parent(class_='katex-display') is d: continue
            t+=str(el)
            if len(t.strip())>=30: break
    return t.strip()
c=collections.Counter(); ex=collections.defaultdict(list)
fichiers=sorted(glob.glob('chapitre-*/*.html')+glob.glob('annales/**/*.html',recursive=True)+glob.glob('generateurs/*.html'))
for f in fichiers:
    if 'fiche' in f or 'feuille' in f or 'interrogation' in f: continue
    s=open(f,encoding='utf-8').read()
    if 'katex-display' not in s: continue
    soup=BeautifulSoup(s,'html.parser')
    for d in soup.select('main .katex-display'):
        a=avant(d); b=apres(d)
        pa=a[-1:] if a else '∅'
        pb=b[:1]
        cle=(pa if pa in ':,;.' else 'mot', 'min' if pb.islower() else ('maj' if pb.isupper() else pb))
        c[cle]+=1
        if pa==',' and pb.islower() or (pa not in ':' and pb.islower()):
            ex[cle].append((f, a[-50:], b[:30], 'bloc' if d.find_parent(class_='math-bloc') else ''))
print(c.most_common())
for k,v in ex.items():
    print(k, len(v))
    for x in v[:6]: print('   ', x)

import re,glob,sys
from collections import Counter
c=Counter(); ex={}
for f in sorted(glob.glob('/home/claude/prepena/annales/*.html')):
    nom=f.split('/')[-1]
    h=open(f).read()
    for sec in re.findall(r'<div class="corrige-texte[^"]*">(.*?)</div></details>', h, re.S):
        sec=sec.split('<section class="biblio ann-biblio">')[0]
        sec=re.split(r'<div class="sources-boite">', sec)[0]
        txt=re.sub(r'<a class="cite"[^>]*>.*?</a>','',sec)
        txt=re.sub(r'<[^>]+>',' ',txt)
        for m in re.finditer(r'([A-ZÀ-Ý][\wÀ-ÿ’\'\-]+(?:\s+[\wÀ-ÿ’\'\-]+){0,5}?)\s*\((\d{4}[a-z]{0,2})\)', txt):
            k=nom.rsplit('-',2)[0]; c[k]+=1; ex.setdefault(nom,[]).append(m.group(0)[-55:])
print(c, sum(c.values()))
if len(sys.argv)>1:
    for n,l in ex.items():
        if n.startswith(tuple(sys.argv[1].split(','))): print(n, l)

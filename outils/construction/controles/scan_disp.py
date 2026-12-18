import glob, re, sys
sys.path.insert(0,'/home/claude/prepena/outils/construction')
from finitions import _enveloppe
from bs4 import BeautifulSoup, NavigableString
n=0
for f in sorted(glob.glob('/home/claude/prepena/**/*.html', recursive=True)):
    if '/outils/' in f or '/assets/' in f: continue
    h=open(f).read()
    if 'katex-display' not in h: continue
    s=BeautifulSoup(h,'html.parser')
    for d in s.select('.katex-display'):
        e=_enveloppe(d); sib=e.next_sibling
        while isinstance(sib, NavigableString) and not str(sib).strip(): sib=sib.next_sibling
        if isinstance(sib, NavigableString) and re.match(r'[\s\u00a0\u202f]*[.,;:]', str(sib)):
            n+=1; print(f.split('/prepena/')[1], repr(str(sib)[:40]))
        elif sib is None and e.parent is not None and e.parent.name=='p':
            nx=e.parent.find_next_sibling()
print('total', n)

"""Pages du cours où au moins deux QRC se suivent sans rien entre elles."""
import glob,re
from bs4 import BeautifulSoup, NavigableString
tot=0; R=[]
for f in sorted(glob.glob('chapitre-*/*.html'), key=lambda x:[int(n) for n in re.findall(r'\d+',x.split('/')[1])[:4]] or [99]):
    s=BeautifulSoup(open(f,encoding='utf8').read(),'html.parser'); h1=s.find('h1')
    if not h1 or not re.match(r'\s*\d+\.\d+',h1.get_text()): continue
    vus=set(); groupes=[]
    for q in s.select('section.qrc'):
        if id(q) in vus: continue
        g=[q]; vus.add(id(q)); e=q
        while True:
            n=e.next_sibling
            while isinstance(n,NavigableString) and not str(n).strip(): n=n.next_sibling
            if n is None or not getattr(n,'name',None) or n.name!='section' or 'qrc' not in (n.get('class') or []): break
            g.append(n); vus.add(id(n)); e=n
        if len(g)>1:
            h=q.find_previous('h2'); groupes.append((h.get_text(' ',strip=True) if h else '',[x.find('h4').get_text(' ',strip=True) for x in g]))
    if groupes: R.append((h1.get_text(' ',strip=True),groupes)); tot+=len(groupes)
print(len(R),'pages',tot,'groupes')
for t,g in R:
    print('##',t)
    for h,l in g:
        print('  -',h[:90],'|',len(l)); [print('      *',x) for x in l]

import re,glob,html,sys
sys.path.insert(0,'/home/claude/prepena/outils/construction')
import placement_problemes as PP
tot=0; enbas=[]; places={}
for f in sorted(glob.glob('/home/claude/prepena/chapitre-*/*.html')):
    s=open(f).read()
    m0=re.search(r'<h1 class="titre"><span class="n">([\d.]+)</span>',s)
    if not m0: continue
    pid=m0.group(1)
    main=s[s.find('<main'):s.find('</main>')]
    for m in re.finditer(r'<section class="probleme"[^>]*\bid="probleme-([a-z0-9]+)"',main):
        tot+=1
        prev=[x for x in re.finditer(r'<h2 id="p(\d+)"><span class="n">[\d.]+</span>(.*?)</h2>',main[:m.start()])]
        if 'class="comprehension"' in main[:m.start()]: enbas.append((pid,m.group(1)))
        lab = html.unescape(re.sub(r'<[^>]+>','',prev[-1].group(2))).strip() if prev else '?'
        places.setdefault(m.group(1),[]).append((pid,lab))
print('cartes',tot,'en bas',enbas)
print('placements absents',[c for c in PP.PLACEMENT if c not in places])
for c,v in places.items():
    cib=PP.PLACEMENT.get(c)
    ok=bool(cib) and all(any(pid==a and PP.norm(fr) in PP.norm(l) for a,fr in cib) for pid,l in v)
    if not ok: print('ECART',c,v,cib)
print(len(places),'générateurs placés')

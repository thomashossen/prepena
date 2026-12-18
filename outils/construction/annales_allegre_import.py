"""Reconstitution du document 11 des CB1 2027 INSP et INET interne (Allègre, Périvier et Pucci, 2021) à partir du PDF publié par l’INSEE :
https://www.insee.fr/fr/statistiques/fichier/5349530/01_ES526-527_Allegre-et-al_FR.pdf (téléchargé dans /tmp/es/es.pdf).
Écrit annales_donnees/doc_allegre2021.html (corps de l’article, tableaux repris de la version importée). Script ponctuel, hors chaîne de construction."""
import pymupdf as fitz, re, json, html, statistics, sys
from bs4 import BeautifulSoup
d=fitz.open('/tmp/es/es.pdf')
# taille du corps
tailles=[]
for p in d:
    for b in p.get_text('dict')['blocks']:
        for l in b.get('lines',[]):
            for s in l['spans']:
                if len(s['text'].strip())>3: tailles.append(round(s['size'],1))
corps=statistics.mode(tailles); print('corps',corps,file=sys.stderr)
blocs=[]
for pn,p in enumerate(d):
    W=p.rect.width
    for b in p.get_text('dict')['blocks']:
        if 'lines' not in b: continue
        x0,y0,x1,y1=b['bbox']
        if y0>780 or y1<45: continue          # titres courants, folios
        lignes=[]; tmax=0
        for l in b['lines']:
            t=''
            for s in l['spans']:
                st=s['text']
                if re.fullmatch(r'\s*\d{1,2}\s*',st) and s['size']<corps*0.8: continue   # appels de note
                if re.fullmatch(r'\s*[a-df-z]\s*',st) and s['size']<corps*0.8: continue
                t+=st
                if st.strip(): tmax=max(tmax,s['size'])
            lignes.append(t)
        txt=''
        for t in lignes:
            t=t.rstrip()
            if not t: continue
            if txt.endswith(('\xad','‑','-')) and txt.endswith(('\xad','‑')):
                txt=txt[:-1]+t.lstrip()
            else:
                txt=(txt+' '+t.strip()) if txt else t.strip()
        txt=re.sub(r'\s{2,}',' ',txt).strip()
        if txt: blocs.append(dict(p=pn,x=x0,y=y0,t=txt,s=tmax))
# zone utile : du bloc « E » (lettrine) / « n France » à « BIBLIOGRAPHIE »
i0=next(i for i,b in enumerate(blocs) if b['t'].startswith('n France'))
i1=next(i for i,b in enumerate(blocs) if b['t'].upper().startswith('BIBLIOGRAPHIE'))
blocs=blocs[i0:i1]
blocs[0]['t']='E'+blocs[0]['t']
out=[]
LEG=re.compile(r'^(Tableau|Figure)\s+[\dIVX]+\s*[–-]')
NOTE=re.compile(r'^(Note|Notes|Source|Sources|Lecture|Champ|Source et champ)\s*:')
dans_tab=False
for b in blocs:
    t=b['t']; small=b['s']<corps*0.92
    if re.match(r'^\d{1,2}\.\s',t) and small: continue          # notes de bas de page
    if re.match(r'^ECONOMIE ET STATISTIQUE',t) or t.startswith('Imposition des couples et statut marital – Simulation'): continue
    if LEG.match(t):
        out.append(['leg',t]); dans_tab=True; continue
    if dans_tab:
        if NOTE.match(t) or re.match(r'^\([a-z]\)',t):
            if out and out[-1][0]=='note' and not NOTE.match(t): out[-1][1]+=' '+t
            else: out.append(['note',t])
            continue
        if out and out[-1][0]=='leg' and not out[-1][1].rstrip().endswith(('.',')')) and b['s']>=corps*0.95 and len(t)<80 and not re.match(r'^\d\.',t) and t[0].islower():
            out[-1][1]+=' '+t; continue
        if small or len(t)<60 and not t.endswith('.'):
            continue                                              # cellules de tableau / libellés de figure
        dans_tab=False
    if re.match(r'^\d(\.\d)*\.\s+\S',t) and len(t)<130 and not t.endswith('.'):
        out.append(['h',re.sub(r'^\d(\.\d)*\.\s+','',t)]); continue
    if re.match(r'^Scénario \d\s*[–-]',t) and len(t)<120:
        out.append(['h',t]); continue
    if out and out[-1][0] in('p','h') and (t[0].islower() or out[-1][0]=='p' and not re.search(r'[.:!?»)]$',out[-1][1])) :
        if out[-1][0]=='h' and t[0].islower() and len(t)<80: out[-1][1]+=' '+t; continue
        if out[-1][0]=='p': out[-1][1]+=' '+t; continue
    if out and out[-1][0]=='h' and t[0].islower() and len(t)<80:
        out[-1][1]+=' '+t; continue
    # continuation par-dessus une figure/un tableau
    if t[0].islower():
        for k in range(len(out)-1,-1,-1):
            if out[k][0]=='p':
                out[k][1]+=' '+t; break
        continue
    if re.match(r'^[•–-]\s',t): out.append(['li',t[1:].strip()]); continue
    out.append(['p',t])

import html as H
src=json.load(open('/home/claude/prepena/outils/construction/annales_donnees/epreuves.json'))
hh=[ep for ep in src['epreuves'] if ep['id']=='insp-cb1-2027'][0]['documents'][10]['html']
tabs=[str(t) for t in BeautifulSoup(hh,'html.parser').find_all('div',class_='tableau')]
res=[]; fig=False
for k,t in out:
    num=len(re.findall(r'\d',t))/max(1,len(t))
    if k=='p' and num>0.25: continue
    if k=='leg' and t.startswith('Figure'): fig=True; continue
    if k=='p' and re.match(r'^[A-D] [–-] ',t) and (num>0.05 or re.search(r'(\d+ ?% ){4,}',t)): continue
    if fig and (k=='note' or NOTE.match(t) or (k=='p' and (num>0.08 or len(t)<200))): continue
    fig=False
    t=t.replace('\u2011','-')
    if k!='leg': t=re.sub(r'(?<=\d)\.(?=\d)',',',t)
    e=H.escape(t,quote=False)
    if k=='h': res.append(f'<p class="doc-inter">{e}</p>')
    elif k=='note': res.append(f'<p class="doc-note">{e}</p>')
    elif k=='leg':
        m=int(re.match(r'Tableau (\d)',t).group(1))
        e=re.sub(r'\s*A\s*[–-]\s*Couples mariés ou pacsés\s*$','',e)
        res.append(f'<p class="doc-legende">{e}</p>')
        if m<=3: res.append(tabs[m-1])
        elif m==4: res+= ['<p class="doc-legende">A – Couples mariés ou pacsés</p>',tabs[3],'<p class="doc-legende">B – Couples concubins</p>',tabs[4]]
        else: res.append(tabs[m])
    else: res.append(f'<p>{e}</p>')
open('/home/claude/prepena/outils/construction/annales_donnees/doc_allegre2021.html','w').write('\n'.join(res)+'\n')
for x in res: print(re.sub('<[^>]+>','',x)[:110] if not x.startswith('<div') else '   [TABLE]')


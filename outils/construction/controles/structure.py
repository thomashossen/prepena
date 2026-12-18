import re,sys
def blocs(part):
    # découpe en blocs : environnements \begin..\end (proposition, proof, exercice, focus, debat, center, figure), marqueurs, paragraphes
    out=[]; i=0; lignes=part.split('\n'); buf=[]; env=None; depth=0
    def flush():
        nonlocal buf
        txt='\n'.join(buf).strip()
        if txt: out.append(('texte',txt))
        buf=[]
    k=0
    while k<len(lignes):
        L=lignes[k]
        m=re.match(r'\\begin\{(proposition|proof|exercice|focus|debat|definition|theoreme|retenir|figure|center)\}',L.strip())
        if m and not buf:
            nom=m.group(1); j=k; d=0
            while True:
                d+=lignes[j].count('\\begin{'+nom)-lignes[j].count('\\end{'+nom)
                if d<=0 and '\\end{'+nom in lignes[j]: break
                j+=1
            out.append((nom,'\n'.join(lignes[k:j+1]))); k=j+1; continue
        if m and buf:
            flush(); continue
        if L.strip().startswith('@@GRAPHE'):
            flush(); out.append(('graphe',L.strip())); k+=1; continue
        if not L.strip():
            flush(); k+=1; continue
        buf.append(L); k+=1
    flush()
    return out
def partie(t, titre):
    i=t.index('\\paragraph{'+titre+'}'); j=t.find('\\paragraph{',i+10)
    return i, j, t[i:j]
if __name__=='__main__':
    f,titre=sys.argv[1],sys.argv[2]
    t=open(f).read(); i,j,p=partie(t,titre)
    for k,(typ,txt) in enumerate(blocs(p.split('\n',1)[1])):
        print(k,typ,len(txt),repr(txt[:90]))

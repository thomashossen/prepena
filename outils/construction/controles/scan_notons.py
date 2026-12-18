import re,sys,glob
for f in sorted(glob.glob('chapitre-*/*.html')):
    t=open(f).read()
    for m in re.finditer(r'<p[^>]*>((?:(?!<p[ >]).){0,3000}?)</p>\s*<(?:div|section) class="bloc enonce-math ([a-z]+)"', t, re.S):
        txt=re.sub(r'<span class="katex-mathml">.*?</span>','',m.group(1),flags=re.S)
        txt=re.sub(r'<annotation.*?</annotation>','',txt,flags=re.S)
        txt=re.sub(r'<[^>]+>','',txt); txt=re.sub(r'\s+',' ',txt).strip()
        last=re.split(r'(?<=[.!?])\s', txt)[-1]
        if re.search(r'\b(Notons|Soit|Soient|On note|Posons|Désignons|notons|appelons|Appelons|On appelle|désigne)\b', last):
            print(f.split('/')[-1][:45], m.group(2), '|', last[-220:])

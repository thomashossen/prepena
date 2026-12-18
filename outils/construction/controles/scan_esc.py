import tokenize, sys, glob, re, io
res=[]
for f in sorted(glob.glob('*.py')+glob.glob('*/*.py')):
    try:
        toks=list(tokenize.generate_tokens(io.StringIO(open(f).read()).readline))
    except Exception as e:
        continue
    for t in toks:
        if t.type!=tokenize.STRING: continue
        s=t.string
        m=re.match(r'([a-zA-Z]*)', s); pre=m.group(1).lower()
        if 'r' in pre: continue
        body=s[len(m.group(1)):]
        # escapes LaTeX accidentelles : \t \f \a \b \v \r suivies de lettres (textsuperscript, fg, ...)
        for mm in re.finditer(r"(?<!\\)(?:\\\\)*\\(t|f|a|b|v|r)(?=[a-zA-Z{])", body):
            res.append((f, t.start[0], body[max(0,mm.start()-15):mm.start()+25]))
for r in res: print(r)
print(len(res))

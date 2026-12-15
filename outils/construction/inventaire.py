"""Inventaire du LaTeX : pages (sous-sous-sections), parties, QRC, exercices, \\myind, auteurs datés."""
import re, json, sys, os
SRC = sys.argv[1]
OUT = sys.argv[2]
CH = [('1', '01_introduction'), ('2', '02_entreprises'), ('4', '04_MBF'), ('5', '05_croissance')]
STOP5 = r'\section{Financer la croissance de demain}'

def strip_comments(s):
    out = []
    for line in s.split('\n'):
        i = 0; idx = None
        while i < len(line):
            if line[i] == '\\': i += 2; continue
            if line[i] == '%': idx = i; break
            i += 1
        out.append(line if idx is None else line[:idx])
    return '\n'.join(out)

def titre(s):
    s = re.sub(r'\\emph\{([^}]*)\}', r'\1', s)
    s = re.sub(r'\\og\s*|\\fg\{?\}?', '"', s)
    return re.sub(r'\s+', ' ', s).strip()

def mots(s):
    s = re.sub(r'\$[^$]*\$', ' ', s)
    s = re.sub(r'\\(cite[a-z]*|label|ref|pageref|index)\{[^}]*\}', ' ', s)
    s = re.sub(r'\\[a-zA-Z]+\*?', ' ', s)
    return len(re.findall(r"[A-Za-zÀ-ÿœŒ’'-]+", s))

pages, qrcs, exos, myind, dates = [], [], [], {}, {}
for num, f in CH:
    s = open(os.path.join(SRC, f + '.tex'), encoding='utf-8').read()
    if num == '5':
        s = s[:s.index(STOP5)]
    s = strip_comments(s)
    lines = s.split('\n')
    sec = sub = subsub = 0
    cur = None
    def close():
        if cur: pages.append(cur)
    for i, l in enumerate(lines, 1):
        m = re.match(r'\s*\\(section|subsection|subsubsection|paragraph)\*?\{(.*)\}\s*(\\label.*)?$', l)
        if m:
            kind, t = m.group(1), titre(m.group(2))
            if kind == 'section':
                sec += 1; sub = subsub = 0; close(); cur = None
            elif kind == 'subsection':
                sub += 1; subsub = 0; close(); cur = None
            elif kind == 'subsubsection':
                subsub += 1; close()
                cur = {'id': f'{num}.{sec}.{sub}.{subsub}', 'titre': t, 'debut': i, 'parties': [], 'texte': ''}
            elif kind == 'paragraph' and cur:
                cur['parties'].append(t)
            continue
        if cur is not None:
            cur['texte'] += l + '\n'
    close()
    for m in re.finditer(r'\\begin\{qrc\}(.*?)\\end\{qrc\}', s, re.S):
        body = m.group(1)
        t = re.search(r'\\textbf\{((?:[^{}]|\{[^{}]*\})*)\}', body)
        lab = re.search(r'\\label\{([^}]*)\}', body)
        ligne = s[:m.start()].count('\n') + 1
        page = max((p for p in pages if p['id'].startswith(num + '.') and p['debut'] <= ligne), key=lambda p: p['debut'], default=None)
        qrcs.append({'chap': num, 'page': page['id'] if page else None, 'label': lab.group(1) if lab else None,
                     'titre': titre(t.group(1)) if t else '?', 'mots': mots(body)})
    for m in re.finditer(r'\\begin\{exercice\}(.*?)\\end\{exercice\}', s, re.S):
        t = re.search(r'\\textbf\{((?:[^{}]|\{[^{}]*\})*)\}', m.group(1))
        ligne = s[:m.start()].count('\n') + 1
        page = max((p for p in pages if p['id'].startswith(num + '.') and p['debut'] <= ligne), key=lambda p: p['debut'], default=None)
        exos.append({'chap': num, 'page': page['id'] if page else None, 'titre': titre(t.group(1)) if t else '?'})
    for m in re.finditer(r'\\myind\{([^}]*)\}', s):
        k = titre(m.group(1)).lower()
        myind[k] = myind.get(k, 0) + 1
    for m in re.finditer(r'([A-ZÉ][\w\'’.-]+(?:\s+(?:de|von|van|d’|d\'|du|la|le)?\s*[A-ZÉ][\w\'’.-]+){0,3})\s*\((\d{3,4})\s*--\s*(\d{4})\)', s):
        dates.setdefault(m.group(1).strip(), (m.group(2), m.group(3)))
for p in pages:
    p['mots'] = mots(p.pop('texte'))
json.dump({'pages': pages, 'qrc': qrcs, 'exercices': exos, 'myind': myind, 'auteurs_dates': dates},
          open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('pages', len(pages), 'mots', sum(p['mots'] for p in pages))
print('qrc', len(qrcs), 'vides', sum(1 for q in qrcs if q['mots'] < 80))
print('exercices', len(exos), 'myind uniques', len(myind), 'auteurs datés', len(dates))

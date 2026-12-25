# -*- coding: utf-8 -*-
"""Renvois écrits en toutes lettres (« la section 5.1.1.3.2 ») : ils mènent à la partie nommée, comme les « (voir section …) » posés par
renvois_internes. Quand les deux figurent dans le même paragraphe, la parenthèse disparaît (23 décembre 2026)."""
import glob
import os
import re

NUM = r'[1-6](?:\.\d+){1,4}'


def passer(racine):
    pages, cibles = {}, {}
    for f in glob.glob(os.path.join(racine, 'chapitre-*', '*.html')):
        s = open(f, encoding='utf-8').read()
        m = re.search(r'<h1 class="titre"><span class="n">([\d.]+)</span>', s)
        if m:
            pages[m.group(1)] = os.path.relpath(f, racine)
            cibles[m.group(1)] = set(re.findall(r'<h2 id="p(\d+)"', s))
    gardes = set()
    for f in glob.glob(os.path.join(racine, 'chapitre-*', 'index.html')):
        gardes |= {x.replace('-', '.') for x in re.findall(r'id="sec-([\d-]+)"', open(f, encoding='utf-8').read())}
    n = doublons = 0
    absents, courts = [], []
    for f in sorted(glob.glob(os.path.join(racine, 'chapitre-*', '*.html'))):
        s0 = s = open(f, encoding='utf-8').read()

        def bloc(m):
            nonlocal doublons
            t = m.group(0)
            for p in re.findall(r'[ \xa0]\(voir section[ \xa0]<a [^>]*>(' + NUM + r')</a>\)', t):
                if re.search(r'sections?[ \xa0]' + re.escape(p) + r'(?!\.?\d)', re.sub(r'\(voir section[ \xa0]<a [^>]*>[\d.]+</a>\)', '', t)):
                    t = re.sub(r'[ \xa0]\(voir section[ \xa0]<a [^>]*>' + re.escape(p) + r'</a>\)', '', t, count=1)
                    doublons += 1
            return t
        s = re.sub(r'<(p|li)\b[^>]*>(?:(?!</?\1\b).)*?</\1>', bloc, s, flags=re.S)

        def un(num):
            nonlocal n
            x = num.split('.')
            pid = '.'.join(x[:4])
            if len(x) < 4:                       # section ou sous-section : elle est présentée sur la page de garde du chapitre
                if num not in gardes:
                    absents.append((os.path.basename(f), num))
                    return num
                n += 1
                courts.append((os.path.basename(f), num))
                return f'<a href="../chapitre-{x[0]}/index.html#sec-{num.replace(".", "-")}">{num}</a>'
            if pid not in pages:
                absents.append((os.path.basename(f), num))
                return num
            anc = f'#p{x[4]}' if len(x) == 5 and x[4] in cibles[pid] else ''
            if len(x) == 5 and not anc:
                absents.append((os.path.basename(f), num))
            n += 1
            return f'<a href="../{pages[pid]}{anc}">{num}</a>'

        def lien(m):
            return m.group(1) + '\xa0' + re.sub(NUM, lambda k: un(k.group(0)), m.group(2))
        # hors balises, scripts et liens existants
        L = re.split(r'(<script\b.*?</script>|<a\b.*?</a>|<[^>]+>)', s, flags=re.S)
        L[::2] = [re.sub(r'(sections?)[ \xa0](' + NUM + r'(?:,[ \xa0]' + NUM + r')*(?:[ \xa0]et[ \xa0]' + NUM + r')?)(?!\d)', lien, x) for x in L[::2]]
        s = ''.join(L)
        # espace insécable devant les deux-points des légendes (« Source : … » se coupait en fin de ligne)
        s = re.sub(r'<figcaption>.*?</figcaption>', lambda m: re.sub(r' (?=[:;?!»](?:\s|<|$))', '\xa0', m.group(0)), s, flags=re.S)
        if s != s0:
            open(f, 'w', encoding='utf-8').write(s)
    print(f'RENVOIS écrits : {n} reliés, {doublons} parenthèses en double retirées ; cibles absentes : {absents} ; sections courtes : {courts}')

"""Compte les paragraphes de texte courant de chaque titre (h2 à h4 numérotés) des pages d'un chapitre.
Usage (depuis /home/claude/prepena) : python3 /tmp/verif_paragraphes.py [chapitre] [min] [max]
Ne compte que les <p> hors propositions, focus, QRC, exercices, figures, tableaux et listes."""
import sys, glob, re
from html.parser import HTMLParser

CH = sys.argv[1] if len(sys.argv) > 1 else '6'
MIN = int(sys.argv[2]) if len(sys.argv) > 2 else 3
MAX = int(sys.argv[3]) if len(sys.argv) > 3 else 4
CONTENEURS = {'section', 'aside', 'details', 'figure', 'table', 'ul', 'ol', 'div', 'blockquote', 'nav', 'footer', 'header'}


class P(HTMLParser):
    def __init__(self):
        super().__init__()
        self.pile = []; self.parts = []; self.cur = None; self.dans_titre = None; self.titre = ''
        self.main = False
        self.dernier = None

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == 'main':
            self.main = True
        if not self.main:
            return
        if tag in ('h2', 'h3', 'h4') and not [x for x in self.pile if x in CONTENEURS - {'div'}]:
            self.dans_titre = tag; self.titre = ''
            return
        if not [x for x in self.pile if x != 'div-transparent'] and tag != 'p':
            cl = a.get('class', '') or ''
            self.dernier = 'suite' if (tag in ('ul', 'ol', 'table') or (tag == 'div' and cl.split()[:1] and cl.split()[0] in ('centre', 'tableau', 'formule'))) else ('autre' if tag in CONTENEURS and cl not in ('prose', 'cadre') else self.dernier)
        if tag in CONTENEURS and not (tag == 'div' and a.get('class', '') in ('prose', 'cadre')):
            self.pile.append(tag)
        elif tag == 'div':
            self.pile.append('div-transparent')
        if tag == 'p' and self.cur is not None and not [x for x in self.pile if x != 'div-transparent']:
            if self.dernier != 'suite':
                self.cur[2] += 1
            self.dernier = 'p'

    def handle_endtag(self, tag):
        if tag == 'main':
            self.main = False
        if self.dans_titre and tag == self.dans_titre:
            num = re.match(r'\s*(\d+(?:\.\d+)+)', self.titre)
            self.cur = [num.group(1) if num else None, self.titre.strip()[:70], 0, self.dans_titre]
            self.parts.append(self.cur); self.dans_titre = None; self.dernier = None
            return
        if tag == 'div' and self.pile:
            for i in range(len(self.pile) - 1, -1, -1):
                if self.pile[i] in ('div', 'div-transparent'):
                    del self.pile[i:]; break
            return
        if tag in CONTENEURS and self.pile:
            # dépile jusqu'à la balise correspondante
            for i in range(len(self.pile) - 1, -1, -1):
                if self.pile[i] == tag:
                    del self.pile[i:]; break

    def handle_data(self, d):
        if self.dans_titre:
            self.titre += d


ecarts = 0
for f in sorted(glob.glob(f'chapitre-{CH}/{CH}-*.html')):
    p = P(); p.feed(open(f, encoding='utf8').read())
    parts = [x for x in p.parts if x[0]]
    # un titre suivi d'un sous-titre de niveau inférieur n'est pas une partie terminale
    for i, (num, titre, n, h) in enumerate(parts):
        suiv = parts[i + 1] if i + 1 < len(parts) else None
        if suiv and suiv[0].startswith(num + '.'):
            continue
        if titre.lower().startswith(('points à retenir', 'à retenir')):
            continue
        if n < MIN or n > MAX:
            ecarts += 1
            print(f'{n:2d}  {num}  {titre}')
print('écarts', ecarts)

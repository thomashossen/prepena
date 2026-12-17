"""Numérotation des exercices du cours (demande de l'auteur, 17 décembre 2026, 21 h 25) :
« (1), (2) en rouge, puis deuxième niveau (a), (b) en rouge, puis éventuel troisième niveau (i), (ii), (iii)
en rouge encore », pour tous les exercices du cours, énoncés et corrigés.

Passe finale sur les pages écrites, idempotente :
- toute liste ordonnée d'un exercice (section.exercice, div.eco-exo) reçoit la classe num-exo et, sur chaque
  item, l'étiquette data-l du niveau (1, 2… ; a, b… ; i, ii…), que la feuille de style affiche entre
  parenthèses, en bordeaux ;
- les paragraphes de corrigé qui commencent par « 1. », « 2. »… prennent l'étiquette « (1) », « (2) »… ;
- les renvois du texte suivent : « la question 3.c » devient « la question (3)(c) », « la question 2 »
  « la question (2) », et, dans les exercices de la section 1.4, dont le premier niveau était en lettres,
  « en (a) » devient « en (1) ».
"""
import glob
import os
import re

from bs4 import BeautifulSoup, NavigableString

SEL = 'section.exercice, div.eco-exo'
NB = '\u00a0'


def romain(n):
    v = [(10, 'x'), (9, 'ix'), (5, 'v'), (4, 'iv'), (1, 'i')]
    s = ''
    for k, r in v:
        while n >= k:
            s += r
            n -= k
    return s


def etiquette(niv, k):
    if niv == 0:
        return str(k)
    if niv == 1:
        return chr(96 + k) if k <= 26 else str(k)
    return romain(k)


def _hors_maths(t):
    return not (t.find_parent(class_=re.compile('katex')) or t.parent.name in ('script', 'style', 'code', 'annotation'))


def listes(ex, anciennes):
    """Étiquette les listes ordonnées ; renvoie le nombre d'items étiquetés."""
    n = 0
    for ol in ex.find_all('ol'):
        cls = ol.get('class') or []
        niv = sum(1 for p in ol.find_parents('ol') if any(q is ex for q in p.parents))
        if 'sousq' in cls and niv == 0:
            # premier niveau en lettres dans la section 1.4 : correspondance lettre → numéro pour les renvois
            for k, li in enumerate(ol.find_all('li', recursive=False), 1):
                if li.get('data-l') and not li['data-l'].isdigit():
                    anciennes[li['data-l']] = str(k)
        try:
            debut = int(ol.get('start', 1))
        except ValueError:
            debut = 1
        for k, li in enumerate(ol.find_all('li', recursive=False), debut):
            e = etiquette(niv, k)
            if li.get('data-l') != e:
                li['data-l'] = e
                n += 1
        cls = [c for c in cls if c != 'sousq']
        if 'num-exo' not in cls:
            cls.append('num-exo')
            n += 1
        ol['class'] = cls
    return n


def paragraphes(ex):
    """« 1. Pour… » en tête d'un paragraphe de corrigé devient « (1) Pour… »."""
    n = 0
    for p in ex.find_all('p'):
        if p.find_parent('li') or p.find(class_='num-q'):
            continue
        t = next((s for s in p.descendants if isinstance(s, NavigableString) and s.strip()), None)
        if t is None or t.parent is not p:
            continue
        m = re.match(r'^(\s*)(\d{1,2})\.\s+', str(t))
        if not m:
            continue
        reste = str(t)[m.end():]
        sp = BeautifulSoup('', 'html.parser').new_tag('span', attrs={'class': 'num-q'})
        sp.string = '(' + m.group(2) + ')'
        t.replace_with(sp)
        sp.insert_after(NavigableString(' ' + reste))
        if m.group(1):
            sp.insert_before(NavigableString(m.group(1)))
        n += 1
    return n


def renvois(ex, anciennes):
    n = 0
    for t in list(ex.find_all(string=True)):
        if not _hors_maths(t):
            continue
        v = str(t)
        v = re.sub(r'\b(questions?)(\s|' + NB + r')(\d{1,2})\.([a-h])\b', lambda m: m.group(1) + m.group(2) + '(' + m.group(3) + ')(' + m.group(4) + ')', v)
        v = re.sub(r'\b(questions?)(\s|' + NB + r')(\d{1,2})(?!\d|[.,]\d|\.[a-h]\b|\))', lambda m: m.group(1) + m.group(2) + '(' + m.group(3) + ')', v)
        v = re.sub(r'\b(questions\s\(\d{1,2}\)\set\s)(\d{1,2})\b', lambda m: m.group(1) + '(' + m.group(2) + ')', v)
        if anciennes:
            v = re.sub(r'\b(en|qu’en|qu\'en|au|à la question|de la question)(\s|' + NB + r')\(([a-h])\)',
                       lambda m: m.group(1) + m.group(2) + '(' + anciennes.get(m.group(3), m.group(3)) + ')', v)
        if v != str(t):
            t.replace_with(NavigableString(v))
            n += 1
    return n


def traiter(soup):
    n = 0
    for ex in soup.select(SEL):
        anciennes = {}
        n += listes(ex, anciennes)
        n += paragraphes(ex)
        n += renvois(ex, anciennes)
    return n


def tout(racine):
    total = 0
    fichiers = 0
    for f in sorted(glob.glob(os.path.join(racine, 'chapitre-*', '*.html'))):
        h = open(f, encoding='utf-8').read()
        if 'class="exercice' not in h:
            continue
        soup = BeautifulSoup(h, 'html.parser')
        k = traiter(soup)
        if k:
            open(f, 'w', encoding='utf-8').write(str(soup))
            total += k
            fichiers += 1
    print(total, 'étiquettes de numérotation des exercices,', fichiers, 'fichiers')
    return total


if __name__ == '__main__':
    tout(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')))

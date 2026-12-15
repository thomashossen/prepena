"""Dernière passe sur les pages produites : la ponctuation ne doit jamais se retrouver seule en début de ligne.

Une formule KaTeX en ligne est faite de boîtes (span.base) entre lesquelles le navigateur peut passer à la ligne.
La virgule, le point, le point-virgule ou la parenthèse fermante qui suivent la formule sont donc logés dans la
dernière boîte (et la parenthèse ou le guillemet ouvrants dans la première) : ils restent solidaires du symbole
voisin, tandis que la formule garde ses coupures possibles après les signes =, +, etc.
Les anciennes enveloppes span.colle (white-space: nowrap sur toute la formule), qui empêchaient toute coupure et
produisaient des lignes justifiées très lâches, sont supprimées.
"""
import os, re, sys, glob
from bs4 import BeautifulSoup, NavigableString

ESP = '   '
# ponctuation qui suit : signes simples, éventuellement précédés d'une espace insécable (; : ! ? »)
APRES = re.compile(r'^(?:[' + ESP + r']?[;:!?»]|[,.…)\]’”%]|[' + ESP + r']%)+')
# espace ordinaire avant ; : ! ? » : on la rend insécable et on colle
APRES_ESP = re.compile(r'^ ([;:!?»])')
AVANT = re.compile(r'(?:[(\[“]|«[' + ESP + r']?)$')


def _boites(k):
    h = k.find('span', class_='katex-html', recursive=False) or k.find('span', class_='katex-html')
    if h is None:
        return None, None
    bs = h.find_all('span', class_='base', recursive=False)
    return (bs[0], bs[-1]) if bs else (None, None)


def _ponct(soup, txt):
    sp = soup.new_tag('span')
    sp['class'] = ['ponct']
    sp.string = txt
    return sp


def coller(soup):
    n = 0
    for c in soup.select('span.colle'):
        c.unwrap()
    for k in soup.select('span.katex'):
        if k.find_parent(class_=('katex-display', 'math-bloc')) is not None or k.find_parent('span', class_='katex') is not None:
            continue
        prem, dern = _boites(k)
        if dern is None:
            continue
        # ponctuation qui suit
        s = k.next_sibling
        if isinstance(s, NavigableString) and str(s):
            t = str(s)
            m = APRES_ESP.match(t)
            if m:
                t = ' ' + t[1:]
            m = APRES.match(t)
            if m:
                dern.append(_ponct(soup, m.group(0)))
                reste = t[m.end():]
                if reste:
                    s.replace_with(NavigableString(reste))
                else:
                    s.extract()
                n += 1
        # ponctuation ouvrante qui précède
        s = k.previous_sibling
        if isinstance(s, NavigableString) and str(s):
            t = str(s)
            m = AVANT.search(t)
            if m:
                prem.insert(0, _ponct(soup, m.group(0)))
                reste = t[:m.start()]
                if reste:
                    s.replace_with(NavigableString(reste))
                else:
                    s.extract()
                n += 1
    return n


def traiter_fichier(f):
    h = open(f, encoding='utf-8').read()
    if 'class="katex' not in h:
        return 0
    soup = BeautifulSoup(h, 'html.parser')
    n = coller(soup)
    if n or 'class="colle"' in h:
        open(f, 'w', encoding='utf-8').write(str(soup))
    return n


def tout(racine):
    racine = os.path.abspath(racine)
    total = 0
    fichiers = [f for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True)
                if '/outils/' not in f and '/generateurs/' not in f and '/assets/' not in f]
    for f in fichiers:
        total += traiter_fichier(f)
    print(total, 'signes de ponctuation solidarisés avec leur formule')
    return total


if __name__ == '__main__':
    tout(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

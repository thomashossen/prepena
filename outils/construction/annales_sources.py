"""Appels de sources numérotés (« [3] [6] ») des corrigés copiés depuis le web : chaque appel devient un renvoi précis
vers une liste « Sources citées » numérotée, placée à la fin du corrigé ; les listes intercalées dans le texte disparaissent."""
import re
from bs4 import BeautifulSoup, Tag, NavigableString

LIGNE = re.compile(r'^\s*((?:\[\d+\]\s*)+)(.*)$', re.S)
APPELS = re.compile(r'\s*((?:\[\d+\]\s*)+)')
SEPARATEUR = re.compile(r'(?i)^\s*(références bibliographiques|sources)\b.{0,40}$')


def _texte(el):
    return re.sub(r'\s+', ' ', el.get_text(' ')).strip()


def _lien(h):
    return re.sub(r'(?<!href=")(https?://[^\s<]+)', lambda m: f'<a class="lien-ref" href="{m.group(1).rstrip(".,;)")}">lien</a>', h)


def traiter(s, n_sujet):
    if not re.search(r'\[\d+\]', s['corrige']):
        return 0, 0
    soup = BeautifulSoup(s['corrige'], 'html.parser')
    # appels déjà enveloppés dans un lien vers un fragment de page : on garde le seul texte de l'appel
    for a in soup.find_all('a'):
        if re.fullmatch(r'\s*(?:\[\d+\]\s*)+', a.get_text() or ''):
            a.unwrap()
    soup = BeautifulSoup(str(soup), 'html.parser')
    blocs = [c for c in soup.contents if isinstance(c, Tag)]
    portees, corps, table, en_refs = [], [], {}, False

    def ajoute_ligne(html_ligne, t):
        m = LIGNE.match(t)
        nums = [int(x) for x in re.findall(r'\d+', m.group(1))]
        frag = BeautifulSoup(html_ligne, 'html.parser')
        hrefs = [a.get('href', '') for a in frag.find_all('a') if a.get('href', '').startswith('http')]
        titre = re.sub(r'\s+', ' ', re.sub(r'^\s*(?:\[\d+\]\s*)+', '', frag.get_text(' '))).strip()
        titre = re.sub(r'https?://\S+', '', titre).strip(' .')
        contenu = titre.replace('&', '&amp;').replace('<', '&lt;') + '.'
        if hrefs:
            url = re.sub(r'#:~:text=.*$', '', hrefs[0])
            contenu += f' <a class="lien-ref" href="{url}">lien</a>'
        else:
            url_txt = re.search(r'https?://\S+', frag.get_text(' '))
            if url_txt:
                contenu += f' <a class="lien-ref" href="{re.sub(r"#:~:text=.*$", "", url_txt.group(0)).rstrip(".,;)")}">lien</a>'
        for k in nums:
            table[k] = contenu

    for b in blocs:
        t = _texte(b)
        if b.name == 'p' and LIGNE.match(t) and len(t) < 600 and not re.search(r'\w{3,}\s+\[\d+\]', t[:12]):
            ajoute_ligne(b.decode_contents(), t)
            b.decompose()
            en_refs = True
        elif b.name == 'p' and SEPARATEUR.match(t):
            b.decompose()
            en_refs = True
        else:
            if en_refs:
                portees.append((corps, table))
                corps, table, en_refs = [], {}, False
            corps.append(b)
    # sources déjà extraites par l'import (après un intertitre « Références »)
    restes = []
    for r in s['refs']:
        t = BeautifulSoup(r, 'html.parser').get_text(' ')
        if LIGNE.match(t):
            ajoute_ligne(re.sub(r'^<p>|</p>$', '', r.strip()), t.strip())
        else:
            restes.append(r)
    portees.append((corps, table))
    # numérotation globale, dans l'ordre des premiers appels
    ordre, num_de, sans = [], {}, 0
    precedente = {}
    for corps_, table_ in portees:
        tab = table_ or precedente
        if table_:
            precedente = table_
        for b in corps_:
            for noeud in list(b.find_all(string=True)):
                if not isinstance(noeud, NavigableString) or not APPELS.search(str(noeud)):
                    continue
                morceaux, pos, txt = [], 0, str(noeud)
                for m in APPELS.finditer(txt):
                    morceaux.append(NavigableString(txt[pos:m.start()]))
                    liens = []
                    for k in [int(x) for x in re.findall(r'\d+', m.group(1))]:
                        src = tab.get(k)
                        if src is None:
                            sans += 1
                            continue
                        cle = re.sub(r'\W+', '', BeautifulSoup(src, 'html.parser').get_text()).lower()[:120]
                        if cle not in num_de:
                            ordre.append(src)
                            num_de[cle] = len(ordre)
                        g = num_de[cle]
                        if g not in liens:
                            liens.append(g)
                    if liens:
                        sup = BeautifulSoup('<sup class="appel">' + ', '.join(
                            f'<a href="#src-{n_sujet}-{g}">{g}</a>' for g in liens) + '</sup>', 'html.parser').sup
                        morceaux.append(sup)
                    fin = txt[m.end() - (len(m.group(0)) - len(m.group(0).rstrip())):m.end()]
                    if fin:
                        morceaux.append(NavigableString(fin))
                    pos = m.end()
                morceaux.append(NavigableString(txt[pos:]))
                for mc in morceaux:
                    noeud.insert_before(mc)
                noeud.extract()
    if ordre:
        lis = ''.join(f'<li id="src-{n_sujet}-{i}">{src}</li>' for i, src in enumerate(ordre, 1))
        soup.append(BeautifulSoup(f'<div class="sources-boite"><p class="pb-titre">Sources citées</p><ol>{lis}</ol></div>', 'html.parser'))
    s['corrige'] = str(soup)
    s['refs'] = restes
    return len(ordre), sans

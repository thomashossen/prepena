"""Données de la page « Ma progression » : concours rattachés aux pages, questions de compréhension.

Écrit assets/js/concours-donnees.js (window.PREPENA_CONCOURS) et assets/js/qcm-donnees.js
(window.PREPENA_QCM : adresse de page -> questions, reprises telles qu'elles s'affichent sur la page,
pour le mode « Reprendre mes erreurs »). Appelé en fin de construction, une fois les pages écrites.
"""
import json, os, re, glob
from bs4 import BeautifulSoup
from concours import CONCOURS


def _pages(base):
    s = open(os.path.join(base, 'assets/js/site-donnees.js'), encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])['pages']


def _etendre(prefixes, ids):
    out = []
    for p in prefixes:
        trouves = [i for i in ids if i == p or i.startswith(p + '.')]
        if not trouves:
            raise ValueError(f'concours : aucun page pour le préfixe {p}')
        out += [i for i in trouves if i not in out]
    return out


def concours_js(base):
    pages = _pages(base)
    ids = [p['i'] for p in pages]
    data = []
    for c in CONCOURS:
        d = {k: c[k] for k in ('id', 'nom', 'court', 'cat', 'org', 'epreuve', 'duree', 'coeff', 'ref', 'annales')}
        d['methode'] = _etendre(c['methode'], ids)
        d['themes'] = []
        for titre, prefixes, etat, note in c['themes']:
            d['themes'].append({'t': titre, 'p': _etendre(prefixes, ids), 'e': etat, 'n': note})
        data.append(d)
    js = 'window.PREPENA_CONCOURS=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(base, 'assets/js/concours-donnees.js'), 'w', encoding='utf-8').write(js)
    return len(data)


def _interieur(tag):
    return ''.join(str(x) for x in tag.contents)


def qcm_js(base):
    pages = _pages(base)
    out, n = {}, 0
    for p in pages:
        f = os.path.join(base, p['u'])
        if not os.path.exists(f):
            continue
        s = open(f, encoding='utf-8').read()
        i = s.find('<section class="comprehension"')
        if i < 0:
            continue
        j = s.find('</section>', i)
        soup = BeautifulSoup(s[i:j + 10], 'html.parser')
        qs = []
        for q in soup.select('div.qcm'):
            qq = q.select_one('p.qq')
            num = qq.select_one('span.qn')
            if num:
                num.decompose()
            item = {'q': _interieur(qq).strip(),
                    'o': [_interieur(b).strip() for b in q.select('button.qopt')],
                    'ok': q.get('data-ok', '0'),
                    'e': _interieur(q.select_one('div.qexp')).strip() if q.select_one('div.qexp') else ''}
            if 'multi' in (q.get('class') or []):
                item['m'] = 1
            qs.append(item)
        if qs:
            out[p['u']] = qs
            n += len(qs)
    js = 'window.PREPENA_QCM=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(base, 'assets/js/qcm-donnees.js'), 'w', encoding='utf-8').write(js)
    return len(out), n


def tout(base):
    nc = concours_js(base)
    np_, nq = qcm_js(base)
    print(nc, 'concours rattachés aux pages ;', nq, 'questions de compréhension reprises pour « Ma progression » (', np_, 'pages )')


if __name__ == '__main__':
    tout(os.path.normpath(os.path.join(os.path.dirname(__file__), '..', '..')))

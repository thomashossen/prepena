# -*- coding: utf-8 -*-
"""Découpe d'une page HTML construite en unités de traduction.

Une unité est une suite de nœuds « en ligne » (texte, gras, italique, liens, formules) à l'intérieur d'un bloc.
Elle est masquée : une formule, une citation ou un élément sans lettres devient {1}, {2}… ; une balise sans attribut
reste <b>, <i>, <sup>, <sub> ; une balise à attributs devient <1>…</1>. La clef de l'unité est l'empreinte du texte
masqué, si bien qu'une unité inchangée garde sa traduction d'une construction à l'autre."""
import hashlib
import html as _html
import re

from lxml import etree
from lxml import html as LH

EN_LIGNE = {'a', 'strong', 'em', 'b', 'i', 'sup', 'sub', 'span', 'code', 'abbr', 'small', 'br', 'mark', 'u', 'q', 'cite',
            'time', 's', 'kbd', 'var', 'img', 'wbr'}
IGNORES = {'script', 'style', 'svg', 'math', 'template', 'noscript', 'iframe', 'canvas', 'input', 'link', 'meta', 'hr'}
SIMPLES = {'em': 'i', 'strong': 'b', 'i': 'i', 'b': 'b', 'sup': 'sup', 'sub': 'sub'}
ATTRS = ('title', 'aria-label', 'placeholder', 'alt', 'data-titre', 'data-sous')
LETTRES = re.compile(r'[A-Za-zÀ-ÖØ-öø-ÿŒœ]')
NUMERO = re.compile(r'^\d(?:\.\d+)+\.?$|^\d+[.)]?$')
BLANCS = re.compile(r'[ \t\r\n\xa0\u202f\u2009]+')


def classes(e):
    return (e.get('class') or '').split()


def est_bloc(e):
    """Un élément est un bloc si sa balise n'est pas en ligne, ou s'il contient un bloc."""
    if e.tag not in EN_LIGNE:
        return True
    if 'katex' in classes(e):
        return False
    for d in e.iterdescendants():
        if isinstance(d.tag, str) and d.tag not in EN_LIGNE and d.tag not in ('svg',) and d.getparent().tag != 'svg' \
                and not _dans_svg(d, e):
            return True
    return False


def _dans_svg(d, haut):
    p = d
    while p is not None and p is not haut:
        if p.tag == 'svg' or 'katex' in classes(p):          # le MathML d'une formule n'est pas un bloc
            return True
        p = p.getparent()
    return False


def atomique(e):
    """Élément remplacé d'un seul tenant : formule, citation, image, ou élément sans lettres."""
    c = classes(e)
    if 'katex' in c or 'katex-display' in c or 'cite' in c or e.tag in ('br', 'img', 'wbr', 'code'):
        return True
    return not LETTRES.search(''.join(e.itertext()))


def texte_brut(e):
    if 'katex' in classes(e):                       # la version MathML double le texte de la formule
        h = [x for x in e.iter('span') if 'katex-html' in classes(x)]
        if h:
            e = h[0]
    return BLANCS.sub(' ', ''.join(e.itertext())).strip()


class Unite:
    __slots__ = ('parent', 'debut', 'fin', 'masque', 'atomes', 'balises', 'genre', 'attr', 'apercu', 'lead', 'tail')

    def __init__(self, **k):
        for n in self.__slots__:
            setattr(self, n, k.get(n))

    def normaliser(self):
        """Un numéro de section isolé en tête (« {1} Titre ») est mis à part : le titre a la même clef partout."""
        self.lead = ''
        if self.atomes and self.masque.startswith('{1}') and NUMERO.match(texte_brut(self.atomes[0])) \
                and LETTRES.search(re.sub(r'</?\w+>|\{\d+\}', '', self.masque[3:])):
            self.lead = '{1} ' if self.masque[3:4] == ' ' else '{1}'
            dec = lambda m: '{%d%s' % (int(m.group(1)) - 1, m.group(2))
            self.masque = re.sub(r'\{(\d+)(\})', dec, self.masque[len(self.lead):])
            self.apercu = re.sub(r'\{(\d+)([=}])', dec, re.sub(r'^\{1=[^}]*\}\s*', '', self.apercu))
        # numéro de section isolé en fin d'unité (lien du glossaire vers le cours)
        self.tail = ''
        m = re.search(r'(?<=[.!?…»)])\s*\{(\d+)\}$', self.masque)
        n = len(self.atomes or [])
        if m and not self.lead and n and int(m.group(1)) == n and NUMERO.match(texte_brut(self.atomes[-1])):
            self.tail = m.group(0)
            self.masque = self.masque[:m.start()]
            self.apercu = re.sub(r'\s*\{%d=[^}]*\}$' % n, '', self.apercu)
        return self


def empreinte(masque):
    masque = masque.replace("'", '’')   # une même unité, quelle que soit l'apostrophe du français
    return hashlib.sha1(masque.encode('utf8')).hexdigest()[:10]


def _echappe(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def masquer(noeuds):
    """noeuds : liste de chaînes et d'éléments en ligne. Renvoie (masque, aperçu, atomes, balises)."""
    atomes, balises = [], []
    m, a = [], []

    def txt(t):
        if t:
            t = _echappe(BLANCS.sub(' ', t))
            m.append(t)
            a.append(t)

    def rec(e):
        if not isinstance(e.tag, str):
            return
        if atomique(e):
            atomes.append(e)
            k = len(atomes)
            m.append('{%d}' % k)
            v = texte_brut(e)
            a.append('{%d}' % k if not v or e.tag in ('br', 'img', 'wbr') else '{%d=%s}' % (k, v[:60]))
            return
        if e.tag in SIMPLES and not e.attrib:
            o, f = '<%s>' % SIMPLES[e.tag], '</%s>' % SIMPLES[e.tag]
        else:
            balises.append(e)
            k = len(balises)
            o, f = '<%d>' % k, '</%d>' % k
        m.append(o)
        a.append(o)
        txt(e.text)
        for c in e:
            rec(c)
            txt(c.tail)
        m.append(f)
        a.append(f)

    for n in noeuds:
        if isinstance(n, str):
            txt(n)
        else:
            rec(n)
    f = lambda l: BLANCS.sub(' ', ''.join(l)).strip()
    return f(m), f(a), atomes, balises


def _lettres_directes(noeuds):
    return any(isinstance(n, str) and LETTRES.search(n) for n in noeuds)


def _unites_de(e, sortie):
    """Parcourt un bloc et découpe son contenu en suites en ligne."""
    suite, debut = [], 0

    def clore(fin):
        nonlocal suite
        s, suite = suite, []
        if not s:
            return
        elts = [n for n in s if not isinstance(n, str)]
        if not any(LETTRES.search(n if isinstance(n, str) else ''.join(x for x in n.itertext())) for n in s):
            return
        avec = [x for x in elts if isinstance(x.tag, str) and not atomique(x)]
        if not _lettres_directes(s):
            if not avec:
                return            # formules et citations seules : traitement automatique
            if len(avec) == 1 or True:
                for x in avec:    # un ou plusieurs éléments côte à côte : chacun est traité séparément
                    _unites_de(x, sortie)
                return
        m, a, at, ba = masquer(s)
        sortie.append(Unite(parent=e, debut=debut, fin=fin, masque=m, apercu=a, atomes=at, balises=ba, genre='texte'))

    if e.text:
        suite.append(e.text)
    enfants = list(e)
    for i, c in enumerate(enfants):
        if not isinstance(c.tag, str) or c.tag in IGNORES:
            if c.tag == 'svg' or not isinstance(c.tag, str) or c.tag in IGNORES:
                clore(i)
                if c.tag == 'svg':
                    _svg(c, sortie)
                debut = i + 1
        elif est_bloc(c):
            clore(i)
            _unites_de(c, sortie)
            debut = i + 1
        else:
            suite.append(c)
        if c.tail:
            suite.append(c.tail)
    clore(len(enfants))


def _svg(s, sortie):
    for t in s.iter('text', 'title', 'desc'):
        ts = [x for x in t.iter('tspan')]
        if ts:
            for x in ts:
                if x.text and LETTRES.search(x.text) and len(BLANCS.sub(' ', x.text).strip()) > 1:
                    sortie.append(Unite(parent=x, debut=0, fin=0, genre='simple', masque=_echappe(BLANCS.sub(' ', x.text).strip()),
                                        apercu=_echappe(BLANCS.sub(' ', x.text).strip()), atomes=[], balises=[]))
        elif t.text and LETTRES.search(t.text) and len(BLANCS.sub(' ', t.text).strip()) > 1:
            v = _echappe(BLANCS.sub(' ', t.text).strip())
            sortie.append(Unite(parent=t, debut=0, fin=0, genre='simple', masque=v, apercu=v, atomes=[], balises=[]))


def est_biblio(e):
    c = classes(e)
    return 'tf-l' in c or 'biblio' in c or 'ann-biblio' in c or 'biblio-liste' in c


def lire(chemin_ou_texte, texte=False):
    s = chemin_ou_texte if texte else open(chemin_ou_texte, encoding='utf8').read()
    return LH.document_fromstring(s, parser=LH.HTMLParser(encoding='utf8') if isinstance(s, bytes) else None)


def unites(racine):
    """Toutes les unités d'une page, bibliographies exclues (traitées par règles)."""
    sortie = []
    exclus = [e for e in racine.iter() if isinstance(e.tag, str) and est_biblio(e)]
    pos = []
    for e in exclus:            # retirées pendant le parcours, puis remises
        p = e.getparent()
        if p is None or any(x in exclus for x in e.iterancestors()):
            continue
        r = etree.Element('hr')
        r.tail, e.tail = e.tail, None
        p.replace(e, r)
        pos.append((r, e))
    t = racine.find('.//title')
    if t is not None and t.text:
        v = _echappe(BLANCS.sub(' ', t.text).strip())
        sortie.append(Unite(parent=t, debut=0, fin=0, genre='simple', masque=v, apercu=v, atomes=[], balises=[]))
    for m in racine.xpath('//meta[@name="description"]'):
        v = _echappe(BLANCS.sub(' ', m.get('content') or '').strip())
        if v:
            sortie.append(Unite(parent=m, attr='content', genre='attr', masque=v, apercu=v, atomes=[], balises=[]))
    corps = racine.find('.//body')
    _unites_de(corps, sortie)
    for e in corps.iter():
        if not isinstance(e.tag, str):
            continue
        for a in ATTRS:
            v = e.get(a)
            if v and LETTRES.search(v):
                v = _echappe(BLANCS.sub(' ', v).strip())
                sortie.append(Unite(parent=e, attr=a, genre='attr', masque=v, apercu=v, atomes=[], balises=[]))
    for r, e in pos:
        e.tail, r.tail = r.tail, None
        r.getparent().replace(r, e)
    for u in sortie:
        u.normaliser()
    return sortie, [e for _, e in pos]

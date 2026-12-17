"""Reprise des corrigés d'annales (étape 4 ter, demande de l'auteur du 16 décembre 2026, 21 h 49).

Chaque corrigé repris remplace entièrement celui de l'import : longueur faisable dans le temps de
l'épreuve, chiffres actualisés et sourcés, références dans les phrases (APA) et bibliographie du corrigé.
Format IFP : deux paragraphes, une vingtaine de lignes manuscrites (environ 200 à 240 mots).

REPRISE : clef = « concours|titre normalisé » (les sujets repris d'une année sur l'autre au même concours
partagent ainsi leur corrigé), ou identifiant « id#n » pour un corrigé propre à une épreuve.
Valeur : dict(p=[paragraphes], refs=[clefs de la bibliographie du cours ou notices HTML]).
Appliqué par annales.ecrire après la lecture de epreuves.json.
"""
import os, re, unicodedata

ICI = os.path.dirname(os.path.abspath(__file__))
REPRISE = {}
_BIB = None


def norm(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


def _bib():
    global _BIB
    if _BIB is None:
        import biblio, corrections_bib
        _BIB = biblio.Biblio(os.path.join('/home/claude/src/ena/ENA', 'ref.bib'))
        corrections_bib.appliquer(_BIB)
    return _BIB


def typo(t):
    """Espaces insécables de la typographie française, comme dans les corrigés importés."""
    t = re.sub(r'\s+([:;?!%»])', '\xa0\\1', t)
    t = re.sub(r'«\s+', '«\xa0', t)
    return t


def _ref(r):
    b = _bib()
    if r in b.ent:
        return b.notice(r)
    return r


def ajouter(titre, paragraphes, refs=(), cle=None, concours='ifp'):
    """Le corrigé vaut pour les sujets de ce titre au concours indiqué (les formats diffèrent d'un concours à l'autre)."""
    REPRISE[cle or f'{concours}|{norm(titre)}'] = dict(p=list(paragraphes), refs=list(refs))


def _anciennes_refs(d):
    """Références des corrigés importés, avant reprise : un corrigé repris peut en réutiliser une en
    la désignant par « @fragment » (fragment de sa notice), lorsqu'elle n'est pas dans ref.bib."""
    return [r for e in d['epreuves'] for s in e['sujets'] for r in s.get('refs', [])]


def _resoudre(x, anciennes):
    if x.startswith('@'):
        motif = x[1:]
        for r in anciennes:
            if motif in r:
                return re.sub(r'^\s*<p>(.*)</p>\s*$', r'\1', r, flags=re.S)
        raise KeyError(f'référence introuvable dans les corrigés importés : {motif}')
    return _ref(x)


def appliquer(d):
    n = 0
    anciennes = _anciennes_refs(d)
    for e in d['epreuves']:
        for s in e['sujets']:
            r = REPRISE.get(f"{e['id']}#{s['n']}") or REPRISE.get(f"{e['concours']}|{norm(s['titre'])}")
            if not r:
                continue
            s['corrige'] = ''.join(f'<p>{typo(p)}</p>' for p in r['p'])
            s['refs'] = [_resoudre(x, anciennes) for x in r['refs']]
            s['plan'] = []
            s['repris'] = True
            n += 1
    return n


import annales_reprise_ifp  # noqa: E402,F401  (remplit REPRISE)
import annales_reprise_cfp  # noqa: E402,F401
import annales_reprise_police  # noqa: E402,F401

"""Renforcement des corrigés repris (lot C3, demande de l'auteur du 18/12/2026) : davantage de chiffres
sourcés et de références dans chaque paragraphe, à longueur à peu près constante.

R(clef, ancien, nouveau, refs) remplace, dans les paragraphes du corrigé repris « clef » (clef de REPRISE),
le passage exact « ancien » par « nouveau », et ajoute les références « refs » (clefs de ref.bib ou notices)
à sa bibliographie. Un passage introuvable arrête la construction : rien n'est remplacé en silence."""
from annales_reprise import REPRISE, norm

MODIFS = []
DISSERT = ('an', 'police', 'dgccrf', 'dgccrf-gea', 'dgddi', 'dh', 'inet-ext', 'inet-int', 'ifp', 'cfp')   # dissertations reprises d'un concours à l'autre


class FIN(str):
    """« ancien » d'un ajout en fin de paragraphe : le début du paragraphe visé."""


def A(cle, debut, phrase, refs=()):
    """Ajoute « phrase » à la fin du paragraphe du corrigé « cle » qui commence par « debut »."""
    MODIFS.append((cle, FIN(debut), phrase, list(refs)))


def R(cle, ancien, nouveau, refs=()):
    MODIFS.append((cle, ancien, nouveau, list(refs)))


def RA(prefixes, ancien, nouveau, refs=()):
    """Même remplacement dans tous les corrigés des concours indiqués qui contiennent le passage (corrigés
    repris d'un concours à l'autre) ; au moins un doit le contenir."""
    MODIFS.append((tuple(prefixes), ancien, nouveau, list(refs)))


def k(concours, titre):
    return f'{concours}|{norm(titre)}'


def _contient(p, ancien):
    if not isinstance(p, str):
        return False
    return p.startswith(ancien) if isinstance(ancien, FIN) else ancien in p


def appliquer():
    for cle, ancien, nouveau, refs in list(MODIFS):
        if isinstance(cle, tuple):
            cibles = [c for c in REPRISE if c.startswith(cle) and any(isinstance(p, str) and ancien in p for p in REPRISE[c]['p'])]
            if not cibles:
                raise KeyError(f'renfort : passage introuvable dans {cle} : {ancien[:60]}')
            for c in cibles:
                _un(c, ancien, nouveau, refs)
            continue
        _un(cle, ancien, nouveau, refs)
        # note INSP reprise à l'identique au concours interne de l'INET
        if '#' in cle and cle.startswith('insp-'):
            jumeau = cle.replace('insp-', 'inet-int-', 1)
            if jumeau in REPRISE and any(_contient(p, ancien) or (isinstance(p, str) and nouveau in p) for p in REPRISE[jumeau]['p']):
                _un(jumeau, ancien, nouveau, refs)
        # même sujet repris dans un autre concours avec le même texte (AN, Police, DGCCRF…) : même renfort
        if cle.split('|')[0] in DISSERT:
            for c in REPRISE:
                if c != cle and c.split('|')[0] in DISSERT and \
                        any(_contient(p, ancien) for p in REPRISE[c]['p']):
                    _un(c, ancien, nouveau, refs)
    import renfort_lettres
    renfort_lettres.corriger()
    import renfort_dedup
    renfort_dedup.corriger()
    import renfort_droit   # DGCCRF : un article de droit par paragraphe (19/12/2026)
    renfort_droit.corriger()
    import renfort_libelles   # libellés d'auteur alignés sur la bibliographie (19/12/2026)
    renfort_libelles.corriger()
    return len(MODIFS)


def _un(cle, ancien, nouveau, refs):
    if True:
        r = REPRISE[cle]
        if any(isinstance(p, str) and nouveau in p for p in r['p']):
            return   # déjà renforcé (propagation depuis un autre concours)
        trouve = False
        for i, p in enumerate(r['p']):
            if isinstance(ancien, FIN):
                if isinstance(p, str) and p.startswith(ancien):
                    r['p'][i] = p.rstrip() + ' ' + nouveau
                    trouve = True
                    break
            elif isinstance(p, str) and ancien in p:
                r['p'][i] = p.replace(ancien, nouveau, 1)
                trouve = True
                break
        if not trouve and any(isinstance(p, str) and nouveau in p for p in r['p']):
            return   # déjà renforcé par propagation depuis un autre concours
        if not trouve:
            raise KeyError(f'renfort : passage introuvable dans {cle} : {ancien[:60]}')
        for x in refs:
            base = x.split('@')[0]
            if '@' in x and base in r['refs']:
                r['refs'][r['refs'].index(base)] = x   # même auteur et même année : lettre APA (2026a, 2026b)
            elif x not in r['refs']:
                r['refs'].append(x)


import renfort_ifp  # noqa: E402,F401
import renfort_cfp  # noqa: E402,F401
import renfort_police  # noqa: E402,F401
import renfort_an  # noqa: E402,F401
import renfort_dgccrf  # noqa: E402,F401
import renfort_dgddi_dh  # noqa: E402,F401
import renfort_notes  # noqa: E402,F401
import renfort_ifp_police2  # noqa: E402,F401
import renfort_final  # noqa: E402,F401

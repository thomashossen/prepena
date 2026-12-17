"""Mise en œuvre de l'audit de couverture des programmes (17 décembre 2026) : sections, sous-sections, pages et
parties nouvelles, greffées sur l'arbre du cours sans modifier le fichier LaTeX de l'auteur.

SECTIONS : (numéro de chapitre, titre, introduction, [sous-sections]) ; chaque sous-section est un triplet
    (titre, introduction, [pages]) et chaque page un triplet (titre, introduction, [(titre de partie, texte)]).
    Les nouvelles sections, sous-sections et pages prennent des numéros libres à la suite des existants : aucune
    adresse de page existante ne change.
SOUS : (id de section, sous-section) ; PAGES : (id de sous-section, page).
PARTIES : (id de page, titre, texte), appliquées après les passes d'enrichissement : la partie est insérée avant
    la partie « Points à retenir » si elle existe ; sinon, elle est ajoutée en fin de page et le bloc « À retenir »
    est déplacé à la fin de la nouvelle partie.
RET_AJOUT : {id de page : phrases}, ajoutées à la fin du bloc « À retenir » de la page.
INS, FIN : propositions et focus insérés dans des pages existantes (mêmes conventions qu'enrichir_cours).
"""
import re

import audit_55a
import audit_55b
import audit_55c

SECTIONS = [
    ('5', "Les finances publiques", audit_55a.INTRO_55, [audit_55a.SOUS_551, audit_55b.SOUS_552, audit_55c.SOUS_553]),
]
SOUS = []
PAGES = []
PARTIES = []
RET_AJOUT = {}
INS, FIN = [], []

for _nom in ('audit_complements',):
    try:
        _m = __import__(_nom)
    except ModuleNotFoundError:
        continue
    SECTIONS += getattr(_m, 'SECTIONS', [])
    SOUS += getattr(_m, 'SOUS', [])
    PAGES += getattr(_m, 'PAGES', [])
    PARTIES += getattr(_m, 'PARTIES', [])
    RET_AJOUT.update(getattr(_m, 'RET_AJOUT', {}))
    INS += getattr(_m, 'INS', [])
    FIN += getattr(_m, 'FIN', [])

_RET = re.compile(r'\\begin\{retenir\}.*?\\end\{retenir\}', re.S)


def _bloc(texte):
    return '\n' + texte.strip('\n') + '\n'


def _nouvelle_page(pid, page):
    titre, intro, parties = page
    return {'titre': titre, 'intro': _bloc(intro), 'parties': [[t, _bloc(x)] for t, x in parties], 'label': None, 'id': pid}


def _nouvelle_sous(suid, sous_, pages):
    titre, intro, pages_ = sous_
    su = {'titre': titre, 'intro': _bloc(intro), 'pages': [], 'label': None, 'id': suid}
    for k, p in enumerate(pages_, 1):
        su['pages'].append(_nouvelle_page(f'{suid}.{k}', p))
        pages[f'{suid}.{k}'] = su['pages'][-1]
    return su


def structure(arbres, pages, sous, sections):
    """Greffe les sections, sous-sections et pages nouvelles et enregistre leurs identifiants."""
    chapitres = {ch['num']: ch for ch in arbres if 'num' in ch}
    for num, titre, intro, sous_liste in SECTIONS:
        ch = chapitres[num]
        sid = f"{num}.{len(ch['sections']) + 1}"
        se = {'titre': titre, 'intro': _bloc(intro), 'sous': [], 'label': None, 'id': sid}
        for j, su_ in enumerate(sous_liste, 1):
            su = _nouvelle_sous(f'{sid}.{j}', su_, pages)
            se['sous'].append(su)
            sous[su['id']] = su
        ch['sections'].append(se)
        sections[sid] = se
    for sid, su_ in SOUS:
        se = sections[sid]
        suid = f"{sid}.{len(se['sous']) + 1}"
        su = _nouvelle_sous(suid, su_, pages)
        se['sous'].append(su)
        sous[suid] = su
    for suid, page in PAGES:
        su = sous[suid]
        pid = f"{suid}.{len(su['pages']) + 1}"
        su['pages'].append(_nouvelle_page(pid, page))
        pages[pid] = su['pages'][-1]


def _retirer_retenir(p):
    """Retire le dernier bloc « À retenir » de la page et le renvoie (None s'il n'y en a pas)."""
    champs = [(p, 'intro')] + [(pa, 1) for pa in p['parties']]
    for c, k in reversed(champs):
        blocs = list(_RET.finditer(c[k]))
        if blocs:
            b = blocs[-1]
            c[k] = c[k][:b.start()].rstrip() + '\n' + c[k][b.end():]
            return b.group(0)
    return None


def apres(pages):
    """Parties, compléments d'« À retenir », propositions et focus dans les pages existantes."""
    for pid, titre, tex in PARTIES:
        p = pages[pid]
        idx = [i for i, pa in enumerate(p['parties']) if re.sub(r'\s+', ' ', pa[0]).strip().lower() == 'points à retenir']
        if idx:
            p['parties'].insert(idx[0], [titre, _bloc(tex)])
        else:
            ret = _retirer_retenir(p)
            p['parties'].append([titre, _bloc(tex)])
            if ret:
                p['parties'][-1][1] = p['parties'][-1][1].rstrip() + '\n\n' + ret + '\n'
    for pid, phrases in RET_AJOUT.items():
        p = pages[pid]
        champs = [(p, 'intro')] + [(pa, 1) for pa in p['parties']]
        for c, k in reversed(champs):
            i = c[k].rfind(r'\end{retenir}')
            if i >= 0:
                c[k] = c[k][:i].rstrip() + ' ' + phrases.strip() + '\n' + c[k][i:]
                break
        else:
            raise SystemExit(f'ajouts_audit : aucun bloc « À retenir » en {pid}')
    if INS or FIN:
        import enrichir_cours
        enrichir_cours._appliquer(pages, [], INS, FIN, {}, 'ajouts_audit')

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

# L'ancienne section 5.5 « Les finances publiques » est devenue une sous-section de 5.3 (fp_534, via audit_complements).
SECTIONS = []
SOUS = []
PAGES = []
PARTIES = []
RET_AJOUT = {}
INS, FIN = [], []
REMPL = []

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
    REMPL += getattr(_m, 'REMPL', [])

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


def _ordre_1311(pages):
    """Page 1.3.1.1 : les deux concours de finances publiques (IFP, CFP) se suivent ; on échange donc la partie IFP
    et la partie AAM (demande de l'auteur, 17 décembre 2026)."""
    parties = pages['1.3.1.1']['parties']
    def rang(debut):
        r = [i for i, pa in enumerate(parties) if pa[0].replace('’', "'").startswith(debut)]
        if len(r) != 1:
            raise SystemExit(f'ajouts_audit : partie introuvable ou ambiguë en 1.3.1.1 : {debut}')
        return r[0]
    i, j = rang("Le concours de l'inspection des Finances publiques"), rang("Le concours d'administrateur des affaires maritimes")
    parties[i], parties[j] = parties[j], parties[i]


def apres(pages):
    """Parties, compléments d'« À retenir », propositions et focus dans les pages existantes."""
    _ordre_1311(pages)
    import methodo_13
    methodo_13.appliquer(pages)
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
    if INS or FIN or REMPL:
        import enrichir_cours
        enrichir_cours._appliquer(pages, REMPL, INS, FIN, {}, 'ajouts_audit')


# Ordre définitif des sous-sections (demande de l'auteur, 17 décembre 2026) : l'économie de la santé, ajoutée en 5.4.5,
# prend la troisième place de la section 5.4, juste après le vieillissement et le modèle de santé, et « Les défis
# contemporains » passe en 5.4.5. Les modules d'enrichissement continuent de viser les numéros de construction ;
# les questions de compréhension et les rubriques des concours visent les numéros définitifs.
# 5.4 : l'économie de la santé (5.4.5 à la construction) est devenue la page 5.4.2.4 ; le mur d'investissement (5.4.4)
# passe avant les défis contemporains (5.4.3), qui restent en dernier comme le voulait l'échange demandé à 7 h 10.
ECHANGES = [('5.4.3', '5.4.4')]


def _renumeroter(noeud, ancien, nouveau):
    if isinstance(noeud, dict):
        v = noeud.get('id')
        if isinstance(v, str) and (v == ancien or v.startswith(ancien + '.')):
            noeud['id'] = nouveau + v[len(ancien):]
        for k, x in noeud.items():
            if k != 'id':
                _renumeroter(x, ancien, nouveau)
    elif isinstance(noeud, list):
        for x in noeud:
            _renumeroter(x, ancien, nouveau)


# Ordre définitif des pages de méthodologie (demande de l'auteur, 17 décembre 2026) : la composition sur dossier
# (1.3.2.5 à la construction) suit la note opérationnelle ; liste des numéros de construction dans l'ordre voulu.
ORDRES_PAGES = {'1.3.2': ['1.3.2.1', '1.3.2.5', '1.3.2.2', '1.3.2.3', '1.3.2.4', '1.3.2.6', '1.3.2.7', '1.3.2.8'],
                # travaux d'inventaire (2.3.1.4 à la construction) avant l'administration des ventes (17 décembre 2026, 21 h 31)
                '2.3.1': ['2.3.1.1', '2.3.1.4', '2.3.1.2', '2.3.1.3']}  # puis inversion de 2.3.1.2 et 2.3.1.3 (22 h 35) : inventaire en 2.3.1.2


def _ordonner_pages(arbres):
    for suid, ordre in ORDRES_PAGES.items():
        su = [s for ch in arbres for se in ch.get('sections', []) for s in se.get('sous', []) if s.get('id') == suid]
        if len(su) != 1:
            raise SystemExit(f'ajouts_audit : sous-section {suid} introuvable')
        pages = su[0]['pages']
        par_id = {p['id']: p for p in pages}
        if sorted(par_id) != sorted(ordre):
            raise SystemExit(f'ajouts_audit : pages de {suid} inattendues : {sorted(par_id)}')
        for k, ancien in enumerate(ordre, 1):
            _renumeroter(par_id[ancien], ancien, f'@@{k}')
        su[0]['pages'] = [par_id[a] for a in ordre]
        for k, p in enumerate(su[0]['pages'], 1):
            _renumeroter(p, f'@@{k}', f'{suid}.{k}')


# Déplacements de sous-sections vers la fin d'une autre section, et titres de sections (demandes de l'auteur,
# 17 décembre 2026) : les composantes de la demande rejoignent la mesure de l'activité.
DEPLACEMENTS = [('5.3.4', '5.1')]
TITRES_SECTIONS = {'5.1': "Mesurer et analyser l'activité économique"}


def _section(arbres, sid):
    se = [s for ch in arbres for s in ch.get('sections', []) if s.get('id') == sid]
    if len(se) != 1:
        raise SystemExit(f'ajouts_audit : section {sid} introuvable')
    return se[0]


def _deplacer(arbres):
    for suid, dest in DEPLACEMENTS:
        src = _section(arbres, suid.rsplit('.', 1)[0])
        cible = _section(arbres, dest)
        i = [k for k, su in enumerate(src['sous']) if su.get('id') == suid]
        if len(i) != 1:
            raise SystemExit(f'ajouts_audit : sous-section {suid} introuvable')
        su = src['sous'].pop(i[0])
        # les sous-sections suivantes de la section de départ remontent d'un rang
        for su2 in src['sous'][i[0]:]:
            ancien = su2['id']
            base, n = ancien.rsplit('.', 1)
            _renumeroter(su2, ancien, f'{base}.{int(n) - 1}')
        _renumeroter(su, suid, f"{dest}.{len(cible['sous']) + 1}")
        cible['sous'].append(su)
    for sid, titre in TITRES_SECTIONS.items():
        _section(arbres, sid)['titre'] = titre
    _ordonner_sous(arbres)
    for sid, (ancien, nouveau) in INTROS_SECTIONS.items():
        se = _section(arbres, sid)
        if se['intro'].count(ancien) != 1:
            raise SystemExit(f'ajouts_audit : introduction de {sid} inattendue')
        se['intro'] = se['intro'].replace(ancien, nouveau)


# L'introduction de 5.3 annonce désormais les finances publiques en tête de section.
INTROS_SECTIONS = {'5.3': (
    "Trois questions distinctes s'enchaînent, qui structurent cette section: l'action publique dispose-t-elle",
    "Quatre questions s'enchaînent, qui structurent cette section: de quels \\textbf{moyens} la puissance publique dispose-t-elle et selon quelles règles les mobilise-t-elle, ce qu'expose l'étude des \\textbf{finances publiques}, du budget de l'État aux finances sociales et locales; l'action publique dispose-t-elle")}


# Ordre définitif des sous-sections (numéros après les déplacements) : les finances publiques ouvrent la section 5.3
# (demande de l'auteur, 17 décembre 2026, 8 h 21).
ORDRES_SOUS = {'5.3': ['5.3.4', '5.3.1', '5.3.2', '5.3.3']}


def _ordonner_sous(arbres):
    for sid, ordre in ORDRES_SOUS.items():
        se = _section(arbres, sid)
        par_id = {su['id']: su for su in se['sous']}
        if sorted(par_id) != sorted(ordre):
            raise SystemExit(f'ajouts_audit : sous-sections de {sid} inattendues : {sorted(par_id)}')
        for k, ancien in enumerate(ordre, 1):
            _renumeroter(par_id[ancien], ancien, f'@@{k}')
        se['sous'] = [par_id[a] for a in ordre]
        for k, su in enumerate(se['sous'], 1):
            _renumeroter(su, f'@@{k}', f'{sid}.{k}')


def reordonner(arbres):
    """Ordonne les pages de méthodologie, échange deux sous-sections d'une même section (positions et numéros
    compris), puis déplace des sous-sections et renomme des sections."""
    _ordonner_pages(arbres)
    for a, b in ECHANGES:
        sid = a.rsplit('.', 1)[0]
        se = [s for ch in arbres for s in ch.get('sections', []) if s.get('id') == sid]
        if len(se) != 1:
            raise SystemExit(f'ajouts_audit : section {sid} introuvable')
        sous = se[0]['sous']
        ia = [i for i, su in enumerate(sous) if su.get('id') == a]
        ib = [i for i, su in enumerate(sous) if su.get('id') == b]
        if len(ia) != 1 or len(ib) != 1:
            raise SystemExit(f'ajouts_audit : sous-sections {a} ou {b} introuvables')
        sa, sb = sous[ia[0]], sous[ib[0]]
        _renumeroter(sa, a, '@@')
        _renumeroter(sb, b, a)
        _renumeroter(sa, '@@', b)
        sous[ia[0]], sous[ib[0]] = sb, sa
    _deplacer(arbres)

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
    """Notice d'une clef de ref.bib ; « clef@a » ajoute la lettre a à l'année (deux références d'un même
    auteur et de la même année dans un corrigé : 2026a, 2026b, comme le veut l'APA)."""
    b = _bib()
    cle, _, lettre = r.partition('@')
    import corrections_bib
    cle = corrections_bib.CLES_FUSIONNEES.get(cle, cle)   # doublons fusionnés (18 décembre 2026)
    if cle in b.ent:
        h = b.notice(cle)
        if lettre:
            h = re.sub(r'\((\d{4})', lambda m: f'({m.group(1)}{lettre}', h, count=1)
        return h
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


ROMAINS = ['I', 'II', 'III', 'IV']


def texte_blocs(blocs):
    """Texte courant d'un corrigé, encadrés de propositions et éléments de langage compris."""
    out = []
    for x in blocs:
        if isinstance(x, str):
            out.append(x)
        elif isinstance(x, dict) and 'prop' in x:
            out += [v for k, v in x['prop'].items() if isinstance(v, str)]
        elif isinstance(x, dict) and 'langage' in x:
            out += list(x['langage'])
        elif isinstance(x, dict) and 'annexe' in x:
            out += list(x.get('points') or []) + list(x.get('lettre') or [])
    return out


def rendre(blocs):
    """Paragraphes (chaînes) et titres ((1, partie), (2, sous-partie), (3, paragraphe titré)),
    numérotés I, II, puis A, B, puis 1, 2 ; encadrés de propositions ({'prop': {...}}),
    calendrier récapitulatif ('CALENDRIER') et éléments de langage ({'langage': [...]}).
    Renvoie le HTML du corrigé et son plan (deux premiers niveaux)."""
    import annales_plans
    h, plan, n1, n2, n3, props = [], [], 0, 0, 0, []
    for b in blocs:
        if isinstance(b, tuple):
            niv, t = b
            if niv == 1:
                n1, n2, n3 = n1 + 1, 0, 0
                lab = ROMAINS[n1 - 1]
            elif niv == 2:
                n2, n3 = n2 + 1, 0
                lab = 'AB'[n2 - 1] if n2 <= 2 else chr(64 + n2)
            else:
                n3 += 1
                lab = str(n3)
            t = typo(t)
            h.append(f'<h{niv + 2} class="c-titre">{lab}. {t}</h{niv + 2}>')
            if niv <= 2:
                plan.append([niv, f'{lab}. {t}'])
        elif isinstance(b, dict) and 'prop' in b:
            p = {k: (typo(v) if isinstance(v, str) else v) for k, v in b['prop'].items()}
            p['n'] = len(props) + 1
            props.append(p)
            meta = ''.join(f'<div><dt>{lab}</dt><dd>{p[c]}</dd></div>'
                           for lab, c in (('Pilote', 'pilote'), ('Échéance', 'echeance'), ('Coût', 'cout')) if p.get(c))
            lang = (f'<p class="pb-langage"><strong>Éléments de langage.</strong> {p["langage"]}</p>'
                    if p.get('langage') else '')
            h.append(f'<div class="prop-boite" id="proposition-{p["n"]}"><p class="pb-titre">'
                     f'<span class="pb-n">Proposition {p["n"]}</span><span class="pb-t">{p["titre"]}</span></p>'
                     f'<p class="pb-mesure">{p["mesure"]}</p><dl class="pb-meta">{meta}</dl>{lang}</div>')
        elif isinstance(b, dict) and 'langage' in b:
            h.append(annales_plans.langage_final([typo(m) for m in b['langage']]))
        elif isinstance(b, dict) and 'annexe' in b:      # annexe demandée par l'énoncé : points-clefs ou lettre
            h.append(f'<h3 class="c-titre c-annexe">{typo(b["annexe"])}</h3>')
            if 'points' in b:
                h.append('<div class="langage-boite annexe-points"><ul>' + ''.join(f'<li>{typo(m)}</li>' for m in b['points']) + '</ul></div>')
            if 'lettre' in b:
                h.append('<div class="lettre-mission">' + ''.join(f'<p>{typo(m)}</p>' for m in b['lettre']) + '</div>')
        elif b == 'CALENDRIER':
            h.append(annales_plans.calendrier(props))
        elif isinstance(b, dict) and 'calendrier' in b:
            h.append(annales_plans.calendrier(props, typo(b['calendrier'])))
        else:
            h.append(f'<p>{typo(b)}</p>')
    return ''.join(h), plan


_REDITE = re.compile(r"(?P<art>\b(?:l’|L’|la |La |le |Le )|)(?P<nom>[A-ZÀ-Ý][\wÀ-ÿ’ -]{3,60}?)(?=(?P<suite>,? [^.!?]{0,40}?\b(?:a|ont|revendique|rendait|réunit)\b))(?P<mil>[^.!?()]*?|[^.!?]*?),? (?:selon|d’après) (?:l’|la |le |les )?(?P=nom) \((?P<an>\d{4}[a-z]?)\)")


def sans_redite(t):
    """« la Commission européenne a infligé …, selon la Commission européenne (2025) » : l'année passe à la première mention."""
    if not isinstance(t, str):
        return t
    phrases = re.split(r'(?<=[.!?])(\s+)(?=[A-ZÀ-Ý])', t)
    for i in range(0, len(phrases), 2):
        m = _REDITE.search(phrases[i])
        if m and m.group('nom') + ' (' not in phrases[i][:m.start('an') - 2 - len(m.group('nom'))]:
            p_ = phrases[i]
            phrases[i] = p_[:m.end('nom')] + f" ({m.group('an')})" + m.group('mil') + p_[m.end():]
    return ''.join(phrases)


def appliquer(d):
    n = 0
    anciennes = _anciennes_refs(d)
    for e in d['epreuves']:
        for s in e['sujets']:
            r = REPRISE.get(f"{e['id']}#{s['n']}") or REPRISE.get(f"{e['concours']}|{norm(s['titre'])}")
            if not r:
                continue
            s['corrige'], s['plan'] = rendre([sans_redite(b) for b in r['p']])
            s['refs'] = [_resoudre(x, anciennes) for x in r['refs']]
            s['repris'] = True
            n += 1
    return n


import annales_reprise_ifp  # noqa: E402,F401  (remplit REPRISE)
import annales_reprise_cfp  # noqa: E402,F401
import annales_reprise_police  # noqa: E402,F401
import annales_reprise_an  # noqa: E402,F401
import annales_reprise_dgccrf  # noqa: E402,F401
import annales_reprise_gestion  # noqa: E402,F401
import annales_reprise_dgddi  # noqa: E402,F401
import annales_reprise_dh  # noqa: E402,F401
import annales_reprise_notes  # noqa: E402,F401
import annales_reprise_aam  # noqa: E402,F401
import annales_reprise_douanes  # noqa: E402,F401
import annales_reprise_questions  # noqa: E402,F401
import annales_reprise_fph
import annales_reprise_inet  # noqa: E402,F401
import annales_reprise_inet_int  # noqa: E402,F401
import annales_reprise_inet_tro  # noqa: E402,F401
import annales_reprise_gea_off  # noqa: E402,F401
import annales_reprise_an_off  # noqa: E402,F401
import annales_reprise_insp_off  # noqa: E402,F401  (INSP, sessions 2024 et 2025)
import annales_insp_cb27  # noqa: E402  (concours blancs INSP n° 14 à 17, 24 décembre 2026)
annales_insp_cb27.corriges(ajouter)
import annales_fph_cb27  # noqa: E402  (concours blancs FPH externe n° 6 à 8 et FPH interne n° 1 à 3, 24 décembre 2026)
annales_fph_cb27.corriges(ajouter)
import annales_aam_cb27  # noqa: E402  (concours blancs Affaires maritimes n° 1 à 3, 24 décembre 2026)
annales_aam_cb27.corriges(ajouter)
import annales_dgddi_cb27  # noqa: E402  (concours blancs DGDDI n° 9 à 11, 24 décembre 2026)
annales_dgddi_cb27.corriges(ajouter)
import annales_inet_cb27  # noqa: E402  (concours blancs INET externe n° 7 à 9, 24 décembre 2026)
annales_inet_cb27.corriges(ajouter)
import annales_inet_int_cb27  # noqa: E402  (concours blancs INET interne n° 7 à 9, 24 décembre 2026)
annales_inet_int_cb27.corriges(ajouter)
import annales_dgccrf_cb27, annales_gea_cb27, annales_an_cb27  # noqa: E402  (DGCCRF, Assemblée nationale et Sénat, 24 décembre 2026)
for _m in (annales_dgccrf_cb27, annales_gea_cb27, annales_an_cb27):
    _m.corriges(ajouter)
import annales_questions_cb27  # noqa: E402  (Police, IFP, CFP, 24 décembre 2026)
annales_questions_cb27.corriges(ajouter)
import annales_renfort  # noqa: E402  (lot C3 : renforcement des corrigés)
annales_renfort.appliquer()
import annales_niveaux  # noqa: E402  (une longueur par épreuve, 22 décembre 2026)
annales_niveaux.appliquer()
import annales_commandes  # noqa: E402  (rappel de la commande en tête des notes opérationnelles)
annales_commandes.appliquer(REPRISE)
import annales_partie2  # noqa: E402  (partie II des notes INSP, récapitulatifs retirés, 24 décembre 2026)
annales_partie2.appliquer(REPRISE)

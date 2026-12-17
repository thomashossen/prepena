"""Restructuration éditoriale des corrigés d'annales.

Règle du site : tout corrigé rédigé suit un plan en deux parties (I, II) et deux sous-parties (A, B) ;
les notes opérationnelles (INSP, INET interne) ajoutent deux sous-sous-parties (1, 2) et présentent
des propositions numérotées, chacune avec son pilote, son échéance, son coût et son élément de langage,
puis un calendrier de mise en œuvre et des éléments de langage d'ensemble.

Chaque fiche de PLANS (annales_plans_donnees.py) décrit, pour un ou plusieurs identifiants d'épreuve :
- plan : [(niveau, titre, ancre)] ; le titre est inséré devant le premier bloc dont le texte commence par
  l'ancre (comparaison sans accents ni ponctuation) ; les anciens titres sont supprimés ;
- props : [dict(n, ancre, titre, pilote, echeance, ordre, cout, langage, mesure=None, apres=None)] ;
  si l'ancre désigne un paragraphe « Proposition k », il est remplacé par l'encadré ; sinon l'encadré
  est inséré après le bloc désigné par « apres » (ou par l'ancre) ;
- retirer : ancres de blocs à supprimer (intertitres parasites, listes de références déjà reprises) ;
- langage : messages d'ensemble pour l'autorité destinataire ;
- titres : remplacements ponctuels du texte de blocs (ancre → nouveau HTML).
"""
import re, unicodedata
from html import escape as esc
from bs4 import BeautifulSoup, Tag

NB = ' '


def norm(t):
    t = unicodedata.normalize('NFKD', t or '').encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


def roman(n):
    return ['', 'I', 'II', 'III', 'IV', 'V', 'VI'][n]


def _texte(el):
    return re.sub(r'\s+', ' ', el.get_text(' ')).strip()


LABEL = re.compile(r'^\s*(?:[IVX]+|[A-H]|\d+)(?:[.,]\d+)*\s*[.)/–-]?\s+')


def _cles(el):
    t = _texte(el)
    return norm(t), norm(LABEL.sub('', t, count=1))


def _trouver(blocs, ancre, depuis=0, strict=False):
    a = norm(LABEL.sub('', ancre, count=1)) if not re.match(r'(?i)^\s*proposition', ancre) else norm(ancre)
    a_brut = norm(ancre)
    for rng in (range(depuis, len(blocs)), range(0, len(blocs))):
        for i in rng:
            k1, k2 = _cles(blocs[i])
            if k1.startswith(a_brut) or (not strict and k2.startswith(a)):
                return i
    return None


def _mesure_depuis(el):
    """Texte de la mesure à partir d'un paragraphe « Proposition k. … » (sans les mentions reprises dans l'encadré)."""
    h = el.decode_contents()
    h = re.sub(r'^\s*(?:<strong>)?\s*Proposition\s*n?°?\s*\d+\s*[.:–-]?\s*(?:</strong>)?\s*[.:–-]?\s*', '', h)
    h = re.split(LANGAGE, h)[0]
    h = re.split(r'\s*[;,.]\s*(?:mesure|réflexion|étude|action)s?\s+à\s+(?:mettre en œuvre|réaliser|mettre à l’ordre|conduire|engager)', h)[0]
    h = re.split(r'\s*[;,]\s*coût\b', h)[0]
    h = h.strip().rstrip(';,. ')
    # point final : pas de second point après une balise fermante qui suit déjà un point (« 2026.</strong> »)
    h = re.sub(r'[\s;,]+((?:</[a-z]+>)+)$', r'\1', h)
    if re.search(r'[.!?…]\s*(?:</[a-z]+>)*$', h):
        return h
    return h + '.' if h else h


# « Éléments de langage », avec ou sans accent, au singulier ou au pluriel, en gras ou en italique, suivi de « : » ou « . »
# (minuscule seulement suivi de « : », pour ne pas couper une phrase qui mentionne des éléments de langage)
LANGAGE = (r'\s*(?:<(?:strong|em|b|i)>\s*)*(?:[ÉE]l[ée]ments?\s+de\s+langages?|[ée]l[ée]ments?\s+de\s+langages?(?=\s*(?:</[a-z]+>\s*)*:))'
           r'\s*(?:</(?:strong|em|b|i)>\s*)*[:.]?\s*(?:</(?:strong|em|b|i)>\s*)*')


def _phrase(t):
    """Message de langage propre : majuscule initiale, ponctuation finale unique."""
    t = re.sub(r'^[\s:;,.–-]+', '', t.strip())
    t = re.sub(r'[\s;,]+$', '', t)
    t = re.sub(r'\.{2,}$', '.', t)
    if t and t[0].islower():
        t = t[0].upper() + t[1:]
    if t and not re.search(r'[.!?…»”]\s*(?:</[a-z]+>)*$', t):
        t += '.'
    return t


def separer_langage(mesure_html):
    """Sépare de la mesure les éléments de langage restés dans son texte. Renvoie (mesure, [messages])."""
    paras = mesure_html.split('</p><p class="pb-mesure">')
    garde, msgs = [], []
    for para in paras:
        morceaux = re.split(LANGAGE, para)
        if len(morceaux) == 1:
            garde.append(para)
            continue
        if re.sub(r'<[^>]+>|\s', '', morceaux[0]):
            garde.append(re.sub(r'[\s;,]+$', '', morceaux[0]).rstrip())
        msgs += [_phrase(m) for m in morceaux[1:] if re.sub(r'<[^>]+>|\s|[.:;,]', '', m)]
    garde = [g if re.search(r'[.!?…»]\s*(?:</[a-z]+>)*$', g) else g + '.' for g in garde if g]
    return '</p><p class="pb-mesure">'.join(garde), msgs


def encadre_prop(p, mesure_html):
    mesure_html, extra = separer_langage(mesure_html)
    if p.get('langage') and p.get('langage_brut') and '<ul' not in p['langage'] and '<ol' not in p['langage']:
        p = dict(p, langage=_phrase(p['langage']))
    if extra and not p.get('langage'):
        p = dict(p, langage=extra[0], langage_brut=True)
        extra = extra[1:]
    meta = []
    for lab, cle in (('Pilote', 'pilote'), ('Échéance', 'echeance'), ('Coût', 'cout')):
        if p.get(cle):
            meta.append(f'<div><dt>{lab}</dt><dd>{p[cle]}</dd></div>')
    if p.get('langage'):
        l_ = p['langage']
        l_ = l_ if ('«' in l_ or '“' in l_ or p.get('langage_brut')) else f'« {l_} »'
        if extra:
            lis = ''.join(f'<li>{x}</li>' for x in extra)
            lang = f'<div class="pb-langage"><p><strong>Éléments de langage.</strong> {l_}</p><ul>{lis}</ul></div>'
        elif '<ul' in l_ or '<ol' in l_:
            lang = f'<div class="pb-langage"><strong>Éléments de langage.</strong>{l_}</div>'
        else:
            lang = f'<p class="pb-langage"><strong>Éléments de langage.</strong> {l_}</p>'
    else:
        lang = ''
    return (f'<div class="prop-boite" id="proposition-{p["n"]}"><p class="pb-titre"><span class="pb-n">Proposition {p["n"]}</span>'
            f'<span class="pb-t">{p["titre"]}</span></p>'
            f'<p class="pb-mesure">{mesure_html}</p><dl class="pb-meta">{"".join(meta)}</dl>{lang}</div>')


def calendrier(props, titre='Calendrier de mise en œuvre'):
    lignes = ''.join(f'<tr><td class="cal-q">{p["echeance"]}</td><td><a href="#proposition-{p["n"]}">Proposition {p["n"]}</a>{NB}: {p["titre"]}</td>'
                     f'<td>{p.get("pilote", "")}</td></tr>'
                     for p in sorted(props, key=lambda x: (x.get('ordre', 99), x['n'])))
    return (f'<div class="cal-boite"><p class="pb-titre">{titre}</p><div class="tableau"><table>'
            '<thead><tr><th>Échéance</th><th>Mesure</th><th>Pilote</th></tr></thead>'
            f'<tbody>{lignes}</tbody></table></div></div>')


def langage_final(msgs):
    lis = ''.join(f'<li>{m}</li>' for m in msgs)
    return f'<div class="langage-boite"><p class="pb-titre">Éléments de langage</p><ul>{lis}</ul></div>'


def appliquer(html, fiche):
    for motif_, rempl_ in fiche.get('corrections_re', []):
        html = re.sub(motif_, rempl_, html)
    for a_, b_ in fiche.get('corrections', []):
        typo_ = re.sub(r' ([%;:!?»])', '\u00a0\\1', a_).replace('« ', '«\u00a0')
        for v in (a_, typo_, a_.replace("'", '’'), typo_.replace("'", '’')):
            if v in html:
                html = html.replace(v, b_)
                break
        else:
            cle_ = a_[3:22] if a_[:1].isdigit() else a_[:20]
            j_ = html.find(cle_.replace("'", '’'))
            print('CORRECTION introuvable :', a_[:60], '| contexte :', repr(html[max(0, j_ - 40):j_ + 120]) if j_ >= 0 else '-')
    soup = BeautifulSoup(html, 'html.parser')
    blocs = [c for c in soup.contents if isinstance(c, Tag)]
    avert = []
    refs_extra = []
    # 0. notes de bas de page égarées dans le texte (conversion PDF), blocs à motif
    for motif in fiche.get('retirer_motif', []):
        for b in list(blocs):
            if re.match(motif, _texte(b)):
                b.decompose()
                blocs.remove(b)
    # 0 bis. références placées dans le corps, à partir d'un bloc donné jusqu'à la fin
    if fiche.get('refs_depuis'):
        i = _trouver(blocs, fiche['refs_depuis'])
        if i is None:
            avert.append('refs_depuis')
        else:
            for b in blocs[i:]:
                items = b.find_all('li') if b.name in ('ul', 'ol') else [b]
                for it in items:
                    t = _texte(it)
                    m_ = re.match(r'(?i)^accessible sur\s*:?\s*(.*)$', t)
                    if m_:
                        url = re.sub(r'\s+', '', m_.group(1))
                        if refs_extra:
                            refs_extra[-1] += ' ' + url
                        else:
                            refs_extra.append('§URL§' + url)
                    elif t:
                        refs_extra.append(it.decode_contents().strip())
                b.decompose()
            blocs = blocs[:i]
    # 0 ter. paragraphe coupé (suite commençant par une minuscule) : on le rattache au précédent
    if fiche.get('recoller'):
        k = 1
        while k < len(blocs):
            b, a = blocs[k], blocs[k - 1]
            tb, ta = _texte(b), _texte(a)
            if b.name == 'p' and a.name == 'p' and tb and re.match(r'^[a-zàâçéèêëîïôûù(]', tb) and not re.search(r'[.!?»]$', ta):
                a.append(' ')
                for c in list(b.contents):
                    a.append(c)
                b.decompose()
                del blocs[k]
                continue
            k += 1
    # 1. remplacements ponctuels
    for ancre, nouveau in fiche.get('titres', {}).items():
        i = _trouver(blocs, ancre.lstrip('?'), strict=bool(LABEL.match(ancre.lstrip('?'))))
        if i is None:
            if not ancre.startswith('?'):
                avert.append('titre ' + ancre)
            continue
        neuf = BeautifulSoup(nouveau, 'html.parser')
        el = next(c for c in neuf.contents if isinstance(c, Tag))
        blocs[i].replace_with(el)
        blocs[i] = el
    # 1 ter. annexe : ses intertitres deviennent de simples intertitres de texte
    if fiche.get('inter_apres'):
        i = _trouver(blocs, fiche['inter_apres'])
        if i is None:
            avert.append('inter_apres')
        else:
            for k in range(i, len(blocs)):
                b = blocs[k]
                if b.name in ('h3', 'h4', 'h5'):
                    t = LABEL.sub('', _texte(b).replace('\u200b', ''), count=1)
                    t = LABEL.sub('', t, count=1) if re.match(r'^\d', t) else t
                    neuf = BeautifulSoup(f'<p class="c-inter">{esc(t)}</p>', 'html.parser').p
                    b.replace_with(neuf)
                    blocs[k] = neuf
    # 1 bis. paragraphes ajoutés (après le bloc désigné)
    for ancre, ajout in fiche.get('ajouts', []):
        i = _trouver(blocs, ancre)
        if i is None:
            avert.append('ajout ' + ancre)
            continue
        neufs = [c for c in BeautifulSoup(ajout, 'html.parser').contents if isinstance(c, Tag)]
        for k, el in enumerate(neufs):
            (blocs[i + k]).insert_after(el)
            blocs.insert(i + k + 1, el)
    # 2. encadrés de propositions
    props = fiche.get('props', [])
    for p in props:
        i = _trouver(blocs, p['ancre'])
        if i is None:
            avert.append('proposition ' + str(p['n']))
            continue
        el = blocs[i]
        est_prop = re.match(r'(?i)^\s*proposition\s*n?°?\s*\d', _texte(el))
        mesure = p.get('mesure') or (_mesure_depuis(el) if est_prop else '')
        if est_prop:
            m_ = re.search(LANGAGE + r'(.*)$', el.decode_contents(), re.S)
            if m_:
                reste_ = m_.group(1).strip()
                if re.sub(r'<[^>]+>|[\s:.]', '', reste_):
                    p = dict(p, langage=reste_, langage_brut=True)
                else:                                   # « Éléments de langage : » en fin de paragraphe, liste à suivre
                    p = dict(p, langage_attente=True)
        # blocs suivants absorbés dans l'encadré : description de la mesure, éléments de langage de la source
        if p.get('suite'):
            supl = []
            for _ in range(p['suite']):
                if i + 1 >= len(blocs):
                    break
                b2 = blocs.pop(i + 1)
                t2 = _texte(b2)
                if re.match(r'(?i)^\s*[ée]l[ée]ments?\s+de\s+langages?', t2):
                    reste = re.sub(r'(?i)^\s*(?:<[^>]+>)*\s*[ée]l[ée]ments?\s+de\s+langages?\s*(?:</[^>]+>)*\s*:?\s*(?:</[^>]+>)*', '', b2.decode_contents()).strip()
                    p = dict(p, langage=reste, langage_brut=True) if reste else dict(p, langage_attente=True)
                elif b2.name in ('ul', 'ol') and p.get('langage_attente'):
                    p = dict(p, langage=str(b2), langage_brut=True, langage_attente=False)
                elif re.search(LANGAGE + r'(?:</[a-z]+>\s*)*$', b2.decode_contents()):
                    avant_ = re.split(LANGAGE, b2.decode_contents())[0].strip()
                    if re.sub(r'<[^>]+>|\s', '', avant_):
                        supl.append(avant_)
                    p = dict(p, langage_attente=True)
                else:
                    supl.append(b2.decode_contents().strip())
                b2.decompose()
            if supl:
                mesure = ' '.join(supl) if p.get('remplacer_mesure') else (mesure + '</p><p class="pb-mesure">' + '</p><p class="pb-mesure">'.join(supl) if mesure else '</p><p class="pb-mesure">'.join(supl))
        boite = BeautifulSoup(encadre_prop(p, mesure), 'html.parser').div
        if est_prop and not p.get('apres'):
            el.replace_with(boite)
            blocs[i] = boite
        else:
            j = _trouver(blocs, p['apres'], i) if p.get('apres') else i
            if j is None:
                avert.append('apres ' + str(p['n']))
                j = i
            blocs[j].insert_after(boite)
            blocs.insert(j + 1, boite)
    # 3. blocs à retirer
    for ancre in fiche.get('retirer', []):
        facultatif = ancre.startswith('?')
        i = _trouver(blocs, ancre.lstrip('?'), strict=bool(LABEL.match(ancre.lstrip('?'))))
        if i is None:
            if not facultatif:
                avert.append('retirer ' + ancre)
            continue
        blocs[i].decompose()
        del blocs[i]
    # 4. plan : suppression des anciens titres, insertion des nouveaux
    plan_html = []
    if fiche.get('plan'):
        ancres = []
        pos = 0
        for niv, titre, ancre in fiche['plan']:
            i = _trouver(blocs, ancre, pos)
            if i is None:
                avert.append('plan ' + ancre)
                continue
            ancres.append((i, niv, titre))
            pos = i
        cibles = {}
        for i, niv, titre in ancres:
            cibles.setdefault(id(blocs[i]), []).append((niv, titre))
        cpt = [0, 0, 0]
        nouveaux = []
        for b in blocs:
            if id(b) in cibles:
                for niv, titre in cibles[id(b)]:
                    cpt[niv - 1] += 1
                    for k in range(niv, 3):
                        cpt[k] = 0
                    lab = roman(cpt[0]) if niv == 1 else chr(64 + cpt[1]) if niv == 2 else str(cpt[2])
                    h = {1: 'h3', 2: 'h4', 3: 'h5'}[niv]
                    t = BeautifulSoup(f'<{h} class="c-titre">{lab}. {titre}</{h}>', 'html.parser').contents[0]
                    if niv <= 2:
                        plan_html.append((niv, f'{lab}. {BeautifulSoup(titre, "html.parser").get_text()}'))
                    b.insert_before(t)
                    nouveaux.append(t)
                if b.name in ('h3', 'h4', 'h5'):
                    b.decompose()
                    continue
            if b.name in ('h3', 'h4', 'h5') and 'c-titre' in (b.get('class') or []):
                b.decompose()
                continue
            nouveaux.append(b)
        blocs = nouveaux
    # 4 bis. blocs retirés après la pose du plan (anciens intertitres servant d'ancres)
    for ancre in fiche.get('retirer_apres', []):
        i = _trouver(blocs, ancre, strict=True)
        if i is None:
            avert.append('retirer_apres ' + ancre)
            continue
        blocs[i].decompose()
        del blocs[i]
    # 5. calendrier et éléments de langage, à la fin du développement
    fin = ''
    if props and fiche.get('calendrier', True):
        fin += calendrier(props)
    if fiche.get('langage'):
        fin += langage_final(fiche['langage'])
    if fin:
        j = _trouver(blocs, fiche['fin_avant'].lstrip('?')) if fiche.get('fin_avant') else None
        if fiche.get('fin_avant') and j is None and not fiche['fin_avant'].startswith('?'):
            avert.append('fin_avant')
        if j is not None:
            blocs[j].insert_before(BeautifulSoup(fin, 'html.parser'))
        else:
            soup.append(BeautifulSoup(fin, 'html.parser'))
    return str(soup), plan_html, avert, refs_extra


def verifier_structure(html, note=False):
    soup = BeautifulSoup(html, 'html.parser')
    arbre = []
    for h in soup.find_all(['h3', 'h4', 'h5']):
        if h.name == 'h3':
            arbre.append([])
        elif h.name == 'h4':
            if not arbre:
                return False
            arbre[-1].append(0)
        elif arbre and arbre[-1]:
            arbre[-1][-1] += 1
    if len(arbre) != 2 or any(len(a) != 2 for a in arbre):
        return False
    ss = [x for a in arbre for x in a]
    return all(x == 2 for x in ss) if note else all(x in (0, 2) for x in ss)

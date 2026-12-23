# -*- coding: utf-8 -*-
"""Auteurs institutionnels écrits en toutes lettres (demande de l'auteur, 23 décembre 2026, 20 h 23).

NOMS donne, pour chaque sigle employé comme auteur, le nom complet et l'article qui le précède dans une phrase. Les noms ont été
vérifiés le 23 décembre 2026 : CESOF (cesof.fr), CLFI (clfi.co.uk), EGF (batiweb.com, fntp.fr), FAIR (finance-fair.org), IREDIC
(univ-droit.fr), AIHR (aihr.com), EMTA (isda.org), STSA (letemps.ch, ge.ch), WEED (weed-online.org), CEPREMAP (cepremap.fr), CEVIPOF
(sciencespo.fr), CDP (cdp.net : le nom Carbon Disclosure Project a été abrégé en CDP). GS1 ne figure pas ici : l'organisme précise
qu'aucun mot ne correspond à ces lettres (support.gs1.org).
Sigles gardés : INSEE, OCDE, FAO, CNUCED, MEDEF, FIPECO, URSSAF, UNICEF, SWIFT, IFRS, ASEAN, WWF, entreprises, médias et écoles."""
import re

L = "l'"
NOMS = {
    # administrations et organismes français
    'ACPR': ('Autorité de contrôle prudentiel et de résolution', L),
    'ADEME': ('Agence de la transition écologique', L),
    'ANACT': ('Agence nationale pour l’amélioration des conditions de travail', L),
    'ANIL': ('Agence nationale pour l’information sur le logement', L),
    'APE': ('Agence des participations de l’État', L),
    'ARCEP': ('Autorité de régulation des communications électroniques, des postes et de la distribution de la presse', L),
    'ARCOM': ('Autorité de régulation de la communication audiovisuelle et numérique', L),
    'ART': ('Autorité de régulation des transports', L),
    'CCSF': ('Comité consultatif du secteur financier', 'le'),
    'CEDEF': ('Centre de documentation Économie-Finances', 'le'),
    'CEPREMAP': ('Centre pour la recherche économique et ses applications', 'le'),
    'CESOF': ('Centre d’études des solidarités familiales et sociales', 'le'),
    'CEVIPOF': ('Centre de recherches politiques de Sciences Po', 'le'),
    'CLEISS': ('Centre des liaisons européennes et internationales de sécurité sociale', 'le'),
    'CNFPT': ('Centre national de la fonction publique territoriale', 'le'),
    'CNIL': ('Commission nationale de l’informatique et des libertés', 'la'),
    'CNIS': ('Conseil national de l’information statistique', 'le'),
    'CPME': ('Confédération des petites et moyennes entreprises', 'la'),
    'CRÉDOC': ('Centre de recherche pour l’étude et l’observation des conditions de vie', 'le'),
    'DARES': ('Direction de l’animation de la recherche, des études et des statistiques', 'la'),
    'DEPP': ('Direction de l’évaluation, de la prospective et de la performance', 'la'),
    'DREES': ('Direction de la recherche, des études, de l’évaluation et des statistiques', 'la'),
    'EGF': ('Entreprises générales de France', 'le syndicat'),
    'FAIR': ('Financer Accompagner Impacter Rassembler', "l'association"),
    'I4CE': ('Institut de l’économie pour le climat', L),
    'IGAS': ('Inspection générale des affaires sociales', L),
    'IGEDD': ('Inspection générale de l’environnement et du développement durable', L),
    'IGPDE': ('Institut de la gestion publique et du développement économique', L),
    'INED': ('Institut national d’études démographiques', L),
    'INRAE': ('Institut national de recherche pour l’agriculture, l’alimentation et l’environnement', L),
    'IREDIC': ('Institut de recherche et d’études en droit de l’information et de la culture', L),
    'OFCE': ('Observatoire français des conjonctures économiques', L),
    'OFGL': ('Observatoire des finances et de la gestion publique locales', L),
    'PIPAME': ('Pôle interministériel de prospective et d’anticipation des mutations économiques', 'le'),
    # institutions européennes et internationales, sous leur nom français officiel
    'AMIS': ('Système d’information sur les marchés agricoles', 'le'),
    'CVCE': ('Centre virtuel de la connaissance sur l’Europe', 'le'),
    'EFRAG': ('Groupe consultatif européen sur l’information financière', 'le'),
    'EIOPA': ('Autorité européenne des assurances et des pensions professionnelles', L),
    'ENISA': ('Agence de l’Union européenne pour la cybersécurité', L),
    'ESMA': ('Autorité européenne des marchés financiers', L),
    'ESRB': ('Comité européen du risque systémique', 'le'),
    'EU-OSHA': ('Agence européenne pour la sécurité et la santé au travail', L),
    'FIDA': ('Fonds international de développement agricole', 'le'),
    'FSB': ('Conseil de stabilité financière', 'le'),
    'ICC': ('Chambre de commerce internationale', 'la'),
    'IOSCO': ('Organisation internationale des commissions de valeurs', L),
    'IRENA': ('Agence internationale pour les énergies renouvelables', L),
    'NGFS': ('Réseau des banques centrales et des superviseurs pour le verdissement du système financier', 'le'),
    'ONUDC': ('Office des Nations unies contre la drogue et le crime', L),
    'STATEC': ('Institut national de la statistique et des études économiques du Grand-Duché de Luxembourg', L),
    # organismes étrangers, sous leur nom d'origine
    'ACT': ('Association of Corporate Treasurers', L),
    'AIHR': ('Academy to Innovate HR', L),
    'BLS': ('U.S. Bureau of Labor Statistics', 'le'),
    'CCAF': ('Cambridge Centre for Alternative Finance', 'le'),
    'CDP': ('Carbon Disclosure Project', 'le'),
    'CFTC': ('U.S. Commodity Futures Trading Commission', 'la'),
    'CISSM': ('Center for International and Security Studies at Maryland', 'le'),
    'CLFI': ('City of London Finance Initiative', 'la'),
    'COSO': ('Committee of Sponsoring Organizations of the Treadway Commission', 'le'),
    'EIA': ('U.S. Energy Information Administration', 'la'),
    'EMTA': ('Emerging Markets Traders Association', L),
    'FIA': ('Futures Industry Association', 'la'),
    'FPA': ('Financial Planning Association', 'la'),
    'GSIA': ('Global Sustainable Investment Alliance', 'la'),
    'IATP': ('Institute for Agriculture and Trade Policy', L),
    'ICMA': ('International Capital Market Association', L),
    'INDEC': ('Instituto Nacional de Estadística y Censos', L),
    'ISDA': ('International Swaps and Derivatives Association', L),
    'ISPE': ('International Society for Pharmaceutical Engineering', L),
    'J-PAL': ('Abdul Latif Jameel Poverty Action Lab', L),
    'NAREIT': ('National Association of Real Estate Investment Trusts', 'la'),
    'PPIC': ('Public Policy Institute of California', 'le'),
    'SDNY': ('Tribunal fédéral du district sud de New York', 'le'),
    'STSA': ('Swiss Trading and Shipping Association', 'la'),
    'SWP': ('Stiftung Wissenschaft und Politik', 'la'),
    'USITC': ('U.S. International Trade Commission', 'la'),
    'WBCSD': ('World Business Council for Sustainable Development', 'le'),
    'WEED': ('World Economy, Ecology & Development', ''),
    'WRI': ('World Resources Institute', 'le'),
}
# autres graphies du même organisme
VARIANTES = {
    'Dares': 'DARES', 'Drees': 'DREES', 'Arcep': 'ARCEP', 'Ademe': 'ADEME', 'Anact': 'ANACT', 'Cnil': 'CNIL', 'Crédoc': 'CRÉDOC',
    'CREDOC': 'CRÉDOC', 'Ined': 'INED', 'Igas': 'IGAS', 'Cevipof': 'CEVIPOF', 'Cepremap': 'CEPREMAP', 'Pipame': 'PIPAME', 'Nareit': 'NAREIT',
    'I4CE, Institute for Climate Economics': 'I4CE', 'Financial Stability Board': 'FSB', 'Financial Stability Board (FSB)': 'FSB',
    'European Securities and Markets Authority': 'ESMA', 'Bureau of Labor Statistics': 'BLS', 'International Chamber of Commerce': 'ICC',
}
LONG = {**{s: n for s, (n, _) in NOMS.items()}, **{v: NOMS[s][0] for v, s in VARIANTES.items()}}
LONG.update({'GS1 AISBL': 'GS1',
             'Agence des participations de l\'État': 'Agence des participations de l’État',
             'European Central Bank': 'Banque centrale européenne', 'European Commission': 'Commission européenne',
             'European Parliament': 'Parlement européen', 'Association Française de la Gestion financière (AFG)': 'Association française de la gestion financière',
             'Direction de la Sécurité sociale': 'Direction de la sécurité sociale', "Agence nationale de l'habitat (Anah)": 'Agence nationale de l’habitat'})
ARTICLES = {n: a for n, a in NOMS.values()}
ARTICLES['Agence nationale de l’habitat'] = L

SIMPLES = ("l'", 'la', 'le', 'les', '')


# Article devant le nom complet, à partir de celui qui précédait le sigle
PREFIXE = r"(?:(?<![\w’'])(?:[dD]e l[’']|[dD]e la |[dD]u |[àÀ] l[’']|[àÀ] la |[aA]u |[lL][’']|[lL]a |[lL]e |[dD]e |[dD][’'])|(?<![\w’'])(?:qu[’']))?"


def prefixe(avant, art, nom):
    """« l' » devant ESRB devient « le » devant Comité européen… : contraction, élision et majuscule comprises."""
    if not avant:
        return ''
    maj = avant[0].isupper()
    a = avant.strip().lower().replace('’', "'")
    if a == "qu'":
        return 'que ' if not re.match('[AEIOUYÉÈH]', nom) else 'qu’'
    if a in ("d'", 'de') and art:
        return avant if a == 'de' or re.match('[AEIOUYÉÈ]', nom) else 'de '
    genre = 'de' if a.startswith('de l') or a in ('du', "d'") else ('a' if a.startswith('à') or a == 'au' else '')
    corps = {"l'": 'l’', 'la': 'la ', 'le': 'le ', 'les': 'les ', '': ''}.get(art)
    if corps is None:
        corps = art.replace("'", '’') + ' '
    if genre == 'de':
        r = {'le ': 'du ', 'les ': 'des '}.get(corps) or ('du ' + corps[3:] if corps.startswith('le ') else 'de ' + corps)
    elif genre == 'a':
        r = {'le ': 'au ', 'les ': 'aux '}.get(corps) or ('au ' + corps[3:] if corps.startswith('le ') else 'à ' + corps)
    else:
        r = corps
    return r[:1].upper() + r[1:] if maj else r


_S = '|'.join(sorted(map(re.escape, [*NOMS, *(v for v in VARIANTES if v.isupper() or v[0].isupper() and ' ' not in v)]), key=len, reverse=True))
R_DEBUT = re.compile(r'^(' + '|'.join(sorted(map(re.escape, LONG), key=len, reverse=True)) + r')(?=\.? \(\d{4})')
R_ECRIT = re.compile(r"(" + PREFIXE + r")(?<![\w(/%#.\-])(" + _S + r")(?=(?: |\u00a0|~|&nbsp;)\((?:19|20)\d\d[a-z]?[,)])")


def developper(t):
    """« selon l'ESRB (2025) » → « selon le Comité européen du risque systémique (2025) » dans un texte rédigé."""
    def f(m):
        s = VARIANTES.get(m.group(2), m.group(2))
        nom, art = NOMS[s]
        p = prefixe(m.group(1), art, nom)
        if not m.group(1) and art not in SIMPLES and not re.search(r'(association|syndicat|et) $', t[:m.start()]):
            p = art.replace("'", '’') + ' '   # « selon FAIR (2026) » : le nom de l'association n'avait pas d'article
        return p + nom
    return R_ECRIT.sub(f, t)


# ---------------------------------------------------------------------------------------------------------------
# Bibliographie
# ---------------------------------------------------------------------------------------------------------------
_CHAMPS = ('institution', 'howpublished', 'publisher', 'note')


def _plat(x):
    return re.sub(r'\s+', ' ', x).replace("\\'", "'").replace("'", '’').strip()


_LONG_PLAT = {_plat(k): v for k, v in LONG.items()}
_FORMES_DE = {}
for _s, (_n, _) in NOMS.items():
    _FORMES_DE.setdefault(_n, [_s]).extend(v for v, s in VARIANTES.items() if s == _s)


def _nom_notice(x):
    """Nom complet d'un auteur institutionnel, ou le nom inchangé."""
    p = _plat(x)
    return _LONG_PLAT.get(p, p if p in ARTICLES else x)


def notices(bib):
    """Auteurs en toutes lettres ; l'éditeur ou l'organisme qui répète l'auteur disparaît, un sigle seul y est développé."""
    n = 0
    for k, e in bib.ent.items():
        a = e.get('author') or ''
        if a.strip() in LONG:
            b = '{' + LONG[a.strip()] + '}'
        elif re.fullmatch(r'\s*[\w-]{2,9}\s*', a) and a.strip() in VARIANTES:
            b = '{' + LONG[a.strip()] + '}'
        else:
            b = re.sub(r'\{([^{}]*)\}', lambda m: '{' + _nom_notice(m.group(1)) + '}', a)
        if b != a:
            e['author'] = b = re.sub(r'(?<!\\)&', r'\\&', b)   # « Ecology & Development »
            n += 1
        auteur = b.strip().strip('{}')
        for c in _CHAMPS:
            v = e.get(c)
            if not isinstance(v, str) or not v:
                continue
            w = v
            for forme in [auteur, *_FORMES_DE.get(auteur, [])] if auteur in _FORMES_DE else []:
                m = re.match(re.escape(forme) + r'(?:\s*[,;]\s*|\s*$)', _plat(w)) if c != 'note' or ';' in w else None
                if m:
                    w = _plat(w)[m.end():]
                    w = w[:1].upper() + w[1:]
                    break
            if c != 'note':
                w = re.sub(r'^(' + _S + r')(?=,|$)', lambda m: LONG[m.group(1)], w)
                w = re.sub(r'(?<= et )(' + _S + r')$', lambda m: LONG[m.group(1)], w)
                w = re.sub(r'(par le |par l’|par la )(' + _S + r')$', lambda m: 'par ' + prefixe(m.group(1)[4:], NOMS[VARIANTES.get(m.group(2), m.group(2))][1], LONG[m.group(2)]) + LONG[m.group(2)], w)
                w = re.sub(r' \((?:CVCE|I4CE|FSB)\)', '', w)
            if w != v:
                e[c] = w
    print('AUTEURS en toutes lettres :', n, 'notices')


# ---------------------------------------------------------------------------------------------------------------
# Pages écrites : article devant un nom cité (« selon l'<ESRB> » devient « selon le <Comité européen…> »)
# ---------------------------------------------------------------------------------------------------------------
_N = '|'.join(sorted(map(lambda x: re.escape(x).replace('\\ ', r'[ \u00a0]').replace('\\&', '(?:&amp;|&)'), ARTICLES), key=len, reverse=True))
R_LIEN = re.compile(r"(" + PREFIXE + r")(<a class=\\?\"cite\\?\"[^>]*>)(" + _N + r")(?=[ \u00a0]\(|[ \u00a0]et[ \u00a0])")


BLOC = re.compile(r'</?(?:p|h\d|li|div|td|th|section|details|summary|figcaption|blockquote|br)\b[^>]*>')


def articles_liens(h):
    def f(m):
        nom = m.group(3).replace('\u00a0', ' ').replace('&amp;', '&')
        art = ARTICLES[nom]
        avant = m.group(1)
        if not avant:
            t = re.sub(r'<[^>]*>', '', BLOC.sub('. ', re.sub(r'^[^<]*>', '', h[max(0, m.start() - 200):m.start()]))).replace('\u00a0', ' ')
            tete = re.search(r'(?:^|[.!?])\s*$', t)   # début de phrase ou de paragraphe
            if art == '' or re.search(r'(association|syndicat) $', t):
                return m.group(0)
            if art in SIMPLES and not tete and not re.search(r"(?:[,;:] |\b(?:[Ss]elon|explique|indique|rapporte|montre|suit|et|par|pour|que|avec) )$", t):
                return m.group(0)
            if art not in SIMPLES and t.endswith(' et '):
                return m.group(0)
            if art in SIMPLES:
                p = {"l'": 'l’', 'la': 'la ', 'le': 'le '}[art]
                return (p[0].upper() + p[1:] if tete else p) + m.group(2) + m.group(3)
            return art.replace("'", '’') + ' ' + m.group(2) + m.group(3)
        if avant.lower().replace("'", '’') in ('d’', 'de ') and art in SIMPLES and art:   # « l'analyse d'I4CE » : « l'analyse de l'Institut… »
            d = {"l'": 'de l’', 'la': 'de la ', 'le': 'du '}[art]
            return (d[0].upper() + d[1:] if avant[0].isupper() else d) + m.group(2) + m.group(3)
        if not re.match(r"(?:[dD]e l|[dD]e la |[dD]u |[àÀ] l|[àÀ] la |[aA]u |[lL])", avant):
            return m.group(0)
        return prefixe(avant, art, nom) + m.group(2) + m.group(3)
    return R_LIEN.sub(f, h)


def passer(racine):
    import glob
    import os
    n = 0
    for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True) + glob.glob(os.path.join(racine, 'assets/js/*donnees*.js')):
        r = os.path.relpath(f, racine)
        if r.startswith(('outils', 'generateurs', 'en/')):
            continue
        h = open(f, encoding='utf-8').read()
        # annales : le texte des documents officiels garde ses sigles, les corrigés sont déjà écrits en toutes lettres
        g = articles_liens(h if r.startswith('annales') else developper(h))
        if g != h:
            open(f, 'w', encoding='utf-8').write(g)
            n += 1
    print('SIGLES : article accordé ou nom développé dans', n, 'fichiers')

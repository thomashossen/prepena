"""Textes juridiques cités dans le cours (demandes de l'auteur du 21 décembre 2026, 13 h 42 à 13 h 54, étendues au
cours à 15 h 45).

- Notices : les textes français ont pour auteur « Légifrance », les actes de l'Union « Union européenne », avec leur
  titre complet (l'institution qui adopte l'acte est rétablie dans le titre quand elle n'était que l'auteur).
- Texte : le nom du texte reste dans la phrase et il est suivi de « accessible sur Légifrance (année) » ou de
  « accessible sur le Journal officiel de l'Union européenne (année) », seule la clef étant cliquable.

normaliser(bib) s'appelle après corrections_bib.appliquer ; reecrire(t, bib, journal) après integration_cites.
"""
import re

AUTEURS_FR = {'Légifrance', 'Gouvernement français', 'Gouvernement', 'République française'}
AUTEURS_UE = {'Union européenne', 'Parlement européen et Conseil', 'Parlement européen et Conseil de l’Union européenne',
              'Parlement européen et du Conseil', 'Commission européenne', 'Conseil de l’Union européenne'}
RE_TITRE_FR = r'^(Loi|Décret|Ordonnance|Code|Arrêté|Article)\b'
RE_TITRE_UE = r'^(Règlement|Directive|Décision|Version consolidée du traité|Traité|Regulation \(EU\))'
INSTITUTION = {'Parlement européen et Conseil': ' du Parlement européen et du Conseil',
               'Parlement européen et Conseil de l’Union européenne': ' du Parlement européen et du Conseil',
               'Parlement européen et du Conseil': ' du Parlement européen et du Conseil',
               'Commission européenne': ' de la Commission', 'Conseil de l’Union européenne': ' du Conseil'}

# titres complets vérifiés sur EUR-Lex (21 décembre 2026)
TITRES = {
    'GDPRArt22': 'Règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l’égard du traitement des données à caractère personnel et à la libre circulation de ces données (règlement général sur la protection des données), article 22',
    'EU_Taxonomy_2020_852': 'Règlement (UE) 2020/852 du Parlement européen et du Conseil du 18 juin 2020 sur l’établissement d’un cadre visant à favoriser les investissements durables et modifiant le règlement (UE) 2019/2088',
    'EUGBS20232631': 'Règlement (UE) 2023/2631 du Parlement européen et du Conseil du 22 novembre 2023 sur les obligations vertes européennes et la publication facultative d’informations pour les obligations commercialisées en tant qu’obligations durables sur le plan environnemental et pour les obligations liées à la durabilité',
    'euai2024': 'Règlement (UE) 2024/1689 du Parlement européen et du Conseil du 13 juin 2024 établissant des règles harmonisées concernant l’intelligence artificielle (règlement sur l’intelligence artificielle)',
    'CSRD2022': 'Directive (UE) 2022/2464 du Parlement européen et du Conseil du 14 décembre 2022 modifiant le règlement (UE) n° 537/2014 et les directives 2004/109/CE, 2006/43/CE et 2013/34/UE en ce qui concerne la publication d’informations en matière de durabilité par les entreprises',
    'UE2023MiCA': 'Règlement (UE) 2023/1114 du Parlement européen et du Conseil du 31 mai 2023 sur les marchés de crypto-actifs',
    'UE2022DLT': 'Règlement (UE) 2022/858 du Parlement européen et du Conseil du 30 mai 2022 sur un régime pilote pour les infrastructures de marché reposant sur la technologie des registres distribués',
    'UE2014DGS': 'Directive 2014/49/UE du Parlement européen et du Conseil du 16 avril 2014 relative aux systèmes de garantie des dépôts',
    'UE2023Batteries': 'Règlement (UE) 2023/1542 du Parlement européen et du Conseil du 12 juillet 2023 relatif aux batteries et aux déchets de batteries',
    'UE2024Reg2754': 'Règlement d’exécution (UE) 2024/2754 de la Commission du 29 octobre 2024 instituant un droit compensateur définitif sur les importations de véhicules électriques à batterie neufs conçus pour le transport de personnes originaires de la République populaire de Chine',
    'TFUE2016': 'Version consolidée du traité sur le fonctionnement de l’Union européenne',
    'Directive2022Salaires': 'Directive (UE) 2022/2041 du Parlement européen et du Conseil du 19 octobre 2022 relative à des salaires minimaux adéquats dans l’Union européenne',
}


def _plat(t):
    t = re.sub(r'\\up\{o\}|\\textsuperscript\{o\}', 'o', t or '')
    t = re.sub(r'n\s*o\s*(?=[~\s]*\d)', 'n° ', t) if re.search(r'\bno[~\s]*\d', t) else t
    t = re.sub(r'\\emph\{([^}]*)\}', r'\1', t)
    t = t.replace('~', ' ').replace('\\,', ' ').replace('\\og', '«').replace('\\fg', '»')
    t = re.sub(r'[{}]', '', t)
    t = re.sub(r'n°\s*', 'n° ', t)
    return re.sub(r'\s+', ' ', t).strip()


def _auteur(e):
    return (e.get('author') or '').strip().strip('{}').strip().replace("'", '’')


FORCER = {'GDPRArt22'}


def est_juridique(e):
    a, t = _auteur(e), _plat(e.get('title'))
    if e.get('_cle') in FORCER:
        return True
    return (a in AUTEURS_FR and re.match(RE_TITRE_FR, t)) or (a in AUTEURS_UE and re.match(RE_TITRE_UE, t))


def est_ue(e):
    return _auteur(e) == 'Union européenne'


def _article_code(t):
    """« Code du travail, article L3121-58 (…) » → « Article L. 3121-58 du code du travail »."""
    m = re.match(r'Code (.+?), (articles?) (.+?)(?:\s*\(.*|\s*,.*|\s*:.*)?$', t)
    if not m:
        return None
    nums = re.sub(r'\b([LRD])\.?\s?(\d)', r'\1. \2', m.group(3))
    # trait d'union insécable dans les numéros, comme dans les notices des corrigés (« L. 521‑3‑1 »)
    nums = re.sub(r'(?<=\d)-(?=\d)', '\u2011', nums)
    return f"{m.group(2).capitalize()} {nums} du code {m.group(1)}"


def normaliser(bib):
    n = 0
    import droit_sources as _ds
    for k, e in bib.ent.items():
        if k in FORCER:
            e['_cle'] = k
        if not est_juridique(e):
            continue
        a = _auteur(e)
        t = _plat(e.get('title'))
        if a in AUTEURS_UE:
            mn = re.search(r'\b(\d{4}/\d+)\b', t)
            if k in TITRES:
                t = TITRES[k]
            elif mn and mn.group(1) in _ds.TITRES_UE and not t.startswith(('Règlement', 'Directive', 'Décision')):
                t = _ds.TITRES_UE[mn.group(1)]
            elif a in INSTITUTION:
                mnum = re.match(r'^((?:Règlement|Directive|Décision)(?: d’exécution| délégué)?(?: \((?:UE|CE)\))?(?: n°)? \d+(?:/\d+)*(?:/UE|/CE|/EU)?)', t)
                if mnum and not re.match(r' (?:du Parlement européen|de la Commission|du Conseil)\b', t[mnum.end():]):
                    t = t[:mnum.end()] + INSTITUTION[a] + t[mnum.end():]
            e['author'] = '{Union européenne}'
        else:
            ac = _article_code(t)
            if ac:
                t = ac
            e['author'] = '{Légifrance}'
        e['title'] = t
        e['type'] = 'juridique'
        n += 1
    return n


# ---------------------------------------------------------------- texte

def designation(e):
    """Nom du texte dans la phrase, avec son article défini."""
    t = _plat(e.get('title'))
    if t.startswith('Version consolidée du '):
        return 'le ' + t[len('Version consolidée du '):]
    m = re.match(r'(Articles?) (.+?) du (code .+)$', t)
    if m:
        return ("l'article " if m.group(1) == 'Article' else 'les articles ') + m.group(2) + ' du ' + m.group(3)
    t = re.sub(r'\s*\((?:article|réduction|évaluation)[^)]*\)', '', t)
    m = re.match(r'(.+?), (article \S+)(?:,.*)?$', t)
    art = None
    if m and re.match(r'(Loi|Décret|Ordonnance|Règlement|Directive)', t):
        t, art = m.group(1), m.group(2)
    premier = t.split()[0]
    det = {'Loi': 'la ', 'Ordonnance': "l'", 'Arrêté': "l'", 'Directive': 'la ', 'Décision': 'la '}.get(premier, 'le ')
    nom = det + t[0].lower() + t[1:]
    if art:
        nom = "l'" + art + (" de l" + nom[1:] if nom.startswith("l'") else (' du ' + nom[3:] if nom.startswith('le ') else ' de ' + nom))
    return nom


def mention(k, e, pluriel=False):
    s = 's' if pluriel else ''
    if est_ue(e):
        return f"accessible{s} sur le Journal officiel de l'\\cite{{{k}}}"
    return f"accessible{s} sur \\cite{{{k}}}"


MOIS = r'(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)'
ER = r'(?:er|\\textsuperscript\{er\}|\\up\{er\})?'
SP = r'(?:\s|~|\\,)+'


def _motifs(e):
    """Motifs du numéro, de la date et de l'article du texte (pas ceux des textes qu'il modifie)."""
    t = _plat(e.get('title'))
    mots = []
    m = None if t.startswith('Article') else re.search(r'\b(\d{2,4})([-/\u2011])(\d{1,5})(?:/(?:UE|CE))?\b', t)
    if m:
        sep = '[-\u2011]' if m.group(2) != '/' else '/'
        mots.append(r'(?<![\d\u2011-])' + re.escape(m.group(1)) + sep + re.escape(m.group(3)) + r'(?![\d\u2011-])')
    m = re.search(r'\b(\d{1,2})(?:er)? (' + MOIS + r') (\d{4})\b', t)
    if m:
        mots.append(r'\b' + m.group(1) + ER + SP + m.group(2) + SP + m.group(3) + r'\b')
    propres = re.findall(r'^Articles? ((?:[LRD]\. ?)?\d[\w\u2011-]*(?: (?:ter|bis|quater|[A-Z]{1,2}))*)', t) + \
        re.findall(r', articles? ((?:[LRD]\. ?)?\d[\w\u2011-]*)', t)
    for a in propres[:2]:
        a2 = re.sub(r'^([LRD])\.? ?', r'\1\\.?(?:\\s|~)?', a)
        a2 = a2.replace(' ', SP).replace('\u2011', '[-\u2011]')
        mots.append(r'(?<![\w\u2011-])' + a2 + r'(?![\w\u2011-])')
    return mots


DEBUT = (r"(?:l'|l’|la\s|le\s|les\s|du\s|de\s+la\s|de\s+l'|au\s|par\s+l'|par\s+le\s|par\s+la\s)?"
         r"(?:article|articles|loi|décret|ordonnance|arrêté|règlement|directive|traité)\b")


# noms usuels qui désignent le texte dans la phrase (la mention se place après eux)
ALIAS = {
    'TFUE2016': r"traité(?! sur l['’]Union)(?: sur le fonctionnement de l['’]Union(?: européenne)?)?(?:,? dans sa version consolidée)?",
    'LoiClimatResilience2021': r"loi Climat et résilience(?: de 2021| du 22 août 2021)?",
    'LoiPACTE2019': r"loi (?:PACTE|Pacte)(?: du 22 mai 2019| de 2019)?",
    'LoiPacte2019Art11': r"loi (?:PACTE|Pacte)(?: du 22 mai 2019| de 2019)?",
    'LoiPacte2019Art169': r"loi (?:PACTE|Pacte)(?: du 22 mai 2019| de 2019)?",
    'LoiMacron2015': r"loi Macron(?: de 2015)?", 'LoiFlorange2014': r"loi Florange",
    'LoiElan2018Art140': r"loi (?:Élan|ELAN)(?: de 2018)?",
    'Legifrance2019': r"décret tertiaire(?: de 2019)?",
    'UE2009Solvabilite2': r"directive Solvabilité(?:~|\s)II",
    'Reglement2022DMA': r"règlement (?:du 14 septembre 2022 )?sur les marchés numériques",
    'UE2016RGPD': r"règlement général sur la protection des données",
    'UE2024CRR3': r"règlement CRR3", 'UE2024TravailForce': r"règlement européen sur le travail forcé",
    'LoiVigilance2017': r"loi (?:de 2017 )?(?:sur|relative au) (?:le )?devoir de vigilance",
    'LegifrancePleinEmploi2023': r"loi pour le plein emploi(?: de 2023| du 18 décembre 2023)?",
    'LoiLPR2020': r"loi de programmation de la recherche(?: de 2020)?",
    'LFI2025': r"loi de finances pour 2025", 'Loi2025Finances': r"loi de finances pour 2025|loi du 14 février 2025",
    'LFSS2025Art18': r"loi de financement de la sécurité sociale pour 2025",
    'LoiPouvoirAchat2022': r"loi (?:«\s*|\\og\s*)?[Pp]ouvoir d['’]achat(?:\s*»|\\fg\{\})?(?: du 16 août 2022)?",
    'Directive2022Salaires': r"directive (?:de 2022 |\(UE\) 2022/2041 (?:du 19(?:~|\s)octobre(?:~|\s)2022 )?)?(?:sur|relative à) des salaires minimaux adéquats(?: dans l['’]Union(?: européenne)?)?",
    'euai2024': r"règlement (?:européen )?sur l['’]intelligence artificielle",
    'Reglement2023MACF': r"règlement (?:européen )?(?:sur le|relatif au) mécanisme d['’]ajustement carbone aux frontières",
}


def _localiser(phrase, e, k=''):
    """Fin du nom du texte dans la phrase, ou None. Priorité aux noms usuels, au numéro et à la date ; l'article
    seulement pour un article de code ou de loi. Le nom est prolongé par ce qui suit et reprend le titre
    (« du code… », « relative à… », « , dite loi… »)."""
    t = _plat(e.get('title'))
    tl = re.sub(r"[’']", "'", t)
    trouves = []                                    # (priorité, fin)
    if k in ALIAS:
        for m in re.finditer(ALIAS[k], phrase):
            trouves.append((0, m.end()))
    est_article = bool(re.match(r'Articles? ', t)) or bool(re.search(r', articles? ', t))
    for mo in _motifs(e):
        art = mo.startswith(r'(?<![\w\u2011-])')
        for m in re.finditer(mo, phrase):
            if not re.search(DEBUT + r"[^;:]{0,80}$", phrase[:m.start()], flags=re.I):
                continue
            trouves.append((1 if (art and not t.startswith('Article')) else 0, m.end()))
    # partie descriptive du titre (après la date) recopiée dans la phrase : « relative à… », « de programmation… »
    md_ = re.search(r'\b\d{1,2}(?:er)? ' + MOIS + r' \d{4},? (.{18,})$', t)
    if md_:
        desc = re.sub(r"[’']", "'", re.sub(r'\s*\(.*?\)', '', md_.group(1)))
        pl = re.sub(r"[’']", "'", phrase)
        for L in range(len(desc), 17, -1):
            seg = desc[:L]
            i = pl.rfind(seg)
            if i >= 0 and re.search(DEBUT + r"[^;:]{0,60}$", phrase[:i], flags=re.I):
                fin = i + L
                if L < len(desc) and pl[i + L:i + L + 1].isalpha():
                    fin = i + seg.rfind(' ')
                trouves.append((0, fin))
                break
    if not trouves:
        return None
    p0 = min(p for p, _ in trouves)
    fin = max(f for p, f in trouves if p == p0)
    reste = re.sub(r"[’']", "'", phrase[fin:])
    # « du code de la sécurité sociale » (nom du code repris du titre)
    mcode = re.search(r' du (code .+)$', tl)
    if mcode:
        mc = re.match(r"(?:\s|~)+du\s+" + re.escape(mcode.group(1)).replace(r"\ ", r"\s+"), reste, flags=re.I)
        if mc:
            fin += mc.end()
    # titre recopié après le nom (« relative à la dette sociale et à l'autonomie »)
    if md_:
        desc = re.sub(r"[’']", "'", re.sub(r'\s*\(.*?\)', '', md_.group(1)))
        rr = re.sub(r"[’']", "'", phrase[fin:])
        mm = re.match(r'\s+', rr)
        dec = mm.end() if mm else 0
        k2 = 0
        while dec + k2 < len(rr) and k2 < len(desc) and rr[dec + k2] == desc[k2]:
            k2 += 1
        if k2 > 12:
            cut = k2 if k2 == len(desc) or not rr[dec + k2:dec + k2 + 1].isalpha() else desc[:k2].rfind(' ')
            fin += dec + cut
    # complément du nom (« , sur la transparence des rémunérations », « relative au travail via une plateforme »)
    mx = re.match(r"(?:,\s+(?:sur|relative?s?|relatifs?|portant|visant)|\s+(?:relative?s?|relatifs?|portant|visant|sur))\s[^,;:()]+?(?=,|;|\.|$)", phrase[fin:])
    if mx and len(mx.group(0)) < 90 and not re.search(r'\b(?:qui|que|a|ont|est|sont)\b', mx.group(0)):
        fin += mx.end()
    md = re.match(r",?\s+dite\s+[^,;.]+", phrase[fin:])
    if md:
        fin += md.end()
    return fin


def _generique(base, D):
    """« par un décret », « du code de commerce », « par le règlement », « du traité », « la directive » juste avant la
    tournure « publié par » : remplacé par le nom complet du texte. Renvoie (début, remplacement) ou None."""
    m = re.search(r"(?:\b(?P<det>le|la|un|une|du|de\s+la|au|aux)\s+|(?P<el>l'|l’))(?P<nom>code|décret|règlement|directive|traité|loi)(?P<adj>(?:\s+(?:de|du)\s+[a-zéè' ]+?|\s+européen(?:ne)?)?)\s*,?\s*$", base, flags=re.I)
    if not m:
        return None
    nom = m.group('nom').lower()
    nomD = re.sub(r"^(le |la |l'|les )", '', D)
    det = (m.group('det') or m.group('el') or '').lower()
    if nom == 'code':
        if not D.startswith(("l'article", 'les articles')):
            return None
        if m.group('adj').strip() and m.group('adj').strip() not in D:
            return None
        rep = {'du': 'de ', 'au': 'à ', 'le': '', 'la': ''}.get(det, '') + D
        return (m.start(), rep)
    if not nomD.lower().startswith(nom) and not (nom == 'traité' and 'traité' in nomD):
        return None
    if m.group('adj').strip() and 'europ' not in m.group('adj'):
        return None
    art = {'du': 'du ', 'au': 'au ', 'aux': 'aux ', 'de la': 'de la ', 'un': D.split()[0] + ' ' if not D.startswith("l'") else "l'",
           'une': 'la ', 'le': 'le ', 'la': 'la ', "l'": "l'", 'l’': "l'"}.get(det, '')
    if det == 'un':
        art = 'le ' if D.startswith('le ') else ("l'" if D.startswith("l'") else 'la ')
    return (m.start(), art + nomD)


CONNECTEUR = (r"(?:,\s*)?(?:selon le texte |aux termes de (?:l'article|les articles) [^,;]{0,80}? du code [^,;]{0,60}? )?"
              r"(?:publiée?s?\s+(?:par|sur|au)|consultables?\s+sur|accessibles?\s+sur)\s+(?:le\s+Journal\s+officiel\s+de\s+)?(?:l'|la\s|le\s)?")
SOURCE = r"(?:selon|d'après|d’après|comme\s+l[’']indique|comme\s+le\s+rapporte|comme\s+le\s+rappelle|ainsi\s+que\s+le\s+rappelle|par|rapporte|l[’']indique)\s+(?:l'|l’|la\s|le\s)?"

RETIRER = (r"(?:(?:,\s*)?(?:(?:prise?s?|adoptée?s?|édictée?s?)\s+par|dont le texte est publié par|aux termes du texte publié par|"
           r"selon\s+(?:le|la)\s+(?:règlement|directive|texte)(?:\s+d'exemption)?\s+(?:de|du))\s+(?:l'|l’|la\s|le\s)?"
           r"|\s+(?:de\s+(?:l'|l’|la\s+)|du\s+))")

# corrections au cas par cas (phrase telle qu'elle sort d'integration_cites → réécriture), lues en premier
SPECIAUX = [
    ("ce qui est \\og vert\\fg: l'\\cite{EU_Taxonomy_2020_852} a ainsi créé",
     "ce qui est \\og vert\\fg: le règlement (UE) 2020/852 du 18 juin 2020 sur l'établissement d'un cadre visant à favoriser les investissements durables, accessible sur le Journal officiel de l'\\citeX{EU_Taxonomy_2020_852}, a ainsi créé"),
    ("Dans l’\\cite{EUGBS20232631}, le \\textbf{règlement \\emph{EU green bond standard}} ({EuGBS}) va plus loin",
     "Dans l’Union européenne, le \\textbf{règlement \\emph{EU green bond standard}} ({EuGBS}), règlement (UE) 2023/2631 du 22 novembre 2023 sur les obligations vertes européennes, accessible sur le Journal officiel de l'\\citeX{EUGBS20232631}, va plus loin"),
    ("l’EuGBS de l'\\cite{EUGBS20232631} impose",
     "l’EuGBS, règlement (UE) 2023/2631 sur les obligations vertes européennes, accessible sur le Journal officiel de l'\\citeX{EUGBS20232631}, impose"),
    ("la taxonomie européenne du \\cite{EU_Taxonomy_2020_852}, qui définit",
     "la taxonomie européenne du règlement (UE) 2020/852, accessible sur le Journal officiel de l'\\citeX{EU_Taxonomy_2020_852}, qui définit"),
    ("la norme européenne des obligations vertes du \\cite{EUGBS20232631}, qui encadre",
     "la norme européenne des obligations vertes du règlement (UE) 2023/2631, accessible sur le Journal officiel de l'\\citeX{EUGBS20232631}, qui encadre"),
    ("le règlement 2024/1689 de l'\\cite{euai2024} ou \\emph{AI Act} classe",
     "le règlement (UE) 2024/1689 sur l'intelligence artificielle, ou \\emph{AI Act}, accessible sur le Journal officiel de l'\\citeX{euai2024}, classe"),
    ("et la \\cite{Directive2024Plateformes}, adoptée le 23 octobre 2024, institue",
     "et la directive (UE) 2024/2831 relative à l'amélioration des conditions de travail dans le cadre du travail via une plateforme, adoptée le 23 octobre 2024 et accessible sur le Journal officiel de l'\\citeX{Directive2024Plateformes}, institue"),
    ("Le \\cite{ReglementUE2022Energie} a réagi par un règlement d'urgence du 6 octobre 2022, qui",
     "L'Union européenne a réagi par le règlement (UE) 2022/1854 du Conseil du 6 octobre 2022 sur une intervention d'urgence pour faire face aux prix élevés de l'énergie, accessible sur le Journal officiel de l'\\citeX{ReglementUE2022Energie}, qui"),
    ("Le \\cite{ReglementUE2022Energie} a plafonné les revenus inframarginaux par un règlement d'urgence, puis",
     "Le règlement d'urgence (UE) 2022/1854 du Conseil du 6 octobre 2022, accessible sur le Journal officiel de l'\\citeX{ReglementUE2022Energie}, a plafonné les revenus inframarginaux, puis"),
    ("l'Union par le règlement d'urgence du 6~octobre~2022 du \\cite{ReglementUE2022Energie}, qui",
     "l'Union par le règlement (UE) 2022/1854 du Conseil du 6~octobre~2022 sur une intervention d'urgence pour faire face aux prix élevés de l'énergie, accessible sur le Journal officiel de l'\\citeX{ReglementUE2022Energie}, qui"),
    ("du traité sur le fonctionnement de l'Union, dont l'\\cite{TFUE2016} publie la version consolidée, est employée",
     "du traité sur le fonctionnement de l'Union européenne, accessible sur le Journal officiel de l'\\citeX{TFUE2016}, est employée"),
    ("Le règlement 2022/720 adopté le 10 mai 2022 par la \\cite{UE2022Verticaux} a succédé",
     "Le règlement (UE) 2022/720 adopté le 10 mai 2022 par la Commission, accessible sur le Journal officiel de l'\\citeX{UE2022Verticaux}, a succédé"),
    ("Le règlement 2022/720 adopté le 10 mai 2022 par la \\cite{UE2022Reglement720} a succédé",
     "Le règlement (UE) 2022/720 adopté le 10 mai 2022 par la Commission, accessible sur le Journal officiel de l'\\citeX{UE2022Reglement720}, a succédé"),
    ("comme le prévoit le texte adopté par le \\cite{UE2023DAC8},",
     "comme le prévoit la directive (UE) 2023/2226 du Conseil du 17 octobre 2023, accessible sur le Journal officiel de l'\\citeX{UE2023DAC8},"),
    # questions d'oral du 26 décembre 2026 (lot4_qrc_a, lot4_qrc_b)
    ("La réforme européenne de juin~2024, publiée par l'\\cite{UE2024Reg1747}, impose",
     "Le règlement (UE) 2024/1747 du 13~juin~2024, accessible sur le Journal officiel de l'\\citeX{UE2024Reg1747}, impose"),
    ("Pendant la crise, le \\cite{ReglementUE2022Energie} a plafonné",
     "Pendant la crise, le règlement (UE) 2022/1854 du 6~octobre~2022, accessible sur le Journal officiel de l'\\citeX{ReglementUE2022Energie}, a plafonné"),
    ("Le règlement européen du 14~septembre~2022, présenté par l'\\cite{Reglement2022DMA}, impose",
     "Le règlement européen du 14~septembre~2022, accessible sur le Journal officiel de l'\\citeX{Reglement2022DMA}, impose"),
    ("en phase définitive depuis le 1\\up{er}~janvier~2026 selon l'\\cite{Reglement2023MACF}, qui porte",
     "en phase définitive depuis le 1\\up{er}~janvier~2026 en application du règlement (UE) 2023/956 du 10~mai~2023, accessible sur le Journal officiel de l'\\citeX{Reglement2023MACF}, et qui porte"),
]


def reecrire(t, bib, journal, lieu=''):
    if '\\cite' not in t:
        return t
    for a, b in SPECIAUX:
        if a in t:
            t = t.replace(a, b)
            journal.append(('SPECIAL', lieu, a[:160], b[:200]))

    out, pos = [], 0
    for m in re.finditer(r'\\cite\{(?P<k>[^},]+)\}', t):
        k = m.group('k')
        e = bib.ent.get(k)
        if not e or not est_juridique(e) or m.start() < pos:
            continue
        avant = t[pos:m.start()]
        apres = t[m.end():]
        D, M = designation(e), mention(k, e)
        # début de la phrase, dans le morceau courant
        fins = [m_.end() - 1 for m_ in re.finditer(r'(?<![A-Z])[.!?](?=\s+[A-ZÀ-Ý«\\])|\n| ; |: ', avant)]
        dp = fins[-1] + 1 if fins else 0
        phrase = avant[dp:]
        # tournure qui introduit la citation, à retirer quand le texte est déjà nommé
        intro = None
        for motif, cas in ((RETIRER + r'$', 'connecteur'), (CONNECTEUR + r'$', 'connecteur'), (SOURCE + r'$', 'source')):
            mi = re.search(motif, phrase)
            if mi and mi.group(0).strip():
                intro = (mi.start(), cas)
                break
        mg = re.search(r"\b(règlement|directive|traité|loi|décret|ordonnance)\b([^,;.\\]{0,60}?)\s+(?:de\s+l'|de\s+l’|de\s+la\s+|du\s+)$", phrase, flags=re.I)
        nomD = re.sub(r"^(le |la |l'|les )", '', D)
        fin = _localiser(phrase[:intro[0]] if intro else phrase, e, k)
        if mg and fin is not None and fin < mg.start() and (nomD.lower().startswith(mg.group(1).lower()) or (mg.group(1).lower() == 'traité' and 'traité' in nomD)):
            fin = None
        suite_ponct = re.match(r'\s*(?:[,.;:)!?»]|~?--|\\footnote|$)', apres)
        if fin is not None:
            corps_ = phrase[:intro[0]] if intro else (phrase[:mg.start()] if mg else phrase)
            corps_ = corps_.rstrip()
            avant_nom, apres_nom = corps_[:fin], corps_[fin:]
            ins = ', ' + M
            if apres_nom.strip():
                if not re.match(r'\s*[,;:.]', apres_nom):
                    ins += ','
                nouveau = avant_nom.rstrip(',') + ins + apres_nom.rstrip().rstrip(',')
                cas = 'déplacé'
            else:
                nouveau = avant_nom.rstrip().rstrip(',') + ins
                cas = 'nommé'
            if not suite_ponct and not nouveau.endswith(','):
                nouveau += ','
            # « … nouveau » suivi directement de la suite de la phrase
            if suite_ponct is None:
                pass
        elif intro and intro[1] == 'connecteur' and _generique(phrase[:intro[0]], D):
            g = _generique(phrase[:intro[0]], D)
            nouveau = phrase[:intro[0]][:g[0]] + g[1] + ', ' + M + ('' if suite_ponct else ',')
            cas = 'générique (connecteur)'
        elif mg and (nomD.lower().startswith(mg.group(1).lower()) or (mg.group(1).lower() == 'traité' and 'traité' in nomD)):
            nouveau = phrase[:mg.start()] + nomD + ', ' + M + ('' if suite_ponct else ',')
            cas = 'générique'
        elif intro and intro[1] == 'source':
            mi = re.search(SOURCE + r'$', phrase)
            verbe = re.sub(r"\s+(?:l'|l’|la\s|le\s)?$", '', mi.group(0)).strip()
            if verbe in ('par', 'rapporte', "l'indique", 'l’indique'):
                nouveau = phrase[:mi.start()] + verbe + ' ' + D + ', ' + M + ('' if suite_ponct else ',')
            else:
                nouveau = phrase[:mi.start()].rstrip().rstrip(',') + ', ' + ('selon ' if verbe in ('selon', "d'après", 'd’après') else verbe + ' ') + D + ', ' + M + ('' if suite_ponct else ',')
            cas = 'source'
        else:
            base = phrase[:intro[0]] if intro else phrase
            nouveau = base.rstrip().rstrip(',') + ', selon ' + D + ', ' + M + ('' if suite_ponct else ',')
            cas = 'ajout du nom'
        # la majuscule de début de phrase est conservée (« Le règlement de la Commission… »)
        _i, _j = phrase.lstrip(), nouveau.lstrip()
        if _i and _j and _i[0].isupper() and _j[0].islower():
            nouveau = nouveau[:len(nouveau) - len(_j)] + _j[0].upper() + _j[1:]
        out.append(avant[:dp] + nouveau)
        journal.append((cas, lieu, re.sub(r'\s+', ' ', phrase[-200:]) + ' \\cite{' + k + '}', re.sub(r'\s+', ' ', nouveau[-320:]) + '‖' + apres[:40]))
        pos = m.end()
    out.append(t[pos:])
    return ''.join(out).replace('\\citeX{', '\\cite{')

"""Citations intégrées à la phrase (demande de l'auteur, 21 décembre 2026).

Une citation posée comme une parenthèse en fin de proposition (« … les héritiers réservataires \\cite{X}, et … »),
ou une \\citep, devient un complément rédigé : « …, d'après X », « …, selon X », « …, comme l'indique X » ;
pour un texte de loi publié par Légifrance : « …, aux termes de l'article 912 du code civil publié par Légifrance (2007) ».
Le choix de l'article devant un auteur institutionnel (« l'INSEE », « la Cour des comptes ») suit la table ARTICLES.
Appliqué au texte LaTeX à la construction, avant l'accord des verbes (accords_cites)."""
import re

GOUVERNE = set("""selon d’après d'après par de d’ d' du des chez que qu’ qu' comme avec pour dans sur entre et ou mais puis donc or
à au aux en la le les l’ l' un une voir cf. contre depuis dont où sauf via ni dès avant après vers sous envers malgré parmi hors outre
suivant jusqu’à jusqu'à lorsque quand si""".split())
INCISE = set("""note notent confirme confirment observe observent précise précisent rappelle rappellent souligne soulignent écrit écrivent
estime estiment ajoute ajoutent relève relèvent explique expliquent résume résument insiste insistent montre montrent indique indiquent
analyse analysent constate constatent remarque remarquent conclut concluent calcule calculent rapporte rapportent décrit décrivent
présente présentent détaille détaillent documente documentent établit établissent définit définissent retrace retracent mentionne
mentionnent relate relatent démontre démontrent nuance nuancent propose proposent suggère suggèrent formalise formalisent illustre
illustrent cite citent publie publient recense recensent évalue évaluent chiffre chiffrent mesure mesurent trouve trouvent
montré établi souligné exergue évidence lumière préviennent prévient avertissent avertit affirme affirment juge jugent soutient soutiennent
résumait notait écrivait expliquait montrait concluait ajoutait affirmait rappelait observaient estimaient soulignaient
est sont était étaient fut furent demeure demeurent reste restent devient deviennent semble paraît
analysé analysée analysés analysées observé observée observés observées décrit décrite décrits proposé proposée formulé formulée
exemple notamment aussi également ainsi""".split())
# noms qui annoncent une apposition (« pour le cabinet X », « le baromètre X ») : la citation est déjà intégrée
APPOSITION = set("""cabinet institut office baromètre agence site journal quotidien hebdomadaire revue magazine ministère observatoire
économiste économistes sociologue sociologues historien historienne historiens philosophe auteur auteurs chercheur chercheurs chercheuse
think-tank organisme association fédération syndicat groupe fondation laboratoire statisticien statisticiens démographe juriste
politiste anthropologue géographe psychologue mathématicien physicien écrivain romancier banquier ingénieur assureur cabinets médecin penseur
physiocrate rapporteur rapporteure président présidente ministre député députée sénateur sénatrice gouverneur gouverneure directeur directrice
recherche think-tanks""".split())
# noms qui n'annoncent une apposition que s'ils précèdent immédiatement la citation (« par le règlement X »)
APPOSITION_DERNIER = set("""institutions organisations plateforme rapport étude enquête ouvrage note règlement directive loi décret traité ordonnance arrêté code programme
centre service commission conseil autorité cour fonds sondage blog média travaux livre article""".split())

ARTICLES = {}      # rempli par la table plus bas : auteur institutionnel → article (« l' », « la », « le », « les », « »)
INTROS = ["d'après {a}", "selon {a}", "comme l'indique {a}", "comme le rapporte {a}"]
INTROS_THEORIE = ["selon {a}", "comme l'explique {a}", "d'après {a}", "comme le montre {a}"]

ARTICLES.update({
    'Thomas d’Aquin': '',
    'Low Pay Commission': 'la',
    'Bureau of Labor Statistics': 'le',
    'The Economist': '',
    'The Brussels Times': '',
    'Bureau du recensement des États-Unis': 'le',
    'Business France': '',
    'Agence nationale de la cohésion des territoires': "l'",
    'Direction générale des entreprises': "la",
    'Préfecture de la région Auvergne-Rhône-Alpes': "la",
    'La finance pour tous': '',
    'Option Finance': '',
    'Observatoire français des drogues et des tendances addictives': "l'",
    'Ministère de l’Agriculture': 'le',
    "Ministère de l'Agriculture": 'le',
    'Ministère de l’Éducation nationale': 'le',
    "Ministère de l'Éducation nationale": 'le',
    'La Lettre Vernimmen': '',
    'Norges Bank': 'la',
    'Norges Bank Investment Management': 'la',
    'BOFiP-Impôts': 'le',
    'URSSAF': "l'",
    'Climate Action 100+': '',
    'Eurofound': '',
    'Communautés européennes': 'les',
    'Santander': '',
    'Défenseur des droits': 'le',
    'Centre Inffo': 'le',
    'CRÉDOC': 'le',
    'Conseil constitutionnel': 'le',
    "Conseil d'orientation des retraites": 'le',
    'Conseil d’orientation des retraites': 'le',
    "Conseil de l'Union européenne": 'le',
    'Conseil de l’Union européenne': 'le',
    'Conseil de résolution unique': 'le',
    'Conseil européen': 'le',
    'Congressional Research Service': 'le',
    'Haut Conseil de stabilité financière': 'le',
    'Ministère de la Transition écologique': 'le',
    'Ministère de l’Enseignement supérieur et de la Recherche, SIES': 'le',
    'Ministère de l’Enseignement supérieur et de la Recherche': 'le',
    'Ministère de l’Économie': 'le',
    'Ministère des Finances de Norvège': 'le',
    'Ministère des Finances du Japon': 'le',
    'Ministère du Travail et des Solidarités': 'le',
    'Parlement européen et Conseil': 'le',
    'Parlement européen et Conseil de l’Union européenne': 'le',
    'Programme des Nations Unies pour le développement': 'le',
    'Programme des Nations unies pour le développement': 'le',
    'Service des données et études statistiques': 'le',
    'Service d’information du Gouvernement': 'le',
    'Sénat': 'le',
    'Sénat, commission des affaires européennes': 'le',
    'Stockholm International Peace Research Institute': 'le',
    'Financial Stability Board': 'le',
    'Federal Open Market Committee': 'le',
    'National Institute for Health and Care Excellence': 'le',
    'Gouvernement français': 'le',
    'Bureau national des statistiques de Chine': 'le',
    'Boletín Oficial del Estado': 'le',
    'Central Statistics Office': 'le',
    'Global Carbon Project': 'le',
    'Fonds monétaire international': 'le',
    'Institut de relations internationales et stratégiques': 'le',
    'Institut des politiques publiques': 'le',
    'Institut international du développement durable': 'le',
    'Groupe d’experts sur le Smic': 'le',
    'Haut-commissariat à la stratégie et au plan': 'le',
    'Conseil d’analyse économique': 'le',
    "Conseil d'analyse économique": 'le',
    'Haut Conseil des finances publiques': 'le',
    'Conseil national de productivité': 'le',
    'Agence de la biomédecine': 'la',
    'Autorité de la concurrence': 'la',
    'Autorité de régulation des transports': 'la',
    'Autorité des marchés financiers': 'la',
    'BCE': 'la',
    'Banque centrale européenne': 'la',
    'Banque de France': 'la',
    'Banque des règlements internationaux': 'la',
    'Reuters': '',
    'Gouvernement du Canada': 'le',
    'Al Jazeera': '',
    'The Korea Times': '',
    'Bureau indépendant d’évaluation du FMI': 'le',
    'Banco Central do Brasil': 'le',
    'CVCE': 'le',
    'Bureau of Economic Analysis': 'le',
    'Administration d’État des changes de Chine': 'l\'',
    'Institut universitaire européen': 'l\'',
    'Banque des territoires': 'la',
    'Banque des Territoires': 'la',
    'Banque mondiale': 'la',
    'Bank of England': 'la',
    'Caisse nationale des allocations familiales': 'la',
    'Commission de régulation de l’énergie': 'la',
    'Commission européenne': 'la',
    'Cour des comptes': 'la',
    'DARES': 'la',
    'Dares': 'la',
    'DEPP': 'la',
    'DREES': 'la',
    'Deutsche Bundesbank': 'la',
    "Direction de l'information légale et administrative": 'la',
    'Direction de l’information légale et administrative': 'la',
    'Direction générale de la concurrence, de la consommation et de la répression des fraudes': 'la',
    'Direction générale des Finances publiques': 'la',
    'Direction générale des douanes et droits indirects': 'la',
    'Direction générale du Trésor': 'la',
    'Federal Deposit Insurance Corporation': 'la',
    'Federal Reserve': 'la',
    'Federal Reserve Bank of New York': 'la',
    'Fondation Nobel': 'la',
    'Présidence de la République': 'la',
    'République fédérale d’Allemagne': 'la',
    'Réserve fédérale': 'la',
    'Organisation mondiale du commerce': 'la',
    'Organisation du traité de l’Atlantique Nord': 'la',
    'Organisation internationale du travail et UNICEF': "l'",
    'Organisation internationale du travail': 'la',
    'Académie royale des sciences de Suède': "l'",
    'Agence France-Presse': "l'",
    'AMF': "l'",
    'Anses': "l'",
    'Apec': "l'",
    'Assemblée nationale': "l'",
    'ESMA': "l'",
    'INSEE': "l'",
    'Internal Revenue Service': "l'",
    'OCDE': "l'",
    'OFCE': "l'",
    'OMC': "l'",
    'Observatoire des sociétés à mission': "l'",
    'Observatoire législatif du Parlement européen': "l'",
    'Observatoire national du suicide': "l'",
    'Observatoire national interministériel de la sécurité routière': "l'",
    'Office européen des brevets': "l'",
    'Union européenne': "l'",
    'Unédic': "l'",
    'OIT': "l'",
    'AIE': "l'",
    'Agence internationale de l’énergie': "l'",
    'Nations unies': 'les',
    'Partenaires sociaux': 'les',
    'Agefi-Dow Jones': '',
    'Airbus': '',
    'BNN Bloomberg': '',
    'Bloomberg Tax': '',
    'Commerce Équitable France': '',
    'Computerworld': '',
    'Destatis': '',
    'Euronews': '',
    'Eurostat': '',
    'FIPECO': '',
    'France Stratégie': '',
    'Glencore': '',
    'Goldman Sachs': '',
    'Kantar': '',
    'L’Essentiel de l’éco': '',
    'MoneyVox': '',
    'National Public Radio': '',
    'Opalesque': '',
    'Proxinvest': '',
    'RTE': '',
    'Réussir': '',
    'Santé publique France': '',
    'The Federal': '',
    'The Motley Fool': '',
    'The Pharmaceutical Journal': '',
    "Toute l'Europe": '',
    'Toute l’Europe': '',
    'Vie publique': '',
    'Vie-publique.fr': '',
    'Xinhua': '',
    'Bpifrance': '',
    'Légifrance': '',
})

CITE = re.compile(r'(?:\[\s*\\cite\{([^}]+)\}\s*\])|\\cite(p?)\{([^}]+)\}')

# cas où la tournure générique serait maladroite : réécriture dédiée
SPECIAUX = [
    ("Plusieurs entreprises comme HSBC [\\cite{HSBC_Gloat_2022}] ou MasterCard [\\cite{Mastercard_Gloat_2022}] ont expérimenté",
     "Plusieurs entreprises, comme HSBC et MasterCard selon les études de cas de \\cite{HSBC_Gloat_2022} et de \\cite{Mastercard_Gloat_2022}, ont expérimenté"),
    ("Le \\og colbertisme high-tech\\fg{} [\\cite{Cohen1992}] a favorisé",
     "Le \\og colbertisme high-tech\\fg{}, selon l'expression de \\cite{Cohen1992}, a favorisé"),
    ("vérifie [\\cite{Nanterre2019}]:", "vérifie la relation suivante, que présente \\cite{Nanterre2019}:"),
    ("le règlement européen relatif au système européen des comptes \\cite{UE2013SEC2010} considère",
     "le règlement européen relatif au système européen des comptes, adopté par le \\cite{UE2013SEC2010}, considère"),
    ("actionnaire majoritaire \\cite{Decret2012Remunerations} a rendu",
     "actionnaire majoritaire, par un décret publié par \\cite{Decret2012Remunerations}, a rendu"),
    ("la directive de 2022 sur des salaires minimaux adéquats \\cite{Directive2022SalairesMinimaux} incite",
     "la directive de 2022 sur des salaires minimaux adéquats, adoptée par le \\cite{Directive2022SalairesMinimaux}, incite"),
    ("Le règlement européen sur le travail forcé \\cite{UE2024TravailForce} prévoit",
     "Le règlement européen sur le travail forcé, publié par l'\\cite{UE2024TravailForce}, prévoit"),
    ("en 2027 \\cite{CE2026AutomneFrance} relèvent", "en 2027, selon la \\cite{CE2026AutomneFrance}, relèvent"),
    # l'effet porte le nom de l'auteur cité : « l'effet Penrose (1955) » (décision de l'auteur, 21 décembre 2026)
    ("mise en évidence de l'effet \\cite{OpenEditions2013},",
     "mise en évidence de l'effet \\cite{OpenEditions2013}{},"),
    ("plusieurs années par le baromètre \\cite{FAIR2025barometre}.",
     "plusieurs années par le baromètre de la finance solidaire que publie, avec FAIR, \\cite{FAIR2025barometre}."),
    ("keynésienne -- pour laquelle \\cite{Keynes1936} définit",
     "keynésienne -- dans laquelle \\cite{Keynes1936} définit"),
    ("conduit par le groupe de recherche \\cite{Autonomy2023UK4DW},",
     "conduit par le groupe de recherche Autonomy, dont \\cite{Autonomy2023UK4DW} présentent les résultats,"),
]
# documents juridiques nommés juste avant la citation : « par la directive X » devient « par la directive publiée par l'X »
LEGAL = {'règlement': 'publié', 'traité': 'publié', 'décret': 'publié', 'code': 'publié', 'directive': 'publiée', 'loi': 'publiée',
         'ordonnance': 'publiée'}
# noms suivis d'un auteur institutionnel : « les données X » devient « les données de X »
DE_NOMS = set("données notations chiffres estimations statistiques projections prévisions calculs enquêtes".split())
# mots qui, après la citation, montrent qu'elle est posée en incise au milieu de la phrase
FIN_CHIFFRE = set("""euros dollars points pib heures ans emploi ajoutée disponible lucratif janvier février mars avril mai juin juillet août
septembre octobre novembre décembre""".split())
SUITE_INCISE = set("et ou mais alors puis tandis qui dont soit avant après contre".split())


def _auteur(bib, k):
    e = bib.ent.get(k) or {}
    return (e.get('author') or e.get('editor') or '').strip()


def _institution(a):
    return a.startswith('{') and a.endswith('}') and a.count('{') == 1


def _article(bib, k):
    a = _auteur(bib, k)
    if not _institution(a):
        return ''
    nom = a[1:-1]
    art = ARTICLES.get(nom)
    if art is None:
        raise KeyError(f'integration_cites : article inconnu pour l’auteur institutionnel « {nom} » ({k})')
    return art


def _loi(bib, k):
    e = bib.ent.get(k) or {}
    t = (e.get('title') or '').strip()
    m = re.match(r"Code ([^,]+), (articles?) (.+)$", t)
    if not m:
        return None
    code = 'code ' + m.group(1)
    if m.group(2) == 'articles':
        return f"aux termes des articles {m.group(3)} du {code} publiés par"
    return f"aux termes de l'article {m.group(3)} du {code} publié par"


def _intro(bib, k, n, contexte):
    """Complément rédigé pour la clef k ; n sert à alterner les tournures."""
    a = _auteur(bib, k)
    if a == '{Légifrance}':
        loi = _loi(bib, k)
        phrase = re.split(r'(?<=[.!?])\s+(?=[A-ZÀ-Ý\\])', contexte)[-1]
        if loi and '(' not in loi and not re.search(r'\b(article|articles|code)\b', phrase, re.I):
            return loi + ' '
        return 'selon le texte publié par '
    art = _article(bib, k)
    pref = {'': '', "l'": "l'", 'la': 'la ', 'le': 'le ', 'les': 'les '}[art]
    e = bib.ent.get(k) or {}
    savant = (e.get('type') in ('article', 'book', 'incollection', 'inproceedings', 'phdthesis') and not _institution(a))
    modele = (INTROS_THEORIE if savant else INTROS)[n % 4]
    if art == 'les':
        modele = modele.replace("l'indique", "l'indiquent").replace("le rapporte", "le rapportent").replace("l'explique", "l'expliquent").replace("le montre", "le montrent")
    if art in ('le', 'les') and modele.startswith("d'après"):
        pass
    return modele.format(a=pref)


def _suspecte(avant, apres):
    """Citation posée en parenthèse : précédée d'un mot ordinaire, suivie d'une ponctuation ou de la fin."""
    if not re.match(r'\s*([,.;:)]|$|\\\\|\n)', apres):
        return False
    ligne = re.split(r'\n\s*\n|\\item|\\par\b|\\footnote\{', avant)[-1]
    if re.search(r'\\(begin|end|section|subsection|paragraph|textbf|label)\{[^}]*\}\s*$', ligne):
        return False
    nu = re.sub(r'\\(emph|textit|textbf|og|fg)\b\{?', '', ligne)
    nu = re.sub(r'[{}]', '', nu).rstrip()
    if not nu or not re.search(r'[\wÀ-ÿ%»0-9’\']$', nu):
        return False
    mots = nu.split()
    d = mots[-1]
    dl = d.lower().strip('«»')
    base = re.sub(r"^(l|d|qu)[’']", '', dl)
    if base in APPOSITION_DERNIER or dl in GOUVERNE or dl in INCISE or dl in APPOSITION or dl in APPOSITION_DERNIER or re.search(r"[’']$", d) or re.search(r"(’|')[A-ZÀ-Ý][\wÀ-ÿ-]*$", d):
        return False
    if dl.endswith('ant') or (d[:1].isupper() and not d.isupper()):
        return False
    clause = re.split(r'[,.;:!?«»()]', nu)[-1].lower()
    # « selon l'\cite{Y} » plus haut dans la proposition gouverne une autre citation
    clause = re.sub(r"(selon|d’après|d'après|comme l[’']indique|comme le rapporte)\s+(l[’']|la |le |les )?\\cite\w+", ' ', clause)
    if re.search(r"(^|\s)(comme|selon|d’après|d'après|que|ainsi que|tel que|telle que)(\s|$)", clause) or re.search(r"(^|\s)qu[’']", clause):
        return False
    # apposition : « le groupe de recherche X », « par le rapporteur X » (nom d'annonce parmi les derniers mots, précédé d'un déterminant)
    m4 = [w.lower().strip('«»') for w in mots[-5:]]
    for i_, w in enumerate(m4):
        if w in APPOSITION and i_ > 0 and re.match(r"^(le|la|les|l[’']\w*|du|des|un|une|son|sa|ses|leur|leurs|ce|cet|cette|au|aux)$", m4[i_ - 1]):
            return False
        if re.match(r"^l[’']", w) and w[2:] in APPOSITION:
            return False
    return True


def ic_institution(bib, k):
    return _institution(_auteur(bib, k))


def integrer(t, bib, journal, lieu=''):
    if '\\cite' not in t:
        return t
    sortie, pos, n = [], 0, len(journal)
    for a_, b_ in SPECIAUX:
        if a_ in t:
            t = t.replace(a_, b_)
            journal.append((lieu, 'spécial', a_[:80], b_[:80]))
    # redondance : « selon l'INSEE, … \cite{X} » devient « selon l'\cite{X}, … »
    for k_ in sorted(set(re.findall(r'\\cite\{([^},]+)\}', t))):
        nom_ = _auteur(bib, k_).strip('{}').split(' and ')[0].split(',')[0].strip()
        if not nom_ or len(nom_) < 3:
            continue
        motif = re.compile(r"(selon|d’après|d'après)(\s+)(l[’']|la |le |les )?" + re.escape(nom_) + r"\b((?:[^.;!?]|\.(?=\d))*?)\s*\\cite\{" + re.escape(k_) + r"\}")
        m_ = motif.search(t)
        if m_ and '\\cite' not in m_.group(4):
            rempl = m_.group(1) + m_.group(2) + (m_.group(3) or '') + '\\cite{' + k_ + '}' + m_.group(4)
            journal.append((lieu, k_, m_.group(0)[:90], rempl[:90]))
            t = t[:m_.start()] + rempl + t[m_.end():]
    for m in CITE.finditer(t):
        if m.group(1):
            p, cles = 'p', m.group(1)
        else:
            p, cles = m.group(2), m.group(3)
        avant, apres = t[:m.start()], t[m.end():]
        k = cles.split(',')[0].strip()
        debut = m.start()
        mots_av = re.sub(r'[{}]', '', avant[-200:]).split()
        dernier = mots_av[-1].lower() if mots_av else ''
        mot_suiv = (re.match(r'\s*([\wÀ-ÿ’\']+)', apres) or [None, ''])[1].lower() if re.match(r'\s*[a-zà-ÿ]', apres) else ''
        art = None
        if p != 'p' and (dernier in LEGAL or dernier in DE_NOMS) and ic_institution(bib, k):
            try:
                art = _article(bib, k)
            except KeyError as ex:
                journal.append(('ERREUR', lieu, str(ex)))
                continue
        # « par la directive \cite{X} » : document juridique nommé juste avant la citation
        if p != 'p' and dernier in LEGAL and art is not None and re.match(r'\s*([,.;:)}]|--|$)', apres):
            pref = {'': '', "l'": "l'", 'la': 'la ', 'le': 'le ', 'les': 'les '}[art]
            nouveau = f" {LEGAL[dernier]} par {pref}\\cite{{{cles}}}"
            coupe = pos + re.search(r'\s*$', t[pos:debut]).start()
            journal.append((lieu, k, t[max(0, coupe - 90):coupe].replace('\n', ' '), nouveau))
            sortie.append(t[pos:coupe] + nouveau)
            pos = m.end(); n += 1
            continue
        # « les données \cite{X} suggèrent » : « les données de X »
        if p != 'p' and dernier in DE_NOMS and art is not None:
            nom0 = _auteur(bib, k).strip('{}')
            de = {'': ("d'" if re.match(r'[AEIOUYÉÈaeiouyéè]', nom0) else 'de '), "l'": "de l'", 'la': 'de la ', 'le': 'du ', 'les': 'des '}[art]
            nouveau = f" {de}\\cite{{{cles}}}"
            coupe = pos + re.search(r'\s*$', t[pos:debut]).start()
            journal.append((lieu, k, t[max(0, coupe - 90):coupe].replace('\n', ' '), nouveau))
            sortie.append(t[pos:coupe] + nouveau)
            pos = m.end(); n += 1
            continue
        milieu = False
        if p == 'p':
            pass
        elif _suspecte(avant, apres):
            pass
        elif mot_suiv in SUITE_INCISE and (re.search(r'\d', dernier) or dernier.strip('~') in FIN_CHIFFRE) and _suspecte(avant, ', ' + apres):
            milieu = True
        else:
            continue
        mm = re.search(r'\s*\(?\s*$', t[pos:debut])
        coupe = pos + mm.start() if mm else debut
        fin = m.end()
        mf = re.match(r'\s*\)', t[fin:])
        if p == 'p' and mf and t[pos:debut].rstrip().endswith('('):
            fin += mf.end()
        phrase = re.split(r'(?<=[.!?])\s+(?=[A-ZÀ-Ý\\])', t[:coupe])[-1]
        nom = _auteur(bib, k).strip('{}').split(' and ')[0].split(',')[0].strip()
        if p != 'p' and nom and len(nom) > 2 and re.search(r"(selon|d’après|d'après)\s+(l[’']|la |le |les )?" + re.escape(nom), phrase):
            continue
        try:
            intro = _intro(bib, k, n, t[:coupe])
        except KeyError as ex:
            journal.append(('ERREUR', lieu, str(ex)))
            continue
        suite = t[fin:fin + 3]
        virgule_apres = '' if re.match(r'\s*([,.;:)}]|$|\\\\|\n)', suite) else ','
        prec = t[pos:coupe]
        sep = '' if prec.rstrip().endswith((',', ':')) or not prec.strip() else ','
        nouveau = f"{sep} {intro}\\cite{{{cles}}}{virgule_apres}"
        journal.append((lieu, k, t[max(0, coupe - 90):coupe].replace('\n', ' '), nouveau))
        sortie.append(t[pos:coupe] + nouveau)
        pos = fin
        n += 1
    sortie.append(t[pos:])
    return ''.join(sortie)

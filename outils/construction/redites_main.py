"""Phrases où l'institution, déjà nommée, était répétée par la citation (remarques de l'auteur, 22 décembre 2026, 11 h 05 et 11 h 39).
ATTACHER : (clef, avant, nom, après) — l'année s'attache au nom et l'incise finale « selon …, comme l'indique … » disparaît.
RECRIRE : (texte, nouveau texte), sur le texte déjà intégré."""
import re

FMI, BCE_, BM = 'Fonds monétaire international', 'Banque centrale européenne', 'Banque mondiale'
COR, CE_ = "Conseil d'orientation des retraites", 'Commission européenne'
ATTACHER = [
    ('AngloAmerican2026', 'le groupe minier ', 'Anglo American', ' a déprécié'),
    ('FMI2025Argentine', 'Le ', FMI, " en a d'ailleurs"),
    ('ONS2025Suicide', "sixième rapport de l'", 'Observatoire national du suicide', ' rappelait'),
    ('TSMC2025', '', 'TSMC', ', le leader taïwanais'),
    ('Kantar2025BrandZ', 'classement annuel de ', 'Kantar', ' estimait'),
    ('Kantar2025BrandZ', 'Le classement de ', 'Kantar', ', qui combine'),
    ('BDF2026EMCNov', 'documentée par la ', 'Banque de France', ', qui mesure'),
    ('Proxinvest2026', 'rapport annuel de ', 'Proxinvest', ' établissait'),
    ('SGPI2025ESE', 'indépendante organisée par le ', "Secrétariat général pour l'investissement", ''),
    ('BCE2026Decisions1217', 'la ', BCE_, ', qui avait ramené'),
    ('BCE2026Decisions1217', 'relèvements de taux de la ', BCE_, ' en 2026'),
    ('BCE2026Decisions1217', 'comme la ', BCE_, ', qui a relevé trois fois'),
    ('BCE2026Decisions1217', 'Conseil des gouverneurs de la ', BCE_, ' a relevé'),
    ('AdlCConcentrations', "l'", 'Autorité de la concurrence', ', créée en 2008, sanctionne'),
    ('INSEE2026IPCbase', "est effectué par l'", 'INSEE', " à partir"),
    ('BCE2026Lagarde', 'qui quittera la présidence de la ', 'BCE', ' le 7'),
    ('BanqueFrance2026Presentation', 'versés par la ', 'Banque de France', ' sont tombés'),
    ('HCSF2026Juin', 'le ', 'Haut Conseil de stabilité financière', ', autorité macroprudentielle'),
    ('Glencore2024', 'le groupe ', 'Glencore', ' -- qui'),
    ('Trafigura2024', '2011, ', 'Trafigura', ' est une société'),
    ('BanqueMondiale2026CMO', 'Selon la ', BM, ', les prix des matières'),
    ('Bpifrance2024Bilan', "de l'innovation}: ", 'Bpifrance', ' mobilise'),
    ('Bpifrance2025FondsDeFonds', 'sur un an), ', 'Bpifrance', ' est le premier souscripteur'),
    ('ACPRBdF2021', 'via ', 'SWIFT', ' -- qui relie'),
    ('AMFRegime2019', "visa optionnel} de l'", 'AMF', ' pour les émetteurs'),
    ('ONU2025SNA', 'adoptée par les ', 'Nations unies', ' en 2025'),
    ('Eurostat2026TRE', '', 'Eurostat', ' distingue les'),
    ('CourComptes2026Certification', 'par la ', 'Cour des comptes', ', qui assiste le Parlement'),
    ('CE2026AutomneFrance', 'la prévision de la ', CE_, " d'un chômage"),
    ('CE2026AutomneFrance', 'puisque la ', CE_, ' ne prévoyait'),
    ('COR2023', 'Le ', COR, " retient d'ailleurs"),
    ('COR2026', 'le ', COR, ' prévoyant un déficit'),
    ('COR2026', 'le ', COR, ' prévoit un déficit'),
    ('FranceCompetences2025', '', 'France compétences', ', qui a exécuté'),
    ('CNEPI2021', 'conduite par la ', "Commission nationale d'évaluation des politiques d'innovation", ', aboutit'),
    ('OMC1994ADPIC', "l'accord de l'", 'Organisation mondiale du commerce', ' sur les aspects'),
    ('OECDTiVA2021', "développée par l'", 'OCDE', " et l'OMC"),
    ('OCDE2026SbS', "Cadre inclusif de l'", 'OCDE', ' et du G20 a adopté'),
    ('FMI2026ESR', "qu'adopte le ", FMI, ' dans'),
    ('BRI2027HistoireUEP', 'La ', 'Banque des règlements internationaux', " en était l'agent"),
    ('FMI2022IV', 'Le ', FMI, ' en a tiré les conséquences'),
    ('BM2025ClassificationBlog', 'par revenu de la ', BM, ' mesure ces'),
    ('BanqueMondiale2026Classification', 'La classification de la ', BM, ', purement'),
]
# (clef, tête de phrase, nouvelle tête) : l'attribution finale, qui doublait la première, disparaît
DOUBLES = [
    ('Renouard2026CAC40', 'selon la Banque de France, les investisseurs', r"selon l'étude de \cite{Renouard2026CAC40} pour la Banque de France, les investisseurs"),
    ('LefebvreMartin2026', "sur l'appareil productif, 50", r"sur l'appareil productif présentée par \cite{LefebvreMartin2026}, 50"),
    ('INSEE2026Professions', "selon l'enquête Emploi, 23", r"selon l'enquête Emploi de l'\cite{INSEE2026Professions}, 23"),
    ('Vernimmen2026Retours', 'selon la lettre Vernimmen, les', r'selon \cite{Vernimmen2026Retours}, les'),
    ('SDES2025VTC', 'selon le service statistique du ministère chargé des Transports, la', r'selon le \cite{SDES2025VTC}, la'),
    ('Remila2025Independants', "Selon l'INSEE, 12", r"Selon l'étude de \cite{Remila2025Independants} pour l'INSEE, 12"),
    ('BDF2026Defaillances', 'selon la Banque de France, 68', r"selon l'étude de \cite{BDF2026Defaillances} pour la Banque de France, 68"),
    ('DGCCRF2025Rapport', "selon le rapport d'activité de la DGCCRF, près", r"selon le rapport d'activité de la \cite{DGCCRF2025Rapport}, près"),
    ('MinTravail2025Negociation', "selon le bilan annuel du ministère du Travail, l'épargne", r"selon le bilan annuel du \cite{MinTravail2025Negociation}, l'épargne"),
    ('Euronews2026Oxfam', 'publiée par Oxfam en 2026, environ', r'publiée par Oxfam en 2026 et présentée par \cite{Euronews2026Oxfam}, environ'),
    ('INSEE2026ComptesNation', "publiés par l'INSEE en mai 2026, le produit", r"présentés par \cite{INSEE2026ComptesNation} pour l'INSEE, le produit"),
    ('TheFederal2026FMI', 'selon le FMI, contre', r'selon les prévisions du FMI que rapporte \cite{TheFederal2026FMI}, contre'),
    ('AFP2026FMI', 'selon le FMI, en raison', r"selon les prévisions du FMI que rapporte l'\cite{AFP2026FMI}, en raison"),
    ('CAE2021Heritage', 'selon le CAE, la moitié', r"selon l'étude de \cite{CAE2021Heritage} pour le Conseil d'analyse économique, la moitié"),
    ('CAE2021Heritage', "et le CAE souligne que l'héritage", r"et \cite{CAE2021Heritage} soulignent que l'héritage"),
    ('Gayet2026NonRecours', 'selon la DREES, la moitié', r"selon l'étude de \cite{Gayet2026NonRecours} pour la DREES, la moitié"),
    ('MinTravail2026Smic', 'selon le ministère du Travail, la revalorisation', r'selon le \cite{MinTravail2026Smic}, la revalorisation'),
    ('Devulder2026BdF', 'selon la Banque de France, la', r"selon l'étude de \cite{Devulder2026BdF} pour la Banque de France, la"),
]
RECRIRE = [
    ("Ernst Engel, statisticien saxon, a établi", r"\cite{Engel1857}, statisticien saxon, a établi"),
    (r"lorsque le revenu augmente, comme le rapporte \cite{Engel1857}", "lorsque le revenu augmente"),
    ("au mois de mai, l'Insee publie", r"au mois de mai, l'\cite{INSEE2024ComptesMethodo} publie"),
    (r", explique la note méthodologique de l'\cite{INSEE2024ComptesMethodo}", ''),
    ('la Cour de cassation a ainsi requalifié en contrat', 'la jurisprudence a ainsi requalifié en contrat'),
    ('Par exemple, TotalEnergies, privatisée', r'Par exemple, \cite{LaTribune2024}, privatisée'),
    (r"alors que, selon \cite{LaTribune2024}, l'Amérique", "alors que l'Amérique"),
    ("confie au Secrétariat général pour l'investissement l'inventaire", "confie à ce service l'inventaire"),
    ("la satisfaction dans la vie mesurée par l'INSEE n'a", "la satisfaction dans la vie n'a"),
    ("adopté par les Nations unies en 2023, n'est entré", "adopté en 2023, n'est entré"),
    ("a été confié en 2008 à l'Autorité de la concurrence, mais", 'a été confié en 2008 à une autorité indépendante, mais'),
    ("La recommandation de l'OCDE contre les ententes", 'La recommandation contre les ententes'),
    ("L'enquête de la Commission européenne sur les constructeurs", "L'enquête européenne sur les constructeurs"),
    (r"dans les pays de l'OCDE d'après l'\cite{OCDE2023Clemence}", r"dans les pays membres d'après l'\cite{OCDE2023Clemence}"),
    ('le taux de la facilité de dépôt de la BCE étant porté', 'le taux de la facilité de dépôt étant porté'),
    (r"a annoncé, comme l'indique la \cite{BCE2026Lagarde}, qu'elle quitterait la présidence de la BCE", r"a annoncé qu'elle quitterait la présidence de la \cite{BCE2026Lagarde}"),
    ('tandis que la BCE a redéfini en 2021', r'tandis que la \cite{BCE2025Strategie} a redéfini en 2021'),
    (r"l'évaluation stratégique publiée par la \cite{BCE2025Strategie} en juin 2025", 'son évaluation stratégique de juin 2025'),
    ('des taux directeurs de la BCE, qui ont bondi', 'des taux directeurs de la zone euro, qui ont bondi'),
    ('ainsi que le nuancent les chiffres de la', 'selon les chiffres de la'),
    ("la BCE pilote désormais sa politique", r'la \cite{BCE2024Cadre} pilote désormais sa politique'),
    (r"et, comme l'indique la \cite{BCE2024Cadre}, l'écart", "et l'écart"),
    ("le Trésor, la Réserve fédérale et l'agence", "le Trésor, la banque centrale et l'agence"),
    (r"l'\textbf{Autorité bancaire européenne} conduit depuis", r"l'\cite{EBA2023} conduit depuis"),
    (r", dont les résultats ont été publiés par l'\cite{EBA2023}, a porté", ' a porté'),
    ("un amendement déposé au Sénat lors de", 'un amendement déposé lors de'),
    ("{Conseil scientifique des indices d'Euronext}", r"Conseil scientifique des indices d'\cite{Euronext2017}"),
    (r', conformément aux règles publiées par \cite{Euronext2017}.', '.'),
    ('ici Amundi Asset Management, filiale', r'ici \cite{Amundi2025b}, filiale'),
    (r'décembre~2024 selon \cite{Amundi2025b}', 'décembre~2024'),
    ('la société {Critical Metals}, est', r'la société \cite{CriticalMetalsSEC2025}, est'),
    (r'selon le rapport technique de \cite{CriticalMetalsSEC2025} déposé', 'selon son rapport technique déposé'),
    ("L'État intervient par Bpifrance, qui combine", r"L'État intervient par \cite{Bpifrance2024Bilan}, qui combine"),
    (r'et qui, selon \cite{Bpifrance2024Bilan}, a injecté', 'et qui a injecté'),
    ('Blockstream a déployé Liquid', r'\cite{BlockstreamLiquid2018} a déployé Liquid'),
    (r"comme le détaille \cite{BlockstreamLiquid2018}, l'architecture", "l'architecture"),
    ("dans les 24 pays de l'OCDE qui taxent", 'dans les 24 pays membres qui taxent'),
    ('et dix pays membres les ont supprimés', 'et dix pays les ont supprimés'),
    ('le Centre commun de recherche de la Commission européenne, en sont', r'le \cite{JRC2025FIGARO}, en sont'),
    (r", selon le \cite{JRC2025FIGARO}, qui précise qu'ils servent", '; ils servent'),
    (r"ceux de l'OCDE, qui couvrent 81 économies selon l'\cite{OCDE2025TiVA},", r"ceux de l'\cite{OCDE2025TiVA}, qui couvrent 81 économies,"),
    (r'le \emph{National Bureau of Economic Research} tient', r'le \cite{NBER2025Chronologie} tient'),
    (r', selon la chronologie du \cite{NBER2025Chronologie}', ''),
    ('réforme la gouvernance de la Banque de France et', r'réforme la gouvernance de la \cite{BDFHistoire} et'),
    (r'ce qui équivaut, selon la \cite{BDFHistoire}, à une', 'ce qui équivaut à une'),
    ("premier rang des pays de l'OCDE, avec", 'premier rang des pays membres, avec'),
    (r"~\%{} en 2025 au sens de l'organisation, contre", r'~\%{} en 2025, contre'),
    (r"44.2~\% au sens de l'organisation, contre", r'44.2~\%, contre'),
    (r"le premier rang de l'OCDE selon l'\cite{OCDE2026Recettes}", r"le premier rang des pays membres selon l'\cite{OCDE2026Recettes}"),
    (r"parmi les plus élevés de l'OCDE, selon l'\cite{OCDE2023}", r"parmi les plus élevés des pays membres, selon l'\cite{OCDE2023}"),
    (r"parmi les plus élevés de l'OCDE, comme le documente le rapport \cite{OCDE2023}", r"parmi les plus élevés des pays membres, comme le documente l'\cite{OCDE2023}"),
    ("depuis que l'INSEE le mesure", "depuis qu'il est mesuré"),
    ("À l'échelle de l'OCDE, les entreprises", "Dans l'ensemble des pays étudiés, les entreprises"),
    (r"auprès de l'Office européen des brevets en 2025, selon l'\cite{EPO2026Dashboard},", r"auprès de l'\cite{EPO2026Dashboard} en 2025,"),
    ("par capitalisation des pays de l'OCDE atteignaient", 'par capitalisation des pays membres atteignaient'),
    (r"en moyenne dans l'OCDE, selon", 'en moyenne dans les pays membres, selon'),
    (r"9.3~\%{} dans l'OCDE selon", r'9.3~\%{} en moyenne dans les pays membres selon'),
    (r"en moyenne dans l'OCDE, et 84", 'en moyenne dans les pays membres, et 84'),
    (r"de dollars dans l'OCDE, soit 106~\%{} de son PIB", r'de dollars dans les pays membres, soit 106~\%{} de leur PIB'),
    ("négociées à l'Organisation mondiale du commerce, contre", 'négociées dans le cadre multilatéral, contre'),
    ("et l'OCDE a ramené en juillet", "et l'organisation a ramené en juillet"),
    ("Les données de l'OCDE invitent", 'Les données disponibles invitent'),
    ('alors que le Parlement européen a saisi', 'alors que les eurodéputés ont saisi'),
    ('Les lignes de crédit modulables du Fonds monétaire international, accordées', 'Les lignes de crédit modulables du Fonds, accordées'),
    ('en 1944, le Fonds monétaire international a pour objet', r'en 1944, le \cite{FMI1944Statuts} a pour objet'),
    (r'de ses statuts, publiés par le \cite{FMI1944Statuts}, de', 'de ses statuts, de'),
    ("hébergé par l'Agence française de développement, finance", r"hébergé par l'\cite{AFD2021FID}, finance"),
    (r"l'\cite{AFD2021FID} précise qu'il disposait", 'il disposait'),
]
VUS = set()


def _m(x):
    return ''.join("['’]" if c in "'’" else r'[\s~]+' if c in ' ~' else re.escape(c) for c in x)


def appliquer(t, journal, lieu=''):
    if '\\cite' not in t:
        return t
    for k, av, nom, ap in ATTACHER:
        if '\\cite{' + k + '}' not in t:
            continue
        for m in list(re.finditer('(' + _m(av) + ')(' + _m(nom) + ')(?=' + _m(ap) + ')', t))[::-1]:
            fin = re.compile(r"\s*,?\s+(?:selon|d['’]après|comme|explique|rappelle|publiés)\b[^,;:.\\]*\\cite\{" + re.escape(k) + r'\}').search(t, m.end(), m.end() + 1600)
            if not fin:
                continue
            t = t[:m.start(2)] + '\\cite{' + k + '}' + t[m.end(2):fin.start()] + t[fin.end():]
            VUS.add((k, av)); journal.append((lieu, 'redite', m.group(0)[:60], t[m.start():m.start() + 120]))
    for k, a, b in DOUBLES:
        if '\\cite{' + k + '}' not in t:
            continue
        for m in list(re.finditer(_m(a).replace(r'selon', '[Ss]elon'), t))[::-1]:
            fin = re.compile(r"\s*,?\s+(?:selon|d['’]après|comme)\b[^,;:.\\]*\\cite\{" + re.escape(k) + r'\}').search(t, m.end(), m.end() + 900)
            if not fin:
                continue
            nv = b[0].upper() + b[1:] if m.group(0)[0].isupper() else b
            t = t[:m.start()] + nv + t[m.end():fin.start()] + t[fin.end():]
            VUS.add((k, a)); journal.append((lieu, 'redite', m.group(0)[:60], nv))
    for a, b in RECRIRE:
        n = re.compile(_m(a))
        if n.search(t):
            t = n.sub(lambda _: b, t); VUS.add(a); journal.append((lieu, 'redite', a[:60], b[:60]))
    return t


def manquants():
    return [x[:2] for x in ATTACHER + DOUBLES if x[:2] not in VUS] + [a for a, _ in RECRIRE if a not in VUS]

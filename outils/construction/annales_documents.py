"""Dossiers documentaires des annales : références et liens corrigés, mise en forme uniforme des documents
reproduits (étape C1, 18 décembre 2026). Appliqué au rendu par annales.doc_html ; epreuves.json n'est pas modifié.

REFS : (motif cherché dans la référence d'origine, référence corrigée). Chaque lien a été vérifié en ligne le
18 décembre 2026 ; une copie archivée (web.archive.org) n'est utilisée que lorsque l'original a disparu.
nettoyer() : césures et coupures de ligne héritées des PDF, paragraphes coupés en deux, résumés, mots-clefs,
titres courants et appels de note parasites, intertitres, légendes et sources harmonisés."""
import re
import html as _html
from bs4 import BeautifulSoup, NavigableString

WB = 'https://web.archive.org/web/'

REFS = [
    (r'sixième cycle de Kondratiev',
     'All News (2021). La vague verte de croissance, sixième cycle de Kondratiev. Accessible sur '
     'https://www.allnews.ch/content/points-de-vue/la-vague-verte-de-croissance-sixi%C3%A8me-cycle-de-kondratiev (consulté le 11 mai 2024).'),
    (r'Chojni ?cki',
     'Chojnicki, X., Docquier, F. et Ragot, L. (2005). L’immigration « choisie » face aux défis économiques du vieillissement démographique. '
     '<em>Revue économique</em>, 56(6), 1359–1384. https://doi.org/10.3917/reco.566.1359'),
    (r'fs-dp-immigration',
     'France Stratégie (2019, juillet). L’impact de l’immigration sur le marché du travail, les finances publiques et la croissance. '
     'Accessible sur https://www.strategie-plan.gouv.fr/publications/limpact-de-limmigration-marche-travail-finances-publiques-croissance'),
    (r'rôle du capital humain dans le ralentissement',
     'France Stratégie (2020, 10 décembre). Le rôle du capital humain dans le ralentissement de la productivité en France. Accessible sur '
     'https://www.strategie-plan.gouv.fr/files/files/Publications/2020/DT%20capital%20humain%20productivit%C3%A9/fs-2020-ns-productivite-travail-decembre.pdf'),
    (r'Hanushek et L\. Woessmann',
     'Hanushek, E. et Woessmann, L. (2022, juin). Le déficit des compétences de base. <em>Finances et Développement</em>, Fonds monétaire international. '
     'Accessible sur https://www.imf.org/fr/Publications/fandd/issues/2022/06/basic-skills-gap-hanushek-woessmann'),
    (r'Rapport mondial sur les salaires\. L’impact',
     'Organisation internationale du Travail (2022). Rapport mondial sur les salaires 2022-23 : l’impact de l’inflation et du COVID-19 sur les salaires '
     'et le pouvoir d’achat. Accessible sur https://www.ilo.org/fr/publications/flagship-reports/rapport-mondial-sur-les-salaires-2022-23-limpact-de-linflation-et-du-covid-1'),
    (r'Crise des agriculteurs : ces chiffres',
     'Les Échos (2024, janvier). Crise des agriculteurs : ces chiffres qui révèlent l’ampleur du problème. Accessible sur '
     'https://www.lesechos.fr/industrie-services/conso-distribution/crise-des-agriculteurs-ces-chiffres-qui-revelent-lampleur-du-probleme-2070964'),
    (r'section_lc/ LEGITEXT',
     'Légifrance (2023, octobre). Code de la consommation : explications fournies à l’emprunteur et évaluation de sa solvabilité. Accessible sur '
     'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032222003/#LEGISCTA000032226178'),
    (r'dispositif Loc’Avantages',
     'Ministère chargé du Logement (2022, janvier). Loc’Avantages : dossier d’information. Accessible sur '
     'https://www.info.gouv.fr/upload/media/default/0001/01/2022_01_22007_locavantages-dossier_information.pdf'),
    (r'fs-2020-na-97',
     'France Stratégie (2020, décembre). Inégalités primaires, redistribution : comment la France se situe en Europe. <em>La Note d’analyse</em>, 97 '
     '(extraits). Accessible sur https://www.strategie-plan.gouv.fr/publications/inegalites-primaires-redistribution-france-se-situe-europe'),
    (r'fs-2023-na125',
     'Barasz, J. et Furic, P. (2023, septembre). La force du destin : poids des héritages et parcours scolaires. <em>La Note d’analyse</em>, 125, '
     'France Stratégie. Accessible sur ' + WB + '20241125041443/https://www.strategie.gouv.fr/sites/strategie.gouv.fr/files/atoms/files/'
     'fs-2023-na125-force-du-destin-septembre_1.pdf (copie archivée)'),
    (r'crise sanitaire sur la situation finani',
     'Bureau, B., Duquerroy, A., Giorgi, J., Lé, M., Scott, S. et Vinas, F. (2021, juillet). L’impact de la crise sanitaire sur la situation financière '
     'des entreprises en 2020 : une analyse sur données individuelles. Banque de France, <em>Document de travail</em>, 824 (extraits). Accessible sur '
     'https://www.banque-france.fr/fr/publications-et-statistiques/publications/limpact-de-la-crise-sanitaire-sur-la-situation-financiere-des-entreprises-en-2020-une-analyse-sur'),
    (r'humanitaire/1410',
     'Chojnicki, X. (2012, novembre). Idées reçues sur l’immigration : une lecture économique. <em>Humanitaire. Enjeux, pratiques, '
     'débats</em>, 33. https://journals.openedition.org/humanitaire/1410'),
    (r'revue-d-economie-politique-2001-4',
     'Jayet, H., Ragot, L. et Rajaonarison, D. (2001). L’immigration : quels effets économiques ? <em>Revue d’économie politique</em>, 111(4), '
     '565–596. https://doi.org/10.3917/redp.114.0565'),
    (r'^INSEE \(décembre 2022\)\. Évolution des émissions carbone',
     'Citepa (2022). Émissions de gaz à effet de serre par secteur en France, 1990-2021. Rapport Secten 2022, traitement SDES. '
     'Accessible sur https://www.citepa.org/fr/secten/'),
    (r'^Rapport 2022 sur l’empreinte carbone en France',
     'SDES (2022, novembre). L’empreinte carbone de la France de 1995 à 2021. Ministère de la Transition écologique. Accessible sur '
     'https://www.statistiques.developpement-durable.gouv.fr/lempreinte-carbone-de-la-france-de-1995-2021'),
    (r'statistiques/2015220',
     'INSEE (2023, février). Immatriculations de voitures particulières neuves par type d’énergie en France métropolitaine (tableau retiré '
     'depuis du site de l’INSEE ; séries à jour : SDES, https://www.statistiques.developpement-durable.gouv.fr/immatriculations-des-voitures-particulieres-en-2022-forte-baisse-dans-le-neuf-comme-dans-loccasion).'),
    (r'cgedd\.fr/prix-immobilier-friggit',
     'Friggit, J. (2023, septembre). Indice du prix des logements rapporté au revenu disponible par ménage. Conseil général de l’environnement '
     'et du développement durable (devenu IGEDD). Accessible sur ' + WB + '20260720141403/https://www.cgedd.fr/prix-immobilier-friggit.pdf (copie archivée)'),
    (r'BDT_PERSPECTIVES_2023_N10',
     'Banque des Territoires (2023). Perspectives : l’étude sur le logement social, édition 2023 (extraits : production, réhabilitation, vente et '
     'démolition de logements). Accessible sur ' + WB + '20231210164215/https://www.banquedesterritoires.fr/sites/default/files/2023-09/'
     'BDT_PERSPECTIVES_2023_N10.pdf (copie archivée)'),
    (r'Benoit-de-Jessey',
     'De Jessey, B. (2023, 21 avril). L’Europe signe-t-elle la mort des cryptos… ou son sauvetage ? <em>Finyear</em>. Accessible sur ' + WB +
     '20241208223005/https://www.finyear.com/L-Actu-vue-par-Benoit-de-Jessey-L-Europe-signe-t-elle-la-mort-des-cryptos-ou-son-sauvetage_a49369.html (copie archivée)'),
    (r'^Heyer E\. Revue de l’OFCE',
     'Heyer, É. (2023). Comment expliquer l’évolution de l’emploi salarié depuis la crise Covid ? Une analyse économétrique sur données '
     'macro-sectorielles. <em>Revue de l’OFCE</em>, 180, 179–206 (extraits). https://doi.org/10.3917/reof.180.0179'),
    (r'grande-demission---mythe-ou-realite',
     'France Travail (2023, 5 mai). « Grande démission » : mythe ou réalité ? Accessible sur '
     'https://www.francetravail.org/accueil/actualites/2023/grande-demission---mythe-ou-realite.html?type=article'),
    (r'coefficient-de-gini-0102201346346',
     'Alternatives économiques (s. d.). Écart entre la répartition des revenus avant et après impôts et coefficient de Gini. Accessible sur ' + WB +
     '20220106083921/https://www.alternatives-economiques.fr/ecart-entre-repartition-revenus-apres-impots-coefficient-de-gini-0102201346346.html (copie archivée)'),
]
_REFS = [(re.compile(m), r) for m, r in REFS]

# Références rétablies document par document (clef « épreuve#k ») : dans les énoncés des CB2 2027 INET interne et INSP, les textes
# des documents 3 à 5 ne correspondent pas aux références qui les annoncent (vérifié sur les sources en ligne le 18 décembre 2026) :
# le document 3 reproduit Le Labo de l’ESS (2021, tome 2), le document 4 la page du CCFD-Terre Solidaire, le document 5 l’article de
# Gonçalves, Morganti et Blanquart (2014) ; le texte de l’étude PIPAME n’y figure pas. Le passage du document 2 n’a pas été retrouvé.
_LABO = 'Le Labo de l’ESS (2021). Les circuits courts économiques et solidaires. https://www.lelabo-ess.org/system/files/2021-01/cc_tome_2_vf_web.pdf'
_CCFD = 'CCFD-Terre Solidaire (2024, 28 août, dernière mise à jour). Le circuit court, un élément essentiel de la souveraineté alimentaire. Page thématique « Circuits courts : équité et qualité ».'
_GONC = 'Gonçalves, A., Morganti, E. et Blanquart, C. (2014). Alimenter les villes par les circuits courts : le défi de la conciliation des politiques publiques et des logiques d’acteurs. <em>Géocarrefour</em>, 89(4).'
REFS_DOC = {}
for _e in ('inet-int-cb2-2027', 'insp-cb2-2027'):
    REFS_DOC[_e + '#2'] = (_LABO + ' (extrait attribué par l’énoncé à ce document ; le passage n’y a pas été retrouvé, source à confirmer)', None)
    REFS_DOC[_e + '#3'] = (_LABO, None)
    REFS_DOC[_e + '#4'] = (_CCFD, 'https://ccfd-terresolidaire.org/combat/souverainete-alimentaire/circuit-court/')
    REFS_DOC[_e + '#5'] = (_GONC, 'https://journals.openedition.org/geocarrefour/9581')


# DGCCRF : documents d'appui des sujets n° 2 (clef « id#s2-j »), références mises au format, sources vérifiées le 18/12/2026
_DG = {
    'dgccrf-cb3-2027#s2-1': ('Bissuel, B. (2021, 10 novembre). Emmanuel Macron met la valeur travail au centre de son action. <em>Le Monde</em>.',
                             'https://www.lemonde.fr/politique/article/2021/11/10/emmanuel-macron-met-la-valeur-travail-au-centre-de-son-action_6101617_823448.html'),
    'dgccrf-cb6-2027#s2-1': ('de Rocquigny, T. (2022, 11 avril). L’immigration profite-t-elle à l’économie ? [Émission de radio]. <em>Entendez-vous l’éco ?</em>, France Culture (extraits retranscrits).',
                             'https://www.radiofrance.fr/franceculture/podcasts/entendez-vous-l-eco/l-immigration-profite-t-elle-a-l-economie-9018042'),
    'dgccrf-gea-cb1-2026#s2-1': ('Sénat (2023, 5 avril). Audition de M. Sébastien Arbola, directeur général-adjoint d’Engie. Mission d’information sur le développement d’une filière de biocarburants, carburants synthétiques durables et hydrogène vert (extraits).',
                                 'https://www.senat.fr/compte-rendu-commissions/20230403/mi_biocarburants.html'),
    'dgccrf-gea-cb2-2026#s2-1': ('Présentation de Natixis (texte de l’énoncé, qui cite entre crochets ses sources, notamment le Document d’enregistrement universel 2023 de Natixis).', None),
    'dgccrf-gea-cb1-2027#s2-1': ('Shein, le géant de l’« ultra fast-fashion », se voit infliger une amende record en France. (2025, 3 juillet). <em>Le Monde</em>.',
                                 'https://www.lemonde.fr/economie/article/2025/07/03/shein-le-geant-de-l-ultra-fast-fashion-se-voit-infliger-une-amende-record-en-france-de-40-millions-d-euros-pour-pratiques-commerciales-trompeuses_6617686_3234.html'),
    'dgccrf-gea-cb1-2027#s2-2': ('Greenwashing : la DGCCRF durcit le ton. (2025, 6 octobre). <em>The Good</em>.',
                                 'https://www.thegood.fr/2025/10/greenwashing-la-dgccrf-durcit-le-ton/'),
    'dgccrf-gea-cb1-2027#s2-3': ('Nomos (2025, 20 octobre). La Direction générale de la concurrence, de la consommation et de la répression des fraudes (DGCCRF) réaffirme son rôle dans la transition écologique avec la publication de trois communiqués. <em>Nomos Paris</em>.',
                                 'https://www.nomosparis.com/la-direction-generale-de-la-concurrence-de-la-consommation-et-de-la-repression-des-fraudes-dgccrf-reaffirme-son-role-dans-la-transition-ecologique-avec-la-publication-de-trois-communiques/'),
    'dgccrf-gea-cb2-2027#s2-1': ('IREDIC (2025, 29 octobre). Les pouvoirs renforcés de la DGCCRF dans l’espace numérique. <em>IREDIC</em>.',
                                 'https://iredic.fr/2025/10/29/les-pouvoirs-renforces-de-la-dgccrf-dans-lespace-numerique/'),
    'dgccrf-gea-cb2-2027#s2-2': ('Autorité de la concurrence (2025, 6 novembre). L’Autorité de la concurrence sanctionne Doctolib à hauteur de 4,665 millions d’euros pour avoir abusé de sa position dominante [Communiqué de presse].',
                                 'https://www.autoritedelaconcurrence.fr/fr/communiques-de-presse/lautorite-de-la-concurrence-sanctionne-doctolib-hauteur-de-4-665-000-euros'),
    'dgccrf-gea-cb2-2027#s2-3': ('Autorité de la concurrence (2026, 8 janvier). 2025 : une année d’action soutenue pour l’Autorité de la concurrence.',
                                 'https://www.autoritedelaconcurrence.fr/fr/article/2025-une-annee-daction-soutenue-pour-lautorite-de-la-concurrence'),
    'dgccrf-gea-cb3-2027#s2-1': ('Le géant du luxe LVMH confronté à une diminution inédite de son activité. (2024, 16 octobre). <em>Le Monde</em>.', None),
    'dgccrf-gea-cb4-2027#s2-1': ('Monoprix : pourquoi Casino investit des centaines de millions d’euros sur cette enseigne. (2024, novembre). Article de presse que l’énoncé attribue au <em>Monde</em> ; la publication d’origine n’a pas été retrouvée.', None),
}
REFS_DOC.update(_DG)


# Corrections de contenu avérées : (clef de document « id#k », texte exact, remplacement)
CONTENU = [
    # Le graphique (source : Citepa, Secten 2022) montre les émissions territoriales par secteur, non l'empreinte carbone (604 Mt en 2021, SDES).
    ('insp-cb2-2025#2', '<strong>L’empreinte carbone en France</strong>',
     '<strong>Émissions de gaz à effet de serre par secteur en France, 1990-2021</strong>'),
    # L'empreinte carbone 2021 se compose de 78 % de CO2, 15 % de CH4 et 7 % de N2O (SDES, 2022) : « NO2 » est une coquille.
    ('insp-cb2-2025#3', '15\xa0% de CH4 et 7\xa0% de NO2', '15\xa0% de CH4 et 7\xa0% de N2O'),
]


# Passages retirés après mise en forme, quel que soit le dossier (demandes de l'auteur, 18/12/2026)
RETRAITS = [
    # France Stratégie, NA 97 : intitulé du tableau, coupé en deux paragraphes
    r'<p[^>]*>\s*Contributions à la redistribution hors retraites en France et en médiane européenne[\s\xa0\u202f]*:?\s*</p>\s*'
    r'<p[^>]*>\s*effets totaux, effets de volume et effet de ciblage\s*</p>',
]


def _chimie(t):
    t = re.sub(r'(?<![\w/.\-])(Mt|t|k?g|kg)?(CO|CH|NO)([2-4])(?![\w/])', r'\1\2<sub>\3</sub>', t)
    t = re.sub(r'(?<![\w/.\-])N2O(?![\w/])', 'N<sub>2</sub>O', t)
    return t


def ref(r):
    """Référence corrigée (motif connu), sinon nettoyée : fragments de texte surligné, adresse répétée."""
    import biblio as _bb
    for m, nouv in _REFS:
        if m.search(r):
            return _bb.initiale_unique(nouv)
    r = re.sub(r'#(?::~:|%3A~%3A)text\S*', '', r)
    r = re.sub(r'(https?://\S+)\s+\1', r'\1', r)
    def double(m):
        u, v = m.group(1), m.group(2)
        return v if v.startswith(u) else (u if u.startswith(v) else m.group(0))
    r = re.sub(r'(https?://\S+)\s+(https?://\S+)', double, r)
    return _bb.initiale_unique(r)


# ---------------------------------------------------------------- mise en forme des documents reproduits
GARDE_TIRET = {'crypto', 'Royaume', 'celle', 'celles', 'celui', 'ceux', 'ci', 'États', 'Etats', 'femmes', 'socio', 'sous', 'Au', 'au',
               'vingt', 'quatre', 'elle', 'elles', 'lui', 'eux', 'à', 'a', 'sur', 'gagnant', 'demi', 'ex', 'bien', 'plus', 'anti', 'non',
               'peut', 'est', 'semi', 'post', 'pré', 'auto', 'néo', 'quasi', 'mi', 'Nord', 'Sud', 'Pays', 'Saint', 'Sainte', 'grand', 'Grand'}
FIN_LIEE = {'de', 'du', 'des', 'la', 'le', 'les', 'l’', 'à', 'au', 'aux', 'en', 'et', 'ou', 'dont', 'environ', 'contre', 'par', 'sur',
            'pour', 'avec', 'que', 'qu’', 'soit', 'entre', 'près', 'plus', 'moins', 'de', 'd’', 'un', 'une', 'sont', 'est', 'était',
            'atteint', 'atteignait', 'représente', 'représentait', 'représentent', 'à hauteur de', 'dans', 'sous', 'avant', 'après'}
PARASITE = re.compile(r'^(?:\*|Résumé\s*[–—-]|Abstract\s*[–—-]|Keywords?\s*:|Mots[- ]cl[eé]f?s?\s*:|Codes? JEL|JEL Classification|'
                      r'Citation\s*:|Reçu (?:le|en) |Les jugements et opinions exprimés|Nous remercions|Voir article de recherche|'
                      r'Economie et Statistique / Economics|\d*\s*ECONOMIE ET STATISTIQUE|Voir page suivante\.?$|Document n°\s*\d+\.|Direction générale du Trésor$)', re.I)
LEGENDE = re.compile(r'^(?:Figure|Graphique|Tableau|Carte|Encadré|Schéma|Illustration)\s+[\dIVXLA-Z]+[a-z]?\b', re.I)
NOTE = re.compile(r'^(?:Sources?|Champ|Notes?|Lecture|Guide de lecture|Source et champ|Unités?|Clé de lecture|Méthodologie)\s*:', re.I)


def _txt(el):
    return _html.unescape(el.get_text(' ', strip=True)) if el is not None else ''


def _texte(s):
    """Corrections au niveau du texte : césures héritées du PDF, espaces doubles."""
    s = re.sub('\xad\\s+', '', s)
    s = s.replace('\xad', '-')
    s = re.sub(r'(\w)[‐‑]\s+(\w)', r'\1\2', s)            # tirets insécables de césure : « d’admi‑ nistration »

    def tiret(m):
        g, d = m.group(1), m.group(2)
        mot = re.split(r'[\s’\'(«]', g)[-1]
        if mot in GARDE_TIRET or d[0].isdigit() or mot[-1].isdigit() or d.startswith(('entrepreneur', 'actif')) or d[0].isupper():
            return f'{g}-{d}'
        return g + d
    s = re.sub(r'([^\s<>]*[a-zà-ÿ])- (\w+)', tiret, s)
    return s


def _joindre(a, b):
    if a.contents and isinstance(a.contents[-1], NavigableString):
        a.contents[-1].replace_with(a.contents[-1].rstrip() + ' ')
    else:
        a.append(' ')
    for c in list(b.contents):
        a.append(c)
    b.decompose()


def _suite(ta, tb):
    """Vrai si le paragraphe tb continue la phrase laissée ouverte par ta."""
    if ta and tb and re.match(r'[%»]', tb):
        return True
    if not ta or not tb or re.search(r'[.!?:;»”…]$', ta) or (ta.endswith(')') and len(ta) < 120):
        return False
    if re.match(r'[%,;.)\]»]', tb):
        return True
    if re.match(r'(?:—|–)\s', tb):
        return len(ta) > 160 and not re.search(r'[,;]$', ta)
    if re.match(r'(?:vu |considérant|-\s|\(?\d+\)|[a-z]\))', tb):
        return False
    mot = ta.split()[-1].lower()
    if re.match(r'[a-zà-ÿ]', tb):
        return True
    if re.match(r'[\d(]', tb) and (ta.endswith(',') or mot in FIN_LIEE or mot.startswith('(') or len(ta) > 160):
        return not LEGENDE.match(ta) and not NOTE.match(ta)
    return False


def _fusionner(soup):
    """Réunit les paragraphes (ou éléments de liste) coupés au milieu d'une phrase, y compris par-dessus un tableau
    ou une figure intercalés par la mise en page d'origine."""
    change = True
    while change:
        change = False
        for b in soup.find_all('p'):
            tb = _txt(b)
            if not tb or b.find('img') or b.find_parent(['table', 'li']) or 'doc-note' in (b.get('class') or []) \
                    or b.find_parent(class_='doc-notes') is not None:
                continue
            prec = b.find_previous_sibling()
            if prec is None:
                continue
            if prec.name == 'p' and not prec.find('img'):
                if _suite(_txt(prec), tb):
                    _joindre(prec, b); change = True; break
                continue
            if prec.name in ('ol', 'ul'):
                li = prec.find_all('li')
                if li and _suite(_txt(li[-1]), tb):
                    cible = li[-1].find_all('p')
                    _joindre(cible[-1] if cible else li[-1], b); change = True; break
                continue
            # par-dessus un tableau, une image ou une légende : seulement si tb commence par une minuscule
            if not re.match(r'[a-zà-ÿ]', tb):
                continue
            x = prec
            while x is not None and (x.name != 'p' or x.find('img') or LEGENDE.match(_txt(x)) or NOTE.match(_txt(x))):
                x = x.find_previous_sibling()
            if x is not None and x is not prec and _suite(_txt(x), tb) and not re.search(r'[.!?:;»”…]$', _txt(x)):
                _joindre(x, b); change = True; break


def _incises(soup):
    """Tiret d'incise pris pour une puce par la conversion : « … gâchée</p><ul><li>certains mineurs… » → « … gâchée — certains mineurs… »."""
    for ul in soup.find_all('ul'):
        p = ul.find_previous_sibling()
        li = ul.find('li')
        if p is None or p.name != 'p' or li is None:
            continue
        ta, tl = _txt(p), _txt(li)
        if ta and tl and re.match(r'[a-zà-ÿ]', tl) and not re.search(r'[.!?:;,»”…]$', ta):
            p.append(' — ')
            cible = li.find('p') or li
            for c in list(cible.contents):
                p.append(c)
            li.decompose()
            if not ul.find('li'):
                ul.decompose()
            else:
                for li2 in ul.find_all('li', recursive=False):
                    np_ = soup.new_tag('p')
                    c2 = li2.find('p') or li2
                    for c in list(c2.contents):
                        np_.append(c)
                    ul.insert_before(np_)
                ul.decompose()


def _images(soup):
    """Image ancrée au milieu d'un paragraphe de texte : l'image passe dans son propre paragraphe, après le texte."""
    for p in soup.find_all('p'):
        imgs = p.find_all('img')
        if not imgs or p.find_parent('table') or not _txt(p):
            continue
        np_ = soup.new_tag('p')
        for im in imgs:
            np_.append(im.extract())
        p.insert_after(np_)


def _br(soup):
    """<br> hors des tableaux : fin de paragraphe."""
    for p in soup.find_all('p'):
        if p.find_parent(['table']) or not p.find('br'):
            continue
        morceaux, cur = [], []
        for c in list(p.contents):
            if getattr(c, 'name', None) == 'br':
                morceaux.append(cur)
                cur = []
            else:
                cur.append(c)
        morceaux.append(cur)
        morceaux = [m for m in morceaux if ''.join(str(x) for x in m).strip()]
        if len(morceaux) <= 1:
            for b in p.find_all('br'):
                b.decompose()
            continue
        prec = p
        for m in morceaux:
            np_ = soup.new_tag('p')
            for x in m:
                np_.append(x.extract() if hasattr(x, 'extract') else x)
            prec.insert_after(np_)
            prec = np_
        p.decompose()


def _titres_courants(soup):
    """Supprime titres courants et numéros de page répétés (trois occurrences ou plus)."""
    from collections import Counter
    ps = soup.find_all('p', recursive=False)
    c = Counter(_txt(p) for p in ps)
    for p in ps:
        t = _txt(p)
        # un paragraphe vide (image seule, tableau) n'est jamais un titre courant
        if t and not p.find(['img', 'table']) and c[t] >= 3 and len(t) < 140 and not NOTE.match(t) and not LEGENDE.match(t):
            p.decompose()


def _classer(soup):
    """Intertitres, légendes et notes de source dans des classes uniformes (y compris pour les classes posées à l'import)."""
    for p in soup.find_all('p'):
        if p.find_parent(['table', 'aside']) or (p.find_parent(class_='doc-notes') is not None):
            continue
        t = _txt(p)
        cl = p.get('class') or []
        if not t or p.find('img'):
            continue
        if not re.search(r'[A-Za-zÀ-ÿ]{3}', t) or (t.startswith('(') and t.endswith(')') and len(t) < 30):
            if 'doc-inter' in cl:
                del p['class']
            continue
        t2 = re.sub(r'^(\d),(\d)\s', r'\1.\2 ', t)
        if t2 != t:
            for n in p.find_all(string=True):
                if n.strip():
                    n.replace_with(re.sub(r'^(\s*\d),(\d)\s', r'\1.\2 ', str(n)))
                    break
        if NOTE.match(t) or (t.startswith('(') and 'http' in t and len(t) < 200):
            p['class'] = 'doc-note'
            continue
        if t.lower().startswith('encadré') and len(t) < 160:
            p['class'] = 'doc-inter'
            continue
        if LEGENDE.match(t) and len(t) < 260:
            p['class'] = 'doc-legende'
            continue
        if 'doc-legende' in cl:
            del p['class']
            cl = []
        if p.find_parent('li') is not None:
            continue
        fort = p.find(['strong', 'b'])
        tout_gras = fort is not None and _txt(fort) == t
        suiv = p.find_next_sibling()
        court = len(t) < 150 and not (len(t) > 110 and t.endswith('.')) and not (len(t) > 80 and t.endswith(':'))
        if 'doc-inter' in cl and not court:
            del p['class']
            continue
        if p.parent is not soup and p.parent.name not in ('div', 'blockquote', 'section'):
            continue
        if court and (tout_gras or 'doc-inter' in cl or (not re.search(r'[.,;:]$', t) and suiv is not None and suiv.name == 'p'
                      and len(_txt(suiv)) > len(t) and re.match(r'[A-ZÀ-ÖØ-Ý«0-9]', _txt(suiv) or 'x'))):
            if tout_gras:
                fort.unwrap()
            p['class'] = 'doc-inter'


def _orphelines(soup):
    """Titre de graphique dont le graphique n'a pas été reproduit (image absente de la source) : supprimé avec sa source."""
    def objet(x):
        return x is not None and (x.name in ('div', 'table', 'figure') or x.find('img') is not None)
    for p in soup.find_all('p', class_='doc-legende'):
        if not re.match(r'(?:Figure|Graphique|Carte|Schéma)', _txt(p), re.I):
            continue
        nx, pv = p.find_next_sibling(), p.find_previous_sibling()
        if objet(nx) or objet(pv) or (nx is not None and 'doc-legende' in (nx.get('class') or []) and objet(nx.find_next_sibling())):
            continue
        if any(objet(x) for x in p.find_next_siblings(limit=3)):
            continue   # graphique présent un peu plus loin, après une note
        while nx is not None and nx.name == 'p' and not nx.find('img') and ('doc-note' in (nx.get('class') or []) or len(_txt(nx)) < 15):
            suiv = nx.find_next_sibling()
            nx.decompose()
            nx = suiv
        p.decompose()


def _source_tete(soup):
    """Ligne « Source : … https://… » placée en tête du document : elle répète la référence et son lien, déjà affichés."""
    for p in soup.find_all(['p'], recursive=False)[:3]:
        t = _txt(p)
        if re.match(r'(?i)sources?\s*:', t) and 'http' in t:
            p.decompose()


def _parasites(soup):
    for p in soup.find_all(['p', 'li'], recursive=True):
        t = _txt(p)
        if t and PARASITE.match(t):
            par = p.find_parent(['ol', 'ul'])
            p.decompose()
            if par is not None and not par.find('li'):
                par.decompose()


def _notes_fin(soup):
    """Notes de fin produites par la conversion (aside.footnotes) au format commun des notes de document."""
    for a in soup.find_all('aside'):
        ol = a.find('ol')
        div = soup.new_tag('div', attrs={'class': 'doc-notes'})
        for i, li in enumerate(ol.find_all('li', recursive=False) if ol else [], 1):
            for r in li.find_all('a'):
                if r.get('role') == 'doc-backlink' or 'footnote-back' in (r.get('class') or []) or _txt(r).startswith('↩'):
                    r.decompose()
            p = soup.new_tag('p', attrs={'class': 'doc-note'})
            n = soup.new_tag('span', attrs={'class': 'dn-n'}); n.string = str(i)
            t = soup.new_tag('span', attrs={'class': 'dn-t'})
            src = li.find_all('p') or [li]
            for k, q in enumerate(src):
                if k:
                    t.append(' ')
                for c in list(q.contents):
                    t.append(c)
            for x in t.find_all(string=re.compile('↩')):
                x.replace_with(re.sub(r'\s*↩\ufe0e?\ufe0f?', '', str(x)))
            p.append(n); p.append(t); div.append(p)
        a.replace_with(div)


def _vides(soup):
    for p in soup.find_all('p'):
        if not _txt(p) and not p.find('img'):
            p.decompose()
    for l in soup.find_all(['ol', 'ul']):
        if not l.find('li'):
            l.decompose()


def nettoyer(h, cle=''):
    if cle in REMPLACEMENTS:
        return REMPLACEMENTS[cle](cle)
    for c, a, b in CONTENU:
        if c == cle:
            h = h.replace(a, b)
    h = _texte(h)
    soup = BeautifulSoup(h, 'html.parser')
    for f in TRAITEMENTS.get(cle, ()):
        f(soup)
    _images(soup)
    _br(soup)
    _incises(soup)
    _fusionner(soup)
    _parasites(soup)
    _titres_courants(soup)
    _notes_fin(soup)
    _vides(soup)
    _fusionner(soup)
    _source_tete(soup)
    _classer(soup)
    _orphelines(soup)
    s = str(soup)
    for a, b in APPELS.get(cle, ()):
        s = re.sub(r'(?<![\w])' + re.escape(a) + r'(?=[\s,.;:)»’<]|$)', b.replace('\\', r'\\'), s)
    for r_ in RETRAITS:
        s = re.sub(r_, '', s)
    # renvois à des figures que le document ne reproduit pas (aucune image) : retirés (demande de l'auteur, 18/12/2026)
    if '<img' not in s and '<table' not in s:
        _leg = set(re.findall(r'>\s*Figure[\s\xa0\u202f]*(\d+)', s))
        def _renvoi(m):
            nums = re.findall(r'\d+', m.group(0))
            return m.group(0) if any(n in _leg for n in nums) else ''
        s = re.sub(r'\s*\((?:<em>)?(?:voir )?figures?[\s\xa0\u202f][^()<]{0,40}(?:</em>)?\)', _renvoi, s)
    s = re.sub(r'>([^<]*)<', lambda m: '>' + _chimie(m.group(1)) + '<', s)
    s = re.sub(r'[ \t]{2,}', ' ', s)
    s = re.sub(r'\s+([,.])(?=\s|<|$)', r'\1', s)
    return s


# ---------------------------------------------------------------- traitements propres à certains documents
ARTICLE_ES = None


def _article_es(cle):
    """Allègre, Périvier et Pucci (2021), Économie et statistique, 526-527 : la version importée mêlait colonnes, notes de bas de page,
    en-têtes de page, résumés et bibliographie. Le corps de l'article est repris de la version PDF publiée par l'INSEE (Licence ouverte),
    paragraphe par paragraphe, avec ses tableaux ; les figures (graphiques non reproduits), notes et bibliographie sont omises.
    Voir outils/construction/annales_donnees/doc_allegre2021.html. Le dossier INET interne s'arrêtait à la fin de la partie 1."""
    global ARTICLE_ES
    if ARTICLE_ES is None:
        import os
        ARTICLE_ES = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'annales_donnees', 'doc_allegre2021.html'),
                          encoding='utf-8').read()
    h = ARTICLE_ES
    # renvois aux figures (non reproduites) et à l'annexe en ligne, retirés (demande de l'auteur, 18/12/2026)
    h = re.sub(r'[\x08\s]*Lien vers l’Annexe en ligne[\s\u202f]*:[\s\u202f]*\S+?(?=</p>)', '', h)
    h = re.sub(r'\s*\((?:voir )?Annexes? en ligne[^()]*\)', '', h)
    h = re.sub(r',\s*voir Annexe en ligne[\s\u202f]*C\d\)', ')', h)
    h = re.sub(r'\(figures?[\s\u202f][IVX]+(?:-[AB])?(?:(?:, | et )[IVX]+(?:-[AB])?)*(?: et |, )(tableau[^)]*)\)', r'(\1)', h)
    h = re.sub(r'\s*\(figures?[\s\u202f][IVX]+(?:-[AB])?(?:(?:, | et )[IVX]+(?:-[AB])?)*\)', '', h)
    h = h.replace('\x08', '')
    if cle.startswith('inet-int'):
        i = h.index('pour cette configuration de revenu.')
        h = h[:h.index('</p>', i) + 4]
    return h


# Appels de note collés au mot (les notes elles-mêmes ne sont pas reproduites) : (forme fautive, forme corrigée)
APPELS = {
    'dh-cb2-2027#1': [('transactions1', 'transactions'), ('Wallet2', 'Wallet'), ('Dash3', 'Dash'), ('fonds4', 'fonds'), ('cryptomonnaies5', 'cryptomonnaies')],
    'dh-cb5-2027#3': [('l’autre70', 'l’autre')],
    'inet-int-cb2-2027#6': [('20211', '2021')],
    'inet-int-cb6-2027#1': [('20181', '2018'), ('IBM2', 'IBM'), ('19883', '1988'), ('algorithme4', 'algorithme'), ('portefeuille5', 'portefeuille'), ('terme6', 'terme'), ('calcul7', 'calcul'), ('transaction8', 'transaction'), ('individuellement9', 'individuellement'), ('boursière10', 'boursière'), ('blockchains11', 'blockchains'), ('institutionnels12', 'institutionnels'), ('Europe13', 'Europe'), ('d’État14', 'd’État')],
    'insp-cb3-2027#5': [('subsidiaire11', 'subsidiaire'), ('d’Osnabrück12', 'd’Osnabrück'), ('201610', '2016'), ('mobilité18', 'mobilité')],
    'insp-cb6-2027#11': [('rapidement1', 'rapidement'), ('blockchain2', 'blockchain'), ('mois3', 'mois'), ('Ethereum4', 'Ethereum'), ('remplies5', 'remplies'), ('tokens)6', 'tokens)'), ('20187', '2018'), ('élevés8', 'élevés'), ('portefeuille10', 'portefeuille'), ('l’instant11', 'l’instant'), ('DeFi12', 'DeFi'), ('blockchain13', 'blockchain'), ('ciblé15', 'ciblé'), ('202114', '2021'), ('utilisées16', 'utilisées'), ('significatifs17', 'significatifs'), ('spécifiques18', 'spécifiques'), ('investisseurs19', 'investisseurs'), ('confidentialité20', 'confidentialité'), ('plateformes21', 'plateformes'), ('consultation22', 'consultation')],
    'insp-cb2-2026#1': [('établissement6', 'établissement'), ('comptes3', 'comptes'), ('effectifs4', 'effectifs')],
    'insp-cb3-2026#3': [('20202', '2020')],
    'insp-cb3-2026#9': [('IFOP5', 'IFOP'), ('Montaigne7', 'Montaigne')],
    'insp-cb3-2026#13': [('octobre1', 'octobre')],
}


REMPLACEMENTS = {'insp-cb1-2027#11': _article_es, 'inet-int-cb1-2027#11': _article_es}
TRAITEMENTS = {}


def deplacer_notes(docs):
    """La conversion a parfois rattaché au dernier document les notes de fin d'un document antérieur (appels <sup>n</sup>
    sans notes) : on les rend au document qui les appelle, quand le nombre d'appels et de notes coïncide."""
    docs = [dict(d) for d in docs]
    for j, d in enumerate(docs):
        h = d.get('html') or ''
        m = re.search(r'<aside class="footnotes[^"]*">.*?</aside>', h, re.S)
        if not m or re.search(r'<sup>\s*\d+\s*</sup>', h):
            continue
        nb = len(re.findall(r'<li[ >]', m.group(0)))
        for i in range(j):
            hi = docs[i].get('html') or ''
            if len(re.findall(r'<sup>\s*\d+\s*</sup>', hi)) == nb and 'footnotes' not in hi and 'doc-notes' not in hi:
                docs[i]['html'] = hi + m.group(0)
                docs[j]['html'] = h.replace(m.group(0), '')
                break
    return docs


def traiter(d, cle=''):
    """Copie du document avec référence corrigée et corps nettoyé."""
    d = dict(d)
    d['_cle'] = cle
    if cle in REFS_DOC:
        d['ref'], d['lien'] = REFS_DOC[cle]
    elif d.get('ref'):
        d['ref'] = ref(d['ref'])
    if d.get('ouvert') and d.get('html'):
        d['html'] = nettoyer(d['html'], cle)
    return d


# INSP : références des documents protégés reprises au format (lot C2c-2, 18/12/2026)
REFS_DOC.update({
    'insp-cb2-2026#6': ('Hendren, N. et Sprung-Keyser, B. (2020, février). <em>A Unified Welfare Analysis of Government Policies</em> [document de travail]. Université Harvard (publié ensuite dans le <em>Quarterly Journal of Economics</em>, 135(3)).',
                        'https://scholar.harvard.edu/sites/scholar.harvard.edu/files/hendren/files/welfare_vnber.pdf'),
    'insp-cb3-2026#5': ('France Info (2020, avril). #EtAprès : déménager, démissionner, changer d’alimentation… « Vous nous avez raconté vos envies de changement après la crise du coronavirus » [témoignages]. <em>francetvinfo.fr</em>.',
                        'https://www.francetvinfo.fr/sante/maladie/coronavirus/etapres-demenager-demissionner-changer-d-alimentation-vous-nous-avez-raconte-vos-envies-de-changement-apres-la-crise-du-coronavirus_3928675.html'),
    'insp-cb3-2026#7': ('Organisation mondiale de la santé et Organisation internationale du Travail (2022, 2 février). Des changements cruciaux sont nécessaires pour protéger la santé des travailleurs en télétravail [communiqué].',
                        'https://www.who.int/fr/news/item/02-02-2022-crucial-changes-needed-to-protect-workers-health-while-teleworking'),
    'insp-cb3-2026#11': ('Organisation internationale du Travail (2022). <em>Rapport mondial sur les salaires 2022-23 : l’impact de l’inflation et du COVID-19 sur les salaires et le pouvoir d’achat</em> (extraits).',
                         'https://www.ilo.org/fr/publications/flagship-reports/rapport-mondial-sur-les-salaires-2022-23-limpact-de-linflation-et-du-covid-1'),
    'insp-cb4-2026#4': ('INRAE (2024, février). Résultat économique des exploitations agricoles et revenu des agriculteurs : une très grande hétérogénéité.',
                        'https://www.inrae.fr/actualites/resultat-economique-exploitations-agricoles-revenu-agriculteurs-tres-grande-heterogeneite'),
    'insp-cb4-2026#6': ('Pour une autre PAC (2023, juillet). Comprendre la PAC.', 'https://pouruneautrepac.eu/comprendre-la-pac/'),
    'insp-cb4-2026#7': ('Crise des agriculteurs : ces chiffres qui révèlent l’ampleur du problème. (2024, janvier). <em>Les Échos</em>.',
                        'https://www.lesechos.fr/industrie-services/conso-distribution/crise-des-agriculteurs-ces-chiffres-qui-revelent-lampleur-du-probleme-2070964'),
    'insp-cb4-2026#8': ('Bagaoui, R. (1988). <em>L’État et la transformation de la production agricole : le cas de « l’agriculture de groupe » au Saguenay–Lac-Saint-Jean</em>. Université du Québec à Chicoutimi (extraits du résumé).',
                        'https://doi.org/10.1522/1454254'),
    'insp-cb4-2026#9': ('Jeunes Agriculteurs (s. d.). Financer son projet.', 'https://www.jeunes-agriculteurs.fr/devenir-agriculteur/financer-son-projet/'),
    'insp-cb4-2026#10': ('Berthelier, P. et Lipchitz, A. (2005). Quel rôle joue l’agriculture dans la croissance et le développement ? <em>Revue Tiers Monde</em>, 183(3), 603–624 (extraits).',
                         'https://shs.cairn.info/revue-tiers-monde-2005-3-page-603'),
})

REFS_DOC.update({
    'insp-cb2-2025#6': ('Les voitures électriques représentent 12 % des ventes de véhicules neufs, mais moins de 1 % du parc automobile. (2022, 17 octobre). <em>Le Monde</em>, Les Décodeurs.',
                        'https://www.lemonde.fr/les-decodeurs/article/2022/10/17/les-voitures-electriques-representent-12-des-ventes-de-vehicules-neufs-mais-moins-de-1-du-parc-automobile_6146188_4355770.html'),
    'insp-cb2-2025#7': ('Statista (2022, octobre). Mobilité électrique : la Norvège mène la charge [infographie].',
                        'https://fr.statista.com/infographie/17401/parts-de-marche-voitures-electriques-par-pays/'),
    'insp-cb2-2025#8': ('Comment la loi climat va laminer l’automobile. (2021, 13 avril). <em>Le Point</em>.',
                        'https://www.lepoint.fr/automobile/comment-la-loi-climat-va-laminer-l-automobile-13-04-2021-2421865_646.php'),
    'insp-cb2-2025#11': ('Engie (2023, mai). Tout ce que vous avez toujours voulu savoir sur le recyclage des batteries de voiture électrique (extraits). <em>Engie Mobilité verte</em>.',
                         'https://mobiliteverte.engie.fr/conseils-et-actualites/vehicule-electrique/recyclage-batterie-voiture-electrique.html'),
    'insp-cb2-2025#12': ('Voitures électriques : le double défi de la recharge. (s. d.). <em>Les Échos</em> (extraits).',
                         'https://www.lesechos.fr/industrie-services/automobile/voitures-electriques-le-double-defi-de-la-recharge-1941824'),
    'insp-cb3-2025#6': ('2023, l’année de tous les dangers pour les PME. (2023, janvier). <em>Les Échos</em>.',
                        'https://business.lesechos.fr/entrepreneurs/gestion-finance/0703008885468-2023-l-annee-de-tous-les-dangers-pour-les-pme-350569.php'),
    'insp-cb3-2025#7': ('CPME (2022, novembre). Résultats de l’enquête CPME sur la situation de l’emploi et des salaires dans les TPE/PME [communiqué] (extraits).',
                        'https://www.cpme.fr/espace-presse/communiques-de-presse/resultats-de-lenquete-cpme-sur-la-situation-de-lemploi-et-des-salaires-dans-les-tpepme'),
    'insp-cb4-2025#2': ('Nexity (2023, juin). L’évolution des prix de l’immobilier sur 10 ans.',
                        'https://www.nexity.fr/guide-immobilier/conseils-achat/tendance-du-marche/evolution-des-prix-de-l-immobilier-sur-10-ans'),
    'insp-cb4-2025#3': ('Statista (2023, juin). Indice des prix à la consommation du logement et des énergies en France entre 2018 et 2023.',
                        'https://fr.statista.com/statistiques/507488/indices-prix-consommation-logement-et-energies-france/'),
    'insp-cb4-2025#5': ('Notaires de France (2023, mai). Marché immobilier : tendances et évolutions des prix de l’immobilier (avril 2023).',
                        'https://www.notaires.fr/fr/article/marche-immobilier-tendances-et-evolutions-des-prix-de-limmobilier-avril-2023'),
    'insp-cb5-2025#1': ('Bien gérer l’eau, ce bien public… et privé. (2015, janvier). <em>La Tribune</em>.',
                        'https://www.latribune.fr/opinions/tribunes/20150129tribc6700d49c/bien-gerer-l-eau-ce-bien-public-et-prive.html'),
    'insp-cb5-2025#2': ('Verdier, J. et Viollet, P.-L. (2015). Les tensions sur l’eau en Europe et dans le bassin méditerranéen. Des crises de l’eau d’ici 2050 ? <em>La Houille Blanche</em>, 2015(6) (extraits).',
                        'https://www.shf-lhb.org/articles/lhb/abs/2015/06/lhb20150075/lhb20150075.html'),
    'insp-cb5-2025#3': ('Manier, B. (2023, 9 mai). Dans un monde qui a soif, il faut gérer l’eau autrement. <em>Alternatives économiques</em> (extraits).',
                        'https://www.alternatives-economiques.fr/benedicte-manier/un-monde-a-soif-faut-gerer-leau-autrement/00106806'),
    'insp-cb5-2025#4': ('Barnett, C. (2022, 15 décembre). Crise de l’eau en Europe : la situation est plus grave que ce que l’on pensait. <em>National Geographic</em>.',
                        'https://www.nationalgeographic.fr/environnement/2022/12/crise-de-leau-en-europe-la-situation-est-plus-grave-que-ce-que-lon-pensait'),
    'insp-cb5-2025#5': ('Guillén, R. et Peyret, V. (2023, juin). Ces puces électroniques qui accaparent l’« or bleu » des Alpes. <em>Le Monde diplomatique</em> (extraits).',
                        'https://www.monde-diplomatique.fr/2023/06/GUILLEN/65863'),
    'insp-cb5-2025#6': ('Ghiotti, S. et Rivière-Honegger, A. (2023). L’eau douce, gestion d’une ressource menacée : gouvernance de l’eau et dynamiques territoriales. <em>A3 Magazine</em> (extraits).',
                        'https://art-dev.cnrs.fr/images/Medias/Presse/2023-Ghiotti-A3-Magazine.pdf'),
    'insp-cb5-2025#7': ('Baechler, L. (2012). La bonne gestion de l’eau : un enjeu majeur du développement durable. <em>L’Europe en formation</em>, 365, 3–21.',
                        'https://doi.org/10.3917/eufor.365.0003'),
})

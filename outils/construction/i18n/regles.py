# -*- coding: utf-8 -*-
"""Règles automatiques de la version anglaise : auteurs institutionnels, citations, notices, nombres, formules."""
import re

NB = '\xa0'
INST = {
    'Fonds monétaire international': 'International Monetary Fund', 'Banque centrale européenne': 'European Central Bank',
    'BCE': 'European Central Bank', 'OCDE': 'OECD', 'Banque mondiale': 'World Bank',
    'article 34 de la Constitution': 'Article 34 of the Constitution', 'Déclaration de 1789': 'Declaration of 1789',
    'Déclaration des droits de l’homme et du citoyen de 1789': 'Declaration of the Rights of Man and of the Citizen of 1789',
    'préambule de la Constitution de 1946': 'preamble to the 1946 Constitution', 'préambule de 1946': 'preamble of 1946',
    'Commission européenne': 'European Commission', 'Conseil de l’Union européenne': 'Council of the European Union',
    'Conseil européen': 'European Council', 'Union européenne': 'European Union', 'Parlement européen': 'European Parliament',
    'Observatoire législatif du Parlement européen': 'European Parliament Legislative Observatory',
    'Parlement européen, Observatoire législatif': 'European Parliament, Legislative Observatory',
    'Organisation mondiale du commerce': 'World Trade Organization', 'Organisation mondiale de la santé': 'World Health Organization',
    'Organisation internationale du travail': 'International Labour Organization',
    'Organisation des Nations unies': 'United Nations', 'Nations unies': 'United Nations', 'ONU Climat': 'UN Climate Change',
    'Organisation météorologique mondiale': 'World Meteorological Organization',
    'Organisation des pays exportateurs de pétrole': 'Organization of the Petroleum Exporting Countries',
    'Organisation du traité de l’Atlantique Nord': 'North Atlantic Treaty Organization',
    'Programme des Nations Unies pour le développement': 'United Nations Development Programme',
    'Programme des Nations unies pour le développement': 'United Nations Development Programme',
    'Programme des Nations unies pour l’environnement': 'United Nations Environment Programme',
    'CNUCED': 'UNCTAD', 'GAFI': 'FATF', 'Banque des règlements internationaux': 'Bank for International Settlements',
    'Agence internationale de l’énergie': 'International Energy Agency', 'Cour des comptes européenne': 'European Court of Auditors',
    'Autorité bancaire européenne': 'European Banking Authority', 'ESMA': 'European Securities and Markets Authority',
    'Autorité européenne des marchés financiers': 'European Securities and Markets Authority',
    'Cour de justice de l’Union européenne': 'Court of Justice of the European Union',
    'Cour de justice des Communautés européennes': 'Court of Justice of the European Communities',
    'Académie royale des sciences de Suède': 'Royal Swedish Academy of Sciences', 'Groupe des Vingt': 'G20',
    'Groupe des vingt': 'G20', 'Comité de Bâle sur le contrôle bancaire': 'Basel Committee on Banking Supervision',
    'Forum économique mondial': 'World Economic Forum', 'Office européen des brevets': 'European Patent Office',
    'République fédérale d’Allemagne': 'Federal Republic of Germany', 'Office international de l’eau': 'International Office for Water',
    'ministère des Finances du Japon': 'Ministry of Finance of Japan', 'ministère des Finances de Norvège': 'Norwegian Ministry of Finance',
    'ministère des Finances du Sri Lanka': 'Ministry of Finance of Sri Lanka',
    'Centre virtuel de la connaissance sur l’Europe': 'Centre virtuel de la connaissance sur l’Europe',
    'Département du Trésor des États-Unis': 'U.S. Department of the Treasury', 'Cour suprême des États-Unis': 'Supreme Court of the United States',
    'Bureau du recensement des États-Unis': 'U.S. Census Bureau', 'Agence télégraphique bulgare': 'Bulgarian News Agency',
    'Banque nationale suisse': 'Swiss National Bank', 'Banque du Canada': 'Bank of Canada',
    'Banque de réserve d’Australie': 'Reserve Bank of Australia', 'Gouvernement du Canada': 'Government of Canada',
    'Administration d’État des changes de Chine': 'State Administration of Foreign Exchange of China',
    'Administration d’État des changes': 'State Administration of Foreign Exchange',
    'Centre international de recherche sur le cancer': 'International Agency for Research on Cancer',
    'Institut international du développement durable': 'International Institute for Sustainable Development',
    'Centre commun de recherche de la Commission européenne': 'European Commission Joint Research Centre',
    'Mécanisme européen de stabilité': 'European Stability Mechanism', 'Conseil de résolution unique': 'Single Resolution Board',
    'Table ronde mondiale sur la dette souveraine': 'Global Sovereign Debt Roundtable',
    'Institut universitaire européen': 'European University Institute', 'Convention sur la diversité biologique': 'Convention on Biological Diversity',
    'Bureau indépendant d’évaluation du FMI': 'IMF Independent Evaluation Office',
    'Service européen pour l’action extérieure': 'European External Action Service',
    'Office des publications de l’Union européenne': 'Publications Office of the European Union',
    'États généraux des Pays-Bas': 'States General of the Netherlands',
    'Comité européen du risque systémique': 'European Systemic Risk Board', 'ESRB': 'European Systemic Risk Board',
    'Conseil de stabilité financière': 'Financial Stability Board', 'Banque européenne d’investissement': 'European Investment Bank',
    'Groupe d’experts intergouvernemental sur l’évolution du climat': 'Intergovernmental Panel on Climate Change', 'GIEC': 'IPCC',
    'Assemblée nationale': 'Assemblée nationale', 'Sénat': 'Sénat', 'Agence européenne pour l’environnement': 'European Environment Agency',
    'Banque d’Angleterre': 'Bank of England', 'Réserve fédérale': 'Federal Reserve', 'Banque du Japon': 'Bank of Japan', 'Banque de Finlande': 'Bank of Finland', 'Groupe international des importateurs de gaz naturel liquéfié': 'International Group of Liquefied Natural Gas Importers', 'Quotidien du peuple': 'People’s Daily',
    # sigles écrits en toutes lettres (23 décembre 2026, 20 h 23) : nom anglais officiel des institutions internationales
    'Système d’information sur les marchés agricoles': 'Agricultural Market Information System',
    'Groupe consultatif européen sur l’information financière': 'European Financial Reporting Advisory Group',
    'Autorité européenne des assurances et des pensions professionnelles': 'European Insurance and Occupational Pensions Authority',
    'Agence de l’Union européenne pour la cybersécurité': 'European Union Agency for Cybersecurity',
    'Agence européenne pour la sécurité et la santé au travail': 'European Agency for Safety and Health at Work',
    'Fonds international de développement agricole': 'International Fund for Agricultural Development',
    'Chambre de commerce internationale': 'International Chamber of Commerce',
    'Organisation internationale des commissions de valeurs': 'International Organization of Securities Commissions',
    'Agence internationale pour les énergies renouvelables': 'International Renewable Energy Agency',
    'Réseau des banques centrales et des superviseurs pour le verdissement du système financier': 'Network for Greening the Financial System',
    'Office des Nations unies contre la drogue et le crime': 'United Nations Office on Drugs and Crime',
    'Institut national de la statistique et des études économiques du Grand-Duché de Luxembourg':
        'National Institute of Statistics and Economic Studies of the Grand Duchy of Luxembourg',
    'Tribunal fédéral du district sud de New York': 'U.S. District Court for the Southern District of New York',
    'Institut de l’économie pour le climat': 'Institute for Climate Economics',
}
MINISTERES = [
    (r'^[Mm]inistère de l’Enseignement supérieur et de la Recherche', 'Ministry of Higher Education and Research'),
    (r'^[Mm]inistère de l’Europe et des Affaires étrangères', 'Ministry for Europe and Foreign Affairs'),
    (r'^[Mm]inistère des Solidarités et de la Santé', 'Ministry of Solidarity and Health'),
    (r'^[Mm]inistère du Travail, de la Santé et des Solidarités', 'Ministry of Labour, Health and Solidarity'),
    (r'^[Mm]inistère de l’Économie', 'Ministry of the Economy'), (r'^[Mm]inistère de la Transition écologique', 'Ministry of the Ecological Transition'),
    (r'^[Mm]inistère du Travail et des Solidarités', 'Ministry of Labour and Solidarity'), (r'^[Mm]inistère du Travail', 'Ministry of Labour'),
    (r'^[Mm]inistère de l’Agriculture', 'Ministry of Agriculture'), (r'^[Mm]inistère de la Culture', 'Ministry of Culture'),
    (r'^[Mm]inistère de l’Éducation nationale', 'Ministry of National Education'), (r'^[Mm]inistère des Armées', 'Ministry of the Armed Forces'),
    (r'^[Mm]inistère de l’Intérieur', 'Ministry of the Interior'), (r'^[Mm]inistère de la Justice', 'Ministry of Justice'),
    (r'^[Mm]inistère de la Santé', 'Ministry of Health'), (r'^[Mm]inistère des Solidarités', 'Ministry of Solidarity'),
    (r'^[Mm]inistère de l’Enseignement supérieur', 'Ministry of Higher Education'), (r'^[Mm]inistère de l’Europe', 'Ministry for Europe'),
]
MOIS = {'janvier': 'January', 'février': 'February', 'mars': 'March', 'avril': 'April', 'mai': 'May', 'juin': 'June', 'juillet': 'July',
        'août': 'August', 'septembre': 'September', 'octobre': 'October', 'novembre': 'November', 'décembre': 'December'}


def institution(a):
    if a in INST:
        return INST[a]
    for r, e in MINISTERES:
        if re.match(r, a):
            return re.sub(r + r'.*$', e, a) if not re.search(r'(Japon|Norvège|Sri Lanka)', a) else a
    return a


# organismes français dont le nom reste en français : le « et » de leur nom ne se traduit pas
ORGANISME = (r'(?:[Mm]inistère|Direction|Service|Observatoire|Autorité|Haut|Haute|Institut|Fédération|Comité|Conseil|Commission nationale|Agence|Caisse|Centre|Office|'
             r'Secrétariat|Délégation|Inspection|Cour|Conférence|Association|Syndicat|Assemblée|École|Groupe|Mission|Bureau|Chambre|Ordre|Pôle|Confédération)\b')


def citation(t):
    """« Auclert et Martin (2025a) » → « Auclert and Martin (2025a) »."""
    t = t.replace(NB, ' ').replace('\u202f', ' ')
    m = re.match(r'^(.*?)(\s*\((?:[^()]*)\))?$', t, re.S)
    a, b = m.group(1), m.group(2) or ''
    a = institution(a)
    if ' et ' in a and a not in INST.values():
        if re.match(ORGANISME, a):   # deux organismes : « Direction … et Institut … » ; le « et » d'un nom est suivi d'une minuscule
            a = ' and '.join(institution(x) for x in re.split(r' et (?=[A-ZÀ-Ý])', a))
        else:
            a = re.sub(r' et (?!al\b)', ' and ', a)
    b = b.replace('s. d.', 'n.d.').replace('à paraître', 'forthcoming')
    return a + b


def nombre(t):
    """Nombres d'un texte sans mots : 1 744,5 % → 1,744.5%."""
    t = re.sub(r'(?<![\d,.])0,(?=\d)', '0.', t)          # 0,975 : toujours une décimale, même à trois chiffres
    t = re.sub(r'(?<=\d)[ \xa0\u202f](?=\d{3}(?!\d))', ',', t)
    t = re.sub(r'(?<=\d),(?=\d{1,2}(?!\d)|\d{4,})', '.', t) if not re.search(r'\d,\d{3}(?!\d)', t) else re.sub(
        r'(?<=\d),(?=\d{1,2}(?!\d))', '.', t)
    t = re.sub(r'[ \xa0\u202f]+%', '%', t)
    t = re.sub(r'[ \xa0\u202f]+(?=[;:!?])', '', t)
    return t


def date(t):
    t = re.sub(r'\b1er\b', '1', t)
    for f, e in MOIS.items():
        t = re.sub(r'\b%s\b' % f, e, t)
    return t


def katex(e):
    """Formule : virgule décimale → point ; deux-points sans espace ; milliers séparés par une virgule."""
    for s in e.iter('span'):
        c = (s.get('class') or '').split()
        if 'mpunct' in c and s.text == ',' and len(s) == 0:
            p = s.getparent()
            if p is not None and 'mord' in (p.get('class') or '').split() and len(p) == 1:
                av = p.getprevious()
                ap = p.getnext()
                if av is not None and ap is not None and re.search(r'\d$', ''.join(av.itertext())) and re.match(r'\d', ''.join(ap.itertext())):
                    s.text = '.'
                    s.set('class', ' '.join(['mord'] + [x for x in c if x != 'mpunct']))
        if 'mspace' in c and s.text and not s.text.strip(' \xa0\u202f') and len(s) == 0:     # 5~240 → 5,240
            av, ap = s.getprevious(), s.getnext()
            if av is not None and ap is not None and re.search(r'\d$', ''.join(av.itertext())) and re.match(r'\d{3}$', ''.join(ap.itertext())):
                s.text = ','
                s.set('class', 'mord')
        if 'ponct' in c and s.text:
            s.text = re.sub(r'[ \xa0\u202f]*»[ \xa0\u202f]*', '”', s.text)
            s.text = re.sub(r'«[ \xa0\u202f]*', '“', s.text)
            s.text = re.sub(r'^[ \xa0\u202f]+(?=[:;!?%])', '', s.text)


MEMES = set('CO Tr diag AB BA XA BX BC det PDP PD PI PP PDD AX Ker dim xAx Var Cov call put USD EUR exp int ext'.split()) | {'arg min', 'arg max'}
FORMULES = {
    'et': 'and', 'ou': 'or', 'avec': 'with', 'car': 'since', 'ici': 'here', 'fois': 'times', 'si': 'if', 'pour': 'for', 'soit': 'that is', 'puis': 'then',
    'lignes,': 'rows,', 'colonnes': 'columns', 'Vect': 'span', 'rg': 'rank', 'sous contrainte :': 'subject to:', 'sous contraintes :': 'subject to:',
    'sous la contrainte :': 'subject to:', 'sous les contraintes :': 'subject to:', 'sous contrainte': 'subject to', 'pair': 'even',
    '1 ici': '1 here', '4 ici': '4 here', 'Obtenir pile': 'Heads', 'Obtenir face': 'Tails', 'pour tout': 'for all', 'ou encore': 'or',
}

# chapitre 2 (clefs telles que KaTeX les écrit : l'accent est un caractère séparé, « ˊ » ou « ˋ »)
FORMULES.update({
    'stock disponible': 'available stock', 'en transit': 'in transit', 'engageˊ non expeˊdieˊ': 'committed but not shipped', 'rang_valeur': 'value_rank',
    'criticiteˊ': 'criticality', 'rang_rotation': 'turnover_rank', 'commandes': 'orders', 'demande': 'demand', 'eff.': 'eff.', 'nom.': 'nom.',
    'Actif circulant': 'Current assets', 'Variation des stocks': 'Change in stocks', 'Variation des creˊances': 'Change in receivables',
    'Variation du passif circulant': 'Change in current liabilities', 'Variation du BFR': 'Change in the BFR',
    'Deˊcaissements lieˊs aux acquisitions d’immobilisations incorporelles': 'Payments for acquisitions of intangible fixed assets',
    'Deˊcaissements lieˊs aux acquisitions d’immobilisations corporelles': 'Payments for acquisitions of tangible fixed assets',
    'Deˊcaissements lieˊs aux acquisitions d’immobilisations financieˋres': 'Payments for acquisitions of financial fixed assets',
    'Investissements': 'Investments', 'Cessions': 'Disposals',
    'Encaissements lieˊs aux cessions d’immobilisations incorporelles': 'Receipts from disposals of intangible fixed assets',
    'Encaissements lieˊs aux cessions d’immobilisations corporelles': 'Receipts from disposals of tangible fixed assets',
    'Encaissements lieˊs aux cessions d’immobilisations financieˋres': 'Receipts from disposals of financial fixed assets',
    'Augmentation de capital par apports nouveaux': 'Capital increase through new contributions', 'Subventions d’investissement rec¸ues': 'Investment subsidies received',
    'Preˊleˋvement sur le capital': 'Withdrawal from capital', 'Dividendes verseˊs': 'Dividends paid',
    'Flux de treˊsorerie issus des capitaux propres': 'Cash flows from equity', 'Emprunts et autres dettes financieˋres': 'Loans and other financial debts',
    'Remboursement des emprunts': 'Repayment of loans', 'Remboursement des autres dettes financieˋres': 'Repayment of other financial debts',
    'Flux de treˊsorerie issus des capitaux eˊtrangers': 'Cash flows from borrowed capital',
    'valeur': 'value', 'volume': 'volume', 'Prix HT': 'Price excl. tax', 'point mort': 'break-even date', 'CF imputeˊes': 'allocated CF', 'CF reˊelles': 'actual CF',
    'effet de masse': 'mass effect', 'effet de report': 'carry-over effect', 'effet de niveau': 'level effect',
})
# chapitres 3 à 6
FORMULES.update({
    'effet de substitution': 'substitution effect', 'effet de revenu': 'income effect', 'monopole': 'monopoly', 'c’est-aˋ-dire': 'that is', 'd’ouˋ': 'hence',
    'par deˊfinition de': 'by definition of', 'par deˊfinition': 'by definition', 'car (i)': 'since (i)', '0 et (ii)': '0 and (ii)', 'puisqu’on a': 'since', '0 puisqu’on a': '0 since',
    'sont strictement positifs': 'are strictly positive',
    '(faisabiliteˊ)': '(feasibility)', '(inteˊgrale de Stieltjes)': '(Stieltjes integral)', 'Cours': 'Price', 'Flux net': 'Net flow', 'car les': 'since the',
    'sont deˊcorreˊleˊs': 'are uncorrelated', 'donc': 'hence', ', donc': ', hence', 'sur': 'on', 'en posant': 'setting', 'euros par jour': 'euros per day', 'jour': 'day',
    'jambe dollar (payeˊe)': 'dollar leg (paid)', 'jambe euro (rec¸ue)': 'euro leg (received)', 'yens pour un euro': 'yen per euro', 'yens': 'yen',
    'par additiviteˊ de l’inteˊgrale': 'by additivity of the integral', 'par bilineˊariteˊ de la variance': 'by bilinearity of the variance',
    '(r: taux d’inteˊreˆt)': '(r: interest rate)', 'Nb de pains en 2010': 'No. of loaves in 2010', 'Nb de voitures en 2010': 'No. of cars in 2010',
    'PIB': 'GDP', 'PIB nominal': 'Nominal GDP', 'PIB reˊel': 'Real GDP', 'RNB': 'GNI', 'FBCF': 'GFCF', 'TMS': 'MRS', 'TMST': 'MRTS',
    'Prix d’un pain en 2000': 'Price of a loaf in 2000', 'Prix d’un pain en 2010': 'Price of a loaf in 2010',
    'Prix d’une voiture en 2000': 'Price of a car in 2000', 'Prix d’une voiture en 2010': 'Price of a car in 2010',
    'constante': 'constant', 'discret': 'discrete', 'deˊriveˊe partielle,': 'partial derivative,', 'd’apreˋs la justification supra': 'by the justification above',
    'd’apreˋs les deux conditions du premier ordre supra': 'by the two first-order conditions above', 'en divisant par': 'dividing by', 'enfant': 'child',
    'euros (constants base 2000)': 'euros (constant, base year 2000)', 'euros (courants)': 'euros (current)', 'eˊcart': 'gap', 'eˊcart de production': 'output gap',
    'eˊt. stat.': 'steady state', 'fixeˊ': 'fixed', 'gain immeˊdiat': 'immediate gain', 'ouˋ w deˊnote le salaire reˊel': 'where w denotes the real wage',
    'par deˊrivation aˋ la chaıˆne': 'by the chain rule', 'supra': 'above', 'valeur de continuation': 'continuation value',
    'variation relative de': 'relative change in', 'variation relative du TMST': 'relative change in the MRTS',
    'ventes exporteˊes, fonte comprise': 'exports, including melting', 'ventes locales': 'local sales',
    'avec eˊgaliteˊ si le pays': 'with equality if country', 'produit le bien': 'produces good', 'creˊation de commerce': 'trade creation',
    'deˊtournement de commerce': 'trade diversion', 'et, de meˆme,': 'and, likewise,', 'ouˋ': 'where', 'uniteˊs de monnaie nationale': 'units of national currency',
})
MEMES |= {'(Euler)', '(budget)', 'BE', 'CCC', 'CCMP', 'DE', 'DIO', 'DPO', 'DSO', 'FCF', 'FR', 'IP', 'PER', 'STR', 'VAN', 'euros', 'tom-next', '(AD)', '(AS)', '(IS)', '(LM)', '(PS)', '(WS)',
          '(chain rule)', 'chain rule', 'IPI', 'NO', 'RS', 'SO', 'SUB', 'inflation', 'parent', 'surplus'}
# sigles définis dans le texte, conservés en anglais (comme les comptes et les soldes du plan comptable)
MEMES |= set('CAHT VA EBE REX RN BFR CT SM CC DF PCT ACT CCT TD ROE ROCE CP MCV SR CF CA LO CIR eff. nom.'.split())
MEMES |= set(FORMULES.values()) | {'ij'}      # indices i et j d'une formule

# abréviations françaises des formules, page par page (préfixe du nom de fichier) ; les mêmes sigles sont traduits dans le texte
FORMULES_PAGE = {
    '2-1-2-1': {'CF': 'FC', 'CV': 'VC', 'CM': 'AC', 'CFM': 'AFC', 'CVM': 'AVC', 'RM': 'AR'},
    '5-1-1-1': {'RM': 'RM'}, 'fiche-synthese': {'RM': 'RM'},      # revenu mixte, comme RS, EBE, IPI et SUB
}
LOCALES = {}


def page_formules(nom):
    LOCALES.clear()
    for k, v in FORMULES_PAGE.items():
        if nom.startswith(k):
            LOCALES.update(v)



def _cle(t):
    return re.sub(r'\s+', ' ', t.replace('\u200b', '').replace('\u0301', '').replace(NB, ' ')).strip()


def mots_formule(e, manquants=None):
    """Mots français placés dans une formule (\\text{…}) : l'expression entière si elle est connue, sinon chaque morceau
    de texte (une expression peut contenir des symboles)."""
    for s in list(e.iter('span')):
        c = (s.get('class') or '').split()
        if 'text' not in c or 'mord' not in c:
            continue
        t = re.sub(r'\s+', ' ', ''.join(s.itertext()).replace('\u200b', '').replace('\u0301', '').replace(NB, ' '))
        k = t.strip()
        if s.get('data-t') or not re.search(r'[A-Za-zÀ-ÿ]{2}', k) or k in MEMES:
            continue
        if k in LOCALES or k in FORMULES:
            v = LOCALES.get(k) or FORMULES[k]
            if k in LOCALES:
                s.set('data-t', '1')
            for x in list(s):
                s.remove(x)
            s.text = (NB if t[:1] == ' ' else '') + v + (NB if t[-1:] == ' ' else '')
            s.set('class', 'mord text textrm')
            continue
        # texte coupé par une lettre accentuée (KaTeX en fait un élément à part) au milieu de symboles : le morceau est recollé
        suites, cours = [], []
        for x in list(s) + [None]:
            cx = (x.get('class') or '').split() if x is not None else []
            if x is not None and (cx == ['mord'] and not len(x) or cx == ['mord', 'accent']):
                cours.append(x)
            else:
                if len(cours) > 1:
                    suites.append(cours)
                cours = []
        for su in suites:
            brut = re.sub(r'\s+', ' ', ''.join(''.join(x.itertext()) for x in su).replace('\u200b', '').replace('\u0301', '').replace(NB, ' '))
            if brut.strip() in FORMULES:
                for x in su[1:]:
                    s.remove(x)
                for x in list(su[0]):
                    su[0].remove(x)
                su[0].set('class', 'mord')
                su[0].text = (NB if brut[:1] == ' ' else '') + FORMULES[brut.strip()] + (NB if brut[-1:] == ' ' else '')
        for x in s.iter():
            for a in ('text', 'tail') if x is not s else ('text',):
                w = getattr(x, a)
                if not w or not re.search(r'[A-Za-zÀ-ÿ]{2}', w):
                    continue
                q = _cle(w)
                if q in FORMULES:
                    setattr(x, a, (NB if w[:1] in ' ' + NB else '') + FORMULES[q] + (NB if w[-1:] in ' ' + NB else ''))
                elif q not in MEMES and manquants is not None:
                    manquants[q] = manquants.get(q, 0) + 1


ANNALES = {'Douanes': 'Customs', 'Affaires maritimes': 'Maritime affairs', 'Assemblée nationale et Sénat': 'Assemblée nationale and Sénat',
           'DGCCRF · Économie': 'DGCCRF · Economics', 'DGCCRF · Gestion': 'DGCCRF · Management', 'INET externe': 'INET external',
           'INET interne': 'INET internal', 'Directeur d’hôpital': 'Hospital director', 'FPH externe': 'FPH external', 'FPH interne': 'FPH internal',
           'DH externe': 'DH external', 'DH interne': 'DH internal', 'D3S externe': 'D3S external', 'D3S interne': 'D3S internal', 'Police': 'Police officer',
           'IFP': 'Public finance inspector', 'CFP': 'Public finance controller', 'INSP': 'INSP', 'D3S': 'D3S'}


def etiquette_annale(t):
    """« INET externe CB4, sujet 2 » → « INET external, mock exam 4, question 2 »."""
    m = re.fullmatch(r'(%s) (CB)?(\d+)(?:, sujet (\d+))?' % '|'.join(re.escape(x) for x in ANNALES), t or '')
    if not m:
        return t
    return ANNALES[m[1]] + (', mock exam ' if m[2] else ' ') + m[3] + (', question ' + m[4] if m[4] else '')


def notice(p, lien={'lien': 'link', 'pdf': 'pdf', 'doi': 'doi'}):
    """Notice bibliographique : auteur, conjonctions, dates et mots-outils ; les titres gardent leur langue."""
    def txt(t, tete):
        if not t:
            return t
        if tete:
            m = re.match(r'^(.*?)( \((?:\d{4}|s\.|à )[^)]*\)\.?)(.*)$', t.replace(NB, ' '), re.S)
            if m:
                a, b, c = m.groups()
                if re.search(r', [A-ZÀ-Ý]\.', a) or ' et ' in a and not re.search(r'\b(ministère|Conseil|Direction|Agence)\b', a, re.I):
                    a = (' and '.join(institution(x) for x in re.split(r' et (?=[A-ZÀ-Ý])', a)) if re.match(ORGANISME, a) and not re.search(r', [A-ZÀ-Ý]\.', a)
                         else re.sub(r' et (?=[^ ]+(?: [^ ]+)*$)', ' and ', a))
                else:
                    a = institution(a)
                t = a + b.replace('s. d.', 'n.d.').replace('à paraître', 'forthcoming') + c
                t = re.sub(r'\((\d{4}[a-z]*), ([^)]*)\)', lambda q: '(%s, %s)' % (q.group(1), date(q.group(2))), t)
        t = re.sub(r'\bDans (?=[A-ZÀ-Ý«]|$)', 'In ', t)
        t = t.replace('(dir.)', '(Ed.)').replace('(éd.)', '(Ed.)').replace('(coord.)', '(Ed.)').replace('(trad.)', '(Trans.)')
        t = re.sub(r'\bIn ([^<>()]{3,120}?) et ([^<>()]{3,60}?) \(Ed\.\)', r'In \1 and \2 (Eds.)', t)   # plusieurs directeurs (24 décembre 2026)
        t = re.sub(r'\(p\. (\d+[–-]\d+)\)', r'(pp. \1)', t)
        t = re.sub(r'\bn[º°o]\s*(?=\d)', 'no. ', t)
        t = re.sub(r'\b[Cc]onsulté le\b', 'retrieved', t)
        t = re.sub(r'\bet al\. \(dir\.\)', 'et al. (Eds.)', t)
        t = re.sub(r'\b(\d{1,2}|1er) (%s) (\d{4})' % '|'.join(MOIS), lambda m: date(m.group(0)), t)
        t = re.sub(r'(^|, )(%s) (\d{4})' % '|'.join(MOIS), lambda m: m.group(1) + MOIS[m.group(2)] + ' ' + m.group(3), t)
        return t
    # « , 1<sup>er</sup> juillet 2026 » hors du titre : la date traduite n'a plus d'exposant
    for c in list(p):
        i = list(p).index(c)
        av = (p[i - 1].tail if i else p.text) or ''
        m = c.tag == 'sup' and (c.text or '') == 'er' and re.search(r'[,.(][ \u00a0]*1$', av) and re.match(r'[ \u00a0](%s)[ \u00a0](\d{4})' % '|'.join(MOIS), c.tail or '')
        if m:
            neuf = av + ' ' + MOIS[m.group(1)] + ' ' + m.group(2) + c.tail[m.end():]
            p.remove(c)
            if i:
                p[i - 1].tail = neuf
            else:
                p.text = neuf
    p.text = txt(p.text, True)
    for i, c in enumerate(p):
        if 'lien-ref' in (c.get('class') or '') and c.text in lien:
            c.text = lien[c.text]
        c.tail = txt(c.tail, False)

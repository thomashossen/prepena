"""Liens vers les documents des dossiers d'annales dont la source n'indique pas l'adresse (ou une adresse tronquée).
Chaque entrée : (motif cherché dans la référence du document, adresse, référence APA corrigée ou None).
Sources vérifiées en ligne le 15 décembre 2026."""
import re

LIENS = [
    (r'quatre facteurs qui expliquent le déclin', 'https://doi.org/10.1257/089533004773563485',
     'Levitt, S. D. (2004). Understanding why crime fell in the 1990s : Four factors that explain the decline and six that do not. <em>Journal of Economic Perspectives</em>, 18(1), 163–190 (extrait traduit).'),
    (r'jeunes hommes américains commettent', 'https://doi.org/10.1257/jep.10.1.25',
     'Freeman, R. B. (1996). Why do so many young American men commit crimes and what might we do about it ? <em>Journal of Economic Perspectives</em>, 10(1), 25–42 (extrait traduit).'),
    (r'immigration, le niveau de chômage et l’inégalité des revenus', 'https://link.springer.com/article/10.1007/s10611-024-10144-y',
     'Coccia, M., Cohn, E. G. et Kakar, S. (2024). How immigration, level of unemployment, and income inequality affect crime in Europe. <em>Crime, Law and Social Change</em>, 82, 363–385 (extrait traduit).'),
    (r'Imposition des couples et statut marital', 'https://www.insee.fr/fr/statistiques/5349530',
     'Allègre, G., Périvier, H. et Pucci, M. (2021). Imposition des couples et statut marital – Simulation de trois réformes du quotient conjugal en France. <em>Économie et statistique</em>, 526-527, 3–20.'),
    (r'Cadre européen pour un apprentissage de qualité', 'https://eur-lex.europa.eu/LexUriServ/LexUriServ.do?uri=OJ:C:2018:153:0001:0006:FR:PDF',
     'Conseil de l’Union européenne (2018). Recommandation du Conseil du 15 mars 2018 relative à un cadre européen pour un apprentissage efficace et de qualité. <em>Journal officiel de l’Union européenne</em>, C 153, 1–6.'),
    (r'Cedefop – France : Système d’enseignement', 'https://www.cedefop.europa.eu/en/tools/vet-in-europe/systems/france-u3',
     'Cedefop et Centre Inffo (2023). <em>Vocational education and training in Europe – France : system description</em>. Cedefop.'),
    (r'Cryptoactifs : pour une réglementation mondiale', 'https://www.imf.org/fr/blogs/articles/2021/12/09/blog120921-global-crypto-regulation-should-be-comprehensive-consistent-coordinated',
     'Adrian, T., He, D. et Narain, A. (2021, 9 décembre). Cryptoactifs : pour une réglementation mondiale complète, cohérente et coordonnée. <em>Blog du FMI</em>.'),
    (r'enjeux économiques de l’orientation scolaire', 'https://www.tresor.economie.gouv.fr/Articles/2024/06/04/les-enjeux-economiques-de-l-orientation-scolaire-et-universitaire',
     'Leclair, B. et Veniez, A. (2024, juin). Les enjeux économiques de l’orientation scolaire et universitaire. <em>Trésor-Éco</em>, 344. Direction générale du Trésor.'),
    (r'Baisse de la productivité en France', 'https://www.cae-eco.fr/baisse-de-la-productivite-en-france-echec-en-maths',
     'Martin, R., Renault, T. et Roux, B. (2022, septembre). Baisse de la productivité en France : échec en « maths » ? <em>Focus du CAE</em>, 091-2022. Conseil d’analyse économique.'),
    (r'La force du destin', 'https://www.strategie.gouv.fr/sites/strategie.gouv.fr/files/atoms/files/fs-2023-na125-force-du-destin.pdf',
     'Barasz, J. et Furic, P. (2023, septembre). La force du destin : poids des héritages et parcours scolaires. <em>La Note d’analyse</em>, 125. France Stratégie.'),
    (r'Unified Welfare Analysis', 'https://doi.org/10.1093/qje/qjaa006',
     'Hendren, N. et Sprung-Keyser, B. (2020). A unified welfare analysis of government policies. <em>Quarterly Journal of Economics</em>, 135(3), 1209–1318.'),
    (r'si l’on misait sur le capital humain', 'https://www.economie.gouv.fr/igpde-seminaires-conferences/rencontres-economiques/mobilite-sociale-capital-humain',
     'Institut de la gestion publique et du développement économique (2024, 21 mars). <em>Mobilité sociale : si l’on misait sur le capital humain ?</em> Rencontre économique (transcription, extraits). Ministère de l’Économie.'),
    (r'Choc des savoirs', 'https://education.gouv.fr/media/159267/download',
     'Ministère de l’Éducation nationale et de la Jeunesse (2023, 5 décembre). <em>Choc des savoirs : élever le niveau de notre École</em>. Dossier de presse (extraits).'),
    (r'Tableau de bord de l’économie française – Education', 'https://www.insee.fr/fr/outil-interactif/5367857/data/commun/InseeTableauDeBordComplet.pdf',
     'Insee (2022). <em>Tableau de bord de l’économie française, édition 2022</em> – Éducation, formation, compétences (extraits).'),
    (r'rôle du capital humain dans le ralentissement', 'https://strategie.gouv.fr/files/files/Publications/2020/DT%20capital%20humain%20productivit%C3%A9/fs-2020-ns-productivite-travail-decembre.pdf',
     'Aussilloux, V., Girard, P.-L. et Mavridis, D. (2020, 10 décembre). <em>Le rôle du capital humain dans le ralentissement de la productivité en France</em>. Note de synthèse. France Stratégie.'),
    (r'déficit des compétences de base', 'https://www.imf.org/fr/publications/fandd/issues/2022/06/basic-skills-gap-hanushek-woessmann',
     'Hanushek, E. A. et Woessmann, L. (2022, juin). Le déficit des compétences de base. <em>Finances et Développement</em>, 59(2), 50–53.'),
    (r'La théorie économique du crime', 'https://doi.org/10.3406/sotra.1981.1671',
     'Caro, J.-Y. (1981). La théorie économique du crime [note critique]. <em>Sociologie du travail</em>, 23(1), 122–128. Référence sous-jacente : Becker, G. S. (1968). Crime and punishment : An economic approach. <em>Journal of Political Economy</em>, 76(2), 169–217.'),
    (r'#EtAprès', 'https://www.franceinfo.fr/sante/maladie/coronavirus/etapres/',
     'Franceinfo (2020, avril). #EtAprès : déménager, démissionner, changer d’alimentation… « Vous nous avez raconté vos envies de changement après la crise du coronavirus » (témoignages). Série #EtAprès, franceinfo.'),
    (r'Institut Montaigne.*Français au travail', 'https://institutmontaigne.org/publications/les-francais-au-travail-depasser-les-idees-recues',
     'Martinot, B. (2023, février). <em>Les Français au travail : dépasser les idées reçues</em>. Note. Institut Montaigne.'),
    (r'Programme 109', 'https://www.assemblee-nationale.fr/dyn/content/download/494469/file/PAP2023_BG_Cohesion_territoires.pdf',
     'République française (2022). Programme 109 : Aide à l’accès au logement. Dans <em>Projet annuel de performances, annexe au projet de loi de finances pour 2023 – Mission Cohésion des territoires</em> (pp. 47 et suiv.).'),
]


# Adresses présentes dans la source mais périmées ou chargées de jetons : (motif d'adresse, adresse, référence corrigée)
REMPLACER = [
    (r'oecd-ilibrary\.org/sites/da2bbd99-fr', 'https://doi.org/10.1787/da2bbd99-fr',
     'OCDE (2021). France. Dans <em>Perspectives des migrations internationales 2021</em> (chap. 6, notes par pays). Éditions OCDE (licence CC BY 4.0).'),
]


# Documents dont le dossier source est erroné (titre, auteur ou texte décalé) : corrections par épreuve et par numéro.
# Le dossier « circuits courts » (INSP et INET interne, 2027) imprime sous chaque titre le texte du document suivant.
_CC3 = dict(
    ref='CCFD-Terre Solidaire (2024, 28 août, dernière mise à jour). Le circuit court, un élément essentiel de la souveraineté alimentaire. Page thématique « Circuits courts : équité et qualité ».',
    lien='https://ccfd-terresolidaire.org/combat/souverainete-alimentaire/circuit-court/',
    resume='Page de l’ONG CCFD-Terre Solidaire présentant les circuits courts comme un moyen d’offrir aux producteurs, au Nord comme au Sud, des conditions plus équitables face à la grande distribution ; définition, avantages et exemples. (Le dossier d’origine attribuait ce document au CIRAD.)',
    ouvert=False, html='')
_CC4 = dict(
    ref='Gonçalves, A., Morganti, E. et Blanquart, C. (2014). Alimenter les villes par les circuits courts : le défi de la conciliation des politiques publiques et des logiques d’acteurs. <em>Géocarrefour</em>, 89(4).',
    lien='https://journals.openedition.org/geocarrefour/9581',
    resume='Article de recherche sur les <em>food-hubs</em>, plateformes qui mutualisent la logistique des circuits courts pour approvisionner les villes ; à partir de circuits du Nord-Pas-de-Calais classés selon les « mondes de production », les auteurs montrent que tous ne se prêtent pas également à la rationalisation et à la coopération qu’exige un <em>food-hub</em>. (Le dossier d’origine donnait un titre et une revue erronés.)',
    ouvert=False, html='')
_CC5 = dict(
    resume='Rapport du Pôle interministériel de prospective et d’anticipation des mutations économiques (PIPAME) sur l’état des lieux et les perspectives des circuits courts alimentaires. Le dossier d’origine imprime par erreur, sous ce titre, des extraits de l’article de Gonçalves, Morganti et Blanquart (document 4).',
    ouvert=False, html='')
PAR_DOCUMENT = {
    ('insp-cb2-2027', 3): _CC3, ('inet-int-cb2-2027', 3): _CC3,
    ('insp-cb2-2027', 4): _CC4, ('inet-int-cb2-2027', 4): _CC4,
    ('insp-cb2-2027', 5): _CC5, ('inet-int-cb2-2027', 5): _CC5,
}


def recoller_adresses(t):
    """Adresses coupées par la mise en page Word : « https:// www… », « https ://… », « …assemblee- nationale… »."""
    t = re.sub(r'\b(https?)\s*:\s*//\s*', r'\1://', t)
    for _ in range(6):
        t2 = re.sub(r'(https?://[^\s<>"]*-)\s+(?=[\w%#~])', r'\1', t)
        t2 = re.sub(r'(https?://[^\s<>"]*/)\s+(?=[a-z0-9][\w%~.-]*[-/._=?][^\s<>"]*)', r'\1', t2)
        if t2 == t:
            break
        t = t2
    t = re.sub(r'(https?://[^\s<>"]+?)[?&]utm(?:_[^\s<>"]*|\b[^\s<>"]*)', r'\1', t)
    return t


def appliquer(doc, epreuve=None):
    """Complète l'adresse (et corrige la référence) d'un document ; nettoie les paramètres de suivi des adresses."""
    ref = recoller_adresses(doc.get('ref', ''))
    for motif, lien, ref_ok in REMPLACER:
        if re.search(motif, ref):
            ref = ref_ok
            doc['lien'] = lien
            break
    if not re.search(r'https?://', ref) and not doc.get('lien'):
        ref_n = re.sub(r'[\u00a0\u202f]', ' ', ref)
        for motif, lien, ref_ok in LIENS:
            if re.search(motif, ref_n):
                doc['lien'] = lien
                if ref_ok:
                    ref = ref_ok
                break
    doc['ref'] = ref
    corr = PAR_DOCUMENT.get((epreuve, doc.get('k')))
    if corr:
        doc.update(corr)
    if doc.get('lien') and doc['lien'] in doc['ref']:
        pass
    return doc

"""Corrections de ref.bib appliquées à la construction (le fichier de l'auteur n'est pas modifié).
Chaque correction est notée dans le journal des corrections."""
import re

CORRECTIONS = {
    # The Road to Serfdom : première édition Routledge, mars 1944 (l'entrée indiquait 1945 et « JSTOR »).
    'Hayek1945': {'year': '1944', 'publisher': 'Routledge', 'address': 'Londres', 'note': ''},
    # Le Capital, livre III : publié par Engels en 1894 (l'entrée indiquait 1867, date du livre I).
    'Marx18673': {'year': '1894'},
    # titre tronqué (« eu ») : le lien raccourci de l'entrée mène à « Structures d'entreprise : analyse et gestion » (Vuibert).
    'Desreumaux1992': {'title': 'Structures d’entreprise : analyse et gestion', 'publisher': 'Vuibert', 'address': 'Paris'},
    # adresses tronquées à la saisie
    'Eurofound2021ClimateIR': {'note': '\\url{https://www.eurofound.europa.eu/en/publications/all/impact-climate-change-and-climate-policies-living-conditions-working-conditions}. Consulté le 20/01/2026'},
    'blairlafontaine2005': {'note': ''},
    'thome2012': {'author': 'Thomé, A. M. T. and Scavarda, L. F. and Fernandez, N. S. and Scavarda, A. J.', 'note': '', 'doi': '10.1016/j.ijpe.2011.11.027'},
    # relecture du 15 décembre 2026 : notices dont l'auteur, le titre, l'année ou la revue ne correspondent pas à l'œuvre citée
    'Hinterhuber2008': {'type': 'article', 'author': 'Hinterhuber, Andreas', 'year': '2008', 'title': 'Customer value-based pricing strategies: why companies resist',
                        'journal': 'Journal of Business Strategy', 'volume': '29', 'number': '4', 'pages': '41--50', 'doi': '10.1108/02756660810887079', 'note': ''},
    'Stiglitz1994': {'type': 'book', 'author': 'Stiglitz, Joseph E.', 'year': '1994', 'title': 'Whither Socialism?', 'publisher': 'MIT Press',
                     'address': 'Cambridge (MA)', 'journal': '', 'volume': '', 'number': '', 'pages': '', 'note': ''},
    'BorioDisyatatRungcharoenkitkul2018': {'type': 'article', 'author': 'Gourio, François and Kashyap, Anil K. and Sim, Jae W.', 'year': '2018',
                     'title': 'The Trade offs in Leaning Against the Wind', 'journal': 'IMF Economic Review', 'volume': '66', 'number': '1',
                     'pages': '70--115', 'doi': '10.1057/s41308-017-0043-3', 'note': ''},
    'HallSargent2014': {'year': '2022', 'volume': '35', 'number': '3', 'pages': '1553--1595', 'doi': '10.1093/rfs/hhab018', 'note': ''},
    'JacksonPernoud2022': {'year': '2021', 'volume': '13', 'pages': '171--202', 'doi': '10.1146/annurev-economics-083120-111540'},
    'Lazear2000EJ': {'year': '2000'},
    'OpenEditions2013': {'title': 'Limits to the Growth and Size of Firms'},
    'Kornai1992': {'type': 'book', 'title': 'The Socialist System: The Political Economy of Communism', 'year': '1992', 'publisher': 'Princeton University Press',
                   'address': 'Princeton', 'note': ''},
    'shankgov1993': {'type': 'book', 'author': 'Shank, John K. and Govindarajan, Vijay', 'year': '1993',
                     'title': 'Strategic Cost Management: The New Tool for Competitive Advantage', 'publisher': 'Free Press', 'address': 'New York',
                     'journal': '', 'note': ''},
    'Stiglitz2000': {'type': 'incollection', 'booktitle': 'Advancing Public Goods', 'editor': 'Touffut, Jean-Philippe', 'journal': '',
                     'publisher': 'Edward Elgar', 'address': 'Cheltenham'},
    'Tinbergen1956': {'type': 'book', 'year': '1956', 'publisher': 'North-Holland', 'address': 'Amsterdam', 'journal': '', 'number': '',
                      'pages': '', 'volume': ''},
    'SilverPykePeterson1998': {'author': 'Silver, Edward A. and Pyke, David F. and Peterson, Rein', 'year': '1998',
                               'title': 'Inventory Management and Production Planning and Scheduling', 'edition': '3', 'publisher': 'Wiley', 'note': '', 'url': '',
                               'address': 'New York'},
    # le principe des rendements décroissants figure dans les Observations sur le mémoire de Saint-Péravy, non dans les Réflexions (1766)
    'Turgot1768': {'title': 'Observations sur le mémoire de M. de Saint-Péravy en faveur de l’impôt indirect', 'publisher': '', 'note': ''},
    # l'article SSRN « Say's Law and the Classical Theory of Depressions » (2019) est de David Glasner
    'Kates2019': {'type': 'misc', 'author': 'Glasner, David', 'journal': '', 'howpublished': 'SSRN, document de travail', 'doi': '10.2139/ssrn.3401002', 'note': ''},
    # notice décrivant la Théorie générale ; il s'agit de la réponse de Keynes à ses critiques (QJE, 1937)
    'Keynes1937': {'title': 'The General Theory of Employment', 'year': '1937', 'volume': '51', 'number': '2', 'pages': '209--223',
                   'doi': '10.2307/1882087', 'note': ''},
    'Temin1989': {'type': 'techreport', 'institution': 'Massachusetts Institute of Technology, Department of Economics', 'publisher': '',
                  'title': 'Lessons for the Present from the Great Depression'},
}
NOUVELLES = {
    'Kates1998': {'type': 'book', 'author': 'Kates, Steven', 'year': '1998', 'title': 'Say’s Law and the Keynesian Revolution: How Macroeconomic Theory Lost Its Way',
                  'publisher': 'Edward Elgar', 'address': 'Cheltenham'},
    'FMI2026PEM': {'type': 'misc', 'author': '{Fonds monétaire international}', 'year': '2026', 'title': 'Perspectives de l’économie mondiale, octobre 2026 : résumé',
                   'note': '\\url{https://www.imf.org/-/media/files/publications/weo/2026/october/french/execsum.pdf}. Consulté le 15/12/2026'},
    'Swan1956': {'type': 'article', 'author': 'Swan, Trevor W.', 'year': '1956', 'title': 'Economic Growth and Capital Accumulation',
                 'journal': 'Economic Record', 'volume': '32', 'number': '2', 'pages': '334--361', 'doi': '10.1111/j.1475-4932.1956.tb00434.x'},
    'Phelps1961': {'type': 'article', 'author': 'Phelps, Edmund S.', 'year': '1961', 'title': 'The Golden Rule of Accumulation: A Fable for Growthmen',
                   'journal': 'The American Economic Review', 'volume': '51', 'number': '4', 'pages': '638--643'},
    'Hayek1956': {'type': 'incollection', 'author': 'Hayek, Friedrich A.', 'year': '1956', 'title': 'The Dilemma of Specialization',
                  'booktitle': 'The State of the Social Sciences', 'editor': 'White, Leonard D.', 'publisher': 'University of Chicago Press'},
    'INSEE2026Chomage3T': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Au troisième trimestre 2026, le taux de chômage s’établit à 8,2 %, en hausse de 0,4 point sur un an',
                           'howpublished': 'Informations rapides, n° 270, 10 novembre 2026', 'note': '\\url{https://www.insee.fr/fr/statistiques/9118603}'},
    'ViePublique2026LFSS': {'type': 'misc', 'author': '{Vie publique}', 'year': '2026', 'title': 'Loi du 30 décembre 2025 de financement de la sécurité sociale pour 2026 : suspension de la réforme des retraites',
                            'note': '\\url{https://www.vie-publique.fr/loi/300445-loi-de-financement-de-la-securite-sociale-2026-retraites-lfss}'},
    'DREES2026Retraites': {'type': 'book', 'author': '{DREES}', 'year': '2026', 'title': 'Les retraités et les retraites : édition 2026',
                           'publisher': 'Direction de la recherche, des études, de l’évaluation et des statistiques', 'series': 'Panoramas de la DREES',
                           'note': '\\url{https://www.vie-publique.fr/rapport/305111-les-retraites-et-les-retraites-edition-2026}'},
    'INSEE2026Bilan': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Bilan démographique 2025 : en 2025, le solde naturel en France est négatif pour la première fois depuis la fin de la Seconde Guerre mondiale',
                       'howpublished': 'Insee Première, n° 2087, janvier 2026', 'note': '\\url{https://www.insee.fr/fr/statistiques/8719824}'},
}
# Liens raccourcis urls.fr résolus le 15 décembre 2026 : adresse réelle, ou None quand le lien menait à une copie
# non autorisée (Scribd, Z-Library, PDF d'ouvrages déposés sur des pages de cours, ResearchGate) ou ne répondait plus.
URLS_FR = {
 "hS_5Tn": "https://www.culture.gouv.fr/espace-documentation/departement-des-etudes-de-la-prospective-des-statistiques-et-de-la-documentation-deps/publications/collections-de-synthese/culture-etudes-2007-2026/Cinquante-ans-de-pratiques-culturelles-en-France-CE-2020-2",
 "sia4gL": None,
 "Otnh-L": None,
 "DXKJy8": None,
 "Su2_WL": None,
 "dbfWls": None,
 "DE2Q0Y": "https://doi.org/10.2307/3866082",
 "uEvTit": None,
 "uyDNVn": None,
 "1qhblz": None,
 "1sDpT0": None,
 "47mfV4": "https://www.boursorama.com/actualite-economique/actualites/la-plateforme-de-monnaie-numerique-transfrontaliere-dirigee-par-la-chine-connait-un-essor-fulgurant-b5d5359bdc54b207ce86506549d17406",
 "m1uLeX": "https://www.robert-schuman.eu/questions-d-europe/810-l-euro-numerique-a-l-aube-d-un-nouveau-monde-monetaire-enjeux-geopolitiques-blocages-institutionnels-et-feuille-de-route",
 "kFJZMm": "https://presse.bpifrance.fr/a-loccasion-de-ledition-2025-de-capital-invest-bpifrance-dresse-le-bilan-2024-de-son-activite-fonds-de-fonds-et-de-ses-fonds-partenaires/?lang=fra",
 "ItENe3": "https://www.isda.org/a/1rjgE/Key-Trends-in-the-Size-and-Composition-of-OTC-Derivatives-Markets-in-the-Second-Half-of-2024.pdf",
 "rLRSQz": "https://www.schroders.com/fr-fr/fr/professionnel/paroles-d-experts/les-investisseurs-prives-peuvent-desormais-acceder-aux-opportunites-d-investissement-offertes-par-la-dette-infrastructure/",
 "SU7PL-": "https://www.tradingsat.com/unibail-rodamco-westfield-FR0013326246/actualites/unibail-rodamco-westfield-apres-plusieurs-mois-encourageants-la-valorisation-boursiere-des-groupes-immobiliers-peut-elle-poursuivre-sa-remontada-1142636.html",
 "otuSJH": "https://www.tearline.mil/public_page/democratic-republic-of-congo-expansion-of-chinese-owned-cobalt-and-copper-mines-in-the-lualaba-province",
 "o9LeDv": None,
 "lEzYcN": "https://www.mckinsey.com/~/media/mckinsey/business%20functions/mckinsey%20digital/our%20insights/the%20economic%20potential%20of%20generative%20ai%20the%20next%20productivity%20frontier/the-economic-potential-of-generative-ai-the-next-productivity-frontier.pdf",
 "4bymQh": None,
 "t4DkO4": None,
 "ZbBMbK": "https://www.google.fr/books/edition/The_Theory_of_the_Growth_of_the_Firm/aigWHVhP5tsC",
 "h60dh3": "https://www.google.fr/books/edition/Le_ph%C3%A9nom%C3%A8ne_bureaucratique/upU1AQAAIAAJ",
 "f1GtjW": "https://www.observatoire-des-territoires.gouv.fr/kiosque/2021-2022-rapport-cahier-1-demo-chap-01-03-dune-france-rurale-une-france-urbaine-les",
 "EOFxuY": "https://www.google.fr/books/edition/Libres_ensemble_2e_%C3%A9d/KBb-CwAAQBAJ",
 "W5WqFc": "https://www.google.fr/books/edition/The_Search_for_Labour_Market_Flexibility/keMzAAAAMAAJ",
 "Ot-r00": None,
 "Cy8u_z": None,
 "zd0btD": "https://www.everand.com/book/1036038778/The-Power-of-Creative-Destruction-Economic-Upheaval-and-the-Wealth-of-Nations",
 "ofwhH-": "https://shs.cairn.info/article/RCE_003_0243",
 "NJN1ot": "https://ife.eco/ofce/blog/quels-effets-de-la-hausse-des-taux-dinteret-sur-la-croissance-economique-francaise-un-tour-dhorizon-des-modeles-macroeconometriques",
 "y8-z5a": "https://www.agenceecofin.com/energies/1903-117167-en-afrique-plus-qu-ailleurs-la-transition-energetique-menace-les-emplois-dans-les-energies-fossiles-rapport",
 "sZ_rLa": "https://www.boursorama.com/bourse/actualites/taux-le-spread-france-allemagne-inchange-apres-le-second-tour-des-legislatives-ef2d6e0f70421b380d4725f7a5322a30",
 "Fjjh4t": "https://www.journaldunet.com/web3/1529471-apres-l-engouement-des-nft-l-heure-de-verite-quel-avenir-pour-ces-actifs-numeriques/",
 "kbfBKx": None,
 "ShocDR": None,
 "ngtawX": None,
 "i7nRb3": "https://gtaupload.s3.eu-west-1.amazonaws.com/Uploads/files/GTA+28+-+Subsidies+and+Market+Access.pdf",
 "Y70q-g": "https://www.afg.asso.fr/fr/etude-afg-2024-investissement-responsable-en-france-une-croissance-dynamique-et-durable-des-encours/",
 "p7a9n1": None,
 "kAs8Ru": "https://www.consumerfinance.gov/archive/newsroom/consumer-financial-protection-bureau-fines-wells-fargo-100-million-widespread-illegal-practice-secretly-opening-unauthorized-accounts/",
 "U8Jp1o": "https://doi.org/10.1287/mnsc.46.3.436.12069",
 "dt5xvb": "https://resources.gloat.com/wp-content/uploads/TPM-22_12-HSBC-Opens-a-World-of-Opportunity-with-a-Talent-Marketplace-Case-Study-2.pdf",
 "CPubXx": "https://en.acatech.de/publication/recommendations-for-implementing-the-strategic-initiative-industrie-4-0-final-report-of-the-industrie-4-0-working-group/",
 "imKeyY": "https://newsroom.malakoffhumanis.com/actualites/barometre-absenteisme-malakoff-humanis-2025-pour-y-voir-plus-clair-sur-labsenteisme-des-jeunes-actifs-et-levolution-de-leur-rapport-au-travail-cad8f-63a59.html",
 "fgsqdw": None,
 "0oXvhE": None,
 "oMVWAc": None,
 "9ANmBl": None,
 "0Y5yOT": None,
 "mplTTc": "https://doi.org/10.1037/0021-9010.71.3.500",
 "gqUWol": None,
 "qoL3mL": None,
 "1fLpm9": None,
 "istRcQ": None,
 "sPRkHu": None,
 "Kzjqoi": None
}

# Hébergeurs de copies non autorisées ou de documents re-téléversés : le lien est retiré en attendant une source légitime.
HOTES_RETIRES = ('digamo.free.fr', 'digamoo.free.fr', 'scribd.com')


def appliquer(bib):
    for k, ch in CORRECTIONS.items():
        if k in bib.ent:
            bib.ent[k].update(ch)
    for k, e in NOUVELLES.items():
        bib.ent[k] = {'key': k, **e}
    retires = []
    for k, e in bib.ent.items():
        for f in ('note', 'howpublished', 'url'):
            v = e.get(f, '')
            if 'urls.fr' not in v:
                continue
            def rempl(m):
                nouv = URLS_FR.get(m.group(1))
                if nouv:
                    return '\\url{' + nouv + '}' + ('. ' + m.group(2) if m.group(2) else '')
                retires.append(k)
                return ''
            v = re.sub(r'\\url\{\s*https?://urls\.fr/([A-Za-z0-9_\-]+)\s*\}\.?\s*(Consulté le [0-9/]+)?', rempl, v)
            if f == 'url':
                m_ = re.match(r'\s*https?://urls\.fr/([A-Za-z0-9_\-]+)', v)
                if m_:
                    v = URLS_FR.get(m_.group(1)) or ''
            e[f] = v if v.strip(' .\n') else ''
        for f in ('note', 'howpublished', 'url'):
            v = e.get(f, '')
            if any(h in v for h in HOTES_RETIRES):
                e[f] = re.sub(r'\\url\{[^}]*\}', '', v) if f != 'url' else ''
                retires.append(k)
    bib.liens_retires = sorted(set(retires))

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
}
NOUVELLES = {
    'Swan1956': {'type': 'article', 'author': 'Swan, Trevor W.', 'year': '1956', 'title': 'Economic Growth and Capital Accumulation',
                 'journal': 'Economic Record', 'volume': '32', 'number': '2', 'pages': '334--361', 'doi': '10.1111/j.1475-4932.1956.tb00434.x'},
    'Phelps1961': {'type': 'article', 'author': 'Phelps, Edmund S.', 'year': '1961', 'title': 'The Golden Rule of Accumulation: A Fable for Growthmen',
                   'journal': 'The American Economic Review', 'volume': '51', 'number': '4', 'pages': '638--643'},
    'Hayek1956': {'type': 'incollection', 'author': 'Hayek, Friedrich A.', 'year': '1956', 'title': 'The Dilemma of Specialization',
                  'booktitle': 'The State of the Social Sciences', 'editor': 'White, Leonard D.', 'publisher': 'University of Chicago Press'},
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

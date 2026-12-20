"""Adresses (DOI ou lien stable) des références d'articles citées dans les corrigés.
Chaque DOI a été vérifié dans OpenAlex (titre et année concordants) le 15 décembre 2026 ;
les liens JSTOR sont ceux des articles sans DOI enregistré."""
import re

# fragment caractéristique du titre (comparaison sans accents ni ponctuation) : adresse
ADRESSES = {
    'increasing returns and economic geography': 'https://doi.org/10.1086/261763',
    'costs and returns of human migration': 'https://doi.org/10.1086/258726',
    'pure theory of local expenditures': 'https://doi.org/10.1086/257839',
    'missing profits of nations': 'https://doi.org/10.1093/restud/rdac049',
    'identifying agglomeration spillovers': 'https://doi.org/10.1086/653714',
    'local multipliers': 'https://doi.org/10.1257/aer.100.2.373',
    'evaluating state and local business incentives': 'https://doi.org/10.1257/jep.34.2.90',
    'how progressive is the us federal tax': 'https://doi.org/10.1257/jep.21.1.3',
    'porter hypothesis at 20': 'https://doi.org/10.1093/reep/res016',
    'new conception of the environment competitiveness': 'https://doi.org/10.1257/jep.9.4.97',
    'schumpeter might be right': 'https://doi.org/10.2307/2118406',
    'systemic banking crises database': 'https://doi.org/10.1057/s41308-020-00107-3',
    'are ideas getting harder to find': 'https://doi.org/10.1257/aer.20180338',
    'declining business dynamism': 'https://doi.org/10.1257/aer.p20161050',
    'challenges to mismeasurement explanations': 'https://doi.org/10.1257/jep.31.2.165',
    'effect of minimum wages on low wage jobs': 'https://doi.org/10.1093/qje/qjz014',
    'reallocation effects of the minimum wage': 'https://doi.org/10.1093/qje/qjab028',
    'positive theory of monetary policy in a natural rate': 'https://doi.org/10.1086/261167',
    'rules rather than discretion': 'https://doi.org/10.1086/260580',
    'transmission of monetary policy shocks': 'https://doi.org/10.1257/mac.20180124',
    'optimal degree of commitment to an intermediate monetary target': 'https://doi.org/10.2307/1885679',
    'contribution to the theory of economic growth': 'https://doi.org/10.2307/1884513',
    'quality uncertainty and the market mechanism': 'https://doi.org/10.2307/1879431',
    'financing constraints and corporate investment': 'https://doi.org/10.2307/2534426',
    'crime and punishment an economic approach': 'https://doi.org/10.1086/259394',
    'wealth inequality in the united states since 1913': 'https://doi.org/10.1093/qje/qjw004',
    'endogenous technological change': 'https://doi.org/10.1086/261725',
    'constitutions and commitment': 'https://doi.org/10.1017/S0022050700009451',
    'meanings of methodological individualism': 'https://doi.org/10.1080/13501780701394094',
    'firm resources and sustained competitive advantage': 'https://doi.org/10.1177/014920639101700108',
    'measuring the output responses to fiscal policy': 'https://doi.org/10.1257/pol.4.2.1',
    'are government bonds net wealth': 'https://doi.org/10.1086/260266',
    'japan s slump and the return of the liquidity trap': 'https://doi.org/10.2307/2534694',
    'too much finance': 'https://doi.org/10.1007/s10887-015-9115-2',
    'model of growth through creative destruction': 'https://doi.org/10.2307/2951599',
    'understanding why crime fell in the 1990s': 'https://doi.org/10.1257/089533004773563485',
    'why do so many young american men commit crimes': 'https://doi.org/10.1257/jep.10.1.25',
    'la theorie economique du crime': 'https://doi.org/10.3406/sotra.1981.1671',
    'unified welfare analysis of government policies': 'https://doi.org/10.1093/qje/qjaa006',
    # articles sans DOI : page stable JSTOR
    'cost of capital corporation finance and the theory of investment': 'https://www.jstor.org/stable/1809766',
    'minimum wages and employment a case study of the fast food': 'https://www.jstor.org/stable/2118030',
    'a theory of production': 'https://www.jstor.org/stable/1811556',
    'macroeconomics of unbalanced growth': 'https://www.jstor.org/stable/1812111',
}

# erreurs relevées dans les bibliographies des corrigés (vérification du 15 décembre 2026) : (motif, remplacement)
# Un remplacement vide retire la référence (inexistante ou remplacée par une source vérifiée citée dans le texte).
CORRECTIONS = [
    (r'Tobias A\.,\s*He,\s*D\.', 'Adrian, T., He, D.'),
    (r'(laissé à la Grèce)\.\s*RTBF\s+Slate\.\s*\(2014', r'\1. RTBF. Slate. (2014'),
    # Alesina, Favero et Giavazzi : synthèse parue dans le Journal of Economic Perspectives (2019)
    (r'Alesina, A\., Favero, C\., (?:&amp;|&) Giavazzi, F\. \(2018\)\. Effects of Austerity\s?: Expenditure-Reducing Fiscal Consolidations\..*',
     'Alesina, A., Favero, C., &amp; Giavazzi, F. (2019). Effects of Austerity: Expenditure- and Tax-Based Approaches. <em>Journal of Economic Perspectives</em>, <em>33</em>(2), 141–162. https://doi.org/10.1257/jep.33.2.141'),
    # référence inexistante remplacée par la source réelle des chiffres cités
    (r'Duclos, J\.-Y\., (?:&amp;|&) Echevin, D\. \(2020\)\..*',
     'INSEE (2019). Redistribution monétaire. Dans <em>France, portrait social</em> (édition 2019, fiche 4.4). Insee Références. https://www.insee.fr/fr/statistiques/4238399'),
    (r'Daly, H\. E\. \(1974\)\. The Economics of the Steady-State\. The American Economic Review, 64 \(2\)\.',
     'Daly, H. E. (1974). The Economics of the Steady State. <em>The American Economic Review</em>, <em>64</em>(2), 15–21.'),
    (r'Jackson, M\. O\., (?:&amp;|&) Pernoud, A\. \(20(?:20|22)\)\. Systemic Risk in Financial Networks\s?: A Survey\..*',
     'Jackson, M. O., &amp; Pernoud, A. (2021). Systemic Risk in Financial Networks: A Survey. <em>Annual Review of Economics</em>, <em>13</em>, 171–202. https://doi.org/10.1146/annurev-economics-083120-111540'),
    (r'Baudry, P\. \(2021\)\. La politique économique allemande, Revue française de science politique, 71 \(2\), 219-237\.\s*', ''),
    (r'Penrose, E\. T\. \(1955\)\. Limites à la croissance et à la taille des entreprises\.',
     'Penrose, E. T. (1955). Limits to the Growth and Size of Firms.'),
    (r'Reddit AskEconomics\. \(2024\)\..*',
     'Krueger, A. O., &amp; Tuncer, B. (1982). An Empirical Test of the Infant Industry Argument. <em>The American Economic Review</em>, <em>72</em>(5), 1142–1152.'),
    (r'Krausmann, F\., Gingrich, S\., Eisenmenger, N\., Erb, K\.-H\., Haberl, H\., (?:&amp;|&) Fischer-Kowalski, M\. \(2014\)\.',
     'Giljum, S., Dittrich, M., Lieber, M., &amp; Lutter, S. (2014).'),
    (r'(Global Patterns of Material Flows and their Socio-Economic and Environmental Implications.*?319-339\.)(?!\s*https)', r'\1 https://doi.org/10.3390/resources3010319'),
    (r'Bown, C\. P\. \(2008\)\. Developing countries and enforcement of trade agreements\s?: why dispute settlement is not enough\. Journal of World Trade, 42 \(1\)\.',
     'Bown, C. P., &amp; Hoekman, B. M. (2008). Developing Countries and Enforcement of Trade Agreements: Why Dispute Settlement Is Not Enough. <em>Journal of World Trade</em>, <em>42</em>(1). https://hdl.handle.net/10986/5442'),
    (r'Kindleberger, C\. P\. (?:&amp;|&) Aliber, R\. Z\. \(1978\)\.', 'Kindleberger, C. P. (1978).'),
    (r'Johnson, I\. C\. \(2001\)\. « A Reappraisal of the Say’s Law Controversy »\. The Quarterly Journal of Australian Economics.*',
     'Johnson, I. C. (2001). A Reappraisal of the Say’s Law Controversy. <em>The Quarterly Journal of Austrian Economics</em>, <em>4</em>(4), 25–53. https://mises.org/quarterly-journal-austrian-economics/reappraisal-says-law-controversy'),
    (r'(Plantin, G\. \(2014\)\. L’euro dans la « guerre des monnaies »),?\s*$', r'\1. <em>Les notes du Conseil d’analyse économique</em>, n° 11.'),
    (r'Kates, S\. \(2019\)\..*', ''),
    (r'Keynes, J\. M\. \(1936\)\. « Théorie générale de l’emploi, de l’intérêt et de la monnaie »\. <em>The Quarterly Journal of Economics</em>, 51\(2\)\.',
     'Keynes, J. M. (1936). <em>The General Theory of Employment, Interest and Money</em>. Macmillan.'),
    (r'Allen, R\. C\. \(2005\)\. « English and Welsh Agriculture, 1300–1850: Output, Inputs, and Incomes »\..*',
     'Allen, R. C. (2005). <em>English and Welsh Agriculture, 1300–1850: Outputs, Inputs, and Income</em> [document de travail]. Nuffield College, University of Oxford.'),
    (r'Oosterbeek, H\. et al\. \(2004\)\..*',
     'Oosterbeek, H., Sloof, R., &amp; van de Kuilen, G. (2004). Cultural Differences in Ultimatum Game Experiments: Evidence from a Meta-Analysis. <em>Experimental Economics</em>, <em>7</em>(2), 171–188.'),
    (r'Hinterhuber, A\. \(2008\)\. Value-based pricing\s?: The perception of value\. Journal of Business Strategy\.',
     'Hinterhuber, A. (2008). Customer value-based pricing strategies: Why companies resist. <em>Journal of Business Strategy</em>, <em>29</em>(4), 41–50.'),
    (r'Akerlof, George A\. \(1970\)\. « The market of "lemons"\s?: Quality uncertainty and the market mechanism »\.',
     'Akerlof, George A. (1970). « The Market for “Lemons”: Quality Uncertainty and the Market Mechanism ».'),
    (r'Ambec, S\., Cohen, M\.\s?A\., Elgie, S\., (?:&amp;|&) Lanoie, P\. \(2011\)\..*',
     'Ambec, S., Cohen, M. A., Elgie, S., &amp; Lanoie, P. (2013). The Porter Hypothesis at 20: Can Environmental Regulation Enhance Innovation and Competitiveness? <em>Review of Environmental Economics and Policy</em>, <em>7</em>(1), 2–22. https://doi.org/10.1093/reep/res016'),
    (r'Commission européenne\. \(2020\)\. <strong>Règlement \(UE\) 2020/852</strong>.*',
     'Parlement européen et Conseil de l’Union européenne (2020). Règlement (UE) 2020/852 du 18 juin 2020 sur l’établissement d’un cadre visant à favoriser les investissements durables. <em>Journal officiel de l’Union européenne</em>, L 198, 13–43. https://eur-lex.europa.eu/eli/reg/2020/852/oj'),
    (r'London Borough of Newham\. \(2021\)\. Homelessness Review 2021\. <em>London Borough of Newham</em>\. Retrieved from \[lien\]\.',
     'London Borough of Newham (2021). <em>Homelessness Review 2021</em>.'),
    (r'(Allemagne d’aujourd’hui\s?: Revue française d’information sur l’Allemagne, 184</em>, )136146\.<em>TBF</em>\.', r'\g<1>136–146.'),
    (r'Sonntag, A\. \(2022\)\..*',
     'Sonntag, A. (2022). Que reste-t-il du conte de fées ? L’héritage de la Coupe du monde 2006 en Allemagne. <em>Football(s). Histoire, culture, économie, société</em>, 1, 71–80. https://doi.org/10.58335/football-s.116'),
    # corrigé dh-cb4-2026 : références introuvables retirées ou remplacées par les travaux vérifiés désormais cités dans le texte
    (r'Albouy, V\., (?:&amp;|&) Legendre, F\. \(2020\)\..*',
     'Arrondel, L., Debbich, M., &amp; Savignac, F. (2013). Financial Literacy and Financial Planning in France. <em>Numeracy</em>, <em>6</em>(2), article 8. https://doi.org/10.5038/1936-4660.6.2.8'),
    (r'Bach, L\., Calvet, L\. E\., (?:&amp;|&) Sodini, P\. \(2020\)\..*',
     'Bach, L., Calvet, L. E., &amp; Sodini, P. (2020). Rich Pickings? Risk, Return, and Skill in Household Wealth. <em>American Economic Review</em>, <em>110</em>(9), 2703–2747. https://doi.org/10.1257/aer.20170666'),
    (r'Bjorklund, A\., (?:&amp;|&) Freeman, R\. B\. \(2015\)\..*',
     'Björklund, A., &amp; Freeman, R. B. (1997). Generating Equality and Eliminating Poverty, the Swedish Way. Dans R. B. Freeman, R. Topel et B. Swedenborg (dir.), <em>The Welfare State in Transition: Reforming the Swedish Model</em>. University of Chicago Press.'),
    (r'Bozio, A\., (?:&amp;|&) Guillot, M\. \(2021\)\..*', ''),
    (r'Bozio, A\., (?:&amp;|&) Malgouyres, C\. \(2018\)\..*',
     'France Stratégie (2023). <em>Comité d’évaluation des réformes de la fiscalité du capital : rapport final</em>. https://www.strategie.gouv.fr/sites/strategie.gouv.fr/files/atoms/files/fs-2023-rapport-isf-quatrieme_rapport_complet_17octobre.pdf'),
    (r'Fama, E\. F\., (?:&amp;|&) French, K\. R\. \(2012\)\..*', ''),
    (r'Thoresen, T\. O\., (?:&amp;|&) Vattø, T\. E\. \(2020\)\..*',
     'Thoresen, T. O., Bø, E. E., Fjærli, E., &amp; Halvorsen, E. (2012). A Suggestion for Evaluating the Redistributional Effects of Tax Changes: With an Application to the 2006 Norwegian Tax Reform. <em>Public Finance Review</em>, <em>40</em>(3), 303–338. https://doi.org/10.1177/1091142111432446'),
    (r'Conseil d’Analyse Économique\. \(2019\)\. (?:Actionnariat et dividendes|Répartition des revenus et fiscalité du capital).*', ''),
    (r'Landais, C\. \(2020\)\. La fiscalité des dividendes.*', ''),
    (r'Godechot, O\. \(2021\)\. Finance, travail et inégalités.*',
     'Godechot, O. (2007). <em>Working rich : salaires, bonus et appropriation du profit dans l’industrie financière</em>. La Découverte.'),
    (r'Banque de France\. \(2022\)\. (?:Rapport sur les inégalités économiques|Rapport annuel sur la stabilité financière).*', ''),
    (r'INSEE\. \(2020\)\. Les mécanismes de redistribution en France\.?', 'INSEE (2019). Redistribution monétaire. Dans <em>France, portrait social</em> (édition 2019, fiche 4.4). Insee Références. https://www.insee.fr/fr/statistiques/4238399'),
    (r'INSEE\.? \((?:2020|2022)\)\.? (?:Répartition des revenus et des patrimoines en France|Les inégalités économiques en France\s?: Revenu|Les inégalités de revenus en France\s?: une analyse|Revenus et patrimoine des ménages – Données détaillées|Les revenus du capital en France\s?: répartition).*', ''),
    (r'OCDE\. \(2021\)\. (?:Inégalités économiques\s?: tendances mondiales|Statistiques des revenus des ménages et des inégalités).*',
     'OCDE (2018). <em>Taxation of Household Savings</em>. Études de politique fiscale de l’OCDE, n° 25. Éditions OCDE. https://doi.org/10.1787/9789264289536-en'),
    (r'Internal Revenue Service \(IRS\)\. \(2020\)\. Guide sur les taux d’imposition.*',
     'Internal Revenue Service (2020). <em>Topic No. 409, Capital Gains and Losses</em>. https://www.irs.gov/taxtopics/tc409'),
    (r'Chauvel, L\. \(2022\)\. Les inégalités intergénérationnelles.*', ''),
    (r'AMF\. \(2021\)\. Les performances réelles de différents placements.*', ''),
]

# références à ajouter (sources désormais citées dans le texte corrigé) : clef « id#n »
AJOUTS = {
    'dgccrf-officiel-2026#1': ['Amsden, A. H. (1989). <em>Asia’s Next Giant: South Korea and Late Industrialization</em>. Oxford University Press.'],
    'ifp-cb2-2027#2': [
        'Glasner, D. (2019). <em>Say’s Law and the Classical Theory of Depressions</em> [document de travail]. SSRN. https://doi.org/10.2139/ssrn.3401002',
        'Kates, S. (1998). <em>Say’s Law and the Keynesian Revolution: How Macroeconomic Theory Lost Its Way</em>. Edward Elgar.',
    ],
    'police-cb5-2027#1': [
        'Glasner, D. (2019). <em>Say’s Law and the Classical Theory of Depressions</em> [document de travail]. SSRN. https://doi.org/10.2139/ssrn.3401002',
        'Kates, S. (1998). <em>Say’s Law and the Keynesian Revolution: How Macroeconomic Theory Lost Its Way</em>. Edward Elgar.',
        'Johnson, I. C. (2001). A Reappraisal of the Say’s Law Controversy. <em>The Quarterly Journal of Austrian Economics</em>, <em>4</em>(4), 25–53. https://mises.org/quarterly-journal-austrian-economics/reappraisal-says-law-controversy',
    ],
}


def _brut(m):
    return re.sub(r'</?(?:em|strong)>', '', m)


def _marque(r):
    return r.replace('<em>', '\x01').replace('</em>', '\x02').replace('&amp;', '&')


_CORR = [(_brut(m), _marque(r)) for m, r in CORRECTIONS]


def _norm(t):
    import unicodedata
    t = unicodedata.normalize('NFKD', re.sub(r'<[^>]+>|[\x01-\x03]', ' ', t)).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


_CLES = sorted(((_norm(k), v) for k, v in ADRESSES.items()), key=lambda kv: -len(kv[0]))


def completer(t):
    """Corrige les erreurs connues et ajoute l'adresse d'une référence qui n'en a pas."""
    # la référence arrive en texte brut (italique marquée \x01…\x02) : comparaison sans les marques
    for motif, rempl in _CORR:
        brut = t.replace('\x01', '').replace('\x02', '')
        if re.search(motif, brut, flags=re.S):
            t = re.sub(motif, rempl, brut, flags=re.S)
    if not re.sub(r'[\x01\x02\s.]', '', t):
        return ''
    if re.search(r'https?://', t):
        return t
    n = ' ' + _norm(t) + ' '
    for cle, adr in _CLES:
        if ' ' + cle + ' ' in n:
            return t.rstrip() + ' ' + adr
    return t

# Lot A3 (18 décembre 2026) : références des corrigés restées sans adresse ; chaque lien a été vérifié (DOI Crossref,
# PDF de l'éditeur ou notice de catalogue dont l'auteur, le titre et l'année concordent)
ADRESSES.update({
    'distributive politics and economic growth': 'https://doi.org/10.2307/2118470',
    'finance solidaire publication pedagogique': 'https://www.banque-france.fr/system/files/2025-04/mda_finance-solidaire-VF.pdf',
    'the brussels effect how the european union rules the world': 'https://doi.org/10.1093/oso/9780190088583.001.0001',
    'prost c 2015 ameliorer': 'https://cae-eco.fr/static/pdf/cae-note024.pdf',
    'trends in income inequality and its impact on economic growth': 'https://doi.org/10.1787/5jxrjncwxv6j-en',
    'le nouvel interventionnisme economique europeen': 'https://www.calameo.com/books/0011913871c16286306de',
    'biens publics charite privee': 'https://econ.lse.ac.uk/staff/clandais/cgi-bin/Articles/CEP48-BiensPublics.pdf',
    'income distribution and macroeconomics': 'https://doi.org/10.2307/2297811',
    'the governance of global value chains': 'https://doi.org/10.1080/09692290500049805',
    'alimenter les villes par les circuits courts': 'https://doi.org/10.4000/geocarrefour.9581',
    'ralle p 2003 les nouvelles theories de la croissance': 'https://catalogue.bnf.fr/ark:/12148/cb390762331',
    'in search of homo economicus': 'https://doi.org/10.1257/aer.91.2.73',
    'independent commission on banking 2011 final report recommendations': 'http://bankingcommission.s3.amazonaws.com/wp-content/uploads/2010/07/ICB-Final-Report.pdf',
    'jevons w s 1865 the coal question': 'https://archive.org/details/bub_gb_gAAKAAAAIAAJ',
    'kaldor n 1957 a model of economic growth': 'https://doi.org/10.2307/2227704',
    'reforming the structure of the eu banking sector final report': 'https://finance.ec.europa.eu/system/files/2016-10/liikanen-report-02102012_en.pdf',
    'shadow economies around the world what did we learn over the last 20 years': 'https://doi.org/10.5089/9781484338636.001',
    'technical changes and the rate of profit': 'https://www.econbiz.de/Record/10002589627',
    'le grand recueil enquete sur les besoins de financement': 'https://avise.org/sites/default/files/media/document/Grand-Recueil_VF.pdf',
    '2014 redistribution inequality and growth': 'https://doi.org/10.5089/9781484352076.006',
    'say j b 1803 traite': 'https://catalogue.bnf.fr/ark:/12148/cb313071031',
})
_CLES = sorted(((_norm(k), v) for k, v in ADRESSES.items()), key=lambda kv: -len(kv[0]))

# doublons avec la bibliographie du cours (même adresse, titre rédigé autrement) : notice alignée sur celle du cours
# pour que la bibliographie générale n'en garde qu'une (lot A3)
CORRECTIONS += [
    (r'Banque de France\.? \(2025[^)]*\)\.\s*Défaillances d’entreprises \(novembre 2025\)', 'Banque de France (2025). Défaillances d’entreprises - 2025-11'),
    (r'Conseil de l’Union européenne\.? \(2024[^)]*\)\.\s*Réforme de la gouvernance économique : le Conseil adopte la réforme du cadre budgétaire de l’UE\s*\.',
     'Conseil de l’Union européenne (2024). Réexamen de la gouvernance économique : le Conseil adopte une réforme des règles budgétaires.'),
]
_CORR = [(_brut(m), _marque(r)) for m, r in CORRECTIONS]

# Lot A5 : même libellé « Ministère de l’Économie » dans les notices des corrigés (auteur ou éditeur)
CORRECTIONS += [
    (r'Minist[eè]re de l[’\']Économie(?:, des Finances et de la Souveraineté industrielle(?:, énergétique)? et numérique| et des Finances(?: publiques)?)(?=\s*[.,<])',
     'Ministère de l’Économie'),
]
_CORR = [(_brut(m), _marque(r)) for m, r in CORRECTIONS]

# Lot liens bibliographiques (20 décembre 2026) : références des corrigés restées sans adresse (adresses vérifiées)
ADRESSES.update({
    'formation employeur un eclairage inedit sur les tres petites entreprises': 'https://ideas.repec.org/p/hal/journl/halshs-05377123.html',
    'universel 2023 natixis paris': 'https://natixis.groupebpce.com/wp-content/uploads/2024/03/NATIXIS_URD2023_FR_2024_03_15.pdf',
    'code general des impots article 200': 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053543932',
    '75 1334 du 31 decembre 1975': 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000889241/',
    '86 912 du 6 aout 1986': 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000317767',
    'the coal question': 'https://oll.libertyfund.org/titles/jevons-the-coal-question',
    'sebastien arbola directeur general adjoint': 'https://www.senat.fr/compte-rendu-commissions/20230403/mi_biocarburants.html',
    'measuring the transaction sector in the american economy': 'https://www.nber.org/books-and-chapters/long-term-factors-american-economic-growth/measuring-transaction-sector-american-economy-1870-1970',
})
_CLES = sorted(((_norm(k), v) for k, v in ADRESSES.items()), key=lambda kv: -len(kv[0]))

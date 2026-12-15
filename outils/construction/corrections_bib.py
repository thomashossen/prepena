"""Corrections de ref.bib appliquées à la construction (le fichier de l'auteur n'est pas modifié).
Chaque correction est notée dans le journal des corrections."""
import re

CORRECTIONS = {
    'Frederick2020': {'author': 'Frederick, Donald E. and VanderWeele, Tyler J.'},
    'WHO2022Guidelines': {'author': '{Organisation mondiale de la santé}'},
    'rauch2016': {'author': 'Rauch, Andreas and Hatak, Isabella', 'journal': 'Journal of Business Venturing', 'volume': '31', 'number': '5', 'pages': '485--504', 'doi': '10.1016/j.jbusvent.2016.05.005', 'note': ''},
    'wright1992b': {'year': '1994'},
    'Caramichael2022': {'author': 'Caramichael, John and Rapp, Andreas', 'doi': '10.17016/IFDP.2022.1346', 'note': ''},
    'Fed_IFDP_1346': {'author': 'Caramichael, John and Rapp, Andreas', 'doi': '10.17016/IFDP.2022.1346', 'note': ''},
    'StremerchTellis2002': {'author': 'Stremersch, Stefan and Tellis, Gerard J.'},
    'Tresor2025': {'author': '{Direction générale du Trésor}'},
    'DG2018': {'author': '{Direction générale du Trésor}'},
    'DGTresor2023': {'author': '{Direction générale du Trésor}'},
    'DGTresor2024MicrocreditOM': {'author': '{Direction générale du Trésor}'},
    'DGT2024': {'author': '{Direction générale des Finances publiques}'},
    'DGRT2024FTTT': {'author': '{Direction générale des Finances publiques}'},
    'TUVSUDISO20400': {'author': '{TÜV SÜD}'},
    'Woolridge2023': {'author': 'Wooldridge, Jeffrey M.'},
    'VanLaethem2019': {'author': 'Van Laethem, Nathalie and Durand-Mégret, Béatrice'},
    'VanLaethem2014': {'author': 'Van Laethem, Nathalie and Moran, Stéphanie'},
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
    'TSMC2025': {'type': 'misc', 'author': '{TSMC}', 'year': '2025', 'title': 'TSMC Intends to Expand Its Investment in the United States to US$165 Billion to Power the Future of AI',
                 'howpublished': 'Communiqué de presse, 4 mars 2025', 'note': '\\url{https://pr.tsmc.com/english/news/3210}'},
    'Teece2007': {'type': 'article', 'author': 'Teece, David J.', 'year': '2007', 'title': 'Explicating Dynamic Capabilities: The Nature and Microfoundations of (Sustainable) Enterprise Performance',
                  'journal': 'Strategic Management Journal', 'volume': '28', 'number': '13', 'pages': '1319--1350', 'doi': '10.1002/smj.640'},
    'Apple2025AppStore': {'type': 'misc', 'author': '{Apple}', 'year': '2025', 'title': 'Global App Store Helps Developers Reach New Heights, Supporting \\$1.3 Trillion in Billings and Sales in 2024',
                          'howpublished': 'Apple Newsroom, 5 juin 2025', 'note': '\\url{https://www.apple.com/newsroom/2025/06/global-app-store-helps-developers-reach-new-heights/}'},
    'LeeTang1998': {'type': 'article', 'author': 'Lee, Hau L. and Tang, Christopher S.', 'year': '1998', 'title': 'Variability Reduction Through Operations Reversal',
                    'journal': 'Management Science', 'volume': '44', 'number': '2', 'pages': '162--172', 'doi': '10.1287/mnsc.44.2.162'},
    'INSEE2026Creations': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Les créations d’entreprises en 2025 : les créations d’entreprises poursuivent leur hausse',
                           'howpublished': 'Insee Première, n° 2092, janvier 2026', 'note': '\\url{https://www.insee.fr/fr/statistiques/8721354}'},
    'BDF2026Defaillances': {'type': 'article', 'author': 'Gonzalez, Olivier and Lê, Mathilde', 'year': '2026', 'title': 'Défaillances d’entreprises : les dynamiques à l’œuvre au terme de six années atypiques',
                            'journal': 'Bulletin de la Banque de France', 'number': '265-2', 'note': '\\url{https://www.banque-france.fr/system/files/2026-07/BDF-265-2_Defaillances-d_entreprises.pdf}'},
    'INSEE2025Entreprises': {'type': 'misc', 'author': '{INSEE}', 'year': '2025', 'title': 'L’essentiel sur… les entreprises',
                             'howpublished': 'Chiffres clés, données Ésane 2023', 'note': '\\url{https://www.insee.fr/fr/statistiques/5424748}. Consulté le 15/12/2026'},
    'BDF2025Protectionnisme': {'type': 'misc', 'author': '{Banque de France}', 'year': '2025', 'title': 'La hausse historique du protectionnisme aux États-Unis depuis janvier 2025',
                               'howpublished': 'Bloc-notes Éco, billet n° 413, 29 septembre 2025', 'note': '\\url{https://www.banque-france.fr/fr/actualites/la-hausse-historique-du-protectionnisme-aux-etats-unis-depuis-janvier-2025}'},
    'DGFIP2026FAQFacturation': {'type': 'misc', 'author': '{Direction générale des Finances publiques}', 'title': 'Foire aux questions : je découvre la facturation électronique (version du 1er septembre 2026)', 'year': '2026', 'note': '\\url{https://www.impots.gouv.fr/foire-aux-questions-je-decouvre-la-facturation-electronique}. Consulté le 15/12/2026'},
    'Infogreffe2026Confidentialite': {'type': 'misc', 'author': '{Infogreffe}', 'title': 'Dépôt des comptes annuels et confidentialité, pour qui ?', 'year': '2026', 'howpublished': 'Publié le 3 juin 2025, mis à jour le 15 juin 2026', 'note': '\\url{https://www.infogreffe.fr/actualites/depot-des-comptes-annuels-et-confidentialite--pour-qui--}'},
    'ECO2026RegimeSimplifie': {'type': 'misc', 'author': "{Ministère de l'Économie}", 'title': "Imposition des entreprises : qu'est-ce que le régime réel simplifié ?", 'year': '2026', 'howpublished': 'economie.gouv.fr, 3 avril 2026', 'note': '\\url{https://www.economie.gouv.fr/entreprises/gerer-sa-fiscalite-et-ses-impots/limpot-sur-les-benefices-ir-et/imposition-des-entreprises-quest-ce-que-le-regime-reel-simplifie}'},
    'DGFIP2026RSI': {'type': 'misc', 'author': '{Direction générale des Finances publiques}', 'title': 'Le régime simplifié d’imposition à la TVA est supprimé à compter du 1er janvier 2027', 'year': '2026', 'howpublished': 'impots.gouv.fr, 22 septembre 2026', 'note': '\\url{https://www.impots.gouv.fr/actualite/le-regime-simplifie-dimposition-la-tva-est-supprime-compter-du-1er-janvier-2027}'},
    'ECO2026Micro': {'type': 'misc', 'author': "{Ministère de l'Économie}", 'title': "Micro-entreprise : que se passe-t-il quand le seuil de chiffre d'affaires est dépassé ?", 'year': '2026', 'howpublished': 'economie.gouv.fr, 25 février 2026', 'note': '\\url{https://www.economie.gouv.fr/entreprises/gerer-sa-micro-entreprise/micro-entreprise-que-se-passe-t-il-quand-le-seuil-de-chiffre-daffaires-est-depasse}'},
    'INSEE2026ComptesNation': {'type': 'misc', 'author': 'Eguienta, Janine and Héam, Jean-Cyprien and Meinzel, Pauline', 'year': '2026', 'title': 'Les comptes de la Nation en 2025 : le PIB ralentit et le pouvoir d’achat des ménages se replie', 'howpublished': 'Insee Première, n° 2105, mai 2026', 'note': '\\url{https://www.insee.fr/fr/statistiques/8996855}'},
    'BDF2026Financement': {'type': 'misc', 'author': '{Banque de France}', 'year': '2026', 'title': 'Financement des entreprises – septembre 2026', 'howpublished': 'Stat Info, 12 novembre 2026', 'note': '\\url{https://www.banque-france.fr/fr/statistiques/credit/financement-des-entreprises-2026-09}'},
    'INSEE2026IPSE': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Au troisième trimestre 2026, les prix de production des services augmentent de 1,0 % sur le trimestre et de 2,8 % sur un an', 'howpublished': 'Informations rapides, n° 291, 26 novembre 2026', 'note': '\\url{https://www.insee.fr/fr/statistiques/9163976}'},
    'Douane2026EtatsUnis': {'type': 'misc', 'author': '{Direction générale des douanes et droits indirects}', 'year': '2026', 'title': 'Droits de douane américains : mesures tarifaires américaines et européennes en vigueur', 'howpublished': 'douane.gouv.fr, mise à jour le 12 novembre 2026', 'note': '\\url{https://www.douane.gouv.fr/droits-douane-etats-unis-mesures-tarifaires}'},
    'BDF2026Endettement': {'type': 'misc', 'author': '{Banque de France}', 'year': '2026', 'title': 'Taux d’endettement des agents non financiers – comparaisons internationales – 2026-T2', 'howpublished': 'Stat Info, 19 novembre 2026', 'note': '\\url{https://www.banque-france.fr/fr/statistiques/comptes-nationaux-financiers/taux-dendettement-des-agents-non-financiers-comparaisons-internationales-2026-q2}'},
    'Jensen1986': {'type': 'article', 'author': 'Jensen, Michael C.', 'year': '1986', 'title': 'Agency Costs of Free Cash Flow, Corporate Finance, and Takeovers', 'journal': 'American Economic Review', 'volume': '76', 'number': '2', 'pages': '323--329', 'note': '\\url{https://www.jstor.org/stable/1818789}'},
    'Myers1977': {'type': 'article', 'author': 'Myers, Stewart C.', 'year': '1977', 'title': 'Determinants of Corporate Borrowing', 'journal': 'Journal of Financial Economics', 'volume': '5', 'number': '2', 'pages': '147--175', 'doi': '10.1016/0304-405X(77)90015-0', 'note': ''},
    'BDF2026DefaillancesOct': {'type': 'misc', 'author': '{Banque de France}', 'year': '2026', 'title': 'Défaillances d’entreprises – octobre 2026', 'howpublished': 'Stat Info, 4 décembre 2026', 'note': '\\url{https://www.banque-france.fr/fr/statistiques/entreprises/defaillances-dentreprises-2026-10}'},
    'BDF2026EMCNov': {'type': 'misc', 'author': '{Banque de France}', 'year': '2026', 'title': 'Enquête mensuelle de conjoncture à début novembre 2026', 'howpublished': '9 novembre 2026', 'note': '\\url{https://www.banque-france.fr/fr/publications-et-statistiques/publications/enquete-mensuelle-de-conjoncture-debut-novembre-2026}'},
    'UE2026Omnibus': {'type': 'misc', 'author': '{Union européenne}', 'year': '2026', 'title': 'Directive (UE) 2026/470 du Parlement européen et du Conseil du 24 février 2026 modifiant les directives 2006/43/CE, 2013/34/UE, (UE) 2022/2464 et (UE) 2024/1760 en ce qui concerne certaines exigences relatives à la publication d’informations en matière de durabilité et au devoir de vigilance des entreprises', 'howpublished': 'Journal officiel de l’Union européenne, 26 février 2026', 'note': '\\url{https://eur-lex.europa.eu/eli/dir/2026/470/oj}'},
    'CentreInffo2025ANI': {'type': 'misc', 'author': 'Maugin, Claire', 'year': '2025', 'title': 'Loi « ANI Salariés expérimentés et dialogue social » : les principales mesures', 'howpublished': 'Centre Inffo, 29 octobre 2025', 'note': '\\url{https://www.centre-inffo.fr/site-droit-formation/actualites-droit/loi-ani-salaries-experimentes-et-dialogue-social-les-principales-mesures}'},
    'KooLi2016': {'type': 'article', 'author': 'Koo, Terry K. and Li, Mae Y.', 'year': '2016', 'title': 'A Guideline of Selecting and Reporting Intraclass Correlation Coefficients for Reliability Research', 'journal': 'Journal of Chiropractic Medicine', 'volume': '15', 'number': '2', 'pages': '155--163', 'doi': '10.1016/j.jcm.2016.02.012', 'note': ''},
    'FTC2025Noncompete': {'type': 'misc', 'author': '{Federal Trade Commission}', 'year': '2025', 'title': 'Federal Trade Commission Files to Accede to Vacatur of Non-Compete Clause Rule', 'howpublished': 'Communiqué, 5 septembre 2025', 'note': '\\url{https://www.ftc.gov/news-events/news/press-releases/2025/09/federal-trade-commission-files-accede-vacatur-non-compete-clause-rule}'},
    'INSEE2026IPCbase': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Indice des prix à la consommation : les changements de l’année 2026', 'howpublished': 'Documentation méthodologique', 'note': '\\url{https://www.insee.fr/fr/statistiques/documentation/IPC_operations_changement_annee_2026.pdf}'},
    'FMI2026COFER': {'type': 'misc', 'author': '{Fonds monétaire international}', 'year': '2026', 'title': 'Currency Composition of Official Foreign Exchange Reserves (COFER), World Aggregates, Second Quarter of 2026', 'howpublished': 'IMF Data Brief, 30 septembre 2026', 'note': '\\url{https://data.imf.org/en/news/imf-data-brief-september-30}'},
    'BDF2025Paiements': {'type': 'article', 'author': 'Bacos, Pauline and Bayol, Louis-Alexandre and Maranghi, Isabelle and Valdés-Curien, Isabelle', 'year': '2025', 'title': 'En 2024, les Français ont continué d’adopter des usages innovants dans leurs paiements', 'journal': 'Bulletin de la Banque de France', 'number': '261/5', 'note': '\\url{https://www.banque-france.fr/system/files/2025-12/BDF261-5_Cartographie-MP.pdf}'},
    'BCE2026M3': {'type': 'misc', 'author': '{BCE}', 'year': '2026', 'title': 'Monetary developments in the euro area: October 2026', 'howpublished': 'Communiqué de presse statistique, 26 novembre 2026', 'note': '\\url{https://www.ecb.europa.eu/press/stats/md/html/ecb.md2610~4bad1d63b5.en.html}'},
    'Keynes1937ExAnte': {'type': 'article', 'author': 'Keynes, John Maynard', 'year': '1937', 'title': 'The "Ex-Ante" Theory of the Rate of Interest', 'journal': 'The Economic Journal', 'volume': '47', 'number': '188', 'pages': '663--669', 'note': '\\url{https://www.jstor.org/stable/2225323}'},
    'AN2026Livret': {'type': 'misc', 'author': '{Ministère de l\'Économie et des Finances}', 'year': '2026', 'title': 'Réponse à la question écrite n° 9409 sur le taux de rémunération du livret A', 'howpublished': 'Assemblée nationale, dix-septième législature', 'note': '\\url{https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE9409.pdf}'},
    'DILA2026Epargne': {'type': 'misc', 'author': '{Direction de l\'information légale et administrative}', 'year': '2026', 'title': 'Livret A et LEP : quelle évolution des taux de rémunération à compter du 1er août 2026 ?', 'howpublished': 'Service-public.fr, actualité, juillet 2026', 'note': '\\url{https://www.service-public.gouv.fr/particuliers/actualites/A15818}'},
    'BDF2026ER': {'type': 'misc', 'author': '{Banque de France}', 'year': '2026', 'title': 'L\'épargne réglementée : rapport annuel 2025', 'howpublished': 'Rapport au ministre de l\'Économie et des Finances et au Parlement, juillet 2026', 'note': '\\url{https://www.banque-france.fr/system/files/2026-07/ER2025_Rapport-web.pdf}'},
    'Kaldor1971': {'type': 'article', 'author': 'Kaldor, Nicholas', 'year': '1971', 'title': 'Conflicts in National Economic Objectives', 'journal': 'The Economic Journal', 'volume': '81', 'number': '321', 'pages': '1--16', 'note': '\\url{https://ideas.repec.org/a/ecj/econjl/v81y1971i321p1-16.html}'},
    'Fed2025Statement': {'type': 'misc', 'author': '{Federal Open Market Committee}', 'year': '2025', 'title': 'Statement on Longer-Run Goals and Monetary Policy Strategy', 'howpublished': 'Board of Governors of the Federal Reserve System, version modifiée le 22 août 2025', 'note': '\\url{https://www.federalreserve.gov/monetarypolicy/monetary-policy-strategy-tools-and-communications-statement-on-longer-run-goals-monetary-policy-strategy-2025.htm}'},
    'BCE2025Strategie': {'type': 'misc', 'author': '{BCE}', 'year': '2025', 'title': 'ECB’s Governing Council updates its monetary policy strategy', 'howpublished': 'Communiqué de presse, 30 juin 2025', 'note': '\\url{https://www.ecb.europa.eu/press/pr/date/2025/html/ecb.pr250630~aabf988af8.en.html}'},
    'BCE2026Lagarde': {'type': 'misc', 'author': '{BCE}', 'year': '2026', 'title': 'ECB President Lagarde to step down on 7 February 2027', 'howpublished': 'Communiqué de presse, 29 octobre 2026', 'note': '\\url{https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr261029~abbb6dc64b.en.html}'},
    'CBS2026Warsh': {'type': 'misc', 'author': '{CBS News}', 'year': '2026', 'title': 'Kevin Warsh sworn in as new Fed chair at White House, replacing Powell', 'howpublished': 'CBS News, 22 mai 2026', 'note': '\\url{https://www.cbsnews.com/news/kevin-warsh-sworn-in-federal-reserve-chair/}'},
    'CE2024Gouvernance': {'type': 'misc', 'author': '{Commission européenne}', 'year': '2024', 'title': 'New economic governance framework', 'howpublished': 'Direction générale des affaires économiques et financières', 'note': '\\url{https://economy-finance.ec.europa.eu/economic-governance-framework/what-economic-governance-framework/evolution-eu-economic-governance/new-economic-governance-framework_en}'},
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

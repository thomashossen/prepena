# -*- coding: utf-8 -*-
"""Références ajoutées pour les sessions 2024 et 2025 de l'INSP (23 décembre 2026).
Un document sans publication en accès libre renvoie à la page du sujet officiel où il est reproduit."""
from annales_liens_officiels import SUJET, PAGES


def _u(url):
    return '\\url{' + url + '}'


def _p(session, k):
    i = f'insp-officiel-{session}'
    return _u(f'{SUJET[i]}#page={PAGES[i][k]}')


def _m(auteur, annee, titre, ou, note):
    return {'type': 'misc', 'author': auteur, 'year': str(annee), 'title': titre, 'howpublished': ou, 'note': note}


E25, I25, T25 = '2025-concours-externe', '2025-concours-interne', '2025-troisième-concours'
E24, I24, T24 = '2024-concours-externe', '2024-concours-interne', '2024-troisième-concours'

BIB = {
    # dette européenne
    'LappeZettelmeyer2026': _m('Lappe, Marie-Sophie and Zettelmeyer, Jeromin', 2026, 'A sober look at the case for common European Union debt', 'Bruegel, Working Paper, n° 20/2026',
                               _u('https://doi.org/10.64153/LLXC7363')),
    'ClaeysEtAl2023Cout': _m('Claeys, Grégory and McCaffrey, Conor and Welslau, Lennard', 2023, 'Une estimation du coût à long terme des emprunts de l’Union européenne',
                             'Bruegel, note pour le Parlement européen, PE 754.286', _u('https://www.europarl.europa.eu/RegData/etudes/BRIE/2023/754286/IPOL_BRI(2023)754286_EN.pdf')),
    'ClaeysEtAl2023Spread': _m('Claeys, Grégory and McCaffrey, Conor and Welslau, Lennard', 2023, 'The rising cost of European Union borrowing and what to do about it', 'Bruegel, Policy Brief, n° 12/23',
                               _u('https://www.bruegel.org/policy-brief/rising-cost-european-union-borrowing-and-what-do-about-it')),
    'DeMeyer2024': _m('{de Meyer}, Karl', 2024, 'L’Union européenne à la recherche de financements à la hauteur de ses objectifs', 'Les Échos, 15 juin 2024', _p(E25, 7)),
    'CE2023RessourcesPropres': _m('{Commission européenne}', 2023, 'Budget de l’UE : la Commission présente un train de mesures adapté pour la prochaine génération de ressources propres', 'Communiqué de presse, 20 juin 2023', _p(E25, 8)),
    'ToutelEurope2026Costa': _m('{Toute l’Europe}', 2026, 'Budget 2028-2034 de l’UE : le président du Conseil européen propose de réduire l’enveloppe de 204 milliards d’euros', '21 novembre 2026',
                                _u('https://www.touteleurope.eu/fonctionnement-de-l-ue/budget-2028-2034-de-l-ue-le-president-du-conseil-europeen-propose-de-reduire-l-enveloppe-de-204-milliards-d-euros/')),
    'EcoMaghrebin2026Budget': _m('{L’Économiste maghrébin}', 2026, 'UE : échec des négociations sur le budget 2028-2034', '27 novembre 2026',
                                 _u('https://www.leconomistemaghrebin.com/2026/11/27/ue-echec-des-negociations-sur-le-budget-2028-2034/')),
    # capital naturel
    'GreffetEtAl2012': _m('Greffet, Pierre and Mauroux, Amélie and Ralle, Pierre and Randriambololona, Céline', 2012, 'Définir et quantifier l’économie verte', 'Dans L’économie française, INSEE Références',
                          _u('https://www.insee.fr/fr/statistiques/fichier/1373978/ECOFRA12e_D3_eco_ver.pdf')),
    'Weber2012': _m('Weber, Jean-Louis', 2012, 'Mise en place expérimentale de comptes du capital-écosystème en Europe', '14e colloque de l’Association de comptabilité nationale, INSEE',
                    _u('https://www.insee.fr/fr/statistiques/fichier/2506363/acn14-session5-3-texte.pdf')),
    'AtkinsonEtAl2019': _m('Atkinson, Giles and Braathen, Nils Axel and Groom, Ben and Mourato, Susana', 2019, 'Analyse coûts-avantages et environnement : avancées théoriques et utilisation par les pouvoirs publics', 'OCDE (extraits du sujet)', _p(I25, 5)),
    'CNP2023': _m('{Conseil national de productivité}', 2023, 'Bilan des crises : compétitivité, productivité et transition climatique', 'Quatrième rapport annuel, France Stratégie (extraits du sujet)', _p(I25, 6)),
    'Beraud2000': _m('Béraud, Alain', 2000, 'Ricardo, Malthus, Say et les controverses de la « seconde génération »', 'Dans Nouvelle histoire de la pensée économique (extrait du sujet)', _p(I25, 1)),
    'LevrelMissemer2023': _m('Levrel, Harold and Missemer, Antoine', 2023, 'L’économie face à la nature. De la prédation à la coévolution', 'Chapitre 13 (extrait du sujet)', _p(I25, 2)),
    # politique industrielle
    'CE2026MACFAval': _m('{Commission européenne}', 2026, 'Commission welcomes political agreement on the strengthening of the Carbon Border Adjustment Mechanism', 'Communiqué de presse IP/26/2634, 1er décembre 2026',
                         _u('https://europa.eu/newsroom/ecpc-failover/pdf/ip-26-2634_en.pdf')),
    'Fortin2024': _m('Fortin, Frédéric', 2024, 'Pour Mario Draghi, pas de salut sans croissance', 'Localtis, Banque des Territoires, 10 septembre 2024', _p(T25, 1)),
    'Betbeze2024': _m('Betbèze, Jean-Paul', 2024, 'Rapport Draghi : un guide autant stratégique que diplomatique pour l’Europe', 'Fondation Robert Schuman, Policy paper, n° 767', _p(T25, 2)),
    'BatutKaiser2024': _m('Batut, Cyprien and Kaiser, Jonas', 2024, 'À quoi doit ressembler une stratégie industrielle européenne ?', 'Institut Avant-garde, 30 septembre 2024', _p(T25, 4)),
    'Guillou2023': _m('Guillou, Sarah', 2023, 'Le verdissement de la politique industrielle', 'Blog de l’OFCE, 8 juin 2023', _p(T25, 5)),
    'CourComptes2024Industrie': _m('{Cour des comptes}', 2024, '10 ans de politiques publiques en faveur de l’industrie : des résultats encore fragiles', 'Communication à la commission des finances de l’Assemblée nationale, novembre 2024',
                                   _u('https://www.ccomptes.fr/fr/publications/10-ans-de-politiques-publiques-en-faveur-de-lindustrie-des-resultats-encore-fragiles')),
    'LabrueEtAl2023': _m('Labrue, Lorine and Poirier, Léna and Bédier, Louis', 2023, 'L’action de l’État en faveur de la décarbonation de l’industrie', 'Les thémas de la DGE, n° 8', _p(T25, 7)),
    'SGPE2023Industrie': _m('{Secrétariat général à la planification écologique}', 2023, 'Mieux produire : la planification écologique de l’industrie', '18 juillet 2023', _p(T25, 8)),
    'SGPE2024Trajectoire': _m('{Secrétariat général à la planification écologique}', 2024, 'La planification écologique : trajectoire annualisée du plan de décarbonation 2030', 'Mai 2024', _p(T25, 9)),
    # pouvoir d'achat
    'JullienEtAl2024': _m('{Jullien de Pommerol}, Ombeline and Madec, Pierre and Plane, Mathieu and Sampognaro, Raul', 2024, 'De la crise Covid au choc inflationniste : une analyse macro/micro du pouvoir d’achat en France', 'OFCE, Policy brief, n° 124',
                          _u('https://www.ofce.sciences-po.fr/pdf/pbrief/2024/OFCEpbrief124.pdf')),
    'GasparEtAl2023': _m('Gaspar, Vitor and Goncalves, Carlos Eduardo and Mauro, Paolo and Poplawski-Ribeiro, Marcos', 2023, 'La politique budgétaire peut contribuer à juguler l’inflation et à protéger les personnes les plus vulnérables', 'Blog du FMI, 3 avril 2023',
                         _u('https://www.imf.org/fr/blogs/articles/2023/04/03/fiscal-policy-can-help-tame-inflation-and-protect-the-most-vulnerable')),
    'VilleroyGalhau2024Achat': _m('{Villeroy de Galhau}, François', 2024, 'Sur 25 ans, l’euro a aidé le pouvoir d’achat des Français', 'Entretien, France Inter, 23 avril 2024. Banque de France',
                                  _u('https://www.banque-france.fr/fr/interventions-gouverneur/france-inter-sur-25-ans-leuro-aide-le-pouvoir-dachat-des-francais')),
    'Chatellier2021': _m('Chatellier, Vincent', 2021, 'Comment la PAC soutient-elle le revenu des agriculteurs ? Entretien', 'INRAE, Société et territoires, 8 mai 2021', _p(E24, 1)),
    'DILA2023Egalim': _m('{Direction de l’information légale et administrative}', 2023, 'Loi Egalim 3 : vers un équilibre dans les relations commerciales entre l’agroalimentaire et la grande distribution', 'Entreprendre.Service-Public.fr, 4 mai 2023', _p(E24, 2)),
    # éducation
    'GuadalupeEtAl2022': _m('Guadalupe, Maria and Jaravel, Xavier and Philippon, Thomas and Sraer, David', 2022, 'Cap sur le capital humain pour renouer avec la croissance de la productivité', 'Les notes du Conseil d’analyse économique, n° 75',
                            _u('https://cae-eco.fr/en/cap-sur-le-capital-humain-pour-renouer-avec-la-croissance-de-la-productivite')),
    'Benhenda2020': _m('Benhenda, Asma', 2020, 'Capital humain, productivité et rémunération des enseignants. Entretien', 'Regards croisés sur l’économie, n° 27, 110-119', _p(I24, 8)),
    'AlganErnoult2012': _m('Algan, Yann and Ernoult, Thomas', 2012, 'L’importance de l’investissement dans l’éducation pour la croissance', 'Regards croisés sur l’économie, n° 12, 25-36', _p(I24, 7)),
    'OCDE2023PISAFrance': _m('{OCDE}', 2023, 'Programme international pour le suivi des acquis des élèves : principaux résultats pour la France du PISA 2022', 'OCDE', _p(I24, 2)),
    'OCDE2024SalairesEns': _m('{OCDE}', 2024, 'Évolution récente des salaires des enseignants en France', 'OCDE', _p(I24, 11)),
    'DEPP2023Depense': _m('{DEPP}', 2023, 'La dépense pour l’éducation', 'Dans L’état de l’École, n° 33. Ministère de l’Éducation nationale et de la Jeunesse', _p(I24, 9)),
    'MEN2021Budget': _m('{Ministère de l’Éducation nationale}', 2021, 'Le budget et les finances du système éducatif', 'education.gouv.fr', _p(I24, 10)),
    'MEN2023Revalorisation': _m('{Ministère de l’Éducation nationale}', 2023, 'Revalorisation des rémunérations et amélioration des perspectives de carrière des équipes éducatives', 'education.gouv.fr', _p(I24, 12)),
    # biodiversité
    'FranceStrategie2024Biodiversite': _m('{France Stratégie}', 2024, 'Mettre des valeurs sur la biodiversité : état des lieux et perspectives', 'Note d’analyse, n° 147, décembre 2024',
                                          _u('https://www.strategie-plan.gouv.fr/publications/mettre-valeurs-biodiversite-etat-lieux-perspectives')),
    'ChevassusAuLouis2009': _m('{Chevassus-au-Louis}, Bernard', 2009, 'Approche économique de la biodiversité et des services liés aux écosystèmes', 'Rapport au Premier ministre, n° 18, Centre d’analyse stratégique',
                               _u('https://strategie.archives-spm.fr/cas/system/files/rapport_18_biodiversite_web.pdf')),
    'Decret2013EvalInvest': _m('{Légifrance}', 2013, 'Décret n° 2013-1211 du 23 décembre 2013 relatif à la procédure d’évaluation des investissements publics', 'Extrait du sujet', _p(T24, 4)),
    'LaTribune2022Ipbes': _m('{La Tribune}', 2022, 'Biodiversité : la valeur de la nature encore trop mal prise en compte', '12 juillet 2022', _p(T24, 2)),
    'CGDD2021Evitement': _m('{Commissariat général au développement durable}', 2021, 'Guide pour la mise en œuvre de l’évitement. Concilier environnement et aménagement des territoires', 'Mai 2021', _p(T24, 7)),
    'Rambaud2023': _m('Rambaud, Alexandre', 2023, 'Donner une valeur économique à la nature : un changement de paradigme ?', 'The Conversation, 20 novembre 2023', _p(T24, 8)),
    'UsineNouvelle2023Compensation': _m('{L’Usine nouvelle}', 2023, 'Les mécanismes de compensation carbone contraints à une nécessaire remise en question', '13 février 2023', _p(T24, 9)),
    'Ribiere2013': _m('Ribière, Georges', 2013, 'Valeurs de la biodiversité, prix de la nature', 'Cairn', _p(T24, 12)),
    'OIEau2020Valeur': _m('{Office international de l’eau}', 2020, 'Comment évaluer la valeur économique des services rendus par l’environnement ?', 'Les agences de l’eau, 25 septembre 2020', _p(T24, 13)),
}

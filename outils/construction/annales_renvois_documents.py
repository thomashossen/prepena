# -*- coding: utf-8 -*-
"""Renvois « document N » dans tous les corrigés de sujets à dossier (demande de l'auteur, 25 décembre 2026, 14 h 49).

Une source qui figure dans le dossier est citée « Collet et Volat (2026), document 3 » ; reprise plus loin après « selon » ou « d'après »,
elle devient « (document 3) ». Une source extérieure garde sa seule citation : le lecteur distingue ainsi les deux.
- SOURCES (annales_donnees/renvois_documents.json) : épreuve → [[début de la notice, numéro du document], …], rapprochement relu à la main ;
- CONTEXTES : une même notice qui correspond à plusieurs documents, départagée par un fragment de la phrase qui précède ou qui suit la citation ;
- REMPLACER et AJOUTER : passages réécrits et phrases ajoutées en fin de paragraphe pour les documents que le corrigé ne citait pas ;
  l'anglais est donné avec le français et sert à i18n (deriver_documents.py).
`completer` est appelé par annales.page_epreuve avant lier_documents, qui pose les liens."""
import difflib
import json
import os
import re

NB = '\u00a0'
ICI = os.path.dirname(os.path.abspath(__file__))
F = os.path.join(ICI, 'annales_donnees', 'renvois_documents.json')
SOURCES = json.load(open(F, encoding='utf-8')) if os.path.exists(F) else {}

RETRAITES = ('dh-cb5-2027', 'inet-ext-cb5-2027')
CONTEXTES = {}
for _e in RETRAITES:
    CONTEXTES[_e] = [('Conseil d’orientation des retraites (2025)', '65,1', 2), ('Conseil d’orientation des retraites (2025)', '14,7', 1),
                     ('Conseil d’orientation des retraites (2025)', '21,8', 1), ('Conseil d’orientation des retraites (2025)', 'Danemark', 4)]
CONTEXTES['insp-officiel-2026-concours-externe'] = [('OCDE (2024)', 'subventions étrangères, applicable', 6), ('OCDE (2024)', 'enquêter d’office', 6), ('OCDE (2024)', 'CRRC', 4),
                                                    ('OCDE (2024)', 'champions nationaux peut', 4), ('OCDE (2024)', 'Autorité de la concurrence sur la conception', 4)]

# (épreuves, français, français nouveau, anglais, anglais nouveau) ; les fragments ne contiennent ni citation ni formule
REMPLACER = [
 (('inet-int-cb8-2027',), 'contre 30 % dans ceux de l’État, et que', 'contre 30 % dans ceux de l’État (document 3), et que', 'against 30% in those of central government, and when', 'against 30% in those of central government (document 3), and when'),
 (('dgccrf-gea-cb8-2027',), 'a d’ailleurs reculé de 1,7 %, et cette', 'a d’ailleurs reculé de 1,7 % (document 1), et cette', 'actually fell by 1.7%, and this', 'actually fell by 1.7% (document 1), and this'),
 (('dgccrf-gea-cb2-2027',), 'l’amende ne représente qu’environ 1,2 %', 'l’amende ne représente, par notre calcul, qu’environ 1,2 %', 'the fine represents only around 1.2%', 'the fine represents, by our calculation, only around 1.2%'),
 (('d3s-officiel-2025-externe',), 'dont le dossier résume l’étude', 'dont le document 2 résume l’étude', 'whose study is summarised in the documents', 'whose study is summarised in document 2'),
 (('d3s-officiel-2025-interne',), 'à la fin de 2024 dans le dossier, a', 'à la fin de 2024 (document 3), a', 'at the end of 2024 in the documents, reached', 'at the end of 2024 (document 3), reached'),
 (('d3s-officiel-2025-interne',), 'La note de 2022 présente dans le dossier fait', 'Le document 1 fait', 'The 2022 note included in the documents makes', 'Document 1 makes'),
 (('d3s-officiel-2026-interne',), 'décrites dans le dossier sont indexées', 'décrites dans le document 2 sont indexées', 'described in the documents are indexed', 'described in document 2 are indexed'),
 (('d3s-officiel-2026-interne',), 'd’euros en 2023 dans le dossier, et', 'd’euros en 2023 (document 2), et', 'billion euros in 2023 in the documents, and', 'billion euros in 2023 (document 2), and'),
 (('dgccrf-gea-cb3-2027',), ' du 16 octobre 2024 rapporte', ' du 16 octobre 2024 (document 1) rapporte', ' of 16 October 2024 reports', ' of 16 October 2024 (document 1) reports'),
 (('dgccrf-gea-cb3-2027',), 'l’article souligne', 'le document 1 souligne', 'the article stresses', 'document 1 stresses'),
 (('dgccrf-gea-cb4-2027',), 'fait de Monoprix une priorité : en juillet 2026', 'fait de Monoprix une priorité, avec 564 millions d’euros sur les 1,2 milliard d’investissements prévus en quatre ans (document 1) : en juillet 2026',
  'makes Monoprix a priority: in July 2026', 'makes Monoprix a priority, with 564 million euros of the 1.2 billion in investment planned over four years (document 1): in July 2026'),
 (('dgccrf-gea-officiel-2024',), 'rapporte <em>Le Revenu</em>.', 'rapporte <em>Le Revenu</em> (document 1).', 'reports <i>Le Revenu</i>.', 'reports <i>Le Revenu</i> (document 1).'),
 (('dgccrf-gea-officiel-2024',), 'en 2022, selon <em>Le Revenu</em>.', 'en 2022 (document 1).', 'in 2022, according to <i>Le Revenu</i>.', 'in 2022 (document 1).'),
 (('dgccrf-gea-officiel-2024',), '<em>Le Monde</em> note', '<em>Le Monde</em> (document 2) note', '<i>Le Monde</i> notes', '<i>Le Monde</i> (document 2) notes'),
 (('dgccrf-gea-officiel-2025',), 'selon l’article de <em>Challenges</em>.', 'selon l’article de <em>Challenges</em> (document 1).', 'according to the <i>Challenges</i> article.', 'according to the <i>Challenges</i> article (document 1).'),
 (('dgccrf-gea-officiel-2025',), 'Un cadre cité par l’article reconnaît', 'Un cadre cité dans le document 1 reconnaît', 'A manager quoted in the article acknowledges', 'A manager quoted in document 1 acknowledges'),
 (('dh-officiel-2025-externe',), 'comme l’indique le dossier', 'comme l’indique le document 7', 'as the documents indicate', 'as document 7 indicates'),
 (('dh-officiel-2026-externe',), 'étudié par le CEPII et présenté dans le dossier,', 'étudié par le CEPII (document 3),', 'studied by the CEPII and presented in the documents,', 'studied by the CEPII (document 3),'),
 (('inet-ext-cb3-2027',), ' reprend l’analyse dans le dossier, appelle', ' reprend l’analyse, appelle', ' takes up in the documents, uses', ' takes up, uses'),
 (('inet-int-officiel-2025',), 'proclame le Préambule de 1946, premier document du dossier.', 'proclame le Préambule de 1946 (document 1).', 'proclaims the Preamble of 1946, the first of the documents.', 'proclaims the Preamble of 1946 (document 1).'),
 (('insp-cb2-2026',), 'à son article D612-1-4, que', 'à son article D612-1-4 (document 4), que', 'in Article D612-1-4, for', 'in Article D612-1-4 (document 4), for'),
 (('insp-officiel-2025-troisième-concours',), 'par l’électricité, plus chère qu’aux États-Unis.', 'par l’électricité, deux à trois fois plus chère qu’aux États-Unis (document 1).',
  'involve electricity, which is more expensive than in the United States.', 'involve electricity, which is two to three times more expensive than in the United States (document 1).'),
]

RED = ('dh-cb1-2027', 'inet-ext-cb1-2027')
# (épreuves, début du paragraphe, phrase ajoutée à la fin, la même en anglais)
AJOUTER = [
 (('d3s-officiel-2025-interne',), 'Bozio et al. (2025) montrent que l’écart', 'Le document 2 en conclut que le retard tient au nombre de personnes en emploi, et non à la durée du travail de celles qui en ont un.',
  'Document 2 concludes that the gap stems from the number of people in work, not from the hours worked by those who have a job.'),
 (('dgccrf-gea-officiel-2026',), 'La croissance externe prend d’abord des formes', 'Ces opérations restent nombreuses : en 2024, un peu plus de 7 200 transactions de plus de 30 millions de dollars ont été conclues dans le monde, pour 3 600 milliards de dollars au total (document 1).',
  'Such operations remain numerous: in 2024, just over 7,200 transactions of more than 30 million dollars were completed worldwide, for a total of 3,600 billion dollars (document 1).'),
 (('dgccrf-gea-officiel-2026',), 'La croissance externe peut aussi prendre des formes plus souples', 'Les deux formes se combinent dans la pratique : en Amérique centrale, JCDecaux prend 70 % du capital d’IMC et réunit ses activités dans une coentreprise qu’il détient à 51 % (document 3), tandis que Stellantis a choisi une participation dans le constructeur chinois Leapmotor (document 2).',
  'In practice, the two forms are combined: in Central America, JCDecaux is taking 70% of the capital of IMC and bringing its activities together in a joint venture in which it holds 51% (document 3), while Stellantis has opted for a stake in the Chinese manufacturer Leapmotor (document 2).'),
 (RED, 'L’essentiel de la redistribution passe par les dépenses', 'En Europe, la France se distingue par des prestations très redistributives, grâce à leur volume ou à leur ciblage (document 7), alors que ses impôts ne font reculer l’indice de Gini que d’environ 0,02, contre 0,03 en moyenne dans l’OCDE (document 3).',
  'In Europe, France stands out for its highly redistributive benefits, owing to their volume or their targeting (document 7), whereas its taxes lower the Gini index by only around 0.02, against 0.03 on average in the OECD (document 3).'),
 (RED, 'L’impôt sur le revenu, très progressif, ne représente', 'L’association Oxfam France en déduit que, tous prélèvements additionnés, les classes populaires contribuent en proportion davantage que les classes aisées (document 6) ; ce calcul ne porte que sur les prélèvements, non sur les prestations reçues.',
  'The association Oxfam France infers from this that, all levies taken together, working-class households contribute proportionally more than affluent ones (document 6); this calculation covers levies only, not the benefits received.'),
 (('dh-cb2-2027',), 'L’Union européenne s’est dotée d’un cadre complet', 'Pour les épargnants, la règle pratique est plus simple : aucune société sérieuse ne peut garantir un rendement minimal sur un crypto-actif (document 5).',
  'For savers, the practical rule is simpler: no serious company can guarantee a minimum return on a crypto-asset (document 5).'),
 (('dh-cb3-2027',), 'La transition repose sur un ensemble d’innovations', 'Leur diffusion se heurte toutefois à un verrouillage sociotechnique, notion due à Paul David et à Brian Arthur : les choix techniques passés continuent d’orienter les suivants (document 4).',
  'Their spread nevertheless comes up against a socio-technical lock-in, a notion owed to Paul David and Brian Arthur: past technical choices continue to guide later ones (document 4).'),
 (RETRAITES, 'L’équilibre d’un régime par répartition dépend du rapport', 'En 2024, le système était encore proche de l’équilibre, avec un déficit de 1,7 milliard d’euros, soit 0,1 % du PIB, hors charges et produits financiers (document 3).',
  'In 2024, the system was still close to balance, with a deficit of 1.7 billion euros, or 0.1% of GDP, excluding financial charges and income (document 3).'),
 (('inet-ext-officiel-2024',), 'L’énergie explique l’essentiel des à-coups', 'Hors énergie, le déficit dépassait tout de même 6 milliards d’euros par mois en 2022 (document 1).',
  'Even excluding energy, the deficit exceeded 6 billion euros per month in 2022 (document 1).'),
 (('inet-ext-officiel-2024',), 'Obstfeld et Rogoff (1995) rappellent', 'La dette nette de la France envers l’étranger atteignait déjà 32,3 % du produit intérieur brut à la fin de 2021, près du seuil d’alerte européen de 35 % (document 7).',
  'France’s net external debt already stood at 32.3% of gross domestic product at the end of 2021, close to the European alert threshold of 35% (document 7).'),
 (('inet-int-officiel-2022',), 'Entre 2014 et 2017, les dotations avaient diminué', 'L’État attendait du dispositif 13 milliards d’euros d’économies en cinq ans par rapport à la tendance (document 7).',
  'The state expected the scheme to save 13 billion euros over five years compared with the trend (document 7).'),
 (('inet-int-officiel-2022',), 'Le plafond s’applique à la valeur des dépenses', 'Dans les petites communes, il ne resterait plus rien à réduire : Saint-Étienne-Lardeyrol a perdu 50 000 euros de dotations sur 230 000 en trois ans (document 3).',
  'In small municipalities, there would be nothing left to cut: Saint-Étienne-Lardeyrol lost 50,000 of its 230,000 euros in grants in three years (document 3).'),
 (('inet-int-officiel-2022',), 'La loi de finances pour 2025, accessible sur', 'En 2021 déjà, l’Association des maires de France reprochait au gel de la dotation globale de cacher une baisse pour plus de la moitié des communes (document 5).',
  'As early as 2021, the Association des maires de France complained that the freeze in the general operating grant concealed a cut for more than half of the municipalities (document 5).'),
 (('inet-int-officiel-2022',), 'Un contrat suppose que chacun ait quelque chose à perdre', 'Le ministre chargé des comptes publics posait d’ailleurs lui-même deux conditions en 2021 : le retour à une situation normale et le vote d’une loi de programmation (document 6).',
  'The minister in charge of public accounts himself set two conditions in 2021: a return to a normal situation and the passing of a programming act (document 6).'),
 (('inet-int-officiel-2023-troisieme',), 'Relever les taux renchérit le crédit', 'À la fin de 2022, la Banque de France n’attendait encore qu’une récession « temporaire et limitée » (document 5).',
  'At the end of 2022, the Banque de France still expected only a “temporary and limited” recession (document 5).'),
 (('inet-int-officiel-2024',), 'Le document 7 simule plusieurs trajectoires', 'Les outils existent déjà, de la loi du 23 octobre 2023 relative à l’industrie verte au crédit d’impôt pour les batteries, les panneaux solaires, les éoliennes et les pompes à chaleur (document 1). L’épargne privée peut y contribuer, puisque les conseillers financiers doivent désormais interroger leurs clients sur leurs préférences en matière de durabilité (document 2).',
  'The tools already exist, from the Act of 23 October 2023 on green industry to the tax credit for batteries, solar panels, wind turbines and heat pumps (document 1). Private savings can contribute, since financial advisers must now ask their clients about their sustainability preferences (document 2).'),
 (('insp-cb2-2025',), 'Les voitures électriques représentaient 9,8 % des ventes', 'L’écart avec la Norvège reste considérable : 79 % des voitures neuves y étaient électriques au premier semestre 2022 (document 7). En France, le retard des bornes porte surtout sur les copropriétés (document 12).',
  'The gap with Norway remains considerable: 79% of new cars there were electric in the first half of 2022 (document 7). In France, the delay in charging points mainly concerns jointly owned buildings (document 12).'),
 (('insp-cb2-2025',), 'Selon le Service des données et études statistiques (2022)', 'Cette contrainte est contestée : dès l’examen de la loi Climat, <em>Le Point</em> dénonçait un « diktat technologique » en faveur de l’électrique (document 8).',
  'This constraint is contested: as early as the debate on the Climate Act, <i>Le Point</i> denounced a “technological diktat” in favour of electric cars (document 8).'),
 (('insp-cb2-2025',), 'La batterie concentre une grande part', 'Chaque batterie pèse en moyenne 300 kilogrammes et contient du lithium, du cobalt, du nickel, du manganèse et du cuivre (document 11).',
  'Each battery weighs 300 kilograms on average and contains lithium, cobalt, nickel, manganese and copper (document 11).'),
 (('insp-cb2-2027', 'inet-int-cb2-2027'), 'La proximité ne garantit pas un meilleur bilan', 'Le mode de production compte davantage que le transport : le chauffage des serres suffit à alourdir le bilan de fraises locales (document 2).',
  'The method of production matters more than transport: heating greenhouses is enough to worsen the record of local strawberries (document 2).'),
 (('insp-cb3-2025',), 'L’INSEE (2023) montre que l’inflation a atteint', '<em>Les Échos</em> citent une entreprise dont la facture d’électricité est passée de 110 000 à 380 000 euros (document 6).',
  '<i>Les Échos</i> cites a firm whose electricity bill rose from 110,000 to 380,000 euros (document 6).'),
 (('insp-cb3-2025',), 'Les difficultés de recrutement touchent 91 %', 'Les mesures de crise avaient mobilisé 206 milliards d’euros à la fin de mars 2021, dont 135 milliards de prêts garantis par l’État (document 9).',
  'The crisis measures had mobilised 206 billion euros by the end of March 2021, including 135 billion in state-guaranteed loans (document 9).'),
 (('insp-cb3-2026',), 'L’enquête TraCov, menée par', 'Le télétravail régulier concernait 33 % des travailleurs à la fin de 2022, contre 3 % cinq ans plus tôt (document 8).',
  'Regular remote working involved 33% of workers at the end of 2022, against 3% five years earlier (document 8).'),
 (('insp-cb3-2026',), 'La Direction de l’animation de la recherche, des études et des', 'Dès avril 2020, des salariés confiaient à France Info vouloir démissionner ou déménager (document 5).',
  'As early as April 2020, employees were telling France Info that they wanted to resign or move home (document 5).'),
 (('insp-cb3-2026',), 'Les difficultés de recrutement relevées par', 'La relocalisation de productions en France, que le ministère de l’Économie présente comme un moyen de préserver l’emploi (document 4), demanderait elle aussi des salariés formés.',
  'Bringing production back to France, which the Ministry for the Economy presents as a means of preserving jobs (document 4), would also require trained employees.'),
 (('insp-cb4-2025',), 'Les séries longues publiées par', 'L’indice des prix des logements a progressé de près de 30 % de 2013 à 2023 (document 2), et les ventes de logements anciens reculaient de 8,1 % sur un an à la fin de février 2023 (document 5).',
  'The house price index rose by almost 30% from 2013 to 2023 (document 2), and sales of existing homes were down 8.1% year on year at the end of February 2023 (document 5).'),
 (('insp-cb4-2025',), 'Les loyers des baux en cours évoluent', 'Les charges s’y ajoutent : l’indice des prix du logement, de l’eau et de l’énergie est passé de 105,6 en mars 2020 à 125,3 en avril 2023, soit environ 19 % de hausse (document 3).',
  'Service charges come on top: the price index for housing, water and energy rose from 105.6 in March 2020 to 125.3 in April 2023, an increase of around 19% (document 3).'),
 (('insp-cb4-2025',), 'Le renchérissement du crédit et des coûts de construction', 'Les aides personnelles au logement devaient coûter 13,37 milliards d’euros au budget de l’État en 2023 (document 11), et le logement social, 5,6 millions de logements, représente un peu plus d’un cinquième des mises en chantier (document 9).',
  'Personal housing benefits were expected to cost the state budget 13.37 billion euros in 2023 (document 11), and social housing, with 5.6 million homes, accounts for just over one fifth of housing starts (document 9).'),
 (('insp-cb4-2026',), 'Selon l’INSEE (2021), la moitié des membres', 'Le revenu disponible moyen des ménages agricoles atteignait 52 400 euros en 2018, mais un tiers seulement venait de l’activité agricole (document 7). À long terme, les gains de productivité, combinés à la loi d’Engel, font baisser les prix alimentaires (document 10).',
  'The average disposable income of farming households was 52,400 euros in 2018, but only one third came from farming (document 7). In the long run, productivity gains, combined with Engel’s law, bring food prices down (document 10).'),
 (('insp-cb4-2026',), 'La politique agricole commune, instituée en 1962', 'Ses outils d’origine, taxes à l’importation, prix garantis et restitutions aux exportations, avaient conduit à la surproduction (document 6). Une aide d’environ 3 000 euros par an pendant cinq ans revalorise les droits des jeunes agriculteurs (document 9).',
  'Its original tools, import levies, guaranteed prices and export refunds, had led to overproduction (document 6). Support of around 3,000 euros per year for five years raises the entitlements of young farmers (document 9).'),
 (('insp-cb4-2026',), 'Le changement climatique accroît la variabilité', 'Il agit à la fois sur les quantités, sur la qualité des produits et sur leur régularité d’une année à l’autre (document 2).',
  'It affects quantities, product quality and regularity from one year to the next (document 2).'),
 (('insp-cb4-2026',), 'Le départ à la retraite d’un exploitant sur deux', 'Les formes collectives d’exploitation offrent une autre voie, même si la structure familiale y résiste au modèle industriel, comme l’a montré l’expérience québécoise (document 8).',
  'Collective forms of farming offer another route, even though the family structure resists the industrial model within them, as the Quebec experience has shown (document 8).'),
 (('insp-cb4-2027', 'inet-int-cb4-2027'), 'La réforme adoptée par le Conseil', 'Le Fonds monétaire international recommande un effort concentré en début de période, de 1,1 point de PIB en 2026, puis d’environ 0,9 point par an (document 6).',
  'The International Monetary Fund recommends an effort concentrated at the start of the period, of 1.1 points of GDP in 2026, then around 0.9 points per year (document 6).'),
 (('insp-cb5-2025',), 'La loi sur l’eau de 1964 a créé', 'La loi de 1992 y a ajouté la planification, par des schémas propres à chaque bassin (document 6).',
  'The 1992 Act added planning to this, through schemes specific to each basin (document 6).'),
 (('insp-cb5-2025',), 'En 2022, 29,3 milliards de mètres cubes', 'Les nappes s’épuisent aussi : l’Europe perdrait environ 84 gigatonnes d’eau par an (document 4), et la pluviométrie devrait baisser de 20 à 50 % en Europe du Sud d’ici à la fin du siècle (document 2). L’agriculture représente 70 % des prélèvements mondiaux (document 7), mais l’industrie compte localement : les fabricants de semi-conducteurs de Crolles consomment 29 000 mètres cubes par jour (document 5).',
  'Aquifers are also being depleted: Europe is thought to be losing around 84 gigatonnes of water per year (document 4), and rainfall is expected to fall by 20 to 50% in southern Europe by the end of the century (document 2). Farming accounts for 70% of world withdrawals (document 7), but industry matters locally: the semiconductor manufacturers in Crolles consume 29,000 cubic metres per day (document 5).'),
 (('insp-cb5-2025',), 'Le prix moyen de l’eau et de l’assainissement', 'Le prix est une condition nécessaire, mais non suffisante : il faut le combiner avec des quantités et tenir compte de l’équité, comme dans la tarification progressive de Los Angeles (document 1).',
  'Price is a necessary but not a sufficient condition: it must be combined with quantities and take account of fairness, as in the progressive pricing of Los Angeles (document 1).'),
 (('insp-cb5-2025',), 'Le retard français dans la réutilisation', 'Sans changement radical, le monde pourrait perdre 40 % de ses réserves d’eau d’ici à 2030, selon l’Organisation des Nations unies (document 3).',
  'Without radical change, the world could lose 40% of its water reserves by 2030, according to the United Nations (document 3).'),
 (('insp-cb5-2027',), 'Selon l’INSEE (2024), la part des immigrés', 'Au recensement de 1999, les étrangers représentaient 5,6 % de la population (document 7). En 2012, la France accueillait environ 200 000 migrants par an, soit 3,1 pour mille habitants, l’un des taux les plus faibles de l’OCDE (document 5).',
  'In the 1999 census, foreigners made up 5.6% of the population (document 7). In 2012, France was taking in around 200,000 migrants per year, or 3.1 per thousand inhabitants, one of the lowest rates in the OECD (document 5).'),
 (('inet-int-cb5-2027',), 'Selon l’INSEE (2024), la part des immigrés', 'En 2012, la France accueillait environ 200 000 migrants par an, soit 3,1 pour mille habitants, l’un des taux les plus faibles de l’OCDE (document 5).',
  'In 2012, France was taking in around 200,000 migrants per year, or 3.1 per thousand inhabitants, one of the lowest rates in the OECD (document 5).'),
 (('insp-cb6-2027', 'inet-int-cb6-2027'), 'La directive DAC8, adoptée par', 'La fiscalité nationale se durcit aussi : à la fin de 2022, l’Italie prévoyait de taxer à 26 % les plus-values supérieures à 2 000 euros, et le Portugal à 28 % les gains de court terme (document 6).',
  'National taxation is also tightening: at the end of 2022, Italy planned to tax capital gains above 2,000 euros at 26%, and Portugal short-term gains at 28% (document 6).'),
 (('insp-officiel-2024-concours-externe',), 'La direction générale du Trésor (2023) rappelle la règle', 'Le vieillissement resserrera encore la contrainte : dans l’Union, le taux de dépendance atteindrait 60 à 70 % en 2100, même si les flux migratoires se maintenaient (document 7).',
  'Ageing will tighten the constraint further: in the Union, the dependency ratio would reach 60 to 70% in 2100, even if migration flows were maintained (document 7).'),
 (('insp-officiel-2024-concours-interne',), 'Un élève du secondaire coûte plus cher', 'Rapporté au PIB, l’effort français dépasse la moyenne de l’OCDE, ainsi que celui de l’Allemagne et de l’Italie (document 3).',
  'As a share of GDP, French spending exceeds the OECD average, as well as that of Germany and Italy (document 3).'),
 (('insp-officiel-2024-concours-interne',), 'Entre 2018 et 2022, les élèves français ont perdu', 'La durée des études ne dit rien de ces acquis : 29,9 % des femmes possèdent un diplôme supérieur à bac + 2 (document 1).',
  'Years of schooling say nothing about these skills: 29.9% of women hold a qualification above two years of higher education (document 1).'),
 (('insp-officiel-2024-troisième-concours',), 'Le rapport de Chevassus-au-Louis (2009)', 'La plateforme intergouvernementale sur la biodiversité recense dix-huit services, en trois familles : régulation, fourniture de matières et apports immatériels (document 11).',
  'The intergovernmental platform on biodiversity lists eighteen services in three families: regulation, provision of materials and non-material contributions (document 11).'),
 (('insp-officiel-2024-troisième-concours',), 'Les zones humides illustrent l’enjeu', 'Une prairie inondable absorbe les crues et recharge les nappes (document 10).',
  'A flood meadow absorbs floods and recharges aquifers (document 10).'),
 (('insp-officiel-2024-troisième-concours',), 'Une tonne de carbone évitée à Lille', 'Le marché européen du carbone fonctionne parce qu’il réunit une unité mesurable, un plafond et un contrôle (document 14), conditions que la biodiversité ne remplit pas.',
  'The European carbon market works because it brings together a measurable unit, a cap and controls (document 14), conditions that biodiversity does not meet.'),
 (('insp-officiel-2025-concours-externe',), 'Samuelson (1954) a montré', 'L’encours des obligations de l’Union est déjà passé d’environ 50 à 540 milliards d’euros en moins de quatre ans (document 2). Le règlement de 2020 limitait pourtant l’instrument dans le temps, avec des paiements à effectuer avant la fin de 2026 (document 4).',
  'The Union’s outstanding bonds have already risen from around 50 to 540 billion euros in less than four years (document 2). The 2020 Regulation nevertheless limited the instrument in time, with payments to be made before the end of 2026 (document 4).'),
 (('insp-officiel-2025-concours-externe',), 'Une dette pérenne exige une recette pérenne', 'Les subventions de NextGenerationEU doivent d’ailleurs être remboursées par le budget européen de 2028 à 2058 (document 3).',
  'The NextGenerationEU grants must in any case be repaid by the European budget from 2028 to 2058 (document 3).'),
 (('insp-officiel-2025-concours-interne',), 'L’économie sait attribuer une valeur', 'La propriété a aussi un revers, l’exclusion : en Angleterre, le Black Act de 1723 a puni des usages longtemps tolérés dans les forêts (document 2).',
  'Property also has a downside, exclusion: in England, the Black Act of 1723 punished uses long tolerated in the forests (document 2).'),
 (('insp-officiel-2025-concours-interne',), 'Le Conseil national de productivité (2023) rapporte', 'L’alerte est ancienne : le rapport Charney annonçait dès 1979 un réchauffement d’environ 3 °C pour un doublement du dioxyde de carbone (document 8).',
  'The warning is an old one: as early as 1979, the Charney report predicted a warming of around 3 °C for a doubling of carbon dioxide (document 8).'),
 (('insp-officiel-2025-troisième-concours',), 'Draghi (2024) chiffre l’investissement', 'L’Italie et la France ont bien accueilli le rapport ; l’Allemagne et les Pays-Bas y ont vu une invitation à s’endetter ensemble (document 3).',
  'Italy and France welcomed the report; Germany and the Netherlands saw in it an invitation to borrow together (document 3).'),
 (('insp-officiel-2025-troisième-concours',), 'L’industrie produit 18 % des émissions', 'Les cinquante plus grands sites doivent réduire leurs émissions de 24 millions de tonnes d’ici à 2030 (document 10).',
  'The fifty largest sites must cut their emissions by 24 million tonnes by 2030 (document 10).'),
]

# (épreuves, numéro du document, phrase ajoutée à la fin du résumé affiché, la même en anglais) : chiffres du document que le corrigé cite et que le résumé ne
# donnait pas (règle de l'auteur, 24 décembre 2026, 14 h 02) ; relus dans le document le 25 décembre 2026
COMPLEMENTS = [
 (('inet-int-officiel-2020',), 2, 'Autre chiffre du document : en 2009, les droits de douane ne formaient que 8 % des mesures protectionnistes.',
  'Another figure in the document: in 2009, customs duties made up only 8% of protectionist measures.'),
 (('inet-int-officiel-2024-troisieme',), 8, 'Autre chiffre du document : en 2070, plus de 30 % des habitants auraient 65 ans ou plus dans 64 départements.',
  'Another figure in the document: by 2070, more than 30% of inhabitants would be aged 65 or over in 64 departments.'),
 (('inet-int-officiel-2024',), 11, 'Autres chiffres du document : l’effort annuel se partage surtout entre la rénovation des logements (21 milliards d’euros), celle des bureaux et des commerces (17), les entreprises (13) et les bâtiments publics (10).',
  'Other figures in the document: the annual effort is mainly divided between the renovation of housing (21 billion euros), that of offices and shops (17), firms (13) and public buildings (10).'),
 (('inet-int-officiel-2025',), 7, 'Autre chiffre du document : les volontaires étaient privés d’emploi depuis 56 mois en moyenne.',
  'Another figure in the document: the volunteers had been out of work for 56 months on average.'),
 (('fph-int-cb3-2027',), 1, 'Autres chiffres du document : entre 2020 et 2024, l’écart d’espérance de vie entre les 5 % les plus aisés et les 5 % les plus modestes atteint 13 ans chez les hommes et près de 9 ans chez les femmes.',
  'Other figures in the document: between 2020 and 2024, the gap in life expectancy between the richest 5% and the poorest 5% was 13 years for men and almost 9 years for women.'),
 (('inet-int-cb7-2027',), 5, 'Autres chiffres du document : les recettes tarifaires atteignent 38 millions d’euros à Grenoble et 265 millions à Lyon.',
  'Other figures in the document: fare revenue amounts to 38 million euros in Grenoble and 265 million in Lyon.'),
 (('inet-int-cb8-2027',), 2, 'Autres chiffres du document : la Cour des comptes européenne évalue l’ensemble de la commande publique à 400 milliards d’euros par an, soit 14 % du PIB.',
  'Other figures in the document: the European Court of Auditors puts public procurement as a whole at 400 billion euros per year, or 14% of GDP.'),
 (('inet-int-cb8-2027',), 8, 'Autre chiffre du document : les jeunes entreprises innovantes ont reçu 1,75 milliard d’euros de commandes publiques en 2022.',
  'Another figure in the document: innovative young companies received 1.75 billion euros of public orders in 2022.'),
 (('inet-int-cb9-2027',), 2, 'Autre chiffre du document : le nombre de médecins en activité a augmenté de 40,6 % en Haute-Savoie entre 2010 et 2026.',
  'Another figure in the document: the number of practising doctors rose by 40.6% in Haute-Savoie between 2010 and 2026.'),
 (('inet-int-cb9-2027',), 10, 'Autre chiffre du document : les recettes des centres de la région Centre-Val de Loire se sont élevées à 0,25 million d’euros en 2021.',
  'Another figure in the document: the revenue of the centres in the Centre-Val de Loire region amounted to 0.25 million euros in 2021.'),
 (('dgccrf-gea-cb8-2027',), 1, 'Autre chiffre du document : un avion de nouvelle génération consomme jusqu’à 25 % de carburant de moins par passager.',
  'Another figure in the document: a new-generation aircraft uses up to 25% less fuel per passenger.'),
 (('insp-cb3-2026',), 11, 'Autre chiffre du document : au premier semestre 2022, les salaires mensuels réels ont baissé de 0,9 % dans le monde.',
  'Another figure in the document: in the first half of 2022, real monthly wages fell by 0.9% worldwide.'),
 (('insp-officiel-2024-concours-interne',), 12, 'Autres chiffres du document : un professeur titulaire débute à 2 102 euros nets par mois, et à 2 466 euros en réseau d’éducation prioritaire renforcé.',
  'Other figures in the document: a tenured teacher starts on 2,102 euros net per month, and on 2,466 euros in a reinforced priority education network.'),
 (('insp-officiel-2026-concours-interne',), 4, 'Autres chiffres du document : 63 % des utilisateurs de l’IA dans la finance et l’industrie manufacturière se disent plus satisfaits de leur travail, mais 75 % dans la finance et 77 % dans l’industrie jugent que leurs cadences se sont accélérées.',
  'Other figures in the document: 63% of AI users in finance and manufacturing say that they enjoy their work more, but 75% in finance and 77% in manufacturing consider that their pace of work has increased.'),
 (('insp-officiel-2026-concours-interne',), 6, 'Autre chiffre du document : en mai 2023, 35 % des établissements de dix salariés ou plus utilisaient l’intelligence artificielle ou la déployaient.',
  'Another figure in the document: in May 2023, 35% of establishments with ten or more employees were using or deploying artificial intelligence.'),
 (('insp-officiel-2026-troisième-concours',), 7, 'Autres chiffres du document : la trésorerie est un enjeu pour 72 % des structures interrogées, et les fonds propres pour 75 %.',
  'Other figures in the document: cash flow is an issue for 72% of the organisations surveyed, and equity for 75%.'),
]

DANS_LE_DOSSIER = re.compile(r',?\s(?:jointe?s? au dossier|cité dans le dossier|reproduit dans le dossier|dans le dossier|dans le document joint au dossier|dans l’éditorial joint au dossier'
                             r'|dont la note figure au dossier|dont le dossier présente l’étude)(?=[,.])')
CITE = re.compile(r'<a class="cite" href="#(bib-\d+-\d+)"[^>]*>(?:(?!</a>).)*</a>', re.S)
REPRISE = re.compile(r'(?<![;:(])(?<!\bet)(?<!\bou)(?<!\bmais)(,?)[ \u00a0](?:selon|d’après) (?:l’|la |le |les )?$')
VUS = {'remplacer': set(), 'ajouter': set(), 'sources': set()}
TETE_DOC = re.compile(r'<span class="ann-doc-n">Document[^0-9]*?(\d+)</span>')


def cle(notice):
    """« INSEE (2026b). Titre… » → « INSEE (2026). Titre… » : la lettre qui départage deux notices peut changer d'une construction à l'autre."""
    t = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', notice)).replace('&amp;', '&').strip()
    return re.sub(r'(\((?:19|20)\d\d)[a-z]{1,2}\)', r'\1)', t)[:90].strip()


def _typo(t):
    t = re.sub(r'(\d) (\d{3})(?!\d)', '\\1\u202f\\2', t)
    t = re.sub(r' (%|°C|:|;|»)', NB + r'\1', t).replace('« ', '«' + NB)
    return re.sub(r'\b(documents?) (\d)', r'\1' + NB + r'\2', t)


def _suite(t):
    """Ponctuation à placer après « document N » : une virgule, sauf si la phrase s'arrête ou marque déjà une pause."""
    if re.match(r'\s*</(?:p|li|td|h\d)>', t):                      # fin du paragraphe
        return ''
    t = re.sub(r'<[^>]+>', '', t[:120])
    return '' if not t.strip() or re.match(r'\s*[.,;:)!?»]', t) else ','


def nombres(t):
    """Nombres écrits en chiffres dans un fragment de page, années exceptées."""
    t = re.sub(r'<[^>]+>', '', t).replace('&nbsp;', ' ').replace('&#8239;', ' ')
    t = re.sub(r'[\u202f\u00a0\u2009]', ' ', t)
    t = re.sub(r'(?<=\d) (?=\d{3}(?!\d))', '', t)
    return {x[:-2] if x.endswith(',0') else x for x in re.findall(r'\d+(?:,\d+)?', t) if not re.fullmatch(r'(?:19|20)\d\d', x)}


def complements(page, ident):
    """Ajoute aux résumés affichés les chiffres de COMPLEMENTS ; sans effet si la phrase y est déjà."""
    for ids, n, fr, _en in COMPLEMENTS:
        if ident not in ids:
            continue
        p = '<p>' + _typo(fr) + '</p>'
        if p in page:
            continue
        m = next((m for m in TETE_DOC.finditer(page) if m.group(1) == str(n)), None)
        fin = page.find('</details>', m.end()) if m else -1
        i = page.find('<p class="ann-doc-absent">Texte non reproduit', m.end(), fin) if fin > 0 else -1
        if i < 0:
            print('RENVOIS DOCUMENTS : résumé introuvable', ident, n)
            continue
        page = page[:i] + p + page[i:]
    return page


def documents(tete):
    """Nombres affichés par document : {numéro: ensemble}."""
    L = list(TETE_DOC.finditer(tete))
    return {int(m.group(1)): nombres(tete[m.end():tete.find('</details>', m.end())]) for m in L}


def completer(page, ident, trace=False):
    """trace : l'attribut data-r indique la nature de chaque renvoi (a : ajouté après la citation ; r : mis à la place de la citation), pour deriver_documents.py."""
    page = complements(page, ident)
    i = page.find('<div class="corrige-texte')
    if i < 0:
        return page
    tete, corps = page[:i], page[i:]
    for ids, a, b, _x, _y in REMPLACER:
        if ident in ids:
            a, b = _typo(a), _typo(b)
            if corps.count(a) == 1:
                corps = corps.replace(a, b)
                VUS['remplacer'].add((ident, a))
            else:
                print('RENVOIS DOCUMENTS : fragment', corps.count(a), 'fois', ident, a[:60])
    for ids, a, b, _x in AJOUTER:
        if ident in ids:
            n = 0
            for m in re.finditer(r'<p>(.*?)</p>', corps, re.S):
                if re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', m.group(1))).replace('&amp;', '&').startswith(a):
                    corps = corps[:m.end(1)] + ' ' + _typo(b) + corps[m.end(1):]
                    n = 1
                    break
            if not n:
                print('RENVOIS DOCUMENTS : paragraphe introuvable', ident, a[:60])
    S = {cle(a): n for a, n in SOURCES.get(ident, [])}
    P = {m.group(1): cle(m.group(2)) for m in re.finditer(r'<p id="(bib-\d+-\d+)">(.*?)</p>', corps, re.S)}
    B = {k: S[c] for k, c in P.items() if c in S}
    for a, n in S.items():                              # des passes ultérieures retouchent les notices (« de Meyer », « M. Gabriel Attal ») : même année, texte proche
        if a not in P.values():
            an = re.search(r'\((\d{4})\)', a)
            L = sorted(((difflib.SequenceMatcher(None, a.lower(), c.lower()).ratio(), k) for k, c in P.items() if k not in B and an and an.group(0) in c), reverse=True)
            if L and L[0][0] > 0.7:
                B[L[0][1]] = n
            else:
                print('RENVOIS DOCUMENTS : notice introuvable', ident, a[:70])
    VUS['sources'] |= {(ident, c) for c in P.values() if c in S}
    X = [(a, b, n) for a, b, n in CONTEXTES.get(ident, [])]
    if not B and not X:
        return tete + corps
    out, pos, deja, corrige, affiche = [], 0, set(), None, documents(tete)
    for m in CITE.finditer(corps):
        n = B.get(m.group(1))
        avant, apres = corps[pos:m.start()], corps[m.end():m.end() + 700]
        phrase = re.sub(r'<[^>]+>', '', corps[max(0, m.start() - 500):m.end() + 260])
        for a, b, k in X:
            if P.get(m.group(1), '').startswith(a) and _typo(b) in phrase:
                n = k
                break
        c = corps.count('<div class="corrige-texte', 0, m.start())
        if c != corrige:
            corrige, deja = c, set()
        if not n:
            continue
        pris = corps[m.end():m.end() + 300]
        x = DANS_LE_DOSSIER.match(pris)
        if x:
            apres = apres[x.end():]
        fin = m.end() + (x.end() if x else 0)
        phrase_fin = re.split(r'[.?!](?:\s|<)', re.sub(r'<[^>]+>', '', pris))[0]
        if re.search(r'documents?[ \u00a0]' + str(n) + r'(?!\d)', phrase_fin):
            deja.add(n)
            continue
        r = REPRISE.search(avant)
        if r and len(affiche.get(n, ())) >= 3:            # la source reste nommée quand le résumé affiché ne donne pas le chiffre
            bout = re.split(r'[.?!;]\s|</a>|<p>|<li>', re.sub(r'\([^()]*\)', '', corps[max(0, m.start() - 600):m.start()]))[-1]
            if 'par notre calcul' not in bout and nombres(bout) - affiche[n]:
                r = None
        ref = 'document' + NB + str(n)
        t = f'<span data-r="%s" data-b="{m.group(1)}">{ref}</span>' if trace else '%.0s' + ref
        if n in deja and r and not _suite(apres) and not re.match(r'\s*, (?:qui|dont|lequel|laquelle|où)\b', apres) and not re.sub(r'<[^>]+>', '', avant[:r.start()]).endswith(')'):
            out += [avant[:r.start()], ' (', t % 'r', ')']
        else:
            v = _suite(apres)
            if x and v:                                   # « X (2024), jointe au dossier, écrit » : la virgule fermante est déjà là
                v = ''
            out += [avant, m.group(0), ', ', t % 'a', v]
        pos = fin
        deja.add(n)
    return tete + ''.join(out) + corps[pos:]

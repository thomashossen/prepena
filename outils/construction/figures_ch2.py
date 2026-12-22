r"""Étape C, chapitre 2 : tableaux actualisés et figures interactives (22 décembre 2026).

Premier lot : 2.1.3.1, « Prise de vue sur le paysage entrepreneurial français », dont les trois tableaux s'arrêtaient à
2020, 2023 et au premier trimestre 2024 (message de l'auteur de 10 h 25 : « les tableaux mériteraient d'être complétés
avec les chiffres les plus récents pour voir l'évolution »). Appelé par etoffage_56, avant l'application des listes.
La valeur ajoutée par branche vient du fichier DD_CNA_SUT de l'INSEE (comptes nationaux annuels, base 2020).
"""
import re

T_CREATIONS = r"""\begin{table}[h!]
\centering
{\footnotesize\begin{tabular}{lrrrrr}
\hline
&\textbf{Micro-entrepreneurs}&\textbf{Entreprises individuelles classiques}&\textbf{Sociétés}&\textbf{Ensemble}&\textbf{Part des micro-entrepreneurs, \%}\\\hline
2015&276.4&109.1&179.2&564.7&48.9\\
2016&285.3&121.0&197.3&603.5&47.3\\
2017&317.5&133.4&206.8&657.6&48.3\\
2018&399.3&143.9&206.2&749.3&53.3\\
2019&498.7&142.2&223.6&864.6&57.7\\
2020&548.3&127.3&224.6&900.2&60.9\\
2021&638.8&131.9&279.9&1 050.5&60.8\\
2022&647.1&121.7&293.2&1 062.0&60.9\\
2023&667.4&114.1&269.9&1 051.5&63.5\\
2024&716.2&110.5&284.6&1 111.2&64.5\\
2025&758.6&105.9&301.3&1 165.8&65.1\\
\hline
\end{tabular}}
\caption{Créations d'entreprises marchandes non agricoles en France de 2015 à 2025, en milliers, d'après l'\cite{INSEE2026Creations}; la part des micro-entrepreneurs est calculée}
\end{table}"""

T_EMPLOI = r"""\begin{table}[h!]
\centering
{\footnotesize\begin{tabular}{lrrrrrr}
\hline
&\textbf{2000}&\textbf{2010}&\textbf{2020}&\textbf{2025}&\textbf{Part 2025, \%}&\textbf{Dont non-salariés 2025}\\\hline
Agriculture&809&669&678&666&2.2&333\\
Industrie&4 183&3 391&3 292&3 415&11.1&187\\
Construction&1 521&1 792&1 892&1 942&6.3&413\\
Tertiaire marchand&11 224&12 417&14 022&15 365&49.9&2 043\\
Tertiaire non marchand&7 397&8 245&8 978&9 376&30.5&692\\\hline
\textbf{Ensemble}&\textbf{25 133}&\textbf{26 513}&\textbf{28 862}&\textbf{30 764}&\textbf{100.0}&\textbf{3 668}\\
\hline
\end{tabular}}
\caption{Emploi par secteur d'activité en fin d'année, de 2000 à 2025, en milliers de personnes, d'après \cite{Guillas2026Emploi}; France métropolitaine en 2000 et 2010, France hors Mayotte en 2020, France en 2025; chiffres de 2025 provisoires, parts calculées}
\end{table}"""

T_VA = r"""\begin{table}[h!]
\centering
{\footnotesize\begin{tabular}{lrrrrrrrr}
\hline
\textbf{Branche d'activité}&\textbf{2010}&\textbf{2015}&\textbf{2019}&\textbf{2022}&\textbf{2023}&\textbf{2024}&\textbf{2025}&\textbf{Part 2025, \%}\\\hline
Agriculture, sylviculture et pêche&30.0&33.1&34.3&45.7&40.6&37.1&41.3&1.6\\\hline
Industrie&243.5&271.0&288.1&287.6&373.3&366.3&358.5&13.5\\
\quad Énergie, eau, déchets, extraction&38.4&43.8&47.0&40.7&86.2&68.0&59.3&2.2\\
\quad Agroalimentaire et tabac&32.3&38.2&40.4&41.1&48.0&50.6&48.2&1.8\\
\quad Cokéfaction et raffinage&1.7&2.5&1.7&1.9&4.3&2.6&1.7&0.1\\
\quad Équipements électroniques et machines&29.9&30.7&32.2&32.9&36.4&37.5&37.8&1.4\\
\quad Matériels de transport&26.4&30.4&36.0&30.0&38.6&41.3&43.6&1.6\\
\quad Autres produits industriels&114.8&125.5&130.8&140.9&159.8&166.4&168.0&6.3\\\hline
Construction&107.7&108.4&123.1&130.9&142.7&145.7&148.5&5.6\\\hline
Services principalement marchands&1 016.0&1 109.9&1 237.5&1 383.3&1 448.8&1 510.9&1 536.8&57.7\\
\quad Commerce et réparation automobile&188.3&201.9&218.4&232.6&249.8&251.4&250.1&9.4\\
\quad Transports et entreposage&81.2&88.8&95.5&134.8&117.0&123.8&123.5&4.6\\
\quad Hébergement et restauration&38.5&42.3&51.0&55.4&61.4&68.7&71.1&2.7\\
\quad Information et communication&93.6&98.0&117.2&131.7&138.2&144.0&147.1&5.5\\
\quad Finance et assurance&78.8&83.5&78.4&87.9&73.1&81.4&96.3&3.6\\
\quad Activités immobilières&245.9&272.1&300.5&325.4&372.7&380.3&376.7&14.1\\
\quad Services aux entreprises&234.9&264.6&311.4&343.8&359.8&378.9&388.1&14.6\\
\quad Autres services&54.9&58.7&65.1&71.8&76.7&82.4&83.9&3.1\\\hline
Services principalement non marchands&395.5&437.9&467.7&521.1&540.2&565.0&579.8&21.8\\\hline
\textbf{Ensemble}&\textbf{1 792.6}&\textbf{1 960.3}&\textbf{2 150.7}&\textbf{2 368.6}&\textbf{2 545.7}&\textbf{2 624.9}&\textbf{2 664.9}&\textbf{100.0}\\
\hline
\end{tabular}}
\caption{Valeur ajoutée des branches de 2010 à 2025, en milliards d'euros courants, base 2020, d'après l'\cite{INSEE2026VABranche}; 2024 est semi-définitif et 2025 provisoire, parts calculées. Les services aux entreprises réunissent les activités scientifiques et techniques et les services administratifs et de soutien}
\end{table}"""


# ------------------------------------------------------------------ 2.2.1.3.3 : focus demandé le 22 décembre 2026, 10 h 28
FOCUS_OCEAN = r"""\begin{focus}
\textbf{Océan bleu \emph{versus} océan rouge.} L'image oppose deux espaces de marché. L'océan \textbf{rouge} est celui des marchés existants: les frontières du secteur sont connues, les entreprises se disputent une demande donnée, et la lutte pour les parts de marché rogne les marges, d'où la couleur. L'océan \textbf{bleu} est un espace encore à créer, où l'entreprise attire des clients qui n'achetaient pas et n'a pas, pour un temps, de concurrent comparable.

\begin{table}[h!]
\centering
{\footnotesize\begin{tabular}{lll}
\hline
&\textbf{Océan rouge}&\textbf{Océan bleu}\\\hline
Marché&Existant, aux frontières admises&À créer\\
Concurrence&À battre&Rendue secondaire\\
Demande&Existante, à se partager&Nouvelle, venue des non-clients\\
Valeur et coût&Différenciation ou bas coûts&Les deux à la fois\\
Part dans le nombre de lancements&86~\%&14~\%\\
Part dans leur chiffre d'affaires total&62~\%&38~\%\\
Part dans leur profit total&39~\%&61~\%\\
\hline
\end{tabular}}
\caption{Océan rouge et océan bleu: les deux logiques, puis la répartition des lancements d'activités de 108 entreprises, d'après \cite{kim2004}. Lecture: 14~\%{} des lancements visaient un océan bleu; ils ont fourni 38~\%{} du chiffre d'affaires et 61~\%{} du profit de l'ensemble des lancements}
\end{table}

L'hôtellerie économique française des années 1980 est un bon exemple d'océan rouge. \cite{kim1997} rapportent qu'en 1985 les clients choisissaient entre des hôtels sans étoile ou à une étoile, à 60 ou 90~francs la chambre, où l'on dormait mal, et des hôtels à deux étoiles, à 200~francs en moyenne. Accor crée alors Formule~1, en partant de ce que veulent tous ces clients: bien dormir pour peu cher. La chaîne supprime le restaurant et le salon, réduit l'accueil et la taille des chambres, mais élève la propreté, le silence et la qualité du lit au-dessus du niveau des deux étoiles. Le coût de construction d'une chambre est divisé par deux, les frais de personnel tombent à 20 ou 23~\%{} du chiffre d'affaires, contre 25 à 35~\%{} dans le secteur, et la part de marché de Formule~1 finit par dépasser celle de ses cinq suivants réunis. Le Cirque du Soleil, fondé en 1984, suit la même logique: d'après \cite{kim2004}, ses spectacles ont attiré près de 40~millions de spectateurs dans 90 villes, et il a atteint en vingt ans des recettes que Ringling Bros. and Barnum \& Bailey, premier cirque du monde, avait mis plus d'un siècle à réaliser.

Un océan bleu ne le reste pourtant pas. Sur le marché des consoles de salon, Sony et Microsoft se livraient une course à la puissance, avec 87.4~millions de PlayStation~3 et 84~millions de Xbox~360 vendues selon \cite{TomsGuide2021}; la Wii, moins puissante mais jouable en famille, les a dépassées avec 101.63~millions d'unités. Sa remplaçante, la Wii~U, n'a trouvé que 13.56~millions d'acheteurs, d'après \cite{nintendo2025wii}. Un océan bleu ne protège pas non plus des chocs: privé de recettes par la pandémie et endetté d'environ 900~millions de dollars, le Cirque du Soleil a demandé en juin 2020 la protection de la justice contre ses créanciers et supprimé 3~480~emplois, selon \cite{GlobalNews2020}. Les chiffres de Kim et Mauborgne doivent enfin être lus avec prudence, puisqu'ils viennent de leur propre échantillon et que le classement en bleu ou en rouge se fait après coup. Un test statistique indépendant conclut plutôt à la complémentarité des deux logiques: à partir de 41 types de commerces néerlandais suivis de 1982 à 2000, \cite{BurkeVanStelThurik2009} montrent qu'à court terme la concurrence l'emporte et érode les profits, mais qu'à long terme le nombre d'entreprises et le profit moyen progressent ensemble, signe que l'innovation crée de nouveaux espaces de marché. L'entreprise doit donc défendre ses positions dans l'océan rouge pour financer la recherche du prochain océan bleu.
\end{focus}"""


# ------------------------------------------------------------------ lot 2 : figures interactives et tableaux (22 décembre 2026)
T_CATEGORIES = r"""\begin{table}[h!]
\centering
{\footnotesize\begin{tabular}{lrrrrrr}
\hline
&\textbf{Nombre, milliers}&\textbf{Salariés}&\textbf{Ventes}&\textbf{Exportations}&\textbf{Valeur ajoutée}&\textbf{Investissement}\\\hline
Microentreprises&4 995.9&17.1&13.2&2.0&19.1&17.5\\
PME hors microentreprises&174.6&29.2&21.3&10.6&22.8&16.9\\
Entreprises de taille intermédiaire&7.4&25.9&29.3&30.0&25.6&26.6\\
Grandes entreprises&0.3&27.8&36.2&57.4&32.5&39.0\\\hline
\textbf{Ensemble}&\textbf{5 178.3}&\textbf{100.0}&\textbf{100.0}&\textbf{100.0}&\textbf{100.0}&\textbf{100.0}\\
\hline
\end{tabular}}
\caption{Poids des quatre catégories d'entreprises en France en 2023, en \% du total sauf pour le nombre, d'après l'\cite{INSEE2025Panorama}; secteurs marchands non agricoles et non financiers, soit 15.9 millions de salariés en équivalent temps plein et 1 472.7 milliards d'euros de valeur ajoutée}
\end{table}"""

T_SALAIRES = r"""\begin{table}[h!]
\centering
{\footnotesize\begin{tabular}{lrrr}
\hline
&\textbf{Femmes}&\textbf{Hommes}&\textbf{Écart, \%}\\\hline
1\up{er} décile&1 506&1 534&1.8\\
Médiane&2 128&2 328&8.6\\
9\up{e} décile&4 028&4 737&15.0\\
95\up{e} centile&5 099&6 171&17.4\\
99\up{e} centile&8 776&11 743&25.3\\\hline
\textbf{Moyenne}&\textbf{2 578}&\textbf{2 956}&\textbf{12.8}\\
\hline
\end{tabular}}
\caption{Salaires mensuels nets en équivalent temps plein dans le secteur privé en France en 2025, en euros, d'après \cite{DeRosamel2026Salaires}; écarts calculés, en \% du salaire des hommes}
\end{table}"""

T_ATMP = r"""\begin{table}[h!]
\centering
{\footnotesize\begin{tabular}{lrrrrr}
\hline
&\textbf{2019}&\textbf{2022}&\textbf{2023}&\textbf{2024}&\textbf{2025}\\\hline
Accidents du travail&655 715&564 189&555 803&549 614&551 225\\
Accidents de trajet&98 899&89 483&94 023&94 654&96 306\\
Maladies professionnelles&49 505&44 217&47 434&50 598&52 187\\\hline
\textbf{Ensemble}&\textbf{804 119}&\textbf{697 889}&\textbf{697 260}&\textbf{694 866}&\textbf{699 718}\\
Décès&1 262&1 227&1 287&1 297&1 331\\
\hline
\end{tabular}}
\caption{Accidents du travail et maladies professionnelles indemnisés par le régime général de 2019 à 2025, d'après l'\cite{AssuranceMaladie2026ATMP}}
\end{table}"""


def placer_lot2(pages):
    """Placé après ORDRE et FUSIONS (etoffage_56), qui numérotent les blocs de chaque partie : une insertion plus tôt les décalerait."""
    AJOUTS, SUBSTITUER = [], []
    lot2(AJOUTS, SUBSTITUER)
    for pid, ancien, nouveau in SUBSTITUER:
        cibles = [p for p in pages[pid]['parties'] if p[1].count(ancien) == 1]
        if len(cibles) != 1:
            raise ValueError(f'figures_ch2 : fragment trouvé {len(cibles)} fois en {pid} : {ancien[:60]}')
        cibles[0][1] = cibles[0][1].replace(ancien, nouveau)
    for pid, debut, position, texte in AJOUTS:
        cibles = [p for p in pages[pid]['parties'] if p[0].startswith(debut)]
        if len(cibles) != 1:
            raise ValueError(f'figures_ch2 : partie « {debut} » trouvée {len(cibles)} fois en {pid}')
        x = cibles[0]
        if position == 'fin':
            k = x[1].find('\\begin{retenir}')   # « À retenir » reste toujours en dernier
            x[1] = x[1].rstrip() + '\n\n' + texte.strip() + '\n' if k < 0 else x[1][:k].rstrip() + '\n\n' + texte.strip() + '\n\n' + x[1][k:]
        elif x[1].count(position[1]) == 1:
            x[1] = x[1].replace(position[1], texte.strip() + '\n\n' + position[1])
        else:
            raise ValueError(f'figures_ch2 : ancre « {position[1][:70]} » trouvée {x[1].count(position[1])} fois en {pid} « {debut} »')


def lot2(AJOUTS, SUBSTITUER):
    g = lambda c: f'@@GRAPHE-{c}@@'
    AJOUTS += [
        ('2.1.1.1', "La théorie des coûts de transaction", ('avant', "Deux illustrations éclairent la mécanique."), g('faire-faire')),
        ('2.1.1.1', "La théorie de l’agence", ('avant', "Du côté des contrôles et de la gouvernance"), g('incitation')),
        ('2.1.1.2', "Écosystèmes d’affaires", 'fin', g('masse-critique')),
        ('2.1.3.3', "La question de la taille", ('avant', "\\medskip\n\\begin{qrc}\\label{taille-entr-qrc}"), T_CATEGORIES),
        ('2.2.1.1', "Matrices de portefeuille", ('avant', "\\begin{proposition}[Courbe d'expérience]"), g('matrice-bcg')),
        ('2.2.1.1', "Matrices de portefeuille", ('avant', "\\begin{table}[h!]\n\\centering\n{\\footnotesize\\begin{tabular}{|c|m{4.5cm}"), g('courbe-experience')),
        ('2.3.1.2', "Valoriser les stocks", ('avant', "\\begin{focus}\n\\textbf{Le \\og dernier entré"), g('cump-peps')),
        ('2.3.1.3', "Évaluer la demande", ('avant', "Le choix d’une politique dépend enfin"), g('point-de-commande')),
        ('2.3.1.3', "Coûts, arbitrages", ('avant', "Dès qu’entrent en scène"), g('quantite-economique')),
        ('2.3.1.3', "Coordination de chaîne", ('avant', "\\medskip\n\\begin{retenir}"), g('fractile-critique')),
        ('2.3.2.3', "Les ratios financiers", ('avant', "\\noindent On note que le \\textbf{délai de rotation du BFR}"), g('cycle-exploitation')),
        ('2.3.2.3', "Les ratios financiers", ('avant', "\\medskip\n\\begin{qrc}\\label{endet-qrc}"), g('effet-de-levier')),
        ('2.3.2.4', "Seuil de rentabilité", ('avant', "\\begin{table}[h!]\n\\centering\n{\\footnotesize\\begin{tabular}{lcc}\n\\hline\n\\textbf{Prod"), g('seuil-de-rentabilite')),
        ('2.4.1.1', "\\emph{HR scorecard}", ('avant', "\\medskip\n\\begin{retenir}"), g('valeur-selection')),
        ('2.4.2.2', "La politique sociale", ('avant', "\\begin{proposition}[Décomposition d'Oaxaca et Blinder]"), T_SALAIRES),
        ('2.4.3.1', "Prévenir les risques psychosociaux", 'fin', T_ATMP),
    ]
    s = "les grandes entreprises et les ETI générant 58~\\% de la valeur ajoutée."
    SUBSTITUER.append(('2.1.3.3', s, s + r" Comme le montre le tableau suivant, la concentration est plus forte encore à l'exportation: 333~grandes entreprises y réalisent 57~\%{} des ventes, contre 2~\%{} pour cinq millions de microentreprises."))
    s = "et non à des différences de salaire pour un même poste."
    SUBSTITUER.append(('2.4.2.2', s, s + r" Il s'élargit aussi vers le haut de l'échelle, comme le montre le tableau suivant: presque nul pour les salaires les plus bas, que le SMIC rapproche, il atteint un quart du salaire au seuil des 1~\%{} de salariés les mieux payés, ce que résume l'image du \textbf{plafond de verre}."))
    s = "comme le temps passé en réunion ou la fréquence des envois de courriels en dehors des plages de travail."
    SUBSTITUER.append(('2.4.3.1', s, s + r" Ces risques ont un coût mesurable. Le tableau suivant montre que les accidents du travail ont reculé de 16~\%{} depuis 2019, alors que les maladies professionnelles, dont près de neuf sur dix sont des troubles musculosquelettiques, et les décès dépassent leur niveau d'alors. Les affections psychiques reconnues ont plus que doublé depuis 2020, et la branche a versé 11.2~milliards d'euros de prestations en 2025, d'après l'\cite{AssuranceMaladie2026Bilan}."))


def actualiser_2131(partie, debut, nouveau, apres=''):
    """Remplace le tableau de la partie dont le contenu commence par « debut » (repère unique du tableau)."""
    m = [x for x in re.finditer(r'\\begin\{table\}.*?\\end\{table\}', partie[1], re.S) if debut in x.group(0)]
    if len(m) != 1:
        raise ValueError(f'figures_ch2 : tableau « {debut} » trouvé {len(m)} fois')
    partie[1] = partie[1][:m[0].start()] + nouveau + apres + partie[1][m[0].end():]


def tableaux(pages):
    p = pages['2.1.3.1']['parties']
    actualiser_2131(p[0], '2024-T1', T_CREATIONS)
    actualiser_2131(p[1], "\\textbf{Secteur d'activité} & \\textbf{Emploi total}", T_EMPLOI)
    actualiser_2131(p[2], "\\textbf{Branche d'activité} & \\textbf{2019}", T_VA)


def ajouter(AJOUTS, SUBSTITUER):
    P = '2.1.3.1'
    s = "et le commerce, qui en comptait 779~000."
    SUBSTITUER.append((P, s, s + r" Deux ans plus tard, le parc atteint 5.8~millions d'entreprises, soit 2.7~millions de sociétés, 1.9~million de micro-entrepreneurs et 1.2~million d'entreprises individuelles classiques, contre 3.9~millions en tout en 2014, d'après \cite{PomelMorvan2026}."))
    s = "de 3.6~\\%{} seulement après +17.7~\\%{} en 2024, comme le soulignent \\cite{BDF2026Defaillances}."
    SUBSTITUER.append((P, s, s + r" L'élan s'est même accéléré en 2026: l'\cite{INSEE2026CreationsOct} recense 1~101~400~créations de janvier à octobre, soit 12.9~\%{} de plus qu'un an plus tôt, cependant que le cumul des défaillances sur douze mois atteint 71~153 à la fin du mois d'octobre, d'après la \cite{BDF2026DefaillancesOct}."))
    s = "se faisant par une simple déclaration sur le site internet du Guichet unique, portail internet sécurisé géré par l'INPI depuis le 1\\up{er}~janvier~2023."
    SUBSTITUER.append((P, s, s + r" Le succès du régime se lit dans le tableau suivant: les créations d'entreprises ont doublé entre 2015 et 2025, et les micro-entrepreneurs expliquent les quatre cinquièmes de cette hausse."))
    s = "à l'année $N$ lorsque son chiffre d'affaires sur cette même année"
    s0 = "(hors location de meublés de tourisme) ou 77~700~euros pour les activités libérales et les prestations de services relevant de la catégorie des bénéfices industriels et commerciaux (BIC) ou des bénéfices non commerciaux (BNC);"
    SUBSTITUER.append((P, s0, s0 + r" ces plafonds, qui valaient pour les années 2023 à 2025, sont portés à 203~100 et 83~600~euros pour les années 2026 à 2028, comme l'indique la \cite{DGFiP2026Micro};"))
    s = r"L'\cite{INSEE2023b} indique qu'en 2023, le produit intérieur brut (PIB), agrégat qui mesure la richesse créée par tous les agents, privés et publics, sur un territoire national sur un an, et repré" + "\u00ad" + r"sente le résultat final de l’activité de production des unités productrices résidentes, était à 56.3~\%{} généré par les services principalement marchands, à 21.2~\%{} par les services principalement non marchands, c'est-à-dire les administrations publiques, l'enseignement, la santé humaine et l'action sociale, à 14.9~\%{} par l'industrie manufacturière, les industries extractives et apparentées, à 5.6~\%{} par le secteur de la construction et à 1.9~\%{} par l'agriculture, la sylviculture et la pêche. En 2020, le pays comptait 28.5 millions d'emplois selon le Bureau international du travail, avec une majorité écrasante dans le secteur tertiaire (79.6~\%), suivi du secteur secondaire (18.2~\%) et du secteur primaire (2.1~\%), comme l'indique la table ci-dessous:"
    SUBSTITUER.append((P, s, r"Le produit intérieur brut (PIB), qui mesure la richesse créée en un an par tous les agents, privés et publics, sur le territoire national, est pour l'essentiel la somme des valeurs ajoutées de ces activités. D'après l'\cite{INSEE2026VABranche}, les services principalement marchands ont réalisé en 2025 57.7~\%{} de la valeur ajoutée, les services principalement non marchands, c'est-à-dire l'administration publique, l'enseignement, la santé humaine et l'action sociale, 21.8~\%, l'industrie, énergie et extraction comprises, 13.5~\%, la construction 5.6~\%{} et l'agriculture, la sylviculture et la pêche 1.6~\%. En 1950, l'industrie en réalisait 28.1~\%{} et l'agriculture 17.2~\%. L'emploi a suivi le même mouvement: fin 2025, d'après \cite{Guillas2026Emploi}, 30.8~millions de personnes occupent un emploi en France, dont 80.4~\%{} dans le secteur tertiaire, 17.4~\%{} dans le secteur secondaire et 2.2~\%{} dans le secteur primaire, contre 74.1, 22.7 et 3.2~\%{} à la fin de l'année 2000, comme l'indique le tableau suivant:"))
    AJOUTS.append((P, "Les trois grands secteurs", ('avant', "\\medskip\n\\begin{debat}\n\\textbf{La \\og loi des trois secteurs"), "@@GRAPHE-branches@@"))
    s = "telles que la filière bois ou la filière chimique."
    SUBSTITUER.append((P, s, s + r" Le tableau suivant suit la valeur ajoutée des branches depuis 2010: en quinze ans, celle des services aux entreprises a augmenté de 65~\%{} en valeur, celle de l'industrie de 47~\%, et la hausse des prix de l'énergie a plus que doublé celle de l'énergie et de l'extraction entre 2022 et 2023, avant qu'elle ne recule de près d'un tiers en deux ans."))

    # ---------- 2.2.1.3.3 : océan bleu et océan rouge
    AJOUTS.append(('2.2.1.3', "Innovation de valeur", ('avant', "Reste que les {océans bleus sont dynamiques}"), FOCUS_OCEAN))

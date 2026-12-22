# -*- coding: utf-8 -*-
"""Lot du 21 décembre 2026 (après-midi) : pages 5.1.3.1 et 5.1.3.2, à partir des jeux de données de l'INSEE
transmis par l'auteur (TES et TEE, comptes nationaux annuels, base 2020, data.gouv.fr).

- 5.1.3.1.1 étoffée (poids des secteurs, codes du SEC, droits constatés, reclassement de SNCF Réseau, loyers imputés,
  secteur et branche) ;
- 5.1.3.1.2 : tableau économique d'ensemble simplifié de 2025 et paragraphe de lecture ;
- 5.1.3.1.4 étoffée (révisions de mai 2026, croissance irlandaise de 2015) ;
- 5.1.3.2.1 : tableau des entrées intermédiaires et équilibre ressources-emplois de 2024 en cinq branches ;
- 5.1.3.2.2 et 5.1.3.2.3 réunies (multiplicateurs calculés sur le TES de 2024) ;
- 5.1.3.2.4 : exemple de l'iPhone et données TiVA.

Calculs (script /tmp/tes_final.py, non publié) : TES 2024 (compte semi-définitif), prix courants, S1, branches A17
regroupées en cinq ensembles (A ; B_D_E, C10T12, C19, C26T28, C29_30, C_OTH ; F ; G, H, I, J, K, L, M_N, RTU ; OTQ).
Coefficients techniques a_ij = CI_ij / P_j ; part intérieure de chaque produit = 1 - importations / (ressources aux
prix d'acquisition - exportations) ; multiplicateurs = sommes des colonnes de (I - A_d)^-1. TEE 2025 (compte provisoire) ;
le solde B9 des sociétés non financières, absent du fichier, est obtenu par différence (S1 moins les autres secteurs).
"""

FUSION_PARTIES = []   # (page, début du titre de la première partie, début du titre de la seconde, nouveau titre)
ORDRE_PARTIES = []    # (page, [débuts des titres dans le nouvel ordre]) : les parties nommées sont réordonnées entre elles, avant les fusions


def ajouter(AJOUTS, SUBSTITUER, FUSIONS):
    # ------------------------------------------------------------------ 5.1.3.1.1
    SUBSTITUER.append(('5.1.3.1', r"Le \textbf{reste du monde} (S2) retrace les opérations des unités résidentes avec les non-résidents.",
        r"Le \textbf{reste du monde} (S2) retrace les opérations des unités résidentes avec les non-résidents. Le poids des secteurs dans la production est très inégal: en 2025, les sociétés non financières réalisent 1\,543.8~milliards d'euros de valeur ajoutée brute sur 2\,664.9~milliards, soit 57.9~\%, les administrations publiques 496.1~milliards (18.6~\%), les ménages 459.2~milliards (17.2~\%), les sociétés financières 112.6~milliards (4.2~\%) et les institutions sans but lucratif 53.2~milliards (2.0~\%), d'après le tableau économique d'ensemble de l'\cite{INSEE2026TEE}."))
    SUBSTITUER.append(('5.1.3.1', r"ce qui garantit la cohérence d'ensemble des comptes.",
        r"ce qui garantit la cohérence d'ensemble des comptes. Chaque opération reçoit un code formé d'une lettre et d'un numéro: P pour les opérations sur produits, D pour les opérations de répartition, F pour les opérations financières et B pour les soldes, si bien que P3 désigne la dépense de consommation finale, D1 la rémunération des salariés et B9 la capacité ou le besoin de financement. Les opérations sont enregistrées en droits constatés, c'est-à-dire au moment où naît la créance ou l'obligation, et non lors du paiement: un impôt est ainsi rattaché à la période au titre de laquelle il est dû, même s'il est acquitté plus tard."))
    AJOUTS.append(('5.1.3.1', "Les secteurs institutionnels", 'fin', r"""
Le classement des unités, qui paraît technique, emporte des conséquences budgétaires. Une unité contrôlée par l'État n'est rangée parmi les administrations publiques que si ses ventes couvrent moins de la moitié de ses coûts de production. Réseau ferré de France avait été classé hors des administrations dès 1997, parce que ses recettes marchandes, constituées pour l'essentiel des péages, couvraient plus de 50~\%{} de ses coûts; ce ratio étant passé sous ce seuil en 2016, son successeur, SNCF Réseau, a été reclassé parmi les administrations publiques à compter de cette année-là, en accord avec Eurostat, ce qui a majoré le déficit notifié de 3.2~milliards d'euros en 2016 et de 2.2~milliards en 2017, et la dette publique de près de 40~milliards à la fin de 2017, selon l'\cite{INSEE2018SNCFReseau}. Les ménages, de leur côté, ne font pas que consommer: outre les entrepreneurs individuels, ils comprennent les propriétaires qui occupent leur logement, auxquels la comptabilité nationale impute un loyer, comme s'ils se le louaient à eux-mêmes, afin que le PIB ne varie pas avec la proportion de locataires; cette production de services de logement atteint 221.1~milliards d'euros en 2024, d'après le tableau des entrées-sorties de l'\cite{INSEE2026TES}, ce qui explique que les ménages réalisent près d'un sixième de la valeur ajoutée. Il faut enfin distinguer le secteur, qui regroupe des unités institutionnelles dotées d'une autonomie de décision et d'une comptabilité complète, de la \textbf{branche}, qui regroupe des unités de production homogènes, définies par le produit qu'elles fabriquent: une entreprise automobile appartient tout entière au secteur des sociétés non financières, mais son activité se répartit entre plusieurs branches si elle vend aussi des services de financement ou de location. Les comptes de secteurs servent à analyser la formation des revenus, l'épargne et le financement; le tableau des entrées-sorties, présenté à la page suivante, analyse la production par branche.
"""))

    # ------------------------------------------------------------------ 5.1.3.1.2
    AJOUTS.append(('5.1.3.1', "La séquence des comptes", ('avant', "Le compte des ménages de 2025 montre"), r"""
\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{lrrrrrr}
\hline
\multicolumn{1}{c}{}&\multicolumn{1}{c}{\textbf{S11}}&\multicolumn{1}{c}{\textbf{S12}}&\multicolumn{1}{c}{\textbf{S13}}&\multicolumn{1}{c}{\textbf{S14}}&\multicolumn{1}{c}{\textbf{S15}}&\multicolumn{1}{c}{\textbf{S1}}\\\hline
\textbf{Production (P1)}&3877.2&338.9&659.6&535.2&77.7&5488.5\\
\textbf{Consommations intermédiaires (P2)}&2333.4&226.3&163.5&76.0&24.4&2823.6\\
\textbf{Valeur ajoutée brute (B1g)}&1543.8&112.6&496.1&459.2&53.2&2664.9\\
\textbf{Rémunérations des salariés versées (D1)}&1012.4&75.7&370.0&32.0&46.0&1536.2\\
\textbf{Excédent brut d'exploitation et revenu mixte (B2g, B3g)}&497.5&26.9&113.0&402.7&5.9&1046.1\\
\textbf{Solde des revenus primaires (B5g)}&412.9&20.9&484.0&2116.1&8.4&3042.4\\
\textbf{Revenu disponible brut (B6g)}&309.2&11.7&721.0&1876.9&72.7&2991.4\\
\textbf{Dépense de consommation finale (P3)}&--&--&719.6&1545.9&69.5&2335.0\\
\textbf{Épargne brute (B8g)}&309.2&5.4&1.3&337.2&3.2&656.4\\
\textbf{Formation brute de capital fixe (P51g)}&348.2&26.8&132.2&149.7&6.6&663.6\\
\textbf{Capacité ou besoin de financement (B9)}&–3.9&–21.9&–152.5&170.2&0.1&–8.0\\
\hline
\end{tabular}}
\caption{Tableau économique d'ensemble simplifié de la France en 2025 (compte provisoire, en milliards d'euros courants, base 2020): sociétés non financières (S11), sociétés financières (S12), administrations publiques (S13), ménages (S14), institutions sans but lucratif au service des ménages (S15) et ensemble de l'économie (S1). Les impôts nets des subventions sur les produits, 326.2~milliards, portent la valeur ajoutée au PIB de 2\,991.1~milliards; la colonne S1 donne le revenu national brut (B5g) et le revenu national disponible brut (B6g); le solde des sociétés non financières est obtenu par différence. Données de l'\cite{INSEE2026TEE}}\label{TEE2025}
\end{table}

Le tableau économique d'ensemble de 2025 montre comment la répartition déplace le revenu d'un secteur à l'autre. Les ménages ne réalisent que 459.2~milliards d'euros de valeur ajoutée, mais ils reçoivent 1\,573.1~milliards de rémunérations, si bien que leur solde des revenus primaires atteint 2\,116.1~milliards; la distribution secondaire leur retire 587.0~milliards de cotisations sociales et 291.9~milliards d'impôts courants sur le revenu et le patrimoine, leur verse 647.0~milliards de prestations sociales en espèces et, compte tenu des autres transferts courants, les laisse avec un revenu disponible brut de 1\,876.9~milliards, d'après les données de l'\cite{INSEE2026TEE}. Les administrations publiques suivent le chemin inverse: leur valeur ajoutée est absorbée pour l'essentiel par les rémunérations de leurs agents, 370.0~milliards, et leur solde des revenus primaires, 484.0~milliards, provient surtout des impôts sur la production et les importations qu'elles perçoivent; la distribution secondaire, où elles reçoivent 389.9~milliards d'impôts courants et 498.7~milliards de cotisations et versent 580.9~milliards de prestations, le porte à 721.0~milliards. Leur dépense de consommation finale, 719.6~milliards, absorbe la quasi-totalité de ce revenu, ce qui ne leur laisse que 1.3~milliard d'euros d'épargne brute pour financer 132.2~milliards d'investissement: d'où un besoin de financement de 152.5~milliards. Les sociétés non financières, qui ne consomment pas, épargnent tout leur revenu disponible, 309.2~milliards, ce qui couvre 88.8~\%{} de leur formation brute de capital fixe. La dernière colonne relie enfin les secteurs aux agrégats: la somme des soldes des revenus primaires forme le revenu national brut, 3\,042.4~milliards, celle des revenus disponibles le revenu national disponible brut, 2\,991.4~milliards, et la somme des capacités et besoins de financement, $-8.0$~milliards, est l'opposé de la capacité de financement du reste du monde vis-à-vis de la France, comme l'établit la proposition de la partie suivante.
"""))

    # ------------------------------------------------------------------ 5.1.3.1.4
    AJOUTS.append(('5.1.3.1', "Le calendrier des comptes", ('avant', r"\begin{retenir}"), r"""
Les révisions ne s'arrêtent pas au compte semi-définitif. Lors de la campagne de mai 2026, le compte définitif a encore relevé la croissance de 2023 de 0.2~point, après le relèvement de 0.5~point opéré par le compte semi-définitif, et le compte semi-définitif a relevé celle de 2024 de 0.3~point, sous l'effet d'une contribution des stocks revue en hausse de 0.4~point et d'exportations et d'importations relevées chacune de 0.6~point au vu des dernières données de la balance des paiements, explique la note de l'\cite{INSEE2026NoteRevisions}; le pouvoir d'achat des ménages de 2025 y est révisé de $-0.9$~point par rapport aux comptes trimestriels, sous l'effet de la révision du revenu disponible. Les révisions portent ainsi souvent davantage sur la composition de la croissance que sur son rythme, ce qui invite à la prudence lorsqu'on attribue un ralentissement à la consommation ou à l'investissement sur la foi d'une première estimation. Le cas irlandais montre jusqu'où peut aller l'écart lorsque la mondialisation brouille la mesure: le 12~juillet 2016, l'office statistique irlandais a porté la croissance du PIB de 2015 de 7.8~\%{} à 26.3~\%{} en volume, soit 32.4~\%{} en valeur, à la suite de la relocalisation en Irlande d'actifs de grandes entreprises multinationales, alors que le produit national brut ne progressait que de 18.7~\%, selon le \cite{CSO2016NIE2015}. Une telle croissance, qui reflète des écritures de multinationales plus que l'activité et le revenu des résidents, rappelle que le PIB mesure une production localisée sur un territoire, et non le revenu de ceux qui y vivent.
"""))

    # ------------------------------------------------------------------ 5.1.3.2.1
    AJOUTS.append(('5.1.3.2', "Le tableau des entrées-sorties", ('avant', "L'idée de représenter l'économie comme un circuit"), r"""
\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{lrrrrrr}
\hline
\multicolumn{1}{c}{}&\multicolumn{1}{c}{\textbf{Agric.}}&\multicolumn{1}{c}{\textbf{Ind.}}&\multicolumn{1}{c}{\textbf{Constr.}}&\multicolumn{1}{c}{\textbf{SM}}&\multicolumn{1}{c}{\textbf{SNM}}&\multicolumn{1}{c}{\textbf{Total}}\\\hline
\textbf{Produits agricoles}&21.6&55.5&0.2&3.7&0.2&81.2\\
\textbf{Produits industriels}&36.9&612.0&116.2&294.9&91.2&1151.3\\
\textbf{Construction}&0.7&4.9&80.2&25.9&10.2&121.9\\
\textbf{Services marchands}&6.0&161.5&61.3&1040.1&97.0&1365.9\\
\textbf{Serv. non marchands}&0.1&4.3&1.0&15.1&20.3&40.8\\\hline
\textbf{CI de la branche}&65.4&838.4&258.9&1379.7&218.8&2761.1\\
\textbf{Valeur ajoutée brute}&37.1&366.3&145.7&1510.9&565.0&2624.9\\
\textbf{Production de la branche}&102.4&1204.6&404.5&2890.6&783.8&5386.0\\
\hline
\end{tabular}}
\caption{Tableau des entrées intermédiaires de la France en 2024 (compte semi-définitif, en milliards d'euros courants, base 2020): consommations intermédiaires de chaque produit, en ligne, par chaque branche, en colonne, aux prix d'acquisition; les 17 branches de la nomenclature agrégée sont regroupées en cinq: agriculture (Agric.), industrie (Ind.), construction (Constr.), services marchands (SM) et services non marchands (SNM). Les totaux peuvent différer de la somme des valeurs arrondies. Calculs d'après l'\cite{INSEE2026TES}}\label{TES2024}
\end{table}

\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{lrrrrrrrr}
\hline
\multicolumn{1}{c}{}&\multicolumn{1}{c}{\textbf{P}}&\multicolumn{1}{c}{\textbf{M}}&\multicolumn{1}{c}{\textbf{MI}}&\multicolumn{1}{c}{\textbf{CI}}&\multicolumn{1}{c}{\textbf{CF}}&\multicolumn{1}{c}{\textbf{FBCF}}&\multicolumn{1}{c}{\textbf{S}}&\multicolumn{1}{c}{\textbf{X}}\\\hline
\textbf{Produits agricoles}&92.5&19.0&27.7&81.2&35.5&1.3&1.3&19.9\\
\textbf{Produits industriels}&1232.3&708.8&650.4&1151.3&667.0&148.5&–8.3&633.1\\
\textbf{Construction}&405.3&2.5&35.4&121.9&29.7&291.6&–0.8&0.9\\
\textbf{Services marchands}&2913.7&240.8&–424.3&1365.9&883.1&211.4&0.0&269.8\\
\textbf{Serv. non marchands}&742.1&1.0&1.7&40.8&702.2&0.0&0.0&1.8\\\hline
\textbf{Total}&5386.0&972.0&290.8&2761.1&2317.5&652.7&–7.9&925.4\\
\hline
\end{tabular}}
\caption{Équilibre ressources-emplois des produits en France en 2024 (en milliards d'euros courants, base 2020): pour chaque produit, la production, les importations et les marges commerciales et de transport augmentées des impôts nets des subventions sur les produits égalent les consommations intermédiaires et les emplois finals: P + M + MI = CI + CF + FBCF + S + X, où P désigne la production, M les importations, MI les marges et impôts nets, CI les consommations intermédiaires, CF la consommation finale, FBCF la formation brute de capital fixe, S les variations de stocks et X les exportations. La consommation finale est celle qui est réalisée sur le territoire; exportations et importations sont hors corrections territoriale et CAF-FAB. Calculs d'après l'\cite{INSEE2026TES}}\label{ERE2024}
\end{table}

Le tableau de l'économie française de 2024, agrégé en cinq branches, donne l'ordre de grandeur de ces flux. Les branches résidentes ont produit 5\,386.0~milliards d'euros de biens et services, dont 2\,761.1~milliards ont été consommés par les branches elles-mêmes comme consommations intermédiaires, si bien que la valeur ajoutée brute s'élève à 2\,624.9~milliards; augmentée des impôts nets des subventions sur les produits, 310.3~milliards, elle redonne le PIB de 2\,935.2~milliards, d'après nos calculs sur les données de l'\cite{INSEE2026TES}. La diagonale du tableau domine: les services marchands achètent 1\,040.1~milliards de services marchands et l'industrie 612.0~milliards de produits industriels, car les échanges internes à une branche agrégée, sous-traitance, transport, conseil ou commerce de gros, sont massifs. Le poids des consommations intermédiaires dans la production varie fortement d'une branche à l'autre: 69.6~\%{} dans l'industrie, 64.0~\%{} dans la construction, 47.7~\%{} dans les services marchands et 27.9~\%{} seulement dans les services non marchands, dont la production, évaluée à ses coûts, se compose surtout de rémunérations. Du côté des ressources, les importations de produits industriels, 708.8~milliards, représentent plus de la moitié de leur production, contre 240.8~milliards pour les services marchands, et la colonne des marges et impôts est négative pour les services marchands, $-424.3$~milliards, parce que les marges commerciales et de transport, produites par les branches de services, sont réaffectées aux produits sur lesquels elles portent: c'est le passage des prix de base aux prix d'acquisition.
"""))

    # ------------------------------------------------------------------ 5.1.3.2.2 et 5.1.3.2.3 réunies
    SUBSTITUER.append(('5.1.3.2', r"il convient donc aux analyses de court terme et aux chocs de faible ampleur.",
        r"il convient donc aux analyses de court terme et aux chocs de faible ampleur. Appliqué au tableau de 2024 présenté plus haut, le modèle donne des ordres de grandeur réels. L'industrie consomme 0.51~euro de produits industriels par euro produit, la construction 0.29~euro de produits industriels et 0.15~euro de services marchands. Pour s'en tenir aux effets d'entraînement sur la production nationale, il faut retirer la part importée des consommations intermédiaires: en supposant que chaque branche importe chaque produit dans la même proportion que l'ensemble des emplois intérieurs, soit 36~\%{} pour les produits industriels et 10~\%{} pour les services marchands, les multiplicateurs de production valent environ 1.98 pour la construction, 1.91 pour l'industrie, 1.88 pour l'agriculture, 1.70 pour les services marchands et 1.39 pour les services non marchands, d'après nos calculs sur les données de l'\cite{INSEE2026TES}. Un euro de demande finale adressé à la construction suscite ainsi près d'un euro de production supplémentaire dans l'ensemble des branches, dont 0.38~euro dans l'industrie et 0.32~euro dans les services marchands, et 0.75~euro de valeur ajoutée nationale, le reste s'échappant en importations et en marges et impôts incorporés aux consommations intermédiaires. Sans ce retrait, le multiplicateur de l'industrie atteindrait 2.89: le contenu en importations d'une dépense réduit son effet d'entraînement national, comme les fuites par les importations réduisent le multiplicateur keynésien en économie ouverte."))
    SUBSTITUER.append(('5.1.3.2', r"(2.44 pour les services dans l'exemple à deux branches de la page)",
        r"(2.44 pour les services dans l'exemple à deux branches de la page; sur le tableau français de 2024, les multiplicateurs de production intérieure vont de 1.39 pour les services non marchands à 1.98 pour la construction, d'après les données de l'\cite{INSEE2026TES})"))
    FUSION_PARTIES.append(('5.1.3.2', "Le modèle de Leontief", "Applications", "Le modèle de Leontief, les multiplicateurs et leurs applications"))
    # paragraphes de texte de la partie réunie : 0 « Notons », 1 exemple, 2 réseaux, 3 applications, 4 empreinte, 5 Jeux
    FUSIONS.append(('5.1.3.2', "Le modèle de Leontief", [[2, 3], [4, 5]]))

    # ------------------------------------------------------------------ 5.1.3.2.4
    AJOUTS.append(('5.1.3.2', "Les tableaux entrées-sorties internationaux", ('avant', "Ces tableaux ont aussi leurs limites."), r"""
L'exemple de l'iPhone, devenu canonique, montre ce que change la mesure en valeur ajoutée. \cite{XingDetert2010} ont reconstitué la chaîne de production de l'iPhone 3G, assemblé en Chine à partir de composants fournis par des entreprises japonaises, allemandes, sud-coréennes et américaines: sur un coût de fabrication de 178.96~dollars, l'assemblage chinois n'en rémunérait que 6.50, soit 3.6~\%; les iPhone importés de Chine ont pourtant ajouté 1.9~milliard de dollars au déficit commercial bilatéral des États-Unis en 2009, alors qu'en valeur ajoutée ce commerce dégageait un léger excédent américain. Dix ans plus tard, \cite{Xing2019Vox} évalue à 409.25~dollars le coût des composants de l'iPhone X, dont 104~dollars, soit 25.4~\%, reviennent à des entreprises chinoises: chaque iPhone X importé creuse le déficit bilatéral américain de 332.75~dollars en valeur brute, mais de 104~dollars seulement en valeur ajoutée, si bien que le commerce de ce seul produit aurait gonflé de 9.65~milliards de dollars, environ 2.3~\%, le déficit américain avec la Chine en 2018. La hausse de la part chinoise traduit la montée en gamme de la Chine, de l'assemblage vers la fabrication de composants. À l'échelle des économies de l'OCDE, la part de la valeur ajoutée étrangère dans les exportations a atteint en 2022 environ 30.4~\%, son plus haut niveau depuis 1995, et la France figure, avec la Grèce et la Belgique, parmi les pays où la part de valeur ajoutée européenne incorporée dans les exportations a progressé d'environ 3~points, selon \cite{KeebleKohliWebb2026}, ce qui suggère une recomposition régionale des chaînes de valeur plutôt qu'un recul de la mondialisation.
"""))


def fusionner_parties(pages):
    for pid, debuts in ORDRE_PARTIES:
        parties = pages[pid]['parties']
        idx = []
        for d in debuts:
            k = [i for i, p in enumerate(parties) if p[0].startswith(d)]
            if len(k) != 1:
                raise ValueError(f"étoffage : partie « {d} » introuvable ou en double en {pid}")
            idx.append(k[0])
        places = sorted(idx)
        choisies = [parties[i] for i in idx]
        for pos, part in zip(places, choisies):
            parties[pos] = part
    for pid, debut1, debut2, titre in FUSION_PARTIES:
        parties = pages[pid]['parties']
        i1 = [k for k, p in enumerate(parties) if p[0].startswith(debut1)]
        i2 = [k for k, p in enumerate(parties) if p[0].startswith(debut2)]
        if len(i1) != 1 or len(i2) != 1 or i2[0] != i1[0] + 1:
            raise ValueError(f"étoffage : fusion des parties « {debut1} » et « {debut2} » impossible en {pid}")
        a, b = parties[i1[0]], parties[i2[0]]
        a[0] = titre
        a[1] = a[1].rstrip() + '\n\n' + b[1].strip() + '\n'
        del parties[i2[0]]

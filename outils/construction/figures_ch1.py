r"""Étape C, chapitre 1 : figures interactives et tableaux sourcés (22 décembre 2026, 9 h 31).

Même principe que figures_ch5.py : les figures sont déclarées dans graphes_marques.py, dessinées par
assets/js/graphes-cours.js et placées par un marqueur ; les phrases qui introduisent un tableau s'ajoutent à un
paragraphe existant. Appelé par etoffage_56, avant l'application des listes.
"""

T_DEPRESSION = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrrr}
\hline
&\textbf{PIB}&\textbf{Investissement}&\textbf{Prix}&\textbf{Chômage, Lebergott}&\textbf{Chômage, Darby}\\\hline
1929&--&--&--&3.2&3.2\\
1930&$-8.5$&$-5.2$&$-3.7$&8.7&8.7\\
1931&$-6.4$&$-4.3$&$-10.3$&15.9&15.3\\
1932&$-12.9$&$-5.3$&$-11.7$&23.6&22.9\\
1933&$-1.2$&1.2&$-2.8$&24.9&20.6\\
1934&10.8&2.8&5.5&21.7&16.0\\
1935&8.9&4.5&2.1&20.1&14.2\\
1936&12.9&2.6&1.2&16.9&9.9\\
1937&5.1&2.6&4.3&14.3&9.1\\
1938&$-3.3$&$-4.1$&$-2.9$&19.0&12.5\\
1939&8.0&2.4&$-1.0$&17.2&11.3\\
\hline
\end{tabular}}
\caption{La grande dépression aux États-Unis: croissance du PIB en volume et variation du déflateur du PIB, en \%, contribution de l'investissement privé à la croissance, en points, d'après le \cite{BEA2026PIB}; taux de chômage, en \% de la population active, d'après \cite{Margo1998}}
\end{table}"""

T_USA = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrrr}
\hline
&\textbf{Inflation}&\textbf{Chômage}&\textbf{Corrélation}&\textbf{Taux directeur}&\textbf{Taux réel}\\\hline
1960-1969&2.4&4.8&$-0.84$&4.2&1.8\\
1970-1979&7.1&6.2&0.15&7.1&0.0\\
1980-1986&6.1&8.0&$-0.19$&10.9&4.7\\
1987-2007&3.1&5.5&0.18&4.9&1.8\\
2008-2019&1.8&6.5&$-0.14$&0.7&$-1.1$\\
2020-2025&3.9&4.8&$-0.60$&2.8&$-1.2$\\
\hline
\end{tabular}}
\caption{Inflation, chômage et taux des fonds fédéraux aux États-Unis, moyennes annuelles par période, en \%; la corrélation est celle de l'inflation et du chômage au cours de la période, et le taux réel, l'écart entre le taux directeur et l'inflation; calculs à partir des séries du \cite{BLS2026IPC}, du \cite{BLS2026Chomage} et de la \cite{FED2026Fonds}}
\end{table}"""

T_PCS = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrrrr}
\hline
&\textbf{1982}&\textbf{1990}&\textbf{2000}&\textbf{2010}&\textbf{2020}&\textbf{2025}\\\hline
Agriculteurs&7.5&5.6&3.0&2.4&1.7&1.3\\
Artisans, commerçants, chefs d'entreprise&7.7&7.7&6.0&6.1&6.1&6.8\\
Cadres&8.0&10.8&13.7&17.1&21.1&23.8\\
Professions intermédiaires&18.8&19.9&21.5&23.3&25.1&25.4\\
Employés&26.4&27.9&29.7&29.7&26.5&24.3\\
Ouvriers&29.9&26.6&25.3&21.0&19.1&17.5\\
\hline
\end{tabular}}
\caption{Répartition des personnes en emploi par catégorie socioprofessionnelle en France, de 1982 à 2025, en \%, d'après l'\cite{INSEE2026PCS}; le total est légèrement inférieur à 100 dans la source}
\end{table}"""

T_AGES = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrr}
\hline
&\textbf{Pauvreté 2020}&\textbf{Pauvreté 2024}&\textbf{Niveau de vie 2024}\\\hline
Moins de 18 ans&19.3&22.4&23~820\\
18 à 29 ans&15.7&18.6&25~860\\
30 à 39 ans&12.1&14.0&27~610\\
40 à 49 ans&11.6&14.6&27~280\\
50 à 64 ans&12.3&13.1&29~590\\
65 à 74 ans&8.7&10.6&27~340\\
75 ans et plus&11.5&9.9&26~480\\
Ensemble&13.6&15.4&26~740\\
\hline
\end{tabular}}
\caption{Taux de pauvreté au seuil de 60~\% du niveau de vie médian, en \%, d'après l'\cite{INSEE2026PauvreteAge}, et niveau de vie médian, en euros par an, d'après l'\cite{INSEE2026NiveauAge}; France métropolitaine; l'INSEE signale la fragilité des données de 2020}
\end{table}"""

T_FAMILLE = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrrr}
\hline
&\textbf{Naissances}&\textbf{Hors mariage}&\textbf{Fécondité}&\textbf{Mariages}&\textbf{Pacs}\\\hline
1970&850&6.8&2.48&394&--\\
1980&800&11.4&1.95&334&--\\
1990&762&30.1&1.78&287&--\\
2000&775&42.6&1.87&298&22\\
2010&802&54.1&2.02&252&206\\
2024&661&59.7&1.58&248&197\\
\hline
\end{tabular}}
\caption{Naissances, mariages et Pacs, en milliers, part des naissances hors mariage, en \%, et nombre d'enfants par femme, d'après l'\cite{INSEE2021NaissancesLongues}, l'\cite{INSEE2020Mariages}, l'\cite{INSEE2026Fecondite} et l'\cite{INSEE2026Bilan}; France métropolitaine, sauf pour les naissances de 2024, les Pacs et les mariages de 2010 et de 2024, qui portent sur la France}
\end{table}"""


def ajouter(AJOUTS, SUBSTITUER):
    # ---------- 1.1 : Ricardo, Schumpeter, Keynes
    AJOUTS.append(('1.1.1.2', "Ricardo et Marx", ('avant', "\\noindent Avec $f(N)=100\\sqrt{N}$"), "@@GRAPHE-rente-ricardo@@"))
    AJOUTS.append(('1.1.2.1', "L’entrepreneur innovateur et les cycles", 'fin', "@@GRAPHE-cycles-schumpeter@@"))
    s = "situent le chômage national autour d’un quart de la population active selon \\cite{StatistaUnemp}."
    SUBSTITUER.append(('1.1.2.3', s, s + r" Le tableau suivant, établi à partir des comptes du \cite{BEA2026PIB} et des séries de chômage que compare \cite{Margo1998}, montre le rôle de l'investissement, dont l'effondrement explique 5.2 des 8.5~points de recul du PIB en 1930. Il rappelle aussi que la mesure dépend d'une convention: les salariés des programmes publics d'emploi sont comptés comme chômeurs par Stanley Lebergott et comme actifs occupés par Michael Darby, ce qui donne, pour 1936, un taux de 16.9 ou de 9.9~\%."))
    AJOUTS.append(('1.1.2.3', "Le principe de la demande effective", ('avant', "\\medskip\n\\begin{qrc}\\label{loi-say-qrc}"), T_DEPRESSION))
    AJOUTS.append(('1.1.2.3', "L’équilibre de sous-emploi", ('avant', "\\noindent Avec $c=0.8$, le multiplicateur des dépenses vaut 5"), "@@GRAPHE-paradoxe-epargne@@"))
    AJOUTS.append(('1.1.2.3', "L’équilibre de sous-emploi", ('avant', "\\medskip\n\\medskip\n\\begin{focus}\n\\textbf{Le plan France Relance"), "@@GRAPHE-multiplicateur@@"))

    # ---------- 1.2.1 : monétarisme, coûts de menu, règle de Taylor, Becker
    AJOUTS.append(('1.2.1.1', "Monétarisme et critique", ('avant', "La critique monétariste de la synthèse keynésienne débouche"), "@@GRAPHE-phillips-us@@"))
    s = "a nourri une spirale inflationniste que les instruments keynésiens traditionnels ont peiné à maîtriser."
    SUBSTITUER.append(('1.2.1.1', s, s + r" Les données américaines du \cite{BLS2026Chomage} en donnent la mesure, comme le montre le tableau suivant: entre les années 1960 et les années 1970, l'inflation moyenne passe de 2.4 à 7.1~\%{} et le chômage moyen de 4.8 à 6.2~\%, tandis que la corrélation entre les deux grandeurs, de $-0.84$ entre 1960 et 1969, disparaît."))
    AJOUTS.append(('1.2.1.1', "Monétarisme et critique", 'fin', T_USA))
    AJOUTS.append(('1.2.1.2', "La nouvelle économie keynésienne", ('avant', "\\noindent Avec une demande $q=A-p$, un coût marginal de 10"), "@@GRAPHE-couts-de-menu@@"))
    s = "où la réaction à l’inflation est nettement plus forte que dans les années 1960--1970."
    SUBSTITUER.append(('1.2.1.2', s, s + r" Une comparaison sommaire, qui néglige l'influence de l'activité, va dans le même sens: d'après les taux annuels de la \cite{FED2026Fonds}, un point d'inflation supplémentaire allait de pair avec 0.7~point de taux directeur entre 1960 et 1979 et avec 1.6~point entre 1983 et 2007."))
    AJOUTS.append(('1.2.1.2', "La nouvelle synthèse néoclassique", ('avant', "La crise financière mondiale de 2007--2008"), "@@GRAPHE-taylor@@"))
    AJOUTS.append(('1.2.1.3', "L’héritage de l’impérialisme", ('avant', "\\noindent Une amende de 1~350~euros"), "@@GRAPHE-sanction-becker@@"))

    # ---------- 1.2.2 : économétrie
    AJOUTS.append(('1.2.2.1', "L’économétrie", ('avant', "Avec l'économétrie, il s'agit donc de faire parler les données"), "@@GRAPHE-moindres-carres@@"))

    # ---------- 1.2.3 : sociologie
    AJOUTS.append(('1.2.3.1', "La place de l’action", ('avant', "\\noindent Avec $p_h=0.9$ et $p_\\ell=0.7$"), "@@GRAPHE-bifurcations@@"))
    s = "en changer suppose de reprendre l’ensemble de l’appareil statistique national."
    SUBSTITUER.append(('1.2.3.2', s, s + r" Elle permet de suivre la transformation de la structure sociale sur plus de quarante ans: d'après l'\cite{INSEE2026PCS}, la part des cadres parmi les personnes en emploi a triplé entre 1982 et 2025, de 8.0 à 23.8~\%, pendant que celle des ouvriers reculait de 29.9 à 17.5~\%{} et celle des agriculteurs de 7.5 à 1.3~\%, comme l'indique le tableau suivant."))
    AJOUTS.append(('1.2.3.2', "La classification en catégories socioprofessionnelles", ('avant', "Cette nomenclature a produit une vision de la société"), T_PCS))
    AJOUTS.append(('1.2.3.3', "L’école et les déterminismes sociaux", ('avant', "\\medskip\n\\begin{qrc}\\label{socio-ascenseur-qrc}"), "@@GRAPHE-mobilite@@"))
    s = "dissimule des inégalités internes aussi fortes que celles qui traversent la population active."
    SUBSTITUER.append(('1.2.3.3', s, s + r" Les données de 2024, réunies dans le tableau suivant, confirment néanmoins l'avantage relatif des âges élevés: selon l'\cite{INSEE2026PauvreteAge}, le taux de pauvreté atteint 22.4~\%{} avant dix-huit ans et 18.6~\%{} de dix-huit à vingt-neuf ans, contre 9.9~\%{} à partir de soixante-quinze ans, et l'écart s'est creusé depuis 2020."))
    AJOUTS.append(('1.2.3.3', "La fracture générationnelle", ('avant', "Cette difficulté renvoie à une question plus générale"), T_AGES))
    s = "la banalisation de la séparation et la progression des familles monoparentales et recomposées."
    SUBSTITUER.append(('1.2.3.3', s, s + r" Le tableau suivant en retrace les étapes: d'après l'\cite{INSEE2026Bilan}, on enregistrait en 2024 197~000~Pacs pour 248~000~mariages, alors que près de 394~000~couples se mariaient en 1970."))
    AJOUTS.append(('1.2.3.3', "Culture, genre et famille", ('avant', "\\medskip\n\\begin{focus}\n\\textbf{La production domestique"), T_FAMILLE))

    # ---------- 1.3.2.6 : outils quantitatifs
    AJOUTS.append(('1.3.2.6', "Taux de variation", ('avant', "\\noindent Après une hausse de 10~\\%{} et une baisse de 10~\\%"), "@@GRAPHE-taux@@"))
    AJOUTS.append(('1.3.2.6', "Valeur, volume et prix", ('avant', "\\noindent Soit deux biens, aux prix 10 et 20"), "@@GRAPHE-indices@@"))
    s = "le calcul fondé sur le poids en valeur de l'année précédente en fournit une approximation précise."
    SUBSTITUER.append(('1.3.2.6', s, s + r" Les comptes que présentent \cite{INSEE2026ComptesNation} montrent l'intérêt de la méthode: en 2024, le commerce extérieur apporte 1.3~point à une croissance du PIB français de 1.5~\%, alors qu'en 2025, année où le PIB ne croît que de 0.8~\%, le commerce extérieur retranche 0.2~point et les variations de stocks en ajoutent 0.5."))
    AJOUTS.append(('1.3.2.6', "Contributions à la croissance", ('avant', "Les distributions appellent d'autres outils."), "@@GRAPHE-contributions@@"))

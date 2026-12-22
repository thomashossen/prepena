r"""Étape C, premier lot : figures interactives et tableaux sourcés du chapitre 5 (22 décembre 2026, 8 h 11).

Les figures sont déclarées dans graphes_marques.py et dessinées par assets/js/graphes-cours.js ; elles sont placées ici par
un marqueur, après la partie du modèle qu'elles illustrent. Les phrases qui introduisent un tableau ou une figure de données
s'ajoutent à un paragraphe existant, pour respecter la règle des trois à quatre paragraphes par titre.
Appelé par etoffage_56, avant l'application des listes.
"""

T_CHOMAGE = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrr}
\hline
&\textbf{Total, oct. 2025}&\textbf{Total, oct. 2026}&\textbf{Moins de 25 ans}&\textbf{Rapport}\\\hline
Pays-Bas&4.0&4.0&9.2&2.3\\
Allemagne&3.8&4.1&7.6&1.9\\
Italie&5.7&6.5&21.8&3.4\\
Zone euro&6.3&6.6&15.7&2.4\\
Grèce&8.9&7.7&14.7&1.9\\
France&8.0&8.3&21.5&2.6\\
Suède&8.8&8.6&23.2&2.7\\
Espagne&10.2&10.3&23.3&2.3\\
Finlande&10.1&10.5&24.4&2.3\\
\hline
\end{tabular}}
\caption{Taux de chômage au sens du BIT, en \% de la population active, données corrigées des variations saisonnières, d'après \cite{Eurostat2026ChomageOct}; la troisième colonne porte sur octobre 2026 et la dernière rapporte le taux des moins de 25 ans au taux total}
\end{table}"""

T_RECETTES = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrrrr}
\hline
&\textbf{2000}&\textbf{2025}&\textbf{Revenu}&\textbf{Sociétés}&\textbf{Cotisations}&\textbf{TVA}\\\hline
France&43.7&44.2&21.3&5.2&33.8&16.3\\
Danemark&46.8&43.7&56.3&8.6&0.2&20.3\\
Autriche&42.5&43.7&22.0&6.9&36.0&18.3\\
Italie&40.1&43.1&27.6&6.3&29.1&15.5\\
Suède&50.0&40.6&27.3&8.9&21.7&21.1\\
Allemagne&36.0&38.9&26.3&5.9&39.1&18.2\\
Espagne&33.1&37.6&24.7&8.1&34.6&17.5\\
Royaume-Uni&32.5&34.6&31.6&9.7&17.7&20.4\\
Moyenne de l'OCDE&32.9&34.2&24.0&11.4&25.7&20.4\\
États-Unis&28.3&26.2&39.9&8.9&23.7&0.0\\
\hline
\end{tabular}}
\caption{Recettes fiscales et cotisations sociales en \% du PIB en 2000 et en 2025, et part de quatre prélèvements dans le total des recettes en 2024, en \%: impôt sur le revenu des personnes, impôt sur les sociétés, cotisations sociales et taxe sur la valeur ajoutée, d'après l'\cite{OCDE2026Recettes}; les données de 2025 sont provisoires}
\end{table}"""

T_RETRAITES = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrr}
\hline
&\textbf{2025}&\textbf{2070}\\\hline
Cotisants (millions)&30.6&28.9\\
Retraités de droit direct (millions)&17.4&22.1\\
Cotisants par retraité&1.8&1.3\\
Pension moyenne (\% du revenu d'activité moyen)&54.6&45.3\\
Dépenses (\% du PIB)&14.1&15.3\\
Ressources (\% du PIB)&13.9&12.9\\
Solde (\% du PIB)&$-0.2$&$-2.4$\\
Âge moyen de départ (années)&63.1&64.6\\
\hline
\end{tabular}}
\caption{Le système de retraite français en 2025 et en 2070 dans le scénario de référence, d'après le \cite{COR2026}}
\end{table}"""


# ---------- lot 2 (22 décembre 2026, 8 h 48) ----------
T_MADDISON = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrrrrr}
\hline
&\textbf{1820}&\textbf{2022}&\textbf{1820 à 1913}&\textbf{1913 à 1950}&\textbf{1950 à 1973}&\textbf{1973 à 2000}&\textbf{2000 à 2022}\\\hline
États-Unis&2~674&58~487&1.4&1.1&2.5&2.0&1.1\\
France&1~809&39~066&1.2&1.1&4.0&1.8&0.7\\
Royaume-Uni&3~306&38~407&1.0&0.8&2.4&1.9&0.8\\
Japon&1~317&38~269&0.7&0.6&8.1&2.2&0.6\\
Chine&882&19~238&0.1&$-0.6$&2.8&4.3&6.6\\
Inde&937&7~766&0.1&$-0.2$&1.4&2.6&4.8\\
\hline
\end{tabular}}
\caption{PIB par habitant en 1820 et en 2022, en dollars internationaux de 2011, et croissance annuelle moyenne par période, en \%, calculée à partir de la base de \cite{MaddisonProject2023}; la première valeur indienne est celle de 1821}
\end{table}"""

T_REDISTRIBUTION = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrrr}
\hline
&\textbf{10~\% modestes}&\textbf{20~\% modestes}&\textbf{Ensemble}&\textbf{20~\% aisés}&\textbf{10~\% aisés}\\\hline
Niveau de vie avant redistribution&4~710&9~090&34~360&74~980&99~300\\
Prélèvements directs&$-320$&$-590$&$-5~240$&$-16~550$&$-25~090$\\
Prestations sociales&7~570&5~600&1~770&260&210\\
Niveau de vie après redistribution&11~960&14~100&30~900&58~690&74~410\\
Effet de la redistribution (\%)&153.9&55.1&$-10.1$&$-21.7$&$-25.1$\\
\hline
\end{tabular}}
\caption{La redistribution monétaire en France en 2024, en euros par an et par unité de consommation, pour les 10~\% et les 20~\% de personnes les plus modestes et les plus aisées, d'après l'\cite{INSEE2025Redistribution}}
\end{table}"""

T_EMPLOI = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrr}
\hline
&\textbf{1975}&\textbf{2009}&\textbf{2024}\\\hline
Agriculture&10.1&2.9&2.3\\
Industrie&28.4&13.2&12.6\\
Construction&9.1&6.8&6.6\\
Tertiaire&52.5&77.1&76.6\\
\hline
\end{tabular}}
\caption{Répartition de l'emploi par secteur en France, en \%, d'après \cite{Hecquet2013} pour 1975 et 2009 (recensements, France métropolitaine) et l'\cite{INSEE2025EmploiSecteurs} pour 2024 (enquête Emploi); les deux sources ne se comparent pas au dixième de point, et le total de 2024 comprend des emplois de secteur inconnu}
\end{table}"""

T_EPARGNE = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrrr}
\hline
&\textbf{2015}&\textbf{2019}&\textbf{2020}&\textbf{2024}&\textbf{2025}\\\hline
Irlande&12.8&13.6&26.1&20.2&19.9\\
Allemagne&17.2&17.7&22.9&19.6&18.9\\
France&13.6&14.2&20.0&18.0&17.4\\
Pays-Bas&14.1&16.0&22.1&16.7&17.4\\
Suède&13.7&17.0&17.7&18.7&16.0\\
Autriche&13.0&13.0&19.2&17.3&15.7\\
Belgique&11.6&12.1&19.1&14.0&13.5\\
Portugal&7.5&7.0&12.1&12.9&12.3\\
Espagne&7.9&8.6&17.6&12.8&11.9\\
Italie&11.0&10.3&17.6&11.1&10.8\\
Grèce&$-1.5$&$-2.2$&0.9&$-2.4$&$-3.9$\\
\hline
\end{tabular}}
\caption{Taux d'épargne brute des ménages, en \% du revenu disponible brut, données harmonisées d'\cite{Eurostat2026Epargne}, qui incluent les institutions sans but lucratif au service des ménages}
\end{table}"""

T_SMIC = r"""\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrr}
\hline
&\textbf{2015}&\textbf{2024}&\textbf{Écart}\\\hline
Nouvelle-Zélande&60.1&68.7&8.6\\
France&62.3&62.5&0.2\\
Royaume-Uni&48.7&61.1&12.4\\
Corée du Sud&48.6&60.5&11.9\\
Pologne&51.3&59.1&7.8\\
Portugal&56.4&58.9&2.5\\
Espagne&37.1&53.4&16.3\\
Allemagne&48.2&50.6&2.4\\
Irlande&39.2&50.1&10.9\\
Canada&44.4&49.9&5.5\\
Belgique&45.3&49.5&4.2\\
\hline
\end{tabular}}
\caption{Salaire minimum en \% du salaire médian des salariés à temps plein, données de l'OCDE reprises par la \cite{LowPay2026}; l'écart est en points}
\end{table}"""


def ajouter(AJOUTS, SUBSTITUER):
    # ---------- 5.3.2.3.3 : modèle AS/AD, puis croissance et inflation en France
    AJOUTS.append(('5.3.2.3', "Équilibre général et analyse des chocs", ('avant', "L'analyse d'un \\textbf{choc de demande} positif"),
                   "@@GRAPHE-asad@@"))
    AJOUTS.append(('5.3.2.3', "Équilibre général et analyse des chocs", ('avant', "Il convient enfin de mesurer les limites du cadre."),
                   "@@GRAPHE-chocs-france@@"))
    fin = "qui ont amorti la répartition du choc au prix budgétaire que l'on sait."
    SUBSTITUER.append(('5.3.2.3', fin, fin + r" Les séries françaises permettent d'appliquer ce critère des signes, avec la croissance annuelle du PIB de l'\cite{INSEE2026SeriePIB} et les moyennes annuelles de l'indice des prix de l'\cite{INSEE2014TEFPrix}, prolongées par l'\cite{INSEE2026Inflation}. Entre 1973 et 1975, la croissance passe de 6.2 à $-0.9$~\%{} pendant que l'inflation monte de 7.3 à 11.8~\%: le choc est d'offre. Entre 2007 et 2009, la croissance passe de 2.5 à $-2.8$~\%{} et l'inflation de 1.5 à 0.1~\%: le choc est de demande. Entre 2021 et 2023, l'inflation monte de 1.6 à 4.9~\%{} quand la croissance revient de 6.9 à 1.6~\%, ce qui désigne de nouveau un choc d'offre, même si le ralentissement tient aussi à la fin du rebond de 2021."))

    # ---------- 5.3.3.2 : comparaison européenne, courbe de Beveridge
    AJOUTS.append(('5.3.3.2', "Mesurer le chômage", 'fin', T_CHOMAGE))
    s = "illustration canonique de la sensibilité des diagnostics au choix du dénominateur."
    SUBSTITUER.append(('5.3.3.2', s, s + r" La comparaison européenne présentée dans le tableau suivant confirme que le chômage total et le chômage des jeunes ne se répartissent pas de la même façon: en octobre 2026, d'après \cite{Eurostat2026ChomageOct}, le taux français dépassait de 1.7~point celui de la zone euro, et le taux des moins de 25~ans valait 2.6~fois le taux total en France, contre 1.9~fois en Allemagne et 3.4~fois en Italie."))
    # définitions : le taux d'activité et le taux de chômage n'ont pas le même numérateur ; 4,4 millions représentent 1,7 fois 2,6 millions
    SUBSTITUER.append(('5.3.3.2', "comme du taux d'activité, dont il partage le numérateur mais non le dénominateur --",
                       "comme du \\textbf{taux d'activité} (population active rapportée à la population en âge de travailler) --"))
    SUBSTITUER.append(('5.3.3.2', "soit près du double de la mesure officielle", "soit 1.7~fois la mesure officielle"))
    AJOUTS.append(('5.3.3.2', "Les frictions d’appariement", ('avant', "\\begin{focus}\n\\textbf{La modulation de l'assurance chômage"),
                   "@@GRAPHE-beveridge@@"))

    # ---------- 5.2.2.2 : oscillateur de Samuelson
    AJOUTS.append(('5.2.2.2', "Les cycles intermédiaires", ('avant', "\\noindent Avec $c=0.6$ et $v=0.8$, par exemple"),
                   "@@GRAPHE-oscillateur@@"))

    # ---------- 5.4.2.2 : tableau du COR, équilibre d'un régime par répartition
    AJOUTS.append(('5.4.2.2', "Le système de retraite en tension", ('avant', "Deux enseignements s'en dégagent. Le système français"), T_RETRAITES))
    s = "qui réduira le nombre de cotisants à partir des années 2040."
    SUBSTITUER.append(('5.4.2.2', s, s + r" Le tableau suivant résume ce scénario: le nombre de cotisants par retraité reculerait de 1.8 à 1.3, et la pension moyenne de 54.6 à 45.3~\%{} du revenu d'activité moyen."))
    AJOUTS.append(('5.4.2.2', "Réformer les retraites", ('avant', "\\noindent Avec un taux de remplacement moyen de 50~\\%{} et 1.7~cotisant"),
                   "@@GRAPHE-repartition@@"))

    # ---------- 5.3.1.2 : prélèvements comparés, barème de l'impôt sur le revenu, courbe de Laffer
    AJOUTS.append(('5.3.1.2', "Théorie générale de l'impôt", ('avant', "\\begin{proposition}[Taux moyen, taux marginal et progressivité]"), T_RECETTES))
    s = "contre 34.2~\\%{} en moyenne, selon l'\\cite{OCDE2026Recettes};"
    SUBSTITUER.append(('5.3.1.2', s, "contre 34.2~\\%{} en moyenne, selon l'\\cite{OCDE2026Recettes}, dont le tableau suivant reprend quelques résultats;"))
    AJOUTS.append(('5.3.1.2', "Théorie générale de l'impôt", ('avant', "\\noindent Le barème de l'impôt sur le revenu dû en 2026"),
                   "@@GRAPHE-bareme-ir@@"))
    AJOUTS.append(('5.3.1.2', "Les dépenses publiques", ('avant', "\\noindent Avec un taux marginal effectif de 50~\\%{} et une élasticité de 0.2"),
                   "@@GRAPHE-laffer@@"))
    lot2(AJOUTS, SUBSTITUER)


def lot2(AJOUTS, SUBSTITUER):
    """Croissance longue, redistribution, emploi, consommation, investissement, inflation, Harrod, salaires, chômage."""
    # ---------- 5.1.1.3 : Malthus, puis croissance de longue période
    AJOUTS.append(('5.1.1.3', "Le modèle de Malthus", ('avant', "\\noindent À chaque génération, l'économie résorbe la fraction $\\alpha$"),
                   "@@GRAPHE-malthus@@"))
    s = "élevé à l'échelle des civilisations."
    SUBSTITUER.append(('5.1.1.3', s, s + r" Le tableau suivant en donne la mesure: dans la base de \cite{MaddisonProject2023}, le PIB par habitant des États-Unis valait 3.0~fois celui de la Chine en 1820, 19.1~fois en 1950 et de nouveau 3.0~fois en 2022, tandis que celui de l'Inde, à peu près stable de 1820 à 1950, a augmenté de 4.8~\%{} par an depuis 2000."))
    AJOUTS.append(('5.1.1.3', "Un phénomène hétérogène", ('avant', "La seconde partie du vingtième~siècle a partiellement inversé"), T_MADDISON))
    AJOUTS.append(('5.1.1.3', "Un phénomène hétérogène", ('avant', "Le paysage contemporain n'autorise pourtant aucun récit linéaire"), "@@GRAPHE-maddison@@"))

    # ---------- 5.1.2.2 : redistribution monétaire en 2024
    s = "contre 11~620~euros pour le premier)."
    SUBSTITUER.append(('5.1.2.2', s, s + r" Les données de 2024, réunies dans le tableau suivant, confirment ces ordres de grandeur: selon l'\cite{INSEE2025Redistribution}, le niveau de vie moyen des 10~\%{} les plus aisés vaut 21.1~fois celui des 10~\%{} les plus modestes avant redistribution et 6.2~fois après; entre les cinquièmes extrêmes, le rapport passe de 8.2 à 4.2."))
    AJOUTS.append(('5.1.2.2', "Impôt et prélèvements sociaux", ('avant', "Cependant, le système de \\myind{cotisations sociales}"), T_REDISTRIBUTION))

    # ---------- 5.1.2.3 : emploi par secteur, désindustrialisation par la productivité
    s = "la France figure ainsi parmi les économies européennes les plus tertiarisées."
    SUBSTITUER.append(('5.1.2.3', s, s + r" D'après les recensements qu'exploite \cite{Hecquet2013}, l'industrie occupait encore 28.4~\%{} des emplois en 1975, contre 13.2~\%{} en 2009, comme le montre le tableau suivant."))
    AJOUTS.append(('5.1.2.3', "Désindustrialisation et tertiarisation", ('avant', "\\begin{proposition}[Désindustrialisation par la productivité]"), T_EMPLOI))
    AJOUTS.append(('5.1.2.3', "Désindustrialisation et tertiarisation", ('avant', "\\noindent La proposition formalise le mécanisme décrit par"), "@@GRAPHE-desindustrialisation@@"))

    # ---------- 5.1.4.1 : consommation, cycle de vie, épargne comparée
    AJOUTS.append(('5.1.4.1', "La fonction de consommation keynésienne", ('avant', "Les données de longue période ont démenti cette prédiction"), "@@GRAPHE-conso-keynes@@"))
    AJOUTS.append(('5.1.4.1', "Revenu relatif et cycle de vie", ('avant', "\\noindent Avec une vie adulte de soixante ans"), "@@GRAPHE-cycle-de-vie@@"))
    s = "alors que le pouvoir d'achat par unité de consommation reculait de 0.7~\\%."
    SUBSTITUER.append(('5.1.4.1', s, s + r" Dans les données harmonisées d'\cite{Eurostat2026Epargne}, dont la définition diffère légèrement, le taux français passe de 14.2~\%{} en 2019 à 17.4~\%{} en 2025, soit une hausse plus forte qu'en Allemagne, où il va de 17.7 à 18.9~\%, comme l'indique le tableau suivant."))
    AJOUTS.append(('5.1.4.1', "L'épargne des ménages français", ('avant', "Les théories précédentes éclairent ce comportement"), T_EPARGNE))

    # ---------- 5.1.4.2 et 5.1.4.3 : accélérateur, relation de Fisher
    AJOUTS.append(('5.1.4.2', "L'accélérateur", ('avant', "\\noindent Si la croissance de la production passe de 2~\\%{} à 1~\\%"), "@@GRAPHE-accelerateur@@"))
    AJOUTS.append(('5.1.4.3', "Les coûts de l'inflation", ('avant', "\\noindent Si un prêt est conclu à 4~\\%{}"), "@@GRAPHE-fisher@@"))

    # ---------- 5.2.1.2 : instabilité de Harrod
    AJOUTS.append(('5.2.1.2', "L’instabilité fondamentale", ('avant', "\\cite{Bhagwati1966} objecte que le modèle"), "@@GRAPHE-harrod@@"))

    # ---------- 5.3.3.1 : travail et loisir, salaire minimum
    AJOUTS.append(('5.3.3.1', "L’offre de travail", 'fin', "@@GRAPHE-loisir@@"))
    s = "soit 1867.02~euros mensuels pour un temps plein, selon le \\cite{InfoGouv2026Smic}."
    SUBSTITUER.append(('5.3.3.1', s, s + r" Un relèvement anticipé de 1.6~\%{} l'a porté à 12.51~euros au 1\up{er}~décembre~2026, soit 1897.35~euros mensuels, d'après la \cite{DILA2026SmicDec}. Rapporté au salaire médian à temps plein, il figure parmi les plus élevés de l'OCDE, comme le montre le tableau suivant, mais l'écart avec les pays voisins s'est réduit: de 2015 à 2024, selon la \cite{LowPay2026}, le rapport est resté voisin de 62~\%{} en France, alors qu'il passait de 37.1 à 53.4~\%{} en Espagne et de 48.7 à 61.1~\%{} au Royaume-Uni."))
    s = "ce dernier point faisant l'objet d'une controverse empirique majeure."
    SUBSTITUER.append(('5.3.3.1', s, s + r" L'effet sur l'emploi dépend en effet du pouvoir de marché des employeurs. Dans le modèle de \textbf{monopsone} de \cite{Robinson1933}, que représente la figure suivante, l'employeur embauche et paie moins qu'en concurrence, parce que chaque embauche l'oblige à relever tous les salaires: un salaire minimum compris entre le salaire de monopsone et le salaire concurrentiel accroît alors à la fois le salaire et l'emploi, tandis qu'un minimum plus élevé finit par réduire l'emploi."))
    AJOUTS.append(('5.3.3.1', "Salaires et imperfections de marché", ('avant', "\\medskip\n\\begin{qrc}\\label{smic-qrc}"), T_SMIC + "\n\n@@GRAPHE-monopsone@@\n"))

    # ---------- 5.3.3.2 : courbe de Phillips augmentée et NAIRU
    AJOUTS.append(('5.3.3.2', "Chômage conjoncturel et chômage structurel", ('avant', "\\medskip\n\\begin{exercice}\\label{antici-exo}"), "@@GRAPHE-phillips@@"))

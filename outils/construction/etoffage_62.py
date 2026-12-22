"""Étoffage de 6.2 « Les politiques commerciales », jugée trop théorique (demande de l'auteur du 21 décembre 2026, 23 h 24).

Un paragraphe au plus par partie de trois paragraphes, pour rester à quatre (règle du chapitre 6), et des tableaux en fin
de partie. Appelé par etoffage_56, avant l'application des listes.
"""


def ajouter(AJOUTS):
    # 6.2.1.1.1 Les instruments : niveaux des droits de douane
    AJOUTS.append(('6.2.1.1', "Les instruments de la politique commerciale", 'fin', r"""
Les ordres de grandeur éclairent ces instruments. Les droits de douane de la nation la plus favorisée appliqués par les grandes économies sont aujourd'hui faibles en moyenne mais très inégaux: d'après les profils tarifaires de l'\cite{OMC2026ProfilsTTD}, leur moyenne simple atteint 5.1~\%{} dans l'Union européenne, 3.4~\%{} aux États-Unis et 3.9~\%{} au Japon, mais 7.5~\%{} en Chine, 12.0~\%{} au Brésil et 15.8~\%{} en Inde. Les droits consolidés, c'est-à-dire les plafonds que chaque membre s'est engagé à ne pas dépasser, sont bien plus élevés dans les pays émergents, 31.3~\%{} au Brésil et 48.5~\%{} en Inde, ce qui leur laisse une large marge pour relever leurs droits sans enfreindre les règles de l'OMC. La moyenne pondérée par les importations est inférieure à la moyenne simple, parce que les produits les plus taxés sont aussi les moins importés, en partie à cause du droit lui-même: c'est la limite des indicateurs de protection fondés sur les échanges observés. Environ 74~\%{} du commerce mondial se faisait encore aux conditions de la nation la plus favorisée en mai 2025, le reste relevant surtout d'accords préférentiels, selon l'édition 2025 des profils tarifaires de l'\cite{OMC2025ProfilsTarifaires}. Ces moyennes n'intègrent pas, enfin, les droits additionnels décidés par les États-Unis en 2025 et 2026, qui ont porté le taux effectif moyen des droits américains à son plus haut niveau depuis les années 1930, comme on l'a vu à propos du choc tarifaire américain.

\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{lrrrr}
\hline
\textbf{Économie}&\textbf{Moyenne simple}&\textbf{Moyenne pondérée}&\textbf{Lignes en franchise}&\textbf{Droit consolidé}\\\hline
Union européenne&5.1&2.9&29.0&5.0\\
États-Unis&3.4&2.1&47.4&3.4\\
Japon&3.9&2.6&53.8&4.0\\
Chine&7.5&3.0&9.7&10.0\\
Brésil&12.0&9.3&17.8&31.3\\
Inde&15.8&7.9&4.0&48.5\\\hline
\end{tabular}}
\caption{Droits de douane de la nation la plus favorisée, en pourcentage: moyenne simple des droits appliqués (2025, 2026 pour les États-Unis et le Japon, 2024 pour le Brésil), moyenne pondérée par les importations (2024, 2025 pour les États-Unis et le Japon), part des lignes tarifaires en franchise et moyenne simple des droits consolidés. Les droits additionnels américains de 2025 et 2026 ne sont pas compris. Source: \cite{OMC2026ProfilsTTD}}
\end{table}
"""))

    # 6.2.1.2.1 Industries naissantes : évaluations historiques
    AJOUTS.append(('6.2.1.2', "La protection des industries naissantes", 'fin', r"""
Les évaluations historiques les plus précises montrent que la protection peut accélérer l'apprentissage sans pour autant passer le critère de Bastable. Pour l'industrie américaine des rails d'acier, protégée à la fin du dix-neuvième siècle, \cite{Head1994} estime des effets d'apprentissage importants, mais conclut, en simulant ce qui se serait passé en libre-échange à partir des paramètres de demande et de coût estimés, que le droit de douane a pénalisé les utilisateurs de rails à court comme à long terme, et que son effet global sur le bien-être, positif, est resté faible. Pour le fer-blanc, qui ne s'est implanté durablement aux États-Unis qu'après le tarif McKinley de 1890, \cite{Irwin2000Tinplate} montre que la protection a avancé le développement de l'industrie, mais que le calcul des coûts et des avantages ne la justifie pas. Ces deux cas, souvent cités comme des succès de la protection éducatrice, illustrent la distinction entre le critère de Mill, que les deux industries ont rempli en devenant compétitives, et celui de Bastable, que la protection n'a satisfait que de justesse ou pas du tout, faute de gains suffisants pour compenser le coût supporté par les utilisateurs.
"""))

    # 6.2.1.2.3 Emploi : le bilan des droits américains de 2018-2019
    AJOUTS.append(('6.2.1.2', "Emploi, répartition et sécurité", 'fin', r"""
L'argument de l'emploi se heurte enfin à l'interdépendance des chaînes de production, comme l'a montré le bilan des droits de douane américains de 2018-2019. Distinguant trois canaux, la protection face aux importations, la hausse du coût des intrants importés et les représailles des partenaires, \cite{FlaaenPierce2019} constatent que les branches manufacturières les plus exposées à ces hausses de droits ont connu des baisses relatives de l'emploi: le léger effet positif de la protection a été plus que compensé par les effets négatifs du renchérissement des intrants et des droits de rétorsion, et les droits se sont traduits par une hausse relative des prix à la production. Les auteurs en concluent que ces droits ont pesé sur l'emploi manufacturier sans accroître la production, alors même que leur objectif affiché était de le soutenir: dans une économie où une large part des importations sont des biens intermédiaires, protéger une branche revient souvent à taxer celles qui l'utilisent.
"""))

    # 6.2.1.2.4 Défense commerciale de l'Union : chiffres 2025
    AJOUTS.append(('6.2.1.2', "Concurrence déloyale et défense commerciale", ('avant', r'\begin{focus}'), r"""
L'Union fait un usage croissant de ces instruments. D'après le rapport annuel de la \cite{CE2026RapportTDI} sur sa défense commerciale, la Commission a ouvert 32 nouvelles enquêtes en 2025, dont 30 antidumping et 2 antisubventions, presque autant que le record de 33 atteint en 2024, et institué 26 mesures définitives; à la fin de 2025, 232 mesures provisoires ou définitives étaient en vigueur, dont 220 définitives, contre 192 mesures définitives à la fin de 2024 selon le rapport précédent de la \cite{CE2025RapportTDI}, et la Commission estime qu'elles protègent environ 637\,000 emplois industriels. La défense commerciale est réciproque: les pays tiers appliquaient au même moment 181 mesures contre les exportations européennes. Le rapport souligne que l'industrie européenne s'inquiète désormais moins de détournements ponctuels des courants d'échanges que d'une pression durable des importations liée aux surcapacités mondiales, en particulier chinoises, ce qui rapproche la défense commerciale d'une politique de protection structurelle et explique la place croissante des enquêtes visant la Chine.
"""))

    # 6.2.2.1.2 Huit cycles de négociation : tableau
    AJOUTS.append(('6.2.2.1', "Huit cycles de négociation", 'fin', r"""
\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{llp{6.6cm}r}
\hline
\textbf{Années}&\textbf{Cycle}&\textbf{Objet des négociations}&\textbf{Pays}\\\hline
1947&Genève&Droits de douane&23\\
1949&Annecy&Droits de douane&13\\
1951&Torquay&Droits de douane&38\\
1956&Genève&Droits de douane&26\\
1960-1961&Dillon&Droits de douane&26\\
1964-1967&Kennedy&Droits de douane et mesures antidumping&62\\
1973-1979&Tokyo&Droits de douane, mesures non tarifaires, accords-cadres&102\\
1986-1994&Uruguay&Droits de douane, mesures non tarifaires, services, propriété intellectuelle, règlement des différends, textiles, agriculture, création de l'OMC&123\\\hline
\end{tabular}}
\caption{Les cycles de négociation du GATT. Source: \cite{OMC2027CyclesGATT}}
\end{table}
"""))

    # 6.2.3.2.4 Synthèse des grands accords régionaux
    AJOUTS.append(('6.2.3.2', "L’Amérique du Sud et l’Afrique", 'fin', r"""
\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{lp{4.4cm}p{2.6cm}p{4.2cm}}
\hline
\textbf{Accord}&\textbf{Membres}&\textbf{Entrée en vigueur}&\textbf{Nature}\\\hline
ACEUM&États-Unis, Canada, Mexique&1\textsuperscript{er} juillet 2020 (ALENA en 1994)&Zone de libre-échange, règles d'origine automobiles durcies\\
AELE&Islande, Liechtenstein, Norvège, Suisse&1960&Zone de libre-échange; Espace économique européen sauf la Suisse\\
RCEP&Dix membres de l'ASEAN, Chine, Japon, Corée du Sud, Australie, Nouvelle-Zélande&Janvier 2022&Zone de libre-échange peu approfondie, cumul des règles d'origine\\
CPTPP&Onze pays riverains du Pacifique, rejoints par le Royaume-Uni&Fin 2018&Accord approfondi: entreprises publiques, commerce numérique, travail, environnement\\
Mercosur&Argentine, Brésil, Paraguay, Uruguay, Bolivie depuis 2024&1991&Union douanière imparfaite\\
ZLECAf&Quasi-totalité des membres de l'Union africaine&Mai 2019&Zone de libre-échange, la plus vaste par le nombre de pays\\\hline
\end{tabular}}
\caption{Les grands accords régionaux présentés dans cette page; les sources figurent dans le texte}
\end{table}
"""))

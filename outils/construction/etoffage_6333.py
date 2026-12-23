"""Page « Le dollar et les monnaies internationales » (6.3.3.3 à la construction, 6.3.2.3 dans le site après reorg_63) :
demande de l'auteur du 21 décembre 2026, 23 h 33.

- quatre parties au lieu de six : « Le yen, le franc suisse et la livre » rejoint « L'euro, le renminbi et l'or », « La
  Banque des règlements internationaux et le Conseil de stabilité financière » rejoint « La gouvernance du système
  monétaire international » (ORDRE_PARTIES puis FUSION_PARTIES de etoffage_513) ;
- quatre paragraphes au plus par partie (FUSIONS) ;
- étoffage : déterminants du statut international d'une monnaie (Chinn et Frankel, Goldberg et Tille), tableau des parts
  des principales monnaies, chiffrage du privilège (Warnock et Warnock, Miran), rôle international de l'euro en 2025 (BCE).
Appelé par etoffage_56, avant l'application des listes.
"""

P = '6.3.3.3'


def ajouter(AJOUTS, SUBSTITUER, FUSIONS, FUSION_PARTIES, ORDRE_PARTIES):
    # --- 1. Fonctions et déterminants
    AJOUTS.append((P, "Les fonctions d’une monnaie internationale", 'fin', r"""
Pourquoi le dollar, et pourquoi si durablement? Estimant les déterminants des parts des grandes monnaies dans les réserves des banques centrales, \cite{ChinnFrankel2007} retiennent la taille de l'économie émettrice, une inflation faible et une dépréciation tendancielle limitée, une faible variabilité du change et la taille de la place financière, mesurée par l'activité de son marché des changes; ils ne trouvent pas, en revanche, que la position extérieure nette du pays émetteur soit un déterminant important. La relation est non linéaire, comme le prévoient les théories des effets de réseau, et l'inertie est forte: la part d'une monnaie une année dépend à environ 90~\%{} de sa part de l'année précédente, si bien que les changements de hiérarchie ne se manifestent qu'avec de longs délais. Dans la facturation du commerce, \cite{GoldbergTille2008} mettent en évidence, sur des données de vingt-quatre pays, un effet de regroupement: les exportateurs cherchent à limiter les variations de leurs prix par rapport à ceux de leurs concurrents et adoptent donc la même monnaie qu'eux, en particulier pour les produits homogènes et cotés sur des marchés organisés, comme les matières premières; cet effet explique une large part de l'usage du dollar dans des échanges qui ne concernent pas les États-Unis. Le statut international d'une monnaie repose ainsi sur des fondamentaux, taille, stabilité et profondeur financière, mais il se perpétue par l'inertie des usages, ce qui explique qu'un concurrent ne puisse gagner du terrain que lentement. Le tableau suivant rapproche les parts des principales monnaies dans deux de ces fonctions.

\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{lrr}
\hline
\textbf{Devise}&\textbf{Réserves de change}&\textbf{Marché des changes}\\\hline
Dollar des États-Unis&56.70&89.2\\
Euro&20.60&28.9\\
Yen&4.96&16.8\\
Livre sterling&--&10.2\\
Renminbi&2.11&8.5\\
Franc suisse&--&6.4\\\hline
\end{tabular}}
\caption{Parts des principales monnaies dans les réserves de change mondiales, en pourcentage des réserves de composition connue au deuxième trimestre de 2026, et sur le marché des changes, en pourcentage des transactions en avril 2025, chaque transaction faisant intervenir deux monnaies, de sorte que les parts s'additionnent à 200~\%{}, d'après le \cite{FMI2026COFER} et la \cite{BRI2025Communique}. Le communiqué du FMI ne donne pas la part de la livre et du franc suisse dans les réserves, mais seulement leur progression au cours du trimestre.}
\end{table}
"""))

    # --- 2. Privilège exorbitant : chiffrage et contestation
    AJOUTS.append((P, "Le privilège exorbitant et ses contreparties", 'fin', r"""
Les gains de ce privilège ont été chiffrés, au moins partiellement. Sur les taux d'intérêt, \cite{WarnockWarnock2006} estiment, sur des données mensuelles de 1984 à 2005, que les achats d'obligations publiques américaines par les institutions officielles étrangères ont un effet important et statistiquement significatif sur les taux longs: sans ces achats au cours des douze mois précédents, le rendement des titres du Trésor à dix ans aurait été supérieur d'environ 90 points de base au milieu des années 2000. Sur la monnaie elle-même, les billets détenus à l'étranger, évalués plus haut à plus de 1\,000~milliards de dollars au début de 2025, constituent un prêt sans intérêt consenti aux États-Unis: à un taux d'intérêt de 4~\%{}, l'économie correspondante avoisine 40~milliards de dollars par an. Le privilège est pourtant contesté aux États-Unis mêmes. Dans un essai publié en novembre 2024, peu avant de prendre la présidence du Conseil des conseillers économiques, \cite{Miran2024} soutient que la demande mondiale d'actifs de réserve, peu sensible aux prix, maintient le dollar durablement surévalué, ce qui empêche l'équilibrage des échanges et pénalise l'industrie américaine, et il envisage un accord monétaire multilatéral, surnommé \og accord de Mar-a-Lago\fg{}, pour corriger cette surévaluation. La thèse renverse la perspective de Giscard d'Estaing: pour ses partisans, le rôle international du dollar serait autant un fardeau qu'un privilège, ce que la plupart des économistes jugent exagéré au regard des gains de financement qu'il procure.
"""))

    # --- 3. Euro, renminbi, or et monnaies secondaires
    SUBSTITUER.append((P, "et la BCE prépare un euro numérique.",
                       "et la BCE prépare un euro numérique. Selon le rapport annuel de la \\cite{BCE2026IRE} sur le rôle "
                       "international de l'euro, la part de l'euro dans les différents indicateurs d'usage international a "
                       "atteint environ 20~\\%{} en 2025, en progression modérée, et les émissions de dette internationale "
                       "libellée en euros ont atteint leur plus haut niveau depuis la création de la monnaie unique, l'euro "
                       "devenant la première monnaie du marché international des obligations vertes et durables."))
    ORDRE_PARTIES.append((P, ["Les fonctions d’une monnaie internationale", "Le privilège exorbitant",
                              "L’euro, le renminbi et l’or", "Le yen, le franc suisse",
                              "La gouvernance du système monétaire international", "La Banque des règlements internationaux"]))
    FUSION_PARTIES.append((P, "L’euro, le renminbi et l’or", "Le yen, le franc suisse",
                           "L’euro, le renminbi, l’or et les monnaies secondaires"))
    FUSION_PARTIES.append((P, "La gouvernance du système monétaire international", "La Banque des règlements internationaux",
                           "La gouvernance du système monétaire international et ses institutions"))
    # blocs de texte : euro, renminbi, or, [focus], monnaies secondaires, yen, franc suisse, livre
    FUSIONS.append((P, "L’euro, le renminbi, l’or et les monnaies secondaires", [[0, 1], [3, 4], [5, 6]]))
    # blocs : FMI, filet de sécurité, quotes-parts, BRI et CSB, Comité de Bâle, banques systémiques
    FUSIONS.append((P, "La gouvernance du système monétaire international et ses institutions", [[0, 1], [3, 4]]))

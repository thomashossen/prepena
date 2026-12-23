"""Étoffage du système monétaire international (demande de l'auteur du 21 décembre 2026, 23 h 33).

Numéros de construction (avant reorg_63) : 6.3.3.1 « Les régimes de change », 6.3.3.2 « De l'étalon-or aux changes
flottants ». La page 6.3.3.3 « Le dollar et les monnaies internationales » est reprise à part.
Un paragraphe au plus par partie, pour rester à quatre (règle du chapitre 6), et un tableau de synthèse.
Appelé par etoffage_56, avant l'application des listes.
"""


def ajouter(AJOUTS):
    # 6.3.3.1.4 Le choix d'un régime de change
    AJOUTS.append(('6.3.3.1', "Le choix d’un régime de change", ('avant', r'\begin{exercice}'), r"""
Une revue de la littérature invite pourtant à relativiser l'enjeu de ce choix. \cite{Rose2011} constate que des pays semblables adoptent des régimes de change radicalement différents sans conséquence notable sur leur croissance ou leur inflation, et en conclut que les économistes connaissent étonnamment mal les causes comme les effets de ces choix. Il souligne aussi une asymétrie conceptuelle: un change fixe avec mobilité des capitaux définit un régime monétaire précis, puisque la politique monétaire est alors celle du pays d'ancrage, alors que le flottement n'en définit aucun, la monnaie pouvant flotter sous un ciblage d'inflation crédible comme sous une politique discrétionnaire. La comparaison pertinente oppose donc moins le fixe au flottant qu'un ancrage dur à un flottement accompagné d'un cadre de politique monétaire explicite, ce qui explique que la classification du FMI, rappelée plus haut, croise le régime de change et l'ancrage nominal de la politique monétaire.
"""))

    # 6.3.3.2.1 L'étalon-or
    AJOUTS.append(('6.3.3.2', "L’étalon-or", 'fin', r"""
L'étalon-or n'était pas seulement un mécanisme d'ajustement; c'était aussi un engagement que les marchés de capitaux récompensaient. Étudiant neuf pays importateurs de capitaux de 1870 à 1914, \cite{BordoRockoff1996} montrent que ceux qui avaient constamment respecté la convertibilité empruntaient à des taux sensiblement plus bas que ceux dont l'adhésion avait été intermittente, même lorsque leurs titres étaient libellés en or: l'appartenance durable à l'étalon-or jouait le rôle d'un label de bonne gestion (\emph{good housekeeping seal of approval}), qui facilitait l'accès des pays de la périphérie à l'épargne de l'Europe occidentale, et l'écart de taux suffisait à expliquer l'obstination de plusieurs d'entre eux à rester dans le système malgré son coût. Les auteurs y voient une règle contingente, assortie d'une clause de sauvegarde: la convertibilité pouvait être suspendue en cas de guerre, à condition d'être rétablie ensuite à la parité antérieure, comme le fit le Royaume-Uni après les guerres napoléoniennes. Cette lecture éclaire l'échec de l'entre-deux-guerres: rétablir la parité d'avant 1914, comme l'exigeait la règle, imposait une déflation que les sociétés démocratiques de l'après-guerre n'étaient plus disposées à supporter.
"""))

    # 6.3.3.2.2 Le système de Bretton Woods
    AJOUTS.append(('6.3.3.2', "Le système de Bretton Woods", 'fin', r"""
Le retour à la convertibilité, objectif central des accords, a pourtant pris près de quinze ans en Europe. Faute de dollars, les pays européens commerçaient au sortir de la guerre par des accords bilatéraux qui obligeaient chaque paire de pays à équilibrer ses échanges dans des limites de crédit étroites. L'Union européenne des paiements, créée le 19 septembre 1950 par les dix-huit membres de l'Organisation européenne de coopération économique et entrée en vigueur rétroactivement au 1\textsuperscript{er} juillet 1950, a multilatéralisé ces règlements, chaque pays ne réglant plus que son solde net vis-à-vis de l'ensemble de l'Union, en partie à crédit, d'après le \cite{CVCE2016UEP}. La Banque des règlements internationaux en était l'agent; les crédits accordés ont été progressivement réduits et, à la fin de 1958, les monnaies européennes sont devenues pleinement convertibles pour les opérations courantes, ce qui a entraîné la dissolution de l'Union, rappelle la \cite{BRI2027HistoireUEP}, le 27 décembre 1958 selon les archives de l'\cite{IUE2027UEP}. Le système de Bretton Woods n'a donc fonctionné avec des monnaies européennes convertibles qu'à partir de 1959, soit une douzaine d'années seulement avant la suspension de la convertibilité du dollar en or.
"""))

    # 6.3.3.2.4 La fin de Bretton Woods et le passage au flottement
    AJOUTS.append(('6.3.3.2', "La fin de Bretton Woods et le passage au flottement", ('avant', r'\begin{exercice}'), r"""
Le flottement des grandes monnaies n'a pas fait disparaître les ancrages, au point que \cite{DooleyFolkertsLandauGarber2003} ont décrit un \og système de Bretton Woods ressuscité\fg{}: comme l'Europe et le Japon des années 1950 et 1960, une périphérie asiatique, la Chine au premier chef, poursuit une croissance tirée par les exportations, appuyée sur un change sous-évalué, des contrôles de capitaux et l'accumulation de réserves placées en créances sur le pays du centre, les États-Unis. Les ordres de grandeur sont considérables: les réserves de change de la Chine sont passées de 154.7~milliards de dollars au début de 2000 à un record de 3\,990~milliards en juin 2014, selon l'\cite{SAFE2017Reserves}, tandis que le déficit courant des États-Unis atteignait 856.7~milliards de dollars en 2006, soit 6.5~\%{} du PIB, d'après les estimations publiées en mars 2007 par le \cite{BEA2007ITA}. \cite{Bernanke2005} y voyait moins le produit d'une épargne américaine insuffisante que celui d'un excès d'épargne mondiale, venu notamment des économies émergentes d'Asie et des pays exportateurs de pétrole, qui contribuait à maintenir bas les taux d'intérêt à long terme aux États-Unis. Le tableau suivant résume les configurations successives du système et les arbitrages qu'elles ont opérés.

\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{p{2.6cm}p{2.9cm}p{2.6cm}p{2.9cm}p{3cm}}
\hline
\textbf{Configuration}&\textbf{Changes}&\textbf{Capitaux}&\textbf{Politique monétaire}&\textbf{Ajustement des déséquilibres}\\\hline
Étalon-or (années 1870-1914)&Fixes, monnaies définies en or&Libres&Subordonnée à la convertibilité&Mouvements d'or et de prix (mécanisme de Hume), règles du jeu souvent enfreintes\\
Entre-deux-guerres (1925-1936)&Étalon de change-or, puis dévaluations et sorties de l'or&Instables, puis contrôlés&Retrouvée par la sortie de l'or&Déflation, puis dévaluations et protectionnisme\\
Bretton Woods (1944-1973)&Fixes mais ajustables, dollar convertible en or à 35~dollars l'once&Contrôlés&Autonome hors des États-Unis, dans la limite des contrôles&Prêts du FMI, dévaluations des pays déficitaires; excédentaires sans obligation\\
Depuis 1973&Flottement des grandes monnaies, ancrages de nombreux pays&Libéralisés&Autonome pour les monnaies flottantes&Variations de change, accumulation de réserves, assistance du FMI\\\hline
\end{tabular}}
\caption{Les configurations du système monétaire international depuis 1870: chacune sacrifie l'un des trois objectifs du triangle d'incompatibilité, démontré dans la sous-section suivante, selon la lecture historique de \cite{ObstfeldShambaughTaylor2005}}
\end{table}
"""))


def ajouter_tableau_regimes(AJOUTS):
    """Tableau d'exemples de régimes de change en 6.3.3.1.1, à partir de faits déjà sourcés dans la page et ses QRC."""
    AJOUTS.append(('6.3.3.1', "La typologie des régimes de change", 'fin', r"""
\begin{table}[h!]
 \centering
{\footnotesize
\begin{tabular}{p{3.2cm}p{4.6cm}p{6.4cm}}
\hline
\textbf{Catégorie}&\textbf{Régime}&\textbf{Exemples}\\\hline
Ancrage dur&Absence de monnaie nationale distincte&Équateur (dollar, depuis 2000), Monténégro (euro)\\
Ancrage dur&Caisse d'émission&Hong Kong (dollar américain, depuis 1983); Bulgarie de 1997 à son entrée dans la zone euro le 1\textsuperscript{er} janvier 2026\\
Ancrage souple&Parité fixe conventionnelle&Arabie saoudite (3.75~riyals pour un dollar depuis 1986); Égypte jusqu'au 6 mars 2024 (30.85~livres pour un dollar)\\
Ancrage souple&Bande de fluctuation&Argentine depuis avril 2025 (de 1\,000 à 1\,400~pesos pour un dollar au départ)\\
Flottement&Flottement libre&Zone euro, États-Unis, Japon\\\hline
\end{tabular}}
\caption{Exemples de régimes de change selon la typologie du FMI, d'après \cite{FMI2026Ancrage} pour la typologie, la \cite{BCE2026Bulgarie}, la \cite{CBE2024MPC} et le \cite{BCRA2025Fase3}}
\end{table}
"""))

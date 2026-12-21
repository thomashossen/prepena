"""Page 6.3.2.3 « Les zones monétaires optimales et la zone euro » (demande de l'auteur du 21 décembre 2026, 23 h 29).

Quatre parties au lieu de cinq : « Coûts, bénéfices et endogénéité des critères » rejoint « La théorie des zones
monétaires optimales » ; quatre paragraphes au plus par partie, hors propositions et focus ; chiffres sourcés ajoutés ;
focus sur l'histoire de l'euro en fin de « La zone euro à l'épreuve des crises ».

Appelé par etoffage_56 (avant l'application des listes), avec les listes du module.
"""

P = '6.3.2.3'


def ajouter(AJOUTS, SUBSTITUER, FUSIONS, FUSION_PARTIES):
    # 1. Théorie : critères, partage des risques aux États-Unis
    SUBSTITUER.append((P, "comme le fait le budget fédéral aux États-Unis, et sur l'homogénéité",
                       "comme le fait le budget fédéral aux États-Unis -- d'après \\cite{AsdrubaliSorensenYosha1996}, "
                       "de 1963 à 1990, les marchés de capitaux y absorbaient 39~\\%{} des chocs touchant le produit "
                       "d'un État, le crédit 23~\\%{} et le budget fédéral 13~\\%{}, 25~\\%{} restant non amortis --, "
                       "et sur l'homogénéité"))
    FUSION_PARTIES.append((P, "La théorie des zones monétaires optimales", "Coûts, bénéfices et endogénéité",
                           "La théorie des zones monétaires optimales"))
    # blocs de texte de la partie réunie : Mundell, critères, tests empiriques, gains et coûts, endogénéité,
    # effets commerciaux de l'euro ; on réunit critères et tests, puis gains et endogénéité
    FUSIONS.append((P, "La théorie des zones monétaires optimales", [[1, 2], [3, 4]]))

    # 2. Crises : soldes TARGET2, puis un quatrième paragraphe et le focus historique
    SUBSTITUER.append((P, "ce qui s'est traduit par le creusement des soldes du système de paiement TARGET2 entre "
                          "banques centrales nationales.",
                       "ce qui s'est traduit par le creusement des soldes du système de paiement TARGET2 entre "
                       "banques centrales nationales: selon la \\cite{Bundesbank2012Target2}, ces soldes atteignaient "
                       "en moyenne un peu plus de 1~000 milliards d'euros au second semestre de 2012, et la créance de "
                       "la Bundesbank sur l'Eurosystème oscillait autour de 740 milliards."))
    AJOUTS.append((P, "La zone euro à l’épreuve des crises", 'fin', r"""
La zone euro a ensuite traversé deux chocs communs plutôt qu'asymétriques, la pandémie puis l'inflation énergétique, qui ont mis à l'épreuve la politique monétaire unique plutôt que la cohésion de l'union. L'inflation y a atteint 10.6~\%{} en octobre 2022, son plus haut niveau depuis la création de la monnaie unique, d'après \cite{Eurostat2022Inflation}, l'énergie y contribuant pour 4.4~points, ce qui a conduit la BCE à resserrer fortement sa politique monétaire. Le marché du travail a pourtant mieux résisté qu'après 2008: le taux de chômage de la zone euro est tombé à 6.2~\%{} en décembre 2025, égalant son plus bas historique, selon \cite{Eurostat2026Chomage}, alors que les écarts de taux souverains sont restés contenus grâce à l'instrument de protection de la transmission présenté plus bas. Le 17 décembre 2026, la \cite{BCE2026Decisions1217} a relevé de 25 points de base ses trois taux directeurs, portant le taux de la facilité de dépôt à 2.75~\%{}. La politique monétaire unique s'applique désormais à vingt-et-un pays dont les situations conjoncturelles restent hétérogènes, ce qui est précisément le coût que la théorie des zones monétaires optimales invite à mesurer.

\begin{focus}
\textbf{De Werner à la Bulgarie: un demi-siècle de construction monétaire européenne.} L'idée d'une monnaie commune est ancienne: dès 1970, le rapport Werner proposait de réaliser en dix ans une union économique et monétaire, définie par la convertibilité totale et irréversible des monnaies, la libération complète des mouvements de capitaux et la fixation irrévocable des parités, définition que reprendra le rapport Delors, rappelle le \cite{CVCE2003Delors}. La fin du système de Bretton Woods et les chocs pétroliers ont emporté ce projet; le serpent monétaire européen, puis le Système monétaire européen lancé en 1979, ont seulement limité les fluctuations entre monnaies européennes, au prix de réalignements fréquents. Le rapport du comité présidé par Jacques Delors, présenté le 12 avril 1989, a fixé la méthode, en trois étapes, que décrit la \cite{BCE2026HistoireUEM}: libération complète des mouvements de capitaux à partir du 1\textsuperscript{er} juillet 1990, création de l'Institut monétaire européen le 1\textsuperscript{er} janvier 1994, puis fixation irrévocable des parités et transfert de la politique monétaire à la Banque centrale européenne le 1\textsuperscript{er} janvier 1999. Le traité de Maastricht, signé le 7 février 1992, a inscrit ce calendrier dans le droit et subordonné l'entrée dans la monnaie unique à des critères de convergence portant sur l'inflation, le déficit et la dette publics, les taux d'intérêt à long terme et la stabilité du change. La crise du Système monétaire européen de 1992-1993, au cours de laquelle la livre et la lire en sont sorties et les marges de fluctuation ont été élargies à 15~\%{}, a failli compromettre le projet, comme le rappelle l'\cite{Universalis2026SME}. Onze pays ont pourtant adopté l'euro le 1\textsuperscript{er} janvier 1999, la Grèce les a rejoints en 2001, les billets et les pièces ont été mis en circulation le 1\textsuperscript{er} janvier 2002, et la zone s'est ensuite étendue par vagues successives, de la Slovénie en 2007 à la Croatie en 2023, jusqu'à la Bulgarie, vingt-et-unième membre depuis le 1\textsuperscript{er} janvier 2026 selon la \cite{BCE2026Bulgarie}. Cette chronologie éclaire la nature de l'euro: un projet d'abord politique, conçu comme un prolongement du marché unique, et dont la logique économique, celle des zones monétaires optimales, n'était que partiellement remplie au départ, ce qui explique que l'union ait dû être complétée sous la pression des crises.
\end{focus}
"""))


def ajouter_regle_ch6(AJOUTS, FUSIONS):
    """Règle des trois à quatre paragraphes par titre du chapitre 6 (demande de l'auteur du 21 décembre 2026, 23 h 43),
    contrôlée par verif_paragraphes.py : regroupement des parties à cinq paragraphes, étoffage de la courbe en J."""
    FUSIONS.append(('6.1.3.2', "Le modèle de Melitz", [[3, 4]]))
    FUSIONS.append(('6.1.3.3', "L’équation de gravité", [[1, 2]]))
    FUSIONS.append(('6.2.1.1', "Le droit de douane dans un petit pays", [[3, 4]]))
    AJOUTS.append(('6.3.1.3', "La courbe en J", 'fin', r"""
L'épisode qui a suivi l'accord du Plaza, présenté plus loin à propos de la coordination des changes, offre l'illustration historique la plus citée de ce décalage. Le déficit commercial des États-Unis avait atteint un record de 122 milliards de dollars en 1985; le dollar a perdu environ 40~\%{} de sa valeur entre 1985 et 1987, mais la balance commerciale n'a commencé à se redresser qu'après ce retournement du change, avec le retard habituel, selon \cite{Frankel2015Plaza}. Les études économétriques confirment que le délai d'ajustement est réel mais que son profil varie d'un pays et d'un produit à l'autre: la revue de la littérature de \cite{BahmaniOskooeeRatha2004}, qui rassemble les tests menés depuis Magee, juge leurs résultats au mieux ambigus, ce qui a conduit les chercheurs à travailler sur des données bilatérales, voire par produit, pour réduire le biais d'agrégation. Sur les échanges bilatéraux des États-Unis, \cite{BahmaniOskooeeRatha2004JEF} ne décèlent aucun profil en J à court terme, mais concluent qu'une dépréciation réelle du dollar améliore la balance commerciale à long terme dans la plupart des cas. La courbe en J relève donc moins d'une loi que d'une possibilité, dont l'ampleur dépend de la monnaie de facturation, de la durée des contrats et de la conjoncture relative.
"""))

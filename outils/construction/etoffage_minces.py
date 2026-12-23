# -*- coding: utf-8 -*-
"""Pages 3.2.3.3, 4.1.3.3, 4.4.1.1, 6.2.1.1 et 6.2.1.2 étoffées (demande de l'auteur, 23 décembre 2026, 9 h 09).

Paragraphes chiffrés et sourcés, trois tableaux, une partie nouvelle en 4.4.1.1. Sources consultées le 23 décembre 2026.
Calculs de 4.1.3.3 : prêt de 200 000 euros à 3.37 % par an, taux mensuel proportionnel i/12, échéances mensuelles, hors assurance.
"""


def ajouter(AJOUTS, SUBSTITUER):
    # ------------------------------------------------------------------ 3.2.3.3 Les plateformes numériques
    p = '3.2.3.3'
    SUBSTITUER.append((p, r"un prix inférieur au coût marginal n'y est pas une preuve de prédation, ce qui complique l'application du droit de la concurrence.",
        r"un prix inférieur au coût marginal n'y est pas une preuve de prédation, ce qui complique l'application du droit de la concurrence. Un exemple en donne l'ordre de grandeur. Supposons qu'un utilisateur coûte 2~euros par mois à la plateforme, qu'il rapporte 0.05~euro à chacun de ses 100~annonceurs et que la marge soit de 1~euro: le prix optimal vaut $2-0{.}05\times 100+1=-2$~euros, et la plateforme aurait même intérêt à payer l'utilisateur, à qui elle offre au moins la gratuité. La gratuité ne signifie pas que le service est sans valeur: d'après les expériences de choix de \cite{BrynjolfssonCollisEggers2019}, l'utilisateur américain médian aurait exigé plus de 17~000~dollars par an pour renoncer aux moteurs de recherche."))
    AJOUTS.append((p, "Basculement, données", 'fin', r"""
La concentration n'est pourtant pas toujours dans l'intérêt des utilisateurs. \cite{FarronatoFongFradkin2024} étudient la fusion des deux principales places de marché américaines de garde de chiens, Rover et DogVacay, la seconde ayant été fermée dans les trois mois. Les utilisateurs de la plateforme conservée ont profité d'un réseau plus grand, mais ceux de la plateforme fermée ont plus souvent quitté le marché, si bien qu'en moyenne les consommateurs ne se trouvent pas nettement mieux avec une seule plateforme qu'avec deux: les plateformes sont aussi des produits différenciés, et la variété a une valeur. La protection des données appelle le même examen. À partir de 4.1~millions d'applications présentes sur le Google Play Store entre 2016 et 2019, \cite{JanssenEtAl2022} établissent que l'application du règlement général sur la protection des données a fait disparaître environ un tiers des applications et réduit de moitié les créations dans les trimestres suivants; à long terme, ils estiment que le surplus des consommateurs s'en trouve réduit d'environ un tiers. Une règle qui protège la vie privée peut donc freiner l'entrée de nouveaux concurrents, coût que le législateur doit mettre en balance avec ses bénéfices.
"""))
    SUBSTITUER.append((p, r"ont bouleversé des marchés traditionnels très réglementés.",
        r"ont bouleversé des marchés traditionnels très réglementés. Dans l'Union européenne, les voyageurs ont passé 854.1~millions de nuitées en 2024 dans des hébergements de courte durée réservés sur des plateformes comme Airbnb, Booking ou Expedia, soit 18.8~\%{} de plus qu'en 2023, selon \cite{Eurostat2025Nuitees}, puis 951.6~millions en 2025, selon \cite{Eunews2026Nuitees}; à elle seule, la ville de Paris en a compté 23.5~millions en 2024, d'après \cite{Eurostat2025Villes}."))
    AJOUTS.append((p, "Algorithmes de prix et régulation", 'fin', r"""
Les sanctions ont changé d'échelle en 2026. Au titre du règlement sur les marchés numériques, la Commission a infligé à Google, le 23~juillet, deux amendes d'un total de 890~millions d'euros, pour avoir favorisé ses propres services dans son moteur de recherche et empêché les développeurs d'orienter les utilisateurs de Google Play vers des offres moins chères; le 8~décembre, elle a ajouté à la liste des contrôleurs d'accès les services d'informatique en nuage d'Amazon et de Microsoft, comme le récapitule \cite{ToutelEurope2026DMA}. Au titre du règlement sur les services numériques, elle a sanctionné X, Temu et AliExpress, puis, le 17~décembre, TikTok: la \cite{CE2026TikTok} lui reproche d'avoir négligé les effets de sa conception addictive sur les mineurs et les adultes vulnérables. Ces montants restent loin des plafonds, fixés à 10~\%{} du chiffre d'affaires mondial pour le premier règlement, et à 20~\%{} en cas de récidive, contre 6~\%{} pour le second. Pour dissuader, une amende doit, une fois multipliée par la probabilité d'être sanctionné, dépasser le gain tiré de l'infraction: élevée mais tardive, elle pèse moins que l'obligation de modifier le service, que la Commission a aussi imposée à TikTok.

\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lllr}
\hline
\textbf{Entreprise}&\textbf{Règlement}&\textbf{Date}&\textbf{Amende}\\\hline
Apple&Marchés numériques&23 avril 2025&500\\
Meta&Marchés numériques&23 avril 2025&200\\
X&Services numériques&5 décembre 2025&120\\
Temu&Services numériques&28 mai 2026&200\\
AliExpress&Services numériques&20 juillet 2026&550\\
Google&Marchés numériques&23 juillet 2026&890\\
TikTok&Services numériques&17 décembre 2026&1~910\\\hline
\end{tabular}}
\caption{Amendes infligées aux grandes plateformes au titre des deux règlements européens, en millions d'euros. Source: \cite{ToutelEurope2026DMA}}
\end{table}
"""))
    SUBSTITUER.append((p, r"et ses premières sanctions ont été prononcées le 23 avril 2025, d'après la \cite{CommissionDMA2025}.",
        r"et ses premières sanctions ont été prononcées le 23 avril 2025, d'après la \cite{CommissionDMA2025}; la plus forte amende, 1.91~milliard d'euros contre TikTok, a été infligée le 17~décembre~2026 au titre du règlement sur les services numériques, selon la \cite{CE2026TikTok}."))

    # ------------------------------------------------------------------ 4.1.3.3 Les crédits indivis
    p = '4.1.3.3'
    AJOUTS.append((p, "Tableau d’amortissement pour un emprunt à amortissement constant", ('avant', r"\begin{exercice}\label{amor-const-exo}"), r"""
Cette décroissance a une conséquence pratique: c'est la première échéance, la plus lourde, qui décide si le prêt est accessible. Prenons un emprunt de 200~000~euros sur vingt ans, remboursé chaque mois au taux de 3.37~\%, moyenne des nouveaux crédits à l'habitat en octobre 2026 selon la \cite{BDF2026CreditsOct}. Avec un amortissement constant, l'emprunteur rembourse 833~euros de capital par mois; la première mensualité, intérêts compris, atteint 1~395~euros et la dernière 836~euros. Or le \cite{HCSF2026Credit} limite la charge d'emprunt à 35~\%{} des revenus: hors assurance, il faut donc gagner au moins 3~986~euros par mois pour obtenir ce prêt, contre 3~276~euros si la mensualité est constante. L'emprunteur qui choisit l'amortissement constant paie moins d'intérêts, mais il doit disposer dès le départ de revenus supérieurs de plus d'un cinquième.
"""))
    AJOUTS.append((p, "Tableau d’amortissement pour un emprunt à annuités constantes", ('avant', r"\begin{debat}"), r"""
La durée pèse davantage encore que la formule de remboursement. Le tableau suivant compare trois durées pour le même emprunt de 200~000~euros au taux de 3.37~\%. Passer de quinze à vingt-cinq ans abaisse la mensualité constante de 1~417 à 987~euros, soit 30~\%{} de moins, mais porte les intérêts de 55~066 à 96~207~euros, soit 75~\%{} de plus. Sur vingt-cinq ans, les intérêts absorbent 57~\%{} de la première mensualité, et ce n'est qu'au cours de la cinquième année que la part du capital l'emporte. Les ménages acceptent ce coût, parce que leur mensualité les contraint plus que le coût total: d'après l'\cite{ACPR2026Habitat}, les crédits à l'habitat accordés en France en 2025 s'élevaient en moyenne à 193~948~euros sur 22.4~ans, pour un taux d'effort moyen de 30.4~\%, et 99.6~\%{} de la production était à taux fixe.

\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrrrr}
\hline
&\multicolumn{2}{c}{\textbf{Mensualités constantes}}&\multicolumn{2}{c}{\textbf{Amortissement constant}}\\\cline{2-5}
\textbf{Durée}&\textbf{Mensualité}&\textbf{Intérêts}&\textbf{1\up{re} mensualité}&\textbf{Intérêts}\\\hline
15 ans&1~417&55~066&1~673&50~831\\
20 ans&1~147&75~185&1~395&67~681\\
25 ans&987&96~207&1~228&84~531\\\hline
\end{tabular}}
\caption{Coût d'un emprunt de 200~000~euros au taux de 3.37~\%{} selon la durée et la formule de remboursement, en euros, hors assurance et frais}
\end{table}

Le taux affiché ne mesure pas tout le coût du crédit. Un taux annuel de 3.37~\%{} correspond à un taux mensuel proportionnel de $3{.}37/12\approx 0{.}281$~\%{} et, les intérêts étant payés chaque mois, à un taux effectif de $(1+0{.}0337/12)^{12}-1\approx 3{.}42$~\%. S'y ajoutent les frais de dossier, de garantie et d'assurance: le \textbf{taux annuel effectif global} (TAEG) réunit ces coûts et permet de comparer les offres. Il sert aussi à plafonner le prix du crédit, puisqu'un prêt est \textbf{usuraire} lorsque son TAEG dépasse de plus d'un tiers le taux effectif moyen pratiqué par les banques au trimestre précédent. Pour les prêts immobiliers à taux fixe de vingt ans et plus, ce taux moyen s'établissait à 4.05~\%{} au troisième trimestre 2026, d'où un plafond de 5.40~\%{} depuis le 1\up{er}~octobre, selon la \cite{BDF2026Usure}. Ce prix maximal, dont les effets sont étudiés dans la section consacrée au contrôle des prix, protège les emprunteurs, mais il peut en exclure certains lorsque les taux montent vite, car il ne suit le marché qu'avec un trimestre de retard.
"""))
    SUBSTITUER.append((p, r"prêts pour lesquels l'État a accordé un différé de remboursement de dix-huit à vingt-quatre mois avant que celles-ci ne soient sommées de commencer à rembourser leur prêt, comme le rappelle \cite{BPI2024}.",
        r"prêts assortis d'un différé d'un an, qui pouvait être prolongé d'un an, comme le rappelle \cite{BPI2024}. L'enjeu était considérable: d'après la \cite{CourComptes2023Aides}, 143~milliards d'euros de prêts ont été garantis, dont 94.7~milliards restaient à rembourser à la fin de 2022."))
    SUBSTITUER.append((p, r"Par suite, imaginons que vous ayez contracté",
        r"""À l'inverse du différé, l'emprunteur peut rembourser plus tôt que prévu. L'article~R.~313-25 du code de la consommation, que commente le \cite{CongresNotaires2019IRA}, plafonne l'indemnité due à la banque: elle ne peut dépasser ni un semestre d'intérêts sur le capital remboursé, au taux moyen du prêt, ni 3~\%{} du capital restant dû. Reprenons le prêt de 200~000~euros sur vingt ans, au taux de 3.37~\%{} et à mensualités constantes. Après huit ans, il reste 135~651~euros à rembourser; l'indemnité est au plus de $135\,651\times 0{.}0337/2\approx 2\,286$~euros, puisque le second plafond, 4~070~euros, est plus élevé. Si les taux sont tombés à 2.87~\%, renégocier les douze années restantes ramène la mensualité de 1~147 à 1~115~euros et économise 4~602~euros: l'opération rapporte environ 2~300~euros, avant frais de dossier et de garantie. L'emprunteur à taux fixe détient ainsi une option: il garde son taux si les taux montent et renégocie s'ils baissent, risque que la banque doit couvrir et qu'elle fait payer dans le taux.

Imaginons enfin que vous ayez contracté"""))
    SUBSTITUER.append((p, r"ce qui protège les ménages lors des hausses de taux mais réduit les possibilités de renégociation.",
        r"ce qui protège les ménages lors des hausses de taux; lorsque les taux baissent, l'indemnité de remboursement anticipé, plafonnée à un semestre d'intérêts, leur laisse la possibilité de renégocier. Le taux annuel effectif global, qui ajoute aux intérêts les frais et l'assurance, permet de comparer les offres et ne peut dépasser le taux de l'usure, 5.40~\%{} au quatrième trimestre 2026 pour les prêts à taux fixe de vingt ans et plus, selon la \cite{BDF2026Usure}."))

    # Lissage de prêts : proposition démontrée (demande de l'auteur, 23 décembre 2026, 10 h 42)
    SUBSTITUER.append((p, r"Comment cette opération peut-elle s'envisager? On considère un prêt principal:",
        r"Comment cette opération peut-elle s'envisager? Les prêts secondaires gardent leur échéancier; c'est le prêt principal qui s'adapte, avec des annuités plus faibles tant que les prêts secondaires sont en cours et plus fortes ensuite, si bien que la somme versée chaque année reste la même. On considère donc un prêt principal:"))
    SUBSTITUER.append((p, LISSAGE_ANCIEN, LISSAGE))
    SUBSTITUER.append((p, r"Par suite, l'annuité constante $a^*$ sur $n_0:=25$~ans", r"Par suite, d'après la proposition précédente, l'annuité constante $a^*$ sur $n_0:=25$~ans"))

    # ------------------------------------------------------------------ 4.4.1.1 Blockchain publique, blockchain privée
    p = '4.4.1.1'
    AJOUTS.append((p, "Le cas des", ('avant', '\\begin{focus}'), r"""
Les expériences menées depuis une dizaine d'années donnent la mesure des gains et des limites. Lors d'un essai mené avec IBM sur des mangues, Walmart a ramené de sept jours à 2.2~secondes le temps nécessaire pour retrouver l'origine d'un produit, rapporte \cite{Kamath2018}: la consultation du registre partagé remplace les appels successifs à chaque intermédiaire. Mais un registre de consortium ne vaut que par ses participants. TradeLens, la plateforme lancée en 2018 par IBM et l'armateur Maersk pour numériser le transport maritime, a été arrêtée au premier trimestre 2023, faute d'une adhésion suffisante du secteur, comme le relate \cite{Register2022TradeLens}: on retrouve les effets de réseau propres aux plateformes, une infrastructure techniquement viable n'étant pas rentable sans masse critique. La technique elle-même déçoit parfois. En novembre 2022, la Bourse australienne a interrompu le remplacement de son système de règlement par un registre distribué et passé en perte jusqu'à 255~millions de dollars australiens; l'audit commandé à Accenture, que résume \cite{Register2022ASX}, relevait que cette architecture allongeait les délais de traitement.
"""))
    SUBSTITUER.append((p, r"Mais d’ailleurs, comment s’opère en pratique ce processus de validation des échanges?", r""))

    # ------------------------------------------------------------------ 6.2.1.1 Les instruments de la protection
    p = '6.2.1.1'
    SUBSTITUER.append((p, r"les droits spécifiques s'alourdissent en termes relatifs quand les prix baissent, ",
        r"les droits spécifiques s'alourdissent en termes relatifs quand les prix baissent -- un droit de 2~dollars par quintal équivaut à 10~\%{} si le quintal vaut 20~dollars, à 20~\%{} s'il n'en vaut plus que 10 --, "))
    SUBSTITUER.append((p, r"les subventions à la production ou à l'exportation. Les restrictions",
        r"les subventions à la production ou à l'exportation. \cite{KeeNicitaOlarreaga2006}, qui convertissent ces barrières en équivalents tarifaires pour 91~pays, estiment qu'elles représentent en moyenne plus de 70~\%{} de la protection mondiale: un pays aux droits de douane faibles peut donc rester très protégé. Les restrictions"))
    SUBSTITUER.append((p, r"que la protection soit politiquement attrayante malgré son inefficacité.",
        r"que la protection soit politiquement attrayante malgré son inefficacité. \cite{Irwin2010Tarifs} a mesuré ce coût pour les États-Unis sur près d'un siècle, de 1859 à 1961. La perte croissant avec le carré du droit, un tarif dispersé coûte plus cher qu'un tarif uniforme de même moyenne: le droit moyen sous-estime d'environ 75~\%{} le droit uniforme qui aurait causé la même perte. Celle-ci atteignait environ 1~\%{} du PIB au lendemain de la guerre de Sécession et moins de 0.1~\%{} au début des années 1960; en moyenne, chaque dollar de recettes douanières a coûté 40~cents de bien-être, un peu plus que le coût estimé d'un impôt ordinaire."))
    SUBSTITUER.append((p, r"fixaient effectivement des droits plus élevés sur les biens dont l'offre étrangère était peu élastique.",
        r"fixaient effectivement des droits plus élevés sur les biens dont l'offre étrangère était peu élastique, l'écart atteignant 9~points de pourcentage avec les biens dont l'offre est élastique."))
    SUBSTITUER.append((p, r"les rentes du contingent ont été transférées à l'étranger.",
        r"les rentes du contingent ont été transférées à l'étranger. L'attribution administrative des licences ajoute sa propre inefficacité: lorsque les quotas textiles ont été supprimés, en 2005, \cite{KhandelwalSchottWei2013} constatent que la hausse des exportations chinoises et la baisse de leurs prix sont venues de l'arrivée de nouveaux exportateurs, signe que les licences n'allaient pas aux entreprises les plus productives; la fin de cette mauvaise répartition explique près des trois quarts du gain de productivité."))

    # ------------------------------------------------------------------ 6.2.1.2 Les arguments en faveur de la protection
    p = '6.2.1.2'
    SUBSTITUER.append((p, r"que des subventions ciblées corrigent mieux.",
        r"que des subventions ciblées corrigent mieux. Encore faut-il que ces effets externes restent dans le pays qui protège. Sur sept générations de mémoires vives produites de 1974 à 1992, \cite{IrwinKlenow1994} estiment que le coût unitaire baisse d'environ 20~\%{} à chaque doublement de la production cumulée, qu'une entreprise apprend trois fois plus de sa propre production que de celle d'une autre, et que l'apprentissage se transmet autant d'un pays à l'autre qu'au sein d'un même pays: la protection nationale profite alors aussi aux concurrents étrangers."))
    SUBSTITUER.append((p, r"a duré dix-sept ans avant une trêve conclue en 2021.",
        r"a duré dix-sept ans avant une trêve conclue en 2021 pour cinq ans, que l'Union a prolongée en juillet 2026, rapporte \cite{MLex2026Airbus}."))
    SUBSTITUER.append((p, r"et où les États-Unis, la Chine et l'Union européenne rivalisent de subventions.",
        r"et où les États-Unis, la Chine et l'Union européenne rivalisent de subventions. La construction navale chinoise donne la mesure de leurs effets: selon \cite{Kalouptsidi2017}, les aides ont réduit de 13 à 20~\%{} les coûts des chantiers entre 2006 et 2012, et la part de marché de la Chine est passée de 25 à 50~\%, surtout aux dépens du Japon, sans gain notable pour les acheteurs de navires."))
    SUBSTITUER.append((p, r"Adam Smith lui-même justifiait les lois de navigation anglaises en estimant que la défense importe davantage que l'opulence.",
        r"\cite{Smith1776} justifiait déjà les lois de navigation anglaises en estimant que la défense importe davantage que l'opulence."))
    SUBSTITUER.append((p, r"que l'Union européenne a formalisée en 2023 dans une stratégie de sécurité économique.",
        r"que l'Union européenne a formalisée en 2023 dans une stratégie de sécurité économique et traduite en objectifs chiffrés: d'ici à 2030, la part d'un seul pays tiers dans l'approvisionnement de chaque matière première stratégique ne doit pas dépasser 65~\%, objectif présenté dans la section consacrée aux chaînes de valeur."))
    SUBSTITUER.append((p, r"et 35.3~\%{} pour SAIC, selon le degré de subvention constaté pour chaque constructeur.",
        r"et 35.3~\%{} pour SAIC, selon le degré de subvention constaté pour chaque constructeur, comme le détaille la \cite{CE2024VE}."))
    # 6.2.2.1 : même trêve, tenue à jour
    SUBSTITUER.append(('6.2.2.1', r"une trêve suspendant ces droits pour cinq ans.", r"une trêve suspendant ces droits pour cinq ans, que l'Union a prolongée en juillet 2026."))


NOUVELLE = r"""
\cite{CataliniGans2020} proposent une grille d'analyse simple: la \emph{blockchain} agit sur deux coûts. Le premier est le \textbf{coût de vérification}: le registre permet de contrôler, presque sans frais, l'existence et les attributs d'une transaction passée, sans payer un tiers de confiance comme un notaire, une chambre de compensation ou un auditeur. Le second est le \textbf{coût de mise en réseau}: un registre public, parce qu'il rémunère en jetons ceux qui l'exploitent et le sécurisent, peut lancer et faire fonctionner une place de marché sans donner de pouvoir de marché à un opérateur. Une \emph{blockchain} privée ne réduit que le premier: ses membres vérifient plus vite, mais dépendent toujours du consortium, qui fixe les règles d'accès. Une \emph{blockchain} publique agit sur les deux, au prix de nouvelles inefficacités, puisque la décentralisation oblige à dupliquer le registre et à payer les validateurs. Dans les deux cas, la vérification ne porte que sur ce qui est inscrit: le registre prouve qu'une information n'a pas été modifiée, non qu'elle était exacte au départ, si bien que la traçabilité d'un aliment dépend encore de l'honnêteté de celui qui saisit la donnée.

Le choix dépend donc de la confiance qui règne entre les participants, comme le résume le tableau suivant. Lorsqu'une organisation reconnue de tous peut tenir le registre, une base de données classique reste la solution la moins coûteuse: les écritures ne sont pas dupliquées et une erreur se corrige facilement. Un consortium a un intérêt lorsque plusieurs entreprises doivent partager des données sans en confier la garde à l'une d'elles; mais une entente entre ces validateurs peu nombreux suffirait à réécrire le registre. Un registre public se justifie lorsque les participants ne se connaissent pas et n'acceptent aucune autorité commune. La sécurité tient alors au nombre des validateurs et au coût des validations, ce qui limite le débit: \cite{Kim2018} rappellent que Bitcoin ne valide que sept transactions par seconde, contre 1~700 pour le réseau Visa, système centralisé.

\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{llll}
\hline
&\textbf{Base de données}&\textbf{\emph{Blockchain} privée}&\textbf{\emph{Blockchain} publique}\\\hline
Validation&Un opérateur&Membres identifiés&Toute personne\\
Lecture&Sur autorisation&Réservée aux membres&Libre\\
Cryptomonnaie&Inutile&Facultative&Nécessaire\\
Correction&Facile&Par accord des membres&Presque impossible\\
Exemple&Réseau Visa&TradeLens (2018-2023)&Bitcoin\\\hline
\end{tabular}}
\caption{Trois façons de tenir un registre}
\end{table}

Le droit a accompagné ces usages sans trancher entre les deux modèles. En France, l'ordonnance n\up{o}~2017-1674 du 8~décembre~2017 autorise l'inscription de titres financiers dans un \og dispositif d'enregistrement électronique partagé\fg{}, périphrase qui désigne la \emph{blockchain} sans la nommer: selon le commentaire de \cite{CMS2017DEEP}, cette inscription tient lieu d'inscription en compte. Le texte ne vise que les titres qui ne sont pas négociés sur une plateforme de négociation, comme les actions des sociétés non cotées, et c'est l'émetteur qui choisit cette solution. Pour les titres négociés, le règlement (UE) 2022/858 de l'\cite{UE2022DLT} a ouvert un régime pilote, qui permet à des infrastructures de marché d'expérimenter les registres distribués en dérogeant à certaines règles. Quel que soit le modèle retenu, la valeur juridique et économique du registre dépend de la fiabilité de la validation: comment s'opère-t-elle en pratique?
"""


def partie_nouvelle(pages):
    """4.4.1.1 : troisième partie ; « À retenir » passe après elle."""
    P = pages['4.4.1.1']['parties']
    derniere = P[-1]
    i = derniere[1].index('\\begin{retenir}')
    j = derniere[1].index('\\end{retenir}') + len('\\end{retenir}')
    retenir = derniere[1][i:j]
    derniere[1] = derniere[1][:i].rstrip()
    if derniere[1].endswith('\\medskip'):
        derniere[1] = derniere[1][:-len('\\medskip')].rstrip()
    derniere[1] += '\n'
    fin = "\\end{retenir}"
    ajout = (" \\cite{CataliniGans2020} montrent que le registre réduit le coût de vérification et, lorsqu'il est public, le coût de mise en réseau; "
             "une base de données classique reste préférable lorsqu'un opérateur est reconnu de tous, comme le suggèrent l'arrêt de TradeLens et l'échec de la Bourse australienne en 2022.")
    retenir = retenir[:-len(fin)].rstrip() + ajout + '\n' + fin
    P.append(["Choisir un registre: vérification, confiance et coûts", '\n' + NOUVELLE.strip() + '\n\n' + retenir + '\n'])


LISSAGE_ANCIEN = r"""Alors l'annuité constante (ou lissée) $a^*$ pour le prêt principal ainsi que les prêts secondaires sur toute la durée du prêt principal vérifie, comme l'indique \cite{Mazza2024}:
$$a^*:=\frac{1}{1-(1+i_0)^{-n_0}}\left(i_0E+\dsum{k=1}{N}a_k(1+i_0)^{-d_k}\left(1-(1+i_0)^{-n_k}\right)\right)$$"""

LISSAGE = r"""La proposition suivante, dont \cite{Mazza2024} donne la formule, détermine l'annuité constante, dite \textbf{lissée}, qui rembourse l'ensemble.

\begin{proposition}[Lissage de prêts]
Un prêt principal de montant $E$, au taux annuel $i_0>0$, est remboursé en $n_0$~années par des versements en fin d'année. S'y ajoutent $N$~prêts secondaires: pour tout entier $k$ compris entre 1 et $N$, le $k$-ème est remboursé par $n_k$~annuités égales à $a_k$, versées à la fin des années $d_k+1$ à $d_k+n_k$, avec $d_k+n_k\leqslant n_0$. Il existe alors une unique somme constante $a^*$ qui, versée à la fin de chacune des $n_0$~années, paie toutes les annuités secondaires à leur échéance et rembourse exactement le prêt principal au terme de ces $n_0$~années. Elle vaut:
$$a^*=\frac{i_0E+\displaystyle\sum_{k=1}^{N}a_k(1+i_0)^{-d_k}\left(1-(1+i_0)^{-n_k}\right)}{1-(1+i_0)^{-n_0}}$$
\end{proposition}
\begin{proof}
Commençons par déterminer ce que reçoit le prêt principal. Soit $a^*$ une somme versée à la fin de chaque année. Pour tout entier $t$ compris entre 1 et $n_0$, notons $s_t$ le total des annuités secondaires dues à la fin de l'année $t$. Le $k$-ème prêt secondaire y contribue pour $a_k$ si $d_k+1\leqslant t\leqslant d_k+n_k$, et pour zéro sinon. En notant $\mathbf{1}_{k,t}$ le nombre qui vaut 1 dans le premier cas et 0 dans le second, on a donc:
$$s_t=\sum_{k=1}^{N}a_k\,\mathbf{1}_{k,t}$$
Une fois ces annuités payées, il reste $a^*-s_t$ pour le prêt principal.

Suivons alors le capital restant dû du prêt principal. Notons $V_t$ sa valeur au début de l'année $t$, avec $V_1=E$, et $V_{n_0+1}$ sa valeur après le dernier versement. Au cours de l'année $t$, ce capital s'accroît des intérêts au taux $i_0$, puis diminue du versement reçu:
$$V_{t+1}=(1+i_0)V_t-(a^*-s_t)$$
Divisons les deux membres par $(1+i_0)^{t}$, qui n'est pas nul, et regroupons les capitaux à gauche:
$$\frac{V_{t+1}}{(1+i_0)^{t}}-\frac{V_t}{(1+i_0)^{t-1}}=-(a^*-s_t)(1+i_0)^{-t}$$
Additionnons ces égalités pour $t$ allant de 1 à $n_0$. À gauche, chaque terme intermédiaire apparaît une fois avec le signe plus et une fois avec le signe moins: seuls subsistent le dernier et le premier, qui vaut $V_1=E$. On obtient:
$$\frac{V_{n_0+1}}{(1+i_0)^{n_0}}-E=-\sum_{t=1}^{n_0}(a^*-s_t)(1+i_0)^{-t}$$
Le prêt principal est exactement remboursé si et seulement si $V_{n_0+1}=0$, c'est-à-dire si et seulement si:
$$E=a^*\sum_{t=1}^{n_0}(1+i_0)^{-t}-\sum_{t=1}^{n_0}s_t(1+i_0)^{-t}$$
Le montant emprunté doit donc être égal à la valeur actuelle, au taux $i_0$, des versements que reçoit le prêt principal.

Calculons maintenant ces deux sommes. Pour tous entiers $d\geqslant 0$ et $n\geqslant 1$, la somme des termes d'une suite géométrique de raison $(1+i_0)^{-1}$, différente de 1 puisque $i_0>0$, donne:
$$\begin{aligned}
\sum_{t=d+1}^{d+n}(1+i_0)^{-t}&=(1+i_0)^{-d-1}\,\frac{1-(1+i_0)^{-n}}{1-(1+i_0)^{-1}}\\
&=(1+i_0)^{-d}\,\frac{1-(1+i_0)^{-n}}{i_0}
\end{aligned}$$
La seconde égalité vient de ce que $(1+i_0)\left(1-(1+i_0)^{-1}\right)=i_0$. Avec $d=0$ et $n=n_0$, on obtient la première somme, $\frac{1-(1+i_0)^{-n_0}}{i_0}$. Pour la seconde, remplaçons $s_t$ par son expression et intervertissons les deux sommes, ce qui est permis puisqu'elles sont finies. Comme $d_k+n_k\leqslant n_0$, toutes les échéances du $k$-ème prêt secondaire tombent entre les années 1 et $n_0$, et aucune n'est oubliée:
$$\begin{aligned}
\sum_{t=1}^{n_0}s_t(1+i_0)^{-t}
&=\sum_{k=1}^{N}\;\sum_{t=d_k+1}^{d_k+n_k}a_k(1+i_0)^{-t}\\
&=\sum_{k=1}^{N}\frac{a_k}{(1+i_0)^{d_k}}\,\frac{1-(1+i_0)^{-n_k}}{i_0}
\end{aligned}$$

Il reste à conclure. Reportons ces deux résultats dans la condition de remboursement, puis multiplions les deux membres par $i_0$, qui n'est pas nul. Le prêt principal est exactement remboursé si et seulement si:
$$\begin{aligned}
&a^*\left(1-(1+i_0)^{-n_0}\right)\\
&\quad=i_0E+\sum_{k=1}^{N}a_k(1+i_0)^{-d_k}\left(1-(1+i_0)^{-n_k}\right)
\end{aligned}$$
Comme $i_0>0$ et $n_0\geqslant 1$, on a $(1+i_0)^{-n_0}<1$: le facteur $1-(1+i_0)^{-n_0}$ est strictement positif. Cette équation du premier degré en $a^*$ admet donc une solution et une seule, que l'on obtient en divisant par ce facteur: c'est la formule annoncée.
\end{proof}

La formule se lit mieux si l'on fait apparaître l'annuité $a_0=\frac{i_0E}{1-(1+i_0)^{-n_0}}$ du prêt principal remboursé seul:
$$a^*=a_0+\sum_{k=1}^{N}a_k\,(1+i_0)^{-d_k}\,\frac{1-(1+i_0)^{-n_k}}{1-(1+i_0)^{-n_0}}$$
Chaque annuité secondaire s'ajoute à $a_0$, pondérée par un coefficient au plus égal à 1, d'autant plus faible que le prêt secondaire est court et commence tard. Ce coefficient dépend du taux du prêt principal, et non de celui du prêt secondaire, parce que c'est le prêt principal qui supporte l'étalement. Prenons 200~000~euros empruntés sur vingt ans à 3.37~\%, taux moyen relevé par la \cite{BDF2026CreditsOct}, et remboursés par annuités: seul, ce prêt coûte 13~907~euros par an. Avec un prêt secondaire de 3~000~euros par an pendant huit ans, l'annuité lissée s'élève à 15~349~euros. L'emprunteur paie donc 1~442~euros de plus chaque année pendant vingt ans, au lieu de 3~000~euros pendant huit ans, et verse au total 4~835~euros de plus que sans lissage, car il rembourse plus lentement le prêt principal. Enfin, l'opération n'est réalisable que si $a^*\geqslant s_t$ chaque année, $s_t$ désignant le total des annuités secondaires dues: sinon, le prêt principal devrait recevoir un versement négatif, c'est-à-dire financer lui-même les autres prêts."""

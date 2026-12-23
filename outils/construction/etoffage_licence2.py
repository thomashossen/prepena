# -*- coding: utf-8 -*-
"""Suite des notions de licence absentes du cours (demande de l'auteur, 23 décembre 2026, 14 h 48).

Page nouvelle 1.4.2.9 (récurrences d'ordre deux, programmation dynamique, chaînes de Markov) ; parties nouvelles : publicité et biens
durables (3.4.2.1), évaluation des biens sans prix (3.3.1.2), racines budgétaires de l'inflation (5.1.4.3), facteurs spécifiques (6.1.2.2).
Sources consultées le 23 décembre 2026."""

BIB = {
    'DorfmanSteiner1954': {'type': 'article', 'author': 'Dorfman, Robert and Steiner, Peter O.', 'year': '1954', 'title': 'Optimal Advertising and Optimal Quality',
        'journal': 'The American Economic Review', 'volume': '44', 'number': '5', 'pages': '826--836',
        'note': '\\url{https://econbiz.de/Record/optimal-advertising-and-optimal-quality-dorfman-robert/10002084549}'},
    'Coase1972': {'type': 'article', 'author': 'Coase, Ronald H.', 'year': '1972', 'title': 'Durability and Monopoly',
        'journal': 'The Journal of Law and Economics', 'volume': '15', 'number': '1', 'pages': '143--149', 'doi': '10.1086/466731'},
    'SethuramanTellisBriesch2011': {'type': 'article', 'author': 'Sethuraman, Raj and Tellis, Gerard J. and Briesch, Richard A.', 'year': '2011',
        'title': 'How Well Does Advertising Work? Generalizations from Meta-Analysis of Brand Advertising Elasticities',
        'journal': 'Journal of Marketing Research', 'volume': '48', 'number': '3', 'pages': '457--471',
        'note': '\\url{https://econbiz.de/Record/how-well-does-advertising-work-generalizations-from-meta-analysis-of-brand-advertising-elasticities-sethuraman-raj/10009161369}'},
    'ChevalierGoolsbee2009': {'type': 'article', 'author': 'Chevalier, Judith and Goolsbee, Austan', 'year': '2009',
        'title': 'Are Durable Goods Consumers Forward-Looking? Evidence from College Textbooks', 'journal': 'The Quarterly Journal of Economics',
        'volume': '124', 'number': '4', 'pages': '1853--1884', 'doi': '10.1162/qjec.2009.124.4.1853'},
    'Mussa1974': {'type': 'article', 'author': 'Mussa, Michael', 'year': '1974',
        'title': 'Tariffs and the Distribution of Income: The Importance of Factor Specificity, Substitutability, and Intensity in the Short and Long Run',
        'journal': 'Journal of Political Economy', 'volume': '82', 'number': '6', 'pages': '1191--1203',
        'note': '\\url{https://econbiz.de/Record/tariffs-and-the-distribution-of-income-the-importance-of-factor-specificity-substitutability-and-intensity-in-the-short-and-long-run-mussa-michael/10002561761}'},
    'Kovak2013': {'type': 'article', 'author': 'Kovak, Brian K.', 'year': '2013', 'title': 'Regional Effects of Trade Reform: What Is the Correct Measure of Liberalization?',
        'journal': 'American Economic Review', 'volume': '103', 'number': '5', 'pages': '1960--1976', 'doi': '10.1257/aer.103.5.1960'},
    'Cagan1956': {'type': 'incollection', 'author': 'Cagan, Phillip', 'year': '1956', 'title': 'The Monetary Dynamics of Hyperinflation',
        'booktitle': 'Studies in the Quantity Theory of Money', 'editor': 'Friedman, Milton', 'pages': '25--117', 'publisher': 'University of Chicago Press',
        'note': '\\url{https://econbiz.de/Record/the-monetary-dynamics-of-hyperinflation-cagan-phillip/10001977057}'},
    'Sargent1976': {'type': 'techreport', 'author': 'Sargent, Thomas J.', 'year': '1976', 'title': 'The Demand for Money During Hyperinflations Under Rational Expectations: I',
        'institution': 'Federal Reserve Bank of Minneapolis', 'type_rapport': 'Working Paper', 'number': '43', 'note': '\\url{https://www.minneapolisfed.org/research/wp/wp43.pdf}'},
    'Benati2023': {'type': 'techreport', 'author': 'Benati, Luca', 'year': '2023', 'title': 'The Monetary Dynamics of Hyperinflation Reconsidered',
        'institution': 'University of Bern', 'type_rapport': 'Discussion Paper', 'number': '23-05', 'note': '\\url{https://boris.unibe.ch/190802/1/1853479187.pdf}'},
    'Leeper1991': {'type': 'article', 'author': 'Leeper, Eric M.', 'year': '1991', 'title': "Equilibria under `Active' and `Passive' Monetary and Fiscal Policies",
        'journal': 'Journal of Monetary Economics', 'volume': '27', 'number': '1', 'pages': '129--147',
        'note': '\\url{https://econpapers.repec.org/RePEc:eee:moneco:v:27:y:1991:i:1:p:129-147}'},
    'Cochrane2023': {'type': 'book', 'author': 'Cochrane, John H.', 'year': '2023', 'title': 'The Fiscal Theory of the Price Level', 'publisher': 'Princeton University Press',
        'note': '\\url{https://www.johnhcochrane.com/s/fiscal_theory_short_website.pdf}'},
    'BarroBianchi2026': {'type': 'article', 'author': 'Barro, Robert J. and Bianchi, Francesco', 'year': '2026', 'title': 'Fiscal Influences on Inflation in OECD Countries, 2020--2023',
        'journal': 'The Economic Journal', 'volume': '136', 'number': '674', 'pages': '626--654', 'note': '\\url{https://www.nber.org/papers/w31838}'},
    'CarsonEtAl2003': {'type': 'article', 'author': 'Carson, Richard T. and Mitchell, Robert C. and Hanemann, Michael and Kopp, Raymond J. and Presser, Stanley and Ruud, Paul A.',
        'year': '2003', 'title': 'Contingent Valuation and Lost Passive Use: Damages from the Exxon Valdez Oil Spill', 'journal': 'Environmental and Resource Economics',
        'volume': '25', 'number': '3', 'pages': '257--286', 'note': '\\url{https://econweb.ucsd.edu/~rcarson/papers/ExxonERE.pdf}'},
    'Carson2012': {'type': 'article', 'author': 'Carson, Richard T.', 'year': '2012', 'title': "Contingent Valuation: A Practical Alternative When Prices Aren't Available",
        'journal': 'Journal of Economic Perspectives', 'volume': '26', 'number': '4', 'pages': '27--42', 'note': '\\url{https://econweb.ucsd.edu/~rcarson/papers/Carson_JEP12.pdf}'},
    'AbadieDiamondHainmueller2010': {'type': 'article', 'author': 'Abadie, Alberto and Diamond, Alexis and Hainmueller, Jens', 'year': '2010',
        'title': "Synthetic Control Methods for Comparative Case Studies: Estimating the Effect of California's Tobacco Control Program",
        'journal': 'Journal of the American Statistical Association', 'volume': '105', 'number': '490', 'pages': '493--505', 'note': '\\url{https://dspace.mit.edu/handle/1721.1/59447}'},
    'BrockMirman1972': {'type': 'article', 'author': 'Brock, William A. and Mirman, Leonard J.', 'year': '1972', 'title': 'Optimal Economic Growth and Uncertainty: The Discounted Case',
        'journal': 'Journal of Economic Theory', 'volume': '4', 'number': '3', 'pages': '479--513', 'doi': '10.1016/0022-0531(72)90135-4'},
    'INSEE2026Transitions': {'type': 'misc', 'author': '{INSEE}', 'year': '2026', 'title': 'Transitions sur le marché du travail',
        'howpublished': 'Emploi, chômage, revenus du travail, Insee Références, 2 juillet 2026', 'note': '\\url{https://www.insee.fr/fr/statistiques/8733065}'},
    'INSEE2023Transitions': {'type': 'misc', 'author': '{INSEE}', 'year': '2023', 'title': 'Transitions sur le marché du travail',
        'howpublished': 'Emploi, chômage, revenus du travail, Insee Références, édition 2023', 'note': '\\url{https://www.insee.fr/fr/statistiques/7456891}'},
}

# =============================================================================================
# 1.4.2.9 : page nouvelle (greffée en 1.3.2.7, puis déplacée par construire.py, comme 1.4.3.2)
# =============================================================================================
RECURRENCES = r"""
Beaucoup de grandeurs économiques dépendent de leurs deux dernières valeurs: le revenu d'aujourd'hui dépend de la consommation, qui suit le revenu d'hier, et de l'investissement, qui suit sa variation. Une telle grandeur obéit à une \textbf{récurrence linéaire d'ordre deux}, $x_{t+2}=a\,x_{t+1}+b\,x_t+c$, où $a$, $b$ et $c$ sont des constantes, avec $b\neq0$. Si $a+b\neq1$, elle possède un unique point fixe, l'équilibre $x^*=\frac{c}{1-a-b}$, et l'écart à l'équilibre $z_t=x_t-x^*$ vérifie la même relation sans constante. Tout se joue alors dans l'équation caractéristique $r^2=ar+b$, de discriminant $\delta=a^2+4b$.

\begin{proposition}[Récurrences linéaires d'ordre deux]
Soit $(z_t)$ une suite réelle telle que $z_{t+2}=a\,z_{t+1}+b\,z_t$ pour tout entier $t\geq0$, avec $b\neq0$. Il existe deux constantes $A$ et $B$, déterminées par $z_0$ et $z_1$, telles que:
\begin{enumerate}
\item Si $\delta>0$, $z_t=A\,r_1^t+B\,r_2^t$, où $r_1$ et $r_2$ sont les racines de l'équation caractéristique.
\item Si $\delta=0$, $z_t=(A+Bt)\,r^t$, où $r=\frac a2$ est la racine double.
\item Si $\delta<0$, $z_t=\rho^t\left(A\cos\omega t+B\sin\omega t\right)$, avec $\rho=\sqrt{-b}$ et $\omega\in\,]0,\pi[$ défini par $\cos\omega=\frac{a}{2\rho}$: la suite oscille avec une période $\frac{2\pi}{\omega}$.
\end{enumerate}
La suite tend vers 0 quelles que soient ses valeurs initiales si et seulement si $b>-1$ et $|a|<1-b$.
\end{proposition}
\begin{proof}
Les suites qui vérifient la relation forment un espace vectoriel de dimension~2, puisque chacune est déterminée par le choix de $z_0$ et de $z_1$. Il suffit donc d'en trouver deux qui ne soient pas proportionnelles. Or $r^t$ convient si et seulement si $r^{t+2}=ar^{t+1}+br^t$, c'est-à-dire si $r^2=ar+b$.

1. Si $\delta>0$, les deux racines, non nulles car $b\neq0$, donnent deux suites non proportionnelles.

2. Si $\delta=0$, vérifions que $t\,r^t$ convient aussi: $(t+2)r^2-a(t+1)r-bt=t\,(r^2-ar-b)+r\,(2r-a)=0$.

3. Si $\delta<0$, les racines sont complexes conjuguées, de produit $-b=\rho^2$ et de somme $a=2\rho\cos\omega$: elles s'écrivent $\rho e^{i\omega}$ et $\rho e^{-i\omega}$. Les parties réelle et imaginaire de $\rho^te^{i\omega t}$ sont deux solutions réelles non proportionnelles.

\emph{Convergence.} D'après les trois expressions, toutes les solutions tendent vers 0 si et seulement si les deux racines sont de module strictement inférieur à 1. Posons $P(r)=r^2-ar-b$. La condition $|a|<1-b$ signifie que $P(1)>0$ et $P(-1)>0$. Si les racines sont complexes, $P$ est positif partout, donc cette condition est toujours vérifiée, et le module $\sqrt{-b}$ est inférieur à 1 si et seulement si $b>-1$. Si elles sont réelles et de module inférieur à 1, alors $P(1)>0$, $P(-1)>0$, et leur produit $-b$ est inférieur à 1. Réciproquement, si $P(1)>0$ et $P(-1)>0$, les deux racines sont du même côté de 1 et du même côté de $-1$: elles sont toutes deux dans $]-1,1[$, toutes deux supérieures à 1 ou toutes deux inférieures à $-1$. Dans les deux derniers cas leur produit dépasserait 1, ce que $b>-1$ exclut.
\end{proof}

L'application la plus connue est l'oscillateur de \cite{Samuelson1939}. La consommation est une fraction $m$ du revenu de la période précédente, et l'investissement est proportionnel, avec un coefficient $v$, à la variation de la consommation: le revenu vérifie $Y_{t+2}=m(1+v)\,Y_{t+1}-mv\,Y_t+G$, où $G$ est la dépense publique. L'équilibre, $\frac{G}{1-m}$, est celui du multiplicateur keynésien. La condition $|a|<1-b$ s'écrit $m<1$, et la condition $b>-1$ s'écrit $mv<1$: l'économie est stable si l'accélérateur n'est pas trop fort. Avec $m=0.8$ et $v=1$, le discriminant vaut $1.6^2-4\times0.8=-0.64$: le revenu oscille avec une période de 13.6~ans autour de l'équilibre, et l'amplitude est divisée par deux tous les 6.2~ans, puisque $\rho=\sqrt{0.8}\approx0.894$. Deux mécanismes stables, le multiplicateur et l'accélérateur, suffisent donc à engendrer un cycle.

Le module de la plus grande racine mesure la \textbf{persistance} d'un choc: l'écart à l'équilibre est divisé par deux en $\frac{\ln2}{-\ln\rho}$ périodes environ. Plus ce module est proche de 1, plus l'économie est lente à retrouver son équilibre; au-delà de 1, elle s'en éloigne. Dans les modèles à plusieurs variables, les racines deviennent les valeurs propres de la matrice qui fait passer d'une période à la suivante, et la même règle s'applique: le système est stable si toutes sont de module inférieur à 1.
"""

PROGRAMMATION = r"""
Un ménage qui épargne, une entreprise qui investit ou un État qui exploite une ressource prennent une suite de décisions liées: celle d'aujourd'hui détermine les possibilités de demain. Notons $k_t$ l'état du système à la date $t$, $x_t$ la décision prise, $u(k_t,x_t)$ le gain immédiat et $k_{t+1}=g(k_t,x_t)$ l'état suivant. On cherche la suite de décisions qui maximise la somme actualisée $\sum_{t\geq0}\beta^tu(k_t,x_t)$, avec $0<\beta<1$. \cite{Bellman1957} a remplacé ce problème à une infinité de variables par une suite de problèmes à une seule variable: il suffit d'arbitrer à chaque date entre le gain immédiat et la valeur de l'état que l'on laisse.

\begin{proposition}[Principe d'optimalité]
Soit $V$ une fonction bornée qui vérifie, pour tout état $k$, l'\textbf{équation de Bellman}:
\[ V(k)=\max_x\left\{u(k,x)+\beta\,V\left(g(k,x)\right)\right\}. \]
Alors $V(k_0)$ est la valeur maximale du problème partant de l'état $k_0$, et une suite de décisions qui atteint ce maximum à chaque date est optimale.
\end{proposition}
\begin{proof}
Soit une suite quelconque de décisions possibles. L'équation de Bellman donne $V(k_t)\geq u(k_t,x_t)+\beta V(k_{t+1})$ à chaque date. En partant de $V(k_0)$ et en remplaçant successivement $V(k_1)$, $V(k_2)$, etc., on obtient, pour tout entier $T\geq1$:
$$V(k_0)\geq\sum_{t=0}^{T-1}\beta^tu(k_t,x_t)+\beta^TV(k_T)$$
Comme $V$ est bornée, $\beta^TV(k_T)$ tend vers 0 quand $T$ tend vers l'infini: aucune suite de décisions ne rapporte plus que $V(k_0)$. Si la décision atteint le maximum à chaque date, toutes les inégalités sont des égalités, et la somme vaut exactement $V(k_0)$.
\end{proof}

La croissance optimale en donne l'exemple le plus simple, que \cite{BrockMirman1972} ont étendu à une production aléatoire. Un planificateur partage chaque année la production $k_t^\alpha$ entre la consommation $c_t$ et le capital de l'année suivante, entièrement usé en un an.

\begin{proposition}[Croissance optimale avec une utilité logarithmique]
Le planificateur maximise $\sum_{t\geq0}\beta^t\ln c_t$ sous la contrainte $c_t+k_{t+1}=k_t^\alpha$, avec $0<\alpha<1$, $0<\beta<1$ et $k_0>0$ donné. Il épargne chaque année la même fraction $\alpha\beta$ de la production, et le capital converge vers $k^*=(\alpha\beta)^{\frac{1}{1-\alpha}}$.
\end{proposition}
\begin{proof}
Cherchons une solution de la forme $V(k)=A+B\ln k$. Le maximum de $\ln(k^\alpha-k')+\beta(A+B\ln k')$ est atteint lorsque $\frac{1}{k^\alpha-k'}=\frac{\beta B}{k'}$, soit $k'=\frac{\beta B}{1+\beta B}\,k^\alpha$. En reportant cette valeur, le coefficient de $\ln k$ est $\alpha(1+\beta B)$, et il doit être égal à $B$: donc $B=\frac{\alpha}{1-\alpha\beta}$, et $\frac{\beta B}{1+\beta B}=\alpha\beta$. La constante se déduit de l'égalité des autres termes: $(1-\beta)A=\ln(1-\alpha\beta)+\beta B\ln(\alpha\beta)$.

Cette fonction n'étant pas bornée, vérifions directement l'optimalité. Comme $k_{t+1}\leq k_t^\alpha$, le capital reste inférieur au plus grand des nombres 1 et $k_0$, donc $\beta^T\ln k_T$ est majoré par une quantité qui tend vers 0. S'il tend vers 0, la démonstration précédente s'applique. Sinon, il existe $\eta>0$ et une infinité de dates auxquelles $\beta^t\ln k_t<-\eta$; or $\beta^t\ln c_t\leq\alpha\beta^t\ln k_t$, si bien que la somme des utilités vaut $-\infty$, ce qui n'est pas optimal. Enfin, $\ln k_{t+1}=\ln(\alpha\beta)+\alpha\ln k_t$ est une suite arithmético-géométrique de raison $\alpha\in\,]0,1[$, qui converge vers $\frac{\ln(\alpha\beta)}{1-\alpha}=\ln k^*$.
\end{proof}

Avec $\alpha=0.3$ et $\beta=0.96$, le planificateur épargne 28.8~\%{} de la production. Dérivée par rapport à la décision, l'équation de Bellman redonne la condition d'Euler: la dernière unité consommée doit procurer la même satisfaction aujourd'hui que son rendement consommé demain. C'est ainsi que \cite{KydlandPrescott1982} résolvent le modèle des cycles réels, et que l'on étudie la consommation sur le cycle de vie ou l'investissement irréversible. Lorsqu'aucune formule explicite n'existe, on part d'une fonction quelconque et l'on applique plusieurs fois le membre de droite de l'équation: \cite{StokeyLucasPrescott1989} montrent que l'erreur est multipliée par $\beta$ au plus à chaque passage. Avec $\beta=0.96$, elle est divisée par dix en 57~passages.
"""

MARKOV = r"""
Un salarié peut perdre son emploi, un chômeur en retrouver un, une entreprise voir sa note dégradée. Une \textbf{chaîne de Markov} décrit ces passages d'un état à un autre lorsque la probabilité de l'état suivant ne dépend que de l'état présent, et non du chemin qui y a conduit. On note $p_{ij}$ la probabilité de passer de l'état $i$ à l'état $j$ en une période, et $P$ la matrice de ces probabilités, dont chaque ligne a pour somme 1. Si le vecteur ligne $\mu_t$ donne la répartition de la population entre les états à la date $t$, la formule des probabilités totales s'écrit $\mu_{t+1}=\mu_tP$, d'où $\mu_t=\mu_0P^t$. Une répartition $\pi$ qui vérifie $\pi=\pi P$ est \textbf{stationnaire}: des individus changent d'état, mais les proportions ne bougent plus.

\begin{proposition}[Convergence d'une chaîne de Markov]
Soit une chaîne à $n$ états dont toutes les probabilités de passage sont strictement positives, et soit $\varepsilon=n\min_{i,j}p_{ij}$, qui appartient à $]0,1]$. Il existe une unique répartition stationnaire $\pi$, dont toutes les composantes sont strictement positives, et toute répartition initiale $\mu_0$ converge vers elle:
\[ \lVert\mu_t-\pi\rVert\leq(1-\varepsilon)^t\,\lVert\mu_0-\pi\rVert, \]
où $\lVert\cdot\rVert$ est la somme des valeurs absolues des composantes.
\end{proposition}
\begin{proof}
Notons $m=\min p_{ij}$, $J$ la matrice dont tous les coefficients valent 1, et $Q=P-mJ$. Les coefficients de $Q$ sont positifs ou nuls, et chacune de ses lignes a pour somme $1-nm=1-\varepsilon$, donc $0<\varepsilon\leq1$. Soit $\mu$ et $\nu$ deux répartitions. Comme les composantes de $\mu-\nu$ ont une somme nulle, $(\mu-\nu)J=0$, d'où $(\mu-\nu)P=(\mu-\nu)Q$ et:
$$\lVert\mu P-\nu P\rVert\leq\sum_{i,j}|\mu_i-\nu_i|\,q_{ij}=(1-\varepsilon)\lVert\mu-\nu\rVert$$

Appliquée à $\mu_{t+1}$ et $\mu_t$, cette inégalité donne $\lVert\mu_{t+1}-\mu_t\rVert\leq2(1-\varepsilon)^t$: la série de ces écarts converge, donc la suite $(\mu_t)$ aussi. Sa limite $\pi$ est une répartition qui vérifie $\pi=\pi P$. En prenant $\nu=\pi$, on obtient la vitesse annoncée, et deux répartitions stationnaires, dont l'écart serait multiplié par $1-\varepsilon<1$ tout en restant le même, sont égales. Enfin, $\pi_j=\sum_i\pi_ip_{ij}\geq m>0$.
\end{proof}

En France, d'après l'\cite{INSEE2026Transitions}, les personnes de 15 à 64~ans ont connu en 2025 les transitions suivantes d'un trimestre à l'autre:

\begin{center}
\begin{tabular}{lrrr}
\hline
\textbf{En \%} & \textbf{Emploi} & \textbf{Chômage} & \textbf{Inactivité}\\
\hline
Emploi & 95.9 & 1.9 & 2.2\\
Chômage & 26.8 & 51.5 & 21.7\\
Inactivité & 5.5 & 6.2 & 88.3\\
\hline
\end{tabular}
\end{center}

La résolution de $\pi=\pi P$ donne 70.2~\%{} de personnes en emploi, 5.8~\%{} au chômage et 24.0~\%{} d'inactifs, soit un taux de chômage de $\frac{5.8}{70.2+5.8}\approx7.7~\%$ de la population active. Ce taux n'est donc pas une réserve immobile: chaque trimestre, près de la moitié des chômeurs changent de situation. La deuxième valeur propre de la matrice, 0.883, mesure la persistance: après un choc, la moitié de l'écart est résorbée en un an et cinq mois environ.

L'hypothèse de Markov est pourtant fausse dans le détail, et l'écart est instructif. En appliquant quatre fois la matrice, 87.5~\%{} des personnes en emploi le seraient encore un an plus tard. Or l'\cite{INSEE2023Transitions} en comptait 93.1~\%{} en 2022, alors que la probabilité trimestrielle, 95.9~\%, était la même. La population est hétérogène: la plupart des salariés, stables, ne quittent presque jamais l'emploi, tandis qu'une minorité alterne contrats courts et chômage. Le passé compte donc, ce qui conduit à distinguer davantage d'états, par exemple l'emploi durable et l'emploi à durée limitée.

\begin{retenir}
Une récurrence linéaire d'ordre deux se résout par son équation caractéristique: elle converge si les deux racines sont de module inférieur à 1 et oscille lorsqu'elles sont complexes, ce qui permet à \cite{Samuelson1939} d'obtenir un cycle à partir du multiplicateur et de l'accélérateur. La programmation dynamique de \cite{Bellman1957} remplace une suite de décisions par un arbitrage, répété à chaque date, entre le gain immédiat et la valeur de l'état suivant; avec une utilité logarithmique, le taux d'épargne optimal est constant et égal à $\alpha\beta$. Une chaîne de Markov dont toutes les probabilités de passage sont positives converge vers une répartition stationnaire unique: les transitions trimestrielles mesurées par l'\cite{INSEE2026Transitions} conduisent ainsi à un taux de chômage de 7.7~\%{}, entretenu par des entrées et des sorties permanentes.
\end{retenir}
"""

PAGE_1429 = ("Dynamique: récurrences d'ordre deux, programmation dynamique et chaînes de Markov",
             r"""\noindent L'économie étudie des trajectoires autant que des équilibres: le revenu oscille, le capital s'accumule, les salariés passent de l'emploi au chômage. Cette page présente trois outils qui décrivent ces mouvements. Les récurrences d'ordre deux expliquent comment naissent les cycles, la programmation dynamique détermine les meilleures décisions prises l'une après l'autre, et les chaînes de Markov décrivent les passages aléatoires d'un état à un autre.""",
             [("Récurrences linéaires d'ordre deux", RECURRENCES.strip()),
              ("Programmation dynamique", PROGRAMMATION.strip()),
              ("Chaînes de Markov", MARKOV.strip())])

# =============================================================================================
# Parties nouvelles
# =============================================================================================
MONOPOLE = r"""
Le prix n'est pas le seul choix du monopoleur. La publicité, d'abord, déplace la demande qui s'adresse à lui, et il doit décider combien y consacrer. \cite{DorfmanSteiner1954} ont donné la règle qui relie cette dépense à la sensibilité des acheteurs.

\begin{proposition}[Règle de Dorfman et Steiner]
Un monopoleur de coût marginal constant $c$ choisit son prix $p$ et sa dépense de publicité $A$. La demande $D(p,A)$, dérivable, diminue avec $p$ et augmente avec $A$; ses élasticités par rapport au prix et à la publicité sont notées $\varepsilon_p<0$ et $\varepsilon_A>0$. À un optimum intérieur, la part du chiffre d'affaires consacrée à la publicité vaut:
\[ \frac{A}{p\,D(p,A)}=\frac{\varepsilon_A}{|\varepsilon_p|}. \]
\end{proposition}
\begin{proof}
Le profit s'écrit $(p-c)\,D(p,A)-A$. Un euro de publicité supplémentaire doit rapporter un euro de marge, donc $(p-c)\,\frac{\partial D}{\partial A}=1$. En multipliant les deux membres par $\frac{A}{pD}$, on fait apparaître l'élasticité $\varepsilon_A=\frac{A}{D}\frac{\partial D}{\partial A}$:
$$\frac{p-c}{p}\;\varepsilon_A=\frac{A}{pD}$$
La condition relative au prix est celle du monopole ordinaire: le taux de marge $\frac{p-c}{p}$ est égal à $\frac{1}{|\varepsilon_p|}$. En reportant, on obtient la règle annoncée.
\end{proof}

La publicité est donc d'autant plus intense que les acheteurs y réagissent et que la marge est élevée: une entreprise en concurrence parfaite, qui ne gagne rien sur l'unité supplémentaire, n'en ferait pas. \cite{SethuramanTellisBriesch2011} ont rassemblé les estimations publiées entre 1960 et 2008: une hausse de 1~\%{} du budget publicitaire d'une marque augmente ses ventes de 0.12~\%{} à court terme et de 0.24~\%{} à long terme en moyenne. Face à une élasticité-prix de $-3$, la règle recommande alors de dépenser entre 4 et 8~\%{} du chiffre d'affaires.

La durabilité du bien limite au contraire le pouvoir du monopoleur, comme l'a montré \cite{Coase1972}. Celui qui vend des terrains ou des machines se concurrence lui-même: après avoir servi les acheteurs les plus pressés au prix fort, il a intérêt à baisser son prix pour servir les autres. Les premiers le savent, et attendent.

\begin{proposition}[Monopole d'un bien durable]
Un monopoleur vend, sans coût, un bien qui sert pendant deux périodes. Des consommateurs en nombre égal à 1 retirent du bien une valeur $v$ par période d'usage, répartie uniformément entre 0 et 1; tous actualisent la seconde période avec le facteur $\delta\in\,]0,1]$.
\begin{enumerate}
\item S'il loue le bien, ou s'il s'engage à ne pas vendre à la seconde période, son profit vaut $\frac{1+\delta}{4}$.
\item S'il vend sans pouvoir s'engager, il fixe les prix $p_1=\frac{(2+\delta)^2}{2(4+\delta)}$ puis $p_2=\frac{2+\delta}{2(4+\delta)}<p_1$, et son profit n'est plus que $\frac{(2+\delta)^2}{4(4+\delta)}$.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Au loyer $\ell$, les consommateurs tels que $v\geq\ell$ louent le bien: le profit par période, $\ell(1-\ell)$, est maximal en $\ell=\frac12$ et vaut $\frac14$, soit $\frac{1+\delta}{4}$ au total. En s'engageant à ne vendre qu'à la première période, le monopoleur obtient la même chose au prix $\frac{1+\delta}{2}$.

2. Raisonnons à partir de la fin. Si les consommateurs tels que $v\geq w$ ont acheté à la première période, le monopoleur sert à la seconde une demande $w-p$ et fixe $p_2=\frac w2$, ce qui lui rapporte $\frac{w^2}{4}$. Le consommateur de valeur $w$ est indifférent entre acheter tout de suite et attendre: $(1+\delta)w-p_1=\delta(w-p_2)$, donc $p_1=w+\delta p_2=\left(1+\frac\delta2\right)w$. Ceux dont la valeur est plus élevée préfèrent acheter tout de suite, car le gain d'une période d'usage supplémentaire augmente avec $v$. Le profit total s'écrit:
$$\left(1+\frac\delta2\right)w(1-w)+\delta\,\frac{w^2}{4}$$
C'est une fonction strictement concave de $w$, maximale en $w=\frac{2+\delta}{4+\delta}$. On en déduit les deux prix, puis le profit. La différence avec le premier cas, $\frac{1+\delta}{4}-\frac{(2+\delta)^2}{4(4+\delta)}=\frac{\delta}{4(4+\delta)}$, est strictement positive.
\end{proof}

Avec $\delta=0.9$, l'impossibilité de s'engager coûte près de 10~\%{} du profit. La conjecture de Coase va plus loin: si le vendeur peut réviser son prix à tout instant, celui-ci tombe aussitôt au coût marginal, et le monopole perd tout pouvoir. Les entreprises cherchent donc à s'engager, par la location, par des séries limitées ou en renouvelant souvent leurs modèles. Encore faut-il que les acheteurs ne le prévoient pas: sur les manuels universitaires vendus aux États-Unis pendant dix semestres, de 1997 à 2001, \cite{ChevalierGoolsbee2009} montrent que les étudiants anticipent la nouvelle édition, qui ôte toute valeur de revente à l'ancienne, et que les éditeurs ne gagneraient rien à accélérer le rythme.
"""

FACTEURS = r"""
Dans le modèle ricardien, le travail passe sans peine d'un secteur à l'autre, et tous les travailleurs gagnent à l'échange. Le \textbf{modèle à facteurs spécifiques} de \cite{Jones1971} lève cette hypothèse: chaque secteur utilise, outre du travail mobile, un facteur qui ne sert qu'à lui, comme la terre pour l'agriculture ou des machines pour l'industrie. Il détermine alors qui gagne et qui perd lorsque l'ouverture modifie les prix.

\begin{proposition}[Prix et revenus avec des facteurs spécifiques]
Deux secteurs, à rendements constants, emploient chacun un facteur spécifique en quantité fixe et du travail, mobile, en quantité totale fixe. Les marchés sont concurrentiels. On note $\hat z$ la variation relative, en pourcentage, d'une grandeur $z$, $\lambda_i$ la part du secteur $i$ dans l'emploi, $\eta_i>0$ la valeur absolue de l'élasticité de sa demande de travail au salaire réel et $\theta_i\in\,]0,1[$ la part des salaires dans ses coûts. Si le prix du bien~1 augmente légèrement, celui du bien~2 étant constant, le salaire $w$ et les rémunérations $r_1$ et $r_2$ des facteurs spécifiques vérifient:
\[ \begin{aligned}\hat w&=\frac{\lambda_1\eta_1}{\lambda_1\eta_1+\lambda_2\eta_2}\,\hat p_1\\[4pt]\hat r_1&>\hat p_1>\hat w>0>\hat r_2\end{aligned} \]
\end{proposition}
\begin{proof}
Le salaire est le même dans les deux secteurs, puisque le travail est mobile. Dans chacun, la demande de travail ne dépend que du salaire rapporté au prix du bien, car le facteur spécifique est fixe: l'emploi varie de $-\eta_1(\hat w-\hat p_1)$ dans le secteur~1 et de $-\eta_2\hat w$ dans le secteur~2. L'emploi total étant constant, $\lambda_1\eta_1(\hat w-\hat p_1)+\lambda_2\eta_2\hat w=0$, ce qui donne la première formule. Le coefficient étant compris strictement entre 0 et 1, $0<\hat w<\hat p_1$.

Avec des rendements constants et la concurrence, le prix est égal au coût unitaire, dont la variation est la moyenne des variations des rémunérations, pondérée par leurs parts dans les coûts:
$$\begin{aligned}\theta_1\hat w+(1-\theta_1)\,\hat r_1&=\hat p_1\\\theta_2\hat w+(1-\theta_2)\,\hat r_2&=0\end{aligned}$$
Dans la première égalité, $\hat p_1$ est une moyenne de $\hat w$, qui lui est inférieur, et de $\hat r_1$, qui lui est donc supérieur. Dans la seconde, $\hat w>0$ impose $\hat r_2<0$.
\end{proof}

Le propriétaire du facteur spécifique au secteur qui exporte gagne, quels que soient les biens qu'il achète; celui du secteur concurrencé par les importations perd dans tous les cas; le salarié gagne s'il consomme surtout le bien importé et perd sinon. Prenons un secteur exportateur qui occupe 40~\%{} de l'emploi, des élasticités égales et une part des salaires de 60~\%. Une hausse de 10~\%{} du prix du bien exporté augmente les salaires de 4~\%, la rémunération du facteur spécifique exportateur de 19~\%{} et réduit l'autre de 6~\%. Un salarié qui consacre la moitié de son budget à chaque bien voit son pouvoir d'achat baisser de 1~\%.

Ces effets dépendent de l'horizon. \cite{Mussa1974} montre que les facteurs sont spécifiques à court terme, puis mobiles: les intérêts s'opposent d'abord entre secteurs, patrons et salariés d'une même branche réclamant ensemble une protection, puis entre facteurs, comme dans le modèle d'Heckscher, Ohlin et Samuelson. \cite{Kovak2013} a appliqué le modèle aux régions du Brésil lors de la baisse des droits de douane du début des années 1990: là où l'ouverture a fait baisser les prix locaux de 10~points de plus, les salaires ont reculé de 4~points de plus. L'échange accroît donc le revenu total, mais ses pertes sont concentrées sur ceux qui ne peuvent pas changer de secteur, ce qui justifie des mesures de compensation et de reconversion.
"""

RACINES = r"""
Un État peut aussi payer ses dépenses en créant de la monnaie. La recette réelle qu'il en tire est le \myind{seigneuriage}. L'inflation qui en résulte agit comme un impôt sur les encaisses, et comme tout impôt, elle réduit sa propre assiette: les ménages se débarrassent d'une monnaie qui fond. \cite{Cagan1956} a étudié ce mécanisme sur sept hyperinflations, qu'il définit par une hausse des prix de plus de 50~\%{} par mois. Il y observe que les encaisses réelles désirées, $\frac MP$, ne dépendent plus guère que de l'inflation anticipée.

\begin{proposition}[Recette maximale de la création monétaire]
La production est constante, et la demande d'encaisses réelles vaut $\frac MP=k\,e^{-a\pi^e}$, avec $k>0$ et $a>0$, où $\pi^e$ est l'inflation anticipée. Si la masse monétaire croît au taux constant $\mu$ et que l'inflation est correctement anticipée, la recette réelle de la création monétaire vaut $S(\mu)=k\mu\,e^{-a\mu}$. Elle est maximale pour $\mu^*=\frac1a$, où elle atteint $\frac{k}{ae}$, et toute recette positive inférieure à ce maximum peut être obtenue avec deux taux d'inflation, l'un inférieur à $\mu^*$ et l'autre supérieur.
\end{proposition}
\begin{proof}
Lorsque l'inflation est constante, les encaisses réelles le sont aussi: les prix augmentent au même taux que la monnaie, donc $\pi=\pi^e=\mu$. La recette est la quantité de monnaie créée par unité de temps, rapportée aux prix: $\frac{\dot M}{P}=\mu\,\frac MP=k\mu e^{-a\mu}$. Sa dérivée, $k(1-a\mu)e^{-a\mu}$, est positive avant $\frac1a$ et négative après. La recette croît donc de 0 à $\frac{k}{ae}$, puis décroît vers 0. Par continuité, elle prend toute valeur intermédiaire une fois sur chacun des deux intervalles.
\end{proof}

Un déficit supérieur à ce maximum ne peut pas être financé à inflation constante: l'État accélère la création monétaire, les prix courent plus vite encore, et l'inflation s'emballe. D'après les estimations de Cagan que reprend \cite{Sargent1976}, la recette maximale en Allemagne correspondait à une inflation de 20~\%{} par mois; or les prix ont augmenté de 322~\%{} par mois en moyenne pendant l'épisode, et le dépassement s'observe dans les sept cas. Cette courbe en cloche est discutée: sur vingt hyperinflations, \cite{Benati2023} ne trouve pas de seuil au-delà duquel la recette diminue, et attribue le résultat à la forme supposée de la demande de monnaie.

La \textbf{théorie budgétaire du niveau des prix} étend le raisonnement à la dette. La valeur réelle de la dette publique $B$ doit être égale à la somme actualisée des excédents primaires futurs $s_t$: $\frac{B}{P}=\sum_{t\geq1}\frac{s_t}{(1+r)^t}$. Si l'État ne relève pas ses excédents, c'est le niveau des prix $P$ qui s'ajuste: que les excédents attendus baissent de 10~\%, et les prix doivent monter de 11~\%{} pour que la dette vaille ce qu'elle rapportera. \cite{Leeper1991} montre que ce régime apparaît lorsque la banque centrale cesse de réagir suffisamment à l'inflation, et \cite{Cochrane2023} en a fait une théorie générale. Dans 37~pays de l'OCDE, \cite{BarroBianchi2026} estiment qu'environ 80~\%{} du financement effectif des dépenses engagées pendant la pandémie est venu de l'inflation imprévue, qui a réduit la valeur réelle des dettes. La théorie reste contestée, car elle suppose que l'État n'augmentera pas ses excédents, ce que l'on n'observe jamais directement; elle rappelle toutefois qu'une banque centrale ne maîtrise pas seule l'inflation.
"""

VALEUR = r"""
La condition de Samuelson suppose que l'on connaisse ce que chacun est prêt à payer. Pour un littoral propre ou une espèce préservée, aucun marché ne le révèle. Les économistes suivent deux voies. Les \textbf{préférences révélées} exploitent les choix observés: le prix des logements, dont la méthode des prix hédoniques isole la part due à la qualité de l'air, ou le temps et l'argent consacrés à rejoindre un parc naturel. Elles ne mesurent que l'usage. L'\textbf{évaluation contingente} interroge au contraire un échantillon: voteriez-vous pour ce programme s'il coûtait 30~euros à votre ménage? Chaque personne ne répond qu'à un seul montant, ce qui est simple et proche d'un vrai vote, mais les réponses ne donnent qu'une partie de la distribution.

\begin{proposition}[Ce que révèlent des réponses par oui ou non]
La disposition à payer $V\geq0$ d'un ménage tiré au hasard est d'espérance finie. On propose des montants $0=t_0<t_1<\dots<t_n$ à des sous-échantillons tirés au sort, et l'on observe pour chacun la part $s_j$ des ménages dont la disposition à payer est au moins égale à $t_j$. Alors:
\[ \mathbb E[V]\geq\sum_{j=1}^n(t_j-t_{j-1})\,s_j, \]
et cette borne est la meilleure que l'on puisse déduire des réponses.
\end{proposition}
\begin{proof}
Pour une variable positive, l'espérance est l'intégrale de la probabilité de dépasser chaque seuil: $\mathbb E[V]=\int_0^{+\infty}\mathbb P(V\geq t)\,\mathrm dt$. Cette probabilité est une fonction décroissante de $t$: sur l'intervalle $[t_{j-1},t_j]$, elle est au moins égale à $s_j$. En ne conservant que les $n$~premiers intervalles, on obtient la borne.

Elle est atteinte si les dispositions à payer ne prennent que les valeurs $t_0,\dots,t_n$, avec les probabilités $1-s_1$, $s_1-s_2$, etc., et $s_n$ pour la dernière. Une telle répartition donne les mêmes réponses à l'enquête: sans autre hypothèse, on ne peut donc pas exclure que l'espérance soit égale à la borne.
\end{proof}

L'État de l'Alaska a commandé une telle enquête après le naufrage de l'\emph{Exxon Valdez}, en 1989, pour chiffrer le dommage subi par des Américains qui ne verraient jamais ces côtes. Le programme proposé, destiné à éviter un accident semblable, était financé par un impôt unique. \cite{CarsonEtAl2003} trouvent une disposition à payer médiane de 30~dollars par ménage, et une borne inférieure de la moyenne de 53.60~dollars. L'estimation d'origine du dommage s'élevait à 2.8~milliards de dollars; fondée sur cette borne, elle atteint 4.87~milliards.

La méthode a servi à des milliers d'études dans plus de 130~pays, d'après \cite{Carson2012}. Sa faiblesse est que répondre n'engage à rien: les personnes interrogées peuvent exagérer leur générosité, ou donner la même réponse quelle que soit l'ampleur du bien protégé. C'est pourquoi l'on préfère la question par oui ou non, un mode de paiement contraignant comme l'impôt et des questions de contrôle. Le résultat reste un ordre de grandeur, mais l'absence de chiffre reviendrait, dans le calcul économique, à attribuer au bien une valeur nulle.
"""

PARTIES = [
    ('3.4.2.1', 'Points à retenir', "Publicité et biens durables: les autres choix du monopole", MONOPOLE),
    ('3.3.1.2', 'Financer les biens publics', "Donner une valeur à ce qui n'a pas de prix", VALEUR),
    ('5.1.4.3', "Les coûts de l'inflation", "Les racines budgétaires de l'inflation: seigneuriage et dette publique", RACINES),
    ('6.1.2.2', 'Points à retenir', "Qui gagne à l'échange? Le modèle à facteurs spécifiques", FACTEURS),
]

RETENIR = [
    ('3.4.2.1', r""" Selon la règle de \cite{DorfmanSteiner1954}, la part du chiffre d'affaires consacrée à la publicité est le rapport des élasticités de la demande à la publicité et au prix; et d'après \cite{Coase1972}, le monopoleur d'un bien durable se concurrence lui-même, faute de pouvoir s'engager à ne pas baisser son prix."""),
    ('3.3.1.2', r""" Lorsqu'un bien n'a pas de marché, sa valeur se mesure par les préférences révélées ou par l'évaluation contingente, qui a permis à \cite{CarsonEtAl2003} de chiffrer à 2.8~milliards de dollars au moins le dommage de l'\emph{Exxon Valdez}."""),
    ('5.1.4.3', r""" L'inflation peut enfin avoir une origine budgétaire: d'après \cite{Cagan1956}, la recette réelle de la création monétaire passe par un maximum, et la théorie budgétaire du niveau des prix fait des prix la variable qui ajuste la valeur de la dette aux excédents attendus."""),
    ('6.1.2.2', r""" Avec des facteurs spécifiques, une hausse du prix du bien exporté enrichit le facteur propre à ce secteur, appauvrit celui du secteur concurrencé et laisse ambigu l'effet sur le salaire réel; \cite{Kovak2013} en trouve la trace dans les régions du Brésil."""),
]


def placer(pages):
    for pid, avant, titre, texte in PARTIES:
        P = pages[pid]['parties']
        norme = lambda t: t.replace('’', "'")
        i = next(k for k, x in enumerate(P) if norme(x[0]).startswith(norme(avant)))
        P.insert(i, [titre, '\n' + texte.strip() + '\n'])

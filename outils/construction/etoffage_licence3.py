# -*- coding: utf-8 -*-
"""Dernières notions de licence absentes du cours (accord de l'auteur, 23 décembre 2026, 18 h 05).

Page nouvelle : 1.4.3.8 (droite de régression). Parties nouvelles : 1.4.2.9.4 (contrôle optimal), 5.2.1.3.4 (Ramsey, Cass et Koopmans, à la
place du focus de 5.2.1.3.3), 1.4.1.3.8 (systèmes linéaires), 1.4.2.8.5 (programmation linéaire), 1.4.2.4.7 (intégrales doubles).
Passages ajoutés : 1.1.1.2.3 (schémas de reproduction de Marx), 5.1.2.1.1 (indices de Theil et d'Atkinson), 5.1.2.2.1 (renvoi aux théories
de la justice), 5.3.4.1.1 (lieux centraux). Les chapitres 3 et 6 sont complétés dans leurs propres fichiers .tex.
Sources consultées le 23 décembre 2026."""
import re

BIB = {
    'Harsanyi1955': {'type': 'article', 'author': 'Harsanyi, John C.', 'year': '1955',
        'title': 'Cardinal Welfare, Individualistic Ethics, and Interpersonal Comparisons of Utility', 'journal': 'Journal of Political Economy',
        'volume': '63', 'number': '4', 'pages': '309--321', 'doi': '10.1086/257678'},
    'Varian1974': {'type': 'article', 'author': 'Varian, Hal R.', 'year': '1974', 'title': 'Equity, Envy, and Efficiency', 'journal': 'Journal of Economic Theory',
        'volume': '9', 'number': '1', 'pages': '63--91', 'doi': '10.1016/0022-0531(74)90075-1'},
    'Atkinson1970': {'type': 'article', 'author': 'Atkinson, Anthony B.', 'year': '1970', 'title': 'On the Measurement of Inequality', 'journal': 'Journal of Economic Theory',
        'volume': '2', 'number': '3', 'pages': '244--263', 'doi': '10.1016/0022-0531(70)90039-6'},
    'PNUD2026IPM': {'type': 'misc', 'author': '{Programme des Nations unies pour le développement et Oxford Poverty and Human Development Initiative}', 'year': '2026',
        'title': 'Global Multidimensional Poverty Index 2026: Statistical update', 'note': '\\url{https://hdr.undp.org/system/files/documents/global-report-document/mpistatisticalupdate2026en.pdf}'},
}

# =============================================================================================
# 1.4.3.8 : la droite de régression (greffée en 1.3.2.8, puis déplacée par construire.py)
# =============================================================================================
AJUSTER = r"""
Un nuage de points montre souvent une tendance: les salariés les plus diplômés gagnent davantage, les logements les plus grands coûtent plus cher. La \textbf{régression linéaire} résume cette tendance par une droite $y=a+bx$. Pour chaque observation $i$, l'écart vertical entre le point et la droite, $e_i=y_i-a-bx_i$, est le \textbf{résidu}. La méthode des \textbf{moindres carrés ordinaires} choisit la droite qui rend la somme des carrés des résidus la plus petite possible. Pourquoi des carrés? Parce qu'ils empêchent les écarts positifs et négatifs de se compenser, et parce qu'ils pénalisent surtout les grandes erreurs. On note $\bar x$ et $\bar y$ les moyennes.

\begin{proposition}[Droite des moindres carrés]
Soit $n\geq2$ observations $(x_i,y_i)$ telles que les $x_i$ ne soient pas tous égaux. La somme $S(a,b)=\sum_i(y_i-a-bx_i)^2$ admet un unique minimum, atteint en:
\[ \hat b=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2},\qquad \hat a=\bar y-\hat b\,\bar x. \]
La droite passe par le point moyen $(\bar x,\bar y)$ et la somme des résidus est nulle. Si les $y_i$ ne sont pas tous égaux, la part de la variance de $y$ que la droite reproduit, notée $R^2$, est le carré du coefficient de corrélation linéaire entre $x$ et $y$.
\end{proposition}
\begin{proof}
Posons $u_i=x_i-\bar x$ et $v_i=y_i-\bar y$, dont les sommes sont nulles, et $d=\bar y-a-b\bar x$. Le résidu s'écrit $v_i-bu_i+d$. En développant le carré et en sommant, les termes en $d\sum_i(v_i-bu_i)$ disparaissent:
$$S(a,b)=\sum_i(v_i-bu_i)^2+n\,d^2$$
Le second terme est minimal, et nul, si et seulement si $d=0$, c'est-à-dire $a=\bar y-b\bar x$. Le premier est un trinôme du second degré en $b$, de coefficient dominant $\sum_iu_i^2>0$: il admet un unique minimum en $\hat b=\sum_iu_iv_i/\sum_iu_i^2$.

L'égalité $\hat a=\bar y-\hat b\bar x$ signifie que la droite passe par le point moyen, et la somme des résidus vaut $\sum_i(v_i-\hat bu_i)=0$. Enfin, la valeur ajustée s'écarte de $\bar y$ de $\hat bu_i$. La part de variance reproduite est donc:
$$R^2=\frac{\hat b^2\sum_iu_i^2}{\sum_iv_i^2}=\frac{\left(\sum_iu_iv_i\right)^2}{\sum_iu_i^2\,\sum_iv_i^2}$$
On reconnaît le carré du coefficient de corrélation.
\end{proof}

Prenons cinq observations fictives, de coordonnées $(1,2)$, $(2,3)$, $(3,5)$, $(4,4)$ et $(5,6)$. Les moyennes valent 3 et 4, la somme des produits des écarts 9 et la somme des carrés des écarts de $x$ 10: la pente est 0.9 et l'ordonnée à l'origine $4-0.9\times3=1.3$. Le $R^2$ vaut 0.81: la droite reproduit 81~\%{} de la variance de $y$. Une unité de $x$ en plus s'accompagne, en moyenne, de 0.9~unité de $y$ en plus. La même droite sert à \textbf{prévoir}, tant que l'on reste dans l'intervalle observé: au-delà, rien ne garantit que la relation tienne encore.

\begin{exercice}\niveau{1}
\textbf{Une droite de régression à la main.} Pour quatre logements, on observe la surface $x$, en dizaines de mètres carrés, et le loyer mensuel $y$, en centaines d'euros: $(2,5)$, $(4,7)$, $(6,10)$ et $(8,12)$. Ces données sont fictives.
\begin{enumerate}
\item Calculer la droite des moindres carrés.
\item Interpréter la pente et l'ordonnée à l'origine.
\item Calculer le $R^2$.
\end{enumerate}
\end{exercice}
\begin{proof}
1. Les moyennes sont $\bar x=5$ et $\bar y=8.5$. Les écarts à la moyenne sont $-3,-1,1,3$ pour $x$ et $-3.5,-1.5,1.5,3.5$ pour $y$. La somme des produits vaut $10.5+1.5+1.5+10.5=24$ et celle des carrés des écarts de $x$ vaut $9+1+1+9=20$. Donc $\hat b=\frac{24}{20}=1.2$ et $\hat a=8.5-1.2\times5=2.5$.

2. Dix mètres carrés de plus s'accompagnent d'un loyer supérieur de 120~euros en moyenne. L'ordonnée à l'origine, 250~euros, correspondrait à un logement de surface nulle: elle n'a pas de sens économique, puisque les données commencent à 20~mètres carrés.

3. La somme des carrés des écarts de $y$ vaut $12.25+2.25+2.25+12.25=29$. On obtient $R^2=\frac{24^2}{20\times29}\approx0.99$: la surface explique presque toute la dispersion des loyers dans cet exemple.
\end{proof}
"""

LIRE = r"""
Les rapports publics et les articles de recherche présentent leurs résultats sous la forme d'un tableau de régression. Savoir le lire est utile pour exploiter un dossier. Le tableau suivant, dont les chiffres sont fictifs, explique le logarithme du salaire horaire de 2~000~salariés, à la manière de l'équation de gains de \cite{Mincer1974}. Chaque colonne est une estimation. Chaque ligne donne l'effet d'une variable, \emph{toutes les autres variables de la colonne étant égales par ailleurs}, et, entre parenthèses, son \textbf{erreur-type}, qui mesure la précision de l'estimation.

\begin{table}[h!]
\centering
{\footnotesize
\begin{tabular}{lrr}
\hline
\textbf{Variables}&\textbf{(1)}&\textbf{(2)}\\\hline
Années d'études&0.100&0.075\\
&(0.008)&(0.007)\\
Un parent diplômé&&0.250\\
&&(0.030)\\
$R^2$&0.25&0.33\\
Observations&2~000&2~000\\
\hline
\end{tabular}}
\caption{Un tableau de régression fictif: logarithme du salaire horaire selon les années d'études, sans puis avec le diplôme des parents}
\end{table}

La lecture se fait en trois temps. On regarde d'abord le \textbf{signe et la taille} du coefficient. La variable expliquée étant un logarithme, un coefficient de 0.100 signifie qu'une année d'études supplémentaire s'accompagne d'un salaire supérieur d'environ 10~\%. On regarde ensuite s'il est \textbf{statistiquement significatif}: on le divise par son erreur-type. Ici, $\frac{0.100}{0.008}=12.5$. Dans un grand échantillon, un rapport supérieur à 1.96 en valeur absolue permet de rejeter, au seuil de 5~\%, l'hypothèse d'un effet nul: c'est le test présenté à la section 1.4.3.7. De nombreux tableaux le signalent par des étoiles. On regarde enfin le $R^2$, ici 0.25: les études expliquent, à elles seules, un quart de la dispersion des salaires. Un $R^2$ faible ne condamne pas une étude, car un effet peut être réel et bien mesuré alors que beaucoup d'autres facteurs jouent.

Trois erreurs sont fréquentes. La première confond significatif et important: avec des millions d'observations, un effet minuscule devient significatif. La deuxième conclut d'un coefficient non significatif que l'effet est nul, alors que l'échantillon peut être trop petit pour le détecter. La troisième, la plus grave, lit un coefficient comme une cause. Entre les colonnes~(1) et~(2), l'effet des études passe de 0.100 à 0.075, alors que les salariés sont les mêmes. Une partie de ce que l'on attribuait aux études venait donc du milieu familial.
"""

CAUSE = r"""
Pourquoi le coefficient change-t-il lorsqu'on ajoute une variable? Parce que les enfants de parents diplômés font en moyenne plus d'études \emph{et} gagnent davantage, à études égales. La régression simple attribue aux études l'ensemble de cette association. C'est le \textbf{biais de variable omise}, que l'on sait calculer.

\begin{proposition}[Biais de variable omise]
Soit $X$, $Z$ et $U$ des variables aléatoires de variance finie, avec $V(X)>0$, et $Y=\alpha+\beta X+\gamma Z+U$, où $U$ n'est corrélé ni avec $X$ ni avec $Z$. Si l'on omet $Z$, la pente de la droite de régression de $Y$ sur $X$ est:
\[ \frac{\mathrm{Cov}(X,Y)}{V(X)}=\beta+\gamma\,\delta,\qquad \delta=\frac{\mathrm{Cov}(X,Z)}{V(X)}, \]
où $\delta$ est la pente de la régression de $Z$ sur $X$. La pente de $Y$ sur $X$ est donc égale à $\beta$ si et seulement si $\gamma=0$ ou $\mathrm{Cov}(X,Z)=0$.
\end{proposition}
\begin{proof}
La covariance est linéaire: $\mathrm{Cov}(X,Y)=\beta V(X)+\gamma\,\mathrm{Cov}(X,Z)+\mathrm{Cov}(X,U)$, et le dernier terme est nul par hypothèse. On divise par $V(X)$. L'écart avec $\beta$, $\gamma\delta$, est nul si et seulement si l'un des deux facteurs l'est.
\end{proof}

Dans le tableau précédent, la formule s'applique exactement à l'échantillon: si une année d'études de plus s'accompagne d'une probabilité supérieure de 10~points d'avoir un parent diplômé, le biais vaut $0.250\times0.10=0.025$, et l'on retrouve $0.075+0.025=0.100$. Ajouter des variables de contrôle réduit donc ce biais, mais seulement pour les facteurs que l'on observe. La motivation, le réseau ou la santé restent souvent hors de portée. Une corrélation peut aussi venir d'une causalité inverse, lorsque c'est $Y$ qui agit sur $X$: les villes qui comptent le plus de policiers ne sont pas dangereuses à cause d'eux.

@@GRAPHE-variable-omise@@

Comment établir une cause? L'idéal est l'\textbf{expérience aléatoire}: si l'on tire au sort les bénéficiaires d'une mesure, rien d'autre ne les distingue des autres en moyenne, et une simple différence de moyennes mesure l'effet. À défaut, les économistes cherchent des situations qui s'en rapprochent. \cite{CardKrueger1994} comparent ainsi les restaurants de deux États américains voisins, dont un seul a relevé son salaire minimum. \cite{AngristPischke2010} ont appelé \og révolution de la crédibilité\fg{} cette exigence nouvelle, qui consiste à demander à chaque étude: qu'est-ce qui, en dehors de la mesure étudiée, pourrait expliquer l'écart observé? La méthode de la double différence est présentée à la section 2.4.1.3 et les expérimentations dans les pays en développement à la section 6.4.2.3. Les estimateurs, leurs propriétés et leurs tests sont démontrés dans le \href{https://thomashossen.github.io/econometrie/}{cours d'économétrie}, qui traite aussi les séries temporelles, les données de panel et les variables instrumentales.

\begin{retenir}
La droite des moindres carrés rend minimale la somme des carrés des résidus: sa pente est la covariance de $x$ et de $y$ divisée par la variance de $x$, elle passe par le point moyen, et son $R^2$ est le carré du coefficient de corrélation. Un tableau de régression se lit en trois temps: le signe et la taille du coefficient, son rapport à l'erreur-type, qui doit dépasser 1.96 en valeur absolue pour être significatif au seuil de 5~\%, puis le $R^2$. Dans une équation de gains à la manière de \cite{Mincer1974}, un coefficient de 0.100 correspond à un salaire supérieur d'environ 10~\%{} par année d'études. Un coefficient n'est pas une cause: omettre une variable liée aux deux autres le fausse d'un montant égal au produit de deux effets. Seule une source de variation indépendante des autres facteurs, comme un tirage au sort ou une réforme touchant un seul des deux groupes comparés, permet de conclure, selon la démarche que défendent \cite{AngristPischke2010}.
\end{retenir}
"""

PAGE_1438 = ("La droite de régression: de la statistique à l'économétrie",
             r"""\noindent Les économistes ne se contentent pas de décrire une variable: ils cherchent comment plusieurs variables varient ensemble. La régression est leur outil principal, et les dossiers de concours en citent souvent les résultats. Cette page montre comment on ajuste une droite à un nuage de points, comment on lit un tableau de régression, puis pourquoi une corrélation, même forte, ne prouve pas une cause.""",
             [("Ajuster une droite par les moindres carrés", AJUSTER.strip()),
              ("Lire un tableau de régression", LIRE.strip()),
              ("De la corrélation à la causalité", CAUSE.strip())])

# =============================================================================================
# 1.4.2.9.4 : contrôle optimal (greffé en 1.3.2.7)
# =============================================================================================
CONTROLE = r"""
La programmation dynamique découpe le temps en périodes. Lorsque le temps est continu, on utilise le \textbf{contrôle optimal}. On choisit à chaque instant une variable de décision $c(t)$, par exemple la consommation, qui fait évoluer une variable d'état $k(t)$, par exemple le capital, selon l'équation $\dot k(t)=g\left(k(t),c(t)\right)$, où le point désigne la dérivée par rapport au temps. L'objectif est de rendre maximale la somme des utilités, actualisées au taux $\beta>0$. La méthode associe à l'état une variable $\lambda(t)$, qui mesure ce que vaut, à la date $t$, une unité de capital supplémentaire. Elle réunit ensuite le gain immédiat et la valeur de l'investissement dans une seule fonction, le \textbf{hamiltonien}: $H(k,c,\lambda)=u(c)+\lambda\,g(k,c)$. À chaque date, la bonne décision est celle qui rend maximale cette somme.

\begin{proposition}[Conditions suffisantes d'optimalité]
On cherche à rendre maximale l'intégrale $\int_0^{+\infty}e^{-\beta t}u\left(c(t)\right)dt$, avec $\dot k=g(k,c)$, $k(0)=k_0$ donné et $k(t)\geq0$. Les fonctions $u$ et $g$ sont dérivables et concaves. Soit une trajectoire $(k^*,c^*)$ réalisable et une fonction dérivable $\lambda(t)\geq0$ telles que, à toute date:
\begin{enumerate}
\item la décision est optimale à l'instant $t$: $\frac{\partial H}{\partial c}=u'(c^*)+\lambda\,\frac{\partial g}{\partial c}=0$;
\item la valeur du capital évolue selon $\dot\lambda=\beta\lambda-\lambda\,\frac{\partial g}{\partial k}$;
\item la condition de transversalité est vérifiée: $\lim_{t\to+\infty}e^{-\beta t}\lambda(t)k^*(t)=0$.
\end{enumerate}
Alors cette trajectoire est optimale parmi toutes celles dont l'objectif est défini.
\end{proposition}
\begin{proof}
Comme $u$ et $g$ sont concaves et $\lambda\geq0$, le hamiltonien est concave en $(k,c)$: il est majoré par son plan tangent au point $(k^*,c^*)$. Pour toute autre trajectoire réalisable $(k,c)$, la première condition donne donc:
$$H(k,c,\lambda)-H(k^*,c^*,\lambda)\leq\lambda\,\frac{\partial g}{\partial k}\,(k-k^*)$$
D'après la deuxième condition, le membre de droite vaut $(\beta\lambda-\dot\lambda)(k-k^*)$. Or $u(c)=H-\lambda\dot k$. L'écart d'utilité vérifie par conséquent:
$$u(c)-u(c^*)\leq(\beta\lambda-\dot\lambda)(k-k^*)-\lambda(\dot k-\dot k^*)$$
En multipliant par $e^{-\beta t}$, on reconnaît à droite l'opposé de la dérivée de $e^{-\beta t}\lambda(k-k^*)$. En intégrant de $0$ à $T$, et puisque les deux trajectoires partent du même point:
$$\begin{aligned}&\int_0^Te^{-\beta t}\left(u(c)-u(c^*)\right)dt\\&\quad\leq e^{-\beta T}\lambda(T)\left(k^*(T)-k(T)\right)\end{aligned}$$
Comme $k(T)\geq0$, le membre de droite est inférieur ou égal à $e^{-\beta T}\lambda(T)k^*(T)$, qui tend vers 0 lorsque $T$ tend vers l'infini.
\end{proof}

La deuxième condition se lit comme un arbitrage entre deux placements. Écrite sous la forme $\dot\lambda+\lambda\,\frac{\partial g}{\partial k}=\beta\lambda$, elle dit que détenir une unité de capital rapporte sa plus-value, $\dot\lambda$, et ce qu'elle produit, et que ce rendement doit être égal au taux d'actualisation. La condition de transversalité interdit de laisser, à l'infini, un capital qui aurait encore de la valeur. Prenons le cas le plus simple: un stock $S$ non renouvelable, de gaz par exemple, que l'on consomme avec l'utilité $\ln c$. L'équation d'état est $\dot S=-c$. La première condition donne $c=\frac1\lambda$, et la deuxième $\dot\lambda=\beta\lambda$: la consommation diminue au taux $\beta$. En épuisant exactement le stock, on obtient $c(t)=\beta S(t)$. Avec $\beta=3~\%$, il faut consommer chaque année 3~\%{} de ce qui reste.

La plupart des modèles de croissance conduisent à deux équations, l'une pour le capital, l'autre pour la consommation, que l'on étudie dans un \textbf{diagramme des phases}. Près de l'équilibre, elles s'écrivent $\dot z=Mz$, où $z$ rassemble les deux écarts à l'équilibre et $M$ est une matrice carrée d'ordre deux. Si $\det M<0$, les deux valeurs propres sont réelles et de signes opposés: l'équilibre est un \textbf{point-selle}. Une seule direction y conduit, celle du vecteur propre associé à la valeur propre négative; toutes les autres s'en éloignent. Ce n'est pas un défaut du modèle. Le capital de départ est hérité du passé, mais la consommation se choisit librement: il existe donc une, et une seule, consommation initiale qui place l'économie sur le bon chemin. La section 5.2.1.3.4 l'applique au modèle de Ramsey, Cass et Koopmans.
"""
RET_1429 = r""" En temps continu, le contrôle optimal réunit dans le hamiltonien le gain immédiat et la valeur de l'investissement; les modèles de croissance conduisent alors à un point-selle, qu'une seule trajectoire rejoint."""

# =============================================================================================
# 5.2.1.3.4 : Ramsey, Cass et Koopmans
# =============================================================================================
TITRE_RAMSEY = "L'épargne optimale: le modèle de Ramsey, Cass et Koopmans"
RAMSEY = r"""
La règle d'or indique le taux d'épargne qui rend la consommation maximale à l'état stationnaire, mais elle ne dit pas s'il est souhaitable d'y aller: atteindre un stock de capital plus élevé suppose de sacrifier la consommation des générations présentes pendant toute la transition. \cite{Ramsey1928} a posé le problème de l'épargne optimale, que \cite{Cass1965} et \cite{Koopmans1965} ont intégré au modèle de Solow en rendant l'épargne endogène. Une dynastie, ou un planificateur bienveillant, choisit la trajectoire de consommation qui rend maximale la somme actualisée des utilités de ses membres. L'épargne n'est plus une fraction fixe du revenu: c'est ce qui reste une fois la consommation choisie. Deux paramètres résument les préférences. Le taux de préférence pour le présent, $\rho$, mesure l'impatience. Le paramètre $\theta$ mesure l'aversion pour les variations de la consommation: plus il est élevé, plus on souhaite une consommation régulière, et $\frac1\theta$ est l'élasticité de substitution intertemporelle.

\begin{proposition}[Règle de Keynes-Ramsey et règle d'or modifiée]
La population croît au taux $n$, le progrès technique au taux $\gamma$ et le capital se déprécie au taux $\delta$. Le planificateur rend maximale l'intégrale $\int_0^{+\infty}e^{-(\rho-n)t}\,\tfrac{c_t^{1-\theta}}{1-\theta}\,dt$, où $c_t$ est la consommation par tête, $\theta>0$ et $\theta\neq1$. Par unité de travail efficace, l'accumulation s'écrit $\dot{\widetilde{k}}=f(\widetilde{k})-\widetilde{c}-(\delta+\gamma+n)\widetilde{k}$, où $f$ est concave et vérifie les conditions d'Inada. On suppose $\rho-n>(1-\theta)\gamma$.
\begin{enumerate}
\item Sur la trajectoire optimale, la consommation par unité de travail efficace vérifie:
\[ \frac{\dot{\widetilde{c}}}{\widetilde{c}}=\frac{f'(\widetilde{k})-\delta-\rho-\theta\gamma}{\theta}. \]
\item Il existe un unique état stationnaire $\widetilde{k}^*>0$, défini par $f'(\widetilde{k}^*)=\delta+\rho+\theta\gamma$, et ce capital est inférieur à celui de la règle d'or.
\item Cet état stationnaire est un point-selle: pour un capital initial voisin, une seule trajectoire y conduit.
\end{enumerate}
\end{proposition}
\begin{proof}
1. La consommation par tête vaut $c_t=\widetilde{c}_t\,e^{\gamma t}$, en normalisant à 1 l'efficacité initiale. L'objectif devient $\int_0^{+\infty}e^{-\beta t}\,\tfrac{\widetilde{c}^{\,1-\theta}}{1-\theta}\,dt$, avec $\beta=\rho-n-(1-\theta)\gamma>0$. Le hamiltonien, présenté à la section 1.4.2.9.4, est:
$$H=\frac{\widetilde{c}^{\,1-\theta}}{1-\theta}+\lambda\left[f(\widetilde{k})-\widetilde{c}-(\delta+\gamma+n)\widetilde{k}\right]$$
La décision optimale vérifie $\lambda=\widetilde{c}^{\,-\theta}$, donc $\frac{\dot\lambda}{\lambda}=-\theta\,\frac{\dot{\widetilde{c}}}{\widetilde{c}}$. La valeur du capital évolue selon:
$$\frac{\dot\lambda}{\lambda}=\beta+\delta+\gamma+n-f'(\widetilde{k})$$
Or $\beta+\delta+\gamma+n=\delta+\rho+\theta\gamma$, d'où la règle annoncée.

2. La consommation est constante si $f'(\widetilde{k})=\delta+\rho+\theta\gamma$. D'après les conditions d'Inada, $f'$ décroît strictement de $+\infty$ à 0: la solution existe et elle est unique. La règle d'or vérifie $f'(\widetilde{k}_{or})=\delta+\gamma+n$. Comme $\beta>0$ équivaut à $\rho+\theta\gamma>\gamma+n$, on a $f'(\widetilde{k}^*)>f'(\widetilde{k}_{or})$, donc $\widetilde{k}^*<\widetilde{k}_{or}$.

3. Notons $\widetilde{c}^*>0$ la consommation stationnaire et linéarisons les deux équations. Puisque $f'(\widetilde{k}^*)-(\delta+\gamma+n)=\beta$, les écarts à l'équilibre $x$ (capital) et $z$ (consommation) vérifient:
$$\dot x=\beta x-z,\qquad \dot z=\frac{\widetilde{c}^*f''(\widetilde{k}^*)}{\theta}\,x$$
Le déterminant de ce système, $\frac{\widetilde{c}^*f''(\widetilde{k}^*)}{\theta}$, est négatif: les deux valeurs propres sont réelles et de signes opposés.
\end{proof}

La première règle oppose le rendement du capital à l'impatience: on accepte d'épargner, donc de consommer moins aujourd'hui et davantage demain, tant que le rendement net du capital dépasse le taux de préférence pour le présent. La deuxième corrige la règle d'or. L'impatience justifie de ne pas sacrifier la consommation présente jusqu'au point qui rendrait maximale celle du long terme, et l'économie optimale n'accumule jamais trop de capital: la suraccumulation, possible dans le modèle de Solow dès que $s>\alpha$, est exclue. La troisième se lit sur la figure suivante. Deux courbes la partagent en quatre zones: sur la première, le capital est constant; sur la seconde, verticale, la consommation l'est. Partant d'un capital faible, l'économie doit choisir exactement la consommation qui la place sur le sentier menant à l'équilibre. Si elle consomme un peu trop, le capital finit par s'épuiser; si elle consomme trop peu, elle accumule des machines dont personne ne profite.

@@GRAPHE-ramsey@@

Avec la fonction Cobb-Douglas $f(\widetilde{k})=\widetilde{k}^{\alpha}$, le taux d'épargne de l'état stationnaire vaut $s^*=\alpha\,\frac{\delta+\gamma+n}{\delta+\rho+\theta\gamma}$, toujours inférieur à la règle d'or $s=\alpha$. Pour $\alpha=\frac{1}{3}$, $\delta=5~\%$, $\gamma=2~\%$, $n=1~\%$, $\rho=2~\%$ et $\theta=2$, on trouve $f'(\widetilde{k}^*)=11~\%$, d'où $\widetilde{k}^*\approx5.28$ et $s^*\approx24.2~\%$, contre $\widetilde{k}_{or}\approx8.51$ et $s=33.3~\%$ à la règle d'or, pour une consommation de long terme inférieure de 3~\%{} seulement. La convergence est plus rapide que dans le modèle de Solow: la valeur propre négative vaut $-0.082$, et l'écart à l'équilibre est réduit de moitié en 8~ans et demi environ, contre 13~ans avec un taux d'épargne constant. Le résultat ne vaut que pour des agents à horizon infini. Dans le modèle à générations imbriquées de \cite{Diamond1965}, où chaque génération épargne pour sa seule retraite, l'équilibre peut au contraire suraccumuler le capital. \cite{AbelMankiwSummersZeckhauser1989} proposent un critère applicable aux données: une économie est dynamiquement efficace si les revenus du capital dépassent durablement l'investissement. Ils concluent que les États-Unis et les grands pays de l'OCDE vérifient ce critère sur la période étudiée.
"""
RET_5213 = r""" Lorsque l'épargne est choisie de façon optimale, comme dans le modèle de \cite{Ramsey1928}, \cite{Cass1965} et \cite{Koopmans1965}, la consommation croît tant que le rendement net du capital dépasse l'impatience, et le capital de long terme reste inférieur à celui de la règle d'or."""

# =============================================================================================
# Pages de mathématiques reprises en HTML : parties converties par construire.py
# =============================================================================================
SYSTEMES = r"""
Beaucoup de modèles économiques se ramènent à un \textbf{système linéaire}: plusieurs équations du premier degré, qui doivent être vérifiées en même temps. En notant $\mathbf{A}$ la matrice des coefficients, à $p$ lignes et $n$ colonnes, $\mathbf{X}$ le vecteur des inconnues et $\mathbf{B}$ celui des seconds membres, le système s'écrit $\mathbf{AX}=\mathbf{B}$. Combien a-t-il de solutions? Zéro, une ou une infinité, et le rang permet de le savoir.

\begin{proposition}[Nombre de solutions d'un système linéaire]
Soit $r$ le rang de $\mathbf{A}$ et $(\mathbf{A}\,|\,\mathbf{B})$ la matrice obtenue en ajoutant la colonne $\mathbf{B}$ à $\mathbf{A}$.
\begin{enumerate}
\item Le système a au moins une solution si et seulement si $(\mathbf{A}\,|\,\mathbf{B})$ est aussi de rang $r$.
\item Dans ce cas, la solution est unique si et seulement si $r=n$. Sinon, il existe une infinité de solutions.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Le vecteur $\mathbf{AX}$ est une combinaison linéaire des colonnes de $\mathbf{A}$. Le système a donc une solution si et seulement si $\mathbf{B}$ appartient à l'espace engendré par ces colonnes, c'est-à-dire si l'ajout de $\mathbf{B}$ n'augmente pas la dimension de cet espace, qui est le rang.

2. Si $\mathbf{X}_0$ est une solution, les autres sont les vecteurs $\mathbf{X}_0+\mathbf{Z}$ tels que $\mathbf{AZ}=\mathbf{0}$, où $\mathbf{Z}$ appartient au noyau de $\mathbf{A}$. D'après le théorème du rang, ce noyau est de dimension $n-r$: il est réduit au vecteur nul si $r=n$, et infini sinon.
\end{proof}

Pour résoudre, la \textbf{méthode de Gauss} remplace le système par un système triangulaire équivalent. On utilise trois opérations qui ne changent pas les solutions: échanger deux équations, multiplier une équation par un nombre non nul, ajouter à une équation un multiple d'une autre. On élimine ainsi la première inconnue de toutes les équations sauf une, puis la deuxième, et ainsi de suite; on remonte enfin de la dernière équation à la première. Lorsque la matrice est carrée et inversible, les \textbf{formules de Cramer} donnent directement chaque inconnue.

\begin{proposition}[Formules de Cramer]
Soit $\mathbf{A}$ une matrice carrée d'ordre $n$ telle que $\det\mathbf{A}\neq0$. Le système $\mathbf{AX}=\mathbf{B}$ a une unique solution, donnée pour tout $i$ par:
\[ x_i=\frac{\det\mathbf{A}_i}{\det\mathbf{A}}, \]
où $\mathbf{A}_i$ est la matrice $\mathbf{A}$ dans laquelle $\mathbf{B}$ remplace la $i$-ième colonne.
\end{proposition}
\begin{proof}
La matrice $\mathbf{A}$ étant inversible, l'unique solution est $\mathbf{X}=\mathbf{A}^{-1}\mathbf{B}$. Notons $\mathbf{C}_1,\ldots,\mathbf{C}_n$ les colonnes de $\mathbf{A}$: on a $\mathbf{B}=\sum_jx_j\mathbf{C}_j$. Le déterminant est linéaire par rapport à chaque colonne. En remplaçant la $i$-ième colonne par $\mathbf{B}$, on obtient donc une somme de $n$ déterminants. Celui de rang $j\neq i$ a deux colonnes égales, il est nul. Il reste $\det\mathbf{A}_i=x_i\det\mathbf{A}$.
\end{proof}

Appliquons ces formules au modèle IS-LM, étudié à la section 5.3.2.1. Les ménages consomment $C=100+0.8Y$, les entreprises investissent $I=200-1000i$, l'État dépense $G=150$, la demande de monnaie est $0.5Y-2000i$ et l'offre vaut 900. L'équilibre des deux marchés s'écrit:
$$\begin{aligned}0.2\,Y+1000\,i&=450\\0.5\,Y-2000\,i&=900\end{aligned}$$
Le déterminant vaut $0.2\times(-2000)-1000\times0.5=-900$. On en déduit $Y=\frac{450\times(-2000)-1000\times900}{-900}=2000$ et $i=\frac{0.2\times900-0.5\times450}{-900}=5~\%$. L'intérêt des formules est de montrer l'effet d'une politique sans tout recalculer. Le revenu augmente de $\frac{2000}{900}\approx2.2$~euros pour chaque euro de dépense publique supplémentaire, alors que le multiplicateur serait de $\frac{1}{0.2}=5$ si le taux d'intérêt ne bougeait pas: l'écart mesure l'éviction de l'investissement privé.

\begin{exercice}\niveau{2}
\textbf{Un équilibre de marché avec deux biens.} Les demandes et les offres de deux biens substituables, thé et café, sont $D_1=20-2p_1+p_2$, $S_1=2p_1-4$, $D_2=30+p_1-2p_2$ et $S_2=3p_2-10$.
\begin{enumerate}
\item Écrire le système vérifié par les prix d'équilibre.
\item Le résoudre par la méthode de Gauss, puis par les formules de Cramer.
\item Une taxe réduit l'offre du premier bien à $S_1=2p_1-8$. Que deviennent les deux prix?
\end{enumerate}
\end{exercice}
\begin{proof}
1. L'égalité $D_1=S_1$ donne $4p_1-p_2=24$, et $D_2=S_2$ donne $-p_1+5p_2=40$.

2. \emph{Gauss.} On multiplie la seconde équation par 4 et on lui ajoute la première: $19p_2=184$, donc $p_2=\frac{184}{19}\approx9.68$, puis $p_1=5p_2-40=\frac{160}{19}\approx8.42$. \emph{Cramer.} Le déterminant vaut $4\times5-(-1)\times(-1)=19$. On retrouve $p_1=\frac{24\times5-(-1)\times40}{19}=\frac{160}{19}$ et $p_2=\frac{4\times40-24\times(-1)}{19}=\frac{184}{19}$.

3. La première équation devient $4p_1-p_2=28$. On obtient $p_1=\frac{28\times5+40}{19}=\frac{180}{19}\approx9.47$ et $p_2=\frac{160+28}{19}=\frac{188}{19}\approx9.89$. Le prix du bien taxé augmente, et celui de son substitut aussi, car une partie des acheteurs se reporte sur lui.
\end{proof}
"""

PROGLIN = r"""
Une entreprise dispose de machines et d'heures de travail en quantité limitée. Comment les répartir entre plusieurs produits? Si les profits et les contraintes sont proportionnels aux quantités, il s'agit d'un problème de \textbf{programmation linéaire}: rendre maximale une fonction linéaire, sous des contraintes linéaires. Les méthodes précédentes ne s'appliquent pas, car le gradient d'une fonction linéaire ne s'annule jamais: la solution se trouve toujours au bord. Prenons un atelier qui fabrique des tables, en quantité $x$, et des chaises, en quantité $y$. Une table rapporte 40~euros, demande 2~heures de machine et 1~heure de travail; une chaise rapporte 30~euros, demande 1~heure de machine et 1~heure de travail. L'atelier dispose de 100~heures de machine et de 80~heures de travail. Il rend donc maximal le profit $40x+30y$ sous les contraintes $2x+y\leq100$, $x+y\leq80$, $x\geq0$ et $y\geq0$.

Les productions possibles forment un polygone. Les droites de profit constant sont parallèles: en les éloignant de l'origine autant que possible, on s'arrête sur un sommet, ou sur un côté entier. Il suffit donc de comparer les \textbf{sommets}: 2~000~euros en $(50,0)$, 2~400 en $(0,80)$ et 2~600 en $(20,60)$. L'atelier fabrique 20~tables et 60~chaises. Avec deux variables, un dessin suffit. Avec des centaines, les sommets sont trop nombreux pour être tous examinés: l'\textbf{algorithme du simplexe} part d'un sommet, passe à un sommet voisin qui améliore l'objectif, et s'arrête lorsqu'aucun ne le fait. Il ne risque pas de rester bloqué sur un maximum seulement local, car une fonction linéaire sur un ensemble convexe n'en a pas.

@@GRAPHE-programme-lineaire@@

À tout problème de ce type est associé un second, son \textbf{dual}. Imaginons qu'un acheteur propose de louer l'atelier, au prix $u$ par heure de machine et $v$ par heure de travail. L'atelier n'accepte que si les ressources utilisées par une table lui rapportent au moins 40~euros, et celles utilisées par une chaise au moins 30. L'acheteur cherche donc à dépenser le moins possible, $100u+80v$, sous les contraintes $2u+v\geq40$ et $u+v\geq30$. La solution est $u=10$ et $v=20$, et la dépense vaut $1000+1600=2600$: exactement le profit de l'atelier.

\begin{proposition}[Dualité]
Soit $\mathbf{A}$ une matrice, $\mathbf{b}$ et $\mathbf{c}$ deux vecteurs. On considère le problème primal, rendre maximal $\mathbf{c}^T\mathbf{x}$ sous $\mathbf{Ax}\leq\mathbf{b}$ et $\mathbf{x}\geq\mathbf{0}$, et le problème dual, rendre minimal $\mathbf{b}^T\mathbf{y}$ sous $\mathbf{A}^T\mathbf{y}\geq\mathbf{c}$ et $\mathbf{y}\geq\mathbf{0}$. Si $\mathbf{x}$ et $\mathbf{y}$ vérifient ces contraintes, alors:
\begin{enumerate}
\item $\mathbf{c}^T\mathbf{x}\leq\mathbf{b}^T\mathbf{y}$;
\item si les deux valeurs sont égales, $\mathbf{x}$ et $\mathbf{y}$ sont optimaux, et une ressource qui n'est pas entièrement utilisée a un prix nul.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Comme $\mathbf{x}\geq\mathbf{0}$ et $\mathbf{y}\geq\mathbf{0}$, on peut multiplier les inégalités sans en changer le sens:
$$\mathbf{c}^T\mathbf{x}\leq\left(\mathbf{A}^T\mathbf{y}\right)^T\mathbf{x}=\mathbf{y}^T\mathbf{Ax}\leq\mathbf{y}^T\mathbf{b}$$

2. Si les deux valeurs sont égales, aucun autre $\mathbf{x}$ ne peut dépasser $\mathbf{b}^T\mathbf{y}$, et aucun autre $\mathbf{y}$ ne peut descendre au-dessous de $\mathbf{c}^T\mathbf{x}$. De plus, toutes les inégalités ci-dessus sont des égalités, donc $\mathbf{y}^T(\mathbf{b}-\mathbf{Ax})=0$. C'est une somme de termes positifs ou nuls: chacun est nul, donc $y_i=0$ dès que la ressource $i$ n'est pas épuisée.
\end{proof}

Les variables duales sont des \textbf{prix implicites}, comme les multiplicateurs de Lagrange. Une heure de machine supplémentaire augmenterait le profit de 10~euros, une heure de travail de 20~euros, tant que le même sommet reste optimal. L'atelier sait donc combien il peut payer une heure supplémentaire: moins de 20~euros. La programmation linéaire sert ainsi à organiser une production, un transport ou un emploi du temps, et elle montre qu'un problème d'allocation contient toujours, cachée, une question de prix.
"""

DOUBLES = r"""
Une intégrale simple mesure une aire; une \textbf{intégrale double} mesure un volume, celui qui est compris entre un domaine du plan et la surface représentative d'une fonction $f(x,y)$. On la calcule en deux étapes: on fixe d'abord une variable, on intègre par rapport à l'autre, puis on intègre le résultat.

\begin{proposition}[Calcul d'une intégrale double]
Soit $f$ une fonction continue sur le domaine $D$ des points $(x,y)$ tels que $a\leq x\leq b$ et $g(x)\leq y\leq h(x)$, où $g$ et $h$ sont continues, avec $g\leq h$. Alors:
\[ \iint_Df(x,y)\,dx\,dy=\int_a^b\left(\int_{g(x)}^{h(x)}f(x,y)\,dy\right)dx. \]
Si $D$ est un rectangle, on peut intégrer dans l'ordre que l'on veut. Si, de plus, $f(x,y)=u(x)v(y)$, l'intégrale double est le produit de deux intégrales simples.
\end{proposition}

Cet énoncé, dû à Guido Fubini, est admis; la dernière affirmation en découle aussitôt, puisque $u(x)$ est une constante lorsqu'on intègre par rapport à $y$. Les économistes s'en servent surtout en probabilités, pour deux variables aléatoires. Supposons que deux clients arrivent dans une agence à des instants $X$ et $Y$ indépendants, répartis uniformément entre 0 et 1~heure. Quelle est la probabilité que le second arrive moins de 20~minutes après le premier? La densité du couple vaut 1 sur le carré unité: la probabilité est donc l'aire du domaine où $0\leq y-x\leq\frac13$. En retranchant du triangle $y\geq x$, d'aire $\frac12$, le triangle $y\geq x+\frac13$, dont les côtés mesurent $\frac23$, on trouve $\frac12-\frac12\times\frac49=\frac{5}{18}\approx0.28$. Par le calcul, l'aire de ce second triangle s'écrit:
$$\int_0^{2/3}\left(\int_{x+1/3}^{1}dy\right)dx=\int_0^{2/3}\left(\frac23-x\right)dx=\frac29$$
"""

PARTIES_ECO = {   # pages reprises d'econometrie : (titre, texte LaTeX) ajoutés après la dernière partie, puis points à retenir
    '1.4.1.3': [("Résoudre un système linéaire: méthode de Gauss et formules de Cramer", SYSTEMES)],
    '1.4.2.4': [("Intégrales doubles", DOUBLES)],
    '1.4.2.8': [("Programmation linéaire, simplexe et dualité", PROGLIN)],
}
RETENIR_ECO = {
    '1.4.1.3': "Un système linéaire carré a une solution unique si, et seulement si, son déterminant est non nul ; la méthode de Gauss ou les formules de Cramer la donnent.",
    '1.4.2.4': "Une intégrale double se calcule par deux intégrales simples successives ; elle sert surtout à calculer des probabilités sur un couple de variables.",
    '1.4.2.8': "En programmation linéaire, l’optimum est atteint sur un sommet du domaine, et les variables duales donnent le prix implicite de chaque ressource.",
}

# =============================================================================================
# 1.1.1.2.2 : schémas de reproduction ; 5.1.2.1.1 : Theil et Atkinson ; 5.3.4.1.1 : lieux centraux
# =============================================================================================
MARX = r"""
Marx ne se contente pas d'étudier la répartition: au livre~II du \emph{Capital}, publié par Engels après sa mort, il se demande comment une économie capitaliste peut se reproduire d'une année sur l'autre. Ses \textbf{schémas de reproduction} distinguent deux sections. La première produit les moyens de production, machines et matières premières; la seconde, les biens de consommation. La valeur produite par chacune est la somme du capital constant utilisé $c$, des salaires $v$ et de la plus-value $\pi$.

\begin{proposition}[Schémas de reproduction]
Les deux sections produisent $W_1=c_1+v_1+\pi_1$ et $W_2=c_2+v_2+\pi_2$. Les salariés dépensent tout leur revenu en biens de consommation.
\begin{enumerate}
\item Si les capitalistes consomment toute la plus-value (reproduction simple), les deux marchés sont équilibrés si et seulement si $v_1+\pi_1=c_2$.
\item Si une partie de la plus-value sert à augmenter le capital constant de $\Delta c_1$ et $\Delta c_2$ (reproduction élargie), l'équilibre du marché des moyens de production exige $v_1+\pi_1=c_2+\Delta c_1+\Delta c_2$.
\end{enumerate}
\end{proposition}
\begin{proof}
1. La demande de moyens de production est $c_1+c_2$, celle de biens de consommation $v_1+\pi_1+v_2+\pi_2$. L'égalité $W_1=c_1+c_2$ équivaut à $v_1+\pi_1=c_2$, et l'égalité $W_2=v_1+\pi_1+v_2+\pi_2$ aussi: les deux conditions n'en font qu'une.

2. La demande de moyens de production devient $c_1+c_2+\Delta c_1+\Delta c_2$. En l'égalant à $W_1$, on obtient la condition annoncée.
\end{proof}

Marx prend pour exemple une première section où $c_1=4000$, $v_1=1000$ et $\pi_1=1000$, et une seconde où $c_2=2000$, $v_2=500$ et $\pi_2=500$: l'équilibre est vérifié, puisque $1000+1000=2000$. Mais rien ne garantit cette égalité dans une économie où chaque capitaliste décide seul de ce qu'il investit. La croissance équilibrée est possible, elle n'est jamais assurée: une crise peut naître d'une simple disproportion entre les deux sections. Cette analyse annonce les tableaux entrées-sorties de Leontief, présentés à la section 5.1.3.2.2, et les modèles de croissance à deux secteurs.
"""

THEIL = r"""
L'indice de Gini a deux limites. Deux répartitions très différentes peuvent avoir le même indice, lorsque leurs courbes de Lorenz se croisent, et l'indice ne dit pas quelle part des inégalités sépare les groupes et quelle part les traverse. D'autres mesures y répondent. L'\textbf{indice de Theil}, du nom de l'économiste néerlandais Henri Theil, se décompose exactement entre inégalités internes aux groupes et inégalités entre groupes. L'\textbf{indice d'Atkinson} rend explicite le jugement de valeur caché dans toute mesure: \cite{Atkinson1970} demande quel revenu, distribué également à tous, donnerait à la société le même bien-être que la répartition observée.

\begin{proposition}[Indices de Theil et d'Atkinson]
Soit $n$ revenus $y_i>0$, de moyenne $\mu$. L'indice de Theil est $T=\frac1n\sum_i\frac{y_i}{\mu}\ln\frac{y_i}{\mu}$. Pour une aversion à l'inégalité $\varepsilon>0$, l'indice d'Atkinson est $A_\varepsilon=1-\frac{y_\varepsilon}{\mu}$, où le revenu également réparti équivalent $y_\varepsilon$ vérifie $u(y_\varepsilon)=\frac1n\sum_iu(y_i)$, avec $u(y)=\frac{y^{1-\varepsilon}}{1-\varepsilon}$ si $\varepsilon\neq1$ et $u(y)=\ln y$ si $\varepsilon=1$.
\begin{enumerate}
\item $T\geq0$ et $0\leq A_\varepsilon<1$; ces indices sont nuls si et seulement si tous les revenus sont égaux.
\item Si la population est partagée en groupes $g$, de revenu moyen $\mu_g$, d'indice $T_g$, et dont la part dans le revenu total est $s_g$, alors:
\[ T=\sum_gs_g\,T_g+\sum_gs_g\ln\frac{\mu_g}{\mu}. \]
\end{enumerate}
\end{proposition}
\begin{proof}
1. Les $\frac{y_i}{\mu}$ ont pour moyenne 1 et la fonction $x\mapsto x\ln x$ est strictement convexe: d'après l'inégalité de Jensen, $T\geq1\times\ln1=0$, avec égalité si et seulement si tous les revenus sont égaux. De même, $u$ est strictement concave et croissante: $u(y_\varepsilon)\leq u(\mu)$, donc $y_\varepsilon\leq\mu$, avec égalité dans le même cas. Enfin, $y_\varepsilon$ est supérieur ou égal au plus petit revenu, donc strictement positif, d'où $A_\varepsilon<1$.

2. Pour un individu $i$ du groupe $g$, $\ln\frac{y_i}{\mu}=\ln\frac{y_i}{\mu_g}+\ln\frac{\mu_g}{\mu}$. On multiplie par la part $\frac{y_i}{n\mu}$ de cet individu dans le revenu total et on additionne. Dans le groupe $g$, d'effectif $n_g$, on a $\frac{y_i}{n\mu}=s_g\,\frac{y_i}{n_g\mu_g}$: la première somme donne $s_gT_g$, la seconde $s_g\ln\frac{\mu_g}{\mu}$.
\end{proof}

Prenons quatre revenus de 10, 20, 30 et 40. Le Gini vaut 0.25 et l'indice de Theil 0.106. Si les deux premiers habitent une région et les deux autres une autre, l'écart entre régions explique 77~\%{} de ce total. L'indice d'Atkinson vaut 0.056 pour $\varepsilon=0.5$, 0.115 pour $\varepsilon=1$ et 0.232 pour $\varepsilon=2$: une société très sensible au sort des plus pauvres renoncerait à 23~\%{} de son revenu pour obtenir l'égalité, une société peu sensible à 6~\%{} seulement. Mesurer les inégalités suppose donc déjà une idée de la justice, sujet de la section 3.2.2.2.4.
"""

CHRISTALLER = r"""
Avant ces modèles, la \textbf{théorie des lieux centraux} du géographe allemand Walter Christaller, publiée en 1933 et reprise par August Lösch, expliquait déjà la taille et l'espacement des villes. Sur une plaine homogène, chaque commerce a besoin d'un nombre minimal de clients, et les clients refusent d'aller trop loin. Une boulangerie se rentabilise avec quelques centaines d'habitants, un hôpital universitaire avec des centaines de milliers. Les zones de marché s'organisent en hexagones, la figure la plus proche du cercle qui recouvre le plan sans laisser de vide. Les villes forment alors une hiérarchie: beaucoup de bourgs offrent les services courants, quelques villes ajoutent des services plus rares, une métropole les propose tous. Dans la version la plus simple, chaque centre dessert une zone trois fois plus vaste que celle du niveau inférieur, de sorte que le nombre de centres est divisé par trois à chaque échelon. \cite{FujitaKrugmanVenables1999} reconnaissent la valeur descriptive de cette théorie, mais lui reprochent de ne pas dire comment les décisions des entreprises et des ménages font naître une telle hiérarchie: c'est ce que leurs propres modèles cherchent à établir.
"""

IPM = r"""
L'\textbf{indice de pauvreté multidimensionnelle} complète la pauvreté monétaire, en comptant les privations que subit chaque ménage. Selon le \cite{PNUD2026IPM}, il retient dix indicateurs répartis en trois domaines de même poids: la santé (nutrition, mortalité infantile), l'éducation (années de scolarité, fréquentation de l'école) et le niveau de vie (électricité, eau, assainissement, combustible de cuisine, logement, biens possédés). Une personne est pauvre si elle est privée d'au moins un tiers des indicateurs, compte tenu de leur poids. L'indice est le produit de deux nombres: la proportion $H$ de pauvres et l'intensité $A$ de leur pauvreté, c'est-à-dire la part moyenne des privations qu'ils subissent. Si 40~\%{} de la population est pauvre et subit en moyenne la moitié des privations, l'indice vaut $0.40\times0.50=0.20$. Il diminue donc lorsque les plus démunis obtiennent l'eau courante, même s'ils restent pauvres, ce qu'un simple taux de pauvreté ne verrait pas. En 2026, 1.2~milliard de personnes, soit 18.9~\%{} de la population des 108~pays étudiés, vivent dans une pauvreté multidimensionnelle aiguë: c'est la première hausse depuis la création de l'indice en 2010.
"""


def _retenir_final(P):
    """Retire et renvoie l'encadré « À retenir » de la dernière partie."""
    x = P[-1][1]
    i, j = x.index('\\begin{retenir}'), x.index('\\end{retenir}') + len('\\end{retenir}')
    assert not x[j:].strip(), 'texte après « À retenir »'
    P[-1][1] = x[:i].rstrip() + '\n'
    return x[i:j]


def _completer(ret, ajout):
    k = ret.rindex('\\end{retenir}')
    return ret[:k].rstrip() + ajout + '\n' + ret[k:]


def placer(arbres):
    """Après toutes les autres passes d'étoffage : numéros définitifs, sauf 1.4.2.9 et 1.4.3.8, encore en 1.3.2.7 et 1.3.2.8."""
    import faits_113
    faits_113.inserer(arbres)
    pages = {p['id']: p for ch in arbres for se in ch['sections'] for su in se['sous'] for p in su['pages']}
    norme = lambda t: t.replace('’', "'")

    def partie(pid, debut):
        L = [x for x in pages[pid]['parties'] if norme(x[0]).startswith(norme(debut))]
        assert len(L) == 1, (pid, debut, [x[0] for x in pages[pid]['parties']])
        return L[0]

    def avant(pid, debut, ancre, texte):
        x = partie(pid, debut)
        assert x[1].count(ancre) == 1, (pid, ancre[:60], x[1].count(ancre))
        x[1] = x[1].replace(ancre, texte.strip() + '\n\n' + ancre)

    # contrôle optimal
    P = pages['1.3.2.7']['parties']
    ret = _completer(_retenir_final(P), RET_1429)
    P.append(["Contrôle optimal: le principe du maximum".replace("'", '’'), '\n' + CONTROLE.strip() + '\n\n' + ret + '\n'])
    # Ramsey : le focus de la règle d'or devient une partie ; ce qui le suit (exercice, points à retenir) l'accompagne
    P = pages['5.2.1.3']['parties']
    x = P[-1]
    m = re.search(r"\\begin\{focus\}\s*\\textbf\{Épargne optimale et règle d['’]or modifiée.*?\\end\{focus\}", x[1], re.S)
    assert m, 'focus Ramsey introuvable'
    suite = x[1][m.end():].strip()
    x[1] = x[1][:m.start()].rstrip() + '\n'
    k = suite.rindex('\\end{retenir}')
    P.append([norme(TITRE_RAMSEY).replace("'", '’'), '\n' + RAMSEY.strip() + '\n\n' + suite[:k].rstrip() + RET_5213 + '\n' + suite[k:] + '\n'])
    # Marx, Theil, Christaller, justice
    P = pages['1.1.1.2']['parties']   # titre à part : quatre paragraphes au plus par titre
    k = [i for i, x in enumerate(P) if norme(x[0]).startswith('Ricardo et Marx')]
    assert len(k) == 1
    P.insert(k[0] + 1, ['La reproduction du capital chez Marx', '\n' + MARX.strip() + '\n'])
    avant('6.4.2.1', 'Mesurer le développement', 'Les rapports récents du PNUD', IPM)
    x = partie('5.1.2.1', 'Mesurer les inégalités')
    # l'introduction rejoint le paragraphe qui précède
    assert not x[1].rstrip().endswith('}'), x[1][-60:]
    x[1] = x[1].rstrip() + ' ' + THEIL.strip() + '\n'
    x = partie('5.1.2.2', 'Impôt et prélèvements sociaux')
    b = x[1].strip().split('\n\n')
    b[0] = b[0].rstrip() + " Le degré de redistribution souhaitable dépend de l'idée que l'on se fait de la justice: l'utilitarisme, Rawls, Nozick et Sen donnent des réponses différentes, présentées à la section 3.2.2.2.4."
    x[1] = '\n' + '\n\n'.join(b) + '\n'
    x = partie('5.3.4.1', 'Les fondements théoriques')
    assert not x[1].rstrip().endswith('}'), x[1][-60:]
    x[1] = x[1].rstrip() + ' ' + CHRISTALLER.strip() + '\n'

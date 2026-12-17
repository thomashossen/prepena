"""Audit de couverture, lot 3 (17 décembre 2026) : pages nouvelles 1.3.2.6 (outils quantitatifs, proposition no 30)
et 2.3.2.5 (travaux d'inventaire, proposition no 31). Références dans corrections_bib.NOUVELLES (bloc « lot 3 »)."""

# =============================================================================================
# 1.3.2.6 Les outils quantitatifs : taux, indices et contributions
# =============================================================================================

TITRE_1326 = "Les outils quantitatifs: taux, indices et contributions"

INTRO_1326 = r"""\noindent Toutes les épreuves d'économie demandent de lire et de manier des chiffres: une note opérationnelle s'appuie sur des séries du dossier, une question à réponse courte attend un ordre de grandeur juste, une dissertation gagne en force quand un taux est correctement interprété. Les erreurs les plus fréquentes ne tiennent pas à la difficulté des calculs, mais à la confusion des notions: additionner des taux de croissance, confondre une variation en points et une variation en pourcentage, comparer des valeurs sans les déflater, lire une moyenne comme une médiane. Cette page rassemble les outils élémentaires, établit les quelques résultats qui les fondent et en montre l'usage sur des exemples chiffrés; un générateur d'exercices permet ensuite de s'entraîner."""

P1326_TAUX = r"""Le \textbf{taux de variation} d'une grandeur entre deux dates rapporte sa variation à sa valeur initiale: $t=(V_1-V_0)/V_0$, et le \textbf{coefficient multiplicateur} vaut $1+t=V_1/V_0$. Deux règles évitent la plupart des erreurs. D'une part, les taux successifs ne s'additionnent pas, ils se composent: une hausse de 10~\%{} suivie d'une baisse de 10~\%{} donne $1.1\times0.9=0.99$, soit une baisse de 1~\%. D'autre part, la variation d'un taux s'exprime en \textbf{points}: un taux de chômage qui passe de 7~\%{} à 8~\%{} augmente d'un point, mais de 14.3~\%{} en valeur relative.

Le SMIC en donne une illustration. Revalorisé de 1.18~\%{} au 1\up{er}~janvier 2026, de 11.88 à 12.02 euros de l'heure, selon le \cite{InfoGouv2025SMIC}, il l'a été de nouveau de 2.41~\%{} au 1\up{er}~juin 2026, d'après le \cite{InfoGouv2026SMICJuin}. La hausse cumulée n'est pas de $1.18+2.41=3.59~\%$, mais de $1.0118\times1.0241-1\approx3.62~\%$, ce que confirme le passage du SMIC mensuel brut de 1~801.80 euros avant le 1\up{er}~janvier à 1~867.02 euros au 1\up{er}~juin: $1~867.02/1~801.80\approx1.0362$.

Pour résumer une évolution sur plusieurs périodes, on calcule le \myind{taux de croissance annuel moyen}, taux constant qui conduirait de la valeur initiale à la valeur finale.

\begin{proposition}[Taux de croissance annuel moyen]
Une grandeur passe de $V_0$ à $V_n$ en $n$ périodes, avec des taux successifs $t_1,\dots,t_n$. Alors:
\begin{enumerate}
\item Le taux de croissance annuel moyen vaut $g=\Bigl(\dfrac{V_n}{V_0}\Bigr)^{1/n}-1=\Bigl[\prod_{k=1}^n(1+t_k)\Bigr]^{1/n}-1$;
\item Il est inférieur ou égal à la moyenne arithmétique des taux, avec égalité si et seulement si tous les taux sont égaux;
\item Pour des taux faibles, $g\approx\dfrac{1}{n}\ln\dfrac{V_n}{V_0}$, et le temps de doublement à taux constant $g$, égal à $\ln2/\ln(1+g)$, vaut approximativement $70/(100g)$ années: c'est la \og règle de 70\fg{}.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Le taux de croissance annuel moyen est, par définition, le taux constant $g$ qui conduit de $V_0$ à $V_n$ en $n$ périodes: il vérifie donc $V_0(1+g)^n=V_n$, c'est-à-dire $(1+g)^n=V_n/V_0$. Les deux membres étant positifs, on peut les élever à la puissance $1/n$, ce qui donne $1+g=(V_n/V_0)^{1/n}$ et la première expression de $g$. Par ailleurs, chaque période multiplie la grandeur par $1+t_k$, de sorte que $V_n=V_0(1+t_1)\cdots(1+t_n)$, soit $V_n/V_0=\prod_{k=1}^n(1+t_k)$: en remplaçant $V_n/V_0$ par ce produit, on obtient la seconde expression.

2. Les coefficients multiplicateurs $1+t_k$ sont des nombres positifs, puisqu'une grandeur positive le reste. Or, pour des nombres positifs, la moyenne géométrique est toujours inférieure ou égale à la moyenne arithmétique, ce qui donne ici:
$$\Bigl[\prod_{k=1}^n(1+t_k)\Bigr]^{1/n}\leq\frac1n\sum_{k=1}^n(1+t_k)=1+\frac1n\sum_{k=1}^nt_k$$
D'après le premier point, le membre de gauche vaut $1+g$; en retranchant 1 aux deux membres, on obtient $g\leq\frac1n\sum_kt_k$. L'inégalité entre les deux moyennes étant une égalité si et seulement si tous les nombres sont égaux, on a $g=\frac1n\sum_kt_k$ si et seulement si tous les coefficients $1+t_k$, donc tous les taux, sont égaux.

3. En prenant le logarithme des deux membres de l'égalité $(1+g)^n=V_n/V_0$, on obtient $n\ln(1+g)=\ln(V_n/V_0)$, soit $\ln(1+g)=\frac1n\ln\frac{V_n}{V_0}$. Lorsque $g$ est proche de 0, $\ln(1+g)$ est proche de $g$, d'où l'approximation annoncée. Enfin, une grandeur qui croît au taux constant $g$ double au bout de $T$ périodes lorsque $(1+g)^T=2$; en prenant à nouveau le logarithme, $T\ln(1+g)=\ln2$, soit $T=\ln2/\ln(1+g)$. Avec la même approximation et $\ln2\approx0.693$, on obtient $T\approx0.693/g$, que l'on arrondit à $0.70/g$, c'est-à-dire à $70/(100g)$.
\end{proof}

\noindent Après une hausse de 10~\%{} et une baisse de 10~\%, le taux annuel moyen vaut $\sqrt{0.99}-1\approx-0.50~\%$, alors que la moyenne arithmétique des taux est nulle. Une économie qui croît de 2~\%{} par an double son produit en 35 ans environ, une économie qui croît de 7~\%{} en 10 ans: de petites différences de taux produisent, en longue période, de grandes différences de niveau."""

P1326_INDICES = r"""Une grandeur en \textbf{valeur} mêle l'évolution des quantités et celle des prix. Le partage volume-prix repose sur des indices, qui pondèrent les évolutions élémentaires par des quantités ou des prix de référence. Pour un panier de biens de prix $p$ et de quantités $q$, aux dates 0 et 1, l'\myind{indice de Laspeyres} pondère par la structure de la date de base, l'indice de Paasche par celle de la date courante:
\[ L_p=\frac{\sum p_1q_0}{\sum p_0q_0},\qquad P_p=\frac{\sum p_1q_1}{\sum p_0q_1},\qquad L_q=\frac{\sum p_0q_1}{\sum p_0q_0},\qquad P_q=\frac{\sum p_1q_1}{\sum p_1q_0}, \]
et l'indice de Fisher est la moyenne géométrique des deux: $F_p=\sqrt{L_pP_p}$ et $F_q=\sqrt{L_qP_q}$.

\begin{proposition}[Partage volume-prix]
Soit $I_V=\sum p_1q_1/\sum p_0q_0$ l'indice de valeur. Alors:
\begin{enumerate}
\item $I_V=L_q\times P_p=P_q\times L_p$: un indice de volume de Laspeyres s'associe à un indice de prix de Paasche, et inversement;
\item $I_V=F_q\times F_p$: les indices de Fisher décomposent aussi exactement la valeur;
\item Déflater une valeur par un indice de prix de Paasche donne un volume de Laspeyres.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Il suffit de multiplier les deux indices et de constater qu'un facteur commun se simplifie. Le numérateur de $L_q$, $\sum p_0q_1$, est aussi le dénominateur de $P_p$, si bien que:
$$L_q\times P_p=\frac{\sum p_0q_1}{\sum p_0q_0}\times\frac{\sum p_1q_1}{\sum p_0q_1}=\frac{\sum p_1q_1}{\sum p_0q_0}=I_V$$
De la même manière, le dénominateur de $P_q$, $\sum p_1q_0$, est le numérateur de $L_p$, ce qui donne:
$$P_q\times L_p=\frac{\sum p_1q_1}{\sum p_1q_0}\times\frac{\sum p_1q_0}{\sum p_0q_0}=\frac{\sum p_1q_1}{\sum p_0q_0}=I_V$$

2. On part de la définition des indices de Fisher, puis on regroupe les quatre facteurs placés sous la racine en deux produits qui valent chacun $I_V$ d'après le premier point:
$$F_q\times F_p=\sqrt{L_qP_q}\times\sqrt{L_pP_p}=\sqrt{(L_qP_p)\times(P_qL_p)}=\sqrt{I_V\times I_V}=I_V$$

3. Déflater une valeur par un indice de prix consiste à diviser l'indice de valeur par cet indice de prix. D'après le premier point, $I_V=L_q\times P_p$: en divisant les deux membres par $P_p$, on obtient $I_V/P_p=L_q$, qui est bien un indice de volume de Laspeyres.
\end{proof}

\noindent Soit deux biens, aux prix 10 et 20 et aux quantités 5 et 5 à la date 0, aux prix 12 et 20 et aux quantités 5 et 6 à la date 1. La dépense passe de 150 à 180, soit un indice de valeur de 1.20. L'indice de volume de Laspeyres vaut $170/150\approx1.133$ et l'indice de prix de Paasche $180/170\approx1.059$; l'indice de prix de Laspeyres vaut $160/150\approx1.067$ et l'indice de volume de Paasche $180/160=1.125$; les indices de Fisher valent environ 1.063 pour les prix et 1.129 pour les volumes, et chacun de ces couples redonne 1.20. L'écart entre Laspeyres et Paasche vient de ce que la quantité du bien dont le prix n'a pas augmenté a progressé: les consommateurs substituent les biens devenus relativement moins chers, ce qui conduit l'indice de Laspeyres des prix, à pondération fixe, à surestimer la hausse du coût de la vie.

Les comptables nationaux limitent cet effet en changeant de pondération chaque année. Dans les comptes nationaux, annuels comme trimestriels, les grandeurs en volume sont publiées aux prix de l'année précédente chaînés, selon l'\cite{INSEEPrixChaines}: l'évolution de chaque année est calculée aux prix de l'année précédente, puis les évolutions successives sont enchaînées. L'\cite{OFCE2025Chainage} rappelle que les comptes français sont publiés ainsi depuis 2007 et que les séries en volume chaîné ne sont pas additives: le PIB en volume n'est pas exactement la somme de ses composantes en volume."""

P1326_CONTRIBUTIONS = r"""Pour expliquer la croissance d'un agrégat, on calcule la \textbf{contribution} de chacune de ses composantes: c'est, selon l'\cite{INSEE2009Contributions}, le produit du taux de croissance de la composante par son poids dans l'agrégat à la date précédente.

\begin{proposition}[Additivité des contributions]
Soit un agrégat $X=\sum_iX_i$, de taux de croissance $g$, dont les composantes croissent aux taux $g_i$. Si $c_i=\dfrac{X_{i,0}}{X_0}\,g_i$ désigne la contribution de la composante $i$, alors $g=\sum_ic_i$: la croissance de l'agrégat est la somme des contributions, et la contribution d'une composante qui se retranche de l'agrégat, comme les importations dans le PIB, est comptée négativement.
\end{proposition}
\begin{proof}
Partons de la définition du taux de croissance de l'agrégat entre les dates 0 et 1:
$$g=\frac{X_1-X_0}{X_0}$$
Comme l'agrégat est, à chaque date, la somme de ses composantes, sa variation $X_1-X_0$ est la somme des variations des composantes, ce qui permet d'écrire:
$$g=\frac{\sum_i(X_{i,1}-X_{i,0})}{X_0}=\sum_i\frac{X_{i,1}-X_{i,0}}{X_0}$$
Pour faire apparaître le taux de croissance de chaque composante, on multiplie et on divise chaque terme de cette somme par $X_{i,0}$, supposé non nul, ce qui ne change pas sa valeur:
$$\frac{X_{i,1}-X_{i,0}}{X_0}=\frac{X_{i,0}}{X_0}\times\frac{X_{i,1}-X_{i,0}}{X_{i,0}}=\frac{X_{i,0}}{X_0}\,g_i=c_i$$
En additionnant ces égalités pour toutes les composantes, on obtient bien $g=\sum_ic_i$. Enfin, une composante qui se retranche de l'agrégat, comme les importations $M$ dans le PIB, peut être traitée comme une composante égale à $-M$: le même calcul s'applique, avec un poids $-M_0/X_0$ négatif, si bien que sa contribution est de signe opposé à son taux de croissance.
\end{proof}

\noindent Soit un PIB dont la consommation représente 53~\%, l'investissement 23~\%, la consommation publique 24~\%, les exportations et les importations 32~\%{} chacune. Si ces composantes croissent respectivement de 1~\%, $-1.5$~\%, 1.5~\%, 2~\%{} et 1~\%, leurs contributions valent 0.53, $-0.345$, 0.36, 0.64 et $-0.32$ point, et le PIB croît de 0.865~\%: le commerce extérieur contribue pour 0.32 point, bien que les importations aient progressé. La même publication de l'\cite{INSEE2009Contributions} précise que l'additivité n'est exacte que pour des valeurs ou des volumes à prix fixes; avec des volumes chaînés, le calcul fondé sur le poids en valeur de l'année précédente en fournit une approximation précise.

Les distributions appellent d'autres outils. La \textbf{moyenne} est sensible aux valeurs extrêmes, la \textbf{médiane}, qui partage la population en deux moitiés égales, ne l'est pas: dans une distribution des revenus étalée vers le haut, la moyenne dépasse la médiane, et l'écart mesure en partie la concentration au sommet. Les \textbf{déciles} partagent la population en dix groupes d'effectifs égaux; le rapport interdécile $D9/D1$ compare le revenu plancher des 10~\%{} les plus aisés au revenu plafond des 10~\%{} les plus modestes et résume la dispersion sans dépendre des extrêmes, tandis que l'indice de Gini, présenté au cinquième chapitre, résume toute la courbe de Lorenz. Enfin, une \textbf{échelle logarithmique}, où des distances égales représentent des rapports égaux, fait apparaître une croissance à taux constant comme une droite: elle convient à la lecture des séries longues, alors qu'une échelle arithmétique exagère visuellement les variations récentes d'une grandeur qui croît exponentiellement."""

RET_1326 = r"""\begin{retenir}
Les taux successifs se composent et ne s'additionnent pas: les deux revalorisations du SMIC de 2026, de 1.18~\%{} et 2.41~\%{} selon le \cite{InfoGouv2025SMIC} et le \cite{InfoGouv2026SMICJuin}, font 3.62~\%{} et non 3.59~\%; le taux de croissance annuel moyen $(V_n/V_0)^{1/n}-1$ est inférieur à la moyenne arithmétique des taux, et le temps de doublement vaut environ $70/(100g)$ années. Un indice de valeur se décompose exactement en volume de Laspeyres et prix de Paasche, ou en indices de Fisher, et les comptes nationaux sont publiés aux prix de l'année précédente chaînés selon l'\cite{INSEEPrixChaines}, au prix de la non-additivité des volumes que rappelle l'\cite{OFCE2025Chainage}. La contribution d'une composante à la croissance est le produit de son poids initial par son taux de croissance, et les contributions s'additionnent exactement en valeur, approximativement en volume chaîné selon l'\cite{INSEE2009Contributions}; la médiane et le rapport interdécile résistent aux valeurs extrêmes, contrairement à la moyenne.
\end{retenir}"""

PAGE_1326 = (TITRE_1326, INTRO_1326, [
    ("Taux de variation, points et taux de croissance annuel moyen", P1326_TAUX),
    ("Valeur, volume et prix: les indices et le partage volume-prix", P1326_INDICES),
    ("Contributions à la croissance et lecture des distributions", P1326_CONTRIBUTIONS + "\n\n" + RET_1326),
])

# =============================================================================================
# 2.3.2.5 Les travaux d'inventaire
# =============================================================================================

TITRE_2325 = "Les travaux d'inventaire"

INTRO_2325 = r"""\noindent La comptabilité tenue au fil de l'exercice enregistre des flux: achats, ventes, encaissements, décaissements. À la clôture, ces enregistrements ne suffisent pas à donner une image fidèle du patrimoine et du résultat: des immobilisations se sont usées, des créances risquent de ne pas être payées, des charges payées concernent l'exercice suivant, des produits acquis n'ont pas encore été facturés. Les \myind{travaux d'inventaire} corrigent ces écarts. Cette page en présente les principes, puis les quatre familles d'écritures: amortissements, dépréciations, provisions et régularisations; un générateur d'exercices permet de s'y entraîner."""

P2325_PRINCIPES = r"""Les travaux d'inventaire appliquent trois principes comptables. L'\textbf{indépendance des exercices} impose de rattacher à chaque exercice les charges et les produits qui le concernent, et eux seuls, quelle que soit la date de leur paiement. La \textbf{prudence} conduit à constater les pertes probables dès qu'elles sont connues, mais à ne comptabiliser les gains qu'une fois réalisés. L'\textbf{image fidèle}, enfin, est l'objectif d'ensemble que vérifie le commissaire aux comptes lorsqu'il certifie les comptes.

Ces règles figurent dans le plan comptable général, règlement de l'Autorité des normes comptables n\textsuperscript{o}~2014-03, profondément modernisé par le règlement n\textsuperscript{o}~2022-06. Selon \cite{Crowe2025ANC}, ce règlement, homologué par arrêté du 26 décembre 2023, s'applique obligatoirement aux exercices ouverts à compter du 1\up{er}~janvier 2025, une application anticipée étant possible dès 2024; il met à jour la nomenclature des comptes et supprime les modèles d'états financiers du système développé. D'après la synthèse de \cite{LefebvreDalloz2025PCG}, il retient aussi une nouvelle définition du résultat exceptionnel et supprime les comptes de transferts de charges. Les écritures d'inventaire présentées ici n'en sont pas modifiées dans leur principe."""

P2325_AMORTISSEMENTS = r"""L'\textbf{amortissement} constate la consommation des avantages économiques d'une immobilisation sur sa durée d'utilisation: chaque année, une dotation aux amortissements est portée en charge et la valeur nette comptable de l'immobilisation diminue d'autant. Le mode \textbf{linéaire} répartit la base amortissable également sur la durée, au prorata du temps la première année; une machine de 10~000 euros amortie sur cinq ans donne lieu à une dotation annuelle de 2~000 euros. L'\myind{amortissement dégressif}, admis par l'administration fiscale pour certains biens d'équipement, concentre les dotations sur les premières années: le taux dégressif est égal au taux linéaire multiplié par un coefficient de 1.25 lorsque la durée normale d'utilisation est de trois ou quatre ans, de 1.75 lorsqu'elle est de cinq ou six ans et de 2.25 au-delà, selon la \cite{BOFiPDegressif}, qui précise qu'il s'applique à la valeur résiduelle de l'immobilisation. Lorsque le dégressif fiscal excède l'amortissement comptable, le complément est comptabilisé en amortissements dérogatoires, d'après la \cite{BOFiPDegressifRegime}.

\begin{proposition}[Passage du dégressif au linéaire]
Une immobilisation de valeur $V$ est amortie sur $n$ années au taux dégressif $t_d=c/n$, où $c>1$ est le coefficient, appliqué à la valeur nette comptable du début de chaque année; l'entreprise passe à l'amortissement linéaire de la valeur résiduelle sur la durée restante dès que celui-ci devient supérieur à l'annuité dégressive. Alors:
\begin{enumerate}
\item Après $k$ annuités dégressives, la valeur nette comptable vaut $V(1-t_d)^k$;
\item L'entreprise passe au linéaire au début de la première année $k+1$ pour laquelle la durée restante, $n-k$, est inférieure ou égale à $1/t_d=n/c$;
\item La somme des annuités égale $V$: la valeur nette comptable est nulle à la fin de la durée d'utilisation.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Notons $V_k$ la valeur nette comptable après $k$ annuités dégressives, avec $V_0=V$. L'annuité dégressive de l'année $k+1$ est égale à $t_dV_k$; une fois celle-ci déduite, il reste $V_{k+1}=V_k-t_dV_k=(1-t_d)V_k$. La valeur nette comptable est donc multipliée par $1-t_d$ chaque année: c'est une suite géométrique de raison $1-t_d$ et de premier terme $V$, si bien que $V_k=V(1-t_d)^k$.

2. Au début de l'année $k+1$, l'entreprise compare l'annuité dégressive, $t_dV_k$, à l'annuité linéaire qui amortirait la valeur résiduelle $V_k$ sur les $n-k$ années restantes, $V_k/(n-k)$. Comme $V_k$ est strictement positif, on peut diviser les deux annuités par $V_k$ sans changer leur ordre: l'annuité linéaire est au moins égale à l'annuité dégressive si et seulement si $\frac{1}{n-k}\geq t_d$, c'est-à-dire, en passant aux inverses de ces deux nombres positifs, si et seulement si $n-k\leq\frac1{t_d}=\frac nc$ (en cas d'égalité, les deux annuités coïncident et le choix est indifférent). Cette année existe toujours: pour $k=n-1$, la durée restante vaut 1, ce qui est inférieur à $n/c$ dès que $c\leq n$, comme c'est le cas des coefficients fiscaux, au plus égaux à 2.25 pour des durées d'au moins trois ans. Enfin, comme la durée restante $n-k$ diminue d'une unité chaque année, la condition, une fois remplie, le reste les années suivantes: l'entreprise ne revient jamais au dégressif.

3. Supposons que l'entreprise passe au linéaire au début de l'année $k+1$. Les $k$ premières annuités, dégressives, ont fait passer la valeur nette comptable de $V$ à $V_k$: elles ont donc amorti au total $V-V_k$. Les $n-k$ annuités linéaires suivantes valent chacune $V_k/(n-k)$, soit au total $(n-k)\times\frac{V_k}{n-k}=V_k$. La somme de toutes les annuités vaut donc $(V-V_k)+V_k=V$, et la valeur nette comptable est nulle à la fin de la durée d'utilisation.
\end{proof}

\noindent Pour une machine de 10~000 euros acquise au début de l'exercice et amortie sur cinq ans, le coefficient est de 1.75 et le taux dégressif de 35~\%. Les deux premières annuités valent 3~500 et 2~275 euros, ramenant la valeur nette comptable à 4~225 euros. La troisième année, il reste trois ans et le taux linéaire, $1/3\approx33.3~\%$, est encore inférieur à 35~\%: l'annuité dégressive vaut 1~478.75 euros et la valeur nette tombe à 2~746.25 euros. La quatrième année, il reste deux ans et le taux linéaire de 50~\%{} dépasse 35~\%: l'entreprise passe au linéaire et amortit 1~373.13 euros chacune des deux dernières années. La somme des annuités redonne 10~000 euros, contre des dotations constantes de 2~000 euros en linéaire: le dégressif avance les charges, donc reporte l'impôt, ce qui constitue une aide à l'investissement."""

P2325_DEPRECIATIONS = r"""La \textbf{dépréciation} constate une perte de valeur probable d'un actif, sans caractère irréversible, contrairement à l'amortissement. Elle concerne surtout les stocks, lorsque leur valeur actuelle tombe sous leur coût, et les créances, lorsque le client risque de ne pas payer. Une créance douteuse est d'abord isolée dans le compte 416 \og Clients douteux ou litigieux\fg{}; la dépréciation porte sur son montant hors taxes, puisque la TVA sur une créance définitivement irrécouvrable peut être récupérée. Une créance de 12~000 euros toutes taxes comprises, soit 10~000 euros hors taxes avec une TVA à 20~\%, dont on estime qu'elle ne sera recouvrée qu'à 60~\%, donne lieu à une dépréciation de 4~000 euros, enregistrée en charge au compte 6817 de dotations aux dépréciations des actifs circulants et en diminution de l'actif au compte 491. Si le client paie finalement, la dépréciation est reprise en produit; s'il fait défaut, la perte est constatée et la dépréciation reprise.

La \textbf{provision} constate un passif dont l'échéance ou le montant est incertain: une obligation de l'entreprise envers un tiers, née d'un événement antérieur à la clôture, qui entraînera probablement une sortie de ressources sans contrepartie et dont le montant peut être estimé de façon fiable. Un litige prud'homal, une garantie accordée aux clients, des travaux de remise en état imposés par la loi en donnent des exemples. La provision est ajustée à chaque clôture: augmentée par une dotation si le risque s'accroît, reprise si elle devient sans objet. Dépréciations et provisions traduisent le principe de prudence; leur usage pour lisser le résultat d'un exercice à l'autre, en constituant des provisions excessives les bonnes années, est précisément ce que l'exigence d'image fidèle interdit."""

P2325_REGULARISATIONS = r"""Les \textbf{régularisations} rattachent à l'exercice les charges et les produits qui le concernent, indépendamment de la date des factures. Quatre situations se présentent. Une charge comptabilisée au cours de l'exercice mais qui concerne en partie l'exercice suivant donne lieu à une \myind{charge constatée d'avance}, enregistrée au compte 486, qui diminue les charges de l'exercice. Un produit facturé d'avance donne lieu, symétriquement, à un produit constaté d'avance, au compte 487. Une charge qui concerne l'exercice mais dont la facture n'est pas encore parvenue donne lieu à une charge à payer, par exemple au compte 408 \og Fournisseurs, factures non parvenues\fg{}; un produit acquis mais non encore facturé, à un produit à recevoir, par exemple au compte 418 \og Clients, produits non encore facturés\fg. Ces écritures sont extournées au début de l'exercice suivant, pour que la charge ou le produit y soit enregistré normalement à réception de la facture.

Le calcul repose sur un prorata de temps. Une prime d'assurance annuelle de 2~400 euros payée le 1\up{er}~octobre pour la période allant jusqu'au 30 septembre suivant ne concerne l'exercice clos le 31 décembre que pour trois mois: la charge de l'exercice vaut 600 euros, et la charge constatée d'avance 1~800 euros. Un loyer de 900 euros par mois encaissé le 1\up{er}~décembre pour trois mois donne lieu à un produit constaté d'avance de 1~800 euros. Les intérêts courus d'un emprunt de 100~000 euros au taux de 4~\%, dont l'échéance annuelle tombe le 1\up{er}~avril, représentent à la clôture neuf mois d'intérêts, soit 3~000 euros de charges à payer. Ces régularisations modifient le résultat sans modifier la trésorerie de l'exercice: c'est l'une des raisons pour lesquelles le résultat comptable diffère des flux de trésorerie, écart qu'analyse la capacité d'autofinancement présentée plus haut."""

RET_2325 = r"""\begin{retenir}
Les travaux d'inventaire appliquent l'indépendance des exercices, la prudence et l'image fidèle, dans le cadre du plan comptable général modernisé par le règlement ANC n\textsuperscript{o}~2022-06, applicable aux exercices ouverts à compter du 1\up{er}~janvier 2025 selon \cite{Crowe2025ANC}. L'amortissement constate l'usure des immobilisations; le dégressif fiscal applique au taux linéaire un coefficient de 1.25, 1.75 ou 2.25 selon la durée, d'après la \cite{BOFiPDegressif}, et l'on passe au linéaire dès que la durée restante devient inférieure ou égale à $n/c$. Les dépréciations constatent les pertes de valeur probables des stocks et des créances, calculées hors taxes pour ces dernières; les provisions, les passifs probables d'échéance ou de montant incertains; les charges et produits constatés d'avance, les charges à payer et les produits à recevoir rattachent à l'exercice ce qui lui appartient, au prorata du temps, et modifient le résultat sans modifier la trésorerie.
\end{retenir}"""

PAGE_2325 = (TITRE_2325, INTRO_2325, [
    ("Les principes: rattacher à l'exercice ce qui lui appartient", P2325_PRINCIPES),
    ("Les amortissements", P2325_AMORTISSEMENTS),
    ("Dépréciations et provisions", P2325_DEPRECIATIONS),
    ("Les régularisations de charges et de produits", P2325_REGULARISATIONS + "\n\n" + RET_2325),
])

# =============================================================================================
# Reprise de la page des travaux d'inventaire (demande de l'auteur, 17 décembre 2026, 21 h 31) : la page remonte en
# 2.3.1.3, dans « Acheter, stocker, vendre », et elle est étoffée : obligation d'inventaire, inventaire physique des
# stocks, coût d'achat des marchandises vendues, valorisation (coût moyen pondéré, PEPS), LIFO, variations de stocks
# dans les comptes nationaux, dépréciation des stocks, exercice corrigé. Sources dans corrections_bib.NOUVELLES.
# =============================================================================================

INTRO_2325 = r"""\noindent Les pages précédentes ont montré comment l'entreprise achète, stocke et vend; il lui reste, à la clôture de chaque exercice, à traduire fidèlement ces opérations dans ses comptes. La comptabilité tenue au fil de l'exercice enregistre des flux: achats, ventes, encaissements, décaissements. À la clôture, ces enregistrements ne suffisent pas à donner une image fidèle du patrimoine et du résultat: une partie des marchandises achetées se trouve encore en magasin, des immobilisations se sont usées, des créances risquent de ne pas être payées, des charges payées concernent l'exercice suivant, des produits acquis n'ont pas encore été facturés. Les \myind{travaux d'inventaire} corrigent ces écarts. Cette page en présente l'obligation et les principes, puis les stocks, qu'il faut compter, rattacher à l'exercice et valoriser, avant les quatre familles d'écritures qui complètent l'inventaire: amortissements, dépréciations, provisions et régularisations; un exercice corrigé et un générateur d'exercices permettent de s'y entraîner."""

assert P2325_PRINCIPES.count("Les travaux d'inventaire appliquent trois principes comptables.") == 1
P2325_PRINCIPES = P2325_PRINCIPES.replace(
    "Les travaux d'inventaire appliquent trois principes comptables.",
    "L'inventaire est d'abord une obligation légale: selon la \\cite{DILA2026ObligationsComptables}, une société commerciale doit contrôler la valeur de ses actifs et de ses passifs au maximum tous les douze mois par le biais d'un inventaire. Les travaux qui l'accompagnent appliquent trois principes comptables.")

P2325_STOCKS = r"""L'\textbf{inventaire physique} consiste à compter, peser ou mesurer les biens effectivement présents en magasin à la date de clôture; on le rapproche de l'inventaire comptable, c'est-à-dire des quantités que les enregistrements de l'exercice laissent attendre. Les écarts révèlent la casse, les vols, les erreurs de saisie ou de livraison, et le stock retenu dans les comptes est toujours celui qui a été réellement constaté. Deux organisations sont possibles. Dans l'\myind{inventaire intermittent}, les achats de marchandises sont enregistrés en charges au fil de l'exercice, au compte 607, et le stock n'est connu qu'au comptage de clôture: on annule alors le stock initial, porté au débit du compte 6037 \og Variation des stocks de marchandises\fg, et l'on constate le stock final, porté à son crédit, si bien que ce compte enregistre la différence entre le stock initial et le stock final. Dans l'\myind{inventaire permanent}, chaque entrée et chaque sortie sont suivies en quantités et en valeur sur des fiches de stock, ce qui permet de connaître le stock à tout moment et de suivre la marge au fil de l'exercice; le comptage physique reste nécessaire pour vérifier les fiches, et il est souvent organisé par roulement au cours de l'exercice, une famille d'articles après l'autre, ce que l'on appelle l'inventaire tournant.

Quelle que soit l'organisation retenue, le stock final intervient directement dans le calcul du résultat, comme le montre la proposition suivante.

\begin{proposition}[Stock final et résultat]
Pour un exercice donné, notons $SI$ et $SF$ les valeurs du stock initial et du stock final de marchandises, $A$ le montant des achats de marchandises de l'exercice et $V$ celui des ventes de marchandises. Alors:
\begin{enumerate}
\item Le coût d'achat des marchandises vendues vaut $A+SI-SF$, et la marge commerciale $V-(A+SI-SF)$;
\item Si le stock final est surévalué d'un montant $e>0$, la marge et le résultat de l'exercice sont surévalués de $e$, ceux de l'exercice suivant sont sous-évalués de $e$, et la somme des résultats des deux exercices est inchangée.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Les marchandises dont l'entreprise a disposé au cours de l'exercice sont celles qu'elle possédait à l'ouverture, d'une valeur $SI$, et celles qu'elle a achetées, d'une valeur $A$: au total, chacune étant comptée à son coût d'achat, elles valent $SI+A$. À la clôture, chacune de ces marchandises a été soit vendue, soit conservée, et celles qui restent en stock valent $SF$. Les marchandises vendues valent donc, à leur coût d'achat, la différence entre ce dont l'entreprise a disposé et ce qui lui reste, c'est-à-dire $SI+A-SF$, que l'on écrit $A+SI-SF$. La marge commerciale est, par définition, l'écart entre le montant des ventes de marchandises et le coût d'achat des marchandises vendues, d'où l'expression $V-(A+SI-SF)$. En inventaire intermittent, c'est exactement ce que produisent les écritures: les achats figurent en charges pour $A$ et le compte de variation des stocks pour $SI-SF$, de sorte que les charges liées aux marchandises totalisent $A+SI-SF$.

2. Si l'on retient pour le stock final une valeur $SF+e$ au lieu de $SF$, le coût d'achat des marchandises vendues devient $A+SI-(SF+e)$: il diminue de $e$. Les ventes et toutes les autres charges étant inchangées, la marge et le résultat de l'exercice augmentent de $e$. Or le stock final d'un exercice est le stock initial de l'exercice suivant: celui-ci s'ouvre donc avec un stock initial surévalué de $e$, ce qui accroît de $e$ le coût d'achat de ses marchandises vendues, donc diminue de $e$ sa marge et son résultat. Sur les deux exercices, le résultat est d'abord majoré de $e$, puis minoré de $e$: la somme des deux résultats ne change pas.
\end{proof}

\noindent Une entreprise de négoce dont le stock initial vaut 40~000 euros, qui achète pour 300~000 euros de marchandises et dont le stock final est compté pour 55~000 euros a vendu des marchandises qui lui avaient coûté $300~000+40~000-55~000=285~000$ euros; si ses ventes atteignent 420~000 euros, sa marge commerciale est de 135~000 euros. Une erreur de comptage qui porterait le stock final à 65~000 euros gonflerait cette marge de 10~000 euros cette année et la réduirait d'autant l'année suivante: une surévaluation des stocks embellit les comptes d'un exercice aux dépens du suivant, ce qui explique le soin qu'exige l'inventaire physique.

\begin{focus}
\textbf{Les variations de stocks dans la croissance.} Les stocks que les entreprises constituent ou écoulent forment aussi une composante de la demande dans les comptes nationaux, et leurs variations pèsent sur la croissance d'une année à l'autre. En 2024, d'après \cite{INSEE2025ComptesNation2024}, un mouvement de déstockage a retranché 0.8~point à la croissance du PIB, qui a atteint 1.2~\%; en 2025, selon \cite{INSEE2026ComptesNation}, les variations de stocks ont au contraire contribué pour 0.5~point à une croissance de 0.8~\%. Parce que les entreprises ajustent leurs stocks à leurs anticipations de ventes, ces variations peuvent amplifier ou amortir les fluctuations de l'activité, comme le montrent ces deux années successives de signes opposés.
\end{focus}"""

P2325_VALORISATION = r"""Compter ne suffit pas: il faut encore attribuer une valeur aux biens en stock. Selon la réglementation comptable, que rappelle la \cite{BOFiPStocksValorisation}, le coût d'acquisition des stocks est constitué du prix d'achat, y compris les droits de douane et autres taxes non récupérables, après déduction des rabais commerciaux, remises et escomptes de règlement obtenus, et majoré des frais de transport, de manutention et des autres coûts directement engagés pour l'acquisition des biens; les pertes et gaspillages en sont exclus. Le coût des stocks doit en principe être déterminé par identification spécifique des coûts individuels, ce qui suppose des biens que l'on peut suivre un à un, comme les voitures d'un concessionnaire. Pour les biens interchangeables, la même source indique que l'on peut recourir au \myind{coût moyen pondéré} ou à la méthode du \myind{premier entré, premier sorti} (PEPS), et qu'au plan fiscal ces articles peuvent être évalués selon le coût moyen pondéré ou, éventuellement, selon le PEPS.

Le \textbf{coût unitaire moyen pondéré} (CUMP) se calcule soit après chaque entrée, en divisant la valeur du stock après l'entrée par les quantités correspondantes, soit sur l'ensemble de la période, en divisant la valeur du stock initial augmentée de celle de toutes les entrées par les quantités correspondantes; les sorties sont évaluées à ce coût moyen. Avec le PEPS, chaque sortie est évaluée au coût des lots les plus anciens encore en stock, si bien que le stock final se compose des lots les plus récents. Le choix de la méthode n'est pas neutre lorsque les coûts d'achat évoluent.

\begin{proposition}[Méthode d'évaluation et résultat lorsque les coûts augmentent]
Au cours d'une période, une entreprise dispose de $N$ unités d'un bien interchangeable, stock initial compris, dont les coûts unitaires d'entrée, rangés dans l'ordre chronologique des entrées, sont $a_1\leq a_2\leq\cdots\leq a_N$: les coûts d'achat ne diminuent jamais. Elle vend $Q$ de ces unités, avec $0<Q<N$, et l'on note $\bar a=\frac1N\sum_{i=1}^Na_i$ le coût unitaire moyen pondéré de la période. Alors:
\begin{enumerate}
\item Le coût des sorties évalué selon le PEPS, $a_1+\cdots+a_Q$, est inférieur ou égal au coût des sorties évalué au coût moyen pondéré de la période, $Q\bar a$;
\item Le stock final et le résultat sont donc supérieurs ou égaux selon le PEPS, et l'écart entre les deux résultats est égal à l'écart entre les deux valeurs du stock final;
\item Lorsque les coûts d'achat ne font que diminuer, les inégalités précédentes s'inversent.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Avec le PEPS, les $Q$ unités vendues sont les $Q$ premières entrées, dont le coût total est $S_Q=a_1+\cdots+a_Q$. Notons $m_1=S_Q/Q$ leur coût moyen et $m_2=\frac{1}{N-Q}\sum_{i=Q+1}^Na_i$ le coût moyen des $N-Q$ unités restantes. Chacune des $Q$ premières unités coûte au plus $a_Q$, puisque les coûts sont rangés par ordre croissant: leur moyenne vérifie donc $m_1\leq a_Q$. Chacune des unités restantes coûte au moins $a_{Q+1}$, lui-même supérieur ou égal à $a_Q$: leur moyenne vérifie donc $m_2\geq a_Q$. Il en résulte que $m_1\leq m_2$. En regroupant les unités en ces deux paquets, le coût moyen de l'ensemble s'écrit:
$$\bar a=\frac{Qm_1+(N-Q)m_2}{N}=\frac QN\,m_1+\frac{N-Q}{N}\,m_2$$
C'est une moyenne de $m_1$ et de $m_2$ pondérée par deux poids positifs dont la somme vaut 1: elle est donc comprise entre $m_1$ et $m_2$. On a ainsi $m_1\leq\bar a$ et, en multipliant les deux membres par $Q>0$, $S_Q=Qm_1\leq Q\bar a$.

2. La valeur totale des unités disponibles, $\sum_{i=1}^Na_i$, est la même quelle que soit la méthode, puisqu'elle ne dépend que des coûts d'entrée. Le stock final est égal à cette valeur diminuée du coût des sorties: il vaut $\sum_{i=1}^Na_i-S_Q$ selon le PEPS et $\sum_{i=1}^Na_i-Q\bar a$ au coût moyen pondéré, et le premier est supérieur ou égal au second d'après le point 1. Les ventes, les achats et le stock initial étant identiques, le résultat ne dépend de la méthode qu'à travers le coût des sorties, qui est le coût d'achat des marchandises vendues: le résultat selon le PEPS dépasse donc celui que donne le coût moyen pondéré de $Q\bar a-S_Q$, qui est exactement l'écart entre les deux valeurs du stock final.

3. Si les coûts ne font que diminuer, c'est-à-dire si $a_1\geq a_2\geq\cdots\geq a_N$, le même raisonnement, mené avec des inégalités de sens contraire, donne $m_1\geq a_Q\geq m_2$, puis $S_Q\geq Q\bar a$: le PEPS donne alors le stock final et le résultat les plus faibles.
\end{proof}

\noindent Soit un stock initial de 100 unités évaluées à 10 euros, puis deux entrées de 200 unités à 11 euros et de 200 unités à 12.50 euros, et des sorties de 350 unités au cours de la période. Les 500 unités disponibles valent $1~000+2~200+2~500=5~700$ euros, soit un coût moyen pondéré de 11.40 euros: les sorties sont évaluées à 3~990 euros et le stock final de 150 unités à 1~710 euros. Selon le PEPS, les sorties absorbent d'abord les 100 unités du stock initial, puis les 200 unités de la première entrée et 50 unités de la seconde, soit $1~000+2~200+625=3~825$ euros, et le stock final se compose de 150 unités à 12.50 euros, soit 1~875 euros. Le résultat selon le PEPS dépasse donc de 165 euros celui que donne le coût moyen pondéré, exactement l'écart entre les deux valeurs du stock final.

\begin{focus}
\textbf{Le \og dernier entré, premier sorti\fg, écarté par les normes internationales, admis aux États-Unis.} La méthode du dernier entré, premier sorti (\emph{last in, first out}, LIFO) évalue les sorties au coût des lots les plus récents. Selon \cite{IASPlusIAS2}, la norme comptable internationale IAS~2, qui ne laisse le choix qu'entre le PEPS et le coût moyen pondéré pour les biens interchangeables, ne l'admet plus depuis sa révision de décembre 2003, applicable aux exercices ouverts à compter du 1\up{er}~janvier 2005; d'après \cite{KPMG2026Inventory}, l'IASB a jugé qu'elle ne représentait pas fidèlement les flux de stocks. Les principes comptables américains, en revanche, autorisent les trois méthodes, et certaines entreprises y retiennent le LIFO pour des raisons fiscales, selon la même source. L'enjeu se comprend sur l'exemple précédent: avec le LIFO, les 350 unités sorties seraient évaluées au coût des 200 unités de la dernière entrée et de 150 unités de la première, soit $2~500+1~650=4~150$ euros, et le stock final, composé des lots les plus anciens, à 1~550 euros. Lorsque les prix montent, le LIFO donne le résultat le plus faible, donc l'impôt le plus faible, mais il inscrit au bilan des stocks évalués à des coûts anciens, d'autant plus éloignés des prix courants que la hausse des prix se prolonge.
\end{focus}"""

assert P2325_DEPRECIATIONS.count("\n\nLa \\textbf{provision} constate") == 1
P2325_DEPRECIATIONS = P2325_DEPRECIATIONS.replace("\n\nLa \\textbf{provision} constate", r"""

Pour les stocks, la règle fiscale est fixée par le 3 de l'article 38 du code général des impôts: comme le rappelle la \cite{BOFiPStocksDepreciation}, le stock est évalué au prix de revient ou au cours du jour s'il est inférieur au prix de revient, ce qui permet de constater la dépréciation dès la clôture, sans attendre la revente. Comptablement, la dépréciation ramène le stock à sa valeur actuelle; elle est enregistrée en charge au compte 6817 et en diminution de l'actif au compte 397 pour les marchandises. Si, dans l'exemple de la page précédente, les 150 unités du stock final ne valaient plus que 11 euros l'unité à la clôture, soit 1~650 euros, la dépréciation serait de 225 euros selon le PEPS et de 60 euros au coût moyen pondéré.

La \textbf{provision} constate""", 1)
P2325_DEPRECIATIONS = P2325_DEPRECIATIONS.replace("dans l'exemple de la page précédente", "dans l'exemple de valorisation présenté plus haut")

EXO_2325 = r"""\begin{exercice}\label{inventaire-stock-exo}\niveau{2}
\textbf{Fiche de stock, marge et dépréciation.} Une entreprise de négoce commercialise un article interchangeable et tient un inventaire permanent. Au 1\up{er}~janvier, elle en détient 400 unités évaluées à 25 euros l'unité. Elle en achète 600 unités à 27 euros le 10 mars et 500 unités à 30 euros le 15 septembre; elle en vend 700 unités le 20 juin et 450 unités le 12 novembre, au prix unitaire de 45 euros hors taxes.
\begin{enumerate}
\item Évaluer les deux sorties et le stock final au 31 décembre selon la méthode du premier entré, premier sorti.
\item Faire de même avec le coût unitaire moyen pondéré calculé après chaque entrée.
\item Calculer la marge commerciale obtenue avec chacune des deux méthodes et expliquer l'écart entre elles.
\item À la clôture, la valeur actuelle de l'article n'est plus que de 28 euros l'unité. Calculer la dépréciation à constater avec chacune des deux méthodes, puis la marge diminuée de cette dépréciation, et commenter.
\end{enumerate}
\end{exercice}
\begin{proof}[Corrigé]
\begin{enumerate}
\item Le stock final compte $400+600+500-700-450=350$ unités. Selon le PEPS, la sortie du 20 juin absorbe d'abord les 400 unités du stock initial, puis 300 des 600 unités achetées le 10 mars: elle vaut $400\times25+300\times27=10~000+8~100=18~100$ euros. Il reste alors 300 unités à 27 euros, auxquelles s'ajoutent les 500 unités à 30 euros achetées le 15 septembre. La sortie du 12 novembre absorbe les 300 unités à 27 euros, puis 150 unités à 30 euros: elle vaut $8~100+4~500=12~600$ euros. Le stock final se compose des 350 unités restantes de l'achat de septembre, soit $350\times30=10~500$ euros. Les entrées, stock initial compris, valent $10~000+16~200+15~000=41~200$ euros, et l'on vérifie que $18~100+12~600+10~500=41~200$ euros.
\item Après l'achat du 10 mars, le stock compte 1~000 unités valant $10~000+16~200=26~200$ euros, soit un coût moyen de 26.20 euros: la sortie du 20 juin vaut $700\times26.20=18~340$ euros, et il reste 300 unités valant 7~860 euros. Après l'achat du 15 septembre, le stock compte 800 unités valant $7~860+15~000=22~860$ euros, soit un coût moyen de $22~860/800=28.575$ euros. La sortie du 12 novembre vaut $450\times28.575=12~858.75$ euros, et le stock final $350\times28.575=10~001.25$ euros. La vérification donne $18~340+12~858.75+10~001.25=41~200$ euros.
\item Les ventes s'élèvent à $(700+450)\times45=51~750$ euros. Le coût d'achat des marchandises vendues est égal au coût des sorties: 30~700 euros selon le PEPS et 31~198.75 euros au coût moyen pondéré. La marge commerciale vaut donc 21~050 euros selon le PEPS et 20~551.25 euros au coût moyen pondéré. L'écart, de 498.75 euros, est exactement celui des deux valeurs du stock final, $10~500-10~001.25$: le coût d'achat des marchandises vendues valant $A+SI-SF$, avec les mêmes achats et le même stock initial, tout supplément de stock final se retrouve dans la marge. Les coûts d'achat ayant augmenté au cours de l'année, le PEPS laisse en stock les lots les plus chers et fait sortir les moins chers, d'où une marge plus élevée: c'est la conclusion de la proposition sur les méthodes d'évaluation, établie pour le coût moyen de la période, qui se vérifie ici avec le coût moyen calculé après chaque entrée.
\item Les 350 unités ne valent plus que $350\times28=9~800$ euros. La dépréciation à constater vaut $10~500-9~800=700$ euros selon le PEPS et $10~001.25-9~800=201.25$ euros au coût moyen pondéré. Diminuée de la dépréciation, la marge vaut $21~050-700=20~350$ euros selon le PEPS et $20~551.25-201.25=20~350$ euros au coût moyen pondéré: les deux méthodes donnent alors le même résultat. C'est logique, puisque dans les deux cas le stock final est ramené à la même valeur actuelle de 9~800 euros: la marge diminuée de la dépréciation est égale aux ventes, diminuées des achats et du stock initial et augmentées de ce stock de 9~800 euros, montants identiques d'une méthode à l'autre. Lorsque la valeur actuelle tombe sous le coût calculé par les deux méthodes, le principe de prudence efface donc l'écart qu'elles créaient.
\end{enumerate}
\end{proof}"""

RET_2325 = r"""\begin{retenir}
Une société commerciale doit contrôler la valeur de ses actifs et de ses passifs par un inventaire au moins tous les douze mois, selon la \cite{DILA2026ObligationsComptables}; les travaux d'inventaire appliquent l'indépendance des exercices, la prudence et l'image fidèle, dans le cadre du plan comptable général modernisé par le règlement ANC n\textsuperscript{o}~2022-06, applicable aux exercices ouverts à compter du 1\up{er}~janvier 2025 selon \cite{Crowe2025ANC}. Le stock final, compté puis valorisé, détermine le coût d'achat des marchandises vendues, égal aux achats augmentés du stock initial et diminués du stock final: une surévaluation du stock gonfle le résultat d'un exercice aux dépens du suivant. Les biens interchangeables sont évalués au coût moyen pondéré ou selon le PEPS, d'après la \cite{BOFiPStocksValorisation}; lorsque les coûts augmentent, le PEPS donne le stock final et le résultat les plus élevés, tandis que le LIFO, admis aux États-Unis, est écarté par la norme IAS~2. L'amortissement constate l'usure des immobilisations; le dégressif fiscal applique au taux linéaire un coefficient de 1.25, 1.75 ou 2.25 selon la durée, d'après la \cite{BOFiPDegressif}, et l'on passe au linéaire dès que la durée restante devient inférieure ou égale au rapport de la durée d'utilisation au coefficient. Les dépréciations constatent les pertes de valeur probables des stocks, ramenés au cours du jour lorsqu'il est inférieur à leur coût, et des créances, calculées hors taxes; les provisions, les passifs probables d'échéance ou de montant incertains; les charges et produits constatés d'avance, les charges à payer et les produits à recevoir rattachent à l'exercice ce qui lui appartient, au prorata du temps, et modifient le résultat sans modifier la trésorerie.
\end{retenir}"""

PAGE_2325 = (TITRE_2325, INTRO_2325, [
    ("L'obligation d'inventaire et ses principes", P2325_PRINCIPES),
    ("L'inventaire des stocks: compter, puis rattacher à l'exercice", P2325_STOCKS),
    ("Valoriser les stocks: coût moyen pondéré et premier entré, premier sorti", P2325_VALORISATION),
    ("Les amortissements", P2325_AMORTISSEMENTS),
    ("Dépréciations et provisions", P2325_DEPRECIATIONS + "\n\n" + EXO_2325),
    ("Les régularisations de charges et de produits", P2325_REGULARISATIONS + "\n\n" + RET_2325),
])

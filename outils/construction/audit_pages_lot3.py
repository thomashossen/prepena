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

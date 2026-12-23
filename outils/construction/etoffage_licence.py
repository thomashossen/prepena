# -*- coding: utf-8 -*-
"""Notions des licences d'économie absentes du cours ou citées sans modèle (demande de l'auteur, 23 décembre 2026, 12 h 15).

Dominance stochastique (3.1.1.3), identité de Roy (3.1.2.3), responsabilité civile et règle de Hand (3.3.1.1), modèle de Diamond et
Dybvig (3.3.2.3), jeux coopératifs et valeur de Shapley (3.4.1.3, partie nouvelle), loi d'Okun (5.2.2.1), différences compensatrices de
salaire (5.3.3.1), ville monocentrique (5.3.4.1). Sources consultées le 23 décembre 2026."""

BIB = {
    'RothschildStiglitz1970': {'type': 'article', 'author': 'Rothschild, Michael and Stiglitz, Joseph E.', 'year': '1970', 'title': 'Increasing Risk: I. A Definition',
        'journal': 'Journal of Economic Theory', 'volume': '2', 'number': '3', 'pages': '225--243', 'doi': '10.1016/0022-0531(70)90038-4'},
    'Shapley1953': {'type': 'incollection', 'author': 'Shapley, Lloyd S.', 'year': '1953', 'title': 'A Value for n-Person Games',
        'booktitle': 'Contributions to the Theory of Games II', 'editor': 'Kuhn, Harold W. and Tucker, Albert W.', 'pages': '307--317',
        'publisher': 'Princeton University Press', 'doi': '10.1515/9781400881970-018'},
    'Shavell2003': {'type': 'techreport', 'author': 'Shavell, Steven', 'year': '2003', 'title': 'Economic Analysis of Accident Law',
        'institution': 'National Bureau of Economic Research', 'type_rapport': 'NBER Working Paper', 'number': '9694', 'note': '\\url{https://www.nber.org/system/files/working_papers/w9694/w9694.pdf}'},
    'DurantonPuga2015': {'type': 'incollection', 'author': 'Duranton, Gilles and Puga, Diego', 'year': '2015', 'title': 'Urban Land Use',
        'booktitle': 'Handbook of Regional and Urban Economics', 'volume': '5A', 'pages': '467--560', 'publisher': 'Elsevier', 'note': '\\url{https://diegopuga.org/papers/landuse.pdf}'},
    'CombesDurantonGobillon2019': {'type': 'article', 'author': 'Combes, Pierre-Philippe and Duranton, Gilles and Gobillon, Laurent', 'year': '2019',
        'title': 'The Costs of Agglomeration: House and Land Prices in French Cities', 'journal': 'The Review of Economic Studies', 'volume': '86', 'number': '4',
        'pages': '1556--1589', 'doi': '10.1093/restud/rdy063'},
    'MasPallais2017': {'type': 'article', 'author': 'Mas, Alexandre and Pallais, Amanda', 'year': '2017', 'title': 'Valuing Alternative Work Arrangements',
        'journal': 'American Economic Review', 'volume': '107', 'number': '12', 'pages': '3722--3759', 'doi': '10.1257/aer.20161500'},
    'LundbergPollakWales1997': {'type': 'article', 'author': 'Lundberg, Shelly J. and Pollak, Robert A. and Wales, Terence J.', 'year': '1997',
        'title': 'Do Husbands and Wives Pool Their Resources? Evidence from the United Kingdom Child Benefit', 'journal': 'The Journal of Human Resources',
        'volume': '32', 'number': '3', 'pages': '463--480', 'doi': '10.2307/146179'},
    'BlundellChiapporiMeghir2005': {'type': 'article', 'author': 'Blundell, Richard and Chiappori, Pierre-André and Meghir, Costas', 'year': '2005',
        'title': 'Collective Labor Supply with Children', 'journal': 'Journal of Political Economy', 'volume': '113', 'number': '6', 'pages': '1277--1306', 'doi': '10.1086/491589'},
    'BallLeighLoungani2017': {'type': 'article', 'author': 'Ball, Laurence and Leigh, Daniel and Loungani, Prakash', 'year': '2017', 'title': 'Okun’s Law: Fit at 50?',
        'journal': 'Journal of Money, Credit and Banking', 'volume': '49', 'number': '7', 'pages': '1413--1441', 'doi': '10.1111/jmcb.12420'},
}


def ajouter(AJOUTS, SUBSTITUER):
    # ------------------------------------------------------------------ 3.1.1.3 dominance stochastique
    AJOUTS.append(('3.1.1.3', "L’espérance d’utilité", 'fin', r"""
\begin{proposition}[Dominance stochastique]
Soient $X$ et $Y$ deux gains aléatoires à valeurs dans $[a,b]$, de fonctions de répartition $F$ et $G$. On considère des fonctions d'utilité $u$ croissantes sur $[a,b]$, dont la dérivée est continue et dérivable par morceaux.
\begin{enumerate}
\item Tous les individus préfèrent $X$ à $Y$, c'est-à-dire $\mathbb E[u(X)]\geq\mathbb E[u(Y)]$ pour toute fonction $u$ croissante, si et seulement si $F(t)\leq G(t)$ pour tout $t$ (dominance à l'ordre~1).
\item Tous les individus averses au risque préfèrent $X$ à $Y$, c'est-à-dire $\mathbb E[u(X)]\geq\mathbb E[u(Y)]$ pour toute fonction $u$ croissante et concave, si et seulement si $\displaystyle\int_a^sF(t)\,\mathrm dt\leq\int_a^sG(t)\,\mathrm dt$ pour tout $s$ (dominance à l'ordre~2).
\end{enumerate}
\end{proposition}

\begin{proof}
Commençons par une identité. Pour toute valeur $x$ de $[a,b]$, on a $u(x)=u(b)-\int_x^bu'(t)\,\mathrm dt$. En remplaçant $x$ par $X$, puis en prenant l'espérance, l'indicatrice de l'événement $X\leq t$ a pour espérance $F(t)$. On fait de même pour $Y$, et la différence vaut:
$$\mathbb E[u(X)]-\mathbb E[u(Y)]=\int_a^bu'(t)\left(G(t)-F(t)\right)\mathrm dt$$

1. Si $F\leq G$, l'intégrale est positive, puisque $u'\geq0$. Réciproquement, supposons $F(t_0)>G(t_0)$ pour un certain $t_0$, nécessairement inférieur à $b$ car $F(b)=G(b)=1$. Les fonctions de répartition étant continues à droite, $F>G$ sur un intervalle $[t_0,t_0+\eta]$. Une fonction $u$ dont la dérivée est positive à l'intérieur de cet intervalle et nulle ailleurs est croissante, et rend l'intégrale strictement négative: cet individu préfère $Y$.

2. Posons $\Phi(s)=\int_a^s\left(G(t)-F(t)\right)\mathrm dt$, fonction continue, nulle en $a$. En intégrant par parties:
$$\begin{aligned}\mathbb E[u(X)]-\mathbb E[u(Y)]&=u'(b)\,\Phi(b)\\&\quad-\int_a^bu''(t)\,\Phi(t)\,\mathrm dt\end{aligned}$$
Si $\Phi\geq0$ partout, les deux termes sont positifs, puisque $u'\geq0$ et $u''\leq0$ pour une fonction croissante et concave. Réciproquement, supposons $\Phi(s_0)<0$. Si $s_0=b$, la fonction $u(t)=t$ donne une différence égale à $\Phi(b)<0$. Sinon, choisissons $u$ dont la dérivée vaut 1 jusqu'à $s_0$, décroît linéairement jusqu'à 0 en $s_0+\eta$, puis reste nulle: elle est croissante et concave, et la différence vaut $\frac{1}{\eta}\int_{s_0}^{s_0+\eta}\Phi(t)\,\mathrm dt$, strictement négative pour $\eta$ assez petit par continuité de $\Phi$: cet individu averse au risque préfère $Y$.

\emph{Portée.} Ce résultat permet de comparer deux placements sans connaître la fonction d'utilité de l'épargnant. Lorsque les deux gains ont la même espérance, le second critère définit ce que signifie \og plus risqué\fg: \cite{RothschildStiglitz1970} ont montré que $Y$ est alors obtenu à partir de $X$ en ajoutant un aléa d'espérance nulle. Un placement qui rapporte 80 ou 120 avec la même probabilité est ainsi préféré, par tout individu averse au risque, à un placement qui rapporte 60 ou 140: avec $u=\ln$, l'utilité espérée vaut environ 4.585 contre 4.518. La variance, elle, ne suffit pas à classer deux gains de lois quelconques.
\end{proof}
"""))
    # ------------------------------------------------------------------ 3.1.2.3 identité de Roy
    AJOUTS.append(('3.1.2.3', "Effet de substitution et effet de revenu", 'fin', r"""
\begin{proposition}[Utilité indirecte et identité de Roy]
On note $V(p,R)$ l'\textbf{utilité indirecte}, c'est-à-dire l'utilité maximale que procure le revenu $R$ aux prix $p$. On suppose l'utilité $U$ croissante, l'optimum intérieur et les demandes $x_i^*(p,R)$ dérivables, et l'on note $\lambda>0$ le multiplicateur associé à la contrainte de budget. Alors $\lambda=\frac{\partial V}{\partial R}$ est l'utilité marginale du revenu, et la demande de chaque bien s'obtient par dérivation:
\[
x_i^*(p,R)=-\,\frac{\partial V/\partial p_i}{\partial V/\partial R}.
\]
\end{proposition}

\begin{proof}
Par définition, $V(p,R)=U\left(x^*(p,R)\right)$, et les conditions du premier ordre s'écrivent $\frac{\partial U}{\partial x_j}=\lambda p_j$ pour tout bien $j$. Dérivons $V$ par rapport au revenu, puis par rapport au prix $p_i$:
$$\frac{\partial V}{\partial R}=\lambda\sum_jp_j\frac{\partial x_j^*}{\partial R}\qquad\text{et}\qquad\frac{\partial V}{\partial p_i}=\lambda\sum_jp_j\frac{\partial x_j^*}{\partial p_i}$$
La contrainte de budget est saturée, puisque l'utilité est croissante: $\sum_jp_jx_j^*(p,R)=R$ pour tous $p$ et $R$. En la dérivant par rapport à $R$, on obtient $\sum_jp_j\frac{\partial x_j^*}{\partial R}=1$; en la dérivant par rapport à $p_i$, $x_i^*+\sum_jp_j\frac{\partial x_j^*}{\partial p_i}=0$. En reportant ces deux égalités, il vient $\frac{\partial V}{\partial R}=\lambda$ et $\frac{\partial V}{\partial p_i}=-\lambda x_i^*$, dont le rapport donne l'identité annoncée.
\end{proof}

Avec une utilité de Cobb-Douglas $U=x^{\alpha}y^{1-\alpha}$, l'utilité indirecte est proportionnelle à $R\,p_x^{-\alpha}p_y^{-(1-\alpha)}$, et l'identité redonne la demande $x^*=\frac{\alpha R}{p_x}$. Elle a surtout une portée pratique: pour un consommateur qui achète 300 litres de carburant par an, une hausse de 10~centimes du litre équivaut, au premier ordre, à une perte de revenu de 30~euros. La quantité achetée avant la hausse suffit donc à évaluer son coût, sans connaître les préférences; l'adaptation du consommateur, effet du second ordre, réduit un peu ce montant.
"""))
    # ------------------------------------------------------------------ 3.3.1.1 responsabilité civile
    # partie nouvelle : voir RESPONSABILITE et parties_nouvelles
# ------------------------------------------------------------------ 3.3.2.3 Diamond et Dybvig
    AJOUTS.append(('3.3.2.3', "L’aléa moral dans la finance", 'fin', r"""
\begin{proposition}[Contrat de dépôt et panique bancaire]
Chaque ménage dispose de 1 à la date~0. Un projet rapporte $\rho>1$ par unité à la date~2, mais seulement 1 s'il est interrompu à la date~1. À la date~1, une fraction $\theta\in\;]0,1[$ des ménages apprend qu'elle doit consommer aussitôt; les autres peuvent attendre la date~2. Ce type est une information privée. L'utilité $u$ est strictement concave et $cu'(c)$ est strictement décroissante pour $c\geq1$. Alors:
\begin{enumerate}
\item le contrat $(c_1,c_2)$ qui maximise l'utilité espérée, sous la contrainte $\theta c_1+\frac{(1-\theta)c_2}{\rho}=1$, vérifie $u'(c_1)=\rho\,u'(c_2)$ et $1<c_1<c_2<\rho$: il assure les ménages contre le besoin de liquidité;
\item une banque qui propose ce contrat de dépôt connaît deux équilibres: l'un où seuls les ménages pressés retirent à la date~1, l'autre où tous les ménages se précipitent.
\end{enumerate}
\end{proposition}

\begin{proof}
1. La contrainte donne $c_2=\frac{\rho(1-\theta c_1)}{1-\theta}$. La dérivée de l'utilité espérée $\theta u(c_1)+(1-\theta)u(c_2)$ par rapport à $c_1$ vaut donc $\theta\left(u'(c_1)-\rho\,u'(c_2)\right)$. Elle est strictement décroissante, puisque $c_2$ diminue quand $c_1$ augmente. En $c_1=1$, on a $c_2=\rho$, et comme $cu'(c)$ est strictement décroissante, $u'(1)>\rho\,u'(\rho)$: la dérivée y est positive. Quand $c_1$ et $c_2$ sont égaux, elle est négative, car $u'(c)<\rho\,u'(c)$. Elle s'annule donc en un point unique où $1<c_1<c_2$, et $c_1>1$ entraîne $c_2<\rho$.

2. Supposons que seuls les ménages pressés retirent. La banque interrompt $\theta c_1$ de projets et peut verser $c_2$ à la date~2. Un ménage non pressé reçoit $c_2$ s'il attend et $c_1<c_2$ s'il retire: il attend, et c'est un équilibre. Supposons maintenant que tous les autres retirent. La banque leur doit $c_1>1$ par personne, alors que tous ses projets interrompus ne valent que 1: elle est vidée à la date~1. Un ménage non pressé qui attendrait ne recevrait rien; en se présentant au guichet, il a une chance d'être servi. Il retire donc aussi, et la panique est un second équilibre.

\emph{Portée.} Le modèle de \cite{Diamond1983} montre ainsi que la fragilité des banques est la contrepartie du service qu'elles rendent: c'est parce que $c_1$ dépasse 1 que la panique est possible. Avec $u(c)=-\frac{1}{c}$, $\rho=1.44$ et $\theta=0.25$, on obtient $c_1\approx1.143$ et $c_2\approx1.371$, et la banque ne peut servir que 87.5~\%{} des déposants si tous se présentent. La garantie des dépôts supprime le mauvais équilibre sans rien coûter lorsqu'elle est crédible, mais elle affaiblit la surveillance des banques, dont l'aléa moral est le prix.
\end{proof}
"""))
    # loi d'Okun : phrase ajoutée à la question sur la croissance potentielle de 5.2.2.1 (qrc_oraux_ch5.py)
    # ------------------------------------------------------------------ 5.3.3.1 différences compensatrices
    # partie nouvelle : voir CONDITIONS et parties_nouvelles
# ------------------------------------------------------------------ 5.3.4.1 ville monocentrique
    AJOUTS.append(('5.3.4.1', "Les fondements théoriques", 'fin', r"""
\begin{proposition}[Rente foncière dans une ville monocentrique]
Une ville a tous ses emplois en son centre. Ses $N$~ménages identiques gagnent $w$ et occupent chacun une surface $h$ de terrain. Habiter à la distance $x$ du centre coûte $tx$ en transport, avec $t>0$. L'agriculture verse une rente $r_a$ par unité de surface, et une fraction $\theta$ du sol est constructible. À l'équilibre, où tous les ménages atteignent le même niveau de vie, la ville s'étend jusqu'à la distance $\bar x$ et la rente vaut:
\[
r(x)=r_a+\frac{t}{h}\left(\bar x-x\right)\quad\text{avec}\quad\bar x=\sqrt{\frac{Nh}{\theta\pi}}.
\]
\end{proposition}

\begin{proof}
Un ménage installé à la distance $x$ consomme $w-tx-r(x)h$. Si cette somme différait entre deux lieux, les ménages voudraient tous habiter le meilleur, où la rente monterait: elle est donc constante, et $tx+r(x)h$ aussi. En périphérie, le propriétaire est indifférent entre louer à un ménage et à un agriculteur, si bien que $r(\bar x)=r_a$. En égalant les dépenses à la distance $x$ et à la distance $\bar x$, on a $tx+r(x)h=t\bar x+r_ah$, d'où l'expression de $r(x)$. Le rayon s'obtient en égalant la surface demandée, $Nh$, et la surface constructible du disque, $\theta\pi\bar x^2$.
\end{proof}

Ce modèle, élaboré par William Alonso, Edwin Mills et Richard Muth dans les années 1960, transpose à la ville les anneaux de \cite{VonThunen1826}: la rente est le prix de la proximité, et le ménage paie en loyer ce qu'il économise en transport. \cite{DurantonPuga2015} montrent que, lorsque les ménages choisissent aussi leur surface, les logements sont plus petits et les immeubles plus hauts près du centre. Une ville plus peuplée est plus étendue et plus chère: d'après \cite{CombesDurantonGobillon2019}, une population supérieure de 10~\%{} augmente les coûts urbains d'environ 0.3~\%{} dans une aire de 100~000~habitants et de 0.8~\%{} dans une aire de la taille de Paris, ce qui limite les gains de l'agglomération.
"""))


RESPONSABILITE = r"""
Lorsque la négociation est impossible, le droit de la responsabilité peut prendre le relais, puisqu'il oblige l'auteur d'un dommage à le réparer. Son analyse économique part d'une décision du juge américain Learned Hand, \emph{United States v. Carroll Towing} (1947): une partie est en faute si elle a omis une précaution dont le coût était inférieur à la probabilité de l'accident multipliée par la gravité du dommage, comme le rappelle \cite{Shavell2003}. La proposition suivante compare les deux grands régimes, la responsabilité sans faute et la responsabilité pour faute.

\begin{proposition}[Responsabilité civile et précaution]
Un agent exerce une activité à un niveau $y\geq0$, qui lui rapporte $B(y)$, fonction strictement concave. Chaque unité d'activité exige une précaution de coût $x\geq0$ et provoque un dommage $L$ avec la probabilité $\pi(x)$, décroissante et strictement convexe. L'optimum social $(x^*,y^*)$, supposé intérieur, vérifie:
\[
-\pi'(x^*)\,L=1\quad\text{et}\quad B'(y^*)=x^*+\pi(x^*)L.
\]
\begin{enumerate}
\item Si l'agent répond de tout dommage (responsabilité sans faute), il choisit la précaution $x^*$ et l'activité $y^*$.
\item S'il ne répond que des dommages causés avec une précaution inférieure à la norme $x^*$ (responsabilité pour faute), il choisit encore la précaution $x^*$, mais une activité supérieure à $y^*$.
\end{enumerate}
\end{proposition}

\begin{proof}
La collectivité maximise $B(y)-y\left(x+\pi(x)L\right)$. Pour tout $y>0$, il faut minimiser le coût unitaire $c(x)=x+\pi(x)L$, strictement convexe: son minimum est atteint où $c'(x)=1+\pi'(x)L=0$. Un euro de précaution supplémentaire doit réduire le dommage espéré d'un euro, ce qui est la règle de Hand à la marge. L'activité optimale égalise ensuite le bénéfice marginal $B'(y)$ et le coût social d'une unité, $c(x^*)$.

1. Sans faute exigée, l'agent supporte la précaution et le dommage: son gain est exactement $B(y)-y\,c(x)$, l'objectif de la collectivité. Il fait donc les mêmes choix.

2. Avec une norme $x^*$, l'agent qui la respecte supporte $x^*$ par unité et ne répond de rien. S'il choisissait $x<x^*$, il supporterait $c(x)$, qui est supérieur à $c(x^*)$, lui-même supérieur à $x^*$; et une précaution supérieure à $x^*$ coûterait plus cher sans rien lui rapporter. Il respecte donc la norme. Il choisit alors l'activité $\hat y$ telle que $B'(\hat y)=x^*$, inférieur à $x^*+\pi(x^*)L=B'(y^*)$. Comme $B'$ est décroissante, $\hat y>y^*$: les victimes supportent les dommages qui subsistent malgré les précautions, et l'agent n'en tient pas compte.
\end{proof}

Ce résultat justifie une responsabilité sans faute pour les activités dont le danger subsiste malgré toutes les précautions, comme le transport de matières toxiques, et une responsabilité pour faute lorsque la victime peut elle aussi réduire le risque. Si une digue de 2~millions d'euros fait passer de 3~\%{} à 1~\%{} la probabilité d'un dommage de 150~millions, elle évite un dommage espéré de 3~millions: ne pas la construire est une faute au sens de la règle de Hand.

Le droit français applique ce raisonnement à l'environnement: selon l'article~1246 du \cite{CodeCivil1246}, toute personne responsable d'un préjudice écologique est tenue de le réparer. Comme la taxe pigouvienne, la responsabilité internalise l'externalité, mais elle suppose que les victimes puissent identifier l'auteur du dommage, prouver le lien de causalité et obtenir réparation, donc que cet auteur soit solvable. Ni la pollution diffuse ni le changement climatique, dont les responsables se comptent par millions, ne remplissent ces conditions: la taxe, qui frappe l'émission et non le dommage constaté, y est mieux adaptée.
"""

CONDITIONS = r"""
Deux emplois de même qualification peuvent être payés différemment sans que le marché soit imparfait. L'idée remonte à \cite{Smith1776}, pour qui les métiers désagréables, difficiles à apprendre ou irréguliers doivent offrir davantage pour attirer des candidats. Un salarié compare en effet des couples formés d'un salaire et de conditions de travail, et l'employeur arbitre entre verser une compensation et améliorer le poste. La proposition suivante détermine l'écart de salaire qui en résulte.

\begin{proposition}[Différences compensatrices de salaire]
Un marché du travail concurrentiel comprend un continuum de travailleurs de masse 1, de même productivité, et autant d'emplois. Un emploi peut être pénible ou non. Le travailleur $i$ accepte un emploi pénible si l'écart de salaire $\Delta$ dépasse sa réticence $z_i$; l'employeur $j$ peut supprimer la pénibilité au coût $k_j$. Les fonctions de répartition $H$ des réticences et $K$ des coûts sont continues et strictement croissantes sur $[0,\bar z]$. Alors il existe un unique écart de salaire d'équilibre $\Delta^*$, défini par:
\[
H(\Delta^*)=1-K(\Delta^*).
\]
Les emplois pénibles sont occupés par les travailleurs les moins réticents, et l'écart observé est égal à la réticence du travailleur marginal, supérieure à celle de tous les autres occupants de ces emplois.
\end{proposition}

\begin{proof}
Pour un écart $\Delta$, les travailleurs tels que $z_i\leq\Delta$ acceptent un emploi pénible: leur masse est $H(\Delta)$. Un employeur préfère verser l'écart plutôt que d'aménager le poste si $k_j>\Delta$: la masse des emplois pénibles offerts est $1-K(\Delta)$. La fonction $H(\Delta)+K(\Delta)-1$ est continue et strictement croissante, vaut $-1$ en 0 et $1$ en $\bar z$: elle s'annule en un point et un seul, qui égalise l'offre et la demande. Le travailleur indifférent est celui pour lequel $z_i=\Delta^*$; tous ceux dont la réticence est plus faible reçoivent davantage que ce qu'ils exigeaient.
\end{proof}

\cite{MasPallais2017} ont mesuré ces réticences en proposant à des candidats d'un centre d'appels américain des postes identiques aux salaires et aux conditions tirés au sort: le candidat moyen renoncerait à 8~\%{} de son salaire pour pouvoir travailler chez lui, et à 20~\%{} pour éviter des horaires fixés par l'employeur au dernier moment. L'écart observé sur le marché mesure la réticence du travailleur marginal, et non celle du travailleur moyen: il sous-estime donc ce que la pénibilité coûterait à ceux qui la refusent.

L'analyse suppose encore que l'individu décide seul, alors que beaucoup d'adultes vivent en couple. Le modèle unitaire traite le ménage comme un décideur unique qui met tous ses revenus en commun: peu importe alors qui les perçoit. \cite{LundbergPollakWales1997} l'ont testé sur une réforme britannique de la fin des années 1970, qui a remplacé une réduction d'impôt profitant surtout aux pères par une allocation versée aux mères: les dépenses se sont déplacées vers les biens destinés aux femmes et aux enfants, ce que ce modèle exclut. Le modèle collectif, que \cite{BlundellChiapporiMeghir2005} étendent aux couples avec enfants, suppose seulement que les décisions du couple sont efficaces. Le temps de travail et la consommation de chacun dépendent alors de son pouvoir de négociation, donc de son propre salaire et de la personne à qui les prestations sont versées.
"""

COOPERATIFS = r"""
Les jeux étudiés jusqu'ici sont non coopératifs: chacun choisit seul, et un accord n'est respecté que si personne n'a intérêt à s'en écarter. La théorie des jeux coopératifs suppose au contraire que les joueurs peuvent conclure des accords contraignants, et demande comment partager ce qu'ils gagnent ensemble. Un tel jeu est décrit par une fonction $v$ qui associe à chaque coalition $S$ la somme $v(S)$ que ses membres peuvent obtenir sans les autres, avec $v(\varnothing)=0$. Le \textbf{cœur} rassemble les partages qu'aucune coalition n'a intérêt à bloquer, c'est-à-dire ceux qui donnent au moins $v(S)$ aux membres de toute coalition $S$. Il peut être vide: si trois partis de même poids se partagent 1 à la majorité, deux partis quelconques exigent ensemble au moins 1, donc les trois en exigent au moins 1.5, et toute coalition peut être défaite par une autre.

La valeur proposée par \cite{Shapley1953} donne au contraire un partage, et un seul, à tout jeu coopératif. Elle rémunère chaque joueur selon ce qu'il apporte en moyenne aux coalitions qu'il rejoint. Son intérêt tient à ce qu'elle est la seule règle qui respecte quatre principes simples d'équité.

\begin{proposition}[Valeur de Shapley]
Soit $\mathcal N$ un ensemble de $n$ joueurs. Il existe une unique règle $\varphi$ associant à tout jeu $v$ un partage $(\varphi_i(v))_{i\in\mathcal N}$ qui vérifie:
\begin{itemize}[leftmargin=*]
\item l'efficacité: $\sum_i\varphi_i(v)=v(\mathcal N)$;
\item la symétrie: deux joueurs qui apportent la même chose à toute coalition reçoivent la même part;
\item la règle du joueur nul: un joueur qui n'apporte rien à aucune coalition ne reçoit rien;
\item l'additivité: $\varphi(v+w)=\varphi(v)+\varphi(w)$.
\end{itemize}
La part du joueur $i$ est sa contribution moyenne lorsque les $n!$ ordres d'arrivée des joueurs sont équiprobables:
$$\begin{aligned}\varphi_i(v)=\sum_{S\subset\mathcal N\setminus\{i\}}&\ \frac{|S|!\,(n-|S|-1){!}}{n!}\\&\times\left(v(S\cup\{i\})-v(S)\right)\end{aligned}$$
\end{proposition}

\begin{proof}
\emph{Existence.} Dans $|S|!\,(n-|S|-1){!}$ ordres, les joueurs arrivés avant $i$ sont exactement ceux de $S$: la formule est donc bien la contribution moyenne de $i$. Pour un ordre donné, les contributions des joueurs successifs s'additionnent jusqu'à $v(\mathcal N)$, d'où l'efficacité. La règle du joueur nul et l'additivité se lisent sur la formule, linéaire en $v$. Enfin, échanger les places de deux joueurs symétriques ne change pas les contributions: leurs moyennes sont égales.

\emph{Unicité.} Pour toute coalition non vide $T$, notons $u_T$ le jeu dans lequel une coalition vaut 1 si elle contient $T$ et 0 sinon. Dans le jeu $c\,u_T$, les joueurs extérieurs à $T$ sont nuls et ceux de $T$ sont symétriques: les trois premiers principes imposent de donner $\frac{c}{|T|}$ à chaque membre de $T$ et rien aux autres. Or les $2^n-1$ jeux $u_T$ forment une base de l'espace des jeux. Ils sont en nombre égal à sa dimension, et ils sont indépendants: si $\sum_Tc_Tu_T=0$ avec des coefficients non tous nuls, choisissons $T_0$ de taille minimale parmi les coalitions telles que $c_T\neq0$; en évaluant la somme en $T_0$, il reste $c_{T_0}=0$, ce qui est contradictoire. Tout jeu s'écrit donc $v=\sum_Tc_Tu_T$ d'une seule façon, et l'additivité détermine $\varphi(v)$.
\end{proof}

La valeur de Shapley sert à répartir un coût commun entre ceux qui l'occasionnent. Trois communes ont besoin d'une station d'épuration, qui coûterait séparément 6, 10 et 14~millions d'euros. Une station commune coûte 13~millions pour les deux premières, 17~pour la première et la troisième, 18~pour les deux dernières et 21~pour les trois. En faisant la moyenne des coûts supplémentaires sur les six ordres d'arrivée, on trouve des parts de 4, 6.5 et 10.5~millions d'euros. Chacune paie moins que si elle était seule, et aucun groupe de deux communes n'aurait intérêt à se retirer: les deux premières paient par exemple 10.5~millions ensemble, moins que les 13~millions d'une station à elles. Ce n'est pas toujours le cas, puisque la valeur de Shapley peut se trouver hors du cœur, voire exister alors qu'il est vide: l'équité du partage ne garantit pas la stabilité de l'accord.
"""


def partie_cooperative(pages):
    """Parties nouvelles : responsabilité civile (3.3.1.1), jeux coopératifs (3.4.1.3), conditions de travail et ménage (5.3.3.1)."""
    for pid, avant, titre, texte in (
            ('3.3.1.1', 'Normes, taxes ou permis', "La responsabilité civile: réparer pour prévenir", RESPONSABILITE),
            ('3.4.1.3', 'Points à retenir', "Jeux coopératifs: partager les gains d'une coalition", COOPERATIFS),
            ('5.3.3.1', 'Salaires et imperfections', "Conditions de travail et décisions du ménage", CONDITIONS)):
        P = pages[pid]['parties']
        i = next(k for k, x in enumerate(P) if x[0].startswith(avant))
        P.insert(i, [titre, '\n' + texte.strip() + '\n'])


RETENIR = [
    ('3.1.1.3', r""" Un gain en domine un autre à l'ordre~2 lorsque tous les individus averses au risque le préfèrent, ce qui définit rigoureusement l'accroissement du risque, selon \cite{RothschildStiglitz1970}."""),
    ('3.1.2.3', r""" L'identité de Roy retrouve la demande à partir de l'utilité indirecte: une hausse de prix équivaut, au premier ordre, à une perte de revenu égale à la quantité achetée multipliée par la hausse."""),
    ('3.3.1.1', r""" La responsabilité civile internalise aussi le dommage: d'après l'analyse de \cite{Shavell2003}, la responsabilité pour faute suffit à obtenir la bonne précaution, mais seule la responsabilité sans faute limite aussi le niveau de l'activité."""),
    ('3.3.2.3', r""" Le modèle de \cite{Diamond1983} montre enfin que les banques, en assurant les ménages contre le besoin de liquidité, s'exposent à des paniques auto-réalisatrices, que la garantie des dépôts prévient au prix d'un aléa moral."""),
    ('5.3.3.1', r""" Un écart de salaire entre emplois de même qualification peut compenser des conditions de travail différentes: d'après \cite{MasPallais2017}, le candidat moyen renoncerait à 8~\%{} de son salaire pour travailler chez lui et à 20~\%{} pour éviter des horaires imposés au dernier moment."""),
    ('5.3.4.1', r""" Dans une ville monocentrique, le loyer du terrain compense exactement le coût du transport, et le rayon de la ville croît comme la racine carrée de sa population; \cite{CombesDurantonGobillon2019} estiment que l'élasticité des coûts urbains à la population passe de 0.03 dans une aire de 100~000~habitants à 0.08 dans une aire de la taille de Paris."""),
    ('3.4.1.3', r""" Dans un jeu coopératif, la valeur de \cite{Shapley1953} est la seule règle de partage efficace, symétrique et additive qui ne donne rien à un joueur inutile; elle n'appartient pas toujours au cœur."""),
]


def retenir(pages):
    import etoffage_licence2
    for pid, texte in RETENIR + etoffage_licence2.RETENIR:
        P = pages[pid]['parties']
        x = next(y for y in P if '\\end{retenir}' in y[1])
        k = x[1].rindex('\\end{retenir}')
        x[1] = x[1][:k].rstrip() + texte + '\n' + x[1][k:]

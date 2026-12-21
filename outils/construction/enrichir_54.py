"""Section 5.4 mise à niveau (17 décembre 2026) : propositions démontrées, focus de politique publique sourcés,
figures interactives et « À retenir » rédigés, insérés dans l'arbre du cours après ajouts_cours (le .tex de
l'auteur n'est pas modifié).

REMPL : (id de page, texte exact, remplacement) ; une seule occurrence attendue dans la page.
INS : (id de page, ancre, texte LaTeX) ; le texte est inséré après le paragraphe qui contient l'ancre.
FIN : (id de page, début du titre de la partie, texte LaTeX) ; le texte est ajouté à la fin de la partie.
RET : {id de page : bloc retenir} ; remplace le premier environnement retenir de la page.
Références dans corrections_bib.NOUVELLES (blocs « section 5.4 mise à niveau »).
"""
import re

REMPL, INS, FIN, RET = [], [], [], {}

# =============================================================================================
# 5.4.1.1 L'innovation et l'entrepreneuriat, moteurs de la croissance
# =============================================================================================

# chiffrage d'Acemoglu : 27 % est l'économie de coût de main-d'œuvre ; rapportée au coût total (part du travail
# de 0,535 dans les tâches exposées), elle vaut 14,4 %, d'où 0,046 × 0,144 = 0,66 % (Acemoglu, 2024, section 3)
REMPL.append(('5.4.1.1',
    "En retenant qu'environ 20~\\%{} des tâches sont exposées, que moins d'un quart d'entre elles pourront être automatisées de façon rentable à horizon de dix ans et que l'économie de coût y est de l'ordre de 27~\\%, il obtient un gain de productivité globale des facteurs d'environ 0.7~\\%{} en dix ans",
    "En retenant qu'environ 20~\\%{} des tâches sont exposées et que 23~\\%{} d'entre elles pourront être automatisées de façon rentable à horizon de dix ans, soit 4.6~\\%{} de l'ensemble des tâches, et que l'économie de coût de main-d'\\oe uvre y est de l'ordre de 27~\\%, soit 14.4~\\%{} du coût total compte tenu d'une part du travail de 0.535 dans ces tâches, il obtient un gain de productivité globale des facteurs d'environ 0.66~\\%{} en dix ans"))

P5411_BARRO = r"""\begin{proposition}[Taille optimale de l'État productif]
Soit une économie dont la production par tête s'écrit $y=Ak^{1-\alpha}g^{\alpha}$, avec $A>0$ et $0<\alpha<1$, où la dépense publique productive par tête $g=\tau y$ est financée par un impôt proportionnel au taux $\tau$, la dépréciation étant négligée. On suppose que la consommation suit la règle de Keynes-Ramsey $\dot{c}/c=(r-\rho)/\theta$, où $r$ est le rendement net d'impôt du capital pour l'épargnant, $\rho$ le taux de préférence pour le présent et $\theta>0$ l'inverse de l'élasticité de substitution intertemporelle. Alors:
\begin{enumerate}
\item La production est proportionnelle au capital, $y=\Phi(\tau)\,k$ avec $\Phi(\tau)=(A\tau^{\alpha})^{1/(1-\alpha)}$, et l'économie croît au taux constant $\gamma(\tau)=\left[(1-\tau)(1-\alpha)\Phi(\tau)-\rho\right]/\theta$.
\item Ce taux de croissance est maximal pour $\tau^{*}=\alpha$, taux pour lequel le produit marginal de la dépense publique, $\partial y/\partial g$, est égal à un.
\end{enumerate}
\end{proposition}
\begin{proof}
En remplaçant $g$ par $\tau y$ dans la fonction de production, on obtient $y=Ak^{1-\alpha}\tau^{\alpha}y^{\alpha}$, soit $y^{1-\alpha}=A\tau^{\alpha}k^{1-\alpha}$, et donc $y=(A\tau^{\alpha})^{1/(1-\alpha)}k=\Phi(\tau)\,k$: la production est linéaire dans le capital, comme dans le modèle AK. Chaque producteur prend la dépense publique comme donnée; le produit marginal privé du capital vaut donc:
\[\frac{\partial y}{\partial k}=(1-\alpha)Ak^{-\alpha}g^{\alpha}=(1-\alpha)\frac{y}{k}=(1-\alpha)\Phi(\tau).\]
L'impôt prélevant la fraction $\tau$ de ce rendement, l'épargnant reçoit $r=(1-\tau)(1-\alpha)\Phi(\tau)$, constant, et la règle de Keynes-Ramsey donne un taux de croissance constant de la consommation, $\gamma(\tau)=[(1-\tau)(1-\alpha)\Phi(\tau)-\rho]/\theta$. Comme $y=\Phi(\tau)k$ et que le capital s'accumule selon $\dot{k}=(1-\tau)y-c$, le rapport $c/k$ est constant sur le sentier de croissance équilibrée, et $k$, $y$ et $c$ croissent au même taux.

Puisque $\theta>0$, maximiser $\gamma$ revient à maximiser $(1-\tau)\Phi(\tau)$, c'est-à-dire, à une constante multiplicative près, $h(\tau)=(1-\tau)\tau^{\alpha/(1-\alpha)}$ sur $]0,1[$. La fonction $h$ étant strictement positive, on étudie son logarithme:
\[\frac{d\ln h}{d\tau}=-\frac{1}{1-\tau}+\frac{\alpha}{(1-\alpha)\tau}=\frac{\alpha(1-\tau)-(1-\alpha)\tau}{(1-\alpha)\tau(1-\tau)}=\frac{\alpha-\tau}{(1-\alpha)\tau(1-\tau)}.\]
Cette dérivée est positive pour $\tau<\alpha$ et négative pour $\tau>\alpha$: $h$, donc $\gamma$, atteint son maximum en $\tau^{*}=\alpha$. Enfin, $\partial y/\partial g=\alpha y/g=\alpha/\tau$, qui vaut un exactement lorsque $\tau=\alpha$: le taux qui maximise la croissance est celui pour lequel le dernier euro de service public rapporte un euro de production.
\end{proof}

\noindent Avec une élasticité de la production aux services publics de 0.2, par exemple, la croissance est maximale lorsque la dépense publique productive représente 20~\%{} du PIB. Le résultat ne vaut que pour la dépense \emph{productive}: les transferts et la consommation publique, qui n'entrent pas dans la fonction de production, ne font dans ce cadre que réduire le rendement net de l'épargne, et donc la croissance."""
INS.append(('5.4.1.1', "le taux de croissance est maximisé lorsque $\\tau^{*}=\\alpha$", P5411_BARRO))

P5411_HULTEN = r"""\begin{proposition}[Théorème de Hulten]
Soit une économie concurrentielle dont le produit final est obtenu à partir de $n$ tâches selon une fonction de production à rendements d'échelle constants, la tâche $i$ étant réalisée au coût unitaire $p_{i}=c_{i}/A_{i}$, où $c_{i}$ est le coût des facteurs qu'elle mobilise et $A_{i}$ sa productivité. Pour de petites variations des $A_{i}$, la variation de la productivité globale des facteurs vaut, au premier ordre:
\[\frac{\Delta PGF}{PGF}\simeq\sum_{i=1}^{n}s_{i}\,\frac{\Delta A_{i}}{A_{i}},\]
où $s_{i}$ est la part de la tâche $i$ dans la valeur de la production. En particulier, si une innovation réduit dans la proportion $\pi$ le coût de tâches représentant la part $\sigma$ de la production, le gain de productivité globale est d'environ $\sigma\pi$.
\end{proposition}
\begin{proof}
Les rendements étant constants et la concurrence parfaite, le prix du produit final égale son coût unitaire, $P=C(p_{1},\dots,p_{n})$, où $C$ est la fonction de coût unitaire. D'après le lemme de Shephard, $\partial C/\partial p_{i}=x_{i}$, quantité de tâche $i$ nécessaire à une unité de produit, si bien que l'élasticité du coût unitaire au prix de la tâche $i$ est sa part dans la valeur de la production:
\[\frac{\partial\ln C}{\partial\ln p_{i}}=\frac{p_{i}x_{i}}{C}=s_{i}.\]
Au premier ordre, la variation relative du coût unitaire est donc la moyenne des variations relatives des prix des tâches, pondérée par les $s_{i}$:
\[\frac{\Delta P}{P}\simeq\sum_{i=1}^{n}s_{i}\,\frac{\Delta p_{i}}{p_{i}}=\sum_{i=1}^{n}s_{i}\left(\frac{\Delta c_{i}}{c_{i}}-\frac{\Delta A_{i}}{A_{i}}\right).\]
Le gain de productivité globale des facteurs est la baisse du coût unitaire du produit à coût des facteurs inchangé ($\Delta c_{i}=0$), soit $\Delta PGF/PGF=-\Delta P/P=\sum_{i}s_{i}\Delta A_{i}/A_{i}$. Si le coût des tâches d'un ensemble $I$ baisse de $\pi$ en proportion, $\Delta p_{i}/p_{i}=-\pi$ pour $i\in I$ et $0$ ailleurs, d'où un gain de $\pi\sum_{i\in I}s_{i}=\sigma\pi$.
\end{proof}

\noindent Avec les paramètres de \cite{Acemoglu2024}, $\sigma=0.046$ et $\pi=0.144$, on retrouve un gain de $0.046\times0.144\simeq0.0066$, soit 0.66~\%{} en dix ans. Le théorème, établi par \cite{Hulten1978} pour la comptabilité de la croissance avec consommations intermédiaires, explique la dispersion des estimations: le résultat est le produit de deux paramètres incertains, et les chiffrages plus optimistes reviennent à retenir des valeurs plus élevées de l'un ou de l'autre. Il montre aussi ce qu'un tel calcul laisse de côté: l'apparition de tâches et de produits nouveaux, qui n'entre pas dans la formule et constitue précisément le pari des tenants d'une révolution de l'intelligence artificielle."""
INS.append(('5.4.1.1', "\\cite{Acemoglu2024} applique un raisonnement fondé sur les tâches", P5411_HULTEN))

P5411_FOCUS = r"""\begin{focus}
\textbf{France 2030 au crible de la Cour des comptes.} Cinq ans après le lancement du plan, la \cite{CourComptes2026France2030} en a dressé en octobre 2026 un premier bilan d'ensemble. Sur les 54~milliards d'euros à engager de 2022 à 2026, plus de 33~milliards avaient été engagés à la fin de 2025, pour quelque 7~300~projets, et près de 14~milliards versés aux bénéficiaires; l'aide a pris pour l'essentiel la forme de subventions (82~\%), loin devant les avances remboursables (12~\%) et les prises de participation (6~\%). La Cour relève que le plan a été lancé et adopté sans étude d'impact préalable, l'évaluation macroéconomique ex ante, qui conclut à un gain de 0.4 à 0.6~point de PIB en 2030, n'ayant été produite qu'en avril 2026, et que 642~projets seulement, soit moins de 10~\%{} des projets financés, étaient achevés à la fin de 2025, ce qui interdit encore toute mesure d'impact. Les premières évaluations suggèrent un effet déclencheur déterminant pour la moitié environ des projets soutenus, les autres bénéficiant d'effets d'accélération ou d'amplification, sans que les effets d'aubaine ni l'effet d'entraînement sur l'investissement privé puissent encore être mesurés. Le \cite{CSIA2026} parvient à un diagnostic voisin, puisque son rapport d'avril 2026 qualifie le déploiement de massif et rapide mais juge l'impact à renforcer. Les recommandations de la Cour -- réserver les subventions aux cas où aucun autre instrument ne convient, publier la liste des bénéficiaires, suivre des cohortes d'entreprises aidées pour permettre l'évaluation ex post, limiter le nombre de domaines prioritaires de tout plan futur -- rejoignent la leçon de la théorie: une politique industrielle verticale ne se justifie que si elle se donne dès l'origine les moyens de savoir si elle réussit.
\end{focus}"""
INS.append(('5.4.1.1', "à l'image de la DARPA américaine dont France 2030 revendique l'inspiration", P5411_FOCUS))

RET['5.4.1.1'] = r"""\begin{retenir}
La croissance endogène explique le progrès technique que le modèle de \cite{Solow1956} laissait exogène: la connaissance étant un bien non rival, sa production engendre des rendements croissants, que \cite{Romer1986} loge dans des externalités -- la forme réduite $Y=AK$ donne un taux de croissance $g=sA-(n+\delta)$ sur lequel l'épargne et les politiques publiques agissent durablement -- et que \cite{Romer1990} rémunère par le monopole temporaire que confèrent les brevets; \cite{Lucas1988} fonde la croissance sur l'accumulation du capital humain et ses externalités, et \cite{Barro1990} montre que le taux d'imposition qui maximise la croissance égale l'élasticité de la production aux services publics productifs, taux pour lequel le dernier euro dépensé rapporte un euro de production. \cite{Schumpeter1911} fait de l'entrepreneur, financé par le crédit bancaire, l'agent de combinaisons nouvelles dont le profit est érodé par l'imitation; les grappes d'innovations de \cite{Schumpeter1939} et la destruction créatrice de \cite{Schumpeter1942} trouvent leur formalisation dans le modèle à échelles de qualité de \cite{AghionHowitt1992}, couronné par le prix Nobel 2025, d'où découlent la relation en U inversé entre concurrence et innovation et le rôle décisif des entrants. Le financement de l'innovation cumule les défaillances de marché -- paradoxe d'Arrow, actifs immatériels, rendements en loi de puissance --, ce qui explique le capital-risque: les jeunes entreprises françaises ont levé 7.39~milliards d'euros en 2025 selon \cite{EY2026CapitalRisque}, loin du Royaume-Uni, et le goulet reste le capital de croissance. Le soutien public français repose sur le crédit d'impôt recherche, dont l'additionnalité n'est établie que pour les PME selon la \cite{CNEPI2021}, sur Bpifrance et sur France 2030, dont la \cite{CourComptes2026France2030} relève qu'il a été lancé sans étude d'impact, finance surtout des subventions et n'a eu d'effet déclencheur que pour la moitié environ des projets. L'intelligence artificielle, technologie à usage général au sens de \cite{BresnahanTrajtenberg1995}, accroît la productivité globale, en vertu du théorème de \cite{Hulten1978}, du produit de la part des tâches qu'elle touche par l'économie de coût qu'elle y procure: \cite{Acemoglu2024} en tire un gain de 0.66~\%{} en dix ans, quand les hypothèses de \cite{AghionBunel2024} le portent à environ 0.7~point par an.
\end{retenir}"""

# =============================================================================================
# 5.4.1.2 La transition énergétique : vers une croissance verte ?
# =============================================================================================

P5412_KAYA = r"""\begin{proposition}[Décomposition de Kaya]
Les émissions de dioxyde de carbone $E$ d'un pays s'écrivent comme le produit de quatre termes:
\[E=N\times\frac{Y}{N}\times\frac{Q}{Y}\times\frac{E}{Q},\]
où $N$ est la population, $Y/N$ le PIB par habitant, $Q/Y$ l'intensité énergétique du PIB, $Q$ désignant la consommation d'énergie, et $E/Q$ le contenu en carbone de l'énergie. En notant $g_{X}$ le taux de croissance d'une variable $X$, le taux de croissance des émissions est, au premier ordre, la somme des taux de croissance des quatre facteurs:
\[g_{E}\simeq g_{N}+g_{Y/N}+g_{Q/Y}+g_{E/Q}.\]
Pour que les émissions baissent au taux annuel $x$ tandis que le PIB croît au taux $g_{N}+g_{Y/N}$, l'intensité en carbone du PIB, $E/Y$, doit baisser au taux $x+g_{N}+g_{Y/N}$ environ.
\end{proposition}
\begin{proof}
L'égalité est une identité: dans le produit $N\times\frac{Y}{N}\times\frac{Q}{Y}\times\frac{E}{Q}$, chaque grandeur intermédiaire figure une fois au numérateur et une fois au dénominateur, si bien qu'il ne reste que $E$.

Pour passer aux taux de croissance, prenons le logarithme, qui transforme le produit en somme: $\ln E=\ln N+\ln\frac{Y}{N}+\ln\frac{Q}{Y}+\ln\frac{E}{Q}$. En dérivant par rapport au temps, et puisque la dérivée de $\ln X(t)$ est $\frac{\dot X}{X}$, le taux de croissance instantané de $X$, on obtient que les taux de croissance instantanés s'additionnent exactement. En temps discret, la même identité donne:
$$1+g_E=(1+g_N)(1+g_{Y/N})(1+g_{Q/Y})(1+g_{E/Q})$$
En développant le produit, on obtient $1$, plus la somme des quatre taux, plus des produits de deux taux ou plus; pour des taux de quelques pour cent, ces produits sont de l'ordre de quelques dix-millièmes et peuvent être négligés, d'où l'approximation annoncée.

Enfin, l'intensité en carbone du PIB s'écrit $\frac{E}{Y}=\frac{Q}{Y}\times\frac{E}{Q}$, et le même raisonnement donne $g_{E/Y}\simeq g_{Q/Y}+g_{E/Q}$. L'approximation précédente devient $g_E\simeq g_N+g_{Y/N}+g_{E/Y}$; imposer que les émissions baissent au taux $x$, c'est-à-dire $g_E=-x$, donne $g_{E/Y}\simeq-x-g_N-g_{Y/N}$: l'intensité en carbone doit baisser d'autant plus vite que la population et le PIB par habitant augmentent.
\end{proof}

\noindent Avec une population qui croît de 0.3~\%{} par an et un PIB par habitant qui croît de 1~\%{} par an, réduire les émissions de 5~\%{} par an exige ainsi une baisse de l'intensité en carbone du PIB d'environ 6.3~\%{} par an. La décomposition, popularisée par les travaux réunis par \cite{KayaYokobori1997}, éclaire le débat qui suit: la croissance verte parie sur une baisse suffisamment rapide des deux derniers termes, quand les partisans de la décroissance jugent ce rythme hors d'atteinte et proposent de faire porter une partie de l'effort sur le PIB par habitant."""
INS.append(('5.4.1.2', "La question devient alors celle du \\textbf{découplage}", P5412_KAYA))

P5412_HOTELLING = r"""\begin{proposition}[Règle de Hotelling]
Un stock connu $S_{0}$ d'une ressource épuisable est exploité par des propriétaires concurrentiels, au coût marginal d'extraction constant $c$, le taux d'intérêt étant $r$. À l'équilibre, la rente unitaire $p_{t}-c$ croît au taux d'intérêt:
\[p_{t}-c=(p_{0}-c)(1+r)^{t},\]
et le niveau initial de la rente est l'unique valeur pour laquelle le stock est épuisé au moment où le prix atteint le prix au-delà duquel la demande s'annule.
\end{proposition}
\begin{proof}
Le propriétaire d'une unité de ressource peut l'extraire à la date $t$ et placer la rente $p_{t}-c$ au taux $r$, ce qui lui procure $(1+r)(p_{t}-c)$ à la date $t+1$, ou la laisser sous terre et l'extraire à la date $t+1$, pour une rente $p_{t+1}-c$. Si $p_{t+1}-c>(1+r)(p_{t}-c)$, tous les propriétaires reportent leur extraction: l'offre présente diminue, ce qui fait monter le prix présent, et l'offre future augmente, ce qui fait baisser le prix futur. Dans le cas inverse, tous extraient immédiatement et les mouvements de prix sont opposés. L'équilibre exige donc l'indifférence entre deux dates successives, $p_{t+1}-c=(1+r)(p_{t}-c)$, et la formule s'en déduit par récurrence.

Il reste à déterminer la rente initiale. Si elle était trop faible, les prix resteraient bas longtemps, la demande serait forte et le stock s'épuiserait alors que des acheteurs seraient encore prêts à payer la ressource plus cher que son coût: les propriétaires auraient eu intérêt à conserver une partie du stock pour la vendre plus tard, ce qui contredit l'équilibre. Si elle était trop élevée, le prix atteindrait le prix maximal avant l'épuisement, et une partie du stock ne serait jamais vendue: ses propriétaires auraient intérêt à baisser leur prix. La quantité extraite cumulée étant une fonction strictement décroissante de la rente initiale, il existe une seule rente initiale pour laquelle elle égale exactement le stock.
\end{proof}

\noindent La règle de \cite{Hotelling1931} précise l'objet de la règle de \cite{Hartwick1977}: la rente qu'il faut réinvestir pour maintenir la consommation est celle qui croît au taux d'intérêt. Elle éclaire aussi le \og paradoxe vert\fg{} formulé par \cite{Sinn2008}: une taxe sur le carbone dont le taux doit croître plus vite que le taux d'intérêt réduit la rente future relativement à la rente présente, et incite les propriétaires de ressources fossiles à accélérer l'extraction, ce qui accroît les émissions à court terme. La figure ci-dessous permet de comparer les sentiers d'extraction avec et sans une telle taxe.

@@GRAPHE-hotelling@@"""
INS.append(('5.4.1.2', "la règle de \\cite{Hartwick1977} en donne la traduction opérationnelle", P5412_HOTELLING))

P5412_FOCUS = r"""\begin{focus}
\textbf{Le leasing social de voitures électriques.} Pour rendre la transition accessible aux ménages modestes qui utilisent leur voiture pour travailler, l'État a ouvert au début de 2024 un dispositif de location longue durée d'une voiture électrique neuve à loyer réduit, sous condition de ressources. La première édition a été close en quelques semaines, avec près de 50~000~véhicules commandés, selon le \cite{InfoGouv2025Leasing}; la seconde, ouverte le 30~septembre~2025 avec une enveloppe d'environ 370~millions d'euros financée par les certificats d'économies d'énergie, a atteint son objectif de 50~000~véhicules au début de janvier 2026, d'après le \cite{Economie2026Leasing}, qui indique que 34~\%{} des véhicules commandés sont fabriqués en France. L'étude de la statistique publique invite à nuancer le ciblage. Selon \cite{ColletVolat2026}, les ménages dont le revenu fiscal de référence est inférieur à la médiane ont acquis en 2024 44~\%{} des voitures électriques neuves aidées, mais perçu 67~\%{} des aides; les bénéficiaires du leasing social, plus jeunes que la moyenne et pour moitié ruraux, ont obtenu une réduction moyenne d'environ 12~800~euros en cumulant le bonus et l'aide au leasing, mais 60~\%{} d'entre eux appartenaient aux quatrième et cinquième déciles, alors que les trois premiers déciles forment les trois cinquièmes des ménages éligibles. Le dispositif illustre un dilemme de la transition: une taxe carbone seule pèserait d'abord sur les ménages qui ne peuvent pas changer de véhicule, tandis qu'une subvention ciblée coûte au budget et peine à atteindre précisément ceux qu'elle vise.
\end{focus}"""
FIN.append(('5.4.1.2', "Les défis économiques", P5412_FOCUS))

RET['5.4.1.2'] = r"""\begin{retenir}
Le débat sur la compatibilité de la croissance et de l'environnement oppose la soutenabilité faible, issue de \cite{Solow1974} et rendue opérationnelle par la règle de \cite{Hartwick1977} -- réinvestir en capital reproductible la rente des ressources épuisables, qui croît au taux d'intérêt selon la règle de \cite{Hotelling1931} --, à la soutenabilité forte de \cite{Daly1991}, pour qui le capital naturel critique n'est pas substituable. La courbe environnementale de Kuznets mise en évidence par \cite{GrossmanKrueger1995} vaut pour des polluants locaux, non pour les gaz à effet de serre: les émissions territoriales françaises ont baissé de près d'un tiers depuis 1990, mais l'empreinte carbone mesurée par l'\cite{INSEE2026Empreinte} atteint encore 571~millions de tonnes en 2025, et la décomposition de \cite{KayaYokobori1997} montre que réduire les émissions de 5~\%{} par an avec une croissance de 1.3~\%{} exige une baisse de l'intensité en carbone du PIB d'environ 6.3~\%{} par an. Au diagnostic d'effondrement de \cite{Meadows1972}, l'analyse dominante oppose le coût de l'inaction chiffré par \cite{Stern2006} -- de 5 à 20~\%{} du PIB mondial, contre environ 1~\%{} par an pour l'action -- et, pour la France, le constat de \cite{PisaniMahfouz2023}: la transition est un choc d'offre qui exige 66~milliards d'euros d'investissements supplémentaires par an en 2030 et ralentit la productivité. Le climat étant un bien commun mondial, la tragédie décrite par \cite{Hardin1968}, le verrouillage carbone analysé par \cite{Unruh2000} et les gouvernances polycentriques étudiées par \cite{Ostrom1990} font de la coordination internationale la condition de l'efficacité, tandis que l'annonce d'une taxe carbone croissant plus vite que le taux d'intérêt peut, selon \cite{Sinn2008}, accélérer l'extraction des ressources fossiles. L'acceptabilité sociale impose enfin des dispositifs ciblés comme le leasing social, dont \cite{ColletVolat2026} montrent qu'il a surtout bénéficié aux quatrième et cinquième déciles de revenu.
\end{retenir}"""

# =============================================================================================
# 5.4.1.3 La politique de l'Union européenne en faveur de la croissance et de la compétitivité
# =============================================================================================

P5413_MULT = r"""\begin{proposition}[Multiplicateur d'une dépense publique en économie ouverte]
Dans une économie à prix fixes, la consommation vaut $C=C_{0}+c(1-t)Y$ et les importations $M=M_{0}+mY$, l'investissement et les exportations étant exogènes, avec $0<c<1$, $0<t<1$ et $0<m<1$. Si une dépense publique supplémentaire $\Delta G$ porte pour une part $\mu$ sur des biens importés, la production nationale varie de:
\[\Delta Y=\frac{1-\mu}{1-c(1-t)+m}\,\Delta G.\]
Le multiplicateur diminue avec la part importée de la dépense, $\mu$, et avec la propension à importer, $m$; une dépense entièrement importée ne soutient pas la production nationale.
\end{proposition}
\begin{proof}
La production nationale égale la demande qui s'adresse à elle: $Y=C+I+G+X-M$. La part importée de la dépense publique supplémentaire, $\mu\Delta G$, est une demande adressée aux producteurs étrangers: elle accroît les importations du même montant. En différence par rapport à l'équilibre initial, et puisque $I$, $X$, $C_{0}$ et $M_{0}$ ne varient pas:
\[\Delta Y=c(1-t)\Delta Y+\Delta G-\left(m\Delta Y+\mu\Delta G\right).\]
On en tire $\Delta Y\,[1-c(1-t)+m]=(1-\mu)\Delta G$. Le crochet est strictement positif, puisque $c(1-t)<1$ et $m>0$, d'où la formule. Le multiplicateur $(1-\mu)/[1-c(1-t)+m]$ décroît avec $\mu$, dont il est une fonction affine de pente négative, et avec $m$, qui augmente son dénominateur; il s'annule pour $\mu=1$.
\end{proof}

\noindent Avec $c=0.8$, $t=0.4$ et $m=0.3$, le multiplicateur d'une dépense produite sur le territoire vaut $1/(1-0.48+0.3)\simeq1.22$; si la moitié de la dépense est importée, il tombe à 0.61. C'est l'argument économique de la préférence européenne; il ne dit rien du coût des équipements, qui peut être plus élevé, ni de leurs effets de long terme sur la productivité, qui dépendent de la part de l'effort consacrée à la recherche."""
INS.append(('5.4.1.3', "À court terme, la dépense militaire est une dépense publique comme une autre", P5413_MULT))

P5413_FOCUS = r"""\begin{focus}
\textbf{Le règlement européen sur les semi-conducteurs à l'épreuve des faits.} Conçu après les pénuries de puces de la crise sanitaire et entré en vigueur en septembre 2023, le règlement européen sur les semi-conducteurs poursuit l'objectif de la décennie numérique: porter à 20~\%{} la part de l'Union dans la valeur de la production mondiale de puces avancées et durables en 2030. Dans son rapport spécial d'avril 2025, la \cite{CCE2025Puces} juge cet objectif hors d'atteinte. Selon les prévisions de la Commission elle-même, datées de juillet 2024, la part de l'Union dans la chaîne de valeur mondiale ne passerait que de 9.8~\%{} en 2022 à 11.7~\%{} en 2030, alors qu'atteindre 20~\%{} supposerait de multiplier par quatre environ la capacité de production; la Commission ne gère que 5~\%{} (4.5~milliards d'euros) des quelque 86~milliards de financements attendus d'ici 2030, le reste dépendant des aides des États membres et de l'investissement privé, qu'elle n'a pas mandat de coordonner. En France, la \cite{CourComptes2026SemiConducteurs} a recensé 8.7~milliards d'euros d'aides publiques programmées en faveur de la filière de 2018 à 2025, l'un des montants les plus élevés jamais accordés à un secteur, et recommande de fixer des objectifs chiffrés par type de puce et de mieux relier le suivi des aides aux objectifs de souveraineté. L'exemple montre la limite d'une politique industrielle européenne dotée d'objectifs communs, mais de moyens essentiellement nationaux.
\end{focus}"""
FIN.append(('5.4.1.3', "Sécurité économique et réarmement", P5413_FOCUS))

RET['5.4.1.3'] = r"""\begin{retenir}
Le marché unique, issu de l'Acte unique de 1986 et fondé sur la reconnaissance mutuelle, et la politique de concurrence, compétence exclusive de l'Union complétée par la régulation des grandes plateformes numériques, forment l'instrument matriciel de la croissance européenne; selon \cite{FMI2025Integration}, les barrières qui subsistent entre États membres équivalent pourtant à des droits de douane de 44~\%{} sur les biens et de 110~\%{} sur les services, estimation dont la méthode est discutée. Après l'échec de la stratégie de Lisbonne et les résultats inégaux d'Europe 2020, coordinations souples sans compétences ni sanctions, les rapports de \cite{Letta2024} et de \cite{Draghi2024} ont fourni la doctrine du tournant compétitivité: l'écart de PIB avec les États-Unis est passé d'environ 15~\%{} en 2002 à 30~\%{} en 2023, pour plus de 70~\%{} du fait de la productivité, et le combler exigerait de 750 à 800~milliards d'euros d'investissement supplémentaire par an, soit 4.4 à 4.7~\%{} du PIB. Le pacte vert -- neutralité climatique en 2050 et réduction de 55~\%{} des émissions en 2030, objectif complété en mars 2026 par une réduction de 90~\%{} en 2040 selon le \cite{Consilium2026Climat2040} -- s'appuie sur la tarification du carbone et sur le mécanisme d'ajustement carbone aux frontières, entré en régime définitif le 1\up{er}~janvier~2026, tandis que NextGenerationEU a instauré l'emprunt commun, dont la pérennité reste débattue. Depuis 2022, la compétitivité se pense aussi en termes de sécurité: le réarmement financé notamment par l'instrument SAFE adopté par le \cite{Conseil2025SAFE} soutient d'autant moins l'activité européenne que les équipements sont importés, le multiplicateur d'une dépense publique étant proportionnel à la part produite sur le territoire. Le règlement sur les semi-conducteurs illustre enfin les limites d'une politique industrielle aux objectifs communs et aux moyens nationaux: la \cite{CCE2025Puces} juge hors d'atteinte l'objectif de 20~\%{} de la production mondiale en 2030, la part de l'Union ne devant atteindre que 11.7~\%.
\end{retenir}"""

# =============================================================================================
# 5.4.2.1 Les enjeux économiques liés à l'immigration
# =============================================================================================

P5421_SURPLUS = r"""\begin{proposition}[Surplus de l'immigration]
Dans une économie produisant un bien unique avec du capital, détenu par les natifs, et du travail homogène, le salaire est égal à la productivité marginale du travail. On note $L$ l'emploi des natifs, $M$ celui des immigrés, $m=M/(L+M)$ leur part dans l'emploi, $s$ la part du travail dans le revenu national $Y$ et $e<0$ l'élasticité du salaire à l'emploi, à capital donné. Au second ordre en $m$:
\begin{enumerate}
\item Le salaire baisse d'environ $|e|\,m$ en proportion, et la perte des travailleurs natifs, $|e|\,m\,s\,Y$ environ, est intégralement transférée aux détenteurs du capital.
\item Le gain net des natifs, appelé surplus de l'immigration, vaut environ:
\[\frac{\text{surplus}}{Y}\simeq\frac{1}{2}\,|e|\,s\,m^{2}.\]
\end{enumerate}
\end{proposition}
\begin{proof}
Approximons la courbe de demande de travail par une droite au voisinage de l'équilibre. Le salaire initial étant $w$, l'arrivée de $M$ travailleurs fait passer l'emploi de $L$ à $L+M$; par définition de l'élasticité, le salaire baisse de $\Delta w\simeq|e|\,w\,M/L$, soit, au premier ordre en $m$, $\Delta w/w\simeq|e|\,m$. Les travailleurs natifs perdent $L\,\Delta w\simeq|e|\,m\,wL$, et $wL\simeq sY$ au même ordre: c'est le rectangle de la figure ci-dessous. Le revenu des natifs comprend aussi celui du capital, égal à la production diminuée de la masse salariale. La production supplémentaire est l'aire sous la courbe de demande de travail entre $L$ et $L+M$, soit $M\,(w-\Delta w/2)$ pour une droite; les immigrés reçoivent $M(w-\Delta w)$. Le revenu du capital augmente donc de la perte des travailleurs natifs, $L\Delta w$, plus le triangle $\frac{1}{2}M\Delta w$. Le gain net des natifs est ce triangle:
\[\frac{1}{2}M\,\Delta w\simeq\frac{1}{2}\,M\,|e|\,w\,\frac{M}{L}=\frac{1}{2}\,|e|\,wL\,\left(\frac{M}{L}\right)^{2}\simeq\frac{1}{2}\,|e|\,s\,Y\,m^{2},\]
les approximations $M/L\simeq m$ et $wL\simeq sY$ ne modifiant le résultat qu'aux ordres supérieurs. Il est positif: les natifs gagnent à l'immigration parce que les immigrés sont payés à la productivité marginale du dernier travailleur, inférieure à celle de tous les autres.
\end{proof}

\noindent Avec $|e|=0.3$, $s=0.7$ et $m=0.1$, le surplus atteint environ 0.1~\%{} du revenu national, quand le transfert du travail vers le capital représente 2.1~\%: c'est l'ordre de grandeur que retient \cite{Borjas1995}, pour qui l'immigration est d'abord une redistribution. Le résultat suppose le capital fixe; si l'investissement s'ajuste, le salaire revient à son niveau initial à long terme, et si les immigrés sont complémentaires des natifs plutôt que substituables, les salaires des natifs peuvent augmenter -- deux raisons de la faiblesse des effets mesurés.

@@GRAPHE-immigration@@"""
INS.append(('5.4.2.1', "\\textbf{ambivalents à court terme}", P5421_SURPLUS))

P5421_FOCUS = r"""\begin{focus}
\textbf{La loi du 26 janvier 2024 et les métiers en tension.} Le projet de loi présenté en conseil des ministres le 1\up{er}~février~2023 comptait 27~articles; le texte adopté par le Parlement le 19~décembre~2023 en comptait 86, selon \cite{ViePublique2024Immigration}. Par sa décision du 25~janvier~2024, le \cite{CC2024Immigration} en a censuré 35, totalement ou partiellement: 32 pour des motifs de procédure, comme \og cavaliers législatifs\fg{} sans lien avec le texte initial, et trois sur le fond, parmi lesquels figuraient l'exigence d'une durée de séjour régulier pour bénéficier de certaines prestations, comme les aides au logement ou les allocations familiales, et l'instauration de quotas migratoires. Le volet économique de la loi tient surtout à la création, à titre expérimental jusqu'à la fin de 2026, d'une carte de séjour \og travail dans des métiers en tension\fg{}, que le préfet peut accorder à un étranger justifiant de trois ans de résidence en France et d'au moins douze mois d'activité salariée, consécutifs ou non, au cours des vingt-quatre derniers mois. Le dispositif répond à la logique de l'appariement plutôt qu'à celle du nombre: il ne crée pas de nouveaux flux, mais régularise des travailleurs déjà en emploi dans des secteurs où les offres d'emploi peinent à être pourvues, ce qui réduit les distorsions de concurrence liées au travail non déclaré; son caractère discrétionnaire en limite en revanche la prévisibilité pour les employeurs comme pour les salariés.
\end{focus}"""
FIN.append(('5.4.2.1', "L’immigration qualifiée", P5421_FOCUS))

RET['5.4.2.1'] = r"""\begin{retenir}
La France reste, au sein de l'OCDE, un pays d'immigration modérée -- un stock d'immigrés d'environ 10~\%{} de la population en 2019 et un flux annuel d'environ 0.4~\%{} de la population, contre 0.85~\%{} en moyenne selon \cite{Auriol2021} --, malgré une perception inverse. Les effets de l'immigration sur le marché du travail sont faibles en moyenne et concentrés sur les moins qualifiés: \cite{Borjas2003} estime qu'un doublement de l'immigration réduirait de 3~\%{} les salaires des moins qualifiés aux États-Unis, mais l'exode de Mariel étudié par \cite{Card1990} n'a pas durablement dégradé l'emploi à Miami, et le surplus que les natifs retirent de l'immigration, que \cite{Borjas1995} mesure par un triangle proportionnel au carré de la part des immigrés dans l'emploi, est faible au regard du transfert qu'elle opère du travail vers le capital. L'effet net sur les finances publiques est compris entre $-0.5$ et $+0.5$~\%{} du PIB selon les hypothèses retenues par \cite{Auriol2022}, et l'insertion reste le point faible français: d'après l'\cite{INSEE2024imm2}, le taux d'emploi des immigrés était de 59.7~\%{} en 2022, contre 70.7~\%{} pour les personnes sans ascendance migratoire. L'immigration qualifiée stimule l'innovation et le commerce, mais elle reste marginale en France, où l'immigration familiale domine, ce qui conduit \cite{Auriol2021} à recommander de faciliter le maintien des diplômés étrangers. La loi du 26~janvier~2024, dont le \cite{CC2024Immigration} a censuré 35~articles sur 86, a créé à titre expérimental un titre de séjour pour les métiers en tension, et le vieillissement, qui ferait baisser la population à partir de 2037 dans le scénario central de l'INSEE, rend la question migratoire indissociable de celle de la croissance potentielle.
\end{retenir}"""

# =============================================================================================
# 5.4.2.2 La soutenabilité des systèmes de retraite
# =============================================================================================

P5422_AARON = r"""\begin{proposition}[Rendement implicite de la répartition]
Dans une économie à générations imbriquées, chaque génération travaille une période puis est retraitée la suivante. La population active croît au taux $n$ et le salaire réel au taux $g$, et le régime par répartition prélève chaque période le taux de cotisation constant $\tau$ sur les salaires pour verser l'intégralité des recettes aux retraités. Le rendement implicite des cotisations d'une génération vaut alors:
\[1+\rho=(1+n)(1+g),\quad\text{soit}\quad\rho\simeq n+g,\]
le taux de croissance de la masse salariale. Une génération gagne à la répartition plutôt qu'à la capitalisation si et seulement si $(1+n)(1+g)>1+r$, où $r$ est le taux d'intérêt réel.
\end{proposition}
\begin{proof}
Suivons une génération sur ses deux périodes. À la date $t$, ses $N_t$ membres travaillent, perçoivent le salaire $w_t$ et versent chacun la cotisation $\tau w_t$.

À la date $t+1$, ces mêmes personnes sont retraitées. Le régime verse aux retraités l'intégralité des cotisations de la période, payées par les $N_{t+1}=(1+n)N_t$ actifs de la génération suivante, qui perçoivent le salaire $w_{t+1}=(1+g)w_t$. Les recettes valent donc $\tau w_{t+1}N_{t+1}$, et elles sont partagées entre les $N_t$ retraités, si bien que chacun perçoit:
$$P_{t+1}=\frac{\tau\,w_{t+1}\,N_{t+1}}{N_t}=\frac{\tau\,(1+g)w_t\,(1+n)N_t}{N_t}=\tau\,w_t\,(1+g)(1+n)$$
Pour une cotisation $\tau w_t$ versée à la date $t$, chaque membre de la génération reçoit donc $(1+n)(1+g)$ fois cette somme à la date suivante: c'est exactement comme s'il avait placé sa cotisation au taux $\rho$ défini par $1+\rho=(1+n)(1+g)$. Ce rendement implicite est le taux de croissance de la masse salariale, produit du nombre d'actifs et du salaire.

Comparons avec la capitalisation: la même cotisation placée au taux d'intérêt réel $r$ rapporterait $(1+r)\,\tau w_t$ à la date suivante. La génération gagne donc à la répartition si et seulement si $(1+n)(1+g)>1+r$. Enfin, en développant, $(1+n)(1+g)=1+n+g+ng$; pour des taux de quelques pour cent, le produit $ng$ est de l'ordre de quelques dix-millièmes et peut être négligé, d'où $\rho\simeq n+g$.
\end{proof}

\noindent Ce résultat, établi par \cite{Samuelson1958} pour la croissance démographique et étendu par \cite{Aaron1966} aux gains de productivité, est connu sous le nom de paradoxe de l'assurance sociale: si la masse salariale croît plus vite que le taux d'intérêt, la répartition améliore le sort de toutes les générations. Lorsque le taux d'intérêt excède durablement la croissance, la capitalisation devient plus rentable, mais le passage de l'une à l'autre impose à une génération de financer à la fois les pensions en cours et sa propre épargne."""
INS.append(('5.4.2.2', "Le théorème d'\\cite{Samuelson1958} rappelle d'ailleurs", P5422_AARON))

P5422_EQUILIBRE = r"""\begin{proposition}[Équilibre d'un régime par répartition]
Un régime par répartition compte $N_{a}$ cotisants payés en moyenne $w$ et $N_{r}$ retraités percevant en moyenne la pension $P$. Il est équilibré si et seulement si son taux de cotisation vaut:
\[\tau=\frac{P}{w}\times\frac{N_{r}}{N_{a}},\]
c'est-à-dire le produit du taux de remplacement moyen, $P/w$, par le rapport démographique entre retraités et cotisants. Si ce rapport augmente dans la proportion $1+d$, l'équilibre exige une hausse du taux de cotisation dans la même proportion, ou une baisse du taux de remplacement dans la proportion $1/(1+d)$, ou un report de l'âge de départ qui ramène le rapport démographique à son niveau initial, ou une combinaison de ces trois leviers.
\end{proposition}
\begin{proof}
Les recettes du régime sont $\tau wN_{a}$ et ses dépenses $PN_{r}$; l'équilibre $\tau wN_{a}=PN_{r}$ équivaut à la formule. Si $N_{r}/N_{a}$ est multiplié par $1+d$, le produit $(P/w)(N_{r}/N_{a})$ l'est aussi à taux de remplacement donné, d'où le taux de cotisation requis, $(1+d)\tau$; à taux de cotisation donné, l'égalité n'est préservée que si $P/w$ est divisé par $1+d$. Reporter l'âge de départ transforme des retraités en cotisants: $N_{r}$ diminue et $N_{a}$ augmente, ce qui permet de ramener $N_{r}/N_{a}$ à sa valeur initiale sans modifier les deux autres paramètres. Tout triplet qui maintient le produit égal au taux de cotisation est une combinaison possible.
\end{proof}

\noindent Avec un taux de remplacement moyen de 50~\%{} et 1.7~cotisant par retraité, le taux d'équilibre vaut $0.5/1.7\simeq29~\%$; si le nombre de cotisants par retraité tombe à 1.4, il faut le porter à environ 36~\%{} ou ramener le taux de remplacement à 41~\%{} environ. Ce sont ces trois leviers que le \cite{COR2026} chiffre pour la France."""
INS.append(('5.4.2.2', "Ce choix porte sur trois paramètres, entre lesquels l'équilibre d'un régime par répartition impose d'arbitrer", P5422_EQUILIBRE))

P5422_FOCUS = r"""\begin{focus}
\textbf{Les comptes notionnels suédois et leur mécanisme d'équilibrage.} Votée en 1998 et appliquée à partir de 1999, la réforme suédoise a transformé le régime public, à prestations définies, en un régime par répartition à cotisations définies, complété par un étage individuel par capitalisation, comme le rappelle \cite{Sunden2004}. Le prélèvement total atteint 18.5~\%{} du revenu soumis à cotisation: 16~points alimentent un compte notionnel, revalorisé au rythme de la croissance du salaire moyen, et 2.5~points sont placés sur des fonds de pension. Au départ, le capital notionnel est converti en rente en tenant compte de l'espérance de vie de la génération, si bien que l'allongement de la vie réduit la pension à âge de départ donné, sauf à travailler plus longtemps. Surtout, le régime comporte un mécanisme d'équilibrage automatique: lorsque le rapport entre ses actifs, réserves et cotisations futures capitalisées, et ses engagements tombe sous un, la revalorisation des comptes et des pensions est réduite jusqu'au retour à l'équilibre. Ce rapport est passé sous un pour la première fois en 2008, et, d'après la \cite{Pensionsmyndigheten2013}, l'équilibrage a réduit les pensions de 3.0~\%{} en 2010 et de 4.3~\%{} en 2011; il les a de nouveau abaissées de 2.7~\%{} en 2014, selon le rapport annuel de la \cite{Pensionsmyndigheten2015}. L'ajustement initialement requis était si important que le gouvernement a modifié le mécanisme pour en lisser l'effet sur les pensions en cours, comme le relèvent \cite{BarrDiamond2011}, qui proposent d'en répartir davantage la charge entre cotisants et retraités. L'exemple montre qu'un régime par répartition peut s'équilibrer sans décision politique annuelle, mais au prix d'un report du risque sur les retraités.
\end{focus}"""
FIN.append(('5.4.2.2', "Le système de retraite en 2026", P5422_FOCUS))

RET['5.4.2.2'] = r"""\begin{retenir}
Les systèmes de retraite combinent trois piliers -- régimes obligatoires, retraite professionnelle, épargne individuelle --, la capitalisation dominant aux États-Unis, aux Pays-Bas ou en Suisse et la répartition en France. Un régime par répartition est équilibré lorsque son taux de cotisation égale le produit du taux de remplacement moyen par le rapport entre retraités et cotisants: la hausse de ce rapport doit être compensée par l'un des trois leviers que sont l'âge de départ, le taux de prélèvement et le niveau relatif des pensions. Selon \cite{Samuelson1958} et \cite{Aaron1966}, la répartition rapporte le taux de croissance de la masse salariale et la capitalisation le taux d'intérêt, ce qui rend la seconde plus rentable lorsque le rendement du capital excède la croissance, mais plus risquée, impuissante face au choc démographique et coûteuse pour la génération de la transition. Le \cite{COR2026} évalue les dépenses à 422.2~milliards d'euros en 2025, soit 14.1~\%{} du PIB, à peu près stables jusqu'en 2045 puis à 15.3~\%{} en 2070, et le déficit à 0.2~point de PIB en 2030, 0.9 en 2045 et 2.4 en 2070; équilibrer le système par le seul âge supposerait un âge effectif de départ de 64.4~ans en 2030 et de 67.6~ans en 2070. La réforme de 2023, qui portait l'âge légal de 62 à 64~ans, a été suspendue par la loi de financement de la sécurité sociale pour 2026 jusqu'au 1\up{er}~janvier~2028, selon \cite{ViePublique2026LFSS}, la génération 1964 partant à 62~ans et 9~mois avec 170~trimestres. Parmi les réformes systémiques, les comptes notionnels suédois montrent qu'un régime par répartition peut s'équilibrer automatiquement: leur mécanisme d'équilibrage a réduit les pensions de 3.0~\%{} en 2010 et de 4.3~\%{} en 2011, d'après la \cite{Pensionsmyndigheten2013}, ce qui reporte le risque sur les retraités.
\end{retenir}"""

# =============================================================================================
# 5.4.2.3 Soutenir le modèle de santé
# =============================================================================================

P5423_BAUMOL = r"""\begin{proposition}[Maladie des coûts]
Une économie comporte un secteur progressif, dont la productivité du travail croît au taux $g>0$, et un secteur stagnant, comme les soins, dont la productivité est constante; le travail est le seul facteur, et la concurrence sur le marché du travail égalise les salaires des deux secteurs. Alors:
\begin{enumerate}
\item Le prix relatif du bien stagnant croît au taux $g$.
\item Si les quantités produites des deux biens restent dans un rapport constant, la part du secteur stagnant dans l'emploi et dans la dépense nominale tend vers un.
\end{enumerate}
\end{proposition}
\begin{proof}
Notons $a_{1}(t)=a_{1}(0)(1+g)^{t}$ et $a_{2}$ les productivités du travail des secteurs progressif et stagnant, et $w(t)$ le salaire commun. En concurrence, le prix égale le coût unitaire, $p_{i}=w/a_{i}$, donc $p_{2}/p_{1}=a_{1}(t)/a_{2}$, qui croît au taux $g$. Produire les quantités $q_{1}$ et $q_{2}$ requiert $L_{1}=q_{1}/a_{1}$ et $L_{2}=q_{2}/a_{2}$ travailleurs. Si $q_{2}=kq_{1}$ avec $k$ constant, la part du secteur stagnant dans l'emploi vaut:
\[\frac{L_{2}}{L_{1}+L_{2}}=\frac{kq_{1}/a_{2}}{q_{1}/a_{1}+kq_{1}/a_{2}}=\frac{1}{1+a_{2}/(k\,a_{1}(t))},\]
qui tend vers un lorsque $a_{1}(t)$ tend vers l'infini. La dépense nominale consacrée à chaque bien vaut $p_{i}q_{i}=wL_{i}$: les parts dans la dépense égalent les parts dans l'emploi, et tendent donc vers les mêmes limites.
\end{proof}

\noindent Formalisée par \cite{Baumol1967}, la maladie des coûts explique qu'une dépense de santé croissante en part du PIB n'est pas le signe d'une gestion inefficace: elle résulte des gains de productivité du reste de l'économie, qui rendent les heures de travail des soignants relativement plus chères. Elle indique aussi que la croissance générale permet de la financer, puisque le pouvoir d'achat total augmente; la difficulté tient à ce qu'elle passe par des prélèvements obligatoires lorsque la dépense est socialisée."""
INS.append(('5.4.2.3', "Le troisième est la \\textbf{maladie des coûts}", P5423_BAUMOL))

P5423_FOCUS = r"""\begin{focus}
\textbf{Réguler l'installation des médecins?} La liberté d'installation des médecins libéraux est au cœur du débat sur l'accès aux soins, jugé insuffisant sur 87~\%{} du territoire selon la proposition de loi sénatoriale présentée par \cite{ViePublique2025AccesSoins}. Le 7~mai~2025, l'Assemblée nationale a adopté, contre l'avis du gouvernement et par 99~voix contre 9, la proposition de loi transpartisane de Guillaume Garot, qui soumet l'installation à une autorisation de l'agence régionale de santé, délivrée de droit dans les zones sous-dotées et, dans les zones les mieux dotées, seulement lorsqu'un médecin cesse son activité, comme le rapporte \cite{Kagni2025}. Le gouvernement défendait au contraire la formation de davantage de médecins et un principe de solidarité territoriale, repris par la proposition de loi de Philippe Mouiller que le Sénat a adoptée le 13~mai~2025: les médecins des zones bien dotées devraient consulter jusqu'à deux jours par mois dans les territoires les plus fragiles. Saisie à son tour du texte de l'Assemblée, la commission des affaires sociales du Sénat a jugé, dans le rapport de \cite{Imbert2026}, que la régulation coercitive n'était ni efficace ni appropriée, et l'a remplacée par un engagement d'exercice partiel; l'examen en séance n'a pu aboutir le 11~juin~2026, selon la \cite{BanqueTerritoires2026Garot}. Le désaccord porte sur un arbitrage classique entre instruments: une régulation par les quantités oriente l'installation sans coût budgétaire, mais risque, dans une profession en pénurie, de détourner les jeunes médecins de l'exercice libéral, tandis que les incitations financières préservent la liberté de choix au prix d'une dépense publique.
\end{focus}"""
FIN.append(('5.4.2.3', "Organisation, financement", P5423_FOCUS))

RET['5.4.2.3'] = r"""\begin{retenir}
La consommation de soins et de biens médicaux atteint 255~milliards d'euros en 2024, soit 3~723~euros par habitant, et la dépense courante de santé 333~milliards d'euros, soit 11.4~\%{} du PIB, selon la \cite{DREES2025Sante}. La croissance séculaire de la dépense, passée de 2.5~\%{} à plus de 11~\%{} du PIB depuis 1950, tient à l'effet de revenu, au progrès technique médical, à l'assurance et à la maladie des coûts de \cite{Baumol1967}, qui fait croître le prix relatif d'un service dont la productivité progresse lentement au rythme des gains de productivité du reste de l'économie; le vieillissement n'y contribue que pour un demi-point par an environ, la dépense se concentrant dans les derniers mois de vie plus qu'aux grands âges. La dépense est très concentrée -- un Français sur six est en affection de longue durée, pour une dépense moyenne de 9~300~euros par an -- et financée à 79.4~\%{} par l'assurance maladie obligatoire, ce qui laisse aux ménages un reste à charge de 7.8~\%, le plus faible d'Europe, sauf pour les soins de longue durée. Le système bismarckien de 1945 s'est universalisé, fiscalisé et étatisé, et l'ONDAM, fixé à 274.4~milliards d'euros pour 2026 selon \cite{FIPECO2026ONDAM}, est un instrument macroéconomique efficace mais aveugle à l'efficience; la soutenabilité est compromise par un déficit de la sécurité sociale de 21.6~milliards d'euros en 2025, et la régulation de l'installation des médecins, adoptée par l'Assemblée nationale en mai 2025 mais jugée ni efficace ni appropriée par la commission des affaires sociales du Sénat dans le rapport de \cite{Imbert2026}, divise toujours le Parlement. La perte d'autonomie reste le dernier grand risque non couvert: le marché privé de l'assurance dépendance échoue en raison de l'antisélection, de la myopie des assurés et de l'indexation du coût de l'aide sur les salaires, et la cinquième branche créée en 2020 dispose d'une gouvernance, mais non d'une ressource propre.
\end{retenir}"""


# =============================================================================================
# 5.4.3.1 Éducation et capital humain
# =============================================================================================

P5431_MINCER = r"""\begin{proposition}[Différences compensatrices et fonction de gains]
Des individus identiques choisissent librement leur durée d'études $s\in[0,T[$: ils ne perçoivent aucun revenu pendant leurs études, puis le salaire annuel $w(s)$ jusqu'à la date $T$, et actualisent au taux $r>0$. Si tous les niveaux d'études sont choisis à l'équilibre, la valeur actualisée des revenus est la même pour tous, ce qui impose:
\[\ln w(s)=\ln w(0)+rs+\ln\frac{1-e^{-rT}}{1-e^{-r(T-s)}}.\]
Pour une vie active longue, $T$ grand devant $1/r$, on obtient $\ln w(s)\simeq\ln w(0)+rs$: le rendement d'une année d'études est égal au taux d'actualisation.
\end{proposition}
\begin{proof}
La valeur actualisée des revenus d'un individu qui étudie $s$ années vaut:
\[V(s)=\int_{s}^{T}w(s)\,e^{-rt}\,dt=\frac{w(s)}{r}\left(e^{-rs}-e^{-rT}\right).\]
Si $V$ était plus élevée pour une durée $s_{1}$ que pour une autre durée $s_{2}$, personne ne choisirait plus $s_{2}$: l'offre de travail de ce niveau d'études se tarirait, et son salaire monterait jusqu'à rétablir l'égalité. À l'équilibre, $V(s)=V(0)$ pour tout $s$, soit $w(s)\left(e^{-rs}-e^{-rT}\right)=w(0)\left(1-e^{-rT}\right)$, d'où:
\[w(s)=w(0)\,\frac{1-e^{-rT}}{e^{-rs}-e^{-rT}}=w(0)\,e^{rs}\,\frac{1-e^{-rT}}{1-e^{-r(T-s)}}.\]
On obtient la formule en passant au logarithme. Lorsque $T$ tend vers l'infini, $e^{-rT}$ et $e^{-r(T-s)}$ tendent vers zéro, et le dernier terme s'annule.
\end{proof}

\noindent Ce raisonnement d'équilibre, dû à \cite{Mincer1958}, complète la condition individuelle qui précède: celle-ci ne vaut qu'au point que choisit chaque individu, et c'est l'égalisation des valeurs actualisées entre individus qui permet d'en déduire une relation entre salaire et durée d'études valable à tous les niveaux. Avec $r=5~\%$ et $T=40$~ans, cinq années d'études supplémentaires doivent ainsi être compensées par un salaire $e^{0.25}\times(1-e^{-2})/(1-e^{-1.75})\simeq1.34$ fois plus élevé, contre 1.28 avec une vie active infinie. Un rendement estimé supérieur au taux d'un placement sans risque peut refléter des coûts que le modèle ignore -- contraintes de crédit, coût psychique des études, risque sur les revenus futurs -- ou la valeur de signal du diplôme."""
INS.append(('5.4.3.1', "la \\myind{fonction de gains} de \\cite{Mincer1974}", P5431_MINCER))

P5431_FOCUS = r"""\begin{focus}
\textbf{Le dédoublement des classes de CP et de CE1 en éducation prioritaire.} Engagé à la rentrée 2017 dans les réseaux d'éducation prioritaire renforcés, puis étendu aux écoles de REP et à la grande section, le dédoublement ramène les classes concernées à une douzaine d'élèves environ; 330~000~élèves en bénéficiaient en 2021, selon le \cite{MEN2021Dedoublement}. L'évaluation de la DEPP présentée à cette occasion concluait à un effet positif sur deux ans: en fin de CE1, les élèves des classes dédoublées de REP+ obtenaient de meilleurs résultats que des élèves comparables, l'écart observé en début de CP avec les écoles hors éducation prioritaire étant réduit de 16~\%{} en français et de 38~\%{} en mathématiques, et la part des élèves en grande difficulté en mathématiques passant de 21~\%{} en début de CP à 16~\%{} en fin de CE1. L'étude de suivi publiée par \cite{ElBah2026} en février 2026 tempère ce bilan: à l'entrée en sixième, la première cohorte bénéficiaire ne se distingue plus statistiquement des élèves de REP comparables, ni en français ni en mathématiques, sauf dans les départements et régions d'outre-mer, où un effet positif persiste en français. L'étude avance plusieurs explications -- une seule cohorte observée, une exposition limitée à deux années, le choc de la crise sanitaire sur les élèves défavorisés, la rotation des enseignants -- et rapproche ce résultat des travaux américains sur l'atténuation des effets de la réduction de la taille des classes dans l'expérience STAR. Il ne contredit pas l'idée que les investissements précoces sont les plus rentables, mais suggère que leurs effets s'estompent s'ils ne sont pas prolongés par les étapes suivantes de la scolarité.
\end{focus}"""
FIN.append(('5.4.3.1', "Performance et équité", P5431_FOCUS))

RET['5.4.3.1'] = r"""\begin{retenir}
L'éducation est un investissement: l'individu prolonge ses études tant que le rendement d'une année supplémentaire excède son taux d'actualisation, et l'égalisation des valeurs actualisées des revenus entre niveaux d'études, établie par \cite{Mincer1958}, fonde la fonction de gains de \cite{Mincer1974}, dont le rendement $\rho$ est estimé entre 7 et 10~\%{} par année d'études selon \cite{CahucZylberberg2016}. \cite{Becker1993} distingue le capital humain général, que le salarié finance parce qu'il est transférable, du capital humain spécifique, dont l'entreprise partage le coût et le rendement; les externalités mises en évidence par \cite{Lucas1988} font excéder le rendement social au rendement privé et justifient le financement public. L'objection du signalement soutient que le diplôme révèle la productivité au lieu de la produire: les effets de parchemin l'accréditent, les expériences naturelles sur la scolarité obligatoire accréditent le capital humain, et les deux mécanismes coexistent. La France consacre à l'éducation 6.8~\%{} de son PIB en 2024, selon la \cite{DEPP2025DIE}, une part stable depuis 1980 mais mal répartie entre un primaire sous-doté et un lycée mieux doté, et ses résultats reculent: l'enquête PISA 2022 présentée par la \cite{DEPP2023PISA} lui attribue 474~points en mathématiques, 21 de moins qu'en 2018, avec l'un des écarts les plus élevés de l'OCDE entre élèves favorisés et défavorisés. La reproduction sociale analysée par \cite{Bourdieu1979} se mesure par la mobilité intergénérationnelle: en France, l'origine sociale explique environ 30~\%{} de la variance des rangs de revenu selon \cite{AbbasSicsic2022}, et il faudrait six générations pour qu'un descendant de famille modeste atteigne le revenu moyen, d'après l'\cite{OCDE2018Ascenseur}. Le dédoublement des classes de CP et de CE1 en éducation prioritaire, dont l'effet positif mesuré en fin de CE1 n'est plus perceptible à l'entrée en sixième selon \cite{ElBah2026}, montre enfin que les gains précoces s'estompent s'ils ne sont pas prolongés.
\end{retenir}"""

# =============================================================================================
# 5.4.3.2 Le logement, un enjeu économique et social
# =============================================================================================

P5432_INCIDENCE = r"""\begin{proposition}[Incidence d'une aide personnelle au logement]
Sur un marché locatif, la demande des ménages et l'offre des bailleurs ont, au voisinage de l'équilibre, des élasticités au loyer $-\varepsilon_{D}<0$ et $\varepsilon_{S}\geq0$. Une aide de montant $a$ par logement, versée aux locataires, accroît le loyer d'équilibre d'environ:
\[\Delta R\simeq\frac{\varepsilon_{D}}{\varepsilon_{D}+\varepsilon_{S}}\,a.\]
La part de l'aide captée par les bailleurs, $\varepsilon_{D}/(\varepsilon_{D}+\varepsilon_{S})$, tend vers un lorsque l'offre devient parfaitement inélastique.
\end{proposition}
\begin{proof}
Avec l'aide, le locataire ne paie plus que le loyer net $R-a$: c'est ce loyer net qui détermine sa demande, qui s'écrit donc $D(R-a)$, tandis que l'offre des bailleurs dépend du loyer qu'ils perçoivent, $S(R)$. Avant l'aide, l'équilibre vérifie $D(R_0)=S(R_0)=Q_0$.

Après l'aide, le loyer passe à $R_0+\Delta R$, et le loyer net payé par le locataire à $R_0+\Delta R-a$. Pour une aide petite par rapport au loyer, on peut remplacer les deux fonctions par leurs approximations affines au voisinage de $R_0$: la demande devient $Q_0+D'(R_0)(\Delta R-a)$ et l'offre $Q_0+S'(R_0)\,\Delta R$. L'égalité de l'offre et de la demande s'écrit donc, après simplification de $Q_0$:
$$D'(R_0)\,(\Delta R-a)=S'(R_0)\,\Delta R$$
Pour faire apparaître les élasticités, multiplions les deux membres par $\frac{R_0}{Q_0}$. Par définition, $D'(R_0)\frac{R_0}{Q_0}=-\varepsilon_D$ et $S'(R_0)\frac{R_0}{Q_0}=\varepsilon_S$, si bien que:
$$-\varepsilon_D\,(\Delta R-a)=\varepsilon_S\,\Delta R$$
En regroupant les termes en $\Delta R$, on obtient $\varepsilon_D\,a=(\varepsilon_D+\varepsilon_S)\,\Delta R$, d'où $\Delta R=\frac{\varepsilon_D}{\varepsilon_D+\varepsilon_S}\,a$. La fraction $\frac{\varepsilon_D}{\varepsilon_D+\varepsilon_S}$, comprise entre 0 et 1, est la part de l'aide captée par les bailleurs sous forme de hausse du loyer; le locataire ne bénéficie que du reste, puisque son loyer net baisse de $a-\Delta R=\frac{\varepsilon_S}{\varepsilon_D+\varepsilon_S}\,a$.

Si l'offre est parfaitement inélastique, $\varepsilon_S=0$, la fraction vaut 1 et $\Delta R=a$: l'aide est entièrement capitalisée dans le loyer, et le loyer net payé par le locataire ne change pas. Le nombre de logements étant fixé, la demande supplémentaire suscitée par l'aide ne peut se traduire que par une hausse du prix.
\end{proof}

\noindent L'estimation de \cite{Fack2005}, selon laquelle chaque euro d'aide s'est traduit par 78~centimes de hausse de loyer pour les ménages à bas revenus, correspond à un rapport $\varepsilon_{S}/\varepsilon_{D}=0.22/0.78\simeq0.28$: l'offre locative de ce segment réagit au loyer environ trois fois et demie moins que la demande. C'est pourquoi l'action sur l'offre -- foncier, construction, réhabilitation -- conditionne l'efficacité des aides à la demande."""
INS.append(('5.4.3.2', "L'évaluation de ces dispositifs a produit l'un des résultats les mieux établis", P5432_INCIDENCE))

P5432_FOCUS = r"""\begin{focus}
\textbf{Le dispositif Pinel, dix ans d'aide fiscale à l'investissement locatif.} Créée en 2014 et éteinte le 31~décembre~2024, la réduction d'impôt Pinel accordait aux particuliers qui achetaient un logement neuf pour le louer, sous plafonds de loyer et de ressources des locataires, un avantage fiscal croissant avec la durée de location. Dès 2019, la mission de l'\cite{IGFCGEDD2019Pinel} relevait que le coût pour l'État des aides fiscales à l'investissement locatif avait été multiplié par quatre entre 2005 et 2018, qu'il pourrait dépasser 2~milliards d'euros par an en régime de croisière, et que les neuf dixièmes de la dépense liée au Pinel n'avaient d'autre contrepartie que la construction d'un logement locatif. L'évaluation publiée en septembre 2024 par la \cite{CourComptes2024Pinel} conclut que le dispositif n'a que partiellement atteint ses objectifs: les réductions d'impôt ont dépassé 4~milliards d'euros de 2014 à 2021, et leur coût se prolongera jusqu'en 2038 du fait de la durée des engagements; les logements ont été construits surtout dans des zones tendues plutôt que dans les zones très tendues où la demande est la plus forte; les plafonds de loyer n'ont pas toujours limité les loyers; l'avantage a surtout bénéficié à des investisseurs aux revenus élevés en quête de réduction d'impôt. La Cour recommande d'assortir tout dispositif d'objectifs évaluables et d'outils de suivi fiables, d'associer les territoires au zonage et d'allonger la durée pendant laquelle les logements intermédiaires doivent rester loués. L'analyse d'incidence qui précède suggère en outre que, sur un marché foncier contraint, une aide à l'investissement se capitalise en partie dans le prix des terrains et des logements neufs.
\end{focus}"""
FIN.append(('5.4.3.2', "Politiques publiques du logement", P5432_FOCUS))

RET['5.4.3.2'] = r"""\begin{retenir}
Le logement est à la fois un bien et un actif: à l'équilibre, le loyer égale le coût d'usage, si bien que le ratio prix sur loyer est l'inverse du coût d'usage net, $P/R=1/(i+\tau+\delta+\rho-g^{e})$, et qu'une baisse du taux réel de 4 à 1~\%{} peut justifier, à loyer inchangé, une hausse des prix de 60~\%. L'offre étant très inélastique à court terme, tout choc de demande passe dans les prix, avec une forte hétérogénéité spatiale selon les contraintes physiques et réglementaires. Les prix français ont décroché de leur norme historique à partir de 2000, comme le montre le tunnel actualisé par l'\cite{IGEDD2026Friggit}; la remontée des taux a provoqué une correction limitée, l'ajustement passant surtout par les volumes, ce qui décrit une crise durable d'accessibilité plutôt qu'une bulle. Le logement freine aussi le marché du travail par les coûts de transaction, par l'effet de la propriété sur la mobilité discuté depuis l'hypothèse d'Oswald et par l'inadéquation spatiale entre emplois et logements abordables. La France consacre 43.1~milliards d'euros aux aides au logement, soit 1.5~\%{} du PIB selon le \cite{SDES2025CompteLogement}, mais prélève davantage sur le secteur qu'elle ne lui verse; sur un marché à offre rigide, les aides à la demande sont en grande partie captées par les bailleurs -- 78~centimes de hausse de loyer par euro d'aide selon \cite{Fack2005} --, la part captée étant le rapport de l'élasticité de la demande à la somme des deux élasticités. La contrainte mordante est donc l'offre: les mises en chantier suivies par le \cite{SDES2026Construction} restent très inférieures aux besoins, et le dispositif Pinel, qui n'a que partiellement atteint ses objectifs selon la \cite{CourComptes2024Pinel}, a pris fin en 2024.
\end{retenir}"""

# =============================================================================================
# 5.4.3.3 Eau, agriculture et ressources naturelles
# =============================================================================================

P5433_CAPITALISATION = r"""\begin{proposition}[Capitalisation d'une aide à l'hectare dans le prix des terres]
L'offre de terres agricoles est fixe. Un hectare rapporte chaque année la rente $\pi$ à son exploitant, le taux d'intérêt réel est $r>0$, et l'État verse un paiement permanent de $a$ euros par hectare exploité, indépendant du niveau de production. Si le marché foncier est concurrentiel:
\begin{enumerate}
\item Le prix d'un hectare vaut $P=(\pi+a)/r$: l'aide accroît le prix de la terre de $a/r$, et le fermage du montant $a$.
\item Un exploitant qui achète ou loue sa terre après l'instauration de l'aide n'en retire aucun gain net: celle-ci profite aux propriétaires du moment où elle devient certaine.
\end{enumerate}
\end{proposition}
\begin{proof}
Un hectare procure à son détenteur le flux perpétuel $\pi+a$. Par absence d'arbitrage avec un placement au taux $r$, son prix est la valeur actualisée de ce flux, $P=\sum_{t=1}^{\infty}(\pi+a)/(1+r)^{t}$, somme d'une suite géométrique de raison $1/(1+r)<1$, égale à $(\pi+a)/r$. L'offre de terres étant fixe, les candidats à l'exploitation se concurrencent pour les hectares disponibles jusqu'à ce que le fermage absorbe tout le revenu attaché à la terre, aide comprise: il passe de $\pi$ à $\pi+a$. Un acheteur paie $(\pi+a)/r$ et reçoit $\pi+a$ chaque année, soit le rendement $r$, comme sans l'aide; un fermier paie un fermage accru de $a$ et perçoit l'aide, soit un revenu net inchangé. Seuls les détenteurs de la terre au moment où l'aide devient certaine gagnent, leur patrimoine augmentant de $a/r$ par hectare.
\end{proof}

\noindent Avec une aide de 200~euros par hectare et un taux réel de 2~\%, la valeur de la terre augmente ainsi de 10~000~euros par hectare. Le résultat est un cas limite: si l'offre de terres réagit un peu au prix, si l'aide est perçue comme temporaire ou si le fermage est encadré, la capitalisation n'est que partielle -- c'est la situation décrite plus haut pour les paiements découplés --, mais elle suffit à transférer une partie du soutien des exploitants vers les propriétaires fonciers et à renchérir l'installation des jeunes agriculteurs."""
INS.append(('5.4.3.3', "La \\myind{politique agricole commune} est précisément l'instrument de ce transfert", P5433_CAPITALISATION))

P5433_FOCUS = r"""\begin{focus}
\textbf{Le zéro artificialisation nette à l'épreuve des territoires.} La loi Climat et résilience du 22~août~2021 a fixé deux objectifs: diviser par deux, de 2021 à 2031, la consommation d'espaces naturels, agricoles et forestiers par rapport à la décennie précédente, puis atteindre le zéro artificialisation nette des sols en 2050, comme le rappelle le \cite{Ecologie2025ZAN}. Ces objectifs portent sur un phénomène massif: selon le guide de la \cite{DGALN2023ZAN}, 24~000~hectares de ces espaces ont été consommés en moyenne chaque année au cours de la décennie de référence. Les difficultés d'application ont conduit le législateur à assouplir le dispositif par la loi du 20 juillet 2023, consultable sur \cite{Loi2023ZAN}, qui garantit une surface minimale d'un hectare pour 2021-2031 à toute commune couverte par un document d'urbanisme prescrit, arrêté ou approuvé avant le 22~août~2026, et qui décompte à part, dans une enveloppe nationale, les projets d'envergure nationale. Le débat n'est pas clos: en novembre 2026, une proposition de loi visant à lever les contraintes pesant sur le foncier proposait de supprimer les deux objectifs, mais la commission du développement durable de l'Assemblée nationale en a supprimé l'article unique, contre l'avis de sa rapporteure, comme l'indique le rapport de \cite{ReyRinchet2026}. Économiquement, le dispositif est une politique par les quantités: il plafonne la consommation de sol plutôt que de la taxer, ce qui garantit le résultat environnemental mais renchérit le foncier constructible et en reporte le coût sur les ménages et les entreprises qui cherchent à s'installer.
\end{focus}"""
INS.append(('5.4.3.3', "La deuxième contrainte est foncière", P5433_FOCUS))

RET['5.4.3.3'] = r"""\begin{retenir}
Il faut distinguer prélèvement et consommation d'eau: sur 29.4~milliards de mètres cubes prélevés en 2023, 83~\%{} sont restitués au milieu, et l'agriculture représente 61~\%{} des 3.8~milliards réellement consommés, selon le \cite{SDES2026Prelevements}; concentrée sur la période d'étiage, la tension est saisonnière et locale plutôt que moyenne et nationale. L'eau, ressource commune au sens d'\cite{Ostrom1990}, est gérée depuis 1964 par une gouvernance polycentrique de bassin qui fait surtout payer les ménages, alors que les pollutions diffuses agricoles sont le premier facteur de dégradation des masses d'eau, et le plan Eau présenté en 2023 par le \cite{InfoGouv2023PlanEau} vise une baisse de 10~\%{} des prélèvements en 2030. La compétitivité agricole française décroche -- l'excédent agroalimentaire est passé de plus de 8~milliards d'euros en 2015 à environ 0.2~milliard en 2025 selon \cite{Agreste2026Cex} -- et l'agriculture repose structurellement sur le transfert public, les aides directes représentant en moyenne 64~\%{} du résultat courant des exploitations, d'après l'\cite{INRAE2024Revenus}. La PAC est passée du soutien par les prix au paiement découplé, qui se capitalise dans le prix et le fermage des terres lorsque l'offre de foncier est rigide, au bénéfice de ceux qui les détiennent quand l'aide est instaurée. La souveraineté alimentaire, érigée en intérêt général majeur par la loi d'orientation agricole du 24 mars 2025, consultable sur \cite{LOA2025}, répond au départ à la retraite d'un exploitant sur deux d'ici 2030 et aux dépendances aux protéines végétales, aux engrais et aux intrants; la contrainte foncière, de 20~000 à 24~000~hectares consommés chaque année, est encadrée par l'objectif de zéro artificialisation nette, assoupli en 2023 et toujours contesté, et la contrainte écologique, marquée par le franchissement des limites planétaires de l'azote et du phosphore selon \cite{Richardson2023}, fonde la rémunération des services environnementaux rendus par l'agriculture.
\end{retenir}"""

# =============================================================================================
# 5.4.4.1 Le mur d'investissement de la décennie
# =============================================================================================

P5441_CARBONE = r"""\begin{proposition}[Valeur du carbone sous un budget d'émissions]
Un planificateur doit réduire les émissions d'une quantité totale $B$ répartie sur deux périodes, $b_{1}+b_{2}=B$, au moindre coût actualisé au taux $r$; le coût de réduction de chaque période, $C_{t}(b_{t})$, est croissant et convexe. À l'optimum, le coût marginal de réduction, qui définit la valeur du carbone, croît au taux d'actualisation:
\[C_{2}'(b_{2})=(1+r)\,C_{1}'(b_{1}).\]
Sur un horizon de $T$ périodes, la valeur du carbone cohérente avec un budget d'émissions suit donc la règle de Hotelling, $v_{t}=v_{0}(1+r)^{t}$.
\end{proposition}
\begin{proof}
Le planificateur répartit l'effort entre les deux périodes: s'il réduit $b_1$ aujourd'hui, il doit réduire $B-b_1$ demain. Le coût de demain étant actualisé au taux $r$, il minimise:
$$C_1(b_1)+\frac{C_2(B-b_1)}{1+r}$$
La dérivée par rapport à $b_1$ vaut $C_1'(b_1)-\frac{C_2'(B-b_1)}{1+r}$, le signe moins venant de ce qu'une tonne réduite de plus aujourd'hui est une tonne réduite de moins demain. À l'optimum, elle s'annule, ce qui donne $C_2'(b_2)=(1+r)\,C_1'(b_1)$. Il s'agit bien d'un minimum, car la dérivée seconde, $C_1''(b_1)+\frac{C_2''(b_2)}{1+r}$, est positive, les coûts étant convexes.

Cette condition s'interprète simplement. Si elle n'était pas vérifiée, par exemple si $C_2'>(1+r)C_1'$, réduire une tonne de plus aujourd'hui coûterait $C_1'$, et réduire une tonne de moins demain économiserait $C_2'$, soit $\frac{C_2'}{1+r}>C_1'$ en valeur actualisée: le coût total baisserait, ce qui montre que l'effort était mal réparti dans le temps. À l'optimum, la dernière tonne réduite coûte la même chose, en valeur actualisée, à chaque date.

Sur $T$ périodes, le même raisonnement s'applique à deux périodes successives quelconques, en gardant fixées les réductions des autres périodes: la valeur du carbone, égale au coût marginal de réduction, vérifie $v_{t+1}=(1+r)\,v_t$. C'est une suite géométrique de raison $1+r$, d'où $v_t=v_0(1+r)^t$ par récurrence: c'est la règle de Hotelling, appliquée au budget d'émissions comme à une ressource épuisable.
\end{proof}

\noindent La règle a la même logique que celle de Hotelling pour les ressources épuisables, le budget carbone jouant le rôle du stock: une tonne évitée aujourd'hui ou demain doit coûter le même montant en valeur actualisée. La mise à jour de la valeur de l'action pour le climat publiée en mars 2025 l'applique explicitement: selon l'analyse de \cite{SequeiraReynes2025}, la nouvelle trajectoire part de 256~euros de 2023 la tonne en 2025, contre 187 dans la trajectoire de 2019, et croît ensuite au taux d'actualisation public de 3.2~\%; plus élevée au départ, parce que l'objectif de réduction pour 2030 a été relevé, elle est moins pentue que celle de 2019."""
INS.append(('5.4.4.1', "a défini une \\og valeur de l'action pour le climat\\fg", P5441_CARBONE))

P5441_FOCUS = r"""\begin{focus}
\textbf{Le Grand Paris Express, un calcul socio-économique à l'épreuve des coûts.} Réseau d'environ 200~kilomètres de lignes nouvelles et de 68~gares, le Grand Paris Express a été défini en 2013 pour un coût estimé à 22.6~milliards d'euros, rappelle le rapport de la commission des finances du \cite{Senat2020GPE}. La \cite{CourComptes2017SGP} a révélé à la fin de 2017 un coût à terminaison de 35.1~milliards, soit 12.5~milliards de plus, et le Sénat le chiffrait en 2020 à 35.6~milliards d'euros de 2012, dont près de la moitié étaient déjà engagés. Le projet n'en reste pas moins justifié par le calcul socio-économique: comme le résume la mission de \cite{Carrez2018}, il présente une rentabilité financière négative, qui impose son portage par la puissance publique, et une rentabilité socio-économique positive, les gains modélisés étant évalués à environ 67.6~milliards d'euros dans le rapport du Sénat. Son financement repose sur des taxes affectées, qui ont rapporté 676~millions d'euros en 2019, et sur un endettement massif de la Société du Grand Paris, dont le remboursement, prévu pour 2070, serait reporté d'environ dix-neuf ans si les taux d'intérêt remontaient vers 3.5~\%{} autour de 2030. L'exemple montre les deux limites pratiques du calcul socio-économique: il dépend des hypothèses de coût, dont la dérive affaiblit le bilan, et il ne dit rien du financement, qui détermine qui paiera les gains collectifs qu'il mesure.
\end{focus}"""
FIN.append(('5.4.4.1', "Choisir les investissements", P5441_FOCUS))

RET['5.4.4.1'] = r"""\begin{retenir}
Les besoins d'investissement de la décennie sont considérables: de 750 à 800~milliards d'euros supplémentaires par an pour l'Union selon \cite{Draghi2024}, soit 4.4 à 4.7~\%{} du PIB, et, pour la France, 66~milliards de plus par an en 2030 pour la seule transition climatique selon \cite{PisaniMahfouz2023}. L'écart transatlantique est un écart de composition -- recherche et développement, logiciels, numérique --, lié à la spécialisation européenne dans les technologies intermédiaires. L'investissement dépend du $q$ de \cite{Tobin1969}, de la taille du marché, du prix de l'énergie, de la rentabilité et de l'incertitude, qui confère une valeur à l'attente selon la théorie des options réelles de \cite{DixitPindyck1994}. L'investissement public peut évincer l'investissement privé, par le taux d'intérêt ou par l'anticipation d'impôts futurs, ou l'entraîner, lorsqu'il accroît la productivité du capital privé, comme l'ont soutenu \cite{Aschauer1989} et \cite{Barro1990}; selon le \cite{FMI2014WEO}, une hausse d'un point de PIB de l'investissement public accroît le PIB de 0.4~\%{} la première année et de 1.5~\%{} après quatre ans en situation de sous-emploi. Le calcul socio-économique, assorti d'une contre-expertise obligatoire au-delà de 100~millions d'euros depuis 2013, actualise les bénéfices au taux donné par la règle de Ramsey, $r=\rho+\eta g$, et valorise le carbone par la valeur de l'action pour le climat fixée par \cite{Quinet2019} -- 250~euros la tonne en 2030 et 775~euros en 2050 --, qui doit croître au taux d'actualisation lorsqu'elle traduit un budget d'émissions, comme le fait la mise à jour de 2025 analysée par \cite{SequeiraReynes2025}. Le Grand Paris Express, dont le coût est passé de 22.6 à 35.6~milliards d'euros de 2012 selon le \cite{Senat2020GPE}, illustre la sensibilité de ce calcul à la dérive des coûts.
\end{retenir}"""

# =============================================================================================
# 5.4.4.2 Mobiliser l'épargne au service de l'investissement
# =============================================================================================

P5442_CYCLE = r"""\begin{proposition}[Épargne de cycle de vie et croissance]
Dans une économie à générations imbriquées, chaque génération travaille une période et épargne la fraction $\sigma$ de son revenu d'activité, puis consomme cette épargne à la retraite, intérêts compris. La population active croît au taux $n$ et le revenu d'activité par actif au taux $g$. L'épargne nette de l'économie, rapportée à la masse des revenus d'activité, vaut:
\[\frac{S_{t}}{w_{t}N_{t}}=\sigma\left[1-\frac{1}{(1+n)(1+g)}\right],\]
soit environ $\sigma\,(n+g)$ lorsque les taux de croissance par période sont faibles.
Elle est nulle dans une économie stationnaire et augmente avec la croissance démographique et la croissance des revenus: le taux d'épargne dépend du rythme de croissance, non du niveau du revenu.
\end{proposition}
\begin{proof}
Plaçons-nous à la date $t$ et faisons le compte de l'épargne des deux générations vivantes. Les $N_t$ actifs perçoivent chacun le revenu $w_t$ et en épargnent la fraction $\sigma$: leur épargne vaut $\sigma w_tN_t$. Les $N_{t-1}$ retraités consomment le capital qu'ils ont constitué à la période précédente, $\sigma w_{t-1}N_{t-1}$, ce qui est une désépargne de ce montant; ils consomment aussi les intérêts, mais ceux-ci sont un revenu de la période, et les consommer ne modifie pas l'épargne nette. L'épargne nette de l'économie est donc:
$$S_t=\sigma w_tN_t-\sigma w_{t-1}N_{t-1}$$
Exprimons le second terme en fonction du premier. Comme $N_t=(1+n)N_{t-1}$ et $w_t=(1+g)w_{t-1}$, on a $w_{t-1}N_{t-1}=\frac{w_tN_t}{(1+n)(1+g)}$. En reportant, puis en divisant par la masse des revenus d'activité $w_tN_t$, on obtient la formule annoncée. Pour de faibles taux, $(1+n)(1+g)\simeq1+n+g$ et $\frac{1}{1+n+g}\simeq1-(n+g)$, d'où $1-\frac{1}{(1+n)(1+g)}\simeq n+g$ au premier ordre.

Le mécanisme est le suivant: l'épargne nette est l'écart entre ce qu'épargnent les actifs et ce que désépargnent les retraités. Si $n=g=0$, les deux générations ont les mêmes revenus, et l'épargne des actifs compense exactement la désépargne des retraités: l'épargne nette est nulle. Avec de la croissance, démographique ou de revenu, les actifs d'aujourd'hui sont plus nombreux ou plus riches que les retraités, et leur épargne l'emporte: le taux d'épargne dépend du rythme de croissance, et non du niveau du revenu.
\end{proof}

\noindent C'est l'intuition centrale de la théorie du cycle de vie, que \cite{Modigliani1986} résumait dans sa conférence Nobel: le taux d'épargne national dépend du taux de croissance de l'économie plutôt que de son niveau de revenu. Une période représentant ici une trentaine d'années, une croissance annuelle de 0.3~\%{} de la population active et de 1~\%{} du revenu par actif correspond à $n\simeq9~\%$ et $g\simeq35~\%$ par période; avec $\sigma=0.3$, l'épargne nette atteint alors $0.3\times[1-1/(1.09\times1.35)]\simeq9.6~\%$ des revenus d'activité, et tomberait à environ 7.7~\%{} si la population active cessait de croître. Le vieillissement tend ainsi, à long terme, à réduire l'épargne agrégée; l'enjeu européen est moins de l'accroître que de mieux l'orienter."""
INS.append(('5.4.4.2', "Les ménages français épargnent beaucoup", P5442_CYCLE))

P5442_FOCUS = r"""\begin{focus}
\textbf{Le plan d'épargne retraite, six ans après la loi PACTE.} Créé par la loi PACTE du 22 mai 2019, consultable sur \cite{LoiPACTE2019}, pour unifier et rendre plus attractifs les anciens produits d'épargne retraite, le plan d'épargne retraite permet de déduire les versements du revenu imposable dans certaines limites, en contrepartie d'une épargne en principe bloquée jusqu'à la retraite. Son essor est spectaculaire: selon la \cite{Tresor2026PER}, les encours sont passés d'environ 5.9~milliards d'euros à la fin de janvier 2020 à 108.8~milliards à la fin de 2023 et à 150.4~milliards à la fin de 2025, en hausse de 20~\%{} sur la seule année 2025, pour 12.9~millions de titulaires; le PER individuel en représente 88.5~milliards, les plans d'entreprise collectifs 33.86~milliards et les plans obligatoires 28.04~milliards. Plus de 60~\%{} des encours financent directement des entreprises, dont plus de 5~milliards d'euros d'actifs non cotés -- capital-investissement, fonds d'infrastructures --, part que la loi industrie verte doit accroître. L'ordre de grandeur relativise toutefois ce succès: 150~milliards d'euros représentent environ 7~\%{} de l'encours de l'assurance-vie et moins de 3~\%{} du patrimoine financier des ménages, que la \cite{BDF2026Epargne4T} évalue à 6~590~milliards d'euros à la fin de 2025. Le PER illustre la voie française de la capitalisation: un complément volontaire et fiscalement encouragé, qui oriente une partie de l'épargne vers le financement long des entreprises sans modifier l'équilibre du régime par répartition.
\end{focus}"""
FIN.append(('5.4.4.2', "Financer le risque", P5442_FOCUS))

RET['5.4.4.2'] = r"""\begin{retenir}
L'identité $I=S+(M-X)$ montre que l'Europe, en excédent courant, ne manque pas d'épargne mais l'oriente mal, vers la liquidité, la garantie du capital et les placements à l'étranger. En France, le taux d'épargne des ménages atteint 17.4~\%{} de leur revenu disponible au troisième trimestre 2026 selon l'\cite{INSEE2026Comptes3T}, contre environ 15~\%{} avant 2020, sous l'effet de l'épargne de précaution, et leur patrimoine financier s'élève à 6~590~milliards d'euros à la fin de 2025 selon la \cite{BDF2026Epargne4T}, dont plus de 2~100~milliards en assurance-vie et près de 950~milliards en épargne réglementée; la théorie du cycle de vie, résumée par \cite{Modigliani1986}, rappelle que le taux d'épargne dépend du rythme de la croissance démographique et économique, que le vieillissement tend à réduire. Après l'échec relatif de l'union des marchés de capitaux lancée en 2014, l'union de l'épargne et de l'investissement présentée en mars 2025 par la \cite{CommissionUEI2025} mise sur des comptes d'épargne et d'investissement, les retraites professionnelles, la titrisation, la révision de Solvabilité~II et l'intégration de la supervision des marchés. Le capital-risque reste le maillon faible, faute d'épargne retraite longue, d'investisseurs institutionnels et de sorties en bourse; en France, le plan d'épargne retraite créé par la loi PACTE atteint 150.4~milliards d'euros d'encours à la fin de 2025 selon la \cite{Tresor2026PER}, encore peu au regard de l'assurance-vie. La finance durable -- taxonomie de 2020, obligations vertes, dont la première obligation assimilable du Trésor verte en 2017 -- se heurte à une additionnalité incertaine, à une prime verte faible et à la divergence des notations extra-financières mise en évidence par \cite{BergKolbelRigobon2022}: la finance suit les prix du carbone plus qu'elle ne les fait.
\end{retenir}"""

# =============================================================================================
# 5.4.4.3 La dette publique peut-elle financer la croissance de demain ?
# =============================================================================================

P5443_DYNAMIQUE = r"""\begin{proposition}[Dynamique du ratio de dette publique]
Soit $d_{t}$ la dette publique rapportée au PIB à la fin de l'année $t$, $r$ le taux d'intérêt apparent de la dette, $g$ le taux de croissance du PIB nominal et $s_{t}$ le solde primaire de l'année $t$ rapporté au PIB. Alors:
\[d_{t+1}=\frac{1+r}{1+g}\,d_{t}-s_{t+1},\qquad d_{t+1}-d_{t}=\frac{r-g}{1+g}\,d_{t}-s_{t+1}.\]
Le solde primaire qui stabilise le ratio au niveau $d$ vaut $s^{*}=\frac{r-g}{1+g}\,d$. Si le solde primaire est constant et égal à $s$, avec $r\neq g$, le ratio converge vers $\bar{d}=\frac{(1+g)\,s}{r-g}$ lorsque $r<g$, quel que soit son niveau initial, et s'en éloigne de plus en plus lorsque $r>g$.
\end{proposition}
\begin{proof}
Partons de la dette en euros, $D_t$. D'une année à l'autre, elle augmente des intérêts, $rD_t$, et diminue du solde primaire, $S_{t+1}$, c'est-à-dire de l'excédent des recettes sur les dépenses hors intérêts: $D_{t+1}=(1+r)D_t-S_{t+1}$. Pour passer aux ratios, divisons par le PIB de l'année $t+1$, qui vérifie $Y_{t+1}=(1+g)Y_t$:
$$d_{t+1}=\frac{(1+r)D_t}{(1+g)Y_t}-\frac{S_{t+1}}{Y_{t+1}}=\frac{1+r}{1+g}\,d_t-s_{t+1}$$
En retranchant $d_t$ des deux membres, et comme $\frac{1+r}{1+g}-1=\frac{r-g}{1+g}$, on obtient la seconde égalité. Le ratio est stable, $d_{t+1}=d_t=d$, si et seulement si $\frac{r-g}{1+g}\,d-s=0$, c'est-à-dire pour le solde primaire $s^*=\frac{r-g}{1+g}\,d$: lorsque le taux d'intérêt dépasse la croissance, il faut un excédent primaire pour stabiliser la dette.

Supposons maintenant le solde primaire constant, égal à $s$, et notons $q=\frac{1+r}{1+g}$. La suite $(d_t)$ vérifie $d_{t+1}=q\,d_t-s$; son point fixe $\bar d$ vérifie $\bar d=q\bar d-s$, soit $\bar d=\frac{s}{q-1}=\frac{(1+g)\,s}{r-g}$. En retranchant l'égalité du point fixe de la relation de récurrence, il vient $d_{t+1}-\bar d=q\,(d_t-\bar d)$: l'écart au point fixe est une suite géométrique de raison $q$, si bien que $d_t-\bar d=q^t(d_0-\bar d)$. Si $r<g$, on a $0<q<1$, et l'écart tend vers zéro quel que soit le niveau initial: le ratio converge vers $\bar d$. Si $r>g$, on a $q>1$, et l'écart croît indéfiniment en valeur absolue, sauf si le ratio part exactement du point fixe: la dette s'emballe ou se résorbe d'elle-même selon le côté du point fixe où elle se trouve.
\end{proof}

\noindent Avec une dette de 115~\%{} du PIB, un taux apparent de 3.5~\%{} et une croissance nominale de 2.5~\%, stabiliser le ratio exige un excédent primaire d'environ $0.01/1.025\times115\simeq1.1$~point de PIB. Si au contraire $r=2~\%$ et $g=3~\%$, un déficit primaire permanent de 2~points de PIB conduit le ratio vers $\bar{d}=1.03\times(-0.02)/(-0.01)\simeq206~\%$: un écart favorable entre taux et croissance ne dispense pas de maîtriser le solde primaire. La figure ci-dessous permet de simuler ces trajectoires.

@@GRAPHE-dette@@"""
INS.append(('5.4.4.3', "Le \\textbf{solde primaire stabilisant}, qui maintient le ratio constant", P5443_DYNAMIQUE))

P5443_FOCUS = r"""\begin{focus}
\textbf{Le plan budgétaire et structurel à moyen terme et la procédure de déficit excessif.} Les règles européennes réformées en 2024 ont remplacé l'objectif de solde structurel par une trajectoire de dépenses primaires nettes, fixée dans un plan national de quatre à sept ans. Placée en procédure de déficit excessif par le Conseil le 26~juillet~2024, la France a présenté en octobre 2024 son plan budgétaire et structurel à moyen terme pour 2025-2029, approuvé par la recommandation du \cite{Conseil2025PSMT} du 21~janvier~2025: il étale l'ajustement sur sept ans et vise un déficit inférieur à 3~\%{} du PIB en 2029. Le Haut Conseil des finances publiques, chargé d'apprécier le réalisme des prévisions, a déclenché en avril 2026 le mécanisme de correction prévu par la loi organique, en raison d'un écart important avec la trajectoire de la loi de programmation, comme l'indique la \cite{Tresor2026Correction}. Dans son avis du 1\up{er}~octobre~2026 sur le projet de loi de finances pour 2027, dont \cite{ViePublique2026HCFP} présente les conclusions, il juge optimiste la prévision de croissance de 1~\%{} pour 2027 et relève que le déficit, de 5.4~\%{} du PIB en 2026 et visé à 5~\%{} en 2027, resterait proche de son niveau de 2025, que la dette atteindrait 121.7~\%{} du PIB en 2027 et que la charge d'intérêts, en hausse de 12~milliards d'euros, atteindrait 91~milliards; il estime que les dépenses nettes pourraient dépasser en 2026 le plafond du plan et que le retour sous 3~\%{} en 2029 est très improbable sans conditions très favorables. L'ajustement structurel prévu pour 2027, d'environ 28~milliards d'euros, soit 0.9~point de PIB, repose pour 17~milliards sur des recettes nouvelles et pour 11~milliards sur des économies de dépenses. La proposition qui précède montre l'enjeu: lorsque le taux apparent remonte vers la croissance nominale, chaque année de déficit primaire éloigne le point de stabilisation.
\end{focus}"""
FIN.append(('5.4.4.3', "Les règles budgétaires européennes", P5443_FOCUS))

RET['5.4.4.3'] = r"""\begin{retenir}
Le ratio de dette publique évolue selon $d_{t+1}-d_{t}=\frac{r-g}{1+g}\,d_{t}-s_{t+1}$: le solde primaire qui le stabilise est proportionnel à l'écart entre le taux d'intérêt apparent et la croissance nominale, et, lorsque $r<g$, un déficit primaire constant n'empêche pas le ratio de converger, ce qui fonde la thèse de \cite{Blanchard2019} d'une dette sans coût budgétaire, que la remontée des taux remet en cause. En France, le déficit public a atteint 5.1~\%{} du PIB en 2025 et la dette 115.6~\%; d'après les conclusions du Haut Conseil des finances publiques présentées par \cite{ViePublique2026HCFP}, le déficit atteindrait 5.4~\%{} en 2026 et la dette 121.7~\%{} en 2027, avec une charge d'intérêts de 91~milliards d'euros. Il n'existe pas de seuil universel au-delà duquel la dette nuirait à la croissance, le résultat de \cite{ReinhartRogoff2010} ayant été contesté par \cite{HerndonAshPollin2014}: le risque tient à la dynamique de la dette et à la prime de risque. Les règles européennes réformées en 2024 reposent sur une trajectoire de dépenses nettes et une analyse de soutenabilité, et la France, en procédure pour déficit excessif depuis juillet 2024, s'est engagée, dans le plan approuvé par le \cite{Conseil2025PSMT}, à revenir sous 3~\%{} du PIB en 2029, objectif que le Haut Conseil juge très improbable. La règle d'or, défendue au nom de l'équité entre générations par \cite{Musgrave1959} puis par \cite{BlanchardGiavazzi2004}, se heurte à la définition de l'investissement, à l'incertitude sur son rendement et à la crédibilité de l'exception. L'endettement commun européen, inauguré par NextGenerationEU et prolongé par l'instrument SAFE, pose enfin la question d'une capacité budgétaire permanente, au cœur de la négociation du cadre financier pluriannuel 2028-2034 proposé par la \cite{CommissionCFP2025}.
\end{retenir}"""


# =============================================================================================
# Application
# =============================================================================================

def _champs(p):
    """Liste des (conteneur, clef) des textes d'une page : introduction puis parties."""
    out = [(p, 'intro')]
    for i in range(len(p['parties'])):
        out.append((p['parties'][i], 1))
    return out


def appliquer(pages):
    for pid, avant, apres in REMPL:
        p = pages[pid]
        n = sum(c[k].count(avant) for c, k in _champs(p))
        if n != 1:
            raise SystemExit(f'enrichir_54 : remplacement introuvable ou ambigu en {pid} ({n}) : {avant[:60]}')
        for c, k in _champs(p):
            if avant in c[k]:
                c[k] = c[k].replace(avant, apres)
    for pid, ancre, tex in INS:
        p = pages[pid]
        n = sum(c[k].count(ancre) for c, k in _champs(p))
        if n != 1:
            raise SystemExit(f'enrichir_54 : ancre introuvable ou ambiguë en {pid} ({n}) : {ancre[:60]}')
        for c, k in _champs(p):
            i = c[k].find(ancre)
            if i < 0:
                continue
            j = c[k].find('\n\n', i)
            if j < 0:
                j = len(c[k])
            c[k] = c[k][:j] + '\n\n' + tex + '\n\n' + c[k][j:]
            break
    for pid, debut, tex in FIN:
        p = pages[pid]
        cibles = [pa for pa in p['parties'] if pa[0].startswith(debut)]
        if len(cibles) != 1:
            raise SystemExit(f'enrichir_54 : partie introuvable en {pid} : {debut}')
        corps = cibles[0][1]
        # avant un éventuel bloc retenir en fin de partie
        m = re.search(r'\\begin\{retenir\}', corps)
        if m:
            cibles[0][1] = corps[:m.start()] + tex + '\n\n' + corps[m.start():]
        else:
            cibles[0][1] = corps.rstrip() + '\n\n' + tex + '\n'
    for pid, tex in RET.items():
        p = pages[pid]
        fait = False
        for c, k in _champs(p):
            if re.search(r'\\begin\{retenir\}', c[k]):
                c[k] = re.sub(r'\\begin\{retenir\}.*?\\end\{retenir\}', lambda m: tex, c[k], count=1, flags=re.S)
                fait = True
                break
        if not fait:
            p['parties'][-1][1] = p['parties'][-1][1].rstrip() + '\n\n' + tex + '\n'

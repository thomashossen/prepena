"""Corrections des propositions, des démonstrations et des corrigés d'exercices (22 décembre 2026).

Relecture intégrale des chapitres 1 à 6, calculs refaits un à un. Chaque ligne de F donne la page, le passage
d'origine et le passage corrigé ; une correction sans occurrence est signalée à la construction. Le relevé figure
dans le journal, sous « À reporter dans le .tex »."""

F = [
    ('3.1.2.2',
     "Montrons alors, qu'à l'équilibre, le consommateur",
     "Montrons qu'à l'équilibre, le consommateur"),
    ('3.1.2.2',
     "Avec l'aide affectée, ce sont les paniers qui vérifient $p_xx+p_yy\\leq R+T$ et, en outre, $p_xx\\geq T$, l'aide ne pouvant financer que le bien $x$.",
     "Avec l'aide affectée, ce sont les paniers qui vérifient $p_xx+p_yy\\leq R+T$ et, en outre, $p_yy\\leq R$, l'aide ne pouvant pas financer le bien $y$."),
    ('3.1.2.2',
     "unique puisque les préférences sont strictement convexes, vérifie $p_xx\\geq T$, c'est-à-dire si le consommateur aurait de toute façon dépensé au moins $T$ en bien $x$",
     "unique puisque les préférences sont strictement convexes, vérifie $p_yy\\leq R$, soit $p_xx\\geq T$ puisque tout le revenu est dépensé, c'est-à-dire si le consommateur aurait de toute façon dépensé au moins $T$ en bien $x$"),
    ('3.2.1.2',
     "Soit $P_D$ la demande inverse, décroissante, et $P_S$ l'offre inverse, croissante, toutes deux continues",
     "Soit $P_D$ la demande inverse, strictement décroissante, et $P_S$ l'offre inverse, strictement croissante, toutes deux continues"),
    ('3.3.1.3',
     'la moitié au moins des ménages émet moins que la médiane, donc moins que la moyenne',
     'la moitié au moins des ménages émet au plus la médiane, donc strictement moins que la moyenne'),
    ('3.4.1.1',
     'soit $r^*=\\frac{2(a-4)}{3}$, qui décroît avec $a$ et vaut bien 4 pour $a=10$',
     'soit $r^*=\\frac{2(a-4)}{3}$, qui diminue avec $a$ et vaut bien 4 pour $a=10$'),
    ('3.4.1.1',
     "Une sanction suffisamment forte rend même l'appel préférable pour chacun dès que la probabilité que les autres appellent est faible: la règle juridique",
     "Plus la sanction est forte, plus l'appel reste préférable même lorsqu'il est probable qu'un autre témoin appelle: la règle juridique"),
    ('3.4.1.2',
     "l'engagement dissuade alors l'entrée et laisse au monopoleur le profit $M$, supérieur à $A_I$.",
     "l'engagement dissuade alors l'entrée, et il est profitable si $k<M-A_I$, puisque le monopoleur obtient $M-k$ au lieu de $A_I$."),
    ('3.4.1.2',
     "et le monopoleur obtient $M$ sans supporter $k$, puisque l'entrée n'a pas lieu et que la capacité ne sert qu'en cas de combat. Comme $M>A_I$, l'engagement est profitable: en se privant",
     "et le monopoleur obtient $M-k$, la capacité installée lui coûtant $k$ sans servir. L'engagement est donc profitable si $M-k>A_I$, c'est-à-dire si $k<M-A_I$; des coûts compris entre $A_I-F_I$ et $M-A_I$ existent dès que $M+F_I>2A_I$. En se privant"),
    ('3.4.1.3',
     "L'espérance de la $k$-ième plus petite de $n$ variables indépendantes de loi uniforme sur $[0,1]$ vaut $\\frac{k}{n+1}$.",
     "L'espérance de la $j$-ième plus petite de $n$ variables indépendantes de loi uniforme sur $[0,1]$ vaut $\\frac{j}{n+1}$."),
    ('3.4.2.2',
     "on observe une désescalade des prix à la baisse jusqu'à",
     "les prix baissent par étapes jusqu'à"),
    ('5.1.2.1',
     "on définit $B$ par l'aire délimitée par l'axe des ordonnées, la droite d'équation $x=10$ et la courbe de Lorenz (en bleue), et on définit  $A$ par l'aire délimitée par la première bissectrice (en pointillés) et la courbe de Lorenz.",
     "on définit $B$ par l'aire délimitée par l'axe des abscisses, la droite d'équation $x=10$ et la courbe de Lorenz (en bleu), et on définit $A$ par l'aire comprise entre la diagonale (en pointillés) et la courbe de Lorenz."),
    ('5.1.2.1',
     'cela signifie que les 10~\\%{} des ménages les plus aisés gagnent au moins 4.82~fois plus que les 10~\\%{} des ménages les plus précaires en 2011.',
     'cela signifie que les 10~\\%{} des ménages les plus aisés gagnent chacun au moins 4.82~fois le revenu maximal des 10~\\%{} des ménages les plus modestes en 2011.'),
    ('5.1.4.1',
     "alors qu'une hausse permanente $\\Delta y$ de tous les revenus futurs l'accroît de $\\Delta y$.",
     "alors qu'une hausse permanente $\\Delta y$ de tous les revenus à partir de l'année $t$ l'accroît de $\\Delta y$."),
    ('5.1.4.2',
     "un simple ralentissement de la croissance de la production, même sans baisse de son niveau, fait baisser l'investissement net;",
     "un simple ralentissement de la croissance de la production, de $g_1$ à $g_2<\\frac{g_1}{1+g_1}$, fait baisser l'investissement net, même si le niveau de la production ne baisse pas;"),
    ('5.2.1.1',
     '\\alpha AK^{\\alpha-1}L^{-\\alpha}\\times\\frac{K}{AK^{\\alpha}L^{1-\\alpha}}',
     '\\alpha AK^{\\alpha-1}L^{1-\\alpha}\\times\\frac{K}{AK^{\\alpha}L^{1-\\alpha}}'),
    ('5.2.1.1',
     'Enfin, la productivité marginale du travail initialement $PmL^0=(1-\\alpha)\\frac{F(K,L)}{K}$.',
     'Enfin, la productivité marginale du travail vaut initialement $PmL^0=(1-\\alpha)\\frac{F(K,L)}{L}$.'),
    ('5.2.1.1',
     "alors le produit intérieur brut va s'accroître de $10(1-\\alpha)~\\%$.",
     "alors le produit intérieur brut va s'accroître d'environ $10(1-\\alpha)~\\%$."),
    ('5.2.1.1',
     "alors le produit intérieur brut va s'accroître de $10\\alpha~\\%$.",
     "alors le produit intérieur brut va s'accroître d'environ $10\\alpha~\\%$."),
    ('5.2.1.3',
     "de la droite d'équation $y=i=sf(k)$ (courbe bleue)",
     "de la courbe d'équation $y=i=sf(k)$ (en bleu)"),
    ('5.2.1.3',
     "on a $\\Delta k$ lorsqu'on a $k=16$",
     "on a $\\Delta k=0$ lorsqu'on a $k=16$"),
    ('5.2.2.1',
     '+u_{\\ell}(C,1-N)\\times 1+0=0\\quad',
     '+u_{\\ell}(C,1-N)\\times (-1)+0=0\\quad'),
    ('5.2.2.1',
     'u_C(C,1-N)\\times \\frac{\\partial Y}{\\partial N}+u_{\\ell}(C,1-N)=0',
     'u_C(C,1-N)\\times \\frac{\\partial Y}{\\partial N}-u_{\\ell}(C,1-N)=0'),
    ('5.2.2.1',
     'wu_C(C,1-N)+u_{\\ell}(C,1-N)=0\\quad',
     'wu_C(C,1-N)-u_{\\ell}(C,1-N)=0\\quad'),
    ('5.2.2.1',
     "\\beta\\E{V_K(K',A')\\big|(K,A))}=0",
     "\\beta\\E{V_K(K',A')\\big|(K,A)}=0"),
    ('5.3.2.2',
     'r-\\pi=\\frac{C_0}{50}-\\frac{Y}{100}+\\frac{I_0}{50}=\\frac{\\overline{G}}{50}',
     'r-\\pi=\\frac{C_0}{50}-\\frac{Y}{100}+\\frac{I_0}{50}+\\frac{\\overline{G}}{50}'),
    ('5.3.2.2',
     '+\\frac{\\pi}{2}+\\frac{\\overline{G}}{50}',
     '+\\frac{\\pi}{2}+\\frac{\\overline{G}}{100}'),
    ('5.3.2.2',
     'La courbe (IS) est un identité comptable',
     "La courbe (IS) part d'une identité comptable"),
    ('5.3.2.2',
     'doivent être aux \\og usages\\fg',
     'doivent être égales aux \\og usages\\fg'),
    ('5.3.2.2',
     'en terme de politique économique',
     'en matière de politique économique'),
    ('5.3.2.2',
     '\\og offre\\fg{} à ces citoyens',
     '\\og offre\\fg{} à ses citoyens'),
    ('5.3.2.2',
     "Estimons l'impact relatif à d'un choc",
     "Estimons l'effet d'un choc"),
    ('5.3.2.3',
     '+\\frac{1}{10(r-\\pi)}I+\\overline{G}',
     '+\\frac{1}{10(r-\\pi)}+\\overline{G}'),
    ('5.3.2.3',
     "mais c'est également du niveau des prix $P$ (qui se sont ajustés à moyen terme) et du niveau de salaire $W$",
     "mais c'est également le cas du niveau des prix $P$ (qui s'est ajusté à moyen terme) et du niveau de salaire $W$"),
    ('5.3.2.3',
     'le niveau de salaire désigné',
     'le niveau de salaire désiré'),
    ('5.3.2.3',
     'ces deux politiques expansionniste.',
     'ces deux politiques expansionnistes.'),
    ('5.3.2.3',
     'ajuster leur prix à court)',
     'ajuster leurs prix à court terme)'),
    ('5.3.2.3',
     "De la même façon qu'à la question 1.a.iii",
     "De la même façon qu'à la question 2.a.iii"),
    ('5.3.2.3',
     'les valeurs trouvés',
     'les valeurs trouvées'),
    ('5.3.2.3',
     'équilibre walrassien',
     'équilibre walrasien'),
    ('5.3.2.3',
     'La production d’équilibre baisse donc par rapport au court ainsi que l’emploi mais reste supérieure à son niveau initial (de même pour l’emploi).',
     'La production d’équilibre et l’emploi baissent donc par rapport au court terme, mais restent supérieurs à leur niveau initial.'),
    ('5.3.2.3',
     'à moyen terme se soit considérablement réduit comparé au court terme. L’élévation des prix, puis du taux d’intérêt contribuent à réduire',
     's’est considérablement réduit à moyen terme par rapport au court terme. L’élévation des prix, puis celle du taux d’intérêt, contribuent à réduire'),
    ('5.3.2.3',
     'quel est le nouveau ajustement',
     'quel est le nouvel ajustement'),
    ('5.3.2.3',
     "il n'y a pas donc pas d'effet",
     "il n'y a donc pas d'effet"),
    ('5.3.2.3',
     "la quasi-offre s'ajuste nécessaire à la quasi-demande",
     "la quasi-offre s'ajuste nécessairement à la quasi-demande"),
    ('5.3.2.3',
     'souhaitent alors décentraliser cet équilibre. Ils proposent',
     "souhaitent alors soutenir l'activité. Ils proposent"),
    ('5.3.2.3',
     'ce qui traduit par la condition',
     'ce qui se traduit par la condition'),
    ('5.3.2.3',
     '\\left(P\\times 1\\times \\dd W-W\\times 1\\times \\dd P\\right)\\\\',
     '\\left(P\\times 1\\times \\dd W-W\\times 1\\times \\dd P\\right)=0\\\\'),
    ('5.3.2.2',
     "En effet, si le revenu augmente, alors les acteurs ont par conséquent davantage d'argent à investir. Par conséquent, le \\og coût de l'argent\\fg, c'est-à-dire le taux d'intérêt, s'ajuste à la hausse pour absorber cette demande excédentaire: c'est la loi de l'offre et de la demande.",
     "En effet, si le revenu augmente, les agents demandent davantage de monnaie pour régler leurs transactions. L'offre de monnaie étant donnée, le \\og coût de l'argent\\fg, c'est-à-dire le taux d'intérêt, s'ajuste à la hausse pour absorber cette demande excédentaire."),
    ('5.3.2.2',
     "En effet, si les prix augmentent, alors un investissement rapportera plus d'argent en valeur absolue. Donc la demande d'emprunt va s'accroître, et avec le coup de l'emprunt, c'est-à-dire le taux d'intérêt\\ldots",
     "En effet, si les prix augmentent, l'offre réelle de monnaie $\\frac{M^D}{P}$ diminue, et cette rareté fait monter le taux d'intérêt."),
    ('5.3.2.2',
     'Alors le choc total sera sur le revenu $Y$ sera déterminé comme suit:',
     "L'effet total sur le revenu $Y$ est alors déterminé comme suit:"),
    ('5.3.2.2',
     'par unité subventionné,',
     'par unité subventionnée,'),
    ('5.3.3.2',
     '\\left({(1-\\text{i})}/{2}\\right)^t,\\left({(1-\\text{i})}/{2}\\right)^t',
     '\\left({(1-\\text{i})}/{2}\\right)^t,\\left({(1+\\text{i})}/{2}\\right)^t'),
    ('5.3.3.2',
     '$\\pi_t - \\pi^a_t = \\mu_2 - \\mu_1 > 0$',
     '$\\pi_t - \\pi^a_t = \\frac{2}{3}(\\mu_2 - \\mu_1) > 0$'),
    ('5.3.3.2',
     "d'autant que le prix effectif diffère",
     "d'autant plus que le prix effectif diffère"),
    ('5.4.2.3',
     "la perte sèche, valeur des soins consommés au-delà de ce que l'assuré serait prêt à payer à leur coût, vaut",
     "la perte sèche, écart entre le coût des soins supplémentaires et la valeur que leur attribue l'assuré, vaut"),
    ('6.4.1.1',
     'On en déduit trois zones. Pour $s<10$, la parité tient',
     'On en déduit trois zones. Pour $s\\leq 10$, la parité tient'),
    ('6.4.1.1',
     "La zone sûre disparaît, et la zone vulnérable devient l'intervalle $[0,30]$.",
     "La zone sûre disparaît pour tout $s>0$, et la zone vulnérable devient l'intervalle $]0,30]$."),
    ('6.4.1.1',
     'Entre les deux, pour $10\\leq s\\leq 30$,',
     'Entre les deux, pour $10<s\\leq 30$,'),
    ('6.3.1.1',
     'H emprunte 6,35 et',
     'H emprunte 6.35 et'),
    ('6.3.1.1',
     'F épargne 6,35 et',
     'F épargne 6.35 et'),
    ('6.3.3.1',
     'de la masse monétaire de $k\\frac{\\Delta G}{1-c+m}$',
     'de la masse monétaire de $pk\\frac{\\Delta G}{1-c+m}$, où $p$ est le niveau des prix'),
    ('4.1.1.1',
     'ainsi que la base monétaires de la zone euro',
     'ainsi que la base monétaire de la zone euro'),
    ('4.1.3.1',
     '''\\item Le TRI est le taux qui annule la VAN et se déduit par interpolation linéaire entre deux taux encadrant le zéro. On a deux points: pour un taux de 11 \\%, la VAN vaut $57\\,108.89$ euros; pour un taux de 18 \\%, elle vaut $-45\\,896.93$ euros. On suppose qu'on a $\\text{VAN}=a+b\\times\\text{Taux}$. On est donc amené à résoudre le système suivant, à deux inconnues réelles $a$ et $b$:
$$(S):\\begin{cases}
57\\,108.89&=a+b\\times 11\\%\\\\
-45\\,896.93&=a+b\\times 18\\%\\\\
\\end{cases}$$
Or on a:
$$\\begin{aligned}
(S)
&\\iff\\begin{cases}
57\\,108.89=a+b\\times 11\\%\\\\
-45\\,896.93-57\\,108.89=(a-a)+b\\times (18\\%-11\\%)\\\\
\\end{cases} \\\\
&\\iff\\begin{cases}
57\\,108.89=a+b\\times 11\\%\\\\
-103\\,005.82=b\\times 7\\%\\\\
\\end{cases} \\\\
&\\iff\\begin{cases}
b=\\frac{-103\\,005.82}{7\\%}\\approx -1\\,471\\,511.71\\\\
a=57\\,108.89-(-1\\,471\\,511.71)\\times 11\\% \\approx 218\\,975.18\\\\
\\end{cases} \\\\
\\end{aligned}$$
On cherche maintenant la valeur TRI telle que $a+b\\times\\text{TRI}=0$, c'est-à-dire $\\text{TRI}=-\\frac{a}{b}$. On trouve donc $\\text{TRI}\\approx \\frac{218\\,975.18}{1\\,471\\,511.71}\\approx  14.88\\%$. Le coût du capital (11~\\%) étant inférieur au TRI, l'investissement est bien rentable.''',
     '''\\item Le TRI est le taux qui annule la VAN; on l'approche par interpolation linéaire entre deux taux qui encadrent ce zéro. Les flux étant constants, la somme des flux actualisés au taux $i$ pendant cinq ans vaut $30\\,333.34\\times\\frac{1-(1+i)^{-5}}{i}$. Pour un taux de 45~\\%, elle s'établit à $56\\,891.01$ euros, d'où une VAN de $56\\,891.01-55\\,000=1\\,891.01$ euros; pour un taux de 50~\\%, elle s'établit à $52\\,677.65$ euros, d'où une VAN de $-2\\,322.35$ euros. Le TRI est donc compris entre 45~\\% et 50~\\%. On suppose qu'entre ces deux taux on a $\\text{VAN}=a+b\\times\\text{Taux}$, ce qui conduit à résoudre le système suivant, à deux inconnues réelles $a$ et $b$:
$$(S):\\begin{cases}
1\\,891.01&=a+b\\times 45\\%\\\\
-2\\,322.35&=a+b\\times 50\\%\\\\
\\end{cases}$$
Or on a:
$$\\begin{aligned}
(S)
&\\iff\\begin{cases}
1\\,891.01=a+b\\times 45\\%\\\\
-2\\,322.35-1\\,891.01=(a-a)+b\\times (50\\%-45\\%)\\\\
\\end{cases} \\\\
&\\iff\\begin{cases}
1\\,891.01=a+b\\times 45\\%\\\\
-4\\,213.36=b\\times 5\\%\\\\
\\end{cases} \\\\
&\\iff\\begin{cases}
b=\\frac{-4\\,213.36}{5\\%}= -84\\,267.20\\\\
a=1\\,891.01-(-84\\,267.20)\\times 45\\% = 39\\,811.25\\\\
\\end{cases} \\\\
\\end{aligned}$$
On cherche maintenant la valeur TRI telle que $a+b\\times\\text{TRI}=0$, c'est-à-dire $\\text{TRI}=-\\frac{a}{b}$. On trouve donc $\\text{TRI}\\approx \\frac{39\\,811.25}{84\\,267.20}\\approx  47.24\\%$, très près de la valeur exacte, 47.16~\\%. Le coût du capital (11~\\%) étant très inférieur au TRI, l'investissement est bien rentable. Un taux aussi élevé s'explique par la rapidité avec laquelle le capital investi est récupéré, un peu plus de deux ans.'''),
    ('4.1.3.1',
     "On suppose que, pour un taux d'actualisation de 18 \\%, la VAN s'établirait à $-45\\,896{.}93$ euros. Proposer une approximation du taux de rentabilité interne (TRI) du projet.",
     "Calculer la VAN du projet pour un taux d'actualisation de 45~\\%, puis de 50~\\%. En déduire une approximation du taux de rentabilité interne (TRI) du projet."),
    ('4.1.3.1',
     '112\\,108{.}89 \\div 55\\,000 = 2{.}03 $',
     '112\\,108{.}89 \\div 55\\,000 \\approx 2{.}04 $'),
    ('4.1.3.2',
     "Les investissements excédant les dotations aux amortissements, cohérence avec une entreprise en phase de croissance, le flux de trésorerie disponible croît moins vite que le chiffre d'affaires sur l'horizon explicite.",
     "Les investissements excèdent les dotations aux amortissements, ce qui est cohérent avec une entreprise en phase de croissance. Tous les postes étant proportionnels au chiffre d'affaires, le flux de trésorerie disponible croît au même rythme que lui, de 5~\\% par an."),
    ('4.1.3.3',
     "L'énoncé implique l'emprunteur ne rembourse rien le deux premières années.",
     "L'énoncé implique que l'emprunteur ne rembourse rien les deux premières années."),
    ('4.1.3.3',
     'est obtenu par différence ($A - \\text{intérêt}$)',
     'est obtenu par différence ($a - \\text{intérêt}$)'),
    ('4.2.2.1',
     "soit 2 ans, 11 mois et 2 jours (convention d'une année durant 360 jours)",
     'soit environ 2 ans et 11 mois'),
    ('4.2.2.1',
     "$S=\\frac{D}{1+r}=\\frac{2.92}{1.005}\\approx 2.91$: en moyenne, lorsque les taux d'intérêt montent de 1 \\%, alors le cours de l'obligation chute de 2.91 \\%.",
     "$S=\\frac{D}{1+r}=\\frac{2.917}{1.005}\\approx 2.90$: au premier ordre, lorsque les taux d'intérêt montent d'un point, le cours de l'obligation baisse d'environ 2.90 \\%."),
    ('4.2.2.2',
     'Dès lors, le \\emph{price-earning ratio} (PER), vaut $\\text{PER}=\\frac{P_0}{D_1}=\\frac{125}{5}=25$: toutes choses',
     "Le \\emph{price-earning ratio} (PER) rapporte ce prix au bénéfice par action. Si l'entreprise distribue tout son bénéfice, de sorte que le bénéfice par action est égal au dividende, il vaut $\\text{PER}=\\frac{P_0}{D_1}=\\frac{125}{5}=25$: toutes choses"),
    ('4.2.2.2',
     "l'action en elle est comprise dans notre patrimoine",
     "l'action elle-même est comprise dans notre patrimoine"),
    ('4.2.2.3',
     'ou de façon équivalente une {parabole renversée dans le plan $(\\sigma_P, \\mu_P)$}',
     "ou, de façon équivalente, une branche d'hyperbole dans le plan $(\\sigma_P, \\mu_P)$"),
    ('4.2.2.3',
     'est la branche supérieure de cette parabole renversée,',
     'est la partie supérieure de cette hyperbole,'),
    ('4.2.2.3',
     "c'est-à-dire la demi-parabole d'équation",
     "c'est-à-dire, dans le plan $(\\sigma_P, \\mu_P)$, la courbe d'équation"),
    ('4.3.2.2',
     '''\\begin{proof}[Solution]
\\begin{enumerate}[leftmargin=*]
\\item Par définition du taux par $S$, avec~$T_0 = 0$, $P(0,0) = 1$, $\\delta_i = 1$, on obtient:
$$S = \\frac{P(0,0) - P(0,3)}{\\delta_1 P(0,1)+ \\delta_2 P(0,2) + \\delta_3 P(0,3)} = \\frac{1 - 0{.}91333}{0{.}97467 + 0{.}94528+ 0{.}91333}= \\frac{0{.}08667}{2{.}83328}\\approx {3{.}059\\%}$$
On vérifie alors que la valeur de la jambe fixe est $V_{\\mathrm{fix}}(0) = 5\\,000\\,000 \\times 3{.}059~\\%\\times 2{.}83328 \\approx 433\\,200~\\text{euros}$. De même, la valeur de la jambe variable est $V_{\\mathrm{flt}}(0) = 5\\,000\\,000 \\times(1 - 0{.}91333) = 5\\,000\\,000 \\times 0{.}08667\\approx 433\\,350~\\text{euros}$. L'écart résiduel (inférieur à $200$ euros) est uniquement dû aux arrondis dans les facteurs d'actualisation: la valeur
est bien nulle.

\\item À la fin de l'année~N (un an après la mise en place), supposons que le taux \\euro STR constaté soit de 2{.}40~\\%.  L'entreprise {paie fixe}: elle verse $5\\,000\\,000 \\times 3{.}059~\\% = {152\\,950~\\text{euros}}$. Elle {reçoit variable}: elle reçoit $5\\,000\\,000 \\times 2{.}40~\\% = 120\\,000~\\text{euros}$. Le flux net échangé est donc la différence entre les deux, à savoir $152\\,950 - 120\\,000 = {32\\,950}$~euros. Ce flux négatif représente le coût de la couverture: l'entreprise paie davantage que le taux flottant car les taux n'ont pas (encore) monté.

\\item Supposons maintenant que la courbe des taux se soit parallèlement déplacée de $+75$~points de base un an après la mise en place. La nouvelle courbe (en $N+1$) est $r'(1) = 2{.}60~\\% + 0{.}75~\\% = 3{.}35~\\%$ et $r'(2) = 2{.}85~\\% + 0{.}75~\\% = 3{.}60~\\%$. Les nouveaux facteurs d'actualisation sont alors $P'(1) = \\ee^{-3{.}35\\% \\times 1} \\approx 0{.}96702$ et $P'(2) = \\ee^{-3{.}60~\\% \\times 2} \\approx 0{.}93239$. Le nouveau taux par à deux~ans est alors $S'_{2} = \\frac{1 - 0{.}93239}{0{.}96702 + 0{.}93239}= \\frac{0{.}06761}{1{.}89941} \\approx 3{.}559~\\%$. La valeur du \\emph{swap} pour le {payeur fixe} est la valeur présente de la différence entre le taux \\emph{forward} (nouveau taux par) et le taux fixe contractuel, actualisée sur l'\\emph{annuity factor} résiduel:
$$\\begin{aligned}
V_{\\mathrm{swap}} 
&= N \\times (S'_2 - S)\\times A'_2\\\\
&= N \\times (S'_2 - S)\\times (\\delta_2 P'(1)+\\delta_3 P'(2))\\\\
&= 5\\,000\\,000 \\times (3{.}559~\\% - 3{.}059~\\%)\\times 1{.}89941\\\\
&= 5\\,000\\,000 \\times 0{.}500~\\% \\times 1{.}89941 \\approx {+47\\,485~\\text{euros}}
\\end{aligned}$$
La hausse des taux a donc créé une {valeur positive} pour l'entreprise payeuse fixe: le \\emph{swap}, initialement de valeur nulle, vaut désormais environ $+47\\,500$~euros en \\emph{mark-to-market} -- exactement la contrepartie de la hausse du coût financier de son emprunt à taux variable.\\qedhere
\\end{enumerate}
''',
     '''\\begin{proof}[Solution]
\\begin{enumerate}[leftmargin=*]
\\item Par définition du taux par $S$, avec~$T_0 = 0$, $P(0,0) = 1$, $\\delta_i = 1$, on obtient:
$$S = \\frac{P(0,0) - P(0,3)}{\\delta_1 P(0,1)+ \\delta_2 P(0,2) + \\delta_3 P(0,3)} = \\frac{1 - 0{.}91381}{0{.}97466 + 0{.}94535+ 0{.}91381}= \\frac{0{.}08619}{2{.}83382}\\approx 3{.}041~\\%$$
On vérifie alors que la valeur de la jambe fixe est $V_{\\mathrm{fix}}(0) = 5\\,000\\,000 \\times 3{.}041~\\%\\times 2{.}83382 \\approx 430\\,882~\\text{euros}$. De même, la valeur de la jambe variable est $V_{\\mathrm{flt}}(0) = 5\\,000\\,000 \\times(1 - 0{.}91381) = 5\\,000\\,000 \\times 0{.}08619= 430\\,950~\\text{euros}$. L'écart résiduel, inférieur à 100~euros, est uniquement dû à l'arrondi du taux par: la valeur est bien nulle.

\\item À la fin de l'année~N (un an après la mise en place), l'entreprise, qui {paie fixe}, verse $5\\,000\\,000 \\times 3{.}041~\\% = 152\\,050~\\text{euros}$. Elle {reçoit variable}: au taux \\euro STR constaté de 2{.}40~\\%, elle reçoit $5\\,000\\,000 \\times 2{.}40~\\% = 120\\,000~\\text{euros}$. Elle verse donc à la banque la différence entre les deux, à savoir $152\\,050 - 120\\,000 = 32\\,050$~euros. Ce versement net représente le coût de la couverture: l'entreprise paie davantage que le taux flottant car les taux n'ont pas (encore) monté.

\\item Supposons maintenant que la courbe des taux se soit parallèlement déplacée de $+75$~points de base un an après la mise en place. La nouvelle courbe (en $N+1$) est $r'(1) = 2{.}60~\\% + 0{.}75~\\% = 3{.}35~\\%$ et $r'(2) = 2{.}85~\\% + 0{.}75~\\% = 3{.}60~\\%$. Les nouveaux facteurs d'actualisation sont alors $P'(1) = \\frac{1}{1{.}0335} \\approx 0{.}96759$ et $P'(2) = \\frac{1}{1{.}036^2} \\approx 0{.}93171$. Le nouveau taux par à deux~ans est alors $S'_{2} = \\frac{1 - 0{.}93171}{0{.}96759 + 0{.}93171}= \\frac{0{.}06829}{1{.}89930} \\approx 3{.}596~\\%$. La valeur du \\emph{swap} pour le {payeur fixe} est la valeur présente de la différence entre le nouveau taux par et le taux fixe contractuel, actualisée sur l'\\emph{annuity factor} résiduel:
$$\\begin{aligned}
V_{\\mathrm{swap}} 
&= N \\times (S'_2 - S)\\times A'_2\\\\
&= N \\times (S'_2 - S)\\times (\\delta_2 P'(1)+\\delta_3 P'(2))\\\\
&= 5\\,000\\,000 \\times (3{.}596~\\% - 3{.}041~\\%)\\times 1{.}89930\\\\
&= 5\\,000\\,000 \\times 0{.}555~\\% \\times 1{.}89930 \\approx +52\\,700~\\text{euros}
\\end{aligned}$$
La hausse des taux a donc créé une {valeur positive} pour l'entreprise payeuse fixe: le \\emph{swap}, initialement de valeur nulle, vaut désormais environ 52\\,700~euros en \\emph{mark-to-market}, contrepartie de la hausse du coût financier de son emprunt à taux variable.\\qedhere
\\end{enumerate}
'''),
    ('4.3.2.2',
     '''\\begin{proof}[Solution]
\\begin{enumerate}[leftmargin=*]
\\item À l'initiation, la valeur du CCS est nulle: la jambe USD reçue (valorisée au taux spot $S_0$) égalise la jambe EUR payée. La jambe USD correspond à recevoir une obligation fixe à 4{.}50~\\% de notionnel 11\\,M USD~; sa valeur en dollars vaut:
$$\\begin{aligned}
V_{\\text{USD}}(0) 
&= 11\\,000\\,000\\times\\left(4{.}50~\\%\\times(0{.}95694 + 0{.}91574 + 0{.}87810)+ 0{.}87810\\right)\\\\
&= 11\\,000\\,000\\times\\left(4{.}50~\\%\\times 2{.}75078+ 0{.}87810\\right)\\\\
&= 11\\,000\\,000\\times 1{.}00189 \\approx 11\\,020\\,790~\\text{USD}
\\end{aligned}$$
Convertie en euros au taux spot~$S_0 = 1{.}10$, on obtient $V_{\\text{USD}}^{\\text{en EUR}}(0)= \\frac{11\\,020\\,790}{1{.}10} \\approx 10\\,019\\,000~\\text{EUR}.$ La jambe EUR payée doit alors valoir exactement ce montant; or pour le payeur fixe EUR (qui paie $c_{\\text{EUR}}$ et reçoit le notionnel), sa valeur est $V_{\\text{EUR}}(0)= N_{\\text{EUR}}\\times\\left(c_{\\text{EUR}}\\times A_{\\text{EUR}} + P_{\\text{EUR}}(0,3)\\right)$,  où $A_{\\text{EUR}} = 0{.}97467 + 0{.}94528 + 0{.}91333 =2{.}83328$. En posant $V_{\\text{EUR}}(0) = V_{\\text{USD}}(0)/S_0$, on doit donc résoudre l'équation $10\\,000\\,000\\times(c_{\\text{EUR}}\\times 2{.}83328+ 0{.}91333) = 10\\,019\\,000$, c'est-à-dire $c_{\\text{EUR}} =\\frac{10\\,019\\,000/10\\,000\\,000- 0{.}91333}{2{.}83328}\\approx {3{.}126~\\%}.$ L'entreprise paie donc 3{.}126~\\% en euros contre 4{.}50~\\% en dollars: le différentiel de taux (environ 137~points de base) est précisément le reflet de l'écart de niveaux entre les courbes EUR et USD (la courbe SOFR étant sensiblement plus haute que la courbe \\euro STR), conformément à la CIP.

\\item L'entreprise reçoit les coupons de la jambe USD (qui lui servent à rembourser les porteurs de l'obligation): $11\\,000\\,000\\times 4{.}50~\\%= 495\\,000$~USD, soit~$495\\,000/1{.}10 = 450\\,000$~EUR au taux de change initial. Elle paie les coupons de la jambe EUR: $10\\,000\\,000\\times 3{.}126~\\% = 312\\,600$~EUR. Le flux net annuel supporté par l'entreprise est donc $312\\,600 - 450\\,000 = -137\\,400~\\text{EUR}$ {(c'est un flux net favorable: l'entreprise reçoit 137\\,400~EUR nets par an)}. Ce gain annuel est la contrepartie directe de l'avantage de taux obtenu sur le marché obligataire américain (4{.}50~\\% en USD alors qu'émettre directement en EUR lui aurait coûté le taux par EUR, soit environ 3{.}06~\\% d'après l'exercice précédent, plus une prime d'émission).

\\item Déterminons\\vspace{-2pt} la nouvelle courbe EUR après un \\emph{shift} de $+50$~points de base): on a donc $r'_{\\text{EUR}}(1) = 3{.}35~\\%$ et $r'_{\\text{EUR}}(2) = 3{.}60~\\%$, ce qui donne pour nouveaux facteurs d'actualisation \\vspace{-1pt}$P'_{\\text{EUR}}(1,2) = \\ee^{-3{.}35~\\%\\times 1}\\approx 0{.}96702$ et $P'_{\\text{EUR}}(1,3) = \\ee^{-3{.}60~\\%\\times 2}\\approx 0{.}93070.$ La valeur résiduelle de la jambe EUR payée (deux~ans restants, notionnel inclus) vérifie donc $V'_{\\text{EUR}} = 10\\,000\\,000\\times(3{.}126~\\%\\times (0{.}96702 + 0{.}93070) + 0{.}93070)\\approx 9\\,900\\,600~\\text{EUR}$, tandis que la  valeur résiduelle de la jambe USD reçue (courbes USD inchangées), convertie au nouveau taux spot
$S_1 = 1{.}05$~USD/EUR, vaut à présent ${V'}_{\\text{USD}}^{\\text{en EUR}} = \\frac{11\\,000\\,000\\times(4{.}50\\%\\times(0{.}91574 + 0{.}87810) + 0{.}87810)}{1{.}05}\\approx 10\\,359\\,914~\\text{EUR}.$ La valeur de marché du \\emph{swap} pour l'entreprise (qui est {receveur} de dollars américains, {payeur} d'euros) devient donc ${V_{\\mathrm{CCS}}(1) = {V'}_{\\text{USD}}^{\\text{en EUR}} - V'_{\\text{EUR}}\\approx 10\\,359\\,914 - 9\\,900\\,600= {+459\\,314~\\text{EUR}}}$. La valeur positive s'explique par deux effets conjugués: d'une part, la hausse des taux EUR a diminué la valeur de la jambe EUR payée (avantageuse pour le payeur); d'autre part, l'appréciation du dollar ($S$ passe de 1{.}10 à 1{.}05~USD/EUR, soit une hausse du dollar) augmente, une fois convertie en euros, la valeur de la jambe USD reçue -- ce qui illustre le risque résiduel de taux de change que porte le \\emph{mark-to-market} du \\emph{swap}, même lorsque les notionnels sont fixés au taux initial~$S_0$.\\qedhere
\\end{enumerate}
''',
     '''\\begin{proof}[Solution]
\\begin{enumerate}[leftmargin=*]
\\item À l'initiation, la valeur du CCS est nulle: la jambe USD reçue (valorisée au taux spot $S_0$) égalise la jambe EUR payée. La jambe USD équivaut à une obligation à taux fixe de 4{.}50~\\%{} et de notionnel 11~millions de dollars; sa valeur en dollars est:
$$\\begin{aligned}
V_{\\text{USD}}(0) 
&= 11\\,000\\,000\\times\\left(4{.}50~\\%\\times(0{.}95694 + 0{.}91223 + 0{.}86755)+ 0{.}86755\\right)\\\\
&= 11\\,000\\,000\\times\\left(4{.}50~\\%\\times 2{.}73672+ 0{.}86755\\right)\\\\
&= 11\\,000\\,000\\times 0{.}99070 \\approx 10\\,897\\,700~\\text{USD}
\\end{aligned}$$
Convertie en euros au taux spot~$S_0 = 1{.}10$, elle s'établit à $V_{\\text{USD}}^{\\text{en EUR}}(0)= \\frac{10\\,897\\,700}{1{.}10} \\approx 9\\,907\\,000~\\text{EUR}$. La jambe EUR payée doit alors valoir exactement ce montant; or sa valeur est $V_{\\text{EUR}}(0)= N_{\\text{EUR}}\\times\\left(c_{\\text{EUR}}\\times A_{\\text{EUR}} + P_{\\text{EUR}}(0,3)\\right)$,  où $A_{\\text{EUR}} = 0{.}97466 + 0{.}94535 + 0{.}91381 =2{.}83382$. En posant $V_{\\text{EUR}}(0) = V_{\\text{USD}}(0)/S_0$, on doit donc résoudre l'équation $10\\,000\\,000\\times(c_{\\text{EUR}}\\times 2{.}83382+ 0{.}91381) = 9\\,907\\,000$, c'est-à-dire $c_{\\text{EUR}} =\\frac{9\\,907\\,000/10\\,000\\,000- 0{.}91381}{2{.}83382}\\approx 2{.}713~\\%$. L'entreprise paie donc 2{.}713~\\% en euros contre 4{.}50~\\% en dollars. Cet écart d'environ 179~points de base reflète l'écart de niveau entre les deux courbes: le taux par à trois ans s'établit à $\\frac{1-0{.}86755}{2{.}73672}\\approx 4{.}84~\\%$ en dollars et à 3{.}04~\\% en euros, soit 180~points de base de différence, conformément à la parité couverte des taux d'intérêt. Le taux payé en euros est inférieur au taux par en euros parce que le coupon de 4{.}50~\\% est lui-même inférieur au taux par en dollars.

\\item L'entreprise reçoit les coupons de la jambe USD, qui lui servent à rémunérer les porteurs de l'obligation: $11\\,000\\,000\\times 4{.}50~\\%= 495\\,000$~USD, soit~$495\\,000/1{.}10 = 450\\,000$~EUR au taux de change initial. Elle paie les coupons de la jambe EUR: $10\\,000\\,000\\times 2{.}713~\\% = 271\\,300$~EUR. Au titre du \\emph{swap}, elle encaisse donc chaque année un flux net de $450\\,000 - 271\\,300 = 178\\,700$~EUR. Ce flux n'est pas pour autant un gain: les dollars reçus sont intégralement reversés aux porteurs de l'obligation, si bien que la charge annuelle de l'entreprise s'établit à 271\\,300~euros. Le \\emph{swap} a transformé une dette en dollars à 4{.}50~\\% en une dette en euros à 2{.}713~\\%, et l'écart entre les deux taux ne fait que refléter celui des courbes de taux des deux monnaies.

\\item Déterminons\\vspace{-2pt} la nouvelle courbe EUR après un \\emph{shift} de $+50$~points de base: on a $r'_{\\text{EUR}}(1) = 2{.}60~\\%+0{.}50~\\%=3{.}10~\\%$ et $r'_{\\text{EUR}}(2) = 2{.}85~\\%+0{.}50~\\%=3{.}35~\\%$, ce qui donne pour nouveaux facteurs d'actualisation $P'_{\\text{EUR}}(1,2) = \\frac{1}{1{.}031}\\approx 0{.}96993$ et $P'_{\\text{EUR}}(1,3) = \\frac{1}{1{.}0335^2}\\approx 0{.}93622$. La valeur résiduelle de la jambe EUR payée (deux~ans restants, notionnel inclus) vérifie donc $V'_{\\text{EUR}} = 10\\,000\\,000\\times(2{.}713~\\%\\times (0{.}96993 + 0{.}93622) + 0{.}93622)\\approx 9\\,879\\,300~\\text{EUR}$. La courbe USD étant inchangée, les deux flux restants en dollars, à un et à deux~ans, s'actualisent aux facteurs 0{.}95694 et 0{.}91223: convertie au nouveau taux spot $S_1 = 1{.}05$~USD/EUR, la valeur résiduelle de la jambe USD reçue est ${V'}_{\\text{USD}}^{\\text{en EUR}} = \\frac{11\\,000\\,000\\times(4{.}50\\%\\times(0{.}95694 + 0{.}91223) + 0{.}91223)}{1{.}05}\\approx 10\\,437\\,900~\\text{EUR}$. La valeur de marché du \\emph{swap} pour l'entreprise, qui reçoit des dollars et paie des euros, devient donc $V_{\\mathrm{CCS}}(1) = {V'}_{\\text{USD}}^{\\text{en EUR}} - V'_{\\text{EUR}}\\approx 10\\,437\\,900 - 9\\,879\\,300= +558\\,600~\\text{EUR}$. Deux effets y contribuent: d'une part, la hausse des taux en euros a réduit la valeur de la jambe EUR, ce qui avantage celui qui la paie; d'autre part, l'appréciation du dollar (le cours passe de 1{.}10 à 1{.}05~dollar par euro) augmente, une fois convertie en euros, la valeur de la jambe USD reçue. Ce second effet, qui domine ici, illustre le risque de change que porte le \\emph{mark-to-market} du \\emph{swap}, même lorsque les notionnels sont fixés au taux initial~$S_0$.\\qedhere
\\end{enumerate}
'''),
    ('4.3.2.2',
     '0{.}97467',
     '0{.}97466'),
    ('4.3.2.2',
     '0{.}94528',
     '0{.}94535'),
    ('4.3.2.2',
     '0{.}91333',
     '0{.}91381'),
    ('4.3.2.2',
     '0{.}91574',
     '0{.}91223'),
    ('4.3.2.2',
     '0{.}87810',
     '0{.}86755'),
    ('4.3.2.2',
     'La courbe des taux zéro-coupon OIS observée à la date de mise en place est la suivante:',
     'La courbe des taux zéro-coupon OIS, en capitalisation annuelle, observée à la date de mise en place est la suivante:'),
    ('4.3.2.2',
     'Les courbes zéro-coupon OIS observées à cette date sont',
     'Les courbes zéro-coupon OIS, en capitalisation annuelle, observées à cette date sont'),
    ('4.3.2.2',
     '\\frac{0.180}{1 - 0{.}40}',
     '\\frac{0{.}0180}{1 - 0{.}40}'),
    ('4.3.2.2',
     'le vendeur subirait une perte certaine en valeur présente de',
     'le vendeur accepterait une perte espérée, en valeur présente, de'),
    ('4.3.2.2',
     "Six mois après la mise en place, la courbe \\emph{forward} résiduelle s'est déplacée à la hausse:",
     "Trois mois après la mise en place, une fois réglée la première échéance, la courbe \\emph{forward} résiduelle s'est déplacée à la hausse:"),
    ('4.3.2.2',
     'F(0{.}5, T_2)',
     'F(T_1, T_2)'),
    ('4.3.2.2',
     'F(0{.}5, T_3)',
     'F(T_1, T_3)'),
    ('4.3.2.2',
     'P(0{.}5, T_2)',
     'P(T_1, T_2)'),
    ('4.3.2.2',
     'P(0{.}5, T_3)',
     'P(T_1, T_3)'),
    ('4.3.2.2',
     'F(0{.}5,T_2)',
     'F(T_1,T_2)'),
    ('4.3.2.2',
     'F(0{.}5,T_3)',
     'F(T_1,T_3)'),
    ('4.3.2.2',
     'P(0{.}5,T_2)',
     'P(T_1,T_2)'),
    ('4.3.2.2',
     'P(0{.}5,T_3)',
     'P(T_1,T_3)'),
    ('4.3.2.2',
     'V(0{.}5) ',
     'V(T_1) '),
    ('4.3.2.2',
     'ce qui compense exactement le renchérissement de son approvisionnement physique futur',
     'ce qui compense le renchérissement de son approvisionnement physique futur'),
    ('4.3.2.3',
     "dénote la date d'expiration du \\emph{swap})",
     "dénote la date d'expiration de la \\emph{swaption})"),
    ('4.3.2.3',
     "(le taux d'intérêt actuel)",
     '(le taux du \\emph{swap} à terme)'),
    ('4.3.2.3',
     '\\approx -0{.}0096$, d',
     '\\approx -0{.}0097$, d'),
    ('4.3.2.3',
     '-0{.}0096 - 0.28\\sqrt{2} \\approx -0{.}4056',
     '-0{.}0097 - 0.28\\sqrt{2} \\approx -0{.}4057'),
    ('4.3.2.3',
     '0{.}4960',
     '0{.}4961'),
    ('4.3.2.3',
     '0{.}3424',
     '0{.}3425'),
    ('4.3.2.3',
     '191\\,356',
     '191\\,334'),
    ('4.3.2.3',
     '762\\,384',
     '763\\,994'),
    ('4.3.2.3',
     '573\\,028',
     '572\\,660'),
    ('4.3.1.3',
     'Les options sur \\emph{future} sont évaluées par le modèle de \\cite{BS1973}, dans lequel',
     'Les options sur \\emph{future} sont évaluées par le modèle de \\cite{Black1976}, variante de celui de Black et Scholes, dans lequel'),
    ('4.3.1.3',
     "Les grecques \\vspace{-2pt}unitaires du modèle de \\cite{BS1973} s'écrivent",
     "Les grecques \\vspace{-2pt}unitaires du modèle de \\cite{Black1976} s'écrivent"),
    ('4.3.1.3',
     '\\Gamma = \\frac{1}{F\\sigma\\sqrt{T}}\\text{e}^{-rT}\\Phi(d_1)',
     '\\Gamma = \\frac{1}{F\\sigma\\sqrt{T}}\\text{e}^{-rT}\\varphi(d_1)'),
    ('4.3.1.3',
     '\\nu = \\text{e}^{-rT}F\\,\\Phi(d_1)\\sqrt{T}',
     '\\nu = \\text{e}^{-rT}F\\,\\varphi(d_1)\\sqrt{T}'),
    ('4.3.1.3',
     '\\text{e}^{-rT}F\\,\\Phi(d_1)\\,\\sigma $ pour le thêta, où $\\Phi$ désigne',
     '\\text{e}^{-rT}F\\,\\varphi(d_1)\\,\\sigma $ pour le thêta, où $\\varphi$ désigne'),
    ('4.3.1.3',
     "à une distance de $(K_2-K_1) - (C_1-C_2-C_3+C_4) = 10 - 4 = 6$~euros de part et d'autre.",
     "à 11~euros de part et d'autre, soit à une distance de $(K_2-K_1) - (C_1-C_2-C_3+C_4) = 10 - 4 = 6$~euros des \\emph{strikes} intérieurs $K_2$ et $K_3$."),
    ('4.3.1.3',
     "à l'inverse du \\emph{long butterfly}, les gains sont ici plafonnés mais la perte maximale est également bornée.",
     'comme pour le \\emph{long butterfly}, les gains sont plafonnés et la perte maximale est bornée.'),
    ('4.3.1.3',
     '''tandis que la
perte est {illimitée} des deux côtés.''',
     '''tandis que la
perte est {illimitée} à la hausse et peut atteindre 90~euros à la baisse, si le cours tombe à zéro.'''),
    ('4.3.1.3',
     'exposent à des pertes théoriquement illimitées en cas',
     'exposent à des pertes très élevées, et théoriquement illimitées à la hausse, en cas'),
    ('4.3.1.3',
     '= 2$~euros La stratégie',
     '= 2$~euros. La stratégie'),
    ('4.3.1.3',
     '$K_1$ et $K_2$ exercés et on a',
     '$K_1$ et $K_2$ sont exercés et on a'),
    ('4.3.1.3',
     'Le gain maximal atteint en',
     'Le gain maximal est atteint en'),
    ('4.3.1.2',
     'on récupère donc $-\\Delta S_0$ euros de cette vente',
     'on récupère donc $\\Delta S_0$ euros de cette vente'),
    ('4.3.1.2',
     "Soit $x$ la richesse initiale. Supposons qu'on l'investisse totalement dans l'actif risqué. On veut",
     "On part d'une richesse initiale nulle ($x=0$) et l'on finance l'achat de l'actif risqué par un emprunt au taux sans risque. On veut"),
    ('4.3.1.2',
     "Soit $x$ la richesse initiale. Supposons qu'on l'investisse totalement dans l'actif sans risque. On vend à découvert $-\\Delta$ unités",
     "On part de nouveau d'une richesse initiale nulle ($x=0$). On vend à découvert $\\Delta$ unités"),
    ('4.3.1.2',
     '''q_m>\\dfrac{1+r-u}{u-d}
''',
     '''q_m>\\dfrac{1+r-u}{m-d}
'''),
    ('4.3.1.2',
     "Notons qu'on a $u>1+r$ et $u>d$, par hypothèse, d'où $\\frac{1+r-u}{u-d}<0$.",
     "Notons qu'on a $u>1+r$ et $m>d$, par hypothèse, d'où $\\frac{1+r-u}{m-d}<0$."),
    ('4.3.1.2',
     "le rendement mensuel de l'actif non risqué vérifie $\\ee^{0.08/12}$ (car un mois représente un douzième d'année), soit environ $r=0.67~\\%$ environ",
     "un euro placé dans l'actif non risqué rapporte $\\ee^{0.08/12}$ euro au bout d'un mois (car un mois représente un douzième d'année), soit un rendement mensuel $r$ d'environ 0.67~\\%"),
    ('4.3.1.2',
     "le rendement semestriel de l'actif non risqué vérifie $\\ee^{0.08/2}$ (car six mois représente une demi-année), soit environ $r=4.08~\\%$ environ",
     "un euro placé dans l'actif non risqué rapporte $\\ee^{0.08/2}$ euro au bout de six mois (car six mois représentent une demi-année), soit un rendement semestriel $r$ d'environ 4.08~\\%"),
    ('4.3.1.2',
     "Pour $i$ dans $\\{0,1\\}$, on note $U_i$ (resp. $D_i$) l'événement \\og Le cours monte (resp. baisse) entre les périodes $i$ et $i+1$\\fg.",
     "Pour $i$ dans $\\{1,2\\}$, on note $U_i$ (resp. $D_i$) l'événement \\og Le cours monte (resp. baisse) entre les périodes $i-1$ et $i$\\fg."),
    ('4.3.1.2',
     'Notons alors $C_1^d$ la valeur du \\emph{call}. On a, sous la probabilité risque-neutre, $C_1^d',
     'Notons alors $C_1^d$ la valeur intrinsèque du \\emph{call}. On a $C_1^d'),
    ('4.3.1.2',
     'Notons alors $C_1^u$ la valeur du \\emph{call}. On a, sous la probabilité risque-neutre, $C_1^u',
     'Notons alors $C_1^u$ la valeur intrinsèque du \\emph{call}. On a $C_1^u'),
    ('4.3.1.2',
     '=(1-q)^2\\approx 0.0875$',
     '=(1-q)^2\\approx 0.0876$'),
    ('4.3.1.2',
     '$2\\times 0.2084+0.0875=0.5043$',
     '$1-0.4957=0.5043$'),
    ('4.3.1.2',
     "entre la période 1 et la période, l'événement",
     "entre la période 1 et la période 2, l'événement"),
    ('4.3.1.2',
     "entre la période 1 et la période 2 sont indépendants, l'événement",
     "entre la période 1 et la période 2, l'événement"),
    ('4.3.1.2',
     "implique l'hypothèse d'absence d'opportunité d'arbitrage.} Supposons",
     "implique l'hypothèse d'absence d'opportunité d'arbitrage.} Comme $\\mathds{Q}$ et $\\P$ sont équivalentes, elles s'accordent sur les événements de probabilité nulle: une opportunité d'arbitrage sous $\\P$ en est aussi une sous $\\mathds{Q}$. Supposons"),
    ('4.3.1.2',
     '\\approx 2.45$~euros (au centime près du fait des arrondis et approximations)',
     "\\approx 2.45$~euros en conservant toutes les décimales (les valeurs arrondies ci-dessus donnent un résultat supérieur d'un centime)"),
    ('4.3.1.2',
     '\\approx 6.40$~euros (au centime près du fait des arrondis et approximations)',
     '\\approx 6.40$~euros en conservant toutes les décimales (les valeurs arrondies ci-dessus donnent 6.37~euros)'),
    ('4.3.1.2',
     '${\\Phi(d_1)\\approx 0.565}$',
     '${\\Phi(d_1)\\approx 0.566}$'),
    ('4.3.1.1',
     'vaut environ deux fois plus chère que',
     'est environ deux fois plus chère que'),
    ('4.3.1.1',
     "(d'un \\emph{payoff}",
     "(d'où un \\emph{payoff}"),
    ('4.2.3.1',
     '90~jours ouvrés',
     '90~jours'),
    ('4.2.3.1',
     "lors du décrochage USD/JPY d'octobre~1998 par exemple, le yen s'était apprécié de plus de 15~\\% en moins de 48~heures.",
     "ainsi, en octobre~1998, le yen s'est brutalement apprécié face au dollar en quelques séances."),
    ('4.2.2.3',
     '=\\sqrt{5}\\approx 2.23$',
     '=\\sqrt{5}\\approx 2.24$'),
    ('4.2.2.3',
     '\\leq -2.23\\right',
     '\\leq -2.24\\right'),
    ('4.2.2.3',
     '\\leq -1\\right]\\right)\\approx 15~\\%',
     '\\leq -1\\right]\\right)\\approx 16~\\%'),
    ('4.2.2.3',
     '&=\\frac{0{.}12^2 - (-0{.}0096)}{0{.}20^2 + 0{.}12^2 - 2\\times(-0{.}0096)}{(0.10-0.06)^2}\\times',
     '&=\\frac{0{.}20^2 + 0{.}12^2 - 2\\times(-0{.}0096)}{(0.10-0.06)^2}\\times'),
    ('4.2.2.3',
     "Aucun portefeuille ne peut toutefois se situer {au-dessus} de la CML sans générer une opportunité d'arbitrage, ce qui",
     'Par construction du portefeuille tangent, aucun portefeuille ne peut en revanche se situer {au-dessus} de la CML, ce qui'),
    ('4.2.2.3',
     "c'est le seul point où la variance est strictement inférieure à celle de chaque actif pris isolément",
     "c'est le point où la variance est la plus faible, inférieure à celle de chaque actif pris isolément"),
    ('4.3.2.1',
     "pour avoir le droit d'acheter un tel contrat",
     'pour avoir le droit de vendre un tel contrat'),
    ('4.3.2.1',
     "En pratique, à quel prix \\emph{spot} pour l'once d'argent survient l'appel de marge?",
     "En pratique, à quel prix \\emph{future} de l'once d'argent survient l'appel de marge?"),
    ('4.3.2.1',
     "dès que l'once d'argent dépassera 17.40~dollars sur le marché \\emph{spot},",
     "dès que le prix \\emph{future} dépassera 17.40~dollars l'once, soit une hausse de 0.20~dollar,"),
    ('4.3.1.3',
     'tandis que le {gain est illimité} au-delà des points morts.',
     'tandis que le {gain est illimité} à la hausse et peut atteindre 82~euros à la baisse, si le cours tombe à zéro.'),
    ('4.3.1.3',
     'est {théoriquement illimité} dans les deux directions au-delà des points morts,',
     'est {théoriquement illimité} à la hausse et très élevé à la baisse,'),
    ('2.3.1.3',
     "elle est strictement convexe et s'annule en dérivée pour",
     "elle est strictement convexe et sa dérivée s'annule pour"),
    ('2.1.3.3',
     'Plusieurs facteurs favorisant le recours à la fraude fiscale ont été identifiés par \\cite{Boulenguer2022}. Le premier est la \\textbf{taille}, mesurée',
     "Deux facteurs favorisent le recours à l'optimisation, voire à la fraude fiscales. À partir des prix d'exportation des entreprises françaises, \\cite{Davies2018} montrent que l'évitement fiscal par les prix de transfert coûte environ 1~\\%{} de l'impôt sur les sociétés, et que l'essentiel de cette perte provient des exportations de 450 entreprises vers dix paradis fiscaux. Le premier facteur est la \\textbf{taille}, mesurée"),
    ('2.1.3.3',
     'Le deuxième critère est le \\textbf{degré d’internationalisation}',
     'Le second est le \\textbf{degré d’internationalisation}'),
    ('2.1.3.3',
     '\\cite{Boulenguer2022} constate que les échanges intra-groupes, c’est-à-dire entre filiales d’un même groupe, représentent une part toujours plus importante du commerce international depuis les années 1970.',
     "Les échanges intra-groupes, c’est-à-dire entre entités d’un même groupe, représentent une part considérable du commerce international: \\cite{LanzMiroudot2011} l'estiment, pour les États-Unis en 2009, à 48~\\%{} des importations et à 30~\\%{} des exportations de biens."),
    ('2.1.3.3',
     "d'après \\cite{Boulenguer2022}}",
     "d'après \\cite{Kleinbard2011}}"),
    ('2.1.3.3',
     "et \\cite{Boulenguer2022} montre que la taille et le degré d'internationalisation favorisent l'optimisation et la fraude fiscales par le transfert des bénéfices vers des filiales situées dans des pays à fiscalité avantageuse.",
     "et \\cite{Davies2018} montrent que l'évitement fiscal qui en résulte se concentre sur quelques centaines d'entreprises et une dizaine de paradis fiscaux."),
    ('4.4.3.2',
     "Si, comme l'explique \\cite{Boulenguer2022}, il n’existe aucun test",
     "S'il n’existe aucun test"),
    ('4.4.3.2',
     'Toutefois, comme le précise \\cite{Boulenguer2022}, il a fallu attendre décembre 2018 et le G20 de Buenos Aires pour que la nécessité de réglementer les crypto-actifs soit formulée pour la première fois, notamment pour lutter contre le blanchiment d’argent et le financement du terrorisme, conformément aux normes du GAFI, et d’autres mesures ont été envisagées si nécessaire.',
     "Il a toutefois fallu attendre le sommet de Buenos Aires, le 1\\up{er}~décembre~2018, pour que le \\cite{G202018BuenosAires} s'engage à réglementer les crypto-actifs afin de lutter contre le blanchiment d’argent et le financement du terrorisme, conformément aux normes du GAFI, et à envisager d'autres mesures si nécessaire."),
    ('4.4.3.2',
     'En effet, comme le précise \\cite{Boulenguer2022}, les plateformes décentralisées',
     'En effet, les plateformes décentralisées'),
    ('4.4.3.3',
     "Comme l'indique \\cite{Boulenguer2022}, Visa s’est associée à Binance en 2021 pour proposer une carte bancaire qui permet de dépenser directement ses cryptomonnaies disponibles sur Binance, la \\og Binance Card\\fg.",
     "Visa s'était associée à Binance pour proposer une carte bancaire permettant de dépenser directement les cryptomonnaies détenues sur la plateforme, la \\og Binance Card\\fg."),
    ('4.4.3.3',
     'La pression réglementaire face aux risques de blanchiments a toutefois poussé Visa à abandonner au 20~décembre~2023 la Binance Card pour les clients européens de la plateforme.',
     "Selon \\cite{Cointelegraph2023Binance}, la carte a toutefois cessé de fonctionner dans l'Espace économique européen le 20~décembre~2023, la plateforme ayant perdu l'établissement qui l'émettait, alors que la pression réglementaire s'accentuait."),
    ('5.1.2.2',
     "la création de valeur, comme l'analyse \\cite{Boulenguer2022}.",
     "la création de valeur, comme l'expose l'\\cite{OCDE2016Expose}."),
    ('5.1.1.2',
     'gagnant en particulier du terrain dans le Tiers monde selon \\cite{Hossen2016}:',
     'gagnant en particulier du terrain dans le Tiers monde:'),
]


def appliquer(arbres):
    """Applique les corrections aux arbres du cours ; renvoie la liste des corrections sans occurrence."""
    pages = {p['id']: p for ch in arbres for se in ch['sections'] for su in se['sous'] for p in su['pages']}
    manquantes = []
    for pid, avant, apres in F:
        p = pages[pid]
        n = p['intro'].count(avant)
        p['intro'] = p['intro'].replace(avant, apres)
        for k, x in enumerate(p['parties']):
            c = x[1].count(avant)
            if c:
                n += c
                p['parties'][k] = type(x)([x[0], x[1].replace(avant, apres), *x[2:]])
        if not n:
            manquantes.append((pid, avant))
    return manquantes

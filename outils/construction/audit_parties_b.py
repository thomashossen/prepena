"""Audit de couverture, lot 3 (17 décembre 2026) : parties ajoutées aux pages existantes, seconde série
(propositions nos 24 à 29, 32 à 34, 36 et 37). Références dans corrections_bib.NOUVELLES (bloc « audit de couverture, lot 3 »)."""

# =============================================================================================
# 24. 5.1.2.1 Répartition et accumulation : Kalecki, Kaldor, Pasinetti
# =============================================================================================

P5121_POSTKEYNESIENS = r"""La théorie néoclassique explique la répartition par la productivité marginale des facteurs. Les économistes de Cambridge et Michał Kalecki ont proposé une autre explication, dans laquelle la répartition dépend du pouvoir de marché des entreprises et des comportements d'investissement et d'épargne. Chez \cite{Kalecki1971}, les entreprises fixent leurs prix en appliquant une marge à leurs coûts directs, et le \textbf{degré de monopole}, que traduit le niveau de cette marge, détermine la part des salaires. Chez \cite{Kaldor1956}, c'est l'investissement qui commande les profits: parce que les capitalistes épargnent une plus forte part de leurs revenus que les salariés, la répartition s'ajuste pour que l'épargne égale l'investissement décidé. \cite{Pasinetti1962} en tire une relation entre le taux de profit et le taux de croissance qui ne dépend que de l'épargne des capitalistes. La proposition suivante réunit ces trois résultats.

\begin{proposition}[Répartition post-keynésienne]
\begin{enumerate}
\item Si les entreprises fixent leur prix en appliquant un coefficient de marge $k>1$ à leur coût unitaire direct, somme du coût salarial $u_w$ et du coût des consommations intermédiaires $u_m$, et si $j=u_m/u_w$, la part des salaires dans la valeur ajoutée vaut $\omega=\dfrac{1}{1+(k-1)(1+j)}$;
\item Dans une économie fermée sans État, si les salariés épargnent une fraction $s_w$ de leurs revenus et les capitalistes une fraction $s_p>s_w$ de leurs profits, l'égalité de l'épargne et de l'investissement $I$ impose $\dfrac{P}{Y}=\dfrac{I/Y-s_w}{s_p-s_w}$, où $P$ désigne les profits et $Y$ le revenu;
\item Si l'économie croît au taux $g$ en régime permanent, si les salariés qui épargnent reçoivent sur leur patrimoine le même taux de rendement $r$ que les capitalistes et si les deux catégories détiennent une part constante et positive du capital, le taux de profit vaut $r=g/s_p$, indépendamment de $s_w$.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Le prix vaut $p=k(u_w+u_m)$ et la valeur ajoutée par unité $p-u_m=ku_w+(k-1)u_m$; la part des salaires est donc $\omega=u_w/[ku_w+(k-1)u_m]=1/[k+(k-1)j]=1/[1+(k-1)(1+j)]$.
2. L'épargne vaut $S=s_w(Y-P)+s_pP=s_wY+(s_p-s_w)P$; l'égalité $S=I$ donne $P/Y=(I/Y-s_w)/(s_p-s_w)$.
3. Les capitalistes ne reçoivent que des profits, $rK_c$, où $K_c$ est le capital qu'ils détiennent, et en épargnent la fraction $s_p$; leur capital croît donc au taux $s_pr$. Si leur part du capital reste constante, ce taux égale le taux de croissance de l'économie, d'où $s_pr=g$, soit $r=g/s_p$; l'épargne des salariés détermine leur part du capital, mais non le taux de profit.
\end{proof}

\noindent Avec un coefficient de marge de 1.25 et des consommations intermédiaires égales au coût salarial ($j=1$), la part des salaires vaut $1/(1+0.25\times2)=2/3$: une hausse du degré de monopole ou du prix des consommations intermédiaires, à marge inchangée, la réduit. Avec un taux d'épargne de 40~\%{} sur les profits et de 5~\%{} sur les salaires, un taux d'investissement de 20~\%{} implique une part des profits de $(0.20-0.05)/0.35\approx43~\%$; un investissement plus élevé accroît la part des profits, ce que résume la formule prêtée à Kalecki selon laquelle les capitalistes gagnent ce qu'ils dépensent. Avec une croissance de 3~\%, enfin, le théorème de Pasinetti donne un taux de profit de 7.5~\%: tant que les capitalistes n'épargnent pas la totalité de leurs profits, le taux de profit dépasse le taux de croissance, ce qui rejoint l'inégalité $r>g$ discutée plus haut à propos du capital au vingt-et-unième siècle. \cite{SamuelsonModigliani1966} ont montré que ce résultat suppose que les capitalistes subsistent en régime permanent: si les salariés épargnent assez, ils finissent par détenir tout le capital, et le rapport du capital au produit est alors fixé par leur seul taux d'épargne, conformément à la théorie néoclassique."""

RET_5121 = r"""Les théories post-keynésiennes font dépendre la répartition du pouvoir de marché et de l'investissement: chez \cite{Kalecki1971}, la part des salaires vaut $1/[1+(k-1)(1+j)]$; chez \cite{Kaldor1956}, la part des profits vaut $(I/Y-s_w)/(s_p-s_w)$; chez \cite{Pasinetti1962}, le taux de profit égale $g/s_p$, résultat que \cite{SamuelsonModigliani1966} limitent au cas où les capitalistes subsistent en régime permanent."""

# =============================================================================================
# 25. 5.4.1.1 Le brevet
# =============================================================================================

P5411_BREVET = r"""L'innovation produit une information, bien non rival dont l'inventeur peine à s'approprier le rendement: \cite{Arrow1962} en concluait que le marché sous-investit dans la recherche. Le \textbf{brevet} répond à ce problème en conférant à l'inventeur un monopole temporaire d'exploitation en contrepartie de la publication de son invention: en France, ce monopole dure au plus vingt ans, sous réserve du paiement des annuités, selon l'\cite{INPIMonopole}. Le monopole incite à innover, mais il crée pendant sa durée une perte sèche, puisque l'invention est vendue au-dessus de son coût marginal. \cite{Nordhaus1969} a formalisé cet arbitrage et montré que la durée optimale de protection est finie. La proposition suivante en donne une version simplifiée.

\begin{proposition}[Durée optimale d'un brevet]
Une innovation coûte $R$. Une fois en concurrence, elle procure à la collectivité un surplus de flux $W$ par unité de temps; pendant la protection, d'une durée $T$, l'innovateur perçoit un profit de flux $\pi$ et la collectivité subit une perte sèche de flux $D$. Le taux d'actualisation est $r>0$. Alors:
\begin{enumerate}
\item L'innovateur n'investit que si $\pi\,(1-e^{-rT})/r\geq R$; il existe une durée qui l'y incite si et seulement si $\pi>rR$, et la plus courte est $T^*=-\dfrac{1}{r}\ln\Bigl(1-\dfrac{rR}{\pi}\Bigr)$;
\item Parmi les durées qui suscitent l'innovation, le bien-être social $\dfrac{W}{r}-D\,\dfrac{1-e^{-rT}}{r}-R$ décroît avec $T$: la durée optimale est $T^*$;
\item À cette durée, le bien-être vaut $\dfrac{W}{r}-R\Bigl(1+\dfrac{D}{\pi}\Bigr)$, et l'innovation mérite d'être protégée si et seulement si cette quantité est positive.
\end{enumerate}
\end{proposition}
\begin{proof}
Commençons par la décision de l'innovateur. Pendant la protection, il perçoit le profit de flux $\pi$; la valeur actualisée de ces profits sur la durée $T$ s'obtient en intégrant:
$$\int_0^T\pi\,e^{-rt}\,\mathrm{d}t=\pi\left[-\frac{e^{-rt}}{r}\right]_0^T=\frac{\pi\,(1-e^{-rT})}{r}$$
L'innovateur n'investit que si cette valeur couvre le coût $R$. Elle croît avec $T$, puisque $e^{-rT}$ décroît, et tend vers $\frac{\pi}{r}$ lorsque $T$ tend vers l'infini, sans jamais l'atteindre. Il existe donc une durée qui incite à innover si et seulement si $\frac{\pi}{r}>R$, c'est-à-dire $\pi>rR$. La plus courte de ces durées est celle pour laquelle la valeur des profits est exactement égale au coût: $1-e^{-rT^*}=\frac{rR}{\pi}$, soit $e^{-rT^*}=1-\frac{rR}{\pi}$, et en prenant le logarithme, $T^*=-\frac{1}{r}\ln\bigl(1-\frac{rR}{\pi}\bigr)$, positive puisque le logarithme d'un nombre compris entre 0 et 1 est négatif.

Passons au bien-être social. Une fois l'innovation réalisée, la collectivité en retire le surplus $W$ par unité de temps, soit $\frac{W}{r}$ en valeur actualisée; elle subit la perte sèche $D$ pendant la protection, soit $\frac{D(1-e^{-rT})}{r}$ par le même calcul que ci-dessus, et l'innovation coûte $R$. Le bien-être vaut donc $\frac{W}{r}-\frac{D(1-e^{-rT})}{r}-R$, et sa dérivée par rapport à $T$, $-De^{-rT}$, est strictement négative: chaque année de protection supplémentaire prolonge la perte sèche sans rien apporter de plus, dès lors que l'innovation est de toute façon réalisée. Parmi les durées qui suscitent l'innovation, le bien-être est donc maximal à la plus courte, $T^*$.

À cette durée, on a $1-e^{-rT^*}=\frac{rR}{\pi}$; en remplaçant dans l'expression du bien-être, le terme de perte sèche vaut $\frac{D}{r}\times\frac{rR}{\pi}=\frac{DR}{\pi}$, d'où un bien-être égal à $\frac{W}{r}-R\bigl(1+\frac{D}{\pi}\bigr)$. L'innovation mérite d'être protégée si cette quantité est positive: le surplus qu'elle apporte doit couvrir son coût, majoré de la perte sèche qu'entraîne la protection nécessaire pour la financer.
\end{proof}

\noindent Pour une innovation qui coûte 100, rapporte un profit de 10 par an et avec un taux d'actualisation de 5~\%, la durée minimale est $-20\ln(1-0.5)\approx13.9$ ans; si le profit atteint 20 par an, elle tombe à $-20\ln0.75\approx5.8$ ans; s'il n'est que de 5, aucune durée finie ne suffit. Une durée uniforme est donc trop longue pour les innovations très rentables et trop courte pour les plus coûteuses, ce qui justifie des aménagements sectoriels comme les certificats complémentaires de protection des médicaments, et le choix de l'étendue de la protection autant que de sa durée.

La demande de brevets mesure l'effort d'innovation. L'\cite{EPO2026Dashboard} a reçu en 2025 un nombre record de 201~974 demandes de brevet. Selon l'\cite{INPI2026OEB}, la France en est le deuxième pays d'origine en Europe, avec 10~932 demandes, et le sixième dans le monde; les transports en sont le principal domaine, Valeo, le groupe Safran et le CEA les principaux demandeurs, et les innovateurs français ont choisi le brevet unitaire pour près d'un tiers de leurs brevets délivrés en 2025. À l'échelle nationale, l'\cite{INPI2026Palmares} a enregistré 16~807 demandes de brevet en 2025, en hausse de 8.7~\%."""

RET_5411 = r"""Le brevet confère un monopole d'au plus vingt ans selon l'\cite{INPIMonopole}; dans le modèle inspiré de \cite{Nordhaus1969}, la durée optimale est la plus courte qui suscite l'innovation, $T^*=-\ln(1-rR/\pi)/r$, car chaque année supplémentaire n'ajoute qu'une perte sèche. L'\cite{EPO2026Dashboard} a reçu un record de 201~974 demandes en 2025, dont 10~932 d'origine française selon l'\cite{INPI2026OEB}."""

# =============================================================================================
# 26. 1.2.1.2 L'école post-keynésienne
# =============================================================================================

P1212_POSTKEYNESIENS = r"""À côté de la synthèse néoclassique puis de la nouvelle économie keynésienne, une autre lignée revendique l'héritage de Keynes en refusant de le réduire à un modèle d'équilibre avec rigidités: l'\textbf{école post-keynésienne}. Formée à Cambridge autour de Joan Robinson, de Nicholas Kaldor et de Piero Sraffa, et nourrie des travaux de Michał Kalecki, elle s'est ensuite développée aux États-Unis et en Europe; \cite{Lavoie2004} en propose une présentation d'ensemble. Elle repose sur quatre propositions.

La première est l'\textbf{incertitude radicale}: l'avenir n'est pas probabilisable, si bien que les décisions d'investissement reposent sur des conventions fragiles et que la monnaie, réserve de valeur face à l'inconnu, n'est jamais neutre, comme y insiste \cite{Davidson1983}. La deuxième est le \textbf{principe de la demande effective} étendu au long terme: la croissance n'est pas déterminée par l'offre seule, et la répartition des revenus, analysée dans les modèles de \cite{Robinson1956}, de \cite{Kaldor1956} et de \cite{Kalecki1971} présentés au cinquième chapitre, influence la demande et l'accumulation. La troisième est la \textbf{monnaie endogène}: les banques accordent des crédits qui créent des dépôts, puis se refinancent auprès de la banque centrale au taux qu'elle fixe, si bien que la masse monétaire résulte de la demande de crédit au lieu d'être contrôlée par la banque centrale. \cite{Moore1988} a donné à cette thèse sa forme \og horizontaliste\fg{}, et les économistes de la Banque d'Angleterre \cite{McLeayRadiaThomas2014} en ont reconnu l'essentiel en décrivant la création monétaire par le crédit bancaire. La quatrième est l'\textbf{instabilité financière}: \cite{Minsky1986} montre que les périodes de stabilité encouragent un endettement croissant, qui fait passer les emprunteurs de positions couvertes à des positions spéculatives, puis à des positions où la dette ne peut être servie qu'en empruntant davantage, préparant la crise analysée au cinquième chapitre.

L'école a aussi mené la critique de la théorie néoclassique du capital. \cite{Sraffa1960} montre que la valeur du capital dépend de la répartition qu'elle est censée expliquer, et la controverse des deux Cambridge a établi qu'une technique abandonnée quand le taux d'intérêt baisse peut redevenir la plus rentable quand il baisse davantage: \cite{Samuelson1966} en a reconnu la validité, ce qui ruine la relation monotone entre l'intensité capitalistique et le taux d'intérêt sur laquelle reposait la fonction de production agrégée. L'influence de l'école reste limitée dans l'enseignement dominant, mais ses thèmes, de l'endogénéité de la monnaie à l'instabilité financière, ont regagné du terrain après la crise de 2008."""

RET_1212 = r"""L'école post-keynésienne, présentée par \cite{Lavoie2004}, insiste sur l'incertitude radicale avec \cite{Davidson1983}, la demande effective à long terme, la monnaie endogène créée par le crédit, que décrit \cite{Moore1988} et qu'admettent \cite{McLeayRadiaThomas2014}, et l'instabilité financière de \cite{Minsky1986}; elle a mené, avec \cite{Sraffa1960}, la critique de la théorie du capital, dont \cite{Samuelson1966} a reconnu la portée."""

# =============================================================================================
# 27. 6.4.2.2 Planification, contrainte budgétaire molle et transition
# =============================================================================================

P6422_TRANSITION = r"""Les stratégies d'industrialisation présentées plus haut ont souvent pris la forme d'une planification centrale. Son échec dans les économies socialistes tient moins à l'ampleur des calculs qu'elle exige qu'aux incitations qu'elle crée. \cite{Kornai1992} a montré que les entreprises d'État y vivent sous une \myind{contrainte budgétaire molle}: assurées que l'État couvrira leurs pertes, elles n'ont guère de raison de maîtriser leurs coûts, et l'économie devient une économie de pénurie. \cite{DewatripontMaskin1995} ont donné à cette idée un fondement rigoureux: la contrainte est molle parce que le financeur ne peut s'engager à ne pas refinancer un projet dans lequel il a déjà investi.

\begin{proposition}[Contrainte budgétaire molle]
Un financeur avance une unité à des projets dont il ne connaît pas la qualité. Une proportion $\alpha$ de projets sont bons et rapportent $R_g>1$ au bout d'une période; les autres ne rapportent rien au bout d'une période mais, refinancés d'une unité supplémentaire, rapportent $R_b$ au bout de deux. L'entrepreneur d'un mauvais projet retire un avantage privé $E>0$ si son projet est mené à terme et subit un coût $e>0$ s'il est arrêté; il ne présente son projet que s'il en attend un gain positif. On suppose $1<R_b<2$. Alors:
\begin{enumerate}
\item Un financeur qui dispose des fonds nécessaires refinance les mauvais projets, puisque, la première unité étant dépensée, le refinancement rapporte $R_b-1>0$; anticipant ce refinancement, les entrepreneurs des mauvais projets les présentent;
\item Ces projets ont pourtant une valeur actualisée nette négative, $R_b-2<0$: la contrainte budgétaire molle détruit $(1-\alpha)(2-R_b)$ par projet financé;
\item Un financeur qui ne peut pas refinancer, faute de fonds ou parce que le crédit est décentralisé entre de nombreux prêteurs, rend la menace d'arrêt crédible: les entrepreneurs des mauvais projets ne les présentent plus, et seuls les bons projets sont financés.
\end{enumerate}
\end{proposition}
\begin{proof}
On raisonne à rebours. Après la première période, l'unité initialement avancée est perdue quelle que soit la décision; refinancer coûte 1 et rapporte $R_b$, et le financeur refinance donc dès que $R_b>1$. Anticipant le refinancement, l'entrepreneur d'un mauvais projet obtient $E>0$ en le présentant et le présente. Au total, un mauvais projet coûte 2 et rapporte $R_b<2$: chaque mauvais projet financé détruit $2-R_b$, soit $(1-\alpha)(2-R_b)$ par projet en moyenne. Si le financeur ne peut pas refinancer, un mauvais projet est arrêté après une période et son entrepreneur subit $-e<0$: il ne le présente pas, et seuls les bons projets, de valeur nette $R_g-1>0$, sont financés.
\end{proof}

\noindent Avec $\alpha=0.6$, $R_g=1.5$ et $R_b=1.4$, cent projets présentés sous contrainte molle rapportent au total $60\times0.5-40\times0.6=6$, contre $60\times0.5=30$ sous contrainte dure, puisque les quarante mauvais projets ne sont plus présentés. Le résultat explique pourquoi la discipline financière exige que le financeur se lie les mains: décentralisation du crédit, indépendance des banques, interdiction des aides d'État au sauvetage, crédibilité des procédures de faillite. Les auteurs soulignent la contrepartie: la décentralisation peut conduire à arrêter trop tôt des projets de long terme.

La transition vers l'économie de marché a mis ces enseignements à l'épreuve. Dans les économies d'Europe centrale et orientale, des pays baltes, de la Russie et des autres pays de l'ancienne Union soviétique, la production a baissé de plus de 40~\%{} en moyenne avant de repartir, selon \cite{Fischer2001}, qui note que la plupart de ces économies avaient retrouvé une relative stabilité des prix au milieu des années 1990 grâce à des programmes soutenus par le FMI. Le débat a opposé la \og thérapie de choc\fg{}, libéralisation et privatisation rapides, au gradualisme, que défend \cite{Roland2000} en soulignant les contraintes politiques des réformes et l'intérêt de les séquencer. La Chine en offre l'illustration la plus frappante: depuis le début de la réforme et de l'ouverture en 1978, sa croissance a dépassé 9~\%{} par an en moyenne et près de 800 millions de personnes sont sorties de l'extrême pauvreté, selon la \cite{BanqueMondialeChine}, au terme d'une transition graduelle qui a longtemps maintenu le plan à côté du marché."""

RET_6422 = r"""Selon \cite{DewatripontMaskin1995}, la contrainte budgétaire molle décrite par \cite{Kornai1992} vient de ce qu'un financeur ne peut s'engager à ne pas refinancer un projet engagé ($R_b>1$) alors qu'il a une valeur nette négative ($R_b<2$); la décentralisation du crédit rend la menace d'arrêt crédible. La transition a fait chuter la production de plus de 40~\%{} en moyenne selon \cite{Fischer2001}, tandis que la Chine, gradualiste, a crû de plus de 9~\%{} par an depuis 1978 selon la \cite{BanqueMondialeChine}."""

# =============================================================================================
# 28. 6.3.1.2 L'approche de portefeuille
# =============================================================================================

P6312_PORTEFEUILLE = r"""La parité des taux d'intérêt non couverte suppose que les titres libellés en monnaies différentes sont de parfaits substituts. L'\textbf{approche de portefeuille}, développée notamment par \cite{Kouri1976}, abandonne cette hypothèse: des investisseurs averses au risque n'acceptent de détenir davantage d'actifs en devises que contre une prime de risque, si bien que le taux de change dépend aussi des quantités relatives d'actifs à détenir.

\begin{proposition}[Prime de risque de change et offre relative d'actifs]
Un investisseur répartit sa richesse entre un titre national, de rendement certain $i$, et un titre étranger, de rendement $i^*+\Delta s$, où $\Delta s$ est la dépréciation de la monnaie nationale, d'espérance $\mathbb{E}[\Delta s]$ et de variance $\sigma^2$. Il choisit la part $x$ placée en titres étrangers en maximisant $\mathbb{E}[R]-\frac{\gamma}{2}\mathrm{Var}[R]$, où $R$ est le rendement de son portefeuille et $\gamma>0$ son aversion au risque. Alors:
\begin{enumerate}
\item Sa demande de titres étrangers est $x=\dfrac{i^*+\mathbb{E}[\Delta s]-i}{\gamma\sigma^2}$;
\item Si $\bar{x}$ est la part des titres étrangers que les investisseurs doivent détenir à l'équilibre, le rendement excédentaire attendu des titres étrangers, ou prime de risque, vaut $i^*+\mathbb{E}[\Delta s]-i=\gamma\sigma^2\bar{x}$; la parité non couverte n'est vérifiée que si $\gamma\sigma^2\bar{x}=0$;
\item Une vente stérilisée de titres étrangers par la banque centrale, qui accroît $\bar{x}$ sans modifier la masse monétaire, élève la prime et, à taux d'intérêt et taux de change anticipé donnés, apprécie la monnaie nationale.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Commençons par le rendement du portefeuille. L'investisseur place la part $1-x$ de sa richesse en titres nationaux, au rendement $i$, et la part $x$ en titres étrangers, au rendement $i^*+\Delta s$; le rendement total vaut donc $R=(1-x)\,i+x\,(i^*+\Delta s)=i+x\,(i^*+\Delta s-i)$. Seule la dépréciation $\Delta s$ est aléatoire, si bien que l'espérance et la variance de $R$ valent:
$$\mathbb E[R]=i+x\left(i^*+\mathbb E[\Delta s]-i\right)\qquad\text{et}\qquad\mathrm{Var}[R]=x^2\sigma^2$$
L'investisseur maximise $\mathbb E[R]-\frac{\gamma}{2}\mathrm{Var}[R]=i+x\left(i^*+\mathbb E[\Delta s]-i\right)-\frac{\gamma}{2}x^2\sigma^2$, fonction concave de $x$. Sa dérivée, $i^*+\mathbb E[\Delta s]-i-\gamma\sigma^2x$, s'annule pour la part annoncée: l'investisseur détient d'autant plus de titres étrangers que leur rendement excédentaire attendu est élevé, et d'autant moins qu'il est averse au risque et que le change est volatil.

2. À l'équilibre, les investisseurs doivent détenir l'offre de titres étrangers qui leur revient, soit la part $\bar x$. En écrivant $x=\bar x$ dans la demande et en multipliant par $\gamma\sigma^2$, on obtient la prime de risque, $i^*+\mathbb E[\Delta s]-i=\gamma\sigma^2\bar x$. La parité non couverte, qui égalise les rendements attendus, ne vaut donc que si ce produit est nul: si les investisseurs sont neutres au risque, si le change est certain, ou si la position nette en devises à détenir est nulle.

3. Une vente stérilisée de titres étrangers par la banque centrale accroît la quantité de ces titres que les investisseurs privés doivent détenir, donc $\bar x$, sans modifier la masse monétaire ni, par conséquent, le taux d'intérêt national. Pour que les investisseurs acceptent de détenir davantage de titres étrangers, la prime $\gamma\sigma^2\bar x$ doit augmenter. Or, en notant $s_t$ le logarithme du prix de la devise et $s^e_{t+1}$ son anticipation, $\mathbb E[\Delta s]=s^e_{t+1}-s_t$: à $i$, $i^*$ et $s^e_{t+1}$ donnés, la hausse requise de $\mathbb E[\Delta s]$ passe par une baisse de $s_t$. La devise devient moins chère, c'est-à-dire que la monnaie nationale s'apprécie.
\end{proof}

\noindent Avec une aversion au risque $\gamma=5$, une volatilité annuelle du change de 10~\%{} et des titres étrangers représentant 30~\%{} des portefeuilles, la prime atteint $5\times0.01\times0.3=1.5$ point; une vente stérilisée de devises portant cette part à 35~\%{} l'élève à 1.75 point et apprécie la monnaie nationale d'environ 0.25~\%. L'effet est modeste, ce qui explique que l'efficacité de l'\myind{intervention stérilisée} ait longtemps été contestée. \cite{DominguezFrankel1993} ont montré qu'elles agissent à la fois par ce canal de portefeuille et par le signal qu'elles envoient sur la politique future. Sur des données quotidiennes de 33 pays de 1995 à 2011, \cite{FratzscherEtAl2019} concluent que l'intervention est un instrument largement utilisé et efficace, avec un taux de succès supérieur à 80~\%{} selon certains critères, notamment pour lisser l'évolution du change, mais que déplacer le niveau du change en régime de flottement exige des montants importants, une intervention rendue publique et appuyée par la communication."""

RET_6312 = r"""Dans l'approche de portefeuille de \cite{Kouri1976}, la prime de risque de change vaut $\gamma\sigma^2\bar{x}$ et croît avec l'offre relative d'actifs en devises, si bien qu'une intervention stérilisée agit sur le change; \cite{FratzscherEtAl2019} trouvent sur 33 pays un taux de succès supérieur à 80~\%{} selon certains critères, surtout pour lisser le change."""

# =============================================================================================
# 29 et 37. 6.3.3.3 Monnaies de réserve secondaires et institutions internationales
# =============================================================================================

P6333_SECONDAIRES = r"""Au-delà du dollar et de l'euro, quelques monnaies jouent un rôle international secondaire mais réel. Selon le \cite{FMI2026COFER}, les réserves de change mondiales atteignaient 13~220 milliards de dollars au deuxième trimestre 2026; le dollar en représentait 56.70~\%, l'euro 20.60~\%, le yen 4.96~\%{} et le renminbi 2.11~\%, tandis que les parts de la livre sterling et du franc suisse progressaient de 0.16 et 0.03 point. Sur le marché des changes, où chaque transaction fait intervenir deux monnaies, de sorte que les parts s'additionnent à 200~\%, la \cite{BRI2025Triennale} évalue le volume quotidien à 9~600 milliards de dollars en avril 2025, en hausse de 28~\%{} par rapport à 2022: le dollar intervient dans 89~\%{} des transactions, l'euro dans 28.9~\%{} et le yen dans 16.8~\%, selon le communiqué de la \cite{BRI2025Communique}; la part de la livre a reculé à 10.2~\%, contre 12.9~\%{} en 2022, tandis que celles du renminbi et du franc suisse progressaient à 8.5~\%{} et 6.4~\%.

Le \textbf{yen} doit son rôle à la taille de l'économie japonaise et à des taux d'intérêt longtemps proches de zéro, qui en ont fait la monnaie de financement privilégiée des opérations de portage, qui empruntent dans une monnaie à faible taux pour placer dans une monnaie à taux plus élevé. La Banque du Japon a mis fin le 19 mars 2024 à ses taux négatifs, en vigueur depuis 2016, selon \cite{Reuters2024BoJ}. Le yen est pourtant tombé fin juillet 2026 à près de 164 yens pour un dollar, son plus bas niveau depuis 1986, et Tokyo a présenté l'opération conjointe menée avec Washington comme la première intervention commune d'achat de yens depuis 1998, d'après \cite{Noovo2026Yen}; la déclaration publiée par le \cite{MOFJapon2026} l'a confirmée, et le dollar est revenu vers 157 yens, selon \cite{YamazakiKihara2026}. Le \cite{FMI2026COFER} attribue d'ailleurs le recul de la part du yen dans les réserves, de 5.43~\%{} au premier trimestre à 4.96~\%{} au deuxième, à des ventes actives.

Le \textbf{franc suisse} est recherché comme monnaie refuge, émise par un pays stable et une banque centrale crédible: sa demande augmente dans les crises, au risque d'une appréciation qui pénalise l'industrie exportatrice. Entre le 6 septembre 2011 et le 15 janvier 2015, le cours plancher de 1.20 franc pour un euro a été l'instrument central de la politique monétaire de la Banque nationale suisse, selon \cite{Zurbrugg2015}. Son abandon, annoncé le 15 janvier 2015 avec une baisse à $-0.75$~\%{} du taux d'intérêt appliqué aux avoirs en comptes de virement détenus à la banque centrale, comme l'indique la \cite{BNS2015Plancher}, a fait gagner au franc près de 30~\%{} face aux autres monnaies dans la journée, selon \cite{Swissinfo2015}, et chuter la bourse suisse de 8.67~\%, selon \cite{LeTemps2015}. L'épisode montre l'asymétrie de la défense d'un change: une banque centrale qui défend sa monnaie contre une dépréciation est limitée par ses réserves, tandis que celle qui la défend contre une appréciation peut créer sans limite la monnaie qu'elle vend, mais accumule des réserves en devises dont la valeur s'effondre si elle renonce, ce qui rend la menace de sortie toujours présente.

La \textbf{livre sterling}, monnaie internationale dominante jusqu'à la Première Guerre mondiale, a cédé la place au dollar au cours du vingtième siècle; elle conserve un rôle notable grâce à la place financière de Londres, mais son recul sur le marché des changes depuis 2022 confirme la lente érosion décrite plus haut."""

P6333_INSTITUTIONS = r"""Le FMI, institution centrale du système présentée plus haut, compte 191 membres, selon la \cite{Tresor2025FMI}, qui rappelle que la seizième révision générale des quotes-parts prévoit une hausse uniforme de 50~\%{} sans en modifier la répartition. Deux autres institutions complètent l'architecture. La \textbf{Banque des règlements internationaux}, fondée à Bâle le 17 mai 1930 pour régler les contentieux financiers issus de la Première Guerre mondiale, est la plus ancienne institution financière internationale, selon la \cite{BDF2020BRI}. Son capital est détenu par 63 banques centrales membres, d'après \cite{ViePubliqueBRI}; banque des banques centrales, elle accueille le Comité de Bâle sur le contrôle bancaire, qui élabore les normes prudentielles, et sert de lieu de concertation aux gouverneurs. Le \textbf{Conseil de stabilité financière} est né de la crise: lors du sommet de Londres du 2 avril 2009, le \cite{G202009Londres} a décidé d'élargir le Forum de stabilité financière, de lui donner un mandat plus large et de le rebaptiser Conseil de stabilité financière. Selon le \cite{CVCE2013CSF}, ce forum avait été institué en 1999 à l'initiative du G7, et le secrétariat du Conseil est hébergé par la Banque des règlements internationaux. Le système repose ainsi sur une division du travail: le FMI surveille les politiques et prête, la Banque des règlements internationaux coordonne les banques centrales et les régulateurs bancaires, et le Conseil de stabilité financière, mandaté par le G20, coordonne les réformes de la régulation financière."""

RET_6333 = r"""Au deuxième trimestre 2026, le dollar représentait 56.70~\%{} des réserves de change, l'euro 20.60~\%{} et le yen 4.96~\%{} selon le \cite{FMI2026COFER}; sur le marché des changes, la \cite{BRI2025Triennale} recense 9~600 milliards de dollars de transactions quotidiennes en avril 2025, la livre reculant à 10.2~\%{} et le franc suisse progressant à 6.4~\%. Le yen, monnaie de portage, a fait l'objet en 2026 d'une intervention conjointe nippo-américaine, la première intervention commune d'achat de yens depuis 1998 selon \cite{Noovo2026Yen}; l'abandon du cours plancher de 1.20 franc par euro le 15 janvier 2015, décrit par la \cite{BNS2015Plancher}, illustre l'asymétrie de la défense d'un change. La Banque des règlements internationaux, fondée en 1930 et détenue par 63 banques centrales selon \cite{ViePubliqueBRI}, et le Conseil de stabilité financière, créé par le \cite{G202009Londres} en 2009, complètent le FMI et ses 191 membres."""

# =============================================================================================
# 32. 2.3.2.1 Le contrôle légal des comptes
# =============================================================================================

P2321_CAC = r"""Les comptes ne valent que par la confiance qu'on leur accorde. La séparation de la propriété et de la direction crée un problème d'agence: les dirigeants, qui établissent les comptes, sont mieux informés que les actionnaires et les créanciers qui s'y fient. \cite{JensenMeckling1976} montrent que les coûts de surveillance supportés pour réduire ce problème font partie des coûts d'agence; le \textbf{contrôle légal des comptes} en est l'instrument principal. En France, il est confié au \myind{commissaire aux comptes}, qui certifie, en justifiant de ses appréciations, que les comptes annuels sont réguliers et sincères et donnent une image fidèle du résultat des opérations de l'exercice écoulé ainsi que de la situation financière et du patrimoine, aux termes du code de commerce publié par \cite{LegifranceL8239}. Il est nommé pour six exercices; dans les entités d'intérêt public, la durée totale de sa mission est plafonnée à dix ans, au terme desquels un nouveau mandat de six exercices suppose un appel d'offres, comme le précise la \cite{H2A2026FAQ}.

L'obligation de désigner un commissaire aux comptes dépend de la taille de l'entreprise. La loi PACTE de 2019 a aligné les seuils sur le niveau européen: une société doit en désigner un si elle dépasse deux des trois seuils suivants, 8 millions d'euros de chiffre d'affaires, 4 millions de total de bilan et 50 salariés; un décret du 28 février 2024 a porté les deux premiers à 10 et 5 millions d'euros pour les exercices ouverts à compter du 1\up{er}~janvier 2024, selon \cite{Legifiscal2024CAC}, qui précise que des seuils plus bas s'appliquent aux sociétés contrôlées au sein des petits groupes. Le relèvement de 2019 a libéré les petites entreprises d'une charge, au prix d'une moindre assurance pour leurs partenaires: l'arbitrage est celui de tout contrôle obligatoire, entre le coût de la certification et la valeur de l'information qu'elle garantit.

La profession est placée sous la supervision d'une autorité publique indépendante. Depuis le 1\up{er}~janvier 2024, la Haute autorité de l'audit a succédé au Haut conseil du commissariat aux comptes, en application de l'ordonnance du 6 décembre 2023 qui transpose la directive européenne sur la publication d'informations en matière de durabilité, selon la \cite{DAJ2023CSRD}; elle supervise aussi les professionnels qui certifient désormais ces informations. L'indépendance du certificateur, rémunéré par l'entité qu'il contrôle, reste la difficulté centrale: la limitation de la durée des mandats, l'interdiction de fournir certains services aux entités contrôlées et les contrôles de qualité menés par l'autorité de supervision cherchent à éviter que l'auditeur ne devienne le partenaire complaisant de la direction."""

RET_2321 = r"""Le commissaire aux comptes certifie que les comptes sont réguliers, sincères et donnent une image fidèle, selon le code de commerce publié par \cite{LegifranceL8239}; nommé pour six exercices, il doit être désigné au-delà de deux des trois seuils de 10 millions d'euros de chiffre d'affaires, 5 millions de bilan et 50 salariés depuis 2024 selon \cite{Legifiscal2024CAC}, et la Haute autorité de l'audit supervise la profession depuis le 1\up{er}~janvier 2024 selon la \cite{DAJ2023CSRD}. Le contrôle légal réduit les coûts d'agence décrits par \cite{JensenMeckling1976}."""

# =============================================================================================
# 33. 2.4.2.2 La politique sociale de l'entreprise
# =============================================================================================

P2422_SOCIALE = r"""La politique sociale de l'entreprise prolonge la politique de rémunération par des dispositifs largement encadrés par la loi. Le premier vise l'\textbf{égalité professionnelle}. Depuis 2019 pour les entreprises de plus de 250 salariés et depuis 2020 pour celles d'au moins 50 salariés, chaque entreprise doit calculer et publier chaque année, avant le 1\up{er}~mars, son index de l'égalité professionnelle entre les femmes et les hommes, noté sur 100, selon la \cite{DREETS2025Index}. En 2025, la note moyenne a atteint 88.5 sur 100, contre 88 les deux années précédentes, et 6~\%{} des entreprises ont obtenu moins de 75, contre 7~\%{} un an plus tôt, selon \cite{Tissot2025Index}. L'index sera profondément remanié: la directive européenne du 10 mai 2023 sur la transparence des rémunérations devait être transposée au plus tard le 7 juin 2026, et le projet de loi de transposition, présenté en Conseil des ministres le 10 septembre 2026, doit encore être examiné par le Parlement, selon le \cite{InfoGouv2026Transparence}.

Le second dispositif est le \textbf{partage de la valeur}. La participation, instituée par l'ordonnance du 17 août 1967 comme le rappelle l'\cite{AN2012Participation}, est obligatoire dans les entreprises qui emploient au moins 50 salariés, selon la \cite{ServicePublicParticipation}; sa formule légale, reprise par la \cite{BOFiPParticipation}, définit la réserve spéciale de participation:
\[ \mathrm{RSP}=\frac{1}{2}\,\bigl(B-5~\%\,C\bigr)\times\frac{S}{VA}, \]
où $B$ est le bénéfice net fiscal, $C$ les capitaux propres, $S$ les salaires et $VA$ la valeur ajoutée. Les salariés reçoivent ainsi la moitié du bénéfice qui excède une rémunération de 5~\%{} des capitaux propres, au prorata de la part des salaires dans la valeur ajoutée. Une entreprise qui dégage un bénéfice net de 2 millions d'euros avec 10 millions de capitaux propres, 6 millions de salaires et 9 millions de valeur ajoutée constitue une réserve de $\frac12(2-0.5)\times\frac69=0.5$ million d'euros. L'intéressement, facultatif, relie quant à lui une prime à des objectifs de résultats ou de performance fixés par accord.

Selon les données de la Dares publiées en juin 2026 et reprises par \cite{JDE2026Epargne}, 54~\%{} des salariés du secteur privé, soit 10.6 millions de personnes, étaient couverts en 2024 par au moins un dispositif d'épargne salariale, et les primes et abondements versés atteignaient 27.2 milliards d'euros bruts. D'après \cite{Meilleurtaux2026Epargne}, la participation a représenté 11.4 milliards d'euros pour 5.8 millions de bénéficiaires et l'intéressement 11.9 milliards pour 5.6 millions, soit une hausse de 2.7~\%{} sur un an. \cite{Weitzman1984} prêtait au partage du profit une vertu macroéconomique: une rémunération en partie indexée sur les résultats rend le coût du travail plus flexible et incite à maintenir l'emploi en récession. Le partage de la valeur répond aussi à un objectif de gestion: aligner l'intérêt des salariés sur celui de l'entreprise, au risque d'un effet d'aubaine lorsque les primes, exonérées de cotisations, se substituent à des hausses de salaire."""

RET_2422 = r"""L'index de l'égalité professionnelle, obligatoire à partir de 50 salariés, atteint en moyenne 88.5 sur 100 en 2025 selon \cite{Tissot2025Index}, et doit être refondu par la transposition de la directive de 2023, dont le projet de loi a été présenté le 10 septembre 2026 selon le \cite{InfoGouv2026Transparence}; la participation, obligatoire à partir de 50 salariés, obéit à la formule $\frac12(B-5~\%\,C)\,S/VA$ donnée par la \cite{BOFiPParticipation}, et l'épargne salariale couvrait 54~\%{} des salariés du privé en 2024 pour 27.2 milliards d'euros versés selon \cite{JDE2026Epargne}."""

# =============================================================================================
# 34. 5.3.3.2 De la planification indicative à la cohésion des territoires
# =============================================================================================

P5332_PLANIFICATION = r"""L'action territoriale de l'État s'inscrit dans une tradition de \myind{planification indicative} née après la guerre. Le Commissariat général du Plan, créé en 1946, a eu pour successeurs le Centre d'analyse stratégique de 2006 à 2013, France Stratégie de 2013 à 2025 et le Haut-commissariat au Plan de 2020 à 2025, selon la présentation du \cite{HCSPPresentation}; le décret du 23 mai 2025 publié par le \cite{HCSP2025Decret} a fusionné ces deux derniers organismes dans un Haut-commissariat à la stratégie et au plan, chargé d'animer et de coordonner les travaux de planification et de prospective conduits pour l'État, sous la direction de Clément Beaune, nommé en mars 2025 selon la \cite{BanqueTerritoires2025HCSP}. Le plan à la française n'a jamais été impératif: il fixait des objectifs, éclairait les anticipations et organisait la concertation entre l'État, les entreprises et les syndicats. Sa justification économique est la coordination des décisions d'investissement complémentaires, que formalise la proposition suivante.

\begin{proposition}[Planification indicative et coordination]
Deux entreprises décident simultanément d'investir ou non. Investir rapporte $a>0$ si l'autre investit aussi et $-b<0$ sinon; ne pas investir rapporte 0. Alors:
\begin{enumerate}
\item Le jeu admet deux équilibres en stratégies pures: les deux entreprises investissent, ou aucune n'investit; le premier procure à chacune un gain supérieur;
\item Une entreprise qui croit que l'autre investira avec la probabilité $q$ investit si et seulement si $q\geq\dfrac{b}{a+b}$;
\item Un plan indicatif crédible, qui porte la croyance commune au-dessus de ce seuil, sélectionne l'équilibre d'investissement sans contraindre aucune entreprise.
\end{enumerate}
\end{proposition}
\begin{proof}
1. Cherchons la meilleure réponse de chaque entreprise à la décision de l'autre. Si l'autre investit, investir rapporte $a>0$ et s'abstenir rapporte 0: investir est la meilleure réponse. Si l'autre n'investit pas, investir rapporte $-b<0$ et s'abstenir 0: s'abstenir est la meilleure réponse. Dans le profil où les deux investissent, chacune joue donc sa meilleure réponse à la décision de l'autre, et il en va de même dans le profil où aucune n'investit: ce sont deux équilibres de Nash. Le premier rapporte $a>0$ à chaque entreprise, le second 0.

2. Si une entreprise croit que l'autre investira avec la probabilité $q$, son gain espéré en investissant vaut:
$$q\,a+(1-q)(-b)=q(a+b)-b$$
tandis que s'abstenir lui rapporte 0 avec certitude. Elle investit donc si $q(a+b)-b\geq0$, c'est-à-dire, en divisant par $a+b>0$, si $q\geq\frac{b}{a+b}$.

3. Un plan indicatif crédible annonce que les deux entreprises investiront. S'il porte la croyance de chacune au-dessus du seuil $\frac{b}{a+b}$, chaque entreprise investit, d'après le point précédent, parce qu'elle anticipe que l'autre le fera; et, comme les deux investissent effectivement, l'anticipation se trouve confirmée. Le plan sélectionne ainsi l'équilibre d'investissement sans imposer aucune décision.
\end{proof}

\noindent La proposition reprend, à l'échelle d'un secteur ou d'un territoire, l'argument de la grande poussée de \cite{RosensteinRodan1943}, formalisé par \cite{MurphyShleiferVishny1989}: lorsque les investissements sont complémentaires, l'économie peut rester bloquée dans un équilibre bas faute de coordination, et l'État peut l'en faire sortir en annonçant et en finançant une stratégie d'ensemble. Le risque symétrique est celui d'un plan qui coordonne les anticipations sur un mauvais choix.

L'aménagement du territoire a hérité de cette méthode. Les contrats de plan État-région, créés par la loi du 29 juillet 1982 portant réforme de la planification, définissent les investissements structurants financés conjointement par l'État et les régions; la génération 2021-2027 a intégré 8.6 milliards d'euros de crédits du plan France relance, selon la \cite{DGCLContractualisations}. L'administration de mission chargée de l'aménagement, issue de la DATAR de 1963, a pris la forme d'un établissement public: l'Agence nationale de la cohésion des territoires, créée par la loi du 22 juillet 2019 publiée par \cite{Legifrance2019ANCT}, a été mise en place le 1\up{er}~janvier 2020, selon le \cite{Senat2022ANCT}. Elle conseille et accompagne les collectivités, pilote les programmes nationaux comme Territoires d'industrie ou Petites villes de demain, et porte les contrats de relance et de transition écologique. Le passage du plan à l'agence illustre le déplacement de l'action territoriale: l'État ne planifie plus la localisation des activités, il outille les projets locaux et contractualise leur financement."""

RET_5332 = r"""Le Commissariat général du Plan de 1946 a pour héritier le Haut-commissariat à la stratégie et au plan créé par le décret du 23 mai 2025 publié par le \cite{HCSP2025Decret}; la planification indicative coordonne des investissements complémentaires en portant la croyance commune au-delà du seuil $b/(a+b)$. Les contrats de plan État-région 2021-2027 ont intégré 8.6 milliards d'euros de France relance selon la \cite{DGCLContractualisations}, et l'Agence nationale de la cohésion des territoires, créée par la loi du 22 juillet 2019, fonctionne depuis le 1\up{er}~janvier 2020 selon le \cite{Senat2022ANCT}."""

# =============================================================================================
# 36. 4.1.1.2 Proposition de Baumol-Tobin
# =============================================================================================

PROP_4112_BAUMOL = r"""La proposition suivante établit ce résultat et ses conséquences.

\begin{proposition}[Demande de monnaie de transaction de Baumol-Tobin]
Un agent perçoit un revenu $Y$ au début de la période, qu'il dépense à un rythme constant jusqu'à la fin de celle-ci. Il le place en titres rapportant le taux $i$ et effectue $n$ retraits égaux de $Y/n$, chacun coûtant $b$. Alors:
\begin{enumerate}
\item Son encaisse moyenne vaut $Y/(2n)$ et son coût total $bn+iY/(2n)$;
\item Le nombre optimal de retraits est $n^*=\sqrt{\dfrac{iY}{2b}}$, et la demande de monnaie, égale à l'encaisse moyenne, vaut $M^d=\sqrt{\dfrac{bY}{2i}}$;
\item L'élasticité de la demande de monnaie au revenu vaut $1/2$ et son élasticité au taux d'intérêt $-1/2$; la vitesse de circulation $Y/M^d=\sqrt{2iY/b}$ croît avec le taux d'intérêt et avec le revenu.
\end{enumerate}
\end{proposition}
\begin{proof}
Décrivons d'abord l'encaisse de l'agent. À chaque retrait, il obtient $Y/n$ en monnaie, qu'il dépense à un rythme constant jusqu'au retrait suivant: entre deux retraits, son encaisse décroît donc linéairement de $Y/n$ à zéro. La moyenne d'une quantité qui décroît linéairement est la moyenne de ses valeurs extrêmes, si bien que l'encaisse moyenne vaut $\frac{Y}{2n}$ sur chaque intervalle, et donc sur toute la période.

Cette encaisse a un coût d'opportunité: placée en titres, elle rapporterait le taux $i$, si bien que la détenir coûte $\frac{iY}{2n}$. À ce coût s'ajoute celui des retraits, $bn$, d'où le coût total:
$$C(n)=bn+\frac{iY}{2n}$$
qui établit le premier point. Les deux termes varient en sens opposés: multiplier les retraits coûte plus en frais, mais réduit l'encaisse moyenne et donc les intérêts perdus.

Traitons $n$ comme une variable continue. La dérivée, $C'(n)=b-\frac{iY}{2n^2}$, s'annule lorsque $n^2=\frac{iY}{2b}$, c'est-à-dire en $n^*=\sqrt{\frac{iY}{2b}}$; la dérivée seconde, $\frac{iY}{n^3}$, étant positive, ce point est bien un minimum. La demande de monnaie est l'encaisse moyenne au nombre optimal de retraits:
$$M^d=\frac{Y}{2n^*}=\frac{Y}{2}\sqrt{\frac{2b}{iY}}=\sqrt{\frac{Y^2\times2b}{4\,iY}}=\sqrt{\frac{bY}{2i}}$$
ce qui établit le deuxième point.

Pour les élasticités, écrivons $\ln M^d=\frac{1}{2}\left(\ln b+\ln Y-\ln 2-\ln i\right)$: l'élasticité de $M^d$ à $Y$, qui est la dérivée de $\ln M^d$ par rapport à $\ln Y$, vaut $\frac{1}{2}$, et son élasticité à $i$ vaut $-\frac{1}{2}$. Enfin, la vitesse de circulation vaut $\frac{Y}{M^d}=Y\sqrt{\frac{2i}{bY}}=\sqrt{\frac{2iY}{b}}$, qui croît avec le taux d'intérêt et avec le revenu: un revenu deux fois plus élevé ne requiert qu'une encaisse $\sqrt2$ fois plus élevée, ce qui traduit des économies d'échelle dans la gestion de la trésorerie.
\end{proof}

\noindent Avec un revenu annuel de 36~000 euros, un coût de 2 euros par retrait et un taux d'intérêt de 3~\%, l'agent effectue environ $\sqrt{0.03\times36~000/4}\approx16$ retraits par an et détient en moyenne $\sqrt{2\times36~000/0.06}\approx1~095$ euros. Le modèle explique les économies d'échelle dans la gestion des encaisses, puisque la demande de monnaie croît moins vite que le revenu, et la sensibilité de la vitesse de circulation au taux d'intérêt, contraire à l'hypothèse d'une vitesse constante de la théorie quantitative. \cite{MillerOrr1966} l'ont étendu au cas d'entrées et de sorties aléatoires de trésorerie, en montrant que l'encaisse optimale d'une entreprise croît avec la variance de ses flux."""

ANCRE_4112 = r"Ce modèle a influencé la compréhension des comportements de gestion des liquidités"

RET_4112 = r"""Dans le modèle de \cite{Baumol1952} et \cite{Tobin1956}, la demande de monnaie de transaction vaut $\sqrt{bY/(2i)}$, d'élasticités $1/2$ au revenu et $-1/2$ au taux d'intérêt, si bien que la vitesse de circulation $\sqrt{2iY/b}$ n'est pas constante; \cite{MillerOrr1966} l'étendent aux flux de trésorerie aléatoires."""

PARTIES = [
    ('5.1.2.1', "Répartition et accumulation: les théories post-keynésiennes", P5121_POSTKEYNESIENS),
    ('5.4.1.1', "Le brevet: inciter à innover sans freiner la diffusion", P5411_BREVET),
    ('1.2.1.2', "L'école post-keynésienne: incertitude, monnaie endogène et instabilité financière", P1212_POSTKEYNESIENS),
    ('6.4.2.2', "Planification centrale, contrainte budgétaire molle et transition", P6422_TRANSITION),
    ('6.3.1.2', "L'approche de portefeuille et l'intervention stérilisée", P6312_PORTEFEUILLE),
    ('6.3.3.3', "Le yen, le franc suisse et la livre: des monnaies internationales secondaires", P6333_SECONDAIRES),
    ('6.3.3.3', "La Banque des règlements internationaux et le Conseil de stabilité financière", P6333_INSTITUTIONS),
    ('2.3.2.1', "Le contrôle légal des comptes: le commissaire aux comptes", P2321_CAC),
    ('2.4.2.2', "La politique sociale de l'entreprise: égalité professionnelle et partage de la valeur", P2422_SOCIALE),
    ('5.3.3.2', "De la planification indicative à la cohésion des territoires", P5332_PLANIFICATION),
]

RET_AJOUT = {
    '5.1.2.1': RET_5121,
    '5.4.1.1': RET_5411,
    '1.2.1.2': RET_1212,
    '6.4.2.2': RET_6422,
    '6.3.1.2': RET_6312,
    '6.3.3.3': RET_6333,
    '2.3.2.1': RET_2321,
    '2.4.2.2': RET_2422,
    '5.3.3.2': RET_5332,
    '4.1.1.2': RET_4112,
}

INS = [
    ('4.1.1.2', ANCRE_4112, PROP_4112_BAUMOL),
]

"""Corrections apportées aux sources des générateurs (copie d'ecogest relue pour le site, 16 décembre 2026).
CORR[code] = [(texte exact, remplacement, nombre attendu), ...] ; appliqué une fois sur generateurs_src par appliquer()."""
import os

CORR = {
    'cycl11': [
        ("dépôts à terme de jusqu'à deux ans", "dépôts à terme d'une durée inférieure ou égale à deux ans", 1),
        ("pour des durées inférieures à deux ans", "pour des durées inférieures ou égales à deux ans", 1),
        ("maturities of less than two years", "maturities of up to two years", 1),
        ("et que la base monétaire n'en fait pas partie : M0 est un passif de la banque centrale, tandis que M1, M2 et M3 mesurent des engagements du système bancaire vis-à-vis des agents non financiers.",
         "et que la base monétaire n'entre pas dans cet emboîtement, même si les billets et pièces figurent dans les deux : M0 regroupe des engagements de la seule banque centrale, y compris envers les banques (réserves, facilités de dépôt), tandis que M1, M2 et M3 mesurent la monnaie détenue par les agents non financiers résidents, c'est-à-dire des engagements de l'ensemble des institutions financières monétaires, banque centrale comprise.", 1),
        ("and that the monetary base is not part of them: M0 is a liability of the central bank, whereas M1, M2 and M3 measure the liabilities of the banking system towards non-financial agents.",
         "and that the monetary base lies outside this nesting, even though banknotes and coins appear in both: M0 gathers liabilities of the central bank alone, including those towards banks (reserves, deposit facility), whereas M1, M2 and M3 measure the money held by resident non-financial agents, that is, liabilities of all monetary financial institutions, the central bank included.", 1),
    ],
    'cycl1': [
        ("La courbe (IS) est une identité comptable : les entrées dans le pays, c'est-à-dire le revenu ou PIB $Y$, doivent être égales aux usages,",
         "La courbe (IS) traduit l'équilibre du marché des biens et services : les ressources, c'est-à-dire le revenu ou PIB $Y$, doivent être égales aux emplois,", 1),
        ("The (IS) curve is an accounting identity: inflows into the country, i.e., income or GDP $Y$, must equal uses,",
         "The (IS) curve expresses equilibrium on the goods and services market: resources, i.e., income or GDP $Y$, must equal uses,", 1),
        ("La courbe (LM) est bien une fonction croissante du revenu national.",
         "La courbe (LM) est bien une fonction croissante du revenu national (à l'équilibre, la demande d'encaisses réelles égale l'offre de monnaie réelle, fixée par la banque centrale : $\\\\frac{M^D}{P}$ désigne donc ici une quantité exogène).", 1),
        ("The (LM) curve is indeed an increasing function of national income.",
         "The (LM) curve is indeed an increasing function of national income (in equilibrium, real money demand equals the real money supply set by the central bank: $\\\\frac{M^D}{P}$ thus denotes an exogenous quantity here).", 1),
        ("désigne l'ensemble des couples $(Y,r)$ qui égalisent simultanément la demande globale et l'offre globale.",
         "désigne le couple $(Y,r)$ qui assure simultanément l'équilibre du marché des biens et services (IS) et celui du marché de la monnaie (LM).", 1),
        ("designates the set of pairs $(Y,r)$ that simultaneously equalize aggregate demand and aggregate supply.",
         "designates the pair $(Y,r)$ that simultaneously ensures equilibrium on the goods and services market (IS) and on the money market (LM).", 1),
        ("En effet, $Y^*$ désigne le volume d'équilibre. Donc, si les prix augmentent, une même quantité d'argent permet d'acheter un volume plus faible, ce qui est parfaitement cohérent.",
         "En effet, une hausse des prix réduit l'offre de monnaie réelle : à demande de monnaie inchangée, le taux d'intérêt s'élève, ce qui freine l'investissement et, par le multiplicateur, le revenu.", 1),
        ("Indeed, $Y^*$ designates the equilibrium volume. Therefore, if prices increase, the same amount of money allows buying a smaller volume, which is perfectly consistent.",
         "Indeed, a rise in prices reduces the real money supply: with unchanged money demand, the interest rate rises, which curbs investment and, through the multiplier, income.", 1),
        ("(choc positif poussant à la consommation immédiate)", "(la baisse du taux d'intérêt réel stimule l'investissement)", 1),
        ("(a positive shock driving immediate consumption)", "(the fall in the real interest rate stimulates investment)", 1),
        ("Ainsi, les effets d'annonce de la Banque centrale concernant ses cibles d'inflation auront un effet hautement procyclique et autoréalisateur sur l'économie réelle.",
         "Ainsi, les annonces de la banque centrale sur sa cible d'inflation ont des effets réels : en ancrant les anticipations, elles agissent sur le taux d'intérêt réel, donc sur l'investissement et l'activité.", 1),
        ("Thus, the announcement effects of the Central Bank regarding its inflation targets will have a highly procyclical and self-fulfilling effect on the real economy.",
         "Thus, the central bank's announcements about its inflation target have real effects: by anchoring expectations, they act on the real interest rate, hence on investment and activity.", 1),
    ],
    'cycl2': [
        ("Par ailleurs, on est dans une économie fermée : l'épargne nationale est donc égale à $S = Y - C - G$. Or le modèle IS/LM en économie fermée stipule qu'on vérifie la relation $Y = C + I + G$.",
         "Par ailleurs, dans cette économie fermée et sans administrations publiques, l'épargne est égale à $S = Y - C$, et l'équilibre du marché des biens impose $Y = C + I$.", 1),
        ("Moreover, we are in a closed economy: national saving is thus equal to $S = Y - C - G$. Now the IS/LM model in a closed economy states that $Y = C + I + G$ holds.",
         "Moreover, in this closed economy without government, saving equals $S = Y - C$, and equilibrium on the goods market requires $Y = C + I$.", 1),
        ("donc le PIB par tête à l'état stationnaire (pas la croissance de ces variables).",
         "donc le PIB par tête à l'état stationnaire (pas la croissance de ces variables). Précisons enfin que l'équation d'accumulation retenue dans l'exercice, $\\\\Delta k = sf(k) - \\\\delta k$, suppose une population constante : si la population croît au taux $n$, l'arrivée de nouveaux travailleurs dilue le capital par tête et l'on a $\\\\Delta k = sf(k) - (\\\\delta + n)k$, d'où $k^{*} = \\\\left(\\\\frac{sA}{\\\\delta + n}\\\\right)^{2}$ et une croissance du PIB égale à $n$ à l'état stationnaire.", 1),
        ("hence GDP per worker at the steady state (not the growth of these variables).",
         "hence GDP per worker at the steady state (not the growth of these variables). Note finally that the accumulation equation used in the exercise, $\\\\Delta k = sf(k) - \\\\delta k$, assumes a constant population: if the population grows at rate $n$, new workers dilute capital per worker and $\\\\Delta k = sf(k) - (\\\\delta + n)k$, hence $k^{*} = \\\\left(\\\\frac{sA}{\\\\delta + n}\\\\right)^{2}$ and GDP growth equal to $n$ at the steady state.", 1),
    ],
    'cycl3': [
        ("<strong>déflateur du PIB</strong> dénote le ratio", "<strong>déflateur du PIB</strong> désigne le rapport", 1),
    ],
    'cycl4': [
        ("La fenêtre d'analyse retenue est marquée par ${D.gAB < 0", "La période étudiée s'achève sur ${D.gAB < 0", 1),
        ("`une phase d'accélération marquée de l'activité en ${D.tb}.`", "`une nette accélération de l'activité en ${D.tb}.`", 1),
        ("Par construction, la somme des contributions restitue le taux de croissance du PIB.\n",
         "Par construction, la somme des contributions restitue le taux de croissance du PIB, aux écarts d'arrondi près et pour autant que les composantes s'additionnent exactement au PIB, ce qui n'est pas toujours le cas des séries en volume publiées.\n", 1),
        ("By construction, contributions sum to the GDP growth rate.\n",
         "By construction, contributions sum to the GDP growth rate, up to rounding and provided the components add up exactly to GDP, which is not always the case for published volume series.\n", 1),
        ("du PIB. Sa contribution", "du PIB. ${c.key==='stk'?'Leur':'Sa'} contribution", 1),
    ],
    'cycl5': [
        ("dans le monde ainsi que dans ${D.rows.length - 1} zones géographiques,", "dans le monde ainsi que dans ${D.rows.length - 1} pays ou régions,", 1),
        ("for the world and for ${D.rows.length - 1} geographical areas,", "for the world and for ${D.rows.length - 1} countries or regions,", 1),
    ],
    'cycl6': [
        ("il faut disposer d'un revenu au moins ${sh2(D.ratio)} fois supérieur pour entrer dans les 10 % des ménages les plus aisés plutôt que de rester au seuil des 10 % les plus modestes.",
         "le revenu à partir duquel un ménage fait partie des 10 % les plus aisés est ${sh2(D.ratio)} fois plus élevé que celui en deçà duquel il fait partie des 10 % les plus modestes.", 1),
        ("a household needed an income at least ${sh2(D.ratio)} times higher to enter the top 10% rather than sit at the threshold of the bottom 10%.",
         "the income above which a household belongs to the top 10% is ${sh2(D.ratio)} times the income below which it belongs to the bottom 10%.", 1),
    ],
    'cycl7': [
        ("est une stratégie de <em>trigger</em> :", "est une stratégie de déclenchement (<em>trigger strategy</em>) :", 1),
        ("on obtient, pour tout $\\\\pi^a$, une cible d'inflation idéale :", "on obtient, pour tout $\\\\pi^a$, le taux d'inflation choisi en discrétion :", 1),
        ("for any $\\\\pi^a$ the ideal inflation target is:", "for any $\\\\pi^a$ the inflation rate chosen under discretion is:", 1),
        ("l'aversion à l'inflation et la valeur accordée à la stabilisation de l'activité.", "l'aversion à l'inflation et la valeur accordée au surcroît d'activité que procure une surprise inflationniste.", 1),
        ("inflation aversion and the weight placed on stabilising activity respectively.", "inflation aversion and the value placed on the extra activity generated by an inflation surprise respectively.", 1),
    ],
    'cycl8': [
        # le commentaire affirmait que le chômage « reflue d'abord régulièrement » alors qu'il commence souvent par monter (u1 = 6,75 % pour u0 = 6 %),
        # et donnait comme point bas de l'inflation sa valeur au point bas du chômage (5,96 % au lieu de 5,67 %)
        ("    const tPre = Math.max(1, tCross - 1);\n    let narrative;",
         "    const tPre = Math.max(1, tCross - 1);\n    const inverse = above ? us[1] > u0 : us[1] < u0;\n    const sensPi = pis[1] > pi0 ? 1 : -1;\n    let tPi = 1;\n    while (tPi < NT && sensPi * (pis[tPi + 1] - pis[tPi]) > 0) tPi++;\n    let narrative;", 1),
        ("            : `Le chômage ${above ? `reflue` : `progresse`} d'abord régulièrement, passant de ${sh2(u0)}&nbsp;% à ${sh2(us[tPre])}&nbsp;% en ${tPre} trimestre${tPre > 1 ? 's' : ''}, puis franchit sa valeur stationnaire au trimestre ${tCross}. `;",
         "            : (inverse\n              ? `Le chômage commence par ${above ? `augmenter` : `diminuer`}, à ${sh2(us[1])}&nbsp;% au premier trimestre, puis ${tPre > 1 ? `${above ? `reflue` : `remonte`} jusqu'à ${sh2(us[tPre])}&nbsp;% au trimestre ${tPre} et franchit` : `franchit`} sa valeur stationnaire au trimestre ${tCross}. `\n              : `Le chômage ${above ? `reflue` : `progresse`} d'abord régulièrement, passant de ${sh2(u0)}&nbsp;% à ${sh2(us[tPre])}&nbsp;% en ${tPre} trimestre${tPre > 1 ? 's' : ''}, puis franchit sa valeur stationnaire au trimestre ${tCross}. `);", 1),
        ("elle ${pis[1] > pi0 ? `commence par s'accélérer` : `commence par ralentir`}, atteint ${sh2(pis[tExtr])}&nbsp;% au trimestre ${tExtr}, puis converge",
         "elle ${pis[1] > pi0 ? `commence par s'accélérer` : `commence par ralentir`}, atteint ${pis[1] > pi0 ? `un point haut` : `un point bas`} de ${sh2(pis[tPi])}&nbsp;% au trimestre ${tPi}, puis converge", 1),
        ("            : `Unemployment first ${above ? `declines` : `rises`} steadily, moving from ${sh2(u0)}% to ${sh2(us[tPre])}% over ${tPre} quarter${tPre > 1 ? 's' : ''}, then crosses its steady-state value in quarter ${tCross}. `;",
         "            : (inverse\n              ? `Unemployment first ${above ? `rises` : `falls`}, to ${sh2(us[1])}% in the first quarter, then ${tPre > 1 ? `${above ? `declines` : `rises`} to ${sh2(us[tPre])}% in quarter ${tPre} and crosses` : `crosses`} its steady-state value in quarter ${tCross}. `\n              : `Unemployment first ${above ? `declines` : `rises`} steadily, moving from ${sh2(u0)}% to ${sh2(us[tPre])}% over ${tPre} quarter${tPre > 1 ? 's' : ''}, then crosses its steady-state value in quarter ${tCross}. `);", 1),
        ("it ${pis[1] > pi0 ? `first accelerates` : `first slows down`}, reaching ${sh2(pis[tExtr])}% in quarter ${tExtr}, then converges",
         "it ${pis[1] > pi0 ? `first accelerates` : `first slows down`}, reaching a ${pis[1] > pi0 ? `peak` : `trough`} of ${sh2(pis[tPi])}% in quarter ${tPi}, then converges", 1),
        ("le couple $(u_t, \\\\pi_t)$ vaut déjà $(", "le couple $(u_t, \\\\pi_t)$ vaut $(", 1),
        ("the pair $(u_t, \\\\pi_t)$ already stands at $(", "the pair $(u_t, \\\\pi_t)$ stands at $(", 1),
    ],
    'cycl9': [
        ("équilibre walrassien", "équilibre walrasien", 1),
        ("et le salaire « juste » du point de vue des entreprises, qui tarifent à la productivité marginale du travail augmentée du taux de marge $m$.",
         "et le salaire réel compatible avec la tarification des entreprises, qui fixent leur prix en appliquant le taux de marge $m$ à leur coût marginal.", 1),
        ("and the wage firms regard as \"fair\", since they price at the marginal product of labour augmented by the mark-up $m$.",
         "and the real wage consistent with firms' pricing, since they set their price by applying the mark-up $m$ to their marginal cost.", 1),
        ("souhaitent alors décentraliser cet équilibre en proposant un <em>policy mix</em> :", "décident alors de relancer l'activité par un <em>policy mix</em> :", 1),
        ("then wish to move away from it by proposing a policy mix:", "then decide to stimulate activity through a policy mix:", 1),
        # « % » non échappé dans une formule : MathJax le lit comme un commentaire et le pourcentage disparaissait
        ("soit $${T.pctKept}\\\\,%$ du gain initial", "soit $${T.pctKept}\\\\,\\\\%$ du gain initial", 1),
    ],
    'cycl10': [
        # proposition d'inefficacité : Sargent et Wallace (1975), et non (1981), qui est « Some unpleasant monetarist arithmetic »
        ("de Sargent et Wallace (1981).", "de Sargent et Wallace (1975).", 1),
        ("of Sargent and Wallace (1981).", "of Sargent and Wallace (1975).", 1),
        # la surprise d'inflation vaut (1 − κ)(μ2 − μ1), et non μ2 − μ1 (p_t − p^a_t = (1 − κ)(m_t − ȳ − p^a_t))
        ("une surprise inflationniste $\\\\pi_t - \\\\pi^a_t = \\\\mu_2 - \\\\mu_1 > 0$, qui stimule transitoirement l'emploi et le produit au-delà de leurs niveaux naturels d'un montant $${fcoef(P.kappa, \"(\\\\mu_2 - \\\\mu_1)\")}$.",
         "une surprise inflationniste $\\\\pi_t - \\\\pi^a_t = ${fcoef(fsub(fr(1, 1), P.kappa), \"(\\\\mu_2 - \\\\mu_1)\")} > 0$, qui porte transitoirement l'emploi et le produit au-delà de leurs niveaux naturels, le produit de $${fcoef(P.kappa, \"(\\\\mu_2 - \\\\mu_1)\")}$.", 1),
        ("an inflationary surprise $\\\\pi_t - \\\\pi^a_t = \\\\mu_2 - \\\\mu_1 > 0$, which temporarily stimulates employment and output beyond their natural levels by an amount $${fcoef(P.kappa, \"(\\\\mu_2 - \\\\mu_1)\")}$.",
         "an inflationary surprise $\\\\pi_t - \\\\pi^a_t = ${fcoef(fsub(fr(1, 1), P.kappa), \"(\\\\mu_2 - \\\\mu_1)\")} > 0$, which temporarily lifts employment and output beyond their natural levels, output by $${fcoef(P.kappa, \"(\\\\mu_2 - \\\\mu_1)\")}$.", 1),
    ],
    'mcaf1': [
        ("<li>Etablir le tableau", "<li>Établir le tableau", 1),
        # l'amortissement est une charge non décaissée : le résultat avant impôt n'est pas « encaissements moins décaissements »
        ("Le résultat courant avant impôt est égal aux encaissements moins les décaissements.",
         "Le résultat avant impôt est égal au chiffre d'affaires diminué des charges et de l'amortissement.", 1),
        ("The pre-tax operating profit equals cash receipts minus cash payments.",
         "Pre-tax profit equals revenue less expenses and depreciation.", 1),
        ("le DRCI est de ${P.drciYear} an(s), ${P.drciMonths} mois et ${P.drciRemDays} jour(s).",
         "le DRCI est de ${P.drciYear} an${P.drciYear > 1 ? 's' : ''}, ${P.drciMonths} mois et ${P.drciRemDays} jour${P.drciRemDays > 1 ? 's' : ''}.", 1),
        ("payback period is ${P.drciYear} year(s), ${P.drciMonths} month(s) and ${P.drciRemDays} day(s).",
         "payback period is ${P.drciYear} year${P.drciYear === 1 ? '' : 's'}, ${P.drciMonths} month${P.drciMonths === 1 ? '' : 's'} and ${P.drciRemDays} day${P.drciRemDays === 1 ? '' : 's'}.", 1),
        ("retail unit", "business unit", 3),
    ],
    'mcaf2': [
        # pluriels
        ("différé de remboursement de ${P.d4_ptz} an(s).", "différé de remboursement de ${P.d4_ptz} an${P.d4_ptz > 1 ? 's' : ''}.", 1),
        ("(franchise totale) de ${P.n5_diff} an(s),", "(franchise totale) de ${P.n5_diff} an${P.n5_diff > 1 ? 's' : ''},", 1),
        ("repayment deferral of ${P.d4_ptz} year(s).", "repayment deferral of ${P.d4_ptz} year${P.d4_ptz > 1 ? 's' : ''}.", 1),
        ("(full grace period) of ${P.n5_diff} year(s),", "(full grace period) of ${P.n5_diff} year${P.n5_diff > 1 ? 's' : ''},", 1),
        # le capital restant dû n'est pas une « valeur nette comptable »
        ("La valeur nette est mise à jour en fin d'année.", "Le capital restant dû est mis à jour en fin d'année.", 2),
        ("La valeur nette comptable en fin d'année, c'est-à-dire le capital restant dû, s'établit ainsi à", "Le capital restant dû en fin d'année s'établit ainsi à", 1),
        ("La valeur nette comptable en fin d'année s'établit ainsi à", "Le capital restant dû en fin d'année s'établit ainsi à", 1),
        ("The net value is updated at the end of the year.", "The outstanding capital is updated at the end of the year.", 2),
        ("The net book value at the end of the year, that is to say the capital outstanding, therefore stands at", "The capital outstanding at the end of the year therefore stands at", 1),
        ("The net book value at the end of the year therefore stands at", "The capital outstanding at the end of the year therefore stands at", 1),
        # annuité du PTZ non entière : format monétaire (texI donnait « 4 333,333 »)
        ("${texI(P.a4_ptz)}", "${texM(P.a4_ptz)}", 4),
        # la phase « prêt principal seul » est le différé du PTZ, au début, non la fin
        ("Pendant la période de remboursement croisé, l'entreprise paiera cette annuité globale lissée $a^*$ (qui couvrira intégralement l'échéance du PTZ et une part réduite du prêt principal), puis continuera de payer exactement cette même annuité au titre du prêt principal seul lors de la dernière phase de l'emprunt.",
         "Pendant le différé du PTZ (${P.d4_ptz === 1 ? 'la première année' : 'les ' + P.d4_ptz + ' premières années'}), l'annuité lissée $a^*$ est entièrement consacrée au prêt principal ; ensuite, elle couvre intégralement l'échéance du PTZ, $a_1$, et le solde $a^* - a_1$ rembourse le prêt principal, jusqu'au terme commun des deux prêts.", 1),
        ("During the overlapping repayment period, the company will pay this smoothed overall annuity $a^*$ (which will fully cover the ZIL instalment and a reduced share of the main loan), then will keep paying exactly this same annuity for the main loan alone during the last phase of the borrowing.",
         "During the deferral of the ZIL (${P.d4_ptz === 1 ? 'the first year' : 'the first ' + P.d4_ptz + ' years'}), the smoothed annuity $a^*$ goes entirely to the main loan; afterwards, it fully covers the ZIL instalment, $a_1$, and the balance $a^* - a_1$ repays the main loan, until the common maturity of both loans.", 1),
        # la « nouvelle base de calcul » n'est à mentionner que la première année d'amortissement
        ("<strong>Année ${R.y} ${R.label}.</strong> La nouvelle base de calcul est de $${texM(P.capAmortStart)}$ euros. ",
         "<strong>Année ${R.y} ${R.label}.</strong> ${R.y === P.n5_diff + 1 ? `La nouvelle base de calcul est de $${texM(P.capAmortStart)}$ euros. ` : ''}", 1),
        ("<strong>Year ${R.y} ${R.label}.</strong> The new basis of calculation is $${texM(P.capAmortStart)}$ euros. ",
         "<strong>Year ${R.y} ${R.label}.</strong> ${R.y === P.n5_diff + 1 ? `The new basis of calculation is $${texM(P.capAmortStart)}$ euros. ` : ''}", 1),
        # notation du taux homogène avec le corrigé (i)
        ("raison \\\\(1+r\\\\)", "raison \\\\(1+i\\\\)", 1),
        ("ratio \\\\(1+r\\\\)", "ratio \\\\(1+i\\\\)", 1),
    ],
    'mcaf3': [
        ("soit ${P.d_years} an(s), ${P.d_months} mois et ${P.d_days} jour(s)",
         "soit ${P.d_years} an${P.d_years > 1 ? 's' : ''}, ${P.d_months} mois et ${P.d_days} jour${P.d_days > 1 ? 's' : ''}", 1),
        ("that is ${P.d_years} year(s), ${P.d_months} month(s) and ${P.d_days} day(s)",
         "that is ${P.d_years} year${P.d_years === 1 ? '' : 's'}, ${P.d_months} month${P.d_months === 1 ? '' : 's'} and ${P.d_days} day${P.d_days === 1 ? '' : 's'}", 1),
        # la sensibilité est une approximation au premier ordre pour une hausse d'un point de taux, non une « moyenne »
        ("En moyenne, lorsque les taux d'intérêt montent de $1\\\\,\\\\%$, alors le cours actuel de l'obligation chute proportionnellement de",
         "Au premier ordre, lorsque le taux de marché augmente d'un point de pourcentage, le cours de l'obligation baisse d'environ", 1),
        ("On average, when interest rates rise by $1\\\\,\\\\%$, the current price of the bond falls proportionally by",
         "To a first order, when the market rate rises by one percentage point, the bond price falls by about", 1),
        # carry trade : on emprunte en yens l'équivalent de la position, et non des euros au taux du yen
        ("il emprunte $${texI(P.ct_amt)}$ euros à $${texM(P.r_jpy_pct)}\\\\,\\\\%$ l'an (taux de financement yen,",
         "il emprunte en yens la contre-valeur de $${texI(P.ct_amt)}$ euros à $${texM(P.r_jpy_pct)}\\\\,\\\\%$ l'an (taux de financement yen,", 1),
        ("borrows $${texI(P.ct_amt)}$ euros at $${texM(P.r_jpy_pct)}\\\\,\\\\%$ per year (yen funding rate,",
         "borrows in yen the equivalent of $${texI(P.ct_amt)}$ euros at $${texM(P.r_jpy_pct)}\\\\,\\\\%$ per year (yen funding rate,", 1),
        # le portage court sur des jours calendaires (convention 360), non sur des jours ouvrés
        ("une période de <em>holding</em> de ${P.ct_days} jours ouvrés consécutifs,", "une période de détention (<em>holding</em>) de ${P.ct_days} jours,", 1),
        ("le gain cumulé sur ${P.ct_days} jours ouvrés est alors", "le gain cumulé sur ${P.ct_days} jours est alors", 1),
        ("over a <em>holding</em> period of ${P.ct_days} consecutive business days,", "over a <em>holding</em> period of ${P.ct_days} days,", 1),
        ("the cumulative gain over ${P.ct_days} business days is", "the cumulative gain over ${P.ct_days} days is", 1),
        ("Exprimé en pourcentage du montant de la position initiale, ce gain représente proportionnellement la part du rendement accumulée.",
         "Rapporté à la position initiale, ce gain représente $${texM(100 * P.cumul_gain_exact / P.ct_amt)}\\\\,\\\\%$.", 1),
        ("Expressed as a percentage of the initial position, this gain proportionally represents the share of the return accumulated.",
         "Relative to the initial position, this gain amounts to $${texM(100 * P.cumul_gain_exact / P.ct_amt)}\\\\,\\\\%$.", 1),
        ("Pour que la stratégie soit à l'équilibre, la perte en capital due à une appréciation du yen doit donc être strictement inférieure au gain",
         "Pour que la stratégie ne soit pas déficitaire, la perte en capital due à une appréciation du yen ne doit donc pas dépasser le gain", 1),
        ("For the strategy to break even, the capital loss caused by an appreciation of the yen must therefore be strictly smaller than the cumulative",
         "For the strategy not to lose money, the capital loss caused by an appreciation of the yen must therefore not exceed the cumulative", 1),
        ("non-borné", "non borné", 1),
        # bêta nul : risque entièrement diversifiable, donc non rémunéré
        ("c'est un actif risqué qui rapporte autant qu'un actif sans risque : pas étonnant que son $\\\\beta$ soit nul.",
         "bien que risqué, l'actif $A$ n'est pas corrélé au marché ; son risque, entièrement diversifiable, n'est pas rémunéré, et son rendement espéré est celui de l'actif sans risque.", 1),
        ("this is a risky asset which yields as much as a risk-free asset, so it is hardly surprising that its $\\\\beta$ should be zero.",
         "although risky, asset $A$ is uncorrelated with the market; its risk, fully diversifiable, earns no premium, and its expected return is the risk-free rate.", 1),
    ],
    'mcaf4': [
        ("règles émises par le Haut conseil de stabilité financière, qui limite le taux d'effort à 35 % des revenus mensuels nets, en intégrant 70 % des loyers fonciers bruts estimés.",
         "règles émises par le Haut Conseil de stabilité financière (HCSF), qui limite le taux d'effort à 35 % des revenus nets avant impôt, assurance comprise ; la banque retient ici 70 % des loyers bruts estimés (une location meublée ne produit pas de revenus fonciers).", 1),
        ("which caps the debt-service ratio at 35% of net monthly income, counting 70% of estimated gross rental income.",
         "which caps the debt-service ratio at 35% of net income before tax, insurance included; the bank here counts 70% of estimated gross rents.", 1),
        # le loyer de la résidence principale n'est pas une « charge locative » (charges récupérables)
        ('<td class="txt-left">Charges locatives</td>', '<td class="txt-left">Loyer payé</td>', 1),
        ('<td class="txt-left">Rental expenditure</td>', '<td class="txt-left">Rent paid</td>', 1),
        # jugement non étayé, appliqué à toutes les communes tirées au hasard
        ("En outre, la localisation de l'actif à ${geo.invest} — marché tendu mais moins dynamique que ${geo.residenceShort} — et les risques opérationnels locatifs (vacance, impayés) rendent",
         "En outre, l'investissement locatif à ${geo.invest} expose à des risques propres (vacance, impayés, travaux, encadrement éventuel des loyers), qui rendent", 1),
        ("Furthermore, the location of the asset in ${geo.invest} — a tight but less dynamic market than ${geo.residenceShort} — and the operational letting risks (vacancy, unpaid rents) make",
         "Furthermore, the buy-to-let investment in ${geo.invest} carries specific risks (vacancy, unpaid rents, works, possible rent control), which make", 1),
        # simplifications fiscales explicites (le corrigé ne calcule ni décote, ni plafonnement, ni prélèvements sociaux)
        ("les deux personnes ne disposent pas d'autres revenus que leurs salaires et leur éventuel investissement locatif.",
         "les deux personnes ne disposent pas d'autres revenus que leurs salaires et leur éventuel investissement locatif. On négligera la décote, le plafonnement des effets du quotient familial et les prélèvements sociaux sur les loyers.", 1),
        ("neither person has any income other than their salary and the possible buy-to-let investment.",
         "neither person has any income other than their salary and the possible buy-to-let investment. The tax rebate for low incomes (décote), the cap on the family-quotient benefit and social levies on rents will be ignored.", 1),
        # décimales en mode mathématique : {,} (sinon espace parasite après la virgule)
        ("${fmtNb(taux, 4)}", "${fmtNb(taux, 4).replace(',', '{,}')}", 6),
        ("const iPct = fmtNb(i * 100, 6);", "const iPct = fmtNb(i * 100, 6).replace(',', '{,}');", 2),
        ("const iDec = fmtNb(i, 8);", "const iDec = fmtNb(i, 8).replace(',', '{,}');", 2),
        ("/${fmtNb(parts, parts % 1 === 0 ? 0 : 1)}", "/${fmtNb(parts, parts % 1 === 0 ? 0 : 1).replace(',', '{,}')}", 2),
    ],
    'mcaf5': [
        ("Montrer analytiquement que le rendement du portefeuille de variance minimale s'écrit et que la variance de ce même portefeuille vérifie respectivement",
         "Montrer analytiquement que le rendement et la variance du portefeuille de variance minimale s'écrivent respectivement", 1),
        ("Show analytically that the return of the minimum variance portfolio can be written, and that the variance of that same portfolio satisfies, respectively",
         "Show analytically that the return and the variance of the minimum variance portfolio are respectively given by", 1),
        # dans le plan (σ, μ), la frontière est une branche d'hyperbole, non une parabole
        ("ou de façon équivalente une parabole renversée dans le plan $(\\\\sigma_P, \\\\mu_P)$. La frontière efficiente au sens de Markowitz est la branche supérieure de cette parabole renversée,",
         "ou, de façon équivalente, une hyperbole dans le plan $(\\\\sigma_P, \\\\mu_P)$. La frontière efficiente au sens de Markowitz est la branche supérieure de cette hyperbole,", 1),
        ("or equivalently a sideways parabola in the $(\\\\sigma_P, \\\\mu_P)$ plane.", "or equivalently a hyperbola in the $(\\\\sigma_P, \\\\mu_P)$ plane.", 1),
        ("c'est-à-dire la demi-parabole d'équation $\\\\sigma_P =", "c'est-à-dire, dans le plan $(\\\\sigma_P, \\\\mu_P)$, la demi-branche d'hyperbole d'équation $\\\\sigma_P =", 1),
        ("that is the half-parabola with equation $\\\\sigma_P =", "that is, in the $(\\\\sigma_P, \\\\mu_P)$ plane, the half-branch of hyperbola with equation $\\\\sigma_P =", 1),
        # terme constant du membre droit : il manque (μ2 − rf)σ12
        ("celui du membre droit est $-(\\\\mu_2-r_f)\\\\sigma_2^2$. Leur différence vaut donc $\\\\sigma_2^2\\\\bigl[(\\\\mu_1-\\\\mu_2)+(\\\\mu_2-r_f)\\\\bigr] = (\\\\mu_1-r_f)\\\\sigma_2^2$.",
         "celui du membre droit est $-(\\\\mu_2-r_f)\\\\sigma_2^2 + (\\\\mu_2-r_f)\\\\sigma_{12}$. Leur différence vaut donc $\\\\sigma_2^2\\\\bigl[(\\\\mu_1-\\\\mu_2)+(\\\\mu_2-r_f)\\\\bigr] - (\\\\mu_2-r_f)\\\\sigma_{12} = (\\\\mu_1-r_f)\\\\sigma_2^2 - (\\\\mu_2-r_f)\\\\sigma_{12}$.", 1),
        ("the one on the right-hand side is $-(\\\\mu_2-r_f)\\\\sigma_2^2$. Their difference is therefore $\\\\sigma_2^2\\\\bigl[(\\\\mu_1-\\\\mu_2)+(\\\\mu_2-r_f)\\\\bigr] = (\\\\mu_1-r_f)\\\\sigma_2^2$.",
         "the one on the right-hand side is $-(\\\\mu_2-r_f)\\\\sigma_2^2 + (\\\\mu_2-r_f)\\\\sigma_{12}$. Their difference is therefore $\\\\sigma_2^2\\\\bigl[(\\\\mu_1-\\\\mu_2)+(\\\\mu_2-r_f)\\\\bigr] - (\\\\mu_2-r_f)\\\\sigma_{12} = (\\\\mu_1-r_f)\\\\sigma_2^2 - (\\\\mu_2-r_f)\\\\sigma_{12}$.", 1),
        # aucun portefeuille réalisable au-dessus de la CML : par construction (T maximise le ratio de Sharpe), non par absence d'arbitrage
        ("Aucun portefeuille ne peut toutefois se situer au-dessus de la CML sans générer une opportunité d'arbitrage, ce qui traduit l'efficience du marché en l'absence de frictions, hypothèse centrale du modèle de Sharpe.",
         "Aucun portefeuille réalisable ne peut en revanche se situer au-dessus de la CML, puisque $T$ maximise le ratio de Sharpe parmi les portefeuilles risqués.", 1),
        ("No portfolio can however lie above the CML without generating an arbitrage opportunity, which reflects market efficiency in the absence of frictions, a central assumption of Sharpe's model.",
         "No feasible portfolio can, on the other hand, lie above the CML, since $T$ maximises the Sharpe ratio among risky portfolios.", 1),
        # le MVP n'est pas le seul portefeuille moins risqué que chaque actif
        ("c'est le seul point où l'écart-type est strictement inférieur à celui de chaque actif pris isolément",
         "c'est le portefeuille de risque minimal, dont l'écart-type est inférieur à celui de chaque actif pris isolément", 1),
        ("it is the only point where the standard deviation is strictly lower than that of each asset taken in isolation",
         "it is the minimum-risk portfolio, whose standard deviation is lower than that of each asset taken in isolation", 1),
        # un ratio de Sharpe se lit en points de pourcentage de prime par point d'écart-type
        ("l'investisseur perçoit ${nfp(P.ST,3)} % de prime, contre ${nfp(P.S1,3)} % en ne détenant que $A_1$ et ${nfp(P.S2,3)} % en ne détenant",
         "l'investisseur perçoit ${nfp(P.ST,3)} point de prime, contre ${nfp(P.S1,3)} point en ne détenant que $A_1$ et ${nfp(P.S2,3)} point en ne détenant", 1),
        ("the investor receives ${nfp(P.ST,3)}% of premium, against ${nfp(P.S1,3)}% when holding only $A_1$ and ${nfp(P.S2,3)}% when holding",
         "the investor receives ${nfp(P.ST,3)} percentage point of premium, against ${nfp(P.S1,3)} when holding only $A_1$ and ${nfp(P.S2,3)} when holding", 1),
        ("est rémunéré par ${nfp(P.ST,3)} % de rendement espéré additionnel.", "est rémunéré par ${nfp(P.ST,3)} point de rendement espéré additionnel.", 1),
        ("is rewarded with ${nfp(P.ST,3)}% of additional expected return.", "is rewarded with ${nfp(P.ST,3)} percentage point of additional expected return.", 1),
    ],
    'mcaf6': [
        ("et cet effet est d'autant plus marqué que le ratio d'endettement $D/CP=${texBeta(DCP)}$ est élevé.",
         "et cet effet croît avec le ratio d'endettement (ici $D/CP=${texBeta(DCP)}$).", 1),
        ("et cette pénalisation est d'autant plus forte que le ratio d'endettement $D/CP=${texBeta(DCP)}$ est élevé :",
         "et cette pénalisation croît avec le ratio d'endettement (ici $D/CP=${texBeta(DCP)}$) :", 1),
        ("and this effect is stronger the higher the debt-to-equity ratio $D/E=${texBeta(DCP)}$.",
         "and this effect grows with the debt-to-equity ratio (here $D/E=${texBeta(DCP)}$).", 1),
        ("and this penalty is stronger the higher the debt-to-equity ratio $D/E=${texBeta(DCP)}$:",
         "and this penalty grows with the debt-to-equity ratio (here $D/E=${texBeta(DCP)}$):", 1),
        ("= ${texM(interestExpense)}$ millions d'euros, ce qui donne", "= ${texM(interestExpense)}$ million${interestExpense >= 2 ? 's' : ''} d'euros, ce qui donne", 1),
    ],
    'mcaf7': [
        # tous les postes sont proportionnels au CA ou à sa hausse : le FCFF croît exactement au taux du CA
        ("Les investissements excédant les dotations aux amortissements, cohérence avec une entreprise en phase de croissance, le flux de trésorerie disponible croît moins vite que le chiffre d'affaires sur l'horizon explicite.",
         "Les investissements excédant les dotations aux amortissements, comme il est cohérent pour une entreprise en croissance, le flux de trésorerie disponible reste inférieur au NOPAT ; tous les postes étant proportionnels au chiffre d'affaires ou à sa hausse, il croît au même taux que le chiffre d'affaires sur l'horizon explicite.", 1),
        ("Since capital expenditure exceeds depreciation, consistent with a growing company, free cash flow grows more slowly than revenue over the explicit horizon.",
         "Since capital expenditure exceeds depreciation, as is consistent with a growing company, free cash flow remains below NOPAT; as every item is proportional to revenue or to its increase, it grows at the same rate as revenue over the explicit horizon.", 1),
        ("<strong>sur-évalué</strong>", "<strong>surévalué</strong>", 1),
        ("le cours actuel intégrant déjà des perspectives plus favorables que celles retenues ici, voire les dépassant", "le cours actuel intégrant des perspectives plus favorables que celles retenues ici", 1),
        ("as the current price already prices in more favourable prospects than those assumed here, or even exceeds them", "as the current price reflects more favourable prospects than those assumed here", 1),
    ],
    'mcaf8': [
        # le surcoût du Dailly vient surtout de la commission assise sur le nominal cédé (≈ c × 360/T), que la quotité ne fait qu'amplifier
        (": c'est la quotité de financement de ${fmtNb(D.q,0)} %, bien davantage que le taux, qui renchérit ici la ressource.",
         ": c'est la commission de service, assise sur le nominal cédé et non sur le seul montant financé (${fmtNb(D.q,0)} % du nominal), bien davantage que le taux, qui renchérit ici la ressource.", 1),
        (": it is the ${fmtNb(D.q,0)}% funding ratio, far more than the rate, that makes this resource expensive here.",
         ": it is the service fee, charged on the assigned face value rather than on the amount actually financed (${fmtNb(D.q,0)}% of face value), far more than the rate, that makes this resource expensive here.", 1),
        # NEU CP : réforme annoncée par la Banque de France le 19 novembre 2026 (notation de l'émetteur suffisante) ; la ligne de substitution est une pratique de marché
        ("notation du programme ou garantie équivalente, et ligne bancaire de substitution (<em>back-up</em>) destinée",
         "notation du programme ou garantie (depuis la réforme annoncée par la Banque de France le 19 novembre 2026, un émetteur déjà noté n'a plus à faire noter son programme), et, en pratique, ligne bancaire de substitution (<em>back-up</em>) destinée", 1),
        ("a rating for the programme or an equivalent guarantee, and a bank back-up line intended",
         "a rating for the programme or a guarantee (since the reform announced by the Banque de France on 19 November 2026, an issuer that is already rated no longer needs a programme rating), and, in practice, a bank back-up line intended", 1),
    ],
    'der1': [
        ("L'analyse contractuelle est la suivante. ${condPaieText.charAt(0).toUpperCase() + condPaieText.slice(1)}.",
         "L'analyse contractuelle est la suivante : ${condPaieText.replace(/^cela signifie que /i, '')}.", 1),
        ("The contractual analysis is as follows. ${condPaieText.charAt(0).toUpperCase() + condPaieText.slice(1)}.",
         "The contractual analysis is as follows: ${condPaieText.replace(/^this means that /i, '')}.", 1),
    ],
    'der2': [
        # arbre binomial : il débordait du cadre (800 px fixes). Largeur logique selon le nombre de pas, puis mise à
        # l'échelle sur la colonne disponible (au moins 60 %, défilement horizontal au-delà) ; hauteur accrue pour que
        # les nœuds terminaux ne se chevauchent pas (demande de l'auteur, 17 décembre 2026)
        ("let w = 800;",
         "let largeurDispo = ((document.getElementById('context-text') || document.body).clientWidth || 800) - 110;\n    let w = n === 3 ? 720 : (n === 2 ? 620 : 520);\n    let k = Math.max(0.6, Math.min(1, largeurDispo / w));", 1),
        ("let h = n === 1 ? 250 : (n === 2 ? 350 : 450);", "let h = n === 1 ? 250 : (n === 2 ? 380 : 540);", 1),
        ("function getX_px(t, n) { return 100 + (t / n) * (w - 200); }",
         "function getX_px(t, n) { return 64 + (t / n) * (w - 128); }", 1),
        ('let treeHtml = `<div class="tree-container" style="height: ${h}px; max-width:${w}px;">` + svgLines + nodesHtml + `</div>`;',
         'let treeHtml = `<div style="overflow-x:auto; overflow-y:hidden; max-width:100%; margin:2rem 0;"><div style="width:${Math.round(w * k)}px; height:${Math.round(h * k)}px; margin:0 auto;"><div class="tree-container" style="height:${h}px; width:${w}px; max-width:none; margin:0; overflow:visible; transform:scale(${k}); transform-origin:0 0;">` + svgLines + nodesHtml + `</div></div></div>`;', 1),
        ("Déterminer la probabilité risque-neutre et vérifiez l'absence", "Déterminer la probabilité risque-neutre et vérifier l'absence", 2),
        ("arbre binomial à ${p.n} pas d'évolution indépendants (chaque pas", "arbre binomial à ${p.n} pas d'évolution${p.n > 1 ? ' indépendants' : ''} (chaque pas", 1),
        ("binomial tree with ${p.n} independent evolution steps (each step", "binomial tree with ${p.n} ${p.n > 1 ? 'independent evolution steps' : 'evolution step'} (each step", 1),
        ("Notons tout d'abord que le rendement sur chaque sous-période de ${p.dt_months} mois pour l'actif non risqué vérifie $\\\\ee^{",
         "Notons tout d'abord que le facteur de capitalisation de l'actif non risqué sur chaque sous-période de ${p.dt_months} mois vaut $\\\\ee^{", 1),
        ("Let us first note that the return over each sub-period of ${p.dt_months} months for the risk-free asset satisfies $\\\\ee^{",
         "Let us first note that the capitalisation factor of the risk-free asset over each sub-period of ${p.dt_months} months is $\\\\ee^{", 1),
        ("la valeur intrinsèque du <em>put</em> explosera, compensant ainsi la dépréciation de l'action détenue en portefeuille.",
         "la valeur intrinsèque du <em>put</em>, $K - S_T$, compense euro pour euro la baisse de l'action détenue en portefeuille sous le prix d'exercice.", 1),
        ("the intrinsic value of the <em>put</em> will surge, thereby offsetting the depreciation of the stock held in the portfolio.",
         "the intrinsic value of the <em>put</em>, $K - S_T$, offsets euro for euro the fall of the stock held in the portfolio below the strike.", 1),
    ],
    'der3': [
        # notation homogène avec le corrigé : Φ
        ("\\\\(N(d_2)=", "\\\\(\\\\Phi(d_2)=", 2),
        ("\\\\(N(d_1)=", "\\\\(\\\\Phi(d_1)=", 2),
        ("\\\\(N(-d_1)=", "\\\\(\\\\Phi(-d_1)=", 2),
        ("\\\\(N(-d_2)=", "\\\\(\\\\Phi(-d_2)=", 2),
        (">N(d₂) = ", ">Φ(d₂) = ", 1),
        (">N(d₁) = ", ">Φ(d₁) = ", 1),
        ("Lecture de N(d1) et N(d2) sur la densité normale", "Lecture de Φ(d1) et Φ(d2) sur la densité normale", 1),
        ("Reading N(d1) and N(d2) on the normal density", "Reading Φ(d1) and Φ(d2) on the normal density", 1),
    ],
    'der4': [
        # parité call-put : à la monnaie, C − P = S0(1 − e^{−rT}), faible et positif ; un put à 1 € face à un call à 10 € supposerait r ≈ 25 %
        # le call de strike K3 du strangle est celui du condor : même prime C3
        # accord : « 1 euro », « −1 euro »
        ("document.getElementById('context-text').innerHTML = enonceText;",
         "const unEuro = (h) => (document.documentElement.lang === 'en' ? h : h.replace(/(^|[^\\d.,}])1(\\$?) euros/g, (m, a, b) => a + '1' + b + ' euro'));\n    enonceText = unEuro(enonceText);\n    document.getElementById('context-text').innerHTML = enonceText;", 1),
        ("document.getElementById('events-list').innerHTML = htmlEnonce;", "document.getElementById('events-list').innerHTML = unEuro(htmlEnonce);", 1),
        ("document.getElementById('sol-content').innerHTML = solText + svgHtml;", "document.getElementById('sol-content').innerHTML = unEuro(solText) + svgHtml;", 1),
        # primes sans arbitrage : valeur intrinsèque + valeur temps (b aux ailes, a au centre, 0 < a − b < ΔK/2) ;
        # l'ancien tirage donnait des calls dans la monnaie sous leur valeur intrinsèque et des écarts de primes supérieurs à l'écart de strikes
        ("        C3 = randInt(1, 4);\n        C2 = C3 + randInt(3, 6);\n        C1 = C2 + (C2 - C3) + randInt(1, 3);",
         "        C3 = randInt(1, 3);\n        C2 = C3 + randInt(Math.max(1, Math.floor(deltaK / 4)), Math.floor((deltaK - 1) / 2));\n        C1 = deltaK + C3;", 1),
        ("        C4 = randInt(1, 3);\n        C3 = C4 + randInt(2, 4);\n        C2 = C3 + randInt(3, 5);\n        let diff1 = C3 - C4;\n        let diff2 = diff1 + randInt(1, 3);\n        C1 = C2 + diff2;",
         "        C4 = randInt(1, 3);\n        C3 = C4 + randInt(Math.max(1, Math.floor(deltaK / 4)), Math.floor((deltaK - 1) / 2));\n        C2 = C3 + Math.ceil(deltaK / 2);\n        C1 = Math.ceil(1.5 * deltaK) + C4;", 1),
        # parité : put à la monnaie (ou put hors de la monnaie symétrique du call C3) légèrement moins cher que le call
        ("let P2 = minP2;", "let P2 = C2 - 1;", 2),
        ("let PA = randInt(2, 5);\n        let CB = Math.max(1, deltaK - C - PA + randInt(1, 3));", "let CB = C3;\n        let PA = C3 - 1;", 1),
        ("let PA = randInt(2, 5);\n        let CB = Math.max(1, deltaK - D - PA + randInt(1, 3));", "let CB = C3;\n        let PA = C3 - 1;", 1),
        ("<li>Le coût net encaissé à l'initiation vaut $C_1 - C_2 - C_3 + C_4", "<li>Le coût net de mise en place vaut $C_1 - C_2 - C_3 + C_4", 1),
        # butterfly, condor, straddle et strangle parient sur la volatilité, non sur un sens
        ("partagent la même intuition directionnelle", "partagent la même anticipation non directionnelle", 4),
        ("share the same directional intuition", "share the same non-directional view", 3),
    ],
    'der5': [
        # la perte de l'acheteur d'un forward est bornée par F0 × Q (cours nul) ; seule celle du vendeur ne l'est pas
        ("le gain de l'un est la perte de la contrepartie, et aucune des deux pertes n'est bornée.",
         "le gain de l'un est la perte de la contrepartie ; la perte du vendeur n'est pas bornée, celle de l'acheteur l'est par \\\\(F_0\\\\) fois la quantité, atteinte si le cours tombe à zéro.", 1),
        ("one party's gain is the counterparty's loss, and neither loss is bounded.",
         "one party's gain is the counterparty's loss; the seller's loss is unbounded, while the buyer's is capped at \\\\(F_0\\\\) times the quantity, reached if the price falls to zero.", 1),
        ("C'est un montant qui peut sembler négligeable sur une position courte,", "C'est un montant qui peut sembler négligeable sur une détention brève,", 1),
    ],
    'der6': [
        # le modèle de Black pour les swaptions se lit sous la mesure forward-annuité (cf. la légende de la figure), non sous la probabilité risque-neutre
        ("pondérée par la probabilité risque-neutre d'exercice ajustée", "pondérée par la probabilité d'exercice calculée sous une mesure ajustée", 2),
        ("pondérée par la probabilité risque-neutre d'exercice $", "pondérée par la probabilité d'exercice sous la mesure forward-annuité $", 2),
        ("weighted by the adjusted risk-neutral probability of exercise", "weighted by the probability of exercise computed under an adjusted measure", 2),
        ("weighted by the risk-neutral probability of exercise $", "weighted by the probability of exercise under the forward annuity measure $", 2),
    ],
    'der7': [
        # CCS : l'effet de change sur le swap est compensé par celui de la dette en dollars ; pas de « risque résiduel de change »
        ("Cela illustre le risque résiduel de change que porte le <em>mark-to-market</em> du <em>swap</em>, alors même que les notionnels sont contractuellement figés au taux initial $S_0$ : la couverture est parfaite en flux, mais non en valeur instantanée.",
         "Cette variation n'est pas un défaut de couverture : l'effet de change sur le <em>swap</em> est exactement compensé par la variation, en euros, de la valeur de la dette en dollars, dont la jambe USD reproduit les flux ; seul subsiste, pour la position globale, l'effet des taux EUR, propre à toute dette à taux fixe en euros.", 1),
        ("This illustrates the residual currency risk carried by the <em>mark-to-market</em> of the <em>swap</em>, even though the notionals are contractually fixed at the initial rate $S_0$: the hedge is perfect in cash-flow terms, but not in instantaneous value.",
         "This change is not a hedging failure: the currency effect on the <em>swap</em> is exactly offset by the change, in euros, in the value of the dollar debt, whose flows the USD leg replicates; for the overall position, only the effect of EUR rates remains, as for any fixed-rate euro debt.", 1),
        # CDS : perte espérée, non certaine
        ("le vendeur subirait une perte certaine en valeur présente de", "le vendeur subirait une perte espérée, en valeur présente, de", 1),
        ("the seller would incur a certain present-value loss of", "the seller would incur an expected present-value loss of", 1),
        # matières premières : la pente de la courbe à terme ne traduit pas une « anticipation de baisse des prix forward »
        ("de la courbe : le marché anticipe une baisse des prix <em>forward</em> sur les neuf prochains mois.",
         "de la courbe : les prix à terme décroissent avec l'échéance, le rendement d'opportunité (<em>convenience yield</em>) de la détention physique l'emportant sur les coûts de portage et de stockage.", 1),
        ("de la courbe : le marché anticipe une hausse des prix <em>forward</em> sur les neuf prochains mois, laquelle intègre notamment les coûts de portage et de stockage.",
         "de la courbe : les prix à terme croissent avec l'échéance, sous l'effet des coûts de portage et de stockage.", 1),
        ("of the curve: the market anticipates a decline in <em>forward</em> prices over the next nine months.",
         "of the curve: forward prices decline with maturity, as the convenience yield of physical holdings outweighs carry and storage costs.", 1),
        ("of the curve: the market anticipates a rise in <em>forward</em> prices over the next nine months, which notably incorporates carry and storage costs.",
         "of the curve: forward prices rise with maturity, reflecting carry and storage costs.", 1),
        # cohérence avec la valorisation de la jambe variable par N(1 − P(0,3)) : la jambe €STR d'un OIS paie l'€STR composé sur la période, connu en fin de période
        (" À cette même date, l'€STR s'établit à ${fPN(d.estr0,2)}.", "", 1),
        (" On that same date, €STR stands at ${fPN(d.estr0,2)}.", "", 1),
        ("À la fin de l'année N (un an après la mise en place), l'€STR constaté le 1<sup>er</sup> janvier N était de ${fPN(d.estr0,2)}.",
         "À la fin de l'année N (un an après la mise en place), l'€STR composé sur l'année N ressort à ${fPN(d.estr0,2)}.", 1),
        ("At the end of year N (one year after inception), the €STR observed on January 1, N was ${fPN(d.estr0,2)}.",
         "At the end of year N (one year after inception), €STR compounded over year N comes out at ${fPN(d.estr0,2)}.", 1),
        ("Le taux variable de la première période a été fixé à la mise en place, au niveau de l'€STR constaté le 1<sup>er</sup> janvier N, soit ${fPN(d.estr0,2)}.",
         "Le taux variable de la première période est l'€STR composé sur l'année N, connu en fin de période, soit ${fPN(d.estr0,2)} ; c'est cette convention (paiement en fin de période d'un taux constaté sur la période) qui permet de valoriser la jambe variable par $N\\\\,(1 - P(0,3))$ à la question précédente.", 1),
        ("The floating rate for the first period was set at inception, at the €STR observed on January 1, N, that is ${fPN(d.estr0,2)}.",
         "The floating rate for the first period is €STR compounded over year N, known at the end of the period, that is ${fPN(d.estr0,2)}; this convention (payment at the end of the period of a rate observed over the period) is what allows the floating leg to be valued at $N\\\\,(1 - P(0,3))$ in the previous question.", 1),
    ],
    'der8': [
        # « −0 » dans les tableaux (contribution de véga nulle calculée à 1e−12 près)
        ("    if (!isFinite(num)) return \"—\";\n    return num.toLocaleString(", "    if (!isFinite(num)) return \"—\";\n    if (Number(num.toFixed(dec)) === 0) num = 0;\n    return num.toLocaleString(", 1),
        ("    const sign = num < 0 ? \"-\" : \"\";\n    const parts = Math.abs(num).toFixed(dec).split('.');", "    const sign = (num < 0 && Number(num.toFixed(dec)) !== 0) ? \"-\" : \"\";\n    const parts = Math.abs(num).toFixed(dec).split('.');", 1),
        # la position peut être vendeuse : le gamma scalping est le point de vue de l'acheteur
        ("Ensuite, la stratégie décrite est le mécanisme du <em>gamma scalping</em> : un opérateur acheteur de gamma qui rééquilibre sa couverture achète mécaniquement le sous-jacent quand il baisse et le vend quand il monte, et monétise ainsi la volatilité réalisée.",
         "Ensuite, la couverture dynamique décrite ici est, vue du côté acheteur, le mécanisme du <em>gamma scalping</em> : un opérateur acheteur de gamma qui rééquilibre sa couverture achète mécaniquement le sous-jacent quand il baisse et le vend quand il monte, et monétise ainsi la volatilité réalisée ; un vendeur de gamma fait l'inverse, vend quand le sous-jacent baisse et rachète quand il monte, et paie ainsi la volatilité réalisée.", 1),
        ("Second, the strategy described is the mechanism of <em>gamma scalping</em>: a trader long gamma who rebalances the hedge mechanically buys the underlying when it falls and sells it when it rises, thereby monetising realised volatility.",
         "Second, the dynamic hedge described here is, seen from the buyer's side, the mechanism of <em>gamma scalping</em>: a trader long gamma who rebalances the hedge mechanically buys the underlying when it falls and sells it when it rises, thereby monetising realised volatility; a trader short gamma does the opposite, selling when the underlying falls and buying back when it rises, thereby paying realised volatility.", 1),
    ],
    'fin1': [
        # les charges financières entrent dans la CAF : seules les opérations en capital en sont exclues
        ("à l'exclusion stricte des flux liés au cycle d'investissement ou de financement (comme les plus-values de cession)",
         "à l'exclusion des opérations en capital (produits de cession et valeur nette comptable des éléments d'actif cédés, quote-part des subventions d'investissement virée au résultat), les produits et charges financiers restant, eux, pris en compte", 1),
        ("strictly excluding the flows linked to the investment or financing cycle (such as gains on disposals)",
         "excluding capital transactions (disposal proceeds and net book value of assets sold, share of investment grants released to income), whereas financial income and expenses are included", 1),
    ],
    'fin2': [
        # les impôts et taxes, reclassés en consommations, sont déjà déduits de la VA retraitée : les compter dans la part de l'État les comptait deux fois
        ("    let IS = amt_etat - IT;\n",
         "    let IS = amt_etat - IT;\n    amt_etat = IS; amt_ent = amt_ent + IT;\n    part_etat_pct = amt_etat / VA_retr; part_ent_pct = amt_ent / VA_retr;\n", 1),
        ('<td class="txt-left">Impôts et taxes + impôts sur les bénéfices<br>($${texI(IT)} + ${texI(IS)}$)</td>',
         '<td class="txt-left">Impôt sur les bénéfices (les impôts et taxes, reclassés en consommations, sont déjà déduits de la VA retraitée)</td>', 1),
        ('<td class="txt-left">Taxes and similar payments + corporate income tax<br>($${texI(IT)} + ${texI(IS)}$)</td>',
         '<td class="txt-left">Corporate income tax (taxes and similar payments, reclassified as external consumption, are already deducted from restated value added)</td>', 1),
        # commentaires : « plus de 50 % » pour 50 % exactement, « près d'un quart » pour 20 %, jugements non étayés
        ("commentRepart = `On constate que l'essentiel de la richesse créée (plus de $${texI(part_perso_pct*100)}\\\\,\\\\%$) est capté par le facteur travail. Cette forte intensité salariale est typique des secteurs de main-d'œuvre.`;",
         "commentRepart = `Le facteur travail capte au moins la moitié de la richesse créée ($${texI(part_perso_pct*100)}\\\\,\\\\%$) : le personnel est, de loin, le premier bénéficiaire de la valeur ajoutée.`;", 1),
        ("commentRepart = `Le facteur travail absorbe environ $${texI(part_perso_pct*100)}\\\\,\\\\%$ de la valeur ajoutée, ce qui indique une entreprise potentiellement très capitalistique (fortement automatisée).`;",
         "commentRepart = `Le facteur travail absorbe environ $${texI(part_perso_pct*100)}\\\\,\\\\%$ de la valeur ajoutée, une part relativement faible, qui peut traduire une activité capitalistique.`;", 1),
        ("commentRepart += ` La pression actionnariale est par ailleurs très forte, puisque les associés s'arrogent près d'un quart de la richesse sous forme de dividendes.`;",
         "commentRepart += ` La rémunération des associés est par ailleurs élevée : ils perçoivent $${texI(part_assoc_pct*100)}\\\\,\\\\%$ de la richesse créée sous forme de dividendes.`;", 1),
        ("commentRepart = `We observe that most of the wealth created (more than $${texI(part_perso_pct*100)}\\\\,\\\\%$) is captured by the labour factor. Such a high wage intensity is typical of labour-intensive sectors.`;",
         "commentRepart = `The labour factor captures at least half of the wealth created ($${texI(part_perso_pct*100)}\\\\,\\\\%$): staff are by far the main beneficiaries of value added.`;", 1),
        ("commentRepart = `The labour factor absorbs about $${texI(part_perso_pct*100)}\\\\,\\\\%$ of the value added, which points to a potentially very capital-intensive (highly automated) company.`;",
         "commentRepart = `The labour factor absorbs about $${texI(part_perso_pct*100)}\\\\,\\\\%$ of the value added, a relatively low share that may reflect a capital-intensive business.`;", 1),
        ("commentRepart += ` Shareholder pressure is moreover very strong, since the shareholders claim close to a quarter of the wealth in the form of dividends.`;",
         "commentRepart += ` The shareholders' remuneration is moreover high: they receive $${texI(part_assoc_pct*100)}\\\\,\\\\%$ of the wealth created in the form of dividends.`;", 1),
    ],
    'fin3': [
        ("l'équipement est utilisé depuis ${cb_elapsed} an(s).", "l'équipement est utilisé depuis ${cb_elapsed} an${cb_elapsed > 1 ? 's' : ''}.", 1),
        ("the equipment has been in use for ${cb_elapsed} year(s).", "the equipment has been in use for ${cb_elapsed} year${cb_elapsed > 1 ? 's' : ''}.", 1),
    ],
    'fin4': [
        # le commentaire annonce 50 à 90 jours de CA, le code en tirait 5 à 9 (CA démesuré : 16 fois le total du bilan)
        ("let ca_ratio = randInt(50, 90) / 10; // BFRE représentera entre 50 et 90 jours", "let ca_ratio = randInt(50, 90); // BFRE représentera entre 50 et 90 jours", 1),
        # l'endettement n'expose au risque de taux que s'il est à taux variable
        ("Cela l'expose à un fort risque de taux et limite ses futures levées de fonds.", "Cela réduit sa capacité d'endettement supplémentaire et la rend plus dépendante des conditions de crédit.", 1),
        ("This exposes it to a high interest rate risk and limits its future fundraising.", "This reduces its additional borrowing capacity and makes it more dependent on credit conditions.", 1),
    ],
    'fin5': [
        # cohérence des données : ventes TTC = CA HT × 1,2 et achats TTC = (CMV + variation de stock) × 1,2 (tirages indépendants : ventes TTC inférieures au CA HT)
        ("    let achats_ttc_N1 = randInt(20000, 24000) * 1000;\n    let ventes_ttc_N1 = randInt(17000, 21000) * 1000;",
         "    let achats_ttc_N1 = Math.round((cout_march_N1 + stock_fin_N1 - stock_ini_N1) * 1.2 / 1000) * 1000;\n    let ventes_ttc_N1 = Math.round(ca_ht_N1 * 1.2 / 1000) * 1000;", 1),
        ("    let achats_ttc_N = Math.round(achats_ttc_N1 * (randInt(90, 110)/100));\n    let ventes_ttc_N = Math.round(ventes_ttc_N1 * (randInt(120, 150)/100));",
         "    let achats_ttc_N = Math.round((cout_march_N + stock_fin_N - stock_fin_N1) * 1.2 / 1000) * 1000;\n    let ventes_ttc_N = Math.round(ca_ht_N * 1.2 / 1000) * 1000;", 1),
        # « Toutefois » quel que soit le sens de l'évolution
        ("Toutefois, rapporté au niveau d'activité, le poids relatif du besoin représente ${texI(jours_N)} jours de chiffre d'affaires, ce qui traduit une ${jours_N < jours_N1 ? \"amélioration de l'efficacité opérationnelle (les besoins progressent moins vite que le CA)\"",
         "Rapporté au niveau d'activité, le besoin passe de ${texI(jours_N1)} à ${texI(jours_N)} jours de chiffre d'affaires, ce qui traduit une ${jours_N < jours_N1 ? \"amélioration de l'efficacité opérationnelle (le besoin évolue moins vite que le chiffre d'affaires)\"", 1),
        ("However, related to the level of activity, the relative weight of the requirement represents ${texI(jours_N)} days of revenue, which reflects ${jours_N < jours_N1 ? \"an improvement in operating efficiency (the requirements grow more slowly than revenue)\"",
         "Related to the level of activity, the requirement moves from ${texI(jours_N1)} to ${texI(jours_N)} days of revenue, which reflects ${jours_N < jours_N1 ? \"an improvement in operating efficiency (the requirement changes more slowly than revenue)\"", 1),
        # recommandations cohérentes avec le diagnostic
        ("Afin de réduire son besoin en fonds de roulement, la société devra envisager une politique de relance clients plus ferme (par exemple une offre d'escomptes pour paiement comptant) et tenter d'allonger contractuellement ses conditions de règlement fournisseurs.",
         "${(rot_cli_N > sect_cli_N || rot_fourn_N < sect_fourn_N) ? `Afin de réduire son besoin en fonds de roulement, la société pourra ${rot_cli_N > sect_cli_N ? \"mener une politique de relance clients plus ferme (par exemple une offre d'escompte pour paiement comptant)\" : \"\"}${(rot_cli_N > sect_cli_N && rot_fourn_N < sect_fourn_N) ? \" et \" : \"\"}${rot_fourn_N < sect_fourn_N ? \"négocier des délais de règlement fournisseurs plus longs, dans la limite des délais légaux\" : \"\"}.` : \"Ses délais clients et fournisseurs se comparant favorablement au secteur, la société doit surtout préserver ces conditions.\"}", 1),
        ("In order to reduce its working capital requirement, the company will have to consider a firmer customer follow-up policy (for instance offering discounts for cash payment) and try to lengthen its supplier payment terms contractually.",
         "${(rot_cli_N > sect_cli_N || rot_fourn_N < sect_fourn_N) ? `In order to reduce its working capital requirement, the company may ${rot_cli_N > sect_cli_N ? \"pursue a firmer customer follow-up policy (for instance offering a discount for cash payment)\" : \"\"}${(rot_cli_N > sect_cli_N && rot_fourn_N < sect_fourn_N) ? \" and \" : \"\"}${rot_fourn_N < sect_fourn_N ? \"negotiate longer supplier payment terms, within the statutory limits\" : \"\"}.` : \"As its customer and supplier payment periods compare favourably with the sector, the company should above all preserve these terms.\"}", 1),
        ("L'ensemble des actifs à court terme suffit amplement à couvrir", "L'ensemble des actifs à court terme suffit à couvrir", 1),
        ("All the short-term assets amply suffice to cover", "All the short-term assets suffice to cover", 1),
    ],
    'fin6': [
        ("dans l'entreprises", "dans l'entreprise", 1),
        ("a détruit son fonds de roulement", "a réduit son fonds de roulement", 2),
    ],
    'fin7': [
        # article R. 232-2 du code de commerce : 300 salariés ou plus, ou CA égal ou supérieur à 18 M€
        ("les sociétés dépassant trois cents salariés ou dix-huit millions d'euros de chiffre d'affaires hors taxes", "les sociétés comptant au moins trois cents salariés ou réalisant au moins dix-huit millions d'euros de chiffre d'affaires hors taxes", 1),
        ("companies exceeding three hundred employees or eighteen million euros of revenue excluding tax", "companies with at least three hundred employees or at least eighteen million euros of revenue excluding tax", 1),
        # la charge d'intérêts, déductible, modifierait la trésorerie par l'économie d'impôt
        ("ce qui minorerait légèrement la CAF de N + 1 sans modifier la trésorerie", "ce qui minorerait légèrement la CAF de N + 1, la trésorerie n'étant affectée que par l'économie d'impôt correspondante", 1),
        ("which would slightly reduce the N + 1 cash flow capacity without changing the cash position.", "which would slightly reduce the N + 1 cash flow capacity, the cash position being affected only by the corresponding tax saving.", 1),
        # IFRS 16 inscrit le crédit-bail au bilan
        ("sans alourdir l'endettement affiché", "sans alourdir l'endettement affiché dans les comptes sociaux (les normes IFRS inscrivent en revanche ce contrat au bilan)", 1),
        ("without increasing reported debt", "without increasing the debt reported in the statutory accounts (IFRS, by contrast, brings the lease onto the balance sheet)", 1),
    ],
    'fin8': [
        # « l'investissement est supérieur à ce que l'exploitation peut porter » alors que le free cash flow est positif
        ("    else if (sA && !sI && sF)\n",
         "    else if (sA && !sI && sF && FNTA + FNTI >= 0)\n        equilibre = { fr: \"L'activité finance à elle seule les investissements de l'exercice, et l'entreprise lève néanmoins des ressources externes nettes : la trésorerie s'accroît d'autant. Ce renforcement de la liquidité est confortable mais a un coût ; il ne se justifie que par un investissement à venir ou par la volonté de constituer une réserve de sécurité.\",\n                      en: \"Operations alone finance the year's investment, and the company nevertheless raises net external resources: cash rises accordingly. This strengthening of liquidity is comfortable but costly; it is justified only by a forthcoming investment or by the wish to build a safety reserve.\" };\n    else if (sA && !sI && sF)\n", 1),
        # augmentation de capital entièrement par incorporation de réserves
        ("Celle-ci s'élève à ${M(D.AK + D.AKres)} au total, mais ${M(D.AKres)} proviennent d'une incorporation de réserves : cette opération est un simple jeu d'écritures au sein des capitaux propres, qui ne procure aucune trésorerie nouvelle à l'entreprise. Seuls les ${M(D.AK)} d'apports nouveaux constituent un flux de trésorerie.",
         "${D.AK > 0 ? `Celle-ci s'élève à ${M(D.AK + D.AKres)} au total, dont ${M(D.AKres)} par incorporation de réserves : cette opération est un simple jeu d'écritures au sein des capitaux propres, qui ne procure aucune trésorerie nouvelle à l'entreprise. Seuls les ${M(D.AK)} d'apports nouveaux constituent un flux de trésorerie.` : `Celle-ci, de ${M(D.AKres)}, procède en totalité d'une incorporation de réserves : cette opération est un simple jeu d'écritures au sein des capitaux propres, qui ne procure aucune trésorerie nouvelle à l'entreprise et ne figure donc pas dans le flux de financement.`}", 1),
        ("It amounts to ${M(D.AK + D.AKres)} in total, but ${M(D.AKres)} arises from a capitalisation of reserves: that transaction is a mere reclassification within equity and brings no new cash into the company. Only the ${M(D.AK)} of fresh contributions constitutes a cash flow.",
         "${D.AK > 0 ? `It amounts to ${M(D.AK + D.AKres)} in total, of which ${M(D.AKres)} arises from a capitalisation of reserves: that transaction is a mere reclassification within equity and brings no new cash into the company. Only the ${M(D.AK)} of fresh contributions constitutes a cash flow.` : `It amounts to ${M(D.AKres)} and arises entirely from a capitalisation of reserves: that transaction is a mere reclassification within equity, brings no new cash into the company and therefore does not appear in the financing cash flow.`}", 1),
        # « les créances augmentent de 0 € »
        ("Hors exploitation, les créances ${D.dCH >= 0 ? \"augmentent\" : \"diminuent\"} de ${M(Math.abs(D.dCH))} et les dettes ${D.dPH >= 0 ? \"augmentent\" : \"diminuent\"} de ${M(Math.abs(D.dPH))} :",
         "Hors exploitation, les créances ${D.dCH === 0 ? \"sont stables\" : (D.dCH > 0 ? \"augmentent de \" : \"diminuent de \") + M(Math.abs(D.dCH))} et les dettes ${D.dPH === 0 ? \"sont stables\" : (D.dPH > 0 ? \"augmentent de \" : \"diminuent de \") + M(Math.abs(D.dPH))} :", 1),
        ("On the non-operating side, receivables ${D.dCH >= 0 ? \"rose\" : \"fell\"} by ${M(Math.abs(D.dCH))} and payables ${D.dPH >= 0 ? \"rose\" : \"fell\"} by ${M(Math.abs(D.dPH))}:",
         "On the non-operating side, receivables ${D.dCH === 0 ? \"were stable\" : (D.dCH > 0 ? \"rose by \" : \"fell by \") + M(Math.abs(D.dCH))} and payables ${D.dPH === 0 ? \"were stable\" : (D.dPH > 0 ? \"rose by \" : \"fell by \") + M(Math.abs(D.dPH))}:", 1),
        # règlement ANC n° 2022-06 (exercices ouverts à compter du 1er janvier 2025), art. 911-1
        ("le plan comptable général se borne à en autoriser la présentation en annexe, à titre facultatif.",
         "le plan comptable général se borne à en autoriser la présentation en annexe, à titre facultatif ; depuis le règlement ANC n° 2022-06, applicable aux exercices ouverts à compter du 1<sup>er</sup> janvier 2025, il est toutefois préconisé d'établir sous cette forme le tableau de financement que doivent produire les entreprises soumises au dispositif de prévention des difficultés.", 1),
        ("the general accounting plan merely permits its presentation in the notes, on an optional basis.",
         "the general accounting plan merely permits its presentation in the notes, on an optional basis; since ANC regulation no. 2022-06, applicable to financial years beginning on or after 1 January 2025, it is however recommended that the statement of sources and applications of funds required from companies subject to the business-difficulty prevention rules be prepared in this form.", 1),
    ],
    'gest2': [
        ("${Math.ceil(srVol)} unités</strong>", "${fmtInt(Math.ceil(srVol))} unités</strong>", 1),
        ("${Math.ceil(srVol)} units</strong>", "${fmtInt(Math.ceil(srVol))} units</strong>", 1),
    ],
    'gest3': [
        # séparateur des milliers (« 1200 unités »)
        ("function formatMoney(num) {", "function fmtInt(num) { return num.toLocaleString(I18N[LANG].locale); }\nfunction formatMoney(num) {", 1),
        ("${qtyBase} unités", "${fmtInt(qtyBase)} unités", 3),
        ("${qtyBase} units", "${fmtInt(qtyBase)} units", 3),
    ],
    'gest4': [
        # « 450 000 € − -50 000 € »
        ("${formatMoney(r)} − ${formatMoney(diff[i])} = ${formatMoney(resCG[i])}", "${formatMoney(r)} − ${diff[i] < 0 ? '(' + formatMoney(diff[i]).replace('-', '−') + ')' : formatMoney(diff[i])} = ${formatMoney(resCG[i])}", 2),
    ],
    'gest5': [
        # le CUMP permanent et le CUMP de période viennent de donner deux résultats différents : l'égalité ne vaut qu'à valorisation identique
        ("Les deux systèmes conduisent au même résultat comptable", "À valorisation des stocks identique, les deux systèmes conduisent au même résultat comptable", 1),
        ("Both systems lead to the same accounting profit", "For the same inventory valuation, both systems lead to the same accounting profit", 1),
    ],
    'gest6': [
        # valeurs en vigueur en 2026 : IS à taux réduit 15 %, PFU 31,4 % (LFSS 2026), micro-social BNC 25,6 % (décret n° 2025-943), VL 2,2 %, TVA 20 %, franchise services 37 500 €
        ("const PRESET = { is: 15, flat: 33, micro: 26.3, ir: 2.2, tva: 20, seuil: 37500 };", "const PRESET = { is: 15, flat: 31.4, micro: 25.6, ir: 2.2, tva: 20, seuil: 37500 };", 1),
        ('<span data-k="k-preset">Valeurs du cours</span>', '<span data-k="k-preset">Valeurs en vigueur (2026)</span>', 1),
        ('"k-preset": "Valeurs du cours",', '"k-preset": "Valeurs en vigueur (2026)",', 1),
        ('"k-preset": "Course values",', '"k-preset": "Values in force (2026)",', 1),
        # les taux tirés au hasard étaient présentés comme « applicables »
        ('data-k="k-params">Paramètres fiscaux et sociaux applicables</p>', 'data-k="k-params">Paramètres fiscaux et sociaux retenus</p>', 1),
        ('"k-params": "Paramètres fiscaux et sociaux applicables",', '"k-params": "Paramètres fiscaux et sociaux retenus",', 1),
        ('"k-params": "Applicable tax and social security parameters",', '"k-params": "Tax and social security parameters used",', 1),
        ("<tr><td class=\"txt-left\">Seuil de chiffre d'affaires de la franchise en base de TVA</td><td class=\"pct\">${formatMoney(D.seuilTVA)}</td></tr>",
         "<tr><td class=\"txt-left\">Seuil de chiffre d'affaires de la franchise en base de TVA</td><td class=\"pct\">${formatMoney(D.seuilTVA)}</td></tr>\n      <tr><td class=\"txt-left\" colspan=\"2\" style=\"font-weight:400;\">Sauf chargement des valeurs en vigueur, ces taux sont fictifs. En 2026 : impôt sur les sociétés au taux réduit de 15 % jusqu'à 42 500 € de bénéfice, prélèvement forfaitaire unique de 31,4 %, cotisations micro-sociales des prestations de services BNC de 25,6 %, versement libératoire de 2,2 %, TVA au taux normal de 20 %, franchise en base de 37 500 € pour les prestations de services.</td></tr>", 1),
        ("<tr><td class=\"txt-left\">Turnover threshold for the VAT basic exemption</td><td class=\"pct\">${formatMoney(D.seuilTVA)}</td></tr>",
         "<tr><td class=\"txt-left\">Turnover threshold for the VAT basic exemption</td><td class=\"pct\">${formatMoney(D.seuilTVA)}</td></tr>\n      <tr><td class=\"txt-left\" colspan=\"2\" style=\"font-weight:400;\">Unless the values in force are loaded, these rates are fictitious. In 2026: corporate income tax at the reduced rate of 15% up to €42,500 of profit, single flat-rate levy of 31.4%, micro-social contributions on BNC services of 25.6%, flat-rate income tax settlement of 2.2%, standard VAT rate of 20%, VAT basic exemption threshold of €37,500 for services.</td></tr>", 1),
    ],
    # 'gest6' (suite, 17 décembre 2026, 11 h 19-11 h 25) : l'énoncé n° 1 reprend les valeurs en vigueur en 2026, les autres restent tirés au hasard ;
    # corrigé rédigé en phrases liées (aucune formule enchaînée à une autre sans transition), textes dans redactions/
    'gest7': [
        # le scénario de la question suivante est un report, non une suppression ; « 100 %… le solde revenant au cycle » se contredisait
        ("La comparaison des deux scénarios de la question suivante permet de les départager : en l'absence de l'investissement, le point bas",
         "Un budget établi sans l'investissement permet de les départager : le point bas", 1),
        ("L'investissement explique donc ${fmtNb(Math.min(100, Math.abs(D.sansInv.minVal - B.minVal) / Math.abs(B.minVal) * 100), 0)} % de la dégradation, le solde revenant au cycle d'exploitation lui-même.",
         "${D.sansInv.minVal >= 0 ? `L'investissement explique donc à lui seul le passage en position débitrice : sans lui, le cycle d'exploitation, malgré sa saisonnalité, ne ferait pas descendre la trésorerie sous zéro.` : `L'investissement explique donc ${fmtNb(Math.abs(D.sansInv.minVal - B.minVal) / Math.abs(B.minVal) * 100, 0)} % de la dégradation, le reste revenant au cycle d'exploitation lui-même.`}", 1),
        ("Comparing the two scenarios in the next question settles the point: without the investment, the low point",
         "A budget drawn up without the investment settles the point: the low point", 1),
        ("The investment therefore explains ${fmtNb(Math.min(100, Math.abs(D.sansInv.minVal - B.minVal) / Math.abs(B.minVal) * 100), 0)}% of the deterioration, the remainder being attributable to the operating cycle itself.",
         "${D.sansInv.minVal >= 0 ? `The investment alone therefore explains why the account goes overdrawn: without it, the operating cycle, despite its seasonality, would not push cash below zero.` : `The investment therefore explains ${fmtNb(Math.abs(D.sansInv.minVal - B.minVal) / Math.abs(B.minVal) * 100, 0)}% of the deterioration, the remainder being attributable to the operating cycle itself.`}", 1),
    ],
    'gest8': [
        # article partitif : « des cuir pleine fleur », « des alliage de cuivre »
        ("même matière première, des ${p.matiere} :", "même matière première, ${p.matiere} :", 1),
        ('matiere: "panneaux de hêtre massif"', 'matiere: "des panneaux de hêtre massif"', 1),
        ('matiere: "alliage de cuivre"', 'matiere: "un alliage de cuivre"', 1),
        ('matiere: "granulés de polypropylène"', 'matiere: "des granulés de polypropylène"', 1),
        ('matiere: "cuir pleine fleur"', 'matiere: "du cuir pleine fleur"', 1),
        ('matiere: "calcin et sable siliceux"', 'matiere: "du calcin et du sable siliceux"', 1),
        ("matiere: \"tôle d'acier galvanisé\"", "matiere: \"de la tôle d'acier galvanisé\"", 1),
    ],
}


for _c, _l in [
    # Question 3 : un seul encadré numéroté 3, puis les sous-questions a, b, c (remarque de l'auteur, 18 décembre 2026, 1 h 26)
    ('cycl5', [
        ('<span class="sol-sub">3.a. Écart de niveau de vie en ${D.y2}</span>\n',
         '<span class="sol-sub">3. Écart de niveau de vie et durée du rattrapage</span>\n        <p><strong>a)</strong> Écart de niveau de vie en ${D.y2}.</p>\n', 1),
        ('</div>`;\n\n      /* ---------- Q3b ---------- */\n      s += `<div class="calc-box">\n        <span class="sol-sub">3.b. Durée du rattrapage avec un taux de ${D.rc1}&nbsp;%</span>\n',
         '\n        <p style="margin-top:1.4rem;"><strong>b)</strong> Durée du rattrapage avec un taux de ${D.rc1}&nbsp;%.</p>`;\n\n      /* ---------- Q3b ---------- */\n      s += `\n', 1),
        ('</div>`;\n\n      /* ---------- Q3c ---------- */\n      s += `<div class="calc-box">\n        <span class="sol-sub">3.c. Durée du rattrapage avec un taux de ${D.rc2}&nbsp;%</span>\n',
         '\n        <p style="margin-top:1.4rem;"><strong>c)</strong> Durée du rattrapage avec un taux de ${D.rc2}&nbsp;%.</p>`;\n\n      /* ---------- Q3c ---------- */\n      s += `\n', 1),
        ('<span class="sol-sub">3.a. Gap in living standards in ${D.y2}</span>\n',
         '<span class="sol-sub">3. Gap in living standards and catch-up time</span>\n        <p><strong>a)</strong> Gap in living standards in ${D.y2}.</p>\n', 1),
        ('</div>`;\n\n      s += `<div class="calc-box">\n        <span class="sol-sub">3.b. Catch-up time at ${D.rc1}%</span>\n',
         '\n        <p style="margin-top:1.4rem;"><strong>b)</strong> Catch-up time at ${D.rc1}%.</p>`;\n\n      s += `\n', 1),
        ('</div>`;\n\n      s += `<div class="calc-box">\n        <span class="sol-sub">3.c. Catch-up time at ${D.rc2}%</span>\n',
         '\n        <p style="margin-top:1.4rem;"><strong>c)</strong> Catch-up time at ${D.rc2}%.</p>`;\n\n      s += `\n', 1),
    ]),
]:
    CORR.setdefault(_c, []).extend(_l)


def appliquer(dossier, verbeux=True):
    for code, lst in CORR.items():
        f = os.path.join(dossier, code + '.html')
        s = open(f, encoding='utf-8').read()
        for a, b, n in lst:
            c = s.count(a)
            if c == 0 and s.count(b) >= 1:
                continue            # déjà appliquée
            if a in b and s.count(b) >= n:
                continue            # déjà appliquée (le remplacement contient le motif)
            if c != n and verbeux:
                print(f'CORRECTION {code} : {c} occurrence(s) au lieu de {n} : {a[:60]}')
            s = s.replace(a, b)
        open(f, 'w', encoding='utf-8').write(s)


# --- gest6 : énoncé n° 1 aux valeurs 2026 et corrigé détaillé (demande de l'auteur, 17 décembre 2026) ---
def _lire(nom):
    return open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'redactions', nom), encoding='utf-8').read()

CORR['gest6'] += [
    ("const tIS     = readParam('p-is',    () => randInt(150, 250) / 10);", "const tIS     = readParam('p-is',    () => currentSeed === 1 ? PRESET.is : randInt(150, 250) / 10);", 1),
    ("const tFlat   = readParam('p-flat',  () => randInt(280, 340) / 10);", "const tFlat   = readParam('p-flat',  () => currentSeed === 1 ? PRESET.flat : randInt(280, 340) / 10);", 1),
    ("const tMicro  = readParam('p-micro', () => randInt(210, 275) / 10);", "const tMicro  = readParam('p-micro', () => currentSeed === 1 ? PRESET.micro : randInt(210, 275) / 10);", 1),
    ("const tIR     = readParam('p-ir',    () => randInt(10, 25) / 10);", "const tIR     = readParam('p-ir',    () => currentSeed === 1 ? PRESET.ir : randInt(10, 25) / 10);", 1),
    ("const tTVA    = readParam('p-tva',   () => [5.5, 10, 20][randInt(0, 2)]);", "const tTVA    = readParam('p-tva',   () => currentSeed === 1 ? PRESET.tva : [5.5, 10, 20][randInt(0, 2)]);", 1),
    ("const seuilTVA= readParam('p-seuil', () => randInt(340, 400) * 100);", "const seuilTVA= readParam('p-seuil', () => currentSeed === 1 ? PRESET.seuil : randInt(340, 400) * 100);\n    const officiel = [tIS, tFlat, tMicro, tIR, tTVA, seuilTVA].join('|') === [PRESET.is, PRESET.flat, PRESET.micro, PRESET.ir, PRESET.tva, PRESET.seuil].join('|');", 1),
    ("benefice, netSASU, netMicro, ecart, sasuWins, beneficeAboveISCap };", "benefice, netSASU, netMicro, ecart, sasuWins, beneficeAboveISCap, officiel };", 1),
    ("style=\"font-weight:400;\">Sauf chargement des valeurs en vigueur, ces taux sont fictifs. En 2026 : ",
     "style=\"font-weight:400;\">${D.officiel ? `Ces taux sont ceux en vigueur en 2026 : ` : `Sauf chargement des valeurs en vigueur, ces taux sont fictifs. En 2026 : `}", 1),
    ("style=\"font-weight:400;\">Unless the values in force are loaded, these rates are fictitious. In 2026: ",
     "style=\"font-weight:400;\">${D.officiel ? `These are the rates in force in 2026: ` : `Unless the values in force are loaded, these rates are fictitious. In 2026: `}", 1),
    (_lire('gest6_corrige_1_ancien.txt'), _lire('gest6_corrige_1_neuf.txt'), 1),
    (_lire('gest6_corrige_2_ancien.txt'), _lire('gest6_corrige_2_neuf.txt'), 1),
]


if __name__ == '__main__':
    appliquer(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'generateurs_src'))

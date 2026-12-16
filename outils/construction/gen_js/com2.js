/* Générateur com2 : le modèle d'Heckscher-Ohlin-Samuelson à coefficients fixes */
const GEN = {
  construire: function (o) {
    const niv = o.niveau === 'auto' ? (random() < 0.5 ? '1' : '2') : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 4000) {
      d = {};
      d.aLX = randInt(1, 3); d.aKX = randInt(2, 6); d.aLY = randInt(2, 6); d.aKY = randInt(1, 3);
      d.kX = d.aKX / d.aLX; d.kY = d.aKY / d.aLY;
      if (d.kX < 1.5 * d.kY) continue;
      d.w = randInt(2, 12); d.r = randInt(2, 12);
      d.PX = d.aLX * d.w + d.aKX * d.r; d.PY = d.aLY * d.w + d.aKY * d.r;
      d.X = randInt(2, 20) * 5; d.Y = randInt(2, 20) * 5;
      d.L = d.aLX * d.X + d.aLY * d.Y; d.K = d.aKX * d.X + d.aKY * d.Y;
      d.D = d.aLX * d.aKY - d.aKX * d.aLY;           // < 0
      d.p = pick([5, 10, 15, 20]);
      d.PX2 = d.PX * (1 + d.p / 100);
      d.w2 = (d.PX2 * d.aKY - d.PY * d.aKX) / d.D; d.r2 = (d.aLX * d.PY - d.aLY * d.PX2) / d.D;
      d.k = pick([5, 10, 20]);
      d.K2 = d.K * (1 + d.k / 100);
      d.X2 = (d.L * d.aKY - d.K2 * d.aLY) / d.D; d.Y2 = (d.aLX * d.K2 - d.aKX * d.L) / d.D;
      ok = d.w2 > 0.2 && d.Y2 > 0.5 && Math.abs(arr(d.PX2, 2) - d.PX2) < 1e-9;
      if (ok && niv === '2') {
        d.XF = randInt(2, 20) * 5; d.YF = randInt(2, 20) * 5;
        d.LF = d.aLX * d.XF + d.aLY * d.YF; d.KF = d.aKX * d.XF + d.aKY * d.YF;
        ok = d.KF / d.LF < 0.85 * d.K / d.L && d.XF / d.YF < d.X / d.Y;
      }
    }
    const pays = pick(['la Lusitanie', 'la Bétique', 'l’Armorique']), autre = pick(['la Dacie', 'la Pannonie', 'la Mésie']);
    const Pays = pays.charAt(0).toUpperCase() + pays.slice(1);
    const pc = (x, y) => arr(100 * (x / y - 1), 2);
    const wh = pc(d.w2, d.w), rh = pc(d.r2, d.r), Xh = pc(d.X2, d.X), Yh = pc(d.Y2, d.Y);
    const thLX = d.aLX * d.w / d.PX, thKX = d.aKX * d.r / d.PX, thLY = d.aLY * d.w / d.PY, thKY = d.aKY * d.r / d.PY;
    const lLX = d.aLX * d.X / d.L, lKX = d.aKX * d.X / d.K;
    const contexte = `${Pays} produit deux biens, $X$ et $Y$, à l’aide de travail ($L$) et de capital ($K$). Les techniques sont à coefficients fixes : une unité de $X$ exige $a_{LX} = ${d.aLX}$ unité${d.aLX > 1 ? 's' : ''} de travail et $a_{KX} = ${d.aKX}$ unités de capital ; une unité de $Y$ exige $a_{LY} = ${d.aLY}$ unités de travail et $a_{KY} = ${d.aKY}$ unité${d.aKY > 1 ? 's' : ''} de capital. Le pays est petit et ouvert : il prend comme donnés les prix mondiaux $P_X = ${d.PX}$ et $P_Y = ${d.PY}$. Les marchés sont en concurrence parfaite, les facteurs sont mobiles entre les secteurs et immobiles entre les pays, et le pays dispose de $L = ${d.L}$ unités de travail et de $K = ${d.K}$ unités de capital, employées en totalité.`;
    const questions = [
      'Montrer que le bien $X$ est intensif en capital. En écrivant que le profit est nul dans chaque secteur, déterminer le salaire $w$ et la rémunération du capital $r$.',
      'Écrire les conditions de plein emploi et en déduire les productions $X$ et $Y$. À quelle condition sur $\\frac{K}{L}$ les deux biens sont-ils produits ?',
      `Le prix mondial du bien $X$ augmente de ${d.p} %, celui de $Y$ restant inchangé. Calculer les nouveaux $w$ et $r$ et leurs variations en pourcentage. Vérifier le théorème de Stolper-Samuelson et l’effet d’amplification, en faisant apparaître les parts des facteurs dans les coûts.`,
      `Aux prix initiaux, le stock de capital augmente de ${d.k} %, la population active restant inchangée. Calculer les nouvelles productions et vérifier le théorème de Rybczynski, en faisant apparaître les parts des facteurs employées dans chaque secteur.`
    ];
    if (niv === '2') questions.push(`Un second pays, ${autre}, dispose des mêmes techniques, de $L^F = ${d.LF}$ unités de travail et de $K^F = ${d.KF}$ unités de capital. Les deux pays échangent librement aux prix initiaux et leurs consommateurs ont des préférences identiques et homothétiques. Vérifier que les prix des facteurs sont égaux dans les deux pays, calculer la proportion dans laquelle les deux biens sont consommés et en déduire les échanges de ${pays}. Commenter au regard du théorème d’Heckscher-Ohlin.`);
    const S = [];
    S.push(boite('1. Intensités factorielles et prix des facteurs',
      `<p>L’intensité capitalistique de $X$ vaut $k_X = \\frac{a_{KX}}{a_{LX}} = \\frac{${d.aKX}}{${d.aLX}} = ${texN(d.kX, 3)}$ et celle de $Y$ vaut $k_Y = \\frac{a_{KY}}{a_{LY}} = \\frac{${d.aKY}}{${d.aLY}} = ${texN(d.kY, 3)}$ : $k_X > k_Y$, le bien $X$ est intensif en capital. En concurrence parfaite, le prix de chaque bien égale son coût unitaire :</p>`
      + formule(`\\begin{cases} ${d.aLX === 1 ? '' : d.aLX}w + ${d.aKX}r = ${d.PX} \\\\ ${d.aLY}w + ${d.aKY === 1 ? '' : d.aKY}r = ${d.PY} \\end{cases}`)
      + `<p>Le déterminant du système vaut $a_{LX}a_{KY} - a_{KX}a_{LY} = ${d.D}$, non nul puisque les intensités diffèrent. Par substitution ou par la règle de Cramer :</p>`
      + formule(`w = \\frac{P_X a_{KY} - P_Y a_{KX}}{a_{LX}a_{KY} - a_{KX}a_{LY}} = \\frac{${d.PX}\\times ${d.aKY} - ${d.PY}\\times ${d.aKX}}{${d.D}} = ${d.w},\\qquad r = \\frac{a_{LX}P_Y - a_{LY}P_X}{a_{LX}a_{KY} - a_{KX}a_{LY}} = \\frac{${d.aLX}\\times ${d.PY} - ${d.aLY}\\times ${d.PX}}{${d.D}} = ${d.r}`)
      + `<p>Les prix des biens déterminent à eux seuls les prix des facteurs, indépendamment des dotations : c’est le ressort de l’égalisation du prix des facteurs.</p>`));
    S.push(boite('2. Plein emploi et productions',
      formule(`\\begin{cases} ${d.aLX === 1 ? '' : d.aLX}X + ${d.aLY}Y = ${d.L} \\\\ ${d.aKX}X + ${d.aKY === 1 ? '' : d.aKY}Y = ${d.K} \\end{cases}`)
      + `<p>La résolution donne :</p>` + formule(`X = \\frac{L\\,a_{KY} - K\\,a_{LY}}{a_{LX}a_{KY} - a_{KX}a_{LY}} = \\frac{${d.L}\\times ${d.aKY} - ${d.K}\\times ${d.aLY}}{${d.D}} = ${d.X},\\qquad Y = \\frac{a_{LX}K - a_{KX}L}{a_{LX}a_{KY} - a_{KX}a_{LY}} = \\frac{${d.aLX}\\times ${d.K} - ${d.aKX}\\times ${d.L}}{${d.D}} = ${d.Y}`)
      + `<p>Le déterminant étant négatif, $X > 0$ exige $L\\,a_{KY} < K\\,a_{LY}$, soit $\\frac{K}{L} > k_Y$, et $Y > 0$ exige $\\frac{K}{L} < k_X$. Les deux biens sont produits si et seulement si la dotation relative est comprise entre les intensités des deux secteurs : $k_Y < \\frac{K}{L} < k_X$, ici $${texN(d.kY, 3)} < ${texN(d.K / d.L, 3)} < ${texN(d.kX, 3)}$. On le comprend aisément : $\\frac{K}{L}$ est une moyenne pondérée de $k_X$ et de $k_Y$, les poids étant les parts du travail employées dans chaque secteur.</p>`));
    S.push(boite('3. Le théorème de Stolper-Samuelson',
      `<p>Le prix de $X$ passe à $P_X' = ${texN(d.PX2, 2)}$. En résolvant le même système avec ce nouveau prix :</p>`
      + formule(`w' = \\frac{${texN(d.PX2, 2)}\\times ${d.aKY} - ${d.PY}\\times ${d.aKX}}{${d.D}} = ${texN(d.w2, 3)},\\qquad r' = \\frac{${d.aLX}\\times ${d.PY} - ${d.aLY}\\times ${texN(d.PX2, 2)}}{${d.D}} = ${texN(d.r2, 3)}`)
      + `<p>Le salaire varie de ${sgn(wh, 2)} % et la rémunération du capital de ${sgn(rh, 2)} %, alors que le prix de $X$ augmente de ${d.p} % et celui de $Y$ de 0 % : on vérifie $\\hat w < \\hat P_Y < \\hat P_X < \\hat r$. Le capital, facteur utilisé intensivement par le bien dont le prix augmente, voit sa rémunération réelle augmenter en termes des deux biens ; le salaire réel baisse en termes des deux biens.</p>`
      + `<p>Les parts des facteurs dans les coûts initiaux valent $\\theta_{LX} = \\frac{${d.aLX}\\times ${d.w}}{${d.PX}} = ${texN(thLX, 3)}$ et $\\theta_{KX} = ${texN(thKX, 3)}$ pour $X$, $\\theta_{LY} = \\frac{${d.aLY}\\times ${d.w}}{${d.PY}} = ${texN(thLY, 3)}$ et $\\theta_{KY} = ${texN(thKY, 3)}$ pour $Y$. Les coefficients étant fixes, la relation $\\hat P_j = \\theta_{Lj}\\hat w + \\theta_{Kj}\\hat r$ est ici exacte : $${texN(thLX, 3)}\\times(${texN(wh, 2)}) + ${texN(thKX, 3)}\\times ${texN(rh, 2)} \\approx ${texN(thLX * wh + thKX * rh, 2)}$ et $${texN(thLY, 3)}\\times(${texN(wh, 2)}) + ${texN(thKY, 3)}\\times ${texN(rh, 2)} \\approx ${texN(thLY * wh + thKY * rh, 2)}$. Chaque variation de prix est une moyenne pondérée de $\\hat w$ et de $\\hat r$, ce qui impose que $\\hat r$ et $\\hat w$ encadrent les deux variations de prix : c’est l’effet d’amplification mis en évidence par Jones (1965).</p>`));
    S.push(boite('4. Le théorème de Rybczynski',
      `<p>Aux prix initiaux, $w$ et $r$ ne changent pas, ni les coefficients. Avec $K' = ${texN(d.K2, 2)}$ :</p>`
      + formule(`X' = \\frac{${d.L}\\times ${d.aKY} - ${texN(d.K2, 2)}\\times ${d.aLY}}{${d.D}} = ${texN(d.X2, 2)},\\qquad Y' = \\frac{${d.aLX}\\times ${texN(d.K2, 2)} - ${d.aKX}\\times ${d.L}}{${d.D}} = ${texN(d.Y2, 2)}`)
      + `<p>La production de $X$ varie de ${sgn(Xh, 2)} % et celle de $Y$ de ${sgn(Yh, 2)} %, pour une hausse du capital de ${d.k} % : on vérifie $\\hat Y < \\hat L = 0 < \\hat K < \\hat X$. La croissance du capital, à prix donnés, accroît plus que proportionnellement la production du bien qui l’utilise intensivement et réduit celle de l’autre bien, dont le secteur libère le travail nécessaire à l’expansion de $X$.</p>`
      + `<p>Le secteur $X$ emploie la part $\\lambda_{LX} = \\frac{${d.aLX}\\times ${d.X}}{${d.L}} = ${texN(lLX, 3)}$ du travail et $\\lambda_{KX} = \\frac{${d.aKX}\\times ${d.X}}{${d.K}} = ${texN(lKX, 3)}$ du capital. Les relations $\\hat L = \\lambda_{LX}\\hat X + (1-\\lambda_{LX})\\hat Y$ et $\\hat K = \\lambda_{KX}\\hat X + (1-\\lambda_{KX})\\hat Y$, exactes à coefficients fixes, se vérifient : $${texN(lLX, 3)}\\times ${texN(Xh, 2)} + ${texN(1 - lLX, 3)}\\times(${texN(Yh, 2)}) \\approx ${texN(lLX * Xh + (1 - lLX) * Yh, 2)}$ et $${texN(lKX, 3)}\\times ${texN(Xh, 2)} + ${texN(1 - lKX, 3)}\\times(${texN(Yh, 2)}) \\approx ${texN(lKX * Xh + (1 - lKX) * Yh, 2)}$. La dualité avec la question précédente est complète : les parts $\\lambda$ jouent pour les quantités le rôle que les parts $\\theta$ jouent pour les prix.</p>`));
    if (niv === '2') {
      const s = (d.X + d.XF) / (d.Y + d.YF);
      const R = d.PX * d.X + d.PY * d.Y, CY = R / (d.PX * s + d.PY), CX = s * CY;
      S.push(boite('5. Le théorème d’Heckscher-Ohlin',
        `<p>Les deux pays font face aux mêmes prix des biens et ont les mêmes techniques ; d’après la question 1, les prix des biens déterminent seuls les prix des facteurs, pourvu que les deux biens soient produits. Pour ${autre}, $X^F = \\frac{${d.LF}\\times ${d.aKY} - ${d.KF}\\times ${d.aLY}}{${d.D}} = ${d.XF}$ et $Y^F = \\frac{${d.aLX}\\times ${d.KF} - ${d.aKX}\\times ${d.LF}}{${d.D}} = ${d.YF}$ sont positifs : les deux biens y sont produits, et <b>les prix des facteurs sont égaux dans les deux pays</b> ($w = ${d.w}$, $r = ${d.r}$), bien que les facteurs ne se déplacent pas.</p>`
        + `<p>${Pays} est relativement mieux doté en capital ($\\frac{K}{L} = ${texN(d.K / d.L, 3)}$ contre $${texN(d.KF / d.LF, 3)}$) et produit relativement plus de $X$ ($\\frac{X}{Y} = ${texN(d.X / d.Y, 3)}$ contre $${texN(d.XF / d.YF, 3)}$). Les préférences étant identiques et homothétiques, les deux pays consomment $X$ et $Y$ dans la même proportion, égale à celle de la production mondiale : $s = \\frac{${d.X} + ${d.XF}}{${d.Y} + ${d.YF}} = ${texN(s, 3)}$. ${Pays} dépense la valeur de sa production, $R = ${d.PX}\\times ${d.X} + ${d.PY}\\times ${d.Y} = ${R}$ ; avec $C_X = s\\,C_Y$, il vient $C_Y = \\frac{R}{P_X s + P_Y} = ${texN(CY, 2)}$ et $C_X = ${texN(CX, 2)}$.</p>`
        + `<p>${Pays} exporte donc $${d.X} - ${texN(CX, 2)} = ${texN(d.X - CX, 2)}$ unités de $X$ et importe $${texN(CY, 2)} - ${d.Y} = ${texN(CY - d.Y, 2)}$ unités de $Y$ ; le commerce est équilibré : $${d.PX}\\times ${texN(d.X - CX, 2)} \\approx ${d.PY}\\times ${texN(CY - d.Y, 2)}$. Conformément au théorème d’Heckscher-Ohlin, le pays relativement abondant en capital exporte le bien intensif en capital : le commerce est un échange indirect de services de facteurs, ${pays} exportant le capital incorporé dans ses exportations de $X$.</p>`));
    }
    S.push(plusLoin(`<p>Avec des fonctions de production à facteurs substituables, les coefficients s’ajustent aux prix des facteurs, mais les résultats sont les mêmes au premier ordre, grâce au lemme de Shephard : la variation du coût unitaire ne dépend que des parts des facteurs. Les tests empiriques du modèle, du paradoxe de Leontief (1953) au « commerce manquant » de Trefler (1995), montrent qu’il faut lui adjoindre des différences de technologie entre pays pour rendre compte des échanges observés.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

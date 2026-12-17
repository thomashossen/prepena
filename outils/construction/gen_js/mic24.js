/* Générateur mic24 : bien collectif, optimum de Samuelson, souscription volontaire et vote (d'après ENS Cachan D2, 2015) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { n: pick([3, 3, 5]), a: pick([2, 4, 5, 10]) };
      const th = new Set(); while (th.size < d.n) th.add(2 * randInt(1, 12));
      d.th = [...th].sort((u, v) => u - v);
      d.om = d.th.map(() => 50 * randInt(1, 8));
      const S = d.th.reduce((u, v) => u + v, 0);
      if (d.om.reduce((u, v) => u + v, 0) < S) continue;
      if (d.om[d.n - 1] < d.th[d.n - 1]) continue;
      d.S = S;
      ok = true;
    }
    const n = d.n, a = d.a, th = d.th, om = d.om, S = d.S;
    const nom = ['', 'deux', 'deux', 'trois', 'quatre', 'cinq'][n];
    const projet = pick(['une digue contre les crues', 'l’éclairage d’une route communale', 'un réseau de détection des incendies', 'la dépollution d’un lac']);
    const contexte = `Une communauté de ${nom} habitants finance ${projet}, bien collectif dont la quantité $g$ est produite à partir de la quantité $K$ d’un bien privé, pris comme numéraire, selon $g = ${a}\\sqrt{K}$. L’habitant $i$ dispose d’une dotation $\\omega_{i}$ qu’il partage entre sa consommation privée $x_{i}$ et sa contribution $k_{i}$, avec $K = \\sum_{i} k_{i}$, et ses préférences sont $u_{i} = x_{i} + \\theta_{i}\\ln g$.`;
    const tableau = tab(['Habitant', ...th.map((_, i) => String(i + 1))], [['$\\theta_{i}$', ...th.map(v => String(v))], ['$\\omega_{i}$', ...om.map(v => numN(v, 0))]], '');
    const questions = [
      'Déterminer la quantité de bien collectif qui maximise la somme des utilités, et interpréter la condition obtenue.',
      'Chaque habitant choisit sa contribution en considérant celles des autres comme données. Déterminer l’équilibre de Nash et le comparer à l’optimum.',
      'La quantité de bien collectif est votée à la majorité, son coût étant partagé à parts égales. Quelle quantité est adoptée ? Commenter.'
    ];
    if (niv === '2') questions.push('Le coût est désormais partagé en proportion des dotations, puis selon des parts $s_{i}$ à déterminer pour que tous les habitants votent pour la quantité optimale. Conclure.');
    const Ks = S / 2, gs = a * Math.sqrt(Ks);
    const S0 = [];
    S0.push(boite('1. L’optimum de Samuelson',
      `<p>Les utilités étant quasi-linéaires, les optimums de Pareto intérieurs maximisent la somme des utilités, $\\sum_{i}\\omega_{i} - K + \\left(\\sum_{i}\\theta_{i}\\right)\\ln\\left(${a}\\sqrt{K}\\right)$, où l’on a utilisé $\\sum_{i} x_{i} = \\sum_{i}\\omega_{i} - K$. Comme $\\ln\\left(${a}\\sqrt{K}\\right) = \\ln ${a} + \\frac{1}{2}\\ln K$ et que $\\sum_{i}\\theta_{i} = ${S}$, cette somme s’écrit $\\text{constante} - K + \\frac{${S}}{2}\\ln K$, fonction concave de $K$. Sa dérivée, $-1 + \\frac{${S}}{2K}$, s’annule à l’optimum :</p>`
      + formule(`\\frac{${S}}{2K} = 1 \\iff K^{*} = ${texN(Ks, 2)}, \\qquad g^{*} = ${a}\\sqrt{${texN(Ks, 2)}} = ${texN(gs, 2)}`)
      + `<p>C’est la condition de Samuelson : la somme des taux marginaux de substitution, $\\sum_{i}\\frac{\\theta_{i}}{g}$, égale le coût marginal du bien collectif en bien privé, $\\frac{dK}{dg} = \\frac{2g}{${a * a}}$. On additionne les dispositions marginales à payer, car chaque unité de bien collectif profite à tous.</p>`));
    const imax = n - 1, KN = th[imax] / 2;
    S0.push(boite('2. La souscription volontaire',
      `<p>L’habitant $i$ maximise $\\omega_{i} - k_{i} + \\frac{\\theta_{i}}{2}\\ln\\left(k_{i} + K_{-i}\\right) + \\theta_{i}\\ln ${a}$. La dérivée par rapport à $k_{i}$ vaut $-1 + \\frac{\\theta_{i}}{2K}$, et la contribution ne peut pas être négative. S’il contribue, $k_{i} > 0$ et la dérivée est nulle : $\\frac{\\theta_{i}}{2K} = 1$, soit $K = \\frac{\\theta_{i}}{2}$. S’il ne contribue pas, c’est que la première unité de contribution lui coûterait plus qu’elle ne lui rapporte : $\\frac{\\theta_{i}}{2K} \\leq 1$, soit $K \\geq \\frac{\\theta_{i}}{2}$.</p>`
      + `<p>Deux habitants de $\\theta$ différents ne peuvent pas contribuer tous les deux, puisqu’ils exigeraient deux valeurs différentes de $K$. Si un habitant autre que l’habitant ${n} était le seul contributeur, on aurait $K = \\frac{\\theta_{i}}{2} < \\frac{${th[imax]}}{2}$, et l’habitant ${n}, qui valorise davantage le bien collectif, aurait intérêt à contribuer : la condition $K \\geq \\frac{${th[imax]}}{2}$ serait violée. Seul l’habitant qui valorise le plus le bien collectif contribue donc, et il porte $K$ au niveau qu’il juge optimal pour lui seul :</p>`
      + formule(`k_{${n}} = K^{N} = \\frac{${th[imax]}}{2} = ${texN(KN, 2)}, \\qquad k_{i} = 0 \\text{ pour } i \\lt ${n}`)
      + `<p>Les autres profitent gratuitement de la contribution de l’habitant ${n} : c’est le passager clandestin. La quantité produite ne représente que $\\frac{${th[imax]}}{${S}} = ${texN(th[imax] / S, 3)}$ de l’optimum.</p>`));
    const Kv = th.map(t => n * t / 2), med = Kv[(n - 1) / 2];
    S0.push(boite('3. Le vote à la majorité avec partage égal',
      `<p>Chaque habitant paie $\\frac{K}{${n}}$ et maximise $\\omega_{i} - \\frac{K}{${n}} + \\frac{\\theta_{i}}{2}\\ln K$, à une constante près. La dérivée, $-\\frac{1}{${n}} + \\frac{\\theta_{i}}{2K}$, s’annule pour sa quantité préférée, $K_{i} = \\frac{${n}\\,\\theta_{i}}{2}$, soit ${Kv.map(v => numN(v, 1)).join(', ')}. L’utilité de chacun croît jusqu’à sa quantité préférée puis décroît : les préférences sont unimodales. Le théorème de l’électeur médian s’applique alors : la quantité préférée de l’habitant médian, $K^{V} = ${texN(med, 2)}$, l’emporte contre toute autre proposition, puisqu’une majorité d’habitants (lui-même et ceux qui veulent moins, ou lui-même et ceux qui veulent plus) la préfère à toute quantité plus élevée ou plus faible.</p>`
      + `<p>Elle diffère de l’optimum ($${texN(Ks, 2)}$) parce que le vote retient le $\\theta$ médian ($${th[(n - 1) / 2]}$) là où l’optimum dépend de leur moyenne ($${texN(S / n, 2)}$) : la quantité votée est ${med < Ks ? 'trop faible, car le médian est inférieur à la moyenne' : (med > Ks ? 'trop élevée, car le médian est supérieur à la moyenne' : 'optimale, car le médian égale la moyenne')}.</p>`));
    if (niv === '2') {
      const W = om.reduce((u, v) => u + v, 0), sh = om.map(v => v / W), Kp = th.map((t, i) => t / (2 * sh[i])), sorted = [...Kp].sort((u, v) => u - v), medp = sorted[(n - 1) / 2];
      S0.push(boite('4. Financement proportionnel et parts de Lindahl',
        `<p>Avec des parts proportionnelles aux dotations, $s_{i} = \\frac{\\omega_{i}}{${texN(W, 0)}}$, la quantité préférée de l’habitant $i$ est $K_{i} = \\frac{\\theta_{i}}{2s_{i}}$, soit ${Kp.map(v => numN(v, 1)).join(', ')} ; la quantité adoptée est la médiane, ${numN(medp, 2)}.</p>`
        + `<p>Si chaque habitant paie la part $s_{i} = \\frac{\\theta_{i}}{${S}}$, proportionnelle à sa disposition marginale à payer, sa quantité préférée devient $\\frac{\\theta_{i}}{2s_{i}} = \\frac{${S}}{2} = K^{*}$ pour tous : le vote est unanime et l’optimum est atteint. Ce sont les prix de Lindahl. Ils supposent de connaître les $\\theta_{i}$, que chacun a intérêt à sous-déclarer pour payer moins : la révélation des préférences reste le problème central du financement des biens collectifs.</p>`));
    }
    S0.push(plusLoin('<p>Dans le sujet d’origine, les préférences pour le bien collectif sont proportionnelles aux dotations : le financement proportionnel coïncide alors avec les parts de Lindahl, et le vote est unanime. Bergstrom, Blume et Varian (1986) ont généralisé l’analyse de la souscription volontaire : seuls les plus riches ou les plus intéressés contribuent, et une redistribution entre contributeurs qui ne change pas l’ensemble des contributeurs ne modifie pas la quantité produite.</p>'));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S0.join('') };
  }
};

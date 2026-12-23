/* Générateur cro21 : durée d'un brevet, incitation à innover et perte sèche */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 30000) {
      d = { c0: pick([40, 50, 60, 80]), dc: pick([10, 15, 20]), a: pick([100, 120, 140, 160, 200]), b: pick([2, 4, 5]), r: pick([4, 5, 6]), T: randInt(4, 24) };
      d.Q0 = (d.a - d.c0) / d.b; d.Q1 = (d.a - d.c0 + d.dc) / d.b; d.pi = d.dc * d.Q0; d.dw = d.dc * (d.Q1 - d.Q0) / 2;
      d.F = 10 * Math.round(d.pi * (1 - Math.pow(1 + d.r / 100, -d.T)) / (d.r / 100) / 10);
      ok = d.dc < d.a - d.c0 && [d.Q0, d.Q1].every(x => Math.abs(arr(x, 1) - x) < 1e-9) && d.Q0 >= 5;
      const tt = -Math.log(1 - d.r / 100 * d.F / d.pi) / Math.log(1 + d.r / 100); ok = ok && tt - Math.floor(tt) > 0.15 && tt - Math.floor(tt) < 0.95;
    }
    const r = d.r / 100, c1 = d.c0 - d.dc, Vinf = d.pi / r, A = T => (1 - Math.pow(1 + r, -T)) / r, Tm = -Math.log(1 - r * d.F / d.pi) / Math.log(1 + r), Te = Math.ceil(Tm - 1e-9);
    const v20 = d.pi * A(20) - d.F, gain = (d.pi + d.dw) / r, W = T => gain - d.dw * A(T) - d.F, pmon = (d.a + c1) / 2;
    const contexte = `Un secteur concurrentiel produit au coût marginal de ${num(d.c0)} euros un bien dont la demande annuelle, en milliers d’unités, est $Q = \\frac{${texN(d.a, 0)}-p}{${texN(d.b, 0)}}$. Un laboratoire peut mettre au point, pour ${num(d.F)} milliers d’euros, un procédé qui ramène ce coût à ${num(c1)} euros. Un brevet lui en réserverait l’usage. Le taux d’intérêt est de ${pc(d.r, 0)} par an et les revenus sont perçus en fin d’année.`;
    const questions = [
      'Que se passe-t-il sans brevet, si le procédé peut être copié aussitôt ?',
      'Avec un brevet, quel prix le laboratoire fait-il payer aux producteurs pour chaque unité fabriquée avec son procédé ? Calculer son revenu annuel.',
      'Quelle est la durée minimale du brevet qui rend la recherche rentable ? Que gagne le laboratoire avec un brevet de vingt ans ?',
      'Que gagne la collectivité chaque année, pendant le brevet puis après son expiration ? Calculer le coût social d’un brevet de vingt ans par rapport à la durée minimale.',
      'L’État pourrait verser un prix au laboratoire et rendre le procédé libre. Quel serait l’avantage ? Pourquoi le brevet reste-t-il la règle ?'
    ];
    const s = [];
    s.push(boite('1. Sans brevet',
      `<p>Tous les producteurs adoptent le procédé, et la concurrence ramène le prix à ${num(c1)} euros. Les consommateurs y gagnent, mais le laboratoire ne reçoit rien pour les ${num(d.F)} milliers d’euros dépensés. S’il le prévoit, il ne cherche pas : l’invention est un bien public, que chacun préfère laisser financer par les autres.</p>`));
    s.push(boite('2. Le revenu du brevet',
      `<p>Les producteurs gardent la possibilité de l’ancien procédé, qui coûte ${num(d.c0)} euros. Ils acceptent donc de payer au plus $${texN(d.c0, 0)}-${texN(c1, 0)} = ${texN(d.dc, 0)}$ euros par unité. Le prix du bien reste de ${num(d.c0)} euros, la quantité de $\\frac{${texN(d.a, 0)}-${texN(d.c0, 0)}}{${texN(d.b, 0)}} = ${texN(d.Q0, 1)}$ milliers d’unités, et le laboratoire reçoit $${texN(d.dc, 0)}\\times ${texN(d.Q0, 1)} = ${texN(d.pi, 0)}$ milliers d’euros par an.</p>`
      + `<p>Il n’aurait pas intérêt à demander moins : un monopole de coût ${num(c1)} fixerait un prix de $\\frac{${texN(d.a, 0)}+${texN(c1, 0)}}{2} = ${texN(pmon, 1)}$ euros, supérieur à ${num(d.c0)}. La concurrence de l’ancien procédé le limite.</p>`));
    s.push(boite('3. La durée minimale',
      `<p>La valeur actuelle de $T$ années de revenu doit couvrir le coût de la recherche :</p>`
      + formule(`\\begin{aligned}${texN(d.pi, 0)}\\times\\frac{1-${texN(1 + r, 2)}^{-T}}{${texN(r, 2)}}&\\geq ${texN(d.F, 0)}\\\\[4pt] ${texN(1 + r, 2)}^{-T}&\\leq ${texN(1 - r * d.F / d.pi, 3)}\\\\[4pt] T\\geq\\frac{-\\ln ${texN(1 - r * d.F / d.pi, 3)}}{\\ln ${texN(1 + r, 2)}}&\\approx ${texN(Tm, 1)}\\end{aligned}`)
      + `<p>Il faut donc un brevet de ${num(Te)} ans. Avec vingt ans, durée prévue par le droit des brevets, la valeur actuelle des revenus est de $${texN(d.pi, 0)}\\times ${texN(A(20), 3)}\\approx ${texN(d.pi * A(20), 0)}$ milliers d’euros${v20 >= 0 ? `, soit un gain net de ${num(v20)} milliers.` : ` : elle ne couvre pas le coût, il manque ${num(-v20)} milliers, et le laboratoire renonce.`}</p>`));
    s.push(boite('4. Le gain de la collectivité',
      `<p>Pendant le brevet, le prix ne bouge pas : la collectivité économise ${num(d.dc)} euros par unité, soit ${num(d.pi)} milliers d’euros, que reçoit le laboratoire. À l’expiration, le prix tombe à ${num(c1)} euros et la quantité passe à ${numN(d.Q1, 1)} milliers. Les consommateurs récupèrent ces ${num(d.pi)} milliers et gagnent en outre, sur les unités supplémentaires, un triangle de $\\frac{1}{2}\\times ${texN(d.dc, 0)}\\times(${texN(d.Q1, 1)}-${texN(d.Q0, 1)}) = ${texN(d.dw, 1)}$ milliers d’euros par an.</p>`
      + (Te < 20 ? `<p>Ce triangle est perdu pendant toute la durée du brevet. L’allonger de ${num(Te)} à 20 ans coûte donc à la collectivité $${texN(d.dw, 1)}\\times(${texN(A(20), 3)}-${texN(A(Te), 3)})\\approx ${texN(d.dw * (A(20) - A(Te)), 1)}$ milliers d’euros, en valeur actuelle. Le reste de l’allongement n’est qu’un transfert des consommateurs vers le laboratoire.</p>`
        : `<p>Ce triangle est perdu pendant toute la durée du brevet. Mais si le brevet de vingt ans ne suffit pas à rentabiliser la recherche, la collectivité perd bien davantage : l’économie annuelle de ${num(d.pi)} milliers n’a jamais lieu. L’allonger à ${num(Te)} ans coûterait $${texN(d.dw, 1)}\\times(${texN(A(Te), 3)}-${texN(A(20), 3)})\\approx ${texN(d.dw * (A(Te) - A(20)), 1)}$ milliers d’euros de triangle, pour un gain bien supérieur.</p>`)
      + `<p>C’est l’arbitrage de Nordhaus (1969) : une protection plus longue suscite davantage d’inventions, mais retarde leur diffusion.</p>`));
    s.push(boite('5. Le prix ou le brevet',
      `<p>En versant ${num(d.F)} milliers d’euros au laboratoire et en laissant le procédé libre, l’État obtiendrait l’invention et le prix bas dès la première année : la perte sèche disparaît. Encore faut-il tenir compte du coût de l’impôt qui finance ce prix.</p>`
      + `<p>La difficulté est l’information. L’État devrait savoir quelle invention vaut la peine d’être cherchée, ce qu’elle coûte et ce qu’elle vaut. Le brevet confie ce jugement au marché : l’inventeur est payé à proportion de l’usage que l’on fait de son idée, et rien si elle ne sert pas. Les prix et les commandes publiques l’emportent lorsque l’objectif est bien défini, comme un vaccin, ou que les bénéficiaires ne peuvent pas payer.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

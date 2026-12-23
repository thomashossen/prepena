/* Générateur cro17 : épargne sur le cycle de vie et revenu permanent */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { N: pick([36, 40, 42, 44]), R: pick([18, 20, 21, 22, 24]), w: pick([24, 30, 32, 36, 40, 42, 48]), p: pick([2, 3, 4]), age: 0, X: pick([12, 18, 24, 30, 36]) };
      d.c = d.w * d.N / (d.N + d.R); d.age = pick([30, 35, 40, 45, 50]);
      ok = Math.abs(arr(d.c, 2) - d.c) < 1e-9 && d.age - 22 < d.N;
    }
    const T = d.N + d.R, sx = 100 * (d.w - d.c) / d.w, Wm = d.N * (d.w - d.c), an = d.age - 22, Wa = an * (d.w - d.c), rest = T - an;
    const c2 = d.w * (d.N + d.p) / T, W2 = (d.N + d.p) * (d.w - c2);
    const cT = d.X / rest, cP = d.X / 10 * (d.N - an) / rest;
    const pens = d.w * 0.5, cot = 0.5 * d.R / d.N;
    const contexte = `Une personne commence à travailler à 22 ans, travaille ${num(d.N)} ans pour un revenu constant de ${num(d.w)} milliers d’euros par an, puis vit ${num(d.R)} ans à la retraite. Elle souhaite consommer la même somme chaque année et ne laisse pas d’héritage. Le taux d’intérêt réel est nul et il n’existe pas de régime de retraite.`;
    const questions = [
      'Calculer sa consommation annuelle, son taux d’épargne pendant la vie active et son patrimoine au moment du départ à la retraite. Décrire l’évolution de ce patrimoine.',
      `À ${num(d.age)} ans, elle reçoit un héritage de ${num(d.X)} milliers d’euros. De combien sa consommation augmente-t-elle ? Comparer avec une augmentation de salaire de ${numN(d.X / 10, 1)} milliers d’euros par an jusqu’à la retraite.`,
      `L’âge de départ est relevé de ${num(d.p)} ans, à durée de vie inchangée. Que deviennent la consommation et le patrimoine maximal ?`,
      'Dans un pays où chaque génération a la même taille et le même revenu, quel est le taux d’épargne national ? Que se passe-t-il si la population augmente, ou si elle vieillit ?',
      'L’État crée un régime par répartition qui verse une pension égale à la moitié du salaire. Quel taux de cotisation l’équilibre ? Que devient l’épargne privée ? Citer deux raisons pour lesquelles l’effet réel est plus faible.'
    ];
    const s = [];
    s.push(boite('1. Le lissage de la consommation',
      `<p>Les ressources de la vie, $${texN(d.N, 0)}\\times ${texN(d.w, 0)} = ${texN(d.N * d.w, 0)}$ milliers d’euros, sont réparties sur ${num(T)} années :</p>`
      + formule(`c = \\frac{${texN(d.N * d.w, 0)}}{${texN(T, 0)}} = ${texN(d.c, 2)}`)
      + `<p>Elle épargne $${texN(d.w, 0)}-${texN(d.c, 2)} = ${texN(d.w - d.c, 2)}$ milliers par an, soit ${pc(sx, 1)} de son revenu. Son patrimoine augmente régulièrement jusqu’à $${texN(d.N, 0)}\\times ${texN(d.w - d.c, 2)} = ${texN(Wm, 1)}$ milliers d’euros à ${num(22 + d.N)} ans, puis diminue de ${numN(d.c, 2)} milliers par an et s’annule au décès. Un patrimoine élevé vers 60 ans ne traduit donc pas une inégalité entre personnes, mais une différence d’âge.</p>`));
    s.push(boite('2. Revenu exceptionnel et revenu durable',
      `<p>Il lui reste $${texN(T, 0)}-${texN(an, 0)} = ${texN(rest, 0)}$ années à vivre. L’héritage augmente sa consommation annuelle de $\\frac{${texN(d.X, 0)}}{${texN(rest, 0)}}\\approx ${texN(cT, 2)}$ millier${cT >= 2 ? 's' : ''} d’euros : la propension à consommer un revenu exceptionnel n’est que de $\\frac{1}{${texN(rest, 0)}}\\approx ${texN(1 / rest, 3)}$.</p>`
      + `<p>La hausse de salaire est perçue pendant ${num(d.N - an)} ans, soit $${texN(d.X / 10, 1)}\\times ${texN(d.N - an, 0)} = ${texN(d.X / 10 * (d.N - an), 1)}$ milliers d’euros au total. Elle augmente la consommation de $\\frac{${texN(d.X / 10 * (d.N - an), 1)}}{${texN(rest, 0)}}\\approx ${texN(cP, 2)}$ : la propension à consommer est de ${numN(cP / (d.X / 10), 2)}. Un chèque unique soutient donc bien moins la demande qu’une hausse perçue comme durable, ce que Friedman (1957) appelle le revenu permanent.</p>`));
    s.push(boite('3. Travailler plus longtemps',
      `<p>La consommation passe à $\\frac{${texN(d.N + d.p, 0)}\\times ${texN(d.w, 0)}}{${texN(T, 0)}}\\approx ${texN(c2, 2)}$ milliers d’euros, soit ${pc(100 * (c2 / d.c - 1), 1)} de plus. L’épargne annuelle baisse, car il faut financer moins d’années de retraite avec plus d’années de travail, et le patrimoine maximal passe de ${numN(Wm, 1)} à ${numN(W2, 1)} milliers d’euros. Une réforme des retraites peut ainsi soutenir la consommation avant même que quiconque ait travaillé plus longtemps.</p>`));
    s.push(boite('4. L’épargne d’un pays',
      `<p>Chaque année, ${num(d.N)} générations d’actifs épargnent chacune ${numN(d.w - d.c, 2)} et ${num(d.R)} générations de retraités puisent chacune ${numN(d.c, 2)} : $${texN(d.N, 0)}\\times ${texN(d.w - d.c, 2)}-${texN(d.R, 0)}\\times ${texN(d.c, 2)} = 0$. Le taux d’épargne national est nul, alors que chaque actif épargne ${pc(sx, 1)} de son revenu.</p>`
      + `<p>Si la population ou les revenus augmentent, les actifs qui épargnent sont plus nombreux ou plus riches que les retraités qui désépargnent, et l’épargne nationale devient positive : la croissance engendre l’épargne, autant que l’inverse. Le vieillissement a l’effet opposé.</p>`));
    s.push(boite('5. Le régime par répartition',
      `<p>Les cotisations de ${num(d.N)} générations financent les pensions de ${num(d.R)} : $${texN(d.N, 0)}\\,\\tau\\,w = ${texN(d.R, 0)}\\times\\frac{w}{2}$, d’où $\\tau = \\frac{${texN(d.R, 0)}}{2\\times ${texN(d.N, 0)}}\\approx ${texN(100 * cot, 1)}\\ \\%$. Les ressources de la vie sont inchangées, puisque chacun reçoit ce qu’il a versé : la consommation reste de ${numN(d.c, 2)}. Mais il ne faut plus épargner que $${texN(d.w * (1 - cot), 2)}-${texN(d.c, 2)} = ${texN(d.w * (1 - cot) - d.c, 2)}$ milliers d’euros par an, au lieu de ${numN(d.w - d.c, 2)} : la répartition se substitue à l’épargne privée.</p>`
      + `<p>L’effet mesuré est plus faible. Beaucoup de ménages n’épargneraient pas assez d’eux-mêmes, par imprévoyance ou parce qu’ils ne peuvent pas emprunter ; et l’épargne a d’autres motifs, comme la précaution et la transmission. En outre, une pension garantie incite à partir plus tôt, donc à épargner davantage pour une retraite plus longue.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

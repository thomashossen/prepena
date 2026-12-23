/* Générateur cro11 : solde conjoncturel, solde structurel et effort budgétaire */
const GEN = {
  construire: function (o) {
    const P = (x, k) => x < 0 ? '(' + texN(x, k) + ')' : texN(x, k);   // parenthèses autour d'un nombre négatif
    let d, ok = false, k = 0;
    while (!ok && k++ < 5000) {
      d = { x0: pick([-2.5, -2, -1.5, -1, 0.5, 1, 1.5]), ga: pick([0.8, 1, 1.2, 1.5]), g: pick([-0.5, 0, 0.5, 1, 1.5, 2, 2.5]), eps: pick([0.5, 0.55, 0.57, 0.6]), s0: -pick([3.5, 4, 4.5, 5, 5.5, 6]), ds: pick([-0.6, -0.4, -0.2, 0.2, 0.3, 0.5, 0.7]), u: pick([0, 0.1, 0.2, 0.3]), dep: pick([50, 52, 54, 56]), gd: pick([-0.5, 0.5, 1, 1.5, 2]), mr: pick([-0.3, -0.2, 0, 0.2, 0.4, 0.6]), rev: pick([0.5, 1, 1.5]) };
      ok = Math.abs(d.g - d.ga) >= 0.3 && Math.abs(d.x0 + d.g - d.ga) >= 0.3;
    }
    const x1 = 100 * ((1 + d.x0 / 100) * (1 + d.g / 100) / (1 + d.ga / 100) - 1), s1 = d.s0 + d.ds;
    const c0 = arr(d.eps * d.x0, 2), c1 = arr(d.eps * x1, 2), st0 = d.s0 - c0, st1 = s1 - c1 - d.u, aj = st1 - st0;
    const eff = d.dep * (d.ga - d.gd) / 100, tot = eff + d.mr;
    const contexte = `Le gouvernement d’un pays européen prépare l’évaluation de sa politique budgétaire. L’année 0, le PIB effectif est ${d.x0 < 0 ? 'inférieur' : 'supérieur'} de ${pc(Math.abs(d.x0), 1)} au PIB potentiel. L’année 1, la croissance est de ${pc(d.g, 1)}, alors que la croissance potentielle est de ${pc(d.ga, 1)}. Une variation d’un point de l’écart de production modifie le solde public de ${numN(d.eps, 2)} point de PIB.`;
    const tableau = tab(['En % du PIB', 'Année 0', 'Année 1'], [
      ['Solde public effectif', numN(d.s0, 1).replace('-', '−'), numN(s1, 1).replace('-', '−')],
      ['Mesures ponctuelles', '0', sgn(d.u, 1) || '0']
    ]);
    const info = `L’année 0, les dépenses publiques représentent ${pc(d.dep, 0)} du PIB. L’année 1, leur volume ${d.gd < 0 ? 'diminue de ' + pc(-d.gd, 1) : 'augmente de ' + pc(d.gd, 1)}, et les mesures fiscales nouvelles ${d.mr === 0 ? 'sont nulles' : (d.mr > 0 ? 'rapportent' : 'coûtent') + ' ' + numN(Math.abs(d.mr), 1) + ' point de PIB'}.`;
    const questions = [
      'Calculer l’écart de production de l’année 1.',
      'Décomposer le solde public de chaque année en solde conjoncturel, mesures ponctuelles et solde structurel.',
      'La politique budgétaire est-elle expansionniste ou restrictive ? Comparer à ce que suggère le solde effectif.',
      'Calculer l’effort structurel, c’est-à-dire la partie de la variation du solde structurel due aux décisions sur les dépenses et sur les impôts. D’où peut venir la différence ?',
      `On découvre plus tard que le PIB potentiel était surestimé de ${pc(d.rev, 1)} les deux années. Que devient le solde structurel de l’année 1 ? Quelle conclusion en tirer pour les règles budgétaires ?`
    ];
    const S = [];
    S.push(boite('1. L’écart de production',
      `<p>Le rapport du PIB effectif au PIB potentiel est multiplié par le rapport de leurs facteurs de croissance :</p>`
      + formule(`1+x_1 = ${texN(1 + d.x0 / 100, 3)}\\times\\frac{${texN(1 + d.g / 100, 3)}}{${texN(1 + d.ga / 100, 3)}} \\approx ${texN(1 + x1 / 100, 4)}`)
      + `<p>soit un écart de production de ${pc(x1, 1).replace('-', '−')}. On obtient presque le même résultat en ajoutant à l’écart initial la différence des croissances : $${texN(d.x0, 1)}+(${texN(d.g, 1)}-${texN(d.ga, 1)}) = ${texN(d.x0 + d.g - d.ga, 1)}\\ \\%$. L’économie ${d.g < d.ga ? (d.g > 0 ? 'perd du terrain par rapport à son potentiel, alors même que sa croissance est positive' : 'perd du terrain par rapport à son potentiel') : (d.x0 > 0 ? 'dépasse davantage son potentiel, puisqu’elle croît plus vite que lui' : 'rattrape son retard sur son potentiel, puisqu’elle croît plus vite que lui')}.</p>`));
    S.push(boite('2. La décomposition du solde',
      `<p>Quand l’activité est inférieure à son potentiel, les recettes sont plus faibles et certaines dépenses plus élevées sans qu’aucune décision ait été prise. Cette part vaut $\\varepsilon x$. Le solde structurel est ce qui reste une fois ôtés la conjoncture et les mesures ponctuelles :</p>`
      + tab(['En % du PIB', 'Année 0', 'Année 1'], [
        ['Solde effectif', sgn(d.s0, 2), sgn(s1, 2)],
        ['Solde conjoncturel', sgn(c0, 2), sgn(arr(c1, 2), 2)],
        ['Mesures ponctuelles', '0', numN(d.u, 1)],
        ['Solde structurel', sgn(arr(st0, 2), 2), sgn(arr(st1, 2), 2)]
      ])
      + `<p>Pour l’année 1, par exemple : $${texN(s1, 1)}-${P(c1, 2)}${d.u ? '-' + texN(d.u, 1) : ''}\\approx ${texN(st1, 2)}$.</p>`));
    S.push(boite('3. L’orientation de la politique budgétaire',
      `<p>Le solde structurel varie de $${texN(st1, 2)}-${P(st0, 2)} = ${texS(arr(aj, 2), 2)}$ point : la politique budgétaire est ${aj > 0.05 ? 'restrictive' : (aj < -0.05 ? 'expansionniste' : 'à peu près neutre')}. Le solde effectif, lui, ${d.ds > 0 ? 's’améliore' : 'se dégrade'} de ${numN(Math.abs(d.ds), 1)} point. ${aj * d.ds < 0 && Math.abs(aj) > 0.05 ? 'Les deux indicateurs sont de signe contraire : la conjoncture masque l’orientation réelle de la politique.' : 'Les deux indicateurs vont ici dans le même sens, mais l’ampleur diffère, car le solde effectif mêle l’effet des décisions et celui de la conjoncture.'} ${d.x0 + x1 < 0 ? (aj > 0.05 ? 'Une politique restrictive alors que l’activité est inférieure à son potentiel est procyclique : elle aggrave le ralentissement.' : 'L’activité étant inférieure à son potentiel, une politique qui n’est pas restrictive joue son rôle de stabilisation.') : (aj > 0.05 ? 'L’activité dépassant son potentiel, c’est le bon moment pour consolider les comptes.' : 'L’activité dépassant son potentiel, c’est une occasion manquée de consolider les comptes.')}</p>`));
    S.push(boite('4. L’effort structurel',
      `<p>Si les dépenses augmentaient au rythme de la croissance potentielle, leur poids dans le PIB potentiel serait stable. L’effort en dépenses est donc proportionnel à l’écart entre les deux rythmes :</p>`
      + formule(`${texN(d.dep, 0)}\\ \\%\\times(${texN(d.ga, 1)}\\ \\%-${d.gd < 0 ? '(' + texN(d.gd, 1) + '\\ \\%)' : texN(d.gd, 1) + '\\ \\%'}) = ${texN(eff, 2)}\\ \\text{point}`)
      + `<p>En y ajoutant les mesures fiscales (${sgn(d.mr, 1) || '0'}), l’effort structurel est de ${sgn(arr(tot, 2), 2) || '0'} point de PIB. L’ajustement observé, ${sgn(arr(aj, 2), 2)} point, s’en écarte de ${numN(Math.abs(aj - tot), 2)} point. Cette composante non discrétionnaire vient surtout des recettes : il arrive qu’elles augmentent plus ou moins vite que le PIB sans changement de législation, par exemple l’impôt sur les sociétés ou les droits de mutation après un retournement immobilier.</p>`));
    const x1b = 100 * ((1 + x1 / 100) / (1 - d.rev / 100) - 1), st1b = s1 - d.eps * x1b - d.u;
    S.push(boite('5. Une estimation fragile',
      `<p>Avec un potentiel inférieur de ${pc(d.rev, 1)}, le même PIB effectif correspond à un écart de production d’environ ${pc(x1b, 1).replace('-', '−')} au lieu de ${pc(x1, 1).replace('-', '−')}. Le solde conjoncturel est donc plus élevé, et le solde structurel plus dégradé :</p>`
      + formule(`${texN(s1, 1)}-${texN(d.eps, 2)}\\times ${P(x1b, 2)}${d.u ? '-' + texN(d.u, 1) : ''} \\approx ${texN(st1b, 2)}\\ \\%`)
      + `<p>La révision atteint ${numN(Math.abs(st1b - st1), 2)} point de PIB sans qu’aucune décision ait changé, soit du même ordre que l’effort d’une année. Le PIB potentiel ne s’observant pas, une règle fondée sur le solde structurel peut sanctionner ou absoudre à tort. C’est pourquoi le cadre européen réformé en 2024 suit les dépenses primaires nettes, plus faciles à observer.</p>`));
    return { contexte: contexte, tableau: tableau, info: info, questions: questions, corrige: S.join('') };
  }
};

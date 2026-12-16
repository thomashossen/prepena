/* Générateur mic8 : surplus, incidence et perte sèche d'un impôt unitaire, prix plafond et coût du rationnement */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const redevable = (!o.redevable || o.redevable === 'auto') ? pick(['producteurs', 'consommateurs']) : o.redevable;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.b = pick([1, 2, 3, 4]); d.dd = pick([1, 2, 3, 4]);
      d.p = randInt(12, 40); d.Q = randInt(4, 40) * 5;
      if (d.Q > d.dd * d.p) continue;                     // offre nulle pour les prix faibles : S(p) = d(p - p_min)
      d.a = d.Q + d.b * d.p; d.c = d.Q - d.dd * d.p;
      d.m = pick([1, 2, 3]); d.t = d.m * (d.b + d.dd);
      d.pc = d.p + d.dd * d.m; d.ps = d.p - d.b * d.m; d.Qt = d.Q - d.b * d.dd * d.m;
      if (d.ps <= -d.c / d.dd + 1 || d.Qt <= 4) continue;
      if (d.Q - 2 * d.b * d.dd * d.m <= 0) continue;
      d.j = randInt(2, 6);
      d.pb = d.p - d.j; d.Qb = d.Q - d.dd * d.j; d.Db = d.Q + d.b * d.j;
      if (niv === '2' && (d.Qb <= 4 || d.pb <= -d.c / d.dd)) continue;
      ok = true;
    }
    const b = d.b, dd = d.dd, p = d.p, Q = d.Q, a = d.a, c = d.c, t = d.t, pc_ = d.pc, ps = d.ps, Qt = d.Qt;
    const aff = (k0, k1) => (k0 === 0 ? '' : texN(k0, 0) + ' + ') + (k1 === 1 ? '' : k1) + 'p';
    const affM = (k0, k1) => texN(k0, 0) + ' - ' + (k1 === 1 ? '' : k1) + 'p';
    const pmax = a / b, pmin = -c / dd;
    const SC0 = Q * Q / (2 * b), SP0 = Q * Q / (2 * dd), W0 = SC0 + SP0;
    const SC1 = Qt * Qt / (2 * b), SP1 = Qt * Qt / (2 * dd), T = t * Qt, PS1 = t * (Q - Qt) / 2;
    const Q2 = Q - 2 * b * dd * d.m, PS2 = 2 * t * (Q - Q2) / 2;
    const bien = pick(['les cigarettes électroniques', 'les billets de spectacle', 'le carburant', 'les boissons sucrées', 'les locations de vélos', 'le ciment']);
    const contexte = `Sur le marché concurrentiel ${bien.startsWith('le ') ? 'du ' + bien.slice(3) : (bien.startsWith('les ') ? 'des ' + bien.slice(4) : 'de ' + bien)}, la demande et l’offre s’écrivent $D(p) = ${affM(a, b)}$ et $S(p) = ${aff(c, dd)}$, pour les prix où ces quantités sont positives.`;
    const questions = [
      'Déterminer l’équilibre, le surplus des consommateurs et le surplus des producteurs.',
      `L’État instaure un impôt de ${t} euros par unité, prélevé auprès des ${redevable}. Déterminer le prix payé par les consommateurs, le prix reçu par les producteurs et la quantité échangée. Le résultat dépendrait-il du choix du redevable ?`,
      'Calculer la recette fiscale, les nouveaux surplus et la perte sèche. Quelle part de l’impôt chaque côté du marché supporte-t-il ? Relier ce partage aux élasticités.',
      `Que deviendrait la perte sèche si l’impôt était porté à ${2 * t} euros ? Commenter.`
    ];
    if (niv === '2') {
      questions.push(`L’impôt est supprimé et l’État fixe un prix plafond de ${d.pb} euros. Déterminer la quantité échangée, la pénurie, les surplus et la perte sèche, en supposant que les biens disponibles vont aux acheteurs qui les valorisent le plus.`);
      questions.push('Les biens disponibles sont en réalité attribués au hasard parmi les acheteurs prêts à payer le prix plafond. Calculer la perte de surplus supplémentaire qui en résulte et comparer son ordre de grandeur à celui de la perte sèche.');
    }
    const S = [];
    S.push(boite('1. L’équilibre et les surplus',
      `<p>L’équilibre vérifie $${affM(a, b)} = ${aff(c, dd)}$, soit $${b + dd}p = ${texN(a - c, 0)}$, d’où $p^{*} = ${p}$ et $Q^{*} = ${Q}$. La demande s’annule au prix de ${numN(pmax, 2)} et l’offre au prix de ${numN(pmin, 2)} : les surplus sont des aires de triangles.</p>`
      + formule(`SC = \\frac{1}{2}\\times(${texN(pmax, 2)} - ${p})\\times ${Q} = ${texN(SC0, 2)}, \\qquad SP = \\frac{1}{2}\\times(${p} - ${texN(pmin, 2)})\\times ${Q} = ${texN(SP0, 2)}`)
      + `<p>Le surplus total vaut ${numN(W0, 2)}.</p>`));
    S.push(boite('2. L’incidence de l’impôt',
      `<p>Les consommateurs paient $p_{c}$ et les producteurs reçoivent $p_{s} = p_{c} - ${t}$. L’équilibre vérifie $D(p_{c}) = S(p_{c} - ${t})$ :</p>`
      + formule(`${affM(a, b).replace('p', 'p_{c}')} = ${c === 0 ? '' : texN(c, 0) + ' + '}${dd === 1 ? '' : dd}(p_{c} - ${t}) \\iff ${b + dd}p_{c} = ${texN(a - c + dd * t, 0)} \\iff p_{c} = ${pc_}`)
      + `<p>d’où $p_{s} = ${ps}$ et $Q_{t} = ${Qt}$. Si l’impôt était prélevé auprès des ${redevable === 'producteurs' ? 'consommateurs' : 'producteurs'}, l’équilibre serait caractérisé par les mêmes équations, $p_{c} = p_{s} + ${t}$ et $D(p_{c}) = S(p_{s})$ : l’incidence économique ne dépend pas de l’incidence légale.</p>`));
    const partC = dd / (b + dd), eD = -b * p / Q, eS = dd * p / Q;
    S.push(boite('3. Recette, surplus et perte sèche',
      tab(['', 'Sans impôt', 'Avec impôt'], [
        ['Surplus des consommateurs', numN(SC0, 2), numN(SC1, 2)],
        ['Surplus des producteurs', numN(SP0, 2), numN(SP1, 2)],
        ['Recette fiscale', '0', numN(T, 2)],
        ['Total', numN(W0, 2), numN(SC1 + SP1 + T, 2)]
      ], 'Les surplus avec impôt sont calculés aux prix payé et reçu.')
      + `<p>La perte sèche vaut ${numN(W0, 2)} − ${numN(SC1 + SP1 + T, 2)} = ${numN(PS1, 2)}, aire du triangle de Harberger $\\frac{1}{2}\\times ${t}\\times(${Q} - ${Qt})$. Les consommateurs paient ${pc_ - p} euro${pc_ - p > 1 ? 's' : ''} de plus et les producteurs reçoivent ${p - ps} euro${p - ps > 1 ? 's' : ''} de moins : les consommateurs supportent ${pc(100 * partC, 1)} de l’impôt. Ce partage reproduit le rapport des élasticités à l’équilibre initial, $\\varepsilon_{D} \\approx ${texN(eD, 2)}$ et $\\varepsilon_{S} \\approx ${texN(eS, 2)}$ :</p>`
      + formule(`\\frac{\\varepsilon_{S}}{\\varepsilon_{S} - \\varepsilon_{D}} = \\frac{${dd}}{${dd} + ${b}} \\approx ${texN(partC, 3)}`)
      + `<p>${b === dd ? 'Les pentes étant égales, la charge est partagée à parts égales.' : (partC > 0.5 ? 'La demande étant relativement moins élastique que l’offre, la charge pèse surtout sur les consommateurs.' : 'L’offre étant relativement moins élastique que la demande, la charge pèse surtout sur les producteurs.')}</p>`));
    S.push(boite('4. Un impôt deux fois plus élevé',
      `<p>Avec un impôt de ${2 * t} euros, la quantité tombe à $Q = ${Q} - \\frac{${b}\\times ${dd}}{${b + dd}}\\times ${2 * t} = ${Q2}$ et la perte sèche à $\\frac{1}{2}\\times ${2 * t}\\times ${Q - Q2} = ${texN(PS2, 2)}$, soit quatre fois plus : la perte sèche croît comme le carré du taux, alors que la recette, ${numN(2 * t * Q2, 2)} au lieu de ${numN(T, 2)}, augmente moins que proportionnellement.</p>`
      + methode('<p>Le coût marginal d’un euro de recette supplémentaire croît donc avec le taux : c’est l’argument de Harberger en faveur des assiettes larges et des taux faibles, qui fonde aussi la règle de Ramsey, selon laquelle il faut taxer davantage les biens dont la demande est peu élastique.</p>')));
    if (niv === '2') {
      const pb = d.pb, Qb = d.Qb, Db = d.Db, PDQb = (a - Qb) / b;
      const SCb = Qb * (pmax - pb) - Qb * Qb / (2 * b), SPb = Qb * Qb / (2 * dd), PSb = (Q - Qb) * (PDQb - pb) / 2, L = Qb * (Db - Qb) / (2 * b);
      S.push(boite('5. Le prix plafond',
        `<p>Au prix de ${pb} euros, les producteurs n’offrent que $S(${pb}) = ${Qb}$ unités, alors que les consommateurs en demandent $D(${pb}) = ${Db}$ : la pénurie atteint ${Db - Qb} unités, et la quantité échangée est fixée par l’offre. Si les ${Qb} unités vont aux acheteurs qui les valorisent le plus, le dernier servi est prêt à payer $${texN(PDQb, 2)}$ euros :</p>`
        + formule(`SC = \\int_{0}^{${Qb}}\\left(${b === 1 ? a + ' - q' : '\\frac{' + a + ' - q}{' + b + '}'} - ${pb}\\right)\\mathrm{d}q = ${texN(SCb, 2)}, \\quad SP = ${texN(SPb, 2)}, \\quad PS = \\frac{1}{2}(${Q} - ${Qb})(${texN(PDQb, 2)} - ${pb}) = ${texN(PSb, 2)}`)
        + `<p>Les consommateurs servis gagnent au plafond, mais la baisse des quantités réduit le surplus total de ${numN(PSb, 2)}.</p>`));
      S.push(boite('6. Le coût du rationnement aléatoire',
        `<p>Les acheteurs prêts à payer ${pb} euros ont des valorisations uniformément réparties entre ${pb} et ${numN(pmax, 2)} : une unité attribuée au hasard a une valeur moyenne de $\\frac{${pb} + ${texN(pmax, 2)}}{2} = ${texN((pb + pmax) / 2, 2)}$, alors que les ${Qb} acheteurs qui la valorisent le plus en tirent en moyenne $${texN(pmax - Qb / (2 * b), 2)}$. La perte supplémentaire vaut :</p>`
        + formule(`L = ${Qb}\\times\\left(${texN(pmax - Qb / (2 * b), 2)} - ${texN((pb + pmax) / 2, 2)}\\right) = \\frac{\\overline{Q}\\left(D(\\overline{p}) - \\overline{Q}\\right)}{2\\times ${b}} = ${texN(L, 2)}`)
        + `<p>Elle représente ${numN(L / PSb, 1)} fois la perte sèche. La perte de mauvaise allocation est proportionnelle à la pénurie, donc à l’écart entre le prix d’équilibre et le prix plafond, alors que la perte sèche est proportionnelle à son carré : pour un plafond proche du prix d’équilibre, la mauvaise allocation est la principale source de coût, comme l’ont montré Glaeser et Luttmer pour les loyers réglementés de New York.</p>`));
    }
    S.push(plusLoin('<p>Les aides personnelles au logement illustrent la même logique d’incidence : versées aux locataires sur un marché où l’offre est peu élastique, elles ont été en grande partie absorbées par des hausses de loyer, de 50 à 80\u00a0% selon les estimations de Gabrielle Fack pour l’extension des aides du début des années 1990.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur cro13 : évaluation médico-économique (QALY, ratio différentiel coût-résultat) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { S0: randInt(4, 10), q0: pick([0.4, 0.45, 0.5, 0.55, 0.6]), q1: pick([0.6, 0.65, 0.7, 0.75, 0.8]), dS: randInt(1, 4), C0: randInt(5, 20) * 1000, N: randInt(2, 15) * 1000 };
      d.S1 = d.S0 + d.dS; d.E0 = d.S0 * d.q0; d.E1 = d.S1 * d.q1; d.dE = d.E1 - d.E0;
      d.ic = randInt(8, 60) * 1000; d.dC = arr(d.ic * d.dE / 1000, 0) * 1000; d.C1 = d.C0 + d.dC; d.ic = d.dC / d.dE;
      d.E2 = d.E0 + d.dE * pick([0.3, 0.4, 0.5]); d.C2 = d.C0 + arr(d.dC * pick([0.55, 0.65, 0.75]) / 1000, 0) * 1000;
      d.lam = pick([30, 40, 50]) * 1000;
      d.i02 = (d.C2 - d.C0) / (d.E2 - d.E0); d.i21 = (d.C1 - d.C2) / (d.E1 - d.E2);
      ok = d.q1 > d.q0 && d.dE > 0.8 && d.dE < 5 && Math.abs(d.ic - d.lam) > 4000 && d.i02 > d.i21 * 1.15 && d.i21 > 0;
    }
    const mal = pick(['une insuffisance cardiaque', 'une maladie rénale chronique', 'un cancer', 'une maladie respiratoire chronique']);
    const bn0 = d.lam * d.E0 - d.C0, bn1 = d.lam * d.E1 - d.C1, qs = (d.dC / d.lam + d.E0) / d.S1;
    const contexte = `Des patients atteints d’${mal} reçoivent aujourd’hui un traitement de référence A. Un nouveau traitement B allonge la vie et améliore sa qualité. Celle-ci est mesurée par un coefficient compris entre 0 (décès) et 1 (parfaite santé).`;
    const tableau = tab(['Traitement', 'Survie (ans)', 'Qualité', 'Coût (€)'], [
      ['A', num(d.S0), numN(d.q0, 2), num(d.C0)], ['B', num(d.S1), numN(d.q1, 2), num(d.C1)]
    ], 'Valeurs moyennes par patient, coût sur la durée de vie');
    const questions = [
      'Calculer le nombre d’années de vie ajustées sur la qualité (QALY) obtenu avec chaque traitement. Quelle part du gain provient de la survie, quelle part de la qualité de vie ?',
      `Calculer le ratio différentiel coût-résultat de B. Faut-il l’adopter si la collectivité attribue une valeur de ${num(d.lam)} euros à un QALY ? Vérifier avec le bénéfice net.`,
      `Un troisième traitement, C, procure ${numN(d.E2, 2)} QALY pour ${num(d.C2)} euros. Faut-il l’envisager ?`,
      'La qualité de vie sous B est incertaine. À partir de quelle valeur la décision de la question 2 s’inverse-t-elle ?',
      `La population concernée compte ${num(d.N)} patients. Quel serait le coût supplémentaire pour l’assurance maladie si B remplaçait A ? Que manque-t-il au ratio pour éclairer la décision ?`
    ];
    const s = [];
    s.push(boite('1. Les années de vie ajustées sur la qualité',
      `<p>Une année passée dans un état de qualité $q$ compte pour $q$ QALY. Le traitement A procure $${texN(d.S0, 0)}\\times ${texN(d.q0, 2)} = ${texN(d.E0, 2)}$ QALY et le traitement B $${texN(d.S1, 0)}\\times ${texN(d.q1, 2)} = ${texN(d.E1, 2)}$ QALY, soit un gain de ${numN(d.dE, 2)} QALY.</p>`
      + `<p>Pour le décomposer, on valorise les années gagnées à la qualité du nouveau traitement et l’amélioration de la qualité sur la survie initiale :</p>`
      + formule(`\\underbrace{${texN(d.dS, 0)}\\times ${texN(d.q1, 2)}}_{\\text{survie : }${texN(d.dS * d.q1, 2)}}+\\underbrace{${texN(d.S0, 0)}\\times(${texN(d.q1, 2)}-${texN(d.q0, 2)})}_{\\text{qualité : }${texN(d.S0 * (d.q1 - d.q0), 2)}} = ${texN(d.dE, 2)}`)
      + `<p>La survie explique ainsi ${pc(100 * d.dS * d.q1 / d.dE, 0)} du gain. Compter seulement les années de vie gagnées aurait ignoré le reste.</p>`));
    s.push(boite('2. Le ratio différentiel coût-résultat',
      `<p>Le ratio rapporte le supplément de coût au supplément de résultat, et non les coûts et les résultats eux-mêmes, puisque la question est de savoir s’il vaut la peine de passer de A à B :</p>`
      + formule(`\\frac{\\Delta C}{\\Delta E} = \\frac{${texN(d.C1, 0)}-${texN(d.C0, 0)}}{${texN(d.E1, 2)}-${texN(d.E0, 2)}} = \\frac{${texN(d.dC, 0)}}{${texN(d.dE, 2)}} \\approx ${texN(d.ic, 0)}`)
      + `<p>euros par QALY. ${d.ic < d.lam ? `Il est inférieur à ${num(d.lam)} euros : chaque QALY supplémentaire coûte moins que la valeur qu’on lui attribue, il faut adopter B.` : `Il dépasse ${num(d.lam)} euros : chaque QALY supplémentaire coûte plus que la valeur qu’on lui attribue, il ne faut pas adopter B à ce prix.`} Le bénéfice net, $\\lambda E-C$, donne la même réponse : ${num(bn0)} euros avec A et ${num(bn1)} euros avec B. Pour que B soit juste acceptable, son coût devrait être de $${texN(d.C0, 0)}+${texN(d.lam, 0)}\\times ${texN(d.dE, 2)} = ${texN(d.C0 + d.lam * d.dE, 0)}$ euros, ce qui donne au payeur une base pour négocier le prix avec le laboratoire.</p>`));
    s.push(boite('3. Une stratégie dominée',
      `<p>De A à C, un QALY coûte $\\frac{${texN(d.C2 - d.C0, 0)}}{${texN(d.E2 - d.E0, 2)}}\\approx ${texN(d.i02, 0)}$ euros ; de C à B, $\\frac{${texN(d.C1 - d.C2, 0)}}{${texN(d.E1 - d.E2, 2)}}\\approx ${texN(d.i21, 0)}$ euros. Le passage de C à B est donc plus avantageux que celui de A à C : si l’on juge que C vaut son coût, B le vaut encore davantage. On dit que C est écarté par dominance étendue : en donnant B à une partie des patients et A aux autres, on obtiendrait plus de QALY que C pour le même budget. Il faut retirer C de la comparaison.</p>`));
    s.push(boite('4. L’incertitude sur la qualité de vie',
      `<p>La décision s’inverse lorsque le ratio est égal à ${num(d.lam)} euros, c’est-à-dire lorsque $${texN(d.lam, 0)}\\times(${texN(d.S1, 0)}\\,q-${texN(d.E0, 2)}) = ${texN(d.dC, 0)}$, d’où :</p>`
      + formule(`q = \\frac{1}{${texN(d.S1, 0)}}\\left(\\frac{${texN(d.dC, 0)}}{${texN(d.lam, 0)}}+${texN(d.E0, 2)}\\right) \\approx ${texN(qs, 2)}`)
      + `<p>${qs > 1 ? 'Cette valeur dépasse 1 : même avec une qualité de vie parfaite, B ne vaudrait pas son coût.' : `L’estimation retenue est de ${numN(d.q1, 2)}. ${Math.abs(qs - d.q1) < 0.08 ? 'L’écart est faible : la conclusion est fragile, et des essais supplémentaires sont utiles avant de décider.' : 'L’écart est assez grand pour que la conclusion résiste à une erreur de mesure modérée.'}`}</p>`));
    s.push(boite('5. Le coût pour l’assurance maladie',
      `<p>Le coût supplémentaire est de $${texN(d.N, 0)}\\times ${texN(d.dC, 0)} = ${texN(d.N * d.dC / 1e6, 1)}$ millions d’euros. Un traitement peut avoir un bon ratio et un coût total élevé, si les patients sont nombreux : c’est pourquoi l’analyse d’impact budgétaire complète le ratio.</p>`
      + `<p>Le ratio ne dit rien non plus de l’équité. Un QALY compte autant pour tous, si bien que la règle peut défavoriser les patients dont l’espérance de vie est courte ou dont le handicap limite la qualité de vie mesurée. La gravité de la maladie et l’absence d’alternative sont donc souvent prises en compte en plus du ratio.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: s.join('') };
  }
};

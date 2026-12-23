/* Générateur cro12 : barème progressif, quotient familial et redistribution */
const GEN = {
  construire: function (o) {
    const T = pick([[12, 30, 80], [10, 28, 75], [11, 32, 84]]), tx = [0, 0.1, 0.3, 0.4];
    const S1 = T.map(x => x * 1000);
    const imp = q => { let t = 0; const b = [0].concat(S1, [Infinity]); for (let i = 0; i < 4; i++) if (q > b[i]) t += tx[i] * (Math.min(q, b[i + 1]) - b[i]); return t; };
    const marg = q => q <= S1[0] ? 0 : q <= S1[1] ? 1 : q <= S1[2] ? 2 : 3;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { A: randInt(18, 26) * 1000, B: randInt(40, 70) * 1000, C: randInt(100, 160) * 1000, e: pick([1, 2]), pl: pick([1500, 1600, 1800]) };
      d.parts = 2 + 0.5 * d.e; d.C2 = randInt(12, 20) * 10000 ;
      ok = d.A > S1[0] + 2000 && d.A < S1[1] && d.C > S1[2] + 5000;
    }
    const iA = imp(d.A), iB = imp(d.B), iC = imp(d.C), tot = iA + iB + iC, somme = d.A + d.B + d.C, tp = tot / somme;
    const f2 = 2 * imp(d.C2 / 2), f3 = d.parts * imp(d.C2 / d.parts), av = f2 - f3, pla = d.pl * d.e, reel = Math.min(av, pla), fin = f2 - reel;
    const prox = S1[1] - 400, h = 1000, iP = imp(prox), iP2 = imp(prox + h);
    const det = q => { const b = [0].concat(S1, [Infinity]); const L = []; for (let i = 1; i < 4; i++) if (q > b[i]) L.push(`${texN(tx[i], 2)}\\times ${texN(Math.min(q, b[i + 1]) - b[i], 0)}`); return L.join('+'); };
    const contexte = 'Un pays fictif prélève un impôt progressif sur le revenu, calculé par tranches et par part de quotient familial. Un célibataire compte pour une part, un couple pour deux, et chacun des deux premiers enfants pour une demi-part.';
    const tableau = tab(['Tranche de revenu par part (€)', 'Taux'], [
      [`Jusqu’à ${num(S1[0])}`, '0 %'], [`De ${num(S1[0])} à ${num(S1[1])}`, '10 %'], [`De ${num(S1[1])} à ${num(S1[2])}`, '30 %'], [`Au-delà de ${num(S1[2])}`, '40 %']
    ]);
    const questions = [
      `Trois célibataires ont des revenus imposables annuels de ${num(d.A)}, ${num(d.B)} et ${num(d.C)} euros. Calculer pour chacun l’impôt, le taux moyen et le taux marginal. L’impôt est-il progressif ?`,
      `Un salarié célibataire gagne ${num(prox)} euros. Son employeur lui propose une augmentation de ${num(h)} euros, qu’il hésite à accepter « pour ne pas changer de tranche ». Qu’en pensez-vous ?`,
      `Un couple avec ${d.e === 1 ? 'un enfant' : 'deux enfants'} déclare ${num(d.C2)} euros. Calculer son impôt, sachant que l’avantage lié aux enfants est plafonné à ${num(d.pl)} euros par demi-part.`,
      'Quel taux unique, appliqué à la totalité du revenu des trois célibataires de la question 1, rapporterait autant à l’État ? Comparer l’effet des deux impôts sur l’écart de revenu entre le plus aisé et le plus modeste.'
    ];
    const S = [], noms = ['0 %', '10 %', '30 %', '40 %'];
    const T1 = (r, i) => [num(r), num(i), pc(100 * i / r, 1), noms[marg(r)]];
    S.push(boite('1. Impôt, taux moyen et taux marginal',
      `<p>Chaque taux ne s’applique qu’à la fraction du revenu comprise dans sa tranche. L’impôt vaut donc :</p>`
      + formule(`\\begin{aligned}T_1 &= ${det(d.A)} = ${texN(iA, 0)}\\\\ T_2 &= ${det(d.B)} = ${texN(iB, 0)}\\\\ T_3 &= ${det(d.C).replace(/\+(?=[^+]*$)/, '\\\\ &\\quad+')} = ${texN(iC, 0)}\\end{aligned}`)
      + tab(['Revenu (€)', 'Impôt (€)', 'Taux moyen', 'Taux marginal'], [T1(d.A, iA), T1(d.B, iB), T1(d.C, iC)])
      + `<p>Le taux moyen est le rapport de l’impôt au revenu ; le taux marginal, celui qui frappe le dernier euro. Le taux moyen augmente avec le revenu : l’impôt est progressif. Il reste toujours inférieur au taux marginal, car les premiers euros sont moins taxés que les derniers.</p>`));
    S.push(boite('2. Changer de tranche',
      `<p>Avant l’augmentation, l’impôt est de ${num(iP)} euros. Après, ${num(400)} euros supplémentaires restent taxés à 10 % et seuls les ${num(h - 400)} autres le sont à 30 % :</p>`
      + formule(`\\Delta T = ${texN(0.1, 1)}\\times 400+${texN(0.3, 1)}\\times ${texN(h - 400, 0)} = ${texN(iP2 - iP, 0)}`)
      + `<p>Le salarié garde $${texN(h, 0)}-${texN(iP2 - iP, 0)} = ${texN(h - iP2 + iP, 0)}$ euros : il a intérêt à accepter. Le nouveau taux ne s’applique pas à l’ensemble du revenu, mais à la seule partie qui dépasse le seuil. Une perte nette ne peut venir que de prestations soumises à un plafond de ressources, qui disparaissent d’un coup.</p>`));
    S.push(boite('3. Le quotient familial',
      `<p>On divise le revenu par le nombre de parts, on applique le barème, puis on multiplie par le nombre de parts. Avec les deux seules parts du couple, le quotient est de ${num(d.C2 / 2)} euros et l’impôt de $2\\times ${texN(imp(d.C2 / 2), 0)} = ${texN(f2, 0)}$ euros. Avec ${numN(d.parts, 1)} parts, le quotient est de ${numN(d.C2 / d.parts, 0)} euros et l’impôt de ${num(f3)} euros.</p>`
      + `<p>L’avantage lié aux enfants serait donc de ${num(av)} euros. ${av > pla ? `Il dépasse le plafond de ${num(pla)} euros : l’impôt dû est de $${texN(f2, 0)}-${texN(pla, 0)} = ${texN(fin, 0)}$ euros.` : `Il ne dépasse pas le plafond de ${num(pla)} euros : l’impôt dû est de ${num(fin)} euros.`} Sans plafond, le quotient familial procure un avantage qui augmente avec le revenu, parce qu’il fait échapper une partie de celui-ci à un taux marginal d’autant plus élevé que le ménage est aisé.</p>`));
    const rA = d.A - iA, rC = d.C - iC;
    S.push(boite('4. Comparaison avec un impôt proportionnel',
      `<p>L’impôt progressif rapporte $${texN(iA, 0)}+${texN(iB, 0)}+${texN(iC, 0)} = ${texN(tot, 0)}$ euros sur un revenu total de ${num(somme)} euros. Le taux unique équivalent vaut :</p>`
      + formule(`t = \\frac{${texN(tot, 0)}}{${texN(somme, 0)}} \\approx ${texN(100 * tp, 1)}\\ \\%`)
      + `<p>Avant impôt, le plus aisé gagne ${numN(d.C / d.A, 2)} fois plus que le plus modeste. Après l’impôt progressif, il lui reste ${num(rC)} euros contre ${num(rA)}, soit un rapport de ${numN(rC / rA, 2)}. L’impôt proportionnel, qui réduit tous les revenus dans la même proportion, laisse ce rapport à ${numN(d.C / d.A, 2)}, et prélèverait ${num(tp * d.A)} euros au plus modeste, au lieu de ${num(iA)}. C’est donc la croissance du taux moyen, et non le montant prélevé, qui réduit les inégalités de revenu relatives.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

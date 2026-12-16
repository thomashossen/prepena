/* Générateur int9 : multiplicateur en économie ouverte, balance commerciale et dilemme des objectifs */
const GEN = {
  construire: function (o) {
    const cas = o.cas === 'auto' ? pick(['surchauffe', 'sousemploi']) : (o.cas || 'surchauffe');
    let d, ok = false, g = 0;
    while (!ok && g++ < 8000) {
      d = { C0: randInt(2, 10) * 10, c: pick([0.6, 0.7, 0.75, 0.8]), m: pick([0.1, 0.15, 0.2, 0.25]), I: randInt(10, 30) * 10, G: randInt(15, 40) * 10, T: randInt(15, 40) * 10, X: randInt(15, 40) * 10, dG: pick([20, 30, 40, 50]) };
      d.k = 1 / (1 - d.c + d.m);
      d.A = d.C0 - d.c * d.T + d.I + d.G + d.X;
      d.Y = d.k * d.A; d.BC = d.X - d.m * d.Y;
      if (Math.abs(arr(d.Y, 2) - d.Y) > 1e-9 || Math.abs(arr(d.k, 4) - d.k) > 1e-9) continue;
      const ecart = randInt(5, 25) * 10;
      d.Yb = cas === 'surchauffe' ? d.Y - ecart : d.Y + ecart;
      ok = d.Y > 0 && (cas === 'surchauffe' ? d.BC > 5 : d.BC < -5) && d.Yb > 0;
    }
    const k = d.k, kf = 1 / (1 - d.c);
    const dY = k * d.dG, dBC = -d.m * dY;
    const Gseul = d.G + (d.Yb - d.Y) / k, BCseul = d.X - d.m * d.Yb;
    const Xs = d.m * d.Yb, Gs = d.Yb / k - (d.C0 - d.c * d.T + d.I + Xs);
    const contexte = `Dans une petite économie à change fixe, la consommation s’écrit $C = ${d.C0} + ${texN(d.c, 2)}(Y - T)$, l’investissement $I = ${d.I}$, les dépenses publiques $G = ${d.G}$, les impôts $T = ${d.T}$, les exportations $X = ${d.X}$ et les importations $M = ${texN(d.m, 2)}\\,Y$. Les prix sont fixes.`;
    const questions = [
      'Calculer la production d’équilibre et la balance commerciale.',
      `Le gouvernement accroît ses dépenses de ${d.dG}. Calculer la variation de la production et de la balance commerciale. Comparer avec une économie fermée.`,
      `Le plein emploi correspond à $\\bar Y = ${texN(d.Yb, 0)}$. Partant de la situation initiale, montrer que la politique budgétaire seule ne permet pas d’atteindre à la fois le plein emploi et l’équilibre commercial. Déterminer la variation des dépenses publiques et celle des exportations, obtenue par une modification de la parité, qui atteignent les deux objectifs.`
    ];
    const S = [];
    S.push(boite('1. L’équilibre initial',
      `<p>À l’équilibre, $Y = C + I + G + X - M$, d’où :</p>`
      + formule(`Y = \\frac{1}{1 - ${texN(d.c, 2)} + ${texN(d.m, 2)}}\\left(${d.C0} - ${texN(d.c, 2)}\\times ${d.T} + ${d.I} + ${d.G} + ${d.X}\\right) = ${texN(k, 4)}\\times ${texN(d.A, 2)} = ${texN(d.Y, 2)}`)
      + `<p>La balance commerciale vaut $X - M = ${d.X} - ${texN(d.m, 2)}\\times ${texN(d.Y, 2)} = ${texN(d.BC, 2)}$ : elle est ${d.BC > 0 ? 'excédentaire' : 'déficitaire'}.</p>`));
    S.push(boite('2. Le multiplicateur budgétaire',
      `<p>$\\Delta Y = ${texN(k, 4)}\\times ${d.dG} = ${texN(dY, 2)}$ et $\\Delta BC = -${texN(d.m, 2)}\\times ${texN(dY, 2)} = ${texN(dBC, 2)}$ : la balance passe à $${texN(d.BC + dBC, 2)}$. En économie fermée, le multiplicateur vaudrait $\\frac{1}{1 - ${texN(d.c, 2)}} = ${texN(kf, 2)}$ et la production augmenterait de $${texN(kf * d.dG, 2)}$. L’ouverture réduit le multiplicateur, parce qu’une partie de la demande supplémentaire s’adresse aux producteurs étrangers : les importations sont une fuite, comme l’épargne.</p>`));
    S.push(boite('3. Deux objectifs, deux instruments',
      `<p>Initialement, la production (${numN(d.Y, 2)}) est ${d.Y > d.Yb ? 'supérieure' : 'inférieure'} au plein emploi alors que la balance est ${d.BC > 0 ? 'excédentaire' : 'déficitaire'}. Atteindre le plein emploi par la seule politique budgétaire exigerait de porter les dépenses publiques à $${texN(Gseul, 2)}$, soit une variation de $${texS(Gseul - d.G, 2)}$, mais la balance commerciale atteindrait alors $${d.X} - ${texN(d.m, 2)}\\times ${texN(d.Yb, 0)} = ${texN(BCseul, 2)}$ : ${d.BC > 0 ? 'l’excédent augmenterait' : 'le déficit se creuserait'}. C’est un dilemme, au sens de Meade : l’instrument budgétaire rapproche l’un des objectifs en éloignant l’autre.</p>`
      + `<p>Les deux objectifs exigent $M = ${texN(d.m, 2)}\\times ${texN(d.Yb, 0)} = ${texN(Xs, 2)}$, donc $X = ${texN(Xs, 2)}$, et $\\bar Y = ${texN(k, 4)}\\times(${d.C0} - ${texN(d.c * d.T, 2)} + ${d.I} + G + ${texN(Xs, 2)})$, soit $G = ${texN(Gs, 2)}$. Il faut donc faire varier les exportations de $${texS(Xs - d.X, 2)}$, par une ${Xs < d.X ? 'réévaluation' : 'dévaluation'}, et les dépenses publiques de $${texS(Gs - d.G, 2)}$. Le change agit sur la composition de la demande entre biens nationaux et étrangers, ce que la politique budgétaire seule ne peut faire : avec deux objectifs indépendants, il faut deux instruments, selon la règle de Tinbergen (1952).</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

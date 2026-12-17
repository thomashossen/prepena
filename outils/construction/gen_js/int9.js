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
      `<p>À l’équilibre, la production est égale à la demande qui s’adresse aux biens nationaux : consommation, investissement, dépenses publiques et exportations, diminuées des importations, $Y = C + I + G + X - M$. En remplaçant chaque terme par son expression :</p>`
      + formule(`Y = ${d.C0} + ${texN(d.c, 2)}(Y - ${d.T}) + ${d.I} + ${d.G} + ${d.X} - ${texN(d.m, 2)}\\,Y`)
      + `<p>Regroupons les termes en $Y$ dans le membre de gauche : $Y(1 - ${texN(d.c, 2)} + ${texN(d.m, 2)}) = ${d.C0} - ${texN(d.c, 2)}\\times ${d.T} + ${d.I} + ${d.G} + ${d.X} = ${texN(d.A, 2)}$. Il suffit alors de diviser par $1 - c + m$ :</p>`
      + formule(`Y = \\frac{${texN(d.A, 2)}}{1 - ${texN(d.c, 2)} + ${texN(d.m, 2)}} = ${texN(k, 4)}\\times ${texN(d.A, 2)} = ${texN(d.Y, 2)}`)
      + `<p>La balance commerciale est la différence entre les exportations et les importations : $X - M = ${d.X} - ${texN(d.m, 2)}\\times ${texN(d.Y, 2)} = ${texN(d.BC, 2)}$. Elle est ${d.BC > 0 ? 'excédentaire' : 'déficitaire'}.</p>`));
    S.push(boite('2. Le multiplicateur budgétaire',
      `<p>D’après la question précédente, la production est égale au multiplicateur $k=\\frac{1}{1-c+m}$ multiplié par la demande autonome, dont font partie les dépenses publiques. Une hausse de ${d.dG} de ces dépenses accroît donc la production de $\\Delta Y = ${texN(k, 4)}\\times ${d.dG} = ${texN(dY, 2)}$. Les importations augmentent de $${texN(d.m, 2)}\\times ${texN(dY, 2)}$, les exportations ne changent pas, et la balance commerciale varie de $\\Delta BC = -${texN(d.m, 2)}\\times ${texN(dY, 2)} = ${texN(dBC, 2)}$ : elle passe à $${texN(d.BC + dBC, 2)}$.</p>`
      + `<p>En économie fermée, sans importations, le multiplicateur vaudrait $\\frac{1}{1 - ${texN(d.c, 2)}} = ${texN(kf, 2)}$ et la production augmenterait de $${texN(kf * d.dG, 2)}$. L’ouverture réduit le multiplicateur : à chaque vague de dépense, une partie de la demande supplémentaire s’adresse aux producteurs étrangers et ne fait pas naître de revenu national. Les importations sont une fuite hors du circuit des revenus, comme l’épargne.</p>`));
    S.push(boite('3. Deux objectifs, deux instruments',
      `<p>Initialement, la production (${numN(d.Y, 2)}) est ${d.Y > d.Yb ? 'supérieure' : 'inférieure'} au plein emploi (${numN(d.Yb, 0)}) et la balance est ${d.BC > 0 ? 'excédentaire' : 'déficitaire'}. Utilisons d’abord la seule politique budgétaire. Pour atteindre le plein emploi, la production doit varier de $${texS(d.Yb - d.Y, 2)}$, ce qui exige une variation des dépenses publiques égale à cet écart divisé par le multiplicateur, $\\frac{${texS(d.Yb - d.Y, 2)}}{${texN(k, 4)}} = ${texS(Gseul - d.G, 2)}$. Mais la balance commerciale atteindrait alors $${d.X} - ${texN(d.m, 2)}\\times ${texN(d.Yb, 0)} = ${texN(BCseul, 2)}$ : ${d.BC > 0 ? 'l’excédent augmenterait' : 'le déficit se creuserait'}. C’est un dilemme, au sens de Meade : l’instrument budgétaire rapproche l’un des objectifs en éloignant l’autre.</p>`
      + `<p>Cherchons maintenant les valeurs de $G$ et de $X$ qui atteignent les deux objectifs à la fois. Au plein emploi, les importations valent $M = ${texN(d.m, 2)}\\times ${texN(d.Yb, 0)} = ${texN(Xs, 2)}$ ; l’équilibre commercial impose donc $X = ${texN(Xs, 2)}$. La production doit ensuite être égale à $\\bar Y$, ce qui donne une équation en $G$ :</p>`
      + formule(`${texN(d.Yb, 0)} = ${texN(k, 4)}\\times(${d.C0} - ${texN(d.c * d.T, 2)} + ${d.I} + G + ${texN(Xs, 2)})\\qquad\\text{d’où}\\qquad G = \\frac{${texN(d.Yb, 0)}}{${texN(k, 4)}} - (${d.C0} - ${texN(d.c * d.T, 2)} + ${d.I} + ${texN(Xs, 2)}) = ${texN(Gs, 2)}`)
      + `<p>Il faut donc faire varier les exportations de $${texS(Xs - d.X, 2)}$, par une ${Xs < d.X ? 'réévaluation' : 'dévaluation'} de la monnaie, et les dépenses publiques de $${texS(Gs - d.G, 2)}$. Le change agit sur la composition de la demande entre biens nationaux et biens étrangers, ce que la politique budgétaire seule ne peut faire : avec deux objectifs indépendants, il faut deux instruments, selon la règle de Tinbergen (1952).</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

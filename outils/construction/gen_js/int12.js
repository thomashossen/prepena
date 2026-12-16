/* Générateur int12 : un arrêt brutal des entrées de capitaux (modèle à biens échangeables et non échangeables) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { yT: randInt(3, 6) * 10, yN: randInt(4, 8) * 10, gam: pick([0.5, 0.6, 0.65, 0.7]), CA: randInt(2, 6) * 2.5, D: randInt(3, 10) * 10 };
      d.p0 = d.gam / (1 - d.gam) * (d.yT + d.CA) / d.yN;
      d.p1 = d.gam / (1 - d.gam) * d.yT / d.yN;
      ok = Math.abs(arr(d.p0, 3) - d.p0) < 1e-9 && Math.abs(arr(d.p1, 3) - d.p1) < 1e-9 && d.CA / d.yT < 0.35;
    }
    const Y0 = d.yT + d.p0 * d.yN, Y1 = d.yT + d.p1 * d.yN;
    const contexte = `Une petite économie produit ${d.yT} de biens échangeables et ${d.yN} de biens non échangeables. Ses ménages consacrent une part constante $\\gamma = ${texN(d.gam, 2)}$ de leurs dépenses aux biens non échangeables. Elle finance un déficit courant de ${numN(d.CA, 1)}, exprimé en biens échangeables, et sa dette extérieure, libellée en biens échangeables, vaut ${d.D}. On prend les biens échangeables comme numéraire et l’on néglige les intérêts.`;
    const questions = [
      'Calculer le prix relatif des biens non échangeables, le PIB mesuré en biens échangeables et le déficit courant en pourcentage du PIB.',
      'Les capitaux étrangers cessent brutalement d’affluer. Calculer le nouveau prix relatif et le nouveau PIB.',
      'Calculer le ratio de la dette au PIB avant et après l’arrêt brutal, et commenter.'
    ];
    const S = [];
    S.push(boite('1. L’équilibre avec entrées de capitaux',
      `<p>Les ménages consomment tous les biens non échangeables produits, $c_N = ${d.yN}$, et des biens échangeables à hauteur de la production augmentée du déficit courant, $c_T = ${d.yT} + ${numN(d.CA, 1)} = ${numN(d.yT + d.CA, 1)}$. Avec des parts de dépense constantes, $\\frac{p\\,c_N}{c_T} = \\frac{\\gamma}{1-\\gamma}$, d’où :</p>`
      + formule(`p = \\frac{${texN(d.gam, 2)}}{${texN(1 - d.gam, 2)}}\\times\\frac{${texN(d.yT + d.CA, 1)}}{${d.yN}} = ${texN(d.p0, 3)}`)
      + `<p>Le PIB vaut $${d.yT} + ${texN(d.p0, 3)}\\times ${d.yN} = ${texN(Y0, 2)}$, et le déficit courant représente $\\frac{${texN(d.CA, 1)}}{${texN(Y0, 2)}} = ${texN(100 * d.CA / Y0, 2)}~\\%$ du PIB.</p>`));
    S.push(boite('2. L’arrêt brutal',
      `<p>Sans financement extérieur, la consommation de biens échangeables tombe à la production, ${d.yT}, et le prix relatif à $\\frac{${texN(d.gam, 2)}}{${texN(1 - d.gam, 2)}}\\times\\frac{${d.yT}}{${d.yN}} = ${texN(d.p1, 3)}$ : il baisse de ${pc(100 * (1 - d.p1 / d.p0), 2)}, soit exactement la baisse de la consommation de biens échangeables. C’est une <b>dépréciation réelle</b>. Le PIB tombe à $${d.yT} + ${texN(d.p1, 3)}\\times ${d.yN} = ${texN(Y1, 2)}$, sans aucune baisse des quantités produites : c’est l’effet de la seule baisse du prix des biens non échangeables.</p>`));
    S.push(boite('3. Le poids de la dette',
      `<p>Le ratio de la dette au PIB passe de $\\frac{${d.D}}{${texN(Y0, 2)}} = ${texN(100 * d.D / Y0, 1)}~\\%$ à $\\frac{${d.D}}{${texN(Y1, 2)}} = ${texN(100 * d.D / Y1, 1)}~\\%$ sans aucun nouvel emprunt : la dépréciation réelle alourdit le poids de la dette libellée en biens échangeables, c’est-à-dire en devises. Si la dette était libellée en monnaie nationale, indexée sur le prix du PIB, son poids serait inchangé : c’est la logique du « péché originel » d’Eichengreen et Hausmann. Si, de plus, les prix et les salaires nominaux des biens non échangeables sont rigides à la baisse, la dépréciation réelle passe par du chômage dans ce secteur. Calvo (1998) a montré que ces arrêts brutaux, plus que le niveau des déficits, expliquent la violence des crises des pays émergents.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

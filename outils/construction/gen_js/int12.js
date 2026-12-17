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
      `<p>Commençons par les quantités consommées. Les biens non échangeables ne peuvent être ni importés ni exportés : les ménages consomment exactement ce qui est produit, $c_N = ${d.yN}$. Les biens échangeables, eux, sont consommés à hauteur de la production augmentée du déficit courant, financé par les entrées de capitaux : $c_T = ${d.yT} + ${numN(d.CA, 1)} = ${numN(d.yT + d.CA, 1)}$.</p>`
      + `<p>Les ménages consacrent la part $\\gamma$ de leur dépense $E$ aux biens non échangeables et la part $1-\\gamma$ aux biens échangeables : $p\\,c_N=\\gamma E$ et $c_T=(1-\\gamma)E$, le prix des biens échangeables valant 1. En divisant la première égalité par la seconde, la dépense disparaît, et il vient $\\frac{p\\,c_N}{c_T}=\\frac{\\gamma}{1-\\gamma}$, d’où le prix relatif :</p>`
      + formule(`p = \\frac{\\gamma}{1-\\gamma}\\times\\frac{c_T}{c_N} = \\frac{${texN(d.gam, 2)}}{${texN(1 - d.gam, 2)}}\\times\\frac{${texN(d.yT + d.CA, 1)}}{${d.yN}} = ${texN(d.p0, 3)}`)
      + `<p>Le PIB mesuré en biens échangeables additionne les deux productions, celle des biens non échangeables étant évaluée à son prix relatif : $${d.yT} + ${texN(d.p0, 3)}\\times ${d.yN} = ${texN(Y0, 2)}$. Le déficit courant représente $\\frac{${texN(d.CA, 1)}}{${texN(Y0, 2)}} = ${texN(100 * d.CA / Y0, 2)}~\\%$ du PIB.</p>`));
    S.push(boite('2. L’arrêt brutal',
      `<p>Sans financement extérieur, le pays ne peut plus consommer plus de biens échangeables qu’il n’en produit : $c_T$ tombe à ${d.yT}. La consommation de biens non échangeables reste égale à leur production, ${d.yN}. La même relation donne le nouveau prix relatif :</p>`
      + formule(`p' = \\frac{${texN(d.gam, 2)}}{${texN(1 - d.gam, 2)}}\\times\\frac{${d.yT}}{${d.yN}} = ${texN(d.p1, 3)}`)
      + `<p>Le prix relatif étant proportionnel à $c_T$, il baisse dans la même proportion que la consommation de biens échangeables, soit de ${pc(100 * (1 - d.p1 / d.p0), 2)}. Les ménages, privés de financement, réduisent leur dépense ; comme ils consacrent une part fixe de celle-ci aux biens non échangeables, dont la quantité est donnée, c’est leur prix qui doit baisser. C’est une <b>dépréciation réelle</b>. Le PIB tombe à $${d.yT} + ${texN(d.p1, 3)}\\times ${d.yN} = ${texN(Y1, 2)}$, sans aucune baisse des quantités produites : la baisse vient du seul prix des biens non échangeables.</p>`));
    S.push(boite('3. Le poids de la dette',
      `<p>La dette, libellée en biens échangeables, reste égale à ${d.D}, mais le PIB mesuré dans la même unité a baissé. Le ratio de la dette au PIB passe donc de $\\frac{${d.D}}{${texN(Y0, 2)}} = ${texN(100 * d.D / Y0, 1)}~\\%$ à $\\frac{${d.D}}{${texN(Y1, 2)}} = ${texN(100 * d.D / Y1, 1)}~\\%$, sans aucun nouvel emprunt : la dépréciation réelle alourdit le poids de la dette libellée en biens échangeables, c’est-à-dire en devises. Si la dette était libellée en monnaie nationale, indexée sur le prix du PIB, son poids serait inchangé : c’est la logique du « péché originel » d’Eichengreen et Hausmann. Si, de plus, les prix et les salaires nominaux des biens non échangeables sont rigides à la baisse, la dépréciation réelle passe par du chômage dans ce secteur. Calvo (1998) a souligné le rôle de ces arrêts brutaux des entrées de capitaux dans les crises des pays émergents.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

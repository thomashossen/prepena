/* Générateur cro18 : oscillateur de Samuelson, multiplicateur et accélérateur */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { m: pick([0.5, 0.6, 0.75, 0.8]), v: pick([0.5, 0.6, 0.8, 1.2, 1.4, 1.5]), G: randInt(2, 10) * 50, dG: pick([10, 20, 40, 50]) };
      d.a = d.m * (1 + d.v); d.b = -d.m * d.v; d.delta = d.a * d.a + 4 * d.b;
      d.Y0 = d.G / (1 - d.m);
      ok = d.delta < -0.02 && d.m * d.v < 0.97 && Math.abs(arr(d.Y0, 0) - d.Y0) < 1e-9 && Math.abs(d.a - 1) > 1e-9;
    }
    const G1 = d.G + d.dG, Y1 = G1 / (1 - d.m), rho = Math.sqrt(-d.b), om = Math.acos(d.a / (2 * rho)), per = 2 * Math.PI / om, dem = Math.log(2) / -Math.log(rho);
    const y = [d.Y0, d.Y0], L = []; let C0 = d.m * d.Y0;
    for (let t = 1; t <= 8; t++) { const C = d.m * y[y.length - 1], I = d.v * (C - C0), Y = C + I + G1; L.push([t, C, I, Y]); y.push(Y); C0 = C; }
    const mn = x => x < -0.05 ? '\u2212' + num(-x, 1) : num(Math.abs(x), 1);
    const vs = 1 / d.m, vmax = L.reduce((a, l) => Math.max(a, l[3]), 0), tmax = L.find(l => l[3] === vmax)[0];
    const contexte = `Dans une économie fermée, la consommation d’une année est égale à ${pc(100 * d.m, 0)} du revenu de l’année précédente, et l’investissement à ${numN(d.v, 1)} fois la hausse de la consommation par rapport à l’année précédente. Les dépenses publiques sont de ${num(d.G)} milliards d’euros. Le revenu est la somme des trois dépenses.`;
    const questions = [
      'Quel est le revenu d’équilibre ? Montrer que le revenu vérifie une relation de récurrence d’ordre deux.',
      `L’économie est à l’équilibre. Les dépenses publiques augmentent durablement de ${num(d.dG)} milliards. Calculer le nouvel équilibre, puis la consommation, l’investissement et le revenu des huit années suivantes.`,
      'Résoudre l’équation caractéristique. Le revenu oscille-t-il ? Converge-t-il ? Calculer la période des oscillations et le temps nécessaire pour diviser leur amplitude par deux.',
      'À partir de quelle valeur du coefficient d’accélération l’économie devient-elle instable ? Que manque-t-il alors au modèle ?',
      'Quel enseignement en tirer pour une politique de relance ?'
    ];
    const s = [];
    s.push(boite('1. L’équilibre et la récurrence',
      `<p>À l’équilibre, la consommation est constante et l’investissement nul : $Y = ${texN(d.m, 2)}\\,Y+${texN(d.G, 0)}$, d’où $Y = \\frac{${texN(d.G, 0)}}{${texN(1 - d.m, 2)}} = ${texN(d.Y0, 0)}$ milliards. En dehors de l’équilibre, $C_t = ${texN(d.m, 2)}\\,Y_{t-1}$ et $I_t = ${texN(d.v, 1)}\\,(C_t-C_{t-1})$ :</p>`
      + formule(`\\begin{aligned}Y_t &= C_t+I_t+G\\\\ &= ${texN(d.a, 3)}\\,Y_{t-1}-${texN(-d.b, 3)}\\,Y_{t-2}+G\\end{aligned}`)
      + `<p>Le multiplicateur relie la consommation au revenu, l’accélérateur l’investissement à la variation de la consommation : leur combinaison fait dépendre le revenu de ses deux valeurs précédentes.</p>`));
    s.push(boite('2. Les huit premières années',
      `<p>Le nouvel équilibre est de $\\frac{${texN(G1, 0)}}{${texN(1 - d.m, 2)}} = ${texN(Y1, 0)}$ milliards : le multiplicateur vaut ${numN(1 / (1 - d.m), 2)}. Le revenu ne s’y rend pas directement.</p>`
      + tab(['Année', '$C_t$', '$I_t$', '$Y_t$'], L.map(l => [num(l[0]), num(l[1], 1), mn(l[2]), num(l[3], 1)]))
      + `<p>${vmax > Y1 + 0.05 ? `Le revenu dépasse le nouvel équilibre et culmine à ${numN(vmax, 1)} milliards la ${tmax}<sup>e</sup> année.` : 'Le revenu s’approche du nouvel équilibre en ralentissant.'} L’investissement augmente lorsque la consommation accélère et devient négatif dès qu’elle diminue : il suffit que la croissance ralentisse pour que l’investissement baisse.</p>`));
    s.push(boite('3. Un cycle amorti',
      `<p>L’écart à l’équilibre a pour équation caractéristique $r^2 = ${texN(d.a, 3)}\\,r-${texN(-d.b, 3)}$, de discriminant $${texN(d.a, 3)}^2-4\\times ${texN(-d.b, 3)}\\approx ${texN(d.delta, 3)}$. Il est négatif : les racines sont complexes et le revenu oscille. Leur module, $\\rho = \\sqrt{${texN(-d.b, 3)}}\\approx ${texN(rho, 3)}$, est inférieur à 1 : les oscillations s’amortissent.</p>`
      + `<p>L’angle $\\omega$ vérifie $\\cos\\omega = \\frac{${texN(d.a, 3)}}{2\\times ${texN(rho, 3)}}\\approx ${texN(d.a / (2 * rho), 3)}$, donc $\\omega\\approx ${texN(om, 3)}$ radian et la période est de $\\frac{2\\pi}{\\omega}\\approx ${texN(per, 1)}$ ans. L’amplitude est divisée par deux en $\\frac{\\ln 2}{-\\ln\\rho}\\approx ${texN(dem, 1)}$ an${dem >= 2 ? 's' : ''}.</p>`));
    s.push(boite('4. L’instabilité',
      `<p>Le produit des racines est $${texN(d.m, 2)}\\,v$. Le module atteint 1 lorsque $v = \\frac{1}{${texN(d.m, 2)}}\\approx ${texN(vs, 2)}$ : au-delà, chaque oscillation est plus ample que la précédente. Le revenu finirait par devenir négatif, ce qui n’a pas de sens.</p>`
      + `<p>C’est que le modèle ignore deux limites. Le revenu ne peut pas dépasser le plein emploi des capacités, et l’investissement brut ne peut pas être négatif : on ne détruit pas les machines excédentaires, on cesse de les remplacer. Avec ce plafond et ce plancher, introduits par Hicks (1950), une économie instable produit un cycle régulier.</p>`));
    s.push(boite('5. La politique de relance',
      `<p>Une dépense publique supplémentaire agit tard et longtemps : son effet passe par un maximum, puis s’inverse. Décidée en pleine récession, elle peut n’atteindre son plein effet qu’une fois la reprise engagée, et amplifier le cycle au lieu de l’amortir. La date et la durée de la relance comptent autant que son montant.</p>`
      + `<p>Le modèle a toutefois une faiblesse : les entreprises y extrapolent la dernière variation de la demande. Si elles prévoyaient le caractère passager du mouvement, comme le supposent les anticipations rationnelles, elles investiraient moins dans l’expansion et l’accélérateur serait plus faible.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

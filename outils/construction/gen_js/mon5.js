/* Générateur mon5 : seigneuriage, courbe de Cagan et théorie budgétaire du niveau des prix */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { k: pick([20, 25, 30, 40]), a: pick([0.5, 1, 1.25, 2]), Y: randInt(2, 20) * 50, B: pick([40, 50, 60, 80, 100]), z: pick([10, 20, 25]) };
      ok = true;
    }
    const S = m => d.k * m * Math.exp(-d.a * m), ms = 1 / d.a, Sm = S(ms), bas = pick([0.4, 0.5, 0.6]) * ms, mus = [0.25, 0.5, 1, 1.5, 2, 3].map(x => x * ms);
    const D = arr(S(0.5 * ms), 1), Dh = Math.ceil(Sm + 1);
    // second taux donnant la même recette que 0,5 mu*
    let lo = ms, hi = 12 * ms; for (let j = 0; j < 80; j++) { const x = (lo + hi) / 2; if (S(x) > S(0.5 * ms)) lo = x; else hi = x; }
    const haut = lo, P = 100 / (100 - d.z);
    const enu = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1];
    const contexte = `Dans un pays dont le PIB réel, constant, vaut ${num(d.Y)} milliards, les encaisses réelles représentent $${texN(d.k, 0)}\\,e^{-${d.a === 1 ? '' : texN(d.a, 2)}\\pi}$ % du PIB, où $\\pi$ est l’inflation annuelle anticipée (1 pour 100 %). L’État finance une partie de ses dépenses en créant de la monnaie, dont la quantité augmente au taux annuel constant $\\mu$. L’inflation est correctement anticipée.`;
    const questions = [
      'Expliquer pourquoi l’inflation est égale à $\\mu$. Exprimer la recette réelle de la création monétaire, en pourcentage du PIB.',
      'Pour quel taux de croissance de la monnaie cette recette est-elle maximale ? Que vaut-elle, en pourcentage du PIB et en milliards ?',
      `Calculer la recette pour $\\mu$ égal à ${enu(mus.map(m => pc(100 * m, 1)))}. Décrire la courbe.`,
      `L’État a besoin de ${pc(D, 1)} du PIB. Quels taux d’inflation le permettent ? Que se passe-t-il s’il lui faut ${pc(Dh, 0)} du PIB ?`,
      `L’État renonce à la création monétaire, mais doit une dette nominale égale à ${pc(d.B, 0)} du PIB, exactement couverte par ses excédents futurs actualisés. Les ménages apprennent que ces excédents seront inférieurs de ${pc(d.z, 0)}. Selon la théorie budgétaire du niveau des prix, que devient ce dernier ?`
    ];
    const s = [];
    s.push(boite('1. La recette de la création monétaire',
      `<p>Lorsque l’inflation anticipée est constante, les encaisses réelles $\\frac{M}{P}$ le sont aussi. Le numérateur et le dénominateur augmentent donc au même rythme : $\\pi = \\mu$. La monnaie créée pendant l’année représente, en termes réels, $\\frac{\\Delta M}{P} = \\mu\\,\\frac{M}{P}$ :</p>`
      + formule(`S(\\mu) = ${texN(d.k, 0)}\\,\\mu\\,e^{-${d.a === 1 ? '' : texN(d.a, 2)}\\mu}`)
      + `<p>C’est le produit d’un taux, l’inflation, par une assiette, les encaisses. Les détenteurs de monnaie paient cet impôt sans qu’aucun parlement l’ait voté, puisque leurs billets perdent chaque année une partie de leur valeur.</p>`));
    s.push(boite('2. Le maximum',
      `<p>La dérivée, $${texN(d.k, 0)}\\,(1-${d.a === 1 ? '' : texN(d.a, 2)}\\mu)\\,e^{-${d.a === 1 ? '' : texN(d.a, 2)}\\mu}$, s’annule pour $\\mu^* = \\frac{1}{${texN(d.a, 2)}} = ${texN(ms, 2)}$, soit une inflation de ${pc(100 * ms, 0)} par an. La recette vaut alors $${texN(d.k, 0)}\\times ${texN(ms, 2)}\\times e^{-1}\\approx ${texN(Sm, 2)}\\ \\%$ du PIB, soit ${numN(Sm * d.Y / 100, 1)} milliards.</p>`));
    s.push(boite('3. La courbe',
      tab(['Croissance de la monnaie', 'Encaisses (% PIB)', 'Recette (% PIB)'], mus.map(m => [pc(100 * m, 1), num(d.k * Math.exp(-d.a * m), 1), num(S(m), 2)]))
      + `<p>La recette augmente d’abord presque en proportion de l’inflation, puis de moins en moins, et diminue au-delà de ${pc(100 * ms, 0)} : le taux de l’impôt continue d’augmenter, mais son assiette fond plus vite. À ${pc(100 * mus[5], 0)} d’inflation, les ménages ne gardent plus que ${pc(100 * Math.exp(-d.a * mus[5]), 0)} des encaisses qu’ils détiendraient avec des prix stables. C’est une courbe de Laffer.</p>`));
    s.push(boite('4. Financer un déficit',
      `<p>Une recette de ${pc(D, 1)} du PIB est obtenue avec une inflation de ${pc(100 * 0.5 * ms, 1)}, d’après le tableau, mais aussi sur l’autre versant, avec une inflation de ${pc(100 * haut, 0)} environ. Les deux situations rapportent autant ; la seconde impose aux ménages un coût bien plus élevé, et l’économie peut y rester enfermée si chacun s’attend à une forte inflation.</p>`
      + `<p>Avec un besoin de ${pc(Dh, 0)}, supérieur au maximum, aucune inflation constante ne suffit. L’État accélère la création monétaire, la recette n’augmente que le temps que les ménages s’adaptent, et il doit accélérer encore : c’est l’hyperinflation. Elle ne s’arrête que lorsque le déficit est réduit, et non lorsque l’on change de billets.</p>`));
    s.push(boite('5. La dette et les prix',
      `<p>La valeur réelle de la dette doit être égale à la valeur actualisée des excédents : $\\frac{B}{P} = ${texN(d.B, 0)}$ au départ, avec $P = 1$. Si les excédents baissent de ${pc(d.z, 0)} et que l’État ne fait rien, la dette ne vaut plus que $${texN(1 - d.z / 100, 2)}\\times ${texN(d.B, 0)} = ${texN(d.B * (1 - d.z / 100), 1)}$. Le montant nominal étant fixé, c’est le niveau des prix qui s’ajuste :</p>`
      + formule(`P = \\frac{${texN(d.B, 0)}}{${texN(d.B * (1 - d.z / 100), 1)}} \\approx ${texN(P, 3)}`)
      + `<p>Les prix augmentent de ${pc(100 * (P - 1), 1)}. Les ménages, qui détiennent des titres mal couverts, cherchent à les échanger contre des biens, ce qui fait monter les prix. Les créanciers supportent la perte, comme lors d’un défaut partiel. Le raisonnement suppose que l’État n’augmentera pas les impôts : s’il s’engage de façon crédible à le faire, les prix ne bougent pas.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

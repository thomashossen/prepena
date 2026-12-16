/* Générateur com15 : mesurer une barrière non tarifaire par l'écart de prix */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = { pB: randInt(5, 30) * 10, tr: pick([2, 3, 4, 5, 6, 8]), Q: randInt(5, 40) * 100, e: pick([0.5, 1, 1.5, 2, 2.5]) };
      d.pmax = d.pB * (1 + d.tr / 100);
      d.pA = Math.round(d.pmax * rnd(1.08, 1.3));
      d.equiv = 100 * (d.pA / d.pmax - 1);
      ok = Math.abs(d.pmax * 100 - Math.round(d.pmax * 100)) < 1e-6 && d.pA > d.pmax * 1.05;
    }
    const baisse = 100 * (1 - d.pmax / d.pA), dQ = d.Q * d.e * baisse / 100, dp = d.pA - d.pmax;
    const gain = dp * d.Q + dp * dQ / 2;
    const prod = pick(['Un médicament sans ordonnance', 'Un modèle de pneumatique', 'Un appareil électroménager', 'Un jouet']);
    const contexte = `${prod} est vendu ${numN(d.pA, 0)} euros dans le pays $A$ et ${numN(d.pB, 0)} euros dans le pays $B$, tous deux membres d’un marché unique ; le coût de transport de $B$ vers $A$ représente ${d.tr} % du prix dans $B$.`;
    const questions = [
      'Calculer l’équivalent tarifaire de la barrière qui empêche l’arbitrage entre les deux marchés.',
      `La demande du pays $A$ est de ${numN(d.Q, 0)} unités au prix de ${numN(d.pA, 0)} euros et son élasticité-prix vaut $-${texN(d.e, 1)}$. Estimer l’augmentation des quantités consommées si la barrière est supprimée, puis le gain de surplus des consommateurs (approximation linéaire).`,
      'Pourquoi cette méthode peut-elle surestimer l’importance des barrières ?'
    ];
    const S = [];
    S.push(boite('1. L’équivalent tarifaire',
      `<p>Sans barrière, un arbitragiste achèterait dans $B$ pour revendre dans $A$ tant que le prix de $A$ dépasserait $${texN(d.pB, 0)}\\times ${texN(1 + d.tr / 100, 2)} = ${texN(d.pmax, 2)}$ euros. L’équivalent tarifaire de la barrière est l’écart relatif entre le prix observé et ce prix d’arbitrage :</p>`
      + formule(`\\frac{${texN(d.pA, 0)}}{${texN(d.pmax, 2)}} - 1 = ${texN(d.equiv, 2)}~\\%`)));
    S.push(boite('2. Quantités et surplus',
      `<p>Le prix baisserait de ${numN(d.pA, 0)} à ${numN(d.pmax, 2)} euros, soit de ${pc(baisse, 2)} ; avec une élasticité de $-${texN(d.e, 1)}$, la quantité augmenterait d’environ ${pc(d.e * baisse, 2)}, soit de ${numN(dQ, 1)} unités. Le gain de surplus des consommateurs est l’aire du trapèze sous la demande entre les deux prix :</p>`
      + formule(`\\Delta SC \\approx ${texN(dp, 2)}\\times ${texN(d.Q, 0)} + \\frac{1}{2}\\times ${texN(dp, 2)}\\times ${texN(dQ, 1)} = ${texN(gain, 0)}~\\text{euros}`)
      + `<p>Le premier terme est un transfert des producteurs de $A$ vers les consommateurs ; seul le second, le triangle, mesure un gain d’efficacité.</p>`));
    S.push(boite('3. Les limites de la méthode',
      `<p>L’écart de prix peut refléter des différences de qualité, de services associés, de fiscalité indirecte ou de coûts de distribution locaux, et non seulement une barrière réglementaire : attribuer tout l’écart à la barrière surestime son importance. Inversement, une barrière prohibitive qui supprime tout commerce peut coexister avec des prix proches si les marchés sont concurrentiels. C’est pourquoi les estimations récentes des obstacles internes au marché unique, comme celles du FMI (2024), qui les évaluent à l’équivalent d’un droit de 44 % pour les produits manufacturés et de 110 % pour les services, ont été discutées : elles reposent sur des modèles de gravité où l’effet frontière résiduel mêle barrières et préférences des consommateurs.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

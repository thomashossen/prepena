/* Générateur com12 : le coût d'un emploi protégé */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = { V: randInt(4, 20), p0: randInt(6, 20) * 50, tau: pick([10, 15, 20, 25, 30]), s: pick([0.3, 0.4, 0.5, 0.6]), E: randInt(8, 40) * 100 };
      d.k = arr(rnd(d.s + 0.1, 0.9), 2);
      d.hausse = Math.round(d.tau * d.k);           // hausse du prix en %
      d.p1 = d.p0 * (1 + d.hausse / 100);
      d.R = d.tau / 100 * d.p0 * d.s * d.V;           // millions
      d.surc = d.V * (d.p1 - d.p0);
      ok = Math.abs(d.p1 - Math.round(d.p1)) < 1e-9 && d.surc > d.R * 1.1 && d.hausse < d.tau;
    }
    const prod = pick([['lave-linge', 'appareils'], ['pneumatiques', 'pneumatiques'], ['panneaux solaires', 'panneaux'], ['vélos électriques', 'vélos']]);
    const net = d.surc - d.R, parE = net / d.E * 1e6, brutE = d.surc / d.E * 1e6;
    const contexte = `Un droit de douane de ${d.tau} % est imposé sur les ${prod[0]} importés. Les ventes annuelles du pays s’élèvent à ${d.V} millions de ${prod[1]}, dont ${pc(100 * d.s, 0)} sont importés, et leur prix moyen passe de ${numN(d.p0, 0)} à ${numN(d.p1, 0)} dollars, y compris pour les ${prod[1]} produits dans le pays. La mesure permet de créer ${numN(d.E, 0)} emplois.`;
    const questions = [
      'De combien le prix a-t-il augmenté ? Pourquoi le prix des produits fabriqués dans le pays augmente-t-il aussi ?',
      'Calculer le surcoût annuel supporté par les consommateurs, en supposant les ventes inchangées.',
      `Les recettes douanières sont calculées sur les importations, au prix hors droit de ${numN(d.p0, 0)} dollars. Calculer ces recettes, puis le coût par emploi créé, brut et net des recettes douanières, et commenter.`
    ];
    const S = [];
    S.push(boite('1. La hausse des prix',
      `<p>Le taux de variation du prix rapporte la hausse, $${texN(d.p1, 0)} - ${texN(d.p0, 0)} = ${texN(d.p1 - d.p0, 0)}$ dollars, au prix initial : $\\frac{${texN(d.p1 - d.p0, 0)}}{${texN(d.p0, 0)}} = ${texN(d.hausse / 100, 2)}$, soit une hausse de ${pc(d.hausse, 0)}. Elle est inférieure au droit de ${pc(d.tau, 0)} : si le droit était entièrement répercuté, le prix des produits importés augmenterait de ${pc(d.tau, 0)} ; une partie du droit est donc absorbée par les marges des distributeurs ou des exportateurs étrangers, qui baissent leur prix hors droit pour conserver leurs clients. Les producteurs nationaux, dont les concurrents sont renchéris par le droit, peuvent relever leurs prix sans perdre de clients : la protection leur permet d’accroître leurs marges autant que leurs ventes, et c’est l’ensemble des consommateurs qui paie, et non les seuls acheteurs de produits importés.</p>`));
    S.push(boite('2. Le surcoût pour les consommateurs',
      `<p>Tous les acheteurs paient la hausse de ${numN(d.p1 - d.p0, 0)} dollars, qu’ils achètent un produit importé ou un produit fabriqué dans le pays. Avec des ventes inchangées de ${d.V} millions d’unités, le surcoût vaut le nombre d’unités vendues multiplié par la hausse unitaire :</p>`
      + formule(`${d.V}\\ \\text{millions}\\times ${texN(d.p1 - d.p0, 0)}\\ \\text{dollars} = ${texN(d.surc, 0)}\\ \\text{millions de dollars par an}`)
      + `<p>L’hypothèse de ventes inchangées surestime légèrement le surcoût, car certains acheteurs renoncent à acheter lorsque le prix monte ; mais ceux-là subissent aussi une perte, celle du bien auquel ils renoncent.</p>`));
    S.push(boite('3. Le coût par emploi',
      `<p>Le droit est perçu sur les seuls produits importés, soit ${pc(100 * d.s, 0)} des ${d.V} millions d’unités, c’est-à-dire $${texN(d.s, 1)}\\times ${d.V} = ${texN(d.s * d.V, 1)}$ millions d’unités. Sur chacune, l’État prélève ${pc(d.tau, 0)} du prix hors droit, soit $${texN(d.tau / 100, 2)}\\times ${texN(d.p0, 0)} = ${texN(d.tau / 100 * d.p0, 1)}$ dollars. Les recettes douanières valent donc :</p>`
      + formule(`R = ${texN(d.tau / 100, 2)}\\times ${texN(d.p0, 0)}\\times ${texN(d.s, 1)}\\times ${d.V} = ${texN(d.R, 2)}\\ \\text{millions de dollars}`)
      + `<p>Le coût brut par emploi rapporte le surcoût des consommateurs au nombre d’emplois créés. Le surcoût étant exprimé en millions de dollars, il faut le multiplier par un million pour obtenir un résultat en dollars :</p>`
      + formule(`\\frac{${texN(d.surc, 0)}\\times 10^{6}}{${texN(d.E, 0)}} \\simeq ${texN(brutE, 0)}\\ \\text{dollars par emploi et par an}`)
      + `<p>Une partie du surcoût n’est cependant pas perdue pour le pays : les recettes douanières reviennent à l’État, qui peut les redistribuer. Le coût net retranche donc ces recettes du surcoût, $${texN(d.surc, 0)} - ${texN(d.R, 2)} = ${texN(net, 2)}$ millions de dollars, avant de le rapporter au nombre d’emplois :</p>`
      + formule(`\\frac{${texN(net, 2)}\\times 10^{6}}{${texN(d.E, 0)}} \\simeq ${texN(parE, 0)}\\ \\text{dollars par emploi et par an}`)
      + `<p>Le transfert des consommateurs vers les producteurs et l’État est considérable au regard du nombre d’emplois créés : une aide directe à l’emploi ou à la reconversion coûterait beaucoup moins cher pour le même résultat, ce qui illustre le principe de ciblage de Bhagwati et Ramaswami (1963).</p>`
      + methode(`<p>Flaaen, Hortaçsu et Tintelnot (2020) ont estimé ainsi le coût des droits américains de 2018 sur les lave-linge : environ 1,5 milliard de dollars par an pour les consommateurs, pour quelque 1 800 emplois créés, soit environ 815 000 dollars par emploi. Le coût net de ce générateur est plus faible parce qu’il déduit les recettes douanières.</p>`)));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

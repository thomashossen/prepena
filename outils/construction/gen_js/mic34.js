/* Générateur mic34 : test du monopoleur hypothétique, élasticité critique et parts de marché */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { p: pick([20, 40, 50, 80, 100, 200]), m: pick([20, 25, 30, 40, 50]), t: pick([5, 10]), e1: pick([2.5, 3, 3.5, 4, 5, 6]), e2: pick([0.8, 1, 1.2, 1.5]), Q: randInt(2, 10) * 100,
            a: pick([40, 45, 50, 55, 60]), k: pick([20, 25, 30, 40, 50]) };
      const cr = d.t / (d.t + d.m);
      ok = d.t * d.e1 / 100 > cr * 1.15 && d.t * d.e2 / 100 < cr * 0.85 && d.t * d.e1 < 60;
    }
    const secteurs = pick([
      ['les eaux minérales plates', 'les eaux minérales gazeuses et aromatisées', 'aux eaux minérales plates'],
      ['les liaisons ferroviaires entre deux villes', 'les liaisons en autocar et en avion entre ces deux villes', 'aux liaisons ferroviaires'],
      ['les livres imprimés', 'les livres numériques et audio', 'aux livres imprimés'],
      ['les yaourts aux fruits', 'les autres yaourts et desserts lactés', 'aux yaourts aux fruits']]);
    const cr = 100 * d.t / (d.t + d.m), c = d.p * (1 - d.m / 100), p1 = d.p * (1 + d.t / 100), L1 = d.t * d.e1, L2 = d.t * d.e2, ec = cr / d.t;
    const pi0 = d.Q * (d.p - c), pA = d.Q * (1 - L1 / 100) * (p1 - c), pB = d.Q * (1 - L2 / 100) * (p1 - c);
    const part2 = d.a * d.k / 100, b = 100 - d.a;
    const h1 = d.a * d.a + b * b, h2 = part2 * part2;
    const contexte = `Deux entreprises se partagent ${secteurs[0]} et veulent fusionner. L’autorité de concurrence doit délimiter le marché. Le prix moyen est de ${num(d.p)} euros et le taux de marge, $\\frac{p-c}{p}$, de ${pc(d.m, 0)}, le coût marginal étant constant. Il se vend ${num(d.Q)} milliers d’unités par an.`;
    const questions = [
      `Un monopoleur hypothétique contrôlerait ${secteurs[0]}. Quelle part de ses ventes peut-il perdre, au plus, pour qu’une hausse de prix de ${pc(d.t, 0)} reste rentable ?`,
      `L’élasticité-prix de la demande qui s’adresse ${secteurs[2]} est de ${sgn(-d.e1, 1)}. La hausse est-elle rentable ? Ce groupe de produits forme-t-il un marché ?`,
      `On ajoute ${secteurs[1]}. L’élasticité de la demande qui s’adresse à l’ensemble est de ${sgn(-d.e2, 1)}. Refaire le test, à prix, marge et quantité inchangés.`,
      `Les deux entreprises réalisent ${pc(d.a, 0)} et ${pc(b, 0)} des ventes du groupe de départ, qui représente ${pc(d.k, 0)} du marché élargi. Comparer leur part cumulée selon la définition retenue. Quel est l’enjeu ?`,
      'Un avocat objecte que l’élasticité observée au prix actuel trompe si les entreprises exercent déjà un pouvoir de marché. Expliquer.'
    ];
    const s = [];
    s.push(boite('1. La perte critique',
      `<p>La hausse de ${pc(d.t, 0)} porte la marge unitaire de ${numN(d.p - c, 2)} à ${numN(p1 - c, 2)} euros, mais fait perdre une part $\\ell$ des ventes. Le profit ne diminue pas tant que $(1-\\ell)\\times ${texN(p1 - c, 2)}\\geq ${texN(d.p - c, 2)}$. En notant $t$ la hausse et $m$ le taux de marge :</p>`
      + formule(`\\ell\\leq\\frac{t}{t+m} = \\frac{${texN(d.t, 0)}}{${texN(d.t, 0)}+${texN(d.m, 0)}} \\approx ${texN(cr, 1)}\\ \\%`)
      + `<p>Cette perte critique correspond à une élasticité de $\\frac{${texN(cr, 1)}}{${texN(d.t, 0)}}\\approx ${texN(ec, 2)}$ en valeur absolue. Plus la marge est élevée, plus chaque vente perdue coûte cher, et plus la perte tolérable est faible.</p>`));
    s.push(boite('2. Le premier groupe de produits',
      `<p>La hausse fait perdre environ $${texN(d.e1, 1)}\\times ${texN(d.t, 0)} = ${texN(L1, 1)}\\ \\%$ des ventes, plus que la perte critique. Le profit annuel passe de $${texN(d.Q, 0)}\\times ${texN(d.p - c, 2)} = ${texN(pi0, 0)}$ à $${texN(d.Q * (1 - L1 / 100), 1)}\\times ${texN(p1 - c, 2)}\\approx ${texN(pA, 0)}$ milliers d’euros : la hausse n’est pas rentable.</p>`
      + `<p>Même un vendeur unique ne pourrait pas augmenter ses prix, parce que les clients se reportent vers d’autres produits. Ce groupe est donc trop étroit pour former un marché pertinent : il faut y ajouter les substituts les plus proches.</p>`));
    s.push(boite('3. Le groupe élargi',
      `<p>La perte n’est plus que de $${texN(d.e2, 1)}\\times ${texN(d.t, 0)} = ${texN(L2, 1)}\\ \\%$, moins que les ${pc(cr, 1)} critiques. Le profit passe à $${texN(d.Q * (1 - L2 / 100), 1)}\\times ${texN(p1 - c, 2)}\\approx ${texN(pB, 0)}$ milliers d’euros : la hausse est rentable. Les clients n’ont plus où se reporter, et l’ensemble forme le marché pertinent. Le test retient le plus petit groupe de produits qui remplisse cette condition.</p>`));
    s.push(boite('4. Les parts de marché',
      `<p>Sur le groupe de départ, les deux entreprises détiendraient ensemble 100 % du marché : la fusion créerait un monopole et serait interdite. Sur le marché élargi, leurs parts sont de $${texN(d.a, 0)}\\times ${texN(d.k / 100, 2)} = ${texN(part2, 1)}\\ \\%$ et de $${texN(b, 0)}\\times ${texN(d.k / 100, 2)} = ${texN(b * d.k / 100, 1)}\\ \\%$, soit ${pc(d.k, 0)} au total. La fusion augmente l’indice de Herfindahl-Hirschman de $2\\times ${texN(part2, 1)}\\times ${texN(b * d.k / 100, 1)}\\approx ${texN(2 * part2 * b * d.k / 100, 0)}$ points, contre $2\\times ${texN(d.a, 0)}\\times ${texN(b, 0)} = ${texN(2 * d.a * b, 0)}$ avec la définition étroite.</p>`
      + `<p>Délimiter le marché décide donc souvent de l’issue du dossier. C’est pourquoi les entreprises plaident pour un marché large, et leurs concurrents pour un marché étroit.</p>`));
    s.push(boite('5. L’erreur de la cellophane',
      `<p>Une entreprise qui dispose d’un pouvoir de marché augmente son prix jusqu’à ce que ses clients commencent à partir : elle se place dans la partie élastique de la demande. L’élasticité mesurée au prix en vigueur est alors élevée, non parce que le produit a de bons substituts, mais parce qu’il est déjà trop cher. Le test conclut à tort que le marché est large et que l’entreprise n’y domine pas.</p>`
      + `<p>On a reproché cette erreur à la Cour suprême des États-Unis, qui jugea en 1956 que la cellophane de Du Pont n’était qu’un emballage souple parmi d’autres. Il faudrait partir du prix de concurrence, qui n’est pas observé : le test convient bien aux fusions, où l’on craint une hausse future, et mal aux abus de position dominante, où la hausse a peut-être déjà eu lieu.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

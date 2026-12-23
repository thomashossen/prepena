/* Générateur mic33 : sélection adverse en assurance, spirale des primes et assurance obligatoire */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0, etapes;
    while (!ok && g++ < 20000) {
      const r = pick([[2, 5, 10, 20], [1, 4, 8, 15], [2, 6, 12, 25], [1, 3, 8, 20], [3, 6, 10, 24], [2, 4, 9, 21]]);
      d = { r: r, L: pick([5000, 10000, 20000]), m: pick([20, 25, 30, 40]), N: pick([1000, 2000, 5000]) };
      d.c = r.map(x => x * d.L / 100); d.v = d.c.map(x => x * (1 + d.m / 100));
      etapes = []; let S = [0, 1, 2, 3];
      while (true) {
        const p = S.reduce((a, i) => a + d.c[i], 0) / S.length, R = S.filter(i => d.v[i] >= p);
        etapes.push({ S: S, p: p, part: S.filter(i => d.v[i] < p) });
        if (R.length === S.length) break; S = R;
      }
      ok = etapes.length >= 3 && d.v.every(x => Math.abs(arr(x, 0) - x) < 1e-9);
    }
    const nom = ['A', 'B', 'C', 'D'], moy = etapes[0].p, fin = etapes[etapes.length - 1];
    const surplus = i => d.v[i] - d.c[i], tot = [0, 1, 2, 3].reduce((a, i) => a + surplus(i), 0) * d.N, sf = fin.S.reduce((a, i) => a + surplus(i), 0) * d.N;
    const enu = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1];
    const liste = t => enu(t.map(i => nom[i]));
    const contexte = `Quatre groupes de ${num(d.N)} personnes risquent chacun de subir dans l’année un dommage de ${num(d.L)} euros. Pour être couverte entièrement, chaque personne est prête à payer ${pc(d.m, 0)} de plus que son dommage moyen, car elle est averse au risque. Les assureurs, neutres au risque et en concurrence, n’ont pas de frais de gestion.`;
    const tableau = tab(['Groupe', 'Probabilité', 'Prix accepté (€)'], d.r.map((x, i) => [nom[i], pc(x, 0), num(d.v[i])]));
    const questions = [
      'Les assureurs observent le risque de chacun. Quelles primes proposent-ils ? Qui s’assure, et quel gain collectif en résulte-t-il ?',
      'Ils ne peuvent plus distinguer les groupes. Quelle prime unique équilibrerait leurs comptes si tout le monde s’assurait ? Qui la refuse ?',
      'Poursuivre le raisonnement jusqu’à ce que la prime ne change plus. Qui reste assuré ? Combien la collectivité perd-elle ?',
      'L’assurance devient obligatoire, à la prime unique de la question 2. Qui y gagne et qui y perd ? L’obligation est-elle efficace ?',
      'Comparer avec deux autres solutions : autoriser les assureurs à exiger un examen médical, ou proposer un contrat avec une forte franchise.'
    ];
    const s = [];
    s.push(boite('1. Le risque est observé',
      `<p>La concurrence ramène chaque prime au dommage moyen du groupe, la probabilité multipliée par ${num(d.L)} : ${enu(d.c.map((x, i) => `${num(x)} euros pour ${nom[i]}`))}. Chacun étant prêt à payer ${pc(d.m, 0)} de plus, tout le monde s’assure.</p>`
      + `<p>Le gain par personne est la différence entre le prix accepté et la prime. Sur les quatre groupes, il atteint $${texN(d.N, 0)}\\times(${d.c.map(x => texN(x * d.m / 100, 0)).join('+')}) = ${texN(tot, 0)}$ euros : c’est la valeur que la collectivité accorde à la disparition du risque.</p>`));
    s.push(boite('2. Une prime unique',
      `<p>Si tous s’assurent, le dommage moyen est de $\\frac{${d.c.map(x => texN(x, 0)).join('+')}}{4} = ${texN(moy, 2)}$ euros. Cette prime dépasse ce qu’${etapes[0].part.length > 1 ? 'acceptent de payer les groupes' : 'accepte de payer le groupe'} ${liste(etapes[0].part)} (${enu(etapes[0].part.map(i => num(d.v[i])))} euros), qui ${etapes[0].part.length > 1 ? 'renoncent' : 'renonce'} à s’assurer. Les bons risques subventionneraient les mauvais : ils s’en vont.</p>`));
    s.push(boite('3. La spirale',
      `<p>Le départ des bons risques augmente le dommage moyen de ceux qui restent, donc la prime, ce qui en fait partir d’autres :</p>`
      + tab(['Tour', 'Assurés', 'Prime (€)', 'Départs'], etapes.map((e, i) => [num(i + 1), e.S.map(j => nom[j]).join(', '), numN(e.p, 0), e.part.length ? e.part.map(j => nom[j]).join(', ') : 'aucun']))
      + `<p>Il ne reste que ${fin.S.length > 1 ? 'les groupes ' + liste(fin.S) : 'le groupe ' + liste(fin.S)}. Le gain collectif tombe à ${num(sf)} euros, contre ${num(tot)} : ${num(tot - sf)} euros sont perdus, alors que toutes ces personnes étaient prêtes à payer plus que leur coût. C’est la perte sèche de la sélection adverse.</p>`));
    const gagn = [0, 1, 2, 3].filter(i => d.v[i] >= moy), perd = [0, 1, 2, 3].filter(i => d.v[i] < moy);
    s.push(boite('4. L’assurance obligatoire',
      `<p>Tout le monde est couvert à ${numN(moy, 0)} euros, et le gain collectif retrouve son maximum, ${num(tot)} euros, puisque la prime n’est qu’un transfert. L’obligation rétablit donc l’efficacité sans que l’État ait besoin de connaître les risques.</p>`
      + `<p>Elle n’est pas unanimement souhaitée. ${gagn.length > 1 ? 'Les groupes ' + liste(gagn) + ' paient' : 'Le groupe ' + liste(gagn) + ' paie'} moins que ce que la couverture vaut à ${gagn.length > 1 ? 'leurs' : 'ses'} yeux. ${perd.length > 1 ? 'Les groupes ' + liste(perd) + ' perdent' : 'Le groupe ' + liste(perd) + ' perd'} : une personne du groupe A paie ${numN(moy - d.v[0], 0)} euros de plus qu’elle ne l’aurait accepté. L’obligation ajoute à l’assurance une redistribution vers les plus exposés, ce qui est l’objet même de la Sécurité sociale.</p>`));
    s.push(boite('5. Deux autres solutions',
      `<p>L’examen médical ramène au cas où le risque est observé : il est efficace, au coût de l’examen près, mais le groupe D paie alors ${num(d.c[3])} euros au lieu de ${numN(moy, 0)}. Ceux que la naissance ou la maladie a rendus plus fragiles supportent seuls ce risque, contre lequel ils n’ont pas pu s’assurer.</p>`
      + `<p>Un contrat bon marché à forte franchise attire les bons risques, qui craignent peu de la payer, et repousse les mauvais. Les assureurs séparent ainsi les groupes sans rien observer, comme dans le modèle de Rothschild et Stiglitz (1976), mais les bons risques restent mal couverts : l’information a un coût, qu’ils sont seuls à payer.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: s.join('') };
  }
};

/* Générateur int11 : le rendement du privilège exorbitant */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = { A: randInt(20, 60) * 1000, rA: pick([4, 4.5, 5, 5.5, 6]), rL: pick([2, 2.5, 3, 3.5]), phi: pick([50, 60, 65, 70]), dep: pick([5, 8, 10, 12, 15]) };
      d.L = Math.round(d.A * rnd(1.2, 1.6) / 100) * 100;
      d.rev = d.rA / 100 * d.A - d.rL / 100 * d.L;
      ok = d.rev > 0;
    }
    const pos = d.A - d.L, seuil = 100 * d.rL / 100 * d.L / d.A, effet = d.phi / 100 * d.A * d.dep / 100;
    const contexte = `Un pays qui émet la principale monnaie de réserve détient des actifs extérieurs de ${numN(d.A, 0)} milliards de dollars et des engagements envers le reste du monde de ${numN(d.L, 0)} milliards de dollars. Ses actifs, composés surtout d’investissements directs et d’actions, rapportent ${numN(d.rA, 1)} % par an ; ses engagements, composés surtout de titres publics et de dépôts dans sa monnaie, rapportent ${numN(d.rL, 1)} %.`;
    const questions = [
      'Calculer la position extérieure nette et le solde des revenus d’investissement.',
      `Quel rendement minimal des actifs permet au pays de percevoir des revenus nets positifs malgré sa position débitrice, si les engagements rapportent ${numN(d.rL, 1)} % ?`,
      `On suppose que ${d.phi} % des actifs sont libellés en devises et que tous les engagements le sont dans la monnaie du pays. Quel est l’effet d’une dépréciation de ${d.dep} % de cette monnaie sur la position extérieure nette ?`
    ];
    const S = [];
    S.push(boite('1. Position nette et revenus',
      `<p>La position extérieure nette vaut $${texN(d.A, 0)} - ${texN(d.L, 0)} = ${texN(pos, 0)}$ milliards de dollars : le pays est débiteur net. Les revenus nets d’investissement valent :</p>`
      + formule(`${texN(d.rA / 100, 3)}\\times ${texN(d.A, 0)} - ${texN(d.rL / 100, 3)}\\times ${texN(d.L, 0)} = ${texN(d.rA / 100 * d.A, 0)} - ${texN(d.rL / 100 * d.L, 0)} = ${texN(d.rev, 0)}`)
      + `<p>Malgré une position fortement débitrice, le pays perçoit des revenus nets positifs : c’est le « privilège exorbitant » dénoncé par Valéry Giscard d’Estaing dans les années 1960, que Gourinchas et Rey (2007) ont mesuré pour les États-Unis. Le pays se comporte comme une banque, ou un fonds de capital-risque mondial : il emprunte à court terme et sans risque, et investit à long terme dans des actifs risqués.</p>`));
    S.push(boite('2. L’écart de rendement minimal',
      `<p>Les revenus nets sont la différence entre ce que rapportent les actifs, $r_A\\times ${texN(d.A, 0)}$, et ce que coûtent les engagements, $${texN(d.rL / 100, 3)}\\times ${texN(d.L, 0)}=${texN(d.rL / 100 * d.L, 0)}$. Ils sont positifs si le premier terme dépasse le second, c’est-à-dire, en divisant par le montant des actifs, si le rendement des actifs dépasse celui des engagements multiplié par le rapport des engagements aux actifs :</p>`
      + formule(`r_A > ${texN(d.rL, 1)}~\\%\\times\\frac{${texN(d.L, 0)}}{${texN(d.A, 0)}} = ${texN(seuil, 2)}~\\%`)
      + `<p> un écart de rendement d’environ ${numN(seuil - d.rL, 2)} point${seuil - d.rL >= 2 ? 's' : ''} suffit, alors que les engagements dépassent les actifs de ${pc(100 * (d.L / d.A - 1), 0)}. Plus la position débitrice est forte, plus l’écart nécessaire augmente.</p>`));
    S.push(boite('3. L’effet de valorisation',
      `<p>Les actifs en devises valent $${texN(d.phi / 100, 2)}\\times ${texN(d.A, 0)} = ${texN(d.phi / 100 * d.A, 0)}$ milliards. Quand la monnaie nationale se déprécie, chaque unité de devise vaut davantage de monnaie nationale : une dépréciation de ${d.dep} % accroît donc la valeur de ces actifs, exprimée en monnaie nationale, d’environ ${d.dep} %, soit $${texN(d.dep / 100, 2)}\\times ${texN(d.phi / 100 * d.A, 0)}\\simeq ${texN(effet, 0)}$ milliards, ce qui améliore la position nette d’autant, sans aucun flux, puisque les engagements, libellés en monnaie nationale, ne changent pas. La position passe à $${texN(pos + effet, 0)}$ milliards. Une dépréciation opère ainsi un transfert de richesse du reste du monde vers le pays émetteur : c’est l’inverse du « péché originel » des pays endettés en devises, dont une dépréciation alourdit la dette.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

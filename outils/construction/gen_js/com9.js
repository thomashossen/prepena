/* Générateur com9 : la formule des gains à l'échange d'Arkolakis, Costinot et Rodríguez-Clare */
const GEN = {
  construire: function (o) {
    const eps = pick([4, 5, 6, 8]);
    const lg = pick([0.85, 0.88, 0.9, 0.92, 0.94]), lp = pick([0.4, 0.45, 0.5, 0.55, 0.6, 0.65]);
    const dl = pick([0.02, 0.03, 0.04, 0.05]), lg2 = arr(lg + dl, 2);
    const eps2 = eps / 2;
    const G = l => Math.pow(l, -1 / eps), gG = 100 * (G(lg) - 1), gP = 100 * (G(lp) - 1);
    const perte = 100 * (1 - Math.pow(lg2 / lg, -1 / eps));
    const gP2 = 100 * (Math.pow(lp, -1 / eps2) - 1);
    const contexte = `On retient la formule d’Arkolakis, Costinot et Rodríguez-Clare (2012) : le revenu réel avec commerce est égal à $\\lambda^{-1/\\varepsilon}$ fois le revenu réel d’autarcie, où $\\lambda$ est la part des dépenses consacrées à la production nationale et $\\varepsilon$ l’élasticité du commerce aux coûts commerciaux, égale ici à ${eps}.`;
    const questions = [
      `Calculer le gain à l’échange d’un grand pays pour lequel $\\lambda = ${texN(lg, 2)}$, et celui d’une petite économie ouverte pour laquelle $\\lambda = ${texN(lp, 2)}$.`,
      `Une guerre commerciale fait passer $\\lambda$ de ${numN(lg, 2)} à ${numN(lg2, 2)} dans le grand pays. Calculer la perte de revenu réel.`,
      `Recalculer le gain de la petite économie avec une élasticité de ${numN(eps2, 0)}. Comment les gains varient-ils avec $\\varepsilon$ ? Interpréter.`
    ];
    const S = [];
    S.push(boite('1. Les gains à l’échange',
      `<p>D’après la formule d’Arkolakis, Costinot et Rodríguez-Clare, le revenu réel avec commerce, rapporté au revenu réel d’autarcie, vaut $\\lambda^{-1/\\varepsilon}$, où $\\lambda$ est la part de la dépense consacrée aux biens nationaux. En autarcie, $\\lambda = 1$ et le rapport vaut 1 ; plus le pays importe, plus $\\lambda$ est faible et plus le rapport est élevé, puisque l’exposant $-\\frac{1}{\\varepsilon}$ est négatif. Le gain à l’échange est ce rapport diminué de 1. Pour le grand pays, on calcule la puissance à l’aide de l’exponentielle et du logarithme :</p>`
      + formule(`${texN(lg, 2)}^{-1/${eps}} = e^{-\\frac{\\ln ${texN(lg, 2)}}{${eps}}} = ${texN(G(lg), 4)}`)
      + `<p>soit un gain de ${pc(gG, 2)} du revenu réel. Pour la petite économie, $${texN(lp, 2)}^{-1/${eps}} = ${texN(G(lp), 4)}$, soit un gain de ${pc(gP, 1)}. Les gains sont d’autant plus élevés que le pays est ouvert, c’est-à-dire que la part de ses dépenses consacrée aux biens étrangers, $1-\\lambda$, est grande.</p>`));
    S.push(boite('2. Le coût d’une guerre commerciale',
      `<p>Le revenu réel étant proportionnel à $\\lambda^{-1/\\varepsilon}$, le passage de $\\lambda = ${texN(lg, 2)}$ à $\\lambda = ${texN(lg2, 2)}$ le multiplie par le rapport des deux puissances, c’est-à-dire par la puissance du rapport :</p>`
      + formule(`\\left(\\frac{${texN(lg2, 2)}}{${texN(lg, 2)}}\\right)^{-1/${eps}} = ${texN(1 - perte / 100, 4)}`)
      + `<p>La perte est d’environ ${pc(perte, 2)} du revenu réel. La formule a l’avantage de ne demander que deux statistiques observables, la part de la production nationale dans la dépense et l’élasticité du commerce : elle vaut dans une large classe de modèles, d’Armington à Melitz avec une distribution de Pareto.</p>`));
    S.push(boite('3. Le rôle de l’élasticité',
      `<p>Avec $\\varepsilon = ${numN(eps2, 0)}$, le gain de la petite économie devient $${texN(lp, 2)}^{-1/${numN(eps2, 0)}} - 1 = ${texN(gP2, 1)}~\\%$, contre ${pc(gP, 1)} avec $\\varepsilon = ${eps}$. Les gains diminuent quand $\\varepsilon$ augmente : une élasticité élevée signifie que les biens étrangers sont de proches substituts des biens nationaux, si bien que renoncer à les importer coûte peu. Les gains sont au contraire élevés lorsque les importations sont difficilement substituables, comme les biens intermédiaires spécifiques ou les matières premières : Costinot et Rodríguez-Clare (2014) montrent que la prise en compte de plusieurs secteurs et des biens intermédiaires multiplie les gains estimés.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

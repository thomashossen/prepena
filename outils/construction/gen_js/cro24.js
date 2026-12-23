/* Générateur cro24 : inflation, contributions, inflation sous-jacente et inflation par ménage */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0, x;
    const poste = ['Alimentation', 'Énergie', 'Logement', 'Biens manufacturés', 'Services'];
    while (!ok && g++ < 30000) {
      d = { w: [pick([16, 17, 18]), pick([7, 8, 9]), pick([14, 15, 16]), pick([22, 23, 24, 25]), 0], v: [pick([-1, 2, 4, 6, 8, 10]), pick([-10, -6, 12, 18, 24, 30]), pick([1, 1.5, 2, 2.5]), pick([-0.5, 0.5, 1, 2, 3]), pick([2, 2.5, 3, 3.5, 4])], rv: pick([1.5, 2, 2.5, 3, 4]) };
      d.w[4] = 100 - d.w[0] - d.w[1] - d.w[2] - d.w[3];
      const ct = d.w.map((a, i) => a * d.v[i] / 100), inf = ct.reduce((a, b) => a + b, 0), ws = 100 - d.w[0] - d.w[1], sj = (ct[2] + ct[3] + ct[4]) / ws * 100;
      const wm = [d.w[0] + 6, d.w[1] + 4, d.w[2] + 12, d.w[3] - 9, d.w[4] - 13], wa = [d.w[0] - 4, d.w[1] - 2, d.w[2] - 6, d.w[3] + 3, d.w[4] + 9];
      const im = wm.reduce((a, b, i) => a + b * d.v[i] / 100, 0), ia = wa.reduce((a, b, i) => a + b * d.v[i] / 100, 0);
      x = { ct: ct, inf: inf, ws: ws, sj: sj, wm: wm, wa: wa, im: im, ia: ia };
      ok = inf > 0.5 && Math.abs(inf - sj) > 0.4 && Math.abs(im - ia) > 0.3 && Math.abs(d.rv - inf) > 0.3 && Math.abs(d.rv - im) > 0.15;
    }
    const pa = 100 * ((1 + d.rv / 100) / (1 + x.inf / 100) - 1), pam = 100 * ((1 + d.rv / 100) / (1 + x.im / 100) - 1);
    const max = x.ct.reduce((a, b, i) => Math.abs(b) > Math.abs(x.ct[a]) ? i : a, 0);
    const contexte = 'L’institut statistique d’un pays suit les prix de cinq groupes de produits. Le tableau donne leur part dans la consommation de l’ensemble des ménages, dans celle des 20 % les plus modestes et dans celle des 20 % les plus aisés, ainsi que la variation des prix sur un an.';
    const tableau = tab(['Poste', 'Tous', 'Modestes', 'Aisés', 'Prix'], poste.map((p, i) => [p, pc(d.w[i], 0), pc(x.wm[i], 0), pc(x.wa[i], 0), sgn(d.v[i], 1) + ' %']));
    const questions = [
      'Calculer l’inflation, puis la contribution de chaque poste. Quel poste contribue le plus ?',
      'Calculer l’inflation sous-jacente, c’est-à-dire hors alimentation et énergie. Pourquoi la banque centrale la suit-elle ?',
      'Calculer l’inflation subie par les ménages modestes et par les ménages aisés. Expliquer l’écart.',
      `Le revenu de tous les ménages augmente de ${pc(d.rv, 1)}. Calculer la variation du pouvoir d’achat de l’ensemble, puis celle des plus modestes.`,
      'L’année suivante, tous les prix restent à leur niveau de décembre. L’inflation en moyenne annuelle est-elle nulle ? Citer deux raisons pour lesquelles l’indice peut mal refléter le coût de la vie.'
    ];
    const s = [];
    s.push(boite('1. L’inflation et ses contributions',
      `<p>L’inflation est la moyenne des variations de prix, pondérée par les parts de budget. La contribution d’un poste est le produit de sa part par la variation de son prix :</p>`
      + tab(['Poste', 'Calcul', 'Contribution (points)'], poste.map((p, i) => [p, numN(d.w[i] / 100, 2) + ' × ' + (d.v[i] < 0 ? '(' + sgn(d.v[i], 1) + ')' : numN(d.v[i], 1)), sgn(x.ct[i], 3)]))
      + `<p>La somme donne une inflation de ${pc(x.inf, 2)}. ${max === 1 ? `L’énergie contribue le plus, alors qu’elle ne pèse que ${pc(d.w[1], 0)} du budget : une forte variation compense une faible part.` : (max === 4 ? `Les services contribuent le plus : leurs prix varient modérément, mais ils pèsent ${pc(d.w[4], 0)} du budget.` : `La plus forte contribution vient du poste « ${poste[max].toLowerCase()} », de ${sgn(x.ct[max], 2)} point.`)}</p>`));
    s.push(boite('2. L’inflation sous-jacente',
      `<p>On ne garde que trois postes, qui représentent ${pc(x.ws, 0)} du budget, et l’on rapporte leurs contributions à cette part :</p>`
      + formule(`\\frac{${texN(x.ct[2], 3)}${texS(x.ct[3], 3)}+${texN(x.ct[4], 3)}}{${texN(x.ws / 100, 2)}} \\approx ${texN(x.sj, 2)}\\ \\%`)
      + `<p>Elle est ${x.sj > x.inf ? 'supérieure' : 'inférieure'} à l’inflation totale, ${pc(x.inf, 2)}. Les prix de l’alimentation et de l’énergie dépendent des récoltes et des marchés mondiaux, sur lesquels la banque centrale n’a pas de prise, et leurs mouvements s’inversent souvent. L’inflation sous-jacente renseigne mieux sur la tendance, donc sur ce que sera l’inflation dans un ou deux ans, délai avec lequel les taux d’intérêt agissent.</p>`));
    s.push(boite('3. Une inflation par ménage',
      `<p>Avec leurs propres parts de budget, les ménages modestes subissent une inflation de ${pc(x.im, 2)} et les ménages aisés de ${pc(x.ia, 2)}. Les premiers consacrent $${texN(x.wm[0], 0)}+${texN(x.wm[1], 0)}+${texN(x.wm[2], 0)} = ${texN(x.wm[0] + x.wm[1] + x.wm[2], 0)}\\ \\%$ de leur budget à l’alimentation, à l’énergie et au logement, contre ${pc(x.wa[0] + x.wa[1] + x.wa[2], 0)} pour les seconds, qui achètent davantage de services.</p>`
      + `<p>${x.im > x.ia ? 'La hausse des prix pèse donc davantage sur les plus modestes, qui ne peuvent guère réduire ces dépenses nécessaires et disposent de peu d’épargne.' : 'Cette année, l’évolution des prix est plus favorable aux plus modestes. L’écart s’inverse lorsque l’énergie et l’alimentation renchérissent, comme en 2022.'}</p>`));
    s.push(boite('4. Le pouvoir d’achat',
      `<p>Le pouvoir d’achat est le revenu rapporté aux prix : $\\frac{${texN(1 + d.rv / 100, 3)}}{${texN(1 + x.inf / 100, 4)}}-1\\approx ${texS(pa, 2)}\\ \\%$ pour l’ensemble des ménages. Pour les plus modestes, il varie de $\\frac{${texN(1 + d.rv / 100, 3)}}{${texN(1 + x.im / 100, 4)}}-1\\approx ${texS(pam, 2)}\\ \\%$. La différence entre les deux taux, $${texN(d.rv, 1)}-${texN(x.inf, 2)} = ${texS(d.rv - x.inf, 2)}$ point, en donne une bonne approximation.</p>`
      + `<p>Une même revalorisation ne protège donc pas tout le monde de la même façon. C’est pour cette raison que le salaire minimum est indexé en France sur l’inflation que subissent les 20 % de ménages les plus modestes, et non sur l’indice général.</p>`));
    s.push(boite('5. La mesure et ses limites',
      `<p>Non. Si les prix ont augmenté pendant la première année, leur niveau de décembre est supérieur à leur moyenne : même stables ensuite, ils sont plus élevés en moyenne la seconde année. C’est l’acquis d’inflation, qui explique que l’inflation annuelle moyenne continue après la fin des hausses.</p>`
      + `<p>L’indice peut s’écarter du coût de la vie de deux façons. D’une part, les ménages remplacent les produits qui renchérissent par d’autres, ce qu’un panier fixe pendant l’année ignore. D’autre part, il est difficile de séparer la hausse du prix de l’amélioration de la qualité, pour un téléphone par exemple. Les loyers et les achats de logement, traités différemment, nourrissent aussi l’écart entre l’inflation mesurée et l’inflation ressentie.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: s.join('') };
  }
};

/* Générateur quant1 : taux de variation, taux de croissance annuel moyen, indices et contributions (page 1.3.2.6) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const v0 = pick([80, 100, 120, 150, 200, 250]);
    const t = [pick([2, 3, 4, 5, 6, 8]), pick([-6, -4, -3, -2, 1, 2]), pick([3, 4, 5, 6, 7, 9])];
    const coef = t.map(x => 1 + x / 100);
    const v = [v0]; coef.forEach(c => v.push(v[v.length - 1] * c));
    const glob = 100 * (v[3] / v0 - 1), tcam = 100 * (Math.pow(v[3] / v0, 1 / 3) - 1), moy = (t[0] + t[1] + t[2]) / 3;
    const dbl = Math.log(2) / Math.log(1 + tcam / 100);
    const pA0 = pick([10, 12, 15]), pB0 = pick([20, 25, 30]), qA0 = pick([4, 5, 6]), qB0 = pick([3, 4, 5]);
    const pA1 = pA0 + pick([1, 2, 3]), pB1 = pB0, qA1 = qA0 - pick([0, 1]), qB1 = qB0 + pick([1, 2]);
    const s = (pa, qa, pb, qb) => pa * qa + pb * qb;
    const V0 = s(pA0, qA0, pB0, qB0), V1 = s(pA1, qA1, pB1, qB1);
    const Lp = s(pA1, qA0, pB1, qB0) / V0, Pp = V1 / s(pA0, qA1, pB0, qB1), Lq = s(pA0, qA1, pB0, qB1) / V0, Pq = V1 / s(pA1, qA0, pB1, qB0);
    const contexte = `Une grandeur vaut ${numN(v0, 0)} l’année 0 et connaît ensuite trois variations annuelles successives de ${sgn(t[0], 0)} %, ${sgn(t[1], 0)} % et ${sgn(t[2], 0)} %. Un panier comporte deux biens, dont les prix et les quantités figurent dans le tableau.`;
    const tableau = tab(['Bien', 'Prix année 0', 'Quantité année 0', 'Prix année 1', 'Quantité année 1'],
      [['A', numN(pA0, 0), numN(qA0, 0), numN(pA1, 0), numN(qA1, 0)], ['B', numN(pB0, 0), numN(qB0, 0), numN(pB1, 0), numN(qB1, 0)]]);
    const questions = [
      'Calculer la valeur de la grandeur à la fin de chaque année, sa variation totale en pourcentage et son taux de croissance annuel moyen. Comparer ce dernier à la moyenne arithmétique des trois taux.',
      'En combien d’années la grandeur doublerait-elle si elle croissait durablement à son taux annuel moyen ? Vérifier avec la règle de 70.',
      'Calculer l’indice de valeur de la dépense, puis les indices de prix et de volume de Laspeyres et de Paasche. Vérifier que l’indice de valeur se décompose exactement.'
    ];
    if (niv === '2') questions.push('Calculer les indices de Fisher. Le bien A pèse 40 %, B 35 % et C 25 % d’un agrégat dont les composantes croissent de 3 %, −2 % et 6 % : calculer les contributions et la croissance de l’agrégat.');
    const S = [];
    S.push(boite('1. Taux composés et taux annuel moyen',
      `<p>Les taux se composent : la grandeur vaut ${numN(v[1], 2)}, ${numN(v[2], 2)} puis ${numN(v[3], 2)}. La variation totale est $${texN(coef[0], 2)}\\times${texN(coef[1], 2)}\\times${texN(coef[2], 2)}-1 = ${texN(glob, 2)}~\\%$, et non la somme des taux, ${pc(t[0] + t[1] + t[2], 0)}.</p>`
      + formule(`g=\\left(\\frac{${texN(v[3], 2)}}{${texN(v0, 0)}}\\right)^{1/3}-1=${texN(tcam, 2)}~\\%`)
      + `<p>La moyenne arithmétique des taux vaut ${pc(moy, 2)} : elle est supérieure au taux annuel moyen, conformément à l’inégalité entre moyennes géométrique et arithmétique.</p>`));
    S.push(boite('2. Temps de doublement',
      `<p>$T=\\ln 2/\\ln(1+g)=${texN(dbl, 1)}$ ans ; la règle de 70 donne $70/${texN(tcam, 2)}\\approx${texN(70 / tcam, 1)}$ ans, approximation d’autant meilleure que le taux est faible.</p>`));
    S.push(boite('3. Indices et partage volume-prix',
      `<p>La dépense passe de ${numN(V0, 0)} à ${numN(V1, 0)} : indice de valeur ${numN(V1 / V0, 4)}. Laspeyres : prix ${numN(Lp, 4)}, volume ${numN(Lq, 4)} ; Paasche : prix ${numN(Pp, 4)}, volume ${numN(Pq, 4)}.</p>`
      + formule(`L_q\\times P_p=${texN(Lq, 4)}\\times${texN(Pp, 4)}=${texN(Lq * Pp, 4)},\\qquad P_q\\times L_p=${texN(Pq, 4)}\\times${texN(Lp, 4)}=${texN(Pq * Lp, 4)}`)
      + `<p>Les deux produits redonnent l’indice de valeur : un volume de Laspeyres s’associe à un prix de Paasche, et inversement.</p>`));
    if (niv === '2') {
      const Fp = Math.sqrt(Lp * Pp), Fq = Math.sqrt(Lq * Pq);
      S.push(boite('4. Fisher et contributions',
        `<p>$F_p=\\sqrt{L_pP_p}=${texN(Fp, 4)}$ et $F_q=\\sqrt{L_qP_q}=${texN(Fq, 4)}$, dont le produit vaut ${numN(Fp * Fq, 4)}. Les contributions valent $0{,}40\\times3=1{,}20$, $0{,}35\\times(-2)=-0{,}70$ et $0{,}25\\times6=1{,}50$ point : l’agrégat croît de 2,00 %.</p>`));
    }
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

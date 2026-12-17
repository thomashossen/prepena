/* Générateur quant1 : taux de variation, taux de croissance annuel moyen, indices et contributions (page 1.4.3.2) */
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
    const poids = pick([[40, 35, 25], [50, 30, 20], [45, 35, 20], [30, 45, 25]]);
    const gc = [pick([2, 3, 4, 5]), pick([-3, -2, -1, 1]), pick([4, 5, 6, 8])];
    if (niv === '2') questions.push(`Calculer les indices de Fisher et vérifier que leur produit redonne l’indice de valeur. Un agrégat se compose de trois éléments, qui en représentent respectivement ${poids[0]} %, ${poids[1]} % et ${poids[2]} % l’année 0 et qui croissent de ${sgn(gc[0], 0)} %, ${sgn(gc[1], 0)} % et ${sgn(gc[2], 0)} % : calculer la contribution de chaque élément et la croissance de l’agrégat.`);
    const S = [];
    const sommeT = t[0] + t[1] + t[2];
    S.push(boite('1. Taux composés et taux annuel moyen',
      `<p>Une hausse de $t~\\%$ multiplie la grandeur par le coefficient multiplicateur $1+\\frac{t}{100}$. Chaque année, on multiplie donc la valeur de l’année précédente par le coefficient de l’année :</p>`
      + formule(`V_1=${texN(v0, 0)}\\times${texN(coef[0], 2)}=${texN(v[1], 2)},\\qquad V_2=${texN(v[1], 2)}\\times${texN(coef[1], 2)}=${texN(v[2], 2)},\\qquad V_3=${texN(v[2], 2)}\\times${texN(coef[2], 2)}=${texN(v[3], 2)}`)
      + `<p>Le coefficient multiplicateur global est le produit des coefficients annuels, $${texN(coef[0], 2)}\\times${texN(coef[1], 2)}\\times${texN(coef[2], 2)}=${texN(v[3] / v0, 4)}$, d’où une variation totale de $${texN(glob, 2)}~\\%$. Elle diffère de la somme des taux, ${pc(sommeT, 0)}, parce que chaque hausse s’applique à une valeur qui a déjà varié : les taux se composent, ils ne s’additionnent pas.</p>`
      + `<p>Le taux de croissance annuel moyen est le taux constant $g$ qui, appliqué trois années de suite, conduit de la valeur initiale à la valeur finale : $${texN(v0, 0)}\\times(1+g)^3=${texN(v[3], 2)}$. En divisant par la valeur initiale, puis en élevant à la puissance $\\frac{1}{3}$, on obtient :</p>`
      + formule(`g=\\left(\\frac{${texN(v[3], 2)}}{${texN(v0, 0)}}\\right)^{1/3}-1=${texN(tcam, 2)}~\\%`)
      + `<p>La moyenne arithmétique des trois taux vaut $\\frac{${t[0]}+(${t[1]})+${t[2]}}{3}=${texN(moy, 2)}~\\%$. Elle est ${moy > tcam ? 'supérieure' : 'égale'} au taux annuel moyen : le coefficient $1+g$ est la moyenne géométrique des coefficients annuels, et une moyenne géométrique est toujours inférieure ou égale à la moyenne arithmétique, l’égalité n’ayant lieu que si les taux sont tous égaux.</p>`));
    S.push(boite('2. Temps de doublement',
      `<p>La grandeur double au bout de $T$ années lorsque $(1+g)^T=2$. En prenant le logarithme des deux membres, $T\\ln(1+g)=\\ln 2$, d’où :</p>`
      + formule(`T=\\frac{\\ln 2}{\\ln(1+g)}=\\frac{${texN(Math.log(2), 4)}}{\\ln(${texN(1 + tcam / 100, 4)})}=${texN(dbl, 1)}~\\text{ans}`)
      + `<p>La règle de 70 repose sur deux approximations : pour un taux faible, $\\ln(1+g)\\simeq g$, et $\\ln 2\\simeq0{,}693$, si bien que $T\\simeq\\frac{0{,}693}{g}\\simeq\\frac{70}{g\\text{ en }\\%}$. Elle donne ici $\\frac{70}{${texN(tcam, 2)}}\\simeq${texN(70 / tcam, 1)}$ ans, très proche du résultat exact ; l’approximation est d’autant meilleure que le taux est faible, puisque l’écart entre $\\ln(1+g)$ et $g$ croît avec $g$.</p>`));
    const xLp = s(pA1, qA0, pB1, qB0), xPp = s(pA0, qA1, pB0, qB1);
    S.push(boite('3. Indices et partage volume-prix',
      `<p>La dépense vaut $${pA0}\\times${qA0}+${pB0}\\times${qB0}=${numN(V0, 0)}$ l’année 0 et $${pA1}\\times${qA1}+${pB1}\\times${qB1}=${numN(V1, 0)}$ l’année 1, d’où un indice de valeur $\\frac{${numN(V1, 0)}}{${numN(V0, 0)}}=${texN(V1 / V0, 4)}$. Pour séparer l’évolution des prix de celle des quantités, on évalue un même panier à deux dates différentes. L’indice de Laspeyres prend le panier de l’année 0, l’indice de Paasche celui de l’année 1 :</p>`
      + formule(`L_p=\\frac{\\sum p_1q_0}{\\sum p_0q_0}=\\frac{${numN(xLp, 0)}}{${numN(V0, 0)}}=${texN(Lp, 4)},\\qquad P_p=\\frac{\\sum p_1q_1}{\\sum p_0q_1}=\\frac{${numN(V1, 0)}}{${numN(xPp, 0)}}=${texN(Pp, 4)}`)
      + `<p>Les indices de volume se construisent de la même façon, en échangeant les rôles des prix et des quantités : on évalue les deux paniers aux prix de l’année 0 pour Laspeyres, et aux prix de l’année 1 pour Paasche.</p>`
      + formule(`L_q=\\frac{\\sum p_0q_1}{\\sum p_0q_0}=\\frac{${numN(xPp, 0)}}{${numN(V0, 0)}}=${texN(Lq, 4)},\\qquad P_q=\\frac{\\sum p_1q_1}{\\sum p_1q_0}=\\frac{${numN(V1, 0)}}{${numN(xLp, 0)}}=${texN(Pq, 4)}`)
      + `<p>Le produit d’un indice de volume de Laspeyres et d’un indice de prix de Paasche redonne exactement l’indice de valeur, car le terme $\\sum p_0q_1$ figure au dénominateur de l’un et au numérateur de l’autre : $L_q\\times P_p=\\frac{\\sum p_0q_1}{\\sum p_0q_0}\\times\\frac{\\sum p_1q_1}{\\sum p_0q_1}=\\frac{\\sum p_1q_1}{\\sum p_0q_0}$. Le même raisonnement vaut pour $P_q\\times L_p$, où c’est $\\sum p_1q_0$ qui se simplifie. On vérifie :</p>`
      + formule(`L_q\\times P_p=${texN(Lq, 4)}\\times${texN(Pp, 4)}=${texN(Lq * Pp, 4)},\\qquad P_q\\times L_p=${texN(Pq, 4)}\\times${texN(Lp, 4)}=${texN(Pq * Lp, 4)}`)
      + `<p>En revanche, le produit de deux indices de Laspeyres, $L_q\\times L_p=${texN(Lq * Lp, 4)}$, ne redonne pas l’indice de valeur : un volume de Laspeyres s’associe à un prix de Paasche, et inversement.</p>`));
    if (niv === '2') {
      const Fp = Math.sqrt(Lp * Pp), Fq = Math.sqrt(Lq * Pq);
      const ct = [poids[0] * gc[0] / 100, poids[1] * gc[1] / 100, poids[2] * gc[2] / 100], tot = ct[0] + ct[1] + ct[2];
      S.push(boite('4. Fisher et contributions',
        `<p>L’indice de Fisher est la moyenne géométrique des indices de Laspeyres et de Paasche :</p>`
        + formule(`F_p=\\sqrt{L_p\\,P_p}=\\sqrt{${texN(Lp, 4)}\\times${texN(Pp, 4)}}=${texN(Fp, 4)},\\qquad F_q=\\sqrt{L_q\\,P_q}=\\sqrt{${texN(Lq, 4)}\\times${texN(Pq, 4)}}=${texN(Fq, 4)}`)
        + `<p>Leur produit vaut $F_p\\,F_q=\\sqrt{(L_q\\,P_p)\\times(L_p\\,P_q)}$, et chacun des deux produits entre parenthèses est égal à l’indice de valeur d’après la question précédente : $F_pF_q=\\sqrt{${texN(V1 / V0, 4)}^2}=${texN(Fp * Fq, 4)}$. L’indice de Fisher décompose donc exactement la valeur, sans privilégier le panier de l’une ou l’autre année.</p>`
        + `<p>Pour les contributions, notons $Y=Y_1+Y_2+Y_3$ l’agrégat. Sa variation est la somme des variations de ses éléments, $\\Delta Y=\\Delta Y_1+\\Delta Y_2+\\Delta Y_3$; en divisant par $Y$ et en écrivant $\\frac{\\Delta Y_i}{Y}=\\frac{Y_i}{Y}\\times\\frac{\\Delta Y_i}{Y_i}$, on obtient que la croissance de l’agrégat est la somme des croissances des éléments, pondérées par leurs poids de l’année 0. Chaque terme est la contribution de l’élément, exprimée en points :</p>`
        + formule(`${texN(poids[0] / 100, 2)}\\times${texN(gc[0], 0)}=${texN(ct[0], 2)},\\qquad ${texN(poids[1] / 100, 2)}\\times(${texN(gc[1], 0)})=${texN(ct[1], 2)},\\qquad ${texN(poids[2] / 100, 2)}\\times${texN(gc[2], 0)}=${texN(ct[2], 2)}`)
        + `<p>En les additionnant, on obtient la croissance de l’agrégat : $${texN(tot, 2)}~\\%$. Un élément qui pèse peu mais croît vite peut contribuer davantage qu’un élément lourd mais peu dynamique.</p>`));
    }
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

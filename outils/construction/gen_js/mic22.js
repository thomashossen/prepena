/* Générateur mic22 : technologie additive, demandes de facteurs, offre et fonctions de coût (d'après ENS Cachan D2, 2018) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { a: pick([2, 4, 6, 8]), b: pick([2, 4, 6]), w: pick([1, 2, 4]), r: pick([1, 2, 4]), p: pick([2, 4, 6, 8, 10]) };
      d.L = Math.pow(d.p * d.a / (2 * d.w), 2); d.K = Math.pow(d.p * d.b / (2 * d.r), 2);
      if (!Number.isInteger(d.L) || !Number.isInteger(d.K) || d.L > 2000 || d.K > 2000) continue;
      d.k0 = pick([2, 3, 4, 5]); d.k1 = d.k0 + pick([2, 3, 4]);
      d.Y = pick([10, 20, 30, 40, 60]);
      const ys = (d.k0 + d.k1) / 2 * (d.b + d.r * d.a * d.a / (d.w * d.b));
      if (ys < d.b * d.k1 + 1 || ys > 400) continue;
      ok = true;
    }
    const a = d.a, b = d.b, w = d.w, r = d.r, p = d.p, Y = d.Y;
    const S = a * a / w + b * b / r;
    const prod = pick(['une boulangerie industrielle', 'une scierie', 'une entreprise de transport', 'une exploitation maraîchère']);
    const contexte = `La technologie d’${prod} est représentée par la fonction de production $Y = ${a}\\sqrt{L} + ${b}\\sqrt{K}$, où $L$ est le travail et $K$ le capital. Les facteurs sont rémunérés aux prix $w = ${w}$ et $r = ${r}$, et le bien est vendu au prix $p = ${p}$ sur un marché concurrentiel.`;
    const questions = [
      'Quelle est la nature des rendements d’échelle ? Que deviendraient-ils si l’on ajoutait à la fonction de production une constante $y_{0}$, positive ou négative ?',
      'Déterminer les demandes de facteurs qui maximisent le profit, l’offre de la firme et son profit.',
      `Déterminer les demandes conditionnelles de facteurs et la fonction de coût $C(Y)$. Calculer le coût de production de ${Y} unités et vérifier que l’offre de la question 2 égalise le prix et le coût marginal.`
    ];
    if (niv === '2') questions.push(`À court terme, le capital est fixé à $K_{0} = ${d.k0 * d.k0}$. Déterminer le coût total de court terme, puis la production qui minimise le coût moyen de court terme. L’entreprise peut aussi installer $K_{1} = ${d.k1 * d.k1}$ : à partir de quelle production anticipée a-t-elle intérêt à le faire ?`);
    const S0 = [];
    S0.push(boite('1. Les rendements d’échelle',
      `<p>Pour $\\lambda > 1$, $Y(\\lambda L, \\lambda K) = ${a}\\sqrt{\\lambda L} + ${b}\\sqrt{\\lambda K} = \\sqrt{\\lambda}\\,Y(L, K) \\lt \\lambda\\,Y(L, K)$ : la fonction est homogène de degré $\\frac{1}{2}$ et les rendements d’échelle sont <b>décroissants</b>.</p>`
      + `<p>Avec une constante, $Y = y_{0} + F(L, K)$ où $F$ est homogène de degré $\\frac{1}{2}$ : $Y(\\lambda L, \\lambda K) - \\lambda Y(L, K) = (1 - \\lambda)y_{0} + (\\sqrt{\\lambda} - \\lambda)F(L, K)$. Si $y_{0} \\geq 0$, ce terme est négatif et les rendements restent décroissants ; si $y_{0} \\lt 0$, ce qui représente une production perdue à la mise en route, ou un coût d’installation, il est positif pour de faibles productions : les rendements sont croissants au voisinage de l’origine et décroissants au-delà. Si $F$ était homogène de degré 1, comme la fonction de Cobb-Douglas $L^{\\alpha}K^{1 - \\alpha}$ de la première partie du sujet d’origine, le signe de $y_{0}$ suffirait à trancher : rendements décroissants si $y_{0} > 0$, constants si $y_{0} = 0$, croissants si $y_{0} \\lt 0$.</p>`));
    const Ys = p * S / 2, Pi = p * p * S / 4;
    S0.push(boite('2. La maximisation du profit',
      `<p>Le profit $\\Pi = p\\left(${a}\\sqrt{L} + ${b}\\sqrt{K}\\right) - ${w}L - ${r}K$ est séparable et concave en chaque facteur. Les conditions du premier ordre égalisent la productivité marginale en valeur et le prix du facteur :</p>`
      + formule(`\\frac{${a}p}{2\\sqrt{L}} = w \\iff L = \\left(\\frac{${a}p}{2w}\\right)^{2} = ${texN(d.L, 0)}, \\qquad \\frac{${b}p}{2\\sqrt{K}} = r \\iff K = \\left(\\frac{${b}p}{2r}\\right)^{2} = ${texN(d.K, 0)}`)
      + `<p>L’offre vaut $Y = ${a}\\times ${texN(Math.sqrt(d.L), 0)} + ${b}\\times ${texN(Math.sqrt(d.K), 0)} = ${texN(Ys, 2)}$, soit $Y(p) = \\frac{p}{2}\\left(\\frac{${a * a}}{w} + \\frac{${b * b}}{r}\\right)$, et le profit $\\Pi = ${texN(Pi, 2)}$, soit $\\Pi(p) = \\frac{p^{2}}{4}\\left(\\frac{${a * a}}{w} + \\frac{${b * b}}{r}\\right)$. On vérifie le lemme de Hotelling : $\\Pi'(p) = Y(p)$.</p>`));
    const Lc = Math.pow(Y * a / (w * S), 2), Kc = Math.pow(Y * b / (r * S), 2), CY = Y * Y / S;
    S0.push(boite('3. La minimisation du coût',
      `<p>On minimise $${w}L + ${r}K$ sous la contrainte $${a}\\sqrt{L} + ${b}\\sqrt{K} = Y$. Le lagrangien donne $w = \\frac{${a}\\lambda}{2\\sqrt{L}}$ et $r = \\frac{${b}\\lambda}{2\\sqrt{K}}$, d’où $\\sqrt{L} = \\frac{${a}\\lambda}{2w}$ et $\\sqrt{K} = \\frac{${b}\\lambda}{2r}$. En reportant dans la contrainte, $${a}\\times\\frac{${a}\\lambda}{2w} + ${b}\\times\\frac{${b}\\lambda}{2r} = Y$, soit $\\frac{\\lambda}{2}\\,\\Sigma = Y$, avec $\\Sigma = \\frac{${a * a}}{w} + \\frac{${b * b}}{r} = ${texN(S, 2)}$. On en tire $\\lambda = \\frac{2Y}{\\Sigma}$, que l’on reporte dans $\\sqrt{L}$ et $\\sqrt{K}$. Le coût vaut enfin $wL + rK = \\frac{Y^{2}}{\\Sigma^{2}}\\left(\\frac{${a * a}}{w} + \\frac{${b * b}}{r}\\right) = \\frac{Y^{2}}{\\Sigma^{2}}\\,\\Sigma$ :</p>`
      + formule(`L(Y) = \\left(\\frac{${a}\\,Y}{w\\,\\Sigma}\\right)^{2}, \\qquad K(Y) = \\left(\\frac{${b}\\,Y}{r\\,\\Sigma}\\right)^{2}, \\qquad C(Y) = wL + rK = \\frac{Y^{2}}{\\Sigma} = \\frac{Y^{2}}{${texN(S, 2)}}`)
      + `<p>Pour ${Y} unités, $L = ${texN(Lc, 2)}$, $K = ${texN(Kc, 2)}$ et $C = ${texN(CY, 2)}$. Le coût marginal vaut $\\frac{2Y}{\\Sigma}$ ; l’égaliser au prix donne $Y = \\frac{p\\,\\Sigma}{2} = ${texN(Ys, 2)}$, l’offre de la question 2. Le coût moyen $\\frac{Y}{\\Sigma}$ est croissant, conformément aux rendements décroissants.</p>`
      + methode('<p>La dualité relie les deux programmes : l’offre se déduit de la fonction de coût par l’égalité du prix et du coût marginal, et les demandes conditionnelles de facteurs, dérivées de la fonction de coût par rapport aux prix des facteurs (lemme de Shephard), coïncident avec les demandes non conditionnelles lorsque la production est celle qui maximise le profit.</p>')));
    if (niv === '2') {
      const K0 = d.k0 * d.k0, K1 = d.k1 * d.k1, y0 = b * d.k0, y1 = b * d.k1;
      const z = -y0 + Math.sqrt(y0 * y0 + r * K0 * a * a / w), Ym = y0 + z, CMm = (r * K0 + w * z * z / (a * a)) / Ym;
      const Yseuil = (d.k0 + d.k1) / 2 * (b + r * a * a / (w * b));
      S0.push(boite('4. Le court terme et le choix de la capacité',
        `<p>Avec $K_{0} = ${K0}$, le capital produit à lui seul $${b}\\sqrt{${K0}} = ${y0}$ unités ; au-delà, $L = \\left(\\frac{Y - ${y0}}{${a}}\\right)^{2}$, et le coût de court terme vaut :</p>`
        + formule(`C_{CT}(Y) = \\underbrace{${r}\\times ${K0}}_{\\text{coût fixe}} + \\underbrace{${w}\\left(\\frac{Y - ${y0}}{${a}}\\right)^{2}}_{\\text{coût variable}}, \\qquad Y \\geq ${y0}`)
        + `<p>Le coût moyen est minimal là où il égale le coût marginal $\\frac{${2 * w}(Y - ${y0})}{${a * a}}$. En posant $z = Y - ${y0}$, cette égalité s’écrit $\\frac{${w}}{${a * a}}\\left(z^{2} + ${2 * y0}z\\right) = ${r * K0}$, d’où $z = ${texN(z, 2)}$, $Y = ${texN(Ym, 2)}$ et un coût moyen minimal de ${numN(CMm, 2)}. Le coût marginal coupe le coût moyen en son minimum, puisque la dérivée du coût moyen, $\\frac{C_{m} - CM}{Y}$, s’annule quand $C_{m} = CM$.</p>`
        + `<p>Avec $K_{1} = ${K1}$, le coût fixe est plus élevé ($${r * K1}$), mais le coût variable plus faible pour une même production. La différence des deux coûts de court terme est affine en $Y$, car les termes en $Y^{2}$ s’annulent :</p>`
        + formule(`C_{1}(Y) - C_{0}(Y) = ${r * (K1 - K0)} - \\frac{${w}\\times ${b}\\,(${d.k1} - ${d.k0})}{${a * a}}\\left(2Y - ${y0 + y1}\\right) \\leq 0 \\iff Y \\geq Y_{s} = ${texN(Yseuil, 2)}`)
        + `<p>L’entrepreneur installe la grande capacité s’il anticipe une production supérieure à ${numN(Yseuil, 2)} : il arbitre entre un coût fixe plus élevé et un coût variable plus faible. La courbe de coût de long terme $\\frac{Y^{2}}{${texN(S, 2)}}$ est l’enveloppe inférieure des courbes de court terme.</p>`));
    }
    S0.push(plusLoin('<p>Le sujet d’origine, avec la technologie $3L^{2/3} + K^{2/3}$, conduit aux mêmes raisonnements. La séparabilité additive des facteurs, rare en pratique, simplifie les calculs : la productivité marginale de chaque facteur ne dépend pas de la quantité de l’autre, si bien que chacun est employé indépendamment, et un seul facteur suffit à produire.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S0.join('') };
  }
};

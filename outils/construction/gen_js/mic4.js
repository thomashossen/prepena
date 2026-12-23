/* Générateur mic4 : décomposition de l'effet d'une variation de prix selon Hicks et selon Slutsky (Cobb-Douglas) */
const GEN = {
  construire: function (o) {
    const sens = (!o.sens || o.sens === 'auto') ? pick(['hausse', 'baisse']) : o.sens;
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.al = pick([0.25, 0.4, 0.5, 0.6, 0.75]);
      d.R = 100 * randInt(4, 30);
      d.py = pick([1, 2, 4, 5]);
      d.p0 = pick([1, 2, 4, 5, 8, 10]);
      d.k = sens === 'hausse' ? pick([1.25, 1.5, 2, 2.5]) : pick([0.5, 0.6, 0.75, 0.8]);
      d.p1 = d.p0 * d.k;
      d.xA = d.al * d.R / d.p0; d.yA = (1 - d.al) * d.R / d.py; d.xC = d.al * d.R / d.p1;
      if (Math.abs(d.xA - Math.round(d.xA)) > 1e-9 || Math.abs(d.yA - Math.round(d.yA)) > 1e-9) continue;
      if (Math.abs(d.xC * 100 - Math.round(d.xC * 100)) > 1e-6) continue;
      ok = true;
    }
    const al = d.al, Rv = d.R, py = d.py, p0 = d.p0, p1 = d.p1, xA = d.xA, yA = d.yA, xC = d.xC;
    const alT = texN(al, 2), bT = texN(1 - al, 2);
    const RH = Rv * Math.pow(p1 / p0, al), xH = al * RH / p1, yH = (1 - al) * RH / py;
    const RS = p1 * xA + py * yA, xS = al * RS / p1, yS = (1 - al) * RS / py;
    const UA = Math.pow(xA, al) * Math.pow(yA, 1 - al);
    const verbe = sens === 'hausse' ? 'augmente' : 'diminue';
    const bien = pick([['le gaz', 'mégawattheures', 'le mégawattheure'], ['les fruits frais', 'kilogrammes', 'le kilogramme'], ['le carburant', 'litres', 'le litre'], ['les transports en commun', 'trajets', 'le trajet']]);
    const contexte = `Un ménage dispose d’un revenu de $R = ${texN(Rv, 0)}$ euros, qu’il partage entre ${bien[0]} ($x$, en ${bien[1]}) et un bien composite $y$, de prix $p_y = ${py}$. Ses préférences sont représentées par $U(x, y) = x^{${alT}}y^{${bT}}$. Le prix de $x$, initialement de $p_x = ${texN(p0, 2)}$ euros ${bien[2]}, ${verbe} et passe à $p'_x = ${texN(p1, 2)}$ euros.`;
    const questions = [
      'Déterminer le panier initial $A$ et le panier final $C$, ainsi que l’effet total de la variation de prix sur la demande de $x$.',
      'Décomposer cet effet au sens de Hicks : déterminer le revenu compensé qui permet d’atteindre l’utilité initiale aux nouveaux prix, le panier compensé $B$, l’effet de substitution et l’effet de revenu.',
      'Décomposer le même effet au sens de Slutsky, en compensant le ménage de façon qu’il puisse racheter son panier initial. Comparer les deux décompositions.'
    ];
    if (niv === '2') questions.push('Pour une variation infinitésimale du prix, écrire l’équation de Slutsky pour la demande de $x$ et calculer, en fonction de $\\alpha$, $R$ et $p_x$, l’effet de substitution et l’effet de revenu. En déduire l’élasticité-prix compensée de la demande au prix initial.');
    const S = [];
    S.push(boite('1. Paniers initial et final',
      `<p>Avec une fonction de Cobb-Douglas, le ménage consacre la part ${pc(100 * al, 0)} de son revenu à $x$ : $x^* = \\frac{${alT}\\,R}{p_x}$ et $y^* = \\frac{${bT}\\,R}{p_y}$.</p>`
      + formule(`A = \\left(\\frac{${alT}\\times ${texN(Rv, 0)}}{${texN(p0, 2)}} ; \\frac{${bT}\\times ${texN(Rv, 0)}}{${py}}\\right) = (${texN(xA, 2)} ; ${texN(yA, 2)}), \\qquad C = (${texN(xC, 2)} ; ${texN(yA, 2)})`)
      + `<p>La demande de $y$ ne dépend pas de $p_x$. L’effet total sur la demande de $x$ vaut $${texN(xC, 2)} - ${texN(xA, 2)} = ${texS(xC - xA, 2)}$. L’utilité initiale vaut $u_A = ${texN(xA, 2)}^{${alT}}\\times ${texN(yA, 2)}^{${bT}} = ${texN(UA, 3)}$.</p>`));
    S.push(boite('2. La décomposition de Hicks',
      `<p>Le panier compensé minimise la dépense aux nouveaux prix sous la contrainte $U(x, y) = u_A$. Une façon simple de le trouver consiste à chercher le revenu qui, aux nouveaux prix, donne au ménage l’utilité $u_A$ lorsqu’il choisit son panier optimal. En reportant les demandes dans la fonction d’utilité, l’utilité obtenue avec le revenu $R$ vaut $\\left(\\frac{${alT}\\,R}{p_x}\\right)^{${alT}}\\left(\\frac{${bT}\\,R}{p_y}\\right)^{${bT}} = R\\left(\\frac{${alT}}{p_x}\\right)^{${alT}}\\left(\\frac{${bT}}{p_y}\\right)^{${bT}}$ : elle est proportionnelle au revenu et à $p_x^{-${alT}}$. Pour conserver la même utilité lorsque $p_x$ passe à $p'_x$, le revenu doit donc être multiplié par $\\left(\\frac{p'_x}{p_x}\\right)^{${alT}}$ :</p>`
      + formule(`R_H = R\\left(\\frac{p'_x}{p_x}\\right)^{${alT}} = ${texN(Rv, 0)}\\times ${texN(d.k, 2)}^{${alT}} = ${texN(RH, 2)}`)
      + `<p>et le panier compensé est $B = \\left(\\frac{${alT}\\times ${texN(RH, 2)}}{${texN(p1, 2)}} ; \\frac{${bT}\\times ${texN(RH, 2)}}{${py}}\\right) = (${texN(xH, 2)} ; ${texN(yH, 2)})$. On vérifie que $U(B) = u_A$.</p>`
      + tab(['', 'Variation de $x$'], [['Effet de substitution ($A \\to B$)', '$' + texS(xH - xA, 2) + '$'], ['Effet de revenu ($B \\to C$)', '$' + texS(xC - xH, 2) + '$'], ['Effet total ($A \\to C$)', '$' + texS(xC - xA, 2) + '$']])
      + `<p>L’effet de substitution est de sens opposé à la variation du prix, comme l’établit la concavité de la fonction de dépense. ${sens === 'hausse' ? `La hausse du prix réduit le pouvoir d’achat ; le bien étant normal, l’effet de revenu renforce l’effet de substitution. Le ménage aurait besoin de $${texN(RH - Rv, 2)}$ euros supplémentaires pour conserver son utilité : c’est la variation compensatrice.` : `La baisse du prix accroît le pouvoir d’achat ; le bien étant normal, l’effet de revenu renforce l’effet de substitution. Le ménage pourrait céder $${texN(Rv - RH, 2)}$ euros sans perdre d’utilité par rapport à la situation initiale : c’est la variation compensatrice de la baisse.`}</p>`));
    S.push(boite('3. La décomposition de Slutsky',
      `<p>Le revenu qui permet de racheter le panier initial aux nouveaux prix vaut $R_S = p'_x\\,x_A + p_y\\,y_A = ${texN(p1, 2)}\\times ${texN(xA, 2)} + ${py}\\times ${texN(yA, 2)} = ${texN(RS, 2)}$. Avec ce revenu, le ménage choisirait $B' = (${texN(xS, 2)} ; ${texN(yS, 2)})$.</p>`
      + tab(['', 'Hicks', 'Slutsky'], [['Revenu compensé', '$' + texN(RH, 2) + '$', '$' + texN(RS, 2) + '$'], ['Effet de substitution', '$' + texS(xH - xA, 2) + '$', '$' + texS(xS - xA, 2) + '$'], ['Effet de revenu', '$' + texS(xC - xH, 2) + '$', '$' + texS(xC - xS, 2) + '$']])
      + `<p>La compensation de Slutsky est plus généreuse que celle de Hicks (${numN(RS, 2)} contre ${numN(RH, 2)} euros) : le panier initial redevient accessible, mais le ménage peut faire mieux en recomposant sa consommation, et il atteint une utilité supérieure à $u_A$. Les deux décompositions coïncident pour une variation infinitésimale du prix ; la compensation de Slutsky, qui ne requiert que l’observation du panier initial, est celle des indices de prix à pondération fixe.</p>`));
    if (niv === '2') {
      const SE = -al * (1 - al) * Rv / (p0 * p0), RE = -al * al * Rv / (p0 * p0), TOT = -al * Rv / (p0 * p0);
      S.push(boite('4. L’équation de Slutsky',
        `<p>L’équation de Slutsky s’écrit $\\frac{\\partial x^*}{\\partial p_x} = \\frac{\\partial h_x}{\\partial p_x} - x^*\\frac{\\partial x^*}{\\partial R}$. Avec $x^* = \\frac{\\alpha R}{p_x}$, l’effet total vaut $-\\frac{\\alpha R}{p_x^2}$ et l’effet de revenu $-\\frac{\\alpha R}{p_x}\\times\\frac{\\alpha}{p_x} = -\\frac{\\alpha^2R}{p_x^2}$ ; l’effet de substitution en est la différence :</p>`
        + formule(`\\frac{\\partial h_x}{\\partial p_x} = -\\frac{\\alpha(1-\\alpha)R}{p_x^2} = -\\frac{${alT}\\times ${bT}\\times ${texN(Rv, 0)}}{${texN(p0, 2)}^2} = ${texN(SE, 3)}`)
        + `<p>contre un effet de revenu de $${texN(RE, 3)}$ et un effet total de $${texN(TOT, 3)}$ unités par euro de hausse du prix. L’élasticité-prix compensée vaut $\\frac{\\partial h_x}{\\partial p_x}\\frac{p_x}{x^*} = -(1 - \\alpha) = ${texN(-(1 - al), 2)}$, et l’élasticité non compensée $-1$ se décompose en $-(1-\\alpha)$ pour la substitution et $-\\alpha$ pour le revenu, soit la part budgétaire du bien multipliée par son élasticité-revenu, égale à 1.</p>`
        + methode('<p>L’effet de revenu est d’autant plus important que le bien pèse lourd dans le budget : c’est pourquoi les biens de Giffen ne peuvent être que des biens inférieurs absorbant une grande part des dépenses, comme le riz pour les ménages pauvres du Hunan étudiés par Jensen et Miller.</p>')));
    }
    S.push(plusLoin('<p>La distinction entre les deux compensations éclaire le débat sur la mesure de l’inflation : un indice de Laspeyres, qui valorise le panier de la période de base aux nouveaux prix, surestime la hausse du coût de la vie à utilité constante, parce qu’il ignore les substitutions des consommateurs vers les biens devenus relativement moins chers.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

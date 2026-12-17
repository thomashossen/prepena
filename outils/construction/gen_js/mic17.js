/* Générateur mic17 : monopole, perte sèche, indice de Lerner et répercussion d'un impôt unitaire */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.b = pick([1, 1, 2, 0.5]);
      d.k = randInt(5, 25);
      d.A = 4 * d.b * d.k;
      d.c = 5 * randInt(1, 8);
      d.a = d.c + d.A;
      d.j = randInt(1, Math.max(1, Math.floor(d.k / 2)));
      d.t = 2 * d.b * d.j;
      d.eps = pick([1.5, 2, 2.5, 3, 4, 5]);
      if (d.a > 260 || d.t < 2) continue;
      ok = true;
    }
    const a = d.a, b = d.b, c = d.c, A = d.A, t = d.t, eps = d.eps;
    const qui = pick(['un laboratoire titulaire du brevet d’un médicament', 'l’unique fabricant d’un composant électronique', 'le concessionnaire exclusif d’un service de transport', 'une entreprise seule autorisée à exploiter un gisement']);
    const pente = b === 1 ? '' : texN(b, 2);
    const co = x => (Math.abs(x - 1) < 1e-9 ? '' : texN(x, 2));
    const contexte = `Sur son marché, ${qui} fait face à la demande inverse $P(q) = ${a} - ${pente}q$. Son coût marginal est constant et égal à ${c}, sans coût fixe.`;
    const questions = [
      'Déterminer la quantité, le prix et le profit du monopole.',
      'Calculer l’indice de Lerner et l’élasticité-prix de la demande au point d’équilibre. Vérifier la règle de l’inverse de l’élasticité.',
      'Déterminer l’équilibre qui prévaudrait si l’entreprise tarifait au coût marginal, puis la perte sèche du monopole et le transfert des consommateurs vers le monopoleur.',
      `L’État instaure un impôt de ${numN(t, 2)} par unité vendue, acquitté par le monopoleur. Calculer le nouveau prix, la part de l’impôt répercutée sur le prix, la recette fiscale et la nouvelle perte sèche.`
    ];
    if (niv === '2') questions.push(`On suppose maintenant que la demande a une élasticité-prix constante égale à $-${texN(eps, 2)}$, le coût marginal restant égal à ${c}. Déterminer le prix de monopole avant et après l’impôt, et comparer la répercussion avec celle obtenue pour la demande linéaire.`);
    const S = [];
    const qm = A / (2 * b), pm = a - b * qm, pim = (pm - c) * qm, qc = A / b;
    S.push(boite('1. L’équilibre du monopole',
      `<p>Le monopoleur maximise $\\Pi(q) = (${a} - ${pente}q)q - ${c}q$. La recette $R(q) = ${a}q - ${pente}q^{2}$ a pour dérivée la recette marginale $R'(q) = ${a} - ${co(2 * b)}q$ : vendre une unité de plus rapporte son prix, mais oblige à baisser le prix de toutes les unités déjà vendues. Le coût marginal vaut ${c}. Le profit est maximal lorsque la dernière unité rapporte autant qu’elle coûte, c’est-à-dire lorsque $R'(q) = C'(q)$ :</p>`
      + formule(`${a} - ${co(2 * b)}q = ${c} \\iff q^{m} = ${co(2 * b) ? `\\frac{${A}}{${texN(2 * b, 2)}} = ` : ''}${texN(qm, 2)}, \\qquad p^{m} = ${a} - ${b === 1 ? '' : pente + '\\times '}${texN(qm, 2)} = ${texN(pm, 2)}, \\qquad \\Pi^{m} = (${texN(pm, 2)} - ${c})\\times ${texN(qm, 2)} = ${texN(pim, 2)}`)
      + '<p>La condition du second ordre est vérifiée, car le profit est une fonction du second degré de coefficient dominant négatif, donc concave : le point où sa dérivée s’annule est bien un maximum.</p>'));
    const L = (pm - c) / pm, el = pm / (b * qm);
    S.push(boite('2. L’indice de Lerner',
      `<p>L’indice de Lerner vaut $\\frac{p^{m} - c}{p^{m}} = \\frac{${texN(pm - c, 2)}}{${texN(pm, 2)}} \\approx ${texN(L, 3)}$. La demande directe s’écrit $D(p) = ${b === 1 ? `${a} - p` : `\\frac{${a} - p}{${texN(b, 2)}}`}$, d’où une élasticité-prix :</p>`
      + formule(`\\varepsilon = D'(p)\\,\\frac{p}{D(p)} = ${b === 1 ? '-' : `-\\frac{1}{${texN(b, 2)}}\\times`}\\frac{${texN(pm, 2)}}{${texN(qm, 2)}} \\approx -${texN(el, 3)}, \\qquad \\frac{1}{|\\varepsilon|} \\approx ${texN(1 / el, 3)}`)
      + `<p>On retrouve bien $\\frac{p - c}{p} = \\frac{1}{|\\varepsilon|}$. L’élasticité dépasse 1 en valeur absolue : le monopoleur se situe dans la partie élastique de la demande.</p>`));
    const sc_c = b * qc * qc / 2, sc_m = b * qm * qm / 2, ps = A * A / (8 * b);
    S.push(boite('3. La perte sèche',
      `<p>Le surplus des consommateurs est l’aire du triangle situé sous la demande et au-dessus du prix payé ; pour une quantité $q$, sa hauteur vaut $${a} - p = ${pente}q$, et son aire $\\frac{1}{2}\\times q\\times ${pente}q$. Au coût marginal, $p^{c} = ${c}$ et $q^{c} = ${b === 1 ? '' : `\\frac{${A}}{${texN(b, 2)}} = `}${texN(qc, 2)}$ : le surplus des consommateurs vaut ${numN(sc_c, 2)} et le profit est nul. En monopole, le surplus des consommateurs tombe à ${numN(sc_m, 2)} et le profit atteint ${numN(pim, 2)}. La perte sèche est l’aire du triangle compris entre la demande et le coût marginal, de $q^{m}$ à $q^{c}$ :</p>`
      + formule(`PS = \\frac{1}{2}\\,(p^{m} - c)(q^{c} - q^{m}) = \\frac{1}{2}\\times ${texN(pm - c, 2)}\\times ${texN(qc - qm, 2)} = ${texN(ps, 2)}`)
      + `<p>Sur les ${numN(sc_c - sc_m, 2)} de surplus perdus par les consommateurs, ${numN(pim, 2)} sont transférés au monopoleur et ${numN(ps, 2)} sont perdus pour tous.</p>`));
    const qt = (A - t) / (2 * b), pt = a - b * qt, rec = t * qt, pst = b * (qc - qt) * (qc - qt) / 2;
    S.push(boite('4. L’impôt unitaire',
      `<p>L’impôt s’ajoute au coût marginal : la condition devient $${a} - ${co(2 * b)}q = ${c} + ${texN(t, 2)}$, d’où $q_{t} = ${texN(qt, 2)}$ et $p_{t} = ${texN(pt, 2)}$. Le prix augmente de ${numN(pt - pm, 2)}, soit ${pc(100 * (pt - pm) / t, 0)} de l’impôt. Ce résultat est général avec une demande linéaire et un coût marginal constant : la quantité de monopole vaut $\\frac{a - c}{2b}$, donc une hausse $t$ du coût la réduit de $\\frac{t}{2b}$, et le prix, qui vaut $a - bq$, augmente de $b\\times\\frac{t}{2b} = \\frac{t}{2}$ : le monopoleur répercute la moitié de l’impôt.</p>`
      + `<p>La recette fiscale vaut $${texN(t, 2)}\\times ${texN(qt, 2)} = ${texN(rec, 2)}$. La perte sèche, mesurée par rapport à la tarification au coût marginal sans impôt, passe de ${numN(ps, 2)} à $\\frac{${texN(b, 2)}}{2}(q^{c} - q_{t})^{2} = ${texN(pst, 2)}$ : l’impôt aggrave la sous-production du monopole.</p>`
      + methode('<p>La répercussion d’un impôt par un monopoleur dépend de la courbure de la demande, et non de sa seule pente : elle est partielle pour une demande linéaire, et plus que complète pour une demande d’élasticité constante.</p>')));
    if (niv === '2') {
      const mk = eps / (eps - 1), p0 = mk * c, p1 = mk * (c + t);
      S.push(boite('5. Demande d’élasticité constante',
        `<p>La règle de l’inverse de l’élasticité, vérifiée à la question 2, donne $\\frac{p - c}{p} = \\frac{1}{${texN(eps, 2)}}$. On en tire $p - c = \\frac{p}{\\varepsilon}$, soit $p\\left(1 - \\frac{1}{\\varepsilon}\\right) = c$, c’est-à-dire $p = \\frac{\\varepsilon}{\\varepsilon - 1}\\,c$ : comme l’élasticité ne dépend pas du prix, le prix est égal au coût multiplié par le coefficient constant $\\frac{\\varepsilon}{\\varepsilon - 1} = ${texN(mk, 3)}$ :</p>`
        + formule(`p_{0} = ${texN(mk, 3)}\\times ${c} = ${texN(p0, 2)}, \\qquad p_{1} = ${texN(mk, 3)}\\times (${c} + ${texN(t, 2)}) = ${texN(p1, 2)}`)
        + `<p>Le prix augmente de ${numN(p1 - p0, 2)}, soit ${pc(100 * mk, 0)} de l’impôt : la répercussion est plus que complète, alors qu’elle n’était que de moitié avec la demande linéaire. Avec une élasticité constante, le monopoleur applique au coût un coefficient fixe, si bien que toute hausse du coût, impôt compris, est multipliée par ce coefficient ; avec une demande linéaire, au contraire, la demande devient plus élastique à mesure que le prix monte, ce qui freine la répercussion.</p>`));
    }
    S.push(plusLoin('<p>Harberger (1954) estimait la perte sèche des monopoles américains à moins d’un dixième de point de produit ; Posner (1975) y ajoute les dépenses engagées pour obtenir ou conserver la rente de monopole, qui peuvent aller jusqu’à la dissiper entièrement.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

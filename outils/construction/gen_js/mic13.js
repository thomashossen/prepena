/* Générateur mic13 : taux marginal supérieur optimal (formule de Saez), effet mécanique et effet de comportement */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.a = pick([1.5, 1.6, 1.8, 2, 2.2, 2.5, 3]);
      d.e = pick([0.2, 0.25, 0.3, 0.4, 0.5]);
      d.e2 = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4].filter(x => x < d.e));
      d.zb = pick([150, 180, 200, 250, 300, 500]);
      d.zm = d.a * d.zb / (d.a - 1);
      if (Math.abs(d.zm - Math.round(d.zm)) > 1e-9) continue;
      d.t0 = pick([41, 45, 49, 55, 60, 66]);
      d.ts = 1 / (1 + d.a * d.e);
      if (Math.abs(100 * d.ts - d.t0) < 1.5) continue;
      d.N = pick([20, 30, 40, 50, 60, 80]);                       // milliers de contribuables concernés
      if (niv === '2') { d.g = pick([0.2, 0.25, 0.3, 0.4, 0.5]); }
      ok = true;
    }
    const a = d.a, e = d.e, e2 = d.e2, zb = d.zb, zm = d.zm, t0 = d.t0 / 100, ts = d.ts, N = d.N;
    const contexte = niv === '2'
      ? `Au-delà de ${numN(zb, 0)} milliers d’euros de revenu imposable annuel, les revenus de ${numN(N, 0)} milliers de contribuables suivent une loi de Pareto, et leur revenu moyen est de ${numN(zm, 0)} milliers d’euros. Le taux marginal supérieur, qui s’applique à la part du revenu au-delà de ce seuil, est de ${pc(100 * t0, 0)}. Le revenu imposable de chaque contribuable réagit au taux marginal avec une élasticité $e = ${texN(e, 2)}$ par rapport au taux net $1 - \\tau$.`
      : `Au-delà de ${numN(zb, 0)} milliers d’euros de revenu imposable annuel, les revenus de ${numN(N, 0)} milliers de contribuables suivent une loi de Pareto de paramètre $a = ${texN(a, 1)}$. Le taux marginal supérieur, qui s’applique à la part du revenu au-delà de ce seuil, est de ${pc(100 * t0, 0)}. Le revenu imposable de chaque contribuable réagit au taux marginal avec une élasticité $e = ${texN(e, 2)}$ par rapport au taux net $1 - \\tau$.`;
    const questions = niv === '2'
      ? ['Rappeler pourquoi le rapport $\\frac{z_{m}}{z_{m} - \\bar z}$ entre le revenu moyen au-dessus du seuil et l’écart de ce revenu moyen au seuil est constant pour une loi de Pareto, et en déduire le paramètre $a$.']
      : ['Calculer le revenu moyen des contribuables au-dessus du seuil.'];
    questions.push('Relever le taux marginal supérieur d’un point de pourcentage : calculer l’effet mécanique sur la recette, à comportements inchangés, puis l’effet de comportement. Faut-il relever ou abaisser le taux pour accroître la recette ?');
    questions.push('Démontrer que le taux qui maximise la recette prélevée sur ces contribuables vaut $\\tau^{*} = \\frac{1}{1 + ae}$, et le calculer.');
    questions.push(`En supprimant des niches fiscales, l’État ramène l’élasticité du revenu imposable de ${numN(e, 2)} à ${numN(e2, 2)}. Comment évolue le taux optimal ? Interpréter le rôle du paramètre $a$ en considérant le cas où il devient très grand.`);
    if (niv === '2') questions.push(`L’État accorde au revenu marginal de ces contribuables un poids social $g = ${texN(d.g, 2)}$, rapporté à la valeur sociale d’un euro de recette publique. Montrer que le taux optimal devient $\\tau = \\frac{1 - g}{1 - g + ae}$ et le calculer.`);
    const S = [];
    if (niv === '2') {
      S.push(boite('1. Le paramètre de Pareto',
        `<p>Pour une loi de Pareto de paramètre $a > 1$ au-delà du seuil $\\bar z$, de densité $f(z) = \\frac{a\\bar z^{a}}{z^{a + 1}}$, le revenu moyen vaut :</p>`
        + formule(`z_{m} = \\int_{\\bar z}^{+\\infty} z\\,\\frac{a\\bar z^{a}}{z^{a + 1}}\\,\\mathrm{d}z = \\frac{a}{a - 1}\\,\\bar z, \\qquad \\text{d'où}\\quad \\frac{z_{m}}{z_{m} - \\bar z} = a`)
        + `<p>Le rapport ne dépend pas du seuil : au-dessus de tout seuil, le revenu moyen est le même multiple du seuil. Ici, $a = \\frac{${zm}}{${zm} - ${zb}} = ${texN(a, 2)}$.</p>`));
    } else {
      S.push(boite('1. Le revenu moyen au-dessus du seuil',
        `<p>Pour une loi de Pareto de paramètre $a > 1$ au-delà du seuil $\\bar z$, de densité $f(z) = \\frac{a\\bar z^{a}}{z^{a + 1}}$ :</p>`
        + formule(`z_{m} = \\int_{\\bar z}^{+\\infty} z\\,\\frac{a\\bar z^{a}}{z^{a + 1}}\\,\\mathrm{d}z = a\\bar z^{a}\\left[\\frac{z^{1 - a}}{1 - a}\\right]_{\\bar z}^{+\\infty} = \\frac{a}{a - 1}\\,\\bar z = \\frac{${texN(a, 1)}}{${texN(a - 1, 1)}}\\times ${zb} = ${texN(zm, 0)}`)
        + `<p>soit ${numN(zm, 0)} milliers d’euros, l’intégrale convergeant parce que $a > 1$.</p>`));
    }
    const mec = N * (zm - zb) * 0.01, comp = N * t0 * e * zm * 0.01 / (1 - t0);
    S.push(boite('2. Effet mécanique et effet de comportement',
      `<p>Un point de taux supplémentaire prélève, à comportements inchangés, 1 % de la part de chaque revenu au-delà du seuil, en moyenne $z_{m} - \\bar z = ${zm - zb}$ milliers d’euros, sur ${numN(N, 0)} milliers de contribuables :</p>`
      + formule(`M = ${N}\\,000\\times 0{,}01\\times ${zm - zb} = ${texN(mec, 1)}\\ \\text{millions d'euros}`)
      + `<p>Le taux net baisse de $\\frac{0{,}01}{1 - ${texN(t0, 2)}}$ en proportion, ce qui réduit chaque revenu de $e$ fois cette proportion, et la recette de $\\tau$ fois cette baisse :</p>`
      + formule(`C = ${N}\\,000\\times ${texN(t0, 2)}\\times ${texN(e, 2)}\\times ${zm}\\times\\frac{0{,}01}{1 - ${texN(t0, 2)}} = ${texN(comp, 1)}\\ \\text{millions d'euros}`)
      + `<p>${mec > comp ? 'L’effet mécanique l’emporte : relever le taux accroîtrait la recette de ' + numN(mec - comp, 1) + ' millions d’euros, le taux actuel se situant en deçà du sommet de la courbe de Laffer.' : 'L’effet de comportement l’emporte : relever le taux réduirait la recette de ' + numN(comp - mec, 1) + ' millions d’euros, et c’est en l’abaissant qu’on l’accroîtrait, le taux actuel se situant au-delà du sommet de la courbe de Laffer.'}</p>`));
    S.push(boite('3. Le taux de Saez',
      `<p>Reprenons le raisonnement de la question précédente avec un taux quelconque $\\tau$. Une hausse $\\mathrm{d}\\tau$ du taux prélève, à comportements inchangés, $\\mathrm{d}\\tau$ sur la part de chaque revenu située au-delà du seuil : l’effet mécanique vaut $N\\,\\mathrm{d}\\tau\\,(z_{m} - \\bar z)$. Elle réduit aussi le taux net $1 - \\tau$ dans la proportion $\\frac{\\mathrm{d}\\tau}{1 - \\tau}$ ; chaque revenu baisse alors de $e$ fois cette proportion, soit de $e\\,z_{m}\\,\\frac{\\mathrm{d}\\tau}{1 - \\tau}$ en moyenne, et l’État perd $\\tau$ fois cette baisse : l’effet de comportement vaut $N\\,\\tau\\,e\\,z_{m}\\,\\frac{\\mathrm{d}\\tau}{1 - \\tau}$.</p>`
      + `<p>Tant que l’effet mécanique l’emporte, relever le taux accroît la recette ; dès que l’effet de comportement l’emporte, elle diminue. La recette est donc maximale lorsque les deux effets se compensent, c’est-à-dire lorsque $(z_{m} - \\bar z) = \\frac{\\tau\\,e\\,z_{m}}{1 - \\tau}$ après simplification par $N\\,\\mathrm{d}\\tau$. Or la question 1 a établi que $\\frac{z_{m} - \\bar z}{z_{m}} = \\frac{1}{a}$ ; en divisant par $e\\,z_{m}$, il vient :</p>`
      + formule(`\\frac{\\tau}{1 - \\tau} = \\frac{z_{m} - \\bar z}{e\\,z_{m}} = \\frac{1}{ae}`)
      + `<p>Il reste à isoler $\\tau$ : en multipliant par $ae(1 - \\tau)$, on obtient $ae\\,\\tau = 1 - \\tau$, soit $\\tau(1 + ae) = 1$ :</p>`
      + formule(` \\tau^{*} = \\frac{1}{1 + ae} = \\frac{1}{1 + ${texN(a, 2)}\\times ${texN(e, 2)}} = ${texN(ts, 4)}`)
      + `<p>Le taux qui maximise la recette est de ${pc(100 * ts, 1)}, ${100 * ts > d.t0 ? 'supérieur' : 'inférieur'} au taux actuel de ${pc(100 * t0, 0)}, ce qui confirme le résultat de la question précédente.</p>`));
    const ts2 = 1 / (1 + a * e2);
    S.push(boite('4. Élasticité et épaisseur de la queue de distribution',
      `<p>Avec une élasticité de ${numN(e2, 2)}, le taux optimal devient $\\frac{1}{1 + ${texN(a, 2)}\\times ${texN(e2, 2)}} = ${texN(ts2, 4)}$, soit ${pc(100 * ts2, 1)}. ${e2 < e ? 'En réduisant les possibilités d’optimisation, l’État réduit l’élasticité du revenu imposable et relève le taux qui maximise la recette : l’élasticité n’est pas une constante de la nature, mais dépend de l’assiette, que la politique fiscale peut élargir.' : 'En ouvrant des possibilités d’optimisation, l’État accroîtrait l’élasticité du revenu imposable et abaisserait le taux qui maximise la recette.'}</p>`
      + `<p>Le paramètre $a$ mesure la minceur de la queue de distribution : lorsqu’il tend vers l’infini, le revenu moyen au-dessus du seuil se rapproche du seuil, $\\frac{z_{m} - \\bar z}{z_{m}} = \\frac{1}{a}$ tend vers 0, l’effet mécanique disparaît relativement à l’effet de comportement, et le taux optimal tend vers 0. Plus les très hauts revenus sont dispersés ($a$ faible), plus la base sur laquelle porte l’effet mécanique est large, et plus le taux optimal est élevé.</p>`
      + methode('<p>Avec $a = 1{,}5$ et $e = 0{,}25$, valeurs retenues par Diamond et Saez (2011) pour les États-Unis, la formule donne un taux d’environ 73\u00a0%. Piketty, Saez et Stantcheva (2014) distinguent dans l’élasticité observée la réponse de l’offre de travail, celle de l’optimisation fiscale et celle de la négociation des rémunérations : seule la première traduit une perte d’activité, et la deuxième peut être réduite en élargissant l’assiette.</p>')));
    if (niv === '2') {
      const gg = d.g, tg = (1 - gg) / (1 - gg + a * e);
      S.push(boite('5. Un poids social positif',
        `<p>L’État valorise un euro prélevé sur ces contribuables à $1 - g$ : la hausse $\\mathrm{d}\\tau$ réduit leur revenu disponible de l’effet mécanique, qui leur coûte $g$ fois ce montant en bien-être social (l’effet de comportement n’a pas d’effet de premier ordre sur leur bien-être, en vertu du théorème de l’enveloppe). L’optimum vérifie :</p>`
        + formule(`(1 - g)\\,(z_{m} - \\bar z) = \\frac{\\tau}{1 - \\tau}\\,e\\,z_{m} \\iff \\tau = \\frac{1 - g}{1 - g + ae} = \\frac{${texN(1 - gg, 2)}}{${texN(1 - gg, 2)} + ${texN(a * e, 4)}} = ${texN(tg, 4)}`)
        + `<p>soit ${pc(100 * tg, 1)}, contre ${pc(100 * ts, 1)} lorsque le poids social est nul : le taux qui maximise la recette est un plafond, que seul un gouvernement qui accorde un poids nul au bien-être marginal des plus aisés devrait retenir.</p>`));
    }
    S.push(plusLoin('<p>En France, l’évaluation des réformes de la fiscalité du capital de 2018 par France Stratégie a montré une forte réaction des dividendes déclarés à la baisse de leur imposition : leur montant est passé d’environ 14 à 23 milliards d’euros par an, sans effet détecté sur l’investissement. Une telle réaction témoigne d’une élasticité élevée du revenu imposable, qui tient surtout à la forme et au calendrier des distributions, et rappelle que la recette dépend autant de l’assiette que du taux.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur mic25 : impôt forfaitaire ou impôt sur la consommation, charge excédentaire (d'après ENS Cachan D2, exercice sur la taxation) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { A: pick([8, 10, 12, 16, 20]), p1: pick([1, 2, 4, 5]), p2: pick([1, 1, 2]), t1: pick([0.2, 0.25, 0.5, 1]), R: 50 * randInt(4, 20) };
      const dep1 = d.A * d.A * d.p2 * d.p2 / (4 * d.p1);
      if (dep1 < 0.05 * d.R || dep1 > 0.4 * d.R) continue;
      ok = true;
    }
    const A = d.A, A2 = A * A, p1 = d.p1, p2 = d.p2, t1 = d.t1, R = d.R;
    const bien = pick(['les carburants', 'le tabac', 'les boissons sucrées', 'les billets d’avion']);
    const contexte = `Un consommateur partage son revenu $R = ${R}$ entre ${bien} (bien 1, de prix $p_{1} = ${p1}$) et les autres biens (bien 2, de prix $p_{2} = ${p2}$). Ses préférences sont représentées par $u(x_{1}, x_{2}) = ${A}\\sqrt{x_{1}} + x_{2}$.`;
    const questions = [
      'Déterminer les demandes et la fonction d’utilité indirecte, en vérifiant que la solution est intérieure.',
      `L’État instaure une taxe ad valorem de ${pc(100 * t1, 0)} sur le bien 1. Déterminer la nouvelle demande, la recette fiscale et l’utilité du consommateur.`,
      'L’État prélève plutôt un impôt forfaitaire de même recette. Comparer l’utilité du consommateur, et mesurer en euros la charge excédentaire de la taxe sur le bien 1.'
    ];
    if (niv === '2') questions.push('L’État taxe plutôt le bien 2, au taux qui procure la même recette. Comparer les trois impôts, puis montrer qu’une taxe uniforme sur les deux biens équivaut à un impôt forfaitaire.');
    const S = [];
    const x1 = Math.pow(A * p2 / (2 * p1), 2), x2 = R / p2 - A2 * p2 / (4 * p1), V = R / p2 + A2 * p2 / (4 * p1);
    S.push(boite('1. Demandes et utilité indirecte',
      `<p>À l’optimum intérieur, le taux marginal de substitution égale le rapport des prix : $\\frac{${A}}{2\\sqrt{x_{1}}} = \\frac{p_{1}}{p_{2}}$, d’où $\\sqrt{x_{1}} = \\frac{${A}\\,p_{2}}{2p_{1}}$ :</p>`
      + formule(`x_{1} = \\left(\\frac{${A}\\,p_{2}}{2p_{1}}\\right)^{2} = ${texN(x1, 2)}, \\qquad x_{2} = \\frac{R}{p_{2}} - \\frac{${A2}\\,p_{2}}{4p_{1}} = ${texN(x2, 2)}`)
      + `<p>La demande de bien 1 ne dépend pas du revenu : tout revenu supplémentaire va au bien 2, ce qui caractérise les préférences quasi-linéaires. La solution est intérieure si $x_{2} > 0$, c’est-à-dire si $R > \\frac{${A2}\\,p_{2}^{2}}{4p_{1}} = ${texN(A2 * p2 * p2 / (4 * p1), 2)}$, ce qui est le cas : le bien 1 absorbe ${pc(100 * p1 * x1 / R, 1)} du revenu. En reportant, l’utilité indirecte vaut :</p>`
      + formule(`V(p_{1}, p_{2}, R) = \\frac{R}{p_{2}} + \\frac{${A2}\\,p_{2}}{4p_{1}} = ${texN(V, 2)}`)));
    const q1 = p1 * (1 + t1), x1t = Math.pow(A * p2 / (2 * q1), 2), T = t1 * p1 * x1t, Vt = R / p2 + A2 * p2 / (4 * q1);
    S.push(boite('2. La taxe sur le bien 1',
      `<p>Le prix payé devient $p_{1}' = ${p1}\\times ${texN(1 + t1, 2)} = ${texN(q1, 2)}$, la demande $x_{1}' = ${texN(x1t, 2)}$, et la recette $T = ${texN(t1, 2)}\\times ${p1}\\times ${texN(x1t, 2)} = ${texN(T, 2)}$. L’utilité tombe à $V_{1} = \\frac{R}{p_{2}} + \\frac{${A2}\\,p_{2}}{4p_{1}'} = ${texN(Vt, 2)}$.</p>`));
    const VF = (R - T) / p2 + A2 * p2 / (4 * p1), EB = p2 * (VF - Vt);
    S.push(boite('3. L’impôt forfaitaire et la charge excédentaire',
      `<p>Un impôt forfaitaire $F = T$ réduit le revenu sans modifier les prix : $V_{F} = \\frac{R - T}{p_{2}} + \\frac{${A2}\\,p_{2}}{4p_{1}} = ${texN(VF, 2)} > V_{1}$. À recette égale, l’impôt forfaitaire est préférable : il ne déforme pas le prix relatif, et le consommateur répartit sa dépense aux prix qui reflètent le coût des biens.</p>`
      + `<p>Un euro de revenu supplémentaire est entièrement consacré au bien 2 et accroît l’utilité de $\\frac{1}{p_{2}}$, quel que soit le prix du bien 1 : l’utilité marginale du revenu est constante. Pour convertir une différence d’utilité en euros, il suffit donc de la multiplier par $p_{2}$ ; la différence d’utilité, convertie en euros, est la charge excédentaire de la taxe, c’est-à-dire l’écart entre la variation équivalente et la recette :</p>`
      + formule(`CE = p_{2}\\left(V_{F} - V_{1}\\right) = ${texN(EB, 2)}`)
      + `<p>Ce résultat se retrouve par le calcul littéral. Dans $V_{F} - V_{1}$, les termes en $R$ se compensent et il reste $-\\frac{T}{p_{2}} + \\frac{${A2}\\,p_{2}}{4}\\left(\\frac{1}{p_{1}} - \\frac{1}{p_{1}'}\\right)$. Comme $p_{1}' = p_{1}(1 + t_{1})$, la parenthèse vaut $\\frac{t_{1}}{p_{1}'}$. Par ailleurs, la recette s’écrit $T = t_{1}p_{1}x_{1}' = \\frac{t_{1}\\,${A2}\\,p_{2}^{2}}{4p_{1}'(1 + t_{1})}$, si bien que $\\frac{${A2}\\,p_{2}^{2}\\,t_{1}}{4p_{1}'} = (1 + t_{1})\\,T$. En multipliant par $p_{2}$, on obtient $CE = -T + (1 + t_{1})\\,T = t_{1}\\,T$ : avec ces préférences, la charge excédentaire est égale au taux de la taxe multiplié par la recette, soit $${texN(t1, 2)}\\times ${texN(T, 2)} = ${texN(t1 * T, 2)}$.</p>`
      + `<p>Elle représente ${pc(100 * EB / T, 0)} de la recette. On retrouve le même résultat en retranchant la recette de la perte de surplus du consommateur, c’est-à-dire de l’aire située sous la courbe de demande entre le prix initial et le prix taxé : $\\int_{${p1}}^{${texN(q1, 2)}}x_{1}(p)\\,dp - T$, l’équivalent exact du triangle de Harberger pour cette demande non linéaire.</p>`
      + methode('<p>La perte de bien-être d’un impôt sur un bien naît de la substitution qu’il provoque : le consommateur renonce à des unités qu’il valorise plus que leur coût de production. Plus la demande est élastique, plus la charge excédentaire est élevée pour une recette donnée, ce que formalise la règle de Ramsey.</p>')));
    if (niv === '2') {
      const rev2 = t => t * (R / (1 + t) - A2 * p2 * p2 * (1 + t) / (4 * p1));
      let lo = 0, hi = 1;
      for (let it = 0; it < 200; it++) { const m = (lo + hi) / 2; if (rev2(m) < T) lo = m; else hi = m; }
      const t2 = (lo + hi) / 2, q2 = p2 * (1 + t2), V2 = R / q2 + A2 * q2 / (4 * p1);
      const x1b = Math.pow(A * q2 / (2 * p1), 2), EB2 = p2 * (VF - V2);
      S.push(boite('4. La taxe sur le bien 2 et la taxe uniforme',
        `<p>Avec un taux $t_{2}$ sur le bien 2, la recette vaut $t_{2}p_{2}x_{2}' = t_{2}\\left(\\frac{R}{1 + t_{2}} - \\frac{${A2}\\,p_{2}^{2}(1 + t_{2})}{4p_{1}}\\right)$ ; elle égale ${numN(T, 2)} pour un taux $t_{2}$ d’environ ${pc(100 * t2, 2)} (résolution numérique). Le prix relatif du bien 1 baisse, et sa demande passe de ${numN(x1, 2)} à ${numN(x1b, 2)}. L’utilité vaut $V_{2} = \\frac{R}{p_{2}'} + \\frac{${A2}\\,p_{2}'}{4p_{1}} = ${texN(V2, 2)}$, soit une charge excédentaire, mesurée de la même façon par la variation équivalente diminuée de la recette, de ${EB2 < 0.01 ? 'moins d’un centime' : numN(EB2, 2) + ' euro' + (EB2 >= 2 ? 's' : '')}, ${EB2 < EB ? 'plus faible' : 'plus forte'} que celle de la taxe sur le bien 1. ${EB2 < EB ? 'La dépense en bien 2 étant plus large que la dépense en bien 1, le taux nécessaire est plus faible, et la charge excédentaire, qui croît comme le carré du taux, diminue d’autant.' : ''} Le classement est : impôt forfaitaire, puis taxe sur le bien ${EB2 < EB ? '2' : '1'}, puis taxe sur le bien ${EB2 < EB ? '1' : '2'}.</p>`
        + `<p>Une taxe au même taux $\\tau$ sur les deux biens multiplie les deux prix par $1 + \\tau$ : la contrainte $p_{1}(1 + \\tau)x_{1} + p_{2}(1 + \\tau)x_{2} = R$ équivaut à $p_{1}x_{1} + p_{2}x_{2} = \\frac{R}{1 + \\tau}$, soit un impôt forfaitaire de $\\frac{\\tau}{1 + \\tau}R$ : lorsque le revenu est exogène, une taxe uniforme sur tous les biens ne crée pas de charge excédentaire.</p>`));
    }
    S.push(plusLoin('<p>Ramsey (1927) montre que, pour une recette donnée, les taux des impôts indirects doivent être plus élevés sur les biens dont la demande est peu élastique ; l’impôt forfaitaire, idéal du point de vue de l’efficacité, est écarté en pratique parce qu’il ne peut pas tenir compte des capacités contributives, ce qui conduit à l’arbitrage entre équité et efficacité de la fiscalité optimale.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

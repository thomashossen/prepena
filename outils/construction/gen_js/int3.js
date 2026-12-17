/* Générateur int3 : dévaluation, condition de Marshall-Lerner et courbe en J */
const GEN = {
  construire: function (o) {
    const issue = o.issue === 'auto' ? (random() < 0.75 ? 'ok' : 'ko') : o.issue;
    let d, ok = false, g = 0;
    while (!ok && g++ < 800) {
      d = {};
      d.X0 = randInt(10, 40) * 10; d.pM0 = 1; d.pX = 1;
      d.M0 = arr(d.X0 * rnd(0.85, 1.15) / 10, 0) * 10;
      d.dv = pick([5, 8, 10, 12, 15, 20]);
      d.ex = arr(rnd(0.1, 1.2), 1); d.em = arr(rnd(0.1, 0.9), 1);
      d.part = pick([[1, 3], [1, 2], [1, 4]]);
      const t = d.dv / 100;
      d.TC = d.X0 / d.M0;
      d.ml1 = d.TC * d.ex + d.em;                        // condition au premier ordre
      d.mlx = d.TC * d.ex + d.em * (1 + t);              // condition exacte (réponses linéaires)
      d.Xf = d.X0 * (1 + d.ex * t); d.Mf = d.M0 * (1 - d.em * t);
      d.B0 = d.X0 - d.M0;
      d.B1 = d.X0 - (1 + t) * d.M0;
      const s = d.part[0] / d.part[1];
      d.X2 = d.X0 + s * (d.Xf - d.X0); d.M2 = d.M0 + s * (d.Mf - d.M0);
      d.B2 = d.X2 - (1 + t) * d.M2;
      d.Bf = d.Xf - (1 + t) * d.Mf;
      ok = (issue === 'ok' ? (d.mlx > 1.08 && d.Bf - d.B0 > 1) : (d.mlx < 0.95 && d.ml1 < 0.95)) && (d.ml1 > 1) === (d.mlx > 1);
    }
    const t = d.dv / 100, s = d.part[0] / d.part[1];
    const pays = pick(['la Lusitanie', 'la Pannonie', 'la Dacie', 'l’Illyrie']);
    const contexte = `${pays.charAt(0).toUpperCase() + pays.slice(1)} exporte un volume $X_0 = ${d.X0}$ et importe un volume $M_0 = ${d.M0}$ (en milliards d’unités de volume). Les prix sont normalisés à 1 en monnaie nationale à la date initiale : $p_X = p_M = 1$. Il n’y a de comportement de marge ni à l’exportation ni à l’importation : les exportateurs nationaux maintiennent leur prix en monnaie nationale et les exportateurs étrangers le leur en devises. L’élasticité-prix des exportations vaut $\\varepsilon_X = ${texN(d.ex, 1)}$ et celle des importations $\\varepsilon_M = ${texN(d.em, 1)}$, en valeur absolue. La banque centrale dévalue la monnaie nationale de ${d.dv} %.`;
    const info = `On suppose que les prix s’ajustent immédiatement, que les volumes restent inchangés la première année, qu’ils réalisent ${d.part[0] === 1 && d.part[1] === 2 ? 'la moitié' : (d.part[1] === 3 ? 'un tiers' : 'un quart')} de leur ajustement au cours de la deuxième année et qu’ils sont entièrement ajustés la troisième. Les volumes réagissent linéairement : $X = X_0(1 + \\varepsilon_X d)$ et $M = M_0(1 - \\varepsilon_M d)$, où $d$ est le taux de dévaluation.`;
    const questions = [
      'Calculer la balance commerciale initiale et le taux de couverture $TC = \\frac{p_X X}{p_M M}$.',
      'Démontrer la condition de Marshall-Lerner, $TC\\,\\varepsilon_X + \\varepsilon_M > 1$, pour une dévaluation infinitésimale. Est-elle vérifiée ici ?',
      'Calculer la balance commerciale à l’issue des trois années et représenter son évolution. Pourquoi parle-t-on de courbe en J ?',
      'Montrer que, pour une dévaluation finie $d$ et des réponses linéaires des volumes, la balance s’améliore à terme si et seulement si $TC\\,\\varepsilon_X + \\varepsilon_M(1+d) > 1$. Vérifier sur l’exemple.'
    ];
    const S = [];
    S.push(boite('1. La situation initiale',
      `<p>La balance commerciale initiale vaut $BC_0 = p_X X_0 - p_M M_0 = ${d.X0} - ${d.M0} = ${texN(d.B0, 0)}$ et le taux de couverture $TC = \\frac{${d.X0}}{${d.M0}} \\approx ${texN(d.TC, 3)}$. ${d.B0 === 0 ? 'La balance est équilibrée.' : (d.B0 > 0 ? 'La balance est excédentaire.' : 'La balance est déficitaire.')}</p>`));
    S.push(boite('2. La condition de Marshall-Lerner',
      `<p>Différencions $BC = p_X X - p_M M$ avec la règle de dérivation d’un produit : $\\mathrm{d}BC = X\\,\\mathrm{d}p_X + p_X\\,\\mathrm{d}X - M\\,\\mathrm{d}p_M - p_M\\,\\mathrm{d}M$. Pour faire apparaître des variations relatives, on met $p_X X$ en facteur dans les deux premiers termes et $p_M M$ dans les deux derniers, puis on divise par $p_M M$ ; le rapport $\\frac{p_X X}{p_M M}$ est le taux de couverture :</p>`
      + formule(`\\frac{\\mathrm{d}BC}{p_M M} = TC\\left(\\frac{\\mathrm{d}p_X}{p_X} + \\frac{\\mathrm{d}X}{X}\\right) - \\frac{\\mathrm{d}p_M}{p_M} - \\frac{\\mathrm{d}M}{M}`)
      + `<p>Sans comportement de marge, une dévaluation $\\frac{\\mathrm{d}e}{e}$ laisse $p_X$ inchangé et renchérit les importations dans la même proportion : $\\frac{\\mathrm{d}p_M}{p_M} = \\frac{\\mathrm{d}e}{e}$. Les volumes réagissent selon les élasticités : $\\frac{\\mathrm{d}X}{X} = \\varepsilon_X\\frac{\\mathrm{d}e}{e}$ et $\\frac{\\mathrm{d}M}{M} = -\\varepsilon_M\\frac{\\mathrm{d}e}{e}$. En remplaçant les quatre variations relatives, la parenthèse vaut $\\varepsilon_X\\frac{\\mathrm{d}e}{e}$ et les deux derniers termes $-\\frac{\\mathrm{d}e}{e} + \\varepsilon_M\\frac{\\mathrm{d}e}{e}$ ; en mettant $\\frac{\\mathrm{d}e}{e}$ en facteur, il vient :</p>`
      + formule(`\\frac{\\mathrm{d}BC}{p_M M} = \\left(TC\\,\\varepsilon_X + \\varepsilon_M - 1\\right)\\frac{\\mathrm{d}e}{e}`)
      + `<p>La dévaluation améliore la balance si et seulement si $TC\\,\\varepsilon_X + \\varepsilon_M > 1$ : l’<b>effet volume</b> (plus d’exportations, moins d’importations) doit l’emporter sur l’<b>effet prix</b> (renchérissement des importations). Si la balance est initialement équilibrée, $TC = 1$ et l’on retrouve la condition restreinte $\\varepsilon_X + \\varepsilon_M > 1$. Ici, $TC\\,\\varepsilon_X + \\varepsilon_M = ${texN(d.TC, 3)}\\times ${texN(d.ex, 1)} + ${texN(d.em, 1)} \\approx ${texN(d.ml1, 3)}$ : la condition est <b>${d.ml1 > 1 ? 'vérifiée' : 'non vérifiée'}</b>.</p>`));
    const rows = [['Année 0 (avant)', num(d.X0), num(d.M0), '1', texCell(d.B0)],
      ['Année 1', num(d.X0), num(d.M0), numN(1 + t, 2), texCell(d.B1)],
      ['Année 2', numN(d.X2, 2), numN(d.M2, 2), numN(1 + t, 2), texCell(d.B2)],
      ['Année 3 (terme)', numN(d.Xf, 2), numN(d.Mf, 2), numN(1 + t, 2), texCell(d.Bf)]];
    function texCell(x) { return numN(x, 2); }
    let jtxt;
    if (d.Bf > d.B0) jtxt = `La balance se dégrade d’abord de ${numN(d.B0 - d.B1, 2)}, sous l’effet du seul renchérissement des importations, puis se redresse à mesure que les volumes s’ajustent, pour finir ${d.Bf > d.B0 ? 'au-dessus' : 'en dessous'} de son niveau initial (${sgn(d.Bf - d.B0, 2)}). Le profil — chute puis remontée au-delà du point de départ — dessine un <b>J</b> : à court terme, les élasticités sont faibles, car les contrats sont déjà signés et les habitudes inertes ; elles augmentent avec le temps, si bien que la condition de Marshall-Lerner n’est remplie qu’à moyen terme.`;
    else jtxt = `La balance se dégrade de ${numN(d.B0 - d.B1, 2)} la première année et, même après l’ajustement complet des volumes, reste inférieure à son niveau initial (${sgn(d.Bf - d.B0, 2)}). Il n’y a pas de courbe en J : les élasticités sont trop faibles pour que l’effet volume compense l’effet prix. La dévaluation appauvrit le pays (ses termes de l’échange se détériorent) sans redresser son solde extérieur.`;
    S.push(boite('3. L’évolution de la balance commerciale',
      `<p>Les prix s’ajustent immédiatement ($p_M = ${texN(1 + t, 2)}$), les volumes progressivement : $X_f = ${d.X0}\\times(1 + ${texN(d.ex, 1)}\\times ${texN(t, 2)}) = ${texN(d.Xf, 2)}$ et $M_f = ${d.M0}\\times(1 - ${texN(d.em, 1)}\\times ${texN(t, 2)}) = ${texN(d.Mf, 2)}$.</p>`
      + tab(['Date', 'Exportations', 'Importations', '$p_M$', 'Balance'], rows, 'Volumes et balance en milliards (valeurs arrondies au centième)')
      + `<p>${jtxt}</p>` + courbe([d.B0, d.B1, d.B2, d.Bf])));
    const gauche = d.mlx;
    S.push(boite('4. La condition exacte pour une dévaluation finie',
      `<p>À terme, le volume exporté a augmenté de $\\varepsilon_X d$ en proportion, le volume importé a baissé de $\\varepsilon_M d$, et le prix des importations a été multiplié par $1 + d$ : $BC_f = X_0(1 + \\varepsilon_X d) - (1+d)M_0(1 - \\varepsilon_M d)$. Développons le second terme : $(1+d)(1 - \\varepsilon_M d) = 1 + d - \\varepsilon_M d(1 + d)$. En retranchant $BC_0 = X_0 - M_0$, les termes $X_0$ et $M_0$ disparaissent, et il reste $X_0\\varepsilon_X d - M_0 d + M_0\\varepsilon_M d(1+d)$. On met $d$ en facteur, puis $M_0$, en remplaçant $\\frac{X_0}{M_0}$ par $TC$ :</p>`
      + formule(`BC_f - BC_0 = d\\left[X_0\\varepsilon_X - M_0\\left(1 - \\varepsilon_M - \\varepsilon_M d\\right)\\right] = d\\,M_0\\left[TC\\,\\varepsilon_X + \\varepsilon_M(1+d) - 1\\right]`)
      + `<p>La balance s’améliore si et seulement si $TC\\,\\varepsilon_X + \\varepsilon_M(1+d) > 1$. Le terme $\\varepsilon_M d$ vient de ce que la baisse des volumes importés s’applique à des prix plus élevés ; il disparaît quand $d$ tend vers 0, ce qui redonne la condition de Marshall-Lerner. Ici, $${texN(d.TC, 3)}\\times ${texN(d.ex, 1)} + ${texN(d.em, 1)}\\times ${texN(1 + t, 2)} \\approx ${texN(gauche, 3)}$, ${gauche > 1 ? 'supérieur' : 'inférieur'} à 1, et l’on vérifie que $BC_f - BC_0 = ${texN(t, 2)}\\times ${d.M0}\\times(${texN(gauche, 3)} - 1) \\approx ${texN(d.Bf - d.B0, 2)}$.</p>`));
    S.push(plusLoin(`<p>Les estimations empiriques situent la somme des élasticités-prix au-dessus de 1 à moyen terme pour la plupart des pays avancés, mais en dessous à court terme. Deux phénomènes affaiblissent en outre l’effet des dévaluations : la transmission incomplète du change aux prix, quand les exportateurs ajustent leurs marges, et la facturation en dollars, qui rend les prix d’importation sensibles au cours du dollar plutôt qu’à celui de la monnaie du partenaire (paradigme de la monnaie dominante de Gopinath et ses coauteurs).</p>`));
    function courbe(B) {
      const W = 520, H = 260, L = 60, Rr = 20, T = 20, Bt = 40;
      const lo = Math.min.apply(null, B.concat([0])), hi = Math.max.apply(null, B.concat([0]));
      const pad = (hi - lo) * 0.15 || 1;
      const y0 = lo - pad, y1 = hi + pad;
      const X = i => L + i * (W - L - Rr) / 3, Y = v => T + (y1 - v) / (y1 - y0) * (H - T - Bt);
      let g = `<line x1="${L}" y1="${Y(0)}" x2="${W - Rr}" y2="${Y(0)}" stroke="#8A8377" stroke-dasharray="4 4"/>`;
      g += `<line x1="${L}" y1="${T}" x2="${L}" y2="${H - Bt}" stroke="#3B3732"/>`;
      g += `<polyline fill="none" stroke="#8A1E2C" stroke-width="2.5" points="${B.map((b, i) => X(i) + ',' + Y(b)).join(' ')}"/>`;
      B.forEach((b, i) => {
        g += `<circle cx="${X(i)}" cy="${Y(b)}" r="4.5" fill="#8A1E2C" stroke="#FFFDF8" stroke-width="2"/>`;
        g += `<text x="${X(i)}" y="${Y(b) + (b < 0 ? 18 : -9)}" text-anchor="middle" font-size="12" fill="#1D1B18">${numN(b, 1)}</text>`;
        g += `<text x="${X(i)}" y="${H - Bt + 18}" text-anchor="middle" font-size="12" fill="#5E584F">année ${i}</text>`;
      });
      return `<div class="chart-wrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Évolution de la balance commerciale">${g}</svg><div class="table-caption">Balance commerciale après la dévaluation</div></div>`;
    }
    return { contexte: contexte, tableau: '', info: info, questions: questions, corrige: S.join('') };
  }
};

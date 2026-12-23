/* Générateur cro20 : entrées et sorties du chômage, chaîne de Markov à deux états */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { s: pick([1, 1.2, 1.5, 1.6, 2, 2.4]), f: pick([12, 15, 16, 18, 20, 24, 25, 28]), N: pick([10, 20, 30]), du: pick([1, 2, 3]), q: pick([20, 25, 30]) };
      d.u = 100 * d.s / (d.s + d.f);
      ok = d.u >= 5 && d.u <= 11 && Math.abs(arr(d.u, 1) - d.u) < 0.04;
    }
    const la = 1 - (d.s + d.f) / 100, dem = Math.log(0.5) / Math.log(la), u0 = arr(d.u, 1) + d.du, L = [u0]; for (let t = 1; t <= 6; t++) L.push(d.s + la * L[t - 1]);
    const f2 = d.f * 1.25, uf = 100 * d.s / (d.s + f2), s2 = d.s * 0.8, us = 100 * s2 / (s2 + d.f);
    const flux = d.N * 1e6 * (1 - d.u / 100) * d.s / 100;
    // hétérogénéité : une fraction q de la population perd son emploi trois fois plus souvent, les autres moins, même taux moyen
    const sA = 3 * d.s, sB = d.s * (100 - 3 * d.q) / (100 - d.q), uA = 100 * sA / (sA + d.f), uB = 100 * sB / (sB + d.f), part = 100 * d.q * uA / (d.q * uA + (100 - d.q) * uB);
    const contexte = `La population active compte ${num(d.N)} millions de personnes. Chaque mois, ${pc(d.s, 1)} des personnes en emploi le perdent et ${pc(d.f, 0)} des chômeurs en retrouvent un. Ces probabilités ne dépendent que de la situation présente, et personne n’entre dans la population active ni n’en sort.`;
    const questions = [
      'Écrire la matrice des probabilités de passage. Exprimer le taux de chômage d’un mois en fonction de celui du mois précédent.',
      'Calculer le taux de chômage stationnaire, le nombre de personnes qui perdent leur emploi chaque mois et la durée moyenne du chômage.',
      `Une récession porte le taux de chômage à ${numN(u0, 1)} %, puis les probabilités reviennent à leur niveau initial. Calculer le taux des six mois suivants. En combien de temps la moitié de l’écart est-elle résorbée ?`,
      'Comparer deux politiques : augmenter d’un quart la probabilité de retrouver un emploi, ou réduire d’un cinquième celle de le perdre.',
      `En réalité, ${pc(d.q, 0)} des actifs ont une probabilité mensuelle de perdre leur emploi de ${pc(sA, 1)}, et les autres de ${pc(sB, 2)}. Quelle part des chômeurs le premier groupe représente-t-il ? Que devient l’hypothèse de départ ?`
    ];
    const s = [];
    s.push(boite('1. La chaîne de Markov',
      `<p>Avec les états « emploi » et « chômage », dans cet ordre, chaque ligne donne les probabilités de départ d’un état :</p>`
      + formule(`P = \\begin{pmatrix}${texN(1 - d.s / 100, 3)} & ${texN(d.s / 100, 3)}\\\\ ${texN(d.f / 100, 2)} & ${texN(1 - d.f / 100, 2)}\\end{pmatrix}`)
      + `<p>Les chômeurs du mois $t+1$ sont ceux du mois $t$ qui n’ont pas retrouvé d’emploi et les salariés qui ont perdu le leur : $u_{t+1} = ${texN(1 - d.f / 100, 2)}\\,u_t+${texN(d.s / 100, 3)}\\,(1-u_t) = ${texN(d.s / 100, 3)}+${texN(la, 3)}\\,u_t$.</p>`));
    s.push(boite('2. Le taux stationnaire',
      `<p>Le taux est stable lorsque les entrées compensent les sorties, $${texN(d.s / 100, 3)}\\,(1-u) = ${texN(d.f / 100, 2)}\\,u$ :</p>`
      + formule(`u^* = \\frac{${texN(d.s, 1)}}{${texN(d.s, 1)}+${texN(d.f, 0)}} \\approx ${texN(d.u, 1)}\\ \\%`)
      + `<p>Le nombre de chômeurs ne bouge pas, mais les personnes changent : chaque mois, environ ${num(Math.round(flux / 1000) * 1000)} salariés perdent leur emploi et autant de chômeurs en retrouvent un. La probabilité de sortie étant constante, le chômage dure en moyenne $\\frac{1}{${texN(d.f / 100, 2)}}\\approx ${texN(100 / d.f, 1)}$ mois.</p>`));
    s.push(boite('3. Le retour à l’équilibre',
      tab(['Mois', 'Taux de chômage (%)'], L.map((x, t) => [num(t), num(x, 2)]))
      + `<p>L’écart au taux stationnaire est multiplié chaque mois par ${numN(la, 3)}, la seconde valeur propre de la matrice. Il est divisé par deux en $\\frac{\\ln 2}{-\\ln ${texN(la, 3)}}\\approx ${texN(dem, 1)}$ mois. Plus les flux sont importants, plus le retour est rapide : un marché du travail où l’on embauche et licencie beaucoup absorbe vite les chocs, un marché figé en garde longtemps la trace.</p>`));
    s.push(boite('4. Deux politiques',
      `<p>Si la probabilité de retrouver un emploi passe à ${pc(f2, 2)}, le taux stationnaire tombe à $\\frac{${texN(d.s, 1)}}{${texN(d.s + f2, 2)}}\\approx ${texN(uf, 2)}\\ \\%$. Si celle de le perdre passe à ${pc(s2, 2)}, il tombe à $\\frac{${texN(s2, 2)}}{${texN(s2 + d.f, 2)}}\\approx ${texN(us, 2)}\\ \\%$. Les deux résultats sont identiques, car le taux ne dépend que du rapport entre les deux probabilités.</p>`
      + `<p>Les deux situations sont pourtant différentes. Dans la première, le chômage est fréquent mais court, comme dans les pays où l’accompagnement et la formation sont développés. Dans la seconde, il est plus rare mais aussi long qu’avant, ce qui correspond à une protection de l’emploi plus forte.</p>`));
    s.push(boite('5. Des actifs différents',
      `<p>Le taux de chômage du premier groupe est de $\\frac{${texN(sA, 1)}}{${texN(sA + d.f, 1)}}\\approx ${texN(uA, 1)}\\ \\%$, celui du second de $\\frac{${texN(sB, 2)}}{${texN(sB + d.f, 2)}}\\approx ${texN(uB, 1)}\\ \\%$. Le premier groupe, ${pc(d.q, 0)} des actifs, fournit donc $\\frac{${texN(d.q, 0)}\\times ${texN(uA, 1)}}{${texN(d.q, 0)}\\times ${texN(uA, 1)}+${texN(100 - d.q, 0)}\\times ${texN(uB, 1)}}\\approx ${texN(part, 0)}\\ \\%$ des chômeurs.</p>`
      + `<p>Pour l’ensemble de la population, le passé compte alors : une personne qui vient de perdre son emploi appartient probablement au premier groupe et risque plus que la moyenne de le perdre encore. La chaîne à deux états sous-estime la concentration du chômage sur les mêmes personnes. On corrige le défaut en distinguant davantage d’états, par exemple l’emploi stable et l’emploi temporaire.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

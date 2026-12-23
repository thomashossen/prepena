/* Générateur cro23 : rattrapage, vitesse de convergence et convergence conditionnelle */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { yr: pick([40, 45, 50, 60]), yp: pick([5, 6, 8, 10, 12, 15]), gr: pick([1, 1.2, 1.5]), gp: pick([3, 3.5, 4, 5, 6]), be: pick([1.5, 2, 2.5, 3]), co: pick([60, 65, 70, 75]), H: pick([20, 25, 30]) };
      ok = d.yp / d.yr >= 0.1 && d.yp / d.yr <= 0.3 && Math.log(d.yr / d.yp) / Math.log((1 + d.gp / 100) / (1 + d.gr / 100)) < 120;
    }
    const q0 = d.yp / d.yr, T = Math.log(1 / q0) / Math.log((1 + d.gp / 100) / (1 + d.gr / 100)), b = d.be / 100, half = Math.log(2) / b;
    const e0 = -Math.log(q0), g0 = d.gr + 100 * (1 - Math.exp(-b)) * e0, qH = Math.exp(-e0 * Math.exp(-b * d.H)), t50 = Math.log(e0 / Math.log(2)) / b;
    const qs = d.co / 100, ec = Math.log(qs / q0), qHc = qs * Math.exp(-ec * Math.exp(-b * d.H)), gc = d.gr + 100 * (1 - Math.exp(-b)) * ec;
    const yrH = d.yr * Math.pow(1 + d.gr / 100, d.H), ypH = d.yp * Math.pow(1 + d.gp / 100, d.H);
    const contexte = `Le PIB par habitant d’un pays riche est de ${num(d.yr)} milliers de dollars, en parité de pouvoir d’achat, et augmente de ${pc(d.gr, 1)} par an. Celui d’un pays pauvre est de ${num(d.yp)} milliers de dollars.`;
    const questions = [
      `Le PIB par habitant du pays pauvre augmente de ${pc(d.gp, 1)} par an. Que devient l’écart entre les deux pays au bout de ${num(d.H)} ans, en valeur relative et en dollars ? Combien d’années dure le rattrapage ?`,
      `On suppose désormais que l’écart entre les logarithmes des deux PIB par habitant se réduit de façon continue, au rythme de ${pc(d.be, 1)} par an. En combien de temps est-il divisé par deux ? Quelle est la croissance du pays pauvre la première année ?`,
      `Avec cette hypothèse, calculer le niveau relatif du pays pauvre dans ${num(d.H)} ans, puis le temps nécessaire pour atteindre la moitié du niveau du pays riche. Comparer avec la question 1.`,
      `En raison d’une épargne plus faible et d’institutions moins efficaces, le pays pauvre converge en réalité vers ${pc(d.co, 0)} du niveau du pays riche, à la même vitesse. Refaire les calculs. De quelle convergence s’agit-il ?`,
      'Pourquoi la convergence est-elle observée entre les régions d’un même pays ou entre les pays riches, et non à l’échelle du monde ?'
    ];
    const s = [];
    s.push(boite('1. Un rattrapage à taux constants',
      `<p>Au départ, le pays pauvre est à $\\frac{${texN(d.yp, 0)}}{${texN(d.yr, 0)}} = ${texN(100 * q0, 1)}\\ \\%$ du niveau du pays riche. Dans ${num(d.H)} ans, le pays riche atteint ${numN(yrH, 1)} milliers de dollars et le pays pauvre ${numN(ypH, 1)}, soit ${pc(100 * ypH / yrH, 1)}. L’écart relatif se réduit, mais l’écart en dollars passe de ${num(d.yr - d.yp)} à ${numN(yrH - ypH, 1)} milliers : ${yrH - ypH > d.yr - d.yp ? 'il augmente, parce que la croissance du pays riche s’applique à un niveau plus élevé' : 'il diminue aussi, mais bien plus lentement'}.</p>`
      + `<p>Le rattrapage est achevé lorsque $${texN(d.yp, 0)}\\times ${texN(1 + d.gp / 100, 3)}^T = ${texN(d.yr, 0)}\\times ${texN(1 + d.gr / 100, 3)}^T$ :</p>`
      + formule(`T = \\frac{\\ln(${texN(d.yr, 0)}/${texN(d.yp, 0)})}{\\ln(${texN(1 + d.gp / 100, 3)}/${texN(1 + d.gr / 100, 3)})} \\approx ${texN(T, 0)}\\text{ ans}`)));
    s.push(boite('2. La vitesse de convergence',
      `<p>L’écart logarithmique vaut au départ $e_0 = \\ln\\frac{${texN(d.yr, 0)}}{${texN(d.yp, 0)}}\\approx ${texN(e0, 3)}$ et devient $e_0\\,e^{-${texN(b, 3)}\\,t}$ après $t$ années. Il est divisé par deux en $\\frac{\\ln 2}{${texN(b, 3)}}\\approx ${texN(half, 1)}$ ans.</p>`
      + `<p>La première année, il diminue de $${texN(e0, 3)}\\times(1-e^{-${texN(b, 3)}})\\approx ${texN(e0 * (1 - Math.exp(-b)), 4)}$. Le pays pauvre croît donc plus vite que le pays riche, de ${numN(100 * e0 * (1 - Math.exp(-b)), 1)} points environ : son taux de croissance est de ${pc(g0, 1)}. Plus un pays part de loin, plus il croît vite : c’est la β-convergence.</p>`));
    s.push(boite('3. Une croissance qui ralentit',
      `<p>Dans ${num(d.H)} ans, l’écart logarithmique est de $${texN(e0, 3)}\\times e^{-${texN(b * d.H, 3)}}\\approx ${texN(e0 * Math.exp(-b * d.H), 3)}$ et le niveau relatif de $e^{-${texN(e0 * Math.exp(-b * d.H), 3)}}\\approx ${texN(100 * qH, 1)}\\ \\%$. La moitié du niveau du pays riche correspond à un écart de $\\ln 2$ :</p>`
      + formule(`t = \\frac{1}{${texN(b, 3)}}\\ln\\frac{${texN(e0, 3)}}{\\ln 2} \\approx ${texN(t50, 0)}\\text{ ans}`)
      + `<p>Contrairement à la question 1, la croissance ralentit à mesure que l’écart se réduit, et le rattrapage n’est jamais tout à fait achevé. Prolonger la croissance d’un pays émergent au même rythme conduit donc à des prévisions trop optimistes.</p>`));
    s.push(boite('4. La convergence conditionnelle',
      `<p>L’écart à combler est maintenant $\\ln\\frac{${texN(qs, 2)}}{${texN(q0, 3)}}\\approx ${texN(ec, 3)}$ au lieu de ${numN(e0, 3)}. La croissance de la première année n’est plus que de ${pc(gc, 1)}, et le niveau relatif dans ${num(d.H)} ans est de $${texN(qs, 2)}\\times e^{-${texN(ec * Math.exp(-b * d.H), 3)}}\\approx ${texN(100 * qHc, 1)}\\ \\%$, contre ${pc(100 * qH, 1)}.</p>`
      + `<p>Chaque pays converge vers son propre état stationnaire, déterminé par son épargne, sa démographie, son éducation et ses institutions : c’est la convergence conditionnelle. L’aide ou l’investissement accélèrent le trajet ; seules les réformes de fond déplacent le point d’arrivée.</p>`));
    s.push(boite('5. Où la convergence est-elle observée ?',
      `<p>Les régions d’un même pays et les pays riches partagent des institutions, des techniques et des taux d’épargne proches : leurs états stationnaires se ressemblent, donc les plus pauvres d’entre eux croissent plus vite. Barro et Sala-i-Martin (1992) estiment cette vitesse à 2 % par an environ pour les États américains.</p>`
      + `<p>À l’échelle du monde, les états stationnaires diffèrent trop. Certains pays pauvres rattrapent les riches, d’autres s’en éloignent, et la corrélation entre le niveau de départ et la croissance est longtemps restée nulle. Elle réapparaît lorsque l’on compare des pays semblables.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

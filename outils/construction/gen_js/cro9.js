/* Générateur cro9 : accélérateur, coût d'usage du capital et q de Tobin */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { v: pick([1.5, 2, 2.5, 3]), Y0: randInt(4, 12) * 100, g1: pick([3, 4, 5]), g2: pick([1, 1.5, 2]), dl: pick([5, 6, 8, 10]), al: pick([0.3, 0.35, 0.4]), r: pick([1, 1.5, 2, 2.5]), pk: pick([0.5, 1, 1.5]), dr: pick([1, 1.5, 2]), lam: pick([0.25, 0.3, 0.4, 0.5]), phi: pick([4, 5, 8, 10]), Vm: 0 };
      d.q = pick([1.2, 1.3, 1.4, 1.5, 1.6]);
      ok = d.g1 - d.g2 >= 1.5;
    }
    const Y1 = d.Y0 * (1 + d.g1 / 100), Y2 = Y1 * (1 + d.g2 / 100), K0 = d.v * d.Y0, K1 = d.v * Y1, K2 = d.v * Y2;
    const n1 = K1 - K0, n2 = K2 - K1, b1 = n1 + d.dl / 100 * K0, b2 = n2 + d.dl / 100 * K1;
    const c0 = (d.r + d.dl - d.pk) / 100, c1 = c0 + d.dr / 100, k0 = d.al * d.Y0 / c0, k1 = d.al * d.Y0 / c1;
    const contexte = `Une branche produit ${num(d.Y0)} millions d’euros au début de la période étudiée. Le capital se déprécie de ${pc(d.dl, 0)} par an. On étudie son investissement avec trois théories successives.`;
    const questions = [
      `Accélérateur. Les entreprises maintiennent un stock de capital égal à ${numN(d.v, 1)} fois leur production. Celle-ci augmente de ${pc(d.g1, 1)} la première année et de ${pc(d.g2, 1)} la seconde. Calculer l’investissement net et brut de chaque année. Commenter.`,
      `Coût d’usage. La fonction de production est de type Cobb-Douglas, avec une élasticité du capital de ${numN(d.al, 2)}. Le taux d’intérêt réel est de ${pc(d.r, 1)}, et le prix des équipements, égal à 1, augmente de ${pc(d.pk, 1)} par an par rapport aux autres prix. Calculer le coût d’usage et le capital désiré pour la production initiale.`,
      `Le taux d’intérêt réel augmente de ${numN(d.dr, 1)} point${d.dr >= 2 ? 's' : ''}. Quel est l’effet sur le capital désiré ? Comment évolue l’investissement net les trois premières années si les entreprises comblent chaque année ${pc(100 * d.lam, 0)} de l’écart entre capital désiré et capital installé ?`,
      `$q$ de Tobin. Une entreprise de la branche a un capital dont le remplacement coûterait 100 millions d’euros. Le marché évalue ses actions et ses dettes à ${num(100 * d.q)} millions. Le coût d’ajustement est quadratique, de paramètre $\\phi = ${num(d.phi)}$. Quel est son investissement ? Pourquoi ne porte-t-elle pas immédiatement son capital à ${num(100 * d.q)} millions ?`
    ];
    const s = [];
    s.push(boite('1. L’accélérateur',
      `<p>Le capital désiré est proportionnel à la production, $K^* = ${texN(d.v, 1)}\\,Y$. L’investissement net est donc proportionnel à la <i>variation</i> de la production ; l’investissement brut y ajoute le remplacement du capital usé.</p>`
      + tab(['', 'Année 1', 'Année 2'], [
        ['Production', numN(Y1, 1), numN(Y2, 1)],
        ['Variation de la production', numN(Y1 - d.Y0, 1), numN(Y2 - Y1, 1)],
        ['Investissement net', numN(n1, 1), numN(n2, 1)],
        ['Remplacement', numN(d.dl / 100 * K0, 1), numN(d.dl / 100 * K1, 1)],
        ['Investissement brut', numN(b1, 1), numN(b2, 1)]
      ], 'En millions d’euros')
      + `<p>La production augmente les deux années, mais plus lentement la seconde : cela suffit à faire chuter l’investissement net de ${pc(100 * (1 - n2 / n1), 0)} et l’investissement brut de ${pc(100 * (1 - b2 / b1), 0)}. L’accélérateur explique ainsi pourquoi l’investissement est plus instable que la production et peut se retourner avant elle.</p>`));
    s.push(boite('2. Le coût d’usage du capital',
      `<p>Détenir pendant un an une unité de capital coûte l’intérêt réel, qui est le rendement auquel on renonce, et la dépréciation, dont on déduit la plus-value sur le prix du bien :</p>`
      + formule(`c = p_K(r+\\delta-\\pi_K) = ${texN(d.r, 1)}\\ \\%+${texN(d.dl, 0)}\\ \\%-${texN(d.pk, 1)}\\ \\% = ${texN(100 * c0, 1)}\\ \\%`)
      + `<p>Avec $Y = AK^{\\alpha}L^{1-\\alpha}$, la productivité marginale du capital vaut $\\alpha\\frac{Y}{K}$. L’entreprise accroît son capital tant qu’elle dépasse le coût d’usage, d’où, à l’optimum :</p>`
      + formule(`K^* = \\frac{\\alpha Y}{c} = \\frac{${texN(d.al, 2)}\\times ${texN(d.Y0, 0)}}{${texN(c0, 3)}} \\approx ${texN(k0, 0)}`)
      + `<p>millions d’euros. Comme avec l’accélérateur, le capital désiré est proportionnel à la production ; mais le coefficient, ici ${numN(d.al / c0, 2)}, n’est plus fixe : il dépend du coût du capital.</p>`));
    s.push(boite('3. Une hausse du taux d’intérêt',
      `<p>Le coût d’usage passe à ${pc(100 * c1, 1)} et le capital désiré à $\\frac{${texN(d.al * d.Y0, 0)}}{${texN(c1, 3)}}\\approx ${texN(k1, 0)}$ millions, soit une baisse de ${pc(100 * (1 - k1 / k0), 1)}. L’effet est amorti par la dépréciation : le taux d’intérêt n’est qu’une partie du coût d’usage, et cet amortissement est d’autant plus fort que le bien s’use vite. Les bâtiments, durables, sont plus sensibles au taux que les ordinateurs.</p>`
      + `<p>Avec un ajustement partiel, $I^n_t = ${texN(d.lam, 2)}\\,(K^*-K_{t-1})$. L’écart initial est de $${texN(k1, 0)}-${texN(k0, 0)} = ${texN(arr(k1, 0) - arr(k0, 0), 0)}$ millions, et il en reste chaque année une fraction ${numN(1 - d.lam, 2)} :</p>`
      + formule(`\\begin{aligned}I^n_1 &= ${texN(d.lam, 2)}\\times(${texN(k1 - k0, 0)}) \\approx ${texN(d.lam * (k1 - k0), 0)}\\\\ I^n_2 &= ${texN(1 - d.lam, 2)}\\,I^n_1 \\approx ${texN(d.lam * (1 - d.lam) * (k1 - k0), 0)}\\\\ I^n_3 &= ${texN(1 - d.lam, 2)}\\,I^n_2 \\approx ${texN(d.lam * Math.pow(1 - d.lam, 2) * (k1 - k0), 0)}\\end{aligned}`)
      + `<p>L’investissement net est négatif : les entreprises ne remplacent pas tout le capital usé. Au bout de trois ans, ${pc(100 * (1 - Math.pow(1 - d.lam, 3)), 0)} de l’ajustement est réalisé, ce qui explique le délai d’action de la politique monétaire.</p>`));
    s.push(boite('4. Le q de Tobin',
      `<p>Le $q$ est le rapport de la valeur de marché au coût de remplacement : $q = \\frac{${texN(100 * d.q, 0)}}{100} = ${texN(d.q, 2)}$. Une unité de capital installée vaut plus qu’elle ne coûte : il est rentable d’investir. Mais chaque unité supplémentaire coûte, en plus de son prix, $\\phi\\frac{I}{K}$ d’ajustement (installation, formation, arrêts de production). À l’optimum, $1+\\phi\\frac{I}{K} = q$, d’où :</p>`
      + formule(`\\frac{I}{K} = \\frac{q-1}{\\phi} = \\frac{${texN(d.q - 1, 2)}}{${texN(d.phi, 0)}} = ${texN(100 * (d.q - 1) / d.phi, 1)}\\ \\%`)
      + `<p>soit un investissement de ${numN(100 * (d.q - 1) / d.phi, 1)} millions d’euros. ${100 * (d.q - 1) / d.phi > d.dl ? `Il dépasse la dépréciation (${num(d.dl)} millions) : le capital augmente.` : (Math.abs(100 * (d.q - 1) / d.phi - d.dl) < 1e-9 ? 'Il est juste égal à la dépréciation : le capital se maintient.' : `Il reste inférieur à la dépréciation (${num(d.dl)} millions) : même avec un $q$ supérieur à 1, le capital net diminue.`)} L’entreprise étale son effort, car le coût d’ajustement croît plus vite que l’investissement : investir ${num(100 * (d.q - 1))} millions d’un coup coûterait $\\frac{\\phi}{2}\\left(\\frac{I}{K}\\right)^2K = ${texN(d.phi / 2 * (d.q - 1) * (d.q - 1) * 100, 1)}$ millions de frais d’ajustement, contre ${numN(d.phi / 2 * Math.pow((d.q - 1) / d.phi, 2) * 100, 2)} million${d.phi / 2 * Math.pow((d.q - 1) / d.phi, 2) * 100 >= 2 ? 's' : ''} avec le rythme optimal.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

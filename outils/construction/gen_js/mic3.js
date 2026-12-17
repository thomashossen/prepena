/* Générateur mic3 : programme du consommateur (Cobb-Douglas ou quasi-linéaire), effets d'une variation de prix */
const GEN = {
  construire: function (o) {
    const forme = (!o.forme || o.forme === 'auto') ? pick(['cobb', 'quasi']) : o.forme;
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const biens = pick([['livres', 'places de concert', 'le livre', 'la place'], ['repas au restaurant', 'séances de cinéma', 'le repas', 'la séance'], ['kilogrammes de fruits', 'heures de cours de musique', 'le kilogramme', 'l’heure'], ['abonnements de transport', 'nuitées d’hôtel', 'l’abonnement', 'la nuitée']]);
    const S = [];
    let contexte, questions;
    if (forme === 'cobb') {
      let d, ok = false, g = 0;
      while (!ok && g++ < 5000) {
        d = {};
        d.al = pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]);
        d.R = 100 * randInt(12, 40);
        d.px = pick([5, 8, 10, 12, 15, 20, 25]); d.py = pick([4, 5, 10, 16, 20, 40]);
        d.x = d.al * d.R / d.px; d.y = (1 - d.al) * d.R / d.py;
        if (Math.abs(d.x - Math.round(d.x)) > 1e-9 || Math.abs(d.y - Math.round(d.y)) > 1e-9) continue;
        d.k = pick([1.25, 1.5, 2]);
        d.px2 = d.px * d.k;
        if (Math.abs(d.al * d.R / d.px2 * 100 - Math.round(d.al * d.R / d.px2 * 100)) > 1e-6) continue;
        ok = true;
      }
      const al = d.al, Rv = d.R, px = d.px, py = d.py, xs = d.x, ys = d.y, px2 = d.px2, x2 = al * Rv / px2;
      const alT = texN(al, 2), bT = texN(1 - al, 2);
      contexte = `Un ménage consacre un budget mensuel de $R = ${texN(Rv, 0)}$ euros à deux biens : des ${biens[0]} ($x$), au prix de $p_x = ${px}$ euros ${biens[2]}, et des ${biens[1]} ($y$), au prix de $p_y = ${py}$ euros ${biens[3]}. Ses préférences sont représentées par la fonction d’utilité $U(x, y) = x^{${alT}}y^{${bT}}$.`;
      questions = [
        'Déterminer les fonctions de demande du ménage pour des prix et un revenu quelconques, en justifiant que l’optimum est intérieur et que la contrainte budgétaire est saturée.',
        'Calculer le panier optimal. Vérifier qu’en ce point le taux marginal de substitution est égal au rapport des prix, et calculer la part du budget consacrée à chaque bien.',
        `Le prix des ${biens[0]} passe à $${texN(px2, 2)}$ euros. Calculer la nouvelle demande des deux biens et la variation de la dépense consacrée à chacun. Que vaut l’élasticité-prix de la demande de $x$ ?`
      ];
      if (niv === '2') questions.push('Calculer la fonction d’utilité indirecte, puis le revenu dont le ménage aurait besoin, aux nouveaux prix, pour retrouver son utilité initiale. En déduire la variation compensatrice de la hausse de prix et la comparer à la hausse de la dépense que le ménage aurait supportée s’il avait conservé son panier initial.');
      S.push(boite('1. Les fonctions de demande',
        `<p>L’utilité est nulle dès qu’un bien n’est pas consommé, alors qu’un panier comportant les deux biens procure une utilité positive : l’optimum est intérieur. Les préférences étant monotones, la contrainte est saturée. Comme le logarithme est strictement croissant, on peut maximiser $V = ${alT}\\ln x + ${bT}\\ln y$ sous la contrainte $p_xx + p_yy = R$ ; les conditions du premier ordre du lagrangien donnent $\\frac{${alT}}{x} = \\lambda p_x$ et $\\frac{${bT}}{y} = \\lambda p_y$, d’où $p_xx = \\frac{${alT}}{\\lambda}$ et $p_yy = \\frac{${bT}}{\\lambda}$. En additionnant ces deux égalités, le membre de gauche est la dépense totale, égale à $R$ puisque la contrainte est saturée, et le membre de droite vaut $\\frac{${alT} + ${bT}}{\\lambda} = \\frac{1}{\\lambda}$ : on obtient $\\lambda = \\frac{1}{R}$. En reportant cette valeur dans les deux égalités, puis en divisant par les prix :</p>`
        + formule(`x^*(p_x, p_y, R) = \\frac{${alT}\\,R}{p_x}, \\qquad y^*(p_x, p_y, R) = \\frac{${bT}\\,R}{p_y}`)
        + `<p>Le multiplicateur $\\lambda = \\frac{1}{R}$ est l’utilité marginale du revenu pour la fonction $V$.</p>`));
      S.push(boite('2. Le panier optimal',
        formule(`x^* = \\frac{${alT}\\times ${texN(Rv, 0)}}{${px}} = ${texN(xs, 0)}, \\qquad y^* = \\frac{${bT}\\times ${texN(Rv, 0)}}{${py}} = ${texN(ys, 0)}`)
        + `<p>On vérifie que la dépense vaut $${px}\\times ${texN(xs, 0)} + ${py}\\times ${texN(ys, 0)} = ${texN(Rv, 0)}$ euros. Le TMS vaut :</p>`
        + formule(`TMS_{x,y} = \\frac{U'_x}{U'_y} = \\frac{${alT}}{${bT}}\\times\\frac{y^*}{x^*} = \\frac{${alT}}{${bT}}\\times\\frac{${texN(ys, 0)}}{${texN(xs, 0)}} = ${texN(px / py, 4)} = \\frac{p_x}{p_y}`)
        + `<p>Le ménage consacre ${pc(100 * al, 0)} de son budget aux ${biens[0]} et ${pc(100 * (1 - al), 0)} aux ${biens[1]} : avec une fonction de Cobb-Douglas, les parts budgétaires sont égales aux exposants et ne dépendent ni des prix ni du revenu.</p>`));
      S.push(boite('3. L’effet d’une hausse de prix',
        `<p>La demande de $x$ devient $\\frac{${alT}\\times ${texN(Rv, 0)}}{${texN(px2, 2)}} = ${texN(x2, 2)}$, soit une baisse de ${pc(100 * (1 - x2 / xs), 1)}, et la demande de $y$ reste égale à $${texN(ys, 0)}$, puisqu’elle ne dépend pas de $p_x$. La dépense consacrée à $x$ reste égale à $${texN(al * Rv, 0)}$ euros : la quantité baisse exactement dans la proportion où le prix augmente.</p>`
        + formule(`\\varepsilon_{p} = \\frac{\\partial x^*}{\\partial p_x}\\frac{p_x}{x^*} = -\\frac{${alT}\\,R}{p_x^2}\\times\\frac{p_x}{${alT}\\,R/p_x} = -1`)
        + `<p>L’élasticité-prix est égale à $-1$ en tout point, ce qui explique la constance de la dépense ; l’élasticité-revenu vaut $1$ et l’élasticité croisée $0$.</p>`));
      if (niv === '2') {
        const Rc = Rv * Math.pow(px2 / px, al), VC = Rc - Rv, Lasp = (px2 - px) * xs;
        S.push(boite('4. Utilité indirecte et variation compensatrice',
          `<p>En reportant les demandes dans la fonction d’utilité :</p>`
          + formule(`V(p_x, p_y, R) = \\left(\\frac{${alT}\\,R}{p_x}\\right)^{${alT}}\\left(\\frac{${bT}\\,R}{p_y}\\right)^{${bT}} = R\\left(\\frac{${alT}}{p_x}\\right)^{${alT}}\\left(\\frac{${bT}}{p_y}\\right)^{${bT}}`)
          + `<p>L’utilité indirecte est proportionnelle au revenu. Le revenu $R'$ qui procure l’utilité initiale aux nouveaux prix vérifie $V(${texN(px2, 2)}, ${py}, R') = V(${px}, ${py}, ${texN(Rv, 0)})$. Le prix $p_y$ étant inchangé, le facteur $\\left(\\frac{${bT}}{p_y}\\right)^{${bT}}$ et la constante $${alT}^{${alT}}$ figurent des deux côtés et se simplifient : il reste $R'\\,(p'_x)^{-${alT}} = R\\,p_x^{-${alT}}$, c’est-à-dire :</p>`
          + formule(`R' = R\\left(\\frac{p'_x}{p_x}\\right)^{${alT}} = ${texN(Rv, 0)}\\times ${texN(d.k, 2)}^{${alT}} = ${texN(Rc, 2)}`)
          + `<p>La variation compensatrice vaut $${texN(VC, 2)}$ euros. Si le ménage conservait son panier initial, sa dépense augmenterait de $(p'_x - p_x)\\,x^* = ${texN(Lasp, 2)}$ euros : cette compensation, dite de Slutsky, surestime le coût de la hausse, car elle ignore la possibilité de substituer le bien $y$ au bien $x$ devenu plus cher. C’est le biais de substitution des indices de prix à pondération fixe, comme l’indice de Laspeyres.</p>`));
      }
    } else {
      let d, ok = false, g = 0;
      while (!ok && g++ < 5000) {
        d = {};
        d.a = pick([20, 30, 40, 50, 60, 80]);
        d.py = 1; d.px = pick([2, 4, 5, 8, 10]);
        d.R = 10 * randInt(8, 40);
        d.x = d.a * d.py / d.px;
        if (d.R <= d.a * d.py + 10) continue;
        d.R2 = 10 * randInt(1, Math.floor(d.a * d.py / 10) - 1 > 0 ? Math.floor(d.a * d.py / 10) - 1 : 1);
        if (d.R2 >= d.a * d.py) continue;
        d.px2 = d.px * pick([1.25, 1.5, 2]);
        ok = true;
      }
      const a = d.a, py = d.py, px = d.px, Rv = d.R, xs = d.x, ys = Rv / py - a, R2 = d.R2, px2 = d.px2, x2 = a * py / px2;
      contexte = `Un ménage dispose d’un revenu de $R = ${texN(Rv, 0)}$ euros, qu’il consacre à des ${biens[0]} ($x$), au prix de $p_x = ${px}$ euros ${biens[2]}, et à un bien composite $y$ représentant l’ensemble de ses autres dépenses, dont le prix est normalisé à $p_y = 1$. Ses préférences sont représentées par la fonction d’utilité quasi-linéaire $U(x, y) = ${a}\\ln x + y$.`;
      questions = [
        'Déterminer les demandes du ménage pour des prix et un revenu quelconques, en distinguant le cas d’une solution intérieure et celui d’une solution en coin.',
        'Calculer le panier optimal. Que se passe-t-il si le revenu augmente de 100 euros ?',
        `Le revenu du ménage tombe à $${texN(R2, 0)}$ euros. Déterminer le nouveau panier optimal et expliquer pourquoi la demande de $x$ dépend désormais du revenu.`
      ];
      if (niv === '2') questions.push(`Revenons au revenu de $${texN(Rv, 0)}$ euros. Le prix des ${biens[0]} passe à $${texN(px2, 2)}$ euros. Calculer la perte de surplus du consommateur sur le marché du bien $x$, puis la variation compensatrice de la hausse de prix, et montrer qu’elles coïncident.`);
      S.push(boite('1. Les demandes',
        `<p>La contrainte est saturée, puisque l’utilité croît avec chaque bien. En substituant $y = \\frac{R - p_xx}{p_y}$, on maximise $g(x) = ${a}\\ln x + \\frac{R - p_xx}{p_y}$, dont la dérivée $g'(x) = \\frac{${a}}{x} - \\frac{p_x}{p_y}$ est décroissante et s’annule en $x = \\frac{${a}\\,p_y}{p_x}$ : $g$ est concave et atteint son maximum en ce point, à condition qu’il soit accessible, c’est-à-dire que le ménage puisse encore acheter une quantité positive de $y$.</p>`
        + formule(`\\text{si } R > ${a}\\,p_y : \\; x^* = \\frac{${a}\\,p_y}{p_x}, \\; y^* = \\frac{R}{p_y} - ${a} ; \\qquad \\text{si } R \\leq ${a}\\,p_y : \\; x^* = \\frac{R}{p_x}, \\; y^* = 0`)
        + `<p>À l’optimum intérieur, le TMS, $\\frac{${a}/x}{1}$, égale le rapport des prix ; la demande de $x$ ne dépend pas du revenu.</p>`));
      S.push(boite('2. Le panier optimal',
        `<p>Comme $R = ${texN(Rv, 0)} > ${a}$, la solution est intérieure : $x^* = \\frac{${a}}{${px}} = ${texN(xs, 2)}$ et $y^* = ${texN(Rv, 0)} - ${a} = ${texN(ys, 0)}$. Le ménage dépense $${texN(px * xs, 0)}$ euros en ${biens[0]}, soit ${pc(100 * px * xs / Rv, 1)} de son revenu. Si son revenu augmente de 100 euros, la demande de $x$ est inchangée et toute la hausse est consacrée au bien composite : il n’y a pas d’effet de revenu sur le bien $x$, qui n’est ni normal ni inférieur.</p>`));
      S.push(boite('3. La solution en coin',
        `<p>Avec $R = ${texN(R2, 0)} \\leq ${a}$, le ménage ne peut pas atteindre la quantité $\\frac{${a}}{${px}}$ tout en conservant une consommation positive de $y$ : en tout point de la droite de budget, $g'(x) > 0$, et il consacre tout son revenu au bien $x$ : $x^* = \\frac{${texN(R2, 0)}}{${px}} = ${texN(R2 / px, 2)}$ et $y^* = 0$. La demande de $x$ dépend alors du revenu : les biens que l’on consomme avant tout autre lorsque le revenu est faible se comportent comme des biens normaux tant que cette contrainte est active.</p>`
        + methode('<p>La fonction quasi-linéaire décrit bien les biens qui représentent une faible part du budget, pour lesquels l’effet de revenu est négligeable ; elle devient trompeuse pour les ménages dont le revenu est proche de la dépense consacrée à ces biens.</p>')));
      if (niv === '2') {
        const dSC = a * py * Math.log(px2 / px);
        S.push(boite('4. Surplus et variation compensatrice',
          `<p>La demande de $x$ s’écrit $x(p) = \\frac{${a}}{p}$. La perte de surplus est l’aire située à gauche de la courbe de demande, entre les deux prix :</p>`
          + formule(`\\Delta SC = \\int_{${px}}^{${texN(px2, 2)}}\\frac{${a}}{p}\\,\\mathrm dp = ${a}\\ln\\frac{${texN(px2, 2)}}{${px}} = ${texN(dSC, 2)}`)
          + `<p>L’utilité indirecte vaut $V(p_x, R) = ${a}\\ln\\frac{${a}}{p_x} + R - ${a}$. Le revenu $R'$ qui rend au ménage son utilité initiale vérifie $${a}\\ln\\frac{${a}}{${texN(px2, 2)}} + R' = ${a}\\ln\\frac{${a}}{${px}} + ${texN(Rv, 0)}$, d’où une variation compensatrice $R' - R = ${a}\\ln\\frac{${texN(px2, 2)}}{${px}} = ${texN(dSC, 2)}$ euros, égale à la perte de surplus. Ce résultat est propre aux préférences quasi-linéaires : en l’absence d’effet de revenu, le surplus du consommateur mesure exactement la variation de bien-être, ce qui justifie son usage dans l’analyse coûts-bénéfices lorsque le bien pèse peu dans le budget.</p>`));
      }
      S.push(plusLoin('<p>La demande d’un bien quasi-linéaire ne dépendant pas du revenu, une aide monétaire n’en modifie pas la consommation tant que la solution est intérieure : c’est l’argument selon lequel un transfert forfaitaire et une aide affectée sont équivalents, sauf pour les ménages contraints, démontré dans la proposition du cours sur les transferts.</p>'));
      return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
    }
    S.push(plusLoin('<p>La constance des parts budgétaires rend la fonction de Cobb-Douglas commode, mais elle est démentie par la loi d’Engel : la part de l’alimentation diminue avec le revenu. Les systèmes de demande estimés à partir des enquêtes sur le budget des ménages, comme le système presque idéal de Deaton et Muellbauer, permettent des parts budgétaires variables avec les prix et le revenu.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur mic9 : économie d'échange de Cobb-Douglas, équilibre walrasien, courbe des contrats et second théorème */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const pg = (x, y) => { x = Math.abs(x); y = Math.abs(y); while (y) { const r = x % y; x = y; y = r; } return x || 1; };
    const F = (n, d) => { if (d < 0) { n = -n; d = -d; } const k = pg(n, d); return { n: n / k, d: d / k }; };
    const add = (u, v) => F(u.n * v.d + v.n * u.d, u.d * v.d), sub = (u, v) => F(u.n * v.d - v.n * u.d, u.d * v.d);
    const mul = (u, v) => F(u.n * v.n, u.d * v.d), dv = (u, v) => F(u.n * v.d, u.d * v.n), val = u => u.n / u.d;
    const I = k => F(k, 1);
    const fx = u => u.d === 1 ? texN(u.n, 0) : (u.n < 0 ? '-' : '') + '\\frac{' + Math.abs(u.n) + '}{' + u.d + '}';
    const cf = u => (u.n === u.d) ? '' : fx(u) + '\\,';
    const cft = u => (u.n === u.d) ? '' : fx(u) + '\\times ';
    const ex = u => u.d === 1 ? String(u.n) : '{' + u.n + '/' + u.d + '}';
    const parts = [F(1, 4), F(1, 3), F(1, 2), F(2, 3), F(3, 4)];
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.a = pick(parts); d.b = pick(parts);
      if (d.a.n === d.b.n && d.a.d === d.b.d) continue;
      d.TX = pick([10, 12, 16, 20, 24]); d.TY = pick([10, 12, 16, 20, 24]);
      d.wAx = randInt(1, d.TX - 1); d.wAy = randInt(1, d.TY - 1);
      d.wBx = d.TX - d.wAx; d.wBy = d.TY - d.wAy;
      const ua = sub(I(1), d.a), ub = sub(I(1), d.b);
      d.p = dv(add(mul(d.a, I(d.wAy)), mul(d.b, I(d.wBy))), add(mul(ua, I(d.wAx)), mul(ub, I(d.wBx))));
      if (d.p.d > 60 || d.p.n > 400) continue;
      d.RA = add(mul(d.p, I(d.wAx)), I(d.wAy)); d.RB = add(mul(d.p, I(d.wBx)), I(d.wBy));
      d.xA = dv(mul(d.a, d.RA), d.p); d.yA = mul(ua, d.RA); d.xB = dv(mul(d.b, d.RB), d.p); d.yB = mul(ub, d.RB);
      if (d.xA.d > 200 || d.xB.d > 200) continue;
      if (Math.abs(val(d.xA) - d.wAx) < 0.5) continue;                  // un échange non négligeable
      if (niv === '2') {
        d.ka = dv(d.a, ua); d.kb = dv(d.b, ub);
        d.xh = randInt(1, d.TX - 1);
        if (d.xh === d.wAx || Math.abs(d.xh - val(d.xA)) < 1) continue;
        d.yh = dv(mul(mul(I(d.TY), d.kb), I(d.xh)), add(mul(d.ka, I(d.TX - d.xh)), mul(d.kb, I(d.xh))));
        d.r = dv(mul(d.ka, d.yh), I(d.xh));
        if (d.yh.d > 60 || d.r.d > 200) continue;
        d.T = sub(add(mul(d.r, I(d.xh)), d.yh), add(mul(d.r, I(d.wAx)), I(d.wAy)));
      }
      ok = true;
    }
    const a = d.a, b = d.b, TX = d.TX, TY = d.TY, wAx = d.wAx, wAy = d.wAy, wBx = d.wBx, wBy = d.wBy, p = d.p;
    const ua = sub(I(1), a), ub = sub(I(1), b);
    const UA = (x, y) => Math.pow(x, val(a)) * Math.pow(y, val(ua)), UB = (x, y) => Math.pow(x, val(b)) * Math.pow(y, val(ub));
    const contexte = `Deux consommateurs, A et B, échangent deux biens, $x$ et $y$, sans production. Leurs fonctions d’utilité sont $U_{A}(x, y) = x^{${ex(a)}}y^{${ex(ua)}}$ et $U_{B}(x, y) = x^{${ex(b)}}y^{${ex(ub)}}$. A dispose initialement de ${wAx} unités de $x$ et de ${wAy} unités de $y$, B de ${wBx} unités de $x$ et de ${wBy} unités de $y$. On prend le bien $y$ comme numéraire et l’on note $p$ le prix du bien $x$.`;
    const questions = [
      'Déterminer les demandes des deux consommateurs en fonction de $p$.',
      'En déduire le prix et l’allocation d’équilibre, en n’équilibrant qu’un seul marché ; vérifier que l’autre marché est équilibré.',
      'Vérifier que les taux marginaux de substitution sont égaux à l’équilibre, puis déterminer l’équation de la courbe des contrats. L’équilibre est-il préféré à la dotation initiale par les deux consommateurs ?'
    ];
    if (niv === '2') {
      questions.push(`Un planificateur souhaite que A reçoive ${d.xh} unités de bien $x$, sans renoncer à l’efficacité. Quelle quantité de bien $y$ doit-il lui attribuer ? Montrer que cette allocation peut être obtenue comme équilibre concurrentiel après un transfert forfaitaire de bien $y$, dont on précisera le montant et le sens.`);
    }
    const S = [];
    S.push(boite('1. Les demandes',
      `<p>Aux prix $(p, 1)$, la richesse de A vaut $R_{A} = ${wAx}p + ${wAy}$ et celle de B $R_{B} = ${wBx}p + ${wBy}$. Avec une fonction de Cobb-Douglas, chaque consommateur consacre à chaque bien une part fixe de sa richesse, égale à l’exposant du bien :</p>`
      + formule(`x_{A} = \\frac{${fx(a)}\\,(${wAx}p + ${wAy})}{p}, \\quad y_{A} = ${fx(ua)}\\,(${wAx}p + ${wAy}), \\quad x_{B} = \\frac{${fx(b)}\\,(${wBx}p + ${wBy})}{p}, \\quad y_{B} = ${fx(ub)}\\,(${wBx}p + ${wBy})`)));
    S.push(boite('2. L’équilibre',
      `<p>D’après la loi de Walras, il suffit d’équilibrer le marché du bien $x$ : $x_{A} + x_{B} = ${TX}$. En multipliant par $p$ :</p>`
      + formule(`${fx(a)}\\,(${wAx}p + ${wAy}) + ${fx(b)}\\,(${wBx}p + ${wBy}) = ${TX}p \\iff \\left(${fx(add(mul(ua, I(wAx)), mul(ub, I(wBx))))}\\right)p = ${fx(add(mul(a, I(wAy)), mul(b, I(wBy))))} \\iff p^{*} = ${fx(p)} \\approx ${texN(val(p), 3)}`)
      + `<p>On en déduit $R_{A} = ${fx(d.RA)}$ et $R_{B} = ${fx(d.RB)}$, puis l’allocation d’équilibre :</p>`
      + formule(`x_{A} = ${fx(d.xA)}, \\quad y_{A} = ${fx(d.yA)}, \\quad x_{B} = ${fx(d.xB)}, \\quad y_{B} = ${fx(d.yB)}`)
      + `<p>On vérifie que $y_{A} + y_{B} = ${fx(d.yA)} + ${fx(d.yB)} = ${TY}$ : le marché du bien $y$ est équilibré, conformément à la loi de Walras. Le consommateur A ${val(d.xA) < wAx ? 'cède' : 'acquiert'} ${numN(Math.abs(val(d.xA) - wAx), 3)} unités de bien $x$ ${val(d.xA) < wAx ? 'contre' : 'en échange de'} ${numN(Math.abs(val(d.yA) - wAy), 3)} unités de bien $y$.</p>`));
    const ka = dv(a, ua), kb = dv(b, ub);
    const tA = mul(ka, dv(d.yA, d.xA)), tB = mul(kb, dv(d.yB, d.xB));
    const gA = UA(val(d.xA), val(d.yA)) - UA(wAx, wAy), gB = UB(val(d.xB), val(d.yB)) - UB(wBx, wBy);
    S.push(boite('3. Efficacité de l’équilibre',
      `<p>Pour une fonction $x^{\\alpha}y^{1-\\alpha}$, le taux marginal de substitution vaut $\\frac{\\alpha}{1-\\alpha}\\frac{y}{x}$. À l’équilibre :</p>`
      + formule(`TMS_{A} = ${cft(ka)}\\frac{${fx(d.yA)}}{${fx(d.xA)}} = ${fx(tA)}, \\qquad TMS_{B} = ${cft(kb)}\\frac{${fx(d.yB)}}{${fx(d.xB)}} = ${fx(tB)}`)
      + `<p>Les deux taux sont égaux entre eux et au prix relatif : l’allocation d’équilibre appartient à la courbe des contrats, lieu des allocations efficaces où, en notant $(x, y)$ le panier de A, ${'$'}${cf(ka)}\\frac{y}{x} = ${cf(kb)}\\frac{${TY} - y}{${TX} - x}${'$'}, soit :</p>`
      + formule(`y = \\frac{${kb.n === kb.d ? TY : TY + '\\times ' + fx(kb) + '\\,'}x}{${cf(ka)}(${TX} - x) + ${cf(kb)}x}`)
      + `<p>L’utilité de A passe de ${numN(UA(wAx, wAy), 3)} à ${numN(UA(val(d.xA), val(d.yA)), 3)} et celle de B de ${numN(UB(wBx, wBy), 3)} à ${numN(UB(val(d.xB), val(d.yB)), 3)} : ${gA > 0 && gB > 0 ? 'les deux consommateurs gagnent à l’échange, ce qui place l’équilibre dans la lentille des échanges mutuellement avantageux, et donc dans le cœur de l’économie' : 'chacun est au moins aussi bien qu’avec sa dotation'}, puisque chacun aurait pu conserver sa dotation, qui appartient à son ensemble budgétaire.</p>`));
    if (niv === '2') {
      const xh = d.xh, yh = d.yh, r = d.r, T = d.T;
      S.push(boite('4. Le second théorème du bien-être',
        `<p>L’allocation visée doit être efficace, donc appartenir à la courbe des contrats : pour $x = ${xh}$, il faut attribuer à A $y = ${fx(yh)} \\approx ${texN(val(yh), 3)}$ unités de bien $y$, B recevant le reste, soit le panier $\\left(${TX - xh}\\,;\\ ${fx(sub(I(TY), yh))}\\right)$. Le taux marginal de substitution commun y vaut :</p>`
        + formule(`r = ${cft(ka)}\\frac{${fx(yh)}}{${xh}} = ${fx(r)}`)
        + `<p>Fixons le prix du bien $x$ à $r$. Pour que A puisse acheter exactement son panier, sa richesse doit valoir $r\\times ${xh} + ${fx(yh)} = ${fx(add(mul(r, I(xh)), yh))}$, alors que sa dotation vaut $r\\times ${wAx} + ${wAy} = ${fx(add(mul(r, I(wAx)), I(wAy)))}$. Le transfert forfaitaire nécessaire est donc :</p>`
        + formule(`T_{A} = ${fx(add(mul(r, I(xh)), yh))} - ${fx(add(mul(r, I(wAx)), I(wAy)))} = ${fx(T)} \\approx ${texN(val(T), 3)}`)
        + `<p>${val(T) > 0 ? 'B cède à A' : 'A cède à B'} ${numN(Math.abs(val(T)), 3)} unités de bien $y$ avant l’ouverture du marché. Au prix $r$, la droite de budget de chaque consommateur passe par son panier visé avec une pente égale à l’opposé de son TMS : chacun choisit ce panier, puisque la condition de tangence est suffisante pour des préférences convexes, et les marchés sont équilibrés.</p>`
        + methode('<p>Le transfert doit être forfaitaire, c’est-à-dire indépendant des choix des consommateurs : un transfert assis sur la consommation ou le revenu modifierait les prix relatifs perçus et éloignerait l’économie de la courbe des contrats. C’est la difficulté qui fonde la théorie de la fiscalité optimale.</p>')));
    }
    S.push(plusLoin('<p>Les dons croisés de reins montrent qu’un échange efficace peut être organisé sans prix : en appariant des paires donneur-receveur incompatibles selon des cycles d’échanges, l’algorithme de Shapley et Scarf, adapté par Roth, Sönmez et Ünver, conduit à une allocation qu’aucune autre ne peut améliorer pour tous. La loi de bioéthique de 2021 a porté de deux à six le nombre de paires pouvant participer à un don croisé en France.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

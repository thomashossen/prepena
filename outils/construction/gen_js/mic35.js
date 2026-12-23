/* Générateur mic35 : règle de Dorfman-Steiner et monopole d'un bien durable */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { e: pick([2, 3, 4, 5]), c: pick([10, 20, 30, 40, 60]), K: 0, n: pick([1, 2, 4, 5]), v: pick([400, 600, 800, 1000, 1200]), de: pick([0.8, 0.9, 1]) };
      d.p = d.c * d.e / (d.e - 1); d.x = randInt(2, 12) * 0.5;
      ok = Math.abs(arr(d.p, 1) - d.p) < 1e-9;
    }
    // D = k p^{-e} sqrt(A) ; A* = (k p^{1-e} / (2e))^2 en milliers d'euros : on choisit A* puis k p^{1-e} = 2 e sqrt(A*)
    const rA = 10 * randInt(2, 12), A = rA * rA, CA = 2 * d.e * A, q = CA / d.p, prof = q * (d.p - d.c) - A;
    const N = d.n * 1000, V = d.v, de = d.de;
    const loc = N * V / 4 / 1e3 * (1 + de), w = (2 + de) / (4 + de), p1 = V * (2 + de) * (2 + de) / (2 * (4 + de)), p2 = V * w / 2, ven = N * V * (2 + de) * (2 + de) / (4 * (4 + de)) / 1e3;
    const contexte = `Une entreprise en monopole vend deux produits. Le premier est un parfum, de coût marginal ${num(d.c)} euros, dont la demande a une élasticité-prix constante de ${sgn(-d.e, 0)} et une élasticité à la publicité de 0,5. Le second est une machine sans coût de production, qui sert deux ans. ${num(N)} clients en retirent chacun une valeur annuelle répartie uniformément entre 0 et ${num(V)} euros, et tous actualisent la seconde année avec le facteur ${numN(de, 1)}.`;
    const questions = [
      'Déterminer le prix du parfum. Dépend-il de la dépense de publicité ?',
      `Quelle part du chiffre d’affaires l’entreprise doit-elle consacrer à la publicité ? Son budget optimal est de ${num(A)} milliers d’euros : en déduire le chiffre d’affaires, les ventes et le profit.`,
      'L’entreprise loue la machine à l’année. Quel loyer fixe-t-elle, et combien gagne-t-elle sur deux ans ?',
      'Elle vend désormais la machine, sans pouvoir s’engager sur le prix de la seconde année. Déterminer les prix de chaque année et le profit.',
      'Pourquoi la vente rapporte-t-elle moins que la location ? Comment l’entreprise peut-elle y remédier ?'
    ];
    const s = [];
    s.push(boite('1. Le prix du parfum',
      `<p>Le taux de marge d’un monopole est l’inverse de l’élasticité-prix : $\\frac{p-${texN(d.c, 0)}}{p} = \\frac{1}{${texN(d.e, 0)}}$, d’où $p = \\frac{${texN(d.e, 0)}}{${texN(d.e - 1, 0)}}\\times ${texN(d.c, 0)} = ${texN(d.p, 1)}$ euros. La publicité déplace la demande sans modifier ici son élasticité : elle fait vendre davantage, au même prix.</p>`));
    s.push(boite('2. Le budget de publicité',
      `<p>D’après la règle de Dorfman et Steiner, la part du chiffre d’affaires consacrée à la publicité est le rapport des deux élasticités :</p>`
      + formule(`\\frac{A}{pq} = \\frac{0{,}5}{${texN(d.e, 0)}} = ${texN(50 / d.e, 1)}\\ \\%`)
      + `<p>Un budget de ${num(A)} milliers d’euros correspond donc à un chiffre d’affaires de $\\frac{${texN(A, 0)}}{${texN(0.5 / d.e, 3)}}\\approx ${texN(CA, 0)}$ milliers d’euros, soit $\\frac{${texN(CA, 0)}}{${texN(d.p, 1)}}\\approx ${texN(q, 0)}$ milliers de flacons. La marge est de $\\frac{${texN(CA, 0)}}{${texN(d.e, 0)}} = ${texN(CA / d.e, 0)}$ milliers d’euros, dont la moitié finance la publicité : il reste un profit de ${num(prof)} milliers d’euros.</p>`));
    s.push(boite('3. La location',
      `<p>Au loyer $\\ell$, les clients dont la valeur annuelle dépasse $\\ell$ louent la machine, soit une proportion $1-\\frac{\\ell}{${texN(V, 0)}}$. La recette, $\\ell\\left(1-\\frac{\\ell}{${texN(V, 0)}}\\right)$ par client potentiel, est maximale au milieu, pour $\\ell = ${texN(V / 2, 0)}$ euros : la moitié des clients loue. L’entreprise gagne $${texN(N / 2, 0)}\\times ${texN(V / 2, 0)}$ euros, soit ${num(N * V / 4 / 1e3)} milliers d’euros par an, et $${texN(1 + de, 1)}\\times ${texN(N * V / 4 / 1e3, 0)} = ${texN(loc, 0)}$ milliers sur deux ans.</p>`));
    s.push(boite('4. La vente',
      `<p>Raisonnons à partir de la seconde année. Si les clients dont la valeur dépasse $w$ sont déjà équipés, l’entreprise s’adresse aux autres et fixe $p_2 = \\frac{w}{2}$, comme à la question précédente. La première année, le client de valeur $w$ hésite entre acheter, ce qui lui rapporte $${texN(1 + de, 1)}\\,w-p_1$, et attendre, ce qui lui rapporte $${texN(de, 1)}\\,(w-p_2)$. L’égalité donne $p_1 = w+${texN(de, 1)}\\,p_2 = ${texN(1 + de / 2, 2)}\\,w$.</p>`
      + `<p>Avec $x = \\frac{w}{${texN(V, 0)}}$, le profit par client potentiel est proportionnel à $${texN(1 + de / 2, 2)}\\,x(1-x)+${texN(de / 4, 3)}\\,x^2$, maximal pour $x = \\frac{${texN(1 + de / 2, 2)}}{${texN(2 + de / 2, 2)}}\\approx ${texN(w, 3)}$. On en déduit :</p>`
      + formule(`p_1\\approx ${texN(p1, 0)}\\text{ euros},\\qquad p_2\\approx ${texN(p2, 0)}\\text{ euros}`)
      + `<p>La première année, ${pc(100 * (1 - w), 1)} des clients achètent, puis ${pc(100 * w / 2, 1)} la seconde. Le profit actualisé est de ${num(ven)} milliers d’euros.</p>`));
    s.push(boite('5. Un monopole qui se concurrence lui-même',
      `<p>La vente rapporte ${pc(100 * (1 - ven / loc), 1)} de moins que la location. La seconde année, l’entreprise ne résiste pas à la tentation de baisser son prix de ${num(arr(p1, 0))} à ${num(arr(p2, 0))} euros pour servir les clients restants. Les autres le prévoient, et n’acceptent de payer tout de suite que si le premier prix est assez bas. C’est l’argument de Coase (1972).</p>`
      + `<p>Il lui faut un moyen de s’engager : louer plutôt que vendre, promettre de rembourser la différence si le prix baisse, limiter la série et détruire les moules, ou renouveler le modèle pour que la machine de l’an passé ne concurrence plus la nouvelle. Cette dernière pratique, l’obsolescence programmée, préserve le profit aux dépens des ressources.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

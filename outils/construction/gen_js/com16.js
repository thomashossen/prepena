/* Générateur com16 : modèle à facteurs spécifiques, ouverture et répartition des revenus */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { K: pick([100, 144, 225, 400, 900]), T: pick([100, 144, 225, 400, 900]), L: pick([100, 200, 400, 500, 1000]), h: pick([20, 25, 40, 50]), be: pick([30, 40, 50, 60, 70]) };
      d.l1 = d.L * d.K / (d.K + d.T);
      ok = d.K !== d.T && d.l1 / d.L >= 0.2 && d.l1 / d.L <= 0.8 && Math.abs(arr(d.l1, 0) - d.l1) < 1e-9;
    }
    const p = 1 + d.h / 100, eq = q => { const S = d.K * q * q + d.T, w = Math.sqrt(S / (4 * d.L)), L1 = d.L * d.K * q * q / S; return { w: w, L1: L1, L2: d.L - L1, r: q * q / (4 * w), t: 1 / (4 * w), y1: Math.sqrt(d.K * L1), y2: Math.sqrt(d.T * (d.L - L1)) }; };
    const A = eq(1), B = eq(p), v = (x, y) => 100 * (y / x - 1), be = d.be / 100, ip = Math.pow(p, be);
    const vw = v(A.w, B.w), vr = v(A.r, B.r), vt = v(A.t, B.t), reel = 100 * (B.w / A.w / ip - 1), ri = 100 * (B.r / A.r / ip - 1), ti = 100 * (B.t / A.t / ip - 1);
    const contexte = `Un petit pays produit des machines avec du capital et du travail, $y_1 = \\sqrt{${texN(d.K, 0)}\\,L_1}$, et du blé avec de la terre et du travail, $y_2 = \\sqrt{${texN(d.T, 0)}\\,L_2}$. Le capital ne sert qu’aux machines et la terre qu’au blé ; les ${num(d.L)} travailleurs passent librement d’un secteur à l’autre. En autarcie, les deux biens valent 1. En libre-échange, le prix des machines passe à ${numN(p, 2)}, celui du blé ne changeant pas. Les ménages consacrent ${pc(d.be, 0)} de leur budget aux machines, avec une utilité de Cobb-Douglas.`;
    const questions = [
      'Calculer la productivité marginale du travail dans chaque secteur. En déduire la répartition des travailleurs et le salaire en autarcie.',
      'Calculer les rémunérations d’une unité de capital et d’une unité de terre en autarcie.',
      'Refaire les calculs en libre-échange. Combien de travailleurs changent de secteur ?',
      'Comparer les variations des trois revenus à celle des prix. Qui gagne et qui perd en pouvoir d’achat ?',
      'Qui défendra l’ouverture, et qui la combattra ? En quoi la réponse change-t-elle à long terme, si le capital peut quitter un secteur pour l’autre ?'
    ];
    const s = [];
    s.push(boite('1. L’autarcie',
      `<p>La productivité marginale est la dérivée de la production : $\\frac{1}{2}\\sqrt{\\frac{${texN(d.K, 0)}}{L_1}}$ et $\\frac{1}{2}\\sqrt{\\frac{${texN(d.T, 0)}}{L_2}}$. Le travail étant mobile, sa productivité en valeur est la même dans les deux secteurs et égale au salaire. Avec des prix égaux à 1, $\\frac{${texN(d.K, 0)}}{L_1} = \\frac{${texN(d.T, 0)}}{L_2}$ : les travailleurs se répartissent en proportion du capital et de la terre.</p>`
      + formule(`L_1 = ${texN(d.L, 0)}\\times\\frac{${texN(d.K, 0)}}{${texN(d.K + d.T, 0)}} = ${texN(A.L1, 1)},\\qquad L_2 = ${texN(A.L2, 1)}`)
      + `<p>Le salaire vaut $w = \\frac{1}{2}\\sqrt{\\frac{${texN(d.K, 0)}}{${texN(A.L1, 1)}}}\\approx ${texN(A.w, 3)}$.</p>`));
    s.push(boite('2. Les facteurs spécifiques',
      `<p>Une unité de capital reçoit sa productivité marginale, $r = \\frac{1}{2}\\sqrt{\\frac{L_1}{${texN(d.K, 0)}}}\\approx ${texN(A.r, 3)}$, et une unité de terre $\\frac{1}{2}\\sqrt{\\frac{L_2}{${texN(d.T, 0)}}}\\approx ${texN(A.t, 3)}$. Les deux sont égales, puisque chaque unité de capital ou de terre emploie le même nombre de travailleurs. Le travail reçoit la moitié de la valeur produite dans chaque secteur, et le facteur spécifique l’autre moitié.</p>`));
    s.push(boite('3. Le libre-échange',
      `<p>L’égalité des productivités en valeur devient $${texN(p, 2)}\\sqrt{\\frac{${texN(d.K, 0)}}{L_1}} = \\sqrt{\\frac{${texN(d.T, 0)}}{L_2}}$, d’où $\\frac{L_1}{L_2} = \\frac{${texN(d.K, 0)}\\times ${texN(p, 2)}^2}{${texN(d.T, 0)}}\\approx ${texN(B.L1 / B.L2, 3)}$. Le secteur des machines emploie ${numN(B.L1, 1)} travailleurs : ${numN(B.L1 - A.L1, 1)} ont quitté le blé.</p>`
      + tab(['', 'Avant', 'Après', 'Écart'], [
        ['Emploi, machines', numN(A.L1, 1), numN(B.L1, 1), sgn(v(A.L1, B.L1), 1) + ' %'], ['Salaire', num(A.w, 3), num(B.w, 3), sgn(vw, 1) + ' %'],
        ['Capital', num(A.r, 3), num(B.r, 3), sgn(vr, 1) + ' %'], ['Terre', num(A.t, 3), num(B.t, 3), sgn(vt, 1) + ' %']])));
    s.push(boite('4. Gagnants et perdants',
      `<p>Le prix des machines a augmenté de ${pc(d.h, 0)}, celui du blé de 0 %. La rémunération du capital augmente davantage que les deux prix, de ${pc(vr, 1)} : son propriétaire gagne, quoi qu’il achète. Celle de la terre baisse de ${pc(-vt, 1)} : son propriétaire perd dans tous les cas. Le salaire augmente de ${pc(vw, 1)}, plus que le prix du blé et moins que celui des machines : tout dépend de ce que les salariés consomment.</p>`
      + `<p>Le coût de la vie est multiplié par $${texN(p, 2)}^{${texN(be, 1)}}\\approx ${texN(ip, 3)}$. En pouvoir d’achat, le salaire varie donc de $\\frac{${texN(B.w, 3)}}{${texN(A.w, 3)}\\times ${texN(ip, 3)}}-1\\approx ${texS(reel, 1)}\\ \\%$, la rémunération du capital de ${sgn(ri, 1)} % et celle de la terre de ${sgn(ti, 1)} %.</p>`));
    s.push(boite('5. L’économie politique de l’ouverture',
      `<p>À court terme, les intérêts suivent les secteurs : les propriétaires du capital défendent l’ouverture, les propriétaires fonciers la combattent, et les salariés ${reel > 5 ? 'y gagnent, mais bien moins que les premiers' : (reel > 0.05 ? 'y gagnent trop peu pour se mobiliser' : (reel < -0.05 ? 'y perdent un peu, sans que leur emploi soit menacé' : 'n’y gagnent ni n’y perdent'))}. Les pertes sont concentrées sur un petit groupe, qui a tout intérêt à s’organiser. Le pays gagne dans son ensemble et pourrait indemniser les perdants.</p>`
      + `<p>À long terme, le capital se déplace à son tour. On retrouve le modèle d’Heckscher, Ohlin et Samuelson, où les gagnants ne dépendent plus du secteur mais du facteur possédé : l’ouverture profite au facteur utilisé intensivement par le secteur qui exporte et nuit à l’autre, comme le montre Mussa (1974).</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

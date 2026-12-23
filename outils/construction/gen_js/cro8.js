/* Générateur cro8 : tableau des entrées-sorties et modèle de Leontief à deux branches */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { a: randInt(3, 8) * 0.05, b: randInt(1, 5) * 0.05, c: randInt(2, 7) * 0.05, e: randInt(3, 8) * 0.05, x1: randInt(4, 12) * 100, x2: randInt(8, 24) * 100, dd: pick([10, 20, 30, 40, 50]), n1: randInt(2, 5), n2: randInt(6, 12) };
      ['a', 'b', 'c', 'e'].forEach(k => { d[k] = arr(d[k], 2); });
      d.det = (1 - d.a) * (1 - d.e) - d.b * d.c;
      d.f1 = d.x1 - d.a * d.x1 - d.b * d.x2; d.f2 = d.x2 - d.c * d.x1 - d.e * d.x2;
      d.va1 = d.x1 * (1 - d.a - d.c); d.va2 = d.x2 * (1 - d.b - d.e);
      ok = d.f1 > 60 && d.f2 > 60 && d.a + d.c < 0.75 && d.b + d.e < 0.75 && d.a !== d.e;
    }
    const L = [[(1 - d.e) / d.det, d.b / d.det], [d.c / d.det, (1 - d.a) / d.det]];
    const m1 = L[0][0] + L[1][0], m2 = L[0][1] + L[1][1];
    const dx1 = L[0][0] * d.dd, dx2 = L[1][0] * d.dd;
    const direct = d.n1 * d.dd, tot = d.n1 * dx1 + d.n2 * dx2;
    const z = (u) => num(u, 0);
    const contexte = 'Une économie fermée comprend deux branches, l’industrie (1) et les services (2). Le tableau des entrées-sorties suivant est exprimé en milliards d’euros. Les coefficients techniques sont supposés fixes.';
    const tableau = tab(['', 'Industrie', 'Services', 'Demande finale', 'Production'], [
      ['Produits industriels', z(d.a * d.x1), z(d.b * d.x2), z(d.f1), z(d.x1)],
      ['Services', z(d.c * d.x1), z(d.e * d.x2), z(d.f2), z(d.x2)]
    ], 'Consommations intermédiaires par branche (en colonne), demande finale et production');
    const info = `L’industrie emploie ${num(d.n1)} 000 personnes par milliard d’euros de production, les services ${num(d.n2)} 000.`;
    const questions = [
      'Calculer la valeur ajoutée de chaque branche et le PIB. Vérifier l’égalité avec la demande finale.',
      'Calculer la matrice $A$ des coefficients techniques, puis l’inverse de Leontief $(I-A)^{-1}$.',
      'Calculer le multiplicateur de production de chaque branche. Quelle demande finale entraîne le plus l’économie ?',
      `La demande finale de produits industriels augmente de ${num(d.dd)} milliards d’euros. Calculer la hausse de la production de chaque branche et le nombre d’emplois créés. Distinguer les emplois directs et indirects.`,
      'Une taxe accroît de 10 % la valeur ajoutée par unité produite dans l’industrie. De combien augmentent les prix si les coûts sont intégralement répercutés ?'
    ];
    const v1 = 1 - d.a - d.c, dv = 0.1 * v1, dp1 = dv * L[0][0], dp2 = dv * L[0][1];
    const s = [];
    s.push(boite('1. Valeur ajoutée et PIB',
      `<p>La valeur ajoutée d’une branche est sa production diminuée de ses consommations intermédiaires, lues dans sa colonne :</p>`
      + formule(`\\begin{aligned}VA_1 &= ${texN(d.x1, 0)}-${texN(d.a * d.x1, 0)}-${texN(d.c * d.x1, 0)} = ${texN(d.va1, 0)}\\\\ VA_2 &= ${texN(d.x2, 0)}-${texN(d.b * d.x2, 0)}-${texN(d.e * d.x2, 0)} = ${texN(d.va2, 0)}\\end{aligned}`)
      + `<p>Le PIB vaut $${texN(d.va1, 0)}+${texN(d.va2, 0)} = ${texN(d.va1 + d.va2, 0)}$ milliards d’euros, égal à la demande finale, $${texN(d.f1, 0)}+${texN(d.f2, 0)}$. Les consommations intermédiaires, comptées une fois comme emplois en ligne et une fois comme coûts en colonne, disparaissent du total, alors que la somme des productions, ${num(d.x1 + d.x2)} milliards, les compterait plusieurs fois.</p>`));
    s.push(boite('2. Coefficients techniques et inverse de Leontief',
      `<p>Le coefficient $a_{ij}$ est la consommation de produit $i$ par unité produite de la branche $j$ : on divise chaque colonne par la production de la branche, par exemple $a_{12} = \\frac{${texN(d.b * d.x2, 0)}}{${texN(d.x2, 0)}} = ${texN(d.b, 2)}$. D’où :</p>`
      + formule(`A = \\begin{pmatrix}${texN(d.a, 2)}&${texN(d.b, 2)}\\\\ ${texN(d.c, 2)}&${texN(d.e, 2)}\\end{pmatrix},\\quad I-A = \\begin{pmatrix}${texN(1 - d.a, 2)}&-${texN(d.b, 2)}\\\\ -${texN(d.c, 2)}&${texN(1 - d.e, 2)}\\end{pmatrix}`)
      + `<p>Le déterminant de $I-A$ vaut $${texN(1 - d.a, 2)}\\times ${texN(1 - d.e, 2)}-${texN(d.b, 2)}\\times ${texN(d.c, 2)} = ${texN(d.det, 4)}$. Il n’est pas nul, donc la matrice est inversible. L’inverse d’une matrice de taille 2 s’obtient en échangeant les termes diagonaux, en changeant le signe des deux autres et en divisant par le déterminant :</p>`
      + formule(`(I-A)^{-1} = \\frac{1}{${texN(d.det, 4)}}\\begin{pmatrix}${texN(1 - d.e, 2)}&${texN(d.b, 2)}\\\\ ${texN(d.c, 2)}&${texN(1 - d.a, 2)}\\end{pmatrix}\\approx\\begin{pmatrix}${texN(L[0][0], 3)}&${texN(L[0][1], 3)}\\\\ ${texN(L[1][0], 3)}&${texN(L[1][1], 3)}\\end{pmatrix}`)));
    s.push(boite('3. Les multiplicateurs',
      `<p>La somme d’une colonne de l’inverse est la production totale nécessaire, directement et indirectement, pour un euro de demande finale : $${texN(L[0][0], 3)}+${texN(L[1][0], 3)}\\approx ${texN(m1, 2)}$ pour l’industrie et $${texN(L[0][1], 3)}+${texN(L[1][1], 3)}\\approx ${texN(m2, 2)}$ pour les services. La demande ${m1 > m2 ? 'de produits industriels' : 'de services'} entraîne le plus la production, parce que cette branche consomme davantage de produits intermédiaires par euro produit (${numN(m1 > m2 ? d.a + d.c : d.b + d.e, 2)} contre ${numN(m1 > m2 ? d.b + d.e : d.a + d.c, 2)}).</p>`));
    s.push(boite('4. Un surcroît de demande',
      `<p>La hausse de la production est la première colonne de l’inverse, multipliée par ${num(d.dd)} :</p>`
      + formule(`\\Delta x_1\\approx ${texN(L[0][0], 3)}\\times ${texN(d.dd, 0)} = ${texN(dx1, 1)},\\qquad \\Delta x_2\\approx ${texN(L[1][0], 3)}\\times ${texN(d.dd, 0)} = ${texN(dx2, 1)}`)
      + `<p>La production augmente en tout de ${numN(dx1 + dx2, 1)} milliards d’euros, alors que le PIB n’augmente que de ${num(d.dd)} milliards, comme la demande finale. Les emplois directs, dans l’industrie, pour produire ces ${num(d.dd)} milliards sont $${texN(d.n1, 0)}\\times ${texN(d.dd, 0)} = ${texN(direct, 0)}$ milliers. Les emplois totaux valent $${texN(d.n1, 0)}\\times ${texN(dx1, 1)}+${texN(d.n2, 0)}\\times ${texN(dx2, 1)}\\approx ${texN(tot, 0)}$ milliers, donc ${numN(tot - direct, 0)} milliers d’emplois sont indirects, dont ${numN(d.n2 * dx2, 0)} milliers dans les services. Ce calcul suppose des capacités et une main-d’œuvre disponibles, et ignore les effets de la dépense des revenus distribués.</p>`));
    s.push(boite('5. La transmission des coûts aux prix',
      `<p>Normalisons les prix initiaux à 1. Le prix d’un produit couvre le coût des consommations intermédiaires et la valeur ajoutée par unité, $p_j = \\sum_ip_ia_{ij}+v_j$, soit $p = v(I-A)^{-1}$ en notant $p$ et $v$ en ligne : la même matrice inverse sert à lire les coûts. La valeur ajoutée unitaire de l’industrie, $1-${texN(d.a, 2)}-${texN(d.c, 2)} = ${texN(v1, 2)}$, augmente de ${numN(dv, 3)}. D’où :</p>`
      + formule(`\\Delta p_1 = ${texN(dv, 3)}\\times ${texN(L[0][0], 3)}\\approx ${texN(100 * dp1, 1)}\\ \\%,\\qquad \\Delta p_2 = ${texN(dv, 3)}\\times ${texN(L[0][1], 3)}\\approx ${texN(100 * dp2, 1)}\\ \\%`)
      + `<p>Les services, qui ne sont pas taxés, renchérissent aussi, puisqu’ils utilisent des produits industriels. C’est ainsi que l’on estime l’effet d’une hausse du prix de l’énergie ou d’une taxe sur l’ensemble des prix ; en réalité, les entreprises réduisent leurs marges ou changent de technique, si bien que ces chiffres sont des majorants.</p>`));
    return { contexte: contexte, tableau: tableau, info: info, questions: questions, corrige: s.join('') };
  }
};

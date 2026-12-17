/* Générateur mic19 : duopole de Cournot à coûts asymétriques, Stackelberg, cartel ; oligopole à n entreprises */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = {};
      d.c1 = 2 * randInt(2, 15);
      d.e = pick([0, 0, 3, 6, 9, 12]);
      d.c2 = d.c1 + d.e;
      d.a = d.c1 + 12 * randInt(3, 15);
      d.n = randInt(3, 8);
      if ((d.a - 2 * d.c1 + d.c2) % 3 !== 0) continue;
      if (d.a + 2 * d.c1 - 3 * d.c2 <= 0) continue;
      if (d.a - 2 * d.c2 + d.c1 <= 0) continue;
      ok = true;
    }
    const a = d.a, c1 = d.c1, c2 = d.c2, n = d.n;
    const sect = pick(['deux compagnies aériennes qui desservent seules une liaison', 'deux cimentiers qui se partagent un marché régional', 'deux producteurs d’engrais azotés', 'deux opérateurs de fret ferroviaire sur un corridor']);
    const contexte = `On considère ${sect}. Le produit est homogène, la demande inverse est $P = ${a} - Q$, où $Q = q_{1} + q_{2}$, et les coûts marginaux sont constants : ${c1 === c2 ? `ils valent ${c1} pour les deux entreprises` : `${c1} pour l’entreprise 1 et ${c2} pour l’entreprise 2`}, sans coût fixe.`;
    const questions = [
      'Les entreprises choisissent simultanément leur quantité. Déterminer les fonctions de meilleure réponse, puis l’équilibre de Cournot : quantités, prix, profits.',
      'L’entreprise 1 choisit sa quantité la première, et l’entreprise 2 l’observe avant de choisir la sienne. Déterminer l’équilibre de Stackelberg et comparer avec Cournot.',
      'Les deux entreprises forment un cartel qui maximise le profit joint. Déterminer la production, le prix et le profit total. Comment le partager ?',
      'Classer les trois situations selon le prix, le surplus des consommateurs et le surplus total.'
    ];
    if (niv === '2') questions.push(`On suppose désormais que ${n} entreprises identiques, de coût marginal ${c1}, se font concurrence à la Cournot. Calculer le prix, l’indice de Lerner, l’indice de Herfindahl-Hirschman et vérifier la relation entre l’indice de Lerner moyen, la concentration et l’élasticité de la demande.`);
    const S = [];
    const q1 = (a - 2 * c1 + c2) / 3, q2 = (a - 2 * c2 + c1) / 3, Q = q1 + q2, P = a - Q, pi1 = (P - c1) * q1, pi2 = (P - c2) * q2;
    S.push(boite('1. L’équilibre de Cournot',
      `<p>Chaque entreprise choisit sa quantité en prenant celle de l’autre comme donnée. L’entreprise 1 vend au prix $${a} - q_{1} - q_{2}$ et maximise donc son profit $(${a} - q_{1} - q_{2} - ${c1})\\,q_{1}$, fonction du second degré en $q_{1}$, concave. Sa dérivée, $${a - c1} - 2q_{1} - q_{2}$, s’annule pour la meilleure réponse de l’entreprise 1 ; le même calcul donne celle de l’entreprise 2 :</p>`
      + formule(`q_{1} = \\frac{${a - c1} - q_{2}}{2}, \\qquad q_{2} = \\frac{${a - c2} - q_{1}}{2}`)
      + `<p>L’équilibre de Cournot est le point où chaque entreprise joue sa meilleure réponse à la quantité de l’autre. Pour résoudre le système, remplaçons $q_{2}$ par son expression dans la première équation : $2q_{1} = ${a - c1} - \\frac{${a - c2} - q_{1}}{2}$, soit, en multipliant par 2, $4q_{1} = ${2 * (a - c1)} - ${a - c2} + q_{1}$, d’où $3q_{1} = ${2 * (a - c1) - (a - c2)}$. On obtient ainsi $q_{1}^{C} = \\frac{${a} - 2\\times ${c1} + ${c2}}{3} = ${texN(q1, 2)}$ et $q_{2}^{C} = \\frac{${a} - 2\\times ${c2} + ${c1}}{3} = ${texN(q2, 2)}$. Le prix vaut $P^{C} = ${texN(P, 2)}$, et les profits $\\pi_{1}^{C} = ${texN(pi1, 2)}$ et $\\pi_{2}^{C} = ${texN(pi2, 2)}$.${c1 < c2 ? ' L’entreprise la plus efficace produit davantage et gagne plus : sa part de marché reflète son avantage de coût.' : ''}</p>`));
    const s1 = (a - 2 * c1 + c2) / 2, s2 = (a - c2 - s1) / 2, SQ = s1 + s2, SP = a - SQ, spi1 = (SP - c1) * s1, spi2 = (SP - c2) * s2;
    S.push(boite('2. L’équilibre de Stackelberg',
      `<p>Par induction à rebours, l’entreprise 2 répond à $q_{1}$ par $q_{2} = \\frac{${a - c2} - q_{1}}{2}$. L’entreprise 1 l’anticipe et maximise :</p>`
      + formule(`\\left(${a} - q_{1} - \\frac{${a - c2} - q_{1}}{2} - ${c1}\\right)q_{1} = \\frac{(${a + c2 - 2 * c1} - q_{1})\\,q_{1}}{2}`)
      + `<p>Cette fonction du second degré est maximale lorsque sa dérivée, $\\frac{${a + c2 - 2 * c1} - 2q_{1}}{2}$, s’annule, c’est-à-dire pour $q_{1}^{S} = ${texN(s1, 2)}$. La meilleure réponse de l’entreprise 2 donne alors $q_{2}^{S} = \\frac{${a - c2} - ${texN(s1, 2)}}{2} = ${texN(s2, 2)}$.</p>`
      + `<p>Le prix vaut $P^{S} = ${texN(SP, 2)}$, et les profits ${numN(spi1, 2)} pour le meneur et ${numN(spi2, 2)} pour le suiveur, contre ${numN(pi1, 2)} et ${numN(pi2, 2)} en Cournot. En s’engageant sur une production plus élevée, le meneur contraint le suiveur à réduire la sienne : les quantités sont des substituts stratégiques.</p>`));
    const Qm = (a - c1) / 2, Pm = a - Qm, pim = (Pm - c1) * Qm;
    S.push(boite('3. Le cartel',
      `<p>Le cartel maximise $(P - ${c1})\\,q_{1} + (P - ${c2})\\,q_{2}$. ${c1 < c2 ? `Comme l’entreprise 1 produit moins cher, toute unité produite par l’entreprise 2 coûterait ${c2 - c1} de plus au cartel : la production est confiée à l’entreprise 1 seule, comme un monopole de coût ${c1}.` : 'Les coûts étant égaux, seule compte la production totale, que l’on peut partager à parts égales.'}</p>`
      + `<p>Le cartel se comporte comme un monopole de coût marginal ${c1} : il maximise $(${a} - Q - ${c1})\\,Q$, dont la dérivée, $${a - c1} - 2Q$, s’annule pour la moitié de $${a - c1}$ :</p>`
      + formule(`Q^{m} = \\frac{${a} - ${c1}}{2} = ${texN(Qm, 2)}, \\qquad P^{m} = ${a} - ${texN(Qm, 2)} = ${texN(Pm, 2)}, \\qquad \\Pi^{m} = (${texN(Pm, 2)} - ${c1})\\times ${texN(Qm, 2)} = ${texN(pim, 2)}`)
      + `<p>Le profit joint dépasse la somme des profits de Cournot (${numN(pi1 + pi2, 2)}). ${c1 < c2 ? `L’accord n’est accepté par l’entreprise 2 que si elle reçoit au moins son profit de Cournot, ${numN(pi2, 2)}, par un transfert ou des quotas : un tel arrangement est difficile à mettre en œuvre et à dissimuler, ce qui limite la collusion entre entreprises de coûts différents.` : `Chaque entreprise reçoit ${numN(pim / 2, 2)}, contre ${numN(pi1, 2)} en Cournot ; mais chacune a intérêt à produire davantage si l’autre respecte le quota, ce qui rend l’accord instable sans répétition du jeu.`}</p>`));
    const scC = Q * Q / 2, scS = SQ * SQ / 2, scM = Qm * Qm / 2;
    const ligne = (nm, x, y, z) => [nm, numN(x, 2), numN(y, 2), numN(z, 2)];
    S.push(boite('4. Le classement',
      `<p>La demande inverse ayant une pente égale à 1, le surplus des consommateurs est l’aire du triangle situé sous la demande et au-dessus du prix, de base $Q$ et de hauteur $${a} - P = Q$ : il vaut $\\frac{Q^2}{2}$. Le surplus total est la somme de ce surplus et des profits.</p>`
      + tab(['', 'Cartel', 'Cournot', 'Stackelberg'], [ligne('Production totale', Qm, Q, SQ), ligne('Prix', Pm, P, SP), ligne('Surplus des consommateurs', scM, scC, scS), ligne('Profits', pim, pi1 + pi2, spi1 + spi2), ligne('Surplus total', scM + pim, scC + pi1 + pi2, scS + spi1 + spi2)])
      + `<p>Le prix est le plus élevé avec le cartel et le plus faible avec Stackelberg, où la production totale est la plus forte ; les consommateurs classent les situations dans le même ordre. ${(scS + spi1 + spi2) >= (scC + pi1 + pi2) ? 'Le surplus total est aussi le plus élevé avec Stackelberg.' : 'Le surplus total n’est pourtant pas le plus élevé avec Stackelberg : la production y est davantage confiée à l’entreprise la moins efficace.'}</p>`));
    if (niv === '2') {
      const qn = (a - c1) / (n + 1), Pn = a - n * qn, L = (Pn - c1) / Pn, eps = Pn / (n * qn), H = 1 / n;
      S.push(boite(`5. L’oligopole à ${n} entreprises`,
        `<p>Avec ${n} entreprises identiques, chacune produit $\\frac{${a} - ${c1}}{${n + 1}} = ${texN(qn, 2)}$ et le prix vaut $P = ${c1} + \\frac{${a - c1}}{${n + 1}} = ${texN(Pn, 2)}$. L’indice de Lerner vaut $\\frac{P - c}{P} = ${texN(L, 3)}$. Les parts de marché étant égales, l’indice de Herfindahl-Hirschman vaut $H = ${n}\\times\\left(\\frac{1}{${n}}\\right)^{2} = ${texN(H, 3)}$, soit ${numN(10000 * H, 0)} sur l’échelle de 0 à 10 000. L’élasticité de la demande au point d’équilibre vaut $|\\varepsilon| = \\frac{P}{Q} = ${texN(eps, 3)}$, et l’on vérifie :</p>`
        + formule(`\\frac{P - c}{P} = \\frac{H}{|\\varepsilon|} = \\frac{${texN(H, 3)}}{${texN(eps, 3)}} = ${texN(H / eps, 3)}`)
        + methode('<p>Dans le modèle de Cournot, le pouvoir de marché moyen d’un secteur est proportionnel à l’indice de Herfindahl-Hirschman : c’est le fondement théorique de l’usage de cet indice par les autorités de concurrence pour apprécier les concentrations.</p>')));
    }
    S.push(plusLoin('<p>Kreps et Scheinkman (1983) montrent qu’un jeu où les entreprises choisissent d’abord leurs capacités, puis se font concurrence en prix, conduit au résultat de Cournot : les quantités se comprennent alors comme des capacités, ce qui réconcilie les modèles de Cournot et de Bertrand.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

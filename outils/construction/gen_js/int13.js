/* Générateur int13 : le paradoxe de Todaro (modèle de Harris et Todaro) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = { wa: randInt(4, 10) * 10, wu: randInt(10, 25) * 10, Lm: pick([1, 1.5, 2, 2.5, 3, 4]), dL: pick([0.2, 0.3, 0.4, 0.5]), dwa: randInt(1, 3) * 5 };
      d.wa2 = d.wa + d.dwa;
      ok = d.wu >= 1.6 * d.wa && d.wu > 1.2 * d.wa2 && Math.abs(arr(d.Lm * d.wu / d.wa, 3) - d.Lm * d.wu / d.wa) < 1e-9 && Math.abs(arr(d.Lm * d.wu / d.wa2, 3) - d.Lm * d.wu / d.wa2) < 1e-9;
    }
    const k = d.wu / d.wa, Lu = d.Lm * k, U = Lu - d.Lm, tx = 100 * U / Lu;
    const Lm2 = d.Lm + d.dL, Lu2 = Lm2 * k, U2 = Lu2 - Lm2;
    const Lu3 = d.Lm * d.wu / d.wa2, U3 = Lu3 - d.Lm, tx3 = 100 * U3 / Lu3;
    const contexte = `Dans une économie en développement, le revenu rural est de ${d.wa} et le salaire urbain du secteur moderne, fixé au-dessus du niveau d’équilibre, de ${d.wu}. Le secteur moderne emploie ${numN(d.Lm, 1)} million${d.Lm >= 2 ? 's' : ''} de personnes. Les emplois modernes sont attribués au hasard parmi les citadins, et un migrant compare le revenu rural au revenu urbain espéré, égal au salaire urbain multiplié par la probabilité d’obtenir un emploi.`;
    const questions = [
      'Calculer la population urbaine et le chômage urbain d’équilibre, ainsi que le taux de chômage urbain.',
      `Le gouvernement crée ${numN(1000 * d.dL, 0)} 000 emplois publics urbains au même salaire. Calculer les nouvelles valeurs.`,
      `Le gouvernement subventionne plutôt l’agriculture, ce qui porte le revenu rural à ${d.wa2}. Calculer le chômage urbain et comparer les deux politiques.`
    ];
    const S = [];
    S.push(boite('1. L’équilibre migratoire',
      `<p>Notons $L_u$ la population urbaine, qui comprend les $L_m$ titulaires d’un emploi moderne et les chômeurs. Les emplois étant attribués au hasard parmi les citadins, un migrant obtient un emploi avec la probabilité $\\frac{L_m}{L_u}$, et son revenu urbain espéré vaut $\\frac{L_m}{L_u}\\,w_u$. Tant que ce revenu espéré dépasse le revenu rural, des ruraux migrent, ce qui gonfle $L_u$ et réduit la probabilité d’emploi. La migration s’arrête lorsque les deux revenus sont égaux :</p>`
      + formule(`\\frac{L_m}{L_u}\\,w_u = w_a\\qquad\\text{d’où}\\qquad L_u = L_m\\,\\frac{w_u}{w_a} = ${texN(d.Lm, 1)}\\times\\frac{${d.wu}}{${d.wa}} = ${texN(Lu, 3)}~\\text{millions}`)
      + `<p>en multipliant les deux membres par $\\frac{L_u}{w_a}$. Le chômage urbain est la différence entre la population urbaine et l’emploi moderne, $U = L_u - L_m = ${texN(Lu, 3)} - ${texN(d.Lm, 1)} = ${texN(U, 3)}$ millions, soit un taux de chômage urbain de $\\frac{${texN(U, 3)}}{${texN(Lu, 3)}}=${texN(tx, 1)}~\\%$. On vérifie que le revenu espéré, $\\frac{${texN(d.Lm, 1)}}{${texN(Lu, 3)}}\\times ${d.wu} = ${d.wa}$, égale bien le revenu rural : le chômage urbain est le prix d’équilibre de la loterie des emplois modernes.</p>`));
    S.push(boite('2. Créer des emplois urbains',
      `<p>D’après la question précédente, la population urbaine d’équilibre est proportionnelle à l’emploi moderne, avec le coefficient $\\frac{w_u}{w_a} = ${texN(k, 3)}$. L’emploi moderne passant à ${numN(Lm2, 1)} millions, la population urbaine devient $${texN(Lm2, 1)}\\times ${texN(k, 3)} = ${texN(Lu2, 3)}$ millions, et le chômage $${texN(Lu2, 3)} - ${texN(Lm2, 1)} = ${texN(U2, 3)}$ millions.</p>`
      + `<p>Le chômage <b>augmente</b> donc de ${numN(1000 * (U2 - U), 0)} 000 personnes, alors que ${numN(1000 * d.dL, 0)} 000 emplois ont été créés : chaque emploi créé attire ${numN(k, 3)} migrants, puisqu’il relève la probabilité de trouver un emploi en ville et donc le revenu espéré. Le taux de chômage, lui, ne change pas : il vaut $\\frac{U}{L_u}=1-\\frac{L_m}{L_u}=1-\\frac{w_a}{w_u}$, qui ne dépend que du rapport des revenus, soit toujours ${pc(tx, 1)}. C’est le paradoxe de Todaro.</p>`));
    S.push(boite('3. Soutenir le revenu rural',
      `<p>Avec un revenu rural de ${d.wa2}, l’emploi moderne restant de ${numN(d.Lm, 1)} million${d.Lm >= 2 ? 's' : ''}, la même condition d’équilibre donne :</p>`
      + formule(`L_u = ${texN(d.Lm, 1)}\\times\\frac{${d.wu}}{${d.wa2}} = ${texN(Lu3, 3)}~\\text{millions},\\qquad U = ${texN(Lu3, 3)} - ${texN(d.Lm, 1)} = ${texN(U3, 3)}~\\text{millions}`)
      + `<p>soit un taux de chômage de ${pc(tx3, 1)}. En relevant le revenu rural, la politique agricole réduit l’attrait de la ville : le chômage urbain baisse de ${numN(1000 * (U - U3), 0)} 000 personnes, alors que la création d’emplois urbains l’accroît. C’est l’enseignement de Harris et Todaro (1970) : dans ce modèle, le soutien au revenu rural réduit le chômage urbain, tandis que la création d’emplois en ville, en attirant de nouveaux migrants, l’augmente.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

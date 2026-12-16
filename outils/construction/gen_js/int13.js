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
      `<p>À l’équilibre, la migration s’arrête lorsque le revenu urbain espéré égale le revenu rural : $\\frac{L_m}{L_u}\\,w_u = w_a$, d’où la population urbaine :</p>`
      + formule(`L_u = L_m\\,\\frac{w_u}{w_a} = ${texN(d.Lm, 1)}\\times\\frac{${d.wu}}{${d.wa}} = ${texN(Lu, 3)}~\\text{millions}`)
      + `<p>dont $U = L_u - L_m = ${texN(U, 3)}$ millions de chômeurs, soit un taux de chômage urbain de ${pc(tx, 1)}. On vérifie que le revenu espéré, $\\frac{${texN(d.Lm, 1)}}{${texN(Lu, 3)}}\\times ${d.wu} = ${d.wa}$, égale bien le revenu rural : le chômage urbain est le prix d’équilibre de la loterie des emplois modernes.</p>`));
    S.push(boite('2. Créer des emplois urbains',
      `<p>L’emploi moderne passe à ${numN(Lm2, 1)} millions, la population urbaine à $${texN(Lm2, 1)}\\times ${texN(k, 3)} = ${texN(Lu2, 3)}$ millions et le chômage à ${numN(U2, 3)} millions : il <b>augmente</b> de ${numN(1000 * (U2 - U), 0)} 000, alors que ${numN(1000 * d.dL, 0)} 000 emplois ont été créés. Chaque emploi créé attire $\\frac{w_u}{w_a} = ${texN(k, 3)}$ migrants. Le taux de chômage reste de ${pc(tx, 1)}, puisqu’il ne dépend que du rapport des revenus, $1 - \\frac{w_a}{w_u}$. C’est le paradoxe de Todaro.</p>`));
    S.push(boite('3. Soutenir le revenu rural',
      `<p>Avec $w_a = ${d.wa2}$, la population urbaine vaut $${texN(d.Lm, 1)}\\times\\frac{${d.wu}}{${d.wa2}} = ${texN(Lu3, 3)}$ millions et le chômage ${numN(U3, 3)} millions, soit un taux de ${pc(tx3, 1)}. La politique agricole réduit le chômage urbain de ${numN(1000 * (U - U3), 0)} 000 personnes, alors que la création d’emplois urbains l’accroît : c’est l’enseignement de Harris et Todaro (1970). Le développement rural, l’accès aux services publics dans les campagnes et la modération des écarts de salaires entre villes et campagnes sont des instruments plus efficaces contre le chômage urbain que la création d’emplois en ville.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur com7 : taux de droit moyen pondéré et effets de substitution */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = {};
      d.A = randInt(30, 50); d.B = randInt(20, 40); d.C = 100 - d.A - d.B;
      d.t0 = pick([2, 3, 4, 5]); d.tA = pick([20, 25, 30, 35, 40]); d.tB = pick([10, 12, 15, 20]);
      d.A1 = Math.round(d.A * rnd(0.35, 0.65)); d.B1 = Math.round(d.B * rnd(0.75, 0.95));
      d.perte = randInt(3, 9);
      d.C1 = d.C + (d.A - d.A1) + (d.B - d.B1) - d.perte;
      ok = d.C >= 10 && d.tB < d.tA && d.C1 > d.C && d.A1 < d.A;
    }
    const tot1 = d.A1 + d.B1 + d.C1;
    const moy = (d.tA * d.A + d.tB * d.B + d.t0 * d.C) / 100;
    const R = (d.tA * d.A1 + d.tB * d.B1 + d.t0 * d.C1) / 100, teff = 100 * R / tot1;
    const contexte = `Un pays importe chaque année 100 milliards de dollars de biens : ${d.A} depuis un partenaire $A$, ${d.B} depuis un partenaire $B$ et ${d.C} depuis un partenaire $C$. Le droit de douane est uniformément de ${d.t0} %. Le gouvernement porte le droit à ${d.tA} % sur les produits de $A$, à ${d.tB} % sur ceux de $B$, et le laisse à ${d.t0} % sur ceux de $C$.`;
    const questions = [
      'Calculer le taux de droit moyen pondéré par les importations avant et après la réforme, à importations inchangées.',
      `Les importateurs se détournent des partenaires les plus taxés : les importations depuis $A$ tombent à ${d.A1} milliards, celles depuis $B$ à ${d.B1} milliards, et celles depuis $C$ montent à ${d.C1} milliards. Calculer les recettes douanières et le taux effectif moyen.`,
      'Pourquoi le taux effectif mesuré après substitution sous-estime-t-il le coût de la protection pour le pays ?'
    ];
    const S = [];
    S.push(boite('1. Le taux moyen à importations inchangées',
      `<p>Le taux moyen pondéré par les importations est la moyenne des taux de droit, chacun étant affecté d’un poids égal à la part du partenaire dans les importations. Avant la réforme, le droit est uniforme : quelle que soit la pondération, le taux moyen vaut ${pc(d.t0, 0)}. Après la réforme, à importations inchangées, les parts de $A$, $B$ et $C$ valent $\\frac{${d.A}}{100}$, $\\frac{${d.B}}{100}$ et $\\frac{${d.C}}{100}$, et le taux moyen vaut, les taux étant exprimés en fraction :</p>`
      + formule(`\\frac{${texN(d.tA / 100, 2)}\\times ${d.A} + ${texN(d.tB / 100, 2)}\\times ${d.B} + ${texN(d.t0 / 100, 2)}\\times ${d.C}}{100} = ${texN(moy, 2)}~\\%`)
      + `<p>C’est la hausse que mesurent les annonces, ou le droit « statutaire » moyen.</p>`));
    S.push(boite('2. Recettes et taux effectif après substitution',
      `<p>Sur chaque partenaire, la recette est le taux de droit multiplié par la valeur des importations : $${texN(d.tA / 100, 2)}\\times ${d.A1} = ${texN(d.tA / 100 * d.A1, 2)}$ milliards sur $A$, $${texN(d.tB / 100, 2)}\\times ${d.B1} = ${texN(d.tB / 100 * d.B1, 2)}$ sur $B$ et $${texN(d.t0 / 100, 2)}\\times ${d.C1} = ${texN(d.t0 / 100 * d.C1, 2)}$ sur $C$. Les recettes douanières valent donc ${numN(R, 2)} milliards de dollars, pour $${d.A1} + ${d.B1} + ${d.C1} = ${tot1}$ milliards d’importations. Le taux effectif rapporte les recettes aux importations, soit $\\frac{${texN(R, 2)}}{${tot1}} = ${texN(teff, 2)}~\\%$, inférieur de ${numN(moy - teff, 1)} point${moy - teff >= 2 ? 's' : ''} au taux calculé à importations inchangées.</p>`
      + methode(`<p>Gopinath et Neiman ont mesuré un écart de cette nature après les droits américains de 2025 : le taux effectivement acquitté, rapporté aux importations, est resté très inférieur au taux annoncé, comme le rappelle le cours (page « Ouverture et croissance : le bilan empirique »).</p>`)));
    S.push(boite('3. Un indicateur biaisé',
      `<p>Le taux effectif baisse parce que les importateurs se détournent des partenaires les plus taxés au profit de fournisseurs qui étaient auparavant moins compétitifs : ce détournement a un coût, des biens plus chers ou de moindre qualité, qui n’apparaît pas dans les recettes. Les ${d.perte} milliards d’importations disparues représentent en outre une perte de surplus. Le taux moyen pondéré par les importations est donc biaisé à la baisse : à la limite, un droit prohibitif, qui supprime les importations, ne rapporte rien et n’entre pas dans la moyenne, alors qu’il est le plus protecteur. C’est pourquoi on lui préfère des indicateurs pondérés par des parts fixes ou par les importations d’avant la réforme, ou des mesures fondées sur les élasticités, comme l’indice de restrictivité du commerce.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

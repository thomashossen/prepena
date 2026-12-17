/* Générateur int14 : évaluer un programme par tirage au sort */
const GEN = {
  construire: function (o) {
    const issue = o.issue === 'auto' ? pick(['sig', 'nonsig']) : (o.issue || 'sig');
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { n: pick([30, 40, 50, 60, 80, 100]), sd: pick([8, 10, 12, 15]), m0: randInt(40, 60), eff: randInt(1, 8) };
      d.m1 = d.m0 + d.eff;
      d.se = Math.sqrt(2 * d.sd * d.sd / d.n); d.z = d.eff / d.se;
      ok = issue === 'sig' ? d.z > 2.1 : (d.z < 1.85 && d.z > 0.3);
    }
    const prog = pick([['des manuels scolaires', 'écoles', 'le score moyen à un test standardisé', 'points'], ['des cours de soutien en petits groupes', 'écoles', 'le score moyen à un test de lecture', 'points'], ['des moustiquaires imprégnées', 'villages', 'le taux de présence scolaire', 'points de pourcentage'], ['un programme de vermifugation', 'écoles', 'le taux de présence scolaire', 'points de pourcentage']]);
    const ic = [d.eff - 1.96 * d.se, d.eff + 1.96 * d.se];
    const contexte = `Une organisation distribue ${prog[0]} dans ${d.n} ${prog[1]} tirées au sort parmi ${2 * d.n} ${prog[1]} éligibles. Un an plus tard, ${prog[2]} est de ${d.m1} ${prog[3]} dans les ${prog[1]} traitées et de ${d.m0} dans les ${prog[1]} témoins ; l’écart type entre les ${prog[1]} est de ${d.sd} dans chaque groupe.`;
    const questions = [
      'Estimer l’effet moyen du programme et son écart type, puis tester sa significativité au seuil de 5 % et donner un intervalle de confiance à 95 %.',
      `Pourquoi le tirage au sort permet-il d’interpréter cette différence comme un effet causal ? Que donnerait la comparaison avec des ${prog[1]} qui auraient choisi elles-mêmes de participer ?`,
      'Le gouvernement envisage de généraliser le programme à l’ensemble du pays. Quelles réserves faut-il formuler ?'
    ];
    const S = [];
    S.push(boite('1. Effet estimé et test',
      `<p>L’effet estimé est la différence des moyennes : $${d.m1} - ${d.m0} = ${d.eff}$ ${prog[3]}. Cette différence est une estimation, qui varierait avec un autre tirage au sort : il faut donc mesurer sa précision. La moyenne de $n$ observations indépendantes d’écart type $\\sigma$ a pour variance $\\frac{\\sigma^{2}}{n}$ ; chaque moyenne de groupe a donc pour variance $\\frac{${d.sd}^{2}}{${d.n}}$. Les deux échantillons étant indépendants, la variance de la différence est la somme des variances des deux moyennes, et son écart type, la racine carrée de cette somme. Le test rapporte ensuite l’effet estimé à cet écart type :</p>`
      + formule(`\\hat\\sigma = \\sqrt{\\frac{${d.sd}^2}{${d.n}} + \\frac{${d.sd}^2}{${d.n}}} = ${texN(d.se, 3)}, \\qquad z = \\frac{${d.eff}}{${texN(d.se, 3)}} = ${texN(d.z, 2)}`)
      + `<p>${d.z > 1.96 ? `Comme $${texN(d.z, 2)} > 1{,}96$, <b>l’effet est significatif au seuil de 5 %</b> : on rejette l’hypothèse d’un effet nul.` : `Comme $${texN(d.z, 2)} < 1{,}96$, <b>l’effet n’est pas significatif au seuil de 5 %</b> : on ne peut pas rejeter l’hypothèse d’un effet nul, ce qui ne prouve pas que le programme est inefficace, l’échantillon pouvant être trop petit pour détecter un effet de cette taille.`} Sous l’hypothèse d’un effet nul, $z$ suit approximativement une loi normale centrée réduite, qui ne dépasse 1,96 en valeur absolue qu’avec une probabilité de 5 % : c’est pourquoi on compare $z$ à 1,96. L’intervalle de confiance à 95 % s’obtient de la même façon, en retranchant et en ajoutant à l’effet estimé 1,96 fois son écart type, $1{,}96\\times ${texN(d.se, 3)} = ${texN(1.96 * d.se, 2)}$ : il vaut $[${texN(ic[0], 2)}\\,;\\,${texN(ic[1], 2)}]$.${d.z > 1.96 ? ' Il ne contient pas 0, ce qui traduit la significativité de l’effet.' : ' Il contient 0, ce qui traduit l’absence de significativité.'}</p>`
      + (d.z <= 1.96 ? methode(`<p>Pour détecter un effet de ${d.eff} ${prog[3]} avec une puissance de 80 % au seuil de 5 %, il faudrait environ $n = \\frac{2\\,(1{,}96 + 0{,}84)^2\\,\\sigma^2}{\\text{effet}^2} = ${texN(Math.ceil(2 * Math.pow(2.8, 2) * d.sd * d.sd / (d.eff * d.eff)), 0)}$ unités par groupe : le calcul de puissance doit précéder l’expérimentation.</p>`) : '')));
    S.push(boite('2. Pourquoi le tirage au sort',
      `<p>Le tirage au sort rend les deux groupes identiques en moyenne avant le programme, pour toutes les caractéristiques, observées ou non : la différence des résultats ne peut provenir que du programme, aux fluctuations d’échantillonnage près, que mesure le test. Des ${prog[1]} volontaires seraient sans doute mieux gérées ou plus motivées, et la comparaison mêlerait l’effet du programme à ces différences préexistantes : c’est un <b>biais de sélection</b>, qui conduirait probablement à surestimer l’effet. C’est la démarche des expérimentations aléatoires promues par Banerjee, Duflo et Kremer, prix Nobel 2019.</p>`));
    S.push(boite('3. Les limites de la généralisation',
      `<p>L’effet peut différer dans d’autres régions ou d’autres populations : c’est la question de la <b>validité externe</b>, soulignée par Deaton (2010). La généralisation peut aussi modifier le contexte, par des effets d’équilibre général : les ${prog[0]} peuvent n’être utiles qu’avec des enseignants formés, leur prix peut monter, l’effet peut provenir en partie de la comparaison avec les autres unités. Enfin, le coût, l’administration et la qualité de la mise en œuvre à grande échelle diffèrent souvent de ceux d’une expérimentation conduite par une organisation motivée : Bold et ses coauteurs (2018) ont montré au Kenya qu’un programme efficace lorsqu’il était mis en œuvre par une ONG perdait son effet lorsqu’il l’était par l’administration.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

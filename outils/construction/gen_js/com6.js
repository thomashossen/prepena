/* Générateur com6 : commerce en valeur brute et en valeur ajoutée */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 2000) {
      d = { P: randInt(15, 50) * 10 };
      d.jp = Math.round(d.P * rnd(0.2, 0.35)); d.kr = Math.round(d.P * rnd(0.15, 0.25)); d.de = Math.round(d.P * rnd(0.08, 0.18));
      d.us = Math.round(d.P * rnd(0.08, 0.15)); d.au = Math.round(d.P * rnd(0.1, 0.2));
      d.cn = d.P - d.jp - d.kr - d.de - d.us - d.au;
      ok = d.cn >= Math.max(3, 0.02 * d.P) && d.cn <= 0.12 * d.P;
    }
    const N = pick([1, 2, 5, 10, 20]);
    const prod = pick(['Un téléphone', 'Une tablette', 'Un ordinateur portable', 'Une console de jeu']);
    const contexte = `${prod} est assemblé${prod.startsWith('Une') ? 'e' : ''} en Chine et exporté${prod.startsWith('Une') ? 'e' : ''} vers les États-Unis au prix de ${numN(d.P, 0)} dollars. Ses composants proviennent du Japon (${d.jp} dollars), de Corée du Sud (${d.kr} dollars), d’Allemagne (${d.de} dollars), des États-Unis (${d.us} dollars) et d’autres pays (${d.au} dollars) ; le reste correspond à la valeur ajoutée de l’assemblage en Chine.`;
    const questions = [
      'Calculer la valeur ajoutée chinoise et sa part dans le prix.',
      `Les États-Unis importent ${N} million${N > 1 ? 's' : ''} d’unités. Calculer le déficit bilatéral américain vis-à-vis de la Chine qui en résulte, mesuré en valeur brute puis en valeur ajoutée, et la répartition du déficit en valeur ajoutée entre les pays.`,
      'Que devient le déficit commercial total des États-Unis selon la mesure retenue ? Conclure.'
    ];
    const S = [];
    S.push(boite('1. La valeur ajoutée chinoise',
      `<p>La valeur ajoutée d’un producteur est la valeur de ce qu’il vend, diminuée de la valeur des biens intermédiaires qu’il achète. L’assembleur chinois vend le produit ${numN(d.P, 0)} dollars et achète des composants pour $${d.jp} + ${d.kr} + ${d.de} + ${d.us} + ${d.au} = ${d.P - d.cn}$ dollars. Sa valeur ajoutée vaut donc $${d.P} - ${d.P - d.cn} = ${d.cn}$ dollars, soit $\\frac{${d.cn}}{${d.P}}$, c’est-à-dire ${pc(100 * d.cn / d.P, 1)} du prix. La Chine ne réalise qu’une étape, l’assemblage, d’une chaîne de valeur qui traverse plusieurs pays.</p>`));
    S.push(boite('2. Déficits bilatéraux en valeur brute et en valeur ajoutée',
      `<p>En valeur brute, les statistiques douanières attribuent tout le prix au pays d’expédition : le déficit bilatéral vis-à-vis de la Chine est le nombre d’unités importées multiplié par leur prix, soit $${N}\\ \\text{million${N > 1 ? 's' : ''}}\\times ${d.P}\\ \\text{dollars} = ${texN(N * d.P, 0)}$ millions de dollars. En valeur ajoutée, chaque pays est crédité de la valeur qu’il a produite : le déficit vis-à-vis de chaque pays est le nombre d’unités importées multiplié par la valeur que ce pays incorpore dans chaque unité, par exemple $${N}\\times ${d.jp} = ${texN(N * d.jp, 0)}$ millions de dollars pour le Japon :</p>`
      + tab(['Pays', 'Déficit américain en valeur ajoutée (millions de dollars)'], [['Chine', numN(N * d.cn, 0)], ['Japon', numN(N * d.jp, 0)], ['Corée du Sud', numN(N * d.kr, 0)], ['Allemagne', numN(N * d.de, 0)], ['Autres pays', numN(N * d.au, 0)]], 'Répartition du déficit en valeur ajoutée')
      + `<p>Les ${numN(N * d.us, 0)} millions de dollars de composants américains, exportés puis réimportés, ne constituent pas un déficit : ils correspondent à de la valeur ajoutée américaine.</p>`));
    S.push(boite('3. Le déficit total',
      `<p>En valeur brute, les États-Unis importent ${numN(N * d.P, 0)} millions de dollars de produits assemblés et exportent ${numN(N * d.us, 0)} millions de dollars de composants : leur déficit total vaut $${texN(N * d.P, 0)} - ${texN(N * d.us, 0)} = ${texN(N * (d.P - d.us), 0)}$ millions de dollars. En valeur ajoutée, le déficit total est la somme des déficits envers chaque pays, $${texN(N * d.cn, 0)} + ${texN(N * d.jp, 0)} + ${texN(N * d.kr, 0)} + ${texN(N * d.de, 0)} + ${texN(N * d.au, 0)}$, qui vaut aussi ${numN(N * (d.P - d.us), 0)} millions de dollars, puisque la somme des valeurs ajoutées étrangères est le prix diminué de la part américaine. Le déficit total est donc le même dans les deux cas : la mesure en valeur ajoutée ne change pas le solde global, mais sa répartition entre partenaires. Le déficit vis-à-vis de la Chine est ${numN(d.P / d.cn, 0)} fois plus élevé en valeur brute qu’en valeur ajoutée. Les déficits bilatéraux bruts sont donc un mauvais guide pour la politique commerciale : un droit de douane sur les produits assemblés en Chine frappe surtout la valeur ajoutée d’autres pays, y compris celle du pays qui l’impose.</p>`
      + methode(`<p>Xing et Detert (2010) ont appliqué ce raisonnement à l’iPhone : la valeur ajoutée chinoise représentait 6,50 dollars sur un prix de fabrication de 178,96 dollars, soit 3,6 %.</p>`)));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

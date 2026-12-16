/* Générateur com5 : mesurer l'ouverture (taux d'ouverture, valeur ajoutée exportée, croissance relative des échanges) */
const GEN = {
  construire: function (o) {
    const Y = randInt(8, 40) * 100;
    const X = Math.round(Y * rnd(0.2, 0.65) / 10) * 10;
    const M = Math.round(X * rnd(0.85, 1.15) / 10) * 10;
    const CI = Math.round(X * rnd(0.15, 0.45) / 10) * 10;
    const n = pick([15, 20, 23, 25, 30]);
    const r0 = arr(rnd(8, 20), 1), r1 = arr(r0 * rnd(1.3, 2.1), 1);
    const pays = pick(['la Lusitanie', 'la Bétique', 'l’Armorique', 'la Rhétie']);
    const ouv = 100 * (X + M) / (2 * Y), rx = 100 * X / Y, va = X - CI, rva = 100 * va / Y;
    const fac = r1 / r0, g = 100 * (Math.pow(fac, 1 / n) - 1);
    const contexte = `Le PIB de ${pays} s’élève à ${numN(Y, 0)} milliards d’euros. Le pays exporte pour ${numN(X, 0)} milliards d’euros de biens et de services, dont la fabrication a nécessité ${numN(CI, 0)} milliards d’euros de consommations intermédiaires importées, et il importe pour ${numN(M, 0)} milliards d’euros.`;
    const questions = [
      'Calculer le taux d’ouverture au sens de l’INSEE et le ratio des exportations au PIB.',
      'Calculer la valeur ajoutée intérieure contenue dans les exportations et la rapporter au PIB. Commenter l’écart avec le ratio précédent.',
      `Le ratio des exportations au PIB du pays est passé de ${numN(r0, 1)} % à ${numN(r1, 1)} % en ${n} ans. Calculer le taux de croissance annuel moyen de ce ratio, et en déduire de combien la croissance annuelle des exportations a dépassé celle du PIB.`
    ];
    const S = [];
    S.push(boite('1. Taux d’ouverture et ratio des exportations',
      `<p>Le taux d’ouverture au sens de l’INSEE rapporte la moyenne des exportations et des importations au PIB :</p>`
      + formule(`\\frac{X+M}{2\\,Y} = \\frac{${texN(X, 0)} + ${texN(M, 0)}}{2\\times ${texN(Y, 0)}} = ${texN(ouv, 1)}~\\%`)
      + `<p>Le ratio des exportations au PIB vaut $\\frac{${texN(X, 0)}}{${texN(Y, 0)}} = ${texN(rx, 1)}~\\%$. Ces deux indicateurs rapportent des flux bruts, qui comptent la valeur des intrants, à une valeur ajoutée, le PIB : ils peuvent dépasser 100 % dans les petites économies très insérées dans les échanges, comme le Luxembourg ou Singapour.</p>`));
    S.push(boite('2. La valeur ajoutée exportée',
      `<p>La valeur ajoutée intérieure exportée est la valeur des exportations diminuée des intrants importés qu’elles incorporent : $${texN(X, 0)} - ${texN(CI, 0)} = ${texN(va, 0)}$ milliards d’euros, soit ${pc(rva, 1)} du PIB. Le ratio brut surestime donc de ${pc(100 * (rx / rva - 1), 0)} la part de la production nationale destinée à l’étranger, parce qu’il compte la valeur des intrants importés puis réexportés : plus un pays est inséré dans des chaînes de valeur, plus l’écart est grand. C’est l’objet des bases de données en valeur ajoutée, comme TiVA de l’OCDE.</p>`));
    S.push(boite('3. Croissance du ratio et croissance relative des échanges',
      `<p>Le ratio a été multiplié par $\\frac{${texN(r1, 1)}}{${texN(r0, 1)}} = ${texN(fac, 3)}$ en ${n} ans, soit un taux de croissance annuel moyen de :</p>`
      + formule(`g = ${texN(fac, 3)}^{1/${n}} - 1 = ${texN(g, 2)}~\\%`)
      + `<p>Le ratio étant le quotient des exportations par le PIB, $1+g = \\frac{1+g_X}{1+g_Y}$, et son taux de croissance est approximativement la différence entre les taux de croissance des deux grandeurs : les exportations ont crû chaque année d’environ ${numN(g, 1)} point${g >= 2 ? 's' : ''} de plus que le PIB. C’est ainsi que l’on mesure l’« hypermondialisation » : de 1950 à 1973, d’après Maddison, la part des exportations dans le PIB mondial est passée de 5,5 % à 10,5 %.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

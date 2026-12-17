/* Générateur com8 : indice de Grubel et Lloyd */
const GEN = {
  construire: function (o) {
    const noms = pick([['automobiles', 'produits agricoles', 'aéronautique'], ['produits pharmaceutiques', 'textile', 'machines-outils'], ['vins et spiritueux', 'électronique', 'chimie'], ['cosmétiques', 'acier', 'matériel ferroviaire']]);
    let br, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      br = noms.map(n => ({ n: n, X: randInt(5, 90), M: randInt(5, 90) }));
      br.forEach(b => { b.T = b.X + b.M; b.gl = 1 - Math.abs(b.X - b.M) / b.T; });
      const gls = br.map(b => b.gl);
      ok = Math.max(...gls) > 0.8 && Math.min(...gls) < 0.5 && br.every(b => b.X !== b.M);
    }
    const T = br.reduce((s, b) => s + b.T, 0), D = br.reduce((s, b) => s + Math.abs(b.X - b.M), 0), agg = 1 - D / T;
    const haut = br.reduce((a, b) => b.gl > a.gl ? b : a);
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const contexte = `Les échanges d’un pays avec le reste du monde dans trois branches sont les suivants (en milliards d’euros) : ${br.map(b => `${b.n}, exportations ${b.X} et importations ${b.M}`).join(' ; ')}.`;
    const questions = [
      'Calculer l’indice de Grubel et Lloyd de chaque branche.',
      'Calculer l’indice agrégé pondéré par le commerce de chaque branche.',
      `Une désagrégation plus fine de la branche « ${haut.n} » montre que le pays exporte des produits haut de gamme et importe des produits d’entrée de gamme. Comment interpréter ce commerce ?`
    ];
    const S = [];
    S.push(boite('1. Indices par branche',
      `<p>L’indice de Grubel et Lloyd d’une branche vaut $GL_i = 1 - \\frac{|X_i - M_i|}{X_i + M_i}$ : il est nul si le commerce est entièrement interbranche (le pays exporte ou importe seulement) et égal à 1 si les exportations égalent les importations.</p>`
      + tab(['Branche', 'Exportations', 'Importations', 'Indice'], br.map(b => [cap(b.n), String(b.X), String(b.M), `$1 - \\frac{${Math.abs(b.X - b.M)}}{${b.T}} = ${texN(b.gl, 3)}$`]), 'Indices de Grubel et Lloyd')));
    S.push(boite('2. Indice agrégé',
      `<p>L’indice agrégé est la moyenne des indices de branche, chacun pondéré par la part de la branche dans le commerce total, $\\frac{X_i+M_i}{\\sum_j(X_j+M_j)}$. En remplaçant $GL_i$ par son expression, le facteur $X_i+M_i$ se simplifie dans chaque terme, et la somme des poids valant 1, il vient :</p>`
      + formule(`GL=\\sum_i\\frac{X_i+M_i}{\\sum_j(X_j+M_j)}\\left(1-\\frac{|X_i-M_i|}{X_i+M_i}\\right)=1-\\frac{\\sum_i|X_i-M_i|}{\\sum_i(X_i+M_i)}`)
      + `<p>Avec les données de l’exercice :</p>`
      + formule(`GL = 1 - \\frac{\\sum_i |X_i - M_i|}{\\sum_i (X_i + M_i)} = 1 - \\frac{${D}}{${T}} = ${texN(agg, 3)}`)
      + `<p>${agg > 0.5 ? 'Plus de la moitié du commerce du pays est intra-branche, ce qui est typique des échanges entre pays développés de niveaux de revenu comparables.' : 'Moins de la moitié du commerce du pays est intra-branche : la spécialisation interbranche, fondée sur les avantages comparatifs, domine.'}</p>`));
    S.push(boite('3. Commerce intra-branche vertical',
      `<p>Dans une nomenclature fine, le commerce de la branche « ${haut.n} » (indice ${numN(haut.gl, 2)}) apparaît en partie comme interbranche : le pays exporte des produits de haute qualité et importe des produits d’entrée de gamme. Il s’agit de commerce intra-branche <b>vertical</b>, qui reflète une spécialisation par la qualité, liée aux dotations en capital humain et en technologie, plutôt que le goût pour la variété du modèle de Krugman (commerce intra-branche <b>horizontal</b>). La valeur de l’indice dépend donc du niveau d’agrégation de la nomenclature : plus elle est grossière, plus l’indice est élevé.</p>`
      + methode(`<p>On distingue en pratique les deux formes de commerce intra-branche par l’écart des valeurs unitaires des exportations et des importations : un écart de plus de 15 % signale du commerce vertical, selon la convention de Fontagné et Freudenberg.</p>`)));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

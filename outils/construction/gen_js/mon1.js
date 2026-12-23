/* Générateur mon1 : règle de Taylor, taux réel et stabilisation */
const GEN = {
  construire: function (o) {
    const P = (x, k) => x < 0 ? '(' + texN(x, k) + ')' : texN(x, k);   // parenthèses autour d'un nombre négatif
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { r: pick([0, 0.5, 1, 1.5, 2]), pi: pick([1, 1.5, 2.5, 3, 4, 5, 6]), y: pick([-3, -2, -1, 1, 2]), i: pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), a: 0.5, be: 0.5, b: pick([0.5, 0.8, 1.2]), k: pick([0.2, 0.25, 0.3, 0.5]), dem: pick([-4, -3, -2, 2, 3, 4]), rec: pick([-8, -7, -6]), pir: pick([0, 0.5, 1]) };
      d.t = d.r + d.pi + d.a * (d.pi - 2) + d.be * d.y;
      d.tr = d.r + d.pir + d.a * (d.pir - 2) + d.be * d.rec;
      ok = d.t > 0.5 && Math.abs(d.t - d.i) >= 0.5 && d.tr < -0.5;
    }
    const n = x => numN(x, 2).replace('-', '−');
    const contexte = `La banque centrale d’une union monétaire vise une inflation de 2 %. L’inflation est de ${pc(d.pi, 1)}, l’écart de production de ${pc(d.y, 1).replace('-', '−')}, et le taux d’intérêt réel d’équilibre est estimé à ${pc(d.r, 1)}. Le taux directeur est de ${pc(d.i, 1)}. On compare cette politique à la règle de Taylor, $i = r^*+\\pi+\\alpha(\\pi-\\pi^*)+\\beta(y-y^*)$, avec $\\alpha = \\beta = 0{,}5$.`;
    const questions = [
      'Quel taux directeur la règle recommande-t-elle ? La politique actuelle est-elle trop accommodante ou trop restrictive au regard de la règle ?',
      'L’inflation augmente d’un point. De combien la règle relève-t-elle le taux nominal, et le taux réel ? Que se passerait-il si la banque centrale ne relevait le taux nominal que d’un demi-point ?',
      `L’écart de production dépend du taux réel et d’un choc de demande $d$ : $x = -${texN(d.b, 1)}\\,(i-\\pi-r^*)+d$. L’inflation suit $\\pi = 2+${texN(d.k, 2)}\\,x$. Calculer l’écart de production et l’inflation après un choc $d = ${texN(d.dem, 0)}$, d’abord si le taux réel reste égal à $r^*$, puis si la banque centrale applique la règle.`,
      `Une récession porte l’écart de production à ${num(d.rec).replace('-', '−')} % et l’inflation à ${pc(d.pir, 1)}. Quel taux la règle recommande-t-elle ? Que peut faire la banque centrale si le taux directeur ne peut pas descendre au-dessous de zéro ?`,
      'Quelles sont les limites de la règle comme guide de la politique monétaire ?'
    ];
    const s = [];
    s.push(boite('1. Le taux recommandé',
      `<p>On remplace chaque terme par sa valeur, en points de pourcentage :</p>`
      + formule(`i = ${texN(d.r, 1)}+${texN(d.pi, 1)}+0{,}5\\times(${texN(d.pi, 1)}-2)+0{,}5\\times ${P(d.y, 1)} = ${texN(d.t, 2)}\\ \\%`)
      + `<p>Le taux en vigueur, ${pc(d.i, 1)}, est ${d.i < d.t ? 'inférieur' : 'supérieur'} de ${numN(Math.abs(d.t - d.i), 2)} point${Math.abs(d.t - d.i) >= 2 ? 's' : ''} : la politique est ${d.i < d.t ? 'plus accommodante' : 'plus restrictive'} que ne le recommande la règle. Le taux réel actuel vaut $${texN(d.i, 1)}-${texN(d.pi, 1)} = ${texN(d.i - d.pi, 1)}\\ \\%$, à comparer au taux d’équilibre de ${pc(d.r, 1)}. ${(d.pi - 2) * d.y < 0 ? 'Les deux écarts appellent ici des réponses opposées : l’inflation ' + (d.pi > 2 ? 'pousse à relever le taux, la faiblesse de l’activité à le baisser' : 'pousse à baisser le taux, la vigueur de l’activité à le relever') + '.' : 'Les deux écarts vont dans le même sens, si bien que la recommandation est claire.'}</p>`));
    s.push(boite('2. Le principe de Taylor',
      `<p>L’inflation apparaît deux fois dans la règle : le taux nominal augmente de $1+\\alpha = 1{,}5$ point, donc le taux réel de $\\alpha = 0{,}5$ point. Emprunter devient plus coûteux, ce qui freine la demande et ramène l’inflation vers sa cible.</p>`
      + `<p>Si le taux nominal n’augmentait que d’un demi-point, le taux réel <i>baisserait</i> d’un demi-point : la politique soutiendrait la demande au moment où l’inflation augmente, et celle-ci s’emballerait. Le taux nominal doit donc réagir plus que proportionnellement à l’inflation : c’est le principe de Taylor.</p>`));
    const den = 1 + d.b * (0.5 * d.k + 0.5), xR = d.dem / den, piR = 2 + d.k * xR;
    s.push(boite('3. La stabilisation d’un choc de demande',
      `<p>Si le taux réel reste égal à $r^*$, le choc se transmet entièrement : $x = d = ${texN(d.dem, 0)}\\ \\%$ et $\\pi = 2+${texN(d.k, 2)}\\times ${P(d.dem, 0)} = ${texN(2 + d.k * d.dem, 2)}\\ \\%$.</p>`
      + `<p>Avec la règle, l’écart entre le taux réel et $r^*$ vaut $0{,}5(\\pi-2)+0{,}5x$, soit, puisque $\\pi-2 = ${texN(d.k, 2)}\\,x$, $${texN(0.5 * d.k + 0.5, 3)}\\,x$. En reportant dans la première équation :</p>`
      + formule(`x = -${texN(d.b, 1)}\\times ${texN(0.5 * d.k + 0.5, 3)}\\,x+d \\iff x = \\frac{${texN(d.dem, 0)}}{${texN(den, 3)}} \\approx ${texN(xR, 2)}\\ \\%`)
      + `<p>et l’inflation s’établit à ${pc(piR, 2)}. La règle absorbe ${pc(100 * (1 - 1 / den), 0)} du choc, sur l’activité comme sur l’inflation : face à un choc de demande, les deux objectifs ne s’opposent pas. Ce ne serait pas le cas face à un choc d’offre, par exemple une hausse du prix de l’énergie, qui augmente l’inflation et réduit l’activité.</p>`));
    s.push(boite('4. La borne inférieure',
      formule(`i = ${texN(d.r, 1)}+${texN(d.pir, 1)}+0{,}5\\times(${texN(d.pir - 2, 1)})+0{,}5\\times(${texN(d.rec, 0)}) = ${texN(d.tr, 2)}\\ \\%`)
      + `<p>Le taux recommandé est négatif. Avec un taux directeur nul, la politique reste trop restrictive de ${numN(-d.tr, 2)} point${-d.tr >= 2 ? 's' : ''}. Le taux ne peut guère descendre plus bas, car les agents préféreraient détenir des billets, qui rapportent zéro, plutôt que des dépôts à taux négatif. La banque centrale dispose alors d’autres instruments : acheter des titres à long terme pour abaisser les taux longs, s’engager à maintenir durablement ses taux bas, prêter aux banques à long terme, ou appliquer des taux légèrement négatifs aux réserves des banques, comme la Banque centrale européenne entre 2014 et 2022.</p>`));
    s.push(boite('5. Les limites de la règle',
      `<p>D’abord, l’écart de production et le taux d’équilibre ne s’observent pas : une erreur d’un point sur chacun déplace le taux recommandé de 0,5 et de 1 point. Ensuite, la règle ignore l’origine de l’inflation, alors qu’un choc d’offre temporaire ne justifie pas la même réponse qu’une surchauffe. Enfin, elle réagit à l’inflation présente, alors que la politique monétaire agit avec un délai de plusieurs trimestres et doit donc s’appuyer sur des prévisions. Elle reste un point de comparaison utile, et un moyen pour la banque centrale d’expliquer pourquoi elle s’en écarte.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

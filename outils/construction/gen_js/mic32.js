/* Générateur mic32 : équilibre général avec production, un facteur et deux biens */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { L: randInt(4, 20) * 100, al: pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75]), a: pick([2, 4, 5, 8]), b: pick([2, 3, 4, 5, 10]), h: pick([25, 50, 100]), t: pick([20, 25, 50]) };
      ok = d.a !== d.b && Math.abs(arr(d.al * d.L, 0) - d.al * d.L) < 1e-9;
    }
    const al = d.al, be = 1 - al, Lx = al * d.L, Ly = be * d.L, x = d.a * Lx, y = d.b * Ly, a2 = d.a * (1 + d.h / 100);
    const t = d.t / 100, den = 1 + t * be, xt = d.a * al * d.L / den, Lxt = xt / d.a, T = t * Lxt, R = d.L + T, yt = d.b * (d.L - Lxt);
    const perte = 100 * (1 - Math.exp(al * Math.log(xt / x) + be * Math.log(yt / y)));
    const contexte = `Dans une économie fermée, les ménages offrent ${num(d.L)} heures de travail et consomment deux biens, en quantités $x$ et $y$, avec l’utilité $U = ${texN(al, 2)}\\ln x+${texN(be, 2)}\\ln y$. Une heure de travail produit ${num(d.a)} unités du premier bien ou ${num(d.b)} unités du second. Les entreprises sont en concurrence parfaite. Le travail sert d’unité de compte : le salaire horaire vaut 1.`;
    const questions = [
      'Quels sont les prix d’équilibre des deux biens ? Pourquoi ne dépendent-ils pas de la demande ?',
      'Calculer les quantités consommées et l’emploi de chaque secteur.',
      'Vérifier que le marché du travail est équilibré. Pourquoi était-il inutile de le calculer ?',
      `La productivité du premier secteur augmente de ${pc(d.h, 0)}. Que deviennent les prix, les quantités, l’emploi et le pouvoir d’achat des salaires ?`,
      `La productivité est revenue à son niveau initial. L’État taxe le premier bien à ${pc(d.t, 0)} de son prix hors taxe et reverse la recette aux ménages, sous forme forfaitaire. Calculer le nouvel équilibre. Que manquerait une analyse limitée au marché du premier bien ?`
    ];
    const s = [];
    s.push(boite('1. Les prix',
      `<p>Avec des rendements constants et la concurrence, le prix de chaque bien est égal à son coût en travail : $p_x = \\frac{1}{${texN(d.a, 0)}} = ${texN(1 / d.a, 3)}$ et $p_y = \\frac{1}{${texN(d.b, 0)}} = ${texN(1 / d.b, 3)}$. À un prix supérieur, de nouvelles entreprises entreraient ; à un prix inférieur, aucune ne produirait. La demande ne détermine donc que les quantités : l’offre de chaque bien est horizontale, faute de facteur dont la rareté ferait monter le coût.</p>`));
    s.push(boite('2. Les quantités et l’emploi',
      `<p>Le revenu des ménages est leur salaire, soit ${num(d.L)}. Avec cette utilité de Cobb-Douglas, ils consacrent à chaque bien une part constante de leur revenu, ${pc(100 * al, 0)} et ${pc(100 * be, 0)} :</p>`
      + formule(`\\begin{aligned}x &= \\frac{${texN(al, 2)}\\times ${texN(d.L, 0)}}{p_x} = ${texN(x, 0)}\\\\[4pt] y &= \\frac{${texN(be, 2)}\\times ${texN(d.L, 0)}}{p_y} = ${texN(y, 0)}\\end{aligned}`)
      + `<p>Il faut pour cela ${num(Lx)} heures dans le premier secteur et ${num(Ly)} dans le second.</p>`));
    s.push(boite('3. La loi de Walras',
      `<p>La demande de travail est de $${texN(Lx, 0)}+${texN(Ly, 0)} = ${texN(d.L, 0)}$ heures, exactement l’offre. Ce n’est pas un hasard : les ménages dépensent tout leur revenu et les entreprises ne font pas de profit, donc la somme des demandes excédentaires en valeur est toujours nulle. Lorsque les marchés des deux biens sont équilibrés, le troisième l’est aussi. C’est également pourquoi l’on ne détermine que des prix relatifs, le salaire étant fixé à 1.</p>`));
    s.push(boite('4. Un progrès technique dans un seul secteur',
      `<p>Une heure produit désormais $${texN(d.a, 0)}\\times ${texN(1 + d.h / 100, 2)} = ${texN(a2, 2)}$ unités du premier bien, dont le prix tombe à $\\frac{1}{${texN(a2, 2)}}\\approx ${texN(1 / a2, 3)}$. La dépense consacrée à ce bien reste de ${num(Lx)}, donc la consommation passe de ${num(x)} à ${numN(Lx * a2, 0)}. L’autre bien n’est touché ni dans son prix ni dans sa quantité, et l’emploi ne se déplace pas, parce que la baisse du prix est exactement compensée par la hausse de la quantité.</p>`
      + `<p>Une heure de salaire achète ${pc(d.h, 0)} de plus du premier bien et autant du second : tous les salariés profitent du progrès, y compris ceux du secteur dont la productivité n’a pas changé. C’est ainsi que les coiffeurs gagnent aux progrès de l’industrie.</p>`));
    s.push(boite('5. Une taxe et sa redistribution',
      `<p>Le prix payé pour le premier bien devient $\\frac{${texN(1 + t, 2)}}{${texN(d.a, 0)}}\\approx ${texN((1 + t) / d.a, 3)}$. La recette vaut ${numN(t, 2)} fois les heures $\\ell$ employées dans ce secteur, et elle s’ajoute au revenu, qui vaut $R = ${texN(d.L, 0)}+${texN(t, 2)}\\,\\ell$. Les ménages consacrent toujours ${pc(100 * al, 0)} de leur revenu à ce bien, taxe comprise :</p>`
      + formule(`\\begin{aligned}${texN(1 + t, 2)}\\,\\ell &= ${texN(al, 2)}\\left(${texN(d.L, 0)}+${texN(t, 2)}\\,\\ell\\right)\\\\ \\ell &= \\frac{${texN(Lx, 0)}}{${texN(den, 4)}} \\approx ${texN(Lxt, 1)}\\end{aligned}`)
      + `<p>La consommation du premier bien passe de ${num(x)} à ${numN(xt, 0)}, la recette est de ${numN(T, 1)}, et $${texN(d.L, 0)}-${texN(Lxt, 1)} = ${texN(d.L - Lxt, 1)}$ heures vont au second secteur, dont la production passe de ${num(y)} à ${numN(yt, 0)}.</p>`
      + `<p>Une analyse d’équilibre partiel verrait la baisse du premier marché, mais non la hausse du second ni l’effet du revenu redistribué. L’équilibre général montre que les ménages récupèrent toute la recette et perdent pourtant : leur panier vaut environ ${pc(perte, 2)} de moins, mesuré en consommation équivalente, parce que la taxe fausse le prix relatif des deux biens.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

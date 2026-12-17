/* Générateur mic7 : équilibre d'un marché linéaire, élasticités, statique comparative, cobweb et tâtonnement */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const choc = (!o.choc || o.choc === 'auto') ? pick(['demande', 'offre']) : o.choc;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.b = pick([2, 3, 4, 5, 6]); d.dd = pick([2, 3, 4, 5, 6, 8]);
      if (d.b === d.dd) continue;
      if (niv === '2' && d.dd > d.b && random() < 0.5) continue;      // plus souvent un cobweb convergent
      d.p = randInt(10, 40); d.Q = randInt(6, 30) * 5;
      d.a = d.Q + d.b * d.p; d.c = d.Q - d.dd * d.p;
      d.k = randInt(1, 4) * (random() < 0.75 ? 1 : -1);
      d.D = d.k * (d.b + d.dd);
      d.p1 = choc === 'demande' ? d.p + d.k : d.p - d.k;
      d.Q1 = choc === 'demande' ? d.Q + d.dd * d.k : d.Q + d.b * d.k;
      if (d.p1 <= 2 || d.Q1 <= 10) continue;
      const A1 = choc === 'demande' ? d.a + d.D : d.a, C1 = choc === 'offre' ? d.c + d.D : d.c;
      if (A1 - d.b * 0 <= 0) continue;
      if (niv === '2') {
        let bon = true;
        for (let t = 0; t <= 4; t++) { const pt = d.p1 + Math.pow(-d.dd / d.b, t) * (d.p - d.p1); if (pt <= 0.5 || C1 + d.dd * pt <= 1 || A1 - d.b * pt <= 1) bon = false; }
        if (!bon) continue;
      }
      ok = true;
    }
    const b = d.b, dd = d.dd, p = d.p, Q = d.Q, a = d.a, c = d.c, D = d.D, p1 = d.p1, Q1 = d.Q1;
    const aff = (k0, k1) => (k0 === 0 ? '' : texN(k0, 0) + ' + ') + k1 + 'p';
    const affM = (k0, k1) => texN(k0, 0) + ' - ' + k1 + 'p';
    const a1 = choc === 'demande' ? a + D : a, c1 = choc === 'offre' ? c + D : c;
    const bien = pick(['du blé', 'des tomates sous serre', 'du bois de chauffage', 'du lait', 'des pommes de terre', 'des places de parking privées']);
    const eD = -b * p / Q, eS = dd * p / Q;
    const motif = choc === 'demande' ? (D > 0 ? 'une hausse des revenus des ménages' : 'une baisse des revenus des ménages') : (D > 0 ? 'une baisse du coût des intrants' : 'une hausse du coût des intrants');
    const contexte = `Sur le marché concurrentiel ${bien}, la demande et l’offre s’écrivent $D(p) = ${affM(a, b)}$ et $S(p) = ${aff(c, dd)}$, pour les prix où ces quantités sont positives, $p$ étant exprimé en euros et les quantités en tonnes.`;
    const questions = [
      'Déterminer le prix et la quantité d’équilibre.',
      'Calculer les élasticités-prix de la demande et de l’offre à l’équilibre, et les interpréter.',
      `À la suite d’${motif}, ${choc === 'demande' ? `la demande devient $D_{1}(p) = ${affM(a1, b)}$` : `l’offre devient $S_{1}(p) = ${aff(c1, dd)}$`}. Déterminer le nouvel équilibre et la part du déplacement de la courbe qui se traduit par une variation des quantités échangées.`
    ];
    const kW = pick([0.01, 0.02, 0.025, 0.05]);
    if (niv === '2') {
      questions.push(`Les producteurs décident désormais la quantité de chaque période au vu du prix de la période précédente, $q_{t} = S_{1}(p_{t-1})$${choc === 'demande' ? ' (avec $S_{1} = S$)' : ''}, et le prix de la période $t$ égalise la demande${choc === 'demande' ? ' $D_{1}$' : ''} à cette quantité. Partant de l’ancien prix d’équilibre, $p_{0} = ${p}$, calculer $p_{1}$, $p_{2}$ et $p_{3}$, puis l’expression de $p_{t}$. Le prix converge-t-il ?`);
      questions.push(`On suppose plutôt qu’un commissaire-priseur ajuste continûment le prix selon $p'(t) = ${texN(kW, 3)}\\,\\left(D_{1}(p) - S_{1}(p)\\right)$, à partir de $p(0) = ${p}$. Déterminer $p(t)$ et le temps au bout duquel la moitié de l’écart initial au nouvel équilibre est résorbée.`);
    }
    const S = [];
    S.push(boite('1. L’équilibre',
      `<p>L’équilibre égalise l’offre et la demande :</p>`
      + formule(`${affM(a, b)} = ${aff(c, dd)} \\iff ${b + dd}p = ${texN(a - c, 0)} \\iff p^{*} = ${p}`)
      + `<p>d’où $Q^{*} = ${texN(a, 0)} - ${b}\\times ${p} = ${Q}$ tonnes, quantité que l’on retrouve avec l’offre : $${texN(c, 0)} + ${dd}\\times ${p} = ${Q}$.</p>`));
    S.push(boite('2. Les élasticités',
      `<p>L’élasticité-prix mesure la variation relative de la quantité provoquée par une variation relative du prix : $\\varepsilon = \\frac{\\mathrm{d}Q/Q}{\\mathrm{d}p/p} = \\frac{\\mathrm{d}Q}{\\mathrm{d}p}\\times\\frac{p}{Q}$. Pour des fonctions affines, la dérivée $\\frac{\\mathrm{d}Q}{\\mathrm{d}p}$ est la pente, constante, et l’élasticité vaut donc la pente multipliée par le rapport du prix à la quantité, évalué à l’équilibre :</p>`
      + formule(`\\varepsilon_{D} = -${b}\\times\\frac{${p}}{${Q}} \\approx ${texN(eD, 2)}, \\qquad \\varepsilon_{S} = ${dd}\\times\\frac{${p}}{${Q}} \\approx ${texN(eS, 2)}`)
      + `<p>Une hausse de 1\u00a0% du prix réduit la quantité demandée d’environ ${pc(-eD, 2)} et accroît la quantité offerte d’environ ${pc(eS, 2)} ; la demande est ${-eD < 1 ? 'inélastique' : 'élastique'} et l’offre ${eS < 1 ? 'inélastique' : 'élastique'} au voisinage de l’équilibre.</p>`));
    const share = choc === 'demande' ? dd / (b + dd) : b / (b + dd);
    S.push(boite('3. Le choc ' + (choc === 'demande' ? 'de demande' : 'd’offre'),
      `<p>On résout le nouvel équilibre comme à la question 1, en égalisant ${choc === 'demande' ? 'la nouvelle demande et l’offre' : 'la demande et la nouvelle offre'} :</p>`
      + formule(`${affM(a1, b)} = ${aff(c1, dd)} \\iff ${b + dd}p = ${texN(a1 - c1, 0)} \\iff p_{1}^{*} = ${p1}, \\qquad Q_{1}^{*} = ${Q1}`)
      + `<p>Au prix initial, ${choc === 'demande' ? 'la demande' : 'l’offre'} aurait varié de ${sgn(D, 0)} tonnes ; la quantité échangée ne varie que de ${sgn(Q1 - Q, 0)} tonnes, soit ${pc(100 * share, 0)} du déplacement, et le prix varie de ${sgn(p1 - p, 0)} euros. Le reste du déplacement est absorbé par la réaction ${choc === 'demande' ? 'de la demande à la hausse du prix' : 'de l’offre à la variation du prix'}. Ce partage se retrouve en général : avec une demande $\\alpha - \\beta p$ et une offre $\\gamma + \\delta p$, le prix d’équilibre vaut $\\frac{\\alpha - \\gamma}{\\beta + \\delta}$, si bien qu’${choc === 'demande' ? 'un déplacement $\\Delta\\alpha$ de la demande fait varier le prix de $\\frac{\\Delta\\alpha}{\\beta + \\delta}$ et la quantité, lue sur l’offre, de $\\delta$ fois cette variation' : 'un déplacement $\\Delta\\gamma$ de l’offre fait varier le prix de $-\\frac{\\Delta\\gamma}{\\beta + \\delta}$ et la quantité, lue sur la demande, de $-\\beta$ fois cette variation'}. En multipliant numérateur et dénominateur par $\\frac{p}{Q}$, on fait apparaître les élasticités :</p>`
      + formule(choc === 'demande' ? `\\frac{\\Delta Q^{*}}{\\Delta\\alpha} = \\frac{\\delta}{\\beta + \\delta} = \\frac{${dd}}{${b + dd}} = \\frac{\\varepsilon_{S}}{\\varepsilon_{S} - \\varepsilon_{D}}` : `\\frac{\\Delta Q^{*}}{\\Delta\\gamma} = \\frac{\\beta}{\\beta + \\delta} = \\frac{${b}}{${b + dd}} = \\frac{-\\varepsilon_{D}}{\\varepsilon_{S} - \\varepsilon_{D}}`)
      + methode(`<p>${choc === 'demande' ? 'Un choc de demande fait varier le prix et la quantité dans le même sens ; il se traduit d’autant plus en quantités que l’offre est sensible au prix.' : 'Un choc d’offre fait varier le prix et la quantité en sens contraire ; il se traduit d’autant plus en quantités que la demande est sensible au prix.'} C’est pourquoi l’observation des seuls couples prix-quantité ne permet pas de reconstituer les courbes : il faut savoir laquelle s’est déplacée.</p>`)));
    if (niv === '2') {
      const r = -dd / b;
      const P = t => p1 + Math.pow(r, t) * (p - p1);
      const lignes = [0, 1, 2, 3].map(t => [String(t), numN(P(t), 2), numN(c1 + dd * P(t), 2)]);
      S.push(boite('4. La dynamique du cobweb',
        `<p>La quantité de la période $t$ est $q_{t} = ${aff(c1, dd).replace('p', 'p_{t-1}')}$, et le prix égalise la demande à cette quantité : $${affM(a1, b).replace('p', 'p_{t}')} = q_{t}$. En retranchant l’égalité vérifiée à l’équilibre, $${affM(a1, b).replace('p', 'p_{1}^{*}')} = ${aff(c1, dd).replace('p', 'p_{1}^{*}')}$, il vient :</p>`
        + formule(`p_{t} - ${p1} = -\\frac{${dd}}{${b}}\\left(p_{t-1} - ${p1}\\right) \\quad\\Longrightarrow\\quad p_{t} = ${p1} ${texS(p - p1, 0)}\\left(-\\frac{${dd}}{${b}}\\right)^{t}`)
        + tab(['Période', 'Prix', 'Quantité de la période suivante'], lignes, 'Le prix oscille autour du nouvel équilibre.')
        + `<p>La raison de la suite géométrique vaut $-\\frac{${dd}}{${b}} \\approx ${texN(r, 2)}$ : ${dd < b ? 'sa valeur absolue est inférieure à 1, si bien que les oscillations s’amortissent et le prix converge vers ' + p1 + ' euros' : 'sa valeur absolue est supérieure à 1, si bien que les oscillations s’amplifient : le prix s’éloigne de l’équilibre, jusqu’à ce que les quantités ou les prix deviennent négatifs, ce qui sort du domaine du modèle'}. Le théorème du cobweb énonce que la dynamique converge si et seulement si l’offre est moins sensible au prix que la demande.</p>`));
      const lam = kW * (b + dd), th = Math.log(2) / lam;
      S.push(boite('5. Le tâtonnement walrasien',
        `<p>Dans le tâtonnement, le prix monte lorsque la demande excède l’offre et baisse dans le cas contraire, à une vitesse proportionnelle à la demande excédentaire : $p'(t) = ${texN(kW, 3)}\\,\\left(D_{1}(p) - S_{1}(p)\\right)$. Comme $D_{1}(p) - S_{1}(p) = -${b + dd}\\,(p - ${p1})$, l’écart $x(t) = p(t) - ${p1}$ vérifie l’équation différentielle linéaire $x'(t) = -${texN(lam, 3)}\\,x(t)$, dont la solution est :</p>`
        + formule(`p(t) = ${p1} ${texS(p - p1, 0)}\\,e^{-${texN(lam, 3)}\\,t}`)
        + `<p>L’écart est divisé par deux lorsque $e^{-${texN(lam, 3)}t} = \\frac{1}{2}$, soit au bout de $t = \\frac{\\ln 2}{${texN(lam, 3)}} \\approx ${texN(th, 1)}$ unités de temps. Contrairement au cobweb, cet ajustement converge toujours, quelles que soient les pentes, dès lors que la demande décroît et que l’offre croît.</p>`));
    }
    S.push(plusLoin('<p>En 2016, après la suppression des quotas laitiers, l’Union européenne a financé une réduction volontaire des livraisons de lait, à raison de 14 euros par 100 kilogrammes non livrés : avec une demande peu élastique, une petite baisse de l’offre devait suffire à faire remonter nettement le prix, au bénéfice de tous les producteurs. Le délai entre la décision de production et la vente, propre aux marchés agricoles, rend aussi ces marchés sujets aux oscillations du cobweb.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

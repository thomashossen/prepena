/* Générateur mic12 : signal d'éducation à la Spence, équilibres séparateurs et mélangeant, critère intuitif */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.tB = randInt(20, 34); d.D = pick([6, 8, 9, 10, 12, 15, 16, 18, 20]); d.tH = d.tB + d.D;
      d.cB = pick([4, 5, 6, 8, 10]); d.cH = pick([2, 3, 4, 5].filter(x => x < d.cB));
      d.lam = pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]);
      d.e1 = d.D / d.cB; d.e2 = d.D / d.cH;
      if (Math.abs(d.e1 * 100 - Math.round(d.e1 * 100)) > 1e-9 || Math.abs(d.e2 * 100 - Math.round(d.e2 * 100)) > 1e-9) continue;
      if (d.e1 > 6 || d.e2 > 10) continue;
      d.wm = d.lam * d.tH + (1 - d.lam) * d.tB;
      d.uH = d.tH - d.cH * d.e1;
      if (Math.abs(d.uH - d.wm) < 0.3) continue;               // éviter l'indifférence
      ok = true;
    }
    const tB = d.tB, tH = d.tH, D = d.D, cB = d.cB, cH = d.cH, lam = d.lam, e1 = d.e1, e2 = d.e2, wm = d.wm, uH = d.uH;
    const metier = pick(['d’ingénieurs', 'de consultants', 'de techniciens', 'de comptables']);
    const contexte = `Un marché du travail ${metier} comprend deux types de travailleurs, de productivités annuelles $\\theta_{B} = ${tB}$ et $\\theta_{H} = ${tH}$ milliers d’euros ; la proportion de travailleurs de type $H$ est de ${pc(100 * lam, 0)}. Chacun connaît son type, mais les employeurs ne l’observent pas. Acquérir $e$ années d’éducation coûte $${cB}e$ milliers d’euros au type $B$ et $${cH}e$ au type $H$ ; l’éducation n’accroît pas la productivité. Les employeurs, concurrentiels, versent un salaire égal à la productivité qu’ils anticipent.`;
    const questions = [
      `On cherche un équilibre séparateur dans lequel les employeurs versent le salaire ${numN(tH, 0)} aux travailleurs ayant au moins $e^{*}$ années d’éducation et ${numN(tB, 0)} aux autres. À quelles conditions sur $e^{*}$ cet équilibre existe-t-il ? Pourquoi la différence des coûts est-elle indispensable ?`,
      'Quel est l’équilibre séparateur le moins coûteux ? Calculer le gain net de chaque type et le coût social du signal.',
      'Si l’éducation était impossible, les employeurs verseraient à tous la productivité moyenne. Comparer le sort de chaque type avec celui qu’il obtient à l’équilibre séparateur le moins coûteux. Le signal est-il socialement utile ici ?'
    ];
    if (niv === '2') {
      questions.push('Montrer qu’il existe aussi un équilibre mélangeant dans lequel personne ne s’éduque, soutenu par la croyance que tout travailleur éduqué est de type $B$.');
      questions.push('Selon le critère intuitif de Cho et Kreps, les employeurs devraient attribuer un niveau d’éducation inattendu au seul type qui pourrait avoir intérêt à l’acquérir. Déterminer les niveaux d’éducation qui permettent au type $H$ de se distinguer, et conclure sur l’équilibre mélangeant.');
    }
    const S = [];
    S.push(boite('1. Les conditions de séparation',
      `<p>Étant donnés les salaires, un travailleur choisit soit $e = 0$, payé ${numN(tB, 0)}, soit $e = e^{*}$, payé ${numN(tH, 0)} : tout autre niveau coûte sans rien rapporter de plus. Pour que les croyances des employeurs soient confirmées, chaque type doit faire le choix qu’on lui prête. Le type $B$ ne doit pas imiter le type $H$ : son salaire sans éducation, ${numN(tB, 0)}, doit être au moins égal à ce qu’il obtiendrait en s’éduquant, ${numN(tH, 0)} diminué du coût $${cB}e^{*}$. Le type $H$ doit au contraire préférer s’éduquer : ${numN(tH, 0)} diminué du coût $${cH}e^{*}$ doit être au moins égal à ${numN(tB, 0)}. En isolant $e^{*}$ dans chaque inégalité, avec $${tH} - ${tB} = ${D}$ :</p>`
      + formule(`${tB} \\geq ${tH} - ${cB}e^{*} \\iff e^{*} \\geq \\frac{${D}}{${cB}} = ${texN(e1, 2)}, \\qquad ${tH} - ${cH}e^{*} \\geq ${tB} \\iff e^{*} \\leq \\frac{${D}}{${cH}} = ${texN(e2, 2)}`)
      + `<p>Tout nombre d’années d’éducation compris entre ${numN(e1, 2)} et ${numN(e2, 2)} définit un équilibre séparateur, et les croyances des employeurs y sont confirmées. L’intervalle n’est pas vide parce que l’éducation coûte moins au type $H$ (${numN(cH, 0)} contre ${numN(cB, 0)}) : c’est cette condition de tri qui rend le signal crédible, puisqu’un diplôme aussi facile à obtenir pour tous ne révélerait rien.</p>`));
    const cs = lam * cH * e1;
    S.push(boite('2. L’équilibre le moins coûteux',
      `<p>Le moins coûteux exige $e^{*} = ${texN(e1, 2)}$ ${e1 < 2 ? 'année' : 'années'} d’éducation, juste assez pour décourager le type $B$. Le type $B$ obtient ${numN(tB, 0)}, le type $H$ obtient $${tH} - ${cH}\\times ${texN(e1, 2)} = ${texN(uH, 2)}$. L’éducation n’accroissant pas la productivité, son coût est une pure perte sociale, de ${numN(cH * e1, 2)} milliers d’euros par travailleur de type $H$, soit ${numN(cs, 2)} par travailleur en moyenne.</p>`));
    const gainH = uH - wm;
    S.push(boite('3. Comparaison avec l’absence de signal',
      `<p>Sans éducation, chacun reçoit la productivité moyenne :</p>`
      + formule(`\\bar\\theta = ${texN(lam, 2)}\\times ${tH} + ${texN(1 - lam, 2)}\\times ${tB} = ${texN(wm, 2)}`)
      + `<p>Le type $B$ perd ${numN(wm - tB, 2)} au signal, puisqu’il ne profite plus de la confusion avec le type $H$. Le type $H$ ${gainH > 0 ? 'y gagne ' + numN(gainH, 2) + ' : sa productivité est assez supérieure à la moyenne pour que se distinguer vaille le coût de l’éducation' : 'y perd ' + numN(-gainH, 2) + ' : la proportion de travailleurs de type $H$ est assez forte pour que la productivité moyenne soit proche de la sienne, et le coût du signal dépasse ce qu’il lui rapporte'}. ${gainH > 0 ? 'Le signal redistribue du type $B$ vers le type $H$, mais le total diminue du coût de l’éducation : la production est la même dans les deux cas, puisque l’éducation est improductive.' : 'Les deux types y perdent : l’équilibre séparateur est dominé au sens de Pareto par l’absence de signal, et une interdiction du signal améliorerait le sort de tous.'}</p>`
      + methode('<p>Dans le modèle de Spence, le rendement privé de l’éducation peut être élevé même si son rendement social est nul : la corrélation entre diplôme et salaire ne prouve pas que l’éducation accroît la productivité, ce qui explique la difficulté de séparer empiriquement la théorie du capital humain de celle du signal.</p>')));
    if (niv === '2') {
      const bas = (tH - wm) / cB, haut = (tH - wm) / cH;
      S.push(boite('4. L’équilibre mélangeant',
        `<p>Un équilibre bayésien parfait exige trois choses : que chaque type choisisse au mieux étant donnés les salaires, que les salaires égalent la productivité espérée compte tenu des croyances des employeurs, et que ces croyances soient conformes à la règle de Bayes chaque fois qu’elle s’applique. Vérifions-les pour le profil où personne ne s’éduque.</p>`
      + `<p>Si personne ne s’éduque, l’absence d’éducation ne révèle rien : les employeurs gardent les probabilités a priori et versent à tous la productivité moyenne, ${numN(wm, 2)}. Les croyances sont donc conformes à la règle de Bayes sur le niveau $e = 0$, le seul observé.</p>`
      + `<p>Supposons que les employeurs croient que tout travailleur éduqué est de type $B$ et lui versent ${numN(tB, 0)}. Un travailleur de type $H$ qui s’éduquerait obtiendrait $${tB} - ${cH}e < ${tB} < ${texN(wm, 2)}$ pour tout $e > 0$, et un travailleur de type $B$ obtiendrait $${tB} - ${cB}e < ${texN(wm, 2)}$ : aucun type n’a intérêt à dévier. Enfin, la règle de Bayes ne contraint pas les croyances sur les niveaux d’éducation que personne ne choisit, si bien que la croyance pessimiste est admissible. Le profil où personne ne s’éduque est donc un équilibre mélangeant, soutenu par ces croyances, que rien ne vient contredire.</p>`));
      S.push(boite('5. Le critère intuitif',
        `<p>Considérons un niveau d’éducation $e'$. Même payé ${numN(tH, 0)}, le type $B$ ne gagnerait pas à l’acquérir si $${tH} - ${cB}e' < ${texN(wm, 2)}$, c’est-à-dire $e' > ${texN(bas, 2)}$ ; le type $H$ y gagnerait s’il était reconnu, si $${tH} - ${cH}e' > ${texN(wm, 2)}$, c’est-à-dire $e' < ${texN(haut, 2)}$.</p>`
        + `<p>Pour tout nombre d’années d’éducation compris entre ${numN(bas, 2)} et ${numN(haut, 2)}, seul le type $H$ peut avoir intérêt à s’éduquer : le critère intuitif impose aux employeurs de l’attribuer au type $H$, ce qui rend la déviation profitable. L’équilibre mélangeant ne résiste donc pas au critère, qui ne retient que l’équilibre séparateur le moins coûteux, avec $e^{*} = ${texN(e1, 2)}$, ${gainH > 0 ? 'que le type $H$ préfère ici à la confusion' : 'même si les deux types préféreraient ici la confusion'}.</p>`));
    }
    S.push(plusLoin('<p>Spence (1973) a reçu le prix Nobel en 2001 avec Akerlof et Stiglitz. Le même raisonnement s’applique aux garanties offertes par les vendeurs, à la publicité coûteuse des entreprises qui misent sur des achats répétés, ou aux dividendes, que seules les entreprises solides peuvent verser durablement : un signal est crédible parce qu’il coûterait trop à ceux qui voudraient l’imiter.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

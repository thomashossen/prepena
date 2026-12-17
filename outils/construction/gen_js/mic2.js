/* Générateur mic2 : actualisation quasi-hyperbolique, renversement des préférences et engagement */
const GEN = {
  construire: function (o) {
    const cas = (!o.cas || o.cas === 'auto') ? pick(['renversement', 'renversement', 'coherent']) : o.cas;
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.beta = pick([0.6, 0.7, 0.75, 0.8, 0.9]);
      d.delta = pick([1, 0.99, 0.98]);
      d.x = pick([100, 200, 300, 500, 1000]);
      d.taux = pick([5, 10, 15, 20, 25, 30, 40, 50, 60]);
      d.y = d.x * (1 + d.taux / 100);
      d.T = pick([6, 12, 24]);
      const r = d.y / d.x, lo = 1 / d.delta, hi = 1 / (d.beta * d.delta);
      const rev = r > lo + 1e-9 && r < hi - 1e-9;
      if (cas === 'renversement' && !rev) continue;
      if (cas === 'coherent' && (rev || Math.abs(r - lo) < 1e-6 || Math.abs(r - hi) < 1e-6)) continue;
      ok = true;
    }
    const b = d.beta, de = d.delta, x = d.x, y = d.y, T = d.T;
    const unite = 'mois';
    const A0 = x, B0 = b * de * y;
    const AT = b * Math.pow(de, T) * x, BT = b * Math.pow(de, T + 1) * y;
    const lo = x / de, hi = x / (b * de);
    const choix0 = A0 >= B0 ? 'A' : 'B', choixT = AT >= BT ? 'A' : 'B';
    const rev = choix0 === 'A' && choixT === 'B';
    const objet = pick([['une prime', 'versée'], ['un remboursement', 'versé'], ['un bonus', 'versé'], ['une indemnité', 'versée']]);
    const contexte = `Un individu, neutre au risque, évalue un flux de gains monétaires $(c_0, c_1, \\ldots)$ par $U_0 = c_0 + \\beta\\sum_{t\\geq 1}\\delta^t c_t$, avec $\\beta = ${texN(b, 2)}$ et $\\delta = ${texN(de, 2)}$ par ${unite}. On lui propose de choisir entre deux options : l’option $A$, ${objet[0]} de $${texN(x, 0)}$ euros ${objet[1]} à la date $t$, et l’option $B$, ${objet[0]} de $${texN(y, 0)}$ euros ${objet[1]} à la date $t + 1$ (un ${unite} plus tard).`;
    const questions = [
      'Quel choix fait-il lorsque $t = 0$, c’est-à-dire lorsque l’option $A$ est immédiate ?',
      `Quel choix fait-il aujourd’hui lorsque $t = ${T}$ ? Que se passe-t-il lorsque la date $t = ${T}$ arrive, s’il peut alors revenir sur sa décision ?`,
      'Déterminer l’ensemble des montants de l’option $B$ pour lesquels ses préférences se renversent, en fonction de $\\beta$ et $\\delta$. Que deviendrait cet ensemble avec une actualisation exponentielle ($\\beta = 1$) ?'
    ];
    if (niv === '2') questions.push(`On suppose désormais que l’individu est « sophistiqué » : il anticipe correctement son comportement futur. Quel montant maximal serait-il prêt à payer aujourd’hui pour s’engager irrévocablement sur l’option $B$ lorsque $t = ${T}$ ? Comparer avec un individu « naïf ». Donner un exemple de dispositif d’engagement.`);
    const S = [];
    S.push(boite('1. Le choix lorsque l’option A est immédiate',
      `<p>Dans le modèle quasi hyperbolique, l’utilité vue de la date 0 s’écrit $U_{0} = u_{0} + \\beta\\left(\\delta u_{1} + \\delta^{2}u_{2} + \\cdots\\right)$ : un gain perçu à la date $t \\geq 1$ est multiplié par $\\beta\\delta^{t}$, tandis qu’un gain immédiat n’est pas actualisé. L’option $A$ est perçue immédiatement ; l’option $B$, perçue un ${unite} plus tard, est frappée du facteur $\\beta\\delta$ :</p>`
      + formule(`U_0(A) = ${texN(x, 0)}, \\qquad U_0(B) = \\beta\\delta\\times ${texN(y, 0)} = ${texN(b, 2)}\\times ${texN(de, 2)}\\times ${texN(y, 0)} = ${texN(B0, 2)}`)
      + `<p>L’individu choisit l’option $${choix0}$${choix0 === 'A' ? ' : attendre un ' + unite + ' pour gagner ' + numN(y - x, 0) + ' euros de plus ne vaut pas, à ses yeux, le sacrifice d’une jouissance immédiate' : ' : le supplément de ' + numN(y - x, 0) + ' euros compense largement l’attente, même affectée du biais pour le présent'}.</p>`));
    S.push(boite('2. Le choix lointain et sa révision',
      `<p>Vues d’aujourd’hui, les deux options sont futures : l’option $A$ est perçue à la date ${T} et l’option $B$ à la date ${T + 1}. Toutes deux sont donc frappées du facteur $\\beta$, en plus de l’actualisation exponentielle :</p>`
      + formule(`U_0(A) = \\beta\\delta^{${T}}\\times ${texN(x, 0)} = ${texN(AT, 2)}, \\qquad U_0(B) = \\beta\\delta^{${T + 1}}\\times ${texN(y, 0)} = ${texN(BT, 2)}`)
      + `<p>L’individu choisit aujourd’hui l’option $${choixT}$. ${rev
        ? `Mais lorsque la date $t = ${T}$ arrive, la situation est identique à celle de la question précédente : l’option $A$ est devenue immédiate et vaut ${numN(x, 0)}, contre ${numN(B0, 2)} pour l’option $B$. L’individu revient sur son plan et choisit $A$ : ses préférences sont <b>temporellement incohérentes</b>. Le facteur $\\beta$, qui sépare la période courante de toutes les périodes futures, ne pèse sur l’arbitrage que lorsque l’une des options est immédiate.`
        : `Arrivé à la date $t = ${T}$, il compare à nouveau ${numN(x, 0)} et ${numN(B0, 2)} et choisit $${choix0}$ : ${choix0 === choixT ? 'son choix est inchangé, et ses préférences sont ici cohérentes, bien que son actualisation ne soit pas exponentielle' : 'il révise son plan'}.`}</p>`));
    S.push(boite('3. La zone de renversement',
      `<p>Il y a renversement lorsque l’individu préfère $B$ aujourd’hui et $A$ à la date ${T}. Aujourd’hui, l’option $B$ lointaine est préférée si $\\beta\\delta^{${T + 1}}y > \\beta\\delta^{${T}}x$ ; en divisant les deux membres par $\\beta\\delta^{${T + 1}}$, qui est positif, on obtient $y > \\frac{x}{\\delta}$ : le facteur $\\beta$ disparaît, puisqu’il frappe les deux options. À la date ${T}, l’option $A$ est devenue immédiate et elle est préférée si $x > \\beta\\delta y$, soit, en divisant par $\\beta\\delta$, $y < \\frac{x}{\\beta\\delta}$. Les préférences se renversent donc si et seulement si :</p>`
      + formule(`\\frac{x}{\\delta} < y < \\frac{x}{\\beta\\delta} \\iff ${texN(lo, 2)} < y < ${texN(hi, 2)}`)
      + `<p>Avec $y = ${texN(y, 0)}$, ${rev ? 'le montant proposé se situe dans cette zone, d’où le renversement observé' : (y >= hi ? 'le montant proposé dépasse la borne supérieure : le supplément est assez élevé pour vaincre le biais pour le présent, et l’option $B$ est choisie dans les deux cas' : 'le montant proposé est inférieur à la borne inférieure : même vu de loin, le supplément ne compense pas l’attente, et l’option $A$ est choisie dans les deux cas')}. Avec une actualisation exponentielle, $\\beta = 1$ et les deux bornes coïncident : la zone est vide, et le choix fait aujourd’hui pour la date $${T}$ est celui que l’individu voudra effectivement suivre, conformément au résultat de Strotz.</p>`));
    if (niv === '2') {
      S.push(boite('4. Sophistication et engagement',
        rev ? `<p>Un individu sophistiqué sait qu’il choisira $A$ à la date $${T}$ s’il est libre de le faire. Vu d’aujourd’hui, s’engager sur $B$ lui procure $${texN(BT, 2)}$ au lieu de $${texN(AT, 2)}$, soit un gain de $${texN(BT - AT, 2)}$ en utilité présente. Un paiement immédiat $m$ réduit son utilité de $m$, sans actualisation ; il paiera donc au plus $${texN(BT - AT, 2)}$ euros s’il paie aujourd’hui. S’il paie à la date $${T}$, sur la somme reçue, la somme maximale est $\\frac{${texN(BT - AT, 2)}}{\\beta\\delta^{${T}}} = ${texN((BT - AT) / (b * Math.pow(de, T)), 2)}$ euros.</p>`
          + `<p>Un individu naïf, qui croit à tort qu’il suivra son plan, ne voit aucun intérêt à s’engager et se laissera surprendre à la date $${T}$ : la demande de dispositifs d’engagement suppose une conscience de ses propres biais. Le compte d’épargne bloqué étudié par Ashraf, Karlan et Yin aux Philippines, les plans d’épargne retraite dont les fonds sont indisponibles avant la retraite et les abonnements payés d’avance sont des dispositifs d’engagement de ce type.</p>`
          : `<p>Sans renversement, l’individu sophistiqué n’a aucune raison de payer pour s’engager : il suivra spontanément le plan qu’il forme aujourd’hui, et son consentement à payer est nul. Les dispositifs d’engagement ne sont utiles que dans la zone de renversement, pour $${texN(lo, 2)} < y < ${texN(hi, 2)}$.</p>`));
    }
    S.push(plusLoin(`<p>Dans le modèle de Laibson (1997), un actif illiquide, dont la vente doit être engagée une période à l’avance, sert de dispositif d’engagement au consommateur quasi-hyperbolique ; l’auteur en déduit que les innovations qui facilitent le crédit instantané peuvent réduire l’épargne et le bien-être, contrairement à ce que prédit le modèle à actualisation exponentielle. L’adhésion automatique aux plans d’épargne retraite, étudiée par Madrian et Shea (2001), exploite au contraire l’inertie au service des objectifs de long terme que les salariés se fixent eux-mêmes.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

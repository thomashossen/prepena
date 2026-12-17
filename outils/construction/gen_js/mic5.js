/* Générateur mic5 : élasticité-prix d'une demande linéaire, recette et tarification */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.b = pick([2, 4, 5, 10, 20, 50]);
      d.pmax = pick([20, 30, 40, 50, 60, 80, 100]);
      d.a = d.b * d.pmax;
      d.p0 = pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]) * d.pmax;
      d.h = pick([5, 10, 20]);
      if (Math.abs(d.p0 - Math.round(d.p0)) > 1e-9) continue;
      d.p1 = d.p0 * (1 + d.h / 100);
      if (d.p1 >= d.pmax) continue;
      ok = true;
    }
    const a = d.a, b = d.b, pm = d.pmax, p0 = d.p0, h = d.h, p1 = d.p1;
    const x = p => a - b * p, eps = p => -b * p / (a - b * p);
    const ps = pm / 2, Rmax = ps * x(ps), e0 = eps(p0), R0 = p0 * x(p0), R1 = p1 * x(p1);
    const service = pick([['un musée', 'entrées par jour', 'le billet d’entrée'], ['une ligne d’autocar', 'billets par jour', 'le billet'], ['une piscine municipale', 'entrées par jour', 'l’entrée'], ['un théâtre', 'places par soir', 'la place']]);
    const contexte = `La fréquentation de ${service[0]} est décrite par la fonction de demande $x(p) = ${texN(a, 0)} - ${b}p$, où $x$ est exprimé en ${service[1]} et $p$, le prix de ${service[2]}, en euros, pour $0 \\leq p \\leq ${pm}$. Le gestionnaire pratique actuellement un prix de $p_0 = ${texN(p0, 0)}$ euros et envisage de l’augmenter de ${h}~\\%.`;
    const questions = [
      'Calculer l’élasticité-prix de la demande en fonction du prix. Pour quelles valeurs du prix la demande est-elle élastique ? Calculer l’élasticité au prix actuel.',
      `Prévoir, à l’aide de l’élasticité, l’effet de la hausse de ${h}~\\% sur la fréquentation et sur la recette, puis calculer les variations exactes et commenter l’écart.`,
      'Déterminer le prix qui maximise la recette et vérifier qu’en ce point l’élasticité vaut $-1$. Le gestionnaire doit-il nécessairement retenir ce prix ?'
    ];
    if (niv === '2') questions.push('On suppose désormais que la demande a une élasticité constante, $x(p) = Ap^{-\\varepsilon}$ avec $\\varepsilon > 0$. Montrer que la recette augmente avec le prix si et seulement si $\\varepsilon < 1$. Que devient le prix maximisant la recette ? Montrer que, pour une fonction d’utilité de Cobb-Douglas, l’élasticité-prix est constante et égale à $-1$.');
    const S = [];
    const lim = pm / 2;
    S.push(boite('1. L’élasticité-prix',
      formule(`\\varepsilon_p = \\frac{\\mathrm dx}{\\mathrm dp}\\,\\frac{p}{x} = -${b}\\times\\frac{p}{${texN(a, 0)} - ${b}p} = -\\frac{p}{${pm} - p}`)
      + `<p>La demande est élastique lorsque $|\\varepsilon_p| > 1$, soit $p > ${pm} - p$, c’est-à-dire $p > ${texN(lim, 2)}$ : le long d’une demande linéaire, l’élasticité n’est pas constante, et sa valeur absolue croît de 0, pour un prix nul, à l’infini lorsque le prix tend vers ${pm}. Au prix actuel, $\\varepsilon_p = -\\frac{${texN(p0, 0)}}{${texN(pm - p0, 0)}} = ${texN(e0, 3)}$ : la demande est ${Math.abs(e0) > 1 ? 'élastique' : 'inélastique'}.</p>`));
    const prevx = e0 * h, prevR = (1 + e0) * h;
    S.push(boite('2. L’effet de la hausse de prix',
      `<p>D’après la définition de l’élasticité, une hausse de ${h}~\\% du prix réduit la quantité d’environ $${texN(-e0, 3)}\\times ${h} = ${texN(-prevx, 2)}~\\%$, et la recette varie d’environ $(1 + \\varepsilon_p)\\times ${h} = ${texS(prevR, 2)}~\\%$, en vertu de la relation $\\frac{\\mathrm d(px)}{\\mathrm dp} = x(1 + \\varepsilon_p)$. Celle-ci découle de la dérivée d’un produit : $\\frac{\\mathrm d(px)}{\\mathrm dp} = x + p\\,\\frac{\\mathrm dx}{\\mathrm dp} = x\\left(1 + \\frac{\\mathrm dx}{\\mathrm dp}\\,\\frac{p}{x}\\right)$ ; en divisant par la recette $px$, la variation relative de la recette est égale à $(1 + \\varepsilon_p)$ fois la variation relative du prix.</p>`
      + `<p>Exactement, la fréquentation passe de $${texN(x(p0), 2)}$ à $${texN(x(p1), 2)}$ (${sgn(100 * (x(p1) / x(p0) - 1), 2)} %) et la recette de $${texN(R0, 2)}$ à $${texN(R1, 2)}$ euros (${sgn(100 * (R1 / R0 - 1), 2)} %). L’approximation, valable pour une petite variation, s’écarte du résultat exact parce que l’élasticité change le long de la courbe : elle passe à $${texN(eps(p1), 3)}$ au nouveau prix.</p>`
      + methode(`<p>${Math.abs(e0) < 1 ? 'La demande étant inélastique au prix actuel, la hausse du prix accroît la recette malgré la baisse de la fréquentation.' : 'La demande étant élastique au prix actuel, la hausse du prix réduit la recette : la baisse de la fréquentation l’emporte sur la hausse du prix unitaire.'}</p>`)));
    S.push(boite('3. Le prix qui maximise la recette',
      `<p>La recette vaut $R(p) = p(${texN(a, 0)} - ${b}p) = ${texN(a, 0)}p - ${b}p^2$ ; sa dérivée, $${texN(a, 0)} - ${2 * b}p$, s’annule pour $p^* = ${texN(ps, 2)}$, et la recette maximale vaut $${texN(ps, 2)}\\times ${texN(x(ps), 2)} = ${texN(Rmax, 2)}$ euros. En ce point, $\\varepsilon_p = -\\frac{${texN(ps, 2)}}{${texN(pm - ps, 2)}} = -1$ : la recette est maximale à la frontière entre demande inélastique et demande élastique.</p>`
      + `<p>Ce prix n’est pas nécessairement celui que doit retenir le gestionnaire. Une entreprise privée maximise son profit, non sa recette, et fixe un prix supérieur dès que le coût marginal est positif ; un service public peut au contraire viser la fréquentation, si la visite d’un musée ou la pratique de la natation produisent des effets externes positifs ou relèvent d’un objectif d’accès de tous, ce qui justifie des tarifs inférieurs au prix qui maximise la recette, voire la gratuité pour certains publics.</p>`));
    if (niv === '2') {
      S.push(boite('4. Demande à élasticité constante',
        `<p>Avec $x(p) = Ap^{-\\varepsilon}$, $\\ln x = \\ln A - \\varepsilon\\ln p$ et l’élasticité vaut $-\\varepsilon$ en tout point. La recette s’écrit $R(p) = p\\times Ap^{-\\varepsilon} = Ap^{1-\\varepsilon}$, de dérivée $R'(p) = (1 - \\varepsilon)\\,Ap^{-\\varepsilon}$. Comme $Ap^{-\\varepsilon} > 0$, cette dérivée a le signe de $1 - \\varepsilon$ : la recette est croissante si et seulement si $\\varepsilon < 1$, décroissante si $\\varepsilon > 1$ et constante si $\\varepsilon = 1$. Son sens de variation est le même pour tous les prix : il n’existe pas de prix intérieur qui maximise la recette, sauf dans le cas limite où elle est indépendante du prix. Pour une fonction de Cobb-Douglas, $x^* = \\frac{\\alpha R}{p_x}$, d’où $\\ln x^* = \\ln(\\alpha R) - \\ln p_x$ et une élasticité constante de $-1$ : la dépense $p_xx^* = \\alpha R$ est indépendante du prix.</p>`
        + methode(`<p>Une hausse de ${h}~\\% du prix avec une élasticité constante de $-${texN(Math.abs(e0), 2)}$ ferait varier la recette exactement de $(1{,}${h < 10 ? '0' + h : h})^{1 - ${texN(Math.abs(e0), 2)}} - 1 = ${texS(100 * (Math.pow(1 + h / 100, 1 + e0) - 1), 2)}~\\%$, contre une approximation de $${texS(prevR, 2)}~\\%$.</p>`)));
    }
    S.push(plusLoin('<p>Les élasticités estimées sont généralement plus faibles à court terme qu’à long terme, parce que les consommateurs ont besoin de temps pour modifier leurs habitudes et leurs équipements : selon la revue de Goodwin, Dargay et Hanly (2004), l’élasticité-prix de la consommation de carburant est d’environ −0,25 à court terme et d’environ −0,6 à long terme.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

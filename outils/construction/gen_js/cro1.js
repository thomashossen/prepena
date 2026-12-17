/* Générateur cro1 : décomposition de Kaya, objectif de réduction et budget carbone (section 5.4.1.2) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const d = {
      E0: pick([300, 350, 400, 450, 500]), n: pick([0.2, 0.3, 0.4, 0.5]), gy: pick([0.8, 1, 1.2, 1.5]),
      gq: pick([-1, -1.5, -2]), gc: pick([-0.5, -1, -1.5, -2]), R: pick([40, 50, 55, 60]), T: pick([10, 12, 15]),
      beta: pick([0.6, 0.65, 0.7, 0.75])
    };
    const n = d.n / 100, gy = d.gy / 100, gq = d.gq / 100, gc = d.gc / 100, T = d.T, R = d.R / 100, E0 = d.E0;
    const pays = pick(['Un pays européen', 'Un pays industrialisé', 'Une économie avancée']);
    const contexte = `${pays} émet aujourd’hui $E_{0} = ${E0}$ millions de tonnes de dioxyde de carbone par an. Sur la dernière décennie, sa population a crû de ${pc(d.n, 1)} par an, son PIB par habitant de ${pc(d.gy, 1)} par an, et l’intensité énergétique de son PIB, ainsi que le contenu en carbone de son énergie, ont évolué aux rythmes annuels indiqués ci-dessous. Le gouvernement s’est engagé à réduire les émissions de ${pc(d.R, 0)} en ${T} ans.`;
    const tableau = tab(['Facteur de la décomposition', 'Taux de croissance annuel'], [
      ['Population $N$', pc(d.n, 1)], ['PIB par habitant $Y/N$', pc(d.gy, 1)], ['Intensité énergétique $Q/Y$', pc(d.gq, 1).replace('-', '−')], ['Contenu en carbone de l’énergie $E/Q$', pc(d.gc, 1).replace('-', '−')]], '');
    const questions = [
      'Écrire la décomposition de Kaya, puis calculer le taux de croissance annuel des émissions si les tendances se prolongent, de façon approchée puis exacte. Quel serait le niveau des émissions dans ' + T + ' ans ?',
      'Calculer le taux de réduction annuel constant des émissions qu’exige l’engagement du gouvernement, puis le rythme auquel l’intensité en carbone du PIB devrait baisser si la population et le PIB par habitant continuent de croître au même rythme. Comparer avec la tendance.'
    ];
    if (niv === '2') questions.push(`Le budget carbone alloué au pays pour les ${T} prochaines années est de ${numN(d.beta * T * E0, 0)} millions de tonnes. Est-il respecté sur le sentier tendanciel ? Sur le sentier de réduction à taux constant ? Quelle croissance du PIB serait compatible avec l’engagement si l’intensité en carbone continuait de baisser à son rythme tendanciel ?`);
    const S = [];
    const gApprox = n + gy + gq + gc, gEx = (1 + n) * (1 + gy) * (1 + gq) * (1 + gc) - 1, ET = E0 * Math.pow(1 + gEx, T);
    S.push(boite('1. La décomposition de Kaya et la tendance',
      `<p>Les émissions s’écrivent comme un produit de quatre facteurs, les termes intermédiaires se simplifiant :</p>`
      + formule(`E = N\\times\\frac{Y}{N}\\times\\frac{Q}{Y}\\times\\frac{E}{Q}`)
      + `<p>D’une année à l’autre, chaque facteur est multiplié par $1 + g$, où $g$ est son taux de croissance, et les émissions par le produit de ces quatre facteurs de croissance. En logarithme, ce produit devient une somme : $\\ln(1 + g_{E}) = \\ln(1 + g_{N}) + \\ln(1 + g_{Y/N}) + \\ln(1 + g_{Q/Y}) + \\ln(1 + g_{E/Q})$. Pour des taux faibles, $\\ln(1 + g) \\simeq g$, si bien qu’au premier ordre le taux de croissance des émissions est la somme des taux de croissance des facteurs :</p>`
      + formule(`g_{E} \\simeq ${texN(d.n, 1)} + ${texN(d.gy, 1)} ${d.gq < 0 ? '-' : '+'} ${texN(Math.abs(d.gq), 1)} ${d.gc < 0 ? '-' : '+'} ${texN(Math.abs(d.gc), 1)} = ${texN(100 * gApprox, 2)}\\ \\%`)
      + `<p>Le calcul exact multiplie les facteurs de croissance : $1 + g_{E} = ${texN(1 + n, 3)}\\times ${texN(1 + gy, 3)}\\times ${texN(1 + gq, 3)}\\times ${texN(1 + gc, 3)} = ${texN(1 + gEx, 5)}$, soit $g_{E} = ${texN(100 * gEx, 3)}\\ \\%$ ; l’écart avec l’approximation, de l’ordre du produit des taux, est négligeable. Dans ${T} ans, les émissions atteindraient $${E0}\\times ${texN(1 + gEx, 5)}^{${T}} = ${texN(ET, 1)}$ millions de tonnes, soit ${gEx < 0 ? 'une baisse' : 'une hausse'} de ${pc(Math.abs(100 * (ET / E0 - 1)), 1)}.</p>`));
    const x = 1 - Math.pow(1 - R, 1 / T), gInt = gq + gc, gIntEx = (1 + gq) * (1 + gc) - 1;
    const req = (1 - x) / ((1 + n) * (1 + gy)) - 1, reqApprox = -(x + n + gy);
    S.push(boite('2. L’effort exigé par l’engagement',
      `<p>Réduire les émissions de ${pc(d.R, 0)} en ${T} ans à taux constant $x$ suppose $(1 - x)^{${T}} = ${texN(1 - R, 2)}$, d’où :</p>`
      + formule(`x = 1 - ${texN(1 - R, 2)}^{1/${T}} = ${texN(100 * x, 2)}\\ \\%\\ \\text{par an}`)
      + `<p>Regroupons les deux derniers facteurs de la décomposition dans l’intensité en carbone du PIB, $E/Y = (Q/Y)(E/Q)$ : $E = N\\times\\frac{Y}{N}\\times\\frac{E}{Y}$. Le facteur de croissance des émissions, $1 - x$, est donc le produit $(1 + g_{N})(1 + g_{Y/N})(1 + g_{E/Y})$. Au premier ordre, $-x \\simeq g_{N} + g_{Y/N} + g_{E/Y}$ : l’intensité doit baisser d’environ $x + g_{N} + g_{Y/N} = ${texN(100 * x, 2)} + ${texN(d.n, 1)} + ${texN(d.gy, 1)} = ${texN(-100 * reqApprox, 2)}\\ \\%$ par an ; le calcul exact, qui isole $1 + g_{E/Y}$ dans le produit, $g_{E/Y} = \\frac{1 - x}{(1 + g_{N})(1 + g_{Y/N})} - 1$, donne $${texN(100 * req, 2)}\\ \\%$. Elle baisse tendanciellement de ${pc(Math.abs(100 * gIntEx), 2)} par an : il faut donc accélérer sa baisse de ${numN(-100 * req - Math.abs(100 * gIntEx), 2)} points de pourcentage par an, soit ${numN((-req) / Math.abs(gIntEx), 1)} fois le rythme passé.</p>`
      + methode('<p>La décomposition de Kaya ne dit pas quel facteur doit porter l’effort ; elle impose une contrainte comptable. Tant que la croissance démographique et la croissance du PIB par habitant restent positives, elles s’ajoutent à l’effort de réduction : plus la croissance est forte, plus l’intensité en carbone doit baisser vite.</p>')));
    if (niv === '2') {
      const B = d.beta * T * E0;
      let cumT = 0, cumX = 0, an = null, c = 0;
      for (let t = 1; t <= T; t++) { cumT += E0 * Math.pow(1 + gEx, t); cumX += E0 * Math.pow(1 - x, t); }
      for (let t = 1; t <= 200; t++) { c += E0 * Math.pow(1 + gEx, t); if (c > B) { an = t; break; } }
      const gYmax = (1 - x) / ((1 + gIntEx)) - 1, gYmaxApprox = -x - gInt;
      S.push(boite('3. Budget carbone et croissance compatible',
        `<p>Sur le sentier tendanciel, les émissions cumulées des ${T} prochaines années valent $\\sum_{t=1}^{${T}} ${E0}\\times ${texN(1 + gEx, 5)}^{t} = ${texN(cumT, 0)}$ millions de tonnes : le budget de ${numN(B, 0)} millions de tonnes ${cumT > B ? 'est dépassé, et il serait épuisé au bout de ' + an + ' ans' : 'est respecté'}. Sur le sentier de réduction à taux constant, la somme géométrique donne :</p>`
        + formule(`\\sum_{t=1}^{${T}} ${E0}(1 - x)^{t} = ${E0}\\,\\frac{(1 - x)\\left[1 - (1 - x)^{${T}}\\right]}{x} = ${texN(cumX, 0)}`)
        + `<p>Le budget est alors ${cumX > B ? 'dépassé : atteindre la cible en fin de période ne suffit pas, il faut aussi réduire plus tôt, car c’est le cumul des émissions qui détermine le réchauffement' : 'respecté'}.</p>`
        + `<p>Si l’intensité en carbone du PIB continue de baisser à son rythme tendanciel (${pc(Math.abs(100 * gIntEx), 2)} par an), la croissance du PIB compatible avec l’engagement vaut $\\frac{1 - x}{1 + g_{E/Y}} - 1 = ${texN(100 * gYmax, 2)}\\ \\%$ par an (environ $-x - g_{E/Y} = ${texN(100 * gYmaxApprox, 2)}\\ \\%$). ${gYmax < 0 ? 'Elle est négative : sans accélération du progrès technique, l’engagement impliquerait une décroissance du PIB, ce qui montre que le débat entre croissance verte et décroissance porte sur le rythme possible de baisse de l’intensité en carbone.' : 'Elle est positive, mais inférieure à la tendance : l’engagement reste compatible avec une croissance modérée.'}</p>`));
    }
    S.push(plusLoin('<p>L’identité a été popularisée par les travaux de Kaya et Yokobori (1997). Ses deux derniers termes recouvrent des leviers distincts : l’efficacité énergétique et la sobriété pour l’intensité énergétique, l’électrification et les énergies bas carbone pour le contenu en carbone de l’énergie.</p>'));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur cro2 : immigration, salaires et surplus dans un modèle de Cobb-Douglas (section 5.4.2.1) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const fr_ = pick([[1, 3], [3, 10], [7, 20], [2, 5]]);
    const al = fr_[0] / fr_[1];
    const L = 100, M = pick([5, 8, 10, 12, 15, 20]), K = pick([200, 250, 300, 400]);
    const A = 1000 / (Math.pow(K, al) * Math.pow(L, 1 - al));
    const afr = `\\frac{${fr_[0]}}{${fr_[1]}}`, bfr = `\\frac{${fr_[1] - fr_[0]}}{${fr_[1]}}`;
    const contexte = `Une économie produit un bien unique avec du capital $K$, détenu par les natifs, et du travail homogène, selon $Y = A\\,K^{${afr}}N^{${bfr}}$, où $N$ est l’emploi. Le capital vaut $K = ${K}$ et les $L = ${L}$ travailleurs natifs sont tous employés ; $A$ est tel que la production initiale vaut ${numN(1000, 0)}. Les marchés sont concurrentiels : chaque facteur est rémunéré à sa productivité marginale. Arrivent $M = ${M}$ travailleurs immigrés, parfaits substituts des natifs.`;
    const questions = [
      'Calculer le salaire et le revenu du capital avant l’arrivée des immigrés. Quelle est l’élasticité du salaire à l’emploi ?',
      'À capital donné, calculer le nouveau salaire, la variation des revenus des salariés natifs, des détenteurs du capital et de l’ensemble des natifs. Comparer le gain des natifs à l’approximation $\\frac{1}{2}|e|\\,s\\,m^{2}$.',
      'À long terme, le capital s’ajuste pour que son rendement retrouve sa valeur initiale. Que deviennent le salaire et le surplus des natifs ?'
    ];
    if (niv === '2') questions.push(`On distingue désormais le travail qualifié $H = 40$ et le travail peu qualifié $U = 60$ des natifs, avec $Y = B\\,K^{${afr}}H^{0{,}3}U^{${texN(1 - al - 0.3, 3)}}$, et les ${M} immigrés sont peu qualifiés. Calculer, à capital donné, la variation des deux salaires et commenter.`);
    const S = [];
    const Y0 = 1000, w0 = (1 - al) * Y0 / L, r0 = al * Y0 / K;
    S.push(boite('1. La situation initiale',
      `<p>Sur un marché concurrentiel, chaque facteur est rémunéré à sa productivité marginale. En dérivant $Y = A\\,K^{${afr}}N^{${bfr}}$ par rapport à $N$, l’exposant $${bfr}$ descend devant et celui de $N$ diminue de 1, ce qui revient à multiplier $Y$ par $\\frac{${bfr}}{N}$ : la productivité marginale du travail vaut $w = \\frac{\\partial Y}{\\partial N} = ${bfr}\\,\\frac{Y}{N}$ et celle du capital $r = ${afr}\\,\\frac{Y}{K}$ : chaque facteur reçoit une part constante du revenu, propriété de la fonction de Cobb-Douglas. Initialement, $w_{0} = ${bfr}\\times\\frac{${texN(Y0, 0)}}{${L}} = ${texN(w0, 3)}$ et $r_{0} = ${afr}\\times\\frac{${texN(Y0, 0)}}{${K}} = ${texN(r0, 3)}$ ; la masse salariale vaut ${numN(w0 * L, 1)} et le revenu du capital ${numN(r0 * K, 1)}.</p>`
      + `<p>À capital donné, $w = ${bfr}\\,A\\,K^{${afr}}N^{${bfr} - 1}$ est proportionnel à $N^{-${afr}}$. En passant aux logarithmes, $\\ln w = \\text{constante} - ${afr}\\ln N$ : une hausse de 1\u00a0% de l’emploi réduit le salaire d’environ ${pc(100 * al, 1)}. L’élasticité du salaire à l’emploi est donc $e = -${afr} \\approx ${texN(-al, 3)}$, et la part du travail dans le revenu est $s = ${bfr}$.</p>`));
    const N1 = L + M, Y1 = Y0 * Math.pow(N1 / L, 1 - al), w1 = (1 - al) * Y1 / N1, capInc1 = al * Y1;
    const dWn = (w1 - w0) * L, dCap = capInc1 - al * Y0, gain = dWn + dCap, m = M / N1;
    const approx = 0.5 * al * (1 - al) * Math.pow(M / L, 2) * Y0;
    S.push(boite('2. Le court terme : transfert et surplus',
      `<p>Avec $N = ${N1}$, la production devient $Y_{1} = ${texN(Y0, 0)}\\times\\left(\\frac{${N1}}{${L}}\\right)^{${bfr}} = ${texN(Y1, 2)}$ et le salaire $w_{1} = ${bfr}\\times\\frac{${texN(Y1, 2)}}{${N1}} = ${texN(w1, 3)}$, soit une baisse de ${pc(100 * (1 - w1 / w0), 2)}, proche de $|e|\\,\\frac{M}{L} = ${texN(100 * al * M / L, 2)}\\ \\%$.</p>`
      + tab(['Revenu', 'Avant', 'Après', 'Variation'], [
        ['Salaires des natifs', numN(w0 * L, 2), numN(w1 * L, 2), '−' + numN(-dWn, 2)],
        ['Revenu du capital', numN(al * Y0, 2), numN(capInc1, 2), '+' + numN(dCap, 2)],
        ['Salaires des immigrés', '0', numN(w1 * M, 2), '+' + numN(w1 * M, 2)],
        ['Production', numN(Y0, 2), numN(Y1, 2), '+' + numN(Y1 - Y0, 2)]], '')
      + `<p>Les salariés natifs perdent ${numN(-dWn, 2)}, que gagnent les détenteurs du capital ; ceux-ci gagnent en outre un peu plus, si bien que l’ensemble des natifs gagne ${numN(gain, 3)}, soit ${pc(100 * gain / Y0, 3)} du revenu initial. L’approximation $\\frac{1}{2}|e|\\,s\\left(\\frac{M}{L}\\right)^{2}Y_{0} = \\frac{1}{2}\\times ${texN(al, 3)}\\times ${texN(1 - al, 3)}\\times ${texN(M / L, 2)}^{2}\\times ${texN(Y0, 0)} = ${texN(approx, 3)}$ en donne le bon ordre de grandeur. Le transfert du travail vers le capital est ${numN(-dWn / gain, 0)} fois plus grand que le gain net : l’immigration est d’abord une redistribution entre facteurs.</p>`
      + methode('<p>Le gain des natifs, ou surplus de l’immigration, vient de ce que les immigrés sont payés à la productivité marginale du dernier travailleur employé, inférieure à la productivité de tous les autres : le surplus est le triangle compris entre la courbe de demande de travail et le nouveau salaire.</p>')));
    const K1 = K * N1 / L;
    S.push(boite('3. Le long terme : l’ajustement du capital',
      `<p>Le rendement du capital dépend du seul rapport $K/N$ : $r = ${afr}\\,A\\,(K/N)^{-${bfr}}$. Pour qu’il retrouve sa valeur initiale, le capital doit croître comme l’emploi, jusqu’à $K = ${texN(K1, 1)}$. Le rapport $K/N$ étant inchangé, le salaire revient à $w_{0} = ${texN(w0, 3)}$ : à long terme, les salariés natifs ne perdent rien, et le surplus disparaît, les immigrés recevant exactement leur contribution à la production. C’est pourquoi les études empiriques trouvent des effets moyens faibles, plus marqués à court terme et pour les travailleurs les plus substituables aux immigrés.</p>`));
    if (niv === '2') {
      const g = 1 - al - 0.3, U = 60, H = 40, fU = (U + M) / U;
      const wUr = Math.pow(fU, g - 1), wHr = Math.pow(fU, g);
      S.push(boite('4. Deux qualifications : substituts et compléments',
        `<p>Les salaires sont $w_{H} = 0{,}3\\,\\frac{Y}{H}$ et $w_{U} = ${texN(g, 3)}\\,\\frac{Y}{U}$. À capital et travail qualifié donnés, l’arrivée de ${M} travailleurs peu qualifiés multiplie la production par $\\left(\\frac{${U + M}}{${U}}\\right)^{${texN(g, 3)}} = ${texN(wHr, 4)}$. Le salaire qualifié, proportionnel à $Y$, augmente donc de ${pc(100 * (wHr - 1), 2)}, tandis que le salaire peu qualifié, proportionnel à $Y/U$, est multiplié par $\\left(\\frac{${U + M}}{${U}}\\right)^{${texN(g - 1, 3)}} = ${texN(wUr, 4)}$, soit une baisse de ${pc(100 * (1 - wUr), 2)}.</p>`
        + `<p>Les immigrés sont substituts des natifs peu qualifiés et compléments des natifs qualifiés et du capital : la moyenne des effets est faible, mais leur répartition est inégale. C’est l’enjeu du débat entre Borjas, qui raisonne par groupe de qualification, et Card, qui insiste sur l’ajustement des entreprises et sur la complémentarité entre immigrés et natifs.</p>`));
    }
    S.push(plusLoin('<p>Borjas (1995) chiffre ainsi le surplus de l’immigration aux États-Unis à environ 0,1 % du PIB, pour un transfert du travail vers le capital de l’ordre de 2 % : le débat sur l’immigration porte moins sur la taille du gâteau que sur son partage.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

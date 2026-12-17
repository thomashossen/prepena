/* Générateur mic18 : discrimination du troisième degré, prix unique et surplus */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = {};
      d.c = 2 * randInt(2, 10);
      d.P1 = d.c + 2 * randInt(8, 30);
      d.b1 = pick([1, 1, 2]);
      d.b2 = pick([1, 2, 3, 4]);
      if (niv === '1') d.P2 = d.c + 2 * randInt(4, Math.max(4, (d.P1 - d.c) / 2 - 2));
      else d.P2 = d.c + 2 * randInt(1, Math.max(1, Math.floor((d.P1 - d.c) / 4)));
      if (d.P2 >= d.P1 - 4) continue;
      const a1 = d.b1 * d.P1, a2 = d.b2 * d.P2;
      const pA = ((a1 + a2) / (d.b1 + d.b2) + d.c) / 2, pB = (d.P1 + d.c) / 2;
      const piA = pA < d.P2 ? (pA - d.c) * (a1 + a2 - (d.b1 + d.b2) * pA) : -1;
      const piB = (pB - d.c) * (a1 - d.b1 * pB);
      d.pA = pA; d.pB = pB; d.piA = piA; d.piB = piB;
      if (niv === '1') { if (!(pA < d.P2 - 1 && piA > piB + 1)) continue; }
      else { if (!(pB >= d.P2 && piB > piA + 1)) continue; }
      ok = true;
    }
    const c = d.c, P1 = d.P1, P2 = d.P2, b1 = d.b1, b2 = d.b2, a1 = b1 * P1, a2 = b2 * P2;
    const cadre = pick([['un exploitant de salles de cinéma', 'les adultes', 'les étudiants'], ['une compagnie ferroviaire', 'les voyageurs d’affaires', 'les voyageurs de loisir'], ['un laboratoire pharmaceutique', 'le marché national', 'un marché étranger à faible revenu'], ['un éditeur de logiciels', 'les entreprises', 'les particuliers']]);
    const dem = (a, b) => b === 1 ? `${a} - p` : `${a} - ${b}p`;
    const contexte = `${cadre[0].charAt(0).toUpperCase() + cadre[0].slice(1)}, en monopole, vend un même service à deux clientèles séparées : ${cadre[1]} (marché 1), de demande $q_{1} = ${dem(a1, b1)}$, et ${cadre[2]} (marché 2), de demande $q_{2} = ${dem(a2, b2)}$. La revente entre clientèles est impossible. Le coût marginal est constant et égal à ${c}, sans coût fixe.`;
    const questions = [
      'Le monopole peut fixer un prix différent sur chaque marché. Déterminer les prix, les quantités et le profit.',
      'Calculer l’élasticité-prix de la demande sur chaque marché au prix choisi, et vérifier la règle de l’inverse de l’élasticité.',
      niv === '1' ? 'La discrimination est interdite. Déterminer le prix unique, en vérifiant que les deux marchés sont servis, ainsi que les quantités et le profit.' : 'La discrimination est interdite. Déterminer le prix unique optimal : le monopole a-t-il intérêt à servir les deux marchés ?',
      'Comparer les deux régimes : production totale, profit, surplus des consommateurs de chaque marché et surplus total. La discrimination est-elle souhaitable ?'
    ];
    const S = [];
    const p1 = (P1 + c) / 2, p2 = (P2 + c) / 2, q1 = (a1 - b1 * c) / 2, q2 = (a2 - b2 * c) / 2, pid = (p1 - c) * q1 + (p2 - c) * q2;
    S.push(boite('1. La discrimination',
      `<p>Les marchés étant séparés et le coût marginal constant, le monopole maximise séparément le profit de chaque marché. Sur le marché $i$, de demande $q_{i} = a_{i} - b_{i}p_{i}$, le profit vaut $(p_{i} - ${c})(a_{i} - b_{i}p_{i})$. C’est une fonction du second degré en $p_{i}$, concave, dont la dérivée, $a_{i} - 2b_{i}p_{i} + ${c}\\,b_{i}$, s’annule pour $p_{i} = \\frac{1}{2}\\left(\\frac{a_{i}}{b_{i}} + ${c}\\right)$. Le rapport $\\frac{a_{i}}{b_{i}}$ est le prix au-delà duquel la clientèle $i$ n’achète plus rien : le prix optimal est donc la demi-somme de ce prix maximal et du coût marginal. Ici, les prix maximaux valent ${P1} et ${P2}, et les quantités se déduisent des demandes :</p>`
      + formule(`p_{1} = \\frac{1}{2}\\left(${P1} + ${c}\\right) = ${texN(p1, 2)}, \\quad q_{1} = ${texN(q1, 2)} ; \\qquad p_{2} = \\frac{1}{2}\\left(${P2} + ${c}\\right) = ${texN(p2, 2)}, \\quad q_{2} = ${texN(q2, 2)}`)
      + `<p>Le profit vaut $${texN(p1 - c, 2)}\\times ${texN(q1, 2)} + ${texN(p2 - c, 2)}\\times ${texN(q2, 2)} = ${texN(pid, 2)}$.</p>`));
    const e1 = b1 * p1 / q1, e2 = b2 * p2 / q2;
    S.push(boite('2. La règle de l’inverse de l’élasticité',
      `<p>L’élasticité-prix de la demande du marché $i$ vaut $\\varepsilon_{i} = \\frac{\\mathrm{d}q_{i}}{\\mathrm{d}p_{i}}\\,\\frac{p_{i}}{q_{i}} = -b_{i}\\,\\frac{p_{i}}{q_{i}}$. Au point retenu : $\\varepsilon_{1} = -${texN(e1, 3)}$ et $\\varepsilon_{2} = -${texN(e2, 3)}$. On vérifie $\\frac{p_{1} - c}{p_{1}} = ${texN((p1 - c) / p1, 3)} = \\frac{1}{|\\varepsilon_{1}|}$ et $\\frac{p_{2} - c}{p_{2}} = ${texN((p2 - c) / p2, 3)} = \\frac{1}{|\\varepsilon_{2}|}$ : le prix est plus élevé sur le marché ${e1 < e2 ? '1' : '2'}, où la demande est la moins élastique.</p>`
      + `<p>La règle se comprend ainsi : une clientèle peu sensible au prix perd peu d’achats lorsque le prix monte, si bien que le monopole a intérêt à lui faire payer une marge élevée ; une clientèle très sensible au prix fuirait au contraire, et le monopole modère sa marge pour la conserver.</p>`));
    const sc = (q, b) => q * q / (2 * b);
    let tx3, pu, qu1, qu2, piu;
    if (niv === '1') {
      pu = d.pA; qu1 = a1 - b1 * pu; qu2 = a2 - b2 * pu; piu = d.piA;
      tx3 = `<p>Si le prix unique $p$ est inférieur à ${P2}, les deux marchés achètent, et la demande totale vaut $${a1 + a2} - ${b1 + b2}p$. Le profit $(p - ${c})(${a1 + a2} - ${b1 + b2}p)$ se traite comme à la question 1, avec une seule demande dont le prix maximal vaut $\\frac{${a1 + a2}}{${b1 + b2}}$ ; il est maximal pour :</p>`
        + formule(`p^{u} = \\frac{1}{2}\\left(\\frac{${a1 + a2}}{${b1 + b2}} + ${c}\\right) = ${texN(pu, 2)}`)
        + `<p>Ce prix est bien inférieur à ${P2} : les deux marchés sont servis, avec $q_{1} = ${texN(qu1, 2)}$ et $q_{2} = ${texN(qu2, 2)}$, pour un profit de ${numN(piu, 2)}. Il faut aussi vérifier que servir le seul marché 1, au prix ${numN(d.pB, 2)}, rapporterait moins : ${numN(d.piB, 2)}.</p>`;
    } else {
      pu = d.pB; qu1 = a1 - b1 * pu; qu2 = 0; piu = d.piB;
      tx3 = `<p>Deux possibilités sont à comparer. En servant les deux marchés, le meilleur prix serait $\\frac{1}{2}\\left(\\frac{${a1 + a2}}{${b1 + b2}} + ${c}\\right) = ${texN(d.pA, 2)}$, ${d.pA < P2 ? `qui laisse un profit de ${numN(d.piA, 2)}` : `supérieur au prix maximal ${P2} du marché 2 : cette solution n’existe pas`}. En ne servant que le marché 1, le monopole fixe $p^{u} = ${texN(pu, 2)}$, prix auquel le marché 2 n’achète rien puisqu’il dépasse ${P2}, et gagne ${numN(piu, 2)}.</p>`
        + `<p>Le prix unique optimal est donc ${numN(pu, 2)} : le marché 2 est exclu.</p>`;
    }
    S.push(boite('3. Le prix unique', tx3));
    const Wd = pid + sc(q1, b1) + sc(q2, b2), Wu = piu + sc(qu1, b1) + sc(qu2, b2);
    const ligne = (n, x, y) => [n, numN(x, 2), numN(y, 2), sgn(Math.round((x - y) * 100) / 100, 2)];
    S.push(boite('4. La comparaison des régimes',
      tab(['', 'Discrimination', 'Prix unique', 'Écart'], [
        ligne('Production totale', q1 + q2, qu1 + qu2), ligne('Profit', pid, piu),
        ligne('Surplus des consommateurs du marché 1', sc(q1, b1), sc(qu1, b1)), ligne('Surplus des consommateurs du marché 2', sc(q2, b2), sc(qu2, b2)),
        ligne('Surplus total', Wd, Wu)])
      + (niv === '1'
        ? `<p>La production totale est la même dans les deux régimes, propriété des demandes linéaires. La discrimination accroît le profit de ${numN(pid - piu, 2)}, mais le surplus total ${Wd < Wu ? `diminue de ${numN(Wu - Wd, 2)}` : 'ne progresse pas'} : à production égale, elle répartit moins bien les biens, puisque les consommateurs des deux marchés n’ont plus la même valorisation marginale. Les clients du marché ${p1 > p2 ? '2' : '1'} y gagnent, ceux de l’autre marché y perdent.</p>`
        : `<p>Ici, la discrimination permet de servir le marché 2, exclu par le prix unique, sans changer le prix du marché 1 (${numN(p1, 2)} dans les deux cas) : la production augmente de ${numN(q2, 2)}, le profit et le surplus total augmentent, et personne n’y perd. C’est le cas où la discrimination est une amélioration au sens de Pareto.</p>`)
      + methode('<p>Schmalensee (1981) montre qu’une condition nécessaire pour que la discrimination du troisième degré accroisse le surplus total est qu’elle augmente la production totale. Avec des demandes linéaires toutes servies, la production ne change pas et le surplus baisse ; l’ouverture d’un marché exclu par le prix unique est le principal cas favorable.</p>')));
    S.push(plusLoin('<p>Les politiques de prix différenciés de médicaments selon le revenu des pays (tarification « à étages ») reposent sur cette logique : elles permettent de servir des marchés que le prix unique exclurait, à condition d’empêcher les réexportations vers les pays à prix élevés.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

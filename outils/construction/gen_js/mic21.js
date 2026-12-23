/* Générateur mic21 : fusion horizontale dans un oligopole de Cournot, indice de Herfindahl-Hirschman et gains d'efficacité */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = {};
      d.n = pick([3, 3, 4, 4, 5, 6]);
      d.A = d.n * (d.n + 1) * randInt(2, 6);
      d.c = 5 * randInt(2, 10);
      d.a = d.c + d.A;
      if (niv === '1') d.e = 0;
      else {
        const seuil = d.A / (d.n + 1);
        d.e = pick([Math.round(seuil * 0.5), Math.round(seuil * 0.8), Math.round(seuil * 1.4), Math.round(seuil * 2)]);
        if (d.e <= 0 || Math.abs(d.e - seuil) < 1 || d.e >= d.A / 2 || d.e > d.c - 2) continue;
      }
      if (d.a > 400) continue;
      ok = true;
    }
    const n = d.n, A = d.A, a = d.a, c = d.c, e = d.e;
    const sect = pick(['du ciment dans une région', 'des eaux minérales', 'de la distribution de carburant sur une autoroute', 'des engrais azotés']);
    const mots = ['', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six'], nbr = mots[n];
    const autres = n - 2 === 1 ? 'une entreprise' : `${mots[n - 2]} entreprises`;
    const contexte = `Sur le marché ${sect}, ${nbr} entreprises identiques, de coût marginal constant égal à ${c} et sans coût fixe, se font concurrence en quantités face à la demande inverse $P = ${a} - Q$. Deux d’entre elles projettent de fusionner${e > 0 ? `; elles annoncent que la fusion abaissera de ${e} le coût marginal de l’entité fusionnée` : ', sans gain d’efficacité'}.`;
    const questions = [
      'Déterminer l’équilibre de Cournot avant la fusion : quantités, prix, profits et indice de Herfindahl-Hirschman.',
      'Calculer la variation de l’indice que l’autorité de concurrence obtient en additionnant les parts des entreprises qui fusionnent, et situer l’opération par rapport aux seuils des lignes directrices européennes.',
      e > 0 ? 'Déterminer l’équilibre après la fusion. La fusion est-elle profitable ? Le prix baisse-t-il ?' : 'Déterminer l’équilibre après la fusion. La fusion est-elle profitable pour les entreprises qui fusionnent ? Pour les autres ?',
      'Comparer l’indice de Herfindahl-Hirschman d’équilibre après la fusion avec celui que l’autorité avait calculé. Conclure.'
    ];
    if (niv === '2') questions.push('Calculer la variation du surplus des consommateurs et du surplus total. Selon quel critère la fusion devrait-elle être autorisée ?');
    const S = [];
    const q0 = A / (n + 1), P0 = c + q0, pi0 = q0 * q0, s0 = 100 / n, H0 = 10000 / n;
    S.push(boite('1. L’équilibre avant la fusion',
      `<p>D’après la proposition de la page, chaque entreprise produit $q = \\frac{${A}}{${n + 1}} = ${texN(q0, 2)}$, le prix vaut $P = ${c} + ${texN(q0, 2)} = ${texN(P0, 2)}$ et chaque entreprise gagne $\\pi = ${texN(q0, 2)}^{2} = ${texN(pi0, 2)}$. Les parts de marché valent toutes $\\frac{100}{${n}}$, soit ${pc(s0, 2)}, d’où :</p>`
      + formule(`HHI_{0} = ${n}\\times\\left(\\frac{100}{${n}}\\right)^{2} = ${texN(H0, 1)}`)));
    const dH = 2 * s0 * s0, Hs = H0 + dH;
    const verdict = Hs < 1000 ? 'au-dessous de 1 000 : l’opération ne soulève normalement pas de problème' : (Hs <= 2000 ? (dH < 250 ? 'entre 1 000 et 2 000 avec un delta inférieur à 250 : un problème est peu probable' : 'entre 1 000 et 2 000 avec un delta supérieur à 250 : l’opération appelle un examen approfondi') : (dH < 150 ? 'au-dessus de 2 000 avec un delta inférieur à 150 : un problème est peu probable' : 'au-dessus de 2 000 avec un delta supérieur à 150 : l’opération appelle un examen approfondi'));
    S.push(boite('2. Le calcul de l’autorité',
      `<p>L’autorité suppose que l’entité fusionnée conserve la somme des parts des deux entreprises. Dans l’indice, les deux termes $s_{i}^{2}$ et $s_{j}^{2}$ sont alors remplacés par $(s_{i} + s_{j})^{2} = s_{i}^{2} + 2s_{i}s_{j} + s_{j}^{2}$, de sorte que l’indice augmente de $\\Delta HHI = 2 s_{i}s_{j} = 2\\times ${texN(s0, 2)}^{2} = ${texN(dH, 1)}$ et atteint ${numN(Hs, 1)}. L’opération se situe ${verdict}, selon les lignes directrices de 2004.</p>`));
    const P1 = c + (A - e) / n, qM = (A + (n - 1) * e) / n, qO = (A - e) / n, piM = qM * qM, piO = qO * qO;
    const Q1 = qM + (n - 2) * qO, sM = 100 * qM / Q1, sO = 100 * qO / Q1, H1 = sM * sM + (n - 2) * sO * sO;
    S.push(boite('3. L’équilibre après la fusion',
      (e > 0
        ? `<p>Il reste ${mots[n - 1]} entreprises : l’entité fusionnée, de coût ${c - e}, et ${autres} de coût ${c}. Chaque entreprise $i$ maximise $(P - c_{i})\\,q_{i}$, avec $P = ${a} - Q$ ; la condition du premier ordre, $${a} - Q - q_{i} - c_{i} = 0$, s’écrit $q_{i} = P - c_{i}$ : chaque entreprise produit l’écart entre le prix et son coût marginal. En additionnant ces ${mots[n - 1]} égalités, $Q = ${n - 1}P - \\sum c_{i}$, et en remplaçant $Q$ par $${a} - P$, on obtient $${n}P = ${a} + \\sum c_{i}$. La somme des coûts vaut ${(n - 1) * c - e}, d’où le prix d’équilibre $P' = \\frac{${a} + ${(n - 1) * c - e}}{${n}} = ${texN(P1, 2)}$. L’entité fusionnée produit alors $${texN(P1, 2)} - ${c - e} = ${texN(qM, 2)}$, et ${n - 2 === 1 ? 'l’autre entreprise' : 'chacune des autres'} $${texN(P1, 2)} - ${c} = ${texN(qO, 2)}$.</p>`
        : `<p>Sans gain d’efficacité, la fusion se contente de réduire le nombre de concurrents : il reste ${mots[n - 1]} entreprises identiques de coût ${c}. La proposition de la page s’applique avec ${n - 1} entreprises au lieu de ${n} : chacune produit $\\frac{${A}}{${n}} = ${texN(qM, 2)}$ et le prix monte à $P' = ${c} + ${texN(qM, 2)} = ${texN(P1, 2)}$.</p>`)
      + `<p>Le profit de chaque entreprise vaut $(P' - c_{i})\\,q_{i} = q_{i}^{2}$, puisque sa marge est égale à sa production. L’entité fusionnée gagne ainsi ${numN(piM, 2)}, contre ${numN(2 * pi0, 2)} pour les deux entreprises avant la fusion : la fusion est <b>${piM >= 2 * pi0 ? 'profitable' : 'non profitable'}</b>. ${n - 2 === 1 ? 'L’entreprise extérieure' : 'Chaque entreprise extérieure'} gagne ${numN(piO, 2)}, contre ${numN(pi0, 2)} avant.${e === 0 ? ' Les entreprises qui ne fusionnent pas profitent davantage de l’opération que celles qui fusionnent : c’est le paradoxe de Salant, Switzer et Reynolds (1983).' : ''}</p>`
      + (e > 0 ? `<p>Le prix ${P1 < P0 ? 'diminue' : 'augmente'}, car la baisse de coût, ${e}, est ${e > q0 ? 'supérieure' : 'inférieure'} à la marge d’avant la fusion, $P - c = ${texN(q0, 2)}$ : c’est la condition de Farrell et Shapiro (1990) dans le cas linéaire.</p>` : '')));
    S.push(boite('4. Le calcul statique et l’équilibre',
      `<p>La production totale vaut ${numN(Q1, 2)} après la fusion. À l’équilibre, la part de l’entité fusionnée vaut donc $\\frac{${texN(qM, 2)}}{${texN(Q1, 2)}}$, soit ${pc(sM, 1)} et celle de ${n - 2 === 1 ? 'l’autre entreprise' : 'chaque autre entreprise'} ${pc(sO, 1)}, d’où un indice de ${numN(H1, 1)}, contre ${numN(Hs, 1)} dans le calcul statique de l’autorité, qui suppose que l’entité conserve la somme des parts.${e === 0 ? ' L’entité fusionnée perd des parts au profit de ses concurrents, qui accroissent leur production : le calcul statique surestime la hausse de la concentration, mais la hausse du prix est bien réelle.' : (sM > 2 * s0 ? ' Grâce à son avantage de coût, l’entité fusionnée gagne des parts : la concentration augmente plus que ne le prévoit le calcul statique, alors même que le prix peut baisser.' : ' L’indice seul ne dit pas si les consommateurs y gagnent : c’est l’effet sur le prix qui compte.')}</p>`
      + methode('<p>L’indice de Herfindahl-Hirschman est un filtre de première approche. Il ne remplace pas l’analyse des effets sur les prix, qui dépend des gains d’efficacité et de la réaction des concurrents.</p>')));
    if (niv === '2') {
      const sc0 = (n * q0) * (n * q0) / 2, sc1 = Q1 * Q1 / 2, W0 = sc0 + n * pi0, W1 = sc1 + piM + (n - 2) * piO;
      S.push(boite('5. Le bilan pour la collectivité',
        `<p>Le surplus des consommateurs vaut $\\frac{Q^{2}}{2}$ avec cette demande : il passe de ${numN(sc0, 2)} à ${numN(sc1, 2)}. Le surplus total, somme du surplus des consommateurs et des profits, passe de ${numN(W0, 2)} à ${numN(W1, 2)}.</p>`
        + `<p>${sc1 >= sc0 ? 'Les consommateurs y gagnent : la fusion est acceptable selon le critère du bien-être des consommateurs, retenu en Europe, comme selon celui du surplus total.' : (W1 >= W0 ? 'Les consommateurs y perdent, mais le surplus total augmente : la fusion serait autorisée selon le critère du surplus total, défendu par Williamson (1968), et refusée selon celui du bien-être des consommateurs, retenu en Europe.' : 'Les consommateurs et la collectivité y perdent : la fusion doit être refusée, ou autorisée sous conditions, quel que soit le critère retenu.')}</p>`));
    }
    S.push(plusLoin('<p>Farrell et Shapiro (1990) montrent, pour des demandes et des coûts généraux, qu’une fusion ne fait baisser le prix dans un oligopole de Cournot que si elle procure des gains d’efficacité importants ; les autorités de concurrence exigent en outre que ces gains soient vérifiables, propres à la fusion et répercutés sur les consommateurs.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

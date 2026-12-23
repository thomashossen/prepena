/* Générateur mon2 : ratios de fonds propres, de levier et de liquidité d'une banque */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { R: randInt(4, 14) * 10, T: randInt(3, 10) * 10, H: randInt(20, 45) * 10, E: randInt(20, 50) * 10, A: randInt(3, 8) * 10 };
      d.tot = d.R + d.T + d.H + d.E + d.A;
      d.rwa = 0.35 * d.H + d.E + d.A;
      d.cet = Math.round(d.rwa * rnd(0.085, 0.135)); d.at = Math.round(d.rwa * 0.015);
      d.DS = Math.round(d.tot * rnd(0.35, 0.45) / 10) * 10; d.DE = Math.round(d.tot * rnd(0.18, 0.25) / 10) * 10; d.CT = Math.round(d.tot * rnd(0.05, 0.1) / 10) * 10;
      d.LT = d.tot - d.cet - d.at - d.DS - d.DE - d.CT;
      d.ent = randInt(2, 5) * 5; d.per = Math.round(d.cet * rnd(0.15, 0.35));
      d.out = 0.05 * d.DS + 0.4 * d.DE + d.CT - d.ent; d.hq = d.R + d.T; d.lcr = 100 * d.hq / d.out;
      d.r1 = 100 * d.cet / d.rwa; d.obj = 10;
      ok = d.LT > 20 && d.out > 40 && d.r1 > 8.2 && d.lcr > 80 && d.lcr < 200 && Math.abs(d.r1 - 7) > 1 && (d.cet - d.per) / (d.rwa - d.per) < d.cet / d.rwa;
    }
    const lev = 100 * (d.cet + d.at) / d.tot;
    const m45 = (d.cet - 0.045 * d.rwa) / (1 - 0.045), m7 = (d.cet - 0.07 * d.rwa) / (1 - 0.07);
    const c1 = d.cet - d.per, w1 = d.rwa - d.per, r2 = 100 * c1 / w1, cible = d.r1, wC = c1 / (cible / 100), del = w1 - wC;
    const contexte = 'Le bilan simplifié d’une banque est donné ci-dessous, en milliards d’euros.';
    const tableau = tab(['Actif', 'Montant', 'Pondération'], [
      ['Réserves auprès de la banque centrale', num(d.R), '0 %'], ['Obligations d’État', num(d.T), '0 %'], ['Prêts immobiliers', num(d.H), '35 %'],
      ['Prêts aux entreprises', num(d.E), '100 %'], ['Autres actifs', num(d.A), '100 %'], ['Total', num(d.tot), '']
    ]) + tab(['Passif', 'Montant', 'Taux de fuite'], [
      ['Dépôts des particuliers', num(d.DS), '5 %'], ['Dépôts des entreprises', num(d.DE), '40 %'], ['Dette de marché à moins de 30 jours', num(d.CT), '100 %'],
      ['Dette à long terme', num(d.LT), '0 %'], ['Fonds propres additionnels de catégorie 1', num(d.at), ''], ['Fonds propres de base de catégorie 1', num(d.cet), ''], ['Total', num(d.tot), '']
    ]);
    const info = `Le taux de fuite est la part des ressources qui partirait en 30 jours dans un scénario de crise. Dans ce scénario, la banque recevrait aussi ${num(d.ent)} milliards d’euros de remboursements. Les réserves et les obligations d’État sont des actifs liquides de haute qualité.`;
    const questions = [
      'Calculer les actifs pondérés par les risques, le ratio de fonds propres de base (CET1) et le ratio de levier. La banque respecte-t-elle les minima de 7 % (coussin de conservation compris) et de 3 % ?',
      'Quelle perte sur ses prêts aux entreprises la banque peut-elle subir avant de descendre à 7 %, puis à 4,5 % de CET1 ?',
      `Une récession lui fait perdre ${num(d.per)} milliards d’euros sur ces prêts. Calculer le nouveau ratio. De combien devrait-elle réduire ses prêts aux entreprises pour retrouver son ratio initial sans augmentation de capital ? Quel problème cela pose-t-il ?`,
      'Calculer le ratio de liquidité à court terme (LCR). Commenter.',
      'Pourquoi imposer à la fois un ratio pondéré et un ratio de levier ?'
    ];
    const s = [];
    s.push(boite('1. Solvabilité',
      `<p>Chaque actif compte à proportion de son risque. Les réserves et la dette publique ne consomment pas de fonds propres. Les actifs pondérés par les risques (APR) valent :</p>`
      + formule(`\\text{APR} = 0{,}35\\times ${texN(d.H, 0)}+${texN(d.E, 0)}+${texN(d.A, 0)} = ${texN(d.rwa, 1)}`)
      + `<p>Le ratio CET1 vaut $\\frac{${texN(d.cet, 0)}}{${texN(d.rwa, 1)}}\\approx ${texN(d.r1, 1)}\\ \\%$, au-dessus de 7 %. Le ratio de levier rapporte les fonds propres de catégorie 1 au total des actifs, sans pondération : $\\frac{${texN(d.cet, 0)}+${texN(d.at, 0)}}{${texN(d.tot, 0)}}\\approx ${texN(lev, 1)}\\ \\%$, ${lev >= 3 ? 'au-dessus' : 'au-dessous'} de 3 %. ${lev >= 3 ? 'La banque respecte les deux exigences.' : 'La banque respecte la première exigence, mais pas la seconde : ses actifs peu pondérés sont trop nombreux.'}</p>`));
    s.push(boite('2. La capacité d’absorption des pertes',
      `<p>Une perte $L$ réduit d’autant les fonds propres, mais aussi l’encours de prêts, pondéré à 100 %. Le ratio devient $\\frac{${texN(d.cet, 0)}-L}{${texN(d.rwa, 1)}-L}$. Il atteint 7 % lorsque $${texN(d.cet, 0)}-L = 0{,}07\\,(${texN(d.rwa, 1)}-L)$, soit :</p>`
      + formule(`L = \\frac{${texN(d.cet, 0)}-0{,}07\\times ${texN(d.rwa, 1)}}{0{,}93} \\approx ${texN(m7, 1)}`)
      + `<p>milliards d’euros. Le même calcul avec 4,5 % donne $L\\approx ${texN(m45, 1)}$ milliards, soit ${pc(100 * m45 / d.E, 1)} de l’encours de prêts aux entreprises. Entre les deux seuils, la banque puise dans son coussin de conservation : elle n’est pas en faillite, mais elle ne peut plus distribuer librement ses bénéfices.</p>`));
    s.push(boite('3. Un choc et ses effets',
      `<p>Après la perte, les fonds propres sont de ${num(c1)} milliards, les actifs pondérés de ${numN(w1, 1)} milliards et le ratio de ${pc(r2, 1)}. Pour revenir à ${pc(d.r1, 1)} sans capital nouveau, les actifs pondérés doivent tomber à $\\frac{${texN(d.cet, 0)}-${texN(d.per, 0)}}{${texN(d.r1 / 100, 4)}}\\approx ${texN(wC, 0)}$ milliards, ce qui suppose de réduire les prêts aux entreprises de ${numN(del, 0)} milliards supplémentaires.</p>`
      + `<p>Une perte de ${num(d.per)} milliards entraîne ainsi une contraction du crédit ${numN(del / d.per, 1)} fois plus grande. Si toutes les banques réagissent de même pendant la récession, les entreprises manquent de financement et la récession s’aggrave : la règle est procyclique. C’est la raison d’être des coussins, constitués quand tout va bien pour être utilisés dans les mauvaises périodes.</p>`));
    s.push(boite('4. Liquidité',
      `<p>Les sorties nettes en 30 jours valent :</p>`
      + formule(`0{,}05\\times ${texN(d.DS, 0)}+0{,}4\\times ${texN(d.DE, 0)}+${texN(d.CT, 0)}-${texN(d.ent, 0)} = ${texN(d.out, 1)}`)
      + `<p>milliards d’euros, et les actifs liquides $${texN(d.R, 0)}+${texN(d.T, 0)} = ${texN(d.hq, 0)}$ milliards. Le ratio de liquidité à court terme vaut donc $\\frac{${texN(d.hq, 0)}}{${texN(d.out, 1)}}\\approx ${texN(d.lcr, 0)}\\ \\%$. ${d.lcr >= 100 ? 'La banque tiendrait plus de 30 jours sans aide extérieure, comme l’exige la réglementation.' : `Il manque ${numN(d.out - d.hq, 1)} milliards d’actifs liquides pour atteindre les 100 % exigés : la banque doit vendre des prêts, allonger sa dette ou attirer des dépôts stables.`} Une banque solvable peut néanmoins tomber faute de liquidités si les retraits dépassent le scénario : en mars 2023, les déposants de Silicon Valley Bank ont tenté de retirer en un jour bien plus que ces hypothèses.</p>`));
    s.push(boite('5. Deux ratios complémentaires',
      `<p>Le ratio pondéré décourage la prise de risque, mais il dépend de pondérations fixées par la réglementation ou calculées par les banques elles-mêmes, qui peuvent être trop faibles : la dette publique, pondérée à zéro, n’est pas sans risque. Le ratio de levier ne distingue pas les actifs, donc il ne peut pas être contourné de cette façon ; mais, seul, il inciterait à choisir les actifs les plus risqués, puisqu’ils demandent autant de fonds propres que les autres. Le second sert de filet de sécurité au premier.</p>`));
    return { contexte: contexte, tableau: tableau, info: info, questions: questions, corrige: s.join('') };
  }
};

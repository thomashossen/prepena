/* Générateur mic11 : le marché des citrons d'Akerlof avec une qualité uniforme, et l'effet d'une information partielle */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    // marché de qualités uniformes sur [u, v] : prix d'équilibre min(v, βu/(2 − β)) ; facteur r = β/(2 − β)
    const BETAS = [[1.2, 1.5], [1.5, 3], [1.6, 4]];
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      [d.beta, d.r] = pick(BETAS);
      d.L = pick([0, 1, 2, 2, 3, 4, 5, 6]);
      d.H = d.L + randInt(6, 24);
      d.p = Math.min(d.H, d.r * d.L);
      if (d.L > 0 && d.p >= d.H) continue;                   // on veut une sélection adverse effective
      if (niv === '2') {
        d.s = randInt(d.L + 2, d.H - 2);
        d.p1 = Math.min(d.s, d.r * d.L); d.p2 = Math.min(d.H, d.r * d.s);
        if (d.L === 0 && d.s < 3) continue;
        if (d.p2 <= d.s + 0.5 && d.p2 < d.H) continue;
      }
      ok = true;
    }
    const beta = d.beta, r = d.r, L = d.L, H = d.H, ps = d.p;
    const objet = pick([['voitures d’occasion', 'mises', 'proposées'], ['scooters d’occasion', 'mis', 'proposés'], ['bateaux de plaisance d’occasion', 'mis', 'proposés']]);
    const qual = L === 0 ? `entre 0 et ${numN(H, 0)}` : `entre ${numN(L, 0)} et ${numN(H, 0)}`;
    const contexte = `La qualité $q$ des ${objet[0]} ${objet[1]} en vente est répartie uniformément ${qual}, en milliers d’euros, et chaque vendeur connaît la qualité de son véhicule. Un vendeur valorise son véhicule à $q$ et accepte de le vendre si le prix est au moins égal à $q$. Les acheteurs, nombreux et neutres au risque, valorisent un véhicule de qualité $q$ à $${texN(beta, 1)}\\,q$, mais ils n’observent pas la qualité : ils sont prêts à payer $${texN(beta, 1)}$ fois la qualité moyenne des véhicules ${objet[2]}, et la concurrence entre eux porte le prix au niveau de cette disposition à payer.`;
    const questions = [
      'Que se passerait-il si la qualité était observable ? Calculer le gain moyen des échanges par véhicule existant.',
      `Pour un prix $p$ compris entre ${numN(L, 0)} et ${numN(H, 0)}, quels véhicules sont mis en vente et quelle est leur qualité moyenne ? Combien les acheteurs sont-ils prêts à payer ?`,
      'En déduire le prix d’équilibre, la part des véhicules échangés et leur qualité moyenne. Commenter.',
      'Quelle part des gains de l’échange l’asymétrie d’information fait-elle perdre ?'
    ];
    if (niv === '2') questions.push(`Un contrôle technique obligatoire révèle désormais si la qualité d’un véhicule est inférieure ou supérieure à ${numN(d.s, 0)}, sans la révéler plus précisément. Déterminer l’équilibre de chacun des deux segments ainsi créés et la part des gains de l’échange réalisée. Commenter.`);
    const S = [];
    const Wmax = (beta - 1) * (L + H) / 2;
    S.push(boite('1. Avec une qualité observable',
      `<p>Chaque véhicule de qualité $q$ vaut $${texN(beta, 1)}q$ pour un acheteur et $q$ pour son vendeur : l’échange crée un gain de $${texN(beta - 1, 1)}q > 0$ pour tout $q > 0$. Lorsque la qualité est observable, chaque qualité a son propre marché et son propre prix, compris entre $q$ et $${texN(beta, 1)}q$ : tous les véhicules sont vendus. Les qualités étant uniformes entre ${numN(L, 0)} et ${numN(H, 0)}, de densité $\\frac{1}{${H - L}}$, le gain moyen par véhicule est la moyenne de $${texN(beta - 1, 1)}q$, c’est-à-dire $${texN(beta - 1, 1)}$ fois la qualité moyenne :</p>`
      + formule(`\\frac{1}{${H - L}}\\int_{${L}}^{${H}}${texN(beta - 1, 1)}\\,q\\,\\mathrm{d}q = ${texN(beta - 1, 1)}\\times\\frac{${L} + ${H}}{2} = ${texN(Wmax, 2)}`)
      + `<p>soit ${numN(Wmax, 2)} milliers d’euros.</p>`));
    S.push(boite('2. L’offre et la disposition à payer',
      `<p>Au prix $p$, seuls les vendeurs dont la qualité ne dépasse pas $p$ acceptent de vendre : les véhicules proposés ont une qualité uniforme entre ${numN(L, 0)} et $p$, de moyenne $\\frac{${L} + p}{2}$. Les acheteurs sont prêts à payer :</p>`
      + formule(`${texN(beta, 1)}\\times\\frac{${L} + p}{2} = ${L === 0 ? '' : texN(beta * L / 2, 2) + ' + '}${texN(beta / 2, 2)}\\,p`)
      + `<p>Une baisse du prix d’un millier d’euros réduit la qualité moyenne proposée d’un demi-millier : c’est la sélection adverse, le prix déterminant la qualité des biens offerts.</p>`));
    let rep3;
    if (L === 0) {
      rep3 = `<p>La disposition à payer, $${texN(beta / 2, 2)}\\,p$, est inférieure à $p$ pour tout prix positif, puisque $${texN(beta, 1)} \\lt 2$ : aucun prix positif ne permet d’échanger. Le marché disparaît entièrement, alors que tous les échanges seraient avantageux : à chaque prix, les meilleurs vendeurs se retirent, la qualité moyenne baisse, et la disposition à payer avec elle.</p>`;
    } else {
      rep3 = `<p>À l’équilibre, le prix égale la disposition à payer des acheteurs pour les véhicules qu’il attire. Si le prix était inférieur à cette disposition à payer, des acheteurs insatisfaits le feraient monter ; s’il lui était supérieur, aucun acheteur n’accepterait de payer autant. On écrit donc $p = ${texN(beta * L / 2, 2)} + ${texN(beta / 2, 2)}\\,p$, soit, en regroupant les termes en $p$, $\\left(1 - ${texN(beta / 2, 2)}\\right)p = ${texN(beta * L / 2, 2)}$ :</p>`
        + formule(`p^{*} = \\frac{${texN(beta, 1)}\\times ${L}}{2 - ${texN(beta, 1)}} = ${texN(ps, 2)}`)
        + `<p>Seuls les véhicules de qualité inférieure à ${numN(ps, 2)} sont échangés, soit ${pc(100 * (ps - L) / (H - L), 1)} du parc, pour une qualité moyenne de ${numN((L + ps) / 2, 2)} contre ${numN((L + H) / 2, 2)} pour l’ensemble. Le marché ne disparaît pas, parce que la qualité minimale est positive, mais les meilleurs véhicules en sont exclus : leurs propriétaires ne peuvent pas faire reconnaître leur qualité.</p>`;
    }
    S.push(boite('3. L’équilibre', rep3));
    const gain = (beta - 1) * (ps * ps - L * L) / (2 * (H - L));
    if (L === 0) S.push(boite('4. La perte due à l’asymétrie', `<p>Aucun échange n’a lieu : l’asymétrie d’information détruit la totalité du gain potentiel de ${numN(Wmax, 2)} milliers d’euros par véhicule.</p>`
      + methode(`<p>Le résultat ne repose sur aucune irrationalité : chaque agent tire le meilleur parti de l’information dont il dispose. La sélection adverse est d’autant plus forte que l’écart entre les valorisations des acheteurs et des vendeurs est faible ($\\beta$ proche de 1) et que la qualité est dispersée.</p>`)));
    else S.push(boite('4. La perte due à l’asymétrie',
      `<p>Seuls les échanges des véhicules de qualité comprise entre ${numN(L, 0)} et ${numN(ps, 2)} ont lieu. Chacun crée le gain $${texN(beta - 1, 1)}\\,q$, et la densité des qualités vaut $\\frac{1}{${H - L}}$ sur l’intervalle de ${numN(L, 0)} à ${numN(H, 0)}. Le gain moyen réalisé par véhicule existant s’obtient en intégrant ce gain sur les seules qualités échangées, à l’aide de la primitive $\\frac{q^{2}}{2}$ :</p>`
      + formule(`\\frac{1}{${H - L}}\\int_{${L}}^{${texN(ps, 2)}}${texN(beta - 1, 1)}\\,q\\,\\mathrm{d}q = \\frac{${texN(beta - 1, 1)}\\left(${texN(ps, 2)}^{2} - ${L}^{2}\\right)}{2\\times ${H - L}} = ${texN(gain, 2)}`)
      + `<p>soit ${pc(100 * gain / Wmax, 1)} du gain potentiel : l’asymétrie d’information détruit ${pc(100 * (1 - gain / Wmax), 1)} des gains de l’échange.</p>`
      + methode(`<p>Le résultat ne repose sur aucune irrationalité : chaque agent tire le meilleur parti de l’information dont il dispose. La sélection adverse est d’autant plus forte que l’écart entre les valorisations des acheteurs et des vendeurs est faible ($\\beta$ proche de 1) et que la qualité est dispersée.</p>`)));
    if (niv === '2') {
      const s = d.s, p1 = d.p1, p2 = d.p2;
      const prix1 = p1 < s ? p1 : beta * (L + s) / 2, prix2 = p2 < H ? p2 : beta * (s + H) / 2;
      const g1 = (beta - 1) * (p1 * p1 - L * L) / (2 * (H - L)), g2 = (beta - 1) * (p2 * p2 - s * s) / (2 * (H - L));
      const seg = (u, v, pe, prix, nomSeg) => (pe < v
        ? `<p>Sur le segment ${nomSeg}, de qualités uniformes entre ${numN(u, 0)} et ${numN(v, 0)}, le raisonnement précédent donne $p = \\frac{${texN(beta, 1)}\\times ${u}}{2 - ${texN(beta, 1)}} = ${texN(pe, 2)}$${u === 0 ? ' : le segment disparaît' : ' : seuls les véhicules de qualité inférieure à ' + numN(pe, 2) + ' y sont échangés'}.</p>`
        : `<p>Sur le segment ${nomSeg}, de qualités uniformes entre ${numN(u, 0)} et ${numN(v, 0)}, les acheteurs sont prêts à payer $${texN(beta, 1)}\\times\\frac{${u} + ${v}}{2} = ${texN(prix, 2)}$ pour l’ensemble des véhicules, plus que la valeur du meilleur d’entre eux : tous sont échangés, à ce prix.</p>`);
      S.push(boite('5. Une information partielle',
        seg(L, s, p1, prix1, 'inférieur') + seg(s, H, p2, prix2, 'supérieur')
        + `<p>Le gain moyen réalisé par véhicule existant vaut ${numN(g1, 2)} + ${numN(g2, 2)} = ${numN(g1 + g2, 2)}, soit ${pc(100 * (g1 + g2) / Wmax, 1)} du gain potentiel, contre ${pc(100 * gain / Wmax, 1)} sans contrôle. En séparant les véhicules en deux classes, le contrôle réduit la dispersion des qualités au sein de chaque segment, ce qui atténue la sélection adverse : une information même grossière, si elle est fiable, rouvre des marchés que l’asymétrie avait fermés.</p>`));
    }
    S.push(plusLoin('<p>Les institutions qui réduisent la sélection adverse sont nombreuses : garanties offertes par les vendeurs professionnels, réputation des marques et des plateformes, certification par un tiers, obligations d’information comme le contrôle technique ou le diagnostic de performance énergétique des logements. Akerlof (1970) appliquait déjà le raisonnement à l’assurance santé des personnes âgées et au crédit dans les pays en développement.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

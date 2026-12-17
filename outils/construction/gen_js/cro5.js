/* Générateur cro5 : coût d'usage du logement, acheter ou louer, prix d'équilibre (section 5.4.3.2) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { P: pick([240, 280, 320, 360, 400, 450]), R: pick([900, 1000, 1100, 1200, 1300, 1500]), i: pick([1, 1.5, 2, 2.5]), tf: pick([0.5, 0.8, 1]),
        de: pick([1.5, 2]), rho: pick([1, 1.5, 2]), ge: pick([0, 0.5, 1]), di: pick([1.5, 2, 2.5, 3]), dge: pick([0.5, 1]),
        a: pick([100, 150, 200]), eD: pick([0.4, 0.5, 0.6]), eS: pick([0.1, 0.2, 0.3]) };
      d.u = (d.i + d.tf + d.de + d.rho - d.ge) / 100;
      if (d.u < 0.03 || d.u > 0.07) continue;
      ok = true;
    }
    const P = d.P, R = d.R, u = d.u;
    const ville = pick(['une métropole régionale', 'une ville moyenne', 'la proche banlieue d’une grande ville']);
    const contexte = `Un appartement situé dans ${ville} se vend ${numN(P * 1000, 0)} euros et se loue ${numN(R, 0)} euros par mois. Le taux d’intérêt réel est de ${pc(d.i, 1)} ; la taxe foncière représente ${pc(d.tf, 1)} du prix par an, l’entretien et la dépréciation ${pc(d.de, 1)}, et les acheteurs exigent une prime de risque et d’illiquidité de ${pc(d.rho, 1)}. Ils anticipent une appréciation réelle des prix de ${pc(d.ge, 1)} par an.`;
    const questions = [
      'Calculer le coût d’usage annuel du logement pour un propriétaire occupant et le comparer au loyer. Vaut-il mieux acheter ou louer ?',
      'Quel est le prix d’équilibre compatible avec le loyer ? Calculer le ratio prix sur loyer observé et l’écart du prix à son niveau d’équilibre.',
      `Le taux d’intérêt réel augmente de ${numN(d.di, 1)} points. De combien le prix d’équilibre baisse-t-il à loyer inchangé ?`
    ];
    if (niv === '2') questions.push(`En plus de la hausse des taux, l’appréciation anticipée baisse de ${numN(d.dge, 1)} point. Calculer la baisse totale du prix d’équilibre. Puis, sur le marché locatif, l’État verse une aide de ${d.a} euros par mois aux locataires ; les élasticités de la demande et de l’offre de logements locatifs valent ${numN(d.eD, 1)} et ${numN(d.eS, 1)}. Quelle part de l’aide est captée par les bailleurs ?`);
    const S = [];
    const cu = u * P * 1000, loyer = 12 * R;
    S.push(boite('1. Coût d’usage et choix d’acheter ou de louer',
      `<p>Détenir le logement coûte chaque année le rendement auquel on renonce sur le capital immobilisé, la taxe foncière, l’entretien et la prime de risque, dont on retranche la plus-value espérée. Le coût d’usage, en proportion du prix, vaut :</p>`
      + formule(`u = i + \\tau + \\delta + \\rho - g^{e} = ${texN(d.i, 1)} + ${texN(d.tf, 1)} + ${texN(d.de, 1)} + ${texN(d.rho, 1)} - ${texN(d.ge, 1)} = ${texN(100 * u, 1)}\\ \\%`)
      + `<p>En multipliant ce taux par le prix du logement, ${numN(P, 0)} milliers d’euros, on obtient le coût d’usage annuel : $${texN(u, 3)}\\times ${texN(P * 1000, 0)} = ${texN(cu, 0)}$ euros par an. Le loyer mensuel de ${numN(R, 0)} euros représente $12\\times ${texN(R, 0)} = ${texN(loyer, 0)}$ euros par an. ${cu < loyer ? 'Acheter coûte moins cher que louer : le logement est bon marché au regard de son loyer.' : 'Louer coûte moins cher qu’acheter : au prix actuel, le logement est cher au regard de son loyer.'}</p>`));
    const Peq = loyer / u / 1000, pr = P * 1000 / loyer;
    S.push(boite('2. Prix d’équilibre et ratio prix sur loyer',
      `<p>À l’équilibre, être propriétaire ou locataire doit coûter la même chose ; sinon, tous les ménages voudraient acheter, ce qui ferait monter les prix, ou tous voudraient louer, ce qui les ferait baisser. Le loyer annuel égale donc le coût d’usage, $12R = uP$, et l’on en tire le prix compatible avec le loyer en divisant par $u$ :</p>`
      + formule(`P^{*} = \\frac{12R}{u} = \\frac{${texN(loyer, 0)}}{${texN(u, 3)}} = ${texN(Peq, 1)}\\ \\text{milliers d’euros}`)
      + `<p>Le ratio prix sur loyer observé vaut $\\frac{P}{12R} = ${texN(pr, 1)}$ ans de loyer, contre $1/u = ${texN(1 / u, 1)}$ à l’équilibre : le prix est ${P > Peq ? 'supérieur' : 'inférieur'} de ${pc(Math.abs(100 * (P / Peq - 1)), 1)} à son niveau d’équilibre.</p>`));
    const u2 = u + d.di / 100, Peq2 = loyer / u2 / 1000;
    S.push(boite('3. La sensibilité aux taux d’intérêt',
      `<p>Le taux d’intérêt entre dans le coût d’usage point pour point : celui-ci passe de ${pc(100 * u, 1)} à ${pc(100 * u2, 1)}, et le prix d’équilibre à $\\frac{${texN(loyer, 0)}}{${texN(u2, 3)}} = ${texN(Peq2, 1)}$ milliers d’euros, soit une baisse de ${pc(100 * (1 - Peq2 / Peq), 1)}. En général, le prix d’équilibre passe de $\\frac{12R}{u}$ à $\\frac{12R}{u + \\Delta i}$ ; le rapport des deux prix vaut $\\frac{u}{u + \\Delta i}$, et la baisse relative $1 - \\frac{u}{u + \\Delta i}$ : elle est d’autant plus forte que le coût d’usage initial est faible, ce qui explique la sensibilité des prix immobiliers aux taux après une longue période de taux bas.</p>`
      + methode('<p>Le ratio prix sur loyer est l’inverse du coût d’usage : une baisse durable des taux réels peut justifier une forte hausse des prix sans aucune bulle, et sa remontée impose mécaniquement une correction, qui passe souvent d’abord par la baisse des volumes de transactions.</p>')));
    if (niv === '2') {
      const u3 = u2 + d.dge / 100, Peq3 = loyer / u3 / 1000, part = d.eD / (d.eD + d.eS);
      S.push(boite('4. Anticipations et aides au logement',
        `<p>La baisse de l’appréciation anticipée accroît encore le coût d’usage, à ${pc(100 * u3, 1)} : le prix d’équilibre tombe à ${numN(Peq3, 1)} milliers d’euros, soit une baisse totale de ${pc(100 * (1 - Peq3 / Peq), 1)}. Les anticipations amplifient ainsi les chocs de taux.</p>`
        + `<p>Sur le marché locatif, l’aide déplace la demande des locataires vers le haut de ${d.a} euros, puisqu’ils sont prêts à payer ${d.a} euros de plus pour le même logement. Comme pour un impôt, la répartition de ce gain entre locataires et bailleurs dépend des élasticités : le loyer monte jusqu’à ce que l’offre supplémentaire égale la demande supplémentaire, ce qui l’accroît d’une fraction $\\frac{\\varepsilon_{D}}{\\varepsilon_{D} + \\varepsilon_{S}}$ de l’aide, les élasticités étant prises en valeur absolue. Le loyer d’équilibre augmente ainsi de $\\frac{\\varepsilon_{D}}{\\varepsilon_{D} + \\varepsilon_{S}}\\,a = \\frac{${texN(d.eD, 1)}}{${texN(d.eD + d.eS, 1)}}\\times ${d.a} = ${texN(part * d.a, 1)}$ euros : les bailleurs captent ${pc(100 * part, 0)} de l’aide, d’autant plus que l’offre est rigide. C’est l’ordre de grandeur trouvé pour la France par Fack (2005), 78 centimes par euro d’aide pour les ménages à bas revenus.</p>`));
    }
    S.push(plusLoin('<p>Le coût d’usage est un concept de long terme : à court terme, les prix peuvent s’écarter durablement de leur niveau d’équilibre si les anticipations d’appréciation s’auto-entretiennent, ce qui est la définition d’une bulle.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

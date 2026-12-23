/* Générateur cro10 : Harrod-Domar, taux garanti, taux naturel et instabilité */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { s: pick([12, 15, 16, 18, 20, 21, 24]), v: pick([3, 4, 5, 6]), Y: randInt(5, 20) * 100, n: pick([0.5, 1, 1.5, 2]), m: pick([1, 1.5, 2, 2.5]), e: pick([0.5, 1]) };
      d.gw = d.s / d.v; d.gn = d.n + d.m;
      ok = Math.abs(d.gw - d.gn) >= 0.5 && d.gw >= 2 && d.gw <= 7 && Math.abs(arr(d.gw, 2) - d.gw) < 1e-9;
    }
    const I0 = d.s / 100 * d.Y, dC = I0 / d.v, I1 = I0 * (1 + d.gw / 100), Y1 = I1 / (d.s / 100);
    const ge = d.gw + d.e, vx = d.s / ge, geb = d.gw - d.e, vb = d.s / geb;
    const contexte = `Dans une économie fermée, sans État, les ménages épargnent ${pc(d.s, 0)} de leur revenu, et il faut ${num(d.v)} euros de capital pour accroître la capacité de production d’un euro par an. Le revenu initial est de ${num(d.Y)} milliards d’euros, et toutes les capacités sont utilisées. La population active augmente de ${pc(d.n, 1)} par an et la productivité du travail de ${pc(d.m, 1)}. On néglige la dépréciation.`;
    const questions = [
      'Calculer l’investissement initial, la hausse de la capacité de production qu’il permet et le taux de croissance qui maintient le plein emploi des capacités.',
      'Que se passe-t-il l’année suivante si l’investissement reste au même niveau ? Expliquer le double rôle de l’investissement.',
      `Le taux de croissance effectif s’établit à ${pc(ge, 2)}, puis, dans un second scénario, à ${pc(geb, 2)}. Calculer le coefficient de capital constaté dans chaque cas. Comment réagissent les entreprises ?`,
      'Calculer le taux de croissance naturel. Le comparer au taux garanti et décrire la situation du marché du travail et des capacités. Quel taux d’épargne assurerait l’équilibre ?',
      'Comment le modèle de Solow lève-t-il cette difficulté ?'
    ];
    const S = [];
    S.push(boite('1. Le taux de croissance garanti',
      `<p>L’épargne est égale à l’investissement, donc $I = sY = ${texN(d.s / 100, 2)}\\times ${texN(d.Y, 0)} = ${texN(I0, 0)}$ milliards d’euros. Ce capital supplémentaire accroît la capacité de $\\frac{I}{v} = \\frac{${texN(I0, 0)}}{${texN(d.v, 0)}} = ${texN(dC, 1)}$ milliards. Pour qu’elle soit utilisée, la demande doit augmenter d’autant, soit au taux :</p>`
      + formule(`g^w = \\frac{I/v}{Y} = \\frac{s}{v} = \\frac{${texN(d.s, 0)}\\ \\%}{${texN(d.v, 0)}} = ${texN(d.gw, 2)}\\ \\%`)
      + `<p>Or la demande vaut $Y = \\frac{I}{s}$ : elle n’augmente de ${pc(d.gw, 2)} que si l’investissement augmente lui aussi de ${pc(d.gw, 2)}, à ${numN(I1, 2)} milliards. Le revenu atteint alors $\\frac{${texN(I1, 2)}}{${texN(d.s / 100, 2)}} = ${texN(Y1, 1)}$ milliards, exactement la nouvelle capacité.</p>`));
    S.push(boite('2. Le double rôle de l’investissement',
      `<p>Si l’investissement reste à ${numN(I0, 0)} milliards, la demande reste à $\\frac{${texN(I0, 0)}}{${texN(d.s / 100, 2)}} = ${texN(d.Y, 0)}$ milliards, alors que la capacité est passée à ${numN(d.Y + dC, 1)} milliards : ${numN(dC, 1)} milliards de capacités, soit ${pc(100 * dC / (d.Y + dC), 1)}, sont inutilisées. L’investissement soutient la demande par son <i>niveau</i>, à travers le multiplicateur $\\frac{1}{s}$, mais il accroît l’offre dès qu’il est <i>positif</i>. Il ne suffit donc pas qu’il se maintienne : il doit augmenter sans cesse, ce qui est la condition de Domar.</p>`));
    S.push(boite('3. L’instabilité',
      `<p>Comme $gv = s$ est toujours vérifié après coup, le coefficient de capital constaté est $v = \\frac{s}{g}$. Avec une croissance de ${pc(ge, 2)}, il vaut $\\frac{${texN(d.s, 0)}}{${texN(ge, 2)}}\\approx ${texN(vx, 2)}$, moins que les ${num(d.v)} désirés : les entreprises manquent d’équipements et voient leurs stocks se vider. Elles investissent davantage, ce qui accroît la demande et éloigne encore la croissance du taux garanti.</p>`
      + `<p>Avec une croissance de ${pc(geb, 2)}, le coefficient constaté est de $\\frac{${texN(d.s, 0)}}{${texN(geb, 2)}}\\approx ${texN(vb, 2)}$ : les équipements sont excédentaires, les entreprises réduisent leur investissement, la demande ralentit et l’excès de capital s’aggrave. Dans les deux cas, la réaction individuelle, rationnelle, amplifie l’écart : l’équilibre est instable, sur le « fil du rasoir ».</p>`));
    const sn = d.v * d.gn;
    S.push(boite('4. Le taux naturel',
      `<p>La production ne peut durablement croître plus vite que la population active et sa productivité : $g^n\\approx ${texN(d.n, 1)}\\ \\%+${texN(d.m, 1)}\\ \\% = ${texN(d.gn, 1)}\\ \\%$. ${d.gw > d.gn ? `Il est inférieur au taux garanti, ${pc(d.gw, 2)}. L’économie bute sur le manque de main-d’œuvre : elle ne peut pas croître assez vite pour utiliser les capacités que son épargne lui fait construire. Le capital devient excédentaire et l’investissement recule : c’est une tendance à la stagnation par excès d’épargne.` : `Il dépasse le taux garanti, ${pc(d.gw, 2)}. Même sur le sentier garanti, la production croît moins vite que les emplois à créer : le chômage augmente d’environ ${numN(d.gn - d.gw, 2)} point par an, faute de capital. C’est la situation que l’on prêtait aux pays en développement, et l’argument avancé pour une aide extérieure qui complète l’épargne.`}</p>`
      + `<p>L’égalité $\\frac{s}{v} = g^n$ exigerait un taux d’épargne $s = v\\,g^n = ${texN(d.v, 0)}\\times ${texN(d.gn, 1)}\\ \\% = ${texN(sn, 1)}\\ \\%$, au lieu de ${pc(d.s, 0)}. Rien ne l’assure, puisque l’épargne, la technique et la démographie sont déterminées séparément.</p>`));
    S.push(boite('5. La réponse de Solow',
      `<p>Solow (1956) abandonne l’hypothèse d’un coefficient de capital fixe : le capital et le travail sont substituables. ${d.gw > d.gn ? 'Ici, le capital abondant devient moins cher par rapport au travail, les entreprises utilisent des techniques plus intensives en capital, et $v$ augmente' : 'Ici, le travail abondant devient moins cher par rapport au capital, les entreprises utilisent des techniques moins intensives en capital, et $v$ diminue'} jusqu’à :</p>`
      + formule(`v^* = \\frac{s}{g^n} = \\frac{${texN(d.s, 0)}}{${texN(d.gn, 1)}} \\approx ${texN(d.s / d.gn, 2)}`)
      + `<p>Le taux garanti rejoint alors le taux naturel, et l’équilibre devient stable. La contrepartie est que le taux d’épargne ne détermine plus la croissance de long terme, mais seulement le niveau du revenu par tête.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

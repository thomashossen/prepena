/* Générateur mic30 : tarification d'une plateforme biface */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { a1: randInt(4, 16) * 5, c1: randInt(1, 4) * 5, a2: randInt(8, 24) * 5, c2: randInt(1, 4) * 5, x1: pick([0.1, 0.2, 0.3]), x2: pick([0.7, 0.8, 0.9, 1, 1.1]) };
      d.s = d.x1 + d.x2;
      d.A1 = d.a1 - d.c1; d.A2 = d.a2 - d.c2;
      d.N1 = (2 * d.A1 + d.s * d.A2) / (4 - d.s * d.s); d.N2 = (2 * d.A2 + d.s * d.A1) / (4 - d.s * d.s);
      d.p1 = d.a1 + d.x1 * d.N2 - d.N1; d.p2 = d.a2 + d.x2 * d.N1 - d.N2;
      ok = d.A1 > 10 && d.A2 > 30 && d.p1 < d.c1 - 2 && d.p2 > d.c2 + 5 && d.N1 > 0 && d.N2 > 0 && Math.abs(d.p1) > 1;
    }
    const pl = pick([['Un moteur de recherche', 'les internautes', 'les annonceurs'], ['Un réseau social', 'les utilisateurs', 'les annonceurs'], ['Une application de rencontres professionnelles', 'les candidats', 'les recruteurs'], ['Une console de jeux', 'les joueurs', 'les éditeurs']]);
    const pi = (d.p1 - d.c1) * d.N1 + (d.p2 - d.c2) * d.N2;
    const n10 = d.A1 / 2, n20 = d.A2 / 2, p10 = (d.a1 + d.c1) / 2, p20 = (d.a2 + d.c2) / 2;
    const contexte = `${pl[0]}, en situation de monopole, met en relation ${pl[1]} (groupe 1) et ${pl[2]} (groupe 2). En notant $N_1$ et $N_2$ le nombre d’adhérents de chaque groupe, en millions, et $p_1$ et $p_2$ les prix d’adhésion, en euros, les adhésions vérifient $N_1 = ${texN(d.a1, 0)}+${texN(d.x1, 1)}\\,N_2-p_1$ et $N_2 = ${texN(d.a2, 0)}+${texN(d.x2, 1)}\\,N_1-p_2$. Un adhérent coûte ${num(d.c1)} euros dans le groupe 1 et ${num(d.c2)} euros dans le groupe 2.`;
    const questions = [
      'Interpréter les coefficients de $N_2$ dans la première équation et de $N_1$ dans la seconde. Quel groupe valorise le plus la présence de l’autre ?',
      'Exprimer le profit de la plateforme en fonction de $N_1$ et de $N_2$ seulement.',
      'Déterminer les nombres d’adhérents et les prix qui maximisent le profit.',
      'Quels seraient les prix si les deux groupes étaient indifférents l’un à l’autre ? En déduire l’effet des externalités croisées.',
      'Une autorité de la concurrence relève que le prix payé par le groupe 1 est inférieur au coût. Peut-elle en conclure à une prédation ?'
    ];
    const s = [];
    s.push(boite('1. Des externalités croisées',
      `<p>À prix donné, un million d’adhérents de plus dans le groupe 2 attire ${numN(d.x1, 1)} million d’adhérents dans le groupe 1, et un million de plus dans le groupe 1 en attire ${numN(d.x2, 1)} dans le groupe 2. Ces coefficients mesurent les externalités croisées $\\alpha_1$ et $\\alpha_2$. C’est le groupe 2, ${pl[2]}, qui valorise le plus la présence de l’autre : c’est pour toucher ${pl[1]} qu’il rejoint la plateforme.</p>`));
    s.push(boite('2. Le profit',
      `<p>Il est plus simple de raisonner sur les quantités. Les équations d’adhésion donnent les prix, $p_1 = ${texN(d.a1, 0)}+${texN(d.x1, 1)}N_2-N_1$ et $p_2 = ${texN(d.a2, 0)}+${texN(d.x2, 1)}N_1-N_2$. En reportant dans $\\Pi = (p_1-${texN(d.c1, 0)})N_1+(p_2-${texN(d.c2, 0)})N_2$, les deux termes croisés s’additionnent :</p>`
      + formule(`\\Pi = ${texN(d.A1, 0)}N_1+${texN(d.A2, 0)}N_2+${texN(d.s, 1)}N_1N_2-N_1^2-N_2^2`)
      + `<p>Seule la somme des deux externalités, $${texN(d.x1, 1)}+${texN(d.x2, 1)} = ${texN(d.s, 1)}$, compte pour le profit : peu importe à la plateforme lequel des deux groupes bénéficie de l’autre, puisqu’elle peut faire payer l’un ou l’autre.</p>`));
    s.push(boite('3. L’optimum de la plateforme',
      `<p>Les dérivées partielles s’annulent lorsque :</p>`
      + formule(`\\begin{cases}2N_1 = ${texN(d.A1, 0)}+${texN(d.s, 1)}N_2\\\\ 2N_2 = ${texN(d.A2, 0)}+${texN(d.s, 1)}N_1\\end{cases}`)
      + `<p>La somme des externalités étant inférieure à 2, le profit est concave et ce système donne bien un maximum. En remplaçant $N_2$ par $\\frac{${texN(d.A2, 0)}+${texN(d.s, 1)}N_1}{2}$ dans la première équation et en multipliant par 2 :</p>`
      + formule(`N_1 = \\frac{2\\times ${texN(d.A1, 0)}+${texN(d.s, 1)}\\times ${texN(d.A2, 0)}}{4-${texN(d.s, 1)}^2} = \\frac{${texN(2 * d.A1 + d.s * d.A2, 1)}}{${texN(4 - d.s * d.s, 2)}} \\approx ${texN(d.N1, 1)}`)
      + `<p>puis $N_2\\approx ${texN(d.N2, 1)}$. Les prix s’en déduisent : $p_1\\approx ${texN(d.p1, 1)}$ euro${Math.abs(d.p1) >= 2 ? 's' : ''} et $p_2\\approx ${texN(d.p2, 1)}$ euros, pour un profit de ${numN(pi, 0)} millions d’euros. ${d.p1 < 0 ? 'Le prix du groupe 1 est négatif : la plateforme a intérêt à payer ces adhérents, ce qu’elle fait en pratique en leur offrant un service gratuit et des avantages en nature.' : 'Le groupe 1 paie moins que ce qu’il coûte : la plateforme le subventionne.'}</p>`
      + `<p>On retrouve la formule du cours, $p_1 = c_1-\\alpha_2N_2+\\frac{n_1}{n_1'}$, où la sensibilité $n_1'$ vaut 1 : $${texN(d.c1, 0)}-${texN(d.x2, 1)}\\times ${texN(d.N2, 1)}+${texN(d.N1, 1)}\\approx ${texN(d.p1, 1)}$.</p>`));
    s.push(boite('4. L’effet des externalités',
      `<p>Sans externalités, chaque groupe forme un marché séparé, et la plateforme y fixe le prix de monopole, moyenne du prix qui annule la demande et du coût : $\\frac{${texN(d.a1, 0)}+${texN(d.c1, 0)}}{2} = ${texN(p10, 1)}$ euros pour le groupe 1 et $\\frac{${texN(d.a2, 0)}+${texN(d.c2, 0)}}{2} = ${texN(p20, 1)}$ euros pour le groupe 2, avec ${numN(n10, 1)} et ${numN(n20, 1)} millions d’adhérents.</p>`
      + `<p>Les externalités conduisent donc à baisser le prix du groupe 1 de ${numN(p10 - d.p1, 1)} euros et à ${d.p2 > p20 ? 'relever' : 'modifier'} celui du groupe 2 de ${numN(d.p2 - p20, 1)} euros. Les deux groupes sont plus nombreux : ${numN(d.N1 - n10, 1)} et ${numN(d.N2 - n20, 1)} millions d’adhérents supplémentaires. La plateforme attire le groupe le plus recherché pour mieux faire payer celui qui le recherche.</p>`));
    s.push(boite('5. Un prix inférieur au coût est-il prédateur ?',
      `<p>Non. Une stratégie de prédation consiste à subir des pertes pour évincer un concurrent, puis à relever le prix. Ici, la plateforme est seule sur son marché et son prix est inférieur au coût (${d.p1 < 0 ? sgn(d.p1, 1) : numN(d.p1, 1)} contre ${num(d.c1)}) parce que chaque adhérent du groupe 1 rapporte $\\alpha_2N_2 = ${texN(d.x2, 1)}\\times ${texN(d.N2, 1)}\\approx ${texN(d.x2 * d.N2, 1)}$ euros du côté du groupe 2. L’autorité doit examiner la structure des prix des deux côtés, comme l’enseignent Rochet et Tirole (2003) : c’est la rentabilité de l’ensemble qui compte, et une baisse imposée du prix d’un côté peut en faire monter un autre.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

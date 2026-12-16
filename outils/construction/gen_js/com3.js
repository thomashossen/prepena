/* Générateur com3 : droit de douane dans un petit pays, contingent équivalent et protection effective */
const GEN = {
  construire: function (o) {
    const niv = o.niveau === 'auto' ? pick(['1', '2']) : (o.niveau || '1');
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.be = randInt(2, 6); d.de = randInt(1, 4);
      d.Pmax = pick([80, 90, 100, 120, 150]); d.P0 = pick([10, 15, 20, 25, 30]);
      d.Pa = (d.be * d.Pmax + d.de * d.P0) / (d.be + d.de);
      d.Pw = randInt(d.P0 + 5, Math.floor(d.Pa) - 6);
      d.t = randInt(2, Math.floor(d.Pa - d.Pw) - 2);
      if (d.Pw <= d.P0 + 4 || d.Pw >= d.Pa - 5 || d.t < 2 || d.t > d.Pa - d.Pw - 1) continue;
      if (Math.abs(100 * d.t / d.Pw - Math.round(100 * d.t / d.Pw)) > 1e-9) continue;   // équivalent ad valorem entier
      d.tau = 100 * d.t / d.Pw;
      if (d.tau < 5 || d.tau > 60) continue;
      if (Math.abs(arr(d.Pa, 2) - d.Pa) > 1e-9) continue;
      ok = true;
    }
    const be = d.be, de = d.de, Pw = d.Pw, t = d.t, Pt = Pw + t;
    const a0 = be * d.Pmax, s0 = de * d.P0;          // Qd = a0 − be P, Qs = de P − s0
    const Qd = a0 - be * Pw, Qs = de * Pw - s0, Qd1 = a0 - be * Pt, Qs1 = de * Pt - s0;
    const M0 = Qd - Qs, M1 = Qd1 - Qs1, Qa = de * d.Pa - s0;
    const A = t * (Qs + Qs1) / 2, B = (Qs1 - Qs) * t / 2, Cc = t * M1, Dd = (Qd - Qd1) * t / 2;
    const tmax = d.Pa - Pw;
    const prod = pick([['l’acier laminé', 'milliers de tonnes', 'euros la tonne', 'des aciéries'], ['le sucre', 'milliers de tonnes', 'euros la tonne', 'des sucreries'], ['les pneumatiques', 'milliers d’unités', 'euros l’unité', 'des fabricants de pneumatiques'], ['les chaussures', 'milliers de paires', 'euros la paire', 'des fabricants de chaussures']]);
    const pays = pick(['la Lusitanie', 'la Bétique', 'l’Armorique', 'la Rhétie']);
    // protection effective
    const as = pick([0.4, 0.5, 0.6]), tm = pick([0, 5, 10]);
    const ERP = (d.tau - as * tm) / (1 - as);
    const contexte = `Sur le marché intérieur de ${pays}, petit pays qui importe ${prod[0]}, la demande et l’offre nationales s’écrivent, en ${prod[1]} et pour un prix $P$ exprimé en ${prod[2]} : $Q_d = ${a0} - ${be}P$ et $Q_s = ${de}P - ${s0}$. Le pays peut acheter autant qu’il le souhaite sur le marché mondial au prix $P_w = ${Pw}$, qu’il ne peut influencer. Le gouvernement envisage d’instaurer un droit de douane spécifique de $t = ${t}$ ${prod[2]}.`;
    const questions = [
      'Déterminer le prix et la quantité d’équilibre en autarcie, puis la production, la consommation et les importations en libre-échange.',
      `Le droit de douane $t = ${t}$ est instauré. Déterminer le nouveau prix intérieur, la production, la consommation et les importations.`,
      'Calculer la variation du surplus des consommateurs, celle du surplus des producteurs et les recettes douanières. En déduire la perte sèche, décomposée en distorsion de production et distorsion de consommation, et vérifier la formule $\\frac{(\\beta+\\delta)\\,t^2}{2}$ du cours.',
      'Calculer le droit prohibitif. Le gouvernement remplace le droit par un contingent qui laisse entrer la même quantité d’importations : que deviennent les prix, les quantités et le bien-être national si les licences sont distribuées gratuitement aux importateurs nationaux, puis s’il s’agit d’une autolimitation des exportations négociée avec les pays fournisseurs ?'
    ];
    if (niv === '2') questions.push(`Les producteurs nationaux utilisent des intrants importés qui représentent ${numN(100 * as, 0)} % du prix mondial du produit. Les intrants sont taxés au taux ad valorem de ${tm} %. Calculer l’équivalent ad valorem du droit sur le produit, puis le taux de protection effective de la branche. Quel droit sur les intrants rendrait la protection effective égale à la protection nominale ? Quel droit l’annulerait ?`);
    const S = [];
    S.push(boite('1. Autarcie et libre-échange',
      `<p>En autarcie, le prix égalise l’offre et la demande nationales :</p>` + formule(`${a0} - ${be}P = ${de}P - ${s0} \\iff P_a = \\frac{${a0} + ${s0}}{${be} + ${de}} = ${texN(d.Pa, 2)}`)
      + `<p>et la quantité échangée vaut $Q_a = ${de}\\times ${texN(d.Pa, 2)} - ${s0} = ${texN(Qa, 2)}$. Au prix mondial $P_w = ${Pw}$, inférieur au prix d’autarcie, le pays importe : la production nationale vaut $Q_s = ${de}\\times ${Pw} - ${s0} = ${texN(Qs, 2)}$, la consommation $Q_d = ${a0} - ${be}\\times ${Pw} = ${texN(Qd, 2)}$, et les importations $M_0 = Q_d - Q_s = ${texN(M0, 2)}$ ${prod[1]}.</p>`));
    S.push(boite('2. Les effets du droit de douane',
      `<p>Le pays étant petit, le prix mondial ne change pas et le droit est intégralement répercuté : le prix intérieur passe à $P_w + t = ${Pt}$. La production nationale passe à $Q'_s = ${de}\\times ${Pt} - ${s0} = ${texN(Qs1, 2)}$ (${sgn(Qs1 - Qs, 2)}), la consommation à $Q'_d = ${a0} - ${be}\\times ${Pt} = ${texN(Qd1, 2)}$ (${sgn(Qd1 - Qd, 2)}), et les importations à $M_1 = ${texN(M1, 2)}$, soit une baisse de ${pc(100 * (1 - M1 / M0), 1)}. La contraction des importations est la somme de la hausse de la production, $\\delta t = ${texN(de * t, 2)}$, et de la baisse de la consommation, $\\beta t = ${texN(be * t, 2)}$.</p>`));
    S.push(boite('3. Surplus et perte sèche',
      `<p>Les consommateurs paient $${t}$ de plus sur les $${texN(Qd1, 2)}$ unités qu’ils achètent encore et renoncent à $${texN(Qd - Qd1, 2)}$ unités ; leur perte est l’aire du trapèze compris entre les deux prix et la courbe de demande :</p>`
      + formule(`\\Delta SC = -\\frac{(Q_d + Q'_d)\\,t}{2} = -\\frac{(${texN(Qd, 2)} + ${texN(Qd1, 2)})\\times ${t}}{2} = ${texN(-(A + B + Cc + Dd), 2)}`)
      + `<p>Les producteurs gagnent l’aire $a$ comprise entre les deux prix et la courbe d’offre, et l’État perçoit le droit sur les importations restantes, l’aire $c$ :</p>`
      + formule(`\\Delta SP = \\frac{(Q_s + Q'_s)\\,t}{2} = ${texN(A, 2)}, \\qquad R = t\\,M_1 = ${t}\\times ${texN(M1, 2)} = ${texN(Cc, 2)}`)
      + `<p>La variation du bien-être national est la somme de ces trois termes, soit $${texN(-(B + Dd), 2)}$ : la perte sèche vaut $${texN(B + Dd, 2)}$. Elle se décompose en une <b>distorsion de production</b>, $b = \\frac{(Q'_s - Q_s)\\,t}{2} = \\frac{\\delta t^2}{2} = ${texN(B, 2)}$, coût des unités produites dans le pays à un coût supérieur au prix mondial, et une <b>distorsion de consommation</b>, $d = \\frac{(Q_d - Q'_d)\\,t}{2} = \\frac{\\beta t^2}{2} = ${texN(Dd, 2)}$, perte des consommateurs qui renoncent à des unités qu’ils valorisaient au-dessus de leur coût mondial. On vérifie la formule du cours :</p>`
      + formule(`\\frac{(\\beta+\\delta)\\,t^2}{2} = \\frac{(${be} + ${de})\\times ${t}^2}{2} = ${texN((be + de) * t * t / 2, 2)}`)
      + `<p>Le droit opère surtout un transfert : sur une perte des consommateurs de $${texN(A + B + Cc + Dd, 2)}$, $${texN(A, 2)}$ vont aux producteurs et $${texN(Cc, 2)}$ à l’État, et seule une fraction de ${pc(100 * (B + Dd) / (A + B + Cc + Dd), 1)} est détruite.</p>`));
    S.push(boite('4. Droit prohibitif, contingent et autolimitation',
      `<p>Le droit est prohibitif lorsqu’il porte le prix intérieur au prix d’autarcie : $t_{max} = P_a - P_w = ${texN(tmax, 2)}$. Au-delà, les importations sont nulles et tout relèvement supplémentaire est sans effet.</p>`
      + `<p>Un contingent de $${texN(M1, 2)}$ ${prod[1]} produit exactement les mêmes prix et les mêmes quantités : le prix intérieur s’ajuste jusqu’à ce que la demande d’importations égale le contingent, soit $P = ${Pt}$. La différence porte sur l’aire $c = ${texN(Cc, 2)}$. Si les licences sont distribuées gratuitement aux importateurs nationaux, cette aire devient une <b>rente de contingent</b> qu’ils captent en achetant à $${Pw}$ et en revendant à $${Pt}$ : le bien-être national est inchangé par rapport au droit (perte de $${texN(B + Dd, 2)}$), mais la rente est répartie de façon arbitraire et suscite des comportements de recherche de rente. Dans le cas d’une autolimitation, ce sont les exportateurs étrangers qui vendent au prix de $${Pt}$ : la rente quitte le pays et la perte nationale s’élève à $b + c + d = ${texN(B + Cc + Dd, 2)}$, soit ${numN((B + Cc + Dd) / (B + Dd), 1)} fois celle du droit de douane. C’est ce qu’a montré Feenstra à propos de l’autolimitation japonaise des exportations d’automobiles vers les États-Unis, en 1981.</p>`
      + methode(`<p>Le contingent présente un dernier inconvénient : il fige les importations. Si la demande augmente, le prix intérieur monte au lieu que les importations s’accroissent, et la protection se renforce automatiquement, alors qu’un droit de douane maintient l’écart entre prix intérieur et prix mondial.</p>`)));
    if (niv === '2') {
      const tmEq = d.tau, tmNul = d.tau / as;
      S.push(boite('5. La protection effective',
        `<p>L’équivalent ad valorem du droit sur le produit est $\\tau = \\frac{t}{P_w} = \\frac{${t}}{${Pw}} = ${texN(d.tau, 2)}~\\%$. Par unité vendue au prix mondial, la valeur ajoutée de la branche vaut $(1 - ${texN(as, 1)})P_w$ en libre-échange ; avec les droits, elle vaut $(1+\\tau)P_w - (1+\\tau_m)\\times ${texN(as, 1)}\\,P_w$. Le taux de protection effective rapporte la hausse de la valeur ajoutée à sa valeur de libre-échange :</p>`
        + formule(`e = \\frac{\\tau - a\\,\\tau_m}{1-a} = \\frac{${texN(d.tau / 100, 2)} - ${texN(as, 1)}\\times ${texN(tm / 100, 2)}}{1 - ${texN(as, 1)}} = ${texN(ERP, 2)}~\\%`)
        + `<p>${ERP > d.tau + 1e-9 ? `La protection effective dépasse la protection nominale, parce que les intrants sont moins taxés que le produit : la branche peut dégager une valeur ajoutée supérieure de ${pc(ERP, 1)} à celle du libre-échange, alors que le droit affiché n’est que de ${pc(d.tau, 1)}.` : 'La protection effective est égale à la protection nominale, parce que les intrants sont taxés au même taux que le produit.'} D’après la proposition du cours, $e - \\tau = \\frac{a(\\tau - \\tau_m)}{1-a}$ : la protection effective est égale au droit nominal si et seulement si $\\tau_m = \\tau = ${texN(tmEq, 2)}~\\%$. Elle s’annule si $\\tau = a\\,\\tau_m$, soit $\\tau_m = \\frac{\\tau}{a} = ${texN(tmNul, 2)}~\\%$ ; au-delà, elle devient négative et la structure tarifaire pénalise la branche qu’elle prétend protéger.</p>`
        + methode(`<p>L’escalade tarifaire, qui taxe davantage les produits transformés que les matières premières, accroît la protection effective des industries de transformation des pays importateurs, et décourage la montée en gamme des pays exportateurs de matières premières.</p>`)));
    }
    S.push(plusLoin(`<p>Pour un grand pays, le droit de douane fait baisser le prix mondial et améliore les termes de l’échange : le droit optimal vaut l’inverse de l’élasticité de l’offre étrangère d’exportations. Amiti, Redding et Weinstein (2019) et Fajgelbaum et ses coauteurs (2020) ont pourtant montré que les droits américains de 2018 avaient été presque intégralement répercutés sur les prix payés par les importateurs américains, comme si les États-Unis s’étaient comportés en petit pays.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur com1 : le modèle ricardien à deux pays et deux biens */
const GEN = {
  construire: function (o) {
    const cas = o.cas === 'auto' ? (random() < 0.6 ? 'complet' : 'grand') : o.cas;
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = {};
      d.a1A = randInt(1, 8); d.a2A = randInt(1, 8); d.a1B = randInt(1, 9); d.a2B = randInt(1, 9);
      d.LA = randInt(6, 30) * 10; d.LB = randInt(6, 60) * 10;
      d.beta = pick([0.3, 0.4, 0.5, 0.6, 0.7]);
      d.bas = d.a2A / d.a1A; d.haut = d.a2B / d.a1B;
      if (d.a1A === d.a1B || d.a2A === d.a2B || d.haut / d.bas < 1.8) continue;
      d.QA2 = d.LA / d.a2A; d.QB1 = d.LB / d.a1B;
      d.pc = (1 - d.beta) / d.beta * d.QB1 / d.QA2;
      if (cas === 'complet') ok = d.pc > d.bas * 1.15 && d.pc < d.haut / 1.15;
      else ok = d.pc < d.bas / 1.15 || d.pc > d.haut * 1.15;
      // valeurs lisibles : le prix d'équilibre a au plus deux décimales
      if (ok) {
        const pi = d.pc <= d.bas ? d.bas : (d.pc >= d.haut ? d.haut : d.pc);
        ok = Math.abs(arr(pi, 2) - pi) < 1e-9;
      }
    }
    const b = d.beta, NA = pick(['la Lusitanie', 'la Bétique', 'l’Armorique']), NB = pick(['la Dacie', 'la Pannonie', 'la Mésie']);
    const nA = NA.replace(/^la |^l’/, ''), nB = NB.replace(/^la |^l’/, '');
    const biens = pick([['du blé', 'des machines-outils'], ['du drap', 'du vin'], ['des vêtements', 'des composants électroniques'], ['de l’acier', 'des logiciels']]);
    // équilibre
    let pi, regime, qA1 = 0, qA2 = d.QA2, qB1 = d.QB1, qB2 = 0;
    if (d.pc <= d.bas) {
      pi = d.bas; regime = 'A';
      qA1 = b * (d.LA / d.a1A + d.LB / d.a1B) - d.QB1; qA2 = (d.LA - d.a1A * qA1) / d.a2A;
    } else if (d.pc >= d.haut) {
      pi = d.haut; regime = 'B';
      qB2 = (1 - b) * (d.LA / d.a2A + d.LB / d.a2B) - d.QA2; qB1 = (d.LB - d.a2B * qB2) / d.a1B;
    } else { pi = d.pc; regime = 'complet'; }
    const IA = qA1 + pi * qA2, IB = qB1 + pi * qB2;
    const cA = [b * IA, (1 - b) * IA / pi], cB = [b * IB, (1 - b) * IB / pi];
    const aA = [b * d.LA / d.a1A, (1 - b) * d.LA / d.a2A], aB = [b * d.LB / d.a1B, (1 - b) * d.LB / d.a2B];
    const gp = (x, y) => arr(100 * (x / y - 1), 1);
    const wr = pi * d.a1B / d.a2A;
    const contexte = `Deux pays, ${NA} (pays $A$) et ${NB} (pays $B$), produisent deux biens avec du travail seulement : le bien 1 (${biens[0]}) et le bien 2 (${biens[1]}). Le travail est parfaitement mobile entre les secteurs d’un même pays et immobile entre les pays ; les marchés sont en concurrence parfaite et les rendements constants. Dans les deux pays, les consommateurs consacrent la part $\\beta = ${texN(b, 1)}$ de leur revenu au bien 1 et le reste au bien 2. Il n’y a ni coût de transport ni obstacle aux échanges.`;
    const tableau = tab(['', 'Heures par unité de bien 1', 'Heures par unité de bien 2', 'Heures de travail disponibles'],
      [[`${nA.charAt(0).toUpperCase() + nA.slice(1)} ($A$)`, `$a_1^A = ${d.a1A}$`, `$a_2^A = ${d.a2A}$`, `$L^A = ${d.LA}$`],
       [`${nB.charAt(0).toUpperCase() + nB.slice(1)} ($B$)`, `$a_1^B = ${d.a1B}$`, `$a_2^B = ${d.a2B}$`, `$L^B = ${d.LB}$`]], 'Coefficients de travail et dotations');
    const questions = [
      'Quel pays dispose d’un avantage absolu dans chaque production ? d’un avantage comparatif ? Justifier à l’aide des coûts d’opportunité.',
      'Écrire l’équation de la frontière des possibilités de production de chaque pays. Déterminer les prix relatifs d’autarcie $\\frac{p_2}{p_1}$ et les consommations d’autarcie.',
      'Les deux pays s’ouvrent au libre-échange. Déterminer le prix relatif mondial $\\pi^\\star = \\frac{p_2^\\star}{p_1^\\star}$ et la spécialisation de chaque pays. On commencera par supposer la spécialisation complète et l’on vérifiera cette hypothèse.',
      'Calculer les productions, les consommations, les exportations et les importations de chaque pays en libre-échange. Mesurer les gains à l’échange.',
      'Calculer le salaire relatif $\\frac{w^A}{w^B}$ et le comparer aux productivités relatives des deux pays dans chaque secteur. Commenter.'
    ];
    const S = [];
    const avAbs = (i) => { const x = i === 1 ? [d.a1A, d.a1B] : [d.a2A, d.a2B]; return x[0] < x[1] ? `le pays $A$ ($${x[0]}$ heure${x[0] > 1 ? 's' : ''} contre $${x[1]}$)` : `le pays $B$ ($${x[1]}$ heure${x[1] > 1 ? 's' : ''} contre $${x[0]}$)`; };
    const deuxA = d.a1A < d.a1B && d.a2A < d.a2B, deuxB = d.a1B < d.a1A && d.a2B < d.a2A;
    S.push(boite('1. Avantages absolus et comparatifs',
      `<p>Il faut moins de travail pour produire une unité de bien 1 dans ${avAbs(1)} et une unité de bien 2 dans ${avAbs(2)}. ${deuxA ? 'Le pays $A$ dispose donc d’un avantage absolu dans les deux productions.' : (deuxB ? 'Le pays $B$ dispose donc d’un avantage absolu dans les deux productions.' : 'Chaque pays dispose d’un avantage absolu dans une production.')}</p>`
      + `<p>Le coût d’opportunité du bien 2, mesuré en bien 1, est le nombre d’unités de bien 1 auxquelles il faut renoncer pour produire une unité de bien 2 : $\\frac{a_2^A}{a_1^A} = \\frac{${d.a2A}}{${d.a1A}} = ${texN(d.bas, 3)}$ dans le pays $A$ et $\\frac{a_2^B}{a_1^B} = \\frac{${d.a2B}}{${d.a1B}} = ${texN(d.haut, 3)}$ dans le pays $B$. Le bien 2 coûte relativement moins cher dans le pays $A$ : <b>le pays $A$ dispose d’un avantage comparatif dans le bien 2, et le pays $B$ dans le bien 1</b>${deuxA || deuxB ? ', bien qu’un des pays soit plus efficace dans les deux productions : seules comptent les productivités relatives' : ''}.</p>`));
    S.push(boite('2. L’autarcie',
      `<p>Le plein emploi impose $a_1^A q_1^A + a_2^A q_2^A = L^A$, soit, pour le pays $A$ :</p>` + formule(`q_1^A = \\frac{${d.LA}}{${d.a1A}} - \\frac{${d.a2A}}{${d.a1A}}\\,q_2^A = ${texN(d.LA / d.a1A, 2)} - ${texN(d.bas, 3)}\\,q_2^A`)
      + `<p>et, pour le pays $B$ :</p>` + formule(`q_1^B = \\frac{${d.LB}}{${d.a1B}} - \\frac{${d.a2B}}{${d.a1B}}\\,q_2^B = ${texN(d.LB / d.a1B, 2)} - ${texN(d.haut, 3)}\\,q_2^B`)
      + `<p>En concurrence parfaite, le prix de chaque bien égale son coût en travail, $p_i = a_i w$, et le salaire est le même dans les deux secteurs puisque le travail est mobile : le prix relatif d’autarcie est égal au coût relatif, $\\frac{p_2}{p_1} = \\frac{a_2}{a_1}$, soit $${texN(d.bas, 3)}$ dans le pays $A$ et $${texN(d.haut, 3)}$ dans le pays $B$. La valeur de la production de bien 1 étant égale aux salaires versés dans ce secteur, la part $\\beta$ du revenu dépensée en bien 1 correspond à la part $\\beta$ du travail affectée à ce bien. D’où les consommations d’autarcie, égales aux productions :</p>`
      + tab(['', 'Bien 1', 'Bien 2'], [['Pays $A$', `$\\frac{${texN(b, 1)}\\times ${d.LA}}{${d.a1A}} = ${texN(aA[0], 2)}$`, `$\\frac{${texN(1 - b, 1)}\\times ${d.LA}}{${d.a2A}} = ${texN(aA[1], 2)}$`],
        ['Pays $B$', `$\\frac{${texN(b, 1)}\\times ${d.LB}}{${d.a1B}} = ${texN(aB[0], 2)}$`, `$\\frac{${texN(1 - b, 1)}\\times ${d.LB}}{${d.a2B}} = ${texN(aB[1], 2)}$`]], 'Consommations d’autarcie')));
    let t3 = `<p>D’après le cours, le prix mondial est compris entre les prix d’autarcie : $${texN(d.bas, 3)} \\leq \\pi^\\star \\leq ${texN(d.haut, 3)}$. Supposons la spécialisation complète : le pays $A$ produit $\\frac{L^A}{a_2^A} = ${texN(d.QA2, 2)}$ unités de bien 2 et le pays $B$ produit $\\frac{L^B}{a_1^B} = ${texN(d.QB1, 2)}$ unités de bien 1. Le revenu mondial, exprimé en bien 1, vaut $${texN(d.QB1, 2)} + \\pi\\times ${texN(d.QA2, 2)}$, dont la part $1-\\beta$ est dépensée en bien 2 ; l’équilibre du marché du bien 2 s’écrit :</p>`
      + formule(`\\pi \\times ${texN(d.QA2, 2)} = ${texN(1 - b, 1)}\\left(${texN(d.QB1, 2)} + \\pi \\times ${texN(d.QA2, 2)}\\right) \\iff \\pi = \\frac{1-\\beta}{\\beta}\\times\\frac{${texN(d.QB1, 2)}}{${texN(d.QA2, 2)}} = ${texN(d.pc, 3)}`);
    if (regime === 'complet') t3 += `<p>Ce prix est strictement compris entre $${texN(d.bas, 3)}$ et $${texN(d.haut, 3)}$ : à ce prix, une heure de travail rapporte davantage dans le bien 2 que dans le bien 1 dans le pays $A$ (car $\\pi > \\frac{a_2^A}{a_1^A}$), et davantage dans le bien 1 dans le pays $B$ (car $\\pi < \\frac{a_2^B}{a_1^B}$) : aucun pays n’a intérêt à dévier. <b>La spécialisation complète est un équilibre, avec $\\pi^\\star = ${texN(pi, 2)}$</b> : le pays $A$ ne produit que le bien 2, le pays $B$ que le bien 1.</p>`;
    else if (regime === 'A') t3 += `<p>Ce prix est inférieur au prix d’autarcie du pays $A$ ($${texN(d.bas, 3)}$) : la production du pays $B$, petit, ne suffit pas à satisfaire la demande mondiale de bien 1, et le pays $A$ gagnerait davantage à produire ce bien. La spécialisation complète n’est donc pas un équilibre. Le prix ne pouvant descendre sous $${texN(d.bas, 3)}$, on a <b>$\\pi^\\star = ${texN(pi, 2)}$</b> : le pays $B$ est spécialisé dans le bien 1 et le pays $A$, indifférent entre les deux biens, produit les deux. Le revenu mondial vaut, en bien 1, $\\frac{L^A}{a_1^A} + \\frac{L^B}{a_1^B} = ${texN(d.LA / d.a1A + d.LB / d.a1B, 2)}$, dont la part $\\beta$ est dépensée en bien 1 : le pays $A$ produit $${texN(b, 1)}\\times ${texN(d.LA / d.a1A + d.LB / d.a1B, 2)} - ${texN(d.QB1, 2)} = ${texN(qA1, 2)}$ unités de bien 1 et consacre le reste de son travail au bien 2, soit $\\frac{${d.LA} - ${d.a1A}\\times ${texN(qA1, 2)}}{${d.a2A}} = ${texN(qA2, 2)}$ unités.</p>`;
    else t3 += `<p>Ce prix est supérieur au prix d’autarcie du pays $B$ ($${texN(d.haut, 3)}$) : la production du pays $A$, petit, ne suffit pas à satisfaire la demande mondiale de bien 2, et le pays $B$ gagnerait davantage à produire ce bien. La spécialisation complète n’est donc pas un équilibre. Le prix ne pouvant dépasser $${texN(d.haut, 3)}$, on a <b>$\\pi^\\star = ${texN(pi, 2)}$</b> : le pays $A$ est spécialisé dans le bien 2 et le pays $B$, indifférent entre les deux biens, produit les deux. Le revenu mondial vaut, en bien 2, $\\frac{L^A}{a_2^A} + \\frac{L^B}{a_2^B} = ${texN(d.LA / d.a2A + d.LB / d.a2B, 2)}$, dont la part $1-\\beta$ est dépensée en bien 2 : le pays $B$ produit $${texN(1 - b, 1)}\\times ${texN(d.LA / d.a2A + d.LB / d.a2B, 2)} - ${texN(d.QA2, 2)} = ${texN(qB2, 2)}$ unités de bien 2 et consacre le reste de son travail au bien 1, soit $\\frac{${d.LB} - ${d.a2B}\\times ${texN(qB2, 2)}}{${d.a1B}} = ${texN(qB1, 2)}$ unités.</p>`;
    S.push(boite('3. Le prix mondial et la spécialisation', t3));
    const xA2 = qA2 - cA[1], mA1 = cA[0] - qA1;
    S.push(boite('4. Productions, échanges et gains',
      `<p>Le revenu de chaque pays, exprimé en bien 1, est la valeur de sa production au prix mondial : $I^A = ${texN(qA1, 2)} + ${texN(pi, 2)}\\times ${texN(qA2, 2)} = ${texN(IA, 2)}$ et $I^B = ${texN(qB1, 2)} + ${texN(pi, 2)}\\times ${texN(qB2, 2)} = ${texN(IB, 2)}$. Chaque pays consomme $\\beta I$ unités de bien 1 et $\\frac{(1-\\beta) I}{\\pi^\\star}$ unités de bien 2 :</p>`
      + tab(['', 'Production (1 ; 2)', 'Consommation (1 ; 2)', 'Autarcie (1 ; 2)', 'Gain (1 ; 2)'],
        [['Pays $A$', `${numN(qA1, 2)} ; ${numN(qA2, 2)}`, `${numN(cA[0], 2)} ; ${numN(cA[1], 2)}`, `${numN(aA[0], 2)} ; ${numN(aA[1], 2)}`, `${sgn(gp(cA[0], aA[0]), 1)} % ; ${sgn(gp(cA[1], aA[1]), 1)} %`],
         ['Pays $B$', `${numN(qB1, 2)} ; ${numN(qB2, 2)}`, `${numN(cB[0], 2)} ; ${numN(cB[1], 2)}`, `${numN(aB[0], 2)} ; ${numN(aB[1], 2)}`, `${sgn(gp(cB[0], aB[0]), 1)} % ; ${sgn(gp(cB[1], aB[1]), 1)} %`]], 'Quantités en unités physiques')
      + `<p>Le pays $A$ exporte $${texN(xA2, 2)}$ unités de bien 2 et importe $${texN(mA1, 2)}$ unités de bien 1 ; le commerce est équilibré, puisque $${texN(pi, 2)}\\times ${texN(xA2, 2)} = ${texN(mA1, 2)}$. ${regime === 'complet' ? 'Les deux pays consomment davantage des deux biens qu’en autarcie : l’échange leur permet de consommer au-delà de leur frontière des possibilités de production.' : (regime === 'A' ? 'Le pays $A$ échange à son propre prix d’autarcie : ses consommations sont exactement celles de l’autarcie et il ne gagne rien, tandis que le petit pays $B$ capte la totalité des gains. C’est l’« avantage d’être petit ».' : 'Le pays $B$ échange à son propre prix d’autarcie : ses consommations sont exactement celles de l’autarcie et il ne gagne rien, tandis que le petit pays $A$ capte la totalité des gains. C’est l’« avantage d’être petit ».')}</p>`));
    S.push(boite('5. Salaires relatifs et productivités',
      `<p>Le pays $A$ produit le bien 2 et le pays $B$ le bien 1, donc $p_2^\\star = a_2^A w^A$ et $p_1^\\star = a_1^B w^B$. En divisant :</p>`
      + formule(`\\frac{w^A}{w^B} = \\pi^\\star\\,\\frac{a_1^B}{a_2^A} = ${texN(pi, 2)}\\times\\frac{${d.a1B}}{${d.a2A}} = ${texN(wr, 3)}`)
      + `<p>Le pays $A$ est $\\frac{a_1^B}{a_1^A} = ${texN(d.a1B / d.a1A, 3)}$ fois plus productif que le pays $B$ dans le bien 1, et $\\frac{a_2^B}{a_2^A} = ${texN(d.a2B / d.a2A, 3)}$ fois dans le bien 2 : le salaire relatif est compris entre ces deux rapports${regime === 'complet' ? '' : ', et égal à l’une des bornes puisque l’un des pays produit les deux biens'}. ${wr > 1 ? 'Les salaires plus élevés du pays $A$ sont permis par sa productivité, et les salaires plus bas du pays $B$ lui permettent d’exporter le bien dans lequel son désavantage est le plus faible.' : 'Les salaires plus élevés du pays $B$ sont permis par sa productivité, et les salaires plus bas du pays $A$ lui permettent d’exporter le bien dans lequel son désavantage est le plus faible.'} L’idée selon laquelle le commerce avec un pays à bas salaires serait déloyal confond la cause et l’effet : les bas salaires reflètent une faible productivité.</p>`));
    S.push(plusLoin(`<p>Dans le modèle à un continuum de biens de Dornbusch, Fischer et Samuelson (1977), le salaire relatif détermine le bien frontière entre les productions des deux pays, et une croissance de la productivité dans l’un des pays élève son salaire relatif. Eaton et Kortum (2002) ont transformé ce cadre en un modèle quantitatif à nombreux pays, qui sert aujourd’hui à chiffrer les gains à l’échange et les effets des droits de douane.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

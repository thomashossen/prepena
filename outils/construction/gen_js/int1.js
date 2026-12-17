/* Générateur int1 : balance des paiements, épargne et investissement, position extérieure */
const GEN = {
  construire: function (o) {
    const niv = o.niveau === 'auto' ? pick(['1', '2']) : o.niveau;
    const pays = pick(['l’Astrie', 'la Brévanie', 'la Calidonie', 'l’Ostralie', 'la Varnésie']);
    const annee = randInt(2019, 2025);
    let d, ok = false, garde = 0;
    while (!ok && garde++ < 500) {
      d = {};
      d.Y = randInt(9, 30) * 100;                       // PIB (Mds)
      d.Xb = arr(d.Y * rnd(0.18, 0.30), 0);
      d.Mb = arr(d.Xb + rnd(-0.035, 0.025) * d.Y, 0);
      d.Xs = arr(d.Y * rnd(0.06, 0.11), 0);
      d.Ms = arr(d.Xs + rnd(-0.02, 0.02) * d.Y, 0);
      d.Rr = arr(d.Y * rnd(0.03, 0.06), 0);            // revenus primaires reçus
      d.Rp = arr(d.Rr + rnd(-0.015, 0.015) * d.Y, 0);  // revenus primaires versés
      d.Sec = -arr(d.Y * rnd(0.003, 0.012), 0);        // revenus secondaires nets
      d.KA = arr(d.Y * rnd(0.0005, 0.003), 0);
      d.EO = randInt(-6, 6);
      d.BB = d.Xb - d.Mb; d.BS = d.Xs - d.Ms; d.BBS = d.BB + d.BS;
      d.RP = d.Rr - d.Rp; d.CA = d.BBS + d.RP + d.Sec;
      d.FA = d.CA + d.KA + d.EO;
      d.IDE = randInt(-30, 40); d.RES = randInt(-5, 12); d.PORT = randInt(-60, 60);
      d.AUT = d.FA - d.IDE - d.RES - d.PORT;
      d.caPib = 100 * d.CA / d.Y;
      ok = Math.abs(d.caPib) > 0.6 && Math.abs(d.caPib) < 4.5 && d.BS !== 0 && Math.abs(d.AUT) < 90 && d.CA !== 0;
    }
    // comptes nationaux : I, solde public
    d.Ipib = randInt(18, 26);
    d.I = arr(d.Y * d.Ipib / 100, 0);
    d.S = d.I + d.CA;
    d.SP = -arr(d.Y * rnd(0.01, 0.055), 0);           // solde des administrations
    d.SPriv = d.CA - d.SP;                               // S_priv - I_priv
    // position extérieure
    d.b0 = d.CA < 0 ? -randInt(15, 60) : randInt(5, 45);
    d.r = randInt(20, 45) / 10; d.g = randInt(15, 50) / 10;
    if (Math.abs(d.r - d.g) < 0.3) d.g = d.r + 0.8;
    d.tb = arr(100 * (d.BBS + d.Sec) / d.Y, 1);         // solde hors revenus d'investissement (% PIB)
    const R = 1 + d.r / 100, Gg = 1 + d.g / 100;
    d.b1 = (R / Gg) * d.b0 + d.tb;
    d.tbStar = -((d.r - d.g) / 100) / Gg * d.b0;
    // effets de valorisation (niveau 2)
    d.Aext = arr(d.Y * rnd(1.4, 2.4), 0);               // actifs extérieurs bruts
    d.partDev = randInt(40, 70);                         // part libellée en devises (%)
    d.Pext = arr(d.Aext - d.b0 * d.Y / 100, 0);         // passifs (en monnaie nationale)
    d.dep = randInt(5, 15);                              // dépréciation de la monnaie nationale (%)
    d.val = arr(d.Aext * d.partDev / 100 * d.dep / 100, 1);

    const M = v => numN(v, 1);
    const contexte = `Les données ci-dessous, en milliards d’unités monétaires nationales (Mds), décrivent les opérations de ${pays} avec le reste du monde en ${annee}. Le PIB nominal s’élève à ${num(d.Y)} Mds. Les flux du compte financier sont présentés selon la convention du sixième manuel du FMI : un chiffre positif désigne une acquisition nette d’actifs supérieure à l’accroissement net des passifs, c’est-à-dire une sortie nette de capitaux.`;
    const tableau = tab(['Opération', 'Montant (Mds)'], [
      ['Exportations de biens', num(d.Xb)], ['Importations de biens', num(d.Mb)],
      ['Exportations de services', num(d.Xs)], ['Importations de services', num(d.Ms)],
      ['Revenus primaires reçus du reste du monde', num(d.Rr)], ['Revenus primaires versés au reste du monde', num(d.Rp)],
      ['Revenus secondaires (solde)', sgn(d.Sec, 0)], ['Compte de capital (solde)', sgn(d.KA, 0)],
      ['Investissements directs (solde)', sgn(d.IDE, 0)], ['Investissements de portefeuille (solde)', sgn(d.PORT, 0)],
      ['Autres investissements (solde)', sgn(d.AUT, 0)], ['Avoirs de réserve (variation)', sgn(d.RES, 0)]
    ], 'Balance des paiements de ' + pays + ' en ' + annee);
    const info = `L’investissement (formation brute de capital) représente ${d.Ipib} % du PIB et le solde des administrations publiques s’établit à ${sgn(d.SP, 0)} Mds. À la fin de ${annee - 1}, la position extérieure nette du pays représentait ${sgn(d.b0, 0)} % du PIB. On retient un rendement nominal moyen de ${numN(d.r, 1)} % sur cette position et une croissance du PIB nominal de ${numN(d.g, 1)} % par an.`
      + (niv === '2' ? ` Les actifs extérieurs bruts du pays s’élèvent à ${num(d.Aext)} Mds, dont ${d.partDev} % libellés en devises ; ses passifs extérieurs sont intégralement libellés en monnaie nationale.` : '');

    const questions = [
      'Calculer le solde des biens, le solde des biens et services et le solde des transactions courantes. Exprimer ce dernier en pourcentage du PIB.',
      'Calculer le solde du compte financier, puis les erreurs et omissions. Interpréter le signe du compte financier.',
      'Établir l’identité qui relie le solde courant à l’épargne nationale et à l’investissement. En déduire le taux d’épargne nationale, puis l’écart entre l’épargne et l’investissement du secteur privé. Le pays connaît-il des « déficits jumeaux » ?',
      'On note $b_t$ la position extérieure nette en pourcentage du PIB et $z_t$ le solde courant hors revenus de la position (biens, services et revenus secondaires), en pourcentage du PIB. Montrer que $b_{t+1} = \\frac{1+r}{1+g}\\,b_t + z_{t+1}$, puis calculer $b$ à la fin de ' + annee + ' en supposant que les revenus primaires se réduisent aux revenus de la position. Quel solde $z$ stabiliserait la position à son niveau initial ?'
    ];
    if (niv === '2') questions.push(`Au cours de l’année ${annee + 1}, la monnaie nationale se déprécie de ${d.dep} % face à l’ensemble des devises. Toutes choses égales par ailleurs, quel est l’effet de valorisation sur la position extérieure nette ? Commenter au regard du « privilège exorbitant » des États-Unis.`);

    const s = [];
    s.push(boite('1. Les soldes des transactions courantes',
      `<p>Le solde des biens vaut ${num(d.Xb)} − ${num(d.Mb)} = <b>${sgn(d.BB, 0)} Mds</b> ; celui des services ${num(d.Xs)} − ${num(d.Ms)} = ${sgn(d.BS, 0)} Mds, d’où un solde des biens et services de <b>${sgn(d.BBS, 0)} Mds</b>. Le solde des revenus primaires vaut ${num(d.Rr)} − ${num(d.Rp)} = ${sgn(d.RP, 0)} Mds. En ajoutant les revenus secondaires :</p>`
      + formule(`CC = ${texS(d.BB, 0)} ${texS(d.BS, 0)} ${texS(d.RP, 0)} ${texS(d.Sec, 0)} = ${texS(d.CA, 0)}\\ \\text{Mds}, \\quad \\frac{CC}{PIB} = ${texS(d.caPib, 2)}\\ \\%`)
      + `<p>Le pays dégage ${d.CA > 0 ? 'une capacité' : 'un besoin'} de financement au titre de ses transactions courantes : ${d.CA > 0 ? 'il accumule des créances nettes sur le reste du monde' : 'il doit emprunter au reste du monde ou lui céder des actifs'}.</p>`));
    s.push(boite('2. Le compte financier et les erreurs et omissions',
      `<p>Le solde du compte financier est la somme de ses composantes :</p>`
      + formule(`CF = ${texS(d.IDE, 0)} ${texS(d.PORT, 0)} ${texS(d.AUT, 0)} ${texS(d.RES, 0)} = ${texS(d.FA, 0)}\\ \\text{Mds}`)
      + `<p>Dans une balance des paiements exhaustive, la capacité de financement de la nation, $CC + CK$, est exactement placée à l’étranger : $CC + CK - CF + EO = 0$. Les erreurs et omissions mesurent l’écart statistique entre les deux côtés :</p>`
      + formule(`EO = CF - CC - CK = ${texN(d.FA, 0)} - (${texN(d.CA, 0)}) - ${texN(d.KA, 0)} = ${texS(d.EO, 0)}\\ \\text{Mds}`)
      + `<p>Le compte financier est ${d.FA > 0 ? 'positif : les résidents acquièrent plus d’actifs étrangers qu’ils n’émettent de passifs, ce qui correspond à une sortie nette de capitaux, contrepartie de la capacité de financement' : 'négatif : les non-résidents acquièrent plus de créances sur le pays que les résidents n’en acquièrent à l’étranger, ce qui correspond à une entrée nette de capitaux, contrepartie du besoin de financement'}. ${d.RES > 0 ? 'La hausse des avoirs de réserve indique que la banque centrale a acheté des devises.' : (d.RES < 0 ? 'La baisse des avoirs de réserve indique que la banque centrale a vendu des devises, par exemple pour soutenir la monnaie.' : '')}</p>`));
    s.push(boite('3. Épargne, investissement et déficits jumeaux',
      `<p>L’équilibre emplois-ressources s’écrit $Y = C + I + G + X - M$. Le revenu national disponible brut ajoute au PIB les revenus primaires et secondaires nets reçus de l’extérieur : $RNDB = Y + RP + RS$. L’épargne nationale étant $S = RNDB - C - G$, on obtient :</p>`
      + formule(`S - I = X - M + RP + RS = CC`)
      + `<p>Le solde courant est donc égal à l’écart entre l’épargne et l’investissement de la nation. Ici, $I = ${texN(d.Ipib, 0)}\\ \\%\\times ${texN(d.Y, 0)} = ${texN(d.I, 0)}$ Mds, d’où $S = I + CC = ${texN(d.S, 0)}$ Mds, soit un taux d’épargne nationale de ${numN(100 * d.S / d.Y, 1)} % du PIB.</p>`
      + `<p>En décomposant l’épargne et l’investissement entre secteur privé et administrations, $CC = (S_{priv} - I_{priv}) + (T - G)$, où $T - G$ est le solde public (épargne moins investissement des administrations). Il vient $S_{priv} - I_{priv} = CC - (T - G) = ${texN(d.CA, 0)} - (${texN(d.SP, 0)}) = ${texS(d.SPriv, 0)}$ Mds.</p>`
      + `<p>${d.CA < 0 ? 'Le pays présente simultanément un déficit public et un déficit courant : il s’agit de « déficits jumeaux ». L’identité ne dit cependant rien de la causalité : le déficit courant ' + (d.SPriv >= 0 ? 'résulte ici entièrement du déficit public, puisque le secteur privé dégage une capacité de financement' : 'reflète aussi un besoin de financement du secteur privé') + '. Les travaux empiriques trouvent qu’une dégradation du solde public d’un point de PIB dégrade le solde courant de 0,2 à 0,4 point environ, car l’épargne privée compense en partie.' : 'Malgré le déficit public, le solde courant est excédentaire : l’excédent d’épargne du secteur privé fait plus que financer les administrations. Il n’y a donc pas de déficits jumeaux, ce qui illustre le caractère comptable, et non causal, de l’identité.'}</p>`));
    const c4 = `<p>La position extérieure nette $B_t$ évolue avec le solde courant, $B_{t+1} = B_t + CC_{t+1}$, en négligeant les effets de valorisation. Le solde courant comprend les revenus de la position, $r B_t$, et le reste, $Z_{t+1}$ : $B_{t+1} = (1+r)B_t + Z_{t+1}$. Divisons les deux membres par $Y_{t+1}$. À gauche, on obtient $b_{t+1}$ ; à droite, le dernier terme devient $z_{t+1} = \\frac{Z_{t+1}}{Y_{t+1}}$, et le premier s’écrit $(1+r)\\frac{B_t}{Y_{t+1}}$. Comme le PIB croît au taux $g$, $Y_{t+1} = (1+g)Y_t$, d’où $\\frac{B_t}{Y_{t+1}} = \\frac{B_t}{(1+g)Y_t} = \\frac{b_t}{1+g}$. On obtient bien :</p>`
      + formule(`b_{t+1} = \\frac{1+r}{1+g}\\,b_t + z_{t+1}`)
      + `<p>Ici $z = \\frac{${texN(d.BBS, 0)} ${texS(d.Sec, 0)}}{${texN(d.Y, 0)}} \\approx ${texN(d.tb, 1)}\\ \\%$ du PIB, d’où :</p>`
      + formule(`b_{${annee}} = \\frac{${texN(R, 3)}}{${texN(Gg, 3)}}\\times(${texN(d.b0, 0)}) ${texS(d.tb, 1)} \\approx ${texN(d.b1, 1)}\\ \\%\\ \\text{du PIB}`)
      + `<p>La position est stable si $b_{t+1} = b_t = b$, soit $z^{*} = -\\frac{r-g}{1+g}\\,b$ :</p>`
      + formule(`z^{*} = -\\frac{${texN(d.r / 100, 3)} - ${texN(d.g / 100, 3)}}{${texN(Gg, 3)}}\\times(${texN(d.b0, 0)}) \\approx ${texN(d.tbStar, 2)}\\ \\%\\ \\text{du PIB}`)
      + `<p>${d.r > d.g ? (d.b0 < 0 ? 'Le rendement excédant la croissance, un pays débiteur doit dégager un excédent hors revenus pour stabiliser sa position : c’est la contrainte qui pèse sur les pays émergents endettés en devises.' : 'Le rendement excédant la croissance, un pays créancier peut stabiliser sa position tout en affichant un déficit hors revenus, financé par les revenus de ses avoirs.') : (d.b0 < 0 ? 'La croissance excédant le rendement, un pays débiteur peut stabiliser le ratio tout en conservant un léger déficit hors revenus : la croissance érode le poids de la dette.' : 'La croissance excédant le rendement, un pays créancier doit dégager un excédent hors revenus pour maintenir le ratio de ses avoirs au PIB.')}</p>`;
    s.push(boite('4. La dynamique de la position extérieure', c4));
    if (niv === '2') {
      const pos = d.b0 * d.Y / 100, pos2 = pos + d.val;
      s.push(boite('5. Les effets de valorisation',
        `<p>Les actifs libellés en devises valent ${d.partDev} % × ${num(d.Aext)} = ${M(d.Aext * d.partDev / 100)} Mds. Une dépréciation de ${d.dep} % de la monnaie nationale accroît leur valeur en monnaie nationale de ${d.dep} %, soit un gain de valorisation de <b>${M(d.val)} Mds</b>, alors que les passifs, libellés en monnaie nationale, ne changent pas. La position nette passe de ${M(pos)} à ${M(pos2)} Mds, soit une amélioration de ${numN(100 * d.val / d.Y, 1)} point de PIB sans aucun flux de la balance des paiements.</p>`
        + `<p>C’est la situation des États-Unis, dont les passifs sont libellés en dollars et une large part des actifs en devises : une dépréciation du dollar améliore leur position. Gourinchas et Rey ont montré qu’ils bénéficient en outre d’un rendement de leurs actifs supérieur à celui de leurs passifs, ce qui leur permet de soutenir des déficits courants durables : c’est le « privilège exorbitant ». Un pays émergent endetté en dollars connaît la situation inverse : une dépréciation alourdit sa dette, ce qui peut transformer une crise de change en crise de solvabilité.</p>`));
    }
    s.push(plusLoin(`<p>En pratique, la position extérieure varie aussi sous l’effet des prix des actifs et des changes, si bien que l’accumulation des soldes courants ne suffit pas à l’expliquer. La France affichait ainsi en 2025 un déficit courant limité (11,6 milliards d’euros) mais une position extérieure nette de −29,7 % du PIB, nettement dégradée depuis vingt ans, en raison notamment de la forte détention de dette publique par les non-résidents.</p>`));
    return { contexte: contexte, tableau: tableau, info: info, questions: questions, corrige: s.join('') };
  }
};

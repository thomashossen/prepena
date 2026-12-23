/* Générateur cro7 : PIB, comptes de secteurs et capacité de financement de la nation */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { VA: randInt(18, 30) * 100 };
      d.T = arr(d.VA * rnd(0.10, 0.12), 0); d.Y = d.VA + d.T;
      d.C = arr(d.Y * rnd(0.51, 0.54), 0); d.G = arr(d.Y * rnd(0.22, 0.25), 0); d.I = arr(d.Y * rnd(0.21, 0.24), 0); d.V = randInt(-10, 20);
      d.X = arr(d.Y * rnd(0.28, 0.34), 0); d.M = d.C + d.G + d.I + d.V + d.X - d.Y;
      d.RS = arr(d.Y * rnd(0.51, 0.54), 0); d.TP = arr(d.T * rnd(1.15, 1.35), 0); d.EBE = d.Y - d.RS - d.TP;
      d.va = arr(d.VA * rnd(0.55, 0.6), 0); d.rs = arr(d.va * rnd(0.62, 0.66), 0); d.tp = arr(d.va * rnd(0.03, 0.045), 0); d.ebe = d.va - d.rs - d.tp;
      d.rp = arr(d.ebe * rnd(0.15, 0.25), 0); d.is = arr(d.ebe * rnd(0.12, 0.16), 0); d.tr = arr(d.ebe * rnd(0.02, 0.05), 0); d.ep = d.ebe - d.rp - d.is - d.tr;
      d.fb = arr(d.va * rnd(0.22, 0.25), 0); d.tk = randInt(3, 12); d.cfe = d.ep + d.tk - d.fb - d.V;
      d.rdb = arr(d.C / rnd(0.82, 0.86), 0); d.epm = d.rdb - d.C; d.fbm = arr(d.rdb * rnd(0.08, 0.10), 0); d.cfm = d.epm - d.fbm;
      d.cfa = -arr(d.Y * rnd(0.025, 0.058), 0); d.cff = randInt(-8, 12);
      d.nat = d.cfe + d.cfm + d.cfa + d.cff; d.bc = d.X - d.M; d.rest = d.nat - d.bc;
      ok = d.M > 0 && Math.abs(d.bc) < 0.04 * d.Y && Math.abs(d.nat) < 0.04 * d.Y && Math.abs(d.nat) >= 3 && Math.abs(d.cfe) >= 3 && d.rest !== 0 && d.bc !== 0 && Math.abs(d.rest) < 0.05 * d.Y;
    }
    const contexte = 'On dispose, en milliards d’euros, d’extraits des comptes nationaux d’un pays pour une année. On raisonne avec les opérations et les soldes du Système européen des comptes.';
    const tableau = tab(['Ensemble de l’économie', 'Milliards d’euros'], [
      ['Valeur ajoutée brute', num(d.VA)], ['Impôts sur les produits, nets des subventions', num(d.T)], ['Consommation finale des ménages', num(d.C)],
      ['Consommation finale des administrations', num(d.G)], ['Formation brute de capital fixe', num(d.I)], ['Variations de stocks', sgn(d.V, 0)],
      ['Exportations', num(d.X)], ['Rémunération des salariés', num(d.RS)], ['Impôts sur la production et les importations, nets des subventions', num(d.TP)]
    ]) + tab(['Sociétés non financières', 'Milliards d’euros'], [
      ['Valeur ajoutée brute', num(d.va)], ['Rémunération des salariés', num(d.rs)], ['Impôts sur la production, nets des subventions', num(d.tp)],
      ['Intérêts et dividendes versés, nets des reçus', num(d.rp)], ['Impôt sur les sociétés', num(d.is)], ['Autres transferts courants versés, nets', num(d.tr)],
      ['Formation brute de capital fixe', num(d.fb)], ['Variations de stocks', sgn(d.V, 0)], ['Transferts en capital reçus, nets', num(d.tk)]
    ]) + tab(['Autres secteurs', 'Milliards d’euros'], [
      ['Revenu disponible brut des ménages', num(d.rdb)], ['Formation brute de capital fixe des ménages', num(d.fbm)],
      ['Capacité (+) ou besoin (−) de financement des administrations', sgn(d.cfa, 0)], ['Capacité (+) ou besoin (−) de financement des sociétés financières', sgn(d.cff, 0)]
    ]);
    const questions = [
      'Calculer le PIB par la production, puis en déduire les importations par l’approche de la demande et l’excédent brut d’exploitation (revenu mixte compris) par l’approche des revenus.',
      'Établir la suite des soldes des sociétés non financières, de la valeur ajoutée à la capacité ou au besoin de financement. Calculer le taux de marge, le taux d’investissement et le taux d’autofinancement.',
      'Calculer l’épargne des ménages, leur capacité de financement, puis leur taux d’épargne et leur taux d’épargne financière, rapportés au revenu disponible brut.',
      'Calculer la capacité ou le besoin de financement de la nation. Que vaut le solde des revenus et des transferts reçus du reste du monde ?'
    ];
    const s = [];
    s.push(boite('1. Le PIB, trois approches',
      `<p>Par la production, le PIB est la somme des valeurs ajoutées, augmentée des impôts nets sur les produits, car la valeur ajoutée est mesurée aux prix de base alors que le PIB l’est aux prix du marché :</p>`
      + formule(`Y = ${texN(d.VA, 0)}+${texN(d.T, 0)} = ${texN(d.Y, 0)}`)
      + `<p>Par la demande, les ressources (PIB et importations) sont égales aux emplois, d’où $M = C+G+I+\\Delta S+X-Y$ :</p>`
      + formule(`M = ${texN(d.C, 0)}+${texN(d.G, 0)}+${texN(d.I, 0)}${texS(d.V, 0)}+${texN(d.X, 0)}-${texN(d.Y, 0)} = ${texN(d.M, 0)}`)
      + `<p>Le solde des échanges extérieurs vaut donc $${texN(d.X, 0)}-${texN(d.M, 0)} = ${texS(d.bc, 0)}$ milliards d’euros. Par les revenus, le PIB se partage entre les salariés, les administrations et les détenteurs du capital ou les indépendants : l’excédent brut d’exploitation et le revenu mixte valent $${texN(d.Y, 0)}-${texN(d.RS, 0)}-${texN(d.TP, 0)} = ${texN(d.EBE, 0)}$ milliards d’euros, soit ${pc(100 * d.EBE / d.Y, 1)} du PIB. Les trois approches donnent le même total par construction : toute production est vendue ou stockée, et toute vente est un revenu.</p>`));
    s.push(boite('2. Les comptes des sociétés non financières',
      `<p>Chaque compte de la séquence part du solde du précédent :</p>`
      + tab(['Solde', 'Calcul', 'Milliards d’euros'], [
        ['Excédent brut d’exploitation', `${num(d.va)} − ${num(d.rs)} − ${num(d.tp)}`, num(d.ebe)],
        ['Épargne brute', `${num(d.ebe)} − ${num(d.rp)} − ${num(d.is)} − ${num(d.tr)}`, num(d.ep)],
        [d.cfe > 0 ? 'Capacité de financement' : 'Besoin de financement', `${num(d.ep)} + ${num(d.tk)} − ${num(d.fb)} ${d.V < 0 ? '+' : '−'} ${num(Math.abs(d.V))}`, sgn(d.cfe, 0)]
      ])
      + `<p>Le taux de marge rapporte l’excédent brut d’exploitation à la valeur ajoutée : $\\frac{${texN(d.ebe, 0)}}{${texN(d.va, 0)}} = ${texN(100 * d.ebe / d.va, 1)}\\ \\%$. Le taux d’investissement vaut $\\frac{${texN(d.fb, 0)}}{${texN(d.va, 0)}} = ${texN(100 * d.fb / d.va, 1)}\\ \\%$ et le taux d’autofinancement $\\frac{${texN(d.ep, 0)}}{${texN(d.fb, 0)}} = ${texN(100 * d.ep / d.fb, 1)}\\ \\%$. ${d.ep >= d.fb ? 'Les sociétés pourraient financer tout leur investissement par leur épargne.' : 'L’épargne des sociétés ne couvre qu’une partie de leur investissement : le reste provient de l’emprunt, des émissions d’actions ou des transferts en capital.'}</p>`));
    s.push(boite('3. L’épargne des ménages',
      `<p>L’épargne est la part du revenu disponible qui n’est pas consommée, $${texN(d.rdb, 0)}-${texN(d.C, 0)} = ${texN(d.epm, 0)}$ milliards d’euros. Une partie finance l’achat de logements neufs, qui est la formation brute de capital fixe des ménages ; le reste, $${texN(d.epm, 0)}-${texN(d.fbm, 0)} = ${texN(d.cfm, 0)}$ milliards d’euros, est leur capacité de financement, placée en actifs financiers ou utilisée pour se désendetter.</p>`
      + formule(`\\frac{${texN(d.epm, 0)}}{${texN(d.rdb, 0)}} = ${texN(100 * d.epm / d.rdb, 1)}\\ \\%,\\qquad \\frac{${texN(d.cfm, 0)}}{${texN(d.rdb, 0)}} = ${texN(100 * d.cfm / d.rdb, 1)}\\ \\%`)
      + `<p>Le premier rapport est le taux d’épargne, le second le taux d’épargne financière.</p>`));
    s.push(boite('4. La nation face au reste du monde',
      `<p>Les créances d’un résident sur un autre s’annulent. La somme des soldes des secteurs est donc la capacité ou le besoin de financement de la nation :</p>`
      + formule(`${texN(d.cfe, 0)}${texS(d.cfm, 0)}${texS(d.cfa, 0)}${d.cff === 0 ? '+0' : texS(d.cff, 0)} = ${texS(d.nat, 0)}`)
      + `<p>La nation dégage ${d.nat > 0 ? 'une capacité' : 'un besoin'} de financement de ${numN(Math.abs(d.nat), 0)} milliards d’euros, soit ${pc(Math.abs(100 * d.nat / d.Y), 1)} du PIB. ${d.nat > 0 ? 'L’épargne des ménages fait plus que couvrir les besoins des autres secteurs : le pays prête au reste du monde.' : 'L’épargne des ménages ne suffit pas à couvrir les besoins des autres secteurs, au premier rang desquels les administrations : le pays emprunte au reste du monde.'}</p>`
      + `<p>Ce solde est aussi la somme du solde des échanges de biens et de services et du solde des revenus et des transferts, courants et en capital, reçus du reste du monde. Ce dernier vaut donc $${texN(d.nat, 0)}${d.bc < 0 ? '+' : '-'}${texN(Math.abs(d.bc), 0)} = ${texS(d.rest, 0)}$ milliards d’euros. L’identité vaut toujours, mais elle ne dit pas quel secteur est la cause du déséquilibre extérieur.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: s.join('') };
  }
};

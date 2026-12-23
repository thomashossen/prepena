/* Générateur cro22 : calcul socio-économique d'un investissement public */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0, x;
    while (!ok && g++ < 30000) {
      d = { V: pick([4, 5, 6, 8, 10, 12]), mn: pick([15, 20, 25, 30, 40]), h: pick([14, 16, 18, 20]), co: pick([20, 30, 40, 50, 60]), pc: pick([150, 200, 250]), ex: pick([5, 8, 10, 12]), R: pick([10, 15, 20, 25]), C: randInt(6, 30) * 50, r: pick([3, 4, 4.5]), n: pick([40, 50]), z: pick([20, 25, 30]) };
      const tps = d.V * d.mn / 60 * d.h, car = d.co * d.pc / 1000, B = tps + car - d.ex, a = (1 - Math.pow(1 + d.r / 100, -d.n)) / (d.r / 100), fin = (d.R - d.ex) * a - d.C, vs = B * a - d.C, F = 0.2 * (d.C - (d.R - d.ex) * a);
      x = { tps: tps, car: car, B: B, a: a, fin: fin, vs: vs, F: F, net: vs - F };
      ok = Math.abs(arr(tps, 1) - tps) < 1e-9 && d.R > d.ex && fin < 0 && x.net > 0.05 * d.C && vs < 1.2 * d.C && vs - F - d.z / 100 * d.C * 1.2 < 0;
    }
    const Cz = d.C * d.z / 100, netz = x.net - 1.2 * Cz, sub = d.C - (d.R - d.ex) * x.a, ratio = x.net / sub;
    const p2 = arr(sub * pick([0.3, 0.4, 0.5]), 0), n2 = arr(p2 * (ratio + pick([0.15, 0.25, 0.4])), 0);
    const contexte = `L’État étudie une ligne ferroviaire entre deux villes. Sa construction coûterait ${num(d.C)} millions d’euros, dépensés aujourd’hui, et son exploitation ${num(d.ex)} millions par an. Elle transporterait ${num(d.V)} millions de voyageurs par an, qui gagneraient chacun ${num(d.mn)} minutes et paieraient ensemble ${num(d.R)} millions d’euros de billets. Elle éviterait ${num(d.co)} milliers de tonnes de CO<sub>2</sub> par an. On actualise à ${pc(d.r, 1)} sur ${num(d.n)} ans. Une heure est évaluée à ${num(d.h)} euros et une tonne de CO<sub>2</sub> à ${num(d.pc)} euros.`;
    const questions = [
      'Calculer la valeur actuelle nette financière du projet, pour l’exploitant. Une entreprise privée le réaliserait-elle ?',
      'Calculer les avantages annuels pour la collectivité. Faut-il y ajouter les recettes des billets ?',
      'Calculer la valeur actuelle nette socio-économique, puis la corriger en sachant qu’un euro d’argent public coûte 1,20 euro à la collectivité.',
      `Le coût de construction dépasse finalement les prévisions de ${pc(d.z, 0)}. Le projet reste-t-il souhaitable ? Quelle leçon en tirer ?`,
      `Un autre projet, qui demande ${num(p2)} millions d’euros de subvention, apporte à la collectivité un gain net de ${num(n2)} millions. Lequel choisir si le budget est limité ?`
    ];
    const s = [];
    s.push(boite('1. Le point de vue de l’exploitant',
      `<p>Un euro par an pendant ${num(d.n)} ans vaut aujourd’hui $\\frac{1-${texN(1 + d.r / 100, 3)}^{-${texN(d.n, 0)}}}{${texN(d.r / 100, 3)}}\\approx ${texN(x.a, 2)}$ euros. L’exploitation rapporte $${texN(d.R, 0)}-${texN(d.ex, 0)} = ${texN(d.R - d.ex, 0)}$ millions par an :</p>`
      + formule(`\\text{VAN}_f = ${texN(d.R - d.ex, 0)}\\times ${texN(x.a, 2)}-${texN(d.C, 0)} \\approx ${texN(x.fin, 0)}`)
      + `<p>La valeur actuelle nette est négative : aucune entreprise ne construirait la ligne sans une subvention d’au moins ${num(-x.fin)} millions d’euros. Cela ne prouve pas que le projet soit inutile, car l’exploitant ne perçoit qu’une partie de ce qu’il apporte.</p>`));
    s.push(boite('2. Les avantages pour la collectivité',
      `<p>Le temps gagné représente $${texN(d.V, 0)}\\times\\frac{${texN(d.mn, 0)}}{60}\\approx ${texN(d.V * d.mn / 60, 2)}$ millions d’heures, soit ${numN(x.tps, 1)} millions d’euros par an. Le CO<sub>2</sub> évité vaut $${texN(d.co, 0)}\\,000\\times ${texN(d.pc, 0)}$ euros, soit ${numN(x.car, 1)} millions. Il faut en retrancher les ${num(d.ex)} millions d’exploitation, qui consomment du travail et de l’énergie : l’avantage net est de ${numN(x.B, 1)} millions d’euros par an.</p>`
      + `<p>Les billets ne s’ajoutent pas. Ce que les voyageurs paient, l’exploitant le reçoit : c’est un transfert, qui ne crée rien. Le compter serait compter deux fois une partie du temps gagné, puisque c’est pour ce gain que les voyageurs acceptent de payer.</p>`));
    s.push(boite('3. La valeur socio-économique',
      `<p>Les avantages pour la collectivité prennent la place des recettes de l’exploitant :</p>`
      + formule(`\\text{VAN}_{s} = ${texN(x.B, 1)}\\times ${texN(x.a, 2)}-${texN(d.C, 0)} \\approx ${texN(x.vs, 0)}`)
      + `<p>Le projet est souhaitable, à ce stade. Mais la subvention de ${num(sub)} millions est financée par l’impôt, qui décourage une partie de l’activité : chaque euro prélevé coûte 0,20 euro de plus. Ce surcoût, $0{,}20\\times ${texN(sub, 0)}\\approx ${texN(x.F, 0)}$ millions, ramène le gain net à ${num(x.net)} millions d’euros. La ligne mérite encore d’être construite.</p>`));
    s.push(boite('4. Un dépassement de coût',
      `<p>Le surcoût de $${texN(d.z / 100, 2)}\\times ${texN(d.C, 0)} = ${texN(Cz, 1)}$ millions, entièrement public, pèse 1,20 fois son montant, soit ${numN(1.2 * Cz, 0)} millions. Le gain net de ${num(x.net)} millions devient une perte de ${num(-netz)} millions : le projet n’aurait pas dû être lancé.</p>`
      + `<p>Une fois la construction engagée, en revanche, seules comptent les dépenses qui restent à faire, car les autres sont irrécupérables : il peut être rationnel d’achever un projet que l’on regrette. La leçon porte donc sur le moment de la décision : les coûts sont presque toujours sous-estimés, et il faut tester la valeur du projet avec des hypothèses défavorables, puis la faire vérifier par un tiers.</p>`));
    s.push(boite('5. Choisir avec un budget limité',
      `<p>Le premier projet, avec les prévisions initiales, apporte $\\frac{${texN(x.net, 0)}}{${texN(sub, 0)}}\\approx ${texN(ratio, 2)}$ euro de gain net par euro de subvention, le second $\\frac{${texN(n2, 0)}}{${texN(p2, 0)}}\\approx ${texN(n2 / p2, 2)}$. Lorsque l’argent public est rare, on classe les projets selon ce rapport et non selon leur gain total : le second passe en premier, et le budget restant finance d’autres projets.</p>`
      + `<p>Si un seul projet pouvait être réalisé et que l’argent non dépensé était perdu, il faudrait au contraire comparer les gains totaux, ${num(x.net)} et ${num(n2)} millions. Le bon critère dépend de la contrainte.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

/* Générateur mic29 : ordre de mérite et prix de l'électricité */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { Kr: randInt(6, 16), Kn: randInt(25, 45), Kc: randInt(4, 8), Kg: randInt(10, 20), cn: pick([10, 15, 20]), cc: 0, pg: pick([20, 25, 30, 35]), eta: pick([0.5, 0.55, 0.6]), co: pick([60, 70, 80, 90]), mult: pick([3, 4, 5, 6]), aj: randInt(3, 8) };
      d.cc = pick([110, 120, 130]);
      d.D = d.Kr + d.Kn + randInt(3, 9);
      d.cg = d.pg / d.eta + 0.2 / d.eta * d.co;
      d.cg2 = d.mult * d.pg / d.eta + 0.2 / d.eta * d.co;
      ok = d.D - d.Kr - d.Kn < d.Kg && d.cg < d.cc - 8 && d.cg2 > d.cc + 15 && d.D - d.Kr - d.Kn < d.Kg - 1;
    }
    const manque = d.D - d.Kr - d.Kn;                    // à couvrir par le gaz (GW)
    const ch = Math.min(d.Kc, manque), gz = manque - ch;  // après la hausse du gaz, le charbon passe devant
    const p1 = d.cg, p2 = gz > 0 ? d.cg2 : d.cc;
    const rente = p => d.Kr * p + d.Kn * (p - d.cn);
    const ct1 = d.Kn * d.cn + manque * d.cg, ct2 = d.Kn * d.cn + ch * d.cc + gz * d.cg2;
    const reste = Math.max(0, d.D - d.Kr - d.aj - d.Kn), p3 = reste > 0 ? d.cg : d.cn;
    const Kn3 = Math.min(d.Kn, d.D - d.Kr - d.aj);
    const contexte = `Sur un marché de gros de l’électricité, la demande d’une heure donnée est de ${num(d.D)} gigawatts et ne dépend pas du prix. Une centrale à gaz produit un mégawattheure (MWh) d’électricité à partir de $\\frac{1}{\\eta}$ MWh de gaz, où le rendement $\\eta$ vaut ${pc(100 * d.eta, 0)}. Le gaz coûte ${num(d.pg)} euros le MWh, sa combustion émet 0,2 tonne de CO₂ par MWh de gaz, et la tonne de CO₂ coûte ${num(d.co)} euros.`;
    const tableau = tab(['Filière', 'Capacité (GW)', 'Coût (€/MWh)'], [
      ['Éolien et solaire', num(d.Kr), '0'], ['Nucléaire', num(d.Kn), num(d.cn)], ['Gaz', num(d.Kg), 'à calculer'], ['Charbon', num(d.Kc), num(d.cc)]
    ], 'Parc de production disponible et coût marginal, quota de carbone compris');
    const questions = [
      'Calculer le coût marginal de la centrale à gaz, puis classer les filières par ordre de mérite.',
      'Déterminer la production de chaque filière, le prix de marché et la rente horaire des filières inframarginales.',
      `Le prix du gaz est multiplié par ${num(d.mult)}. Déterminer le nouvel équilibre. Comparer la hausse du prix de marché à celle du coût moyen de production.`,
      'Un règlement européen de 2022 a plafonné temporairement à 180 euros par MWh les revenus des producteurs inframarginaux. Quelle recette horaire ce plafond procurerait-il ici ?',
      `Le prix du gaz est revenu à son niveau initial, et ${num(d.aj)} GW de capacité éolienne et solaire sont ajoutés. Que devient le prix ? Quelle conséquence pour les producteurs d’énergie renouvelable ?`
    ];
    const cap = Math.max(0, p2 - 180) * (d.Kr + d.Kn);
    const s = [];
    s.push(boite('1. Le coût marginal du gaz et l’ordre de mérite',
      `<p>Pour produire un MWh d’électricité, il faut brûler $\\frac{1}{${texN(d.eta, 2)}} = ${texN(1 / d.eta, 3)}$ MWh de gaz, qui émettent $0{,}2\\times ${texN(1 / d.eta, 3)} = ${texN(0.2 / d.eta, 3)}$ tonne de CO₂. Le coût marginal additionne le combustible et le quota :</p>`
      + formule(`c_g = \\frac{${texN(d.pg, 0)}}{${texN(d.eta, 2)}}+${texN(0.2 / d.eta, 3)}\\times ${texN(d.co, 0)} = ${texN(d.pg / d.eta, 2)}+${texN(0.2 / d.eta * d.co, 2)} = ${texN(d.cg, 2)}`)
      + `<p>euros par MWh. L’ordre de mérite est donc : éolien et solaire (0), nucléaire (${num(d.cn)}), gaz (${numN(d.cg, 2)}), charbon (${num(d.cc)}). Ce classement ne tient compte que des coûts marginaux : les coûts fixes, déjà engagés, n’influencent pas la décision de produire à une heure donnée.</p>`));
    s.push(boite('2. Le prix et les rentes',
      `<p>Les filières sont appelées par coût croissant jusqu’à couvrir la demande. L’éolien, le solaire et le nucléaire fournissent $${texN(d.Kr, 0)}+${texN(d.Kn, 0)} = ${texN(d.Kr + d.Kn, 0)}$ GW ; il manque ${num(manque)} GW, produits par le gaz, dont la capacité n’est pas saturée. Le charbon n’est pas appelé.</p>`
      + `<p>La dernière centrale appelée fixe le prix : ${numN(p1, 2)} euros par MWh. À un prix inférieur, elle ne produirait pas ; à un prix supérieur, une autre centrale à gaz proposerait moins cher. Les filières moins coûteuses touchent ce même prix et perçoivent, en une heure, une rente égale à l’écart entre le prix et leur coût :</p>`
      + formule(`\\begin{aligned}\\text{éolien, solaire :}&\\ ${texN(d.Kr, 0)}\\times ${texN(p1, 2)} = ${texN(d.Kr * p1, 0)}\\\\ \\text{nucléaire :}&\\ ${texN(d.Kn, 0)}\\times(${texN(p1, 2)}-${texN(d.cn, 0)}) = ${texN(d.Kn * (p1 - d.cn), 0)}\\end{aligned}`)
      + `<p>en milliers d’euros, puisqu’un GW pendant une heure représente 1 000 MWh. Cette rente n’est pas un surprofit en elle-même : elle sert à couvrir les coûts fixes, très élevés pour ces filières.</p>`));
    s.push(boite('3. Un choc sur le prix du gaz',
      `<p>Le combustible coûte désormais $${texN(d.mult, 0)}\\times ${texN(d.pg / d.eta, 2)} = ${texN(d.mult * d.pg / d.eta, 2)}$ euros, et le coût marginal du gaz passe à ${numN(d.cg2, 2)} euros par MWh. Le charbon, à ${num(d.cc)} euros, passe devant lui dans l’ordre de mérite. ${gz > 0 ? `Sa capacité, ${num(d.Kc)} GW, ne suffit pas à couvrir les ${num(manque)} GW manquants : le gaz fournit encore ${num(gz)} GW et fixe le prix, qui monte à ${numN(p2, 2)} euros.` : `Sa capacité, ${num(d.Kc)} GW, suffit à couvrir les ${num(manque)} GW manquants : il fixe le prix, qui monte à ${num(p2)} euros, et le gaz n’est plus appelé.`}</p>`
      + `<p>Le prix de marché est multiplié par ${numN(p2 / p1, 1)}. Le coût total de production, lui, passe de ${num(ct1)} à ${num(ct2)} milliers d’euros par heure, soit un coût moyen de ${numN(ct1 / d.D, 1)} euros, puis de ${numN(ct2 / d.D, 1)} euros par MWh : la hausse du coût moyen, ${numN((ct2 - ct1) / d.D, 1)} euros, est bien inférieure à celle du prix, ${numN(p2 - p1, 1)} euros. L’écart est capté par les filières inframarginales, dont la rente passe de ${num(rente(p1))} à ${num(rente(p2))} milliers d’euros par heure. C’est le mécanisme de la crise de 2022.</p>`));
    s.push(boite('4. Le plafonnement des revenus inframarginaux',
      cap > 0 ? `<p>Le prix de marché reste de ${numN(p2, 2)} euros, ce qui conserve l’incitation à économiser l’électricité et à faire tourner les centrales coûteuses, mais les filières inframarginales ne gardent que 180 euros par MWh. L’excédent prélevé vaut $(${texN(p2, 2)}-180)\\times(${texN(d.Kr, 0)}+${texN(d.Kn, 0)}) = ${texN(cap, 0)}$ milliers d’euros par heure, que l’État peut redistribuer aux consommateurs sous une forme indépendante de leur consommation.</p>`
        : `<p>Le prix de marché, ${numN(p2, 2)} euros, reste inférieur à 180 euros : le plafond ne s’applique pas et ne rapporte rien. Il n’aurait d’effet que si le prix du gaz montait encore. L’avantage de ce dispositif sur un plafonnement du prix lui-même est qu’il laisse le prix jouer son rôle de signal.</p>`));
    s.push(boite('5. L’effet des énergies renouvelables sur le prix',
      `<p>L’éolien et le solaire fournissent maintenant ${num(d.Kr + d.aj)} GW, et la demande restante est de $${texN(d.D, 0)}-${texN(d.Kr + d.aj, 0)} = ${texN(d.D - d.Kr - d.aj, 0)}$ GW. ${reste > 0 ? `Le nucléaire, avec ${num(d.Kn)} GW, ne la couvre pas entièrement : le gaz reste marginal pour ${num(reste)} GW et le prix ne change pas, à ${numN(p1, 2)} euros. Le gain est ici une économie de gaz, ${num(d.aj)} GWh d’électricité par heure, et non une baisse du prix.` : `Le nucléaire suffit à la couvrir${Kn3 < d.Kn ? ' sans tourner à pleine capacité' : ''} : il devient la filière marginale, et le prix tombe de ${numN(p1, 2)} à ${num(p3)} euros par MWh.`}</p>`
      + `<p>${reste > 0 ? 'Avec quelques gigawatts de plus, le gaz sortirait du marché et le prix chuterait au coût marginal du nucléaire.' : ''} Plus il y a de vent et de soleil, plus le prix est bas aux heures où ces filières produisent : elles font baisser leur propre rémunération, phénomène appelé cannibalisation. C’est l’une des raisons d’être des contrats pour différence, qui garantissent un prix de référence au producteur.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: s.join('') };
  }
};

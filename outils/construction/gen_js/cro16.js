/* Générateur cro16 : rente foncière et étendue d'une ville monocentrique (Alonso, Mills et Muth) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { x: randInt(8, 24), h: pick([200, 250, 400, 500]), th: pick([0.4, 0.5, 0.6]), t: randInt(12, 30) * 10, ra: pick([1, 1.5, 2, 3]), w: randInt(28, 45) * 1000, bt: pick([0.2, 0.25, 0.3, 0.4]), pop: pick([20, 30, 40, 50]) };
      d.N = d.th * Math.PI * d.x * d.x * 1e6 / d.h;
      d.N = Math.round(d.N / 10000) * 10000;
      ok = d.N >= 100000 && d.N <= 2500000 && d.t * d.x + d.ra * d.h < 0.35 * d.w;
    }
    d.xb = Math.sqrt(d.N * d.h / 1e6 / (d.th * Math.PI));
    const r = (x, t, xb) => d.ra + (t === undefined ? d.t : t) * ((xb || d.xb) - x) / d.h;
    const x5 = 5, t2 = d.t * (1 - d.bt), xb2 = d.xb * Math.sqrt(1 + d.pop / 100);
    const cons = d.w - d.t * d.xb - d.ra * d.h, tot = d.t * d.xb / 3 * d.N / 1e6;
    const contexte = `Une ville circulaire a tous ses emplois au centre. Elle compte ${num(d.N)} ménages identiques, qui gagnent ${num(d.w)} euros par an et occupent chacun ${num(d.h)} m² de terrain. Seuls ${pc(100 * d.th, 0)} du sol sont constructibles, le reste étant occupé par la voirie, les parcs et les bureaux. Habiter un kilomètre plus loin coûte à un ménage ${num(d.t)} euros de plus par an de transport, temps compris. Autour de la ville, l’agriculture verse une rente de ${numN(d.ra, 1)} euro${d.ra >= 2 ? 's' : ''} par m² et par an.`;
    const questions = [
      'Calculer le rayon de la ville.',
      'Pourquoi le loyer du terrain doit-il diminuer avec la distance ? Établir son expression et le calculer au centre, à 5 kilomètres et en périphérie.',
      'Calculer la consommation d’un ménage, une fois payés le terrain et le transport. Quelle est la rente différentielle totale, au-delà de la rente agricole ?',
      `Un réseau de transport rapide réduit de ${pc(100 * d.bt, 0)} le coût de la distance. À population et taille des terrains inchangées, qui y gagne ?`,
      `La population augmente de ${pc(d.pop, 0)}. Que deviennent le rayon de la ville et le loyer au centre ? Qu’observerait-on si une ceinture verte empêchait la ville de s’étendre ?`
    ];
    const s = [];
    s.push(boite('1. L’étendue de la ville',
      `<p>Les ménages ont besoin de $${texN(d.N, 0)}\\times ${texN(d.h, 0)}$ m², soit ${numN(d.N * d.h / 1e6, 0)} km². Un disque de rayon $\\bar x$ en offre $${texN(d.th, 1)}\\,\\pi\\bar x^2$, d’où :</p>`
      + formule(`\\bar x = \\sqrt{\\frac{${texN(d.N * d.h / 1e6, 0)}}{${texN(d.th, 1)}\\,\\pi}} \\approx ${texN(d.xb, 1)}\\ \\text{km}`)));
    s.push(boite('2. La rente foncière',
      `<p>Les ménages étant identiques et libres de leur choix, ils doivent atteindre partout le même niveau de vie : sinon, tous voudraient habiter au même endroit et le loyer y monterait. Ce qu’un ménage économise en transport, il le paie donc en loyer. Avec un terrain de ${num(d.h)} m², un kilomètre de moins, qui fait gagner ${num(d.t)} euros, augmente le loyer du m² de :</p>`
      + formule(`\\frac{t}{h} = \\frac{${texN(d.t, 0)}}{${texN(d.h, 0)}} = ${texN(d.t / d.h, 2)}\\ \\text{euro}`)
      + `<p>En périphérie, le propriétaire est indifférent entre louer à un ménage et à un agriculteur : le loyer y est égal à la rente agricole. D’où :</p>`
      + formule(`r(x) = ${texN(d.ra, 1)}+${texN(d.t / d.h, 2)}\\,(${texN(d.xb, 1)}-x)`)
      + tab(['Distance au centre', 'Loyer annuel du m² (€)', 'Loyer du terrain (€)', 'Transport (€)'], [
        ['0 km', numN(r(0), 2), numN(r(0) * d.h, 0), '0'], ['5 km', numN(r(x5), 2), numN(r(x5) * d.h, 0), num(d.t * x5)], [numN(d.xb, 1) + ' km', numN(d.ra, 2), numN(d.ra * d.h, 0), numN(d.t * d.xb, 0)]
      ])
      + `<p>La somme du loyer et du transport est la même partout, ${numN(d.t * d.xb + d.ra * d.h, 0)} euros.</p>`));
    s.push(boite('3. Niveau de vie et rente totale',
      `<p>La consommation vaut $${texN(d.w, 0)}-${texN(d.t * d.xb + d.ra * d.h, 0)} = ${texN(cons, 0)}$ euros par ménage. La rente différentielle du terrain d’un ménage, $t(\\bar x-x)$, décroît du centre à la périphérie ; il faut en faire la moyenne sur le disque. La distance moyenne au centre d’un disque de rayon $\\bar x$ étant $\\frac{2}{3}\\bar x$, cette rente vaut en moyenne $\\frac{1}{3}t\\bar x\\approx ${texN(d.t * d.xb / 3, 0)}$ euros, et la dépense moyenne de transport le double. Au total :</p>`
      + formule(`${texN(d.N, 0)}\\times ${texN(d.t * d.xb / 3, 0)} \\approx ${texN(tot, 0)}\\ \\text{millions d’euros par an}`)
      + `<p>Cette rente ne rémunère aucun effort des propriétaires : elle provient de la proximité des emplois. C’est l’argument des partisans d’un impôt sur la valeur des terrains, qui ne réduit pas la quantité de sol disponible.</p>`));
    const g4 = (d.t - t2) * d.xb, rt2 = t2 * d.xb / 3 * d.N / 1e6;
    s.push(boite('4. De meilleurs transports',
      `<p>Le coût d’un kilomètre passe à ${num(t2)} euros. L’étendue de la ville ne change pas, puisque la population et les terrains sont les mêmes. Le loyer au centre baisse de ${numN(r(0), 2)} à ${numN(r(0, t2), 2)} euros par m² : la proximité a moins de valeur. Chaque ménage consomme ${numN(g4, 0)} euros de plus par an, où qu’il habite, celui du centre grâce à la baisse de son loyer, celui de la périphérie grâce à la baisse de son coût de transport.</p>`
      + `<p>Les propriétaires perdent ${numN(tot - rt2, 0)} millions d’euros de rente par an. Ce résultat vaut pour une ville dont la population est fixe. Si des ménages extérieurs peuvent s’y installer, ils viennent jusqu’à ce que l’avantage disparaisse : la ville s’étend, les loyers remontent, et ce sont finalement les propriétaires qui captent le gain.</p>`));
    s.push(boite('5. La croissance urbaine',
      `<p>La surface est proportionnelle à la population, donc le rayon à sa racine carrée : $\\bar x\\approx ${texN(d.xb, 1)}\\times\\sqrt{${texN(1 + d.pop / 100, 2)}}\\approx ${texN(xb2, 1)}$ km. Le loyer au centre passe à ${numN(r(0, d.t, xb2), 2)} euros par m², et le niveau de vie de chaque ménage baisse de $${texN(d.t, 0)}\\times(${texN(xb2, 1)}-${texN(d.xb, 1)})\\approx ${texN(d.t * (arr(xb2, 1) - arr(d.xb, 1)), 0)}$ euros : une ville plus grande n’est avantageuse que si les salaires y augmentent, grâce aux économies d’agglomération.</p>`
      + `<p>Avec une ceinture verte, les nouveaux ménages ne peuvent se loger qu’en réduisant la taille de tous les terrains, à $\\frac{${texN(d.h, 0)}}{${texN(1 + d.pop / 100, 2)}}\\approx ${texN(d.h / (1 + d.pop / 100), 0)}$ m². La ville est plus dense et les trajets plus courts, mais les loyers montent partout, y compris en bordure, où ils dépassent alors la rente agricole : la protection des terres a un coût pour les locataires et un gain pour les propriétaires.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

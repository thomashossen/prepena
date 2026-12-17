/* Générateur mic16 : collusion dans un oligopole répété (Cournot ou Bertrand), stratégies de déclenchement */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const conc = (!o.concurrence || o.concurrence === 'auto') ? pick(['cournot', 'bertrand']) : o.concurrence;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.n = pick([2, 2, 3, 3, 4, 5]);
      const base = 4 * d.n * (d.n + 1);
      d.A = base * randInt(1, Math.max(1, Math.floor(240 / base)));
      if (d.A < 40) continue;
      d.c = 5 * randInt(2, 12); d.a = d.c + d.A;
      d.delta = pick([0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9]);
      const seuil = conc === 'cournot' ? (d.n + 1) * (d.n + 1) / (d.n * d.n + 6 * d.n + 1) : 1 - 1 / d.n;
      if (Math.abs(d.delta - seuil) < 0.015) continue;
      ok = true;
    }
    const n = d.n, A = d.A, a = d.a, c = d.c, delta = d.delta;
    const marche = pick(['du ciment dans une région isolée', 'des transports en autocar sur une liaison', 'de la farine dans une zone de chalandise', 'des liaisons aériennes entre deux villes']);
    const nbr = ['', '', 'deux', 'trois', 'quatre', 'cinq'][n];
    const contexte = `Sur le marché ${marche}, ${nbr} entreprises identiques, de coût marginal constant égal à ${c} et sans coût fixe, font face à la demande inverse $P = ${a} - Q$, où $Q$ est la quantité totale. Elles se font concurrence ${conc === 'cournot' ? 'en quantités' : 'en prix, avec un produit homogène'} à chaque période, indéfiniment, et actualisent leurs profits avec le facteur $\\delta = ${texN(delta, 2)}$.`;
    const questions = [
      `Déterminer l’équilibre du jeu en un coup${conc === 'cournot' ? ' (quantités, prix et profits)' : ' (prix et profits)'}.`,
      'Les entreprises s’entendent pour produire ensemble la quantité de monopole et se partager le marché à parts égales. Calculer le prix et le profit de chacune.',
      'Une entreprise envisage de tricher pendant une période, les autres respectant l’accord. Quelle est sa meilleure déviation et quel profit en tire-t-elle ?',
      'Les entreprises suivent une stratégie de déclenchement : respecter l’accord tant que personne n’a triché, revenir pour toujours à l’équilibre du jeu en un coup sinon. À quelle condition sur le facteur d’actualisation la collusion est-elle soutenable ? L’est-elle ici ?'
    ];
    if (niv === '2') questions.push(`Quel est le nombre maximal d’entreprises pour lequel la collusion resterait soutenable avec $\\delta = ${texN(delta, 2)}$ ? Comparer avec le cas d’une concurrence ${conc === 'cournot' ? 'en prix' : 'en quantités'}, et commenter les implications pour le contrôle des concentrations.`);
    const S = [];
    const Qm = A / 2, pm = a - Qm, pic = A * A / (4 * n);
    let piN, piD, seuil;
    if (conc === 'cournot') {
      const qN = A / (n + 1), pN = a - n * qN; piN = qN * qN;
      S.push(boite('1. L’équilibre de Cournot',
        `<p>L’entreprise $i$ maximise $\\left(${a} - q_{i} - Q_{-i} - ${c}\\right)q_{i}$, où $Q_{-i}$ est la production des autres ; la condition du premier ordre donne la meilleure réponse $q_{i} = \\frac{${A} - Q_{-i}}{2}$. À l’équilibre symétrique, $Q_{-i} = ${n - 1}q$ :</p>`
        + formule(`q = \\frac{${A} - ${n - 1}q}{2} \\iff q^{N} = \\frac{${A}}{${n + 1}} = ${texN(qN, 2)}, \\qquad P^{N} = ${a} - ${n}\\times ${texN(qN, 2)} = ${texN(pN, 2)}, \\qquad \\pi^{N} = (${texN(pN, 2)} - ${c})\\times ${texN(qN, 2)} = ${texN(piN, 2)}`)));
      const qd = (n + 1) * A / (4 * n), Qo = (n - 1) * A / (2 * n); piD = qd * qd;
      S.push(boite('2. Le cartel', `<p>La production de monopole maximise $(${a} - Q - ${c})Q$ : $Q^{m} = \\frac{${A}}{2} = ${texN(Qm, 2)}$, au prix $P^{m} = ${texN(pm, 2)}$. Chaque entreprise produit $\\frac{${texN(Qm, 2)}}{${n}} = ${texN(Qm / n, 2)}$ et gagne $\\pi^{c} = \\frac{${A}^{2}}{4\\times ${n}} = ${texN(pic, 2)}$, soit ${numN(pic / piN, 2)} fois son profit de Cournot.</p>`));
      S.push(boite('3. La déviation', `<p>Supposons que les ${n - 1} autre${n > 2 ? 's' : ''} entreprise${n > 2 ? 's' : ''} respecte${n > 2 ? 'nt' : ''} l’accord : ${n > 2 ? 'elles produisent' : 'elle produit'} au total $${n - 1}\\times ${texN(Qm / n, 2)} = ${texN(Qo, 2)}$. L’entreprise qui triche choisit alors la quantité qui maximise son propre profit face à cette production, c’est-à-dire sa meilleure réponse établie à la question 1, avec $Q_{-i} = ${texN(Qo, 2)}$ : $q^{d} = \\frac{${A} - ${texN(Qo, 2)}}{2} = ${texN(qd, 2)}$ ; le prix tombe à $${a} - ${texN(Qo, 2)} - ${texN(qd, 2)} = ${texN(a - Qo - qd, 2)}$ et le tricheur gagne $\\pi^{d} = (${texN(a - Qo - qd, 2)} - ${c})\\times ${texN(qd, 2)} = ${texN(piD, 2)}$, contre ${numN(pic, 2)} en respectant l’accord. Le gain de la tricherie est réel, mais il n’est obtenu qu’une fois : dès que les autres s’en aperçoivent, ils reviennent à l’équilibre de Cournot.</p>`));
      seuil = (n + 1) * (n + 1) / (n * n + 6 * n + 1);
    } else {
      piN = 0; piD = A * A / 4;
      S.push(boite('1. L’équilibre de Bertrand', `<p>Avec un produit homogène, les consommateurs achètent tous à l’entreprise la moins chère. Si le prix le plus bas dépassait le coût marginal ${c}, une entreprise pourrait le baisser très légèrement, capter toute la demande et accroître son profit : ce prix ne peut donc pas être un équilibre. Un prix inférieur au coût marginal ne l’est pas non plus, puisque l’entreprise qui le pratique perd de l’argent sur chaque unité vendue. À l’équilibre, le prix est donc égal au coût marginal, $P^{N} = ${c}$, et les profits sont nuls, même avec ${n === 2 ? 'deux entreprises seulement' : 'un petit nombre d’entreprises'} : c’est le paradoxe de Bertrand.</p>`));
      S.push(boite('2. Le cartel', `<p>Le cartel fixe le prix de monopole, qui maximise le profit total $(P - ${c})(${a} - P)$. Cette fonction du second degré en $P$ s’annule en $P = ${c}$ et en $P = ${a}$, et atteint son maximum à mi-chemin : $P^{m} = \\frac{${a} + ${c}}{2} = ${texN(pm, 2)}$, pour une quantité $Q^{m} = ${texN(Qm, 2)}$ et un profit total $\\frac{${A}^{2}}{4} = ${texN(A * A / 4, 2)}$ ; partagé à parts égales, il donne à chaque entreprise $\\pi^{c} = \\frac{${texN(A * A / 4, 2)}}{${n}} = ${texN(pic, 2)}$.</p>`));
      S.push(boite('3. La déviation', `<p>En fixant un prix très légèrement inférieur à ${numN(pm, 2)}, le tricheur capte toute la demande et obtient presque tout le profit de monopole : $\\pi^{d} \\approx ${texN(piD, 2)}$, soit ${n} fois son profit de cartel.</p>`));
      seuil = 1 - 1 / n;
    }
    const vc = pic / (1 - delta), vd = piD + delta * piN / (1 - delta);
    S.push(boite('4. La soutenabilité de la collusion',
      `<p>Le jeu est répété indéfiniment, et chaque entreprise applique la stratégie suivante : respecter l’accord tant que tous l’ont respecté, et revenir pour toujours à l’équilibre non coopératif dès qu’une déviation est observée. Respecter l’accord rapporte $\\pi^{c}$ à chaque période, soit, avec le facteur d’actualisation $\\delta$, $\\pi^{c}(1 + \\delta + \\delta^{2} + \\cdots) = \\frac{\\pi^{c}}{1-\\delta}$. Tricher rapporte $\\pi^{d}$ une fois, puis $\\pi^{N}$ à chaque période suivante, soit $\\pi^{d} + \\pi^{N}(\\delta + \\delta^{2} + \\cdots) = \\pi^{d} + \\frac{\\delta\\,\\pi^{N}}{1-\\delta}$. La collusion est soutenable si personne n’a intérêt à tricher :</p>`
      + formule(`\\frac{\\pi^{c}}{1-\\delta} \\geq \\pi^{d} + \\frac{\\delta\\,\\pi^{N}}{1-\\delta} \\iff \\delta \\geq \\frac{\\pi^{d}-\\pi^{c}}{\\pi^{d}-\\pi^{N}} = ${conc === 'cournot' ? `\\frac{(n+1)^{2}}{n^{2}+6n+1} = \\frac{${(n + 1) * (n + 1)}}{${n * n + 6 * n + 1}}` : `1 - \\frac{1}{n} = \\frac{${n - 1}}{${n}}`} \\approx ${texN(seuil, 3)}`)
      + `<p>Pour obtenir le seuil, on multiplie l’inégalité par $1 - \\delta$ : $\\pi^{c} \\geq (1 - \\delta)\\,\\pi^{d} + \\delta\\,\\pi^{N}$, soit $\\delta(\\pi^{d} - \\pi^{N}) \\geq \\pi^{d} - \\pi^{c}$, puis on divise par $\\pi^{d} - \\pi^{N}$, qui est positif. ${conc === 'cournot' ? `En remplaçant les profits par leurs expressions générales, $\\pi^{c} = \\frac{A^{2}}{4n}$, $\\pi^{d} = \\frac{(n+1)^{2}A^{2}}{16n^{2}}$ et $\\pi^{N} = \\frac{A^{2}}{(n+1)^{2}}$, et en simplifiant par $A^{2}$, on obtient le seuil indiqué.` : `Ici, $\\pi^{N} = 0$ et $\\pi^{d} = n\\,\\pi^{c}$, de sorte que le seuil vaut $\\frac{n\\,\\pi^{c} - \\pi^{c}}{n\\,\\pi^{c}} = 1 - \\frac{1}{n}$.`}</p>`
      + `<p>Avec $\\delta = ${texN(delta, 2)}$, respecter l’accord vaut ${numN(vc, 1)} et tricher ${numN(vd, 1)} : la collusion est ${delta >= seuil ? '<b>soutenable</b>, sans accord écrit, par la seule menace de représailles' : '<b>instable</b> : le gain immédiat de la tricherie l’emporte sur la perte future'}.</p>`
      + methode('<p>La condition fait apparaître les facteurs de la collusion tacite : un petit nombre d’entreprises, des interactions fréquentes (un facteur d’actualisation proche de 1 pour des périodes courtes), une punition sévère et une détection rapide des déviations, que favorise la transparence des prix.</p>')));
    if (niv === '2') {
      const sC = m => (m + 1) * (m + 1) / (m * m + 6 * m + 1), sB = m => 1 - 1 / m;
      const s = conc === 'cournot' ? sC : sB, s2 = conc === 'cournot' ? sB : sC;
      let nmax = 1; while (nmax < 200 && s(nmax + 1) <= delta) nmax++;
      let nmax2 = 1; while (nmax2 < 200 && s2(nmax2 + 1) <= delta) nmax2++;
      const dit = m => (m < 2 ? 'aucun nombre d’entreprises, même deux' : `${numN(m, 0)} entreprises au plus`);
      S.push(boite('5. Concentration et collusion',
        `<p>Le seuil croît avec le nombre d’entreprises. Avec $\\delta = ${texN(delta, 2)}$, la collusion reste soutenable pour ${dit(nmax)} en concurrence ${conc === 'cournot' ? 'en quantités' : 'en prix'}, et pour ${dit(nmax2)} en concurrence ${conc === 'cournot' ? 'en prix' : 'en quantités'}. Pour deux entreprises, le seuil vaut $\\frac{9}{17} \\approx 0{,}53$ en quantités et $\\frac{1}{2}$ en prix : la punition de Cournot, qui laisse un profit positif, est moins dissuasive ; mais le seuil de Cournot croît moins vite avec le nombre d’entreprises.</p>`
        + `<p>Une concentration qui réduit le nombre d’entreprises peut faire passer le marché au-dessous du seuil et rendre la collusion tacite soutenable : c’est l’un des « effets coordonnés » qu’examinent les autorités de concurrence dans le contrôle des concentrations, à côté des effets unilatéraux.</p>`));
    }
    S.push(plusLoin('<p>Green et Porter (1984) montrent que, lorsque les prix des concurrents ne sont pas observés, la collusion ne peut être soutenue que par des guerres des prix périodiques ; Rotemberg et Saloner (1986) que la tentation de tricher est maximale lorsque la demande est forte.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur cro14 : une pêcherie en accès libre (Gordon-Schaefer) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { r: pick([0.4, 0.5, 0.6, 0.8]), K: randInt(4, 20) * 10, q: pick([0.001, 0.002, 0.004, 0.005]), p: pick([2, 2.5, 3, 4, 5]), xo: pick([0.2, 0.25, 0.3, 0.4]) };
      d.c = d.xo * d.p * d.q * d.K * 1000;                 // k€ par bateau
      d.El = d.r / d.q * (1 - d.xo);
      ok = Math.abs(arr(d.c, 0) - d.c) < 1e-9 && d.c >= 40 && Math.abs(arr(d.El, 0) - d.El) < 1e-9 && Math.abs(arr(d.El / 2, 0) - d.El / 2) < 1e-9 && d.El <= 600;
    }
    const X = E => d.K * (1 - d.q * E / d.r), H = E => d.q * E * X(E), pi = E => d.p * H(E) - d.c * E / 1000;
    const Em = d.r / (2 * d.q), Eo = d.El / 2, El = d.El;
    const contexte = `Une zone de pêche abrite une espèce dont la biomasse, sans pêche, se stabiliserait à ${num(d.K)} milliers de tonnes. Avec une biomasse $X$, le stock augmente naturellement de $${texN(d.r, 1)}\\,X\\left(1-\\frac{X}{${texN(d.K, 0)}}\\right)$ milliers de tonnes par an. $E$ bateaux capturent chaque année $H = ${texN(d.q, 3)}\\,E\\,X$ milliers de tonnes, vendues ${numN(d.p, 1)} euros le kilogramme. Un bateau coûte ${num(d.c)} milliers d’euros par an, salaires et rémunération normale du capital compris.`;
    const questions = [
      'À quel niveau le stock se stabilise-t-il pour un nombre donné de bateaux ? En déduire la prise annuelle durable en fonction de $E$, et le nombre de bateaux qui la rend maximale.',
      'L’accès est libre. Combien de bateaux pêchent à l’équilibre ? Quelle est la rente dégagée ?',
      'Quel nombre de bateaux maximise la rente totale ? Comparer les trois situations.',
      'Quelle taxe par bateau conduirait l’accès libre à la situation efficace ? Quelles autres solutions peut-on envisager ?',
      'Une subvention abaisse le coût des bateaux de 20 %. Quel est son effet à long terme sur l’accès libre ?'
    ];
    const s = [];
    s.push(boite('1. La prise durable',
      `<p>Le stock est stable lorsque la prise est égale à la croissance naturelle : $${texN(d.q, 3)}\\,E\\,X = ${texN(d.r, 1)}\\,X\\left(1-\\frac{X}{${texN(d.K, 0)}}\\right)$. En simplifiant par $X$, qui n’est pas nul :</p>`
      + formule(`X = ${texN(d.K, 0)}\\left(1-\\frac{${texN(d.q, 3)}\\,E}{${texN(d.r, 1)}}\\right) = ${texN(d.K, 0)}\\left(1-\\frac{E}{${texN(d.r / d.q, 0)}}\\right)`)
      + `<p>Au-delà de ${num(d.r / d.q)} bateaux, l’espèce disparaîtrait. La prise durable, $H(E) = ${texN(d.q * d.K, 3)}\\,E\\left(1-\\frac{E}{${texN(d.r / d.q, 0)}}\\right)$, est une parabole : elle augmente d’abord avec le nombre de bateaux, puis diminue, car le stock s’épuise. Elle est maximale au milieu de ses racines, pour ${num(Em)} bateaux ; le stock vaut alors ${num(d.K / 2)} milliers de tonnes, la moitié de son maximum, et la prise ${numN(H(Em), 1)} milliers de tonnes.</p>`));
    s.push(boite('2. L’accès libre',
      `<p>Un nouveau bateau entre tant que ce qu’il rapporte dépasse son coût. Chaque bateau pêche en moyenne $${texN(d.q, 3)}\\,X$ milliers de tonnes ; l’entrée s’arrête quand la recette moyenne est égale au coût, soit, en millions d’euros :</p>`
      + formule(`${texN(d.p, 1)}\\times ${texN(d.q, 3)}\\,X = ${texN(d.c / 1000, 3)} \\iff X = ${texN(d.xo * d.K, 1)}`)
      + `<p>milliers de tonnes, soit ${pc(100 * d.xo, 0)} du stock vierge. D’après la question 1, ce stock correspond à $E = ${texN(d.r / d.q, 0)}\\times(1-${texN(d.xo, 2)}) = ${texN(El, 0)}$ bateaux, qui pêchent ${numN(H(El), 1)} milliers de tonnes. La rente est nulle : les recettes, ${numN(d.p * H(El), 1)} millions d’euros, sont entièrement absorbées par les coûts. Un bateau ne tient pas compte de ce que ses prises réduisent celles des autres : c’est la tragédie des biens communs.</p>`));
    s.push(boite('3. L’exploitation efficace',
      `<p>La rente totale vaut $${texN(d.p, 1)}\\,H(E)-${texN(d.c / 1000, 3)}\\,E$. Elle s’annule pour $E = 0$ et pour $E = ${texN(El, 0)}$, et c’est une parabole tournée vers le bas : elle est maximale au milieu, pour ${num(Eo)} bateaux, deux fois moins qu’en accès libre.</p>`
      + tab(['', 'Bateaux', 'Stock (kt)', 'Prise (kt)', 'Rente'], [
        ['Exploitation efficace', num(Eo), numN(X(Eo), 1), numN(H(Eo), 1), numN(pi(Eo), 1)],
        ['Prise maximale', num(Em), numN(X(Em), 1), numN(H(Em), 1), numN(pi(Em), 1)],
        ['Accès libre', num(El), numN(X(El), 1), numN(H(El), 1), '0']
      ], 'kt : milliers de tonnes ; rente en millions d’euros par an')
      + `<p>L’exploitation efficace conserve un stock plus élevé que celui qui donne la prise maximale, parce qu’un poisson abondant coûte moins cher à pêcher. ${H(Eo) > H(El) ? 'Elle fournit même davantage de poisson que l’accès libre, avec deux fois moins de bateaux.' : 'Elle fournit un peu moins de poisson que l’accès libre, mais avec deux fois moins de bateaux.'}</p>`));
    const tau = d.p * d.q * X(Eo) * 1000 - d.c;
    s.push(boite('4. Taxe, quotas et gestion collective',
      `<p>Avec ${num(Eo)} bateaux, chacun rapporte $${texN(d.p, 1)}\\times ${texN(d.q, 3)}\\times ${texN(X(Eo), 1)} = ${texN(d.p * d.q * X(Eo), 3)}$ million d’euros et coûte ${num(d.c)} milliers d’euros. Une taxe annuelle égale à la différence, ${num(tau)} milliers d’euros par bateau, annule le gain à l’entrée exactement au nombre efficace. Elle rapporte $${texN(Eo, 0)}\\times ${texN(tau, 0)} = ${texN(Eo * tau / 1000, 1)}$ millions d’euros, c’est-à-dire toute la rente : c’est une taxe pigouvienne, égale au tort que chaque bateau cause aux autres.</p>`
      + `<p>Un total de captures de ${numN(H(Eo), 1)} milliers de tonnes réparti en quotas cessibles atteindrait le même résultat en laissant la rente aux pêcheurs, qui la gagneraient en vendant ou en utilisant leurs droits. Enfin, Ostrom (1990) a montré que des communautés de pêcheurs parviennent à se donner et à faire respecter des règles sans privatisation ni intervention de l’État, lorsque le groupe est bien délimité et que chacun surveille les autres.</p>`));
    const Xs = 0.8 * d.xo * d.K, Es = d.r / d.q * (1 - 0.8 * d.xo);
    s.push(boite('5. L’effet d’une subvention',
      `<p>Le coût passe à ${numN(0.8 * d.c, 1)} milliers d’euros, et le stock d’accès libre, proportionnel au coût, à ${numN(Xs, 1)} milliers de tonnes. Le nombre de bateaux monte à ${num(Es)} et la prise ${H(Es) < H(El) ? 'tombe' : 'passe'} à ${numN(H(Es), 1)} milliers de tonnes. La rente est de nouveau nulle : la subvention n’enrichit pas durablement les pêcheurs, elle attire de nouveaux bateaux et réduit ${H(Es) < H(El) ? 'le stock et les prises' : 'le stock'}. L’accord conclu en 2022 à l’Organisation mondiale du commerce interdit d’ailleurs les subventions à la pêche des stocks déjà surexploités.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

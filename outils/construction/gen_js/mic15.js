/* Générateur mic15 : jeu simultané et jeu séquentiel, induction à rebours, menaces non crédibles et valeur de l'engagement
   (situations reprises des exercices du cours de théorie des jeux de l'auteur) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const HIST = [
      { n1: 'L’entreprise 1', n2: 'l’entreprise 2', a: ['Agressive', 'Passive'], b: ['Agressive', 'Passive'], ctx: 'Deux entreprises choisissent leur stratégie de capacité : agressive (extension de capacité) ou passive (capacité inchangée).' },
      { n1: 'L’entreprise A', n2: 'l’entreprise B', a: ['Haute qualité', 'Basse qualité'], b: ['Haute qualité', 'Basse qualité'], ctx: 'Deux entreprises informatiques choisissent de lancer un système de haute ou de basse qualité.' },
      { n1: 'La génération âgée', n2: 'la génération jeune', a: ['Épargner', 'Dilapider'], b: ['Aider', 'Ne pas aider'], ctx: 'La génération âgée choisit d’épargner pour ses vieux jours ou de dilapider son revenu ; la génération jeune choisit d’aider ou non ses aînés.' },
      { n1: 'L’entreprise 1', n2: 'l’entreprise 2', a: ['Norme A', 'Norme B'], b: ['Norme A', 'Norme B'], ctx: 'Deux entreprises choisissent la norme technique de leur produit.' }
    ];
    const h = pick(HIST);
    const fm = x => (x < 0 ? '−' + Math.abs(x) : String(x));
    let A, B, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      A = [[randInt(0, 12), randInt(0, 12)], [randInt(0, 12), randInt(0, 12)]].map(r => r.map(x => x * 5));
      B = [[randInt(0, 12), randInt(0, 12)], [randInt(0, 12), randInt(0, 12)]].map(r => r.map(x => x * 5));
      if (A[0][0] === A[1][0] || A[0][1] === A[1][1] || B[0][0] === B[0][1] || B[1][0] === B[1][1]) continue;
      // suiveur 2 : réponse à chaque action de 1 ; meneur 1 compare
      const r2 = i => (B[i][0] > B[i][1] ? 0 : 1), r1 = j => (A[0][j] > A[1][j] ? 0 : 1);
      if (A[0][r2(0)] === A[1][r2(1)] || B[r1(0)][0] === B[r1(1)][1]) continue;
      // on veut des jeux où l'ordre compte : au moins un des deux équilibres séquentiels diffère d'un équilibre simultané, ou plusieurs équilibres simultanés
      const purs = [];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (r1(j) === i && r2(i) === j) purs.push([i, j]);
      const s1 = [r2(0), r2(1)], i1 = A[0][s1[0]] > A[1][s1[1]] ? 0 : 1;
      const s2 = [r1(0), r1(1)], j2 = B[s2[0]][0] > B[s2[1]][1] ? 0 : 1;
      const interessant = purs.length !== 1 || !(purs[0][0] === i1 && purs[0][1] === s1[i1]) || !(purs[0][1] === j2 && purs[0][0] === s2[j2]);
      if (!interessant) continue;
      ok = true;
    }
    const r2 = i => (B[i][0] > B[i][1] ? 0 : 1), r1 = j => (A[0][j] > A[1][j] ? 0 : 1);
    const cell = (i, j) => `(${fm(A[i][j])} ; ${fm(B[i][j])})`;
    const P1 = h.n1, P2 = h.n2, P2m = P2.charAt(0).toUpperCase() + P2.slice(1);
    const tableau = tab([''].concat(h.b), [0, 1].map(i => [h.a[i]].concat([0, 1].map(j => cell(i, j)))), `En ligne, les choix de ${P1.toLowerCase()} ; en colonne, ceux de ${P2}. Le premier gain est celui du joueur ligne.`);
    const contexte = `${h.ctx} Les gains sont donnés par la matrice suivante.`;
    const questions = [
      'On suppose les choix simultanés. Déterminer les équilibres de Nash en stratégies pures.',
      `${P1} choisit désormais en premier, et ${P2} observe ce choix avant de choisir. Représenter le jeu par un arbre et déterminer l’équilibre parfait en sous-jeux par induction à rebours.`,
      `Même question si ${P2} choisit en premier.`,
      'Chaque joueur préfère-t-il jouer en premier ou en second ? Combien serait-il prêt à dépenser pour devenir le meneur lorsque l’autre l’est ?'
    ];
    if (niv === '2') questions.push(`Lorsque ${P1.toLowerCase()} joue en premier, écrire la forme normale du jeu séquentiel (${P2} a quatre stratégies) et déterminer ses équilibres de Nash. Lesquels reposent sur des menaces non crédibles ?`);
    const S = [];
    const purs = [];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (r1(j) === i && r2(i) === j) purs.push([i, j]);
    S.push(boite('1. Le jeu simultané',
      `<p>Meilleures réponses du joueur ligne : face à « ${h.b[0]} », « ${h.a[r1(0)]} » ; face à « ${h.b[1]} », « ${h.a[r1(1)]} ». Meilleures réponses du joueur colonne : face à « ${h.a[0]} », « ${h.b[r2(0)]} » ; face à « ${h.a[1]} », « ${h.b[r2(1)]} ».</p>`
      + `<p>${purs.length === 0 ? 'Aucun profil n’est une meilleure réponse mutuelle : le jeu simultané n’a pas d’équilibre en stratégies pures (il a un équilibre en stratégies mixtes).' : (purs.length === 1 ? 'Le jeu simultané a un unique équilibre de Nash en stratégies pures : ' : 'Le jeu simultané a deux équilibres de Nash en stratégies pures : ') + purs.map(([i, j]) => `(${h.a[i]}, ${h.b[j]}), de gains ${cell(i, j)}`).join(' et ')}${purs.length ? '.' : ''}</p>`));
    const s1 = [r2(0), r2(1)], i1 = A[0][s1[0]] > A[1][s1[1]] ? 0 : 1;
    const arbre = (lead, foll, gains) => `<p>L’arbre part du nœud du meneur (${lead}), qui choisit entre deux branches ; à l’extrémité de chacune, le suiveur (${foll}) choisit à son tour, et les quatre feuilles portent les gains ${gains}.</p>`;
    S.push(boite('2. Le joueur ligne joue en premier',
      arbre(P1.toLowerCase(), P2, [0, 1].map(i => [0, 1].map(j => cell(i, j)).join(', ')).join(', '))
      + `<p>On part des nœuds du suiveur. Après « ${h.a[0]} », il obtient ${fm(B[0][0])} avec « ${h.b[0]} » et ${fm(B[0][1])} avec « ${h.b[1]} » : il répond « ${h.b[s1[0]]} ». Après « ${h.a[1]} », il obtient ${fm(B[1][0])} ou ${fm(B[1][1])} : il répond « ${h.b[s1[1]]} ». Le meneur anticipe ces réponses : « ${h.a[0]} » lui rapportera ${fm(A[0][s1[0]])} et « ${h.a[1]} » ${fm(A[1][s1[1]])} ; il choisit « ${h.a[i1]} ».</p>`
      + `<p>L’équilibre parfait en sous-jeux est le profil où le meneur joue « ${h.a[i1]} » et le suiveur répond « ${h.b[s1[0]]} » à « ${h.a[0]} » et « ${h.b[s1[1]]} » à « ${h.a[1]} » ; le chemin d’équilibre donne les gains ${cell(i1, s1[i1])}.</p>`));
    const s2 = [r1(0), r1(1)], j2 = B[s2[0]][0] > B[s2[1]][1] ? 0 : 1;
    S.push(boite('3. Le joueur colonne joue en premier',
      `<p>Le joueur ligne, devenu suiveur, répond « ${h.a[s2[0]]} » à « ${h.b[0]} » (${fm(A[s2[0]][0])} contre ${fm(A[1 - s2[0]][0])}) et « ${h.a[s2[1]]} » à « ${h.b[1]} » (${fm(A[s2[1]][1])} contre ${fm(A[1 - s2[1]][1])}). Le joueur colonne anticipe : « ${h.b[0]} » lui rapportera ${fm(B[s2[0]][0])} et « ${h.b[1]} » ${fm(B[s2[1]][1])} ; il choisit « ${h.b[j2]} ». Le chemin d’équilibre donne les gains ${cell(s2[j2], j2)}.</p>`));
    const g1L = A[i1][s1[i1]], g1F = A[s2[j2]][j2], g2L = B[s2[j2]][j2], g2F = B[i1][s1[i1]];
    const comm = (nom, L, F) => (L > F ? `${nom} préfère jouer en premier (${fm(L)} contre ${fm(F)}) et serait prête à dépenser jusqu’à ${numN(L - F, 0)} pour devenir le meneur` : (L < F ? `${nom} préfère jouer en second (${fm(F)} contre ${fm(L)}) : elle n’a aucun intérêt à payer pour devenir le meneur` : `${nom} est indifférent à l’ordre (${fm(L)} dans les deux cas)`));
    S.push(boite('4. La valeur de l’engagement',
      `<p>${comm(P1, g1L, g1F)} ; ${comm(P2, g2L, g2F)}.</p>`
      + methode('<p>Jouer en premier permet de s’engager : le meneur choisit l’issue qui lui est la plus favorable parmi celles que le suiveur accepte. L’avantage du premier joueur n’est pas général : dans un jeu où il vaut mieux connaître le choix de l’autre, comme un jeu de pile ou face, c’est le second qui est avantagé. La course au statut de meneur se traduit par des dépenses (accélération d’un projet, annonce publique, capacités installées) qui peuvent dissiper une partie de ce gain.</p>')));
    if (niv === '2') {
      const strats = [[0, 0], [0, 1], [1, 0], [1, 1]];   // réponse à a0, réponse à a1
      const nomS = s => `${h.b[s[0]]} / ${h.b[s[1]]}`;
      const eqs = [];
      for (let i = 0; i < 2; i++) for (const s of strats) {
        const gi = A[i][s[i]], gj = B[i][s[i]];
        const dev1 = A[1 - i][s[1 - i]] > gi;
        const dev2 = strats.some(t => B[i][t[i]] > gj);
        if (!dev1 && !dev2) eqs.push([i, s]);
      }
      const rows = [0, 1].map(i => [h.a[i]].concat(strats.map(s => cell(i, s[i]))));
      S.push(boite('5. Forme normale et menaces non crédibles',
        `<p>Une stratégie du suiveur précise sa réponse à chacun des deux choix du meneur (réponse à « ${h.a[0]} » / réponse à « ${h.a[1]} »). La forme normale s’écrit :</p>`
        + tab([''].concat(strats.map(nomS)), rows, 'Le premier gain est celui du meneur.')
        + `<p>Ses équilibres de Nash en stratégies pures sont : ${eqs.map(([i, s]) => `(« ${h.a[i]} », « ${nomS(s)} »)`).join(' ; ')}. Seul (« ${h.a[i1]} », « ${nomS(s1)} ») est parfait en sous-jeux ; ${eqs.length > 1 ? 'les autres reposent sur une réponse que le suiveur n’aurait pas intérêt à jouer si le meneur choisissait l’autre branche : c’est une menace (ou une promesse) non crédible, qui ne coûte rien puisqu’elle n’est jamais mise à l’épreuve.' : 'ici, il n’y a pas d’autre équilibre de Nash, et la question de la crédibilité ne se pose pas.'}</p>`));
    }
    S.push(plusLoin('<p>Ces situations reprennent les exercices du cours de théorie des jeux de l’auteur (choix de capacité, systèmes informatiques, épargne et aide entre générations, choix de normes). Le cas de la génération âgée illustre le « dilemme du samaritain » : si la génération jeune ne peut s’empêcher d’aider, ses aînés ont intérêt à dilapider, et c’est la capacité de s’engager à ne pas aider qui les incite à épargner.</p>'));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

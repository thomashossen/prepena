/* Générateur mic14 : jeux sous forme normale, dominance, équilibres de Nash en stratégies pures et mixtes
   (situations reprises des exercices du cours de théorie des jeux de l'auteur) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const HIST = [
      { j1: 'L’entreprise A', j2: 'l’entreprise B', n1: 'A', n2: 'B', s: ['Publicité', 'Pas de publicité', 'Promotion'], ctx: 'Deux entreprises concurrentes décident simultanément de leur politique commerciale.' },
      { j1: 'L’entreprise 1', j2: 'l’entreprise 2', n1: '1', n2: '2', s: ['Technologie A', 'Technologie B', 'Technologie C'], ctx: 'Deux entreprises choisissent simultanément la technologie qu’elles adoptent ; leurs profits dépendent de la compatibilité de leurs choix.' },
      { j1: 'L’entreprise 1', j2: 'l’entreprise 2', n1: '1', n2: '2', s: ['Influencer', 'Renoncer', 'Attendre'], ctx: 'Deux entreprises décident simultanément de faire pression ou non sur un groupe parlementaire.' },
      { j1: 'Le témoin 1', j2: 'le témoin 2', n1: '1', n2: '2', s: ['Appeler', 'Ne rien faire', 'Filmer'], ctx: 'Deux témoins d’une agression décident simultanément d’appeler ou non la police.' },
      { j1: 'Le pays 1', j2: 'le pays 2', n1: '1', n2: '2', s: ['Réduire', 'Polluer', 'Négocier'], ctx: 'Deux pays décident simultanément de leur politique d’émissions.' }
    ];
    const h = pick(HIST);
    const pgcd = (x, y) => { x = Math.abs(x); y = Math.abs(y); while (y) { [x, y] = [y, x % y]; } return x || 1; };
    const frac = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = pgcd(n, d); n /= g; d /= g; return d === 1 ? `${n}` : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; };
    const fm = x => (x < 0 ? '−' + Math.abs(x) : String(x));
    const tx = x => (x < 0 ? `(${x})` : `${x}`);
    const lin = (a, b, v) => `${tx(a)}\\times ${v} + ${tx(b)}\\times(1-${v})`;
    let A, B, nl, nc, ok = false, g = 0, red;
    while (!ok && g++ < 5000) {
      nl = niv === '2' ? 3 : 2; nc = nl;
      A = []; B = [];
      for (let i = 0; i < nl; i++) { A.push([]); B.push([]); for (let j = 0; j < nc; j++) { A[i].push(randInt(-4, 12)); B[i].push(randInt(-4, 12)); } }
      if (niv === '2') {
        const dr = [randInt(1, 3), randInt(1, 3), randInt(1, 3)];
        for (let j = 0; j < 3; j++) A[2][j] = A[0][j] - dr[j];          // la ligne 3 est dominée par la ligne 1
        for (let i = 0; i < 2; i++) B[i][2] = B[i][0] - randInt(1, 3);   // la colonne 3 devient dominée une fois la ligne 3 éliminée
        B[2][2] = Math.max(B[2][0], B[2][1]) + randInt(1, 4);            // mais ne l'est pas au départ
      }
      // pas d'égalité dans les meilleures réponses
      let egal = false;
      for (let j = 0; j < nc; j++) for (let i = 0; i < nl; i++) for (let k = i + 1; k < nl; k++) if (A[i][j] === A[k][j]) egal = true;
      for (let i = 0; i < nl; i++) for (let j = 0; j < nc; j++) for (let k = j + 1; k < nc; k++) if (B[i][j] === B[i][k]) egal = true;
      if (egal) continue;
      red = niv === '2' ? elim(A, B, nl, nc) : { L: [0, 1], Cc: [0, 1], etapes: [] };
      if (red.L.length !== 2 || red.Cc.length !== 2) continue;
      if (niv === '2' && (red.etapes.length < 2)) continue;
      ok = true;
    }
    function elim(A, B, nl, nc) {
      let L = [...Array(nl).keys()], Cc = [...Array(nc).keys()], etapes = [], change = true;
      while (change) {
        change = false;
        for (const i of L) { const dom = L.find(k => k !== i && Cc.every(j => A[k][j] > A[i][j])); if (dom !== undefined) { etapes.push({ j: 1, s: i, par: dom }); L = L.filter(x => x !== i); change = true; break; } }
        if (change) continue;
        for (const j of Cc) { const dom = Cc.find(k => k !== j && L.every(i => B[i][k] > B[i][j])); if (dom !== undefined) { etapes.push({ j: 2, s: j, par: dom }); Cc = Cc.filter(x => x !== j); change = true; break; } }
      }
      return { L, Cc, etapes };
    }
    const S1 = h.s.slice(0, nl), S2 = h.s.slice(0, nc);
    const cell = (i, j) => `(${fm(A[i][j])} ; ${fm(B[i][j])})`;
    const matrice = (lignes, cols, titre) => tab([titre].concat(cols.map(j => `${h.n2} : ${S2[j]}`)), lignes.map(i => [`${h.n1} : ${S1[i]}`].concat(cols.map(j => cell(i, j)))), 'Le premier gain est celui du joueur ' + h.n1 + ', le second celui du joueur ' + h.n2 + '.');
    const contexte = `${h.ctx} Les gains sont donnés par la matrice suivante.`;
    const tableau = matrice([...Array(nl).keys()], [...Array(nc).keys()], '');
    const questions = [];
    if (niv === '2') questions.push('Éliminer itérativement les stratégies strictement dominées. À quel jeu se ramène-t-on ?');
    else questions.push('Un joueur a-t-il une stratégie strictement dominante ? Que peut-on en déduire ?');
    questions.push('Déterminer les meilleures réponses de chaque joueur et les équilibres de Nash en stratégies pures.');
    questions.push('Déterminer les équilibres de Nash en stratégies mixtes du jeu' + (niv === '2' ? ' réduit' : '') + '.');
    questions.push('Les équilibres trouvés sont-ils des optimums de Pareto ? Commenter.');
    const S = [];
    const { L, Cc, etapes } = red;
    // question 1
    if (niv === '2') {
      const txt = etapes.map(e => e.j === 1
        ? `pour le joueur ${h.n1}, « ${S1[e.par]} » rapporte toujours plus que « ${S1[e.s]} » (${[...Array(nc).keys()].filter(j => Cc.includes(j) || true).map(j => fm(A[e.par][j]) + ' contre ' + fm(A[e.s][j])).join(', ')}) : « ${S1[e.s]} » est éliminée`
        : `pour le joueur ${h.n2}, dans le jeu réduit, « ${S2[e.par]} » rapporte toujours plus que « ${S2[e.s]} » : « ${S2[e.s]} » est éliminée`).join(' ; puis ');
      S.push(boite('1. L’élimination itérée', `<p>On procède pas à pas : ${txt}. Il ne reste plus de stratégie strictement dominée, et le jeu se ramène à :</p>` + matrice(L, Cc, 'Jeu réduit')
        + `<p>La seconde élimination n’était possible qu’après la première : au départ, « ${S2[2]} » n’est pas dominée pour le joueur ${h.n2}, puisqu’elle est sa meilleure réponse à « ${S1[2]} ». C’est la connaissance commune de la rationalité qui permet d’enchaîner les éliminations.</p>`));
    } else {
      const dom1 = [0, 1].find(i => [0, 1].every(j => A[i][j] > A[1 - i][j]));
      const dom2 = [0, 1].find(j => [0, 1].every(i => B[i][j] > B[i][1 - j]));
      let t = '';
      t += dom1 !== undefined ? `<p>Pour le joueur ${h.n1}, « ${S1[dom1]} » rapporte toujours plus que « ${S1[1 - dom1]} » (${fm(A[dom1][0])} contre ${fm(A[1 - dom1][0])}, et ${fm(A[dom1][1])} contre ${fm(A[1 - dom1][1])}) : c’est une stratégie strictement dominante.</p>` : `<p>Le joueur ${h.n1} n’a pas de stratégie dominante : sa meilleure stratégie dépend de ce que fait l’autre.</p>`;
      t += dom2 !== undefined ? `<p>Pour le joueur ${h.n2}, « ${S2[dom2]} » rapporte toujours plus que « ${S2[1 - dom2]} » (${fm(B[0][dom2])} contre ${fm(B[0][1 - dom2])}, et ${fm(B[1][dom2])} contre ${fm(B[1][1 - dom2])}) : c’est une stratégie strictement dominante.</p>` : `<p>Le joueur ${h.n2} n’a pas de stratégie dominante.</p>`;
      if (dom1 !== undefined && dom2 !== undefined) t += `<p>Le profil (${S1[dom1]}, ${S2[dom2]}) est un équilibre en stratégies dominantes.</p>`;
      else if (dom1 !== undefined || dom2 !== undefined) t += `<p>Le joueur qui a une stratégie dominante la joue ; l’autre, qui le sait, joue sa meilleure réponse : c’est un équilibre obtenu par élimination itérée, et non en stratégies dominantes, puisqu’un seul joueur en a une.</p>`;
      S.push(boite('1. La dominance', t));
    }
    // question 2 : meilleures réponses et équilibres purs (sur le jeu complet)
    const br1 = j => [...Array(nl).keys()].reduce((m, i) => A[i][j] > A[m][j] ? i : m, 0);
    const br2 = i => [...Array(nc).keys()].reduce((m, j) => B[i][j] > B[i][m] ? j : m, 0);
    const purs = [];
    for (let i = 0; i < nl; i++) for (let j = 0; j < nc; j++) if (br1(j) === i && br2(i) === j) purs.push([i, j]);
    S.push(boite('2. Meilleures réponses et équilibres en stratégies pures',
      `<p>Meilleures réponses du joueur ${h.n1} : ${[...Array(nc).keys()].map(j => `face à « ${S2[j]} », « ${S1[br1(j)]} »`).join(' ; ')}. Meilleures réponses du joueur ${h.n2} : ${[...Array(nl).keys()].map(i => `face à « ${S1[i]} », « ${S2[br2(i)]} »`).join(' ; ')}.</p>`
      + `<p>${purs.length === 0 ? 'Aucun profil n’est une meilleure réponse mutuelle : le jeu n’a pas d’équilibre de Nash en stratégies pures.' : (purs.length === 1 ? 'Un seul profil est une meilleure réponse mutuelle : ' : 'Les profils qui sont des meilleures réponses mutuelles sont : ') + purs.map(([i, j]) => `(${S1[i]}, ${S2[j]}), de gains ${cell(i, j)}`).join(' ; ')}${purs.length ? '.' : ''}${niv === '2' && purs.length ? (purs.length > 1 ? ' Ils appartiennent tous' : ' Il appartient') + ' au jeu réduit, ce qui illustre le fait que l’élimination itérée ne retire aucune stratégie d’équilibre.' : ''}</p>`));
    // question 3 : stratégies mixtes du jeu 2 × 2 (réduit)
    const [r0, r1] = L, [c0, c1] = Cc;
    const dq = (A[r0][c0] - A[r1][c0]) - (A[r0][c1] - A[r1][c1]), nq = A[r1][c1] - A[r0][c1];
    const dp = (B[r0][c0] - B[r0][c1]) - (B[r1][c0] - B[r1][c1]), np = B[r1][c1] - B[r1][c0];
    const qv = dq !== 0 ? nq / dq : -1, pv = dp !== 0 ? np / dp : -1;
    let t3;
    if (qv > 0 && qv < 1 && pv > 0 && pv < 1) {
      const g1n = A[r0][c0] * nq + A[r0][c1] * (dq - nq), g2n = B[r0][c0] * np + B[r1][c0] * (dp - np);
      t3 = `<p>Soit $p$ la probabilité que le joueur ${h.n1} joue « ${S1[r0]} » et $q$ celle que le joueur ${h.n2} joue « ${S2[c0]} ». Un joueur n’accepte de tirer au sort entre deux stratégies que si elles lui rapportent le même gain espéré : s’il en préférait strictement une, il la jouerait avec certitude. C’est le principe d’indifférence. Si le joueur ${h.n2} joue « ${S2[c0]} » avec la probabilité $q$, le gain espéré du joueur ${h.n1} vaut, lorsqu’il joue « ${S1[r0]} », $${tx(A[r0][c0])}\\,q + ${tx(A[r0][c1])}\\,(1 - q)$, et lorsqu’il joue « ${S1[r1]} », $${tx(A[r1][c0])}\\,q + ${tx(A[r1][c1])}\\,(1 - q)$. La probabilité $q$ doit égaliser ces deux gains :</p>`
        + formule(`${lin(A[r0][c0], A[r0][c1], 'q')} = ${lin(A[r1][c0], A[r1][c1], 'q')} \\iff q^{*} = ${frac(nq, dq)}`)
        + `<p>De même, la probabilité $p$ avec laquelle le joueur ${h.n1} joue « ${S1[r0]} » doit rendre le joueur ${h.n2} indifférent entre « ${S2[c0]} » et « ${S2[c1]} », dont les gains espérés valent $${tx(B[r0][c0])}\\,p + ${tx(B[r1][c0])}\\,(1 - p)$ et $${tx(B[r0][c1])}\\,p + ${tx(B[r1][c1])}\\,(1 - p)$ :</p>`
        + formule(`${lin(B[r0][c0], B[r1][c0], 'p')} = ${lin(B[r0][c1], B[r1][c1], 'p')} \\iff p^{*} = ${frac(np, dp)}`)
        + `<p>L’équilibre en stratégies mixtes fait jouer « ${S1[r0]} » au joueur ${h.n1} avec la probabilité ${numN(pv, 3)} et « ${S2[c0]} » au joueur ${h.n2} avec la probabilité ${numN(qv, 3)} ; les gains espérés valent $${frac(g1n, dq)}$ et $${frac(g2n, dp)}$. Chaque probabilité est déterminée par les gains de l’adversaire, et non par ceux du joueur lui-même.</p>`;
    } else {
      t3 = `<p>${purs.length === 1 ? 'Dans le jeu ' + (niv === '2' ? 'réduit' : '') + ', au moins un joueur a une stratégie qui reste strictement meilleure quelle que soit la probabilité choisie par l’autre, si bien qu’aucun équilibre complètement mixte n’existe : l’équation d’indifférence n’a pas de solution dans l’intervalle $]0,1[$. L’unique équilibre est l’équilibre en stratégies pures trouvé ci-dessus.' : 'L’équation d’indifférence n’a pas de solution dans l’intervalle $]0,1[$ : il n’existe pas d’équilibre complètement mixte.'}</p>`;
    }
    S.push(boite('3. Stratégies mixtes', t3));
    // question 4 : Pareto
    const paretoDom = (i, j) => { for (let k = 0; k < nl; k++) for (let l = 0; l < nc; l++) if (A[k][l] >= A[i][j] && B[k][l] >= B[i][j] && (A[k][l] > A[i][j] || B[k][l] > B[i][j])) return [k, l]; return null; };
    const t4 = purs.map(([i, j]) => { const d = paretoDom(i, j); return d ? `L’équilibre (${S1[i]}, ${S2[j]}) n’est pas un optimum de Pareto : le profil (${S1[d[0]]}, ${S2[d[1]]}), de gains ${cell(d[0], d[1])}, améliore le sort d’au moins un joueur sans dégrader celui de l’autre.` : `L’équilibre (${S1[i]}, ${S2[j]}) est un optimum de Pareto : aucun autre profil n’améliore le sort d’un joueur sans dégrader celui de l’autre.`; }).join(' ');
    S.push(boite('4. Efficacité', `<p>${t4 || 'Il n’y a pas d’équilibre en stratégies pures à examiner.'}</p>` + methode('<p>L’équilibre de Nash est une notion de stabilité individuelle, et non d’efficacité collective : le dilemme du prisonnier en est l’exemple type, où chacun a intérêt à dévier d’un profil pourtant meilleur pour tous. Lorsque plusieurs équilibres coexistent, la théorie ne dit pas lequel sera joué ; une convention, une communication préalable ou un point focal peuvent les départager.</p>')));
    S.push(plusLoin('<p>Ces exercices reprennent les situations du cours de théorie des jeux de l’auteur (concurrence publicitaire, choix technologique, lobbying, témoins d’une agression). Les tirs au but au football, étudiés par Chiappori, Levitt et Groseclose (2002) et par Palacios-Huerta (2003), montrent que des joueurs professionnels choisissent leur côté avec les probabilités d’un équilibre en stratégies mixtes.</p>'));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

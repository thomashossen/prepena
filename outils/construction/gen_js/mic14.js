/* Générateur mic14 : jeux sous forme normale, dominance, équilibres de Nash en stratégies pures et mixtes
   */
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
    {
      const [l0, l1] = red.L, [k0, k1] = red.Cc;
      questions.push(`On note $p$ la probabilité que le joueur ${h.n1} joue « ${S1[l0]} » (et $1-p$ celle qu’il joue « ${S1[l1]} ») et $q$ la probabilité que le joueur ${h.n2} joue « ${S2[k0]} » (et $1-q$ celle qu’il joue « ${S2[k1]} »)${niv === '2' ? ', dans le jeu réduit' : ''}.` + sousq([
        `Selon la valeur de $q$, quand le joueur ${h.n1} préfère-t-il « ${S1[l0]} » à « ${S1[l1]} », et inversement ? Selon la valeur de $p$, quand le joueur ${h.n2} préfère-t-il « ${S2[k0]} » à « ${S2[k1]} », et inversement ?`,
        'En déduire, et écrire précisément, la correspondance de meilleure réponse de chaque joueur.',
        'Tracer les deux correspondances dans le plan $(p, q)$ et en déduire tous les équilibres de Nash du jeu, en stratégies pures et en stratégies mixtes.'
      ]));
    }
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
    // question 3 : meilleures réponses en stratégies mixtes du jeu 2 × 2 (réduit), graphique et équilibres
    // (demande de l'auteur, 18 décembre 2026, 0 h 23 : préférences selon la probabilité adverse, correspondance écrite, graphique)
    const [r0, r1] = L, [c0, c1] = Cc;
    const a1 = A[r0][c0] - A[r1][c0], b1 = A[r0][c1] - A[r1][c1];   // écart de gain du joueur 1 face à c0, puis face à c1
    const a2 = B[r0][c0] - B[r0][c1], b2 = B[r1][c0] - B[r1][c1];   // écart de gain du joueur 2 face à r0, puis face à r1
    const dq = a1 - b1, nq = -b1, dp = a2 - b2, np = -b2;           // q* = nq / dq, p* = np / dp
    const qv = dq !== 0 ? nq / dq : -1, pv = dp !== 0 ? np / dp : -1;
    const int1 = qv > 0 && qv < 1, int2 = pv > 0 && pv < 1;
    const coef = c => (c === 1 ? '' : c + '\\,');
    const mr = (J, Jadv, v, prob, a, b, d, n, s0, s1, sadv0, g0, g1) => {
      const D = `\\Delta_{${J}}(${v})`;
      let t = `<p>Si le joueur ${Jadv} joue « ${sadv0} » avec la probabilité $${v}$, le joueur ${J} obtient en espérance $${g0}$ en jouant « ${s0} » et $${g1}$ en jouant « ${s1} ». Notons $${D}$ l’écart entre ces deux gains espérés :</p>`
        + formule(`${D} = ${tx(a)}\\,${v} + ${tx(b)}\\,(1-${v}) = ${b} ${d >= 0 ? '+' : '-'} ${coef(Math.abs(d))}${v}`);
      let cas;
      if (a > 0 && b > 0) {
        t += `<p>Cet écart vaut $${b}$ pour $${v} = 0$ et $${a}$ pour $${v} = 1$ ; fonction affine de $${v}$, il est donc strictement positif sur tout l’intervalle $[0,1]$ : le joueur ${J} préfère toujours « ${s0} », quelle que soit la probabilité choisie par l’autre joueur.</p>`;
        cas = `\\mathrm{MR}_{${J}}(${v}) = \\{1\\}\\quad\\text{pour tout } ${v}\\in[0,1]`;
      } else if (a < 0 && b < 0) {
        t += `<p>Cet écart vaut $${b}$ pour $${v} = 0$ et $${a}$ pour $${v} = 1$ ; fonction affine de $${v}$, il est donc strictement négatif sur tout l’intervalle $[0,1]$ : le joueur ${J} préfère toujours « ${s1} », quelle que soit la probabilité choisie par l’autre joueur.</p>`;
        cas = `\\mathrm{MR}_{${J}}(${v}) = \\{0\\}\\quad\\text{pour tout } ${v}\\in[0,1]`;
      } else {
        const vs = frac(n, d), inc = d > 0;
        t += `<p>Cet écart est ${inc ? 'croissant' : 'décroissant'} en $${v}$ et s’annule en $${v}^{*} = ${vs}$. Le joueur ${J} préfère donc strictement « ${inc ? s0 : s1} » lorsque $${v} > ${vs}$ et strictement « ${inc ? s1 : s0} » lorsque $${v} < ${vs}$ ; lorsque $${v} = ${vs}$, ses deux stratégies lui rapportent le même gain espéré, et toute probabilité $${prob}$ est une meilleure réponse.</p>`;
        cas = `\\mathrm{MR}_{${J}}(${v}) = \\begin{cases} \\{${inc ? 0 : 1}\\} & \\text{si } 0 \\le ${v} < ${vs} \\\\ [0,1] & \\text{si } ${v} = ${vs} \\\\ \\{${inc ? 1 : 0}\\} & \\text{si } ${vs} < ${v} \\le 1 \\end{cases}`;
      }
      return [t, `<p>La correspondance de meilleure réponse du joueur ${J} associe à chaque valeur de $${v}$ l’ensemble des probabilités $${prob}$ qui maximisent son gain espéré, $\\{1\\}$ désignant la stratégie pure « ${s0} » et $\\{0\\}$ la stratégie pure « ${s1} » :</p>` + formule(cas)];
    };
    const e1 = (x0, x1, v) => `${tx(x0)}\\,${v} + ${tx(x1)}\\,(1-${v})`;
    const t3a = mr(h.n1, h.n2, 'q', 'p', a1, b1, dq, nq, S1[r0], S1[r1], S2[c0], e1(A[r0][c0], A[r0][c1], 'q'), e1(A[r1][c0], A[r1][c1], 'q'));
    const t3b = mr(h.n2, h.n1, 'p', 'q', a2, b2, dp, np, S2[c0], S2[c1], S1[r0], e1(B[r0][c0], B[r1][c0], 'p'), e1(B[r0][c1], B[r1][c1], 'p'));
    // équilibres : profils purs (communs au jeu complet et au jeu réduit) et équilibre complètement mixte éventuel
    const eqs = purs.map(([i, j]) => ({ p: i === r0 ? 1 : 0, q: j === c0 ? 1 : 0, lab: `(${S1[i]}, ${S2[j]})` }));
    if (int1 && int2) eqs.push({ p: pv, q: qv, mixte: true });
    const graphe = (() => {
      const W = 400, H = 380, ml = 58, mr_ = 26, mt = 34, mb = 56, Wp = W - ml - mr_, Hp = H - mt - mb;
      const X = x => ml + x * Wp, Y = y => mt + (1 - y) * Hp;
      const pl = pts => pts.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ');
      let g = `<rect x="${X(0)}" y="${Y(1)}" width="${Wp}" height="${Hp}" fill="none" stroke="#C9C1B4" stroke-width="1"/>`;
      g += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(1) + 12}" y2="${Y(0)}" stroke="#3B3732"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(1) - 12}" stroke="#3B3732"/>`;
      const tick = (x, y, lab, axe) => axe === 'p'
        ? `<text x="${X(x)}" y="${Y(0) + 18}" text-anchor="middle" font-size="12" fill="#5E584F">${lab}</text>`
        : `<text x="${X(0) - 8}" y="${Y(y) + 4}" text-anchor="end" font-size="12" fill="#5E584F">${lab}</text>`;
      g += tick(0, 0, '0', 'p') + tick(1, 0, '1', 'p') + tick(0, 1, '1', 'q');
      if (int2) g += `<line x1="${X(pv)}" y1="${Y(0)}" x2="${X(pv)}" y2="${Y(1)}" stroke="#C9C1B4" stroke-dasharray="3 4"/>` + tick(pv, 0, numN(pv, 2), 'p');
      if (int1) g += `<line x1="${X(0)}" y1="${Y(qv)}" x2="${X(1)}" y2="${Y(qv)}" stroke="#C9C1B4" stroke-dasharray="3 4"/>` + tick(0, qv, numN(qv, 2), 'q');
      const P1 = int1 ? (dq > 0 ? [[0, 0], [0, qv], [1, qv], [1, 1]] : [[1, 0], [1, qv], [0, qv], [0, 1]]) : (a1 > 0 ? [[1, 0], [1, 1]] : [[0, 0], [0, 1]]);
      const P2 = int2 ? (dp > 0 ? [[0, 0], [pv, 0], [pv, 1], [1, 1]] : [[0, 1], [pv, 1], [pv, 0], [1, 0]]) : (a2 > 0 ? [[0, 1], [1, 1]] : [[0, 0], [1, 0]]);
      g += `<polyline points="${pl(P1)}" fill="none" stroke="#8A1E2C" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
      g += `<polyline points="${pl(P2)}" fill="none" stroke="#2C6DB5" stroke-width="2.6" stroke-dasharray="8 5" stroke-linejoin="round"/>`;
      eqs.forEach(e => { g += `<circle cx="${X(e.p)}" cy="${Y(e.q)}" r="6" fill="#1D1B18" stroke="#FFFDF8" stroke-width="2"/>`; });
      g += `<text x="${X(1) + 14}" y="${Y(0) + 4}" font-size="13" font-style="italic" fill="#1D1B18">p</text>`;
      g += `<text x="${X(0)}" y="${Y(1) - 18}" text-anchor="middle" font-size="13" font-style="italic" fill="#1D1B18">q</text>`;
      g += `<text x="${X(0.5)}" y="${H - 14}" text-anchor="middle" font-size="11.5" fill="#5E584F">p : probabilité que le joueur ${h.n1} joue « ${S1[r0]} »</text>`;
      return `<div class="chart-wrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Correspondances de meilleure réponse des deux joueurs" style="display:block;max-width:440px;width:100%;margin:0 auto">${g}</svg>`
        + `<div class="table-caption">Meilleure réponse du joueur ${h.n1} (trait plein bordeaux) et du joueur ${h.n2} (tirets bleus) ; q est la probabilité que le joueur ${h.n2} joue « ${S2[c0]} ». Les points noirs, intersections des deux correspondances, sont les équilibres de Nash.</div></div>`;
    })();
    let t3c;
    const desc = e => e.mixte ? `l’équilibre en stratégies mixtes $(p^{*}, q^{*}) = \\left(${frac(np, dp)}, ${frac(nq, dq)}\\right)$` : `l’équilibre en stratégies pures ${e.lab}, au point $(p, q) = (${e.p}, ${e.q})$`;
    if (int1 && int2) {
      const g1n = A[r0][c0] * nq + A[r0][c1] * (dq - nq), g2n = B[r0][c0] * np + B[r1][c0] * (dp - np);
      t3c = `<p>Les deux correspondances se coupent en ${eqs.length === 1 ? 'un seul point' : eqs.length + ' points'} : ${eqs.map(desc).join(' ; ')}. Un profil est un équilibre de Nash si, et seulement si, chaque probabilité est une meilleure réponse à l’autre, c’est-à-dire si le point $(p, q)$ appartient aux deux graphes.</p>`
        + `<p>À l’équilibre en stratégies mixtes, le joueur ${h.n1} joue « ${S1[r0]} » avec la probabilité ${numN(pv, 3)} et le joueur ${h.n2} joue « ${S2[c0]} » avec la probabilité ${numN(qv, 3)} ; les gains espérés valent $${frac(g1n, dq)}$ et $${frac(g2n, dp)}$. Un joueur n’accepte de tirer au sort que s’il est indifférent entre ses deux stratégies : c’est le principe d’indifférence. La probabilité de chaque joueur est donc fixée par les gains de son adversaire, qu’elle doit rendre indifférent, et non par ses propres gains.</p>`;
    } else {
      t3c = `<p>${niv === '2' ? 'Dans le jeu réduit, au' : 'Au'} moins un joueur a une stratégie strictement dominante : sa correspondance de meilleure réponse est constante, et les deux graphes ne se coupent qu’en un point, ${eqs.length ? desc(eqs[0]) : 'l’équilibre en stratégies pures'}, trouvé à la question 2. Il n’existe pas d’équilibre complètement mixte : l’écart de gain de ce joueur ne s’annule pour aucune probabilité de l’intervalle $]0,1[$.</p>`;
    }
    S.push(boite('3. Stratégies mixtes et correspondances de meilleure réponse', `<p><strong>a)</strong> Commençons par le joueur ${h.n1}.</p>` + t3a[0] + `<p>Passons au joueur ${h.n2}.</p>` + t3b[0]
      + `<p><strong>b)</strong> On en déduit les deux correspondances de meilleure réponse.</p>` + t3a[1] + t3b[1]
      + `<p><strong>c)</strong> Le graphique suivant représente les deux correspondances, celle du joueur ${h.n1} donnant $p$ en fonction de $q$, celle du joueur ${h.n2} donnant $q$ en fonction de $p$ :</p>` + graphe + t3c
      + methode('<p>Une correspondance de meilleure réponse associe à chaque stratégie de l’adversaire un ensemble de meilleures réponses, réduit à un point sauf au seuil d’indifférence, où il devient tout l’intervalle $[0,1]$. Un équilibre de Nash est un point fixe du couple des deux correspondances, et c’est l’existence d’un tel point fixe que garantit le théorème de Nash.</p>')));
    // question 4 : Pareto
    const paretoDom = (i, j) => { for (let k = 0; k < nl; k++) for (let l = 0; l < nc; l++) if (A[k][l] >= A[i][j] && B[k][l] >= B[i][j] && (A[k][l] > A[i][j] || B[k][l] > B[i][j])) return [k, l]; return null; };
    const t4 = purs.map(([i, j]) => { const d = paretoDom(i, j); return d ? `L’équilibre (${S1[i]}, ${S2[j]}) n’est pas un optimum de Pareto : le profil (${S1[d[0]]}, ${S2[d[1]]}), de gains ${cell(d[0], d[1])}, améliore le sort d’au moins un joueur sans dégrader celui de l’autre.` : `L’équilibre (${S1[i]}, ${S2[j]}) est un optimum de Pareto : aucun autre profil n’améliore le sort d’un joueur sans dégrader celui de l’autre.`; }).join(' ');
    S.push(boite('4. Efficacité', `<p>${t4 || 'Il n’y a pas d’équilibre en stratégies pures à examiner.'}</p>` + methode('<p>L’équilibre de Nash est une notion de stabilité individuelle, et non d’efficacité collective : le dilemme du prisonnier en est l’exemple type, où chacun a intérêt à dévier d’un profil pourtant meilleur pour tous. Lorsque plusieurs équilibres coexistent, la théorie ne dit pas lequel sera joué ; une convention, une communication préalable ou un point focal peuvent les départager.</p>')));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

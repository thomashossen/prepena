/* Générateur mic31 : surplus sur un marché de six acheteurs et six vendeurs, prix plafond et rationnement */
const GEN = {
  construire: function (o) {
    let v, c, k, p, pl, m, nd, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      const tire = (a, b) => { const E = []; while (E.length < 6) { const x = 5 * randInt(a, b); if (E.indexOf(x) < 0) E.push(x); } return E; };
      v = tire(6, 30).sort((a, b) => b - a); c = tire(2, 26).sort((a, b) => a - b);
      k = 0; while (k < 6 && v[k] > c[k]) k++;
      if (k < 3 || k > 5) continue;
      const bas = Math.max(c[k - 1], v[k]), haut = Math.min(v[k - 1], c[k]);
      if (haut - bas < 10) continue;
      p = 5 * Math.round((bas + haut) / 10); if (p <= bas || p >= haut) continue;
      m = k - (k > 3 ? 2 : 1); pl = c[m - 1] + 5; if (pl >= c[m] || pl >= p) continue;
      nd = v.filter(x => x >= pl).length;
      ok = nd >= m + 2 && v.indexOf(pl) < 0;
    }
    const som = t => t.reduce((a, b) => a + b, 0);
    const SC = som(v.slice(0, k)) - k * p, SP = k * p - som(c.slice(0, k)), W = SC + SP;
    const cm = som(c.slice(0, m)), W1 = som(v.slice(0, m)) - cm, W2 = som(v.slice(nd - m, nd)) - cm, SPm = m * pl - cm;
    const bien = pick(['une place de concert', 'un vélo d’occasion', 'un ordinateur reconditionné']);
    const contexte = `Six acheteurs veulent chacun ${bien}, et six vendeurs en possèdent chacun un exemplaire. Le tableau donne la somme maximale que chaque acheteur est prêt à payer et la somme minimale que chaque vendeur exige, en euros.`;
    const tableau = tab(['Rang', 'Acheteur', 'Vendeur'], v.map((x, i) => [num(i + 1), num(x), num(c[i])]));
    const questions = [
      'Combien d’échanges ont lieu à l’équilibre concurrentiel ? Entre quelles bornes le prix se situe-t-il ?',
      `Le prix s’établit à ${num(p)} euros. Calculer le surplus des acheteurs, celui des vendeurs et le surplus total.`,
      'Montrer qu’aucune autre répartition ne donne un surplus total plus élevé.',
      `Le prix est plafonné à ${num(pl)} euros. Combien d’échanges subsistent ? Calculer le surplus total si les exemplaires vont aux acheteurs qui y tiennent le plus.`,
      'Les exemplaires vont au contraire à ceux qui y tiennent le moins, parmi les acheteurs prêts à payer le prix plafonné. Que devient le surplus ? Conclure sur le coût d’un prix plafond.'
    ];
    const s = [];
    s.push(boite('1. L’équilibre',
      `<p>Associons l’acheteur le plus motivé au vendeur le moins exigeant, et ainsi de suite. L’échange est avantageux tant que l’acheteur accorde au bien plus de valeur que le vendeur : c’est le cas jusqu’au rang ${num(k)}, où ${num(v[k - 1])} dépasse ${num(c[k - 1])}, mais plus au rang ${num(k + 1)}, où ${num(v[k])} est inférieur à ${num(c[k])}. Il y a donc ${num(k)} échanges.</p>`
      + `<p>Le prix doit convenir à ces ${num(k)} acheteurs et à ces ${num(k)} vendeurs, et décourager les autres. Il est donc au moins égal à ${num(c[k - 1])} et à ${num(v[k])}, au plus égal à ${num(v[k - 1])} et à ${num(c[k])} : il se situe entre ${num(Math.max(c[k - 1], v[k]))} et ${num(Math.min(v[k - 1], c[k]))} euros.</p>`));
    s.push(boite('2. Les surplus',
      `<p>Le surplus d’un acheteur est ce qu’il était prêt à payer moins le prix ; celui d’un vendeur, le prix moins ce qu’il exigeait. En additionnant :</p>`
      + formule(`\\begin{aligned}SC &= ${v.slice(0, k).map(x => texN(x, 0)).join('+')}-${num(k)}\\times ${texN(p, 0)} = ${texN(SC, 0)}\\\\ SP &= ${num(k)}\\times ${texN(p, 0)}-(${c.slice(0, k).map(x => texN(x, 0)).join('+')}) = ${texN(SP, 0)}\\end{aligned}`)
      + `<p>Le surplus total est de $${texN(SC, 0)}+${texN(SP, 0)} = ${texN(W, 0)}$ euros. Un autre prix de l’intervalle partagerait autrement cette somme, sans la modifier.</p>`));
    s.push(boite('3. L’efficacité de l’équilibre',
      `<p>Le prix payé par les uns est reçu par les autres : le surplus total est la somme des valeurs des acheteurs servis, moins celle des exigences des vendeurs qui cèdent leur exemplaire. Avec un nombre donné d’échanges, il est maximal si l’on sert les acheteurs les plus motivés et si l’on fait vendre les moins exigeants, ce que fait le prix.</p>`
      + `<p>Reste à choisir ce nombre. Un échange de moins ferait perdre $${texN(v[k - 1], 0)}-${texN(c[k - 1], 0)} = ${texN(v[k - 1] - c[k - 1], 0)}$ euros ; un échange de plus en ferait perdre $${texN(c[k], 0)}-${texN(v[k], 0)} = ${texN(c[k] - v[k], 0)}$. L’équilibre est donc efficace : c’est le premier théorème du bien-être, sur un seul marché.</p>`));
    s.push(boite('4. Le prix plafond, dans le meilleur des cas',
      `<p>À ${num(pl)} euros, seuls ${num(m)} vendeurs acceptent de vendre, alors que ${num(nd)} acheteurs se présentent. Il ne reste que ${num(m)} échanges. Si les acheteurs les plus motivés sont servis, le surplus total vaut $(${v.slice(0, m).map(x => texN(x, 0)).join('+')})-${m > 1 ? '(' : ''}${c.slice(0, m).map(x => texN(x, 0)).join('+')}${m > 1 ? ')' : ''} = ${texN(W1, 0)}$ euros : la baisse de $${texN(W, 0)}-${texN(W1, 0)} = ${texN(W - W1, 0)}$ euros est la perte sèche due aux échanges qui n’ont plus lieu.</p>`));
    s.push(boite('5. Le prix plafond, dans le pire des cas',
      `<p>Rien n’assure pourtant que les plus motivés soient servis, puisque le prix ne les départage plus. Si les ${num(m)} exemplaires vont aux moins motivés des ${num(nd)} acheteurs présents, le surplus tombe à $(${v.slice(nd - m, nd).map(x => texN(x, 0)).join('+')})-${m > 1 ? '(' : ''}${c.slice(0, m).map(x => texN(x, 0)).join('+')}${m > 1 ? ')' : ''} = ${texN(W2, 0)}$ euros, soit ${numN(W1 - W2, 0)} de moins encore.</p>`
      + `<p>Le coût d’un prix plafond a donc deux composantes : la quantité diminue, et ce qui reste est mal réparti. S’y ajoutent les files d’attente et le marché noir, où les acheteurs dépensent pour être servis. Les vendeurs ne gagnent plus que ${numN(SPm, 0)} euros, contre ${numN(SP, 0)} à l’équilibre ; les acheteurs servis gagnent à la baisse du prix, mais les autres perdent tout.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: s.join('') };
  }
};

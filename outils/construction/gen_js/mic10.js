/* Générateur mic10 : norme uniforme, taxe et marché de permis pour réduire une pollution au moindre coût */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const n = niv === '2' ? 3 : 2;
    const pgcd = (x, y) => (y === 0 ? x : pgcd(y, x % y));
    const ppcm = (x, y) => x / pgcd(x, y) * y;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      const pool = [1, 2, 3, 4, 6];
      d.k = [];
      while (d.k.length < n) { const x = pick(pool); if (d.k.indexOf(x) < 0) d.k.push(x); }
      d.k.sort((x, y) => x - y);
      d.L = d.k.reduce(ppcm, 1);
      if (d.L > 12) continue;
      d.m = randInt(1, Math.max(1, Math.floor(120 / (2 * d.L))));
      d.t = 2 * d.L * d.m;
      d.a = d.k.map(k => d.t / (2 * k));
      d.A = d.a.reduce((s, x) => s + x, 0);
      if (d.A % n !== 0 || d.A < 12) continue;
      d.an = d.A / n;
      d.e = d.k.map((k, i) => 10 * randInt(Math.ceil((Math.max(d.a[i], d.an) + 10) / 10), Math.ceil((Math.max(d.a[i], d.an) + 10) / 10) + 8));
      if (niv === '2') {
        d.mp = pick([1, 2, 3, 4, 5, 6].filter(x => x !== d.m && Math.abs(x - d.m) <= 3));
        if (!d.mp) continue;
        d.delta = 2 * d.L * d.mp;
        d.as = d.k.map(k => d.delta / (2 * k));
        if (d.as.some((x, i) => x > d.e[i] - 5)) continue;
      }
      ok = true;
    }
    const k = d.k, t = d.t, a = d.a, A = d.A, an = d.an, e = d.e;
    const nom = ['A', 'B', 'C'];
    const pol = pick([['de dioxyde de soufre', 'tonnes'], ['d’oxydes d’azote', 'tonnes'], ['de dioxyde de carbone', 'milliers de tonnes'], ['de phosphates', 'tonnes']]);
    const lister = arr2 => arr2.length === 2 ? arr2[0] + ' et ' + arr2[1] : arr2.slice(0, -1).join(', ') + ' et ' + arr2[arr2.length - 1];
    const cout = i => `C_{${nom[i]}}(a) = ${k[i] === 1 ? '' : k[i]}a^{2}`;
    const contexte = `${n === 2 ? 'Deux' : 'Trois'} entreprises, ${lister(nom.slice(0, n))}, émettent respectivement ${lister(e.map(x => numN(x, 0)))} ${pol[1]} ${pol[0]} par an. Réduire ses émissions de $a$ ${pol[1]} coûte à chacune ${lister(k.map((x, i) => '$' + cout(i) + '$'))}, en milliers d’euros. L’État veut réduire les émissions totales de ${numN(A, 0)} ${pol[1]}.`;
    const questions = [
      `Calculer le coût total de la réduction si l’on impose à chaque entreprise une norme réduisant ses émissions de ${numN(an, 0)} ${pol[1]}.`,
      'Quelle taxe par unité émise permet d’obtenir la même réduction totale ? Comment se répartit l’effort, et quel en est le coût total ? Comparer avec la norme et expliquer la différence.',
      `L’État distribue gratuitement à chaque entreprise des permis d’émission égaux à ses émissions initiales diminuées de ${numN(an, 0)} ${pol[1]}, et autorise leur échange. Déterminer le prix d’équilibre du permis, les réductions et les échanges de permis. Chaque entreprise y gagne-t-elle par rapport à la norme ?`,
      'Comparer le coût supporté par chaque entreprise avec la taxe et avec les permis gratuits. Qu’est-ce qui distingue les deux instruments, et qu’est-ce qui les rapproche ?'
    ];
    if (niv === '2') questions.push(`Le dommage causé par une unité émise est évalué à ${numN(d.delta, 0)} milliers d’euros, quel que soit le niveau des émissions. L’objectif de réduction de ${numN(A, 0)} ${pol[1]} est-il efficace ? Déterminer la réduction efficace et le coût, en bien-être, de l’objectif retenu.`);
    const S = [];
    const Cn = k.map(x => x * an * an), Ct = k.map((x, i) => x * a[i] * a[i]);
    const CN = Cn.reduce((s, x) => s + x, 0), CT = Ct.reduce((s, x) => s + x, 0);
    S.push(boite('1. La norme uniforme',
      `<p>Chaque entreprise réduit ses émissions de ${numN(an, 0)} ${pol[1]} :</p>`
      + formule(k.map((x, i) => `C_{${nom[i]}}(${an}) = ${x === 1 ? '' : x + '\\times '}${an}^{2} = ${texN(Cn[i], 0)}`).join(', \\quad ') + `, \\qquad \\text{total} = ${texN(CN, 0)}`)
      + `<p>La norme coûte ${numN(CN, 0)} milliers d’euros. Les coûts marginaux de réduction, $C'_{i}(a) = 2k_{i}a$, valent alors ${lister(k.map(x => numN(2 * x * an, 0)))} : ils diffèrent, ce qui annonce qu’une autre répartition ferait mieux.</p>`));
    S.push(boite('2. La taxe',
      `<p>Une entreprise taxée de $t$ par unité émise minimise $k_{i}a^{2} + t(e_{i} - a)$ : elle réduit ses émissions jusqu’à égaliser son coût marginal de réduction et la taxe, $2k_{i}a_{i} = t$, soit $a_{i} = \\frac{t}{2k_{i}}$. La réduction totale vaut $t\\sum_{i}\\frac{1}{2k_{i}}$, et l’objectif impose :</p>`
      + formule(`t\\left(${k.map(x => '\\frac{1}{' + 2 * x + '}').join(' + ')}\\right) = ${A} \\iff t = ${t}`)
      + `<p>Les réductions sont ${lister(a.map((x, i) => '$a_{' + nom[i] + '} = ' + texN(x, 0) + '$'))}, de coûts respectifs ${lister(Ct.map(x => numN(x, 0)))}, soit ${numN(CT, 0)} milliers d’euros au total, contre ${numN(CN, 0)} pour la norme : la taxe économise ${pc(100 * (CN - CT) / CN, 1)} du coût.</p>`
      + methode('<p>La taxe égalise les coûts marginaux de réduction de toutes les entreprises, ce qui caractérise la réduction au moindre coût : l’effort se concentre sur l’entreprise qui dépollue à moindre coût, sans que le régulateur ait besoin de connaître les coûts de chacune (Baumol et Oates, 1971).</p>')));
    const omega = e.map(x => x - an), achat = a.map(x => an - x);
    const net = k.map((x, i) => x * a[i] * a[i] + t * achat[i]);
    S.push(boite('3. Le marché de permis',
      `<p>L’entreprise $i$ doit détenir $e_{i} - a_{i}$ permis et en reçoit ${numN(an, 0)} de moins que ses émissions initiales : elle achète $${an} - a_{i}$ permis (ou en vend, si ce nombre est négatif). Au prix $p$, elle minimise $k_{i}a_{i}^{2} + p(${an} - a_{i})$, d’où $a_{i} = \\frac{p}{2k_{i}}$ : les choix sont ceux de la taxe, et le marché s’équilibre lorsque la réduction totale égale ${numN(A, 0)}, soit $p = ${t}$.</p>`
      + tab(['Entreprise', 'Permis reçus', 'Réduction', 'Achats nets de permis', 'Coût net (permis)', 'Coût (norme)'],
        k.map((x, i) => [nom[i], numN(omega[i], 0), numN(a[i], 0), sgn(achat[i], 0), (net[i] < 0 ? '\u2212' : '') + numN(Math.abs(net[i]), 0), numN(Cn[i], 0)]),
        'Coût net : coût de réduction augmenté des achats de permis ou diminué de leurs ventes, en milliers d’euros.')
      + `<p>Les achats et les ventes se compensent, et chaque entreprise y gagne : en remplaçant $p$ par $2k_{i}a_{i}$, le gain par rapport à la norme vaut exactement $k_{i}(a_{i} - ${an})^{2}$. Les entreprises qui dépolluent à bas coût réduisent davantage et vendent leurs permis à celles pour qui la réduction est coûteuse.</p>`));
    const taxe = k.map((x, i) => t * (e[i] - a[i]));
    S.push(boite('4. Taxe ou permis gratuits',
      `<p>Les réductions et le coût social de la dépollution sont identiques : le prix du permis joue exactement le rôle de la taxe. Les transferts diffèrent : avec la taxe, chaque entreprise paie en outre ${numN(t, 0)} milliers d’euros par unité encore émise, soit ${lister(taxe.map(x => numN(x, 0)))} milliers d’euros, recettes que l’État peut redistribuer ou utiliser pour réduire d’autres impôts ; avec les permis gratuits, cette rente revient aux entreprises.</p>`
      + methode('<p>Montgomery (1972) a montré que la répartition des réductions ne dépend pas de l’allocation initiale des permis, qui ne détermine que les transferts : on peut donc distribuer gratuitement une partie des quotas, comme sur le marché européen du carbone à ses débuts, pour rendre l’instrument plus acceptable, sans compromettre l’efficacité de la réduction ; la mise aux enchères procure en revanche des recettes publiques.</p>')));
    if (niv === '2') {
      const delta = d.delta, as = d.as, Ast = as.reduce((s, x) => s + x, 0), Ssum = k.reduce((s, x) => s + 1 / (2 * x), 0);
      const perte = (A - Ast) * (A - Ast) / (2 * Ssum);
      S.push(boite('5. La réduction efficace',
        `<p>Réduire les émissions d’une unité évite un dommage de ${numN(delta, 0)} milliers d’euros. La réduction efficace égalise ce bénéfice marginal et le coût marginal de réduction, commun à toutes les entreprises lorsque la réduction est obtenue au moindre coût : c’est la taxe pigouvienne $t = ${delta}$, qui conduit à $a_{i} = \\frac{${delta}}{2k_{i}}$, soit ${lister(as.map((x, i) => '$a_{' + nom[i] + '} = ' + texN(x, 0) + '$'))} et une réduction totale de ${numN(Ast, 0)}.</p>`
        + `<p>L’objectif de ${numN(A, 0)} est donc ${A > Ast ? 'trop ambitieux' : 'insuffisant'}. Le coût minimal d’une réduction totale $R$ vaut $\\frac{R^{2}}{2S}$, avec $S = \\sum_{i}\\frac{1}{2k_{i}} = ${texN(Ssum, 4)}$, et le bien-être s’écrit $W(R) = ${delta}R - \\frac{R^{2}}{2S}$. La perte due à l’objectif retenu vaut :</p>`
        + formule(`W(${Ast}) - W(${A}) = \\frac{(${A} - ${Ast})^{2}}{2S} = ${texN(perte, 2)}`)
        + `<p>soit ${numN(perte, 2)} milliers d’euros par an. ${A > Ast ? 'Les dernières unités réduites coûtent plus que le dommage qu’elles évitent.' : 'Des réductions supplémentaires éviteraient un dommage supérieur à leur coût.'}</p>`));
    }
    S.push(plusLoin('<p>Le choix entre prix et quantité devient décisif lorsque les coûts de réduction sont incertains : Weitzman (1974) montre que la taxe est préférable si le coût marginal de réduction est plus pentu que le dommage marginal, ce qui est le cas du dioxyde de carbone, dont le dommage dépend du stock accumulé et varie peu avec les émissions d’une année. Le marché européen du carbone s’est rapproché d’un instrument prix avec la réserve de stabilité du marché, qui retire des quotas lorsque leur surplus est trop important.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

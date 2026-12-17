/* Générateur mic20 : différenciation spatiale, modèle d'Hotelling et modèle circulaire de Salop */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const mod = (!o.modele || o.modele === 'auto') ? pick(['hotelling', 'salop']) : o.modele;
    const S = [];
    let contexte, questions;
    if (mod === 'hotelling') {
      let d, ok = false, g = 0;
      while (!ok && g++ < 5000) {
        d = { t: 3 * randInt(2, 12), c1: randInt(2, 10) * 2, N: pick([1000, 2000, 5000, 10000]) };
        d.c2 = d.c1 + pick([0, 3, 6, 9]);
        if (d.c2 - d.c1 >= 3 * d.t) continue;
        ok = true;
      }
      const t = d.t, c1 = d.c1, c2 = d.c2, N = d.N;
      const lieu = pick(['une plage de 1 km', 'une rue commerçante', 'une vallée desservie par une seule route', 'une ligne de métro']);
      contexte = `${numN(N, 0)} consommateurs sont répartis uniformément le long de ${lieu}, représentée par le segment $[0, 1]$. Chacun achète une unité d’un bien auprès de l’un des deux vendeurs installés aux extrémités, le vendeur 1 en 0 et le vendeur 2 en 1, en supportant un coût de déplacement de ${t} par unité de distance. Les coûts marginaux des vendeurs sont ${c1 === c2 ? `égaux à ${c1}` : `${c1} pour le vendeur 1 et ${c2} pour le vendeur 2`}, sans coût fixe. Les vendeurs fixent simultanément leur prix.`;
      questions = ['Déterminer la position du consommateur indifférent en fonction des prix, puis les demandes adressées à chaque vendeur.', 'Déterminer les prix d’équilibre, les parts de marché et les profits.', 'Comment les prix et les profits varient-ils avec le coût de déplacement ? Interpréter.'];
      if (niv === '2') questions.push('On suppose désormais des coûts de déplacement quadratiques, de $t\\,d^{2}$, des coûts marginaux égaux et des vendeurs libres de choisir leur emplacement avant de fixer leur prix. Montrer que le vendeur 1 a intérêt à s’éloigner de son concurrent, et en déduire les emplacements d’équilibre.');
      S.push(boite('1. Le consommateur indifférent',
        `<p>Le consommateur situé en $x$ paie $p_{1} + ${t}x$ chez le vendeur 1 et $p_{2} + ${t}(1 - x)$ chez le vendeur 2. Le consommateur indifférent est celui pour qui ces deux coûts sont égaux : $p_{1} + ${t}\\hat{x} = p_{2} + ${t}(1 - \\hat{x})$, soit $2\\times ${t}\\,\\hat{x} = p_{2} - p_{1} + ${t}$. Tous les consommateurs situés à sa gauche, plus proches du vendeur 1, achètent chez le vendeur 1, et tous ceux situés à sa droite chez le vendeur 2. Comme les ${numN(N, 0)} consommateurs sont répartis uniformément sur un segment de longueur 1, la demande du vendeur 1 est proportionnelle à la longueur $\\hat{x}$ :</p>`
        + formule(`\\hat{x} = \\frac{1}{2} + \\frac{p_{2} - p_{1}}{2\\times ${t}}, \\qquad D_{1} = ${texN(N, 0)}\\,\\hat{x}, \\qquad D_{2} = ${texN(N, 0)}\\,(1 - \\hat{x})`)));
      const p1 = t + (2 * c1 + c2) / 3, p2 = t + (c1 + 2 * c2) / 3, x = 0.5 + (p2 - p1) / (2 * t), pi1 = (p1 - c1) * N * x, pi2 = (p2 - c2) * N * (1 - x);
      S.push(boite('2. L’équilibre en prix',
        `<p>Le vendeur 1 maximise son profit $(p_{1} - ${c1})\\times ${texN(N, 0)}\\left(\\frac{1}{2} + \\frac{p_{2} - p_{1}}{2\\times ${t}}\\right)$, fonction concave de $p_{1}$. Sa dérivée, divisée par ${numN(N, 0)}, vaut $\\frac{1}{2} + \\frac{p_{2} - p_{1}}{2\\times ${t}} - \\frac{p_{1} - ${c1}}{2\\times ${t}}$ : relever le prix accroît la marge sur chaque client, mais en fait perdre. En multipliant par $2\\times ${t}$, la condition du premier ordre s’écrit $${t} + p_{2} - 2p_{1} + ${c1} = 0$, d’où la meilleure réponse $p_{1} = \\frac{p_{2} + ${t} + ${c1}}{2}$, et symétriquement $p_{2} = \\frac{p_{1} + ${t} + ${c2}}{2}$. Chaque vendeur relève son prix lorsque son concurrent relève le sien : les prix sont des compléments stratégiques.</p>`
        + `<p>Pour résoudre le système, remplaçons $p_{2}$ dans la première équation : $4p_{1} = p_{1} + ${t} + ${c2} + 2\\times ${t} + 2\\times ${c1}$, soit $3p_{1} = 3\\times ${t} + 2\\times ${c1} + ${c2}$. Le même calcul donne $p_{2}$ :</p>`
        + formule(`p_{1}^{*} = ${t} + \\frac{2\\times ${c1} + ${c2}}{3} = ${texN(p1, 2)}, \\qquad p_{2}^{*} = ${t} + \\frac{${c1} + 2\\times ${c2}}{3} = ${texN(p2, 2)}`)
        + `<p>Le consommateur indifférent est en $\\hat{x} = ${texN(x, 3)}$ : le vendeur 1 sert ${pc(100 * x, 1)} du marché et gagne ${numN(pi1, 0)} ; le vendeur 2 en sert ${pc(100 * (1 - x), 1)} et gagne ${numN(pi2, 0)}.${c1 === c2 ? ` Avec des coûts égaux, chaque vendeur fixe $p = c + t = ${texN(p1, 2)}$ et se partage le marché.` : ' Le vendeur le plus efficace fixe un prix plus bas et sert plus de la moitié du marché, mais ne répercute qu’un tiers de son avantage de coût sur son prix.'}</p>`));
      S.push(boite('3. Le rôle de la différenciation',
        `<p>La marge des vendeurs est proportionnelle au coût de déplacement : avec des coûts égaux, $p - c = t$. Plus les consommateurs sont attachés à la proximité, plus les produits sont différenciés à leurs yeux, et plus chaque vendeur dispose d’un pouvoir de marché local. Lorsque $t$ tend vers 0, les deux biens deviennent parfaitement substituables et l’on retrouve le paradoxe de Bertrand : le prix tend vers le coût marginal.</p>`
        + methode('<p>La différenciation est une manière d’échapper à la concurrence en prix : en s’éloignant de leurs concurrents, dans l’espace géographique ou dans celui des caractéristiques, les entreprises reconstituent des marges.</p>')));
      if (niv === '2') {
        S.push(boite('4. Le choix des emplacements',
          `<p>Avec des vendeurs en $a$ et $1 - b$ et des coûts quadratiques, on note $\\Delta = 1 - a - b$. Le consommateur indifférent est en $\\hat{x} = \\frac{1 + a - b}{2} + \\frac{p_{2} - p_{1}}{2t\\Delta}$, et l’équilibre en prix donne :</p>`
          + formule(`p_{1} - c = t\\Delta\\left(1 + \\frac{a - b}{3}\\right), \\qquad \\Pi_{1} = \\frac{t}{2}\\,\\Delta\\left(1 + \\frac{a - b}{3}\\right)^{2} \\times ${texN(N, 0)}`)
          + formule(`\\frac{\\partial\\Pi_{1}}{\\partial a} = -\\frac{t}{6}\\left(1 + \\frac{a - b}{3}\\right)(1 + 3a + b)\\times ${texN(N, 0)} < 0`)
          + `<p>Se rapprocher du centre accroît la clientèle à prix donnés, mais intensifie davantage la concurrence en prix : chaque vendeur a intérêt à s’éloigner, et l’équilibre est la différenciation maximale, $a = b = 0$, avec $p = c + t = c + ${t}$. C’est le résultat de d’Aspremont, Gabszewicz et Thisse (1979), qui contredit le principe de différenciation minimale qu’avait cru établir Hotelling avec des coûts linéaires, pour lesquels l’équilibre en prix n’existe pas toujours.</p>`));
      }
      S.push(plusLoin('<p>L’optimum social, qui minimise les coûts de déplacement, place les vendeurs en un quart et trois quarts du segment : la différenciation maximale d’équilibre est excessive du point de vue de la collectivité.</p>'));
    } else {
      let d, ok = false, g = 0;
      while (!ok && g++ < 5000) {
        d = { k: pick([4, 6, 8, 10, 12, 14, 16, 20]), N: pick([1000, 2000, 5000, 10000, 20000]), c: randInt(2, 20) };
        d.t = pick([1, 2, 4, 5, 8, 10, 20]);
        d.f = d.N * d.t / (d.k * d.k);
        if (Math.abs(d.f - Math.round(d.f * 100) / 100) > 1e-9 || d.f < 1) continue;
        ok = true;
      }
      const k = d.k, N = d.N, c = d.c, t = d.t, f = d.f;
      const act = pick(['des boulangeries', 'des stations-service', 'des pharmacies', 'des salles de sport']);
      const Nt = texN(N, 0);
      contexte = `${numN(N, 0)} consommateurs sont répartis uniformément sur un boulevard circulaire de longueur 1. Chacun achète une unité auprès du commerce qui lui revient le moins cher, prix et coût de déplacement compris ; le déplacement coûte ${t} par unité de distance. Des ${act}, de coût marginal ${c} et de coût fixe ${numN(f, 2)}, s’installent à égale distance les unes des autres et se font concurrence en prix.`;
      questions = ['Avec $n$ commerces, déterminer le prix d’équilibre symétrique et le profit de chacun.', 'Combien de commerces s’installent à l’équilibre de libre entrée ?', 'Déterminer le nombre de commerces qui minimise la somme des coûts fixes et des coûts de déplacement. Comparer et interpréter.'];
      if (niv === '2') questions.push('Calculer le coût social total à l’équilibre et à l’optimum. Quel instrument permettrait de se rapprocher de l’optimum ?');
      S.push(boite('1. Le prix d’équilibre',
        `<p>Si les autres commerces fixent le prix $p$, le commerce $i$ qui fixe $p_{i}$ attire, de chaque côté, les consommateurs situés à une distance $x$ telle que $p_{i} + ${t}x = p + ${t}\\left(\\frac{1}{n} - x\\right)$, soit $x = \\frac{p - p_{i}}{2\\times ${t}} + \\frac{1}{2n}$. Il sert les consommateurs situés à moins de $x$ de part et d’autre, soit une longueur $2x$, et maximise donc $(p_{i} - ${c})\\times 2x\\times ${Nt}$. La dérivée par rapport à $p_{i}$, divisée par $2\\times ${Nt}$, vaut $x - \\frac{p_{i} - ${c}}{2\\times ${t}}$ : elle s’annule lorsque $\\frac{p - p_{i}}{2\\times ${t}} + \\frac{1}{2n} = \\frac{p_{i} - ${c}}{2\\times ${t}}$. À l’équilibre symétrique, tous les commerces fixent le même prix, $p_{i} = p$ ; le premier terme disparaît et il reste $\\frac{1}{2n} = \\frac{p - ${c}}{2\\times ${t}}$. Chaque commerce sert alors une part $\\frac{1}{n}$ du boulevard, soit $\\frac{${Nt}}{n}$ clients :</p>`
        + formule(`p^{*} = c + \\frac{t}{n} = ${c} + \\frac{${t}}{n}, \\qquad \\pi(n) = \\frac{t}{n}\\times\\frac{${Nt}}{n} - ${texN(f, 2)} = \\frac{${texN(N * t, 0)}}{n^{2}} - ${texN(f, 2)}`)));
      S.push(boite('2. La libre entrée',
        `<p>Les commerces entrent tant que le profit est positif ; à l’équilibre de libre entrée, il s’annule :</p>`
        + formule(`\\frac{${texN(N * t, 0)}}{n^{2}} = ${texN(f, 2)} \\iff n^{e} = \\sqrt{\\frac{N\\,t}{f}} = ${k}`)
        + `<p>Le prix vaut alors $${c} + \\frac{${t}}{${k}} = ${texN(c + t / k, 3)}$.</p>`));
      const no = k / 2, CS = n => n * f + N * t / (4 * n);
      S.push(boite('3. L’optimum social',
        `<p>Entre deux commerces distants de $\\frac{1}{n}$, chaque consommateur se rend au plus proche ; sa distance est répartie uniformément entre 0 et $\\frac{1}{2n}$, et vaut donc en moyenne $\\frac{1}{4n}$, le quart de l’intervalle. Le coût social total, somme des coûts fixes et des coûts de déplacement, vaut $C(n) = n\\times ${texN(f, 2)} + \\frac{${Nt}\\times ${t}}{4n}$, fonction convexe de $n$. Ajouter un commerce coûte ${numN(f, 2)} de coût fixe, mais réduit les déplacements : le coût est minimal lorsque sa dérivée, $${texN(f, 2)} - \\frac{${texN(N * t, 0)}}{4n^{2}}$, s’annule :</p>`
        + formule(`${texN(f, 2)} = \\frac{${texN(N * t, 0)}}{4n^{2}} \\iff n^{o} = \\frac{1}{2}\\sqrt{\\frac{N\\,t}{f}} = ${texN(no, 1)}`)
        + `<p>Le marché installe deux fois trop de commerces. Chaque entrant attire des clients qui étaient déjà servis : son profit comprend un transfert pris à ses concurrents, que la collectivité ne compte pas comme un gain (effet de vol d’affaires), alors que l’économie de déplacement qu’il apporte est faible.</p>`
        + methode('<p>Le résultat ne dépend pas des valeurs numériques : avec des coûts de déplacement linéaires, $n^{e} = 2\\,n^{o}$. L’entrée excessive est une défaillance de marché qui justifie, dans certains secteurs, une régulation du nombre d’établissements.</p>')));
      if (niv === '2') {
        S.push(boite('4. Le coût de l’excès d’entrée',
          `<p>À l’équilibre, $C(${k}) = ${texN(CS(k), 2)}$ ; à l’optimum${Number.isInteger(no) ? '' : ', en arrondissant au nombre entier le plus favorable'}, $C(${Number.isInteger(no) ? no : Math.round(no)}) = ${texN(CS(Number.isInteger(no) ? no : Math.round(no)), 2)}$. L’excès d’entrée coûte ${numN(CS(k) - CS(Number.isInteger(no) ? no : Math.round(no)), 2)} à la collectivité, soit ${numN((CS(k) - CS(Number.isInteger(no) ? no : Math.round(no))) / N, 3)} par consommateur.</p>`
          + `<p>Pour se rapprocher de l’optimum, la puissance publique peut limiter le nombre d’établissements (quota ou autorisation, comme pour les pharmacies ou les taxis), ou taxer l’entrée : une redevance qui porte le coût fixe à $4f$ ramène le nombre d’entrants à $\\sqrt{N t / (4f)} = n^{o}$. Ces instruments supposent de connaître les coûts, et les quotas créent des rentes que les titulaires défendent.</p>`));
      }
      S.push(plusLoin('<p>Mankiw et Whinston (1986) généralisent ce résultat : l’entrée est excessive lorsque l’entrant prend des clients à ses concurrents sans accroître beaucoup la production totale, et peut être insuffisante lorsque la diversité des produits a une grande valeur pour les consommateurs.</p>'));
    }
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

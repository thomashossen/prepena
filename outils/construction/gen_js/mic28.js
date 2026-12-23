/* Générateur mic28 : quatre façons de tarifer un monopole naturel */
const GEN = {
  construire: function (o) {
    const niv = o.niveau === 'auto' ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { c: randInt(2, 12) * 5, D: randInt(6, 16) * 10, N: pick([0.2, 0.25, 0.4, 0.5, 1]), x: randInt(1, 8) * 5, ab: pick([2, 2.5, 4, 5]) };
      d.F = d.N * d.x * (d.D - d.x);
      ok = d.x <= 0.35 * d.D && d.F / d.ab < d.N * d.D * d.D / (2 * d.ab) && Math.abs(arr(d.F, 0) - d.F) < 1e-9;
    }
    const A = d.c + d.D, qc = d.N * d.D, qm = d.N * (d.D - d.x), pm = d.c + d.x, qM = qc / 2, pM = d.c + d.D / 2;
    const Smax = d.N * d.D * d.D / 2, dwl = d.N * d.x * d.x / 2, dwlM = Smax / 4, prM = qM * d.D / 2 - d.F;
    const serv = pick([['un réseau de distribution d’eau', 'eau'], ['un réseau de chaleur urbain', 'chaleur'], ['un réseau de fibre optique', 'fibre']])[0];
    const contexte = `Une entreprise exploite ${serv} dont le coût total annuel, en millions d’euros, vaut $C(q) = ${texN(d.F, 0)}+${texN(d.c, 0)}\\,q$, où $q$ est la quantité en millions d’unités. La demande s’écrit $D(p) = ${texN(d.N, 2)}\\,(${texN(A, 0)}-p)$, où $p$ est le prix d’une unité en euros. Le réseau compte ${numN(d.ab, 1)} millions d’abonnés identiques.`;
    const questions = [
      'Montrer que l’activité est un monopole naturel. Quel serait le surcoût si deux réseaux concurrents se partageaient la demande ?',
      'Calculer le prix, la quantité et le résultat de l’entreprise si elle est contrainte de vendre au coût marginal. Qui doit payer la différence ?',
      'Quel prix équilibre les comptes de l’entreprise ? Calculer la perte sèche.',
      'Que ferait l’entreprise si elle n’était pas régulée ? Comparer la perte sèche à celle de la question 3.',
      'Le régulateur autorise un tarif binôme : un abonnement annuel et un prix par unité. Quel tarif concilie efficacité et équilibre budgétaire ?'
    ];
    let e1, e2, th, c1, p1, p2;
    if (niv === '2') {
      e1 = pick([0.4, 0.5, 0.6]); e2 = pick([1.2, 1.5, 2]); th = pick([0.1, 0.15, 0.2]); c1 = d.c;
      p1 = c1 / (1 - th / e1); p2 = c1 / (1 - th / e2);
      questions.push(`Le régulateur distingue finalement deux catégories de clients, de même coût marginal : les ménages, dont l’élasticité-prix de la demande est de ${sgn(-e1, 1)}, et les entreprises, dont l’élasticité est de ${sgn(-e2, 1)}. Avec $\\frac{\\lambda}{1+\\lambda} = ${texN(th, 2)}$, calculer les prix de Ramsey-Boiteux. Quelle difficulté ce tarif soulève-t-il ?`);
    }
    const s = [];
    s.push(boite('1. Un monopole naturel',
      `<p>Le coût moyen, $\\frac{C(q)}{q} = \\frac{${texN(d.F, 0)}}{q}+${texN(d.c, 0)}$, diminue quand la quantité augmente, car le coût fixe se répartit sur davantage d’unités. Si deux entreprises produisent $q_1$ et $q_2$, avec $q_1+q_2 = q$, leur coût total est :</p>`
      + formule(`C(q_1)+C(q_2) = 2\\times ${texN(d.F, 0)}+${texN(d.c, 0)}\\,q = C(q)+${texN(d.F, 0)}`)
      + `<p>Quelle que soit la répartition, il faut construire deux réseaux au lieu d’un : le surcoût est égal au coût fixe, soit ${numN(d.F, 0)} millions d’euros par an. La fonction de coût est sous-additive, ce qui définit un monopole naturel.</p>`));
    s.push(boite('2. La tarification au coût marginal',
      `<p>Au prix $p = ${texN(d.c, 0)}$ euros, la demande vaut $${texN(d.N, 2)}\\times(${texN(A, 0)}-${texN(d.c, 0)}) = ${texN(qc, 1)}$ millions d’unités. La recette couvre exactement le coût variable, et le résultat est égal à $-${texN(d.F, 0)}$ millions d’euros. Le surplus des consommateurs est l’aire du triangle compris entre la demande et le prix :</p>`
      + formule(`SC = \\frac{1}{2}\\times(${texN(A, 0)}-${texN(d.c, 0)})\\times ${texN(qc, 1)} = ${texN(Smax, 1)}`)
      + `<p>Le surplus net du coût fixe vaut $${texN(Smax, 1)}-${texN(d.F, 0)} = ${texN(Smax - d.F, 1)}$ millions d’euros : c’est le maximum possible, puisque toute unité dont la valeur dépasse le coût marginal est produite. Mais le déficit doit être comblé par une subvention, donc par le contribuable, usager ou non du réseau, et l’impôt qui la finance a lui-même un coût.</p>`));
    s.push(boite('3. L’équilibre budgétaire',
      `<p>Posons $x = p-${texN(d.c, 0)}$, la marge unitaire. L’entreprise équilibre ses comptes si la marge totale couvre le coût fixe :</p>`
      + formule(`${texN(d.N, 2)}\\,x\\,(${texN(d.D, 0)}-x) = ${texN(d.F, 0)} \\iff x^2-${texN(d.D, 0)}\\,x+${texN(d.F / d.N, 0)} = 0`)
      + `<p>Le discriminant vaut $${texN(d.D, 0)}^2-4\\times ${texN(d.F / d.N, 0)} = ${texN(Math.pow(d.D - 2 * d.x, 2), 0)}$, carré de ${numN(d.D - 2 * d.x, 0)}, d’où $x = ${texN(d.x, 0)}$ ou $x = ${texN(d.D - d.x, 0)}$. Le plus petit prix, le plus favorable aux consommateurs, est $p = ${texN(d.c, 0)}+${texN(d.x, 0)} = ${texN(pm, 0)}$ euros, pour une quantité de ${numN(qm, 1)} millions d’unités. On vérifie que c’est bien le coût moyen : $\\frac{${texN(d.F, 0)}}{${texN(qm, 1)}}+${texN(d.c, 0)} = ${texN(pm, 0)}$.</p>`
      + `<p>Les $${texN(qc, 1)}-${texN(qm, 1)} = ${texN(qc - qm, 1)}$ millions d’unités qui ne sont plus consommées valaient plus que leur coût marginal. La perte sèche est l’aire du triangle correspondant, $\\frac{1}{2}\\times ${texN(d.x, 0)}\\times ${texN(qc - qm, 1)} = ${texN(dwl, 2)}$ millions d’euros.</p>`));
    s.push(boite('4. Le monopole non régulé',
      `<p>Son profit, $${texN(d.N, 2)}\\,x(${texN(d.D, 0)}-x)-${texN(d.F, 0)}$, est une parabole en $x$, maximale au milieu de ses deux racines hors coût fixe, soit $x = \\frac{${texN(d.D, 0)}}{2} = ${texN(d.D / 2, 0)}$. Le prix serait de ${numN(pM, 0)} euros, la quantité de ${numN(qM, 1)} millions d’unités et le profit de $${texN(d.N, 2)}\\times ${texN(d.D / 2, 0)}^2-${texN(d.F, 0)} = ${texN(prM, 1)}$ millions d’euros.</p>`
      + `<p>La perte sèche atteindrait $\\frac{1}{2}\\times ${texN(d.D / 2, 0)}\\times ${texN(qM, 1)} = ${texN(dwlM, 1)}$ millions d’euros, soit ${numN(dwlM / dwl, 1)} fois celle de la tarification au coût moyen : la perte sèche croît comme le carré de l’écart entre le prix et le coût marginal.</p>`));
    s.push(boite('5. Le tarif binôme',
      `<p>Il suffit de vendre chaque unité au coût marginal, ${numN(d.c, 0)} euros, et de répartir le coût fixe entre les abonnés : l’abonnement vaut $\\frac{${texN(d.F, 0)}}{${texN(d.ab, 1)}} = ${texN(d.F / d.ab, 2)}$ euros par an. À la marge, le consommateur ne paie que le coût qu’il cause, donc la quantité est efficace ; et les comptes sont équilibrés.</p>`
      + `<p>Encore faut-il que personne ne renonce à s’abonner : chaque abonné retire de sa consommation un surplus de $\\frac{${texN(Smax, 1)}}{${texN(d.ab, 1)}} = ${texN(Smax / d.ab, 1)}$ euros, supérieur à l’abonnement. Si les abonnés étaient différents, l’abonnement pourrait exclure ceux qui consomment peu, ce qui explique les abonnements réduits et les tarifs sociaux.</p>`));
    if (niv === '2') s.push(boite('6. Les prix de Ramsey-Boiteux',
      `<p>À l’optimum sous contrainte budgétaire, le taux de marge est inversement proportionnel à l’élasticité : $\\frac{p_j-c}{p_j} = \\frac{\\lambda}{1+\\lambda}\\times\\frac{1}{|\\varepsilon_j|}$. Il vaut $\\frac{${texN(th, 2)}}{${texN(e1, 1)}} = ${texN(100 * th / e1, 1)}\\ \\%$ pour les ménages et $\\frac{${texN(th, 2)}}{${texN(e2, 1)}} = ${texN(100 * th / e2, 1)}\\ \\%$ pour les entreprises. Comme $p = \\frac{c}{1-\\text{taux de marge}}$ :</p>`
      + formule(`p_1 = \\frac{${texN(c1, 0)}}{${texN(1 - th / e1, 3)}} \\approx ${texN(p1, 2)},\\qquad p_2 = \\frac{${texN(c1, 0)}}{${texN(1 - th / e2, 3)}} \\approx ${texN(p2, 2)}`)
      + `<p>Faire payer davantage les clients les moins sensibles au prix réduit le moins possible les quantités, donc la perte sèche. La difficulté est l’équité : les clients captifs, ici les ménages, supportent l’essentiel du coût fixe, alors que ce sont souvent eux que l’on souhaite protéger.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

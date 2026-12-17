/* Générateur mic6 : coûts de court terme, seuils de fermeture et de rentabilité, offre et équilibre de long terme */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = {};
      d.s = pick([4, 6, 8, 10]);
      d.m = randInt(Math.floor(d.s * d.s / 3) + 2, Math.floor(d.s * d.s / 3) + 12);
      d.qr = d.s / 2 + pick([1, 2]);
      d.F = d.qr * d.qr * (2 * d.qr - d.s);
      d.qf = d.s / 2; d.pf = d.m - d.s * d.s / 4;
      d.pr = 3 * d.qr * d.qr - 2 * d.s * d.qr + d.m;
      if (d.pf < 2 || d.pr - d.pf < 3) continue;
      d.pH = d.pr + pick([3, 5, 8, 12]);
      d.pM = Math.round((d.pf + d.pr) / 2);
      if (d.pM <= d.pf || d.pM >= d.pr) continue;
      d.pL = d.pf - pick([1, 2]);
      if (d.pL <= 0) continue;
      ok = true;
    }
    const s = d.s, m = d.m, F = d.F, qf = d.qf, pf = d.pf, qr = d.qr, pr = d.pr, pH = d.pH, pM = d.pM, pL = d.pL;
    const CV = q => q * q * q - s * q * q + m * q, C = q => CV(q) + F;
    const offre = p => p < pf ? 0 : (s + Math.sqrt(s * s - 3 * (m - p))) / 3;
    const qH = offre(pH), qM = offre(pM);
    const piH = pH * qH - C(qH), piM = pM * qM - C(qM);
    const secteur = pick(['une fonderie', 'une boulangerie industrielle', 'une scierie', 'une conserverie', 'une cimenterie']);
    const contexte = `${secteur.charAt(0).toUpperCase() + secteur.slice(1)}, preneuse de prix sur son marché, a pour fonction de coût de court terme $C(q) = q^3 - ${s}q^2 + ${m}q + ${F}$, pour $q \\geq 0$, où $q$ est exprimée en milliers d’unités et les coûts en milliers d’euros.`;
    const questions = [
      'Déterminer le coût fixe, le coût variable moyen, le coût moyen et le coût marginal.',
      'Calculer le seuil de fermeture et le seuil de rentabilité, en vérifiant que le coût marginal coupe le coût variable moyen et le coût moyen en leur minimum.',
      'En déduire la fonction d’offre de court terme de l’entreprise.',
      `Quelle quantité produit-elle et quel est son profit lorsque le prix vaut ${pH}, ${pM} puis ${pL} ? Commenter chacun des cas.`
    ];
    let N = 0, A = 0, B = 0;
    if (niv === '2') {
      B = pick([10, 20, 25, 40, 50]); N = randInt(20, 150); A = N * qr + B * pr;
      questions.push(`Toutes les entreprises de la branche ont la même fonction de coût, l’entrée et la sortie sont libres et la demande de marché s’écrit $D(p) = ${texN(A, 0)} - ${B}p$. Déterminer le prix, la quantité produite par chaque entreprise et le nombre d’entreprises à l’équilibre de long terme.`);
    }
    const S = [];
    S.push(boite('1. Les fonctions de coût',
      `<p>Le coût fixe est le coût de production nulle : $CF = C(0) = ${F}$. Le coût variable s’écrit $CV(q) = q^3 - ${s}q^2 + ${m}q$, d’où :</p>`
      + formule(`CVM(q) = q^2 - ${s}q + ${m}, \\quad CM(q) = q^2 - ${s}q + ${m} + \\frac{${F}}{q}, \\quad Cm(q) = 3q^2 - ${2 * s}q + ${m}`)));
    S.push(boite('2. Les deux seuils',
      `<p>Le coût variable moyen est minimal lorsque sa dérivée $2q - ${s}$ s’annule, soit en $q = ${texN(qf, 0)}$, où il vaut $CVM(${texN(qf, 0)}) = ${texN(pf, 2)}$ ; on vérifie que $Cm(${texN(qf, 0)}) = ${texN(3 * qf * qf - 2 * s * qf + m, 2)}$. Le <b>seuil de fermeture</b> est donc un prix de ${numN(pf, 2)}.</p>`
      + `<p>Le coût moyen est minimal lorsqu’il est égal au coût marginal. En effet, la dérivée de $CM(q) = \\frac{C(q)}{q}$ vaut $\\frac{q\\,Cm(q) - C(q)}{q^{2}} = \\frac{Cm(q) - CM(q)}{q}$ : le coût moyen baisse tant que le coût marginal lui est inférieur, puisque chaque unité supplémentaire coûte moins que la moyenne et la fait baisser, et il augmente dès que le coût marginal le dépasse. On résout donc :</p>`
      + formule(`3q^2 - ${2 * s}q + ${m} = q^2 - ${s}q + ${m} + \\frac{${F}}{q} \\iff 2q^3 - ${s}q^2 - ${F} = 0`)
      + `<p>équation dont $q = ${texN(qr, 0)}$ est racine ($2\\times ${texN(qr * qr * qr, 0)} - ${s}\\times ${texN(qr * qr, 0)} - ${F} = 0$) ; c’est la seule racine positive, car la fonction $q \\mapsto 2q^3 - ${s}q^2$ est négative avant $q = ${texN(s / 2, 1)}$, puis strictement croissante. On a alors $CM(${texN(qr, 0)}) = ${texN(pr, 2)}$ : le <b>seuil de rentabilité</b> est un prix de ${numN(pr, 2)}.</p>`));
    S.push(boite('3. La courbe d’offre',
      `<p>Pour un prix supérieur au seuil de fermeture, l’entreprise produit la quantité qui égalise le prix et le coût marginal, sur la partie croissante de celui-ci, c’est-à-dire la plus grande racine de $3q^2 - ${2 * s}q + ${m} - p = 0$. Le discriminant de cette équation du second degré vaut $${2 * s}^{2} - 12(${m} - p) = 4\\left[${s * s} - 3(${m} - p)\\right]$, et la plus grande racine s’obtient en ajoutant sa racine carrée à $${2 * s}$, puis en divisant par $2\\times 3$ ; après simplification par 2 :</p>`
      + formule(`q(p) = \\frac{${s} + \\sqrt{${s * s} - 3(${m} - p)}}{3} \\;\\text{ si } p \\geq ${texN(pf, 2)}, \\qquad q(p) = 0 \\;\\text{ si } p < ${texN(pf, 2)}`)
      + `<p>La courbe d’offre est discontinue au seuil de fermeture : l’entreprise passe d’une production nulle à $${texN(qf, 0)}$ milliers d’unités, quantité qui minimise le coût variable moyen.</p>`));
    S.push(boite('4. Trois prix, trois situations',
      tab(['Prix', 'Quantité', 'Recette', 'Coût total', 'Profit'], [
        [String(pH), numN(qH, 3), numN(pH * qH, 2), numN(C(qH), 2), numN(piH, 2)],
        [String(pM), numN(qM, 3), numN(pM * qM, 2), numN(C(qM), 2), numN(piM, 2)],
        [String(pL), '0', '0', numN(F, 0), numN(-F, 0)]
      ], 'Quantités en milliers d’unités, montants en milliers d’euros.')
      + `<p>Au prix de ${pH}, supérieur au seuil de rentabilité, l’entreprise réalise un profit de ${numN(piH, 2)} ; il attirera de nouvelles entreprises à long terme. Au prix de ${pM}, compris entre les deux seuils, elle produit à perte : elle perd ${numN(-piM, 2)}, mais moins que les ${F} de coûts fixes qu’elle supporterait en cessant de produire, puisque sa recette couvre ses coûts variables et une partie de ses coûts fixes. Au prix de ${pL}, inférieur au seuil de fermeture, chaque unité produite ne couvrirait pas son coût variable : l’entreprise ferme, et sa perte se limite aux coûts fixes.</p>`
      + methode('<p>À long terme, tous les coûts deviennent variables : une entreprise qui ne couvre pas son coût moyen finit par sortir du marché. Le seuil de fermeture de court terme est donc un seuil de survie temporaire, et le seuil de rentabilité le prix minimal compatible avec le maintien durable de l’activité.</p>')));
    if (niv === '2') {
      S.push(boite('5. L’équilibre de long terme',
        `<p>Avec la libre entrée, le profit économique est nul à long terme : le prix est égal au minimum du coût moyen, $p = ${texN(pr, 2)}$, et chaque entreprise produit $q = ${texN(qr, 0)}$ milliers d’unités. La demande de marché vaut alors $D(${texN(pr, 2)}) = ${texN(A, 0)} - ${B}\\times ${texN(pr, 2)} = ${texN(A - B * pr, 0)}$, et le nombre d’entreprises :</p>`
        + formule(`N = \\frac{D(p)}{q} = \\frac{${texN(A - B * pr, 0)}}{${texN(qr, 0)}} = ${N}`)
        + `<p>Si la demande augmente, le prix monte à court terme, les entreprises en place réalisent des profits, de nouvelles entreprises entrent, et le prix revient au minimum du coût moyen : la courbe d’offre de long terme de la branche est horizontale au niveau de ${numN(pr, 2)}, tant que l’entrée n’augmente pas le prix des facteurs.</p>`));
    }
    S.push(plusLoin('<p>Pendant la crise énergétique de 2022, la hausse du prix du gaz et de l’électricité a relevé le coût variable des entreprises grandes consommatrices d’énergie, rapprochant certaines d’entre elles de leur seuil de fermeture ; l’aide « gaz et électricité » créée par le décret du 1<sup>er</sup> juillet 2022 subordonnait son régime principal à une baisse de l’excédent brut d’exploitation, critère qui peut s’interpréter comme une approximation du risque de voir la recette ne plus couvrir les coûts variables.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

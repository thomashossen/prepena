/* Générateur int7 : lisser la consommation par le solde courant (modèle intertemporel à deux périodes) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = { r: pick([0.02, 0.04, 0.05, 0.1]), Y1: randInt(8, 15) * 10, gY: pick([-0.1, 0.05, 0.1, 0.2, 0.3]) };
      d.Y2 = Math.round(d.Y1 * (1 + d.gY));
      d.s = randInt(1, 3) * 5 + (random() < 0.5 ? 0 : 1);
      ok = d.Y2 !== d.Y1 && d.s < d.Y1 / 3;
    }
    const r = d.r, R = 1 + r, f = R / (2 + r);           // C = f × richesse
    const W0 = d.Y1 + d.Y2 / R, C0 = f * W0, CA0 = d.Y1 - C0;
    const W1 = d.Y1 - d.s + d.Y2 / R, C1 = f * W1, CA1 = d.Y1 - d.s - C1;
    const W2 = d.Y1 - d.s + (d.Y2 - d.s) / R, C2 = f * W2, CA2 = d.Y1 - d.s - C2;
    const contexte = `Une petite économie vit deux périodes. Elle reçoit les revenus $Y_1 = ${d.Y1}$ et $Y_2 = ${d.Y2}$, ne détient aucun actif initial, peut prêter et emprunter au taux mondial $r = ${texN(100 * r, 0)}~\\%$, et maximise $\\ln C_1 + \\beta\\ln C_2$ avec $\\beta(1+r) = 1$. Il n’y a ni investissement ni dépenses publiques, si bien que le solde courant de la première période est l’épargne $Y_1 - C_1$.`;
    const questions = [
      'Calculer la consommation de chaque période et le solde courant de la première période.',
      `Une sécheresse réduit le revenu de la première période de ${d.s}, sans affecter celui de la seconde. Calculer la nouvelle consommation et le nouveau solde courant.`,
      `La sécheresse réduit maintenant le revenu de ${d.s} aux deux périodes. Calculer le solde courant de la première période et conclure.`
    ];
    const S = [];
    S.push(boite('1. La consommation optimale',
      `<p>Commençons par la répartition de la consommation entre les deux périodes. Renoncer à une unité de consommation à la première période coûte $\\frac{1}{C_1}$ en utilité ; placée au taux $r$, cette unité rapporte $1+r$ unités à la seconde période, qui valent $\\beta(1+r)\\frac{1}{C_2}$ en utilité aujourd’hui. À l’optimum, coût et gain s’égalisent : c’est la condition d’Euler,</p>`
      + formule(`\\frac{1}{C_1} = \\beta(1+r)\\,\\frac{1}{C_2}`)
      + `<p>Avec $\\beta(1+r) = 1$, elle impose $C_1 = C_2$ : le pays consomme la même quantité $C$ aux deux périodes, il lisse parfaitement sa consommation. Il reste à trouver ce niveau. La contrainte budgétaire intertemporelle dit que la valeur actualisée des consommations est égale à celle des revenus, la richesse, puisque le pays ne détient aucun actif initial :</p>`
      + formule(`C + \\frac{C}{${texN(R, 2)}} = ${d.Y1} + \\frac{${d.Y2}}{${texN(R, 2)}} = ${texN(W0, 3)}`)
      + `<p>Le membre de gauche s’écrit $C\\left(1+\\frac{1}{${texN(R, 2)}}\\right)=C\\times\\frac{${texN(2 + r, 2)}}{${texN(R, 2)}}$ ; en multipliant les deux membres par $\\frac{${texN(R, 2)}}{${texN(2 + r, 2)}}$, on obtient :</p>`
      + formule(`C = \\frac{${texN(R, 2)}}{${texN(2 + r, 2)}}\\times ${texN(W0, 3)} = ${texN(C0, 3)}`)
      + `<p>Le solde courant de la première période est ce que le pays ne consomme pas de son revenu : $Y_1 - C = ${d.Y1} - ${texN(C0, 3)} = ${texN(CA0, 3)}$. ${CA0 < 0 ? 'Il est négatif : le pays emprunte aujourd’hui, parce que son revenu futur est plus élevé que son revenu présent.' : 'Il est positif : le pays prête aujourd’hui au reste du monde, parce que son revenu futur est plus faible que son revenu présent.'} Le solde courant n’est donc pas en lui-même un indicateur de bonne ou de mauvaise santé : il permet de lisser la consommation face à un profil de revenu inégal.</p>`));
    S.push(boite('2. Un choc temporaire',
      `<p>La sécheresse réduit le revenu de la première période, $Y_1$ passant à $${d.Y1 - d.s}$, et donc la richesse :</p>`
      + formule(`${d.Y1 - d.s} + \\frac{${d.Y2}}{${texN(R, 2)}} = ${texN(W1, 3)}\\qquad\\text{d’où}\\qquad C = \\frac{${texN(R, 2)}}{${texN(2 + r, 2)}}\\times ${texN(W1, 3)} = ${texN(C1, 3)}`)
      + `<p>La richesse baisse de ${d.s}, et la consommation de chaque période baisse de la fraction $\\frac{${texN(R, 2)}}{${texN(2 + r, 2)}}$ de ce montant, soit ${numN(C0 - C1, 2)} : le choc est réparti sur les deux périodes, au lieu de peser entièrement sur la première. Le solde courant vaut $${d.Y1 - d.s} - ${texN(C1, 3)} = ${texN(CA1, 3)}$ ; il se dégrade de ${numN(CA0 - CA1, 2)}, c’est-à-dire de la part du choc que la consommation n’absorbe pas, $\\frac{1}{2+r}\\times${d.s}$ exactement. Le pays emprunte pour amortir un choc dont il sait qu’il ne durera pas.</p>`));
    S.push(boite('3. Un choc permanent',
      `<p>Le revenu baisse maintenant de ${d.s} aux deux périodes, si bien que la richesse devient :</p>`
      + formule(`${d.Y1 - d.s} + \\frac{${d.Y2 - d.s}}{${texN(R, 2)}} = ${texN(W2, 3)}\\qquad\\text{d’où}\\qquad C = ${texN(C2, 3)}`)
      + `<p>La consommation baisse de ${numN(C0 - C2, 2)}, c’est-à-dire exactement du montant du choc. On peut le vérifier en général : la richesse baisse de $s\\left(1+\\frac{1}{1+r}\\right)=s\\,\\frac{2+r}{1+r}$, et la consommation de $\\frac{1+r}{2+r}$ fois cette baisse, soit $s$. Le solde courant, $Y_1-s-C$, est donc inchangé, à $${texN(CA2, 3)}$ : revenu et consommation baissent du même montant. Un choc permanent ne peut pas être lissé par l’emprunt, puisqu’il faudrait rembourser avec un revenu futur lui aussi diminué ; il est absorbé par une baisse équivalente de la consommation. C’est la prédiction centrale de l’approche intertemporelle de la balance courante, développée par Obstfeld et Rogoff (1995) : le solde courant réagit aux chocs temporaires, non aux chocs permanents.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

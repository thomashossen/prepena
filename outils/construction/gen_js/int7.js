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
      `<p>La condition d’Euler s’écrit $\\frac{1}{C_1} = \\beta(1+r)\\frac{1}{C_2}$ ; avec $\\beta(1+r) = 1$, elle impose $C_1 = C_2 = C$ : le pays lisse parfaitement sa consommation. La contrainte budgétaire intertemporelle égalise la valeur actualisée des consommations à celle des revenus :</p>`
      + formule(`C + \\frac{C}{${texN(R, 2)}} = ${d.Y1} + \\frac{${d.Y2}}{${texN(R, 2)}} = ${texN(W0, 3)} \\iff C = \\frac{${texN(R, 2)}}{${texN(2 + r, 2)}}\\times ${texN(W0, 3)} = ${texN(C0, 3)}`)
      + `<p>Le solde courant de la première période vaut $Y_1 - C_1 = ${texN(CA0, 3)}$ : ${CA0 < 0 ? 'le pays emprunte, en anticipant la hausse de son revenu.' : 'le pays prête au reste du monde, en anticipant la baisse de son revenu.'} Le solde courant n’est pas un indicateur de bonne ou de mauvaise santé : il permet de lisser la consommation face à un profil de revenu inégal.</p>`));
    S.push(boite('2. Un choc temporaire',
      `<p>La richesse devient $${d.Y1 - d.s} + \\frac{${d.Y2}}{${texN(R, 2)}} = ${texN(W1, 3)}$, d’où $C = ${texN(C1, 3)}$ et un solde courant de $${d.Y1 - d.s} - ${texN(C1, 3)} = ${texN(CA1, 3)}$. La consommation ne baisse que de ${numN(C0 - C1, 2)} alors que le revenu baisse de ${d.s} : le pays absorbe environ la moitié du choc par l’emprunt (la fraction $\\frac{1}{2+r} = ${texN(1 / (2 + r), 3)}$ exactement), et le solde courant se dégrade de ${numN(CA0 - CA1, 2)}.</p>`));
    S.push(boite('3. Un choc permanent',
      `<p>La richesse devient $${d.Y1 - d.s} + \\frac{${d.Y2 - d.s}}{${texN(R, 2)}} = ${texN(W2, 3)}$, d’où $C = ${texN(C2, 3)}$ et un solde courant de $${texN(CA2, 3)}$ : il est inchangé, car la consommation baisse de ${numN(C0 - C2, 2)}, autant que le revenu. Un choc permanent ne peut pas être lissé par l’emprunt ; il est absorbé par une baisse équivalente de la consommation. C’est la prédiction centrale de l’approche intertemporelle de la balance courante, développée par Obstfeld et Rogoff (1995) : le solde courant réagit aux chocs temporaires, non aux chocs permanents.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

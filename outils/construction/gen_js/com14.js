/* Générateur com14 : règles d'origine et utilisation des préférences */
const GEN = {
  construire: function (o) {
    const cas = o.cas === 'auto' ? pick(['reste', 'perd']) : (o.cas || 'reste');
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { P: randInt(10, 40) * 10000, t: pick([4, 5, 6, 8, 10, 12]), seuil: pick([40, 45, 50, 55, 60]) };
      d.Rg = Math.round(d.P * rnd(0.25, 0.45) / 1000) * 1000;
      d.L = Math.round(d.P * rnd(0.25, 0.4) / 1000) * 1000;
      d.Tc = d.P - d.Rg - d.L;
      d.part = 100 * (d.Rg + d.L) / d.P;
      d.D = Math.round(d.P * rnd(0.05, 0.2) / 1000) * 1000;
      d.eco = Math.round(d.D * rnd(0.05, 0.15) / 100) * 100;
      d.part2 = 100 * (d.Rg - d.D + d.L) / (d.P - d.eco);
      d.K = pick([1000, 1500, 2000, 3000, 4000]);
      ok = d.Tc > 0.1 * d.P && d.part > d.seuil + 3 && d.D < d.Rg && d.eco > 0 && (cas === 'reste' ? d.part2 > d.seuil + 0.5 : d.part2 < d.seuil - 0.5) && d.K < d.t / 100 * d.P;
    }
    const gainP = d.t / 100 * d.P, seuilT = 100 * d.K / d.P;
    const contexte = `Un accord de libre-échange entre l’Union européenne et un partenaire supprime le droit de ${d.t} % que l’Union applique aux machines de ce partenaire, à condition que la valeur ajoutée régionale atteigne au moins ${d.seuil} % du prix départ usine. Une machine est vendue ${numN(d.P, 0)} euros départ usine ; elle incorpore ${numN(d.Rg, 0)} euros de composants originaires de l’Union ou du partenaire, ${numN(d.Tc, 0)} euros de composants importés d’un pays tiers, et ${numN(d.L, 0)} euros de valeur ajoutée locale (travail, marges, frais généraux).`;
    const questions = [
      'Calculer la valeur ajoutée régionale et dire si la machine est originaire. Quelle économie la préférence procure-t-elle à l’importateur ?',
      `Le fabricant envisage de remplacer ${numN(d.D, 0)} euros de composants régionaux par des composants d’un pays tiers moins chers de ${numN(d.eco, 0)} euros, économie qu’il répercute dans son prix. La machine reste-t-elle originaire ? Le changement est-il rentable ?`,
      `Le coût administratif de la preuve de l’origine s’élève à ${numN(d.K, 0)} euros par machine. À partir de quel droit de douane la demande de préférence devient-elle rentable ?`
    ];
    const S = [];
    S.push(boite('1. L’origine de la machine',
      `<p>La valeur ajoutée régionale regroupe les composants originaires et la valeur ajoutée locale : $${texN(d.Rg, 0)} + ${texN(d.L, 0)} = ${texN(d.Rg + d.L, 0)}$ euros, soit ${pc(d.part, 1)} du prix départ usine. Ce taux dépasse le seuil de ${d.seuil} % : la machine est originaire et entre dans l’Union en franchise, ce qui économise $${texN(d.t / 100, 2)}\\times ${texN(d.P, 0)} = ${texN(gainP, 0)}$ euros de droits par machine.</p>`));
    let t2 = `<p>Après substitution, la valeur régionale tombe à $${texN(d.Rg - d.D + d.L, 0)}$ euros et le prix à $${texN(d.P - d.eco, 0)}$ euros, soit une part de :</p>` + formule(`\\frac{${texN(d.Rg - d.D + d.L, 0)}}{${texN(d.P - d.eco, 0)}} = ${texN(d.part2, 2)}~\\%`);
    if (cas === 'reste') t2 += `<p>La machine reste originaire : le changement économise ${numN(d.eco, 0)} euros par machine sans coûter la préférence, il est rentable. Une substitution plus importante ferait passer sous le seuil de ${d.seuil} %.</p>`;
    else t2 += `<p>La part passe sous le seuil de ${d.seuil} % : la machine perd son origine, et l’importateur doit acquitter le droit de ${d.t} % sur le nouveau prix, soit $${texN(d.t / 100 * (d.P - d.eco), 0)}$ euros, pour une économie de ${numN(d.eco, 0)} euros seulement. Le changement n’est pas rentable : les règles d’origine dissuadent l’entreprise de recourir au fournisseur le moins cher, ce qui crée un détournement de commerce au profit des fournisseurs régionaux.</p>`;
    t2 += `<p>Les règles d’origine empêchent qu’un pays tiers profite de l’accord en faisant transiter ses produits par le partenaire, mais elles orientent les choix d’approvisionnement : c’est le « bol de spaghettis » de Bhagwati, chaque accord ayant ses propres règles.</p>`;
    S.push(boite('2. Substitution et origine', t2));
    S.push(boite('3. Le coût de la preuve de l’origine',
      `<p>La préférence est rentable si l’économie de droits dépasse le coût administratif : $t\\times ${texN(d.P, 0)} > ${texN(d.K, 0)}$, soit $t > ${texN(seuilT, 2)}~\\%$. ${d.t > seuilT ? `Avec un droit de ${d.t} %, la demande est rentable ici, avec une économie nette de ${numN(gainP - d.K, 0)} euros par machine.` : ''} Pour des produits faiblement taxés, les entreprises renoncent souvent à la préférence et paient le droit de la nation la plus favorisée, ce qui explique des taux d’utilisation des préférences incomplets, plus faibles pour les petites entreprises, pour lesquelles le coût fixe de la preuve pèse davantage.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

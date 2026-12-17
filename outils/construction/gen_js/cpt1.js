/* Générateur cpt1 : travaux d'inventaire, amortissement dégressif, dépréciation de créance et charges constatées d'avance (page 2.3.2.5, travaux d’inventaire) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const V = pick([6000, 8000, 10000, 12000, 15000, 20000, 24000]);
    const n = pick([3, 4, 5, 6, 7, 8]);
    const c = n <= 4 ? 1.25 : (n <= 6 ? 1.75 : 2.25);
    const td = c / n;
    const lignes = []; let vnc = V, lin = false, annLin = 0;
    for (let k = 1; k <= n; k++) {
      const reste = n - k + 1;
      if (!lin && 1 / reste >= td) { lin = true; annLin = vnc / reste; }
      const a = lin ? annLin : td * vnc;
      const debut = vnc; vnc = vnc - a;
      lignes.push([String(k), numN(debut, 2), lin ? 'linéaire' : 'dégressif', numN(a, 2), numN(Math.max(vnc, 0), 2)]);
    }
    const prime = pick([1200, 1800, 2400, 3600, 4800]), mois = pick([2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const moisNoms = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    const dansEx = 13 - mois, cca = prime * (12 - dansEx) / 12;
    const ttc = pick([6000, 9000, 12000, 18000, 24000]), rec = pick([30, 40, 50, 60, 70]);
    const ht = ttc / 1.2, dep = ht * (1 - rec / 100);
    const contexte = `Une entreprise clôture son exercice le 31 décembre. Elle a acquis le 1er janvier une machine de ${numN(V, 0)} euros hors taxes, d’une durée normale d’utilisation de ${n} ans, qu’elle amortit selon le mode dégressif fiscal. Le 1er ${moisNoms[mois - 1]}, elle a payé une prime d’assurance de ${numN(prime, 0)} euros couvrant douze mois.`;
    const questions = [
      'Quel est le coefficient dégressif applicable ? Établir le plan d’amortissement, en indiquant l’année du passage au mode linéaire.',
      'Calculer la charge d’assurance de l’exercice et le montant des charges constatées d’avance au 31 décembre.'
    ];
    if (niv === '2') questions.push(`Un client doit ${numN(ttc, 0)} euros toutes taxes comprises (TVA à 20 %) ; on estime n’en recouvrer que ${rec} %. Calculer la dépréciation à constater et indiquer les comptes mouvementés.`);
    const S = [];
    const coefTxt = n <= 4 ? 'de 3 ou 4 ans' : (n <= 6 ? 'de 5 ou 6 ans' : 'supérieure à 6 ans');
    const kLin = lignes.findIndex(l => l[2] === 'linéaire') + 1;
    const a1 = td * V, v1 = V - a1;
    S.push(boite('1. Le plan d’amortissement dégressif',
      `<p>Le coefficient fiscal dépend de la durée normale d’utilisation : 1,25 pour une durée de 3 ou 4 ans, 1,75 pour 5 ou 6 ans et 2,25 au-delà. Pour une durée ${coefTxt}, il vaut ${numN(c, 2)}. Le taux dégressif est le taux linéaire, $\\frac{1}{${n}}$, multiplié par ce coefficient :</p>`
      + formule(`t_d=\\frac{${texN(c, 2)}}{${n}}=${texN(100 * td, 2)}~\\%`)
      + `<p>Chaque année, l’annuité dégressive s’obtient en appliquant ce taux à la valeur nette comptable du début d’année. La machine ayant été acquise le 1er janvier, la première annuité porte sur l’année entière : $${texN(V, 0)}\\times${texN(td, 4)}=${texN(a1, 2)}$ euros, et la valeur nette tombe à $${texN(v1, 2)}$ euros.</p>`
      + `<p>Le taux s’appliquant à une valeur de plus en plus faible, les annuités dégressives diminuent, et la valeur nette ne s’annulerait jamais. On passe donc au mode linéaire dès que l’annuité linéaire calculée sur la durée restante, c’est-à-dire la valeur nette divisée par le nombre d’années restantes, devient au moins égale à l’annuité dégressive. Cela revient à comparer le taux linéaire sur la durée restante, $\\frac{1}{\\text{durée restante}}$, au taux dégressif : le passage a lieu dès que la durée restante est inférieure ou égale à $\\frac{${n}}{${texN(c, 2)}}=${texN(n / c, 2)}$ ans, soit ici à partir de l’année ${kLin}. À partir de cette année, la valeur nette restante est répartie en annuités égales jusqu’à la fin du plan.</p>`
      + tab(['Année', 'Valeur nette en début d’année', 'Mode', 'Annuité', 'Valeur nette en fin d’année'], lignes)
      + `<p>On vérifie que la valeur nette est nulle à la fin de la dernière année : la somme des annuités est égale à la valeur d’origine, ${numN(V, 0)} euros.</p>`));
    S.push(boite('2. Les charges constatées d’avance',
      `<p>Une charge doit être rattachée à l’exercice qu’elle concerne, et non à celui où elle est payée. La prime, payée le 1er ${moisNoms[mois - 1]}, couvre douze mois : de ${moisNoms[mois - 1]} à décembre, soit ${dansEx} mois de l’exercice, puis ${12 - dansEx} mois de l’exercice suivant. La charge de l’exercice est la part de la prime qui correspond à ses ${dansEx} mois :</p>`
      + formule(`${texN(prime, 0)}\\times\\frac{${dansEx}}{12}=${texN(prime * dansEx / 12, 2)}~\\text{euros}`)
      + `<p>Le reste, $${texN(prime, 0)}-${texN(prime * dansEx / 12, 2)}=${texN(cca, 2)}$ euros, concerne l’exercice suivant : c’est une charge constatée d’avance. Au 31 décembre, on la retire des charges de l’exercice en débitant le compte 486 « Charges constatées d’avance » par le crédit du compte 616 « Primes d’assurance ». L’écriture est extournée le 1er janvier suivant, si bien que la charge est bien enregistrée dans l’exercice qu’elle concerne.</p>`));
    if (niv === '2') S.push(boite('3. La dépréciation de la créance',
      `<p>Lorsqu’un client risque de ne pas payer, la créance est d’abord reclassée en créance douteuse, pour son montant toutes taxes comprises : on débite le compte 416 « Clients douteux » par le crédit du compte 411 « Clients », pour ${numN(ttc, 0)} euros.</p>`
      + `<p>La dépréciation, elle, se calcule sur le montant hors taxes. En effet, si la créance devient définitivement irrécouvrable, l’entreprise récupère la TVA qu’elle avait reversée à l’État : seule la part hors taxes représente une perte. Le montant hors taxes vaut $\\frac{${texN(ttc, 0)}}{1{,}2}=${texN(ht, 2)}$ euros, et l’entreprise estime en perdre ${100 - rec} % :</p>`
      + formule(`${texN(ht, 2)}\\times${texN(1 - rec / 100, 2)}=${texN(dep, 2)}~\\text{euros}`)
      + `<p>La dépréciation est enregistrée au débit du compte 6817 « Dotations aux dépréciations des actifs circulants », qui réduit le résultat de l’exercice, et au crédit du compte 491 « Dépréciations des comptes clients », qui vient en diminution de la créance à l’actif du bilan.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur cpt1 : travaux d'inventaire, amortissement dégressif, dépréciation de créance et charges constatées d'avance (page 2.3.2.5) */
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
    S.push(boite('1. Le plan d’amortissement dégressif',
      `<p>La durée de ${n} ans appelle un coefficient de ${numN(c, 2)} ; le taux dégressif vaut $${texN(c, 2)}/${n}=${texN(100 * td, 2)}~\\%$. On passe au linéaire dès que la durée restante est inférieure ou égale à $n/c=${texN(n / c, 2)}$ ans, c’est-à-dire dès que le taux linéaire sur la durée restante dépasse le taux dégressif.</p>`
      + tab(['Année', 'Valeur nette en début d’année', 'Mode', 'Annuité', 'Valeur nette en fin d’année'], lignes)
      + `<p>La somme des annuités égale la valeur d’origine, ${numN(V, 0)} euros.</p>`));
    S.push(boite('2. Les charges constatées d’avance',
      `<p>La prime couvre ${dansEx} mois de l’exercice et ${12 - dansEx} mois de l’exercice suivant : la charge de l’exercice vaut $${texN(prime, 0)}\\times${dansEx}/12=${texN(prime * dansEx / 12, 2)}$ euros et la charge constatée d’avance, inscrite au compte 486, ${numN(cca, 2)} euros. Elle est extournée le 1er janvier suivant.</p>`));
    if (niv === '2') S.push(boite('3. La dépréciation de la créance',
      `<p>La créance, isolée au compte 416, vaut ${numN(ht, 2)} euros hors taxes ; la dépréciation porte sur la part jugée irrécouvrable du montant hors taxes, soit $${texN(ht, 2)}\\times${texN(1 - rec / 100, 2)}=${texN(dep, 2)}$ euros, portée au débit du compte 6817 et au crédit du compte 491.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

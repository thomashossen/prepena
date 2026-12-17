/* Générateur int8 : la surréaction du change (Dornbusch) en chiffres */
const GEN = {
  construire: function (o) {
    const lam = pick([1, 1.5, 2, 3, 4]), th = pick([0.25, 0.4, 0.5, 0.8, 1]), dm = pick([4, 5, 6, 8, 10, 12, 15]);
    const sur = dm * (1 + 1 / (lam * th)), di = dm / lam, demi = Math.log(2) / th;
    const sens = random() < 0.5 ? 'hausse' : 'baisse';
    const s = sens === 'hausse' ? 1 : -1;
    const contexte = `Dans le modèle de Dornbusch (1976), la semi-élasticité de la demande de monnaie au taux d’intérêt vaut $\\lambda = ${texN(lam, 2)}$ (le taux étant exprimé en fraction), les prix sont fixes à court terme et les anticipations de change sont régressives : le change converge vers sa valeur de long terme au rythme $\\theta = ${texN(th, 2)}$ par an. La parité non couverte des taux d’intérêt est vérifiée. La banque centrale ${sens === 'hausse' ? 'accroît' : 'réduit'} la masse monétaire de ${dm} % de façon permanente. Le change est coté à l’incertain (une hausse est une dépréciation).`;
    const questions = [
      `Calculer la variation de long terme et la variation immédiate du change.`,
      'De combien le taux d’intérêt national varie-t-il au moment du choc ? Vérifier l’équilibre du marché de la monnaie.',
      'Au bout de combien de temps la moitié de la surréaction a-t-elle disparu ?'
    ];
    const S = [];
    S.push(boite('1. Long terme et court terme',
      `<p>À long terme, la monnaie est neutre : le niveau des prix et le change ${s > 0 ? 'augmentent' : 'diminuent'} de ${dm} %, conformément à la parité des pouvoirs d’achat. ${s > 0 ? 'La monnaie se déprécie' : 'La monnaie s’apprécie'} donc de ${dm} % à long terme. À court terme, les prix étant fixes, le taux d’intérêt doit ${s > 0 ? 'baisser' : 'monter'} pour équilibrer le marché de la monnaie, et la parité non couverte exige alors une ${s > 0 ? 'appréciation' : 'dépréciation'} anticipée : le change doit d’abord ${s > 0 ? 'se déprécier' : 's’apprécier'} au-delà de sa valeur de long terme.</p>`
      + `<p>Calculons cette variation immédiate, en notant en logarithmes $m$ la masse monétaire, $p$ le niveau des prix et $e$ le change. L’équilibre du marché de la monnaie s’écrit $m - p = -\\lambda\\,i$, à production donnée. Au moment du choc, $p$ ne bouge pas, si bien que $\\Delta m = -\\lambda\\,\\Delta i$, soit $\\Delta i = -\\frac{\\Delta m}{\\lambda}$. Par ailleurs, la parité non couverte égale l’écart de taux à la variation anticipée du change : $i - i^{*} = \\theta(\\bar e - e)$. Le taux mondial étant inchangé et le change partant de sa valeur de long terme, on obtient $\\Delta i = \\theta(\\Delta\\bar e - \\Delta e_{0})$, avec $\\Delta\\bar e = \\Delta m$. En égalisant les deux expressions de $\\Delta i$ :</p>`
      + formule(`-\\frac{\\Delta m}{\\lambda} = \\theta\\left(\\Delta m - \\Delta e_{0}\\right) \\iff \\Delta e_{0} = \\Delta m + \\frac{\\Delta m}{\\lambda\\theta}`)
      + `<p>Il vient, avec les valeurs de l’énoncé :</p>`
      + formule(`\\Delta e_0 = \\Delta m\\left(1 + \\frac{1}{\\lambda\\theta}\\right) = ${texS(s * dm, 0)}\\times\\left(1 + \\frac{1}{${texN(lam, 2)}\\times ${texN(th, 2)}}\\right) = ${texS(s * sur, 2)}~\\%`)
      + `<p>Le change surréagit : sa variation immédiate est ${numN(sur / dm, 2)} fois sa variation de long terme. La surréaction est d’autant plus forte que la demande de monnaie est peu sensible au taux ($\\lambda$ faible) et que le retour vers l’équilibre est lent ($\\theta$ faible).</p>`));
    S.push(boite('2. Le taux d’intérêt',
      `<p>Juste après le choc, le change s’écarte de sa nouvelle valeur de long terme de $\\bar e - e_{0} = ${texS(s * dm, 0)}~\\% - (${texS(s * sur, 2)}~\\%)$, soit $${texS(-s * (sur - dm) / 100, 4)}$ en fraction. La parité non couverte donne alors $i - i^* = \\theta(\\bar e - e_0) = ${texN(th, 2)}\\times(${texS(-s * (sur - dm) / 100, 4)}) = ${texS(-s * di / 100, 4)}$ : le taux national ${s > 0 ? 'tombe' : 'monte'} de ${numN(di, 2)} point${di >= 2 ? 's' : ''} ${s > 0 ? 'sous le' : 'au-dessus du'} taux mondial. Le marché de la monnaie est bien équilibré à prix inchangés, puisque la variation de la demande de monnaie, $\\lambda\\times\\Delta i = ${texN(lam, 2)}\\times ${texN(di / 100, 4)} = ${texN(dm / 100, 2)}$, égale la variation de l’offre.</p>`));
    S.push(boite('3. La vitesse de résorption',
      `<p>Les anticipations régressives signifient que le change se rapproche de sa valeur de long terme à la vitesse $\\theta$ : l’écart $x(t) = e(t) - \\bar e$ vérifie $x'(t) = -\\theta\\,x(t)$, dont la solution est $x(t) = x(0)\\,e^{-\\theta t}$. L’écart est divisé par deux lorsque $e^{-\\theta t} = \\frac{1}{2}$, c’est-à-dire, en prenant le logarithme, lorsque $\\theta t = \\ln 2$, soit au bout de $\\frac{\\ln 2}{\\theta} = \\frac{${texN(Math.log(2), 3)}}{${texN(th, 2)}} \\simeq ${texN(demi, 2)}$ an${demi >= 2 ? 's' : ''}. Pendant toute cette période, le change ${s > 0 ? 's’apprécie' : 'se déprécie'} progressivement, et l’écart de taux d’intérêt compense exactement cette variation anticipée.</p>`
      + methode(`<p>Le modèle explique la volatilité des changes flottants sans irrationalité des marchés : elle résulte de la rigidité des prix des biens face à des prix d’actifs parfaitement flexibles.</p>`)));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

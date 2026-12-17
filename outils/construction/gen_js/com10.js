/* Générateur com10 : une application de l'équation de gravité */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = { Yi: randInt(5, 40) * 100, YA: randInt(10, 60) * 100, YB: randInt(80, 300) * 100, DA: randInt(4, 15) * 100, DB: randInt(40, 120) * 100 };
      d.r = (d.YA / d.YB) * (d.DB / d.DA);
      ok = d.YB > 3 * d.YA && d.r > 0.6 && d.r < 2.5;
    }
    const m = pick([1.5, 2, 2.5]), th = pick([0.8, 0.9, 1.2]);
    const r2 = d.r * m, r3 = (d.YA / d.YB) * Math.pow(d.DB / d.DA, th);
    const contexte = `On retient l’équation de gravité $X_{ij} = G\\,\\frac{Y_i\\,Y_j}{D_{ij}}$. Le pays $i$ a un PIB de ${numN(d.Yi, 0)} milliards d’euros. Le partenaire $A$ a un PIB de ${numN(d.YA, 0)} milliards et se situe à ${numN(d.DA, 0)} km ; le partenaire $B$ a un PIB de ${numN(d.YB, 0)} milliards et se situe à ${numN(d.DB, 0)} km.`;
    const questions = [
      'Calculer le rapport des exportations de $i$ vers $A$ et vers $B$. Commenter.',
      `Le pays $i$ et le partenaire $A$ concluent un accord de libre-échange qui multiplie leur commerce bilatéral par ${numN(m, 1)}. Que devient le rapport ?`,
      `Avec une élasticité des échanges à la distance de ${numN(th, 1)} au lieu de 1, recalculer le rapport de la question 1.`
    ];
    const S = [];
    S.push(boite('1. Taille et distance',
      `<p>Écrivons l’équation de gravité pour chacun des deux partenaires, puis faisons le rapport des deux flux. Le PIB du pays $i$ et la constante $G$ figurent au numérateur comme au dénominateur, et se simplifient :</p>`
      + formule(`\\frac{X_{iA}}{X_{iB}}=\\frac{G\\,Y_i\\,Y_A/D_{iA}}{G\\,Y_i\\,Y_B/D_{iB}}`)
      + `<p>Il reste le rapport des tailles des partenaires, multiplié par l’inverse du rapport de leurs distances, puisque diviser par $D_{iA}$ revient à multiplier par $\\frac{1}{D_{iA}}$ :</p>`
      + formule(`\\frac{X_{iA}}{X_{iB}} = \\frac{Y_A}{Y_B}\\times\\frac{D_{iB}}{D_{iA}} = \\frac{${texN(d.YA, 0)}}{${texN(d.YB, 0)}}\\times\\frac{${texN(d.DB, 0)}}{${texN(d.DA, 0)}} = ${texN(d.YA / d.YB, 3)}\\times ${texN(d.DB / d.DA, 3)} = ${texN(d.r, 3)}`)
      + `<p>${d.r > 1 ? `Bien que ${numN(d.YB / d.YA, 1)} fois plus petit, le partenaire proche reçoit ${pc(100 * (d.r - 1), 0)} d’exportations de plus que le grand partenaire lointain : la distance l’emporte sur la taille.` : `Le grand partenaire lointain reçoit ${pc(100 * (1 / d.r - 1), 0)} d’exportations de plus que le partenaire proche, mais l’écart est bien plus faible que celui des PIB (rapport de ${numN(d.YB / d.YA, 1)}) : la distance compense en grande partie la taille.`} C’est l’enseignement le plus robuste de l’économie internationale empirique : la méta-analyse de Disdier et Head (2008) trouve une élasticité moyenne à la distance proche de 0,9.</p>`));
    S.push(boite('2. L’effet d’un accord',
      `<p>L’accord ne concerne que les échanges entre $i$ et $A$ : il multiplie le numérateur du rapport, $X_{iA}$, par ${numN(m, 1)}, et laisse inchangé le dénominateur, $X_{iB}$, du moins dans cette version simple de l’équation, où le commerce avec $B$ ne dépend que des PIB et de la distance. Le rapport est donc lui aussi multiplié par ${numN(m, 1)} : il passe à $${texN(d.r, 3)}\\times ${texN(m, 1)} = ${texN(r2, 3)}$. Dans un modèle de gravité structurelle, l’accord détournerait aussi une partie des échanges du pays $i$ avec $B$, par l’effet de la « résistance multilatérale » d’Anderson et van Wincoop (2003), ce qui accroîtrait encore le rapport.</p>`));
    S.push(boite('3. Le rôle de l’élasticité à la distance',
      `<p>Avec $X_{ij} = G\\,\\frac{Y_iY_j}{D_{ij}^{${texN(th, 1)}}}$, le même calcul conduit à élever le rapport des distances à la puissance ${numN(th, 1)}, puisque $\\frac{D_{iB}^{${texN(th, 1)}}}{D_{iA}^{${texN(th, 1)}}}=\\left(\\frac{D_{iB}}{D_{iA}}\\right)^{${texN(th, 1)}}$. Le rapport des tailles, lui, ne change pas :</p>`
      + formule(`\\frac{X_{iA}}{X_{iB}} = \\frac{Y_A}{Y_B}\\times\\left(\\frac{D_{iB}}{D_{iA}}\\right)^{${texN(th, 1)}} = ${texN(d.YA / d.YB, 3)}\\times ${texN(d.DB / d.DA, 3)}^{${texN(th, 1)}} = ${texN(d.YA / d.YB, 3)}\\times ${texN(Math.pow(d.DB / d.DA, th), 3)} = ${texN(r3, 3)}`)
      + `<p>La puissance se calcule à la calculatrice, ou par $${texN(d.DB / d.DA, 3)}^{${texN(th, 1)}}=e^{${texN(th, 1)}\\ln ${texN(d.DB / d.DA, 3)}}$.</p>`
      + `<p>${th < 1 ? 'Avec une élasticité plus faible, la distance pénalise moins le partenaire lointain, et les exportations vers les deux partenaires se rapprochent.' : 'Avec une élasticité plus forte, la distance pénalise davantage le partenaire lointain, et l’avantage du partenaire proche s’accroît.'} L’élasticité à la distance mesure l’ensemble des coûts liés à l’éloignement, transport, information, différences culturelles et de fuseau horaire ; contrairement à une idée répandue, elle n’a pas diminué depuis les années 1950, selon Disdier et Head (2008).</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur int10 : un choc asymétrique dans une union monétaire */
const GEN = {
  construire: function (o) {
    const cas = o.cas === 'auto' ? pick(['sans', 'avec']) : (o.cas || 'sans');
    let d, ok = false, g = 0;
    while (!ok && g++ < 3000) {
      d = { sh: pick([3, 4, 5, 6, 8, 9, 10, 12]), eta: pick([1, 1.5, 2, 3]), pi: pick([1.5, 2]), wA: pick([0.4, 0.5, 0.6, 0.7]) };
      d.q = d.sh / d.eta;
      d.piB = d.pi - d.wA * d.q; d.piA = d.piB + d.q;
      ok = Math.abs(arr(d.q, 2) - d.q) < 1e-9 && (cas === 'sans' ? d.piB >= 0 : d.piB <= -0.5);
    }
    const ans = Math.max(1, Math.ceil(d.q / (d.pi / d.wA) * 100) / 100);
    const contexte = `Deux régions d’une union monétaire, $A$ et $B$, sont au plein emploi. Un changement des goûts déplace la demande de ${d.sh} % des biens de la région $B$ vers ceux de la région $A$. L’élasticité de la demande relative au change réel vaut ${numN(d.eta, 1)}. La région $A$ représente ${pc(100 * d.wA, 0)} de l’indice des prix de l’union.`;
    const questions = [
      'De combien le change réel de $B$ doit-il se déprécier pour rétablir le plein emploi dans les deux régions ?',
      `La banque centrale vise une inflation de ${numN(d.pi, 1)} % pour l’ensemble de l’union. Quelles inflations régionales permettent cet ajustement en un an ? Que se passe-t-il si les prix de $B$ ne peuvent pas baisser ?`,
      'Proposer deux autres mécanismes d’ajustement et en discuter les limites.'
    ];
    const S = [];
    S.push(boite('1. La dépréciation réelle nécessaire',
      `<p>Le choc réduit de ${d.sh} % la demande relative adressée aux biens de $B$. Pour rétablir le plein emploi dans les deux régions sans déplacement des facteurs, cette demande relative doit revenir à son niveau initial, égal à l’offre relative de plein emploi. Or une dépréciation réelle de $B$ de $\\Delta\\ln q$ accroît la demande relative de $\\eta\\,\\Delta\\ln q$, puisque $\\eta$ est l’élasticité de cette demande au change réel. Il faut donc que $\\eta\\,\\Delta\\ln q$ compense exactement le choc :</p>`
      + formule(`${texN(d.eta, 1)}\\times\\Delta\\ln q = ${d.sh}~\\%\\qquad\\text{d’où}\\qquad \\Delta\\ln q = \\frac{${d.sh}~\\%}{${texN(d.eta, 1)}} = ${texN(d.q, 2)}~\\%`)
      + `<p> Dans une union monétaire, le change nominal entre les régions n’existe plus : la dépréciation réelle doit passer par un écart d’inflation.</p>`));
    let t2 = `<p>Le change réel de $B$ se déprécie lorsque ses prix augmentent moins vite que ceux de $A$ : il faut donc que l’écart d’inflation, $\\pi_A - \\pi_B$, soit égal à ${numN(d.q, 2)} points sur l’année. Par ailleurs, l’inflation de l’union est la moyenne des inflations régionales, pondérée par le poids de chaque région, et doit être égale à la cible : $${texN(d.wA, 1)}\\,\\pi_A + ${texN(1 - d.wA, 1)}\\,\\pi_B = ${texN(d.pi, 1)}~\\%$. En remplaçant $\\pi_A$ par $\\pi_B + ${texN(d.q, 2)}$ dans cette seconde équation, on obtient $\\pi_B + ${texN(d.wA, 1)}\\times${texN(d.q, 2)} = ${texN(d.pi, 1)}$, d’où :</p>`
      + formule(`\\pi_B = ${texN(d.pi, 1)} - ${texN(d.wA, 1)}\\times ${texN(d.q, 2)} = ${texN(d.piB, 2)}~\\%, \\qquad \\pi_A = ${texN(d.piA, 2)}~\\%`);
    if (cas === 'sans') t2 += `<p>L’ajustement est possible en un an sans baisse des prix dans $B$ : une inflation modérée dans l’union, et plus forte dans la région en expansion, facilite l’ajustement des prix relatifs. C’est l’un des arguments en faveur d’une cible d’inflation positive.</p>`;
    else t2 += `<p>L’ajustement en un an exige une baisse des prix de ${numN(-d.piB, 2)} % dans $B$. Si les prix et les salaires nominaux de $B$ ne peuvent pas baisser, l’ajustement s’étale : avec $\\pi_B = 0$, il faut que l’inflation de $A$ dépasse celle de $B$ de ${numN(d.q, 2)} points, soit une inflation de l’union de $${texN(d.wA * d.q, 2)}~\\%$ si l’ajustement se fait en un an, au-dessus de la cible ; si la banque centrale maintient sa cible, l’ajustement prend environ ${numN(d.q / (d.pi / d.wA), 2)} an${d.q / (d.pi / d.wA) >= 2 ? 's' : ''}, pendant lesquels $B$ subit du chômage. C’est la situation des pays du sud de la zone euro après 2010.</p>`;
    S.push(boite('2. Les inflations régionales', t2));
    S.push(boite('3. Les autres mécanismes d’ajustement',
      `<p>La <b>mobilité du travail</b> de $B$ vers $A$, critère de Mundell (1961), réduit l’offre de travail là où la demande baisse ; mais elle est faible en Europe, en raison des barrières linguistiques et de la faible transférabilité des droits sociaux, et elle prive les régions en difficulté de leurs actifs les plus jeunes. Des <b>transferts budgétaires</b> de $A$ vers $B$, critère de Kenen (1969), soutiennent la demande dans $B$ ; ils supposent une solidarité politique et peuvent retarder l’ajustement si le choc est permanent : ils conviennent surtout aux chocs temporaires. Le partage des risques par les marchés financiers, l’intégration des marchés de capitaux permettant aux ménages de $B$ de détenir des actifs de $A$, constitue un troisième canal, puissant aux États-Unis et encore faible dans la zone euro.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

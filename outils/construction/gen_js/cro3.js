/* Générateur cro3 : équilibre d'un régime de retraite par répartition et rendement implicite (section 5.4.2.2) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { Na: pick([28, 29, 30, 31, 32]), Nr: pick([15, 16, 17, 18]), w: pick([32, 34, 36, 38, 40]), tr: pick([45, 48, 50, 52, 55]),
        dNr: pick([2, 2.5, 3, 3.5, 4]), dNa: pick([-1, -0.5, 0, 0.5]), G: pick([0.75, 0.8, 0.85]),
        n: pick([0, 0.2, 0.3, 0.5]), gw: pick([0.7, 1, 1.2, 1.5]), r: pick([1, 1.5, 2, 2.5, 3]) };
      d.P = d.w * d.tr / 100;
      d.tau = d.P / d.w * d.Nr / d.Na;
      if (d.tau < 0.2 || d.tau > 0.35) continue;
      ok = true;
    }
    const Na = d.Na, Nr = d.Nr, w = d.w, P = d.P, tau = d.tau, Nr1 = Nr + d.dNr, Na1 = Na + d.dNa;
    const contexte = `Un régime de retraite par répartition compte ${numN(Na, 0)} millions de cotisants, dont le salaire brut moyen est de ${numN(w * 1000, 0)} euros par an, et ${numN(Nr, 0)} millions de retraités, dont la pension moyenne représente ${pc(d.tr, 0)} du salaire moyen. Le régime verse chaque année l’intégralité de ses cotisations. Dans vingt ans, sous l’effet du vieillissement, il compterait ${numN(Nr1, 1)} millions de retraités et ${numN(Na1, 1)} millions de cotisants, chaque génération qui atteint l’âge de la retraite comptant environ ${numN(d.G, 2)} million de personnes.`;
    const questions = [
      'Calculer le taux de cotisation qui équilibre le régime aujourd’hui et le rapport démographique entre cotisants et retraités.',
      'Dans vingt ans, quel taux de cotisation équilibrerait le régime à taux de remplacement inchangé ? Quel taux de remplacement l’équilibrerait à taux de cotisation inchangé ? De combien d’années faudrait-il reculer l’âge de départ pour l’équilibrer sans toucher aux deux autres paramètres ?',
      `La population active croît de ${pc(d.n, 1)} par an et le salaire réel de ${pc(d.gw, 1)} par an ; le taux d’intérêt réel est de ${pc(d.r, 1)}. Comparer le rendement implicite de la répartition à celui de la capitalisation.`
    ];
    if (niv === '2') questions.push('Le gouvernement veut répartir l’effort à parts égales, en pourcentage, entre les cotisants et les retraités. Déterminer le taux de cotisation et le taux de remplacement correspondants, puis discuter le passage à la capitalisation.');
    const S = [];
    S.push(boite('1. L’équilibre aujourd’hui',
      `<p>Dans un régime par répartition, les cotisations des actifs d’une année financent les pensions versées la même année. Avec $N_{a}$ cotisants payant chacun le taux $\\tau$ sur le salaire $w$, les cotisations valent $\\tau\\,wN_{a}$ ; avec $N_{r}$ retraités recevant chacun la pension $P$, les pensions valent $P\\,N_{r}$. Le régime est équilibré lorsque ces deux montants sont égaux ; en divisant par $wN_{a}$, on obtient le taux de cotisation d’équilibre :</p>`
      + formule(`\\tau = \\frac{P}{w}\\times\\frac{N_{r}}{N_{a}} = ${texN(d.tr / 100, 2)}\\times\\frac{${numN(Nr, 0)}}{${numN(Na, 0)}} = ${texN(100 * tau, 2)}\\ \\%`)
      + `<p>On compte ${numN(Na / Nr, 2)} cotisant${Na / Nr >= 2 ? 's' : ''} par retraité ; le taux de cotisation est le produit du taux de remplacement par l’inverse de ce rapport. La pension moyenne vaut ${numN(P * 1000, 0)} euros par an.</p>`));
    const tau1 = d.tr / 100 * Nr1 / Na1, tr1 = tau * Na1 / Nr1, x = (Nr1 * Na - Nr * Na1) / (Na + Nr), ans = x / d.G;
    S.push(boite('2. Les trois leviers face au vieillissement',
      `<p>Le rapport retraités / cotisants passe de ${numN(Nr / Na, 3)} à ${numN(Nr1 / Na1, 3)}, soit une hausse de ${pc(100 * ((Nr1 / Na1) / (Nr / Na) - 1), 1)}.</p>`
      + `<p><b>Taux de cotisation.</b> À taux de remplacement inchangé, $\\tau' = ${texN(d.tr / 100, 2)}\\times\\frac{${numN(Nr1, 1)}}{${numN(Na1, 1)}} = ${texN(100 * tau1, 2)}\\ \\%$, soit ${numN(100 * (tau1 - tau), 2)} points de plus.</p>`
      + `<p><b>Taux de remplacement.</b> À taux de cotisation inchangé, $\\frac{P'}{w} = \\tau\\times\\frac{N_{a}'}{N_{r}'} = ${texN(tau, 4)}\\times\\frac{${numN(Na1, 1)}}{${numN(Nr1, 1)}} = ${texN(100 * tr1, 2)}\\ \\%$, au lieu de ${pc(d.tr, 0)} : la pension relative baisse de ${pc(100 * (1 - tr1 / (d.tr / 100)), 1)}.</p>`
      + `<p><b>Âge de départ.</b> Reculer l’âge transforme $x$ retraités en cotisants. Le rapport initial est rétabli si $\\frac{N_{r}' - x}{N_{a}' + x} = \\frac{N_{r}}{N_{a}}$. En faisant les produits en croix, $(N_{r}' - x)\\,N_{a} = N_{r}\\,(N_{a}' + x)$, soit $N_{r}'N_{a} - N_{r}N_{a}' = x\\,(N_{a} + N_{r})$ ; il suffit alors de diviser par $N_{a} + N_{r}$ :</p>`
      + formule(`x = \\frac{N_{r}'N_{a} - N_{r}N_{a}'}{N_{a} + N_{r}} = \\frac{${numN(Nr1, 1)}\\times ${numN(Na, 0)} - ${numN(Nr, 0)}\\times ${numN(Na1, 1)}}{${numN(Na + Nr, 0)}} = ${texN(x, 2)}\\ \\text{millions}`)
      + `<p>Chaque année de recul maintient en activité une génération d’environ ${numN(d.G, 2)} million de personnes : il faudrait reculer l’âge de départ d’environ ${numN(ans, 1)} an${ans >= 2 ? 's' : ''}, en supposant que les personnes concernées trouvent un emploi.</p>`
      + methode('<p>Les trois leviers sont équivalents du point de vue comptable, mais pas du point de vue économique : la hausse des cotisations renchérit le travail, la baisse des pensions pèse sur les retraités, le recul de l’âge suppose que l’emploi des seniors suive.</p>')));
    const rho = (1 + d.n / 100) * (1 + d.gw / 100) - 1;
    S.push(boite('3. Répartition ou capitalisation : le rendement',
      `<p>Une génération qui cotise $\\tau w_{t}$ reçoit à la retraite les cotisations d’actifs ${pc(d.n, 1)} plus nombreux et ${pc(d.gw, 1)} mieux payés, par période. Son rendement implicite vaut donc :</p>`
      + formule(`1 + \\rho = (1 + n)(1 + g) = ${texN(1 + d.n / 100, 3)}\\times ${texN(1 + d.gw / 100, 3)} = ${texN(1 + rho, 5)},\\quad \\rho \\simeq ${texN(100 * rho, 2)}\\ \\%`)
      + `<p>C’est le résultat de Samuelson (1958) et d’Aaron (1966) : la répartition rapporte le taux de croissance de la masse salariale. ${rho > d.r / 100 ? 'Il dépasse ici le taux d’intérêt réel (' + pc(d.r, 1) + ') : la répartition est la plus rentable.' : 'Il est ici inférieur au taux d’intérêt réel (' + pc(d.r, 1) + ') : la capitalisation serait plus rentable en moyenne, mais plus risquée.'} ${d.n === 0 ? 'Avec une population active stable, seule la croissance des salaires rémunère les cotisations.' : ''}</p>`));
    if (niv === '2') {
      const k = Nr1 / Na1 / (Nr / Na), a = Math.sqrt(k) - 1;
      const tau2 = tau * (1 + a), tr2 = d.tr / 100 / (1 + a);
      S.push(boite('4. Un effort partagé et la question de la transition',
        `<p>Partager l’effort à parts égales revient à chercher $a$ tel que le taux de cotisation soit multiplié par $1 + a$ et le taux de remplacement divisé par $1 + a$, avec $(1 + a)^{2} = ${texN(k, 4)}$, rapport entre les deux ratios démographiques. On trouve $a = ${texN(100 * a, 2)}\\ \\%$ : le taux de cotisation passe à ${pc(100 * tau2, 2)} et le taux de remplacement à ${pc(100 * tr2, 2)}.</p>`
        + `<p>Passer à la capitalisation ne supprimerait pas la charge des pensions en cours : la génération de la transition devrait à la fois financer les retraités actuels et épargner pour elle-même, et les actifs accumulés devraient être vendus, à la retraite, à des générations moins nombreuses. ${rho < d.r / 100 ? 'Le rendement plus élevé du capital ne compense cette double charge qu’à très long terme.' : 'Comme le rendement implicite de la répartition dépasse ici le taux d’intérêt, la transition serait de surcroît coûteuse en rendement.'}</p>`));
    }
    S.push(plusLoin('<p>Le Conseil d’orientation des retraites chiffre chaque année ces trois leviers pour la France ; la Suède a choisi en 1999 un régime en comptes notionnels doté d’un mécanisme d’équilibrage automatique, qui ajuste les pensions sans décision politique annuelle.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

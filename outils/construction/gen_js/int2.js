/* Générateur int2 : parité des pouvoirs d'achat, Balassa-Samuelson, parité des taux d'intérêt */
const GEN = {
  construire: function (o) {
    const cadre = o.cadre === 'auto' ? pick(['ppa', 'pti']) : o.cadre;
    return cadre === 'ppa' ? this.ppa() : this.pti();
  },

  ppa: function () {
    const a0 = randInt(2010, 2016), a1 = a0 + randInt(8, 10);
    // pays domestique (monnaie : le lev, fictif) face à la zone euro ; e = prix d'un euro en monnaie nationale
    const mn = pick([['la couronne', 'couronnes', 'CR'], ['le florin', 'florins', 'FL'], ['le zloty-or', 'zlotys-or', 'ZO']]);
    let d, ok = false, g = 0;
    while (!ok && g++ < 300) {
      d = {};
      d.e0 = arr(rnd(3, 30), 2);
      d.pi = arr(rnd(2.5, 7), 1);           // inflation annuelle moyenne domestique
      d.pis = arr(rnd(1.2, 2.8), 1);        // inflation annuelle moyenne zone euro
      const n = a1 - a0;
      d.P1 = arr(100 * Math.pow(1 + d.pi / 100, n), 1);
      d.Ps1 = arr(100 * Math.pow(1 + d.pis / 100, n), 1);
      d.ePPA = d.e0 * d.P1 / d.Ps1;
      d.e1 = arr(d.ePPA * rnd(0.78, 1.12), 2);
      d.dq = 100 * (d.e1 * d.Ps1 / d.P1 / d.e0 - 1);   // variation du change réel (hausse = dépréciation réelle)
      d.ecart = 100 * (d.e1 / d.ePPA - 1);
      // panier
      d.pd = arr(rnd(40, 400), 0);          // prix du panier en monnaie nationale
      d.pe = arr(rnd(5, 14), 2);            // prix du panier en euros
      d.ePan = d.pd / d.pe;
      // Balassa-Samuelson
      d.aT = arr(rnd(3.5, 6), 1); d.aN = arr(rnd(0.5, 1.5), 1);
      d.aTs = arr(rnd(1, 2.2), 1); d.aNs = arr(rnd(0.3, 1), 1);
      d.th = randInt(40, 65); d.ths = randInt(55, 70);
      d.bs = d.th / 100 * (d.aT - d.aN) - d.ths / 100 * (d.aTs - d.aNs);
      ok = Math.abs(d.dq) > 4 && Math.abs(d.ecart) > 3 && d.bs > 0.4;
    }
    const n = a1 - a0;
    const contexte = `Un pays d’Europe centrale, dont la monnaie est ${mn[0]} (${mn[2]}), entretient d’étroites relations commerciales avec la zone euro. On note $e$ le prix d’un euro en ${mn[1]} : une hausse de $e$ est une dépréciation de la monnaie nationale. Le taux de change réel est défini par $q = e P^{*}/P$, où $P$ et $P^{*}$ sont les indices des prix à la consommation du pays et de la zone euro.`;
    const tableau = tab(['', String(a0), String(a1)], [
      ['Taux de change nominal $e$ (' + mn[2] + ' pour 1 €)', texWrap(d.e0), texWrap(d.e1)],
      ['Indice des prix du pays $P$', '100', numN(d.P1, 1)],
      ['Indice des prix de la zone euro $P^{*}$', '100', numN(d.Ps1, 1)]
    ], 'Taux de change et prix (base 100 en ' + a0 + ')');
    function texWrap(x) { return numN(x, 2); }
    const info = `En ${a1}, un même panier de biens coûte ${num(d.pd)} ${mn[1]} dans le pays et ${numN(d.pe, 2)} € dans la zone euro. Sur la période, la productivité du travail a progressé en moyenne de ${numN(d.aT, 1)} % par an dans le secteur des biens échangeables du pays et de ${numN(d.aN, 1)} % dans celui des biens non échangeables ; ces taux sont respectivement de ${numN(d.aTs, 1)} % et ${numN(d.aNs, 1)} % dans la zone euro. Les biens non échangeables représentent ${d.th} % de l’indice des prix du pays et ${d.ths} % de celui de la zone euro.`;
    const questions = [
      `Calculer la variation du taux de change réel entre ${a0} et ${a1}. La monnaie nationale s’est-elle appréciée ou dépréciée en termes réels ?`,
      `En supposant que la parité des pouvoirs d’achat relative était vérifiée en ${a0}, calculer le taux de change qu’elle prédit pour ${a1}. De combien la monnaie nationale est-elle surévaluée ou sous-évaluée ?`,
      `Calculer le taux de change de parité absolue impliqué par le prix du panier en ${a1}. Pourquoi les deux mesures diffèrent-elles ?`,
      `On suppose que la loi du prix unique s’applique aux biens échangeables, que le travail est mobile entre les secteurs de chaque pays et que le prix de chaque bien est égal à son coût unitaire en travail. Montrer que le taux de change réel varie, en taux de croissance, de $-[\\theta(a_T - a_N) - \\theta^{*}(a_T^{*} - a_N^{*})]$, puis calculer cette variation annuelle. Comparer avec l’évolution observée.`
    ];
    const s = [];
    const q0 = 1, q1 = d.e1 * d.Ps1 / d.P1 / d.e0;
    s.push(boite('1. Le taux de change réel',
      `<p>Le change réel rapporte le prix des biens de la zone euro, convertis en ${mn[1]}, au prix des biens du pays. Pour mesurer son évolution, on calcule le rapport de ses valeurs aux deux dates, en divisant chaque grandeur par sa valeur de ${a0} ; les indices de prix valant 100 en ${a0}, leurs rapports sont $\\frac{${numN(d.P1, 1)}}{100}$ et $\\frac{${numN(d.Ps1, 1)}}{100}$ :</p>`
      + formule(`\\frac{q_{${a1}}}{q_{${a0}}} = \\frac{e_{${a1}}}{e_{${a0}}}\\times\\frac{P^{*}_{${a1}}/P^{*}_{${a0}}}{P_{${a1}}/P_{${a0}}} = \\frac{${texN(d.e1, 2)}}{${texN(d.e0, 2)}}\\times\\frac{${texN(d.Ps1 / 100, 3)}}{${texN(d.P1 / 100, 3)}} \\approx ${texN(q1, 3)}`)
      + `<p>Le change réel ${d.dq > 0 ? 'augmente' : 'diminue'} de ${numN(Math.abs(d.dq), 1)} % : la monnaie nationale s’est ${d.dq > 0 ? '<b>dépréciée</b> en termes réels, ce qui améliore la compétitivité-prix du pays' : '<b>appréciée</b> en termes réels, ce qui dégrade la compétitivité-prix du pays : ' + (d.e1 > d.e0 ? 'la dépréciation nominale (' + numN(100 * (d.e1 / d.e0 - 1), 1) + ' %) n’a pas compensé l’écart d’inflation' : 'la monnaie s’est même appréciée en termes nominaux, alors que l’inflation du pays dépasse celle de la zone euro')}.</p>`));
    s.push(boite('2. La parité des pouvoirs d’achat relative',
      `<p>La PPA relative stipule que le change compense l’écart d’inflation, c’est-à-dire que le change réel est constant :</p>`
      + formule(`e^{PPA}_{${a1}} = e_{${a0}}\\times\\frac{P_{${a1}}/P_{${a0}}}{P^{*}_{${a1}}/P^{*}_{${a0}}} = ${texN(d.e0, 2)}\\times\\frac{${texN(d.P1 / 100, 3)}}{${texN(d.Ps1 / 100, 3)}} \\approx ${texN(d.ePPA, 2)}`)
      + `<p>Le cours observé, ${numN(d.e1, 2)}, est ${d.ecart > 0 ? 'supérieur' : 'inférieur'} de ${numN(Math.abs(d.ecart), 1)} % au cours de parité : il faut ${d.ecart > 0 ? 'plus' : 'moins'} de ${mn[1]} que la PPA ne le prévoit pour obtenir un euro, si bien que la monnaie nationale est <b>${d.ecart > 0 ? 'sous-évaluée' : 'surévaluée'}</b> : sa valeur en euros, $1/e$, est ${d.ecart > 0 ? 'inférieure' : 'supérieure'} de ${numN(Math.abs(100 * (d.ePPA / d.e1 - 1)), 1)} % à sa valeur de parité. En taux de croissance, l’écart d’inflation annuel est d’environ ${numN(d.pi - d.pis, 1)} point${Math.abs(d.pi - d.pis) >= 2 ? 's' : ''}, ce qui correspond approximativement au rythme de dépréciation compatible avec la PPA.</p>`));
    s.push(boite('3. La parité des pouvoirs d’achat absolue',
      `<p>Le taux de change qui égalise le prix du panier dans les deux zones est :</p>`
      + formule(`e^{abs} = \\frac{${texN(d.pd, 0)}}{${texN(d.pe, 2)}} \\approx ${texN(d.ePan, 2)}\\ \\text{${mn[2]} pour 1 €}`)
      + `<p>À ce cours, la monnaie nationale serait ${d.e1 > d.ePan ? 'sous-évaluée' : 'surévaluée'} de ${numN(Math.abs(100 * (d.ePan / d.e1 - 1)), 1)} % par rapport au cours observé. Les deux mesures diffèrent car la PPA relative suppose seulement la constance du change réel, quel que soit son niveau, alors que la PPA absolue exige l’égalité des niveaux de prix. Or celle-ci n’est pas vérifiée en général : les biens non échangeables (services, logement) sont moins chers dans les pays à revenu plus faible, et la composition des paniers diffère. Comme l’a montré Rogoff, les écarts à la PPA ne se résorbent que lentement, avec une demi-vie de trois à cinq ans.</p>`));
    const bsMot = `<p>Notons $w$ le salaire, commun aux deux secteurs d’un pays par mobilité du travail, et $A_T$, $A_N$ les productivités. Les prix égaux aux coûts unitaires vérifient $P_T = w/A_T$ et $P_N = w/A_N$, d’où $P_N/P_T = A_T/A_N$ : <b>le prix relatif des non-échangeables croît avec l’écart de productivité</b>. Passons aux logarithmes, notés en minuscules : $p_N - p_T = a_T - a_N$. Avec un indice des prix géométrique, $p = (1-\\theta)p_T + \\theta p_N$, que l’on peut écrire $p = p_T + \\theta(p_N - p_T)$, on obtient $p = p_T + \\theta(a_T - a_N)$ ; de même, à l’étranger, $p^{*} = p_T^{*} + \\theta^{*}(a_T^{*} - a_N^{*})$. La loi du prix unique sur les échangeables donne enfin $p_T = e + p_T^{*}$. Dans le change réel $\\ln q = e + p^{*} - p$, remplaçons $p^{*}$ et $p$ par leurs expressions : $\\ln q = e + p_T^{*} - p_T + \\theta^{*}(a_T^{*} - a_N^{*}) - \\theta(a_T - a_N)$. Les trois premiers termes s’annulent par la loi du prix unique, et il reste :</p>`
      + formule(`\\ln q = -\\left[\\theta(a_T - a_N) - \\theta^{*}(a_T^{*} - a_N^{*})\\right]`)
      + `<p>Le taux de croissance de $q$ est la variation de $\\ln q$ ; les parts $\\theta$ et $\\theta^{*}$ étant constantes, il s’obtient en remplaçant les logarithmes des productivités par leurs taux de croissance. Avec les données :</p>`
      + formule(`\\frac{\\dot q}{q} = -\\left[${texN(d.th / 100, 2)}\\times(${texN(d.aT, 1)} - ${texN(d.aN, 1)}) - ${texN(d.ths / 100, 2)}\\times(${texN(d.aTs, 1)} - ${texN(d.aNs, 1)})\\right] \\approx ${texN(-d.bs, 2)}\\ \\%\\ \\text{par an}`)
      + `<p>L’effet Balassa-Samuelson prédit une <b>appréciation réelle</b> d’environ ${numN(d.bs, 2)} % par an, soit ${numN(100 * (Math.pow(1 - d.bs / 100, n) - 1), 1)} % sur ${n} ans, sans perte de compétitivité dans le secteur exposé, puisqu’elle reflète le rattrapage de productivité. L’évolution observée (${sgn(d.dq, 1)} %) ${d.dq < 0 ? 'va dans le même sens' : 'va en sens inverse'} : ${d.dq < 0 ? (Math.abs(d.dq) > Math.abs(100 * (Math.pow(1 - d.bs / 100, n) - 1)) ? 'l’appréciation dépasse ce que justifie la productivité, ce qui peut signaler une perte de compétitivité' : 'l’appréciation reste inférieure à ce que justifie la productivité') : 'la monnaie s’est dépréciée en termes réels malgré le rattrapage, ce qui renforce la compétitivité du pays mais peut refléter des sorties de capitaux ou une politique de change'}. Sous un régime de change fixe, ou dans une union monétaire, la même appréciation réelle passerait par une inflation plus forte que celle de la zone euro, ce qui complique le respect du critère d’inflation de Maastricht par les pays en rattrapage.</p>`;
    s.push(boite('4. L’effet Balassa-Samuelson', bsMot));
    s.push(plusLoin(`<p>L’indice Big Mac de l’hebdomadaire <em>The Economist</em> applique la PPA absolue à un seul bien. Il montre des écarts considérables et durables, fortement corrélés au revenu par habitant, ce qui est conforme à l’effet Balassa-Samuelson : les pays riches ont des niveaux de prix plus élevés. La PPA est donc un point d’ancrage de long terme plutôt qu’une théorie du change à court terme.</p>`));
    return { contexte: contexte, tableau: tableau, info: info, questions: questions, corrige: s.join('') };
  },

  pti: function () {
    let d, ok = false, g = 0;
    while (!ok && g++ < 300) {
      d = {};
      d.S = arr(rnd(1.02, 1.22), 4);                   // dollars pour un euro
      d.ie = arr(rnd(0.5, 3.5), 2); d.iu = arr(d.ie + rnd(0.7, 3.2), 2);
      d.mois = pick([3, 6, 12]);
      const f = d.mois / 12;
      d.Fp = d.S * (1 + d.iu / 100 * f) / (1 + d.ie / 100 * f);
      d.Fq = arr(d.Fp + pick([-1, 1]) * rnd(0.004, 0.015), 4);
      d.N = pick([1, 5, 10, 20]);                       // millions d'euros
      d.S1 = arr(d.S * (1 + rnd(-0.06, 0.06)), 4);
      ok = Math.abs(d.Fq - d.Fp) > 0.003;
    }
    const f = d.mois / 12;
    const contexte = `Un trésorier d’entreprise de la zone euro observe le marché des changes euro-dollar. Le cours au comptant est de ${numN(d.S, 4)} dollars pour un euro. Les taux d’intérêt (annuels, sans risque, proportionnels pour les durées inférieures à un an) sont de ${numN(d.ie, 2)} % sur l’euro et de ${numN(d.iu, 2)} % sur le dollar pour une échéance de ${d.mois} mois. Une banque propose un cours à terme à ${d.mois} mois de ${numN(d.Fq, 4)} dollars pour un euro. On néglige les coûts de transaction.`;
    const questions = [
      `Établir par un raisonnement d’arbitrage la parité des taux d’intérêt couverte, puis calculer le cours à terme théorique. L’euro est-il en report ou en déport ?`,
      `Le cours proposé par la banque permet-il un arbitrage ? Décrire la stratégie et calculer le profit sans risque réalisé sur ${d.N} million${d.N > 1 ? 's' : ''} d’euros.`,
      `Selon la parité des taux d’intérêt non couverte, quel cours au comptant les marchés anticipent-ils dans ${d.mois} mois ?`,
      `Un investisseur emprunte ${d.N} million${d.N > 1 ? 's' : ''} d’euros, les convertit en dollars et les place au taux du dollar sans se couvrir. À l’échéance, le cours au comptant est de ${numN(d.S1, 4)} dollars pour un euro. Calculer son rendement en euros. Qu’enseigne l’énigme de la prime à terme sur ce type de stratégie ?`
    ];
    const fwdBase = `\\frac{1 + i_{\\$}\\,\\tau}{1 + i_{€}\\,\\tau}`;
    const s = [];
    s.push(boite('1. La parité des taux d’intérêt couverte',
      `<p>Un euro placé en euros rapporte $1 + i_{€}\\tau$ euros à l’échéance, avec $\\tau = ${texN(f, 2)}$ an. Converti au comptant, il donne $S$ dollars qui, placés en dollars, rapportent $S(1 + i_{\\$}\\tau)$ dollars, reconvertis sans risque au cours à terme $F$ fixé aujourd’hui : $\\frac{S(1+i_{\\$}\\tau)}{F}$ euros. Deux placements sans risque devant rapporter la même chose, sinon un arbitrage serait possible :</p>`
      + formule(`F = S\\,${fwdBase} = ${texN(d.S, 4)}\\times\\frac{1 + ${texN(d.iu / 100, 4)}\\times ${texN(f, 2)}}{1 + ${texN(d.ie / 100, 4)}\\times ${texN(f, 2)}} \\approx ${texN(d.Fp, 4)}`)
      + `<p>Le cours à terme est ${d.Fp > d.S ? 'supérieur' : 'inférieur'} au comptant : l’euro est en <b>${d.Fp > d.S ? 'report' : 'déport'}</b> face au dollar, car son taux d’intérêt est ${d.ie < d.iu ? 'plus faible' : 'plus élevé'}. La monnaie au taux le plus bas cote avec une prime à terme qui compense exactement l’écart de taux.</p>`));
    const surcote = d.Fq > d.Fp;
    // stratégie : si Fq > Fp, l'euro est trop cher à terme : vendre l'euro à terme est avantageux -> emprunter des dollars, acheter des euros au comptant, placer en euros, vendre les euros à terme.
    let strat, profit;
    if (surcote) {
      // part de N millions d'euros en dollars empruntés : emprunter N*S dollars
      const dette = d.N * d.S * (1 + d.iu / 100 * f);       // dollars à rembourser
      const recette = d.N * (1 + d.ie / 100 * f) * d.Fq;      // dollars obtenus en vendant à terme les euros placés
      profit = (recette - dette) / d.Fq;                      // en euros (à l'échéance)
      strat = `<p>Le cours proposé (${numN(d.Fq, 4)}) est supérieur au cours théorique : l’euro est <b>trop cher à terme</b>. On emprunte ${numN(d.N * d.S, 4)} millions de dollars, que l’on convertit au comptant en ${d.N} million${d.N > 1 ? 's' : ''} d’euros placés au taux de l’euro, et l’on vend à terme les euros obtenus à l’échéance, ${numN(d.N * (1 + d.ie / 100 * f), 4)} millions, au cours de ${numN(d.Fq, 4)}. On obtient ${numN(recette, 4)} millions de dollars, alors qu’il faut rembourser ${numN(dette, 4)} millions. Le profit sans risque vaut ${numN(recette - dette, 4)} millions de dollars, soit environ <b>${numN(1e6 * profit, 0)} euros</b> à l’échéance.</p>`;
    } else {
      const recetteE = d.N * d.S * (1 + d.iu / 100 * f) / d.Fq;   // euros obtenus
      const detteE = d.N * (1 + d.ie / 100 * f);
      profit = recetteE - detteE;
      strat = `<p>Le cours proposé (${numN(d.Fq, 4)}) est inférieur au cours théorique : l’euro est <b>trop bon marché à terme</b>, il faut l’acheter à terme. On emprunte ${d.N} million${d.N > 1 ? 's' : ''} d’euros, convertis au comptant en ${numN(d.N * d.S, 4)} millions de dollars placés au taux du dollar, et l’on achète à terme des euros avec les ${numN(d.N * d.S * (1 + d.iu / 100 * f), 4)} millions de dollars disponibles à l’échéance. On obtient ${numN(recetteE, 4)} millions d’euros pour une dette de ${numN(detteE, 4)} millions : le profit sans risque est d’environ <b>${numN(1e6 * profit, 0)} euros</b>.</p>`;
    }
    s.push(boite('2. L’arbitrage couvert', strat + `<p>Ces arbitrages, réalisés en masse, font converger le cours à terme vers sa valeur théorique : la parité couverte est vérifiée de façon très précise en temps normal. Depuis 2008, des écarts persistants (la « base » des swaps de change) sont toutefois observés, car les contraintes de bilan des banques limitent l’arbitrage.</p>`));
    const Ee = d.Fp;
    s.push(boite('3. La parité des taux d’intérêt non couverte',
      `<p>Si les investisseurs sont neutres au risque, ils exigent le même rendement espéré sur les deux monnaies sans couverture : $1 + i_{€}\\tau = \\frac{S(1+i_{\\$}\\tau)}{E(S_{+})}$. Le cours anticipé est alors égal au cours à terme :</p>`
      + formule(`E(S_{+}) = S\\,${fwdBase} \\approx ${texN(Ee, 4)}`)
      + `<p>Les marchés anticiperaient une ${Ee > d.S ? 'appréciation' : 'dépréciation'} de l’euro de ${numN(Math.abs(100 * (Ee / d.S - 1)), 2)} % sur ${d.mois} mois, qui compense exactement le ${d.ie < d.iu ? 'moindre' : 'meilleur'} rendement de l’euro. En approximation, la variation anticipée du change est égale à l’écart de taux : $\\frac{E(S_{+}) - S}{S} \\approx (i_{\\$} - i_{€})\\tau$.</p>`));
    const dollars = d.N * d.S * (1 + d.iu / 100 * f);
    const euros = dollars / d.S1, cout = d.N * (1 + d.ie / 100 * f);
    const rdt = 100 * (euros / d.N - 1), exc = euros - cout;
    s.push(boite('4. Un portage de devises non couvert',
      `<p>L’investisseur obtient ${numN(d.N * d.S, 4)} millions de dollars, qui valent ${numN(dollars, 4)} millions à l’échéance, soit ${numN(euros, 4)} millions d’euros au cours de ${numN(d.S1, 4)}. Il doit rembourser ${numN(cout, 4)} millions d’euros. Son rendement brut est de ${sgn(rdt, 2)} % sur ${d.mois} mois et son <b>gain net de ${sgn(exc, 4)} million${Math.abs(exc) >= 2 ? 's' : ''} d’euros</b>.</p>`
      + `<p>${exc > 0 ? 'Le pari est gagnant : ' + (d.S1 < Ee ? 'l’euro s’est moins apprécié (ou plus déprécié) que ne le prévoyait la parité non couverte.' : 'l’écart de taux a plus que compensé le mouvement du change.') : 'Le pari est perdant : le mouvement du change a plus qu’effacé l’écart de taux.'} Si la parité non couverte était vérifiée, un tel portage aurait une espérance de gain nulle. Or Fama a montré que les monnaies à taux élevé ont tendance, en moyenne, à ne pas se déprécier autant que l’écart de taux, voire à s’apprécier : c’est l’<b>énigme de la prime à terme</b>. Le portage de devises (<em>carry trade</em>) est donc rentable en moyenne, mais il expose à des pertes brutales lors des épisodes de fuite vers la qualité, quand les monnaies à taux élevé s’effondrent : le gain moyen rémunère un risque de krach.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

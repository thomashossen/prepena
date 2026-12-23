/* Générateur cro15 : résidu de Solow, persistance et substitution intertemporelle du travail */
const GEN = {
  construire: function (o) {
    const P = (x, k) => x < 0 ? '(' + texN(x, k) + ')' : texN(x, k);   // parenthèses autour d'un nombre négatif
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { al: pick([0.3, 0.33, 0.35, 0.4]), gY: pick([-3, -2, -1, 2.5, 3, 3.5, 4]), gK: pick([1, 1.5, 2, 2.5]), gN: pick([-2, -1.5, -1, 0.5, 1, 1.5, 2]), rho: pick([0.8, 0.85, 0.9, 0.95]), ch: pick([1, 1.5, 2]), w: pick([2, 3, 4]), hN: pick([1.4, 1.6, 1.8]), hw: pick([0.5, 0.6, 0.8]) };
      d.gA = d.gY - d.al * d.gK - (1 - d.al) * d.gN;
      ok = d.gY * d.gN > 0 && Math.abs(d.gA) >= 0.3 && d.gA * d.gY > 0;
    }
    const dv = Math.log(0.5) / Math.log(d.rho), fr = [0.2, 2], u = pick([1, 1.5, 2]);
    const contexte = `Un économiste étudie les fluctuations d’une économie dont la production s’écrit $Y_t = A_tK_t^{${texN(d.al, 2)}}N_t^{${texN(1 - d.al, 2)}}$, où $N_t$ est le nombre d’heures travaillées et $A_t$ la productivité globale des facteurs. L’année étudiée, la production varie de ${sgn(d.gY, 1)} %, le capital de ${sgn(d.gK, 1)} % et les heures de ${sgn(d.gN, 1)} %.`;
    const questions = [
      'Calculer le résidu de Solow. Quelle part de la variation de la production explique-t-il ?',
      `La productivité suit $\\ln A_{t+1} = ${texN(d.rho, 2)}\\,\\ln A_t+\\varepsilon_{t+1}$, où $t$ désigne le trimestre. Un choc augmente la productivité de ${pc(d.ch, 1)}. Quel est son effet au bout d’un an, de deux ans et de cinq ans ? Au bout de combien de trimestres est-il réduit de moitié ?`,
      `Un ménage vit deux périodes et choisit ses heures $N_1$ et $N_2$. Son élasticité de Frisch est $\\varphi$, ce qui conduit à $\\frac{N_1}{N_2} = \\left(\\frac{w_1}{w_2}\\right)^{\\varphi}$ lorsque le taux d’intérêt réel compense exactement son impatience. Le salaire augmente de ${pc(d.w, 0)} à la première période seulement. Calculer la hausse relative des heures avec $\\varphi = 0{,}2$ puis $\\varphi = 2$. Que se passe-t-il si la hausse est permanente ?`,
      `Au cours du cycle, les heures fluctuent avec un écart type de ${pc(d.hN, 1)} et le salaire réel de ${pc(d.hw, 1)}. Quelle élasticité faudrait-il pour que le modèle explique l’emploi par la seule substitution intertemporelle ? Est-ce plausible ?`,
      `Une enquête révèle que l’utilisation des équipements et de la main-d’œuvre a ${d.gY > 0 ? 'augmenté' : 'diminué'} de ${pc(u, 1)} cette année-là. Comment faut-il corriger le résidu ? Que devient l’interprétation du cycle ?`
    ];
    const s = [];
    s.push(boite('1. Le résidu de Solow',
      `<p>En passant aux logarithmes puis aux variations, la croissance de la production est la somme de celles de la productivité et des facteurs, pondérées par leur part dans le revenu. La productivité, qui ne s’observe pas, s’obtient par différence :</p>`
      + formule(`\\frac{\\Delta A}{A} \\approx ${texN(d.gY, 1)}-${texN(d.al, 2)}\\times ${texN(d.gK, 1)}-${texN(1 - d.al, 2)}\\times ${P(d.gN, 1)} = ${texN(d.gA, 2)}\\ \\%`)
      + `<p>Le résidu représente ${pc(100 * d.gA / d.gY, 0)} de la variation de la production. Pour les théoriciens des cycles réels, il mesure des chocs technologiques, qui seraient donc la première cause des fluctuations.</p>`));
    const p = k => d.ch * Math.pow(d.rho, k);
    s.push(boite('2. La persistance du choc',
      `<p>En l’absence de nouveau choc, l’effet est multiplié par ${numN(d.rho, 2)} chaque trimestre : il vaut $${texN(d.ch, 1)}\\times ${texN(d.rho, 2)}^{k}$ après $k$ trimestres, soit ${pc(p(4), 2)} au bout d’un an, ${pc(p(8), 2)} au bout de deux ans et ${pc(p(20), 2)} au bout de cinq ans. Il est réduit de moitié lorsque :</p>`
      + formule(`${texN(d.rho, 2)}^{k} = \\frac{1}{2} \\iff k = \\frac{\\ln 0{,}5}{\\ln ${texN(d.rho, 2)}} \\approx ${texN(dv, 1)}`)
      + `<p>trimestres. Plus $\\rho$ est proche de 1, plus un choc bref a des effets durables : c’est ce qui permet au modèle de produire des récessions et des expansions de plusieurs trimestres à partir de chocs aléatoires.</p>`));
    const h = f => 100 * (Math.pow(1 + d.w / 100, f) - 1);
    s.push(boite('3. Travailler quand le salaire est élevé',
      `<p>Le ménage déplace ses heures vers la période où elles sont le mieux payées. Le rapport des salaires étant de ${numN(1 + d.w / 100, 2)}, celui des heures vaut $${texN(1 + d.w / 100, 2)}^{0{,}2}\\approx ${texN(1 + h(0.2) / 100, 4)}$ avec la faible élasticité, soit ${pc(h(0.2), 1)} de plus à la première période, et $${texN(1 + d.w / 100, 2)}^{2}\\approx ${texN(1 + h(2) / 100, 4)}$ avec la forte, soit ${pc(h(2), 1)}.</p>`
      + `<p>Si la hausse est permanente, $\\frac{w_1}{w_2} = 1$ et le rapport des heures ne change pas : il n’y a plus de raison de travailler maintenant plutôt que plus tard. Ce mécanisme ne joue donc que pour des variations temporaires du salaire.</p>`));
    s.push(boite('4. Une élasticité peu plausible',
      `<p>Il faudrait que les heures réagissent à chaque point de salaire de :</p>`
      + formule(`\\varphi = \\frac{${texN(d.hN, 1)}}{${texN(d.hw, 1)}} \\approx ${texN(d.hN / d.hw, 1)}`)
      + `<p>Or les estimations sur données individuelles sont comprises entre 0,1 et 0,5 : le mécanisme expliquerait au mieux ${pc(100 * 0.5 * d.hw / d.hN, 0)} des fluctuations des heures. Hansen (1985) a proposé une solution : si l’on ne peut travailler qu’à temps plein ou pas du tout, l’emploi total réagit beaucoup plus que les heures de chacun. Mais le chômage des récessions reste alors interprété comme un choix, ce que contestent les keynésiens.</p>`));
    const corr = d.gA - (d.gY > 0 ? u : -u);
    s.push(boite('5. Un résidu mal mesuré',
      `<p>Des machines et des salariés plus ou moins occupés produisent plus ou moins sans que leur quantité mesurée change. Si le taux d’utilisation des deux facteurs varie de ${sgn(d.gY > 0 ? u : -u, 1)} %, la production varie d’autant à technologie constante, puisque les exposants ont pour somme 1. Le progrès technique proprement dit vaut donc $${texN(d.gA, 2)}-${P(d.gY > 0 ? u : -u, 1)} = ${texN(corr, 2)}\\ \\%$.</p>`
      + `<p>${corr * d.gY <= 0.05 ? 'Il n’y a plus de choc technologique dans le sens du cycle : la variation du résidu est une conséquence des fluctuations de la demande, et non leur cause.' : 'Le choc technologique subsiste, mais il est bien plus faible que le résidu brut : une partie de celui-ci est une conséquence du cycle, et non sa cause.'} C’est la critique adressée aux cycles réels par Hall (1988), puis par Basu, Fernald et Kimball (2006).</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

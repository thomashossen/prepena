/* Générateur cro6 : dynamique de la dette publique, solde stabilisant et ajustement (section 5.4.4.3) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, k = 0;
    while (!ok && k++ < 20000) {
      d = { d0: pick([80, 90, 100, 110, 115, 120]), r: pick([1.5, 2, 2.5, 3, 3.5, 4]), g: pick([2, 2.5, 3, 3.5, 4]), s: pick([-3, -2.5, -2, -1.5, -1, -0.5]),
        seuil: 0, dlt: pick([0.3, 0.5]), b: pick([2, 2.5, 3]) };
      if (Math.abs(d.r - d.g) < 0.2) continue;
      d.seuil = d.d0 + (d.r > d.g || d.s < 0 ? 10 : -10);
      ok = true;
    }
    const r = d.r / 100, g = d.g / 100, s = d.s / 100, d0 = d.d0 / 100, q = (1 + r) / (1 + g);
    const pays = pick(['Un pays de la zone euro', 'Un État européen', 'Une économie avancée']);
    const contexte = `${pays} a une dette publique de ${pc(d.d0, 0)} du PIB. Le taux d’intérêt apparent de sa dette est de ${pc(d.r, 1)}, la croissance du PIB nominal de ${pc(d.g, 1)} par an, et son solde primaire, c’est-à-dire hors charge d’intérêts, est un déficit de ${pc(-d.s, 1)} du PIB.`;
    const questions = [
      'Écrire la relation qui lie le ratio de dette d’une année à celui de l’année précédente, puis calculer le ratio dans un an et dans cinq ans si les paramètres restent constants.',
      'Quel solde primaire stabiliserait le ratio à son niveau actuel ? Quel effort cela représente-t-il ?',
      `Vers quoi tend le ratio à long terme si le solde primaire reste inchangé ? Combien d’années faut-il pour qu’il franchisse ${pc(d.seuil, 0)} du PIB ?`
    ];
    if (niv === '2') questions.push(`Le gouvernement améliore le solde primaire de ${numN(d.dlt, 1)} point de PIB par an jusqu’à atteindre le solde stabilisant. Calculer le nombre d’années nécessaires et le ratio de dette atteint. Que deviendrait à long terme le ratio si le déficit public total, intérêts compris, était maintenu à ${pc(d.b, 1)} du PIB ?`);
    const S = [];
    const traj = [d0]; for (let t = 1; t <= 300; t++) traj.push(q * traj[t - 1] - s);
    S.push(boite('1. La dynamique du ratio',
      `<p>Raisonnons d’abord en euros. D’une année à l’autre, la dette $D$ augmente des intérêts, $rD_t$, et diminue du solde primaire $S_{t+1}$ (elle augmente donc en cas de déficit primaire) : $D_{t+1}=(1+r)\\,D_t-S_{t+1}$. Pour passer au ratio, divisons par le PIB de l’année suivante, $Y_{t+1}=(1+g)\\,Y_t$ : le premier terme devient $\\frac{(1+r)D_t}{(1+g)Y_t}=\\frac{1+r}{1+g}\\,d_t$, et le second le solde primaire rapporté au PIB. Le solde étant ici un déficit de ${pc(-d.s, 1)}, retrancher $s$ revient à ajouter ${numN(-d.s, 1)} point :</p>`
      + formule(`d_{t+1} = \\frac{1 + r}{1 + g}\\,d_{t} - s_{t+1} = \\frac{${texN(1 + r, 3)}}{${texN(1 + g, 3)}}\\,d_{t} + ${texN(-d.s, 1)}\\ \\%`)
      + `<p>Le coefficient vaut $q = ${texN(q, 5)}$. Dans un an, $d_{1} = ${texN(q, 5)}\\times ${texN(d.d0, 0)} + ${texN(-d.s, 1)} = ${texN(100 * traj[1], 2)}\\ \\%$ ; en itérant, le ratio atteint ${pc(100 * traj[5], 2)} dans cinq ans. L’écart $r - g$ ${r > g ? 'positif ajoute un effet « boule de neige » au déficit primaire' : 'négatif atténue l’effet du déficit primaire'}.</p>`));
    const sstar = (r - g) / (1 + g) * d0;
    S.push(boite('2. Le solde primaire stabilisant',
      `<p>Le ratio est stable si $d_{t+1} = d_{t} = d$. En reportant dans la relation de la question 1, il vient $d=\\frac{1+r}{1+g}\\,d-s$, c’est-à-dire $s=d\\left(\\frac{1+r}{1+g}-1\\right)$, et comme $\\frac{1+r}{1+g}-1=\\frac{r-g}{1+g}$ :</p>`
      + formule(`s^{*} = \\frac{r - g}{1 + g}\\,d = \\frac{${texN(d.r - d.g, 1)}}{${texN(1 + g, 3)}}\\times ${texN(d0, 2)} = ${texN(100 * sstar, 2)}\\ \\%\\ \\text{du PIB}`)
      + `<p>${sstar > 0 ? 'Il faut un excédent primaire' : 'Un déficit primaire'} de ${pc(Math.abs(100 * sstar), 2)} du PIB ${sstar > 0 ? 'pour stabiliser la dette' : 'suffit à la stabiliser'}, contre un déficit actuel de ${pc(-d.s, 1)} : l’effort à fournir est de ${numN(100 * sstar - d.s, 2)} point${100 * sstar - d.s >= 2 ? 's' : ''} de PIB.</p>`
      + methode('<p>Le solde stabilisant est proportionnel à la dette et à l’écart entre le taux d’intérêt et la croissance : plus la dette est élevée, plus une remontée des taux alourdit l’effort nécessaire.</p>')));
    const fix = (1 + g) * s / (r - g);
    let an = null; for (let t = 1; t <= 300; t++) { if ((d.seuil > d.d0 && 100 * traj[t] >= d.seuil) || (d.seuil < d.d0 && 100 * traj[t] <= d.seuil)) { an = t; break; } }
    S.push(boite('3. Le long terme',
      `<p>Avec un solde constant, la suite $(d_t)$ vérifie $d_{t+1}=q\\,d_t-s$. Son point fixe, valeur que la suite garde si elle l’atteint, vérifie $\\bar{d} = q\\bar{d} - s$, soit $\\bar{d}(q-1)=s$ et, comme $q-1=\\frac{r-g}{1+g}$, $\\bar{d} = \\frac{(1 + g)\\,s}{r - g} = ${texN(100 * fix, 1)}\\ \\%$. En retranchant l’égalité du point fixe de la relation de récurrence, on obtient $d_{t+1}-\\bar d=q\\,(d_t-\\bar d)$ : l’écart au point fixe est multiplié chaque année par $q$. ${r < g ? 'Comme $r < g$, $q < 1$ : le ratio converge vers ' + pc(100 * fix, 1) + ' du PIB, quel que soit son niveau de départ ; un déficit primaire durable ne provoque pas l’explosion de la dette, mais fixe le niveau vers lequel elle tend.' : 'Comme $r > g$, $q > 1$ : le ratio s’éloigne indéfiniment du point fixe, ici négatif et sans signification économique ; avec un déficit primaire, la dette croît sans limite.'}</p>`
      + `<p>${an ? 'Le ratio franchit ' + pc(d.seuil, 0) + ' du PIB au bout de ' + an + ' an' + (an > 1 ? 's' : '') + '.' : 'Le ratio ne franchit jamais ' + pc(d.seuil, 0) + ' du PIB, puisqu’il tend vers ' + pc(100 * fix, 1) + '.'}</p>`));
    if (niv === '2') {
      let x = d0, sp = s, n = 0;
      const sCible = sstar;
      while (sp < sCible - 1e-12 && n < 100) { n++; sp = Math.min(sCible, sp + d.dlt / 100); x = q * x - sp; }
      const sstarFin = (r - g) / (1 + g) * x, bt = d.b / 100, domar = bt * (1 + g) / g;
      S.push(boite('4. Un ajustement progressif et la limite de Domar',
        (n === 0 ? `<p>Le solde primaire actuel est déjà au moins égal au solde stabilisant (${pc(100 * sCible, 2)}) : sans effort supplémentaire, le ratio de dette ne progresse pas.</p>` : `<p>En améliorant le solde primaire de ${numN(d.dlt, 1)} point par an, on atteint le solde stabilisant initial (${pc(100 * sCible, 2)}) au bout de ${n} an${n > 1 ? 's' : ''} ; la dette a entre-temps atteint ${pc(100 * x, 1)} du PIB, si bien que le solde qui la stabilise désormais vaut ${pc(100 * sstarFin, 2)} : ${Math.abs(sstarFin - sCible) < 1e-9 ? 'il n’a pas changé' : (sstarFin > sCible ? 'il a augmenté, car l’ajustement progressif laisse la dette croître pendant qu’il se déroule' : 'il a diminué, car la dette a reculé pendant l’ajustement')}.</p>`)
        + `<p>Si le déficit total, intérêts compris, est maintenu à $b = ${texN(d.b, 1)}\\ \\%$ du PIB, la dette en euros croît chaque année de ce déficit, et en rapportant au PIB de l’année suivante, $d_{t+1} = \\frac{d_{t}}{1 + g} + b$. Le coefficient $\\frac{1}{1+g}$ étant inférieur à 1, la suite converge vers son point fixe, qui vérifie $d^\\infty=\\frac{d^\\infty}{1+g}+b$, soit $d^\\infty\\,\\frac{g}{1+g}=b$. C’est la limite établie par Domar (1944) :</p>`
        + formule(`d^{\\infty} = \\frac{(1 + g)\\,b}{g} = \\frac{${texN(1 + g, 3)}\\times ${texN(d.b, 1)}}{${texN(d.g, 1)}} \\approx ${texN(100 * domar, 0)}\\ \\%`)
        + `<p>Le ratio ne dépend alors que du déficit total et de la croissance nominale : avec une croissance nominale plus faible, le même déficit conduit à une dette plus élevée.</p>`));
    }
    S.push(plusLoin('<p>Blanchard (2019) a soutenu que, tant que le taux d’intérêt reste inférieur à la croissance, une dette publique plus élevée n’a pas de coût budgétaire ; la remontée des taux depuis 2022 a réduit l’écart entre $r$ et $g$, ce qui rend la trajectoire des finances publiques plus sensible au solde primaire.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur com13 : une guerre tarifaire (dilemme du prisonnier, jeu répété et stratégie de déclenchement) */
const GEN = {
  construire: function (o) {
    let d, ok = false, k = 0;
    while (!ok && k++ < 2000) {
      d = { g: randInt(1, 4), c: randInt(1, 4), l: randInt(2, 6) };
      ok = d.l > d.c;
    }
    const seuil = d.g / (d.g + d.c);
    const delta = pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]);
    const coop = delta >= seuil - 1e-12;
    const contexte = `Deux grands pays, $A$ et $B$, peuvent chacun pratiquer le libre-échange ou imposer leur droit de douane optimal. Les gains de bien-être, en points de PIB par rapport au libre-échange réciproque, sont les suivants : si les deux pratiquent le libre-échange, $(0\\,;\\,0)$ ; si $A$ impose un droit et $B$ non, $(+${d.g}\\,;\\,-${d.l})$ ; si $B$ impose un droit et $A$ non, $(-${d.l}\\,;\\,+${d.g})$ ; si les deux imposent un droit, $(-${d.c}\\,;\\,-${d.c})$.`;
    const questions = [
      'Déterminer l’équilibre de Nash du jeu en un coup. Est-il efficace ?',
      'Comment un accord commercial assorti d’un mécanisme de règlement des différends peut-il modifier le jeu ?',
      `Le jeu est répété indéfiniment, chaque pays actualisant les gains futurs avec le facteur $\\delta$. Les pays suivent une stratégie de déclenchement : libre-échange tant que l’autre le pratique, droit de douane pour toujours sinon. À quelle condition le libre-échange est-il un équilibre ? Conclure pour $\\delta = ${texN(delta, 1)}$.`
    ];
    const S = [];
    S.push(boite('1. Le jeu en un coup',
      `<p>Cherchons la meilleure réponse de $A$ à chacune des stratégies de $B$. Si $B$ pratique le libre-échange, $A$ gagne 0 en pratiquant aussi le libre-échange et $${d.g}$ en imposant un droit : il préfère imposer un droit, car $${d.g} > 0$. Si $B$ impose un droit, $A$ perd ${d.l} en restant au libre-échange et ${d.c} en imposant aussi un droit : il préfère encore imposer un droit, car $-${d.c} > -${d.l}$. Le jeu étant symétrique, le raisonnement vaut aussi pour $B$. Imposer un droit est une <b>stratégie dominante</b> pour chaque pays : l’équilibre est la guerre tarifaire $(-${d.c}\\,;\\,-${d.c})$, moins favorable aux deux pays que le libre-échange réciproque. C’est un dilemme du prisonnier : l’équilibre n’est pas efficace au sens de Pareto. Le droit optimal améliore les termes de l’échange du pays qui l’impose aux dépens de son partenaire ; quand les deux le font, les gains de termes de l’échange s’annulent et seules restent les distorsions.</p>`));
    S.push(boite('2. Le rôle d’un accord',
      `<p>L’accord engage les deux pays à pratiquer le libre-échange et autorise des représailles en cas de violation, après constat d’un organe de règlement des différends : la défection devient coûteuse. Si le pays qui impose un droit s’expose à des représailles qui ramènent son gain à $-${d.c}$, il n’a plus intérêt à dévier. C’est l’analyse de Bagwell et Staiger (1999) : les accords commerciaux servent d’abord à neutraliser l’externalité de termes de l’échange que chaque pays impose à l’autre par ses droits de douane.</p>`));
    S.push(boite('3. La coopération dans le jeu répété',
      `<p>En déviant, un pays gagne ${d.g} une fois, puis $-${d.c}$ à chaque période suivante, puisque l’autre impose son droit pour toujours ; en coopérant, il gagne 0 à chaque période. La coopération est un équilibre si la valeur actualisée de la déviation ne dépasse pas celle de la coopération :</p>`
      + formule(`0 \\geq ${d.g} + \\frac{\\delta}{1-\\delta}\\times(-${d.c})`)
      + `<p>Le terme $\\frac{\\delta}{1-\\delta}$ est la valeur actualisée d’une perte de 1 subie à chaque période à partir de la suivante : $\\delta + \\delta^{2} + \\delta^{3} + \\cdots = \\frac{\\delta}{1-\\delta}$. Pour isoler $\\delta$, multiplions l’inégalité par $1 - \\delta$, qui est positif : $0 \\geq ${d.g}(1 - \\delta) - ${d.c}\\,\\delta$, soit $(${d.g} + ${d.c})\\,\\delta \\geq ${d.g}$ :</p>`
      + formule(`\\delta \\geq \\frac{${d.g}}{${d.g} + ${d.c}} = ${texN(seuil, 3)}`)
      + `<p>${coop ? `Avec $\\delta = ${texN(delta, 1)} \\geq ${texN(seuil, 3)}$, <b>le libre-échange est un équilibre</b> : la menace de représailles durables suffit à dissuader la déviation.` : `Avec $\\delta = ${texN(delta, 1)} < ${texN(seuil, 3)}$, <b>le libre-échange n’est pas un équilibre</b> : les pays accordent trop peu d’importance à l’avenir pour que la menace de représailles les dissuade.`} Le seuil est d’autant plus bas que le gain immédiat de la déviation (${d.g}) est faible et que la guerre tarifaire est coûteuse (${d.c}). La répétition des relations commerciales et la menace de représailles permettent ainsi de soutenir le libre-échange sans autorité supranationale.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

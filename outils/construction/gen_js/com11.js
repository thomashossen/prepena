/* Générateur com11 : politique commerciale stratégique (jeu de Brander et Spencer à la Krugman) */
const GEN = {
  construire: function (o) {
    const cas = o.cas === 'auto' ? pick(['suffisante', 'insuffisante']) : (o.cas || 'suffisante');
    const L = randInt(3, 12), W = randInt(5, 15) * 10;
    const s = cas === 'suffisante' ? randInt(L + 1, 2 * L + 5) : randInt(1, L - 1);
    const prod = pick([['un nouvel avion de ligne', 'deux constructeurs aéronautiques'], ['un lanceur spatial réutilisable', 'deux industriels du spatial'], ['un train à grande vitesse de nouvelle génération', 'deux constructeurs ferroviaires']]);
    const contexte = `Pour produire ${prod[0]}, ${prod[1]}, l’un européen ($E$) et l’autre américain ($A$), doivent engager des coûts fixes que le marché mondial ne permet de couvrir que pour un seul d’entre eux. Les profits, en milliards de dollars, sont les suivants : si les deux produisent, chacun perd ${L} ; si un seul produit, il gagne ${W} et l’autre 0 ; si aucun ne produit, les deux gagnent 0. Les deux entreprises décident simultanément.`;
    const tableau = tab(['', '$A$ produit', '$A$ ne produit pas'], [['$E$ produit', `$(-${L}\\,;\\,-${L})$`, `$(${W}\\,;\\,0)$`], ['$E$ ne produit pas', `$(0\\,;\\,${W})$`, '$(0\\,;\\,0)$']], 'Profits ($E$ ; $A$)');
    const questions = [
      'Déterminer les équilibres de Nash en stratégies pures du jeu simultané.',
      `Les gouvernements européens accordent au constructeur européen une subvention de ${s} s’il produit. Écrire le nouveau tableau des gains et déterminer le ou les équilibres.`,
      'Calculer le gain de bien-être pour l’Europe (profit de l’entreprise diminué de la subvention versée), puis discuter ce qui se passe si le gouvernement américain réplique par une subvention identique.'
    ];
    const S = [];
    S.push(boite('1. Le jeu sans subvention',
      `<p>Si $A$ produit, la meilleure réponse de $E$ est de ne pas produire ($0 > -${L}$) ; si $A$ ne produit pas, c’est de produire ($${W} > 0$). Le jeu est symétrique : il existe <b>deux équilibres de Nash</b> en stratégies pures, « $E$ produit et $A$ ne produit pas » et l’inverse. Aucune entreprise n’a de stratégie dominante, et l’issue dépend de celle qui parvient à s’engager la première : c’est un jeu de coordination à intérêts opposés, de type « chicken ».</p>`));
    let t2;
    const tab2 = tab(['', '$A$ produit', '$A$ ne produit pas'], [['$E$ produit', `$(${s - L}\\,;\\,-${L})$`, `$(${W + s}\\,;\\,0)$`], ['$E$ ne produit pas', `$(0\\,;\\,${W})$`, '$(0\\,;\\,0)$']], 'Profits avec la subvention européenne');
    if (cas === 'suffisante') t2 = tab2 + `<p>Avec la subvention, $E$ gagne $${s - L} > 0$ s’il produit en même temps que $A$, et $${W + s}$ s’il produit seul : <b>produire devient une stratégie dominante</b> pour $E$, puisque la subvention, $${s}$, dépasse la perte $${L}$ subie en cas de concurrence. Sachant que $E$ produira, $A$ préfère ne pas produire ($0 > -${L}$). L’équilibre est unique : $E$ produit, $A$ ne produit pas.</p>`;
    else t2 = tab2 + `<p>Avec la subvention, $E$ gagne encore $${s - L} < 0$ s’il produit en même temps que $A$ : la subvention, $${s}$, est inférieure à la perte $${L}$ subie en cas de concurrence, et produire n’est pas une stratégie dominante. Les deux équilibres de Nash subsistent : la subvention est <b>insuffisante</b> pour rendre crédible l’engagement de $E$. Il faudrait une subvention strictement supérieure à ${L} pour dissuader $A$.</p>`;
    S.push(boite('2. L’effet de la subvention', t2));
    let t3;
    if (cas === 'suffisante') t3 = `<p>Le profit européen atteint ${W + s}, pour un coût budgétaire de ${s} : le gain net pour l’Europe est de ${W}, alors que la subvention n’a coûté que ${s} (et n’a même pas besoin d’être versée si $A$ renonce avant que $E$ produise : seul compte l’engagement). C’est l’argument de Brander et Spencer (1985) : la subvention transfère la rente d’oligopole vers l’entreprise nationale. Si les États-Unis répliquent par une subvention identique, produire devient une stratégie dominante pour les deux entreprises ; chacune gagne $${s - L}$, et chaque pays dépense ${s} pour un profit de ${s - L} : son bien-être, ${s - L} - ${s} = ${-L}, est inférieur à ce qu’il obtenait lorsque l’autre produisait seul (0). La guerre des subventions est un dilemme du prisonnier, dont les gagnants sont les clients des deux constructeurs, qui bénéficient de prix plus bas.</p>`;
    else t3 = `<p>Le gain dépend de l’équilibre qui se réalise. Si $E$ produit seul, son profit atteint ${W + s} et le bien-être européen ${W} ; si c’est $A$, l’Europe ne gagne rien et ne verse rien ; si les deux produisent par erreur de coordination, l’Europe perd $${s - L} - ${s} = ${-L}$. La subvention n’a pas modifié la structure du jeu. Si les États-Unis répliquent par une subvention identique, le jeu reste symétrique, avec deux équilibres ; les subventions ne sont versées qu’à l’entreprise qui produit. La leçon générale demeure : l’efficacité d’une politique commerciale stratégique dépend d’informations précises sur les coûts et la demande, et elle appelle des représailles, comme l’a montré le différend entre Airbus et Boeing à l’OMC.</p>`;
    S.push(boite('3. Bien-être et représailles', t3));
    S.push(plusLoin(`<p>Eaton et Grossman (1986) ont montré que le signe de l’intervention optimale dépend de la nature de la concurrence : avec une concurrence en prix (Bertrand), c’est une taxe sur les exportations, et non une subvention, qui accroît le bien-être national. L’argument stratégique est donc fragile, puisqu’il suppose que l’État connaisse la forme de la concurrence.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

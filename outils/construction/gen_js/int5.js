/* Générateur int5 : crise de change de première génération (Krugman, 1979 ; Flood et Garber, 1984) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 1000) {
      d = {};
      d.beta = pick([1, 2, 4, 5]); d.alpha = pick([2, 3, 4, 5, 6, 8, 10]);
      d.mu = pick([2, 4, 5, 8, 10]); d.Sb = pick([10, 20, 25, 40, 50, 100]);
      d.n = randInt(8, 30); d.R0 = d.mu * d.n;
      d.D0 = d.beta * d.Sb - d.R0;
      d.T = d.R0 / d.mu - d.alpha / d.beta;
      d.perte = d.alpha * d.mu / d.beta;
      d.ligne = pick([1, 2, 3, 4]) * d.mu;
      ok = d.D0 > 0 && d.T > 2 && Number.isInteger(d.T * 4) && d.perte < d.R0 / 2;
    }
    const devise = pick([['le peso', 'pesos'], ['le real', 'reals'], ['la roupie', 'roupies'], ['le baht', 'bahts']]);
    const contexte = `Une petite économie maintient une parité fixe de ${d.Sb} ${devise[1]} pour un dollar. La masse monétaire $M_t$ est la somme du crédit intérieur $D_t$ et des réserves de change $R_t$, évaluées en monnaie nationale. Pour financer un déficit budgétaire persistant, la banque centrale accroît le crédit intérieur de ${d.mu} milliards par mois : $D_t = ${d.D0} + ${d.mu}\\,t$, $t$ étant mesuré en mois. La demande de monnaie s’écrit $M_t = ${d.beta}\\,S_t - ${d.alpha}\\,\\dot S_t$, où $S_t$ est le taux de change (prix du dollar en monnaie nationale) et $\\dot S_t$ sa variation par mois. La banque centrale défend la parité tant qu’elle dispose de réserves, puis laisse flotter la monnaie. Les agents ont des anticipations parfaites.`;
    const questions = [
      'Calculer les réserves initiales et leur évolution tant que la parité est défendue. À quelle date seraient-elles épuisées en l’absence de spéculation ?',
      'Déterminer le « change fictif » $\\tilde S_t$, c’est-à-dire le change de flottement qui prévaudrait si les réserves étaient épuisées, en le cherchant sous la forme $\\tilde S_t = \\lambda_0 + \\lambda_1 D_t$.',
      'Expliquer pourquoi l’attaque spéculative se produit quand $\\tilde S_t = \\bar S$. En déduire sa date et le montant des réserves perdues au moment de l’attaque.',
      `Le gouvernement obtient du FMI une ligne de crédit de ${d.ligne} milliards, qui s’ajoute aux réserves. De combien la crise est-elle retardée ? Quelle est la seule politique qui permette d’éviter la crise ?`
    ];
    const S = [];
    S.push(boite('1. L’évolution des réserves',
      `<p>En change fixe, $\\dot S = 0$ et la masse monétaire est égale à la demande, $M = ${d.beta}\\times ${d.Sb} = ${d.beta * d.Sb}$. Les réserves initiales valent donc $R_0 = ${d.beta * d.Sb} - ${d.D0} = ${d.R0}$ milliards. Chaque création de crédit doit être compensée par une vente de devises, sinon la monnaie excédentaire ferait pression sur le change :</p>`
      + formule(`R_t = ${d.R0} - ${d.mu}\\,t`)
      + `<p>Sans spéculation, les réserves seraient épuisées au bout de $\\frac{${d.R0}}{${d.mu}} = ${d.n}$ mois.</p>`));
    const l0 = d.alpha * d.mu / (d.beta * d.beta);
    S.push(boite('2. Le change fictif',
      `<p>Après épuisement des réserves, $M_t = D_t$ et le change flotte. En reportant $\\tilde S_t = \\lambda_0 + \\lambda_1 D_t$, avec $\\dot{\\tilde S}_t = \\lambda_1 \\mu$, dans l’équilibre monétaire :</p>`
      + formule(`D_t = ${d.beta}(\\lambda_0 + \\lambda_1 D_t) - ${d.alpha}\\,\\lambda_1\\times ${d.mu}`)
      + `<p>Cette égalité doit être vérifiée à chaque date, quelle que soit la valeur de $D_t$ : les coefficients de $D_t$ doivent être égaux des deux côtés, de même que les termes constants. L’identification des coefficients donne ainsi $1 = ${d.beta}\\,\\lambda_1$, soit $\\lambda_1 = \\frac{1}{${d.beta}}$ et $${d.beta}\\lambda_0 = ${d.alpha}\\times ${d.mu}\\,\\lambda_1$, soit $\\lambda_0 = \\frac{\\alpha\\mu}{\\beta^2} = ${texN(l0, 3)}$ :</p>`
      + formule(`\\tilde S_t = ${texN(l0, 3)} + \\frac{${d.D0} + ${d.mu}\\,t}{${d.beta}} = ${texN(l0 + d.D0 / d.beta, 3)} + ${texN(d.mu / d.beta, 3)}\\,t`)
      + `<p>Le change fictif croît de ${numN(d.mu / d.beta, 3)} ${devise[1]} par mois : la monnaie se déprécierait au rythme de la création de crédit. Il est initialement inférieur à la parité (${numN(l0 + d.D0 / d.beta, 2)} &lt; ${d.Sb}).</p>`));
    S.push(boite('3. La date de l’attaque',
      `<p>Tant que $\\tilde S_t \\lt \\bar S$, une attaque qui épuiserait les réserves ferait apprécier la monnaie après l’abandon de la parité : les spéculateurs, qui auraient acheté les dollars au prix $\\bar S$, subiraient une perte. Si l’on attendait que $\\tilde S_t \\gt \\bar S$, il serait profitable d’attaquer juste avant, puisque les dollars achetés à $\\bar S$ vaudraient aussitôt $\\tilde S_t$. La concurrence entre spéculateurs, qui anticipent parfaitement, fixe donc l’attaque à la date où $\\tilde S_T = \\bar S$, sans saut du change :</p>`
      + formule(`${texN(l0 + d.D0 / d.beta, 3)} + ${texN(d.mu / d.beta, 3)}\\,T = ${d.Sb}`)
      + `<p>Pour obtenir une formule générale, écrivons cette condition avec les paramètres : $\\frac{\\alpha\\mu}{\\beta^{2}} + \\frac{D_0 + \\mu T}{\\beta} = \\bar S$. En multipliant par $\\beta$, il vient $\\frac{\\alpha\\mu}{\\beta} + D_0 + \\mu T = \\beta\\bar S$, soit $\\mu T = (\\beta\\bar S - D_0) - \\frac{\\alpha\\mu}{\\beta}$. Or $\\beta\\bar S - D_0$ est le montant initial des réserves, $R_0$. En divisant par $\\mu$ :</p>`
      + formule(`T = \\frac{R_0}{\\mu} - \\frac{\\alpha}{\\beta} = ${d.n} - ${texN(d.alpha / d.beta, 2)} = ${texN(d.T, 2)}\\ \\text{mois}`)
      + `<p>L’attaque survient ${numN(d.alpha / d.beta, 2)} mois avant la date d’épuisement naturel. À cette date, les réserves ne valent plus que $R_T = ${d.R0} - ${d.mu}\\times ${texN(d.T, 2)} = ${texN(d.perte, 2)}$ milliards : elles disparaissent d’un coup. En effet, le taux de dépréciation passe de 0 à $\\frac{\\mu}{\\beta} = ${texN(d.mu / d.beta, 3)}$ par mois, ce qui réduit la demande de monnaie de $\\alpha\\frac{\\mu}{\\beta} = ${texN(d.perte, 2)}$ : les agents échangent cette monnaie contre les dernières réserves.</p>`));
    const T2 = d.T + d.ligne / d.mu;
    S.push(boite('4. Retarder ou éviter la crise',
      `<p>La ligne de crédit porte les réserves disponibles à $${d.R0 + d.ligne}$ et la date de l’attaque à $T' = \\frac{${d.R0 + d.ligne}}{${d.mu}} - ${texN(d.alpha / d.beta, 2)} = ${texN(T2, 2)}$ mois : la crise n’est retardée que de $\\frac{${d.ligne}}{${d.mu}} = ${texN(d.ligne / d.mu, 2)}$ mois. Tant que le crédit intérieur croît, la parité est condamnée, et les réserves supplémentaires ne font qu’en différer l’abandon.</p>`
      + `<p>La seule politique qui évite la crise est l’arrêt de la création monétaire, c’est-à-dire le financement du déficit par l’impôt ou par l’emprunt, ou la réduction du déficit : avec $\\mu = 0$, les réserves restent constantes et la parité tient. La crise de première génération sanctionne l’incompatibilité entre la politique budgétaire et la parité : la spéculation ne la provoque pas, elle en précipite seulement l’issue.</p>`));
    S.push(plusLoin(`<p>Ce modèle décrit bien les crises latino-américaines des années 1970 et 1980, précédées de déficits monétisés. Il ne rend pas compte des crises qui frappent des pays aux fondamentaux sains, comme celle du Système monétaire européen en 1992 : les modèles de deuxième génération y voient des crises autoréalisatrices, où le gouvernement arbitre entre le coût de la défense de la parité et celui de son abandon.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

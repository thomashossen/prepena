/* Générateur mic27 : contrat linéaire optimal avec aléa moral (Holmström et Milgrom) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { k: pick([0.02, 0.025, 0.04, 0.05]), r: pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08]), v: pick([100, 200, 300, 400, 500, 600, 800]), part: pick([0.25, 0.4, 0.5]) };
      d.m = d.r * d.k * d.v;
      ok = d.m >= 0.2 && d.m <= 1.6;
    }
    const b = 1 / (1 + d.m), e = b / d.k, S = b / (2 * d.k), S1 = 1 / (2 * d.k), a = b * b / 2 * (d.r * d.v - 1 / d.k);
    const v2 = d.v * d.part, m2 = d.r * d.k * v2, b2 = 1 / (1 + m2), S2 = b2 / (2 * d.k), Sf = 1 / (2 * d.k) - d.r * d.v / 2;
    const qui = pick([['Une enseigne', 'un gérant de magasin', 'le gérant'], ['Une compagnie d’assurance', 'un agent commercial', 'l’agent commercial'], ['Un propriétaire foncier', 'un exploitant agricole', 'l’exploitant']]);
    const M = x => Math.abs(x) >= 2 ? 'milliers' : 'millier';
    const contexte = `${qui[0]} (le principal, neutre au risque) recrute ${qui[1]} (l’agent). Le résultat, en milliers d’euros, est $x = e+\\varepsilon$, où $e$ est l’effort de l’agent, que le principal n’observe pas, et $\\varepsilon$ un aléa de loi normale, d’espérance nulle et de variance $\\sigma^2 = ${texN(d.v, 0)}$. L’effort coûte à l’agent $\\frac{k}{2}e^2$ avec $k = ${texN(d.k, 3)}$, et son coefficient d’aversion absolue au risque vaut $r = ${texN(d.r, 2)}$. Le principal propose une rémunération $w = \\alpha+\\beta x$, et l’agent accepte si son équivalent certain, $EC = \\alpha+\\beta e-\\frac{k}{2}e^2-\\frac{r}{2}\\beta^2\\sigma^2$, est positif ou nul.`;
    const questions = [
      'Si l’effort était observable, quel effort serait demandé et quel surplus serait dégagé ? Quelle serait la rémunération de l’agent ?',
      'L’effort n’est pas observable. Quel effort l’agent choisit-il en fonction de $\\beta$ ? Que se passe-t-il avec un salaire fixe ?',
      'Déterminer la part variable optimale, l’effort, la partie fixe et le surplus. Quel est le coût de l’aléa moral ?',
      `Un système de suivi permet de réduire la variance du résultat à ${pc(100 * d.part, 0)} de sa valeur initiale. Combien le principal est-il prêt à payer pour l’installer ?`,
      'Le principal envisage un contrat de franchise, dans lequel l’agent garde tout le résultat contre une redevance fixe ($\\beta = 1$). Est-ce préférable au contrat de la question 3 ?'
    ];
    const s = [];
    s.push(boite('1. L’optimum de premier rang',
      `<p>Lorsque l’effort est observable, le principal peut l’exiger par contrat et n’a pas besoin de faire dépendre la rémunération du résultat : il verse un salaire fixe, qui protège l’agent de tout risque, et qui couvre juste le coût de l’effort. Le surplus à partager est donc le résultat espéré, égal à $e$, diminué de ce coût :</p>`
      + formule(`S(e) = e-\\frac{k}{2}e^2,\\qquad S'(e) = 1-ke = 0 \\iff e = \\frac{1}{k} = \\frac{1}{${texN(d.k, 3)}} = ${texN(1 / d.k, 0)}`)
      + `<p>Le dernier millier d’euros d’effort rapporte exactement ce qu’il coûte. Le surplus vaut $\\frac{1}{k}-\\frac{k}{2}\\times\\frac{1}{k^2} = \\frac{1}{2k} = ${texN(S1, 1)}$ milliers d’euros, et l’agent reçoit un salaire fixe de ${numN(S1, 1)} milliers d’euros, égal au coût de son effort.</p>`));
    s.push(boite('2. L’effort choisi par l’agent',
      `<p>L’agent prend $\\alpha$ et $\\beta$ comme donnés et maximise son équivalent certain. La prime de risque $\\frac{r}{2}\\beta^2\\sigma^2$ ne dépend pas de son effort, si bien que la dérivée par rapport à $e$ se réduit à :</p>`
      + formule(`\\beta-ke = 0 \\iff e = \\frac{\\beta}{k} = ${texN(1 / d.k, 0)}\\,\\beta`)
      + `<p>Il compare ce que lui rapporte une unité d’effort, $\\beta$, à ce qu’elle lui coûte, $ke$. Avec un salaire fixe, $\\beta = 0$ et l’effort est nul : l’agent est parfaitement assuré, mais rien ne l’incite à travailler. L’effort de premier rang ne serait atteint qu’avec $\\beta = 1$, c’est-à-dire en faisant porter tout le risque à l’agent.</p>`));
    s.push(boite('3. Le contrat optimal',
      `<p>Le principal fixe $\\alpha$ de sorte que l’équivalent certain de l’agent soit nul. Il lui reste alors le résultat espéré, diminué du coût de l’effort et de la prime de risque, soit, en remplaçant $e$ par $\\frac{\\beta}{k}$ :</p>`
      + formule(`S(\\beta) = \\frac{\\beta}{k}-\\frac{\\beta^2}{2k}-\\frac{r\\sigma^2}{2}\\beta^2`)
      + `<p>Sa dérivée, $\\frac{1}{k}-\\frac{\\beta}{k}-r\\sigma^2\\beta$, s’annule lorsque $1 = \\beta(1+rk\\sigma^2)$, d’où :</p>`
      + formule(`\\beta^* = \\frac{1}{1+rk\\sigma^2} = \\frac{1}{1+${texN(d.r, 2)}\\times ${texN(d.k, 3)}\\times ${texN(d.v, 0)}} = \\frac{1}{${texN(1 + d.m, 3)}} \\approx ${texN(b, 3)}`)
      + `<p>L’effort vaut $\\frac{\\beta^*}{k}\\approx ${texN(e, 1)}$. La condition $EC = 0$ donne la partie fixe, $\\alpha = \\frac{k}{2}e^2+\\frac{r}{2}\\beta^2\\sigma^2-\\beta e = \\frac{\\beta^2}{2}\\left(r\\sigma^2-\\frac{1}{k}\\right)\\approx ${texN(a, 2)}$ ${M(a)} d’euros${a < 0 ? ' : elle est négative, l’agent versant une somme au principal en échange d’une part du résultat' : ''}. En reportant $\\beta^*$, on obtient $S(\\beta^*) = \\frac{\\beta^*}{2k}\\approx ${texN(S, 2)}$ milliers d’euros.</p>`
      + `<p>L’aléa moral coûte ainsi $${texN(S1, 1)}-${texN(S, 2)} = ${texN(S1 - S, 2)}$ ${M(S1 - S)} d’euros de surplus : une partie provient de l’effort perdu, l’autre du risque que l’agent doit supporter pour être incité.</p>`));
    s.push(boite('4. La valeur de l’information',
      `<p>La variance devient $${texN(d.part, 2)}\\times ${texN(d.v, 0)} = ${texN(v2, 0)}$. Le résultat reflétant mieux l’effort, il est moins coûteux de fonder la rémunération sur lui :</p>`
      + formule(`\\beta = \\frac{1}{1+${texN(m2, 3)}} \\approx ${texN(b2, 3)},\\qquad S = \\frac{\\beta}{2k} \\approx ${texN(S2, 2)}`)
      + `<p>Le principal est prêt à payer au plus la hausse du surplus, soit $${texN(S2, 2)}-${texN(S, 2)} = ${texN(S2 - S, 2)}$ ${M(S2 - S)} d’euros. C’est une application du principe d’informativité de Holmström (1979) : tout indicateur qui renseigne sur l’effort a une valeur, puisqu’il réduit le risque imposé à l’agent.</p>`));
    s.push(boite('5. La franchise',
      `<p>Avec $\\beta = 1$, l’agent fournit l’effort de premier rang, ${numN(1 / d.k, 0)}, mais supporte tout le risque, dont la prime vaut $\\frac{r\\sigma^2}{2} = ${texN(d.r * d.v / 2, 2)}$ ${M(d.r * d.v / 2)} d’euros. Le surplus, que le principal récupère par la redevance, vaut :</p>`
      + formule(`S(1) = \\frac{1}{2k}-\\frac{r\\sigma^2}{2} = ${texN(S1, 1)}-${texN(d.r * d.v / 2, 2)} = ${texN(Sf, 2)}`)
      + `<p>${Sf > 0 ? `Il est inférieur de ${numN(S - Sf, 2)} ${M(S - Sf)} d’euros à celui du contrat optimal : la franchise incite trop, au prix d’un risque excessif.` : `Il est négatif${Sf === 0 ? ' ou nul' : ''} : aucune redevance positive ne serait acceptée, tant le risque pèse sur l’agent.`} La franchise ne serait optimale que pour un agent neutre au risque ($r = 0$) ou un résultat sans aléa ($\\sigma^2 = 0$), cas dans lesquels la formule donne bien $\\beta^* = 1$.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

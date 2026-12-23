/* Générateur cro19 : monopsone et salaire minimum */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 30000) {
      d = { a: pick([4, 5, 6, 7, 8]), b: pick([0.02, 0.04, 0.05, 0.1]), A: pick([20, 22, 24, 26, 28, 30]), e: pick([0.02, 0.04, 0.05, 0.1]) };
      d.Lm = (d.A - d.a) / (2 * d.b + d.e); d.wm = d.a + d.b * d.Lm; d.Lc = (d.A - d.a) / (d.b + d.e); d.wc = d.a + d.b * d.Lc; d.pm = d.A - d.e * d.Lm;
      ok = [d.Lm, d.Lc].every(x => Math.abs(arr(x, 0) - x) < 1e-9) && [d.wm, d.wc, d.pm].every(x => Math.abs(arr(x, 1) - x) < 1e-9) && d.wc - d.wm >= 1 && d.pm - d.wc >= 1 && d.wm >= 7;
    }
    const w1 = arr((d.wm + d.wc) / 2, 1), L1 = (w1 - d.a) / d.b, w2 = arr((d.wc + d.pm) / 2, 1), L2 = (d.A - w2) / d.e, O2 = (w2 - d.a) / d.b;
    const w3 = arr(d.pm + 1, 1), L3 = (d.A - w3) / d.e;
    const eps = d.wm / (d.b * d.Lm), dwl = (d.pm - d.wm) * (d.Lc - d.Lm) / 2;
    const lieu = pick(['Une clinique est le seul employeur d’aides-soignants d’une ville isolée', 'Un entrepôt est le seul employeur de préparateurs de commandes d’un bassin d’emploi', 'Une usine est le seul employeur d’ouvriers d’une vallée']);
    const contexte = `${lieu}. Pour attirer $L$ salariés, il faut verser un salaire horaire $w = ${texN(d.a, 0)}+${texN(d.b, 2)}\\,L$, le même pour tous. Le dernier salarié embauché rapporte $${texN(d.A, 0)}-${texN(d.e, 2)}\\,L$ euros par heure.`;
    const questions = [
      'Pourquoi un salarié supplémentaire coûte-t-il plus que son salaire ? Calculer le coût marginal du travail, puis l’emploi et le salaire choisis par l’employeur.',
      'Quels seraient l’emploi et le salaire si de nombreux employeurs se faisaient concurrence ? Calculer l’écart entre la productivité et le salaire, et la perte sèche.',
      `L’État fixe un salaire minimum de ${numN(w1, 1)} euros. Que deviennent l’emploi et les salaires ?`,
      `Il le porte à ${numN(w2, 1)} euros, puis à ${numN(w3, 1)} euros. Comparer l’emploi avec celui de la question 1. Quel salaire minimum maximise l’emploi ?`,
      'Que montre ce modèle sur les effets du salaire minimum ? Pourquoi ne suffit-il pas à en fixer le niveau ?'
    ];
    const s = [];
    s.push(boite('1. Le choix de l’employeur',
      `<p>Pour embaucher une personne de plus, il faut augmenter le salaire de toutes celles qui sont déjà là. La masse salariale vaut $${texN(d.a, 0)}\\,L+${texN(d.b, 2)}\\,L^2$, et le coût marginal est sa dérivée, $${texN(d.a, 0)}+${texN(2 * d.b, 2)}\\,L$, dont la pente est double de celle de l’offre. L’employeur embauche tant que le salarié rapporte plus qu’il ne coûte :</p>`
      + formule(`\\begin{aligned}${texN(d.a, 0)}+${texN(2 * d.b, 2)}\\,L &= ${texN(d.A, 0)}-${texN(d.e, 2)}\\,L\\\\ L &= \\frac{${texN(d.A - d.a, 0)}}{${texN(2 * d.b + d.e, 2)}} = ${texN(d.Lm, 0)}\\end{aligned}`)
      + `<p>Il verse le salaire qui suffit à attirer ces ${num(d.Lm)} salariés, $${texN(d.a, 0)}+${texN(d.b, 2)}\\times ${texN(d.Lm, 0)} = ${texN(d.wm, 1)}$ euros, alors que le dernier d’entre eux en rapporte ${numN(d.pm, 1)}.</p>`));
    s.push(boite('2. La référence concurrentielle',
      `<p>Un employeur trop petit pour influencer le salaire embaucherait jusqu’à ce que la productivité soit égale au salaire : $${texN(d.a, 0)}+${texN(d.b, 2)}\\,L = ${texN(d.A, 0)}-${texN(d.e, 2)}\\,L$, d’où $L = ${texN(d.Lc, 0)}$ et $w = ${texN(d.wc, 1)}$ euros. Le monopsone emploie ${num(d.Lc - d.Lm)} personnes de moins et les paie ${numN(d.wc - d.wm, 1)} euro${d.wc - d.wm >= 2 ? 's' : ''} de moins.</p>`
      + `<p>L’écart entre la productivité et le salaire est de ${pc(100 * (d.pm - d.wm) / d.wm, 1)} du salaire. C’est l’inverse de l’élasticité de l’offre de travail, qui vaut ici $\\frac{${texN(d.wm, 1)}}{${texN(d.b, 2)}\\times ${texN(d.Lm, 0)}}\\approx ${texN(eps, 2)}$ : moins les salariés peuvent partir, plus l’employeur les sous-paie. La perte sèche est de $\\frac{1}{2}\\times ${texN(d.pm - d.wm, 1)}\\times ${texN(d.Lc - d.Lm, 0)} = ${texN(dwl, 1)}$ euros par heure.</p>`));
    s.push(boite('3. Un salaire minimum modéré',
      `<p>L’employeur ne peut plus payer moins de ${numN(w1, 1)} euros, mais il peut embaucher à ce prix tous ceux qui l’acceptent, soit $\\frac{${texN(w1, 1)}-${texN(d.a, 0)}}{${texN(d.b, 2)}} = ${texN(L1, 0)}$ personnes. Un salarié de plus ne l’oblige plus à augmenter les autres : son coût marginal est le salaire minimum lui-même, inférieur à la productivité, $${texN(d.A, 0)}-${texN(d.e, 2)}\\times ${texN(L1, 0)} = ${texN(d.A - d.e * L1, 1)}$ euros. Il les embauche tous.</p>`
      + `<p>Le salaire et l’emploi augmentent ensemble, de ${numN(w1 - d.wm, 1)} euro${w1 - d.wm >= 2 ? 's' : ''} et de ${num(L1 - d.Lm)} personnes. La hausse est financée par la rente de l’employeur.</p>`));
    s.push(boite('4. Un salaire minimum plus élevé',
      `<p>Au-dessus du salaire de concurrence, c’est la demande de travail qui limite l’emploi. À ${numN(w2, 1)} euros, l’employeur s’arrête lorsque la productivité rejoint ce salaire : $L = \\frac{${texN(d.A, 0)}-${texN(w2, 1)}}{${texN(d.e, 2)}} = ${texN(L2, 0)}$. ${L2 > d.Lm + 0.5 ? 'C’est encore plus que' : 'C’est encore autant que'} les ${num(d.Lm)} emplois de la question 1, mais ${num(O2)} personnes voudraient travailler à ce prix : du chômage apparaît. À ${numN(w3, 1)} euros, il ne reste que ${num(L3)} emplois, moins que sans salaire minimum.</p>`
      + `<p>L’emploi est maximal au salaire de concurrence, ${numN(d.wc, 1)} euros. Il dépasse celui du monopsone tant que le salaire minimum reste inférieur à ${numN(d.pm, 1)} euros, la productivité du dernier salarié embauché à la question 1.</p>`));
    s.push(boite('5. La portée du modèle',
      `<p>L’effet du salaire minimum sur l’emploi n’a pas de signe général : il dépend de son niveau et du pouvoir de l’employeur. Le modèle explique pourquoi Card et Krueger (1994) n’ont pas observé de baisse de l’emploi dans la restauration rapide du New Jersey, alors que la théorie concurrentielle en prédisait une.</p>`
      + `<p>Il ne donne pas le bon niveau pour autant. Le salaire de concurrence n’est pas observable, et il varie selon les métiers et les territoires, alors que le salaire minimum est unique : trop bas dans une grande ville, il peut être trop élevé dans un bassin peu productif. C’est pourquoi l’on évalue ses effets après chaque hausse et l’on s’appuie aussi sur d’autres outils, comme la prime d’activité.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

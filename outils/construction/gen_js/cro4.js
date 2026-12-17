/* Générateur cro4 : rendement privé et social d'études supplémentaires (section 5.4.3.1) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    const s = pick([2, 3, 5]), w0 = pick([20, 22, 24, 26]), prem = pick([6, 7, 8, 9, 10]) / 100;
    const w1 = Math.round(w0 * Math.pow(1 + prem, s) * 10) / 10, c = pick([0, 0.5, 1, 2, 4]), r = pick([2, 3, 4, 5]) / 100, T = 42;
    const tau = pick([20, 25, 30]) / 100, e = pick([8, 10, 12, 15]);
    const A = (x, n) => x === 0 ? n : (1 - Math.pow(1 + x, -n)) / x;
    const VAN = (x, gw0, gw1, cc) => -(gw0 + cc) * A(x, s) + (gw1 - gw0) * (A(x, T) - A(x, s));
    const tri = (gw0, gw1, cc) => { let lo = -0.5, hi = 1; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (VAN(m, gw0, gw1, cc) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
    const qui = pick(['Une bachelière', 'Un bachelier', 'Une titulaire de BTS', 'Un titulaire de licence']);
    const contexte = `${qui} hésite à poursuivre ${s} années d’études supplémentaires. Sans ces études, ${qui.startsWith('Une') ? 'elle' : 'il'} gagnerait ${numN(w0 * 1000, 0)} euros par an dès maintenant ; avec elles, ${numN(w1 * 1000, 0)} euros par an à l’issue de ses études. La carrière, études comprises, dure ${T} ans ; les frais d’études s’élèvent à ${numN(c * 1000, 0)} euros par an, et le taux d’actualisation est de ${pc(100 * r, 0)}. Les revenus sont perçus en fin d’année.`;
    const questions = [
      'Calculer la valeur actuelle nette de la décision d’étudier, en distinguant le coût d’opportunité, les frais directs et le supplément de salaire. Faut-il poursuivre les études ?',
      'Calculer le taux de rendement interne de ces études et le rendement par année d’études implicite dans l’écart de salaire. Commenter.'
    ];
    if (niv === '2') questions.push(`Les salaires sont imposés au taux proportionnel de ${pc(100 * tau, 0)}, les frais d’études ne sont pas déductibles, et l’État dépense en outre ${numN(e * 1000, 0)} euros par an et par étudiant. Calculer le rendement privé après impôt et le rendement social, qui compte les salaires bruts et l’ensemble des coûts. Lequel est le plus élevé ? Que faudrait-il ajouter pour justifier le financement public ?`);
    const S = [];
    const cout = (w0 + c) * A(r, s), gain = (w1 - w0) * (A(r, T) - A(r, s)), v = gain - cout;
    S.push(boite('1. La valeur actuelle nette',
      `<p>Étudier coûte, chaque année d’études, le salaire auquel on renonce et les frais directs, soit ${numN((w0 + c) * 1000, 0)} euros pendant ${s} ans ; cela rapporte ensuite un supplément de ${numN((w1 - w0) * 1000, 0)} euros par an pendant ${T - s} ans. Pour comparer des sommes perçues à des dates différentes, on les actualise : une somme reçue dans $t$ années vaut aujourd’hui cette somme divisée par $(1 + r)^{t}$. Une somme versée chaque année de la première à la $n$-ième a donc pour valeur actuelle cette somme multipliée par le facteur d’annuité $A(r, n) = \\frac{1}{1 + r} + \\cdots + \\frac{1}{(1 + r)^{n}} = \\frac{1 - (1 + r)^{-n}}{r}$, somme d’une suite géométrique. Les coûts sont supportés des années 1 à ${s}, d’où le facteur $A(r, ${s}) = ${texN(A(r, s), 3)}$ ; le supplément de salaire est perçu des années ${s + 1} à ${T}, d’où le facteur $A(r, ${T}) - A(r, ${s}) = ${texN(A(r, T), 3)} - ${texN(A(r, s), 3)} = ${texN(A(r, T) - A(r, s), 3)}$. En milliers d’euros :</p>`
      + formule(`VAN = -${texN(w0 + c, 1)}\\,A(${texN(r, 2)}, ${s}) + ${texN(w1 - w0, 1)}\\left[A(${texN(r, 2)}, ${T}) - A(${texN(r, 2)}, ${s})\\right] = -${texN(cout, 1)} + ${texN(gain, 1)} = ${texN(v, 1)}`)
      + `<p>${v > 0 ? 'La valeur actuelle nette est positive : les études sont rentables à ce taux d’actualisation.' : 'La valeur actuelle nette est négative : à ce taux d’actualisation, les études ne sont pas rentables du seul point de vue financier.'} Le coût d’opportunité représente ${pc(100 * w0 / (w0 + c), 0)} du coût annuel : dans un système où l’enseignement est peu coûteux pour l’étudiant, le principal coût des études est le salaire auquel on renonce.</p>`));
    const rho = tri(w0, w1, c), mincer = Math.log(w1 / w0) / s;
    S.push(boite('2. Le taux de rendement interne',
      `<p>Le taux de rendement interne est le taux $\\rho$ qui annule la valeur actuelle nette ; il n’a pas d’expression simple, et on le calcule numériquement. Comme les coûts précèdent les gains, la fonction $VAN(x)$ est décroissante : plus le taux d’actualisation est élevé, plus les gains lointains perdent de valeur par rapport aux coûts immédiats. On encadre donc $\\rho$ entre deux taux qui donnent des valeurs actuelles nettes de signes opposés, puis on resserre l’encadrement en coupant l’intervalle en deux (dichotomie) : $\\rho \\approx ${texN(100 * rho, 2)}\\ \\%$, ${rho > r ? 'supérieur' : 'inférieur'} au taux d’actualisation de ${pc(100 * r, 0)}, ce qui confirme le signe de la valeur actuelle nette.</p>`
      + `<p>L’écart de salaire correspond à un rendement par année d’études, au sens de la fonction de gains de Mincer, de $\\frac{\\ln(${texN(w1, 1)}/${texN(w0, 1)})}{${s}} = ${texN(100 * mincer, 2)}\\ \\%$. Le taux de rendement interne en diffère pour trois raisons : les frais directs, la durée finie de la carrière, qui réduit le nombre d’années de gain, et le calendrier des flux. ${c === 0 ? 'Ici, sans frais directs, l’écart tient surtout à la durée finie de la carrière.' : ''}</p>`
      + methode('<p>Le rendement d’une année d’études estimé par la fonction de gains n’est un taux de rendement interne que sous des hypothèses fortes : absence de frais directs, carrière longue et même durée de vie active quel que soit le diplôme.</p>')));
    if (niv === '2') {
      const rhoT = tri((1 - tau) * w0, (1 - tau) * w1, c), rhoS = tri(w0, w1, c + e);
      S.push(boite('3. Rendement privé après impôt et rendement social',
        `<p>Un impôt proportionnel réduit dans la même proportion le salaire auquel on renonce et le supplément de salaire, mais laisse les frais directs inchangés. Le rendement privé après impôt vaut alors ${pc(100 * rhoT, 2)}, contre ${pc(100 * rho, 2)} avant impôt${c === 0 ? ' : sans frais directs, l’impôt proportionnel ne modifie pas le rendement, puisque coûts et gains sont réduits dans la même proportion' : ''}.</p>`
        + `<p>Le rendement social compte les salaires bruts, impôt compris, puisque l’impôt est un transfert, et l’ensemble des coûts, y compris les ${numN(e * 1000, 0)} euros de dépense publique par an d’études : il vaut ${pc(100 * rhoS, 2)}. Il est ${rhoS < rhoT ? 'inférieur au rendement privé après impôt' : 'supérieur au rendement privé après impôt'}.</p>`
        + `<p>${rhoS < rhoT ? 'Sur cette seule base, l’étudiant gagne davantage à étudier que la collectivité : le financement public ne se justifie que par des effets que ce calcul ignore, comme les externalités de capital humain mises en évidence par Lucas (1988), les effets sur la santé ou la citoyenneté, ou les contraintes de crédit qui empêchent des étudiants capables d’emprunter pour financer leurs études.' : 'La collectivité gagne ici davantage que l’étudiant, parce que l’impôt prélève une partie du supplément de salaire : sans aide, l’étudiant pourrait sous-investir dans ses études par rapport à l’optimum social.'}</p>`));
    }
    S.push(plusLoin('<p>Les estimations du rendement d’une année d’études se situent le plus souvent entre 7 et 10 % ; la difficulté est d’isoler l’effet propre des études de celui des capacités, que les expériences naturelles sur la scolarité obligatoire permettent de neutraliser.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

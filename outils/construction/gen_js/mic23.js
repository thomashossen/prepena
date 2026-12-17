/* Générateur mic23 : arbitrage travail-loisir, effets de substitution et de revenu, impôt progressif (d'après ENS Cachan D2, 2004 et 2013) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    const alphas = [[1, 4], [1, 3], [1, 2], [2, 3], [3, 4]];
    const cible = pick(['a', 'b', 'b', 'c', 'c']);
    while (!ok && g++ < 20000) {
      d = { cible: cible };
      const fr = pick(alphas); d.an = fr[0]; d.ad = fr[1]; d.al = fr[0] / fr[1];
      d.T = pick([16, 24]);
      d.p = pick([1, 2, 4, 5]);
      d.w0 = pick([8, 10, 12, 15, 16, 20]);
      d.w1 = d.w0 + pick([2, 4, 5, 6, 8]);
      d.mu = 10 * randInt(0, 12);
      d.l0 = d.al * d.T - (1 - d.al) * d.mu / d.w0;
      d.l1 = d.al * d.T - (1 - d.al) * d.mu / d.w1;
      if (d.l0 < 2 || d.l0 > d.T - 2) continue;
      if (niv === '2') {
        d.tau = pick([0.2, 0.25, 0.3, 0.4, 0.5]);
        d.lbar = pick([4, 6, 8, 10]);
        d.wn = d.w0 * (1 - d.tau); d.mup = d.mu + d.tau * d.w0 * d.lbar;
        d.lb = d.al * d.T - (1 - d.al) * d.mup / d.wn;
        d.cas = d.l0 <= d.lbar ? 'a' : (d.lb >= d.lbar ? 'b' : 'c');
        if (Math.abs(d.l0 - d.lbar) < 0.3 || Math.abs(d.lb - d.lbar) < 0.3) continue;
        if (d.cas !== d.cible) continue;
      }
      ok = true;
    }
    const al = d.al, T = d.T, p = d.p, w0 = d.w0, w1 = d.w1, mu = d.mu;
    const afr = `\\frac{${d.an}}{${d.ad}}`, bfr = `\\frac{${d.ad - d.an}}{${d.ad}}`;
    const qui = pick(['Une salariée', 'Un salarié', 'Une infirmière libérale', 'Un chauffeur indépendant']);
    const fem = qui.startsWith('Une');
    const contexte = `${qui} dispose de $T = ${T}$ heures par jour, qu’${fem ? 'elle' : 'il'} partage entre le loisir $t$ et le travail $l = T - t$, rémunéré au salaire horaire $w = ${w0}$. ${fem ? 'Elle' : 'Il'} perçoit en outre un revenu non salarial $\\mu = ${mu}$ et consomme un bien composite $x$ de prix $p = ${p}$. Ses préférences sont représentées par $u(x, t) = x^{${afr}}\\,t^{${bfr}}$.`;
    const questions = [
      'Écrire la contrainte budgétaire en faisant apparaître le revenu complet, puis déterminer la consommation, le loisir et l’offre de travail.',
      `Le salaire passe de ${w0} à ${w1}. Calculer la nouvelle offre de travail, puis décomposer la variation du loisir en effet de substitution et effet de revenu (au sens de Hicks).`,
      'Comment l’offre de travail réagit-elle au salaire lorsque le revenu non salarial est nul ? Interpréter.'
    ];
    if (niv === '2') questions.push(`Le salaire étant revenu à ${w0}, l’État impose au taux de ${pc(100 * d.tau, 0)} le revenu des heures travaillées au-delà de $\\bar{l} = ${d.lbar}$ heures. Écrire la contrainte budgétaire et déterminer l’offre de travail.`);
    const S = [];
    const X0 = w0 * T + mu, t0 = (1 - al) * X0 / w0, x0 = al * X0 / p, l0 = T - t0;
    S.push(boite('1. Le programme du consommateur',
      `<p>Le temps non travaillé a un coût d’opportunité égal au salaire : chaque heure de loisir est une heure de salaire à laquelle on renonce. La contrainte budgétaire de départ s’écrit $px = wl + \\mu$, avec $l = T - t$ ; en remplaçant $l$ et en faisant passer le loisir dans le membre de gauche, elle devient $px + wt = wT + \\mu$, où $X = wT + \\mu = ${texN(X0, 2)}$ est le revenu complet. Les préférences étant de type Cobb-Douglas, la part $${afr}$ du revenu complet va à la consommation et la part $${bfr}$ au loisir :</p>`
      + formule(`x = ${afr}\\,\\frac{X}{p} = ${texN(x0, 2)}, \\qquad t = ${bfr}\\,\\frac{X}{w} = ${texN(t0, 3)}, \\qquad l = T - t = ${texN(l0, 3)}`)
      + `<p>De façon générale, $l = T - ${bfr}\\,\\frac{wT + \\mu}{w} = \\left(1 - ${bfr}\\right)T - ${bfr}\\,\\frac{\\mu}{w}$, soit $l = ${afr}\\,T - ${bfr}\\,\\frac{\\mu}{w}$ : lorsque $\\mu > 0$, le terme retranché diminue quand le salaire augmente, et l’offre de travail croît avec le salaire.</p>`));
    const X1 = w1 * T + mu, t1 = (1 - al) * X1 / w1, l1 = T - t1;
    const U0 = Math.pow(x0, al) * Math.pow(t0, 1 - al), k1 = al * w1 / ((1 - al) * p), th = U0 / Math.pow(k1, al);
    S.push(boite('2. Effet de substitution et effet de revenu',
      `<p>Au salaire ${w1}, le revenu complet vaut ${numN(X1, 2)}, le loisir $t_{1} = ${texN(t1, 3)}$ et l’offre de travail $l_{1} = ${texN(l1, 3)}$ : ${mu === 0 ? 'elle ne change pas' : 'elle augmente de ' + numN(l1 - l0, 2) + ' heure' + (l1 - l0 >= 2 ? 's' : '')}.</p>`
      + `<p>La demande compensée de loisir maintient l’utilité initiale $u_{0} = ${texN(U0, 3)}$ aux nouveaux prix. Le rapport optimal $\\frac{x}{t} = ${d.an === d.ad - d.an ? '' : '\\frac{' + d.an + '}{' + (d.ad - d.an) + '}\\,'}\\frac{w}{p}$ vaut ${numN(k1, 3)} au nouveau salaire. En remplaçant $x$ par $${texN(k1, 3)}\\,t$ dans la fonction d’utilité, on obtient $u = (${texN(k1, 3)}\\,t)^{${afr}}\\,t^{${bfr}} = ${texN(k1, 3)}^{${afr}}\\,t$, puisque les exposants de $t$ ont pour somme 1. La contrainte $u = u_{0}$ donne alors :</p>`
      + formule(`t^{h} = \\frac{u_{0}}{\\left(${texN(k1, 3)}\\right)^{${afr}}} = ${texN(th, 2)}`)
      + `<p>L’<b>effet de substitution</b>, $t^{h} - t_{0} = ${texS(th - t0, 2)}$, est négatif : le loisir devenant plus cher, l’individu en consomme moins à utilité donnée. L’<b>effet de revenu</b>, $t_{1} - t^{h} = ${texS(t1 - th, 2)}$, est positif : la hausse du salaire enrichit l’individu, qui consomme davantage de loisir, bien normal. ${mu === 0 ? 'Ici, sans revenu non salarial, les deux effets se compensent exactement et l’offre de travail ne change pas.' : 'Ici, l’effet de substitution l’emporte et l’offre de travail augmente.'}</p>`
      + methode('<p>Pour l’offre de travail, l’effet de revenu joue en sens inverse de celui d’un bien de consommation ordinaire : l’individu étant vendeur de temps, une hausse du salaire l’enrichit et l’incite à travailler moins. Si l’effet de revenu domine, la courbe d’offre de travail est décroissante au-delà d’un certain salaire.</p>')));
    S.push(boite('3. Le cas sans revenu non salarial',
      `<p>Avec $\\mu = 0$, $l = ${afr}\\,T = ${texN(al * T, 2)}$ quel que soit le salaire : les effets de substitution et de revenu se compensent exactement. Le revenu non salarial joue comme un revenu de base qui permet de s’offrir du loisir ; une hausse du salaire réduit son poids relatif dans le revenu complet, ce qui explique que l’offre de travail croisse avec le salaire lorsque $\\mu > 0$.</p>`));
    if (niv === '2') {
      const tau = d.tau, lb = d.lbar, wn = d.wn, mup = d.mup;
      let txt = `<p>Jusqu’à ${lb} heures, la contrainte est $px = \\mu + wl$ ; au-delà, chaque heure ne rapporte que $w(1 - ${texN(tau, 2)}) = ${texN(wn, 2)}$, et $px = \\mu + w\\bar{l} + ${texN(wn, 2)}(l - \\bar{l}) = ${texN(mup, 2)} + ${texN(wn, 2)}\\,l$ : tout se passe comme si l’individu disposait d’un revenu non salarial « virtuel » de ${numN(mup, 2)} et d’un salaire net de ${numN(wn, 2)}. La contrainte est coudée en $\\bar{l}$, et trois cas sont possibles.</p>`;
      const lbv = d.lb;
      txt += `<p>Sur le premier segment, l’optimum serait $l = ${texN(l0, 2)}$ ; sur le second, $l = ${afr}\\,T - ${bfr}\\,\\frac{${texN(mup, 2)}}{${texN(wn, 2)}} = ${texN(lbv, 2)}$.</p>`;
      if (d.cas === 'a') txt += `<p>Comme ${numN(l0, 2)} est inférieur au seuil ${lb}, l’impôt ne concerne pas cet individu : il travaille ${numN(l0, 2)} heures.</p>`;
      else if (d.cas === 'b') txt += `<p>Comme ${numN(lbv, 2)} dépasse le seuil ${lb}, l’individu travaille ${numN(lbv, 2)} heures, contre ${numN(l0, 2)} sans impôt : avec ces préférences, le salaire net plus faible et le revenu virtuel plus élevé jouent tous deux à la baisse de l’offre de travail.</p>`;
      else txt += `<p>L’optimum du premier segment (${numN(l0, 2)}) dépasse le seuil, et celui du second (${numN(lbv, 2)}) lui est inférieur : aucun n’est réalisable sur son segment, et l’individu s’arrête au coude, $l = \\bar{l} = ${lb}$ heures. Un impôt progressif crée ainsi des points d’accumulation aux seuils du barème, ce qu’exploitent les études de « bunching » pour mesurer l’élasticité de l’offre de travail.</p>`;
      S.push(boite('4. L’impôt progressif et la contrainte coudée', txt));
    }
    S.push(plusLoin('<p>Selon la revue de Blundell et MaCurdy (1999), les estimations empiriques trouvent une élasticité de l’offre de travail des hommes en emploi faible, et plus élevée pour la décision de participation et pour les seconds apporteurs de revenu : c’est sur la marge extensive que les incitations financières agissent le plus.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

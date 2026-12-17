/* Générateur mic26 : oligopole à coûts quadratiques, coûts fixes, subvention à la production et entrée (d'après ENS Cachan D2, 2016) */
const GEN = {
  construire: function (o) {
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { n: pick([2, 3, 4]), m: randInt(1, 5) };
      d.al = d.m * (d.n + 1) * (d.n + 2);
      d.qc = d.m * (d.n + 2); d.qk = d.m * (d.n + 1);
      d.Ch = d.qc * d.qc / 2;
      d.F = Math.round(d.Ch * pick([0.4, 0.5, 0.6, 0.75, 1.25, 1.5, 1.8]));
      if (d.F < 1 || Math.abs(d.F - d.Ch) < 0.1 * d.Ch) continue;
      const r2 = d.al * d.al / (2 * d.F);
      d.Ne = Math.floor(Math.sqrt(r2) + 1e-9) - 1;
      let Ns = 0; while ((Ns + 1) * (Ns + 2) <= r2 + 1e-9) Ns++;
      d.Ns = Ns;
      if (niv === '2') {
        if (d.Ne < 1 || d.Ne > 12) continue;
        if (Math.abs(Math.sqrt(r2) - Math.round(Math.sqrt(r2))) < 1e-6) continue;
      }
      ok = true;
    }
    const n = d.n, al = d.al, F = d.F, qc = d.qc, qk = d.qk;
    const nb = ['', 'une', 'deux', 'trois', 'quatre'][n];
    const sect = pick(['le ciment', 'la production d’engrais', 'le verre plat', 'la sidérurgie']);
    const contexte = `Sur un marché comme ${sect}, ${nb} entreprises identiques produisent un bien homogène avec la fonction de coût $C(q_{i}) = \\frac{1}{2}q_{i}^{2} + F$, où $F = ${F}$ est un coût fixe. La demande s’écrit $D(p) = ${al} - p$.`;
    const questions = [
      'Quelle est la nature des rendements d’échelle ?',
      'Déterminer l’équilibre concurrentiel (prix, quantités, profits, surplus). À partir de quelle valeur $\\widehat{F}$ du coût fixe une tarification concurrentielle n’est-elle plus viable ? Qu’en est-il ici ?',
      'Les entreprises se font concurrence en quantités à la Cournot. Déterminer l’équilibre, les surplus et la perte sèche par rapport à la concurrence.',
      'L’État verse à chaque entreprise une subvention $S_{i} = s\\,q_{i} - T$. Calculer $s$ pour que les entreprises produisent la quantité concurrentielle, puis $T$ pour que leurs profits restent ceux de l’équilibre de Cournot. Commenter.'
    ];
    if (niv === '2') questions.push('À long terme, l’entrée est libre et les prix restent concurrentiels. Combien d’entreprises entrent ? Combien en faudrait-il pour maximiser le surplus total ? Commenter.');
    const S = [];
    const qmin = Math.sqrt(2 * F);
    S.push(boite('1. Les rendements d’échelle',
      `<p>Le coût moyen $CM(q) = \\frac{q}{2} + \\frac{${F}}{q}$ a pour dérivée $\\frac{1}{2} - \\frac{${F}}{q^{2}}$, négative tant que $q^{2} < 2\\times ${F}$. Il décroît donc jusqu’à $q = \\sqrt{2F} = ${texN(qmin, 2)}$, où il égale le coût marginal $C_{m}(q) = q$, puis croît : les rendements d’échelle sont croissants en deçà de cette taille, sous l’effet du coût fixe, et décroissants au-delà, sous l’effet du coût variable convexe. Sans coût fixe, ils seraient décroissants partout.</p>`));
    const Qc = n * qc, CSc = Qc * Qc / 2, pic = qc * qc / 2 - F, Wc = CSc + n * pic;
    S.push(boite('2. L’équilibre concurrentiel',
      `<p>Chaque entreprise égalise le prix et son coût marginal, $p = q_{i}$ : l’offre totale est $${n}p$, et l’équilibre $${n}p = ${al} - p$ donne :</p>`
      + formule(`p^{c} = q_{i}^{c} = \\frac{${al}}{${n + 1}} = ${qc}, \\qquad Q^{c} = ${Qc}, \\qquad \\pi^{c} = p^{c}q^{c} - \\frac{1}{2}\\left(q^{c}\\right)^{2} - F = ${texN(qc * qc / 2, 2)} - ${F} = ${texS(pic, 2)}`)
      + `<p>Le surplus des consommateurs vaut $\\frac{(Q^{c})^{2}}{2} = ${texN(CSc, 2)}$ et le surplus total ${numN(Wc, 2)}.</p>`
      + `<p>Le profit concurrentiel est positif tant que $F \\leq \\widehat{F} = \\frac{1}{2}\\left(\\frac{${al}}{${n + 1}}\\right)^{2} = ${texN(d.Ch, 2)}$. ${F > d.Ch ? `Ici $F = ${F} > \\widehat{F}$ : vendre au coût marginal ne couvre pas le coût fixe, et les entreprises sortiraient du marché. C’est la situation du monopole naturel, où la tarification au coût marginal exige une compensation des coûts fixes.` : `Ici $F = ${F} \\leq \\widehat{F}$ : la tarification concurrentielle est viable, le coût marginal étant au-dessus du coût moyen à cette échelle.`}</p>`));
    const Qk = n * qk, pk = al - Qk, CSk = Qk * Qk / 2, pik = pk * qk - qk * qk / 2 - F, Wk = CSk + n * pik, DWL = Wc - Wk;
    S.push(boite('3. L’équilibre de Cournot',
      `<p>L’entreprise $i$ maximise $\\left(${al} - q_{i} - Q_{-i}\\right)q_{i} - \\frac{1}{2}q_{i}^{2} - F$. Sa dérivée par rapport à $q_{i}$ comprend trois termes : le prix, $${al} - q_{i} - Q_{-i}$, la baisse du prix sur les unités vendues, $-q_{i}$, et le coût marginal, $-q_{i}$. La condition du premier ordre, $${al} - Q_{-i} - 3q_{i} = 0$, donne la fonction de réaction $q_{i} = \\frac{${al} - Q_{-i}}{3}$. À l’équilibre symétrique, toutes les entreprises produisent la même quantité $q$, si bien que $Q_{-i} = ${n - 1 === 1 ? '' : n - 1}q$ ; l’équation $3q = ${al} - ${n - 1 === 1 ? '' : n - 1}q$ donne $${n + 2}q = ${al}$ :</p>`
      + formule(`q^{k} = \\frac{${al}}{${n + 2}} = ${qk}, \\qquad Q^{k} = ${Qk}, \\qquad p^{k} = ${pk}, \\qquad \\pi^{k} = ${pk}\\times ${qk} - \\frac{1}{2}\\times ${qk}^{2} - ${F} = ${texS(pik, 2)}`)
      + `<p>Le surplus des consommateurs tombe à ${numN(CSk, 2)} et le surplus total à ${numN(Wk, 2)}. La perte sèche, qui ne dépend pas du coût fixe, vaut :</p>`
      + formule(`PS = W^{c} - W^{k} = ${texN(Wc, 2)} - ${texN(Wk, 2)} = ${texN(DWL, 2)}`)
      + `<p>Le prix dépasse le coût marginal ($${pk} > ${qk}$) : chaque entreprise restreint sa production parce qu’elle internalise l’effet de sa propre offre sur le prix.${F > d.Ch ? ` ${pik >= 0 ? 'Avec ce coût fixe, seul l’équilibre de Cournot est viable sans aide publique : le pouvoir de marché finance le coût fixe.' : 'Même l’équilibre de Cournot ne couvre pas ici le coût fixe.'}` : ''}</p>`));
    const s = qc, T = 1.5 * qc * qc - 1.5 * qk * qk, net = s * qc - T;
    S.push(boite('4. La subvention à la production',
      `<p>Avec la subvention, la condition du premier ordre devient $${al} - Q_{-i} - 3q_{i} + s = 0$, d’où $q = \\frac{${al} + s}{${n + 2}}$. Elle égale la quantité concurrentielle ${qc} pour :</p>`
      + formule(`s = ${n + 2}\\times ${qc} - ${al} = ${s}`)
      + `<p>À la quantité concurrentielle, la subvention unitaire compense exactement l’écart entre le prix et la recette marginale de l’entreprise, $-q_{i}\\,\\frac{\\partial p}{\\partial q_{i}} = q_{i}$. Le terme forfaitaire $T$ ne modifie pas les décisions de production : il sert à répartir les gains.</p>`
      + `<p>Avec la subvention, chaque entreprise gagne $p^{c}q^{c} - \\frac{1}{2}(q^{c})^{2} - F + s\\,q^{c} - T = ${texN(1.5 * qc * qc - F, 2)} - T$. Pour retrouver le profit de Cournot (${numN(pik, 2)}), il faut $T = ${texN(T, 2)}$. L’État verse alors à chaque entreprise ${numN(net, 2)} net, soit ${numN(n * net, 2)} au total, et les consommateurs gagnent $${texN(CSc, 2)} - ${texN(CSk, 2)} = ${texN(CSc - CSk, 2)}$ : le gain net, ${numN(CSc - CSk - n * net, 2)}, égale la perte sèche supprimée. La mesure est neutre au sens de Pareto pour les entreprises et améliore la situation des consommateurs plus qu’elle ne coûte aux contribuables.</p>`
      + `<p>Sans terme forfaitaire ($T = 0$), la subvention ne crée aucune perte sèche si elle est financée sans distorsion : le versement de ${numN(n * s * qc, 2)} n’est qu’un transfert des contribuables vers les entreprises. Si chaque euro prélevé coûte $1 + \\lambda$ euros à l’économie, la perte vaut $\\lambda$ fois le montant net versé, ce qui plaide pour un $T$ élevé.</p>`
      + methode('<p>La subvention à la production est l’instrument du premier rang contre le pouvoir de marché dans un oligopole, mais elle suppose que l’État connaisse la demande et les coûts, et elle transfère des ressources vers les entreprises : c’est pourquoi la politique de la concurrence lui préfère en pratique la lutte contre les ententes et le contrôle des concentrations.</p>')));
    if (niv === '2') {
      const Ne = d.Ne, Ns = d.Ns;
      S.push(boite('5. Entrée libre et nombre optimal d’entreprises',
        `<p>Avec $N$ entreprises au prix concurrentiel, chacune produit $\\frac{${al}}{N + 1}$ et gagne $\\frac{1}{2}\\left(\\frac{${al}}{N + 1}\\right)^{2} - ${F}$. L’entrée se poursuit tant que ce profit reste positif, soit $N + 1 \\leq \\frac{${al}}{\\sqrt{2\\times ${F}}} = ${texN(al / Math.sqrt(2 * F), 2)}$ : <b>${Ne} entreprise${Ne > 1 ? 's' : ''}</b> à l’équilibre de long terme.</p>`
        + `<p>Le surplus total vaut $W(N) = \\frac{N\\times ${al}^{2}}{2(N + 1)} - N\\times ${F}$, et l’entrée de la $N$-ième entreprise l’accroît de $\\frac{${al}^{2}}{2N(N + 1)} - ${F}$. Ce gain social dépasse le profit de l’entrant, $\\frac{${al}^{2}}{2(N + 1)^{2}} - ${F}$, car l’entrée abaisse le prix au bénéfice des consommateurs, gain que l’entrant ne s’approprie pas. Le nombre optimal est le plus grand $N$ tel que $N(N + 1) \\leq \\frac{${al}^{2}}{2\\times ${F}} = ${texN(al * al / (2 * F), 2)}$, soit <b>${Ns} entreprise${Ns > 1 ? 's' : ''}</b>.</p>`
        + `<p>${Ns > Ne ? 'L’entrée est donc insuffisante' : 'Les deux nombres coïncident ici, mais l’entrée ne peut jamais être excessive'} lorsque les prix sont concurrentiels. Avec une concurrence à la Cournot, au contraire, l’entrant prend une partie de ses ventes à ses concurrents sans accroître d’autant la production totale, et l’entrée libre peut devenir excessive : c’est le résultat de Mankiw et Whinston (1986).</p>`));
    }
    S.push(plusLoin('<p>Le sujet d’origine compare ensuite cet oligopole à un monopole naturel à coût marginal constant, puis étudie la régulation d’un monopole en information complète et incomplète : ces questions sont traitées dans la page consacrée au monopole naturel et aux services publics.</p>'));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

/* Générateur mon4 : demande de monnaie de Baumol et Tobin */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 20000) {
      d = { Y: pick([12000, 14400, 18000, 21600, 24000, 28800, 36000]), i: pick([1, 1.5, 2, 2.5, 3, 4]), n: pick([6, 8, 10, 12, 15, 18, 24]) };
      d.b = d.i / 100 * d.Y / (2 * d.n * d.n);
      ok = d.b >= 0.3 && d.b <= 5 && Math.abs(arr(d.b, 2) - d.b) < 1e-9;
    }
    const i = d.i / 100, M = d.Y / (2 * d.n), C = d.b * d.n + i * M, k = pick([4, 9]), n2 = d.n * Math.sqrt(k), M2 = M / Math.sqrt(k), i2 = d.i * k;
    const contexte = `Une personne dépense ${num(d.Y)} euros par an, à un rythme régulier. Elle garde son argent sur un livret qui rapporte ${pc(d.i, 1)} par an et retire à intervalles réguliers la somme dont elle a besoin jusqu’au retrait suivant. Chaque retrait lui coûte ${num(d.b, 2)} euro${d.b >= 2 ? 's' : ''}, temps passé compris.`;
    const questions = [
      'Elle effectue $n$ retraits par an. Quelle est son encaisse moyenne ? Exprimer le coût annuel de la détention de monnaie.',
      'Déterminer le nombre optimal de retraits, l’encaisse moyenne et le coût total. Que remarque-t-on ?',
      `Le taux du livret est multiplié par ${num(k)}. Que devient l’encaisse moyenne ? Quelle est l’élasticité de la demande de monnaie au taux d’intérêt ?`,
      'Ses dépenses doublent, au taux et au coût initiaux. Son encaisse double-t-elle ? Que se passe-t-il si tous les prix doublent, y compris le coût d’un retrait ?',
      'Quel effet le paiement par téléphone et les virements instantanés ont-ils sur la demande de billets ? Pourquoi la quantité de billets en circulation dans la zone euro a-t-elle pourtant fortement augmenté depuis 2002 ?'
    ];
    const s = [];
    s.push(boite('1. Le coût de la détention de monnaie',
      `<p>Chaque retrait est de $\\frac{${texN(d.Y, 0)}}{n}$ euros, dépensés peu à peu : l’encaisse passe de ce montant à zéro, et vaut en moyenne la moitié, $M = \\frac{${texN(d.Y, 0)}}{2n}$. Détenir de la monnaie coûte de deux façons, les retraits et les intérêts perdus :</p>`
      + formule(`\\begin{aligned}C(n) &= ${texN(d.b, 2)}\\,n+${texN(i, 4)}\\times\\frac{${texN(d.Y, 0)}}{2n}\\\\ &= ${texN(d.b, 2)}\\,n+\\frac{${texN(i * d.Y / 2, 2)}}{n}\\end{aligned}`)));
    s.push(boite('2. L’arbitrage optimal',
      `<p>Le premier terme augmente avec $n$, le second diminue. La dérivée s’annule lorsque $${texN(d.b, 2)} = \\frac{${texN(i * d.Y / 2, 2)}}{n^2}$ :</p>`
      + formule(`n^* = \\sqrt{\\frac{${texN(i * d.Y / 2, 2)}}{${texN(d.b, 2)}}} = ${texN(d.n, 0)}`)
      + `<p>L’encaisse moyenne est de $\\frac{${texN(d.Y, 0)}}{2\\times ${texN(d.n, 0)}} = ${texN(M, 2)}$ euros. Les retraits coûtent $${texN(d.b, 2)}\\times ${texN(d.n, 0)} = ${texN(d.b * d.n, 2)}$ euros et les intérêts perdus $${texN(i, 4)}\\times ${texN(M, 2)} = ${texN(i * M, 2)}$ euros : les deux coûts sont égaux à l’optimum, et le total est de ${numN(C, 2)} euros par an.</p>`));
    s.push(boite('3. Le taux d’intérêt',
      `<p>En général, $M^* = \\sqrt{\\frac{bY}{2i}}$, où $b$ est le coût d’un retrait. Avec un taux de ${pc(i2, 1)}, le nombre de retraits est multiplié par $\\sqrt{${texN(k, 0)}} = ${texN(Math.sqrt(k), 0)}$ et passe à ${num(n2)}, et l’encaisse moyenne tombe à ${numN(M2, 2)} euros.</p>`
      + `<p>L’exposant de $i$ dans la formule est $-\\frac{1}{2}$ : l’élasticité de la demande de monnaie au taux d’intérêt est de −0,5. Même la monnaie détenue pour les transactions dépend donc du taux d’intérêt, alors que Keynes réservait cet effet au motif de spéculation.</p>`));
    s.push(boite('4. Le revenu et les prix',
      `<p>Lorsque les dépenses doublent, l’encaisse est multipliée par $\\sqrt{2}\\approx 1{,}41$ et passe à ${numN(M * Math.SQRT2, 2)} euros : l’élasticité au revenu est de 0,5. Il existe des économies d’échelle dans la gestion de la monnaie, si bien qu’une même masse de dépenses demande moins de monnaie si elle est concentrée entre peu de mains.</p>`
      + `<p>Si tous les prix doublent, $Y$ et $b$ sont multipliés par 2, donc $bY$ par 4 et $M^*$ par 2 : l’encaisse réelle ne change pas. La demande porte sur du pouvoir d’achat, non sur un nombre de billets.</p>`));
    s.push(boite('5. Les nouveaux moyens de paiement',
      `<p>Ils abaissent le coût $b$ de la conversion entre l’épargne et les moyens de paiement, donc l’encaisse optimale : si $b$ était divisé par 4, l’encaisse serait divisée par 2. Le modèle explique bien le recul des billets dans les achats courants.</p>`
      + `<p>Il n’explique pas leur circulation totale, parce qu’il ne considère que les transactions. Une grande partie des billets est thésaurisée, par précaution ou par goût de l’anonymat, ou détenue hors de la zone euro. La faiblesse des taux d’intérêt pendant les années 2010 a en outre rendu cette détention presque gratuite.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

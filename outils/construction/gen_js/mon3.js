/* Générateur mon3 : banque, liquidité et panique (Diamond et Dybvig) */
const GEN = {
  construire: function (o) {
    let d, ok = false, g = 0;
    while (!ok && g++ < 5000) {
      d = { z: pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5]), la: pick([0.2, 0.25, 0.3, 0.4, 0.5]), N: randInt(2, 20) * 100, dep: pick([1, 5, 10, 20]) };
      d.R = d.z * d.z;
      d.c1 = 1 / (d.la + (1 - d.la) / d.z); d.c2 = d.z * d.c1;
      ok = d.c1 > 1.03 && d.c2 < d.R;
    }
    const ns = (d.R - d.c1) / (d.c1 * (d.R - 1)), u = (a, b) => -(d.la / a + (1 - d.la) / b);
    const uA = u(1, d.R), uB = u(d.c1, d.c2), servis = 1 / d.c1;
    const contexte = `Chaque ménage dispose de 1 et vit trois dates, 0, 1 et 2. À la date 0, il peut placer son avoir dans un projet qui rapporte ${numN(d.R, 4)} par unité à la date 2, mais seulement 1 s’il est interrompu à la date 1. À la date 1, une fraction $\\lambda = ${texN(d.la, 2)}$ des ménages, tirée au hasard, apprend qu’elle doit consommer immédiatement (ménages impatients) ; les autres consomment à la date 2 (ménages patients). L’utilité d’une consommation $c$ est $u(c) = -\\frac{1}{c}$.`;
    const questions = [
      'Que consomme chaque type de ménage s’il investit seul ? Calculer l’utilité espérée à la date 0.',
      'Une banque collecte tous les avoirs et promet $c_1$ à qui retire à la date 1 et $c_2$ à qui attend la date 2. Écrire la contrainte de la banque et déterminer le contrat optimal.',
      'Vérifier que les ménages patients n’ont pas intérêt à retirer à la date 1 si les autres patients attendent. Comparer l’utilité à celle de la question 1.',
      'Que se passe-t-il si tous les ménages se présentent à la date 1 ? À partir de quelle proportion de retraits un ménage patient a-t-il intérêt à retirer lui aussi ?',
      'Comment l’assurance des dépôts supprime-t-elle la panique ? Quel est son coût ?'
    ];
    const s = [];
    s.push(boite('1. L’autarcie',
      `<p>Un ménage isolé investit tout. S’il est impatient, il interrompt son projet et consomme 1 ; s’il est patient, il attend et consomme ${numN(d.R, 4)}. Son utilité espérée vaut :</p>`
      + formule(`U_A = -\\left(\\frac{${texN(d.la, 2)}}{1}+\\frac{${texN(1 - d.la, 2)}}{${texN(d.R, 4)}}\\right) \\approx ${texN(uA, 4)}`)
      + `<p>Le ménage supporte un risque important : sa consommation dépend du hasard qui le rend impatient ou patient, et aucun marché ne l’assure, puisque son type n’est connu que de lui.</p>`));
    s.push(boite('2. Le contrat de dépôt optimal',
      `<p>La loi des grands nombres permet à la banque de savoir qu’une fraction $\\lambda$ des déposants retirera à la date 1. Elle interrompt $\\lambda c_1$ de projets et laisse le reste, $1-\\lambda c_1$, rapporter ${numN(d.R, 4)}, ce qui doit suffire à payer les patients : $(1-\\lambda)c_2 = ${texN(d.R, 4)}\\,(1-\\lambda c_1)$, c’est-à-dire :</p>`
      + formule(`${texN(d.la, 2)}\\,c_1+\\frac{${texN(1 - d.la, 2)}\\,c_2}{${texN(d.R, 4)}} = 1`)
      + `<p>Une unité de moins à la date 1 donne ${numN(d.R, 4)} unités à la date 2. À l’optimum, ce transfert ne change plus l’utilité, soit $u'(c_1) = ${texN(d.R, 4)}\\,u'(c_2)$. Comme $u'(c) = \\frac{1}{c^2}$, on obtient $\\frac{c_2}{c_1} = \\sqrt{${texN(d.R, 4)}} = ${texN(d.z, 2)}$. En reportant dans la contrainte :</p>`
      + formule(`c_1\\left(${texN(d.la, 2)}+\\frac{${texN(1 - d.la, 2)}}{${texN(d.z, 2)}}\\right) = 1 \\implies c_1 \\approx ${texN(d.c1, 3)},\\quad c_2 \\approx ${texN(d.c2, 3)}`)
      + `<p>Les impatients reçoivent plus que leur mise et les patients moins que ${numN(d.R, 4)} : la banque assure les ménages contre le risque d’avoir besoin de leur argent trop tôt.</p>`));
    s.push(boite('3. Le bon équilibre',
      `<p>Un ménage patient qui attend reçoit ${numN(d.c2, 3)}, plus que les ${numN(d.c1, 3)} qu’il obtiendrait en retirant : si les autres patients attendent, il attend aussi. Seuls les impatients retirent, la banque tient ses promesses, et l’utilité espérée vaut $-\\left(\\frac{${texN(d.la, 2)}}{${texN(d.c1, 3)}}+\\frac{${texN(1 - d.la, 2)}}{${texN(d.c2, 3)}}\\right)\\approx ${texN(uB, 4)}$, contre ${numN(uA, 4).replace('-', '−')} en autarcie : la banque améliore le sort de tous à la date 0.</p>`));
    s.push(boite('4. La panique',
      `<p>Si tous se présentent à la date 1, la banque doit ${numN(d.c1, 3)} par déposant alors que tous ses projets interrompus ne valent que 1 par déposant. Elle ne peut servir que les premiers arrivés, soit une fraction $\\frac{1}{${texN(d.c1, 3)}}\\approx ${texN(100 * servis, 0)}\\ \\%$ ; les autres ne reçoivent rien.</p>`
      + `<p>Supposons qu’une fraction $n$ des déposants retire. Il reste $1-n c_1$ de projets, qui rapportent en tout $${texN(d.R, 4)}\\,(1-nc_1)$ à partager entre les $1-n$ qui ont attendu. Un patient préfère retirer si cette part est inférieure à $c_1$ :</p>`
      + formule(`\\frac{${texN(d.R, 4)}\\,(1-n\\,c_1)}{1-n} < c_1 \\iff n > \\frac{${texN(d.R, 4)}-c_1}{c_1\\,(${texN(d.R, 4)}-1)} \\approx ${texN(100 * ns, 0)}\\ \\%`)
      + `<p>Il suffit donc que ${numN(100 * (ns - d.la), 0)} % des déposants, en plus des ${numN(100 * d.la, 0)} % d’impatients, prennent peur pour que tous les autres aient raison de les imiter. La panique est auto-réalisatrice : elle peut frapper une banque parfaitement solvable, simplement parce que chacun croit que les autres vont retirer.</p>`));
    s.push(boite('5. L’assurance des dépôts',
      `<p>Si l’État garantit à chaque déposant patient qu’il recevra au moins $c_1$ quoi que fassent les autres, il n’a plus de raison de courir au guichet. La panique disparaît et la garantie n’a jamais à être versée. Un prêteur en dernier ressort, qui avance des liquidités à la banque contre ses projets non échus, joue le même rôle.</p>`
      + `<p>Le coût est l’aléa moral : assurés de retrouver leur argent, les déposants ne surveillent plus la banque, qui peut prendre davantage de risques. C’est pourquoi la garantie est plafonnée, à 100 000 euros par déposant et par banque dans l’Union européenne, financée par les banques, et accompagnée d’exigences de fonds propres et de liquidité.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: s.join('') };
  }
};

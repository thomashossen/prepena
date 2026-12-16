/* Générateur int4 : le modèle de Mundell-Fleming (petite économie ouverte, parfaite mobilité des capitaux) */
const GEN = {
  construire: function (o) {
    const regime = o.regime === 'auto' ? pick(['flex', 'fixe']) : o.regime;
    let p, ok = false, g = 0;
    while (!ok && g++ < 500) {
      p = {};
      p.c = pick([0.6, 0.7, 0.75, 0.8]); p.m = pick([0.1, 0.15, 0.2, 0.25]);
      p.b = pick([10, 20, 25, 40]); p.h = pick([50, 100, 150, 200]);
      p.k = pick([0.25, 0.5]); p.l = pick([20, 25, 50]);
      p.C0 = randInt(4, 12) * 10; p.I0 = randInt(10, 25) * 10; p.NX0 = randInt(-6, 3) * 10;
      p.G = randInt(15, 30) * 10; p.T = randInt(12, 30) * 10; p.rs = pick([2, 3, 4, 5]);
      p.dG = pick([-40, -20, 20, 30, 40, 50]); p.dM = pick([-20, -10, 10, 15, 20, 25]);
      p.drs = pick([1, 2]);
      p.e0 = 1;
      if (regime === 'flex') {
        p.M = randInt(20, 60) * 10;
        p.Y = (p.M + p.l * p.rs) / p.k;
        p.e = (p.Y * (1 - p.c + p.m) - p.C0 + p.c * p.T - p.I0 + p.b * p.rs - p.G - p.NX0) / p.h;
        ok = p.e > 0.6 && p.e < 1.6 && p.Y > 400 && p.Y < 4000 && Math.abs(p.e * 100 - Math.round(p.e * 100)) < 1e-9;
      } else {
        p.eb = pick([0.8, 1, 1.2, 1.5]);
        p.A = p.C0 - p.c * p.T + p.I0 - p.b * p.rs + p.G + p.NX0 + p.h * p.eb;
        p.Y = p.A / (1 - p.c + p.m);
        p.M = p.k * p.Y - p.l * p.rs;
        ok = p.Y > 400 && p.Y < 4000 && p.M > 50 && Math.abs(p.Y * 10 - Math.round(p.Y * 10)) < 1e-9;
      }
    }
    p.NX = p.NX0 + p.h * (regime === 'flex' ? p.e : p.eb) - p.m * p.Y;
    const mult = 1 / (1 - p.c + p.m);
    const contexte = `On considère une petite économie ouverte à prix fixes ($P = P^{*} = 1$), dont le taux de change nominal $e$ (prix de la devise en monnaie nationale) est aussi le taux de change réel. Les capitaux sont parfaitement mobiles : le taux d’intérêt national est égal au taux mondial, $r = r^{*} = ${p.rs}$ (en %). L’économie est décrite par les équations suivantes, en milliards :`;
    const eqs = formule(`\\begin{aligned} C &= ${p.C0} + ${texN(p.c, 2)}\\,(Y - T), & T &= ${p.T}, & G &= ${p.G},\\\\ I &= ${p.I0} - ${p.b}\\,r, & NX &= ${texN(p.NX0, 0)} + ${p.h}\\,e - ${texN(p.m, 2)}\\,Y, & \\frac{M}{P} &= ${texN(p.k, 2)}\\,Y - ${p.l}\\,r. \\end{aligned}`);
    const tableau = eqs + (regime === 'flex'
      ? `<p>Le change est flexible ; la banque centrale fixe l’offre de monnaie à $M = ${p.M}$.</p>`
      : `<p>La banque centrale maintient un change fixe à $\\bar e = ${texN(p.eb, 2)}$ en intervenant sur le marché des changes ; l’offre de monnaie s’ajuste en conséquence.</p>`);
    const questions = regime === 'flex' ? [
      'Calculer la production, le taux de change et les exportations nettes d’équilibre.',
      `Le gouvernement ${p.dG > 0 ? 'accroît' : 'réduit'} ses dépenses de ${num(Math.abs(p.dG))} (${p.dG > 0 ? 'relance' : 'consolidation'}). Calculer le nouvel équilibre et commenter.`,
      `Partant de l’équilibre initial, la banque centrale ${p.dM > 0 ? 'accroît' : 'réduit'} l’offre de monnaie de ${num(Math.abs(p.dM))}. Calculer le nouvel équilibre et décomposer la variation de la demande.`,
      `Le taux d’intérêt mondial augmente de ${p.drs} point${p.drs > 1 ? 's' : ''}. Quels en sont les effets ? Commenter le résultat, apparemment paradoxal, au regard du cycle financier mondial.`
    ] : [
      'Calculer la production, les exportations nettes et l’offre de monnaie d’équilibre.',
      `Le gouvernement ${p.dG > 0 ? 'accroît' : 'réduit'} ses dépenses de ${num(Math.abs(p.dG))}. Calculer le nouvel équilibre et la variation des réserves de change nécessaire au maintien de la parité.`,
      `La banque centrale tente ${p.dM > 0 ? 'd’accroître' : 'de réduire'} l’offre de monnaie de ${num(Math.abs(p.dM))} par ${p.dM > 0 ? 'un achat' : 'une vente'} de titres. Que se passe-t-il ?`,
      `Les autorités dévaluent la monnaie de 10 %. Calculer le nouvel équilibre et comparer l’efficacité de la dévaluation à celle d’une relance budgétaire de même effet sur la production.`
    ];
    const S = [];
    if (regime === 'flex') {
      S.push(boite('1. L’équilibre initial',
        `<p>Avec $r = r^{*}$, l’équilibre du marché de la monnaie détermine seul la production :</p>`
        + formule(`Y = \\frac{M + ${p.l}\\,r^{*}}{${texN(p.k, 2)}} = \\frac{${p.M} + ${p.l}\\times ${p.rs}}{${texN(p.k, 2)}} = ${texN(p.Y, 2)}`)
        + `<p>L’équilibre du marché des biens, $Y = C + I + G + NX$, détermine alors le change :</p>`
        + formule(`\\begin{aligned} e &= \\frac{(1 - c + m)Y - C_0 + cT - I_0 + b\\,r^{*} - G - NX_0}{h} \\\\ &= \\frac{${texN(1 - p.c + p.m, 2)}\\times ${texN(p.Y, 2)} - ${p.C0} + ${texN(p.c * p.T, 2)} - ${p.I0} + ${texN(p.b * p.rs, 0)} - ${p.G} ${texS(-p.NX0, 0)}}{${p.h}} = ${texN(p.e, 2)} \\end{aligned}`)
        + `<p>Les exportations nettes valent $NX = ${texN(p.NX0, 0)} + ${p.h}\\times ${texN(p.e, 2)} - ${texN(p.m, 2)}\\times ${texN(p.Y, 2)} = ${texN(p.NX, 2)}$.</p>`));
      const de = -p.dG / p.h;
      S.push(boite('2. La politique budgétaire',
        `<p>La production reste fixée par l’équilibre monétaire, qui ne dépend pas de $G$ : $\\Delta Y = 0$. Pour que le marché des biens reste équilibré, la hausse de $G$ doit être exactement compensée par une baisse des exportations nettes : $\\Delta NX = -\\Delta G = ${texS(-p.dG, 0)}$. Comme $Y$ ne varie pas, cela passe par le change : $h\\,\\Delta e = -\\Delta G$, soit $\\Delta e = ${texS(de, 3)}$ (le change passe à ${numN(p.e + de, 3)}).</p>`
        + `<p>${p.dG > 0 ? 'La relance provoque une <b>appréciation</b> de la monnaie : la demande accrue de monnaie tend à faire monter le taux d’intérêt, ce qui attire les capitaux et apprécie le change jusqu’à ce que les exportations nettes aient diminué d’autant que les dépenses publiques ont augmenté.' : 'La consolidation provoque une <b>dépréciation</b> de la monnaie, qui stimule les exportations nettes d’autant que les dépenses publiques ont baissé.'} L’éviction est totale : en changes flexibles avec parfaite mobilité des capitaux, <b>la politique budgétaire est inefficace</b> sur la production ; elle ne modifie que la composition de la demande.</p>`));
      const dY = p.dM / p.k, de2 = (1 - p.c + p.m) * dY / p.h;
      S.push(boite('3. La politique monétaire',
        `<p>La production augmente de $\\Delta Y = \\Delta M/k = ${texN(p.dM, 0)}/${texN(p.k, 2)} = ${texS(dY, 2)}$. Le marché des biens impose $\\Delta Y = c\\,\\Delta Y + \\Delta NX$, d’où $\\Delta NX = (1-c)\\Delta Y = ${texS((1 - p.c) * dY, 2)}$, obtenu par une ${dY > 0 ? 'dépréciation' : 'appréciation'} : $h\\,\\Delta e = (1-c+m)\\Delta Y$, soit $\\Delta e = ${texS(de2, 3)}$.</p>`
        + `<p>La variation de la demande se décompose en $\\Delta C = c\\,\\Delta Y = ${texS(p.c * dY, 2)}$ et $\\Delta NX = ${texS((1 - p.c) * dY, 2)}$ ; l’investissement ne varie pas, car le taux reste égal au taux mondial. ${dY > 0 ? 'L’expansion monétaire tend à faire baisser le taux, ce qui provoque des sorties de capitaux et déprécie le change : c’est par ce canal, et non par celui du taux, qu’elle agit. Elle est pleinement efficace, mais elle accroît la demande nationale en partie aux dépens des partenaires, dont les exportations nettes diminuent : on parle de politique de « chacun pour soi ».' : 'La restriction monétaire agit symétriquement, par une appréciation du change.'}</p>`));
      const dY3 = p.l * p.drs / p.k, de3 = ((1 - p.c + p.m) * dY3 + p.b * p.drs) / p.h;
      S.push(boite('4. Une hausse du taux mondial',
        `<p>À offre de monnaie inchangée, la hausse du taux réduit la demande de monnaie ; l’équilibre monétaire exige une hausse de la production : $\\Delta Y = \\frac{l\\,\\Delta r^{*}}{k} = ${texS(dY3, 2)}$. Le marché des biens donne $h\\,\\Delta e = (1-c+m)\\Delta Y + b\\,\\Delta r^{*}$, soit $\\Delta e = ${texS(de3, 3)}$ : ${p.drs > 0 ? 'la monnaie se <b>déprécie</b>, et la hausse des exportations nettes fait plus que compenser la baisse de l’investissement.' : 'la monnaie s’apprécie et la production diminue.'}</p>`
        + `<p>${p.drs > 0 ? 'Le modèle prédit donc qu’un resserrement monétaire américain serait expansionniste pour une petite économie en change flexible. L’expérience des pays émergents est souvent inverse : une hausse des taux américains provoque des sorties de capitaux, une dépréciation qui alourdit les dettes libellées en dollars et un resserrement des conditions financières. Rey a montré que le cycle financier mondial, piloté par la politique monétaire américaine, se transmet ainsi même aux pays en change flexible, ce que le modèle, qui ignore les effets de bilan et les primes de risque, ne capte pas.' : 'Une baisse des taux mondiaux exerce les effets inverses dans le modèle ; en pratique, elle s’accompagne souvent d’entrées de capitaux et d’un assouplissement des conditions financières dans les pays émergents.'}</p>`));
    } else {
      S.push(boite('1. L’équilibre initial',
        `<p>Le change étant fixé, l’équilibre du marché des biens détermine la production, avec le multiplicateur de l’économie ouverte $\\frac{1}{1-c+m} = ${texN(mult, 3)}$ :</p>`
        + formule(`Y = \\frac{C_0 - cT + I_0 - b\\,r^{*} + G + NX_0 + h\\,\\bar e}{1 - c + m} = \\frac{${texN(p.A, 2)}}{${texN(1 - p.c + p.m, 2)}} = ${texN(p.Y, 2)}`)
        + `<p>Les exportations nettes valent $NX = ${texN(p.NX0, 0)} + ${p.h}\\times ${texN(p.eb, 2)} - ${texN(p.m, 2)}\\times ${texN(p.Y, 2)} = ${texN(p.NX, 2)}$, et l’offre de monnaie doit égaler la demande au taux mondial : $M = ${texN(p.k, 2)}\\times ${texN(p.Y, 2)} - ${p.l}\\times ${p.rs} = ${texN(p.M, 2)}$.</p>`));
      const dY = p.dG * mult;
      S.push(boite('2. La politique budgétaire',
        `<p>La production augmente de $\\Delta Y = \\frac{\\Delta G}{1-c+m} = ${texS(dY, 2)}$ : le multiplicateur joue pleinement, car le taux d’intérêt ne varie pas et il n’y a pas d’éviction. Les exportations nettes varient de $-m\\,\\Delta Y = ${texS(-p.m * dY, 2)}$ (fuite par les importations).</p>`
        + `<p>La demande de monnaie augmente de $k\\,\\Delta Y = ${texS(p.k * dY, 2)}$. ${dY > 0 ? 'Elle tend à faire monter le taux d’intérêt, ce qui attire des capitaux et pousse le change à l’appréciation ; pour défendre la parité, la banque centrale achète des devises et émet de la monnaie : ses <b>réserves augmentent</b>' : 'Elle diminue, ce qui pousse le change à la dépréciation ; la banque centrale vend des devises et retire de la monnaie : ses <b>réserves diminuent</b>'} de ${numN(Math.abs(p.k * dY), 2)}. En changes fixes, <b>la politique budgétaire est pleinement efficace</b>, car la politique monétaire l’accompagne automatiquement.</p>`));
      S.push(boite('3. La politique monétaire',
        `<p>${p.dM > 0 ? 'L’achat de titres accroît l’offre de monnaie et tend à faire baisser le taux d’intérêt sous le taux mondial. Les capitaux sortent, ce qui pousse le change à la dépréciation. Pour défendre la parité, la banque centrale doit vendre des devises contre de la monnaie nationale, ce qui détruit la monnaie créée' : 'La vente de titres réduit l’offre de monnaie et tend à faire monter le taux d’intérêt au-dessus du taux mondial. Les capitaux affluent, ce qui pousse le change à l’appréciation. Pour défendre la parité, la banque centrale doit acheter des devises contre de la monnaie nationale, ce qui recrée la monnaie détruite'} : à l’équilibre, l’offre de monnaie revient à ${numN(p.M, 2)}, la production et le taux sont inchangés, et les réserves de change ont <b>${p.dM > 0 ? 'diminué' : 'augmenté'}</b> de ${num(Math.abs(p.dM))}. Seule la composition de l’actif de la banque centrale a changé (plus de titres, moins de devises).</p>`
        + `<p>En changes fixes avec parfaite mobilité des capitaux, <b>la politique monétaire autonome est impossible</b> : la banque centrale a renoncé à son instrument en échange de la stabilité du change. C’est l’un des sommets du triangle d’incompatibilité de Mundell. Une stérilisation des interventions ne peut être que temporaire, car le stock de réserves est fini.</p>`));
      const de = 0.1 * p.eb, dY2 = p.h * de * mult, dNX = p.h * de - p.m * dY2;
      S.push(boite('4. La dévaluation',
        `<p>Une dévaluation de 10 % porte le change à $\\bar e' = ${texN(p.eb * 1.1, 3)}$, soit $\\Delta \\bar e = ${texN(de, 3)}$. La production augmente de $\\Delta Y = \\frac{h\\,\\Delta \\bar e}{1-c+m} = ${texS(dY2, 2)}$ et les exportations nettes de $h\\,\\Delta\\bar e - m\\,\\Delta Y = ${texS(dNX, 2)}$. L’offre de monnaie s’accroît de $k\\,\\Delta Y = ${texS(p.k * dY2, 2)}$ par des achats de devises.</p>`
        + `<p>Une relance budgétaire de même effet sur la production, $\\Delta G = h\\,\\Delta \\bar e = ${texN(p.h * de, 2)}$, dégraderait les exportations nettes de $${texN(p.m * dY2, 2)}$ au lieu de les améliorer de $${texN(dNX, 2)}$ : la dévaluation agit sur la composition de la demande au profit des biens nationaux (politique de <b>déplacement de la dépense</b>), alors que la relance budgétaire augmente son niveau (politique de <b>variation de la dépense</b>). En contrepartie, la dévaluation renchérit les importations, détériore les termes de l’échange et entame la crédibilité de la parité.</p>`));
    }
    S.push(plusLoin(`<p>Avec une mobilité imparfaite des capitaux, la courbe BP est croissante et les conclusions sont atténuées : en changes flexibles, la relance budgétaire retrouve une efficacité partielle si la mobilité est faible, car le déficit commercial qu’elle crée l’emporte alors sur les entrées de capitaux et déprécie le change. Le modèle suppose en outre des prix fixes : à long terme, l’ajustement des prix rend la monnaie neutre sur la production.</p>`));
    return { contexte: contexte, tableau: tableau, info: '', questions: questions, corrige: S.join('') };
  }
};

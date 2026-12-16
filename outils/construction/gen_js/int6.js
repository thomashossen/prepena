/* Générateur int6 : soutenabilité de la dette extérieure d'un pays émergent */
const GEN = {
  construire: function (o) {
    const monnaie = o.monnaie === 'auto' ? pick(['locale', 'devise']) : o.monnaie;
    let d, ok = false, g = 0;
    while (!ok && g++ < 600) {
      d = {};
      d.b0 = randInt(30, 70);
      d.phi = monnaie === 'devise' ? pick([70, 80, 90]) : pick([10, 20, 30]);
      d.is = arr(rnd(4, 8), 1); d.il = arr(d.is + rnd(2, 6), 1);
      d.gam = arr(rnd(5, 10), 1); d.eps = arr(rnd(1, 4), 1);
      d.choc = pick([20, 25, 30, 40]); d.gam2 = arr(rnd(-2, 3), 1);
      d.x = arr(rnd(0.5, 2.5), 1);
      d.xpib = randInt(20, 40);              // exportations en % du PIB
      d.mat = pick([5, 6, 8, 10]);           // maturité moyenne (années)
      const f = d.phi / 100;
      d.A = (f * (1 + d.is / 100) * (1 + d.eps / 100) + (1 - f) * (1 + d.il / 100)) / (1 + d.gam / 100);
      d.xstar = (d.A - 1) * d.b0;
      d.A2 = (f * (1 + d.is / 100) * (1 + d.choc / 100) + (1 - f) * (1 + d.il / 100)) / (1 + d.gam2 / 100);
      d.b1 = d.A2 * d.b0 - d.x;
      d.A3 = (1 + d.il / 100) / (1 + d.gam2 / 100);
      d.b1loc = d.A3 * d.b0 - d.x;
      d.serv = d.b1 * (f * d.is / 100 + (1 - f) * d.il / 100) + d.b1 / d.mat;   // % du PIB
      d.servX = 100 * d.serv / d.xpib;
      ok = Math.abs(d.xstar) > 0.05;
    }
    const f = d.phi / 100;
    const pays = pick(['l’Andésie', 'la Marovie', 'le Sambéré', 'la Kélanie']);
    const contexte = `La dette extérieure publique de ${pays} représente ${d.b0} % du PIB, dont ${d.phi} % est libellée en dollars, au taux de ${numN(d.is, 1)} %, et le reste en monnaie nationale, au taux de ${numN(d.il, 1)} %. Le PIB nominal, en monnaie nationale, croît de ${numN(d.gam, 1)} % par an, et la monnaie se déprécie de ${numN(d.eps, 1)} % par an face au dollar. Les exportations représentent ${d.xpib} % du PIB et la maturité moyenne de la dette est de ${d.mat} ans, la dette étant amortie de façon linéaire et refinancée à l’identique.`;
    const info = `On note $d_t$ le ratio de la dette au PIB, $\\varphi$ la part libellée en dollars, $i^{*}$ et $i$ les taux sur la dette en dollars et en monnaie nationale, $\\epsilon$ le taux de dépréciation, $\\gamma$ le taux de croissance du PIB nominal et $x$ l’excédent extérieur hors intérêts, en pourcentage du PIB. On retient, à titre indicatif, un seuil de 15 % des exportations pour le service de la dette, celui du cadre de viabilité de la dette du FMI et de la Banque mondiale pour un pays à capacité d’endettement moyenne.`;
    const questions = [
      'Montrer que $d_{t+1} = \\frac{\\varphi(1+i^{*})(1+\\epsilon) + (1-\\varphi)(1+i)}{1+\\gamma}\\,d_t - x_{t+1}$.',
      'Quel excédent extérieur hors intérêts stabilise le ratio de dette ?',
      `Une crise provoque une dépréciation de ${d.choc} % en un an et la croissance du PIB nominal tombe à ${numN(d.gam2, 1)} %. Le pays dégage un excédent hors intérêts de ${numN(d.x, 1)} % du PIB. Calculer le ratio de dette à la fin de l’année. Que serait-il si toute la dette était libellée en monnaie nationale ?`,
      'Calculer le service de la dette (intérêts et amortissement) en pourcentage des exportations après la crise et le comparer au seuil indicatif. Quelles options s’offrent au pays ?'
    ];
    const S = [];
    S.push(boite('1. La dynamique de la dette',
      `<p>La dette en dollars $D^{*}$ évolue selon $D^{*}_{t+1} = (1+i^{*})D^{*}_t$ avant remboursement, et vaut $e_{t+1}D^{*}_{t+1}$ en monnaie nationale ; la dette en monnaie nationale $D^{L}$ évolue selon $D^{L}_{t+1} = (1+i)D^{L}_t$. L’excédent hors intérêts $X_{t+1}$ réduit la dette totale. En divisant par $Y_{t+1} = (1+\\gamma)Y_t$, avec $\\frac{e_{t+1}}{e_t} = 1+\\epsilon$, $\\frac{e_tD^{*}_t}{Y_t} = \\varphi d_t$ et $\\frac{D^{L}_t}{Y_t} = (1-\\varphi)d_t$ :</p>`
      + formule(`d_{t+1} = \\frac{\\varphi(1+i^{*})(1+\\epsilon) + (1-\\varphi)(1+i)}{1+\\gamma}\\,d_t - x_{t+1}`)
      + `<p>Le premier terme est le facteur d’accumulation de la dette : il dépend du coût de la dette, de la dépréciation, qui renchérit la part en devises, et de la croissance, qui en réduit le poids.</p>`));
    S.push(boite('2. L’excédent stabilisant',
      `<p>Avec les données, le facteur d’accumulation vaut :</p>`
      + formule(`A = \\frac{${texN(f, 2)}\\times ${texN(1 + d.is / 100, 3)}\\times ${texN(1 + d.eps / 100, 3)} + ${texN(1 - f, 2)}\\times ${texN(1 + d.il / 100, 3)}}{${texN(1 + d.gam / 100, 3)}} \\approx ${texN(d.A, 4)}`)
      + `<p>La dette est stable si $d_{t+1} = d_t$, soit $x^{*} = (A - 1)\\,d = (${texN(d.A, 4)} - 1)\\times ${d.b0} \\approx ${texN(d.xstar, 2)}$ % du PIB. ${d.xstar > 0 ? 'Le pays doit dégager un excédent hors intérêts : le coût effectif de la dette, dépréciation comprise, excède la croissance.' : 'Le pays peut se permettre un léger déficit hors intérêts : la croissance nominale excède le coût effectif de la dette.'}</p>`));
    S.push(boite('3. L’effet d’une crise de change',
      `<p>Avec une dépréciation de ${d.choc} % et une croissance de ${numN(d.gam2, 1)} %, le facteur d’accumulation devient :</p>`
      + formule(`A' = \\frac{${texN(f, 2)}\\times ${texN(1 + d.is / 100, 3)}\\times ${texN(1 + d.choc / 100, 2)} + ${texN(1 - f, 2)}\\times ${texN(1 + d.il / 100, 3)}}{${texN(1 + d.gam2 / 100, 3)}} \\approx ${texN(d.A2, 4)}`)
      + `<p>d’où $d_1 = ${texN(d.A2, 4)}\\times ${d.b0} - ${texN(d.x, 1)} \\approx ${texN(d.b1, 1)}$ % du PIB, soit une hausse de ${numN(d.b1 - d.b0, 1)} points malgré l’excédent dégagé. Si toute la dette était libellée en monnaie nationale, on aurait $d_1 = \\frac{${texN(1 + d.il / 100, 3)}}{${texN(1 + d.gam2 / 100, 3)}}\\times ${d.b0} - ${texN(d.x, 1)} \\approx ${texN(d.b1loc, 1)}$ % du PIB.</p>`
      + `<p>${d.phi >= 50 ? 'L’essentiel de la hausse provient de l’effet de change sur la dette en dollars : c’est le péché originel, qui transforme une crise de change en crise de dette.' : 'La part en dollars étant faible, l’effet de change reste limité : la dette en monnaie nationale, plus coûteuse en temps normal, protège le pays en cas de crise, le risque de change étant supporté par les créanciers.'}</p>`));
    S.push(boite('4. Le service de la dette',
      `<p>Le taux d’intérêt moyen vaut $${texN(f, 2)}\\times ${texN(d.is, 1)} + ${texN(1 - f, 2)}\\times ${texN(d.il, 1)} = ${texN(f * d.is + (1 - f) * d.il, 2)}$ %, et l’amortissement annuel $\\frac{1}{${d.mat}}$ de l’encours. Le service de la dette représente donc $${texN(d.b1, 1)}\\times\\left(${texN((f * d.is + (1 - f) * d.il) / 100, 4)} + \\frac{1}{${d.mat}}\\right) \\approx ${texN(d.serv, 2)}$ % du PIB, soit $\\frac{${texN(d.serv, 2)}}{${d.xpib}} \\approx ${texN(d.servX, 1)}$ % des exportations, ${d.servX > 15 ? 'au-dessus' : 'en dessous'} du seuil indicatif de 15 %.</p>`
      + `<p>${d.servX > 15 ? 'Le pays présente un risque élevé de surendettement. Il peut chercher à allonger la maturité de sa dette, ce qui réduit l’amortissement annuel, solliciter un programme du FMI qui lui apporte des financements à moindre coût en échange d’un ajustement, ou engager une restructuration avec ses créanciers, dans le cadre commun du G20 s’il y est éligible. Une dépréciation peut aussi accroître les exportations en monnaie nationale, ce qui atténue le ratio à moyen terme.' : 'Le service de la dette reste soutenable, mais la marge est étroite face à un nouveau choc : le pays a intérêt à allonger la maturité de sa dette et à accroître la part libellée en monnaie nationale.'}</p>`));
    S.push(plusLoin(`<p>Le ratio du service de la dette aux exportations doit être interprété avec prudence : une dépréciation accroît aussi la valeur des exportations en monnaie nationale, ce qui compense en partie la hausse du service de la dette en devises. Les analyses de viabilité complètent ces calculs par des tests de résistance et par l’examen des passifs implicites, comme les dettes des entreprises publiques.</p>`));
    return { contexte: contexte, tableau: '', info: info, questions: questions, corrige: S.join('') };
  }
};

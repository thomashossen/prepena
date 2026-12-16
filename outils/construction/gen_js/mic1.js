/* Générateur mic1 : espérance d'utilité, équivalent certain, prime de risque et assurance */
const GEN = {
  construire: function (o) {
    const u = (!o.utilite || o.utilite === 'auto') ? pick(['racine', 'log']) : o.utilite;
    const niv = (!o.niveau || o.niveau === 'auto') ? pick(['1', '2']) : o.niveau;
    let w1, w2, q, qTex;
    if (u === 'racine') {
      const a = pick([20, 30, 40, 50, 60]), b = a + pick([20, 30, 40, 50, 60]);
      w1 = a * a; w2 = b * b;
      q = pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    } else {
      const c = pick([[0.5, 4], [0.5, 9], [2 / 3, 8], [0.75, 16]]);
      const k = pick([1000, 1500, 2000, 2500, 3000]);
      w1 = k; w2 = k * c[1]; q = c[0];
    }
    const FR = { 0.5: ['\\frac{1}{2}', '\\frac{1}{2}'], 0.6: ['0{,}6', '0{,}4'], 0.75: ['\\frac{3}{4}', '\\frac{1}{4}'], 0.8: ['0{,}8', '0{,}2'], 0.9: ['0{,}9', '0{,}1'] };
    FR[2 / 3] = ['\\frac{2}{3}', '\\frac{1}{3}'];
    qTex = FR[q][0]; const pTex = FR[q][1];
    const p = 1 - q, L = w2 - w1;
    const U = u === 'racine' ? Math.sqrt : Math.log;
    const Uinv = u === 'racine' ? (x => x * x) : Math.exp;
    const E = q * w2 + (1 - q) * w1, EU = q * U(w2) + (1 - q) * U(w1), EC = Uinv(EU), pi = E - EC;
    const s2 = q * (1 - q) * L * L, AE = u === 'racine' ? 1 / (2 * E) : 1 / E, approx = 0.5 * AE * s2;
    const fair = p * L, pmax = w2 - EC;
    const metier = pick([['un artisan ébéniste', 'son atelier', 'un incendie'], ['une exploitante agricole', 'sa récolte', 'un épisode de grêle'], ['un commerçant', 'son stock', 'un dégât des eaux'], ['une viticultrice', 'sa vendange', 'un gel tardif']]);
    const Utex = u === 'racine' ? 'U(w) = \\sqrt{w}' : 'U(w) = \\ln w';
    const contexte = `${metier[0].charAt(0).toUpperCase() + metier[0].slice(1)} dispose d’un patrimoine de $${texN(w2, 0)}$ euros, dont une partie, ${metier[1]}, est exposée à ${metier[2]} : avec une probabilité $p = ${pTex}$, le sinistre survient et le patrimoine tombe à $${texN(w1, 0)}$ euros ; sinon, il reste égal à $${texN(w2, 0)}$ euros. Ses préférences face au risque sont représentées par l’espérance d’une fonction d’utilité $${Utex}$.`;
    const questions = [
      'Calculer l’espérance du patrimoine, son espérance d’utilité, l’équivalent certain de cette situation et la prime de risque. L’individu est-il averse au risque ?',
      'Une compagnie propose une assurance qui rembourse intégralement la perte en cas de sinistre. Calculer la prime actuarielle (prime pure), puis la prime maximale que l’individu est prêt à payer. En déduire le chargement maximal que la compagnie peut appliquer.',
      'Calculer les coefficients d’aversion absolue et relative au risque. Comparer la prime de risque exacte à l’approximation d’Arrow et Pratt calculée au point $E[w]$, et expliquer l’écart.'
    ];
    const D = pick([10000, 20000, 40000]);
    if (niv === '2') questions.push(`L’individu reçoit un héritage de $${texN(D, 0)}$ euros, placé sans risque, et reste exposé à la même perte. Calculer la nouvelle prime de risque et commenter, en reliant le résultat à l’évolution de l’aversion absolue au risque avec la richesse.`);
    const S = [];
    const Uw1 = U(w1), Uw2 = U(w2);
    const lignesU = u === 'racine'
      ? `E[U(w)] = ${qTex}\\sqrt{${texN(w2, 0)}} + ${pTex}\\sqrt{${texN(w1, 0)}} = ${qTex}\\times ${texN(Uw2, 0)} + ${pTex}\\times ${texN(Uw1, 0)} = ${texN(EU, 2)}`
      : `E[U(w)] = ${qTex}\\ln ${texN(w2, 0)} + ${pTex}\\ln ${texN(w1, 0)} = ${texN(EU, 4)}`;
    const ligneEC = u === 'racine'
      ? `\\sqrt{EC} = ${texN(EU, 2)} \\iff EC = ${texN(EU, 2)}^2 = ${texN(EC, 2)}`
      : `\\ln EC = E[U(w)] \\iff EC = ${texN(w2, 0)}^{${qTex}}\\times ${texN(w1, 0)}^{${pTex}} = ${texN(EC, 2)}`;
    S.push(boite('1. Équivalent certain et prime de risque',
      `<p>L’espérance du patrimoine vaut $E[w] = ${qTex}\\times ${texN(w2, 0)} + ${pTex}\\times ${texN(w1, 0)} = ${texN(E, 2)}$ euros, et son espérance d’utilité :</p>` + formule(lignesU)
      + `<p>L’équivalent certain est la somme certaine qui procure la même utilité :</p>` + formule(ligneEC)
      + `<p>La prime de risque vaut $\\pi = E[w] - EC = ${texN(E, 2)} - ${texN(EC, 2)} = ${texN(pi, 2)}$ euros. Elle est positive : la fonction ${u === 'racine' ? 'racine carrée' : 'logarithme'} étant strictement concave, l’inégalité de Jensen donne $E[U(w)] \\lt U(E[w])$, et l’individu est averse au risque. Il accepterait de renoncer à ${pc(100 * pi / E, 1)} de son patrimoine espéré pour supprimer l’aléa.</p>`
      + (u === 'log' ? methode('<p>Avec l’utilité logarithmique, l’équivalent certain est la moyenne géométrique des issues pondérée par les probabilités, toujours inférieure à leur moyenne arithmétique.</p>') : '')));
    S.push(boite('2. La demande d’assurance',
      `<p>La prime actuarielle est égale à l’espérance des remboursements : $p\\,L = ${pTex}\\times ${texN(L, 0)} = ${texN(fair, 2)}$ euros. Assuré, l’individu dispose avec certitude de $${texN(w2, 0)} - P$ ; il accepte le contrat tant que cette somme reste supérieure à son équivalent certain, soit :</p>`
      + formule(`P_{max} = ${texN(w2, 0)} - EC = ${texN(w2, 0)} - ${texN(EC, 2)} = ${texN(pmax, 2)}`)
      + `<p>Le chargement maximal, différence entre la prime maximale et la prime actuarielle, vaut $${texN(pmax, 2)} - ${texN(fair, 2)} = ${texN(pmax - fair, 2)}$ euros : c’est exactement la prime de risque. Une compagnie qui mutualise un grand nombre de risques indépendants supporte un risque par contrat négligeable, en vertu de la loi des grands nombres, et peut donc proposer une prime comprise entre ${numN(fair, 2)} et ${numN(pmax, 2)} euros, couvrant ses frais de gestion, qui laisse un gain à l’assuré comme à l’assureur.</p>`));
    const coefTex = u === 'racine'
      ? `U'(w) = \\frac{1}{2\\sqrt{w}}, \\quad U''(w) = -\\frac{1}{4w\\sqrt{w}}, \\quad A(w) = -\\frac{U''(w)}{U'(w)} = \\frac{1}{2w}, \\quad R(w) = w\\,A(w) = \\frac{1}{2}`
      : `U'(w) = \\frac{1}{w}, \\quad U''(w) = -\\frac{1}{w^2}, \\quad A(w) = \\frac{1}{w}, \\quad R(w) = 1`;
    S.push(boite('3. Coefficients d’aversion et approximation d’Arrow-Pratt',
      formule(coefTex)
      + `<p>L’aversion absolue décroît avec la richesse, l’aversion relative est constante : la fonction appartient à la famille à aversion relative constante, avec $\\gamma = ${u === 'racine' ? '\\frac{1}{2}' : '1'}$. La variance du patrimoine vaut $\\sigma^2 = p(1-p)L^2 = ${texN(s2, 0)}$, et l’approximation du cours donne :</p>`
      + formule(`\\pi \\simeq \\frac{1}{2}A(E[w])\\,\\sigma^2 = \\frac{1}{2}\\times ${u === 'racine' ? `\\frac{1}{2\\times ${texN(E, 2)}}` : `\\frac{1}{${texN(E, 2)}}`}\\times ${texN(s2, 0)} = ${texN(approx, 2)}`)
      + `<p>contre une prime exacte de ${numN(pi, 2)} euros, soit un écart de ${pc(100 * Math.abs(approx - pi) / pi, 1)}. L’approximation repose sur un développement limité à l’ordre deux, valable pour un risque petit devant la richesse ; ici, la perte possible représente ${pc(100 * L / w2, 0)} du patrimoine, et les termes d’ordre supérieur, notamment l’asymétrie du risque, ne sont pas négligeables.</p>`));
    if (niv === '2') {
      const v1 = w1 + D, v2 = w2 + D, E2 = E + D, EU2 = q * U(v2) + (1 - q) * U(v1), EC2 = Uinv(EU2), pi2 = E2 - EC2;
      S.push(boite('4. Richesse et aversion au risque',
        `<p>Les deux issues deviennent $${texN(v2, 0)}$ et $${texN(v1, 0)}$ euros, d’espérance $${texN(E2, 2)}$. L’espérance d’utilité vaut $${texN(EU2, 4)}$, l’équivalent certain $${texN(EC2, 2)}$ et la prime de risque $\\pi' = ${texN(pi2, 2)}$ euros, contre ${numN(pi, 2)} auparavant.</p>`
        + `<p>Pour un risque inchangé en euros, l’individu plus riche est disposé à payer moins pour s’en débarrasser : c’est la traduction de l’aversion absolue décroissante, $A(w) = ${u === 'racine' ? '\\frac{1}{2w}' : '\\frac{1}{w}'}$. Cette propriété, jugée réaliste, explique que la part des actifs risqués dans le patrimoine augmente avec la richesse, et que la demande d’assurance pour un risque donné diminue lorsque le patrimoine s’accroît.</p>`
        + methode(`<p>L’aversion relative étant constante, c’est la prime rapportée à la richesse qui resterait inchangée si le risque augmentait dans la même proportion que le patrimoine.</p>`)));
    }
    S.push(plusLoin(`<p>La théorie des perspectives de Kahneman et Tversky prévoit un goût pour le risque dans le domaine des pertes, qui réduit la demande d’assurance contre des pertes probables et modérées, mais aussi une surpondération des faibles probabilités, qui peut conduire à payer cher l’assurance contre des risques rares : l’espérance d’utilité ne décrit donc qu’imparfaitement la demande d’assurance observée.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

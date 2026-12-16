/* Générateur com4 : union douanière, création et détournement de commerce (Viner) */
const GEN = {
  construire: function (o) {
    const cas = o.cas === 'auto' ? pick(['favorable', 'defavorable']) : (o.cas || 'favorable');
    const niv = o.niveau === 'auto' ? pick(['1', '2']) : (o.niveau || '1');
    let d, ok = false, g = 0;
    while (!ok && g++ < 8000) {
      d = {};
      d.be = randInt(2, 6); d.de = randInt(1, 4);
      d.Pmax = pick([80, 90, 100, 120]); d.P0 = pick([10, 15, 20]);
      d.Pa = (d.be * d.Pmax + d.de * d.P0) / (d.be + d.de);
      d.PW = randInt(d.P0 + 4, Math.floor(d.Pa) - 10);
      d.t = randInt(4, 30);
      d.PP = randInt(d.PW + 1, d.PW + d.t - 1);
      if (d.PW <= d.P0 + 3 || d.PW + d.t >= d.Pa - 1 || d.PP <= d.PW || d.PP >= d.PW + d.t) continue;
      const k = d.be + d.de, M0 = d.be * d.Pmax + d.de * d.P0 - k * (d.PW + d.t);
      const x = d.PW + d.t - d.PP, crea = k * x * x / 2, detour = (d.PP - d.PW) * M0, dW = crea - detour;
      if (M0 <= 0) continue;
      if (cas === 'favorable') ok = dW > 0.08 * crea; else ok = dW < -0.08 * detour;
      if (ok && Math.abs(arr(d.Pa, 2) - d.Pa) > 1e-9) ok = false;
    }
    const be = d.be, de = d.de, PW = d.PW, PP = d.PP, t = d.t, k = be + de;
    const a0 = be * d.Pmax, s0 = de * d.P0;
    const P0p = PW + t;
    const Qd0 = a0 - be * P0p, Qs0 = de * P0p - s0, M0 = Qd0 - Qs0;
    const Qd1 = a0 - be * PP, Qs1 = de * PP - s0, M1 = Qd1 - Qs1;
    const R0 = t * M0;
    const dSC = (Qd0 + Qd1) * (P0p - PP) / 2, dSP = -(Qs0 + Qs1) * (P0p - PP) / 2;
    const prodC = (Qs0 - Qs1) * (P0p - PP) / 2, consC = (Qd1 - Qd0) * (P0p - PP) / 2;
    const crea = prodC + consC, detour = (PP - PW) * M0, dW = crea - detour;
    const xs = (-M0 + Math.sqrt(M0 * M0 + 2 * k * t * M0)) / k, PPs = PW + t - xs;
    const QdW = a0 - be * PW, QsW = de * PW - s0, dWLE = k * t * t / 2;
    const prod = pick([['du textile', 'millions de mètres', 'euros le mètre'], ['des produits laitiers', 'milliers de tonnes', 'euros la tonne'], ['des véhicules utilitaires', 'milliers d’unités', 'milliers d’euros l’unité'], ['de l’électroménager', 'milliers d’unités', 'euros l’unité']]);
    const pays = pick(['la Lusitanie', 'la Bétique', 'l’Armorique', 'la Rhétie']), part = pick(['la Pannonie', 'la Dacie', 'la Mésie']);
    const contexte = `${pays.charAt(0).toUpperCase() + pays.slice(1)}, petit pays, importe ${prod[0]}. Sur son marché intérieur, la demande et l’offre s’écrivent, en ${prod[1]} et pour un prix $P$ exprimé en ${prod[2]} : $Q_d = ${a0} - ${be}P$ et $Q_s = ${de}P - ${s0}$. Le producteur le plus efficace du reste du monde vend au prix $P_W = ${PW}$, et ${part}, pays voisin, au prix $P_P = ${PP}$ ; ces prix ne dépendent pas des achats du pays. Le pays applique à toutes ses importations un droit de douane spécifique de $t = ${t}$. Il envisage de former une union douanière avec ${part} : les échanges entre les deux pays seraient libres, et le droit de $${t}$ serait maintenu sur les importations en provenance du reste du monde.`;
    const questions = [
      'Avant l’union, quel fournisseur le pays choisit-il ? Déterminer le prix intérieur, la production, la consommation, les importations et les recettes douanières.',
      'Après l’union, quel fournisseur le pays choisit-il ? Déterminer le nouveau prix intérieur, la production, la consommation et les importations.',
      'Calculer les variations du surplus des consommateurs, du surplus des producteurs et des recettes douanières. Mesurer la création et le détournement de commerce et conclure sur l’intérêt de l’union pour le pays.',
      'Comparer avec une suppression unilatérale du droit de douane sur toutes les importations. Commenter.'
    ];
    if (niv === '2') questions.push(`Le pays souhaite déterminer à partir de quel prix du partenaire l’union cesserait d’être avantageuse. Écrire la variation du bien-être en fonction de $P_P$ et calculer ce prix seuil.`);
    const S = [];
    S.push(boite('1. Avant l’union',
      `<p>Avec un droit non discriminatoire, le produit du reste du monde coûte $P_W + t = ${P0p}$ et celui de ${part} $P_P + t = ${PP + t}$ : le pays achète au fournisseur le plus efficace, le reste du monde, et le prix intérieur vaut $${P0p}$, inférieur au prix d’autarcie $P_a = \\frac{${a0} + ${s0}}{${k}} = ${texN(d.Pa, 2)}$. La production nationale vaut $Q_s = ${de}\\times ${P0p} - ${s0} = ${texN(Qs0, 2)}$, la consommation $Q_d = ${a0} - ${be}\\times ${P0p} = ${texN(Qd0, 2)}$, les importations $M_0 = ${texN(M0, 2)}$ et les recettes douanières $t\\,M_0 = ${t}\\times ${texN(M0, 2)} = ${texN(R0, 2)}$.</p>`));
    S.push(boite('2. Après l’union',
      `<p>Le produit de ${part} entre désormais sans droit, au prix $${PP}$, alors que celui du reste du monde coûte toujours $${P0p}$ : le pays se fournit entièrement auprès de son partenaire, pourtant moins efficace que le reste du monde. Le prix intérieur baisse à $${PP}$ ; la production nationale tombe à $Q'_s = ${texN(Qs1, 2)}$, la consommation monte à $Q'_d = ${texN(Qd1, 2)}$, et les importations, toutes en provenance de ${part}, atteignent $M_1 = ${texN(M1, 2)}$. L’État ne perçoit plus aucune recette, puisque plus rien n’est importé du reste du monde.</p>`));
    S.push(boite('3. Création et détournement de commerce',
      `<p>La baisse du prix de $${P0p}$ à $${PP}$ accroît le surplus des consommateurs de $\\frac{(${texN(Qd0, 2)} + ${texN(Qd1, 2)})\\times ${P0p - PP}}{2} = ${texN(dSC, 2)}$ et réduit celui des producteurs de $\\frac{(${texN(Qs0, 2)} + ${texN(Qs1, 2)})\\times ${P0p - PP}}{2} = ${texN(-dSP, 2)}$ ; l’État perd les recettes de $${texN(R0, 2)}$. Le bilan s’écrit, d’après la proposition du cours :</p>`
      + formule(`\\Delta W = \\underbrace{\\tfrac{1}{2}(P_W + t - P_P)(M_1 - M_0)}_{\\text{création} \\,=\\, ${texN(crea, 2)}} - \\underbrace{(P_P - P_W)\\,M_0}_{\\text{détournement} \\,=\\, ${texN(detour, 2)}} = ${texN(dW, 2)}`)
      + `<p>La <b>création de commerce</b> regroupe deux triangles : $${texN(prodC, 2)}$ au titre de la production nationale coûteuse remplacée par des importations, et $${texN(consC, 2)}$ au titre de la consommation supplémentaire. Le <b>détournement de commerce</b> mesure le surcoût des $${texN(M0, 2)}$ unités qui étaient achetées au reste du monde à $${PW}$ et le sont désormais au partenaire à $${PP}$ : l’écart était auparavant perçu par l’État sous forme de recettes, il est désormais payé au producteur moins efficace. ${dW > 0 ? `<b>L’union est avantageuse</b> : la création l’emporte, parce que le partenaire est assez efficace (son prix n’excède le prix mondial que de $${PP - PW}$) au regard du droit initial de $${t}$.` : `<b>L’union réduit le bien-être</b> : le détournement l’emporte, parce que le partenaire est peu efficace (son prix excède le prix mondial de $${PP - PW}$, pour un droit initial de $${t}$) et que les importations initiales étaient importantes.`} On vérifie que $${texN(dSC, 2)} - ${texN(-dSP, 2)} - ${texN(R0, 2)} = ${texN(dSC + dSP - R0, 2)}$.</p>`));
    S.push(boite('4. La suppression unilatérale du droit',
      `<p>Si le pays supprimait le droit sur toutes ses importations, il achèterait au reste du monde au prix $${PW}$ : la production tomberait à $${texN(QsW, 2)}$, la consommation monterait à $${texN(QdW, 2)}$, et le gain de bien-être, égal à la perte sèche du droit, vaudrait $\\frac{(\\beta+\\delta)t^2}{2} = \\frac{${k}\\times ${t}^2}{2} = ${texN(dWLE, 2)}$, ${dW > 0 ? `supérieur au gain de l’union ($${texN(dW, 2)}$)` : `alors que l’union fait perdre $${texN(-dW, 2)}$`}. La libéralisation unilatérale domine l’union douanière : elle procure toute la création de commerce sans aucun détournement. L’union se justifie donc par d’autres motifs que la seule efficacité statique : l’accès au marché du partenaire pour les exportateurs, que ce calcul ignore, le pouvoir de négociation commun, ou des considérations politiques. Kemp et Wan (1976) ont montré qu’une union peut toujours être construite de façon à ne léser personne, à condition d’ajuster le tarif extérieur commun pour que les échanges avec le reste du monde ne diminuent pas.</p>`));
    if (niv === '2') {
      S.push(boite('5. Le prix seuil du partenaire',
        `<p>Notons $x = P_W + t - P_P$ la baisse du prix intérieur. Avec $M_1 - M_0 = (\\beta+\\delta)x = ${k}x$ et $P_P - P_W = t - x$, la variation du bien-être s’écrit :</p>`
        + formule(`\\Delta W(x) = \\frac{${k}\\,x^2}{2} - (${t} - x)\\times ${texN(M0, 2)}`)
        + `<p>Cette fonction est croissante en $x$ : plus le partenaire est efficace, plus l’union est avantageuse. Elle s’annule pour la racine positive de $\\frac{${k}}{2}x^2 + ${texN(M0, 2)}\\,x - ${texN(t * M0, 2)} = 0$ :</p>`
        + formule(`x^\\star = \\frac{-${texN(M0, 2)} + \\sqrt{${texN(M0, 2)}^2 + 2\\times ${k}\\times ${t}\\times ${texN(M0, 2)}}}{${k}} = ${texN(xs, 2)}, \\qquad P_P^\\star = P_W + t - x^\\star = ${texN(PPs, 2)}`)
        + `<p>L’union est avantageuse si le prix du partenaire est inférieur à $${texN(PPs, 2)}$, et désavantageuse au-delà ; ${PP < PPs ? `avec $P_P = ${PP}$, on est bien dans le premier cas` : `avec $P_P = ${PP}$, on est bien dans le second cas`}. Le seuil est d’autant plus proche du prix mondial que les importations initiales $M_0$ sont importantes et que l’offre et la demande sont peu sensibles au prix, deux situations dans lesquelles le détournement pèse lourd.</p>`));
    }
    S.push(plusLoin(`<p>Meade (1955) a étendu l’analyse de Viner aux effets sur la consommation, et Lipsey (1957) a montré que la théorie des unions douanières est une application de la théorie du second rang : supprimer une distorsion, le droit sur le partenaire, en laissant subsister l’autre, le droit sur le reste du monde, n’améliore pas nécessairement le bien-être. Les estimations empiriques, comme celle de Clausing (2001) sur l’accord de libre-échange entre le Canada et les États-Unis, trouvent en général une création de commerce dominante.</p>`));
    return { contexte: contexte, tableau: '', info: '', questions: questions, corrige: S.join('') };
  }
};

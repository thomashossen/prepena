/* ==========================================================================
   Exercices d'entraînement à graine (« exercices flash »)
   Chaque type renvoie { enonce, champs, corrige } ; les formules sont en \( \).
   Adresse d'une variante : page.html?flash=<id>&seed=<graine>#flash-<id>
   ========================================================================== */
(function () {
  'use strict';
  var ECO = window.ECO, S = ECO.stats;
  var fr = S.fr, tx = S.tx;
  function mat(rows) { return '\\begin{pmatrix}' + rows.map(function (r) { return r.map(function (v) { return tx(v); }).join('&'); }).join('\\\\') + '\\end{pmatrix}'; }
  function num(v, label, tol) { return { type: 'num', v: v, label: label, tol: tol }; }
  function choix(v, label, options) { return { type: 'choix', v: v, label: label, options: options }; }
  function p(s) { return '<p>' + s + '</p>'; }
  function sgn(v) { return v < 0 ? '-' + tx(-v) : '+' + tx(v); }
  function lin(c, v, first) { if (c === 0) return ''; var s = (c < 0 ? '-' : (first ? '' : '+')); var a = Math.abs(c); return s + (a === 1 && v ? '' : tx(a)) + v; }
  var DEC_REJ = ['On rejette (H₀)', 'On ne rejette pas (H₀)'];

  var T = {};

  /* ---------------- Chapitre 1 : calcul matriciel ---------------- */
  T['produit-matrices'] = { titre: 'Produit de deux matrices', gen: function (R) {
    var A = [[R.int(-3, 4), R.int(-3, 4), R.int(-3, 4)], [R.int(-3, 4), R.int(-3, 4), R.int(-3, 4)]];
    var B = [[R.int(-3, 4), R.int(-3, 4)], [R.int(-3, 4), R.int(-3, 4)], [R.int(-3, 4), R.int(-3, 4)]];
    var C = [[0, 0], [0, 0]];
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) for (var k = 0; k < 3; k++) C[i][j] += A[i][k] * B[k][j];
    var det = function (i, j) { return A[i].map(function (a, k) { return par(a) + '\\times' + par(B[k][j]); }).join('+'); };
    return {
      enonce: p('On considère les matrices \\(\\textbf{A}=' + mat(A) + '\\) et \\(\\textbf{B}=' + mat(B) + '\\). Calculer les coefficients de \\(\\textbf{C}=\\textbf{AB}\\).'),
      champs: [num(C[0][0], 'c_{1,1}'), num(C[0][1], 'c_{1,2}'), num(C[1][0], 'c_{2,1}'), num(C[1][1], 'c_{2,2}')],
      corrige: p('Le coefficient \\(c_{i,j}\\) est le produit de la ligne \\(i\\) de \\(\\textbf{A}\\) par la colonne \\(j\\) de \\(\\textbf{B}\\). Par exemple, \\(c_{1,1}=' + det(0, 0) + '=' + tx(C[0][0]) + '\\).') +
        p('On obtient :') + '\\[\\textbf{AB}=' + mat(C) + '\\]'
    };
  } };

  T['inverse-2x2'] = { titre: 'Inverse d’une matrice 2 × 2', gen: function (R) {
    var a, b, c, d, D;
    do { a = R.int(-4, 6); b = R.int(-4, 5); c = R.int(-4, 5); d = R.int(-4, 6); D = a * d - b * c; } while ([1, -1, 2, -2, 4, -4, 5, -5].indexOf(D) < 0);
    return {
      enonce: p('Soit \\(\\textbf{A}=' + mat([[a, b], [c, d]]) + '\\). Calculer son déterminant, puis les coefficients de \\(\\textbf{A}^{-1}\\) (fractions acceptées, par exemple 3/4).'),
      champs: [num(D, '\\det(\\textbf{A})'), num(d / D, '(\\textbf{A}^{-1})_{1,1}'), num(-b / D, '(\\textbf{A}^{-1})_{1,2}'), num(-c / D, '(\\textbf{A}^{-1})_{2,1}'), num(a / D, '(\\textbf{A}^{-1})_{2,2}')],
      corrige: p('On a \\(\\det(\\textbf{A})=ad-bc=' + tx(a) + '\\times' + (d < 0 ? '(' + tx(d) + ')' : tx(d)) + '-' + (b < 0 ? '(' + tx(b) + ')' : tx(b)) + '\\times' + (c < 0 ? '(' + tx(c) + ')' : tx(c)) + '=' + tx(D) + '\\neq 0\\), donc \\(\\textbf{A}\\) est inversible et :') +
        '\\[\\textbf{A}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}=\\frac{1}{' + tx(D) + '}' + mat([[d, -b], [-c, a]]) + '=' + mat([[d / D, -b / D], [-c / D, a / D]]) + '\\]'
    };
  } };

  T['determinant-3x3'] = { titre: 'Déterminant d’une matrice 3 × 3', gen: function (R) {
    var A = [0, 1, 2].map(function () { return [R.int(-3, 3), R.int(-3, 3), R.int(-3, 3)]; });
    var a = A;
    var D = a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
    var m1 = a[1][1] * a[2][2] - a[1][2] * a[2][1], m2 = a[1][0] * a[2][2] - a[1][2] * a[2][0], m3 = a[1][0] * a[2][1] - a[1][1] * a[2][0];
    return {
      enonce: p('Calculer le déterminant de \\(\\textbf{A}=' + mat(A) + '\\).'),
      champs: [num(D, '\\det(\\textbf{A})')],
      corrige: p('En développant selon la première ligne :') +
        '\\[\\det(\\textbf{A})=' + tx(a[0][0]) + '\\times(' + tx(m1) + ')-(' + tx(a[0][1]) + ')\\times(' + tx(m2) + ')+(' + tx(a[0][2]) + ')\\times(' + tx(m3) + ')=' + tx(D) + '\\]' +
        p(D === 0 ? 'Le déterminant est nul : la matrice n’est pas inversible.' : 'Le déterminant est non nul : la matrice est inversible.')
    };
  } };

  function symMatrix(R) {
    // A = l1 v1 v1ᵀ/|v1|² + l2 v2 v2ᵀ/|v2|² avec v1 ⟂ v2, coefficients entiers
    var fam = R.pick([[1, 1], [1, 2], [2, 1], [1, -1]]);
    var v1 = fam, v2 = [-fam[1], fam[0]], n2 = v1[0] * v1[0] + v1[1] * v1[1];
    var l1, l2, A;
    do {
      l1 = R.int(-3, 9); l2 = R.int(-4, 6);
      A = [[(l1 * v1[0] * v1[0] + l2 * v2[0] * v2[0]) / n2, (l1 * v1[0] * v1[1] + l2 * v2[0] * v2[1]) / n2],
           [(l1 * v1[1] * v1[0] + l2 * v2[1] * v2[0]) / n2, (l1 * v1[1] * v1[1] + l2 * v2[1] * v2[1]) / n2]];
    } while (l1 === l2 || A.some(function (r) { return r.some(function (x) { return Math.abs(x - Math.round(x)) > 1e-9; }); }));
    return { A: A, l1: l1, l2: l2, v1: v1, v2: v2 };
  }
  T['valeurs-propres-sym'] = { titre: 'Valeurs propres d’une matrice symétrique', gen: function (R) {
    var M = symMatrix(R), A = M.A, tr = A[0][0] + A[1][1], dt = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    var hi = Math.max(M.l1, M.l2), lo = Math.min(M.l1, M.l2);
    return {
      enonce: p('Soit \\(\\textbf{A}=' + mat(A) + '\\). Déterminer ses deux valeurs propres \\(\\lambda_1>\\lambda_2\\).'),
      champs: [num(hi, '\\lambda_1'), num(lo, '\\lambda_2')],
      corrige: p('Les valeurs propres sont les racines du polynôme caractéristique \\(\\det(\\textbf{A}-\\lambda\\textbf{I})=\\lambda^2-\\operatorname{tr}(\\textbf{A})\\lambda+\\det(\\textbf{A})\\), avec \\(\\operatorname{tr}(\\textbf{A})=' + tx(tr) + '\\) et \\(\\det(\\textbf{A})=' + tx(dt) + '\\) :') +
        '\\[\\lambda^2' + sgn(-tr) + '\\lambda' + sgn(dt) + '=(\\lambda' + sgn(-hi) + ')(\\lambda' + sgn(-lo) + ')\\]' +
        p('Donc \\(\\lambda_1=' + tx(hi) + '\\) et \\(\\lambda_2=' + tx(lo) + '\\). La matrice étant symétrique réelle, elle est diagonalisable dans une base orthonormée.')
    };
  } };

  T['vecteur-propre-sym'] = { titre: 'Vecteur propre d’une matrice symétrique', gen: function (R) {
    var M = symMatrix(R), A = M.A;
    var useFirst = R.u() < 0.5, l = useFirst ? M.l1 : M.l2, v = useFirst ? M.v1 : M.v2;
    if (v[0] === 0) { v = useFirst ? M.v2 : M.v1; l = useFirst ? M.l2 : M.l1; }
    var y = v[1] / v[0];
    return {
      enonce: p('Soit \\(\\textbf{A}=' + mat(A) + '\\), qui admet \\(\\lambda=' + tx(l) + '\\) pour valeur propre. Déterminer le réel \\(y\\) tel que \\(\\textbf{u}=(1,y)^T\\) soit un vecteur propre associé.'),
      champs: [num(y, 'y')],
      corrige: p('On résout \\((\\textbf{A}-\\lambda\\textbf{I})\\textbf{u}=\\textbf{0}\\). La première ligne donne \\((' + tx(A[0][0]) + '-' + (l < 0 ? '(' + tx(l) + ')' : tx(l)) + ')\\times 1+' + (A[0][1] < 0 ? '(' + tx(A[0][1]) + ')' : tx(A[0][1])) + 'y=0\\), soit \\(y=' + tx(y) + '\\).') +
        p('Le vecteur \\((1,' + tx(y) + ')^T\\) engendre le sous-espace propre ; on le normalise si l’on veut une base orthonormée.')
    };
  } };

  /* ---------------- Chapitre 1 : analyse ---------------- */
  function quad(a, b, c, d, e) {
    return 'f(x,y)=' + [lin(a, 'x^2', true), lin(b, 'xy'), lin(c, 'y^2'), lin(d, 'x'), lin(e, 'y')].join('').replace(/^\+/, '');
  }
  T['derivees-partielles'] = { titre: 'Dérivées partielles en un point', gen: function (R) {
    var a = R.nz(-3, 4), b = R.nz(-4, 4), c = R.nz(-3, 4), d = R.int(-6, 6), e = R.int(-6, 6), x0 = R.int(-2, 3), y0 = R.int(-2, 3);
    var fx = 2 * a * x0 + b * y0 + d, fy = b * x0 + 2 * c * y0 + e;
    return {
      enonce: p('Soit \\(' + quad(a, b, c, d, e) + '\\). Calculer \\(\\frac{\\partial f}{\\partial x}(' + x0 + ',' + y0 + ')\\), \\(\\frac{\\partial f}{\\partial y}(' + x0 + ',' + y0 + ')\\) et \\(\\frac{\\partial^2 f}{\\partial x\\,\\partial y}\\).'),
      champs: [num(fx, '\\partial f/\\partial x'), num(fy, '\\partial f/\\partial y'), num(b, '\\partial^2 f/\\partial x\\partial y')],
      corrige: '\\[\\frac{\\partial f}{\\partial x}(x,y)=' + [lin(2 * a, 'x', true), lin(b, 'y'), d ? sgn(d) : ''].join('') + '\\qquad\\frac{\\partial f}{\\partial y}(x,y)=' + [lin(b, 'x', true), lin(2 * c, 'y'), e ? sgn(e) : ''].join('') + '\\]' +
        p('Au point \\((' + x0 + ',' + y0 + ')\\), on trouve \\(' + tx(fx) + '\\) et \\(' + tx(fy) + '\\). La dérivée croisée vaut \\(' + tx(b) + '\\) en tout point.')
    };
  } };

  T['optimum-quadratique'] = { titre: 'Point critique et nature de l’extremum', gen: function (R) {
    var a, b, c, H;
    do { a = R.nz(-4, 4); b = R.int(-4, 4); c = R.nz(-4, 4); H = 4 * a * c - b * b; } while (H === 0);
    var xs = R.int(-3, 3), ys = R.int(-3, 3);
    var d = -(2 * a * xs + b * ys), e = -(b * xs + 2 * c * ys);
    var nat = H < 0 ? 2 : (a > 0 ? 0 : 1);
    var NAT = ['Un minimum', 'Un maximum', 'Un point selle'];
    return {
      enonce: p('Soit \\(' + quad(a, b, c, d, e) + '\\). Déterminer son unique point critique \\((x^*,y^*)\\) et sa nature.'),
      champs: [num(xs, 'x^*'), num(ys, 'y^*'), choix(nat, 'Nature', NAT)],
      corrige: p('Les conditions du premier ordre donnent le système :') +
        '\\[\\begin{cases}' + [lin(2 * a, 'x', true), lin(b, 'y'), d ? sgn(d) : ''].join('') + '=0\\\\' + [lin(b, 'x', true), lin(2 * c, 'y'), e ? sgn(e) : ''].join('') + '=0\\end{cases}\\]' +
        p('dont la solution est \\((' + xs + ',' + ys + ')\\). Le hessien vaut \\(\\det\\begin{pmatrix}' + tx(2 * a) + '&' + tx(b) + '\\\\' + tx(b) + '&' + tx(2 * c) + '\\end{pmatrix}=' + tx(H) + '\\)' +
          (H < 0 ? ' : il est négatif, c’est un point selle.' : ' : il est positif, c’est un extremum, et \\(\\frac{\\partial^2 f}{\\partial x^2}=' + tx(2 * a) + (a > 0 ? '>0\\) : c’est un minimum.' : '<0\\) : c’est un maximum.')))
    };
  } };

  /* ---------------- Chapitre 1 : probabilités ---------------- */
  T['esperance-variance-lineaire'] = { titre: 'Espérance et variance d’une combinaison linéaire', gen: function (R) {
    var m1 = R.int(-3, 6), m2 = R.int(-3, 6), v1 = R.int(1, 9), v2 = R.int(1, 9);
    var cmax = Math.floor(Math.sqrt(v1 * v2)), c = R.int(-cmax, cmax);
    var a = R.nz(-3, 3), b = R.nz(-3, 3), k = R.int(-5, 5);
    var E = a * m1 + b * m2 + k, V = a * a * v1 + b * b * v2 + 2 * a * b * c;
    return {
      enonce: p('On a \\(\\mathbb E[X]=' + tx(m1) + '\\), \\(\\mathbb E[Y]=' + tx(m2) + '\\), \\(\\textbf{Var}(X)=' + v1 + '\\), \\(\\textbf{Var}(Y)=' + v2 + '\\) et \\(\\textbf{Cov}(X,Y)=' + tx(c) + '\\). Soit \\(Z=' + [lin(a, 'X', true), lin(b, 'Y'), k ? sgn(k) : ''].join('') + '\\). Calculer \\(\\mathbb E[Z]\\) et \\(\\textbf{Var}(Z)\\).'),
      champs: [num(E, '\\mathbb E[Z]'), num(V, '\\textbf{Var}(Z)')],
      corrige: p('Par linéarité de l’espérance, \\(\\mathbb E[Z]=' + tx(a) + '\\times' + (m1 < 0 ? '(' + tx(m1) + ')' : tx(m1)) + (b < 0 ? '-' : '+') + tx(Math.abs(b)) + '\\times' + (m2 < 0 ? '(' + tx(m2) + ')' : tx(m2)) + (k ? sgn(k) : '') + '=' + tx(E) + '\\). La constante ne modifie pas la variance :') +
        '\\[\\textbf{Var}(Z)=a^2\\textbf{Var}(X)+b^2\\textbf{Var}(Y)+2ab\\,\\textbf{Cov}(X,Y)=' + (a * a * v1) + '+' + (b * b * v2) + (2 * a * b * c < 0 ? '' : '+') + tx(2 * a * b * c) + '=' + tx(V) + '\\]'
    };
  } };

  T['koenig-huygens'] = { titre: 'Variance par la formule de Kœnig-Huygens', gen: function (R) {
    var xs = [R.int(-2, 1), R.int(2, 4), R.int(5, 8)];
    var p1 = R.int(1, 5), p2 = R.int(1, 8 - p1), p3 = 10 - p1 - p2;
    var P = [p1 / 10, p2 / 10, p3 / 10];
    var E = xs[0] * P[0] + xs[1] * P[1] + xs[2] * P[2], E2 = xs[0] * xs[0] * P[0] + xs[1] * xs[1] * P[1] + xs[2] * xs[2] * P[2];
    return {
      enonce: p('La variable \\(X\\) prend les valeurs \\(' + xs.join(',\\ ') + '\\) avec les probabilités \\(' + P.map(function (v) { return tx(v); }).join(',\\ ') + '\\). Calculer \\(\\mathbb E[X]\\), \\(\\mathbb E[X^2]\\) puis \\(\\textbf{Var}(X)\\).'),
      champs: [num(E, '\\mathbb E[X]'), num(E2, '\\mathbb E[X^2]'), num(E2 - E * E, '\\textbf{Var}(X)')],
      corrige: '\\[\\mathbb E[X]=' + xs.map(function (x, i) { return tx(x) + '\\times' + tx(P[i]); }).join('+') + '=' + tx(E) + '\\]' +
        '\\[\\mathbb E[X^2]=' + xs.map(function (x, i) { return tx(x * x) + '\\times' + tx(P[i]); }).join('+') + '=' + tx(E2) + '\\]' +
        p('Par la formule de Kœnig-Huygens, \\(\\textbf{Var}(X)=\\mathbb E[X^2]-\\mathbb E[X]^2=' + tx(E2) + '-' + tx(E * E) + '=' + tx(E2 - E * E) + '\\).')
    };
  } };

  /* ---------------- Chapitre 2 ---------------- */
  function dataset(R, n) {
    var X = [], Y = [], b = R.real(-2, 3, 1), a = R.int(-5, 10);
    for (var i = 0; i < n; i++) { var x = R.int(0, 12); X.push(x); Y.push(Math.round(a + b * x + R.int(-3, 3))); }
    if (X.every(function (v) { return v === X[0]; })) X[0] += 1;
    return { X: X, Y: Y };
  }
  function moments(X, Y) {
    var n = X.length, mx = 0, my = 0;
    X.forEach(function (v, i) { mx += v / n; my += Y[i] / n; });
    var vx = 0, vy = 0, c = 0;
    X.forEach(function (v, i) { vx += (v - mx) * (v - mx) / n; vy += (Y[i] - my) * (Y[i] - my) / n; c += (v - mx) * (Y[i] - my) / n; });
    return { n: n, mx: mx, my: my, vx: vx, vy: vy, c: c };
  }
  T['moments-empiriques'] = { titre: 'Moyennes, variance et covariance empiriques', gen: function (R) {
    var D = dataset(R, 5), M = moments(D.X, D.Y);
    return {
      enonce: p('On observe \\(\\textbf{X}=(' + D.X.join(',') + ')\\) et \\(\\textbf{Y}=(' + D.Y.join(',') + ')\\). Calculer \\(\\overline{\\textbf{X}}\\), \\(\\overline{\\textbf{Y}}\\), \\(\\widetilde{\\textbf{Var}}(\\textbf{X})\\) et \\(\\widetilde{\\textbf{Cov}}(\\textbf{X},\\textbf{Y})\\) (convention en \\(1/n\\)).'),
      champs: [num(M.mx, '\\overline{\\textbf{X}}'), num(M.my, '\\overline{\\textbf{Y}}'), num(M.vx, '\\widetilde{\\textbf{Var}}(\\textbf{X})'), num(M.c, '\\widetilde{\\textbf{Cov}}(\\textbf{X},\\textbf{Y})')],
      corrige: p('On a \\(\\overline{\\textbf{X}}=' + tx(M.mx) + '\\) et \\(\\overline{\\textbf{Y}}=' + tx(M.my) + '\\). Par Kœnig-Huygens :') +
        '\\[\\widetilde{\\textbf{Var}}(\\textbf{X})=\\overline{\\textbf{X}^2}-\\overline{\\textbf{X}}^2=' + tx(M.vx + M.mx * M.mx) + '-' + tx(M.mx * M.mx) + '=' + tx(M.vx) + '\\]' +
        '\\[\\widetilde{\\textbf{Cov}}(\\textbf{X},\\textbf{Y})=\\overline{\\textbf{XY}}-\\overline{\\textbf{X}}\\,\\overline{\\textbf{Y}}=' + tx(M.c + M.mx * M.my) + '-' + par(M.mx * M.my) + '=' + tx(M.c) + '\\]'
    };
  } };

  T['mco-moments'] = { titre: 'Estimateurs des MCO à partir des moments', gen: function (R) {
    var mx = R.int(1, 9), my = R.int(2, 20), vx = R.pick([1, 1.2, 1.5, 2, 2.5, 4, 5]), b = R.pick([-1.5, -0.8, -0.6, -0.4, 0.3, 0.5, 0.75, 1.2, 1.6, 2, 2.4, 3]);
    var c = S.round(b * vx, 4), a = my - b * mx;
    return {
      enonce: p('Sur un échantillon, on a obtenu \\(\\overline{\\textbf{X}}=' + mx + '\\), \\(\\overline{\\textbf{Y}}=' + my + '\\), \\(\\widetilde{\\textbf{Cov}}(\\textbf{X},\\textbf{Y})=' + tx(c) + '\\) et \\(\\widetilde{\\textbf{Var}}(\\textbf{X})=' + tx(vx) + '\\). Calculer \\(\\widehat{b}\\) puis \\(\\widehat{a}\\).'),
      champs: [num(b, '\\widehat{b}'), num(a, '\\widehat{a}')],
      corrige: '\\[\\widehat{b}=\\frac{\\widetilde{\\textbf{Cov}}(\\textbf{X},\\textbf{Y})}{\\widetilde{\\textbf{Var}}(\\textbf{X})}=\\frac{' + tx(c) + '}{' + tx(vx) + '}=' + tx(b) + '\\qquad \\widehat{a}=\\overline{\\textbf{Y}}-\\widehat{b}\\,\\overline{\\textbf{X}}=' + my + '-' + (b < 0 ? '(' + tx(b) + ')' : tx(b)) + '\\times' + mx + '=' + tx(a) + '\\]' +
        p('La droite des MCO passe par le point moyen : c’est ce qui donne \\(\\widehat{a}\\).')
    };
  } };

  T['mco-sommes'] = { titre: 'Estimateurs des MCO à partir des sommes', gen: function (R) {
    var n = R.int(6, 10), D = dataset(R, n);
    var sx = 0, sy = 0, sxx = 0, sxy = 0;
    D.X.forEach(function (x, i) { sx += x; sy += D.Y[i]; sxx += x * x; sxy += x * D.Y[i]; });
    var b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = sy / n - b * sx / n;
    return {
      enonce: p('Sur \\(n=' + n + '\\) observations, on a \\(\\sum X_i=' + sx + '\\), \\(\\sum Y_i=' + sy + '\\), \\(\\sum X_i^2=' + sxx + '\\) et \\(\\sum X_iY_i=' + sxy + '\\). Calculer \\(\\widehat{b}\\) et \\(\\widehat{a}\\) (à 0,01 près).'),
      champs: [num(b, '\\widehat{b}', 0.01), num(a, '\\widehat{a}', 0.02)],
      corrige: p('Les équations normales donnent :') +
        '\\[\\widehat{b}=\\frac{n\\sum X_iY_i-\\sum X_i\\sum Y_i}{n\\sum X_i^2-\\left(\\sum X_i\\right)^2}=\\frac{' + n + '\\times' + par(sxy) + '-' + par(sx) + '\\times' + par(sy) + '}{' + n + '\\times' + sxx + '-' + par(sx) + '^2}=' + tx(b, 4) + '\\]' +
        '\\[\\widehat{a}=\\overline{\\textbf{Y}}-\\widehat{b}\\,\\overline{\\textbf{X}}=' + tx(sy / n) + '-' + par(b, 4) + '\\times' + par(sx / n) + '=' + tx(a, 4) + '\\]'
    };
  } };

  T['r2-sce-sct'] = { titre: 'Coefficient de détermination et analyse de la variance', gen: function (R) {
    var sct = R.int(80, 900), r2 = R.real(0.3, 0.95, 2), sce = S.round(sct * r2, 2), scr = S.round(sct - sce, 2);
    return {
      enonce: p('Dans un modèle avec constante estimé par les MCO, \\(\\text{SCT}=' + sct + '\\) et \\(\\text{SCR}=' + tx(scr) + '\\). Calculer \\(\\text{SCE}\\) puis \\(R^2\\).'),
      champs: [num(sce, '\\text{SCE}'), num(sce / sct, 'R^2', 0.005)],
      corrige: p('L’équation d’analyse de la variance donne \\(\\text{SCE}=\\text{SCT}-\\text{SCR}=' + sct + '-' + tx(scr) + '=' + tx(sce) + '\\), puis :') +
        '\\[R^2=\\frac{\\text{SCE}}{\\text{SCT}}=\\frac{' + tx(sce) + '}{' + sct + '}=' + tx(sce / sct, 4) + '\\]' +
        p('Le modèle explique environ ' + fr(100 * sce / sct, 1) + ' % de la dispersion de \\(Y\\).')
    };
  } };

  T['r2-correlation'] = { titre: 'R² et coefficient de corrélation', gen: function (R) {
    var vx = R.pick([2, 4, 5, 8, 9, 16]), vy = R.pick([3, 6, 10, 12, 25]), r = R.real(-0.95, 0.95, 2);
    if (Math.abs(r) < 0.2) r = 0.62;
    var c = S.round(r * Math.sqrt(vx * vy), 3), rr = c / Math.sqrt(vx * vy);
    return {
      enonce: p('Dans un modèle linéaire simple, \\(\\widetilde{\\textbf{Var}}(\\textbf{X})=' + vx + '\\), \\(\\widetilde{\\textbf{Var}}(\\textbf{Y})=' + vy + '\\) et \\(\\widetilde{\\textbf{Cov}}(\\textbf{X},\\textbf{Y})=' + tx(c) + '\\). Calculer le coefficient de corrélation linéaire \\(r\\), puis \\(R^2\\).'),
      champs: [num(rr, 'r', 0.005), num(rr * rr, 'R^2', 0.005)],
      corrige: '\\[r=\\frac{\\widetilde{\\textbf{Cov}}(\\textbf{X},\\textbf{Y})}{\\sqrt{\\widetilde{\\textbf{Var}}(\\textbf{X})\\,\\widetilde{\\textbf{Var}}(\\textbf{Y})}}=\\frac{' + tx(c) + '}{\\sqrt{' + vx + '\\times' + vy + '}}=' + tx(rr, 4) + '\\]' +
        p('Dans le modèle simple, et seulement dans ce cas, \\(R^2=r^2=' + tx(rr * rr, 4) + '\\).')
    };
  } };

  T['sigma2-chapeau'] = { titre: 'Estimateur sans biais de la variance des perturbations', gen: function (R) {
    var n = R.int(12, 60), scr = R.real(20, 400, 1);
    return {
      enonce: p('Un modèle linéaire simple est estimé sur \\(n=' + n + '\\) observations et \\(\\text{SCR}=' + tx(scr) + '\\). Calculer \\(\\widehat{\\sigma^2}\\), l’estimateur sans biais usuel de \\(\\sigma^2\\).'),
      champs: [num(scr / (n - 2), '\\widehat{\\sigma^2}', 0.005)],
      corrige: '\\[\\widehat{\\sigma^2}=\\frac{\\text{SCR}}{n-2}=\\frac{' + tx(scr) + '}{' + (n - 2) + '}=' + tx(scr / (n - 2), 4) + '\\]' +
        p('On divise par \\(n-2\\) et non par \\(n\\) : deux paramètres ont été estimés, ce qui rend l’estimateur sans biais.')
    };
  } };

  T['variance-b'] = { titre: 'Variance estimée et erreur-type de la pente', gen: function (R) {
    var n = R.int(15, 50), s2 = R.real(0.5, 9, 2), vx = R.real(1, 12, 1);
    var v = s2 / (n * vx);
    return {
      enonce: p('Dans un modèle linéaire simple, \\(n=' + n + '\\), \\(\\widehat{\\sigma^2}=' + tx(s2) + '\\) et \\(\\widetilde{\\textbf{Var}}(\\textbf{X})=' + tx(vx) + '\\). Calculer \\(\\widehat{\\textbf{Var}}(\\widehat{b})\\) puis l’erreur-type de \\(\\widehat{b}\\).'),
      champs: [num(v, '\\widehat{\\textbf{Var}}(\\widehat{b})', Math.max(1e-4, v * 0.01)), num(Math.sqrt(v), '\\widehat{\\sigma}_{\\widehat{b}}', 0.002)],
      corrige: '\\[\\widehat{\\textbf{Var}}(\\widehat{b})=\\frac{\\widehat{\\sigma^2}}{\\sum_{i=1}^{n}(X_i-\\overline{\\textbf{X}})^2}=\\frac{\\widehat{\\sigma^2}}{n\\,\\widetilde{\\textbf{Var}}(\\textbf{X})}=\\frac{' + tx(s2) + '}{' + n + '\\times' + tx(vx) + '}=' + tx(v, 5) + '\\]' +
        p('L’erreur-type est sa racine carrée : \\(\\sqrt{' + tx(v, 5) + '}=' + tx(Math.sqrt(v), 4) + '\\).')
    };
  } };

  T['changement-unites'] = { titre: 'Effet d’un changement d’unités', gen: function (R) {
    var a = R.real(-20, 50, 1), b = R.real(0.2, 4, 2);
    var cas = R.pick([['X', 1000, 'X est désormais exprimé en milliers d’euros (au lieu d’euros)'], ['Y', 100, 'Y est désormais exprimé en centimes (au lieu d’euros)'], ['X', 0.01, 'X est désormais exprimé en centimes (au lieu d’euros)']]);
    var na, nb;
    if (cas[0] === 'X') { na = a; nb = b * cas[1]; } else { na = a * cas[1]; nb = b * cas[1]; }
    return {
      enonce: p('L’estimation donne \\(\\widehat{Y}=' + tx(a) + '+' + tx(b) + 'X\\). On change d’unité : ' + cas[2] + '. Que deviennent l’ordonnée à l’origine et la pente estimées ?'),
      champs: [num(na, "\\widehat{a}'"), num(nb, "\\widehat{b}'")],
      corrige: cas[0] === 'X'
        ? p('Si \\(X\'=X/' + tx(cas[1]) + '\\), alors \\(X=' + tx(cas[1]) + 'X\'\\) et \\(\\widehat{Y}=' + tx(a) + '+' + tx(b) + '\\times' + tx(cas[1]) + 'X\'\\) : la pente est multipliée par ' + fr(cas[1]) + ', l’ordonnée à l’origine ne change pas.')
        : p('Si \\(Y\'=' + tx(cas[1]) + 'Y\\), les deux coefficients sont multipliés par ' + fr(cas[1]) + ' : \\(\\widehat{Y}\'=' + tx(na) + '+' + tx(nb) + 'X\\).') +
          p('Le \\(R^2\\) et les statistiques de Student ne changent pas.')
    };
  } };

  T['elasticite-loglog'] = { titre: 'Élasticité dans un modèle log-log', gen: function (R) {
    var b = R.real(-1.8, 1.6, 2), pc = R.pick([1, 2, 5, 10]);
    if (Math.abs(b) < 0.1) b = 0.45;
    return {
      enonce: p('On estime \\(\\ln(Y_i)=\\widehat{a}' + sgn(b) + '\\ln(X_i)\\). De combien de pour cent varie approximativement \\(Y\\) quand \\(X\\) augmente de ' + pc + ' % ?'),
      champs: [num(b * pc, '\\text{variation de }Y\\text{ (en \\%)}', 0.05)],
      corrige: p('Dans un modèle log-log, le coefficient est une élasticité : \\(\\frac{\\Delta Y/Y}{\\Delta X/X}\\approx ' + tx(b) + '\\). Une hausse de ' + pc + ' % de \\(X\\) entraîne donc une variation d’environ \\(' + tx(b) + '\\times ' + pc + '=' + tx(b * pc) + '\\) % de \\(Y\\).') +
        p('Le calcul exact donne \\((1+' + tx(pc / 100) + ')^{' + tx(b) + '}-1\\approx ' + tx(100 * (Math.pow(1 + pc / 100, b) - 1), 2) + '\\) %.')
    };
  } };

  T['semi-elasticite'] = { titre: 'Semi-élasticité dans un modèle log-niveau', gen: function (R) {
    var b = R.real(-0.12, 0.12, 3);
    if (Math.abs(b) < 0.01) b = 0.045;
    return {
      enonce: p('On estime \\(\\ln(Y_i)=\\widehat{a}' + sgn(b) + 'X_i\\). De combien de pour cent varie approximativement \\(Y\\) quand \\(X\\) augmente d’une unité ?'),
      champs: [num(100 * b, '\\text{variation de }Y\\text{ (en \\%)}', 0.05)],
      corrige: p('Dans un modèle log-niveau, \\(\\frac{\\Delta Y}{Y}\\approx \\widehat{b}\\,\\Delta X\\) : une unité de plus fait varier \\(Y\\) d’environ \\(100\\times' + tx(b) + '=' + tx(100 * b) + '\\) %. Le calcul exact donne \\(\\mathrm{e}^{' + tx(b) + '}-1\\approx ' + tx(100 * (Math.exp(b) - 1), 2) + '\\) %.')
    };
  } };

  /* ---------------- Chapitre 3 ---------------- */
  T['xtx-petit'] = { titre: 'Calcul de la matrice XᵀX', gen: function (R) {
    var n = 4, x1 = [], x2 = [];
    for (var i = 0; i < n; i++) { x1.push(R.int(-2, 4)); x2.push(R.int(0, 5)); }
    var s = function (a, b) { var t = 0; for (var i = 0; i < n; i++) t += a[i] * b[i]; return t; };
    var one = [1, 1, 1, 1];
    var M = [[n, s(one, x1), s(one, x2)], [s(x1, one), s(x1, x1), s(x1, x2)], [s(x2, one), s(x2, x1), s(x2, x2)]];
    var X = x1.map(function (v, i) { return [1, v, x2[i]]; });
    return {
      enonce: p('Le modèle \\(Y_i=b_0+b_1X_{1,i}+b_2X_{2,i}+u_i\\) est estimé sur quatre observations ; la matrice des régresseurs est \\(\\textbf{X}=' + mat(X) + '\\). Calculer les coefficients de \\(\\textbf{X}^T\\textbf{X}\\).'),
      champs: [num(M[0][1], '\\sum X_{1,i}'), num(M[0][2], '\\sum X_{2,i}'), num(M[1][1], '\\sum X_{1,i}^2'), num(M[1][2], '\\sum X_{1,i}X_{2,i}'), num(M[2][2], '\\sum X_{2,i}^2')],
      corrige: p('Le coefficient \\((j,\\ell)\\) de \\(\\textbf{X}^T\\textbf{X}\\) est le produit scalaire des colonnes \\(j\\) et \\(\\ell\\) de \\(\\textbf{X}\\) ; la matrice est symétrique et son premier coefficient vaut \\(n\\) :') +
        '\\[\\textbf{X}^T\\textbf{X}=' + mat(M) + '\\]'
    };
  } };

  T['effet-marginal-quadratique'] = { titre: 'Effet marginal dans un modèle quadratique', gen: function (R) {
    var b1 = R.real(0.5, 6, 2), b2 = -R.real(0.02, 0.4, 3), x0 = R.int(1, 10);
    return {
      enonce: p('On estime \\(\\widehat{Y}=\\widehat{b}_0+' + tx(b1) + 'X-' + tx(-b2) + 'X^2\\). Calculer l’effet marginal de \\(X\\) en \\(X=' + x0 + '\\), puis la valeur \\(X^*\\) à partir de laquelle cet effet devient négatif.'),
      champs: [num(b1 + 2 * b2 * x0, '\\partial \\widehat{Y}/\\partial X', 0.005), num(-b1 / (2 * b2), 'X^*', 0.05)],
      corrige: '\\[\\frac{\\partial \\widehat{Y}}{\\partial X}=' + tx(b1) + '-2\\times' + tx(-b2) + 'X\\quad\\text{donc en }X=' + x0 + '\\text{ : }' + tx(b1 + 2 * b2 * x0, 4) + '\\]' +
        p('L’effet s’annule en \\(X^*=-\\widehat{b}_1/(2\\widehat{b}_2)=' + tx(-b1 / (2 * b2), 3) + '\\) : c’est l’effet de seuil déterminé a posteriori.')
    };
  } };

  T['r2-ajuste'] = { titre: 'R² ajusté', gen: function (R) {
    var n = R.int(20, 120), k = R.int(2, 6), r2 = R.real(0.2, 0.9, 3);
    var ra = 1 - (1 - r2) * (n - 1) / (n - k - 1);
    return {
      enonce: p('Un modèle à \\(k=' + k + '\\) variables explicatives et une constante est estimé sur \\(n=' + n + '\\) observations ; \\(R^2=' + tx(r2) + '\\). Calculer le \\(R^2\\) ajusté.'),
      champs: [num(ra, '\\overline{R}^2', 0.002)],
      corrige: '\\[\\overline{R}^2=1-(1-R^2)\\frac{n-1}{n-k-1}=1-' + tx(1 - r2) + '\\times\\frac{' + (n - 1) + '}{' + (n - k - 1) + '}=' + tx(ra, 4) + '\\]' +
        p('Il est inférieur au \\(R^2\\) : il pénalise l’ajout de variables peu explicatives.')
    };
  } };

  /* ---------------- Chapitre 4 ---------------- */
  T['student-decision'] = { titre: 'Test de Student sur un coefficient', gen: function (R) {
    var n = R.int(20, 80), k = R.int(1, 4), df = n - k - 1, se = R.real(0.05, 0.8, 3), b0 = R.pick([0, 0, 0, 1, -1]);
    var t = R.real(-4, 4, 2); if (Math.abs(t) < 0.3) t = 2.4;
    var b = S.round(b0 + t * se, 3), tt = (b - b0) / se;
    var q = S.studentQ(0.975, df), rej = Math.abs(tt) > q ? 0 : 1;
    return {
      enonce: p('Dans un modèle à \\(k=' + k + '\\) régresseurs et une constante estimé sur \\(n=' + n + '\\) observations, \\(\\widehat{b}_1=' + tx(b) + '\\) avec une erreur-type de \\(' + tx(se) + '\\). On teste \\((H_0):b_1=' + b0 + '\\) contre \\((H_1):b_1\\neq ' + b0 + '\\) au niveau 5 %. On donne \\(t_{0{,}975}(' + df + ')=' + tx(q, 3) + '\\).'),
      champs: [num(tt, '\\widehat{t}', 0.01), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[\\widehat{t}=\\frac{\\widehat{b}_1-' + (b0 < 0 ? '(' + b0 + ')' : b0) + '}{\\widehat{\\sigma}_{\\widehat{b}_1}}=\\frac{' + tx(b) + (b0 ? (b0 > 0 ? '-' + b0 : '+' + (-b0)) : '') + '}{' + tx(se) + '}=' + tx(tt, 3) + '\\]' +
        p('Sous \\((H_0)\\), \\(\\widehat{t}\\) suit une loi de Student à \\(n-k-1=' + df + '\\) degrés de liberté. Comme \\(|\\widehat{t}|=' + tx(Math.abs(tt), 3) + (rej === 0 ? '>' : '\\leq ') + tx(q, 3) + '\\), ' + (rej === 0 ? 'on rejette \\((H_0)\\) au niveau 5 %.' : 'on ne rejette pas \\((H_0)\\) au niveau 5 %.'))
    };
  } };

  T['intervalle-confiance'] = { titre: 'Intervalle de confiance d’un coefficient', gen: function (R) {
    var df = R.int(15, 90), b = R.real(-3, 3, 3), se = R.real(0.05, 0.9, 3), lv = R.pick([0.9, 0.95, 0.99]);
    var q = S.studentQ(1 - (1 - lv) / 2, df);
    return {
      enonce: p('On a \\(\\widehat{b}_2=' + tx(b) + '\\), d’erreur-type \\(' + tx(se) + '\\), avec ' + df + ' degrés de liberté. On donne \\(t_{' + tx(1 - (1 - lv) / 2, 3) + '}(' + df + ')=' + tx(q, 3) + '\\). Donner l’intervalle de confiance à ' + fr(100 * lv) + ' % de \\(b_2\\).'),
      champs: [num(b - q * se, '\\text{borne inférieure}', 0.005), num(b + q * se, '\\text{borne supérieure}', 0.005)],
      corrige: '\\[\\left[\\widehat{b}_2-t\\,\\widehat{\\sigma}_{\\widehat{b}_2}\\,;\\,\\widehat{b}_2+t\\,\\widehat{\\sigma}_{\\widehat{b}_2}\\right]=\\left[' + tx(b) + '-' + tx(q, 3) + '\\times' + tx(se) + '\\,;\\,' + tx(b) + '+' + tx(q, 3) + '\\times' + tx(se) + '\\right]=\\left[' + tx(b - q * se, 3) + '\\,;\\,' + tx(b + q * se, 3) + '\\right]\\]' +
        p((b - q * se) * (b + q * se) > 0 ? 'L’intervalle ne contient pas 0 : le coefficient est significatif à ce niveau.' : 'L’intervalle contient 0 : le coefficient n’est pas significatif à ce niveau.')
    };
  } };

  T['fisher-r2'] = { titre: 'Test de significativité globale à partir du R²', gen: function (R) {
    var n = R.int(25, 150), k = R.int(2, 5), r2 = R.real(0.03, 0.6, 3);
    var F = (r2 / k) / ((1 - r2) / (n - k - 1)), q = S.fisherQ(0.95, k, n - k - 1), rej = F > q ? 0 : 1;
    return {
      enonce: p('Un modèle à \\(k=' + k + '\\) régresseurs et une constante, estimé sur \\(n=' + n + '\\) observations, a un \\(R^2\\) de \\(' + tx(r2) + '\\). Tester la significativité globale au niveau 5 % ; on donne \\(f_{0{,}95}(' + k + ',' + (n - k - 1) + ')=' + tx(q, 3) + '\\).'),
      champs: [num(F, 'F', 0.02), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[F=\\frac{R^2/k}{(1-R^2)/(n-k-1)}=\\frac{' + tx(r2) + '/' + k + '}{' + tx(1 - r2) + '/' + (n - k - 1) + '}=' + tx(F, 3) + '\\]' +
        p('Sous \\((H_0):b_1=\\cdots=b_k=0\\), \\(F\\) suit une loi de Fisher à \\((' + k + ',' + (n - k - 1) + ')\\) degrés de liberté. ' + (rej === 0 ? 'Comme \\(F>' + tx(q, 3) + '\\), on rejette \\((H_0)\\) : le modèle est globalement significatif.' : 'Comme \\(F\\leq ' + tx(q, 3) + '\\), on ne rejette pas \\((H_0)\\).'))
    };
  } };

  T['fisher-scr'] = { titre: 'Test de Fisher de contraintes linéaires', gen: function (R) {
    var n = R.int(30, 120), k = R.int(3, 6), qn = R.int(1, Math.min(3, k)), scr = R.real(50, 500, 1), inc = R.real(0.01, 0.25, 3);
    var scrc = S.round(scr * (1 + inc), 1), df = n - k - 1;
    var F = ((scrc - scr) / qn) / (scr / df), q = S.fisherQ(0.95, qn, df), rej = F > q ? 0 : 1;
    return {
      enonce: p('Modèle non contraint : \\(k=' + k + '\\) régresseurs et une constante, \\(n=' + n + '\\), \\(\\text{SCR}=' + tx(scr) + '\\). Modèle contraint par \\(q=' + qn + '\\) contrainte' + (qn > 1 ? 's' : '') + ' : \\(\\text{SCR}_c=' + tx(scrc) + '\\). Tester les contraintes au niveau 5 % ; on donne \\(f_{0{,}95}(' + qn + ',' + df + ')=' + tx(q, 3) + '\\).'),
      champs: [num(F, 'F', 0.02), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[F=\\frac{(\\text{SCR}_c-\\text{SCR})/q}{\\text{SCR}/(n-k-1)}=\\frac{(' + tx(scrc) + '-' + tx(scr) + ')/' + qn + '}{' + tx(scr) + '/' + df + '}=' + tx(F, 3) + '\\]' +
        p(rej === 0 ? 'Comme \\(F>' + tx(q, 3) + '\\), on rejette les contraintes au niveau 5 %.' : 'Comme \\(F\\leq ' + tx(q, 3) + '\\), on ne rejette pas les contraintes : le modèle contraint est acceptable.')
    };
  } };

  T['durbin-watson'] = { titre: 'Statistique de Durbin-Watson', gen: function (R) {
    var rho = R.real(-0.8, 0.9, 2);
    var dw = 2 * (1 - rho);
    var sens = R.u() < 0.5;
    return sens ? {
      enonce: p('Le coefficient d’autocorrélation d’ordre 1 des résidus vaut \\(\\widehat{\\rho}=' + tx(rho) + '\\). Donner la valeur approchée de la statistique de Durbin-Watson.'),
      champs: [num(dw, 'DW', 0.01)],
      corrige: p('On a \\(DW\\approx 2(1-\\widehat{\\rho})=2\\times(1-' + (rho < 0 ? '(' + tx(rho) + ')' : tx(rho)) + ')=' + tx(dw) + '\\). ' + (dw < 1.5 ? 'Une valeur nettement inférieure à 2 signale une autocorrélation positive.' : dw > 2.5 ? 'Une valeur nettement supérieure à 2 signale une autocorrélation négative.' : 'Une valeur proche de 2 est compatible avec l’absence d’autocorrélation.'))
    } : {
      enonce: p('La statistique de Durbin-Watson vaut \\(DW=' + tx(dw) + '\\). En déduire une valeur approchée de \\(\\widehat{\\rho}\\).'),
      champs: [num(rho, '\\widehat{\\rho}', 0.01)],
      corrige: p('De \\(DW\\approx 2(1-\\widehat{\\rho})\\), on tire \\(\\widehat{\\rho}\\approx 1-DW/2=' + tx(rho) + '\\).')
    };
  } };

  /* ---------------- Data mining ---------------- */
  T['centrer-reduire'] = { titre: 'Centrer et réduire une variable', gen: function (R) {
    var x = [R.int(2, 9), R.int(5, 14), R.int(8, 20), R.int(1, 12)];
    var n = 4, m = (x[0] + x[1] + x[2] + x[3]) / n, v = x.reduce(function (s, a) { return s + (a - m) * (a - m); }, 0) / n, sd = Math.sqrt(v);
    var i = R.int(0, 3);
    return {
      enonce: p('Une variable prend les valeurs \\(' + x.join(',\\ ') + '\\) sur quatre individus. Calculer sa moyenne, son écart-type (convention en \\(1/n\\)), puis la valeur centrée réduite de l’individu ' + (i + 1) + '.'),
      champs: [num(m, '\\overline{\\textbf{x}}'), num(sd, 's', 0.005), num((x[i] - m) / sd, 'z_' + (i + 1), 0.005)],
      corrige: p('On a \\(\\overline{\\textbf{x}}=' + tx(m) + '\\), \\(s^2=\\frac{1}{4}\\sum(x_j-\\overline{\\textbf{x}})^2=' + tx(v) + '\\), donc \\(s=' + tx(sd, 4) + '\\).') +
        '\\[z_' + (i + 1) + '=\\frac{x_' + (i + 1) + '-\\overline{\\textbf{x}}}{s}=\\frac{' + x[i] + '-' + tx(m) + '}{' + tx(sd, 4) + '}=' + tx((x[i] - m) / sd, 4) + '\\]'
    };
  } };

  T['chi2-independance'] = { titre: 'Effectif théorique et contribution au khi-deux', gen: function (R) {
    var N = [[R.int(5, 40), R.int(5, 40), R.int(5, 40)], [R.int(5, 40), R.int(5, 40), R.int(5, 40)]];
    var li = N.map(function (r) { return r[0] + r[1] + r[2]; }), co = [0, 1, 2].map(function (j) { return N[0][j] + N[1][j]; }), n = li[0] + li[1];
    var i = R.int(0, 1), j = R.int(0, 2), e = li[i] * co[j] / n, ctr = Math.pow(N[i][j] - e, 2) / e;
    return {
      enonce: p('Tableau de contingence :') + '\\[\\begin{array}{c|ccc}&b_1&b_2&b_3\\\\\\hline a_1&' + N[0].join('&') + '\\\\a_2&' + N[1].join('&') + '\\end{array}\\]' +
        p('Calculer l’effectif théorique sous indépendance de la case \\((a_' + (i + 1) + ',b_' + (j + 1) + ')\\), puis sa contribution à la statistique du \\(\\chi^2\\).'),
      champs: [num(e, 'n^{\\star}_{' + (i + 1) + ',' + (j + 1) + '}', 0.01), num(ctr, '\\text{contribution}', 0.005)],
      corrige: '\\[n^{\\star}_{' + (i + 1) + ',' + (j + 1) + '}=\\frac{n_{' + (i + 1) + ',\\bullet}\\,n_{\\bullet,' + (j + 1) + '}}{n}=\\frac{' + li[i] + '\\times' + co[j] + '}{' + n + '}=' + tx(e, 3) + '\\]' +
        '\\[\\frac{(n_{' + (i + 1) + ',' + (j + 1) + '}-n^{\\star})^2}{n^{\\star}}=\\frac{(' + N[i][j] + '-' + tx(e, 3) + ')^2}{' + tx(e, 3) + '}=' + tx(ctr, 4) + '\\]'
    };
  } };

  T['distance-ward'] = { titre: 'Distance de Ward entre deux classes', gen: function (R) {
    var N = R.pick([5, 6, 8, 10]), n1 = R.int(1, 3), n2 = R.int(1, 3);
    var g1 = [R.int(0, 8), R.int(0, 8)], g2 = [R.int(0, 8), R.int(0, 8)];
    if (g1[0] === g2[0] && g1[1] === g2[1]) g2[0] += 2;
    var p1 = n1 / N, p2 = n2 / N, d2 = Math.pow(g1[0] - g2[0], 2) + Math.pow(g1[1] - g2[1], 2), w = p1 * p2 / (p1 + p2) * d2;
    return {
      enonce: p('Sur ' + N + ' individus équipondérés, la classe \\(C_1\\) compte ' + n1 + ' individu' + (n1 > 1 ? 's' : '') + ' de centre de gravité \\(g_1=(' + g1.join(',') + ')\\), et la classe \\(C_2\\) en compte ' + n2 + ' de centre \\(g_2=(' + g2.join(',') + ')\\). Calculer la distance de Ward entre les deux classes.'),
      champs: [num(w, '\\Delta(C_1,C_2)', 0.005)],
      corrige: p('Les poids des classes sont \\(p_1=' + n1 + '/' + N + '\\) et \\(p_2=' + n2 + '/' + N + '\\), et \\(\\lVert g_1-g_2\\rVert^2=' + d2 + '\\) :') +
        '\\[\\Delta(C_1,C_2)=\\frac{p_1p_2}{p_1+p_2}\\lVert g_1-g_2\\rVert^2=\\frac{' + tx(p1, 4) + '\\times' + tx(p2, 4) + '}{' + tx(p1 + p2, 4) + '}\\times' + d2 + '=' + tx(w, 4) + '\\]' +
        p('C’est la perte d’inertie inter-classes provoquée par la fusion de \\(C_1\\) et \\(C_2\\).')
    };
  } };

  /* ---------------- Chapitre 6 : séries temporelles ---------------- */
  var CHI2_95 = [0, 3.841, 5.991, 7.815, 9.488, 11.070, 12.592, 14.067, 15.507, 16.919, 18.307, 19.675, 21.026];
  function par(v, d) { return v < 0 ? '(' + tx(v, d) + ')' : tx(v, d); }
  function coefs(R, a, b) { var x; do { x = R.pick([-1, 1]) * R.int(a, b) / 10; } while (x === 0); return x; }

  T['ljung-box'] = { titre: 'Test de Ljung-Box', gen: function (R) {
    var n = R.pick([60, 80, 100, 120, 150, 200]), r = [R.real(-0.3, 0.3, 2), R.real(-0.25, 0.25, 2), R.real(-0.2, 0.2, 2)];
    var termes = r.map(function (x, h) { return x * x / (n - h - 1); });
    var Q = n * (n + 2) * (termes[0] + termes[1] + termes[2]), q = CHI2_95[3], rej = Q > q ? 0 : 1;
    return {
      enonce: p('Sur une série de \\(n=' + n + '\\) observations, les trois premières autocorrélations empiriques valent \\(\\widehat{\\rho}(1)=' + tx(r[0]) + '\\), \\(\\widehat{\\rho}(2)=' + tx(r[1]) + '\\) et \\(\\widehat{\\rho}(3)=' + tx(r[2]) + '\\). Calculer la statistique de Ljung-Box avec \\(H=3\\) retards et conclure au niveau 5 %, sachant que le quantile d’ordre 0,95 de la loi du \\(\\chi^2\\) à 3 degrés de liberté vaut \\(' + tx(q, 3) + '\\).'),
      champs: [num(Q, 'Q_{\\text{LB}}', 0.05), choix(rej, 'Décision', ['On rejette l’hypothèse de bruit blanc', 'On ne rejette pas l’hypothèse de bruit blanc'])],
      corrige: '\\[Q_{\\text{LB}}=n(n+2)\\sum_{h=1}^{3}\\frac{\\widehat{\\rho}(h)^2}{n-h}=' + n + '\\times' + (n + 2) + '\\times\\left(\\frac{' + par(r[0]) + '^2}{' + (n - 1) + '}+\\frac{' + par(r[1]) + '^2}{' + (n - 2) + '}+\\frac{' + par(r[2]) + '^2}{' + (n - 3) + '}\\right)=' + tx(Q, 3) + '\\]' +
        p('Sous l’hypothèse de bruit blanc, \\(Q_{\\text{LB}}\\) suit asymptotiquement une loi du \\(\\chi^2\\) à 3 degrés de liberté. Comme \\(' + tx(Q, 3) + (rej === 0 ? '>' : '\\leq ') + tx(q, 3) + '\\), ' + (rej === 0 ? 'on rejette l’hypothèse de bruit blanc au niveau 5 % : la série a une mémoire exploitable.' : 'on ne rejette pas l’hypothèse de bruit blanc au niveau 5 %.'))
    };
  } };

  T['ma1-acf'] = { titre: 'Autocorrélations d’un processus MA(1)', gen: function (R) {
    var mu = R.int(-5, 10), th = coefs(R, 1, 9), s2 = R.pick([1, 2, 4, 9]);
    var g0 = s2 * (1 + th * th), g1 = s2 * th, r1 = th / (1 + th * th);
    return {
      enonce: p('Soit le processus \\(X_t=' + mu + '+v_t' + sgn(th) + '\\,v_{t-1}\\), où \\((v_t)\\) est un bruit blanc de variance \\(\\sigma^2=' + s2 + '\\). Calculer sa variance, son autocovariance d’ordre 1 et ses autocorrélations d’ordres 1 et 2.'),
      champs: [num(g0, '\\gamma(0)', 0.005), num(g1, '\\gamma(1)', 0.005), num(r1, '\\rho(1)', 0.002), num(0, '\\rho(2)', 0.002)],
      corrige: '\\[\\gamma(0)=\\sigma^2(1+\\theta^2)=' + s2 + '\\times(1+' + par(th) + '^2)=' + tx(g0) + '\\qquad\\gamma(1)=\\sigma^2\\theta=' + tx(g1) + '\\]' +
        '\\[\\rho(1)=\\frac{\\theta}{1+\\theta^2}=\\frac{' + tx(th) + '}{' + tx(1 + th * th) + '}=' + tx(r1) + '\\]' +
        p('Pour \\(h\\geq 2\\), \\(X_t\\) et \\(X_{t+h}\\) ne font intervenir aucun choc commun : \\(\\rho(2)=0\\). On vérifie que \\(|\\rho(1)|\\leq 1/2\\), comme pour tout MA(1).')
    };
  } };

  T['ar1-moments'] = { titre: 'Moments d’un processus AR(1)', gen: function (R) {
    var c = R.nz(-4, 6), phi = coefs(R, 2, 9), s2 = R.pick([1, 2, 4, 9]), h = R.int(2, 4);
    var mu = c / (1 - phi), g0 = s2 / (1 - phi * phi), rh = Math.pow(phi, h);
    return {
      enonce: p('Soit le processus stationnaire \\(X_t=' + c + sgn(phi) + '\\,X_{t-1}+v_t\\), où \\((v_t)\\) est un bruit blanc de variance \\(\\sigma^2=' + s2 + '\\). Calculer son espérance, sa variance et son autocorrélation d’ordre ' + h + '.'),
      champs: [num(mu, '\\mu', 0.005), num(g0, '\\gamma(0)', 0.005), num(rh, '\\rho(' + h + ')', 0.002)],
      corrige: p('Comme \\(|\\phi|=' + tx(Math.abs(phi)) + '<1\\), le processus admet une solution stationnaire, et :') +
        '\\[\\mu=\\frac{c}{1-\\phi}=\\frac{' + c + '}{' + tx(1 - phi) + '}=' + tx(mu) + '\\qquad\\gamma(0)=\\frac{\\sigma^2}{1-\\phi^2}=\\frac{' + s2 + '}{' + tx(1 - phi * phi) + '}=' + tx(g0) + '\\qquad\\rho(' + h + ')=\\phi^{' + h + '}=' + tx(rh) + '\\]' +
        p(phi < 0 ? 'Le coefficient étant négatif, l’autocorrélation change de signe à chaque retard.' : 'L’autocorrélation décroît géométriquement, sans changer de signe.')
    };
  } };

  T['yule-walker-ar2'] = { titre: 'Équations de Yule-Walker d’un AR(2)', gen: function (R) {
    var f1, f2;
    do { f1 = coefs(R, 1, 12); f2 = coefs(R, 1, 8); } while (!(f1 + f2 < 0.95 && f2 - f1 < 0.95 && Math.abs(f2) < 0.95));
    var r1 = f1 / (1 - f2), r2 = f1 * r1 + f2, cplx = f1 * f1 + 4 * f2 < 0;
    return {
      enonce: p('Soit le processus \\(X_t=' + tx(f1) + '\\,X_{t-1}' + sgn(f2) + '\\,X_{t-2}+v_t\\), où \\((v_t)\\) est un bruit blanc. Vérifier qu’il est stationnaire, puis calculer ses autocorrélations d’ordres 1 et 2.'),
      champs: [num(r1, '\\rho(1)', 0.002), num(r2, '\\rho(2)', 0.002)],
      corrige: p('Les trois conditions sont satisfaites : \\(\\phi_1+\\phi_2=' + tx(f1 + f2) + '<1\\), \\(\\phi_2-\\phi_1=' + tx(f2 - f1) + '<1\\) et \\(|\\phi_2|=' + tx(Math.abs(f2)) + '<1\\). Les équations de Yule-Walker pour \\(h=1\\) et \\(h=2\\), avec \\(\\rho(0)=1\\) et \\(\\rho(-1)=\\rho(1)\\), donnent :') +
        '\\[\\rho(1)=\\phi_1+\\phi_2\\rho(1)\\quad\\text{donc}\\quad\\rho(1)=\\frac{\\phi_1}{1-\\phi_2}=\\frac{' + tx(f1) + '}{' + tx(1 - f2) + '}=' + tx(r1) + '\\]' +
        '\\[\\rho(2)=\\phi_1\\rho(1)+\\phi_2=' + par(f1) + '\\times' + par(r1) + '+' + par(f2) + '=' + tx(r2) + '\\]' +
        p(cplx ? 'Comme \\(\\phi_1^2+4\\phi_2<0\\), les racines du polynôme autorégressif sont complexes : l’autocorrélation décroît en oscillant.' : 'Comme \\(\\phi_1^2+4\\phi_2\\geq 0\\), les racines du polynôme autorégressif sont réelles : l’autocorrélation décroît sans cycle pseudo-périodique.')
    };
  } };

  T['arma11-moments'] = { titre: 'Représentation et autocorrélations d’un ARMA(1,1)', gen: function (R) {
    var phi, th;
    do { phi = coefs(R, 2, 8); th = coefs(R, 2, 8); } while (Math.abs(phi + th) < 0.05);
    var psi1 = phi + th, psi2 = psi1 * phi, r1 = (phi + th) * (1 + phi * th) / (1 + 2 * phi * th + th * th), r2 = phi * r1;
    return {
      enonce: p('Soit le processus \\(X_t=' + tx(phi) + '\\,X_{t-1}+v_t' + sgn(th) + '\\,v_{t-1}\\), où \\((v_t)\\) est un bruit blanc. Calculer les coefficients \\(\\psi_1\\) et \\(\\psi_2\\) de sa représentation moyenne mobile infinie, puis ses autocorrélations d’ordres 1 et 2.'),
      champs: [num(psi1, '\\psi_1', 0.002), num(psi2, '\\psi_2', 0.002), num(r1, '\\rho(1)', 0.002), num(r2, '\\rho(2)', 0.002)],
      corrige: '\\[\\psi_1=\\phi+\\theta=' + tx(psi1) + '\\qquad\\psi_2=(\\phi+\\theta)\\phi=' + tx(psi2) + '\\]' +
        '\\[\\rho(1)=\\frac{(\\phi+\\theta)(1+\\phi\\theta)}{1+2\\phi\\theta+\\theta^2}=\\frac{' + tx(psi1) + '\\times' + tx(1 + phi * th) + '}{' + tx(1 + 2 * phi * th + th * th) + '}=' + tx(r1) + '\\qquad\\rho(2)=\\phi\\,\\rho(1)=' + tx(r2) + '\\]' +
        p('Au-delà du premier retard, l’autocorrélation décroît géométriquement au taux \\(\\phi\\), comme celle d’un AR(1), mais à partir d’une valeur \\(\\rho(1)\\) qui dépend aussi de \\(\\theta\\).')
    };
  } };

  T['prevision-ar1'] = { titre: 'Prévision d’un AR(1) et intervalle de prévision', gen: function (R) {
    var mu = R.int(-5, 20), phi = R.pick([1, -1, 1]) * R.int(3, 9) / 10, s = R.pick([0.5, 1, 1.5, 2]), h = R.int(2, 4);
    var c = mu * (1 - phi), xT = mu + R.pick([-1, 1]) * R.int(2, 8) * s;
    var f = mu + Math.pow(phi, h) * (xT - mu), v = s * s * (1 - Math.pow(phi, 2 * h)) / (1 - phi * phi), e = 1.96 * Math.sqrt(v);
    return {
      enonce: p('On a estimé le modèle \\(X_t=' + tx(c) + sgn(phi) + '\\,X_{t-1}+v_t\\), avec \\(\\sigma=' + tx(s) + '\\), et la dernière observation est \\(X_T=' + tx(xT) + '\\). Calculer la prévision à l’horizon \\(h=' + h + '\\) et l’intervalle de prévision à 95 %, sous l’hypothèse de normalité.'),
      champs: [num(f, '\\widehat{X}_T(' + h + ')', 0.01), num(f - e, '\\text{borne inf.}', 0.02), num(f + e, '\\text{borne sup.}', 0.02)],
      corrige: p('L’espérance du processus est \\(\\mu=c/(1-\\phi)=' + tx(mu) + '\\). La prévision revient vers la moyenne au taux \\(\\phi^h\\) :') +
        '\\[\\widehat{X}_T(' + h + ')=\\mu+\\phi^{' + h + '}(X_T-\\mu)=' + tx(mu) + '+' + par(Math.pow(phi, h)) + '\\times' + par(xT - mu) + '=' + tx(f, 3) + '\\]' +
        '\\[\\text{\\textbf{Var}}\\left(X_{T+' + h + '}-\\widehat{X}_T(' + h + ')\\right)=\\sigma^2\\,\\frac{1-\\phi^{' + (2 * h) + '}}{1-\\phi^2}=' + tx(v, 4) + '\\]' +
        p('L’intervalle de prévision à 95 % est donc \\(' + tx(f, 3) + '\\pm 1{,}96\\times\\sqrt{' + tx(v, 4) + '}\\), soit \\([' + tx(f - e, 3) + '\\,;\\,' + tx(f + e, 3) + ']\\).')
    };
  } };

  T['dickey-fuller'] = { titre: 'Test de Dickey-Fuller augmenté', gen: function (R) {
    var sp = R.int(0, 2), cv = [-1.94, -2.86, -3.41][sp];
    var se = R.real(0.02, 0.07, 3), t = R.real(-5, -0.5, 2), g = S.round(t * se, 4), tt = g / se, rej = tt < cv ? 0 : 1;
    var reg = ['\\Delta X_t=\\gamma X_{t-1}+\\delta_1\\Delta X_{t-1}+v_t', '\\Delta X_t=\\alpha+\\gamma X_{t-1}+\\delta_1\\Delta X_{t-1}+v_t', '\\Delta X_t=\\alpha+\\beta t+\\gamma X_{t-1}+\\delta_1\\Delta X_{t-1}+v_t'][sp];
    var nom = ['sans constante', 'avec constante', 'avec constante et tendance'][sp];
    return {
      enonce: p('On estime par les moindres carrés la régression \\(' + reg + '\\) sur 200 observations, et l’on obtient \\(\\widehat{\\gamma}=' + tx(g) + '\\) avec une erreur-type de \\(' + tx(se) + '\\). Calculer la statistique du test et conclure au niveau 5 %. On donne les valeurs critiques asymptotiques à 5 % : \\(-1{,}94\\) sans constante, \\(-2{,}86\\) avec constante, \\(-3{,}41\\) avec constante et tendance.'),
      champs: [num(tt, 't_{\\widehat{\\gamma}}', 0.01), choix(rej, 'Décision', ['On rejette la racine unitaire', 'On ne rejette pas la racine unitaire'])],
      corrige: '\\[t_{\\widehat{\\gamma}}=\\frac{\\widehat{\\gamma}}{\\widehat{\\sigma}_{\\widehat{\\gamma}}}=\\frac{' + tx(g) + '}{' + tx(se) + '}=' + tx(tt, 3) + '\\]' +
        p('La régression est ' + nom + ' : la valeur critique est \\(' + tx(cv) + '\\), et non le quantile de la loi normale. Le test est unilatéral à gauche. Comme \\(' + tx(tt, 3) + (rej === 0 ? '<' : '\\geq ') + tx(cv) + '\\), ' + (rej === 0 ? 'on rejette l’hypothèse de racine unitaire au niveau 5 % : la série est stationnaire, autour d’une constante ou d’une tendance selon la spécification.' : 'on ne rejette pas l’hypothèse de racine unitaire au niveau 5 %, ce qui ne prouve pas qu’elle existe : le test est peu puissant.'))
    };
  } };

  T['prevision-marche'] = { titre: 'Prévision d’une marche aléatoire avec dérive', gen: function (R) {
    var b = R.pick([-1, 1, 1]) * R.int(1, 8) / 10, s = R.pick([0.5, 1, 1.5, 2, 3]), xT = R.int(50, 150), h = R.pick([4, 9, 16, 25]);
    var f = xT + h * b, e = 1.96 * s * Math.sqrt(h);
    return {
      enonce: p('Une série suit le modèle \\(X_t=' + tx(b) + '+X_{t-1}+v_t\\), où \\((v_t)\\) est un bruit blanc gaussien d’écart-type \\(\\sigma=' + tx(s) + '\\). La dernière observation est \\(X_T=' + xT + '\\). Calculer la prévision à l’horizon \\(h=' + h + '\\) et les bornes de l’intervalle de prévision à 95 %.'),
      champs: [num(f, '\\widehat{X}_T(' + h + ')', 0.01), num(f - e, '\\text{borne inf.}', 0.02), num(f + e, '\\text{borne sup.}', 0.02)],
      corrige: '\\[\\widehat{X}_T(' + h + ')=X_T+hb=' + xT + '+' + h + '\\times' + par(b) + '=' + tx(f) + '\\qquad\\text{\\textbf{Var}}\\left(X_{T+' + h + '}-\\widehat{X}_T(' + h + ')\\right)=h\\sigma^2=' + tx(h * s * s) + '\\]' +
        p('L’intervalle de prévision à 95 % est \\(' + tx(f) + '\\pm 1{,}96\\times ' + tx(s) + '\\times\\sqrt{' + h + '}\\), soit \\([' + tx(f - e, 3) + '\\,;\\,' + tx(f + e, 3) + ']\\). Sa largeur croît comme \\(\\sqrt{h}\\), sans limite : il n’y a pas de force de rappel.')
    };
  } };

  T['demi-vie-mce'] = { titre: 'Vitesse d’ajustement dans un modèle à correction d’erreur', gen: function (R) {
    var lam = -R.int(5, 60) / 100, k = R.int(2, 6), d0 = R.int(2, 10);
    var hl = Math.log(0.5) / Math.log(1 + lam), rest = d0 * Math.pow(1 + lam, k);
    return {
      enonce: p('Dans un modèle à correction d’erreur estimé sur données trimestrielles, le coefficient de la force de rappel vaut \\(\\widehat{\\lambda}=' + tx(lam) + '\\). Un choc place la série \\(' + d0 + '\\) points au-dessus de son niveau d’équilibre. En l’absence de nouveaux chocs, calculer l’écart restant après ' + k + ' trimestres, puis la demi-vie de l’écart, en trimestres.'),
      champs: [num(rest, 'z_{' + k + '}', 0.005), num(hl, '\\text{demi-vie}', 0.02)],
      corrige: p('L’écart vérifie \\(z_t=(1+\\lambda)z_{t-1}\\), donc \\(z_t=(1+\\lambda)^tz_0\\) :') +
        '\\[z_{' + k + '}=' + d0 + '\\times' + tx(1 + lam) + '^{' + k + '}=' + tx(rest) + '\\qquad\\text{demi-vie}=\\frac{\\ln(1/2)}{\\ln(1+\\lambda)}=\\frac{\\ln(0{,}5)}{\\ln(' + tx(1 + lam) + ')}=' + tx(hl, 3) + '\\]' +
        p('Plus \\(\\lambda\\) est proche de 0, plus le retour à l’équilibre est lent.')
    };
  } };

  T['arch1-kurtosis'] = { titre: 'Variance et kurtosis d’un processus ARCH(1)', gen: function (R) {
    var w = R.pick([0.1, 0.2, 0.4, 0.5, 1]), a = R.int(1, 5) / 10;
    var v = w / (1 - a), k = 3 * (1 - a * a) / (1 - 3 * a * a);
    return {
      enonce: p('Les rendements journaliers d’un actif, en pourcentage, suivent le modèle \\(v_t=\\sigma_t\\eta_t\\), avec \\(\\sigma_t^2=' + tx(w) + '+' + tx(a) + '\\,v_{t-1}^2\\) et \\((\\eta_t)\\) indépendants de loi \\(\\mathcal N(0,1)\\). Calculer la variance non conditionnelle des rendements et leur coefficient de kurtosis.'),
      champs: [num(v, '\\text{\\textbf{Var}}(v_t)', 0.005), num(k, '\\text{kurtosis}', 0.01)],
      corrige: '\\[\\text{\\textbf{Var}}(v_t)=\\frac{\\omega}{1-\\alpha}=\\frac{' + tx(w) + '}{' + tx(1 - a) + '}=' + tx(v) + '\\]' +
        p('Comme \\(3\\alpha^2=' + tx(3 * a * a) + '<1\\), le moment d’ordre 4 est fini et :') +
        '\\[\\frac{\\mathbb{E}[v_t^4]}{\\mathbb{E}[v_t^2]^2}=3\\,\\frac{1-\\alpha^2}{1-3\\alpha^2}=3\\times\\frac{' + tx(1 - a * a) + '}{' + tx(1 - 3 * a * a) + '}=' + tx(k, 3) + '\\]' +
        p('Le coefficient dépasse 3 : la loi non conditionnelle des rendements a des queues plus épaisses que la loi normale, alors que leur loi conditionnelle est normale.')
    };
  } };

  T['garch-variance'] = { titre: 'Prévision de volatilité et valeur en risque avec un GARCH(1,1)', gen: function (R) {
    var w = R.pick([0.02, 0.03, 0.05, 0.08]), a = R.int(5, 12) / 100, b = R.int(80, 92) / 100;
    if (a + b > 0.98) b = S.round(0.97 - a, 2);
    var s2T = R.real(0.5, 3, 2), eT = R.pick([-1, 1]) * R.real(0.5, 4, 1), h = R.int(5, 20);
    var sbar = w / (1 - a - b), s21 = w + a * eT * eT + b * s2T, fh = sbar + Math.pow(a + b, h - 1) * (s21 - sbar), VaR = 2.33 * Math.sqrt(s21) / 100 * 1e6;
    return {
      enonce: p('Les rendements journaliers d’un portefeuille, en pourcentage, suivent un GARCH(1,1) : \\(\\sigma_t^2=' + tx(w) + '+' + tx(a) + '\\,v_{t-1}^2+' + tx(b) + '\\,\\sigma_{t-1}^2\\). Au jour \\(T\\), on a observé \\(v_T=' + tx(eT) + '\\) et l’on connaît \\(\\sigma_T^2=' + tx(s2T) + '\\). Calculer la variance non conditionnelle, la variance conditionnelle de demain, sa prévision à l’horizon \\(h=' + h + '\\), puis la valeur en risque à 99 % sur un jour, en euros, d’une position de 1 million d’euros.'),
      champs: [num(sbar, '\\overline{\\sigma}^2', 0.005), num(s21, '\\sigma_{T+1}^2', 0.005), num(fh, '\\mathbb{E}[\\sigma_{T+' + h + '}^2|\\mathcal F_T]', 0.005), num(VaR, '\\text{VaR}', 50)],
      corrige: '\\[\\overline{\\sigma}^2=\\frac{\\omega}{1-\\alpha-\\beta}=\\frac{' + tx(w) + '}{' + tx(1 - a - b) + '}=' + tx(sbar) + '\\qquad\\sigma_{T+1}^2=' + tx(w) + '+' + tx(a) + '\\times' + par(eT) + '^2+' + tx(b) + '\\times' + tx(s2T) + '=' + tx(s21) + '\\]' +
        '\\[\\mathbb{E}[\\sigma_{T+' + h + '}^2|\\mathcal F_T]=\\overline{\\sigma}^2+(\\alpha+\\beta)^{' + (h - 1) + '}\\left(\\sigma_{T+1}^2-\\overline{\\sigma}^2\\right)=' + tx(fh) + '\\]' +
        p('La volatilité de demain est \\(\\sigma_{T+1}=\\sqrt{' + tx(s21) + '}=' + tx(Math.sqrt(s21)) + '\\) %, et la valeur en risque à 99 % est \\(2{,}33\\times' + tx(Math.sqrt(s21)) + '\\,\\%\\times 1\\,000\\,000=' + tx(VaR, 0) + '\\) euros. La persistance \\(\\alpha+\\beta=' + tx(a + b) + '\\) mesure la vitesse à laquelle la prévision revient vers \\(\\overline{\\sigma}^2\\).')
    };
  } };

  ECO.FLASH = T;

  /* ---------------- Data mining : apprentissage supervisé et règles d'association ---------------- */
  T['imputation-tukey'] = { titre: 'Imputation par la moyenne et règle de Tukey', gen: function (R) {
    var n = R.pick([50, 80, 100, 120, 200]), n1 = n - R.int(2, 8) * 5, s1 = R.int(20, 90), q1 = R.int(10, 30), q3 = q1 + R.int(4, 16);
    var s2 = n1 / n * s1, ei = q3 - q1;
    return {
      enonce: p('Une variable est observée sur ' + n1 + ' des ' + n + ' individus d’un jeu d’entraînement ; la variance empirique des valeurs observées vaut ' + s1 + '. On remplace les valeurs manquantes par la moyenne des valeurs observées. Calculer la variance empirique de la série complétée.') +
        p('Les quartiles des valeurs observées valent \\(Q_1=' + q1 + '\\) et \\(Q_3=' + q3 + '\\). Calculer les bornes de la règle de Tukey.'),
      champs: [num(s2, 's^2', 0.01), num(q1 - 1.5 * ei, '\\text{borne inférieure}'), num(q3 + 1.5 * ei, '\\text{borne supérieure}')],
      corrige: '\\[s^2=\\frac{n_1}{n}\\,s_1^2=\\frac{' + n1 + '}{' + n + '}\\times' + s1 + '=' + tx(s2, 3) + '\\]' +
        p('L’écart interquartile vaut \\(' + q3 + '-' + q1 + '=' + ei + '\\), d’où les bornes \\(' + q1 + '-1{,}5\\times' + ei + '=' + tx(q1 - 1.5 * ei) + '\\) et \\(' + q3 + '+1{,}5\\times' + ei + '=' + tx(q3 + 1.5 * ei) + '\\).')
    };
  } };

  T['matrice-confusion'] = { titre: 'Mesures tirées d’une matrice de confusion', gen: function (R) {
    var t1 = R.int(20, 80), f0 = R.int(3, 25), f1 = R.int(3, 25), t0 = R.int(40, 150), n = t1 + t0 + f1 + f0;
    return {
      enonce: p('Sur un jeu de test, un classifieur prédit correctement ' + t1 + ' individus de la classe 1 et ' + t0 + ' de la classe 0 ; il prédit 1 à tort pour ' + f1 + ' individus et 0 à tort pour ' + f0 + '. Calculer l’accuracy, la précision, le rappel (recall) et la spécificité.'),
      champs: [num((t1 + t0) / n, '\\text{accuracy}', 0.002), num(t1 / (t1 + f1), '\\text{précision}', 0.002), num(t1 / (t1 + f0), '\\text{rappel}', 0.002), num(t0 / (t0 + f1), '\\text{spécificité}', 0.002)],
      corrige: '\\[\\text{accuracy}=\\frac{' + t1 + '+' + t0 + '}{' + n + '}=' + tx((t1 + t0) / n, 4) + '\\qquad\\text{précision}=\\frac{' + t1 + '}{' + t1 + '+' + f1 + '}=' + tx(t1 / (t1 + f1), 4) + '\\]' +
        '\\[\\text{rappel}=\\frac{' + t1 + '}{' + t1 + '+' + f0 + '}=' + tx(t1 / (t1 + f0), 4) + '\\qquad\\text{spécificité}=\\frac{' + t0 + '}{' + t0 + '+' + f1 + '}=' + tx(t0 / (t0 + f1), 4) + '\\]'
    };
  } };

  T['adaboost-poids'] = { titre: 'Poids d’un apprenant dans AdaBoost', gen: function (R) {
    var e = R.int(5, 40) / 100, a = 0.5 * Math.log((1 - e) / e);
    return {
      enonce: p('Un apprenant faible a une erreur pondérée \\(\\varepsilon=' + tx(e) + '\\). Calculer son poids \\(\\alpha\\) dans AdaBoost, puis le facteur par lequel est multiplié le poids d’une observation mal classée.'),
      champs: [num(a, '\\alpha', 0.002), num(Math.exp(a), '\\mathrm{e}^{\\alpha}', 0.002)],
      corrige: '\\[\\alpha=\\frac{1}{2}\\ln\\frac{1-\\varepsilon}{\\varepsilon}=\\frac{1}{2}\\ln\\frac{' + tx(1 - e) + '}{' + tx(e) + '}=' + tx(a, 4) + '\\]' +
        p('Le poids d’une observation mal classée est multiplié par \\(\\mathrm{e}^{\\alpha}=\\sqrt{(1-\\varepsilon)/\\varepsilon}=' + tx(Math.exp(a), 4) + '\\), celui d’une observation bien classée par \\(\\mathrm{e}^{-\\alpha}=' + tx(Math.exp(-a), 4) + '\\).')
    };
  } };

  T['gini-decoupage'] = { titre: 'Indice de Gini d’un découpage', gen: function (R) {
    var a1 = R.int(5, 30), a0 = R.int(1, 15), b1 = R.int(1, 15), b0 = R.int(5, 30);
    function g(x, y) { var n = x + y, p1 = x / n; return 1 - p1 * p1 - (1 - p1) * (1 - p1); }
    var n = a1 + a0 + b1 + b0, gp = g(a1 + b1, a0 + b0), gf = ((a1 + a0) * g(a1, a0) + (b1 + b0) * g(b1, b0)) / n;
    return {
      enonce: p('Un nœud contient ' + (a1 + b1) + ' individus de la classe 1 et ' + (a0 + b0) + ' de la classe 0. Un découpage envoie à gauche ' + a1 + ' individus de la classe 1 et ' + a0 + ' de la classe 0, et à droite les autres. Calculer l’indice de Gini du nœud, puis l’indice moyen des deux fils, pondéré par leurs effectifs.'),
      champs: [num(gp, 'G_{\\text{parent}}', 0.002), num(gf, 'G_{\\text{fils}}', 0.002)],
      corrige: p('L’indice de Gini d’un nœud où la proportion de la classe 1 vaut \\(p\\) est \\(G=1-p^2-(1-p)^2=2p(1-p)\\).') +
        '\\[G_{\\text{parent}}=2\\times\\frac{' + (a1 + b1) + '}{' + n + '}\\times\\frac{' + (a0 + b0) + '}{' + n + '}=' + tx(gp, 4) + '\\]' +
        p('Le fils gauche a un indice de ' + tx(g(a1, a0), 4) + ', le fils droit de ' + tx(g(b1, b0), 4) + ', d’où :') +
        '\\[G_{\\text{fils}}=\\frac{' + (a1 + a0) + '\\times' + tx(g(a1, a0), 4) + '+' + (b1 + b0) + '\\times' + tx(g(b1, b0), 4) + '}{' + n + '}=' + tx(gf, 4) + '\\]' +
        p('Le découpage réduit l’impureté de ' + tx(gp - gf, 4) + '.')
    };
  } };

  T['knn-vote'] = { titre: 'Classer un point par les plus proches voisins', gen: function (R) {
    var d = [], c = [];
    while (d.length < 7) { var v = R.int(5, 60) / 10; if (d.indexOf(v) < 0) { d.push(v); c.push(R.int(0, 1)); } }
    var o = d.map(function (v, i) { return i; }).sort(function (a, b) { return d[a] - d[b]; });
    function vote(k) { var s = 0; for (var j = 0; j < k; j++) s += c[o[j]]; return s * 2 > k ? 1 : 0; }
    var lig = d.map(function (v, i) { return '\\(d_' + (i + 1) + '=' + tx(v) + '\\) (classe ' + c[i] + ')'; }).join(', ');
    return {
      enonce: p('Les distances d’un nouveau point aux sept individus d’un jeu d’entraînement, et leurs classes, sont : ' + lig + '. Classer le point par la règle des \\(k\\) plus proches voisins pour \\(k=1\\), \\(k=3\\) et \\(k=5\\).'),
      champs: [choix(vote(1), 'k=1', ['classe 0', 'classe 1']), choix(vote(3), 'k=3', ['classe 0', 'classe 1']), choix(vote(5), 'k=5', ['classe 0', 'classe 1'])],
      corrige: p('Par distance croissante, les individus sont ' + o.map(function (i) { return (i + 1) + ' (classe ' + c[i] + ')'; }).join(', ') + '.') +
        p('Le plus proche voisin est de classe ' + vote(1) + ' ; parmi les trois plus proches, la classe majoritaire est ' + vote(3) + ' ; parmi les cinq plus proches, ' + vote(5) + '.')
    };
  } };

  T['support-lift'] = { titre: 'Support, confiance et lift d’une règle d’association', gen: function (R) {
    var n = R.pick([100, 200, 400, 500, 1000]), a = R.int(15, 40) * n / 100, b = R.int(10, 50) * n / 100, ab = Math.round(R.int(20, 80) / 100 * Math.min(a, b));
    var s = ab / n, c = ab / a, l = c / (b / n);
    return {
      enonce: p('Sur ' + n + ' tickets de caisse, ' + a + ' contiennent le produit A, ' + b + ' le produit B, et ' + ab + ' les deux. Calculer le support, la confiance et le lift de la règle \\(A\\Rightarrow B\\).'),
      champs: [num(s, '\\text{support}', 0.002), num(c, '\\text{confiance}', 0.002), num(l, '\\text{lift}', 0.005)],
      corrige: '\\[s(A\\cup B)=\\frac{' + ab + '}{' + n + '}=' + tx(s, 4) + '\\qquad c(A\\Rightarrow B)=\\frac{' + ab + '}{' + a + '}=' + tx(c, 4) + '\\qquad\\text{lift}=\\frac{' + tx(c, 4) + '}{' + tx(b / n, 4) + '}=' + tx(l, 4) + '\\]' +
        p(l > 1 ? 'Le lift est supérieur à 1 : A et B sont achetés ensemble plus souvent que s’ils étaient indépendants.' : 'Le lift est inférieur ou égal à 1 : la règle ne révèle pas d’association positive.')
    };
  } };

  T['silhouette'] = { titre: 'Indice de silhouette d’un individu', gen: function (R) {
    var a = R.int(5, 40) / 10, b = R.int(5, 40) / 10;
    if (a === b) b += 0.5;
    var s = (b - a) / Math.max(a, b);
    return {
      enonce: p('Un individu est en moyenne à la distance \\(a=' + tx(a) + '\\) des autres individus de sa classe, et à la distance \\(b=' + tx(b) + '\\) des individus de la classe voisine. Calculer son indice de silhouette.'),
      champs: [num(s, 's', 0.002)],
      corrige: '\\[s=\\frac{b-a}{\\max(a,b)}=\\frac{' + tx(b) + '-' + tx(a) + '}{' + tx(Math.max(a, b)) + '}=' + tx(s, 4) + '\\]' +
        p(s < 0 ? 'L’indice est négatif : l’individu est plus proche de la classe voisine que de la sienne, il est probablement mal classé.' : 'L’indice est positif : l’individu est plus proche de sa classe que de la classe voisine.')
    };
  } };

  T['acp-inertie'] = { titre: 'Part d’inertie expliquée par les premiers axes', gen: function (R) {
    var p0 = R.int(4, 6), v = [];
    for (var i = 0; i < p0; i++) v.push(R.int(5, 30) / 10);
    v.sort(function (a, b) { return b - a; });
    var tot = v.reduce(function (s, x) { return s + x; }, 0), k = (v[0] + v[1]) / tot;
    return {
      enonce: p('Les valeurs propres d’une ACP sont \\(' + v.map(function (x) { return tx(x); }).join(',\\ ') + '\\). Calculer l’inertie totale et la part d’inertie expliquée par le premier plan factoriel.'),
      champs: [num(tot, 'I_T', 0.01), num(k, '\\text{part}', 0.002)],
      corrige: p('L’inertie totale est la somme des valeurs propres, \\(' + tx(tot) + '\\) ; le premier plan en explique la part :') +
        '\\[\\frac{\\lambda_1+\\lambda_2}{I_T}=\\frac{' + tx(v[0]) + '+' + tx(v[1]) + '}{' + tx(tot) + '}=' + tx(k, 4) + '\\]'
    };
  } };

  /* ---------------- Data mining : ANOVA, AFC et ACM ---------------- */
  T['anova-simple'] = { titre: 'Test d’égalité des moyennes de trois groupes', gen: function (R) {
    var nj = [R.int(4, 8), R.int(4, 8), R.int(4, 8)], mj = [R.int(80, 200) / 10, R.int(80, 200) / 10, R.int(80, 200) / 10], sj = [R.int(10, 120), R.int(10, 120), R.int(10, 120)];
    var n = nj[0] + nj[1] + nj[2], y = (nj[0] * mj[0] + nj[1] * mj[1] + nj[2] * mj[2]) / n;
    var sce = nj.reduce(function (s, v, j) { return s + v * Math.pow(mj[j] - y, 2); }, 0), scr = sj[0] + sj[1] + sj[2];
    var F = (sce / 2) / (scr / (n - 3)), q = S.fisherQ(0.95, 2, n - 3), rej = F > q ? 0 : 1;
    return {
      enonce: p('Trois groupes d’effectifs \\(n_1=' + nj[0] + '\\), \\(n_2=' + nj[1] + '\\) et \\(n_3=' + nj[2] + '\\) ont pour moyennes \\(\\overline{Y}_1=' + tx(mj[0]) + '\\), \\(\\overline{Y}_2=' + tx(mj[1]) + '\\) et \\(\\overline{Y}_3=' + tx(mj[2]) + '\\) ; les sommes des carrés des écarts à la moyenne de chaque groupe valent ' + sj[0] + ', ' + sj[1] + ' et ' + sj[2] + '.') +
        p('Calculer la moyenne générale, la somme des carrés inter-groupes et la statistique de Fisher, puis tester l’égalité des trois moyennes au niveau 5 % ; on donne \\(f_{0{,}95}(2,' + (n - 3) + ')=' + tx(q, 3) + '\\).'),
      champs: [num(y, '\\overline{Y}', 0.01), num(sce, '\\text{SC}_{\\text{inter}}', Math.max(0.05, 0.005 * sce)), num(F, '\\widehat{F}', Math.max(0.02, 0.005 * F)), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[\\overline{Y}=\\frac{' + nj[0] + '\\times' + tx(mj[0]) + '+' + nj[1] + '\\times' + tx(mj[1]) + '+' + nj[2] + '\\times' + tx(mj[2]) + '}{' + n + '}=' + tx(y, 4) + '\\]' +
        '\\[\\text{SC}_{\\text{inter}}=\\sum_{j=1}^{3}n_j\\left(\\overline{Y}_j-\\overline{Y}\\right)^2=' + tx(sce, 3) + '\\qquad\\text{SC}_{\\text{intra}}=' + sj[0] + '+' + sj[1] + '+' + sj[2] + '=' + scr + '\\]' +
        '\\[\\widehat{F}=\\frac{\\text{SC}_{\\text{inter}}/(k-1)}{\\text{SC}_{\\text{intra}}/(n-k)}=\\frac{' + tx(sce, 3) + '/2}{' + scr + '/' + (n - 3) + '}=' + tx(F, 3) + '\\]' +
        p(rej === 0 ? 'Comme \\(\\widehat{F}>' + tx(q, 3) + '\\), on rejette l’égalité des moyennes : le facteur a un effet significatif au niveau 5 %.' : 'Comme \\(\\widehat{F}\\leq ' + tx(q, 3) + '\\), on ne rejette pas l’égalité des moyennes au niveau 5 %.')
    };
  } };

  T['anova-tableau'] = { titre: 'Compléter un tableau d’analyse de la variance', gen: function (R) {
    var k = R.int(3, 5), n = R.int(4, 12) * k, sct = R.int(200, 900), sce = Math.round(sct * R.int(5, 45) / 100), scr = sct - sce;
    var cmf = sce / (k - 1), cmr = scr / (n - k), F = cmf / cmr, q = S.fisherQ(0.95, k - 1, n - k), rej = F > q ? 0 : 1;
    return {
      enonce: p('Une ANOVA à un facteur porte sur \\(k=' + k + '\\) groupes et \\(n=' + n + '\\) observations. La somme des carrés totale vaut \\(\\text{SCT}=' + sct + '\\) et la somme des carrés inter-groupes \\(\\text{SC}_{\\text{inter}}=' + sce + '\\). Compléter le tableau d’analyse de la variance et conclure au niveau 5 % ; on donne \\(f_{0{,}95}(' + (k - 1) + ',' + (n - k) + ')=' + tx(q, 3) + '\\).'),
      champs: [num(scr, '\\text{SC}_{\\text{intra}}', 0.01), num(cmf, '\\text{CM}_F', Math.max(0.01, 0.002 * cmf)), num(cmr, '\\text{CM}_R', Math.max(0.01, 0.002 * cmr)), num(F, '\\widehat{F}', Math.max(0.02, 0.005 * F)), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[\\begin{array}{lcccc}\\text{Source}&\\text{SC}&\\text{ddl}&\\text{CM}&F\\\\\\hline\\text{Inter}&' + sce + '&' + (k - 1) + '&' + tx(cmf, 3) + '&' + tx(F, 3) + '\\\\\\text{Intra}&' + scr + '&' + (n - k) + '&' + tx(cmr, 3) + '&\\\\\\text{Total}&' + sct + '&' + (n - 1) + '&&\\end{array}\\]' +
        p('On a \\(\\text{SC}_{\\text{intra}}=\\text{SCT}-\\text{SC}_{\\text{inter}}\\), et chaque carré moyen est une somme de carrés divisée par ses degrés de liberté. ' + (rej === 0 ? 'Comme \\(\\widehat{F}>' + tx(q, 3) + '\\), on rejette l’égalité des moyennes.' : 'Comme \\(\\widehat{F}\\leq ' + tx(q, 3) + '\\), on ne rejette pas l’égalité des moyennes.') +
          ' Le rapport \\(\\text{SC}_{\\text{inter}}/\\text{SCT}=' + tx(sce / sct, 3) + '\\) est la part de la variabilité totale expliquée par le facteur.')
    };
  } };

  T['anova-deux-facteurs'] = { titre: 'Sommes des carrés d’une ANOVA à deux facteurs', gen: function (R) {
    var k2 = R.pick([2, 3]), m = R.int(3, 6), M = [[], []], i, j;
    for (i = 0; i < 2; i++) for (j = 0; j < k2; j++) M[i].push(R.int(10, 30));
    var scr = R.int(40, 300), g = 0, li = [0, 0], co = [];
    for (j = 0; j < k2; j++) co.push((M[0][j] + M[1][j]) / 2);
    for (i = 0; i < 2; i++) { for (j = 0; j < k2; j++) li[i] += M[i][j] / k2; g += li[i] / 2; }
    var sc1 = k2 * m * (Math.pow(li[0] - g, 2) + Math.pow(li[1] - g, 2)), sc2 = 0, sci = 0;
    for (j = 0; j < k2; j++) sc2 += 2 * m * Math.pow(co[j] - g, 2);
    for (i = 0; i < 2; i++) for (j = 0; j < k2; j++) sci += m * Math.pow(M[i][j] - li[i] - co[j] + g, 2);
    var dr = 2 * k2 * (m - 1), dI = k2 - 1, FI = (sci / dI) / (scr / dr), q = S.fisherQ(0.95, dI, dr), rej = FI > q ? 0 : 1;
    var tab = '\\[\\begin{array}{c|' + 'c'.repeat(k2) + '}&' + co.map(function (v, j) { return 'B_' + (j + 1); }).join('&') + '\\\\\\hline A_1&' + M[0].join('&') + '\\\\A_2&' + M[1].join('&') + '\\end{array}\\]';
    return {
      enonce: p('Un plan équilibré croise un facteur \\(A\\) à 2 modalités et un facteur \\(B\\) à ' + k2 + ' modalités, avec \\(m=' + m + '\\) observations par case. Les moyennes des cases sont :') + tab +
        p('La somme des carrés résiduelle vaut \\(\\text{SCR}=' + scr + '\\). Calculer \\(\\text{SC}_1\\), \\(\\text{SC}_2\\) et \\(\\text{SC}_I\\), puis tester l’interaction au niveau 5 % ; on donne \\(f_{0{,}95}(' + dI + ',' + dr + ')=' + tx(q, 3) + '\\).'),
      champs: [num(sc1, '\\text{SC}_1', Math.max(0.05, 0.003 * sc1)), num(sc2, '\\text{SC}_2', Math.max(0.05, 0.003 * sc2)), num(sci, '\\text{SC}_I', Math.max(0.05, 0.003 * sci)), num(FI, '\\widehat{F}_I', Math.max(0.02, 0.005 * FI)), choix(rej, 'Décision', DEC_REJ)],
      corrige: p('Moyenne générale \\(' + tx(g, 3) + '\\) ; moyennes en ligne \\(' + tx(li[0], 3) + '\\) et \\(' + tx(li[1], 3) + '\\) ; moyennes en colonne \\(' + co.map(function (v) { return tx(v, 3); }).join(',\\ ') + '\\).') +
        '\\[\\text{SC}_1=k_2m\\sum_{j_1}\\left(\\overline{Y}_{j_1,\\bullet}-\\overline{Y}\\right)^2=' + tx(sc1, 3) + '\\qquad\\text{SC}_2=k_1m\\sum_{j_2}\\left(\\overline{Y}_{\\bullet,j_2}-\\overline{Y}\\right)^2=' + tx(sc2, 3) + '\\]' +
        '\\[\\text{SC}_I=m\\sum_{j_1,j_2}\\left(\\overline{Y}_{j_1,j_2}-\\overline{Y}_{j_1,\\bullet}-\\overline{Y}_{\\bullet,j_2}+\\overline{Y}\\right)^2=' + tx(sci, 3) + '\\]' +
        '\\[\\widehat{F}_I=\\frac{\\text{SC}_I/((k_1-1)(k_2-1))}{\\text{SCR}/(k_1k_2(m-1))}=\\frac{' + tx(sci, 3) + '/' + dI + '}{' + scr + '/' + dr + '}=' + tx(FI, 3) + '\\]' +
        p(rej === 0 ? 'Comme \\(\\widehat{F}_I>' + tx(q, 3) + '\\), l’interaction est significative : les effets de \\(A\\) et de \\(B\\) ne s’interprètent pas isolément.' : 'Comme \\(\\widehat{F}_I\\leq ' + tx(q, 3) + '\\), l’interaction n’est pas significative : on peut interpréter les effets principaux.')
    };
  } };

  T['v-cramer'] = { titre: 'Intensité de la liaison : φ² et V de Cramér', gen: function (R) {
    var pp = R.int(2, 4), qq = R.int(2, 5), n = R.int(10, 200) * 10, d2 = R.int(20, 900) / 10, df = (pp - 1) * (qq - 1);
    var phi = d2 / n, V = Math.sqrt(phi / (Math.min(pp, qq) - 1)), c = CHI2_95[df], rej = d2 > c ? 0 : 1;
    return {
      enonce: p('Le croisement de deux variables qualitatives à \\(p=' + pp + '\\) et \\(q=' + qq + '\\) modalités, observées sur \\(n=' + n + '\\) individus, donne une statistique du \\(\\chi^2\\) égale à \\(' + tx(d2) + '\\). Tester l’indépendance au niveau 5 %, puis mesurer l’intensité de la liaison ; on donne \\(\\chi^2_{0{,}05}(' + df + ')=' + tx(c, 3) + '\\).'),
      champs: [choix(rej, 'Décision', ['On rejette l’indépendance', 'On ne rejette pas l’indépendance']), num(phi, '\\phi^2', Math.max(0.0005, 0.005 * phi)), num(V, 'V', 0.003)],
      corrige: p('Sous l’hypothèse d’indépendance, la statistique suit une loi du \\(\\chi^2\\) à \\((p-1)(q-1)=' + df + '\\) degrés de liberté. ' + (rej === 0 ? 'Comme \\(' + tx(d2) + '>' + tx(c, 3) + '\\), on rejette l’indépendance.' : 'Comme \\(' + tx(d2) + '\\leq ' + tx(c, 3) + '\\), on ne rejette pas l’indépendance.')) +
        '\\[\\phi^2=\\frac{\\chi^2}{n}=\\frac{' + tx(d2) + '}{' + n + '}=' + tx(phi, 4) + '\\qquad V=\\sqrt{\\frac{\\phi^2}{\\min(p,q)-1}}=\\sqrt{\\frac{' + tx(phi, 4) + '}{' + (Math.min(pp, qq) - 1) + '}}=' + tx(V, 3) + '\\]' +
        p('Le \\(V\\) de Cramér est compris entre 0 et 1 : il ne dépend ni de \\(n\\) ni de la taille du tableau, ce qui permet de comparer des liaisons. ' + (rej === 0 && V < 0.15 ? 'Ici, la liaison est significative mais faible : le test est sensible à la taille de l’échantillon.' : ''))
    };
  } };

  function tableau(N, lig, col) {
    return '\\[\\begin{array}{c|' + 'c'.repeat(N[0].length) + '}&' + col.join('&') + '\\\\\\hline ' + N.map(function (r, i) { return lig[i] + '&' + r.join('&'); }).join('\\\\') + '\\end{array}\\]';
  }
  function marges(N) {
    var li = N.map(function (r) { return r.reduce(function (s, v) { return s + v; }, 0); });
    var co = N[0].map(function (v, j) { return N.reduce(function (s, r) { return s + r[j]; }, 0); });
    return { li: li, co: co, n: li.reduce(function (s, v) { return s + v; }, 0) };
  }

  T['profil-ligne'] = { titre: 'Profil-ligne et profil moyen', gen: function (R) {
    var N = [[R.int(5, 60), R.int(5, 60), R.int(5, 60)], [R.int(5, 60), R.int(5, 60), R.int(5, 60)]], M = marges(N);
    var i = R.int(0, 1), j = R.int(0, 2), L = N[i][j] / M.li[i], c = M.co[j] / M.n;
    return {
      enonce: p('Tableau de contingence :') + tableau(N, ['a_1', 'a_2'], ['b_1', 'b_2', 'b_3']) +
        p('Calculer la composante d’indice \\(j=' + (j + 1) + '\\) du profil-ligne \\(\\textbf{L}_' + (i + 1) + '\\), puis la même composante du profil moyen \\(\\textbf{c}\\), et comparer.'),
      champs: [num(L, 'L_{' + (i + 1) + ',' + (j + 1) + '}', 0.002), num(c, 'c_{' + (j + 1) + '}', 0.002)],
      corrige: '\\[L_{' + (i + 1) + ',' + (j + 1) + '}=\\frac{f_{' + (i + 1) + ',' + (j + 1) + '}}{f_{' + (i + 1) + ',\\bullet}}=\\frac{n_{' + (i + 1) + ',' + (j + 1) + '}}{n_{' + (i + 1) + ',\\bullet}}=\\frac{' + N[i][j] + '}{' + M.li[i] + '}=' + tx(L, 4) + '\\qquad c_{' + (j + 1) + '}=f_{\\bullet,' + (j + 1) + '}=\\frac{' + M.co[j] + '}{' + M.n + '}=' + tx(c, 4) + '\\]' +
        p('Le profil-ligne complet est \\((' + N[i].map(function (v) { return tx(v / M.li[i], 3); }).join('\\,;\\,') + ')\\) et le profil moyen \\((' + M.co.map(function (v) { return tx(v / M.n, 3); }).join('\\,;\\,') + ')\\). ' +
          (L > c ? 'La modalité \\(b_' + (j + 1) + '\\) est sur-représentée dans la ligne \\(a_' + (i + 1) + '\\) par rapport à l’ensemble.' : 'La modalité \\(b_' + (j + 1) + '\\) est sous-représentée dans la ligne \\(a_' + (i + 1) + '\\) par rapport à l’ensemble.'))
    };
  } };

  T['distance-khi2'] = { titre: 'Distance du khi-deux entre deux profils-lignes', gen: function (R) {
    var N = [], i, j;
    for (i = 0; i < 3; i++) N.push([R.int(5, 50), R.int(5, 50), R.int(5, 50)]);
    var M = marges(N), L = N.map(function (r, i) { return r.map(function (v) { return v / M.li[i]; }); }), c = M.co.map(function (v) { return v / M.n; });
    var d12 = 0, d1c = 0;
    for (j = 0; j < 3; j++) { d12 += Math.pow(L[0][j] - L[1][j], 2) / c[j]; d1c += Math.pow(L[0][j] - c[j], 2) / c[j]; }
    return {
      enonce: p('Tableau de contingence :') + tableau(N, ['a_1', 'a_2', 'a_3'], ['b_1', 'b_2', 'b_3']) +
        p('Calculer la distance du \\(\\chi^2\\) au carré entre les profils-lignes \\(\\textbf{L}_1\\) et \\(\\textbf{L}_2\\), puis entre \\(\\textbf{L}_1\\) et le profil moyen \\(\\textbf{c}\\).'),
      champs: [num(d12, 'd^2_{\\chi^2}(\\textbf{L}_1,\\textbf{L}_2)', Math.max(0.0005, 0.01 * d12)), num(d1c, 'd^2_{\\chi^2}(\\textbf{L}_1,\\textbf{c})', Math.max(0.0005, 0.01 * d1c))],
      corrige: p('Les profils sont \\(\\textbf{L}_1=(' + L[0].map(function (v) { return tx(v, 4); }).join('\\,;\\,') + ')\\), \\(\\textbf{L}_2=(' + L[1].map(function (v) { return tx(v, 4); }).join('\\,;\\,') + ')\\) et \\(\\textbf{c}=(' + c.map(function (v) { return tx(v, 4); }).join('\\,;\\,') + ')\\). Chaque écart au carré est divisé par le poids de la colonne :') +
        '\\[d^2_{\\chi^2}(\\textbf{L}_1,\\textbf{L}_2)=\\sum_{j=1}^{3}\\frac{(L_{1,j}-L_{2,j})^2}{f_{\\bullet,j}}=' + tx(d12, 4) + '\\qquad d^2_{\\chi^2}(\\textbf{L}_1,\\textbf{c})=' + tx(d1c, 4) + '\\]' +
        p('La pondération par \\(1/f_{\\bullet,j}\\) donne plus de poids aux écarts portant sur les colonnes rares.')
    };
  } };

  T['inertie-afc'] = { titre: 'Inertie du nuage des profils-lignes', gen: function (R) {
    var N = [[R.int(5, 60), R.int(5, 60), R.int(5, 60)], [R.int(5, 60), R.int(5, 60), R.int(5, 60)]], M = marges(N), j;
    var c = M.co.map(function (v) { return v / M.n; }), I = [0, 0];
    for (var i = 0; i < 2; i++) for (j = 0; j < 3; j++) I[i] += M.li[i] / M.n * Math.pow(N[i][j] / M.li[i] - c[j], 2) / c[j];
    var phi = I[0] + I[1];
    return {
      enonce: p('Tableau de contingence :') + tableau(N, ['a_1', 'a_2'], ['b_1', 'b_2', 'b_3']) +
        p('Calculer l’inertie \\(I(1)\\) apportée par la ligne \\(a_1\\), l’inertie totale \\(\\phi^2\\) du nuage des profils-lignes, et en déduire la statistique du \\(\\chi^2\\).'),
      champs: [num(I[0], 'I(1)', Math.max(0.0005, 0.01 * I[0])), num(phi, '\\phi^2', Math.max(0.0005, 0.01 * phi)), num(M.n * phi, '\\chi^2', Math.max(0.05, 0.01 * M.n * phi))],
      corrige: p('Le profil moyen est \\(\\textbf{c}=(' + c.map(function (v) { return tx(v, 4); }).join('\\,;\\,') + ')\\) et les poids des lignes valent \\(' + tx(M.li[0] / M.n, 4) + '\\) et \\(' + tx(M.li[1] / M.n, 4) + '\\).') +
        '\\[I(i)=f_{i,\\bullet}\\,d^2_{\\chi^2}(\\textbf{L}_i,\\textbf{c})\\qquad I(1)=' + tx(I[0], 4) + '\\qquad I(2)=' + tx(I[1], 4) + '\\]' +
        '\\[\\phi^2=I(1)+I(2)=' + tx(phi, 4) + '\\qquad\\chi^2=n\\,\\phi^2=' + M.n + '\\times' + tx(phi, 4) + '=' + tx(M.n * phi, 2) + '\\]' +
        p('L’inertie totale de l’AFC est donc la statistique du \\(\\chi^2\\) divisée par l’effectif.')
    };
  } };

  T['contribution-afc'] = { titre: 'Contribution et qualité de représentation d’une modalité', gen: function (R) {
    var l1, f, p1, p2, ctr;
    do { l1 = R.int(80, 400) / 1000; f = R.int(5, 40) / 100; p1 = R.pick([-1, 1]) * R.int(2, 9) / 10; ctr = f * p1 * p1 / l1; } while (ctr > 0.9);
    p2 = R.pick([-1, 1]) * R.int(0, 6) / 10;
    var d2 = S.round(p1 * p1 + p2 * p2 + R.int(1, 30) / 100, 2), c1 = p1 * p1 / d2, c12 = (p1 * p1 + p2 * p2) / d2;
    return {
      enonce: p('Dans une AFC, le premier axe a pour valeur propre \\(\\lambda_1=' + tx(l1, 3) + '\\). La modalité-ligne \\(i\\) a pour poids \\(f_{i,\\bullet}=' + tx(f) + '\\), pour coordonnées \\(\\psi_{i,1}=' + tx(p1) + '\\) et \\(\\psi_{i,2}=' + tx(p2) + '\\) sur les deux premiers axes, et sa distance du \\(\\chi^2\\) au carré au profil moyen vaut \\(' + tx(d2) + '\\).') +
        p('Calculer sa contribution à l’inertie du premier axe, son cosinus carré sur cet axe et la qualité de sa représentation dans le premier plan.'),
      champs: [num(ctr, '\\text{CTR}_1(i)', 0.003), num(c1, '\\cos^2_1(i)', 0.003), num(c12, '\\cos^2_1(i)+\\cos^2_2(i)', 0.003)],
      corrige: '\\[\\text{CTR}_1(i)=\\frac{f_{i,\\bullet}\\,\\psi_{i,1}^2}{\\lambda_1}=\\frac{' + tx(f) + '\\times' + tx(p1 * p1, 4) + '}{' + tx(l1, 3) + '}=' + tx(ctr, 4) + '\\qquad\\cos^2_1(i)=\\frac{\\psi_{i,1}^2}{d^2_{\\chi^2}(\\textbf{L}_i,\\textbf{c})}=\\frac{' + tx(p1 * p1, 4) + '}{' + tx(d2) + '}=' + tx(c1, 4) + '\\]' +
        '\\[\\cos^2_1(i)+\\cos^2_2(i)=\\frac{' + tx(p1 * p1, 4) + '+' + tx(p2 * p2, 4) + '}{' + tx(d2) + '}=' + tx(c12, 4) + '\\]' +
        p('La contribution dit si la modalité fait l’axe ; le cosinus carré dit si l’axe représente bien la modalité. ' + (c12 < 0.5 ? 'Ici, la modalité est mal représentée dans le premier plan : sa position sur le graphique doit être lue avec prudence.' : 'Ici, plus de la moitié de l’écart de la modalité au profil moyen est restituée par le premier plan.'))
    };
  } };

  T['acm-inertie'] = { titre: 'Inertie d’une ACM : variables et modalités', gen: function (R) {
    var s = R.int(3, 6), Jv = [], J = 0;
    for (var v = 0; v < s; v++) { Jv.push(R.int(2, 5)); J += Jv[v]; }
    var w = R.int(0, s - 1), f = R.int(5, 60) / 100, IT = J / s - 1, Iv = (Jv[w] - 1) / s, Ik = (1 - f) / s;
    return {
      enonce: p('Une ACM porte sur \\(s=' + s + '\\) variables qualitatives, qui comptent respectivement ' + Jv.join(', ') + ' modalités. Calculer l’inertie totale du nuage, l’inertie apportée par la variable \\(V_' + (w + 1) + '\\), et celle apportée par une de ses modalités, possédée par une proportion \\(f_k=' + tx(f) + '\\) des individus.'),
      champs: [num(IT, 'I_T', 0.002), num(Iv, 'I(V_' + (w + 1) + ')', 0.002), num(Ik, 'I(k)', 0.002)],
      corrige: p('Le nombre total de modalités est \\(J=' + J + '\\).') +
        '\\[I_T=\\frac{J}{s}-1=\\frac{' + J + '}{' + s + '}-1=' + tx(IT, 4) + '\\qquad I(V_' + (w + 1) + ')=\\frac{J_' + (w + 1) + '-1}{s}=\\frac{' + (Jv[w] - 1) + '}{' + s + '}=' + tx(Iv, 4) + '\\qquad I(k)=\\frac{1-f_k}{s}=' + tx(Ik, 4) + '\\]' +
        p('Ces inerties ne dépendent que du codage, et non des liaisons entre les variables : une variable pèse d’autant plus qu’elle a de modalités, et une modalité d’autant plus qu’elle est rare.')
    };
  } };

  T['benzecri'] = { titre: 'Correction de Benzécri des valeurs propres', gen: function (R) {
    var s = R.int(3, 6), mu = [], k;
    var a = R.int(15, 45) / 100;
    mu.push(S.round(1 / s + a, 3));
    for (k = 1; k < 4; k++) mu.push(S.round(1 / s + a * R.int(5, 60) / 100 / k, 3));
    mu.sort(function (x, y) { return y - x; });
    var b = mu.map(function (m) { return Math.pow(s / (s - 1), 2) * Math.pow(m - 1 / s, 2); }), tot = b.reduce(function (x, y) { return x + y; }, 0);
    return {
      enonce: p('Une ACM porte sur \\(s=' + s + '\\) variables. Ses quatre premières valeurs propres, qui dépassent toutes \\(1/s\\), valent \\(' + mu.map(function (m) { return tx(m, 3); }).join(',\\ ') + '\\). Calculer la valeur propre corrigée de Benzécri du premier axe et sa part d’inertie corrigée parmi ces quatre axes.'),
      champs: [num(b[0], '\\mu_1^{\\text{Benz}}', Math.max(0.0005, 0.01 * b[0])), num(b[0] / tot, '\\text{part}', 0.003)],
      corrige: '\\[\\mu_k^{\\text{Benz}}=\\left(\\frac{s}{s-1}\\right)^2\\left(\\mu_k-\\frac{1}{s}\\right)^2\\qquad\\mu_1^{\\text{Benz}}=\\left(\\frac{' + s + '}{' + (s - 1) + '}\\right)^2\\left(' + tx(mu[0], 3) + '-' + tx(1 / s, 4) + '\\right)^2=' + tx(b[0], 4) + '\\]' +
        p('Les quatre valeurs corrigées valent \\(' + b.map(function (x) { return tx(x, 4); }).join(',\\ ') + '\\), de somme \\(' + tx(tot, 4) + '\\) ; la part corrigée du premier axe est donc \\(' + tx(b[0] / tot, 3) + '\\), contre \\(' + tx(mu[0] / (mu[0] + mu[1] + mu[2] + mu[3]), 3) + '\\) avant correction parmi ces quatre axes.') +
        p('La correction fait apparaître le premier axe comme bien plus dominant que ne le laissaient croire les valeurs propres brutes ; Greenacre lui reproche de surestimer cette domination.')
    };
  } };

  T['acm-eta2'] = { titre: 'Valeur propre et contributions par les rapports de corrélation', gen: function (R) {
    var s = R.int(3, 5), e = [];
    for (var v = 0; v < s; v++) e.push(R.int(5, 80) / 100);
    var mu = e.reduce(function (x, y) { return x + y; }, 0) / s, w = R.int(0, s - 1), ctr = e[w] / (s * mu);
    return {
      enonce: p('Dans une ACM sur \\(s=' + s + '\\) variables, les rapports de corrélation des variables avec le premier axe valent \\(' + e.map(function (x, v) { return '\\eta^2_{' + (v + 1) + ',1}=' + tx(x); }).join(',\\ ') + '\\). Calculer la première valeur propre, puis la contribution de la variable \\(V_' + (w + 1) + '\\) à l’inertie de l’axe.'),
      champs: [num(mu, '\\mu_1', 0.002), num(ctr, '\\text{CTR}_1(V_' + (w + 1) + ')', 0.003)],
      corrige: '\\[\\mu_1=\\frac{1}{s}\\sum_{v=1}^{s}\\eta^2_{v,1}=\\frac{' + e.map(function (x) { return tx(x); }).join('+') + '}{' + s + '}=' + tx(mu, 4) + '\\]' +
        p('La contribution d’une variable est la somme des contributions de ses modalités, soit :') +
        '\\[\\text{CTR}_1(V_' + (w + 1) + ')=\\frac{\\eta^2_{' + (w + 1) + ',1}}{s\\,\\mu_1}=\\frac{' + tx(e[w]) + '}{' + s + '\\times' + tx(mu, 4) + '}=' + tx(ctr, 4) + '\\]' +
        p('Les contributions des ' + s + ' variables somment à 1 ; une variable dont le rapport de corrélation dépasse la moyenne \\(\\mu_1\\) contribue plus que sa part \\(1/s\\).')
    };
  } };

  /* ---------------- Économétrie, chapitre 7 ---------------- */
  T['poisson-taux'] = { titre: 'Rapport des taux d’incidence d’un modèle de Poisson', gen: function (R) {
    var b0 = -R.int(5, 20) / 10, b = R.pick([-1, 1]) * R.int(5, 40) / 100, x = R.int(1, 5);
    var l = Math.exp(b0 + b * x);
    return {
      enonce: p('Dans un modèle de Poisson, \\(\\ln\\mathbb E[Y\\,|\\,x]=' + tx(b0) + sgn(b) + 'x\\). Calculer le nombre moyen d’événements prévu pour \\(x=' + x + '\\), le rapport des taux d’incidence de \\(x\\), et la probabilité de n’observer aucun événement pour \\(x=' + x + '\\).'),
      champs: [num(l, '\\lambda', 0.002), num(Math.exp(b), '\\mathrm{e}^{b}', 0.002), num(Math.exp(-l), 'P(Y=0)', 0.002)],
      corrige: '\\[\\lambda=\\exp(' + tx(b0) + sgn(b) + '\\times' + x + ')=' + tx(l, 4) + '\\qquad\\mathrm{e}^{b}=' + tx(Math.exp(b), 4) + '\\qquad P(Y=0)=\\mathrm{e}^{-\\lambda}=' + tx(Math.exp(-l), 4) + '\\]' +
        p('Une hausse d’une unité de \\(x\\) multiplie le nombre moyen d’événements par ' + tx(Math.exp(b), 4) + ', soit une variation de ' + tx(100 * (Math.exp(b) - 1), 1) + ' %.')
    };
  } };

  T['tobit-effet'] = { titre: 'Effet marginal dans un modèle Tobit', gen: function (R) {
    var xb = R.int(-15, 15) / 10, sig = R.int(10, 30) / 10, b = R.int(2, 20) / 10, z = xb / sig;
    function Ph(t) { var u = Math.abs(t), k = 1 / (1 + 0.2316419 * u), d = Math.exp(-u * u / 2) / Math.sqrt(2 * Math.PI), q = 1 - d * k * (0.31938153 + k * (-0.356563782 + k * (1.781477937 + k * (-1.821255978 + k * 1.330274429)))); return t >= 0 ? q : 1 - q; }
    var P = Ph(z);
    return {
      enonce: p('Dans un modèle Tobit censuré en 0, l’indice d’un individu vaut \\(\\textbf{x}_i^T\\textbf{b}=' + tx(xb) + '\\), avec \\(\\sigma=' + tx(sig) + '\\). Le coefficient d’une variable vaut ' + tx(b) + '. Calculer la probabilité que l’individu soit non censuré, puis l’effet marginal de la variable sur \\(\\mathbb E[Y_i\\,|\\,\\textbf{x}_i]\\).'),
      champs: [num(P, '\\Phi(z_i)', 0.005), num(P * b, '\\text{effet marginal}', 0.005)],
      corrige: p('On a \\(z_i=' + tx(xb) + '/' + tx(sig) + '=' + tx(z, 4) + '\\), d’où \\(P(Y_i>0)=\\Phi(z_i)\\approx ' + tx(P, 4) + '\\).') +
        '\\[\\frac{\\partial\\mathbb E[Y_i\\,|\\,\\textbf{x}_i]}{\\partial x_{i,j}}=\\Phi(z_i)\\,b_j\\approx ' + tx(P, 4) + '\\times' + tx(b) + '=' + tx(P * b, 4) + '\\]'
    };
  } };

  /* ---------------- Économétrie appliquée ---------------- */
  T['doubles-differences'] = { titre: 'Estimateur des doubles différences', gen: function (R) {
    var c0 = R.int(40, 70), c1 = c0 + R.int(-5, 8), t0 = c0 + R.int(-10, 10), t1 = t0 + (c1 - c0) + R.int(-6, 9);
    var dd = (t1 - t0) - (c1 - c0);
    return {
      enonce: p('Le résultat moyen d’un groupe traité passe de ' + t0 + ' avant la réforme à ' + t1 + ' après ; celui d’un groupe témoin passe de ' + c0 + ' à ' + c1 + '. Calculer l’estimateur des doubles différences.'),
      champs: [num(dd, '\\widehat{\\delta}', 0.001)],
      corrige: '\\[\\widehat{\\delta}=(' + t1 + '-' + t0 + ')-(' + c1 + '-' + c0 + ')=' + (t1 - t0) + (c1 - c0 < 0 ? '+' + (c0 - c1) : '-' + (c1 - c0)) + '=' + dd + '\\]' +
        p('Il attribue à la réforme l’écart d’évolution entre les deux groupes, en supposant que le groupe traité aurait évolué comme le groupe témoin sans elle.')
    };
  } };

  T['wald-late'] = { titre: 'Estimateur de Wald et effet local du traitement', gen: function (R) {
    var p0 = R.int(5, 30) / 100, p1 = p0 + R.int(10, 50) / 100, y0 = R.int(100, 200) * 10, eff = R.int(2, 40) * 10, y1 = y0 + eff * (p1 - p0);
    y1 = Math.round(y1);
    var w = (y1 - y0) / (p1 - p0);
    return {
      enonce: p('Un instrument binaire \\(Z\\) fait passer la part des individus traités de ' + tx(p0) + ' (pour \\(Z=0\\)) à ' + tx(p1) + ' (pour \\(Z=1\\)). Le résultat moyen vaut ' + y0 + ' pour \\(Z=0\\) et ' + y1 + ' pour \\(Z=1\\). Calculer l’estimateur de Wald.'),
      champs: [num(w, '\\widehat{b}_{\\text{Wald}}', Math.max(0.5, Math.abs(w) * 0.005))],
      corrige: '\\[\\widehat{b}_{\\text{Wald}}=\\frac{' + y1 + '-' + y0 + '}{' + tx(p1) + '-' + tx(p0) + '}=\\frac{' + (y1 - y0) + '}{' + tx(p1 - p0) + '}=' + tx(w, 2) + '\\]' +
        p('Sous l’hypothèse de monotonie, c’est l’effet moyen du traitement sur les complieurs, les ' + tx(100 * (p1 - p0), 0) + ' % d’individus dont l’instrument modifie le traitement.')
    };
  } };

  T['synthetique-poids'] = { titre: 'Poids d’un contrôle synthétique à deux témoins', gen: function (R) {
    var a = R.int(40, 55), b = a + R.int(8, 20), w = R.int(2, 8) / 10, y = Math.round((w * a + (1 - w) * b) * 10) / 10;
    var a2 = a + R.int(1, 4), b2 = b + R.int(1, 6), eff = R.int(-5, 5), yt = Math.round((w * a2 + (1 - w) * b2 + eff) * 10) / 10;
    return {
      enonce: p('Avant la politique, l’unité traitée vaut ' + tx(y) + ', et deux unités témoins valent ' + a + ' et ' + b + '. Trouver le poids \\(w\\) de la première témoin, de façon que \\(w\\times' + a + '+(1-w)\\times' + b + '=' + tx(y) + '\\). Après la politique, l’unité traitée vaut ' + tx(yt) + ' et les témoins ' + a2 + ' et ' + b2 + ' : estimer l’effet de la politique.'),
      champs: [num(w, 'w', 0.005), num(yt - (w * a2 + (1 - w) * b2), '\\widehat{\\tau}', 0.05)],
      corrige: '\\[w=\\frac{' + b + '-' + tx(y) + '}{' + b + '-' + a + '}=' + tx(w, 3) + '\\]' +
        p('L’unité synthétique vaut après la politique \\(' + tx(w) + '\\times' + a2 + '+' + tx(1 - w) + '\\times' + b2 + '=' + tx(w * a2 + (1 - w) * b2, 2) + '\\), d’où l’effet estimé \\(' + tx(yt) + '-' + tx(w * a2 + (1 - w) * b2, 2) + '=' + tx(yt - (w * a2 + (1 - w) * b2), 2) + '\\).')
    };
  } };

  T['hausman-simple'] = { titre: 'Test de Hausman sur un coefficient', gen: function (R) {
    var bfe = R.int(-30, 30) / 100, bre = bfe + R.pick([-1, 1]) * R.int(1, 15) / 100, vfe = R.int(20, 60) / 10000, vre = vfe - R.int(5, 15) / 10000;
    var H = Math.pow(bfe - bre, 2) / (vfe - vre);
    return {
      enonce: p('L’estimateur à effets fixes d’un coefficient vaut ' + tx(bfe) + ', de variance ' + tx(vfe, 4) + ' ; l’estimateur à effets aléatoires vaut ' + tx(bre) + ', de variance ' + tx(vre, 4) + '. Calculer la statistique de Hausman et conclure au niveau de 5 % (le quantile de la loi du \\(\\chi^2(1)\\) vaut 3,84).'),
      champs: [num(H, 'H', Math.max(0.01, H * 0.005)), choix(H > 3.841 ? 0 : 1, '\\text{décision}', ['effets fixes', 'effets aléatoires'])],
      corrige: '\\[H=\\frac{(\\widehat{b}_{\\text{FE}}-\\widehat{b}_{\\text{RE}})^2}{\\text{\\textbf{Var}}(\\widehat{b}_{\\text{FE}})-\\text{\\textbf{Var}}(\\widehat{b}_{\\text{RE}})}=\\frac{(' + tx(bfe - bre, 2) + ')^2}{' + tx(vfe - vre, 4) + '}=' + tx(H, 3) + '\\]' +
        p(H > 3.841 ? 'On rejette l’hypothèse nulle : les effets individuels sont corrélés aux régresseurs, et l’on retient les effets fixes.' : 'On ne rejette pas l’hypothèse nulle : on peut retenir les effets aléatoires, plus précis.')
    };
  } };

  /* ---------------- Intelligence artificielle ---------------- */
  T['cout-requete'] = { titre: 'Coût d’un traitement par API', gen: function (R) {
    var n = R.pick([500, 1000, 2000, 5000, 10000]), ti = R.int(2, 30) * 100, to = R.int(1, 10) * 50, pi = R.pick([0.15, 0.5, 1, 2.5, 3]), po = pi * R.pick([2, 4, 5]);
    var c = n * (ti * pi + to * po) / 1e6;
    return {
      enonce: p('Un script envoie ' + n + ' requêtes de ' + ti + ' tokens chacune, et reçoit ' + to + ' tokens par réponse. Le modèle coûte ' + tx(pi) + ' euro par million de tokens lus et ' + tx(po) + ' euros par million de tokens produits. Calculer le nombre total de tokens lus, puis le coût total en euros.'),
      champs: [num(n * ti, '\\text{tokens lus}', 1), num(c, '\\text{coût}', Math.max(0.01, c * 0.005))],
      corrige: '\\[' + n + '\\times' + ti + '=' + (n * ti) + '\\ \\text{tokens lus}\\qquad ' + n + '\\times' + to + '=' + (n * to) + '\\ \\text{tokens produits}\\]' +
        '\\[\\text{coût}=\\frac{' + (n * ti) + '\\times' + tx(pi) + '+' + (n * to) + '\\times' + tx(po) + '}{10^6}=' + tx(c, 3) + '\\ \\text{euros}\\]'
    };
  } };

  T['memoire-poids'] = { titre: 'Mémoire occupée par les poids d’un modèle', gen: function (R) {
    var P = R.pick([1, 3, 7, 8, 13, 14, 32, 70]), b = R.pick([4, 8, 16]), go = P * b / 8;
    return {
      enonce: p('Un modèle compte ' + P + ' milliards de paramètres, chacun stocké sur ' + b + ' bits. Calculer la mémoire occupée par ses poids, en gigaoctets (un milliard d’octets), puis dire s’il tient dans une carte graphique de 24 Go.'),
      champs: [num(go, '\\text{Go}', 0.01), choix(go <= 24 ? 0 : 1, '\\text{24 Go}', ['il tient', 'il ne tient pas'])],
      corrige: '\\[' + P + '\\times 10^9\\times\\frac{' + b + '}{8}\\ \\text{octets}=' + tx(go) + '\\ \\text{Go}\\]' +
        p(go <= 24 ? 'Les poids tiennent dans 24 Go ; il faut encore un peu de mémoire pour le contexte.' : 'Les poids ne tiennent pas dans 24 Go : il faut quantifier davantage le modèle, ou choisir un modèle plus petit.')
    };
  } };

  T['softmax-temp'] = { titre: 'Probabilités d’un softmax avec température', gen: function (R) {
    var z = [R.int(10, 40) / 10, R.int(0, 30) / 10, R.int(-10, 20) / 10], T = R.pick([0.5, 1, 1.5, 2]);
    var e = z.map(function (v) { return Math.exp(v / T); }), s = e[0] + e[1] + e[2];
    return {
      enonce: p('Un modèle attribue les scores (logits) \\(' + z.map(function (v) { return tx(v); }).join(',\\ ') + '\\) à trois tokens candidats. Avec une température \\(T=' + tx(T) + '\\), calculer la probabilité de tirer le premier token.'),
      champs: [num(e[0] / s, 'p_1', 0.003)],
      corrige: '\\[p_1=\\frac{\\mathrm{e}^{z_1/T}}{\\mathrm{e}^{z_1/T}+\\mathrm{e}^{z_2/T}+\\mathrm{e}^{z_3/T}}=\\frac{' + tx(e[0], 3) + '}{' + tx(e[0], 3) + '+' + tx(e[1], 3) + '+' + tx(e[2], 3) + '}=' + tx(e[0] / s, 4) + '\\]' +
        p('Une température plus basse concentre la probabilité sur le token de plus grand score ; une température plus haute l’étale.')
    };
  } };

  T['fiabilite-etapes'] = { titre: 'Fiabilité d’un agent à plusieurs étapes', gen: function (R) {
    var p0 = R.int(900, 995) / 1000, n = R.int(3, 25);
    return {
      enonce: p('Un agent enchaîne ' + n + ' étapes indépendantes, réussies chacune avec la probabilité ' + tx(p0, 3) + '. Calculer la probabilité qu’il mène toute la tâche à bien, puis le nombre moyen d’échecs sur 1 000 tâches.'),
      champs: [num(Math.pow(p0, n), 'P', 0.003), num(1000 * (1 - Math.pow(p0, n)), '\\text{échecs}', 2)],
      corrige: '\\[P=' + tx(p0, 3) + '^{' + n + '}=' + tx(Math.pow(p0, n), 4) + '\\]' +
        p('Sur 1 000 tâches, environ ' + tx(1000 * (1 - Math.pow(p0, n)), 0) + ' échouent : la fiabilité d’une chaîne décroît vite avec sa longueur.')
    };
  } };

  T['cosinus-vecteurs'] = { titre: 'Similarité cosinus de deux plongements', gen: function (R) {
    var u = [R.int(-4, 5), R.int(-4, 5), R.int(-4, 5)], v = [R.int(-4, 5), R.int(-4, 5), R.int(-4, 5)];
    if (!u[0] && !u[1] && !u[2]) u[0] = 1; if (!v[0] && !v[1] && !v[2]) v[1] = 1;
    var ps = u[0] * v[0] + u[1] * v[1] + u[2] * v[2], nu = Math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2]), nv = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    return {
      enonce: p('Calculer le produit scalaire, puis la similarité cosinus des plongements \\(u=(' + u.join(',') + ')\\) et \\(v=(' + v.join(',') + ')\\).'),
      champs: [num(ps, 'u\\cdot v', 0.001), num(ps / (nu * nv), '\\cos(u,v)', 0.003)],
      corrige: '\\[u\\cdot v=' + ps + '\\qquad\\lVert u\\rVert=' + tx(nu, 4) + '\\qquad\\lVert v\\rVert=' + tx(nv, 4) + '\\qquad\\cos(u,v)=\\frac{' + ps + '}{' + tx(nu, 4) + '\\times' + tx(nv, 4) + '}=' + tx(ps / (nu * nv), 4) + '\\]'
    };
  } };

  T['minutes-actions'] = { titre: 'Minutes consommées par un workflow planifié', gen: function (R) {
    var f = R.pick([5, 10, 15, 20, 30, 60]), d = R.int(1, 5), q = R.pick([2000, 3000]);
    var m = 60 / f * 24 * 30 * d;
    return {
      enonce: p('Un workflow GitHub Actions s’exécute toutes les ' + f + ' minutes et dure ' + d + ' minute' + (d > 1 ? 's' : '') + '. Combien de minutes consomme-t-il en 30 jours ? Le quota de ' + q + ' minutes d’un dépôt privé suffit-il ?'),
      champs: [num(m, '\\text{minutes}', 1), choix(m <= q ? 0 : 1, '\\text{quota}', ['il suffit', 'il ne suffit pas'])],
      corrige: '\\[\\frac{60}{' + f + '}\\times 24\\times 30\\times' + d + '=' + m + '\\ \\text{minutes}\\]' +
        p(m <= q ? 'Le quota suffit.' : 'Le quota est dépassé : on peut rendre le dépôt public, sans secret ni donnée personnelle, ou réduire la fréquence des exécutions.')
    };
  } };

  /* ---------------- Décembre 2026 : Jarque-Bera, lasso, logit ordonné, Bayes naïf, DBSCAN ---------------- */
  T['jarque-bera'] = { titre: 'Statistique de Jarque-Bera', gen: function (R) {
    var n = R.pick([50, 80, 100, 150, 200, 300, 500]), Sk = R.int(-8, 8) / 10, K = R.int(25, 55) / 10;
    var jb = n / 6 * (Sk * Sk + (K - 3) * (K - 3) / 4), rej = jb > 5.99 ? 0 : 1;
    return {
      enonce: p('Les résidus d’une régression estimée sur \\(n=' + n + '\\) observations ont un coefficient d’asymétrie \\(S=' + tx(Sk) + '\\) et un coefficient d’aplatissement \\(K=' + tx(K) + '\\). Calculer la statistique de Jarque-Bera et conclure au niveau de 5 %, sachant que le quantile d’ordre 0,95 de la loi du \\(\\chi^2\\) à deux degrés de liberté vaut 5,99.'),
      champs: [num(jb, '\\text{JB}', 0.02), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[\\text{JB}=\\frac{' + n + '}{6}\\left((' + tx(Sk) + ')^2+\\frac{(' + tx(K) + '-3)^2}{4}\\right)=' + tx(jb, 3) + '\\]' +
        p(rej === 0 ? 'La statistique dépasse 5,99 : on rejette l’hypothèse de normalité des perturbations.' : 'La statistique ne dépasse pas 5,99 : on ne rejette pas l’hypothèse de normalité des perturbations.')
    };
  } };

  T['lasso-seuil'] = { titre: 'Estimations ridge et lasso de régresseurs orthonormés', gen: function (R) {
    var b = R.int(-30, 30) / 10, lam = R.pick([0.5, 1, 1.5, 2, 3, 4]);
    if (b === 0) b = 1.2;
    var rid = b / (1 + lam), las = (b > 0 ? 1 : -1) * Math.max(Math.abs(b) - lam / 2, 0);
    return {
      enonce: p('Les régresseurs sont centrés et orthonormés, et l’estimation des moindres carrés d’un coefficient vaut \\(\\widehat{b}_j=' + tx(b) + '\\). Calculer son estimation par la régression ridge et par le lasso, pour \\(\\lambda=' + tx(lam) + '\\).'),
      champs: [num(rid, '\\widehat{b}_{j,\\text{ridge}}', 0.002), num(las, '\\widehat{b}_{j,\\text{lasso}}', 0.002)],
      corrige: '\\[\\widehat{b}_{j,\\text{ridge}}=\\frac{' + tx(b) + '}{1+' + tx(lam) + '}=' + tx(rid, 4) + '\\qquad\\widehat{b}_{j,\\text{lasso}}=\\text{signe}(\\widehat{b}_j)\\max\\left(|' + tx(b) + '|-' + tx(lam / 2) + ',0\\right)=' + tx(las, 4) + '\\]' +
        p(las === 0 ? 'Le seuil \\(\\lambda/2\\) dépasse la valeur absolue du coefficient : le lasso l’annule, alors que la régression ridge le réduit seulement.' : 'Le lasso retranche \\(\\lambda/2\\) à la valeur absolue du coefficient ; la régression ridge le divise par \\(1+\\lambda\\).')
    };
  } };

  T['logit-ordonne'] = { titre: 'Probabilités d’un logit ordonné', gen: function (R) {
    var c1 = R.int(-20, 0) / 10, c2 = c1 + R.int(10, 25) / 10, v = R.int(-15, 15) / 10;
    function L(t) { return 1 / (1 + Math.exp(-t)); }
    var p0 = L(c1 - v), p1 = L(c2 - v) - L(c1 - v), p2 = 1 - L(c2 - v);
    return {
      enonce: p('Dans un logit ordonné à trois modalités (0, 1 et 2), les seuils valent \\(c_1=' + tx(c1) + '\\) et \\(c_2=' + tx(c2) + '\\), et l’indice d’un individu vaut \\(\\textbf{x}_i^T\\textbf{b}=' + tx(v) + '\\). Calculer les probabilités des trois modalités, avec \\(\\Lambda(t)=1/(1+\\mathrm{e}^{-t})\\).'),
      champs: [num(p0, '\\mathbb{P}(Y_i=0)', 0.003), num(p1, '\\mathbb{P}(Y_i=1)', 0.003), num(p2, '\\mathbb{P}(Y_i=2)', 0.003)],
      corrige: '\\[\\mathbb{P}(Y_i\\leq 0)=\\Lambda(' + tx(c1) + '-(' + tx(v) + '))=' + tx(p0, 4) + '\\qquad\\mathbb{P}(Y_i\\leq 1)=\\Lambda(' + tx(c2) + '-(' + tx(v) + '))=' + tx(p0 + p1, 4) + '\\]' +
        p('D’où \\(\\mathbb{P}(Y_i=0)\\approx ' + tx(p0, 3) + '\\), \\(\\mathbb{P}(Y_i=1)\\approx ' + tx(p1, 3) + '\\) et \\(\\mathbb{P}(Y_i=2)\\approx ' + tx(p2, 3) + '\\).')
    };
  } };

  T['bayes-naif'] = { titre: 'Probabilité a posteriori d’un classifieur bayésien naïf', gen: function (R) {
    var pi = R.int(10, 50) / 100, a1 = R.int(20, 60) / 100, a0 = R.int(2, 15) / 100, b1 = R.int(1, 10) / 100, b0 = R.int(10, 40) / 100;
    var s1 = pi * a1 * (1 - b1), s0 = (1 - pi) * a0 * (1 - b0), post = s1 / (s1 + s0);
    return {
      enonce: p('Un filtre estime à ' + tx(100 * pi, 0) + ' % la part des courriers indésirables. Le mot A apparaît dans ' + tx(100 * a1, 0) + ' % des courriers indésirables et dans ' + tx(100 * a0, 0) + ' % des autres ; le mot B dans ' + tx(100 * b1, 0) + ' % des courriers indésirables et dans ' + tx(100 * b0, 0) + ' % des autres. Un courrier contient A mais pas B. Calculer, avec l’hypothèse du classifieur bayésien naïf, la probabilité a posteriori qu’il soit indésirable.'),
      champs: [num(post, '\\mathbb{P}(\\text{indésirable}\\,|\\,A,\\bar{B})', 0.003)],
      corrige: '\\[\\frac{' + tx(pi) + '\\times ' + tx(a1) + '\\times ' + tx(1 - b1) + '}{' + tx(pi) + '\\times ' + tx(a1) + '\\times ' + tx(1 - b1) + '+' + tx(1 - pi) + '\\times ' + tx(a0) + '\\times ' + tx(1 - b0) + '}=\\frac{' + tx(s1, 5) + '}{' + tx(s1 + s0, 5) + '}\\approx ' + tx(post, 4) + '\\]' +
        p('Les deux mots sont supposés indépendants dans chaque classe : la vraisemblance d’une classe est le produit des probabilités de chaque mot, présent ou absent.')
    };
  } };

  T['dbscan-points'] = { titre: 'Points centraux et bruit pour DBSCAN', gen: function (R) {
    var x = [], v = 0;
    for (var i = 0; i < 9; i++) { v += R.pick([0.5, 0.5, 1, 1, 1.5, 2, 3]); x.push(v); }
    var eps = R.pick([1, 1.5]), m = R.pick([3, 3, 4]);
    var SEPD = ' ; ';
    var vois = x.map(function (a) { return x.filter(function (b) { return Math.abs(a - b) <= eps + 1e-9; }).length; });
    var cen = vois.map(function (k) { return k >= m; });
    var bord = x.map(function (a, i) { return !cen[i] && x.some(function (b, j) { return cen[j] && Math.abs(a - b) <= eps + 1e-9; }); });
    var nc = cen.filter(Boolean).length, nb = x.filter(function (a, i) { return !cen[i] && !bord[i]; }).length;
    return {
      enonce: p('On applique DBSCAN, avec \\(\\varepsilon=' + tx(eps) + '\\) et \\(m=' + m + '\\) (le point lui-même compris), à neuf points d’une droite d’abscisses ' + x.map(function (a) { return '\\(' + tx(a) + '\\)'; }).join(SEPD) + '. Combien de points sont centraux ? Combien sont du bruit ?'),
      champs: [num(nc, '\\text{points centraux}', 0), num(nb, '\\text{bruit}', 0)],
      corrige: p('Effectifs des \\(\\varepsilon\\)-voisinages, point compris : ' + x.map(function (a, i) { return '\\(' + tx(a) + '\\) (' + vois[i] + ')'; }).join(SEPD) + '.') +
        p('Les points dont le voisinage compte au moins ' + m + ' points sont centraux (' + nc + ') ; les autres sont des points de bord s’ils sont voisins d’un point central, du bruit sinon (' + nb + ').')
    };
  } };

  /* ---------------- Intelligence artificielle, chapitre 2 : les fondements ---------------- */
  T['attention-poids'] = { titre: 'Poids d’attention d’un token', gen: function (R) {
    var sc = [R.int(-2, 3), R.int(-2, 3), R.int(-2, 3)];
    var e = sc.map(function (x) { return Math.exp(x); }), tot = e[0] + e[1] + e[2];
    var a = e.map(function (x) { return x / tot; });
    return {
      enonce: p('Les scores d’attention d’un token pour les trois tokens du texte valent \\(s_1=' + tx(sc[0]) + '\\), \\(s_2=' + tx(sc[1]) + '\\) et \\(s_3=' + tx(sc[2]) + '\\). Calculer les poids d’attention obtenus par la fonction softmax.'),
      champs: [num(a[0], 'a_1', 0.003), num(a[1], 'a_2', 0.003), num(a[2], 'a_3', 0.003)],
      corrige: '\\[a_j=\\frac{\\mathrm{e}^{s_j}}{\\mathrm{e}^{' + tx(sc[0]) + '}+\\mathrm{e}^{' + tx(sc[1]) + '}+\\mathrm{e}^{' + tx(sc[2]) + '}}\\qquad\\mathrm{e}^{s_1}+\\mathrm{e}^{s_2}+\\mathrm{e}^{s_3}\\approx ' + tx(tot, 3) + '\\]' +
        p('D’où \\(a_1\\approx ' + tx(a[0], 3) + '\\), \\(a_2\\approx ' + tx(a[1], 3) + '\\) et \\(a_3\\approx ' + tx(a[2], 3) + '\\) : les poids sont positifs et de somme 1.')
    };
  } };

  T['perplexite'] = { titre: 'Perte d’entropie croisée et perplexité', gen: function (R) {
    var pr = [R.pick([0.5, 0.25, 0.125, 0.8, 0.4, 0.2, 0.1]), R.pick([0.5, 0.25, 0.8, 0.4, 0.2]), R.pick([0.5, 0.25, 0.125, 0.8, 0.4])];
    var L = -(Math.log(pr[0]) + Math.log(pr[1]) + Math.log(pr[2])) / 3, ppl = Math.exp(L);
    return {
      enonce: p('Sur un texte de trois tokens, un modèle attribue aux bons tokens les probabilités \\(' + tx(pr[0]) + '\\), \\(' + tx(pr[1]) + '\\) et \\(' + tx(pr[2]) + '\\). Calculer la perte d’entropie croisée et la perplexité.'),
      champs: [num(L, '\\mathcal L', 0.005), num(ppl, '\\text{perplexité}', 0.01)],
      corrige: '\\[\\mathcal L=-\\frac{1}{3}\\left(\\ln ' + tx(pr[0]) + '+\\ln ' + tx(pr[1]) + '+\\ln ' + tx(pr[2]) + '\\right)\\approx ' + tx(L, 4) + '\\qquad\\exp(\\mathcal L)\\approx ' + tx(ppl, 3) + '\\]' +
        p('La perplexité est l’inverse de la moyenne géométrique des probabilités des bons tokens : le modèle hésite comme entre ' + tx(ppl, 2) + ' tokens équiprobables.')
    };
  } };

  T['parametres-transformer'] = { titre: 'Nombre de paramètres d’un Transformer', gen: function (R) {
    var L = R.pick([24, 32, 40, 48, 60, 80]), d = R.pick([2048, 3072, 4096, 5120, 6144, 8192]);
    var N = 12 * L * d * d / 1e9;
    return {
      enonce: p('Un Transformer empile \\(L=' + L + '\\) blocs de dimension \\(d=' + tx(d) + '\\). Estimer son nombre de paramètres, en milliards, sans compter les plongements, puis la mémoire nécessaire, en gigaoctets, pour les stocker sur 16 bits.'),
      champs: [num(N, 'N\\ (\\text{milliards})', Math.max(0.05, 0.01 * N)), num(2 * N, '\\text{mémoire (Go)}', Math.max(0.1, 0.02 * N))],
      corrige: '\\[N\\approx 12\\,L\\,d^2=12\\times ' + L + '\\times ' + tx(d) + '^2\\approx ' + tx(N, 2) + '\\times 10^9\\]' +
        p('Chaque bloc compte environ \\(4d^2\\) paramètres d’attention et \\(8d^2\\) de réseau à propagation directe. Sur 16 bits, soit 2 octets par paramètre, il faut environ ' + tx(2 * N, 1) + ' Go.')
    };
  } };

  /* ---------------- Économétrie, chapitre 6 : endogénéité et inférence asymptotique ---------------- */
  /* entiers à cinq chiffres ou plus : séparateur de milliers (espace fine en français, virgule en anglais ; \, en formule) */
  function mil(v, m) {
    var t = String(Math.round(v));
    if (t.replace('-', '').length < 5) return t;
    return t.replace(/\B(?=(\d{3})+(?!\d))/g, m ? '\\,' : (document.documentElement.lang === 'en' ? ',' : '\u202f'));
  }

  T['erreur-mesure'] = { titre: 'Biais d’atténuation dû à une erreur de mesure', gen: function (R) {
    var b = R.pick([0.5, 0.8, 1.2, 1.5, 2, 2.5]), vx = R.pick([1, 2, 4, 5, 9]), ve = R.pick([0.25, 0.5, 1, 2, 3]);
    var lam = vx / (vx + ve), pl = b * lam;
    return {
      enonce: p('Dans le modèle \\(Y_i=a+bX_i^*+u_i\\), avec \\(b=' + tx(b) + '\\), la variable \\(X_i^*\\) est observée avec une erreur : on dispose de \\(X_i=X_i^*+e_i\\), où \\(e_i\\) est indépendante de \\(X_i^*\\) et de \\(u_i\\). On a \\(\\text{\\textbf{Var}}(X_i^*)=' + tx(vx) + '\\) et \\(\\text{\\textbf{Var}}(e_i)=' + tx(ve) + '\\). Calculer le facteur d’atténuation et la limite en probabilité de l’estimateur des moindres carrés de la régression de \\(Y\\) sur \\(X\\).'),
      champs: [num(lam, '\\lambda', 0.005), num(pl, '\\text{plim}\\,\\widehat{b}', 0.01)],
      corrige: '\\[\\lambda=\\frac{\\text{\\textbf{Var}}(X^*)}{\\text{\\textbf{Var}}(X^*)+\\text{\\textbf{Var}}(e)}=\\frac{' + tx(vx) + '}{' + tx(vx) + '+' + tx(ve) + '}\\approx ' + tx(lam, 3) + '\\qquad\\text{plim}\\,\\widehat{b}=\\lambda b\\approx ' + tx(pl, 3) + '\\]' +
        p('L’erreur de mesure rend le régresseur endogène, car \\(X_i\\) est corrélé avec la perturbation \\(u_i-be_i\\) du modèle écrit en fonction de \\(X_i\\). L’estimateur est biaisé vers zéro, même avec un très grand échantillon.')
    };
  } };

  T['biais-omission'] = { titre: 'Biais de variable omise', gen: function (R) {
    var b1 = R.pick([0.5, 1, 1.5, 2]), b2 = R.pick([-2, -1, -0.5, 0.5, 1, 2, 3]), v1 = R.pick([1, 2, 4]), c12 = R.pick([-1, -0.5, 0.5, 1, 1.5]);
    var pl = b1 + b2 * c12 / v1;
    return {
      enonce: p('Le vrai modèle est \\(Y_i=b_0+b_1X_{1,i}+b_2X_{2,i}+u_i\\), avec \\(b_1=' + tx(b1) + '\\) et \\(b_2=' + tx(b2) + '\\), et les perturbations sont exogènes. On régresse pourtant \\(Y\\) sur \\(X_1\\) seule. Sachant que \\(\\text{\\textbf{Var}}(X_1)=' + tx(v1) + '\\) et \\(\\text{\\textbf{Cov}}(X_1,X_2)=' + tx(c12) + '\\), calculer la limite en probabilité de l’estimateur de \\(b_1\\).'),
      champs: [num(pl, '\\text{plim}\\,\\widehat{b}_1', 0.01)],
      corrige: '\\[\\text{plim}\\,\\widehat{b}_1=b_1+b_2\\,\\frac{\\text{\\textbf{Cov}}(X_1,X_2)}{\\text{\\textbf{Var}}(X_1)}=' + tx(b1) + (b2 < 0 ? '' : '+') + tx(b2) + '\\times\\frac{' + tx(c12) + '}{' + tx(v1) + '}=' + tx(pl, 3) + '\\]' +
        p('La variable omise passe dans la perturbation, qui devient corrélée avec \\(X_1\\) : le biais a le signe du produit de \\(b_2\\) et de la covariance entre les deux régresseurs, ici ' + (b2 * c12 > 0 ? 'positif' : 'négatif') + '.')
    };
  } };

  T['estimateur-vi'] = { titre: 'Estimateur des variables instrumentales', gen: function (R) {
    var czx = R.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5]), b = R.pick([0.5, 0.8, 1, 1.5, 2]), czy = S.round(b * czx, 3), vx = R.pick([2, 2.5, 3, 4]), cxy = S.round(b * vx + R.pick([0.5, 0.8, 1, 1.5]), 3);
    var biv = czy / czx, bmco = cxy / vx;
    return {
      enonce: p('Sur un échantillon, on obtient les covariances empiriques \\(\\widetilde{\\textbf{Cov}}(\\textbf{Z},\\textbf{Y})=' + tx(czy) + '\\), \\(\\widetilde{\\textbf{Cov}}(\\textbf{Z},\\textbf{X})=' + tx(czx) + '\\), \\(\\widetilde{\\textbf{Cov}}(\\textbf{X},\\textbf{Y})=' + tx(cxy) + '\\) et la variance \\(\\widetilde{\\textbf{Var}}(\\textbf{X})=' + tx(vx) + '\\). Calculer l’estimateur des moindres carrés et l’estimateur des variables instrumentales de la pente, avec l’instrument \\(Z\\).'),
      champs: [num(bmco, '\\widehat{b}_{\\text{MCO}}', 0.01), num(biv, '\\widehat{b}_{\\text{VI}}', 0.01)],
      corrige: '\\[\\widehat{b}_{\\text{MCO}}=\\frac{' + tx(cxy) + '}{' + tx(vx) + '}\\approx ' + tx(bmco, 3) + '\\qquad\\widehat{b}_{\\text{VI}}=\\frac{\\widetilde{\\textbf{Cov}}(\\textbf{Z},\\textbf{Y})}{\\widetilde{\\textbf{Cov}}(\\textbf{Z},\\textbf{X})}=\\frac{' + tx(czy) + '}{' + tx(czx) + '}\\approx ' + tx(biv, 3) + '\\]' +
        p('L’écart entre les deux estimateurs suggère que \\(X\\) est endogène : l’estimateur des moindres carrés est alors biaisé, tandis que l’estimateur des variables instrumentales reste convergent si l’instrument est exogène et corrélé avec \\(X\\).')
    };
  } };

  T['premier-etage'] = { titre: 'Premier étage des doubles moindres carrés', gen: function (R) {
    var pi = R.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), se = R.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]), b = R.pick([0.5, 1, 1.5, 2]), g = S.round(b * pi, 3);
    var t = pi / se, F0 = t * t, b2 = g / pi, faible = F0 < 10 ? 0 : 1;
    return {
      enonce: p('Avec un seul instrument \\(Z\\) et un seul régresseur endogène \\(X\\), la régression de \\(X\\) sur \\(Z\\) (premier étage) donne un coefficient \\(\\widehat{\\pi}=' + tx(pi) + '\\), d’écart-type \\(' + tx(se) + '\\), et la régression de \\(Y\\) sur \\(Z\\) (forme réduite) un coefficient \\(\\widehat{\\gamma}=' + tx(g) + '\\). Calculer la statistique de Fisher du premier étage et l’estimateur des doubles moindres carrés, et dire si l’instrument est faible.'),
      champs: [num(F0, 'F', Math.max(0.05, F0 * 0.01)), num(b2, '\\widehat{b}_{\\text{2SLS}}', 0.01), choix(faible, 'Instrument', ['faible (F < 10)', 'non faible (F ≥ 10)'])],
      corrige: '\\[F=\\left(\\frac{' + tx(pi) + '}{' + tx(se) + '}\\right)^2\\approx ' + tx(F0, 2) + '\\qquad\\widehat{b}_{\\text{2SLS}}=\\frac{\\widehat{\\gamma}}{\\widehat{\\pi}}=\\frac{' + tx(g) + '}{' + tx(pi) + '}\\approx ' + tx(b2, 3) + '\\]' +
        p('Avec un seul instrument, la statistique de Fisher du premier étage est le carré de la statistique de Student de \\(\\widehat{\\pi}\\). ' + (F0 < 10 ? 'Elle est inférieure à la règle empirique de 10 : l’instrument est faible, et l’estimateur des doubles moindres carrés risque d’être biaisé vers celui des moindres carrés, avec une inférence peu fiable.' : 'Elle dépasse la règle empirique de 10 : l’instrument n’est pas faible.') + ' L’estimateur des doubles moindres carrés est ici le rapport de la forme réduite au premier étage.')
    };
  } };

  T['mv-bernoulli'] = { titre: 'Maximum de vraisemblance et test du rapport de vraisemblance', gen: function (R) {
    var n = R.pick([50, 80, 100, 120, 200]), k = R.int(Math.round(0.2 * n), Math.round(0.7 * n)), p0 = R.pick([0.3, 0.4, 0.5]);
    var ph = k / n, se = Math.sqrt(ph * (1 - ph) / n);
    var l1 = k * Math.log(ph) + (n - k) * Math.log(1 - ph), l0 = k * Math.log(p0) + (n - k) * Math.log(1 - p0), LR = 2 * (l1 - l0), rej = LR > 3.841 ? 0 : 1;
    return {
      enonce: p('Sur \\(n=' + n + '\\) clients, \\(' + k + '\\) ont répondu favorablement à une offre ; on modélise chaque réponse par une loi de Bernoulli de paramètre \\(p\\). Calculer l’estimateur du maximum de vraisemblance de \\(p\\), son écart-type estimé, et la statistique du rapport de vraisemblance pour tester \\(H_0\\colon p=' + tx(p0) + '\\) au niveau de 5 %.'),
      champs: [num(ph, '\\widehat{p}', 0.002), num(se, '\\text{écart-type estimé}', 0.002), num(LR, 'LR', 0.05), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[\\widehat{p}=\\frac{' + k + '}{' + n + '}\\approx ' + tx(ph, 4) + '\\qquad\\sqrt{\\frac{\\widehat{p}(1-\\widehat{p})}{n}}\\approx ' + tx(se, 4) + '\\]' +
        '\\[LR=2\\left[\\ell(\\widehat{p})-\\ell(' + tx(p0) + ')\\right]\\approx 2\\left[(' + tx(l1, 3) + ')-(' + tx(l0, 3) + ')\\right]\\approx ' + tx(LR, 3) + '\\]' +
        p('Sous \\(H_0\\), la statistique suit asymptotiquement une loi du \\(\\chi^2\\) à un degré de liberté, de quantile d’ordre 95 % égal à 3,841 : ' + (rej === 0 ? 'on rejette \\(H_0\\).' : 'on ne rejette pas \\(H_0\\).'))
    };
  } };

  T['wald-egalite'] = { titre: 'Test de Wald d’égalité de deux coefficients', gen: function (R) {
    var b1 = R.int(40, 160) / 100, b2 = R.int(20, 140) / 100, v1 = R.pick([0.01, 0.0144, 0.0225, 0.04]), v2 = R.pick([0.01, 0.0144, 0.0225, 0.04]), c = R.pick([-0.005, 0, 0.002, 0.005]);
    var vd = v1 + v2 - 2 * c, W = Math.pow(b1 - b2, 2) / vd, rej = W > 3.841 ? 0 : 1;
    return {
      enonce: p('Une régression estimée sur un grand échantillon donne \\(\\widehat{b}_1=' + tx(b1) + '\\) et \\(\\widehat{b}_2=' + tx(b2) + '\\), avec des variances estimées \\(' + tx(v1, 4) + '\\) et \\(' + tx(v2, 4) + '\\) et une covariance estimée \\(' + tx(c, 3) + '\\). Calculer la statistique de Wald du test de \\(H_0\\colon b_1=b_2\\) et conclure au niveau de 5 %.'),
      champs: [num(W, 'W', Math.max(0.02, W * 0.01)), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[W=\\frac{(\\widehat{b}_1-\\widehat{b}_2)^2}{\\widehat{\\text{\\textbf{Var}}}(\\widehat{b}_1)+\\widehat{\\text{\\textbf{Var}}}(\\widehat{b}_2)-2\\,\\widehat{\\text{\\textbf{Cov}}}(\\widehat{b}_1,\\widehat{b}_2)}=\\frac{' + tx(Math.pow(b1 - b2, 2), 4) + '}{' + tx(vd, 4) + '}\\approx ' + tx(W, 3) + '\\]' +
        p('Sous \\(H_0\\), \\(W\\) suit asymptotiquement une loi du \\(\\chi^2\\) à un degré de liberté (une seule contrainte) : ' + (rej === 0 ? 'avec \\(W>3{,}841\\), on rejette l’égalité des deux coefficients.' : 'avec \\(W\\leq 3{,}841\\), on ne rejette pas l’égalité des deux coefficients.'))
    };
  } };

  /* ---------------- Économétrie appliquée, chapitre 1 : programmation pour l'économétrie ---------------- */
  T['stats-descriptives'] = { titre: 'Moyenne, médiane et écart-type d’une série', gen: function (R) {
    var x = [], i;
    for (i = 0; i < 7; i++) x.push(R.int(-15, 25) / 10);
    var m = x.reduce(function (a, b) { return a + b; }, 0) / 7, tri = x.slice().sort(function (a, b) { return a - b; }), med = tri[3];
    var v = x.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / 6, sd = Math.sqrt(v);
    return {
      enonce: p('Sept rendements horaires valent, en pourcents, \\(' + x.map(function (v2) { return tx(v2, 1); }).join(';\\ ') + '\\). Calculer leur moyenne, leur médiane et leur écart-type, tel que le calculent les fonctions \\(\\texttt{sd}\\) de R et \\(\\texttt{std}\\) de pandas (avec le diviseur \\(n-1\\)).'),
      champs: [num(m, '\\overline{\\textbf{X}}', 0.005), num(med, '\\text{médiane}', 0.001), num(sd, '\\text{écart-type}', 0.005)],
      corrige: p('Rangées par ordre croissant, les valeurs sont \\(' + tri.map(function (v2) { return tx(v2, 1); }).join(';\\ ') + '\\) : la médiane est la quatrième, ' + tx(med, 1) + '.') +
        '\\[\\overline{\\textbf{X}}=\\frac{' + tx(m * 7, 1) + '}{7}\\approx ' + tx(m, 3) + '\\qquad s=\\sqrt{\\frac{1}{6}\\dsum{i=1}{7}\\left(X_i-\\overline{\\textbf{X}}\\right)^2}\\approx\\sqrt{' + tx(v, 3) + '}\\approx ' + tx(sd, 3) + '\\]' +
        p((Math.abs(m - med) > 0.3 ? 'La moyenne et la médiane diffèrent nettement : une valeur extrême tire la moyenne, ce qui justifie de toujours regarder les deux.' : 'La moyenne et la médiane sont proches : la série ne comporte pas de valeur extrême marquée.'))
    };
  } };

  T['lecture-sortie'] = { titre: 'Lire une ligne de la sortie d’une régression', gen: function (R) {
    var b = R.int(-250, 250) / 100, se = R.int(20, 120) / 100, n = R.pick([60, 100, 150, 250]), k = R.pick([2, 3, 4]);
    if (Math.abs(b) < 0.05) b = 0.4;
    var t = b / se, q = S.studentQ(0.975, n - k - 1), rej = Math.abs(t) > q ? 0 : 1;
    return {
      enonce: p('La sortie de la fonction \\(\\texttt{lm}\\) d’une régression à \\(k=' + k + '\\) variables explicatives estimée sur \\(n=' + n + '\\) observations indique, pour le coefficient d’une variable, l’estimation ' + tx(b, 2) + ' et l’erreur-type ' + tx(se, 2) + '. Calculer la statistique de Student et la borne inférieure de l’intervalle de confiance à 95 %, puis conclure sur la significativité au niveau de 5 %.'),
      champs: [num(t, 't', 0.01), num(b - q * se, '\\text{borne inférieure}', 0.01), choix(rej, 'Décision', DEC_REJ)],
      corrige: '\\[t=\\frac{' + tx(b, 2) + '}{' + tx(se, 2) + '}\\approx ' + tx(t, 3) + '\\qquad t_{0{,}025}(' + (n - k - 1) + ')\\approx ' + tx(q, 3) + '\\]' +
        '\\[' + tx(b, 2) + '\\pm ' + tx(q, 3) + '\\times ' + tx(se, 2) + '=[' + tx(b - q * se, 3) + ';\\ ' + tx(b + q * se, 3) + ']\\]' +
        p((rej === 0 ? 'On a \\(|t|>t_{0{,}025}\\) : le coefficient est significativement différent de zéro, et l’intervalle de confiance ne contient pas 0.' : 'On a \\(|t|\\leq t_{0{,}025}\\) : le coefficient n’est pas significativement différent de zéro, et l’intervalle de confiance contient 0.') + ' La colonne \\(\\texttt{Pr(>|t|)}\\) de la sortie donne directement la probabilité critique correspondante.')
    };
  } };

  T['rendements-log'] = { titre: 'Rendements logarithmiques d’une série de cours', gen: function (R) {
    var P = [R.int(250, 450) * 100], i;
    for (i = 0; i < 3; i++) P.push(Math.round(P[i] * (1 + R.int(-60, 60) / 1000)));
    var r = [1, 2, 3].map(function (t) { return 100 * Math.log(P[t] / P[t - 1]); }), tot = 100 * Math.log(P[3] / P[0]);
    return {
      enonce: p('Le cours de clôture d’une cryptomonnaie vaut successivement ' + P.map(function (v) { return mil(v); }).join(', ') + ' dollars. Calculer, en pourcents, les trois rendements logarithmiques \\(r_t=100\\ln(P_t/P_{t-1})\\), puis le rendement logarithmique sur l’ensemble de la période.'),
      champs: [num(r[0], 'r_1', 0.005), num(r[1], 'r_2', 0.005), num(r[2], 'r_3', 0.005), num(tot, '\\text{total}', 0.005)],
      corrige: '\\[r_1=100\\ln\\frac{' + mil(P[1], 1) + '}{' + mil(P[0], 1) + '}\\approx ' + tx(r[0], 3) + '\\qquad r_2\\approx ' + tx(r[1], 3) + '\\qquad r_3\\approx ' + tx(r[2], 3) + '\\]' +
        p('Les rendements logarithmiques s’additionnent : \\(' + tx(r[0], 3) + (r[1] < 0 ? '' : '+') + tx(r[1], 3) + (r[2] < 0 ? '' : '+') + tx(r[2], 3) + '\\approx ' + tx(tot, 3) + '\\), qui est bien \\(100\\ln(' + mil(P[3], 1) + '/' + mil(P[0], 1) + ')\\). C’est l’une des raisons pour lesquelles on étudie les rendements plutôt que les cours, qui ne sont en général pas stationnaires.')
    };
  } };

  /* ---------------- Économétrie appliquée, chapitre 2 : trading algorithmique ---------------- */
  T['bandes-bollinger'] = { titre: 'Bandes de Bollinger', gen: function (R) {
    var c = [], i, base = R.int(200, 400) * 10;
    for (i = 0; i < 5; i++) c.push(base + R.int(-40, 40) * 5);
    var m = c.reduce(function (a, b) { return a + b; }, 0) / 5, v = c.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / 5, s = Math.sqrt(v);
    return {
      enonce: p('Les cinq derniers cours de clôture valent ' + c.map(function (v2) { return tx(v2); }).join(', ') + ' dollars. Calculer la moyenne mobile sur ces cinq périodes, puis les bandes de Bollinger supérieure et inférieure, à deux écarts-types, l’écart-type étant calculé avec le diviseur 5.'),
      champs: [num(m, '\\text{moyenne}', 0.01), num(m + 2 * s, '\\text{bande supérieure}', 0.05), num(m - 2 * s, '\\text{bande inférieure}', 0.05)],
      corrige: '\\[\\overline{c}=' + tx(m, 2) + '\\qquad \\sigma=\\sqrt{\\frac{1}{5}\\dsum{t=1}{5}(c_t-\\overline{c})^2}\\approx ' + tx(s, 3) + '\\qquad \\overline{c}\\pm 2\\sigma=[' + tx(m - 2 * s, 2) + ';\\ ' + tx(m + 2 * s, 2) + ']\\]' +
        p('Le dernier cours, ' + tx(c[4]) + ', ' + (c[4] > m + 2 * s ? 'dépasse la bande supérieure' : c[4] < m - 2 * s ? 'passe sous la bande inférieure' : 'reste entre les deux bandes') + '. Les bandes s’écartent quand la volatilité augmente et se resserrent quand elle diminue.')
    };
  } };

  T['rsi'] = { titre: 'Indice de force relative (RSI)', gen: function (R) {
    var T0 = R.pick([5, 7, 10, 13, 14, 21]), H = R.int(15, 120) / 10, B = R.int(15, 120) / 10;
    var rsi = 100 - 100 / (1 + H / B);
    var hi = T0 < 7 ? 80 : T0 === 7 ? 70 : T0 <= 13 ? 75 : T0 === 14 ? 72 : 70, lo = 100 - hi;
    var zone = rsi > hi ? 0 : rsi < lo ? 2 : 1;
    return {
      enonce: p('Sur les ' + T0 + ' dernières périodes, la moyenne mobile exponentielle des hausses de prix vaut ' + tx(H, 1) + ' dollars, celle des baisses ' + tx(B, 1) + ' dollars. Calculer le RSI d’ordre ' + T0 + ' et dire dans quelle zone se trouve le marché, avec les bornes du cours.'),
      champs: [num(rsi, '\\text{RSI}', 0.05), choix(zone, 'Zone', ['sur-achat', 'neutre', 'sur-vente'])],
      corrige: '\\[\\text{RSI}=100-\\frac{100}{1+' + tx(H, 1) + '/' + tx(B, 1) + '}\\approx ' + tx(rsi, 2) + '\\]' +
        p('Pour \\(T=' + T0 + '\\), les bornes de sur-achat et de sur-vente valent ' + hi + ' % et ' + lo + ' % : ' + (zone === 0 ? 'le marché est en zone de sur-achat.' : zone === 2 ? 'le marché est en zone de sur-vente.' : 'le marché est en zone neutre.'))
    };
  } };

  T['break-even-frais'] = { titre: 'Seuil de rentabilité d’une position, frais compris', gen: function (R) {
    var F0 = R.pick([0.1, 0.15, 0.2, 0.26, 0.4, 0.5, 0.75, 1]) / 100, r = F0 * (2 - F0) / Math.pow(1 - F0, 2);
    return {
      enonce: p('Une plateforme prélève une commission de ' + tx(100 * F0, 2) + ' % sur chaque ordre, à l’achat comme à la revente. Calculer, en pourcents, la hausse du cours nécessaire pour qu’un aller-retour ne fasse pas perdre d’argent.'),
      champs: [num(100 * r, 'r\\ (\\%)', 0.002)],
      corrige: '\\[r=\\frac{F(2-F)}{(1-F)^2}=\\frac{' + tx(F0, 4) + '\\times(2-' + tx(F0, 4) + ')}{(1-' + tx(F0, 4) + ')^2}\\approx ' + tx(r, 5) + '\\]' +
        p('Il faut une hausse d’environ ' + tx(100 * r, 3) + ' % du cours, un peu plus que le double de la commission : une stratégie qui vise des gains de cet ordre à chaque opération ne couvre même pas ses frais.')
    };
  } };

  T['var-gaussienne'] = { titre: 'VaR et expected shortfall sous hypothèse gaussienne', gen: function (R) {
    var mu = R.int(-5, 15) / 100, sg = R.int(80, 400) / 100, V = R.pick([10000, 20000, 50000, 100000]);
    var q = mu - 1.645 * sg, es = mu - 2.063 * sg;
    return {
      enonce: p('La performance journalière d’une stratégie suit approximativement une loi normale de moyenne ' + tx(mu, 2) + ' % et d’écart-type ' + tx(sg, 2) + ' %. Calculer, en pourcents, la VaR à 95 %, c’est-à-dire le quantile d’ordre 5 % de la performance, et l’expected shortfall associée, sachant que \\(z_{0{,}05}=1{,}645\\) et que la moyenne d’une loi normale centrée réduite au-delà de ce quantile vaut 2,063 en valeur absolue. Traduire la VaR en euros pour un capital de ' + mil(V) + ' euros.'),
      champs: [num(q, '\\text{VaR}\\ (\\%)', 0.005), num(es, '\\text{ES}\\ (\\%)', 0.005), num(q / 100 * V, '\\text{VaR (euros)}', Math.max(1, V * 0.0002))],
      corrige: '\\[\\text{VaR}_{95\\,\\%}=\\mu-1{,}645\\,\\sigma=' + tx(mu, 2) + '-1{,}645\\times ' + tx(sg, 2) + '\\approx ' + tx(q, 3) + '\\,\\%\\qquad\\text{ES}=\\mu-2{,}063\\,\\sigma\\approx ' + tx(es, 3) + '\\,\\%\\]' +
        p('Sur un capital de ' + mil(V) + ' euros, la stratégie ne devrait pas perdre plus de ' + mil(-q / 100 * V) + ' euros en une journée dans 95 % des cas ; les jours où ce seuil est franchi, la perte moyenne atteint ' + mil(-es / 100 * V) + ' euros. Les performances réelles ayant souvent des queues plus épaisses que la loi normale, la VaR historique du cours est en général plus prudente.')
    };
  } };

  /* ---------------- Économétrie appliquée, chapitre 5 : les données publiques ---------------- */
  // nombre écrit avec d décimales exactement (deux par défaut : le zéro final d'un prix ou d'un indice se garde)
  function prix(v, m, d) {
    var s = v.toFixed(d === undefined ? 2 : d);
    return document.documentElement.lang === 'en' ? s : s.replace('.', m ? '{,}' : ',');
  }
  T['spread-carnet'] = { titre: 'Spread et coût d’un ordre dans un carnet d’ordres', gen: function (R) {
    var B = R.int(150000, 400000) / 100, A1 = Math.round((B + R.pick([1, 2, 5, 10, 20, 50]) / 100) * 100) / 100;
    var A2 = Math.round((A1 + R.pick([10, 20, 30, 50, 80]) / 100) * 100) / 100;
    var q1 = R.pick([0.5, 1, 1.5, 2]), q2 = R.pick([3, 4, 5]), x = R.pick([0.5, 1, 1.5, 2]), Q = q1 + x;
    var mid = (B + A1) / 2, sbp = 1e4 * (A1 - B) / mid, pm = (q1 * A1 + x * A2) / Q, ebp = 1e4 * (pm - mid) / mid;
    return {
      enonce: p('Dans le carnet d’ordres d’un cryptoactif coté en euros, le meilleur prix acheteur vaut ' + prix(B) + ' euros. Les deux meilleurs ordres de vente proposent ' + tx(q1, 1) + ' et ' + q2 + ' unités, aux prix respectifs de ' + prix(A1) + ' et ' + prix(A2) + ' euros. Calculer le spread en points de base du cours moyen, puis le prix moyen payé pour acheter immédiatement ' + tx(Q, 1) + ' unités et l’écart de ce prix au cours moyen, en points de base.'),
      champs: [num(sbp, '\\text{spread (pb)}', Math.max(0.005, sbp * 0.01)), num(pm, '\\text{prix moyen}', 0.01), num(ebp, '\\text{écart (pb)}', Math.max(0.01, ebp * 0.01))],
      corrige: '\\[\\text{milieu}=\\frac{' + prix(B, 1) + '+' + prix(A1, 1) + '}{2}=' + tx(mid, 3) + '\\qquad s=10\\,000\\times\\frac{' + prix(A1, 1) + '-' + prix(B, 1) + '}{' + tx(mid, 3) + '}\\approx ' + tx(sbp, 3) + '\\]' +
        p('L’achat épuise d’abord le premier niveau de vente, puis complète au deuxième niveau avec une quantité de ' + tx(x, 1) + ', inférieure à celle qui y est proposée :') +
        '\\[\\overline{p}=\\frac{' + tx(q1, 1) + '\\times ' + prix(A1, 1) + '+' + tx(x, 1) + '\\times ' + prix(A2, 1) + '}{' + tx(Q, 1) + '}\\approx ' + tx(pm, 3) + '\\qquad 10\\,000\\times\\frac{\\overline{p}-\\text{milieu}}{\\text{milieu}}\\approx ' + tx(ebp, 3) + '\\]' +
        p('L’écart au cours moyen dépasse le demi-spread, qui vaut ' + tx(sbp / 2, 3) + ' en points de base : le coût d’un ordre dépend de sa taille et de la profondeur du carnet, pas seulement du spread.')
    };
  } };

  T['glissement-annuel'] = { titre: 'Glissement annuel d’un indice trimestriel', gen: function (R) {
    var I = [R.int(1150, 1350) / 10], i;
    for (i = 0; i < 4; i++) I.push(Math.round((I[i] + R.int(-15, 15) / 10) * 10) / 10);
    var rev = R.pick([-6, -4, -3, 3, 4, 6]) / 10, I4r = Math.round((I[4] + rev) * 10) / 10;
    var g = 100 * (I[4] / I[0] - 1), v = 100 * (I[4] / I[3] - 1), gr = 100 * (I4r / I[0] - 1);
    return {
      enonce: p('Un indice trimestriel des prix des logements, corrigé des variations saisonnières, vaut successivement ' + I.slice(0, 4).map(function (y) { return prix(y, 0, 1); }).join('\u00a0; ') + ' et ' + prix(I[4], 0, 1) + ' sur cinq trimestres consécutifs, la dernière valeur étant provisoire. Calculer, en pourcents, le glissement annuel du dernier trimestre et sa variation par rapport au trimestre précédent. La valeur provisoire est ensuite révisée à ' + prix(I4r, 0, 1) + ' : calculer le nouveau glissement annuel.'),
      champs: [num(g, '\\text{sur un an (\\%)}', 0.006), num(v, '\\text{sur un trimestre (\\%)}', 0.006), num(gr, '\\text{après révision (\\%)}', 0.006)],
      corrige: '\\[\\frac{I_t}{I_{t-4}}-1=\\frac{' + prix(I[4], 1, 1) + '}{' + prix(I[0], 1, 1) + '}-1\\approx ' + tx(g, 3) + '\\,\\%\\qquad\\frac{I_t}{I_{t-1}}-1=\\frac{' + prix(I[4], 1, 1) + '}{' + prix(I[3], 1, 1) + '}-1\\approx ' + tx(v, 3) + '\\,\\%\\]' +
        p('Après la révision, le glissement annuel devient :') +
        '\\[\\frac{' + prix(I4r, 1, 1) + '}{' + prix(I[0], 1, 1) + '}-1\\approx ' + tx(gr, 3) + '\\,\\%\\]' +
        p('Une révision de ' + tx(Math.abs(rev), 1) + ' point d’indice déplace le glissement annuel de ' + tx(Math.abs(gr - g), 3) + ' point de pourcentage : une valeur provisoire se cite avec sa date d’extraction. Le glissement annuel compare deux trimestres de même rang, ce qui neutralise une saisonnalité résiduelle ; la variation trimestrielle réagit plus vite, mais elle est plus bruitée.')
    };
  } };

  /* ---------------- Intelligence artificielle, chapitre 5 : l'IA responsable ---------------- */
  T['amende-ai-act'] = { titre: 'Plafonds des amendes du règlement sur l’IA', gen: function (R) {
    var pme = R.pick([false, false, true]);
    var ca = pme ? R.pick([8, 12, 20, 30, 40, 45]) : R.pick([150, 300, 800, 1200, 2500, 6000]);
    var f1 = pme ? Math.min(35, 0.07 * ca) : Math.max(35, 0.07 * ca);
    var f2 = pme ? Math.min(15, 0.03 * ca) : Math.max(15, 0.03 * ca);
    var regle = pme ? 'le moins élevé' : 'le plus élevé';
    var op = pme ? '\\min' : '\\max';
    return {
      enonce: p((pme ? 'Une PME' : 'Une entreprise') + ' réalise un chiffre d’affaires annuel mondial de \\(' + tx(ca) + '\\) millions d’euros. Calculer, en millions d’euros, le plafond de l’amende qu’elle encourt pour une pratique interdite, puis pour un manquement aux obligations d’un fournisseur de système à haut risque.'),
      champs: [num(f1, '\\text{pratique interdite}', 0.01), num(f2, '\\text{autre manquement}', 0.01)],
      corrige: '\\[' + op + '(35;\\ 0{,}07\\times ' + tx(ca) + ')=' + tx(f1, 2) + '\\qquad ' + op + '(15;\\ 0{,}03\\times ' + tx(ca) + ')=' + tx(f2, 2) + '\\]' +
        p('On retient ' + regle + ' des deux montants' + (pme ? ', comme pour toute PME ou jeune pousse.' : '.') + ' Ce sont des plafonds : l’autorité fixe le montant selon la gravité, la durée, le caractère intentionnel et la coopération.')
    };
  } };

  T['equite-metriques'] = { titre: 'Mesurer l’équité d’un classifieur', gen: function (R) {
    var g = [], i;
    for (i = 0; i < 2; i++) {
      var n = R.pick([200, 400, 600]), pb = R.pick([0.4, 0.5, 0.6]), t = R.pick([0.5, 0.6, 0.7, 0.8, 0.9]), f = R.pick([0.05, 0.1, 0.15, 0.2]);
      var P = Math.round(n * pb), TP = Math.round(P * t), FP = Math.round((n - P) * f);
      g.push({ n: n, P: P, TP: TP, S: TP + FP, s: (TP + FP) / n, tpr: TP / P, vpp: TP / (TP + FP) });
    }
    var ratio = Math.min(g[0].s, g[1].s) / Math.max(g[0].s, g[1].s);
    return {
      enonce: p('Groupe A : ' + g[0].n + ' candidats, dont ' + g[0].P + ' qualifiés ; l’outil en retient ' + g[0].S + ', dont ' + g[0].TP + ' qualifiés. Groupe B : ' + g[1].n + ' candidats, dont ' + g[1].P + ' qualifiés ; l’outil en retient ' + g[1].S + ', dont ' + g[1].TP + ' qualifiés. Calculer le ratio d’impact disparate et le taux de vrais positifs de chaque groupe.'),
      champs: [num(ratio, '\\text{ratio}', 0.005), num(g[0].tpr, '\\text{TVP}_A', 0.005), num(g[1].tpr, '\\text{TVP}_B', 0.005)],
      corrige: '\\[\\frac{' + g[0].S + '}{' + g[0].n + '}=' + tx(g[0].s, 3) + '\\qquad\\frac{' + g[1].S + '}{' + g[1].n + '}=' + tx(g[1].s, 3) + '\\qquad\\text{ratio}=\\frac{' + tx(Math.min(g[0].s, g[1].s), 3) + '}{' + tx(Math.max(g[0].s, g[1].s), 3) + '}\\approx ' + tx(ratio, 3) + '\\]' +
        '\\[\\text{TVP}_A=\\frac{' + g[0].TP + '}{' + g[0].P + '}=' + tx(g[0].tpr, 3) + '\\qquad\\text{TVP}_B=\\frac{' + g[1].TP + '}{' + g[1].P + '}=' + tx(g[1].tpr, 3) + '\\]' +
        p((ratio < 0.8 ? 'Le ratio est inférieur à 0,8 : selon la règle des quatre cinquièmes, l’écart de sélection appelle un examen.' : 'Le ratio est au moins égal à 0,8 : la règle des quatre cinquièmes ne signale pas d’écart de sélection.') +
          ' Les valeurs prédictives positives valent \\(' + tx(g[0].vpp, 3) + '\\) et \\(' + tx(g[1].vpp, 3) + '\\)' + (Math.abs(g[0].tpr - g[1].tpr) < 1e-9 ? ' ; les taux de vrais positifs sont égaux, l’égalité des chances est respectée.' : ' ; les taux de vrais positifs diffèrent, l’égalité des chances n’est pas respectée.'))
    };
  } };

  /* ---------------- Rendu d'un exercice ---------------- */
  var params = new URLSearchParams(location.search);
  function okValue(f, raw) {
    if (f.type === 'choix') return Number(raw) === f.v;
    var x = S.parseNum(raw);
    if (isNaN(x)) return false;
    var tol = f.tol !== undefined ? f.tol : Math.max(0.01, Math.abs(f.v) * 0.005);
    return Math.abs(x - f.v) <= tol + 1e-9;
  }
  function render(box, seed) {
    var id = box.getAttribute('data-flash'), def = T[id];
    if (!def) { box.innerHTML = '<p class="ftitre">Exercice indisponible : ' + ECO.esc(id) + '</p>'; return; }
    var ex = def.gen(S.rng(seed));
    var champs = ex.champs.map(function (f, i) {
      var lab = window.katex ? katex.renderToString(f.label, { throwOnError: false }) : f.label;
      if (f.type === 'choix') {
        return '<label>' + (/\\/.test(f.label) && window.katex ? katex.renderToString(f.label, { throwOnError: false }) : ECO.esc(f.label)) + ' <select data-i="' + i + '"><option value="">—</option>' + f.options.map(function (o, k) { return '<option value="' + k + '">' + ECO.esc(o) + '</option>'; }).join('') + '</select></label>';
      }
      return '<label>' + lab + ' =<input type="text" inputmode="decimal" autocomplete="off" data-i="' + i + '"></label>';
    }).join('');
    box.innerHTML =
      '<p class="ftitre">' + ECO.esc(def.titre) + '</p>' +
      '<div class="prose">' + ECO.tex(ex.enonce) + '</div>' +
      '<form class="reponses" novalidate>' + champs +
      '<button type="submit" class="bouton">Vérifier</button>' +
      '<button type="button" class="lien-bouton" data-a="corrige">Voir le corrigé</button>' +
      '<button type="button" class="lien-bouton" data-a="autre">Autre énoncé</button></form>' +
      '<div class="verdict" aria-live="polite"></div>' +
      '<div class="solution prose" hidden>' + ECO.tex(ex.corrige) + '</div>' +
      '<div class="graine">N° ' + seed + ' · <button type="button" class="lien-bouton" style="min-height:0;font-size:12.5px" data-a="lien">Copier le lien de cet énoncé</button></div>';
    var form = box.querySelector('form'), verdict = box.querySelector('.verdict'), sol = box.querySelector('.solution');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = 0;
      ex.champs.forEach(function (f, i) {
        var el = form.querySelector('[data-i="' + i + '"]');
        var ok = okValue(f, el.value);
        el.classList.toggle('juste', ok); el.classList.toggle('faux', !ok);
        if (ok) n++;
      });
      var all = n === ex.champs.length;
      verdict.className = 'verdict ' + (all ? 'ok' : 'ko');
      verdict.textContent = all ? 'Tout est juste.' : (n === 0 ? 'Aucune réponse juste' : n + ' réponse' + (n > 1 ? 's' : '') + ' juste' + (n > 1 ? 's' : '')) + ' sur ' + ex.champs.length + '. Les cases en rouge sont à revoir.';
      if (all) sol.hidden = false;
    });
    box.querySelector('[data-a="corrige"]').addEventListener('click', function () { sol.hidden = !sol.hidden; });
    box.querySelector('[data-a="autre"]').addEventListener('click', function () { render(box, ECO.randomSeed()); });
    box.querySelector('[data-a="lien"]').addEventListener('click', function (ev) {
      var u = new URL(location.href);
      u.search = '?flash=' + id + '&n=' + seed; u.hash = 'flash-' + id;
      var b = ev.target;
      (navigator.clipboard ? navigator.clipboard.writeText(u.toString()) : Promise.reject()).then(function () { b.textContent = 'Lien copié'; }, function () { prompt('Lien de cette variante :', u.toString()); });
    });
  }
  ECO.renderFlash = render;
  document.querySelectorAll('.flash[data-flash]').forEach(function (box) {
    var id = box.getAttribute('data-flash');
    var s = params.get('flash') === id && /^\d+$/.test(params.get('n') || '') ? params.get('n') : ECO.randomSeed();
    render(box, s);
  });
  if (params.get('flash')) {
    var el = document.getElementById('flash-' + params.get('flash'));
    if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 50);
  }
})();

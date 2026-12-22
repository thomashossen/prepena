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
  function par(v, d) { return v < 0 ? '(' + tx(v, d) + ')' : tx(v, d); }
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

  T['koenig-huygens'] = { titre: 'Variance par la formule de König-Huygens', gen: function (R) {
    var xs = [R.int(-2, 1), R.int(2, 4), R.int(5, 8)];
    var p1 = R.int(1, 5), p2 = R.int(1, 8 - p1), p3 = 10 - p1 - p2;
    var P = [p1 / 10, p2 / 10, p3 / 10];
    var E = xs[0] * P[0] + xs[1] * P[1] + xs[2] * P[2], E2 = xs[0] * xs[0] * P[0] + xs[1] * xs[1] * P[1] + xs[2] * xs[2] * P[2];
    return {
      enonce: p('La variable \\(X\\) prend les valeurs \\(' + xs.join(',\\ ') + '\\) avec les probabilités \\(' + P.map(function (v) { return tx(v); }).join(',\\ ') + '\\). Calculer \\(\\mathbb E[X]\\), \\(\\mathbb E[X^2]\\) puis \\(\\textbf{Var}(X)\\).'),
      champs: [num(E, '\\mathbb E[X]'), num(E2, '\\mathbb E[X^2]'), num(E2 - E * E, '\\textbf{Var}(X)')],
      corrige: '\\[\\mathbb E[X]=' + xs.map(function (x, i) { return tx(x) + '\\times' + tx(P[i]); }).join('+') + '=' + tx(E) + '\\]' +
        '\\[\\mathbb E[X^2]=' + xs.map(function (x, i) { return tx(x * x) + '\\times' + tx(P[i]); }).join('+') + '=' + tx(E2) + '\\]' +
        p('Par la formule de König-Huygens, \\(\\textbf{Var}(X)=\\mathbb E[X^2]-\\mathbb E[X]^2=' + tx(E2) + '-' + tx(E * E) + '=' + tx(E2 - E * E) + '\\).')
    };
  } };

  /* ---------------- Chapitre 2 ---------------- */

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

/* Figures interactives du cours */
(function () {
  'use strict';
  var ECO = window.ECO, S = ECO.stats, fr = S.fr;
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function txt(parent, x, y, s, anchor, extra) {
    var t = el('text', Object.assign({ x: x, y: y, 'font-size': 12, fill: '#5E584F', 'font-family': 'Public Sans, sans-serif', 'text-anchor': anchor || 'middle' }, extra || {}), parent);
    t.textContent = s; return t;
  }
  function cotes(box, html) { var d = document.createElement('div'); d.className = 'fi-cotes'; d.innerHTML = html; box.appendChild(d); return d; }
  function caption(fig, s) { var c = document.createElement('figcaption'); c.innerHTML = s; fig.appendChild(c); }

  var F = {};

  /* ---- Somme des carrés des résidus selon la pente (données salaire / scolarité) ---- */
  F['mco-carres'] = function (fig) {
    var X = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
    var Y = [4.4567, 5.77, 5.9787, 7.3317, 7.3182, 6.5844, 7.8182, 7.8351, 11.0223, 10.6738, 10.8361, 13.615, 13.531];
    var mx = 12, my = Y.reduce(function (a, b) { return a + b; }, 0) / 13, bhat = 0.72410, scrMin = 9.6928;
    var px = function (x) { return 40 + (x - 5) * 30; }, py = function (y) { return 20 + (15 - y) * 30; };
    var grid = document.createElement('div'); grid.className = 'fi-grille'; fig.appendChild(grid);
    var svg = el('svg', { viewBox: '0 0 480 410', class: 'fi-graphe', role: 'img', 'aria-label': 'Nuage de points, droite et carrés des résidus' }, grid);
    [4, 6, 8, 10, 12, 14].forEach(function (v) { el('line', { x1: 40, x2: 460, y1: py(v), y2: py(v), stroke: '#f0f1f4' }, svg); txt(svg, 32, py(v) + 4, v, 'end'); });
    [6, 8, 10, 12, 14, 16, 18].forEach(function (v) { txt(svg, px(v), 400, v); });
    var defs = el('defs', {}, svg), cp = el('clipPath', { id: 'zone-mco' }, defs); el('rect', { x: 40, y: 20, width: 420, height: 360 }, cp);
    var g = el('g', { 'clip-path': 'url(#zone-mco)' }, svg);
    var sq = X.map(function () { return el('rect', { fill: 'rgba(232,163,61,.18)', stroke: 'rgba(217,142,4,.55)' }, g); });
    var line = el('line', { stroke: '#8A1E2C', 'stroke-width': 2.5 }, g);
    X.forEach(function (x, i) { el('circle', { cx: px(x), cy: py(Y[i]), r: 4.5, fill: '#1D1B18' }, svg); });
    el('circle', { cx: px(mx), cy: py(my), r: 6.5, fill: '#fff', stroke: '#8A1E2C', 'stroke-width': 2.5 }, svg);
    var c = cotes(grid, '<div class="fi-petit">Somme des carrés des résidus</div><div class="fi-grand" data-scr></div>' +
      '<svg viewBox="0 0 240 120" style="width:100%;max-width:240px;height:auto;margin-top:8px" aria-hidden="true"><path data-curve fill="none" stroke="#c9ccd4" stroke-width="2"></path><circle data-dot r="5" fill="#8A1E2C"></circle><line x1="20" y1="110" x2="232" y2="110" stroke="#e7e9ee"></line></svg>' +
      '<label>Pente b = <strong data-b></strong><input type="range" min="20" max="120" step="1" value="45" aria-label="Pente de la droite"></label>' +
      '<button type="button" class="lien-bouton">Placer la droite des MCO →</button>');
    var cx = function (b) { return 20 + (b - 0.2) * 212; }, cy = function (s) { return 108 - s * 1.6; };
    var d = '';
    for (var k = 0; k <= 50; k++) { var bb = 0.2 + k / 50; d += (k ? 'L' : 'M') + cx(bb).toFixed(1) + ' ' + cy(scrMin + 182 * Math.pow(bb - bhat, 2)).toFixed(1); }
    c.querySelector('[data-curve]').setAttribute('d', d);
    var inp = c.querySelector('input'), dot = c.querySelector('[data-dot]');
    function update() {
      var b = Number(inp.value) / 100;
      var fit = function (x) { return my + b * (x - mx); };
      line.setAttribute('x1', px(5)); line.setAttribute('x2', px(19)); line.setAttribute('y1', py(fit(5))); line.setAttribute('y2', py(fit(19)));
      var scr = 0;
      X.forEach(function (x, i) {
        var f = fit(x), e = Y[i] - f, w = Math.abs(e) * 30; scr += e * e;
        sq[i].setAttribute('x', px(x)); sq[i].setAttribute('y', py(Math.max(Y[i], f))); sq[i].setAttribute('width', w); sq[i].setAttribute('height', w);
      });
      var near = Math.abs(b - 0.72) < 0.006;
      var s = c.querySelector('[data-scr]'); s.textContent = fr(scr, 2); s.style.color = near ? '#1f7a4d' : '#1D1B18';
      c.querySelector('[data-b]').textContent = fr(b, 2);
      dot.setAttribute('cx', cx(b)); dot.setAttribute('cy', cy(scr));
    }
    inp.addEventListener('input', update);
    c.querySelector('button').addEventListener('click', function () { inp.value = 72; update(); });
    update();
    caption(fig, 'Salaire horaire en fonction des années de scolarité (13 individus, données du chapitre 2). La droite pivote autour du point moyen ; chaque carré a pour côté un résidu. Le minimum est atteint pour b̂ ≈ 0,724, avec â ≈ −0,014 et R² ≈ 0,908.');
  };

  /* ---- Corrélation et R² ---- */
  F['r2-nuage'] = function (fig) {
    var R = S.rng(20240917), n = 60, Z1 = [], Z2 = [];
    for (var i = 0; i < n; i++) { Z1.push(R.normal()); Z2.push(R.normal()); }
    // orthogonalise Z2 par rapport à Z1 pour que r affiché soit exact
    var m1 = Z1.reduce(function (a, b) { return a + b; }) / n, m2 = Z2.reduce(function (a, b) { return a + b; }) / n;
    Z1 = Z1.map(function (v) { return v - m1; }); Z2 = Z2.map(function (v) { return v - m2; });
    var s11 = Z1.reduce(function (a, v) { return a + v * v; }, 0), s12 = Z1.reduce(function (a, v, i) { return a + v * Z2[i]; }, 0);
    Z2 = Z2.map(function (v, i) { return v - s12 / s11 * Z1[i]; });
    var s22 = Z2.reduce(function (a, v) { return a + v * v; }, 0);
    Z1 = Z1.map(function (v) { return v / Math.sqrt(s11 / n); }); Z2 = Z2.map(function (v) { return v / Math.sqrt(s22 / n); });
    var grid = document.createElement('div'); grid.className = 'fi-grille'; fig.appendChild(grid);
    var svg = el('svg', { viewBox: '0 0 420 420', class: 'fi-graphe', role: 'img', 'aria-label': 'Nuage de points et droite de régression' }, grid);
    var p = function (v) { return 210 + v * 62; };
    el('line', { x1: 20, x2: 400, y1: 210, y2: 210, stroke: '#eceef2' }, svg); el('line', { y1: 20, y2: 400, x1: 210, x2: 210, stroke: '#eceef2' }, svg);
    var pts = Z1.map(function () { return el('circle', { r: 4, fill: '#1D1B18', 'fill-opacity': 0.8 }, svg); });
    var line = el('line', { stroke: '#8A1E2C', 'stroke-width': 2.5 }, svg);
    var c = cotes(grid, '<div class="fi-petit">Coefficient de corrélation r</div><div class="fi-grand" data-r></div><div class="fi-petit" style="margin-top:14px">Coefficient de détermination R² = r²</div><div class="fi-grand" data-r2></div>' +
      '<label>Corrélation visée<input type="range" min="-99" max="99" value="70" aria-label="Corrélation"></label>');
    var inp = c.querySelector('input');
    function update() {
      var r = Number(inp.value) / 100, s = Math.sqrt(1 - r * r);
      Z1.forEach(function (x, i) { var y = r * x + s * Z2[i]; pts[i].setAttribute('cx', p(x)); pts[i].setAttribute('cy', 420 - p(y)); });
      line.setAttribute('x1', p(-3)); line.setAttribute('x2', p(3)); line.setAttribute('y1', 420 - p(-3 * r)); line.setAttribute('y2', 420 - p(3 * r));
      c.querySelector('[data-r]').textContent = fr(r, 2); c.querySelector('[data-r2]').textContent = fr(r * r, 2);
    }
    inp.addEventListener('input', update); update();
    caption(fig, 'Soixante observations simulées, variables centrées réduites. Dans le modèle linéaire simple, la pente des MCO vaut r et le R² est le carré du coefficient de corrélation : un nuage très dispersé peut avoir une pente nette et un R² faible.');
  };

  /* ---- Densité, région de rejet et p-value ---- */
  function testFigure(fig, kind) {
    var grid = document.createElement('div'); grid.className = 'fi-grille'; fig.appendChild(grid);
    var W = 480, Hh = 260, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + (Hh + 30), class: 'fi-graphe', role: 'img', 'aria-label': 'Densité de la loi sous l’hypothèse nulle et région de rejet' }, grid);
    svg.style.maxWidth = '520px';
    var zone = el('path', { fill: 'rgba(179,38,30,.18)', stroke: 'none' }, svg);
    var curve = el('path', { fill: 'none', stroke: '#1D1B18', 'stroke-width': 2 }, svg);
    el('line', { x1: 20, x2: W - 20, y1: Hh, y2: Hh, stroke: '#c9ccd4' }, svg);
    var obs = el('line', { stroke: '#8A1E2C', 'stroke-width': 2.5 }, svg);
    var crit = [el('line', { stroke: '#2F6690', 'stroke-dasharray': '4 4' }, svg), el('line', { stroke: '#2F6690', 'stroke-dasharray': '4 4' }, svg)];
    var labs = el('g', {}, svg);
    var html = kind === 't'
      ? '<label>Degrés de liberté : <strong data-v="df"></strong><input type="range" min="1" max="60" value="20" data-k="df"></label>' +
        '<label>Statistique observée t : <strong data-v="t"></strong><input type="range" min="-450" max="450" value="210" data-k="t"></label>' +
        '<label>Test <select data-k="side"><option value="2">bilatéral</option><option value="1">unilatéral à droite</option><option value="-1">unilatéral à gauche</option></select></label>'
      : '<label>Degrés de liberté du numérateur q : <strong data-v="d1"></strong><input type="range" min="1" max="10" value="3" data-k="d1"></label>' +
        '<label>Degrés de liberté du dénominateur : <strong data-v="d2"></strong><input type="range" min="5" max="120" value="40" data-k="d2"></label>' +
        '<label>Statistique observée F : <strong data-v="f"></strong><input type="range" min="0" max="800" value="320" data-k="f"></label>';
    html += '<label>Niveau du test <select data-k="alpha"><option value="0.05">5 %</option><option value="0.01">1 %</option><option value="0.1">10 %</option></select></label>' +
      '<div class="fi-petit" style="margin-top:16px">p-value</div><div class="fi-grand" data-p></div><div data-dec style="font-size:15px;margin-top:4px"></div>';
    var c = cotes(grid, html);
    function v(k) { return c.querySelector('[data-k="' + k + '"]').value; }
    function update() {
      var alpha = Number(v('alpha')), pv, xs = [], dens, q1, q2 = null, stat, lo, hi;
      if (kind === 't') {
        var df = Number(v('df')), side = Number(v('side')); stat = Number(v('t')) / 100;
        lo = -5; hi = 5; dens = function (x) { return S.studentPdf(x, df); };
        if (side === 2) { q1 = S.studentQ(1 - alpha / 2, df); q2 = -q1; pv = 2 * (1 - S.studentCdf(Math.abs(stat), df)); }
        else if (side === 1) { q1 = S.studentQ(1 - alpha, df); pv = 1 - S.studentCdf(stat, df); }
        else { q1 = S.studentQ(alpha, df); pv = S.studentCdf(stat, df); }
        c.querySelector('[data-v="df"]').textContent = df; c.querySelector('[data-v="t"]').textContent = fr(stat, 2);
      } else {
        var d1 = Number(v('d1')), d2 = Number(v('d2')); stat = Number(v('f')) / 100;
        lo = 0; hi = Math.max(6, S.fisherQ(0.995, d1, d2) * 1.05); dens = function (x) { return S.fisherPdf(Math.max(x, 1e-4), d1, d2); };
        q1 = S.fisherQ(1 - alpha, d1, d2); pv = 1 - S.fisherCdf(stat, d1, d2);
        c.querySelector('[data-v="d1"]').textContent = d1; c.querySelector('[data-v="d2"]').textContent = d2; c.querySelector('[data-v="f"]').textContent = fr(stat, 2);
      }
      var N = 240, ymax = 0, pts = [];
      for (var i = 0; i <= N; i++) { var x = lo + (hi - lo) * i / N, y = dens(x); if (!isFinite(y)) y = 0; pts.push([x, y]); ymax = Math.max(ymax, y); }
      ymax = Math.min(ymax, kind === 't' ? 0.45 : 1.2) || 1;
      var X = function (x) { return 20 + (x - lo) / (hi - lo) * (W - 40); }, Y = function (y) { return Hh - Math.min(y, ymax) / ymax * (Hh - 20); };
      curve.setAttribute('d', pts.map(function (q, i) { return (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1); }).join(''));
      var rej = function (x) {
        if (kind === 'f') return x >= q1;
        var side = Number(v('side'));
        if (side === 2) return Math.abs(x) >= q1;
        return side === 1 ? x >= q1 : x <= q1;
      };
      var dz = '', open = false;
      pts.forEach(function (q) {
        if (rej(q[0])) { dz += (open ? 'L' : 'M' + X(q[0]).toFixed(1) + ' ' + Hh + 'L') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1); open = true; }
        else if (open) { dz += 'L' + X(q[0]).toFixed(1) + ' ' + Hh + 'Z'; open = false; }
      });
      if (open) dz += 'L' + X(hi).toFixed(1) + ' ' + Hh + 'Z';
      zone.setAttribute('d', dz);
      [q1, q2].forEach(function (q, k) {
        var l = crit[k];
        if (q === null || q < lo || q > hi) { l.setAttribute('visibility', 'hidden'); return; }
        l.setAttribute('visibility', 'visible'); l.setAttribute('x1', X(q)); l.setAttribute('x2', X(q)); l.setAttribute('y1', 20); l.setAttribute('y2', Hh);
      });
      var sx = Math.max(lo, Math.min(hi, stat));
      obs.setAttribute('x1', X(sx)); obs.setAttribute('x2', X(sx)); obs.setAttribute('y1', 14); obs.setAttribute('y2', Hh);
      while (labs.firstChild) labs.removeChild(labs.firstChild);
      txt(labs, X(sx), Hh + 22, (kind === 't' ? 't = ' : 'F = ') + fr(stat, 2), 'middle', { fill: '#8A1E2C', 'font-weight': 600 });
      txt(labs, X(q1), 14, 'valeur critique ' + fr(q1, 3), 'middle', { fill: '#2F6690' });
      var pe = c.querySelector('[data-p]'); pe.textContent = pv < 0.0001 ? '< 0,0001' : fr(pv, 4);
      var dec = c.querySelector('[data-dec]');
      dec.textContent = pv < alpha ? 'p-value < α : on rejette (H₀).' : 'p-value ≥ α : on ne rejette pas (H₀).';
      dec.style.color = pv < alpha ? '#2F6690' : '#1f7a4d';
    }
    c.querySelectorAll('input, select').forEach(function (e) { e.addEventListener('input', update); e.addEventListener('change', update); });
    update();
    caption(fig, kind === 't'
      ? 'Densité de la loi de Student sous (H₀). La zone rouge est la région de rejet au niveau choisi ; la p-value est la probabilité, sous (H₀), d’obtenir une statistique au moins aussi extrême que celle observée.'
      : 'Densité de la loi de Fisher sous (H₀). On rejette les contraintes quand F dépasse la valeur critique, c’est-à-dire quand la p-value est inférieure au niveau du test.');
  }
  F['test-student'] = function (fig) { testFigure(fig, 't'); };
  F['test-fisher'] = function (fig) { testFigure(fig, 'f'); };


  /* =====================================================================
     Outils communs aux figures suivantes
     ===================================================================== */
  var NUMFIG = 0;
  var BLEU = '#8A1E2C', ROUGE = '#2F6690', VERT = '#1f7a4d', ORANGE = '#d98e04', GRIS = '#5E584F', NOIR = '#1D1B18';
  function grille(fig) { var g = document.createElement('div'); g.className = 'fi-grille'; fig.appendChild(g); return g; }
  function repere(parent, o) {
    var w = o.w || 480, h = o.h || 340, ml = o.ml || 44, mr = 14, mt = 14, mb = o.mb || 34;
    var svg = el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'fi-graphe', role: 'img', 'aria-label': o.label || '' }, parent);
    var X = function (x) { return ml + (x - o.x[0]) / (o.x[1] - o.x[0]) * (w - ml - mr); };
    var Y = function (y) { return h - mb - (y - o.y[0]) / (o.y[1] - o.y[0]) * (h - mt - mb); };
    (o.yt || []).forEach(function (v) {
      el('line', { x1: ml, x2: w - mr, y1: Y(v), y2: Y(v), stroke: '#f0f1f4' }, svg);
      txt(svg, ml - 6, Y(v) + 4, o.yf ? o.yf(v) : fr(v, 2), 'end');
    });
    (o.xt || []).forEach(function (v) { txt(svg, X(v), h - mb + 18, o.xf ? o.xf(v) : fr(v, 2)); });
    el('line', { x1: ml, x2: w - mr, y1: h - mb, y2: h - mb, stroke: '#c9ccd4' }, svg);
    if (o.xl) txt(svg, w - mr, h - 4, o.xl, 'end');
    if (o.yl) txt(svg, ml, 10, o.yl, 'start');
    var id = 'fi-clip-' + (++NUMFIG);
    var cp = el('clipPath', { id: id }, el('defs', {}, svg));
    el('rect', { x: ml, y: mt, width: w - ml - mr, height: h - mt - mb }, cp);
    var g = el('g', { 'clip-path': 'url(#' + id + ')' }, svg);
    return { svg: svg, g: g, X: X, Y: Y, w: w, h: h, ml: ml, mr: mr, mt: mt, mb: mb };
  }
  function vider(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function chemin(pts, X, Y) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(''); }
  function moyenne(a) { return a.reduce(function (s, v) { return s + v; }, 0) / a.length; }
  function varEmp(a) { var m = moyenne(a); return a.reduce(function (s, v) { return s + (v - m) * (v - m); }, 0) / a.length; }
  function droiteMCO(x, y) {
    var mx = moyenne(x), my = moyenne(y), sxy = 0, sxx = 0;
    x.forEach(function (v, i) { sxy += (v - mx) * (y[i] - my); sxx += (v - mx) * (v - mx); });
    var b = sxy / sxx; return { a: my - b * mx, b: b, mx: mx, my: my, sxx: sxx };
  }
  /* MCO général : X liste de lignes (avec la constante), renvoie b, SCR, SCT */
  function mco(Xr, y) {
    var k = Xr[0].length, A = [], i, j, r;
    for (i = 0; i < k; i++) { A.push([]); for (j = 0; j <= k; j++) A[i].push(0); }
    Xr.forEach(function (row, n) {
      for (i = 0; i < k; i++) { for (j = 0; j < k; j++) A[i][j] += row[i] * row[j]; A[i][k] += row[i] * y[n]; }
    });
    for (i = 0; i < k; i++) {
      var p = i; for (r = i + 1; r < k; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
      var t = A[i]; A[i] = A[p]; A[p] = t;
      for (r = 0; r < k; r++) if (r !== i) { var f = A[r][i] / A[i][i]; for (j = i; j <= k; j++) A[r][j] -= f * A[i][j]; }
    }
    var b = A.map(function (row, i2) { return row[k] / row[i2]; });
    var my = moyenne(y), scr = 0, sct = 0;
    Xr.forEach(function (row, n) { var f = 0; for (i = 0; i < k; i++) f += row[i] * b[i]; scr += (y[n] - f) * (y[n] - f); sct += (y[n] - my) * (y[n] - my); });
    return { b: b, scr: scr, sct: sct };
  }
  function phi(z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }
  function Phi(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989422804014327 * Math.exp(-z * z / 2);
    var p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z > 0 ? 1 - p : p;
  }
  function bouton(c, label) { var b = document.createElement('button'); b.type = 'button'; b.className = 'lien-bouton'; b.textContent = label; b.style.marginTop = '16px'; c.appendChild(b); return b; }
  function curseur(c, label, min, max, val, step) {
    var l = document.createElement('label');
    l.innerHTML = label + (document.documentElement.lang === 'en' ? ': ' : '\u00a0: ') + '<strong></strong><input type="range" min="' + min + '" max="' + max + '" value="' + val + '" step="' + (step || 1) + '">';
    c.appendChild(l);
    var inp = l.querySelector('input');
    return { inp: inp, v: function () { return Number(inp.value); }, aff: function (s) { l.querySelector('strong').textContent = s; } };
  }
  function lien(inputs, f) { inputs.forEach(function (i) { i.addEventListener('input', f); i.addEventListener('change', f); }); }
  function graine() { return Math.floor(Math.random() * 1e9) + 1; }

  /* ---- Théorème central limite ---- */
  F['tlc'] = function (fig) {
    var gr = grille(fig);
    var R = repere(gr, { x: [-4, 4], y: [0, 0.75], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [0.2, 0.4, 0.6], label: 'Histogramme des moyennes centrées réduites et densité de la loi normale' });
    var barres = el('g', {}, R.g), courbe = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 2.5 }, R.g);
    var pts = []; for (var z = -4; z <= 4.001; z += 0.05) pts.push([z, phi(z)]);
    courbe.setAttribute('d', chemin(pts, R.X, R.Y));
    var c = cotes(gr, '<div class="fi-petit">Taille de chaque échantillon</div><div class="fi-grand" data-n></div>' +
      '<label>Loi de départ <select data-loi><option value="u">uniforme sur [0, 1]</option><option value="e">exponentielle</option><option value="b">Bernoulli de paramètre 0,2</option></select></label>');
    var n = curseur(c, 'n', 1, 60, 1), seed = 7, nouveau = bouton(c, 'Nouveau tirage →');
    var loi = c.querySelector('[data-loi]');
    function update() {
      var R2 = S.rng(seed), N = 3000, h = 0.2, cnt = {}, L = loi.value, nn = n.v();
      var mu = L === 'u' ? 0.5 : L === 'e' ? 1 : 0.2, sd = L === 'u' ? Math.sqrt(1 / 12) : L === 'e' ? 1 : 0.4;
      for (var s = 0; s < N; s++) {
        var m = 0;
        for (var i = 0; i < nn; i++) { var u = R2.u(); m += L === 'u' ? u : L === 'e' ? -Math.log(1 - u) : (u < 0.2 ? 1 : 0); }
        var zz = (m / nn - mu) / (sd / Math.sqrt(nn)), k = Math.floor(zz / h);
        cnt[k] = (cnt[k] || 0) + 1;
      }
      vider(barres);
      Object.keys(cnt).forEach(function (k) {
        var x0 = Number(k) * h, d = cnt[k] / (N * h);
        el('rect', { x: R.X(x0), y: R.Y(Math.min(d, 0.75)), width: R.X(x0 + h) - R.X(x0) - 0.5, height: R.Y(0) - R.Y(Math.min(d, 0.75)), fill: 'rgba(36,72,199,.16)' }, barres);
      });
      c.querySelector('[data-n]').textContent = nn; n.aff(nn);
    }
    lien([n.inp, loi], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'Pour chaque taille n, on tire 3 000 échantillons et l’on trace l’histogramme de leurs moyennes, centrées et réduites. Quelle que soit la loi de départ, l’histogramme se rapproche de la densité de la loi normale centrée réduite (en bleu) quand n augmente.');
  };

  /* ---- Point influent ---- */
  F['point-influent'] = function (fig) {
    var X0 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], Y0 = [3.1, 2.4, 4.0, 4.3, 4.1, 5.6, 5.2, 6.4, 6.1, 7.2];
    var gr = grille(fig);
    var R = repere(gr, { x: [0, 21], y: [0, 16], xt: [0, 5, 10, 15, 20], yt: [0, 4, 8, 12, 16], label: 'Nuage de points avec un point mobile et droites des MCO' });
    var sans = el('line', { stroke: GRIS, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, R.g), avec = el('line', { stroke: BLEU, 'stroke-width': 2.5 }, R.g);
    X0.forEach(function (x, i) { el('circle', { cx: R.X(x), cy: R.Y(Y0[i]), r: 4.5, fill: NOIR }, R.svg); });
    var pt = el('circle', { r: 7, fill: ROUGE }, R.svg);
    var c = cotes(gr, '<div class="fi-petit">Pente avec le point rouge</div><div class="fi-grand" data-b1></div><div class="fi-petit">sans lui : <span data-b0></span></div><div class="fi-petit" style="margin-top:12px">Levier du point rouge</div><div class="fi-grand" data-h style="font-size:26px"></div>');
    var cx = curseur(c, 'Abscisse du point rouge', 0, 20, 18, 0.5), cy = curseur(c, 'Ordonnée du point rouge', 0, 16, 2, 0.5);
    var d0 = droiteMCO(X0, Y0);
    sans.setAttribute('x1', R.X(0)); sans.setAttribute('x2', R.X(21)); sans.setAttribute('y1', R.Y(d0.a)); sans.setAttribute('y2', R.Y(d0.a + 21 * d0.b));
    function update() {
      var x = cx.v(), y = cy.v(), d = droiteMCO(X0.concat([x]), Y0.concat([y]));
      avec.setAttribute('x1', R.X(0)); avec.setAttribute('x2', R.X(21)); avec.setAttribute('y1', R.Y(d.a)); avec.setAttribute('y2', R.Y(d.a + 21 * d.b));
      pt.setAttribute('cx', R.X(x)); pt.setAttribute('cy', R.Y(y));
      var h = 1 / 11 + (x - d.mx) * (x - d.mx) / d.sxx;
      c.querySelector('[data-b1]').textContent = fr(d.b, 3); c.querySelector('[data-b0]').textContent = fr(d0.b, 3);
      c.querySelector('[data-h]').textContent = fr(h, 2); cx.aff(fr(x, 1)); cy.aff(fr(y, 1));
    }
    lien([cx.inp, cy.inp], update); update();
    caption(fig, 'Dix points fixes et un point rouge que l’on déplace. Un point éloigné de la moyenne des abscisses a un fort levier : s’il s’écarte de la tendance, il fait pivoter la droite des MCO (en bleu) par rapport à celle estimée sans lui (en pointillés). Un point de faible levier, même aberrant, la déplace peu.');
  };

  /* ---- Théorème de Gauss-Markov ---- */
  F['gauss-markov'] = function (fig) {
    var n = 20, X = []; for (var i = 1; i <= n; i++) X.push(i);
    var mx = moyenne(X), sxx = X.reduce(function (s, v) { return s + (v - mx) * (v - mx); }, 0);
    var gr = grille(fig);
    var R = repere(gr, { x: [0.1, 0.9], y: [0, 14], xt: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8], label: 'Distributions de deux estimateurs sans biais de la pente' });
    var gA = el('g', {}, R.g), gB = el('g', {}, R.g);
    el('line', { x1: R.X(0.5), x2: R.X(0.5), y1: R.Y(0), y2: R.Y(14), stroke: NOIR, 'stroke-dasharray': '3 4' }, R.svg);
    txt(R.svg, R.X(0.5), 24, 'vraie pente b = 0,5', 'middle', { fill: NOIR });
    var c = cotes(gr, '<div class="fi-petit">Variance observée, MCO</div><div class="fi-grand" data-v1 style="color:#8A1E2C"></div>' +
      '<div class="fi-petit">Variance observée, pente entre les points extrêmes</div><div class="fi-grand" data-v2 style="color:#d98e04"></div>' +
      '<div class="fi-petit">Moyennes : <span data-m></span></div>');
    var sig = curseur(c, 'Écart-type des perturbations σ', 0.5, 3, 2, 0.1), seed = 11, nouveau = bouton(c, 'Nouveaux échantillons →');
    function histo(g, vals, couleur) {
      vider(g); var h = 0.02, cnt = {};
      vals.forEach(function (v) { var k = Math.floor(v / h); cnt[k] = (cnt[k] || 0) + 1; });
      Object.keys(cnt).forEach(function (k) {
        var x0 = Number(k) * h, d = cnt[k] / (vals.length * h);
        el('rect', { x: R.X(x0), y: R.Y(Math.min(d, 14)), width: R.X(x0 + h) - R.X(x0) - 0.5, height: R.Y(0) - R.Y(Math.min(d, 14)), fill: couleur }, g);
      });
    }
    function update() {
      var R2 = S.rng(seed), s = sig.v(), M = 2000, A = [], B = [];
      for (var m = 0; m < M; m++) {
        var y = X.map(function (x) { return 1 + 0.5 * x + s * R2.normal(); });
        A.push(droiteMCO(X, y).b); B.push((y[n - 1] - y[0]) / (X[n - 1] - X[0]));
      }
      histo(gB, B, 'rgba(217,142,4,.30)'); histo(gA, A, 'rgba(36,72,199,.35)');
      c.querySelector('[data-v1]').textContent = fr(varEmp(A), 4); c.querySelector('[data-v2]').textContent = fr(varEmp(B), 4);
      c.querySelector('[data-m]').textContent = fr(moyenne(A), 3) + ' et ' + fr(moyenne(B), 3); sig.aff(fr(s, 1));
    }
    lien([sig.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, '2 000 échantillons de 20 observations tirés du modèle Y = 1 + 0,5 X + u. Deux estimateurs linéaires sans biais de la pente : celui des MCO (en bleu) et la pente de la droite qui relie les deux points extrêmes (en orange). Tous deux sont centrés sur la vraie valeur, mais celui des MCO est nettement moins dispersé, comme l’affirme le théorème de Gauss-Markov.');
  };

  /* ---- Biais d'omission ---- */
  F['biais-omission'] = function (fig) {
    var n = 200, R0 = S.rng(31), Z1 = [], Z2 = [], E = [];
    for (var i = 0; i < n; i++) { Z1.push(R0.normal()); Z2.push(R0.normal()); E.push(R0.normal()); }
    var gr = grille(fig);
    var R = repere(gr, { x: [-3, 3], y: [-9, 9], xt: [-2, -1, 0, 1, 2], yt: [-8, -4, 0, 4, 8], xl: 'X₁', yl: 'Y', label: 'Nuage de Y en fonction de X₁ et droites estimées' });
    var pts = Z1.map(function () { return el('circle', { r: 3, fill: NOIR, 'fill-opacity': 0.55 }, R.g); });
    var vraie = el('line', { stroke: VERT, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, R.g), simple = el('line', { stroke: ROUGE, 'stroke-width': 2.5 }, R.g);
    var c = cotes(gr, '<div class="fi-petit">Pente de X₁ si l’on omet X₂</div><div class="fi-grand" data-s style="color:#2F6690"></div>' +
      '<div class="fi-petit">Pente de X₁ dans le modèle multiple</div><div class="fi-grand" data-m style="color:#1f7a4d;font-size:26px"></div><div class="fi-petit">Vraie valeur : 1</div>');
    var b2 = curseur(c, 'Effet b₂ de la variable omise X₂', -2, 2, 1.5, 0.1), rho = curseur(c, 'Corrélation entre X₁ et X₂', -0.9, 0.9, 0.6, 0.05);
    function update() {
      var r = rho.v(), bb = b2.v();
      var X2 = Z1.map(function (z, i) { return r * z + Math.sqrt(1 - r * r) * Z2[i]; });
      var Y = Z1.map(function (z, i) { return 1 * z + bb * X2[i] + E[i]; });
      Z1.forEach(function (z, i) { pts[i].setAttribute('cx', R.X(z)); pts[i].setAttribute('cy', R.Y(Y[i])); });
      var d = droiteMCO(Z1, Y), m = mco(Z1.map(function (z, i) { return [1, z, X2[i]]; }), Y);
      simple.setAttribute('x1', R.X(-3)); simple.setAttribute('x2', R.X(3)); simple.setAttribute('y1', R.Y(d.a - 3 * d.b)); simple.setAttribute('y2', R.Y(d.a + 3 * d.b));
      vraie.setAttribute('x1', R.X(-3)); vraie.setAttribute('x2', R.X(3)); vraie.setAttribute('y1', R.Y(d.my - 3 - d.mx)); vraie.setAttribute('y2', R.Y(d.my + 3 - d.mx));
      c.querySelector('[data-s]').textContent = fr(d.b, 2); c.querySelector('[data-m]').textContent = fr(m.b[1], 2);
      b2.aff(fr(bb, 1)); rho.aff(fr(r, 2));
    }
    lien([b2.inp, rho.inp], update); update();
    caption(fig, 'Deux cents observations tirées du modèle Y = X₁ + b₂ X₂ + u. En omettant X₂, la pente estimée de X₁ (droite rouge) vaut environ 1 + b₂ × corrélation : elle absorbe l’effet de la variable omise. Le biais disparaît si X₂ n’a pas d’effet (b₂ = 0) ou si elle n’est pas corrélée à X₁. La droite verte en pointillés a la vraie pente.');
  };

  /* ---- Hétéroscédasticité ---- */
  F['heteroscedasticite'] = function (fig) {
    var n = 150, R0 = S.rng(41), X = [], E = [];
    for (var i = 0; i < n; i++) { X.push(1 + 9 * R0.u()); E.push(R0.normal()); }
    var gr = grille(fig);
    var R = repere(gr, { x: [0, 11], y: [-20, 60], xt: [0, 2, 4, 6, 8, 10], yt: [-20, 0, 20, 40, 60], label: 'Nuage de points et enveloppe de la dispersion' });
    var env = el('path', { fill: 'rgba(36,72,199,.08)' }, R.g), pts = X.map(function () { return el('circle', { r: 3, fill: NOIR, 'fill-opacity': 0.6 }, R.g); });
    var ligne = el('line', { stroke: BLEU, 'stroke-width': 2.5 }, R.g);
    var c = cotes(gr, '<div class="fi-petit">Test de Breusch-Pagan : statistique nR²</div><div class="fi-grand" data-bp></div><div class="fi-petit">p-value</div><div class="fi-grand" data-p style="font-size:26px"></div><div data-dec style="font-size:15px;margin-top:4px"></div>');
    var gam = curseur(c, 'Intensité de l’hétéroscédasticité', 0, 1, 0.6, 0.05);
    function update() {
      var g = gam.v(), sd = function (x) { return 1.5 * (1 + g * (x - 1)); };
      var Y = X.map(function (x, i) { return 2 + 2.5 * x + sd(x) * E[i]; });
      X.forEach(function (x, i) { pts[i].setAttribute('cx', R.X(x)); pts[i].setAttribute('cy', R.Y(Y[i])); });
      var d = droiteMCO(X, Y);
      ligne.setAttribute('x1', R.X(0)); ligne.setAttribute('x2', R.X(11)); ligne.setAttribute('y1', R.Y(d.a)); ligne.setAttribute('y2', R.Y(d.a + 11 * d.b));
      var haut = [], bas = [];
      for (var x = 1; x <= 10.001; x += 0.25) { haut.push([x, 2 + 2.5 * x + 2 * sd(x)]); bas.unshift([x, 2 + 2.5 * x - 2 * sd(x)]); }
      env.setAttribute('d', chemin(haut.concat(bas), R.X, R.Y) + 'Z');
      var u2 = Y.map(function (y, i) { var r = y - d.a - d.b * X[i]; return r * r; });
      var aux = droiteMCO(X, u2), m2 = moyenne(u2), sce = 0, sct = 0;
      X.forEach(function (x, i) { var f = aux.a + aux.b * x; sce += (f - m2) * (f - m2); sct += (u2[i] - m2) * (u2[i] - m2); });
      var bp = n * sce / sct, p = 2 * (1 - Phi(Math.sqrt(bp)));
      c.querySelector('[data-bp]').textContent = fr(bp, 2);
      c.querySelector('[data-p]').textContent = p < 0.0001 ? '< 0,0001' : fr(p, 4);
      var dec = c.querySelector('[data-dec]'); dec.textContent = p < 0.05 ? 'On rejette l’homoscédasticité au niveau 5 %.' : 'On ne rejette pas l’homoscédasticité au niveau 5 %.';
      dec.style.color = p < 0.05 ? ROUGE : VERT; gam.aff(fr(g, 2));
    }
    lien([gam.inp], update); update();
    caption(fig, 'Cent cinquante observations dont l’écart-type des perturbations croît avec X (la zone bleutée couvre deux écarts-types de part et d’autre de la vraie droite). Le test de Breusch-Pagan régresse le carré des résidus sur X : sous homoscédasticité, nR² suit approximativement une loi du χ² à 1 degré de liberté.');
  };

  /* ---- Autocorrélation AR(1) et Durbin-Watson ---- */
  F['ar1'] = function (fig) {
    var n = 120, seed = 5;
    var gr = grille(fig);
    var R = repere(gr, { x: [0, n], y: [-7, 7], xt: [0, 20, 40, 60, 80, 100, 120], yt: [-6, -3, 0, 3, 6], xl: 'date t', label: 'Série des perturbations autocorrélées' });
    el('line', { x1: R.X(0), x2: R.X(n), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4' }, R.g);
    var ligne = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 1.8 }, R.g);
    var c = cotes(gr, '<div class="fi-petit">Statistique de Durbin-Watson</div><div class="fi-grand" data-dw></div><div class="fi-petit">Autocorrélation empirique d’ordre 1 : <span data-r></span></div><div class="fi-petit">2(1 − ρ̂) = <span data-a></span></div>');
    var rho = curseur(c, 'Coefficient ρ du processus AR(1)', -0.95, 0.95, 0.7, 0.05), nouveau = bouton(c, 'Nouvelle série →');
    function update() {
      var R2 = S.rng(seed), r = rho.v(), u = [], prev = 0;
      for (var t = 0; t < n + 50; t++) { prev = r * prev + R2.normal(); if (t >= 50) u.push(prev); }
      ligne.setAttribute('d', chemin(u.map(function (v, t) { return [t + 0.5, v]; }), R.X, R.Y));
      var num = 0, den = 0, cov = 0, m = moyenne(u);
      u.forEach(function (v, t) { den += v * v; if (t) { num += (v - u[t - 1]) * (v - u[t - 1]); cov += (v - m) * (u[t - 1] - m); } });
      var dw = num / den, rh = cov / u.reduce(function (s, v) { return s + (v - m) * (v - m); }, 0);
      c.querySelector('[data-dw]').textContent = fr(dw, 2); c.querySelector('[data-r]').textContent = fr(rh, 2); c.querySelector('[data-a]').textContent = fr(2 * (1 - rh), 2);
      rho.aff(fr(r, 2));
    }
    lien([rho.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Perturbations générées par uₜ = ρ uₜ₋₁ + vₜ. Avec ρ proche de 1, la série forme de longues vagues : les erreurs successives se ressemblent, et la statistique de Durbin-Watson s’approche de 0. Avec ρ négatif, la série alterne de signe et la statistique s’approche de 4. Sans autocorrélation, elle vaut environ 2.');
  };

  /* ---- Régression ridge : arbitrage biais-variance ---- */
  F['ridge'] = function (fig) {
    var n = 30, R0 = S.rng(59), X1 = [], X2 = [];
    for (var i = 0; i < n; i++) { var z = R0.normal(); X1.push(z); X2.push(0.95 * z + Math.sqrt(1 - 0.95 * 0.95) * R0.normal()); }
    var a11 = 0, a12 = 0, a22 = 0; X1.forEach(function (x, i) { a11 += x * x; a12 += x * X2[i]; a22 += X2[i] * X2[i]; });
    var M = 400, XU = [];
    for (var m = 0; m < M; m++) { var s1 = 0, s2 = 0; for (i = 0; i < n; i++) { var u = R0.normal(); s1 += X1[i] * u; s2 += X2[i] * u; } XU.push([s1, s2]); }
    var gr = grille(fig);
    var R = repere(gr, { x: [-1.5, 3.5], y: [-1.5, 3.5], xt: [-1, 0, 1, 2, 3], yt: [-1, 0, 1, 2, 3], xl: 'estimation de b₁', yl: 'estimation de b₂', label: 'Nuage des estimations de deux coefficients sur 400 échantillons', h: 420 });
    var gp = el('g', {}, R.g);
    el('circle', { cx: R.X(1), cy: R.Y(1), r: 7, fill: 'none', stroke: VERT, 'stroke-width': 3 }, R.svg);
    var moy = el('circle', { r: 6, fill: ROUGE }, R.svg);
    var c = cotes(gr, '<div class="fi-petit">Erreur quadratique moyenne</div><div class="fi-grand" data-eq></div><div class="fi-petit">MCO (λ = 0) : <span data-e0></span></div>' +
      '<div class="fi-petit" style="margin-top:10px">Biais (moyenne − vraie valeur) : <span data-b></span></div><div class="fi-petit">Variance totale : <span data-v></span></div>');
    var lam = curseur(c, 'Pénalité λ', 0, 60, 0, 1);
    var pts = XU.map(function () { return el('circle', { r: 2.6, fill: BLEU, 'fill-opacity': 0.45 }, gp); });
    function estim(l) {
      var d11 = a11 + l, d22 = a22 + l, det = d11 * d22 - a12 * a12;
      return XU.map(function (xu) {
        var r1 = a11 + a12 + xu[0], r2 = a12 + a22 + xu[1];
        return [(d22 * r1 - a12 * r2) / det, (d11 * r2 - a12 * r1) / det];
      });
    }
    function eqm(E) { return moyenne(E.map(function (e) { return (e[0] - 1) * (e[0] - 1) + (e[1] - 1) * (e[1] - 1); })); }
    var e0 = eqm(estim(0));
    function update() {
      var l = lam.v(), E = estim(l), m1 = moyenne(E.map(function (e) { return e[0]; })), m2 = moyenne(E.map(function (e) { return e[1]; }));
      E.forEach(function (e, i) { pts[i].setAttribute('cx', R.X(e[0])); pts[i].setAttribute('cy', R.Y(e[1])); });
      moy.setAttribute('cx', R.X(m1)); moy.setAttribute('cy', R.Y(m2));
      var v = varEmp(E.map(function (e) { return e[0]; })) + varEmp(E.map(function (e) { return e[1]; }));
      c.querySelector('[data-eq]').textContent = fr(eqm(E), 3); c.querySelector('[data-e0]').textContent = fr(e0, 3);
      c.querySelector('[data-b]').textContent = '(' + fr(m1 - 1, 2) + ' ; ' + fr(m2 - 1, 2) + ')'; c.querySelector('[data-v]').textContent = fr(v, 3);
      lam.aff(l);
    }
    lien([lam.inp], update); update();
    caption(fig, 'Deux régresseurs corrélés à 0,95, vraies valeurs b₁ = b₂ = 1 (cercle vert). Chaque point bleu est l’estimation obtenue sur un échantillon. Avec les MCO (λ = 0), les estimations sont sans biais mais très dispersées le long d’une diagonale : on sépare mal les deux effets. En augmentant λ, le nuage se resserre et se décale vers l’origine (point rouge : moyenne des estimations) : on accepte un biais pour réduire fortement la variance.');
  };

  /* ---- R² et R² ajusté ---- */
  F['r2-ajuste'] = function (fig) {
    var n = 60, KMAX = 20, seed = 1, res = [];
    var gr = grille(fig);
    var R = repere(gr, { x: [-0.5, KMAX + 0.5], y: [0, 1], xt: [0, 5, 10, 15, 20], yt: [0, 0.25, 0.5, 0.75, 1], xl: 'variables inutiles ajoutées', label: 'R² et R² ajusté selon le nombre de variables inutiles' });
    var c1 = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 2.5 }, R.g), c2 = el('path', { fill: 'none', stroke: ORANGE, 'stroke-width': 2.5 }, R.g);
    var p1 = el('circle', { r: 6, fill: BLEU }, R.svg), p2 = el('circle', { r: 6, fill: ORANGE }, R.svg);
    var c = cotes(gr, '<div class="fi-petit">R²</div><div class="fi-grand" data-r style="color:#8A1E2C"></div><div class="fi-petit">R² ajusté</div><div class="fi-grand" data-ra style="color:#d98e04"></div>');
    var k = curseur(c, 'Nombre de variables sans aucun lien avec Y', 0, KMAX, 0), nouveau = bouton(c, 'Nouvelles données →');
    function calcul() {
      var R2 = S.rng(seed), x = [], y = [], bruit = [];
      for (var i = 0; i < n; i++) { x.push(R2.normal()); y.push(1 + x[i] + R2.normal()); var b = []; for (var j = 0; j < KMAX; j++) b.push(R2.normal()); bruit.push(b); }
      res = [];
      for (var kk = 0; kk <= KMAX; kk++) {
        var m = mco(x.map(function (v, i) { return [1, v].concat(bruit[i].slice(0, kk)); }), y);
        var r2 = 1 - m.scr / m.sct; res.push([r2, 1 - (1 - r2) * (n - 1) / (n - kk - 2)]);
      }
      c1.setAttribute('d', chemin(res.map(function (r, i) { return [i, r[0]]; }), R.X, R.Y));
      c2.setAttribute('d', chemin(res.map(function (r, i) { return [i, Math.max(r[1], 0)]; }), R.X, R.Y));
    }
    function update() {
      var kk = k.v();
      p1.setAttribute('cx', R.X(kk)); p1.setAttribute('cy', R.Y(res[kk][0])); p2.setAttribute('cx', R.X(kk)); p2.setAttribute('cy', R.Y(Math.max(res[kk][1], 0)));
      c.querySelector('[data-r]').textContent = fr(res[kk][0], 3); c.querySelector('[data-ra]').textContent = fr(res[kk][1], 3); k.aff(kk);
    }
    lien([k.inp], update); nouveau.addEventListener('click', function () { seed = graine(); calcul(); update(); });
    calcul(); update();
    caption(fig, 'Soixante observations d’un modèle Y = 1 + X + u, auxquelles on ajoute des variables tirées au hasard, sans aucun lien avec Y. Le R² (en bleu) augmente à chaque ajout, quoi qu’on ajoute. Le R² ajusté (en orange) tient compte des degrés de liberté perdus : il n’augmente que si la nouvelle variable apporte suffisamment, et tend ici à baisser. Les nouvelles données montrent que le hasard peut parfois le faire monter : c’est un garde-fou, pas une garantie.');
  };

  /* ---- Doubles différences ---- */
  F['diff-in-diff'] = function (fig) {
    var gr = grille(fig);
    var R = repere(gr, { x: [-0.3, 1.3], y: [0, 140], xt: [], yt: [0, 20, 40, 60, 80, 100, 120, 140], label: 'Évolution du groupe traité et du groupe témoin avant et après le traitement' });
    txt(R.svg, R.X(0), R.h - R.mb + 18, 'avant'); txt(R.svg, R.X(1), R.h - R.mb + 18, 'après');
    el('line', { x1: R.X(0.5), x2: R.X(0.5), y1: R.Y(0), y2: R.Y(140), stroke: '#e7e9ee', 'stroke-dasharray': '3 4' }, R.svg);
    var lt = el('line', { stroke: GRIS, 'stroke-width': 2.5 }, R.svg), lT = el('line', { stroke: BLEU, 'stroke-width': 2.5 }, R.svg), lC = el('line', { stroke: BLEU, 'stroke-width': 2, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 }, R.svg);
    var fl = el('line', { stroke: ROUGE, 'stroke-width': 3 }, R.svg);
    var pts = [0, 1, 2, 3].map(function () { return el('circle', { r: 5.5 }, R.svg); });
    var lab = el('g', {}, R.svg);
    var c = cotes(gr, '<div class="fi-petit">Estimateur des doubles différences</div><div class="fi-grand" data-dd style="color:#2F6690"></div>' +
      '<div class="fi-petit" style="margin-top:10px">Comparaison après seulement : <span data-a></span></div><div class="fi-petit">Comparaison avant-après du groupe traité : <span data-b></span></div>');
    var ec = curseur(c, 'Écart initial entre les groupes', -30, 30, 15), tr = curseur(c, 'Tendance commune', -20, 30, 12), ef = curseur(c, 'Effet réel du traitement', -20, 30, 10);
    function update() {
      var C0 = 40, C1 = C0 + tr.v(), T0 = C0 + ec.v(), T1 = T0 + tr.v() + ef.v(), Tc = T0 + tr.v();
      lt.setAttribute('x1', R.X(0)); lt.setAttribute('y1', R.Y(C0)); lt.setAttribute('x2', R.X(1)); lt.setAttribute('y2', R.Y(C1));
      lT.setAttribute('x1', R.X(0)); lT.setAttribute('y1', R.Y(T0)); lT.setAttribute('x2', R.X(1)); lT.setAttribute('y2', R.Y(T1));
      lC.setAttribute('x1', R.X(0)); lC.setAttribute('y1', R.Y(T0)); lC.setAttribute('x2', R.X(1)); lC.setAttribute('y2', R.Y(Tc));
      fl.setAttribute('x1', R.X(1.04)); fl.setAttribute('x2', R.X(1.04)); fl.setAttribute('y1', R.Y(Tc)); fl.setAttribute('y2', R.Y(T1));
      [[0, C0, GRIS], [1, C1, GRIS], [0, T0, BLEU], [1, T1, BLEU]].forEach(function (q, i) { pts[i].setAttribute('cx', R.X(q[0])); pts[i].setAttribute('cy', R.Y(q[1])); pts[i].setAttribute('fill', q[2]); });
      vider(lab);
      txt(lab, R.X(1) + 14, R.Y(C1) + 4, 'témoin', 'start', { fill: GRIS }); txt(lab, R.X(1) + 14, R.Y(T1) + 4, 'traité', 'start', { fill: BLEU });
      c.querySelector('[data-dd]').textContent = fr((T1 - T0) - (C1 - C0), 1);
      c.querySelector('[data-a]').textContent = fr(T1 - C1, 1); c.querySelector('[data-b]').textContent = fr(T1 - T0, 1);
      ec.aff(ec.v()); tr.aff(tr.v()); ef.aff(ef.v());
    }
    lien([ec.inp, tr.inp, ef.inp], update); update();
    caption(fig, 'Le groupe traité (en bleu) et le groupe témoin (en gris), avant et après le traitement. Les pointillés montrent l’évolution qu’aurait connue le groupe traité sans traitement, sous l’hypothèse de tendances parallèles. Comparer les groupes après coup mélange l’effet et l’écart initial ; comparer avant et après mélange l’effet et la tendance commune. La double différence (flèche rouge) isole l’effet.');
  };

  /* ---- Modèle de probabilité linéaire et logit ---- */
  F['logit-mpl'] = function (fig) {
    var n = 120, seed = 23;
    var gr = grille(fig);
    var R = repere(gr, { x: [0, 10], y: [-0.3, 1.3], xt: [0, 2, 4, 6, 8, 10], yt: [0, 0.5, 1], label: 'Variable binaire, droite du modèle de probabilité linéaire et courbe logit' });
    el('rect', { x: R.X(0), y: R.Y(1.3), width: R.X(10) - R.X(0), height: R.Y(1) - R.Y(1.3), fill: 'rgba(179,38,30,.06)' }, R.g);
    el('rect', { x: R.X(0), y: R.Y(0), width: R.X(10) - R.X(0), height: R.Y(-0.3) - R.Y(0), fill: 'rgba(179,38,30,.06)' }, R.g);
    var gp = el('g', {}, R.g), droite = el('line', { stroke: ROUGE, 'stroke-width': 2.5 }, R.g), courbe = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 2.5 }, R.g);
    var c = cotes(gr, '<div class="fi-petit">Probabilités prédites hors de [0, 1] par le MPL</div><div class="fi-grand" data-h style="color:#2F6690"></div>' +
      '<div class="fi-petit">Pente du MPL : <span data-b></span></div>');
    var pe = curseur(c, 'Netteté de la relation', 0.3, 3, 1.2, 0.1), nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var R2 = S.rng(seed), k = pe.v(), x = [], y = [];
      for (var i = 0; i < n; i++) { var xi = 10 * R2.u(); x.push(xi); y.push(R2.u() < 1 / (1 + Math.exp(-k * (xi - 5))) ? 1 : 0); }
      vider(gp);
      x.forEach(function (xi, i) { el('circle', { cx: R.X(xi), cy: R.Y(y[i] + (R2.u() - 0.5) * 0.06), r: 3, fill: NOIR, 'fill-opacity': 0.5 }, gp); });
      var d = droiteMCO(x, y);
      droite.setAttribute('x1', R.X(0)); droite.setAttribute('x2', R.X(10)); droite.setAttribute('y1', R.Y(d.a)); droite.setAttribute('y2', R.Y(d.a + 10 * d.b));
      var b0 = 0, b1 = 0;
      for (var it = 0; it < 30; it++) {
        var g0 = 0, g1 = 0, h00 = 0, h01 = 0, h11 = 0;
        x.forEach(function (xi, i) { var p = 1 / (1 + Math.exp(-(b0 + b1 * xi))), w = p * (1 - p); g0 += y[i] - p; g1 += (y[i] - p) * xi; h00 += w; h01 += w * xi; h11 += w * xi * xi; });
        var det = h00 * h11 - h01 * h01; if (Math.abs(det) < 1e-12) break;
        b0 += (h11 * g0 - h01 * g1) / det; b1 += (h00 * g1 - h01 * g0) / det;
      }
      var pts = []; for (var t = 0; t <= 10.001; t += 0.1) pts.push([t, 1 / (1 + Math.exp(-(b0 + b1 * t)))]);
      courbe.setAttribute('d', chemin(pts, R.X, R.Y));
      var hors = x.filter(function (xi) { var f = d.a + d.b * xi; return f < 0 || f > 1; }).length;
      c.querySelector('[data-h]').textContent = Math.round(100 * hors / n) + ' %'; c.querySelector('[data-b]').textContent = fr(d.b, 3); pe.aff(fr(k, 1));
    }
    lien([pe.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Une variable qui vaut 0 ou 1 (par exemple : le client achète ou non), en fonction d’une variable X. La droite du modèle de probabilité linéaire (en rouge) prédit des « probabilités » négatives ou supérieures à 1 dans les zones rosées ; la courbe du modèle logit (en bleu), estimée par maximum de vraisemblance, reste toujours entre 0 et 1.');
  };

  /* ---- Intervalles de confiance ---- */
  F['ic-couverture'] = function (fig) {
    var K = 50, seed = 2;
    var gr = grille(fig);
    var R = repere(gr, { x: [6, 14], y: [0, K + 1], xt: [6, 8, 10, 12, 14], yt: [], label: 'Cinquante intervalles de confiance pour une moyenne', h: 400, ml: 20 });
    el('line', { x1: R.X(10), x2: R.X(10), y1: R.Y(0), y2: R.Y(K + 1), stroke: NOIR, 'stroke-dasharray': '3 4' }, R.svg);
    var gs = el('g', {}, R.g);
    var c = cotes(gr, '<div class="fi-petit">Intervalles contenant la vraie valeur 10</div><div class="fi-grand" data-k></div>' +
      '<label>Niveau de confiance <select data-niv><option value="0.9">90 %</option><option value="0.95" selected>95 %</option><option value="0.99">99 %</option></select></label>');
    var nn = curseur(c, 'Taille de chaque échantillon', 5, 100, 20), nouveau = bouton(c, 'Nouveaux échantillons →'), niv = c.querySelector('[data-niv]');
    function update() {
      var R2 = S.rng(seed), n = nn.v(), lv = Number(niv.value), q = S.studentQ(1 - (1 - lv) / 2, n - 1), ok = 0;
      vider(gs);
      for (var k = 0; k < K; k++) {
        var x = []; for (var i = 0; i < n; i++) x.push(10 + 2 * R2.normal());
        var m = moyenne(x), s = Math.sqrt(varEmp(x) * n / (n - 1)), e = q * s / Math.sqrt(n), bon = m - e <= 10 && 10 <= m + e;
        if (bon) ok++;
        el('line', { x1: R.X(m - e), x2: R.X(m + e), y1: R.Y(k + 1), y2: R.Y(k + 1), stroke: bon ? BLEU : ROUGE, 'stroke-width': bon ? 2 : 3 }, gs);
        el('circle', { cx: R.X(m), cy: R.Y(k + 1), r: 2.5, fill: bon ? BLEU : ROUGE }, gs);
      }
      c.querySelector('[data-k]').textContent = ok + ' sur ' + K; nn.aff(n);
    }
    lien([nn.inp, niv], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Cinquante échantillons tirés d’une loi normale d’espérance 10 et d’écart-type 2 ; pour chacun, l’intervalle de confiance de Student pour l’espérance. Au niveau 95 %, environ 5 % des intervalles (en rouge) manquent la vraie valeur : le niveau de confiance porte sur la méthode, pas sur un intervalle particulier. Les intervalles raccourcissent quand n augmente.');
  };

  /* ---- Loi normale : probabilité d'un intervalle ---- */
  F['loi-normale'] = function (fig) {
    var gr = grille(fig);
    var R = repere(gr, { x: [-6, 6], y: [0, 0.85], xt: [-6, -4, -2, 0, 2, 4, 6], yt: [0.2, 0.4, 0.6, 0.8], label: 'Densité de la loi normale et probabilité d’un intervalle' });
    var zone = el('path', { fill: 'rgba(36,72,199,.18)' }, R.g), courbe = el('path', { fill: 'none', stroke: NOIR, 'stroke-width': 2 }, R.g);
    var c = cotes(gr, '<div class="fi-petit">ℙ(a ≤ X ≤ b)</div><div class="fi-grand" data-p></div><div class="fi-petit">bornes centrées réduites : <span data-z></span></div>');
    var mu = curseur(c, 'Espérance μ', -3, 3, 0, 0.1), sg = curseur(c, 'Écart-type σ', 0.5, 3, 1, 0.1), a = curseur(c, 'Borne a', -6, 6, -1.96, 0.01), b = curseur(c, 'Borne b', -6, 6, 1.96, 0.01);
    function update() {
      var m = mu.v(), s = sg.v(), lo = Math.min(a.v(), b.v()), hi = Math.max(a.v(), b.v()), pts = [], z = [];
      for (var x = -6; x <= 6.001; x += 0.05) pts.push([x, phi((x - m) / s) / s]);
      courbe.setAttribute('d', chemin(pts, R.X, R.Y));
      for (x = lo; x <= hi + 1e-9; x += Math.max((hi - lo) / 120, 0.01)) z.push([x, phi((x - m) / s) / s]);
      zone.setAttribute('d', z.length ? 'M' + R.X(lo) + ' ' + R.Y(0) + chemin(z, R.X, R.Y).replace('M', 'L') + 'L' + R.X(hi) + ' ' + R.Y(0) + 'Z' : '');
      var za = (lo - m) / s, zb = (hi - m) / s;
      c.querySelector('[data-p]').textContent = fr(Phi(zb) - Phi(za), 4); c.querySelector('[data-z]').textContent = fr(za, 2) + ' et ' + fr(zb, 2);
      mu.aff(fr(m, 1)); sg.aff(fr(s, 1)); a.aff(fr(a.v(), 2)); b.aff(fr(b.v(), 2));
    }
    lien([mu.inp, sg.inp, a.inp, b.inp], update); update();
    caption(fig, 'La probabilité qu’une variable gaussienne tombe entre a et b est l’aire sous la densité. Elle ne dépend que des bornes centrées réduites (a − μ)/σ et (b − μ)/σ : c’est pourquoi une seule table, celle de la loi normale centrée réduite, suffit. Entre −1,96 et 1,96, on trouve 95 % de la loi normale centrée réduite.');
  };

  /* ---- ANOVA à un facteur ---- */
  F['anova'] = function (fig) {
    var ng = 3, nj = 15, R0 = S.rng(71), Z = [];
    for (var g = 0; g < ng; g++) { var col = []; for (var j = 0; j < nj; j++) col.push(R0.normal()); var mc = moyenne(col); Z.push(col.map(function (v) { return v - mc; })); }
    var gr = grille(fig);
    var R = repere(gr, { x: [0.4, 3.6], y: [0, 24], xt: [], yt: [0, 6, 12, 18, 24], label: 'Observations de trois groupes, moyennes de groupe et moyenne générale' });
    ['groupe A', 'groupe B', 'groupe C'].forEach(function (s, g2) { txt(R.svg, R.X(g2 + 1), R.h - R.mb + 18, s); });
    var gen = el('line', { stroke: NOIR, 'stroke-dasharray': '6 5' }, R.g), gp = el('g', {}, R.g);
    var c = cotes(gr, '<div class="fi-petit">Statistique F = (SCE/2) / (SCR/42)</div><div class="fi-grand" data-f></div><div class="fi-petit">p-value : <span data-p></span></div>' +
      '<div class="fi-petit">SCE (inter) : <span data-e></span> · SCR (intra) : <span data-r></span></div>');
    var d = curseur(c, 'Écart entre les moyennes des groupes', 0, 4, 1, 0.1), s = curseur(c, 'Dispersion à l’intérieur des groupes', 0.5, 5, 3, 0.1);
    var dec = document.createElement('div'); dec.style.fontSize = '15px'; dec.style.marginTop = '8px'; c.insertBefore(dec, c.children[3]);
    function update() {
      var dd = d.v(), ss = s.v(), Y = Z.map(function (col, g2) { return col.map(function (z) { return 10 + dd * (g2 - 1) + ss * z; }); });
      var tous = [].concat.apply([], Y), mg = moyenne(tous), sce = 0, scr = 0;
      vider(gp);
      Y.forEach(function (col, g2) {
        var m = moyenne(col); sce += nj * (m - mg) * (m - mg);
        col.forEach(function (v, j) { scr += (v - m) * (v - m); el('circle', { cx: R.X(g2 + 1 + (j - 7) * 0.025), cy: R.Y(v), r: 3.2, fill: NOIR, 'fill-opacity': 0.55 }, gp); });
        el('line', { x1: R.X(g2 + 0.65), x2: R.X(g2 + 1.35), y1: R.Y(m), y2: R.Y(m), stroke: BLEU, 'stroke-width': 3 }, gp);
      });
      gen.setAttribute('x1', R.X(0.4)); gen.setAttribute('x2', R.X(3.6)); gen.setAttribute('y1', R.Y(mg)); gen.setAttribute('y2', R.Y(mg));
      var F2 = (sce / 2) / (scr / (ng * nj - ng)), p = 1 - S.fisherCdf(F2, 2, ng * nj - ng);
      c.querySelector('[data-f]').textContent = fr(F2, 2); c.querySelector('[data-p]').textContent = p < 0.0001 ? '< 0,0001' : fr(p, 4);
      c.querySelector('[data-e]').textContent = fr(sce, 1); c.querySelector('[data-r]').textContent = fr(scr, 1);
      dec.textContent = p < 0.05 ? 'Au niveau 5 %, les moyennes diffèrent significativement.' : 'Au niveau 5 %, on ne peut pas conclure à une différence de moyennes.';
      dec.style.color = p < 0.05 ? ROUGE : VERT; d.aff(fr(dd, 1)); s.aff(fr(ss, 1));
    }
    lien([d.inp, s.inp], update); update();
    caption(fig, 'Trois groupes de quinze observations (par exemple, la satisfaction des clients de trois magasins). Les traits bleus sont les moyennes de groupe, les pointillés la moyenne générale. L’ANOVA compare la dispersion entre les groupes (SCE) à la dispersion à l’intérieur des groupes (SCR) : un même écart de moyennes est significatif si les groupes sont homogènes, et ne l’est plus s’ils sont très dispersés.');
  };

  /* ---- ACP : choisir l'axe qui conserve le plus d'inertie ---- */
  F['acp-rotation'] = function (fig) {
    var n = 60, R0 = S.rng(83), P = [];
    for (var i = 0; i < n; i++) { var z1 = R0.normal(), z2 = R0.normal(); P.push([z1, 0.8 * z1 + 0.6 * z2]); }
    var m1 = moyenne(P.map(function (p) { return p[0]; })), m2 = moyenne(P.map(function (p) { return p[1]; }));
    P = P.map(function (p) { return [p[0] - m1, p[1] - m2]; });
    var s1 = Math.sqrt(varEmp(P.map(function (p) { return p[0]; }))), s2 = Math.sqrt(varEmp(P.map(function (p) { return p[1]; })));
    P = P.map(function (p) { return [p[0] / s1, p[1] / s2]; });
    var r = moyenne(P.map(function (p) { return p[0] * p[1]; }));
    var gr = grille(fig);
    var R = repere(gr, { x: [-3.2, 3.2], y: [-3.2, 3.2], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [-3, -2, -1, 0, 1, 2, 3], xl: 'variable 1 (réduite)', yl: 'variable 2 (réduite)', label: 'Nuage de points centré réduit, axe de projection et projections', h: 420 });
    var gproj = el('g', {}, R.g), axe = el('line', { stroke: BLEU, 'stroke-width': 2.5 }, R.g);
    P.forEach(function (p) { el('circle', { cx: R.X(p[0]), cy: R.Y(p[1]), r: 3.5, fill: NOIR, 'fill-opacity': 0.7 }, R.svg); });
    var c = cotes(gr, '<div class="fi-petit">Part de l’inertie conservée par l’axe</div><div class="fi-grand" data-pc></div><div class="fi-petit">Inertie projetée : <span data-in></span> sur un total de 2</div>' +
      '<div class="fi-petit">Valeurs propres de la matrice des corrélations : <span data-vp></span></div>');
    var th = curseur(c, 'Angle de l’axe (en degrés)', -90, 90, -30, 1), go = bouton(c, 'Placer le premier axe principal →');
    function update() {
      var a = th.v() * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], inert = 0;
      axe.setAttribute('x1', R.X(-4 * u[0])); axe.setAttribute('y1', R.Y(-4 * u[1])); axe.setAttribute('x2', R.X(4 * u[0])); axe.setAttribute('y2', R.Y(4 * u[1]));
      vider(gproj);
      P.forEach(function (p) {
        var t = p[0] * u[0] + p[1] * u[1]; inert += t * t / n;
        el('line', { x1: R.X(p[0]), y1: R.Y(p[1]), x2: R.X(t * u[0]), y2: R.Y(t * u[1]), stroke: '#c9ccd4' }, gproj);
        el('circle', { cx: R.X(t * u[0]), cy: R.Y(t * u[1]), r: 2.5, fill: BLEU }, gproj);
      });
      c.querySelector('[data-pc]').textContent = fr(100 * inert / 2, 1) + ' %'; c.querySelector('[data-in]').textContent = fr(inert, 3);
      c.querySelector('[data-vp]').textContent = fr(1 + r, 3) + ' et ' + fr(1 - r, 3); th.aff(th.v() + '°');
    }
    lien([th.inp], update); go.addEventListener('click', function () { th.inp.value = r >= 0 ? 45 : -45; update(); }); update();
    caption(fig, 'Soixante individus décrits par deux variables centrées réduites et corrélées. On cherche la droite sur laquelle les projections (points bleus) sont les plus dispersées, c’est-à-dire qui conserve le plus d’inertie. Pour deux variables réduites, c’est la première bissectrice (ou la seconde si la corrélation est négative), et l’inertie conservée est la plus grande valeur propre, 1 + |r|.');
  };

  /* ---- CAH : dendrogramme et nombre de classes ---- */
  F['cah'] = function (fig) {
    var P = [[1, 1.2], [1.6, 0.8], [1.3, 1.9], [2.0, 1.5], [5.2, 4.8], [5.8, 5.5], [6.3, 4.6], [5.5, 4.1], [8.4, 1.5], [9.0, 2.2], [8.7, 0.9], [3.6, 3.4]];
    var n = P.length, COUL = ['#8A1E2C', '#2F6690', '#1f7a4d', '#d98e04', '#7b3fb5', '#0e8a8a', '#c2185b', '#5d6b00', '#6d4c41', '#455a64', '#e64a19', '#283593'];
    var cl = P.map(function (p, i) { return { m: [i], n: 1, g: p.slice(), h: 0, x: i }; }), act = cl.slice(), fus = [];
    while (act.length > 1) {
      var best = null;
      for (var i = 0; i < act.length; i++) for (var j = i + 1; j < act.length; j++) {
        var A = act[i], B = act[j], dx = A.g[0] - B.g[0], dy = A.g[1] - B.g[1], w = A.n * B.n / (A.n + B.n) * (dx * dx + dy * dy);
        if (!best || w < best.w) best = { i: i, j: j, w: w };
      }
      var A2 = act[best.i], B2 = act[best.j], N = A2.n + B2.n;
      var C = { m: A2.m.concat(B2.m), n: N, g: [(A2.g[0] * A2.n + B2.g[0] * B2.n) / N, (A2.g[1] * A2.n + B2.g[1] * B2.n) / N], h: best.w, a: A2, b: B2 };
      fus.push(C); act.splice(best.j, 1); act.splice(best.i, 1, C);
    }
    var ordre = []; (function parcours(c) { if (c.a) { parcours(c.a); parcours(c.b); } else ordre.push(c.m[0]); })(act[0]);
    var hmax = fus[fus.length - 1].h, IT = 0;
    var gx = moyenne(P.map(function (p) { return p[0]; })), gy = moyenne(P.map(function (p) { return p[1]; }));
    P.forEach(function (p) { IT += (p[0] - gx) * (p[0] - gx) + (p[1] - gy) * (p[1] - gy); });
    var gr = grille(fig);
    var Rn = repere(gr, { x: [0, 10], y: [0, 6.5], xt: [0, 2, 4, 6, 8, 10], yt: [0, 2, 4, 6], label: 'Nuage des individus colorés selon leur classe', w: 360, h: 300 });
    var Rd = repere(gr, { x: [-0.5, n - 0.5], y: [0, hmax * 1.08], xt: [], yt: [], label: 'Dendrogramme de la classification par la méthode de Ward', w: 360, h: 300, ml: 14 });
    var rond = P.map(function (p) { return el('circle', { cx: Rn.X(p[0]), cy: Rn.Y(p[1]), r: 7 }, Rn.svg); });
    P.forEach(function (p, i) { txt(Rn.svg, Rn.X(p[0]), Rn.Y(p[1]) - 11, String(i + 1), 'middle', { fill: NOIR }); });
    var pos = {}; ordre.forEach(function (k, r) { pos[k] = r; txt(Rd.svg, Rd.X(r), Rd.h - Rd.mb + 18, String(k + 1)); });
    function px(c) { return c.a ? (px(c.a) + px(c.b)) / 2 : pos[c.m[0]]; }
    function hy(c) { return c.a ? c.h : 0; }
    fus.forEach(function (c) {
      var xa = px(c.a), xb = px(c.b);
      el('path', { d: 'M' + Rd.X(xa) + ' ' + Rd.Y(hy(c.a)) + 'V' + Rd.Y(c.h) + 'H' + Rd.X(xb) + 'V' + Rd.Y(hy(c.b)), fill: 'none', stroke: NOIR, 'stroke-width': 1.5 }, Rd.svg);
    });
    var coupe = el('line', { stroke: ROUGE, 'stroke-dasharray': '6 4', 'stroke-width': 2 }, Rd.svg);
    var c = cotes(gr, '<div class="fi-petit">Part de l’inertie entre les classes (R²)</div><div class="fi-grand" data-r2></div><div class="fi-petit">Inertie intra-classes : <span data-intra></span></div>');
    var k = curseur(c, 'Nombre de classes', 1, n, 3);
    function update() {
      var kk = k.v(), classes = [act[0]];
      while (classes.length < kk) {
        classes.sort(function (a, b) { return hy(b) - hy(a); });
        var top = classes.shift(); classes.push(top.a, top.b);
      }
      var intra = 0;
      classes.forEach(function (cc, ci) {
        cc.m.forEach(function (i2) { rond[i2].setAttribute('fill', COUL[ci % COUL.length]); var dx = P[i2][0] - cc.g[0], dy = P[i2][1] - cc.g[1]; intra += dx * dx + dy * dy; });
      });
      var hs = classes.map(hy), hcut = kk === 1 ? hmax * 1.04 : (Math.max.apply(null, hs) + Math.min.apply(null, fus.filter(function (f) { return f.h > Math.max.apply(null, hs); }).map(function (f) { return f.h; }).concat([hmax * 1.08]))) / 2;
      coupe.setAttribute('x1', Rd.X(-0.5)); coupe.setAttribute('x2', Rd.X(n - 0.5)); coupe.setAttribute('y1', Rd.Y(hcut)); coupe.setAttribute('y2', Rd.Y(hcut));
      c.querySelector('[data-r2]').textContent = fr(100 * (1 - intra / IT), 1) + ' %'; c.querySelector('[data-intra]').textContent = fr(intra / n, 3); k.aff(kk);
    }
    lien([k.inp], update); update();
    caption(fig, 'Douze individus classés par la méthode de Ward. À chaque étape, on fusionne les deux classes dont la réunion fait le moins augmenter l’inertie intra-classes ; la hauteur d’une fusion dans le dendrogramme est cette augmentation. Couper le dendrogramme (ligne rouge) fixe le nombre de classes ; on coupe là où les fusions deviennent beaucoup plus coûteuses.');
  };

  /* ---- Bandes de Bollinger ---- */
  function bornesCours(vals) {
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals), pas = hi - lo > 120 ? 40 : 20;
    lo = Math.floor(lo / pas) * pas; hi = Math.ceil(hi / pas) * pas;
    var t = []; for (var v = lo; v <= hi + 1e-9; v += pas) t.push(v);
    return { y: [lo, hi], yt: t };
  }
  F['bollinger'] = function (fig) {
    var T = 160, seed = 13, R = null, P = [];
    var gr = grille(fig);
    var c = cotes(gr, '<div class="fi-petit">Clôtures hors des bandes</div><div class="fi-grand" data-h></div>');
    var w = curseur(c, 'Fenêtre de la moyenne mobile (jours)', 5, 50, 20), k = curseur(c, 'Nombre d’écarts-types', 1, 3, 2, 0.1), nouveau = bouton(c, 'Nouvelle trajectoire →');
    var bande, mm, prix, gs;
    function serie() {
      var R2 = S.rng(seed), p = 100; P = []; for (var t = 0; t < T; t++) { p *= Math.exp(0.0004 + 0.018 * R2.normal()); P.push(p); }
      if (R) gr.removeChild(R.svg);
      var bb = bornesCours(P);
      R = repere(gr, { x: [0, T], y: bb.y, xt: [0, 40, 80, 120, 160], yt: bb.yt, xl: 'jours', label: 'Cours simulé, moyenne mobile et bandes de Bollinger', w: 520, yf: function (v) { return String(v); } });
      gr.insertBefore(R.svg, c);
      bande = el('path', { fill: 'rgba(36,72,199,.10)' }, R.g); mm = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 1.8 }, R.g); prix = el('path', { fill: 'none', stroke: NOIR, 'stroke-width': 1.6 }, R.g);
      gs = el('g', {}, R.g);
    }
    function update() {
      var ww = w.v(), kk = k.v(), haut = [], bas = [], mil = [], hors = 0, tot = 0;
      prix.setAttribute('d', chemin(P.map(function (p, t) { return [t, p]; }), R.X, R.Y));
      vider(gs);
      for (var t = ww - 1; t < T; t++) {
        var f = P.slice(t - ww + 1, t + 1), m = moyenne(f), s2 = Math.sqrt(varEmp(f));
        mil.push([t, m]); haut.push([t, m + kk * s2]); bas.unshift([t, m - kk * s2]); tot++;
        if (P[t] > m + kk * s2 || P[t] < m - kk * s2) { hors++; el('circle', { cx: R.X(t), cy: R.Y(P[t]), r: 3.5, fill: P[t] > m ? ROUGE : VERT }, gs); }
      }
      bande.setAttribute('d', chemin(haut.concat(bas), R.X, R.Y) + 'Z'); mm.setAttribute('d', chemin(mil, R.X, R.Y));
      c.querySelector('[data-h]').textContent = fr(100 * hors / tot, 1) + ' %'; w.aff(ww); k.aff(fr(kk, 1));
    }
    lien([w.inp, k.inp], update); nouveau.addEventListener('click', function () { seed = graine(); serie(); update(); });
    serie(); update();
    caption(fig, 'Un cours simulé (en noir), sa moyenne mobile (en bleu) et les bandes situées à k écarts-types mobiles de part et d’autre. Les clôtures au-dessus de la bande supérieure (en rouge) ou sous la bande inférieure (en vert) sont les signaux que guettent les stratégies fondées sur cet indicateur. Les bandes s’élargissent quand la volatilité augmente.');
  };

  /* ---- Drawdown ---- */
  F['drawdown'] = function (fig) {
    var T = 250, seed = 29, R = null;
    var gr = grille(fig);
    var c = cotes(gr, '<div class="fi-petit">Drawdown maximal</div><div class="fi-grand" data-dd style="color:#2F6690"></div><div class="fi-petit">Performance totale : <span data-perf></span></div>');
    var vol = curseur(c, 'Volatilité quotidienne (%)', 0.5, 3, 1.5, 0.1), nouveau = bouton(c, 'Nouvelle trajectoire →');
    function update() {
      var R2 = S.rng(seed), s2 = vol.v() / 100, v = 100, V = [], M = [], mx = 100, dd = 0, iPic = 0, iCreux = 0, pic = 0;
      for (var t = 0; t < T; t++) {
        v *= Math.exp(0.0005 + s2 * R2.normal()); V.push(v);
        if (v > mx) { mx = v; pic = t; } M.push(mx);
        if ((mx - v) / mx > dd) { dd = (mx - v) / mx; iPic = pic; iCreux = t; }
      }
      if (R) gr.removeChild(R.svg);
      var bb = bornesCours(V.concat(M, [100]));
      R = repere(gr, { x: [0, T], y: bb.y, xt: [0, 50, 100, 150, 200, 250], yt: bb.yt, xl: 'jours', label: 'Valeur d’une stratégie, plus haut historique et drawdown maximal', w: 520, yf: function (q) { return String(q); } });
      gr.insertBefore(R.svg, c);
      var zone = el('path', { fill: 'rgba(179,38,30,.14)' }, R.g), sommet = el('path', { fill: 'none', stroke: GRIS, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, R.g), val = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 1.8 }, R.g);
      val.setAttribute('d', chemin(V.map(function (y, t2) { return [t2, y]; }), R.X, R.Y)); sommet.setAttribute('d', chemin(M.map(function (y, t2) { return [t2, y]; }), R.X, R.Y));
      var haut = [], bas = [];
      for (t = iPic; t <= iCreux; t++) { haut.push([t, M[t]]); bas.unshift([t, V[t]]); }
      zone.setAttribute('d', haut.length ? chemin(haut.concat(bas), R.X, R.Y) + 'Z' : '');
      c.querySelector('[data-dd]').textContent = fr(100 * dd, 1) + ' %'; c.querySelector('[data-perf]').textContent = fr(100 * (V[T - 1] / 100 - 1), 1) + ' %';
      vol.aff(fr(vol.v(), 1));
    }
    lien([vol.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Valeur d’une stratégie partant de 100 (en bleu) et son plus haut historique (en pointillés). La zone rouge marque le drawdown maximal : la plus forte baisse entre un sommet et le creux qui le suit, c’est-à-dire la perte qu’aurait subie un investisseur entré au pire moment. Deux stratégies de même performance finale peuvent avoir des drawdowns très différents.');
  };

  /* ---- Courbe logistique ---- */
  F['logistique'] = function (fig) {
    var gr = grille(fig);
    var R = repere(gr, { x: [0, 30], y: [0, 105], xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 25, 50, 75, 100], xl: 'années', yl: 'taux d’équipement (%)', label: 'Courbe logistique et point d’inflexion' });
    var sat = el('line', { stroke: GRIS, 'stroke-dasharray': '5 4' }, R.g), courbe = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 2.5 }, R.g);
    var vert = el('line', { stroke: ROUGE, 'stroke-dasharray': '4 4' }, R.g), pt = el('circle', { r: 6, fill: ROUGE }, R.svg);
    var c = cotes(gr, '<div class="fi-petit">Point d’inflexion t* = −b/c</div><div class="fi-grand" data-t></div><div class="fi-petit">Croissance maximale ac/4 : <span data-v></span> point(s) par an</div>');
    var a = curseur(c, 'Saturation a (%)', 30, 100, 90), b = curseur(c, 'Position b', -12, 0, -6, 0.1), cc = curseur(c, 'Vitesse c', 0.1, 1.5, 0.5, 0.05);
    function update() {
      var A = a.v(), B = b.v(), Cc = cc.v(), pts = [];
      for (var t = 0; t <= 30.001; t += 0.25) pts.push([t, A / (1 + Math.exp(-(B + Cc * t)))]);
      courbe.setAttribute('d', chemin(pts, R.X, R.Y));
      sat.setAttribute('x1', R.X(0)); sat.setAttribute('x2', R.X(30)); sat.setAttribute('y1', R.Y(A)); sat.setAttribute('y2', R.Y(A));
      var ts = -B / Cc;
      vert.setAttribute('x1', R.X(ts)); vert.setAttribute('x2', R.X(ts)); vert.setAttribute('y1', R.Y(0)); vert.setAttribute('y2', R.Y(A / 2));
      pt.setAttribute('cx', R.X(Math.min(ts, 30))); pt.setAttribute('cy', R.Y(A / 2)); pt.setAttribute('visibility', ts <= 30 ? 'visible' : 'hidden');
      c.querySelector('[data-t]').textContent = fr(ts, 1) + ' ans'; c.querySelector('[data-v]').textContent = fr(A * Cc / 4, 1);
      a.aff(A); b.aff(fr(B, 1)); cc.aff(fr(Cc, 2));
    }
    lien([a.inp, b.inp, cc.inp], update); update();
    caption(fig, 'Taux d’équipement y(t) = a / (1 + e^−(b + ct)). La courbe part de 0, s’accélère, puis ralentit à l’approche du niveau de saturation a (pointillés gris). Le point d’inflexion (en rouge) est atteint quand la moitié de la saturation est atteinte : c’est là que la diffusion est la plus rapide.');
  };

  /* ---- Test de Chow ---- */
  F['chow'] = function (fig) {
    var n1 = 30, n2 = 30, R0 = S.rng(97), X = [], E = [];
    for (var i = 0; i < n1 + n2; i++) { X.push(1 + 9 * R0.u()); E.push(R0.normal()); }
    var gr = grille(fig);
    var R = repere(gr, { x: [0, 11], y: [-5, 35], xt: [0, 2, 4, 6, 8, 10], yt: [0, 10, 20, 30], label: 'Deux sous-échantillons, droites séparées et droite commune' });
    var pts = X.map(function (x, i2) { return el('circle', { r: 3.5, fill: i2 < n1 ? GRIS : BLEU, 'fill-opacity': 0.75 }, R.g); });
    var l1 = el('line', { stroke: GRIS, 'stroke-width': 2.5 }, R.g), l2 = el('line', { stroke: BLEU, 'stroke-width': 2.5 }, R.g), lc = el('line', { stroke: ROUGE, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, R.g);
    var c = cotes(gr, '<div class="fi-petit">Statistique de Chow F(2, 56)</div><div class="fi-grand" data-f></div><div class="fi-petit">p-value : <span data-p></span></div>' +
      '<div class="fi-petit">SCR commune : <span data-c></span> · SCR₁ + SCR₂ : <span data-nc></span></div><div data-dec style="font-size:15px;margin-top:6px"></div>');
    var dp = curseur(c, 'Changement de pente après la rupture', -1.5, 1.5, 0.6, 0.05), dc = curseur(c, 'Changement de constante', -6, 6, 0, 0.5);
    function seg(l, d) { l.setAttribute('x1', R.X(0)); l.setAttribute('x2', R.X(11)); l.setAttribute('y1', R.Y(d.a)); l.setAttribute('y2', R.Y(d.a + 11 * d.b)); }
    function scr(x, y, d) { return x.reduce(function (s, v, k) { var e = y[k] - d.a - d.b * v; return s + e * e; }, 0); }
    function update() {
      var Y = X.map(function (x, i2) { return i2 < n1 ? 5 + 2 * x + 2 * E[i2] : 5 + dc.v() + (2 + dp.v()) * x + 2 * E[i2]; });
      X.forEach(function (x, i2) { pts[i2].setAttribute('cx', R.X(x)); pts[i2].setAttribute('cy', R.Y(Y[i2])); });
      var x1 = X.slice(0, n1), y1 = Y.slice(0, n1), x2 = X.slice(n1), y2 = Y.slice(n1);
      var d1 = droiteMCO(x1, y1), d2 = droiteMCO(x2, y2), dcm = droiteMCO(X, Y);
      seg(l1, d1); seg(l2, d2); seg(lc, dcm);
      var snc = scr(x1, y1, d1) + scr(x2, y2, d2), sc = scr(X, Y, dcm), K = 2, n = n1 + n2;
      var Fs = ((sc - snc) / K) / (snc / (n - 2 * K)), p = 1 - S.fisherCdf(Fs, K, n - 2 * K);
      c.querySelector('[data-f]').textContent = fr(Fs, 2); c.querySelector('[data-p]').textContent = p < 0.0001 ? '< 0,0001' : fr(p, 4);
      c.querySelector('[data-c]').textContent = fr(sc, 1); c.querySelector('[data-nc]').textContent = fr(snc, 1);
      var dec = c.querySelector('[data-dec]'); dec.textContent = p < 0.05 ? 'On rejette la stabilité des coefficients au niveau 5 %.' : 'On ne rejette pas la stabilité au niveau 5 %.';
      dec.style.color = p < 0.05 ? ROUGE : VERT; dp.aff(fr(dp.v(), 2)); dc.aff(fr(dc.v(), 1));
    }
    lien([dp.inp, dc.inp], update); update();
    caption(fig, 'Trente observations avant la rupture (en gris) et trente après (en bleu), avec leurs droites des MCO estimées séparément et la droite commune (pointillés rouges). Le test de Chow compare la somme des carrés des résidus de la droite commune à celle des deux droites séparées : plus la rupture est marquée, plus imposer une droite commune dégrade l’ajustement.');
  };

  /* ---- Intervalle de prévision ---- */
  F['prevision'] = function (fig) {
    var seed = 19;
    var gr = grille(fig);
    var R = repere(gr, { x: [0, 20], y: [-5, 40], xt: [0, 5, 10, 15, 20], yt: [0, 10, 20, 30, 40], label: 'Droite des MCO, intervalle de confiance et intervalle de prévision' });
    var bP = el('path', { fill: 'rgba(36,72,199,.10)' }, R.g), bC = el('path', { fill: 'rgba(36,72,199,.26)' }, R.g), ligne = el('line', { stroke: BLEU, 'stroke-width': 2.5 }, R.g), gp = el('g', {}, R.g);
    var marque = el('line', { stroke: ROUGE, 'stroke-dasharray': '4 4' }, R.g);
    var c = cotes(gr, '<div class="fi-petit">Intervalle de prévision à 95 % en x₀</div><div class="fi-grand" data-ip style="font-size:26px"></div><div class="fi-petit">Intervalle de confiance de la moyenne : <span data-ic></span></div>');
    var nn = curseur(c, 'Nombre d’observations', 5, 100, 15), x0 = curseur(c, 'Point de prévision x₀', 0, 20, 17, 0.5), nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var R2 = S.rng(seed), n = nn.v(), x = [], y = [];
      for (var i = 0; i < n; i++) { var xi = 3 + 9 * R2.u(); x.push(xi); y.push(4 + 1.5 * xi + 3 * R2.normal()); }
      var d = droiteMCO(x, y), s2 = x.reduce(function (s, v, k) { var e = y[k] - d.a - d.b * v; return s + e * e; }, 0) / (n - 2), q = S.studentQ(0.975, n - 2);
      var hP = function (t) { return q * Math.sqrt(s2 * (1 + 1 / n + (t - d.mx) * (t - d.mx) / d.sxx)); }, hC = function (t) { return q * Math.sqrt(s2 * (1 / n + (t - d.mx) * (t - d.mx) / d.sxx)); };
      var hautP = [], basP = [], hautC = [], basC = [];
      for (var t = 0; t <= 20.001; t += 0.25) { var f = d.a + d.b * t; hautP.push([t, f + hP(t)]); basP.unshift([t, f - hP(t)]); hautC.push([t, f + hC(t)]); basC.unshift([t, f - hC(t)]); }
      bP.setAttribute('d', chemin(hautP.concat(basP), R.X, R.Y) + 'Z'); bC.setAttribute('d', chemin(hautC.concat(basC), R.X, R.Y) + 'Z');
      ligne.setAttribute('x1', R.X(0)); ligne.setAttribute('x2', R.X(20)); ligne.setAttribute('y1', R.Y(d.a)); ligne.setAttribute('y2', R.Y(d.a + 20 * d.b));
      vider(gp); x.forEach(function (v, k) { el('circle', { cx: R.X(v), cy: R.Y(y[k]), r: 3.5, fill: NOIR }, gp); });
      var X0 = x0.v(), f0 = d.a + d.b * X0;
      marque.setAttribute('x1', R.X(X0)); marque.setAttribute('x2', R.X(X0)); marque.setAttribute('y1', R.Y(f0 - hP(X0))); marque.setAttribute('y2', R.Y(f0 + hP(X0)));
      c.querySelector('[data-ip]').textContent = '[' + fr(f0 - hP(X0), 1) + ' ; ' + fr(f0 + hP(X0), 1) + ']';
      c.querySelector('[data-ic]').textContent = '[' + fr(f0 - hC(X0), 1) + ' ; ' + fr(f0 + hC(X0), 1) + ']';
      nn.aff(n); x0.aff(fr(X0, 1));
    }
    lien([nn.inp, x0.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Les observations sont tirées entre x = 3 et x = 12. La bande foncée est l’intervalle de confiance de la valeur moyenne, la bande claire l’intervalle de prévision d’une nouvelle observation. Les deux s’élargissent quand on s’éloigne des données ; quand n augmente, le premier se resserre vers la droite, le second garde une largeur minimale due à l’aléa de la nouvelle observation.');
  };


  /* =====================================================================
     Figures ajoutées : hétéroscédasticité en 3D, moindres carrés pondérés,
     autocorrélation (nuage et corrélogramme), zones de Durbin-Watson,
     multicolinéarité, géométrie des moindres carrés en 3D
     ===================================================================== */

  /* projection orthographique : rotation autour de l'axe vertical (theta), puis inclinaison (phi) */
  function projection3d(theta, phi, echelle, cx, cy) {
    var ct = Math.cos(theta), st = Math.sin(theta), cp = Math.cos(phi), sp = Math.sin(phi);
    return function (p) {
      var x1 = ct * p[0] + st * p[2], z1 = -st * p[0] + ct * p[2];
      var y2 = cp * p[1] - sp * z1, z2 = sp * p[1] + cp * z1;
      return [cx + echelle * x1, cy - echelle * y2, z2];
    };
  }
  /* rotation à la souris ou au doigt */
  function glisser(svg, etat, f) {
    var x0 = null, y0 = null, t0, p0;
    svg.style.touchAction = 'pan-y'; svg.style.cursor = 'grab';
    svg.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; t0 = etat.theta; p0 = etat.phi; svg.setPointerCapture(e.pointerId); svg.style.cursor = 'grabbing'; });
    svg.addEventListener('pointermove', function (e) {
      if (x0 === null) return;
      etat.theta = t0 + (e.clientX - x0) / 120;
      etat.phi = Math.max(-0.2, Math.min(1.2, p0 + (e.clientY - y0) / 160));
      f();
    });
    function fin() { x0 = null; svg.style.cursor = 'grab'; }
    svg.addEventListener('pointerup', fin); svg.addEventListener('pointercancel', fin);
  }
  function pts2d(liste) { return liste.map(function (q, i) { return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(''); }

  /* ---- Hétéroscédasticité en 3D : lois conditionnelles de Y sachant X ---- */
  F['hetero-3d'] = function (fig) {
    var gr = grille(fig);
    var svg = el('svg', { viewBox: '0 0 480 310', class: 'fi-graphe', role: 'img', 'aria-label': 'Densités conditionnelles de Y sachant X en trois dimensions' }, gr);
    var c = cotes(gr, '<div class="fi-petit">Écart-type des perturbations</div><div class="fi-grand" data-sd style="font-size:26px"></div><div class="fi-petit" data-cas style="margin-top:6px"></div>');
    var gam = curseur(c, 'Intensité de l’hétéroscédasticité', 0, 1, 0.6, 0.05);
    var etat = { theta: -0.78, phi: 0.52 };
    var R0 = S.rng(17), X = [], E = [];
    for (var i = 0; i < 90; i++) { X.push(1 + 9 * R0.u()); E.push(R0.normal()); }
    var g = el('g', {}, svg);
    var xs = [1.5, 4, 6.5, 9];
    function sd(x, gm) { return 1.5 * (1 + gm * (x - 1)); }
    function dessine() {
      while (g.firstChild) g.removeChild(g.firstChild);
      var gm = gam.v();
      var P = projection3d(etat.theta, etat.phi, 142, 262, 158);
      /* Y horizontal, densité verticale, X en profondeur */
      var W = function (x, y, f) { return P([(y - 20) / 32, f, -(x - 5.5) / 4.5]); };
      var coins = [[1, -10], [10, -10], [10, 50], [1, 50]].map(function (q) { return W(q[0], q[1], 0); });
      el('path', { d: pts2d(coins) + 'Z', fill: '#f6f7f9', stroke: '#e7e9ee' }, g);
      var o = W(1, -10, 0), ax = W(10.6, -10, 0), ay = W(1, 53, 0), az = W(1, -10, 0.85);
      el('line', { x1: o[0], y1: o[1], x2: ax[0], y2: ax[1], stroke: GRIS }, g); txt(g, ax[0], ax[1] - 6, 'X', 'middle', { fill: NOIR });
      el('line', { x1: o[0], y1: o[1], x2: ay[0], y2: ay[1], stroke: GRIS }, g); txt(g, ay[0] + 6, ay[1] + 4, 'Y', 'start', { fill: NOIR });
      el('line', { x1: o[0], y1: o[1], x2: az[0], y2: az[1], stroke: GRIS, 'stroke-dasharray': '3 3' }, g); txt(g, az[0], az[1] - 6, 'densité', 'middle');
      X.forEach(function (x, i2) {
        var y = 2 + 2.5 * x + sd(x, gm) * E[i2]; if (y < -10 || y > 50) return;
        var q = W(x, y, 0); el('circle', { cx: q[0], cy: q[1], r: 2, fill: NOIR, 'fill-opacity': 0.45 }, g);
      });
      var d0 = W(1, 4.5, 0), d1 = W(10, 27, 0);
      el('line', { x1: d0[0], y1: d0[1], x2: d1[0], y2: d1[1], stroke: BLEU, 'stroke-width': 2.5 }, g);
      /* cloches : de la plus lointaine à la plus proche */
      var courbes = xs.map(function (x) {
        var m = 2 + 2.5 * x, s = sd(x, gm), pts = [], base = [];
        for (var k = -60; k <= 60; k++) {
          var y = m + s * 3 * k / 60; if (y < -10 || y > 50) continue;
          var f = Math.exp(-0.5 * Math.pow((y - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI)) * 3;
          pts.push(W(x, y, f)); base.push(W(x, y, 0));
        }
        var pied = W(x, m, 0), sommet = W(x, m, 3 / (s * Math.sqrt(2 * Math.PI)));
        return { pts: pts, base: base, z: pied[2], pied: pied, sommet: sommet };
      }).sort(function (a, b) { return a.z - b.z; });
      courbes.forEach(function (cb) {
        if (!cb.pts.length) return;
        el('path', { d: pts2d(cb.pts.concat(cb.base.slice().reverse())) + 'Z', fill: 'rgba(36,72,199,.14)', stroke: 'none' }, g);
        el('line', { x1: cb.pied[0], y1: cb.pied[1], x2: cb.sommet[0], y2: cb.sommet[1], stroke: BLEU, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, g);
        el('path', { d: pts2d(cb.pts), fill: 'none', stroke: BLEU, 'stroke-width': 1.8 }, g);
      });
      c.querySelector('[data-sd]').textContent = fr(sd(1, gm), 1) + ' → ' + fr(sd(10, gm), 1);
      c.querySelector('[data-cas]').textContent = gm < 0.025 ? 'Homoscédasticité : toutes les cloches sont identiques.' : 'Hétéroscédasticité : les cloches s’aplatissent quand X augmente.';
      gam.aff(fr(gm, 2));
    }
    glisser(svg, etat, dessine);
    lien([gam.inp], dessine); dessine();
    caption(fig, 'Chaque cloche représente la loi de Y sachant X = x, centrée sur la droite de régression. Sous homoscédasticité, toutes les cloches ont la même largeur ; ici, leur dispersion croît avec X, si bien que les observations s’écartent de plus en plus de la droite. Faites glisser le graphique pour le faire tourner.');
  };

  /* ---- Moindres carrés pondérés ---- */
  F['mcp'] = function (fig) {
    var n = 60, seed = 23;
    var gr = grille(fig);
    var R = repere(gr, { x: [0, 11], y: [-10, 50], xt: [0, 2, 4, 6, 8, 10], yt: [-10, 0, 10, 20, 30, 40, 50], label: 'Droites des MCO et des moindres carrés pondérés' });
    var pts = [], i;
    for (i = 0; i < n; i++) pts.push(el('circle', { fill: NOIR, 'fill-opacity': 0.55 }, R.g));
    var lv = el('line', { stroke: BLEU, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, R.g);
    var lo = el('line', { stroke: GRIS, 'stroke-width': 2.5 }, R.g), lp = el('line', { stroke: ROUGE, 'stroke-width': 2.5 }, R.g);
    var c = cotes(gr, '<div class="fi-petit"><span style="color:#5E584F">■</span> pente des MCO</div><div class="fi-grand" data-bo style="font-size:26px"></div><div class="fi-petit"><span style="color:#2F6690">■</span> pente des moindres carrés pondérés</div><div class="fi-grand" data-bp style="font-size:26px"></div><div class="fi-petit" data-sim style="margin-top:8px"></div>');
    var gam = curseur(c, 'Intensité de l’hétéroscédasticité', 0, 1, 0.8, 0.05), nouveau = bouton(c, 'Nouvel échantillon →'), simul = bouton(c, 'Comparer sur 500 échantillons →');
    function tirage(R2, gm) {
      var X = [], Y = [], w = [];
      for (var j = 0; j < n; j++) { var x = 1 + 9 * R2.u(), s = 1.2 * (1 + gm * 1.5 * (x - 1)); X.push(x); Y.push(2 + 2.5 * x + s * R2.normal()); w.push(1 / (s * s)); }
      return { X: X, Y: Y, w: w };
    }
    function pondere(X, Y, w) {
      var sw = 0, sx = 0, sy = 0; X.forEach(function (x, j) { sw += w[j]; sx += w[j] * x; sy += w[j] * Y[j]; });
      var mx = sx / sw, my = sy / sw, sxy = 0, sxx = 0;
      X.forEach(function (x, j) { sxy += w[j] * (x - mx) * (Y[j] - my); sxx += w[j] * (x - mx) * (x - mx); });
      var b = sxy / sxx; return { a: my - b * mx, b: b };
    }
    function trace(l, d) { l.setAttribute('x1', R.X(0)); l.setAttribute('x2', R.X(11)); l.setAttribute('y1', R.Y(d.a)); l.setAttribute('y2', R.Y(d.a + 11 * d.b)); }
    function update() {
      var gm = gam.v(), t = tirage(S.rng(seed), gm), wmax = Math.max.apply(null, t.w);
      t.X.forEach(function (x, j) { pts[j].setAttribute('cx', R.X(x)); pts[j].setAttribute('cy', R.Y(t.Y[j])); pts[j].setAttribute('r', 1.5 + 4.5 * Math.sqrt(t.w[j] / wmax)); });
      var o = droiteMCO(t.X, t.Y), p = pondere(t.X, t.Y, t.w);
      trace(lv, { a: 2, b: 2.5 }); trace(lo, o); trace(lp, p);
      c.querySelector('[data-bo]').textContent = fr(o.b, 3); c.querySelector('[data-bp]').textContent = fr(p.b, 3);
      c.querySelector('[data-sim]').textContent = '';
      gam.aff(fr(gm, 2));
    }
    simul.addEventListener('click', function () {
      var gm = gam.v(), R2 = S.rng(graine()), bo = [], bp = [];
      for (var s = 0; s < 500; s++) { var t = tirage(R2, gm); bo.push(droiteMCO(t.X, t.Y).b); bp.push(pondere(t.X, t.Y, t.w).b); }
      c.querySelector('[data-sim]').textContent = 'Écart-type de la pente sur 500 échantillons : ' + fr(Math.sqrt(varEmp(bo)), 3) + ' (MCO) contre ' + fr(Math.sqrt(varEmp(bp)), 3) + ' (pondérés).';
    });
    lien([gam.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'L’écart-type des perturbations croît avec X. Les moindres carrés pondérés donnent à chaque observation un poids inversement proportionnel à la variance de sa perturbation (taille des points) : les observations bruitées pèsent moins. Les deux estimateurs sont sans biais (la vraie droite est en pointillés), mais le second est plus précis, comme le montre la comparaison sur 500 échantillons.');
  };

  /* ---- Autocorrélation : nuage (u(t-1), u(t)) et corrélogramme ---- */
  F['autocorrelation'] = function (fig) {
    var n = 200, seed = 9, L = 10;
    var gr = grille(fig);
    var A = repere(gr, { w: 300, h: 300, x: [-5, 5], y: [-5, 5], xt: [-4, -2, 0, 2, 4], yt: [-4, -2, 0, 2, 4], xl: 'u(t − 1)', yl: 'u(t)', label: 'Nuage des perturbations successives' });
    var B = repere(gr, { w: 300, h: 300, x: [0.3, L + 0.7], y: [-1, 1], xt: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yt: [-1, -0.5, 0, 0.5, 1], xl: 'retard ℓ', label: 'Corrélogramme' });
    [A.svg, B.svg].forEach(function (v) { v.style.flex = '1 1 220px'; v.style.maxWidth = '320px'; });
    var nuage = []; for (var i = 1; i < n; i++) nuage.push(el('circle', { r: 2.2, fill: BLEU, 'fill-opacity': 0.45 }, A.g));
    var barres = []; for (i = 1; i <= L; i++) barres.push(el('rect', { width: 14, fill: BLEU }, B.g));
    var bh = el('rect', { fill: 'rgba(36,72,199,.08)' }, B.g);
    el('line', { x1: B.X(0.3), x2: B.X(L + 0.7), y1: B.Y(0), y2: B.Y(0), stroke: '#c9ccd4' }, B.g);
    var c = cotes(gr, '<div class="fi-petit">Autocorrélation empirique d’ordre 1</div><div class="fi-grand" data-r style="font-size:26px"></div><div class="fi-petit">Statistique de Durbin-Watson : <strong data-dw></strong></div>');
    c.classList.add('fi-deux');
    var rho = curseur(c, 'Coefficient ρ du processus AR(1)', -0.9, 0.9, 0.7, 0.05), nouveau = bouton(c, 'Nouvelle série →');
    function update() {
      var R2 = S.rng(seed), r = rho.v(), u = [], prev = 0, t;
      for (t = 0; t < n + 50; t++) { prev = r * prev + R2.normal(); if (t >= 50) u.push(prev); }
      var m = moyenne(u), v0 = u.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0);
      for (t = 1; t < n; t++) { nuage[t - 1].setAttribute('cx', A.X(Math.max(-5, Math.min(5, u[t - 1])))); nuage[t - 1].setAttribute('cy', A.Y(Math.max(-5, Math.min(5, u[t])))); }
      var acf = [];
      for (var l = 1; l <= L; l++) { var s2 = 0; for (t = l; t < n; t++) s2 += (u[t] - m) * (u[t - l] - m); acf.push(s2 / v0); }
      acf.forEach(function (a, j) { var y0 = B.Y(Math.max(0, a)), y1 = B.Y(Math.min(0, a)); barres[j].setAttribute('x', B.X(j + 1) - 7); barres[j].setAttribute('y', y0); barres[j].setAttribute('height', Math.max(1, y1 - y0)); barres[j].setAttribute('fill', Math.abs(a) > 1.96 / Math.sqrt(n) ? BLEU : '#a9b6e6'); });
      var lim = 1.96 / Math.sqrt(n); bh.setAttribute('x', B.X(0.3)); bh.setAttribute('width', B.X(L + 0.7) - B.X(0.3)); bh.setAttribute('y', B.Y(lim)); bh.setAttribute('height', B.Y(-lim) - B.Y(lim));
      var num = 0; for (t = 1; t < n; t++) num += (u[t] - u[t - 1]) * (u[t] - u[t - 1]);
      c.querySelector('[data-r]').textContent = fr(acf[0], 2); c.querySelector('[data-dw]').textContent = fr(num / u.reduce(function (s, x) { return s + x * x; }, 0), 2);
      rho.aff(fr(r, 2));
    }
    lien([rho.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'À gauche, chaque point a pour abscisse la perturbation d’une date et pour ordonnée celle de la date suivante : un nuage allongé vers le haut traduit une autocorrélation positive, vers le bas une autocorrélation négative. À droite, le corrélogramme donne l’autocorrélation empirique à chaque retard ; la bande grisée correspond à ±1,96/√n, seuil approximatif au-delà duquel une autocorrélation est significative au niveau de 5 %. Pour un AR(1), les autocorrélations décroissent comme ρ, ρ², ρ³…');
  };

  /* ---- Zones de décision du test de Durbin-Watson ---- */
  var DWT = {"1":[[15.0,0.811,1.069,0.7,1.252,0.591,1.465,0.487,1.705,0.39,1.967],[16.0,0.844,1.087,0.738,1.253,0.633,1.447,0.532,1.664,0.437,1.901],[17.0,0.873,1.102,0.773,1.255,0.672,1.432,0.574,1.631,0.481,1.847],[18.0,0.902,1.118,0.805,1.259,0.708,1.422,0.614,1.604,0.522,1.803],[19.0,0.928,1.133,0.835,1.264,0.742,1.416,0.65,1.583,0.561,1.767],[20.0,0.952,1.147,0.862,1.27,0.774,1.41,0.684,1.567,0.598,1.736],[21.0,0.975,1.161,0.889,1.276,0.803,1.408,0.718,1.554,0.634,1.712],[22.0,0.997,1.174,0.915,1.284,0.832,1.407,0.748,1.543,0.666,1.691],[23.0,1.017,1.186,0.938,1.29,0.858,1.407,0.777,1.535,0.699,1.674],[24.0,1.037,1.199,0.959,1.298,0.881,1.407,0.805,1.527,0.728,1.659],[25.0,1.055,1.21,0.981,1.305,0.906,1.408,0.832,1.521,0.756,1.645],[26.0,1.072,1.222,1.0,1.311,0.928,1.41,0.855,1.517,0.782,1.635],[27.0,1.088,1.232,1.019,1.318,0.948,1.413,0.878,1.514,0.808,1.625],[28.0,1.104,1.244,1.036,1.325,0.969,1.414,0.901,1.512,0.832,1.618],[29.0,1.119,1.254,1.053,1.332,0.988,1.418,0.921,1.511,0.855,1.611],[30.0,1.134,1.264,1.07,1.339,1.006,1.421,0.941,1.51,0.877,1.606],[31.0,1.147,1.274,1.085,1.345,1.022,1.425,0.96,1.509,0.897,1.601],[32.0,1.16,1.283,1.1,1.351,1.039,1.428,0.978,1.509,0.917,1.597],[33.0,1.171,1.291,1.114,1.358,1.055,1.432,0.995,1.51,0.935,1.594],[34.0,1.184,1.298,1.128,1.364,1.07,1.436,1.012,1.511,0.954,1.591],[35.0,1.195,1.307,1.141,1.37,1.085,1.439,1.028,1.512,0.971,1.589],[36.0,1.205,1.315,1.153,1.376,1.098,1.442,1.043,1.513,0.987,1.587],[37.0,1.217,1.322,1.164,1.383,1.112,1.446,1.058,1.514,1.004,1.585],[38.0,1.227,1.33,1.176,1.388,1.124,1.449,1.072,1.515,1.019,1.584],[39.0,1.237,1.337,1.187,1.392,1.137,1.452,1.085,1.517,1.033,1.583],[40.0,1.246,1.344,1.197,1.398,1.149,1.456,1.098,1.518,1.047,1.583],[45.0,1.288,1.376,1.245,1.424,1.201,1.474,1.156,1.528,1.111,1.583],[50.0,1.324,1.403,1.285,1.445,1.245,1.491,1.206,1.537,1.164,1.587],[55.0,1.356,1.428,1.32,1.466,1.284,1.505,1.246,1.548,1.209,1.592],[60.0,1.382,1.449,1.351,1.484,1.317,1.52,1.283,1.559,1.248,1.598],[70.0,1.429,1.485,1.4,1.514,1.372,1.546,1.343,1.577,1.313,1.611],[80.0,1.465,1.514,1.44,1.541,1.416,1.568,1.39,1.595,1.364,1.624],[90.0,1.496,1.541,1.474,1.563,1.452,1.587,1.429,1.611,1.406,1.636],[100.0,1.522,1.562,1.502,1.582,1.482,1.604,1.461,1.625,1.441,1.647]],"5":[[15.0,1.077,1.361,0.945,1.543,0.814,1.75,0.685,1.977,0.562,2.22],[16.0,1.106,1.371,0.982,1.539,0.857,1.728,0.734,1.935,0.615,2.157],[17.0,1.133,1.381,1.015,1.536,0.897,1.71,0.779,1.9,0.664,2.104],[18.0,1.158,1.392,1.046,1.535,0.933,1.696,0.82,1.872,0.71,2.06],[19.0,1.18,1.401,1.075,1.535,0.967,1.685,0.859,1.848,0.752,2.022],[20.0,1.201,1.411,1.1,1.537,0.998,1.676,0.894,1.828,0.792,1.991],[21.0,1.221,1.42,1.125,1.538,1.026,1.669,0.927,1.812,0.828,1.964],[22.0,1.24,1.429,1.147,1.541,1.053,1.664,0.958,1.797,0.863,1.94],[23.0,1.257,1.437,1.168,1.543,1.078,1.66,0.986,1.786,0.895,1.919],[24.0,1.273,1.446,1.188,1.546,1.101,1.657,1.013,1.775,0.925,1.902],[25.0,1.288,1.454,1.206,1.55,1.123,1.654,1.038,1.767,0.953,1.886],[26.0,1.302,1.461,1.224,1.553,1.143,1.652,1.062,1.759,0.979,1.873],[27.0,1.316,1.468,1.24,1.556,1.162,1.651,1.083,1.753,1.004,1.861],[28.0,1.328,1.476,1.255,1.56,1.181,1.65,1.104,1.747,1.028,1.85],[29.0,1.341,1.483,1.27,1.563,1.198,1.65,1.124,1.743,1.05,1.841],[30.0,1.352,1.489,1.284,1.567,1.214,1.65,1.143,1.739,1.07,1.833],[31.0,1.363,1.496,1.297,1.57,1.229,1.65,1.16,1.735,1.09,1.825],[32.0,1.373,1.502,1.309,1.573,1.244,1.65,1.177,1.732,1.109,1.819],[33.0,1.383,1.508,1.321,1.577,1.258,1.651,1.193,1.73,1.127,1.813],[34.0,1.393,1.514,1.332,1.58,1.271,1.652,1.208,1.728,1.144,1.807],[35.0,1.402,1.519,1.343,1.584,1.283,1.653,1.222,1.726,1.16,1.803],[36.0,1.411,1.524,1.354,1.587,1.295,1.654,1.236,1.725,1.175,1.799],[37.0,1.419,1.53,1.364,1.59,1.307,1.655,1.249,1.723,1.19,1.795],[38.0,1.427,1.535,1.373,1.594,1.317,1.656,1.261,1.723,1.204,1.792],[39.0,1.435,1.54,1.382,1.597,1.328,1.658,1.273,1.722,1.218,1.789],[40.0,1.442,1.544,1.391,1.6,1.338,1.659,1.285,1.721,1.231,1.786],[45.0,1.475,1.566,1.43,1.615,1.383,1.666,1.336,1.72,1.287,1.776],[50.0,1.503,1.585,1.462,1.628,1.421,1.674,1.378,1.721,1.334,1.771],[55.0,1.527,1.601,1.49,1.64,1.452,1.681,1.414,1.724,1.374,1.768],[60.0,1.549,1.616,1.514,1.652,1.48,1.689,1.444,1.727,1.408,1.767],[70.0,1.583,1.641,1.554,1.671,1.524,1.703,1.494,1.735,1.464,1.768],[80.0,1.611,1.662,1.586,1.688,1.56,1.715,1.534,1.743,1.507,1.772],[90.0,1.635,1.679,1.612,1.703,1.589,1.726,1.566,1.751,1.542,1.776],[100.0,1.654,1.694,1.634,1.715,1.613,1.736,1.592,1.758,1.571,1.78]],"10":[[15.0,1.234,1.528,1.092,1.71,0.949,1.913,0.807,2.132,0.669,2.364],[16.0,1.26,1.534,1.127,1.702,0.992,1.887,0.857,2.089,0.725,2.301],[17.0,1.284,1.541,1.159,1.696,1.031,1.867,0.903,2.052,0.776,2.248],[18.0,1.306,1.547,1.188,1.691,1.066,1.85,0.944,2.022,0.824,2.203],[19.0,1.326,1.554,1.214,1.688,1.099,1.836,0.983,1.996,0.867,2.165],[20.0,1.345,1.56,1.238,1.686,1.129,1.825,1.018,1.974,0.907,2.132],[21.0,1.362,1.566,1.26,1.685,1.156,1.815,1.05,1.955,0.944,2.103],[22.0,1.378,1.572,1.281,1.685,1.181,1.807,1.08,1.939,0.978,2.078],[23.0,1.393,1.578,1.3,1.685,1.205,1.8,1.108,1.924,1.01,2.056],[24.0,1.407,1.584,1.318,1.685,1.227,1.795,1.134,1.912,1.04,2.036],[25.0,1.42,1.59,1.335,1.686,1.247,1.79,1.158,1.901,1.067,2.019],[26.0,1.432,1.595,1.35,1.687,1.266,1.786,1.18,1.892,1.093,2.004],[27.0,1.444,1.6,1.365,1.688,1.284,1.783,1.201,1.883,1.117,1.99],[28.0,1.455,1.605,1.379,1.689,1.301,1.78,1.221,1.876,1.14,1.978],[29.0,1.465,1.61,1.392,1.691,1.316,1.778,1.239,1.87,1.161,1.967],[30.0,1.475,1.615,1.404,1.693,1.331,1.776,1.257,1.864,1.181,1.957],[31.0,1.484,1.619,1.416,1.694,1.345,1.774,1.273,1.859,1.2,1.948],[32.0,1.493,1.624,1.427,1.696,1.359,1.773,1.289,1.854,1.218,1.94],[33.0,1.501,1.628,1.437,1.698,1.371,1.772,1.304,1.85,1.235,1.932],[34.0,1.509,1.632,1.447,1.7,1.383,1.771,1.318,1.846,1.251,1.926],[35.0,1.517,1.636,1.457,1.701,1.395,1.77,1.331,1.843,1.266,1.92],[36.0,1.524,1.64,1.466,1.703,1.405,1.77,1.344,1.84,1.281,1.914],[37.0,1.531,1.644,1.474,1.705,1.416,1.77,1.356,1.838,1.295,1.909],[38.0,1.538,1.648,1.483,1.707,1.426,1.77,1.367,1.835,1.308,1.904],[39.0,1.544,1.651,1.49,1.709,1.435,1.769,1.378,1.833,1.321,1.9],[40.0,1.551,1.655,1.498,1.711,1.444,1.77,1.389,1.831,1.333,1.896],[45.0,1.578,1.67,1.532,1.719,1.484,1.771,1.435,1.825,1.386,1.881],[50.0,1.602,1.684,1.56,1.728,1.517,1.774,1.473,1.821,1.429,1.87],[55.0,1.622,1.696,1.584,1.736,1.545,1.777,1.505,1.819,1.465,1.863],[60.0,1.639,1.707,1.604,1.743,1.569,1.78,1.533,1.819,1.496,1.859],[70.0,1.668,1.726,1.638,1.756,1.608,1.788,1.577,1.82,1.546,1.853],[80.0,1.691,1.741,1.665,1.768,1.638,1.795,1.612,1.823,1.585,1.851],[90.0,1.709,1.755,1.686,1.778,1.663,1.802,1.64,1.826,1.616,1.851],[100.0,1.725,1.766,1.705,1.787,1.684,1.808,1.663,1.83,1.641,1.852]]};
  var DWN = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 45, 50, 55, 60, 70, 80, 90, 100];
  F['dw-zones'] = function (fig) {
    var gr = grille(fig);
    var svg = el('svg', { viewBox: '0 44 480 152', class: 'fi-graphe', role: 'img', 'aria-label': 'Zones de décision du test de Durbin-Watson' }, gr);
    svg.style.flex = '1 1 100%'; svg.style.maxWidth = '100%';
    var X = function (d) { return 30 + d / 4 * 420; };
    var zones = [0, 1, 2, 3, 4].map(function () { return el('rect', { y: 70, height: 46 }, svg); });
    var noms = [0, 1, 2, 3, 4].map(function () { return txt(svg, 0, 62, '', 'middle', { 'font-size': 11 }); });
    [0, 1, 2, 3, 4].forEach(function (v) { txt(svg, X(v), 136, String(v)); el('line', { x1: X(v), x2: X(v), y1: 116, y2: 122, stroke: GRIS }, svg); });
    var bornes = [0, 1, 2, 3].map(function () { return txt(svg, 0, 154, '', 'middle', { 'font-size': 11, fill: NOIR }); });
    var curseurDW = el('line', { y1: 60, y2: 126, stroke: NOIR, 'stroke-width': 2.5 }, svg);
    var etiq = txt(svg, 0, 186, '', 'middle', { 'font-size': 13, fill: NOIR, 'font-weight': 600 });
    var c = cotes(gr, '<div class="fi-petit">Conclusion</div><div data-concl style="font-size:17px;font-weight:600;line-height:24px;margin-top:4px"></div>');
    c.classList.add('fi-deux');
    var nn = curseur(c, 'Nombre d’observations n', 0, DWN.length - 1, 5, 1), kk = curseur(c, 'Nombre de variables explicatives k', 1, 5, 2, 1);
    var aa = curseur(c, 'Risque α', 0, 2, 1, 1), dw = curseur(c, 'Statistique DW observée', 0, 4, 1.2, 0.01);
    var ALPHAS = ['1', '5', '10'];
    function update() {
      var n = DWN[nn.v()], k = kk.v(), a = ALPHAS[aa.v()], row = DWT[a][nn.v()], dl = row[2 * k - 1], du = row[2 * k], d = dw.v();
      var lim = [0, dl, du, 4 - du, 4 - dl, 4];
      var coul = ['rgba(179,38,30,.20)', 'rgba(138,143,155,.18)', 'rgba(31,122,77,.20)', 'rgba(138,143,155,.18)', 'rgba(179,38,30,.20)'];
      var lib = ['ρ > 0', '?', 'ρ = 0', '?', 'ρ < 0'];
      zones.forEach(function (z, j) { z.setAttribute('x', X(lim[j])); z.setAttribute('width', X(lim[j + 1]) - X(lim[j])); z.setAttribute('fill', coul[j]); noms[j].setAttribute('x', (X(lim[j]) + X(lim[j + 1])) / 2); noms[j].textContent = lib[j]; });
      [dl, du, 4 - du, 4 - dl].forEach(function (v, j) { bornes[j].setAttribute('x', X(v)); bornes[j].setAttribute('y', 154 + (j % 2) * 13); var t3 = v.toFixed(3); bornes[j].textContent = document.documentElement.lang === 'en' ? t3 : t3.replace('.', ','); });
      curseurDW.setAttribute('x1', X(d)); curseurDW.setAttribute('x2', X(d));
      etiq.setAttribute('x', X(d)); etiq.textContent = 'DW = ' + fr(d, 2);
      var concl, col;
      if (d < dl) { concl = 'Autocorrélation positive d’ordre 1 : on rejette ρ = 0.'; col = ROUGE; }
      else if (d <= du) { concl = 'Zone d’incertitude : le test ne permet pas de conclure.'; col = GRIS; }
      else if (d < 4 - du) { concl = 'On ne rejette pas l’absence d’autocorrélation d’ordre 1.'; col = VERT; }
      else if (d <= 4 - dl) { concl = 'Zone d’incertitude : le test ne permet pas de conclure.'; col = GRIS; }
      else { concl = 'Autocorrélation négative d’ordre 1 : on rejette ρ = 0.'; col = ROUGE; }
      var cc = c.querySelector('[data-concl]'); cc.textContent = concl; cc.style.color = col;
      nn.aff(n); kk.aff(k); aa.aff(a + ' %'); dw.aff(fr(d, 2));
    }
    lien([nn.inp, kk.inp, aa.inp, dw.inp], update); update();
    caption(fig, 'Les bornes dL et dU sont lues dans les tables de Durbin-Watson, selon le nombre d’observations n, le nombre de variables explicatives k (hors constante) et le risque α. Faites varier la statistique observée pour voir dans quelle zone elle tombe ; plus n est grand, plus les zones d’incertitude se resserrent.');
  };

  /* ---- Quasi-multicolinéarité : dispersion des estimateurs ---- */
  F['multicolinearite'] = function (fig) {
    var n = 50, S2 = 400, seed = 31;
    var gr = grille(fig);
    var R = repere(gr, { w: 340, h: 340, x: [-1, 5], y: [-1, 5], xt: [-1, 0, 1, 2, 3, 4, 5], yt: [-1, 0, 1, 2, 3, 4, 5], xl: 'b̂₁', yl: 'b̂₂', label: 'Estimations de (b₁, b₂) sur des échantillons répétés' });
    var nuage = []; for (var i = 0; i < S2; i++) nuage.push(el('circle', { r: 2, fill: BLEU, 'fill-opacity': 0.35 }, R.g));
    el('circle', { cx: R.X(2), cy: R.Y(2), r: 5, fill: '#fff', stroke: ROUGE, 'stroke-width': 2.5 }, R.svg);
    var c = cotes(gr, '<div class="fi-petit">Écart-type empirique de b̂₁</div><div class="fi-grand" data-sd style="font-size:26px"></div><div class="fi-petit">Facteur d’inflation de la variance 1/(1 − r²)</div><div class="fi-grand" data-vif style="font-size:26px"></div>');
    var rr = curseur(c, 'Corrélation r entre X₁ et X₂', 0, 0.99, 0.5, 0.01), nouveau = bouton(c, 'Nouveaux échantillons →');
    function update() {
      var r = rr.v(), R2 = S.rng(seed), b1 = [];
      for (var s = 0; s < S2; s++) {
        var Xr = [], Y = [];
        for (var j = 0; j < n; j++) { var z1 = R2.normal(), z2 = r * z1 + Math.sqrt(1 - r * r) * R2.normal(); Xr.push([1, z1, z2]); Y.push(1 + 2 * z1 + 2 * z2 + 2 * R2.normal()); }
        var est = mco(Xr, Y).b; b1.push(est[1]);
        nuage[s].setAttribute('cx', R.X(Math.max(-1, Math.min(5, est[1])))); nuage[s].setAttribute('cy', R.Y(Math.max(-1, Math.min(5, est[2]))));
      }
      c.querySelector('[data-sd]').textContent = fr(Math.sqrt(varEmp(b1)), 2);
      c.querySelector('[data-vif]').textContent = fr(1 / (1 - r * r), 1);
      rr.aff(fr(r, 2));
    }
    lien([rr.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Chaque point est l’estimation (b̂₁, b̂₂) obtenue sur un échantillon de 50 observations ; le cercle rouge marque les vraies valeurs (2, 2). Quand la corrélation entre les régresseurs augmente, les estimations restent centrées sur les vraies valeurs mais s’étalent le long d’une droite de pente −1 : on estime bien b₁ + b₂, mal chacun des deux. La variance de b̂₁ est multipliée par 1/(1 − r²).');
  };

  /* ---- Géométrie des moindres carrés : projection de Y sur le plan engendré par 1 et X ---- */
  F['projection'] = function (fig) {
    var gr = grille(fig);
    var svg = el('svg', { viewBox: '0 0 480 340', class: 'fi-graphe', role: 'img', 'aria-label': 'Projection orthogonale de Y sur le plan engendré par 1 et X' }, gr);
    var c = cotes(gr, '<div class="fi-petit">Produits scalaires du vecteur des résidus</div><div style="font-size:16px;margin-top:4px">⟨û, 1⟩ = <strong data-p1></strong></div><div style="font-size:16px">⟨û, X⟩ = <strong data-p2></strong></div><div class="fi-petit" style="margin-top:10px">Coefficients estimés</div><div style="font-size:16px">â = <strong data-a></strong>, b̂ = <strong data-b></strong></div><div class="fi-petit" style="margin-top:10px">R² = ‖Ŷ − Ȳ1‖² / ‖Y − Ȳ1‖²</div><div style="font-size:16px"><strong data-r2></strong></div>');
    var y2 = curseur(c, 'Deuxième observation Y₂', -3, 6, 0, 0.1);
    var etat = { theta: -0.3, phi: 0.85 };
    var X = [1, 2, 3], g = el('g', {}, svg);
    var r3 = Math.sqrt(3), r2 = Math.sqrt(2), r6 = Math.sqrt(6);
    /* base orthonormée : e1 = 1/√3, e2 = (X − 2·1)/√2 (dans le plan), e3 = normale au plan */
    function coords(v) { return [(v[0] + v[1] + v[2]) / r3, (v[2] - v[0]) / r2, (v[0] - 2 * v[1] + v[2]) / r6]; }
    function sc(v, s) { return v.map(function (x) { return x * s; }); }
    function add(u, v) { return u.map(function (x, i) { return x + v[i]; }); }
    function dot(u, v) { return u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; }
    function dessine() {
      while (g.firstChild) g.removeChild(g.firstChild);
      var Y = [1, y2.v(), 4], un = [1, 1, 1];
      var r = mco([[1, X[0]], [1, X[1]], [1, X[2]]], Y), a = r.b[0], b = r.b[1];
      var Yh = add(sc(un, a), sc(X, b)), u = Y.map(function (v, i) { return v - Yh[i]; });
      var P0 = projection3d(etat.theta, etat.phi, 40, 236, 186);
      var P = function (v) { var q = coords(v); return P0([q[0] - 3.2, q[2], -(q[1] - 1.2)]); };
      var Pc = function (q) { return P0([q[0] - 3.2, q[2], -(q[1] - 1.2)]); };
      function fleche(a0, b0, col, larg, tir) {
        var p = P(a0), q = P(b0);
        el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': larg || 2.2, 'stroke-dasharray': tir || '' }, g);
        var ang = Math.atan2(q[1] - p[1], q[0] - p[0]), l = 9;
        if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 12) el('path', { d: 'M' + q[0] + ' ' + q[1] + 'L' + (q[0] - l * Math.cos(ang - 0.4)) + ' ' + (q[1] - l * Math.sin(ang - 0.4)) + 'L' + (q[0] - l * Math.cos(ang + 0.4)) + ' ' + (q[1] - l * Math.sin(ang + 0.4)) + 'Z', fill: col }, g);
        return q;
      }
      /* plan engendré par 1 et X */
      var co = [[-0.6, -1.4], [7.4, -1.4], [7.4, 3.6], [-0.6, 3.6]].map(function (q) { return Pc([q[0], q[1], 0]); });
      el('path', { d: pts2d(co) + 'Z', fill: 'rgba(36,72,199,.07)', stroke: 'rgba(36,72,199,.3)' }, g);
      var lp = Pc([7.2, 3.4, 0]); txt(g, lp[0], lp[1], 'Vect(1, X)', 'end', { fill: BLEU });
      var O = [0, 0, 0];
      var t1 = fleche(O, un, GRIS, 1.8); txt(g, t1[0] + 4, t1[1] + 16, '1', 'start', { fill: NOIR, 'font-size': 14 });
      var t2 = fleche(O, X, GRIS, 1.8); txt(g, t2[0] + 8, t2[1] + 4, 'X', 'start', { fill: NOIR, 'font-size': 14 });
      /* ombre de Y : de Y à Ŷ, perpendiculaire au plan */
      var t3 = fleche(O, Yh, BLEU, 2.6); txt(g, t3[0] - 4, t3[1] + 20, 'Ŷ', 'end', { fill: BLEU, 'font-size': 15 });
      fleche(Yh, Y, ROUGE, 2, '5 4');
      var t4 = fleche(O, Y, NOIR, 2.6); txt(g, t4[0] + 8, t4[1] - 6, 'Y', 'start', { fill: NOIR, 'font-size': 15 });
      var mi = P(add(Yh, sc(u, 0.5))); txt(g, mi[0] + 8, mi[1], 'û', 'start', { fill: ROUGE, 'font-size': 15 });
      /* angle droit entre û et le plan */
      var nu = Math.sqrt(dot(u, u)), nh = Math.sqrt(dot(Yh, Yh));
      if (nu > 0.15 && nh > 0.3) {
        var e1 = sc(u, 0.35 / nu), e2 = sc(Yh, -0.35 / nh);
        var q1 = P(add(Yh, e1)), q2 = P(add(add(Yh, e1), e2)), q3 = P(add(Yh, e2));
        el('path', { d: 'M' + q1[0] + ' ' + q1[1] + 'L' + q2[0] + ' ' + q2[1] + 'L' + q3[0] + ' ' + q3[1], fill: 'none', stroke: ROUGE, 'stroke-width': 1.2 }, g);
      }
      var my = (Y[0] + Y[1] + Y[2]) / 3, sct = 0, sce = 0;
      Y.forEach(function (v, i) { sct += (v - my) * (v - my); sce += (Yh[i] - my) * (Yh[i] - my); });
      var p1 = dot(u, un), p2 = dot(u, X);
      c.querySelector('[data-p1]').textContent = fr(Math.abs(p1) < 1e-9 ? 0 : p1, 3);
      c.querySelector('[data-p2]').textContent = fr(Math.abs(p2) < 1e-9 ? 0 : p2, 3);
      c.querySelector('[data-a]').textContent = fr(a, 2); c.querySelector('[data-b]').textContent = fr(b, 2);
      c.querySelector('[data-r2]').textContent = fr(sct ? sce / sct : 1, 3);
      y2.aff(fr(y2.v(), 1));
    }
    glisser(svg, etat, dessine);
    lien([y2.inp], dessine); dessine();
    caption(fig, 'Avec trois observations, les vecteurs 1 = (1, 1, 1), X = (1, 2, 3) et Y = (1, Y₂, 4) vivent dans un espace de dimension 3. Les MCO projettent orthogonalement Y sur le plan engendré par 1 et X : la projection est Ŷ = â1 + b̂X, et le vecteur des résidus û = Y − Ŷ est orthogonal au plan, donc à 1 et à X (ses produits scalaires avec eux sont nuls). Modifiez Y₂ et faites tourner la figure.');
  };

  /* =====================================================================
     Chapitre 6 : séries temporelles
     ===================================================================== */
  function graduations(lo, hi, n) {
    var pas = (hi - lo) / (n || 4), p10 = Math.pow(10, Math.floor(Math.log(pas) / Math.LN10)), r = pas / p10;
    pas = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * p10;
    var out = [];
    for (var v = Math.ceil(lo / pas) * pas; v <= hi + 1e-9; v += pas) out.push(Math.abs(v) < 1e-9 ? 0 : v);
    return out;
  }
  function bornes(vals, marge) {
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals), d = (hi - lo) || 1;
    return [lo - d * (marge || 0.08), hi + d * (marge || 0.08)];
  }
  function normales(seed, m) { var R = S.rng(seed), a = new Float64Array(m); for (var i = 0; i < m; i++) a[i] = R.normal(); return a; }
  /* autocorrélations théoriques d'un ARMA(2,1) par la représentation MA(∞), puis partielles (Durbin-Levinson) */
  function acfArma(f1, f2, th, H) {
    var J = 600, psi = [1, f1 + th];
    for (var j = 2; j < J; j++) psi.push(f1 * psi[j - 1] + f2 * psi[j - 2]);
    var g = [];
    for (var h = 0; h <= H; h++) { var s = 0; for (j = 0; j + h < J; j++) s += psi[j] * psi[j + h]; g.push(s); }
    return g.map(function (v) { return v / g[0]; });
  }
  function pacf(r, H) {
    var out = [], phi = [];
    for (var k = 1; k <= H; k++) {
      var num = r[k], den = 1;
      for (var j = 1; j < k; j++) { num -= phi[j - 1] * r[k - j]; den -= phi[j - 1] * r[j]; }
      var a = Math.abs(den) < 1e-12 ? 0 : num / den, nv = [];
      for (j = 1; j < k; j++) nv.push(phi[j - 1] - a * phi[k - j - 1]);
      nv.push(a); phi = nv; out.push(a);
    }
    return out;
  }
  function acfEmp(x, H) {
    var m = moyenne(x), g0 = 0, out = [1];
    x.forEach(function (v) { g0 += (v - m) * (v - m); });
    for (var h = 1; h <= H; h++) { var s = 0; for (var t = h; t < x.length; t++) s += (x[t] - m) * (x[t - h] - m); out.push(g0 > 0 ? s / g0 : 1); }
    return out;
  }
  function choixListe(c, label, options) {
    var l = document.createElement('label');
    l.innerHTML = label + (document.documentElement.lang === 'en' ? ' ' : ' ') + '<select>' + options.map(function (o, i) { return '<option value="' + i + '">' + o + '</option>'; }).join('') + '</select>';
    c.appendChild(l);
    return l.querySelector('select');
  }
  function histogramme(svg, X, Y, vals, a, b, larg, couleur) {
    var nb = Math.round((b - a) / larg), cpt = new Array(nb).fill(0);
    vals.forEach(function (v) { var k = Math.floor((Math.min(Math.max(v, a), b - 1e-9) - a) / larg); cpt[k]++; });
    var g = el('g', {}, svg);
    cpt.forEach(function (n, k) {
      var dens = n / vals.length / larg;
      el('rect', { x: X(a + k * larg) + 0.5, y: Y(dens), width: Math.max(0, X(a + (k + 1) * larg) - X(a + k * larg) - 1), height: Math.max(0, Y(0) - Y(dens)), fill: couleur, 'fill-opacity': 0.55 }, g);
    });
    return g;
  }
  function densiteNormale(X, Y, a, b) {
    var pts = [];
    for (var v = a; v <= b + 1e-9; v += (b - a) / 200) pts.push([v, Math.exp(-v * v / 2) / Math.sqrt(2 * Math.PI)]);
    return chemin(pts, X, Y);
  }

  /* ---- Autocorrélogrammes simple et partiel d'un ARMA ---- */
  F['acf-pacf'] = function (fig) {
    var seed = 4, n = 200, H = 12;
    var gr = grille(fig);
    var svg = el('svg', { viewBox: '0 0 480 430', class: 'fi-graphe', role: 'img', 'aria-label': 'Trajectoire simulée et autocorrélogrammes simple et partiel' }, gr);
    var c = cotes(gr, '<div class="fi-petit">Processus</div><div class="fi-grand" data-type style="font-size:26px"></div><div class="fi-petit" data-stat style="margin-top:6px"></div>');
    var f1 = curseur(c, 'Coefficient φ₁', -1.5, 1.5, 0.7, 0.05), f2 = curseur(c, 'Coefficient φ₂', -0.9, 0.9, 0, 0.05), th = curseur(c, 'Coefficient θ', -0.9, 0.9, 0, 0.05);
    var nouveau = bouton(c, 'Nouvelle trajectoire →');
    var g = el('g', {}, svg);
    function panneau(x0, x1, y0, y1, titre) {
      var X = function (h) { return x0 + (h - 0.5) / H * (x1 - x0); }, Y = function (v) { return (y0 + y1) / 2 - v * (y1 - y0) / 2; };
      return { X: X, Y: Y, x0: x0, x1: x1, y0: y0, y1: y1, titre: titre };
    }
    var PA = panneau(44, 250, 200, 400, 'autocorrélation ρ(h)'), PP = panneau(274, 470, 200, 400, 'autocorrélation partielle r(h)');
    function update() {
      vider(g);
      var a = f1.v(), b = f2.v(), t = th.v();
      var stat = a + b < 1 && b - a < 1 && Math.abs(b) < 1, inv = Math.abs(t) < 1;
      var type = (b !== 0 ? 'AR(2)' : (a !== 0 ? 'AR(1)' : '')) ;
      if (t !== 0) type = b !== 0 ? 'ARMA(2,1)' : (a !== 0 ? 'ARMA(1,1)' : 'MA(1)');
      if (!type) type = 'bruit blanc';
      c.querySelector('[data-type]').textContent = type;
      c.querySelector('[data-stat]').textContent = stat ? (b !== 0 && a * a + 4 * b < 0 ? 'Stationnaire, racines complexes : cycles amortis' : 'Stationnaire') : 'Non stationnaire : hors du triangle φ₁ + φ₂ < 1, φ₂ − φ₁ < 1, |φ₂| < 1';
      f1.aff(fr(a, 2)); f2.aff(fr(b, 2)); th.aff(fr(t, 2));
      /* trajectoire */
      var e = normales(seed, n + 100), x = [], x1 = 0, x2 = 0;
      for (var k = 0; k < n + 100; k++) {
        var v = a * x1 + b * x2 + e[k] + t * (k ? e[k - 1] : 0);
        if (!isFinite(v) || Math.abs(v) > 1e6) v = Math.sign(v || 1) * 1e6;
        x2 = x1; x1 = v; if (k >= 100) x.push(v);
      }
      var bo = bornes(x), Xs = function (k) { return 44 + k / (n - 1) * 426; }, Ys = function (v) { return 150 - (v - bo[0]) / (bo[1] - bo[0]) * 136; };
      el('line', { x1: 44, x2: 470, y1: 150, y2: 150, stroke: '#c9ccd4' }, g);
      txt(g, 44, 10, 'Trajectoire simulée (' + n + ' dates)', 'start');
      el('path', { d: chemin(x.map(function (v, k) { return [k, v]; }), Xs, Ys), fill: 'none', stroke: BLEU, 'stroke-width': 1.3 }, g);
      /* corrélogrammes */
      var rt = stat ? acfArma(a, b, t, H) : null, pt = rt ? pacf(rt, H) : null, re = acfEmp(x, H), pe = pacf(re, H), bande = 1.96 / Math.sqrt(n);
      [[PA, rt ? rt.slice(1) : null, re.slice(1)], [PP, pt, pe]].forEach(function (q) {
        var P = q[0];
        el('line', { x1: P.x0, x2: P.x1, y1: P.Y(0), y2: P.Y(0), stroke: '#c9ccd4' }, g);
        [-1, -0.5, 0.5, 1].forEach(function (v) { el('line', { x1: P.x0, x2: P.x1, y1: P.Y(v), y2: P.Y(v), stroke: '#f0f1f4' }, g); });
        if (P === PA) [-1, 0, 1].forEach(function (v) { txt(g, P.x0 - 6, P.Y(v) + 4, fr(v, 1), 'end'); });
        el('rect', { x: P.x0, y: P.Y(bande), width: P.x1 - P.x0, height: P.Y(-bande) - P.Y(bande), fill: 'rgba(36,72,199,.07)' }, g);
        txt(g, P.x0, P.y0 - 8, P.titre, 'start');
        for (var h = 1; h <= H; h++) {
          var w = (P.x1 - P.x0) / H;
          el('rect', { x: P.X(h) - w * 0.32, y: P.Y(Math.max(0, q[2][h - 1])), width: w * 0.28, height: Math.abs(P.Y(q[2][h - 1]) - P.Y(0)), fill: GRIS, 'fill-opacity': 0.55 }, g);
          if (q[1]) el('rect', { x: P.X(h) + w * 0.02, y: P.Y(Math.max(0, q[1][h - 1])), width: w * 0.3, height: Math.abs(P.Y(q[1][h - 1]) - P.Y(0)), fill: BLEU }, g);
          if (h % 3 === 0) txt(g, P.X(h), P.y1 + 16, h);
        }
      });
    }
    lien([f1.inp, f2.inp, th.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Processus Xₜ = φ₁Xₜ₋₁ + φ₂Xₜ₋₂ + vₜ + θvₜ₋₁. En bleu, les autocorrélations théoriques ; en gris, celles estimées sur la trajectoire simulée ; la bande est ±1,96/√n. Pour un MA(1) (φ₁ = φ₂ = 0), l’autocorrélation s’annule après un retard et l’autocorrélation partielle décroît ; pour un AR(1) ou un AR(2) (θ = 0), c’est l’inverse. Les estimations s’écartent des valeurs théoriques d’une trajectoire à l’autre.');
  };

  /* ---- Prévision d'un AR(1) : retour à la moyenne ou marche aléatoire ---- */
  F['prevision-ar'] = function (fig) {
    var seed = 12, n = 80, Hm = 40;
    var gr = grille(fig), zone = document.createElement('div');
    zone.style.flex = '1 1 340px'; zone.style.maxWidth = '480px'; gr.appendChild(zone);
    var c = cotes(gr, '<div class="fi-petit">Demi-largeur de l’intervalle à 95 % à l’horizon 40</div><div class="fi-grand" data-l></div><div class="fi-petit">Horizon 1 : <span data-l1></span></div><div class="fi-petit">Limite quand h → ∞ : <span data-linf></span></div>');
    var phi = curseur(c, 'Coefficient φ', 0, 1, 0.8, 0.05), nouveau = bouton(c, 'Nouvelle trajectoire →');
    function update() {
      var p = phi.v(), e = normales(seed, n + 200), x = [], v = 0;
      for (var k = 0; k < n + 200; k++) { v = p * v + e[k]; if (k >= 200) x.push(v); }
      if (p === 1) { x = []; v = 0; for (k = 200; k < n + 200; k++) { v += e[k]; x.push(v); } }
      var xT = x[n - 1], fc = [], lar = [];
      for (var h = 0; h <= Hm; h++) {
        fc.push(Math.pow(p, h) * xT);
        lar.push(1.96 * Math.sqrt(p === 1 ? h : (1 - Math.pow(p, 2 * h)) / (1 - p * p)));
      }
      var bo = bornes(x.concat(fc.map(function (f, h) { return f + lar[h]; }), fc.map(function (f, h) { return f - lar[h]; })));
      vider(zone);
      var R = repere(zone, { x: [0, n + Hm], y: bo, xt: [0, 20, 40, 60, 80, 100, 120], yt: graduations(bo[0], bo[1]), xf: function (v) { return v; }, xl: 'date', label: 'Trajectoire, prévisions et intervalle de prévision à 95 %' });
      R.svg.style.width = '100%';
      var haut = fc.map(function (f, h) { return [n - 1 + h, f + lar[h]]; }), bas = fc.map(function (f, h) { return [n - 1 + h, f - lar[h]]; }).reverse();
      el('path', { d: chemin(haut.concat(bas), R.X, R.Y) + 'Z', fill: 'rgba(217,142,4,.16)' }, R.g);
      el('line', { x1: R.X(0), x2: R.X(n + Hm), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4', 'stroke-dasharray': '4 4' }, R.g);
      el('path', { d: chemin(x.map(function (v, k) { return [k, v]; }), R.X, R.Y), fill: 'none', stroke: BLEU, 'stroke-width': 1.6 }, R.g);
      el('path', { d: chemin(fc.map(function (f, h) { return [n - 1 + h, f]; }), R.X, R.Y), fill: 'none', stroke: ORANGE, 'stroke-width': 2.2 }, R.g);
      c.querySelector('[data-l]').textContent = fr(lar[Hm], 2);
      c.querySelector('[data-l1]').textContent = fr(lar[1], 2);
      c.querySelector('[data-linf]').textContent = p === 1 ? 'aucune, la largeur croît comme √h' : fr(1.96 / Math.sqrt(1 - p * p), 2);
      phi.aff(fr(p, 2));
    }
    lien([phi.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Processus Xₜ = φXₜ₋₁ + vₜ de moyenne nulle, avec σ = 1, observé jusqu’à la date 80, puis prévu sur 40 périodes. Pour φ < 1, la prévision revient vers la moyenne et l’intervalle se stabilise à ±1,96σ/√(1 − φ²). Pour φ = 1, marche aléatoire, la prévision reste égale à la dernière observation et l’intervalle s’élargit sans limite.');
  };

  /* ---- Régression fallacieuse entre marches aléatoires indépendantes ---- */
  F['regression-fallacieuse'] = function (fig) {
    var seed = 31, M = 400;
    var gr = grille(fig), zone = document.createElement('div');
    zone.style.flex = '1 1 340px'; zone.style.maxWidth = '480px'; gr.appendChild(zone);
    var c = cotes(gr, '<div class="fi-petit">Proportion de rejets de b = 0 au niveau 5 %</div><div class="fi-grand" data-rej></div><div class="fi-petit">R² médian : <span data-r2></span></div>');
    var nn = curseur(c, 'Nombre d’observations n', 20, 400, 100, 10);
    var mode = choixListe(c, 'Variables', ['en niveau (marches aléatoires)', 'en différences (bruits blancs)']);
    var nouveau = bouton(c, 'Nouveaux tirages →');
    function update() {
      var n = nn.v(), diff = mode.value === '1', R = S.rng(seed), ts = [], r2 = [];
      for (var m = 0; m < M; m++) {
        var x = 0, y = 0, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
        for (var t = 0; t < n; t++) {
          var ex = R.normal(), ey = R.normal();
          if (diff) { x = ex; y = ey; } else { x += ex; y += ey; }
          sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y;
        }
        var cxx = sxx - sx * sx / n, cyy = syy - sy * sy / n, cxy = sxy - sx * sy / n, b = cxy / cxx;
        var s2 = Math.max(cyy - b * cxy, 1e-12) / (n - 2);
        ts.push(b / Math.sqrt(s2 / cxx)); r2.push(cxy * cxy / (cxx * cyy));
      }
      vider(zone);
      var R2 = repere(zone, { x: [-12, 12], y: [0, 0.45], xt: [-12, -8, -4, 0, 4, 8, 12], yt: [0, 0.1, 0.2, 0.3, 0.4], xf: function (v) { return fr(v, 0); }, xl: 'statistique t de la pente', label: 'Distribution de la statistique t sur 400 régressions' });
      R2.svg.style.width = '100%';
      histogramme(R2.g, R2.X, R2.Y, ts, -12, 12, 0.5, BLEU);
      el('path', { d: densiteNormale(R2.X, R2.Y, -12, 12), fill: 'none', stroke: ROUGE, 'stroke-width': 2 }, R2.g);
      [-1.96, 1.96].forEach(function (v) { el('line', { x1: R2.X(v), x2: R2.X(v), y1: R2.Y(0), y2: R2.Y(0.45), stroke: ROUGE, 'stroke-dasharray': '4 4' }, R2.g); });
      var rej = ts.filter(function (v) { return Math.abs(v) > 1.96; }).length / M;
      r2.sort(function (u, v) { return u - v; });
      c.querySelector('[data-rej]').textContent = fr(100 * rej, 0) + ' %';
      c.querySelector('[data-rej]').style.color = rej > 0.1 ? ROUGE : VERT;
      c.querySelector('[data-r2]').textContent = fr(r2[M / 2], 3);
      nn.aff(n);
    }
    lien([nn.inp, mode], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'On régresse 400 fois Y sur X, deux séries indépendantes simulées, et l’on trace la distribution de la statistique t de la pente, comparée à la loi normale (en rouge). En niveau, les deux séries sont des marches aléatoires : la statistique est très dispersée, et l’on rejette à tort b = 0 dans la majorité des cas, d’autant plus souvent que n est grand. En différences, les séries sont des bruits blancs et le test retrouve son niveau de 5 %.');
  };

  /* ---- Distribution de Dickey-Fuller ---- */
  F['dickey-fuller'] = function (fig) {
    var seed = 77, M = 1000, n = 100, E = normales(seed, M * n);
    var gr = grille(fig), zone = document.createElement('div');
    zone.style.flex = '1 1 340px'; zone.style.maxWidth = '480px'; gr.appendChild(zone);
    var c = cotes(gr, '<div class="fi-petit">Rejets avec la valeur critique de Dickey-Fuller</div><div class="fi-grand" data-df></div><div class="fi-petit">Rejets avec le quantile de la loi normale (−1,645) : <span data-n></span></div><div class="fi-petit">Valeur critique de Dickey-Fuller à 5 % : <span data-cv></span></div>');
    var spec = choixListe(c, 'Régression', ['sans constante', 'avec constante', 'avec constante et tendance']);
    spec.value = '1';
    var rho = curseur(c, 'Vraie valeur de ρ', 0.8, 1, 1, 0.01), nouveau = bouton(c, 'Nouveaux tirages →');
    var CV = [-1.94, -2.86, -3.41];
    function tstat(x, sp) {
      /* régression de ΔXₜ sur (1, t) éventuels et Xₜ₋₁ ; statistique t du coefficient de Xₜ₋₁ */
      var k = sp + 1, A = [], bvec = [], i, j, T = x.length - 1, rows = [];
      for (var t = 1; t <= T; t++) { var r = []; if (sp >= 1) r.push(1); if (sp === 2) r.push(t); r.push(x[t - 1]); rows.push([r, x[t] - x[t - 1]]); }
      for (i = 0; i < k; i++) { A.push(new Array(k).fill(0)); bvec.push(0); }
      rows.forEach(function (q) { for (i = 0; i < k; i++) { bvec[i] += q[0][i] * q[1]; for (j = 0; j < k; j++) A[i][j] += q[0][i] * q[0][j]; } });
      var inv = inverse(A), beta = inv.map(function (l) { return l.reduce(function (s, v, j) { return s + v * bvec[j]; }, 0); }), scr = 0;
      rows.forEach(function (q) { var f = 0; for (i = 0; i < k; i++) f += beta[i] * q[0][i]; scr += (q[1] - f) * (q[1] - f); });
      return beta[k - 1] / Math.sqrt(scr / (T - k) * inv[k - 1][k - 1]);
    }
    function inverse(A) {
      var k = A.length, M2 = A.map(function (l, i) { return l.concat(A.map(function (_, j) { return i === j ? 1 : 0; })); });
      for (var i = 0; i < k; i++) {
        var p = i; for (var r = i + 1; r < k; r++) if (Math.abs(M2[r][i]) > Math.abs(M2[p][i])) p = r;
        var tmp = M2[i]; M2[i] = M2[p]; M2[p] = tmp;
        var d = M2[i][i]; for (var j = 0; j < 2 * k; j++) M2[i][j] /= d;
        for (r = 0; r < k; r++) if (r !== i) { var f = M2[r][i]; for (j = 0; j < 2 * k; j++) M2[r][j] -= f * M2[i][j]; }
      }
      return M2.map(function (l) { return l.slice(k); });
    }
    function update() {
      var sp = Number(spec.value), r = rho.v(), ts = [];
      for (var m = 0; m < M; m++) {
        var x = [0];
        for (var t = 1; t < n; t++) x.push(r * x[t - 1] + E[m * n + t]);
        ts.push(tstat(x, sp));
      }
      vider(zone);
      var R = repere(zone, { x: [-6, 4], y: [0, 0.6], xt: [-6, -4, -2, 0, 2, 4], yt: [0, 0.2, 0.4, 0.6], xf: function (v) { return fr(v, 0); }, xl: 'statistique t du coefficient γ', label: 'Distribution de la statistique de Dickey-Fuller' });
      R.svg.style.width = '100%';
      histogramme(R.g, R.X, R.Y, ts, -6, 4, 0.25, BLEU);
      el('path', { d: densiteNormale(R.X, R.Y, -6, 4), fill: 'none', stroke: ROUGE, 'stroke-width': 2 }, R.g);
      el('line', { x1: R.X(CV[sp]), x2: R.X(CV[sp]), y1: R.Y(0), y2: R.Y(0.6), stroke: BLEU, 'stroke-width': 2 }, R.g);
      el('line', { x1: R.X(-1.645), x2: R.X(-1.645), y1: R.Y(0), y2: R.Y(0.6), stroke: ROUGE, 'stroke-dasharray': '4 4' }, R.g);
      var a = ts.filter(function (v) { return v < CV[sp]; }).length / M, b = ts.filter(function (v) { return v < -1.645; }).length / M;
      c.querySelector('[data-df]').textContent = fr(100 * a, 1) + ' %';
      c.querySelector('[data-n]').textContent = fr(100 * b, 1) + ' %';
      c.querySelector('[data-cv]').textContent = fr(CV[sp], 2);
      rho.aff(fr(r, 2));
    }
    lien([rho.inp, spec], update); nouveau.addEventListener('click', function () { seed = graine(); E = normales(seed, M * n); update(); }); update();
    caption(fig, 'Mille séries de 100 observations sont simulées selon Xₜ = ρXₜ₋₁ + vₜ, et l’on calcule pour chacune la statistique du test de Dickey-Fuller. Pour ρ = 1, hypothèse nulle, la distribution (en bleu) est décalée vers la gauche par rapport à la loi normale (en rouge) : la valeur critique de Dickey-Fuller (trait bleu) rejette dans 5 % des cas, le quantile de la loi normale (trait rouge) bien plus souvent. Pour ρ < 1, la proportion de rejets mesure la puissance du test, faible tant que ρ reste proche de 1.');
  };

  /* ---- Volatilité d'un GARCH(1,1) ---- */
  F['garch'] = function (fig) {
    var seed = 21, n = 750;
    var gr = grille(fig), zone = document.createElement('div');
    zone.style.flex = '1 1 340px'; zone.style.maxWidth = '480px'; gr.appendChild(zone);
    var c = cotes(gr, '<div class="fi-petit">Persistance α + β</div><div class="fi-grand" data-p></div><div class="fi-petit">Demi-vie d’un choc de volatilité : <span data-hl></span></div><div class="fi-petit">Kurtosis des rendements : <span data-k></span></div><div class="fi-petit">Autocorrélation d’ordre 1 des rendements : <span data-r1></span></div><div class="fi-petit">Autocorrélation d’ordre 1 de leurs carrés : <span data-r2></span></div>');
    var al = curseur(c, 'Coefficient α', 0, 0.3, 0.08, 0.01), be = curseur(c, 'Coefficient β', 0, 0.97, 0.9, 0.01), nouveau = bouton(c, 'Nouvelle trajectoire →');
    function update() {
      var a = al.v(), b = be.v();
      if (a + b > 0.995) { b = Math.floor((0.995 - a) * 100 + 1e-9) / 100; be.inp.value = b; }
      var w = 1 - a - b, eta = normales(seed, n + 200), eps = [], sig = [], s2 = 1, e = 0;
      for (var t = 0; t < n + 200; t++) {
        s2 = w + a * e * e + b * s2; e = Math.sqrt(s2) * eta[t];
        if (t >= 200) { eps.push(e); sig.push(Math.sqrt(s2)); }
      }
      var lim = Math.max(4, Math.min(12, Math.ceil(Math.max.apply(null, eps.map(Math.abs)))));
      vider(zone);
      var R = repere(zone, { x: [0, n], y: [-lim, lim], xt: [0, 250, 500, 750], yt: graduations(-lim, lim), xf: function (v) { return v; }, xl: 'jour', label: 'Rendements simulés et bande de ±2 écarts-types conditionnels' });
      R.svg.style.width = '100%';
      var haut = sig.map(function (s, t) { return [t, 2 * s]; }), bas = sig.map(function (s, t) { return [t, -2 * s]; }).reverse();
      el('path', { d: chemin(haut.concat(bas), R.X, R.Y) + 'Z', fill: 'rgba(217,142,4,.18)' }, R.g);
      el('path', { d: chemin(eps.map(function (v, t) { return [t, v]; }), R.X, R.Y), fill: 'none', stroke: BLEU, 'stroke-width': 0.9 }, R.g);
      var m2 = moyenne(eps.map(function (v) { return v * v; })), m4 = moyenne(eps.map(function (v) { return v * v * v * v; }));
      var r1 = acfEmp(eps, 1)[1], r2 = acfEmp(eps.map(function (v) { return v * v; }), 1)[1];
      c.querySelector('[data-p]').textContent = fr(a + b, 2);
      c.querySelector('[data-hl]').textContent = a + b > 0 && a + b < 1 ? fr(Math.log(0.5) / Math.log(a + b), 1) + ' j' : '—';
      c.querySelector('[data-k]').textContent = fr(m4 / (m2 * m2), 2);
      c.querySelector('[data-r1]').textContent = fr(r1, 2);
      c.querySelector('[data-r2]').textContent = fr(r2, 2);
      al.aff(fr(a, 2)); be.aff(fr(b, 2));
    }
    lien([al.inp, be.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Rendements vₜ = σₜηₜ avec σₜ² = ω + αvₜ₋₁² + βσₜ₋₁², la constante ω = 1 − α − β fixant la variance non conditionnelle à 1. La bande orange est ±2σₜ. Avec α = 0, la volatilité est constante et l’on retrouve un bruit blanc gaussien, de kurtosis proche de 3. Avec α > 0, les fortes variations se regroupent, les carrés des rendements deviennent autocorrélés alors que les rendements ne le sont pas, et le kurtosis dépasse 3. Plus α + β est proche de 1, plus les épisodes de turbulence durent.');
  };

  /* ---- Chapitre 6 : figures complémentaires ---- */
  function phiN(x) { var t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989422804014327 * Math.exp(-x * x / 2);
    var q = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x >= 0 ? 1 - q : q; }
  function chi2Sup(x, k) { /* P(χ²(k) > x), approximation de Wilson et Hilferty */
    var z = (Math.pow(x / k, 1 / 3) - (1 - 2 / (9 * k))) / Math.sqrt(2 / (9 * k)); return 1 - phiN(z); }
  function zone(gr) { var z = document.createElement('div'); z.style.flex = '1 1 340px'; z.style.maxWidth = '480px'; gr.appendChild(z); return z; }
  function barres(g, P, vals, couleur, decal, larg) {
    vals.forEach(function (v, k) {
      var x = P.X(k + 1), w = (P.X(2) - P.X(1)) * (larg || 0.6);
      el('rect', { x: x - w / 2 + (decal || 0), y: P.Y(Math.max(0, v)), width: w, height: Math.abs(P.Y(v) - P.Y(0)), fill: couleur }, g);
    });
  }

  /* ---- Stationnarité : vue d'ensemble de nombreuses trajectoires ---- */
  F['stationnarite'] = function (fig) {
    var seed = 41, M = 400, MV = 40, n = 200;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Écart-type entre 400 trajectoires</div><div class="fi-petit" style="margin-top:4px">à la date 20</div><div class="fi-grand" data-a style="font-size:26px"></div><div class="fi-petit">à la date 200</div><div class="fi-grand" data-b style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var proc = choixListe(c, 'Processus', ['bruit blanc', 'AR(1)', 'tendance déterministe', 'marche aléatoire', 'marche aléatoire avec dérive']);
    proc.value = '1';
    var phi = curseur(c, 'Coefficient φ de l’AR(1)', 0, 0.95, 0.8, 0.05), nouveau = bouton(c, 'Nouvelles trajectoires →');
    function update() {
      var k = Number(proc.value), p = phi.v(), E = normales(seed, M * (n + 1)), traj = [];
      for (var m = 0; m < M; m++) {
        var x = [], v = 0, u = E[m * (n + 1)] / Math.sqrt(1 - 0.25);
        if (k === 1) v = E[m * (n + 1)] / Math.sqrt(1 - p * p);
        for (var t = 1; t <= n; t++) {
          var e = E[m * (n + 1) + t];
          if (k === 0) v = e;
          else if (k === 1) v = p * v + e;
          else if (k === 2) { u = 0.5 * u + e; v = 0.04 * t + u; }
          else if (k === 3) v = v + e;
          else v = 0.15 + v + e;
          x.push(v);
        }
        traj.push(x);
      }
      var moy = [], et = [];
      for (t = 0; t < n; t++) {
        var col = traj.map(function (x) { return x[t]; }), mm = moyenne(col);
        moy.push(mm); et.push(Math.sqrt(varEmp(col)));
      }
      var lo = Math.min.apply(null, moy.map(function (mm, t) { return mm - 2.6 * et[t]; })), hi = Math.max.apply(null, moy.map(function (mm, t) { return mm + 2.6 * et[t]; }));
      vider(z);
      var R = repere(z, { x: [0, n], y: [lo, hi], xt: [0, 50, 100, 150, 200], yt: graduations(lo, hi), xf: function (v) { return v; }, xl: 'date t', label: 'Quarante trajectoires d’un même processus' });
      R.svg.style.width = '100%';
      traj.slice(0, MV).forEach(function (x) { el('path', { d: chemin(x.map(function (v, t) { return [t + 1, v]; }), R.X, R.Y), fill: 'none', stroke: BLEU, 'stroke-opacity': 0.18, 'stroke-width': 1 }, R.g); });
      el('path', { d: chemin(moy.map(function (v, t) { return [t + 1, v]; }), R.X, R.Y), fill: 'none', stroke: NOIR, 'stroke-width': 2 }, R.g);
      [-2, 2].forEach(function (s) { el('path', { d: chemin(moy.map(function (v, t) { return [t + 1, v + s * et[t]]; }), R.X, R.Y), fill: 'none', stroke: ORANGE, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, R.g); });
      c.querySelector('[data-a]').textContent = fr(et[19], 2);
      c.querySelector('[data-b]').textContent = fr(et[199], 2);
      c.querySelector('[data-st]').textContent = k <= 1 ? 'Stationnaire : moyenne et dispersion ne dépendent pas de la date.' : (k === 2 ? 'Non stationnaire : la moyenne dépend de la date, la dispersion reste stable.' : 'Non stationnaire : la dispersion croît comme la racine carrée de t.');
      phi.aff(fr(p, 2));
    }
    lien([proc, phi.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Quarante trajectoires indépendantes du même processus, sa moyenne (en noir) et la bande de plus ou moins deux écarts-types (en orange), calculées sur 400 trajectoires. Pour un processus stationnaire, la bande garde la même position et la même largeur à toutes les dates ; pour une tendance déterministe, elle monte avec la date ; pour une marche aléatoire, elle s’élargit sans cesse.');
  };

  /* ---- Représentation de Wold : réponse à un choc ---- */
  F['reponse-choc'] = function (fig) {
    var H = 30;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Effet du choc après 5 périodes, ψ₅</div><div class="fi-grand" data-p5></div><div class="fi-petit">Somme des ψⱼ² (variance du processus pour σ² = 1) : <span data-s></span></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var f1 = curseur(c, 'Coefficient φ₁', -1.5, 1.8, 0.9, 0.05), f2 = curseur(c, 'Coefficient φ₂', -0.95, 0.5, -0.3, 0.05);
    function update() {
      var a = f1.v(), b = f2.v(), psi = [1, a];
      for (var j = 2; j <= H; j++) psi.push(a * psi[j - 1] + b * psi[j - 2]);
      var stat = a + b < 1 && b - a < 1 && Math.abs(b) < 1;
      var lim = Math.max(1.2, Math.min(4, Math.max.apply(null, psi.map(Math.abs)) * 1.1));
      vider(z);
      var R = repere(z, { x: [-0.8, H + 0.8], y: [-lim, lim], xt: [0, 5, 10, 15, 20, 25, 30], yt: graduations(-lim, lim), xf: function (v) { return v; }, xl: 'périodes j après le choc', label: 'Coefficients ψⱼ de la représentation moyenne mobile infinie' });
      R.svg.style.width = '100%';
      el('line', { x1: R.X(-0.8), x2: R.X(H + 0.8), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4' }, R.g);
      psi.forEach(function (v, j) {
        var w = (R.X(1) - R.X(0)) * 0.6, vv = Math.max(-lim, Math.min(lim, v));
        el('rect', { x: R.X(j) - w / 2, y: R.Y(Math.max(0, vv)), width: w, height: Math.abs(R.Y(vv) - R.Y(0)), fill: stat ? BLEU : ROUGE }, R.g);
      });
      var s = psi.reduce(function (x, v) { return x + v * v; }, 0);
      c.querySelector('[data-p5]').textContent = fr(psi[5], 3);
      c.querySelector('[data-s]').textContent = stat ? fr(s, 3) : 'non bornée';
      c.querySelector('[data-st]').textContent = stat ? (a * a + 4 * b < 0 ? 'Stationnaire, racines complexes : la réponse oscille en s’amortissant.' : 'Stationnaire : la réponse s’amortit.') : 'Non stationnaire : l’effet du choc ne s’éteint pas.';
      f1.aff(fr(a, 2)); f2.aff(fr(b, 2));
    }
    lien([f1.inp, f2.inp], update); update();
    caption(fig, 'Processus Xₜ = φ₁Xₜ₋₁ + φ₂Xₜ₋₂ + vₜ. Le coefficient ψⱼ de sa représentation Xₜ = Σ ψⱼ vₜ₋ⱼ mesure l’effet, après j périodes, d’un choc unitaire. Il vérifie la même récurrence que le processus : ψⱼ = φ₁ψⱼ₋₁ + φ₂ψⱼ₋₂, avec ψ₀ = 1 et ψ₁ = φ₁. Quand le processus est stationnaire, les ψⱼ décroissent et leur somme des carrés est finie : c’est la condition de la représentation de Wold.');
  };

  /* ---- Bandes de Bartlett et test de Ljung-Box ---- */
  F['bandes-bartlett'] = function (fig) {
    var seed = 14, H = 20;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Autocorrélations hors de la bande</div><div class="fi-grand" data-k></div><div class="fi-petit">Statistique de Ljung-Box Q(20) : <span data-q></span></div><div class="fi-petit">p-value : <span data-p></span></div>');
    var nn = curseur(c, 'Nombre d’observations n', 50, 500, 150, 10);
    var serie = choixListe(c, 'Série', ['bruit blanc', 'AR(1) de coefficient 0,3']);
    var nouveau = bouton(c, 'Nouveau tirage →');
    function update() {
      var n = nn.v(), E = normales(seed, n + 50), x = [], v = 0, a = serie.value === '1' ? 0.3 : 0;
      for (var t = 0; t < n + 50; t++) { v = a * v + E[t]; if (t >= 50) x.push(v); }
      var r = acfEmp(x, H).slice(1), b = 1.96 / Math.sqrt(n);
      var Q = n * (n + 2) * r.reduce(function (s, v, h) { return s + v * v / (n - h - 1); }, 0), p = chi2Sup(Q, H);
      vider(z);
      var R = repere(z, { x: [0.3, H + 0.7], y: [-0.4, 0.5], xt: [1, 5, 10, 15, 20], yt: [-0.4, -0.2, 0, 0.2, 0.4], xf: function (v) { return v; }, xl: 'retard h', label: 'Autocorrélations empiriques et bande à 95 %' });
      R.svg.style.width = '100%';
      el('rect', { x: R.X(0.3), y: R.Y(b), width: R.X(H + 0.7) - R.X(0.3), height: R.Y(-b) - R.Y(b), fill: 'rgba(36,72,199,.08)' }, R.g);
      el('line', { x1: R.X(0.3), x2: R.X(H + 0.7), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4' }, R.g);
      var hors = 0;
      r.forEach(function (v, h) {
        var out = Math.abs(v) > b; if (out) hors++;
        var w = (R.X(2) - R.X(1)) * 0.55;
        el('rect', { x: R.X(h + 1) - w / 2, y: R.Y(Math.max(0, v)), width: w, height: Math.abs(R.Y(v) - R.Y(0)), fill: out ? ROUGE : BLEU }, R.g);
      });
      c.querySelector('[data-k]').textContent = hors + ' / ' + H;
      c.querySelector('[data-q]').textContent = fr(Q, 2);
      c.querySelector('[data-p]').textContent = fr(p, 3);
      nn.aff(n);
    }
    lien([nn.inp, serie], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Autocorrélations empiriques des 20 premiers retards et bande ±1,96/√n. Pour un bruit blanc, chaque barre sort de la bande avec une probabilité d’environ 5 % : sur vingt retards, une barre rouge est attendue de temps en temps sans que la série ait de mémoire. Le test de Ljung-Box évite ce piège en testant globalement les vingt autocorrélations. Avec un AR(1) de coefficient 0,3, l’autocorrélation d’ordre 1 sort nettement de la bande et le test rejette dès que n est assez grand.');
  };

  /* ---- MA(1) : autocorrélation d'ordre 1 et inversibilité ---- */
  F['ma1-inversibilite'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Autocorrélation d’ordre 1, ρ(1)</div><div class="fi-grand" data-r></div><div class="fi-petit">Même autocorrélation pour θ′ = 1/θ = <span data-i></span></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var th = curseur(c, 'Coefficient θ', -3, 3, 0.5, 0.05);
    var R = repere(z, { x: [-3, 3], y: [-0.6, 0.6], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [-0.5, -0.25, 0, 0.25, 0.5], xf: function (v) { return fr(v, 0); }, xl: 'θ', label: 'Autocorrélation d’ordre 1 d’un MA(1) en fonction de θ' });
    R.svg.style.width = '100%';
    el('rect', { x: R.X(-1), y: R.Y(0.6), width: R.X(1) - R.X(-1), height: R.Y(-0.6) - R.Y(0.6), fill: 'rgba(31,122,77,.08)' }, R.g);
    var pts = []; for (var v = -3; v <= 3.0001; v += 0.02) pts.push([v, v / (1 + v * v)]);
    el('path', { d: chemin(pts, R.X, R.Y), fill: 'none', stroke: BLEU, 'stroke-width': 2.2 }, R.g);
    [-0.5, 0.5].forEach(function (y) { el('line', { x1: R.X(-3), x2: R.X(3), y1: R.Y(y), y2: R.Y(y), stroke: GRIS, 'stroke-dasharray': '4 4' }, R.g); });
    var ligne = el('line', { stroke: ORANGE, 'stroke-dasharray': '4 4', 'stroke-width': 1.5 }, R.g), p1 = el('circle', { r: 6, fill: BLEU }, R.svg), p2 = el('circle', { r: 6, fill: '#fff', stroke: ORANGE, 'stroke-width': 2.5 }, R.svg);
    txt(R.svg, R.X(0), R.Y(0.6) + 14, 'zone inversible |θ| < 1', 'middle', { fill: VERT });
    function update() {
      var t = th.v(), r = t / (1 + t * t);
      p1.setAttribute('cx', R.X(t)); p1.setAttribute('cy', R.Y(r));
      var ok = Math.abs(t) > 1e-9;
      p2.style.display = ok && Math.abs(1 / t) <= 3 ? '' : 'none';
      if (ok) { p2.setAttribute('cx', R.X(1 / t)); p2.setAttribute('cy', R.Y(r)); ligne.setAttribute('x1', R.X(t)); ligne.setAttribute('x2', R.X(Math.max(-3, Math.min(3, 1 / t)))); ligne.setAttribute('y1', R.Y(r)); ligne.setAttribute('y2', R.Y(r)); }
      c.querySelector('[data-r]').textContent = fr(r, 3);
      c.querySelector('[data-i]').textContent = ok ? fr(1 / t, 3) : '—';
      c.querySelector('[data-st]').textContent = Math.abs(t) < 1 ? 'Représentation inversible : le choc vₜ se reconstitue à partir du passé de la série.' : (Math.abs(t) === 1 ? 'Racine unitaire du polynôme Θ : représentation non inversible.' : 'Représentation non inversible : on lui préfère celle de paramètre 1/θ.');
      th.aff(fr(t, 2));
    }
    lien([th.inp], update); update();
    caption(fig, 'Pour un MA(1), Xₜ = vₜ + θvₜ₋₁, l’autocorrélation d’ordre 1 vaut θ/(1 + θ²) et ne dépasse jamais 1/2 en valeur absolue (pointillés gris). Les paramètres θ et 1/θ (point orange) donnent la même autocorrélation : les données ne permettent pas de les distinguer, et l’on retient par convention la représentation inversible, |θ| < 1 (zone verte).');
  };

  /* ---- AR(2) : triangle de stationnarité et autocorrélations ---- */
  F['triangle-ar2'] = function (fig) {
    var H = 20;
    var gr = grille(fig);
    var svg = el('svg', { viewBox: '0 0 480 450', class: 'fi-graphe', role: 'img', 'aria-label': 'Triangle de stationnarité et autocorrélations d’un AR(2)' }, gr);
    var c = cotes(gr, '<div class="fi-petit">Régime</div><div class="fi-grand" data-reg style="font-size:22px;line-height:30px"></div><div class="fi-petit" data-det style="margin-top:6px"></div>');
    var f1 = curseur(c, 'Coefficient φ₁', -2, 2, 1, 0.05), f2 = curseur(c, 'Coefficient φ₂', -1, 1, -0.5, 0.05);
    var X = function (a) { return 50 + (a + 2.2) / 4.4 * 410; }, Y = function (b) { return 230 - (b + 1.2) / 2.4 * 210; };
    el('path', { d: 'M' + X(-2) + ' ' + Y(-1) + 'L' + X(2) + ' ' + Y(-1) + 'L' + X(0) + ' ' + Y(1) + 'Z', fill: 'rgba(36,72,199,.07)', stroke: BLEU, 'stroke-width': 1.5 }, svg);
    var para = []; for (var a = -2; a <= 2.0001; a += 0.05) para.push([a, -a * a / 4]);
    el('path', { d: chemin(para, X, Y), fill: 'none', stroke: ORANGE, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, svg);
    el('line', { x1: X(-2.2), x2: X(2.2), y1: Y(0), y2: Y(0), stroke: '#e3e5ea' }, svg); el('line', { x1: X(0), x2: X(0), y1: Y(-1.2), y2: Y(1.2), stroke: '#e3e5ea' }, svg);
    txt(svg, X(2.2), Y(0) - 6, 'φ₁', 'end'); txt(svg, X(0) + 6, Y(1.2) + 12, 'φ₂', 'start');
    txt(svg, X(0), Y(-0.62), 'racines complexes', 'middle', { fill: ORANGE }); txt(svg, X(0), Y(0.3), 'racines réelles', 'middle', { fill: BLEU });
    var pt = el('circle', { r: 7, fill: ROUGE, stroke: '#fff', 'stroke-width': 2 }, svg);
    var g = el('g', {}, svg);
    var P = { X: function (h) { return 50 + (h - 0.5) / H * 410; }, Y: function (v) { return 345 - v * 85; } };
    svg.addEventListener('click', function (e) {
      var r = svg.getBoundingClientRect(), sx = (e.clientX - r.left) * 480 / r.width, sy = (e.clientY - r.top) * 450 / r.height;
      if (sy > 240) return;
      f1.inp.value = Math.round(((sx - 50) / 410 * 4.4 - 2.2) * 20) / 20; f2.inp.value = Math.round(((230 - sy) / 210 * 2.4 - 1.2) * 20) / 20; update();
    });
    svg.style.cursor = 'crosshair';
    function update() {
      var a = f1.v(), b = f2.v(), stat = a + b < 1 && b - a < 1 && Math.abs(b) < 1, cplx = a * a + 4 * b < 0;
      pt.setAttribute('cx', X(a)); pt.setAttribute('cy', Y(b));
      vider(g);
      el('line', { x1: 50, x2: 460, y1: P.Y(0), y2: P.Y(0), stroke: '#c9ccd4' }, g);
      txt(g, 50, 262, 'autocorrélation ρ(h)', 'start');
      [1, 5, 10, 15, 20].forEach(function (h) { txt(g, P.X(h), 446, h); });
      var reg, det;
      if (stat) {
        var r = acfArma(a, b, 0, H).slice(1);
        r.forEach(function (v, k) { var w = 410 / H * 0.55; el('rect', { x: P.X(k + 1) - w / 2, y: P.Y(Math.max(0, v)), width: w, height: Math.abs(P.Y(v) - P.Y(0)), fill: BLEU }, g); });
        if (cplx) {
          var per = 2 * Math.PI / Math.acos(a / (2 * Math.sqrt(-b)));
          reg = 'Stationnaire, cycles amortis'; det = 'Pseudo-période : ' + fr(per, 1) + ' périodes ; amortissement √(−φ₂) = ' + fr(Math.sqrt(-b), 2) + ' par période.';
        } else { reg = 'Stationnaire, décroissance exponentielle'; det = 'ρ(1) = φ₁/(1 − φ₂) = ' + fr(a / (1 - b), 3) + '.'; }
      } else { reg = 'Non stationnaire'; det = 'Le point est hors du triangle φ₁ + φ₂ < 1, φ₂ − φ₁ < 1, |φ₂| < 1.'; txt(g, 255, 350, 'pas d’autocorrélation définie', 'middle', { fill: ROUGE }); }
      c.querySelector('[data-reg]').textContent = reg; c.querySelector('[data-det]').textContent = det;
      f1.aff(fr(a, 2)); f2.aff(fr(b, 2));
    }
    lien([f1.inp, f2.inp], update); update();
    caption(fig, 'En haut, le plan des coefficients (φ₁, φ₂) : le processus AR(2) est stationnaire à l’intérieur du triangle, et ses racines sont complexes sous la parabole φ₁² + 4φ₂ = 0. Cliquez dans le plan ou utilisez les curseurs. En bas, les autocorrélations correspondantes : décroissance exponentielle au-dessus de la parabole, sinusoïde amortie au-dessous.');
  };

  /* ---- VAR(1) : fonctions de réponse orthogonalisées ---- */
  F['irf-var'] = function (fig) {
    var H = 15;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Réponse de x₁ après 1 période</div><div class="fi-grand" data-r1></div><div class="fi-petit">Plus grand module des valeurs propres : <span data-vp></span></div>');
    var a12 = curseur(c, 'Effet de x₂ sur x₁ (a₁₂)', -0.6, 0.6, 0.3, 0.05), a21 = curseur(c, 'Effet de x₁ sur x₂ (a₂₁)', -0.6, 0.6, 0, 0.05), rho = curseur(c, 'Corrélation des chocs', -0.8, 0.8, 0.4, 0.05);
    var choc = choixListe(c, 'Choc sur', ['x₁', 'x₂']), ordre = choixListe(c, 'Ordre de Cholesky', ['x₁ puis x₂', 'x₂ puis x₁']);
    function update() {
      var A = [[0.5, a12.v()], [a21.v(), 0.6]], r = rho.v(), k = Number(choc.value);
      var Pm = ordre.value === '0' ? [[1, 0], [r, Math.sqrt(1 - r * r)]] : [[Math.sqrt(1 - r * r), r], [0, 1]];
      var v = [Pm[0][k], Pm[1][k]], rep = [];
      for (var h = 0; h <= H; h++) { rep.push(v.slice()); v = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]]; }
      var tr = A[0][0] + A[1][1], det = A[0][0] * A[1][1] - A[0][1] * A[1][0], disc = tr * tr - 4 * det;
      var mod = disc >= 0 ? Math.max(Math.abs((tr + Math.sqrt(disc)) / 2), Math.abs((tr - Math.sqrt(disc)) / 2)) : Math.sqrt(det);
      vider(z);
      var R = repere(z, { x: [0, H], y: [-0.6, 1.2], xt: [0, 5, 10, 15], yt: [-0.5, 0, 0.5, 1], xf: function (v) { return v; }, xl: 'horizon h', label: 'Réponses de x₁ et de x₂ à un choc orthogonalisé' });
      R.svg.style.width = '100%';
      el('line', { x1: R.X(0), x2: R.X(H), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4' }, R.g);
      el('path', { d: chemin(rep.map(function (v, h) { return [h, v[0]]; }), R.X, R.Y), fill: 'none', stroke: BLEU, 'stroke-width': 2.5 }, R.g);
      el('path', { d: chemin(rep.map(function (v, h) { return [h, v[1]]; }), R.X, R.Y), fill: 'none', stroke: ORANGE, 'stroke-width': 2.5 }, R.g);
      txt(R.svg, R.X(H) - 4, R.Y(1.2) + 14, 'x₁', 'end', { fill: BLEU, 'font-size': 14 }); txt(R.svg, R.X(H) - 4, R.Y(1.2) + 30, 'x₂', 'end', { fill: ORANGE, 'font-size': 14 });
      c.querySelector('[data-r1]').textContent = fr(rep[1][0], 3);
      c.querySelector('[data-vp]').textContent = fr(mod, 3) + (mod < 1 ? ' (stationnaire)' : ' (non stationnaire)');
      a12.aff(fr(a12.v(), 2)); a21.aff(fr(a21.v(), 2)); rho.aff(fr(r, 2));
    }
    lien([a12.inp, a21.inp, rho.inp, choc, ordre], update); update();
    caption(fig, 'VAR(1) à deux variables, avec a₁₁ = 0,5 et a₂₂ = 0,6. Les courbes donnent la réponse de x₁ (bleu) et de x₂ (orange) à un choc orthogonalisé d’un écart-type. Quand les chocs sont corrélés, la réponse à la date 0 dépend de l’ordre de Cholesky : la variable placée en premier peut affecter l’autre instantanément, pas l’inverse. Avec a₂₁ = 0, x₁ ne cause pas x₂ au sens de Granger : un choc sur x₁ n’atteint x₂ qu’à travers la corrélation instantanée des chocs.');
  };

  /* ---- Cointégration et force de rappel ---- */
  F['cointegration'] = function (fig) {
    var seed = 6, n = 200, beta = 1;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Test d’Engle et Granger sur l’écart</div><div class="fi-grand" data-t></div><div class="fi-petit">Valeur critique à 5 % : −3,34</div><div class="fi-petit" data-v style="margin-top:6px"></div><div class="fi-petit">Demi-vie d’un écart : <span data-hl></span></div>');
    var lam = curseur(c, 'Force de rappel λ', -0.6, 0, -0.2, 0.01), nouveau = bouton(c, 'Nouvelles séries →');
    function update() {
      var l = lam.v(), E = normales(seed, 2 * n), x = [0], zz = [0], y = [0];
      for (var t = 1; t < n; t++) { x.push(x[t - 1] + E[t]); zz.push((1 + l) * zz[t - 1] + 0.7 * E[n + t]); y.push(2 + beta * x[t] + zz[t]); }
      /* régression statique de y sur x, puis test de Dickey-Fuller augmenté (sans constante, un retard) sur les résidus */
      var m = mco(x.map(function (v) { return [1, v]; }), y), u = y.map(function (v, t) { return v - m.b[0] - m.b[1] * x[t]; });
      var s11 = 0, s12 = 0, s22 = 0, r1 = 0, r2 = 0, k, du = [];
      for (t = 2; t < n; t++) { var a = u[t - 1], b = u[t - 1] - u[t - 2], d = u[t] - u[t - 1]; s11 += a * a; s12 += a * b; s22 += b * b; r1 += a * d; r2 += b * d; du.push([a, b, d]); }
      var det = s11 * s22 - s12 * s12, g = (s22 * r1 - s12 * r2) / det, dl = (s11 * r2 - s12 * r1) / det, scr = 0;
      du.forEach(function (q) { var e = q[2] - g * q[0] - dl * q[1]; scr += e * e; });
      var tg = g / Math.sqrt(scr / (du.length - 2) * s22 / det);
      vider(z);
      var bo = bornes(x.concat(y));
      var R = repere(z, { x: [0, n], y: bo, xt: [0, 50, 100, 150, 200], yt: graduations(bo[0], bo[1]), xf: function (v) { return v; }, label: 'Deux séries intégrées et leur écart', h: 260 });
      R.svg.style.width = '100%';
      el('path', { d: chemin(x.map(function (v, t) { return [t, v]; }), R.X, R.Y), fill: 'none', stroke: BLEU, 'stroke-width': 1.6 }, R.g);
      el('path', { d: chemin(y.map(function (v, t) { return [t, v]; }), R.X, R.Y), fill: 'none', stroke: ORANGE, 'stroke-width': 1.6 }, R.g);
      txt(R.svg, R.ml + 4, 24, 'xₜ', 'start', { fill: BLEU, 'font-size': 14 }); txt(R.svg, R.ml + 26, 24, 'yₜ', 'start', { fill: ORANGE, 'font-size': 14 });
      var bz = bornes(u);
      var R2 = repere(z, { x: [0, n], y: bz, xt: [0, 50, 100, 150, 200], yt: graduations(bz[0], bz[1], 3), xf: function (v) { return v; }, xl: 'date t', label: 'Écart à la relation de long terme', h: 170 });
      R2.svg.style.width = '100%';
      el('line', { x1: R2.X(0), x2: R2.X(n), y1: R2.Y(0), y2: R2.Y(0), stroke: '#c9ccd4' }, R2.g);
      el('path', { d: chemin(u.map(function (v, t) { return [t, v]; }), R2.X, R2.Y), fill: 'none', stroke: VERT, 'stroke-width': 1.4 }, R2.g);
      txt(R2.svg, R2.ml + 4, 24, 'écart ẑₜ', 'start', { fill: VERT, 'font-size': 13 });
      c.querySelector('[data-t]').textContent = fr(tg, 2);
      c.querySelector('[data-t]').style.color = tg < -3.34 ? VERT : ROUGE;
      c.querySelector('[data-v]').textContent = tg < -3.34 ? 'On rejette l’absence de cointégration au niveau de 5 %.' : 'On ne rejette pas l’absence de cointégration au niveau de 5 %.';
      c.querySelector('[data-hl]').textContent = l < 0 ? fr(Math.log(0.5) / Math.log(1 + l), 1) + ' périodes' : 'infinie';
      lam.aff(fr(l, 2));
    }
    lien([lam.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'La série x est une marche aléatoire ; y suit 2 + x, à un écart près, qui se résorbe au taux λ à chaque période. En haut, les deux séries, toutes deux intégrées d’ordre 1 ; en bas, l’écart estimé à leur relation de long terme. Avec λ < 0, l’écart est stationnaire : les séries sont cointégrées, et le test d’Engle et Granger le détecte d’autant mieux que la force de rappel est forte. Avec λ = 0, l’écart devient une marche aléatoire : les séries dérivent l’une par rapport à l’autre.');
  };

  /* ---- ARCH(1) : queues épaisses ---- */
  F['arch-queues'] = function (fig) {
    var seed = 33, n = 5000;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Kurtosis</div><div class="fi-petit" style="margin-top:4px">théorique</div><div class="fi-grand" data-kt style="font-size:26px"></div><div class="fi-petit">empirique (5 000 tirages) : <span data-ke></span></div><div class="fi-petit">Rendements au-delà de 3 écarts-types : <span data-q></span> (loi normale : 0,27 %)</div>');
    var al = curseur(c, 'Coefficient α', 0, 0.8, 0.4, 0.02), nouveau = bouton(c, 'Nouveau tirage →');
    function update() {
      var a = al.v(), w = 1 - a, E = normales(seed, n + 100), e = 0, x = [];
      for (var t = 0; t < n + 100; t++) { e = Math.sqrt(w + a * e * e) * E[t]; if (t >= 100) x.push(e); }
      var m2 = moyenne(x.map(function (v) { return v * v; })), m4 = moyenne(x.map(function (v) { return v * v * v * v; })), sd = Math.sqrt(m2);
      var zst = x.map(function (v) { return v / sd; }), q = zst.filter(function (v) { return Math.abs(v) > 3; }).length / n;
      vider(z);
      var R = repere(z, { x: [-5, 5], y: [0, 0.75], xt: [-4, -2, 0, 2, 4], yt: [0, 0.25, 0.5, 0.75], xf: function (v) { return fr(v, 0); }, xl: 'rendement centré réduit', label: 'Histogramme des rendements et densité de la loi normale' });
      R.svg.style.width = '100%';
      histogramme(R.g, R.X, R.Y, zst, -5, 5, 0.25, BLEU);
      el('path', { d: densiteNormale(R.X, R.Y, -5, 5), fill: 'none', stroke: ROUGE, 'stroke-width': 2 }, R.g);
      c.querySelector('[data-kt]').textContent = 3 * a * a < 1 ? fr(3 * (1 - a * a) / (1 - 3 * a * a), 2) : 'infini';
      c.querySelector('[data-ke]').textContent = fr(m4 / (m2 * m2), 2);
      c.querySelector('[data-q]').textContent = fr(100 * q, 2) + ' %';
      al.aff(fr(a, 2));
    }
    lien([al.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); }); update();
    caption(fig, 'Rendements vₜ = σₜηₜ d’un ARCH(1), avec σₜ² = (1 − α) + αvₜ₋₁² et ηₜ gaussien, ramenés à une variance égale à 1 et comparés à la loi normale (en rouge). Quand α augmente, la distribution devient plus pointue au centre et ses queues s’épaississent : les grandes variations sont bien plus fréquentes que ne le prévoit la loi normale. Au-delà de α = 1/√3 ≈ 0,58, le moment d’ordre 4 n’existe plus et le kurtosis empirique varie fortement d’un tirage à l’autre.');
  };

  /* ---- Stationnarité en moyenne et en variance : quatre formes de séries ---- */
  F['formes-series'] = function (fig) {
    var n = 200, seed = 21, L = 10;
    var gr = grille(fig);
    gr.style.alignItems = 'flex-start';
    gr.style.gap = '12px 32px';
    var cas = ['Stationnaire en moyenne et en variance', 'Non stationnaire en moyenne', 'Non stationnaire en variance', 'Non stationnaire en moyenne et en variance'];
    var zones = cas.map(function (t) {
      var z = zone(gr);
      z.style.flex = '1 1 300px';
      var h = document.createElement('div');
      h.className = 'fi-petit';
      h.style.fontWeight = '600';
      h.textContent = t;
      z.appendChild(h);
      var d = document.createElement('div');
      z.appendChild(d);
      return d;
    });
    var bas = document.createElement('div');
    fig.appendChild(bas);
    var nouveau = bouton(bas, 'Nouveau tirage →');
    function locales(x) {
      var m = [], s = [];
      for (var t = 0; t < x.length; t++) {
        var a = Math.max(0, t - L), b = Math.min(x.length - 1, t + L), w = x.slice(a, b + 1);
        var mm = moyenne(w);
        m.push(mm);
        s.push(Math.sqrt(w.reduce(function (acc, v) { return acc + (v - mm) * (v - mm); }, 0) / w.length));
      }
      return { m: m, s: s };
    }
    function update() {
      var E = normales(seed, 4 * n), S4 = [[], [], [], []], u = [0, 0, 0, 0];
      for (var t = 0; t < n; t++) {
        for (var k = 0; k < 4; k++) u[k] = 0.5 * u[k] + E[k * n + t];
        S4[0].push(10 + u[0]);
        S4[1].push(4 + 0.06 * t + u[1]);
        S4[2].push(10 + (0.15 + 0.022 * t) * u[2]);
        S4[3].push(5 * Math.exp(0.011 * t) * (1 + 0.1 * u[3]));
      }
      S4.forEach(function (x, k) {
        var d = zones[k], loc = locales(x);
        while (d.firstChild) d.removeChild(d.firstChild);
        var bas_ = loc.m.map(function (v, t) { return v - 2 * loc.s[t]; }), haut = loc.m.map(function (v, t) { return v + 2 * loc.s[t]; });
        var lo = Math.min(Math.min.apply(null, x), Math.min.apply(null, bas_)), hi = Math.max(Math.max.apply(null, x), Math.max.apply(null, haut));
        var marge = (hi - lo) * 0.06;
        lo -= marge; hi += marge;
        var R = repere(d, { x: [0, n - 1], y: [lo, hi], xt: [0, 50, 100, 150], yt: graduations(lo, hi, 3), xf: function (v) { return v; }, yf: function (v) { return fr(v, 0); }, xl: 'date t', label: cas[k], w: 480, h: 220 });
        R.svg.style.width = '100%';
        el('path', { d: chemin(x.map(function (v, t) { return [t, v]; }), R.X, R.Y), fill: 'none', stroke: BLEU, 'stroke-width': 1.2 }, R.g);
        el('path', { d: chemin(loc.m.map(function (v, t) { return [t, v]; }), R.X, R.Y), fill: 'none', stroke: NOIR, 'stroke-width': 2 }, R.g);
        [bas_, haut].forEach(function (y) { el('path', { d: chemin(y.map(function (v, t) { return [t, v]; }), R.X, R.Y), fill: 'none', stroke: ORANGE, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, R.g); });
      });
    }
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'Quatre séries simulées, avec leur moyenne locale (en noir, calculée sur les 21 dates qui entourent chaque date) et une enveloppe de plus ou moins deux écarts-types locaux (en orange). Une série stationnaire oscille autour d’une moyenne fixe, dans une bande de largeur constante, comme le tracé régulier d’un électrocardiogramme. Une tendance rend la série non stationnaire en moyenne : la bande monte sans s’élargir, et la différence première la stationnarise. Une dispersion qui croît donne à la série la forme d’un entonnoir : la moyenne est stable, mais la série n’est pas stationnaire en variance. Une croissance exponentielle cumule les deux défauts : la différence logarithmique, qui transforme la série en taux de croissance, la stationnarise en variance et en moyenne.');
  };

  /* ---- Algorithme des k-means pas à pas ---- */
  F['kmeans'] = function (fig) {
    var COUL = ['#8A1E2C', '#2F6690', '#1f7a4d', '#d98e04', '#7b3fb5', '#0e8a8a'];
    var G = [[2, 2.6], [2.6, 7.6], [7.2, 2.2], [7.6, 7.2]], P = [], E = normales(5, 240);
    for (var i = 0; i < 120; i++) { var g0 = G[i % 4]; P.push([g0[0] + 0.85 * E[2 * i], g0[1] + 0.85 * E[2 * i + 1]]); }
    var n = P.length, gx = moyenne(P.map(function (p) { return p[0]; })), gy = moyenne(P.map(function (p) { return p[1]; })), IT = 0;
    P.forEach(function (p) { IT += (p[0] - gx) * (p[0] - gx) + (p[1] - gy) * (p[1] - gy); });
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Affectations réalisées</div><div class="fi-grand" data-it></div><div class="fi-petit">Part de l’inertie intra-classes : <span data-iw></span></div><div class="fi-petit" data-st style="margin-top:6px"></div><div class="fi-petit" data-h style="margin-top:6px"></div>');
    var kk = curseur(c, 'Nombre de classes k', 2, 6, 4);
    var bPas = bouton(c, 'Étape suivante →'), bFin = bouton(c, 'Jusqu’à la convergence →'), bInit = bouton(c, 'Nouvelle initialisation →');
    [bPas, bFin, bInit].forEach(function (b) { b.style.display = 'block'; b.style.marginTop = '10px'; });
    var m, lab, phase, it, conv, traces, hist = [], etat;
    function initialiser() {
      var k = kk.v(), pris = [];
      while (pris.length < k) { var j = Math.floor(Math.random() * n); if (pris.indexOf(j) < 0) pris.push(j); }
      m = pris.map(function (j) { return P[j].slice(); });
      traces = m.map(function (p) { return [p.slice()]; });
      lab = null; phase = 'A'; it = 0; conv = false;
      etat = 'Initialisation : ' + k + ' individus tirés au hasard servent de centres de départ.';
    }
    function partInertie() {
      if (!lab) return null;
      var k = m.length, sx = new Array(k).fill(0), sy = new Array(k).fill(0), nb = new Array(k).fill(0), w = 0;
      P.forEach(function (p, i) { sx[lab[i]] += p[0]; sy[lab[i]] += p[1]; nb[lab[i]]++; });
      P.forEach(function (p, i) { var j = lab[i], bx = sx[j] / nb[j], by = sy[j] / nb[j]; w += (p[0] - bx) * (p[0] - bx) + (p[1] - by) * (p[1] - by); });
      return w / IT;
    }
    function etape() {
      if (conv) return;
      if (phase === 'A') {
        var nouv = P.map(function (p, i) {
          var best = lab ? lab[i] : 0, db = Infinity;
          if (lab) { var a = m[lab[i]]; db = (p[0] - a[0]) * (p[0] - a[0]) + (p[1] - a[1]) * (p[1] - a[1]); }
          m.forEach(function (a, j) { var d = (p[0] - a[0]) * (p[0] - a[0]) + (p[1] - a[1]) * (p[1] - a[1]); if (d < db) { db = d; best = j; } });
          return best;
        });
        var change = !lab || nouv.some(function (v, i) { return v !== lab[i]; });
        if (!change) {
          conv = true;
          etat = 'Convergence : plus aucun individu ne change de classe. La partition obtenue dépend des centres de départ.';
          hist.push(partInertie());
          return;
        }
        lab = nouv; it++; phase = 'M';
        etat = 'Affectation : chaque individu rejoint la classe du centre le plus proche.';
      } else {
        m = m.map(function (a, j) {
          var sx = 0, sy = 0, nb = 0;
          P.forEach(function (p, i) { if (lab[i] === j) { sx += p[0]; sy += p[1]; nb++; } });
          return nb ? [sx / nb, sy / nb] : a;
        });
        m.forEach(function (a, j) { traces[j].push(a.slice()); });
        phase = 'A';
        etat = 'Mise à jour : chaque centre est remplacé par le barycentre de sa classe.';
      }
    }
    function dessiner() {
      vider(z);
      var R = repere(z, { x: [-1, 11], y: [-1, 11], xt: [0, 2, 4, 6, 8, 10], yt: [0, 2, 4, 6, 8, 10], xf: function (v) { return v; }, yf: function (v) { return v; }, label: 'Nuage des individus, classes et centres', h: 420 });
      R.svg.style.width = '100%';
      P.forEach(function (p, i) { el('circle', { cx: R.X(p[0]), cy: R.Y(p[1]), r: 4.5, fill: lab ? COUL[lab[i]] : GRIS, 'fill-opacity': 0.75 }, R.g); });
      traces.forEach(function (tr, j) { if (tr.length > 1) el('path', { d: chemin(tr, R.X, R.Y), fill: 'none', stroke: COUL[j], 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, R.g); });
      m.forEach(function (a, j) {
        var x = R.X(a[0]), y = R.Y(a[1]), s = 9;
        el('path', { d: 'M' + x + ' ' + (y - s) + 'L' + (x + s) + ' ' + y + 'L' + x + ' ' + (y + s) + 'L' + (x - s) + ' ' + y + 'Z', fill: COUL[j], stroke: NOIR, 'stroke-width': 2 }, R.g);
      });
      c.querySelector('[data-it]').textContent = it;
      var q = partInertie();
      c.querySelector('[data-iw]').textContent = q === null ? '—' : fr(100 * q, 1) + ' %';
      c.querySelector('[data-st]').textContent = etat;
      c.querySelector('[data-h]').textContent = hist.length ? 'Parts obtenues à la convergence lors des initialisations successives : ' + hist.slice(-6).map(function (v) { return fr(100 * v, 1) + ' %'; }).join(' ; ') : '';
      kk.aff(m.length);
    }
    bPas.addEventListener('click', function () { etape(); dessiner(); });
    bFin.addEventListener('click', function () { var g = 0; while (!conv && g++ < 200) etape(); dessiner(); });
    bInit.addEventListener('click', function () { initialiser(); dessiner(); });
    lien([kk.inp], function () { if (kk.v() !== m.length) { hist = []; initialiser(); dessiner(); } });
    initialiser(); dessiner();
    caption(fig, 'Cent vingt individus répartis en quatre groupes. Chaque étape alterne l’affectation de chaque individu au centre le plus proche et le déplacement de chaque centre au barycentre de sa classe ; les pointillés retracent le chemin des centres. L’inertie intra-classes diminue à chaque étape, et l’algorithme s’arrête quand plus aucun individu ne change de classe. En relançant plusieurs initialisations, on constate que la partition finale en dépend : certaines s’arrêtent sur un minimum local, où deux groupes sont réunis dans une même classe tandis qu’un autre est coupé en deux.');
  };

  /* ---- Compromis biais-variance : ajustement polynomial et erreurs d'entraînement et de test ---- */
  F['biais-variance'] = function (fig) {
    var nA = 30, nT = 300, sig = 0.3, dmax = 12, seed = 11;
    function g(x) { return Math.sin(2 * Math.PI * x); }
    function legendre(x, d) { var P = [1, x]; for (var k = 1; k < d; k++) P.push(((2 * k + 1) * x * P[k] - k * P[k - 1]) / (k + 1)); return P.slice(0, d + 1); }
    function resoudre(A, b) {
      var n = b.length, M = A.map(function (r, i) { return r.concat([b[i]]); });
      for (var c = 0; c < n; c++) {
        var p = c; for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
        var t = M[c]; M[c] = M[p]; M[p] = t;
        for (r = c + 1; r < n; r++) { var f = M[r][c] / M[c][c]; for (var k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
      }
      var x = new Array(n).fill(0);
      for (var i = n - 1; i >= 0; i--) { var s = M[i][n]; for (var j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
      return x;
    }
    function ajuster(xs, ys, d) {
      var B = xs.map(function (x) { return legendre(2 * x - 1, d); }), A = [], b = [];
      for (var i = 0; i <= d; i++) { A.push([]); b.push(0); for (var j = 0; j <= d; j++) A[i].push(0); }
      B.forEach(function (r, k) { for (var i = 0; i <= d; i++) { b[i] += r[i] * ys[k]; for (var j = 0; j <= d; j++) A[i][j] += r[i] * r[j]; } });
      for (i = 0; i <= d; i++) A[i][i] += 1e-10;
      var c = resoudre(A, b);
      return function (x) { var r = legendre(2 * x - 1, d), s = 0; for (var i = 0; i <= d; i++) s += c[i] * r[i]; return s; };
    }
    var gr = grille(fig), z = zone(gr), c = cotes(gr, '<div class="fi-petit">Erreur quadratique moyenne</div><div class="fi-petit" style="margin-top:4px">sur le jeu d’entraînement</div><div class="fi-grand" data-a style="font-size:26px"></div><div class="fi-petit">sur le jeu de test</div><div class="fi-grand" data-t style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var dg = curseur(c, 'Degré du polynôme (complexité)', 1, dmax, 3, 1);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    var z2 = document.createElement('div'); z2.style.flex = '1 1 100%'; gr.appendChild(z2);
    var xa, ya, xt, yt, errA, errT;
    function tirer() {
      var E = normales(seed, nA + nT), U = S.rng(seed + 1);
      xa = []; ya = []; xt = []; yt = [];
      for (var i = 0; i < nA; i++) { var x = U.u(); xa.push(x); ya.push(g(x) + sig * E[i]); }
      for (i = 0; i < nT; i++) { x = U.u(); xt.push(x); yt.push(g(x) + sig * E[nA + i]); }
      errA = []; errT = [];
      for (var d = 1; d <= dmax; d++) {
        var f = ajuster(xa, ya, d), sa = 0, st = 0;
        xa.forEach(function (x, k) { sa += Math.pow(ya[k] - f(x), 2); });
        xt.forEach(function (x, k) { st += Math.pow(yt[k] - f(x), 2); });
        errA.push(sa / nA); errT.push(st / nT);
      }
    }
    function update() {
      var d = dg.v(); dg.aff(d);
      vider(z); vider(z2);
      var R = repere(z, { x: [0, 1], y: [-2, 2], xt: [0, 0.25, 0.5, 0.75, 1], yt: [-2, -1, 0, 1, 2], xf: function (v) { return fr(v, 2); }, yf: function (v) { return fr(v, 0); }, xl: 'x', label: 'Données d’entraînement, vraie fonction et polynôme ajusté' });
      R.svg.style.width = '100%';
      var pts = []; for (var k = 0; k <= 200; k++) pts.push([k / 200, g(k / 200)]);
      el('path', { d: chemin(pts, R.X, R.Y), fill: 'none', stroke: GRIS, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, R.g);
      var f = ajuster(xa, ya, d), q = [];
      for (k = 0; k <= 400; k++) { var y = f(k / 400); q.push([k / 400, Math.max(-2.2, Math.min(2.2, y))]); }
      el('path', { d: chemin(q, R.X, R.Y), fill: 'none', stroke: ORANGE, 'stroke-width': 2.5 }, R.g);
      xa.forEach(function (x, i) { el('circle', { cx: R.X(x), cy: R.Y(ya[i]), r: 4, fill: BLEU }, R.g); });
      var hi = Math.min(1.2, Math.max.apply(null, errT) * 1.1);
      var R2 = repere(z2, { x: [0.5, dmax + 0.5], y: [0, hi], xt: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], yt: graduations(0, hi, 4), xf: function (v) { return v; }, yf: function (v) { return fr(v, 2); }, xl: 'degré du polynôme', label: 'Erreur d’entraînement et erreur de test selon la complexité', h: 260, w: 900 });
      R2.svg.style.width = '100%';
      el('line', { x1: R2.X(d), x2: R2.X(d), y1: R2.Y(0), y2: R2.Y(hi), stroke: GRIS, 'stroke-dasharray': '4 4' }, R2.g);
      el('line', { x1: R2.X(0.5), x2: R2.X(dmax + 0.5), y1: R2.Y(sig * sig), y2: R2.Y(sig * sig), stroke: GRIS, 'stroke-width': 1 }, R2.g);
      [[errA, BLEU], [errT, ROUGE]].forEach(function (s) {
        var pts2 = s[0].map(function (v, k) { return [k + 1, Math.min(v, hi)]; });
        el('path', { d: chemin(pts2, R2.X, R2.Y), fill: 'none', stroke: s[1], 'stroke-width': 2.5 }, R2.g);
        pts2.forEach(function (p) { el('circle', { cx: R2.X(p[0]), cy: R2.Y(p[1]), r: 3.5, fill: s[1] }, R2.g); });
      });
      txt(R2.g, R2.X(dmax + 0.3), R2.Y(Math.min(errA[dmax - 1], hi)) - 8, 'entraînement', 'end', { fill: BLEU, 'font-size': 13 });
      txt(R2.g, R2.X(dmax + 0.3), R2.Y(Math.min(errT[dmax - 1], hi)) - 8, 'test', 'end', { fill: ROUGE, 'font-size': 13 });
      c.querySelector('[data-a]').textContent = fr(errA[d - 1], 3);
      c.querySelector('[data-t]').textContent = fr(errT[d - 1], 3);
      var best = errT.indexOf(Math.min.apply(null, errT)) + 1;
      c.querySelector('[data-st]').textContent = d < best - 1 ? 'Sous-apprentissage : le modèle est trop simple, il est biaisé.' : d > best + 2 ? 'Surapprentissage : le modèle épouse le bruit, sa variance est forte.' : 'Bon compromis entre biais et variance (meilleur degré sur cet échantillon : ' + best + ').';
    }
    lien([dg.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); tirer(); update(); });
    tirer(); update();
    caption(fig, 'Trente points d’entraînement (en bleu) sont tirés autour d’une sinusoïde (en pointillés gris), avec un bruit d’écart-type 0,3. Le polynôme ajusté par les moindres carrés (en orange) est d’autant plus souple que son degré est élevé. En bas, l’erreur quadratique moyenne sur les points d’entraînement (en bleu) décroît toujours avec le degré, tandis que l’erreur sur 300 points de test (en rouge) décroît puis remonte : un degré trop faible donne un modèle biaisé, un degré trop élevé un modèle qui épouse le bruit. Le trait gris horizontal marque l’erreur irréductible, la variance du bruit.');
  };

  /* ---- Courbe ROC : scores de deux classes, seuil, AUC ---- */
  F['roc'] = function (fig) {
    var gr = grille(fig), z = zone(gr), c = cotes(gr, '<div class="fi-petit">AUC</div><div class="fi-grand" data-auc></div><div class="fi-petit">Pour 100 individus de chaque classe, au seuil choisi :</div><div class="fi-petit" data-mc style="margin-top:4px"></div><div class="fi-petit" data-tx style="margin-top:6px"></div>');
    var sep = curseur(c, 'Écart entre les scores moyens des deux classes', 0, 3, 1.5, 0.1);
    var seuil = curseur(c, 'Seuil de décision c', -3, 4.5, 0.75, 0.05);
    var z2 = zone(gr);
    function update() {
      var d = sep.v(), s = seuil.v(); sep.aff(fr(d, 1)); seuil.aff(fr(s, 2));
      vider(z); vider(z2);
      var R = repere(z, { x: [-4, 6], y: [0, 0.45], xt: [-4, -2, 0, 2, 4, 6], yt: [0, 0.2, 0.4], xf: function (v) { return v; }, yf: function (v) { return fr(v, 1); }, xl: 'score', label: 'Distribution des scores des deux classes' });
      R.svg.style.width = '100%';
      function dens(m, coul, rempl) {
        var pts = [], aire = [];
        for (var v = -4; v <= 6.001; v += 0.05) { var y = Math.exp(-(v - m) * (v - m) / 2) / Math.sqrt(2 * Math.PI); pts.push([v, y]); if (v >= s) aire.push([v, y]); }
        if (aire.length) { aire = [[aire[0][0], 0]].concat(aire, [[aire[aire.length - 1][0], 0]]); el('path', { d: chemin(aire, R.X, R.Y) + 'Z', fill: coul, 'fill-opacity': rempl, stroke: 'none' }, R.g); }
        el('path', { d: chemin(pts, R.X, R.Y), fill: 'none', stroke: coul, 'stroke-width': 2.5 }, R.g);
      }
      dens(0, BLEU, 0.18); dens(d, ROUGE, 0.18);
      el('line', { x1: R.X(s), x2: R.X(s), y1: R.Y(0), y2: R.Y(0.45), stroke: NOIR, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, R.g);
      txt(R.g, R.X(0), R.Y(0.42), 'classe 0', 'middle', { fill: BLEU, 'font-size': 13 });
      txt(R.g, R.X(d), R.Y(0.42) + 16, 'classe 1', 'middle', { fill: ROUGE, 'font-size': 13 });
      var R2 = repere(z2, { x: [0, 1], y: [0, 1], xt: [0, 0.25, 0.5, 0.75, 1], yt: [0, 0.25, 0.5, 0.75, 1], xf: function (v) { return fr(v, 2); }, yf: function (v) { return fr(v, 2); }, xl: 'taux de faux positifs (FPR)', label: 'Courbe ROC' });
      R2.svg.style.width = '100%';
      el('line', { x1: R2.X(0), y1: R2.Y(0), x2: R2.X(1), y2: R2.Y(1), stroke: GRIS, 'stroke-dasharray': '5 4' }, R2.g);
      var pts = [[0, 0]];
      for (var t = 8; t >= -6; t -= 0.05) pts.push([1 - phiN(t), 1 - phiN(t - d)]);
      pts.push([1, 1]);
      el('path', { d: chemin(pts.concat([[1, 0]]), R2.X, R2.Y) + 'Z', fill: ROUGE, 'fill-opacity': 0.08, stroke: 'none' }, R2.g);
      el('path', { d: chemin(pts, R2.X, R2.Y), fill: 'none', stroke: ROUGE, 'stroke-width': 2.5 }, R2.g);
      var fpr = 1 - phiN(s), tpr = 1 - phiN(s - d);
      el('circle', { cx: R2.X(fpr), cy: R2.Y(tpr), r: 6, fill: NOIR }, R2.g);
      txt(R2.g, R2.X(0.02), R2.Y(0.95), 'TPR', 'start', { fill: NOIR, 'font-size': 12 });
      var auc = phiN(d / Math.SQRT2);
      c.querySelector('[data-auc]').textContent = fr(auc, 3);
      var t1 = Math.round(100 * tpr), f1 = Math.round(100 * fpr);
      c.querySelector('[data-mc]').innerHTML = 'vrais positifs <b>' + t1 + '</b>, faux négatifs <b>' + (100 - t1) + '</b><br>faux positifs <b>' + f1 + '</b>, vrais négatifs <b>' + (100 - f1) + '</b>';
      c.querySelector('[data-tx]').textContent = 'TPR = ' + fr(tpr, 2) + ' ; FPR = ' + fr(fpr, 2) + '.';
    }
    lien([sep.inp, seuil.inp], update);
    update();
    caption(fig, 'Les scores de la classe 0 (en bleu) et de la classe 1 (en rouge) suivent deux lois normales de même écart-type. Les individus dont le score dépasse le seuil (trait pointillé) sont classés 1 : l’aire colorée sous la courbe rouge à droite du seuil est le taux de vrais positifs, celle sous la courbe bleue le taux de faux positifs. Déplacer le seuil fait parcourir la courbe ROC (point noir) ; éloigner les deux distributions l’écarte de la diagonale et fait croître l’AUC, qui vaut ici la probabilité qu’un individu de la classe 1 ait un score supérieur à celui d’un individu de la classe 0.');
  };

  /* ---- IA : température et top-p sur la distribution du prochain token ---- */
  F['softmax-temperature'] = function (fig) {
    var mots = 'canapé|lit|tapis|toit|rebord|clavier|journal|nuage'.split('|');
    var logits = [3.1, 2.8, 2.0, 1.3, 1.0, 0.4, 0.0, -1.0];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit" data-ctx></div><div class="fi-petit" style="margin-top:6px">Probabilité du token le plus probable</div><div class="fi-grand" data-p1 style="font-size:26px"></div><div class="fi-petit">Tokens retenus par le top-p</div><div class="fi-grand" data-m style="font-size:26px"></div><div class="fi-petit" data-tir style="margin-top:6px"></div>');
    c.querySelector('[data-ctx]').textContent = 'Contexte : « Le chat dort sur le … »';
    var tp = curseur(c, 'Température T', 0.1, 2, 1, 0.05);
    var pp = curseur(c, 'Seuil du top-p', 0.1, 1, 0.9, 0.05);
    var tirer = bouton(c, 'Tirer 20 tokens →');
    var dernier = '';
    function probas(T) {
      var m = Math.max.apply(null, logits), e = logits.map(function (z0) { return Math.exp((z0 - m) / T); });
      var s = e.reduce(function (a, b) { return a + b; }, 0);
      return e.map(function (v) { return v / s; });
    }
    function noyau(P, p) {
      var cum = 0, M = 0;
      while (M < P.length && cum < p - 1e-9) { cum += P[M]; M++; }
      return { M: Math.max(1, M), masse: cum };
    }
    function update() {
      var T = tp.v(), p = pp.v(); tp.aff(fr(T, 2)); pp.aff(fr(p, 2));
      vider(z);
      var P = probas(T), P1 = probas(1), N = noyau(P, p);
      var hi = Math.min(1, Math.max(0.5, Math.ceil(Math.max(P[0], P1[0]) * 10 + 0.5) / 10));
      var R = repere(z, { x: [0.4, 8.6], y: [0, hi], xt: [], yt: graduations(0, hi, 4), yf: function (v) { return fr(v, 1); }, label: 'Probabilité de chaque token candidat', mb: 74 });
      R.svg.style.width = '100%';
      P.forEach(function (v, k) {
        var x = R.X(k + 1), w = (R.X(2) - R.X(1)) * 0.62, dans = k < N.M;
        el('rect', { x: x - w / 2, y: R.Y(v), width: w, height: R.Y(0) - R.Y(v), fill: dans ? BLEU : GRIS, 'fill-opacity': dans ? 0.85 : 0.35 }, R.g);
        el('line', { x1: x - w / 2 - 3, x2: x + w / 2 + 3, y1: R.Y(P1[k]), y2: R.Y(P1[k]), stroke: NOIR, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, R.g);
        txt(R.svg, x + 4, R.h - R.mb + 14, mots[k], 'end', { transform: 'rotate(-35 ' + (x + 4) + ' ' + (R.h - R.mb + 14) + ')', 'font-size': 12, fill: dans ? NOIR : GRIS });
      });
      c.querySelector('[data-p1]').textContent = fr(P[0], 3);
      c.querySelector('[data-m]').textContent = N.M + ' / 8';
      c.querySelector('[data-tir]').textContent = dernier;
    }
    tirer.addEventListener('click', function () {
      var P = probas(tp.v()), N = noyau(P, pp.v()), Q = P.slice(0, N.M), s = Q.reduce(function (a, b) { return a + b; }, 0), n = [];
      for (var i = 0; i < Q.length; i++) n.push(0);
      for (var t = 0; t < 20; t++) {
        var u = Math.random() * s, k = 0;
        while (k < Q.length - 1 && u > Q[k]) { u -= Q[k]; k++; }
        n[k]++;
      }
      dernier = 'Tirage : ' + n.map(function (v, k2) { return v ? mots[k2] + ' × ' + v : ''; }).filter(Boolean).join(', ') + '.';
      update();
    });
    lien([tp.inp, pp.inp], function () { dernier = ''; update(); });
    update();
    caption(fig, 'Le modèle attribue un score brut (logit) à chaque token candidat ; la fonction softmax, appliquée aux logits divisés par la température, les transforme en probabilités (barres). Les tirets noirs rappellent les probabilités à la température 1. Une température basse concentre la probabilité sur le token dominant, une température élevée aplanit la distribution. Le top-p ne garde ensuite que les tokens les plus probables dont les probabilités cumulées atteignent le seuil (en bleu) : le tirage se fait parmi eux, après renormalisation. Les logits sont fictifs.');
  };

  /* ---- IA : coût mensuel d'un usage par API selon le volume de requêtes ---- */
  F['cout-api'] = function (fig) {
    var TARIFS = [[3, 15, ORANGE, 'modèle standard (3 $ et 15 $)'], [0.5, 1.5, VERT, 'modèle économique (0,5 $ et 1,5 $)']];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Coût d’une requête</div><div class="fi-petit" data-cr style="margin-top:4px"></div><div class="fi-petit" style="margin-top:8px">Coût mensuel au volume choisi</div><div class="fi-grand" data-cm style="font-size:24px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var te = curseur(c, 'Tokens d’entrée par requête', 100, 6000, 1500, 100);
    var ts = curseur(c, 'Tokens de sortie par requête', 50, 3000, 400, 50);
    var nr = curseur(c, 'Requêtes par mois', 100, 20000, 2000, 100);
    function cout(t, e, s) { return (e * t[0] + s * t[1]) / 1e6; }
    function update() {
      var e = te.v(), s = ts.v(), n = nr.v(); te.aff(e); ts.aff(s); nr.aff(n);
      vider(z);
      var c0 = cout(TARIFS[0], e, s), c1 = cout(TARIFS[1], e, s), xmax = 20000;
      var hi = Math.max(30, c0 * xmax * 1.08);
      var R = repere(z, { x: [0, xmax], y: [0, hi], xt: [0, 5000, 10000, 15000, 20000], yt: graduations(0, hi, 4), xf: function (v) { return v ? fr(v / 1000, 0) + ' k' : '0'; }, yf: function (v) { return fr(v, 0); }, xl: 'requêtes par mois', yl: 'coût mensuel ($)', label: 'Coût mensuel de l’API selon le nombre de requêtes', ml: 50 });
      R.svg.style.width = '100%';
      el('line', { x1: R.X(0), x2: R.X(xmax), y1: R.Y(20), y2: R.Y(20), stroke: BLEU, 'stroke-width': 2, 'stroke-dasharray': '7 4' }, R.g);
      txt(R.g, R.X(xmax * 0.55), R.Y(20) - 6, 'abonnement à 20 $', 'middle', { fill: BLEU, 'font-size': 12 });
      [c0, c1].forEach(function (cr, k) {
        el('path', { d: chemin([[0, 0], [xmax, cr * xmax]], R.X, R.Y), fill: 'none', stroke: TARIFS[k][2], 'stroke-width': 2.5 }, R.g);
        el('circle', { cx: R.X(n), cy: R.Y(cr * n), r: 5, fill: TARIFS[k][2] }, R.g);
      });
      var yS = Math.min(c0 * xmax, hi * 0.97), xS = yS < c0 * xmax ? yS / c0 : xmax;
      txt(R.g, R.X(xS) - 6, R.Y(yS) + 14, 'standard', 'end', { fill: ORANGE, 'font-size': 12 });
      txt(R.g, R.X(xmax) - 4, R.Y(c1 * xmax) - 8, 'économique', 'end', { fill: VERT, 'font-size': 12 });
      el('line', { x1: R.X(n), x2: R.X(n), y1: R.Y(0), y2: R.Y(hi), stroke: GRIS, 'stroke-dasharray': '4 4' }, R.g);
      c.querySelector('[data-cr]').innerHTML = TARIFS[0][3] + ' : <b>' + fr(c0, 4) + ' $</b><br>' + TARIFS[1][3] + ' : <b>' + fr(c1, 4) + ' $</b>';
      c.querySelector('[data-cm]').textContent = fr(c0 * n, 2) + ' $ / ' + fr(c1 * n, 2) + ' $';
      var seuil = Math.ceil(20 / c0), sep = document.documentElement.lang === 'en' ? ',' : '\u00a0';
      var seuilTxt = String(seuil).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
      c.querySelector('[data-st]').textContent = 'Le modèle standard coûte plus de 20 $ par mois au-delà de ' + seuilTxt + ' requêtes.';
    }
    lien([te.inp, ts.inp, nr.inp], update);
    update();
    caption(fig, 'Le coût d’une requête par l’API est la somme du nombre de tokens d’entrée multiplié par le tarif d’entrée et du nombre de tokens de sortie multiplié par le tarif de sortie, les tarifs étant exprimés en dollars par million de tokens (valeurs indicatives du cours). Le coût mensuel croît proportionnellement au nombre de requêtes (en orange pour un modèle standard, en vert pour un modèle économique). La droite bleue rappelle le prix d’un abonnement intermédiaire, qui couvre un usage humain dans l’application et non les appels automatisés : elle sert seulement d’ordre de grandeur.');
  };

  /* ---- IA : mémoire nécessaire selon la taille du modèle et la quantification ---- */
  F['memoire-quantification'] = function (fig) {
    var BITS = [16, 8, 5, 4], CARTES = [8, 12, 16, 24, 48, 80];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Mémoire nécessaire en 16 bits</div><div class="fi-grand" data-a style="font-size:26px"></div><div class="fi-petit">en 4 bits</div><div class="fi-grand" data-b style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var nb = curseur(c, 'Taille du modèle (milliards de paramètres)', 1, 72, 8, 1);
    function memoire(N, b) { return N * b / 8; }
    function update() {
      var N = nb.v(); nb.aff(N);
      vider(z);
      var m16 = memoire(N, 16) * 1.2, hi = Math.max(10, m16 * 1.1);
      var R = repere(z, { x: [0.4, 4.6], y: [0, hi], xt: [], yt: graduations(0, hi, 4), yf: function (v) { return fr(v, 0); }, yl: 'Go', label: 'Mémoire nécessaire selon la précision des poids', mb: 40 });
      R.svg.style.width = '100%';
      CARTES.forEach(function (v) {
        if (v > hi) return;
        el('line', { x1: R.X(0.4), x2: R.X(4.6), y1: R.Y(v), y2: R.Y(v), stroke: GRIS, 'stroke-dasharray': '5 4' }, R.g);
        txt(R.g, R.X(4.6) - 4, R.Y(v) - 4, v + ' Go de mémoire vidéo', 'end', { 'font-size': 11 });
      });
      BITS.forEach(function (b, k) {
        var x = R.X(k + 1), w = (R.X(2) - R.X(1)) * 0.5, p = memoire(N, b), t = p * 1.2;
        el('rect', { x: x - w / 2, y: R.Y(p), width: w, height: R.Y(0) - R.Y(p), fill: BLEU, 'fill-opacity': 0.85 }, R.g);
        el('rect', { x: x - w / 2, y: R.Y(t), width: w, height: R.Y(p) - R.Y(t), fill: BLEU, 'fill-opacity': 0.3 }, R.g);
        txt(R.svg, x, R.h - R.mb + 18, b + ' bits', 'middle', { fill: NOIR });
        txt(R.g, x, R.Y(t) - 6, fr(t, 1), 'middle', { fill: NOIR, 'font-size': 12 });
      });
      var m4 = memoire(N, 4) * 1.2;
      c.querySelector('[data-a]').textContent = fr(m16, 1) + ' Go';
      c.querySelector('[data-b]').textContent = fr(m4, 1) + ' Go';
      var carte = CARTES.filter(function (v) { return v >= m4; })[0];
      c.querySelector('[data-st]').textContent = carte ? 'En 4 bits, le modèle tient dans une carte de ' + carte + ' Go.' : 'En 4 bits, le modèle dépasse 80 Go : il faut plusieurs cartes, ou répartir le modèle sur la mémoire vive, au prix d’un fort ralentissement.';
    }
    lien([nb.inp], update);
    update();
    caption(fig, 'Les poids d’un modèle de N milliards de paramètres codés sur b bits occupent N × b / 8 gigaoctets (partie foncée des barres) ; on ajoute ici environ 20 % pour le contexte et le moteur d’exécution (partie claire), ce qui donne des ordres de grandeur, non des valeurs exactes. Un modèle de 8 milliards de paramètres demande ainsi près de 20 Go en 16 bits mais moins de 5 Go en 4 bits : la quantification le fait tenir dans une carte graphique grand public. Les tirets indiquent quelques capacités de mémoire vidéo.');
  };

  /* ---- IA : recherche des passages par similarité cosinus (RAG) ---- */
  F['rag-cosinus'] = function (fig) {
    var PASSAGES = 'congés payés|jours de RTT|télétravail|notes de frais|déplacements|mutuelle|formation|sécurité'.split('|');
    var ANG = [20, 45, 80, 150, 175, 230, 280, 330], NORME = [0.95, 0.8, 0.9, 0.85, 0.95, 0.8, 0.9, 0.85];
    var QUESTIONS = ['Combien de congés me reste-t-il ?', 'Rembourser un trajet en train ?', 'Travailler chez moi le vendredi ?', 'Que faire d’un courriel suspect ?'];
    var QANG = [30, 165, 70, 325];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Passages retenus, par similarité cosinus décroissante</div><div class="fi-petit" data-l style="margin-top:6px"></div>');
    var q = choixListe(c, 'Question', QUESTIONS);
    var dq = curseur(c, 'Ajuster la direction de la question (degrés)', -40, 40, 0, 1);
    var kk = curseur(c, 'Nombre k de passages transmis au modèle', 1, 4, 2, 1);
    function update() {
      var a = QANG[+q.value] + dq.v(), k = kk.v(); dq.aff(dq.v()); kk.aff(k);
      vider(z);
      var W = 460, H = 360, cx = W / 2, cy = H / 2, ray = 118;
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Passages et question dans un espace de plongement à deux dimensions' }, z);
      svg.style.width = '100%';
      var R = { X: function (x) { return cx + ray * x; }, Y: function (y) { return cy - ray * y; }, g: svg };
      el('circle', { cx: cx, cy: cy, r: ray, fill: 'none', stroke: '#e3e5ea' }, svg);
      var rad = Math.PI / 180, qa = a * rad;
      var sims = ANG.map(function (t, i) { return { i: i, s: Math.cos(t * rad - qa) }; }).sort(function (u, v) { return v.s - u.s; });
      var garde = {}; sims.slice(0, k).forEach(function (o) { garde[o.i] = true; });
      ANG.forEach(function (t, i) {
        var x = NORME[i] * Math.cos(t * rad), y = NORME[i] * Math.sin(t * rad), col = garde[i] ? BLEU : GRIS;
        el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(x), y2: R.Y(y), stroke: col, 'stroke-width': garde[i] ? 2.5 : 1.5 }, R.g);
        el('circle', { cx: R.X(x), cy: R.Y(y), r: 5, fill: col }, R.g);
        var ex = 1.1 * Math.cos(t * rad), ey = 1.1 * Math.sin(t * rad);
        txt(R.g, R.X(ex), R.Y(ey) + 4, PASSAGES[i], ex > 0.2 ? 'start' : ex < -0.2 ? 'end' : 'middle', { fill: col, 'font-size': 12 });
      });
      var qx = Math.cos(qa), qy = Math.sin(qa);
      el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(qx), y2: R.Y(qy), stroke: ROUGE, 'stroke-width': 3 }, R.g);
      el('circle', { cx: R.X(qx), cy: R.Y(qy), r: 6, fill: ROUGE }, R.g);
      c.querySelector('[data-l]').innerHTML = sims.map(function (o, r) {
        return (r < k ? '<b>' : '') + (r + 1) + '. ' + PASSAGES[o.i] + ' : ' + fr(o.s, 2) + (r < k ? '</b>' : '');
      }).join('<br>');
    }
    lien([q, dq.inp, kk.inp], update);
    update();
    caption(fig, 'Chaque passage du document (en gris) et la question (en rouge) sont représentés par un vecteur, leur plongement. La similarité cosinus entre la question et un passage est le cosinus de l’angle qui les sépare : elle vaut 1 pour deux directions identiques, 0 pour deux directions orthogonales, et ne dépend pas de la longueur des vecteurs. Le système transmet au modèle les k passages les plus similaires (en bleu). Les vrais plongements comptent des centaines de dimensions ; le plan sert seulement à visualiser le principe.');
  };

  /* ---- Data mining : k plus proches voisins, frontière de décision selon k ---- */
  F['knn-frontiere'] = function (fig) {
    var seed = 5, n = 80, nt = 400, A, T;
    function tirer() {
      var R = S.rng(seed), E = normales(seed + 1, 4 * (n + nt));
      function pt(k) { var c = R.u() < 0.5 ? 0 : 1, cx = c ? 0.62 : 0.38, cy = c ? 0.58 : 0.42; return { x: cx + 0.17 * E[2 * k], y: cy + 0.17 * E[2 * k + 1], c: c }; }
      A = []; T = [];
      for (var i = 0; i < n; i++) A.push(pt(i));
      for (i = 0; i < nt; i++) T.push(pt(n + i));
    }
    function pred(p, k, exclu) {
      var d = A.map(function (q, i) { return { d: i === exclu ? Infinity : (q.x - p.x) * (q.x - p.x) + (q.y - p.y) * (q.y - p.y), c: q.c }; });
      d.sort(function (a, b) { return a.d - b.d; });
      var s = 0; for (var j = 0; j < k; j++) s += d[j].c;
      return s * 2 > k ? 1 : 0;
    }
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Erreur sur les 80 points d’entraînement</div><div class="fi-grand" data-a style="font-size:26px"></div><div class="fi-petit">Erreur sur 400 points de test</div><div class="fi-grand" data-t style="font-size:26px"></div>');
    var kk = curseur(c, 'Nombre de voisins k', 1, 39, 1, 2);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var k = kk.v(); kk.aff(k); vider(z);
      var R = repere(z, { x: [0, 1], y: [0, 1], xt: [0, 0.5, 1], yt: [0, 0.5, 1], xl: 'x₁', label: 'Points d’entraînement et frontière de décision des k plus proches voisins' });
      R.svg.style.width = '100%';
      var m = 40, pas = 1 / m;
      for (var i = 0; i < m; i++) for (var j = 0; j < m; j++) {
        var cl = pred({ x: (i + 0.5) * pas, y: (j + 0.5) * pas }, k, -1);
        el('rect', { x: R.X(i * pas), y: R.Y((j + 1) * pas), width: R.X(pas) - R.X(0) + 0.5, height: R.Y(0) - R.Y(pas) + 0.5, fill: cl ? 'rgba(179,38,30,.10)' : 'rgba(36,72,199,.10)' }, R.g);
      }
      A.forEach(function (p) { el('circle', { cx: R.X(p.x), cy: R.Y(p.y), r: 4, fill: p.c ? ROUGE : BLEU }, R.g); });
      var ea = 0, et = 0;
      A.forEach(function (p) { if (pred(p, k, -1) !== p.c) ea++; });
      T.forEach(function (p) { if (pred(p, k, -1) !== p.c) et++; });
      c.querySelector('[data-a]').textContent = fr(100 * ea / n, 1) + ' %';
      c.querySelector('[data-t]').textContent = fr(100 * et / nt, 1) + ' %';
    }
    lien([kk.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); tirer(); update(); });
    tirer(); update();
    caption(fig, 'Deux classes (en bleu et en rouge) se chevauchent. Chaque point du plan est coloré selon la classe majoritaire de ses k plus proches voisins parmi les 80 points d’entraînement. Avec k = 1, la frontière épouse chaque point et l’erreur d’entraînement est nulle, mais l’erreur de test est élevée : c’est le surapprentissage. Quand k augmente, la frontière se lisse ; au-delà d’une certaine valeur, elle devient trop raide et l’erreur de test remonte.');
  };

  /* ---- Data mining : découpages successifs d'un arbre de décision ---- */
  F['arbre-decoupage'] = function (fig) {
    var seed = 8, n = 120, P;
    function tirer() {
      var R = S.rng(seed); P = [];
      for (var i = 0; i < n; i++) {
        var x = R.u(), y = R.u(), p = (x > 0.55 && y > 0.35) || (x < 0.3 && y > 0.7) ? 0.85 : 0.15;
        P.push({ x: x, y: y, c: R.u() < p ? 1 : 0 });
      }
    }
    function gini(pts) { if (!pts.length) return 0; var p = pts.reduce(function (s, q) { return s + q.c; }, 0) / pts.length; return 2 * p * (1 - p); }
    function decouper(pts, prof, maxi, boite, out) {
      var p1 = pts.reduce(function (s, q) { return s + q.c; }, 0) / Math.max(1, pts.length);
      if (prof === maxi || pts.length < 6 || gini(pts) === 0) { out.push({ b: boite, c: p1 > 0.5 ? 1 : 0, n: pts.length }); return; }
      var best = null;
      ['x', 'y'].forEach(function (v) {
        var vals = pts.map(function (q) { return q[v]; }).sort(function (a, b) { return a - b; });
        for (var i = 1; i < vals.length; i++) {
          var s = (vals[i - 1] + vals[i]) / 2, g = pts.filter(function (q) { return q[v] <= s; }), d = pts.filter(function (q) { return q[v] > s; });
          if (g.length < 3 || d.length < 3) continue;
          var imp = (g.length * gini(g) + d.length * gini(d)) / pts.length;
          if (!best || imp < best.imp) best = { v: v, s: s, g: g, d: d, imp: imp };
        }
      });
      if (!best || best.imp >= gini(pts) - 1e-9) { out.push({ b: boite, c: p1 > 0.5 ? 1 : 0, n: pts.length }); return; }
      var bg = boite.slice(), bd = boite.slice();
      if (best.v === 'x') { bg[1] = best.s; bd[0] = best.s; } else { bg[3] = best.s; bd[2] = best.s; }
      out.push({ trait: best.v, s: best.s, b: boite });
      decouper(best.g, prof + 1, maxi, bg, out); decouper(best.d, prof + 1, maxi, bd, out);
    }
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Nombre de feuilles</div><div class="fi-grand" data-f style="font-size:26px"></div><div class="fi-petit">Erreur sur les données d’entraînement</div><div class="fi-grand" data-e style="font-size:26px"></div>');
    var pp = curseur(c, 'Profondeur maximale de l’arbre', 0, 6, 2, 1);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var d = pp.v(); pp.aff(d); vider(z);
      var R = repere(z, { x: [0, 1], y: [0, 1], xt: [0, 0.5, 1], yt: [0, 0.5, 1], xl: 'x₁', label: 'Découpages d’un arbre de décision' });
      R.svg.style.width = '100%';
      var out = []; decouper(P, 0, d, [0, 1, 0, 1], out);
      var feuilles = out.filter(function (o) { return o.trait === undefined; }), err = 0;
      feuilles.forEach(function (f) {
        el('rect', { x: R.X(f.b[0]), y: R.Y(f.b[3]), width: R.X(f.b[1]) - R.X(f.b[0]), height: R.Y(f.b[2]) - R.Y(f.b[3]), fill: f.c ? 'rgba(179,38,30,.10)' : 'rgba(36,72,199,.10)' }, R.g);
      });
      out.forEach(function (o) {
        if (o.trait === 'x') el('line', { x1: R.X(o.s), x2: R.X(o.s), y1: R.Y(o.b[2]), y2: R.Y(o.b[3]), stroke: NOIR, 'stroke-width': 1.5 }, R.g);
        if (o.trait === 'y') el('line', { x1: R.X(o.b[0]), x2: R.X(o.b[1]), y1: R.Y(o.s), y2: R.Y(o.s), stroke: NOIR, 'stroke-width': 1.5 }, R.g);
      });
      P.forEach(function (p) {
        var f = feuilles.filter(function (f) { return p.x >= f.b[0] && p.x <= f.b[1] && p.y >= f.b[2] && p.y <= f.b[3]; })[0];
        if (f && f.c !== p.c) err++;
        el('circle', { cx: R.X(p.x), cy: R.Y(p.y), r: 3.5, fill: p.c ? ROUGE : BLEU }, R.g);
      });
      c.querySelector('[data-f]').textContent = feuilles.length;
      c.querySelector('[data-e]').textContent = fr(100 * err / n, 1) + ' %';
    }
    lien([pp.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); tirer(); update(); });
    tirer(); update();
    caption(fig, 'À chaque nœud, l’arbre choisit la variable et le seuil qui réduisent le plus l’indice de Gini des deux nœuds fils ; chaque découpage est un trait noir parallèle à un axe. Les régions colorées sont les feuilles, qui prédisent leur classe majoritaire. Plus l’arbre est profond, plus l’erreur d’entraînement baisse, jusqu’à découper des régions autour de points isolés : un nouvel échantillon donne alors un arbre très différent, ce qui illustre l’instabilité des arbres.');
  };

  /* ---- Data mining : marge d'un hyperplan séparateur ---- */
  F['svm-marge'] = function (fig) {
    var P = [[0.18, 0.30, 0], [0.25, 0.55, 0], [0.32, 0.20, 0], [0.40, 0.42, 0], [0.12, 0.62, 0], [0.48, 0.18, 0], [0.30, 0.70, 0],
             [0.62, 0.78, 1], [0.70, 0.55, 1], [0.82, 0.70, 1], [0.58, 0.62, 1], [0.88, 0.40, 1], [0.75, 0.88, 1], [0.66, 0.40, 1]];
    function marge(t) {
      var u = [Math.cos(t), Math.sin(t)], p0 = [], p1 = [];
      P.forEach(function (p) { (p[2] ? p1 : p0).push(p[0] * u[0] + p[1] * u[1]); });
      var a = Math.max.apply(null, p0), b = Math.min.apply(null, p1);
      return { u: u, m: (b - a) / 2, s: (a + b) / 2, a: a, b: b };
    }
    var best = 0, bm = -1;
    for (var k = 0; k <= 3600; k++) { var t = -Math.PI / 2 + Math.PI * k / 3600, r = marge(t); if (r.m > bm) { bm = r.m; best = t; } }
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Demi-marge de la droite choisie</div><div class="fi-grand" data-m style="font-size:26px"></div><div class="fi-petit">Demi-marge maximale (SVM)</div><div class="fi-grand" style="font-size:26px">' + fr(bm, 3) + '</div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var an = curseur(c, 'Orientation de la droite (degrés)', -80, 80, -10, 1);
    var opt = bouton(c, 'Afficher la droite de marge maximale →');
    function update() {
      var t = an.v() * Math.PI / 180; an.aff(an.v()); vider(z);
      var r = marge(t), u = r.u;
      var R = repere(z, { x: [0, 1], y: [0, 1], xt: [0, 0.5, 1], yt: [0, 0.5, 1], xl: 'x₁', label: 'Droite séparatrice et marge' });
      R.svg.style.width = '100%';
      function droite(s, st, w, dash) {
        var pts = [], v = [-u[1], u[0]];
        pts.push([s * u[0] - 2 * v[0], s * u[1] - 2 * v[1]]); pts.push([s * u[0] + 2 * v[0], s * u[1] + 2 * v[1]]);
        el('path', { d: chemin(pts, R.X, R.Y), stroke: st, 'stroke-width': w, fill: 'none', 'stroke-dasharray': dash || '' }, R.g);
      }
      if (r.m > 0) { droite(r.a, GRIS, 1.5, '5 4'); droite(r.b, GRIS, 1.5, '5 4'); }
      droite(r.s, r.m > 0 ? NOIR : ROUGE, 2.5);
      P.forEach(function (p) {
        var proj = p[0] * u[0] + p[1] * u[1], sv = r.m > 0 && Math.min(Math.abs(proj - r.a), Math.abs(proj - r.b)) < 1e-9;
        el('circle', { cx: R.X(p[0]), cy: R.Y(p[1]), r: sv ? 7 : 5, fill: p[2] ? ROUGE : BLEU, stroke: sv ? NOIR : 'none', 'stroke-width': 2 }, R.g);
      });
      c.querySelector('[data-m]').textContent = r.m > 0 ? fr(r.m, 3) : 'aucune';
      c.querySelector('[data-st]').textContent = r.m <= 0 ? 'Aucune droite de cette orientation ne sépare les deux classes.' : Math.abs(r.m - bm) < 0.002 ? 'C’est la droite de marge maximale : elle ne dépend que des points cerclés, les vecteurs de support.' : 'Les points cerclés, les plus proches de la droite, fixent la marge.';
    }
    lien([an.inp], update);
    opt.addEventListener('click', function () { an.inp.value = Math.round(best * 180 / Math.PI); update(); });
    update();
    caption(fig, 'Pour une orientation donnée, la droite séparatrice (en noir) est placée à égale distance des deux classes ; les droites en pointillés passent par les points les plus proches, et l’écart entre elles est la marge. Le SVM choisit l’orientation qui rend cette marge maximale. Seuls les points cerclés, les vecteurs de support, déterminent la solution : déplacer un autre point sans franchir les pointillés ne la change pas.');
  };

  /* ---- Data mining : un neurone et sa fonction d'activation ---- */
  F['neurone'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Sortie du réseau en x = 0</div><div class="fi-grand" data-s style="font-size:26px"></div>');
    var act = choixListe(c, 'Fonction d’activation', ['sigmoïde', 'ReLU', 'tangente hyperbolique']);
    var w1 = curseur(c, 'Poids du neurone 1', -6, 6, 4, 0.5), b1 = curseur(c, 'Biais du neurone 1', -6, 6, 2, 0.5);
    var w2 = curseur(c, 'Poids du neurone 2', -6, 6, 4, 0.5), b2 = curseur(c, 'Biais du neurone 2', -6, 6, -2, 0.5);
    var sg = curseur(c, 'Signe du neurone 2 dans la sortie', -1, 1, -1, 2);
    function f(a, x) { return a === 0 ? 1 / (1 + Math.exp(-x)) : a === 1 ? Math.max(0, x) : Math.tanh(x); }
    function update() {
      var a = +act.value, W1 = w1.v(), B1 = b1.v(), W2 = w2.v(), B2 = b2.v(), sgn = sg.v();
      w1.aff(fr(W1, 1)); b1.aff(fr(B1, 1)); w2.aff(fr(W2, 1)); b2.aff(fr(B2, 1)); sg.aff(sgn > 0 ? '+' : '−');
      vider(z);
      var lo = a === 1 ? -3 : -2, hi = a === 1 ? 6 : 2;
      var R = repere(z, { x: [-2, 2], y: [lo, hi], xt: [-2, -1, 0, 1, 2], yt: graduations(lo, hi, 4), xl: 'x', label: 'Sorties des deux neurones et du réseau' });
      R.svg.style.width = '100%';
      var p1 = [], p2 = [], p3 = [];
      for (var k = 0; k <= 200; k++) {
        var x = -2 + 4 * k / 200, h1 = f(a, W1 * x + B1), h2 = f(a, W2 * x + B2);
        p1.push([x, h1]); p2.push([x, h2]); p3.push([x, Math.max(lo - 1, Math.min(hi + 1, h1 + sgn * h2))]);
      }
      el('path', { d: chemin(p1, R.X, R.Y), fill: 'none', stroke: BLEU, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, R.g);
      el('path', { d: chemin(p2, R.X, R.Y), fill: 'none', stroke: VERT, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, R.g);
      el('path', { d: chemin(p3, R.X, R.Y), fill: 'none', stroke: ORANGE, 'stroke-width': 3 }, R.g);
      c.querySelector('[data-s]').textContent = fr(f(a, B1) + sgn * f(a, B2), 3);
    }
    lien([act, w1.inp, b1.inp, w2.inp, b2.inp, sg.inp], update);
    update();
    caption(fig, 'Chaque neurone calcule φ(wx + b) : le poids règle la pente de la transition, le biais sa position. Les sorties des deux neurones (en pointillés bleus et verts) sont combinées en une sortie (en orange). Avec la sigmoïde et un signe négatif, la différence de deux marches décalées forme une « bosse » : en additionnant assez de bosses, un réseau à une couche cachée peut approcher n’importe quelle fonction continue.');
  };

  /* ---- Data mining : écart à l'indépendance dans un tableau de contingence ---- */
  F['afc-ecart'] = function (fig) {
    var LIG = ['Paris', 'Province'], COL = ['Train', 'Voiture', 'Avion'];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Statistique du khi-deux</div><div class="fi-grand" data-k style="font-size:26px"></div><div class="fi-petit">Inertie totale Φ² = χ²/n</div><div class="fi-grand" data-p style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var s = [curseur(c, 'Paris, train', 0, 200, 120, 5), curseur(c, 'Paris, voiture', 0, 200, 40, 5), curseur(c, 'Paris, avion', 0, 200, 40, 5),
             curseur(c, 'Province, train', 0, 200, 60, 5), curseur(c, 'Province, voiture', 0, 200, 110, 5), curseur(c, 'Province, avion', 0, 200, 30, 5)];
    function update() {
      var N = s.map(function (q) { q.aff(q.v()); return q.v(); }), n = N.reduce(function (a, b) { return a + b; }, 0) || 1;
      var L = [N[0] + N[1] + N[2], N[3] + N[4] + N[5]], C = [N[0] + N[3], N[1] + N[4], N[2] + N[5]], chi = 0, tab = '';
      vider(z);
      var W = 460, H = 300, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Profils-lignes comparés au profil moyen' }, z);
      svg.style.width = '100%';
      var cols = [BLEU, ORANGE, VERT], larg = 340, x0 = 100;
      [['Paris', L[0], N.slice(0, 3)], ['Province', L[1], N.slice(3)], ['Profil moyen', n, C]].forEach(function (r, i) {
        var y = 40 + 80 * i, cum = 0;
        txt(svg, x0 - 10, y + 22, r[0], 'end', { fill: NOIR, 'font-size': 13 });
        r[2].forEach(function (v, j) {
          var w = r[1] ? larg * v / r[1] : 0;
          el('rect', { x: x0 + cum, y: y, width: w, height: 34, fill: cols[j], opacity: i === 2 ? 0.45 : 0.85 }, svg);
          if (w > 40) txt(svg, x0 + cum + w / 2, y + 22, fr(100 * v / r[1], 0) + ' %', 'middle', { fill: '#fff', 'font-size': 12 });
          cum += w;
        });
      });
      COL.forEach(function (m, j) { el('rect', { x: x0 + 110 * j, y: 270, width: 12, height: 12, fill: cols[j] }, svg); txt(svg, x0 + 110 * j + 18, 281, m, 'start', { fill: NOIR }); });
      for (var i = 0; i < 2; i++) for (var j = 0; j < 3; j++) { var e = L[i] * C[j] / n; if (e > 0) chi += Math.pow(N[3 * i + j] - e, 2) / e; }
      c.querySelector('[data-k]').textContent = fr(chi, 1);
      c.querySelector('[data-p]').textContent = fr(chi / n, 3);
      c.querySelector('[data-st]').textContent = 'Seuil du test au niveau de 5 % (2 degrés de liberté) : 5,99. ' + (chi > 5.99 ? 'On rejette l’indépendance.' : 'On ne rejette pas l’indépendance.');
    }
    lien(s.map(function (q) { return q.inp; }), update);
    update();
    caption(fig, 'Les curseurs fixent les effectifs d’un tableau de contingence croisant la région de résidence et le mode de transport. Chaque barre est un profil-ligne : la répartition des modes de transport dans une région. Sous l’indépendance, tous les profils-lignes sont égaux au profil moyen. La statistique du khi-deux mesure l’écart entre les profils, et l’inertie totale Φ² = χ²/n, que l’AFC décompose sur ses axes, en est la version rapportée à l’effectif.');
  };

  /* ---- Data mining : du questionnaire au tableau disjonctif complet et au tableau de Burt ---- */
  F['acm-disjonctif'] = function (fig) {
    var Q = [['Sexe', ['F', 'H']], ['Âge', ['jeune', 'âgé']], ['Transport', ['train', 'voiture', 'vélo']]];
    var IND = [[0, 0, 2], [1, 0, 1], [0, 1, 0], [1, 1, 1], [0, 0, 0], [1, 1, 1]];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit" data-st></div>');
    var sel = Q.map(function (q) { return choixListe(c, 'Individu 6, ' + q[0].toLowerCase(), q[1]); });
    sel.forEach(function (s, k) { s.value = IND[5][k]; });
    function update() {
      IND[5] = sel.map(function (s) { return +s.value; });
      vider(z);
      var mods = []; Q.forEach(function (q, k) { q[1].forEach(function (m, j) { mods.push({ q: k, j: j, lab: m }); }); });
      var Z = IND.map(function (r) { return mods.map(function (m) { return r[m.q] === m.j ? 1 : 0; }); });
      var h = '<table class="fi-table" style="font-size:13px;border-collapse:collapse;margin-bottom:12px"><tr><th></th>' + mods.map(function (m) { return '<th style="padding:2px 6px">' + m.lab + '</th>'; }).join('') + '</tr>';
      Z.forEach(function (r, i) { h += '<tr><th style="padding:2px 6px;text-align:left">' + (i + 1) + '</th>' + r.map(function (v) { return '<td style="padding:2px 6px;text-align:center;' + (i === 5 ? 'color:#8A1E2C;font-weight:600' : '') + '">' + v + '</td>'; }).join('') + '</tr>'; });
      h += '<tr><th style="padding:2px 6px;text-align:left">Total</th>' + mods.map(function (m, j) { return '<td style="padding:2px 6px;text-align:center;font-weight:600">' + Z.reduce(function (s, r) { return s + r[j]; }, 0) + '</td>'; }).join('') + '</tr></table>';
      var B = mods.map(function (a, i) { return mods.map(function (b, j) { return Z.reduce(function (s, r) { return s + r[i] * r[j]; }, 0); }); });
      h += '<div class="fi-petit" style="margin-bottom:4px">Tableau de Burt</div><table class="fi-table" style="font-size:13px;border-collapse:collapse"><tr><th></th>' + mods.map(function (m) { return '<th style="padding:2px 6px">' + m.lab + '</th>'; }).join('') + '</tr>';
      B.forEach(function (r, i) { h += '<tr><th style="padding:2px 6px;text-align:left">' + mods[i].lab + '</th>' + r.map(function (v, j) { var diag = mods[i].q === mods[j].q; return '<td style="padding:2px 6px;text-align:center;' + (diag ? 'background:#f3f4f7' : '') + '">' + v + '</td>'; }).join('') + '</tr>'; });
      h += '</table>';
      var d = document.createElement('div'); d.innerHTML = h; z.appendChild(d);
      c.querySelector('[data-st]').textContent = 'Chaque ligne du tableau disjonctif contient exactement trois 1, un par question. Les blocs grisés du tableau de Burt, sur la diagonale, sont diagonaux : ils donnent les effectifs de chaque modalité.';
    }
    sel.forEach(function (s) { s.addEventListener('change', update); });
    update();
    caption(fig, 'Six individus répondent à trois questions. Le tableau disjonctif complet consacre une colonne à chaque modalité et met un 1 dans la colonne de la réponse choisie. Le tableau de Burt croise toutes les modalités : il juxtapose tous les tableaux de contingence des questions prises deux à deux. Modifier les réponses de l’individu 6 met à jour les deux tableaux ; l’ACM est l’AFC de l’un ou de l’autre.');
  };

  /* ---- Économétrie appliquée : tendances parallèles et doubles différences ---- */
  F['tendances-paralleles'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Estimation par doubles différences</div><div class="fi-grand" data-d style="font-size:26px"></div><div class="fi-petit">Vrai effet</div><div class="fi-grand" data-v style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var ef = curseur(c, 'Effet de la politique', -2, 4, 2, 0.5);
    var dv = curseur(c, 'Écart de pente annuel du groupe traité, hors politique', -1, 1, 0, 0.1);
    function update() {
      var e = ef.v(), d = dv.v(); ef.aff(fr(e, 1)); dv.aff(fr(d, 1)); vider(z);
      var an = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023], t0 = 2020;
      var temoin = an.map(function (a) { return 10 + 0.5 * (a - 2016); });
      var cf = an.map(function (a) { return 13 + (0.5 + d) * (a - 2016); });
      var traite = an.map(function (a, i) { return cf[i] + (a >= t0 ? e : 0); });
      var ys = temoin.concat(traite, cf), lo = Math.floor(Math.min.apply(null, ys)) - 1, hi = Math.ceil(Math.max.apply(null, ys)) + 1;
      var R = repere(z, { x: [2015.5, 2023.5], y: [lo, hi], xt: an, yt: graduations(lo, hi, 5), xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 0); }, xl: 'année', label: 'Évolution du groupe traité et du groupe témoin' });
      R.svg.style.width = '100%';
      el('line', { x1: R.X(t0 - 0.5), x2: R.X(t0 - 0.5), y1: R.Y(lo), y2: R.Y(hi), stroke: GRIS, 'stroke-dasharray': '4 4' }, R.g);
      var par = an.map(function (a, i) { return [a, temoin[i] + 3]; });
      el('path', { d: chemin(par.filter(function (p) { return p[0] >= t0 - 1; }), R.X, R.Y), fill: 'none', stroke: GRIS, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, R.g);
      el('path', { d: chemin(an.map(function (a, i) { return [a, cf[i]]; }).filter(function (p) { return p[0] >= t0 - 1; }), R.X, R.Y), fill: 'none', stroke: ROUGE, 'stroke-width': 1.5, 'stroke-dasharray': '2 4' }, R.g);
      [[temoin, BLEU], [traite, ROUGE]].forEach(function (s) {
        var pts = an.map(function (a, i) { return [a, s[0][i]]; });
        el('path', { d: chemin(pts, R.X, R.Y), fill: 'none', stroke: s[1], 'stroke-width': 2.5 }, R.g);
        pts.forEach(function (p) { el('circle', { cx: R.X(p[0]), cy: R.Y(p[1]), r: 3.5, fill: s[1] }, R.g); });
      });
      function moy(v, apres) { var s = 0, k = 0; an.forEach(function (a, i) { if ((a >= t0) === apres) { s += v[i]; k++; } }); return s / k; }
      var dd = (moy(traite, true) - moy(traite, false)) - (moy(temoin, true) - moy(temoin, false));
      c.querySelector('[data-d]').textContent = fr(dd, 2);
      c.querySelector('[data-v]').textContent = fr(e, 2);
      c.querySelector('[data-st]').textContent = Math.abs(d) < 1e-9 ? 'Tendances parallèles : les doubles différences retrouvent l’effet.' : 'Les tendances ne sont pas parallèles avant 2020 : le biais vaut ' + fr(dd - e, 2) + '.';
    }
    lien([ef.inp, dv.inp], update);
    update();
    caption(fig, 'Le groupe témoin (en bleu) et le groupe traité (en rouge) sont observés de 2016 à 2023 ; la politique s’applique au groupe traité à partir de 2020. Les pointillés rouges montrent ce qu’aurait été le groupe traité sans la politique, les pointillés gris l’évolution que supposent les doubles différences, parallèle à celle du groupe témoin. Si les tendances divergent avant 2020, l’écart de pente se prolonge et les doubles différences l’attribuent à tort à la politique : c’est ce que révèlent les coefficients avant la réforme d’une étude d’événement.');
  };

  /* ---- Économétrie appliquée : régression sur discontinuité et fenêtre ---- */
  F['rdd-fenetre'] = function (fig) {
    var seed = 2, n = 400, X, Y;
    function tirer() {
      var R = S.rng(seed), E = normales(seed + 1, n); X = []; Y = [];
      for (var i = 0; i < n; i++) { var x = -6 + 12 * R.u(); X.push(x); Y.push(6 + 0.3 * x + 0.02 * x * x * x + (x >= 0 ? 1 : 0) + 1.2 * E[i]); }
    }
    function droite(xs, ys, ws) {
      var sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
      xs.forEach(function (x, i) { var w = ws[i]; sw += w; sx += w * x; sy += w * ys[i]; sxx += w * x * x; sxy += w * x * ys[i]; });
      var b = (sw * sxy - sx * sy) / (sw * sxx - sx * sx); return { a: (sy - b * sx) / sw, b: b };
    }
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Effet estimé au seuil</div><div class="fi-grand" data-e style="font-size:26px"></div><div class="fi-petit">Vrai effet : 1 · observations utilisées</div><div class="fi-grand" data-n style="font-size:26px"></div>');
    var hh = curseur(c, 'Fenêtre h (points de part et d’autre du seuil)', 0.5, 6, 2, 0.5);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var h = hh.v(); hh.aff(fr(h, 1)); vider(z);
      var R = repere(z, { x: [-6, 6], y: [-2, 14], xt: [-6, -3, 0, 3, 6], yt: [0, 4, 8, 12], xf: function (v) { return fr(v + 10, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'note à l’examen', label: 'Régression sur discontinuité' });
      R.svg.style.width = '100%';
      el('rect', { x: R.X(-h), y: R.Y(14), width: R.X(h) - R.X(-h), height: R.Y(-2) - R.Y(14), fill: 'rgba(36,72,199,.06)' }, R.g);
      el('line', { x1: R.X(0), x2: R.X(0), y1: R.Y(-2), y2: R.Y(14), stroke: GRIS, 'stroke-dasharray': '4 4' }, R.g);
      X.forEach(function (x, i) { el('circle', { cx: R.X(x), cy: R.Y(Y[i]), r: 2.5, fill: Math.abs(x) < h ? (x >= 0 ? ROUGE : BLEU) : '#c9ccd4' }, R.g); });
      var res = [-1, 1].map(function (cote) {
        var xs = [], ys = [], ws = [];
        X.forEach(function (x, i) { if (Math.abs(x) < h && (cote > 0 ? x >= 0 : x < 0)) { xs.push(x); ys.push(Y[i]); ws.push(1 - Math.abs(x) / h); } });
        var d = xs.length > 2 ? droite(xs, ys, ws) : { a: NaN, b: 0 };
        if (isFinite(d.a)) el('path', { d: chemin([[0, d.a], [cote * h, d.a + d.b * cote * h]], R.X, R.Y), stroke: cote > 0 ? ROUGE : BLEU, 'stroke-width': 3, fill: 'none' }, R.g);
        return { a: d.a, n: xs.length };
      });
      var vrai = []; for (var k = -60; k <= 60; k++) { var x = k / 10; vrai.push([x, 6 + 0.3 * x + 0.02 * x * x * x + (x >= 0 ? 1 : 0)]); }
      el('path', { d: chemin(vrai.filter(function (p) { return p[0] < 0; }), R.X, R.Y), stroke: NOIR, 'stroke-width': 1, fill: 'none', 'stroke-dasharray': '3 3' }, R.g);
      el('path', { d: chemin(vrai.filter(function (p) { return p[0] >= 0; }), R.X, R.Y), stroke: NOIR, 'stroke-width': 1, fill: 'none', 'stroke-dasharray': '3 3' }, R.g);
      c.querySelector('[data-e]').textContent = isFinite(res[1].a - res[0].a) ? fr(res[1].a - res[0].a, 2) : '—';
      c.querySelector('[data-n]').textContent = res[0].n + res[1].n;
    }
    lien([hh.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); tirer(); update(); });
    tirer(); update();
    caption(fig, 'Les élèves dont la note atteint 10 reçoivent une bourse, qui augmente d’un point leur note de l’année suivante. La relation entre les deux notes (en pointillés noirs) n’est pas linéaire. On ajuste une droite de chaque côté du seuil, sur les seules observations de la fenêtre (en couleur), en pondérant davantage les plus proches ; l’effet estimé est l’écart entre les deux droites au seuil. Une fenêtre étroite donne une estimation sans biais mais variable ; une fenêtre large, une estimation précise mais biaisée par la courbure.');
  };

  /* ---- Économétrie : biais des MCO sous endogénéité et variables instrumentales ---- */
  F['vi-biais'] = function (fig) {
    var seed = 4, n = 200, b = 1;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Pente des moindres carrés</div><div class="fi-grand" data-m style="font-size:26px"></div><div class="fi-petit">Pente des variables instrumentales</div><div class="fi-grand" data-v style="font-size:26px"></div><div class="fi-petit">Vraie pente : 1</div>');
    var rho = curseur(c, 'Corrélation entre X et la perturbation', -0.8, 0.8, 0.5, 0.1);
    var force = curseur(c, 'Force de l’instrument (corrélation entre Z et X)', 0.05, 0.9, 0.6, 0.05);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var r = rho.v(), f = force.v(); rho.aff(fr(r, 1)); force.aff(fr(f, 2)); vider(z);
      var E = normales(seed, 3 * n), x = [], y = [], zz = [];
      for (var i = 0; i < n; i++) {
        var zi = E[i], u = E[n + i], v = E[2 * n + i];
        var xi = f * zi + Math.sqrt(1 - f * f) * (r * u + Math.sqrt(1 - r * r) * v);
        zz.push(zi); x.push(xi); y.push(b * xi + u);
      }
      var mx = moyenne(x), my = moyenne(y), mz = moyenne(zz), sxy = 0, sxx = 0, szy = 0, szx = 0;
      for (i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) * (x[i] - mx); szy += (zz[i] - mz) * (y[i] - my); szx += (zz[i] - mz) * (x[i] - mx); }
      var bm = sxy / sxx, bv = szy / szx;
      var R = repere(z, { x: [-3.5, 3.5], y: [-5, 5], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [-4, -2, 0, 2, 4], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'X', label: 'Nuage de points, vraie droite, droite des MCO et droite des variables instrumentales' });
      R.svg.style.width = '100%';
      x.forEach(function (xi, i) { el('circle', { cx: R.X(xi), cy: R.Y(y[i]), r: 2.5, fill: '#c9ccd4' }, R.g); });
      [[b, my - b * mx, NOIR, '5 4'], [bm, my - bm * mx, ROUGE, ''], [bv, my - bv * mx, BLEU, '']].forEach(function (d) {
        el('path', { d: chemin([[-3.5, d[1] - 3.5 * d[0]], [3.5, d[1] + 3.5 * d[0]]], R.X, R.Y), stroke: d[2], 'stroke-width': 2.5, fill: 'none', 'stroke-dasharray': d[3] }, R.g);
      });
      c.querySelector('[data-m]').textContent = fr(bm, 3);
      c.querySelector('[data-v]').textContent = isFinite(bv) && Math.abs(bv) < 100 ? fr(bv, 3) : '—';
    }
    lien([rho.inp, force.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'On simule 200 observations de Y = X + u, où X est corrélée avec la perturbation u. La droite des moindres carrés (en rouge) s’écarte de la vraie droite (en pointillés noirs) d’autant plus que cette corrélation est forte, quelle que soit la taille de l’échantillon. L’instrument Z, corrélé avec X mais pas avec u, donne la pente des variables instrumentales (en bleu), <b>Cov</b>(Z, Y)/<b>Cov</b>(Z, X), proche de la vraie. Avec un instrument faible, cette pente devient très instable d’un échantillon à l’autre.');
  };

  /* ---- Économétrie : convergence de l'estimateur des MCO ---- */
  F['mco-convergence'] = function (fig) {
    var seed = 6, M = 400;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Écart-type des 400 estimations de la pente</div><div class="fi-grand" data-s style="font-size:26px"></div><div class="fi-petit">Écart-type théorique σ/(σₓ√n)</div><div class="fi-grand" data-t style="font-size:26px"></div>');
    var nn = curseur(c, 'Taille de l’échantillon n', 10, 1000, 20, 10);
    var loi = choixListe(c, 'Loi des perturbations', ['normale', 'uniforme', 'exponentielle centrée']);
    var nouveau = bouton(c, 'Nouvelles simulations →');
    function update() {
      var n = nn.v(), L = +loi.value; nn.aff(n); vider(z);
      var R0 = S.rng(seed), est = [];
      for (var m = 0; m < M; m++) {
        var sx = 0, sy = 0, sxx = 0, sxy = 0;
        for (var i = 0; i < n; i++) {
          var x = R0.normal(), u = L === 0 ? R0.normal() : L === 1 ? Math.sqrt(12) * (R0.u() - 0.5) : -Math.log(1 - R0.u()) - 1, y = 2 + x + u;
          sx += x; sy += y; sxx += x * x; sxy += x * y;
        }
        est.push((n * sxy - sx * sy) / (n * sxx - sx * sx));
      }
      var sd = 1 / Math.sqrt(n), hi = Math.max(2, Math.ceil(1.25 * phi(0) / sd)), pts = [];
      var R = repere(z, { x: [0, 2], y: [0, hi], xt: [0, 0.5, 1, 1.5, 2], yt: graduations(0, hi, 4), xf: function (v) { return fr(v, 1); }, yf: function (v) { return fr(v, 0); }, xl: 'pente estimée', label: 'Distribution des 400 estimations de la pente' });
      R.svg.style.width = '100%';
      histogramme(R.g, R.X, R.Y, est, 0, 2, n > 200 ? 0.01 : 0.04, 'rgba(36,72,199,.55)');
      for (var k = 0; k <= 400; k++) { var v = k / 200; pts.push([v, phi((v - 1) / sd) / sd]); }
      el('path', { d: chemin(pts, R.X, R.Y), fill: 'none', stroke: ROUGE, 'stroke-width': 2 }, R.g);
      el('line', { x1: R.X(1), x2: R.X(1), y1: R.Y(0), y2: R.Y(hi), stroke: NOIR, 'stroke-dasharray': '4 4' }, R.g);
      c.querySelector('[data-s]').textContent = fr(Math.sqrt(varEmp(est)), 3);
      c.querySelector('[data-t]').textContent = fr(sd, 3);
    }
    lien([nn.inp, loi], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'On estime 400 fois la pente du modèle Y = 2 + X + u sur des échantillons de taille n. L’histogramme se resserre autour de la vraie pente, 1, à la vitesse 1/√n : l’estimateur est convergent. Il se rapproche aussi de la loi normale (courbe rouge) quelle que soit la loi des perturbations, même asymétrique : c’est ce que garantit le théorème central limite, qui justifie les tests asymptotiques.');
  };

  /* ---- Économétrie, chapitre 1 : une matrice 2 × 2 transforme le carré unité ---- */
  F['matrice-aire'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Déterminant ad − bc</div><div class="fi-grand" data-d style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var A = [curseur(c, 'a', -2, 2, 1.5, 0.1), curseur(c, 'b', -2, 2, 0.5, 0.1), curseur(c, 'c', -2, 2, 0.3, 0.1), curseur(c, 'd', -2, 2, 1, 0.1)];
    function update() {
      var a = A[0].v(), b = A[1].v(), cc = A[2].v(), d = A[3].v(); A.forEach(function (q) { q.aff(fr(q.v(), 1)); }); vider(z);
      var R = repere(z, { x: [-3, 3], y: [-3, 3], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [-3, -2, -1, 0, 1, 2, 3], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, label: 'Image du carré unité par la matrice' });
      R.svg.style.width = '100%';
      el('line', { x1: R.X(-3), x2: R.X(3), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4' }, R.g);
      el('line', { x1: R.X(0), x2: R.X(0), y1: R.Y(-3), y2: R.Y(3), stroke: '#c9ccd4' }, R.g);
      el('path', { d: chemin([[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], R.X, R.Y), fill: 'rgba(138,143,155,.12)', stroke: GRIS, 'stroke-dasharray': '4 4' }, R.g);
      var det = a * d - b * cc;
      el('path', { d: chemin([[0, 0], [a, cc], [a + b, cc + d], [b, d], [0, 0]], R.X, R.Y), fill: det >= 0 ? 'rgba(36,72,199,.18)' : 'rgba(179,38,30,.18)', stroke: det >= 0 ? BLEU : ROUGE, 'stroke-width': 2 }, R.g);
      el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(a), y2: R.Y(cc), stroke: BLEU, 'stroke-width': 3 }, R.g);
      el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(b), y2: R.Y(d), stroke: ORANGE, 'stroke-width': 3 }, R.g);
      var tr = a + d, disc = tr * tr - 4 * det;
      if (disc >= 0) {
        [(tr + Math.sqrt(disc)) / 2, (tr - Math.sqrt(disc)) / 2].forEach(function (l) {
          var vx = Math.abs(b) > 1e-9 ? b : (Math.abs(l - a) > 1e-9 ? 0 : 1), vy = Math.abs(b) > 1e-9 ? l - a : (Math.abs(l - a) > 1e-9 ? 1 : 0);
          if (Math.abs(b) <= 1e-9 && Math.abs(cc) > 1e-9 && Math.abs(l - d) <= 1e-9) { vx = l - d; vy = cc; }
          var nv = Math.sqrt(vx * vx + vy * vy) || 1;
          el('path', { d: chemin([[-4 * vx / nv, -4 * vy / nv], [4 * vx / nv, 4 * vy / nv]], R.X, R.Y), stroke: VERT, 'stroke-width': 1.2, 'stroke-dasharray': '6 4', fill: 'none' }, R.g);
        });
      }
      c.querySelector('[data-d]').textContent = fr(det, 2);
      c.querySelector('[data-st]').textContent = (Math.abs(det) < 1e-9 ? 'Déterminant nul : le carré est aplati sur une droite, la matrice n’est pas inversible. ' : det < 0 ? 'Déterminant négatif : l’orientation est inversée. ' : '') + (disc >= 0 ? 'Valeurs propres réelles : ' + fr((tr + Math.sqrt(disc)) / 2, 2) + ' et ' + fr((tr - Math.sqrt(disc)) / 2, 2) + ' ; leurs directions propres sont en vert.' : 'Pas de valeur propre réelle : la matrice fait tourner le plan.');
    }
    lien(A.map(function (q) { return q.inp; }), update);
    update();
    caption(fig, 'La matrice de coefficients a, b, c, d envoie le carré unité (en gris) sur un parallélogramme, construit sur ses deux colonnes (en bleu et en orange). L’aire du parallélogramme est la valeur absolue du déterminant, et son signe indique si l’orientation est conservée. Les droites vertes sont les directions propres : les vecteurs qu’elles portent sont seulement dilatés par la matrice, du facteur égal à la valeur propre.');
  };

  /* ---- Économétrie, chapitre 1 : dérivée, sécante et tangente ---- */
  F['derivee-tangente'] = function (fig) {
    var FCT = [['x²', function (x) { return x * x; }, function (x) { return 2 * x; }], ['exp(x)', Math.exp, Math.exp], ['ln(x)', Math.log, function (x) { return 1 / x; }], ['√x', Math.sqrt, function (x) { return 0.5 / Math.sqrt(x); }]];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Pente de la sécante (f(a + h) − f(a))/h</div><div class="fi-grand" data-s style="font-size:26px"></div><div class="fi-petit">Dérivée f′(a)</div><div class="fi-grand" data-d style="font-size:26px"></div>');
    var ch = choixListe(c, 'Fonction', FCT.map(function (f) { return f[0]; }));
    var aa = curseur(c, 'Point a', 0.2, 2.5, 1, 0.1), hh = curseur(c, 'Pas h', -1, 1.5, 1, 0.05);
    function update() {
      var f = FCT[+ch.value], a = aa.v(), h = hh.v(); if (Math.abs(h) < 1e-6) h = 1e-6; if (a + h <= 0.05 && +ch.value >= 2) h = 0.05 - a;
      aa.aff(fr(a, 2)); hh.aff(fr(h, 2)); vider(z);
      var lo = -1, hi = +ch.value === 1 ? 14 : 7;
      var R = repere(z, { x: [0, 3], y: [lo, hi], xt: [0, 1, 2, 3], yt: graduations(lo, hi, 4), xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'x', label: 'Courbe, sécante et tangente' });
      R.svg.style.width = '100%';
      var pts = []; for (var k = 1; k <= 300; k++) { var x = 3 * k / 300; pts.push([x, Math.max(lo - 1, Math.min(hi + 1, f[1](x)))]); }
      el('path', { d: chemin(pts, R.X, R.Y), fill: 'none', stroke: NOIR, 'stroke-width': 2 }, R.g);
      var s = (f[1](a + h) - f[1](a)) / h, d = f[2](a);
      [[s, ROUGE, ''], [d, BLEU, '6 4']].forEach(function (q) { el('path', { d: chemin([[0, f[1](a) - q[0] * a], [3, f[1](a) + q[0] * (3 - a)]], R.X, R.Y), stroke: q[1], 'stroke-width': 2, fill: 'none', 'stroke-dasharray': q[2] }, R.g); });
      el('circle', { cx: R.X(a), cy: R.Y(f[1](a)), r: 5, fill: BLEU }, R.g);
      el('circle', { cx: R.X(a + h), cy: R.Y(f[1](a + h)), r: 5, fill: ROUGE }, R.g);
      c.querySelector('[data-s]').textContent = fr(s, 3);
      c.querySelector('[data-d]').textContent = fr(d, 3);
    }
    lien([ch, aa.inp, hh.inp], update);
    update();
    caption(fig, 'La sécante (en rouge) passe par les points d’abscisses a et a + h de la courbe. Quand le pas h tend vers 0, sa pente tend vers le nombre dérivé f′(a), pente de la tangente (en pointillés bleus). La tangente est la meilleure approximation affine de la fonction au voisinage de a : f(a + h) ≈ f(a) + f′(a) h.');
  };

  /* ---- Économétrie, chapitre 1 : lois usuelles ---- */
  F['lois-usuelles'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Espérance</div><div class="fi-grand" data-e style="font-size:26px"></div><div class="fi-petit">Variance</div><div class="fi-grand" data-v style="font-size:26px"></div>');
    var loi = choixListe(c, 'Loi', ['binomiale B(n, p)', 'Poisson P(λ)', 'normale N(μ, σ²)', 'exponentielle E(λ)']);
    var p1 = curseur(c, 'Premier paramètre', 1, 30, 10, 1), p2 = curseur(c, 'Second paramètre', 0.05, 0.95, 0.3, 0.05);
    function lfact(k) { var s = 0; for (var i = 2; i <= k; i++) s += Math.log(i); return s; }
    function update() {
      var L = +loi.value; vider(z);
      var a = p1.v(), b = p2.v(), esp, vr;
      var R = repere(z, { x: [-1, 31], y: [0, 0.5], xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 0.1, 0.2, 0.3, 0.4, 0.5], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 1); }, xl: 'x', label: 'Loi de probabilité ou densité' });
      R.svg.style.width = '100%';
      if (L === 0 || L === 1) {
        var lam = L === 1 ? a * (0.5 + b) : 0;
        p1.aff(L === 0 ? 'n = ' + a : 'λ = ' + fr(lam, 2)); p2.aff(L === 0 ? 'p = ' + fr(b, 2) : '—');
        for (var k = 0; k <= 30; k++) {
          var pr = L === 0 ? (k > a ? 0 : Math.exp(lfact(a) - lfact(k) - lfact(a - k) + k * Math.log(b) + (a - k) * Math.log(1 - b))) : Math.exp(-lam + k * Math.log(lam) - lfact(k));
          el('rect', { x: R.X(k - 0.3), y: R.Y(Math.min(pr, 0.5)), width: R.X(0.6) - R.X(0), height: R.Y(0) - R.Y(Math.min(pr, 0.5)), fill: BLEU }, R.g);
        }
        esp = L === 0 ? a * b : lam; vr = L === 0 ? a * b * (1 - b) : lam;
      } else {
        var mu = a, sg = 0.5 + 6 * b, l2 = 0.1 + b;
        p1.aff(L === 2 ? 'μ = ' + a : '—'); p2.aff(L === 2 ? 'σ = ' + fr(sg, 2) : 'λ = ' + fr(l2, 2));
        var pts = [];
        for (k = 0; k <= 400; k++) { var x = -1 + 32 * k / 400, d = L === 2 ? phi((x - mu) / sg) / sg : (x < 0 ? 0 : l2 * Math.exp(-l2 * x)); pts.push([x, Math.min(d, 0.52)]); }
        el('path', { d: chemin(pts, R.X, R.Y), fill: 'rgba(36,72,199,.15)', stroke: BLEU, 'stroke-width': 2 }, R.g);
        esp = L === 2 ? mu : 1 / l2; vr = L === 2 ? sg * sg : 1 / (l2 * l2);
      }
      el('line', { x1: R.X(esp), x2: R.X(esp), y1: R.Y(0), y2: R.Y(0.5), stroke: ROUGE, 'stroke-dasharray': '4 4' }, R.g);
      c.querySelector('[data-e]').textContent = fr(esp, 2);
      c.querySelector('[data-v]').textContent = fr(vr, 2);
    }
    lien([loi, p1.inp, p2.inp], update);
    update();
    caption(fig, 'Les curseurs règlent les paramètres de la loi choisie ; le trait rouge marque l’espérance. La loi binomiale B(n, p) compte les succès de n épreuves indépendantes, d’espérance np et de variance np(1 − p) ; la loi de Poisson a une espérance et une variance égales à λ ; la loi normale N(μ, σ²) est symétrique autour de μ ; la loi exponentielle de paramètre λ a pour espérance 1/λ et pour variance 1/λ². Pour n grand, la loi binomiale prend la forme d’une loi normale.');
  };

  /* ---- Économétrie, chapitre 7 : censure et modèle Tobit ---- */
  F['tobit-censure'] = function (fig) {
    var seed = 9, n = 300;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Pente des MCO sur tout l’échantillon</div><div class="fi-grand" data-a style="font-size:24px"></div><div class="fi-petit">Pente des MCO sur les observations positives</div><div class="fi-grand" data-p style="font-size:24px"></div><div class="fi-petit">Vraie pente de la variable latente : 1 · part de zéros</div><div class="fi-grand" data-z style="font-size:24px"></div>');
    var cst = curseur(c, 'Constante de la variable latente', -3, 3, 0, 0.25);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var a0 = cst.v(); cst.aff(fr(a0, 2)); vider(z);
      var R0 = S.rng(seed), X = [], Y = [], zeros = 0;
      for (var i = 0; i < n; i++) { var x = -3 + 6 * R0.u(), ys = a0 + x + 1.5 * R0.normal(); X.push(x); Y.push(Math.max(0, ys)); if (ys <= 0) zeros++; }
      var all = droiteMCO(X, Y), xp = [], yp = [];
      X.forEach(function (x, i) { if (Y[i] > 0) { xp.push(x); yp.push(Y[i]); } });
      var pos = xp.length > 2 ? droiteMCO(xp, yp) : null;
      var R = repere(z, { x: [-3, 3], y: [-4, 8], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [-4, -2, 0, 2, 4, 6, 8], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'x', label: 'Variable censurée en zéro et droites ajustées' });
      R.svg.style.width = '100%';
      el('line', { x1: R.X(-3), x2: R.X(3), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4' }, R.g);
      X.forEach(function (x, i) { el('circle', { cx: R.X(x), cy: R.Y(Y[i]), r: 2.5, fill: Y[i] > 0 ? BLEU : ROUGE, opacity: 0.6 }, R.g); });
      el('path', { d: chemin([[-3, a0 - 3], [3, a0 + 3]], R.X, R.Y), stroke: NOIR, 'stroke-width': 2, 'stroke-dasharray': '5 4', fill: 'none' }, R.g);
      var esp = []; for (var k = 0; k <= 120; k++) { var xx = -3 + 6 * k / 120, zz = (a0 + xx) / 1.5; esp.push([xx, Phi(zz) * (a0 + xx) + 1.5 * phi(zz)]); }
      el('path', { d: chemin(esp, R.X, R.Y), stroke: VERT, 'stroke-width': 2.5, fill: 'none' }, R.g);
      el('path', { d: chemin([[-3, all.a - 3 * all.b], [3, all.a + 3 * all.b]], R.X, R.Y), stroke: ORANGE, 'stroke-width': 2, fill: 'none' }, R.g);
      if (pos) el('path', { d: chemin([[-3, pos.a - 3 * pos.b], [3, pos.a + 3 * pos.b]], R.X, R.Y), stroke: BLEU, 'stroke-width': 2, fill: 'none' }, R.g);
      c.querySelector('[data-a]').textContent = fr(all.b, 3);
      c.querySelector('[data-p]').textContent = pos ? fr(pos.b, 3) : '—';
      c.querySelector('[data-z]').textContent = fr(100 * zeros / n, 0) + ' %';
    }
    lien([cst.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'La variable latente suit la droite en pointillés noirs, de pente 1, mais on n’observe que sa partie positive : les observations censurées (en rouge) sont ramenées à zéro. L’espérance de la variable observée (en vert) n’est pas linéaire. Les moindres carrés sur tout l’échantillon (en orange) et sur les seules observations positives (en bleu) sous-estiment la pente, d’autant plus que la part de zéros est grande ; le maximum de vraisemblance du modèle Tobit corrige ce biais.');
  };

  /* ---- Économétrie, chapitre 7 : droites de régression quantile ---- */
  F['quantile-droites'] = function (fig) {
    var seed = 12, n = 300;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Pentes des quantiles d’ordres 0,1, 0,5 et 0,9</div><div class="fi-grand" data-p style="font-size:22px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var het = curseur(c, 'Hétéroscédasticité (croissance de l’écart-type avec x)', 0, 1, 0.6, 0.1);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function rq(X, Y, tau) {
      var best = null;
      for (var i = 0; i < X.length; i += 3) for (var j = i + 1; j < X.length; j += 3) {
        if (Math.abs(X[j] - X[i]) < 0.2) continue;
        var b = (Y[j] - Y[i]) / (X[j] - X[i]), a = Y[i] - b * X[i], s = 0;
        for (var k = 0; k < X.length; k++) { var u = Y[k] - a - b * X[k]; s += u * (tau - (u < 0 ? 1 : 0)); }
        if (!best || s < best.s) best = { a: a, b: b, s: s };
      }
      return best;
    }
    function update() {
      var h = het.v(); het.aff(fr(h, 1)); vider(z);
      var R0 = S.rng(seed), X = [], Y = [];
      for (var i = 0; i < n; i++) { var x = 10 * R0.u(); X.push(x); Y.push(2 + 0.5 * x + (0.5 + h * x) * R0.normal()); }
      var R = repere(z, { x: [0, 10], y: [-10, 25], xt: [0, 2, 4, 6, 8, 10], yt: [-10, 0, 10, 20], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'x', label: 'Droites de régression quantile' });
      R.svg.style.width = '100%';
      X.forEach(function (x, i) { el('circle', { cx: R.X(x), cy: R.Y(Y[i]), r: 2.3, fill: '#c9ccd4' }, R.g); });
      var res = [0.1, 0.5, 0.9].map(function (t, k) {
        var d = rq(X, Y, t);
        el('path', { d: chemin([[0, d.a], [10, d.a + 10 * d.b]], R.X, R.Y), stroke: [BLEU, NOIR, ROUGE][k], 'stroke-width': 2.5, fill: 'none' }, R.g);
        return d.b;
      });
      var m = droiteMCO(X, Y);
      el('path', { d: chemin([[0, m.a], [10, m.a + 10 * m.b]], R.X, R.Y), stroke: ORANGE, 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '5 4' }, R.g);
      c.querySelector('[data-p]').textContent = res.map(function (b) { return fr(b, 2); }).join(' · ');
      c.querySelector('[data-st]').textContent = h < 0.05 ? 'Perturbations homoscédastiques : les droites sont presque parallèles.' : 'L’écart entre les quantiles extrêmes croît avec x : la dispersion dépend de x.';
    }
    lien([het.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'On simule Y = 2 + 0,5 x + (0,5 + h x) u, où h règle l’hétéroscédasticité. Les droites de régression quantile d’ordres 0,1 (en bleu), 0,5 (en noir) et 0,9 (en rouge) minimisent la perte asymétrique ρτ ; la droite des moindres carrés est en pointillés orange. Sans hétéroscédasticité, les droites sont parallèles et ne diffèrent que par leur constante ; quand la dispersion croît avec x, leurs pentes s’écartent, comme dans le modèle de localisation-échelle.');
  };

  /* ---- Intelligence artificielle : fiabilité d'un agent qui enchaîne des étapes ---- */
  F['agent-fiabilite'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Probabilité de réussir toute la tâche</div><div class="fi-grand" data-p style="font-size:26px"></div><div class="fi-petit">Avec une vérification qui rattrape une partie des erreurs</div><div class="fi-grand" data-v style="font-size:26px"></div>');
    var pp = curseur(c, 'Fiabilité de chaque étape (%)', 80, 99.9, 95, 0.1);
    var nn = curseur(c, 'Nombre d’étapes de la tâche', 1, 50, 10, 1);
    var rr = curseur(c, 'Part des erreurs rattrapées par la vérification (%)', 0, 90, 50, 5);
    function update() {
      var p = pp.v() / 100, n = nn.v(), r = rr.v() / 100; pp.aff(fr(100 * p, 1) + ' %'); nn.aff(n); rr.aff(fr(100 * r, 0) + ' %'); vider(z);
      var pv = p + (1 - p) * r;
      var R = repere(z, { x: [0, 50], y: [0, 1], xt: [0, 10, 20, 30, 40, 50], yt: [0, 0.25, 0.5, 0.75, 1], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(100 * v, 0) + ' %'; }, xl: 'nombre d’étapes', label: 'Probabilité de réussite selon le nombre d’étapes' });
      R.svg.style.width = '100%';
      [[p, ROUGE], [pv, BLEU]].forEach(function (q) {
        var pts = []; for (var k = 0; k <= 50; k++) pts.push([k, Math.pow(q[0], k)]);
        el('path', { d: chemin(pts, R.X, R.Y), fill: 'none', stroke: q[1], 'stroke-width': 2.5 }, R.g);
        el('circle', { cx: R.X(n), cy: R.Y(Math.pow(q[0], n)), r: 5, fill: q[1] }, R.g);
      });
      c.querySelector('[data-p]').textContent = fr(100 * Math.pow(p, n), 1) + ' %';
      c.querySelector('[data-v]').textContent = fr(100 * Math.pow(pv, n), 1) + ' %';
    }
    lien([pp.inp, nn.inp, rr.inp], update);
    update();
    caption(fig, 'Un agent qui enchaîne n étapes indépendantes, réussies chacune avec la probabilité p, mène toute la tâche à bien avec la probabilité pⁿ (en rouge) : avec 95 % de fiabilité par étape, dix étapes ne réussissent ensemble que six fois sur dix. Une étape de vérification qui détecte et corrige une partie des erreurs relève la fiabilité de chaque étape (en bleu). C’est pourquoi les agents utiles découpent la tâche, contrôlent leurs résultats intermédiaires et laissent un humain valider les actions importantes.');
  };

  /* ---- Intelligence artificielle : remplissage de la fenêtre de contexte ---- */
  F['fenetre-contexte'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Tokens utilisés</div><div class="fi-grand" data-u style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var fen = choixListe(c, 'Taille de la fenêtre de contexte', ['8 000 tokens', '32 000 tokens', '128 000 tokens', '1 000 000 de tokens']);
    fen.value = 1;
    var sys = curseur(c, 'Instructions système (tokens)', 0, 4000, 800, 100);
    var doc = curseur(c, 'Documents joints (pages, environ 500 tokens chacune)', 0, 300, 20, 1);
    var tours = curseur(c, 'Échanges déjà menés (environ 600 tokens chacun)', 0, 200, 15, 1);
    var rep = curseur(c, 'Réponse attendue (tokens)', 200, 8000, 1500, 100);
    function update() {
      var W = [8000, 32000, 128000, 1000000][+fen.value], parts = [sys.v(), 500 * doc.v(), 600 * tours.v(), rep.v()];
      sys.aff(sys.v()); doc.aff(doc.v()); tours.aff(tours.v()); rep.aff(rep.v()); vider(z);
      var tot = parts.reduce(function (a, b) { return a + b; }, 0);
      var Wd = 460, H = 170, svg = el('svg', { viewBox: '0 0 ' + Wd + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Occupation de la fenêtre de contexte' }, z);
      svg.style.width = '100%';
      var x0 = 20, larg = 420, cum = 0, cols = [GRIS, VERT, BLEU, ORANGE], noms = ['instructions', 'documents', 'historique', 'réponse'];
      el('rect', { x: x0, y: 40, width: larg, height: 44, fill: '#f3f4f7', stroke: '#c9ccd4' }, svg);
      parts.forEach(function (v, i) {
        var w = Math.min(larg - cum, larg * v / W);
        if (w > 0) el('rect', { x: x0 + cum, y: 40, width: w, height: 44, fill: cols[i], opacity: 0.85 }, svg);
        cum += Math.max(0, w);
        el('rect', { x: x0 + 110 * i, y: 110, width: 12, height: 12, fill: cols[i] }, svg); txt(svg, x0 + 110 * i + 18, 121, noms[i], 'start', { fill: NOIR });
      });
      if (tot > W) txt(svg, x0 + larg, 30, 'dépassement : ' + fr(tot - W, 0) + ' tokens', 'end', { fill: ROUGE, 'font-size': 13 });
      c.querySelector('[data-u]').textContent = fr(tot, 0) + ' / ' + fr(W, 0);
      c.querySelector('[data-st]').textContent = tot > W ? 'La fenêtre est dépassée : il faut résumer l’historique, ne joindre que les passages utiles (recherche augmentée) ou choisir un modèle à fenêtre plus large.' : tot > 0.75 * W ? 'La fenêtre est presque pleine : les informations noyées au milieu d’un long contexte sont moins bien prises en compte.' : 'La requête tient largement dans la fenêtre.';
    }
    lien([fen, sys.inp, doc.inp, tours.inp, rep.inp], update);
    update();
    caption(fig, 'Tout ce que le modèle lit et écrit dans une conversation occupe sa fenêtre de contexte, mesurée en tokens : les instructions système, les documents joints, l’historique des échanges et la réponse elle-même. Au-delà de la fenêtre, les éléments les plus anciens sont tronqués ou la requête est refusée. Chaque token lu est aussi facturé lors d’un usage par API : un long historique coûte à chaque nouvel échange.');
  };

  /* ---- Data mining : pénalisations ridge, lasso et elastic net (régresseurs orthonormés) ---- */
  F['penalisation'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Variables retenues</div><div class="fi-grand" data-k style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var meth = choixListe(c, 'Pénalité', ['ridge', 'lasso', 'elastic net (moitié-moitié)']);
    meth.value = 1;
    var lam = curseur(c, 'Paramètre de pénalité λ', 0, 6, 1, 0.1);
    var B = [2.4, -1.6, 1.1, 0.6, -0.35, 0.15];
    function update() {
      var L = lam.v(), m = +meth.value, a = [0, 1, 0.5][m]; lam.aff(fr(L, 1)); vider(z);
      var P = B.map(function (b) { var s = (b > 0 ? 1 : -1) * Math.max(Math.abs(b) - a * L / 2, 0); return s / (1 + (1 - a) * L); });
      var R = repere(z, { x: [0, 6], y: [-2, 3], xt: [], yt: [-2, -1, 0, 1, 2, 3], yf: function (v) { return fr(v, 0); }, label: 'Coefficients des moindres carrés et coefficients pénalisés' });
      R.svg.style.width = '100%';
      el('line', { x1: R.X(0), x2: R.X(6), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4' }, R.g);
      B.forEach(function (b, i) {
        var x = i + 0.5;
        el('rect', { x: R.X(x - 0.38), y: R.Y(Math.max(b, 0)), width: R.X(0.36) - R.X(0), height: Math.abs(R.Y(b) - R.Y(0)), fill: '#d9dce3' }, R.g);
        el('rect', { x: R.X(x + 0.02), y: R.Y(Math.max(P[i], 0)), width: R.X(0.36) - R.X(0), height: Math.max(Math.abs(R.Y(P[i]) - R.Y(0)), P[i] === 0 ? 0 : 1), fill: BLEU }, R.g);
        txt(R.svg, R.X(x), R.h - R.mb + 18, 'b' + (i + 1));
      });
      var k = P.filter(function (v) { return v !== 0; }).length;
      c.querySelector('[data-k]').textContent = k + ' / 6';
      c.querySelector('[data-st]').textContent = m === 0 ? 'La régression ridge réduit chaque coefficient dans la même proportion, sans en annuler aucun.' : m === 1 ? 'Le lasso retranche λ/2 à chaque valeur absolue : les coefficients plus petits que ce seuil sont annulés.' : 'L’elastic net annule les plus petits coefficients, comme le lasso, et réduit les autres, comme la régression ridge.';
    }
    lien([meth, lam.inp], update);
    update();
    caption(fig, 'Avec des variables explicatives orthonormées, chaque coefficient pénalisé (en bleu) se déduit du coefficient des moindres carrés (en gris). La régression ridge le divise par 1 + λ ; le lasso le rapproche de 0 de λ/2 et l’annule s’il est plus petit que ce seuil ; l’elastic net, qui partage la pénalité entre les deux, fait les deux à la fois. Quand λ augmente, le lasso retient de moins en moins de variables.');
  };

  /* ---- Data mining : DBSCAN sur deux demi-lunes et six points isolés ---- */
  F['dbscan'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Classes</div><div class="fi-grand" data-k style="font-size:26px"></div><div class="fi-petit">Points de bruit</div><div class="fi-grand" data-b style="font-size:26px"></div>');
    var eps = curseur(c, 'Rayon ε', 0.05, 0.6, 0.2, 0.01);
    var mm = curseur(c, 'Nombre minimal de points m', 2, 12, 5, 1);
    var pts = [], k;
    for (k = 0; k < 100; k++) { var t = Math.PI * k / 99; pts.push([Math.cos(t) + 0.06 * Math.sin(37 * t), Math.sin(t) + 0.06 * Math.sin(53 * t)]); }
    for (k = 0; k < 100; k++) { var u = Math.PI * k / 99; pts.push([1 - Math.cos(u) + 0.06 * Math.sin(41 * u), 0.5 - Math.sin(u) + 0.06 * Math.sin(29 * u)]); }
    [[-1.2, -0.8], [2.3, 1.1], [0.5, 1.6], [1.6, -0.9], [-0.6, 0.6], [2.4, -0.2]].forEach(function (q) { pts.push(q); });
    var n = pts.length, D = [];
    for (var i = 0; i < n; i++) { D.push([]); for (var j = 0; j < n; j++) D[i].push(Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1])); }
    var COUL = [BLEU, ORANGE, VERT, ROUGE, '#7b4fb8', '#0f8b8d', '#a0522d', '#c2185b'];
    function update() {
      var e = eps.v(), m = mm.v(); eps.aff(fr(e, 2)); mm.aff(m); vider(z);
      var vois = [], cl = new Array(n).fill(-1), central = [], nc = 0;
      for (var i = 0; i < n; i++) { vois.push([]); for (var j = 0; j < n; j++) if (D[i][j] <= e) vois[i].push(j); central.push(vois[i].length >= m); }
      for (i = 0; i < n; i++) {
        if (!central[i] || cl[i] >= 0) continue;
        var pile = [i]; cl[i] = nc;
        while (pile.length) { var q = pile.pop(); if (!central[q]) continue; vois[q].forEach(function (r) { if (cl[r] < 0) { cl[r] = nc; pile.push(r); } }); }
        nc++;
      }
      var R = repere(z, { x: [-1.5, 2.6], y: [-1.1, 1.8], xt: [-1, 0, 1, 2], yt: [-1, 0, 1], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, label: 'Classes trouvées par DBSCAN' });
      R.svg.style.width = '100%';
      var nb = 0;
      pts.forEach(function (q, i) {
        if (cl[i] < 0) { nb++; el('path', { d: 'M' + (R.X(q[0]) - 4) + ' ' + (R.Y(q[1]) - 4) + 'l8 8m0 -8l-8 8', stroke: GRIS, 'stroke-width': 1.6 }, R.g); }
        else el('circle', { cx: R.X(q[0]), cy: R.Y(q[1]), r: central[i] ? 3.6 : 2.4, fill: COUL[cl[i] % COUL.length], opacity: central[i] ? 0.9 : 0.55 }, R.g);
      });
      c.querySelector('[data-k]').textContent = nc;
      c.querySelector('[data-b]').textContent = nb;
    }
    lien([eps.inp, mm.inp], update);
    update();
    caption(fig, 'Un point est central si au moins m points, lui compris, se trouvent à une distance au plus ε ; une classe réunit des points centraux voisins de proche en proche et les points de bord qui les entourent (petits disques). Les croix grises sont le bruit. Avec ε = 0,2 et m = 5, DBSCAN retrouve les deux demi-lunes et isole presque tous les points isolés ; un ε trop petit morcelle les demi-lunes, un ε trop grand les fusionne.');
  };

  /* ---- Intelligence artificielle : la chaîne de déploiement GitHub, GitHub Actions, Render ---- */
  F['deploiement'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Ce qui se passe</div><div class="fi-petit" data-st style="margin-top:6px;color:#1D1B18;font-size:14px;line-height:1.5"></div><div class="fi-petit" style="margin-top:12px">Que faire ?</div><div class="fi-petit" data-r style="margin-top:6px;color:#1D1B18;font-size:14px;line-height:1.5"></div>');
    var sc = choixListe(c, 'Situation', ['un commit est envoyé sur main', 'le robot s’exécute', 'Build failed sur Render', 'jeton de Render expiré', 'collectes arrêtées', 'premier visiteur après un long calme']);
    c.insertBefore(sc.parentNode, c.firstChild); sc.parentNode.style.marginBottom = '14px';
    var noms = [['Poste local', 'modifier, tester'], ['Dépôt GitHub', 'branche main'], ['Render', 'construire, démarrer'], ['GitHub Actions', 'toutes les 15 min'], ['Release', 'base compressée'], ['Site en ligne', 'lit la base']];
    var arcs = [[0, 1], [1, 2], [2, 5], [1, 3], [3, 4], [4, 5]];
    var CAS = [
      { on: [0, 1, 2, 5], a: [0, 1, 2], st: 'git push envoie le commit sur main ; Render récupère le code, le construit et redémarre le site en quelques minutes. La collecte suivante du robot utilisera aussi le nouveau code ; les données, rangées dans la release, ne sont pas touchées.', r: 'Rien : vérifier la page en ligne et les journaux du service.' },
      { on: [1, 3, 4, 5], a: [3, 4, 5], st: 'Le runner récupère le code du dépôt et la base de la release, collecte et analyse les sources, puis republie la base. Le site télécharge la nouvelle base au plus tard cinq minutes plus tard.', r: 'Rien : chaque exécution apparaît en vert dans l’onglet Actions.' },
      { on: [0, 1], a: [0, 1], ko: 2, st: 'Une dépendance est introuvable ou la version de Python ne convient pas : la construction échoue et le nouveau déploiement n’a pas lieu. Le site continue de servir le dernier déploiement réussi.', r: 'Lire le journal de construction, vérifier requirements.txt et PYTHON_VERSION, puis envoyer un commit correctif.' },
      { on: [1, 3, 4, 2], a: [3, 4], ko: 5, st: 'Les journaux de Render affichent une erreur 401 ou 403 : le site ne peut plus télécharger la base. Il ne dispose au mieux que de sa dernière copie, perdue à la prochaine mise en veille.', r: 'Créer un nouveau jeton et le remplacer dans l’onglet Environment du service, jamais dans le code.' },
      { on: [1, 2, 4, 5], a: [2, 5], ko: 3, st: 'Après soixante jours sans activité dans le dépôt, ou dans une copie dont les workflows n’ont pas été activés, les exécutions programmées sont suspendues : la release n’est plus mise à jour et le site affiche des données figées.', r: 'Réactiver le workflow dans l’onglet Actions, puis lancer une exécution à la main.' },
      { on: [2, 4, 5], a: [2, 5], att: 2, st: 'Le service gratuit s’est mis en veille après quinze minutes sans visite et ses fichiers ont été effacés. Il redémarre, télécharge la dernière base et répond au bout d’environ une minute.', r: 'Rien : c’est une caractéristique de l’offre gratuite, non une panne.' }];
    var POS = [[14, 26], [170, 26], [326, 26], [170, 150], [170, 274], [326, 274]], uid = ++NUMFIG;
    function update() {
      var k = +sc.value, C = CAS[k]; vider(z);
      var W = 480, H = 340, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Chaîne de déploiement' }, z);
      svg.style.width = '100%';
      var def = el('defs', {}, svg);
      [['fl-b', BLEU], ['fl-g', '#c9ccd4']].forEach(function (m) {
        var mk = el('marker', { id: m[0] + uid, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, def);
        el('path', { d: 'M0 0L10 5L0 10z', fill: m[1] }, mk);
      });
      function centre(i) { return [POS[i][0] + 70, POS[i][1] + 26]; }
      arcs.forEach(function (a, n) {
        var p = centre(a[0]), q = centre(a[1]), dx = q[0] - p[0], dy = q[1] - p[1];
        var x1 = p[0] + (dx ? Math.sign(dx) * 70 : 0), y1 = p[1] + (dy ? Math.sign(dy) * 26 : 0), x2 = q[0] - (dx ? Math.sign(dx) * 70 : 0), y2 = q[1] - (dy ? Math.sign(dy) * 26 : 0);
        var actif = C.a.indexOf(n) >= 0, d = 'M' + x1 + ' ' + y1 + ' L' + (x2 - (dx ? Math.sign(dx) * 2 : 0)) + ' ' + (y2 - (dy ? Math.sign(dy) * 2 : 0));
        el('path', { d: d, fill: 'none', stroke: actif ? BLEU : '#c9ccd4', 'stroke-width': actif ? 2.5 : 1.5, 'marker-end': 'url(#' + (actif ? 'fl-b' : 'fl-g') + uid + ')' }, svg);
      });
      noms.forEach(function (nm, i) {
        var x = POS[i][0], y = POS[i][1], on = C.on.indexOf(i) >= 0, ko = C.ko === i, att = C.att === i;
        var fond = ko ? ROUGE : att ? ORANGE : on ? '#dfe6fb' : '#f3f4f7', trait = ko ? ROUGE : att ? ORANGE : on ? BLEU : '#c9ccd4', coul = ko || att ? '#fff' : on ? NOIR : GRIS;
        el('rect', { x: x, y: y, width: 140, height: 52, rx: 10, fill: fond, stroke: trait, 'stroke-width': 1.5 }, svg);
        txt(svg, x + 70, y + 23, nm[0], 'middle', { fill: coul, 'font-size': 13, 'font-weight': 600 });
        txt(svg, x + 70, y + 40, nm[1], 'middle', { fill: coul, 'font-size': 11 });
      });
      c.querySelector('[data-st]').textContent = C.st;
      c.querySelector('[data-r]').textContent = C.r;
    }
    lien([sc], update);
    update();
    caption(fig, 'Le dépôt GitHub alimente deux circuits. Chaque commit envoyé sur main redéploie le site sur Render ; toutes les quinze minutes, GitHub Actions collecte et analyse les sources, puis dépose la base dans la release, que le site télécharge et se contente de lire. Choisir une situation montre le circuit en jeu, en bleu, et le maillon en panne, en rouge : c’est le deuxième réflexe de diagnostic, localiser la panne sur la chaîne.');
  };

  /* ---- Intelligence artificielle : les poids d'attention d'une phrase ---- */
  F['attention'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Token le plus consulté</div><div class="fi-grand" data-m style="font-size:24px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var mots = 'Le|chat|a|mangé|la|souris|,|puis|il|dort'.split('|');
    var q = choixListe(c, 'Token qui interroge', mots);
    q.value = 8;
    var masque = choixListe(c, 'Masque causal', ['oui', 'non']);
    var net = curseur(c, 'Netteté des scores', 0.2, 3, 1, 0.1);
    // scores illustratifs : chaque ligne donne les scores d'un token pour tous les autres
    var S = [
      [2, 0.5, 0, 0, 0, 0, 0, 0, 0, 0], [1.5, 2, 0, 0.5, 0, 0, 0, 0, 0, 0], [0, 1.5, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 2.5, 1, 1, 0, 1.5, 0, 0, 0, 0], [0, 0, 0, 0.5, 1, 1.5, 0, 0, 0, 0], [0, 1, 0, 2, 1.5, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 1, 1, 0, 0, 0], [0, 0, 0, 1.5, 0, 0.5, 1, 1, 0, 0], [0.5, 3.5, 0, 0.5, 0, 1.5, 0, 0.5, 1, 0.5],
      [0, 2, 0, 1, 0, 0.5, 0, 0.5, 2.5, 1]];
    function update() {
      var i = +q.value, k = net.v(), m = +masque.value === 0; net.aff(fr(k, 1)); vider(z);
      var e = S[i].map(function (x, j) { return (m && j > i) ? 0 : Math.exp(k * x); });
      var tot = e.reduce(function (a, b) { return a + b; }, 0), a = e.map(function (x) { return x / tot; });
      var W = 480, H = 330, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Poids d’attention' }, z);
      svg.style.width = '100%';
      var x0 = 80, larg = 360, h = 26;
      mots.forEach(function (mt, j) {
        var y = 14 + j * 31, bar = larg * a[j];
        txt(svg, x0 - 10, y + 18, mt, 'end', { fill: j === i ? BLEU : NOIR, 'font-size': 14, 'font-weight': j === i ? 700 : 400 });
        el('rect', { x: x0, y: y, width: larg, height: h, fill: '#f3f4f7' }, svg);
        if (m && j > i) { txt(svg, x0 + 8, y + 18, 'masqué', 'start', { fill: GRIS, 'font-size': 12 }); return; }
        el('rect', { x: x0, y: y, width: Math.max(bar, 1), height: h, fill: BLEU, opacity: 0.25 + 0.75 * a[j] / Math.max.apply(null, a) }, svg);
        txt(svg, x0 + Math.max(bar, 1) + 6, y + 18, fr(a[j], 2), 'start', { fill: NOIR, 'font-size': 12 });
      });
      var jm = a.indexOf(Math.max.apply(null, a));
      c.querySelector('[data-m]').textContent = '« ' + mots[jm] + ' »';
      c.querySelector('[data-st]').textContent = i === 8 && jm === 1 ? 'Le pronom « il » puise l’essentiel de son information dans son antécédent, « chat ».' : 'Les poids sont positifs et de somme 1 ; avec le masque causal, un token ne consulte que lui-même et les tokens qui le précèdent.';
    }
    lien([q, masque, net.inp], update);
    update();
    caption(fig, 'Pour le token qui interroge, chaque barre donne le poids d’attention accordé à un token du texte : la fonction softmax transforme les scores en poids positifs de somme 1, et la sortie de l’attention est la moyenne des valeurs pondérée par ces poids. Les scores sont ici fixés à la main pour l’illustration ; dans un modèle, ils sont calculés à partir des requêtes et des clefs apprises. Une netteté plus grande, comme une division par un nombre plus petit que √<i>d</i><sub><i>k</i></sub>, concentre le poids sur le score le plus élevé.');
  };

  /* ---- Intelligence artificielle : un espace de plongements en deux dimensions ---- */
  F['plongements'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Voisins les plus proches (distance)</div><div class="fi-petit" data-v style="margin-top:6px;color:#1D1B18;font-size:15px;line-height:1.7"></div>');
    var mots = 'roi|reine|homme|femme|prince|princesse|Paris|France|Rome|Italie|chat|chien'.split('|');
    var P = [[1.0, 3.0], [2.7, 3.1], [1.0, 0.8], [2.6, 0.8], [0.5, 2.2], [2.2, 2.1], [-3.2, 2.8], [-3.2, 0.8], [-1.5, 2.7], [-1.6, 0.6], [0.4, -2.4], [1.4, -2.9]];
    var ch = choixListe(c, 'Mot choisi', mots);
    var ana = choixListe(c, 'Analogie', ['aucune', 'roi − homme + femme', 'Paris − France + Italie']);
    function fleche(R, a, b, coul, pointille) {
      var x1 = R.X(a[0]), y1 = R.Y(a[1]), x2 = R.X(b[0]), y2 = R.Y(b[1]), t = Math.atan2(y2 - y1, x2 - x1), r = 7;
      el('line', { x1: x1, y1: y1, x2: x2 - r * Math.cos(t), y2: y2 - r * Math.sin(t), stroke: coul, 'stroke-width': 2, 'stroke-dasharray': pointille ? '5 4' : '' }, R.g);
      el('path', { d: 'M' + (x2 - r * Math.cos(t)) + ',' + (y2 - r * Math.sin(t)) + ' l' + (-9 * Math.cos(t - 0.4)) + ',' + (-9 * Math.sin(t - 0.4)) + ' m' + (9 * Math.cos(t - 0.4)) + ',' + (9 * Math.sin(t - 0.4)) + ' l' + (-9 * Math.cos(t + 0.4)) + ',' + (-9 * Math.sin(t + 0.4)), stroke: coul, 'stroke-width': 2, fill: 'none' }, R.g);
    }
    function update() {
      var k = +ch.value, A = +ana.value; vider(z);
      var R = repere(z, { x: [-4, 4], y: [-4, 4], xt: [-4, -2, 0, 2, 4], yt: [-4, -2, 0, 2, 4], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, label: 'Plongements en deux dimensions' });
      R.svg.style.width = '100%';
      var cible = P[k], tr = null;
      if (A === 1) tr = [0, 2, 3];
      if (A === 2) tr = [6, 7, 9];
      if (tr) cible = [P[tr[0]][0] - P[tr[1]][0] + P[tr[2]][0], P[tr[0]][1] - P[tr[1]][1] + P[tr[2]][1]];
      var d = P.map(function (v) { return Math.hypot(v[0] - cible[0], v[1] - cible[1]); });
      if (tr) { fleche(R, P[tr[1]], P[tr[2]], BLEU, false); fleche(R, P[tr[0]], cible, ROUGE, true); }
      P.forEach(function (v, j) {
        var col = (j === k && !A) ? ROUGE : d[j] < 1.2 ? BLEU : GRIS;
        el('circle', { cx: R.X(v[0]), cy: R.Y(v[1]), r: 5, fill: col }, R.g);
        txt(R.svg, R.X(v[0]) + 7, R.Y(v[1]) - 6, mots[j], 'start', { fill: NOIR, 'font-size': 12 });
      });
      if (A) el('circle', { cx: R.X(cible[0]), cy: R.Y(cible[1]), r: 7, fill: 'none', stroke: ROUGE, 'stroke-width': 2 }, R.g);
      var ordre = mots.map(function (m, j) { return j; }).filter(function (j) { return A ? tr.indexOf(j) < 0 : j !== k; }).sort(function (a, b) { return d[a] - d[b]; }).slice(0, 4);
      c.querySelector('[data-v]').innerHTML = ordre.map(function (j) { return mots[j] + ' : ' + fr(d[j], 2); }).join('<br>');
    }
    lien([ch, ana], update);
    update();
    caption(fig, 'Les plongements réels comptent des milliers de dimensions ; on les représente ici en deux dimensions, avec des positions choisies pour l’illustration. Les mots employés dans des contextes semblables sont voisins ; dans un modèle, la proximité se mesure le plus souvent par la similarité cosinus, qui compare les directions des vecteurs, alors que le plan permet simplement de lire les distances. Les analogies se lisent comme des déplacements : la flèche bleue va de homme à femme, et la même flèche, reportée depuis roi, tombe près de reine ; de même, Paris − France + Italie tombe près de Rome.');
  };

  /* ---- Outils communs aux figures des chapitres d'économétrie appliquée ---- */
  function resoudre(Am, v) {
    var k = v.length, A = Am.map(function (r, i) { return r.slice().concat([v[i]]); }), i, j, r;
    for (i = 0; i < k; i++) {
      var p = i; for (r = i + 1; r < k; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
      var t = A[i]; A[i] = A[p]; A[p] = t;
      for (r = 0; r < k; r++) if (r !== i) { var f = A[r][i] / A[i][i]; for (j = i; j <= k; j++) A[r][j] -= f * A[i][j]; }
    }
    return A.map(function (row, i2) { return row[k] / row[i2]; });
  }
  /* régression binaire par la méthode de Newton : lien 'probit' ou 'logit' */
  function binaire(X, d, lienB) {
    var k = X[0].length, b = new Array(k).fill(0);
    for (var it = 0; it < 30; it++) {
      var g = new Array(k).fill(0), H = [], a, c;
      for (a = 0; a < k; a++) H.push(new Array(k).fill(0));
      X.forEach(function (x, i) {
        var s = 0; for (a = 0; a < k; a++) s += x[a] * b[a];
        var P, w, r;
        if (lienB === 'logit') { P = 1 / (1 + Math.exp(-s)); w = P * (1 - P); r = d[i] - P; }
        else { P = Math.min(Math.max(Phi(s), 1e-10), 1 - 1e-10); var f = phi(s); w = f * f / (P * (1 - P)); r = (d[i] - P) * f / (P * (1 - P)); }
        for (a = 0; a < k; a++) { g[a] += r * x[a]; for (c = 0; c < k; c++) H[a][c] += w * x[a] * x[c]; }
      });
      var pas = resoudre(H, g), m = 0;
      for (a = 0; a < k; a++) { b[a] += pas[a]; m = Math.max(m, Math.abs(pas[a])); }
      if (m < 1e-9) break;
    }
    return b;
  }
  /* projection sur le simplexe (poids positifs de somme 1) */
  function simplexe(v) {
    var u = v.slice().sort(function (a, b) { return b - a; }), s = 0, t = 0;
    for (var i = 0; i < u.length; i++) { s += u[i]; var tt = (s - 1) / (i + 1); if (u[i] - tt > 0) t = tt; }
    return v.map(function (x) { return Math.max(0, x - t); });
  }
  /* poids du contrôle synthétique : moindres carrés sous contrainte, par gradient projeté */
  function poidsSynth(y1b, Y0b) {
    /* comme les poids sont de somme 1, on peut retirer à chaque date la moyenne des témoins : le problème est le même, mais bien mieux conditionné */
    var Y0 = Y0b.map(function (row) { var m = moyenne(row); return row.map(function (v) { return v - m; }); });
    var y1 = y1b.map(function (v, t) { return v - moyenne(Y0b[t]); });
    var T = y1.length, J = Y0[0].length, w = new Array(J).fill(1 / J), L = 0, t, j, l;
    for (j = 0; j < J; j++) for (t = 0; t < T; t++) L += Y0[t][j] * Y0[t][j];
    var pas = 1 / L;
    for (var it = 0; it < 3000; it++) {
      var g = new Array(J).fill(0);
      for (t = 0; t < T; t++) { var e = -y1[t]; for (l = 0; l < J; l++) e += Y0[t][l] * w[l]; for (j = 0; j < J; j++) g[j] += e * Y0[t][j]; }
      w = simplexe(w.map(function (x, k) { return x - pas * g[k]; }));
    }
    return w;
  }
  var PALETTE = [BLEU, ROUGE, VERT, ORANGE, '#7b3fb0', '#0f8a9d'];

  /* ---- Économétrie, chapitre 7 : lois de Poisson et binomiale négative ---- */
  F['poisson-surdispersion'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Probabilité de zéro : Poisson · binomiale négative</div><div class="fi-grand" data-z style="font-size:22px"></div><div class="fi-petit">Variance : Poisson · binomiale négative</div><div class="fi-grand" data-v style="font-size:22px"></div>');
    var lam = curseur(c, 'Espérance λ', 0.2, 6, 1.5, 0.1);
    var th = curseur(c, 'Paramètre θ de la binomiale négative', 0.2, 10, 1, 0.1);
    function update() {
      var l = lam.v(), t = th.v(); lam.aff(fr(l, 1)); th.aff(fr(t, 1)); vider(z);
      var K = 12, po = [], nb = [], p = Math.exp(-l), q = Math.pow(t / (t + l), t);
      for (var y = 0; y <= K; y++) { po.push(p); nb.push(q); p = p * l / (y + 1); q = q * (y + t) / (y + 1) * l / (t + l); }
      var hi = Math.max(0.2, Math.ceil((Math.max.apply(null, po.concat(nb)) + 0.02) * 10) / 10);
      var R = repere(z, { x: [-0.7, K + 0.7], y: [0, hi], xt: [0, 2, 4, 6, 8, 10, 12], yt: graduations(0, hi, 4), xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 1); }, xl: 'nombre d’événements', label: 'Lois de Poisson et binomiale négative' });
      R.svg.style.width = '100%';
      var w = (R.X(1) - R.X(0)) * 0.38;
      for (y = 0; y <= K; y++) {
        el('rect', { x: R.X(y) - w, y: R.Y(po[y]), width: w, height: R.Y(0) - R.Y(po[y]), fill: BLEU }, R.g);
        el('rect', { x: R.X(y), y: R.Y(nb[y]), width: w, height: R.Y(0) - R.Y(nb[y]), fill: ORANGE }, R.g);
      }
      c.querySelector('[data-z]').textContent = fr(po[0], 3) + ' · ' + fr(nb[0], 3);
      c.querySelector('[data-v]').textContent = fr(l, 2) + ' · ' + fr(l + l * l / t, 2);
    }
    lien([lam.inp, th.inp], update);
    update();
    caption(fig, 'Pour une même espérance λ, les barres bleues donnent les probabilités de la loi de Poisson, dont la variance vaut λ, et les barres orange celles de la loi binomiale négative, dont la variance vaut λ + λ²/θ. Plus θ est petit, plus l’hétérogénéité est forte : la loi binomiale négative donne davantage de poids à zéro et aux grandes valeurs, au détriment des valeurs proches de l’espérance. Quand θ augmente, elle se rapproche de la loi de Poisson.');
  };

  /* ---- Économétrie, chapitre 7 : biais de sélection et correction de Heckman ---- */
  F['heckman-selection'] = function (fig) {
    var seed = 21, n = 400;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Pente des MCO sur les personnes observées</div><div class="fi-grand" data-m style="font-size:24px"></div><div class="fi-petit">Pente corrigée par la méthode de Heckman</div><div class="fi-grand" data-h style="font-size:24px"></div><div class="fi-petit">Vraie pente : 0,08 · part des personnes observées</div><div class="fi-grand" data-p style="font-size:24px"></div>');
    var rho = curseur(c, 'Corrélation ρ entre les perturbations', -0.9, 0.9, 0.7, 0.1);
    var excl = choixListe(c, 'Variable d’exclusion', ['oui', 'non']);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var r = rho.v(), ex = +excl.value === 0; rho.aff(fr(r, 1)); vider(z);
      var R0 = S.rng(seed), E = [], Y = [], D = [], Xp = [], Ds = [];
      for (var i = 0; i < n; i++) {
        var e = 8 + 10 * R0.u(), k = R0.u() < 0.5 ? 1 : 0, v = R0.normal(), u = 0.45 * (r * v + Math.sqrt(1 - r * r) * R0.normal());
        var s = ex ? -1.6 + 0.15 * e - 1.2 * k : -2.2 + 0.15 * e;
        E.push(e); Y.push(1 + 0.08 * e + u); D.push(s + v > 0 ? 1 : 0);
        Xp.push(ex ? [1, e, k] : [1, e]); Ds.push(D[i]);
      }
      var g = binaire(Xp, Ds, 'probit'), xs = [], ys = [], xh = [];
      E.forEach(function (e, i2) {
        if (!D[i2]) return;
        var sg = 0; Xp[i2].forEach(function (x, a) { sg += x * g[a]; });
        xs.push([1, e]); ys.push(Y[i2]); xh.push([1, e, phi(sg) / Math.max(Phi(sg), 1e-10)]);
      });
      var bm = mco(xs, ys).b, bh = mco(xh, ys).b;
      var R = repere(z, { x: [7.5, 18.5], y: [0, 4], xt: [8, 10, 12, 14, 16, 18], yt: [0, 1, 2, 3, 4], xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 0); }, xl: 'années d’études', label: 'Salaires observés et non observés' });
      R.svg.style.width = '100%';
      E.forEach(function (e, i2) {
        if (D[i2]) el('circle', { cx: R.X(e), cy: R.Y(Y[i2]), r: 2.6, fill: BLEU, opacity: 0.7 }, R.g);
        else el('circle', { cx: R.X(e), cy: R.Y(Y[i2]), r: 2.4, fill: 'none', stroke: '#b9bdc7' }, R.g);
      });
      el('path', { d: chemin([[7.5, 1 + 0.08 * 7.5], [18.5, 1 + 0.08 * 18.5]], R.X, R.Y), stroke: NOIR, 'stroke-width': 2, 'stroke-dasharray': '5 4', fill: 'none' }, R.g);
      el('path', { d: chemin([[7.5, bm[0] + bm[1] * 7.5], [18.5, bm[0] + bm[1] * 18.5]], R.X, R.Y), stroke: ROUGE, 'stroke-width': 2.5, fill: 'none' }, R.g);
      el('path', { d: chemin([[7.5, bh[0] + bh[1] * 7.5], [18.5, bh[0] + bh[1] * 18.5]], R.X, R.Y), stroke: VERT, 'stroke-width': 2.5, fill: 'none' }, R.g);
      c.querySelector('[data-m]').textContent = fr(bm[1], 3);
      c.querySelector('[data-h]').textContent = fr(bh[1], 3);
      c.querySelector('[data-p]').textContent = fr(100 * xs.length / n, 0) + ' %';
    }
    lien([rho.inp, excl], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'Le logarithme du salaire potentiel croît avec les années d’études, avec une pente de 0,08 (pointillés noirs), mais il n’est observé que pour les personnes qui travaillent (en bleu) ; les cercles gris sont les salaires potentiels de celles qui ne travaillent pas. La participation dépend de l’éducation, d’une perturbation corrélée à celle du salaire et, si une variable d’exclusion est retenue, de la présence de jeunes enfants. La droite des moindres carrés sur les personnes observées (en rouge) est biaisée dès que ρ n’est pas nul ; la correction en deux étapes de Heckman (en vert) ajoute l’inverse du ratio de Mills, estimé par un probit, et retrouve la vraie pente. Sans variable d’exclusion, la correction varie beaucoup d’un échantillon à l’autre.');
  };

  /* ---- Économétrie, chapitre 7 : variable latente et seuils du logit ordonné ---- */
  F['logit-ordonne-seuils'] = function (fig) {
    var gr = grille(fig), z = zone(gr), c1 = -0.5, c2 = 0.7;
    var c = cotes(gr, '<div class="fi-petit">Probabilités des trois modalités</div><div class="fi-petit" style="margin-top:6px">faible</div><div class="fi-grand" data-a style="font-size:22px;color:#2F6690"></div><div class="fi-petit">moyenne</div><div class="fi-grand" data-b style="font-size:22px;color:#d98e04"></div><div class="fi-petit">élevée</div><div class="fi-grand" data-c style="font-size:22px;color:#8A1E2C"></div>');
    var ind = curseur(c, 'Indice x’b', -3, 3, 0, 0.05);
    function L(t) { return 1 / (1 + Math.exp(-t)); }
    function update() {
      var m = ind.v(); ind.aff(fr(m, 2)); vider(z);
      var R = repere(z, { h: 230, x: [-7, 7], y: [0, 0.27], xt: [-6, -4, -2, 0, 2, 4, 6], yt: [0, 0.1, 0.2], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 1); }, xl: 'variable latente', label: 'Loi de la variable latente et seuils' });
      R.svg.style.width = '100%';
      function aire(a, b, coul) {
        var pts = [[a, 0]]; for (var k = 0; k <= 80; k++) { var t = a + (b - a) * k / 80, e = Math.exp(-(t - m)); pts.push([t, e / ((1 + e) * (1 + e))]); }
        pts.push([b, 0]); el('path', { d: chemin(pts, R.X, R.Y) + 'Z', fill: coul, 'fill-opacity': 0.35, stroke: coul }, R.g);
      }
      aire(-7, c1, ROUGE); aire(c1, c2, ORANGE); aire(c2, 7, BLEU);
      [c1, c2].forEach(function (s, k) {
        el('line', { x1: R.X(s), x2: R.X(s), y1: R.Y(0), y2: R.Y(0.26), stroke: NOIR, 'stroke-dasharray': '4 3' }, R.g);
        txt(R.svg, R.X(s) + (k ? 4 : -4), R.Y(0.245), k ? 'c₂' : 'c₁', k ? 'start' : 'end', { fill: NOIR, 'font-size': 13 });
      });
      el('line', { x1: R.X(m), x2: R.X(m), y1: R.Y(0), y2: R.Y(0.25), stroke: GRIS }, R.g);
      var P = [], idx = [];
      for (var k = 0; k <= 120; k++) { var t = -3 + 6 * k / 120; idx.push(t); P.push([L(c1 - t), L(c2 - t) - L(c1 - t), 1 - L(c2 - t)]); }
      var R2 = repere(z, { h: 200, x: [-3, 3], y: [0, 1], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [0, 0.5, 1], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 1); }, xl: 'indice x’b', label: 'Probabilités des modalités selon l’indice' });
      R2.svg.style.width = '100%';
      [ROUGE, ORANGE, BLEU].forEach(function (coul, j) {
        el('path', { d: chemin(idx.map(function (t, k2) { return [t, P[k2][j]]; }), R2.X, R2.Y), stroke: coul, 'stroke-width': 2.5, fill: 'none' }, R2.g);
      });
      el('line', { x1: R2.X(m), x2: R2.X(m), y1: R2.Y(0), y2: R2.Y(1), stroke: GRIS, 'stroke-dasharray': '4 3' }, R2.g);
      var pa = L(c1 - m), pb = L(c2 - m) - pa, pc = 1 - L(c2 - m);
      c.querySelector('[data-a]').textContent = fr(pa, 3);
      c.querySelector('[data-b]').textContent = fr(pb, 3);
      c.querySelector('[data-c]').textContent = fr(pc, 3);
    }
    lien([ind.inp], update);
    update();
    caption(fig, 'En haut, la densité logistique de la variable latente, centrée sur l’indice x’b, et les seuils c₁ = −0,5 et c₂ = 0,7 : les aires rouge, orange et bleue sont les probabilités d’une satisfaction faible, moyenne et élevée. En bas, ces trois probabilités en fonction de l’indice. Quand l’indice augmente, toute la loi se déplace vers la droite : la probabilité de la modalité élevée croît, celle de la modalité faible décroît, et celle de la modalité intermédiaire croît puis décroît. Le signe d’un coefficient ne dit donc rien, à lui seul, de son effet sur une modalité intermédiaire.');
  };

  /* ---- Économétrie, chapitre 7 : perte quantile et quantile empirique ---- */
  F['perte-quantile'] = function (fig) {
    var obs = [1, 2, 3, 4, 10];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Quantile empirique d’ordre τ</div><div class="fi-grand" data-q style="font-size:26px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var tau = curseur(c, 'Ordre τ', 0.05, 0.95, 0.75, 0.05);
    function rho(u, t) { return u * (t - (u < 0 ? 1 : 0)); }
    function update() {
      var t = tau.v(); tau.aff(fr(t, 2)); vider(z);
      var qs = [], Ls = [], mn = Infinity;
      for (var k = 0; k <= 1100; k++) { var q = k / 100, s = 0; obs.forEach(function (y) { s += rho(y - q, t); }); qs.push(q); Ls.push(s); mn = Math.min(mn, s); }
      var arg = qs.filter(function (q, k2) { return Ls[k2] < mn + 1e-9; }), a = arg[0], b = arg[arg.length - 1];
      var hi = Math.ceil(Math.max.apply(null, Ls) + 1);
      var R = repere(z, { h: 250, x: [0, 11], y: [0, hi], xt: [0, 2, 4, 6, 8, 10], yt: graduations(0, hi, 4), xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 0); }, xl: 'q', label: 'Perte empirique selon q' });
      R.svg.style.width = '100%';
      el('path', { d: chemin(qs.map(function (q, k2) { return [q, Ls[k2]]; }), R.X, R.Y), stroke: BLEU, 'stroke-width': 2.5, fill: 'none' }, R.g);
      obs.forEach(function (y) { el('circle', { cx: R.X(y), cy: R.Y(0) - 5, r: 4, fill: NOIR }, R.g); });
      el('path', { d: chemin([[a, mn], [b, mn]], R.X, R.Y), stroke: ROUGE, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, R.g);
      el('circle', { cx: R.X(a), cy: R.Y(mn), r: 5.5, fill: ROUGE }, R.g); el('circle', { cx: R.X(b), cy: R.Y(mn), r: 5.5, fill: ROUGE }, R.g);
      var R2 = repere(z, { h: 170, x: [-3, 3], y: [0, 3], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [0, 1, 2, 3], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'u', label: 'Fonction de perte quantile' });
      R2.svg.style.width = '100%';
      el('path', { d: chemin([[-3, rho(-3, t)], [0, 0], [3, rho(3, t)]], R2.X, R2.Y), stroke: ORANGE, 'stroke-width': 2.5, fill: 'none' }, R2.g);
      c.querySelector('[data-q]').textContent = Math.abs(b - a) < 1e-9 ? fr(a, 0) : fr(a, 0) + ' à ' + fr(b, 0);
      c.querySelector('[data-st]').textContent = Math.abs(b - a) < 1e-9 ? 'La perte est minimale en un seul point.' : 'La perte est minimale sur tout un intervalle : la proportion τ tombe exactement sur une observation.';
    }
    lien([tau.inp], update);
    update();
    caption(fig, 'En haut, la perte empirique L(q), somme des ρτ(yi − q) sur les cinq observations 1, 2, 3, 4 et 10 (points noirs). Elle est affine entre deux observations, convexe, et minimale au quantile empirique d’ordre τ (en rouge). En bas, la fonction ρτ : de pente τ pour les écarts positifs et 1 − τ, en valeur absolue, pour les écarts négatifs. Pour τ = 0,5, on retrouve la médiane, 3, qui ne dépend pas de la valeur extrême 10.');
  };

  /* ---- Économétrie, chapitre 7 : tirages bootstrap ---- */
  F['bootstrap-tirages'] = function (fig) {
    var X = [12, 15, 17, 18, 21, 22, 24, 26, 29, 33, 41, 58], n = X.length, seed = 5, R0 = S.rng(seed), stats = [], dernier = null;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Statistique sur l’échantillon observé</div><div class="fi-grand" data-o style="font-size:22px"></div><div class="fi-petit">Nombre d’échantillons bootstrap</div><div class="fi-grand" data-b style="font-size:22px"></div><div class="fi-petit">Écart-type bootstrap · formule</div><div class="fi-grand" data-e style="font-size:22px"></div>');
    var st = choixListe(c, 'Statistique', ['moyenne', 'médiane']);
    var un = bouton(c, 'Un tirage →'), mille = bouton(c, '1 000 tirages →');
    un.style.marginRight = '22px';
    function med(a) { var s = a.slice().sort(function (p, q) { return p - q; }), m = s.length; return m % 2 ? s[(m - 1) / 2] : (s[m / 2 - 1] + s[m / 2]) / 2; }
    function stat(a) { return +st.value === 0 ? moyenne(a) : med(a); }
    function tirer() { var cpt = new Array(n).fill(0), a = []; for (var i = 0; i < n; i++) { var j = Math.floor(R0.u() * n); cpt[j]++; a.push(X[j]); } stats.push(stat(a)); dernier = cpt; }
    function update() {
      vider(z);
      var R = repere(z, { h: 130, x: [8, 62], y: [0, 1], xt: [10, 20, 30, 40, 50, 60], yt: [], xf: function (v) { return String(v); }, xl: 'observations (dernier tirage)', label: 'Observations et dernier échantillon bootstrap' });
      R.svg.style.width = '100%';
      X.forEach(function (x, j) {
        var k = dernier ? dernier[j] : 1;
        el('circle', { cx: R.X(x), cy: R.Y(0.35), r: 6, fill: k ? BLEU : '#fff', stroke: BLEU, 'stroke-width': 1.5, opacity: k ? 0.35 + 0.65 * Math.min(1, k / 3) : 1 }, R.g);
        if (dernier) txt(R.svg, R.X(x), R.Y(0.35) - 12, '×' + k, 'middle', { fill: k ? NOIR : GRIS, 'font-size': 11 });
      });
      var o = stat(X);
      var R2 = repere(z, { h: 220, x: [10, 42], y: [0, 0.3], xt: [10, 15, 20, 25, 30, 35, 40], yt: [0, 0.1, 0.2, 0.3], xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 1); }, xl: 'statistique bootstrap', label: 'Histogramme des statistiques bootstrap' });
      R2.svg.style.width = '100%';
      if (stats.length) histogramme(R2.g, R2.X, R2.Y, stats, 10, 42, 1, BLEU);
      el('line', { x1: R2.X(o), x2: R2.X(o), y1: R2.Y(0), y2: R2.Y(0.3), stroke: ROUGE, 'stroke-width': 2 }, R2.g);
      var sd = stats.length > 1 ? Math.sqrt(varEmp(stats)) : NaN, sig = Math.sqrt(varEmp(X) / n);
      c.querySelector('[data-o]').textContent = fr(o, 2);
      c.querySelector('[data-b]').textContent = stats.length;
      c.querySelector('[data-e]').textContent = (isFinite(sd) ? fr(sd, 2) : '—') + ' · ' + (+st.value === 0 ? fr(sig, 2) : '—');
    }
    st.addEventListener('change', function () { stats = []; tirer(); update(); });
    un.addEventListener('click', function () { tirer(); update(); });
    mille.addEventListener('click', function () { for (var i = 0; i < 1000; i++) tirer(); update(); });
    tirer(); update();
    caption(fig, 'Douze revenus annuels, en milliers d’euros, forment l’échantillon observé. Chaque tirage forme un échantillon bootstrap de douze observations tirées avec remise : le nombre au-dessus de chaque point indique combien de fois l’observation a été tirée, et certaines ne l’ont pas été du tout. L’histogramme rassemble les statistiques calculées sur les échantillons bootstrap ; la ligne rouge marque la statistique de l’échantillon observé. Pour la moyenne, l’écart-type bootstrap se rapproche de la formule σ/√n ; pour la médiane, il n’existe pas de formule simple, et le bootstrap en tient lieu.');
  };

  /* ---- Économétrie appliquée : hétérogénéité inobservée dans un panel ---- */
  function donneesPanel(seed, lienAX, sigE, sdX) {
    var R0 = S.rng(seed), N = 6, T = 7, out = [];
    for (var i = 0; i < N; i++) {
      var mu = 0.5 + 0.5 * i, a = 1 + lienAX * mu + 0.15 * R0.normal();
      for (var t = 0; t < T; t++) { var x = mu + (sdX || 0.35) * R0.normal(); out.push({ i: i, x: x, y: a - x + (sigE || 0.15) * R0.normal() }); }
    }
    return out;
  }
  function moyennesInd(D, N) {
    var mx = new Array(N).fill(0), my = new Array(N).fill(0), k = new Array(N).fill(0);
    D.forEach(function (o) { mx[o.i] += o.x; my[o.i] += o.y; k[o.i]++; });
    return { x: mx.map(function (v, i) { return v / k[i]; }), y: my.map(function (v, i) { return v / k[i]; }) };
  }
  F['panel-heterogeneite'] = function (fig) {
    var seed = 31;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Pente des moindres carrés empilés</div><div class="fi-grand" data-m style="font-size:24px"></div><div class="fi-petit">Pente à effets fixes</div><div class="fi-grand" data-f style="font-size:24px"></div><div class="fi-petit">Vraie pente : −1</div>');
    var lienAX = curseur(c, 'Lien entre l’effet individuel et le régresseur', -2, 2, 1.6, 0.1);
    var vue = choixListe(c, 'Droites affichées', ['les deux', 'moindres carrés empilés', 'effets fixes']);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var k = lienAX.v(), v = +vue.value; lienAX.aff(fr(k, 1)); vider(z);
      var D = donneesPanel(seed, k), M = moyennesInd(D, 6);
      var m = droiteMCO(D.map(function (o) { return o.x; }), D.map(function (o) { return o.y; }));
      var sxy = 0, sxx = 0; D.forEach(function (o) { var dx = o.x - M.x[o.i]; sxy += dx * (o.y - M.y[o.i]); sxx += dx * dx; });
      var bf = sxy / sxx;
      var ys = D.map(function (o) { return o.y; }), b = bornes(ys, 0.15);
      var R = repere(z, { x: [-0.5, 4.5], y: b, xt: [0, 1, 2, 3, 4], yt: graduations(b[0], b[1], 5), xf: function (x) { return fr(x, 0); }, yf: function (y) { return fr(y, Math.abs(y - Math.round(y)) < 1e-9 ? 0 : 1); }, xl: 'régresseur x', label: 'Six individus observés sept fois' });
      R.svg.style.width = '100%';
      D.forEach(function (o) { el('circle', { cx: R.X(o.x), cy: R.Y(o.y), r: 3.4, fill: PALETTE[o.i], opacity: 0.8 }, R.g); });
      if (v !== 1) M.x.forEach(function (mx, i) { var a = M.y[i] - bf * mx; el('path', { d: chemin([[mx - 0.8, a + bf * (mx - 0.8)], [mx + 0.8, a + bf * (mx + 0.8)]], R.X, R.Y), stroke: PALETTE[i], 'stroke-width': 2.2, fill: 'none' }, R.g); });
      if (v !== 2) el('path', { d: chemin([[-0.5, m.a - 0.5 * m.b], [4.5, m.a + 4.5 * m.b]], R.X, R.Y), stroke: NOIR, 'stroke-width': 2.5, 'stroke-dasharray': '6 4', fill: 'none' }, R.g);
      c.querySelector('[data-m]').textContent = fr(m.b, 2);
      c.querySelector('[data-f]').textContent = fr(bf, 2);
    }
    lien([lienAX.inp, vue], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'Six individus, de couleurs différentes, sont observés à sept dates. À l’intérieur de chaque individu, la variable expliquée baisse d’une unité quand le régresseur augmente d’une unité ; mais l’effet individuel, constant dans le temps, est lié au niveau moyen du régresseur. La droite des moindres carrés empilés (en pointillés noirs) mélange les deux sources de variation, et sa pente est biaisée du montant Cov(x, α)/Var(x). Les droites à effets fixes (en couleur) ont une pente commune, estimée sur les seuls écarts aux moyennes individuelles : elle retrouve la vraie pente, quel que soit le lien entre l’effet individuel et le régresseur.');
  };

  /* ---- Économétrie appliquée : quasi-centrage et effets aléatoires ---- */
  F['panel-quasi-centrage'] = function (fig) {
    var seed = 31, lienAX = 1.6;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Pente estimée sur les données quasi centrées</div><div class="fi-grand" data-b style="font-size:26px"></div><div class="fi-petit">θ des effets aléatoires</div><div class="fi-grand" data-t style="font-size:22px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var th = curseur(c, 'Part θ de la moyenne individuelle retirée', 0, 1, 0, 0.01);
    var bruit = curseur(c, 'Écart-type de la perturbation idiosyncratique', 0.1, 0.8, 0.4, 0.05);
    var ea = bouton(c, 'Placer θ des effets aléatoires →');
    var thEA = 0;
    function update() {
      var t = th.v(); th.aff(fr(t, 2)); bruit.aff(fr(bruit.v(), 2)); vider(z);
      var D = donneesPanel(seed, lienAX, bruit.v(), 0.15), M = moyennesInd(D, 6);
      var X = D.map(function (o) { return o.x - t * M.x[o.i]; }), Y = D.map(function (o) { return o.y - t * M.y[o.i]; });
      var m = droiteMCO(X, Y);
      // variances des composantes, estimées sur les résidus intra et inter
      var sxy = 0, sxx = 0; D.forEach(function (o) { var dx = o.x - M.x[o.i]; sxy += dx * (o.y - M.y[o.i]); sxx += dx * dx; });
      var bf = sxy / sxx, se2 = 0; D.forEach(function (o) { var r = (o.y - M.y[o.i]) - bf * (o.x - M.x[o.i]); se2 += r * r; }); se2 /= (D.length - 6 - 1);
      var al = M.x.map(function (mx, i) { return M.y[i] - bf * mx; }), sa2 = Math.max(0, varEmp(al) - se2 / 7);
      thEA = 1 - Math.sqrt(se2 / (se2 + 7 * sa2));
      var R = repere(z, { x: [-1.5, 4.5], y: [-1.5, 4.5], xt: [-1, 0, 1, 2, 3, 4], yt: [-1, 0, 1, 2, 3, 4], xf: function (x) { return fr(x, 0); }, yf: function (y) { return fr(y, 0); }, xl: 'x − θ 𝐱̄ᵢ', label: 'Données quasi centrées' });
      R.svg.style.width = '100%';
      D.forEach(function (o, k) { el('circle', { cx: R.X(X[k]), cy: R.Y(Y[k]), r: 3.4, fill: PALETTE[o.i], opacity: 0.8 }, R.g); });
      el('path', { d: chemin([[-1.5, m.a - 1.5 * m.b], [4.5, m.a + 4.5 * m.b]], R.X, R.Y), stroke: NOIR, 'stroke-width': 2.5, fill: 'none' }, R.g);
      c.querySelector('[data-b]').textContent = fr(m.b, 2);
      c.querySelector('[data-t]').textContent = fr(thEA, 2);
      c.querySelector('[data-st]').textContent = t < 0.005 ? 'θ = 0 : moindres carrés empilés.' : t > 0.995 ? 'θ = 1 : effets fixes.' : 'Entre les moindres carrés empilés et les effets fixes.';
    }
    lien([th.inp, bruit.inp], update);
    ea.addEventListener('click', function () { th.inp.value = Math.round(thEA * 100) / 100; update(); });
    update();
    caption(fig, 'Six individus sont observés à sept dates, comme dans la figure précédente, mais le régresseur varie peu dans le temps pour chacun d’eux. Les données sont quasi centrées : on retire à chaque observation la fraction θ de la moyenne de son individu. Pour θ = 0, on retrouve les moindres carrés empilés, biaisés par le lien entre effet individuel et régresseur ; pour θ = 1, les nuages des individus sont ramenés autour de l’origine et la pente est celle des effets fixes. L’estimateur à effets aléatoires correspond à une valeur intermédiaire de θ, d’autant plus proche de 1 que la variance des effets individuels est grande par rapport à celle de la perturbation idiosyncratique. Comme il suppose à tort ces effets indépendants du régresseur, il garde une partie du biais des moindres carrés empilés, d’autant plus grande que θ est éloigné de 1.');
  };

  /* ---- Économétrie appliquée : lire une étude d'événement ---- */
  F['etude-evenement'] = function (fig) {
    var seed = 17;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit" data-st style="font-size:15px;line-height:1.6;color:#1D1B18"></div>');
    var sc = choixListe(c, 'Situation', ['effet immédiat et stable', 'effet progressif', 'anticipation de la réforme', 'tendances divergentes, sans effet']);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    var L = [-4, -3, -2, -1, 0, 1, 2, 3];
    var MSG = ['Les coefficients antérieurs sont nuls : les tendances sont parallèles, et l’effet apparaît dès la réforme.',
      'Les coefficients antérieurs sont nuls, et l’effet s’installe progressivement après la réforme.',
      'Les coefficients antérieurs sont négatifs : le résultat a commencé à bouger avant la réforme, que les individus ont anticipée, et les coefficients postérieurs sous-estiment l’effet.',
      'Les coefficients antérieurs suivent déjà une pente, qui se prolonge après la réforme : l’écart ne mesure pas un effet de la politique.'];
    function vrai(l, s) {
      if (s === 0) return l >= 0 ? 1.5 : 0;
      if (s === 1) return l >= 0 ? 0.5 * (l + 1) : 0;
      if (s === 2) return l === -1 ? 0 : l < -1 ? -0.8 : 0.7;
      return 0.3 * (l + 1);
    }
    function update() {
      var s = +sc.value; vider(z);
      var R0 = S.rng(seed + 100 * s);
      var R = repere(z, { x: [-4.6, 3.6], y: [-1.6, 2.8], xt: L, yt: [-1, 0, 1, 2], xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 0); }, xl: 'date relative à la réforme', label: 'Coefficients d’une étude d’événement' });
      R.svg.style.width = '100%';
      el('line', { x1: R.X(-4.6), x2: R.X(3.6), y1: R.Y(0), y2: R.Y(0), stroke: NOIR }, R.g);
      el('line', { x1: R.X(-0.5), x2: R.X(-0.5), y1: R.Y(-1.6), y2: R.Y(2.8), stroke: GRIS, 'stroke-dasharray': '4 4' }, R.g);
      L.forEach(function (l) {
        var v = vrai(l, s), e = l === -1 ? 0 : v + 0.15 * R0.normal(), h = l === -1 ? 0 : 0.4;
        if (h) el('line', { x1: R.X(l), x2: R.X(l), y1: R.Y(e - h), y2: R.Y(e + h), stroke: l < 0 ? ORANGE : BLEU, 'stroke-width': 2 }, R.g);
        el('circle', { cx: R.X(l), cy: R.Y(e), r: 5, fill: l === -1 ? '#fff' : l < 0 ? ORANGE : BLEU, stroke: l < 0 ? ORANGE : BLEU, 'stroke-width': 2 }, R.g);
      });
      c.querySelector('[data-st]').textContent = MSG[s];
    }
    lien([sc], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'Chaque point est un coefficient δℓ, avec son intervalle de confiance à 95 %, pour une date ℓ relative à la réforme ; la date −1 sert de référence et son coefficient vaut 0 par construction. Les coefficients antérieurs (en orange) testent les tendances parallèles, les coefficients postérieurs (en bleu) décrivent la dynamique de l’effet. Les quatre situations sont simulées.');
  };

  /* ---- Économétrie appliquée : complieurs et estimateur de Wald ---- */
  F['complieurs'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Estimateur de Wald</div><div class="fi-grand" data-w style="font-size:24px"></div><div class="fi-petit">Effet moyen sur les traités</div><div class="fi-grand" data-t style="font-size:24px"></div><div class="fi-petit">Comparaison naïve des traités et des non-traités</div><div class="fi-grand" data-n style="font-size:24px"></div>');
    var pa = curseur(c, 'Part des toujours-traités', 0, 0.4, 0.1, 0.05);
    var pn = curseur(c, 'Part des jamais-traités', 0, 0.6, 0.4, 0.05);
    var tc = curseur(c, 'Effet sur les complieurs', 0, 4, 2, 0.25);
    var ta = curseur(c, 'Effet sur les toujours-traités', 0, 4, 1, 0.25);
    function update() {
      var a = pa.v(), nv = pn.v(), ec = tc.v(), eA = ta.v();
      if (a + nv > 0.9) { nv = Math.round((0.9 - a) * 100) / 100; pn.inp.value = nv; }
      var p = 1 - a - nv; pa.aff(fr(a, 2)); pn.aff(fr(nv, 2)); tc.aff(fr(ec, 2)); ta.aff(fr(eA, 2)); vider(z);
      var y0 = { a: 3, c: 2, n: 1 };
      var W = 480, H = 220, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Types d’individus selon l’instrument' }, z);
      svg.style.width = '100%';
      var x0 = 70, larg = 390;
      [[0, 'Z = 0'], [1, 'Z = 1']].forEach(function (g) {
        var y = 40 + g[0] * 90, x = x0;
        txt(svg, x0 - 10, y + 28, g[1], 'end', { fill: NOIR, 'font-size': 14, 'font-weight': 700 });
        [['a', a, 'toujours', true], ['c', p, 'complieurs', g[0] === 1], ['n', nv, 'jamais', false]].forEach(function (s) {
          var w = larg * s[1]; if (w <= 0) return;
          el('rect', { x: x, y: y, width: w, height: 46, fill: s[3] ? (s[0] === 'c' ? BLEU : '#1b3591') : '#eef0f4', stroke: s[0] === 'c' ? BLEU : '#9aa0ad', 'stroke-width': 1.5 }, svg);
          if (w > 50) txt(svg, x + w / 2, y + 28, s[2], 'middle', { fill: s[3] ? '#fff' : NOIR, 'font-size': 12 });
          x += w;
        });
      });
      txt(svg, x0, 210, 'Rectangles foncés : traités ; rectangles clairs : non traités.', 'start', { fill: GRIS, 'font-size': 12 });
      var wald = p > 0 ? ec : NaN;
      var att = (a * eA + 0.5 * p * ec) / (a + 0.5 * p);
      var m1 = (a * (y0.a + eA) + 0.5 * p * (y0.c + ec)) / (a + 0.5 * p), m0 = (nv * y0.n + 0.5 * p * y0.c) / (nv + 0.5 * p);
      c.querySelector('[data-w]').textContent = fr(wald, 2);
      c.querySelector('[data-t]').textContent = fr(att, 2);
      c.querySelector('[data-n]').textContent = fr(m1 - m0, 2);
    }
    lien([pa.inp, pn.inp, tc.inp, ta.inp], update);
    update();
    caption(fig, 'L’instrument Z est attribué au hasard à la moitié de la population. Les toujours-traités reçoivent le traitement dans les deux groupes, les jamais-traités dans aucun ; seuls les complieurs changent de traitement avec l’instrument. Sans traitement, les toujours-traités auraient le résultat le plus élevé (3), les complieurs un résultat intermédiaire (2) et les jamais-traités le plus faible (1). L’estimateur de Wald rapporte la différence des résultats moyens entre Z = 1 et Z = 0 à la différence des parts de traités : il retrouve exactement l’effet sur les complieurs, quel que soit l’effet sur les toujours-traités. L’effet moyen sur les traités, qui mêle les deux groupes, et la comparaison naïve, biaisée par la sélection, en diffèrent.');
  };

  /* ---- Économétrie appliquée : support commun et appariement sur le score de propension ---- */
  F['score-propension'] = function (fig) {
    var seed = 8, n = 800;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Différence standardisée de la caractéristique</div><div class="fi-grand" data-d style="font-size:22px"></div><div class="fi-petit">Témoins distincts utilisés · réutilisation maximale</div><div class="fi-grand" data-u style="font-size:22px"></div>');
    var sel = curseur(c, 'Intensité de la sélection sur la caractéristique', 0.5, 3, 1.5, 0.1);
    var vue = choixListe(c, 'Témoins représentés', ['avant appariement', 'après appariement']);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var g = sel.v(), apres = +vue.value === 1; sel.aff(fr(g, 1)); vider(z);
      var R0 = S.rng(seed), x = [], d = [], Xr = [];
      for (var i = 0; i < n; i++) { var v = R0.normal(); x.push(v); d.push(R0.u() < 1 / (1 + Math.exp(-(-1.2 + g * v))) ? 1 : 0); Xr.push([1, v]); }
      var b = binaire(Xr, d, 'logit'), p = x.map(function (v) { return 1 / (1 + Math.exp(-(b[0] + b[1] * v))); });
      var T = [], C = [];
      p.forEach(function (s, i2) { (d[i2] ? T : C).push(i2); });
      var poids = new Array(n).fill(0);
      T.forEach(function (t) { var best = C[0]; C.forEach(function (j) { if (Math.abs(p[j] - p[t]) < Math.abs(p[best] - p[t])) best = j; }); poids[best]++; });
      var xT = T.map(function (t) { return x[t]; }), xC = C.map(function (j) { return x[j]; }), echelle = Math.sqrt((varEmp(xT) + varEmp(xC)) / 2);
      function ds(ws) {
        var s0 = 0, w0 = 0;
        C.forEach(function (j) { s0 += ws(j) * x[j]; w0 += ws(j); });
        return (moyenne(xT) - s0 / w0) / echelle;
      }
      var avant = ds(function () { return 1; }), apresD = ds(function (j) { return poids[j]; });
      var W = 480, H = 330, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Distributions du score de propension' }, z);
      svg.style.width = '100%';
      var ml = 44, mr = 14, y0 = 145, nb = 20, X = function (s) { return ml + s * (W - ml - mr); };
      function hist(liste, poidsF) { var h = new Array(nb).fill(0), tot = 0; liste.forEach(function (i2) { var k = Math.min(nb - 1, Math.floor(p[i2] * nb)); h[k] += poidsF(i2); tot += poidsF(i2); }); return h.map(function (v) { return tot ? v / tot : 0; }); }
      var hT = hist(T, function () { return 1; }), hC = apres ? hist(C, function (j) { return poids[j]; }) : hist(C, function () { return 1; });
      var mx = Math.max.apply(null, hT.concat(hC)) || 1, ech = 125 / mx;
      for (var k = 0; k < nb; k++) {
        el('rect', { x: X(k / nb) + 1, y: y0 - hT[k] * ech, width: (W - ml - mr) / nb - 2, height: hT[k] * ech, fill: ROUGE, 'fill-opacity': 0.6 }, svg);
        el('rect', { x: X(k / nb) + 1, y: y0, width: (W - ml - mr) / nb - 2, height: hC[k] * ech, fill: BLEU, 'fill-opacity': 0.6 }, svg);
      }
      el('line', { x1: ml, x2: W - mr, y1: y0, y2: y0, stroke: NOIR }, svg);
      [0, 0.25, 0.5, 0.75, 1].forEach(function (s) { txt(svg, X(s), y0 + 145, fr(s, 2)); });
      txt(svg, ml, H - 6, apres ? 'En rouge : traités ; en bleu : témoins appariés, avec répétitions.' : 'En rouge : traités ; en bleu : non-traités.', 'start', { fill: GRIS, 'font-size': 12 });
      var util = poids.filter(function (w) { return w > 0; }).length, maxi = Math.max.apply(null, poids);
      c.querySelector('[data-d]').textContent = fr(apres ? apresD : avant, 2);
      c.querySelector('[data-u]').textContent = util + ' · ' + maxi;
    }
    lien([sel.inp, vue], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'La probabilité d’être traité croît avec une caractéristique observée, d’autant plus vite que la sélection est intense. Le score de propension est estimé par une régression logistique ; ses distributions sont représentées pour les traités (en rouge, au-dessus de l’axe) et pour les témoins (en bleu, au-dessous). Avant appariement, les témoins sont concentrés sur les faibles scores et la différence standardisée de la caractéristique est forte. Après appariement au plus proche voisin, avec remise, les deux distributions se superposent et la différence standardisée devient faible ; mais quand la sélection est intense, les traités aux scores élevés n’ont que quelques témoins comparables, réutilisés de nombreuses fois.');
  };

  /* ---- Économétrie appliquée : contrôle synthétique et placebos ---- */
  F['controle-synthetique'] = function (fig) {
    var seed = 3, J = 12, T = 20, T0 = 14;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Effet estimé (moyenne des écarts après la politique)</div><div class="fi-grand" data-e style="font-size:24px"></div><div class="fi-petit">Écart quadratique moyen avant la politique</div><div class="fi-grand" data-a style="font-size:22px"></div><div class="fi-petit">Rang de la région traitée parmi les placebos</div><div class="fi-grand" data-r style="font-size:22px"></div>');
    var ef = curseur(c, 'Effet simulé de la politique', -3, 1, -1.5, 0.25);
    var vue = choixListe(c, 'Représentation', ['trajectoires', 'écarts et placebos']);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    var cache = null;
    function simuler() {
      var R0 = S.rng(seed), mu = [], Y = [], t, j;
      for (j = 0; j <= J; j++) mu.push(j === 0 ? 1.5 : 2 * R0.u());
      for (t = 0; t < T; t++) {
        var lam = 0.5 + 2.5 * t / (T - 1), del = 10 + 0.2 * t, row = [];
        for (j = 0; j <= J; j++) row.push(del + lam * mu[j] + 0.2 * R0.normal());
        Y.push(row);
      }
      var gaps = [];
      for (j = 0; j <= J; j++) {
        var autres = [], y1 = [], Y0 = [];
        for (var l = 0; l <= J; l++) if (l !== j) autres.push(l);
        for (t = 0; t < T0; t++) { y1.push(Y[t][j]); Y0.push(autres.map(function (l2) { return Y[t][l2]; })); }
        var w = poidsSynth(y1, Y0);
        gaps.push(Y.map(function (row2) { var s = 0; autres.forEach(function (l2, k) { s += w[k] * row2[l2]; }); return row2[j] - s; }));
      }
      cache = { Y: Y, gaps: gaps };
    }
    function update() {
      var e = ef.v(), v = +vue.value; ef.aff(fr(e, 2)); vider(z);
      if (!cache) simuler();
      var Y = cache.Y, t;
      var tr = Y.map(function (row, t2) { return row[0] + (t2 >= T0 ? e : 0); });
      var gap0 = cache.gaps[0].map(function (g, t2) { return g + (t2 >= T0 ? e : 0); });
      var synth = tr.map(function (y, t2) { return y - gap0[t2]; });
      var moyT = Y.map(function (row) { var s = 0; for (var j = 1; j <= J; j++) s += row[j]; return s / J; });
      function rmse(g, a, b) { var s = 0; for (var k = a; k < b; k++) s += g[k] * g[k]; return Math.sqrt(s / (b - a)); }
      var ratios = cache.gaps.map(function (g, j) { var gg = j === 0 ? gap0 : g; return rmse(gg, T0, T) / rmse(gg, 0, T0); });
      var rang = 1 + ratios.filter(function (r, j) { return j > 0 && r > ratios[0]; }).length;
      if (v === 0) {
        var all = tr.concat(synth, moyT), b = bornes(all, 0.1);
        var R = repere(z, { x: [0.5, T + 0.5], y: b, xt: [1, 5, 10, 15, 20], yt: graduations(b[0], b[1], 5), xf: function (x) { return String(x); }, yf: function (y) { return fr(y, 0); }, xl: 'année', label: 'Région traitée, région synthétique et moyenne des témoins' });
        R.svg.style.width = '100%';
        el('line', { x1: R.X(T0 + 0.5), x2: R.X(T0 + 0.5), y1: R.Y(b[0]), y2: R.Y(b[1]), stroke: GRIS, 'stroke-dasharray': '4 4' }, R.g);
        [[moyT, GRIS, '5 4'], [synth, BLEU, ''], [tr, ROUGE, '']].forEach(function (s) {
          el('path', { d: chemin(s[0].map(function (y, t2) { return [t2 + 1, y]; }), R.X, R.Y), stroke: s[1], 'stroke-width': 2.5, 'stroke-dasharray': s[2], fill: 'none' }, R.g);
        });
      } else {
        var R2 = repere(z, { x: [0.5, T + 0.5], y: [-4, 3], xt: [1, 5, 10, 15, 20], yt: [-4, -2, 0, 2], xf: function (x) { return String(x); }, yf: function (y) { return fr(y, 0); }, xl: 'année', label: 'Écarts à la région synthétique' });
        R2.svg.style.width = '100%';
        el('line', { x1: R2.X(0.5), x2: R2.X(T + 0.5), y1: R2.Y(0), y2: R2.Y(0), stroke: NOIR }, R2.g);
        el('line', { x1: R2.X(T0 + 0.5), x2: R2.X(T0 + 0.5), y1: R2.Y(-4), y2: R2.Y(3), stroke: GRIS, 'stroke-dasharray': '4 4' }, R2.g);
        cache.gaps.forEach(function (g, j) { if (j) el('path', { d: chemin(g.map(function (y, t2) { return [t2 + 1, y]; }), R2.X, R2.Y), stroke: '#b9bdc7', 'stroke-width': 1.2, fill: 'none' }, R2.g); });
        el('path', { d: chemin(gap0.map(function (y, t2) { return [t2 + 1, y]; }), R2.X, R2.Y), stroke: ROUGE, 'stroke-width': 2.8, fill: 'none' }, R2.g);
      }
      var eff = 0; for (t = T0; t < T; t++) eff += gap0[t]; eff /= (T - T0);
      c.querySelector('[data-e]').textContent = fr(eff, 2);
      c.querySelector('[data-a]').textContent = fr(rmse(gap0, 0, T0), 2);
      c.querySelector('[data-r]').textContent = rang + ' / ' + (J + 1);
    }
    lien([ef.inp, vue], update);
    nouveau.addEventListener('click', function () { seed = graine(); cache = null; update(); });
    update();
    caption(fig, 'Treize régions sont simulées pendant vingt ans selon un modèle à facteur dont l’effet croît dans le temps ; la région traitée (en rouge), très exposée au facteur, adopte une politique à partir de l’année 15. La région synthétique (en bleu), moyenne pondérée des douze régions témoins, reproduit sa trajectoire avant la politique, alors que la moyenne simple des témoins (en pointillés gris) progresse moins vite. La seconde représentation montre l’écart entre chaque région et sa région synthétique : en rouge pour la région traitée, en gris pour les placebos, qui traitent fictivement chaque région témoin. La région traitée se distingue d’autant plus nettement des placebos que l’effet est grand.');
  };

  /* ---- Économétrie : test CUSUM sur les résidus récursifs ---- */
  F['cusum'] = function (fig) {
    var seed = 6, n = 60, K = 2;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Première sortie de la bande à 5 %</div><div class="fi-grand" data-s style="font-size:24px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var delta = curseur(c, 'Variation de la pente à la rupture', -1, 1, 0.5, 0.05);
    var date = curseur(c, 'Date de la rupture', 10, 55, 30, 1);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var d = delta.v(), tau = date.v(); delta.aff(fr(d, 2)); date.aff(String(tau)); vider(z);
      var R0 = S.rng(seed), x = [], y = [], t, w = [];
      for (t = 1; t <= n; t++) { var xx = 10 * R0.u(); x.push(xx); y.push(2 + (t > tau ? 1 + d : 1) * xx + R0.normal()); }
      for (t = K; t < n; t++) {
        var s0 = t, s1 = 0, s2 = 0, sy = 0, sxy = 0;
        for (var i = 0; i < t; i++) { s1 += x[i]; s2 += x[i] * x[i]; sy += y[i]; sxy += x[i] * y[i]; }
        var det = s0 * s2 - s1 * s1, b1 = (s0 * sxy - s1 * sy) / det, b0 = (sy - b1 * s1) / s0;
        var q = (s2 - 2 * s1 * x[t] + s0 * x[t] * x[t]) / det;
        w.push((y[t] - b0 - b1 * x[t]) / Math.sqrt(1 + q));
      }
      var sig = Math.sqrt(varEmp(w) * w.length / (w.length - 1)), W = [], cum = 0;
      w.forEach(function (v) { cum += v / sig; W.push(cum); });
      var a = 0.948, rac = Math.sqrt(n - K), borne = function (tt) { return a * (rac + 2 * (tt - K) / rac); };
      var hi = Math.max(borne(n) + 2, Math.max.apply(null, W.map(Math.abs)) + 2), sortie = null;
      W.forEach(function (v, k) { var tt = k + K + 1; if (sortie === null && Math.abs(v) > borne(tt)) sortie = tt; });
      var R = repere(z, { x: [K, n], y: [-hi, hi], xt: [10, 20, 30, 40, 50, 60], yt: graduations(-hi, hi, 5), xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 0); }, xl: 'date t', label: 'Somme cumulée des résidus récursifs' });
      R.svg.style.width = '100%';
      el('path', { d: chemin([[K, borne(K)], [n, borne(n)], [n, -borne(n)], [K, -borne(K)]], R.X, R.Y) + 'Z', fill: 'rgba(36,72,199,.07)', stroke: 'none' }, R.g);
      [1, -1].forEach(function (sg) { el('path', { d: chemin([[K, sg * borne(K)], [n, sg * borne(n)]], R.X, R.Y), stroke: BLEU, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', fill: 'none' }, R.g); });
      el('line', { x1: R.X(K), x2: R.X(n), y1: R.Y(0), y2: R.Y(0), stroke: '#c9ccd4' }, R.g);
      el('line', { x1: R.X(tau + 0.5), x2: R.X(tau + 0.5), y1: R.Y(-hi), y2: R.Y(hi), stroke: GRIS, 'stroke-dasharray': '3 4' }, R.g);
      el('path', { d: chemin(W.map(function (v, k) { return [k + K + 1, v]; }), R.X, R.Y), stroke: ROUGE, 'stroke-width': 2.5, fill: 'none' }, R.g);
      if (sortie !== null) el('circle', { cx: R.X(sortie), cy: R.Y(W[sortie - K - 1]), r: 5, fill: ROUGE }, R.g);
      c.querySelector('[data-s]').textContent = sortie === null ? 'aucune' : 't = ' + sortie;
      c.querySelector('[data-st]').textContent = sortie === null ? 'La trajectoire reste dans la bande : la stabilité n’est pas rejetée.' : 'La trajectoire sort de la bande : la stabilité est rejetée au niveau de 5 %.';
    }
    lien([delta.inp, date.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'On simule soixante observations de Y = 2 + b x + u, où la pente b vaut 1 jusqu’à la date de rupture (trait vertical gris), puis change du montant choisi. La courbe rouge est la somme cumulée des résidus récursifs normalisés ; les droites bleues délimitent la bande de Brown, Durbin et Evans au niveau de 5 %. Sans rupture, la courbe erre autour de zéro ; après une rupture, les prévisions fondées sur l’ancienne pente se trompent toujours dans le même sens et la courbe dérive. Une rupture faible ou tardive peut rester dans la bande.');
  };

  /* ---- Data mining : dépendance partielle et courbes individuelles ---- */
  F['dependance-partielle'] = function (fig) {
    var seed = 14, n = 30;
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Pente de la dépendance partielle</div><div class="fi-grand" data-d style="font-size:24px"></div><div class="fi-petit">Pentes des courbes individuelles des deux groupes</div><div class="fi-grand" data-g style="font-size:22px"></div><div class="fi-petit" data-st style="margin-top:6px"></div>');
    var moy = curseur(c, 'Effet commun de la variable', -0.4, 0.4, 0, 0.05);
    var inter = curseur(c, 'Interaction avec le groupe', 0, 0.6, 0.4, 0.05);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    function update() {
      var b = moy.v(), k = inter.v(); moy.aff(fr(b, 2)); inter.aff(fr(k, 2)); vider(z);
      var R0 = S.rng(seed), ind = [];
      for (var i = 0; i < n; i++) ind.push({ g: R0.u() < 0.5 ? -1 : 1, c: 5 + 1.2 * R0.normal() });
      var R = repere(z, { x: [0, 10], y: [-4, 14], xt: [0, 2, 4, 6, 8, 10], yt: [-4, 0, 4, 8, 12], xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 0); }, xl: 'valeur z de la variable', label: 'Courbes individuelles et dépendance partielle' });
      R.svg.style.width = '100%';
      ind.forEach(function (o) {
        var pente = b + k * o.g;
        el('path', { d: chemin([[0, o.c - 5 * pente], [10, o.c + 5 * pente]], R.X, R.Y), stroke: o.g > 0 ? BLEU : ROUGE, 'stroke-width': 1.2, opacity: 0.45, fill: 'none' }, R.g);
      });
      var cm = moyenne(ind.map(function (o) { return o.c; })), pm = b + k * moyenne(ind.map(function (o) { return o.g; }));
      el('path', { d: chemin([[0, cm - 5 * pm], [10, cm + 5 * pm]], R.X, R.Y), stroke: NOIR, 'stroke-width': 3.5, fill: 'none' }, R.g);
      c.querySelector('[data-d]').textContent = fr(pm, 2);
      c.querySelector('[data-g]').textContent = fr(b - k, 2) + ' · ' + fr(b + k, 2);
      c.querySelector('[data-st]').textContent = k < 0.025 ? 'Sans interaction, les courbes individuelles sont parallèles : la dépendance partielle résume bien l’effet.' : Math.abs(pm) < 0.1 ? 'La dépendance partielle est presque plate, alors que la variable a un effet fort, de sens opposé dans les deux groupes.' : 'Les courbes individuelles ne sont pas parallèles : la dépendance partielle n’en donne que la moyenne.';
    }
    lien([moy.inp, inter.inp], update);
    nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'Le modèle simulé prédit, pour chaque individu, une valeur qui varie linéairement avec la variable étudiée, avec une pente égale à l’effet commun, augmentée de l’interaction pour les individus du premier groupe (en bleu) et diminuée d’autant pour ceux du second (en rouge) ; une constante propre à chaque individu résume ses autres variables. Les courbes fines sont les courbes individuelles de trente individus, la courbe noire leur moyenne, la dépendance partielle. Avec une interaction et un effet commun nul, la dépendance partielle est presque plate, alors que la variable compte beaucoup pour chacun.');
  };

  /* ---- Chapitre 3 : le plan de régression en trois dimensions ---- */
  F['plan-regression'] = function (fig) {
    var gr = grille(fig);
    var svg = el('svg', { viewBox: '0 0 480 330', class: 'fi-graphe', role: 'img', 'aria-label': 'Nuage de points et plan de régression en trois dimensions' }, gr);
    var c = cotes(gr, '<div class="fi-petit">Plan estimé</div><div class="fi-grand" data-eq style="font-size:17px;line-height:1.35"></div><div class="fi-petit">R²</div><div class="fi-grand" data-r2 style="font-size:24px"></div>');
    var cb1 = curseur(c, 'Vraie valeur de b₁', -2, 2, 1, 0.1), cb2 = curseur(c, 'Vraie valeur de b₂', -2, 2, -1, 0.1), cs = curseur(c, 'Écart-type des perturbations', 0.2, 3, 1, 0.1);
    var etat = { theta: -0.62, phi: 0.42 };
    var n = 40, R0 = S.rng(23), X1 = [], X2 = [], E = [], i;
    for (i = 0; i < n; i++) { X1.push(-2 + 4 * R0.u()); X2.push(-2 + 4 * R0.u()); E.push(R0.normal()); }
    var g = el('g', {}, svg);
    function signe(v, d) { return (v < 0 ? ' − ' : ' + ') + fr(Math.abs(v), d); }
    function dessine() {
      vider(g);
      var b1 = cb1.v(), b2 = cb2.v(), s = cs.v();
      var Y = X1.map(function (x, k) { return 2 + b1 * x + b2 * X2[k] + s * E[k]; });
      var m = mco(X1.map(function (x, k) { return [1, x, X2[k]]; }), Y), b = m.b;
      var P = projection3d(etat.theta, etat.phi, 46, 240, 182);
      var W = function (x1, x2, y) { return P([x1, Math.max(-11, Math.min(15, y - 2)) / 3.4, x2]); };
      var bas = -8;
      /* sol, axes */
      el('path', { d: pts2d([W(-2, -2, bas), W(2, -2, bas), W(2, 2, bas), W(-2, 2, bas)]) + 'Z', fill: '#f6f7f9', stroke: '#e7e9ee' }, g);
      var o = W(-2, -2, bas), a1 = W(2.5, -2, bas), a2 = W(-2, 2.5, bas), a3 = W(-2, -2, 13);
      el('line', { x1: o[0], y1: o[1], x2: a1[0], y2: a1[1], stroke: GRIS }, g); txt(g, a1[0] + 4, a1[1] + 4, 'X₁', 'start', { fill: NOIR });
      el('line', { x1: o[0], y1: o[1], x2: a2[0], y2: a2[1], stroke: GRIS }, g); txt(g, a2[0] + 4, a2[1] + 4, 'X₂', 'start', { fill: NOIR });
      el('line', { x1: o[0], y1: o[1], x2: a3[0], y2: a3[1], stroke: GRIS }, g); txt(g, a3[0], a3[1] - 6, 'Y', 'middle', { fill: NOIR });
      function f(x1, x2) { return b[0] + b[1] * x1 + b[2] * x2; }
      /* éléments à dessiner, du plus lointain au plus proche */
      var objets = [];
      for (var t = -2; t <= 2.001; t += 1) {
        objets.push({ z: (W(t, 0, f(t, 0))[2]), d: pts2d([W(t, -2, f(t, -2)), W(t, 2, f(t, 2))]), plan: true });
        objets.push({ z: (W(0, t, f(0, t))[2]), d: pts2d([W(-2, t, f(-2, t)), W(2, t, f(2, t))]), plan: true });
      }
      X1.forEach(function (x, k) {
        var p = W(x, X2[k], Y[k]), q = W(x, X2[k], f(x, X2[k])), dessus = Y[k] >= f(x, X2[k]);
        objets.push({ z: p[2], p: p, q: q, c: dessus ? BLEU : ROUGE });
      });
      var coins = [W(-2, -2, f(-2, -2)), W(2, -2, f(2, -2)), W(2, 2, f(2, 2)), W(-2, 2, f(-2, 2))];
      el('path', { d: pts2d(coins) + 'Z', fill: 'rgba(31,122,77,.10)', stroke: VERT, 'stroke-width': 1.5 }, g);
      objets.sort(function (u, v) { return u.z - v.z; }).forEach(function (ob) {
        if (ob.plan) { el('path', { d: ob.d, stroke: VERT, 'stroke-width': 0.8, 'stroke-opacity': 0.6, fill: 'none' }, g); return; }
        el('line', { x1: ob.p[0], y1: ob.p[1], x2: ob.q[0], y2: ob.q[1], stroke: ob.c, 'stroke-width': 1.2, 'stroke-opacity': 0.8 }, g);
        el('circle', { cx: ob.p[0], cy: ob.p[1], r: 3, fill: ob.c }, g);
      });
      c.querySelector('[data-eq]').textContent = 'Ŷ = ' + fr(b[0], 2) + signe(b[1], 2) + ' X₁' + signe(b[2], 2) + ' X₂';
      c.querySelector('[data-r2]').textContent = fr(1 - m.scr / m.sct, 3);
      cb1.aff(fr(b1, 1)); cb2.aff(fr(b2, 1)); cs.aff(fr(s, 1));
    }
    glisser(svg, etat, dessine);
    lien([cb1.inp, cb2.inp, cs.inp], dessine); dessine();
    caption(fig, 'Quarante observations tirées du modèle Y = 2 + b₁X₁ + b₂X₂ + u. Avec deux régresseurs, les moindres carrés ajustent un plan, en vert : b₁ est sa pente dans la direction de X₁, X₂ restant fixé, et b₂ sa pente dans la direction de X₂. Chaque segment relie une observation au plan estimé : c’est son résidu, en bleu au-dessus du plan et en rouge au-dessous ; le plan rend minimale la somme des carrés de ces segments. Faites glisser le graphique pour le faire tourner.');
  };

  /* ---- Chapitre 3 : levier et distance de Mahalanobis ---- */
  F['levier-mahalanobis'] = function (fig) {
    var n = 30, seed = 5, pt = [1.4, -1.2], Z1 = [], Z2 = [], drag = false, i;
    var gr = grille(fig);
    var R = repere(gr, { w: 360, h: 340, x: [-3.5, 3.5], y: [-3.5, 3.5], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [-3, -2, -1, 0, 1, 2, 3], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'X₁', yl: 'X₂', label: 'Nuage des régresseurs et courbes de même levier' });
    var c = cotes(gr, '<div class="fi-petit">Levier du point rouge</div><div class="fi-grand" data-h style="color:#2F6690;font-size:26px"></div><div class="fi-petit">Seuil 2(k + 1)/n</div><div class="fi-grand" data-s style="font-size:22px"></div><div class="fi-petit">Distance euclidienne au centre du nuage</div><div class="fi-grand" data-d style="font-size:22px"></div><div class="fi-petit" data-cas style="margin-top:6px"></div>');
    var rr = curseur(c, 'Corrélation entre X₁ et X₂', 0, 0.95, 0.8, 0.05), nouveau = bouton(c, 'Nouvel échantillon →');
    var e1 = el('path', { fill: 'rgba(36,72,199,.06)', stroke: BLEU, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, R.g);
    var e0 = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 1, 'stroke-opacity': 0.55 }, R.g);
    var nuage = []; for (i = 0; i < n; i++) nuage.push(el('circle', { r: 3, fill: NOIR, 'fill-opacity': 0.55 }, R.g));
    var rouge = el('circle', { r: 7, fill: ROUGE, stroke: '#fff', 'stroke-width': 2 }, R.svg);
    function tirer() { var R2 = S.rng(seed); Z1 = []; Z2 = []; for (var k = 0; k < n; k++) { Z1.push(R2.normal()); Z2.push(R2.normal()); } }
    function ellipse(m1, m2, L, cc) {
      if (cc <= 0) return '';
      var r = Math.sqrt(cc), pts = [];
      for (var a = 0; a <= 64; a++) {
        var u = Math.cos(2 * Math.PI * a / 64), v = Math.sin(2 * Math.PI * a / 64);
        pts.push([m1 + r * L[0][0] * u, m2 + r * (L[1][0] * u + L[1][1] * v)]);
      }
      return chemin(pts, R.X, R.Y) + 'Z';
    }
    function update() {
      var r = rr.v(), x1 = Z1, x2 = Z2.map(function (z, k) { return r * Z1[k] + Math.sqrt(1 - r * r) * z; });
      var m1 = moyenne(x1), m2 = moyenne(x2), s11 = 0, s12 = 0, s22 = 0;
      x1.forEach(function (v, k) { var d1 = v - m1, d2 = x2[k] - m2; s11 += d1 * d1; s12 += d1 * d2; s22 += d2 * d2; nuage[k].setAttribute('cx', R.X(v)); nuage[k].setAttribute('cy', R.Y(x2[k])); });
      var det = s11 * s22 - s12 * s12, i11 = s22 / det, i12 = -s12 / det, i22 = s11 / det;
      var L = [[Math.sqrt(s11), 0], [s12 / Math.sqrt(s11), Math.sqrt(s22 - s12 * s12 / s11)]];
      var d1 = pt[0] - m1, d2 = pt[1] - m2, q = 1 / n + d1 * d1 * i11 + 2 * d1 * d2 * i12 + d2 * d2 * i22, h = q / (1 + q);
      var N = n + 1, seuil = 2 * 3 / N, hm = 3 / N;
      e1.setAttribute('d', ellipse(m1, m2, L, seuil / (1 - seuil) - 1 / n));
      e0.setAttribute('d', ellipse(m1, m2, L, hm / (1 - hm) - 1 / n));
      rouge.setAttribute('cx', R.X(pt[0])); rouge.setAttribute('cy', R.Y(pt[1]));
      c.querySelector('[data-h]').textContent = fr(h, 3);
      c.querySelector('[data-s]').textContent = fr(seuil, 3);
      c.querySelector('[data-d]').textContent = fr(Math.sqrt(d1 * d1 + d2 * d2), 2);
      c.querySelector('[data-cas]').textContent = h > seuil ? 'Le point rouge a un fort levier : il est hors de l’ellipse en pointillés.' : 'Le point rouge n’a pas un levier élevé au sens de la règle 2(k + 1)/n.';
      rr.aff(fr(r, 2));
    }
    function versDonnees(e) {
      var p = R.svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      var q = p.matrixTransform(R.svg.getScreenCTM().inverse());
      return [Math.max(-3.4, Math.min(3.4, -3.5 + (q.x - R.ml) / (R.w - R.ml - R.mr) * 7)), Math.max(-3.4, Math.min(3.4, -3.5 + (R.h - R.mb - q.y) / (R.h - R.mt - R.mb) * 7))];
    }
    R.svg.style.touchAction = 'pan-y'; R.svg.style.cursor = 'crosshair';
    R.svg.addEventListener('pointerdown', function (e) { drag = true; R.svg.setPointerCapture(e.pointerId); pt = versDonnees(e); update(); });
    R.svg.addEventListener('pointermove', function (e) { if (drag) { pt = versDonnees(e); update(); } });
    R.svg.addEventListener('pointerup', function () { drag = false; }); R.svg.addEventListener('pointercancel', function () { drag = false; });
    lien([rr.inp], update); nouveau.addEventListener('click', function () { seed = graine(); tirer(); update(); });
    tirer(); update();
    caption(fig, 'Trente observations de deux régresseurs corrélés, en noir, et une observation supplémentaire, en rouge, que l’on déplace en cliquant ou en la faisant glisser. Son levier ne dépend que de la position de ses régresseurs : il croît avec sa distance au centre du nuage, mesurée par la métrique de Mahalanobis, qui tient compte des corrélations. Les courbes de même levier sont donc des ellipses allongées dans la direction du nuage : en trait fin, le levier moyen (k + 1)/n ; en pointillés, le seuil 2(k + 1)/n. Un point proche du centre, mais qui rompt la corrélation entre X₁ et X₂, peut avoir un levier bien plus élevé qu’un point plus lointain situé dans l’axe du nuage.');
  };

  /* ---- Chapitre 3 : théorème de Frisch-Waugh-Lovell et raisonnement « toutes choses égales par ailleurs » ---- */
  F['frisch-waugh'] = function (fig) {
    var n = 120, R0 = S.rng(41), Z1 = [], Z2 = [], E = [], partiel = true, i;
    for (i = 0; i < n; i++) { Z1.push(R0.normal()); Z2.push(R0.normal()); E.push(R0.normal()); }
    var gr = grille(fig);
    var R = repere(gr, { x: [-3.5, 3.5], y: [-9, 9], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [-8, -4, 0, 4, 8], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'X₁', yl: 'Y', label: 'Nuage brut et nuage partiel de Y en fonction de X₁' });
    var pts = []; for (i = 0; i < n; i++) pts.push(el('circle', { r: 3, 'fill-opacity': 0.55 }, R.g));
    var ligne = el('line', { 'stroke-width': 2.5 }, R.g);
    var c = cotes(gr, '<div class="fi-petit">Pente de la régression simple de Y sur X₁</div><div class="fi-grand" data-s style="color:#2F6690;font-size:24px"></div><div class="fi-petit">Pente du nuage partiel</div><div class="fi-grand" data-p style="color:#8A1E2C;font-size:24px"></div><div class="fi-petit">Coefficient de X₁ dans le modèle multiple</div><div class="fi-grand" data-m style="color:#1f7a4d;font-size:24px"></div><div class="fi-petit">Vraie valeur : 1</div>');
    var cb2 = curseur(c, 'Effet b₂ de X₂', -2, 2, 1.5, 0.1), rho = curseur(c, 'Corrélation entre X₁ et X₂', -0.9, 0.9, 0.7, 0.05);
    var bascule = bouton(c, 'Afficher le nuage brut');
    function update() {
      var r = rho.v(), bb = cb2.v();
      var X2 = Z1.map(function (z, k) { return r * z + Math.sqrt(1 - r * r) * Z2[k]; });
      var Y = Z1.map(function (z, k) { return z + bb * X2[k] + E[k]; });
      var d = droiteMCO(Z1, Y), m = mco(Z1.map(function (z, k) { return [1, z, X2[k]]; }), Y);
      var dx = droiteMCO(X2, Z1), dy = droiteMCO(X2, Y);
      var rx = Z1.map(function (z, k) { return z - dx.a - dx.b * X2[k]; }), ry = Y.map(function (y, k) { return y - dy.a - dy.b * X2[k]; });
      var dp = droiteMCO(rx, ry), xs = partiel ? rx : Z1, ys = partiel ? ry : Y, dd = partiel ? dp : d, col = partiel ? BLEU : ROUGE;
      xs.forEach(function (v, k) { pts[k].setAttribute('cx', R.X(v)); pts[k].setAttribute('cy', R.Y(ys[k])); pts[k].setAttribute('fill', col); });
      ligne.setAttribute('stroke', col);
      ligne.setAttribute('x1', R.X(-3.5)); ligne.setAttribute('x2', R.X(3.5)); ligne.setAttribute('y1', R.Y(dd.a - 3.5 * dd.b)); ligne.setAttribute('y2', R.Y(dd.a + 3.5 * dd.b));
      c.querySelector('[data-s]').textContent = fr(d.b, 3); c.querySelector('[data-p]').textContent = fr(dp.b, 3); c.querySelector('[data-m]').textContent = fr(m.b[1], 3);
      cb2.aff(fr(bb, 1)); rho.aff(fr(r, 2));
    }
    bascule.addEventListener('click', function () { partiel = !partiel; bascule.textContent = partiel ? 'Afficher le nuage brut' : 'Afficher le nuage partiel'; update(); });
    lien([cb2.inp, rho.inp], update); update();
    caption(fig, 'Cent vingt observations du modèle Y = X₁ + b₂X₂ + u. Le nuage brut, en rouge, représente Y en fonction de X₁ : sa pente mélange l’effet de X₁ et celui de X₂ dès que les deux régresseurs sont corrélés. Le nuage partiel, en bleu, représente le résidu de la régression de Y sur X₂ en fonction du résidu de la régression de X₁ sur X₂ : on a retiré de chacune des deux variables ce qu’explique X₂. Sa pente est exactement le coefficient de X₁ dans le modèle multiple, quelles que soient les valeurs choisies (théorème de Frisch-Waugh-Lovell) : c’est en ce sens précis que ce coefficient mesure l’effet de X₁ toutes choses égales par ailleurs.');
  };

  /* ---- Chapitre 3 : critères d'information ---- */
  F['criteres-information'] = function (fig) {
    var KMAX = 10, NMAX = 400, seed = 3, X = [], E = [], i;
    var gr = grille(fig);
    var R = repere(gr, { x: [0.5, KMAX + 0.5], y: [0, 30], xt: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yt: [0, 10, 20, 30], xf: function (v) { return String(v); }, yf: function (v) { return fr(v, 0); }, xl: 'nombre k de régresseurs', yl: 'écart au minimum', label: 'AIC et BIC selon le nombre de régresseurs retenus' });
    var cA = el('path', { fill: 'none', stroke: ORANGE, 'stroke-width': 2.5 }, R.g), cB = el('path', { fill: 'none', stroke: BLEU, 'stroke-width': 2.5 }, R.g);
    var pA = el('circle', { r: 7, fill: ORANGE }, R.svg), pB = el('circle', { r: 5, fill: BLEU }, R.svg);
    var c = cotes(gr, '<div class="fi-petit">Nombre de régresseurs retenu par l’AIC</div><div class="fi-grand" data-a style="color:#d98e04;font-size:26px"></div><div class="fi-petit">par le BIC</div><div class="fi-grand" data-b style="color:#8A1E2C;font-size:26px"></div><div class="fi-petit">par le R² ajusté</div><div class="fi-grand" data-r style="font-size:26px"></div><div class="fi-petit">Régresseurs ayant un effet : X₁, X₂ et X₃</div>');
    var cn = curseur(c, 'Nombre d’observations n', 20, NMAX, 60, 10), cb3 = curseur(c, 'Effet b₃ de X₃', 0, 1, 0.25, 0.05), nouveau = bouton(c, 'Nouvelles données →');
    function tirer() {
      var R2 = S.rng(seed); X = []; E = [];
      for (var k = 0; k < NMAX; k++) { var row = []; for (var j = 0; j < KMAX; j++) row.push(R2.normal()); X.push(row); E.push(R2.normal()); }
    }
    function argmin(a) { var b = 0; a.forEach(function (v, k) { if (v < a[b]) b = k; }); return b; }
    function update() {
      var n = cn.v(), b3 = cb3.v(), Y = [], aic = [], bic = [], ra = [], k;
      for (i = 0; i < n; i++) Y.push(1 + X[i][0] + 0.5 * X[i][1] + b3 * X[i][2] + E[i]);
      for (k = 1; k <= KMAX; k++) {
        var m = mco(X.slice(0, n).map(function (row) { return [1].concat(row.slice(0, k)); }), Y), K = k + 1;
        aic.push(n * Math.log(m.scr / n) + 2 * K); bic.push(n * Math.log(m.scr / n) + K * Math.log(n));
        ra.push(1 - (m.scr / (n - K)) / (m.sct / (n - 1)));
      }
      var ia = argmin(aic), ib = argmin(bic), ir = argmin(ra.map(function (v) { return -v; }));
      cA.setAttribute('d', chemin(aic.map(function (v, k2) { return [k2 + 1, v - aic[ia]]; }), R.X, R.Y));
      cB.setAttribute('d', chemin(bic.map(function (v, k2) { return [k2 + 1, v - bic[ib]]; }), R.X, R.Y));
      pA.setAttribute('cx', R.X(ia + 1)); pA.setAttribute('cy', R.Y(0)); pB.setAttribute('cx', R.X(ib + 1)); pB.setAttribute('cy', R.Y(0));
      c.querySelector('[data-a]').textContent = ia + 1; c.querySelector('[data-b]').textContent = ib + 1; c.querySelector('[data-r]').textContent = ir + 1;
      cn.aff(n); cb3.aff(fr(b3, 2));
    }
    lien([cn.inp, cb3.inp], update); nouveau.addEventListener('click', function () { seed = graine(); tirer(); update(); });
    tirer(); update();
    caption(fig, 'Données simulées selon Y = 1 + X₁ + 0,5 X₂ + b₃X₃ + u ; les régresseurs X₄ à X₁₀ n’ont aucun effet. On compare les modèles emboîtés qui retiennent les k premiers régresseurs, et l’on trace l’écart de chaque critère à sa valeur minimale : AIC en orange, BIC en bleu. Chaque critère retient le modèle qui le minimise, marqué d’un disque. Le BIC, qui pénalise chaque coefficient de ln(n) au lieu de 2, choisit des modèles plus parcimonieux : il écarte plus souvent les régresseurs inutiles, mais aussi, quand n est petit, un effet réel mais faible comme celui de X₃.');
  };

  /* =====================================================================
     Décembre 2026 : IA responsable et analyse factorielle
     ===================================================================== */
  /* valeurs propres d'une matrice symétrique (méthode de Jacobi), par ordre décroissant */
  function valeursPropres(M) {
    var n = M.length, A = M.map(function (r) { return r.slice(); }), it, p, q, i;
    for (it = 0; it < 100; it++) {
      var off = 0;
      for (p = 0; p < n; p++) for (q = p + 1; q < n; q++) off += A[p][q] * A[p][q];
      if (off < 1e-20) break;
      for (p = 0; p < n; p++) for (q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-15) continue;
        var th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        var t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (i = 0; i < n; i++) { var aip = A[i][p], aiq = A[i][q]; A[i][p] = c * aip - s * aiq; A[i][q] = s * aip + c * aiq; }
        for (i = 0; i < n; i++) { var api = A[p][i], aqi = A[q][i]; A[p][i] = c * api - s * aqi; A[q][i] = s * api + c * aqi; }
      }
    }
    return A.map(function (r, k) { return r[k]; }).sort(function (a, b) { return b - a; });
  }

  /* ---- IA responsable : seuils de décision et critères d'équité ---- */
  F['equite-seuils'] = function (fig) {
    var P = [0.5, 0.3], NOMS = ['Groupe A', 'Groupe B'];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div data-tab></div><div class="fi-petit" style="margin-top:8px">Ratio d’impact disparate</div><div class="fi-grand" data-r style="font-size:24px"></div><div class="fi-petit" data-m style="margin-top:6px"></div>');
    var sA = curseur(c, 'Seuil du groupe A', -2, 2, 0, 0.05), sB = curseur(c, 'Seuil du groupe B', -2, 2, 0, 0.05);
    var b1 = bouton(c, 'Même seuil pour les deux groupes →'), b2 = bouton(c, 'Même valeur prédictive positive →'), b3 = bouton(c, 'Même taux de sélection →');
    function m(t, p) { var tvp = 1 - Phi(t - 1), tfp = 1 - Phi(t + 1), sel = p * tvp + (1 - p) * tfp; return { tvp: tvp, tfp: tfp, sel: sel, vpp: sel > 0 ? p * tvp / sel : 0 }; }
    function cherche(f, cible) { var lo = -4, hi = 4; for (var k = 0; k < 60; k++) { var mid = (lo + hi) / 2; if ((f(mid) - cible) * (f(lo) - cible) > 0) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    function update() {
      var T = [sA.v(), sB.v()], Mq = [m(T[0], P[0]), m(T[1], P[1])];
      sA.aff(fr(T[0], 2)); sB.aff(fr(T[1], 2));
      vider(z);
      var W = 460, H = 340, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Distributions des scores des deux groupes et seuils de décision' }, z);
      svg.style.width = '100%';
      var X = function (x) { return 30 + (x + 4) / 8 * (W - 50); };
      [0, 1].forEach(function (g) {
        var y0 = 150 + 170 * g, hh = 120, Y = function (v) { return y0 - v / 0.45 * hh; };
        el('line', { x1: 30, x2: W - 20, y1: y0, y2: y0, stroke: '#c9ccd4' }, svg);
        txt(svg, 30, y0 - hh - 6, NOMS[g] + ' (' + fr(100 * P[g], 0) + ' % de positifs)', 'start', { fill: NOIR, 'font-size': 13 });
        var pp = [], pn = [];
        for (var x = -4; x <= 4.001; x += 0.1) { pp.push([x, P[g] * phi(x - 1)]); pn.push([x, (1 - P[g]) * phi(x + 1)]); }
        el('path', { d: chemin(pn, X, Y), fill: 'none', stroke: ORANGE, 'stroke-width': 2.2 }, svg);
        el('path', { d: chemin(pp, X, Y), fill: 'none', stroke: BLEU, 'stroke-width': 2.2 }, svg);
        el('line', { x1: X(T[g]), x2: X(T[g]), y1: y0, y2: y0 - hh, stroke: ROUGE, 'stroke-width': 2 }, svg);
        txt(svg, X(T[g]) + 4, y0 - hh + 12, 'retenus →', 'start', { fill: ROUGE });
      });
      txt(svg, 30, H - 4, 'score', 'start');
      el('rect', { x: 150, y: H - 14, width: 12, height: 3, fill: BLEU }, svg); txt(svg, 166, H - 9, 'méritent la décision', 'start');
      el('rect', { x: 300, y: H - 14, width: 12, height: 3, fill: ORANGE }, svg); txt(svg, 316, H - 9, 'ne la méritent pas', 'start');
      var lig = function (lab, k, d) { return '<tr><td>' + lab + '</td><td>' + fr(Mq[0][k], d) + '</td><td>' + fr(Mq[1][k], d) + '</td></tr>'; };
      c.querySelector('[data-tab]').innerHTML = '<table class="fi-table"><tr><th></th><th>A</th><th>B</th></tr>' +
        lig('Taux de sélection', 'sel', 3) + lig('Taux de vrais positifs', 'tvp', 3) + lig('Taux de faux positifs', 'tfp', 3) + lig('Valeur prédictive positive', 'vpp', 3) + '</table>';
      var r = Math.min(Mq[0].sel, Mq[1].sel) / Math.max(Mq[0].sel, Mq[1].sel);
      c.querySelector('[data-r]').textContent = fr(r, 2);
      var ok1 = Math.abs(Mq[0].tvp - Mq[1].tvp) < 0.02, ok2 = Math.abs(Mq[0].vpp - Mq[1].vpp) < 0.02;
      c.querySelector('[data-m]').textContent = (ok1 ? 'Égalité des chances : oui.' : 'Égalité des chances : non.') + ' ' + (ok2 ? 'Parité prédictive : oui.' : 'Parité prédictive : non.') + ' ' + (r >= 0.8 ? 'Règle des quatre cinquièmes : respectée.' : 'Règle des quatre cinquièmes : non respectée.');
    }
    b1.addEventListener('click', function () { sB.inp.value = sA.v(); update(); });
    b2.addEventListener('click', function () { var cible = m(sA.v(), P[0]).vpp; sB.inp.value = Math.round(cherche(function (t) { return m(t, P[1]).vpp; }, cible) * 20) / 20; update(); });
    b3.addEventListener('click', function () { var cible = m(sA.v(), P[0]).sel; sB.inp.value = Math.round(cherche(function (t) { return m(t, P[1]).sel; }, cible) * 20) / 20; update(); });
    lien([sA.inp, sB.inp], update);
    update();
    caption(fig, 'Deux groupes reçoivent les scores d’un même classifieur, de même qualité pour tous : chez les individus qui méritent la décision favorable (bleu), le score suit une loi normale de moyenne 1, chez les autres (orange) une loi normale de moyenne −1. Seule la proportion de positifs diffère, 50 % dans le groupe A et 30 % dans le groupe B. Les boutons ajustent le seuil du groupe B : un seuil commun égalise les taux de vrais et de faux positifs, mais pas les valeurs prédictives ; égaliser les valeurs prédictives ou les taux de sélection défait l’égalité des taux d’erreur. Aucun réglage ne satisfait tous les critères à la fois.');
  };

  /* ---- IA responsable : calendrier d'application du règlement sur l'IA ---- */
  F['calendrier-ai-act'] = function (fig) {
    var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    var J = [[2024, 8, 'Entrée en vigueur du règlement'], [2025, 2, 'Pratiques interdites, maîtrise de l’IA'], [2025, 8, 'Modèles d’IA à usage général, gouvernance, sanctions'],
      [2026, 8, 'Transparence (article 50), sanctions du Bureau de l’IA'], [2026, 12, 'Marquage des contenus des systèmes existants, interdiction des applications de dénudage'],
      [2027, 8, 'Modèles à usage général antérieurs à août 2025, bacs à sable nationaux'], [2027, 12, 'Haut risque de l’annexe III'], [2028, 8, 'Haut risque de l’annexe I']];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Date</div><div class="fi-grand" data-d style="font-size:24px"></div><div data-l style="margin-top:6px;font-size:14px;line-height:1.5"></div>');
    var s = curseur(c, 'Mois', 0, 52, 28, 1);
    function idx(a, mo) { return (a - 2024) * 12 + mo - 8; }
    function update() {
      var k = s.v(), a = 2024 + Math.floor((k + 7) / 12), mo = (k + 7) % 12 + 1;
      s.aff(MOIS[mo - 1] + ' ' + a);
      c.querySelector('[data-d]').textContent = MOIS[mo - 1] + ' ' + a;
      vider(z);
      var W = 460, H = 330, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'fi-graphe', role: 'img', 'aria-label': 'Frise chronologique de l’application du règlement sur l’IA' }, z);
      svg.style.width = '100%';
      var X = function (i) { return 30 + i / 52 * (W - 60); };
      var largeur = function (t, lab) { var L = 0; try { L = t.getComputedTextLength(); } catch (e) { L = 0; } return L || 5.8 * lab.length; };
      // étiquette placée à côté de son repère, décalée ou coupée en deux lignes si elle déborde du cadre
      var etiquette = function (xi, y, lab, att) {
        var t = txt(svg, xi + 4, y, lab, 'start', att), L = largeur(t, lab);
        if (xi + 4 + L <= W - 4) return;
        if (xi - 4 - L >= 4) { t.setAttribute('x', xi - 4); t.setAttribute('text-anchor', 'end'); return; }
        if (L <= W - 8) { t.setAttribute('x', Math.max(4, Math.min(xi - L / 2, W - 4 - L))); return; }
        svg.removeChild(t);
        var m = lab.length / 2, cut = -1;
        for (var q = 0; q < lab.length; q++) if ((lab[q] === ',' || lab[q] === ' ') && (cut < 0 || Math.abs(q - m) < Math.abs(cut - m) || (lab[q] === ',' && lab[cut] !== ',' && Math.abs(q - m) < lab.length / 4))) cut = q;
        var l1 = lab.slice(0, lab[cut] === ',' ? cut + 1 : cut), l2 = lab.slice(cut + 1).trim();
        var t1 = txt(svg, 0, y, l1, 'start', att), t2 = txt(svg, 0, y + 13, l2, 'start', att);
        var LL = Math.max(largeur(t1, l1), largeur(t2, l2)), x0 = Math.max(4, Math.min(xi - LL / 2, W - 4 - LL));
        t1.setAttribute('x', x0); t2.setAttribute('x', x0);
      };
      el('line', { x1: X(0), x2: X(52), y1: 40, y2: 40, stroke: '#c9ccd4', 'stroke-width': 3 }, svg);
      el('line', { x1: X(0), x2: X(k), y1: 40, y2: 40, stroke: BLEU, 'stroke-width': 3 }, svg);
      [2025, 2026, 2027, 2028].forEach(function (an) { var x = X(idx(an, 1)); el('line', { x1: x, x2: x, y1: 34, y2: 46, stroke: GRIS }, svg); txt(svg, x, 24, String(an)); });
      J.forEach(function (j, n) {
        var i = idx(j[0], j[1]), actif = i <= k, y = 74 + 31 * n;
        el('circle', { cx: X(i), cy: 40, r: 6, fill: actif ? BLEU : '#fff', stroke: actif ? BLEU : GRIS, 'stroke-width': 2 }, svg);
        el('line', { x1: X(i), x2: X(i), y1: 46, y2: y - 12, stroke: actif ? BLEU : '#e3e5ea' }, svg);
        etiquette(X(i), y, (actif ? '✓ ' : '') + j[2], { fill: actif ? NOIR : GRIS, 'font-size': 11, stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' });
      });
      el('line', { x1: X(k), x2: X(k), y1: 26, y2: 54, stroke: ROUGE, 'stroke-width': 2.5 }, svg);
      var n = J.filter(function (j) { return idx(j[0], j[1]) <= k; }).length;
      c.querySelector('[data-l]').textContent = n + ' étapes sur 8 sont franchies. ' + (n < 8 ? 'Prochaine étape : ' + J[n][2].charAt(0).toLowerCase() + J[n][2].slice(1) + ', ' + MOIS[J[n][1] - 1] + ' ' + J[n][0] + '.' : 'Toutes les dispositions s’appliquent.');
    }
    lien([s.inp], update);
    update();
    caption(fig, 'Le curseur choisit un mois entre août 2024 et décembre 2028. Les étapes déjà franchies sont en bleu : chacune ajoute des obligations à celles qui s’appliquaient déjà. Les dates sont celles du règlement (UE) 2024/1689 tel que modifié par l’omnibus numérique de juillet 2026, qui a reporté le haut risque à décembre 2027 et août 2028.');
  };

  /* ---- IA responsable : calcul d'entraînement et seuil du risque systémique ---- */
  F['seuil-calcul'] = function (fig) {
    var exposant = function (e) { return String(e).replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).replace('-', '⁻'); };
    var gr = grille(fig), z = zone(gr);
    var R = repere(z, { x: [9, 12.5], y: [11, 14.5], xt: [9, 10, 11, 12], yt: [11, 12, 13, 14], xf: function (v) { return '10' + exposant(v); }, yf: function (v) { return '10' + exposant(v); },
      xl: 'paramètres N', yl: 'tokens d’entraînement D', label: 'Plan des paramètres et des tokens, avec la frontière de 10²⁵ opérations', h: 330 });
    var lim = function (x) { return 25 - Math.log10(6) - x; };
    el('path', { d: chemin([[9, lim(9)], [12.5, lim(12.5)], [12.5, 14.5], [9, 14.5]], R.X, R.Y), fill: 'rgba(179,38,30,.10)' }, R.g);
    el('path', { d: chemin([[9, lim(9)], [12.5, lim(12.5)]], R.X, R.Y), stroke: ROUGE, 'stroke-width': 2, fill: 'none' }, R.g);
    txt(R.svg, R.X(12.4), R.Y(14.3), 'risque systémique présumé', 'end', { fill: ROUGE });
    var pt = el('circle', { r: 7, fill: BLEU }, R.g);
    var c = cotes(gr, '<div class="fi-petit">Calcul d’entraînement C ≈ 6ND, en opérations</div><div class="fi-grand" data-c style="font-size:24px"></div><div class="fi-petit" data-v style="margin-top:6px"></div>');
    var sN = curseur(c, 'Paramètres (en milliards)', 0, 70, 37, 1), sD = curseur(c, 'Tokens (en milliers de milliards)', 0, 70, 46, 1);
    function vN() { return Math.pow(10, 9 + sN.v() / 20); }
    function vD() { return Math.pow(10, 11 + sD.v() / 20); }
    function sci(x) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return fr(m, 1) + ' × 10' + exposant(e); }
    function update() {
      var N = vN(), D = vD(), C = 6 * N * D;
      sN.aff(fr(N / 1e9, N < 1e10 ? 1 : 0)); sD.aff(fr(D / 1e12, D < 1e12 ? 2 : 1));
      pt.setAttribute('cx', R.X(Math.log10(N))); pt.setAttribute('cy', R.Y(Math.log10(D)));
      c.querySelector('[data-c]').textContent = sci(C);
      c.querySelector('[data-v]').textContent = C > 1e25 ? 'Au-delà de 10²⁵ opérations : le modèle présente un risque systémique présumé (article 51).' : 'En dessous de 10²⁵ opérations : pas de présomption de risque systémique, sauf désignation par la Commission.';
    }
    lien([sN.inp, sD.inp], update);
    update();
    caption(fig, 'Les curseurs fixent le nombre de paramètres N et le nombre de tokens d’entraînement D, sur des échelles logarithmiques. Le calcul d’entraînement d’un Transformer vaut environ 6ND opérations ; la droite rouge sépare les modèles qui restent sous le seuil de 10²⁵ opérations de ceux qui le franchissent. Doubler N ou doubler D double le calcul : la frontière est une droite de pente −1 dans ce plan.');
  };

  /* ---- Data mining : ANOVA à deux facteurs et interaction ---- */
  F['anova-interaction'] = function (fig) {
    var gr = grille(fig), z = zone(gr), seed = 11;
    var c = cotes(gr, '<div data-tab></div>');
    var sa = curseur(c, 'Effet du facteur A', 0, 2, 1, 0.1), sb = curseur(c, 'Effet du facteur B', 0, 2, 1, 0.1), sg = curseur(c, 'Interaction', 0, 2, 0, 0.1);
    var nouveau = bouton(c, 'Nouvel échantillon →');
    var I = 2, J = 3, n = 6, ALPHA = [-0.5, 0.5], BETA = [-1, 0, 1];
    function update() {
      var a = sa.v(), b = sb.v(), g = sg.v(); sa.aff(fr(a, 1)); sb.aff(fr(b, 1)); sg.aff(fr(g, 1));
      var R2 = S.rng(seed), y = [], i, j, k, tot = 0;
      for (i = 0; i < I; i++) { y.push([]); for (j = 0; j < J; j++) { y[i].push([]); for (k = 0; k < n; k++) { var v = 10 + a * ALPHA[i] + b * BETA[j] + 2 * g * ALPHA[i] * BETA[j] + R2.normal(); y[i][j].push(v); tot += v; } } }
      var N = I * J * n, mg = tot / N, mi = [], mj = [], mij = [];
      for (i = 0; i < I; i++) { mij.push([]); for (j = 0; j < J; j++) mij[i].push(moyenne(y[i][j])); mi.push(moyenne(mij[i])); }
      for (j = 0; j < J; j++) mj.push((mij[0][j] + mij[1][j]) / 2);
      var sca = 0, scb = 0, scab = 0, scr = 0;
      for (i = 0; i < I; i++) sca += J * n * Math.pow(mi[i] - mg, 2);
      for (j = 0; j < J; j++) scb += I * n * Math.pow(mj[j] - mg, 2);
      for (i = 0; i < I; i++) for (j = 0; j < J; j++) { scab += n * Math.pow(mij[i][j] - mi[i] - mj[j] + mg, 2); y[i][j].forEach(function (v) { scr += Math.pow(v - mij[i][j], 2); }); }
      var dr = N - I * J, cmr = scr / dr, L = [['A', sca, I - 1], ['B', scb, J - 1], ['A × B', scab, (I - 1) * (J - 1)]];
      vider(z);
      var R = repere(z, { x: [0.6, 3.4], y: [6, 14], xt: [1, 2, 3], yt: [6, 8, 10, 12, 14], xf: function (v) { return 'B' + v; }, yf: function (v) { return fr(v, 0); }, label: 'Moyennes par cellule selon les modalités des deux facteurs', h: 320 });
      [BLEU, ORANGE].forEach(function (col, i2) {
        el('path', { d: chemin(mij[i2].map(function (v, j2) { return [j2 + 1, v]; }), R.X, R.Y), stroke: col, 'stroke-width': 2.5, fill: 'none' }, R.g);
        mij[i2].forEach(function (v, j2) { el('circle', { cx: R.X(j2 + 1), cy: R.Y(v), r: 5, fill: col }, R.g); });
        txt(R.svg, R.X(3.3), R.Y(mij[i2][2]) + 4, 'A' + (i2 + 1), 'end', { fill: col, 'font-size': 13 });
      });
      c.querySelector('[data-tab]').innerHTML = '<table class="fi-table"><tr><th>Source</th><th>SC</th><th>ddl</th><th>F</th><th>F 5 %</th></tr>' +
        L.map(function (l) { var F0 = (l[1] / l[2]) / cmr, q = S.fisherQ(0.95, l[2], dr); return '<tr><td>' + l[0] + '</td><td>' + fr(l[1], 1) + '</td><td>' + l[2] + '</td><td' + (F0 > q ? ' style="color:#2F6690;font-weight:600"' : '') + '>' + fr(F0, 2) + '</td><td>' + fr(q, 2) + '</td></tr>'; }).join('') +
        '<tr><td>Résidus</td><td>' + fr(scr, 1) + '</td><td>' + dr + '</td><td></td><td></td></tr></table>';
    }
    lien([sa.inp, sb.inp, sg.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'Un plan équilibré croise un facteur A à deux modalités et un facteur B à trois modalités, avec six observations par cellule et des perturbations normales d’écart-type 1. Le graphique relie les moyennes des cellules : sans interaction, les deux profils sont à peu près parallèles ; avec une interaction, l’effet de B dépend de la modalité de A et les profils se croisent. Le tableau donne la statistique de Fisher de chaque source, en rouge quand elle dépasse le quantile d’ordre 95 %.');
  };

  /* ---- Data mining : l'éboulis des valeurs propres de l'ACP ---- */
  F['acp-eboulis'] = function (fig) {
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Axes retenus par la règle de Kaiser</div><div class="fi-grand" data-k style="font-size:24px"></div><div class="fi-petit">Axes nécessaires pour 80 % de l’inertie</div><div class="fi-grand" data-q style="font-size:24px"></div>');
    var s1 = curseur(c, 'Force du premier facteur', 0, 3, 1.5, 0.1), s2 = curseur(c, 'Force du second facteur', 0, 3, 1, 0.1), sr = curseur(c, 'Corrélation entre les facteurs', 0, 0.9, 0, 0.05);
    function update() {
      var f1 = s1.v(), f2 = s2.v(), rho = sr.v(); s1.aff(fr(f1, 1)); s2.aff(fr(f2, 1)); sr.aff(fr(rho, 2));
      var L = [[f1, 0], [f1, 0], [f1, 0], [0, f2], [0, f2], [0, f2]], Rm = [], j, k;
      for (j = 0; j < 6; j++) { Rm.push([]); for (k = 0; k < 6; k++) {
        if (j === k) { Rm[j].push(1); continue; }
        var cjk = L[j][0] * L[k][0] + L[j][1] * L[k][1] + rho * (L[j][0] * L[k][1] + L[j][1] * L[k][0]);
        var vj = L[j][0] * L[j][0] + L[j][1] * L[j][1] + 2 * rho * L[j][0] * L[j][1] + 1, vk = L[k][0] * L[k][0] + L[k][1] * L[k][1] + 2 * rho * L[k][0] * L[k][1] + 1;
        Rm[j].push(cjk / Math.sqrt(vj * vk)); } }
      var vp = valeursPropres(Rm), cum = 0, q80 = 0;
      vp.forEach(function (v, i) { cum += v; if (!q80 && cum / 6 >= 0.8 - 1e-9) q80 = i + 1; });
      vider(z);
      var R = repere(z, { x: [0.4, 6.6], y: [0, 4], xt: [1, 2, 3, 4, 5, 6], yt: [0, 1, 2, 3, 4], xf: function (v) { return fr(v, 0); }, yf: function (v) { return fr(v, 0); }, xl: 'axe', yl: 'valeur propre', label: 'Éboulis des valeurs propres de la matrice des corrélations', h: 320 });
      barres(R.g, R, vp, BLEU, 0, 0.55);
      el('line', { x1: R.X(0.4), x2: R.X(6.6), y1: R.Y(1), y2: R.Y(1), stroke: ROUGE, 'stroke-dasharray': '6 4', 'stroke-width': 1.5 }, R.g);
      txt(R.svg, R.X(6.5), R.Y(1) - 6, 'seuil de Kaiser : 1', 'end', { fill: ROUGE });
      cum = 0;
      vp.forEach(function (v, i) { cum += v; txt(R.svg, R.X(i + 1), R.Y(Math.min(v, 3.8)) - 6, fr(100 * cum / 6, 0) + ' %', 'middle', { fill: NOIR, 'font-size': 11 }); });
      c.querySelector('[data-k]').textContent = vp.filter(function (v) { return v > 1; }).length;
      c.querySelector('[data-q]').textContent = q80;
    }
    lien([s1.inp, s2.inp, sr.inp], update);
    update();
    caption(fig, 'Six variables réduites dépendent de deux facteurs latents : les trois premières du premier, les trois dernières du second, avec la force choisie, plus un bruit propre à chaque variable. Les barres donnent les valeurs propres de la matrice des corrélations, et les étiquettes la part cumulée de l’inertie. Deux facteurs nets produisent deux valeurs propres au-dessus de 1, et un coude après le deuxième axe ; quand les facteurs sont corrélés, le premier axe absorbe une partie du second, et la règle de Kaiser peut n’en retenir qu’un.');
  };

  /* ---- Data mining : profils-lignes dans le triangle des profils ---- */
  F['afc-triangle'] = function (fig) {
    var LIG = ['Étudiants', 'Actifs', 'Retraités', 'Autres'], COL = ['Presse', 'Télévision', 'Internet'];
    var FIX = [[0, 0, 0], [60, 90, 90], [70, 110, 20], [50, 15, 25]];
    var gr = grille(fig), z = zone(gr);
    var c = cotes(gr, '<div class="fi-petit">Distance du khi-deux des étudiants au profil moyen</div><div class="fi-grand" data-d style="font-size:24px"></div><div class="fi-petit">Inertie totale Φ²</div><div class="fi-grand" data-i style="font-size:24px"></div><div class="fi-petit" data-p></div>');
    var s = [curseur(c, 'Étudiants, presse', 0, 120, 10, 5), curseur(c, 'Étudiants, télévision', 0, 120, 20, 5), curseur(c, 'Étudiants, internet', 0, 120, 90, 5)];
    var V = [[80, 296], [380, 296], [230, 36]];
    function pos(pr) { return [pr[0] * V[0][0] + pr[1] * V[1][0] + pr[2] * V[2][0], pr[0] * V[0][1] + pr[1] * V[1][1] + pr[2] * V[2][1]]; }
    function update() {
      var N = FIX.map(function (r) { return r.slice(); }); N[0] = s.map(function (q) { q.aff(q.v()); return q.v(); });
      if (N[0][0] + N[0][1] + N[0][2] === 0) N[0] = [1, 1, 1];
      var n = 0, li = [], co = [0, 0, 0];
      N.forEach(function (r) { var t = r[0] + r[1] + r[2]; li.push(t); n += t; r.forEach(function (v, j) { co[j] += v; }); });
      var G = co.map(function (v) { return v / n; }), Pr = N.map(function (r, i) { return r.map(function (v) { return v / li[i]; }); });
      var d2 = Pr.map(function (p) { return p.reduce(function (a, v, j) { return a + Math.pow(v - G[j], 2) / G[j]; }, 0); });
      var phi2 = d2.reduce(function (a, d, i) { return a + li[i] / n * d; }, 0);
      vider(z);
      var svg = el('svg', { viewBox: '0 0 460 340', class: 'fi-graphe', role: 'img', 'aria-label': 'Profils-lignes placés dans le triangle des profils possibles' }, z);
      svg.style.width = '100%';
      el('path', { d: pts2d([V[0], V[1], V[2], V[0]]), fill: '#f7f8fa', stroke: '#c9ccd4' }, svg);
      COL.forEach(function (m, j) { txt(svg, V[j][0], V[j][1] + (j === 2 ? -12 : 24), m, 'middle', { fill: NOIR, 'font-size': 13 }); });
      var g = pos(G);
      Pr.forEach(function (p, i) {
        var q = pos(p);
        el('line', { x1: g[0], y1: g[1], x2: q[0], y2: q[1], stroke: i === 0 ? ROUGE : '#d5d8de', 'stroke-dasharray': '4 3' }, svg);
        el('circle', { cx: q[0], cy: q[1], r: 4 + 10 * Math.sqrt(li[i] / n), fill: i === 0 ? ROUGE : BLEU, 'fill-opacity': 0.75 }, svg);
        txt(svg, q[0] + 10, q[1] - 8, LIG[i], 'start', { fill: NOIR });
      });
      el('rect', { x: g[0] - 5, y: g[1] - 5, width: 10, height: 10, fill: NOIR }, svg);
      txt(svg, g[0] - 8, g[1] + 17, 'G', 'end', { fill: NOIR, 'font-size': 13, stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' });
      c.querySelector('[data-d]').textContent = fr(d2[0], 3);
      c.querySelector('[data-i]').textContent = fr(phi2, 3);
      c.querySelector('[data-p]').textContent = 'Part des étudiants dans l’inertie : ' + fr(100 * li[0] / n * d2[0] / phi2, 1) + ' %';
    }
    lien(s.map(function (q) { return q.inp; }), update);
    update();
    caption(fig, 'Un tableau de contingence croise quatre catégories de personnes et leur source principale d’information ; les curseurs modifient la ligne des étudiants. Chaque profil-ligne, qui somme à 1, est un point du triangle dont les sommets sont les trois modalités ; le carré noir G est le profil moyen, et la taille des disques est proportionnelle au poids des lignes. Un profil éloigné de G au sens de la distance du khi-deux, qui pondère chaque écart par l’inverse de la fréquence de la colonne, contribue d’autant plus à l’inertie totale que sa ligne pèse lourd.');
  };

  /* ---- Data mining : valeurs propres de l'ACM et correction de Benzécri ---- */
  F['acm-valeurs-propres'] = function (fig) {
    var gr = grille(fig), z = zone(gr), seed = 5;
    var c = cotes(gr, '<div class="fi-petit">Part brute du premier axe</div><div class="fi-grand" data-a style="font-size:24px"></div><div class="fi-petit">Part corrigée du premier axe</div><div class="fi-grand" data-b style="font-size:24px"></div><div class="fi-petit" data-s></div>');
    var sp = curseur(c, 'Nombre de variables s', 3, 6, 4, 1), sl = curseur(c, 'Lien avec le facteur commun', 0, 2, 1, 0.1), nouveau = bouton(c, 'Nouvelle enquête →');
    function update() {
      var p = sp.v(), lam = sl.v(); sp.aff(p); sl.aff(fr(lam, 1));
      var R2 = S.rng(seed), n = 400, K = 3 * p, cnt = [], Z = [], i, j, k;
      for (k = 0; k < K; k++) cnt.push(0);
      for (i = 0; i < n; i++) {
        var f = R2.normal(), row = [];
        for (j = 0; j < p; j++) { var x = lam * f + R2.normal(), m = x < -0.6 ? 0 : x < 0.6 ? 1 : 2; row.push(3 * j + m); cnt[3 * j + m]++; }
        Z.push(row);
      }
      var M = [], a, b2;
      for (a = 0; a < K; a++) { M.push([]); for (b2 = 0; b2 < K; b2++) M[a].push(0); }
      Z.forEach(function (row) { row.forEach(function (ka) { row.forEach(function (kb) { M[ka][kb] += 1; }); }); });
      for (a = 0; a < K; a++) for (b2 = 0; b2 < K; b2++) {
        var ca = cnt[a] / (n * p), cb = cnt[b2] / (n * p);
        M[a][b2] = ca > 0 && cb > 0 ? (M[a][b2] / (n * p * p) - ca * cb) / Math.sqrt(ca * cb) : 0;
      }
      var vp = valeursPropres(M).slice(0, 2 * p).map(function (v) { return Math.max(v, 0); });
      var tot = vp.reduce(function (s2, v) { return s2 + v; }, 0) || 1;
      var cor = vp.map(function (v) { return v > 1 / p ? Math.pow(p / (p - 1) * (v - 1 / p), 2) : 0; }), totc = cor.reduce(function (s2, v) { return s2 + v; }, 0) || 1;
      vider(z);
      var nb = Math.min(6, vp.length), ymax = 100;
      var R = repere(z, { x: [0.4, nb + 0.6], y: [0, ymax], xt: vp.slice(0, nb).map(function (v, i2) { return i2 + 1; }), yt: [0, 25, 50, 75, 100], xf: function (v) { return fr(v, 0); }, yf: function (v) { return v + ' %'; }, xl: 'axe', yl: 'part de l’inertie', label: 'Parts d’inertie brutes et corrigées des premiers axes de l’ACM', h: 320 });
      barres(R.g, R, vp.slice(0, nb).map(function (v) { return 100 * v / tot; }), GRIS, -9, 0.32);
      barres(R.g, R, cor.slice(0, nb).map(function (v) { return 100 * v / totc; }), BLEU, 9, 0.32);
      el('rect', { x: R.X(nb + 0.5) - 150, y: 18, width: 12, height: 12, fill: GRIS }, R.svg); txt(R.svg, R.X(nb + 0.5) - 134, 28, 'brute', 'start');
      el('rect', { x: R.X(nb + 0.5) - 80, y: 18, width: 12, height: 12, fill: BLEU }, R.svg); txt(R.svg, R.X(nb + 0.5) - 64, 28, 'corrigée', 'start');
      c.querySelector('[data-a]').textContent = fr(100 * vp[0] / tot, 1) + ' %';
      c.querySelector('[data-b]').textContent = fr(100 * cor[0] / totc, 1) + ' %';
      c.querySelector('[data-s]').textContent = 'Valeurs propres supérieures à 1/s = ' + fr(1 / p, 3) + ' : ' + vp.filter(function (v) { return v > 1 / p; }).length + ' sur ' + vp.length + '.';
    }
    lien([sp.inp, sl.inp], update); nouveau.addEventListener('click', function () { seed = graine(); update(); });
    update();
    caption(fig, 'Quatre cents personnes répondent à s questions à trois modalités, toutes liées à un même facteur latent. L’ACM du tableau disjonctif complet produit 2s valeurs propres non nulles, de moyenne 1/s : leurs parts brutes (en gris) sont faibles et décroissent lentement, même quand la structure est forte. La correction de Benzécri ne garde que les valeurs propres supérieures à 1/s et les transforme en (s/(s − 1))²(λ − 1/s)² : les parts corrigées (en bleu) révèlent que le premier axe résume l’essentiel du lien entre les questions.');
  };

  document.querySelectorAll('.figure-int[data-figure]').forEach(function (div) {
    var fig = document.createElement('figure');
    fig.style.margin = '0'; fig.style.textAlign = 'left';
    div.appendChild(fig);
    var f = F[div.getAttribute('data-figure')];
    if (f) f(fig);
  });
})();

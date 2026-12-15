/* Prép'ENA — figures interactives du cours (Solow, IS/LM, AS/AD, Phillips, Lorenz, options). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var C = { encre: '#1D1B18', accent: '#8A1E2C', bleu: '#2F6690', gris: '#5E584F', grille: '#E3DCCD', base: '#B9AFA0' };
  function fr(x, d) {
    var t = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d), neg = t.charAt(0) === '-';
    if (neg) t = t.slice(1);
    var pr = t.split('.'), ent = pr[0].length > 4 ? pr[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') : pr[0];
    return (neg ? '−' : '') + ent + (pr[1] ? ',' + pr[1] : '');
  }
  /* texte SVG avec indices _{…} et exposants ^{…} */
  function texte(e, t) {
    var re = /([_^])\{([^}]*)\}/g, i = 0, m;
    while ((m = re.exec(t))) {
      if (m.index > i) el('tspan', {}, e).textContent = t.slice(i, m.index);
      var sp = el('tspan', { 'font-size': '75%', 'baseline-shift': m[1] === '^' ? 'super' : 'sub' }, e); sp.textContent = m[2];
      i = re.lastIndex;
    }
    if (i < t.length) el('tspan', {}, e).textContent = t.slice(i);
    return e;
  }
  function el(tag, at, par) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (par) par.appendChild(e); return e; }
  function html(tag, cls, par, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.innerHTML = txt; if (par) par.appendChild(e); return e; }

  /* Repère : W×H, marges, domaines ; renvoie fonctions de conversion et groupe de tracé */
  function repere(zone, o) {
    var W = Math.round(Math.min(640, Math.max(320, zone.clientWidth || 640))), H = Math.round((o.H || 380) * Math.max(0.78, W / 640)), g = 52, d = 18, h = 30, b = 40;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': o.aria || '' }, zone);
    svg.style.display = 'block'; svg.style.maxWidth = '680px';
    var X = function (x) { return g + (x - o.x0) / (o.x1 - o.x0) * (W - g - d); };
    var Y = function (y) { return H - b - (y - o.y0) / (o.y1 - o.y0) * (H - b - h); };
    var cid = 'fpc-' + Math.random().toString(36).slice(2, 8);
    var cp = el('clipPath', { id: cid }, el('defs', {}, svg));
    el('rect', { x: g - 6, y: h - 6, width: W - g - d + 12, height: H - b - h + 12 }, cp);
    var fond = el('g', {}, svg), trace = el('g', { 'clip-path': 'url(#' + cid + ')' }, svg);
    function axes() {
      while (fond.firstChild) fond.removeChild(fond.firstChild);
      (o.xt || []).forEach(function (t) {
        el('line', { x1: X(t), y1: Y(o.y0), x2: X(t), y2: Y(o.y1), stroke: C.grille }, fond);
        var tx = el('text', { x: X(t), y: H - b + 18, 'text-anchor': 'middle', 'font-size': 12, fill: C.gris, 'font-family': 'Public Sans, sans-serif' }, fond); tx.textContent = o.fx ? o.fx(t) : fr(t, 0);
      });
      (o.yt || []).forEach(function (t) {
        el('line', { x1: X(o.x0), y1: Y(t), x2: X(o.x1), y2: Y(t), stroke: C.grille }, fond);
        var ty = el('text', { x: g - 8, y: Y(t) + 4, 'text-anchor': 'end', 'font-size': 12, fill: C.gris, 'font-family': 'Public Sans, sans-serif' }, fond); ty.textContent = o.fy ? o.fy(t) : fr(t, 0);
      });
      el('line', { x1: X(o.x0), y1: Y(o.y0), x2: X(o.x1), y2: Y(o.y0), stroke: C.encre, 'stroke-width': 1.2 }, fond);
      el('line', { x1: X(o.x0), y1: Y(o.y0), x2: X(o.x0), y2: Y(o.y1), stroke: C.encre, 'stroke-width': 1.2 }, fond);
      texte(el('text', { x: X(o.x1), y: H - 6, 'text-anchor': 'end', 'font-size': 13, fill: C.encre, 'font-family': 'Public Sans, sans-serif', 'font-style': 'italic' }, fond), o.lx || '');
      texte(el('text', { x: 6, y: 14, 'text-anchor': 'start', 'font-size': 13, fill: C.encre, 'font-family': 'Public Sans, sans-serif', 'font-style': 'italic' }, fond), o.ly || '');
    }
    axes();
    function vider() { while (trace.firstChild) trace.removeChild(trace.firstChild); }
    function courbe(f, a, bb, st, n) {
      var p = '', N = n || 160, prem = true;
      for (var i = 0; i <= N; i++) {
        var x = a + (bb - a) * i / N, y = f(x);
        if (!isFinite(y)) { prem = true; continue; }
        y = Math.max(o.y0 - 2 * (o.y1 - o.y0), Math.min(o.y1 + 2 * (o.y1 - o.y0), y));
        p += (prem ? 'M' : 'L') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1) + ' '; prem = false;
      }
      return el('path', Object.assign({ d: p, fill: 'none', 'stroke-width': 2 }, st), trace);
    }
    function segment(x1, y1, x2, y2, st) { return el('line', Object.assign({ x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), 'stroke-width': 2 }, st), trace); }
    function point(x, y, col) { return el('circle', { cx: X(x), cy: Y(y), r: 5, fill: col || C.accent }, trace); }
    function etiquette(x, y, t, col, anchor, dy) {
      var e = el('text', { x: X(x), y: Y(y) + (dy || 0), 'text-anchor': anchor || 'start', 'font-size': 13, fill: col || C.encre, 'font-family': 'Public Sans, sans-serif', 'font-style': 'italic' }, trace); return texte(e, t);
    }
    function pointilles(x, y) {
      el('path', { d: 'M' + X(x) + ' ' + Y(o.y0) + ' L' + X(x) + ' ' + Y(y) + ' L' + X(o.x0) + ' ' + Y(y), fill: 'none', stroke: C.gris, 'stroke-dasharray': '4 4' }, trace);
    }
    return { X: X, Y: Y, vider: vider, courbe: courbe, segment: segment, point: point, etiquette: etiquette, pointilles: pointilles, svg: svg, trace: trace, o: o, axes: axes };
  }

  function curseurs(zone, defs, maj) {
    var box = html('div', 'fp-curseurs', zone);
    var v = {};
    defs.forEach(function (d) {
      var id = 'fp-' + Math.random().toString(36).slice(2, 8);
      var w = html('div', 'fp-curseur', box);
      var lab = html('label', '', w); lab.setAttribute('for', id);
      var inp = html('input', '', w); inp.type = 'range'; inp.id = id; inp.min = d.min; inp.max = d.max; inp.step = d.step; inp.value = d.val;
      v[d.k] = +d.val;
      function aff() { lab.innerHTML = d.lab + ' : <b>' + (d.f ? d.f(v[d.k]) : fr(v[d.k], 2)) + '</b>'; }
      inp.addEventListener('input', function () { v[d.k] = +inp.value; aff(); maj(v); });
      aff();
    });
    return v;
  }
  function liste(zone, lab, options, maj) {
    var w = html('div', 'fp-curseur', zone.querySelector('.fp-curseurs') || zone);
    var id = 'fp-' + Math.random().toString(36).slice(2, 8);
    var l = html('label', '', w, lab); l.setAttribute('for', id);
    var s = html('select', '', w); s.id = id;
    options.forEach(function (o) { var op = html('option', '', s, o[1]); op.value = o[0]; });
    s.addEventListener('change', function () { maj(s.value); });
    return s;
  }

  var F = {};

  /* ---------- Solow ---------- */
  F.solow = function (zone) {
    var cotes = html('p', 'fp-cotes');
    var r = null;
    var v = curseurs(zone, [
      { k: 's', lab: 'Taux d’épargne s', min: 0.10, max: 0.40, step: 0.01, val: 0.25 },
      { k: 'n', lab: 'Croissance démographique n', min: 0, max: 0.03, step: 0.001, val: 0.01, f: function (x) { return fr(100 * x, 1) + ' %'; } },
      { k: 'a', lab: 'Part du capital α', min: 0.25, max: 0.45, step: 0.01, val: 0.33 }
    ], dessiner);
    zone.insertBefore(cotes, null);
    function dessiner() {
      var d = 0.05, g = 0.02, m = d + g + v.n, a = v.a;
      var ks = Math.pow(v.s / m, 1 / (1 - a)), ys = Math.pow(ks, a);
      var nice = [4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60];
      var kmax = nice.filter(function (x) { return x >= 1.6 * ks; })[0] || 60;
      var ymax = Math.ceil(Math.pow(kmax, a) * 1.15 * 2) / 2;
      if (r) zone.removeChild(r.svg);
      var pas = kmax / 5, ypas = ymax <= 2 ? 0.5 : 1, yt = [];
      for (var t = ypas; t <= ymax + 1e-9; t += ypas) yt.push(t);
      r = repere(zone, { x0: 0, x1: kmax, y0: 0, y1: ymax, xt: [1, 2, 3, 4, 5].map(function (i) { return i * pas; }), yt: yt, fy: function (t) { return fr(t, ypas < 1 ? 1 : 0); }, fx: function (t) { return fr(t, pas % 1 ? 1 : 0); }, lx: 'k̃', ly: 'ỹ', aria: 'Modèle de Solow : production, investissement et investissement de maintien par unité de travail efficace' });
      zone.insertBefore(r.svg, zone.firstChild);
      r.courbe(function (k) { return Math.pow(k, a); }, 0, kmax, { stroke: C.encre, 'stroke-width': 1.6 });
      r.courbe(function (k) { return m * k; }, 0, kmax, { stroke: C.encre, 'stroke-dasharray': '7 5', 'stroke-width': 1.6 });
      r.courbe(function (k) { return v.s * Math.pow(k, a); }, 0, kmax, { stroke: C.accent, 'stroke-width': 2.6 });
      r.pointilles(ks, ys); r.pointilles(ks, v.s * ys); r.point(ks, v.s * ys);
      var kl = kmax * 0.97;
      r.etiquette(kl, Math.pow(kl, a), 'production ỹ = k̃^{α}', C.encre, 'end', -8);
      r.etiquette(kl, v.s * Math.pow(kl, a), 'investissement s·k̃^{α}', C.accent, 'end', 18);
      r.etiquette(kl, m * kl, 'maintien (δ + γ + n)·k̃', C.encre, 'end', -8);
      var cg = (1 - a) * Math.pow(a / m, a / (1 - a));
      cotes.innerHTML = 'Dépréciation δ = 5 % et progrès technique γ = 2 % par an. État stationnaire : k̃* = <b>' + fr(ks, 2) + '</b>, ỹ* = <b>' + fr(ys, 2) + '</b>, consommation c̃* = (1 − s)·ỹ* = <b>' + fr((1 - v.s) * ys, 2) + '</b>. La consommation de long terme est maximale pour s = α (règle d’or) : elle vaudrait ' + fr(cg, 2) + '.';
    }
    dessiner();
  };

  /* ---------- IS/LM ---------- */
  F.islm = function (zone) {
    var cotes = html('p', 'fp-cotes');
    var base = { c0: 200, T: 200, I0: 300, b: 25, k: 0.5, h: 50, G: 200, m: 400, c: 0.75 };
    function eq(p) { var s = 1 - p.c, A = p.c0 - p.c * p.T + p.I0 + p.G; var Y = (p.h * A + p.b * p.m) / (p.h * s + p.b * p.k); return { Y: Y, i: (p.k * Y - p.m) / p.h, A: A, s: s }; }
    var r = repere(zone, { x0: 0, x1: 3000, y0: 0, y1: 16, xt: [500, 1000, 1500, 2000, 2500, 3000], yt: [2, 4, 6, 8, 10, 12, 14, 16], fy: function (t) { return t + ' %'; }, lx: 'revenu Y', ly: 'taux d’intérêt i', aria: 'Modèle IS/LM' });
    var v = curseurs(zone, [
      { k: 'G', lab: 'Dépenses publiques G', min: 100, max: 400, step: 10, val: 200, f: function (x) { return fr(x, 0); } },
      { k: 'm', lab: 'Masse monétaire réelle M/P', min: 250, max: 600, step: 10, val: 400, f: function (x) { return fr(x, 0); } },
      { k: 'c', lab: 'Propension marginale à consommer c', min: 0.6, max: 0.9, step: 0.01, val: 0.75 }
    ], dessiner);
    zone.appendChild(cotes);
    function dessiner() {
      r.vider();
      var p = Object.assign({}, base, v), e0 = eq(base), e = eq(p);
      function IS(q, E) { return function (Y) { return (E.A - E.s * Y) / q.b; }; }
      function LM(q) { return function (Y) { return (q.k * Y - q.m) / q.h; }; }
      r.courbe(IS(base, e0), 0, 3000, { stroke: C.base, 'stroke-dasharray': '6 5', 'stroke-width': 1.5 });
      r.courbe(LM(base), 0, 3000, { stroke: C.base, 'stroke-dasharray': '6 5', 'stroke-width': 1.5 });
      r.courbe(IS(p, e), 0, 3000, { stroke: C.accent, 'stroke-width': 2.6 });
      r.courbe(LM(p), 0, 3000, { stroke: C.bleu, 'stroke-width': 2.6 });
      r.pointilles(e.Y, e.i); r.point(e.Y, e.i);
      if (Math.abs(e.Y - e0.Y) > 1 || Math.abs(e.i - e0.i) > 0.01) r.point(e0.Y, e0.i, C.base);
      var yIS = (e.A - 1.5 * p.b) / e.s; r.etiquette(Math.min(2950, Math.max(80, yIS)), 1.5, 'IS', C.accent, 'start', -6);
      var yLM = (14.5 * p.h + p.m) / p.k; r.etiquette(Math.min(2950, yLM), 14.5, 'LM', C.bleu, 'end', -6);
      var dG = p.G - base.G, multK = 1 / e.s, dYk = dG * multK, dY = e.Y - e0.Y;
      var ev = (dG !== 0 && p.m === base.m && p.c === base.c) ? ' Effet d’éviction : à taux d’intérêt inchangé, le revenu augmenterait de ' + fr(dYk, 0) + ' (multiplicateur 1/(1 − c) = ' + fr(multK, 1) + ') ; la hausse du taux limite la hausse à ' + fr(dY, 0) + '.' : '';
      cotes.innerHTML = 'Équilibre : Y* = <b>' + fr(e.Y, 0) + '</b>, i* = <b>' + fr(e.i, 2) + ' %</b> (situation de départ : Y = ' + fr(e0.Y, 0) + ', i = ' + fr(e0.i, 2) + ' %, en pointillés).' + ev;
    }
    dessiner();
  };

  /* ---------- AS/AD ---------- */
  F.asad = function (zone) {
    var cotes = html('p', 'fp-cotes');
    var Yn = 100;
    var r = repere(zone, { x0: 50, x1: 150, y0: 50, y1: 170, xt: [60, 80, 100, 120, 140], yt: [60, 80, 100, 120, 140, 160], lx: 'production Y', ly: 'niveau des prix P', aria: 'Modèle offre globale et demande globale' });
    var v = curseurs(zone, [
      { k: 'dD', lab: 'Choc de demande', min: -30, max: 30, step: 1, val: 0, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 0); } },
      { k: 'dS', lab: 'Choc d’offre (hausse des coûts)', min: -30, max: 30, step: 1, val: 0, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 0); } }
    ], dessiner);
    zone.appendChild(cotes);
    function dessiner() {
      r.vider();
      var D = 200 + v.dD, Pe = 100 + v.dS;
      // AD : P = D − Y ; SRAS : P = Pe + (Y − Yn) ; LRAS : Y = Yn
      var Y1 = (D - Pe + Yn) / 2, P1 = D - Y1, PLT = D - Yn;
      r.courbe(function (Y) { return 200 - Y; }, 50, 150, { stroke: C.base, 'stroke-dasharray': '6 5', 'stroke-width': 1.5 });
      r.courbe(function (Y) { return 100 + (Y - Yn); }, 50, 150, { stroke: C.base, 'stroke-dasharray': '6 5', 'stroke-width': 1.5 });
      r.segment(Yn, 50, Yn, 170, { stroke: C.encre, 'stroke-width': 1.6 });
      r.courbe(function (Y) { return D - Y; }, 50, 150, { stroke: C.accent, 'stroke-width': 2.6 });
      r.courbe(function (Y) { return Pe + (Y - Yn); }, 50, 150, { stroke: C.bleu, 'stroke-width': 2.6 });
      r.pointilles(Y1, P1); r.point(Y1, P1);
      if (Math.abs(PLT - P1) > 0.5) r.point(Yn, PLT, C.encre);
      r.etiquette(Yn, 166, 'offre de long terme', C.encre, 'start', 4).setAttribute('dx', 6);
      r.etiquette(53, D - 53, 'demande globale', C.accent, 'start', D - 53 > 160 ? 22 : -10);
      r.etiquette(Math.min(148, Yn + 60 - (Pe - 100)), 160, 'offre de court terme', C.bleu, 'end', -6);
      var txt = 'Équilibre de court terme : Y = <b>' + fr(Y1, 1) + '</b>, P = <b>' + fr(P1, 1) + '</b>. ';
      if (Math.abs(PLT - P1) > 0.5 || Math.abs(Y1 - Yn) > 0.5) txt += 'À long terme, les anticipations et les salaires s’ajustent : la production revient à son niveau potentiel Y = ' + fr(Yn, 0) + ', et le niveau des prix s’établit à ' + fr(PLT, 1) + ' (point noir).';
      else txt += 'L’économie est à son niveau de production potentiel.';
      if (v.dS > 0 && v.dD === 0) txt += ' Un choc d’offre négatif provoque à court terme une stagflation : la production baisse et les prix montent.';
      cotes.innerHTML = txt;
    }
    dessiner();
  };

  /* ---------- Phillips ---------- */
  F.phillips = function (zone) {
    var cotes = html('p', 'fp-cotes');
    var r = repere(zone, { x0: 0, x1: 14, y0: -4, y1: 12, xt: [2, 4, 6, 8, 10, 12, 14], yt: [-4, -2, 0, 2, 4, 6, 8, 10, 12], fx: function (t) { return t + ' %'; }, fy: function (t) { return fr(t, 0) + ' %'; }, lx: 'taux de chômage u', ly: 'inflation π', aria: 'Courbe de Phillips augmentée des anticipations' });
    var v = curseurs(zone, [
      { k: 'pe', lab: 'Inflation anticipée πᵉ', min: 0, max: 8, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + ' %'; } },
      { k: 'un', lab: 'Chômage naturel uₙ', min: 4, max: 10, step: 0.5, val: 7, f: function (x) { return fr(x, 1) + ' %'; } },
      { k: 'u', lab: 'Chômage effectif u', min: 2, max: 12, step: 0.5, val: 5, f: function (x) { return fr(x, 1) + ' %'; } }
    ], dessiner);
    zone.appendChild(cotes);
    var beta = 0.8;
    function dessiner() {
      r.vider();
      var pi = v.pe - beta * (v.u - v.un);
      r.segment(v.un, -4, v.un, 12, { stroke: C.encre, 'stroke-width': 1.6 });
      r.courbe(function (u) { return v.pe - beta * (u - v.un); }, 0, 14, { stroke: C.accent, 'stroke-width': 2.6 });
      r.pointilles(v.u, pi); r.point(v.u, pi);
      r.etiquette(v.un, 11.3, 'long terme', C.encre, 'start').setAttribute('dx', 6);
      r.etiquette(13.6, v.pe - beta * (13.6 - v.un), 'court terme', C.accent, 'end', -14);
      cotes.innerHTML = 'Avec π = πᵉ − ' + fr(beta, 1) + '·(u − uₙ), un chômage de ' + fr(v.u, 1) + ' % s’accompagne d’une inflation de <b>' + fr(pi, 1) + ' %</b>. ' +
        (Math.abs(pi - v.pe) > 0.05 ? 'Cette inflation diffère de l’inflation anticipée : les anticipations vont se réviser et la courbe de court terme se déplacer, jusqu’à ce que le chômage revienne à son niveau naturel (' + fr(v.un, 1) + ' %), quelle que soit l’inflation. À long terme, la courbe de Phillips est verticale.' : 'L’inflation est égale à l’inflation anticipée : le chômage est à son niveau naturel.');
    }
    dessiner();
  };

  /* ---------- Lorenz et Gini ---------- */
  F.lorenz = function (zone) {
    var cotes = html('p', 'fp-cotes');
    var r = repere(zone, { x0: 0, x1: 1, y0: 0, y1: 1, H: 420, xt: [0.2, 0.4, 0.6, 0.8, 1], yt: [0.2, 0.4, 0.6, 0.8, 1], fx: function (t) { return fr(100 * t, 0) + ' %'; }, fy: function (t) { return fr(100 * t, 0) + ' %'; }, lx: 'part cumulée de la population', ly: 'part cumulée du revenu', aria: 'Courbe de Lorenz et indice de Gini' });
    var v = curseurs(zone, [
      { k: 'a', lab: 'Paramètre de Pareto α (plus il est grand, plus la répartition est égale)', min: 1.1, max: 5, step: 0.05, val: 2.2 }
    ], dessiner);
    zone.appendChild(cotes);
    function dessiner() {
      r.vider();
      var a = v.a, L = function (p) { return 1 - Math.pow(1 - p, 1 - 1 / a); };
      var d = 'M' + r.X(0) + ' ' + r.Y(0);
      for (var i = 0; i <= 120; i++) { var p = i / 120; d += ' L' + r.X(p).toFixed(1) + ' ' + r.Y(L(p)).toFixed(1); }
      d += ' L' + r.X(1) + ' ' + r.Y(1) + ' Z';
      el('path', { d: d, fill: '#EFE6DA', stroke: 'none' }, r.trace);
      r.segment(0, 0, 1, 1, { stroke: C.encre, 'stroke-width': 1.4 });
      r.courbe(L, 0, 1, { stroke: C.accent, 'stroke-width': 2.6 });
      r.etiquette(0.5, 0.5, 'égalité parfaite', C.encre, 'end', -10);
      r.etiquette(0.62, L(0.62) / 2 + 0.31, 'A', C.gris, 'middle');
      r.etiquette(0.8, L(0.8) / 3, 'B', C.gris, 'middle');
      var gini = 1 / (2 * a - 1);
      cotes.innerHTML = 'Indice de Gini G = A/(A + B) = <b>' + fr(gini, 3) + '</b>. Les 50 % les plus pauvres reçoivent <b>' + fr(100 * L(0.5), 1) + ' %</b> du revenu ; les 10 % les plus riches en reçoivent <b>' + fr(100 * (1 - L(0.9)), 1) + ' %</b> ; rapport interdécile des parts (D10/D1) : ' + fr((1 - L(0.9)) / L(0.1), 1) + '.';
    }
    dessiner();
  };

  /* ---------- Options ---------- */
  F.options = function (zone) {
    var cotes = html('p', 'fp-cotes');
    var r = repere(zone, { x0: 50, x1: 150, y0: -60, y1: 60, xt: [60, 80, 100, 120, 140], yt: [-60, -40, -20, 0, 20, 40, 60], lx: 'cours final S_{T}', ly: 'gain net', aria: 'Profil de gain des stratégies optionnelles' });
    var v = curseurs(zone, [
      { k: 'K', lab: 'Prix d’exercice K', min: 80, max: 120, step: 1, val: 100, f: function (x) { return fr(x, 0); } },
      { k: 'pr', lab: 'Prime de chaque option', min: 1, max: 15, step: 0.5, val: 5, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    var strat = 'call';
    liste(zone, 'Stratégie', [['call', 'Achat d’un call'], ['put', 'Achat d’un put'], ['callv', 'Vente d’un call'], ['putv', 'Vente d’un put'], ['straddle', 'Straddle acheté'], ['strangle', 'Strangle acheté (K − 10, K + 10)'],
      ['bull', 'Écart haussier (call K acheté, call K + 15 vendu)'], ['protect', 'Put de protection (action + put)'], ['couvert', 'Call couvert (action − call)']], function (s) { strat = s; dessiner(); });
    zone.appendChild(cotes);
    function payoff(S) {
      var K = v.K, p = v.pr, c = Math.max(S - K, 0), q = Math.max(K - S, 0), S0 = 100;
      switch (strat) {
        case 'call': return c - p;
        case 'put': return q - p;
        case 'callv': return p - c;
        case 'putv': return p - q;
        case 'straddle': return c + q - 2 * p;
        case 'strangle': return Math.max(S - (K + 10), 0) + Math.max((K - 10) - S, 0) - 2 * p;
        case 'bull': return c - Math.max(S - (K + 15), 0) - p + p * 0.4;
        case 'protect': return (S - S0) + q - p;
        case 'couvert': return (S - S0) - c + p;
      }
      return 0;
    }
    function dessiner() {
      r.vider();
      r.courbe(payoff, 50, 150, { stroke: C.accent, 'stroke-width': 2.6 }, 400);
      var morts = [], prev = payoff(50);
      for (var S = 50.05; S <= 150; S += 0.05) { var y = payoff(S); if ((prev < 0 && y >= 0) || (prev > 0 && y <= 0)) morts.push(S); prev = y; }
      morts.forEach(function (m) { r.point(m, 0, C.bleu); });
      var vals = []; for (var s2 = 0; s2 <= 300; s2 += 0.5) vals.push(payoff(s2));
      var mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals);
      var infiniH = payoff(300) > payoff(299), infiniB = payoff(300) < payoff(299);
      cotes.innerHTML = 'Point' + (morts.length > 1 ? 's' : '') + ' mort' + (morts.length > 1 ? 's' : '') + ' : <b>' + (morts.map(function (m) { return fr(m, 1); }).join(' et ') || 'aucun') + '</b>. ' +
        'Gain maximal : <b>' + (infiniH ? 'illimité' : fr(mx, 1)) + '</b> ; perte maximale : <b>' + (infiniB ? 'illimitée' : fr(-mn, 1)) + '</b>.' + (strat === 'protect' || strat === 'couvert' ? ' L’action est achetée au cours de 100.' : '') + (strat === 'bull' ? ' Le call vendu rapporte une prime égale à 40 % de celle du call acheté.' : '');
    }
    dessiner();
  };

  document.querySelectorAll('.fp[data-fig]').forEach(function (box) {
    var f = F[box.getAttribute('data-fig')];
    var zone = box.querySelector('.fp-zone');
    if (f && zone) try { f(zone); } catch (e) { zone.textContent = 'Figure indisponible.'; if (window.console) console.error(e); }
  });
})();

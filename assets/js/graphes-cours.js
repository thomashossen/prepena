/* Prép'ENA — graphiques interactifs du cours (remplacent les dessins TikZ).
   Chaque graphique : <div class="graphe" data-graphe="nom" data-p='{…}'>. Survol : réticule et valeurs ; curseurs : paramètres. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var C = { encre: '#1D1B18', gris: '#5E584F', pale: '#8A8377', grille: '#E9E2D4', axe: '#3B3732', s1: '#9E2638', s2: '#2C6DB5', s3: '#C5731C', fond: '#FFFDF8' };
  var SANS = "'Public Sans', system-ui, sans-serif", SERIF = "'Literata', Georgia, serif";
  var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fr(x, d) {
    if (!isFinite(x)) return '—';
    if (d === undefined) d = Math.abs(x) >= 100 ? 0 : (Math.abs(x) >= 10 ? 1 : 2);
    var t = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    if (d > 0) t = t.replace(/0+$/, '').replace(/\.$/, '');
    var neg = t.charAt(0) === '-'; if (neg) t = t.slice(1);
    if (t === '0') neg = false;
    var pr = t.split('.'), ent = pr[0].length > 4 ? pr[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : pr[0];
    return (neg ? '−' : '') + ent + (pr[1] ? ',' + pr[1] : '');
  }
  function el(tag, at, par) { var e = document.createElementNS(NS, tag); for (var k in at) if (at[k] !== undefined) e.setAttribute(k, at[k]); if (par) par.appendChild(e); return e; }
  function div(cls, par, txt) { var e = document.createElement('div'); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; if (par) par.appendChild(e); return e; }
  /* texte SVG : indices _{…}, exposants ^{…} ; variables en italique entre $…$ (ou de $ à la fin) */
  function texte(e, t) {
    t.split('$').forEach(function (morceau, k) {
      if (!morceau) return;
      var cont = e;
      if (k % 2) cont = el('tspan', { 'font-family': SERIF, 'font-style': 'italic' }, e);
      var re = /([_^])\{([^}]*)\}/g, i = 0, m;
      while ((m = re.exec(morceau))) {
        if (m.index > i) el('tspan', {}, cont).textContent = morceau.slice(i, m.index);
        var sp = el('tspan', { 'font-size': '72%', 'baseline-shift': m[1] === '^' ? '42%' : '-22%' }, cont); sp.textContent = m[2];
        i = re.lastIndex;
      }
      if (i < morceau.length) el('tspan', {}, cont).textContent = morceau.slice(i);
    });
    return e;
  }
  /* même convention, en HTML (légendes, info-bulles, encadrés) */
  function htmlMath(t) {
    return t.split('$').map(function (m, k) {
      m = m.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>').replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>');
      return k % 2 && m ? '<i class="gc-var">' + m + '</i>' : m;
    }).join('');
  }
  function pas(etendue, n) {
    var brut = etendue / (n || 5), p = Math.pow(10, Math.floor(Math.log10(brut))), r = brut / p;
    return (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * p;
  }
  function graduations(a, b, n) { var s = pas(b - a, n), t = [], x = Math.ceil(a / s - 1e-9) * s; for (; x <= b + 1e-9; x += s) t.push(Math.round(x / s) * s); return t; }

  /* ---------- repère : axes, grille, tracés, annotations, survol ---------- */
  function Repere(hote, o) {
    var W = Math.round(Math.min(720, Math.max(300, hote.clientWidth || 640)));
    var etroit = W < 460;
    var H = Math.round((o.H || 400) * (etroit ? 0.92 : 1) * Math.min(1, Math.max(0.8, W / 640)));
    var g = o.g !== undefined ? o.g : (o.yt === false ? 26 : 50), d = o.d !== undefined ? o.d : 22, h = 26, b = o.xt === false ? 30 : 44;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': o.aria || '', 'font-family': SANS, focusable: 'false' });
    svg.style.display = 'block'; svg.style.overflow = 'visible';
    hote.appendChild(svg);
    var X = function (x) { return g + (x - o.x0) / (o.x1 - o.x0) * (W - g - d); };
    var Y = function (y) { return H - b - (y - o.y0) / (o.y1 - o.y0) * (H - b - h); };
    var Xi = function (px) { return o.x0 + (px - g) / (W - g - d) * (o.x1 - o.x0); };
    var Yi = function (py) { return o.y0 + (H - b - py) / (H - b - h) * (o.y1 - o.y0); };
    var cid = 'gc' + Math.random().toString(36).slice(2, 8);
    el('rect', { x: g, y: h - 4, width: W - g - d, height: H - b - h + 4 }, el('clipPath', { id: cid }, el('defs', {}, svg)));
    var gGrille = el('g', {}, svg), gAires = el('g', { 'clip-path': 'url(#' + cid + ')' }, svg), gTrace = el('g', { 'clip-path': 'url(#' + cid + ')' }, svg),
      gAnnot = el('g', {}, svg), gSurvol = el('g', {}, svg);
    var xt = o.xt === false ? [] : (o.xt || graduations(o.x0, o.x1, etroit ? 4 : 6)), yt = o.yt === false ? [] : (o.yt || graduations(o.y0, o.y1, 5));
    xt.forEach(function (t) {
      if (t !== o.x0) el('line', { x1: X(t), y1: Y(o.y0), x2: X(t), y2: Y(o.y1), stroke: C.grille, 'stroke-width': 1 }, gGrille);
      var tx = el('text', { x: X(t), y: H - b + 17, 'text-anchor': 'middle', 'font-size': 12, fill: C.gris }, gGrille); tx.textContent = o.fx ? o.fx(t) : fr(t);
    });
    yt.forEach(function (t) {
      if (t !== o.y0) el('line', { x1: X(o.x0), y1: Y(t), x2: X(o.x1), y2: Y(t), stroke: C.grille, 'stroke-width': 1 }, gGrille);
      var ty = el('text', { x: g - 7, y: Y(t) + 4, 'text-anchor': 'end', 'font-size': 12, fill: C.gris }, gGrille); ty.textContent = o.fy ? o.fy(t) : fr(t);
    });
    var y0ax = (o.y0 < 0 && o.y1 > 0) ? 0 : o.y0;
    el('line', { x1: X(o.x0), y1: Y(y0ax), x2: X(o.x1), y2: Y(y0ax), stroke: C.axe, 'stroke-width': 1.2 }, gGrille);
    el('line', { x1: X(o.x0), y1: Y(o.y0), x2: X(o.x0), y2: Y(o.y1), stroke: C.axe, 'stroke-width': 1.2 }, gGrille);
    if (o.lx) texte(el('text', { x: X(o.x1), y: H - 4, 'text-anchor': 'end', 'font-size': 12.5, fill: C.encre }, gGrille), o.lx);
    if (o.ly) texte(el('text', { x: Math.max(2, g - 44), y: 13, 'text-anchor': 'start', 'font-size': 12.5, fill: C.encre }, gGrille), o.ly);

    var R = { svg: svg, X: X, Y: Y, Xi: Xi, Yi: Yi, W: W, H: H, o: o, etroit: etroit, zone: { g: g, d: d, h: h, b: b } };
    R.chemin = function (pts, st) {
      var p = '', prem = true;
      pts.forEach(function (q) {
        if (!q || q[1] === null || !isFinite(q[1])) { prem = true; return; }   // null coupe la courbe (isFinite(null) vaut vrai)
        var yy = Math.max(o.y0 - 3 * (o.y1 - o.y0), Math.min(o.y1 + 3 * (o.y1 - o.y0), q[1]));
        p += (prem ? 'M' : 'L') + X(q[0]).toFixed(1) + ' ' + Y(yy).toFixed(1) + ' '; prem = false;
      });
      return el('path', Object.assign({ d: p, fill: 'none', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, st || {}), gTrace);
    };
    R.courbe = function (f, a, bb, st, n) {
      var pts = [], N = n || 200;
      for (var i = 0; i <= N; i++) { var x = a + (bb - a) * i / N; pts.push([x, f(x)]); }
      return R.chemin(pts, st);
    };
    R.aire = function (haut, bas, a, bb, fill, op) {
      var p = '', N = 160, i, x;
      for (i = 0; i <= N; i++) { x = a + (bb - a) * i / N; p += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(haut(x)).toFixed(1) + ' '; }
      for (i = N; i >= 0; i--) { x = a + (bb - a) * i / N; p += 'L' + X(x).toFixed(1) + ' ' + Y(bas(x)).toFixed(1) + ' '; }
      return el('path', { d: p + 'Z', fill: fill, 'fill-opacity': op || 0.1, stroke: 'none' }, gAires);
    };
    R.segment = function (x1, y1, x2, y2, st, couche) { return el('line', Object.assign({ x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), 'stroke-width': 2, 'stroke-linecap': 'round' }, st || {}), couche === 'annot' ? gAnnot : gTrace); };
    R.point = function (x, y, col, rr, creux) {
      return el('circle', { cx: X(x), cy: Y(y), r: rr || 5, fill: creux ? C.fond : (col || C.s1), stroke: creux ? (col || C.s1) : C.fond, 'stroke-width': 2 }, gAnnot);
    };
    /* étiquette : opts {col, anchor, dx, dy, taille, fond (pastille claire), gras} */
    R.etiquette = function (x, y, t, op) {
      op = op || {};
      var px = X(x) + (op.dx || 0), py = Y(y) + (op.dy || 0);
      var e = texte(el('text', { x: px, y: py, 'text-anchor': op.anchor || 'start', 'font-size': op.taille || 13, fill: op.col || C.encre, 'font-weight': op.gras ? 600 : undefined }, gAnnot), t);
      // l'étiquette reste dans le cadre du graphique : pas au-dessus du bord supérieur, pas au-delà des bords gauche et droit
      try {
        var bc = e.getBBox(), sx = 0, sy = 0;
        if (bc.x < g + 2) sx = g + 2 - bc.x; else if (bc.x + bc.width > W - d - 2) sx = W - d - 2 - bc.x - bc.width;
        if (bc.y < h + 2) sy = h + 2 - bc.y; else if (bc.y + bc.height > H - 2) sy = H - 2 - bc.y - bc.height;
        if (sx || sy) { e.setAttribute('x', px + sx); e.setAttribute('y', py + sy); }
      } catch (er) { /* hors document */ }
      if (op.fond !== false) {
        try {
          var bb = e.getBBox();
          var r = el('rect', { x: bb.x - 3, y: bb.y - 1, width: bb.width + 6, height: bb.height + 2, rx: 3, fill: C.fond, 'fill-opacity': 0.88 });
          gAnnot.insertBefore(r, e);
        } catch (er) { /* hors document : sans pastille */ }
      }
      return e;
    };
    /* repères pointillés vers les axes, avec libellés sur les axes */
    R.guide = function (x, y, labX, labY, col) {
      var st = { stroke: col || C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' };
      if (labX !== null) el('line', Object.assign({ x1: X(x), y1: Y(y), x2: X(x), y2: Y(y0ax) }, st), gAnnot);
      if (labY !== null) el('line', Object.assign({ x1: X(x), y1: Y(y), x2: X(o.x0), y2: Y(y) }, st), gAnnot);
      if (labX) texte(el('text', { x: X(x), y: Y(y0ax) + (y0ax === o.y0 ? 30 : 16), 'text-anchor': 'middle', 'font-size': 12.5, fill: C.encre }, gAnnot), labX);
      if (labY) {
        if (yt.length) {   // axe gradué : libellé dans le graphique, au-dessus du pointillé, pour ne pas chevaucher les graduations
          var ly_ = texte(el('text', { x: X(o.x0) + 6, y: Y(y) - 5, 'text-anchor': 'start', 'font-size': 12.5, fill: C.encre }, gAnnot), labY);
          try { var bb_ = ly_.getBBox(); gAnnot.insertBefore(el('rect', { x: bb_.x - 2, y: bb_.y, width: bb_.width + 4, height: bb_.height, rx: 2, fill: C.fond, 'fill-opacity': 0.85 }), ly_); } catch (er) { /* hors document */ }
        } else texte(el('text', { x: X(o.x0) - 7, y: Y(y) + 4, 'text-anchor': 'end', 'font-size': 12.5, fill: C.encre }, gAnnot), labY);
      }
    };
    R.fleche = function (x1, y1, x2, y2, col, ep) {
      var a = X(x1), bq = Y(y1), c = X(x2), dd = Y(y2), ang = Math.atan2(dd - bq, c - a), L = 8;
      el('line', { x1: a, y1: bq, x2: c, y2: dd, stroke: col || C.encre, 'stroke-width': ep || 1.6, 'stroke-linecap': 'round' }, gAnnot);
      el('path', { d: 'M' + c + ' ' + dd + ' L' + (c - L * Math.cos(ang - 0.45)) + ' ' + (dd - L * Math.sin(ang - 0.45)) + ' L' + (c - L * Math.cos(ang + 0.45)) + ' ' + (dd - L * Math.sin(ang + 0.45)) + ' Z', fill: col || C.encre }, gAnnot);
    };
    /* survol : séries [{nom, f, col}] lues à l'abscisse du pointeur ; fx formate l'abscisse */
    R.survol = function (series, op) {
      op = op || {};
      var bulle = div('gc-bulle', hote); bulle.hidden = true;
      var ligne = el('line', { y1: Y(o.y1), y2: Y(y0ax === o.y0 ? o.y0 : o.y0), stroke: C.gris, 'stroke-width': 1, visibility: 'hidden' }, gSurvol);
      var pts = series.map(function (s) { return el('circle', { r: 4.5, fill: s.col, stroke: C.fond, 'stroke-width': 2, visibility: 'hidden' }, gSurvol); });
      var cible = el('rect', { x: g, y: h, width: W - g - d, height: H - b - h, fill: 'transparent', style: 'cursor:crosshair' }, gSurvol);
      var xc = null;
      function montrer(x) {
        if (op.pas) x = Math.round(x / op.pas) * op.pas;
        if (op.snap) x = op.snap(x);
        x = Math.max(o.x0, Math.min(o.x1, x)); xc = x;
        ligne.setAttribute('x1', X(x)); ligne.setAttribute('x2', X(x)); ligne.setAttribute('visibility', 'visible');
        var lignes = [];
        series.forEach(function (s, i) {
          var v = s.f(x);
          if (v === null || v === undefined || !isFinite(v) || v < o.y0 - 1e-9 || v > o.y1 + 1e-9) { pts[i].setAttribute('visibility', 'hidden'); if (v === null || v === undefined || !isFinite(v)) return; }
          else { pts[i].setAttribute('cx', X(x)); pts[i].setAttribute('cy', Y(v)); pts[i].setAttribute('visibility', 'visible'); }
          lignes.push('<div class="gc-b-l"><span class="gc-cle" style="background:' + s.col + '"></span><b>' + (s.fv ? s.fv(v) : fr(v)) + '</b><span>' + htmlMath(s.nom) + '</span></div>');
        });
        bulle.innerHTML = '<div class="gc-b-t">' + (op.fx ? op.fx(x) : fr(x)) + '</div>' + lignes.join('');
        bulle.hidden = false;
        var sw = svg.getBoundingClientRect(), hw = hote.getBoundingClientRect(), echelle = sw.width / W;
        var px = X(x) * echelle + sw.left - hw.left, bw = bulle.offsetWidth;
        var gauche = px + 14 + bw > hw.width ? px - 14 - bw : px + 14;
        bulle.style.left = Math.max(0, gauche) + 'px';
        bulle.style.top = (h * echelle + sw.top - hw.top + 4) + 'px';
      }
      function cacher() { bulle.hidden = true; ligne.setAttribute('visibility', 'hidden'); pts.forEach(function (p) { p.setAttribute('visibility', 'hidden'); }); }
      function depuisEvt(ev) { var r = svg.getBoundingClientRect(); return Xi((ev.clientX - r.left) * W / r.width); }
      cible.addEventListener('pointermove', function (ev) { montrer(depuisEvt(ev)); });
      cible.addEventListener('pointerdown', function (ev) { montrer(depuisEvt(ev)); });
      cible.addEventListener('pointerleave', cacher);
      svg.setAttribute('tabindex', '0');
      svg.addEventListener('keydown', function (ev) {
        var st = op.pas || (o.x1 - o.x0) / 50;
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
          ev.preventDefault();
          montrer((xc === null ? (o.x0 + o.x1) / 2 : xc) + (ev.key === 'ArrowRight' ? st : -st));
        } else if (ev.key === 'Escape') cacher();
      });
      svg.addEventListener('blur', cacher);
      return cible;
    };
    return R;
  }

  /* ---------- habillage commun : légende, curseurs, encadré des valeurs ---------- */
  function Cadre(zone) {
    zone.innerHTML = '';
    var leg = div('gc-legende', zone), hote = div('gc-hote', zone), reg = div('gc-reglages', zone), cotes = div('gc-cotes', zone);
    leg.hidden = true; reg.hidden = true; cotes.hidden = true;
    return {
      zone: zone, hote: hote,
      legende: function (items) {
        leg.innerHTML = items.map(function (it) {
          return '<span class="gc-l"><span class="gc-cle' + (it.tirets ? ' gc-tirets' : '') + '" style="background:' + it.col + ';color:' + it.col + '"></span><span>' + htmlMath(it.nom) + '</span></span>';
        }).join('');
        leg.hidden = items.length < 2;
      },
      curseurs: function (defs, maj) {
        var v = {};
        reg.hidden = !defs.length;
        defs.forEach(function (d) {
          v[d.k] = d.val;
          var lab = document.createElement('label'); lab.className = 'gc-c';
          var nom = document.createElement('span'); nom.className = 'gc-c-nom';
          var inp = document.createElement('input');
          inp.type = 'range'; inp.min = d.min; inp.max = d.max; inp.step = d.step; inp.value = d.val;
          function aff() { nom.innerHTML = htmlMath(d.lab) + ' <b>' + (d.f ? d.f(v[d.k]) : fr(v[d.k])) + '</b>'; }
          inp.addEventListener('input', function () { v[d.k] = +inp.value; aff(); maj(); });
          aff(); lab.appendChild(nom); lab.appendChild(inp); reg.appendChild(lab);
        });
        return v;
      },
      choix: function (lab, options, val, maj) {
        var l = document.createElement('label'); l.className = 'gc-c gc-choix';
        var n = document.createElement('span'); n.className = 'gc-c-nom'; n.textContent = lab;
        var s = document.createElement('select');
        options.forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; if (o[0] === val) op.selected = true; s.appendChild(op); });
        s.addEventListener('change', function () { maj(s.value); });
        l.appendChild(n); l.appendChild(s); reg.insertBefore(l, reg.firstChild); reg.hidden = false;
        return s;
      },
      cotes: function (h) { cotes.innerHTML = h; cotes.hidden = !h; },
      vider: function () { hote.innerHTML = ''; }
    };
  }
  function relancer(zone, dessiner) {
    var l = zone.clientWidth, t = null;
    window.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(function () { if (Math.abs(zone.clientWidth - l) > 30) { l = zone.clientWidth; dessiner(); } }, 150);
    });
  }

  var G = {};

  /* ---------- options : profils de gain à l'échéance ---------- */
  G.option = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs(p.params || [], dessiner);
    var NOMS = { call: 'call', put: 'put', sj: 'action' };
    function gain(j, S) {
      var K = j.K ? v[j.K] : 0, pr = j.pr ? v[j.pr] : 0, x;
      if (j.t === 'call') x = Math.max(S - K, 0) - pr;
      else if (j.t === 'put') x = Math.max(K - S, 0) - pr;
      else x = S - v[j.S0];
      return j.s * x;
    }
    function total(S) { var t = 0; p.jambes.forEach(function (j) { t += gain(j, S); }); return t; }
    function val(expr) { return Function.apply(null, Object.keys(v).concat(['return ' + expr])).apply(null, Object.keys(v).map(function (k) { return v[k]; })); }
    function dessiner() {
      cad.vider();
      var x0 = p.x[0], x1 = p.x[1];
      var ks = [x0, x1]; p.jambes.forEach(function (j) { if (j.K) ks.push(v[j.K]); if (j.S0) ks.push(v[j.S0]); });
      ks = ks.filter(function (k) { return k >= x0 && k <= x1; }).sort(function (a, b) { return a - b; });
      var ymin = 0, ymax = 0;
      ks.forEach(function (S) { ymin = Math.min(ymin, total(S)); ymax = Math.max(ymax, total(S)); p.jambes.forEach(function (j) { if (p.jambes.length > 1) { ymin = Math.min(ymin, gain(j, S)); ymax = Math.max(ymax, gain(j, S)); } }); });
      var marge = (ymax - ymin) * 0.12 || 10, s5 = pas(ymax - ymin + 2 * marge, 5);
      var y0 = Math.floor((ymin - marge) / s5) * s5, y1 = Math.ceil((ymax + marge) / s5) * s5;
      var R = Repere(cad.hote, { x0: x0, x1: x1, y0: y0, y1: y1, H: p.H || 380, lx: '$S_{T}', ly: 'gain net', aria: p.aria || 'Profil de gain à l’échéance' });
      var cols = [C.s2, C.s3, C.pale], series = [], leg = [];
      if (p.jambes.length > 1) {
        p.jambes.forEach(function (j, i) {
          var f = function (S) { return gain(j, S); };
          R.courbe(f, x0, x1, { stroke: cols[i % 3], 'stroke-width': 2, 'stroke-opacity': 0.85 }, 400);
          series.push({ nom: j.nom, f: f, col: cols[i % 3] }); leg.push({ nom: j.nom, col: cols[i % 3] });
        });
      }
      R.courbe(total, x0, x1, { stroke: C.s1, 'stroke-width': 3 }, 400);
      series.push({ nom: p.nomTotal || 'position', f: total, col: C.s1 }); leg.push({ nom: p.nomTotal || 'position totale', col: C.s1 });
      cad.legende(leg);
      // prix d'exercice : repères verticaux
      var reps = [];
      (p.reperes || []).forEach(function (rp) {
        var x = val(rp.x), deja = reps.filter(function (q) { return Math.abs(q.x - x) < (x1 - x0) / 80; })[0];
        if (deja) deja.lab += '$ = $' + rp.lab.replace(/^\$/, ''); else reps.push({ x: x, lab: rp.lab });
      });
      reps.forEach(function (rp) {
        var x = rp.x;
        if (x < x0 || x > x1) return;
        R.segment(x, y0, x, y1, { stroke: C.pale, 'stroke-width': 1, 'stroke-dasharray': '3 4' }, 'annot');
        R.etiquette(x, y0, rp.lab, { anchor: 'middle', dy: -8, taille: 12.5, col: C.gris });
      });
      // seuils de rentabilité (zéros de la position totale, segments affines entre les points anguleux)
      var seuils = [];
      for (var i = 0; i < ks.length - 1; i++) {
        var a = ks[i], b = ks[i + 1], fa = total(a), fb = total(b);
        if (Math.abs(fa) < 1e-9 && i > 0) continue;
        if (fa === 0 && i === 0) seuils.push(a);
        else if (fa * fb < 0 || (fb === 0 && b < x1)) seuils.push(fb === 0 ? b : a + (b - a) * (-fa) / (fb - fa));
      }
      seuils.forEach(function (sx, k) {
        R.point(sx, 0, C.s1, 4.5, true);
        R.etiquette(sx, 0, fr(sx, 1), { anchor: 'middle', dy: (k % 2 ? 18 : -10), taille: 12, col: C.s1 });
      });
      // valeurs extrêmes
      var pe = (total(x1) - total(ks[ks.length - 2])), pd = (total(ks[1]) - total(x0));
      var vals = ks.map(total), gmax = Math.max.apply(null, vals), gmin = Math.min.apply(null, vals);
      var gainTxt = pe > 1e-9 ? 'illimité (croît avec ' + htmlMath('$S_{T}') + ')' : (pd < -1e-9 && total(0) > gmax ? fr(total(0), 1) + ' (si ' + htmlMath('$S_{T}') + ' = 0)' : fr(gmax, 1));
      var perteTxt = pe < -1e-9 ? 'illimitée (croît avec ' + htmlMath('$S_{T}') + ')' : (pd > 1e-9 && total(0) < gmin ? fr(-total(0), 1) + ' (si ' + htmlMath('$S_{T}') + ' = 0)' : fr(-gmin, 1));
      if (gmin >= 0 && pe >= -1e-9) perteTxt = 'aucune';
      cad.cotes('<span><em>Seuil' + (seuils.length > 1 ? 's' : '') + ' de rentabilité</em> ' + (seuils.length ? seuils.map(function (s) { return htmlMath('$S_{T}') + ' = ' + fr(s, 1); }).join(' et ') : 'aucun') + '</span>' +
        '<span><em>Gain maximal</em> ' + gainTxt + '</span><span><em>Perte maximale</em> ' + perteTxt + '</span>');
      R.survol(series, { fx: function (x) { return htmlMath('$S_{T}') + ' = ' + fr(x, 1); }, pas: (x1 - x0) / 200 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- IS/LM (IS : i = 10 + d − Y ; LM : trappe à i = 2, phase normale i = Y − c, cas classique Y = 7 + c) ----------
     Curseur « situation de départ » (21 décembre 2026) : il déplace IS avant la politique étudiée, pour partir de la trappe à
     liquidité, de la phase normale ou du cas classique ; un déplacement de LM la translate parallèlement (même pente). */
  G.islm = function (zone, p) {
    var cad = Cadre(zone), defs = [], V = 7;
    var NOM = { trappe: 'trappe à liquidité', normal: 'phase « normale »', classique: 'cas classique' };
    function IS(d) { return function (Y) { return 10 + d - Y; }; }
    function LM(c) { return function (Y) { return Y <= 2 + c ? 2 : (Y <= V + c ? Y - c : NaN); }; }
    function eq(d, c) {
      var Y = (10 + d + c) / 2, i = (10 + d - c) / 2, reg = 'normal';
      if (i < 2) { i = 2; Y = 8 + d; reg = 'trappe'; } else if (Y > V + c) { Y = V + c; i = 10 + d - Y; reg = 'classique'; }
      return { Y: Y, i: i, reg: reg };
    }
    var depart = !p.base && (p.budget || p.monnaie);
    if (depart) defs.push({ k: 'd0', lab: 'Situation de départ', min: -7.5, max: 6.5, step: 0.25, val: 0, f: function (x) { var e = eq(x, 0); return Math.abs(e.Y - V) < 1e-9 ? 'coude entre phase normale et cas classique' : (Math.abs(e.i - 2) < 1e-9 && e.reg === 'normal' ? 'coude entre trappe et phase normale' : NOM[e.reg]); } });
    if (p.budget) defs.push({ k: 'd', lab: p.labBudget || 'Politique budgétaire : déplacement de IS', min: p.budget[0], max: p.budget[1], step: 0.25, val: p.d || 0, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 2); } });
    if (p.monnaie) defs.push({ k: 'c', lab: 'Politique monétaire : déplacement de LM', min: p.monnaie[0], max: p.monnaie[1], step: 0.25, val: p.c || 0, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 2); } });
    var v = cad.curseurs(defs, dessiner);
    function tracerLM(R, c, st) {
      // segment horizontal (trappe), segment de pente 1 (phase normale), segment vertical (cas classique) ; si le coude de la
      // trappe sort du repère (c < −2), LM coupe l'axe des ordonnées en i = −c, sans changer de pente
      var pts = 2 + c >= 0 ? [[0, 2], [2 + c, 2], [V + c, V], [V + c, 13]] : [[0, -c], [V + c, V], [V + c, 13]];
      R.chemin(pts, st);
    }
    var COM = {
      budget: {
        trappe: 'En trappe à liquidité, le taux d’intérêt reste à son plancher : la politique budgétaire joue à plein, sans effet d’éviction, et le revenu varie du montant intégral du déplacement de IS.',
        normal: 'Dans la phase « normale », le taux d’intérêt varie dans le même sens que la dépense publique : l’effet d’éviction est partiel et, avec les pentes retenues ici, le revenu ne varie que de la moitié du déplacement de IS.',
        classique: 'Dans le cas classique, LM est verticale : la politique budgétaire ne modifie que le taux d’intérêt, l’éviction est totale et le revenu reste inchangé.'
      },
      monnaie: {
        trappe: 'En trappe à liquidité, la monnaie supplémentaire est thésaurisée et le taux d’intérêt ne peut plus baisser : la politique monétaire est inopérante, le revenu ne change pas.',
        normal: 'Dans la phase « normale », la politique monétaire fait varier le taux d’intérêt, donc l’investissement et le revenu : elle est efficace.',
        classique: 'Dans le cas classique, la monnaie ne sert qu’aux transactions : le revenu varie du montant intégral du déplacement de LM, la politique monétaire est pleinement efficace.'
      }
    };
    function dessiner() {
      cad.vider();
      var d0 = depart ? v.d0 : 0;
      var d = p.budget ? v.d : (p.d || 0), c = p.monnaie ? v.c : (p.c || 0);
      var choc = (d !== 0 || c !== 0) && !p.base, D = d0 + d;
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 12, H: p.H || 400, xt: false, yt: false, g: 30, lx: 'revenu $Y', ly: 'taux d’intérêt $i', aria: p.aria || 'Modèle IS/LM' });
      var E0 = p.base ? eq(d, c) : eq(d0, 0), E1 = p.base ? E0 : eq(D, c);
      var leg = [];
      if (choc) {
        if (d) R.courbe(IS(d0), 0, 10 + d0, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.7 });
        if (c) tracerLM(R, 0, { stroke: C.s1, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.7 });
        leg.push({ nom: d && c ? 'IS et LM initiales' : (d ? 'IS initiale' : 'LM initiale'), col: C.pale, tirets: true });
      }
      var Dt = p.base ? d : D;
      R.courbe(IS(Dt), 0, 10 + Dt, { stroke: C.s2, 'stroke-width': 3 });
      tracerLM(R, c, { stroke: C.s1, 'stroke-width': 3 });
      leg.unshift({ nom: choc && d ? 'IS après la politique budgétaire' : 'IS', col: C.s2 }, { nom: choc && c ? 'LM après la politique monétaire' : 'LM', col: C.s1 });
      cad.legende(leg);
      var xl = Math.max(0.6, Math.min(10 + Dt, 11.6) - 0.15);
      R.etiquette(xl, Math.min(11.5, IS(Dt)(xl) + 0.45), d && choc ? 'IS′' : 'IS', { anchor: 'end', col: C.s2, gras: true });
      R.etiquette(V + c + 0.2, 11.4, c && choc ? 'LM′' : 'LM', { col: C.s1, gras: true });
      var gl = { taille: 11, col: C.gris };
      if (2 + c > 0.6) R.etiquette(Math.max(0.3, (2 + c) / 2), 2, 'trappe', Object.assign({ anchor: 'middle', dy: 16 }, gl));
      R.etiquette(V + c, 9.7, 'cas classique', Object.assign({ anchor: 'end', dx: -8 }, gl));
      R.etiquette((Math.max(2 + c, 0) + V + c) / 2 + 0.3, (Math.max(2, -c) + V) / 2, 'phase « normale »', Object.assign({ anchor: 'start', dx: 12, dy: 16 }, gl));
      if (choc) {
        R.guide(E0.Y, E0.i, '$Y^{*}_{0}', '$i^{*}_{0}');
        R.guide(E1.Y, E1.i, Math.abs(E1.Y - E0.Y) > 0.2 ? '$Y^{*}_{1}' : null, Math.abs(E1.i - E0.i) > 0.2 ? '$i^{*}_{1}' : null);
        R.point(E0.Y, E0.i, C.pale, 5);
        if (d && !c && Math.abs(d) > 0.1) {
          var Ys = 10 + D - E0.i;
          if (Math.abs(Ys - E1.Y) > 0.15) {
            R.point(Ys, E0.i, C.s2, 4.5, true);
            R.segment(E0.Y, E0.i, Ys, E0.i, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '2 3' }, 'annot');
            R.etiquette(Ys, E0.i, '$Y_{1}', { anchor: 'middle', dy: -10, col: C.s2, taille: 12.5 });
            R.fleche(Ys, E0.i, E1.Y + (Ys > E1.Y ? 0.18 : -0.18), E1.i, C.gris, 1.3);
          }
        }
        if (c && !d && Math.abs(c) > 0.1) {
          var i1 = LM(c)(E0.Y);
          if (isFinite(i1) && Math.abs(i1 - E1.i) > 0.15) { R.point(E0.Y, i1, C.s1, 4.5, true); R.guide(E0.Y, i1, null, '$i_{1}'); }
        }
        R.point(E1.Y, E1.i, C.s1, 6);
      } else {
        R.guide(E1.Y, E1.i, '$Y^{*}', '$i^{*}'); R.point(E1.Y, E1.i, C.s1, 6);
      }
      var REG = { trappe: 'trappe à liquidité : la politique monétaire est inopérante, la politique budgétaire pleinement efficace', normal: 'phase « normale » de LM : politiques budgétaire et monétaire sont toutes deux efficaces (la relance budgétaire subit une éviction partielle)', classique: 'cas classique : la politique budgétaire ne fait que relever le taux (éviction totale), la politique monétaire est pleinement efficace' };
      var t = '';
      if (choc) {
        var dY = E1.Y - E0.Y, di = E1.i - E0.i;
        t = '<span><em>Revenu</em> ' + fr(E0.Y, 2) + ' → <b>' + fr(E1.Y, 2) + '</b> (' + (dY >= 0 ? '+' : '') + fr(dY, 2) + ')</span><span><em>Taux d’intérêt</em> ' + fr(E0.i, 2) + ' → <b>' + fr(E1.i, 2) + '</b> (' + (di >= 0 ? '+' : '') + fr(di, 2) + ')</span>';
        if (d && !c) { var ev = (10 + D - E0.i) - E1.Y; if (Math.abs(ev) > 0.01) t += '<span><em>Effet d’éviction</em> ' + fr(Math.abs(ev), 2) + ' (à taux inchangé, le revenu aurait atteint ' + fr(10 + D - E0.i, 2) + ')</span>'; }
        var pol = d && !c ? 'budget' : (c && !d ? 'monnaie' : null);
        var com = '';
        if (E0.reg === E1.reg) com = 'Départ et arrivée en ' + NOM[E1.reg] + '. ' + (pol ? COM[pol][E1.reg] : REG[E1.reg].charAt(0).toUpperCase() + REG[E1.reg].slice(1) + '.');
        else com = 'Départ en ' + NOM[E0.reg] + ', arrivée en ' + NOM[E1.reg] + ' : la politique fait changer l’économie de régime, et son effet combine les deux cas. ' + (pol ? COM[pol][E1.reg] : '');
        t += '<span class="gc-regime">' + com + '</span>';
      } else {
        t = '<span><em>Équilibre</em> ' + htmlMath('$Y^{*}') + ' = ' + fr(E1.Y, 2) + ', ' + htmlMath('$i^{*}') + ' = ' + fr(E1.i, 2) + '</span><span class="gc-regime">' + REG[E1.reg].charAt(0).toUpperCase() + REG[E1.reg].slice(1) + '.</span>';
      }
      cad.cotes(t);
      var series = [{ nom: choc && d ? 'IS′' : 'IS', f: IS(Dt), col: C.s2 }, { nom: choc && c ? 'LM′' : 'LM', f: LM(c), col: C.s1 }];
      if (choc) { if (d) series.push({ nom: 'IS initiale', f: IS(d0), col: C.pale }); if (c) series.push({ nom: 'LM initiale', f: LM(0), col: C.pale }); }
      R.survol(series, { fx: function (x) { return htmlMath('$Y') + ' = ' + fr(x, 2); }, pas: 0.05 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Solow (fonction de production √k), construction en quatre étapes ---------- */
  G.solow1 = function (zone, p) {
    var cad = Cadre(zone), et = p.etape || 4;
    var v = et === 4 ? cad.curseurs([
      { k: 's', lab: 'Taux d’épargne $s', min: 0.05, max: 0.5, step: 0.01, val: 0.2, f: function (x) { return fr(x, 2); } },
      { k: 'dl', lab: 'Taux de dépréciation $δ', min: 0.02, max: 0.12, step: 0.005, val: 0.05, f: function (x) { return fr(x, 3); } }
    ], dessiner) : { s: 0.2, dl: 0.05 };
    function dessiner() {
      cad.vider();
      var s = v.s, dl = v.dl, ks = Math.pow(s / dl, 2), ys = s / dl, is = s * ys, cs = ys - is;
      var x1 = et === 4 ? Math.max(36, Math.ceil(ks * 1.35 / 10) * 10) : 36, y1 = Math.max(6.5, Math.ceil(Math.sqrt(x1) * 1.12));
      var R = Repere(cad.hote, { x0: 0, x1: x1, y0: 0, y1: y1, H: p.H || 380, lx: 'capital par tête $k', ly: 'production par tête $y', aria: 'Modèle de Solow : production, investissement et dépréciation par tête' });
      var f = function (k) { return Math.sqrt(k); }, i = function (k) { return s * Math.sqrt(k); }, dk = function (k) { return dl * k; };
      var series = [{ nom: '$y$ = $f$($k$)', f: f, col: C.s1 }];
      R.courbe(f, 0, x1, { stroke: C.s1, 'stroke-width': 3 }, 300);
      R.etiquette(x1, f(x1), '$y$ = √$k', { anchor: 'end', dy: -10, col: C.s1, gras: true });
      if (et >= 2) { R.courbe(i, 0, x1, { stroke: C.s2, 'stroke-width': 2.5 }, 300); series.push({ nom: '$i$ = $s f$($k$)', f: i, col: C.s2 }); R.etiquette(x1, i(x1), '$i$ = $s$√$k', { anchor: 'end', dy: -10, col: C.s2, gras: true }); }
      if (et >= 3) { R.courbe(dk, 0, x1, { stroke: C.s3, 'stroke-width': 2.5 }, 2); series.push({ nom: '$δk', f: dk, col: C.s3 }); var xe = Math.min(x1, y1 / dl); R.etiquette(xe, dk(xe), '$δk', { anchor: 'end', dx: -6, dy: -8, col: C.s3, gras: true }); }
      cad.legende(series.map(function (q) { return { nom: q.nom, col: q.col }; }));
      if (et === 4) {
        R.guide(ks, ys, '$k^{*}', '$y^{*}'); R.guide(ks, is, null, '$i^{*}');
        R.segment(ks, is, ks, ys, { stroke: C.encre, 'stroke-width': 1.6 }, 'annot');
        R.etiquette(ks, (is + ys) / 2, '$c^{*}$ = ' + fr(cs, 2), { dx: 8, taille: 13 });
        R.point(ks, ys, C.s1, 5); R.point(ks, is, C.s2, 6);
        cad.cotes('<span><em>État stationnaire</em> ' + htmlMath('$k^{*}') + ' = (s/δ)² = <b>' + fr(ks, 2) + '</b></span><span>' + htmlMath('$y^{*}') + ' = ' + fr(ys, 2) + '</span><span>' + htmlMath('$i^{*}') + ' = ' + fr(is, 2) + '</span><span>' + htmlMath('$c^{*}') + ' = ' + fr(cs, 2) + '</span>');
      }
      R.survol(series, { fx: function (x) { return htmlMath('$k') + ' = ' + fr(x, 1); }, pas: x1 / 360 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Solow avec progrès technique (unités de travail efficace) ---------- */
  G.solow2 = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Taux d’épargne $s', min: 0.1, max: 0.6, step: 0.01, val: 0.35, f: function (x) { return fr(x, 2); } },
      { k: 'a', lab: 'Élasticité du capital $α', min: 0.15, max: 0.5, step: 0.01, val: 0.25, f: function (x) { return fr(x, 2); } },
      { k: 'm', lab: '$δ + γ + n', min: 0.2, max: 0.7, step: 0.01, val: 0.45, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = v.s, a = v.a, m = v.m, ks = Math.pow(s / m, 1 / (1 - a)), ys = Math.pow(ks, a);
      var x1 = Math.max(1, Math.ceil(ks * 1.4 * 5) / 5), y1 = Math.max(1.05, Math.ceil(Math.pow(x1, a) * 1.12 * 10) / 10);
      var R = Repere(cad.hote, { x0: 0, x1: x1, y0: 0, y1: y1, H: p.H || 380, lx: 'capital par tête efficace $k̃', ly: 'revenu par tête efficace $ỹ', aria: 'Équilibre du modèle de Solow en unités de travail efficace' });
      var f = function (k) { return Math.pow(k, a); }, i = function (k) { return s * Math.pow(k, a); }, dk = function (k) { return m * k; };
      R.courbe(f, 0, x1, { stroke: C.s1, 'stroke-width': 3 }, 400);
      R.courbe(i, 0, x1, { stroke: C.s2, 'stroke-width': 2.5 }, 400);
      R.courbe(dk, 0, x1, { stroke: C.s3, 'stroke-width': 2.5 }, 2);
      R.etiquette(x1, f(x1), '$ỹ$ = $k̃^{α}', { anchor: 'end', dy: 18, col: C.s1, gras: true });
      R.etiquette(x1, i(x1), '$s k̃^{α}', { anchor: 'end', dy: 18, col: C.s2, gras: true });
      var xe = Math.min(x1, y1 / m); R.etiquette(xe, dk(xe), '$(δ + γ + n) k̃', { anchor: 'end', dx: -8, dy: -6, col: C.s3, gras: true });
      cad.legende([{ nom: 'production $k̃^{α}', col: C.s1 }, { nom: 'investissement $s k̃^{α}', col: C.s2 }, { nom: 'investissement de maintien $(δ+γ+n) k̃', col: C.s3 }]);
      R.guide(ks, ys, '$k̃^{*}', '$ỹ^{*}'); R.guide(ks, s * ys, null, '$s ỹ^{*}');
      R.point(ks, ys, C.s1, 5); R.point(ks, s * ys, C.s2, 6);
      cad.cotes('<span><em>État stationnaire</em> ' + htmlMath('$k̃^{*}') + ' = (s / (δ+γ+n))<sup>1/(1−α)</sup> = <b>' + fr(ks, 3) + '</b></span><span>' + htmlMath('$ỹ^{*}') + ' = ' + fr(ys, 3) + '</span><span>consommation par tête efficace ' + fr((1 - s) * ys, 3) + '</span>');
      R.survol([{ nom: '$k̃^{α}', f: f, col: C.s1 }, { nom: '$s k̃^{α}', f: i, col: C.s2 }, { nom: '$(δ+γ+n) k̃', f: dk, col: C.s3 }], { fx: function (x) { return htmlMath('$k̃') + ' = ' + fr(x, 3); }, pas: x1 / 300 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe de Lorenz (déciles) et indice de Gini ---------- */
  G.lorenz = function (zone, p) {
    var cad = Cadre(zone), pts = p.points, mode = 'donnees', serie = null;
    var v = { a: 2.2 };
    if (p.gini) {
      /* plusieurs jeux de données (sélecteur d'années, 21 décembre 2026) : p.series = [{ nom, points, gini }] */
      var jeux = p.series || [{ nom: p.nomDonnees || 'Données', points: p.points }];
      var opts = jeux.map(function (s, i) { return ['d' + i, s.nom]; });
      var defaut = 'd' + (p.defaut != null ? p.defaut : 0);
      serie = jeux[+defaut.slice(1)]; pts = serie.points;
      opts.push(['pareto', 'Loi de Pareto (paramètre réglable)']);
      cad.choix('Répartition', opts, defaut, function (m) {
        if (m === 'pareto') mode = 'pareto';
        else { mode = 'donnees'; serie = jeux[+m.slice(1)]; pts = serie.points; }
        reg.hidden = m !== 'pareto'; dessiner();
      });
      var rr = cad.curseurs([{ k: 'a', lab: 'Paramètre $α$ (plus il est élevé, plus la répartition est égale)', min: 1.1, max: 5, step: 0.05, val: 2.2, f: function (x) { return fr(x, 2); } }], dessiner);
      v = rr;
      var reg = zone.querySelector('.gc-reglages .gc-c:not(.gc-choix)'); if (reg) reg.hidden = true;
    }
    function Lp(q) { return 1 - Math.pow(1 - q, 1 - 1 / v.a); }
    function Ld(q) {
      for (var i = 1; i < pts.length; i++) if (q <= pts[i][0] + 1e-12) { var a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (q - a[0]) / (b[0] - a[0]); }
      return 1;
    }
    function dessiner() {
      cad.vider();
      var L = mode === 'pareto' ? Lp : Ld;
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: 0, y1: 1, H: p.H || 420, xt: [0, 0.2, 0.4, 0.6, 0.8, 1], yt: [0, 0.2, 0.4, 0.6, 0.8, 1], fx: function (t) { return fr(100 * t, 0) + ' %'; }, fy: function (t) { return fr(100 * t, 0) + ' %'; }, lx: 'part cumulée de la population', ly: 'part cumulée des revenus', aria: 'Courbe de Lorenz' });
      var I = 0, N = 400; for (var i = 0; i < N; i++) I += (L(i / N) + L((i + 1) / N)) / 2 / N;
      var gini = 1 - 2 * I;
      if (p.gini) {
        R.aire(function (q) { return q; }, L, 0, 1, C.s1, 0.12);
        R.aire(L, function () { return 0; }, 0, 1, C.s2, 0.08);
        R.etiquette(0.52, (0.52 + L(0.52)) / 2 + 0.01, 'A', { anchor: 'middle', col: C.s1, gras: true, taille: 15 });
        R.etiquette(0.78, L(0.78) / 3, 'B', { anchor: 'middle', col: C.s2, gras: true, taille: 15 });
      }
      R.segment(0, 0, 1, 1, { stroke: C.encre, 'stroke-width': 1.5, 'stroke-dasharray': '6 5' });
      R.courbe(L, 0, 1, { stroke: C.s1, 'stroke-width': 3 }, mode === 'pareto' ? 300 : 1000);
      if (mode === 'donnees') pts.forEach(function (q) { if (q[0] > 0 && q[0] < 1) R.point(q[0], q[1], C.s1, 3.5); });
      cad.legende([{ nom: 'courbe de Lorenz', col: C.s1 }, { nom: 'égalité parfaite', col: C.encre, tirets: true }]);
      cad.cotes((p.gini ? '<span><em>Indice de Gini</em> G = A / (A + B) = <b>' + fr(gini, 2) + '</b>' + (mode === 'donnees' && serie && serie.gini != null ? ' (calculé sur les déciles ; indice publié : ' + fr(serie.gini, 3) + ')' : '') + '</span>' : '') +
        (mode === 'donnees' ? '<span>Les 50 % les plus modestes perçoivent ' + fr(100 * L(0.5), 1) + ' % des revenus ; les 10 % les plus aisés, ' + fr(100 * (1 - L(0.9)), 1) + ' %.</span>' : '<span>Les 50 % les plus modestes perçoivent ' + fr(100 * L(0.5), 1) + ' % des revenus.</span>'));
      R.survol([{ nom: 'des revenus', f: L, col: C.s1, fv: function (y) { return fr(100 * y, 1) + ' %'; } }], {
        fx: function (x) { return 'les ' + fr(100 * x, 0) + ' % les plus modestes'; },
        snap: mode === 'donnees' ? function (x) { var m = pts[0][0], dm = 9; pts.forEach(function (q) { if (Math.abs(q[0] - x) < dm) { dm = Math.abs(q[0] - x); m = q[0]; } }); return m; } : null,
        pas: mode === 'donnees' ? null : 0.01
      });
    }
    dessiner(); relancer(zone, dessiner);
    if (p.tableau) {
      var det = document.createElement('details'); det.className = 'gc-donnees';
      det.innerHTML = '<summary>Données de la courbe</summary><table><thead><tr><th>Part cumulée de la population</th><th>Part cumulée des revenus</th></tr></thead><tbody>' +
        pts.map(function (q) { return '<tr><td>' + fr(100 * q[0], 0) + ' %</td><td>' + fr(100 * q[1], 1) + ' %</td></tr>'; }).join('') + '</tbody></table>';
      zone.appendChild(det);
    }
  };

  /* ---------- coûts et recettes de l'entreprise ---------- */
  G.couts = function (zone, p) {
    var cad = Cadre(zone), defs = [
      { k: 'F', lab: 'Coûts fixes', min: 2, max: 20, step: 0.5, val: 10, f: function (x) { return fr(x, 1); } },
      { k: 'c', lab: 'Paramètre de coût $c$ (C = F + c q²)', min: 0.5, max: 4, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }];
    if (p.mode === 'recette') defs.push({ k: 'a', lab: 'Paramètre de recette $a$ (R = a q − q²)', min: 6, max: 20, step: 0.5, val: 12, f: function (x) { return fr(x, 1); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var F = v.F, c = v.c, a = v.a || 12;
      var Cq = function (q) { return F + c * q * q; }, Cm = function (q) { return 2 * c * q; }, CM = function (q) { return q > 0.02 ? Cq(q) / q : NaN; };
      var Rq = function (q) { return a * q - q * q; }, Rm = function (q) { return a - 2 * q; };
      var qs = p.mode === 'recette' ? a / (2 * (c + 1)) : Math.sqrt(F / c);
      var x1 = Math.max(4, Math.ceil(qs * 1.8)), y1 = p.mode === 'recette' ? Math.max(40, Math.ceil(Math.max(Rq(a / 2), Cq(qs) * 1.4) / 10) * 10) : 40;
      var R = Repere(cad.hote, { x0: 0, x1: x1, y0: 0, y1: y1, H: p.H || 380, lx: 'quantité $q', ly: 'unités monétaires', aria: 'Coûts et recettes en fonction de la quantité produite' });
      var series = [{ nom: 'coût total $C(q)', f: Cq, col: C.encre }];
      R.courbe(Cq, 0, x1, { stroke: C.encre, 'stroke-width': 2.5 });
      R.courbe(Cm, 0, x1, { stroke: C.s1, 'stroke-width': 2.5 }); series.push({ nom: 'coût marginal $C′(q)', f: Cm, col: C.s1 });
      if (p.mode === 'recette') {
        R.courbe(Rq, 0, x1, { stroke: C.pale, 'stroke-width': 2.5 }); series.push({ nom: 'recette totale $R(q)', f: Rq, col: C.pale });
        R.courbe(Rm, 0, x1, { stroke: C.s2, 'stroke-width': 2.5 }); series.push({ nom: 'recette marginale $R′(q)', f: Rm, col: C.s2 });
        R.guide(qs, Cm(qs), '$q^{*}', null); R.point(qs, Cm(qs), C.s1, 6);
        R.etiquette(qs, Cm(qs), '$C′(q)$ = $R′(q)', { dx: 10, dy: 18, taille: 12.5 });
        var pi = Rq(qs) - Cq(qs);
        cad.cotes('<span><em>Optimum</em> ' + htmlMath('$q^{*}') + ' = ' + fr(qs, 2) + ' (coût marginal = recette marginale = ' + fr(Cm(qs), 2) + ')</span><span><em>Profit</em> R − C = ' + fr(Rq(qs), 2) + ' − ' + fr(Cq(qs), 2) + ' = <b>' + fr(pi, 2) + '</b></span>');
      } else {
        R.courbe(CM, 0.02, x1, { stroke: C.s2, 'stroke-width': 2.5 }); series.push({ nom: 'coût moyen $CM(q)', f: CM, col: C.s2 });
        R.segment(0.02 * x1, 0, 0.02 * x1, F, { stroke: C.gris, 'stroke-width': 1.2 }, 'annot');
        R.etiquette(0.02 * x1, F / 2, 'coûts fixes', { dx: 6, taille: 12, col: C.gris });
        R.guide(qs, Cm(qs), '$q^{*}', null); R.point(qs, Cm(qs), C.s1, 6);
        R.etiquette(qs, Cm(qs), '$C′(q)$ = $CM(q)', { dx: 10, dy: 18, taille: 12.5 });
        cad.cotes('<span><em>Minimum du coût moyen</em> ' + htmlMath('$q^{*}') + ' = √(F/c) = ' + fr(qs, 2) + ', où ' + htmlMath('$C′(q^{*})') + ' = ' + htmlMath('$CM(q^{*})') + ' = <b>' + fr(Cm(qs), 2) + '</b></span>');
      }
      cad.legende(series.map(function (q) { return { nom: q.nom, col: q.col }; }));
      R.survol(series, { fx: function (x) { return htmlMath('$q') + ' = ' + fr(x, 2); }, pas: x1 / 200 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- frontière efficiente et droite de marché des capitaux ---------- */
  G.frontiere = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([{ k: 'rf', lab: 'Taux sans risque $r_{f}', min: 0, max: 6, step: 0.25, val: 2, f: function (x) { return fr(x, 2) + ' %'; } }], dessiner);
    var A = 46, B = 65.75, M0 = 7.3, smin = Math.sqrt(B);
    function sig(mu) { return Math.sqrt(A * (mu - M0) * (mu - M0) + B); }
    function muEff(s) { return s < smin ? NaN : M0 + Math.sqrt((s * s - B) / A); }
    function dessiner() {
      cad.vider();
      var rf = v.rf, a = B / (A * (M0 - rf)), muT = M0 + a, sT = sig(muT), sh = (muT - rf) / sT;
      var R = Repere(cad.hote, { x0: 0, x1: 35, y0: 0, y1: 14, H: p.H || 420, xt: [0, 5, 10, 15, 20, 25, 30, 35], yt: [0, 2, 4, 6, 8, 10, 12, 14], fx: function (t) { return t + ' %'; }, fy: function (t) { return t + ' %'; }, lx: 'écart-type $σ_{P}', ly: 'rendement espéré $μ_{P}', aria: 'Frontière des portefeuilles et droite de marché des capitaux' });
      var bas = [], haut = [];
      for (var mu = 2.2; mu <= M0; mu += 0.02) bas.push([sig(mu), mu]);
      for (mu = M0; mu <= 12.3; mu += 0.02) haut.push([sig(mu), mu]);
      R.chemin(bas, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 });
      R.chemin(haut, { stroke: C.s2, 'stroke-width': 3 });
      var cml = function (s) { return rf + sh * s; };
      R.courbe(cml, 0, Math.min(35, (14 - rf) / sh), { stroke: C.s1, 'stroke-width': 2.5 }, 2);
      cad.legende([{ nom: 'frontière efficiente', col: C.s2 }, { nom: 'portefeuilles inefficients', col: C.s2, tirets: true }, { nom: 'droite de marché des capitaux', col: C.s1 }]);
      R.point(0, rf, C.s1, 5); R.etiquette(0, rf, '$r_{f}', { dx: 8, dy: -8 });
      R.point(20, 10, C.encre, 4.5); R.etiquette(20, 10, '$A_{1}', { dx: 8, dy: 14 });
      R.point(12, 6, C.encre, 4.5); R.etiquette(12, 6, '$A_{2}', { dx: 8, dy: 14 });
      R.point(smin, M0, C.s3, 5.5); R.etiquette(smin, M0, 'variance minimale', { dx: 12, dy: 24, taille: 12, col: C.gris });
      R.point(sT, muT, C.s1, 6.5); R.etiquette(sT, muT, '$T', { anchor: 'end', dx: -10, dy: -9, gras: true, col: C.s1 });
      cad.cotes('<span><em>Portefeuille tangent</em> σ = ' + fr(sT, 2) + ' %, μ = ' + fr(muT, 2) + ' %</span><span><em>Ratio de Sharpe</em> (μ<sub>T</sub> − r<sub>f</sub>) / σ<sub>T</sub> = <b>' + fr(sh, 3) + '</b></span>');
      R.survol([{ nom: 'droite de marché', f: cml, col: C.s1, fv: function (y) { return fr(y, 2) + ' %'; } }, { nom: 'frontière efficiente', f: muEff, col: C.s2, fv: function (y) { return fr(y, 2) + ' %'; } }], { fx: function (x) { return 'σ = ' + fr(x, 1) + ' %'; }, pas: 0.1 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- diagramme de phase chômage–inflation (trajectoire en spirale) ---------- */
  G.phase = function (zone, p) {
    var cad = Cadre(zone), us = 3, ps = 2.5, depart = [4.7, 2.5], anim = null;
    function dessiner() {
      cad.vider(); if (anim) cancelAnimationFrame(anim);
      var R = Repere(cad.hote, { x0: 0, x1: 6.5, y0: 0, y1: 5.2, H: p.H || 400, xt: false, yt: false, g: 46, lx: '$u_{t}', ly: '$π_{t}', aria: 'Dynamique du chômage et de l’inflation autour de l’équilibre' });
      var du = function (u) { return 0.5 * (u - us) + ps; }, dp = function (u) { return -0.5 * (u - us) + ps; };
      R.courbe(du, 0, 6.2, { stroke: C.s2, 'stroke-width': 2.5 }, 2); R.courbe(dp, 0, 6.2, { stroke: C.s1, 'stroke-width': 2.5 }, 2);
      R.etiquette(6.2, du(6.2), '$Δu_{t}$ = 0', { anchor: 'end', dy: -10, col: C.s2, gras: true });
      R.etiquette(6.2, dp(6.2), '$Δπ_{t}$ = 0', { anchor: 'end', dy: 18, col: C.s1, gras: true });
      R.guide(us, ps, '$u^{*}', '$π^{*}'); R.point(us, ps, C.encre, 5);
      R.etiquette(0, 4, '$μ', { anchor: 'end', dx: -6, dy: 4, fond: false }); R.etiquette(0, 1, '$μ − g', { anchor: 'end', dx: -6, dy: 4, fond: false });
      [[3, 4.35, 0.45, -0.32, '$u$ ↑, $π$ ↓', 3, 4.85], [1.3, 2.95, 0.45, 0.32, '$u$ ↑, $π$ ↑', 1.25, 2.12], [5.05, 2.1, -0.45, -0.32, '$u$ ↓, $π$ ↓', 5.25, 1.64], [3, 0.75, -0.45, 0.32, '$u$ ↓, $π$ ↑', 3, 0.33]].forEach(function (q) {
        R.fleche(q[0] - q[2] / 2, q[1] - q[3] / 2, q[0] + q[2] / 2, q[1] + q[3] / 2, C.gris, 1.6);
        R.etiquette(q[5], q[6], q[4], { anchor: 'middle', taille: 11.5, col: C.gris });
      });
      cad.legende([{ nom: 'chômage stable : $Δu_{t}$ = 0', col: C.s2 }, { nom: 'inflation stable : $Δπ_{t}$ = 0', col: C.s1 }, { nom: 'trajectoire', col: C.s3 }]);
      // trajectoire : rotation horaire amortie autour de (u*, π*)
      var th = 12 * Math.PI / 180, rho = 0.972, z = [depart[0] - us, depart[1] - ps], pts = [[depart[0], depart[1]]];
      for (var k = 0; k < 120; k++) { z = [rho * (z[0] * Math.cos(th) + z[1] * Math.sin(th)), rho * (-z[0] * Math.sin(th) + z[1] * Math.cos(th))]; pts.push([us + z[0], ps + z[1]]); }
      var chemin = R.chemin([], { stroke: C.s3, 'stroke-width': 2.5 });
      var pt0 = R.point(depart[0], depart[1], C.s3, 5.5);
      R.etiquette(depart[0], depart[1], '$(u_{0}, π_{0})', { dx: 10, dy: -8, col: C.s3, gras: true });
      function seg(n) { return pts.slice(0, n).map(function (q, i) { return (i ? 'L' : 'M') + R.X(q[0]).toFixed(1) + ' ' + R.Y(q[1]).toFixed(1); }).join(' '); }
      if (reduit) chemin.setAttribute('d', seg(pts.length));
      else { var n = 1; (function pas_() { n += 2; chemin.setAttribute('d', seg(Math.min(n, pts.length))); if (n < pts.length) anim = requestAnimationFrame(pas_); })(); }
      var cible = R.svg; cible.style.cursor = 'crosshair';
      cible.addEventListener('click', function (ev) {
        var r = cible.getBoundingClientRect(), x = R.Xi((ev.clientX - r.left) * R.W / r.width), y = R.Yi((ev.clientY - r.top) * R.H / r.height);
        if (x > 0.1 && x < 6.4 && y > 0.1 && y < 5.1) { depart = [x, y]; dessiner(); }
      });
      cad.cotes('<span>Cliquez ou touchez le graphique pour choisir le point de départ : l’économie converge en spirale vers ' + htmlMath('$(u^{*}, π^{*})') + '.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe des taux de l'État (TEC de la Banque de France) ---------- */
  G.tauxEtat = function (zone, p) {
    var cad = Cadre(zone), m = p.mat, r = p.taux, n = m.length, i, d = [], s = [];
    // interpolation monotone (Fritsch-Butland) entre les maturités publiées : pas d'oscillation artificielle
    for (i = 0; i < n - 1; i++) d.push((r[i + 1] - r[i]) / (m[i + 1] - m[i]));
    s[0] = d[0]; s[n - 1] = d[n - 2];
    for (i = 1; i < n - 1; i++) s[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (m[i + 1] - m[i - 1]) / ((2 * m[i + 1] - m[i] - m[i - 1]) / d[i - 1] + (m[i + 1] + m[i] - 2 * m[i - 1]) / d[i]);
    function F(x) {
      if (x <= m[0]) return r[0];
      if (x >= m[n - 1]) return r[n - 1];
      var k = 0; while (x > m[k + 1]) k++;
      var h = m[k + 1] - m[k], t = (x - m[k]) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * r[k] + (t3 - 2 * t2 + t) * h * s[k] + (-2 * t3 + 3 * t2) * r[k + 1] + (t3 - t2) * h * s[k + 1];
    }
    function val(mm) { var k = m.indexOf(mm); return k >= 0 ? r[k] : F(mm); }
    function dessiner() {
      cad.vider();
      var R = Repere(cad.hote, { x0: 0, x1: p.xmax || 30, y0: p.y0 || 1.5, y1: p.y1 || 5, H: p.H || 400, xt: [0, 5, 10, 15, 20, 25, 30],
        fx: function (t) { return t ? t + ' ans' : '0'; }, fy: function (t) { return fr(t, 1) + ' %'; },
        lx: 'maturité (années)', ly: 'taux actuariel (%)', aria: p.aria || 'Courbe des taux' });
      R.courbe(F, m[0], m[n - 1], { stroke: C.s1, 'stroke-width': 2.5 }, 300);
      for (i = 0; i < n; i++) R.point(m[i], r[i], C.s1, 4.5);
      (p.etiq || []).forEach(function (mm) { R.etiquette(mm, val(mm), mm + ' ans : ' + fr(val(mm), 2) + ' %', { anchor: mm >= (p.xmax || 30) - 2 ? 'end' : 'middle', dy: -12, taille: 12 }); });
      cad.cotes('<span><em>Écart 10 ans – 2 ans</em> <b>' + fr(100 * (val(10) - val(2)), 0) + ' points de base</b></span>' +
        '<span><em>Écart 30 ans – 10 ans</em> <b>' + fr(100 * (val(30) - val(10)), 0) + ' points de base</b></span>' +
        '<span class="gc-regime">' + (p.note || '') + '</span>');
      R.survol([{ nom: 'taux', f: F, col: C.s1, fv: function (y) { return fr(y, 2) + ' %'; } }], {
        snap: function (x) { return Math.max(m[0], Math.min(m[n - 1], Math.round(x))); },
        fx: function (x) { return 'Maturité : ' + x + ' an' + (x > 1 ? 's' : '') + (m.indexOf(x) >= 0 ? ' (TEC ' + x + ', valeur publiée)' : ' (valeur interpolée)'); }
      });
    }
    dessiner(); relancer(zone, dessiner);
    var det = document.createElement('details'); det.className = 'gc-donnees';
    det.innerHTML = '<summary>Données de la courbe</summary><table><thead><tr><th>Maturité</th><th>Taux (%)</th></tr></thead><tbody>' +
      m.map(function (mm, k) { return '<tr><td>' + mm + ' an' + (mm > 1 ? 's' : '') + '</td><td>' + fr(r[k], 2) + '</td></tr>'; }).join('') + '</tbody></table>';
    zone.appendChild(det);
  };

  /* ---------- cycle de la hype (Gartner) : phases et jalons ---------- */
  G.hype = function (zone, p) {
    var cad = Cadre(zone), ph = p.phases, jal = p.jalons, ymax = 1.16;
    function f(t) { return 0.95 * Math.exp(-Math.pow(t - 2.5, 2) / (2 * 0.75 * 0.75)) + 0.62 / (1 + Math.exp(-(t - 5.8) / 0.7)) + 0.03; }
    var ul = document.createElement('ol'); ul.className = 'gci-liste gh-liste';
    jal.forEach(function (j, k) {
      var li = document.createElement('li'); li.setAttribute('data-n', k + 1); li.tabIndex = 0;
      li.innerHTML = '<span class="gci-num">' + (k + 1) + '</span><span>' + j[1] + '</span>'; ul.appendChild(li);
    });
    function marquer(k) {
      zone.querySelectorAll('[data-n]').forEach(function (e) { e.classList.toggle('gci-actif', k !== null && +e.getAttribute('data-n') === k); });
    }
    function phaseDe(t) { for (var i = 0; i < ph.length; i++) if (t <= ph[i].fin) return i; return ph.length - 1; }
    function dessiner() {
      cad.vider();
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: 0, y1: ymax, H: p.H || 440, xt: false, yt: false, g: 30, lx: 'temps', ly: 'attentes', aria: 'Cycle de la hype selon Gartner' });
      var deb = 0, bandes = [];
      ph.forEach(function (q, i) {
        bandes.push(R.aire(function () { return ymax; }, function () { return 0; }, deb, q.fin, i % 2 ? '#E9E2D4' : '#FFFFFF', i % 2 ? 0.45 : 0));
        if (i < ph.length - 1) R.segment(q.fin, 0, q.fin, ymax, { stroke: '#CFC6B6', 'stroke-width': 1, 'stroke-dasharray': '4 4' });
        var mil = (deb + q.fin) / 2;
        q.court.forEach(function (ligne, l) { R.etiquette(mil, ymax, ligne, { anchor: 'middle', dy: 14 + 13 * l, taille: R.etroit ? 10 : 11.5, col: C.gris, fond: false, gras: l === 0 }); });
        deb = q.fin;
      });
      R.courbe(f, 0, 10, { stroke: C.s1, 'stroke-width': 3 }, 300);
      if (p.ia) {
        var xi = R.X(p.ia.t), yi = R.Y(f(p.ia.t));
        el('path', { d: 'M' + xi + ' ' + (yi - 9) + ' L' + (xi + 9) + ' ' + yi + ' L' + xi + ' ' + (yi + 9) + ' L' + (xi - 9) + ' ' + yi + ' Z', fill: C.s2, stroke: C.fond, 'stroke-width': 2 }, R.svg);
        R.etiquette(p.ia.t, f(p.ia.t), p.ia.texte, { anchor: 'middle', dy: 26, taille: 12, col: C.encre });
      }
      var bulle = div('gc-bulle', cad.hote); bulle.hidden = true;
      function montrer(px, py, html) {
        bulle.innerHTML = html; bulle.hidden = false;
        var sw = R.svg.getBoundingClientRect(), hw = cad.hote.getBoundingClientRect(), e = sw.width / R.W;
        var x = px * e + sw.left - hw.left, y = py * e + sw.top - hw.top, bw = bulle.offsetWidth;
        bulle.style.left = Math.max(0, Math.min(hw.width - bw, x + 14 + bw > hw.width ? x - 14 - bw : x + 14)) + 'px';
        bulle.style.top = Math.max(0, y - 10) + 'px';
      }
      function cacher() { bulle.hidden = true; marquer(null); }
      // survol des phases (sous les jalons)
      var cible = el('rect', { x: R.X(0), y: R.Y(ymax), width: R.X(10) - R.X(0), height: R.Y(0) - R.Y(ymax), fill: 'transparent' }, R.svg);
      cible.addEventListener('pointermove', function (ev) {
        var b = R.svg.getBoundingClientRect(), px = (ev.clientX - b.left) * R.W / b.width, py = (ev.clientY - b.top) * R.W / b.width, i = phaseDe(R.Xi(px));
        marquer(null); montrer(px, py, '<div class="gc-b-t">Phase ' + (i + 1) + ' sur ' + ph.length + '</div><b>' + ph[i].nom + '</b><div class="gh-desc">' + ph[i].desc + '</div>');
      });
      cible.addEventListener('pointerleave', cacher);
      jal.forEach(function (j, k) {
        var x = R.X(j[0]), y = R.Y(f(j[0])), gN = el('g', { class: 'gci-n', 'data-n': k + 1, tabindex: 0, role: 'button', 'aria-label': (k + 1) + '. ' + j[1] }, R.svg);
        el('circle', { cx: x, cy: y, r: R.etroit ? 8 : 9.5, fill: C.fond, stroke: C.s1, 'stroke-width': 2 }, gN);
        var t = el('text', { x: x, y: y + 4, 'text-anchor': 'middle', 'font-size': R.etroit ? 9.5 : 11, 'font-weight': 700, fill: C.s1 }, gN); t.textContent = k + 1;
        function on() { marquer(k + 1); montrer(x, y, '<div class="gc-b-t">' + ph[phaseDe(j[0])].nom + '</div><b>' + (k + 1) + '.</b> ' + j[1]); }
        gN.addEventListener('pointerenter', on); gN.addEventListener('focus', on);
        gN.addEventListener('pointerleave', cacher); gN.addEventListener('blur', cacher);
      });
      cad.zone.appendChild(ul);
      ul.querySelectorAll('li').forEach(function (li) {
        var k = +li.getAttribute('data-n');
        function on() { marquer(k); var j = jal[k - 1]; montrer(R.X(j[0]), R.Y(f(j[0])), '<div class="gc-b-t">' + ph[phaseDe(j[0])].nom + '</div><b>' + k + '.</b> ' + j[1]); }
        li.onpointerenter = on; li.onfocus = on; li.onpointerleave = cacher; li.onblur = cacher;
      });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chandeliers japonais : anatomie d'une bougie et série fictive ---------- */
  G.bougies = function (zone, p) {
    var cad = Cadre(zone), per = 'j';
    var VERT = '#2F7A4A', ROUGE = C.s1;
    var DUREE = { h: 'l’heure', j: 'la séance', s: 'la semaine', m: 'le mois' };
    var OUV = { h: 'de l’heure (minute 00)', j: 'de la séance', s: 'de la première séance de la semaine', m: 'du premier jour de cotation du mois' };
    var CLO = { h: 'de l’heure (minute 59)', j: 'de la séance', s: 'de la dernière séance de la semaine', m: 'du dernier jour de cotation du mois' };
    var UNITE = { h: 'heures', j: 'séances', s: 'semaines', m: 'mois' };
    // série fictive, identique à chaque affichage
    var graine = 20261216; function alea() { graine = (graine * 1664525 + 1013904223) % 4294967296; return graine / 4294967296; }
    function gauss() { var u = alea() || 1e-9, v = alea(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    var D = [], prix = 100, tend = [0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, -0.009, -0.009, -0.009, -0.009, -0.009, -0.009, -0.009, -0.009, 0.004, 0.004, 0.004, 0.004, 0.004, 0.004, 0.004, 0.004, 0.004, 0.004];
    tend.forEach(function (mu) {
      var o = prix * (1 + 0.002 * gauss()), c = o * (1 + mu + 0.012 * gauss());
      var hh = Math.max(o, c) * (1 + Math.abs(0.006 * gauss())), ll = Math.min(o, c) * (1 - Math.abs(0.006 * gauss()));
      D.push({ o: o, h: hh, l: ll, c: c }); prix = c;
    });
    var anat = div('gb-anat', zone);
    zone.insertBefore(anat, zone.firstChild);
    function etiquettes() {
      var modele = [
        { hausse: false, lignes: [['h', 'Plus haut', 'cours le plus élevé atteint pendant ' + DUREE[per]], ['o', 'Ouverture', 'premier cours ' + OUV[per]], ['c', 'Clôture', 'dernier cours ' + CLO[per]], ['l', 'Plus bas', 'cours le plus bas atteint pendant ' + DUREE[per]]] },
        { hausse: true, lignes: [['h', 'Plus haut', 'cours le plus élevé atteint pendant ' + DUREE[per]], ['c', 'Clôture', 'dernier cours ' + CLO[per]], ['o', 'Ouverture', 'premier cours ' + OUV[per]], ['l', 'Plus bas', 'cours le plus bas atteint pendant ' + DUREE[per]]] }];
      anat.innerHTML = '';
      modele.forEach(function (m) {
        var bloc = div('gb-bloc', anat), Y = { h: 14, l: 236 }, haut = m.hausse ? 'c' : 'o', bas = m.hausse ? 'o' : 'c';
        Y[haut] = 66; Y[bas] = 176;
        var t = div('gb-titre', bloc); t.innerHTML = m.hausse ? '<b>Bougie haussière</b> : la clôture dépasse l’ouverture' : '<b>Bougie baissière</b> : la clôture est inférieure à l’ouverture';
        var fig = div('gb-fig', bloc);
        var sv = el('svg', { viewBox: '0 0 70 250', width: 70, height: 250, 'aria-hidden': 'true' }, fig);
        var col = m.hausse ? VERT : ROUGE;
        el('line', { x1: 28, y1: Y.h, x2: 28, y2: Y.l, stroke: col, 'stroke-width': 3 }, sv);
        el('rect', { x: 10, y: 66, width: 36, height: 110, fill: m.hausse ? C.fond : col, stroke: col, 'stroke-width': 3, rx: 2 }, sv);
        m.lignes.forEach(function (lg) { el('line', { x1: lg[0] === 'h' || lg[0] === 'l' ? 34 : 50, y1: Y[lg[0]], x2: 68, y2: Y[lg[0]], stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, sv); });
        m.lignes.forEach(function (lg) {
          var e = div('gb-lab', fig); e.style.top = (Y[lg[0]] - 10) + 'px';
          e.innerHTML = '<b>' + lg[1] + '</b> : ' + lg[2];
        });
      });
      var n = div('gb-note', anat);
      n.textContent = per === 'j' ? 'Sur les marchés de cryptoactifs, ouverts en continu, la bougie journalière s’ouvre et se clôt à minuit, selon le fuseau horaire retenu par la plateforme.' : '';
      n.hidden = per !== 'j';
    }
    cad.choix('Durée de chaque bougie', [['h', 'une heure'], ['j', 'une séance (un jour)'], ['s', 'une semaine'], ['m', 'un mois']], 'j', function (v) { per = v; etiquettes(); dessiner(); });
    var regl = zone.querySelector('.gc-reglages'); if (regl) zone.insertBefore(regl, zone.firstChild);
    function dessiner() {
      cad.vider();
      var lo = Math.min.apply(null, D.map(function (d) { return d.l; })), hi = Math.max.apply(null, D.map(function (d) { return d.h; }));
      var R = Repere(cad.hote, { x0: 0, x1: D.length + 1, y0: Math.floor(lo - 1), y1: Math.ceil(hi + 1), H: p.H || 340, xt: [5, 10, 15, 20, 25, 30],
        lx: UNITE[per] + ' (série fictive)', ly: 'cours', aria: 'Série fictive de chandeliers japonais' });
      var lw = Math.max(3, (R.X(1) - R.X(0)) * 0.62), corps = [];
      D.forEach(function (d, i) {
        var x = R.X(i + 1), hausse = d.c >= d.o, col = hausse ? VERT : ROUGE, g = el('g', {}, R.svg);
        el('line', { x1: x, y1: R.Y(d.h), x2: x, y2: R.Y(d.l), stroke: col, 'stroke-width': 1.6 }, g);
        var y1 = R.Y(Math.max(d.o, d.c)), y2 = R.Y(Math.min(d.o, d.c));
        corps.push(el('rect', { x: x - lw / 2, y: y1, width: lw, height: Math.max(1.5, y2 - y1), fill: hausse ? C.fond : col, stroke: col, 'stroke-width': 1.6, rx: 1 }, g));
      });
      var bulle = div('gc-bulle', cad.hote); bulle.hidden = true;
      var marque = el('rect', { fill: '#8A1E2C', 'fill-opacity': 0.07, visibility: 'hidden' }, R.svg);
      R.svg.insertBefore(marque, R.svg.firstChild.nextSibling);
      var cible = el('rect', { x: R.X(0), y: R.Y(R.o.y1), width: R.X(D.length + 1) - R.X(0), height: R.Y(R.o.y0) - R.Y(R.o.y1), fill: 'transparent', style: 'cursor:crosshair' }, R.svg);
      var cour = null;
      function montrer(i) {
        i = Math.max(0, Math.min(D.length - 1, i)); cour = i;
        var d = D[i], x = R.X(i + 1), v = (d.c - d.o) / d.o;
        marque.setAttribute('x', x - lw); marque.setAttribute('width', 2 * lw); marque.setAttribute('y', R.Y(R.o.y1)); marque.setAttribute('height', R.Y(R.o.y0) - R.Y(R.o.y1)); marque.setAttribute('visibility', 'visible');
        bulle.innerHTML = '<div class="gc-b-t">Bougie n<sup>o</sup> ' + (i + 1) + ' · ' + (d.c >= d.o ? 'haussière' : 'baissière') + '</div>' +
          '<div class="gc-b-l">Ouverture <b>' + fr(d.o, 2) + '</b></div><div class="gc-b-l">Plus haut <b>' + fr(d.h, 2) + '</b></div>' +
          '<div class="gc-b-l">Plus bas <b>' + fr(d.l, 2) + '</b></div><div class="gc-b-l">Clôture <b>' + fr(d.c, 2) + '</b> (' + (v >= 0 ? '+' : '') + fr(100 * v, 1) + ' %)</div>';
        bulle.hidden = false;
        var sw = R.svg.getBoundingClientRect(), hw = cad.hote.getBoundingClientRect(), e = sw.width / R.W, px = x * e + sw.left - hw.left, bw = bulle.offsetWidth;
        bulle.style.left = Math.max(0, px + 16 + bw > hw.width ? px - 16 - bw : px + 16) + 'px';
        bulle.style.top = (R.zone.h * e + sw.top - hw.top + 4) + 'px';
      }
      function cacher() { bulle.hidden = true; marque.setAttribute('visibility', 'hidden'); }
      function idx(ev) { var b = R.svg.getBoundingClientRect(); return Math.round(R.Xi((ev.clientX - b.left) * R.W / b.width)) - 1; }
      cible.addEventListener('pointermove', function (ev) { montrer(idx(ev)); });
      cible.addEventListener('pointerdown', function (ev) { montrer(idx(ev)); });
      cible.addEventListener('pointerleave', cacher);
      R.svg.setAttribute('tabindex', '0');
      R.svg.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); montrer((cour === null ? 0 : cour + (ev.key === 'ArrowRight' ? 1 : -1))); }
        else if (ev.key === 'Escape') cacher();
      });
      R.svg.addEventListener('blur', cacher);
      cad.legende([{ nom: 'haussière (corps creux)', col: VERT }, { nom: 'baissière (corps plein)', col: ROUGE }]);
      var nb = D.filter(function (d) { return d.c >= d.o; }).length;
      cad.cotes('<span><em>Sur la série</em> ' + nb + ' bougies haussières, ' + (D.length - nb) + ' baissières ; de ' + fr(D[0].o, 2) + ' à ' + fr(D[D.length - 1].c, 2) + ' (' + ((D[D.length - 1].c - D[0].o) >= 0 ? '+' : '') + fr(100 * (D[D.length - 1].c / D[0].o - 1), 1) + ' %).</span>');
    }
    etiquettes(); dessiner(); relancer(zone, dessiner);
  };

  /* tableau périodique des actifs financiers : survol d'une case, catégorie isolée au clic */
  function actifs() {
    document.querySelectorAll('.taf').forEach(function (t) {
      if (t.dataset.pret) return; t.dataset.pret = '1';
      var bulle = div('gc-bulle taf-bulle', t); bulle.hidden = true;
      var sel = null;
      function montrer(c) {
        var r = c.getAttribute('data-r');
        bulle.innerHTML = '<div class="gc-b-t">' + c.getAttribute('data-classe') + '</div><b>' + c.getAttribute('data-nom') + '</b>' +
          '<div class="gc-b-l">Niveau de risque <b>' + (r ? r + ' sur 99' : 'non renseigné') + '</b></div>' +
          '<div class="gc-b-l">Liquidité <b>' + c.getAttribute('data-liq') + '<sup>e</sup> colonne sur 9</b></div>';
        bulle.hidden = false;
        var a = c.getBoundingClientRect(), b = t.getBoundingClientRect(), bw = bulle.offsetWidth;
        var x = a.right - b.left + 8; if (x + bw > b.width) x = a.left - b.left - bw - 8;
        bulle.style.left = Math.max(0, x) + 'px'; bulle.style.top = (a.top - b.top) + 'px';
      }
      t.querySelectorAll('.taf-c').forEach(function (c) {
        c.addEventListener('pointerenter', function () { montrer(c); }); c.addEventListener('focus', function () { montrer(c); });
        c.addEventListener('pointerleave', function () { bulle.hidden = true; }); c.addEventListener('blur', function () { bulle.hidden = true; });
      });
      t.querySelectorAll('.taf-ent').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-c'); sel = sel === k ? null : k;
          t.classList.toggle('taf-filtre', !!sel);
          t.querySelectorAll('[data-c]').forEach(function (e) { e.classList.toggle('taf-sel', sel === e.getAttribute('data-c')); });
          t.querySelectorAll('.taf-ent').forEach(function (e) { e.setAttribute('aria-pressed', sel === e.getAttribute('data-c') ? 'true' : 'false'); });
        });
      });
    });
  }

  /* schéma du circuit économique : survol d'un agent ou d'un flux */
  function circuits() {
    document.querySelectorAll('.gd-circuit').forEach(function (c) {
      if (c.dataset.pret) return; c.dataset.pret = '1';
      var tous = c.querySelectorAll('[data-n], [data-a]');
      function marquer(f) { c.classList.toggle('gci-focus', !!f); tous.forEach(function (e) { e.classList.toggle('gci-actif', !!f && f(e)); }); }
      c.querySelectorAll('.gci-a').forEach(function (a) {
        var k = a.getAttribute('data-a');
        function on() { marquer(function (e) { return e.getAttribute('data-a') === k || e.getAttribute('data-b') === k; }); }
        a.addEventListener('pointerenter', on); a.addEventListener('focus', on);
        a.addEventListener('pointerleave', function () { marquer(null); }); a.addEventListener('blur', function () { marquer(null); });
      });
      c.querySelectorAll('.gci-n, .gci-liste li').forEach(function (n) {
        var k = n.getAttribute('data-n');
        function on() { marquer(function (e) { return e.getAttribute('data-n') === k || (e.classList.contains('gci-a') && (e.getAttribute('data-a') === n.getAttribute('data-a') || e.getAttribute('data-a') === n.getAttribute('data-b') || e.getAttribute('data-a') === (c.querySelector('.gci-liste li[data-n="' + k + '"]') || n).getAttribute('data-a') || e.getAttribute('data-a') === (c.querySelector('.gci-liste li[data-n="' + k + '"]') || n).getAttribute('data-b'))); }); }
        n.addEventListener('pointerenter', on); n.addEventListener('focus', on);
        n.addEventListener('pointerleave', function () { marquer(null); }); n.addEventListener('blur', function () { marquer(null); });
      });
    });
  }

  /* ================= graphiques ajoutés pour les chapitres rédigés pour le site (16 décembre 2026) ================= */
  function signe(x, d) { return (x > 0 ? '+' : '') + fr(x, d); }

  /* ---------- surréaction du change (Dornbusch) ---------- */
  G.surreaction = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'dm', lab: 'Hausse permanente de la masse monétaire $Δm$ (%)', min: 1, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0) + ' %'; } },
      { k: 'lam', lab: 'Semi-élasticité de la demande de monnaie au taux $λ$', min: 0.5, max: 5, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } },
      { k: 'nu', lab: 'Vitesse d’ajustement des prix $ν$ (par an)', min: 0.1, max: 2, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var dm = v.dm, sur = dm / (v.lam * v.nu), emax = dm + sur;
      var e = function (t) { return t < 0 ? 0 : dm + sur * Math.exp(-v.nu * t); };
      var pr = function (t) { return t < 0 ? 0 : dm * (1 - Math.exp(-v.nu * t)); };
      var ymax = Math.max(dm * 1.2, emax * 1.1);
      var R = Repere(cad.hote, { x0: -1, x1: 8, y0: 0, y1: ymax, H: 380, lx: 'temps $t$ (années)', ly: 'écart au niveau initial (%)', aria: 'Surréaction du taux de change' });
      R.segment(-1, dm, 8, dm, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '5 5' });
      R.etiquette(7.9, dm, 'niveau de long terme $ē$ et $p̄$', { anchor: 'end', dy: -8, taille: 11.5, col: C.gris });
      R.chemin([[-1, 0], [0, 0]], { stroke: C.s1, 'stroke-width': 3 });
      R.courbe(function (t) { return dm + sur * Math.exp(-v.nu * t); }, 0, 8, { stroke: C.s1, 'stroke-width': 3 });
      R.segment(0, 0, 0, emax, { stroke: C.s1, 'stroke-width': 1.5, 'stroke-dasharray': '2 3' });
      R.courbe(pr, -1, 8, { stroke: C.s2, 'stroke-width': 3 });
      R.point(0, emax, C.s1, 5);
      R.etiquette(0, emax, 'saut initial', { dx: 8, dy: 4, taille: 12, col: C.s1 });
      cad.legende([{ nom: 'taux de change $e$ (prix de la devise, en log)', col: C.s1 }, { nom: 'niveau des prix $p$ (en log)', col: C.s2 }]);
      cad.cotes('<span><em>Dépréciation immédiate</em> <b>' + fr(emax, 1) + ' %</b>, pour une dépréciation de long terme de ' + fr(dm, 0) + ' %</span>'
        + '<span><em>Surréaction</em> ' + fr(sur, 1) + ' point(s), soit ' + fr(emax / dm, 2) + ' fois l’ajustement de long terme ' + htmlMath('(1 + 1/$λν$)') + '</span>'
        + '<span><em>Demi-vie de l’écart</em> ' + fr(Math.log(2) / v.nu, 1) + ' an(s)</span>'
        + '<span class="gc-regime">Les prix étant rigides à court terme, le taux d’intérêt baisse pour équilibrer le marché de la monnaie ; la parité des taux impose alors une appréciation anticipée de la monnaie nationale, ce qui exige que le change se déprécie d’abord au-delà de sa valeur de long terme.</span>');
      R.survol([{ nom: 'taux de change $e$', f: e, col: C.s1 }, { nom: 'prix $p$', f: pr, col: C.s2 }], { fx: function (x) { return 't = ' + fr(x, 1) + ' an'; }, pas: 0.05 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe en J ---------- */
  G.courbeJ = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'd', lab: 'Dévaluation $d$ (%)', min: 1, max: 30, step: 1, val: 10, f: function (x) { return fr(x, 0) + ' %'; } },
      { k: 'ex', lab: 'Élasticité-prix des exportations $ε_{X}', min: 0, max: 2, step: 0.05, val: 0.8, f: function (x) { return fr(x, 2); } },
      { k: 'em', lab: 'Élasticité-prix des importations $ε_{M}', min: 0, max: 2, step: 0.05, val: 0.4, f: function (x) { return fr(x, 2); } },
      { k: 'tc', lab: 'Taux de couverture initial $X/M', min: 0.7, max: 1.3, step: 0.01, val: 1, f: function (x) { return fr(x, 2); } },
      { k: 'tau', lab: 'Délai d’ajustement des volumes $τ$ (années)', min: 0.3, max: 3, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var d = v.d / 100, M0 = 100, X0 = 100 * v.tc, B0 = X0 - M0;
      var a = function (t) { return t < 0 ? 0 : 1 - Math.exp(-t / v.tau); };
      var B = function (t) { if (t < 0) return B0; var k = a(t); return X0 * (1 + v.ex * d * k) - (1 + d) * M0 * (1 - v.em * d * k); };
      var Bf = X0 * (1 + v.ex * d) - (1 + d) * M0 * (1 - v.em * d), Bmin = B(0);
      var lo = Math.min(Bmin, Bf, B0) - 4, hi = Math.max(Bmin, Bf, B0) + 4;
      var R = Repere(cad.hote, { x0: -1, x1: 8, y0: lo, y1: hi, H: 380, lx: 'temps $t$ (années)', ly: 'balance commerciale (monnaie nationale)', aria: 'Courbe en J' });
      R.segment(-1, B0, 8, B0, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '5 5' });
      R.chemin([[-1, B0], [0, B0]], { stroke: C.s1, 'stroke-width': 3 });
      R.segment(0, B0, 0, Bmin, { stroke: C.s1, 'stroke-width': 1.5, 'stroke-dasharray': '2 3' });
      R.courbe(B, 0, 8, { stroke: C.s1, 'stroke-width': 3 });
      R.point(0, Bmin, C.s1, 5);
      R.etiquette(0, Bmin, 'effet prix immédiat', { dx: 8, dy: 14, taille: 12, col: C.s1 });
      var retour = null;
      for (var t = 0; t <= 30; t += 0.01) { if ((B(t) - B0) * (Bmin - B0) <= 0) { retour = t; break; } }
      var ml = v.tc * v.ex + v.em;
      var t2 = '<span><em>Solde initial</em> ' + fr(B0, 1) + '</span><span><em>Après la dévaluation (volumes inchangés)</em> <b>' + fr(Bmin, 1) + '</b></span><span><em>Solde final</em> <b>' + fr(Bf, 1) + '</b> (' + signe(Bf - B0, 1) + ')</span>';
      if (retour !== null && Bf > B0) t2 += '<span><em>Retour au solde initial</em> après ' + fr(retour, 1) + ' an(s)</span>';
      t2 += '<span class="gc-regime">' + htmlMath('Condition de Marshall-Lerner (TC·$ε_{X}$ + $ε_{M}$ > 1)') + ' : ' + fr(ml, 2) + (ml > 1 ? ' > 1, la dévaluation améliore la balance à terme' : ' ≤ 1, la dévaluation ne l’améliore pas, même à terme') + ' (au premier ordre ; pour une dévaluation forte, le terme du second ordre compte aussi).</span>';
      cad.cotes(t2);
      R.survol([{ nom: 'balance commerciale', f: B, col: C.s1 }], { fx: function (x) { return 't = ' + fr(x, 1) + ' an'; }, pas: 0.05 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Mundell-Fleming (parfaite mobilité des capitaux) ---------- */
  G.mundell = function (zone, p) {
    var cad = Cadre(zone), regime = p.regime || 'flexible';
    var A = 60, b = 4, h = 10, G0 = 20, k = 0.5, l = 5, rs = 4, q0 = 1, M0 = k * (A + G0 - b * rs + h * q0) - l * rs;
    cad.choix('Régime de change', [['flexible', 'Changes flexibles'], ['fixe', 'Changes fixes']], regime, function (x) { regime = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'dG', lab: 'Politique budgétaire $ΔG', min: -10, max: 10, step: 1, val: 6, f: function (x) { return signe(x, 0); } },
      { k: 'dM', lab: 'Politique monétaire $ΔM', min: -6, max: 6, step: 0.5, val: 0, f: function (x) { return signe(x, 1); } },
      { k: 'dr', lab: 'Taux d’intérêt mondial $Δr^{*}', min: -2, max: 2, step: 0.25, val: 0, f: function (x) { return signe(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var r1 = rs + v.dr, Y0 = A + G0 - b * rs + h * q0, Y1, q1, M1;
      if (regime === 'fixe') { q1 = q0; Y1 = A + G0 + v.dG - b * r1 + h * q1; M1 = k * Y1 - l * r1; }
      else { M1 = M0 + v.dM; Y1 = (M1 + l * r1) / k; q1 = (Y1 - A - G0 - v.dG + b * r1) / h; }
      var IS = function (G, q) { return function (Y) { return (A + G - Y + h * q) / b; }; };
      var LM = function (M) { return function (Y) { return (k * Y - M) / l; }; };
      var R = Repere(cad.hote, { x0: 40, x1: 110, y0: 0, y1: 10, H: 400, lx: 'production $Y', ly: 'taux d’intérêt $r', aria: 'Modèle de Mundell-Fleming' });
      R.segment(40, rs, 110, rs, { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': v.dr ? '6 5' : null });
      if (v.dr) R.segment(40, r1, 110, r1, { stroke: C.s3, 'stroke-width': 2.5 });
      R.etiquette(109, r1, 'BP ($r$ = $r^{*}$)', { anchor: 'end', dy: -8, col: C.s3, gras: true, taille: 12 });
      var change = Math.abs(Y1 - Y0) > 0.01 || Math.abs(q1 - q0) > 0.001 || Math.abs(M1 - M0) > 0.01 || v.dr;
      if (change) {
        R.courbe(IS(G0, q0), 40, 110, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.6 });
        R.courbe(LM(M0), 40, 110, { stroke: C.s1, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.6 });
      }
      var Gf = G0 + v.dG;
      R.courbe(IS(Gf, q1), 40, 110, { stroke: C.s2, 'stroke-width': 3 });
      R.courbe(LM(M1), 40, 110, { stroke: C.s1, 'stroke-width': 3 });
      // étiquettes posées sur la partie visible des courbes, même quand les curseurs les déplacent loin
      var xIS = 44, xLM = 108;
      if (IS(Gf, q1)(xIS) > 9.3) xIS = Math.min(100, A + Gf + h * q1 - 9.3 * b);
      if (LM(M1)(xLM) > 9.3) xLM = Math.max(50, (9.3 * l + M1) / k);
      R.etiquette(xIS, IS(Gf, q1)(xIS), change ? 'IS′' : 'IS', { dy: -6, col: C.s2, gras: true });
      R.etiquette(xLM, LM(M1)(xLM), change ? 'LM′' : 'LM', { anchor: 'end', dx: -4, dy: 14, col: C.s1, gras: true });
      R.point(Y0, rs, C.pale, 5);
      R.point(Y1, r1, C.s1, 6);
      R.guide(Y1, r1, Math.abs(Y1 - Y0) > 0.5 ? '$Y_{1}' : null, null);
      if (Math.abs(Y1 - Y0) > 0.5) R.guide(Y0, rs, '$Y_{0}', null);
      cad.legende([{ nom: 'IS', col: C.s2 }, { nom: 'LM', col: C.s1 }, { nom: 'BP (parfaite mobilité)', col: C.s3 }].concat(change ? [{ nom: 'courbes initiales', col: C.pale, tirets: true }] : []));
      var dq = (q1 / q0 - 1) * 100, t = '<span><em>Production</em> ' + fr(Y0, 1) + ' → <b>' + fr(Y1, 1) + '</b> (' + signe(Y1 - Y0, 1) + ')</span>';
      if (regime === 'flexible') {
        t += '<span><em>Taux de change réel</em> ' + (Math.abs(dq) < 0.05 ? 'inchangé' : (dq > 0 ? 'dépréciation de ' : 'appréciation de ') + fr(Math.abs(dq), 1) + ' %') + '</span>';
        t += '<span class="gc-regime">En changes flexibles, la masse monétaire est contrôlée par la banque centrale : la production est fixée par l’équilibre monétaire au taux mondial, ' + htmlMath('$Y$ = ($M$ + $l$·$r^{*}$)/$k$') + '. La politique monétaire est efficace ; la politique budgétaire est neutralisée par l’appréciation de la monnaie, qui évince les exportations nettes.</span>';
      } else {
        var dM = M1 - M0;
        t += '<span><em>Masse monétaire (endogène)</em> ' + fr(M0, 1) + ' → <b>' + fr(M1, 1) + '</b>' + (v.dM ? ' (la hausse de ' + fr(v.dM, 1) + ' décidée par la banque centrale est annulée par les sorties de capitaux)' : '') + '</span>';
        t += '<span><em>Réserves de change</em> ' + (Math.abs(dM) < 0.05 ? 'inchangées' : (dM > 0 ? 'en hausse de ' : 'en baisse de ') + fr(Math.abs(dM), 1)) + '</span>';
        t += '<span class="gc-regime">En changes fixes, la banque centrale doit défendre la parité : la masse monétaire s’ajuste pour maintenir le taux au niveau mondial. La politique budgétaire est pleinement efficace ; la politique monétaire autonome est impossible.</span>';
      }
      cad.cotes(t);
      R.survol([{ nom: 'IS', f: IS(Gf, q1), col: C.s2 }, { nom: 'LM', f: LM(M1), col: C.s1 }], { fx: function (x) { return htmlMath('$Y') + ' = ' + fr(x, 1); }, pas: 0.5 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- modèle dualiste de Lewis ---------- */
  G.lewis = function (zone, p) {
    var cad = Cadre(zone);
    var al = 0.4, wb = 1, Lb = 100, kap = 0.025, K0 = 54;
    var v = cad.curseurs([
      { k: 's', lab: 'Part des profits réinvestie $s', min: 0.1, max: 1, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 't', lab: 'Période $t', min: 0, max: 40, step: 1, val: 10, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function pml(K, L) { return (1 - al) * Math.pow(K / L, al); }
    function offre(L) { return L <= Lb ? wb : wb + kap * (L - Lb); }
    function equilibre(K) {
      var L = K * Math.pow((1 - al) / wb, 1 / al);
      if (L <= Lb) return { L: L, w: wb };
      var a = Lb, b = 2000;
      for (var i = 0; i < 80; i++) { var m = (a + b) / 2; if (pml(K, m) > offre(m)) a = m; else b = m; }
      return { L: a, w: offre(a) };
    }
    function trajectoire(s, T) {
      var K = K0, res = [];
      for (var t = 0; t <= T; t++) {
        var e = equilibre(K), Y = Math.pow(K, al) * Math.pow(e.L, 1 - al), Pi = Y - e.w * e.L;
        res.push({ K: K, L: e.L, w: e.w, Y: Y, Pi: Pi });
        K += s * Pi;
      }
      return res;
    }
    function dessiner() {
      cad.vider();
      var tr = trajectoire(v.s, v.t), cur = tr[tr.length - 1], ini = tr[0];
      var R = Repere(cad.hote, { x0: 0, x1: 180, y0: 0, y1: 3, H: 400, lx: 'emploi du secteur moderne $L', ly: 'salaire réel $w', aria: 'Modèle de Lewis' });
      var D = function (K) { return function (L) { return L < 1 ? null : pml(K, L); }; };
      R.aire(function (L) { return Math.min(3, pml(cur.K, Math.max(L, 0.5))); }, function () { return cur.w; }, 0.5, cur.L, C.s1, 0.12);
      if (v.t > 0) R.courbe(D(ini.K), 1, 180, { stroke: C.s1, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.55 });
      R.courbe(D(cur.K), 1, 180, { stroke: C.s1, 'stroke-width': 3 });
      R.courbe(offre, 0, 180, { stroke: C.s2, 'stroke-width': 3 });
      R.segment(Lb, 0, Lb, 3, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '3 4' });
      R.etiquette(Lb, 2.85, 'épuisement du surplus de main-d’œuvre', { anchor: 'middle', taille: 11.5, col: C.gris });
      R.etiquette(Math.max(cur.L + 8, 45), wb, 'salaire de subsistance $w̄$', { dy: 18, taille: 12, col: C.s2 });
      R.point(cur.L, cur.w, C.s1, 6);
      R.guide(cur.L, cur.w, '$L_{' + v.t + '}$', null);
      R.etiquette(Math.max(2, cur.L * 0.35), Math.min(2.6, (pml(cur.K, Math.max(cur.L * 0.35, 1)) + cur.w) / 2), 'profits', { anchor: 'middle', taille: 12, col: C.s1, gras: true });
      cad.legende([{ nom: 'demande de travail (productivité marginale)', col: C.s1 }, { nom: 'offre de travail', col: C.s2 }].concat(v.t > 0 ? [{ nom: 'demande initiale', col: C.pale, tirets: true }] : []));
      var retour = null;
      var longue = trajectoire(v.s, 400);
      for (var i = 0; i < longue.length; i++) if (longue[i].L > Lb + 1e-6) { retour = i; break; }
      cad.cotes('<span><em>Emploi moderne</em> ' + fr(ini.L, 1) + ' → <b>' + fr(cur.L, 1) + '</b></span>'
        + '<span><em>Salaire</em> <b>' + fr(cur.w, 2) + '</b></span>'
        + '<span><em>Profits</em> ' + fr(cur.Pi, 1) + ' (' + fr(100 * cur.Pi / cur.Y, 0) + ' % du revenu moderne)</span>'
        + '<span><em>Croissance du secteur moderne</em> ' + (cur.L <= Lb ? fr(100 * v.s * cur.Pi / cur.K, 1) + ' % par période' : 'en ralentissement') + '</span>'
        + '<span class="gc-regime">' + (cur.L <= Lb ? 'Tant que le surplus de main-d’œuvre n’est pas épuisé, le salaire reste au niveau de subsistance : les profits réinvestis élargissent le secteur moderne à rythme constant. ' + (retour !== null ? 'Le point de retournement de Lewis est atteint à la période ' + retour + '.' : '') : 'Le point de retournement de Lewis est franchi (période ' + retour + ') : le secteur moderne doit relever les salaires pour attirer de nouveaux travailleurs, et la part des profits diminue.') + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- modèle ricardien : équilibre de libre-échange à deux pays ---------- */
  G.ricardo = function (zone, p) {
    var cad = Cadre(zone), vue = p.pays || 'A';
    var LA = 100, a1A = 2, a2A = 1, a1B = 3, a2B = 6;
    var bas = a2A / a1A, haut = a2B / a1B;            // bornes des termes de l'échange (prix relatif du bien 2)
    cad.choix('Pays représenté', [['A', 'Pays A'], ['B', 'Pays B']], vue, function (x) { vue = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'beta', lab: 'Part du revenu consacrée au bien 1 $β', min: 0.2, max: 0.8, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 'LB', lab: 'Taille du pays B $L^{B}$ (heures)', min: 30, max: 1500, step: 10, val: 300, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function equilibre(beta, LB) {
      // prix relatif qui équilibre le marché mondial si chacun se spécialise : p2·QA2 = (1−β)(QB1 + p2·QA2)
      var QA2 = LA / a2A, QB1 = LB / a1B, pc = (1 - beta) / beta * QB1 / QA2;
      var pi, regime, qA1 = 0, qA2 = QA2, qB1 = QB1, qB2 = 0;
      if (pc <= bas) {            // A, grand pays, produit les deux biens
        pi = bas; regime = 'A';
        var Y = LA / a1A + LB / a1B;                  // revenu mondial en bien 1
        qA1 = beta * Y - QB1; qA2 = (LA - a1A * qA1) / a2A;
      } else if (pc >= haut) {    // B, grand pays, produit les deux biens
        pi = haut; regime = 'B';
        var Y2 = LA / a2A + LB / a2B;                 // revenu mondial en bien 2
        qB2 = (1 - beta) * Y2 - QA2; qB1 = (LB - a2B * qB2) / a1B;
      } else { pi = pc; regime = 'complet'; }
      var IA = qA1 + pi * qA2, IB = qB1 + pi * qB2;   // revenus en bien 1
      return { pi: pi, regime: regime, prodA: [qA1, qA2], prodB: [qB1, qB2],
        consA: [beta * IA, (1 - beta) * IA / pi], consB: [beta * IB, (1 - beta) * IB / pi],
        autA: [beta * LA / a1A, (1 - beta) * LA / a2A], autB: [beta * LB / a1B, (1 - beta) * LB / a2B] };
    }
    function dessiner() {
      cad.vider();
      var e = equilibre(v.beta, v.LB);
      var L = vue === 'A' ? LA : v.LB, a1 = vue === 'A' ? a1A : a1B, a2 = vue === 'A' ? a2A : a2B;
      var prod = vue === 'A' ? e.prodA : e.prodB, cons = vue === 'A' ? e.consA : e.consB, aut = vue === 'A' ? e.autA : e.autB;
      var I = prod[0] + e.pi * prod[1];               // revenu en bien 1
      var cpp = function (q2) { return q2 < 0 || q2 > L / a2 + 1e-9 ? null : (L - a2 * q2) / a1; };
      var dc = function (q2) { return q2 < 0 || q2 > I / e.pi + 1e-9 ? null : I - e.pi * q2; };
      var xm = Math.max(L / a2, I / e.pi) * 1.08, ym = Math.max(L / a1, I) * 1.12;
      var R = Repere(cad.hote, { x0: 0, x1: xm, y0: 0, y1: ym, H: 400, lx: 'quantité de bien 2 $q_{2}', ly: 'quantité de bien 1 $q_{1}', aria: 'Modèle ricardien : frontière des possibilités de production et consommations accessibles du pays ' + vue });
      R.aire(function (x) { return Math.max(dc(x) || 0, cpp(x) || 0); }, function (x) { return cpp(x) || 0; }, 0, xm, C.s1, 0.1);
      R.courbe(cpp, 0, L / a2, { stroke: C.encre, 'stroke-width': 3 });
      R.courbe(dc, 0, I / e.pi, { stroke: C.s1, 'stroke-width': 3 });
      R.point(prod[1], prod[0], C.encre, 5.5);
      R.etiquette(prod[1], prod[0], 'production', { dx: prod[1] > xm * 0.6 ? -8 : 8, dy: -10, anchor: prod[1] > xm * 0.6 ? 'end' : 'start', taille: 12 });
      R.point(aut[1], aut[0], C.pale, 5, true);
      R.etiquette(aut[1], aut[0], 'autarcie', { dx: -8, dy: 16, anchor: 'end', taille: 12, col: C.gris });
      R.point(cons[1], cons[0], C.s1, 6);
      R.etiquette(cons[1], cons[0], 'consommation', { dx: 8, dy: -10, taille: 12, col: C.s1, gras: true });
      cad.legende([{ nom: 'frontière des possibilités de production', col: C.encre }, { nom: 'consommations accessibles au prix mondial', col: C.s1 }]);
      var gain1 = 100 * (cons[0] / aut[0] - 1), gain2 = 100 * (cons[1] / aut[1] - 1);
      var gA1 = 100 * (e.consA[0] / e.autA[0] - 1), gB1 = 100 * (e.consB[0] / e.autB[0] - 1), gA2 = 100 * (e.consA[1] / e.autA[1] - 1), gB2 = 100 * (e.consB[1] / e.autB[1] - 1);
      var wr = e.pi * a1B / a2A;
      var reg = e.regime === 'complet' ? 'Spécialisation complète : le pays A ne produit que le bien 2, le pays B que le bien 1, et le prix mondial est strictement compris entre les prix d’autarcie (0,5 et 2).'
        : (e.regime === 'A' ? 'Le pays A, trop grand pour que la production du pays B satisfasse la demande mondiale de bien 1, produit les deux biens : le prix mondial est son prix d’autarcie (0,5), il ne gagne rien et le pays B capte tous les gains.'
          : 'Le pays B, trop grand pour que la production du pays A satisfasse la demande mondiale de bien 2, produit les deux biens : le prix mondial est son prix d’autarcie (2), il ne gagne rien et le pays A capte tous les gains (« avantage d’être petit »).');
      cad.cotes('<span><em>Prix relatif mondial du bien 2</em> <b>' + fr(e.pi, 2) + '</b> (bornes 0,5 et 2)</span>'
        + '<span><em>Pays ' + vue + ', consommation</em> bien 1 : ' + fr(aut[0], 1) + ' → <b>' + fr(cons[0], 1) + '</b> (' + signe(gain1, 1) + ' %) ; bien 2 : ' + fr(aut[1], 1) + ' → <b>' + fr(cons[1], 1) + '</b> (' + signe(gain2, 1) + ' %)</span>'
        + '<span><em>Gains (bien 1 ; bien 2)</em> pays A ' + signe(gA1, 1) + ' % ; ' + signe(gA2, 1) + ' %, pays B ' + signe(gB1, 1) + ' % ; ' + signe(gB2, 1) + ' %</span>'
        + '<span><em>Salaire relatif</em> ' + htmlMath('$w^{A}$/$w^{B}$') + ' = <b>' + fr(wr, 2) + '</b> (entre 1,5 et 6, rapports des productivités)</span>'
        + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'frontière des possibilités de production', f: cpp, col: C.encre }, { nom: 'consommations accessibles', f: dc, col: C.s1 }],
        { fx: function (x) { return htmlMath('$q_{2}$') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  G.droitDouane = function (zone, p) {
    var cad = Cadre(zone), inst = p.instrument || 'droit';
    var Pw = 40, Pmax = 100, P0 = 10;                      // prix mondial, prix maximal de la demande, prix minimal de l'offre
    cad.choix('Instrument', [['droit', 'Droit de douane'], ['contingent', 'Contingent, licences aux importateurs'], ['autolimitation', 'Autolimitation des exportations']], inst, function (x) { inst = x; dessiner(); });
    var v = cad.curseurs([
      { k: 't', lab: 'Droit de douane ou équivalent tarifaire $t', min: 0, max: 30, step: 0.5, val: 8, f: function (x) { return fr(x, 1); } },
      { k: 'beta', lab: 'Sensibilité de la demande au prix $β', min: 0.5, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'delta', lab: 'Sensibilité de l’offre au prix $δ', min: 0.5, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var be = v.beta, de = v.delta;
      var D = function (P) { return Math.max(0, be * (Pmax - P)); }, S = function (P) { return Math.max(0, de * (P - P0)); };
      var Dinv = function (q) { return q < 0 || q > be * Pmax ? null : Pmax - q / be; };
      var Sinv = function (q) { return q < 0 ? null : P0 + q / de; };
      var Pa = (be * Pmax + de * P0) / (be + de), tmax = Pa - Pw;   // prix d'autarcie et droit prohibitif
      var te = Math.min(v.t, tmax), prohib = v.t >= tmax - 1e-9, Pt = Pw + te;
      var Qs = S(Pw), Qd = D(Pw), Qs1 = S(Pt), Qd1 = D(Pt);
      var a = te * (Qs + Qs1) / 2, b = (Qs1 - Qs) * te / 2, c = te * (Qd1 - Qs1), d = (Qd - Qd1) * te / 2;
      var rng = Pa - Pw, y0 = Math.max(0, Pw - 1.3 * rng), xm = Qd * 1.28, ym = Pa + 1.3 * rng;
      var R = Repere(cad.hote, { x0: 0, x1: xm, y0: y0, y1: ym, H: 400, xt: [], yt: [], g: 64, lx: 'quantité $Q', ly: 'prix $P', aria: 'Droit de douane dans un petit pays : offre et demande intérieures, prix mondial et décomposition des surplus' });
      var colC = inst === 'autolimitation' ? C.pale : C.s3;
      if (te > 0.05) {
        R.aire(function () { return Pt; }, function (x) { return Math.max(Pw, Sinv(x)); }, 0, Qs1, C.s2, 0.22);
        if (Qs1 - Qs > 0.05) R.aire(function (x) { return Sinv(x); }, function () { return Pw; }, Qs, Qs1, C.s1, 0.32);
        if (Qd1 - Qs1 > 0.05) R.aire(function () { return Pt; }, function () { return Pw; }, Qs1, Qd1, colC, 0.3);
        if (Qd - Qd1 > 0.05) R.aire(function (x) { return Dinv(x); }, function () { return Pw; }, Qd1, Qd, C.s1, 0.32);
      }
      var qD0 = Math.max(0, be * (Pmax - ym)), qD1 = Math.min(xm, be * (Pmax - y0)), qS0 = Math.max(0, de * (y0 - P0)), qS1 = Math.min(xm, de * (ym - P0));
      R.courbe(Dinv, qD0, qD1, { stroke: C.encre, 'stroke-width': 2.6 });
      R.courbe(Sinv, qS0, qS1, { stroke: C.encre, 'stroke-width': 2.6, 'stroke-dasharray': '7 5' });
      R.segment(0, Pw, xm, Pw, { stroke: C.gris, 'stroke-width': 1.6 });
      if (te > 0.05) R.segment(0, Pt, xm, Pt, { stroke: C.s1, 'stroke-width': 1.6 });
      var qD = Math.min(xm * 0.97, be * (Pmax - (y0 + 0.08 * (ym - y0))));
      R.etiquette(qD, Dinv(qD), '$D', { dx: 6, dy: -6, taille: 14, gras: true });
      var qS = Math.min(xm * 0.9, de * (ym - 0.06 * (ym - y0) - P0));
      R.etiquette(qS, Sinv(qS), '$S', { dx: 8, dy: 4, taille: 14, gras: true });
      R.guide(Qs, Pw, '$Q_{s}', null); R.guide(Qd, Pw, '$Q_{d}', '$P_{w}');
      if (te > 0.05) {
        if (prohib) R.guide(Qs1, Pt, '$Q_{a}', '$P_{a}');
        else { R.guide(Qs1, Pt, '$Q\'_{s}', null); R.guide(Qd1, Pt, '$Q\'_{d}', '$P_{w}+t'); }
        var h = (Pt - Pw);
        if (h * 400 / (ym - y0) > 14) {
          R.etiquette(Qs1 * 0.38, Pw + h * 0.5, '$a', { anchor: 'middle', dy: 5, taille: 14, gras: true, col: C.s2, fond: false });
          if (Qs1 - Qs > 2) R.etiquette(Qs + (Qs1 - Qs) * 0.68, Pw + h * 0.3, '$b', { anchor: 'middle', dy: 5, taille: 14, gras: true, col: C.s1, fond: false });
          if (Qd1 - Qs1 > 2) R.etiquette((Qs1 + Qd1) / 2, Pw + h * 0.5, '$c', { anchor: 'middle', dy: 5, taille: 14, gras: true, col: inst === 'autolimitation' ? C.gris : C.s3, fond: false });
          if (Qd - Qd1 > 2) R.etiquette(Qd1 + (Qd - Qd1) * 0.32, Pw + h * 0.3, '$d', { anchor: 'middle', dy: 5, taille: 14, gras: true, col: C.s1, fond: false });
        }
      }
      var nomC = inst === 'droit' ? 'recettes douanières (État)' : (inst === 'contingent' ? 'rente des détenteurs de licences' : 'rente des exportateurs étrangers');
      cad.legende([{ nom: 'gain des producteurs $a', col: C.s2 }, { nom: 'pertes sèches $b et $d', col: C.s1 }, { nom: nomC + ' $c', col: colC }]);
      var perte = b + d + (inst === 'autolimitation' ? c : 0), formule = (be + de) * te * te / 2;
      var reg;
      if (te <= 0.05) reg = 'Libre-échange : le prix intérieur est le prix mondial et le bien-être national est maximal, comme l’établit la proposition qui suit la figure.';
      else if (prohib) reg = 'Droit prohibitif : à partir de t = ' + fr(tmax, 1) + ', les importations cessent et le prix intérieur est le prix d’autarcie ; tout relèvement supplémentaire du droit est sans effet (« eau dans le tarif »), et la recette ' + htmlMath('$c') + ' disparaît.';
      else if (inst === 'droit') reg = 'Le droit transfère ' + htmlMath('$a') + ' des consommateurs aux producteurs et ' + htmlMath('$c') + ' à l’État ; la perte nationale se limite aux triangles ' + htmlMath('$b') + ' (distorsion de production) et ' + htmlMath('$d') + ' (distorsion de consommation), et elle croît comme le carré du droit.';
      else if (inst === 'contingent') reg = 'Un contingent fixé au niveau des importations ' + fr(Qd1 - Qs1, 1) + ' produit les mêmes prix et les mêmes quantités ; l’aire ' + htmlMath('$c') + ' devient une rente captée par les importateurs qui détiennent les licences, et la perte nationale reste ' + htmlMath('$b+d') + '. Mais une hausse de la demande ferait monter le prix intérieur au lieu d’accroître les importations.';
      else reg = 'Avec une autolimitation, ce sont les exportateurs étrangers qui vendent plus cher : la rente ' + htmlMath('$c') + ' quitte le pays, et la perte nationale s’élève à ' + htmlMath('$b+c+d') + ', comme lors de l’autolimitation japonaise de 1981.';
      cad.cotes('<span><em>Prix intérieur</em> ' + fr(Pw, 0) + ' → <b>' + fr(Pt, 1) + '</b>' + (prohib && v.t > tmax ? ' (droit effectif ' + fr(tmax, 1) + ')' : '') + '</span>'
        + '<span><em>Production</em> ' + fr(Qs, 1) + ' → <b>' + fr(Qs1, 1) + '</b> ; <em>consommation</em> ' + fr(Qd, 1) + ' → <b>' + fr(Qd1, 1) + '</b> ; <em>importations</em> ' + fr(Qd - Qs, 1) + ' → <b>' + fr(Qd1 - Qs1, 1) + '</b></span>'
        + '<span><em>Surplus</em> consommateurs ' + signe(-(a + b + c + d), 1) + ' ; producteurs ' + signe(a, 1) + ' ; ' + nomC + ' ' + signe(c, 1) + '</span>'
        + '<span><em>Perte nationale</em> <b>' + fr(perte, 1) + '</b>' + (inst !== 'autolimitation' && !prohib && te > 0.05 ? ' = ' + htmlMath('($β$+$δ$)$t$^{2}/2') + ' = ' + fr(formule, 1) : '') + '</span>'
        + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'demande', f: Dinv, col: C.encre }, { nom: 'offre', f: Sinv, col: C.gris }],
        { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : espérance d'utilité et aversion au risque ---------- */
  G.risque = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'g', lab: 'Aversion relative au risque $γ', min: -1.5, max: 4, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'q', lab: 'Probabilité du gain élevé $q', min: 0.05, max: 0.95, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 'd', lab: 'Écart des deux issues autour de 50 $d', min: 5, max: 45, step: 1, val: 30, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var g = v.g, q = v.q, d = v.d, w1 = 50 - d, w2 = 50 + d;
      var lg = Math.abs(g - 1) < 1e-9;
      var U = function (w) { return lg ? Math.log(w) : (Math.pow(w, 1 - g) - 1) / (1 - g); };
      var Uinv = function (u) { return lg ? Math.exp(u) : Math.pow(1 + (1 - g) * u, 1 / (1 - g)); };
      var a = U(1), b = U(100), N = function (w) { return 100 * (U(w) - a) / (b - a); };
      var Ew = q * w2 + (1 - q) * w1, EU = q * U(w2) + (1 - q) * U(w1), EC = Uinv(EU), pi = Ew - EC;
      var s2 = q * (1 - q) * (w2 - w1) * (w2 - w1), approx = 0.5 * g / Ew * s2;
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 400, yt: false, lx: 'richesse $w', ly: 'utilité $U(w)', aria: 'Fonction d’utilité, loterie à deux issues, équivalent certain et prime de risque' });
      R.courbe(N, 1, 100, { stroke: C.encre, 'stroke-width': 2.6 }, 300);
      R.segment(w1, N(w1), w2, N(w2), { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      var yE = 100 * (EU - a) / (b - a);
      R.guide(w1, N(w1), '$w_{1}', null); R.guide(w2, N(w2), '$w_{2}', null);
      R.point(w1, N(w1), C.s2, 4.5); R.point(w2, N(w2), C.s2, 4.5);
      R.guide(Ew, yE, null, null); R.guide(Ew, N(Ew), null, null);
      R.point(Ew, N(Ew), C.encre, 5);
      R.point(Ew, yE, C.s2, 5.5);
      R.etiquette(Ew, yE, '$E[U(w)]', { dx: 8, dy: 16, col: C.s2, taille: 12.5 });
      R.etiquette(Ew, N(Ew), '$U(E[w])', { anchor: 'end', dx: -8, dy: -8, taille: 12.5 });
      if (Math.abs(pi) > 0.4) {
        R.segment(Math.min(EC, Ew), yE, Math.max(EC, Ew), yE, { stroke: C.s1, 'stroke-width': 3.2 }, 'annot');
        R.point(EC, yE, C.s1, 5.5);
        R.etiquette((EC + Ew) / 2, yE, 'prime ' + (pi > 0 ? 'π' : '−π'), { anchor: 'middle', dy: -9, col: C.s1, taille: 12.5, gras: true });
      }
      R.guide(EC, yE, 'EC', null, C.s1);
      var xE = el('text', { x: R.X(Ew), y: R.H - R.zone.b + 30, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.encre }, R.svg); texte(xE, '$E[w]');
      cad.legende([{ nom: 'utilité $U(w)$ (CRRA)', col: C.encre }, { nom: 'espérance d’utilité de la loterie (corde)', col: C.s2, tirets: true }, { nom: 'prime de risque', col: C.s1 }]);
      var reg = g > 0.05 ? 'Fonction concave : l’espérance d’utilité de la loterie est inférieure à l’utilité de son espérance (inégalité de Jensen) ; l’individu accepte de renoncer à ' + fr(pi, 2) + ' en espérance pour obtenir une somme certaine.'
        : (g < -0.05 ? 'Fonction convexe : l’individu préfère la loterie à son espérance certaine, et il faudrait lui verser ' + fr(-pi, 2) + ' pour qu’il y renonce (goût pour le risque, comportement observé dans le domaine des pertes par la théorie des perspectives).'
          : 'Fonction linéaire : l’individu est neutre au risque et classe les loteries selon leur seule espérance ; l’équivalent certain est égal à l’espérance.');
      cad.cotes('<span><em>Espérance</em> ' + htmlMath('$E[w]') + ' = ' + fr(Ew, 2) + ' ; <em>équivalent certain</em> EC = <b>' + fr(EC, 2) + '</b></span>'
        + '<span><em>Prime de risque</em> π = ' + htmlMath('$E[w]') + ' − EC = <b>' + fr(pi, 2) + '</b> ; approximation d’Arrow-Pratt ½ (γ/' + htmlMath('$E[w]') + ') σ² = ' + fr(approx, 2) + ' (σ² = ' + fr(s2, 0) + ')</span>'
        + '<span class="gc-regime">' + reg + ' L’approximation, exacte à l’ordre deux, est d’autant meilleure que le risque est petit devant la richesse.</span>');
      R.survol([{ nom: 'utilité (échelle de 0 à 100)', f: function (w) { return w < 1 ? null : N(w); }, col: C.encre }], { fx: function (x) { return htmlMath('$w') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : programme du consommateur pour quatre familles de préférences ---------- */
  G.consommateur = function (zone, p) {
    var cad = Cadre(zone), forme = p.forme || 'cobb', fixe = !!p.fixe;
    var NOMS = { cobb: 'Cobb-Douglas', substituts: 'Substituts parfaits', leontief: 'Compléments parfaits (Leontief)', quasi: 'Quasi-linéaire' };
    // une figure par famille quand fixe est vrai (demande de l'auteur, 17 décembre 2026, 23 h 09)
    if (!fixe) cad.choix('Préférences', [['cobb', NOMS.cobb], ['substituts', NOMS.substituts], ['leontief', NOMS.leontief], ['quasi', NOMS.quasi]], forme, function (x) { forme = x; dessiner(); });
    var quasiSeul = fixe && forme === 'quasi';
    var v = cad.curseurs([
      { k: 'px', lab: 'Prix du bien $x$ : $p_{x}', min: 0.8, max: 4, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'py', lab: 'Prix du bien $y$ : $p_{y}', min: 0.8, max: 4, step: 0.1, val: 1.5, f: function (x) { return fr(x, 1); } },
      { k: 'R', lab: 'Revenu $R', min: 20, max: 60, step: 1, val: 40, f: function (x) { return fr(x, 0); } },
      quasiSeul
        ? { k: 'al', lab: 'Paramètre des préférences $a', min: 3, max: 27, step: 0.5, val: 15, f: function (x) { return fr(x, 1); } }
        : { k: 'al', lab: 'Paramètre des préférences $α', min: 0.1, max: 0.9, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var px = v.px, py = v.py, Rv = v.R, al = v.al, XM = 64, YM = 64;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantité de bien $x', ly: 'quantité de bien $y', aria: 'Droite de budget, courbes d’indifférence et panier optimal' });
      var budget = function (x) { var y = (Rv - px * x) / py; return y < -1e-9 ? null : y; };
      var U, ic, xs, ys, seg = null, tms = null, reg;
      var aq = quasiSeul ? al : 30 * al;                 // quasi-linéaire : U = a ln x + y
      if (forme === 'cobb') {
        U = function (x, y) { return Math.pow(x, al) * Math.pow(y, 1 - al); };
        ic = function (u) { return function (x) { return x <= 0 ? null : Math.pow(u / Math.pow(x, al), 1 / (1 - al)); }; };
        xs = al * Rv / px; ys = (1 - al) * Rv / py; tms = al / (1 - al) * ys / xs;
        reg = 'Optimum intérieur : la courbe d’indifférence est tangente à la droite de budget, le TMS égale le rapport des prix, et le consommateur consacre la part α = ' + fr(al, 2) + ' de son revenu au bien x, quels que soient les prix.';
      } else if (forme === 'substituts') {
        U = function (x, y) { return al * x + (1 - al) * y; };
        ic = function (u) { return function (x) { var y = (u - al * x) / (1 - al); return y < 0 ? null : y; }; };
        var rx = al / px, ry = (1 - al) / py;
        if (Math.abs(rx - ry) < 1e-9) { xs = Rv / px / 2; ys = Rv / py / 2; seg = true; reg = 'Le rapport des utilités marginales égale le rapport des prix : tous les paniers de la droite de budget sont optimaux.'; }
        else if (rx > ry) { xs = Rv / px; ys = 0; reg = 'Solution en coin : le bien x procure plus d’utilité par euro dépensé (α/$p_{x}$ > (1 − α)/$p_{y}$), et le consommateur ne consomme que lui.'; }
        else { xs = 0; ys = Rv / py; reg = 'Solution en coin : le bien y procure plus d’utilité par euro dépensé, et le consommateur ne consomme que lui.'; }
        tms = al / (1 - al);
      } else if (forme === 'leontief') {
        U = function (x, y) { return Math.min(al * x, (1 - al) * y); };
        ic = function (u) { var xc = u / al, yc = u / (1 - al); return { coin: [xc, yc] }; };
        xs = Rv / (px + py * al / (1 - al)); ys = al * xs / (1 - al);
        reg = 'Les biens sont consommés dans la proportion fixe αx = (1 − α)y : une variation de prix ne modifie que le niveau de consommation, jamais la proportion (pas d’effet de substitution).';
      } else {
        U = function (x, y) { return x <= 0 ? -Infinity : aq * Math.log(x) + y; };
        ic = function (u) { return function (x) { if (x <= 0) return null; var y = u - aq * Math.log(x); return y < 0 ? null : y; }; };
        if (aq * py < Rv) { xs = aq * py / px; ys = Rv / py - aq; reg = 'La demande de x, égale à a $p_{y}$/$p_{x}$ = ' + fr(xs, 2) + ', ne dépend pas du revenu (' + (quasiSeul ? 'a = ' + fr(aq, 1) : 'a = 30α') + ') : tout supplément de revenu est consacré au bien y. Il n’y a pas d’effet de revenu sur x.'; }
        else { xs = Rv / px; ys = 0; reg = 'Le revenu est trop faible pour atteindre la demande intérieure a $p_{y}$/$p_{x}$ : solution en coin, tout le revenu est consacré au bien x.'; }
        tms = aq / xs;
      }
      var Us = U(xs, ys);
      // courbes d'indifférence : niveau optimal et deux niveaux voisins
      [0.6, 1, 1.45].forEach(function (k, i) {
        var u = forme === 'quasi' ? Us + (k - 1) * 14 : Us * k;
        var st = { stroke: i === 1 ? C.s1 : C.pale, 'stroke-width': i === 1 ? 2.6 : 1.6 };
        if (forme === 'leontief') {
          var c = ic(u).coin;
          R.segment(c[0], c[1], c[0], YM * 1.1, st); R.segment(c[0], c[1], XM * 1.1, c[1], st);
        } else R.courbe(ic(u), 0.05, XM, st, 400);
      });
      if (forme === 'leontief') R.segment(0, 0, XM, al * XM / (1 - al), { stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      R.courbe(budget, 0, Rv / px, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      if (seg) R.segment(0, Rv / py, Rv / px, 0, { stroke: C.s1, 'stroke-width': 4.5, 'stroke-opacity': 0.55 });
      R.point(xs, ys, C.s1, 6.5);
      R.guide(xs, ys, '$x^{*}', '$y^{*}', C.s1);
      R.etiquette(Rv / px, 0, '$R/p_{x}', { dx: 6, dy: -7, taille: 12, col: C.s2 });
      R.etiquette(0, Rv / py, '$R/p_{y}', { dx: 8, dy: -6, taille: 12, col: C.s2 });
      cad.legende([{ nom: 'droite de budget', col: C.s2 }, { nom: 'courbe d’indifférence optimale', col: C.s1 }, { nom: 'autres niveaux d’utilité', col: C.pale }]);
      var dep = px * xs, part = dep / Rv;
      cad.cotes('<span><em>' + NOMS[forme] + '</em> panier optimal (' + fr(xs, 2) + ' ; ' + fr(ys, 2) + ')' + (seg ? ' (un panier parmi d’autres)' : '') + '</span>'
        + '<span><em>Part du revenu consacrée à x</em> ' + fr(100 * part, 1) + ' %</span>'
        + (tms !== null && xs > 0 && ys > 0 ? '<span><em>TMS</em> ' + fr(tms, 3) + ' ; <em>rapport des prix</em> ' + htmlMath('$p_{x}/p_{y}') + ' = ' + fr(px / py, 3) + '</span>' : '')
        + '<span class="gc-regime">' + htmlMath(reg) + '</span>');
      var series = [{ nom: 'droite de budget', f: budget, col: C.s2 }];
      if (forme !== 'leontief') series.push({ nom: 'courbe d’indifférence optimale', f: ic(Us), col: C.s1 });
      R.survol(series, { fx: function (x) { return htmlMath('$x') + ' = ' + fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : effet de substitution et effet de revenu (Cobb-Douglas) ---------- */
  G.slutsky = function (zone, p) {
    var cad = Cadre(zone), comp = 'hicks';
    cad.choix('Compensation', [['hicks', 'Hicks (même utilité)'], ['slutsky', 'Slutsky (même panier accessible)']], comp, function (x) { comp = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'p1', lab: 'Nouveau prix du bien $x$ (prix initial 2)', min: 0.8, max: 4, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'al', lab: 'Part du revenu consacrée à $x$ : $α', min: 0.2, max: 0.8, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var Rv = 40, py = 1, p0 = 2, p1 = v.p1, al = v.al;
      var dem = function (px, r) { return [al * r / px, (1 - al) * r / py]; };
      var Uf = function (x, y) { return Math.pow(x, al) * Math.pow(y, 1 - al); };
      var ic = function (u) { return function (x) { return x <= 0 ? null : Math.pow(u / Math.pow(x, al), 1 / (1 - al)); }; };
      var A = dem(p0, Rv), CC = dem(p1, Rv), UA = Uf(A[0], A[1]), UC = Uf(CC[0], CC[1]);
      var Rc = comp === 'hicks' ? UA * Math.pow(p1 / al, al) * Math.pow(py / (1 - al), 1 - al) : p1 * A[0] + py * A[1];
      var B = dem(p1, Rc);
      var XM = 54, YM = 48;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantité de bien $x', ly: 'quantité de bien $y', aria: 'Décomposition de l’effet d’une variation de prix en effet de substitution et effet de revenu' });
      var bud = function (px, r) { return function (x) { var y = (r - px * x) / py; return y < -1e-9 ? null : y; }; };
      R.courbe(ic(UA), 0.3, XM, { stroke: C.pale, 'stroke-width': 2 }, 400);
      R.courbe(ic(UC), 0.3, XM, { stroke: C.pale, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, 400);
      if (comp === 'slutsky') R.courbe(ic(Uf(B[0], B[1])), 0.3, XM, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '2 4' }, 400);
      R.courbe(bud(p0, Rv), 0, Rv / p0, { stroke: C.encre, 'stroke-width': 2.4 }, 2);
      R.courbe(bud(p1, Rv), 0, Rv / p1, { stroke: C.s2, 'stroke-width': 2.4 }, 2);
      R.courbe(bud(p1, Rc), 0, Rc / p1, { stroke: C.s3, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }, 2);
      R.point(A[0], A[1], C.encre, 6); R.etiquette(A[0], A[1], 'A', { dx: 8, dy: -8, gras: true });
      R.point(B[0], B[1], C.s3, 6); R.etiquette(B[0], B[1], 'B', { dx: 8, dy: -8, gras: true, col: C.s3 });
      R.point(CC[0], CC[1], C.s2, 6); R.etiquette(CC[0], CC[1], 'C', { dx: 8, dy: -8, gras: true, col: C.s2 });
      var ecart = XM / 22;
      R.guide(A[0], A[1], '$x_{A}', null);
      R.guide(B[0], B[1], Math.abs(B[0] - A[0]) > ecart ? '$x_{B}' : '', null, C.s3);
      R.guide(CC[0], CC[1], Math.abs(CC[0] - B[0]) > ecart && Math.abs(CC[0] - A[0]) > ecart ? '$x_{C}' : '', null, C.s2);
      var yS = YM * 0.06, yR = YM * 0.12;
      if (Math.abs(B[0] - A[0]) > 0.6) { R.fleche(A[0], yS, B[0], yS, C.s3, 2.2); R.etiquette((A[0] + B[0]) / 2, yS, 'substitution', { anchor: 'middle', dy: -6, taille: 11.5, col: C.s3 }); }
      if (Math.abs(CC[0] - B[0]) > 0.6) { R.fleche(B[0], yR, CC[0], yR, C.s2, 2.2); R.etiquette((B[0] + CC[0]) / 2, yR, 'revenu', { anchor: 'middle', dy: -6, taille: 11.5, col: C.s2 }); }
      cad.legende([{ nom: 'budget initial ($p_{x}$ = 2)', col: C.encre }, { nom: 'nouveau budget', col: C.s2 }, { nom: 'budget compensé', col: C.s3, tirets: true }, { nom: 'courbes d’indifférence', col: C.pale }]);
      var es = B[0] - A[0], er = CC[0] - B[0];
      cad.cotes('<span><em>Effet total</em> ' + htmlMath('$x_{C}$ − $x_{A}') + ' = ' + fr(CC[0], 2) + ' − ' + fr(A[0], 2) + ' = <b>' + signe(CC[0] - A[0], 2) + '</b></span>'
        + '<span><em>Effet de substitution</em> ' + signe(es, 2) + ' ; <em>effet de revenu</em> ' + signe(er, 2) + '</span>'
        + '<span><em>Revenu compensé</em> ' + fr(Rc, 2) + ' (revenu effectif ' + fr(Rv, 0) + ')</span>'
        + '<span class="gc-regime">' + (Math.abs(p1 - p0) < 1e-9 ? 'Le prix n’a pas changé.' : (comp === 'hicks'
          ? 'Compensation de Hicks : le budget compensé est tangent à la courbe d’indifférence initiale ; l’effet de substitution, déplacement de A vers B le long de cette courbe, est toujours de sens opposé à la variation du prix, et l’effet de revenu est de même sens pour un bien normal.'
          : 'Compensation de Slutsky : le budget compensé passe par le panier initial A, que le consommateur pourrait encore acheter ; il choisit pourtant B, sur une courbe d’indifférence plus élevée. Pour une petite variation de prix, les deux compensations donnent le même effet de substitution.')) + '</span>');
      R.survol([{ nom: 'budget initial', f: bud(p0, Rv), col: C.encre }, { nom: 'nouveau budget', f: bud(p1, Rv), col: C.s2 }, { nom: 'budget compensé', f: bud(p1, Rc), col: C.s3 }], { fx: function (x) { return htmlMath('$x') + ' = ' + fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : coûts, seuils et offre de l'entreprise preneuse de prix ---------- */
  G.firme = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'P', lab: 'Prix de marché $p', min: 2, max: 28, step: 0.5, val: 18, f: function (x) { return fr(x, 1); } },
      { k: 'F', lab: 'Coûts fixes $CF', min: 0, max: 40, step: 1, val: 32, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = v.P, F = v.F;
      var CV = function (q) { return q * q * q - 6 * q * q + 15 * q; }, Cm = function (q) { return 3 * q * q - 12 * q + 15; };
      var CVM = function (q) { return q * q - 6 * q + 15; }, CM = function (q) { return q > 0.05 ? CVM(q) + F / q : null; };
      var qf = 3, pf = 6;                                         // seuil de fermeture : minimum du CVM
      var qr = 3, lo = 3, hi = 8; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (2 * m - 6 - F / (m * m) > 0) hi = m; else lo = m; } qr = F > 0 ? (lo + hi) / 2 : 3;
      var pr = CVM(qr) + (F > 0 ? F / qr : 0);
      var qs = P >= pf ? 2 + Math.sqrt((P - 3) / 3) : 0, pi = qs > 0 ? P * qs - CV(qs) - F : -F;
      var XM = 6.5, YM = 32;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantité $q', ly: 'coûts unitaires et prix', aria: 'Coût marginal, coût moyen, coût variable moyen, seuils de fermeture et de rentabilité et offre de l’entreprise' });
      if (qs > 0 && CM(qs) !== null) R.aire(function () { return P; }, function () { return CM(qs); }, 0, qs, pi >= 0 ? C.s2 : C.s1, 0.18);
      R.courbe(CVM, 0.05, XM, { stroke: C.s3, 'stroke-width': 2.2 }, 300);
      if (F > 0) R.courbe(CM, 0.3, XM, { stroke: C.s2, 'stroke-width': 2.4 }, 300);
      R.courbe(Cm, 0, XM, { stroke: C.encre, 'stroke-width': 2.4 }, 300);
      // courbe d'offre : coût marginal croissant au-dessus du seuil de fermeture (offre nulle en dessous, indiquée dans
      // le commentaire ; le trait sur l'axe vertical, peu lisible, est retiré à la demande de l'auteur, 17 décembre 2026, 23 h 49)
      R.courbe(function (q) { return Cm(q); }, qf, XM, { stroke: C.s1, 'stroke-width': 5, 'stroke-opacity': 0.35 }, 200);
      R.segment(0, P, XM, P, { stroke: C.gris, 'stroke-width': 1.6 });
      R.etiquette(XM, P, '$p', { anchor: 'end', dy: -6, taille: 13, col: C.gris });
      R.point(qf, pf, C.s3, 5.5); R.etiquette(qf, pf, 'seuil de fermeture', { dx: 8, dy: 16, taille: 11.5, col: C.s3 });
      if (F > 0 && pr < YM) { R.point(qr, pr, C.s2, 5.5); R.etiquette(qr, pr, 'seuil de rentabilité', { dx: 8, dy: -9, taille: 11.5, col: C.s2 }); }
      if (qs > 0) { R.point(qs, P, C.s1, 6.5); R.guide(qs, P, '$q^{*}', null, C.s1); }
      // coin du rectangle de profit (ou de perte) : le coût moyen au point q*, qui en fixe la hauteur
      if (qs > 0 && F > 0 && CM(qs) !== null && CM(qs) < YM) {
        R.point(qs, CM(qs), C.s2, 5);
        R.etiquette(qs, CM(qs), '$CM(q^{*})', { dx: 8, dy: pi >= 0 ? 16 : -8, taille: 12, col: C.s2 });
        if (Math.abs(P - CM(qs)) > 2.5) R.etiquette(qs / 2, (P + CM(qs)) / 2, pi >= 0 ? 'profit' : 'perte', { anchor: 'middle', dy: 4, taille: 12.5, col: pi >= 0 ? C.s2 : C.s1 });
      }
      R.etiquette(4.9, Cm(4.9), '$Cm', { dx: -26, dy: 2, taille: 13, gras: true });
      R.etiquette(6.1, CVM(6.1), '$CVM', { dx: 4, dy: 16, taille: 12.5, col: C.s3, gras: true });
      if (F > 0) R.etiquette(6.1, CM(6.1), '$CM', { dx: 4, dy: -6, taille: 12.5, col: C.s2, gras: true });
      cad.legende([{ nom: 'coût marginal', col: C.encre }, { nom: 'coût moyen', col: C.s2 }, { nom: 'coût variable moyen', col: C.s3 }, { nom: 'courbe d’offre de court terme', col: C.s1 }]);
      var reg = P < pf ? 'Le prix est inférieur au minimum du coût variable moyen : l’entreprise ferme, car chaque unité produite ne couvrirait même pas son coût variable ; sa perte se limite aux coûts fixes.'
        : (pi < 0 ? 'Le prix couvre le coût variable moyen mais pas le coût moyen : l’entreprise produit à perte, car produire réduit sa perte par rapport à la fermeture ; à long terme, elle sortira du marché si le prix ne remonte pas.'
          : 'Le prix dépasse le coût moyen : l’entreprise réalise un profit, égal à ' + htmlMath('$q^{*}') + ' × (p − ' + htmlMath('$CM(q^{*})') + ') : c’est l’aire du rectangle bleu, de largeur ' + htmlMath('$q^{*}') + ' et de hauteur l’écart entre le prix et le coût moyen en ' + htmlMath('$q^{*}') + '. Ce profit attirera de nouveaux entrants à long terme et fera baisser le prix vers le seuil de rentabilité.');
      cad.cotes('<span><em>Seuil de fermeture</em> min CVM = <b>' + fr(pf, 1) + '</b> en q = ' + fr(qf, 1) + ' ; <em>seuil de rentabilité</em> min CM = <b>' + fr(pr, 2) + '</b> en q = ' + fr(qr, 2) + '</span>'
        + '<span><em>Quantité offerte</em> ' + htmlMath('$q^{*}') + ' = ' + fr(qs, 2) + (qs > 0 ? ' (prix = coût marginal croissant)' : ' (fermeture : offre nulle tant que le prix reste inférieur à ' + fr(pf, 0) + ')') + ' ; <em>profit</em> <b>' + fr(pi, 2) + '</b> (fermeture : ' + fr(-F, 0) + ')</span>'
        + '<span class="gc-regime">' + reg + ' Coût variable : ' + htmlMath('$CV(q)$ = $q$^{3} − 6$q$^{2} + 15$q') + '.</span>');
      R.survol([{ nom: 'coût marginal', f: Cm, col: C.encre }, { nom: 'coût moyen', f: function (q) { return F > 0 ? CM(q) : null; }, col: C.s2 }, { nom: 'coût variable moyen', f: function (q) { return q > 0.05 ? CVM(q) : null; }, col: C.s3 }],
        { fx: function (x) { return htmlMath('$q') + ' = ' + fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : équilibre partiel, statique comparative et cobweb ---------- */
  G.marche = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'choc';
    cad.choix('Analyse', [['choc', 'Chocs d’offre et de demande'], ['cobweb', 'Dynamique du cobweb']], mode, function (x) { G.marche(zone, Object.assign({}, p, { mode: x })); });
    var defs = [
      { k: 'da', lab: 'Choc de demande $Δα', min: -40, max: 40, step: 2, val: mode === 'choc' ? 24 : 0, f: function (x) { return signe(x, 0); } },
      { k: 'dg', lab: 'Choc d’offre $Δγ', min: -40, max: 40, step: 2, val: 0, f: function (x) { return signe(x, 0); } },
      { k: 'be', lab: 'Sensibilité de la demande au prix $β', min: 1, max: 8, step: 0.5, val: 4, f: function (x) { return fr(x, 1); } },
      { k: 'de', lab: 'Sensibilité de l’offre au prix $δ', min: 1, max: 8, step: 0.5, val: mode === 'choc' ? 6 : 3, f: function (x) { return fr(x, 1); } }
    ];
    if (mode === 'cobweb') defs.push({ k: 'p0', lab: 'Prix de la période initiale $p_{0}', min: 4, max: 44, step: 1, val: 34, f: function (x) { return fr(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var b = v.be, d = v.de, Q0 = 104, P0 = 24;
      var a0 = Q0 + b * P0, g0 = Q0 - d * P0, a1 = a0 + v.da, g1 = g0 + v.dg;
      var PD = function (a) { return function (q) { return (a - q) / b; }; }, PS = function (g) { return function (q) { return (q - g) / d; }; };
      var p1 = (a1 - g1) / (b + d), Q1 = a1 - b * p1;
      var XM = 220, YM = 64;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantité $Q', ly: 'prix $p', aria: mode === 'choc' ? 'Offre et demande affines, équilibre initial et nouvel équilibre après un choc' : 'Dynamique du cobweb sur un marché à offre et demande affines' });
      var chocs = Math.abs(v.da) > 1e-9 || Math.abs(v.dg) > 1e-9;
      if (mode === 'choc' && chocs) {
        R.courbe(PD(a0), 0, XM, { stroke: C.s2, 'stroke-width': 1.6, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 }, 2);
        R.courbe(PS(g0), 0, XM, { stroke: C.s3, 'stroke-width': 1.6, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 }, 2);
      }
      R.courbe(PD(a1), 0, XM, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.courbe(PS(g1), 0, XM, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      var qD = Math.min(XM - 8, Math.max(8, a1 - b * (YM * 0.88))), qS = Math.min(XM - 8, g1 + d * (YM * 0.88));
      R.etiquette(qD, PD(a1)(qD), '$D', { dx: 6, dy: -4, taille: 14, gras: true, col: C.s2 });
      if (qS > 4) R.etiquette(qS, PS(g1)(qS), '$S', { dx: 6, dy: 12, taille: 14, gras: true, col: C.s3 });
      var cotes = '', reg = '';
      if (mode === 'choc') {
        if (chocs) { R.point(Q0, P0, C.gris, 5.5); R.etiquette(Q0, P0, '$E_{0}', { dx: 8, dy: 16, taille: 13, col: C.gris }); }
        if (p1 > 0 && p1 < YM && Q1 > 0 && Q1 < XM) {
          R.point(Q1, p1, C.s1, 6.5); R.guide(Q1, p1, '$Q^{*}', '$p^{*}', C.s1);
          R.etiquette(Q1, p1, chocs ? '$E_{1}' : '$E', { dx: 8, dy: -9, taille: 13, gras: true, col: C.s1 });
          if (chocs && Math.hypot((Q1 - Q0) / XM, (p1 - P0) / YM) > 0.05) R.fleche(Q0, P0, Q0 + 0.82 * (Q1 - Q0), P0 + 0.82 * (p1 - P0), C.gris, 1.6);
        }
        var eD = -b * P0 / Q0, eS = d * P0 / Q0;
        cotes = '<span><em>Équilibre initial</em> ' + htmlMath('$p^{*}') + ' = 24, ' + htmlMath('$Q^{*}') + ' = 104 ; <em>nouvel équilibre</em> ' + htmlMath('$p^{*}') + ' = <b>' + fr(p1, 2) + '</b>, ' + htmlMath('$Q^{*}') + ' = <b>' + fr(Q1, 1) + '</b></span>'
          + '<span><em>Variation du prix</em> ' + htmlMath('($Δα$ − $Δγ$) / ($β$ + $δ$)') + ' = <b>' + signe(p1 - P0, 2) + '</b> ; <em>de la quantité</em> ' + htmlMath('($δΔα$ + $βΔγ$) / ($β$ + $δ$)') + ' = <b>' + signe(Q1 - Q0, 1) + '</b></span>'
          + '<span><em>Élasticités en</em> ' + htmlMath('$E_{0}') + ' : ' + htmlMath('$ε_{D}') + ' = ' + fr(eD, 2) + ', ' + htmlMath('$ε_{S}') + ' = ' + fr(eS, 2) + ' ; part d’un choc de demande transmise aux quantités ' + htmlMath('$δ$ / ($β$ + $δ$)') + ' = <b>' + fr(100 * d / (b + d), 0) + '\u00a0%</b></span>';
        reg = !chocs ? 'Sans choc, le marché reste à l’équilibre initial ; déplacez une courbe pour observer le nouvel équilibre, ou modifiez les sensibilités, qui font pivoter les courbes autour de l’équilibre.'
          : (Math.abs(v.dg) < 1e-9 ? 'Choc de demande : le prix et la quantité varient dans le même sens. Plus l’offre est sensible au prix (δ grand), plus le choc se traduit en quantités et moins en prix.'
            : (Math.abs(v.da) < 1e-9 ? 'Choc d’offre : le prix et la quantité varient en sens contraire. Plus la demande est sensible au prix (β grand), plus le choc se traduit en quantités et moins en prix.'
              : 'Chocs simultanés : le sens de la variation du prix dépend du signe de Δα − Δγ, celui de la quantité du signe de δΔα + βΔγ ; observer les seuls couples prix-quantité ne permet pas d’identifier les courbes, comme l’a montré Working.'));
      } else {
        var pt = v.p0, path = [], k, ok = true, suite = [fr(pt, 1)];
        for (k = 0; k < 16; k++) {
          var q = g1 + d * pt; if (q < 0 || q > XM) { ok = false; break; }
          var pn = PD(a1)(q);
          path.push([q, pt], [q, pn]);
          if (pn < 0 || pn > YM) { ok = false; break; }
          pt = pn; if (suite.length < 6) suite.push(fr(pt, 1));
        }
        R.chemin(path, { stroke: C.s1, 'stroke-width': 1.8 });
        if (path.length) R.point(path[0][0], path[0][1], C.s1, 5);
        if (p1 > 0 && p1 < YM) { R.point(Q1, p1, C.encre, 5.5, true); R.guide(Q1, p1, '$Q^{*}', '$p^{*}', C.pale); }
        var r = d / b;
        cotes = '<span><em>Raison de la suite</em> ' + htmlMath('$p_{t}$ − $p^{*}') + ' : ' + htmlMath('−$δ$/$β') + ' = <b>' + fr(-r, 2) + '</b> ; ' + htmlMath('$p^{*}') + ' = ' + fr(p1, 2) + '</span>'
          + '<span><em>Prix successifs</em> ' + suite.join(' ; ') + (suite.length >= 6 ? ' ;…' : '') + '</span>';
        reg = Math.abs(r - 1) < 1e-9 ? 'Offre et demande également sensibles au prix (δ = β) : le prix oscille indéfiniment entre deux valeurs, sans converger ni diverger.'
          : (r < 1 ? 'L’offre est moins sensible au prix que la demande (δ < β) : les oscillations s’amortissent et le prix converge vers l’équilibre, conformément au théorème du cobweb.'
            : 'L’offre est plus sensible au prix que la demande (δ > β) : les oscillations s’amplifient et le prix s’éloigne de l’équilibre' + (ok ? '.' : ', jusqu’à sortir du graphique.'));
      }
      cad.legende([{ nom: 'demande', col: C.s2 }, { nom: 'offre', col: C.s3 }].concat(mode === 'choc' && chocs ? [{ nom: 'courbes initiales', col: C.pale, tirets: true }] : (mode === 'cobweb' ? [{ nom: 'trajectoire du cobweb', col: C.s1 }] : [])));
      cad.cotes(cotes + '<span class="gc-regime">' + reg + ' Demande ' + htmlMath('$D$($p$) = $α$ − $βp') + ', offre ' + htmlMath('$S$($p$) = $γ$ + $δp') + '.</span>');
      R.survol([{ nom: 'prix de demande', f: PD(a1), col: C.s2 }, { nom: 'prix d’offre', f: PS(g1), col: C.s3 }], { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : surplus, impôt unitaire, prix plafond et prix plancher ---------- */
  G.surplus = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'taxe';
    cad.choix('Situation', [['equilibre', 'Équilibre concurrentiel'], ['taxe', 'Impôt unitaire'], ['plafond', 'Prix plafond'], ['plancher', 'Prix plancher']], mode, function (x) { G.surplus(zone, Object.assign({}, p, { mode: x })); });
    var defs = [];
    if (mode === 'taxe') defs.push({ k: 't', lab: 'Impôt par unité $t', min: 0, max: 40, step: 1, val: 10, f: function (x) { return fr(x, 0); } });
    if (mode === 'plafond') defs.push({ k: 'pb', lab: 'Prix plafond $p̄', min: 6, max: 30, step: 1, val: 20, f: function (x) { return fr(x, 0); } });
    if (mode === 'plancher') defs.push({ k: 'pb', lab: 'Prix plancher $p̲', min: 30, max: 54, step: 1, val: 40, f: function (x) { return fr(x, 0); } });
    defs.push({ k: 'pe', lab: 'Pente de l’offre inverse', min: 0.25, max: 2, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var A = 60, bD = 0.5, s = v.pe;                       // demande inverse 60 − Q/2, offre inverse s·Q
      var PD = function (q) { return A - bD * q; }, PS = function (q) { return s * q; };
      var Qs = A / (bD + s), ps = s * Qs;
      var XM = 120, YM = 64;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantité $Q', ly: 'prix $p', aria: 'Surplus du consommateur, surplus du producteur, recettes fiscales et perte sèche' });
      var Q, pc, pp, SC, SP, T = 0, PSe, L = null, extra = '';
      if (mode === 'equilibre' || (mode === 'taxe' && v.t === 0)) { Q = Qs; pc = pp = ps; }
      else if (mode === 'taxe') { Q = Math.max(0, (A - v.t) / (bD + s)); pc = PD(Q); pp = PS(Q); T = v.t * Q; }
      else if (mode === 'plafond') {
        var pb = v.pb; if (pb >= ps) { Q = Qs; pc = pp = ps; } else { Q = pb / s; pc = pp = pb; var dem = (A - pb) / bD; L = bD / 2 * Q * (dem - Q); extra = dem; }
      } else {
        var pb2 = v.pb; if (pb2 <= ps) { Q = Qs; pc = pp = ps; } else { Q = (A - pb2) / bD; pc = pp = pb2; extra = pb2 / s; }
      }
      SC = (A - pc) * Q - bD * Q * Q / 2;
      SP = (pp) * Q - s * Q * Q / 2;
      PSe = (PD(Q) - PS(Q)) * (Qs - Q) / 2;
      var cst = function (c) { return function () { return c; }; };
      R.aire(PD, cst(pc), 0, Q, C.s2, 0.2);
      R.aire(cst(pp), PS, 0, Q, C.s3, 0.22);
      if (T > 0) R.aire(cst(pc), cst(pp), 0, Q, C.pale, 0.32);
      if (Qs - Q > 1e-6) R.aire(PD, PS, Q, Qs, C.s1, 0.3);
      R.courbe(PD, 0, XM, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.courbe(PS, 0, XM, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      R.etiquette(XM * 0.9, PD(XM * 0.9), '$D', { dx: 4, dy: -6, taille: 14, gras: true, col: C.s2 });
      var qlab = Math.min(XM * 0.9, (YM * 0.9) / s); R.etiquette(qlab, PS(qlab), '$S', { dx: 6, dy: 12, taille: 14, gras: true, col: C.s3 });
      R.point(Qs, ps, C.encre, 5, Qs - Q > 1e-6);
      if (mode === 'taxe' && T > 0) {
        R.segment(0, pc, Q, pc, { stroke: C.encre, 'stroke-width': 1.4 }); R.segment(0, pp, Q, pp, { stroke: C.encre, 'stroke-width': 1.4 });
        R.guide(Q, pc, '$Q_{t}', null, C.gris); R.etiquette(0, pc, '$p_{c}', { dx: 6, dy: -5, taille: 12.5 }); R.etiquette(0, pp, '$p_{s}', { dx: 6, dy: 14, taille: 12.5 });
      } else if (mode === 'plafond' && L !== null) {
        R.segment(0, pc, XM, pc, { stroke: C.encre, 'stroke-width': 1.6 }); R.etiquette(XM, pc, 'prix plafond', { anchor: 'end', dy: -6, taille: 12, col: C.gris });
        if (extra - Q > 3) { R.fleche(Q, pc * 0.55, extra, pc * 0.55, C.s1, 2); R.etiquette((Q + extra) / 2, pc * 0.55, 'pénurie', { anchor: 'middle', dy: -6, taille: 11.5, col: C.s1 }); }
        R.guide(Q, pc, '$Q̄', null, C.gris);
      } else if (mode === 'plancher' && extra) {
        R.segment(0, pc, XM, pc, { stroke: C.encre, 'stroke-width': 1.6 }); R.etiquette(XM, pc, 'prix plancher', { anchor: 'end', dy: -6, taille: 12, col: C.gris });
        if (extra - Q > 3) { R.fleche(Q, Math.min(YM - 3, pc + 4), Math.min(XM, extra), Math.min(YM - 3, pc + 4), C.s1, 2); R.etiquette((Q + Math.min(XM, extra)) / 2, Math.min(YM - 3, pc + 4), 'excédent d’offre', { anchor: 'middle', dy: -6, taille: 11.5, col: C.s1 }); }
        R.guide(Q, pc, '$Q', null, C.gris);
      } else R.guide(Qs, ps, '$Q^{*}', '$p^{*}', C.gris);
      cad.legende([{ nom: 'surplus du consommateur', col: C.s2 }, { nom: 'surplus du producteur', col: C.s3 }].concat(T > 0 ? [{ nom: 'recettes fiscales', col: C.pale }] : []).concat(Qs - Q > 1e-6 ? [{ nom: 'perte sèche', col: C.s1 }] : []));
      var W0 = (A * Qs) / 2;
      var tx = '<span><em>Équilibre sans intervention</em> ' + htmlMath('$p^{*}') + ' = ' + fr(ps, 2) + ', ' + htmlMath('$Q^{*}') + ' = ' + fr(Qs, 1) + ', surplus total ' + fr(W0, 0) + '</span>'
        + '<span><em>Surplus du consommateur</em> <b>' + fr(SC, 1) + '</b> ; <em>du producteur</em> <b>' + fr(SP, 1) + '</b>' + (T > 0 ? ' ; <em>recettes</em> <b>' + fr(T, 1) + '</b>' : '') + ' ; <em>perte sèche</em> <b>' + fr(PSe, 1) + '</b></span>';
      var reg;
      if (mode === 'equilibre' || Qs - Q < 1e-6) reg = mode === 'equilibre' ? 'À l’équilibre concurrentiel, le surplus total est maximal : tous les échanges dont la valeur pour l’acheteur dépasse le coût du vendeur sont réalisés.' : 'L’intervention n’est pas contraignante : le prix d’équilibre reste accessible et aucun surplus n’est perdu.';
      else if (mode === 'taxe') reg = 'Les consommateurs supportent ' + fr(100 * bD / (bD + s), 0) + '\u00a0% de l’impôt et les producteurs ' + fr(100 * s / (bD + s), 0) + '\u00a0% : ' + (Math.abs(bD - s) < 1e-9 ? 'la charge est partagée à parts égales, les deux courbes ayant des pentes égales en valeur absolue' : 'la charge pèse davantage sur le côté le moins élastique du marché') + '. La perte sèche, ' + fr(100 * PSe / Math.max(T, 1e-9), 0) + '\u00a0% des recettes, croît comme le carré de l’impôt.';
      else if (mode === 'plafond') reg = 'Le prix plafond crée une pénurie de ' + fr(extra - Q, 1) + ' unités. Si les biens rationnés sont attribués au hasard parmi les acheteurs prêts à payer le prix plafond, le surplus diminue en outre de ' + fr(L, 1) + ', coût de mauvaise allocation proportionnel à la pénurie.';
      else reg = 'Le prix plancher crée un excédent d’offre de ' + fr(Math.min(extra, 1e9) - Q, 1) + ' unités ; si la puissance publique achetait cet excédent pour soutenir le prix, comme la PAC avant ses réformes, il faudrait ajouter le coût de ces achats et du stockage.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Demande inverse ' + htmlMath('60 − $Q$/2') + ', offre inverse ' + htmlMath(fr(s, 2) + ' $Q') + '.</span>');
      R.survol([{ nom: 'prix de demande', f: PD, col: C.s2 }, { nom: 'prix d’offre', f: PS, col: C.s3 }], { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : boîte d'Edgeworth, courbe des contrats et équilibre d'échange ---------- */
  G.edgeworth = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'equilibre';
    cad.choix('Prix du bien x', [['equilibre', 'Prix d’équilibre'], ['libre', 'Prix choisi']], mode, function (x) { G.edgeworth(zone, Object.assign({}, p, { mode: x })); });
    var defs = [
      { k: 'a', lab: 'Préférence de A pour $x$ : $a', min: 0.1, max: 0.9, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 'b', lab: 'Préférence de B pour $x$ : $b', min: 0.1, max: 0.9, step: 0.05, val: 0.25, f: function (x) { return fr(x, 2); } },
      { k: 'wx', lab: 'Dotation de A en $x$', min: 0.5, max: 11.5, step: 0.5, val: 10, f: function (x) { return fr(x, 1); } },
      { k: 'wy', lab: 'Dotation de A en $y$', min: 0.5, max: 11.5, step: 0.5, val: 2, f: function (x) { return fr(x, 1); } }
    ];
    if (mode === 'libre') defs.push({ k: 'pr', lab: 'Prix du bien $x$ (bien $y$ numéraire)', min: 0.1, max: 3, step: 0.05, val: 1, f: function (x) { return fr(x, 2); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var TX = 12, TY = 12, a = v.a, b = v.b, wAx = v.wx, wAy = v.wy, wBx = TX - wAx, wBy = TY - wAy;
      var pe = (a * wAy + b * wBy) / ((1 - a) * wAx + (1 - b) * wBx), pr = mode === 'libre' ? v.pr : pe;
      var RA = pr * wAx + wAy, RB = pr * wBx + wBy;
      var xA = a * RA / pr, yA = (1 - a) * RA, xB = b * RB / pr, yB = (1 - b) * RB;
      var UA = Math.pow(wAx, a) * Math.pow(wAy, 1 - a), UB = Math.pow(wBx, b) * Math.pow(wBy, 1 - b);
      var lim = function (y) { return Math.max(-2, Math.min(TY + 2, y)); };
      var icA = function (u) { return function (x) { return x <= 0 ? null : lim(Math.pow(u / Math.pow(x, a), 1 / (1 - a))); }; };
      var icB = function (u) { return function (x) { return x >= TX ? null : lim(TY - Math.pow(u / Math.pow(TX - x, b), 1 / (1 - b))); }; };
      var ka = a / (1 - a), kb = b / (1 - b);
      var contrat = function (x) { return TY * kb * x / (ka * (TX - x) + kb * x); };
      var R = Repere(cad.hote, { x0: 0, x1: TX, y0: 0, y1: TY, H: p.H || 440, xt: [2, 4, 6, 8, 10, 12], yt: [2, 4, 6, 8, 10, 12], lx: 'bien $x$ de A (B : depuis la droite)', ly: 'bien $y$ de A', aria: 'Boîte d’Edgeworth : dotation, courbes d’indifférence, lentille des échanges mutuellement avantageux, courbe des contrats et équilibre concurrentiel' });
      var hA = icA(UA), hB = icB(UB);
      R.aire(function (x) { var u = hB(x), l = hA(x); return (u === null || l === null) ? 0 : Math.max(u, l); }, function (x) { var l = hA(x); return l === null ? 0 : l; }, 0.02, TX - 0.02, C.s1, 0.12);
      R.segment(TX, 0, TX, TY, { stroke: C.axe, 'stroke-width': 1.2 }); R.segment(0, TY, TX, TY, { stroke: C.axe, 'stroke-width': 1.2 });
      R.courbe(contrat, 0, TX, { stroke: C.encre, 'stroke-width': 2, 'stroke-dasharray': '2 5' }, 200);
      R.courbe(hA, 0.02, TX, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-opacity': 0.75 }, 400);
      R.courbe(hB, 0, TX - 0.02, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-opacity': 0.75 }, 400);
      var bud = function (x) { return wAy - pr * (x - wAx); };
      R.courbe(bud, 0, TX, { stroke: C.encre, 'stroke-width': 2.2 }, 2);
      var eqA = [xA, yA], eqB = [TX - xB, TY - yB];
      R.courbe(icA(Math.pow(xA, a) * Math.pow(Math.max(yA, 1e-9), 1 - a)), 0.02, TX, { stroke: C.s2, 'stroke-width': 2.4 }, 400);
      R.courbe(icB(Math.pow(Math.max(xB, 1e-9), b) * Math.pow(Math.max(yB, 1e-9), 1 - b)), 0, TX - 0.02, { stroke: C.s3, 'stroke-width': 2.4 }, 400);
      R.point(wAx, wAy, C.gris, 6); R.etiquette(wAx, wAy, '$ω', { dx: 8, dy: 14, taille: 14, gras: true, col: C.gris });
      var dedans = function (q) { return q[0] >= 0 && q[0] <= TX && q[1] >= 0 && q[1] <= TY; };
      var z = xA + xB - TX;
      if (mode === 'equilibre' || Math.abs(z) < 0.02) { if (dedans(eqA)) { R.point(eqA[0], eqA[1], C.s1, 7); R.etiquette(eqA[0], eqA[1], '$E', { dx: 9, dy: -9, taille: 14, gras: true, col: C.s1 }); } }
      else {
        if (dedans(eqA)) { R.point(eqA[0], eqA[1], C.s2, 6.5); R.etiquette(eqA[0], eqA[1], 'choix de A', { dx: 8, dy: -8, taille: 12, col: C.s2 }); }
        if (dedans(eqB)) { R.point(eqB[0], eqB[1], C.s3, 6.5); R.etiquette(eqB[0], eqB[1], 'choix de B', { dx: 8, dy: 15, taille: 12, col: C.s3 }); }
      }
      R.etiquette(0, 0, '$O_{A}', { dx: -22, dy: 18, taille: 13, gras: true });
      R.etiquette(TX, TY, '$O_{B}', { dx: 4, dy: -6, taille: 13, gras: true });
      cad.legende([{ nom: 'courbes d’indifférence de A', col: C.s2 }, { nom: 'courbes d’indifférence de B', col: C.s3 }, { nom: 'droite de budget', col: C.encre }, { nom: 'courbe des contrats', col: C.encre, tirets: true }, { nom: 'échanges mutuellement avantageux', col: C.s1 }]);
      var tmsA = ka * yA / Math.max(xA, 1e-9), tmsB = kb * yB / Math.max(xB, 1e-9);
      var tx = '<span><em>Prix d’équilibre</em> ' + htmlMath('$p^{*}') + ' = ' + htmlMath('($aω_{A}^{y}$ + $bω_{B}^{y}$) / ((1 − $a$)$ω_{A}^{x}$ + (1 − $b$)$ω_{B}^{x}$)') + ' = <b>' + fr(pe, 3) + '</b>' + (mode === 'libre' ? ' ; prix choisi <b>' + fr(pr, 2) + '</b>' : '') + '</span>'
        + '<span><em>Demandes de A</em> (' + fr(xA, 2) + ' ; ' + fr(yA, 2) + ') ; <em>de B</em> (' + fr(xB, 2) + ' ; ' + fr(yB, 2) + ') ; <em>TMS</em> de A ' + fr(tmsA, 3) + ', de B ' + fr(tmsB, 3) + '</span>'
        + '<span><em>Demande excédentaire de</em> ' + htmlMath('$x') + ' : <b>' + signe(z, 2) + '</b> ; de ' + htmlMath('$y') + ' : <b>' + signe(yA + yB - TY, 2) + '</b> (valeur totale ' + fr(pr * z + (yA + yB - TY), 2) + ', loi de Walras)</span>';
      var reg = (mode === 'equilibre' || Math.abs(z) < 0.02) ? 'Au prix d’équilibre, les deux consommateurs choisissent le même point : la droite de budget y est tangente aux deux courbes d’indifférence, les TMS sont égaux au prix et l’allocation appartient à la courbe des contrats, dans la lentille des échanges avantageux.'
        : (z > 0 ? 'Le bien x est en excès de demande et le bien y en excès d’offre de même valeur : un commissaire-priseur walrasien relèverait le prix du bien x.' : 'Le bien x est en excès d’offre et le bien y en excès de demande de même valeur : un commissaire-priseur walrasien abaisserait le prix du bien x.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Utilités ' + htmlMath('$U_{A}$ = $x^{a}y^{1−a}$, $U_{B}$ = $x^{b}y^{1−b}') + ', ressources totales (12 ; 12).</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.3 : externalité négative et impôt pigouvien ---------- */
  G.externalite = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'taxe';
    cad.choix('Situation', [['marche', 'Sans intervention'], ['taxe', 'Impôt unitaire sur la production']], mode, function (x) { G.externalite(zone, Object.assign({}, p, { mode: x })); });
    var defs = [{ k: 'd', lab: 'Dommage marginal infligé aux tiers $d', min: 0, max: 30, step: 1, val: 15, f: function (x) { return fr(x, 0); } }];
    if (mode === 'taxe') defs.push({ k: 't', lab: 'Impôt par unité $t', min: 0, max: 36, step: 1, val: 9, f: function (x) { return fr(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var A = 60, bD = 0.5, c0 = 6, s = 0.25, d = v.d, t = mode === 'taxe' ? v.t : 0;
      var PD = function (q) { return A - bD * q; }, CP = function (q) { return c0 + s * q; }, CS = function (q) { return c0 + s * q + d; }, CT = function (q) { return c0 + s * q + t; };
      var Qx = function (k) { return Math.max(0, (A - c0 - k) / (bD + s)); };
      var Qm = Qx(0), Qo = Qx(d), Q = Qx(t);
      var perte = (bD + s) / 2 * (Q - Qo) * (Q - Qo), recette = t * Q, dommage = d * Q;
      var XM = 120, YM = 72;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantité $Q', ly: 'prix, coût $p', aria: 'Externalité négative : demande, coût marginal privé, coût marginal social, impôt pigouvien et perte de bien-être' });
      if (Math.abs(Q - Qo) > 1e-6) R.aire(Q > Qo ? CS : PD, Q > Qo ? PD : CS, Math.min(Q, Qo), Math.max(Q, Qo), C.s1, 0.32);
      if (t > 0) R.aire(CT, CP, 0, Q, C.pale, 0.3);
      R.courbe(PD, 0, XM, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.courbe(CP, 0, XM, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      if (d > 0) R.courbe(CS, 0, XM, { stroke: C.s1, 'stroke-width': 2.4, 'stroke-dasharray': '7 5' }, 2);
      if (t > 0) R.courbe(CT, 0, XM, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '2 4' }, 2);
      R.etiquette(XM * 0.92, PD(XM * 0.92), '$D', { dx: 4, dy: -7, taille: 14, gras: true, col: C.s2 });
      R.etiquette(XM, CP(XM), 'coût marginal privé', { anchor: 'end', dy: 16, taille: 12, col: C.s3 });
      if (d > 0) R.etiquette(XM, Math.min(YM - 2, CS(XM)), 'coût marginal social', { anchor: 'end', dy: -7, taille: 12, col: C.s1 });
      R.point(Qm, PD(Qm), C.encre, 5, Q < Qm - 1e-6);
      R.etiquette(Qm, PD(Qm), '$M', { dx: 8, dy: 16, taille: 13, gras: true });
      if (d > 0) { R.point(Qo, PD(Qo), C.s1, 6); R.etiquette(Qo, PD(Qo), '$O', { dx: -6, dy: -10, taille: 13, gras: true, col: C.s1 }); R.guide(Qo, PD(Qo), '$Q°', null, C.gris); }
      if (t > 0 && Math.abs(Q - Qo) > 0.5) { R.point(Q, PD(Q), C.encre, 5.5); R.guide(Q, PD(Q), '$Q_{t}', null, C.gris); }
      R.guide(Qm, PD(Qm), d > 0 ? null : '$Q_{m}', null, C.gris);
      cad.legende([{ nom: 'demande', col: C.s2 }, { nom: 'coût marginal privé', col: C.s3 }].concat(d > 0 ? [{ nom: 'coût marginal social', col: C.s1, tirets: true }] : []).concat(t > 0 ? [{ nom: 'coût privé augmenté de l’impôt', col: C.encre, tirets: true }, { nom: 'recettes de l’impôt', col: C.pale }] : []).concat(Math.abs(Q - Qo) > 1e-6 ? [{ nom: 'perte de bien-être', col: C.s1 }] : []));
      var tx = '<span><em>Équilibre sans intervention</em> ' + htmlMath('$Q_{m}') + ' = ' + fr(Qm, 1) + ' ; <em>optimum social</em> ' + htmlMath('$Q°') + ' = <b>' + fr(Qo, 1) + '</b>' + (mode === 'taxe' ? ' ; <em>avec l’impôt</em> ' + htmlMath('$Q_{t}') + ' = <b>' + fr(Q, 1) + '</b>' : '') + '</span>'
        + '<span><em>Perte de bien-être</em> <b>' + fr(perte, 1) + '</b> ; <em>dommage total</em> ' + fr(dommage, 0) + (t > 0 ? ' ; <em>recettes</em> ' + fr(recette, 0) : '') + '</span>';
      var reg;
      if (d === 0) reg = 'Sans externalité, le coût privé est le coût social : l’équilibre concurrentiel est efficace' + (t > 0 ? ', et l’impôt ne fait que créer une perte sèche.' : '.');
      else if (mode === 'marche') reg = 'Le marché ignore le dommage infligé aux tiers : il produit ' + fr(Qm - Qo, 1) + ' unités de trop, dont chacune coûte à la société plus qu’elle ne vaut pour ses acheteurs.';
      else if (Math.abs(t - d) < 1e-9) reg = 'L’impôt égal au dommage marginal fait payer aux producteurs le coût qu’ils infligent aux tiers : l’équilibre rejoint l’optimum et la perte disparaît. Les recettes ne mesurent pas le dommage évité ; elles peuvent être redistribuées.';
      else if (t < d) reg = 'L’impôt, inférieur au dommage marginal, ne corrige qu’une partie de l’externalité : la production reste excessive de ' + fr(Q - Qo, 1) + ' unités.';
      else reg = 'L’impôt dépasse le dommage marginal : la production devient trop faible de ' + fr(Qo - Q, 1) + ' unités, et la perte change de sens.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Demande inverse ' + htmlMath('60 − $Q$/2') + ', coût marginal privé ' + htmlMath('6 + $Q$/4') + ', dommage marginal constant.</span>');
      R.survol([{ nom: 'prix de demande', f: PD, col: C.s2 }, { nom: 'coût marginal privé', f: CP, col: C.s3 }].concat(d > 0 ? [{ nom: 'coût marginal social', f: CS, col: C.s1 }] : []), { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.3 : sélection adverse en assurance (cadre d'Einav et Finkelstein) ---------- */
  G.selectionAssurance = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'marche';
    cad.choix('Organisation', [['marche', 'Marché concurrentiel, contrat unique'], ['obligation', 'Assurance obligatoire']], mode, function (x) { G.selectionAssurance(zone, Object.assign({}, p, { mode: x })); });
    var eur = function (x) { return fr(x, 0) + ' €'; };
    var v = cad.curseurs([
      { k: 'cb', lab: 'Coût espéré du plus mauvais risque $c̄ (€)', min: 1000, max: 4000, step: 100, val: 2000, f: function (x) { return fr(x, 0); } },
      { k: 'm', lab: 'Prime de risque $m (€)', min: 0, max: 1500, step: 25, val: 400, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var cb = v.cb, m = v.m;
      var D = function (s) { return cb * (1 - s) + m; }, CM = function (s) { return cb * (1 - s); }, AC = function (s) { return cb * (1 - s / 2); };
      var se = Math.min(1, 2 * m / cb), pe = se < 1 ? cb - m : cb / 2;
      var YM = Math.ceil((cb + m) * 1.08 / 500) * 500;
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: 0, y1: YM, H: p.H || 420, xt: [0, 0.2, 0.4, 0.6, 0.8, 1], fx: function (x) { return fr(100 * x, 0) + ' %'; }, fy: function (y) { return fr(y, 0); }, lx: 'part de la population assurée', ly: 'euros par an', aria: 'Sélection adverse en assurance : demande, coût marginal et coût moyen des assurés, équilibre concurrentiel et perte de bien-être' });
      var perte = mode === 'marche' ? m * (1 - se) : 0;
      if (mode === 'marche' && se < 1) R.aire(D, CM, se, 1, C.s1, 0.3);
      if (mode === 'obligation') { var sf = Math.max(0, Math.min(1, (cb / 2 + m) / cb)); if (sf < 1) R.aire(function () { return cb / 2; }, D, sf, 1, C.pale, 0.45); }
      R.courbe(D, 0, 1, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.courbe(CM, 0, 1, { stroke: C.s3, 'stroke-width': 2.4 }, 2);
      R.courbe(AC, 0, 1, { stroke: C.encre, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }, 2);
      R.etiquette(0.02, D(0.02), 'demande', { dx: 4, dy: -7, taille: 12, col: C.s2 });
      R.etiquette(0.98, CM(0.98), 'coût marginal', { anchor: 'end', dy: -8, taille: 12, col: C.s3 });
      R.etiquette(0.98, AC(0.98), 'coût moyen', { anchor: 'end', dy: -8, taille: 12, col: C.encre });
      if (mode === 'marche') { R.point(se, pe, C.s1, 6.5); R.guide(se, pe, se < 1 ? '$s^{*}' : null, '$p^{*}', C.gris); R.point(1, CM(1) + m, C.s2, 5, true); }
      else { R.segment(0, cb / 2, 1, cb / 2, { stroke: C.s1, 'stroke-width': 2 }); R.etiquette(0.03, cb / 2, 'prime obligatoire ' + eur(cb / 2), { dy: -7, taille: 12, col: C.s1 }); R.point(1, cb / 2, C.s1, 6); }
      cad.legende([{ nom: 'disposition à payer', col: C.s2 }, { nom: 'coût marginal', col: C.s3 }, { nom: 'coût moyen des assurés', col: C.encre, tirets: true }].concat(perte > 0 ? [{ nom: 'perte de bien-être', col: C.s1 }] : []).concat(mode === 'obligation' && m < cb / 2 ? [{ nom: 'contribution nette des bons risques', col: C.pale }] : []));
      var tx, reg;
      if (mode === 'marche') {
        tx = '<span><em>Prime d’équilibre</em> ' + htmlMath('$p^{*}') + ' = <b>' + eur(pe) + '</b> ; <em>part assurée</em> ' + htmlMath('$s^{*}') + ' = <b>' + fr(100 * se, 0) + ' %</b></span><span><em>Perte de bien-être par personne</em> <b>' + eur(perte) + '</b> par an, soit ' + fr(perte, 0) + ' millions d’euros pour un million de personnes</span>';
        reg = se < 1 ? 'Au prix unique, seuls s’assurent ceux dont le coût espéré dépasse ' + eur(cb - 2 * m) + ' : la prime reflète leur coût moyen élevé et fait fuir les autres, alors que chacun valorise l’assurance ' + eur(m) + ' de plus qu’elle ne coûte. La prime d’équilibre est au croisement de la demande et du coût moyen, et non du coût marginal.'
          : 'La prime de risque est assez élevée (au moins la moitié de ' + htmlMath('$c̄') + ') pour que même les meilleurs risques acceptent de payer le coût moyen : toute la population s’assure et la sélection adverse ne détruit aucun surplus.';
      } else {
        var part = Math.max(0, 0.5 - m / cb);
        tx = '<span><em>Prime unique</em> <b>' + eur(cb / 2) + '</b> ; <em>part assurée</em> <b>100 %</b> ; <em>perte de bien-être</em> <b>0</b></span><span><em>Assurés qui ne se seraient pas couverts à ce prix</em> <b>' + fr(100 * part, 0) + ' %</b></span>';
        reg = part > 0 ? 'L’obligation assure toute la population au coût moyen : le surplus est maximal, mais les ' + fr(100 * part, 0) + ' % de meilleurs risques paient plus que ce que l’assurance vaut pour eux, ce qui finance la couverture des mauvais risques : l’efficacité s’obtient par une redistribution.'
          : 'Ici, tous s’assureraient déjà volontairement à ce prix : l’obligation ne change rien.';
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Coûts espérés répartis uniformément entre 0 et ' + eur(cb) + ', disposition à payer égale au coût espéré augmenté de ' + eur(m) + '.</span>');
      R.survol([{ nom: 'disposition à payer', f: D, col: C.s2 }, { nom: 'coût marginal', f: CM, col: C.s3 }, { nom: 'coût moyen', f: AC, col: C.encre }], { fx: function (x) { return 'part assurée ' + fr(100 * x, 0) + ' %'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.3 : taux marginal supérieur et recette (formule de Saez) ---------- */
  G.saez = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'recette';
    cad.choix('Représentation', [['recette', 'Recette selon le taux'], ['effets', 'Effet mécanique et effet de comportement']], mode, function (x) { G.saez(zone, Object.assign({}, p, { mode: x })); });
    var v = cad.curseurs([
      { k: 'e', lab: 'Élasticité du revenu imposable $e', min: 0.05, max: 1.5, step: 0.05, val: 0.25, f: function (x) { return fr(x, 2); } },
      { k: 'a', lab: 'Paramètre de Pareto $a', min: 1.2, max: 3.5, step: 0.05, val: 2, f: function (x) { return fr(x, 2); } },
      { k: 'tau', lab: 'Taux marginal supérieur examiné (%)', min: 0, max: 95, step: 1, val: 45, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var e = v.e, a = v.a, zb = 200, K = zb / (a - 1);           // seuil 200 k€, z_m − z̄ = z̄/(a − 1)
      var ts = 1 / (1 + a * e), t0 = v.tau / 100;
      var Rf = function (x) { var t = x / 100; return t >= 0.999 ? null : K * (t + a * e * (t + Math.log(1 - t))); };
      var Mf = function () { return 10 * K; }, Bf = function (x) { var t = x / 100; return t >= 0.999 ? null : 10 * K * a * e * t / (1 - t); };
      var R, rmax = Rf(100 * ts);
      if (mode === 'recette') {
        var y1 = Math.max(10, rmax * 1.25), y0 = -0.45 * y1;
        R = Repere(cad.hote, { x0: 0, x1: 100, y0: y0, y1: y1, H: p.H || 420, fx: function (x) { return fr(x, 0) + ' %'; }, lx: 'taux marginal supérieur', ly: 'recette par contribuable concerné (k€)', aria: 'Recette prélevée sur les hauts revenus en fonction du taux marginal supérieur : courbe de Laffer et taux de Saez' });
        R.courbe(Rf, 0, 99.5, { stroke: C.s2, 'stroke-width': 2.6 }, 400);
        R.point(100 * ts, rmax, C.s1, 7); R.guide(100 * ts, rmax, '$τ^{*}', null, C.gris);
        R.etiquette(100 * ts, rmax, 'taux de Saez', { anchor: 'middle', dy: -12, taille: 12, col: C.s1 });
        var r0 = Rf(v.tau); R.point(v.tau, Math.max(y0, r0), C.encre, 5.5, true);
        cad.legende([{ nom: 'recette, en écart au taux nul', col: C.s2 }, { nom: 'taux maximisant la recette', col: C.s1 }]);
      } else {
        var y1b = 10 * K * 2.4;
        R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: y1b, H: p.H || 420, fx: function (x) { return fr(x, 0) + ' %'; }, lx: 'taux marginal supérieur', ly: 'euros par contribuable, pour un point de taux', aria: 'Effet mécanique et effet de comportement d’une hausse du taux marginal supérieur' });
        R.aire(Mf, function (x) { var b = Bf(x); return b === null ? Mf() : Math.min(Mf(), b); }, 0, 100 * ts, C.s3, 0.18);
        R.aire(function (x) { var b = Bf(x); return b === null ? y1b * 3 : b; }, Mf, 100 * ts, 99.5, C.s1, 0.18);
        R.courbe(Mf, 0, 100, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
        R.courbe(Bf, 0, 99.5, { stroke: C.s1, 'stroke-width': 2.6 }, 400);
        R.point(100 * ts, Mf(), C.encre, 6.5); R.guide(100 * ts, Mf(), '$τ^{*}', null, C.gris);
        R.etiquette(2, Mf(), 'effet mécanique', { dy: -8, taille: 12, col: C.s3 });
        R.point(v.tau, Bf(v.tau) === null ? y1b : Math.min(Bf(v.tau), y1b), C.encre, 5, true);
        cad.legende([{ nom: 'effet mécanique (gain)', col: C.s3 }, { nom: 'effet de comportement (perte)', col: C.s1 }]);
      }
      var gain = Mf(), perteC = Bf(v.tau);
      var tx = '<span><em>Taux de Saez</em> ' + htmlMath('$τ^{*}') + ' = ' + htmlMath('1 / (1 + $ae$)') + ' = <b>' + fr(100 * ts, 1) + ' %</b> ; <em>recette maximale</em> ' + fr(rmax, 1) + ' k€ par contribuable</span>'
        + '<span>Au taux de ' + fr(v.tau, 0) + ' %, un point de plus rapporte ' + fr(gain, 0) + ' € par effet mécanique et en coûte ' + fr(perteC, 0) + ' € par effet de comportement</span>';
      var reg = t0 < ts - 0.005 ? 'Au taux examiné, l’effet mécanique l’emporte : relever le taux accroît la recette. Un État qui accorde un poids nul au bien-être marginal des plus aisés devrait le relever jusqu’à ' + fr(100 * ts, 1) + ' %.'
        : (t0 > ts + 0.005 ? 'Au taux examiné, l’effet de comportement l’emporte : le taux est du mauvais côté de la courbe de Laffer, et l’abaisser accroîtrait la recette.' : 'Le taux examiné est proche du taux de Saez : les deux effets se compensent.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Approximation locale à élasticité et paramètre de Pareto constants, seuil de la tranche supérieure fixé à 200 000 € ; plus la queue de distribution est épaisse (' + htmlMath('$a') + ' faible), plus le taux optimal est élevé.</span>');
      R.survol(mode === 'recette' ? [{ nom: 'recette', f: Rf, col: C.s2 }] : [{ nom: 'effet mécanique', f: Mf, col: C.s3 }, { nom: 'effet de comportement', f: Bf, col: C.s1 }], { fx: function (x) { return 'taux ' + fr(x, 0) + ' %'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.4 : meilleures réponses en stratégies mixtes d'un jeu 2 × 2 ---------- */
  G.meilleuresReponses = function (zone, p) {
    var cad = Cadre(zone), jeu = p.jeu || 'poule';
    cad.choix('Jeu', [['prisonnier', 'Dilemme du prisonnier'], ['coordination', 'Choix technologique (coordination)'], ['poule', 'Lobbying (poule mouillée)'], ['pileface', 'Pile ou face']], jeu, function (x) { G.meilleuresReponses(zone, Object.assign({}, p, { jeu: x })); });
    var D = {
      prisonnier: { k: 'T', lab: 'Gain de la tentation $T', min: 3.5, max: 8, step: 0.5, val: 5, l1: ['Coopérer', 'Dénoncer'], l2: ['Coopérer', 'Dénoncer'], m: function (x) { return [[[3, 3], [0, x]], [[x, 0], [1, 1]]]; } },
      coordination: { k: 'a', lab: 'Gain si les deux adoptent A : $a', min: 1, max: 5, step: 0.25, val: 2, l1: ['A', 'B'], l2: ['A', 'B'], m: function (x) { return [[[x, x], [0, 0]], [[0, 0], [1, 1]]]; } },
      poule: { k: 'c', lab: 'Perte si les deux font pression : $c', min: 0.5, max: 20, step: 0.5, val: 5, l1: ['Influencer', 'Renoncer'], l2: ['Influencer', 'Renoncer'], m: function (x) { return [[[-x, -x], [15, 0]], [[0, 15], [10, 10]]]; } },
      pileface: { k: 'k', lab: 'Gain du joueur 1 si les deux jouent pile : $k', min: 0.5, max: 6, step: 0.25, val: 1, l1: ['Pile', 'Face'], l2: ['Pile', 'Face'], m: function (x) { return [[[x, -x], [-1, 1]], [[-1, 1], [1, -1]]]; } }
    }[jeu];
    var v = cad.curseurs([{ k: D.k, lab: D.lab, min: D.min, max: D.max, step: D.step, val: D.val, f: function (x) { return fr(x, 2); } }], dessiner);
    function dessiner() {
      cad.vider();
      var M = D.m(v[D.k]);                                   // M[ligne][colonne] = [gain 1, gain 2]
      var a = function (i, j) { return M[i][j][0]; }, b = function (i, j) { return M[i][j][1]; };
      var d1 = function (q) { return q * (a(0, 0) - a(1, 0)) + (1 - q) * (a(0, 1) - a(1, 1)); };   // avantage de la ligne 1
      var d2 = function (pp) { return pp * (b(0, 0) - b(0, 1)) + (1 - pp) * (b(1, 0) - b(1, 1)); }; // avantage de la colonne 1
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: 0, y1: 1, H: p.H || 400, xt: [0, 0.25, 0.5, 0.75, 1], yt: [0, 0.25, 0.5, 0.75, 1], fx: function (x) { return fr(x, 2); }, fy: function (y) { return fr(y, 2); },
        lx: 'probabilité $p que le joueur 1 joue « ' + D.l1[0] + ' »', ly: 'probabilité $q que le joueur 2 joue « ' + D.l2[0] + ' »', aria: 'Correspondances de meilleure réponse en stratégies mixtes et équilibres de Nash' });
      var seuil = function (f) { var f0 = f(0), f1 = f(1); if (f0 === f1) return null; var s = f0 / (f0 - f1); return (s > 0 && s < 1) ? s : null; };
      var qs = seuil(d1), ps = seuil(d2);
      var pts1 = qs === null ? [[d1(0.5) > 0 ? 1 : 0, 0], [d1(0.5) > 0 ? 1 : 0, 1]] : [[d1(0) > 0 ? 1 : 0, 0], [d1(0) > 0 ? 1 : 0, qs], [d1(1) > 0 ? 1 : 0, qs], [d1(1) > 0 ? 1 : 0, 1]];
      var pts2 = ps === null ? [[0, d2(0.5) > 0 ? 1 : 0], [1, d2(0.5) > 0 ? 1 : 0]] : [[0, d2(0) > 0 ? 1 : 0], [ps, d2(0) > 0 ? 1 : 0], [ps, d2(1) > 0 ? 1 : 0], [1, d2(1) > 0 ? 1 : 0]];
      R.chemin(pts1, { stroke: C.s2, 'stroke-width': 4, 'stroke-opacity': 0.85 });
      R.chemin(pts2, { stroke: C.s3, 'stroke-width': 4, 'stroke-opacity': 0.85, 'stroke-dasharray': '9 5' });
      var eqs = [];
      [[1, 1, 0, 0], [1, 0, 0, 1], [0, 1, 1, 0], [0, 0, 1, 1]].forEach(function (c) {
        var pp = c[0], q = c[1], i = c[2], j = c[3];
        var ok1 = a(i, j) >= a(1 - i, j), ok2 = b(i, j) >= b(i, 1 - j);
        if (ok1 && ok2) eqs.push({ p: pp, q: q, g: M[i][j], nom: '(' + D.l1[i] + ', ' + D.l2[j] + ')' });
      });
      if (qs !== null && ps !== null) {
        var g1 = qs * a(0, 0) + (1 - qs) * a(0, 1), g2 = ps * b(0, 0) + (1 - ps) * b(1, 0);
        eqs.push({ p: ps, q: qs, g: [g1, g2], nom: 'mixte' });
      }
      eqs.forEach(function (e) { R.point(e.p, e.q, C.s1, 7); });
      cad.legende([{ nom: 'meilleure réponse du joueur 1', col: C.s2 }, { nom: 'meilleure réponse du joueur 2', col: C.s3, tirets: true }, { nom: 'équilibres de Nash', col: C.s1 }]);
      var mat = '<span><em>Gains</em> ' + [0, 1].map(function (i) { return [0, 1].map(function (j) { return D.l1[i] + '/' + D.l2[j] + ' (' + fr(a(i, j), 2) + ' ; ' + fr(b(i, j), 2) + ')'; }).join(', '); }).join(' ; ') + '</span>';
      var lst = '<span><em>Équilibres de Nash</em> ' + eqs.map(function (e) { return e.nom === 'mixte' ? 'mixte : ' + htmlMath('$p') + ' = <b>' + fr(e.p, 3) + '</b>, ' + htmlMath('$q') + ' = <b>' + fr(e.q, 3) + '</b>, gains espérés (' + fr(e.g[0], 2) + ' ; ' + fr(e.g[1], 2) + ')' : '<b>' + e.nom + '</b>'; }).join(' ; ') + '</span>';
      var reg = { prisonnier: 'Dénoncer est strictement dominant pour chacun : l’unique équilibre est la défection mutuelle, moins favorable aux deux que la coopération.', coordination: 'Deux équilibres en stratégies pures, dont l’un est dominé au sens de Pareto, et un équilibre mixte dans lequel chacun hésite : la coordination exige une convention ou un point focal.', poule: 'Deux équilibres asymétriques et un équilibre mixte : plus la perte en cas de pression simultanée est forte, moins chaque entreprise fait pression.', pileface: 'Aucun équilibre en stratégies pures : à l’équilibre mixte, chaque joueur choisit la probabilité qui rend l’autre indifférent, et non celle qui lui est favorable.' }[jeu];
      cad.cotes(mat + lst + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.4 : le jeu d'entrée sous forme d'arbre et l'engagement ---------- */
  G.jeuEntree = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'sans';
    cad.choix('Engagement préalable du monopoleur', [['sans', 'Sans engagement'], ['avec', 'Capacité installée à l’avance']], mode, function (x) { G.jeuEntree(zone, Object.assign({}, p, { mode: x })); });
    var defs = [
      { k: 'M', lab: 'Profit du monopole sans entrée $M', min: 6, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0); } },
      { k: 'AI', lab: 'Profit du monopoleur s’il accommode $A_{I}', min: 1, max: 9, step: 1, val: 4, f: function (x) { return fr(x, 0); } },
      { k: 'FI', lab: 'Profit du monopoleur s’il combat $F_{I}', min: -6, max: 3, step: 1, val: -1, f: function (x) { return fr(x, 0); } }
    ];
    if (mode === 'avec') defs.push({ k: 'k', lab: 'Coût de la capacité si elle ne sert pas à combattre $k', min: 0, max: 10, step: 1, val: 3, f: function (x) { return fr(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var AE = 3, FE = -2, k = mode === 'avec' ? v.k : 0;
      var M = Math.max(v.M, v.AI + 1), AI = v.AI - k, FI = v.FI;
      var combat = FI > AI, entre = combat ? FE > 0 : AE > 0;
      var W = 640, H = 330, NS = 'http://www.w3.org/2000/svg';
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': 'Arbre du jeu d’entrée et induction à rebours', 'font-family': SANS });
      svg.style.display = 'block'; cad.hote.appendChild(svg);
      var ligne = function (x1, y1, x2, y2, actif) { el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: actif ? C.s1 : C.pale, 'stroke-width': actif ? 4 : 2 }, svg); };
      var noeud = function (x, y, t) { el('circle', { cx: x, cy: y, r: 22, fill: '#EFE6DA', stroke: C.encre, 'stroke-width': 1.5 }, svg); var e = el('text', { x: x, y: y + 5, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: C.encre }, svg); e.textContent = t; };
      var txt = function (x, y, t, o) { o = o || {}; var e = el('text', { x: x, y: y, 'text-anchor': o.a || 'middle', 'font-size': o.s || 13, fill: o.c || C.encre, 'font-weight': o.b ? 700 : 400 }, svg); e.textContent = t; };
      var X0 = 320, Y0 = 50, XI = 470, YI = 165;
      ligne(X0, Y0, 160, 165, !entre); ligne(X0, Y0, XI, YI, entre);
      ligne(XI, YI, 380, 285, entre && !combat); ligne(XI, YI, 560, 285, entre && combat);
      noeud(X0, Y0, 'E'); noeud(XI, YI, 'I');
      txt(225, 100, 'Rester dehors', { a: 'end', c: C.gris }); txt(410, 100, 'Entrer', { a: 'start', c: C.gris });
      txt(410, 232, 'Accommoder', { a: 'end', c: C.gris }); txt(530, 232, 'Combattre', { a: 'start', c: C.gris });
      var gain = function (x, y, ge, gi, actif) { txt(x, y, '(' + fr(ge, 0) + ' ; ' + fr(gi, 0) + ')', { b: actif, c: actif ? C.s1 : C.encre, s: 14 }); };
      gain(160, 192, 0, M, !entre); gain(380, 312, AE, AI, entre && !combat); gain(560, 312, FE, FI, entre && combat);
      txt(12, 22, 'Gains : (entrant ; monopoleur)', { a: 'start', c: C.gris, s: 12 });
      var tx = '<span><em>Au nœud du monopoleur</em> accommoder rapporte ' + fr(AI, 0) + (k ? ' (' + fr(v.AI, 0) + ' − ' + fr(k, 0) + ')' : '') + ', combattre ' + fr(FI, 0) + ' : il <b>' + (combat ? 'combat' : 'accommode') + '</b></span>'
        + '<span><em>L’entrant</em> anticipe ce choix et <b>' + (entre ? 'entre' : 'reste dehors') + '</b> ; gains d’équilibre (' + fr(entre ? (combat ? FE : AE) : 0, 0) + ' ; ' + fr(entre ? (combat ? FI : AI) : M, 0) + ')</span>';
      var reg = mode === 'sans' ? (combat ? 'Le combat rapporte ici plus que l’accommodement au monopoleur : la menace est crédible et l’entrée est dissuadée.' : 'La menace de guerre des prix n’est pas crédible : une fois l’entrée réalisée, le monopoleur préfère accommoder. Le profil où l’entrant reste dehors face à une menace de combat est un équilibre de Nash, mais il n’est pas parfait en sous-jeux.')
        : (combat ? 'La capacité installée à l’avance rend l’accommodement coûteux (k > A_I − F_I) : la menace devient crédible, l’entrant reste dehors et le monopoleur garde le profit M sans supporter le coût de la capacité.' : 'Le coût de la capacité est trop faible pour rendre le combat préférable : l’engagement ne change rien, l’entrant entre et le monopoleur accommode en supportant ce coût.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Gains de l’entrant : 3 s’il est accommodé, −2 s’il est combattu.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.4 : soutenabilité de la collusion dans un oligopole répété ---------- */
  G.collusion = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'cournot';
    cad.choix('Concurrence', [['cournot', 'En quantités (Cournot)'], ['bertrand', 'En prix (Bertrand)']], mode, function (x) { G.collusion(zone, Object.assign({}, p, { mode: x })); });
    var v = cad.curseurs([
      { k: 'n', lab: 'Nombre d’entreprises $n', min: 2, max: 12, step: 1, val: 3, f: function (x) { return fr(x, 0); } },
      { k: 'd', lab: 'Facteur d’actualisation $δ', min: 0.3, max: 0.99, step: 0.01, val: 0.6, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var sC = function (n) { return (n + 1) * (n + 1) / (n * n + 6 * n + 1); }, sB = function (n) { return 1 - 1 / n; };
      var s = mode === 'cournot' ? sC : sB, n = v.n, d = v.d, seuil = s(n);
      var R = Repere(cad.hote, { x0: 1.5, x1: 12.5, y0: 0.3, y1: 1, H: p.H || 380, xt: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], yt: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], fy: function (y) { return fr(y, 1); }, lx: 'nombre d’entreprises $n', ly: 'facteur d’actualisation $δ', aria: 'Seuil du facteur d’actualisation au-delà duquel la collusion est soutenable' });
      R.aire(function () { return 1; }, function (x) { return s(Math.round(x)); }, 1.5, 12.5, C.s2, 0.08);
      var ptsC = [], ptsB = [];
      for (var m = 2; m <= 12; m++) { ptsC.push([m, sC(m)]); ptsB.push([m, sB(m)]); }
      R.chemin(ptsC, { stroke: C.s1, 'stroke-width': mode === 'cournot' ? 3 : 1.6, 'stroke-opacity': mode === 'cournot' ? 1 : 0.5 });
      R.chemin(ptsB, { stroke: C.s3, 'stroke-width': mode === 'bertrand' ? 3 : 1.6, 'stroke-opacity': mode === 'bertrand' ? 1 : 0.5, 'stroke-dasharray': '7 5' });
      ptsC.forEach(function (q) { R.point(q[0], q[1], C.s1, mode === 'cournot' ? 4.5 : 3); });
      ptsB.forEach(function (q) { R.point(q[0], q[1], C.s3, mode === 'bertrand' ? 4.5 : 3); });
      var ok = d >= seuil;
      R.point(n, d, ok ? C.s2 : C.encre, 8, !ok);
      R.etiquette(n, d, ok ? 'collusion soutenable' : 'collusion instable', { dx: 10, dy: -8, taille: 12, col: ok ? C.s2 : C.encre });
      cad.legende([{ nom: 'seuil en Cournot', col: C.s1 }, { nom: 'seuil en Bertrand', col: C.s3, tirets: true }, { nom: 'situation choisie', col: C.s2 }]);
      var A = 100, pc, pd, pn;
      if (mode === 'cournot') { pc = A * A / (4 * n); pd = (n + 1) * (n + 1) * A * A / (16 * n * n); pn = A * A / ((n + 1) * (n + 1)); }
      else { pc = A * A / (4 * n); pd = A * A / 4; pn = 0; }
      var vc = pc / (1 - d), vd = pd + d * pn / (1 - d);
      var tx = '<span><em>Profit par période</em> en collusion <b>' + fr(pc, 1) + '</b>, en déviation <b>' + fr(pd, 1) + '</b>, en punition <b>' + fr(pn, 1) + '</b> (demande ' + htmlMath('100 − $Q') + ', coût nul)</span>'
        + '<span><em>Valeur actualisée</em> de la collusion ' + fr(vc, 0) + ', de la déviation ' + fr(vd, 0) + ' ; <em>seuil</em> ' + htmlMath('$δ^{*}') + ' = <b>' + fr(seuil, 3) + '</b></span>';
      var reg = ok ? 'Le facteur d’actualisation dépasse le seuil : le gain immédiat de la déviation est inférieur à la perte actualisée des profits de collusion, et le cartel tient sans accord écrit.' : 'Le facteur d’actualisation est inférieur au seuil : chaque entreprise gagne à tricher, et la collusion ne peut pas être soutenue par la seule menace de représailles.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Le seuil croît avec le nombre d’entreprises : la concentration facilite la collusion tacite.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.4 : équilibre du monopole, perte sèche, indice de Lerner et impôt unitaire ---------- */
  G.monopole = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'monopole';
    cad.choix('Situation', [['monopole', 'Monopole et concurrence'], ['taxe', 'Impôt unitaire sur le monopole']], mode, function (x) { G.monopole(zone, Object.assign({}, p, { mode: x })); });
    var defs = [
      { k: 'c', lab: 'Coût marginal à l’origine $c', min: 0, max: 60, step: 1, val: 20, f: function (x) { return fr(x, 0); } },
      { k: 's', lab: 'Pente du coût marginal $s', min: 0, max: 1, step: 0.05, val: 0, f: function (x) { return fr(x, 2); } }
    ];
    if (mode === 'taxe') defs.push({ k: 't', lab: 'Impôt par unité $t', min: 0, max: 40, step: 1, val: 20, f: function (x) { return fr(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var a = 100, b = 1, c = v.c, s = v.s, t = mode === 'taxe' ? v.t : 0;
      var PD = function (q) { return a - b * q; }, RM = function (q) { return a - 2 * b * q; };
      var CM = function (q) { return c + s * q; }, CMt = function (q) { return c + t + s * q; };
      var qm = function (k) { return Math.max(0, (a - k) / (2 * b + s)); }, qc = (a - c) / (b + s);
      var q0 = qm(c), qt = qm(c + t), Q = mode === 'taxe' ? qt : q0, P = PD(Q);
      var perte = (b + s) / 2 * (qc - Q) * (qc - Q);
      var lerner = P > 0 ? (P - CM(Q)) / P : 0, invEl = Q > 0 ? b * Q / P : 0;
      var profit = (P - c - t) * Q - s * Q * Q / 2, recette = t * Q, sc = b * Q * Q / 2;
      var XM = 100, YM = 105;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantité $q', ly: 'prix, coût $p', aria: 'Monopole : demande, recette marginale, coût marginal, équilibre du monopole, équilibre concurrentiel et perte sèche' });
      if (qc > Q + 1e-6) R.aire(PD, CM, Q, qc, C.s1, 0.32);
      if (Q > 0) R.aire(function () { return P; }, mode === 'taxe' ? CMt : CM, 0, Q, C.pale, 0.35);
      if (t > 0 && Q > 0) R.aire(CMt, CM, 0, Q, C.s3, 0.14);
      R.courbe(PD, 0, XM, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.courbe(RM, 0, a / (2 * b), { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, 2);
      R.courbe(CM, 0, Math.min(XM, (YM - c) / Math.max(s, 1e-9)), { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      if (t > 0) R.courbe(CMt, 0, Math.min(XM, (YM - c - t) / Math.max(s, 1e-9)), { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '2 4' }, 2);
      R.etiquette(XM * 0.9, PD(XM * 0.9), '$D', { dx: 6, dy: -6, taille: 14, gras: true, col: C.s2 });
      R.etiquette(a / (2 * b) * 0.92, RM(a / (2 * b) * 0.92), '$Rm', { dx: 6, dy: -4, taille: 13, gras: true, col: C.s2 });
      R.etiquette(Math.min(XM, 96), CM(Math.min(XM, 96)), '$Cm', { anchor: 'end', dy: -8, taille: 13, gras: true, col: C.s3 });
      R.point(qc, PD(qc), C.encre, 5, true);
      R.etiquette(qc, PD(qc), '$C', { dx: 8, dy: -6, taille: 13, gras: true });
      if (mode === 'taxe' && t > 0) { R.point(q0, PD(q0), C.gris, 5, true); R.etiquette(q0, PD(q0), '$M_{0}', { dx: 8, dy: -6, taille: 12, col: C.gris }); }
      R.point(Q, P, C.s1, 6.5);
      R.etiquette(Q, P, mode === 'taxe' && t > 0 ? '$M_{t}' : '$M', { dx: 8, dy: -8, taille: 13, gras: true, col: C.s1 });
      R.guide(Q, P, mode === 'taxe' && t > 0 ? '$q_{t}' : '$q^{m}', mode === 'taxe' && t > 0 ? '$p_{t}' : '$p^{m}', C.gris);
      R.guide(Q, RM(Q) > 0 ? RM(Q) : 0, null, null, C.gris);
      cad.legende([{ nom: 'demande', col: C.s2 }, { nom: 'recette marginale', col: C.s2, tirets: true }, { nom: 'coût marginal', col: C.s3 }]
        .concat(t > 0 ? [{ nom: 'coût marginal augmenté de l’impôt', col: C.encre, tirets: true }, { nom: 'recettes de l’impôt', col: C.s3 }] : [])
        .concat([{ nom: 'profit (hors coûts fixes)', col: C.pale }, { nom: 'perte sèche', col: C.s1 }]));
      var tx = '<span><em>Monopole</em> ' + htmlMath('$q^{m}') + ' = <b>' + fr(Q, 1) + '</b>, ' + htmlMath('$p^{m}') + ' = <b>' + fr(P, 1) + '</b> ; <em>concurrence</em> ' + htmlMath('$q^{c}') + ' = ' + fr(qc, 1) + ', ' + htmlMath('$p^{c}') + ' = ' + fr(PD(qc), 1) + '</span>'
        + '<span><em>Indice de Lerner</em> <b>' + fr(100 * lerner, 1) + ' %</b>' + (t > 0 ? ' (sur le coût hors impôt)' : ' = ' + htmlMath('1/|ε|') + ' = ' + fr(100 * invEl, 1) + ' %') + ' ; <em>perte sèche</em> <b>' + fr(perte, 1) + '</b> ; <em>profit</em> ' + fr(profit, 0) + ' ; <em>surplus des consommateurs</em> ' + fr(sc, 0) + (t > 0 ? ' ; <em>recettes</em> ' + fr(recette, 0) : '') + '</span>';
      var reg;
      if (mode === 'monopole') reg = 'Le monopoleur égalise recette marginale et coût marginal : il vend ' + fr(qc - Q, 1) + ' unités de moins qu’en concurrence, à un prix supérieur de ' + fr(P - PD(qc), 1) + '. Les unités non produites valent pour les acheteurs plus que leur coût : leur valeur perdue est la perte sèche. L’élasticité de la demande au point M est ' + fr(1 / Math.max(invEl, 1e-9), 2) + ' en valeur absolue : le monopoleur produit toujours dans la partie élastique.';
      else if (t === 0) reg = 'Sans impôt, l’équilibre est celui du monopole. Faites varier l’impôt pour mesurer sa répercussion sur le prix.';
      else reg = 'L’impôt relève le coût marginal de ' + fr(t, 0) + ' : le prix passe de ' + fr(PD(q0), 1) + ' à ' + fr(P, 1) + ', soit une répercussion de ' + fr(100 * (P - PD(q0)) / t, 0) + ' % de l’impôt' + (s === 0 ? ', la moitié avec une demande linéaire et un coût marginal constant' : ', moins de la moitié lorsque le coût marginal est croissant') + '. L’impôt aggrave la perte sèche du monopole, car il réduit encore une production déjà trop faible.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Demande inverse ' + htmlMath('100 − $q$') + ', coût marginal ' + htmlMath('$c$ + $s$$q$') + '.</span>');
      R.survol([{ nom: 'prix de demande', f: PD, col: C.s2 }, { nom: 'recette marginale', f: RM, col: C.s2 }, { nom: 'coût marginal', f: CM, col: C.s3 }], { fx: function (x) { return htmlMath('$q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- règle de Hotelling et paradoxe vert (5.4.1.2) ---------- */
  G.hotelling = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'extraction';
    cad.choix('Afficher', [['extraction', 'Extraction au cours du temps'], ['prix', 'Prix payé par les acheteurs']], mode, function (x) { G.hotelling(zone, Object.assign({}, p, { mode: x })); });
    var v = cad.curseurs([
      { k: 'r', lab: 'Taux d’intérêt $r', min: 0.01, max: 0.08, step: 0.005, val: 0.03, f: function (x) { return fr(100 * x, 1) + ' %'; } },
      { k: 'S', lab: 'Stock initial $S_{0}', min: 600, max: 3000, step: 50, val: 1500, f: function (x) { return fr(x, 0); } },
      { k: 't0', lab: 'Taxe carbone initiale', min: 0, max: 30, step: 1, val: 5, f: function (x) { return fr(x, 0); } },
      { k: 'th', lab: 'Croissance annuelle de la taxe $θ', min: 0, max: 0.15, step: 0.005, val: 0.08, f: function (x) { return fr(100 * x, 1) + ' %'; } }
    ], dessiner);
    var a = 100, b = 1, c = 10, dt = 0.05;
    function sentier(r, S, t0, th) {
      // rente λ e^{rt} ; q = (a − c − τ(t) − λ e^{rt}) / b tant que q > 0 ; λ tel que l'extraction cumulée égale S
      function cumul(l) {
        var t = 0, cum = 0, q;
        while (t < 400) { q = (a - c - t0 * Math.exp(th * t) - l * Math.exp(r * t)) / b; if (q <= 0) break; cum += q * dt; t += dt; }
        return { cum: cum, T: t };
      }
      var lo = 1e-6, hi = a - c - t0, k, m;
      if (hi <= 0) return null;
      for (k = 0; k < 80; k++) { m = (lo + hi) / 2; if (cumul(m).cum > S) lo = m; else hi = m; }
      var l = (lo + hi) / 2, T = cumul(l).T;
      return {
        l: l, T: T,
        q: function (t) { if (t > T) return 0; return Math.max(0, (a - c - t0 * Math.exp(th * t) - l * Math.exp(r * t)) / b); },
        p: function (t) { if (t > T) return null; return c + t0 * Math.exp(th * t) + l * Math.exp(r * t); },
        avant: function (h) { var s = 0, t; for (t = 0; t < Math.min(h, T); t += dt) s += Math.max(0, (a - c - t0 * Math.exp(th * t) - l * Math.exp(r * t)) / b) * dt; return s; }
      };
    }
    function dessiner() {
      cad.vider();
      var sans = sentier(v.r, v.S, 0, 0), avec = sentier(v.r, v.S, v.t0, v.th);
      if (!sans || !avec) { cad.cotes('<span>Taxe initiale trop élevée : aucune extraction n’est rentable.</span>'); return; }
      var TM = Math.min(220, Math.max(sans.T, avec.T) * 1.08), H = 10;
      var R;
      if (mode === 'extraction') {
        R = Repere(cad.hote, { x0: 0, x1: TM, y0: 0, y1: 100, H: p.H || 400, lx: 'années $t', ly: 'extraction annuelle $q', aria: 'Sentiers d’extraction d’une ressource épuisable avec et sans taxe carbone croissante' });
        R.aire(function (t) { return t <= H ? avec.q(t) : 0; }, function () { return 0; }, 0, Math.min(H, avec.T), C.s1, 0.16);
        R.courbe(sans.q, 0, TM, { stroke: C.s2, 'stroke-width': 2.6 }, 400);
        R.courbe(avec.q, 0, TM, { stroke: C.s1, 'stroke-width': 2.6 }, 400);
        R.segment(H, 0, H, 100, { stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 4' }, 'annot');
        R.etiquette(H, 96, '10 ans', { dx: 5, taille: 12, col: C.gris });
        R.survol([{ nom: 'sans taxe', f: sans.q, col: C.s2 }, { nom: 'avec taxe croissante', f: avec.q, col: C.s1 }], { fx: function (x) { return 'année ' + fr(x, 0); } });
      } else {
        R = Repere(cad.hote, { x0: 0, x1: TM, y0: 0, y1: 105, H: p.H || 400, lx: 'années $t', ly: 'prix payé $p', aria: 'Sentiers de prix d’une ressource épuisable avec et sans taxe carbone croissante' });
        R.segment(0, c, TM, c, { stroke: C.s3, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }, 'annot');
        R.etiquette(TM * 0.98, c, 'coût d’extraction', { anchor: 'end', dy: -6, taille: 12, col: C.s3 });
        R.segment(0, a, TM, a, { stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 4' }, 'annot');
        R.etiquette(TM * 0.02, a, 'prix au-delà duquel la demande s’annule', { dy: -6, taille: 12, col: C.gris });
        R.courbe(function (t) { return t <= sans.T ? sans.p(t) : null; }, 0, sans.T, { stroke: C.s2, 'stroke-width': 2.6 }, 300);
        R.courbe(function (t) { return t <= avec.T ? avec.p(t) : null; }, 0, avec.T, { stroke: C.s1, 'stroke-width': 2.6 }, 300);
        R.survol([{ nom: 'sans taxe', f: sans.p, col: C.s2 }, { nom: 'avec taxe croissante', f: avec.p, col: C.s1 }], { fx: function (x) { return 'année ' + fr(x, 0); } });
      }
      cad.legende([{ nom: 'sans taxe', col: C.s2 }, { nom: 'avec taxe croissante', col: C.s1 }]);
      var d0 = sans.avant(H), d1 = avec.avant(H);
      var tx = '<span><em>Sans taxe</em> épuisement en <b>' + fr(sans.T, 0) + ' ans</b>, ' + fr(100 * d0 / v.S, 0) + ' % du stock extrait en dix ans ; rente initiale ' + fr(sans.l, 1) + '</span>'
        + '<span><em>Avec taxe</em> épuisement en <b>' + fr(avec.T, 0) + ' ans</b>, <b>' + fr(100 * d1 / v.S, 0) + ' %</b> du stock extrait en dix ans</span>';
      var reg;
      if (v.t0 === 0) reg = 'Sans taxe, la rente croît au taux d’intérêt et l’extraction décroît jusqu’à l’épuisement, atteint quand le prix touche le prix maximal. Ajoutez une taxe pour comparer.';
      else if (v.th > v.r + 1e-9) reg = 'La taxe croît plus vite que le taux d’intérêt : elle pèse davantage sur la rente future que sur la rente présente, et les propriétaires avancent leur extraction (' + fr(100 * (d1 - d0) / v.S, 0) + ' points de stock en plus au cours des dix premières années). C’est le paradoxe vert de Sinn : la politique climatique annoncée accélère les émissions à court terme.';
      else reg = 'La taxe croît moins vite que le taux d’intérêt : elle pèse relativement plus sur la rente présente, et l’extraction est retardée. Pour que la taxe ne crée pas de paradoxe vert, son taux ne doit pas croître plus vite que le taux d’intérêt.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Demande inverse ' + htmlMath('100 − $q$') + ', coût d’extraction 10, la taxe s’ajoute au coût unitaire.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- immigration et marché du travail (5.4.2.1) ---------- */
  G.immigration = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'court';
    cad.choix('Horizon', [['court', 'Court terme : capital donné'], ['long', 'Long terme : le capital s’ajuste']], mode, function (x) { G.immigration(zone, Object.assign({}, p, { mode: x })); });
    var v = cad.curseurs([
      { k: 'm', lab: 'Immigrés pour 100 natifs $M/L', min: 0, max: 30, step: 1, val: 12, f: function (x) { return fr(x, 0); } },
      { k: 'e', lab: 'Élasticité du salaire à l’emploi $|e|', min: 0.1, max: 1, step: 0.05, val: 0.3, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var L = 100, M = v.m, e = v.e, w0 = 1;
      var D = function (x) { return w0 - e * w0 * (x - L) / L; };
      var Dl = function (x) { return w0 - e * w0 * (x - L - M) / L; };
      var w1 = mode === 'court' ? D(L + M) : w0, dw = w0 - w1;
      var R = Repere(cad.hote, { x0: 0, x1: 150, y0: 0.7, y1: 1.2, H: p.H || 400, lx: 'emploi', ly: 'salaire réel', aria: 'Marché du travail : demande de travail, offre des natifs et des immigrés, transfert et surplus de l’immigration', fy: function (y) { return fr(y, 2); } });
      if (mode === 'court' && M > 0) {
        R.aire(function () { return w0; }, function () { return w1; }, 0, L, C.s2, 0.28);
        R.aire(D, function () { return w1; }, L, L + M, C.s1, 0.45);
        R.aire(function () { return w1; }, function () { return 0; }, L, L + M, C.pale, 0.25);
      }
      R.courbe(D, 0, 150, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      if (mode === 'long' && M > 0) R.courbe(Dl, 0, 150, { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, 2);
      R.segment(L, 0.7, L, 1.2, { stroke: C.s2, 'stroke-width': 2.2 });
      R.etiquette(L, 1.17, '$L', { dx: -14, taille: 13, gras: true, col: C.s2 });
      if (M > 0) { R.segment(L + M, 0.7, L + M, 1.2, { stroke: C.s1, 'stroke-width': 2.2 }); R.etiquette(L + M, 1.17, '$L+M', { dx: 6, taille: 13, gras: true, col: C.s1 }); }
      R.point(L, w0, C.encre, 5, true);
      R.point(L + M, w1, C.s1, 6);
      R.guide(L + M, w1, null, null, C.gris);
      R.guide(L, w0, null, null, C.gris);
      R.etiquette(4, w0, '$w_{0}', { dy: -6, taille: 13, col: C.encre });
      if (mode === 'court' && M > 0) R.etiquette(4, w1, '$w_{1}', { dy: 16, taille: 13, col: C.s1 });
      cad.legende([{ nom: 'demande de travail (productivité marginale)', col: C.s3 }].concat(mode === 'long' && M > 0 ? [{ nom: 'demande après ajustement du capital', col: C.s3, tirets: true }] : [])
        .concat([{ nom: 'offre des natifs', col: C.s2 }, { nom: 'offre totale', col: C.s1 }])
        .concat(mode === 'court' ? [{ nom: 'transfert des salariés natifs au capital', col: C.s2 }, { nom: 'surplus des natifs', col: C.s1 }, { nom: 'salaires des immigrés', col: C.pale }] : []));
      var Y = L * w0 / 0.7; // part du travail de 70 %
      var transfert = L * dw, surplus = 0.5 * M * dw;
      var tx = mode === 'court'
        ? '<span><em>Salaire</em> ' + fr(w0, 2) + ' → <b>' + fr(w1, 3) + '</b> (' + fr(-100 * dw / w0, 1) + ' %)</span><span><em>Transfert du travail au capital</em> <b>' + fr(100 * transfert / Y, 2) + ' %</b> du revenu ; <em>surplus des natifs</em> <b>' + fr(100 * surplus / Y, 2) + ' %</b> du revenu</span>'
        : '<span><em>Salaire</em> inchangé à long terme ; production accrue de ' + fr(100 * M / L, 0) + ' % avec un capital accru dans la même proportion</span>';
      var reg = mode === 'court'
        ? 'À capital donné, le salaire baisse de |e| × M/L. Les salariés natifs perdent le rectangle bleu, intégralement gagné par les détenteurs du capital ; les natifs, pris ensemble, gagnent le triangle rouge, égal à ½ |e| s m² du revenu : un effet de redistribution beaucoup plus grand que le gain net. Le revenu est calculé avec une part du travail de 70 %.'
        : 'Si l’investissement s’ajuste au taux d’intérêt mondial, la demande de travail se déplace avec l’arrivée des immigrés et le salaire retrouve son niveau initial : ni transfert ni surplus à long terme, dans ce modèle à un seul type de travail.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'salaire de demande', f: mode === 'long' ? Dl : D, col: C.s3, fv: function (x) { return fr(x, 3); } }], { fx: function (x) { return 'emploi ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- dynamique de la dette publique (5.4.4.3) ---------- */
  G.dette = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'd0', lab: 'Dette initiale (% du PIB)', min: 40, max: 160, step: 1, val: 116, f: function (x) { return fr(x, 0) + ' %'; } },
      { k: 'r', lab: 'Taux d’intérêt apparent $r', min: 0, max: 6, step: 0.1, val: 2.5, f: function (x) { return fr(x, 1) + ' %'; } },
      { k: 'g', lab: 'Croissance nominale $g', min: 0, max: 6, step: 0.1, val: 3.5, f: function (x) { return fr(x, 1) + ' %'; } },
      { k: 's', lab: 'Solde primaire (% du PIB) $s', min: -5, max: 3, step: 0.1, val: -1.5, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 1) + ' %'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var N = 40, r = v.r / 100, g = v.g / 100, s = v.s / 100, q = (1 + r) / (1 + g);
      var traj = [v.d0 / 100];
      for (var t = 1; t <= N; t++) traj.push(q * traj[t - 1] - s);
      var D = function (x) { var i = Math.max(0, Math.min(N, Math.round(x))); return 100 * traj[i]; };
      var ymax = Math.max(180, Math.min(400, Math.ceil(Math.max.apply(null, traj.map(function (y) { return 100 * y; })) / 20) * 20 + 20));
      var ymin = Math.min(0, Math.floor(Math.min.apply(null, traj.map(function (y) { return 100 * y; })) / 20) * 20);
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: ymin, y1: ymax, H: p.H || 380, lx: 'années', ly: 'dette publique, % du PIB', aria: 'Trajectoire du ratio de dette publique selon le taux d’intérêt, la croissance et le solde primaire', fy: function (y) { return fr(y, 0); } });
      var sstar = (r - g) / (1 + g) * v.d0;
      var fixe = Math.abs(r - g) > 1e-9 ? 100 * (1 + g) * s / (r - g) : null;
      if (fixe !== null && fixe > ymin && fixe < ymax) { R.segment(0, fixe, N, fixe, { stroke: C.s3, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }, 'annot'); R.etiquette(N, fixe, 'point fixe ' + fr(fixe, 0) + ' %', { anchor: 'end', dy: -6, taille: 12, col: C.s3 }); }
      R.segment(0, v.d0, N, v.d0, { stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 4' }, 'annot');
      var pts = traj.map(function (y, i) { return [i, 100 * y]; });
      R.chemin(pts, { stroke: C.s1, 'stroke-width': 2.6, fill: 'none' });
      R.point(0, v.d0, C.encre, 4.5, true);
      R.point(N, 100 * traj[N], C.s1, 5.5);
      cad.legende([{ nom: 'ratio de dette simulé', col: C.s1 }, { nom: 'point fixe (solde constant)', col: C.s3, tirets: true }, { nom: 'niveau initial', col: C.gris, tirets: true }]);
      var reg;
      if (Math.abs(r - g) < 1e-9) reg = 'Taux et croissance égaux : le ratio varie chaque année exactement de l’opposé du solde primaire.';
      else if (r < g) reg = 'Le taux d’intérêt est inférieur à la croissance : quel que soit le niveau initial, le ratio converge vers le point fixe ' + fr(fixe, 0) + ' % — positif tant que le solde primaire est déficitaire. Un déficit primaire durable n’entraîne pas l’explosion de la dette, mais fixe le niveau vers lequel elle tend' + (g - r < 0.005 ? ' ; avec un écart aussi faible entre taux et croissance, la convergence est très lente et le point fixe très élevé.' : '.');
      else reg = 'Le taux d’intérêt dépasse la croissance (effet « boule de neige ») : le ratio s’éloigne du point fixe' + (fixe !== null ? ' (' + fr(fixe, 0) + ' %)' : '') + ' à un rythme géométrique. Seul un solde primaire au moins égal au solde stabilisant arrête la hausse.';
      cad.cotes('<span><em>Solde primaire stabilisant</em> au niveau initial <b>' + (sstar > 0 ? '+' : '') + fr(sstar, 2) + ' point de PIB</b> ; <em>dette</em> dans 10 ans <b>' + fr(100 * traj[10], 0) + ' %</b>, dans 40 ans <b>' + fr(100 * traj[N], 0) + ' %</b></span><span class="gc-regime">' + reg + ' Formule : ' + htmlMath('$d_{t+1}$ = (1 + $r$)/(1 + $g$) × $d_{t}$ − $s$') + '.</span>');
      R.survol([{ nom: 'dette, % du PIB', f: D, col: C.s1, fv: function (x) { return fr(x, 1) + ' %'; } }], { pas: 1, fx: function (x) { return 'année ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- infobulles des figures redessinées (attribut data-info) ---------- */
  function infobulles() {
    var bulle = null;
    function montrer(cible, x, y) {
      if (!bulle) { bulle = document.createElement('div'); bulle.className = 'gt-bulle'; bulle.setAttribute('role', 'status'); document.body.appendChild(bulle); }
      bulle.textContent = cible.getAttribute('data-info');
      bulle.hidden = false;
      var w = bulle.offsetWidth, h = bulle.offsetHeight;
      var px = Math.min(window.innerWidth - w - 8, Math.max(8, x + 14)), py = y - h - 12;
      if (py < 8) py = y + 18;
      bulle.style.left = px + 'px'; bulle.style.top = py + 'px';
    }
    function cacher() { if (bulle) bulle.hidden = true; }
    document.querySelectorAll('.gd-tiers').forEach(function (fig) {
      if (fig.dataset.pret) return;
      fig.dataset.pret = '1';
      fig.addEventListener('pointermove', function (ev) {
        var c = ev.target.closest && ev.target.closest('[data-info]');
        if (c && fig.contains(c)) montrer(c, ev.clientX, ev.clientY); else cacher();
      });
      fig.addEventListener('pointerleave', cacher);
      fig.addEventListener('focusin', function (ev) {
        var c = ev.target.closest && ev.target.closest('[data-info]');
        if (!c) return;
        var r = c.getBoundingClientRect();
        montrer(c, r.left + r.width / 2, r.top);
      });
      fig.addEventListener('focusout', cacher);
    });
    window.addEventListener('scroll', cacher, { passive: true });
  }

  function lancer() {
    infobulles();
    circuits();
    actifs();
    document.querySelectorAll('.graphe[data-graphe]').forEach(function (z) {
      if (z.dataset.pret) return;
      var f = G[z.dataset.graphe];
      if (!f) return;
      z.dataset.pret = '1';
      var p = {}; try { p = JSON.parse(z.dataset.p || '{}'); } catch (e) { /* paramètres invalides */ }
      function go() { try { f(z, p); } catch (e) { if (window.console) console.error('graphe', z.dataset.graphe, e); } }
      var replie = z.closest('details:not([open])');
      if (replie) {
        replie.addEventListener('toggle', function h() { if (replie.open) { replie.removeEventListener('toggle', h); go(); } });
      } else go();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer); else lancer();
  window.PrepenaGraphes = { lancer: lancer };
})();

/* Prép'ENA — graphiques interactifs du cours (remplacent les dessins TikZ).
   Chaque graphique : <div class="graphe" data-graphe="nom" data-p='{…}'>. Survol : réticule et valeurs ; curseurs : paramètres. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var C = { encre: '#1D1B18', gris: '#5E584F', pale: '#8A8377', grille: '#E9E2D4', axe: '#3B3732', s1: '#9E2638', s2: '#2C6DB5', s3: '#C5731C', fond: '#FFFDF8' };
  var SANS = "'Public Sans', system-ui, sans-serif", SERIF = "'Literata', Georgia, serif";
  var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function uni(x, d, mot, suite) { return fr(x, d) + '\u00a0' + mot + (Math.abs(x) >= 2 ? 's' : '') + ' ' + suite; }   // accord de « million » et « milliard »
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
    var g = o.g !== undefined ? o.g : (o.yt === false ? 26 : 50), d = o.d !== undefined ? o.d : 22, h = 26, b = o.xt === false ? 30 : 44, reduite = false;
    if (o.iso) {   // repère orthonormé (o.iso : hauteur maximale) : une unité a la même longueur sur les deux axes, donc les angles et les aires sont justes
      var rap = (o.y1 - o.y0) / (o.x1 - o.x0);
      H = Math.round(h + b + (W - g - d) * rap);
      if (H > o.iso) { H = o.iso; W = Math.round(g + d + (H - h - b) / rap); reduite = true; }
    }
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': o.aria || '', 'font-family': SANS, focusable: 'false' });
    svg.style.display = 'block'; svg.style.overflow = 'visible';
    if (reduite) { svg.style.maxWidth = W + 'px'; svg.style.margin = '0 auto'; }
    hote.appendChild(svg);
    var X = function (x) { return g + (x - o.x0) / (o.x1 - o.x0) * (W - g - d); };
    var Y = function (y) { return H - b - (y - o.y0) / (o.y1 - o.y0) * (H - b - h); };
    var Xi = function (px) { return o.x0 + (px - g) / (W - g - d) * (o.x1 - o.x0); };
    var Yi = function (py) { return o.y0 + (H - b - py) / (H - b - h) * (o.y1 - o.y0); };
    var cid = 'gc' + Math.random().toString(36).slice(2, 8);
    el('rect', { x: g, y: h - 4, width: W - g - d, height: H - b - h + 4 }, el('clipPath', { id: cid }, el('defs', {}, svg)));
    var gGrille = el('g', {}, svg), gAires = el('g', { 'clip-path': 'url(#' + cid + ')' }, svg), gTrace = el('g', { 'clip-path': 'url(#' + cid + ')' }, svg),
      gLignes = el('g', { 'clip-path': 'url(#' + cid + ')' }, svg), gAnnot = el('g', {}, svg), gSurvol = el('g', {}, svg);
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
    if (!o.nu) {
      el('line', { x1: X(o.x0), y1: Y(y0ax), x2: X(o.x1), y2: Y(y0ax), stroke: C.axe, 'stroke-width': 1.2 }, gGrille);
      el('line', { x1: X(o.x0), y1: Y(o.y0), x2: X(o.x0), y2: Y(o.y1), stroke: C.axe, 'stroke-width': 1.2 }, gGrille);
    }
    // titre d'axe plus long que le dessin : il se décale, puis se réduit, pour rester dans le cadre
    function dansCadre(e) {
      try {
        var q = e.getBBox(); if (!q.width) return e;
        if (q.width > W - 4) { e.setAttribute('font-size', Math.max(9.5, parseFloat(e.getAttribute('font-size')) * (W - 6) / q.width).toFixed(2)); q = e.getBBox(); }
        var sx = q.x < 2 ? 2 - q.x : (q.x + q.width > W - 2 ? W - 2 - q.x - q.width : 0), sy = q.y < 0 ? -q.y : (q.y + q.height > H ? H - q.y - q.height : 0);
        if (sx) e.setAttribute('x', parseFloat(e.getAttribute('x')) + sx);
        if (sy) e.setAttribute('y', parseFloat(e.getAttribute('y')) + sy);
      } catch (er) { /* hors document */ }
      return e;
    }
    var titreX = null, decale = false, boites = [];
    if (o.lx) titreX = dansCadre(texte(el('text', { x: X(o.x1), y: H - 4, 'text-anchor': 'end', 'font-size': 12.5, fill: C.encre }, gGrille), o.lx));
    if (o.ly) dansCadre(texte(el('text', { x: Math.max(2, g - 44), y: 13, 'text-anchor': 'start', 'font-size': 12.5, fill: C.encre }, gGrille), o.ly));

    // valeur inscrite sous l'axe à l'endroit du titre : le titre descend d'une ligne
    function sousAxe(e) {
      try {
        if (!titreX || decale) return;
        var q = e.getBBox(), t = titreX.getBBox();
        if (q.width && q.x < t.x + t.width + 3 && q.x + q.width > t.x - 3 && q.y + q.height > t.y + 1) {
          decale = true; titreX.setAttribute('y', parseFloat(titreX.getAttribute('y')) + 14); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (H + 14));
        }
      } catch (er) { /* hors document */ }
    }
    var souslaxe = [];
    function ecarter(e) {
      try {
        var q = e.getBBox(), x = q.x, k = 0;
        if (!q.width) return e;
        for (; k < 4; k++) {
          var v = souslaxe.filter(function (o_) { return Math.abs(o_.y - q.y) < 8 && x < o_.x + o_.w + 1 && x + q.width > o_.x - 1; })[0];
          if (!v) break;
          x = q.x + q.width / 2 >= v.x + v.w / 2 ? v.x + v.w + 2 : v.x - q.width - 2;
        }
        if (k && k < 4 && x > 0 && x + q.width < W) e.setAttribute('x', parseFloat(e.getAttribute('x')) + x - q.x); else x = q.x;
        souslaxe.push({ x: x, y: q.y, w: q.width });
      } catch (er) { /* hors document */ }
      return e;
    }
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
    R.segment = function (x1, y1, x2, y2, st, couche) { return el('line', Object.assign({ x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), 'stroke-width': 2, 'stroke-linecap': 'round' }, st || {}), couche === 'annot' ? gLignes : gTrace); };
    R.point = function (x, y, col, rr, creux) {
      var px = X(x), py = Y(y);
      if (!isFinite(px) || !isFinite(py)) return null;
      var ex = px < g - 1 ? -1 : (px > W - d + 1 ? 1 : 0), ey = py < h - 5 ? -1 : (py > H - b + 1 ? 1 : 0);
      if (ex || ey) {   // valeur hors de l'échelle : une flèche au bord du graphique, tournée vers le point, au lieu d'un point sur le texte
        var L = (rr || 5) + 4, bx = Math.max(g + 1, Math.min(W - d - 1, px)), by = Math.max(h - 3, Math.min(H - b - 1, py)), n = Math.sqrt(ex * ex + ey * ey), ux = ex / n, uy = ey / n;
        var tri = el('path', { d: 'M' + bx + ' ' + by + ' L' + (bx - L * 1.3 * ux - L * 0.75 * uy) + ' ' + (by - L * 1.3 * uy + L * 0.75 * ux) + ' L' + (bx - L * 1.3 * ux + L * 0.75 * uy) + ' ' + (by - L * 1.3 * uy - L * 0.75 * ux) + ' Z', fill: creux ? C.fond : (col || C.s1), stroke: creux ? (col || C.s1) : C.fond, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, gAnnot);
        el('title', {}, tri).textContent = 'Point hors de l’échelle du graphique';
        return tri;
      }
      return el('circle', { cx: X(x), cy: Y(y), r: rr || 5, fill: creux ? C.fond : (col || C.s1), stroke: creux ? (col || C.s1) : C.fond, 'stroke-width': 2 }, gAnnot);
    };
    /* étiquette : opts {col, anchor, dx, dy, taille, fond (pastille claire), gras} */
    R.etiquette = function (x, y, t, op) {
      op = op || {};
      var ax = X(x), ay = Y(y);
      if (ax < 0 || ax > W || ay < 0 || ay > H) { ax = Math.max(g, Math.min(W - d, ax)); ay = Math.max(h, Math.min(H - b, ay)); }   // point hors de l'échelle : l'étiquette suit la flèche au bord
      var px = ax + (op.dx || 0), py = ay + (op.dy || 0);
      var e = texte(el('text', { x: px, y: py, 'text-anchor': op.anchor || 'start', 'font-size': op.taille || 13, fill: op.col || C.encre, 'font-weight': op.gras ? 600 : undefined }, gAnnot), t);
      // l'étiquette reste dans le cadre du graphique : pas au-dessus du bord supérieur, pas au-delà des bords gauche et droit
      try {
        var bc = e.getBBox(), sx = 0, sy = 0;
        if (bc.x < g + 2) sx = g + 2 - bc.x; else if (bc.x + bc.width > W - d - 2) sx = W - d - 2 - bc.x - bc.width;
        if (bc.y < h + 2) sy = h + 2 - bc.y; else if (bc.y + bc.height > H - 2) sy = H - 2 - bc.y - bc.height;
        if (sx || sy) { e.setAttribute('x', px + sx); e.setAttribute('y', py + sy); }
        // deux étiquettes ne se recouvrent pas : la seconde monte ou descend d'une ligne, puis de deux
        var q = { x: bc.x + sx, y: bc.y + sy, w: bc.width, h: bc.height };
        if (op.fond !== false && q.w) {
          var libre = function (yy) { return boites.every(function (k) { return Math.min(q.x + q.w, k.x + k.w) - Math.max(q.x, k.x) < 2 || Math.min(yy + q.h, k.y + k.h) - Math.max(yy, k.y) < 3; }); };
          if (!libre(q.y)) [-1, 1, -2, 2].some(function (k) {
            var yy = q.y + k * (q.h - 1);
            if (yy < h - 2 || yy + q.h > H - 2 || !libre(yy)) return false;
            e.setAttribute('y', py + sy + yy - q.y); q.y = yy; return true;
          });
        }
        if (q.w) boites.push(q);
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
      if (labX !== null) el('line', Object.assign({ x1: X(x), y1: Y(y), x2: X(x), y2: Y(y0ax) }, st), gLignes);
      if (labY !== null) el('line', Object.assign({ x1: X(x), y1: Y(y), x2: X(o.x0), y2: Y(y) }, st), gLignes);
      if (labX && X(x) >= g - 1 && X(x) <= W - d + 1) sousAxe(ecarter(dansCadre(texte(el('text', { x: X(x), y: Y(y0ax) + (y0ax === o.y0 ? Math.min(30, b - 6) : 16), 'text-anchor': 'middle', 'font-size': 12.5, fill: C.encre }, gAnnot), labX))));
      if (labY && Y(y) >= h - 5 && Y(y) <= H - b + 1) {
        if (yt.length) {   // axe gradué : libellé dans le graphique, au-dessus du pointillé, pour ne pas chevaucher les graduations
          var ly_ = texte(el('text', { x: X(o.x0) + 6, y: Y(y) - 5, 'text-anchor': 'start', 'font-size': 12.5, fill: C.encre }, gAnnot), labY);
          try { var bb_ = ly_.getBBox(); gAnnot.insertBefore(el('rect', { x: bb_.x - 2, y: bb_.y, width: bb_.width + 4, height: bb_.height, rx: 2, fill: C.fond, 'fill-opacity': 0.85 }), ly_); } catch (er) { /* hors document */ }
        } else dansCadre(texte(el('text', { x: X(o.x0) - 7, y: Y(y) + 4, 'text-anchor': 'end', 'font-size': 12.5, fill: C.encre }, gAnnot), labY));
      }
    };
    R.fleche = function (x1, y1, x2, y2, col, ep) {
      var a = X(x1), bq = Y(y1), c = X(x2), dd = Y(y2), ang = Math.atan2(dd - bq, c - a), L = 8;
      el('line', { x1: a, y1: bq, x2: c, y2: dd, stroke: col || C.encre, 'stroke-width': ep || 1.6, 'stroke-linecap': 'round' }, gLignes);
      el('path', { d: 'M' + c + ' ' + dd + ' L' + (c - L * Math.cos(ang - 0.45)) + ' ' + (dd - L * Math.sin(ang - 0.45)) + ' L' + (c - L * Math.cos(ang + 0.45)) + ' ' + (dd - L * Math.sin(ang + 0.45)) + ' Z', fill: col || C.encre }, gLignes);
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
          var v = s.f(x), vy = s.y ? s.y(x) : v;   // s.y : hauteur du point quand elle diffère de la valeur lue (séries empilées)
          if (v === null || v === undefined || !isFinite(v) || vy < o.y0 - 1e-9 || vy > o.y1 + 1e-9) { pts[i].setAttribute('visibility', 'hidden'); if (v === null || v === undefined || !isFinite(v)) return; }
          else { pts[i].setAttribute('cx', X(x)); pts[i].setAttribute('cy', Y(vy)); pts[i].setAttribute('visibility', 'visible'); }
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
      cotes: function (h) { cotes.innerHTML = String(h || '').replace(/ ([;:!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); cotes.hidden = !h; },
      vider: function () { hote.innerHTML = ''; }
    };
  }
  function relancer(zone, dessiner) {
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(function () { dessiner(); });   // les libellés ont été mesurés avec une police de remplacement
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
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: 0, y1: 1, iso: 470, xt: [0, 0.2, 0.4, 0.6, 0.8, 1], yt: [0, 0.2, 0.4, 0.6, 0.8, 1], fx: function (t) { return fr(100 * t, 0) + ' %'; }, fy: function (t) { return fr(100 * t, 0) + ' %'; }, lx: 'part cumulée de la population', ly: 'part cumulée des revenus', aria: 'Courbe de Lorenz' });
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

  /* ---------- courbes des taux des États de la zone euro à plusieurs dates (BCE) ---------- */
  G.tauxZone = function (zone, p) {
    var cad = Cadre(zone), m = p.mat, n = m.length, cs = p.courbes, sel = String(cs.length - 1), jeu = p.jeux[0].cle;
    var COUL = ['#8A8377', C.s3, C.s2, C.s1];
    // interpolation monotone (Fritsch-Butland) entre les maturités publiées : pas d'oscillation artificielle
    function interp(r) {
      var d = [], s = [], i;
      for (i = 0; i < n - 1; i++) d.push((r[i + 1] - r[i]) / (m[i + 1] - m[i]));
      s[0] = d[0]; s[n - 1] = d[n - 2];
      for (i = 1; i < n - 1; i++) s[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (m[i + 1] - m[i - 1]) / ((2 * m[i + 1] - m[i] - m[i - 1]) / d[i - 1] + (m[i + 1] + m[i] - 2 * m[i - 1]) / d[i]);
      return function (x) {
        if (x <= m[0]) return r[0];
        if (x >= m[n - 1]) return r[n - 1];
        var k = 0; while (x > m[k + 1]) k++;
        var h = m[k + 1] - m[k], t = (x - m[k]) / h, t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * r[k] + (t3 - 2 * t2 + t) * h * s[k] + (-2 * t3 + 3 * t2) * r[k + 1] + (t3 - t2) * h * s[k + 1];
      };
    }
    var F, deux = function (x) { return x.toFixed(2).replace('.', fr(0.5, 1).charAt(1)); };
    cad.choix('Obligations retenues', p.jeux.map(function (j) { return [j.cle, j.nom]; }), jeu, function (x) { jeu = x; dessiner(); });
    cad.choix('Date mise en avant', cs.map(function (c, k) { return [String(k), c.d]; }), sel, function (x) { sel = x; dessiner(); });
    var v = cad.curseurs([{ k: 'm', lab: 'Maturité comparée $m', min: 1, max: 30, step: 1, val: 10, f: function (x) { return x + (x > 1 ? ' ans' : ' an'); } }], dessiner);
    function dessiner() {
      cad.vider();
      F = cs.map(function (c) { return interp(c[jeu]); });
      var k0 = +sel, x0 = v.m, pt = function (a) { return Math.round(100 * a); };
      var R = Repere(cad.hote, { x0: 0, x1: 30, y0: p.y0, y1: p.y1, H: p.H || 420, xt: [0, 5, 10, 15, 20, 25, 30],
        fx: function (t) { return t ? t + ' ans' : '0'; }, fy: function (t) { return fr(t, 1) + ' %'; },
        lx: 'maturité (années)', ly: 'taux au comptant (%)', aria: p.aria });
      R.segment(x0, p.y0, x0, p.y1, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      cs.forEach(function (c, k) { if (k !== k0) R.courbe(F[k], 0.25, 30, { stroke: COUL[k], 'stroke-width': 1.8, 'stroke-opacity': 0.75 }, 300); });
      R.courbe(F[k0], 0.25, 30, { stroke: COUL[k0], 'stroke-width': 3.2 }, 300);
      m.forEach(function (mm, i) { R.point(mm, cs[k0][jeu][i], COUL[k0], 4); });
      cs.forEach(function (c, k) {
        R.etiquette(30, F[k](30), c.an, { anchor: 'end', dy: cs.some(function (d, l) { var e = F[l](30) - F[k](30); return e > 0 && e < 0.3; }) ? 18 : -8, dx: -4, taille: 12.5, gras: k === k0, col: COUL[k] });
        if (k !== k0) R.point(x0, F[k](x0), COUL[k], 4);
      });
      cad.legende(cs.map(function (c, k) { return { nom: c.d, col: COUL[k] }; }));
      var f0 = F[k0], g0 = k0 > 0 ? F[k0 - 1] : null, pente = pt(f0(10) - f0(2)), long = pt(f0(30) - f0(10));
      var h = '<span><em>Taux à ' + x0 + (x0 > 1 ? ' ans' : ' an') + '</em> ' + cs.map(function (c, k) { return c.an + ' : <b>' + deux(F[k](x0)) + ' %</b>'; }).join(' ; ') + '</span>'
        + '<span><em>Pente au ' + cs[k0].d + '</em> 10 ans – 2 ans <b>' + signe(pente, 0) + ' points de base</b> ; 30 ans – 10 ans <b>' + signe(long, 0) + '</b></span>';
      if (k0 > 0) h += '<span><em>Variation depuis fin ' + cs[k0 - 1].an + '</em> 1 an <b>' + signe(pt(f0(1) - g0(1)), 0) + '</b>, 10 ans <b>' + signe(pt(f0(10) - g0(10)), 0) + '</b>, 30 ans <b>' + signe(pt(f0(30) - g0(30)), 0) + '</b> points de base</span>';
      cad.cotes(h + '<span class="gc-regime">' + cs[k0].c + ' ' + p.note + '</span>');
      R.survol(cs.map(function (c, k) { return { nom: c.an, f: F[k], col: COUL[k], fv: function (y) { return deux(y) + ' %'; } }; }), {
        snap: function (x) { return Math.max(1, Math.min(30, Math.round(x))); },
        fx: function (x) { return 'Maturité : ' + x + ' an' + (x > 1 ? 's' : '') + (m.indexOf(x) >= 0 ? '' : ' (interpolée)'); }
      });
    }
    dessiner(); relancer(zone, dessiner);
    var det = document.createElement('details'); det.className = 'gc-donnees';
    det.innerHTML = '<summary>Données des courbes</summary>' + p.jeux.map(function (j) {
      return '<table><thead><tr><th>' + j.nom + '</th>' + cs.map(function (c) { return '<th>' + c.an + '</th>'; }).join('') + '</tr></thead><tbody>' +
        m.map(function (mm, k) { return '<tr><td>' + (mm < 1 ? 12 * mm + ' mois' : mm + ' an' + (mm > 1 ? 's' : '')) + '</td>' + cs.map(function (c) { return '<td>' + deux(c[j.cle][k]) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }).join('');
    zone.appendChild(det);
  };

  /* ---------- le taux à dix ans pays par pays (4.2.2.1), 23 décembre 2026 : taux des deux pays choisis, puis écart entre eux ---------- */
  G.tauxPays = function (zone, p) {
    var cad = Cadre(zone), P = p.pays, N = P[0].v.length, a = p.a, b = p.b, per = String(p.debut), sa, sb;
    var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    function qui(c) { return P.filter(function (q) { return q.c === c; })[0]; }
    function mois(i) { return MOIS[i % 12] + ' ' + (p.debut + Math.floor(i / 12)); }
    function deux(x) { return (x / 100).toFixed(2).replace('.', fr(0.5, 1).charAt(1)).replace('-', '−'); }
    function ecart(x) { return (x > 0 ? '+' : (x < 0 ? '−' : '')) + fr(Math.abs(x), 0); }
    function X(i) { return p.debut + (i + 0.5) / 12; }
    var opts = P.slice().sort(function (q, r) { return (q.c === 'U2') - (r.c === 'U2') || q.nom.localeCompare(r.nom); }).map(function (q) { return [q.c, q.nom]; });
    cad.choix('Période', [['1993', 'Depuis 1993'], ['1999', 'Depuis la création de l’euro'], ['2008', 'Depuis 2008'], ['2020', 'Depuis 2020']], per, function (x) { per = x; dessiner(); });
    sb = cad.choix('Comparé à', opts, b, function (x) { if (x === a) { a = b; sa.value = a; } b = x; dessiner(); });
    sa = cad.choix('Pays', opts, a, function (x) { if (x === b) { b = a; sb.value = b; } a = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var A = qui(a), B = qui(b), x0 = +per, i0 = (x0 - p.debut) * 12, xf = X(N - 1), larg = Math.max(300, Math.min(720, cad.hote.clientWidth || 640)) - 72, x1 = x0 + (xf - x0) / (1 - 54 / larg), i, hi = -1e9, lo = 0, dA = [], E = [], m = null;
      for (i = i0; i < N; i++) {
        [A, B].forEach(function (q) { if (q.v[i] !== null) { hi = Math.max(hi, q.v[i]); lo = Math.min(lo, q.v[i]); } });
        if (A.v[i] !== null && B.v[i] !== null) { dA.push(i); E.push([X(i), A.v[i] - B.v[i]]); if (m === null || Math.abs(A.v[i] - B.v[i]) > Math.abs(A.v[m] - B.v[m])) m = i; } else E.push([X(i), null]);
      }
      var s = pas((hi - lo) / 100 * 1.08, 5), y0 = lo < 0 ? lo / 100 - s * 0.1 : 0, y1 = Math.ceil((hi / 100 + s * 0.35) / s) * s, xt = [], t, dx = xf - x0 > 24 ? 5 : (xf - x0 > 9 ? 4 : 1);
      for (t = Math.ceil(x0 / dx) * dx; t <= xf; t += dx) xt.push(t);
      var axe = { x0: x0, x1: x1, xt: xt, fx: function (z) { return String(z); } };
      var R = Repere(cad.hote, Object.assign({ y0: y0, y1: y1, H: p.H || 350, yt: graduations(y0, y1, 5), fy: function (z) { return fr(z, 1) + ' %'; }, ly: 'taux à dix ans (%)', aria: 'Taux à dix ans : ' + A.nom + ' et ' + B.nom + ', moyennes mensuelles de 1993 à 2026' }, axe));
      function ligne(q, st) { R.chemin(q.v.slice(i0).map(function (z, k) { return [X(i0 + k), z === null ? null : z / 100]; }), st); }
      P.forEach(function (q) { if (q.c !== a && q.c !== b && q.c !== 'U2') ligne(q, { stroke: '#D3CABA', 'stroke-width': 1 }); });
      if (A.e > x0 && a !== 'U2') { R.segment(A.e, y0, A.e, y1, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); R.etiquette(A.e, y1, 'entrée dans l’euro', { dx: A.e > (x0 + xf) / 2 ? -6 : 6, dy: 12, anchor: A.e > (x0 + xf) / 2 ? 'end' : 'start', taille: 12, col: C.gris }); }
      ligne(B, { stroke: C.s2, 'stroke-width': 2.2 }); ligne(A, { stroke: C.s1, 'stroke-width': 2.8 });
      var f = N - 1, va = A.v[f], vb = B.v[f], haut = va >= vb;
      R.point(X(f), vb / 100, C.s2, 4); R.point(X(f), va / 100, C.s1, 4.5);
      R.etiquette(X(f), va / 100, deux(va) + ' %', { dx: 8, dy: haut ? 1 : 8, taille: 12.5, gras: true, col: C.s1 });
      R.etiquette(X(f), vb / 100, deux(vb) + ' %', { dx: 8, dy: haut ? 8 : 1, taille: 12.5, col: C.s2 });
      cad.legende([{ nom: A.nom, col: C.s1 }, { nom: B.nom, col: C.s2 }, { nom: 'autres pays de la zone euro', col: '#D3CABA' }]);
      function val(q) { return function (x) { var z = q.v[Math.max(0, Math.min(N - 1, Math.floor((x - p.debut) * 12 + 1e-6)))]; return z === null || z === undefined ? null : z; }; }
      var fa = val(A), fb = val(B), snap = function (x) { return X(Math.max(i0, Math.min(N - 1, Math.floor((x - p.debut) * 12 + 1e-6)))); }, quand = function (x) { return mois(Math.max(0, Math.min(N - 1, Math.floor((x - p.debut) * 12 + 1e-6)))); };
      function cent(g) { return function (x) { var z = g(x); return z === null ? null : z / 100; }; }
      R.survol([{ nom: A.nom, f: cent(fa), col: C.s1, fv: function (y) { return deux(Math.round(100 * y)) + ' %'; } }, { nom: B.nom, f: cent(fb), col: C.s2, fv: function (y) { return deux(Math.round(100 * y)) + ' %'; } }], { snap: snap, pas: 1 / 12, fx: quand });
      // écart entre les deux taux, en points de base, sur le même axe des dates
      var eh = 0, el_ = 0; dA.forEach(function (k) { var z = A.v[k] - B.v[k]; eh = Math.max(eh, z); el_ = Math.min(el_, z); });
      var se = pas((eh - el_) * 1.1 || 10, 4), e0 = el_ < 0 ? el_ - se * 0.35 : 0, e1 = Math.ceil((eh + se * 0.45) / se) * se;
      var Q = Repere(cad.hote, Object.assign({ y0: e0, y1: e1, H: 210, yt: graduations(e0, e1, 4), fy: function (z) { return fr(z, 0); }, ly: 'écart, en points de base', aria: 'Écart de taux entre ' + A.nom + ' et ' + B.nom + ', en points de base' }, axe));
      var bloc = [];
      E.concat([[0, null]]).forEach(function (q) {
        if (q[1] !== null) { bloc.push(q); return; }
        if (bloc.length > 1) Q.chemin([[bloc[0][0], 0]].concat(bloc, [[bloc[bloc.length - 1][0], 0]]), { fill: C.s1, 'fill-opacity': 0.14, stroke: 'none' });
        bloc = [];
      });
      Q.chemin(E, { stroke: C.s1, 'stroke-width': 2 });
      if (m !== null) {
        var em = A.v[m] - B.v[m], dr = X(m) > (x0 + xf) / 2;
        Q.point(X(m), em, C.s1, 4.5); if (m < N - 1) Q.etiquette(X(m), em, ecart(em) + ' : ' + mois(m), { anchor: dr ? 'end' : 'start', dx: dr ? -9 : 9, dy: 4, taille: 12.5, gras: true, col: C.s1 });
      }
      Q.point(xf, va - vb, C.s1, 4); Q.etiquette(xf, va - vb, ecart(va - vb), { dx: 8, dy: 4, taille: 12.5, gras: true, col: C.s1 });
      Q.survol([{ nom: 'points de base', f: function (x) { var u = fa(x), w = fb(x); return u === null || w === null ? null : u - w; }, col: C.s1, fv: ecart }], { snap: snap, pas: 1 / 12, fx: quand });
      var rang = P.filter(function (q) { return q.c !== 'U2'; }).sort(function (q, r) { return r.v[f] - q.v[f]; }).map(function (q) { return q.c; });
      function place(q) { return q.c === 'U2' ? '' : q.nom + ' <b>' + (rang.indexOf(q.c) + 1) + '</b>'; }
      function euro_(q) { return q.c === 'U2' ? '' : q.nom + ' <b>' + q.e + '</b>'; }
      function deuxNoms(g) { return [g(A), g(B)].filter(Boolean).join(' ; '); }
      cad.cotes('<span><em>Taux en ' + mois(f) + '</em> ' + A.nom + ' <b>' + deux(va) + ' %</b> ; ' + B.nom + ' <b>' + deux(vb) + ' %</b></span>'
        + '<span><em>Écart en ' + mois(f) + '</em> <b>' + ecart(va - vb) + ' points de base</b></span>'
        + (m === null ? '' : '<span><em>Écart le plus grand de la période</em> <b>' + ecart(A.v[m] - B.v[m]) + ' points de base</b>, en ' + mois(m) + '</span>')
        + '<span><em>Rang parmi les ' + rang.length + ' pays, du taux le plus élevé au plus faible</em> ' + deuxNoms(place) + '</span>'
        + '<span><em>Entrée dans l’euro</em> ' + deuxNoms(euro_) + '</span>'
        + '<span class="gc-regime">Moyennes mensuelles des rendements d’obligations d’État à dix ans environ. Avant son entrée dans l’euro, un pays emprunte dans sa propre monnaie : l’écart comprend alors un risque de change.</span>');
    }
    dessiner(); relancer(zone, dessiner);
    var dates = [[1999, 1], [2012, 2], [2020, 12], [2026, 11]], idx = dates.map(function (d) { return (d[0] - p.debut) * 12 + d[1] - 1; });
    var det = document.createElement('details'); det.className = 'gc-donnees gc-serre';
    det.innerHTML = '<summary>Taux de tous les pays, en %</summary><table><thead><tr><th>Pays</th>' + idx.map(function (i) { return '<th>' + ('0' + (i % 12 + 1)).slice(-2) + '/' + (p.debut + Math.floor(i / 12)) + '</th>'; }).join('') + '</tr></thead><tbody>'
      + P.slice().sort(function (q, r) { return r.v[N - 1] - q.v[N - 1]; }).map(function (q) { return '<tr><td>' + q.nom + '</td>' + idx.map(function (i) { return '<td>' + (q.v[i] === null ? '–' : deux(q.v[i])) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    zone.appendChild(det);
  };

  /* ---------- les trois approches du PIB (5.1.1.1.1), 23 décembre 2026 : trois colonnes de même total, le terme retranché en hachures ---------- */
  G.troisPIB = function (zone, p) {
    var cad = Cadre(zone), A = p.approches, unite = 'e', sel = [0, 0], COL = [C.s2, C.s3, C.s1], id = 'tp' + Math.random().toString(36).slice(2, 8);
    var sepD = fr(0.5, 1).charAt(1), sepM = sepD === ',' ? '\u202f' : ',';
    function un(x) { var t = x.toFixed(1).split('.'); return t[0].replace(/\B(?=(\d{3})+(?!\d))/g, sepM) + sepD + t[1]; }
    function val(x) { return unite === 'e' ? un(x) : (x === p.pib ? '100' : un(100 * x / p.pib)) + '\u00a0%'; }
    function tous(a) { return a.blocs.concat([a.moins]); }
    cad.choix('Unité', [['e', 'Milliards d’euros'], ['p', '% du PIB']], unite, function (x) { unite = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var etroit = (cad.hote.clientWidth || 640) < 460, k = unite === 'e' ? 1 : 100 / p.pib, y1 = 4350 * k;
      var R = Repere(cad.hote, { x0: 0, x1: 3, y0: 0, y1: y1, H: etroit ? 640 : 540, xt: [], d: 8, yt: unite === 'e' ? [0, 1000, 2000, 3000, 4000] : [0, 25, 50, 75, 100, 125], fy: function (t) { return unite === 'e' ? un(t).slice(0, -2) : fr(t, 0) + ' %'; },
        aria: 'Trois décompositions du PIB de la France en 2025 : par la production, par la demande et par les revenus' });
      var defs = el('defs', {}, R.svg);
      A.forEach(function (a, i) { var h = el('pattern', { id: id + i, width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs); el('rect', { width: 6, height: 6, fill: C.fond }, h); el('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: COL[i], 'stroke-width': 2.4 }, h); });
      function bloc(i, j, b, x, w, bas, haut, retranche) {
        var X = R.X(x), L = R.X(x + w) - X, Y = R.Y(haut * k), H = Math.max(2, R.Y(bas * k) - Y - 1.5), actif = sel[0] === i && sel[1] === j;
        var g = el('g', { tabindex: 0, role: 'button', 'aria-label': b.n + ' : ' + val(b.v), style: 'cursor:pointer;outline:none' }, R.svg);
        el('rect', { x: X - 3, y: Math.min(Y, Y + H / 2 - 9), width: L + 6, height: Math.max(H, 18), fill: 'transparent' }, g);
        el('rect', { x: X, y: Y, width: L, height: H, rx: 2, fill: retranche ? 'url(#' + id + i + ')' : COL[i], 'fill-opacity': retranche ? 1 : [0.42, 0.24, 0.34, 0.16][j], stroke: COL[i], 'stroke-width': actif ? 2.4 : (retranche ? 1 : 0) }, g);
        function prendre() { if (sel[0] !== i || sel[1] !== j) { sel = [i, j]; dessiner(); } }
        g.addEventListener('click', prendre); g.addEventListener('focus', prendre);
        g.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse') prendre(); });
        var cx = X + L / 2, t;
        if (retranche) return;
        if (bas < p.pib && haut > p.pib) { Y = R.Y(p.pib * k); H = R.Y(bas * k) - Y; }   // le libellé reste sous le trait du PIB
        if (H > 36) {
          t = el('text', { x: cx, y: Y + H / 2 - 3, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600, fill: C.encre, 'pointer-events': 'none' }, g); t.textContent = b.s;
          t = el('text', { x: cx, y: Y + H / 2 + 14, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.encre, 'pointer-events': 'none' }, g); t.textContent = val(b.v);
        } else { t = el('text', { x: cx, y: Y + H / 2 + 4, 'text-anchor': 'middle', 'font-size': etroit ? 10.5 : 12, fill: C.encre, 'pointer-events': 'none' }, g); t.textContent = b.s + ' ' + val(b.v); }
      }
      A.forEach(function (a, i) {
        var bas = 0, x = i + 0.1, w = 0.58, t, m = a.moins;
        a.blocs.forEach(function (b, j) { bloc(i, j, b, x, w, bas, bas + b.v); bas += b.v; });
        bloc(i, a.blocs.length, m, x + w + 0.06, 0.18, p.pib, bas, true);
        t = el('text', { x: R.X(x + w + 0.24), y: R.Y(bas * k) - 7, 'text-anchor': 'end', 'font-size': 12, fill: C.encre }, R.svg); t.textContent = '− ' + m.s + ' ' + val(m.v);
        t = el('text', { x: R.X(i + 0.5), y: R.H - 28, 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 600, fill: COL[i] }, R.svg); t.textContent = a.nom;
        var f = a.blocs.map(function (b) { return b.s; }).join(' + ') + ' − ' + m.s, l = [f], c = f.length > 16 && etroit ? f.lastIndexOf(' + ') : -1;
        if (c > 0) l = [f.slice(0, c), f.slice(c + 1)];
        l.forEach(function (z, n) { t = el('text', { x: R.X(i + 0.5), y: R.H - 13 + 12 * n, 'text-anchor': 'middle', 'font-size': etroit ? 10.5 : 12.5, fill: C.gris }, R.svg); t.textContent = z; });
      });
      el('line', { x1: R.X(0), y1: R.Y(p.pib * k), x2: R.X(3), y2: R.Y(p.pib * k), stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '6 4', 'pointer-events': 'none' }, R.svg);
      var e = el('text', { x: R.X(0.1), y: R.Y(p.pib * k) - 26, 'text-anchor': 'start', 'font-size': 14, 'font-weight': 700, fill: C.encre }, R.svg); e.textContent = 'PIB ' + val(p.pib);
      var b = tous(A[sel[0]])[sel[1]];
      function egalite(a) { return a.blocs.map(function (q) { return val(q.v); }).join(' + ') + ' − ' + val(a.moins.v) + ' = <b>' + val(p.pib) + '</b>'; }
      cad.cotes('<span><em>' + b.s + '</em> ' + b.n + ' : <b>' + un(b.v) + ' milliards d’euros</b>, soit ' + un(100 * b.v / p.pib) + ' % du PIB' + (b.d.length ? ' (' + b.d.map(function (d) { return d[0] + ' ' + un(d[1]); }).join(' ; ') + ')' : '') + '</span>'
        + A.map(function (a) { return '<span><em>' + a.nom + '</em> ' + egalite(a) + '</span>'; }).join('')
        + '<span class="gc-regime">Chaque colonne additionne tous les termes positifs ; la partie hachurée est retranchée, et les trois calculs aboutissent au même PIB, aux arrondis près. Prix courants, compte provisoire.</span>');
    }
    dessiner(); relancer(zone, dessiner);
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
        q.court.forEach(function (ligne, l) { R.etiquette(mil, ymax, ligne, { anchor: 'middle', dy: 14 + 13 * l + (R.etroit && i % 2 === 0 ? 28 : 0), taille: R.etroit ? 10 : 11.5, col: C.gris, fond: false, gras: l === 0 }); });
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
      { k: 'beta', lab: 'Sensibilité de la demande au prix $β', min: 0.8, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'delta', lab: 'Sensibilité de l’offre au prix $δ', min: 0.5, max: 1.2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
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
      var rng = Pa - Pw, y0 = Math.max(0, Pw - 1.3 * rng), xm = Math.max(Qd, Qs) * 1.28, ym = Pa + 1.3 * rng;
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
      cad.legende([{ nom: 'gain des producteurs $a', col: C.s2 }, { nom: 'pertes sèches $b$ et $d', col: C.s1 }, { nom: nomC + ' $c', col: colC }]);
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
      var px = v.px, py = v.py, Rv = v.R, al = v.al, XM = Math.max(64, Math.min(78, Rv / px * 1.04)), YM = Math.max(64, Math.min(78, Rv / py * 1.04));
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
      var R = Repere(cad.hote, { x0: 0, x1: TX, y0: 0, y1: TY, iso: 480, xt: [2, 4, 6, 8, 10, 12], yt: [2, 4, 6, 8, 10, 12], lx: 'bien $x$ de A (B : depuis la droite)', ly: 'bien $y$ de A', aria: 'Boîte d’Edgeworth : dotation, courbes d’indifférence, lentille des échanges mutuellement avantageux, courbe des contrats et équilibre concurrentiel' });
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
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: 0, y1: 1, iso: 470, xt: [0, 0.25, 0.5, 0.75, 1], yt: [0, 0.25, 0.5, 0.75, 1], fx: function (x) { return fr(x, 2); }, fy: function (y) { return fr(y, 2); },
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
      var ymax = Math.max(180, (Math.ceil(Math.max.apply(null, traj.map(function (y) { return 100 * y; })) / 20) * 20 + 20));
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

  /* ---------- offre et demande agrégées, AS/AD (5.3.2.3) ---------- */
  G.asad = function (zone, p) {
    var cad = Cadre(zone), sc = p.sc || 'demande';
    cad.choix('Scénario', [['demande', 'Relance budgétaire'], ['monnaie', 'Expansion monétaire'], ['offre', 'Choc d’offre négatif'], ['accommode', 'Choc d’offre accommodé par la demande']], sc, function (x) { G.asad(zone, Object.assign({}, p, { sc: x })); });
    var dep = { demande: [4, 0, 25], monnaie: [0, 10, 25], offre: [0, 0, 32], accommode: [1.5, 0, 32] }[sc];
    var v = cad.curseurs([
      { k: 'g', lab: 'Dépenses publiques, variation $dG', min: -5, max: 5, step: 0.5, val: dep[0], f: function (x) { return signe(x, 1); } },
      { k: 'm', lab: 'Masse monétaire, variation $dM/M', min: -10, max: 10, step: 1, val: dep[1], f: function (x) { return signe(x, 0) + ' %'; } },
      { k: 'mu', lab: 'Taux de marge des entreprises $μ', min: 18, max: 35, step: 1, val: dep[2], f: function (x) { return fr(x, 0) + ' %'; } },
      { k: 'al', lab: 'Réaction des salaires au chômage $|F_{u}|', min: 1.5, max: 10, step: 0.5, val: 2.5, f: function (x) { return fr(x, 1); } },
      { k: 't', lab: 'Révisions successives des anticipations $P^{e}', min: 0, max: 10, step: 1, val: 0, f: function (x) { return x === 0 ? 'aucune (court terme)' : fr(x, 0); } }
    ], dessiner);
    var L = 100, Y0 = 92, A = 62, B = 30, KIS = 1.25, KEYN = 2;   // AD : Y = A + 1,25 dG + 30 (M/P) ; équilibre initial Y = 92, P = 1
    function AS(pe, mu, al) { return function (y) { return pe * (1 + mu) * (0.8 + al * (y - Y0) / 100); }; }
    function AD(g, m) { return function (y) { var d = y - A - KIS * g; return d > 0.5 ? B * (1 + m) / d : null; }; }
    function croise(f, h, a) { var b0 = a + 0.6, b1 = 130, k, c; for (k = 0; k < 80; k++) { c = (b0 + b1) / 2; if (f(c) < h(c)) b0 = c; else b1 = c; } return (b0 + b1) / 2; }
    function dessiner() {
      cad.vider();
      var g = v.g, m = v.m / 100, mu = v.mu / 100, al = v.al;
      var Yn = Y0 + 100 * (1 / (1 + mu) - 0.8) / al, pe = 1, traj = [], k, y, pr, ad = AD(g, m);
      for (k = 0; k <= v.t; k++) { y = croise(AS(pe, mu, al), ad, A + KIS * g); pr = AS(pe, mu, al)(y); traj.push([y, pr]); if (k < v.t) pe = pr; }
      var ct = traj[0], fin = traj[traj.length - 1], as = AS(pe, mu, al), choc = g !== 0 || m !== 0 || Math.abs(mu - 0.25) > 1e-9;
      var pc = function (f) { return function (x) { var z = f(x); return z === null ? null : 100 * z; }; };
      var haut = Math.max(150, Math.ceil(100 * fin[1] / 10) * 10 + 20), bas = Math.min(70, Math.floor(100 * fin[1] / 10) * 10 - 10);
      var R = Repere(cad.hote, { x0: 80, x1: 102, y0: bas, y1: haut, H: p.H || 420, lx: 'production $Y$ (100 = tous les actifs employés)', ly: 'niveau général des prix $P$ (départ = 100)', aria: 'Modèle AS/AD : offre agrégée, demande agrégée et production naturelle, avant et après un choc' });
      if (choc || v.t > 0) {
        R.courbe(pc(AD(0, 0)), 80, 102, { stroke: C.s2, 'stroke-width': 1.6, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.55 });
        R.courbe(pc(AS(1, 0.25, al)), 80, 102, { stroke: C.s3, 'stroke-width': 1.6, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.55 }, 2);
      }
      R.segment(Yn, bas, Yn, haut, { stroke: C.axe, 'stroke-width': 1.6, 'stroke-dasharray': '2 4' });
      R.courbe(pc(ad), 80, 102, { stroke: C.s2, 'stroke-width': 2.8 });
      R.courbe(pc(as), 80, 102, { stroke: C.s3, 'stroke-width': 2.8 }, 2);
      R.etiquette(Yn, haut, '$Y_{n}', { dx: 5, dy: 16, taille: 13, col: C.axe });
      var xd = 101, xs = 101; while (pc(as)(xs) > haut - 6 && xs > 81) xs -= 0.25;
      R.etiquette(xd, pc(ad)(xd), 'AD', { anchor: 'end', dy: -8, gras: true, col: C.s2, taille: 14 });
      R.etiquette(xs, pc(as)(xs), 'AS', { anchor: 'end', dx: -8, dy: -4, gras: true, col: C.s3, taille: 14 });
      if (choc) { R.point(Y0, 100, C.gris, 5); R.etiquette(Y0, 100, '$E_{0}', { dx: -8, dy: 18, anchor: 'end', taille: 13, col: C.gris }); }
      for (k = 0; k < traj.length - 1; k++) R.point(traj[k][0], 100 * traj[k][1], C.s1, 3.5, true);
      R.guide(fin[0], 100 * fin[1], null, null, C.pale);
      R.point(fin[0], 100 * fin[1], C.s1, 6.5);
      R.etiquette(fin[0], 100 * fin[1], choc ? '$E_{1}' : '$E', { dx: 9, dy: -8, gras: true, taille: 13, col: C.s1 });
      cad.legende([{ nom: 'offre agrégée AS', col: C.s3 }, { nom: 'demande agrégée AD', col: C.s2 }, { nom: 'production naturelle $Y_{n}', col: C.axe, tirets: true }].concat(choc || v.t > 0 ? [{ nom: 'courbes de départ', col: C.pale, tirets: true }] : []));
      var dY = fin[0] - Y0, dP = 100 * (fin[1] - 1), t = '<span><em>Production</em> 92 → <b>' + fr(fin[0], 1) + '</b> (' + signe(dY, 1) + ')</span><span><em>Prix</em> 100 → <b>' + fr(100 * fin[1], 1) + '</b> (' + signe(dP, 1) + ' %)</span>'
        + '<span><em>Chômage</em> 8 % → <b>' + fr(100 - fin[0], 1) + ' %</b> ; <em>chômage d’équilibre</em> ' + htmlMath('$u_{n}') + ' = ' + fr(100 - Yn, 1) + ' %</span>';
      if (g !== 0 && m === 0 && Math.abs(mu - 0.25) < 1e-9 && v.t === 0) t += '<span><em>Multiplicateur</em> ' + htmlMath('$dY/dG') + ' = <b>' + fr(dY / g, 2) + '</b>, contre ' + fr(KIS, 2) + ' à prix fixes (IS/LM) et ' + fr(KEYN, 0) + ' sans éviction (1/' + htmlMath('$D') + ')</span>';
      var reg, dem = g !== 0 || m !== 0, off = Math.abs(mu - 0.25) > 1e-9, ecart = Math.abs(fin[0] - Yn) < 0.15;
      if (!choc) reg = 'Sans choc, l’économie est à sa production naturelle : les prix réalisés sont les prix anticipés et les anticipations n’ont aucune raison de changer.';
      else if (v.t === 0) {
        if (dem && !off) reg = 'Choc de demande : AD se déplace, et la production et les prix varient dans le même sens. Une partie du choc se perd en variation des prix, d’autant plus que AS est pentue ; augmentez la réaction des salaires au chômage pour l’observer.';
        else if (off && !dem) reg = (mu > 0.25 ? 'Choc d’offre négatif : AS se déplace vers le haut, les prix montent et la production baisse. C’est la stagflation. ' : 'Choc d’offre favorable : AS se déplace vers le bas, les prix baissent et la production augmente. ') + 'La production naturelle se déplace aussi, puisque la marge des entreprises modifie le salaire réel et le chômage d’équilibre.';
        else reg = 'Choc d’offre et politique de demande combinés : ' + (fin[0] > Y0 + 0.4 ? 'le soutien de la demande porte la production au-dessus de son niveau de départ, mais s’ajoute à la hausse des prix.' : (fin[0] > Y0 - 0.4 ? 'le soutien de la demande maintient la production à son niveau de départ, au prix d’une hausse des prix plus forte.' : 'la production reste inférieure à son niveau de départ.')) + ' Un seul instrument ne peut atteindre les deux objectifs.';
        reg += ' Faites ensuite réviser les anticipations.';
      } else if (ecart) reg = 'Les anticipations ont rejoint les prix : la production est revenue à son niveau naturel ' + htmlMath('$Y_{n}') + ' = ' + fr(Yn, 1) + '. ' + (dem && !off ? 'Le choc de demande n’a plus d’effet sur l’activité, seulement sur les prix : la courbe d’offre de moyen terme est verticale.' : (off && !dem ? 'La perte de production due au choc d’offre est durable, parce que la production naturelle elle-même a changé.' : 'Le soutien de la demande n’a fait qu’élever les prix : la production s’établit à son nouveau niveau naturel.'));
      else reg = 'Les prix réalisés diffèrent encore des prix anticipés : les salaires sont renégociés, AS se déplace et la production se rapproche de son niveau naturel ' + htmlMath('$Y_{n}') + ' = ' + fr(Yn, 1) + '. Les petits cercles marquent les équilibres successifs.';
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Valeurs illustratives, sans rapport avec une économie réelle.</span>');
      R.survol([{ nom: 'AD', f: pc(ad), col: C.s2, fv: function (x) { return fr(x, 1); } }, { nom: 'AS', f: pc(as), col: C.s3, fv: function (x) { return fr(x, 1); } }], { fx: function (x) { return htmlMath('$Y') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- croissance et inflation en France : lire les chocs dans les données (5.3.2.3) ---------- */
  G.chocs = function (zone, p) {
    var cad = Cadre(zone), an0 = p.debut, pib = p.pib, inf = p.inflation, N = pib.length;
    var EP = [
      ['tout', '1970-2025, vue d’ensemble', null],
      ['p1', '1973-1975 : premier choc pétrolier', [1973, 1975], 'Le prix du pétrole a quadruplé entre octobre 1973 et janvier 1974.'],
      ['p2', '1979-1981 : second choc pétrolier', [1979, 1981], 'Le prix du pétrole remonte après la révolution iranienne.'],
      ['d1', '1991-1993 : récession européenne', [1991, 1993], 'Les taux d’intérêt européens sont élevés après la réunification allemande.'],
      ['f1', '2007-2009 : crise financière', [2007, 2009], 'La hausse des matières premières avait porté l’inflation à 2,8 % en 2008, avant que la demande ne s’effondre.'],
      ['c1', '2019-2020 : crise sanitaire', [2019, 2020], 'Les fermetures administratives ont contraint l’offre et la demande à la fois : la baisse de l’inflation indique seulement que l’effet sur la demande l’a emporté dans l’indice des prix.'],
      ['e1', '2021-2023 : choc énergétique', [2021, 2023], 'La croissance de 2021 est un rebond après la récession de 2020 : une partie du ralentissement est mécanique.']
    ];
    var ep = p.ep || 'e1';
    cad.choix('Épisode', EP.map(function (e) { return [e[0], e[1]]; }), ep, function (x) { G.chocs(zone, Object.assign({}, p, { ep: x })); });
    var e = EP.filter(function (x) { return x[0] === ep; })[0], per = e[2];
    var val = function (s) { return function (x) { var i = Math.round(x) - an0; return i >= 0 && i < N ? s[i] : null; }; };
    function dessiner() {
      cad.vider();
      var a = per ? Math.max(an0, per[0] - 5) : an0, b = per ? Math.min(an0 + N - 1, per[1] + 5) : an0 + N - 1;
      var sg = function (y) { return signe(y, 1) + ' %'; };
      var R = Repere(cad.hote, { x0: a, x1: b, y0: -8, y1: 14, H: p.H || 380, lx: 'années', ly: '% par an', aria: 'Croissance du PIB en volume et inflation en France de 1970 à 2025', fx: function (x) { return String(Math.round(x)); }, fy: function (y) { return fr(y, 0); }, yt: [-8, -4, 0, 4, 8, 12] });
      if (per) R.aire(function () { return 14; }, function () { return -8; }, per[0], per[1], C.s3, 0.12);
      var pts = function (s) { return s.map(function (y, i) { return [an0 + i, y]; }).filter(function (q) { return q[0] >= a && q[0] <= b; }); };
      R.chemin(pts(inf), { stroke: C.s1, 'stroke-width': 2.4 });
      R.chemin(pts(pib), { stroke: C.s2, 'stroke-width': 2.4 });
      var com;
      if (per) {
        [[pib, C.s2], [inf, C.s1]].forEach(function (s) { per.forEach(function (x) { R.point(x, val(s[0])(x), s[1], 5); }); });
        var g0 = val(pib)(per[0]), g1 = val(pib)(per[1]), i0 = val(inf)(per[0]), i1 = val(inf)(per[1]), offre = (g1 - g0) * (i1 - i0) < 0;
        com = '<span><em>Croissance du PIB</em> ' + fr(g0, 1) + ' % en ' + per[0] + ' → <b>' + fr(g1, 1) + ' %</b> en ' + per[1] + '</span><span><em>Inflation</em> ' + fr(i0, 1) + ' % → <b>' + fr(i1, 1) + ' %</b></span>'
          + '<span class="gc-regime">' + (offre ? 'La croissance et l’inflation varient en sens contraire : c’est la signature d’un choc d’offre, AS se déplaçant vers le haut.' : 'La croissance et l’inflation baissent ensemble : c’est la signature d’un choc de demande, AD se déplaçant vers la gauche.') + ' ' + e[3] + '</span>';
      } else {
        com = '<span class="gc-regime">Quand les deux courbes s’écartent en sens contraire, le modèle AS/AD conduit à chercher un choc d’offre ; quand elles bougent ensemble, un choc de demande. Choisissez un épisode pour appliquer ce critère, qui oriente le diagnostic sans suffire à l’établir.</span>';
      }
      cad.legende([{ nom: 'croissance du PIB en volume', col: C.s2 }, { nom: 'inflation (prix à la consommation, moyenne annuelle)', col: C.s1 }]);
      cad.cotes(com);
      R.survol([{ nom: 'croissance du PIB', f: val(pib), col: C.s2, fv: sg }, { nom: 'inflation', f: val(inf), col: C.s1, fv: sg }], { pas: 1, fx: function (x) { return String(Math.round(x)); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- modèle d'appariement et courbe de Beveridge (5.3.3.2) ---------- */
  G.beveridge = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'p', lab: 'Productivité d’un emploi $p$ (conjoncture)', min: 85, max: 115, step: 1, val: 94, f: function (x) { return fr(x, 0); } },
      { k: 's', lab: 'Taux mensuel de destruction des emplois $s', min: 1, max: 4, step: 0.1, val: 2, f: function (x) { return fr(x, 1) + ' %'; } },
      { k: 'm', lab: 'Efficacité de l’appariement $m_{0}$ (départ = 100)', min: 60, max: 140, step: 5, val: 100, f: function (x) { return fr(x, 0); } },
      { k: 'z', lab: 'Revenu hors emploi $z$ (allocations, loisir)', min: 50, max: 80, step: 1, val: 70, f: function (x) { return fr(x, 0); } },
      { k: 'ga', lab: 'Pouvoir de négociation des salariés $γ', min: 0.3, max: 0.7, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    var U0 = 0.081, T0 = 0.4358 / 2.6, S0 = 0.02, M0 = S0 * (1 - U0) / U0 / Math.sqrt(T0), RI = 0.004;   // calage : 8,1 % de chômage, 435 800 emplois vacants pour 2,6 millions de chômeurs
    var CV = 0.5 * 0.3 / (0.5 * T0 + (RI + S0) * Math.sqrt(T0) / M0);
    function tension(pp, s, m0, z, ga) {   // (1 − γ)(p − z) = γcθ + (r + s) c / q(θ), avec q(θ) = m0 θ^(−1/2)
      if (pp <= z) return 0;
      var a = 0, b = 20, k, t; for (k = 0; k < 80; k++) { t = (a + b) / 2; if (ga * CV * t + (RI + s) * CV * Math.sqrt(t) / m0 < (1 - ga) * (pp - z)) a = t; else b = t; } return (a + b) / 2;
    }
    function bev(s, m0) { return function (x) { var u = x / 100; return u <= 0.004 ? null : 100 * Math.pow(s * (1 - u) / m0, 2) / u; }; }
    function dessiner() {
      cad.vider();
      var s = v.s / 100, m0 = M0 * v.m / 100, th = tension(v.p / 100, s, m0, v.z / 100, v.ga), f = m0 * Math.sqrt(th), u = s / (s + f), vac = th * u;
      var XM = u > 0.155 ? Math.min(40, Math.ceil(100 * u / 5) * 5 + 5) : 18, YM = Math.max(3, Math.ceil(100 * vac) + 1);
      var chg = Math.abs(v.p - 100) + Math.abs(v.s - 2) + Math.abs(v.m - 100) + Math.abs(v.z - 70) + Math.abs(v.ga - 0.5) > 1e-9, courbe = Math.abs(v.s - 2) + Math.abs(v.m - 100) > 1e-9;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 410, lx: 'taux de chômage $u$, en %', ly: 'emplois vacants $v$, en % de la population active', aria: 'Courbe de Beveridge et droite de création d’emplois du modèle d’appariement' });
      if (courbe) R.courbe(bev(S0, M0), 0.5, XM, { stroke: C.s2, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 });
      if (Math.abs(th - T0) > 1e-3) R.courbe(function (x) { return T0 * x; }, 0, XM, { stroke: C.s3, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 }, 2);
      R.courbe(bev(s, m0), 0.5, XM, { stroke: C.s2, 'stroke-width': 2.8 }, 400);
      R.courbe(function (x) { return th * x; }, 0, XM, { stroke: C.s3, 'stroke-width': 2.8 }, 2);
      var xb = XM * 0.96; R.etiquette(xb, bev(s, m0)(xb), 'courbe de Beveridge', { anchor: 'end', dy: 17, taille: 12, col: C.s2 });
      var xr = Math.min(XM * 0.62, 0.8 * YM / Math.max(th, 0.001)); if (!R.etroit) R.etiquette(xr, th * xr, 'création d’emplois : $v$ = $θu', { dx: 6, dy: 24, taille: 12, col: C.s3 });
      if (chg) { R.point(100 * U0, 100 * U0 * T0, C.gris, 5); R.etiquette(100 * U0, 100 * U0 * T0, 'France, début 2026', { dx: 8, dy: -8, taille: 12, col: C.gris }); }
      R.guide(100 * u, 100 * vac, null, null, C.pale); R.point(100 * u, 100 * vac, C.s1, 6.5);
      cad.legende([{ nom: 'courbe de Beveridge (flux d’entrées et de sorties égaux)', col: C.s2 }, { nom: 'création d’emplois (profit nul des vacances)', col: C.s3 }].concat(chg ? [{ nom: 'situation de départ', col: C.pale, tirets: true }] : []));
      var t = '<span><em>Tension</em> ' + htmlMath('$θ$ = $v$/$u') + ' : ' + fr(T0, 2) + ' → <b>' + fr(th, 2) + '</b></span><span><em>Chômage d’équilibre</em> 8,1 % → <b>' + fr(100 * u, 1) + ' %</b></span><span><em>Durée moyenne du chômage</em> ' + htmlMath('1/$f$($θ$)') + ' : <b>' + fr(1 / f, 1) + ' mois</b></span>';
      var reg;
      if (!chg) reg = 'Point de départ calé sur la France du premier trimestre 2026 : 8,1 % de chômage et environ 17 emplois vacants pour 100 chômeurs.';
      else if (!courbe) reg = th < T0 ? 'La courbe de Beveridge n’a pas bougé : les entreprises ouvrent moins de postes, la tension baisse et le chômage monte le long de la courbe. ' + (v.p < 100 ? 'C’est le mouvement d’une récession.' : 'Un revenu hors emploi ou un pouvoir de négociation plus élevés augmentent les salaires et découragent l’ouverture de postes.')
        : 'La courbe de Beveridge n’a pas bougé : les entreprises ouvrent davantage de postes, la tension monte et le chômage baisse le long de la courbe, comme dans une reprise.';
      else reg = (s / m0 > S0 / M0 ? 'La courbe de Beveridge s’est déplacée vers l’extérieur : à nombre égal d’emplois vacants, le chômage est plus élevé. ' : 'La courbe de Beveridge s’est déplacée vers l’intérieur : à nombre égal d’emplois vacants, le chômage est plus faible. ') + 'Un tel déplacement signale un changement structurel : destructions d’emplois plus ou moins fréquentes, appariement plus ou moins efficace.';
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Hypothèses : ' + htmlMath('$η') + ' = 0,5, taux de destruction de 2 % par mois au départ, productivité de départ 100.</span>');
      R.survol([{ nom: 'emplois vacants, courbe de Beveridge', f: bev(s, m0), col: C.s2, fv: function (x) { return fr(x, 2) + ' %'; } }, { nom: 'création d’emplois', f: function (x) { return th * x; }, col: C.s3, fv: function (x) { return fr(x, 2) + ' %'; } }], { fx: function (x) { return 'chômage ' + fr(x, 1) + ' %'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- oscillateur de Samuelson (5.2.2.2) ---------- */
  G.oscillateur = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'traj';
    cad.choix('Afficher', [['traj', 'Trajectoire du revenu'], ['plan', 'Les quatre régimes selon c et v']], mode, function (x) { G.oscillateur(zone, Object.assign({}, p, { mode: x, c: v.c, v: v.v })); });
    var v = cad.curseurs([
      { k: 'c', lab: 'Propension à consommer $c', min: 0.1, max: 0.95, step: 0.05, val: p.c || 0.6, f: function (x) { return fr(x, 2); } },
      { k: 'v', lab: 'Coefficient d’accélération $v', min: 0.05, max: 1.6, step: 0.05, val: p.v || 0.8, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var c = v.c, a = v.v, osc = (c + a) * (c + a) < 4 * a - 1e-12, stable = a < 1 - 1e-9, limite = Math.abs(a - 1) < 1e-9, R, k;
      if (mode === 'traj') {
        var N = 40, Y = [100, 110];
        for (k = 2; k <= N; k++) Y.push(c * Y[k - 1] + a * (Y[k - 1] - Y[k - 2]) + 100 * (1 - c));
        var ec = Math.max.apply(null, Y.map(function (y) { return Math.abs(y - 100); })), E = Math.min(60, Math.max(12, Math.ceil(ec / 4) * 4 + 2));
        R = Repere(cad.hote, { x0: 0, x1: N, y0: 100 - E, y1: 100 + E, H: p.H || 380, lx: 'périodes', ly: 'revenu $Y_{t}$ (revenu stationnaire = 100)', aria: 'Trajectoire du revenu dans l’oscillateur de Samuelson après un choc' });
        R.segment(0, 100, N, 100, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
        R.chemin(Y.map(function (y, i) { return [i, y]; }), { stroke: C.s1, 'stroke-width': 2.4 });
        Y.forEach(function (y, i) { if (Math.abs(y - 100) <= E) R.point(i, y, C.s1, 3); });
        R.etiquette(N, 100, '$Y^{*}', { anchor: 'end', dy: -7, taille: 13, col: C.gris });
        cad.legende([]);
        R.survol([{ nom: 'revenu', f: function (x) { return Y[Math.max(0, Math.min(N, Math.round(x)))]; }, col: C.s1, fv: function (x) { return fr(x, 1); } }], { pas: 1, fx: function (x) { return 'période ' + fr(x, 0); } });
      } else {
        R = Repere(cad.hote, { x0: 0, x1: 1.6, y0: 0, y1: 1, H: p.H || 380, lx: 'coefficient d’accélération $v', ly: 'propension à consommer $c', aria: 'Régimes de l’oscillateur de Samuelson selon la propension à consommer et le coefficient d’accélération' });
        var fr0 = function (x) { return Math.max(0, Math.min(1, 2 * Math.sqrt(x) - x)); };
        R.aire(fr0, function () { return 0; }, 0, 1, C.s2, 0.14); R.aire(function () { return 1; }, fr0, 0, 1, C.s3, 0.12);
        R.aire(fr0, function () { return 0; }, 1, 1.6, C.s1, 0.16); R.aire(function () { return 1; }, fr0, 1, 1.6, C.pale, 0.22);
        R.courbe(fr0, 0, 1.6, { stroke: C.axe, 'stroke-width': 1.8 }, 300); R.segment(1, 0, 1, 1, { stroke: C.axe, 'stroke-width': 1.8 });
        R.etiquette(0.55, 0.3, 'oscillations amorties', { anchor: 'middle', taille: 12, col: C.encre }); R.etiquette(0.04, 0.9, 'retour sans oscillation', { taille: 12, col: C.encre });
        R.etiquette(1.3, 0.3, 'oscillations explosives', { anchor: 'middle', taille: 12, col: C.encre }); R.etiquette(1.58, 0.985, 'divergence', { anchor: 'end', dy: 12, taille: 12, col: C.encre });
        R.point(a, c, C.s1, 7); cad.legende([]);
      }
      var t = '<span><em>Critère d’oscillation</em> ' + htmlMath('($c$ + $v$)^{2}') + ' = <b>' + fr((c + a) * (c + a), 2) + '</b> ' + (osc ? '&lt;' : '≥') + ' ' + htmlMath('4$v') + ' = ' + fr(4 * a, 2) + '</span>';
      if (osc) { var w = Math.acos((c + a) / (2 * Math.sqrt(a))); t += '<span><em>Période</em> <b>' + fr(2 * Math.PI / w, 1) + '</b> ; <em>amplitude</em> multipliée par ' + htmlMath('√$v') + ' = <b>' + fr(Math.sqrt(a), 2) + '</b> à chaque période</span>'; }
      var reg = limite ? 'Cas limite ' + htmlMath('$v') + ' = 1 : les oscillations se répètent sans s’amortir ni s’amplifier. Le moindre écart du paramètre fait disparaître ce cycle entretenu, qui ne peut donc expliquer à lui seul la permanence des fluctuations.'
        : (osc ? (stable ? 'Oscillations amorties : le multiplicateur et l’accélérateur transforment un choc unique en cycle, mais ce cycle s’éteint. Des chocs répétés sont nécessaires pour l’entretenir.' : 'Oscillations explosives : l’investissement réagit si fortement à la variation de la demande que chaque cycle est plus ample que le précédent. Il faudrait un plafond de capacités et un plancher de demande pour les contenir.')
          : (stable ? 'Retour sans oscillation : l’accélérateur est trop faible pour faire dépasser au revenu sa position d’équilibre.' : 'Divergence sans oscillation : le revenu s’éloigne de l’équilibre sans se retourner.'));
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Le revenu, à l’équilibre de 100, est porté à 110 à la période 1.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- équilibre d'un régime de retraite par répartition (5.4.2.2) ---------- */
  G.repartition = function (zone, p) {
    var cad = Cadre(zone), an = p.an || '2070';
    cad.choix('Point de départ', [['2025', 'France en 2025'], ['2070', 'France en 2070, projection du COR']], an, function (x) { G.repartition(zone, Object.assign({}, p, { an: x })); });
    var D = { '2025': [30.6, 17.4, 54.6], '2070': [28.9, 22.1, 45.3] }, d = D[an], r0 = d[0] / d[1];
    var v = cad.curseurs([
      { k: 'n', lab: 'Cotisants, en millions $N_{a}', min: 24, max: 36, step: 0.1, val: d[0], f: function (x) { return fr(x, 1); } },
      { k: 'e', lab: 'Retraités, en millions $N_{r}', min: 12, max: 26, step: 0.1, val: d[1], f: function (x) { return fr(x, 1); } },
      { k: 'q', lab: 'Pension moyenne en % du revenu d’activité moyen $P/w', min: 30, max: 70, step: 0.1, val: d[2], f: function (x) { return fr(x, 1) + ' %'; } }
    ], dessiner);
    var t25 = 54.6 * 17.4 / 30.6;
    function dessiner() {
      cad.vider();
      var r = v.n / v.e, tau = v.q / r, f = function (x) { return v.q / x; };
      var R = Repere(cad.hote, { x0: 1, x1: 3, y0: 0, y1: 70, H: p.H || 390, lx: 'cotisants par retraité $N_{a}$/$N_{r}', ly: 'taux de cotisation d’équilibre $τ$, en %', aria: 'Taux de cotisation d’équilibre d’un régime par répartition selon le nombre de cotisants par retraité' });
      if (Math.abs(v.q - 54.6) > 0.05) R.courbe(function (x) { return 54.6 / x; }, 1, 3, { stroke: C.s2, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.65 });
      R.courbe(f, 1, 3, { stroke: C.s2, 'stroke-width': 2.8 });
      R.segment(1, t25, 3, t25, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot');
      R.etiquette(2.98, t25, 'taux d’équilibre de 2025 : ' + fr(t25, 1) + ' %', { anchor: 'end', dy: -6, taille: 12, col: C.gris });
      R.point(30.6 / 17.4, t25, C.gris, 5); R.etiquette(30.6 / 17.4, t25, '2025', { dy: 18, anchor: 'middle', taille: 12, col: C.gris });
      if (r >= 1 && r <= 3 && tau < 70) { R.guide(r, tau, null, null, C.pale); R.point(r, tau, C.s1, 6.5); }
      cad.legende([{ nom: 'taux de cotisation qui équilibre le régime', col: C.s2 }].concat(Math.abs(v.q - 54.6) > 0.05 ? [{ nom: 'même courbe avec la pension relative de 2025', col: C.s2, tirets: true }] : []));
      var cst = 54.6 / r, transfert = (t25 * v.n * 1 - v.q * v.e) / (-(t25 + v.q));   // retraités à transformer en cotisants pour revenir au taux de 2025
      var t = '<span><em>Cotisants par retraité</em> <b>' + fr(r, 2) + '</b></span><span><em>Taux d’équilibre</em> ' + htmlMath('$τ$ = ($P$/$w$) × ($N_{r}$/$N_{a}$)') + ' = <b>' + fr(tau, 1) + ' %</b>, contre ' + fr(t25, 1) + ' % en 2025</span>';
      var reg;
      if (Math.abs(tau - t25) < 0.3) reg = 'Le régime s’équilibre au même taux qu’en 2025.';
      else if (tau > t25) reg = 'Pour s’en tenir au taux de 2025, il faudrait ramener la pension relative à ' + fr(t25 * r, 1) + ' %, ou reporter les départs de façon que ' + fr(transfert, 1) + ' million' + (transfert >= 2 ? 's' : '') + ' de retraités deviennent cotisants.' + (v.q < 54.5 ? ' La baisse de la pension relative fait déjà une partie de l’ajustement : au niveau de 2025, le taux d’équilibre atteindrait ' + fr(cst, 1) + ' %.' : '');
      else reg = 'Le taux d’équilibre est inférieur à celui de 2025 : le régime dégage une marge, qui peut financer des pensions plus élevées, des départs plus précoces ou des cotisations plus faibles.';
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Le calcul suppose un régime financé par les seules cotisations ; le système français reçoit aussi des impôts et des transferts.</span>');
      R.survol([{ nom: 'taux d’équilibre', f: f, col: C.s2, fv: function (x) { return fr(x, 1) + ' %'; } }], { fx: function (x) { return fr(x, 2) + ' cotisant' + (x >= 2 ? 's' : '') + ' par retraité'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- barème de l'impôt sur le revenu : taux moyen et taux marginal (5.3.1.2) ---------- */
  G.bareme = function (zone, p) {
    var cad = Cadre(zone), S = p.seuils, T = p.taux;
    var eu = function (x) { return fr(x, 0) + ' €'; };
    var v = cad.curseurs([
      { k: 'r', lab: 'Revenu imposable par part $R', min: 0, max: 200000, step: 500, val: 40000, f: eu },
      { k: 'd', lab: 'Augmentation du revenu $ΔR', min: 0, max: 50000, step: 500, val: 0, f: eu }
    ], dessiner);
    function imp(x) { var s = 0, k; for (k = 0; k < S.length; k++) { var h = k + 1 < S.length ? S[k + 1] : Infinity; if (x > S[k]) s += T[k] / 100 * (Math.min(x, h) - S[k]); } return s; }
    function marg(x) { var k = S.length - 1; while (k > 0 && x <= S[k]) k--; return T[k]; }
    function moy(x) { return x > 0 ? 100 * imp(x) / x : 0; }
    function dessiner() {
      cad.vider();
      var r = v.r, r1 = r + v.d, XM = 250000;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: 50, H: p.H || 390, lx: 'revenu imposable par part, en milliers d’euros', ly: 'taux, en %', aria: 'Taux marginal et taux moyen de l’impôt sur le revenu selon le revenu imposable', fx: function (x) { return fr(x / 1000, 0); }, fy: function (y) { return fr(y, 0); } });
      if (r > 0) R.aire(marg, function () { return 0; }, 0, r, C.s2, 0.12);
      if (v.d > 0) R.aire(marg, function () { return 0; }, r, r1, C.s3, 0.3);
      var pts = []; S.forEach(function (s, k) { pts.push([s, T[k]], [k + 1 < S.length ? S[k + 1] : XM, T[k]]); });
      R.chemin(pts, { stroke: C.s2, 'stroke-width': 2.6 });
      R.courbe(moy, 1, XM, { stroke: C.s1, 'stroke-width': 2.6 }, 500);
      R.guide(r1, moy(r1), null, null, C.pale); R.point(r1, moy(r1), C.s1, 6); R.point(r1, marg(r1), C.s2, 6);
      cad.legende([{ nom: 'taux marginal (dernier euro)', col: C.s2 }, { nom: 'taux moyen (impôt sur revenu)', col: C.s1 }]);
      var I0 = imp(r), I1 = imp(r1);
      var t = '<span><em>Impôt</em> <b>' + eu(I1) + '</b></span><span><em>Taux moyen</em> <b>' + fr(moy(r1), 1) + ' %</b> ; <em>taux marginal</em> <b>' + fr(marg(r1), 0) + ' %</b></span><span><em>Revenu après impôt</em> <b>' + eu(r1 - I1) + '</b></span>';
      var reg;
      if (v.d > 0) reg = 'Sur les ' + eu(v.d) + ' supplémentaires, l’impôt prend ' + eu(I1 - I0) + ' et il reste ' + eu(v.d - I1 + I0) + '. ' + (marg(r1) > marg(r) && r > 0 ? 'Le contribuable change de tranche, mais seule la partie de son revenu qui dépasse le seuil est imposée au nouveau taux : gagner davantage n’abaisse jamais le revenu après impôt.' : 'Le contribuable reste dans sa tranche.');
      else reg = 'L’impôt est la surface bleue : chaque fraction du revenu est imposée au taux de sa tranche. Le taux moyen reste donc toujours inférieur au taux marginal, vers lequel il tend quand le revenu augmente. Ajoutez une augmentation de revenu pour suivre un changement de tranche.';
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Barème appliqué en 2026 aux revenus de 2025, avant décote, réductions et contributions sur les hauts revenus.</span>');
      R.survol([{ nom: 'taux marginal', f: marg, col: C.s2, fv: function (x) { return fr(x, 0) + ' %'; } }, { nom: 'taux moyen', f: moy, col: C.s1, fv: function (x) { return fr(x, 1) + ' %'; } }], { pas: 500, fx: eu });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe de Laffer et coût marginal des fonds publics (5.3.1.2) ---------- */
  G.laffer = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Taux de l’impôt $t', min: 0, max: 98, step: 1, val: 45, f: function (x) { return fr(x, 0) + ' %'; } },
      { k: 'e', lab: 'Élasticité de l’assiette $e', min: 0.1, max: 3, step: 0.05, val: 0.25, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var e = v.e, t = v.t, rec = function (x) { return x * Math.pow(1 - x / 100, e); }, ts = 100 / (1 + e), mec = function (x) { return x; };
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 390, lx: 'taux de l’impôt $t$, en %', ly: 'recettes, en % de l’assiette sans impôt', aria: 'Courbe de Laffer : recettes fiscales selon le taux de l’impôt et l’élasticité de l’assiette' });
      R.courbe(mec, 0, 100, { stroke: C.pale, 'stroke-width': 1.7, 'stroke-dasharray': '6 5' }, 2);
      R.aire(mec, rec, 0, t, C.s3, 0.18);
      R.courbe(rec, 0, 100, { stroke: C.s1, 'stroke-width': 2.8 }, 400);
      R.segment(ts, 0, ts, rec(ts), { stroke: C.axe, 'stroke-width': 1.4, 'stroke-dasharray': '3 4' }, 'annot');
      R.point(ts, rec(ts), C.axe, 5, true); R.etiquette(ts, rec(ts), 'sommet $t^{*}$ = ' + fr(ts, 0) + ' %', { anchor: 'middle', dy: -11, taille: 12.5 });
      R.point(t, rec(t), C.s1, 6.5);
      cad.legende([{ nom: 'recettes', col: C.s1 }, { nom: 'recettes si l’assiette ne réagissait pas', col: C.pale, tirets: true }, { nom: 'recettes perdues par réduction de l’assiette', col: C.s3 }]);
      var x = t / 100, k = 1 - x * e / (1 - x);
      var tx = '<span><em>Recettes</em> <b>' + fr(rec(t), 1) + '</b> au lieu de ' + fr(t, 0) + ' à assiette inchangée ; <em>assiette</em> réduite de ' + fr(100 * (1 - Math.pow(1 - x, e)), 0) + ' %</span>';
      if (k > 1e-9) tx += '<span><em>Coût marginal des fonds publics</em> <b>' + fr(1 / k, 2) + ' €</b> par euro prélevé</span>';
      var reg = t < ts - 0.5 ? 'À gauche du sommet, relever le taux rapporte encore, mais chaque euro supplémentaire coûte davantage aux contribuables qu’il ne rapporte : une dépense publique n’est justifiée que si son bénéfice dépasse ce coût marginal.'
        : (t > ts + 0.5 ? 'À droite du sommet, l’assiette se réduit si fortement qu’une hausse du taux diminue les recettes : une baisse du taux augmenterait à la fois les recettes et le revenu des contribuables.' : 'Au sommet, une hausse du taux ne rapporte plus rien, et le coût marginal des fonds publics tend vers l’infini.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Tout dépend de l’élasticité : plus l’assiette réagit, plus le sommet se déplace vers la gauche, selon ' + htmlMath('$t^{*}$ = 1/(1 + $e$)') + '.</span>');
      R.survol([{ nom: 'recettes', f: rec, col: C.s1, fv: function (z) { return fr(z, 1); } }, { nom: 'à assiette inchangée', f: mec, col: C.pale, fv: function (z) { return fr(z, 0); } }], { pas: 1, fx: function (z) { return 'taux de ' + fr(z, 0) + ' %'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- trappe malthusienne (5.1.1.3) ---------- */
  G.malthus = function (zone, p) {
    var cad = Cadre(zone), sc = p.sc || 'peste';
    cad.choix('Scénario', [['peste', 'Choc de mortalité : la peste noire'], ['progres', 'Progrès technique isolé'], ['continu', 'Progrès technique continu']], sc, function (x) { G.malthus(zone, Object.assign({}, p, { sc: x })); });
    var defs = [{ k: 'a', lab: 'Part de la terre dans la production $α', min: 0.2, max: 0.7, step: 0.05, val: 0.4, f: function (x) { return fr(x, 2); } }];
    if (sc === 'peste') defs.push({ k: 'x', lab: 'Part de la population emportée', min: 5, max: 60, step: 5, val: 40, f: function (x) { return fr(x, 0) + '\u00a0%'; } });
    else defs.push({ k: 'x', lab: sc === 'progres' ? 'Gain de productivité, une seule fois' : 'Gain de productivité à chaque génération', min: 1, max: sc === 'progres' ? 60 : 30, step: 1, val: sc === 'progres' ? 30 : 5, f: function (x) { return fr(x, 0) + '\u00a0%'; } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var a = v.a, N = 14, n = [100, 100], w = [100, 100], A = 1, t;
      for (t = 1; t < N; t++) {
        // N(t+1)/N(t) = w(t)/w_s, avec w(t)/w_s = A(t) (100/N(t))^α
        if (sc === 'peste' && t === 1) { n[1] = 100 * (1 - v.x / 100); }
        if (sc === 'progres' && t === 1) A = 1 + v.x / 100;
        if (sc === 'continu') A *= 1 + v.x / 100;
        w[t] = 100 * A * Math.pow(100 / n[t], a);
        n[t + 1] = n[t] * w[t] / 100;
      }
      if (sc === 'continu') A *= 1 + v.x / 100;
      w[N] = 100 * A * Math.pow(100 / n[N], a);
      var tout = n.concat(w), hi = Math.min(400, Math.max(140, Math.ceil(Math.max.apply(null, tout) / 20) * 20 + 10)), lo = Math.max(0, Math.min(80, Math.floor(Math.min.apply(null, tout) / 20) * 20 - 10));
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: lo, y1: hi, H: p.H || 380, lx: 'générations', ly: 'indices, équilibre initial = 100', aria: 'Population et salaire réel dans le modèle de Malthus après un choc' });
      R.segment(0, 100, N, 100, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '4 4' });
      R.etiquette(N, 100, 'salaire de subsistance', { anchor: 'end', dy: 16, taille: 12, col: C.gris });
      R.chemin(n.map(function (y, i) { return [i, y]; }), { stroke: C.s2, 'stroke-width': 2.6 });
      R.chemin(w.map(function (y, i) { return [i, y]; }), { stroke: C.s1, 'stroke-width': 2.6 });
      n.forEach(function (y, i) { if (y <= hi) R.point(i, y, C.s2, 3); }); w.forEach(function (y, i) { if (y <= hi) R.point(i, y, C.s1, 3); });
      cad.legende([{ nom: 'population $N_{t}', col: C.s2 }, { nom: 'salaire réel $w_{t}', col: C.s1 }]);
      var demi = Math.log(2) / -Math.log(1 - a), tx, reg;
      if (sc === 'peste') {
        tx = '<span><em>Salaire au sommet</em> <b>' + signe(w[1] - 100, 0) + '\u00a0%</b></span><span><em>La moitié de l’écart est résorbée</em> en <b>' + fr(demi, 1) + ' génération' + (demi >= 2 ? 's' : '') + '</b></span>';
        reg = 'La mortalité raréfie le travail : les survivants disposent de plus de terre, leur salaire s’élève, puis la population se reconstitue et le ramène à la subsistance. Le gain est réel, mais il ne dure que quelques générations.';
      } else if (sc === 'progres') {
        tx = '<span><em>Population de long terme</em> <b>' + signe(100 * (Math.pow(1 + v.x / 100, 1 / a) - 1), 0) + '\u00a0%</b></span><span><em>Salaire de long terme</em> <b>inchangé</b></span>';
        reg = 'Le salaire augmente d’abord autant que la productivité, puis la population s’accroît et l’absorbe entièrement. Le progrès technique se convertit en nombre et non en niveau de vie : c’est la trappe malthusienne.';
      } else {
        var lim = 100 * Math.pow(1 + v.x / 100, 1 / a);
        tx = '<span><em>Salaire limite</em> <b>' + fr(lim, 0) + '</b> (subsistance = 100)</span><span><em>Croissance de la population à terme</em> <b>' + fr(lim - 100, 1) + '\u00a0%</b> par génération</span>';
        reg = 'Avec un progrès continu, le salaire se fixe au-dessus de la subsistance, mais il cesse d’augmenter : seul le nombre des hommes croît. La croissance du niveau de vie suppose que la fécondité ne réponde plus au revenu, ce qu’a apporté la transition démographique.';
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'population', f: function (x) { return n[Math.round(x)]; }, col: C.s2, fv: function (y) { return fr(y, 0); } }, { nom: 'salaire réel', f: function (x) { return w[Math.round(x)]; }, col: C.s1, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'génération ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- PIB par habitant depuis 1820, base Maddison (5.1.1.3) ---------- */
  G.longue = function (zone, p) {
    var DE = { 'France': 'de la France', 'Royaume-Uni': 'du Royaume-Uni', 'États-Unis': 'des États-Unis', 'Japon': 'du Japon', 'Chine': 'de la Chine', 'Inde': 'de l’Inde' };
    var cad = Cadre(zone), AN = p.annees, S = p.series, noms = Object.keys(S), choisi = p.pays || 'France', ref = p.ref || 'États-Unis';
    cad.choix('Comparer à', noms.filter(function (x) { return x !== choisi; }).map(function (x) { return [x, x]; }), ref, function (x) { G.longue(zone, Object.assign({}, p, { pays: choisi, ref: x, a: v.a, b: v.b })); });
    cad.choix('Pays', noms.map(function (x) { return [x, x]; }), choisi, function (x) { G.longue(zone, Object.assign({}, p, { pays: x, ref: x === ref ? choisi : ref, a: v.a, b: v.b })); });
    var v = cad.curseurs([
      { k: 'a', lab: 'Début de la période', min: 0, max: AN.length - 2, step: 1, val: p.a !== undefined ? p.a : 5, f: function (x) { return String(AN[x]); } },
      { k: 'b', lab: 'Fin de la période', min: 1, max: AN.length - 1, step: 1, val: p.b !== undefined ? p.b : 6, f: function (x) { return String(AN[x]); } }
    ], dessiner);
    var L10 = function (x) { return Math.log(x) / Math.LN10; };
    function interp(s) { return function (x) { var k; for (k = 0; k < AN.length - 1; k++) if (x <= AN[k + 1]) break; k = Math.min(k, AN.length - 2); if (s[k] === null || s[k + 1] === null) return null; return L10(s[k]) + (L10(s[k + 1]) - L10(s[k])) * (x - AN[k]) / (AN[k + 1] - AN[k]); }; }
    function dessiner() {
      cad.vider();
      var ia = Math.min(v.a, v.b), ib = Math.max(v.a, v.b); if (ia === ib) ib = ia + 1 < AN.length ? ia + 1 : ia;
      var s = S[choisi], q = S[ref], yt = [500, 1000, 2000, 5000, 10000, 20000, 50000].map(L10);
      var R = Repere(cad.hote, { x0: AN[0], x1: AN[AN.length - 1], y0: L10(500), y1: L10(70000), H: p.H || 400, lx: 'années', ly: 'PIB par habitant, dollars de 2011, échelle logarithmique', xt: [1820, 1860, 1900, 1940, 1980, 2020], yt: yt, g: 58, aria: 'PIB par habitant depuis 1820 selon la base de données Maddison', fx: function (x) { return String(x); }, fy: function (y) { return fr(Math.pow(10, y), 0); } });
      R.aire(function () { return L10(70000); }, function () { return L10(500); }, AN[ia], AN[ib], C.s3, 0.12);
      R.courbe(interp(q), AN[0], 2022, { stroke: C.s2, 'stroke-width': 2.4 }, 202);
      R.courbe(interp(s), AN[0], 2022, { stroke: C.s1, 'stroke-width': 2.8 }, 202);
      [[q, C.s2], [s, C.s1]].forEach(function (z) { AN.forEach(function (an, k) { R.point(an, L10(z[0][k]), z[1], k === ia || k === ib ? 5 : 2.6); }); });
      cad.legende([{ nom: choisi, col: C.s1 }, { nom: ref, col: C.s2 }]);
      var T = AN[ib] - AN[ia], g = function (z) { return 100 * (Math.pow(z[ib] / z[ia], 1 / T) - 1); }, g1 = g(s), g2 = g(q);
      var tx = '<span><em>' + choisi + '</em> <b>' + fr(g1, 1) + '\u00a0%</b> par an de ' + AN[ia] + ' à ' + AN[ib] + ', soit un niveau multiplié par ' + fr(s[ib] / s[ia], 1) + '</span><span><em>' + ref + '</em> <b>' + fr(g2, 1) + '\u00a0%</b> par an, multiplié par ' + fr(q[ib] / q[ia], 1) + '</span>';
      var r0 = 100 * s[ia] / q[ia], r1 = 100 * s[ib] / q[ib];
      var reg = 'Le PIB par habitant ' + DE[choisi] + ' passe de ' + fr(r0, 0) + ' à ' + fr(r1, 0) + '\u00a0% de celui ' + DE[ref] + ' : ' + (Math.abs(r1 - 100) < Math.abs(r0 - 100) - 0.5 ? 'l’écart se réduit, il y a convergence sur la période.' : (Math.abs(r1 - 100) > Math.abs(r0 - 100) + 0.5 ? 'l’écart se creuse, il y a divergence sur la période.' : 'l’écart ne change guère.'));
      if (g1 > 0.05) reg += ' Au rythme de ' + fr(g1, 1) + '\u00a0% par an, il double en ' + fr(Math.log(2) / Math.log(1 + g1 / 100), 0) + ' ans.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Sur une échelle logarithmique, la pente de la courbe mesure le taux de croissance ; entre deux années repères, elle est interpolée.</span>');
      R.survol([{ nom: choisi, f: interp(s), col: C.s1, fv: function (y) { return fr(Math.pow(10, y), 0) + ' $'; } }, { nom: ref, f: interp(q), col: C.s2, fv: function (y) { return fr(Math.pow(10, y), 0) + ' $'; } }], { pas: 1, snap: function (x) { return AN.reduce(function (m, z) { return Math.abs(z - x) < Math.abs(m - x) ? z : m; }); }, fx: function (x) { return String(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- cycle de vie : revenu, consommation, patrimoine (5.1.4.1) ---------- */
  G.cyclevie = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'flux';
    cad.choix('Afficher', [['flux', 'Revenu et consommation'], ['stock', 'Patrimoine']], mode, function (x) { G.cyclevie(zone, Object.assign({}, p, { mode: x, T: v.T, R: v.R, g: v.g })); });
    var v = cad.curseurs([
      { k: 'T', lab: 'Durée de la vie adulte $T', min: 45, max: 75, step: 1, val: p.T || 60, f: function (x) { return fr(x, 0) + ' ans'; } },
      { k: 'R', lab: 'Durée de la vie active $R', min: 25, max: 45, step: 1, val: p.R || 40, f: function (x) { return fr(x, 0) + ' ans'; } },
      { k: 'g', lab: 'Croissance de l’économie $g', min: 0, max: 4, step: 0.1, val: p.g === undefined ? 1 : p.g, f: function (x) { return fr(x, 1) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = v.T, Rr = Math.min(v.R, T - 1), c = Rr / T, g = v.g / 100, R, XM = 76;
      var ep = g < 1e-9 ? 0 : 100 * (1 - c * (1 - Math.exp(-g * T)) / (1 - Math.exp(-g * Rr)));
      if (mode === 'flux') {
        R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: 120, H: p.H || 370, lx: 'années de vie adulte', ly: 'revenu d’activité = 100', aria: 'Revenu et consommation au cours de la vie dans la théorie du cycle de vie' });
        R.aire(function () { return 100; }, function () { return 100 * c; }, 0, Rr, C.s2, 0.16);
        R.aire(function () { return 100 * c; }, function () { return 0; }, Rr, T, C.s1, 0.14);
        R.chemin([[0, 100], [Rr, 100], [Rr, 0], [T, 0]], { stroke: C.s2, 'stroke-width': 2.6 });
        R.chemin([[0, 100 * c], [T, 100 * c]], { stroke: C.s1, 'stroke-width': 2.6 });
        R.etiquette(Rr / 2, 50 + 50 * c, 'épargne', { anchor: 'middle', dy: 4, taille: 12.5 }); R.etiquette((Rr + T) / 2, 50 * c, 'désépargne', { anchor: 'middle', dy: 4, taille: 12.5 });
        R.segment(T, 0, T, 120, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot');
        cad.legende([{ nom: 'revenu', col: C.s2 }, { nom: 'consommation', col: C.s1 }]);
        R.survol([{ nom: 'revenu', f: function (x) { return x <= Rr ? 100 : (x <= T ? 0 : null); }, col: C.s2, fv: function (y) { return fr(y, 0); } }, { nom: 'consommation', f: function (x) { return x <= T ? 100 * c : null; }, col: C.s1, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'année ' + fr(x, 0); } });
      } else {
        var pat = function (x) { return x <= Rr ? x * (1 - c) : (x <= T ? (T - x) * c : null); };
        R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: 20, H: p.H || 370, lx: 'années de vie adulte', ly: 'patrimoine, en années de revenu', aria: 'Patrimoine au cours de la vie dans la théorie du cycle de vie' });
        R.aire(pat, function () { return 0; }, 0, T, C.s3, 0.16); R.courbe(pat, 0, T, { stroke: C.s3, 'stroke-width': 2.8 }, 300);
        R.point(Rr, pat(Rr), C.s1, 6); R.guide(Rr, pat(Rr), 'retraite', null, C.pale); cad.legende([]);
        R.survol([{ nom: 'patrimoine', f: pat, col: C.s3, fv: function (y) { return fr(y, 1) + ' années de revenu'; } }], { pas: 1, fx: function (x) { return 'année ' + fr(x, 0); } });
      }
      var tx = '<span><em>Consommation</em> <b>' + fr(100 * c, 0) + '\u00a0%</b> du revenu d’activité</span><span><em>Taux d’épargne des actifs</em> <b>' + fr(100 * (1 - c), 0) + '\u00a0%</b></span><span><em>Patrimoine au départ en retraite</em> <b>' + fr(Rr * (1 - c), 1) + '</b> années de revenu</span><span><em>Taux d’épargne de l’économie</em> <b>' + fr(ep, 1) + '\u00a0%</b></span>';
      var reg = g < 1e-9 ? 'Sans croissance, l’épargne des actifs est exactement compensée par la désépargne des retraités : le taux d’épargne de l’économie est nul, quel que soit celui des actifs.'
        : 'Chaque génération est plus riche que la précédente : les actifs épargnent sur des revenus plus élevés que ceux dont les retraités ont disposé, et l’économie dégage une épargne positive. Elle dépend de la croissance et de la structure par âge, et non du niveau du revenu.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Hypothèses : taux d’intérêt nul, ni pension ni héritage. En présence de pensions par répartition, les actifs ont moins besoin d’épargner.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- accélérateur (5.1.4.2) ---------- */
  G.accelerateur = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'g1', lab: 'Croissance de la production avant le choc $g_{1}', min: 1, max: 6, step: 0.5, val: 4, f: function (x) { return fr(x, 1) + '\u00a0%'; } },
      { k: 'g2', lab: 'Croissance après le choc $g_{2}', min: -2, max: 8, step: 0.5, val: 2, f: function (x) { return signe(x, 1) + '\u00a0%'; } },
      { k: 'l', lab: 'Vitesse d’ajustement du capital $λ', min: 0.2, max: 1, step: 0.1, val: 1, f: function (x) { return x > 0.99 ? '1 (immédiat)' : fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var g1 = v.g1 / 100, g2 = v.g2 / 100, vv = 2.5, N = 14, t, Y = Math.pow(1 + g1, -80), K = vv * Y, Ys = [], Is = [], K0;
      for (t = -79; t <= N; t++) { Y *= 1 + (t <= 4 ? g1 : g2); K0 = K; K = K0 + v.l * (vv * Y - K0); if (t >= 0) { Ys.push(Y); Is.push(K - K0); } }
      var y4 = Ys[4], i4 = Is[4]; Ys = Ys.map(function (z) { return 100 * z / y4; }); Is = Is.map(function (z) { return 100 * z / i4; });
      var hi = Math.max(150, Math.ceil(Math.max.apply(null, Is.concat(Ys)) / 25) * 25), lo = Math.min(0, Math.floor(Math.min.apply(null, Is) / 25) * 25);
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: lo, y1: hi, H: p.H || 380, lx: 'années', ly: 'indices, année 4 = 100', aria: 'Production et investissement net lorsque la croissance change, selon le principe de l’accélérateur' });
      R.segment(4.5, lo, 4.5, hi, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot'); R.etiquette(4.5, hi, 'choc', { dx: 5, dy: 14, taille: 12, col: C.gris });
      R.chemin(Ys.map(function (y, i) { return [i, y]; }), { stroke: C.s2, 'stroke-width': 2.6 });
      R.chemin(Is.map(function (y, i) { return [i, y]; }), { stroke: C.s1, 'stroke-width': 2.6 });
      Is.forEach(function (y, i) { R.point(i, y, C.s1, 3); });
      cad.legende([{ nom: 'production', col: C.s2 }, { nom: 'investissement net', col: C.s1 }]);
      var d = Is[5] - 100, ext = Is.slice(5).reduce(function (m, z) { return Math.abs(z - 100) > Math.abs(m - 100) ? z : m; }, 100);
      var tx = '<span><em>Production l’année du choc</em> <b>' + signe(Ys[5] - 100, 1) + '\u00a0%</b></span><span><em>Investissement net l’année du choc</em> <b>' + signe(d, 0) + '\u00a0%</b></span>';
      var reg = Math.abs(g1 - g2) < 1e-9 ? 'La croissance ne change pas : l’investissement net croît au même rythme que la production.'
        : (g2 < 0 ? 'La production recule : l’investissement net devient négatif, les entreprises ne remplacent plus tout le capital usé.'
          : (g2 < g1 ? 'La production continue de croître, seulement moins vite, et pourtant l’investissement net chute : il dépend de la variation de la production et non de son niveau.' : 'Une accélération de la croissance fait bondir l’investissement net, bien plus que la production.'));
      if (v.l < 0.99) reg += ' L’ajustement progressif du capital étale la réaction sur plusieurs années.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Le capital désiré vaut 2,5 fois la production ; ce coefficient modifie le niveau de l’investissement, mais non sa variation.</span>');
      R.survol([{ nom: 'production', f: function (x) { return Ys[Math.round(x)]; }, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'investissement net', f: function (x) { return Is[Math.round(x)]; }, col: C.s1, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'année ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Harrod : croissance effective, garantie, naturelle (5.2.1.2) ---------- */
  G.harrod = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'fixe';
    cad.choix('Coefficient de capital', [['fixe', 'Fixe : Harrod'], ['flexible', 'Flexible : Solow']], mode, function (x) { G.harrod(zone, Object.assign({}, p, { mode: x, s: v.s, vr: v.vr, n: v.n, g0: v.g0 })); });
    var v = cad.curseurs([
      { k: 's', lab: 'Taux d’épargne $s', min: 8, max: 30, step: 1, val: p.s || 16, f: function (x) { return fr(x, 0) + '\u00a0%'; } },
      { k: 'vr', lab: 'Coefficient de capital désiré $v_{r}', min: 3, max: 6, step: 0.25, val: p.vr || 4, f: function (x) { return fr(x, 2); } },
      { k: 'n', lab: 'Taux naturel $g^{n}$ = $n$ + $a', min: 0.5, max: 6, step: 0.25, val: p.n || 2.5, f: function (x) { return fr(x, 2) + '\u00a0%'; } },
      { k: 'g0', lab: 'Écart initial au taux garanti, en points', min: -1, max: 1, step: 0.1, val: p.g0 === undefined ? 0.2 : p.g0, f: function (x) { return signe(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var gw = v.s / v.vr, N = 16, g = [gw + v.g0], w = [gw], k = v.vr, t;
      for (t = 1; t <= N; t++) {
        if (mode === 'fixe') { g.push(g[t - 1] + 0.35 * (g[t - 1] - gw)); w.push(gw); }
        else { k += 0.25 * (v.s / v.n - k); w.push(v.s / k); g.push(w[t] + (g[0] - gw) * Math.pow(0.5, t)); }
      }
      var lo = Math.min(-2, Math.floor(gw - 4)), hi = Math.max(8, Math.ceil(gw + 4)), sortie = g.findIndex(function (y) { return y > hi || y < lo; });
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: lo, y1: hi, H: p.H || 390, lx: 'périodes', ly: 'taux de croissance, en %', aria: 'Taux de croissance effectif, garanti et naturel dans le modèle de Harrod' });
      R.segment(0, v.n, N, v.n, { stroke: C.s3, 'stroke-width': 2.2 }); R.chemin(w.map(function (y, i) { return [i, y]; }), { stroke: C.s2, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' });
      R.chemin(g.map(function (y, i) { return [i, y]; }), { stroke: C.s1, 'stroke-width': 2.8 });
      g.forEach(function (y, i) { if (y <= hi && y >= lo) R.point(i, y, C.s1, 3.2); });
      cad.legende([{ nom: 'taux effectif $g', col: C.s1 }, { nom: 'taux garanti $g^{w}$ = $s$/$v_{r}', col: C.s2, tirets: true }, { nom: 'taux naturel $g^{n}', col: C.s3 }]);
      var tx = '<span><em>Taux garanti</em> ' + htmlMath('$s$/$v_{r}') + ' = <b>' + fr(gw, 2) + '\u00a0%</b></span><span><em>Taux naturel</em> <b>' + fr(v.n, 2) + '\u00a0%</b></span>', reg;
      if (mode === 'fixe') {
        reg = Math.abs(v.g0) < 0.05 ? 'La croissance effective est exactement égale au taux garanti : les entreprises sont satisfaites et l’économie reste sur le sentier. Le moindre écart l’en éloigne.'
          : (v.g0 > 0 ? 'La croissance dépasse le taux garanti : les entreprises manquent de capital, investissent davantage, et la demande supplémentaire accroît encore l’écart. L’expansion s’emballe.' : 'La croissance est inférieure au taux garanti : les entreprises se découvrent suréquipées, réduisent leurs commandes et aggravent le ralentissement. La dépression se creuse.');
        reg += Math.abs(gw - v.n) < 0.13 ? ' Le taux garanti coïncide avec le taux naturel : c’est l’âge d’or, que rien ne garantit.' : (gw > v.n ? ' Le taux garanti dépasse le taux naturel : l’économie épargne trop pour ce que sa population active peut soutenir, et tend à la dépression chronique.' : ' Le taux garanti est inférieur au taux naturel : l’équipement manque pour employer toute la population active, et le chômage s’accroît.');
        if (sortie > 0) reg += ' La trajectoire sort du graphique à la période ' + sortie + '.';
      } else reg = 'Le coefficient de capital s’ajuste jusqu’à ' + htmlMath('$s$/$g^{n}') + ' = ' + fr(v.s / v.n, 1) + ' : le taux garanti rejoint le taux naturel et l’économie se stabilise. C’est la réponse de Solow, qui lève l’hypothèse d’une technique fixe.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'taux effectif', f: function (x) { return g[Math.round(x)]; }, col: C.s1, fv: function (y) { return fr(y, 1) + '\u00a0%'; } }, { nom: 'taux garanti', f: function (x) { return w[Math.round(x)]; }, col: C.s2, fv: function (y) { return fr(y, 1) + '\u00a0%'; } }], { pas: 1, fx: function (x) { return 'période ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- arbitrage entre travail et loisir (5.3.3.1) ---------- */
  G.loisir = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'choix';
    cad.choix('Afficher', [['choix', 'Choix de l’individu'], ['offre', 'Courbe d’offre de travail']], mode, function (x) { G.loisir(zone, Object.assign({}, p, { mode: x, w: v.w, R: v.R, s: v.s })); });
    var v = cad.curseurs([
      { k: 'w', lab: 'Salaire horaire réel $w/p', min: 6, max: 45, step: 1, val: p.w || 25, f: function (x) { return fr(x, 0) + '\u00a0€'; } },
      { k: 'R', lab: 'Revenu non salarial par jour $R', min: 0, max: 150, step: 5, val: p.R || 0, f: function (x) { return fr(x, 0) + '\u00a0€'; } },
      { k: 's', lab: 'Élasticité de substitution entre consommation et loisir $σ', min: 0.3, max: 2, step: 0.1, val: p.s || 0.6, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    var L0 = 16, W0 = 15;   // calage : à 15 € de l'heure et sans autre revenu, l'individu travaille 8 heures sur 16
    function rapport(w, s) { return Math.pow(Math.pow(W0, 1 / s - 1) * w, s); }                       // c/l à l'optimum
    function opt(w, R, s) { var k = rapport(w, s), l = (w * L0 + R) / (k + w); l = Math.min(L0, l); return { l: l, c: w * (L0 - l) + R, h: L0 - l }; }
    function U(c, l, s) { var B = Math.pow(W0, 1 / s - 1), rho = 1 - 1 / s; return Math.abs(rho) < 1e-6 ? Math.exp((Math.log(l) + B * Math.log(c)) / (1 + B)) : Math.pow(Math.pow(l, rho) + B * Math.pow(c, rho), 1 / rho); }
    function indif(u, s) { return function (l) { var B = Math.pow(W0, 1 / s - 1), rho = 1 - 1 / s, z; if (l <= 0) return null; if (Math.abs(rho) < 1e-6) return Math.exp(((1 + B) * Math.log(u) - Math.log(l)) / B); z = (Math.pow(u, rho) - Math.pow(l, rho)) / B; return z > 0 ? Math.pow(z, 1 / rho) : null; }; }
    function compense(w, u, s) { var k = rapport(w, s), l1 = 0.01, l2 = 16, i, m; for (i = 0; i < 60; i++) { m = (l1 + l2) / 2; if (U(k * m, m, s) < u) l1 = m; else l2 = m; } return { l: m, c: k * m, h: L0 - m }; }
    function dessiner() {
      cad.vider();
      var s = v.s, e0 = opt(W0, 0, s), e1 = opt(v.w, v.R, s), u0 = U(e0.c, e0.l, s), u1 = U(e1.c, e1.l, s), S = compense(v.w, u0, s), R, chg = Math.abs(v.w - W0) > 0.01 || v.R > 0;
      if (mode === 'choix') {
        var YM = Math.max(280, Math.ceil((v.w * L0 + v.R) / 100) * 100);
        R = Repere(cad.hote, { x0: 0, x1: 17, y0: 0, y1: YM, H: p.H || 420, lx: 'heures de loisir par jour $ℓ', ly: 'consommation par jour $c$, en euros', aria: 'Arbitrage entre consommation et loisir : contrainte budgétaire, courbes d’indifférence et effets de substitution et de revenu' });
        if (chg) R.segment(0, W0 * L0, L0, 0, { stroke: C.s2, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.65 });
        R.segment(0, v.w * L0 + v.R, L0, v.R, { stroke: C.s2, 'stroke-width': 2.8 });
        if (v.R > 0) R.segment(L0, 0, L0, v.R, { stroke: C.s2, 'stroke-width': 1.6 });
        if (chg) R.courbe(indif(u0, s), 0.4, 16.8, { stroke: C.s1, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.65 }, 400);
        R.courbe(indif(u1, s), 0.4, 16.8, { stroke: C.s1, 'stroke-width': 2.6 }, 400);
        if (chg) { R.point(e0.l, e0.c, C.gris, 5); R.etiquette(e0.l, e0.c, '$E_{0}', { dx: -8, dy: 17, anchor: 'end', taille: 13, col: C.gris }); }
        if (chg && Math.abs(v.w - W0) > 0.01) { R.point(S.l, S.c, C.s3, 5, true); R.etiquette(S.l, S.c, '$S', { dx: -8, dy: -7, anchor: 'end', taille: 13, col: C.s3 }); }
        R.guide(e1.l, e1.c, null, null, C.pale); R.point(e1.l, e1.c, C.s1, 6.5); R.etiquette(e1.l, e1.c, chg ? '$E_{1}' : '$E', { dx: 9, dy: -8, gras: true, taille: 13, col: C.s1 });
        cad.legende([{ nom: 'contrainte budgétaire', col: C.s2 }, { nom: 'courbe d’indifférence atteinte', col: C.s1 }].concat(chg ? [{ nom: 'situation de départ (15\u00a0€, sans autre revenu)', col: C.pale, tirets: true }] : []));
        R.survol([{ nom: 'consommation permise', f: function (x) { return x <= L0 ? v.w * (L0 - x) + v.R : null; }, col: C.s2, fv: function (y) { return fr(y, 0) + '\u00a0€'; } }], { fx: function (x) { return fr(x, 1) + ' h de loisir, ' + fr(Math.max(0, L0 - x), 1) + ' h de travail'; } });
      } else {
        var h = function (w) { return opt(w, v.R, s).h; };
        R = Repere(cad.hote, { x0: 4, x1: 46, y0: 0, y1: 16, H: p.H || 400, lx: 'salaire horaire réel, en euros', ly: 'heures de travail offertes par jour $h', aria: 'Courbe d’offre de travail individuelle selon le salaire' });
        R.courbe(h, 4, 46, { stroke: C.s1, 'stroke-width': 2.8 }, 200); R.guide(v.w, h(v.w), null, null, C.pale); R.point(v.w, h(v.w), C.s1, 6.5); cad.legende([]);
        R.survol([{ nom: 'heures offertes', f: h, col: C.s1, fv: function (y) { return fr(y, 1) + ' h'; } }], { fx: function (x) { return fr(x, 0) + '\u00a0€ de l’heure'; } });
      }
      var sub = S.h - e0.h, rev = e1.h - S.h, tx = '<span><em>Travail offert</em> <b>' + fr(e1.h, 1) + ' h</b> par jour' + (chg ? ', contre ' + fr(e0.h, 1) + ' h au départ' : '') + '</span>';
      if (chg) tx += '<span><em>Effet de substitution</em> <b>' + signe(sub, 1) + ' h</b> ; <em>effet de revenu</em> <b>' + signe(rev, 1) + ' h</b></span>';
      var reg;
      if (!chg) reg = 'À 15\u00a0€ de l’heure, l’individu partage son temps en deux parts égales : au point choisi, le taux marginal de substitution est égal au salaire réel.';
      else if (e1.h < 0.05) reg = 'Le revenu non salarial suffit : le salaire proposé est inférieur au salaire de réserve et l’individu ne participe pas au marché du travail.';
      else if (Math.abs(v.w - W0) < 0.01) reg = 'Un revenu non salarial déplace le budget sans changer le prix du loisir : seul joue l’effet de revenu, qui réduit le travail offert.';
      else reg = (v.w > W0 ? 'La hausse du salaire renchérit le loisir (de ' : 'La baisse du salaire réduit le prix du loisir (de ') + htmlMath('$E_{0}$ à $S') + ') et ' + (v.w > W0 ? 'enrichit' : 'appauvrit') + ' l’individu (de ' + htmlMath('$S$ à $E_{1}') + '). ' + ((sub + rev) * (v.w - W0) > 0.02 ? 'L’effet de substitution l’emporte : l’offre de travail croît avec le salaire.' : ((sub + rev) * (v.w - W0) < -0.02 ? 'L’effet de revenu l’emporte : l’offre de travail se replie quand le salaire augmente.' : 'Les deux effets se compensent : l’offre de travail ne dépend pas du salaire.'));
      cad.cotes(tx + '<span class="gc-regime">' + reg + (mode === 'offre' ? ' Avec une élasticité de substitution inférieure à 1, la courbe est décroissante ; avec un revenu non salarial, elle est d’abord croissante, puis se replie.' : '') + ' Valeurs illustratives.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- monopsone et salaire minimum (5.3.3.1) ---------- */
  G.monopsone = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'm', lab: 'Salaire minimum horaire', min: 6, max: 24, step: 0.5, val: 12, f: function (x) { return fr(x, 1) + '\u00a0€'; } },
      { k: 'b', lab: 'Pente de l’offre de travail (pouvoir de l’employeur)', min: 0, max: 0.16, step: 0.01, val: 0.1, f: function (x) { return x < 0.005 ? 'nulle (concurrence)' : fr(x, 2); } },
      { k: 'A', lab: 'Productivité du premier salarié', min: 20, max: 32, step: 1, val: 26, f: function (x) { return fr(x, 0) + '\u00a0€'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var d = 0.12, b = v.b, A = v.A, wc = 14, Lc = (26 - wc) / d, a = wc - b * Lc;   // l'offre pivote autour de l'équilibre concurrentiel de départ (100 salariés, 14 €)
      var P = function (L) { return A - d * L; }, O = function (L) { return a + b * L; }, CM = function (L) { return a + 2 * b * L; };
      var Le = (A - a) / (b + d), we = O(Le), Lm = (A - a) / (2 * b + d), wm = O(Lm);
      var L, w, m = v.m;
      if (m <= wm) { L = Lm; w = wm; } else if (m <= we) { L = b < 0.005 ? Le : (m - a) / b; w = m; if (b < 0.005) { L = (A - m) / d; } } else { L = Math.max(0, (A - m) / d); w = m; }
      var R = Repere(cad.hote, { x0: 0, x1: 200, y0: 0, y1: 34, H: p.H || 410, lx: 'nombre de salariés $L', ly: 'salaire et productivité horaires, en euros', aria: 'Emploi et salaire d’un employeur en situation de monopsone selon le niveau du salaire minimum' });
      R.courbe(P, 0, 200, { stroke: C.s2, 'stroke-width': 2.6 }, 2); R.courbe(O, 0, 200, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      if (b > 0.005) R.courbe(CM, 0, 200, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' }, 2);
      R.segment(0, m, 200, m, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '3 4' });
      R.etiquette(198, m, 'salaire minimum', { anchor: 'end', dy: -6, taille: 12, col: C.s1 });
      if (b > 0.005) { R.point(Lm, wm, C.gris, 5, true); R.etiquette(Lm, wm, '$M', { dx: -8, dy: 16, anchor: 'end', taille: 13, col: C.gris }); }
      R.point(Le, we, C.gris, 5); R.etiquette(Le, we, '$C', { dx: 8, dy: 16, taille: 13, col: C.gris });
      R.guide(L, w, null, null, C.pale); R.point(L, w, C.s1, 6.5);
      cad.legende([{ nom: 'productivité marginale (demande de travail)', col: C.s2 }, { nom: 'offre de travail', col: C.s3 }].concat(b > 0.005 ? [{ nom: 'coût marginal d’une embauche', col: C.s3, tirets: true }] : []));
      var tx = '<span><em>Emploi</em> <b>' + fr(L, 0) + '</b>, contre ' + fr(Lm, 0) + ' sans salaire minimum et ' + fr(Le, 0) + ' en concurrence</span><span><em>Salaire</em> <b>' + fr(w, 1) + '\u00a0€</b> ; <em>productivité marginale</em> ' + fr(P(L), 1) + '\u00a0€</span>';
      var reg;
      if (b < 0.005) reg = m <= we + 1e-9 ? 'L’employeur n’a aucun pouvoir de marché : il paie le salaire concurrentiel, supérieur au minimum, qui est sans effet.' : 'Sans pouvoir de marché de l’employeur, tout salaire minimum supérieur au salaire concurrentiel détruit des emplois.';
      else if (m <= wm) reg = 'Le salaire minimum est inférieur à celui que l’employeur verse déjà : il est sans effet. L’employeur embauche peu (point M) parce que chaque embauche l’oblige à relever tous les salaires.';
      else if (m <= we) reg = 'Le salaire minimum relève à la fois le salaire et l’emploi : l’employeur ne peut plus peser sur le salaire, et embaucher un salarié de plus ne renchérit plus les autres. L’effet est maximal au salaire concurrentiel (point C).';
      else reg = L >= Lm ? 'Le salaire minimum dépasse le salaire concurrentiel : l’emploi diminue par rapport à son maximum, mais reste au moins égal à son niveau sans salaire minimum.' : 'Le salaire minimum est trop élevé au regard de la productivité : l’emploi tombe au-dessous de son niveau sans salaire minimum.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Valeurs illustratives : l’effet réel dépend du pouvoir de marché des employeurs et du niveau de départ du salaire minimum.</span>');
      R.survol([{ nom: 'productivité marginale', f: P, col: C.s2, fv: function (y) { return fr(y, 1) + '\u00a0€'; } }, { nom: 'salaire d’offre', f: O, col: C.s3, fv: function (y) { return fr(y, 1) + '\u00a0€'; } }], { pas: 1, fx: function (x) { return fr(x, 0) + ' salariés'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe de Phillips augmentée des anticipations (5.3.3.2) ---------- */
  G.phillips = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'u', lab: 'Chômage visé par la politique économique $u', min: 4, max: 12, step: 0.5, val: 6, f: function (x) { return fr(x, 1) + '\u00a0%'; } },
      { k: 'n', lab: 'Chômage d’équilibre (NAIRU) $u^{*}', min: 6, max: 10, step: 0.5, val: 8, f: function (x) { return fr(x, 1) + '\u00a0%'; } },
      { k: 'b', lab: 'Sensibilité de l’inflation au chômage $β', min: 0.2, max: 1, step: 0.1, val: 0.5, f: function (x) { return fr(x, 1); } },
      { k: 'e', lab: 'Choc d’offre la première année $ε', min: -2, max: 4, step: 0.5, val: 0, f: function (x) { return signe(x, 1) + ' pt'; } },
      { k: 't', lab: 'Années écoulées', min: 1, max: 8, step: 1, val: 4, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var pi = [2], k; for (k = 1; k <= v.t; k++) pi.push(pi[k - 1] - v.b * (v.u - v.n) + (k === 1 ? v.e : 0));
      var hi = Math.max(8, Math.ceil(Math.max.apply(null, pi)) + 1), lo = Math.min(-1, Math.floor(Math.min.apply(null, pi)) - 1); hi = Math.min(hi, 24); lo = Math.max(lo, -20);
      var CT = function (an, e) { return function (u) { return an - v.b * (u - v.n) + e; }; };
      var R = Repere(cad.hote, { x0: 3, x1: 13, y0: lo, y1: hi, H: p.H || 420, lx: 'taux de chômage $u$, en %', ly: 'inflation $π$, en %', aria: 'Courbe de Phillips augmentée des anticipations : courbes de court terme et taux de chômage d’équilibre' });
      R.segment(v.n, lo, v.n, hi, { stroke: C.s3, 'stroke-width': 2.4 }); R.etiquette(v.n, hi, 'long terme', { dx: 6, dy: 15, taille: 12, col: C.s3 });
      for (k = 1; k <= v.t; k++) R.courbe(CT(pi[k - 1], k === 1 ? v.e : 0), 3, 13, { stroke: C.s2, 'stroke-width': k === v.t ? 2.6 : 1.3, 'stroke-opacity': k === v.t ? 1 : 0.4 }, 2);
      R.point(v.n, 2, C.gris, 5); R.etiquette(v.n, 2, 'départ', { dx: 9, dy: 15, taille: 12, col: C.gris });
      for (k = 1; k <= v.t; k++) { if (pi[k] <= hi && pi[k] >= lo) { R.point(v.u, pi[k], C.s1, k === v.t ? 6.5 : 4, k !== v.t); if (v.t <= 6 && Math.abs(pi[k] - pi[k - 1]) * 12 > (hi - lo) / 2.2) R.etiquette(v.u, pi[k], 'année ' + k, { dx: -9, dy: 4, anchor: 'end', taille: 12, col: C.s1 }); } }
      cad.legende([{ nom: 'courbes de court terme, une par année', col: C.s2 }, { nom: 'courbe de long terme', col: C.s3 }, { nom: 'inflation constatée', col: C.s1 }]);
      var tx = '<span><em>Inflation la dernière année</em> <b>' + fr(pi[v.t], 1) + '\u00a0%</b>, contre 2\u00a0% au départ</span><span><em>Variation de l’inflation par an</em> ' + htmlMath('−$β$($u$ − $u^{*}$)') + ' = <b>' + signe(-v.b * (v.u - v.n), 2) + ' point</b></span>', reg;
      if (Math.abs(v.u - v.n) < 0.01) reg = v.e === 0 ? 'Au chômage d’équilibre, l’inflation reste stable, quel que soit son niveau.' : 'Le chômage est à son niveau d’équilibre : l’inflation s’installe au niveau où le choc l’a portée, parce que les anticipations l’ont incorporé. Pour la réduire, il faut accepter un temps un chômage plus élevé.';
      else if (v.u < v.n) reg = 'Maintenir le chômage au-dessous de son niveau d’équilibre exige une inflation toujours plus forte : chaque année, les anticipations rattrapent les prix et la courbe de court terme se déplace vers le haut. L’arbitrage n’existe qu’à court terme.';
      else reg = 'Un chômage supérieur à son niveau d’équilibre fait reculer l’inflation année après année : c’est le coût de la désinflation. Il faut ' + fr(1 / v.b, 1) + ' point' + (1 / v.b >= 2 ? 's' : '') + ' de chômage pendant un an pour gagner un point d’inflation.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Anticipations adaptatives : ' + htmlMath('$π_{t}^{e}$ = $π_{t−1}') + '.</span>');
      R.survol([{ nom: 'inflation, courbe de la dernière année', f: CT(pi[v.t - 1], v.t === 1 ? v.e : 0), col: C.s2, fv: function (y) { return fr(y, 1) + '\u00a0%'; } }], { fx: function (x) { return 'chômage ' + fr(x, 1) + '\u00a0%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- fonction de consommation keynésienne et multiplicateur (5.1.4.1) ---------- */
  G.keynes = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'conso';
    cad.choix('Afficher', [['conso', 'Consommation et épargne'], ['equil', 'Équilibre et multiplicateur']], mode, function (x) { G.keynes(zone, { mode: x, c: v.c }); });
    var defs = [{ k: 'c', lab: 'Propension marginale à consommer $c', min: 0.3, max: 0.95, step: 0.05, val: p.c || 0.7, f: function (x) { return fr(x, 2); } }];
    if (mode === 'conso') defs.push({ k: 'C0', lab: 'Consommation incompressible $C_{0}', min: 0, max: 50, step: 5, val: 30, f: function (x) { return fr(x, 0); } }, { k: 'Y', lab: 'Revenu disponible $Y_{d}', min: 20, max: 240, step: 10, val: 160, f: function (x) { return fr(x, 0); } });
    else defs.push({ k: 't', lab: 'Taux d’imposition du revenu $t', min: 0, max: 0.5, step: 0.05, val: p.t === undefined ? 0.2 : p.t, f: function (x) { return fr(100 * x, 0) + '\u00a0%'; } }, { k: 'm', lab: 'Propension à importer $m', min: 0, max: 0.4, step: 0.05, val: p.m === undefined ? 0.1 : p.m, f: function (x) { return fr(x, 2); } }, { k: 'g', lab: 'Variation des dépenses publiques $ΔG', min: -20, max: 30, step: 5, val: 20, f: function (x) { return signe(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var M = mode === 'conso' && v.C0 + v.c * v.Y > 245 ? 300 : 250, R, tx, reg;
      if (mode === 'conso') {
        var C1 = function (y) { return v.C0 + v.c * y; }, seuil = v.C0 / (1 - v.c), S = v.Y - C1(v.Y);
        R = Repere(cad.hote, { x0: 0, x1: M, y0: 0, y1: M, iso: 470, lx: 'revenu disponible $Y_{d}', ly: 'consommation $C', aria: 'Fonction de consommation keynésienne, seuil d’épargne nulle et propension moyenne à consommer' });
        R.aire(function (x) { return x; }, C1, Math.min(M, seuil), M, C.s2, 0.13); R.aire(C1, function (x) { return x; }, 0, Math.min(M, seuil), C.s3, 0.16);
        R.segment(0, 0, M, M, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
        R.segment(0, v.C0, M, C1(M), { stroke: C.s1, 'stroke-width': 2.8 });
        R.segment(0, 0, v.Y, C1(v.Y), { stroke: C.s1, 'stroke-width': 1.4, 'stroke-dasharray': '3 4' });
        R.guide(v.Y, C1(v.Y), null, null, C.pale); R.point(v.Y, C1(v.Y), C.s1, 6.5);
        if (seuil < M * 0.97) R.point(seuil, seuil, C.gris, 5, true);
        cad.legende([{ nom: 'consommation $C$ = $C_{0}$ + $cY_{d}', col: C.s1 }, { nom: 'consommation égale au revenu', col: C.gris, tirets: true }, { nom: 'épargne', col: C.s2 }, { nom: 'désépargne', col: C.s3 }]);
        tx = '<span><em>Propension moyenne à consommer</em> ' + htmlMath('$C$/$Y_{d}') + ' = <b>' + fr(C1(v.Y) / v.Y, 2) + '</b></span><span><em>Taux d’épargne</em> <b>' + fr(100 * S / v.Y, 0) + '\u00a0%</b></span><span><em>Épargne nulle</em> pour un revenu de <b>' + fr(seuil, 0) + '</b></span>';
        reg = v.C0 === 0 ? 'Sans consommation incompressible, la consommation est proportionnelle au revenu : la propension moyenne est constante, comme dans les séries longues de Kuznets.'
          : 'La propension moyenne est la pente du trait pointillé qui joint l’origine au point. Elle diminue lorsque le revenu augmente, et le taux d’épargne s’élève : c’est la prédiction que les séries longues ont démentie.';
        R.survol([{ nom: 'consommation', f: C1, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return 'revenu ' + fr(x, 0); } });
      } else {
        var pente = v.c * (1 - v.t) - v.m, k = 1 / (1 - pente), A = 100 * (1 - pente), Y1 = 100 + k * v.g, D0 = function (y) { return A + pente * y; }, D1 = function (y) { return A + v.g + pente * y; };
        var X = Math.max(180, Math.min(320, Math.ceil((Y1 + 30) / 20) * 20)); if (Y1 < 0) Y1 = 0;
        R = Repere(cad.hote, { x0: 0, x1: X, y0: 0, y1: X, iso: 470, lx: 'production $Y', ly: 'demande globale', aria: 'Équilibre keynésien à quarante-cinq degrés et multiplicateur des dépenses publiques' });
        R.segment(0, 0, X, X, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
        R.courbe(D0, 0, X, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.75 }, 2); R.courbe(D1, 0, X, { stroke: C.s1, 'stroke-width': 2.8 }, 2);
        if (v.g !== 0) { var y = 100, n, pts = [[100, 100]]; for (n = 0; n < 12; n++) { pts.push([y, D1(y)]); y = D1(y); pts.push([y, y]); } R.chemin(pts, { stroke: C.s3, 'stroke-width': 1.6 }); }
        R.point(100, 100, C.gris, 5); R.etiquette(100, 100, '$E_{0}', { dx: 9, dy: 16, taille: 13, col: C.gris });
        if (v.g !== 0) { R.point(Y1, Y1, C.s1, 6.5); R.etiquette(Y1, Y1, '$E_{1}', { dx: 9, dy: 17, gras: true, taille: 13, col: C.s1 }); }
        cad.legende([{ nom: 'demande globale après la variation', col: C.s1 }, { nom: 'demande initiale', col: C.s2, tirets: true }, { nom: 'demande égale à la production', col: C.gris, tirets: true }, { nom: 'vagues successives', col: C.s3 }]);
        tx = '<span><em>Multiplicateur</em> 1/(1 − ' + htmlMath('$c$(1 − $t$) + $m') + ') = <b>' + fr(k, 2) + '</b></span><span><em>Variation de la production</em> <b>' + signe(k * v.g, 0) + '</b> pour ' + htmlMath('$ΔG') + ' = ' + signe(v.g, 0) + '</span>';
        reg = 'Chaque dépense est un revenu, dont une part est dépensée à son tour : la première vague vaut ' + htmlMath('$ΔG') + ', la suivante ' + fr(100 * pente, 0) + '\u00a0% de la première, et ainsi de suite. ' + (k < 1.35 ? 'Les fuites par l’impôt et les importations absorbent ici presque tout l’effet d’entraînement.' : 'Une propension à consommer élevée accroît le multiplicateur ; l’impôt et les importations le réduisent.') + ' Les prix, le taux d’intérêt et les anticipations sont supposés inchangés.';
        R.survol([{ nom: 'demande', f: D1, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return 'production ' + fr(x, 0); } });
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- relation de Fisher : valeur réelle d'un prêt (5.1.4.3) ---------- */
  G.fisher = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Taux réel souhaité $r', min: 0, max: 5, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + '\u00a0%'; } },
      { k: 'e', lab: 'Inflation anticipée $π^{e}', min: 0, max: 8, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + '\u00a0%'; } },
      { k: 'p', lab: 'Inflation effective $π', min: -2, max: 12, step: 0.5, val: 5, f: function (x) { return signe(x, 1) + '\u00a0%'; } },
      { k: 'T', lab: 'Durée du prêt', min: 1, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0) + ' an' + (x > 1 ? 's' : ''); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var i = (1 + v.r / 100) * (1 + v.e / 100) - 1, re = (1 + i) / (1 + v.p / 100) - 1, T = v.T;
      var att = function (t) { return 100 * Math.pow(1 + v.r / 100, t); }, eff = function (t) { return 100 * Math.pow(1 + re, t); };
      var hi = Math.max(att(T), eff(T), 110), lo = Math.min(eff(T), 90); hi = Math.ceil(hi / 10) * 10 + (hi > 200 ? 20 : 5); lo = Math.max(0, Math.floor(lo / 10) * 10 - 5);
      var R = Repere(cad.hote, { x0: 0, x1: T, y0: lo, y1: hi, H: p.H || 380, lx: 'années', ly: 'pouvoir d’achat de la créance, prêt = 100', aria: 'Valeur réelle d’un prêt à taux fixe selon l’inflation anticipée et l’inflation effective' });
      R.segment(0, 100, T, 100, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '4 4' });
      if (Math.abs(v.p - v.e) > 0.01) R.aire(function (t) { return Math.max(att(t), eff(t)); }, function (t) { return Math.min(att(t), eff(t)); }, 0, T, v.p > v.e ? C.s1 : C.s2, 0.13);
      R.courbe(att, 0, T, { stroke: C.s2, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }, 80); R.courbe(eff, 0, T, { stroke: C.s1, 'stroke-width': 2.8 }, 80);
      R.point(T, att(T), C.s2, 5); R.point(T, eff(T), C.s1, 6);
      cad.legende([{ nom: 'valeur réelle attendue par le prêteur', col: C.s2, tirets: true }, { nom: 'valeur réelle obtenue', col: C.s1 }]);
      var d = eff(T) - att(T), tx = '<span><em>Taux nominal</em> ' + htmlMath('$i') + ' = <b>' + fr(100 * i, 1) + '\u00a0%</b></span><span><em>Taux réel obtenu</em> <b>' + signe(100 * re, 1) + '\u00a0%</b>, contre ' + fr(v.r, 1) + '\u00a0% attendus</span><span><em>Transfert à l’échéance</em> <b>' + fr(Math.abs(d), 0) + '\u00a0%</b> du montant prêté</span>';
      var reg = Math.abs(v.p - v.e) < 0.01 ? 'L’inflation est celle que les contractants avaient prévue : le taux nominal l’a incorporée et aucun transfert n’a lieu, quel que soit le niveau de l’inflation.'
        : (v.p > v.e ? 'L’inflation dépasse celle que le taux nominal incorporait : le prêteur est remboursé en monnaie dépréciée et la différence va à l’emprunteur.' : 'L’inflation est plus faible que prévu : la charge réelle de la dette s’alourdit et le transfert va de l’emprunteur au prêteur. C’est le mécanisme de la déflation par la dette.');
      if (re < 0) reg += ' Le taux réel est négatif : le prêteur récupère moins de pouvoir d’achat qu’il n’en a prêté.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Capital et intérêts sont remboursés à l’échéance ; un prêt amorti chaque mois donnerait un transfert plus faible.</span>');
      R.survol([{ nom: 'valeur attendue', f: att, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'valeur obtenue', f: eff, col: C.s1, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return fr(x, 1) + ' an' + (x >= 2 ? 's' : ''); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- désindustrialisation par la productivité (5.1.2.3) ---------- */
  G.desindus = function (zone, p) {
    var cad = Cadre(zone), PTS = p.points;
    var v = cad.curseurs([
      { k: 'e', lab: 'Avance de productivité de l’industrie $g_{I}$ − $g_{S}', min: 0, max: 5, step: 0.1, val: 1, f: function (x) { return fr(x, 1) + ' pt par an'; } },
      { k: 'l', lab: 'Part de l’emploi industriel en 1975', min: 20, max: 40, step: 0.2, val: PTS[0][1], f: function (x) { return fr(x, 1) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var o = v.l / (100 - v.l), L = function (e) { return function (x) { var z = o * Math.exp(-e / 100 * (x - 1975)); return 100 * z / (1 + z); }; }, f = L(v.e);
      var R = Repere(cad.hote, { x0: 1975, x1: 2040, y0: 0, y1: 40, H: p.H || 370, lx: 'années', ly: 'part de l’industrie dans l’emploi, en %', xt: [1980, 1990, 2000, 2010, 2020, 2030, 2040], fx: function (x) { return String(x); }, aria: 'Part de l’industrie dans l’emploi : trajectoire du modèle et points observés en France' });
      R.courbe(f, 1975, 2040, { stroke: C.s2, 'stroke-width': 2.6 }, 120);
      PTS.forEach(function (q) { R.point(q[0], q[1], C.s1, 6); R.etiquette(q[0], q[1], fr(q[1], 1) + '\u00a0%', { dx: 8, dy: q[0] === 1975 ? -8 : 20, taille: 12.5, col: C.s1 }); });
      cad.legende([{ nom: 'modèle : seule joue la productivité', col: C.s2 }, { nom: 'France, observé', col: C.s1 }]);
      var q1 = PTS[1], m1 = f(q1[0]), part = 100 * (v.l - m1) / (PTS[0][1] - q1[1]), ok = Math.abs(v.l - PTS[0][1]) < 0.05;
      var need = 100 * (Math.log(PTS[0][1] / (100 - PTS[0][1])) - Math.log(q1[1] / (100 - q1[1]))) / (q1[0] - 1975);
      var tx = '<span><em>Part prédite en ' + q1[0] + '</em> <b>' + fr(m1, 1) + '\u00a0%</b>, contre ' + fr(q1[1], 1) + '\u00a0% observés</span>' + (ok ? '<span><em>Part du recul reproduite de 1975 à ' + q1[0] + '</em> <b>' + fr(part, 0) + '\u00a0%</b></span>' : '');
      var reg = v.e < 0.05 ? 'Si la productivité croît au même rythme dans les deux secteurs, la structure de l’emploi ne change pas.'
        : 'Plus la productivité industrielle progresse vite relativement à celle des services, plus l’emploi se déplace vers ces derniers, à production relative inchangée en volume.';
      reg += ' Pour reproduire à elle seule le recul observé de 1975 à ' + q1[0] + ', l’avance de productivité devrait être de ' + fr(need, 1) + ' points par an ; au-dessous, le reste du recul tient à d’autres causes, comme l’externalisation et les échanges internationaux.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'part de l’industrie, modèle', f: f, col: C.s2, fv: function (y) { return fr(y, 1) + '\u00a0%'; } }], { pas: 1, fx: function (x) { return String(Math.round(x)); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 1 (22 décembre 2026) ====================== */
  var C6 = ['#C5731C', '#8450B0', '#9E2638', '#2C6DB5', '#0F8C78', '#4A4238'];
  /* tirages reproductibles : générateur mulberry32, loi normale par Box-Muller */
  function hasard(graine) {
    var s = (graine * 2654435761) >>> 0;
    var u = function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    return { u: u, n: function () { var a = u(), b = u(); return Math.sqrt(-2 * Math.log(1 - a)) * Math.cos(2 * Math.PI * b); } };
  }
  function moindres(X, Y) {
    var n = X.length, mx = 0, my = 0, sxx = 0, sxy = 0, syy = 0, i;
    for (i = 0; i < n; i++) { mx += X[i] / n; my += Y[i] / n; }
    for (i = 0; i < n; i++) { sxx += (X[i] - mx) * (X[i] - mx); sxy += (X[i] - mx) * (Y[i] - my); syy += (Y[i] - my) * (Y[i] - my); }
    var b = sxy / sxx, a = my - b * mx, scr = Math.max(0, syy - b * sxy);
    return { a: a, b: b, r: sxy / Math.sqrt(sxx * syy), r2: 1 - scr / syy, et: n > 2 ? Math.sqrt(scr / (n - 2) / sxx) : NaN, n: n };
  }

  /* ---------- Ricardo : rente différentielle et état stationnaire (1.1.1.2) ---------- */
  G.rente = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'N', lab: 'Travailleurs employés $N', min: 100, max: 3600, step: 25, val: 625, f: function (x) { return fr(x, 0); } },
      { k: 'w', lab: 'Salaire naturel $w', min: 0.6, max: 1.6, step: 0.1, val: 1, f: function (x) { return fr(x, 1) + ' unité de blé'; } },
      { k: 'A', lab: 'Niveau de la technique $A', min: 80, max: 140, step: 5, val: 100, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f1 = function (N) { return N <= 0 ? 99 : v.A / 2 / Math.sqrt(N); }, Ns = Math.pow(v.A / 2 / v.w, 2), N = Math.min(v.N, Ns), m = f1(N), X = v.A * Math.sqrt(N), sal = v.w * N, prof = Math.max(0, N * (m - v.w)), rente = X - N * m;
      var R = Repere(cad.hote, { x0: 0, x1: 3600, y0: 0, y1: Math.max(6, 1.1 * m), H: p.H || 400, lx: 'travailleurs employés $N', ly: 'produit du travailleur supplémentaire, en blé', aria: 'Partage du produit entre salaires, profits et rente selon l’emploi agricole chez Ricardo' });
      R.aire(f1, function () { return m; }, 0.5, N, C.s3, 0.2); R.aire(function () { return m; }, function () { return v.w; }, 0, N, C.s2, 0.18); R.aire(function () { return v.w; }, function () { return 0; }, 0, N, C.s1, 0.16);
      R.courbe(f1, 20, 3600, { stroke: C.s3, 'stroke-width': 2.6 }, 400);
      R.segment(0, v.w, 3600, v.w, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }); R.etiquette(3560, v.w, 'salaire naturel', { anchor: 'end', dy: -7, taille: 12, col: C.s1 });
      R.guide(N, m, null, null, C.pale); R.point(N, m, C.encre, 6); if (Ns <= 3600) { R.point(Ns, v.w, C.gris, 5, true); R.etiquette(Ns, v.w, 'état stationnaire', { dx: 0, dy: 19, anchor: 'middle', taille: 12, col: C.gris }); }
      cad.legende([{ nom: 'rente', col: C.s3 }, { nom: 'profits', col: C.s2 }, { nom: 'salaires', col: C.s1 }]);
      var taux = 100 * (m - v.w) / v.w, tx = '<span><em>Taux de profit</em> <b>' + fr(taux, 0) + '\u00a0%</b></span><span><em>Partage du produit</em> salaires ' + fr(100 * sal / X, 0) + '\u00a0%, profits ' + fr(100 * prof / X, 0) + '\u00a0%, rente <b>' + fr(100 * rente / X, 0) + '\u00a0%</b></span><span><em>État stationnaire</em> ' + fr(Ns, 0) + ' travailleurs</span>';
      var reg = v.N >= Ns ? 'L’économie a atteint l’état stationnaire : la terre marginale nourrit tout juste ceux qui la cultivent, le profit est nul et l’accumulation s’arrête. Tout le surplus revient aux propriétaires fonciers.'
        : (N < Ns / 4 - 13 ? 'L’emploi augmente avec l’accumulation : le profit total croît encore, bien que le taux de profit diminue déjà.' : (N <= Ns / 4 + 13 ? 'Le profit total est à son maximum : au-delà, chaque terre supplémentaire mise en culture enrichit les propriétaires fonciers aux dépens des capitalistes.' : 'La mise en culture de terres moins fertiles fait monter la rente et comprime les profits : l’accumulation ralentit.'));
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Le progrès technique, comme l’importation de blé, éloigne l’état stationnaire. Production : ' + htmlMath('$f$($N$) = $A$√$N') + '.</span>');
      R.survol([{ nom: 'produit marginal', f: f1, col: C.s3, fv: function (y) { return fr(y, 2); } }], { fx: function (x) { return fr(x, 0) + ' travailleurs'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Schumpeter : superposition des trois cycles (1.1.2.1) ---------- */
  G.cycles = function (zone, p) {
    var cad = Cadre(zone), vue = p.vue || 'somme';
    cad.choix('Afficher', [['somme', 'La conjoncture qui en résulte'], ['separes', 'Les trois cycles séparément']], vue, function (x) { G.cycles(zone, { vue: x }); });
    var v = cad.curseurs([
      { k: 'K', lab: 'Cycle de Kondratiev', min: 45, max: 60, step: 1, val: 55, f: function (x) { return fr(x, 0) + ' ans'; } },
      { k: 'J', lab: 'Cycle de Juglar', min: 7, max: 11, step: 0.5, val: 10, f: function (x) { return fr(x, 1) + ' ans'; } },
      { k: 'k', lab: 'Cycle de Kitchin', min: 30, max: 50, step: 1, val: 40, f: function (x) { return fr(x, 0) + ' mois'; } },
      { k: 't', lab: 'Année observée', min: 0, max: 110, step: 0.5, val: 35, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = [v.K, v.J, v.k / 12], A = [3, 1.6, 0.8], cy = P.map(function (T, i) { return function (t) { return A[i] * Math.sin(2 * Math.PI * t / T); }; }), S = function (t) { return cy[0](t) + cy[1](t) + cy[2](t); };
      var cols = [C.s3, C.s2, C.s1], noms = ['Kondratiev', 'Juglar', 'Kitchin'];
      var R = Repere(cad.hote, { x0: 0, x1: 110, y0: -6, y1: 6, H: p.H || 390, lx: 'années', ly: 'écart à la tendance de longue période', yt: [-4, -2, 0, 2, 4], aria: 'Superposition des cycles de Kondratiev, de Juglar et de Kitchin selon Schumpeter' });
      if (vue === 'somme') { R.courbe(cy[0], 0, 110, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' }, 300); R.courbe(S, 0, 110, { stroke: C.s1, 'stroke-width': 2.4 }, 900); R.point(v.t, S(v.t), C.s1, 6); cad.legende([{ nom: 'conjoncture : somme des trois cycles', col: C.s1 }, { nom: 'cycle long seul', col: C.s3, tirets: true }]); }
      else { cy.forEach(function (f, i) { R.courbe(f, 0, 110, { stroke: cols[i], 'stroke-width': i === 2 ? 1.4 : 2.4 }, 900); R.point(v.t, f(v.t), cols[i], 5); }); cad.legende(noms.map(function (n, i) { return { nom: 'cycle de ' + n, col: cols[i] }; })); }
      R.segment(v.t, -6, v.t, 6, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot');
      var phase = P.map(function (T) { return Math.cos(2 * Math.PI * v.t / T) >= 0; }), h = phase.filter(Boolean).length;
      var tx = '<span><em>Année ' + fr(v.t, 1) + '</em> ' + noms.map(function (n, i) { return n + ' en <b>' + (phase[i] ? 'hausse' : 'baisse') + '</b>'; }).join(', ') + '</span>';
      var reg = h === 3 ? 'Les trois mouvements se renforcent : l’expansion est la plus vive.' : (h === 0 ? 'Les trois mouvements reculent en même temps : la dépression est la plus profonde, parce que la phase descendante du cycle long amplifie une crise ordinaire.' : (phase[0] ? 'Le cycle long est orienté à la hausse : les récessions dues aux cycles plus courts restent brèves.' : 'Le cycle long est orienté à la baisse : les reprises dues aux cycles plus courts restent fragiles.'));
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Représentation schématique : les amplitudes sont conventionnelles, et l’existence de cycles longs réguliers reste discutée.</span>');
      R.survol([{ nom: 'conjoncture', f: S, col: C.s1, fv: function (y) { return signe(y, 1); } }, { nom: 'cycle long', f: cy[0], col: C.s3, fv: function (y) { return signe(y, 1); } }], { pas: 0.5, fx: function (x) { return 'année ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- paradoxe de l'épargne (1.1.2.3) ---------- */
  G.epargne = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'c', lab: 'Propension marginale à consommer $c', min: 0.5, max: 0.9, step: 0.05, val: 0.8, f: function (x) { return fr(x, 2); } },
      { k: 'd', lab: 'Baisse volontaire de la consommation $Δ', min: 0, max: 12, step: 1, val: 8, f: function (x) { return fr(x, 0); } },
      { k: 'i', lab: 'Réaction de l’investissement au revenu', min: 0, max: 0.09, step: 0.01, val: 0, f: function (x) { return x < 0.005 ? 'nulle' : fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = 1 - v.c, S0 = 30, Y0 = 150, S = function (Y) { return S0 + s * (Y - Y0); }, S1 = function (Y) { return S(Y) + v.d; }, I = function (Y) { return S0 + v.i * (Y - Y0); }, Y1 = Y0 - v.d / (s - v.i), bon = Y1 > 5;
      var R = Repere(cad.hote, { x0: 0, x1: 220, y0: 0, y1: 60, H: p.H || 390, lx: 'revenu $Y', ly: 'épargne $S$ et investissement $I$ + $G$ − $T', aria: 'Paradoxe de l’épargne : une hausse de l’épargne désirée réduit le revenu sans accroître l’épargne' });
      R.courbe(S, 0, 220, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, 2); R.courbe(S1, 0, 220, { stroke: C.s1, 'stroke-width': 2.8 }, 2); R.courbe(I, 0, 220, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      R.guide(Y0, S0, null, null, C.pale); R.point(Y0, S0, C.gris, 5); R.etiquette(Y0, S0, '$E_{0}', { dx: 9, dy: 17, taille: 13, col: C.gris });
      if (bon && v.d > 0) { R.guide(Y1, S1(Y1), null, null, C.pale); R.point(Y1, S1(Y1), C.s1, 6.5); R.etiquette(Y1, S1(Y1), '$E_{1}', { dx: -9, dy: -9, anchor: 'end', gras: true, taille: 13, col: C.s1 }); }
      cad.legende([{ nom: 'épargne désirée après la décision', col: C.s1 }, { nom: 'épargne désirée au départ', col: C.s2, tirets: true }, { nom: 'investissement et déficit public', col: C.s3 }]);
      var tx = '<span><em>Revenu</em> ' + fr(Y0, 0) + ' → <b>' + (bon ? fr(Y1, 0) : 'effondrement') + '</b></span>' + (bon ? '<span><em>Épargne réalisée</em> ' + fr(S0, 0) + ' → <b>' + fr(S1(Y1), 1) + '</b></span>' : '') + '<span><em>Multiplicateur</em> <b>' + fr(1 / (s - v.i), 1) + '</b></span>';
      var reg = v.d === 0 ? 'Au départ, l’épargne que désirent les ménages est égale à l’investissement augmenté du déficit public.'
        : (v.i < 0.005 ? 'Les ménages veulent épargner ' + fr(v.d, 0) + ' de plus, mais la dépense qu’ils suppriment était le revenu d’autres ménages : le revenu baisse jusqu’à ce que l’épargne totale retrouve son niveau initial. L’effort individuel est annulé par la baisse des revenus.'
          : 'L’investissement recule avec le revenu : l’épargne totale finit au-dessous de son niveau de départ. La vertu individuelle produit un appauvrissement collectif.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Ce résultat suppose des prix et un taux d’intérêt fixes : si le taux d’intérêt baisse et relance l’investissement, le paradoxe s’atténue.</span>');
      R.survol([{ nom: 'épargne désirée', f: S1, col: C.s1, fv: function (y) { return fr(y, 1); } }, { nom: 'investissement et déficit', f: I, col: C.s3, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return 'revenu ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe de Phillips américaine, 1960-2025 (1.2.1.1) ---------- */
  var USA = { a0: 1960,
    pi: [1.7, 1.0, 1.0, 1.3, 1.3, 1.6, 2.9, 3.1, 4.2, 5.5, 5.7, 4.4, 3.2, 6.2, 11.0, 9.1, 5.8, 6.5, 7.6, 11.3, 13.5, 10.3, 6.2, 3.2, 4.3, 3.6, 1.9, 3.6, 4.1, 4.8, 5.4, 4.2, 3.0, 3.0, 2.6, 2.8, 3.0, 2.3, 1.6, 2.2, 3.4, 2.8, 1.6, 2.3, 2.7, 3.4, 3.2, 2.8, 3.8, -0.4, 1.6, 3.2, 2.1, 1.5, 1.6, 0.1, 1.3, 2.1, 2.4, 1.8, 1.2, 4.7, 8.0, 4.1, 2.9, 2.6],
    u: [5.5, 6.7, 5.5, 5.7, 5.2, 4.5, 3.8, 3.8, 3.6, 3.5, 4.9, 5.9, 5.6, 4.9, 5.6, 8.5, 7.7, 7.1, 6.1, 5.8, 7.1, 7.6, 9.7, 9.6, 7.5, 7.2, 7.0, 6.2, 5.5, 5.3, 5.6, 6.8, 7.5, 6.9, 6.1, 5.6, 5.4, 4.9, 4.5, 4.2, 4.0, 4.7, 5.8, 6.0, 5.5, 5.1, 4.6, 4.6, 5.8, 9.3, 9.6, 8.9, 8.1, 7.4, 6.2, 5.3, 4.9, 4.4, 3.9, 3.7, 8.1, 5.3, 3.6, 3.6, 4.0, 4.3],
    ff: [3.21, 1.95, 2.71, 3.18, 3.50, 4.08, 5.11, 4.22, 5.66, 8.21, 7.17, 4.67, 4.44, 8.74, 10.51, 5.82, 5.05, 5.54, 7.94, 11.20, 13.35, 16.39, 12.24, 9.09, 10.23, 8.10, 6.80, 6.66, 7.57, 9.21, 8.10, 5.69, 3.52, 3.02, 4.21, 5.83, 5.30, 5.46, 5.35, 4.97, 6.24, 3.88, 1.67, 1.13, 1.35, 3.22, 4.97, 5.02, 1.92, 0.16, 0.18, 0.10, 0.14, 0.11, 0.09, 0.13, 0.39, 1.00, 1.83, 2.16, 0.37, 0.08, 1.69, 5.03, 5.14, 4.21] };
  G.phillipsUS = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Première année', min: 1960, max: 2021, step: 1, val: p.a || 1960, f: function (x) { return String(x); } },
      { k: 'n', lab: 'Nombre d’années', min: 5, max: 30, step: 1, val: p.n || 10, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var i0 = v.a - 1960, i1 = Math.min(65, i0 + v.n - 1), U = USA.u.slice(i0, i1 + 1), P = USA.pi.slice(i0, i1 + 1), m = moindres(U, P), fin = 1960 + i1;
      var R = Repere(cad.hote, { x0: 3, x1: 10, y0: -1, y1: 15, H: p.H || 420, lx: 'taux de chômage, en %', ly: 'inflation, en %', aria: 'Inflation et chômage aux États-Unis, année par année' });
      USA.u.forEach(function (x, i) { if (i < i0 || i > i1) R.point(x, USA.pi[i], C.grille, 3); });
      R.courbe(function (x) { return m.a + m.b * x; }, Math.min.apply(null, U), Math.max.apply(null, U), { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, 2);
      R.chemin(U.map(function (x, i) { return [x, P[i]]; }), { stroke: C.s1, 'stroke-width': 1.6, 'stroke-opacity': 0.7 });
      var poses = [], ordre = U.map(function (x, i) { return i; }); ordre.sort(function (i, j) { return (i === 0 || i === U.length - 1 ? 0 : 1) - (j === 0 || j === U.length - 1 ? 0 : 1) || i - j; });
      U.forEach(function (x, i) { R.point(x, P[i], C.s1, i === 0 || i === U.length - 1 ? 5.5 : 4); });
      ordre.forEach(function (i) {
        var px = R.X(U[i]), py = R.Y(P[i]);
        if (poses.every(function (q) { return Math.abs(q[0] - px) > 42 || Math.abs(q[1] - py) > 17; })) { poses.push([px, py]); R.etiquette(U[i], P[i], String(v.a + i), { dx: 7, dy: -6, taille: 11.5, col: C.s1 }); }
      });
      cad.legende([{ nom: v.a + ' à ' + fin, col: C.s1 }, { nom: 'droite d’ajustement', col: C.s3, tirets: true }, { nom: 'autres années', col: '#CFC6B4' }]);
      var tx = '<span><em>De ' + v.a + ' à ' + fin + ', corrélation</em> <b>' + signe(m.r, 2) + '</b></span><span><em>Pente</em> <b>' + signe(m.b, 2) + '</b> point d’inflation par point de chômage</span>';
      var reg = m.r < -0.6 ? 'L’inflation et le chômage varient en sens inverse : l’arbitrage paraît stable, et la période semble donner raison à la courbe de Phillips.'
        : (m.r > 0.2 ? 'L’inflation et le chômage augmentent ou diminuent ensemble : c’est la stagflation, que la courbe de Phillips d’origine n’explique pas.' : 'Aucune relation nette n’apparaît : les anticipations d’inflation et les chocs d’offre déplacent la courbe d’une année à l’autre.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Faites glisser la première année de 1960 à 1970 pour voir la relation disparaître.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- règle de Taylor (1.2.1.2) ---------- */
  G.taylor = function (zone, p) {
    var cad = Cadre(zone), per = p.per || '1983-2007';
    cad.choix('Années observées', [['1960-1979', '1960 à 1979'], ['1980-1986', '1980 à 1986'], ['1983-2007', '1983 à 2007'], ['2008-2021', '2008 à 2021'], ['2022-2025', '2022 à 2025']], per, function (x) { G.taylor(zone, Object.assign({}, p, { per: x })); });
    var v = cad.curseurs([
      { k: 'a', lab: 'Réaction à l’inflation $φ_{π}', min: 0.5, max: 2.5, step: 0.1, val: 1.5, f: function (x) { return fr(x, 1); } },
      { k: 'b', lab: 'Réaction à l’activité $φ_{y}', min: 0, max: 1, step: 0.1, val: 0.5, f: function (x) { return fr(x, 1); } },
      { k: 'y', lab: 'Écart de production $y', min: -6, max: 4, step: 0.5, val: 0, f: function (x) { return signe(x, 1) + '\u00a0%'; } },
      { k: 'r', lab: 'Taux réel neutre $r^{*}', min: 0, max: 3, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + '\u00a0%'; } },
      { k: 'c', lab: 'Cible d’inflation $π^{*}', min: 0, max: 4, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var reg0 = function (x) { return v.r + v.c + v.a * (x - v.c) + v.b * v.y; }, bn = per.split('-').map(Number), i0 = bn[0] - 1960, i1 = bn[1] - 1960, P = USA.pi.slice(i0, i1 + 1), F = USA.ff.slice(i0, i1 + 1), m = moindres(P, F);
      var R = Repere(cad.hote, { x0: -1, x1: 14, y0: -2, y1: 18, H: p.H || 420, lx: 'inflation, en %', ly: 'taux directeur, en %', aria: 'Règle de Taylor et taux des fonds fédéraux observé selon l’inflation' });
      R.segment(-1, 0, 14, 0, { stroke: C.axe, 'stroke-width': 1.2 });
      R.courbe(function (x) { return x + v.r; }, -1, 14, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }, 2);
      R.courbe(function (x) { return Math.max(0, reg0(x)); }, -1, 14, { stroke: C.s1, 'stroke-width': 2.8 }, 300);
      P.forEach(function (x, i) { R.point(x, F[i], C.s2, 4.2); }); 
      var coins = R.etroit ? [0, P.length - 1] : P.map(function (x, i) { return i; }).filter(function (i) { return i === 0 || i === P.length - 1 || F[i] === Math.max.apply(null, F) || P[i] === Math.max.apply(null, P); });
      coins.forEach(function (i) { R.etiquette(P[i], F[i], String(bn[0] + i), { dx: 7, dy: -5, taille: 11.5, col: C.s2 }); });
      cad.legende([{ nom: 'règle, avec la borne zéro', col: C.s1 }, { nom: 'taux réel constant', col: C.gris, tirets: true }, { nom: 'taux des fonds fédéraux observé', col: C.s2 }]);
      var ecart = F.reduce(function (s, y, i) { return s + y - Math.max(0, reg0(P[i])); }, 0) / F.length;
      var tx = '<span><em>Taux prescrit</em> pour 5\u00a0% d’inflation : <b>' + fr(Math.max(0, reg0(5)), 1) + '\u00a0%</b></span><span><em>De ' + bn[0] + ' à ' + bn[1] + ',</em> un point d’inflation va de pair avec <b>' + signe(m.b, 1) + ' point</b> de taux directeur</span><span><em>Écart moyen à la règle</em> <b>' + signe(ecart, 1) + ' point</b></span>';
      var reg = v.a <= 1 ? 'Le coefficient ne dépasse pas 1 : quand l’inflation augmente, le taux réel baisse, ce qui stimule la demande et entretient la hausse des prix. Le principe de Taylor n’est pas respecté.'
        : 'Le coefficient dépasse 1 : le taux directeur augmente plus que l’inflation, le taux réel s’élève et freine la demande. Le principe de Taylor est respecté.';
      if (per === '1960-1979') reg += ' Avant 1980, le taux observé augmente moins que l’inflation : le taux réel a baissé quand les prix accéléraient.';
      if (per === '1983-2007') reg += ' Pendant la Grande modération, le taux observé réagit plus qu’un pour un à l’inflation.';
      if (per === '2008-2021') reg += ' Le taux directeur bute sur la borne zéro : la règle ne peut plus être suivie quand elle prescrit un taux négatif.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Taylor (1993) retenait ' + htmlMath('$φ_{π}') + ' = 1,5, ' + htmlMath('$φ_{y}') + ' = 0,5 et 2\u00a0% pour ' + htmlMath('$r^{*}$ et $π^{*}') + '. Le taux observé dépend aussi de l’activité, que le graphique ne montre pas.</span>');
      R.survol([{ nom: 'taux prescrit', f: function (x) { return Math.max(0, reg0(x)); }, col: C.s1, fv: function (y) { return fr(y, 1) + '\u00a0%'; } }], { fx: function (x) { return 'inflation ' + fr(x, 1) + '\u00a0%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- coûts de menu (1.2.1.2) ---------- */
  G.menu = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'A', lab: 'Demande après le choc $A', min: 38, max: 62, step: 1, val: 44, f: function (x) { return fr(x, 0) + ' (50 au départ)'; } },
      { k: 'z', lab: 'Coût de la révision du prix $z', min: 0, max: 40, step: 1, val: 12, f: function (x) { return fr(x, 0); } },
      { k: 'c', lab: 'Coût marginal $c', min: 0, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var c = v.c, p0 = (50 + c) / 2, p1 = (v.A + c) / 2, P0 = function (x) { return (x - c) * Math.max(0, 50 - x); }, P1 = function (x) { return (x - c) * Math.max(0, v.A - x); };
      var perte = P1(p1) - P1(p0), garde = perte <= v.z, q1 = v.A - p1, q0 = v.A - p0, W = function (q) { return v.A * q - q * q / 2 - c * q; }, dW = W(q1) - W(q0);
      var x0 = Math.max(c, p0 - 14), x1 = p0 + 14, hi = Math.ceil(Math.max(P0(p0), P1(p1)) * 1.12 / 50) * 50;
      var R = Repere(cad.hote, { x0: x0, x1: x1, y0: 0, y1: hi, H: p.H || 400, lx: 'prix $p', ly: 'profit de l’entreprise', aria: 'Profit de l’entreprise selon son prix avant et après un choc de demande, coût de menu' });
      R.courbe(P0, x0, x1, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, 200); R.courbe(P1, x0, x1, { stroke: C.s1, 'stroke-width': 2.8 }, 200);
      R.segment(p0, 0, p0, hi, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot'); R.etiquette(p0, hi, 'ancien prix', { dx: 5, dy: 14, taille: 12, col: C.gris });
      R.segment(x0, P1(p1), x1, P1(p1), { stroke: C.s1, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      R.segment(x0, P1(p1) - v.z, x1, P1(p1) - v.z, { stroke: C.s3, 'stroke-width': 1.6, 'stroke-dasharray': '7 5' });
      R.point(p1, P1(p1), C.s1, 6); R.point(p0, P1(p0), C.encre, 5.5, true);
      cad.legende([{ nom: 'profit après le choc', col: C.s1 }, { nom: 'profit avant le choc', col: C.s2, tirets: true }, { nom: 'profit maximal moins le coût de révision', col: C.s3, tirets: true }]);
      var tx = '<span><em>Nouveau prix optimal</em> <b>' + fr(p1, 1) + '</b>, contre ' + fr(p0, 1) + '</span><span><em>Perte de l’entreprise si elle garde son prix</em> <b>' + fr(perte, 1) + '</b></span><span><em>Effet sur le surplus total</em> <b>' + signe(-dW, 1) + '</b></span>';
      var reg = v.A === 50 ? 'Aucun choc : le prix en vigueur est le meilleur.' : (garde ? 'L’entreprise garde son prix : la perte (' + fr(perte, 1) + ') est inférieure au coût de la révision (' + fr(v.z, 0) + '). La production passe de ' + fr(50 - p0, 1) + ' à ' + fr(q0, 1) + ', au lieu de ' + fr(q1, 1) + ' avec un prix révisé : le choc de demande a un effet réel.' : 'L’entreprise révise son prix : la perte (' + fr(perte, 1) + ') dépasse le coût de la révision (' + fr(v.z, 0) + '). Le choc de demande agit davantage sur le prix et moins sur la production.');
      if (garde && v.A < 50) reg += ' La perte pour la collectivité est ' + fr(dW / Math.max(perte, 0.01), 0) + ' fois celle de l’entreprise.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Demande : ' + htmlMath('$q$ = $A$ − $p') + '. Près de son maximum, la courbe de profit est presque plate : une petite erreur de prix coûte très peu.</span>');
      R.survol([{ nom: 'profit après le choc', f: P1, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return 'prix ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Becker : probabilité et montant de la sanction (1.2.1.3) ---------- */
  G.sanction = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Sanction espérée visée $pf', min: 5, max: 60, step: 0.5, val: 13.5, f: function (x) { return fr(x, 2) + '\u00a0€'; } },
      { k: 'p', lab: 'Probabilité d’être sanctionné $p', min: 0.5, max: 20, step: 0.5, val: 10, f: function (x) { return fr(x, 1) + '\u00a0%'; } },
      { k: 'm', lab: 'Amende maximale $f_{max}', min: 200, max: 2000, step: 50, val: 1350, f: function (x) { return fr(x, 0) + '\u00a0€'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var iso = function (x) { return x <= 0 ? 9999 : 100 * v.s / x; }, f = iso(v.p), possible = f <= v.m + 0.5, po = 100 * v.s / v.m;
      var R = Repere(cad.hote, { x0: 0, x1: 20, y0: 0, y1: 2100, H: p.H || 390, lx: 'probabilité d’être sanctionné, en %', ly: 'montant de l’amende, en euros', aria: 'Couples de probabilité et d’amende donnant la même sanction espérée chez Becker' });
      R.aire(function () { return 2100; }, function () { return v.m; }, 0, 20, C.pale, 0.16); R.segment(0, v.m, 20, v.m, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }); R.etiquette(20, v.m, 'amende maximale', { anchor: 'end', dy: -7, taille: 12, col: C.gris });
      R.courbe(iso, 0.2, 20, { stroke: C.s2, 'stroke-width': 2.6 }, 400);
      if (f <= 2100) { R.guide(v.p, f, null, null, C.pale); R.point(v.p, f, C.s1, 6.5); R.etiquette(v.p, f, fr(f, 0) + '\u00a0€', { dx: 9, dy: -8, taille: 12.5, col: C.s1, gras: true }); }
      if (po <= 20) { R.point(po, v.m, C.s3, 6); R.etiquette(po, v.m, 'optimum de Becker', { dx: 9, dy: 17, taille: 12, col: C.s3 }); }
      cad.legende([{ nom: 'même sanction espérée, donc même dissuasion', col: C.s2 }, { nom: 'politique choisie', col: C.s1 }, { nom: 'politique la moins coûteuse', col: C.s3 }]);
      var tx = '<span><em>Amende nécessaire</em> <b>' + fr(f, 0) + '\u00a0€</b></span><span><em>Contrôles par rapport à l’optimum</em> <b>' + fr(v.p / po, 1) + ' fois</b> plus nombreux</span>';
      if (v.p < po) tx = '<span><em>Amende nécessaire</em> <b>' + fr(f, 0) + '\u00a0€</b></span>';
      var reg = !possible ? 'Cette amende dépasse le maximum applicable : la dissuasion visée exige des contrôles plus fréquents, au moins ' + fr(po, 1) + '\u00a0% de chances d’être sanctionné.' : (Math.abs(v.p - po) < 0.3 ? 'L’amende est à son maximum et les contrôles sont réduits au minimum : c’est la politique la moins coûteuse pour ce niveau de dissuasion.' : 'La même dissuasion s’obtient avec moins de contrôles et une amende plus élevée : en remontant la courbe jusqu’au maximum, l’État économise des contrôles sans changer le nombre de délits.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Le raisonnement suppose des individus neutres au risque et bien informés, et une amende sans coût social.</span>');
      R.survol([{ nom: 'amende', f: function (x) { return x < 0.6 ? null : iso(x); }, col: C.s2, fv: function (y) { return fr(y, 0) + '\u00a0€'; } }], { fx: function (x) { return 'probabilité ' + fr(x, 1) + '\u00a0%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- droite des moindres carrés, variable omise (1.2.2.1) ---------- */
  G.regression = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'mco';
    cad.choix('Afficher', [['mco', 'Ajuster une droite'], ['omise', 'Corrélation sans causalité']], mode, function (x) { G.regression(zone, { mode: x }); });
    var defs = mode === 'mco'
      ? [{ k: 'b', lab: 'Propension à consommer dans la population $b', min: 0, max: 1, step: 0.05, val: 0.7, f: function (x) { return fr(x, 2); } }, { k: 's', lab: 'Dispersion de la perturbation $u', min: 1, max: 20, step: 1, val: 8, f: function (x) { return fr(x, 0); } }]
      : [{ k: 'g', lab: 'Influence de la cause commune', min: 0, max: 3, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }, { k: 'b', lab: 'Effet véritable de $x$ sur $y', min: -1, max: 1, step: 0.1, val: 0, f: function (x) { return signe(x, 1); } }];
    defs.push({ k: 'n', lab: 'Nombre d’observations $n', min: 10, max: 200, step: 10, val: mode === 'mco' ? 60 : 150, f: function (x) { return fr(x, 0); } }, { k: 'e', lab: 'Échantillon tiré', min: 1, max: 50, step: 1, val: mode === 'mco' ? 1 : 2, f: function (x) { return 'n°\u00a0' + x; } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(v.e * 97 + 13), X = [], Y = [], Z = [], i, z, x, R, m, tx, reg;
      if (mode === 'mco') {
        for (i = 0; i < v.n; i++) { x = 20 + 80 * h.u(); X.push(x); Y.push(15 + v.b * x + v.s * h.n()); }
        m = moindres(X, Y);
        R = Repere(cad.hote, { x0: 0, x1: 110, y0: 0, y1: 120, H: p.H || 400, lx: 'revenu $R', ly: 'consommation $C', aria: 'Nuage de points et droite des moindres carrés de la consommation sur le revenu' });
        X.forEach(function (a, k) { R.segment(a, Y[k], a, m.a + m.b * a, { stroke: C.pale, 'stroke-width': 1, 'stroke-opacity': 0.45 }); });
        R.courbe(function (t) { return 15 + v.b * t; }, 0, 110, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, 2); R.courbe(function (t) { return m.a + m.b * t; }, 0, 110, { stroke: C.s1, 'stroke-width': 2.8 }, 2);
        X.forEach(function (a, k) { R.point(a, Y[k], C.encre, 3.4); });
        cad.legende([{ nom: 'droite estimée', col: C.s1 }, { nom: 'relation dans la population', col: C.s2, tirets: true }]);
        var q = 1.96 + 2.4 / Math.max(3, v.n - 2), b0 = m.b - q * m.et, b1 = m.b + q * m.et;
        tx = '<span><em>Pente estimée</em> <b>' + fr(m.b, 2) + '</b>, pour ' + fr(v.b, 2) + ' dans la population</span><span><em>Intervalle à 95\u00a0%</em> de ' + fr(b0, 2) + ' à ' + fr(b1, 2) + '</span><span>' + htmlMath('$R^{2}') + ' = <b>' + fr(m.r2, 2) + '</b></span>';
        reg = 'La droite rend minimale la somme des carrés des écarts verticaux. ' + (b0 > 0 || b1 < 0 ? 'L’intervalle ne contient pas zéro : l’échantillon permet de conclure que la consommation dépend du revenu.' : 'L’intervalle contient zéro : l’échantillon ne permet pas de conclure, soit qu’il soit trop petit, soit que la perturbation soit trop dispersée.') + (v.b < b0 || v.b > b1 ? ' La vraie valeur est ici hors de l’intervalle, ce qui arrive dans un échantillon sur vingt environ.' : '');
        R.survol([{ nom: 'consommation estimée', f: function (t) { return m.a + m.b * t; }, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (t) { return 'revenu ' + fr(t, 0); } });
      } else {
        for (i = 0; i < v.n; i++) { z = h.n(); x = v.g * z + h.n(); Z.push(z); X.push(x); Y.push(v.g * z + v.b * x + h.n()); }
        m = moindres(X, Y);
        var ax = moindres(Z, X), ay = moindres(Z, Y), rx = X.map(function (a, k) { return a - ax.a - ax.b * Z[k]; }), ry = Y.map(function (a, k) { return a - ay.a - ay.b * Z[k]; }), net = moindres(rx, ry), L = 9;
        R = Repere(cad.hote, { x0: -L, x1: L, y0: -L, y1: L, H: p.H || 400, lx: 'variable $x', ly: 'variable $y', aria: 'Corrélation entre deux variables qui dépendent d’une cause commune' });
        R.courbe(function (t) { return m.a + m.b * t; }, -L, L, { stroke: C.s1, 'stroke-width': 2.8 }, 2);
        X.forEach(function (a, k) { R.point(a, Y[k], Z[k] > 0.43 ? C.s3 : (Z[k] < -0.43 ? C.s2 : C.pale), 3.8); });
        cad.legende([{ nom: 'droite estimée sans la cause commune', col: C.s1 }, { nom: 'cause commune faible', col: C.s2 }, { nom: 'moyenne', col: C.pale }, { nom: 'forte', col: C.s3 }]);
        tx = '<span><em>Corrélation entre</em> ' + htmlMath('$x$ et $y') + ' : <b>' + signe(m.r, 2) + '</b></span><span><em>Pente sans la cause commune</em> <b>' + signe(m.b, 2) + '</b></span><span><em>Pente à cause commune donnée</em> <b>' + signe(net.b, 2) + '</b>, pour un effet véritable de ' + signe(v.b, 1) + '</span>';
        reg = v.g > 0.8 && Math.abs(v.b) < 0.05 ? 'Les deux variables sont liées sans qu’aucune n’agisse sur l’autre : elles dépendent toutes deux de la même cause. À cause commune donnée, la relation disparaît, aux aléas de l’échantillon près.' : (Math.abs(m.b - v.b) > 0.25 ? 'La cause commune, omise, fausse la pente : elle attribue à ' + htmlMath('$x') + ' un effet qui n’est pas le sien. En la prenant en compte, on retrouve l’effet véritable.' : 'La cause commune joue peu : la pente estimée est proche de l’effet véritable.');
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Données simulées.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Boudon : effet cumulatif des bifurcations (1.2.3.1) ---------- */
  G.bifurcations = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'h', lab: 'Poursuite à chaque palier, origine favorisée $p_{h}', min: 60, max: 100, step: 1, val: 90, f: function (x) { return fr(x, 0) + '\u00a0%'; } },
      { k: 'l', lab: 'Poursuite à chaque palier, origine modeste $p_{ℓ}', min: 40, max: 100, step: 1, val: 70, f: function (x) { return fr(x, 0) + '\u00a0%'; } },
      { k: 'k', lab: 'Nombre de paliers d’orientation $k', min: 1, max: 10, step: 1, val: 4, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var N = 10, A = [], B = [], j; for (j = 0; j <= N; j++) { A.push([j, 100 * Math.pow(v.h / 100, j)]); B.push([j, 100 * Math.pow(v.l / 100, j)]); }
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: 105, yt: [0, 20, 40, 60, 80, 100], H: p.H || 380, lx: 'paliers d’orientation franchis', ly: 'élèves encore en études, en %', xt: R0(), aria: 'Part des élèves qui poursuivent leurs études selon l’origine sociale et le nombre de paliers' });
      R.aire(function (x) { return 100 * Math.pow(v.h / 100, x); }, function (x) { return 100 * Math.pow(v.l / 100, x); }, 0, v.k, C.s3, 0.12);
      R.chemin(A, { stroke: C.s2, 'stroke-width': 2.4 }); R.chemin(B, { stroke: C.s1, 'stroke-width': 2.4 });
      A.forEach(function (q) { R.point(q[0], q[1], C.s2, q[0] === v.k ? 6.5 : 3.4); }); B.forEach(function (q) { R.point(q[0], q[1], C.s1, q[0] === v.k ? 6.5 : 3.4); });
      var a = A[v.k][1], b = B[v.k][1]; R.etiquette(v.k, a, fr(a, 0) + '\u00a0%', { dx: 8, dy: -9, taille: 12.5, col: C.s2, gras: true }); R.etiquette(v.k, b, fr(b, 0) + '\u00a0%', { dx: 8, dy: -9, taille: 12.5, col: C.s1, gras: true });
      cad.legende([{ nom: 'origine favorisée', col: C.s2 }, { nom: 'origine modeste', col: C.s1 }]);
      var r1 = v.h / v.l, tx = '<span><em>Rapport des chances à chaque palier</em> <b>' + fr(r1, 2) + '</b></span><span><em>Rapport au bout de ' + v.k + ' palier' + (v.k > 1 ? 's' : '') + '</em> <b>' + fr(a / b, 1) + '</b></span><span><em>Écart</em> ' + fr(a - b, 0) + ' points</span>';
      var reg = Math.abs(v.h - v.l) < 0.5 ? 'À résultats identiques, les deux groupes font les mêmes choix : l’origine ne joue plus aucun rôle à l’orientation.' : (v.h < v.l ? 'Les élèves d’origine modeste poursuivent ici plus souvent : l’inégalité s’inverse et se cumule de la même façon.' : 'Un écart modeste à chaque décision se multiplie de palier en palier. Allonger les études peut donc accroître l’inégalité finale, même si l’écart à chaque palier se réduit.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Essayez 75\u00a0% et six paliers au lieu de 70\u00a0% et quatre : le rapport final augmente. Valeurs illustratives.</span>');
      R.survol([{ nom: 'origine favorisée', f: function (x) { return A[Math.round(x)][1]; }, col: C.s2, fv: function (y) { return fr(y, 0) + '\u00a0%'; } }, { nom: 'origine modeste', f: function (x) { return B[Math.round(x)][1]; }, col: C.s1, fv: function (y) { return fr(y, 0) + '\u00a0%'; } }], { pas: 1, fx: function (x) { return fr(x, 0) + ' palier' + (x > 1 ? 's' : ''); } });
    }
    function R0() { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- destinées sociales, France, 2023 (1.2.3.3) ---------- */
  G.mobilite = function (zone, p) {
    var cad = Cadre(zone), sx = p.sx || 'h', o1 = p.o1 === undefined ? 2 : +p.o1, o2 = p.o2 === undefined ? 5 : +p.o2;
    var T = p[sx], noms = sx === 'h' ? ['agriculteur', 'artisan, commerçant, chef d’entreprise', 'cadre', 'profession intermédiaire', 'employé ou ouvrier qualifié', 'employé ou ouvrier peu qualifié'] : ['agricultrice', 'artisane, commerçante, cheffe d’entreprise', 'cadre', 'profession intermédiaire', 'employée ou ouvrière qualifiée', 'employée ou ouvrière peu qualifiée'];
    var re = function (x) { return function (val) { var q = { sx: sx, o1: o1, o2: o2 }; q[x] = val; G.mobilite(zone, Object.assign({}, p, q)); }; }, opt = noms.map(function (n, i) { return [String(i), n]; });
    cad.choix('Deuxième origine', opt, String(o2), re('o2')); cad.choix('Première origine', opt, String(o1), re('o1')); cad.choix('Population', [['h', 'Hommes, selon leur père'], ['f', 'Femmes, selon leur mère']], sx, re('sx'));
    function dessiner() {
      cad.vider();
      var court = ['Agric.', 'Indép.', 'Cadre', 'Interm.', 'Qualif.', 'Peu q.', 'Tous'];
      var R = Repere(cad.hote, { x0: 0, x1: 7, y0: 0, y1: 100, H: p.H || 430, d: 10, lx: sx === 'h' ? 'catégorie du père' : 'catégorie de la mère', ly: sx === 'h' ? 'catégorie des fils, en %' : 'catégorie des filles, en %', xt: [], yt: [0, 20, 40, 60, 80, 100], aria: 'Répartition des enfants selon leur catégorie sociale et celle de leur parent, France, 2023' });
      T.forEach(function (L, i) {
        var bas = 0, s = L.reduce(function (a, b) { return a + b; }, 0), fort = i === o1 || i === o2 || i === 6;
        L.forEach(function (x, j) {
          var h = 100 * x / s, y0 = bas; bas += h;
          el('rect', { x: R.X(i + 0.1), y: R.Y(bas) + 1, width: R.X(i + 0.9) - R.X(i + 0.1), height: Math.max(0.5, R.Y(y0) - R.Y(bas) - 2), fill: C6[j], 'fill-opacity': fort ? 0.95 : 0.42, rx: 1.5 }, R.svg);
          if (h >= (R.etroit ? 8 : 5)) { var t = el('text', { x: R.X(i + 0.5), y: (R.Y(y0) + R.Y(bas)) / 2 + 4, 'text-anchor': 'middle', 'font-size': R.etroit ? 11 : 12, fill: fort ? '#fff' : C.encre }, R.svg); t.textContent = fr(x, 0); }
        });
        var e = el('text', { x: R.X(i + 0.5), y: R.H - 27, 'text-anchor': 'middle', 'font-size': R.etroit ? 10.5 : 12.5, fill: C.encre, 'font-weight': fort && i < 6 ? 600 : 400 }, R.svg); e.textContent = court[i];
      });
      cad.legende(noms.map(function (n, j) { return { nom: n, col: C6[j] }; }));
      var a = T[o1], b = T[o2], pop = function (L) { return L[4] + L[5]; }, rc = (a[2] / pop(a)) / (b[2] / pop(b));
      var enf = sx === 'h' ? 'fils' : 'filles', par = sx === 'h' ? 'père ' : 'mère ', tx = '<span><em>Devenus cadres</em> ' + a[2].toFixed(1).replace('.', ',') + '\u00a0% des ' + enf + ' de ' + par + noms[o1] + ', ' + b[2].toFixed(1).replace('.', ',') + '\u00a0% des ' + enf + ' de ' + par + noms[o2] + '</span><span><em>Rapport des chances relatives,</em> cadre plutôt qu’employé ou ouvrier : <b>' + fr(rc, 1) + '</b></span>';
      if (sx === 'f') tx = tx.replace('Devenus', 'Devenues').replace('employé ou ouvrier :', 'employée ou ouvrière :');
      var reg = o1 === o2 ? 'Choisissez deux origines différentes pour comparer leurs chances.' : (Math.abs(Math.log(rc)) < 0.2 ? 'Les deux origines offrent presque les mêmes chances d’accès aux positions de cadre.' : 'À structure des emplois donnée, les chances relatives de devenir cadre plutôt qu’employé ou ouvrier sont ' + fr(rc > 1 ? rc : 1 / rc, 1) + ' fois plus élevées pour la ' + (rc > 1 ? 'première' : 'deuxième') + ' origine. Un rapport de 1 signalerait une société parfaitement fluide.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Chaque colonne répartit 100 ' + (sx === 'h' ? 'fils' : 'filles') + ' d’une même origine ; la dernière porte sur l’ensemble.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- composer des taux, croître à taux constant (1.3.2.6) ---------- */
  G.taux = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'compose';
    cad.choix('Afficher', [['compose', 'Deux variations successives'], ['constant', 'Croissance à taux constant']], mode, function (x) { G.taux(zone, { mode: x }); });
    var pc = function (x) { return signe(x, Math.abs(x % 1) > 0.01 ? 1 : 0) + '\u00a0%'; };
    var v = cad.curseurs(mode === 'compose' ? [{ k: 'a', lab: 'Première variation $t_{1}', min: -50, max: 100, step: 1, val: 10, f: pc }, { k: 'b', lab: 'Deuxième variation $t_{2}', min: -50, max: 100, step: 1, val: -10, f: pc }]
      : [{ k: 'g', lab: 'Croissance annuelle $g', min: 0.5, max: 10, step: 0.5, val: 2, f: pc }, { k: 'h', lab: 'Croissance de comparaison', min: 0.5, max: 10, step: 0.5, val: 1, f: pc }, { k: 'n', lab: 'Nombre d’années $n', min: 5, max: 100, step: 5, val: 50, f: function (x) { return fr(x, 0); } }], dessiner);
    function dessiner() {
      cad.vider(); var R, tx, reg;
      if (mode === 'compose') {
        var V1 = 100 * (1 + v.a / 100), V2 = V1 * (1 + v.b / 100), g = 100 * (Math.sqrt(V2 / 100) - 1), hi = Math.max(140, Math.ceil(Math.max(V1, V2, 100) / 20) * 20 + 10);
        R = Repere(cad.hote, { x0: 0, x1: 2, y0: 0, y1: hi, H: p.H || 370, lx: 'périodes', ly: 'indice, 100 au départ', xt: [0, 1, 2], aria: 'Composition de deux taux de variation successifs' });
        R.segment(0, 100, 2, 100, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '4 4' });
        R.courbe(function (x) { return 100 * Math.pow(1 + g / 100, x); }, 0, 2, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, 60); R.chemin([[0, 100], [1, V1], [2, V2]], { stroke: C.s1, 'stroke-width': 2.8 });
        R.point(0, 100, C.gris, 5); R.point(1, V1, C.s1, 5.5); R.point(2, V2, C.s1, 6.5); R.etiquette(1, V1, fr(V1, 1), { dx: 0, dy: -10, anchor: 'middle', taille: 13, col: C.s1 }); R.etiquette(2, V2, fr(V2, 1), { dx: -8, dy: V2 > V1 ? -10 : 20, anchor: 'end', taille: 13, col: C.s1, gras: true });
        cad.legende([{ nom: 'évolution observée', col: C.s1 }, { nom: 'évolution au taux moyen', col: C.s2, tirets: true }]);
        tx = '<span><em>Variation totale</em> <b>' + signe(V2 - 100, 1) + '\u00a0%</b></span><span><em>Somme des deux taux</em> ' + signe(v.a + v.b, 0) + '\u00a0%</span><span><em>Taux moyen par période</em> <b>' + signe(g, 2) + '\u00a0%</b>, contre ' + signe((v.a + v.b) / 2, 1) + '\u00a0% pour la moyenne des taux</span>';
        reg = 'Les coefficients multiplicateurs se multiplient : ' + fr(1 + v.a / 100, 2) + ' × ' + fr(1 + v.b / 100, 2) + ' = ' + fr(V2 / 100, 3) + '. ' + (v.a === 0 && v.b === 0 ? '' : (Math.abs(V2 - 100 - v.a - v.b) < 0.05 ? 'L’erreur est ici négligeable.' : 'Additionner les taux conduit à une erreur de ' + fr(Math.abs(V2 - 100 - v.a - v.b), 1) + ' point' + (Math.abs(V2 - 100 - v.a - v.b) >= 2 ? 's' : '') + ', égale au produit des deux taux.'));
        if (v.b !== 0 && v.a !== 0 && Math.abs(v.a + v.b) < 0.5) reg += ' Une baisse de même taux ne compense jamais une hausse : elle s’applique à une valeur plus élevée.';
      } else {
        var f = function (x) { return 100 * Math.pow(1 + v.g / 100, x); }, k = function (x) { return 100 * Math.pow(1 + v.h / 100, x); }, D = Math.log(2) / Math.log(1 + v.g / 100), top = Math.max(f(v.n), k(v.n)) * 1.08;
        R = Repere(cad.hote, { x0: 0, x1: v.n, y0: 0, y1: Math.max(220, top), H: p.H || 370, lx: 'années', ly: 'indice, 100 au départ', aria: 'Croissance à taux constant et temps de doublement' });
        R.courbe(k, 0, v.n, { stroke: C.s2, 'stroke-width': 2 }, 100); R.courbe(f, 0, v.n, { stroke: C.s1, 'stroke-width': 2.8 }, 100);
        if (D <= v.n) { R.guide(D, 200, null, null, C.pale); R.point(D, 200, C.s3, 6); R.etiquette(D, 200, 'doublement', { dx: 9, dy: 17, taille: 12.5, col: C.s3 }); }
        cad.legende([{ nom: 'croissance de ' + pc(v.g), col: C.s1 }, { nom: 'croissance de ' + pc(v.h), col: C.s2 }]);
        tx = '<span><em>Après ' + v.n + ' ans</em> ' + fr(f(v.n), 0) + ' contre ' + fr(k(v.n), 0) + '</span><span><em>Temps de doublement</em> <b>' + fr(D, 1) + ' ans</b> ; règle de 70 : ' + fr(70 / v.g, 0) + ' ans</span>';
        reg = 'La croissance s’applique chaque année à un niveau plus élevé : la courbe est exponentielle, et ' + (Math.abs(v.g - v.h) < 0.01 ? 'deux taux égaux donnent la même trajectoire.' : 'un écart de ' + fr(Math.abs(v.g - v.h), 1) + ' point conduit, en ' + v.n + ' ans, à un niveau ' + fr(Math.max(f(v.n), k(v.n)) / Math.min(f(v.n), k(v.n)), 1) + ' fois plus élevé.') + (v.g > 7 ? ' La règle de 70 perd en précision quand le taux est élevé.' : '');
        R.survol([{ nom: 'premier taux', f: f, col: C.s1, fv: function (y) { return fr(y, 0); } }, { nom: 'comparaison', f: k, col: C.s2, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'année ' + fr(x, 0); } });
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- indices de Laspeyres, de Paasche et de Fisher (1.3.2.6) ---------- */
  G.indices = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'p1', lab: 'Prix du bien 1 à la date 1 (10 au départ)', min: 5, max: 20, step: 1, val: 12, f: function (x) { return fr(x, 0); } },
      { k: 'q1', lab: 'Quantité du bien 1 (5 au départ)', min: 1, max: 10, step: 1, val: 5, f: function (x) { return fr(x, 0); } },
      { k: 'p2', lab: 'Prix du bien 2 à la date 1 (20 au départ)', min: 10, max: 40, step: 1, val: 20, f: function (x) { return fr(x, 0); } },
      { k: 'q2', lab: 'Quantité du bien 2 (5 au départ)', min: 1, max: 10, step: 1, val: 6, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var V00 = 150, V01 = 10 * v.q1 + 20 * v.q2, V10 = 5 * v.p1 + 5 * v.p2, V11 = v.p1 * v.q1 + v.p2 * v.q2, Lq = V01 / V00, Pq = V11 / V10, Lp = V10 / V00, Pp = V11 / V01, Fq = Math.sqrt(Lq * Pq), Fp = Math.sqrt(Lp * Pp), I = V11 / V00;
      var t = [Lq, Pq, Lp, Pp, I, 1], lo = Math.floor(Math.min.apply(null, t) * 10 - 0.5) / 10, hi = Math.ceil(Math.max.apply(null, t) * 10 + 0.5) / 10;
      var R = Repere(cad.hote, { x0: lo, x1: hi, y0: 0, y1: 3.4, g: 64, H: p.H || 300, lx: 'indice, 1 au départ', yt: [0.7, 1.7, 2.7], fy: function (y) { return ['prix', 'volume', 'valeur'][Math.round(y - 0.7)]; }, aria: 'Indices de prix, de volume et de valeur de Laspeyres, de Paasche et de Fisher' });
      R.segment(1, 0, 1, 3.4, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      [[0.7, Lp, Pp, Fp], [1.7, Lq, Pq, Fq]].forEach(function (r) { R.segment(Math.min(r[1], r[2]), r[0], Math.max(r[1], r[2]), r[0], { stroke: C.pale, 'stroke-width': 3 }); R.point(r[3], r[0], C.s3, 5); R.point(r[1], r[0], C.s2, 6.5); R.point(r[2], r[0], C.s1, 6.5); });
      R.point(I, 2.7, C.encre, 6.5); R.etiquette(I, 2.7, fr(I, 2), { dx: 11, dy: 4, taille: 13, gras: true });
      cad.legende([{ nom: 'Laspeyres (pondération de départ)', col: C.s2 }, { nom: 'Paasche (pondération d’arrivée)', col: C.s1 }, { nom: 'Fisher', col: C.s3 }]);
      var F3 = function (x) { return fr(x, 3); }, tx = '<span><em>Prix</em> Laspeyres <b>' + F3(Lp) + '</b>, Paasche <b>' + F3(Pp) + '</b>, Fisher ' + F3(Fp) + '</span><span><em>Volume</em> Laspeyres <b>' + F3(Lq) + '</b>, Paasche <b>' + F3(Pq) + '</b>, Fisher ' + F3(Fq) + '</span><span><em>Valeur</em> ' + F3(Lq) + ' × ' + F3(Pp) + ' = ' + F3(Pq) + ' × ' + F3(Lp) + ' = <b>' + F3(I) + '</b></span>';
      var reg = Math.abs(Lp - Pp) < 0.0005 ? 'Les indices de Laspeyres et de Paasche coïncident : les prix ou les quantités ont varié dans les mêmes proportions.'
        : (Lp > Pp ? 'L’indice des prix de Laspeyres dépasse celui de Paasche : les acheteurs se sont reportés sur le bien devenu relativement moins cher, ce que la pondération de départ ignore. Il surestime alors la hausse du coût de la vie.' : 'L’indice des prix de Laspeyres est inférieur à celui de Paasche : la consommation du bien devenu relativement plus cher a augmenté, par exemple parce que les goûts ou les revenus ont changé.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- contributions à la croissance (1.3.2.6) ---------- */
  /* ---------- finances publiques, redistribution, niveau de vie, PISA (25 décembre 2026) ---------- */
  /* barres signées empilées : colonnes [{v: [valeurs], tot}], couleurs, libellés sous l'axe */
  function piles(R, D, cols, noms, m, dec, sansSigne) {
    var fmt = sansSigne ? fr : signe;
    D.forEach(function (d, i) {
      var a = 0, b = 0;
      d.v.forEach(function (x, j) {
        if (Math.abs(x) < 0.001) return;
        var y0 = x > 0 ? a : b, y1 = y0 + x, h; if (x > 0) a = y1; else b = y1;
        h = Math.abs(R.Y(y0) - R.Y(y1));
        var re = el('rect', { x: R.X(i + m), y: Math.min(R.Y(y0), R.Y(y1)) + 1, width: R.X(i + 1 - m) - R.X(i + m), height: Math.max(1, h - 2), fill: cols[j], rx: 1.5 }, R.svg);
        el('title', {}, re).textContent = d.nom + ' : ' + noms[j] + ', ' + fmt(x, dec);
        if (h > 17) { var t = el('text', { x: R.X(i + 0.5) - (d.tot === undefined ? 0 : (R.etroit ? 3 : 8)), y: (R.Y(y0) + R.Y(y1)) / 2 + 4, 'text-anchor': 'middle', 'font-size': R.etroit ? 11 : 12, fill: '#fff', 'pointer-events': 'none' }, R.svg); t.textContent = fmt(x, dec); }
      });
      if (d.tot !== undefined) el('circle', { cx: R.X(i + 1 - m), cy: R.Y(d.tot), r: 6, fill: C.encre, stroke: C.fond, 'stroke-width': 2 }, R.svg);
    });
    el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(D.length), y2: R.Y(0), stroke: C.axe, 'stroke-width': 1.2 }, R.svg);
  }
  /* 1714,1 → 1 714,1 */
  function anglais() { return fr(0.5, 1).charAt(1) === '.'; }
  function mil(x, d) { return fr(x, d).replace(/^(\d)(\d{3})(?!\d)/, '$1' + (anglais() ? ',' : '\u00a0') + '$2'); }
  /* libellés sous chaque colonne, sur une ou deux lignes */
  function sousColonnes(R, L, col2) {
    L.forEach(function (l, i) {
      [].concat(l).forEach(function (t, k) {
        var e = el('text', { x: R.X(i + 0.5), y: R.H - R.zone.b + 17 + 14 * k, 'text-anchor': 'middle', 'font-size': R.etroit ? 11 : 12.5, fill: k ? (col2 || C.gris) : C.encre }, R.svg); e.textContent = t;
      });
    });
  }
  G.detteHistoire = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1', per = '0', fin = p.debut + p.dette.length - 1, d2 = fin - p.solde.length + 1;
    cad.choix('Période', [['0', 'Toutes les années']].concat(p.periodes.map(function (q) { return [String(q[0]), q[0] + '-' + q[1]]; })), per, function (x) { per = x; dessiner(); });
    cad.choix('Afficher', [['v1', 'La dette publique'], ['v2', 'Les dépenses et les recettes']], vue, function (x) { vue = x; dessiner(); });
    function lire(L, a0) { return function (x) { var i = Math.round(x) - a0; return i < 0 || i >= L.length ? null : L[i]; }; }
    function droite(L, a0) { return function (x) { var i = Math.max(0, Math.min(L.length - 1, x - a0)), k = Math.min(L.length - 2, Math.floor(i)); return L[k] + (i - k) * (L[k + 1] - L[k]); }; }
    function dessiner() {
      cad.vider();
      var q = p.periodes.filter(function (z) { return String(z[0]) === per; })[0], pc = function (x) { return fr(x, 1) + '\u00a0%'; }, an = function (x) { return String(Math.round(x)); }, R, tx, reg;
      var a0 = vue === 'v1' ? p.debut : d2, xt = []; for (var t = Math.ceil(a0 / 5) * 5; t <= fin; t += (cad.hote.clientWidth || 640) < 460 ? 10 : 5) xt.push(t);
      var a = q ? Math.max(a0, q[0]) : a0, b = q ? q[1] : fin, vide = q && q[1] <= a0; if (vide) { a = a0; b = fin; }
      if (vue === 'v1') {
        R = Repere(cad.hote, { x0: a0, x1: fin + 1.5, y0: 0, y1: 130, H: p.H || 360, xt: xt, fx: an, yt: [0, 20, 40, 60, 80, 100, 120], ly: 'dette publique, % du PIB', aria: 'Dette publique de la France en pourcentage du PIB, de 1978 à 2025' });
        var D = droite(p.dette, a0), L = lire(p.dette, a0), da = L(a), db = L(b);
        R.aire(D, function () { return 0; }, a, b, C.s1, q ? 0.16 : 0.07);
        R.segment(a0, 60, fin, 60, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }); R.etiquette(a0, 60, 'seuil européen de 60\u00a0%', { dx: 8, dy: -6, taille: 12, col: C.gris });
        R.chemin(p.dette.map(function (y, i) { return [a0 + i, y]; }), { stroke: C.s1, 'stroke-width': 2.6 });
        R.point(a, da, C.s1, 5); R.point(b, db, C.s1, 5);
        R.etiquette(a, da, pc(da), { dx: q ? -8 : 4, dy: -10, anchor: q ? 'end' : 'start', gras: true, taille: 12.5 }); R.etiquette(b, db, pc(db), { dx: -8, dy: -10, anchor: 'end', gras: true, taille: 12.5 });
        cad.legende([]);
        R.survol([{ nom: 'dette publique', f: L, col: C.s1, fv: pc }], { pas: 1, fx: an });
        var pic = null; for (t = a + 1; t <= b; t++) if (pic === null || L(t) - L(t - 1) > L(pic) - L(pic - 1)) pic = t;
        tx = '<span><em>' + a + '</em> <b>' + pc(da) + '</b></span><span><em>' + b + '</em> <b>' + pc(db) + '</b></span><span><em>Variation</em> <b>' + signe(db - da, 1) + ' points de PIB</b></span><span><em>Plus forte hausse annuelle</em> <b>' + signe(L(pic) - L(pic - 1), 1) + ' points</b> en ' + pic + '</span>';
        reg = 'Dette brute consolidée des administrations publiques à la fin de chaque année, au sens du traité de Maastricht.';
      } else {
        R = Repere(cad.hote, { x0: a0, x1: fin + 1.5, y0: 48, y1: 64, H: p.H || 360, xt: xt, fx: an, yt: [48, 52, 56, 60, 64], ly: '% du PIB (l’axe commence à 48)', aria: 'Dépenses et recettes publiques de la France en pourcentage du PIB, de 1995 à 2025' });
        var Fd = droite(p.dep, a0), Fr = droite(p.rec, a0), Ld = lire(p.dep, a0), Lr = lire(p.rec, a0), Ls = lire(p.solde, a0), som = 0, n = 0, pire = a;
        R.aire(Fd, Fr, a, b, C.s3, 0.24);
        R.chemin(p.dep.map(function (y, i) { return [a0 + i, y]; }), { stroke: C.s1, 'stroke-width': 2.6 });
        R.chemin(p.rec.map(function (y, i) { return [a0 + i, y]; }), { stroke: C.s2, 'stroke-width': 2.6 });
        R.point(b, Ld(b), C.s1, 5); R.point(b, Lr(b), C.s2, 5);
        for (t = a; t <= b; t++) { som += Ls(t); n++; if (Ls(t) < Ls(pire)) pire = t; }
        cad.legende([{ nom: 'dépenses publiques', col: C.s1 }, { nom: 'recettes publiques', col: C.s2 }, { nom: 'déficit', col: C.s3 }]);
        R.survol([{ nom: 'dépenses', f: Ld, col: C.s1, fv: pc }, { nom: 'recettes', f: Lr, col: C.s2, fv: pc }], { pas: 1, fx: an });
        tx = '<span><em>Déficit moyen, ' + a + '-' + b + '</em> <b>' + fr(-som / n, 1) + '\u00a0% du PIB</b></span><span><em>Déficit le plus élevé</em> <b>' + pc(-Ls(pire)) + '</b> en ' + pire + '</span><span><em>Déficit en ' + b + '</em> <b>' + pc(-Ls(b)) + '</b></span>';
        reg = (vide ? 'Cette série commence en 1995. ' : '') + 'La surface entre les deux courbes représente le déficit : elle ne disparaît jamais depuis 1995.';
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.detteCauses = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1';
    cad.choix('Afficher', [['v1', 'L’effet « boule de neige »'], ['v2', 'Les intérêts et la croissance séparément']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var net = vue === 'v1', cols = net ? [C.s1, C.s3, '#8A8378'] : [C.s1, C.s3, C.s2, '#8A8378'];
      var noms = net ? ['déficits hors intérêts', 'intérêts moins croissance', 'autres opérations'] : ['déficits hors intérêts', 'intérêts versés', 'croissance du PIB en valeur', 'autres opérations'];
      var D = p.val.map(function (v, i) { return { nom: p.per[i][0] + '-' + p.per[i][1], v: net ? [v[0], v[1] + v[2], v[3]] : v.slice(0, 4), tot: v[4] }; });
      var haut = 0, bas = 0; D.forEach(function (d) { var a = 0, b = 0; d.v.forEach(function (x) { if (x > 0) a += x; else b += x; }); haut = Math.max(haut, a); bas = Math.min(bas, b); });
      var R = Repere(cad.hote, { x0: 0, x1: D.length, y0: Math.floor(bas / 5) * 5, y1: Math.ceil(haut / 5) * 5, H: p.H || 380, d: 12, xt: [], ly: 'variation de la dette, en points de PIB', aria: 'Causes de la variation de la dette publique, par période' });
      piles(R, D, cols, noms, R.etroit ? 0.13 : 0.2, 1);
      sousColonnes(R, D.map(function (d) { return d.nom; }));
      cad.legende(noms.map(function (n, j) { return { nom: n, col: cols[j] }; }).concat([{ nom: 'variation totale', col: C.encre }]));
      cad.cotes(D.map(function (d) { return '<span><em>' + d.nom + '</em> <b>' + signe(d.tot, 1) + '</b></span>'; }).join('') + '<span class="gc-regime">' + (net ? 'Quand la croissance du PIB en valeur dépasse le taux d’intérêt apparent, le terme « intérêts moins croissance » est négatif et réduit le ratio, comme de 2019 à 2025.' : 'Les intérêts augmentent toujours la dette ; la croissance en valeur la réduit toujours en proportion du PIB, sauf en récession.') + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.hausseTaux = function (zone, p) {
    var cad = Cadre(zone), v = cad.curseurs([{ k: 'd', lab: 'Hausse de tous les taux d’intérêt', min: 0.25, max: 3, step: 0.25, val: 1, f: function (x) { return fr(x, 2) + (x >= 2 || (x !== 1 && anglais()) ? ' points' : ' point'); } }], dessiner);
    function dessiner() {
      cad.vider();
      var N = p.an.length, m = 0.2, R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: 60, H: p.H || 330, d: 12, xt: [], yt: [0, 10, 20, 30, 40, 50, 60], ly: 'surcoût annuel, en milliards d’euros', aria: 'Surcoût annuel d’une hausse des taux d’intérêt pour l’État, de la première à la cinquième année' });
      var cum = 0;
      p.an.forEach(function (c, i) {
        var y = c * v.d, est = i === 2 || i === 3; cum += y;
        el('rect', { x: R.X(i + m), y: R.Y(y), width: R.X(i + 1 - m) - R.X(i + m), height: R.Y(0) - R.Y(y), fill: C.s1, 'fill-opacity': est ? 0.45 : 1, rx: 2 }, R.svg);
        R.etiquette(i + 0.5, y, fr(y, 1), { anchor: 'middle', dy: -7, gras: true, taille: 12.5 });
      });
      sousColonnes(R, p.an.map(function (c, i) { return R.etroit ? ['an ' + (i + 1)] : ['année ' + (i + 1)]; }));
      cad.legende([{ nom: 'chiffrage officiel', col: C.s1 }, { nom: 'années interpolées', col: '#CB8E97' }]);
      var y5 = p.an[N - 1] * v.d;
      cad.cotes('<span><em>Première année</em> <b>' + fr(p.an[0] * v.d, 1) + ' milliards d’euros</b></span><span><em>Cinquième année</em> <b>' + fr(y5, 1) + ' milliards</b>, soit ' + fr(100 * y5 / p.ref, 0) + '\u00a0% de la charge de la dette de 2025</span><span class="gc-regime">Le coût augmente d’année en année, parce que seuls les titres arrivés à échéance et les nouveaux emprunts sont émis au taux plus élevé.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.milleEuros = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1', uni = 'u1';
    cad.choix('Unité', [['u1', 'Pour 1\u00a0000 euros'], ['u2', 'En milliards d’euros']], uni, function (x) { uni = x; dessiner(); });
    cad.choix('Afficher', [['v1', 'Où va l’argent public'], ['v2', 'D’où vient l’argent public']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var L = vue === 'v1' ? p.dep : p.rec, W = Math.round(Math.min(720, Math.max(300, cad.hote.clientWidth || 640))), etroit = W < 520, h = etroit ? 37 : 25, g = etroit ? 0 : 292, H = L.length * h + 6, max = L[0][1];
      var f = uni === 'u1' ? function (x) { return fr(1000 * x / p.total, 0); } : function (x) { return fr(x, 1); };
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': vue === 'v1' ? 'Répartition des dépenses publiques' : 'Répartition des recettes publiques et de l’emprunt', 'font-family': SANS }, cad.hote);
      svg.style.display = 'block';
      L.forEach(function (q, i) {
        var y = i * h + 4, l = (W - g - 58) * q[1] / max, emp = vue === 'v2' && i === p.emprunt;
        var t = el('text', etroit ? { x: 0, y: y + 11, 'font-size': 12.5, fill: C.encre } : { x: g - 10, y: y + 14, 'text-anchor': 'end', 'font-size': 13, fill: C.encre }, svg); t.textContent = q[0];
        el('rect', { x: g, y: y + (etroit ? 16 : 2), width: Math.max(2, l), height: etroit ? 13 : 17, fill: vue === 'v1' ? C.s1 : (emp ? C.s3 : C.s2), rx: 2 }, svg);
        var n = el('text', { x: g + l + 7, y: y + (etroit ? 27 : 15), 'font-size': 12.5, 'font-weight': 600, fill: C.encre }, svg); n.textContent = f(q[1]);
      });
      cad.legende(vue === 'v1' ? [] : [{ nom: 'recettes', col: C.s2 }, { nom: 'emprunt', col: C.s3 }]);
      cad.cotes('<span><em>Total des dépenses publiques en 2025</em> <b>' + mil(p.total, 1) + ' milliards d’euros</b></span><span class="gc-regime">' + (vue === 'v1' ? 'Toutes les administrations publiques sont comptées : l’État, les collectivités locales et la sécurité sociale.' : 'Les cotisations de l’État employeur sont une écriture comptable : l’État se les verse à lui-même pour financer les pensions de ses agents. L’emprunt correspond au déficit de l’année.') + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.avantApres = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1';
    cad.choix('Afficher', [['v1', 'Avant et après transferts'], ['v2', 'Le gain ou la perte de chaque groupe']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var N = p.noms.length, v1 = vue === 'v1', net = p.av.map(function (x, i) { return p.ap[i] - x; });
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: v1 ? 0 : -65, y1: v1 ? 165 : 35, H: p.H || 370, d: 12, xt: [], yt: v1 ? [0, 40, 80, 120, 160] : [-60, -40, -20, 0, 20], ly: 'milliers d’euros par an et par unité de consommation', aria: 'Niveau de vie élargi des cinq groupes de ménages avant et après transferts' });
      p.noms.forEach(function (n, i) {
        (v1 ? [[p.av[i], '#8A8378', 0.13, 0.49], [p.ap[i], C.s1, 0.51, 0.87]] : [[net[i], net[i] > 0 ? C.s2 : C.s1, 0.2, 0.8]]).forEach(function (q) {
          var y = q[0] / 1000, haut = Math.min(R.Y(0), R.Y(y));
          el('rect', { x: R.X(i + q[2]), y: haut, width: R.X(i + q[3]) - R.X(i + q[2]), height: Math.abs(R.Y(0) - R.Y(y)), fill: q[1], rx: 2 }, R.svg);
          R.etiquette(i + (q[2] + q[3]) / 2, y, v1 ? fr(y, 1) : signe(y, 1), { anchor: 'middle', dy: y >= 0 ? -6 : 16, taille: R.etroit ? 11 : 12.5, gras: !v1 || q[1] === C.s1, fond: false });
        });
      });
      if (!v1) el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(N), y2: R.Y(0), stroke: C.axe, 'stroke-width': 1.2 }, R.svg);
      sousColonnes(R, p.noms.map(function (n, i) { return [n, p.part[i] + '\u00a0%']; }));
      cad.legende(v1 ? [{ nom: 'avant transferts', col: '#8A8378' }, { nom: 'après transferts', col: C.s1 }] : [{ nom: 'gain', col: C.s2 }, { nom: 'perte', col: C.s1 }]);
      cad.cotes('<span><em>Rapport entre aisés et pauvres avant transferts</em> <b>' + fr(p.av[N - 1] / p.av[0], 1) + '</b></span><span><em>après transferts</em> <b>' + fr(p.ap[N - 1] / p.ap[0], 1) + '</b></span><span class="gc-regime">Sous chaque groupe figure sa part dans la population. Les groupes dépendent du niveau de vie médian : moins de 60\u00a0%, de 60 à 90\u00a0%, de 90 à 120\u00a0%, de 120 à 180\u00a0% et plus de 180\u00a0%.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.ecartPIB = function (zone, p) {
    var cad = Cadre(zone), F = p.pays[0], c = p.pays[1][0];
    cad.choix('La France comparée à', p.pays.slice(1).map(function (q) { return [q[0], q[1]]; }), c, function (x) { c = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var A = p.pays.filter(function (q) { return q[0] === c; })[0], r = F[2] / A[2], k = 100 * (r - 1) / Math.log(r);
      var E = [5, 3, 4].map(function (j) { return k * Math.log(F[j] / A[j]); }), tot = 100 * (r - 1), cum = 0;
      var R = Repere(cad.hote, { x0: 0, x1: 4, y0: -35, y1: 25, H: p.H || 350, d: 12, xt: [], yt: [-30, -20, -10, 0, 10, 20], ly: 'contribution à l’écart, en points', aria: 'Décomposition de l’écart de PIB par habitant entre la France et ' + A[1] });
      E.concat([tot]).forEach(function (x, i) {
        var y0 = i === 3 ? 0 : cum, y1 = y0 + x, m = 0.18; if (i < 3) cum = y1;
        el('rect', { x: R.X(i + m), y: Math.min(R.Y(y0), R.Y(y1)), width: R.X(i + 1 - m) - R.X(i + m), height: Math.max(1.5, Math.abs(R.Y(y0) - R.Y(y1))), fill: i === 3 ? C.encre : (x >= 0 ? C.s2 : C.s1), rx: 2 }, R.svg);
        if (i < 3) el('line', { x1: R.X(i + 1 - m), y1: R.Y(y1), x2: R.X(i + 1 + m), y2: R.Y(y1), stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, R.svg);
        R.etiquette(i + 0.5, x >= 0 ? Math.max(y0, y1) : Math.min(y0, y1), signe(x, 1), { anchor: 'middle', dy: x >= 0 ? -6 : 16, gras: true, taille: 13, fond: false });
      });
      el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(4), y2: R.Y(0), stroke: C.axe, 'stroke-width': 1.2 }, R.svg);
      sousColonnes(R, [['productivité', 'horaire'], ['durée', 'du travail'], ['part en', 'emploi'], ['écart total']], C.encre);
      cad.legende([{ nom: 'avantage de la France', col: C.s2 }, { nom: 'retard de la France', col: C.s1 }, { nom: 'écart de PIB par habitant', col: C.encre }]);
      function deux(nom, j, d, u) { return '<span><em>' + nom + '</em> France <b>' + mil(F[j], d) + u + '</b> ; ' + A[1] + ' <b>' + mil(A[j], d) + u + '</b></span>'; }
      cad.cotes(deux('PIB par habitant (UE = 100)', 2, 1, '') + deux('Productivité horaire (UE = 100)', 5, 1, '') + deux('Heures par emploi et par an', 3, 0, '') + deux('Emplois pour 100 habitants', 4, 1, '') + '<span class="gc-regime">Les barres s’enchaînent : chacune part du niveau atteint par la précédente, et leur somme donne l’écart total, en pourcentage du PIB par habitant du pays de comparaison.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.pisaPays = function (zone, p) {
    var cad = Cadre(zone), mat = 'm', pays = 1;
    cad.choix('Comparée à', p.pays.slice(1).map(function (q, i) { return [String(i + 1), q]; }), '1', function (x) { pays = +x; dessiner(); });
    cad.choix('Discipline', [['m', 'Culture mathématique'], ['l', 'Compréhension de l’écrit'], ['s', 'Culture scientifique']], mat, function (x) { mat = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var V = p.val[mat], nF = p.pays[0], nA = p.pays[pays], T = p.cycles, n = T.length - 1, a0 = 0; while (V[0][a0] === null) a0++;
      var pe = (cad.hote.clientWidth || 640) < 460;
      var R = Repere(cad.hote, { x0: T[a0] - 0.5, x1: 2028, y0: 440, y1: 570, H: p.H || 370, xt: T.slice(a0).filter(function (t, i) { return !pe || i % 2 === 0; }), fx: function (x) { return String(x); }, yt: [440, 460, 480, 500, 520, 540, 560], ly: 'score moyen, en points (l’axe commence à 440)', aria: 'Scores moyens aux enquêtes PISA : ' + nF + ' et ' + nA });
      function pts(L) { return L.map(function (y, i) { return [T[i], y]; }).filter(function (q) { return q[1] !== null; }); }
      V.forEach(function (L, i) { if (i && i !== pays) R.chemin(pts(L), { stroke: '#D3CABA', 'stroke-width': 1 }); });
      [[pays, C.s2, 2.2], [0, C.s1, 2.8]].forEach(function (q) { R.chemin(pts(V[q[0]]), { stroke: q[1], 'stroke-width': q[2] }); pts(V[q[0]]).forEach(function (z) { R.point(z[0], z[1], q[1], 4); }); });
      var f = V[0][n], a = V[pays][n], haut = f >= a, pr = Math.abs(f - a) < 7;
      R.etiquette(T[n], f, fr(f, 0), { dx: 9, dy: pr ? (haut ? -4 : 13) : 4, gras: true, col: C.s1, taille: 13 }); R.etiquette(T[n], a, fr(a, 0), { dx: 9, dy: pr ? (haut ? 13 : -4) : 4, gras: true, col: C.s2, taille: 13 });
      cad.legende([{ nom: nF, col: C.s1 }, { nom: nA, col: C.s2 }, { nom: 'autres pays', col: '#D3CABA' }]);
      function proche(x) { var m = a0; for (var i = a0; i <= n; i++) if (Math.abs(T[i] - x) < Math.abs(T[m] - x)) m = i; return m; }
      function lu(c) { return function (x) { return V[c][proche(x)]; }; }
      var pt = function (x) { return fr(x, 0) + ' points'; };
      R.survol([{ nom: nF, f: lu(0), col: C.s1, fv: pt }, { nom: nA, f: lu(pays), col: C.s2, fv: pt }], { snap: function (x) { return T[proche(x)]; }, fx: function (x) { return String(Math.round(x)); } });
      function evol(c) { var i = 0; while (V[c][i] === null) i++; return '<span><em>' + p.pays[c] + ', ' + T[i] + '-' + T[n] + '</em> <b>' + signe(V[c][n] - V[c][i], 0) + ' points</b></span>'; }
      cad.cotes(evol(0) + evol(pays) + '<span class="gc-regime">Élèves de quinze ans. Les pays de la figure ne sont qu’une partie de ceux qui participent à l’enquête ; un pays absent d’un cycle n’a pas de point cette année-là.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  /* ---------- lot 2 : budget, dette, emploi, coût du travail, pouvoir d'achat (25 décembre 2026) ---------- */
  /* barres horizontales : lignes [libellé, valeur, couleur] ; f formate la valeur ; g largeur réservée aux libellés sur grand écran */
  function barresH(hote, L, f, g, aria, maxi) {
    var W = Math.round(Math.min(720, Math.max(300, hote.clientWidth || 640))), etroit = W < 520, h = etroit ? 37 : 27, x0 = etroit ? 0 : g, H = L.length * h + 6, max = maxi || Math.max.apply(null, L.map(function (q) { return q[1]; }));
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': aria, 'font-family': SANS }, hote);
    svg.style.display = 'block';
    L.forEach(function (q, i) {
      var y = i * h + 4, l = (W - x0 - 66) * q[1] / max;
      var t = el('text', etroit ? { x: 0, y: y + 11, 'font-size': 12.5, fill: C.encre } : { x: x0 - 10, y: y + 15, 'text-anchor': 'end', 'font-size': 13, fill: C.encre }, svg); t.textContent = q[0];
      el('rect', { x: x0, y: y + (etroit ? 16 : 3), width: Math.max(2, l), height: etroit ? 13 : 17, fill: q[2], rx: 2 }, svg);
      var n = el('text', { x: x0 + l + 7, y: y + (etroit ? 27 : 16), 'font-size': 12.5, 'font-weight': 600, fill: C.encre }, svg); n.textContent = f(q[1]);
    });
    return svg;
  }
  G.anneeBudget = function (zone, p) {
    var cad = Cadre(zone), k = 0, COL = [C.s2, C.s1, C.s3, '#0F8C78'], N = p.et.length;
    var s = cad.choix('Étape', p.et.map(function (q, i) { return [String(i), (i + 1) + '. ' + q[2]]; }), '0', function (x) { k = +x; dessiner(); });
    function dessiner() {
      cad.vider();
      var W = Math.round(Math.min(720, Math.max(300, cad.hote.clientWidth || 640))), etroit = W < 520, H = etroit ? 178 : 168, g = 12, T0 = 2, T1 = 30, X = function (m) { return g + (m - T0) / (T1 - T0) * (W - 2 * g); }, y = 92;
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': 'Calendrier du budget de l’État sur trente mois', 'font-family': SANS }, cad.hote); svg.style.display = 'block';
      p.ph.forEach(function (q, i) {
        el('rect', { x: X(q[0]) + 1, y: y - 7, width: X(q[1]) - X(q[0]) - 2, height: 14, rx: 4, fill: COL[i], 'fill-opacity': i === p.et[k][1] ? 1 : 0.35 }, svg);
      });
      [[12, 'année N'], [24, 'année N + 1']].forEach(function (q) {
        el('line', { x1: X(q[0]), y1: y - 44, x2: X(q[0]), y2: y + 34, stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, svg);
        var t = el('text', { x: X(q[0]) + 5, y: y + 34, 'font-size': 12, fill: C.gris }, svg); t.textContent = q[1];
      });
      var t0 = el('text', { x: X(T0), y: y + 34, 'font-size': 12, fill: C.gris }, svg); t0.textContent = 'année N − 1';
      var rang = 0, px = -99;
      p.et.forEach(function (q, i) {
        var x = X(q[0]); rang = x - px < 25 ? rang + 1 : 0; if (!rang) px = x;
        var cy = y - 26 - 25 * (rang % 3), a = i === k, gr = el('g', { style: 'cursor:pointer', tabindex: 0, role: 'button', 'aria-label': q[2] }, svg);
        el('line', { x1: x, y1: cy + 11, x2: x, y2: y - 7, stroke: COL[q[1]], 'stroke-width': 1.4 }, gr);
        el('circle', { cx: x, cy: cy, r: 11, fill: a ? COL[q[1]] : C.fond, stroke: COL[q[1]], 'stroke-width': 1.8 }, gr);
        var n = el('text', { x: x, y: cy + 4.5, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 600, fill: a ? '#fff' : COL[q[1]] }, gr); n.textContent = String(i + 1);
        gr.addEventListener('click', function () { k = i; s.value = String(i); dessiner(); });
        gr.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); k = i; s.value = String(i); dessiner(); } });
      });
      var e = p.et[k], t1 = el('text', { x: W / 2, y: H - 10, 'text-anchor': 'middle', 'font-size': etroit ? 13 : 14, 'font-weight': 600, fill: COL[e[1]] }, svg); t1.textContent = e[3];
      cad.legende(p.ph.map(function (q, i) { return { nom: q[2], col: COL[i] }; }));
      cad.cotes('<span><b>' + e[2] + '</b></span><span class="gc-regime">' + e[4] + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.ressourcesAPU = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1';
    cad.choix('Afficher', [['v1', 'Les ressources de chaque ensemble'], ['v2', 'La répartition de la dette']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      if (vue === 'v2') {
        var tot = p.dette.reduce(function (a, q) { return a + q[1]; }, 0);
        barresH(cad.hote, p.dette.map(function (q) { return [q[0], q[1], C.s1]; }), function (x) { return mil(x, 0); }, 250, 'Dette publique à la fin de 2025 par administration');
        cad.legende([]);
        cad.cotes('<span><em>Dette publique à la fin de 2025</em> <b>' + mil(tot, 1) + ' milliards d’euros</b></span><span><em>Part de l’État</em> <b>' + fr(100 * p.dette[0][1] / tot, 0) + '\u00a0%</b></span><span class="gc-regime">Les collectivités locales n’empruntent que pour investir : leur part reste faible.</span>');
        return;
      }
      var cols = [C.s2, '#0F8C78', '#8A8378', C.s3], noms = ['impôts et cotisations', 'transferts reçus', 'autres recettes', 'emprunt'], N = p.adm.length;
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: 900, H: p.H || 380, d: 12, xt: [], yt: [0, 200, 400, 600, 800], ly: 'milliards d’euros', aria: 'Ressources des administrations publiques en 2025' });
      piles(R, p.adm.map(function (q) { return { nom: q[0], v: q[2] }; }), cols, noms, R.etroit ? 0.16 : 0.24, 0, true);
      p.adm.forEach(function (q, i) { R.etiquette(i + 0.5, q[2].reduce(function (a, b) { return a + b; }, 0), fr(q[2].reduce(function (a, b) { return a + b; }, 0), 0), { anchor: 'middle', dy: -7, gras: true, taille: 13, fond: false }); });
      sousColonnes(R, p.adm.map(function (q) { return [].concat(q[1]); }), C.encre);
      cad.legende(noms.map(function (n, j) { return { nom: n, col: cols[j] }; }));
      cad.cotes(p.adm.map(function (q) { var s = q[2].reduce(function (a, b) { return a + b; }, 0); return '<span><em>' + q[0] + '</em> impôts et cotisations <b>' + fr(100 * q[2][0] / s, 0) + '\u00a0%</b> des dépenses, transferts versés aux autres <b>' + fr(q[3], 1) + ' milliards</b></span>'; }).join('') + '<span class="gc-regime">La hauteur de chaque colonne est égale aux dépenses de l’année : ce que les recettes ne couvrent pas est emprunté.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.composerBudget = function (zone, p) {
    /* p.fam : familles [nom, [[type, libellé, nature, montants, départ]]], les p.n premières rapportent, les suivantes coûtent ; p.ex : mesures qui s’excluent ; p.comp : compositions [nom, valeurs] */
    var cad = Cadre(zone), val = p.comp[0][1].map(function (L) { return L.slice(); }), maj = [], cols = [C.s2, C.s1, C.s3, '#6D4FA3', '#0B5F52', '#4FA08F'], volet = 0;
    var noms = ['dépenses et retraites', 'consommation et énergie', 'revenus et patrimoine des ménages', 'entreprises', 'dépenses nouvelles', 'baisses d’impôts'];
    function lib(l, v) { return l[0] === 'an' ? fr(v, 0) + (v > 1 ? ' ans' : ' an') : l[0] === 'is' || l[0] === 'pc' ? fr(v, 1) + '\u00a0%' : fr(v, 1) + (v >= 2 || (v !== 1 && anglais()) ? ' points' : ' point'); }
    function un(x) { var s = fr(x, 1); return x < 0.05 ? '0' : /[.,]/.test(s) ? s : s + (anglais() ? '.0' : ',0'); }   // une décimale partout, pour aligner les colonnes
    function mrd(x) { return fr(x, 1) + (x < 2 && x > -2 ? ' milliard' : ' milliards'); }
    function montant(l, v) { return l[0] === 'an' ? (v ? l[3][v - 1] : 0) : l[0] === 'is' ? (v - 25) * l[3] / 8.5 : l[3] * v; }
    function mini(l) { return l[0] === 'is' ? 25 : 0; }
    var regl = zone.querySelector('.gc-reglages'), tete = document.createElement('div'), ong = document.createElement('div'), boites = [0, 1].map(function () { var b = document.createElement('div'); b.className = 'gcb-fam'; return b; });
    tete.className = 'gcb-comp'; ong.className = 'gcb-ong'; ong.setAttribute('role', 'group');
    [tete, ong, boites[0], boites[1]].forEach(function (b) { zone.insertBefore(b, regl); });
    var onglets = ['Ce qui rapporte', 'Ce qui coûte'].map(function (n, i) {
      var b = document.createElement('button'), x = document.createElement('span'), t = document.createElement('b'); b.type = 'button'; x.textContent = n; b.appendChild(x); b.appendChild(t);
      b.addEventListener('click', function () { ouvrir(i); }); ong.appendChild(b); return [b, t];
    });
    function ouvrir(i) { volet = i; onglets.forEach(function (o, k) { o[0].setAttribute('aria-pressed', k === i ? 'true' : 'false'); boites[k].hidden = k !== i; }); }
    p.comp.forEach(function (c, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c[0]; b.setAttribute('aria-pressed', i ? 'false' : 'true');
      b.addEventListener('click', function () { val = c[1].map(function (L) { return L.slice(); }); maj.forEach(function (f) { f(); }); dessiner(b); }); tete.appendChild(b);
    });
    function exclure(i, k) {      // relever et abaisser le même impôt, 63 et 65 ans : le dernier choix l’emporte
      var l = p.fam[i][1][k]; if (val[i][k] <= mini(l)) return;
      p.ex.forEach(function (e) { var a = e[0] === i && e[1] === k ? [e[2], e[3]] : e[2] === i && e[3] === k ? [e[0], e[1]] : null; if (a) val[a[0]][a[1]] = mini(p.fam[a[0]][1][a[1]]); });
      maj.forEach(function (f) { f(); });
    }
    var totaux = p.fam.map(function (F, i) {
      var d = document.createElement('details'), s = document.createElement('summary'), n = document.createElement('span'), t = document.createElement('b'), g = document.createElement('div'); d.className = 'gcb-f'; d.name = 'familles-budget';
      n.textContent = F[0]; s.appendChild(n); s.appendChild(t); d.appendChild(s); g.className = 'gcb-l'; d.appendChild(g); boites[i < p.n ? 0 : 1].appendChild(d);
      F[1].forEach(function (l, k) {
        var a = document.createElement('label'), e = document.createElement('input'), x = document.createElement('span'), m = document.createElement('i');
        if (l[0] === 'c') {
          a.className = 'gcb-case'; e.type = 'checkbox'; x.textContent = l[1]; m.textContent = un(l[3]); a.appendChild(e); a.appendChild(x); a.appendChild(m);
          e.addEventListener('change', function () { val[i][k] = e.checked ? 1 : 0; exclure(i, k); dessiner(); }); maj.push(function () { e.checked = !!val[i][k]; });
        } else {
          a.className = 'gcb-curs'; e.type = 'range'; e.min = mini(l); e.max = l[0] === 'is' ? 33.5 : l[0] === 'pt' ? 3 : 5; e.step = l[0] === 'an' ? 1 : 0.5;
          var ecrire = function () { x.innerHTML = l[1] + ' <b>' + lib(l, val[i][k]) + '</b>'; m.textContent = un(montant(l, val[i][k])); };
          a.appendChild(x); a.appendChild(m); a.appendChild(e); e.addEventListener('input', function () { val[i][k] = +e.value; exclure(i, k); ecrire(); dessiner(); }); maj.push(function () { e.value = val[i][k]; ecrire(); });
        }
        g.appendChild(a);
      });
      return t;
    });
    maj.forEach(function (f) { f(); }); ouvrir(0);
    var v = cad.curseurs([{ k: 'm', lab: 'Multiplicateur budgétaire', min: 0, max: 1.5, step: 0.1, val: 0.5, f: function (x) { return fr(x, 1); } }], function () { dessiner(); });
    function dessiner(bouton) {
      cad.vider();
      if (bouton !== true) Array.prototype.forEach.call(tete.children, function (b) { b.setAttribute('aria-pressed', b === bouton ? 'true' : 'false'); });
      var B = [0, 0, 0, 0, 0, 0];
      p.fam.forEach(function (F, i) {
        var s = 0; F[1].forEach(function (l, k) { var x = montant(l, val[i][k]); s += x; B[l[2]] += x; });
        totaux[i].textContent = un(s); totaux[i].className = s > 0.04 ? '' : 'gcb-zero';
      });
      var gain = B[0] + B[1] + B[2] + B[3], cout = B[4] + B[5], brut = gain - cout, pib = 100 * brut / p.pib, net = brut * (1 - p.eps * v.m), but = p.cible + cout, ecart = but - gain;
      onglets[0][1].textContent = un(gain); onglets[1][1].textContent = un(cout);
      var W = Math.round(Math.min(720, Math.max(300, cad.hote.clientWidth || 640))), H = 170, d = 14, max = Math.max(160, Math.ceil((Math.max(gain, but) + 8) / 20) * 20), X = function (z) { return d + z / max * (W - 2 * d); };
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': 'Montant des mesures choisies et effort à financer', 'font-family': SANS }, cad.hote); svg.style.display = 'block';
      for (var t = 0; t <= max; t += max > 200 ? 100 : 40) { el('line', { x1: X(t), y1: 18, x2: X(t), y2: 142, stroke: C.grille, 'stroke-width': 1 }, svg); var tx = el('text', { x: X(t), y: 160, 'text-anchor': 'middle', 'font-size': 12, fill: C.gris }, svg); tx.textContent = fr(t, 0); }
      function titre(y, txt) { var o = el('text', { x: X(0), y: y, 'font-size': 13, 'font-weight': 600, fill: C.encre, stroke: C.fond, 'stroke-width': 4, 'paint-order': 'stroke' }, svg); o.textContent = txt; }
      function barre(y, L) { var x = 0; L.forEach(function (q) { if (q[0] <= 0) return; var g = X(x), w = X(x + q[0]) - g; el('rect', { x: g, y: y, width: Math.max(1, w - 2), height: 34, fill: q[1], rx: 2 }, svg); if (w > 34) { var e = el('text', { x: g + w / 2 - 1, y: y + 22, 'text-anchor': 'middle', 'font-size': 13, fill: '#fff' }, svg); e.textContent = fr(q[0], 1); } x += q[0]; }); }
      titre(14, 'Ressources trouvées : ' + mrd(gain) + ' d’euros'); barre(22, B.slice(0, 4).map(function (b, j) { return [b, cols[j]]; }));
      titre(82, 'Effort à financer : ' + mrd(but) + ' d’euros'); barre(90, [[p.cible, C.gris], [B[4], cols[4]], [B[5], cols[5]]]);
      el('line', { x1: X(but) - 1, y1: 18, x2: X(but) - 1, y2: 142, stroke: C.encre, 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg);
      cad.legende(noms.slice(0, 4).map(function (n, j) { return { nom: n, col: cols[j] }; }).concat([{ nom: 'redressement des comptes', col: C.gris }, { nom: noms[4], col: cols[4] }, { nom: noms[5], col: cols[5] }]));
      cad.cotes('<span><em>' + (ecart >= 0.05 ? 'Reste à trouver' : 'Marge au-delà de l’objectif') + '</em> <b>' + mrd(Math.abs(ecart)) + '</b></span><span><em>Effort net, coûts déduits</em> <b>' + mrd(brut) + ' d’euros</b>, soit ' + fr(pib, 1) + '\u00a0% du PIB</span><span><em>Part des économies dans les ressources</em> <b>' + fr(gain ? 100 * B[0] / gain : 0, 0) + '\u00a0%</b></span><span><em>Activité à court terme</em> <b>' + signe(-v.m * pib, 1) + '\u00a0%</b></span><span><em>Gain net pour le solde public à court terme</em> <b>' + mrd(net) + '</b></span>'
        + '<span class="gc-regime">Choisissez d’un côté les mesures qui rapportent, de l’autre celles qui coûtent, ou partez d’une composition toute faite : la première représente à peu près l’effort envisagé pour la première année. Stabiliser la dette demande 126 milliards d’euros, et chaque dépense nouvelle ou baisse d’impôt s’y ajoute. Ces ordres de grandeur, établis pour 2030 ou 2035, ne s’additionnent pas toujours, car plusieurs mesures frappent les mêmes personnes ou se recouvrent, et leurs effets sur les inégalités ne sont pas comptés.</span>');
    }
    dessiner(true); relancer(zone, function () { dessiner(true); });
  };
  G.detenteursDette = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1', tot = p.det.reduce(function (a, q) { return a + q[1]; }, 0);
    cad.choix('Unité', [['v1', 'En pourcentage de la dette'], ['v2', 'En milliards d’euros']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      barresH(cad.hote, p.det.map(function (q, i) { return [q[0], q[1], i === 0 ? C.s1 : C.s2]; }), vue === 'v1' ? function (x) { return fr(100 * x / tot, 1) + '\u00a0%'; } : function (x) { return mil(x, 1); }, 330, 'Détenteurs de la dette publique française à la fin de 2025');
      cad.legende([{ nom: 'non-résidents', col: C.s1 }, { nom: 'résidents', col: C.s2 }]);
      cad.cotes('<span><em>Dette publique à la fin de 2025</em> <b>' + mil(tot, 1) + ' milliards d’euros</b></span><span class="gc-regime">Les titres achetés par la Banque de France l’ont été surtout dans le cadre de la politique monétaire de la zone euro. Les ménages détiennent aussi de la dette publique sans le voir, par leurs contrats d’assurance-vie.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.emploiAge = function (zone, p) {
    var cad = Cadre(zone), k = 1;
    cad.choix('La France comparée à', p.pays.slice(1).map(function (q, i) { return [String(i + 1), q]; }), '1', function (x) { k = +x; dessiner(); });
    function dessiner() {
      cad.vider();
      var N = p.ages.length, F = p.val[0], A = p.val[k], R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: 100, H: p.H || 360, d: 12, xt: [], yt: [0, 20, 40, 60, 80, 100], ly: 'personnes en emploi, % de la tranche d’âge', aria: 'Taux d’emploi par âge en 2025 : France et ' + p.pays[k] });
      p.ages.forEach(function (a, i) {
        [[F[i], C.s1, 0.13, 0.49], [A[i], C.s2, 0.51, 0.87]].forEach(function (q, j) {
          el('rect', { x: R.X(i + q[2]), y: R.Y(q[0]), width: R.X(i + q[3]) - R.X(i + q[2]), height: R.Y(0) - R.Y(q[0]), fill: q[1], rx: 2 }, R.svg);
          R.etiquette(i + (q[2] + q[3]) / 2, q[0], fr(q[0], R.etroit ? 0 : 1), { anchor: 'middle', dy: -6, taille: R.etroit ? 11 : 12.5, gras: j === 0, fond: false });
        });
      });
      sousColonnes(R, p.ages.map(function (a) { return R.etroit ? [a] : [a + ' ans']; }));
      cad.legende([{ nom: p.pays[0], col: C.s1 }, { nom: p.pays[k], col: C.s2 }]);
      cad.cotes(p.ages.map(function (a, i) { return '<span><em>' + a + ' ans</em> <b>' + signe(F[i] - A[i], 1) + '</b></span>'; }).join('') + '<span class="gc-regime">Écart entre la France et le pays choisi, en points. La définition de l’emploi diffère légèrement en France et en Espagne.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.coutTravail = function (zone, p) {
    var cad = Cadre(zone), eu = function (x) { return mil(x, 0) + ' €'; };
    var v = cad.curseurs([{ k: 'w', lab: 'Salaire brut mensuel', min: p.smic, max: p.plafond, step: 1, val: p.smic, f: eu }], dessiner);
    function red(w) { return Math.max(0, w * (p.tmin + p.td * Math.pow(0.5 * (3 * p.ref / w - 1), 1.75))); }
    function net(w) { return w * (1 - p.sal); }
    function cout(w) { return w * (1 + p.pat) - red(w); }
    function dessiner() {
      cad.vider();
      var a = p.smic, b = p.plafond, w = v.w, brut = function (x) { return x; }, plein = function (x) { return x * (1 + p.pat); };
      var R = Repere(cad.hote, { x0: a, x1: b, y0: 0, y1: 6000, H: p.H || 380, d: 16, xt: [2000, 2500, 3000, 3500, 4000], fx: function (x) { return mil(x, 0); }, fy: function (x) { return mil(x, 0); }, lx: 'salaire brut mensuel, en euros', ly: 'euros par mois', aria: 'Du coût du travail au salaire net selon le salaire brut' });
      R.aire(net, function () { return 0; }, a, b, C.s2, 0.3); R.aire(brut, net, a, b, C.s3, 0.32); R.aire(cout, brut, a, b, C.s1, 0.3);
      R.courbe(net, a, b, { stroke: C.s2, 'stroke-width': 2.2 }); R.courbe(brut, a, b, { stroke: C.s3, 'stroke-width': 2.2 }); R.courbe(cout, a, b, { stroke: C.s1, 'stroke-width': 2.6 }); R.courbe(plein, a, b, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' });
      R.segment(w, 0, w, plein(w), { stroke: C.encre, 'stroke-width': 1.3, 'stroke-dasharray': '3 4' });
      R.point(w, net(w), C.s2, 5); R.point(w, w, C.s3, 5); R.point(w, cout(w), C.s1, 5);
      cad.legende([{ nom: 'salaire net avant impôt', col: C.s2 }, { nom: 'cotisations et CSG du salarié', col: C.s3 }, { nom: 'cotisations de l’employeur', col: C.s1 }, { nom: 'coût sans la réduction générale', col: C.gris, tirets: true }]);
      var m = 100 * (cout(w + 1) - cout(w)) / (1 - p.sal);
      cad.cotes('<span><em>Coût pour l’employeur</em> <b>' + eu(cout(w)) + '</b></span><span><em>Salaire net avant impôt</em> <b>' + eu(net(w)) + '</b>, soit ' + fr(100 * net(w) / cout(w), 0) + '\u00a0% du coût</span><span><em>Réduction générale</em> <b>' + eu(red(w)) + '</b></span><span><em>Coût de 100 € nets de plus</em> <b>' + eu(m) + '</b></span>'
        + '<span class="gc-regime">Salarié non cadre d’une entreprise de moins de onze salariés, barèmes de décembre 2026, cotisation accidents du travail supposée de 2\u00a0%, sans versement mobilité ni mutuelle.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.quatreMesures = function (zone, p) {
    var cad = Cadre(zone), COL = [C.s1, C.s2, C.s3, '#0F8C78'];
    function dessiner() {
      cad.vider();
      var N = p.val[0].length - 1, fin = p.debut + N, an = function (x) { return String(Math.round(x)); };
      var R = Repere(cad.hote, { x0: p.debut, x1: fin + (((cad.hote.clientWidth || 640) < 460) ? 3 : 1.6), y0: 98, y1: 120, H: p.H || 360, xt: [2013, 2016, 2019, 2022, 2025], fx: an, yt: [100, 105, 110, 115, 120], ly: 'pouvoir d’achat, base 100 en 2013', aria: 'Pouvoir d’achat des ménages de 2013 à 2025 selon quatre mesures' });
      p.val.forEach(function (L, j) {
        R.chemin(L.map(function (y, i) { return [p.debut + i, y]; }), { stroke: COL[j], 'stroke-width': 2.4 }); R.point(fin, L[N], COL[j], 4.5);
        R.etiquette(fin, L[N], signe(L[N] - 100, 1) + '\u00a0%', { dx: 8, dy: 4, gras: true, col: COL[j], taille: 12.5, fond: false });
      });
      cad.legende(p.noms.map(function (n, j) { return { nom: n, col: COL[j] }; }));
      R.survol(p.noms.map(function (n, j) { return { nom: n, f: function (x) { return p.val[j][Math.max(0, Math.min(N, Math.round(x) - p.debut))]; }, col: COL[j], fv: function (y) { return fr(y, 1); } }; }), { pas: 1, fx: an });
      cad.cotes('<span class="gc-regime">Les quatre courbes partent du même revenu disponible et des mêmes prix. Seul change le nombre par lequel on divise : rien, la population, les unités de consommation ou les ménages, dont le nombre augmente plus vite que la population parce qu’ils sont plus petits.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- lot 3 : séries annuelles (lignes, colonnes, colonnes empilées), colonnes groupées et rangs européens ---------- */
  var PAL = [C.s1, C.s2, C.s3, '#0F8C78', '#8A8378', '#6B4E9B'];
  G.seriesChoix = function (zone, p) {
    var cad = Cadre(zone), k = 0;
    if (p.v.length > 1) cad.choix('Afficher', p.v.map(function (q, i) { return ['v' + i, q.n]; }), 'v0', function (x) { k = +x.slice(1); dessiner(); });
    function dessiner() {
      cad.vider();
      var q = p.v[k], S = q.s, a0 = q.a, n = S[0][2].length, fin = a0 + n - 1, pe = (cad.hote.clientWidth || 640) < 460, col = q.t !== 'l', st = n > 24 ? (pe ? 10 : 5) : (pe ? 5 : 3), xt = [];
      for (var t = Math.ceil(a0 / st) * st; t <= fin; t += st) xt.push(t);
      var R = Repere(cad.hote, { x0: col ? a0 - 0.7 : a0, x1: col ? fin + 0.7 : fin + (fin - a0) * (pe ? 0.13 : 0.075), y0: q.y[0], y1: q.y[1], H: p.H || 360, d: 10, xt: xt, fx: function (x) { return String(Math.round(x)); }, yt: q.yt, ly: q.ly, aria: q.n });
      var val = function (j, x) { var i = Math.round(x) - a0; return i < 0 || i >= n ? null : S[j][2][i]; }, fv = function (x) { return mil(x, q.d) + (Math.abs(x) < 2 ? (q.u || '').replace(/(milliard|millier)s$/, '$1') : (q.u || '')); };
      var lire = S.map(function (s, j) { return { nom: s[0], col: PAL[s[1]], fv: fv, f: function (x) { return val(j, x); } }; });
      if (q.t === 'l') {
        S.forEach(function (s) { R.chemin(s[2].map(function (y, i) { return [a0 + i, y]; }), { stroke: PAL[s[1]], 'stroke-width': 2.4 }); });
        S.slice().sort(function (u, w) { return w[2][n - 1] - u[2][n - 1]; }).forEach(function (s) { R.point(fin, s[2][n - 1], PAL[s[1]], 4); R.etiquette(fin, s[2][n - 1], mil(s[2][n - 1], q.d), { dx: 7, dy: 4, gras: true, col: PAL[s[1]], taille: 12 }); });
      } else {
        for (var i = 0; i < n; i++) {
          var h = 0;
          S.forEach(function (s) {
            var y = s[2][i]; if (!y) return;
            el('rect', { x: R.X(a0 + i - 0.4), y: R.Y(Math.max(h, h + y)), width: R.X(a0 + i + 0.4) - R.X(a0 + i - 0.4), height: Math.max(1, Math.abs(R.Y(h) - R.Y(h + y)) - (S.length > 1 ? 1 : 0)), fill: S.length > 1 ? PAL[s[1]] : (y < 0 ? C.s1 : C.s2) }, R.svg);
            h += y;
          });
        }
        el('line', { x1: R.X(a0 - 0.7), y1: R.Y(0), x2: R.X(fin + 0.7), y2: R.Y(0), stroke: C.axe, 'stroke-width': 1.2 }, R.svg);
        if (S.length === 1) {
          lire[0].col = C.encre;
          (q.m || [fin]).forEach(function (x) { var y = val(0, x); R.etiquette(x, y, mil(y, q.d), { anchor: 'middle', dy: y < 0 ? 15 : -6, gras: true, taille: 12, fond: false }); });
        } else lire.forEach(function (z, j) { z.y = function (x) { var i = Math.round(x) - a0, h = 0; for (var c = 0; c <= j; c++) h += (S[c][2][i] || 0); return h; }; });
        if (S.length > 1) lire.reverse();
      }
      cad.legende(S.length > 1 ? S.map(function (s) { return { nom: s[0], col: PAL[s[1]] }; }) : []);
      R.survol(lire, { pas: 1, snap: function (x) { return Math.max(a0, Math.min(fin, x)); }, fx: function (x) { return (q.f && q.f[Math.round(x)]) || String(Math.round(x)); } });
      cad.cotes((q.c || []).map(function (c) {
        var s = S[c[0]], u = val(c[0], c[1]), w = val(c[0], c[2]);
        return '<span><em>' + s[0] + ', ' + c[1] + (c[2] === undefined ? '' : '-' + c[2]) + '</em> <b>' + (c[2] === undefined ? fv(u) : signe(100 * (w / u - 1), 0) + '\u00a0%') + '</b></span>';
      }).join('') + (q.o ? '<span class="gc-regime">' + q.o + '</span>' : ''));
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.colonnesChoix = function (zone, p) {
    var cad = Cadre(zone), k = 0;
    if (p.v.length > 1) cad.choix('Afficher', p.v.map(function (q, i) { return ['v' + i, q.n]; }), 'v0', function (x) { k = +x.slice(1); dessiner(); });
    function dessiner() {
      cad.vider();
      var q = p.v[k], N = q.l.length, M = q.s.length, R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: q.y, H: p.H || 350, d: 10, xt: [], yt: q.yt, ly: q.ly, aria: q.n }), w = 0.8 / M;
      q.s.forEach(function (s, j) {
        s[2].forEach(function (y, i) {
          if (y === null) return;
          var a = i + 0.1 + j * w, re = el('rect', { x: R.X(a + 0.012), y: R.Y(y), width: R.X(a + w - 0.012) - R.X(a + 0.012), height: R.Y(0) - R.Y(y), fill: PAL[s[1]], rx: 1.5 }, R.svg);
          el('title', {}, re).textContent = q.l[i].replace(/-?\|/, '') + ', ' + s[0] + ' : ' + fr(y, q.d) + (q.u || '');
          R.etiquette(a + w / 2, y, fr(y, q.d), { anchor: 'middle', dy: -5, taille: R.etroit ? 10.5 : 12, gras: j === M - 1, fond: false });
        });
      });
      sousColonnes(R, q.l.map(function (z) { return z.split('|'); }), C.encre);
      cad.legende(q.s.map(function (s) { return { nom: s[0], col: PAL[s[1]] }; }));
      cad.cotes('<span class="gc-regime">' + q.o + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.rangEurope = function (zone, p) {
    var cad = Cadre(zone), k = 0;
    cad.choix('Indicateur', p.v.map(function (q, i) { return ['v' + i, q.n]; }), 'v0', function (x) { k = +x.slice(1); dessiner(); });
    function dessiner() {
      cad.vider();
      var q = p.v[k], L = p.pays.map(function (z, i) { return { c: z[0], n: z[1], v: q.x[i] }; }).sort(function (a, b) { return b.v - a.v || (a.c < b.c ? -1 : 1); }), N = L.length, f = L.filter(function (z) { return z.c === 'FR'; })[0];
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: q.y[0], y1: q.y[1], H: p.H || 360, d: 8, xt: [], yt: q.yt, ly: q.ly, aria: q.n }), fv = function (x) { return fr(x, q.d) + (q.u || ''); };
      R.segment(0, q.ue, N, q.ue, { stroke: C.s2, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' });
      L.forEach(function (z, i) {
        var F = z === f, x = R.X(i + 0.5);
        el('line', { x1: x, y1: R.Y(q.y[0]), x2: x, y2: R.Y(z.v), stroke: F ? C.s1 : C.grille, 'stroke-width': F ? 2 : 1.4 }, R.svg);
        el('circle', { cx: x, cy: R.Y(z.v), r: F ? 6.5 : 4.5, fill: F ? C.s1 : C.pale, stroke: C.fond, 'stroke-width': 1.5 }, R.svg);
        var t = el('text', { x: x, y: R.H - R.zone.b + (R.etroit && i % 2 ? 26 : 15), 'text-anchor': 'middle', 'font-size': R.etroit ? 9.5 : 11.5, 'font-weight': F ? 700 : undefined, fill: F ? C.s1 : C.gris }, R.svg); t.textContent = z.c;
      });
      R.etiquette(L.indexOf(f) + 0.5, f.v, fv(f.v), { anchor: 'middle', dy: -12, gras: true, col: C.s1, taille: 13 });
      cad.legende([{ nom: 'France', col: C.s1 }, { nom: 'autres pays de l’Union', col: C.pale }, { nom: 'moyenne de l’Union', col: C.s2, tirets: true }]);
      R.survol([{ nom: '', f: function (x) { var z = L[Math.max(0, Math.min(N - 1, Math.floor(x)))]; return z.v; }, col: C.encre, fv: fv }], { snap: function (x) { return Math.max(0, Math.min(N - 1, Math.floor(x))) + 0.5; }, fx: function (x) { return L[Math.max(0, Math.min(N - 1, Math.floor(x)))].n; } });
      var r = 1 + L.filter(function (z) { return q.r > 0 ? z.v > f.v : z.v < f.v; }).length;
      cad.cotes('<span><em>France</em> <b>' + fv(f.v) + '</b></span><span><em>Moyenne de l’Union</em> <b>' + fv(q.ue) + '</b></span><span><em>Rang de la France</em> <b>' + r + '\u00a0/\u00a027</b></span><span class="gc-regime">' + q.o + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.contributions = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'france';
    cad.choix('Afficher', [['france', 'France, 2021 à 2025'], ['calcul', 'Calculer des contributions']], mode, function (x) { G.contributions(zone, Object.assign({}, p, { mode: x })); });
    var pc = function (x) { return signe(x, 1) + '\u00a0%'; };
    var v = mode === 'france' ? {} : cad.curseurs([
      { k: 'c', lab: 'Consommation des ménages (poids 53\u00a0%)', min: -8, max: 8, step: 0.5, val: 1, f: pc }, { k: 'g', lab: 'Consommation publique (24\u00a0%)', min: -8, max: 8, step: 0.5, val: 1.5, f: pc }, { k: 'i', lab: 'Investissement (23\u00a0%)', min: -12, max: 12, step: 0.5, val: -1.5, f: pc },
      { k: 'x', lab: 'Exportations (32\u00a0%)', min: -12, max: 12, step: 0.5, val: 2, f: pc }, { k: 'm', lab: 'Importations (32\u00a0%)', min: -12, max: 12, step: 0.5, val: 1, f: pc }], dessiner);
    function dessiner() {
      cad.vider();
      var cols = [C.s2, C.s3, C.s1, '#0F8C78'], noms = ['consommation', 'investissement', 'commerce extérieur', 'variations de stocks'], D, lab, tot, tx, reg;
      if (mode === 'france') { D = p.contrib; lab = p.annees.map(String); tot = p.pib; }
      else { D = [[0.53 * v.c + 0.24 * v.g, 0.23 * v.i, 0.32 * v.x - 0.32 * v.m, 0]]; lab = ['']; tot = [D[0][0] + D[0][1] + D[0][2]]; noms = noms.slice(0, 3); }
      var haut = 0, bas = 0; D.forEach(function (L) { var a = 0, b = 0; L.forEach(function (x) { if (x > 0) a += x; else b += x; }); haut = Math.max(haut, a); bas = Math.min(bas, b); });
      var R = Repere(cad.hote, { x0: 0, x1: D.length, y0: Math.floor(bas - 0.4), y1: Math.ceil(haut + 0.4), H: p.H || 380, d: 12, xt: [], lx: mode === 'france' ? 'années' : '', ly: 'contributions, en points de PIB', aria: 'Contributions de la demande à la croissance du PIB en volume' });
      D.forEach(function (L, i) {
        var a = 0, b = 0, m = D.length === 1 ? 0.36 : 0.18;
        L.forEach(function (x, j) {
          if (Math.abs(x) < 0.001) return; var y0 = x > 0 ? a : b, y1 = y0 + x; if (x > 0) a = y1; else b = y1;
          var h = Math.abs(R.Y(y0) - R.Y(y1)); el('rect', { x: R.X(i + m), y: Math.min(R.Y(y0), R.Y(y1)) + 1, width: R.X(i + 1 - m) - R.X(i + m), height: Math.max(1, h - 2), fill: cols[j], rx: 1.5 }, R.svg);
          if (h > 17) { var t = el('text', { x: R.X(i + 0.5) + (D.length === 1 ? 0 : (R.etroit ? -4 : -8)), y: (R.Y(y0) + R.Y(y1)) / 2 + 4, 'text-anchor': 'middle', 'font-size': 12, fill: '#fff' }, R.svg); t.textContent = signe(x, D.length === 1 ? 2 : 1); }
        });
        el('circle', { cx: R.X(i + 1 - m) + (D.length === 1 ? 26 : 0), cy: R.Y(tot[i]), r: 6, fill: C.encre, stroke: C.fond, 'stroke-width': 2 }, R.svg);
        var e = el('text', { x: R.X(i + 0.5), y: R.H - 27, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.encre }, R.svg); e.textContent = lab[i];
      });
      el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(D.length), y2: R.Y(0), stroke: C.axe, 'stroke-width': 1.2 }, R.svg);
      cad.legende(noms.map(function (n, j) { return { nom: n, col: cols[j] }; }).concat([{ nom: 'croissance du PIB', col: C.encre }]));
      if (mode === 'france') { tx = lab.map(function (a, i) { return '<span><em>' + a + '</em> <b>' + signe(tot[i], 1) + '\u00a0%</b></span>'; }).join(''); reg = 'La hauteur des blocs positifs, diminuée de celle des blocs négatifs, donne la croissance du PIB. En 2024, le commerce extérieur en fournit l’essentiel ; en 2025, il la réduit, tandis que les entreprises reconstituent leurs stocks. Les contributions étant arrondies, leur somme peut différer d’un dixième.'; }
      else { tx = '<span><em>Croissance du PIB</em> <b>' + signe(tot[0], 2) + '\u00a0%</b></span><span><em>Commerce extérieur</em> ' + signe(D[0][2], 2) + ' point</span>'; reg = 'Chaque contribution est le produit du taux de croissance de la composante par son poids dans le PIB de l’année précédente. ' + (v.m > 0 ? 'Les importations se retranchent : leur hausse réduit la contribution du commerce extérieur, sans que cela signifie qu’elles nuisent à la production.' : 'Les importations se retranchent : leur baisse accroît la contribution du commerce extérieur.'); }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- théorie des perspectives : valeur et poids de décision (3.1.1) ---------- */
  G.perspectives = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'valeur';
    cad.choix('Afficher', [['valeur', 'Fonction de valeur'], ['poids', 'Pondération des probabilités']], mode, function (x) { G.perspectives(zone, { mode: x }); });
    var v = cad.curseurs(mode === 'valeur' ? [{ k: 'a', lab: 'Sensibilité décroissante $α', min: 0.3, max: 1, step: 0.01, val: 0.88, f: function (x) { return fr(x, 2); } }, { k: 'l', lab: 'Aversion aux pertes $λ', min: 1, max: 4, step: 0.05, val: 2.25, f: function (x) { return fr(x, 2); } }, { k: 'x', lab: 'Montant en jeu', min: 10, max: 100, step: 5, val: 60, f: function (x) { return fr(x, 0) + '\u00a0€'; } }]
      : [{ k: 'g', lab: 'Déformation des probabilités $γ', min: 0.3, max: 1, step: 0.01, val: 0.61, f: function (x) { return fr(x, 2); } }, { k: 'q', lab: 'Probabilité objective $p', min: 1, max: 99, step: 1, val: 5, f: function (x) { return fr(x, 0) + '\u00a0%'; } }], dessiner);
    function dessiner() {
      cad.vider(); var R, tx, reg;
      if (mode === 'valeur') {
        var f = function (x) { return x >= 0 ? Math.pow(x, v.a) : -v.l * Math.pow(-x, v.a); }, b = Math.max(60, Math.ceil(v.l * Math.pow(100, v.a) / 50) * 50);
        R = Repere(cad.hote, { x0: -100, x1: 100, y0: -b, y1: Math.min(b, 120), H: p.H || 400, lx: 'gain ou perte par rapport au point de référence, en euros', ly: 'valeur ressentie', aria: 'Fonction de valeur de la théorie des perspectives' });
        R.segment(0, -b, 0, Math.min(b, 120), { stroke: C.axe, 'stroke-width': 1.2 }); R.courbe(function (x) { return x; }, -100, 100, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }, 2);
        R.courbe(f, -100, 0, { stroke: C.s1, 'stroke-width': 2.8 }, 200); R.courbe(f, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 200);
        R.point(v.x, f(v.x), C.s2, 6); R.point(-v.x, f(-v.x), C.s1, 6); R.segment(v.x, 0, v.x, f(v.x), { stroke: C.s2, 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }); R.segment(-v.x, 0, -v.x, f(-v.x), { stroke: C.s1, 'stroke-width': 1.2, 'stroke-dasharray': '3 4' });
        cad.legende([{ nom: 'gains', col: C.s2 }, { nom: 'pertes', col: C.s1 }, { nom: 'valeur égale au montant', col: C.gris, tirets: true }]);
        var gmin = Math.pow(v.l, 1 / v.a) * v.x;
        tx = '<span><em>Gain de ' + fr(v.x, 0) + '\u00a0€</em> ' + signe(f(v.x), 0) + '</span><span><em>Perte de ' + fr(v.x, 0) + '\u00a0€</em> <b>' + signe(f(-v.x), 0) + '</b></span><span><em>Pari à pile ou face accepté</em> si le gain atteint <b>' + fr(gmin, 0) + '\u00a0€</b> pour une perte de ' + fr(v.x, 0) + '\u00a0€</span>';
        reg = (v.l < 1.03 ? 'Sans aversion aux pertes, gains et pertes de même montant se compensent.' : 'La courbe est plus pentue du côté des pertes : perdre une somme affecte ' + fr(v.l, 2) + ' fois plus que la gagner ne satisfait.') + (v.a < 0.99 ? ' Concave pour les gains et convexe pour les pertes, elle rend prudent face aux gains et preneur de risques face aux pertes.' : '');
        R.survol([{ nom: 'valeur ressentie', f: f, col: C.s1, fv: function (y) { return signe(y, 0); } }], { fx: function (x) { return signe(x, 0) + '\u00a0€'; } });
      } else {
        var w = function (x) { x /= 100; if (x <= 0) return 0; if (x >= 1) return 100; var a = Math.pow(x, v.g); return 100 * a / Math.pow(a + Math.pow(1 - x, v.g), 1 / v.g); }, lo = 1, hi = 99, i, mm;
        for (i = 0; i < 50; i++) { mm = (lo + hi) / 2; if (w(mm) > mm) lo = mm; else hi = mm; }
        R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, iso: 470, lx: 'probabilité objective, en %', ly: 'poids dans la décision, en %', aria: 'Fonction de pondération des probabilités de la théorie des perspectives' });
        R.segment(0, 0, 100, 100, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }); R.courbe(w, 0, 100, { stroke: C.s1, 'stroke-width': 2.8 }, 400); R.guide(v.q, w(v.q), null, null, C.pale); R.point(v.q, w(v.q), C.s1, 6.5);
        cad.legende([{ nom: 'poids de décision', col: C.s1 }, { nom: 'probabilités non déformées', col: C.gris, tirets: true }]);
        tx = '<span><em>Une probabilité de ' + fr(v.q, 0) + '\u00a0%</em> pèse comme <b>' + fr(w(v.q), 0) + '\u00a0%</b></span>' + (v.g < 0.99 ? '<span><em>Surpondération jusqu’à</em> ' + fr(lo, 0) + '\u00a0%</span>' : '');
        reg = v.g > 0.99 ? 'Sans déformation, les poids sont égaux aux probabilités : on retrouve l’espérance d’utilité.' : (w(v.q) > v.q ? 'Cette probabilité faible est surpondérée : elle rend attrayants aussi bien le billet de loterie que l’assurance contre un risque rare.' : 'Cette probabilité est sous-pondérée : passer d’un événement très probable à un événement certain compte beaucoup, ce qui explique l’effet de certitude d’Allais.');
        R.survol([{ nom: 'poids', f: w, col: C.s1, fv: function (y) { return fr(y, 0) + '\u00a0%'; } }], { fx: function (x) { return 'probabilité ' + fr(x, 0) + '\u00a0%'; } });
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Valeurs de départ : estimations de Tversky et Kahneman (1992) pour les gains.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- structure de la valeur ajoutée par branche depuis 1950 (2.1.3.1.2) ---------- */
  G.branches = function (zone, p) {
    var cad = Cadre(zone), S = p.series, noms = Object.keys(S), choisi = p.br || noms[0], n = S[noms[0]].length, AN = function (k) { return p.debut + k; };
    var COL = {}; ['#9E2638', '#0F8C78', '#C5731C', '#2C6DB5', '#8450B0'].forEach(function (c, i) { COL[noms[i]] = c; });
    var DE = { 'Industrie': 'de l’industrie', 'Agriculture': 'de l’agriculture', 'Construction': 'de la construction', 'Services marchands': 'des services marchands', 'Services non marchands': 'des services non marchands' };
    cad.choix('Branche', noms.map(function (x) { return [x, x.toLowerCase()]; }), choisi, function (x) { G.branches(zone, Object.assign({}, p, { br: x, a: v.a, b: v.b })); });
    var v = cad.curseurs([
      { k: 'a', lab: 'Première année', min: p.debut, max: p.debut + n - 2, step: 1, val: p.a || p.debut, f: function (x) { return String(x); } },
      { k: 'b', lab: 'Dernière année', min: p.debut + 1, max: p.debut + n - 1, step: 1, val: p.b || p.debut + n - 1, f: function (x) { return String(x); } }
    ], dessiner);
    function f(nom) { return function (x) { var k = Math.round(x) - p.debut; return k < 0 || k >= n ? null : S[nom][k]; }; }
    function dessiner() {
      cad.vider();
      var a = Math.min(v.a, v.b), b = Math.max(v.a, v.b); if (a === b) b = Math.min(a + 1, p.debut + n - 1);
      var R = Repere(cad.hote, { x0: p.debut, x1: p.debut + n - 1, y0: 0, y1: 60, H: p.H || 390, lx: 'années', ly: 'part de la valeur ajoutée, en %', xt: [1950, 1965, 1980, 1995, 2010, 2025], g: 44, aria: 'Part des grandes branches dans la valeur ajoutée en France de 1950 à 2025', fx: function (x) { return String(x); } });
      R.aire(function () { return 60; }, function () { return 0; }, a, b, C.s3, 0.10);
      noms.filter(function (x) { return x !== choisi; }).concat([choisi]).forEach(function (nom) {
        R.chemin(S[nom].map(function (y, k) { return [AN(k), y]; }), { stroke: COL[nom], 'stroke-width': nom === choisi ? 3.2 : 1.8, opacity: nom === choisi ? 1 : 0.55, 'stroke-linejoin': 'round' });
      });
      var s = f(choisi); [a, b].forEach(function (x) { R.point(x, s(x), COL[choisi], 5.5); });
      cad.legende(noms.map(function (x) { return { nom: x.toLowerCase(), col: COL[x] }; }));
      var d = s(b) - s(a), r = s(b) / s(a), tx = '';
      noms.forEach(function (x) { tx += '<span><em>' + x + '</em> ' + fr(f(x)(a), 1) + ' → <b>' + fr(f(x)(b), 1) + '\u00a0%</b></span>'; });
      var reg = 'De ' + a + ' à ' + b + ', la part ' + DE[choisi] + ' dans la valeur ajoutée ' + (Math.abs(d) < 0.05 ? 'ne change pas.' : (d > 0 ? 'gagne ' : 'perd ') + fr(Math.abs(d), 1) + ' point' + (Math.abs(d) >= 2 ? 's' : '') + (r > 1.02 || r < 0.98 ? ' : elle est multipliée par ' + fr(r, 2) + '.' : '.'));
      reg += ' Une part qui recule n’implique pas que la branche produise moins : la valeur ajoutée est mesurée aux prix de chaque année, et ceux des produits industriels ont augmenté moins vite que ceux des services.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol(noms.map(function (x) { return { nom: x.toLowerCase(), f: f(x), col: COL[x], fv: function (y) { return fr(y, 1) + ' %'; } }; }), { pas: 1, snap: function (x) { return Math.round(x); }, fx: function (x) { return String(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- politique agricole commune : prix garanti, aide à la tonne, aide découplée (3.2.3.2) ---------- */
  G.soutienAgricole = function (zone, p) {
    var cad = Cadre(zone), inst = p.instrument || 'prix';
    var Pw = 40, Pmax = 100, P0 = 10;                      // prix mondial, prix maximal de la demande, prix minimal de l'offre
    cad.choix('Instrument', [['prix', 'Prix garanti'], ['tonne', 'Aide versée à la tonne'], ['decouplee', 'Aide découplée']], inst, function (x) { inst = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'pg', lab: 'Prix visé pour les producteurs $P_{g}', min: 40, max: 75, step: 1, val: 66, f: function (x) { return fr(x, 0); } },
      { k: 'delta', lab: 'Sensibilité de l’offre au prix $δ', min: 0.5, max: 1.5, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var de = v.delta, Pg = v.pg, t = Pg - Pw;
      var D = function (P) { return Math.max(0, Pmax - P); }, S = function (P) { return Math.max(0, de * (P - P0)); };
      var Dinv = function (q) { return Pmax - q; }, Sinv = function (q) { return P0 + q / de; };
      var Pa = (Pmax + de * P0) / (1 + de);                // prix d'équilibre intérieur sans échange
      var Q0 = S(Pw), C0 = D(Pw), Q1 = S(Pg), C1 = D(Pg);
      var gain = t * (Q0 + Q1) / 2, conso, budget, qs = Q1, qd = C1;
      if (inst === 'prix') { conso = -t * (C0 + C1) / 2; budget = t * (C1 - Q1); }
      else if (inst === 'tonne') { conso = 0; budget = -t * Q1; qd = C0; }
      else { conso = 0; budget = -gain; qs = Q0; qd = C0; }
      var perte = -(gain + conso + budget);
      var R = Repere(cad.hote, { x0: 0, x1: 105, y0: 0, y1: 90, H: 400, xt: [], yt: [], g: 64, lx: 'quantité $Q', ly: 'prix $P', aria: 'Soutien du revenu agricole : offre et demande intérieures, prix mondial, prix garanti et surplus' });
      if (t > 0.5) {
        if (inst !== 'decouplee') {
          R.aire(function () { return Pg; }, function (x) { return Math.max(Pw, Sinv(x)); }, 0, Q1, C.s2, 0.24);
          if (!(inst === 'prix' && Q1 > C1)) R.aire(function (x) { return Sinv(x); }, function () { return Pw; }, Q0, Q1, C.s1, 0.32);
        } else R.aire(function () { return Pg; }, function (x) { return Math.max(Pw, Sinv(x)); }, 0, Q1, C.s2, 0.24);
        if (inst === 'prix') {
          if (C1 >= Q1) R.aire(function (x) { return Math.min(Pg, Dinv(x)); }, function () { return Pw; }, C1, C0, C.s1, 0.32);
          if (Q1 > C1 + 0.5) R.aire(function () { return Pg; }, function () { return Pw; }, C1, Q1, C.s3, 0.42);
          else if (C1 > Q1 + 0.5) R.aire(function () { return Pg; }, function () { return Pw; }, Q1, C1, C.s3, 0.28);
        }
      }
      R.courbe(Dinv, 10, 100, { stroke: C.encre, 'stroke-width': 2.6 });
      R.courbe(Sinv, 0, Math.min(105, de * 80), { stroke: C.encre, 'stroke-width': 2.6, 'stroke-dasharray': '7 5' });
      R.segment(0, Pw, 105, Pw, { stroke: C.gris, 'stroke-width': 1.6 });
      if (t > 0.5) R.segment(0, Pg, 105, Pg, { stroke: C.s1, 'stroke-width': 1.6, 'stroke-dasharray': inst === 'decouplee' ? '3 5' : 'none' });
      R.etiquette(92, Dinv(92), '$D', { dx: 6, dy: -6, taille: 14, gras: true });
      R.etiquette(Math.min(98, de * 74), Sinv(Math.min(98, de * 74)), '$S', { dx: -14, dy: -4, taille: 14, gras: true });
      R.guide(qs, inst !== 'decouplee' ? Pg : Pw, '$Q_{s}', null);
      if (Math.abs(qd - qs) > 4) R.guide(qd, inst === 'prix' ? Pg : Pw, '$Q_{d}', null);
      R.guide(0, Pw, null, '$P_{w}');
      if (t > 4) R.guide(0, Pg, null, '$P_{g}');
      var excedent = qs - qd;
      cad.legende([{ nom: 'gain des producteurs', col: C.s2 }].concat(inst === 'decouplee' || (inst === 'prix' && Q1 > C1) ? [] : [{ nom: 'pertes sèches', col: C.s1 }],
        inst === 'prix' && t > 0.5 ? [Q1 > C1 ? { nom: 'restitutions versées à l’exportation', col: C.s4 || C.s3 } : { nom: 'prélèvements perçus à l’importation', col: C.s3 }] : []));
      var paye = -(conso + budget), reg;
      if (t < 0.5) reg = 'Sans soutien, le prix intérieur est le prix mondial : le pays importe ' + fr(C0 - Q0, 0) + ' unités.';
      else if (inst === 'prix' && Pg < Pa - 0.5) reg = 'La Communauté importe encore : les consommateurs paient la hausse des prix, et le prélèvement à la frontière rapporte même des recettes. C’est la PAC des années 1960, dont le coût reste invisible.';
      else if (inst === 'prix') reg = 'Au-delà de ' + fr(Pa, 0) + ', prix auquel l’offre intérieure couvre la demande, l’excédent doit être racheté puis exporté à perte : chaque unité produite en plus coûte ' + fr(t, 0) + ' au budget. C’est la PAC des années 1980.';
      else if (inst === 'tonne') reg = 'Le consommateur paie le prix mondial et le contribuable finance l’écart. La perte liée à la consommation disparaît, mais l’aide attachée à la tonne continue de stimuler la production.';
      else reg = 'Le même gain est versé sans condition de production : l’offre et la demande retrouvent leur niveau au prix mondial, et chaque euro payé par le contribuable parvient à l’exploitant. En réalité, une partie est captée par le prix des terres.';
      cad.cotes('<span><em>Production</em> <b>' + fr(qs, 0) + '</b> ; <em>consommation</em> <b>' + fr(qd, 0) + '</b> ; <em>' + (excedent >= 0 ? 'excédent' : 'importations') + '</em> <b>' + fr(Math.abs(excedent), 0) + '</b></span>'
        + '<span><em>Gain des producteurs</em> ' + signe(gain, 0) + ' ; <em>consommateurs</em> ' + signe(conso, 0) + ' ; <em>budget</em> ' + signe(budget, 0) + '</span>'
        + '<span><em>Perte sèche</em> <b>' + fr(Math.max(0, perte), 0) + '</b>' + (t > 0.5 ? ' ; pour 100 euros payés par les consommateurs et les contribuables, les producteurs en gagnent <b>' + fr(100 * gain / paye, 0) + '</b>.' : '') + '</span>'
        + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'demande', f: function (q) { return q > 100 ? null : Dinv(q); }, col: C.encre }, { nom: 'offre', f: Sinv, col: C.gris }],
        { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- concurrence monopolistique : court terme, libre entrée et excès de capacité (3.4.2.3) ---------- */
  G.chamberlin = function (zone, p) {
    var cad = Cadre(zone), hor = p.horizon || 'court';
    var M = 1000, F = 100, c = 2, d = 0.5;                 // taille du marché et coût F + cq + dq²/2, comme dans l'exemple du texte
    cad.choix('Horizon', [['court', 'Court terme : nombre d’entreprises donné'], ['long', 'Long terme : libre entrée']], hor, function (x) { hor = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'n', lab: 'Nombre d’entreprises $n', min: 55, max: 130, step: 1, val: 70, f: function (x) { return fr(x, 0); } },
      { k: 's', lab: 'Différenciation des variétés (pente de la demande) $b/M', min: 0.05, max: 1.5, step: 0.05, val: 0.75, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = v.s, qLT = Math.sqrt(2 * F / (d + 2 * s)), qE = Math.sqrt(2 * F / d);
      var n = hor === 'long' ? M / qLT : v.n, q = M / n, P = c + (d + s) * q;
      var CM = function (x) { return x > 0.8 ? F / x + c + d * x / 2 : null; }, Cm = function (x) { return c + d * x; };
      var Dm = function (x) { var y = P + s * (q - x); return y < 0 ? null : y; }, Rm = function (x) { var y = P + s * q - 2 * s * x; return y < 0 ? null : y; };
      var cm = CM(q), pi = (P - cm) * q, XM = 28, YM = 36;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: 420, lx: 'quantité par entreprise $q', ly: 'prix et coûts unitaires', aria: 'Équilibre d’une entreprise en concurrence monopolistique : demande, recette marginale, coût marginal et coût moyen' });
      if (Math.abs(pi) > 1) R.aire(function () { return P; }, function () { return cm; }, 0, q, pi >= 0 ? C.s2 : C.s1, 0.2);
      R.courbe(CM, 0.8, XM, { stroke: C.s2, 'stroke-width': 2.6 }, 300);
      R.courbe(Cm, 0, XM, { stroke: C.s3, 'stroke-width': 2.2 });
      R.courbe(Dm, 0, XM, { stroke: C.encre, 'stroke-width': 2.6 });
      R.courbe(Rm, 0, XM, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' });
      R.guide(q, P, '$q', null); R.point(q, P, C.s1, 6);
      R.guide(qE, CM(qE), Math.abs(qE - q) > 1.4 ? '$q̂' : null, null, C.s2); R.point(qE, CM(qE), C.s2, 5);
      R.etiquette(26.6, CM(26.6), '$CM', { dx: 0, dy: -8, anchor: 'middle', taille: 13, col: C.s2, gras: true });
      R.etiquette(24.5, Cm(24.5), '$Cm', { dx: 4, dy: -8, anchor: 'middle', taille: 13, col: C.s3, gras: true });
      R.etiquette(1.2, Math.min(YM - 1.5, Dm(1.2)), '$D', { dx: 4, dy: -6, taille: 13, gras: true });
      if (Math.abs(P - cm) > 2) R.etiquette(q / 2, (P + cm) / 2, pi >= 0 ? 'profit' : 'perte', { anchor: 'middle', dy: 4, taille: 12.5, col: pi >= 0 ? C.s2 : C.s1 });
      cad.legende([{ nom: 'demande adressée à l’entreprise', col: C.encre }, { nom: 'recette marginale', col: C.gris }, { nom: 'coût moyen', col: C.s2 }, { nom: 'coût marginal', col: C.s3 }]);
      var reg;
      if (hor === 'long') reg = 'La demande est tangente au coût moyen : le profit est nul. Chaque entreprise produit ' + fr(100 * qLT / qE, 0) + ' % de la quantité qui minimiserait son coût moyen. ' + (s < 0.12 ? 'Les variétés étant presque identiques, on se rapproche de la concurrence parfaite.' : 'Rapprochez les variétés, en réduisant la pente de la demande, et l’excès de capacité diminue.');
      else if (pi > 1) reg = 'Le prix dépasse le coût moyen : le profit attire de nouvelles entreprises. Augmentez leur nombre : la demande adressée à chacune recule vers la gauche et le profit fond.';
      else if (pi < -1) reg = 'Trop d’entreprises se partagent le marché : le prix ne couvre plus le coût moyen, et certaines sortiront.';
      else reg = 'Le profit est nul : plus aucune entreprise n’a intérêt à entrer ni à sortir. C’est l’équilibre de long terme.';
      cad.cotes('<span><em>Entreprises</em> <b>' + fr(n, 0) + '</b> ; <em>production de chacune</em> <b>' + fr(q, 1) + '</b> (taille efficace ' + fr(qE, 0) + ')</span>'
        + '<span><em>Prix</em> <b>' + fr(P, 2) + '</b> ; <em>coût moyen</em> ' + fr(cm, 2) + ' ; <em>coût marginal</em> ' + fr(Cm(q), 2) + '</span>'
        + '<span><em>Profit par entreprise</em> <b>' + signe(Math.abs(pi) < 0.05 ? 0 : pi, 1) + '</b> ; <em>coût moyen minimal</em> ' + fr(CM(qE), 2) + '</span>'
        + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'demande', f: Dm, col: C.encre }, { nom: 'coût moyen', f: CM, col: C.s2 }, { nom: 'coût marginal', f: Cm, col: C.s3 }],
        { fx: function (x) { return htmlMath('$q') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- infobulles des figures redessinées (attribut data-info) ---------- */
  /* ====================== section 1.4, mathématiques et statistiques (22 décembre 2026) ====================== */
  var pc = function (x, d) { return fr(x, d === undefined ? 1 : d) + '\u00a0%'; };
  function bloc(nom, val, apres) { return '<span><em>' + nom + '</em> <b>' + val + '</b>' + (apres || '') + '</span>'; }
  function regime(t) { return '<span class="gc-regime">' + t + '</span>'; }
  function phi(x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); }
  function PhiN(x) { var t = 1 / (1 + 0.2316419 * Math.abs(x)), q = phi(x) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x >= 0 ? 1 - q : q; }

  /* ---------- une matrice 2 × 2 transforme le plan (1.4.1.1) ---------- */
  G.matrice2 = function (zone, p) {
    var cad = Cadre(zone), f = function (x) { return fr(x, 1); };
    var v = cad.curseurs([
      { k: 'a', lab: '$a$ (première ligne, première colonne)', min: -2, max: 2, step: 0.1, val: 1.5, f: f }, { k: 'b', lab: '$b$ (première ligne, seconde colonne)', min: -2, max: 2, step: 0.1, val: 0.5, f: f },
      { k: 'c', lab: '$c$ (seconde ligne, première colonne)', min: -2, max: 2, step: 0.1, val: 0.4, f: f }, { k: 'd', lab: '$d$ (seconde ligne, seconde colonne)', min: -2, max: 2, step: 0.1, val: 1.2, f: f }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var R = Repere(cad.hote, { x0: -4, x1: 4, y0: -3, y1: 3, iso: 480, lx: '$x', ly: '$y', aria: 'Image du carré unité par une matrice d’ordre deux' });
      var D = v.a * v.d - v.b * v.c, P = [[0, 0], [v.a, v.c], [v.a + v.b, v.c + v.d], [v.b, v.d], [0, 0]];
      R.chemin(P, { fill: D >= 0 ? C.s2 : C.s1, 'fill-opacity': 0.16, stroke: D >= 0 ? C.s2 : C.s1, 'stroke-width': 1.6 });
      R.chemin([[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' });
      var tr = v.a + v.d, disc = tr * tr - 4 * D, reel = disc > -1e-9, l1 = (tr + Math.sqrt(Math.max(0, disc))) / 2, l2 = (tr - Math.sqrt(Math.max(0, disc))) / 2, homo = Math.abs(v.b) < 1e-9 && Math.abs(v.c) < 1e-9 && Math.abs(v.a - v.d) < 1e-9;
      if (reel && !homo) [l1, l2].forEach(function (l, i) {   // directions propres : vecteurs portés par ces droites, seulement allongés, raccourcis ou retournés
        var x = Math.abs(v.b) > 1e-9 ? v.b : (Math.abs(v.c) > 1e-9 ? l - v.d : (Math.abs(l - v.a) < 1e-9 ? 1 : 0)), y = Math.abs(v.b) > 1e-9 ? l - v.a : (Math.abs(v.c) > 1e-9 ? v.c : (Math.abs(l - v.a) < 1e-9 ? 0 : 1)), n = Math.sqrt(x * x + y * y) || 1;
        R.segment(-6 * x / n, -6 * y / n, 6 * x / n, 6 * y / n, { stroke: C.encre, 'stroke-width': 1.1, 'stroke-dasharray': '2 5' });
      });
      R.fleche(0, 0, v.a, v.c, C.s2, 2.4); R.fleche(0, 0, v.b, v.d, C.s3, 2.4);
      R.etiquette(v.a, v.c, '($a$, $c$)', { dx: 8, dy: 16, col: C.s2, gras: true }); R.etiquette(v.b, v.d, '($b$, $d$)', { dx: 8, dy: -8, col: C.s3, gras: true });
      cad.legende([{ nom: 'carré de départ', col: C.gris, tirets: true }, { nom: 'image de (1, 0), première colonne', col: C.s2 }, { nom: 'image de (0, 1), seconde colonne', col: C.s3 }].concat(reel && !homo ? [{ nom: 'directions propres', col: C.encre, tirets: true }] : []));
      var reg = Math.abs(D) < 0.02 ? 'Le déterminant est nul : les deux colonnes sont proportionnelles, le carré est écrasé sur une droite et la matrice n’a pas d’inverse. Plusieurs points de départ ont la même image, on ne peut pas revenir en arrière.'
        : 'L’aire du carré est multipliée par ' + fr(Math.abs(D), 2) + (D < 0 ? ', et l’image est retournée, puisque le déterminant est négatif.' : '.') + ' La matrice est inversible : la transformation inverse divise les aires par le même nombre.';
      cad.cotes(bloc('Déterminant', fr(D, 2), ', soit ' + htmlMath('$a$ × $d$ − $b$ × $c')) + bloc('Trace', fr(v.a + v.d, 1)) + bloc('Rang', Math.abs(D) < 0.02 ? (v.a || v.b || v.c || v.d ? '1' : '0') : '2') + bloc('Valeurs propres', !reel ? 'aucune réelle' : (Math.abs(l1 - l2) < 0.005 ? fr(l1, 2) + ' (double)' : fr(l1, 2) + ' et ' + fr(l2, 2)))
        + regime(reg + ' Les colonnes de la matrice sont les images des deux vecteurs de base. ' + (!reel ? 'La matrice fait tourner tous les vecteurs du plan : aucune direction n’est conservée.' : (homo ? 'Tous les vecteurs sont multipliés par le même nombre : toutes les directions sont propres.' : 'Un vecteur porté par une direction propre ne change pas de droite : il est seulement multiplié par la valeur propre.'))));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- puissances d'une matrice de transition : emploi et chômage (1.4.1.2) ---------- */
  G.markov = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Probabilité de perdre son emploi dans le trimestre', min: 0.5, max: 10, step: 0.5, val: 2, f: function (x) { return pc(x); } },
      { k: 'f', lab: 'Probabilité de retrouver un emploi dans le trimestre', min: 5, max: 60, step: 1, val: 22, f: function (x) { return pc(x, 0); } },
      { k: 'u', lab: 'Taux de chômage de départ', min: 0, max: 40, step: 1, val: 20, f: function (x) { return pc(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = v.s / 100, f = v.f / 100, lam = 1 - s - f, us = 100 * s / (s + f), T = 24, U = function (u0) { var t = [], u = u0, i; for (i = 0; i <= T; i++) { t.push([i, u]); u = us + lam * (u - us); } return t; };
      var hi = Math.max(12, Math.ceil(Math.max(v.u, us, 5) / 5) * 5 + 5), A = U(v.u), B = U(0);
      var R = Repere(cad.hote, { x0: 0, x1: T, y0: 0, y1: hi, H: p.H || 380, lx: 'trimestres', ly: 'taux de chômage, en %', aria: 'Convergence du taux de chômage vers sa valeur stationnaire' });
      R.segment(0, us, T, us, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.etiquette(T, us, 'valeur stationnaire ' + pc(us), { anchor: 'end', dy: -8, col: C.gris });
      R.chemin(B, { stroke: C.s2, 'stroke-width': 2.2 }); R.chemin(A, { stroke: C.s1, 'stroke-width': 2.6 });
      A.forEach(function (q) { R.point(q[0], q[1], C.s1, 3.6); }); B.forEach(function (q) { R.point(q[0], q[1], C.s2, 3); });
      cad.legende([{ nom: 'départ choisi', col: C.s1 }, { nom: 'départ sans aucun chômeur', col: C.s2 }]);
      var demi = Math.log(0.5) / Math.log(Math.abs(lam));
      cad.cotes(bloc('Valeurs propres', '1 et ' + fr(lam, 2)) + bloc('Taux stationnaire', pc(us), ', soit ' + htmlMath('$s$ / ($s$ + $f$)')) + bloc('Écart réduit de moitié en', fr(demi, 1) + ' trimestre' + (demi >= 2 ? 's' : ''))
        + regime('À chaque période, l’écart avec le taux stationnaire est multiplié par la seconde valeur propre. Le point d’arrivée ne dépend pas du point de départ : il est donné par le vecteur propre associé à la valeur propre 1. Diagonaliser la matrice de transition revient à séparer ce qui dure de ce qui s’efface. Probabilités illustratives.'));
      var L = function (t) { return function (x) { return t[Math.max(0, Math.min(T, Math.round(x)))][1]; }; };
      R.survol([{ nom: 'départ choisi', f: L(A), col: C.s1, fv: function (y) { return pc(y); } }, { nom: 'départ sans chômeur', f: L(B), col: C.s2, fv: function (y) { return pc(y); } }], { pas: 1, fx: function (x) { return 'trimestre ' + Math.round(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- projection orthogonale sur une droite (1.4.1.3) ---------- */
  G.projection = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Longueur du vecteur $y', min: 1, max: 5, step: 0.1, val: 4, f: function (x) { return fr(x, 1); } },
      { k: 't', lab: 'Angle entre $y$ et la droite', min: 0, max: 90, step: 1, val: 40, f: function (x) { return fr(x, 0) + '°'; } },
      { k: 'h', lab: 'Point essayé sur la droite', min: 0, max: 5, step: 0.05, val: 1.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var inc = 12 * Math.PI / 180, a = inc + v.t * Math.PI / 180, ux = Math.cos(inc), uy = Math.sin(inc), y1 = v.n * Math.cos(a), y2 = v.n * Math.sin(a), h = v.n * Math.cos(v.t * Math.PI / 180);
      var R = Repere(cad.hote, { x0: -1.2, x1: 6, y0: -0.4, y1: 5.1, iso: 470, nu: true, xt: false, yt: false, aria: 'Projection orthogonale d’un vecteur sur une droite' });
      R.segment(-1.2, -1.2 * uy / ux, 6, 6 * uy / ux, { stroke: C.axe, 'stroke-width': 1.6 });
      R.segment(y1, y2, v.h * ux, v.h * uy, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.point(v.h * ux, v.h * uy, C.s3, 5);
      R.segment(y1, y2, h * ux, h * uy, { stroke: C.s1, 'stroke-width': 2.2 });
      if (v.n * Math.sin(v.t * Math.PI / 180) > 0.6) {   // marque de l’angle droit au pied de la projection
        var k = 0.24, sg = h > k ? -1 : 1, ax = h * ux + sg * k * ux, ay = h * uy + sg * k * uy;
        R.chemin([[ax, ay], [ax - k * uy, ay + k * ux], [h * ux - k * uy, h * uy + k * ux]], { stroke: C.s1, 'stroke-width': 1.5 });
      }
      R.fleche(0, 0, y1, y2, C.encre, 2.4); R.fleche(0, 0, h * ux, h * uy, C.s2, 3);
      R.etiquette(y1, y2, '$y', { dx: 8, dy: -4, gras: true }); R.etiquette(h * ux, h * uy, 'projection', { dy: 22, col: C.s2, gras: true, anchor: 'middle' });
      var dp = v.n * Math.sin(v.t * Math.PI / 180), de = Math.sqrt(Math.pow(y1 - v.h * ux, 2) + Math.pow(y2 - v.h * uy, 2)), r2 = Math.pow(Math.cos(v.t * Math.PI / 180), 2);
      cad.legende([{ nom: 'écart à la projection', col: C.s1 }, { nom: 'écart au point essayé', col: C.s3, tirets: true }]);
      cad.cotes(bloc('Distance à la projection', fr(dp, 2)) + bloc('Distance au point essayé', fr(de, 2)) + bloc('Part de la longueur au carré expliquée', pc(100 * r2, 0))
        + regime((Math.abs(v.h - h) < 0.06 ? 'Le point essayé est la projection : aucun autre point de la droite n’est plus proche de l’extrémité du vecteur.' : 'Le point essayé est plus éloigné que la projection. Le théorème de Pythagore l’explique : la distance au carré est augmentée du carré de l’écart entre les deux points.') + ' La régression linéaire fait la même chose avec un grand nombre d’observations. L’ajustement est la projection de la variable expliquée, et le coefficient de détermination est la part expliquée affichée ici.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- croissance linéaire et croissance exponentielle (1.4.2.1) ---------- */
  G.croissances = function (zone, p) {
    var cad = Cadre(zone), ech = p.echelle || 'normale';
    cad.choix('Échelle verticale', [['normale', 'Normale'], ['log', 'Logarithmique']], ech, function (x) { G.croissances(zone, { echelle: x }); });
    var v = cad.curseurs([
      { k: 'g', lab: 'Taux de croissance annuel', min: 0.5, max: 7, step: 0.1, val: 2, f: function (x) { return pc(x); } },
      { k: 'k', lab: 'Hausse annuelle constante, en % du niveau initial', min: 0.5, max: 10, step: 0.1, val: 3, f: function (x) { return pc(x); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = 100, L = ech === 'log', e = function (t) { return 100 * Math.pow(1 + v.g / 100, t); }, l = function (t) { return 100 + v.k * t; }, m = Math.max(e(T), l(T)), tr = function (h) { return L ? function (t) { return Math.log(h(t)) / Math.LN10; } : h; };
      var o = L ? { y0: 2, y1: Math.ceil(Math.log(m) / Math.LN10 * 2) / 2, yt: [2, 2.301, 2.699, 3, 3.301, 3.699, 4, 4.301, 4.699].filter(function (q) { return q <= Math.ceil(Math.log(m) / Math.LN10 * 2) / 2 + 0.001; }), fy: function (q) { return fr(Math.round(Math.pow(10, q) / 10) * 10, 0); } } : { y0: 0, y1: m * 1.05 };
      var R = Repere(cad.hote, { x0: 0, x1: T, y0: o.y0, y1: o.y1, yt: o.yt, fy: o.fy, g: 58, H: p.H || 390, lx: 'années', ly: 'niveau, départ = 100', aria: 'Comparaison d’une croissance à taux constant et d’une hausse annuelle constante' });
      R.courbe(tr(l), 0, T, { stroke: C.s2, 'stroke-width': 2.4 }); R.courbe(tr(e), 0, T, { stroke: C.s1, 'stroke-width': 2.8 });
      var x = null, t; for (t = 1; t <= 400; t++) if (e(t - 1) <= l(t - 1) + 1e-9 && e(t) > l(t)) { x = t; break; }
      if (x && x <= T && x > 1) R.guide(x, tr(e)(x), 'an ' + x, null);
      cad.legende([{ nom: 'à taux constant (suite géométrique)', col: C.s1 }, { nom: 'à hausse constante (suite arithmétique)', col: C.s2 }]);
      cad.cotes(bloc('Doublement à taux constant', fr(Math.log(2) / Math.log(1 + v.g / 100), 0) + ' ans', ' (règle de 70 : ' + fr(70 / v.g, 0) + ')') + bloc('Doublement à hausse constante', fr(100 / v.k, 0) + ' ans') + bloc('Au bout d’un siècle', '× ' + fr(e(100) / 100, 1), ' contre × ' + fr(l(100) / 100, 1))
        + regime((x > 1 ? 'La croissance à taux constant part moins vite et dépasse l’autre à partir de l’année ' + x + '. ' : 'La croissance à taux constant l’emporte dès le début. ') + (L ? 'Sur une échelle logarithmique, elle devient une droite dont la pente est le taux de croissance : deux pays qui croissent au même rythme y dessinent deux droites parallèles.' : 'Sur une échelle normale, une croissance régulière donne l’illusion d’une accélération : passez à l’échelle logarithmique pour la voir disparaître.')));
      R.survol([{ nom: 'à taux constant', f: tr(e), col: C.s1, fv: function (y) { return fr(L ? Math.pow(10, y) : y, 0); } }, { nom: 'à hausse constante', f: tr(l), col: C.s2, fv: function (y) { return fr(L ? Math.pow(10, y) : y, 0); } }], { pas: 1, fx: function (x) { return 'année ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- suite arithmético-géométrique : diagramme en escalier (1.4.2.2) ---------- */
  G.escalier = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Coefficient $a', min: -1.2, max: 1.2, step: 0.05, val: 0.7, f: function (x) { return fr(x, 2); } },
      { k: 'b', lab: 'Constante $b', min: 0, max: 60, step: 1, val: 30, f: function (x) { return fr(x, 0); } },
      { k: 'u', lab: 'Premier terme $u_{0}', min: 0, max: 200, step: 5, val: 20, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (x) { return v.a * x + v.b; }, l = Math.abs(1 - v.a) > 1e-9 ? v.b / (1 - v.a) : null, S = [v.u], i, x = v.u, P = [[v.u, 0]];
      for (i = 0; i < 24; i++) { P.push([x, f(x)], [f(x), f(x)]); x = f(x); S.push(x); if (Math.abs(x) > 1e4) break; }
      var R = Repere(cad.hote, { x0: -20, x1: 200, y0: -20, y1: 200, iso: 480, lx: '$u_{n}', ly: '$u_{n+1}', aria: 'Diagramme en escalier d’une suite arithmético-géométrique' });
      R.segment(-20, -20, 200, 200, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.courbe(f, -20, 200, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.chemin(P, { stroke: C.s1, 'stroke-width': 1.8 }); R.point(v.u, 0, C.s1, 5); R.etiquette(v.u, 0, '$u_{0}', { dx: 8, dy: -8, col: C.s1, gras: true });
      if (l !== null && l > -20 && l < 200) { R.point(l, l, C.encre, 6); R.etiquette(l, l, 'point fixe ' + fr(l, 1), { dx: 10, dy: 18, gras: true }); }
      cad.legende([{ nom: '$u_{n+1}$ = $a u_{n}$ + $b', col: C.s2 }, { nom: 'première bissectrice', col: C.gris, tirets: true }, { nom: 'trajectoire', col: C.s1 }]);
      var A = Math.abs(v.a), reg = A < 0.999 ? (v.a < 0 ? 'La suite converge en oscillant de part et d’autre du point fixe, puisque le coefficient est négatif.' : 'La suite converge de façon monotone vers le point fixe, quel que soit le premier terme.') + ' L’écart est multiplié par ' + fr(v.a, 2) + ' à chaque étape.'
        : (A < 1.001 ? (v.a > 0 ? 'Avec un coefficient égal à 1, la suite est arithmétique : elle augmente de la constante à chaque étape et n’a pas de point fixe.' : 'Avec un coefficient égal à −1, la suite alterne sans fin entre deux valeurs.') : 'Le coefficient dépasse 1 en valeur absolue : la suite s’éloigne du point fixe, sauf si elle en part exactement.');
      cad.cotes(bloc('Premiers termes', S.slice(0, 5).map(function (q) { return fr(q, 1); }).join(' ; ')) + (l !== null ? bloc('Point fixe', fr(l, 1), ', soit ' + htmlMath('$b$ / (1 − $a$)')) : '') + regime(reg + ' Le revenu dans le modèle du multiplicateur, un livret alimenté chaque année ou le stock d’un prêt remboursé par mensualités suivent ce type de suite.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- valeur actuelle d'une rente (1.4.2.2) ---------- */
  G.rente2 = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Taux d’actualisation', min: 0.5, max: 10, step: 0.1, val: 4, f: function (x) { return pc(x); } },
      { k: 'g', lab: 'Croissance annuelle du versement', min: -2, max: 4, step: 0.1, val: 0, f: function (x) { return signe(x, 1) + '\u00a0%'; } },
      { k: 'n', lab: 'Nombre d’années', min: 1, max: 60, step: 1, val: 30, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var q = (1 + v.g / 100) / (1 + v.r / 100), va = function (t) { return 100 * Math.pow(1 + v.g / 100, t - 1) / Math.pow(1 + v.r / 100, t); }, S = 0, t, no = function (t) { return 100 * Math.pow(1 + v.g / 100, t - 1); };
      var hi = Math.max(110, no(60) * 1.05), R = Repere(cad.hote, { x0: 0, x1: 61, y0: 0, y1: hi, H: p.H || 380, lx: 'années', ly: 'versement, en euros', aria: 'Versements annuels et leur valeur actuelle' });
      var w = Math.max(2, (R.X(1) - R.X(0)) * 0.7);
      for (t = 1; t <= 60; t++) {
        var on = t <= v.n; if (on) S += va(t);
        el('rect', { x: R.X(t) - w / 2, y: R.Y(no(t)), width: w, height: R.Y(0) - R.Y(no(t)), fill: C.s3, 'fill-opacity': on ? 0.28 : 0.08 }, R.svg);
        el('rect', { x: R.X(t) - w / 2, y: R.Y(va(t)), width: w, height: R.Y(0) - R.Y(va(t)), fill: C.s1, 'fill-opacity': on ? 0.9 : 0.15 }, R.svg);
      }
      cad.legende([{ nom: 'versement reçu', col: C.s3 }, { nom: 'sa valeur actuelle', col: C.s1 }]);
      var inf = v.r > v.g + 0.01 ? 100 / ((v.r - v.g) / 100) : null, tot = 0; for (t = 1; t <= v.n; t++) tot += no(t);
      cad.cotes(bloc('Somme versée', fr(tot, 0) + '\u00a0€') + bloc('Valeur actuelle', fr(S, 0) + '\u00a0€') + (inf ? bloc('Rente perpétuelle', fr(inf, 0) + '\u00a0€', ', soit le versement divisé par la différence des deux taux') : '')
        + regime(q >= 1 ? 'Le versement augmente au moins aussi vite que le taux d’actualisation : la série ne converge pas et une rente perpétuelle n’aurait pas de valeur finie.' : 'Les valeurs actuelles forment une suite géométrique de raison ' + fr(q, 3) + ', dont la somme est finie. Les ' + v.n + ' premières années représentent ' + pc(100 * S / inf, 0) + ' de la valeur d’une rente perpétuelle : l’avenir lointain compte peu, d’autant moins que le taux est élevé.'));
      R.survol([{ nom: 'versement', f: function (x) { return no(Math.max(1, Math.round(x))); }, col: C.s3, fv: function (y) { return fr(y, 0) + '\u00a0€'; } }, { nom: 'valeur actuelle', f: function (x) { return va(Math.max(1, Math.round(x))); }, col: C.s1, fv: function (y) { return fr(y, 1) + '\u00a0€'; } }], { pas: 1, fx: function (x) { return 'année ' + Math.max(1, Math.round(x)); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- de la sécante à la tangente (1.4.2.3) ---------- */
  function tangenteUsuelle(zone, cad, fn) {
    var D = { carre: ['$x^{2}$', function (x) { return x * x; }, function (x) { return 2 * x; }, -1, 9, 1], exp: ['exp($x$)', Math.exp, Math.exp, -1, 16, 1], ln: ['ln($x$)', Math.log, function (x) { return 1 / x; }, -2.5, 2.5, -1], racine: ['√$x$', Math.sqrt, function (x) { return 0.5 / Math.sqrt(x); }, -0.5, 2.5, -1] }[fn], f = D[1];
    var v = cad.curseurs([
      { k: 'x', lab: 'Point $a', min: 0.2, max: 2.5, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'h', lab: 'Écart $h', min: 0.01, max: 1.5, step: 0.01, val: 1, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var a = v.x, b = v.x + v.h, s = (f(b) - f(a)) / v.h, m = D[2](a);
      var R = Repere(cad.hote, { x0: 0, x1: 4, y0: D[3], y1: D[4], H: 400, lx: '$x', ly: '$f$($x$)', aria: 'Sécante et tangente à la courbe d’une fonction usuelle' });
      R.courbe(function (x) { return f(a) + s * (x - a); }, 0, 4, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 2); R.courbe(function (x) { return f(a) + m * (x - a); }, 0, 4, { stroke: C.s1, 'stroke-width': 2 }, 2);
      R.courbe(f, 0.001, 4, { stroke: C.s2, 'stroke-width': 2.8 }, 600); R.point(b, f(b), C.s3, 5); R.point(a, f(a), C.s1, 6);
      cad.legende([{ nom: D[0], col: C.s2 }, { nom: 'tangente en $a', col: C.s1 }, { nom: 'sécante entre $a$ et $a$ + $h', col: C.s3, tirets: true }]);
      cad.cotes(bloc('Taux d’accroissement', fr(s, 3)) + bloc('Dérivée', fr(m, 3))
        + regime((v.h < 0.05 ? 'Les deux droites se confondent presque : la dérivée est la limite du taux d’accroissement lorsque l’écart tend vers zéro. ' : 'Les deux pentes diffèrent de ' + fr(Math.abs(s - m), 3) + '. Réduisez l’écart pour voir la sécante rejoindre la tangente. ') + (D[5] > 0 ? 'La fonction est convexe : sa courbe reste au-dessus de ses tangentes. ' : 'La fonction est concave : sa courbe reste au-dessous de ses tangentes. ') + 'Au voisinage du point, la tangente est la droite la plus proche de la courbe.'));
      R.survol([{ nom: D[0], f: function (x) { return x > 0 ? f(x) : null; }, col: C.s2 }, { nom: 'tangente', f: function (x) { return f(a) + m * (x - a); }, col: C.s1 }], {});
    }
    dessiner(); relancer(zone, dessiner);
  }
  G.tangente = function (zone, p) {
    var cad = Cadre(zone), fn = p.fn || 'cout';
    cad.choix('Fonction', [['cout', 'Coût total de production'], ['carre', 'x²'], ['exp', 'exp(x)'], ['ln', 'ln(x)'], ['racine', '√x']], fn, function (x) { G.tangente(zone, { fn: x }); });
    if (fn !== 'cout') { tangenteUsuelle(zone, cad, fn); return; }
    var v = cad.curseurs([
      { k: 'x', lab: 'Quantité produite $q', min: 0.5, max: 9, step: 0.1, val: 3, f: function (x) { return fr(x, 1); } },
      { k: 'h', lab: 'Production supplémentaire $h', min: 0.01, max: 3, step: 0.01, val: 1.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (x) { return 20 + 12 * x - 2.4 * x * x + 0.2 * x * x * x; }, d = function (x) { return 12 - 4.8 * x + 0.6 * x * x; }, a = v.x, b = v.x + v.h, s = (f(b) - f(a)) / v.h, m = d(a), dd = -4.8 + 1.2 * a;
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 160, H: p.H || 400, lx: 'quantité $q', ly: 'coût total $C$($q$)', aria: 'Sécante et tangente à une courbe de coût' });
      R.courbe(function (x) { return f(a) + s * (x - a); }, 0, 12, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 2); R.courbe(function (x) { return f(a) + m * (x - a); }, 0, 12, { stroke: C.s1, 'stroke-width': 2 }, 2);
      R.courbe(f, 0, 12, { stroke: C.s2, 'stroke-width': 2.8 }); R.point(4, f(4), C.gris, 4.5, true); R.etiquette(4, f(4), 'point d’inflexion', { dx: 8, dy: 20, col: C.gris });
      R.point(b, f(b), C.s3, 5); R.point(a, f(a), C.s1, 6);
      cad.legende([{ nom: 'coût total', col: C.s2 }, { nom: 'tangente en $q', col: C.s1 }, { nom: 'sécante entre $q$ et $q$ + $h', col: C.s3, tirets: true }]);
      cad.cotes(bloc('Taux d’accroissement', fr(s, 2)) + bloc('Dérivée, coût marginal', fr(m, 2)) + bloc('Dérivée seconde', signe(dd, 2))
        + regime((v.h < 0.1 ? 'Les deux droites se confondent presque : la dérivée est la limite du taux d’accroissement lorsque la quantité ajoutée tend vers zéro. ' : 'Le coût moyen des ' + fr(v.h, 2) + ' unités ajoutées diffère du coût marginal de ' + fr(Math.abs(s - m), 2) + '. Réduisez cette quantité pour voir la sécante rejoindre la tangente. ') + (Math.abs(dd) < 0.07 ? 'La dérivée seconde s’annule au point d’inflexion : le coût marginal y est minimal.' : (dd < 0 ? 'La courbe est concave ici : le coût marginal diminue.' : 'La courbe est convexe ici : le coût marginal augmente.')) + ' Fonction illustrative : 20 + 12' + htmlMath('$q$ − 2,4$q^{2}$ + 0,2$q^{3}$') + '.'));
      R.survol([{ nom: 'coût total', f: f, col: C.s2 }, { nom: 'tangente', f: function (x) { return f(a) + m * (x - a); }, col: C.s1 }], {});
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- développement limité (1.4.2.4) ---------- */
  G.developpement = function (zone, p) {
    var cad = Cadre(zone), fn = p.fonction || 'ln';
    cad.choix('Fonction', [['ln', 'Logarithme de 1 + x'], ['exp', 'Exponentielle de x']], fn, function (x) { G.developpement(zone, { fonction: x }); });
    var v = cad.curseurs([
      { k: 'n', lab: 'Ordre du développement', min: 1, max: 6, step: 1, val: 1, f: function (x) { return fr(x, 0); } },
      { k: 'x', lab: 'Valeur de $x', min: -60, max: 100, step: 1, val: 20, f: function (x) { return signe(x, 0) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var ln = fn === 'ln', f = ln ? function (x) { return Math.log(1 + x); } : Math.exp, T = function (x) { var s = ln ? 0 : 1, k, fa = 1; for (k = 1; k <= v.n; k++) { fa *= k; s += ln ? (k % 2 ? 1 : -1) * Math.pow(x, k) / k : Math.pow(x, k) / fa; } return s; };
      var R = Repere(cad.hote, { x0: -0.8, x1: 1.2, y0: ln ? -1.8 : 0, y1: ln ? 1.4 : 3.6, H: p.H || 390, lx: '$x', ly: ln ? 'ln(1 + $x$)' : 'exp($x$)', aria: 'Une fonction et son développement limité en zéro' });
      R.courbe(f, -0.795, 1.2, { stroke: C.s2, 'stroke-width': 2.8 }, 300); R.courbe(T, -0.8, 1.2, { stroke: C.s1, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' });
      var x = v.x / 100; R.segment(x, f(x), x, T(x), { stroke: C.s3, 'stroke-width': 4 }); R.point(x, f(x), C.s2, 5); R.point(x, T(x), C.s1, 5);
      cad.legende([{ nom: 'fonction', col: C.s2 }, { nom: 'développement d’ordre ' + v.n, col: C.s1, tirets: true }, { nom: 'erreur', col: C.s3 }]);
      cad.cotes(bloc('Valeur exacte', fr(f(x), 4)) + bloc('Approximation', fr(T(x), 4)) + bloc('Erreur', fr(Math.abs(T(x) - f(x)), 4))
        + regime(ln ? (v.n === 1 ? 'À l’ordre 1, le logarithme de 1 + x est remplacé par x : une hausse de ' + fr(Math.abs(v.x), 0) + '\u00a0% est lue comme une variation logarithmique du même montant. L’approximation est excellente en dessous de 5\u00a0%, médiocre au-delà de 20\u00a0%.' : 'Ajouter des termes réduit l’erreur près de zéro. Au-delà de 100\u00a0%, la série ne converge plus : augmenter l’ordre aggrave l’écart.')
          : 'L’exponentielle est égale à son développement poussé à l’infini : l’erreur diminue partout quand l’ordre augmente, et d’autant plus vite que x est proche de zéro.'));
      R.survol([{ nom: 'fonction', f: function (t) { return t > -0.99 ? f(t) : null; }, col: C.s2, fv: function (y) { return fr(y, 3); } }, { nom: 'approximation', f: T, col: C.s1, fv: function (y) { return fr(y, 3); } }], { fx: function (t) { return 'x = ' + signe(100 * t, 0) + '\u00a0%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- intégrale et sommes de rectangles (1.4.2.4) ---------- */
  G.riemann = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Nombre de rectangles', min: 1, max: 60, step: 1, val: 6, f: function (x) { return fr(x, 0); } },
      { k: 'q', lab: 'Quantité achetée $q^{*}', min: 1, max: 9, step: 0.5, val: 6, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (q) { return 100 / (1 + 0.35 * q); }, F = function (q) { return 100 / 0.35 * Math.log(1 + 0.35 * q); }, ps = f(v.q), h = v.q / v.n, S = 0, i;
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: 0, y1: 105, H: p.H || 390, lx: 'quantité $q', ly: 'prix, en euros', aria: 'Surplus du consommateur calculé comme une intégrale' });
      for (i = 0; i < v.n; i++) { S += f((i + 1) * h) * h; el('rect', { x: R.X(i * h), y: R.Y(f((i + 1) * h)), width: Math.max(0.5, R.X(h) - R.X(0) - (v.n > 30 ? 0.3 : 1)), height: R.Y(0) - R.Y(f((i + 1) * h)), fill: C.s2, 'fill-opacity': 0.22 }, R.svg); }
      R.aire(f, function () { return ps; }, 0, v.q, C.s1, 0.2); R.segment(0, ps, v.q, ps, { stroke: C.encre, 'stroke-width': 1.4 }); R.courbe(f, 0, 10, { stroke: C.s1, 'stroke-width': 2.8 }); R.guide(v.q, ps, '$q^{*}', '$p^{*}'); R.point(v.q, ps, C.encre, 5);
      cad.legende([{ nom: 'demande', col: C.s1 }, { nom: 'rectangles', col: C.s2 }]);
      var I = F(v.q);
      cad.cotes(bloc('Somme des rectangles', fr(S, 1) + '\u00a0€') + bloc('Intégrale', fr(I, 1) + '\u00a0€') + bloc('Surplus du consommateur', fr(I - ps * v.q, 1) + '\u00a0€', ', aire comprise entre la courbe et le prix')
        + regime('Les rectangles, placés sous la courbe, sous-estiment l’aire de ' + pc(100 * (I - S) / I, 1) + '. L’écart tend vers zéro lorsque leur nombre augmente : cette limite est l’intégrale. Elle mesure ici ce que les acheteurs étaient prêts à payer ; en retirant la dépense, on obtient leur surplus. Demande illustrative.'));
      R.survol([{ nom: 'prix de demande', f: f, col: C.s1, fv: function (y) { return fr(y, 1) + '\u00a0€'; } }], { fx: function (x) { return fr(x, 1) + ' unité' + (x >= 2 ? 's' : ''); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- fonction de Cobb-Douglas : isoquantes et productivités marginales (1.4.2.5) ---------- */
  G.isoquantes = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Exposant du capital $α', min: 0.1, max: 0.9, step: 0.05, val: 0.3, f: function (x) { return fr(x, 2); } },
      { k: 'b', lab: 'Exposant du travail $β', min: 0.1, max: 0.9, step: 0.05, val: 0.7, f: function (x) { return fr(x, 2); } },
      { k: 'K', lab: 'Capital $K', min: 1, max: 9, step: 0.5, val: 4, f: function (x) { return fr(x, 1); } }, { k: 'L', lab: 'Travail $L', min: 1, max: 9, step: 0.5, val: 5, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var Y = function (K, L) { return 10 * Math.pow(K, v.a) * Math.pow(L, v.b); }, y = Y(v.K, v.L), pk = v.a * y / v.K, pl = v.b * y / v.L, tm = pl / pk, iso = function (z) { return function (L) { return Math.pow(z / 10 / Math.pow(L, v.b), 1 / v.a); }; };
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 12, H: p.H || 420, lx: 'travail $L', ly: 'capital $K', aria: 'Isoquantes d’une fonction de Cobb-Douglas' });
      [0.6, 1.4, 1.8].forEach(function (c) { R.courbe(iso(c * y), 0.05, 12, { stroke: C.pale, 'stroke-width': 1.3 }, 300); });
      R.courbe(iso(y), 0.05, 12, { stroke: C.s2, 'stroke-width': 2.8 }, 300); R.courbe(function (L) { return v.K - tm * (L - v.L); }, 0, 12, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 2);
      R.guide(v.L, v.K, '', ''); R.point(v.L, v.K, C.s1, 6);
      cad.legende([{ nom: 'même production', col: C.s2 }, { nom: 'tangente, pente −TMST', col: C.s1, tirets: true }, { nom: 'autres niveaux', col: C.pale }]);
      var r = v.a + v.b;
      cad.cotes(bloc('Production', fr(y, 1)) + bloc('Dérivée partielle par rapport à K', fr(pk, 2)) + bloc('par rapport à L', fr(pl, 2)) + bloc('TMST', fr(tm, 2)) + bloc('Dérivée croisée', fr(v.a * v.b * y / v.K / v.L, 2))
        + regime('Une dérivée partielle mesure l’effet d’un seul facteur, l’autre étant fixe. En ce point, une unité de travail supplémentaire remplace ' + fr(tm, 2) + ' unité de capital sans changer la production. ' + (Math.abs(r - 1) < 0.001 ? 'La somme des exposants vaut 1 : doubler les deux facteurs double la production, et payer chacun à sa productivité marginale épuise exactement le produit (théorème d’Euler).' : (r > 1 ? 'La somme des exposants dépasse 1 : les rendements d’échelle sont croissants, et payer chaque facteur à sa productivité marginale coûterait plus que le produit.' : 'La somme des exposants est inférieure à 1 : les rendements d’échelle sont décroissants, et il reste un profit de ' + pc(100 * (1 - r), 0) + ' du produit.'))));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- forme quadratique : courbes de niveau et nature du point critique (1.4.2.7) ---------- */
  G.quadratique = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: '$a$ (coefficient de $x^{2}$)', min: -2, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }, { k: 'b', lab: '$b$ (demi-coefficient de $xy$)', min: -2, max: 2, step: 0.1, val: 0.5, f: function (x) { return fr(x, 1); } },
      { k: 'c', lab: '$c$ (coefficient de $y^{2}$)', min: -2, max: 2, step: 0.1, val: 1.5, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var Q = function (x, y) { return v.a * x * x + 2 * v.b * x * y + v.c * y * y; }, R = Repere(cad.hote, { x0: -3, x1: 3, y0: -2.4, y1: 2.4, iso: 470, lx: '$x', ly: '$y', aria: 'Courbes de niveau d’une forme quadratique' });
      var N = 60, niv = [-6, -4, -2.5, -1.5, -0.8, -0.3, 0, 0.3, 0.8, 1.5, 2.5, 4, 6], dx = 6 / N, dy = 4.8 / N;
      niv.forEach(function (z) {   // carrés marchants
        var d = '', i, j;
        for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
          var x = -3 + i * dx, y = -2.4 + j * dy, c = [[x, y], [x + dx, y], [x + dx, y + dy], [x, y + dy]], q = c.map(function (t) { return Q(t[0], t[1]) - z; }), pts = [], k;
          for (k = 0; k < 4; k++) { var u = q[k], w = q[(k + 1) % 4], t; if ((u < 0) !== (w < 0)) { t = u / (u - w); pts.push([c[k][0] + t * (c[(k + 1) % 4][0] - c[k][0]), c[k][1] + t * (c[(k + 1) % 4][1] - c[k][1])]); } }
          for (k = 0; k + 1 < pts.length; k += 2) d += 'M' + R.X(pts[k][0]).toFixed(1) + ' ' + R.Y(pts[k][1]).toFixed(1) + 'L' + R.X(pts[k + 1][0]).toFixed(1) + ' ' + R.Y(pts[k + 1][1]).toFixed(1);
        }
        if (d) el('path', { d: d, fill: 'none', stroke: z > 0 ? C.s2 : (z < 0 ? C.s1 : C.encre), 'stroke-width': z === 0 ? 2 : 1.6, 'stroke-opacity': z === 0 ? 1 : 0.35 + 0.1 * Math.min(6, Math.abs(z)) }, R.svg);
      });
      R.point(0, 0, C.encre, 5);
      var D = v.a * v.c - v.b * v.b, tr = v.a + v.c, r = Math.sqrt(Math.max(0, tr * tr / 4 - D)), l1 = tr / 2 + r, l2 = tr / 2 - r;
      cad.legende([{ nom: 'valeurs positives', col: C.s2 }, { nom: 'valeurs négatives', col: C.s1 }, { nom: 'niveau zéro', col: C.encre }]);
      var nat = Math.abs(D) < 0.005 ? 'Le déterminant est nul : la forme ne dépend que d’une direction, et le critère ne permet pas de conclure pour une fonction plus générale.' : (D > 0 ? (v.a > 0 ? 'Les deux valeurs propres sont positives : la forme est définie positive, les courbes de niveau sont des ellipses et l’origine est un minimum.' : 'Les deux valeurs propres sont négatives : la forme est définie négative et l’origine est un maximum. C’est la condition du second ordre d’un profit maximal.') : 'Les valeurs propres sont de signes contraires : on monte dans une direction et on descend dans l’autre. L’origine est un point-selle, ni maximum ni minimum.');
      cad.cotes(bloc('Déterminant', fr(D, 2), ', soit ' + htmlMath('$a$ × $c$ − $b^{2}$')) + bloc('Valeurs propres', fr(l1, 2) + ' et ' + fr(l2, 2)) + regime(nat));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- moyenne, médiane et valeur extrême (1.4.3.1) ---------- */
  G.extreme = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([{ k: 'm', lab: 'Salaire mensuel du dirigeant', min: 2000, max: 30000, step: 500, val: 12000, f: function (x) { return fr(x, 0) + '\u00a0€'; } }, { k: 'h', lab: 'Hausse accordée aux huit autres', min: 0, max: 500, step: 25, val: 0, f: function (x) { return fr(x, 0) + '\u00a0€'; } }], dessiner);
    function dessiner() {
      cad.vider();
      var S = [1600, 1700, 1800, 1900, 2100, 2300, 2500, 2900].map(function (x) { return x + v.h; }).concat([v.m]).sort(function (a, b) { return a - b; }), n = S.length, moy = S.reduce(function (a, b) { return a + b; }, 0) / n, med = S[4], et = Math.sqrt(S.reduce(function (a, b) { return a + (b - moy) * (b - moy); }, 0) / n), q1 = S[2], q3 = S[6], hi = Math.max(6000, Math.ceil(v.m / 2000) * 2000 + 1000);
      var R = Repere(cad.hote, { x0: 0, x1: hi, y0: 0, y1: 10, H: p.H || 300, yt: false, lx: 'salaire mensuel, en euros', aria: 'Neuf salaires, leur moyenne, leur médiane et leurs quartiles' });
      var by = R.Y(4.4), bh = R.Y(3) - R.Y(4.4);
      el('rect', { x: R.X(q1), y: by, width: Math.max(1, R.X(q3) - R.X(q1)), height: bh, fill: C.s2, 'fill-opacity': 0.18, stroke: C.s2, 'stroke-width': 1.6 }, R.svg);
      R.segment(S[0], 3.7, q1, 3.7, { stroke: C.s2, 'stroke-width': 1.6 }); R.segment(q3, 3.7, S[8], 3.7, { stroke: C.s2, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });
      S.forEach(function (x) { R.point(x, 1.3, x === v.m ? C.s3 : C.encre, x === v.m ? 6.5 : 5); });
      R.segment(med, 0, med, 7.2, { stroke: C.s2, 'stroke-width': 2.6 }); R.segment(moy, 0, moy, 8.8, { stroke: C.s1, 'stroke-width': 2.6 });
      R.etiquette(med, 7.2, 'médiane ' + fr(med, 0), { dy: -6, col: C.s2, gras: true, anchor: 'middle' }); R.etiquette(moy, 8.8, 'moyenne ' + fr(moy, 0), { dy: -6, col: C.s1, gras: true, anchor: 'middle' });
      cad.legende([{ nom: 'moyenne', col: C.s1 }, { nom: 'médiane et quartiles', col: C.s2 }, { nom: 'dirigeant', col: C.s3 }]);
      cad.cotes(bloc('Moyenne', fr(moy, 0) + '\u00a0€') + bloc('Médiane', fr(med, 0) + '\u00a0€') + bloc('Écart-type', fr(et, 0) + '\u00a0€') + bloc('Écart interquartile', fr(q3 - q1, 0) + '\u00a0€') + bloc('Salariés au-dessous de la moyenne', S.filter(function (x) { return x < moy; }).length + ' sur 9')
        + regime('Un seul salaire élevé déplace la moyenne et l’écart-type, sans modifier la médiane ni l’écart interquartile. La médiane décrit donc mieux le salarié ordinaire, la moyenne permet de retrouver la masse salariale. Une moyenne nettement supérieure à la médiane signale une distribution étirée vers le haut, comme celle des revenus ou des patrimoines. Salaires illustratifs.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- diversifier deux placements (1.4.3.4) ---------- */
  G.deuxActifs = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Corrélation $ρ', min: -1, max: 1, step: 0.05, val: 0.2, f: function (x) { return signe(x, 2); } },
      { k: 'w', lab: 'Part placée dans l’actif risqué', min: 0, max: 100, step: 1, val: 40, f: function (x) { return pc(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var A = { m: 3, s: 6 }, B = { m: 7, s: 18 }, sg = function (w, r) { return Math.sqrt(Math.max(0, Math.pow((1 - w) * A.s, 2) + Math.pow(w * B.s, 2) + 2 * r * w * (1 - w) * A.s * B.s)); }, mu = function (w) { return (1 - w) * A.m + w * B.m; }, cour = function (r) { var t = [], i; for (i = 0; i <= 100; i++) t.push([sg(i / 100, r), mu(i / 100)]); return t; };
      var R = Repere(cad.hote, { x0: 0, x1: 20, y0: 2, y1: 8, H: p.H || 390, lx: 'risque (écart-type), en %', ly: 'rendement attendu, en %', aria: 'Rendement et risque d’un portefeuille de deux actifs selon leur corrélation' });
      R.chemin(cour(1), { stroke: C.pale, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }); R.chemin(cour(-1), { stroke: C.pale, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }); R.chemin(cour(v.r), { stroke: C.s2, 'stroke-width': 2.8 });
      var c = v.r * A.s * B.s, ws = (A.s * A.s - c) / (A.s * A.s + B.s * B.s - 2 * c); ws = isFinite(ws) ? Math.max(0, Math.min(1, ws)) : 0; var w = v.w / 100;
      R.point(A.s, A.m, C.encre, 5); R.etiquette(A.s, A.m, 'actif prudent', { dx: 8, dy: 16 }); R.point(B.s, B.m, C.encre, 5); R.etiquette(B.s, B.m, 'actif risqué', { dy: -10, anchor: 'end' });
      R.point(sg(ws, v.r), mu(ws), C.s3, 6); R.point(sg(w, v.r), mu(w), C.s1, 7);
      cad.legende([{ nom: 'portefeuilles possibles', col: C.s2 }, { nom: 'portefeuille choisi', col: C.s1 }, { nom: 'risque minimal', col: C.s3 }, { nom: 'corrélations −1 et +1', col: C.pale, tirets: true }]);
      var moyp = (1 - w) * A.s + w * B.s;
      cad.cotes(bloc('Rendement attendu', pc(mu(w))) + bloc('Écart-type', pc(sg(w, v.r)), ', contre ' + pc(moyp) + ' en moyenne pondérée') + bloc('Part qui réduit le plus le risque', pc(100 * ws, 0))
        + regime(v.r > 0.99 ? 'Les deux actifs évoluent ensemble : le risque du portefeuille est la moyenne des risques, la diversification n’apporte rien.' : (ws > 0.005 ? 'Ajouter un peu d’actif risqué réduit le risque total, tout en augmentant le rendement attendu. Les pertes de l’un sont en partie compensées par les gains de l’autre, d’autant plus que la corrélation est faible.' : 'La corrélation est trop forte pour que l’actif risqué réduise le risque total. Le portefeuille reste moins risqué que la moyenne pondérée des deux.') + ' Rendements et risques illustratifs.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- lois usuelles, espérance et dispersion (1.4.3.5) ---------- */
  G.lois = function (zone, p) {
    var cad = Cadre(zone), loi = p.loi || 'binomiale', e0 = function (x) { return fr(x, 0); }, e1 = function (x) { return fr(x, 1); }, e2 = function (x) { return fr(x, 2); };
    cad.choix('Loi', [['binomiale', 'Binomiale'], ['poisson', 'Poisson'], ['uniforme', 'Uniforme'], ['normale', 'Normale'], ['exponentielle', 'Exponentielle']], loi, function (x) { G.lois(zone, { loi: x }); });
    var v = cad.curseurs({
      binomiale: [{ k: 'n', lab: 'Nombre d’épreuves $n', min: 1, max: 30, step: 1, val: 10, f: e0 }, { k: 'p', lab: 'Probabilité de succès $p', min: 0.05, max: 0.95, step: 0.05, val: 0.3, f: e2 }],
      poisson: [{ k: 'l', lab: 'Nombre moyen d’événements $λ', min: 0.5, max: 15, step: 0.5, val: 3, f: e1 }],
      uniforme: [{ k: 'a', lab: 'Borne inférieure $a', min: 0, max: 5, step: 0.5, val: 2, f: e1 }, { k: 'c', lab: 'Largeur de l’intervalle $b$ − $a', min: 1, max: 10, step: 0.5, val: 6, f: e1 }],
      normale: [{ k: 'm', lab: 'Espérance $μ', min: -5, max: 5, step: 0.5, val: 0, f: e1 }, { k: 's', lab: 'Écart-type $σ', min: 0.5, max: 4, step: 0.1, val: 1.5, f: e1 }],
      exponentielle: [{ k: 'l', lab: 'Paramètre $λ', min: 0.1, max: 2, step: 0.1, val: 0.5, f: e1 }]
    }[loi], dessiner);
    function dessiner() {
      cad.vider();
      var disc = loi === 'binomiale' || loi === 'poisson', lf = [0], i, m, va, f, a, b, hi, dans, txt;
      for (i = 1; i <= 80; i++) lf.push(lf[i - 1] + Math.log(i));
      if (loi === 'binomiale') { m = v.n * v.p; va = m * (1 - v.p); a = 0; b = v.n; f = function (k) { return k < 0 || k > v.n ? 0 : Math.exp(lf[v.n] - lf[k] - lf[v.n - k] + k * Math.log(v.p) + (v.n - k) * Math.log(1 - v.p)); }; txt = 'La loi binomiale compte les succès obtenus en ' + v.n + (v.n > 1 ? ' épreuves indépendantes de même probabilité' : ' seule épreuve') + ', comme le nombre de clients qui remboursent leur prêt. Sa variance est la plus grande lorsque le succès et l’échec sont aussi probables.'; }
      if (loi === 'poisson') { m = v.l; va = v.l; a = 0; b = Math.ceil(v.l + 4 * Math.sqrt(v.l)) + 1; f = function (k) { return k < 0 ? 0 : Math.exp(-v.l + k * Math.log(v.l) - lf[k]); }; txt = 'La loi de Poisson compte des événements rares et indépendants pendant une durée donnée, comme les pannes ou les sinistres. Son espérance et sa variance sont égales : des données plus dispersées que leur moyenne ne la suivent pas.'; }
      if (loi === 'uniforme') { m = v.a + v.c / 2; va = v.c * v.c / 12; a = -1; b = 16; f = function (x) { return x >= v.a && x <= v.a + v.c ? 1 / v.c : 0; }; txt = 'Aucune valeur de l’intervalle n’est plus probable qu’une autre. La densité est l’inverse de la largeur, puisque l’aire totale est égale à un.'; }
      if (loi === 'normale') { m = v.m; va = v.s * v.s; a = -12; b = 12; f = function (x) { return phi((x - m) / v.s) / v.s; }; txt = 'L’espérance déplace la cloche, l’écart-type l’étale. Un peu plus de deux valeurs sur trois se trouvent toujours à moins d’un écart-type de l’espérance, et 95\u00a0% à moins de deux.'; }
      if (loi === 'exponentielle') { m = 1 / v.l; va = m * m; a = 0; b = 15; f = function (x) { return x < 0 ? 0 : v.l * Math.exp(-v.l * x); }; txt = 'La loi exponentielle mesure une durée sans vieillissement : la probabilité que l’attente se termine dans l’heure ne dépend pas du temps déjà passé. Les valeurs courtes sont les plus fréquentes, mais quelques durées très longues relèvent la moyenne.'; }
      var s = Math.sqrt(va), k;
      if (disc) { hi = 0; dans = 0; for (k = a; k <= Math.max(b, 60); k++) { hi = Math.max(hi, f(k)); if (Math.abs(k - m) <= s + 1e-9) dans += f(k); } hi *= 1.12; }
      else { hi = loi === 'normale' ? Math.max(0.3, 1.1 * phi(0) / v.s) : (loi === 'uniforme' ? Math.max(0.3, 1.15 / v.c) : Math.max(0.55, 1.08 * v.l)); dans = loi === 'normale' ? 2 * PhiN(1) - 1 : (loi === 'uniforme' ? 1 / Math.sqrt(3) : 1 - Math.exp(-2)); }
      var R = Repere(cad.hote, { x0: disc ? -0.7 : a, x1: disc ? b + 0.7 : b, y0: 0, y1: hi, H: 390, g: 56, lx: disc ? 'valeur $k' : 'valeur $x', ly: disc ? 'probabilité' : 'densité', xt: disc ? graduations(0, b, 6).filter(function (t) { return t === Math.round(t); }) : undefined, aria: 'Probabilités ou densité d’une loi usuelle, espérance et écart-type' });
      if (disc) { var w = Math.min(46, Math.max(3, (R.X(1) - R.X(0)) * 0.72)); for (k = 0; k <= b; k++) el('rect', { x: R.X(k) - w / 2, y: R.Y(f(k)), width: w, height: R.Y(0) - R.Y(f(k)), fill: C.s2, 'fill-opacity': Math.abs(k - m) <= s + 1e-9 ? 0.55 : 0.22 }, R.svg); }
      else {
        var g = Math.max(a, loi === 'normale' ? a : (loi === 'uniforme' ? v.a : 0), m - s), d = Math.min(b, m + s);
        R.aire(f, function () { return 0; }, g, d, C.s2, 0.2);
        if (loi === 'uniforme') R.chemin([[a, 0], [v.a, 0], [v.a, 1 / v.c], [v.a + v.c, 1 / v.c], [v.a + v.c, 0], [b, 0]], { stroke: C.s2, 'stroke-width': 2.8 }); else R.courbe(f, a, b, { stroke: C.s2, 'stroke-width': 2.8 }, 500);
      }
      R.segment(m, 0, m, hi, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      cad.legende([{ nom: disc ? 'probabilité (en foncé, à moins d’un écart-type)' : 'densité (aire colorée : à moins d’un écart-type)', col: C.s2 }, { nom: 'espérance', col: C.s1, tirets: true }]);
      cad.cotes(bloc('Espérance', fr(m, 2)) + bloc('Variance', fr(va, 2)) + bloc('Écart-type', fr(s, 2)) + bloc('Probabilité à moins d’un écart-type de l’espérance', pc(100 * dans, 1)) + regime(txt));
      R.survol([disc ? { nom: 'probabilité', f: function (x) { return f(Math.round(x)); }, col: C.s2, fv: function (y) { return pc(100 * y, 2); } } : { nom: 'densité', f: f, col: C.s2, fv: function (y) { return fr(y, 3); } }], disc ? { pas: 1, fx: function (x) { return String(Math.round(x)); } } : {});
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- loi binomiale et ses approximations (1.4.3.5) ---------- */
  G.binomiale = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Nombre d’épreuves $n', min: 5, max: 200, step: 5, val: 50, f: function (x) { return fr(x, 0); } },
      { k: 'p', lab: 'Probabilité de succès $p', min: 1, max: 99, step: 1, val: 10, f: function (x) { return pc(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var n = v.n, q = v.p / 100, m = n * q, s = Math.sqrt(n * q * (1 - q)), lf = [0], i; for (i = 1; i <= Math.max(n, 220); i++) lf.push(lf[i - 1] + Math.log(i));
      var B = function (k) { return k < 0 || k > n ? 0 : Math.exp(lf[n] - lf[k] - lf[n - k] + k * Math.log(q) + (n - k) * Math.log(1 - q)); }, Po = function (k) { return k < 0 ? 0 : Math.exp(-m + k * Math.log(m) - lf[k]); }, No = function (x) { return phi((x - m) / s) / s; };
      var a = Math.max(0, Math.floor(m - 4.2 * s) - 1), b = Math.min(n, Math.ceil(m + 4.2 * s) + 1), hi = 0, ep = 0, en = 0, k; for (k = a; k <= b; k++) hi = Math.max(hi, B(k), Po(k)); for (k = 0; k <= n; k++) { ep += Math.abs(B(k) - Po(k)) / 2; en += Math.abs(B(k) - (PhiN((k + 0.5 - m) / s) - PhiN((k - 0.5 - m) / s))) / 2; }
      var R = Repere(cad.hote, { x0: a - 0.7, x1: b + 0.7, y0: 0, y1: hi * 1.12, H: p.H || 390, g: 56, lx: 'nombre de succès', ly: 'probabilité', xt: graduations(a, b, 6).filter(function (t) { return t === Math.round(t); }), aria: 'Loi binomiale, loi de Poisson et loi normale' });
      var w = Math.max(1.5, (R.X(1) - R.X(0)) * 0.72);
      for (k = a; k <= b; k++) el('rect', { x: R.X(k) - w / 2, y: R.Y(B(k)), width: w, height: R.Y(0) - R.Y(B(k)), fill: C.s2, 'fill-opacity': 0.3 }, R.svg);
      R.courbe(No, a - 0.7, b + 0.7, { stroke: C.s1, 'stroke-width': 2.4 }); for (k = a; k <= b; k++) R.point(k, Po(k), C.s3, 3.6);
      cad.legende([{ nom: 'loi binomiale', col: C.s2 }, { nom: 'loi normale de mêmes moments', col: C.s1 }, { nom: 'loi de Poisson de même espérance', col: C.s3 }]);
      cad.cotes(bloc('Espérance', fr(m, 1)) + bloc('Écart-type', fr(s, 2)) + bloc('Écart avec la loi normale', pc(100 * en, 1)) + bloc('avec la loi de Poisson', pc(100 * ep, 1))
        + regime((ep < en ? 'Le succès est rare : la loi de Poisson est ici la meilleure approximation.' : 'Le nombre moyen de succès et d’échecs est assez élevé : la loi normale est ici la meilleure approximation.') + ' Avec une probabilité de 1 ou 2\u00a0%, la distribution est asymétrique et se rapproche de la loi de Poisson ; en augmentant le nombre d’épreuves, elle devient symétrique et prend la forme d’une cloche. L’écart affiché est la plus grande différence de probabilité possible pour un même événement.'));
      R.survol([{ nom: 'binomiale', f: function (x) { return B(Math.round(x)); }, col: C.s2, fv: function (y) { return pc(100 * y, 2); } }, { nom: 'Poisson', f: function (x) { return Po(Math.round(x)); }, col: C.s3, fv: function (y) { return pc(100 * y, 2); } }, { nom: 'normale', f: function (x) { return No(Math.round(x)); }, col: C.s1, fv: function (y) { return pc(100 * y, 2); } }], { pas: 1, fx: function (x) { return Math.round(x) + ' succès'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- théorème central limite (1.4.3.6) ---------- */
  G.tcl = function (zone, p) {
    var cad = Cadre(zone), loi = p.loi || 'expo', NOMS = { expo: 'Exponentielle', unif: 'Uniforme', bern: 'Pile ou face truqué (10\u00a0% de succès)' };
    cad.choix('Loi de chaque observation', [['expo', NOMS.expo], ['unif', NOMS.unif], ['bern', NOMS.bern]], loi, function (x) { G.tcl(zone, { loi: x }); });
    var v = cad.curseurs([{ k: 'n', lab: 'Taille de l’échantillon $n', min: 1, max: 100, step: 1, val: 5, f: function (x) { return fr(x, 0); } }, { k: 'e', lab: 'Série de tirages', min: 1, max: 20, step: 1, val: 1, f: function (x) { return 'n°\u00a0' + x; } }], dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(v.e * 131 + 7), M = 3000, n = v.n, tir = loi === 'expo' ? function () { return -Math.log(1 - h.u()) - 1; } : (loi === 'unif' ? function () { return (h.u() - 0.5) * Math.sqrt(12); } : function () { return ((h.u() < 0.1 ? 1 : 0) - 0.1) / 0.3; });
      var nb = 40, bins = [], i, j, inn = 0; for (i = 0; i < nb; i++) bins.push(0);
      for (i = 0; i < M; i++) { var s = 0; for (j = 0; j < n; j++) s += tir(); s /= Math.sqrt(n); if (Math.abs(s) <= 1.96) inn++; var b = Math.floor((s + 4) / 8 * nb); if (b >= 0 && b < nb) bins[b]++; }
      var d = bins.map(function (c) { return c / M / (8 / nb); }), hi = Math.max(0.5, Math.min(1.6, Math.max.apply(null, d) * 1.08));
      var R = Repere(cad.hote, { x0: -4, x1: 4, y0: 0, y1: hi, H: p.H || 390, lx: 'moyenne centrée et réduite', ly: 'densité', aria: 'Distribution simulée de la moyenne d’un échantillon et loi normale' });
      d.forEach(function (y, i) { var x = -4 + 8 / nb * i, yy = Math.min(y, hi); el('rect', { x: R.X(x) + 0.5, y: R.Y(yy), width: R.X(x + 8 / nb) - R.X(x) - 1, height: R.Y(0) - R.Y(yy), fill: C.s2, 'fill-opacity': 0.32 }, R.svg); });
      R.courbe(phi, -4, 4, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: '3\u00a0000 moyennes simulées', col: C.s2 }, { nom: 'loi normale centrée réduite', col: C.s1 }]);
      cad.cotes(bloc('Moyennes comprises entre −1,96 et 1,96', pc(100 * inn / M, 1), ', pour 95\u00a0% attendus') + bloc('Asymétrie théorique', fr((loi === 'expo' ? 2 : (loi === 'unif' ? 0 : 0.8 / 0.3)) / Math.sqrt(n), 2), ', nulle pour la loi normale') + bloc('Écart-type de la moyenne', '1/√' + n + ' = ' + fr(1 / Math.sqrt(n), 2), ' fois celui d’une observation')
        + regime((n === 1 ? 'Avec une seule observation, on retrouve la loi de départ, qui n’a rien d’une cloche.' : (n < 20 ? 'La distribution de la moyenne se rapproche déjà d’une cloche, mais l’asymétrie de départ se voit encore.' : 'La distribution de la moyenne est très proche de la loi normale, quelle que soit la loi de départ.')) + ' Le théorème central limite explique pourquoi la loi normale sert à construire les intervalles de confiance, même pour des revenus ou des durées qui ne la suivent pas. Il faut un échantillon d’autant plus grand que la loi de départ est asymétrique. Données simulées.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- intervalles de confiance simulés (1.4.3.7) ---------- */
  G.intervalles = function (zone, p) {
    var cad = Cadre(zone), Z = { 80: 1.282, 90: 1.645, 95: 1.96, 99: 2.576 }, niv = [80, 90, 95, 99];
    var v = cad.curseurs([
      { k: 'n', lab: 'Taille de chaque échantillon $n', min: 10, max: 400, step: 10, val: 50, f: function (x) { return fr(x, 0); } },
      { k: 'c', lab: 'Niveau de confiance', min: 0, max: 3, step: 1, val: 2, f: function (x) { return niv[x] + '\u00a0%'; } }, { k: 'e', lab: 'Série de tirages', min: 1, max: 30, step: 1, val: 1, f: function (x) { return 'n°\u00a0' + x; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(v.e * 211 + 3), MU = 2100, SI = 600, z = Z[niv[v.c]], K = 40, i, ok = 0, R = Repere(cad.hote, { x0: 1600, x1: 2600, y0: 0, y1: K + 1, H: p.H || 440, yt: false, lx: 'salaire moyen estimé, en euros', aria: 'Quarante intervalles de confiance simulés et la moyenne de la population' });
      R.segment(MU, 0, MU, K + 1, { stroke: C.encre, 'stroke-width': 1.8 });
      for (i = 1; i <= K; i++) { var m = MU + SI / Math.sqrt(v.n) * h.n(), d = z * SI / Math.sqrt(v.n), bon = Math.abs(m - MU) <= d; if (bon) ok++; R.segment(m - d, i, m + d, i, { stroke: bon ? C.s2 : C.s1, 'stroke-width': bon ? 2 : 3 }); R.point(m, i, bon ? C.s2 : C.s1, 2.8); }
      cad.legende([{ nom: 'intervalle qui contient la vraie moyenne', col: C.s2 }, { nom: 'intervalle qui la manque', col: C.s1 }]);
      cad.cotes(bloc('Intervalles corrects', ok + ' sur ' + K, ', pour ' + fr(K * niv[v.c] / 100, 0) + ' attendus en moyenne') + bloc('Marge d’erreur', '± ' + fr(z * SI / Math.sqrt(v.n), 0) + '\u00a0€')
        + regime('Chaque ligne est un sondage différent, mené dans la même population, dont le salaire moyen est de 2\u00a0100 euros. Le niveau de confiance porte sur la méthode : sur un grand nombre de sondages, ' + niv[v.c] + '\u00a0% des intervalles contiennent la vraie valeur. On ne sait pas si celui que l’on a calculé en fait partie. Pour réduire la marge de moitié, il faut quatre fois plus d’observations. Données simulées, écart-type connu de 600 euros.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- test, seuil et puissance (1.4.3.7) ---------- */
  G.puissance = function (zone, p) {
    var cad = Cadre(zone), SE = [[1, 2.326], [2.5, 1.96], [5, 1.645], [10, 1.282]];
    var v = cad.curseurs([
      { k: 'd', lab: 'Effet véritable, en % d’un écart-type', min: 0, max: 100, step: 5, val: 30, f: function (x) { return pc(x, 0); } }, { k: 'n', lab: 'Nombre d’observations $n', min: 10, max: 400, step: 10, val: 50, f: function (x) { return fr(x, 0); } },
      { k: 'a', lab: 'Seuil du test (unilatéral)', min: 0, max: 3, step: 1, val: 2, f: function (x) { return pc(SE[x][0]); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var mu = v.d / 100 * Math.sqrt(v.n), z = SE[v.a][1], al = SE[v.a][0], pw = 1 - PhiN(z - mu), x1 = Math.max(6, Math.ceil(mu + 3.5)), H1 = function (x) { return phi(x - mu); };
      var R = Repere(cad.hote, { x0: -4, x1: x1, y0: 0, y1: 0.46, H: p.H || 380, yt: false, lx: 'statistique de test', aria: 'Distributions de la statistique sous les deux hypothèses, seuil et puissance' });
      var zero = function () { return 0; };
      R.aire(H1, zero, z, x1, C.s2, 0.25); if (v.d > 0) R.aire(H1, zero, -4, z, C.s3, 0.2); R.aire(phi, zero, z, x1, C.s1, 0.55);
      R.courbe(phi, -4, x1, { stroke: C.s1, 'stroke-width': 2.4 }); if (v.d > 0) R.courbe(H1, -4, x1, { stroke: C.s2, 'stroke-width': 2.4 });
      R.segment(z, 0, z, 0.44, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }); R.etiquette(z, 0.43, 'valeur critique ' + fr(z, 2), { dx: 8, gras: true });
      cad.legende([{ nom: 'sans effet', col: C.s1 }, { nom: 'avec l’effet choisi', col: C.s2 }, { nom: 'effet manqué', col: C.s3 }]);
      var need = v.d > 0 ? Math.ceil(Math.pow((z + 0.8416) / (v.d / 100), 2)) : null;
      cad.cotes(bloc('Erreur de première espèce', pc(al)) + (v.d > 0 ? bloc('Erreur de seconde espèce', pc(100 * (1 - pw), 0)) + bloc('Puissance', pc(100 * pw, 0)) + bloc('Observations nécessaires pour 80\u00a0% de puissance', fr(need, 0)) : '')
        + regime(v.d === 0 ? 'Il n’y a aucun effet, et le test en annonce pourtant un dans ' + pc(al) + ' des cas. En testant vingt mesures inefficaces au seuil de 5\u00a0%, on en trouvera une « efficace » en moyenne.' : (pw < 0.5 ? 'L’effet existe, mais le test le manquera plus d’une fois sur deux : l’échantillon est trop petit. Ne pas rejeter l’hypothèse nulle ne prouve pas l’absence d’effet.' : (pw < 0.8 ? 'Le test détecte l’effet le plus souvent, sans atteindre les 80\u00a0% visés d’ordinaire dans une évaluation.' : 'L’échantillon suffit à détecter cet effet.')) + ' Abaisser le seuil réduit les fausses découvertes et augmente les effets manqués : seul un échantillon plus grand améliore les deux.'));
      R.survol([{ nom: 'sans effet', f: phi, col: C.s1, fv: function (y) { return fr(y, 3); } }, { nom: 'avec effet', f: v.d > 0 ? H1 : zero, col: C.s2, fv: function (y) { return fr(y, 3); } }], { fx: function (x) { return fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 2, lot 2 (22 décembre 2026) ====================== */
  function euro(x, d) { return fr(x, d === undefined ? 0 : d) + '\u00a0€'; }

  /* ---------- faire ou faire faire : coûts de transaction (2.1.1.1) ---------- */
  G.gouvernance = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'k', lab: 'Spécificité de l’actif', min: 0, max: 10, step: 0.1, val: 4, f: function (x) { return fr(x, 1); } },
      { k: 'e', lab: 'Avantage de coût des fournisseurs spécialisés', min: 0, max: 40, step: 1, val: 18, f: function (x) { return fr(x, 0); } },
      { k: 'u', lab: 'Incertitude (difficulté d’écrire le contrat)', min: 0.5, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var M = function (k) { return 60 + v.u * (2 + 0.75 * k * k); }, H = function (k) { return 60 + v.e * Math.exp(-0.12 * k) + 8 + 0.8 * k; }, X = function (k) { return 60 + 0.45 * v.e * Math.exp(-0.12 * k) + 5 + v.u * 0.3 * k * k; }, k = v.k, C3 = [['marché', M, C.s2], ['forme hybride', X, C.s3], ['intégration', H, C.s1]];
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: 50, y1: 140, H: p.H || 390, yt: false, lx: 'spécificité de l’actif', ly: 'coût total de production et de transaction', aria: 'Coûts du marché, de la forme hybride et de l’intégration selon la spécificité des actifs' });
      C3.forEach(function (c) { R.courbe(c[1], 0, 10, { stroke: c[2], 'stroke-width': 2.4 }); });
      var best = C3.slice().sort(function (a, b) { return a[1](k) - b[1](k); })[0];
      R.segment(k, 50, k, best[1](k), { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); R.point(k, best[1](k), best[2], 7);
      cad.legende(C3.map(function (c) { return { nom: c[0], col: c[2] }; }));
      var s1 = null, s2 = null, x; for (x = 0; x <= 10; x += 0.01) { if (s1 === null && M(x) > Math.min(X(x), H(x))) s1 = x; if (s2 === null && H(x) < Math.min(X(x), M(x))) s2 = x; }
      cad.cotes('<span><em>Solution la moins coûteuse</em> <b>' + best[0] + '</b></span>' + (s1 !== null ? '<span><em>Le marché l’emporte jusqu’à</em> <b>' + fr(s1, 1) + '</b></span>' : '') + (s2 !== null ? '<span><em>L’intégration à partir de</em> <b>' + fr(s2, 1) + '</b></span>' : '')
        + '<span class="gc-regime">' + (best[0] === 'marché' ? 'Le bien est courant : un fournisseur peut le vendre à d’autres, il produit à grande échelle et la concurrence limite l’opportunisme.' : (best[0] === 'intégration' ? 'L’investissement n’a presque aucune valeur hors de la relation. Chacun peut menacer l’autre de rompre, et les renégociations coûteraient plus que l’avantage de coût du fournisseur : l’entreprise produit elle-même.' : 'La relation engage déjà les deux parties sans justifier une fusion : un contrat de long terme, une franchise ou une coentreprise suffit à les protéger.')) + ' Une incertitude plus forte avance le moment où l’entreprise intègre. Courbes illustratives, dans l’esprit de Williamson.</span>');
      R.survol(C3.map(function (c) { return { nom: c[0], f: c[1], col: c[2], fv: function (y) { return fr(y, 0); } }; }), { fx: function (x) { return 'spécificité ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- incitation optimale dans la relation d'agence (2.1.1.1) ---------- */
  G.agence = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Part variable $b$ versée à l’agent', min: 0, max: 100, step: 1, val: 80, f: function (x) { return fr(x, 0) + '\u00a0%'; } },
      { k: 'r', lab: 'Aversion au risque de l’agent', min: 0, max: 4, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 's', lab: 'Part du hasard dans le résultat (variance)', min: 0, max: 3, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var W = function (b) { return 100 * (b - b * b / 2 - v.r * v.s * b * b / 2) / 0.5; }, bs = 1 / (1 + v.r * v.s), b = v.b / 100;
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: Math.min(0, Math.max(-100, Math.floor(W(1) / 20) * 20), Math.max(-500, Math.floor(1.08 * W(b) / 20) * 20)), y1: 110, H: p.H || 380, lx: 'part variable, en %', ly: 'surplus de la relation, en % du maximum', aria: 'Surplus créé selon la part variable de la rémunération' });
      R.segment(0, 100, 100, 100, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }); R.etiquette(2, 100, 'effort observable', { dy: -6, col: C.gris });
      R.courbe(function (x) { return W(x / 100); }, 0, 100, { stroke: C.s1, 'stroke-width': 2.8 }); R.guide(100 * bs, W(bs), '', null); R.point(100 * bs, W(bs), C.encre, 5.5); R.etiquette(100 * bs, W(bs), 'optimum ' + fr(100 * bs, 0) + ' %', { dy: -12, anchor: 'middle', gras: true }); R.point(v.b, W(b), C.s2, 7);
      cad.cotes('<span><em>Effort fourni</em> <b>' + fr(100 * b, 0) + '\u00a0%</b> du maximum utile</span><span><em>Prime de risque à verser</em> <b>' + fr(100 * v.r * v.s * b * b, 0) + '\u00a0%</b> du surplus maximal</span><span><em>Surplus obtenu</em> <b>' + fr(W(b), 0) + '\u00a0%</b></span>'
        + '<span class="gc-regime">' + (v.r * v.s < 0.05 ? 'L’agent ne craint pas le risque, ou le résultat ne dépend que de son effort : il faut lui laisser tout le gain, comme à un franchisé ou à un indépendant.' : (b > bs + 0.03 ? 'La prime est trop forte : l’agent travaille davantage, mais il exige d’être payé pour un risque qu’il ne maîtrise pas.' : (b < bs - 0.03 ? 'La prime est trop faible : l’agent est bien assuré, mais il fournit peu d’effort.' : 'La part variable équilibre l’incitation et l’assurance.'))) + ' Plus le résultat dépend du hasard, plus la rémunération doit être fixe : cela explique pourquoi un salarié de bureau ou un enseignant touche rarement une forte part variable. Agent à aversion constante au risque et coût quadratique de l’effort.</span>');
      R.survol([{ nom: 'surplus', f: function (x) { return W(x / 100); }, col: C.s1, fv: function (y) { return fr(y, 0) + ' %'; } }], { fx: function (x) { return 'part variable ' + fr(x, 0) + ' %'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- effets de réseau et masse critique (2.1.1.2) ---------- */
  G.reseau = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'p', lab: 'Prix de l’adhésion', min: 0, max: 30, step: 0.5, val: 16, f: function (x) { return euro(x, 1); } }, { k: 'a', lab: 'Force de l’effet de réseau', min: 20, max: 160, step: 5, val: 100, f: function (x) { return fr(x, 0); } },
      { k: 'n', lab: 'Adhérents de départ', min: 0, max: 100, step: 1, val: 15, f: function (x) { return fr(x, 0) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      // l'usager d'indice i (de 1 à 0) valorise le réseau i·a·n ; adhésion voulue n' = 1 − p/(a n)
      var f = function (n) { return n <= 0 ? 0 : Math.max(0, 1 - v.p / (v.a * n)); }, D = 1 - 4 * v.p / v.a, lo = D >= 0 ? (1 - Math.sqrt(D)) / 2 : null, hi = D >= 0 ? (1 + Math.sqrt(D)) / 2 : null, P = [], n = v.n / 100, i;
      for (i = 0; i < 30; i++) { P.push([100 * n, i ? 100 * n : 0], [100 * n, 100 * f(n)]); n = f(n); P.push([100 * n, 100 * n]); if (n === 0) break; }
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, iso: 470, lx: 'adhérents attendus, en %', ly: 'adhérents effectifs, en %', aria: 'Adhésion à une plateforme selon le nombre d’adhérents attendus' });
      R.segment(0, 0, 100, 100, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.courbe(function (x) { return 100 * f(x / 100); }, 0.1, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 500); R.chemin(P, { stroke: C.s1, 'stroke-width': 1.8 });
      if (lo !== null) { R.point(100 * lo, 100 * lo, C.s3, 6); R.etiquette(100 * lo, 100 * lo, 'masse critique ' + fr(100 * lo, 0) + ' %', { dx: 10, dy: 16, gras: true, col: C.s3 }); R.point(100 * hi, 100 * hi, C.encre, 6); R.etiquette(100 * hi, 100 * hi, 'équilibre haut ' + fr(100 * hi, 0) + ' %', { dx: -10, dy: -10, anchor: 'end', gras: true }); }
      R.point(v.n, 0, C.s1, 5);
      cad.legende([{ nom: 'adhésion', col: C.s2 }, { nom: 'attentes confirmées', col: C.gris, tirets: true }, { nom: 'trajectoire', col: C.s1 }]);
      var ok = lo !== null && v.n / 100 >= lo;
      cad.cotes((lo !== null ? '<span><em>Masse critique</em> <b>' + fr(100 * lo, 0) + '\u00a0%</b></span><span><em>Recette à l’équilibre haut</em> <b>' + fr(v.p * hi, 1) + '\u00a0€</b> par usager potentiel</span>' : '') + '<span><em>Arrivée</em> <b>' + (ok ? fr(100 * hi, 0) + '\u00a0%' : '0\u00a0%') + '</b></span>'
        + '<span class="gc-regime">' + (lo === null ? 'Le prix dépasse le quart de la force du réseau : aucune taille ne se maintient et la plateforme disparaît, quel que soit son départ.' : (ok ? 'Le départ dépasse la masse critique : chaque arrivée en attire d’autres jusqu’à l’équilibre haut.' : 'Le départ est inférieur à la masse critique : les premiers adhérents trouvent peu de monde, repartent, et le réseau se vide.') + ' Baisser le prix réduit le seuil à franchir. C’est pourquoi les plateformes offrent souvent l’accès à leurs premiers usagers, avant de le faire payer. Modèle illustratif.') + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe d'expérience (2.2.1.3) ---------- */
  G.experience = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Baisse du coût à chaque doublement de la production cumulée', min: 0, max: 35, step: 1, val: 20, f: function (x) { return fr(x, 0) + '\u00a0%'; } },
      { k: 'm', lab: 'Production cumulée du meneur, rapportée à celle du suiveur', min: 1, max: 8, step: 0.5, val: 3, f: function (x) { return '× ' + fr(x, 1); } }, { k: 'q', lab: 'Production cumulée du suiveur (milliers)', min: 1, max: 30, step: 1, val: 8, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var b = Math.log(1 - v.t / 100) / Math.LN2, c = function (q) { return 100 * Math.pow(q, b); }, qs = v.q, qm = v.q * v.m, X1 = Math.max(60, Math.ceil(qm / 20) * 20 + 10), cs = c(qs), cm = c(qm);
      var R = Repere(cad.hote, { x0: 1, x1: X1, y0: 0, y1: 105, H: p.H || 380, lx: 'production cumulée, en milliers', ly: 'coût unitaire, premier millier = 100', aria: 'Courbe d’expérience et écart de coût entre deux entreprises' });
      R.courbe(c, 1, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 300); R.segment(1, cs, qs, cs, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); R.segment(1, cm, qm, cm, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      R.point(qs, cs, C.s3, 6.5); R.etiquette(qs, cs, 'suiveur ' + fr(cs, 0), { dx: 9, dy: -8, col: C.s3, gras: true }); R.point(qm, cm, C.s2, 6.5); R.etiquette(qm, cm, 'meneur ' + fr(cm, 0), { dx: 9, dy: v.m < 1.3 ? 20 : -8, col: C.s2, gras: true });
      cad.cotes('<span><em>Avantage de coût du meneur</em> <b>' + fr(100 * (1 - cm / cs), 0) + '\u00a0%</b></span><span><em>Doublements de la production entre les deux</em> <b>' + fr(Math.log(v.m) / Math.LN2, 1) + '</b></span>'
        + '<span class="gc-regime">' + (v.t < 1 ? 'Sans apprentissage, la taille cumulée ne procure aucun avantage de coût.' : 'L’écart ne dépend que du rapport entre les productions cumulées : le suiveur baisse ses coûts lui aussi, mais il ne rattrape le meneur que s’il grandit plus vite que lui. L’effet s’épuise avec le temps, car il faut chaque fois doubler la production cumulée pour obtenir la même baisse. Il protège mal contre un changement de technique, qui remet tous les concurrents au départ.') + ' Valeurs illustratives.</span>');
      R.survol([{ nom: 'coût unitaire', f: c, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return fr(x, 0) + ' milliers'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- quantité économique de commande (2.3.1.3) ---------- */
  G.wilson = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'D', lab: 'Demande annuelle $D', min: 1000, max: 30000, step: 500, val: 12000, f: function (x) { return fr(x, 0); } }, { k: 'S', lab: 'Coût d’une commande $S', min: 5, max: 200, step: 5, val: 60, f: function (x) { return euro(x); } },
      { k: 'c', lab: 'Prix d’achat unitaire $c', min: 2, max: 100, step: 1, val: 10, f: function (x) { return euro(x); } }, { k: 'i', lab: 'Taux de possession annuel $i', min: 5, max: 40, step: 1, val: 18, f: function (x) { return fr(x, 0) + '\u00a0%'; } }, { k: 'Q', lab: 'Quantité commandée $Q', min: 50, max: 2500, step: 10, val: 1500, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var h = v.c * v.i / 100, A = function (q) { return v.D / q * v.S; }, B = function (q) { return q / 2 * h; }, T = function (q) { return A(q) + B(q); }, qs = Math.sqrt(2 * v.D * v.S / h), X1 = Math.max(2500, Math.min(6000, qs * 1.6)), hi = Math.min(T(qs) * 7, Math.max(T(v.Q) * 1.15, T(qs) * 2.2));
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: hi, H: p.H || 400, g: 60, lx: 'quantité commandée $Q', ly: 'coût annuel, en euros', aria: 'Coût de commande, coût de possession et coût total selon la quantité commandée' });
      R.courbe(A, 20, X1, { stroke: C.s2, 'stroke-width': 2 }, 400); R.courbe(B, 0, X1, { stroke: C.s3, 'stroke-width': 2 }, 2); R.courbe(T, 20, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 400);
      if (qs < X1) { R.guide(qs, T(qs), '', null); R.point(qs, T(qs), C.encre, 6); R.etiquette(qs, T(qs), '$Q^{*}$ = ' + fr(qs, 0), { dy: -12, anchor: 'middle', gras: true }); } R.point(v.Q, T(v.Q), C.s1, 6.5);
      cad.legende([{ nom: 'commandes', col: C.s2 }, { nom: 'possession du stock', col: C.s3 }, { nom: 'total', col: C.s1 }]);
      cad.cotes('<span><em>Coût annuel choisi</em> <b>' + euro(T(v.Q)) + '</b></span><span><em>Coût minimal</em> <b>' + euro(T(qs)) + '</b></span><span><em>Surcoût</em> <b>' + fr(100 * (T(v.Q) / T(qs) - 1), 0) + '\u00a0%</b></span><span><em>Commandes par an à l’optimum</em> <b>' + fr(v.D / qs, 1) + '</b></span>'
        + '<span class="gc-regime">Au minimum, les deux coûts sont égaux. La courbe est plate autour de ce point : commander ' + fr(v.Q / qs, 1) + ' fois la quantité optimale n’augmente le coût que de ' + fr(100 * (T(v.Q) / T(qs) - 1), 0) + ' %. Une erreur d’estimation a donc peu de conséquences. Quadrupler la demande ne fait que doubler la quantité optimale, ce qui explique une partie de l’avantage des grandes entreprises.</span>');
      R.survol([{ nom: 'commandes', f: A, col: C.s2, fv: euro }, { nom: 'possession', f: B, col: C.s3, fv: euro }, { nom: 'total', f: T, col: C.s1, fv: euro }], { fx: function (x) { return fr(x, 0) + ' unités'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le vendeur de journaux et le contrat de rachat (2.3.1.3) ---------- */
  G.vendeur = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'p', lab: 'Prix de vente', min: 60, max: 200, step: 5, val: 100, f: euro }, { k: 'c', lab: 'Coût d’achat', min: 20, max: 90, step: 5, val: 50, f: euro }, { k: 'b', lab: 'Reprise ou solde d’un invendu', min: 0, max: 45, step: 5, val: 10, f: euro },
      { k: 's', lab: 'Incertitude de la demande (écart-type)', min: 5, max: 60, step: 1, val: 30, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function inv(q) { var a = -5, b = 5, i; for (i = 0; i < 60; i++) { var m = (a + b) / 2; if (PhiN(m) < q) a = m; else b = m; } return (a + b) / 2; }
    function dessiner() {
      cad.vider();
      var b = Math.min(v.b, v.c - 5), pr = Math.max(v.p, v.c + 5), F = (pr - v.c) / (pr - b), z = inv(F), Q = 200 + z * v.s, d = function (x) { return phi((x - 200) / v.s) / v.s; }, hi = d(200) * 1.18, x0 = 0, x1 = 400;
      var R = Repere(cad.hote, { x0: x0, x1: x1, y0: 0, y1: hi, H: p.H || 370, yt: false, lx: 'demande', aria: 'Distribution de la demande et quantité à commander' });
      var zero = function () { return 0; }; R.aire(d, zero, x0, Q, C.s2, 0.25); R.aire(d, zero, Q, x1, C.s1, 0.35); R.courbe(d, x0, x1, { stroke: C.encre, 'stroke-width': 2.2 }, 300);
      R.segment(200, 0, 200, d(200), { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); R.segment(Q, 0, Q, hi, { stroke: C.s1, 'stroke-width': 2.4 }); R.etiquette(Q, hi * 0.97, 'commande ' + fr(Q, 0), { dx: z >= 0 ? 8 : -8, anchor: z >= 0 ? 'start' : 'end', col: C.s1, gras: true });
      cad.legende([{ nom: 'demande satisfaite', col: C.s2 }, { nom: 'rupture', col: C.s1 }]);
      cad.cotes('<span><em>Marge perdue par vente manquée</em> <b>' + euro(pr - v.c) + '</b></span><span><em>Perte par invendu</em> <b>' + euro(v.c - b) + '</b></span><span><em>Fractile critique</em> <b>' + fr(100 * F, 0) + '\u00a0%</b></span><span><em>Écart à la demande moyenne</em> <b>' + signe(Q - 200, 0) + '</b></span>'
        + '<span class="gc-regime">' + (Math.abs(F - 0.5) < 0.02 ? 'Les deux erreurs coûtent autant : il faut commander la demande moyenne.' : (F > 0.5 ? 'Manquer une vente coûte plus cher qu’un invendu : il faut commander plus que la demande moyenne, et accepter des restes.' : 'Un invendu coûte plus cher qu’une vente manquée : il faut commander moins que la demande moyenne, et accepter des ruptures.')) + ' Un fournisseur qui reprend les invendus à un meilleur prix incite le distributeur à commander davantage. L’incertitude éloigne la commande de la moyenne dans le sens que commandent les coûts. Demande moyenne de 200 unités, de loi normale.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- CUMP et PEPS lorsque les prix varient (2.3.1.2) ---------- */
  G.stocks = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'g', lab: 'Variation du prix d’achat à chaque livraison', min: -10, max: 15, step: 1, val: 6, f: function (x) { return signe(x, 0) + '\u00a0%'; } }, { k: 'q', lab: 'Unités vendues, sur 400 achetées', min: 50, max: 400, step: 10, val: 280, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = [0, 1, 2, 3].map(function (i) { return 10 * Math.pow(1 + v.g / 100, i); }), tot = P.reduce(function (a, b) { return a + 100 * b; }, 0), cump = tot / 400, r = v.q, cp = 0, i; for (i = 0; i < 4; i++) { var u = Math.min(100, r); cp += u * P[i]; r -= u; }
      var cc = cump * v.q, der = P[3], CA = 15 * v.q, L = [['PEPS', cp, tot - cp], ['CUMP', cc, tot - cc], ['Remplacement', der * v.q, null]], hi = Math.max(CA, tot, der * v.q) * 1.1;
      var R = Repere(cad.hote, { x0: 0, x1: 3, y0: 0, y1: hi, H: p.H || 370, g: 58, xt: false, ly: 'coût des ventes et stock final, en euros', aria: 'Coût des ventes et stock final selon la méthode de valorisation' });
      L.forEach(function (l, k) {
        var x = R.X(k + 0.22), w = R.X(0.56) - R.X(0); el('rect', { x: x, y: R.Y(l[1]), width: w, height: R.Y(0) - R.Y(l[1]), fill: C.s1, 'fill-opacity': k === 2 ? 0.35 : 0.85 }, R.svg);
        if (l[2] !== null && l[2] > 0.5) el('rect', { x: x, y: R.Y(l[1] + l[2]), width: w, height: R.Y(l[1]) - R.Y(l[1] + l[2]) - 2, fill: C.s2, 'fill-opacity': 0.55 }, R.svg);
        el('text', { x: x + w / 2, y: R.Y(l[1]) + 18, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600, fill: k === 2 ? C.encre : '#FFFFFF' }, R.svg).textContent = fr(l[1], 0); R.etiquette(k + 0.5, 0, l[0], { dy: 18, anchor: 'middle', gras: true, fond: false });
      });
      el('line', { x1: R.X(0), x2: R.X(3), y1: R.Y(CA), y2: R.Y(CA), stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, R.svg);
      cad.legende([{ nom: 'coût des ventes', col: C.s1 }, { nom: 'stock final', col: C.s2 }, { nom: 'chiffre d’affaires, ' + fr(CA, 0) + ' €', col: C.encre, tirets: true }]);
      cad.cotes('<span><em>Marge en PEPS</em> <b>' + euro(CA - cp) + '</b></span><span><em>Marge en CUMP</em> <b>' + euro(CA - cc) + '</b></span><span><em>Marge au coût de remplacement</em> <b>' + euro(CA - der * v.q) + '</b></span>'
        + '<span class="gc-regime">' + (Math.abs(v.g) < 0.5 ? 'À prix stables, les deux méthodes donnent le même résultat.' : (v.g > 0 ? 'Les prix montent : la méthode du premier entré, premier sorti impute aux ventes les achats les plus anciens, donc les moins chers. Elle affiche la marge et le stock final les plus élevés. Une partie de cette marge devra être dépensée pour reconstituer le stock au nouveau prix.' : 'Les prix baissent : la méthode du premier entré, premier sorti impute aux ventes les achats les plus anciens, donc les plus chers, et affiche la marge la plus faible.')) + ' Quatre livraisons de 100 unités, la première à 10 euros, revendues 15 euros.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- seuil de rentabilité et levier opérationnel (2.3.2.4) ---------- */
  G.seuil = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'f', lab: 'Charges fixes annuelles', min: 0, max: 600, step: 10, val: 300, f: function (x) { return fr(x, 0) + '\u00a0k€'; } }, { k: 'm', lab: 'Taux de marge sur coût variable', min: 10, max: 90, step: 1, val: 40, f: function (x) { return fr(x, 0) + '\u00a0%'; } },
      { k: 'c', lab: 'Chiffre d’affaires', min: 50, max: 1500, step: 10, val: 1000, f: function (x) { return fr(x, 0) + '\u00a0k€'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var m = v.m / 100, ch = function (x) { return v.f + (1 - m) * x; }, sr = v.f / m, r = m * v.c - v.f, R = Repere(cad.hote, { x0: 0, x1: 1500, y0: 0, y1: 1500, H: p.H || 400, g: 56, lx: 'chiffre d’affaires, en milliers d’euros', ly: 'milliers d’euros', aria: 'Chiffre d’affaires, charges et seuil de rentabilité' });
      if (sr < 1500) R.aire(function (x) { return x; }, ch, sr, 1500, C.s2, 0.14); R.aire(ch, function (x) { return x; }, 0, Math.min(1500, sr), C.s1, 0.12);
      R.segment(0, v.f, 1500, v.f, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.courbe(ch, 0, 1500, { stroke: C.s1, 'stroke-width': 2.6 }, 2); R.courbe(function (x) { return x; }, 0, 1500, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      if (sr < 1500) { R.guide(sr, sr, '', null); R.point(sr, sr, C.encre, 6); R.etiquette(sr, sr, 'seuil ' + fr(sr, 0), { dx: -10, dy: -8, anchor: 'end', gras: true }); }
      R.segment(v.c, ch(v.c), v.c, v.c, { stroke: r >= 0 ? C.s2 : C.s1, 'stroke-width': 5 });
      cad.legende([{ nom: 'chiffre d’affaires', col: C.s2 }, { nom: 'charges totales', col: C.s1 }, { nom: 'charges fixes', col: C.gris, tirets: true }]);
      var lev = Math.abs(r) > 0.5 ? m * v.c / r : null, jour = Math.round(360 * sr / v.c);
      cad.cotes('<span><em>Seuil de rentabilité</em> <b>' + fr(sr, 0) + '\u00a0k€</b></span><span><em>Résultat</em> <b>' + signe(r, 0) + '\u00a0k€</b></span>' + (r > 0.5 ? '<span><em>Point mort</em> <b>' + jour + '\u1d49\u00a0jour</b> sur 360</span><span><em>Marge de sécurité</em> <b>' + fr(100 * (v.c - sr) / v.c, 0) + '\u00a0%</b></span><span><em>Levier opérationnel</em> <b>' + fr(lev, 1) + '</b></span>' : '')
        + '<span class="gc-regime">' + (r > 0.5 ? 'Si les ventes augmentent de 1 %, le résultat augmente de ' + fr(lev, 1) + ' %, et il diminue d’autant si elles reculent. Une entreprise à charges fixes élevées gagne beaucoup au-dessus du seuil et perd vite au-dessous.' : 'Les ventes ne couvrent pas les charges fixes. Il faut vendre davantage, relever la marge unitaire ou réduire les charges fixes, par exemple en louant au lieu d’acheter.') + '</span>');
      R.survol([{ nom: 'charges', f: ch, col: C.s1, fv: function (y) { return fr(y, 0) + ' k€'; } }, { nom: 'résultat', f: function (x) { return m * x - v.f; }, col: C.encre, fv: function (y) { return signe(y, 0) + ' k€'; } }], { fx: function (x) { return 'ventes ' + fr(x, 0) + ' k€'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- effet de levier financier (2.3.2.3) ---------- */
  G.levier = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'e', lab: 'Rentabilité économique (ROCE)', min: -4, max: 16, step: 0.5, val: 8, f: function (x) { return fr(x, 1) + '\u00a0%'; } }, { k: 'i', lab: 'Coût de la dette $i$', min: 1, max: 10, step: 0.5, val: 4, f: function (x) { return fr(x, 1) + '\u00a0%'; } },
      { k: 'l', lab: 'Levier (dette / capitaux propres)', min: 0, max: 3, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (e) { return function (l) { return e + (e - v.i) * l; }; }, a = f(v.e), hi = Math.max(20, Math.ceil(a(3) / 5) * 5 + 2), lo = Math.min(-10, Math.floor(Math.min(a(3), f(v.e - 4)(3)) / 5) * 5);
      var R = Repere(cad.hote, { x0: 0, x1: 3, y0: lo, y1: hi, H: p.H || 380, lx: 'dette / capitaux propres', ly: 'rentabilité financière (ROE), en %', aria: 'Rentabilité financière selon l’endettement' });
      R.courbe(f(v.e - 4), 0, 3, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 200); R.courbe(f(v.e + 4), 0, 3, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 200); R.courbe(a, 0, 3, { stroke: C.s2, 'stroke-width': 2.8 }, 200); R.point(v.l, a(v.l), C.s2, 7);
      cad.legende([{ nom: 'rentabilité prévue', col: C.s2 }, { nom: 'bonne année (+4 points)', col: C.s3, tirets: true }, { nom: 'mauvaise année (−4 points)', col: C.s1, tirets: true }]);
      var bon = f(v.e + 4)(v.l), mau = f(v.e - 4)(v.l), d = v.e - v.i;
      cad.cotes('<span><em>Rentabilité financière</em> <b>' + fr(a(v.l), 1) + '\u00a0%</b>, contre ' + fr(a(0), 1) + '\u00a0% sans dette</span><span><em>Selon l’année</em> de ' + fr(mau, 1) + ' à ' + fr(bon, 1) + '\u00a0%</span>'
        + '<span class="gc-regime">' + (Math.abs(d) < 0.05 ? 'La rentabilité économique égale le coût de la dette : s’endetter ne change pas la rentabilité moyenne des actionnaires, mais accroît sa variabilité.' : (d > 0 ? 'L’activité rapporte plus que la dette ne coûte : l’écart revient aux actionnaires, et la dette élève leur rentabilité.' : 'L’activité rapporte moins que la dette ne coûte : c’est l’effet de massue, chaque euro emprunté réduit la rentabilité des actionnaires.')) + ' L’éventail entre la bonne et la mauvaise année s’ouvre avec l’endettement : le gain moyen se paie d’un risque plus élevé. En réalité, le coût de la dette augmente aussi avec l’endettement.</span>');
      R.survol([{ nom: 'prévue', f: a, col: C.s2, fv: function (y) { return fr(y, 1) + ' %'; } }, { nom: 'bonne année', f: f(v.e + 4), col: C.s3, fv: function (y) { return fr(y, 1) + ' %'; } }, { nom: 'mauvaise année', f: f(v.e - 4), col: C.s1, fv: function (y) { return fr(y, 1) + ' %'; } }], { fx: function (x) { return 'levier ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- besoin en fonds de roulement (2.3.2.3) ---------- */
  G.bfr = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'c', lab: 'Chiffre d’affaires annuel', min: 100, max: 5000, step: 100, val: 1200, f: function (x) { return fr(x, 0) + '\u00a0k€'; } }, { k: 's', lab: 'Durée de stockage', min: 0, max: 120, step: 1, val: 45, f: function (x) { return fr(x, 0) + ' jours'; } },
      { k: 'k', lab: 'Délai accordé aux clients', min: 0, max: 90, step: 1, val: 50, f: function (x) { return fr(x, 0) + ' jours'; } }, { k: 'f', lab: 'Délai obtenu des fournisseurs', min: 0, max: 90, step: 1, val: 40, f: function (x) { return fr(x, 0) + ' jours'; } }, { k: 'a', lab: 'Achats, en part du chiffre d’affaires', min: 10, max: 90, step: 1, val: 60, f: function (x) { return fr(x, 0) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = Math.max(220, v.s + v.k + 10), R = Repere(cad.hote, { x0: 0, x1: T, y0: 0, y1: 4.4, H: p.H || 310, yt: false, g: 8, lx: 'jours depuis la livraison du fournisseur', aria: 'Cycle d’exploitation : stockage, crédit client et crédit fournisseur' });
      function barre(a, b, y, col, t) { if (b - a < 0.01) return; el('rect', { x: R.X(a), y: R.Y(y + 0.62), width: R.X(b) - R.X(a), height: R.Y(y) - R.Y(y + 0.62), rx: 3, fill: col, 'fill-opacity': 0.8 }, R.svg); R.etiquette((a + b) / 2, y + 0.7, t, { dy: -3, anchor: 'middle', taille: 12.5, col: col, gras: true }); }
      barre(0, v.s, 2.7, C.s3, 'stock ' + v.s + ' j'); barre(v.s, v.s + v.k, 2.7, C.s2, 'crédit client ' + v.k + ' j'); barre(0, v.f, 1.5, C.gris, 'crédit fournisseur ' + v.f + ' j');
      var cy = v.s + v.k - v.f; if (cy > 0) barre(v.f, v.s + v.k, 0.3, C.s1, 'à financer ' + cy + ' j'); else if (cy < 0) barre(v.s + v.k, v.f, 0.3, '#0F8C78', 'trésorerie d’avance ' + (-cy) + ' j');
      var a = v.a / 100, st = v.c * a * v.s / 360, cl = v.c * v.k / 360, fo = v.c * a * v.f / 360, b = st + cl - fo;
      cad.cotes('<span><em>Stocks</em> <b>' + fr(st, 0) + '\u00a0k€</b></span><span><em>Créances clients</em> <b>' + fr(cl, 0) + '\u00a0k€</b></span><span><em>Dettes fournisseurs</em> <b>' + fr(fo, 0) + '\u00a0k€</b></span><span><em>Besoin en fonds de roulement</em> <b>' + signe(b, 0) + '\u00a0k€</b>, soit ' + fr(360 * b / v.c, 0) + ' jours de ventes</span>'
        + '<span class="gc-regime">' + (b < 0 ? 'Le besoin est négatif : l’entreprise encaisse avant de payer ses fournisseurs, comme un supermarché. La croissance lui apporte de la trésorerie, mais un recul des ventes la lui retire.' : 'L’entreprise paie avant d’encaisser et doit financer l’écart. Le besoin augmente avec les ventes : une croissance de 20 % demanderait ' + fr(0.2 * b, 0) + ' milliers d’euros de plus, ce qui explique que des entreprises rentables puissent manquer de trésorerie.') + ' Calcul hors taxes, stocks et dettes évalués au coût d’achat.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- la matrice BCG (2.2.1.1) ---------- */
  G.bcg = function (zone, p) {
    var cad = Cadre(zone), A = [['Alpha', 0.4, 14, 30], ['Bêta', 2.5, 12, 45], ['Gamma', 3.2, 2, 60], ['Delta', 0.5, 1, 25]];
    var v = cad.curseurs([
      { k: 'c', lab: 'Croissance du marché d’Alpha', min: -2, max: 20, step: 0.5, val: 14, f: function (x) { return fr(x, 1) + '\u00a0%'; } }, { k: 'r', lab: 'Part de marché d’Alpha rapportée à celle du premier concurrent', min: 0.1, max: 5, step: 0.1, val: 0.4, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var lx = function (r) { return -Math.log(r) / Math.LN10; }, R = Repere(cad.hote, { x0: -0.75, x1: 1, y0: -3, y1: 21, H: p.H || 420, xt: [lx(3), 0, lx(0.3), 1], fx: function (t) { return fr(Math.pow(10, -t), 1); }, lx: 'part de marché relative, de la plus forte à la plus faible', ly: 'croissance du marché, en %', aria: 'Matrice BCG de quatre activités' });
      R.segment(0, -3, 0, 21, { stroke: C.encre, 'stroke-width': 1.4 }); R.segment(-0.75, 10, 1, 10, { stroke: C.encre, 'stroke-width': 1.4 });
      [[0.97, 20, 'Dilemmes', 'end'], [-0.72, 20, 'Vedettes', 'start'], [-0.72, -2.4, 'Vaches à lait', 'start'], [0.97, -2.4, 'Poids morts', 'end']].forEach(function (q) { R.etiquette(q[0], q[1], q[2], { anchor: q[3], col: C.gris, gras: true, fond: false }); });
      A[0][1] = v.r; A[0][2] = v.c;
      var nat = function (a) { return a[2] >= 10 ? (a[1] >= 1 ? 'vedette' : 'dilemme') : (a[1] >= 1 ? 'vache à lait' : 'poids mort'); };
      A.forEach(function (a, i) { el('circle', { cx: R.X(lx(a[1])), cy: R.Y(a[2]), r: Math.sqrt(a[3]) * 3.6, fill: i ? C.s2 : C.s1, 'fill-opacity': i ? 0.3 : 0.5, stroke: i ? C.s2 : C.s1, 'stroke-width': 1.6 }, R.svg); R.etiquette(lx(a[1]), a[2], a[0], { dy: 4, anchor: 'middle', gras: true, fond: false }); });
      var n = nat(A[0]), T = { vedette: 'Alpha gagne des parts dans un marché qui croît vite : il finance à peu près ses investissements et deviendra une vache à lait si le marché ralentit.', dilemme: 'Alpha est distancé dans un marché en croissance : il faut investir beaucoup pour rejoindre le premier, ou se retirer. C’est l’activité qui consomme le plus de trésorerie.', 'vache à lait': 'Alpha domine un marché mûr : il rapporte plus qu’il ne demande et finance les autres activités.', 'poids mort': 'Alpha est distancé dans un marché qui ne croît plus : il n’y a guère à attendre d’un investissement, sauf une niche rentable.' };
      cad.cotes('<span><em>Position d’Alpha</em> <b>' + n + '</b></span><span><em>Équilibre du portefeuille</em> ' + (function (n1, n2) { return n1 + (n1 > 1 ? ' activités financent' : ' activité finance') + ' les autres, ' + n2 + (n2 > 1 ? ' demandent' : ' demande') + ' un financement'; })(A.filter(function (a) { return nat(a) === 'vache à lait'; }).length, A.filter(function (a) { return nat(a) === 'dilemme'; }).length) + '</span><span class="gc-regime">' + T[n] + ' La matrice suppose que la part de marché réduit les coûts, par l’effet d’expérience, et que chaque activité est indépendante des autres. Une activité secondaire peut pourtant être nécessaire à la vente d’une autre. L’aire des disques représente le chiffre d’affaires ; données illustratives.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- valeur d'un outil de recrutement (2.4.1.1) ---------- */
  G.recrutement = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Validité ρ de la méthode', min: 0, max: 0.7, step: 0.01, val: 0.35, f: function (x) { return fr(x, 2); } }, { k: 's', lab: 'Part des candidats retenus', min: 5, max: 95, step: 5, val: 20, f: function (x) { return fr(x, 0) + '\u00a0%'; } },
      { k: 'c', lab: 'Coût par candidat examiné', min: 0, max: 1500, step: 50, val: 300, f: euro }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(41), a = -4, b = 4, i, q = 1 - v.s / 100; for (i = 0; i < 60; i++) { var m = (a + b) / 2; if (PhiN(m) < q) a = m; else b = m; }
      var z = (a + b) / 2, lam = phi(z) / (v.s / 100), R = Repere(cad.hote, { x0: -3.2, x1: 3.2, y0: -3.2, y1: 3.2, H: p.H || 420, xt: false, yt: false, lx: 'note obtenue à la sélection', ly: 'performance future', aria: 'Note de sélection et performance de deux cent cinquante candidats simulés' });
      el('rect', { x: R.X(z), y: R.Y(3.2), width: R.X(3.2) - R.X(z), height: R.Y(-3.2) - R.Y(3.2), fill: C.s2, 'fill-opacity': 0.08 }, R.svg); var ns = 0, sp = 0, bad = 0;
      for (i = 0; i < 250; i++) { var x = h.n(), y = v.r * x + Math.sqrt(1 - v.r * v.r) * h.n(), on = x >= z; if (on) { ns++; sp += y; if (y < 0) bad++; } if (Math.abs(x) < 3.2 && Math.abs(y) < 3.2) R.point(x, y, on ? C.s2 : C.pale, 3.3); }
      R.segment(z, -3.2, z, 3.2, { stroke: C.s2, 'stroke-width': 1.8 }); R.segment(-3.2, 0, 3.2, 0, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }); R.segment(z, v.r * lam, 3.2, v.r * lam, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: 'candidats retenus', col: C.s2 }, { nom: 'candidats écartés', col: C.pale }, { nom: 'performance moyenne des retenus', col: C.s1 }]);
      var SD = 24000, gain = v.r * lam * SD, net = gain - v.c / (v.s / 100);
      cad.cotes('<span><em>Performance moyenne des retenus</em> <b>' + signe(v.r * lam, 2) + '</b> écart-type</span><span><em>Gain annuel par recruté</em> <b>' + euro(gain) + '</b></span><span><em>Coût de la sélection par recruté</em> <b>' + euro(v.c / (v.s / 100)) + '</b></span><span><em>Gain net la première année</em> <b>' + signe(net, 0) + '\u00a0€</b></span>'
        + '<span class="gc-regime">' + (v.r < 0.05 ? 'La note ne prédit rien : choisir revient à tirer au sort, et la dépense est perdue.' : 'Le gain dépend de trois facteurs multipliés entre eux : la validité, la sélectivité et la valeur d’un bon recrutement. Une méthode précise ne sert à rien s’il faut embaucher presque tous les candidats, ni une forte sélectivité si la méthode est mauvaise.') + ' Même avec une bonne méthode, une partie des retenus décevra. Un écart-type de performance est évalué ici à 24 000 euros par an, soit 40 % d’un salaire de 60 000 euros ; candidats simulés.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- point de commande et stock de sécurité (2.3.1.3) ---------- */
  G.securite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Probabilité visée de ne pas être en rupture', min: 50, max: 99.5, step: 0.5, val: 95, f: function (x) { return fr(x, 1) + '\u00a0%'; } }, { k: 's', lab: 'Écart-type de la demande quotidienne', min: 0, max: 80, step: 5, val: 40, f: function (x) { return fr(x, 0); } },
      { k: 'L', lab: 'Délai de livraison', min: 2, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0) + ' jours'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var a = -5, b = 5, i; for (i = 0; i < 60; i++) { var m = (a + b) / 2; if (PhiN(m) < v.a / 100) a = m; else b = m; }
      var z = (a + b) / 2, SS = z * v.s * Math.sqrt(v.L), Rc = 100 * v.L + SS, Q = 2500, h = hasard(17), T = 200, st = Rc + 900, P = [], cmd = [], rup = 0, cyc = 0, bas = 0, enRup = false, manque = 0;
      for (i = 0; i <= T; i++) {
        P.push([i, st]); if (i === T) break;
        st -= Math.max(0, 100 + v.s * h.n()); if (st < 0) { manque -= st; st = 0; enRup = true; } bas = Math.min(bas, st);
        cmd = cmd.filter(function (c) { if (c <= i + 1) { cyc++; if (enRup) rup++; enRup = false; P.push([i + 1, st]); st += Q; return false; } return true; });
        if (st + Q * cmd.length <= Rc) cmd.push(i + 1 + v.L);
      }
      var hi = Math.ceil((Math.max.apply(null, P.map(function (q) { return q[1]; })) + 200) / 500) * 500, R = Repere(cad.hote, { x0: 0, x1: T, y0: 0, y1: hi, H: p.H || 380, g: 56, lx: 'jours', ly: 'stock, en unités', aria: 'Évolution simulée du stock avec un point de commande' });
      if (SS > 0) R.aire(function () { return SS; }, function () { return 0; }, 0, T, C.s3, 0.2);
      R.segment(0, Rc, T, Rc, { stroke: C.s1, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.etiquette(T - 2, Rc, 'point de commande ' + fr(Rc, 0), { dy: -7, anchor: 'end', col: C.s1, gras: true }); R.chemin(P, { stroke: C.s2, 'stroke-width': 2.2 });
      cad.legende([{ nom: 'stock', col: C.s2 }, { nom: 'stock de sécurité', col: C.s3 }, { nom: 'point de commande', col: C.s1, tirets: true }]);
      cad.cotes('<span><em>Stock de sécurité</em> <b>' + fr(SS, 0) + '</b> unités, soit ' + fr(SS / 100, 1) + ' jours de ventes</span><span><em>Point de commande</em> <b>' + fr(Rc, 0) + '</b></span><span><em>Livraisons précédées d’une rupture</em> <b>' + rup + '</b> sur ' + cyc + '</span>'
        + '<span class="gc-regime">' + (v.s < 1 ? 'La demande est certaine : il suffit de commander lorsque le stock couvre exactement le délai de livraison.' : 'Le stock de sécurité augmente avec la racine carrée du délai : il faut quatre fois plus de délai pour le doubler. Les derniers points de service sont les plus coûteux, puisque passer de 95 à 99,5 % demande un stock de sécurité supérieur de plus de moitié.') + ' Simulation de 200 jours : 100 unités vendues par jour en moyenne, commandes de 2 500 unités.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 3, lot 2 (22 décembre 2026) ====================== */
  var VERT3 = '#0F8C78';

  /* ---------- courbes d'indifférence et substitution (3.1.2.1) ---------- */
  G.indifference = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Élasticité de substitution $σ$', min: 0.1, max: 6, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }, { k: 'a', lab: 'Poids du bien $x$ dans les goûts', min: 0.2, max: 0.8, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 'x', lab: 'Quantité de $x$', min: 1.5, max: 10, step: 0.1, val: 4, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var r = Math.abs(v.s - 1) < 0.02 ? 0 : 1 - 1 / v.s, a = v.a;
      var U = function (x, y) { return r === 0 ? Math.pow(x, a) * Math.pow(y, 1 - a) : Math.pow(a * Math.pow(x, r) + (1 - a) * Math.pow(y, r), 1 / r); };
      var Yc = function (u) { return function (x) { if (r === 0) return Math.pow(u / Math.pow(x, a), 1 / (1 - a)); var t = (Math.pow(u, r) - a * Math.pow(x, r)) / (1 - a); return t <= 0 ? (r > 0 ? 0 : null) : Math.pow(t, 1 / r); }; };
      var yv = Yc(5)(v.x), R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: yv && yv > 11 ? Math.min(45, 1.12 * yv) : 12, H: p.H || 420, lx: 'quantité de $x$', ly: 'quantité de $y$', aria: 'Courbes d’indifférence et taux marginal de substitution' });
      [3, 7, 9].forEach(function (u) { R.courbe(Yc(u), 0.05, 12, { stroke: C.pale, 'stroke-width': 1.4 }, 600); }); R.courbe(Yc(5), 0.05, 12, { stroke: C.s2, 'stroke-width': 2.8 }, 800);
      var y = Yc(5)(v.x), ok = y !== null && y > 0.02, T = ok ? a / (1 - a) * Math.pow(y / v.x, 1 - r) : 0;
      if (ok) { R.segment(v.x - 3, y + 3 * T, v.x + 3, y - 3 * T, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.guide(v.x, y, '', ''); R.point(v.x, y, C.s1, 6.5); }
      cad.legende([{ nom: 'courbe choisie', col: C.s2 }, { nom: 'autres niveaux d’utilité', col: C.pale }, { nom: 'tangente, pente −TMS', col: C.s1, tirets: true }]);
      cad.cotes((ok ? '<span><em>Quantité de</em> $y$ <b>' + fr(y, 2) + '</b></span><span><em>Taux marginal de substitution</em> <b>' + (T > 99 ? 'supérieur à 99' : fr(T, 2)) + '</b></span>' : '').replace(/\$y\$/g, '<i>y</i>')
        + '<span class="gc-regime">' + (v.s < 0.3 ? 'Les deux biens sont presque complémentaires, comme une paire de chaussures : une unité de plus d’un seul bien n’apporte rien, et la courbe forme un angle.' : (v.s > 4 ? 'Les deux biens sont presque substituables, comme deux marques d’eau : le consommateur les échange à un taux presque constant, et la courbe ressemble à une droite.' : 'Le consommateur accepte de céder ' + (ok ? fr(T, 2) : '') + ' unité de <i>y</i> contre une unité de <i>x</i>. Ce taux diminue quand il possède davantage de <i>x</i>, ce qui donne à la courbe sa forme bombée vers l’origine.')) + ' Changer l’échelle de l’utilité ne modifierait ni les courbes ni ce taux.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- loi des rendements décroissants (3.1.3.1) ---------- */
  G.productivite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'K', lab: 'Capital installé', min: 1, max: 9, step: 0.5, val: 4, f: function (x) { return fr(x, 1); } }, { k: 'b', lab: 'Exposant du travail $β$', min: 0.3, max: 0.9, step: 0.05, val: 0.7, f: function (x) { return fr(x, 2); } },
      { k: 'w', lab: 'Salaire réel (en unités produites)', min: 2, max: 12, step: 0.5, val: 6, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var A = 10, F = function (L) { return A * Math.pow(v.K, 1 - v.b) * Math.pow(L, v.b); }, m = function (L) { return v.b * F(L) / L; }, M = function (L) { return F(L) / L; }, L = Math.pow(v.b * A / v.w, 1 / (1 - v.b)) * v.K, X1 = 20;
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: Math.max(24, L <= X1 ? 1.15 * M(L) : 0), H: p.H || 390, lx: 'nombre de salariés', ly: 'unités produites par salarié', aria: 'Productivité moyenne et marginale du travail' });
      R.courbe(M, 0.05, X1, { stroke: C.s2, 'stroke-width': 2.2 }, 500); R.courbe(m, 0.05, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 500); R.segment(0, v.w, X1, v.w, { stroke: C.encre, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' });
      if (L <= X1) { R.guide(L, M(L), '', null); R.point(L, v.w, C.s1, 6.5); R.point(L, M(L), C.s2, 5); R.etiquette(L, v.w, 'embauche ' + fr(L, 1), { dx: 10, dy: -10, gras: true, col: C.s1 }); }
      cad.legende([{ nom: 'productivité moyenne', col: C.s2 }, { nom: 'productivité marginale', col: C.s1 }, { nom: 'salaire réel', col: C.encre, tirets: true }]);
      cad.cotes('<span><em>Emploi qui maximise le profit</em> <b>' + fr(L, 1) + '</b></span><span><em>Production</em> <b>' + fr(F(L), 0) + '</b></span><span><em>Part des salaires</em> <b>' + fr(100 * v.b, 0) + '\u00a0%</b></span>'
        + '<span class="gc-regime">Chaque salarié supplémentaire produit moins que le précédent, parce qu’il partage les mêmes machines. L’entreprise embauche tant que la personne suivante rapporte plus qu’elle ne coûte. Un capital plus abondant relève les deux courbes et l’emploi. Une hausse du salaire ramène l’entreprise vers la gauche, où chaque salarié est plus productif. Fonction de Cobb-Douglas à rendements d’échelle constants.</span>');
      R.survol([{ nom: 'moyenne', f: M, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'marginale', f: m, col: C.s1, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return fr(x, 1) + ' salariés'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- prix plafond et mode de rationnement (3.2.1.3) ---------- */
  G.plafond = function (zone, p) {
    var cad = Cadre(zone), mode = 'hasard';
    var v = cad.curseurs([
      { k: 'p', lab: 'Prix plafond', min: 10, max: 60, step: 1, val: 38, f: function (x) { return euro(x); } }, { k: 'e', lab: 'Sensibilité de l’offre au prix', min: 0.1, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    cad.choix('Attribution des quantités disponibles', [['hasard', 'Au hasard entre les demandeurs'], ['valeur', 'À ceux qui les valorisent le plus']], mode, function (x) { mode = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var b = v.e, S = function (q) { return 50 + (q - 50) / b; }, pp = Math.min(v.p, 50), Q = Math.max(0, 50 + b * (pp - 50)), D = 100 - pp, act = v.p < 50, sec = act ? 0.5 * (50 - Q) * ((100 - Q) - pp) : 0, mal = act && mode === 'hasard' ? 0.5 * Q * (D - Q) : 0;
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 420, lx: 'quantité', ly: 'prix', aria: 'Marché avec prix plafond' });
      var dem = function (q) { return 100 - q; };
      if (act) { R.aire(dem, S, Q, 50, C.s1, 0.28); if (mal) R.aire(dem, function (q) { return pp + (100 - pp) * (1 - q / Math.max(Q, 0.01)); }, 0, Q, C.s3, 0.35); }
      R.courbe(dem, 0, 100, { stroke: C.s2, 'stroke-width': 2.6 }, 2); R.courbe(function (q) { var s = S(q); return s < 0 ? null : s; }, 0, 100, { stroke: C.s1, 'stroke-width': 2.6 }, 400); R.segment(0, v.p, 100, v.p, { stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' });
      R.point(50, 50, C.encre, 5); if (act) { R.point(Q, pp, C.s1, 6); R.point(D, pp, C.s2, 6); R.segment(Q, pp, D, pp, { stroke: C.encre, 'stroke-width': 4 }); R.etiquette((Q + D) / 2, pp, 'pénurie ' + fr(D - Q, 0), { dy: 20, anchor: 'middle', gras: true }); }
      cad.legende([{ nom: 'demande', col: C.s2 }, { nom: 'offre', col: C.s1 }].concat(act ? [{ nom: 'prix plafond', col: C.encre, tirets: true }] : []).concat(mal ? [{ nom: 'perte de mauvaise attribution', col: C.s3 }] : []));
      cad.cotes(act ? '<span><em>Quantité échangée</em> <b>' + fr(Q, 0) + '</b> au lieu de 50</span><span><em>Échanges disparus</em> <b>' + fr(sec, 0) + '</b></span><span><em>Mauvaise attribution</em> <b>' + fr(mal, 0) + '</b></span><span class="gc-regime">' + (mal > sec ? 'La mauvaise attribution coûte plus que la baisse des échanges : des biens vont à des personnes qui y tiennent peu, pendant que d’autres, prêtes à payer davantage, n’en trouvent pas. Près du prix d’équilibre, cet effet domine toujours.' : (mode === 'hasard' ? 'La baisse des échanges coûte désormais plus que la mauvaise attribution.' : 'Si les biens allaient toujours à ceux qui y tiennent le plus, la perte se limiterait aux échanges disparus. En pratique, l’attente, les relations ou le hasard décident.')) + ' Plus l’offre est sensible au prix, plus la pénurie est grande : un plafonnement des loyers pèse surtout à long terme, quand les propriétaires cessent de construire ou de louer.</span>'
        : '<span class="gc-regime">Le plafond est supérieur au prix d’équilibre, 50 euros : il n’a aucun effet.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- l'ordre de mérite des centrales (3.2.3.1) ---------- */
  G.merite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'D', lab: 'Demande', min: 30, max: 95, step: 1, val: 62, f: function (x) { return fr(x, 0) + '\u00a0GW'; } }, { k: 'g', lab: 'Prix du gaz', min: 10, max: 150, step: 5, val: 30, f: function (x) { return fr(x, 0) + '\u00a0€/MWh'; } },
      { k: 'v', lab: 'Production du vent et du soleil', min: 0, max: 35, step: 1, val: 12, f: function (x) { return fr(x, 0) + '\u00a0GW'; } }, { k: 'n', lab: 'Nucléaire disponible', min: 25, max: 60, step: 1, val: 42, f: function (x) { return fr(x, 0) + '\u00a0GW'; } }, { k: 'c', lab: 'Prix du carbone', min: 0, max: 200, step: 5, val: 75, f: function (x) { return fr(x, 0) + '\u00a0€/t'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = [['vent et soleil', v.v, 2, VERT3], ['hydraulique au fil de l’eau', 6, 5, '#5AA9C9'], ['nucléaire', v.n, 12, C.s2], ['gaz', 13, v.g / 0.55 + 0.37 * v.c, C.s3], ['charbon', 2, 45 + 0.9 * v.c, '#6B5B4B'], ['fioul et pointe', 12, 190 + 0.7 * v.c, C.s1]].filter(function (c) { return c[1] > 0; }).sort(function (a, b) { return a[2] - b[2]; });
      var tot = P.reduce(function (a, c) { return a + c[1]; }, 0), q = 0, marg = null, rente = 0, X1 = Math.max(105, Math.ceil((tot + 2) / 5) * 5); P.forEach(function (c) { if (marg === null && q + c[1] >= v.D) marg = c; q += c[1]; });
      var prix = marg ? marg[2] : null, hi = Math.max(260, (prix || 0) * 1.2, P[P.length - 1][2] * 1.1), R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: hi, H: p.H || 400, g: 54, lx: 'puissance appelée, en GW', ly: 'coût marginal, en €/MWh', aria: 'Centrales classées par coût marginal croissant' });
      q = 0; P.forEach(function (c) { var u = Math.max(0, Math.min(c[1], v.D - q)); el('rect', { x: R.X(q), y: R.Y(c[2]), width: Math.max(0, R.X(q + c[1]) - R.X(q) - 1), height: Math.max(2, R.Y(0) - R.Y(c[2])), fill: c[3], 'fill-opacity': 0.75 }, R.svg); if (marg) rente += u * (prix - c[2]); q += c[1]; });
      R.segment(v.D, 0, v.D, hi, { stroke: C.encre, 'stroke-width': 2.4 }); if (marg) { R.segment(0, prix, v.D, prix, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.point(v.D, prix, C.encre, 6); R.etiquette(v.D, prix, 'prix ' + fr(prix, 0) + ' €/MWh', { dx: -9, dy: -10, anchor: 'end', gras: true }); }
      cad.legende(P.map(function (c) { return { nom: c[0], col: c[3] }; }));
      cad.cotes(marg ? '<span><em>Centrale marginale</em> <b>' + marg[0] + '</b></span><span><em>Prix de gros</em> <b>' + fr(prix, 0) + '\u00a0€/MWh</b></span><span><em>Rente des autres centrales</em> <b>' + uni(rente / 1000, 2, 'million', 'd’euros') + '</b> par heure</span><span class="gc-regime">' + (marg[0] === 'gaz' ? 'La dernière centrale appelée fonctionne au gaz : elle fixe le prix de toute l’électricité, y compris de celle que produisent le nucléaire ou le vent. C’est ce qui s’est passé en 2022, quand le prix du gaz a flambé alors qu’une partie des réacteurs français était à l’arrêt.' : (marg[0] === 'fioul et pointe' ? 'La demande mobilise les moyens de pointe, les plus chers : c’est pendant ces quelques heures que ces centrales doivent couvrir leurs coûts fixes.' : (prix < 15 ? 'La demande est couverte par des centrales à coût marginal presque nul : le prix s’effondre, et personne ne couvre ses coûts fixes sur ces heures.' : 'La centrale marginale fixe le prix payé à toutes les autres.'))) + ' Le parc et les coûts sont des ordres de grandeur illustratifs.</span>'
        : '<span class="gc-regime">Les ' + fr(tot, 0) + ' GW disponibles ne suffisent pas : sans importations ni effacement de consommateurs, il faut délester une partie du réseau.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- tarification d'une plateforme biface (3.2.3.3) ---------- */
  G.biface = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Valeur d’un annonceur pour un usager $α_{1}$', min: -0.4, max: 0.9, step: 0.05, val: 0, f: function (x) { return fr(x, 2); } }, { k: 'b', lab: 'Valeur d’un usager pour un annonceur $α_{2}$', min: 0, max: 1, step: 0.05, val: 0.8, f: function (x) { return fr(x, 2); } },
      { k: 'c', lab: 'Coût d’un usager', min: 0, max: 20, step: 1, val: 5, f: function (x) { return euro(x); } }
    ], dessiner);
    var a1 = 40, a2 = 60;
    function eq(al, be) { var s = al + be, A1 = a1 - v.c, A2 = a2 - v.c, N1 = (2 * A1 + s * A2) / (4 - s * s), N2 = (2 * A2 + s * A1) / (4 - s * s); return { N1: N1, N2: N2, p1: a1 + al * N2 - N1, p2: a2 + be * N1 - N2 }; }
    function dessiner() {
      cad.vider();
      var E = eq(v.a, v.b), E0 = eq(0, 0), pr = (E.p1 - v.c) * E.N1 + (E.p2 - v.c) * E.N2, f1 = function (b) { return eq(v.a, b).p1; }, f2 = function (b) { return eq(v.a, b).p2; }, lo = Math.min(-20, Math.floor(f1(1) / 10) * 10);
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: lo, y1: 90, H: p.H || 390, lx: 'valeur d’un usager pour un annonceur $α_{2}$', ly: 'prix choisis par la plateforme, en euros', aria: 'Prix demandés aux deux faces d’une plateforme' });
      if (lo < 0) R.aire(function () { return 0; }, function () { return lo; }, 0, 1, C.s1, 0.07); R.segment(0, v.c, 1, v.c, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }); R.courbe(f1, 0, 1, { stroke: C.s1, 'stroke-width': 2.8 }); R.courbe(f2, 0, 1, { stroke: C.s2, 'stroke-width': 2.8 }); R.point(v.b, E.p1, C.s1, 6.5); R.point(v.b, E.p2, C.s2, 6.5);
      cad.legende([{ nom: 'prix pour les usagers', col: C.s1 }, { nom: 'prix pour les annonceurs', col: C.s2 }, { nom: 'coût par adhérent', col: C.gris, tirets: true }]);
      cad.cotes('<span><em>Usagers</em> <b>' + fr(E.N1, 0) + '</b> à <b>' + euro(E.p1, 1) + '</b></span><span><em>Annonceurs</em> <b>' + fr(E.N2, 0) + '</b> à <b>' + euro(E.p2, 1) + '</b></span><span><em>Profit</em> <b>' + fr(pr, 0) + '</b></span>'
        + '<span class="gc-regime">' + (E.p1 < 0 ? 'La plateforme a intérêt à payer les usagers pour qu’ils viennent. Comme un prix négatif est difficile à verser, elle offre l’accès et y ajoute des services gratuits.' : (E.p1 < v.c ? 'Les usagers paient moins que ce qu’ils coûtent : leur présence se revend aux annonceurs. Ce prix inférieur au coût n’a rien d’une prédation.' : 'L’externalité est trop faible pour subventionner une face : chacune paie plus que son coût.')) + ' Sans effet croisé, les usagers paieraient ' + euro(E0.p1, 1) + '. ' + (v.a < 0 ? 'Ici, la publicité gêne les usagers : il faut encore baisser leur prix pour les garder.' : '') + ' Adhésions linéaires, valeurs illustratives.</span>');
      R.survol([{ nom: 'usagers', f: f1, col: C.s1, fv: function (y) { return euro(y, 1); } }, { nom: 'annonceurs', f: f2, col: C.s2, fv: function (y) { return euro(y, 1); } }], { fx: function (x) { return 'valeur ' + fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- condition de Samuelson et contributions volontaires (3.3.1.2) ---------- */
  G.bienpublic = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Nombre de consommateurs $n$', min: 2, max: 8, step: 1, val: 4, f: function (x) { return fr(x, 0); } }, { k: 'a', lab: 'Intensité du besoin $a$', min: 5, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0); } },
      { k: 'c', lab: 'Coût marginal du bien public', min: 0.5, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var ind = function (G_) { return v.a / G_; }, som = function (G_) { return v.n * v.a / G_; }, Gn = v.a / v.c, Ge = v.n * v.a / v.c, X1 = Math.max(60, Math.ceil(Ge * 1.25 / 20) * 20), k;
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: 5, H: p.H || 400, lx: 'quantité de bien public $G$', ly: 'avantage marginal et coût marginal', aria: 'Somme verticale des avantages marginaux et quantité efficace de bien public' });
      R.aire(som, function () { return v.c; }, Gn, Ge, C.s1, 0.18);
      for (k = 2; k < v.n; k++) (function (m) { R.courbe(function (x) { return m * v.a / x; }, 0.5, X1, { stroke: C.pale, 'stroke-width': 1 }, 400); })(k);
      R.courbe(ind, 0.5, X1, { stroke: C.s2, 'stroke-width': 2.4 }, 400); R.courbe(som, 0.5, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 400); R.segment(0, v.c, X1, v.c, { stroke: C.encre, 'stroke-width': 1.8 });
      R.guide(Gn, v.c, '', null); R.guide(Ge, v.c, '', null); R.point(Gn, v.c, C.s2, 6.5); R.etiquette(Gn, v.c, 'contributions ' + fr(Gn, 0), { dx: 8, dy: 20, col: C.s2, gras: true }); R.point(Ge, v.c, C.s1, 6.5); R.etiquette(Ge, v.c, 'efficace ' + fr(Ge, 0), { dy: -13, anchor: 'middle', col: C.s1, gras: true });
      cad.legende([{ nom: 'avantage d’un seul consommateur', col: C.s2 }, { nom: 'somme des avantages', col: C.s1 }, { nom: 'coût marginal', col: C.encre }]);
      cad.cotes('<span><em>Contributions volontaires</em> <b>' + fr(Gn, 0) + '</b></span><span><em>Quantité efficace</em> <b>' + fr(Ge, 0) + '</b></span><span><em>Part fournie</em> <b>' + fr(100 / v.n, 0) + '\u00a0%</b></span><span><em>Avantage perdu</em> <b>' + fr(v.n * v.a * Math.log(v.n) - v.c * (Ge - Gn), 1) + '</b></span>'
        + '<span class="gc-regime">Une même digue protège tout le monde à la fois : on additionne donc les avantages verticalement, alors que l’on additionne les quantités pour un bien privé. Chacun ne compare pourtant le coût qu’à son propre avantage et laisse les autres payer. Le défaut s’aggrave avec le nombre : à ' + fr(v.n, 0) + ' personnes, la contribution spontanée ne fournit que ' + fr(100 / v.n, 0) + ' % de la quantité efficace. Utilité ' + '<i>x</i> + <i>a</i> ln <i>G</i>.</span>');
      R.survol([{ nom: 'un consommateur', f: ind, col: C.s2, fv: function (y) { return fr(y, 2); } }, { nom: 'somme', f: som, col: C.s1, fv: function (y) { return fr(y, 2); } }], { fx: function (x) { return 'quantité ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- la tragédie des biens communs (3.3.1.2) ---------- */
  G.peche = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Nombre de pêcheurs $n$', min: 1, max: 30, step: 1, val: 5, f: function (x) { return fr(x, 0); } }, { k: 'w', lab: 'Coût d’une journée de pêche $w$', min: 5, max: 80, step: 5, val: 20, f: function (x) { return euro(x); } },
      { k: 'p', lab: 'Prix du poisson $p$', min: 0.5, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var F = function (E) { return v.p * (100 * E - E * E / 2); }, K = function (E) { return v.w * E; }, Ei = Math.max(0, 2 * (100 - v.w / v.p)), Es = Ei / 2, En = Ei * v.n / (v.n + 1), hi = F(100) * 1.12;
      var R = Repere(cad.hote, { x0: 0, x1: 200, y0: 0, y1: hi, H: p.H || 400, g: 62, lx: 'effort de pêche total $E$', ly: 'recette et coût, en euros', aria: 'Recette et coût selon l’effort de pêche' });
      if (Es > 0) R.aire(F, K, 0, Ei, C.s2, 0.1); R.courbe(F, 0, 200, { stroke: C.s2, 'stroke-width': 2.8 }); R.courbe(K, 0, 200, { stroke: C.s1, 'stroke-width': 2.4 }, 2);
      if (Es > 0) { [[Es, VERT3, 'optimum'], [En, C.encre, v.n + (v.n > 1 ? ' pêcheurs' : ' pêcheur')], [Ei, C.s3, 'accès libre']].forEach(function (q, i) { R.segment(q[0], K(q[0]), q[0], F(q[0]), { stroke: q[1], 'stroke-width': 3 }); R.point(q[0], F(q[0]), q[1], 6); if (i !== 1 || v.n > 1) R.etiquette(q[0], F(q[0]), q[2] + ' ' + fr(q[0], 0), { dy: i === 1 ? -28 : -12, anchor: 'middle', gras: true, col: q[1] }); }); }
      cad.legende([{ nom: 'recette de la pêche', col: C.s2 }, { nom: 'coût', col: C.s1 }]); var rs = F(Es) - K(Es), rn = F(En) - K(En);
      cad.cotes(Es > 0 ? '<span><em>Rente maximale</em> <b>' + euro(rs) + '</b></span><span><em>Rente obtenue</em> <b>' + euro(rn) + '</b></span><span><em>Rente perdue</em> <b>' + fr(100 * (1 - rn / rs), 0) + '\u00a0%</b></span><span><em>Prise par journée</em> <b>' + fr(F(En) / v.p / En, 0) + '</b> contre ' + fr(F(Es) / v.p / Es, 0) + ' à l’optimum</span><span class="gc-regime">' + (v.n === 1 ? 'Un exploitant unique tient compte de tout l’effet de sa pêche sur le stock : il choisit l’optimum.' : 'Chaque pêcheur profite de toute sa prise, mais ne supporte qu’une partie de l’appauvrissement du stock. À ' + v.n + ', leur effort atteint ' + fr(En / Es, 1) + ' fois l’optimum. ' + (En > 100 ? 'L’effort dépasse même le niveau qui donne la prise la plus abondante : pêcher moins rapporterait davantage de poisson.' : 'Des quotas individuels ou une taxe par journée ramèneraient l’effort vers l’optimum.')) + '</span>' : '<span class="gc-regime">Une journée de pêche coûte plus qu’elle ne rapporte : personne ne sort.</span>');
      R.survol([{ nom: 'recette', f: F, col: C.s2, fv: function (y) { return euro(y); } }, { nom: 'coût', f: K, col: C.s1, fv: function (y) { return euro(y); } }], { fx: function (x) { return 'effort ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- actualisation et coût social du carbone (3.3.1.3) ---------- */
  G.climat = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Préférence pure pour le présent $ρ$', min: 0, max: 3, step: 0.1, val: 0.1, f: function (x) { return fr(x, 1) + '\u00a0%'; } }, { k: 'e', lab: 'Aversion à l’inégalité entre générations $η$', min: 0.5, max: 3, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'g', lab: 'Croissance de la consommation $g$', min: 0, max: 3, step: 0.1, val: 1.3, f: function (x) { return fr(x, 1) + '\u00a0%'; } }, { k: 'd', lab: 'Croissance des dommages $γ$', min: 0, max: 2, step: 0.1, val: 0, f: function (x) { return fr(x, 1) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var r = v.r + v.e * v.g, f = function (t) { return 100 * Math.exp(-(r - v.d) * t / 100); }, st = function (t) { return 100 * Math.exp(-(1.4 - v.d) * t / 100); }, no = function (t) { return 100 * Math.exp(-(4.1 - v.d) * t / 100); }, net = r - v.d, hi = Math.max(105, Math.min(400, Math.max(f(200), st(200)) * 1.05));
      var R = Repere(cad.hote, { x0: 0, x1: 200, y0: 0, y1: hi, H: p.H || 390, lx: 'années à venir', ly: 'valeur actuelle du dommage annuel, base 100', aria: 'Valeur actuelle des dommages futurs selon le taux d’actualisation' });
      R.aire(f, function () { return 0; }, 0, 200, C.s1, 0.14); R.courbe(st, 0, 200, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.courbe(no, 0, 200, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.courbe(f, 0, 200, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: 'taux choisi', col: C.s1 }, { nom: 'valeurs de Stern, 1,4 %', col: C.s2, tirets: true }, { nom: 'valeurs de Nordhaus, 4,1 %', col: C.s3, tirets: true }]);
      cad.cotes('<span><em>Taux d’actualisation</em> <b>' + fr(r, 1) + '\u00a0%</b></span><span><em>Coût social d’une tonne</em> <b>' + (net > 0.05 ? fr(100 / net, 0) + ' fois</b> le dommage annuel d’aujourd’hui' : 'sans limite</b>') + '</span><span><em>Poids d’un dommage dans un siècle</em> <b>' + fr(f(100), 0) + '</b> pour 100 aujourd’hui</span>'
        + '<span class="gc-regime">' + (net <= 0.05 ? 'Les dommages croissent aussi vite que le taux d’actualisation : leur somme n’a plus de limite, et il faut tout faire pour les éviter.' : 'Les mêmes dommages valent ' + fr(100 / net, 0) + ' fois le dommage annuel avec ce taux. Entre les valeurs de Stern et celles de Nordhaus, le rapport est de un à trois, sans aucun désaccord sur la physique du climat.') + ' Actualiser davantage revient à supposer que nos descendants seront plus riches, ou à leur accorder moins d’importance.</span>');
      R.survol([{ nom: 'taux choisi', f: f, col: C.s1, fv: function (y) { return fr(y, 0); } }, { nom: 'Stern', f: st, col: C.s2, fv: function (y) { return fr(y, 0); } }, { nom: 'Nordhaus', f: no, col: C.s3, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return 'dans ' + fr(x, 0) + ' ans'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- marché de permis d'émission (3.3.1.3) ---------- */
  G.permis = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'T', lab: 'Réduction totale exigée', min: 10, max: 100, step: 2, val: 60, f: function (x) { return fr(x, 0) + '\u00a0t'; } }, { k: 'a', lab: 'Pente du coût marginal de l’entreprise A', min: 0.5, max: 5, step: 0.5, val: 1, f: function (x) { return fr(x, 1); } }, { k: 'b', lab: 'Pente du coût marginal de l’entreprise B', min: 0.5, max: 5, step: 0.5, val: 3, f: function (x) { return fr(x, 1); } },
      { k: 'd', lab: 'Part de l’effort attribuée à A au départ', min: 0, max: 100, step: 5, val: 50, f: function (x) { return fr(x, 0) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = v.T, x = T * v.b / (v.a + v.b), pr = v.a * x, d = T * v.d / 100, A = function (z) { return v.a * z; }, B_ = function (z) { return v.b * (T - z); }, hi = Math.max(pr * 2, Math.min(Math.max(A(T), B_(0)), pr * 3)) * 1.05;
      var R = Repere(cad.hote, { x0: 0, x1: T, y0: 0, y1: hi, H: p.H || 400, g: 56, lx: 'réduction de A, en tonnes (celle de B se lit de droite à gauche)', ly: 'coût marginal, en euros par tonne', aria: 'Répartition d’une réduction d’émissions entre deux entreprises' });
      R.aire(function (z) { return Math.max(A(z), B_(z)); }, function (z) { return Math.min(A(z), B_(z)); }, Math.min(x, d), Math.max(x, d), C.s3, 0.35);
      R.courbe(A, 0, T, { stroke: C.s1, 'stroke-width': 2.8 }, 2); R.courbe(B_, 0, T, { stroke: C.s2, 'stroke-width': 2.8 }, 2); R.segment(0, pr, T, pr, { stroke: C.encre, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }); R.segment(d, 0, d, hi, { stroke: C.gris, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' });
      R.point(x, pr, C.encre, 6.5); R.etiquette(x, pr, 'prix ' + fr(pr, 0) + ' €', { dy: -13, anchor: 'middle', gras: true });
      cad.legende([{ nom: 'coût marginal de A', col: C.s1 }, { nom: 'coût marginal de B', col: C.s2 }, { nom: 'obligation de départ', col: C.gris, tirets: true }, { nom: 'économie de l’échange', col: C.s3 }]);
      var cs = v.a * d * d / 2 + v.b * (T - d) * (T - d) / 2, cm = v.a * x * x / 2 + v.b * (T - x) * (T - x) / 2, ach = x > d;
      cad.cotes('<span><em>Réductions</em> A <b>' + fr(x, 0) + '\u00a0t</b>, B <b>' + fr(T - x, 0) + '\u00a0t</b></span><span><em>Coût total</em> <b>' + euro(cm) + '</b> au lieu de ' + euro(cs) + '</span><span><em>Permis échangés</em> <b>' + fr(Math.abs(x - d), 0) + '</b>' + (Math.abs(x - d) > 0.5 ? ', vendus par ' + (ach ? 'A' : 'B') + ' pour ' + euro(pr * Math.abs(x - d)) : '') + '</span>'
        + '<span class="gc-regime">' + (Math.abs(x - d) < 0.5 ? 'La répartition de départ égalise déjà les coûts marginaux : personne n’a intérêt à échanger.' : 'L’entreprise dont la dépollution coûte le moins cher en fait davantage et vend ses permis à l’autre. L’échange économise ' + fr(100 * (1 - cm / cs), 0) + ' % du coût.') + ' Déplacez l’obligation de départ : les réductions de chacune et le prix ne changent pas, seuls les paiements entre elles changent. L’attribution des permis est donc une question de répartition, non d’efficacité.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le marché des citrons (3.3.2.2) ---------- */
  G.citrons = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Valeur d’une voiture pour l’acheteur, rapportée à celle du vendeur $β$', min: 1, max: 2.6, step: 0.05, val: 1.5, f: function (x) { return fr(x, 2); } }, { k: 's', lab: 'Part des acheteurs qui font expertiser la voiture', min: 0, max: 90, step: 5, val: 0, f: function (x) { return fr(x, 0) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (pr) { return v.b * Math.min(pr, 1) / 2; }, P = [], q = v.b / 2, i, n = 0; P.push([q, 0]);
      for (i = 0; i < 25; i++) { P.push([q, f(q)], [f(q), f(q)]); if (Math.abs(f(q) - q) < 0.002) break; q = f(q); n++; }
      var R = Repere(cad.hote, { x0: 0, x1: 1.4, y0: 0, y1: 1.4, iso: 470, lx: 'prix proposé $p$', ly: 'prix que les acheteurs acceptent de payer', aria: 'Prix proposé et disposition à payer sur le marché des voitures d’occasion' });
      R.segment(0, 0, 1.4, 1.4, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.courbe(f, 0, 1.4, { stroke: C.s2, 'stroke-width': 2.8 }, 280); R.chemin(P, { stroke: C.s1, 'stroke-width': 1.9 }); R.point(v.b / 2, 0, C.s1, 5);
      var ok = v.b >= 2, fin = ok ? v.b / 2 : 0; R.point(fin, fin, C.encre, 7); R.etiquette(fin, fin, ok ? 'toutes les voitures' : 'marché disparu', { dx: ok ? -10 : 12, dy: ok ? -8 : -12, anchor: ok ? 'end' : 'start', gras: true });
      cad.legende([{ nom: 'valeur moyenne des voitures offertes', col: C.s2 }, { nom: 'prix proposé', col: C.gris, tirets: true }, { nom: 'ajustement du prix', col: C.s1 }]);
      var g = (v.b - 1) / 2, ob = ok ? g : g * v.s / 100;
      cad.cotes('<span><em>Gain possible avec une qualité connue</em> <b>' + fr(g, 3) + '</b></span><span><em>Gain réalisé</em> <b>' + fr(ob, 3) + '</b></span><span class="gc-regime">' + (ok ? 'Les acheteurs valorisent assez les voitures pour payer le prix du meilleur vendeur : toutes sont échangées, malgré l’ignorance de la qualité.' : 'À chaque baisse du prix, les propriétaires des meilleures voitures se retirent, la qualité moyenne diminue, et les acheteurs offrent encore moins. Le marché se vide, alors que chaque échange profiterait aux deux parties.') + (v.s > 0 && !ok ? ' Les acheteurs qui font expertiser la voiture échappent au piège : un tiers de confiance, une garantie ou un contrôle technique rétablissent une partie des échanges.' : '') + ' Qualités réparties uniformément entre 0 et 1 ; le seuil est β = 2.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le signal de Spence (3.3.2.2) ---------- */
  G.spence = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'e', lab: 'Niveau d’études exigé $e^{*}$', min: 0, max: 10, step: 0.1, val: 5, f: function (x) { return fr(x, 1) + ' ans'; } }, { k: 'd', lab: 'Écart de productivité (milliers d’euros)', min: 5, max: 40, step: 1, val: 20, f: function (x) { return fr(x, 0); } },
      { k: 'b', lab: 'Coût d’une année pour le type B', min: 2, max: 12, step: 0.5, val: 6, f: function (x) { return fr(x, 1) + '\u00a0k€'; } }, { k: 'h', lab: 'Coût d’une année pour le type H', min: 1, max: 10, step: 0.5, val: 3, f: function (x) { return fr(x, 1) + '\u00a0k€'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var B0 = 25, H0 = 25 + v.d, tri = v.h < v.b, lo = v.d / v.b, hi = v.d / v.h, sep = tri && v.e >= lo - 1e-9 && v.e <= hi + 1e-9, R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 75, H: p.H || 400, lx: 'années d’études $e$', ly: 'salaire et coût des études, en milliers d’euros', aria: 'Équilibre séparateur du modèle de Spence' });
      if (tri) R.aire(function () { return 75; }, function () { return 0; }, Math.min(12, lo), Math.min(12, hi), VERT3, 0.1);
      R.chemin([[0, B0], [v.e, B0], [v.e, H0], [12, H0]], { stroke: C.encre, 'stroke-width': 2.8 }); R.courbe(function (x) { return B0 + v.b * x; }, 0, 12, { stroke: C.s1, 'stroke-width': 2.2 }, 2); R.courbe(function (x) { return B0 + v.h * x; }, 0, 12, { stroke: C.s2, 'stroke-width': 2.2 }, 2);
      R.point(0, B0, C.s1, 6); R.point(v.e, H0, C.s2, 6.5);
      cad.legende([{ nom: 'salaire proposé', col: C.encre }, { nom: 'salaire exigé par B pour étudier', col: C.s1 }, { nom: 'salaire exigé par H pour étudier', col: C.s2 }]);
      cad.cotes('<span><em>Études qui séparent les types</em> ' + (tri ? 'de <b>' + fr(lo, 1) + '</b> à <b>' + fr(hi, 1) + '</b> ans' : '<b>aucune</b>') + '</span><span><em>Dépense d’études de H</em> <b>' + fr(v.h * v.e, 0) + '\u00a0k€</b></span><span><em>Dépense inutile</em> <b>' + (sep ? fr(v.h * (v.e - lo), 0) + '\u00a0k€' : 'sans objet') + '</b></span>'
        + '<span class="gc-regime">' + (!tri ? 'Les études coûtent autant ou plus aux travailleurs productifs : le diplôme ne peut rien signaler.' : (sep ? 'Le diplôme sépare les deux types : il coûte trop cher aux moins productifs pour qu’ils imitent les autres. Toute exigence supérieure à ' + fr(lo, 1) + ' ans est un gaspillage, puisqu’elle ne révèle rien de plus.' : (v.e < lo ? 'L’exigence est trop faible : les moins productifs passent aussi le diplôme, qui ne signale plus rien. Les employeurs l’élèveront.' : 'L’exigence est trop forte : même les plus productifs renoncent aux études.'))) + ' Dans ce modèle, les études n’augmentent pas la productivité : elles la révèlent.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le monopole naturel et ses tarifs (3.3.3.1) ---------- */
  G.monopoleNaturel = function (zone, p) {
    var cad = Cadre(zone), mode = 'moyen';
    var v = cad.curseurs([
      { k: 'F', lab: 'Coût fixe $F$', min: 0, max: 1500, step: 50, val: 900, f: function (x) { return euro(x); } }, { k: 'c', lab: 'Coût marginal $c$', min: 0, max: 50, step: 1, val: 20, f: function (x) { return euro(x); } }
    ], dessiner);
    cad.choix('Tarification', [['marginal', 'Au coût marginal'], ['moyen', 'Au coût moyen'], ['libre', 'Monopole non régulé']], mode, function (x) { mode = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var A = 100 - v.c, disc = A * A - 4 * v.F, qm = disc >= 0 ? (A + Math.sqrt(disc)) / 2 : null, q = mode === 'marginal' ? A : (mode === 'libre' ? A / 2 : qm), CM = function (x) { return v.c + v.F / x; };
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 410, lx: 'quantité', ly: 'prix, en euros', aria: 'Tarification d’un monopole naturel' });
      if (q !== null) { var pr = 100 - q, m = CM(q); if (q < A) R.aire(function (x) { return 100 - x; }, function () { return v.c; }, q, A, C.s3, 0.35); if (Math.abs(m - pr) > 0.3) R.aire(function () { return Math.max(pr, m); }, function () { return Math.min(pr, m); }, 0, q, m > pr ? C.s1 : VERT3, 0.2); }
      R.courbe(function (x) { return 100 - x; }, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 2); R.courbe(CM, 0.5, 100, { stroke: C.s1, 'stroke-width': 2.4 }, 400); R.segment(0, v.c, 100, v.c, { stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      if (q !== null) { R.guide(q, 100 - q, '', ''); R.point(q, 100 - q, C.encre, 6.5); R.etiquette(q, 100 - q, 'prix ' + fr(100 - q, 0) + ' €', { dx: 9, dy: -9, gras: true }); }
      cad.legende([{ nom: 'demande', col: C.s2 }, { nom: 'coût moyen', col: C.s1 }, { nom: 'coût marginal', col: C.encre, tirets: true }, { nom: 'perte sèche', col: C.s3 }]);
      if (q === null) { cad.cotes('<span class="gc-regime">Aucun prix unique ne couvre le coût fixe. Le service peut rester utile à la collectivité : la fréquentation créerait jusqu’à ' + euro(A * A / 2) + ' de surplus, pour un coût fixe de ' + euro(v.F) + '. Il faut alors une subvention, ou un abonnement.</span>'); return; }
      var pi = (100 - q - v.c) * q - v.F, ds = (A - q) * (A - q) / 2;
      cad.cotes('<span><em>Quantité</em> <b>' + fr(q, 0) + '</b></span><span><em>Résultat de l’entreprise</em> <b>' + signe(Math.abs(pi) < 0.5 ? 0 : pi, 0) + '\u00a0€</b></span><span><em>Surplus des usagers</em> <b>' + euro(q * q / 2) + '</b></span><span><em>Perte sèche</em> <b>' + euro(ds) + '</b></span>'
        + '<span class="gc-regime">' + (mode === 'marginal' ? 'Le prix égal au coût marginal ne laisse aucune perte sèche, mais il ne couvre pas le coût fixe : l’État doit combler un déficit égal à ce coût, par un impôt qui a lui-même un coût.' : (mode === 'moyen' ? 'Le prix égal au coût moyen équilibre les comptes sans subvention, au prix d’une perte sèche modérée. C’est la logique du tarif d’accès aux réseaux.' : 'Laissé libre, le monopole divise la quantité par deux et transforme une partie du surplus des usagers en profit.')) + ' Deux entreprises supporteraient deux fois le coût fixe : la concurrence serait ici un gaspillage.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- du monopole à la concurrence : Cournot, Stackelberg, Bertrand (3.4.2.2) ---------- */
  G.oligopole = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Nombre d’entreprises en Cournot $n$', min: 2, max: 15, step: 1, val: 2, f: function (x) { return fr(x, 0); } }, { k: 'c', lab: 'Coût marginal $c$', min: 0, max: 60, step: 1, val: 20, f: function (x) { return euro(x); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var A = 100 - v.c, L = [['Monopole', A / 2, C.s3], ['Cournot à ' + v.n, A * v.n / (v.n + 1), C.s2], ['Stackelberg', 3 * A / 4, VERT3], ['Bertrand', A, C.s1]];
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 420, lx: 'quantité totale $Q$', ly: 'prix $P$, en euros', aria: 'Prix et quantités selon la forme de concurrence' }), q = L[1][1];
      R.aire(function (x) { return 100 - x; }, function () { return v.c; }, q, A, C.s2, 0.2); R.courbe(function (x) { return 100 - x; }, 0, 100, { stroke: C.encre, 'stroke-width': 2.2 }, 2); R.segment(0, v.c, 100, v.c, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      L.forEach(function (l) { R.segment(l[1], 0, l[1], 100 - l[1], { stroke: l[2], 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }); R.point(l[1], 100 - l[1], l[2], 7); });
      cad.legende(L.map(function (l) { return { nom: l[0], col: l[2] }; }).concat([{ nom: 'coût marginal', col: C.gris, tirets: true }]));
      var pc_ = 100 - q, le = (pc_ - v.c) / pc_;
      cad.cotes('<span>' + L.map(function (l) { return '<em>' + l[0] + '</em> ' + fr(l[1], 0) + ' à <b>' + fr(100 - l[1], 0) + '\u00a0€</b>'; }).join('</span><span>') + '</span><span><em>Profit de chaque entreprise en Cournot</em> <b>' + euro(A * A / ((v.n + 1) * (v.n + 1))) + '</b></span><span><em>Marge en Cournot</em> <b>' + fr(100 * le, 0) + '\u00a0%</b> du prix</span><span><em>Perte sèche en Cournot</em> <b>' + euro((A - q) * (A - q) / 2) + '</b></span>'
        + '<span class="gc-regime">' + (v.n === 2 ? 'À deux entreprises, tout dépend de ce qu’elles choisissent : des quantités laissent une marge, des prix la suppriment. Le meneur de Stackelberg produit davantage que son concurrent et fait baisser le prix.' : (v.n === 3 ? 'À trois entreprises, la production de Cournot atteint celle du duopole de Stackelberg.' : 'Chaque entreprise supplémentaire réduit la marge, mais de moins en moins : l’essentiel du gain pour les consommateurs vient des premières entrées.')) + ' La perte sèche diminue comme le carré de la marge. Demande <i>P</i> = 100 − <i>Q</i>.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- fusion, gains d'efficacité et concentration (3.4.3.2) ---------- */
  G.fusion = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Entreprises avant la fusion $n$', min: 2, max: 10, step: 1, val: 4, f: function (x) { return fr(x, 0); } }, { k: 'e', lab: 'Baisse du coût marginal de l’entité $e$', min: 0, max: 40, step: 1, val: 6, f: function (x) { return euro(x); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var c = 40, A = 60, n = v.n, m = n - 1, qa = A / (n + 1), Pa = 100 - n * qa;
      function ap(e) { var ce = c - e, S = (m - 1) * c + ce, qf = (100 - (m + 1) * ce + S) / (m + 1), qo = (100 - (m + 1) * c + S) / (m + 1); if (qo < 0) { qo = 0; qf = (100 - ce) / 2; } var Q = qf + (m - 1) * qo; return { qf: qf, qo: qo, P: 100 - Q, pf: (100 - Q - ce) * qf, HH: 10000 * (qf * qf + (m - 1) * qo * qo) / (Q * Q) }; }
      var B1 = ap(v.e), dp = function (e) { return 100 * (ap(e).P / Pa - 1); }, dg = function (e) { return 100 * (ap(e).pf / (2 * qa * qa) - 1); }, seuil = A / (n + 1), lo = Math.min(-30, dp(40) * 1.1, dg(0) * 1.1), hi = Math.max(60, Math.min(160, dg(40)), 1.12 * dg(v.e));
      var R = Repere(cad.hote, { x0: 0, x1: 40, y0: lo, y1: hi, H: p.H || 390, lx: 'baisse du coût marginal de l’entité $e$, en euros', ly: 'variation, en %', aria: 'Effet d’une fusion sur le prix et le profit selon les gains d’efficacité' });
      R.courbe(dg, 0, 40, { stroke: C.s2, 'stroke-width': 2.4 }); R.courbe(dp, 0, 40, { stroke: C.s1, 'stroke-width': 2.8 }); R.segment(seuil, lo, seuil, hi, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }); R.etiquette(seuil, hi, 'seuil' + (R.X(seuil) - R.X(0) > 78 ? ' ' + fr(seuil, 1) + ' €' : ''), { anchor: 'end', dx: -6, dy: 16, col: C.gris }); R.point(v.e, dp(v.e), C.s1, 6.5); R.point(v.e, dg(v.e), C.s2, 6.5);
      cad.legende([{ nom: 'prix payé par les clients', col: C.s1 }, { nom: 'profit des entreprises fusionnées', col: C.s2 }]);
      cad.cotes('<span><em>Prix</em> <b>' + euro(Pa, 1) + '</b> avant, <b>' + euro(B1.P, 1) + '</b> après</span><span><em>Indice de concentration</em> <b>' + fr(10000 / n, 0) + '</b> avant, <b>' + fr(B1.HH, 0) + '</b> après</span><span><em>Profit des entreprises fusionnées</em> <b>' + signe(dg(v.e), 0) + '\u00a0%</b></span>'
        + '<span class="gc-regime">' + (v.e > seuil + 0.01 ? 'Le gain d’efficacité dépasse la marge d’avant la fusion : le prix baisse malgré la concentration. L’autorité peut autoriser l’opération, si ce gain est prouvé et propre à la fusion.' : 'Le prix augmente. Il faudrait que le coût de l’entité baisse de plus de ' + fr(seuil, 1) + ' euros, soit la marge réalisée avant la fusion, pour que les clients n’y perdent pas.') + (dg(v.e) < 0 ? ' L’opération n’est même pas rentable : les concurrents augmentent leur production pendant que l’entité réduit la sienne.' : '') + ' Concurrence en quantités, demande <i>P</i> = 100 − <i>Q</i>, coût de 40 euros.</span>');
      R.survol([{ nom: 'prix', f: dp, col: C.s1, fv: function (y) { return signe(y, 1) + ' %'; } }, { nom: 'profit', f: dg, col: C.s2, fv: function (y) { return signe(y, 0) + ' %'; } }], { fx: function (x) { return 'gain de ' + fr(x, 0) + ' €'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- double marginalisation (3.4.3.2) ---------- */
  G.doubleMarge = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'c', lab: 'Coût du producteur $c$', min: 0, max: 60, step: 1, val: 20, f: function (x) { return euro(x); } }, { k: 'w', lab: 'Prix de gros $w$', min: 0, max: 95, step: 1, val: 60, f: function (x) { return euro(x); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var a = 100, w = Math.max(v.w, v.c), pd = (a + w) / 2, q = a - pd, pI = (a + v.c) / 2, qI = a - pI, ws = (a + v.c) / 2, R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 420, lx: 'quantité', ly: 'prix, en euros', aria: 'Double marginalisation entre un producteur et un distributeur' });
      var cst = function (y) { return function () { return y; }; }; R.aire(cst(w), cst(v.c), 0, q, C.s2, 0.28); R.aire(cst(pd), cst(w), 0, q, C.s3, 0.32); R.aire(function (x) { return a - x; }, cst(pd), 0, q, VERT3, 0.18);
      R.courbe(function (x) { return a - x; }, 0, 100, { stroke: C.encre, 'stroke-width': 2.4 }, 2); R.segment(0, v.c, 100, v.c, { stroke: C.gris, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.point(q, pd, C.s1, 6.5); R.etiquette(q, pd, 'chaîne séparée ' + fr(pd, 0) + ' €', { dx: 10, dy: -8, gras: true, col: C.s1 }); if (Math.abs(q - qI) > 1.5) { R.point(qI, pI, C.encre, 6, true); R.etiquette(qI, pI, 'intégrée ' + fr(pI, 0) + ' €', { dx: 10, dy: -8, gras: true }); }
      cad.legende([{ nom: 'profit du producteur', col: C.s2 }, { nom: 'profit du distributeur', col: C.s3 }, { nom: 'surplus des consommateurs', col: VERT3 }]);
      var P1 = (w - v.c) * q, P2 = (pd - w) * q;
      cad.cotes('<span><em>Quantité</em> <b>' + fr(q, 0) + '</b>, contre ' + fr(qI, 0) + ' en cas d’intégration</span><span><em>Profits</em> producteur <b>' + euro(P1) + '</b>, distributeur <b>' + euro(P2) + '</b>, total ' + euro(P1 + P2) + '</span><span><em>Profit intégré</em> <b>' + euro(qI * qI) + '</b></span><span><em>Surplus des consommateurs</em> <b>' + euro(q * q / 2) + '</b>, contre ' + euro(qI * qI / 2) + '</span>'
        + '<span class="gc-regime">' + (w <= v.c + 0.5 ? 'Le producteur vend à son coût : le distributeur choisit alors le prix d’une entreprise intégrée. Le producteur récupère sa part par une redevance fixe, comme dans une franchise.' : (Math.abs(w - ws) < 1 ? 'C’est le prix de gros que choisit un producteur qui ne pense qu’à son profit. Deux marges s’empilent, et tout le monde y perd : les consommateurs, mais aussi la chaîne dans son ensemble.' : (w > ws ? 'Le prix de gros est trop élevé, même pour le producteur : la quantité vendue s’effondre.' : 'Une baisse du prix de gros augmente le profit total de la chaîne, mais réduit celui du producteur, qui n’y consentira que contre une redevance.'))) + ' Demande <i>p</i> = 100 − <i>q</i>.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 4, lot 2 (22 décembre 2026) ====================== */
  function pct(x, d) { return fr(x, d === undefined ? 1 : d) + '\u00a0%'; }

  /* ---------- demande de monnaie de Baumol et Tobin (4.1.1.2) ---------- */
  G.baumol = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'Y', lab: 'Revenu annuel $Y$', min: 12000, max: 96000, step: 1000, val: 36000, f: euro }, { k: 'i', lab: 'Taux d’intérêt $i$', min: 0.2, max: 10, step: 0.1, val: 3, f: pct }, { k: 'b', lab: 'Coût d’un retrait $b$', min: 0.2, max: 10, step: 0.2, val: 2, f: function (x) { return euro(x, 1); } }, { k: 'n', lab: 'Retraits par an $n$', min: 1, max: 60, step: 1, val: 8, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var i = v.i / 100, A = function (n) { return v.b * n; }, B_ = function (n) { return i * v.Y / (2 * n); }, T = function (n) { return A(n) + B_(n); }, ns = Math.sqrt(i * v.Y / (2 * v.b)), X1 = Math.max(40, Math.ceil(ns * 1.8 / 10) * 10, v.n + 5), hi = Math.max(T(ns) * 2.4, Math.min(T(v.n) * 1.1, T(ns) * 8));
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: hi, H: p.H || 390, g: 54, lx: 'nombre de retraits par an $n$', ly: 'coût annuel, en euros', aria: 'Coût des retraits et intérêts perdus' });
      R.courbe(A, 0, X1, { stroke: C.s3, 'stroke-width': 2 }, 2); R.courbe(B_, 0.3, X1, { stroke: C.s2, 'stroke-width': 2 }, 400); R.courbe(T, 0.3, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 400); R.guide(ns, T(ns), '', null); R.point(ns, T(ns), C.encre, 6); R.etiquette(ns, T(ns), '$n^{*}$ = ' + fr(ns, 0), { dy: -12, anchor: 'middle', gras: true }); R.point(v.n, T(v.n), C.s1, 6.5);
      cad.legende([{ nom: 'coût des retraits', col: C.s3 }, { nom: 'intérêts perdus', col: C.s2 }, { nom: 'total', col: C.s1 }]);
      cad.cotes('<span><em>Encaisse moyenne choisie</em> <b>' + euro(v.Y / (2 * v.n)) + '</b></span><span><em>Demande de monnaie à l’optimum</em> <b>' + euro(v.Y / (2 * ns)) + '</b></span><span><em>Vitesse de circulation</em> <b>' + fr(2 * ns, 0) + '</b></span><span class="gc-regime">Garder de la monnaie évite des déplacements, mais fait perdre des intérêts. Si le taux d’intérêt est multiplié par quatre, la demande de monnaie est divisée par deux. Si le revenu est multiplié par quatre, elle ne fait que doubler. Un paiement presque gratuit, par téléphone ou par virement instantané, réduit le coût <i>b</i> et donc l’encaisse.</span>');
      R.survol([{ nom: 'retraits', f: A, col: C.s3, fv: euro }, { nom: 'intérêts perdus', f: B_, col: C.s2, fv: euro }, { nom: 'total', f: T, col: C.s1, fv: euro }], { fx: function (x) { return fr(x, 0) + ' retraits'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- multiplicateur et diviseur de crédit (4.1.1.3) ---------- */
  G.credit = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Part conservée en billets', min: 0, max: 40, step: 1, val: 10, f: function (x) { return pct(x, 0); } }, { k: 'r', lab: 'Réserves obligatoires', min: 0, max: 20, step: 0.5, val: 1, f: pct }, { k: 'e', lab: 'Réserves que les banques gardent en plus', min: 0, max: 60, step: 1, val: 0, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var b = v.b / 100, r = Math.min(1, (v.r + v.e) / 100), q = (1 - b) * (1 - r), m = q < 0.9995 ? 1 / (1 - q) : Infinity, N = 14, V = [], S = 0, i, x = 100; for (i = 0; i < N; i++) { V.push([x, S]); S += x; x *= q; }
      var lim = isFinite(m) ? 100 * m : null, hi = Math.min(lim !== null ? lim * 1.12 : S * 1.1, Math.max(S * 1.35, 160)), R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: hi, H: p.H || 380, g: 56, xt: V.map(function (z, k) { return k + 0.5; }).filter(function (z, k) { return k % 2 === 0; }), fx: function (t) { return String(Math.round(t + 0.5)); }, lx: 'vagues de crédit', ly: 'monnaie créée, en euros', aria: 'Création de monnaie par vagues de crédit successives' });
      V.forEach(function (z, k) { var X = R.X(k + 0.14), w = R.X(0.72) - R.X(0), t = Math.min(hi, z[0] + z[1]); el('rect', { x: X, y: R.Y(Math.min(hi, z[1])), width: w, height: Math.max(0, R.Y(0) - R.Y(Math.min(hi, z[1]))), fill: C.s2, 'fill-opacity': 0.25 }, R.svg); el('rect', { x: X, y: R.Y(t), width: w, height: Math.max(0.5, R.Y(Math.min(hi, z[1])) - R.Y(t)), fill: C.s1, 'fill-opacity': 0.85 }, R.svg); });
      if (lim !== null && lim < hi) { R.segment(0, lim, N, lim, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.etiquette(0.2, lim, 'limite ' + fr(lim, 0) + ' €', { dy: -7, gras: true }); }
      cad.legende([{ nom: 'crédit de la vague', col: C.s1 }, { nom: 'monnaie déjà créée', col: C.pale }]);
      cad.cotes('<span><em>Multiplicateur</em> <b>' + (isFinite(m) ? fr(m, 2) : 'illimité') + '</b></span><span><em>Monnaie totale pour 100 euros prêtés</em> <b>' + (isFinite(m) ? euro(100 * m) : 'sans limite') + '</b></span><span><em>Besoin de monnaie centrale pour 100 euros de crédit</em> <b>' + (isFinite(m) ? euro(100 / m, 1) : '0 €') + '</b></span>'
        + '<span class="gc-regime">' + (v.e >= 20 ? 'Lorsque les banques gardent d’abondantes réserves, faute d’emprunteurs ou de confiance, le multiplicateur s’effondre : la banque centrale peut fournir de la monnaie sans que le crédit augmente. ' : 'Chaque crédit crée un dépôt, dont une partie sort en billets ou en réserves ; le reste permet un nouveau crédit. ') + 'La lecture en diviseur part de l’autre bout : les banques prêtent d’abord aux emprunteurs solvables, puis se procurent la monnaie centrale nécessaire. L’arithmétique est la même, la causalité est inverse. Taux de réserves de 1 % dans la zone euro.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- les taux directeurs de la BCE depuis 1999 (4.1.2.2) ---------- */
  G.tauxBCE = function (zone, p) {
    var cad = Cadre(zone);
    function dessiner() {
      cad.vider();
      var D = p.d, dt = function (s) { var a = s.split('-'); return +a[0] + (+a[1] - 1) / 12 + (+a[2] - 1) / 365; }, fin = 2027.05, L = [['prêt marginal', 3, C.pale], ['refinancement principal', 2, C.s2], ['facilité de dépôt', 1, C.s1]];
      var R = Repere(cad.hote, { x0: 1999, x1: fin, y0: -1, y1: 6, H: p.H || 400, xt: [2000, 2005, 2010, 2015, 2020, 2025], fx: function (t) { return String(t); }, ly: 'en % par an', aria: 'Taux directeurs de la Banque centrale européenne de 1999 à 2026' });
      function val(x, k) { var y = D[0][k], i; for (i = 0; i < D.length; i++) { if (dt(D[i][0]) <= x) y = D[i][k]; else break; } return y; }
      R.aire(function (x) { return val(x, 3); }, function (x) { return val(x, 1); }, 1999, fin, C.s2, 0.07);
      L.forEach(function (l) { var P = [], y = null; D.forEach(function (d) { var x = dt(d[0]); if (y !== null) P.push([x, y]); y = d[l[1]]; P.push([x, y]); }); P.push([fin, y]); R.chemin(P, { stroke: l[2], 'stroke-width': l[1] === 1 ? 2.8 : (l[1] === 2 ? 2 : 1.4) }); });
      cad.legende(L.slice().reverse().map(function (l) { return { nom: l[0], col: l[2] }; }));
      R.survol([{ nom: 'facilité de dépôt', f: function (x) { return val(x, 1); }, col: C.s1, fv: function (y) { return fr(y, 2) + ' %'; } }, { nom: 'refinancement', f: function (x) { return val(x, 2); }, col: C.s2, fv: function (y) { return fr(y, 2) + ' %'; } }, { nom: 'prêt marginal', f: function (x) { return val(x, 3); }, col: C.pale, fv: function (y) { return fr(y, 2) + ' %'; } }], { fx: function (x) { var a = Math.floor(x), m = Math.floor((x - a) * 12); return ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'][m] + ' ' + a; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- solvabilité d'une banque après une perte (4.1.2.3) ---------- */
  G.bale = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'k', lab: 'Fonds propres, en % du bilan', min: 2, max: 15, step: 0.5, val: 6, f: pct }, { k: 'w', lab: 'Pondération moyenne des risques', min: 20, max: 100, step: 5, val: 45, f: function (x) { return pct(x, 0); } }, { k: 'l', lab: 'Perte sur les actifs', min: 0, max: 10, step: 0.1, val: 2, f: pct }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (l) { return 100 * (v.k - l) / (v.w / 100 * (100 - l)); }, S = f(v.l), S0 = f(0), hi = Math.max(20, Math.ceil(S0 / 5) * 5 + 2), z = Math.max(0, v.k), seuil = (v.k - 0.105 * v.w) / (1 - 0.105 * v.w / 100), bas = Math.min(-5, Math.floor(S / 5) * 5 - 3);
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: bas, y1: hi, H: p.H || 390, lx: 'perte, en % des actifs', ly: 'ratio de solvabilité, en % des actifs pondérés', aria: 'Ratio de solvabilité selon la perte subie' });
      R.aire(function () { return hi; }, function () { return 10.5; }, 0, 10, VERT3, 0.07); R.aire(function () { return 0; }, function () { return bas; }, 0, 10, C.s1, 0.12); R.segment(0, 10.5, 10, 10.5, { stroke: VERT3, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.etiquette(9.9, 10.5, 'exigence de Bâle III, 10,5 %', { dy: -7, anchor: 'end', col: VERT3 });
      R.courbe(f, 0, 10, { stroke: C.s2, 'stroke-width': 2.8 }); R.point(v.l, S, S < 0 ? C.s1 : C.s2, 7);
      var vend = S < 10.5 && S > 0 ? (100 - v.l) - (v.k - v.l) / (0.105 * v.w / 100) : 0;
      cad.cotes('<span><em>Ratio</em> <b>' + pct(S0) + '</b> avant, <b>' + pct(S) + '</b> après</span><span><em>Levier</em> <b>' + fr((100 - v.l) / Math.max(0.01, v.k - v.l), 0) + '</b> euros d’actifs par euro de fonds propres</span>' + (vend > 0.5 ? '<span><em>Actifs à vendre pour revenir à la norme</em> <b>' + pct(vend, 0) + '</b> du bilan</span>' : '')
        + '<span class="gc-regime">' + (S <= 0 ? 'Les pertes dépassent les fonds propres : la banque est insolvable, et ses créanciers ou l’État doivent payer.' : (S < 10.5 ? 'La banque survit, mais elle ne respecte plus l’exigence. Elle doit lever du capital ou réduire son bilan. Si toutes les banques vendent en même temps, le prix des actifs baisse et les pertes s’aggravent : la règle qui protège chaque banque peut fragiliser l’ensemble, d’où les coussins contracycliques.' : (seuil > 0 ? 'La banque respecte l’exigence. Elle pourrait perdre jusqu’à ' + pct(seuil) + ' de ses actifs avant de passer au-dessous.' : ''))) + ' Une pondération plus faible embellit le ratio sans rendre la banque plus sûre : Bâle III ajoute donc un ratio de levier sans pondération.</span>');
      R.survol([{ nom: 'ratio', f: f, col: C.s2, fv: function (y) { return pct(y); } }], { fx: function (x) { return 'perte de ' + pct(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- valeur actuelle nette et taux de rentabilité interne (4.1.3.1) ---------- */
  G.van = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'I', lab: 'Investissement initial', min: 20, max: 200, step: 5, val: 100, f: function (x) { return fr(x, 0) + '\u00a0k€'; } }, { k: 'F', lab: 'Flux annuel net', min: 5, max: 60, step: 1, val: 28, f: function (x) { return fr(x, 0) + '\u00a0k€'; } }, { k: 'n', lab: 'Durée', min: 1, max: 15, step: 1, val: 5, f: function (x) { return fr(x, 0) + (x > 1 ? ' ans' : ' an'); } }, { k: 'r', lab: 'Coût du capital', min: 0, max: 30, step: 0.5, val: 8, f: pct }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var V = function (r) { r /= 100; var s = r < 1e-6 ? v.n : (1 - Math.pow(1 + r, -v.n)) / r; return v.F * s - v.I; }, tri = null, a = 0, b = 30, i; if (V(0) > 0) { if (V(30) < 0) { for (i = 0; i < 60; i++) { var m = (a + b) / 2; if (V(m) > 0) a = m; else b = m; } tri = (a + b) / 2; } else tri = 99; }
      var lo = Math.min(-20, V(30) * 1.15), hi = Math.max(20, V(0) * 1.12), R = Repere(cad.hote, { x0: 0, x1: 30, y0: lo, y1: hi, H: p.H || 390, g: 56, lx: 'taux d’actualisation, en %', ly: 'valeur actuelle nette, en milliers d’euros', aria: 'Valeur actuelle nette selon le taux d’actualisation' });
      R.aire(function (x) { return Math.max(0, V(x)); }, function () { return 0; }, 0, 30, VERT3, 0.13); R.aire(function () { return 0; }, function (x) { return Math.min(0, V(x)); }, 0, 30, C.s1, 0.1); R.courbe(V, 0, 30, { stroke: C.s2, 'stroke-width': 2.8 });
      if (tri !== null && tri < 30) { R.point(tri, 0, C.encre, 6); R.etiquette(tri, 0, 'TRI ' + pct(tri), { dx: 8, dy: -10, gras: true }); } R.point(v.r, V(v.r), V(v.r) >= 0 ? VERT3 : C.s1, 7);
      var dr = null, cum = -v.I; for (i = 1; i <= v.n; i++) { var x = v.F / Math.pow(1 + v.r / 100, i); if (cum + x >= 0) { dr = i - 1 + (-cum) / x; break; } cum += x; }
      cad.cotes('<span><em>VAN</em> <b>' + signe(V(v.r), 1) + '\u00a0k€</b></span><span><em>TRI</em> <b>' + (tri === null ? 'négatif' : (tri > 30 ? 'supérieur à 30\u00a0%' : pct(tri))) + '</b></span><span><em>Indice de profitabilité</em> <b>' + fr((V(v.r) + v.I) / v.I, 2) + '</b></span><span><em>Capital récupéré</em> ' + (dr !== null ? 'en <b>' + fr(dr, 1) + ' ans</b>' : '<b>jamais</b>') + '</span>'
        + '<span class="gc-regime">' + (V(v.r) >= 0 ? 'Le projet crée de la valeur : il rapporte plus que ce qu’exigent les apporteurs de fonds.' : 'Le projet détruit de la valeur : les mêmes fonds rapporteraient davantage ailleurs, à risque égal.') + ' Une hausse des taux abaisse la valeur des flux lointains : elle élimine d’abord les projets longs, comme les infrastructures ou les énergies renouvelables.</span>');
      R.survol([{ nom: 'VAN', f: V, col: C.s2, fv: function (y) { return signe(y, 1) + ' k€'; } }], { fx: function (x) { return 'taux ' + pct(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- emprunt à annuités constantes (4.1.3.3) ---------- */
  G.annuites = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'E', lab: 'Capital emprunté $E$', min: 50, max: 500, step: 10, val: 200, f: function (x) { return fr(x, 0) + '\u00a0k€'; } }, { k: 'i', lab: 'Taux d’intérêt $i$', min: 0.5, max: 8, step: 0.1, val: 3.5, f: pct }, { k: 'n', lab: 'Durée $n$', min: 5, max: 30, step: 1, val: 20, f: function (x) { return fr(x, 0) + ' ans'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var i = v.i / 100, a = i * v.E / (1 - Math.pow(1 + i, -v.n)), R = Repere(cad.hote, { x0: 0, x1: v.n, y0: 0, y1: a * 1.18, H: p.H || 380, g: 52, xt: [1, 5, 10, 15, 20, 25, 30].filter(function (t) { return t <= v.n; }).map(function (t) { return t - 0.5; }), fx: function (t) { return String(t + 0.5); }, lx: 'année', ly: 'annuité, en milliers d’euros', aria: 'Partage de chaque annuité entre intérêts et capital' }), rest = v.E, k, moit = null;
      for (k = 0; k < v.n; k++) { var I = rest * i, K = a - I, x = R.X(k + 0.1), w = R.X(0.8) - R.X(0); el('rect', { x: x, y: R.Y(K), width: w, height: R.Y(0) - R.Y(K), fill: C.s2, 'fill-opacity': 0.8 }, R.svg); el('rect', { x: x, y: R.Y(a), width: w, height: Math.max(0.5, R.Y(K) - R.Y(a) - 1), fill: C.s1, 'fill-opacity': 0.8 }, R.svg); rest -= K; if (moit === null && rest <= v.E / 2) moit = k + 1; }
      cad.legende([{ nom: 'intérêts', col: C.s1 }, { nom: 'capital remboursé', col: C.s2 }]);
      cad.cotes('<span><em>Annuité</em> <b>' + fr(a, 1) + '\u00a0k€</b>, soit ' + euro(1000 * a / 12) + ' par mois</span><span><em>Intérêts versés au total</em> <b>' + fr(a * v.n - v.E, 0) + '\u00a0k€</b>, soit ' + pct(100 * (a * v.n / v.E - 1), 0) + ' du capital</span><span><em>Intérêts dans la première annuité</em> <b>' + pct(100 * v.E * i / a, 0) + '</b></span><span><em>Moitié du capital remboursée</em> après <b>' + moit + ' ans</b></span>'
        + '<span class="gc-regime">Les intérêts portent sur le capital restant dû, qui est le plus élevé au début : les premières annuités remboursent peu de capital. Un remboursement anticipé fait donc économiser beaucoup d’intérêts s’il a lieu tôt, et presque rien à la fin. Allonger la durée allège l’annuité, mais alourdit le coût total. Remboursement annuel, hors assurance.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- prix d'une obligation, sensibilité et convexité (4.2.2.1) ---------- */
  G.obligation = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'c', lab: 'Coupon', min: 0, max: 8, step: 0.25, val: 3, f: function (x) { return fr(x, 2) + '\u00a0%'; } }, { k: 'n', lab: 'Échéance', min: 1, max: 50, step: 1, val: 10, f: function (x) { return fr(x, 0) + (x > 1 ? ' ans' : ' an'); } }, { k: 'i', lab: 'Taux du marché à l’achat', min: 0, max: 8, step: 0.1, val: 3, f: pct }, { k: 'd', lab: 'Variation du taux', min: -3, max: 4, step: 0.1, val: 1, f: function (x) { return signe(x, 1) + ' point' + (Math.abs(x) >= 2 ? 's' : ''); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      function P(i) { i /= 100; var s = 0, t; for (t = 1; t <= v.n; t++) s += v.c * Math.pow(1 + i, -t); return s + 100 * Math.pow(1 + i, -v.n); }
      function D(i) { i /= 100; var s = 0, t; for (t = 1; t <= v.n; t++) s += t * v.c * Math.pow(1 + i, -t); return (s + v.n * 100 * Math.pow(1 + i, -v.n)) / P(i * 100); }
      var P0 = P(v.i), d = D(v.i), S = d / (1 + v.i / 100), i1 = Math.max(-0.5, v.i + v.d), P1 = P(i1), T = function (x) { return P0 * (1 - S * (x - v.i) / 100); }, hi = Math.min(P(0) * 1.05, P0 * 2.2), lo = Math.max(0, Math.min(P(12), P1) * 0.85);
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: lo, y1: Math.max(hi, P1 * 1.05), H: p.H || 400, g: 50, lx: 'taux du marché, en %', ly: 'prix de l’obligation, pour 100 de nominal', aria: 'Prix d’une obligation selon le taux du marché' });
      R.courbe(T, 0, 12, { stroke: C.gris, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, 2); R.courbe(P, 0, 12, { stroke: C.s2, 'stroke-width': 2.8 }, 160); R.point(v.i, P0, C.encre, 6.5); R.etiquette(v.i, P0, fr(P0, 1), { dx: 9, dy: -8, gras: true }); if (Math.abs(v.d) > 0.05 && i1 >= 0) { R.point(i1, P1, C.s1, 6.5); R.etiquette(i1, P1, fr(P1, 1), { dx: 9, dy: -8, gras: true, col: C.s1 }); }
      cad.legende([{ nom: 'prix', col: C.s2 }, { nom: 'approximation par la sensibilité', col: C.gris, tirets: true }]);
      cad.cotes('<span><em>Duration</em> <b>' + fr(d, 1) + ' ans</b></span><span><em>Sensibilité</em> <b>' + fr(S, 1) + '</b></span><span><em>Variation du prix</em> <b>' + signe(100 * (P1 / P0 - 1), 1) + '\u00a0%</b>, contre ' + signe(-S * (i1 - v.i), 1) + '\u00a0% selon la sensibilité</span>'
        + '<span class="gc-regime">' + (Math.abs(v.c - v.i) < 0.13 ? 'Le coupon est égal au taux du marché : l’obligation vaut son nominal. ' : (v.c > v.i ? 'Le coupon est supérieur au taux du marché : l’obligation vaut plus que son nominal. ' : 'Le coupon est inférieur au taux du marché : l’obligation vaut moins que son nominal. ')) + 'Le prix baisse quand le taux monte, et d’autant plus que l’échéance est lointaine et le coupon faible. La courbe est convexe : la baisse réelle est inférieure à ce qu’annonce la sensibilité, et la hausse supérieure. Une banque qui a acheté des titres longs à taux bas subit de lourdes pertes quand les taux remontent, comme la Silicon Valley Bank en 2023.</span>');
      R.survol([{ nom: 'prix', f: P, col: C.s2, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return 'taux ' + pct(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- valeur d'une action selon Gordon et Shapiro (4.2.2.2) ---------- */
  G.gordon = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'D', lab: 'Prochain dividende $D_{1}$', min: 0.5, max: 10, step: 0.1, val: 3, f: function (x) { return euro(x, 1); } }, { k: 'r', lab: 'Rendement exigé $r_{c}$', min: 4, max: 15, step: 0.25, val: 8, f: function (x) { return pct(x, 2); } }, { k: 'g', lab: 'Croissance des dividendes $g$', min: -2, max: 7, step: 0.25, val: 3, f: function (x) { return pct(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = function (g) { return g < v.r - 0.05 ? 100 * v.D / (v.r - g) : null; }, ok = v.g < v.r - 0.2, P0 = ok ? P(v.g) : null, hi = Math.max(100 * v.D / v.r * 4, ok ? Math.min(P0 * 1.2, 100 * v.D / v.r * 8) : 0);
      var R = Repere(cad.hote, { x0: -2, x1: 8, y0: 0, y1: hi, H: p.H || 380, g: 56, lx: 'croissance attendue des dividendes, en %', ly: 'valeur de l’action, en euros', aria: 'Valeur d’une action selon la croissance attendue des dividendes' });
      R.courbe(P, -2, Math.min(8, v.r - 0.06), { stroke: C.s2, 'stroke-width': 2.8 }, 500); if (v.r <= 8) { R.segment(v.r, 0, v.r, hi, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }); R.etiquette(v.r, hi, '$r_{c}$', { dx: -6, dy: 14, anchor: 'end', col: C.gris }); }
      if (ok) { R.guide(v.g, P0, '', ''); R.point(v.g, P0, C.s1, 6.5); R.etiquette(v.g, P0, euro(P0), { dx: -9, dy: -9, anchor: 'end', gras: true, col: C.s1 }); }
      cad.cotes(ok ? '<span><em>Valeur de l’action</em> <b>' + euro(P0, 1) + '</b></span><span><em>Part due à la croissance</em> <b>' + pct(100 * (1 - P(0) / P0), 0) + '</b></span><span><em>Si la croissance attendue baisse d’un point</em> <b>' + signe(100 * (P(v.g - 1) / P0 - 1), 0) + '\u00a0%</b></span><span><em>Si le rendement exigé monte d’un point</em> <b>' + signe(100 * ((v.r - v.g) / (v.r + 1 - v.g) - 1), 0) + '\u00a0%</b></span><span class="gc-regime">Plus la croissance attendue approche du rendement exigé, plus la valeur dépend d’elle : un point de croissance en moins suffit alors à faire chuter le cours. Les actions des entreprises technologiques, dont les bénéfices sont lointains, réagissent donc fortement aux taux d’intérêt et aux déceptions.</span>'
        : '<span class="gc-regime">La formule n’a plus de sens : aucune entreprise ne peut croître indéfiniment à un rythme égal ou supérieur au rendement exigé. Il faut prévoir plusieurs phases de croissance.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- diversification selon le nombre de titres (4.2.2.3) ---------- */
  G.diversification = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Nombre de titres $n$', min: 1, max: 100, step: 1, val: 10, f: function (x) { return fr(x, 0); } }, { k: 's', lab: 'Volatilité d’un titre', min: 10, max: 60, step: 1, val: 30, f: function (x) { return pct(x, 0); } }, { k: 'r', lab: 'Corrélation moyenne entre titres', min: 0, max: 0.9, step: 0.05, val: 0.3, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (n) { return v.s * Math.sqrt(v.r + (1 - v.r) / n); }, L = v.s * Math.sqrt(v.r), y = f(v.n), R = Repere(cad.hote, { x0: 1, x1: 100, y0: 0, y1: v.s * 1.12, H: p.H || 380, xt: [1, 20, 40, 60, 80, 100], lx: 'nombre de titres en portefeuille', ly: 'volatilité du portefeuille, en %', aria: 'Volatilité d’un portefeuille selon le nombre de titres' });
      R.aire(function () { return L; }, function () { return 0; }, 1, 100, C.s1, 0.14); R.aire(f, function () { return L; }, 1, 100, C.s2, 0.2); R.courbe(f, 1, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 400); R.segment(1, L, 100, L, { stroke: C.s1, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.point(v.n, y, C.encre, 6.5); R.etiquette(v.n, y, pct(y), { dx: 9, dy: -9, gras: true });
      cad.legende([{ nom: 'risque propre aux titres', col: C.s2 }, { nom: 'risque de marché', col: C.s1 }]);
      cad.cotes('<span><em>Volatilité</em> <b>' + pct(y) + '</b></span><span><em>Plancher</em> <b>' + pct(L) + '</b></span><span><em>Risque propre déjà éliminé</em> <b>' + pct(v.n > 1 ? 100 * (v.s * v.s - y * y) / (v.s * v.s - L * L) : 0, 0) + '</b> (en variance)</span><span class="gc-regime">Avec dix titres, neuf dixièmes du risque propre ont déjà disparu. Le reste, commun à toutes les entreprises, ne s’élimine pas : c’est le seul que le marché rémunère. En période de crise, les corrélations augmentent, et la protection se réduit au moment où l’on en a besoin. Titres de même volatilité, à parts égales.</span>');
      R.survol([{ nom: 'volatilité', f: f, col: C.s2, fv: function (z) { return pct(z); } }], { fx: function (x) { return fr(x, 0) + ' titres'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- couvrir un risque de change (4.2.3.1) ---------- */
  G.couverture = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'S', lab: 'Cours de l’euro à l’échéance, en dollars', min: 0.85, max: 1.3, step: 0.005, val: 1, f: function (x) { return fr(x, 3); } }, { k: 'h', lab: 'Part couverte à terme', min: 0, max: 100, step: 5, val: 100, f: function (x) { return pct(x, 0); } }, { k: 'q', lab: 'Prime de l’option, en % du montant', min: 0, max: 5, step: 0.1, val: 2, f: pct }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var N = 10, F = 1.055, rien = function (s) { return N / s; }, terme = function (s) { return v.h / 100 * N / F + (1 - v.h / 100) * N / s; }, opt = function (s) { return Math.min(N / s, N / F) + v.q / 100 * N / F; };
      var R = Repere(cad.hote, { x0: 0.85, x1: 1.3, y0: 7.5, y1: 12, H: p.H || 400, xt: [0.9, 1, 1.1, 1.2, 1.3], fx: function (t) { return fr(t, 1); }, lx: 'dollars pour un euro à l’échéance', ly: 'coût de la facture, en millions d’euros', aria: 'Coût d’une facture en dollars selon la couverture de change' });
      R.courbe(rien, 0.85, 1.3, { stroke: C.s1, 'stroke-width': 2.4 }); R.courbe(terme, 0.85, 1.3, { stroke: C.s2, 'stroke-width': 2.6 }); R.courbe(opt, 0.85, 1.3, { stroke: C.s3, 'stroke-width': 2.6 }, 400); R.segment(v.S, 7.5, v.S, 12, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' });
      [[rien, C.s1], [terme, C.s2], [opt, C.s3]].forEach(function (q) { R.point(v.S, q[0](v.S), q[1], 6); });
      cad.legende([{ nom: 'sans couverture', col: C.s1 }, { nom: 'contrat à terme', col: C.s2 }, { nom: 'option d’achat de dollars', col: C.s3 }]);
      var B = [['l’absence de couverture', rien(v.S)], ['le contrat à terme', terme(v.S)], ['l’option', opt(v.S)]].sort(function (a, b) { return a[1] - b[1]; });
      cad.cotes('<span><em>Sans couverture</em> <b>' + uni(rien(v.S), 2, 'million', 'd’euros') + '</b></span><span><em>À terme</em> <b>' + uni(terme(v.S), 2, 'million', 'd’euros') + '</b></span><span><em>Avec l’option</em> <b>' + uni(opt(v.S), 2, 'million', 'd’euros') + '</b></span>'
        + '<span class="gc-regime">Un importateur doit 10 millions de dollars dans trois mois ; le cours à terme est de 1,055 dollar pour un euro. Au cours choisi, ' + B[0][0] + ' aurait été le plus avantageux, mais on ne le sait qu’après. Le contrat à terme supprime le risque et l’espoir de gain. L’option protège contre la baisse de l’euro et laisse profiter de sa hausse, en échange d’une prime perdue dans tous les cas. Une couverture se juge à la certitude qu’elle apporte, non au gain constaté.</span>');
      R.survol([{ nom: 'sans couverture', f: rien, col: C.s1, fv: function (y) { return fr(y, 2) + ' millions d’euros'; } }, { nom: 'à terme', f: terme, col: C.s2, fv: function (y) { return fr(y, 2) + ' millions d’euros'; } }, { nom: 'option', f: opt, col: C.s3, fv: function (y) { return fr(y, 2) + ' millions d’euros'; } }], { fx: function (x) { return fr(x, 3) + ' dollar'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- capacité d'emprunt immobilier (4.2.3.3) ---------- */
  G.capacite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'R', lab: 'Revenu mensuel net du ménage', min: 1500, max: 10000, step: 100, val: 4000, f: euro }, { k: 'i', lab: 'Taux du crédit', min: 0.8, max: 7, step: 0.1, val: 3.5, f: pct }, { k: 'n', lab: 'Durée', min: 10, max: 25, step: 1, val: 20, f: function (x) { return fr(x, 0) + ' ans'; } }, { k: 'e', lab: 'Part du revenu consacrée au prêt', min: 15, max: 35, step: 1, val: 35, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var m = v.R * v.e / 100, K = function (i) { var t = i / 1200; return m * (1 - Math.pow(1 + t, -12 * v.n)) / t / 1000; }, k0 = K(v.i), R = Repere(cad.hote, { x0: 0.8, x1: 7, y0: 0, y1: K(0.8) * 1.1, H: p.H || 380, g: 56, xt: [1, 2, 3, 4, 5, 6, 7], lx: 'taux du crédit, en %', ly: 'capital empruntable, en milliers d’euros', aria: 'Capital empruntable selon le taux du crédit' });
      R.aire(K, function () { return 0; }, 0.8, 7, C.s2, 0.08); R.courbe(K, 0.8, 7, { stroke: C.s2, 'stroke-width': 2.8 }); R.guide(v.i, k0, '', ''); R.point(v.i, k0, C.s1, 7); R.point(1, K(1), C.gris, 5); R.etiquette(1, K(1), 'à 1 % : ' + fr(K(1), 0), { dx: 9, dy: -7, col: C.gris });
      cad.cotes('<span><em>Mensualité</em> <b>' + euro(m) + '</b></span><span><em>Capital empruntable</em> <b>' + fr(k0, 0) + '\u00a0k€</b></span><span><em>Par rapport à un taux de 1 %</em> <b>' + signe(100 * (k0 / K(1) - 1), 0) + '\u00a0%</b></span><span><em>Coût du crédit</em> <b>' + fr(m * 12 * v.n / 1000 - k0, 0) + '\u00a0k€</b></span>'
        + '<span class="gc-regime">À mensualité égale, chaque point de taux en plus réduit le capital empruntable d’environ ' + fr(100 * (1 - K(v.i + 1) / k0), 0) + ' %. Les prix de l’immobilier devraient alors baisser d’autant pour que les mêmes ménages achètent les mêmes logements. Ils baissent en réalité peu et lentement : ce sont d’abord les ventes qui s’effondrent. Mensualités constantes, hors assurance et apport.</span>');
      R.survol([{ nom: 'capital', f: K, col: C.s2, fv: function (y) { return fr(y, 0) + ' k€'; } }], { fx: function (x) { return 'taux ' + pct(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- prix d'un call selon Black et Scholes (4.3.1.2) ---------- */
  G.blackScholes = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'S', lab: 'Cours du sous-jacent $S_{0}$', min: 50, max: 150, step: 1, val: 100, f: function (x) { return fr(x, 0); } }, { k: 'v', lab: 'Volatilité $σ$', min: 5, max: 80, step: 1, val: 25, f: function (x) { return pct(x, 0); } }, { k: 'T', lab: 'Durée restante $T$', min: 0.02, max: 2, step: 0.02, val: 1, f: function (x) { return x < 0.99 ? fr(12 * x, 1) + ' mois' : fr(x, 2) + (x >= 2 ? ' ans' : ' an'); } }, { k: 'r', lab: 'Taux sans risque $r$', min: 0, max: 8, step: 0.25, val: 3, f: function (x) { return pct(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var K = 100, r = v.r / 100, s = v.v / 100, d1 = function (S) { return (Math.log(S / K) + (r + s * s / 2) * v.T) / (s * Math.sqrt(v.T)); }, F = function (S) { var d = d1(S); return S * PhiN(d) - K * Math.exp(-r * v.T) * PhiN(d - s * Math.sqrt(v.T)); }, I = function (S) { return Math.max(0, S - K); }, c = F(v.S), D = PhiN(d1(v.S));
      var R = Repere(cad.hote, { x0: 50, x1: 150, y0: 0, y1: Math.max(65, 1.08 * c), H: p.H || 400, lx: 'cours du sous-jacent', ly: 'valeur du *call* de prix d’exercice 100'.replace(/\*/g, ''), aria: 'Prix d’un call européen selon le cours du sous-jacent' });
      R.aire(F, I, 50, 150, C.s3, 0.22); R.courbe(I, 50, 150, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 200); R.courbe(F, 50, 150, { stroke: C.s2, 'stroke-width': 2.8 }); R.segment(v.S - 16, c - 16 * D, v.S + 16, c + 16 * D, { stroke: C.s1, 'stroke-width': 2 }); R.point(v.S, c, C.s1, 6.5); R.etiquette(v.S, c, fr(c, 1), { dx: -9, dy: -10, anchor: 'end', gras: true, col: C.s1 });
      cad.legende([{ nom: 'prix de l’option', col: C.s2 }, { nom: 'valeur à l’échéance', col: C.gris, tirets: true }, { nom: 'tangente, pente Δ', col: C.s1 }, { nom: 'valeur temps', col: C.s3 }]);
      cad.cotes('<span><em>Prix du call</em> <b>' + fr(c, 2) + '</b></span><span><em>Delta</em> <b>' + fr(D, 2) + '</b></span><span><em>Valeur temps</em> <b>' + fr(c - I(v.S), 2) + '</b></span><span><em>Put de même exercice</em> <b>' + fr(c - v.S + K * Math.exp(-r * v.T), 2) + '</b></span><span><em>Pour un point de volatilité de plus</em> <b>+' + fr(v.S * phi(d1(v.S)) * Math.sqrt(v.T) / 100, 2) + '</b></span>'
        + '<span class="gc-regime">Le prix dépend de la volatilité, pas du rendement attendu du titre. L’acheteur profite des fortes hausses et sa perte est limitée à la prime : l’incertitude lui est donc favorable. La valeur temps est la plus grande quand le cours est proche du prix d’exercice, et disparaît à l’échéance. Le delta indique combien de titres détenir pour couvrir une option vendue.</span>');
      R.survol([{ nom: 'prix', f: F, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'à l’échéance', f: I, col: C.gris, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return 'cours ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- appels de marge sur un contrat à terme (4.3.2.1) ---------- */
  G.marge = function (zone, p) {
    var cad = Cadre(zone), graine = 8;
    var v = cad.curseurs([
      { k: 'v', lab: 'Volatilité annuelle du sous-jacent', min: 5, max: 60, step: 1, val: 25, f: function (x) { return pct(x, 0); } }, { k: 'm', lab: 'Marge initiale, en % du contrat', min: 3, max: 30, step: 1, val: 10, f: function (x) { return pct(x, 0); } }, { k: 'd', lab: 'Tendance sur la période', min: -30, max: 30, step: 2, val: -10, f: function (x) { return signe(x, 0) + '\u00a0%'; } }, { k: 'g', lab: 'Scénario simulé', min: 1, max: 20, step: 1, val: 9, f: function (x) { return 'n°\u00a0' + x; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(100 + v.g), S = 100, M = v.m, mn = 0.75 * v.m, verse = v.m, P = [[0, M]], A = [], t, cum = v.m, dt = 1 / 252, hi = v.m * 2.2, n = 60;
      for (t = 1; t <= n; t++) { var S1 = S * Math.exp((v.d / 100) / n + v.v / 100 * Math.sqrt(dt) * h.n()); M += S1 - S; S = S1; P.push([t, M]); if (M < mn) { A.push([t, M]); verse += v.m - M; M = v.m; P.push([t, M]); } }
      hi = Math.max(hi, Math.max.apply(null, P.map(function (q) { return q[1]; })) * 1.1); var lo = Math.min(0, Math.min.apply(null, P.map(function (q) { return q[1]; })) * 1.2);
      var R = Repere(cad.hote, { x0: 0, x1: n, y0: lo, y1: hi, H: p.H || 380, lx: 'jours de bourse', ly: 'dépôt de garantie, pour un contrat de 100', aria: 'Évolution simulée du dépôt de garantie d’un acheteur de contrat à terme' });
      R.segment(0, v.m, n, v.m, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }); R.segment(0, mn, n, mn, { stroke: C.s1, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }); R.chemin(P, { stroke: C.s2, 'stroke-width': 2.4 }); A.forEach(function (q) { R.point(q[0], q[1], C.s1, 5.5); });
      cad.legende([{ nom: 'dépôt', col: C.s2 }, { nom: 'marge initiale', col: C.gris, tirets: true }, { nom: 'marge de maintien', col: C.s1, tirets: true }]);
      var g = S - 100; cad.cotes('<span><em>Cours final</em> <b>' + fr(S, 1) + '</b></span><span><em>Appels de marge</em> <b>' + A.length + '</b></span><span><em>Total versé</em> <b>' + fr(verse, 1) + '</b></span><span><em>Résultat</em> <b>' + signe(g, 1) + '</b>, soit ' + signe(100 * g / v.m, 0) + '\u00a0% de la mise initiale</span>'
        + '<span class="gc-regime">Avec une marge de ' + v.m + ' %, une variation d’un pour cent du cours représente ' + fr(100 / v.m, 0) + ' % de la mise : c’est l’effet de levier. Chaque soir, la perte est prélevée sur le dépôt ; au-dessous de la marge de maintien, il faut le reconstituer aussitôt, sinon la position est fermée. Ce mécanisme protège la chambre de compensation, mais il peut contraindre à vendre au pire moment un acteur solvable à court de liquidités. Cours simulés, marge de maintien aux trois quarts de la marge initiale.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- swap de taux d'intérêt (4.3.2.2) ---------- */
  G.swap = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'f', lab: 'Taux fixe du *swap*'.replace(/\*/g, ''), min: 0, max: 6, step: 0.05, val: 2.5, f: function (x) { return pct(x, 2); } }, { k: 'a', lab: 'Taux variable au départ', min: 0, max: 6, step: 0.1, val: 2, f: pct }, { k: 'd', lab: 'Hausse du taux variable par an', min: -1, max: 1, step: 0.05, val: 0.25, f: function (x) { return signe(x, 2) + '\u00a0pt'; } }, { k: 'N', lab: 'Notionnel', min: 1, max: 100, step: 1, val: 10, f: function (x) { return uni(x, 0, 'million', 'd’euros'); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = 8, L = [], k, tot = 0, va = 0, ac = 1; for (k = 0; k < T; k++) { var r = Math.max(-0.5, v.a + v.d * k), x = v.N * 10 * (r - v.f); ac /= 1 + r / 100; L.push([r, x]); tot += x; va += x * ac; }
      var m = Math.max.apply(null, L.map(function (q) { return Math.abs(q[1]); }).concat([v.N * 5])) * 1.15, R = Repere(cad.hote, { x0: 0, x1: T, y0: -m, y1: m, H: p.H || 380, g: 62, xt: false, ly: 'solde reçu par le payeur du taux fixe, en milliers d’euros', aria: 'Flux nets d’un swap de taux d’intérêt' });
      L.forEach(function (q, i) { var y = q[1], c = y >= 0 ? VERT3 : C.s1; el('rect', { x: R.X(i + 0.18), y: R.Y(Math.max(0, y)), width: R.X(0.64) - R.X(0), height: Math.max(1.2, Math.abs(R.Y(y) - R.Y(0))), fill: c, 'fill-opacity': 0.82 }, R.svg); R.etiquette(i + 0.5, y, signe(y, 0), { dy: y >= 0 ? -6 : 17, anchor: 'middle', taille: 12, gras: true }); R.etiquette(i + 0.5, -m, 'an ' + (i + 1), { dy: 18, anchor: 'middle', taille: 12, fond: false, col: C.gris }); });
      var eq = L.reduce(function (s, q, i) { return s; }, 0), num = 0, den = 0; ac = 1; L.forEach(function (q) { ac /= 1 + q[0] / 100; num += q[0] * ac; den += ac; }); eq = num / den;
      cad.cotes('<span><em>Total des soldes</em> <b>' + signe(tot, 0) + '\u00a0k€</b></span><span><em>Valeur actuelle</em> <b>' + signe(va, 0) + '\u00a0k€</b></span><span><em>Taux fixe d’équilibre</em> <b>' + pct(eq, 2) + '</b></span><span><em>Coût réel de l’emprunt couvert</em> <b>' + pct(v.f, 2) + '</b> chaque année</span>'
        + '<span class="gc-regime">Une entreprise endettée à taux variable paie le taux fixe et reçoit le taux variable : ce qu’elle gagne ou perd sur le contrat compense exactement la variation de ses intérêts. Seul le solde est versé, jamais le notionnel. Le taux fixe d’équilibre est la moyenne actualisée des taux variables attendus : à ce prix, le contrat ne vaut rien au départ. ' + (va < -1 ? 'Ici, le payeur du taux fixe a payé trop cher sa sécurité.' : (va > 1 ? 'Ici, la hausse des taux lui donne raison.' : '')) + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- titrisation et tranches (4.3.2.3) ---------- */
  G.titrisation = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'd', lab: 'Probabilité de défaut d’un prêt', min: 1, max: 25, step: 0.5, val: 5, f: pct }, { k: 'c', lab: 'Corrélation entre les emprunteurs', min: 0, max: 0.7, step: 0.02, val: 0.1, f: function (x) { return fr(x, 2); } }, { k: 'g', lab: 'Perte en cas de défaut', min: 20, max: 100, step: 5, val: 60, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    var TR = [['tranche exposée aux premières pertes', 0, 3], ['tranche intermédiaire', 3, 10], ['tranche prioritaire', 10, 100]];
    function inv(q) { var a = -7, b = 7, i; for (i = 0; i < 50; i++) { var m = (a + b) / 2; if (PhiN(m) < q) a = m; else b = m; } return (a + b) / 2; }
    function dessiner() {
      cad.vider();
      var c = Math.max(v.c, 0.0005), k = inv(v.d / 100), N = 4000, H = new Array(41).fill(0), E = [0, 0, 0], T = [0, 0, 0], i; // un grand portefeuille : modèle à un facteur (Vasicek)
      for (i = 0; i < N; i++) { var z = inv((i + 0.5) / N), pz = PhiN((k - Math.sqrt(c) * z) / Math.sqrt(1 - c)), L = v.g * pz; H[Math.min(40, Math.floor(L))]++; TR.forEach(function (t, j) { var x = Math.max(0, Math.min(1, (L - t[1]) / (t[2] - t[1]))); E[j] += x / N; if (x > 0.0001) T[j] += 1 / N; }); }
      var P = H.map(function (x) { return 100 * x / N; }), hi = Math.max.apply(null, P) * 1.12, R = Repere(cad.hote, { x0: 0, x1: 30, y0: 0, y1: hi, H: p.H || 380, lx: 'pertes du portefeuille, en %', ly: 'probabilité, en %', aria: 'Distribution des pertes d’un portefeuille de prêts et tranches' }), col = [C.s1, C.s3, C.s2];
      TR.forEach(function (t, j) { R.aire(function () { return hi; }, function () { return 0; }, t[1], Math.min(30, t[2]), col[j], 0.1); });
      P.forEach(function (y, x) { if (x < 30 && y > 0) el('rect', { x: R.X(x) + 1, y: R.Y(y), width: Math.max(1, R.X(x + 1) - R.X(x) - 2), height: R.Y(0) - R.Y(y), fill: x < 3 ? col[0] : (x < 10 ? col[1] : col[2]), 'fill-opacity': 0.85 }, R.svg); });
      cad.legende(TR.map(function (t, j) { return { nom: t[0] + ' (' + t[1] + '-' + t[2] + ' %)', col: col[j] }; }));
      cad.cotes('<span><em>Perte moyenne du portefeuille</em> <b>' + pct(v.d * v.g / 100) + '</b></span>' + TR.map(function (t, j) { return '<span><em>' + ['Premières pertes', 'Intermédiaire', 'Prioritaire'][j] + '</em> touchée <b>' + (100 * T[j] < 0.05 ? 'presque jamais' : pct(100 * T[j], 100 * T[j] < 10 ? 1 : 0) + ' du temps') + '</b>, perte moyenne ' + pct(100 * E[j], 100 * E[j] < 1 ? 2 : 0) + '</span>'; }).join('')
        + '<span class="gc-regime">Le découpage ne supprime aucune perte, il la répartit. Tant que les défauts sont indépendants, la tranche prioritaire paraît sans risque. Augmentez la corrélation : la perte moyenne ne change pas, mais les cas extrêmes se multiplient et atteignent les tranches jugées sûres. Une baisse générale des prix du logement, comme aux États-Unis à partir de 2006, fait défaillir les emprunteurs ensemble. Modèle à un facteur, grand nombre de prêts identiques.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- frais de gestion et performance nette (4.3.3.1) ---------- */
  G.frais = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Performance brute annuelle', min: 0, max: 20, step: 0.5, val: 9, f: pct }, { k: 'f', lab: 'Frais de gestion', min: 0, max: 3, step: 0.1, val: 2, f: pct }, { k: 's', lab: 'Commission sur les gains', min: 0, max: 30, step: 1, val: 20, f: function (x) { return pct(x, 0); } }, { k: 'n', lab: 'Durée du placement', min: 1, max: 30, step: 1, val: 20, f: function (x) { return fr(x, 0) + (x > 1 ? ' ans' : ' an'); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var r = v.r / 100, net = function () { var g = (1 + r) * (1 - v.f / 100) - 1; return g > 0 ? g * (1 - v.s / 100) : g; }, rn = net(), b = function (t) { return 100 * Math.pow(1 + r, t); }, n = function (t) { return 100 * Math.pow(1 + rn, t); }, ri = (1 + r) * 0.998 - 1, ind = function (t) { return 100 * Math.pow(1 + ri, t); };
      var R = Repere(cad.hote, { x0: 0, x1: v.n, y0: 0, y1: Math.max(120, b(v.n) * 1.08), H: p.H || 380, g: 56, lx: 'années', ly: 'valeur d’un placement de 100 euros', aria: 'Valeur d’un placement avant et après frais' });
      R.aire(b, n, 0, v.n, C.s1, 0.2); R.courbe(b, 0, v.n, { stroke: C.gris, 'stroke-width': 2 }); R.courbe(ind, 0, v.n, { stroke: C.s2, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }); R.courbe(n, 0, v.n, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: 'avant frais', col: C.gris }, { nom: 'fonds indiciel à 0,2 % de frais', col: C.s2, tirets: true }, { nom: 'après frais du fonds', col: C.s1 }]);
      var gb = b(v.n) - 100, gn = n(v.n) - 100, al = 100 * ((v.s < 100 ? (ri / (1 - v.s / 100) + 1) / (1 - v.f / 100) - 1 : 0) - r);
      cad.cotes('<span><em>Performance nette</em> <b>' + pct(100 * rn) + '</b> par an</span><span><em>Valeur finale</em> <b>' + euro(n(v.n)) + '</b> au lieu de ' + euro(b(v.n)) + '</span><span><em>Part du gain prélevée</em> <b>' + (gb > 0.5 ? pct(Math.min(999, 100 * (1 - gn / gb)), 0) : 'sans objet') + '</b></span><span><em>Surperformance brute nécessaire pour égaler l’indice</em> <b>' + fr(Math.max(0, al), 1) + ' points</b> par an</span>'
        + '<span class="gc-regime">Des frais de « 2 et 20 » paraissent modestes, mais ils se composent chaque année : sur une longue durée, ils absorbent une grande partie du gain. Le gérant doit battre le marché de plusieurs points, tous les ans, pour que son client fasse aussi bien qu’avec un fonds indiciel. La commission est asymétrique, puisqu’il partage les gains et non les pertes, ce qui peut l’inciter à prendre plus de risque.</span>');
      R.survol([{ nom: 'avant frais', f: b, col: C.gris, fv: euro }, { nom: 'indiciel', f: ind, col: C.s2, fv: euro }, { nom: 'après frais', f: n, col: C.s1, fv: euro }], { fx: function (x) { return 'année ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- attaque d'une chaîne de blocs (4.4.1.2) ---------- */
  G.attaque = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([{ k: 'q', lab: 'Part de la puissance de calcul de l’attaquant $q$', min: 1, max: 60, step: 1, val: 10, f: function (x) { return pct(x, 0); } }, { k: 'z', lab: 'Confirmations attendues $z$', min: 1, max: 20, step: 1, val: 6, f: function (x) { return fr(x, 0); } }], dessiner);
    function naka(q, z) { if (q >= 0.5) return 1; var P = 1 - q, l = z * q / P, s = 1, po = Math.exp(-l), k; for (k = 0; k <= z; k++) { if (k) po *= l / k; s -= po * (1 - Math.pow(q / P, z - k)); } return Math.max(0, Math.min(1, s)); }
    function dessiner() {
      cad.vider();
      var q = v.q / 100, lg = function (x) { return Math.log(Math.max(x, 1e-9)) / Math.LN10; }, R = Repere(cad.hote, { x0: 1, x1: 20, y0: -8, y1: 0.3, H: p.H || 390, g: 66, xt: [1, 5, 10, 15, 20], yt: [-8, -6, -4, -2, 0], fy: function (t) { return t === 0 ? '1' : (t === -2 ? '1 %' : (t === -4 ? '0,01 %' : (t === -6 ? '1 sur 10⁶' : '1 sur 10⁸'))); }, lx: 'confirmations attendues avant de livrer', ly: 'probabilité de succès (échelle logarithmique)', aria: 'Probabilité de succès d’une attaque selon le nombre de confirmations' });
      [0.1, 0.2, 0.3, 0.4].forEach(function (s, i) { var P = [], z; for (z = 1; z <= 20; z++) P.push([z, lg(naka(s, z))]); R.chemin(P, { stroke: C.pale, 'stroke-width': 1.3 }); var j = P.filter(function (t) { return t[1] > -7.8; }).pop(); R.etiquette(j[0], j[1], fr(100 * s, 0) + ' %', { dx: -6, dy: -7, anchor: 'end', taille: 12, col: C.gris }); });
      var A = [], z; for (z = 1; z <= 20; z++) A.push([z, lg(naka(q, z))]); R.chemin(A, { stroke: C.s1, 'stroke-width': 2.8 }); var y = naka(q, v.z); R.point(v.z, Math.max(-8, lg(y)), C.s1, 7);
      var bes = null; for (z = 1; z <= 400; z++) if (naka(q, z) < 0.001) { bes = z; break; }
      cad.cotes('<span><em>Probabilité de succès</em> <b>' + (y > 0.0001 ? pct(100 * y, y > 0.01 ? 1 : 3) : 'une sur ' + fr(Math.round(1 / Math.max(y, 1e-15)), 0)) + '</b></span><span><em>Confirmations pour passer sous 0,1 %</em> <b>' + (bes || 'aucun nombre ne suffit') + '</b></span>' + (q < 0.5 ? '<span><em>Rattraper un retard de ' + v.z + ' bloc' + (v.z > 1 ? 's' : '') + '</em> <b>' + (Math.pow(q / (1 - q), v.z) > 1e-4 ? pct(100 * Math.pow(q / (1 - q), v.z), 2) : 'une chance sur ' + fr(Math.pow((1 - q) / q, v.z), 0)) + '</b></span>' : '')
        + '<span class="gc-regime">' + (q >= 0.5 ? 'L’attaquant contrôle la moitié du calcul : il finit toujours par rattraper la chaîne honnête et peut effacer ses propres paiements.' : 'Chaque confirmation supplémentaire réduit fortement les chances de l’attaquant. Six suffisent contre un attaquant modeste, mais il en faut beaucoup plus s’il approche de la moitié du calcul.') + ' La sécurité dépend donc du nombre et de l’indépendance des mineurs, et une petite cryptomonnaie peut être attaquée à faible coût. Calcul de Nakamoto (2008).</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- échange décentralisé à produit constant (4.4.2.3) ---------- */
  G.piscine = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'L', lab: 'Réserve initiale de la piscine', min: 10, max: 1000, step: 10, val: 100, f: function (x) { return fr(x, 0) + '\u00a0ETH'; } }, { k: 'a', lab: 'Achat', min: 1, max: 60, step: 1, val: 20, f: function (x) { return fr(x, 0) + '\u00a0ETH'; } }, { k: 'f', lab: 'Commission', min: 0, max: 1, step: 0.05, val: 0.3, f: function (x) { return pct(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P0 = 2000, X = v.L, Y = X * P0, k = X * Y, a = Math.min(v.a, X * 0.95), X1 = X - a, Y1 = k / X1, pay = (Y1 - Y) / (1 - v.f / 100), moy = pay / a, P1 = Y1 / X1, f = function (x) { return k / x / 1000; }, xm = X * 2, ym = Math.min(f(X1) * 1.25, f(X * 0.2)), R = Repere(cad.hote, { x0: 0, x1: xm, y0: 0, y1: Math.max(ym, Y / 1000 * 2), H: p.H || 400, g: 60, lx: 'ether dans la piscine', ly: 'dollars dans la piscine, en milliers', aria: 'Courbe à produit constant d’une piscine de liquidité' });
      R.courbe(f, xm / 200, xm, { stroke: C.s2, 'stroke-width': 2.8 }, 600); R.segment(X, Y / 1000, X1, Y / 1000, { stroke: C.gris, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }); R.segment(X1, Y / 1000, X1, Y1 / 1000, { stroke: C.s1, 'stroke-width': 3 }); R.point(X, Y / 1000, C.encre, 6); R.point(X1, Y1 / 1000, C.s1, 6.5); R.etiquette(X, Y / 1000, 'avant', { dx: 9, dy: -8, gras: true }); R.etiquette(X1, Y1 / 1000, 'après', { dx: 10, dy: -6, gras: true, col: C.s1 });
      var ratio = P1 / P0, pi = 100 * (2 * Math.sqrt(ratio) / (1 + ratio) - 1);
      cad.cotes('<span><em>Prix avant l’achat</em> <b>' + fr(P0, 0) + '\u00a0$</b></span><span><em>Prix moyen payé</em> <b>' + fr(moy, 0) + '\u00a0$</b>, soit ' + signe(100 * (moy / P0 - 1), 1) + '\u00a0%</span><span><em>Prix après l’achat</em> <b>' + fr(P1, 0) + '\u00a0$</b></span><span><em>Manque à gagner des apporteurs si ce prix se maintient</em> <b>' + pct(-pi, 1) + '</b></span>'
        + '<span class="gc-regime">Aucun carnet d’ordres : le contrat impose que le produit des deux réserves reste constant. Acheter raréfie l’ether et fait monter son prix. Plus l’achat est gros par rapport à la piscine, plus le prix s’écarte du cours : une grande réserve limite cet écart. Ceux qui apportent les jetons touchent les commissions, mais ils gagnent moins qu’en les conservant quand le prix varie. Cours de départ de 2 000 dollars, valeur illustrative.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 6, lot 1 (22 décembre 2026) ====================== */

  /* ---------- droits de douane le long d'une chaîne de valeur (6.1.1.2) ---------- */
  G.chaine = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Droit de douane à chaque frontière $τ$', min: 0, max: 30, step: 0.5, val: 5, f: pct }, { k: 'n', lab: 'Nombre d’étapes $n$', min: 1, max: 12, step: 1, val: 5, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var t = v.t / 100, s = function (n, u) { return u < 1e-9 ? 0 : 100 * ((1 + u) * (Math.pow(1 + u, n) - 1) / (n * u) - 1); }, hi = Math.max(10, s(12, t) * 1.12), R = Repere(cad.hote, { x0: 0.4, x1: 12.6, y0: 0, y1: hi, H: p.H || 370, xt: [1, 2, 4, 6, 8, 10, 12], lx: 'nombre d’étapes de fabrication', ly: 'surcoût payé par l’acheteur final, en %', aria: 'Surcoût cumulé des droits de douane selon la longueur de la chaîne de valeur' }), k;
      for (k = 1; k <= 12; k++) el('rect', { x: R.X(k - 0.32), y: R.Y(s(k, t)), width: R.X(0.64) - R.X(0), height: Math.max(0.5, R.Y(0) - R.Y(s(k, t))), fill: k === v.n ? C.s1 : C.s2, 'fill-opacity': k === v.n ? 0.95 : 0.35 }, R.svg);
      R.segment(0.4, v.t, 12.6, v.t, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.etiquette(0.5, v.t, 'droit nominal', { dy: -6 }); R.etiquette(v.n, s(v.n, t), pct(s(v.n, t)), { dy: -7, anchor: 'middle', gras: true, col: C.s1 });
      cad.cotes('<span><em>Surcoût final</em> <b>' + pct(s(v.n, t)) + '</b></span><span><em>Rapport au droit nominal</em> <b>' + (v.t ? '× ' + fr(s(v.n, t) / v.t, 1) : 'sans objet') + '</b></span><span><em>Avec un droit réduit de moitié</em> <b>' + pct(s(v.n, t / 2)) + '</b></span><span class="gc-regime">Chaque frontière taxe la valeur totale du produit, y compris ce qui a déjà été taxé. Un droit modeste devient donc lourd pour un bien fabriqué en plusieurs pays. L’inverse est vrai aussi : la baisse des droits après 1990 a fortement encouragé la dispersion de la production, et leur relèvement pousse à raccourcir les chaînes. Chaque étape ajoute une valeur égale.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le modèle de Melitz (6.1.3.2) ---------- */
  G.melitz = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Coût de transport $τ$', min: 1, max: 2, step: 0.05, val: 1.2, f: function (x) { return fr(x, 2); } }, { k: 'x', lab: 'Coût fixe d’exportation, rapporté au coût fixe intérieur', min: 0.5, max: 5, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }, { k: 'w', lab: 'Concurrence sur le marché intérieur', min: 0.6, max: 1.8, step: 0.05, val: 1, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = 4, f = 10, B0 = 10 / v.w, d = function (z) { return B0 * z - f; }, e = function (z) { return B0 * Math.pow(v.t, 1 - s) * z - v.x * f; }, zd = f / B0, ze = v.x * f / (B0 * Math.pow(v.t, 1 - s)), X1 = Math.max(8, Math.min(20, ze * 1.5)), k = 4.25 / (s - 1), G_ = function (z) { return Math.pow(zd / z, k); };
      var tot = function (z) { return Math.max(d(z), 0) + Math.max(e(z), 0); }, R = Repere(cad.hote, { x0: 0, x1: X1, y0: -Math.max(22, v.x * f * 1.1), y1: tot(X1) * 1.05, H: p.H || 400, xt: false, lx: 'productivité de l’entreprise', ly: 'profit', yt: [0], aria: 'Profits intérieur et à l’exportation selon la productivité' });
      R.aire(function () { return tot(X1) * 1.05; }, function () { return -60; }, 0, zd, C.s1, 0.09); R.aire(function () { return tot(X1) * 1.05; }, function () { return -60; }, Math.min(X1, ze), X1, VERT3, 0.1);
      R.courbe(d, 0, X1, { stroke: C.s2, 'stroke-width': 2.4 }, 2); R.courbe(e, 0, X1, { stroke: C.s3, 'stroke-width': 2.4 }, 2); R.courbe(tot, zd, X1, { stroke: C.encre, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, 300); R.point(zd, 0, C.s2, 6); if (ze < X1) R.point(ze, 0, C.s3, 6);
      R.etiquette(zd, 0, 'survie', { dy: 20, anchor: 'middle', gras: true, col: C.s2 }); if (ze < X1) R.etiquette(ze, 0, 'exportation', { dy: 20, anchor: 'middle', gras: true, col: C.s3 });
      cad.legende([{ nom: 'profit intérieur', col: C.s2 }, { nom: 'profit à l’exportation', col: C.s3 }, { nom: 'profit total', col: C.encre, tirets: true }]);
      var rap = Math.pow(ze / zd, 1 / (s - 1));
      cad.cotes('<span><em>Seuil d’exportation rapporté au seuil de survie</em> <b>' + fr(rap, 2) + '</b></span><span><em>Part des entreprises actives qui exportent</em> <b>' + (ze > zd ? pct(100 * G_(ze), 0) : '100\u00a0%') + '</b></span><span class="gc-regime">' + (ze <= zd ? 'Exporter coûte si peu que toutes les entreprises actives le font : le modèle ne distingue plus deux groupes.' : 'Les moins productives disparaissent, les moyennes ne vendent que dans leur pays, et seules les meilleures exportent.') + ' Lorsque le commerce s’ouvre, les exportateurs embauchent et font monter les salaires, et des concurrents étrangers arrivent : déplacez le curseur de la concurrence pour voir le seuil de survie s’élever. La productivité moyenne augmente sans qu’aucune entreprise ne progresse, par simple sélection. Élasticité de la demande de 4 ; répartition de Pareto illustrative.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- l'équation de gravité (6.1.3.3) ---------- */
  G.gravite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'e', lab: 'Élasticité du commerce à la distance', min: 0, max: 2, step: 0.1, val: 1, f: function (x) { return '−' + fr(x, 1); } }, { k: 'd', lab: 'Distance du partenaire', min: 300, max: 15000, step: 100, val: 6000, f: function (x) { return fr(x, 0) + '\u00a0km'; } }, { k: 'y', lab: 'PIB du partenaire, en % du PIB mondial', min: 0.5, max: 26, step: 0.5, val: 5, f: pct }, { k: 'f', lab: 'Coût de la frontière, en équivalent tarifaire', min: 0, max: 60, step: 5, val: 20, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var th = 5, b = Math.pow(1 + v.f / 100, -th), T = function (d) { return 100 * v.y / 5 * Math.pow(d / 1000, -v.e) * b; }, T0 = function (d) { return 100 * v.y / 5 * Math.pow(d / 1000, -v.e); }, hi = Math.max(T0(600), T(v.d)) * 1.05, R = Repere(cad.hote, { x0: 0, x1: 15000, y0: 0, y1: hi, H: p.H || 380, g: 54, lx: 'distance entre les deux pays, en kilomètres', ly: 'commerce bilatéral, indice', aria: 'Commerce bilatéral selon la distance' });
      R.courbe(T0, 300, 15000, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 400); R.courbe(T, 300, 15000, { stroke: C.s2, 'stroke-width': 2.8 }, 400); R.guide(v.d, T(v.d), '', null); R.point(v.d, T(v.d), C.s1, 6.5);
      cad.legende([{ nom: 'commerce prévu', col: C.s2 }, { nom: 'sans coût de frontière', col: C.gris, tirets: true }]);
      cad.cotes('<span><em>Commerce prévu</em> <b>' + fr(T(v.d), 1) + '</b></span><span><em>Si la distance double</em> <b>' + signe(100 * (Math.pow(2, -v.e) - 1), 0) + '\u00a0%</b></span><span><em>Si le partenaire double de taille</em> <b>+100\u00a0%</b></span><span><em>Effet de la frontière</em> <b>' + signe(100 * (b - 1), 0) + '\u00a0%</b></span><span class="gc-regime">Le commerce est proportionnel à la taille des deux économies et diminue avec la distance, avec une élasticité proche de un dans la plupart des études. La distance ne mesure pas que le transport : elle résume aussi les différences de langue, de droit et de confiance. L’équation donne l’échange attendu entre deux pays, et permet donc d’évaluer un accord ou une sortie de l’Union par l’écart observé. Élasticité du commerce aux coûts de 5.</span>');
      R.survol([{ nom: 'prévu', f: T, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'sans frontière', f: T0, col: C.gris, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return fr(x, 0) + ' km'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- droit de douane optimal d'un grand pays (6.2.1.1) ---------- */
  G.douaneOptimale = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'e', lab: 'Élasticité de l’offre étrangère $ε^{*}$', min: 0.5, max: 20, step: 0.5, val: 4, f: function (x) { return fr(x, 1); } }, { k: 'm', lab: 'Élasticité de la demande d’importations', min: 0.5, max: 6, step: 0.5, val: 2, f: function (x) { return fr(x, 1); } }, { k: 't', lab: 'Droit appliqué $τ$', min: 0, max: 100, step: 1, val: 10, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      // demande M = p^-m, offre X = p*^e ; équilibre p* = (1+t)^(-m/(m+e))
      var ps = function (t) { return Math.pow(1 + t, -v.m / (v.m + v.e)); }, Q = function (t) { return Math.pow(ps(t), v.e); }, W = function (t) { var a = ps(t), pd = a * (1 + t), cs = Math.abs(v.m - 1) < 0.01 ? -Math.log(pd) : (1 - Math.pow(pd, 1 - v.m)) / (1 - v.m); return 100 * (cs + t * a * Q(t)); }, X = function (t) { return 100 * (Math.pow(ps(t), v.e + 1) - 1) / (v.e + 1); };
      var t = v.t / 100, to = 1 / v.e, wm = W(Math.min(1, to)), lo = Math.min(X(1), W(1)) * 1.05, R = Repere(cad.hote, { x0: 0, x1: 100, y0: lo, y1: Math.max(4, wm * 1.6), H: p.H || 390, lx: 'droit de douane, en %', ly: 'variation du bien-être, en % des importations initiales', aria: 'Bien-être national, étranger et mondial selon le droit de douane' });
      R.courbe(function (x) { return W(x / 100); }, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }); R.courbe(function (x) { return X(x / 100); }, 0, 100, { stroke: C.s1, 'stroke-width': 2.2 }); R.courbe(function (x) { return W(x / 100) + X(x / 100); }, 0, 100, { stroke: C.encre, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      if (to <= 1) { R.point(100 * to, wm, C.encre, 5.5); R.etiquette(100 * to, wm, 'optimum ' + pct(100 * to, 0), { dy: -11, anchor: 'middle', gras: true }); } R.point(v.t, W(t), C.s2, 6.5); R.point(v.t, X(t), C.s1, 6);
      cad.legende([{ nom: 'pays qui taxe', col: C.s2 }, { nom: 'pays exportateurs', col: C.s1 }, { nom: 'monde', col: C.encre, tirets: true }]);
      cad.cotes('<span><em>Droit optimal</em> <b>' + pct(100 * to, 0) + '</b></span><span><em>Gain national</em> <b>' + signe(W(t), 1) + '\u00a0%</b></span><span><em>Perte des exportateurs</em> <b>' + signe(X(t), 1) + '\u00a0%</b></span><span><em>Part du droit payée à l’étranger</em> <b>' + (t ? pct(100 * (1 - ps(t)) / (ps(t) * t), 0) : 'sans objet') + '</b></span><span class="gc-regime">En achetant moins, un grand pays fait baisser le prix mondial : une partie du droit est payée par les exportateurs étrangers. Ce gain disparaît si le droit est trop élevé, et il est toujours inférieur à la perte des autres pays. Si ces derniers ripostent, tout le monde perd. Plus l’offre étrangère est élastique, plus le droit optimal est faible ; il est nul pour un petit pays.</span>');
      R.survol([{ nom: 'pays qui taxe', f: function (x) { return W(x / 100); }, col: C.s2, fv: function (y) { return signe(y, 1); } }, { nom: 'exportateurs', f: function (x) { return X(x / 100); }, col: C.s1, fv: function (y) { return signe(y, 1); } }], { fx: function (x) { return 'droit ' + pct(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- union douanière : création et détournement (6.2.3.1) ---------- */
  G.union = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Droit de douane initial $t$', min: 5, max: 45, step: 1, val: 25, f: euro }, { k: 'p', lab: 'Prix du partenaire $P_{P}$', min: 30, max: 75, step: 1, val: 42, f: euro }, { k: 's', lab: 'Sensibilité des importations au prix', min: 0.3, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var W = 30, P0 = W + v.t, Pp = Math.max(W, v.p), M = function (x) { return Math.max(0, v.s * (90 - x)); }, m0 = M(P0), ok = Pp < P0, m1 = ok ? M(Pp) : m0, cr = ok ? (P0 - Pp) * (m1 - m0) / 2 : 0, de = ok ? (Pp - W) * m0 : 0, X1 = Math.max(60, Math.ceil(v.s * 65 / 10) * 10);
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 20, y1: 95, H: p.H || 410, lx: 'importations', ly: 'prix, en euros', aria: 'Effets d’une union douanière sur les importations' });
      if (ok) { R.aire(function (q) { return 90 - q / v.s; }, function () { return Pp; }, m0, m1, VERT3, 0.4); R.aire(function () { return Pp; }, function () { return W; }, 0, m0, C.s1, 0.3); }
      R.courbe(function (q) { return 90 - q / v.s; }, 0, X1, { stroke: C.encre, 'stroke-width': 2.4 }, 2); [[W, 'reste du monde ' + fr(W, 0) + ' €', C.gris], [P0, 'reste du monde, droit compris ' + fr(P0, 0) + ' €', C.s3], [Pp, 'partenaire ' + fr(Pp, 0) + ' €', C.s2]].forEach(function (l) { R.segment(0, l[0], X1, l[0], { stroke: l[2], 'stroke-width': 1.8, 'stroke-dasharray': l[2] === C.s2 ? 'none' : '6 4' }); R.etiquette(X1, l[0], l[1], { dy: -6, anchor: 'end', taille: 12, col: l[2] }); });
      R.point(m0, P0, C.s3, 6); if (ok) R.point(m1, Pp, C.s2, 6.5);
      cad.legende([{ nom: 'création de commerce', col: VERT3 }, { nom: 'détournement de commerce', col: C.s1 }]);
      cad.cotes('<span><em>Importations</em> <b>' + fr(m0, 0) + '</b> avant, <b>' + fr(m1, 0) + '</b> après</span><span><em>Création</em> <b>+' + fr(cr, 0) + '</b></span><span><em>Détournement</em> <b>−' + fr(de, 0) + '</b></span><span><em>Bien-être</em> <b>' + signe(cr - de, 0) + '</b></span><span class="gc-regime">' + (!ok ? 'Le partenaire reste plus cher que le reste du monde, même taxé : l’union ne change rien.' : (cr > de ? 'L’union améliore le bien-être : les achats supplémentaires valent plus que le surcoût des anciennes importations.' : 'L’union réduit le bien-être : le pays achète désormais plus cher à son partenaire ce qu’il obtenait à bas prix ailleurs, et l’État perd les droits de douane.')) + ' Une union est d’autant plus favorable que les droits de départ étaient élevés, que le partenaire est efficace et que la demande réagit aux prix. Abaisser les droits envers le reste du monde réduit le détournement.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- dynamique de la position extérieure (6.3.1.1) ---------- */
  G.positionExterieure = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Position extérieure de départ, en % du PIB', min: -150, max: 100, step: 5, val: -50, f: function (x) { return signe(x, 0) + '\u00a0%'; } }, { k: 'r', lab: 'Rendement $r$', min: 0, max: 8, step: 0.25, val: 3, f: function (x) { return pct(x, 2); } }, { k: 'g', lab: 'Croissance du PIB en valeur $g$', min: 0, max: 8, step: 0.25, val: 4, f: function (x) { return pct(x, 2); } }, { k: 'z', lab: 'Solde hors revenus $z$, en % du PIB', min: -6, max: 6, step: 0.25, val: -1.5, f: function (x) { return signe(x, 2) + '\u00a0%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var k = (1 + v.r / 100) / (1 + v.g / 100), b = v.b, P = [[0, b]], t; for (t = 1; t <= 40; t++) { b = k * b + v.z; P.push([t, b]); }
      var lim = Math.abs(1 - k) > 1e-6 ? v.z / (1 - k) : null, zs = -(k - 1) * v.b, vals = P.map(function (q) { return q[1]; }), lo = Math.max(-400, Math.min(-20, Math.min.apply(null, vals) * 1.1)), hi = Math.min(400, Math.max(20, Math.max.apply(null, vals) * 1.1)), R = Repere(cad.hote, { x0: 0, x1: 40, y0: lo, y1: hi, H: p.H || 380, g: 54, lx: 'années', ly: 'position extérieure nette, en % du PIB', aria: 'Trajectoire de la position extérieure nette' });
      if (lim !== null && k < 1 && lim > lo && lim < hi) { R.segment(0, lim, 40, lim, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }); R.etiquette(39.5, lim, 'niveau de long terme ' + signe(lim, 0) + ' %', { dy: -6, anchor: 'end', col: C.gris }); }
      R.chemin(P, { stroke: C.s1, 'stroke-width': 2.8 }); R.point(0, v.b, C.s1, 6);
      cad.cotes('<span><em>Solde qui stabilise la position</em> <b>' + signe(zs, 2) + '\u00a0%</b> du PIB</span><span><em>Solde courant de départ</em> <b>' + signe(v.z + v.r / 100 * v.b / (1 + v.g / 100), 1) + '\u00a0%</b></span><span><em>Position dans vingt ans</em> <b>' + signe(P[20][1], 0) + '\u00a0%</b></span><span class="gc-regime">' + (k < 1 ? 'La croissance dépasse le rendement : la position se stabilise d’elle-même, même avec un déficit permanent. Mais le niveau atteint peut être trop élevé pour les créanciers.' : (Math.abs(v.z - zs) < 0.1 ? 'Le solde compense exactement les intérêts nets de la croissance : la position est stable.' : 'Le rendement dépasse la croissance : la position s’éloigne de plus en plus vite de l’équilibre, dans un sens ou dans l’autre. Seul un solde suffisant l’arrête.')) + ' Les effets de valorisation sont négligés.</span>');
      R.survol([{ nom: 'position', f: function (x) { return P[Math.max(0, Math.min(40, Math.round(x)))][1]; }, col: C.s1, fv: function (y) { return signe(y, 0) + ' %'; } }], { fx: function (x) { return 'année ' + Math.round(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- effet Balassa-Samuelson (6.3.1.2) ---------- */
  G.balassa = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Croissance de la productivité, biens échangeables', min: 0, max: 10, step: 0.5, val: 5, f: pct }, { k: 'n', lab: 'Croissance de la productivité, services', min: 0, max: 5, step: 0.5, val: 1, f: pct }, { k: 'q', lab: 'Poids des services dans les prix $θ$', min: 0.2, max: 0.8, step: 0.05, val: 0.6, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var et = 1, gw = v.a, ps = gw - v.n, inf = v.q * ps, par = v.q * et, reel = function (t) { return 100 * Math.exp((inf - par) * t / 100); }, w = function (t) { return 100 * Math.exp(gw * t / 100); }, s = function (t) { return 100 * Math.exp(ps * t / 100); }, hi = Math.max(w(20), 130) * 1.05, lo = Math.min(60, reel(20) * 0.9, s(20) * 0.9), R = Repere(cad.hote, { x0: 0, x1: 20, y0: lo, y1: hi, H: p.H || 380, g: 54, lx: 'années', ly: 'indice, année 0 = 100', aria: 'Salaires, prix des services et change réel selon les gains de productivité' });
      R.segment(0, 100, 20, 100, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }); R.courbe(w, 0, 20, { stroke: C.s3, 'stroke-width': 2 }); R.courbe(s, 0, 20, { stroke: C.s2, 'stroke-width': 2.2 }); R.courbe(reel, 0, 20, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: 'salaires', col: C.s3 }, { nom: 'prix des services', col: C.s2 }, { nom: 'niveau général des prix par rapport au partenaire', col: C.s1 }]);
      cad.cotes('<span><em>Hausse annuelle des salaires</em> <b>' + pct(gw) + '</b></span><span><em>Hausse du prix des services</em> <b>' + signe(ps, 1) + '\u00a0%</b></span><span><em>Appréciation réelle</em> <b>' + signe(inf - par, 1) + '\u00a0%</b> par an</span><span class="gc-regime">' + (inf - par > 0.05 ? 'L’industrie progresse vite et augmente les salaires. Les services doivent suivre pour garder leurs employés, sans gagner autant en productivité : leurs prix montent. Le niveau général des prix rejoint peu à peu celui du partenaire, sans perte de compétitivité, puisque le prix des biens échangés n’a pas changé.' : 'Les gains de productivité dans les biens échangeables ne dépassent pas assez ceux des services : le pays ne connaît pas d’appréciation réelle.') + ' C’est pourquoi une coupe de cheveux coûte moins cher dans un pays pauvre, et pourquoi un pays en rattrapage a souvent plus d’inflation. Partenaire : écart de productivité d’un point par an.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- condition de Marshall-Lerner (6.3.1.3) ---------- */
  G.marshall = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'x', lab: 'Élasticité des exportations $ε_{X}$', min: 0, max: 2, step: 0.05, val: 0.8, f: function (x) { return fr(x, 2); } }, { k: 'm', lab: 'Élasticité des importations $ε_{M}$', min: 0, max: 2, step: 0.05, val: 0.6, f: function (x) { return fr(x, 2); } }, { k: 'c', lab: 'Taux de couverture initial $TC$', min: 60, max: 130, step: 5, val: 100, f: function (x) { return pct(x, 0); } }, { k: 'd', lab: 'Dépréciation de la monnaie', min: 0, max: 30, step: 1, val: 10, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var X = v.c, f = function (d) { var q = 1 + d / 100; return X * Math.pow(q, v.x) - 100 * Math.pow(q, 1 - v.m); }, prix = function (d) { return X - 100 * (1 + d / 100); }, s = v.c / 100 * v.x + v.m, all = [f(0), f(30), prix(30)], lo = Math.min.apply(null, all) - 5, hi = Math.max.apply(null, all.concat([5])) + 5, R = Repere(cad.hote, { x0: 0, x1: 30, y0: lo, y1: hi, H: p.H || 390, lx: 'dépréciation, en %', ly: 'balance commerciale, en % des importations initiales', aria: 'Balance commerciale selon la dépréciation' });
      R.aire(f, prix, 0, 30, VERT3, 0.12); R.courbe(prix, 0, 30, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 2); R.courbe(f, 0, 30, { stroke: C.s2, 'stroke-width': 2.8 }); R.point(v.d, f(v.d), C.s2, 6.5); R.point(0, f(0), C.encre, 5);
      cad.legende([{ nom: 'balance après ajustement des volumes', col: C.s2 }, { nom: 'effet prix seul', col: C.s1, tirets: true }, { nom: 'effet volume', col: VERT3 }]);
      cad.cotes('<span><em>Somme à comparer à 1</em> <b>' + fr(s, 2) + '</b></span><span><em>Balance</em> <b>' + signe(f(0), 1) + '</b> avant, <b>' + signe(f(v.d), 1) + '</b> après</span><span><em>Effet prix</em> <b>' + signe(prix(v.d) - f(0), 1) + '</b></span><span><em>Effet volume</em> <b>' + signe(f(v.d) - prix(v.d), 1) + '</b></span><span class="gc-regime">' + (s > 1.01 ? 'La condition est remplie : les volumes réagissent assez pour compenser le renchérissement des importations, et la dépréciation améliore la balance.' : (s < 0.99 ? 'La condition n’est pas remplie : les importations coûtent plus cher et leur quantité baisse trop peu. La dépréciation creuse le déficit.' : 'Les deux effets se compensent presque exactement.')) + ' Dans les premiers mois, les contrats sont signés et les volumes bougent peu : la balance suit d’abord la droite de l’effet prix, puis se redresse. C’est l’origine de la courbe en J.</span>');
      R.survol([{ nom: 'balance', f: f, col: C.s2, fv: function (y) { return signe(y, 1); } }, { nom: 'effet prix seul', f: prix, col: C.s1, fv: function (y) { return signe(y, 1); } }], { fx: function (x) { return 'dépréciation de ' + pct(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le triangle d'incompatibilité (6.3.3.2) ---------- */
  G.trilemme = function (zone, p) {
    var cad = Cadre(zone), mode = 'mon';
    var T = { mon: ['Politique monétaire autonome', 'une union monétaire ou une caisse d’émission', 'Le change est fixe et les capitaux circulent librement. Si la banque centrale baisse son taux, les capitaux partent aussitôt et menacent la parité : elle doit suivre le taux étranger. C’est le choix des membres de la zone euro, ou du Danemark dont la couronne est arrimée à l’euro.'], cap: ['Libre circulation des capitaux', 'un contrôle des capitaux', 'La banque centrale garde son taux et sa parité, parce que les capitaux ne peuvent pas sortir librement. C’était la règle de Bretton Woods. La Chine en conserve des éléments. Le contrôle est difficile à maintenir quand les échanges s’ouvrent, et il décourage les investisseurs.'], cha: ['Change fixe', 'un change flottant', 'Le taux d’intérêt répond aux besoins de l’économie nationale, et le change absorbe les mouvements de capitaux. C’est le choix des États-Unis, du Royaume-Uni, du Japon et de la zone euro vis-à-vis du reste du monde. Le prix à payer est une monnaie instable.'] };
    cad.choix('Objectif abandonné', [['mon', 'Politique monétaire autonome'], ['cap', 'Libre circulation des capitaux'], ['cha', 'Change fixe']], mode, function (x) { mode = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: 0, y1: 9, H: p.H || 390, xt: false, yt: false, g: 6, d: 6, aria: 'Triangle d’incompatibilité' }), S = { mon: [5, 7], cap: [1.6, 1.3], cha: [8.4, 1.3] }, cote = { mon: ['cap', 'cha'], cap: ['mon', 'cha'], cha: ['mon', 'cap'] }[mode], nom = { mon: ['Politique monétaire', 'autonome'], cap: ['Libre circulation', 'des capitaux'], cha: ['Change', 'fixe'] };
      Array.prototype.slice.call(R.svg.querySelectorAll('g')).forEach(function (g, i) { if (i === 0) g.style.display = 'none'; });
      [['mon', 'cap'], ['cap', 'cha'], ['mon', 'cha']].forEach(function (c) { var on = c.every(function (k) { return k !== mode; }); R.segment(S[c[0]][0], S[c[0]][1], S[c[1]][0], S[c[1]][1], { stroke: on ? C.s2 : C.pale, 'stroke-width': on ? 7 : 2 }); });
      Object.keys(S).forEach(function (k) { var on = k !== mode, x = S[k][0], y = S[k][1]; R.point(x, y, on ? C.s2 : C.s1, 9, !on); R.etiquette(x, y, nom[k][0], { dy: k === 'mon' ? -32 : 26, anchor: 'middle', gras: true, col: on ? C.encre : C.s1 }); R.etiquette(x, y, nom[k][1], { dy: k === 'mon' ? -16 : 42, anchor: 'middle', gras: true, col: on ? C.encre : C.s1 }); });
      var mx = (S[cote[0]][0] + S[cote[1]][0]) / 2, my = (S[cote[0]][1] + S[cote[1]][1]) / 2; R.etiquette(mx, my, T[mode][1], { anchor: 'middle', dy: mode === 'mon' ? -12 : 4, gras: true, col: C.s2, taille: 13.5 });
      cad.cotes('<span><em>Objectif abandonné</em> <b>' + T[mode][0].toLowerCase() + '</b></span><span class="gc-regime">' + T[mode][2] + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- date d'une attaque spéculative (6.4.1.1) ---------- */
  G.speculation = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'R', lab: 'Réserves de départ $R_{0}$', min: 10, max: 100, step: 2, val: 60, f: function (x) { return uni(x, 0, 'milliard', 'de dollars'); } }, { k: 'm', lab: 'Création de crédit par an $μ$', min: 2, max: 20, step: 1, val: 8, f: function (x) { return uni(x, 0, 'milliard', 'de dollars'); } }, { k: 'a', lab: 'Sensibilité de la demande de monnaie à la dévaluation', min: 0, max: 5, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var fin = v.R / v.m, T = Math.max(0, fin - v.a), rest = Math.min(v.R, v.a * v.m), X1 = Math.max(6, Math.ceil(fin + 1)), R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: v.R * 1.15, H: p.H || 380, g: 52, lx: 'années', ly: 'réserves de change, en milliards de dollars', aria: 'Réserves de change et date de l’attaque spéculative' });
      R.segment(T, rest, fin, 0, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.chemin([[0, v.R], [T, rest]], { stroke: C.s2, 'stroke-width': 2.8 }); R.segment(T, rest, T, 0, { stroke: C.s1, 'stroke-width': 3.4 }); R.point(T, rest, C.s1, 6.5); R.point(fin, 0, C.gris, 5);
      R.etiquette(T, rest, 'attaque, année ' + fr(T, 1), { dx: 10, dy: -8, gras: true, col: C.s1 }); R.etiquette(fin, 0, 'épuisement naturel', { dx: 0, dy: -10, anchor: 'middle', col: C.gris });
      cad.legende([{ nom: 'réserves', col: C.s2 }, { nom: 'perdues en un jour', col: C.s1 }, { nom: 'sans attaque', col: C.gris, tirets: true }]);
      cad.cotes('<span><em>Attaque</em> après <b>' + fr(T, 1) + ' ans</b>, au lieu de ' + fr(fin, 1) + '</span><span><em>Réserves perdues d’un coup</em> <b>' + uni(rest, 0, 'milliard', 'de dollars') + '</b></span><span class="gc-regime">' + (T <= 0 ? 'La politique monétaire est si expansive que la parité est attaquée dès le premier jour.' : 'L’État finance son déficit par la création de monnaie, et les réserves diminuent régulièrement. Chacun sait que la parité tombera. Personne ne veut être le dernier à vendre : tous vendent dès que la monnaie flottante vaudrait autant que la parité, bien avant l’épuisement des réserves.') + ' L’attaque n’est pas une panique, mais la conséquence d’une politique incompatible avec le change fixe. Des réserves supplémentaires ne font que la retarder.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- crises autoréalisatrices (6.4.1.1) ---------- */
  G.autorealisation = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Fragilité de l’économie $s$', min: 0, max: 100, step: 1, val: 50, f: function (x) { return fr(x, 0); } }, { k: 'C', lab: 'Coût de l’abandon $C$', min: 20, max: 95, step: 1, val: 70, f: function (x) { return fr(x, 0); } }, { k: 'k', lab: 'Hausse du coût si les marchés anticipent une dévaluation $k d$', min: 0, max: 60, step: 1, val: 35, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var a = Math.max(0, v.C - v.k), b = v.C, R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 160, H: p.H || 380, lx: 'fragilité de l’économie $s$', ly: 'coût de la défense de la parité', aria: 'Coût de la défense selon la fragilité de l’économie et les anticipations' });
      R.aire(function () { return 160; }, function () { return 0; }, 0, a, VERT3, 0.12); R.aire(function () { return 160; }, function () { return 0; }, a, b, C.s3, 0.18); R.aire(function () { return 160; }, function () { return 0; }, b, 100, C.s1, 0.12);
      R.courbe(function (s) { return s; }, 0, 100, { stroke: C.s2, 'stroke-width': 2.6 }, 2); R.courbe(function (s) { return s + v.k; }, 0, 100, { stroke: C.s1, 'stroke-width': 2.6 }, 2); R.segment(0, v.C, 100, v.C, { stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.point(v.s, v.s, C.s2, 6); R.point(v.s, v.s + v.k, C.s1, 6);
      [[a / 2, 'parité sûre'], [(a + b) / 2, 'zone de crise possible'], [(b + 100) / 2, 'abandon']].forEach(function (q, i) { if ([a, b - a, 100 - b][i] > 14) R.etiquette(q[0], 156, q[1], { dy: 12, anchor: 'middle', gras: true, taille: 12.5, fond: false }); });
      cad.legende([{ nom: 'coût si les marchés ont confiance', col: C.s2 }, { nom: 'coût s’ils anticipent une dévaluation', col: C.s1 }, { nom: 'coût de l’abandon', col: C.encre, tirets: true }]);
      cad.cotes('<span><em>Coût de la défense</em> <b>' + fr(v.s, 0) + '</b> avec la confiance, <b>' + fr(v.s + v.k, 0) + '</b> sans elle</span><span><em>Issue</em> <b>' + (v.s <= a ? 'la parité tient' : (v.s > b ? 'la parité est abandonnée' : 'elle dépend des anticipations')) + '</b></span><span class="gc-regime">' + (v.s <= a ? 'Défendre la parité coûte moins cher que l’abandonner, même en pleine panique : les spéculateurs n’ont rien à gagner.' : (v.s > b ? 'La défense coûterait plus que l’abandon, même sans spéculation : la dévaluation est inévitable.' : 'Les deux issues sont possibles avec la même économie. Si les marchés croient à la dévaluation, ils font monter les taux d’intérêt et rendent la défense trop chère : leur prévision se réalise d’elle-même.')) + ' Une promesse crédible d’intervention réduit la zone de crise, puisqu’elle limite la hausse des taux.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Harris et Todaro (6.4.2.1) ---------- */
  G.harrisTodaro = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'w', lab: 'Salaire urbain, rapporté au revenu rural', min: 1, max: 4, step: 0.1, val: 2, f: function (x) { return '× ' + fr(x, 1); } }, { k: 'L', lab: 'Emplois urbains modernes', min: 5, max: 30, step: 1, val: 15, f: function (x) { return pct(x, 0) + ' des actifs'; } }, { k: 'd', lab: 'Emplois urbains créés', min: 0, max: 10, step: 1, val: 5, f: function (x) { return pct(x, 0) + ' des actifs'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      function eq(L) { var U = Math.min(100 - L, L * (v.w - 1)); return [L, U, 100 - L - U]; }
      var E = [eq(v.L), eq(Math.min(100, v.L + v.d))], R = Repere(cad.hote, { x0: 0, x1: 2, y0: 0, y1: 100, H: p.H || 380, xt: false, ly: 'population active, en %', aria: 'Répartition des actifs avant et après la création d’emplois urbains' }), col = [C.s2, C.s1, VERT3], N = ['emploi urbain moderne', 'chômage urbain', 'campagne'];
      E.forEach(function (e, i) { var y = 0; e.forEach(function (x, j) { if (x > 0.05) { el('rect', { x: R.X(i + 0.25), y: R.Y(y + x), width: R.X(0.5) - R.X(0), height: Math.max(0.5, R.Y(y) - R.Y(y + x) - 2), fill: col[j], 'fill-opacity': 0.82 }, R.svg); if (x > 5) el('text', { x: R.X(i + 0.5), y: (R.Y(y) + R.Y(y + x)) / 2 + 4, 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 600, fill: '#FFFFFF' }, R.svg).textContent = fr(x, 0) + ' %'; } y += x; }); R.etiquette(i + 0.5, 0, i ? 'après' : 'avant', { dy: 19, anchor: 'middle', gras: true, fond: false }); });
      cad.legende(N.map(function (n, j) { return { nom: n, col: col[j] }; }));
      var dm = E[0][2] - E[1][2], du = E[1][1] - E[0][1], tx = function (e) { return 100 * e[1] / (e[0] + e[1]); };
      cad.cotes('<span><em>Taux de chômage urbain</em> <b>' + pct(tx(E[0]), 0) + '</b></span><span><em>Migrants attirés</em> <b>' + fr(dm, 1) + '\u00a0%</b> des actifs pour ' + v.d + ' d’emplois créés</span><span><em>Chômeurs supplémentaires</em> <b>' + signe(du, 1) + '\u00a0%</b></span><span class="gc-regime">' + (v.w <= 1.05 ? 'Les deux revenus sont égaux : personne n’a intérêt à attendre un emploi en ville.' : 'Les ruraux migrent tant que le salaire urbain, multiplié par la probabilité de l’obtenir, dépasse leur revenu. Créer des emplois en ville attire donc plus de migrants qu’il n’y a de postes, et le chômage urbain augmente. Relever le revenu rural, ou réduire l’écart de salaire, agit au contraire à la source.') + ' Emplois urbains attribués au hasard entre les citadins.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- la grande poussée (6.4.2.2) ---------- */
  G.poussee = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'F', lab: 'Coût fixe de la modernisation $F$', min: 10, max: 100, step: 1, val: 50, f: function (x) { return fr(x, 0); } }, { k: 'e', lab: 'Effet d’entraînement entre secteurs', min: 0, max: 100, step: 1, val: 60, f: function (x) { return fr(x, 0); } }, { k: 'n', lab: 'Part des secteurs modernisés au départ', min: 0, max: 100, step: 1, val: 20, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var g = function (n) { return 20 + v.e * n / 100; }, s = v.e > 0 ? 100 * (v.F - 20) / v.e : (v.F > 20 ? 999 : -1), R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 125, H: p.H || 380, lx: 'part des secteurs modernisés, en %', ly: 'gain et coût de la modernisation d’un secteur', aria: 'Gain de la modernisation selon la part des secteurs déjà modernisés' }), up = v.n >= s;
      R.aire(function (x) { return Math.max(g(x), v.F); }, function () { return v.F; }, 0, 100, VERT3, 0.2); R.aire(function () { return v.F; }, function (x) { return Math.min(g(x), v.F); }, 0, 100, C.s1, 0.12); R.courbe(g, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 2); R.segment(0, v.F, 100, v.F, { stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      if (s > 0 && s < 100) { R.point(s, v.F, C.s3, 6.5); R.etiquette(s, v.F, 'seuil ' + pct(s, 0), { dy: -12, anchor: 'middle', gras: true, col: C.s3 }); } R.point(v.n, g(v.n), C.s1, 6.5); var fx = up ? 100 : 0; R.segment(v.n, 4, fx, 4, { stroke: C.s1, 'stroke-width': 3 }); R.point(fx, 4, C.s1, 6);
      cad.legende([{ nom: 'gain de la modernisation', col: C.s2 }, { nom: 'coût fixe', col: C.encre, tirets: true }, { nom: 'évolution', col: C.s1 }]);
      cad.cotes('<span><em>Situation finale</em> <b>' + (up ? 'économie industrialisée' : 'aucun secteur moderne') + '</b></span><span><em>Part à atteindre</em> <b>' + (s <= 0 ? '0\u00a0%' : (s >= 100 ? 'hors d’atteinte' : pct(s, 0))) + '</b></span><span class="gc-regime">' + (s >= 100 ? 'Même si tous les secteurs se modernisaient, le gain ne couvrirait pas le coût : aucune coordination ne suffirait.' : (s <= 0 ? 'La modernisation est rentable même pour une entreprise isolée : le marché y parvient seul.' : 'Deux équilibres existent. Chaque usine crée des revenus qui sont dépensés dans les autres secteurs, mais aucun entrepreneur n’en tient compte. Au-dessous du seuil, tous attendent que les autres commencent.')) + ' Une aide coordonnée, limitée dans le temps, peut faire franchir le seuil ; dispersée ou trop faible, elle est perdue.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- dette extérieure en devises (6.4.3.1) ---------- */
  G.detteDevises = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'd', lab: 'Dette extérieure de départ, en % du PIB', min: 10, max: 120, step: 5, val: 50, f: function (x) { return pct(x, 0); } }, { k: 'i', lab: 'Taux d’intérêt en devises $i^{*}$', min: 0, max: 15, step: 0.5, val: 6, f: pct }, { k: 'g', lab: 'Croissance du PIB en valeur $γ$', min: 0, max: 20, step: 0.5, val: 8, f: pct }, { k: 'e', lab: 'Dépréciation annuelle $ε$', min: -5, max: 20, step: 0.5, val: 3, f: function (x) { return signe(x, 1) + '\u00a0%'; } }, { k: 'x', lab: 'Excédent extérieur hors intérêts, en % du PIB', min: -5, max: 8, step: 0.5, val: 0.5, f: function (x) { return signe(x, 1) + '\u00a0%'; } }, { k: 'c', lab: 'Dévaluation brutale la cinquième année', min: 0, max: 60, step: 5, val: 30, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      function tr(c) { var P = [[0, v.d]], d = v.d, t; for (t = 1; t <= 20; t++) { var e = t === 5 ? Math.max(v.e, c) : v.e; d = (1 + v.i / 100) * (1 + e / 100) / (1 + v.g / 100) * d - v.x; P.push([t, Math.max(0, d)]); } return P; }
      var A = tr(0), B_ = tr(v.c), hi = Math.min(400, Math.max.apply(null, A.concat(B_).map(function (q) { return q[1]; })) * 1.1), k = (1 + v.i / 100) * (1 + v.e / 100) / (1 + v.g / 100), xs = (k - 1) * v.d, R = Repere(cad.hote, { x0: 0, x1: 20, y0: 0, y1: hi, H: p.H || 390, g: 52, lx: 'années', ly: 'dette extérieure, en % du PIB', aria: 'Trajectoire de la dette extérieure en devises' });
      R.chemin(A, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '6 4' }); R.chemin(B_, { stroke: C.s1, 'stroke-width': 2.8 }); R.point(0, v.d, C.encre, 5.5);
      cad.legende([{ nom: 'avec la dévaluation', col: C.s1 }, { nom: 'sans dévaluation', col: C.s2, tirets: true }]);
      cad.cotes('<span><em>Excédent qui stabilise la dette</em> <b>' + signe(xs, 1) + '\u00a0%</b> du PIB</span><span><em>Dette l’année du choc</em> <b>' + pct(B_[5][1], 0) + '</b>, contre ' + pct(A[5][1], 0) + '</span><span><em>Dans vingt ans</em> <b>' + pct(B_[20][1], 0) + '</b></span><span class="gc-regime">' + (k > 1 ? 'Le coût de la dette, dépréciation comprise, dépasse la croissance : sans excédent suffisant, le ratio augmente sans fin.' : 'La croissance dépasse le coût de la dette : le ratio diminue de lui-même, tant que rien ne vient interrompre cette situation.') + ' Une dévaluation alourdit la dette du jour au lendemain, sans que le pays ait emprunté un dollar de plus : c’est le danger de l’emprunt en devises. Le pays se retrouve en difficulté au moment où ses créanciers se retirent.</span>');
      R.survol([{ nom: 'avec dévaluation', f: function (x) { return B_[Math.max(0, Math.min(20, Math.round(x)))][1]; }, col: C.s1, fv: function (y) { return pct(y, 0); } }, { nom: 'sans', f: function (x) { return A[Math.max(0, Math.min(20, Math.round(x)))][1]; }, col: C.s2, fv: function (y) { return pct(y, 0); } }], { fx: function (x) { return 'année ' + Math.round(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le syndrome hollandais (6.4.3.3) ---------- */
  G.hollandais = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'R', lab: 'Rente tirée des ressources, en % de la production hors rente', min: 0, max: 100, step: 1, val: 25, f: function (x) { return pct(x, 0); } }, { k: 'g', lab: 'Part des services dans les dépenses $γ$', min: 0.3, max: 0.8, step: 0.05, val: 0.6, f: function (x) { return fr(x, 2); } }, { k: 's', lab: 'Part de la rente placée à l’étranger', min: 0, max: 100, step: 5, val: 0, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (R_) { return Math.max(0, 100 * ((1 - v.g) - v.g * R_ / 100)); }, eff = v.R * (1 - v.s / 100), L = f(eff), R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 380, lx: 'rente dépensée dans le pays, en % de la production hors rente', ly: 'répartition des travailleurs, en %', aria: 'Emploi industriel et emploi dans les services selon la rente' });
      R.aire(f, function () { return 0; }, 0, 100, C.s2, 0.28); R.aire(function () { return 100; }, f, 0, 100, C.s3, 0.18); R.courbe(f, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 400); R.segment(eff, 0, eff, 100, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }); R.point(eff, L, C.s1, 6.5); R.point(0, f(0), C.encre, 5);
      R.etiquette(3, 5, 'industrie', { gras: true, col: C.s2, fond: false }); R.etiquette(97, 93, 'services et construction', { anchor: 'end', gras: true, col: C.s3, fond: false });
      cad.cotes('<span><em>Emploi industriel</em> <b>' + pct(L, 0) + '</b>, contre ' + pct(f(0), 0) + ' sans rente</span><span><em>Rente dépensée dans le pays</em> <b>' + pct(eff, 0) + '</b></span><span><em>Rente placée</em> <b>' + pct(v.R - eff, 0) + '</b></span><span class="gc-regime">' + (L <= 0 ? 'L’industrie a disparu : tous les biens manufacturés sont importés et payés par la rente. Le jour où elle s’épuise, tout est à reconstruire.' : (eff < 1 ? 'La rente est entièrement placée à l’étranger : l’économie garde la même structure.' : 'La rente augmente les dépenses. Les biens industriels peuvent être importés, pas les services : ceux-ci embauchent, et l’industrie perd ses travailleurs.')) + ' Placer la rente dans un fonds à l’étranger protège l’industrie et répartit la richesse entre les générations.</span>');
      R.survol([{ nom: 'emploi industriel', f: f, col: C.s2, fv: function (y) { return pct(y, 0); } }], { fx: function (x) { return 'rente dépensée ' + pct(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- séries observées : une ou plusieurs courbes annuelles ---------- */
  G.observe = function (zone, p) {
    var cad = Cadre(zone), L = p.series, col = [C.s1, C.s2, C.s3, VERT3, C.gris];
    function dessiner() {
      cad.vider();
      var fin = Math.max.apply(null, L.map(function (s) { return s.debut + s.v.length - 1; })), deb = Math.min.apply(null, L.map(function (s) { return s.debut; })), f = function (s) { return function (x) { var i = Math.round(x) - s.debut; return i >= 0 && i < s.v.length && s.v[i] !== null ? s.v[i] : null; }; };
      var hi = p.y1 || Math.max.apply(null, [].concat.apply([], L.map(function (s) { return s.v; }))) * 1.08, R = Repere(cad.hote, { x0: deb, x1: fin, y0: 0, y1: hi, H: p.H || 380, g: hi >= 1000 ? 58 : 50, fx: function (t) { return String(t); }, ly: p.ly, aria: p.aria });
      L.forEach(function (s, i) { var P = []; s.v.forEach(function (y, k) { if (y !== null) P.push([s.debut + k, y]); }); if (p.aire) R.aire(function (x) { for (var k = 1; k < P.length; k++) if (x <= P[k][0]) return P[k - 1][1] + (x - P[k - 1][0]) / (P[k][0] - P[k - 1][0]) * (P[k][1] - P[k - 1][1]); return P[P.length - 1][1]; }, function () { return 0; }, s.debut, fin, col[i], 0.1); R.chemin(P, { stroke: col[i], 'stroke-width': i ? 2.2 : 2.8 }); });
      cad.legende(L.map(function (s, i) { return { nom: s.nom, col: col[i] }; }));
      R.survol(L.map(function (s, i) { return { nom: s.nom, f: f(s), col: col[i], fv: function (y) { return y === null ? 'non disponible' : fr(y, 1) + (p.unite || ''); } }; }), { fx: function (x) { return String(Math.round(x)); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- séries à dates irrégulières (1.1.3.2 et 1.1.3.3) : on ne lit que les dates observées ---------- */
  G.jalons = function (zone, p) {
    var cad = Cadre(zone), col = [C.s1, C.s2, C.s3, VERT3, C.gris], D = p.dates;
    function proche(x) { return D.reduce(function (a, b) { return Math.abs(b - x) < Math.abs(a - x) ? b : a; }); }
    function dessiner() {
      cad.vider();
      var R = Repere(cad.hote, { x0: D[0], x1: D[D.length - 1], y0: p.y0 || 0, y1: p.y1, H: p.H || 380, xt: p.xt || D, fx: function (t) { return String(t); }, ly: p.ly, aria: p.aria });
      if (p.base) { R.segment(D[0], p.base, D[D.length - 1], p.base, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); }
      p.series.forEach(function (s, i) {
        var P = s.v.map(function (y, k) { return [D[k], y]; });
        R.chemin(P, { stroke: col[i], 'stroke-width': 2.4 });
        P.forEach(function (q) { if (q[1] !== null) R.point(q[0], q[1], col[i], 4); });
      });
      cad.legende(p.series.map(function (s, i) { return { nom: s.nom, col: col[i] }; }));
      R.survol(p.series.map(function (s, i) { return { nom: s.nom, f: function (x) { return s.v[D.indexOf(proche(x))]; }, col: col[i], fv: function (y) { return fr(y, 1) + (p.unite || ''); } }; }), { snap: proche, pas: p.pas, fx: function (x) { return String(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- la peste noire : rareté du travail (1.1.3.1) ---------- */
  G.pesteNoire = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'm', lab: 'Part de la population emportée $m$', min: 0, max: 60, step: 1, val: 40, f: function (x) { return pct(x, 0); } },
      { k: 'a', lab: 'Part du travail dans la production $α$', min: 0.3, max: 0.8, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function ecart(x) { var e = Math.round(x - 100); return (e > 0 ? '+' : (e < 0 ? '−' : '')) + Math.abs(e) + '\u00a0%'; }
    function dessiner() {
      cad.vider();
      var w = function (m) { return 100 * Math.pow(1 - m / 100, v.a - 1); }, r = function (m) { return 100 * Math.pow(1 - m / 100, v.a); }, c = function (m) { return 100 * (Math.pow(1 - m / 100, v.a) - v.a * (1 - m / 100)) / (1 - v.a); };
      var R = Repere(cad.hote, { x0: 0, x1: 60, y0: 0, y1: 200, H: p.H || 390, lx: 'population emportée par l’épidémie, en %', ly: 'indice 100 avant l’épidémie', aria: 'Salaire et rente selon la mortalité' });
      R.segment(0, 100, 60, 100, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      R.courbe(w, 0, 60, { stroke: C.s1, 'stroke-width': 2.8 }); R.courbe(r, 0, 60, { stroke: C.s2, 'stroke-width': 2.4 }); R.courbe(c, 0, 60, { stroke: C.s3, 'stroke-width': 2.4, 'stroke-dasharray': '7 5' });
      R.segment(v.m, 0, v.m, 200, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      R.point(v.m, w(v.m), C.s1, 5.5); R.point(v.m, r(v.m), C.s2, 5.5); R.point(v.m, c(v.m), C.s3, 5.5);
      cad.legende([{ nom: 'salaire sur un marché libre', col: C.s1 }, { nom: 'rente sur un marché libre', col: C.s2 }, { nom: 'rente si l’ancien salaire est imposé', col: C.s3, tirets: true }]);
      cad.cotes('<span><em>Salaire</em> <b>' + ecart(w(v.m)) + '</b></span><span><em>Rente du propriétaire</em> <b>' + ecart(r(v.m)) + '</b> sur un marché libre, <b>' + ecart(c(v.m)) + '</b> si l’ancien salaire est imposé</span><span class="gc-regime">' + (v.m === 0 ? 'Sans épidémie, la contrainte ne rapporte rien : le salaire imposé est celui du marché.' : 'Imposer l’ancien salaire augmenterait la rente de ' + pct(100 * (c(v.m) / r(v.m) - 1), 0) + ' par rapport au marché libre. Plus le travail est rare, plus la contrainte est tentante.') + '</span>');
      R.survol([{ nom: 'salaire, marché libre', f: w, col: C.s1, fv: function (y) { return fr(y, 0); } }, { nom: 'rente, marché libre', f: r, col: C.s2, fv: function (y) { return fr(y, 0); } }, { nom: 'rente, salaire imposé', f: c, col: C.s3, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'mortalité ' + pct(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- taille du marché et machinisme (1.1.3.2) : c0 = 10, c1 = 6, D = 100 ---------- */
  G.marcheUnifie = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Coût de l’échange entre régions $t$', min: 0, max: 5, step: 0.1, val: 3, f: function (x) { return fr(x, 1); } },
      { k: 'n', lab: 'Nombre de régions $n$', min: 2, max: 8, step: 1, val: 4, f: function (x) { return fr(x, 0); } },
      { k: 'F', lab: 'Coût fixe de l’usine $F$', min: 500, max: 2000, step: 50, val: 1000, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var g = function (t) { return 400 + (v.n - 1) * Math.max(0, 4 - t) * 100 - v.F; }, seuil = 4 - (v.F - 400) / ((v.n - 1) * 100), gt = g(v.t);
      var haut = Math.max(800, 400 * Math.ceil((g(0) * 1.1) / 400)), bas = Math.min(-800, 400 * Math.floor(g(5) * 1.1 / 400));
      var R = Repere(cad.hote, { x0: 0, x1: 5, y0: bas, y1: haut, H: p.H || 380, g: 58, lx: 'coût de l’échange $t$', ly: 'gain net de l’usine', aria: 'Gain net d’une usine selon le coût de l’échange entre régions' });
      if (seuil > 0) { R.aire(g, function () { return 0; }, 0, seuil, C.s2, 0.16); R.courbe(g, 0, seuil, { stroke: C.s2, 'stroke-width': 2.8 }); }
      R.courbe(g, Math.max(0, seuil), 5, { stroke: C.s1, 'stroke-width': 2.8 }, 400);
      if (seuil > 0) { R.point(seuil, 0, C.encre, 5, true); R.etiquette(seuil, 0, '$t^{*}$ = ' + fr(seuil, 2), { dx: 8, dy: -10, gras: true }); }
      R.point(v.t, gt, gt >= 0 ? C.s2 : C.s1, 6.5);
      cad.cotes('<span><em>Gain net de l’usine</em> <b>' + fr(gt, 0) + '</b></span><span><em>Marché atteint</em> <b>' + (v.t < 4 ? v.n + ' régions' : 'une seule région') + '</b></span><span class="gc-regime">' + (gt >= 0 ? 'L’usine est rentable : le coût fixe est réparti sur un marché assez grand.' : (seuil > 0 ? 'L’usine perd de l’argent : l’artisanat subsiste. Elle deviendrait rentable si l’échange coûtait moins de ' + fr(seuil, 2) + '.' : 'Même sans aucun obstacle aux échanges, le marché est trop petit pour cette usine.')) + '</span>');
      R.survol([{ nom: 'gain net', f: g, col: C.s2, fv: function (y) { return fr(y, 0); } }], { pas: 0.1, fx: function (x) { return 'coût de l’échange ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- régression et variable omise (1.4.3.8) : données simulées, résidus orthogonaux aux deux variables ---------- */
  G.variableOmise = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Effet propre d’une année d’études $β$', min: 0, max: 0.15, step: 0.005, val: 0.075, f: function (x) { return fr(x, 3); } },
      { k: 'g', lab: 'Effet d’un parent diplômé $γ$', min: 0, max: 0.6, step: 0.05, val: 0.25, f: function (x) { return fr(x, 2); } },
      { k: 'd', lab: 'Lien entre études et diplôme des parents $δ$', min: 0, max: 0.1, step: 0.01, val: 0.1, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    var graine = 7, bruit = [], i;
    function alea() { graine = (graine * 16807) % 2147483647; return graine / 2147483647; }
    for (i = 0; i < 110; i++) bruit.push(0.17 * (alea() + alea() + alea() + alea() - 2) * 1.732);
    function mc(x, y) { var n = x.length, mx = 0, my = 0, sxy = 0, sxx = 0, k; for (k = 0; k < n; k++) { mx += x[k] / n; my += y[k] / n; } for (k = 0; k < n; k++) { sxy += (x[k] - mx) * (y[k] - my); sxx += (x[k] - mx) * (x[k] - mx); } return { p: sxx ? sxy / sxx : 0, mx: mx, my: my }; }
    function reste(y, x) { var r = mc(x, y); return y.map(function (q, k) { return q - r.my - r.p * (x[k] - r.mx); }); }
    function dessiner() {
      cad.vider();
      var X = [], Z = [], a, j;
      for (a = 9; a <= 19; a++) for (j = 0; j < 10; j++) { X.push(a); Z.push(0.05 + 0.1 * j < 0.5 + v.d * (a - 14) ? 1 : 0); }
      // bruit débarrassé de toute liaison avec X et Z : les coefficients estimés avec contrôle sont alors exactement β et γ
      var zx = reste(Z, X), u = reste(reste(bruit, X), zx), Y = X.map(function (x, k) { return 2.4 + v.b * (x - 14) + v.g * (Z[k] - 0.5) + u[k]; }), naif = mc(X, Y), del = mc(X, Z).p;
      var R = Repere(cad.hote, { x0: 8, x1: 20, y0: 1, y1: 3.8, H: p.H || 400, xt: [8, 10, 12, 14, 16, 18, 20], lx: 'années d’études', ly: 'logarithme du salaire horaire (données simulées)', aria: 'Salaire et années d’études selon le diplôme des parents, données simulées' });
      X.forEach(function (x, k) { var c = R.point(x + (Z[k] ? 0.13 : -0.13), Y[k], Z[k] ? C.s3 : C.s2, 3.6); if (c) { c.setAttribute('stroke-width', 0.8); c.setAttribute('fill-opacity', 0.72); } });
      R.segment(8.5, 2.4 + v.b * (8.5 - 14) + v.g / 2, 19.5, 2.4 + v.b * 5.5 + v.g / 2, { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' });
      R.segment(8.5, 2.4 + v.b * (8.5 - 14) - v.g / 2, 19.5, 2.4 + v.b * 5.5 - v.g / 2, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5' });
      R.segment(8.5, naif.my + naif.p * (8.5 - naif.mx), 19.5, naif.my + naif.p * (19.5 - naif.mx), { stroke: C.s1, 'stroke-width': 3 });
      cad.legende([{ nom: 'sans parent diplômé', col: C.s2 }, { nom: 'avec un parent diplômé', col: C.s3 }, { nom: 'régression sans contrôle', col: C.s1 }]);
      cad.cotes('<span><em>Pente sans contrôle</em> <b>' + fr(naif.p, 3) + '</b></span><span><em>Pente à diplôme des parents donné</em> <b>' + fr(v.b, 3) + '</b></span><span><em>Biais</em> <b>' + fr(v.g, 2) + ' × ' + fr(del, 3) + ' = ' + fr(naif.p - v.b, 3) + '</b></span><span class="gc-regime">' + (Math.abs(naif.p - v.b) < 0.0005 ? 'Aucun biais : la variable omise n’agit pas sur le salaire, ou elle n’est pas liée aux études.' : 'La droite rouge attribue aux études une partie de l’effet du milieu familial. Les droites en tirets comparent des personnes de même milieu.') + '</span>');
      R.survol([{ nom: 'droite sans contrôle', f: function (x) { return naif.my + naif.p * (x - naif.mx); }, col: C.s1, fv: function (y) { return fr(y, 2); } }], { pas: 1, fx: function (x) { return fr(x, 0) + ' années d’études'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- modèle de Ramsey, Cass et Koopmans (5.2.1.3) : f(k) = k^(1/3), δ = 5 %, γ = 2 %, n = 1 % ---------- */
  G.ramsey = function (zone, p) {
    var cad = Cadre(zone), al = 1 / 3, dep = 0.08;
    var v = cad.curseurs([
      { k: 'r', lab: 'Préférence pour le présent $ρ$', min: 1.5, max: 8, step: 0.1, val: 2, f: function (x) { return pct(x, 1); } },
      { k: 't', lab: 'Aversion pour les variations de consommation $θ$', min: 1, max: 5, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } },
      { k: 'k', lab: 'Capital de départ', min: 0.5, max: 14, step: 0.1, val: 1.5, f: function (x) { return fr(x, 1); } },
      { k: 'e', lab: 'Erreur sur la consommation de départ', min: -20, max: 20, step: 1, val: 0, f: function (x) { return (x > 0 ? '+' : '') + pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var seuil = 0.05 + v.r / 100 + 0.02 * v.t, f = function (k) { return Math.pow(k, al); }, f1 = function (k) { return al * Math.pow(k, al - 1); }, ks = Math.pow(al / seuil, 1.5), cs = f(ks) - dep * ks, kor = Math.pow(al / dep, 1.5);
      var kp = function (k, c) { return f(k) - dep * k - c; }, cp = function (k, c) { return c * (f1(k) - seuil) / v.t; };
      var be = seuil - dep, D = cs * al * (al - 1) * Math.pow(ks, al - 2) / v.t, la = (be - Math.sqrt(be * be - 4 * D)) / 2;
      // sentier-selle : intégration de dc/dk à partir de l'équilibre, le long de la direction stable
      function branche(sens, fin) {
        var P = [[ks, cs]], h = sens * 0.02, k = ks + h, c = cs + (be - la) * h, q = function (k_, c_) { return cp(k_, c_) / kp(k_, c_); };
        while (sens > 0 ? k < fin : k > fin) {
          P.push([k, c]);
          if (sens < 0 && k < 0.25) h = -0.004;
          if (sens < 0 && k + h <= 0.003) break;
          var a = q(k, c), b = q(k + h / 2, c + h * a / 2), d = q(k + h / 2, c + h * b / 2), e = q(k + h, c + h * d);
          c += h * (a + 2 * b + 2 * d + e) / 6; k += h;
        }
        return P;
      }
      var S = [[0, 0]].concat(branche(-1, 0.003).reverse()).concat(branche(1, 15).slice(1)), selle = function (k) { for (var i = 1; i < S.length; i++) if (S[i][0] >= k) return S[i - 1][1] + (k - S[i - 1][0]) / (S[i][0] - S[i - 1][0]) * (S[i][1] - S[i - 1][1]); return S[S.length - 1][1]; };
      var R = Repere(cad.hote, { x0: 0, x1: 15, y0: 0, y1: 2.2, H: p.H || 410, lx: 'capital par unité de travail efficace', ly: 'consommation par unité de travail efficace', aria: 'Diagramme des phases du modèle de Ramsey' });
      R.courbe(function (k) { return f(k) - dep * k; }, 0, 15, { stroke: C.s2, 'stroke-width': 2.4 }, 400);
      R.segment(ks, 0, ks, 2.2, { stroke: C.s3, 'stroke-width': 2.4 });
      R.segment(kor, 0, kor, f(kor) - dep * kor, { stroke: C.pale, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' });
      R.chemin(S, { stroke: C.s1, 'stroke-width': 2.8 });
      var c0 = selle(v.k) * (1 + v.e / 100), issue = '';
      if (v.e !== 0) {
        var k = v.k, c = c0, T = [[k, c]], dt = 0.05, i;
        for (i = 0; i < 12000; i++) {
          var a1 = kp(k, c), b1 = cp(k, c), k2 = k + dt * a1 / 2, c2 = c + dt * b1 / 2; if (k2 <= 0.01) { issue = 'haut'; break; }
          k += dt * kp(k2, c2); c += dt * cp(k2, c2);
          if (k <= 0.02) { issue = 'haut'; break; }
          if (k > 15 || c < 0.01) { issue = 'bas'; break; }
          T.push([k, c]);
        }
        R.chemin(T, { stroke: C.encre, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
        issue = issue || (v.e > 0 ? 'haut' : 'bas');
      }
      R.point(v.k, c0, C.encre, 5.5, true); R.point(ks, cs, C.s1, 6.5);
      R.etiquette(kor, 0.1, 'règle d’or', { dx: 6, dy: 0, taille: 12, col: C.gris });
      cad.legende([{ nom: 'capital constant', col: C.s2 }, { nom: 'consommation constante', col: C.s3 }, { nom: 'sentier optimal', col: C.s1 }].concat(v.e !== 0 ? [{ nom: 'trajectoire avec erreur', col: C.encre, tirets: true }] : []));
      cad.cotes('<span><em>Capital de long terme</em> <b>' + fr(ks, 2) + '</b>, contre ' + fr(kor, 2) + ' à la règle d’or</span><span><em>Taux d’épargne de long terme</em> <b>' + pct(100 * al * dep / seuil, 1) + '</b></span><span><em>Écart réduit de moitié en</em> <b>' + fr(Math.log(2) / -la, 1) + ' ans</b></span><span class="gc-regime">' + (v.e === 0 ? 'La consommation de départ, ' + fr(c0, 2) + ', place l’économie sur le sentier qui mène à l’équilibre.' : (issue === 'haut' ? 'L’économie consomme trop : elle finit par épuiser son capital, et la production s’effondre.' : 'L’économie consomme trop peu : elle accumule un capital dont personne ne profite, et la consommation tend vers zéro.')) + '</span>');
      R.survol([{ nom: 'sentier optimal', f: selle, col: C.s1, fv: function (y) { return fr(y, 2); } }, { nom: 'capital constant', f: function (k_) { return f(k_) - dep * k_; }, col: C.s2, fv: function (y) { return fr(y, 2); } }], { pas: 0.1, fx: function (x) { return 'capital ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- programmation linéaire à deux produits (1.4.2.8) ---------- */
  G.programmeLineaire = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'px', lab: 'Profit par table', min: 10, max: 90, step: 5, val: 40, f: function (x) { return fr(x, 0) + '\u00a0€'; } },
      { k: 'M', lab: 'Heures de machine', min: 60, max: 200, step: 5, val: 100, f: function (x) { return fr(x, 0); } },
      { k: 'T', lab: 'Heures de travail', min: 40, max: 120, step: 5, val: 80, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var py = 30, bord = function (x) { return Math.max(0, Math.min(v.M - 2 * x, v.T - x)); }, xm = Math.min(v.M / 2, v.T), ym = Math.min(v.M, v.T), S = [[0, 0], [xm, 0]];
      if (v.M > v.T && 2 * v.T > v.M) S.push([v.M - v.T, 2 * v.T - v.M]);
      S.push([0, ym]);
      var val = function (s) { return v.px * s[0] + py * s[1]; }, best = Math.max.apply(null, S.map(val)), O = S.filter(function (s) { return best - val(s) < 1e-9; });
      // dual : le moins cher des trois sommets de { 2u + w ≥ profit d'une table, u + w ≥ 30 }
      var U = [[Math.max(v.px / 2, py), 0], [0, Math.max(v.px, py)]]; if (v.px >= py && 2 * py >= v.px) U.push([v.px - py, 2 * py - v.px]);
      var du = U.reduce(function (a, b) { return v.M * b[0] + v.T * b[1] < v.M * a[0] + v.T * a[1] - 1e-9 ? b : a; });
      var R = Repere(cad.hote, { x0: 0, x1: 120, y0: 0, y1: 120, H: p.H || 420, lx: 'tables $x$', ly: 'chaises $y$', aria: 'Productions possibles et droites de profit constant' });
      R.aire(bord, function () { return 0; }, 0, xm, C.s2, 0.16);
      R.segment(0, v.M, v.M / 2, 0, { stroke: C.s2, 'stroke-width': 2.2 }); R.segment(0, v.T, v.T, 0, { stroke: VERT3, 'stroke-width': 2.2 });
      [0.5, 0.75].forEach(function (q) { R.segment(0, q * best / py, q * best / v.px, 0, { stroke: C.s1, 'stroke-width': 1.2, 'stroke-dasharray': '3 5' }); });
      R.segment(0, best / py, best / v.px, 0, { stroke: C.s1, 'stroke-width': 2.4, 'stroke-dasharray': '7 5' });
      S.forEach(function (s) { R.point(s[0], s[1], C.encre, 4, true); }); O.forEach(function (s) { R.point(s[0], s[1], C.s1, 7); });
      cad.legende([{ nom: 'heures de machine', col: C.s2 }, { nom: 'heures de travail', col: VERT3 }, { nom: 'profit constant', col: C.s1, tirets: true }]);
      var o = O[0];
      cad.cotes('<span><em>Production</em> <b>' + (O.length > 1 ? 'tout un côté du polygone' : fr(o[0], 0) + '\u00a0table' + (o[0] >= 2 ? 's' : '') + ' et ' + fr(o[1], 0) + '\u00a0chaise' + (o[1] >= 2 ? 's' : '')) + '</b></span><span><em>Profit</em> <b>' + fr(best, 0) + '\u00a0€</b></span><span><em>Valeur d’une heure de plus</em> machine <b>' + fr(du[0], 1) + '\u00a0€</b>, travail <b>' + fr(du[1], 1) + '\u00a0€</b></span><span class="gc-regime">' + (O.length > 1 ? 'La droite de profit est parallèle à une contrainte : toutes les productions de ce côté rapportent autant.' : (du[0] > 0 && du[1] > 0 ? 'Les deux ressources sont épuisées : chacune a une valeur.' : 'Une seule ressource limite la production : une heure de plus de l’autre ne rapporterait rien.')) + '</span>');
      R.survol([{ nom: 'chaises au plus', f: function (x) { return x <= xm ? bord(x) : null; }, col: C.s2, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return fr(x, 0) + ' tables'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- quelle répartition choisir ? (3.2.2.2) : un revenu de 100, u_A = a√x, u_B = √(100 − x) ---------- */
  G.justice = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Aversion pour l’inégalité $η$', min: 0, max: 100, step: 1, val: 0, f: function (s) { return s === 100 ? 'infinie (Rawls)' : fr(s / (100 - s), 2) + (s === 0 ? ' (utilitarisme)' : ''); } },
      { k: 'a', lab: 'Rapport $a/b$ : la première personne tire plus de satisfaction du revenu', min: 1, max: 3, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var q = Math.pow(v.a, 2 * (1 - 2 * v.s / 100)), x = 100 * q / (1 + q), A = v.a * Math.sqrt(x), B = Math.sqrt(100 - x), eta = v.s === 100 ? 60 : v.s / (100 - v.s), pw = 1 - Math.min(60, eta);
      var fr_ = function (u) { return u <= 10 * v.a ? Math.sqrt(Math.max(0, 100 - u * u / v.a / v.a)) : null; };
      var iso = function (u) { if (u <= 0) return null; if (Math.abs(pw) < 1e-6) return A * B / u; var k = 1 + Math.pow(A / B, pw) * (1 - Math.pow(u / A, pw)); return k > 0 ? B * Math.pow(k, 1 / pw) : null; };
      var R = Repere(cad.hote, { x0: 0, x1: 32, y0: 0, y1: 14, H: p.H || 400, lx: 'satisfaction de la première personne', ly: 'satisfaction de la seconde', aria: 'Frontière des satisfactions possibles et répartition choisie' });
      R.aire(function (u) { return fr_(u) || 0; }, function () { return 0; }, 0, 10 * v.a, C.s2, 0.12);
      R.courbe(fr_, 0, 10 * v.a, { stroke: C.s2, 'stroke-width': 2.8 }, 500);
      R.segment(0, 0, 14, 14, { stroke: C.pale, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }); R.etiquette(11.5, 11.5, 'satisfactions égales', { dx: 8, dy: 4, taille: 12, col: C.gris });
      R.courbe(iso, eta > 30 ? A : 0.05, 32, { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, 900);
      if (eta > 30) R.segment(A, B, A, 14, { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' });   // cas limite de Rawls : courbe en équerre
      var U = v.a * v.a / (1 + v.a * v.a) * 100, pt = function (y) { return [v.a * Math.sqrt(y), Math.sqrt(100 - y)]; };
      if (v.a > 1.05) { [[U, 'utilitarisme'], [50, 'partage égal du revenu'], [100 - U, 'Rawls']].forEach(function (e) { var k = pt(e[0]); R.point(k[0], k[1], C.encre, 4, true); if (!R.etroit || e[0] !== 50) R.etiquette(k[0], k[1], e[1], { dx: 9, dy: -8, taille: 12 }); }); }
      R.point(A, B, C.s1, 7);
      cad.legende([{ nom: 'répartitions efficaces', col: C.s2 }, { nom: 'même bien-être collectif', col: C.s3, tirets: true }, { nom: 'répartition choisie', col: C.s1 }]);
      cad.cotes('<span><em>Revenu de la première personne</em> <b>' + fr(x, 0) + '</b>, de la seconde <b>' + fr(100 - x, 0) + '</b></span><span><em>Satisfactions</em> <b>' + fr(A, 1) + '</b> et <b>' + fr(B, 1) + '</b>, somme ' + fr(A + B, 1) + '</span><span class="gc-regime">' + (v.a < 1.05 ? 'Deux personnes identiques : toutes les théories conseillent le partage égal.' : (v.s < 45 ? 'La société accorde peu d’importance à l’inégalité : elle donne davantage à celui qui en tire le plus de satisfaction.' : (v.s <= 55 ? 'Le revenu est partagé presque également, quelles que soient les satisfactions.' : 'La société se soucie surtout du moins satisfait : elle lui donne davantage de revenu.'))) + '</span>');
      R.survol([{ nom: 'seconde personne, au plus', f: fr_, col: C.s2, fv: function (y) { return fr(y, 1); } }], { fx: function (u) { return 'première personne ' + fr(u, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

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

  /* Figures fixes : largeur en pixels tirée de la colonne. Sur iPhone, Safari garde parfois la largeur d'une mise en page
     antérieure et le dessin déborde à droite ; la largeur explicite l'oblige à le redessiner à la bonne taille. */
  function tailles() {
    document.querySelectorAll('.gd-tiers svg.gt-svg').forEach(function (s) {
      var c = s.parentElement, m = c && c.closest('main'), v = s.viewBox && s.viewBox.baseVal;
      if (!c || !c.clientWidth || !v || !v.width) return;
      var L = Math.min(c.clientWidth, m ? m.clientWidth : c.clientWidth, parseFloat(s.style.maxWidth) || 1e4);
      if (Math.abs(parseFloat(s.style.width) - L) < 0.5 && Math.abs(s.getBoundingClientRect().width - L) < 1) return;
      s.style.width = L + 'px'; s.style.height = (L * v.height / v.width).toFixed(2) + 'px';
    });
  }
  function suivreTailles() {
    if (!document.querySelector('.gd-tiers svg.gt-svg')) return;
    var att = 0, plus = function () { cancelAnimationFrame(att); att = requestAnimationFrame(tailles); };
    tailles();
    ['load', 'resize', 'orientationchange', 'pageshow'].forEach(function (e) { window.addEventListener(e, plus); });
    document.addEventListener('toggle', plus, true);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(plus);
    if (window.ResizeObserver) { var o = new ResizeObserver(plus); document.querySelectorAll('.gd-tiers').forEach(function (d) { o.observe(d); }); }
    window.addEventListener('beforeprint', function () { document.querySelectorAll('.gd-tiers svg.gt-svg').forEach(function (s) { s.style.width = ''; s.style.height = ''; }); });
    window.addEventListener('afterprint', plus);
  }

  function lancer() {
    infobulles();
    suivreTailles();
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

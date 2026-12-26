/* Prép'ENA — graphiques interactifs du cours (remplacent les dessins TikZ).
   Chaque graphique : <div class="graphe" data-graphe="nom" data-p='{…}'>. Survol : réticule et valeurs ; curseurs : paramètres. */
(function () {
  'use strict';
  function eurAvant(t) { return String(t).replace(/^([+−-]?)/, '$1€').replace(/^([+−-]?€\d)(\d{3})(?=\.|$)/, '$1,$2'); }   // symbole monétaire devant le montant
  var NS = 'http://www.w3.org/2000/svg';
  var C = { encre: '#1D1B18', gris: '#5E584F', pale: '#8A8377', grille: '#E9E2D4', axe: '#3B3732', s1: '#9E2638', s2: '#2C6DB5', s3: '#C5731C', fond: '#FFFDF8' };
  var SANS = "'Public Sans', system-ui, sans-serif", SERIF = "'Literata', Georgia, serif";
  var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function uni(x, d, mot, suite) { return fr(x, d) + '\u00a0' + mot + ' ' + suite; }   // accord de « million » et « milliard »
  function fr(x, d) {
    if (!isFinite(x)) return '—';
    if (d === undefined) d = Math.abs(x) >= 100 ? 0 : (Math.abs(x) >= 10 ? 1 : 2);
    var t = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    if (d > 0) t = t.replace(/0+$/, '').replace(/\.$/, '');
    var neg = t.charAt(0) === '-'; if (neg) t = t.slice(1);
    if (t === '0') neg = false;
    var pr = t.split('.'), ent = pr[0].length > 4 ? pr[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') : pr[0];
    return (neg ? '−' : '') + ent + (pr[1] ? '.' + pr[1] : '');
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
        el('title', {}, tri).textContent = 'Point outside the scale of the chart';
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
    var NOMS = { call: 'call', put: 'put', sj: 'share' };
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
      var R = Repere(cad.hote, { x0: x0, x1: x1, y0: y0, y1: y1, H: p.H || 380, lx: '$S_{T}', ly: 'net gain', aria: p.aria || 'Payoff profile at maturity' });
      var cols = [C.s2, C.s3, C.pale], series = [], leg = [];
      if (p.jambes.length > 1) {
        p.jambes.forEach(function (j, i) {
          var f = function (S) { return gain(j, S); };
          R.courbe(f, x0, x1, { stroke: cols[i % 3], 'stroke-width': 2, 'stroke-opacity': 0.85 }, 400);
          series.push({ nom: j.nom, f: f, col: cols[i % 3] }); leg.push({ nom: j.nom, col: cols[i % 3] });
        });
      }
      R.courbe(total, x0, x1, { stroke: C.s1, 'stroke-width': 3 }, 400);
      series.push({ nom: p.nomTotal || 'position', f: total, col: C.s1 }); leg.push({ nom: p.nomTotal || 'total position', col: C.s1 });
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
      var gainTxt = pe > 1e-9 ? 'unlimited (increases with ' + htmlMath('$S_{T}') + ')' : (pd < -1e-9 && total(0) > gmax ? fr(total(0), 1) + ' (if ' + htmlMath('$S_{T}') + ' = 0)' : fr(gmax, 1));
      var perteTxt = pe < -1e-9 ? 'unlimited (increases with ' + htmlMath('$S_{T}') + ')' : (pd > 1e-9 && total(0) < gmin ? fr(-total(0), 1) + ' (if ' + htmlMath('$S_{T}') + ' = 0)' : fr(-gmin, 1));
      if (gmin >= 0 && pe >= -1e-9) perteTxt = 'none';
      cad.cotes('<span><em>Break-even point' + (seuils.length !== 1 ? 's' : '') + '</em> ' + (seuils.length ? seuils.map(function (s) { return htmlMath('$S_{T}') + ' = ' + fr(s, 1); }).join(' and ') : 'none') + '</span>' +
        '<span><em>Maximum gain</em> ' + gainTxt + '</span><span><em>Maximum loss</em> ' + perteTxt + '</span>');
      R.survol(series, { fx: function (x) { return htmlMath('$S_{T}') + ' = ' + fr(x, 1); }, pas: (x1 - x0) / 200 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- IS/LM (IS : i = 10 + d − Y ; LM : trappe à i = 2, phase normale i = Y − c, cas classique Y = 7 + c) ----------
     Curseur « situation de départ » (21 décembre 2026) : il déplace IS avant la politique étudiée, pour partir de la trappe à
     liquidité, de la phase normale ou du cas classique ; un déplacement de LM la translate parallèlement (même pente). */
  G.islm = function (zone, p) {
    var cad = Cadre(zone), defs = [], V = 7;
    var NOM = { trappe: 'liquidity trap', normal: '“normal” phase', classique: 'classical case' };
    function IS(d) { return function (Y) { return 10 + d - Y; }; }
    function LM(c) { return function (Y) { return Y <= 2 + c ? 2 : (Y <= V + c ? Y - c : NaN); }; }
    function eq(d, c) {
      var Y = (10 + d + c) / 2, i = (10 + d - c) / 2, reg = 'normal';
      if (i < 2) { i = 2; Y = 8 + d; reg = 'trappe'; } else if (Y > V + c) { Y = V + c; i = 10 + d - Y; reg = 'classique'; }
      return { Y: Y, i: i, reg: reg };
    }
    var depart = !p.base && (p.budget || p.monnaie);
    if (depart) defs.push({ k: 'd0', lab: 'Starting situation', min: -7.5, max: 6.5, step: 0.25, val: 0, f: function (x) { var e = eq(x, 0); return Math.abs(e.Y - V) < 1e-9 ? 'bend between normal phase and classical case' : (Math.abs(e.i - 2) < 1e-9 && e.reg === 'normal' ? 'bend between trap and normal phase' : NOM[e.reg]); } });
    if (p.budget) defs.push({ k: 'd', lab: p.labBudget || 'Fiscal policy: shift in IS', min: p.budget[0], max: p.budget[1], step: 0.25, val: p.d || 0, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 2); } });
    if (p.monnaie) defs.push({ k: 'c', lab: 'Monetary policy: shift in LM', min: p.monnaie[0], max: p.monnaie[1], step: 0.25, val: p.c || 0, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 2); } });
    var v = cad.curseurs(defs, dessiner);
    function tracerLM(R, c, st) {
      // segment horizontal (trappe), segment de pente 1 (phase normale), segment vertical (cas classique) ; si le coude de la
      // trappe sort du repère (c < −2), LM coupe l'axe des ordonnées en i = −c, sans changer de pente
      var pts = 2 + c >= 0 ? [[0, 2], [2 + c, 2], [V + c, V], [V + c, 13]] : [[0, -c], [V + c, V], [V + c, 13]];
      R.chemin(pts, st);
    }
    var COM = {
      budget: {
        trappe: 'In a liquidity trap, the interest rate remains at its floor: fiscal policy is fully effective, with no crowding out, and income changes by the full amount of the shift in IS.',
        normal: 'In the “normal” phase, the interest rate moves in the same direction as public expenditure: crowding out is partial and, with the slopes chosen here, income changes by only half of the shift in IS.',
        classique: 'In the classical case, LM is vertical: fiscal policy changes only the interest rate, crowding out is total and income remains unchanged.'
      },
      monnaie: {
        trappe: 'In a liquidity trap, the additional money is hoarded and the interest rate can fall no further: monetary policy is ineffective, income does not change.',
        normal: 'In the “normal” phase, monetary policy changes the interest rate, and therefore investment and income: it is effective.',
        classique: 'In the classical case, money is used only for transactions: income changes by the full amount of the shift in LM, monetary policy is fully effective.'
      }
    };
    function dessiner() {
      cad.vider();
      var d0 = depart ? v.d0 : 0;
      var d = p.budget ? v.d : (p.d || 0), c = p.monnaie ? v.c : (p.c || 0);
      var choc = (d !== 0 || c !== 0) && !p.base, D = d0 + d;
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 12, H: p.H || 400, xt: false, yt: false, g: 30, lx: 'income $Y', ly: 'interest rate $i', aria: p.aria || 'IS/LM model' });
      var E0 = p.base ? eq(d, c) : eq(d0, 0), E1 = p.base ? E0 : eq(D, c);
      var leg = [];
      if (choc) {
        if (d) R.courbe(IS(d0), 0, 10 + d0, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.7 });
        if (c) tracerLM(R, 0, { stroke: C.s1, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.7 });
        leg.push({ nom: d && c ? 'Initial IS and LM' : (d ? 'initial IS' : 'initial LM'), col: C.pale, tirets: true });
      }
      var Dt = p.base ? d : D;
      R.courbe(IS(Dt), 0, 10 + Dt, { stroke: C.s2, 'stroke-width': 3 });
      tracerLM(R, c, { stroke: C.s1, 'stroke-width': 3 });
      leg.unshift({ nom: choc && d ? 'IS after fiscal policy' : 'IS', col: C.s2 }, { nom: choc && c ? 'LM after monetary policy' : 'LM', col: C.s1 });
      cad.legende(leg);
      var xl = Math.max(0.6, Math.min(10 + Dt, 11.6) - 0.15);
      R.etiquette(xl, Math.min(11.5, IS(Dt)(xl) + 0.45), d && choc ? 'IS′' : 'IS', { anchor: 'end', col: C.s2, gras: true });
      R.etiquette(V + c + 0.2, 11.4, c && choc ? 'LM′' : 'LM', { col: C.s1, gras: true });
      var gl = { taille: 11, col: C.gris };
      if (2 + c > 0.6) R.etiquette(Math.max(0.3, (2 + c) / 2), 2, 'trap', Object.assign({ anchor: 'middle', dy: 16 }, gl));
      R.etiquette(V + c, 9.7, 'classical case', Object.assign({ anchor: 'end', dx: -8 }, gl));
      R.etiquette((Math.max(2 + c, 0) + V + c) / 2 + 0.3, (Math.max(2, -c) + V) / 2, '“normal” phase', Object.assign({ anchor: 'start', dx: 12, dy: 16 }, gl));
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
      var REG = { trappe: 'liquidity trap: monetary policy is ineffective, fiscal policy fully effective', normal: '“normal” phase of LM: fiscal and monetary policies are both effective (the fiscal stimulus is partially crowded out)', classique: 'classical case: fiscal policy only raises the rate (total crowding out), monetary policy is fully effective' };
      var t = '';
      if (choc) {
        var dY = E1.Y - E0.Y, di = E1.i - E0.i;
        t = '<span><em>Income</em> ' + fr(E0.Y, 2) + ' → <b>' + fr(E1.Y, 2) + '</b> (' + (dY >= 0 ? '+' : '') + fr(dY, 2) + ')</span><span><em>Interest rate</em> ' + fr(E0.i, 2) + ' → <b>' + fr(E1.i, 2) + '</b> (' + (di >= 0 ? '+' : '') + fr(di, 2) + ')</span>';
        if (d && !c) { var ev = (10 + D - E0.i) - E1.Y; if (Math.abs(ev) > 0.01) t += '<span><em>Crowding-out effect</em> ' + fr(Math.abs(ev), 2) + ' (at an unchanged rate, income would have reached ' + fr(10 + D - E0.i, 2) + ')</span>'; }
        var pol = d && !c ? 'budget' : (c && !d ? 'monnaie' : null);
        var com = '';
        if (E0.reg === E1.reg) com = 'Start and end in the ' + NOM[E1.reg] + '. ' + (pol ? COM[pol][E1.reg] : REG[E1.reg].charAt(0).toUpperCase() + REG[E1.reg].slice(1) + '.');
        else com = 'Start in the ' + NOM[E0.reg] + ', end in the ' + NOM[E1.reg] + ': the policy moves the economy to a different regime, and its effect combines the two cases. ' + (pol ? COM[pol][E1.reg] : '');
        t += '<span class="gc-regime">' + com + '</span>';
      } else {
        t = '<span><em>Equilibrium</em> ' + htmlMath('$Y^{*}') + ' = ' + fr(E1.Y, 2) + ', ' + htmlMath('$i^{*}') + ' = ' + fr(E1.i, 2) + '</span><span class="gc-regime">' + REG[E1.reg].charAt(0).toUpperCase() + REG[E1.reg].slice(1) + '.</span>';
      }
      cad.cotes(t);
      var series = [{ nom: choc && d ? 'IS′' : 'IS', f: IS(Dt), col: C.s2 }, { nom: choc && c ? 'LM′' : 'LM', f: LM(c), col: C.s1 }];
      if (choc) { if (d) series.push({ nom: 'initial IS', f: IS(d0), col: C.pale }); if (c) series.push({ nom: 'initial LM', f: LM(0), col: C.pale }); }
      R.survol(series, { fx: function (x) { return htmlMath('$Y') + ' = ' + fr(x, 2); }, pas: 0.05 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Solow (fonction de production √k), construction en quatre étapes ---------- */
  G.solow1 = function (zone, p) {
    var cad = Cadre(zone), et = p.etape || 4;
    var v = et === 4 ? cad.curseurs([
      { k: 's', lab: 'Saving rate $s', min: 0.05, max: 0.5, step: 0.01, val: 0.2, f: function (x) { return fr(x, 2); } },
      { k: 'dl', lab: 'Depreciation rate $δ', min: 0.02, max: 0.12, step: 0.005, val: 0.05, f: function (x) { return fr(x, 3); } }
    ], dessiner) : { s: 0.2, dl: 0.05 };
    function dessiner() {
      cad.vider();
      var s = v.s, dl = v.dl, ks = Math.pow(s / dl, 2), ys = s / dl, is = s * ys, cs = ys - is;
      var x1 = et === 4 ? Math.max(36, Math.ceil(ks * 1.35 / 10) * 10) : 36, y1 = Math.max(6.5, Math.ceil(Math.sqrt(x1) * 1.12));
      var R = Repere(cad.hote, { x0: 0, x1: x1, y0: 0, y1: y1, H: p.H || 380, lx: 'capital per head $k', ly: 'output per head $y', aria: 'Solow model: output, investment and depreciation per head' });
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
        cad.cotes('<span><em>Steady state</em> ' + htmlMath('$k^{*}') + ' = (s/δ)² = <b>' + fr(ks, 2) + '</b></span><span>' + htmlMath('$y^{*}') + ' = ' + fr(ys, 2) + '</span><span>' + htmlMath('$i^{*}') + ' = ' + fr(is, 2) + '</span><span>' + htmlMath('$c^{*}') + ' = ' + fr(cs, 2) + '</span>');
      }
      R.survol(series, { fx: function (x) { return htmlMath('$k') + ' = ' + fr(x, 1); }, pas: x1 / 360 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Solow avec progrès technique (unités de travail efficace) ---------- */
  G.solow2 = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Saving rate $s', min: 0.1, max: 0.6, step: 0.01, val: 0.35, f: function (x) { return fr(x, 2); } },
      { k: 'a', lab: 'Capital elasticity $α', min: 0.15, max: 0.5, step: 0.01, val: 0.25, f: function (x) { return fr(x, 2); } },
      { k: 'm', lab: '$δ + γ + n', min: 0.2, max: 0.7, step: 0.01, val: 0.45, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = v.s, a = v.a, m = v.m, ks = Math.pow(s / m, 1 / (1 - a)), ys = Math.pow(ks, a);
      var x1 = Math.max(1, Math.ceil(ks * 1.4 * 5) / 5), y1 = Math.max(1.05, Math.ceil(Math.pow(x1, a) * 1.12 * 10) / 10);
      var R = Repere(cad.hote, { x0: 0, x1: x1, y0: 0, y1: y1, H: p.H || 380, lx: 'capital per effective worker $k̃', ly: 'income per effective worker $ỹ', aria: 'Equilibrium of the Solow model in effective labour units' });
      var f = function (k) { return Math.pow(k, a); }, i = function (k) { return s * Math.pow(k, a); }, dk = function (k) { return m * k; };
      R.courbe(f, 0, x1, { stroke: C.s1, 'stroke-width': 3 }, 400);
      R.courbe(i, 0, x1, { stroke: C.s2, 'stroke-width': 2.5 }, 400);
      R.courbe(dk, 0, x1, { stroke: C.s3, 'stroke-width': 2.5 }, 2);
      R.etiquette(x1, f(x1), '$ỹ$ = $k̃^{α}', { anchor: 'end', dy: 18, col: C.s1, gras: true });
      R.etiquette(x1, i(x1), '$s k̃^{α}', { anchor: 'end', dy: 18, col: C.s2, gras: true });
      var xe = Math.min(x1, y1 / m); R.etiquette(xe, dk(xe), '$(δ + γ + n) k̃', { anchor: 'end', dx: -8, dy: -6, col: C.s3, gras: true });
      cad.legende([{ nom: 'output $k̃^{α}', col: C.s1 }, { nom: 'investment $s k̃^{α}', col: C.s2 }, { nom: 'break-even investment $(δ+γ+n) k̃', col: C.s3 }]);
      R.guide(ks, ys, '$k̃^{*}', '$ỹ^{*}'); R.guide(ks, s * ys, null, '$s ỹ^{*}');
      R.point(ks, ys, C.s1, 5); R.point(ks, s * ys, C.s2, 6);
      cad.cotes('<span><em>Steady state</em> ' + htmlMath('$k̃^{*}') + ' = (s / (δ+γ+n))<sup>1/(1−α)</sup> = <b>' + fr(ks, 3) + '</b></span><span>' + htmlMath('$ỹ^{*}') + ' = ' + fr(ys, 3) + '</span><span>consumption per effective worker ' + fr((1 - s) * ys, 3) + '</span>');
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
      var jeux = p.series || [{ nom: p.nomDonnees || 'Data', points: p.points }];
      var opts = jeux.map(function (s, i) { return ['d' + i, s.nom]; });
      var defaut = 'd' + (p.defaut != null ? p.defaut : 0);
      serie = jeux[+defaut.slice(1)]; pts = serie.points;
      opts.push(['pareto', 'Pareto distribution (adjustable parameter)']);
      cad.choix('Distribution', opts, defaut, function (m) {
        if (m === 'pareto') mode = 'pareto';
        else { mode = 'donnees'; serie = jeux[+m.slice(1)]; pts = serie.points; }
        reg.hidden = m !== 'pareto'; dessiner();
      });
      var rr = cad.curseurs([{ k: 'a', lab: 'Parameter $α$ (the higher it is, the more equal the distribution)', min: 1.1, max: 5, step: 0.05, val: 2.2, f: function (x) { return fr(x, 2); } }], dessiner);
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
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: 0, y1: 1, iso: 470, xt: [0, 0.2, 0.4, 0.6, 0.8, 1], yt: [0, 0.2, 0.4, 0.6, 0.8, 1], fx: function (t) { return fr(100 * t, 0) + '%'; }, fy: function (t) { return fr(100 * t, 0) + '%'; }, lx: 'cumulative share of the population', ly: 'cumulative share of income', aria: 'Lorenz curve' });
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
      cad.legende([{ nom: 'Lorenz curve', col: C.s1 }, { nom: 'perfect equality', col: C.encre, tirets: true }]);
      cad.cotes((p.gini ? '<span><em>Gini index</em> G = A / (A + B) = <b>' + fr(gini, 2) + '</b>' + (mode === 'donnees' && serie && serie.gini != null ? ' (calculated from deciles; published index: ' + fr(serie.gini, 3) + ')' : '') + '</span>' : '') +
        (mode === 'donnees' ? '<span>The poorest 50% receive ' + fr(100 * L(0.5), 1) + '% of income; the richest 10%, ' + fr(100 * (1 - L(0.9)), 1) + '%.</span>' : '<span>The poorest 50% receive ' + fr(100 * L(0.5), 1) + '% of income.</span>'));
      R.survol([{ nom: 'of income', f: L, col: C.s1, fv: function (y) { return fr(100 * y, 1) + '%'; } }], {
        fx: function (x) { return 'the poorest ' + fr(100 * x, 0) + '%'; },
        snap: mode === 'donnees' ? function (x) { var m = pts[0][0], dm = 9; pts.forEach(function (q) { if (Math.abs(q[0] - x) < dm) { dm = Math.abs(q[0] - x); m = q[0]; } }); return m; } : null,
        pas: mode === 'donnees' ? null : 0.01
      });
    }
    dessiner(); relancer(zone, dessiner);
    if (p.tableau) {
      var det = document.createElement('details'); det.className = 'gc-donnees';
      det.innerHTML = '<summary>Data for the curve</summary><table><thead><tr><th>Cumulative share of the population</th><th>Cumulative share of income</th></tr></thead><tbody>' +
        pts.map(function (q) { return '<tr><td>' + fr(100 * q[0], 0) + '%</td><td>' + fr(100 * q[1], 1) + '%</td></tr>'; }).join('') + '</tbody></table>';
      zone.appendChild(det);
    }
  };

  /* ---------- coûts et recettes de l'entreprise ---------- */
  G.couts = function (zone, p) {
    var cad = Cadre(zone), defs = [
      { k: 'F', lab: 'Fixed costs', min: 2, max: 20, step: 0.5, val: 10, f: function (x) { return fr(x, 1); } },
      { k: 'c', lab: 'Cost parameter $c$ (C = F + c q²)', min: 0.5, max: 4, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }];
    if (p.mode === 'revenue') defs.push({ k: 'a', lab: 'Revenue parameter $a$ (R = a q − q²)', min: 6, max: 20, step: 0.5, val: 12, f: function (x) { return fr(x, 1); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var F = v.F, c = v.c, a = v.a || 12;
      var Cq = function (q) { return F + c * q * q; }, Cm = function (q) { return 2 * c * q; }, CM = function (q) { return q > 0.02 ? Cq(q) / q : NaN; };
      var Rq = function (q) { return a * q - q * q; }, Rm = function (q) { return a - 2 * q; };
      var qs = p.mode === 'revenue' ? a / (2 * (c + 1)) : Math.sqrt(F / c);
      var x1 = Math.max(4, Math.ceil(qs * 1.8)), y1 = p.mode === 'revenue' ? Math.max(40, Math.ceil(Math.max(Rq(a / 2), Cq(qs) * 1.4) / 10) * 10) : 40;
      var R = Repere(cad.hote, { x0: 0, x1: x1, y0: 0, y1: y1, H: p.H || 380, lx: 'quantity $q', ly: 'monetary units', aria: 'Costs and revenue as a function of the quantity produced' });
      var series = [{ nom: 'total cost $C(q)', f: Cq, col: C.encre }];
      R.courbe(Cq, 0, x1, { stroke: C.encre, 'stroke-width': 2.5 });
      R.courbe(Cm, 0, x1, { stroke: C.s1, 'stroke-width': 2.5 }); series.push({ nom: 'marginal cost $C′(q)', f: Cm, col: C.s1 });
      if (p.mode === 'revenue') {
        R.courbe(Rq, 0, x1, { stroke: C.pale, 'stroke-width': 2.5 }); series.push({ nom: 'total revenue $R(q)', f: Rq, col: C.pale });
        R.courbe(Rm, 0, x1, { stroke: C.s2, 'stroke-width': 2.5 }); series.push({ nom: 'marginal revenue $R′(q)', f: Rm, col: C.s2 });
        R.guide(qs, Cm(qs), '$q^{*}', null); R.point(qs, Cm(qs), C.s1, 6);
        R.etiquette(qs, Cm(qs), '$C′(q)$ = $R′(q)', { dx: 10, dy: 18, taille: 12.5 });
        var pi = Rq(qs) - Cq(qs);
        cad.cotes('<span><em>Optimum</em> ' + htmlMath('$q^{*}') + ' = ' + fr(qs, 2) + ' (marginal cost = marginal revenue = ' + fr(Cm(qs), 2) + ')</span><span><em>Profit</em> R − C = ' + fr(Rq(qs), 2) + ' − ' + fr(Cq(qs), 2) + ' = <b>' + fr(pi, 2) + '</b></span>');
      } else {
        R.courbe(CM, 0.02, x1, { stroke: C.s2, 'stroke-width': 2.5 }); series.push({ nom: 'average cost $CM(q)', f: CM, col: C.s2 });
        R.segment(0.02 * x1, 0, 0.02 * x1, F, { stroke: C.gris, 'stroke-width': 1.2 }, 'annot');
        R.etiquette(0.02 * x1, F / 2, 'fixed costs', { dx: 6, taille: 12, col: C.gris });
        R.guide(qs, Cm(qs), '$q^{*}', null); R.point(qs, Cm(qs), C.s1, 6);
        R.etiquette(qs, Cm(qs), '$C′(q)$ = $CM(q)', { dx: 10, dy: 18, taille: 12.5 });
        cad.cotes('<span><em>Minimum average cost</em> ' + htmlMath('$q^{*}') + ' = √(F/c) = ' + fr(qs, 2) + ', where ' + htmlMath('$C′(q^{*})') + ' = ' + htmlMath('$CM(q^{*})') + ' = <b>' + fr(Cm(qs), 2) + '</b></span>');
      }
      cad.legende(series.map(function (q) { return { nom: q.nom, col: q.col }; }));
      R.survol(series, { fx: function (x) { return htmlMath('$q') + ' = ' + fr(x, 2); }, pas: x1 / 200 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- frontière efficiente et droite de marché des capitaux ---------- */
  G.frontiere = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([{ k: 'rf', lab: 'Risk-free rate $r_{f}', min: 0, max: 6, step: 0.25, val: 2, f: function (x) { return fr(x, 2) + '%'; } }], dessiner);
    var A = 46, B = 65.75, M0 = 7.3, smin = Math.sqrt(B);
    function sig(mu) { return Math.sqrt(A * (mu - M0) * (mu - M0) + B); }
    function muEff(s) { return s < smin ? NaN : M0 + Math.sqrt((s * s - B) / A); }
    function dessiner() {
      cad.vider();
      var rf = v.rf, a = B / (A * (M0 - rf)), muT = M0 + a, sT = sig(muT), sh = (muT - rf) / sT;
      var R = Repere(cad.hote, { x0: 0, x1: 35, y0: 0, y1: 14, H: p.H || 420, xt: [0, 5, 10, 15, 20, 25, 30, 35], yt: [0, 2, 4, 6, 8, 10, 12, 14], fx: function (t) { return t + '%'; }, fy: function (t) { return t + '%'; }, lx: 'standard deviation $σ_{P}', ly: 'expected return $μ_{P}', aria: 'Portfolio frontier and capital market line' });
      var bas = [], haut = [];
      for (var mu = 2.2; mu <= M0; mu += 0.02) bas.push([sig(mu), mu]);
      for (mu = M0; mu <= 12.3; mu += 0.02) haut.push([sig(mu), mu]);
      R.chemin(bas, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 });
      R.chemin(haut, { stroke: C.s2, 'stroke-width': 3 });
      var cml = function (s) { return rf + sh * s; };
      R.courbe(cml, 0, Math.min(35, (14 - rf) / sh), { stroke: C.s1, 'stroke-width': 2.5 }, 2);
      cad.legende([{ nom: 'efficient frontier', col: C.s2 }, { nom: 'inefficient portfolios', col: C.s2, tirets: true }, { nom: 'capital market line', col: C.s1 }]);
      R.point(0, rf, C.s1, 5); R.etiquette(0, rf, '$r_{f}', { dx: 8, dy: -8 });
      R.point(20, 10, C.encre, 4.5); R.etiquette(20, 10, '$A_{1}', { dx: 8, dy: 14 });
      R.point(12, 6, C.encre, 4.5); R.etiquette(12, 6, '$A_{2}', { dx: 8, dy: 14 });
      R.point(smin, M0, C.s3, 5.5); R.etiquette(smin, M0, 'minimum variance', { dx: 12, dy: 24, taille: 12, col: C.gris });
      R.point(sT, muT, C.s1, 6.5); R.etiquette(sT, muT, '$T', { anchor: 'end', dx: -10, dy: -9, gras: true, col: C.s1 });
      cad.cotes('<span><em>Tangency portfolio</em> σ = ' + fr(sT, 2) + '%, μ = ' + fr(muT, 2) + '%</span><span><em>Sharpe ratio</em> (μ<sub>T</sub> − r<sub>f</sub>) / σ<sub>T</sub> = <b>' + fr(sh, 3) + '</b></span>');
      R.survol([{ nom: 'market line', f: cml, col: C.s1, fv: function (y) { return fr(y, 2) + '%'; } }, { nom: 'efficient frontier', f: muEff, col: C.s2, fv: function (y) { return fr(y, 2) + '%'; } }], { fx: function (x) { return 'σ = ' + fr(x, 1) + '%'; }, pas: 0.1 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- diagramme de phase chômage–inflation (trajectoire en spirale) ---------- */
  G.phase = function (zone, p) {
    var cad = Cadre(zone), us = 3, ps = 2.5, depart = [4.7, 2.5], anim = null;
    function dessiner() {
      cad.vider(); if (anim) cancelAnimationFrame(anim);
      var R = Repere(cad.hote, { x0: 0, x1: 6.5, y0: 0, y1: 5.2, H: p.H || 400, xt: false, yt: false, g: 46, lx: '$u_{t}', ly: '$π_{t}', aria: 'Dynamics of unemployment and inflation around equilibrium' });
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
      cad.legende([{ nom: 'stable unemployment: $Δu_{t}$ = 0', col: C.s2 }, { nom: 'stable inflation: $Δπ_{t}$ = 0', col: C.s1 }, { nom: 'path', col: C.s3 }]);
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
      cad.cotes('<span>Click or tap the graph to choose the starting point: the economy converges in a spiral to ' + htmlMath('$(u^{*}, π^{*})') + '.</span>');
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
    cad.choix('Bonds included', p.jeux.map(function (j) { return [j.cle, j.nom]; }), jeu, function (x) { jeu = x; dessiner(); });
    cad.choix('Highlighted date', cs.map(function (c, k) { return [String(k), c.d]; }), sel, function (x) { sel = x; dessiner(); });
    var v = cad.curseurs([{ k: 'm', lab: 'Maturity compared $m', min: 1, max: 30, step: 1, val: 10, f: function (x) { return x + (x > 1 ? ' years' : ' year'); } }], dessiner);
    function dessiner() {
      cad.vider();
      F = cs.map(function (c) { return interp(c[jeu]); });
      var k0 = +sel, x0 = v.m, pt = function (a) { return Math.round(100 * a); };
      var R = Repere(cad.hote, { x0: 0, x1: 30, y0: p.y0, y1: p.y1, H: p.H || 420, xt: [0, 5, 10, 15, 20, 25, 30],
        fx: function (t) { return String(t); }, fy: function (t) { return fr(t, 1) + '%'; },
        lx: 'maturity (years)', ly: 'spot rate (%)', aria: p.aria });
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
      var h = '<span><em>Rate at ' + x0 + (x0 > 1 ? ' years' : ' year') + '</em> ' + cs.map(function (c, k) { return c.an + ': <b>' + deux(F[k](x0)) + '%</b>'; }).join('; ') + '</span>'
        + '<span><em>Slope on ' + cs[k0].d + '</em> 10-year – 2-year <b>' + signe(pente, 0) + ' basis points</b>; 30-year – 10-year <b>' + signe(long, 0) + '</b></span>';
      if (k0 > 0) h += '<span><em>Change since the end of ' + cs[k0 - 1].an + '</em> 1-year <b>' + signe(pt(f0(1) - g0(1)), 0) + '</b>, 10-year <b>' + signe(pt(f0(10) - g0(10)), 0) + '</b>, 30-year <b>' + signe(pt(f0(30) - g0(30)), 0) + '</b> basis points</span>';
      cad.cotes(h + '<span class="gc-regime">' + cs[k0].c + ' ' + p.note + '</span>');
      R.survol(cs.map(function (c, k) { return { nom: c.an, f: F[k], col: COUL[k], fv: function (y) { return deux(y) + '%'; } }; }), {
        snap: function (x) { return Math.max(1, Math.min(30, Math.round(x))); },
        fx: function (x) { return 'Maturity: ' + x + ' year' + (x !== 1 ? 's' : '') + (m.indexOf(x) >= 0 ? '' : ' (interpolated)'); }
      });
    }
    dessiner(); relancer(zone, dessiner);
    var det = document.createElement('details'); det.className = 'gc-donnees';
    det.innerHTML = '<summary>Data for the curves</summary>' + p.jeux.map(function (j) {
      return '<table><thead><tr><th>' + j.nom + '</th>' + cs.map(function (c) { return '<th>' + c.an + '</th>'; }).join('') + '</tr></thead><tbody>' +
        m.map(function (mm, k) { return '<tr><td>' + (mm < 1 ? 12 * mm + ' months' : mm + ' year' + (mm !== 1 ? 's' : '')) + '</td>' + cs.map(function (c) { return '<td>' + deux(c[j.cle][k]) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }).join('');
    zone.appendChild(det);
  };

  /* ---------- le taux à dix ans pays par pays (4.2.2.1), 23 décembre 2026 : taux des deux pays choisis, puis écart entre eux ---------- */
  G.tauxPays = function (zone, p) {
    var cad = Cadre(zone), P = p.pays, N = P[0].v.length, a = p.a, b = p.b, per = String(p.debut), sa, sb;
    var MOIS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    function qui(c) { return P.filter(function (q) { return q.c === c; })[0]; }
    function mois(i) { return MOIS[i % 12] + ' ' + (p.debut + Math.floor(i / 12)); }
    function deux(x) { return (x / 100).toFixed(2).replace('.', fr(0.5, 1).charAt(1)).replace('-', '−'); }
    function ecart(x) { return (x > 0 ? '+' : (x < 0 ? '−' : '')) + fr(Math.abs(x), 0); }
    function X(i) { return p.debut + (i + 0.5) / 12; }
    var opts = P.slice().sort(function (q, r) { return (q.c === 'U2') - (r.c === 'U2') || q.nom.localeCompare(r.nom); }).map(function (q) { return [q.c, q.nom]; });
    cad.choix('Period', [['1993', 'Since 1993'], ['1999', 'Since the creation of the euro'], ['2008', 'Since 2008'], ['2020', 'Since 2020']], per, function (x) { per = x; dessiner(); });
    sb = cad.choix('Compared with', opts, b, function (x) { if (x === a) { a = b; sa.value = a; } b = x; dessiner(); });
    sa = cad.choix('Country', opts, a, function (x) { if (x === b) { b = a; sb.value = b; } a = x; dessiner(); });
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
      var R = Repere(cad.hote, Object.assign({ y0: y0, y1: y1, H: p.H || 350, yt: graduations(y0, y1, 5), fy: function (z) { return fr(z, 1) + '%'; }, ly: 'ten-year yield (%)', aria: 'Ten-year yield: ' + A.nom + ' and ' + B.nom + ', monthly averages, 1993 to 2026' }, axe));
      function ligne(q, st) { R.chemin(q.v.slice(i0).map(function (z, k) { return [X(i0 + k), z === null ? null : z / 100]; }), st); }
      P.forEach(function (q) { if (q.c !== a && q.c !== b && q.c !== 'U2') ligne(q, { stroke: '#D3CABA', 'stroke-width': 1 }); });
      if (A.e > x0 && a !== 'U2') { R.segment(A.e, y0, A.e, y1, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); R.etiquette(A.e, y1, 'joins the euro', { dx: A.e > (x0 + xf) / 2 ? -6 : 6, dy: 12, anchor: A.e > (x0 + xf) / 2 ? 'end' : 'start', taille: 12, col: C.gris }); }
      ligne(B, { stroke: C.s2, 'stroke-width': 2.2 }); ligne(A, { stroke: C.s1, 'stroke-width': 2.8 });
      var f = N - 1, va = A.v[f], vb = B.v[f], haut = va >= vb;
      R.point(X(f), vb / 100, C.s2, 4); R.point(X(f), va / 100, C.s1, 4.5);
      R.etiquette(X(f), va / 100, deux(va) + '%', { dx: 8, dy: haut ? 1 : 8, taille: 12.5, gras: true, col: C.s1 });
      R.etiquette(X(f), vb / 100, deux(vb) + '%', { dx: 8, dy: haut ? 8 : 1, taille: 12.5, col: C.s2 });
      cad.legende([{ nom: A.nom, col: C.s1 }, { nom: B.nom, col: C.s2 }, { nom: 'other euro area countries', col: '#D3CABA' }]);
      function val(q) { return function (x) { var z = q.v[Math.max(0, Math.min(N - 1, Math.floor((x - p.debut) * 12 + 1e-6)))]; return z === null || z === undefined ? null : z; }; }
      var fa = val(A), fb = val(B), snap = function (x) { return X(Math.max(i0, Math.min(N - 1, Math.floor((x - p.debut) * 12 + 1e-6)))); }, quand = function (x) { return mois(Math.max(0, Math.min(N - 1, Math.floor((x - p.debut) * 12 + 1e-6)))); };
      function cent(g) { return function (x) { var z = g(x); return z === null ? null : z / 100; }; }
      R.survol([{ nom: A.nom, f: cent(fa), col: C.s1, fv: function (y) { return deux(Math.round(100 * y)) + '%'; } }, { nom: B.nom, f: cent(fb), col: C.s2, fv: function (y) { return deux(Math.round(100 * y)) + '%'; } }], { snap: snap, pas: 1 / 12, fx: quand });
      // écart entre les deux taux, en points de base, sur le même axe des dates
      var eh = 0, el_ = 0; dA.forEach(function (k) { var z = A.v[k] - B.v[k]; eh = Math.max(eh, z); el_ = Math.min(el_, z); });
      var se = pas((eh - el_) * 1.1 || 10, 4), e0 = el_ < 0 ? el_ - se * 0.35 : 0, e1 = Math.ceil((eh + se * 0.45) / se) * se;
      var Q = Repere(cad.hote, Object.assign({ y0: e0, y1: e1, H: 210, yt: graduations(e0, e1, 4), fy: function (z) { return fr(z, 0); }, ly: 'spread, in basis points', aria: 'Yield spread between ' + A.nom + ' and ' + B.nom + ', in basis points' }, axe));
      var bloc = [];
      E.concat([[0, null]]).forEach(function (q) {
        if (q[1] !== null) { bloc.push(q); return; }
        if (bloc.length > 1) Q.chemin([[bloc[0][0], 0]].concat(bloc, [[bloc[bloc.length - 1][0], 0]]), { fill: C.s1, 'fill-opacity': 0.14, stroke: 'none' });
        bloc = [];
      });
      Q.chemin(E, { stroke: C.s1, 'stroke-width': 2 });
      if (m !== null) {
        var em = A.v[m] - B.v[m], dr = X(m) > (x0 + xf) / 2;
        Q.point(X(m), em, C.s1, 4.5); if (m < N - 1) Q.etiquette(X(m), em, ecart(em) + ': ' + mois(m), { anchor: dr ? 'end' : 'start', dx: dr ? -9 : 9, dy: 4, taille: 12.5, gras: true, col: C.s1 });
      }
      Q.point(xf, va - vb, C.s1, 4); Q.etiquette(xf, va - vb, ecart(va - vb), { dx: 8, dy: 4, taille: 12.5, gras: true, col: C.s1 });
      Q.survol([{ nom: 'basis points', f: function (x) { var u = fa(x), w = fb(x); return u === null || w === null ? null : u - w; }, col: C.s1, fv: ecart }], { snap: snap, pas: 1 / 12, fx: quand });
      var rang = P.filter(function (q) { return q.c !== 'U2'; }).sort(function (q, r) { return r.v[f] - q.v[f]; }).map(function (q) { return q.c; });
      function place(q) { return q.c === 'U2' ? '' : q.nom + ' <b>' + (rang.indexOf(q.c) + 1) + '</b>'; }
      function euro_(q) { return q.c === 'U2' ? '' : q.nom + ' <b>' + q.e + '</b>'; }
      function deuxNoms(g) { return [g(A), g(B)].filter(Boolean).join('; '); }
      cad.cotes('<span><em>Yield in ' + mois(f) + '</em> ' + A.nom + ' <b>' + deux(va) + '%</b>; ' + B.nom + ' <b>' + deux(vb) + '%</b></span>'
        + '<span><em>Spread in ' + mois(f) + '</em> <b>' + ecart(va - vb) + ' basis points</b></span>'
        + (m === null ? '' : '<span><em>Widest spread over the period</em> <b>' + ecart(A.v[m] - B.v[m]) + ' basis points</b>, in ' + mois(m) + '</span>')
        + '<span><em>Rank among the ' + rang.length + ' countries, from highest to lowest yield</em> ' + deuxNoms(place) + '</span>'
        + '<span><em>Joined the euro</em> ' + deuxNoms(euro_) + '</span>'
        + '<span class="gc-regime">Monthly averages of the yields on government bonds with a maturity of around ten years. Before joining the euro, a country borrows in its own currency: the spread then includes an exchange-rate risk.</span>');
    }
    dessiner(); relancer(zone, dessiner);
    var dates = [[1999, 1], [2012, 2], [2020, 12], [2026, 11]], idx = dates.map(function (d) { return (d[0] - p.debut) * 12 + d[1] - 1; });
    var det = document.createElement('details'); det.className = 'gc-donnees gc-serre';
    det.innerHTML = '<summary>Yields of all countries, in %</summary><table><thead><tr><th>Country</th>' + idx.map(function (i) { return '<th>' + ('0' + (i % 12 + 1)).slice(-2) + '/' + (p.debut + Math.floor(i / 12)) + '</th>'; }).join('') + '</tr></thead><tbody>'
      + P.slice().sort(function (q, r) { return r.v[N - 1] - q.v[N - 1]; }).map(function (q) { return '<tr><td>' + q.nom + '</td>' + idx.map(function (i) { return '<td>' + (q.v[i] === null ? '–' : deux(q.v[i])) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    zone.appendChild(det);
  };

  /* ---------- les trois approches du PIB (5.1.1.1.1), 23 décembre 2026 : trois colonnes de même total, le terme retranché en hachures ---------- */
  G.troisPIB = function (zone, p) {
    var cad = Cadre(zone), A = p.approches, unite = 'e', sel = [0, 0], COL = [C.s2, C.s3, C.s1], id = 'tp' + Math.random().toString(36).slice(2, 8);
    var sepD = fr(0.5, 1).charAt(1), sepM = sepD === ',' ? '\u202f' : ',';
    function un(x) { var t = x.toFixed(1).split('.'); return t[0].replace(/\B(?=(\d{3})+(?!\d))/g, sepM) + sepD + t[1]; }
    function val(x) { return unite === 'e' ? un(x) : (x === p.pib ? '100' : un(100 * x / p.pib)) + '%'; }
    function tous(a) { return a.blocs.concat([a.moins]); }
    cad.choix('Unit', [['e', 'Billion euros'], ['p', '% of GDP']], unite, function (x) { unite = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var etroit = (cad.hote.clientWidth || 640) < 460, k = unite === 'e' ? 1 : 100 / p.pib, y1 = 4350 * k;
      var R = Repere(cad.hote, { x0: 0, x1: 3, y0: 0, y1: y1, H: etroit ? 640 : 540, xt: [], d: 8, yt: unite === 'e' ? [0, 1000, 2000, 3000, 4000] : [0, 25, 50, 75, 100, 125], fy: function (t) { return unite === 'e' ? un(t).slice(0, -2) : fr(t, 0) + '%'; },
        aria: 'Three breakdowns of French GDP in 2025: by production, by expenditure and by income' });
      var defs = el('defs', {}, R.svg);
      A.forEach(function (a, i) { var h = el('pattern', { id: id + i, width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs); el('rect', { width: 6, height: 6, fill: C.fond }, h); el('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: COL[i], 'stroke-width': 2.4 }, h); });
      function bloc(i, j, b, x, w, bas, haut, retranche) {
        var X = R.X(x), L = R.X(x + w) - X, Y = R.Y(haut * k), H = Math.max(2, R.Y(bas * k) - Y - 1.5), actif = sel[0] === i && sel[1] === j;
        var g = el('g', { tabindex: 0, role: 'button', 'aria-label': b.n + ': ' + val(b.v), style: 'cursor:pointer;outline:none' }, R.svg);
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
      var e = el('text', { x: R.X(0.1), y: R.Y(p.pib * k) - 26, 'text-anchor': 'start', 'font-size': 14, 'font-weight': 700, fill: C.encre }, R.svg); e.textContent = 'GDP ' + val(p.pib);
      var b = tous(A[sel[0]])[sel[1]];
      function egalite(a) { return a.blocs.map(function (q) { return val(q.v); }).join(' + ') + ' − ' + val(a.moins.v) + ' = <b>' + val(p.pib) + '</b>'; }
      cad.cotes('<span><em>' + b.s + '</em> ' + b.n + ': <b>' + un(b.v) + ' billion euros</b>, or ' + un(100 * b.v / p.pib) + '% of GDP' + (b.d.length ? ' (' + b.d.map(function (d) { return d[0] + ' ' + un(d[1]); }).join('; ') + ')' : '') + '</span>'
        + A.map(function (a) { return '<span><em>' + a.nom + '</em> ' + egalite(a) + '</span>'; }).join('')
        + '<span class="gc-regime">Each column adds up all the positive terms; the hatched part is deducted, and the three calculations lead to the same GDP, subject to rounding. Current prices, provisional account.</span>');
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
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: 0, y1: ymax, H: p.H || 440, xt: false, yt: false, g: 30, lx: 'time', ly: 'expectations', aria: 'Hype cycle according to Gartner' });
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
        marquer(null); montrer(px, py, '<div class="gc-b-t">Phase ' + (i + 1) + ' of ' + ph.length + '</div><b>' + ph[i].nom + '</b><div class="gh-desc">' + ph[i].desc + '</div>');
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
    var DUREE = { h: 'the hour', j: 'the session', s: 'the week', m: 'the month' };
    var OUV = { h: 'of the hour (minute 00)', j: 'of the session', s: 'of the first session of the week', m: 'of the first trading day of the month' };
    var CLO = { h: 'of the hour (minute 59)', j: 'of the session', s: 'of the last session of the week', m: 'of the last trading day of the month' };
    var UNITE = { h: 'hours', j: 'sessions', s: 'weeks', m: 'months' };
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
        { hausse: false, lignes: [['h', 'High', 'highest price reached during ' + DUREE[per]], ['o', 'Open', 'first price ' + OUV[per]], ['c', 'Close', 'last price ' + CLO[per]], ['l', 'Low', 'lowest price reached during ' + DUREE[per]]] },
        { hausse: true, lignes: [['h', 'High', 'highest price reached during ' + DUREE[per]], ['c', 'Close', 'last price ' + CLO[per]], ['o', 'Open', 'first price ' + OUV[per]], ['l', 'Low', 'lowest price reached during ' + DUREE[per]]] }];
      anat.innerHTML = '';
      modele.forEach(function (m) {
        var bloc = div('gb-bloc', anat), Y = { h: 14, l: 236 }, haut = m.hausse ? 'c' : 'o', bas = m.hausse ? 'o' : 'c';
        Y[haut] = 66; Y[bas] = 176;
        var t = div('gb-titre', bloc); t.innerHTML = m.hausse ? '<b>Bullish candle</b>: the close is above the open' : '<b>Bearish candle</b>: the close is below the open';
        var fig = div('gb-fig', bloc);
        var sv = el('svg', { viewBox: '0 0 70 250', width: 70, height: 250, 'aria-hidden': 'true' }, fig);
        var col = m.hausse ? VERT : ROUGE;
        el('line', { x1: 28, y1: Y.h, x2: 28, y2: Y.l, stroke: col, 'stroke-width': 3 }, sv);
        el('rect', { x: 10, y: 66, width: 36, height: 110, fill: m.hausse ? C.fond : col, stroke: col, 'stroke-width': 3, rx: 2 }, sv);
        m.lignes.forEach(function (lg) { el('line', { x1: lg[0] === 'h' || lg[0] === 'l' ? 34 : 50, y1: Y[lg[0]], x2: 68, y2: Y[lg[0]], stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, sv); });
        m.lignes.forEach(function (lg) {
          var e = div('gb-lab', fig); e.style.top = (Y[lg[0]] - 10) + 'px';
          e.innerHTML = '<b>' + lg[1] + '</b>: ' + lg[2];
        });
      });
      var n = div('gb-note', anat);
      n.textContent = per === 'j' ? 'On cryptoasset markets, which are open continuously, the daily candle opens and closes at midnight, according to the time zone used by the platform.' : '';
      n.hidden = per !== 'j';
    }
    cad.choix('Duration of each candle', [['h', 'one hour'], ['j', 'one session (one day)'], ['s', 'one week'], ['m', 'one month']], 'j', function (v) { per = v; etiquettes(); dessiner(); });
    var regl = zone.querySelector('.gc-reglages'); if (regl) zone.insertBefore(regl, zone.firstChild);
    function dessiner() {
      cad.vider();
      var lo = Math.min.apply(null, D.map(function (d) { return d.l; })), hi = Math.max.apply(null, D.map(function (d) { return d.h; }));
      var R = Repere(cad.hote, { x0: 0, x1: D.length + 1, y0: Math.floor(lo - 1), y1: Math.ceil(hi + 1), H: p.H || 340, xt: [5, 10, 15, 20, 25, 30],
        lx: UNITE[per] + ' (fictitious series)', ly: 'price', aria: 'Fictitious series of Japanese candlesticks' });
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
        bulle.innerHTML = '<div class="gc-b-t">Candle ' + (i + 1) + ' · ' + (d.c >= d.o ? 'bullish' : 'bearish') + '</div>' +
          '<div class="gc-b-l">Open <b>' + fr(d.o, 2) + '</b></div><div class="gc-b-l">High <b>' + fr(d.h, 2) + '</b></div>' +
          '<div class="gc-b-l">Low <b>' + fr(d.l, 2) + '</b></div><div class="gc-b-l">Close <b>' + fr(d.c, 2) + '</b> (' + (v >= 0 ? '+' : '') + fr(100 * v, 1) + '%)</div>';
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
      cad.legende([{ nom: 'bullish (hollow body)', col: VERT }, { nom: 'bearish (solid body)', col: ROUGE }]);
      var nb = D.filter(function (d) { return d.c >= d.o; }).length;
      cad.cotes('<span><em>Over the series</em> ' + nb + ' bullish candles, ' + (D.length - nb) + ' bearish; from ' + fr(D[0].o, 2) + ' to ' + fr(D[D.length - 1].c, 2) + ' (' + ((D[D.length - 1].c - D[0].o) >= 0 ? '+' : '') + fr(100 * (D[D.length - 1].c / D[0].o - 1), 1) + '%).</span>');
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
          '<div class="gc-b-l">Risk level <b>' + (r ? r + ' out of 99' : 'not available') + '</b></div>' +
          '<div class="gc-b-l">Liquidity <b>column ' + c.getAttribute('data-liq') + ' out of 9</b></div>';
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
      { k: 'dm', lab: 'Permanent increase in the money supply $Δm$ (%)', min: 1, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'lam', lab: 'Semi-elasticity of money demand to the interest rate $λ$', min: 0.5, max: 5, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } },
      { k: 'nu', lab: 'Speed of price adjustment $ν$ (per year)', min: 0.1, max: 2, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var dm = v.dm, sur = dm / (v.lam * v.nu), emax = dm + sur;
      var e = function (t) { return t < 0 ? 0 : dm + sur * Math.exp(-v.nu * t); };
      var pr = function (t) { return t < 0 ? 0 : dm * (1 - Math.exp(-v.nu * t)); };
      var ymax = Math.max(dm * 1.2, emax * 1.1);
      var R = Repere(cad.hote, { x0: -1, x1: 8, y0: 0, y1: ymax, H: 380, lx: 'time $t$ (years)', ly: 'deviation from the initial level (%)', aria: 'Exchange rate overshooting' });
      R.segment(-1, dm, 8, dm, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '5 5' });
      R.etiquette(7.9, dm, 'long-term level $ē$ and $p̄$', { anchor: 'end', dy: -8, taille: 11.5, col: C.gris });
      R.chemin([[-1, 0], [0, 0]], { stroke: C.s1, 'stroke-width': 3 });
      R.courbe(function (t) { return dm + sur * Math.exp(-v.nu * t); }, 0, 8, { stroke: C.s1, 'stroke-width': 3 });
      R.segment(0, 0, 0, emax, { stroke: C.s1, 'stroke-width': 1.5, 'stroke-dasharray': '2 3' });
      R.courbe(pr, -1, 8, { stroke: C.s2, 'stroke-width': 3 });
      R.point(0, emax, C.s1, 5);
      R.etiquette(0, emax, 'initial jump', { dx: 8, dy: 4, taille: 12, col: C.s1 });
      cad.legende([{ nom: 'exchange rate $e$ (price of foreign currency, in logs)', col: C.s1 }, { nom: 'price level $p$ (in logs)', col: C.s2 }]);
      cad.cotes('<span><em>Immediate depreciation</em> <b>' + fr(emax, 1) + '%</b>, for a long-term depreciation of ' + fr(dm, 0) + '%</span>'
        + '<span><em>Overshooting</em> ' + fr(sur, 1) + ' point(s), or ' + fr(emax / dm, 2) + ' times the long-term adjustment ' + htmlMath('(1 + 1/$λν$)') + '</span>'
        + '<span><em>Half-life of the deviation</em> ' + fr(Math.log(2) / v.nu, 1) + ' year(s)</span>'
        + '<span class="gc-regime">As prices are rigid in the short run, the interest rate falls to balance the money market; interest rate parity then requires an expected appreciation of the domestic currency, so the exchange rate must first depreciate beyond its long-term value.</span>');
      R.survol([{ nom: 'exchange rate $e$', f: e, col: C.s1 }, { nom: 'prices $p$', f: pr, col: C.s2 }], { fx: function (x) { return 't = ' + fr(x, 1) + ' year'; }, pas: 0.05 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe en J ---------- */
  G.courbeJ = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'd', lab: 'Devaluation $d$ (%)', min: 1, max: 30, step: 1, val: 10, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'ex', lab: 'Price elasticity of exports $ε_{X}', min: 0, max: 2, step: 0.05, val: 0.8, f: function (x) { return fr(x, 2); } },
      { k: 'em', lab: 'Price elasticity of imports $ε_{M}', min: 0, max: 2, step: 0.05, val: 0.4, f: function (x) { return fr(x, 2); } },
      { k: 'tc', lab: 'Initial export/import ratio $X/M', min: 0.7, max: 1.3, step: 0.01, val: 1, f: function (x) { return fr(x, 2); } },
      { k: 'tau', lab: 'Volume adjustment lag $τ$ (years)', min: 0.3, max: 3, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var d = v.d / 100, M0 = 100, X0 = 100 * v.tc, B0 = X0 - M0;
      var a = function (t) { return t < 0 ? 0 : 1 - Math.exp(-t / v.tau); };
      var B = function (t) { if (t < 0) return B0; var k = a(t); return X0 * (1 + v.ex * d * k) - (1 + d) * M0 * (1 - v.em * d * k); };
      var Bf = X0 * (1 + v.ex * d) - (1 + d) * M0 * (1 - v.em * d), Bmin = B(0);
      var lo = Math.min(Bmin, Bf, B0) - 4, hi = Math.max(Bmin, Bf, B0) + 4;
      var R = Repere(cad.hote, { x0: -1, x1: 8, y0: lo, y1: hi, H: 380, lx: 'time $t$ (years)', ly: 'trade balance (domestic currency)', aria: 'J-curve' });
      R.segment(-1, B0, 8, B0, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '5 5' });
      R.chemin([[-1, B0], [0, B0]], { stroke: C.s1, 'stroke-width': 3 });
      R.segment(0, B0, 0, Bmin, { stroke: C.s1, 'stroke-width': 1.5, 'stroke-dasharray': '2 3' });
      R.courbe(B, 0, 8, { stroke: C.s1, 'stroke-width': 3 });
      R.point(0, Bmin, C.s1, 5);
      R.etiquette(0, Bmin, 'immediate price effect', { dx: 8, dy: 14, taille: 12, col: C.s1 });
      var retour = null;
      for (var t = 0; t <= 30; t += 0.01) { if ((B(t) - B0) * (Bmin - B0) <= 0) { retour = t; break; } }
      var ml = v.tc * v.ex + v.em;
      var t2 = '<span><em>Initial balance</em> ' + fr(B0, 1) + '</span><span><em>After the devaluation (volumes unchanged)</em> <b>' + fr(Bmin, 1) + '</b></span><span><em>Final balance</em> <b>' + fr(Bf, 1) + '</b> (' + signe(Bf - B0, 1) + ')</span>';
      if (retour !== null && Bf > B0) t2 += '<span><em>Return to the initial balance</em> after ' + fr(retour, 1) + ' year(s)</span>';
      t2 += '<span class="gc-regime">' + htmlMath('Marshall-Lerner condition (TC·$ε_{X}$ + $ε_{M}$ > 1)') + ': ' + fr(ml, 2) + (ml > 1 ? ' > 1, the devaluation eventually improves the balance' : ' ≤ 1, the devaluation does not improve it, even eventually') + ' (to first order; for a large devaluation, the second-order term also counts).</span>';
      cad.cotes(t2);
      R.survol([{ nom: 'trade balance', f: B, col: C.s1 }], { fx: function (x) { return 't = ' + fr(x, 1) + ' year'; }, pas: 0.05 });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Mundell-Fleming (parfaite mobilité des capitaux) ---------- */
  G.mundell = function (zone, p) {
    var cad = Cadre(zone), regime = p.regime || 'flexible';
    var A = 60, b = 4, h = 10, G0 = 20, k = 0.5, l = 5, rs = 4, q0 = 1, M0 = k * (A + G0 - b * rs + h * q0) - l * rs;
    cad.choix('Exchange rate regime', [['flexible', 'Floating exchange rates'], ['fixe', 'Fixed exchange rates']], regime, function (x) { regime = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'dG', lab: 'Fiscal policy $ΔG', min: -10, max: 10, step: 1, val: 6, f: function (x) { return signe(x, 0); } },
      { k: 'dM', lab: 'Monetary policy $ΔM', min: -6, max: 6, step: 0.5, val: 0, f: function (x) { return signe(x, 1); } },
      { k: 'dr', lab: 'World interest rate $Δr^{*}', min: -2, max: 2, step: 0.25, val: 0, f: function (x) { return signe(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var r1 = rs + v.dr, Y0 = A + G0 - b * rs + h * q0, Y1, q1, M1;
      if (regime === 'fixe') { q1 = q0; Y1 = A + G0 + v.dG - b * r1 + h * q1; M1 = k * Y1 - l * r1; }
      else { M1 = M0 + v.dM; Y1 = (M1 + l * r1) / k; q1 = (Y1 - A - G0 - v.dG + b * r1) / h; }
      var IS = function (G, q) { return function (Y) { return (A + G - Y + h * q) / b; }; };
      var LM = function (M) { return function (Y) { return (k * Y - M) / l; }; };
      var R = Repere(cad.hote, { x0: 40, x1: 110, y0: 0, y1: 10, H: 400, lx: 'output $Y', ly: 'interest rate $r', aria: 'Mundell-Fleming model' });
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
      cad.legende([{ nom: 'IS', col: C.s2 }, { nom: 'LM', col: C.s1 }, { nom: 'BP (perfect mobility)', col: C.s3 }].concat(change ? [{ nom: 'initial curves', col: C.pale, tirets: true }] : []));
      var dq = (q1 / q0 - 1) * 100, t = '<span><em>Output</em> ' + fr(Y0, 1) + ' → <b>' + fr(Y1, 1) + '</b> (' + signe(Y1 - Y0, 1) + ')</span>';
      if (regime === 'flexible') {
        t += '<span><em>Real exchange rate</em> ' + (Math.abs(dq) < 0.05 ? 'unchanged' : (dq > 0 ? 'depreciation of ' : 'appreciation of ') + fr(Math.abs(dq), 1) + '%') + '</span>';
        t += '<span class="gc-regime">With floating exchange rates, the money supply is controlled by the central bank: output is set by monetary equilibrium at the world rate, ' + htmlMath('$Y$ = ($M$ + $l$·$r^{*}$)/$k$') + '. Monetary policy is effective; fiscal policy is neutralised by the appreciation of the currency, which crowds out net exports.</span>';
      } else {
        var dM = M1 - M0;
        t += '<span><em>Money supply (endogenous)</em> ' + fr(M0, 1) + ' → <b>' + fr(M1, 1) + '</b>' + (v.dM ? ' (the increase of ' + fr(v.dM, 1) + ' decided by the central bank is cancelled out by capital outflows)' : '') + '</span>';
        t += '<span><em>Foreign exchange reserves</em> ' + (Math.abs(dM) < 0.05 ? 'unchanged' : (dM > 0 ? 'up by ' : 'down by ') + fr(Math.abs(dM), 1)) + '</span>';
        t += '<span class="gc-regime">With fixed exchange rates, the central bank must defend the parity: the money supply adjusts to keep the rate at the world level. Fiscal policy is fully effective; autonomous monetary policy is impossible.</span>';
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
      { k: 's', lab: 'Share of profits reinvested $s', min: 0.1, max: 1, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 't', lab: 'Period $t', min: 0, max: 40, step: 1, val: 10, f: function (x) { return fr(x, 0); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: 180, y0: 0, y1: 3, H: 400, lx: 'modern sector employment $L', ly: 'real wage $w', aria: 'Lewis model' });
      var D = function (K) { return function (L) { return L < 1 ? null : pml(K, L); }; };
      R.aire(function (L) { return Math.min(3, pml(cur.K, Math.max(L, 0.5))); }, function () { return cur.w; }, 0.5, cur.L, C.s1, 0.12);
      if (v.t > 0) R.courbe(D(ini.K), 1, 180, { stroke: C.s1, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.55 });
      R.courbe(D(cur.K), 1, 180, { stroke: C.s1, 'stroke-width': 3 });
      R.courbe(offre, 0, 180, { stroke: C.s2, 'stroke-width': 3 });
      R.segment(Lb, 0, Lb, 3, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '3 4' });
      R.etiquette(Lb, 2.85, 'exhaustion of surplus labour', { anchor: 'middle', taille: 11.5, col: C.gris });
      R.etiquette(Math.max(cur.L + 8, 45), wb, 'subsistence wage $w̄$', { dy: 18, taille: 12, col: C.s2 });
      R.point(cur.L, cur.w, C.s1, 6);
      R.guide(cur.L, cur.w, '$L_{' + v.t + '}$', null);
      R.etiquette(Math.max(2, cur.L * 0.35), Math.min(2.6, (pml(cur.K, Math.max(cur.L * 0.35, 1)) + cur.w) / 2), 'profits', { anchor: 'middle', taille: 12, col: C.s1, gras: true });
      cad.legende([{ nom: 'labour demand (marginal productivity)', col: C.s1 }, { nom: 'labour supply', col: C.s2 }].concat(v.t > 0 ? [{ nom: 'initial demand', col: C.pale, tirets: true }] : []));
      var retour = null;
      var longue = trajectoire(v.s, 400);
      for (var i = 0; i < longue.length; i++) if (longue[i].L > Lb + 1e-6) { retour = i; break; }
      cad.cotes('<span><em>Modern employment</em> ' + fr(ini.L, 1) + ' → <b>' + fr(cur.L, 1) + '</b></span>'
        + '<span><em>Wage</em> <b>' + fr(cur.w, 2) + '</b></span>'
        + '<span><em>Profits</em> ' + fr(cur.Pi, 1) + ' (' + fr(100 * cur.Pi / cur.Y, 0) + '% of modern income)</span>'
        + '<span><em>Growth of the modern sector</em> ' + (cur.L <= Lb ? fr(100 * v.s * cur.Pi / cur.K, 1) + '% per period' : 'slowing down') + '</span>'
        + '<span class="gc-regime">' + (cur.L <= Lb ? 'As long as surplus labour is not exhausted, the wage remains at subsistence level: reinvested profits expand the modern sector at a constant pace. ' + (retour !== null ? 'The Lewis turning point is reached in period ' + retour + '.' : '') : 'The Lewis turning point has been passed (period ' + retour + '): the modern sector must raise wages to attract new workers, and the share of profits falls.') + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- modèle ricardien : équilibre de libre-échange à deux pays ---------- */
  G.ricardo = function (zone, p) {
    var cad = Cadre(zone), vue = p.pays || 'A';
    var LA = 100, a1A = 2, a2A = 1, a1B = 3, a2B = 6;
    var bas = a2A / a1A, haut = a2B / a1B;            // bornes des termes de l'échange (prix relatif du bien 2)
    cad.choix('Country shown', [['A', 'Country A'], ['B', 'Country B']], vue, function (x) { vue = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'beta', lab: 'Share of income spent on good 1 $β', min: 0.2, max: 0.8, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 'LB', lab: 'Size of country B $L^{B}$ (hours)', min: 30, max: 1500, step: 10, val: 300, f: function (x) { return fr(x, 0); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: xm, y0: 0, y1: ym, H: 400, lx: 'quantity of good 2 $q_{2}', ly: 'quantity of good 1 $q_{1}', aria: 'Ricardian model: production possibility frontier and attainable consumption of country ' + vue });
      R.aire(function (x) { return Math.max(dc(x) || 0, cpp(x) || 0); }, function (x) { return cpp(x) || 0; }, 0, xm, C.s1, 0.1);
      R.courbe(cpp, 0, L / a2, { stroke: C.encre, 'stroke-width': 3 });
      R.courbe(dc, 0, I / e.pi, { stroke: C.s1, 'stroke-width': 3 });
      R.point(prod[1], prod[0], C.encre, 5.5);
      R.etiquette(prod[1], prod[0], 'output', { dx: prod[1] > xm * 0.6 ? -8 : 8, dy: -10, anchor: prod[1] > xm * 0.6 ? 'end' : 'start', taille: 12 });
      R.point(aut[1], aut[0], C.pale, 5, true);
      R.etiquette(aut[1], aut[0], 'autarky', { dx: -8, dy: 16, anchor: 'end', taille: 12, col: C.gris });
      R.point(cons[1], cons[0], C.s1, 6);
      R.etiquette(cons[1], cons[0], 'consumption', { dx: 8, dy: -10, taille: 12, col: C.s1, gras: true });
      cad.legende([{ nom: 'production possibility frontier', col: C.encre }, { nom: 'consumption attainable at the world price', col: C.s1 }]);
      var gain1 = 100 * (cons[0] / aut[0] - 1), gain2 = 100 * (cons[1] / aut[1] - 1);
      var gA1 = 100 * (e.consA[0] / e.autA[0] - 1), gB1 = 100 * (e.consB[0] / e.autB[0] - 1), gA2 = 100 * (e.consA[1] / e.autA[1] - 1), gB2 = 100 * (e.consB[1] / e.autB[1] - 1);
      var wr = e.pi * a1B / a2A;
      var reg = e.regime === 'complet' ? 'Complete specialisation: country A produces only good 2, country B only good 1, and the world price lies strictly between the autarky prices (0.5 and 2).'
        : (e.regime === 'A' ? 'Country A, too large for country B’s production to satisfy world demand for good 1, produces both goods: the world price is its autarky price (0.5), it gains nothing and country B captures all the gains.'
          : 'Country B, too large for country A’s production to satisfy world demand for good 2, produces both goods: the world price is its autarky price (2), it gains nothing and country A captures all the gains (the “advantage of being small”).');
      cad.cotes('<span><em>World relative price of good 2</em> <b>' + fr(e.pi, 2) + '</b> (bounds 0.5 and 2)</span>'
        + '<span><em>Country ' + vue + ', consumption</em> good 1: ' + fr(aut[0], 1) + ' → <b>' + fr(cons[0], 1) + '</b> (' + signe(gain1, 1) + '%); good 2: ' + fr(aut[1], 1) + ' → <b>' + fr(cons[1], 1) + '</b> (' + signe(gain2, 1) + '%)</span>'
        + '<span><em>Gains (good 1; good 2)</em> country A ' + signe(gA1, 1) + '%; ' + signe(gA2, 1) + '%, country B ' + signe(gB1, 1) + '%; ' + signe(gB2, 1) + '%</span>'
        + '<span><em>Relative wage</em> ' + htmlMath('$w^{A}$/$w^{B}$') + ' = <b>' + fr(wr, 2) + '</b> (between 1.5 and 6, the productivity ratios)</span>'
        + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'production possibility frontier', f: cpp, col: C.encre }, { nom: 'attainable consumption', f: dc, col: C.s1 }],
        { fx: function (x) { return htmlMath('$q_{2}$') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  G.droitDouane = function (zone, p) {
    var cad = Cadre(zone), inst = p.instrument || 'droit';
    var Pw = 40, Pmax = 100, P0 = 10;                      // prix mondial, prix maximal de la demande, prix minimal de l'offre
    cad.choix('Instrument', [['droit', 'Tariff'], ['contingent', 'Quota, licences to importers'], ['autolimitation', 'Voluntary export restraint']], inst, function (x) { inst = x; dessiner(); });
    var v = cad.curseurs([
      { k: 't', lab: 'Tariff or tariff equivalent $t', min: 0, max: 30, step: 0.5, val: 8, f: function (x) { return fr(x, 1); } },
      { k: 'beta', lab: 'Price sensitivity of demand $β', min: 0.8, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'delta', lab: 'Price sensitivity of supply $δ', min: 0.5, max: 1.2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: xm, y0: y0, y1: ym, H: 400, xt: [], yt: [], g: 64, lx: 'quantity $Q', ly: 'price $P', aria: 'Tariff in a small country: domestic supply and demand, world price and breakdown of surpluses' });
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
      var nomC = inst === 'droit' ? 'tariff revenue (state)' : (inst === 'contingent' ? 'rent of licence holders' : 'rent of foreign exporters');
      cad.legende([{ nom: 'producers’ gain $a', col: C.s2 }, { nom: 'deadweight losses $b$ and $d', col: C.s1 }, { nom: nomC + ' $c', col: colC }]);
      var perte = b + d + (inst === 'autolimitation' ? c : 0), formule = (be + de) * te * te / 2;
      var reg;
      if (te <= 0.05) reg = 'Free trade: the domestic price is the world price and national welfare is at its maximum, as established by the proposition that follows the figure.';
      else if (prohib) reg = 'Prohibitive tariff: from t = ' + fr(tmax, 1) + ', imports cease and the domestic price is the autarky price; any further increase in the tariff has no effect (“water in the tariff”), and the revenue ' + htmlMath('$c') + ' disappears.';
      else if (inst === 'droit') reg = 'The tariff transfers ' + htmlMath('$a') + ' from consumers to producers and ' + htmlMath('$c') + ' to the state; the national loss is limited to triangles ' + htmlMath('$b') + ' (production distortion) and ' + htmlMath('$d') + ' (consumption distortion), and it grows with the square of the tariff.';
      else if (inst === 'contingent') reg = 'A quota set equal to imports ' + fr(Qd1 - Qs1, 1) + ' produces the same prices and the same quantities; area ' + htmlMath('$c') + ' becomes a rent captured by the importers who hold the licences, and the national loss remains ' + htmlMath('$b+d') + '. But a rise in demand would raise the domestic price instead of increasing imports.';
      else reg = 'With an export restraint, it is foreign exporters who sell at a higher price: the rent ' + htmlMath('$c') + ' leaves the country, and the national loss rises to ' + htmlMath('$b+c+d') + ', as with the Japanese export restraint of 1981.';
      cad.cotes('<span><em>Domestic price</em> ' + fr(Pw, 0) + ' → <b>' + fr(Pt, 1) + '</b>' + (prohib && v.t > tmax ? ' (actual tariff ' + fr(tmax, 1) + ')' : '') + '</span>'
        + '<span><em>Output</em> ' + fr(Qs, 1) + ' → <b>' + fr(Qs1, 1) + '</b>; <em>consumption</em> ' + fr(Qd, 1) + ' → <b>' + fr(Qd1, 1) + '</b>; <em>imports</em> ' + fr(Qd - Qs, 1) + ' → <b>' + fr(Qd1 - Qs1, 1) + '</b></span>'
        + '<span><em>Surplus</em> consumers ' + signe(-(a + b + c + d), 1) + '; producers ' + signe(a, 1) + '; ' + nomC + ' ' + signe(c, 1) + '</span>'
        + '<span><em>National loss</em> <b>' + fr(perte, 1) + '</b>' + (inst !== 'autolimitation' && !prohib && te > 0.05 ? ' = ' + htmlMath('($β$+$δ$)$t$^{2}/2') + ' = ' + fr(formule, 1) : '') + '</span>'
        + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'demand', f: Dinv, col: C.encre }, { nom: 'supply', f: Sinv, col: C.gris }],
        { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : espérance d'utilité et aversion au risque ---------- */
  G.risque = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'g', lab: 'Relative risk aversion $γ', min: -1.5, max: 4, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'q', lab: 'Probability of the high payoff $q', min: 0.05, max: 0.95, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 'd', lab: 'Distance of the two outcomes from 50 $d', min: 5, max: 45, step: 1, val: 30, f: function (x) { return fr(x, 0); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 400, yt: false, lx: 'wealth $w', ly: 'utility $U(w)', aria: 'Utility function, two-outcome lottery, certainty equivalent and risk premium' });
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
        R.etiquette((EC + Ew) / 2, yE, 'premium ' + (pi > 0 ? 'π' : '−π'), { anchor: 'middle', dy: -9, col: C.s1, taille: 12.5, gras: true });
      }
      R.guide(EC, yE, 'EC', null, C.s1);
      var xE = el('text', { x: R.X(Ew), y: R.H - R.zone.b + 30, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.encre }, R.svg); texte(xE, '$E[w]');
      cad.legende([{ nom: 'utility $U(w)$ (CRRA)', col: C.encre }, { nom: 'expected utility of the lottery (chord)', col: C.s2, tirets: true }, { nom: 'risk premium', col: C.s1 }]);
      var reg = g > 0.05 ? 'Concave function: the expected utility of the lottery is lower than the utility of its expectation (Jensen’s inequality); the individual agrees to give up ' + fr(pi, 2) + ' in expectation to obtain a certain sum.'
        : (g < -0.05 ? 'Convex function: the individual prefers the lottery to its certain expectation, and would have to be paid ' + fr(-pi, 2) + ' to give it up (risk-seeking, behaviour observed in the domain of losses by prospect theory).'
          : 'Linear function: the individual is risk-neutral and ranks lotteries by their expectation alone; the certainty equivalent is equal to the expectation.');
      cad.cotes('<span><em>Expectation</em> ' + htmlMath('$E[w]') + ' = ' + fr(Ew, 2) + '; <em>certainty equivalent</em> CE = <b>' + fr(EC, 2) + '</b></span>'
        + '<span><em>Risk premium</em> π = ' + htmlMath('$E[w]') + ' − CE = <b>' + fr(pi, 2) + '</b>; Arrow-Pratt approximation ½ (γ/' + htmlMath('$E[w]') + ') σ² = ' + fr(approx, 2) + ' (σ² = ' + fr(s2, 0) + ')</span>'
        + '<span class="gc-regime">' + reg + ' The approximation, exact to second order, is all the better the smaller the risk relative to wealth.</span>');
      R.survol([{ nom: 'utility (scale from 0 to 100)', f: function (w) { return w < 1 ? null : N(w); }, col: C.encre }], { fx: function (x) { return htmlMath('$w') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : programme du consommateur pour quatre familles de préférences ---------- */
  G.consommateur = function (zone, p) {
    var cad = Cadre(zone), forme = p.forme || 'cobb', fixe = !!p.fixe;
    var NOMS = { cobb: 'Cobb-Douglas', substituts: 'Perfect substitutes', leontief: 'Perfect complements (Leontief)', quasi: 'Quasi-linear' };
    // une figure par famille quand fixe est vrai (demande de l'auteur, 17 décembre 2026, 23 h 09)
    if (!fixe) cad.choix('Preferences', [['cobb', NOMS.cobb], ['substituts', NOMS.substituts], ['leontief', NOMS.leontief], ['quasi', NOMS.quasi]], forme, function (x) { forme = x; dessiner(); });
    var quasiSeul = fixe && forme === 'quasi';
    var v = cad.curseurs([
      { k: 'px', lab: 'Price of good $x$: $p_{x}', min: 0.8, max: 4, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'py', lab: 'Price of good $y$: $p_{y}', min: 0.8, max: 4, step: 0.1, val: 1.5, f: function (x) { return fr(x, 1); } },
      { k: 'R', lab: 'Income $R', min: 20, max: 60, step: 1, val: 40, f: function (x) { return fr(x, 0); } },
      quasiSeul
        ? { k: 'al', lab: 'Preference parameter $a', min: 3, max: 27, step: 0.5, val: 15, f: function (x) { return fr(x, 1); } }
        : { k: 'al', lab: 'Preference parameter $α', min: 0.1, max: 0.9, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var px = v.px, py = v.py, Rv = v.R, al = v.al, XM = Math.max(64, Math.min(78, Rv / px * 1.04)), YM = Math.max(64, Math.min(78, Rv / py * 1.04));
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantity of good $x', ly: 'quantity of good $y', aria: 'Budget line, indifference curves and optimal bundle' });
      var budget = function (x) { var y = (Rv - px * x) / py; return y < -1e-9 ? null : y; };
      var U, ic, xs, ys, seg = null, tms = null, reg;
      var aq = quasiSeul ? al : 30 * al;                 // quasi-linéaire : U = a ln x + y
      if (forme === 'cobb') {
        U = function (x, y) { return Math.pow(x, al) * Math.pow(y, 1 - al); };
        ic = function (u) { return function (x) { return x <= 0 ? null : Math.pow(u / Math.pow(x, al), 1 / (1 - al)); }; };
        xs = al * Rv / px; ys = (1 - al) * Rv / py; tms = al / (1 - al) * ys / xs;
        reg = 'Interior optimum: the indifference curve is tangent to the budget line, the MRS equals the price ratio, and the consumer spends the share α = ' + fr(al, 2) + ' of their income on good x, whatever the prices.';
      } else if (forme === 'substituts') {
        U = function (x, y) { return al * x + (1 - al) * y; };
        ic = function (u) { return function (x) { var y = (u - al * x) / (1 - al); return y < 0 ? null : y; }; };
        var rx = al / px, ry = (1 - al) / py;
        if (Math.abs(rx - ry) < 1e-9) { xs = Rv / px / 2; ys = Rv / py / 2; seg = true; reg = 'The ratio of marginal utilities equals the price ratio: all the bundles on the budget line are optimal.'; }
        else if (rx > ry) { xs = Rv / px; ys = 0; reg = 'Corner solution: good x provides more utility per euro spent (α/$p_{x}$ > (1 − α)/$p_{y}$), and the consumer consumes only this good.'; }
        else { xs = 0; ys = Rv / py; reg = 'Corner solution: good y provides more utility per euro spent, and the consumer consumes only this good.'; }
        tms = al / (1 - al);
      } else if (forme === 'leontief') {
        U = function (x, y) { return Math.min(al * x, (1 - al) * y); };
        ic = function (u) { var xc = u / al, yc = u / (1 - al); return { coin: [xc, yc] }; };
        xs = Rv / (px + py * al / (1 - al)); ys = al * xs / (1 - al);
        reg = 'The goods are consumed in the fixed proportion αx = (1 − α)y: a price change alters only the level of consumption, never the proportion (no substitution effect).';
      } else {
        U = function (x, y) { return x <= 0 ? -Infinity : aq * Math.log(x) + y; };
        ic = function (u) { return function (x) { if (x <= 0) return null; var y = u - aq * Math.log(x); return y < 0 ? null : y; }; };
        if (aq * py < Rv) { xs = aq * py / px; ys = Rv / py - aq; reg = 'The demand for x, equal to a $p_{y}$/$p_{x}$ = ' + fr(xs, 2) + ', does not depend on income (' + (quasiSeul ? 'a = ' + fr(aq, 1) : 'a = 30α') + '): any additional income is spent on good y. There is no income effect on x.'; }
        else { xs = Rv / px; ys = 0; reg = 'Income is too low to reach the interior demand a $p_{y}$/$p_{x}$: corner solution, all income is spent on good x.'; }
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
      cad.legende([{ nom: 'budget line', col: C.s2 }, { nom: 'optimal indifference curve', col: C.s1 }, { nom: 'other utility levels', col: C.pale }]);
      var dep = px * xs, part = dep / Rv;
      cad.cotes('<span><em>' + NOMS[forme] + '</em> optimal bundle (' + fr(xs, 2) + '; ' + fr(ys, 2) + ')' + (seg ? ' (one bundle among others)' : '') + '</span>'
        + '<span><em>Share of income spent on x</em> ' + fr(100 * part, 1) + '%</span>'
        + (tms !== null && xs > 0 && ys > 0 ? '<span><em>MRS</em> ' + fr(tms, 3) + '; <em>price ratio</em> ' + htmlMath('$p_{x}/p_{y}') + ' = ' + fr(px / py, 3) + '</span>' : '')
        + '<span class="gc-regime">' + htmlMath(reg) + '</span>');
      var series = [{ nom: 'budget line', f: budget, col: C.s2 }];
      if (forme !== 'leontief') series.push({ nom: 'optimal indifference curve', f: ic(Us), col: C.s1 });
      R.survol(series, { fx: function (x) { return htmlMath('$x') + ' = ' + fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : effet de substitution et effet de revenu (Cobb-Douglas) ---------- */
  G.slutsky = function (zone, p) {
    var cad = Cadre(zone), comp = 'hicks';
    cad.choix('Compensation', [['hicks', 'Hicks (same utility)'], ['slutsky', 'Slutsky (same bundle affordable)']], comp, function (x) { comp = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'p1', lab: 'New price of good $x$ (initial price 2)', min: 0.8, max: 4, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'al', lab: 'Share of income spent on $x$: $α', min: 0.2, max: 0.8, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantity of good $x', ly: 'quantity of good $y', aria: 'Decomposition of the effect of a price change into substitution effect and income effect' });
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
      if (Math.abs(CC[0] - B[0]) > 0.6) { R.fleche(B[0], yR, CC[0], yR, C.s2, 2.2); R.etiquette((B[0] + CC[0]) / 2, yR, 'income', { anchor: 'middle', dy: -6, taille: 11.5, col: C.s2 }); }
      cad.legende([{ nom: 'initial budget ($p_{x}$ = 2)', col: C.encre }, { nom: 'new budget', col: C.s2 }, { nom: 'compensated budget', col: C.s3, tirets: true }, { nom: 'indifference curves', col: C.pale }]);
      var es = B[0] - A[0], er = CC[0] - B[0];
      cad.cotes('<span><em>Total effect</em> ' + htmlMath('$x_{C}$ − $x_{A}') + ' = ' + fr(CC[0], 2) + ' − ' + fr(A[0], 2) + ' = <b>' + signe(CC[0] - A[0], 2) + '</b></span>'
        + '<span><em>Substitution effect</em> ' + signe(es, 2) + '; <em>income effect</em> ' + signe(er, 2) + '</span>'
        + '<span><em>Compensated income</em> ' + fr(Rc, 2) + ' (actual income ' + fr(Rv, 0) + ')</span>'
        + '<span class="gc-regime">' + (Math.abs(p1 - p0) < 1e-9 ? 'The price has not changed.' : (comp === 'hicks'
          ? 'Hicksian compensation: the compensated budget is tangent to the initial indifference curve; the substitution effect, a move from A to B along this curve, always goes in the opposite direction to the price change, and the income effect goes in the same direction for a normal good.'
          : 'Slutsky compensation: the compensated budget passes through the initial bundle A, which the consumer could still buy; they nevertheless choose B, on a higher indifference curve. For a small price change, the two compensations give the same substitution effect.')) + '</span>');
      R.survol([{ nom: 'initial budget', f: bud(p0, Rv), col: C.encre }, { nom: 'new budget', f: bud(p1, Rv), col: C.s2 }, { nom: 'compensated budget', f: bud(p1, Rc), col: C.s3 }], { fx: function (x) { return htmlMath('$x') + ' = ' + fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : coûts, seuils et offre de l'entreprise preneuse de prix ---------- */
  G.firme = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'P', lab: 'Market price $p', min: 2, max: 28, step: 0.5, val: 18, f: function (x) { return fr(x, 1); } },
      { k: 'F', lab: 'Fixed costs $CF', min: 0, max: 40, step: 1, val: 32, f: function (x) { return fr(x, 0); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantity $q', ly: 'unit costs and price', aria: 'Marginal cost, average cost, average variable cost, shutdown and break-even points and the firm’s supply' });
      if (qs > 0 && CM(qs) !== null) R.aire(function () { return P; }, function () { return CM(qs); }, 0, qs, pi >= 0 ? C.s2 : C.s1, 0.18);
      R.courbe(CVM, 0.05, XM, { stroke: C.s3, 'stroke-width': 2.2 }, 300);
      if (F > 0) R.courbe(CM, 0.3, XM, { stroke: C.s2, 'stroke-width': 2.4 }, 300);
      R.courbe(Cm, 0, XM, { stroke: C.encre, 'stroke-width': 2.4 }, 300);
      // courbe d'offre : coût marginal croissant au-dessus du seuil de fermeture (offre nulle en dessous, indiquée dans
      // le commentaire ; le trait sur l'axe vertical, peu lisible, est retiré à la demande de l'auteur, 17 décembre 2026, 23 h 49)
      R.courbe(function (q) { return Cm(q); }, qf, XM, { stroke: C.s1, 'stroke-width': 5, 'stroke-opacity': 0.35 }, 200);
      R.segment(0, P, XM, P, { stroke: C.gris, 'stroke-width': 1.6 });
      R.etiquette(XM, P, '$p', { anchor: 'end', dy: -6, taille: 13, col: C.gris });
      R.point(qf, pf, C.s3, 5.5); R.etiquette(qf, pf, 'shutdown point', { dx: 8, dy: 16, taille: 11.5, col: C.s3 });
      if (F > 0 && pr < YM) { R.point(qr, pr, C.s2, 5.5); R.etiquette(qr, pr, 'break-even point', { dx: 8, dy: -9, taille: 11.5, col: C.s2 }); }
      if (qs > 0) { R.point(qs, P, C.s1, 6.5); R.guide(qs, P, '$q^{*}', null, C.s1); }
      // coin du rectangle de profit (ou de perte) : le coût moyen au point q*, qui en fixe la hauteur
      if (qs > 0 && F > 0 && CM(qs) !== null && CM(qs) < YM) {
        R.point(qs, CM(qs), C.s2, 5);
        R.etiquette(qs, CM(qs), '$CM(q^{*})', { dx: 8, dy: pi >= 0 ? 16 : -8, taille: 12, col: C.s2 });
        if (Math.abs(P - CM(qs)) > 2.5) R.etiquette(qs / 2, (P + CM(qs)) / 2, pi >= 0 ? 'profit' : 'loss', { anchor: 'middle', dy: 4, taille: 12.5, col: pi >= 0 ? C.s2 : C.s1 });
      }
      R.etiquette(4.9, Cm(4.9), '$Cm', { dx: -26, dy: 2, taille: 13, gras: true });
      R.etiquette(6.1, CVM(6.1), '$CVM', { dx: 4, dy: 16, taille: 12.5, col: C.s3, gras: true });
      if (F > 0) R.etiquette(6.1, CM(6.1), '$CM', { dx: 4, dy: -6, taille: 12.5, col: C.s2, gras: true });
      cad.legende([{ nom: 'marginal cost', col: C.encre }, { nom: 'average cost', col: C.s2 }, { nom: 'average variable cost', col: C.s3 }, { nom: 'short-run supply curve', col: C.s1 }]);
      var reg = P < pf ? 'The price is below minimum average variable cost: the firm shuts down, because each unit produced would not even cover its variable cost; its loss is limited to fixed costs.'
        : (pi < 0 ? 'The price covers average variable cost but not average cost: the firm produces at a loss, because producing reduces its loss compared with shutting down; in the long run, it will leave the market if the price does not recover.'
          : 'The price exceeds average cost: the firm makes a profit equal to ' + htmlMath('$q^{*}') + ' × (p − ' + htmlMath('$CM(q^{*})') + '): this is the area of the blue rectangle, of width ' + htmlMath('$q^{*}') + ' and with a height equal to the gap between price and average cost at ' + htmlMath('$q^{*}') + '. This profit will attract new entrants in the long run and bring the price down towards the break-even point.');
      cad.cotes('<span><em>Shutdown point</em> min AVC = <b>' + fr(pf, 1) + '</b> at q = ' + fr(qf, 1) + '; <em>break-even point</em> min AC = <b>' + fr(pr, 2) + '</b> at q = ' + fr(qr, 2) + '</span>'
        + '<span><em>Quantity supplied</em> ' + htmlMath('$q^{*}') + ' = ' + fr(qs, 2) + (qs > 0 ? ' (price = rising marginal cost)' : ' (shutdown: zero supply as long as the price remains below ' + fr(pf, 0) + ')') + '; <em>profit</em> <b>' + fr(pi, 2) + '</b> (shutdown: ' + fr(-F, 0) + ')</span>'
        + '<span class="gc-regime">' + reg + ' Variable cost: ' + htmlMath('$CV(q)$ = $q$^{3} − 6$q$^{2} + 15$q') + '.</span>');
      R.survol([{ nom: 'marginal cost', f: Cm, col: C.encre }, { nom: 'average cost', f: function (q) { return F > 0 ? CM(q) : null; }, col: C.s2 }, { nom: 'average variable cost', f: function (q) { return q > 0.05 ? CVM(q) : null; }, col: C.s3 }],
        { fx: function (x) { return htmlMath('$q') + ' = ' + fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : équilibre partiel, statique comparative et cobweb ---------- */
  G.marche = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'choc';
    cad.choix('Analysis', [['choc', 'Supply and demand shocks'], ['cobweb', 'Cobweb dynamics']], mode, function (x) { G.marche(zone, Object.assign({}, p, { mode: x })); });
    var defs = [
      { k: 'da', lab: 'Demand shock $Δα', min: -40, max: 40, step: 2, val: mode === 'choc' ? 24 : 0, f: function (x) { return signe(x, 0); } },
      { k: 'dg', lab: 'Supply shock $Δγ', min: -40, max: 40, step: 2, val: 0, f: function (x) { return signe(x, 0); } },
      { k: 'be', lab: 'Price sensitivity of demand $β', min: 1, max: 8, step: 0.5, val: 4, f: function (x) { return fr(x, 1); } },
      { k: 'de', lab: 'Price sensitivity of supply $δ', min: 1, max: 8, step: 0.5, val: mode === 'choc' ? 6 : 3, f: function (x) { return fr(x, 1); } }
    ];
    if (mode === 'cobweb') defs.push({ k: 'p0', lab: 'Initial-period price $p_{0}', min: 4, max: 44, step: 1, val: 34, f: function (x) { return fr(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var b = v.be, d = v.de, Q0 = 104, P0 = 24;
      var a0 = Q0 + b * P0, g0 = Q0 - d * P0, a1 = a0 + v.da, g1 = g0 + v.dg;
      var PD = function (a) { return function (q) { return (a - q) / b; }; }, PS = function (g) { return function (q) { return (q - g) / d; }; };
      var p1 = (a1 - g1) / (b + d), Q1 = a1 - b * p1;
      var XM = 220, YM = 64;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantity $Q', ly: 'price $p', aria: mode === 'choc' ? 'Affine supply and demand, initial equilibrium and new equilibrium after a shock' : 'Cobweb dynamics in a market with affine supply and demand' });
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
        cotes = '<span><em>Initial equilibrium</em> ' + htmlMath('$p^{*}') + ' = 24, ' + htmlMath('$Q^{*}') + ' = 104; <em>new equilibrium</em> ' + htmlMath('$p^{*}') + ' = <b>' + fr(p1, 2) + '</b>, ' + htmlMath('$Q^{*}') + ' = <b>' + fr(Q1, 1) + '</b></span>'
          + '<span><em>Change in price</em> ' + htmlMath('($Δα$ − $Δγ$) / ($β$ + $δ$)') + ' = <b>' + signe(p1 - P0, 2) + '</b>; <em>in quantity</em> ' + htmlMath('($δΔα$ + $βΔγ$) / ($β$ + $δ$)') + ' = <b>' + signe(Q1 - Q0, 1) + '</b></span>'
          + '<span><em>Elasticities at</em> ' + htmlMath('$E_{0}') + ': ' + htmlMath('$ε_{D}') + ' = ' + fr(eD, 2) + ', ' + htmlMath('$ε_{S}') + ' = ' + fr(eS, 2) + '; share of a demand shock passed on to quantities ' + htmlMath('$δ$ / ($β$ + $δ$)') + ' = <b>' + fr(100 * d / (b + d), 0) + '%</b></span>';
        reg = !chocs ? 'Without a shock, the market remains at the initial equilibrium; move a curve to observe the new equilibrium, or change the sensitivities, which rotate the curves around the equilibrium.'
          : (Math.abs(v.dg) < 1e-9 ? 'Demand shock: price and quantity change in the same direction. The more price-sensitive supply is (large δ), the more the shock affects quantities and the less it affects prices.'
            : (Math.abs(v.da) < 1e-9 ? 'Supply shock: price and quantity change in opposite directions. The more price-sensitive demand is (large β), the more the shock affects quantities and the less it affects prices.'
              : 'Simultaneous shocks: the direction of the price change depends on the sign of Δα − Δγ, that of quantity on the sign of δΔα + βΔγ; observing only price-quantity pairs does not make it possible to identify the curves, as Working showed.'));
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
        cotes = '<span><em>Common ratio of the sequence</em> ' + htmlMath('$p_{t}$ − $p^{*}') + ': ' + htmlMath('−$δ$/$β') + ' = <b>' + fr(-r, 2) + '</b>; ' + htmlMath('$p^{*}') + ' = ' + fr(p1, 2) + '</span>'
          + '<span><em>Successive prices</em> ' + suite.join('; ') + (suite.length >= 6 ? ' ;…' : '') + '</span>';
        reg = Math.abs(r - 1) < 1e-9 ? 'Supply and demand equally price-sensitive (δ = β): the price oscillates indefinitely between two values, without converging or diverging.'
          : (r < 1 ? 'Supply is less price-sensitive than demand (δ < β): the oscillations die down and the price converges to equilibrium, in accordance with the cobweb theorem.'
            : 'Supply is more price-sensitive than demand (δ > β): the oscillations grow and the price moves away from equilibrium' + (ok ? '.' : ', until it leaves the graph.'));
      }
      cad.legende([{ nom: 'demand', col: C.s2 }, { nom: 'supply', col: C.s3 }].concat(mode === 'choc' && chocs ? [{ nom: 'initial curves', col: C.pale, tirets: true }] : (mode === 'cobweb' ? [{ nom: 'cobweb path', col: C.s1 }] : [])));
      cad.cotes(cotes + '<span class="gc-regime">' + reg + ' Demand ' + htmlMath('$D$($p$) = $α$ − $βp') + ', supply ' + htmlMath('$S$($p$) = $γ$ + $δp') + '.</span>');
      R.survol([{ nom: 'demand price', f: PD(a1), col: C.s2 }, { nom: 'supply price', f: PS(g1), col: C.s3 }], { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : surplus, impôt unitaire, prix plafond et prix plancher ---------- */
  G.surplus = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'taxe';
    cad.choix('Situation', [['equilibre', 'Competitive equilibrium'], ['taxe', 'Unit tax'], ['plafond', 'Price ceiling'], ['plancher', 'Price floor']], mode, function (x) { G.surplus(zone, Object.assign({}, p, { mode: x })); });
    var defs = [];
    if (mode === 'taxe') defs.push({ k: 't', lab: 'Tax per unit $t', min: 0, max: 40, step: 1, val: 10, f: function (x) { return fr(x, 0); } });
    if (mode === 'plafond') defs.push({ k: 'pb', lab: 'Price ceiling $p̄', min: 6, max: 30, step: 1, val: 20, f: function (x) { return fr(x, 0); } });
    if (mode === 'plancher') defs.push({ k: 'pb', lab: 'Price floor $p̲', min: 30, max: 54, step: 1, val: 40, f: function (x) { return fr(x, 0); } });
    defs.push({ k: 'pe', lab: 'Slope of inverse supply', min: 0.25, max: 2, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var A = 60, bD = 0.5, s = v.pe;                       // demande inverse 60 − Q/2, offre inverse s·Q
      var PD = function (q) { return A - bD * q; }, PS = function (q) { return s * q; };
      var Qs = A / (bD + s), ps = s * Qs;
      var XM = 120, YM = 64;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantity $Q', ly: 'price $p', aria: 'Consumer surplus, producer surplus, tax revenue and deadweight loss' });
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
        R.segment(0, pc, XM, pc, { stroke: C.encre, 'stroke-width': 1.6 }); R.etiquette(XM, pc, 'price ceiling', { anchor: 'end', dy: -6, taille: 12, col: C.gris });
        if (extra - Q > 3) { R.fleche(Q, pc * 0.55, extra, pc * 0.55, C.s1, 2); R.etiquette((Q + extra) / 2, pc * 0.55, 'shortage', { anchor: 'middle', dy: -6, taille: 11.5, col: C.s1 }); }
        R.guide(Q, pc, '$Q̄', null, C.gris);
      } else if (mode === 'plancher' && extra) {
        R.segment(0, pc, XM, pc, { stroke: C.encre, 'stroke-width': 1.6 }); R.etiquette(XM, pc, 'price floor', { anchor: 'end', dy: -6, taille: 12, col: C.gris });
        if (extra - Q > 3) { R.fleche(Q, Math.min(YM - 3, pc + 4), Math.min(XM, extra), Math.min(YM - 3, pc + 4), C.s1, 2); R.etiquette((Q + Math.min(XM, extra)) / 2, Math.min(YM - 3, pc + 4), 'excess supply', { anchor: 'middle', dy: -6, taille: 11.5, col: C.s1 }); }
        R.guide(Q, pc, '$Q', null, C.gris);
      } else R.guide(Qs, ps, '$Q^{*}', '$p^{*}', C.gris);
      cad.legende([{ nom: 'consumer surplus', col: C.s2 }, { nom: 'producer surplus', col: C.s3 }].concat(T > 0 ? [{ nom: 'tax revenue', col: C.pale }] : []).concat(Qs - Q > 1e-6 ? [{ nom: 'deadweight loss', col: C.s1 }] : []));
      var W0 = (A * Qs) / 2;
      var tx = '<span><em>Equilibrium without intervention</em> ' + htmlMath('$p^{*}') + ' = ' + fr(ps, 2) + ', ' + htmlMath('$Q^{*}') + ' = ' + fr(Qs, 1) + ', total surplus ' + fr(W0, 0) + '</span>'
        + '<span><em>Consumer surplus</em> <b>' + fr(SC, 1) + '</b>; <em>producer surplus</em> <b>' + fr(SP, 1) + '</b>' + (T > 0 ? '; <em>revenue</em> <b>' + fr(T, 1) + '</b>' : '') + '; <em>deadweight loss</em> <b>' + fr(PSe, 1) + '</b></span>';
      var reg;
      if (mode === 'equilibre' || Qs - Q < 1e-6) reg = mode === 'equilibre' ? 'At the competitive equilibrium, total surplus is at its maximum: all exchanges whose value to the buyer exceeds the seller’s cost take place.' : 'The intervention is not binding: the equilibrium price remains attainable and no surplus is lost.';
      else if (mode === 'taxe') reg = 'Consumers bear ' + fr(100 * bD / (bD + s), 0) + '% of the tax and producers ' + fr(100 * s / (bD + s), 0) + '%: ' + (Math.abs(bD - s) < 1e-9 ? 'the burden is shared equally, as the two curves have equal slopes in absolute value' : 'the burden falls more heavily on the less elastic side of the market') + '. The deadweight loss, ' + fr(100 * PSe / Math.max(T, 1e-9), 0) + '% of revenue, grows with the square of the tax.';
      else if (mode === 'plafond') reg = 'The price ceiling creates a shortage of ' + fr(extra - Q, 1) + ' units. If rationed goods are allocated at random among buyers willing to pay the ceiling price, surplus also falls by ' + fr(L, 1) + ', a misallocation cost proportional to the shortage.';
      else reg = 'The price floor creates excess supply of ' + fr(Math.min(extra, 1e9) - Q, 1) + ' units; if the public authorities bought this excess to support the price, as the CAP did before its reforms, the cost of these purchases and of storage would have to be added.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Inverse demand ' + htmlMath('60 − $Q$/2') + ', inverse supply ' + htmlMath(fr(s, 2) + ' $Q') + '.</span>');
      R.survol([{ nom: 'demand price', f: PD, col: C.s2 }, { nom: 'supply price', f: PS, col: C.s3 }], { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3 : boîte d'Edgeworth, courbe des contrats et équilibre d'échange ---------- */
  G.edgeworth = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'equilibre';
    cad.choix('Price of good x', [['equilibre', 'Equilibrium price'], ['libre', 'Chosen price']], mode, function (x) { G.edgeworth(zone, Object.assign({}, p, { mode: x })); });
    var defs = [
      { k: 'a', lab: 'A’s preference for $x$: $a', min: 0.1, max: 0.9, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 'b', lab: 'B’s preference for $x$: $b', min: 0.1, max: 0.9, step: 0.05, val: 0.25, f: function (x) { return fr(x, 2); } },
      { k: 'wx', lab: 'A’s endowment of $x$', min: 0.5, max: 11.5, step: 0.5, val: 10, f: function (x) { return fr(x, 1); } },
      { k: 'wy', lab: 'A’s endowment of $y$', min: 0.5, max: 11.5, step: 0.5, val: 2, f: function (x) { return fr(x, 1); } }
    ];
    if (mode === 'libre') defs.push({ k: 'pr', lab: 'Price of good $x$ (good $y$ as numeraire)', min: 0.1, max: 3, step: 0.05, val: 1, f: function (x) { return fr(x, 2); } });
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
      var R = Repere(cad.hote, { x0: 0, x1: TX, y0: 0, y1: TY, iso: 480, xt: [2, 4, 6, 8, 10, 12], yt: [2, 4, 6, 8, 10, 12], lx: 'good $x$ of A (B: from the right)', ly: 'good $y$ of A', aria: 'Edgeworth box: endowment, indifference curves, lens of mutually advantageous exchanges, contract curve and competitive equilibrium' });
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
        if (dedans(eqA)) { R.point(eqA[0], eqA[1], C.s2, 6.5); R.etiquette(eqA[0], eqA[1], 'A’s choice', { dx: 8, dy: -8, taille: 12, col: C.s2 }); }
        if (dedans(eqB)) { R.point(eqB[0], eqB[1], C.s3, 6.5); R.etiquette(eqB[0], eqB[1], 'B’s choice', { dx: 8, dy: 15, taille: 12, col: C.s3 }); }
      }
      R.etiquette(0, 0, '$O_{A}', { dx: -22, dy: 18, taille: 13, gras: true });
      R.etiquette(TX, TY, '$O_{B}', { dx: 4, dy: -6, taille: 13, gras: true });
      cad.legende([{ nom: 'A’s indifference curves', col: C.s2 }, { nom: 'B’s indifference curves', col: C.s3 }, { nom: 'budget line', col: C.encre }, { nom: 'contract curve', col: C.encre, tirets: true }, { nom: 'mutually advantageous exchanges', col: C.s1 }]);
      var tmsA = ka * yA / Math.max(xA, 1e-9), tmsB = kb * yB / Math.max(xB, 1e-9);
      var tx = '<span><em>Equilibrium price</em> ' + htmlMath('$p^{*}') + ' = ' + htmlMath('($aω_{A}^{y}$ + $bω_{B}^{y}$) / ((1 − $a$)$ω_{A}^{x}$ + (1 − $b$)$ω_{B}^{x}$)') + ' = <b>' + fr(pe, 3) + '</b>' + (mode === 'libre' ? '; chosen price <b>' + fr(pr, 2) + '</b>' : '') + '</span>'
        + '<span><em>Demands of A</em> (' + fr(xA, 2) + '; ' + fr(yA, 2) + '); <em>of B</em> (' + fr(xB, 2) + '; ' + fr(yB, 2) + '); <em>MRS</em> of A ' + fr(tmsA, 3) + ', of B ' + fr(tmsB, 3) + '</span>'
        + '<span><em>Excess demand for</em> ' + htmlMath('$x') + ': <b>' + signe(z, 2) + '</b>; for ' + htmlMath('$y') + ': <b>' + signe(yA + yB - TY, 2) + '</b> (total value ' + fr(pr * z + (yA + yB - TY), 2) + ', Walras’ law)</span>';
      var reg = (mode === 'equilibre' || Math.abs(z) < 0.02) ? 'At the equilibrium price, the two consumers choose the same point: the budget line is tangent there to both indifference curves, the MRSs are equal to the price and the allocation belongs to the contract curve, in the lens of advantageous exchanges.'
        : (z > 0 ? 'Good x is in excess demand and good y in excess supply of the same value: a Walrasian auctioneer would raise the price of good x.' : 'Good x is in excess supply and good y in excess demand of the same value: a Walrasian auctioneer would lower the price of good x.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Utilities ' + htmlMath('$U_{A}$ = $x^{a}y^{1−a}$, $U_{B}$ = $x^{b}y^{1−b}') + ', total resources (12; 12).</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.3 : externalité négative et impôt pigouvien ---------- */
  G.externalite = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'taxe';
    cad.choix('Situation', [['marche', 'Without intervention'], ['taxe', 'Unit tax on production']], mode, function (x) { G.externalite(zone, Object.assign({}, p, { mode: x })); });
    var defs = [{ k: 'd', lab: 'Marginal damage inflicted on third parties $d', min: 0, max: 30, step: 1, val: 15, f: function (x) { return fr(x, 0); } }];
    if (mode === 'taxe') defs.push({ k: 't', lab: 'Tax per unit $t', min: 0, max: 36, step: 1, val: 9, f: function (x) { return fr(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var A = 60, bD = 0.5, c0 = 6, s = 0.25, d = v.d, t = mode === 'taxe' ? v.t : 0;
      var PD = function (q) { return A - bD * q; }, CP = function (q) { return c0 + s * q; }, CS = function (q) { return c0 + s * q + d; }, CT = function (q) { return c0 + s * q + t; };
      var Qx = function (k) { return Math.max(0, (A - c0 - k) / (bD + s)); };
      var Qm = Qx(0), Qo = Qx(d), Q = Qx(t);
      var perte = (bD + s) / 2 * (Q - Qo) * (Q - Qo), recette = t * Q, dommage = d * Q;
      var XM = 120, YM = 72;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantity $Q', ly: 'price, cost $p', aria: 'Negative externality: demand, marginal private cost, marginal social cost, Pigouvian tax and welfare loss' });
      if (Math.abs(Q - Qo) > 1e-6) R.aire(Q > Qo ? CS : PD, Q > Qo ? PD : CS, Math.min(Q, Qo), Math.max(Q, Qo), C.s1, 0.32);
      if (t > 0) R.aire(CT, CP, 0, Q, C.pale, 0.3);
      R.courbe(PD, 0, XM, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.courbe(CP, 0, XM, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      if (d > 0) R.courbe(CS, 0, XM, { stroke: C.s1, 'stroke-width': 2.4, 'stroke-dasharray': '7 5' }, 2);
      if (t > 0) R.courbe(CT, 0, XM, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '2 4' }, 2);
      R.etiquette(XM * 0.92, PD(XM * 0.92), '$D', { dx: 4, dy: -7, taille: 14, gras: true, col: C.s2 });
      R.etiquette(XM, CP(XM), 'marginal private cost', { anchor: 'end', dy: 16, taille: 12, col: C.s3 });
      if (d > 0) R.etiquette(XM, Math.min(YM - 2, CS(XM)), 'marginal social cost', { anchor: 'end', dy: -7, taille: 12, col: C.s1 });
      R.point(Qm, PD(Qm), C.encre, 5, Q < Qm - 1e-6);
      R.etiquette(Qm, PD(Qm), '$M', { dx: 8, dy: 16, taille: 13, gras: true });
      if (d > 0) { R.point(Qo, PD(Qo), C.s1, 6); R.etiquette(Qo, PD(Qo), '$O', { dx: -6, dy: -10, taille: 13, gras: true, col: C.s1 }); R.guide(Qo, PD(Qo), '$Q°', null, C.gris); }
      if (t > 0 && Math.abs(Q - Qo) > 0.5) { R.point(Q, PD(Q), C.encre, 5.5); R.guide(Q, PD(Q), '$Q_{t}', null, C.gris); }
      R.guide(Qm, PD(Qm), d > 0 ? null : '$Q_{m}', null, C.gris);
      cad.legende([{ nom: 'demand', col: C.s2 }, { nom: 'marginal private cost', col: C.s3 }].concat(d > 0 ? [{ nom: 'marginal social cost', col: C.s1, tirets: true }] : []).concat(t > 0 ? [{ nom: 'private cost plus the tax', col: C.encre, tirets: true }, { nom: 'revenue from the tax', col: C.pale }] : []).concat(Math.abs(Q - Qo) > 1e-6 ? [{ nom: 'welfare loss', col: C.s1 }] : []));
      var tx = '<span><em>Equilibrium without intervention</em> ' + htmlMath('$Q_{m}') + ' = ' + fr(Qm, 1) + '; <em>social optimum</em> ' + htmlMath('$Q°') + ' = <b>' + fr(Qo, 1) + '</b>' + (mode === 'taxe' ? '; <em>with the tax</em> ' + htmlMath('$Q_{t}') + ' = <b>' + fr(Q, 1) + '</b>' : '') + '</span>'
        + '<span><em>Welfare loss</em> <b>' + fr(perte, 1) + '</b>; <em>total damage</em> ' + fr(dommage, 0) + (t > 0 ? '; <em>revenue</em> ' + fr(recette, 0) : '') + '</span>';
      var reg;
      if (d === 0) reg = 'Without an externality, private cost is social cost: the competitive equilibrium is efficient' + (t > 0 ? ', and the tax merely creates a deadweight loss.' : '.');
      else if (mode === 'marche') reg = 'The market ignores the damage inflicted on third parties: it produces ' + fr(Qm - Qo, 1) + ' units too many, each of which costs society more than it is worth to its buyers.';
      else if (Math.abs(t - d) < 1e-9) reg = 'The tax equal to marginal damage makes producers pay the cost that they inflict on third parties: equilibrium reaches the optimum and the loss disappears. Revenue does not measure the damage avoided; it can be redistributed.';
      else if (t < d) reg = 'The tax, lower than marginal damage, corrects only part of the externality: production remains excessive by ' + fr(Q - Qo, 1) + ' units.';
      else reg = 'The tax exceeds marginal damage: production becomes too low by ' + fr(Qo - Q, 1) + ' units, and the loss changes direction.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Inverse demand ' + htmlMath('60 − $Q$/2') + ', marginal private cost ' + htmlMath('6 + $Q$/4') + ', constant marginal damage.</span>');
      R.survol([{ nom: 'demand price', f: PD, col: C.s2 }, { nom: 'marginal private cost', f: CP, col: C.s3 }].concat(d > 0 ? [{ nom: 'marginal social cost', f: CS, col: C.s1 }] : []), { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.3 : sélection adverse en assurance (cadre d'Einav et Finkelstein) ---------- */
  G.selectionAssurance = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'marche';
    cad.choix('Organisation', [['marche', 'Competitive market, single contract'], ['obligation', 'Compulsory insurance']], mode, function (x) { G.selectionAssurance(zone, Object.assign({}, p, { mode: x })); });
    var eur = function (x) { return eurAvant(fr(x, 0)) + ''; };
    var v = cad.curseurs([
      { k: 'cb', lab: 'Expected cost of the worst risk $c̄ (€)', min: 1000, max: 4000, step: 100, val: 2000, f: function (x) { return fr(x, 0); } },
      { k: 'm', lab: 'Risk premium $m (€)', min: 0, max: 1500, step: 25, val: 400, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var cb = v.cb, m = v.m;
      var D = function (s) { return cb * (1 - s) + m; }, CM = function (s) { return cb * (1 - s); }, AC = function (s) { return cb * (1 - s / 2); };
      var se = Math.min(1, 2 * m / cb), pe = se < 1 ? cb - m : cb / 2;
      var YM = Math.ceil((cb + m) * 1.08 / 500) * 500;
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: 0, y1: YM, H: p.H || 420, xt: [0, 0.2, 0.4, 0.6, 0.8, 1], fx: function (x) { return fr(100 * x, 0) + '%'; }, fy: function (y) { return fr(y, 0); }, lx: 'share of the population insured', ly: 'euros per year', aria: 'Adverse selection in insurance: demand, marginal cost and average cost of the insured, competitive equilibrium and welfare loss' });
      var perte = mode === 'marche' ? m * (1 - se) : 0;
      if (mode === 'marche' && se < 1) R.aire(D, CM, se, 1, C.s1, 0.3);
      if (mode === 'obligation') { var sf = Math.max(0, Math.min(1, (cb / 2 + m) / cb)); if (sf < 1) R.aire(function () { return cb / 2; }, D, sf, 1, C.pale, 0.45); }
      R.courbe(D, 0, 1, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.courbe(CM, 0, 1, { stroke: C.s3, 'stroke-width': 2.4 }, 2);
      R.courbe(AC, 0, 1, { stroke: C.encre, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }, 2);
      R.etiquette(0.02, D(0.02), 'demand', { dx: 4, dy: -7, taille: 12, col: C.s2 });
      R.etiquette(0.98, CM(0.98), 'marginal cost', { anchor: 'end', dy: -8, taille: 12, col: C.s3 });
      R.etiquette(0.98, AC(0.98), 'average cost', { anchor: 'end', dy: -8, taille: 12, col: C.encre });
      if (mode === 'marche') { R.point(se, pe, C.s1, 6.5); R.guide(se, pe, se < 1 ? '$s^{*}' : null, '$p^{*}', C.gris); R.point(1, CM(1) + m, C.s2, 5, true); }
      else { R.segment(0, cb / 2, 1, cb / 2, { stroke: C.s1, 'stroke-width': 2 }); R.etiquette(0.03, cb / 2, 'compulsory premium ' + eur(cb / 2), { dy: -7, taille: 12, col: C.s1 }); R.point(1, cb / 2, C.s1, 6); }
      cad.legende([{ nom: 'willingness to pay', col: C.s2 }, { nom: 'marginal cost', col: C.s3 }, { nom: 'average cost of the insured', col: C.encre, tirets: true }].concat(perte > 0 ? [{ nom: 'welfare loss', col: C.s1 }] : []).concat(mode === 'obligation' && m < cb / 2 ? [{ nom: 'net contribution of good risks', col: C.pale }] : []));
      var tx, reg;
      if (mode === 'marche') {
        tx = '<span><em>Equilibrium premium</em> ' + htmlMath('$p^{*}') + ' = <b>' + eur(pe) + '</b>; <em>share insured</em> ' + htmlMath('$s^{*}') + ' = <b>' + fr(100 * se, 0) + '%</b></span><span><em>Welfare loss per person</em> <b>' + eur(perte) + '</b> per year, or ' + fr(perte, 0) + ' million euros for one million people</span>';
        reg = se < 1 ? 'At the single price, only those whose expected cost exceeds ' + eur(cb - 2 * m) + ' take out insurance: the premium reflects their high average cost and drives the others away, even though everyone values insurance at ' + eur(m) + ' more than it costs. The equilibrium premium is at the intersection of demand and average cost, not of marginal cost.'
          : 'The risk premium is high enough (at least half of ' + htmlMath('$c̄') + ') for even the best risks to agree to pay the average cost: the whole population takes out insurance and adverse selection destroys no surplus.';
      } else {
        var part = Math.max(0, 0.5 - m / cb);
        tx = '<span><em>Single premium</em> <b>' + eur(cb / 2) + '</b>; <em>share insured</em> <b>100%</b>; <em>welfare loss</em> <b>0</b></span><span><em>Insured people who would not have taken cover at this price</em> <b>' + fr(100 * part, 0) + '%</b></span>';
        reg = part > 0 ? 'The obligation insures the whole population at average cost: surplus is at its maximum, but the best ' + fr(100 * part, 0) + '% of risks pay more than insurance is worth to them, which finances the cover of bad risks: efficiency is obtained through redistribution.'
          : 'Here, everyone would already take out insurance voluntarily at this price: the obligation changes nothing.';
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Expected costs uniformly distributed between 0 and ' + eur(cb) + ', willingness to pay equal to expected cost plus ' + eur(m) + '.</span>');
      R.survol([{ nom: 'willingness to pay', f: D, col: C.s2 }, { nom: 'marginal cost', f: CM, col: C.s3 }, { nom: 'average cost', f: AC, col: C.encre }], { fx: function (x) { return 'share insured ' + fr(100 * x, 0) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.3 : taux marginal supérieur et recette (formule de Saez) ---------- */
  G.saez = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'revenue';
    cad.choix('Display', [['revenue', 'Revenue by rate'], ['effets', 'Mechanical effect and behavioural effect']], mode, function (x) { G.saez(zone, Object.assign({}, p, { mode: x })); });
    var v = cad.curseurs([
      { k: 'e', lab: 'Elasticity of taxable income $e', min: 0.05, max: 1.5, step: 0.05, val: 0.25, f: function (x) { return fr(x, 2); } },
      { k: 'a', lab: 'Pareto parameter $a', min: 1.2, max: 3.5, step: 0.05, val: 2, f: function (x) { return fr(x, 2); } },
      { k: 'tau', lab: 'Top marginal rate examined (%)', min: 0, max: 95, step: 1, val: 45, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var e = v.e, a = v.a, zb = 200, K = zb / (a - 1);           // seuil 200 k€, z_m − z̄ = z̄/(a − 1)
      var ts = 1 / (1 + a * e), t0 = v.tau / 100;
      var Rf = function (x) { var t = x / 100; return t >= 0.999 ? null : K * (t + a * e * (t + Math.log(1 - t))); };
      var Mf = function () { return 10 * K; }, Bf = function (x) { var t = x / 100; return t >= 0.999 ? null : 10 * K * a * e * t / (1 - t); };
      var R, rmax = Rf(100 * ts);
      if (mode === 'revenue') {
        var y1 = Math.max(10, rmax * 1.25), y0 = -0.45 * y1;
        R = Repere(cad.hote, { x0: 0, x1: 100, y0: y0, y1: y1, H: p.H || 420, fx: function (x) { return fr(x, 0) + '%'; }, lx: 'top marginal rate', ly: 'revenue per taxpayer concerned (€ thousand)', aria: 'Revenue raised from high incomes as a function of the top marginal rate: Laffer curve and Saez rate' });
        R.courbe(Rf, 0, 99.5, { stroke: C.s2, 'stroke-width': 2.6 }, 400);
        R.point(100 * ts, rmax, C.s1, 7); R.guide(100 * ts, rmax, '$τ^{*}', null, C.gris);
        R.etiquette(100 * ts, rmax, 'Saez rate', { anchor: 'middle', dy: -12, taille: 12, col: C.s1 });
        var r0 = Rf(v.tau); R.point(v.tau, Math.max(y0, r0), C.encre, 5.5, true);
        cad.legende([{ nom: 'revenue, relative to a zero rate', col: C.s2 }, { nom: 'revenue-maximising rate', col: C.s1 }]);
      } else {
        var y1b = 10 * K * 2.4;
        R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: y1b, H: p.H || 420, fx: function (x) { return fr(x, 0) + '%'; }, lx: 'top marginal rate', ly: 'euros per taxpayer, for one point of tax', aria: 'Mechanical effect and behavioural effect of an increase in the top marginal rate' });
        R.aire(Mf, function (x) { var b = Bf(x); return b === null ? Mf() : Math.min(Mf(), b); }, 0, 100 * ts, C.s3, 0.18);
        R.aire(function (x) { var b = Bf(x); return b === null ? y1b * 3 : b; }, Mf, 100 * ts, 99.5, C.s1, 0.18);
        R.courbe(Mf, 0, 100, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
        R.courbe(Bf, 0, 99.5, { stroke: C.s1, 'stroke-width': 2.6 }, 400);
        R.point(100 * ts, Mf(), C.encre, 6.5); R.guide(100 * ts, Mf(), '$τ^{*}', null, C.gris);
        R.etiquette(2, Mf(), 'mechanical effect', { dy: -8, taille: 12, col: C.s3 });
        R.point(v.tau, Bf(v.tau) === null ? y1b : Math.min(Bf(v.tau), y1b), C.encre, 5, true);
        cad.legende([{ nom: 'mechanical effect (gain)', col: C.s3 }, { nom: 'behavioural effect (loss)', col: C.s1 }]);
      }
      var gain = Mf(), perteC = Bf(v.tau);
      var tx = '<span><em>Saez rate</em> ' + htmlMath('$τ^{*}') + ' = ' + htmlMath('1 / (1 + $ae$)') + ' = <b>' + fr(100 * ts, 1) + '%</b>; <em>maximum revenue</em> ' + eurAvant(fr(rmax, 1)) + 'k per taxpayer</span>'
        + '<span>At a rate of ' + fr(v.tau, 0) + '%, one more point yields ' + eurAvant(fr(gain, 0)) + ' through the mechanical effect and costs ' + eurAvant(fr(perteC, 0)) + ' through the behavioural effect</span>';
      var reg = t0 < ts - 0.005 ? 'At the rate examined, the mechanical effect prevails: raising the rate increases revenue. A state that gave zero weight to the marginal welfare of the richest should raise it to ' + fr(100 * ts, 1) + '%.'
        : (t0 > ts + 0.005 ? 'At the rate examined, the behavioural effect prevails: the rate is on the wrong side of the Laffer curve, and lowering it would increase revenue.' : 'The rate examined is close to the Saez rate: the two effects offset each other.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Local approximation with constant elasticity and Pareto parameter, top bracket threshold set at €200,000; the thicker the tail of the distribution (low' + htmlMath('$a') + '), the higher the optimal rate.</span>');
      R.survol(mode === 'revenue' ? [{ nom: 'revenue', f: Rf, col: C.s2 }] : [{ nom: 'mechanical effect', f: Mf, col: C.s3 }, { nom: 'behavioural effect', f: Bf, col: C.s1 }], { fx: function (x) { return 'rate ' + fr(x, 0) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.4 : meilleures réponses en stratégies mixtes d'un jeu 2 × 2 ---------- */
  G.meilleuresReponses = function (zone, p) {
    var cad = Cadre(zone), jeu = p.jeu || 'poule';
    cad.choix('Game', [['prisonnier', 'Prisoner’s dilemma'], ['coordination', 'Technological choice (coordination)'], ['poule', 'Lobbying (chicken)'], ['pileface', 'Matching pennies']], jeu, function (x) { G.meilleuresReponses(zone, Object.assign({}, p, { jeu: x })); });
    var D = {
      prisonnier: { k: 'T', lab: 'Temptation payoff $T', min: 3.5, max: 8, step: 0.5, val: 5, l1: ['Cooperate', 'Defect'], l2: ['Cooperate', 'Defect'], m: function (x) { return [[[3, 3], [0, x]], [[x, 0], [1, 1]]]; } },
      coordination: { k: 'a', lab: 'Payoff if both adopt A: $a', min: 1, max: 5, step: 0.25, val: 2, l1: ['A', 'B'], l2: ['A', 'B'], m: function (x) { return [[[x, x], [0, 0]], [[0, 0], [1, 1]]]; } },
      poule: { k: 'c', lab: 'Loss if both lobby: $c', min: 0.5, max: 20, step: 0.5, val: 5, l1: ['Lobby', 'Refrain'], l2: ['Lobby', 'Refrain'], m: function (x) { return [[[-x, -x], [15, 0]], [[0, 15], [10, 10]]]; } },
      pileface: { k: 'k', lab: 'Player 1’s payoff if both play heads: $k', min: 0.5, max: 6, step: 0.25, val: 1, l1: ['Heads', 'Tails'], l2: ['Heads', 'Tails'], m: function (x) { return [[[x, -x], [-1, 1]], [[-1, 1], [1, -1]]]; } }
    }[jeu];
    var v = cad.curseurs([{ k: D.k, lab: D.lab, min: D.min, max: D.max, step: D.step, val: D.val, f: function (x) { return fr(x, 2); } }], dessiner);
    function dessiner() {
      cad.vider();
      var M = D.m(v[D.k]);                                   // M[ligne][colonne] = [gain 1, gain 2]
      var a = function (i, j) { return M[i][j][0]; }, b = function (i, j) { return M[i][j][1]; };
      var d1 = function (q) { return q * (a(0, 0) - a(1, 0)) + (1 - q) * (a(0, 1) - a(1, 1)); };   // avantage de la ligne 1
      var d2 = function (pp) { return pp * (b(0, 0) - b(0, 1)) + (1 - pp) * (b(1, 0) - b(1, 1)); }; // avantage de la colonne 1
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: 0, y1: 1, iso: 470, xt: [0, 0.25, 0.5, 0.75, 1], yt: [0, 0.25, 0.5, 0.75, 1], fx: function (x) { return fr(x, 2); }, fy: function (y) { return fr(y, 2); },
        lx: 'probability $p that player 1 plays “' + D.l1[0] + '”', ly: 'probability $q that player 2 plays “' + D.l2[0] + '”', aria: 'Best response correspondences in mixed strategies and Nash equilibria' });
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
        eqs.push({ p: ps, q: qs, g: [g1, g2], nom: 'mixed' });
      }
      eqs.forEach(function (e) { R.point(e.p, e.q, C.s1, 7); });
      cad.legende([{ nom: 'player 1’s best response', col: C.s2 }, { nom: 'player 2’s best response', col: C.s3, tirets: true }, { nom: 'Nash equilibria', col: C.s1 }]);
      var mat = '<span><em>Payoffs</em> ' + [0, 1].map(function (i) { return [0, 1].map(function (j) { return D.l1[i] + '/' + D.l2[j] + ' (' + fr(a(i, j), 2) + '; ' + fr(b(i, j), 2) + ')'; }).join(', '); }).join('; ') + '</span>';
      var lst = '<span><em>Nash equilibria</em> ' + eqs.map(function (e) { return e.nom === 'mixed' ? 'mixed: ' + htmlMath('$p') + ' = <b>' + fr(e.p, 3) + '</b>, ' + htmlMath('$q') + ' = <b>' + fr(e.q, 3) + '</b>, expected payoffs (' + fr(e.g[0], 2) + '; ' + fr(e.g[1], 2) + ')' : '<b>' + e.nom + '</b>'; }).join('; ') + '</span>';
      var reg = { prisonnier: 'Defecting is strictly dominant for each player: the unique equilibrium is mutual defection, less favourable to both than cooperation.', coordination: 'Two pure-strategy equilibria, one of which is Pareto-dominated, and a mixed equilibrium in which each player hesitates: coordination requires a convention or a focal point.', poule: 'Two asymmetric equilibria and a mixed equilibrium: the greater the loss if both lobby, the less each firm lobbies.', pileface: 'No pure-strategy equilibrium: at the mixed equilibrium, each player chooses the probability that makes the other indifferent, and not the one that is favourable to themselves.' }[jeu];
      cad.cotes(mat + lst + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.4 : le jeu d'entrée sous forme d'arbre et l'engagement ---------- */
  G.jeuEntree = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'without';
    cad.choix('Monopolist’s prior commitment', [['without', 'Without commitment'], ['with', 'Capacity installed in advance']], mode, function (x) { G.jeuEntree(zone, Object.assign({}, p, { mode: x })); });
    var defs = [
      { k: 'M', lab: 'Monopoly profit without entry $M', min: 6, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0); } },
      { k: 'AI', lab: 'Monopolist’s profit if it accommodates $A_{I}', min: 1, max: 9, step: 1, val: 4, f: function (x) { return fr(x, 0); } },
      { k: 'FI', lab: 'Monopolist’s profit if it fights $F_{I}', min: -6, max: 3, step: 1, val: -1, f: function (x) { return fr(x, 0); } }
    ];
    if (mode === 'with') defs.push({ k: 'k', lab: 'Cost of the capacity if it is not used to fight $k', min: 0, max: 10, step: 1, val: 3, f: function (x) { return fr(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var AE = 3, FE = -2, k = mode === 'with' ? v.k : 0;
      var M = Math.max(v.M, v.AI + 1), AI = v.AI - k, FI = v.FI;
      var combat = FI > AI, entre = combat ? FE > 0 : AE > 0;
      var W = 640, H = 330, NS = 'http://www.w3.org/2000/svg';
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': 'Entry game tree and backward induction', 'font-family': SANS });
      svg.style.display = 'block'; cad.hote.appendChild(svg);
      var ligne = function (x1, y1, x2, y2, actif) { el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: actif ? C.s1 : C.pale, 'stroke-width': actif ? 4 : 2 }, svg); };
      var noeud = function (x, y, t) { el('circle', { cx: x, cy: y, r: 22, fill: '#EFE6DA', stroke: C.encre, 'stroke-width': 1.5 }, svg); var e = el('text', { x: x, y: y + 5, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: C.encre }, svg); e.textContent = t; };
      var txt = function (x, y, t, o) { o = o || {}; var e = el('text', { x: x, y: y, 'text-anchor': o.a || 'middle', 'font-size': o.s || 13, fill: o.c || C.encre, 'font-weight': o.b ? 700 : 400 }, svg); e.textContent = t; };
      var X0 = 320, Y0 = 50, XI = 470, YI = 165;
      ligne(X0, Y0, 160, 165, !entre); ligne(X0, Y0, XI, YI, entre);
      ligne(XI, YI, 380, 285, entre && !combat); ligne(XI, YI, 560, 285, entre && combat);
      noeud(X0, Y0, 'E'); noeud(XI, YI, 'I');
      txt(225, 100, 'Stay out', { a: 'end', c: C.gris }); txt(410, 100, 'Enter', { a: 'start', c: C.gris });
      txt(410, 232, 'Accommodate', { a: 'end', c: C.gris }); txt(530, 232, 'Fight', { a: 'start', c: C.gris });
      var gain = function (x, y, ge, gi, actif) { txt(x, y, '(' + fr(ge, 0) + '; ' + fr(gi, 0) + ')', { b: actif, c: actif ? C.s1 : C.encre, s: 14 }); };
      gain(160, 192, 0, M, !entre); gain(380, 312, AE, AI, entre && !combat); gain(560, 312, FE, FI, entre && combat);
      txt(12, 22, 'Payoffs: (entrant; monopolist)', { a: 'start', c: C.gris, s: 12 });
      var tx = '<span><em>At the monopolist’s node</em> accommodating yields ' + fr(AI, 0) + (k ? ' (' + fr(v.AI, 0) + ' − ' + fr(k, 0) + ')' : '') + ', fighting ' + fr(FI, 0) + ': it <b>' + (combat ? 'fights' : 'accommodates') + '</b></span>'
        + '<span><em>The entrant</em> anticipates this choice and <b>' + (entre ? 'enters' : 'stays out') + '</b>; equilibrium payoffs (' + fr(entre ? (combat ? FE : AE) : 0, 0) + '; ' + fr(entre ? (combat ? FI : AI) : M, 0) + ')</span>';
      var reg = mode === 'without' ? (combat ? 'Here fighting yields the monopolist more than accommodating: the threat is credible and entry is deterred.' : 'The threat of a price war is not credible: once entry has taken place, the monopolist prefers to accommodate. The profile in which the entrant stays out in the face of a threat to fight is a Nash equilibrium, but it is not subgame perfect.')
        : (combat ? 'Capacity installed in advance makes accommodating costly (k > A_I − F_I): the threat becomes credible, the entrant stays out and the monopolist keeps profit M without bearing the cost of the capacity.' : 'The cost of the capacity is too low to make fighting preferable: the commitment changes nothing, the entrant enters and the monopolist accommodates while bearing this cost.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Entrant’s payoffs: 3 if accommodated, −2 if fought.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.4 : soutenabilité de la collusion dans un oligopole répété ---------- */
  G.collusion = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'cournot';
    cad.choix('Competition', [['cournot', 'In quantities (Cournot)'], ['bertrand', 'In prices (Bertrand)']], mode, function (x) { G.collusion(zone, Object.assign({}, p, { mode: x })); });
    var v = cad.curseurs([
      { k: 'n', lab: 'Number of firms $n', min: 2, max: 12, step: 1, val: 3, f: function (x) { return fr(x, 0); } },
      { k: 'd', lab: 'Discount factor $δ', min: 0.3, max: 0.99, step: 0.01, val: 0.6, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var sC = function (n) { return (n + 1) * (n + 1) / (n * n + 6 * n + 1); }, sB = function (n) { return 1 - 1 / n; };
      var s = mode === 'cournot' ? sC : sB, n = v.n, d = v.d, seuil = s(n);
      var R = Repere(cad.hote, { x0: 1.5, x1: 12.5, y0: 0.3, y1: 1, H: p.H || 380, xt: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], yt: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], fy: function (y) { return fr(y, 1); }, lx: 'number of firms $n', ly: 'discount factor $δ', aria: 'Discount factor threshold above which collusion is sustainable' });
      R.aire(function () { return 1; }, function (x) { return s(Math.round(x)); }, 1.5, 12.5, C.s2, 0.08);
      var ptsC = [], ptsB = [];
      for (var m = 2; m <= 12; m++) { ptsC.push([m, sC(m)]); ptsB.push([m, sB(m)]); }
      R.chemin(ptsC, { stroke: C.s1, 'stroke-width': mode === 'cournot' ? 3 : 1.6, 'stroke-opacity': mode === 'cournot' ? 1 : 0.5 });
      R.chemin(ptsB, { stroke: C.s3, 'stroke-width': mode === 'bertrand' ? 3 : 1.6, 'stroke-opacity': mode === 'bertrand' ? 1 : 0.5, 'stroke-dasharray': '7 5' });
      ptsC.forEach(function (q) { R.point(q[0], q[1], C.s1, mode === 'cournot' ? 4.5 : 3); });
      ptsB.forEach(function (q) { R.point(q[0], q[1], C.s3, mode === 'bertrand' ? 4.5 : 3); });
      var ok = d >= seuil;
      R.point(n, d, ok ? C.s2 : C.encre, 8, !ok);
      R.etiquette(n, d, ok ? 'collusion sustainable' : 'collusion unstable', { dx: 10, dy: -8, taille: 12, col: ok ? C.s2 : C.encre });
      cad.legende([{ nom: 'Cournot threshold', col: C.s1 }, { nom: 'Bertrand threshold', col: C.s3, tirets: true }, { nom: 'chosen situation', col: C.s2 }]);
      var A = 100, pc, pd, pn;
      if (mode === 'cournot') { pc = A * A / (4 * n); pd = (n + 1) * (n + 1) * A * A / (16 * n * n); pn = A * A / ((n + 1) * (n + 1)); }
      else { pc = A * A / (4 * n); pd = A * A / 4; pn = 0; }
      var vc = pc / (1 - d), vd = pd + d * pn / (1 - d);
      var tx = '<span><em>Profit per period</em> under collusion <b>' + fr(pc, 1) + '</b>, when deviating <b>' + fr(pd, 1) + '</b>, under punishment <b>' + fr(pn, 1) + '</b> (demand ' + htmlMath('100 − $Q') + ', zero cost)</span>'
        + '<span><em>Present value</em> of collusion ' + fr(vc, 0) + ', of deviation ' + fr(vd, 0) + '; <em>threshold</em> ' + htmlMath('$δ^{*}') + ' = <b>' + fr(seuil, 3) + '</b></span>';
      var reg = ok ? 'The discount factor exceeds the threshold: the immediate gain from deviating is smaller than the discounted loss of collusive profits, and the cartel holds without a written agreement.' : 'The discount factor is below the threshold: each firm gains by cheating, and collusion cannot be sustained by the threat of retaliation alone.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' The threshold rises with the number of firms: concentration facilitates tacit collusion.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- chapitre 3, section 3.4 : équilibre du monopole, perte sèche, indice de Lerner et impôt unitaire ---------- */
  G.monopole = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'monopole';
    cad.choix('Situation', [['monopole', 'Monopoly and competition'], ['taxe', 'Unit tax on the monopoly']], mode, function (x) { G.monopole(zone, Object.assign({}, p, { mode: x })); });
    var defs = [
      { k: 'c', lab: 'Marginal cost at the origin $c', min: 0, max: 60, step: 1, val: 20, f: function (x) { return fr(x, 0); } },
      { k: 's', lab: 'Slope of marginal cost $s', min: 0, max: 1, step: 0.05, val: 0, f: function (x) { return fr(x, 2); } }
    ];
    if (mode === 'taxe') defs.push({ k: 't', lab: 'Tax per unit $t', min: 0, max: 40, step: 1, val: 20, f: function (x) { return fr(x, 0); } });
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
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 420, lx: 'quantity $q', ly: 'price, cost $p', aria: 'Monopoly: demand, marginal revenue, marginal cost, monopoly equilibrium, competitive equilibrium and deadweight loss' });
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
      cad.legende([{ nom: 'demand', col: C.s2 }, { nom: 'marginal revenue', col: C.s2, tirets: true }, { nom: 'marginal cost', col: C.s3 }]
        .concat(t > 0 ? [{ nom: 'marginal cost plus the tax', col: C.encre, tirets: true }, { nom: 'revenue from the tax', col: C.s3 }] : [])
        .concat([{ nom: 'profit (before fixed costs)', col: C.pale }, { nom: 'deadweight loss', col: C.s1 }]));
      var tx = '<span><em>Monopoly</em> ' + htmlMath('$q^{m}') + ' = <b>' + fr(Q, 1) + '</b>, ' + htmlMath('$p^{m}') + ' = <b>' + fr(P, 1) + '</b>; <em>competition</em> ' + htmlMath('$q^{c}') + ' = ' + fr(qc, 1) + ', ' + htmlMath('$p^{c}') + ' = ' + fr(PD(qc), 1) + '</span>'
        + '<span><em>Lerner index</em> <b>' + fr(100 * lerner, 1) + '%</b>' + (t > 0 ? ' (on cost excluding tax)' : ' = ' + htmlMath('1/|ε|') + ' = ' + fr(100 * invEl, 1) + '%') + '; <em>deadweight loss</em> <b>' + fr(perte, 1) + '</b>; <em>profit</em> ' + fr(profit, 0) + '; <em>consumer surplus</em> ' + fr(sc, 0) + (t > 0 ? '; <em>revenue</em> ' + fr(recette, 0) : '') + '</span>';
      var reg;
      if (mode === 'monopole') reg = 'The monopolist equates marginal revenue and marginal cost: it sells ' + fr(qc - Q, 1) + ' units fewer than under competition, at a price higher by ' + fr(P - PD(qc), 1) + '. The units not produced are worth more to buyers than their cost: their lost value is the deadweight loss. Elasticity of demand at point M is ' + fr(1 / Math.max(invEl, 1e-9), 2) + ' in absolute value: the monopolist always produces in the elastic part.';
      else if (t === 0) reg = 'Without the tax, the equilibrium is that of the monopoly. Vary the tax to measure how far it is passed on to the price.';
      else reg = 'The tax raises marginal cost by ' + fr(t, 0) + ': the price goes from ' + fr(PD(q0), 1) + ' to ' + fr(P, 1) + ', a pass-through of ' + fr(100 * (P - PD(q0)) / t, 0) + '% of the tax' + (s === 0 ? ', half with linear demand and constant marginal cost' : ', less than half when marginal cost is rising') + '. The tax aggravates the monopoly’s deadweight loss, because it further reduces production that is already too low.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Inverse demand ' + htmlMath('100 − $q$') + ', marginal cost ' + htmlMath('$c$ + $s$$q$') + '.</span>');
      R.survol([{ nom: 'demand price', f: PD, col: C.s2 }, { nom: 'marginal revenue', f: RM, col: C.s2 }, { nom: 'marginal cost', f: CM, col: C.s3 }], { fx: function (x) { return htmlMath('$q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- règle de Hotelling et paradoxe vert (5.4.1.2) ---------- */
  G.hotelling = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'extraction';
    cad.choix('Show', [['extraction', 'Extraction over time'], ['price', 'Price paid by buyers']], mode, function (x) { G.hotelling(zone, Object.assign({}, p, { mode: x })); });
    var v = cad.curseurs([
      { k: 'r', lab: 'Interest rate $r', min: 0.01, max: 0.08, step: 0.005, val: 0.03, f: function (x) { return fr(100 * x, 1) + '%'; } },
      { k: 'S', lab: 'Initial stock $S_{0}', min: 600, max: 3000, step: 50, val: 1500, f: function (x) { return fr(x, 0); } },
      { k: 't0', lab: 'Initial carbon tax', min: 0, max: 30, step: 1, val: 5, f: function (x) { return fr(x, 0); } },
      { k: 'th', lab: 'Annual growth of the tax $θ', min: 0, max: 0.15, step: 0.005, val: 0.08, f: function (x) { return fr(100 * x, 1) + '%'; } }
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
      if (!sans || !avec) { cad.cotes('<span>Initial tax too high: no extraction is profitable.</span>'); return; }
      var TM = Math.min(220, Math.max(sans.T, avec.T) * 1.08), H = 10;
      var R;
      if (mode === 'extraction') {
        R = Repere(cad.hote, { x0: 0, x1: TM, y0: 0, y1: 100, H: p.H || 400, lx: 'years $t', ly: 'annual extraction $q', aria: 'Extraction paths of an exhaustible resource with and without a rising carbon tax' });
        R.aire(function (t) { return t <= H ? avec.q(t) : 0; }, function () { return 0; }, 0, Math.min(H, avec.T), C.s1, 0.16);
        R.courbe(sans.q, 0, TM, { stroke: C.s2, 'stroke-width': 2.6 }, 400);
        R.courbe(avec.q, 0, TM, { stroke: C.s1, 'stroke-width': 2.6 }, 400);
        R.segment(H, 0, H, 100, { stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 4' }, 'annot');
        R.etiquette(H, 96, '10 years', { dx: 5, taille: 12, col: C.gris });
        R.survol([{ nom: 'without tax', f: sans.q, col: C.s2 }, { nom: 'with rising tax', f: avec.q, col: C.s1 }], { fx: function (x) { return 'year ' + fr(x, 0); } });
      } else {
        R = Repere(cad.hote, { x0: 0, x1: TM, y0: 0, y1: 105, H: p.H || 400, lx: 'years $t', ly: 'price paid $p', aria: 'Price paths of an exhaustible resource with and without a rising carbon tax' });
        R.segment(0, c, TM, c, { stroke: C.s3, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }, 'annot');
        R.etiquette(TM * 0.98, c, 'extraction cost', { anchor: 'end', dy: -6, taille: 12, col: C.s3 });
        R.segment(0, a, TM, a, { stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 4' }, 'annot');
        R.etiquette(TM * 0.02, a, 'price above which demand falls to zero', { dy: -6, taille: 12, col: C.gris });
        R.courbe(function (t) { return t <= sans.T ? sans.p(t) : null; }, 0, sans.T, { stroke: C.s2, 'stroke-width': 2.6 }, 300);
        R.courbe(function (t) { return t <= avec.T ? avec.p(t) : null; }, 0, avec.T, { stroke: C.s1, 'stroke-width': 2.6 }, 300);
        R.survol([{ nom: 'without tax', f: sans.p, col: C.s2 }, { nom: 'with rising tax', f: avec.p, col: C.s1 }], { fx: function (x) { return 'year ' + fr(x, 0); } });
      }
      cad.legende([{ nom: 'without tax', col: C.s2 }, { nom: 'with rising tax', col: C.s1 }]);
      var d0 = sans.avant(H), d1 = avec.avant(H);
      var tx = '<span><em>Without tax</em> exhaustion in <b>' + fr(sans.T, 0) + ' years</b>, ' + fr(100 * d0 / v.S, 0) + '% of the stock extracted in ten years; initial rent ' + fr(sans.l, 1) + '</span>'
        + '<span><em>With tax</em> exhaustion in <b>' + fr(avec.T, 0) + ' years</b>, <b>' + fr(100 * d1 / v.S, 0) + '%</b> of the stock extracted in ten years</span>';
      var reg;
      if (v.t0 === 0) reg = 'Without the tax, the rent grows at the interest rate and extraction falls until exhaustion, reached when the price hits the maximum price. Add a tax to compare.';
      else if (v.th > v.r + 1e-9) reg = 'The tax grows faster than the interest rate: it weighs more heavily on the future rent than on the present rent, and owners bring their extraction forward (' + fr(100 * (d1 - d0) / v.S, 0) + ' points of stock more during the first ten years). This is Sinn’s green paradox: the announced climate policy accelerates emissions in the short run.';
      else reg = 'The tax grows more slowly than the interest rate: it weighs relatively more heavily on the present rent, and extraction is delayed. For the tax not to create a green paradox, its rate must not grow faster than the interest rate.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Inverse demand ' + htmlMath('100 − $q$') + ', extraction cost 10, the tax is added to the unit cost.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- immigration et marché du travail (5.4.2.1) ---------- */
  G.immigration = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'court';
    cad.choix('Time horizon', [['court', 'Short run: capital given'], ['long', 'Long run: capital adjusts']], mode, function (x) { G.immigration(zone, Object.assign({}, p, { mode: x })); });
    var v = cad.curseurs([
      { k: 'm', lab: 'Immigrants per 100 natives $M/L', min: 0, max: 30, step: 1, val: 12, f: function (x) { return fr(x, 0); } },
      { k: 'e', lab: 'Elasticity of the wage to employment $|e|', min: 0.1, max: 1, step: 0.05, val: 0.3, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var L = 100, M = v.m, e = v.e, w0 = 1;
      var D = function (x) { return w0 - e * w0 * (x - L) / L; };
      var Dl = function (x) { return w0 - e * w0 * (x - L - M) / L; };
      var w1 = mode === 'court' ? D(L + M) : w0, dw = w0 - w1;
      var R = Repere(cad.hote, { x0: 0, x1: 150, y0: 0.7, y1: 1.2, H: p.H || 400, lx: 'employment', ly: 'real wage', aria: 'Labour market: labour demand, supply of natives and immigrants, transfer and immigration surplus', fy: function (y) { return fr(y, 2); } });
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
      cad.legende([{ nom: 'labour demand (marginal productivity)', col: C.s3 }].concat(mode === 'long' && M > 0 ? [{ nom: 'demand after capital adjustment', col: C.s3, tirets: true }] : [])
        .concat([{ nom: 'supply of natives', col: C.s2 }, { nom: 'total supply', col: C.s1 }])
        .concat(mode === 'court' ? [{ nom: 'transfer from native workers to capital', col: C.s2 }, { nom: 'natives’ surplus', col: C.s1 }, { nom: 'immigrants’ wages', col: C.pale }] : []));
      var Y = L * w0 / 0.7; // part du travail de 70 %
      var transfert = L * dw, surplus = 0.5 * M * dw;
      var tx = mode === 'court'
        ? '<span><em>Wage</em> ' + fr(w0, 2) + ' → <b>' + fr(w1, 3) + '</b> (' + fr(-100 * dw / w0, 1) + '%)</span><span><em>Transfer from labour to capital</em> <b>' + fr(100 * transfert / Y, 2) + '%</b> of income; <em>natives’ surplus</em> <b>' + fr(100 * surplus / Y, 2) + '%</b> of income</span>'
        : '<span><em>Wage</em> unchanged in the long run; output up by ' + fr(100 * M / L, 0) + '% with capital increased in the same proportion</span>';
      var reg = mode === 'court'
        ? 'With capital given, the wage falls by |e| × M/L. Native workers lose the blue rectangle, entirely gained by capital owners; natives as a whole gain the red triangle, equal to ½ |e| s m² of income: a redistributive effect much larger than the net gain. Income is calculated with a labour share of 70%.'
        : 'If investment adjusts to the world interest rate, labour demand shifts with the arrival of immigrants and the wage returns to its initial level: neither transfer nor surplus in the long run, in this model with a single type of labour.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'demand wage', f: mode === 'long' ? Dl : D, col: C.s3, fv: function (x) { return fr(x, 3); } }], { fx: function (x) { return 'employment ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- dynamique de la dette publique (5.4.4.3) ---------- */
  G.dette = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'd0', lab: 'Initial debt (% of GDP)', min: 40, max: 160, step: 1, val: 116, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'r', lab: 'Apparent interest rate $r', min: 0, max: 6, step: 0.1, val: 2.5, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'g', lab: 'Nominal growth $g', min: 0, max: 6, step: 0.1, val: 3.5, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 's', lab: 'Primary balance (% of GDP) $s', min: -5, max: 3, step: 0.1, val: -1.5, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 1) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var N = 40, r = v.r / 100, g = v.g / 100, s = v.s / 100, q = (1 + r) / (1 + g);
      var traj = [v.d0 / 100];
      for (var t = 1; t <= N; t++) traj.push(q * traj[t - 1] - s);
      var D = function (x) { var i = Math.max(0, Math.min(N, Math.round(x))); return 100 * traj[i]; };
      var ymax = Math.max(180, (Math.ceil(Math.max.apply(null, traj.map(function (y) { return 100 * y; })) / 20) * 20 + 20));
      var ymin = Math.min(0, Math.floor(Math.min.apply(null, traj.map(function (y) { return 100 * y; })) / 20) * 20);
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: ymin, y1: ymax, H: p.H || 380, lx: 'years', ly: 'public debt, % of GDP', aria: 'Path of the public debt ratio according to the interest rate, growth and the primary balance', fy: function (y) { return fr(y, 0); } });
      var sstar = (r - g) / (1 + g) * v.d0;
      var fixe = Math.abs(r - g) > 1e-9 ? 100 * (1 + g) * s / (r - g) : null;
      if (fixe !== null && fixe > ymin && fixe < ymax) { R.segment(0, fixe, N, fixe, { stroke: C.s3, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }, 'annot'); R.etiquette(N, fixe, 'fixed point ' + fr(fixe, 0) + '%', { anchor: 'end', dy: -6, taille: 12, col: C.s3 }); }
      R.segment(0, v.d0, N, v.d0, { stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 4' }, 'annot');
      var pts = traj.map(function (y, i) { return [i, 100 * y]; });
      R.chemin(pts, { stroke: C.s1, 'stroke-width': 2.6, fill: 'none' });
      R.point(0, v.d0, C.encre, 4.5, true);
      R.point(N, 100 * traj[N], C.s1, 5.5);
      cad.legende([{ nom: 'simulated debt ratio', col: C.s1 }, { nom: 'fixed point (constant balance)', col: C.s3, tirets: true }, { nom: 'initial level', col: C.gris, tirets: true }]);
      var reg;
      if (Math.abs(r - g) < 1e-9) reg = 'Equal interest and growth rates: each year the ratio changes by exactly the opposite of the primary balance.';
      else if (r < g) reg = 'The interest rate is lower than growth: whatever the initial level, the ratio converges to the fixed point ' + fr(fixe, 0) + '% — positive as long as the primary balance is in deficit. A lasting primary deficit does not cause the debt to explode, but sets the level towards which it tends' + (g - r < 0.005 ? '; with such a small gap between interest and growth, convergence is very slow and the fixed point very high.' : '.');
      else reg = 'The interest rate exceeds growth (“snowball” effect): the ratio moves away from the fixed point' + (fixe !== null ? ' (' + fr(fixe, 0) + '%)' : '') + ' at a geometric pace. Only a primary balance at least equal to the stabilising balance halts the rise.';
      cad.cotes('<span><em>Debt-stabilising primary balance</em> at the initial level <b>' + (sstar > 0 ? '+' : '') + fr(sstar, 2) + ' points of GDP</b>; <em>debt</em> in 10 years <b>' + fr(100 * traj[10], 0) + '%</b>, in 40 years <b>' + fr(100 * traj[N], 0) + '%</b></span><span class="gc-regime">' + reg + ' Formula: ' + htmlMath('$d_{t+1}$ = (1 + $r$)/(1 + $g$) × $d_{t}$ − $s$') + '.</span>');
      R.survol([{ nom: 'debt, % of GDP', f: D, col: C.s1, fv: function (x) { return fr(x, 1) + '%'; } }], { pas: 1, fx: function (x) { return 'year ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- offre et demande agrégées, AS/AD (5.3.2.3) ---------- */
  G.asad = function (zone, p) {
    var cad = Cadre(zone), sc = p.sc || 'demand';
    cad.choix('Scenario', [['demand', 'Fiscal stimulus'], ['monnaie', 'Monetary expansion'], ['supply', 'Negative supply shock'], ['accommodates', 'Supply shock accommodated by demand']], sc, function (x) { G.asad(zone, Object.assign({}, p, { sc: x })); });
    var dep = { demand: [4, 0, 25], monnaie: [0, 10, 25], supply: [0, 0, 32], accommodates: [1.5, 0, 32] }[sc];
    var v = cad.curseurs([
      { k: 'g', lab: 'Public expenditure, change $dG', min: -5, max: 5, step: 0.5, val: dep[0], f: function (x) { return signe(x, 1); } },
      { k: 'm', lab: 'Money supply, change $dM/M', min: -10, max: 10, step: 1, val: dep[1], f: function (x) { return signe(x, 0) + '%'; } },
      { k: 'mu', lab: 'Firms’ mark-up $μ', min: 18, max: 35, step: 1, val: dep[2], f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'al', lab: 'Response of wages to unemployment $|F_{u}|', min: 1.5, max: 10, step: 0.5, val: 2.5, f: function (x) { return fr(x, 1); } },
      { k: 't', lab: 'Successive revisions of expectations $P^{e}', min: 0, max: 10, step: 1, val: 0, f: function (x) { return x === 0 ? 'none (short run)' : fr(x, 0); } }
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
      var R = Repere(cad.hote, { x0: 80, x1: 102, y0: bas, y1: haut, H: p.H || 420, lx: 'output $Y$ (100 = whole labour force employed)', ly: 'general price level $P$ (start = 100)', aria: 'AS/AD model: aggregate supply, aggregate demand and natural output, before and after a shock' });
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
      cad.legende([{ nom: 'aggregate supply AS', col: C.s3 }, { nom: 'aggregate demand AD', col: C.s2 }, { nom: 'natural output $Y_{n}', col: C.axe, tirets: true }].concat(choc || v.t > 0 ? [{ nom: 'initial curves', col: C.pale, tirets: true }] : []));
      var dY = fin[0] - Y0, dP = 100 * (fin[1] - 1), t = '<span><em>Output</em> 92 → <b>' + fr(fin[0], 1) + '</b> (' + signe(dY, 1) + ')</span><span><em>Prices</em> 100 → <b>' + fr(100 * fin[1], 1) + '</b> (' + signe(dP, 1) + '%)</span>'
        + '<span><em>Unemployment</em> 8% → <b>' + fr(100 - fin[0], 1) + '%</b>; <em>equilibrium unemployment</em> ' + htmlMath('$u_{n}') + ' = ' + fr(100 - Yn, 1) + '%</span>';
      if (g !== 0 && m === 0 && Math.abs(mu - 0.25) < 1e-9 && v.t === 0) t += '<span><em>Multiplier</em> ' + htmlMath('$dY/dG') + ' = <b>' + fr(dY / g, 2) + '</b>, against ' + fr(KIS, 2) + ' with fixed prices (IS/LM) and ' + fr(KEYN, 0) + ' without crowding out (1/' + htmlMath('$D') + ')</span>';
      var reg, dem = g !== 0 || m !== 0, off = Math.abs(mu - 0.25) > 1e-9, ecart = Math.abs(fin[0] - Yn) < 0.15;
      if (!choc) reg = 'Without a shock, the economy is at its natural output: actual prices are the expected prices and expectations have no reason to change.';
      else if (v.t === 0) {
        if (dem && !off) reg = 'Demand shock: AD shifts, and output and prices change in the same direction. Part of the shock is lost in price changes, all the more so the steeper AS is; increase the response of wages to unemployment to observe this.';
        else if (off && !dem) reg = (mu > 0.25 ? 'Negative supply shock: AS shifts upwards, prices rise and output falls. This is stagflation. ' : 'Favourable supply shock: AS shifts downwards, prices fall and output rises. ') + 'Natural output also shifts, since firms’ mark-up changes the real wage and equilibrium unemployment.';
        else reg = 'Supply shock and demand policy combined: ' + (fin[0] > Y0 + 0.4 ? 'demand support takes output above its starting level, but adds to the rise in prices.' : (fin[0] > Y0 - 0.4 ? 'demand support keeps output at its starting level, at the cost of a larger rise in prices.' : 'output remains below its starting level.')) + ' A single instrument cannot achieve both objectives.';
        reg += ' Then have expectations revised.';
      } else if (ecart) reg = 'Expectations have caught up with prices: output has returned to its natural level ' + htmlMath('$Y_{n}') + ' = ' + fr(Yn, 1) + '. ' + (dem && !off ? 'The demand shock no longer has any effect on activity, only on prices: the medium-run supply curve is vertical.' : (off && !dem ? 'The loss of output due to the supply shock is lasting, because natural output itself has changed.' : 'Demand support has merely raised prices: output settles at its new natural level.'));
      else reg = 'Actual prices still differ from expected prices: wages are renegotiated, AS shifts and output moves closer to its natural level ' + htmlMath('$Y_{n}') + ' = ' + fr(Yn, 1) + '. The small circles mark successive equilibria.';
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Illustrative values, unrelated to any real economy.</span>');
      R.survol([{ nom: 'AD', f: pc(ad), col: C.s2, fv: function (x) { return fr(x, 1); } }, { nom: 'AS', f: pc(as), col: C.s3, fv: function (x) { return fr(x, 1); } }], { fx: function (x) { return htmlMath('$Y') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- croissance et inflation en France : lire les chocs dans les données (5.3.2.3) ---------- */
  G.chocs = function (zone, p) {
    var cad = Cadre(zone), an0 = p.debut, pib = p.pib, inf = p.inflation, N = pib.length;
    var EP = [
      ['tout', '1970-2025, overview', null],
      ['p1', '1973-1975: first oil shock', [1973, 1975], 'The price of oil quadrupled between October 1973 and January 1974.'],
      ['p2', '1979-1981: second oil shock', [1979, 1981], 'The price of oil rises again after the Iranian revolution.'],
      ['d1', '1991-1993: European recession', [1991, 1993], 'European interest rates are high after German reunification.'],
      ['f1', '2007-2009: financial crisis', [2007, 2009], 'Rising commodity prices had taken inflation to 2.8% in 2008, before demand collapsed.'],
      ['c1', '2019-2020: health crisis', [2019, 2020], 'Administrative closures constrained supply and demand at once: the fall in inflation indicates only that the effect on demand prevailed in the price index.'],
      ['e1', '2021-2023: energy shock', [2021, 2023], 'Growth in 2021 is a rebound after the 2020 recession: part of the slowdown is mechanical.']
    ];
    var ep = p.ep || 'e1';
    cad.choix('Episode', EP.map(function (e) { return [e[0], e[1]]; }), ep, function (x) { G.chocs(zone, Object.assign({}, p, { ep: x })); });
    var e = EP.filter(function (x) { return x[0] === ep; })[0], per = e[2];
    var val = function (s) { return function (x) { var i = Math.round(x) - an0; return i >= 0 && i < N ? s[i] : null; }; };
    function dessiner() {
      cad.vider();
      var a = per ? Math.max(an0, per[0] - 5) : an0, b = per ? Math.min(an0 + N - 1, per[1] + 5) : an0 + N - 1;
      var sg = function (y) { return signe(y, 1) + '%'; };
      var R = Repere(cad.hote, { x0: a, x1: b, y0: -8, y1: 14, H: p.H || 380, lx: 'years', ly: '% per year', aria: 'Growth of GDP in volume and inflation in France from 1970 to 2025', fx: function (x) { return String(Math.round(x)); }, fy: function (y) { return fr(y, 0); }, yt: [-8, -4, 0, 4, 8, 12] });
      if (per) R.aire(function () { return 14; }, function () { return -8; }, per[0], per[1], C.s3, 0.12);
      var pts = function (s) { return s.map(function (y, i) { return [an0 + i, y]; }).filter(function (q) { return q[0] >= a && q[0] <= b; }); };
      R.chemin(pts(inf), { stroke: C.s1, 'stroke-width': 2.4 });
      R.chemin(pts(pib), { stroke: C.s2, 'stroke-width': 2.4 });
      var com;
      if (per) {
        [[pib, C.s2], [inf, C.s1]].forEach(function (s) { per.forEach(function (x) { R.point(x, val(s[0])(x), s[1], 5); }); });
        var g0 = val(pib)(per[0]), g1 = val(pib)(per[1]), i0 = val(inf)(per[0]), i1 = val(inf)(per[1]), offre = (g1 - g0) * (i1 - i0) < 0;
        com = '<span><em>GDP growth</em> ' + fr(g0, 1) + '% in ' + per[0] + ' → <b>' + fr(g1, 1) + '%</b> in ' + per[1] + '</span><span><em>Inflation</em> ' + fr(i0, 1) + '% → <b>' + fr(i1, 1) + '%</b></span>'
          + '<span class="gc-regime">' + (offre ? 'Growth and inflation change in opposite directions: this is the signature of a supply shock, with AS shifting upwards.' : 'Growth and inflation fall together: this is the signature of a demand shock, with AD shifting to the left.') + ' ' + e[3] + '</span>';
      } else {
        com = '<span class="gc-regime">When the two curves move apart in opposite directions, the AS/AD model points to a supply shock; when they move together, to a demand shock. Choose an episode to apply this criterion, which guides the diagnosis without being enough to establish it.</span>';
      }
      cad.legende([{ nom: 'growth of GDP in volume', col: C.s2 }, { nom: 'inflation (consumer prices, annual average)', col: C.s1 }]);
      cad.cotes(com);
      R.survol([{ nom: 'GDP growth', f: val(pib), col: C.s2, fv: sg }, { nom: 'inflation', f: val(inf), col: C.s1, fv: sg }], { pas: 1, fx: function (x) { return String(Math.round(x)); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- modèle d'appariement et courbe de Beveridge (5.3.3.2) ---------- */
  G.beveridge = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'p', lab: 'Productivity of a job $p$ (economic conditions)', min: 85, max: 115, step: 1, val: 94, f: function (x) { return fr(x, 0); } },
      { k: 's', lab: 'Monthly job destruction rate $s', min: 1, max: 4, step: 0.1, val: 2, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'm', lab: 'Matching efficiency $m_{0}$ (start = 100)', min: 60, max: 140, step: 5, val: 100, f: function (x) { return fr(x, 0); } },
      { k: 'z', lab: 'Out-of-work income $z$ (benefits, leisure)', min: 50, max: 80, step: 1, val: 70, f: function (x) { return fr(x, 0); } },
      { k: 'ga', lab: 'Workers’ bargaining power $γ', min: 0.3, max: 0.7, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: p.H || 410, lx: 'unemployment rate $u$, in %', ly: 'vacancies $v$, in % of the labour force', aria: 'Beveridge curve and job creation line of the matching model' });
      if (courbe) R.courbe(bev(S0, M0), 0.5, XM, { stroke: C.s2, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 });
      if (Math.abs(th - T0) > 1e-3) R.courbe(function (x) { return T0 * x; }, 0, XM, { stroke: C.s3, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 }, 2);
      R.courbe(bev(s, m0), 0.5, XM, { stroke: C.s2, 'stroke-width': 2.8 }, 400);
      R.courbe(function (x) { return th * x; }, 0, XM, { stroke: C.s3, 'stroke-width': 2.8 }, 2);
      var xb = XM * 0.96; R.etiquette(xb, bev(s, m0)(xb), 'Beveridge curve', { anchor: 'end', dy: 17, taille: 12, col: C.s2 });
      var xr = Math.min(XM * 0.62, 0.8 * YM / Math.max(th, 0.001)); if (!R.etroit) R.etiquette(xr, th * xr, 'job creation: $v$ = $θu', { dx: 6, dy: 24, taille: 12, col: C.s3 });
      if (chg) { R.point(100 * U0, 100 * U0 * T0, C.gris, 5); R.etiquette(100 * U0, 100 * U0 * T0, 'France, early 2026', { dx: 8, dy: -8, taille: 12, col: C.gris }); }
      R.guide(100 * u, 100 * vac, null, null, C.pale); R.point(100 * u, 100 * vac, C.s1, 6.5);
      cad.legende([{ nom: 'Beveridge curve (equal inflows and outflows)', col: C.s2 }, { nom: 'job creation (zero profit from vacancies)', col: C.s3 }].concat(chg ? [{ nom: 'starting situation', col: C.pale, tirets: true }] : []));
      var t = '<span><em>Tightness</em> ' + htmlMath('$θ$ = $v$/$u') + ': ' + fr(T0, 2) + ' → <b>' + fr(th, 2) + '</b></span><span><em>Equilibrium unemployment</em> 8.1% → <b>' + fr(100 * u, 1) + '%</b></span><span><em>Average duration of unemployment</em> ' + htmlMath('1/$f$($θ$)') + ': <b>' + fr(1 / f, 1) + ' months</b></span>';
      var reg;
      if (!chg) reg = 'Starting point calibrated on France in the first quarter of 2026: 8.1% unemployment and about 17 vacancies per 100 unemployed.';
      else if (!courbe) reg = th < T0 ? 'The Beveridge curve has not moved: firms open fewer jobs, tightness falls and unemployment rises along the curve. ' + (v.p < 100 ? 'This is the movement of a recession.' : 'Higher out-of-work income or bargaining power raises wages and discourages the opening of jobs.')
        : 'The Beveridge curve has not moved: firms open more jobs, tightness rises and unemployment falls along the curve, as in a recovery.';
      else reg = (s / m0 > S0 / M0 ? 'The Beveridge curve has shifted outwards: for the same number of vacancies, unemployment is higher. ' : 'The Beveridge curve has shifted inwards: for the same number of vacancies, unemployment is lower. ') + 'Such a shift signals a structural change: more or less frequent job destruction, more or less efficient matching.';
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Assumptions: ' + htmlMath('$η') + ' = 0.5, destruction rate of 2% per month at the start, initial productivity 100.</span>');
      R.survol([{ nom: 'vacancies, Beveridge curve', f: bev(s, m0), col: C.s2, fv: function (x) { return fr(x, 2) + '%'; } }, { nom: 'job creation', f: function (x) { return th * x; }, col: C.s3, fv: function (x) { return fr(x, 2) + '%'; } }], { fx: function (x) { return 'unemployment ' + fr(x, 1) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- oscillateur de Samuelson (5.2.2.2) ---------- */
  G.oscillateur = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'traj';
    cad.choix('Show', [['traj', 'Income path'], ['plan', 'The four regimes according to c and v']], mode, function (x) { G.oscillateur(zone, Object.assign({}, p, { mode: x, c: v.c, v: v.v })); });
    var v = cad.curseurs([
      { k: 'c', lab: 'Propensity to consume $c', min: 0.1, max: 0.95, step: 0.05, val: p.c || 0.6, f: function (x) { return fr(x, 2); } },
      { k: 'v', lab: 'Acceleration coefficient $v', min: 0.05, max: 1.6, step: 0.05, val: p.v || 0.8, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var c = v.c, a = v.v, osc = (c + a) * (c + a) < 4 * a - 1e-12, stable = a < 1 - 1e-9, limite = Math.abs(a - 1) < 1e-9, R, k;
      if (mode === 'traj') {
        var N = 40, Y = [100, 110];
        for (k = 2; k <= N; k++) Y.push(c * Y[k - 1] + a * (Y[k - 1] - Y[k - 2]) + 100 * (1 - c));
        var ec = Math.max.apply(null, Y.map(function (y) { return Math.abs(y - 100); })), E = Math.min(60, Math.max(12, Math.ceil(ec / 4) * 4 + 2));
        R = Repere(cad.hote, { x0: 0, x1: N, y0: 100 - E, y1: 100 + E, H: p.H || 380, lx: 'periods', ly: 'income $Y_{t}$ (stationary income = 100)', aria: 'Path of income in the Samuelson oscillator after a shock' });
        R.segment(0, 100, N, 100, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
        R.chemin(Y.map(function (y, i) { return [i, y]; }), { stroke: C.s1, 'stroke-width': 2.4 });
        Y.forEach(function (y, i) { if (Math.abs(y - 100) <= E) R.point(i, y, C.s1, 3); });
        R.etiquette(N, 100, '$Y^{*}', { anchor: 'end', dy: -7, taille: 13, col: C.gris });
        cad.legende([]);
        R.survol([{ nom: 'income', f: function (x) { return Y[Math.max(0, Math.min(N, Math.round(x)))]; }, col: C.s1, fv: function (x) { return fr(x, 1); } }], { pas: 1, fx: function (x) { return 'period ' + fr(x, 0); } });
      } else {
        R = Repere(cad.hote, { x0: 0, x1: 1.6, y0: 0, y1: 1, H: p.H || 380, lx: 'acceleration coefficient $v', ly: 'propensity to consume $c', aria: 'Regimes of the Samuelson oscillator according to the propensity to consume and the acceleration coefficient' });
        var fr0 = function (x) { return Math.max(0, Math.min(1, 2 * Math.sqrt(x) - x)); };
        R.aire(fr0, function () { return 0; }, 0, 1, C.s2, 0.14); R.aire(function () { return 1; }, fr0, 0, 1, C.s3, 0.12);
        R.aire(fr0, function () { return 0; }, 1, 1.6, C.s1, 0.16); R.aire(function () { return 1; }, fr0, 1, 1.6, C.pale, 0.22);
        R.courbe(fr0, 0, 1.6, { stroke: C.axe, 'stroke-width': 1.8 }, 300); R.segment(1, 0, 1, 1, { stroke: C.axe, 'stroke-width': 1.8 });
        R.etiquette(0.55, 0.3, 'damped oscillations', { anchor: 'middle', taille: 12, col: C.encre }); R.etiquette(0.04, 0.9, 'return without oscillation', { taille: 12, col: C.encre });
        R.etiquette(1.3, 0.3, 'explosive oscillations', { anchor: 'middle', taille: 12, col: C.encre }); R.etiquette(1.58, 0.985, 'divergence', { anchor: 'end', dy: 12, taille: 12, col: C.encre });
        R.point(a, c, C.s1, 7); cad.legende([]);
      }
      var t = '<span><em>Oscillation criterion</em> ' + htmlMath('($c$ + $v$)^{2}') + ' = <b>' + fr((c + a) * (c + a), 2) + '</b> ' + (osc ? '&lt;' : '≥') + ' ' + htmlMath('4$v') + ' = ' + fr(4 * a, 2) + '</span>';
      if (osc) { var w = Math.acos((c + a) / (2 * Math.sqrt(a))); t += '<span><em>Period</em> <b>' + fr(2 * Math.PI / w, 1) + '</b>; <em>amplitude</em> multiplied by ' + htmlMath('√$v') + ' = <b>' + fr(Math.sqrt(a), 2) + '</b> each period</span>'; }
      var reg = limite ? 'Borderline case ' + htmlMath('$v') + ' = 1: the oscillations repeat without dying down or growing. The slightest change in the parameter makes this sustained cycle disappear, so it cannot by itself explain the permanence of fluctuations.'
        : (osc ? (stable ? 'Damped oscillations: the multiplier and the accelerator transform a single shock into a cycle, but this cycle dies out. Repeated shocks are needed to sustain it.' : 'Explosive oscillations: investment reacts so strongly to the change in demand that each cycle is larger than the previous one. A capacity ceiling and a demand floor would be needed to contain them.')
          : (stable ? 'Return without oscillation: the accelerator is too weak for income to overshoot its equilibrium position.' : 'Divergence without oscillation: income moves away from equilibrium without turning round.'));
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Income, at its equilibrium of 100, is raised to 110 in period 1.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- équilibre d'un régime de retraite par répartition (5.4.2.2) ---------- */
  G.repartition = function (zone, p) {
    var cad = Cadre(zone), an = p.an || '2070';
    cad.choix('Starting point', [['2025', 'France in 2025'], ['2070', 'France in 2070, COR projection']], an, function (x) { G.repartition(zone, Object.assign({}, p, { an: x })); });
    var D = { '2025': [30.6, 17.4, 54.6], '2070': [28.9, 22.1, 45.3] }, d = D[an], r0 = d[0] / d[1];
    var v = cad.curseurs([
      { k: 'n', lab: 'Contributors, in millions $N_{a}', min: 24, max: 36, step: 0.1, val: d[0], f: function (x) { return fr(x, 1); } },
      { k: 'e', lab: 'Retirees, in millions $N_{r}', min: 12, max: 26, step: 0.1, val: d[1], f: function (x) { return fr(x, 1); } },
      { k: 'q', lab: 'Average pension as % of average earned income $P/w', min: 30, max: 70, step: 0.1, val: d[2], f: function (x) { return fr(x, 1) + '%'; } }
    ], dessiner);
    var t25 = 54.6 * 17.4 / 30.6;
    function dessiner() {
      cad.vider();
      var r = v.n / v.e, tau = v.q / r, f = function (x) { return v.q / x; };
      var R = Repere(cad.hote, { x0: 1, x1: 3, y0: 0, y1: 70, H: p.H || 390, lx: 'contributors per retiree $N_{a}$/$N_{r}', ly: 'equilibrium contribution rate $τ$, in %', aria: 'Equilibrium contribution rate of a pay-as-you-go scheme according to the number of contributors per retiree' });
      if (Math.abs(v.q - 54.6) > 0.05) R.courbe(function (x) { return 54.6 / x; }, 1, 3, { stroke: C.s2, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.65 });
      R.courbe(f, 1, 3, { stroke: C.s2, 'stroke-width': 2.8 });
      R.segment(1, t25, 3, t25, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot');
      R.etiquette(2.98, t25, '2025 equilibrium rate: ' + fr(t25, 1) + '%', { anchor: 'end', dy: -6, taille: 12, col: C.gris });
      R.point(30.6 / 17.4, t25, C.gris, 5); R.etiquette(30.6 / 17.4, t25, '2025', { dy: 18, anchor: 'middle', taille: 12, col: C.gris });
      if (r >= 1 && r <= 3 && tau < 70) { R.guide(r, tau, null, null, C.pale); R.point(r, tau, C.s1, 6.5); }
      cad.legende([{ nom: 'contribution rate that balances the scheme', col: C.s2 }].concat(Math.abs(v.q - 54.6) > 0.05 ? [{ nom: 'same curve with the 2025 relative pension', col: C.s2, tirets: true }] : []));
      var cst = 54.6 / r, transfert = (t25 * v.n * 1 - v.q * v.e) / (-(t25 + v.q));   // retraités à transformer en cotisants pour revenir au taux de 2025
      var t = '<span><em>Contributors per retiree</em> <b>' + fr(r, 2) + '</b></span><span><em>Equilibrium rate</em> ' + htmlMath('$τ$ = ($P$/$w$) × ($N_{r}$/$N_{a}$)') + ' = <b>' + fr(tau, 1) + '%</b>, against ' + fr(t25, 1) + '% in 2025</span>';
      var reg;
      if (Math.abs(tau - t25) < 0.3) reg = 'The scheme is balanced at the same rate as in 2025.';
      else if (tau > t25) reg = 'To keep to the 2025 rate, the relative pension would have to be reduced to ' + fr(t25 * r, 1) + '%, or retirements postponed so that ' + fr(transfert, 1) + ' million' + '' + ' retirees become contributors.' + (v.q < 54.5 ? ' The fall in the relative pension already accounts for part of the adjustment: at the 2025 level, the equilibrium rate would reach ' + fr(cst, 1) + '%.' : '');
      else reg = 'The equilibrium rate is lower than in 2025: the scheme has some room, which can finance higher pensions, earlier retirement or lower contributions.';
      cad.cotes(t + '<span class="gc-regime">' + reg + ' The calculation assumes a scheme financed by contributions alone; the French system also receives taxes and transfers.</span>');
      R.survol([{ nom: 'equilibrium rate', f: f, col: C.s2, fv: function (x) { return fr(x, 1) + '%'; } }], { fx: function (x) { return fr(x, 2) + ' contributor' + (x !== 1 ? 's' : '') + ' per retiree'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- barème de l'impôt sur le revenu : taux moyen et taux marginal (5.3.1.2) ---------- */
  G.bareme = function (zone, p) {
    var cad = Cadre(zone), S = p.seuils, T = p.taux;
    var eu = function (x) { return eurAvant(fr(x, 0)) + ''; };
    var v = cad.curseurs([
      { k: 'r', lab: 'Taxable income per share $R', min: 0, max: 200000, step: 500, val: 40000, f: eu },
      { k: 'd', lab: 'Increase in income $ΔR', min: 0, max: 50000, step: 500, val: 0, f: eu }
    ], dessiner);
    function imp(x) { var s = 0, k; for (k = 0; k < S.length; k++) { var h = k + 1 < S.length ? S[k + 1] : Infinity; if (x > S[k]) s += T[k] / 100 * (Math.min(x, h) - S[k]); } return s; }
    function marg(x) { var k = S.length - 1; while (k > 0 && x <= S[k]) k--; return T[k]; }
    function moy(x) { return x > 0 ? 100 * imp(x) / x : 0; }
    function dessiner() {
      cad.vider();
      var r = v.r, r1 = r + v.d, XM = 250000;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: 50, H: p.H || 390, lx: 'taxable income per share, in thousands of euros', ly: 'rate, in %', aria: 'Marginal and average income tax rates according to taxable income', fx: function (x) { return fr(x / 1000, 0); }, fy: function (y) { return fr(y, 0); } });
      if (r > 0) R.aire(marg, function () { return 0; }, 0, r, C.s2, 0.12);
      if (v.d > 0) R.aire(marg, function () { return 0; }, r, r1, C.s3, 0.3);
      var pts = []; S.forEach(function (s, k) { pts.push([s, T[k]], [k + 1 < S.length ? S[k + 1] : XM, T[k]]); });
      R.chemin(pts, { stroke: C.s2, 'stroke-width': 2.6 });
      R.courbe(moy, 1, XM, { stroke: C.s1, 'stroke-width': 2.6 }, 500);
      R.guide(r1, moy(r1), null, null, C.pale); R.point(r1, moy(r1), C.s1, 6); R.point(r1, marg(r1), C.s2, 6);
      cad.legende([{ nom: 'marginal rate (last euro)', col: C.s2 }, { nom: 'average rate (tax over income)', col: C.s1 }]);
      var I0 = imp(r), I1 = imp(r1);
      var t = '<span><em>Tax</em> <b>' + eu(I1) + '</b></span><span><em>Average rate</em> <b>' + fr(moy(r1), 1) + '%</b>; <em>marginal rate</em> <b>' + fr(marg(r1), 0) + '%</b></span><span><em>After-tax income</em> <b>' + eu(r1 - I1) + '</b></span>';
      var reg;
      if (v.d > 0) reg = 'Of the additional ' + eu(v.d) + ', tax takes ' + eu(I1 - I0) + ' and leaves ' + eu(v.d - I1 + I0) + '. ' + (marg(r1) > marg(r) && r > 0 ? 'The taxpayer moves into a higher bracket, but only the part of their income above the threshold is taxed at the new rate: earning more never lowers after-tax income.' : 'The taxpayer remains in the same bracket.');
      else reg = 'The tax is the blue area: each fraction of income is taxed at the rate of its bracket. The average rate therefore always remains below the marginal rate, towards which it tends as income rises. Add an increase in income to follow a change of bracket.';
      cad.cotes(t + '<span class="gc-regime">' + reg + ' Schedule applied in 2026 to 2025 income, before tax relief, reductions and contributions on high incomes.</span>');
      R.survol([{ nom: 'marginal rate', f: marg, col: C.s2, fv: function (x) { return fr(x, 0) + '%'; } }, { nom: 'average rate', f: moy, col: C.s1, fv: function (x) { return fr(x, 1) + '%'; } }], { pas: 500, fx: eu });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe de Laffer et coût marginal des fonds publics (5.3.1.2) ---------- */
  G.laffer = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Tax rate $t', min: 0, max: 98, step: 1, val: 45, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'e', lab: 'Elasticity of the tax base $e', min: 0.1, max: 3, step: 0.05, val: 0.25, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var e = v.e, t = v.t, rec = function (x) { return x * Math.pow(1 - x / 100, e); }, ts = 100 / (1 + e), mec = function (x) { return x; };
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 390, lx: 'tax rate $t$, in %', ly: 'revenue, in % of the base without tax', aria: 'Laffer curve: tax revenue according to the tax rate and the elasticity of the tax base' });
      R.courbe(mec, 0, 100, { stroke: C.pale, 'stroke-width': 1.7, 'stroke-dasharray': '6 5' }, 2);
      R.aire(mec, rec, 0, t, C.s3, 0.18);
      R.courbe(rec, 0, 100, { stroke: C.s1, 'stroke-width': 2.8 }, 400);
      R.segment(ts, 0, ts, rec(ts), { stroke: C.axe, 'stroke-width': 1.4, 'stroke-dasharray': '3 4' }, 'annot');
      R.point(ts, rec(ts), C.axe, 5, true); R.etiquette(ts, rec(ts), 'peak $t^{*}$ = ' + fr(ts, 0) + '%', { anchor: 'middle', dy: -11, taille: 12.5 });
      R.point(t, rec(t), C.s1, 6.5);
      cad.legende([{ nom: 'revenue', col: C.s1 }, { nom: 'revenue if the base did not react', col: C.pale, tirets: true }, { nom: 'revenue lost through the shrinking of the base', col: C.s3 }]);
      var x = t / 100, k = 1 - x * e / (1 - x);
      var tx = '<span><em>Revenue</em> <b>' + fr(rec(t), 1) + '</b> instead of ' + fr(t, 0) + ' with an unchanged base; <em>base</em> reduced by ' + fr(100 * (1 - Math.pow(1 - x, e)), 0) + '%</span>';
      if (k > 1e-9) tx += '<span><em>Marginal cost of public funds</em> <b>' + eurAvant(fr(1 / k, 2)) + '</b> per euro raised</span>';
      var reg = t < ts - 0.5 ? 'To the left of the peak, raising the rate still yields revenue, but each additional euro costs taxpayers more than it yields: public expenditure is justified only if its benefit exceeds this marginal cost.'
        : (t > ts + 0.5 ? 'To the right of the peak, the base shrinks so much that an increase in the rate reduces revenue: a cut in the rate would increase both revenue and taxpayers’ income.' : 'At the peak, an increase in the rate no longer yields anything, and the marginal cost of public funds tends to infinity.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Everything depends on elasticity: the more the base reacts, the further the peak shifts to the left, according to ' + htmlMath('$t^{*}$ = 1/(1 + $e$)') + '.</span>');
      R.survol([{ nom: 'revenue', f: rec, col: C.s1, fv: function (z) { return fr(z, 1); } }, { nom: 'with an unchanged base', f: mec, col: C.pale, fv: function (z) { return fr(z, 0); } }], { pas: 1, fx: function (z) { return 'rate of ' + fr(z, 0) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- trappe malthusienne (5.1.1.3) ---------- */
  G.malthus = function (zone, p) {
    var cad = Cadre(zone), sc = p.sc || 'peste';
    cad.choix('Scenario', [['peste', 'Mortality shock: the Black Death'], ['progres', 'One-off technical progress'], ['continu', 'Continuous technical progress']], sc, function (x) { G.malthus(zone, Object.assign({}, p, { sc: x })); });
    var defs = [{ k: 'a', lab: 'Land share in production $α', min: 0.2, max: 0.7, step: 0.05, val: 0.4, f: function (x) { return fr(x, 2); } }];
    if (sc === 'peste') defs.push({ k: 'x', lab: 'Share of the population carried off', min: 5, max: 60, step: 5, val: 40, f: function (x) { return fr(x, 0) + '%'; } });
    else defs.push({ k: 'x', lab: sc === 'progres' ? 'Productivity gain, once only' : 'Productivity gain in each generation', min: 1, max: sc === 'progres' ? 60 : 30, step: 1, val: sc === 'progres' ? 30 : 5, f: function (x) { return fr(x, 0) + '%'; } });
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
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: lo, y1: hi, H: p.H || 380, lx: 'generations', ly: 'indices, initial equilibrium = 100', aria: 'Population and real wage in the Malthusian model after a shock' });
      R.segment(0, 100, N, 100, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '4 4' });
      R.etiquette(N, 100, 'subsistence wage', { anchor: 'end', dy: 16, taille: 12, col: C.gris });
      R.chemin(n.map(function (y, i) { return [i, y]; }), { stroke: C.s2, 'stroke-width': 2.6 });
      R.chemin(w.map(function (y, i) { return [i, y]; }), { stroke: C.s1, 'stroke-width': 2.6 });
      n.forEach(function (y, i) { if (y <= hi) R.point(i, y, C.s2, 3); }); w.forEach(function (y, i) { if (y <= hi) R.point(i, y, C.s1, 3); });
      cad.legende([{ nom: 'population $N_{t}', col: C.s2 }, { nom: 'real wage $w_{t}', col: C.s1 }]);
      var demi = Math.log(2) / -Math.log(1 - a), tx, reg;
      if (sc === 'peste') {
        tx = '<span><em>Peak wage</em> <b>' + signe(w[1] - 100, 0) + '%</b></span><span><em>Half of the gap is closed</em> in <b>' + fr(demi, 1) + ' generation' + (demi !== 1 ? 's' : '') + '</b></span>';
        reg = 'Mortality makes labour scarce: survivors have more land, their wage rises, then the population recovers and brings it back to subsistence. The gain is real, but it lasts only a few generations.';
      } else if (sc === 'progres') {
        tx = '<span><em>Long-run population</em> <b>' + signe(100 * (Math.pow(1 + v.x / 100, 1 / a) - 1), 0) + '%</b></span><span><em>Long-run wage</em> <b>unchanged</b></span>';
        reg = 'The wage first rises as much as productivity, then the population grows and absorbs it entirely. Technical progress is converted into numbers and not into living standards: this is the Malthusian trap.';
      } else {
        var lim = 100 * Math.pow(1 + v.x / 100, 1 / a);
        tx = '<span><em>Limit wage</em> <b>' + fr(lim, 0) + '</b> (subsistence = 100)</span><span><em>Eventual population growth</em> <b>' + fr(lim - 100, 1) + '%</b> per generation</span>';
        reg = 'With continuous progress, the wage settles above subsistence, but it stops rising: only the number of people grows. Growth in living standards presupposes that fertility no longer responds to income, which is what the demographic transition brought.';
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'population', f: function (x) { return n[Math.round(x)]; }, col: C.s2, fv: function (y) { return fr(y, 0); } }, { nom: 'real wage', f: function (x) { return w[Math.round(x)]; }, col: C.s1, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'generation ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- PIB par habitant depuis 1820, base Maddison (5.1.1.3) ---------- */
  G.longue = function (zone, p) {
    var DE = { 'France': 'of France', 'United Kingdom': 'of the United Kingdom', 'United States': 'of the United States', 'Japan': 'of Japan', 'China': 'of China', 'India': 'of India' };
    var cad = Cadre(zone), AN = p.annees, S = p.series, noms = Object.keys(S), choisi = p.pays || 'France', ref = p.ref || 'United States';
    cad.choix('Compare with', noms.filter(function (x) { return x !== choisi; }).map(function (x) { return [x, x]; }), ref, function (x) { G.longue(zone, Object.assign({}, p, { pays: choisi, ref: x, a: v.a, b: v.b })); });
    cad.choix('Country', noms.map(function (x) { return [x, x]; }), choisi, function (x) { G.longue(zone, Object.assign({}, p, { pays: x, ref: x === ref ? choisi : ref, a: v.a, b: v.b })); });
    var v = cad.curseurs([
      { k: 'a', lab: 'Start of the period', min: 0, max: AN.length - 2, step: 1, val: p.a !== undefined ? p.a : 5, f: function (x) { return String(AN[x]); } },
      { k: 'b', lab: 'End of the period', min: 1, max: AN.length - 1, step: 1, val: p.b !== undefined ? p.b : 6, f: function (x) { return String(AN[x]); } }
    ], dessiner);
    var L10 = function (x) { return Math.log(x) / Math.LN10; };
    function interp(s) { return function (x) { var k; for (k = 0; k < AN.length - 1; k++) if (x <= AN[k + 1]) break; k = Math.min(k, AN.length - 2); if (s[k] === null || s[k + 1] === null) return null; return L10(s[k]) + (L10(s[k + 1]) - L10(s[k])) * (x - AN[k]) / (AN[k + 1] - AN[k]); }; }
    function dessiner() {
      cad.vider();
      var ia = Math.min(v.a, v.b), ib = Math.max(v.a, v.b); if (ia === ib) ib = ia + 1 < AN.length ? ia + 1 : ia;
      var s = S[choisi], q = S[ref], yt = [500, 1000, 2000, 5000, 10000, 20000, 50000].map(L10);
      var R = Repere(cad.hote, { x0: AN[0], x1: AN[AN.length - 1], y0: L10(500), y1: L10(70000), H: p.H || 400, lx: 'years', ly: 'GDP per capita, 2011 dollars, logarithmic scale', xt: [1820, 1860, 1900, 1940, 1980, 2020], yt: yt, g: 58, aria: 'GDP per capita since 1820 according to the Maddison database', fx: function (x) { return String(x); }, fy: function (y) { return fr(Math.pow(10, y), 0); } });
      R.aire(function () { return L10(70000); }, function () { return L10(500); }, AN[ia], AN[ib], C.s3, 0.12);
      R.courbe(interp(q), AN[0], 2022, { stroke: C.s2, 'stroke-width': 2.4 }, 202);
      R.courbe(interp(s), AN[0], 2022, { stroke: C.s1, 'stroke-width': 2.8 }, 202);
      [[q, C.s2], [s, C.s1]].forEach(function (z) { AN.forEach(function (an, k) { R.point(an, L10(z[0][k]), z[1], k === ia || k === ib ? 5 : 2.6); }); });
      cad.legende([{ nom: choisi, col: C.s1 }, { nom: ref, col: C.s2 }]);
      var T = AN[ib] - AN[ia], g = function (z) { return 100 * (Math.pow(z[ib] / z[ia], 1 / T) - 1); }, g1 = g(s), g2 = g(q);
      var tx = '<span><em>' + choisi + '</em> <b>' + fr(g1, 1) + '%</b> per year from ' + AN[ia] + ' to ' + AN[ib] + ', that is, a level multiplied by ' + fr(s[ib] / s[ia], 1) + '</span><span><em>' + ref + '</em> <b>' + fr(g2, 1) + '%</b> per year, multiplied by ' + fr(q[ib] / q[ia], 1) + '</span>';
      var r0 = 100 * s[ia] / q[ia], r1 = 100 * s[ib] / q[ib];
      var reg = 'GDP per capita ' + DE[choisi] + ' goes from ' + fr(r0, 0) + ' to ' + fr(r1, 0) + '% of that ' + DE[ref] + ': ' + (Math.abs(r1 - 100) < Math.abs(r0 - 100) - 0.5 ? 'the gap narrows, there is convergence over the period.' : (Math.abs(r1 - 100) > Math.abs(r0 - 100) + 0.5 ? 'the gap widens, there is divergence over the period.' : 'the gap hardly changes.'));
      if (g1 > 0.05) reg += ' At a rate of ' + fr(g1, 1) + '% per year, it doubles in ' + fr(Math.log(2) / Math.log(1 + g1 / 100), 0) + ' years.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' On a logarithmic scale, the slope of the curve measures the growth rate; between two benchmark years, it is interpolated.</span>');
      R.survol([{ nom: choisi, f: interp(s), col: C.s1, fv: function (y) { return '$' + fr(Math.pow(10, y), 0); } }, { nom: ref, f: interp(q), col: C.s2, fv: function (y) { return '$' + fr(Math.pow(10, y), 0); } }], { pas: 1, snap: function (x) { return AN.reduce(function (m, z) { return Math.abs(z - x) < Math.abs(m - x) ? z : m; }); }, fx: function (x) { return String(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- cycle de vie : revenu, consommation, patrimoine (5.1.4.1) ---------- */
  G.cyclevie = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'flux';
    cad.choix('Show', [['flux', 'Income and consumption'], ['stock', 'Wealth']], mode, function (x) { G.cyclevie(zone, Object.assign({}, p, { mode: x, T: v.T, R: v.R, g: v.g })); });
    var v = cad.curseurs([
      { k: 'T', lab: 'Length of adult life $T', min: 45, max: 75, step: 1, val: p.T || 60, f: function (x) { return fr(x, 0) + ' years'; } },
      { k: 'R', lab: 'Length of working life $R', min: 25, max: 45, step: 1, val: p.R || 40, f: function (x) { return fr(x, 0) + ' years'; } },
      { k: 'g', lab: 'Growth of the economy $g', min: 0, max: 4, step: 0.1, val: p.g === undefined ? 1 : p.g, f: function (x) { return fr(x, 1) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = v.T, Rr = Math.min(v.R, T - 1), c = Rr / T, g = v.g / 100, R, XM = 76;
      var ep = g < 1e-9 ? 0 : 100 * (1 - c * (1 - Math.exp(-g * T)) / (1 - Math.exp(-g * Rr)));
      if (mode === 'flux') {
        R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: 120, H: p.H || 370, lx: 'years of adult life', ly: 'earned income = 100', aria: 'Income and consumption over the course of life in life-cycle theory' });
        R.aire(function () { return 100; }, function () { return 100 * c; }, 0, Rr, C.s2, 0.16);
        R.aire(function () { return 100 * c; }, function () { return 0; }, Rr, T, C.s1, 0.14);
        R.chemin([[0, 100], [Rr, 100], [Rr, 0], [T, 0]], { stroke: C.s2, 'stroke-width': 2.6 });
        R.chemin([[0, 100 * c], [T, 100 * c]], { stroke: C.s1, 'stroke-width': 2.6 });
        R.etiquette(Rr / 2, 50 + 50 * c, 'saving', { anchor: 'middle', dy: 4, taille: 12.5 }); R.etiquette((Rr + T) / 2, 50 * c, 'dissaving', { anchor: 'middle', dy: 4, taille: 12.5 });
        R.segment(T, 0, T, 120, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot');
        cad.legende([{ nom: 'income', col: C.s2 }, { nom: 'consumption', col: C.s1 }]);
        R.survol([{ nom: 'income', f: function (x) { return x <= Rr ? 100 : (x <= T ? 0 : null); }, col: C.s2, fv: function (y) { return fr(y, 0); } }, { nom: 'consumption', f: function (x) { return x <= T ? 100 * c : null; }, col: C.s1, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'year ' + fr(x, 0); } });
      } else {
        var pat = function (x) { return x <= Rr ? x * (1 - c) : (x <= T ? (T - x) * c : null); };
        R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: 20, H: p.H || 370, lx: 'years of adult life', ly: 'wealth, in years of income', aria: 'Wealth over the course of life in life-cycle theory' });
        R.aire(pat, function () { return 0; }, 0, T, C.s3, 0.16); R.courbe(pat, 0, T, { stroke: C.s3, 'stroke-width': 2.8 }, 300);
        R.point(Rr, pat(Rr), C.s1, 6); R.guide(Rr, pat(Rr), 'retirement', null, C.pale); cad.legende([]);
        R.survol([{ nom: 'wealth', f: pat, col: C.s3, fv: function (y) { return fr(y, 1) + ' years of income'; } }], { pas: 1, fx: function (x) { return 'year ' + fr(x, 0); } });
      }
      var tx = '<span><em>Consumption</em> <b>' + fr(100 * c, 0) + '%</b> of earned income</span><span><em>Workers’ saving rate</em> <b>' + fr(100 * (1 - c), 0) + '%</b></span><span><em>Wealth on retirement</em> <b>' + fr(Rr * (1 - c), 1) + '</b> years of income</span><span><em>Saving rate of the economy</em> <b>' + fr(ep, 1) + '%</b></span>';
      var reg = g < 1e-9 ? 'Without growth, workers’ saving is exactly offset by retirees’ dissaving: the saving rate of the economy is zero, whatever that of workers.'
        : 'Each generation is richer than the previous one: workers save out of higher incomes than those that retirees had, and the economy generates positive saving. It depends on growth and the age structure, and not on the level of income.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Assumptions: zero interest rate, neither pension nor inheritance. With pay-as-you-go pensions, workers have less need to save.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- accélérateur (5.1.4.2) ---------- */
  G.accelerateur = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'g1', lab: 'Output growth before the shock $g_{1}', min: 1, max: 6, step: 0.5, val: 4, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'g2', lab: 'Growth after the shock $g_{2}', min: -2, max: 8, step: 0.5, val: 2, f: function (x) { return signe(x, 1) + '%'; } },
      { k: 'l', lab: 'Speed of capital adjustment $λ', min: 0.2, max: 1, step: 0.1, val: 1, f: function (x) { return x > 0.99 ? '1 (immediate)' : fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var g1 = v.g1 / 100, g2 = v.g2 / 100, vv = 2.5, N = 14, t, Y = Math.pow(1 + g1, -80), K = vv * Y, Ys = [], Is = [], K0;
      for (t = -79; t <= N; t++) { Y *= 1 + (t <= 4 ? g1 : g2); K0 = K; K = K0 + v.l * (vv * Y - K0); if (t >= 0) { Ys.push(Y); Is.push(K - K0); } }
      var y4 = Ys[4], i4 = Is[4]; Ys = Ys.map(function (z) { return 100 * z / y4; }); Is = Is.map(function (z) { return 100 * z / i4; });
      var hi = Math.max(150, Math.ceil(Math.max.apply(null, Is.concat(Ys)) / 25) * 25), lo = Math.min(0, Math.floor(Math.min.apply(null, Is) / 25) * 25);
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: lo, y1: hi, H: p.H || 380, lx: 'years', ly: 'indices, year 4 = 100', aria: 'Output and net investment when growth changes, according to the accelerator principle' });
      R.segment(4.5, lo, 4.5, hi, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot'); R.etiquette(4.5, hi, 'shock', { dx: 5, dy: 14, taille: 12, col: C.gris });
      R.chemin(Ys.map(function (y, i) { return [i, y]; }), { stroke: C.s2, 'stroke-width': 2.6 });
      R.chemin(Is.map(function (y, i) { return [i, y]; }), { stroke: C.s1, 'stroke-width': 2.6 });
      Is.forEach(function (y, i) { R.point(i, y, C.s1, 3); });
      cad.legende([{ nom: 'output', col: C.s2 }, { nom: 'net investment', col: C.s1 }]);
      var d = Is[5] - 100, ext = Is.slice(5).reduce(function (m, z) { return Math.abs(z - 100) > Math.abs(m - 100) ? z : m; }, 100);
      var tx = '<span><em>Output in the year of the shock</em> <b>' + signe(Ys[5] - 100, 1) + '%</b></span><span><em>Net investment in the year of the shock</em> <b>' + signe(d, 0) + '%</b></span>';
      var reg = Math.abs(g1 - g2) < 1e-9 ? 'Growth does not change: net investment grows at the same pace as output.'
        : (g2 < 0 ? 'Output falls: net investment becomes negative, firms no longer replace all worn-out capital.'
          : (g2 < g1 ? 'Output continues to grow, only more slowly, and yet net investment plummets: it depends on the change in output and not on its level.' : 'Faster growth makes net investment leap, much more than output.'));
      if (v.l < 0.99) reg += ' The gradual adjustment of capital spreads the reaction over several years.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Desired capital is 2.5 times output; this coefficient changes the level of investment, but not its variation.</span>');
      R.survol([{ nom: 'output', f: function (x) { return Ys[Math.round(x)]; }, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'net investment', f: function (x) { return Is[Math.round(x)]; }, col: C.s1, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'year ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Harrod : croissance effective, garantie, naturelle (5.2.1.2) ---------- */
  G.harrod = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'fixe';
    cad.choix('Capital-output ratio', [['fixe', 'Fixed: Harrod'], ['flexible', 'Flexible: Solow']], mode, function (x) { G.harrod(zone, Object.assign({}, p, { mode: x, s: v.s, vr: v.vr, n: v.n, g0: v.g0 })); });
    var v = cad.curseurs([
      { k: 's', lab: 'Saving rate $s', min: 8, max: 30, step: 1, val: p.s || 16, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'vr', lab: 'Desired capital-output ratio $v_{r}', min: 3, max: 6, step: 0.25, val: p.vr || 4, f: function (x) { return fr(x, 2); } },
      { k: 'n', lab: 'Natural rate $g^{n}$ = $n$ + $a', min: 0.5, max: 6, step: 0.25, val: p.n || 2.5, f: function (x) { return fr(x, 2) + '%'; } },
      { k: 'g0', lab: 'Initial deviation from the warranted rate, in points', min: -1, max: 1, step: 0.1, val: p.g0 === undefined ? 0.2 : p.g0, f: function (x) { return signe(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var gw = v.s / v.vr, N = 16, g = [gw + v.g0], w = [gw], k = v.vr, t;
      for (t = 1; t <= N; t++) {
        if (mode === 'fixe') { g.push(g[t - 1] + 0.35 * (g[t - 1] - gw)); w.push(gw); }
        else { k += 0.25 * (v.s / v.n - k); w.push(v.s / k); g.push(w[t] + (g[0] - gw) * Math.pow(0.5, t)); }
      }
      var lo = Math.min(-2, Math.floor(gw - 4)), hi = Math.max(8, Math.ceil(gw + 4)), sortie = g.findIndex(function (y) { return y > hi || y < lo; });
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: lo, y1: hi, H: p.H || 390, lx: 'periods', ly: 'growth rate, in %', aria: 'Actual, warranted and natural growth rates in Harrod’s model' });
      R.segment(0, v.n, N, v.n, { stroke: C.s3, 'stroke-width': 2.2 }); R.chemin(w.map(function (y, i) { return [i, y]; }), { stroke: C.s2, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' });
      R.chemin(g.map(function (y, i) { return [i, y]; }), { stroke: C.s1, 'stroke-width': 2.8 });
      g.forEach(function (y, i) { if (y <= hi && y >= lo) R.point(i, y, C.s1, 3.2); });
      cad.legende([{ nom: 'actual rate $g', col: C.s1 }, { nom: 'warranted rate $g^{w}$ = $s$/$v_{r}', col: C.s2, tirets: true }, { nom: 'natural rate $g^{n}', col: C.s3 }]);
      var tx = '<span><em>Warranted rate</em> ' + htmlMath('$s$/$v_{r}') + ' = <b>' + fr(gw, 2) + '%</b></span><span><em>Natural rate</em> <b>' + fr(v.n, 2) + '%</b></span>', reg;
      if (mode === 'fixe') {
        reg = Math.abs(v.g0) < 0.05 ? 'Actual growth is exactly equal to the warranted rate: firms are satisfied and the economy stays on the path. The slightest deviation moves it away.'
          : (v.g0 > 0 ? 'Growth exceeds the warranted rate: firms lack capital, invest more, and the additional demand widens the gap still further. Expansion runs away.' : 'Growth is below the warranted rate: firms find themselves over-equipped, cut their orders and aggravate the slowdown. The depression deepens.');
        reg += Math.abs(gw - v.n) < 0.13 ? ' The warranted rate coincides with the natural rate: this is the golden age, which nothing guarantees.' : (gw > v.n ? ' The warranted rate exceeds the natural rate: the economy saves too much for what its labour force can sustain, and tends towards chronic depression.' : ' The warranted rate is below the natural rate: there is not enough equipment to employ the whole labour force, and unemployment rises.');
        if (sortie > 0) reg += ' The path leaves the graph in period ' + sortie + '.';
      } else reg = 'The capital-output ratio adjusts to ' + htmlMath('$s$/$g^{n}') + ' = ' + fr(v.s / v.n, 1) + ': the warranted rate joins the natural rate and the economy stabilises. This is Solow’s answer, which drops the assumption of a fixed technique.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'actual rate', f: function (x) { return g[Math.round(x)]; }, col: C.s1, fv: function (y) { return fr(y, 1) + '%'; } }, { nom: 'warranted rate', f: function (x) { return w[Math.round(x)]; }, col: C.s2, fv: function (y) { return fr(y, 1) + '%'; } }], { pas: 1, fx: function (x) { return 'period ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- arbitrage entre travail et loisir (5.3.3.1) ---------- */
  G.loisir = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'choix';
    cad.choix('Show', [['choix', 'The individual’s choice'], ['supply', 'Labour supply curve']], mode, function (x) { G.loisir(zone, Object.assign({}, p, { mode: x, w: v.w, R: v.R, s: v.s })); });
    var v = cad.curseurs([
      { k: 'w', lab: 'Real hourly wage $w/p', min: 6, max: 45, step: 1, val: p.w || 25, f: function (x) { return eurAvant(fr(x, 0)) + ''; } },
      { k: 'R', lab: 'Non-wage income per day $R', min: 0, max: 150, step: 5, val: p.R || 0, f: function (x) { return eurAvant(fr(x, 0)) + ''; } },
      { k: 's', lab: 'Elasticity of substitution between consumption and leisure $σ', min: 0.3, max: 2, step: 0.1, val: p.s || 0.6, f: function (x) { return fr(x, 1); } }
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
        R = Repere(cad.hote, { x0: 0, x1: 17, y0: 0, y1: YM, H: p.H || 420, lx: 'hours of leisure per day $ℓ', ly: 'consumption per day $c$, in euros', aria: 'Trade-off between consumption and leisure: budget constraint, indifference curves and substitution and income effects' });
        if (chg) R.segment(0, W0 * L0, L0, 0, { stroke: C.s2, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.65 });
        R.segment(0, v.w * L0 + v.R, L0, v.R, { stroke: C.s2, 'stroke-width': 2.8 });
        if (v.R > 0) R.segment(L0, 0, L0, v.R, { stroke: C.s2, 'stroke-width': 1.6 });
        if (chg) R.courbe(indif(u0, s), 0.4, 16.8, { stroke: C.s1, 'stroke-width': 1.7, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.65 }, 400);
        R.courbe(indif(u1, s), 0.4, 16.8, { stroke: C.s1, 'stroke-width': 2.6 }, 400);
        if (chg) { R.point(e0.l, e0.c, C.gris, 5); R.etiquette(e0.l, e0.c, '$E_{0}', { dx: -8, dy: 17, anchor: 'end', taille: 13, col: C.gris }); }
        if (chg && Math.abs(v.w - W0) > 0.01) { R.point(S.l, S.c, C.s3, 5, true); R.etiquette(S.l, S.c, '$S', { dx: -8, dy: -7, anchor: 'end', taille: 13, col: C.s3 }); }
        R.guide(e1.l, e1.c, null, null, C.pale); R.point(e1.l, e1.c, C.s1, 6.5); R.etiquette(e1.l, e1.c, chg ? '$E_{1}' : '$E', { dx: 9, dy: -8, gras: true, taille: 13, col: C.s1 });
        cad.legende([{ nom: 'budget constraint', col: C.s2 }, { nom: 'indifference curve reached', col: C.s1 }].concat(chg ? [{ nom: 'starting situation (€15, with no other income)', col: C.pale, tirets: true }] : []));
        R.survol([{ nom: 'consumption allowed', f: function (x) { return x <= L0 ? v.w * (L0 - x) + v.R : null; }, col: C.s2, fv: function (y) { return eurAvant(fr(y, 0)) + ''; } }], { fx: function (x) { return fr(x, 1) + ' h of leisure, ' + fr(Math.max(0, L0 - x), 1) + ' h of work'; } });
      } else {
        var h = function (w) { return opt(w, v.R, s).h; };
        R = Repere(cad.hote, { x0: 4, x1: 46, y0: 0, y1: 16, H: p.H || 400, lx: 'real hourly wage, in euros', ly: 'hours of labour supplied per day $h', aria: 'Individual labour supply curve according to the wage' });
        R.courbe(h, 4, 46, { stroke: C.s1, 'stroke-width': 2.8 }, 200); R.guide(v.w, h(v.w), null, null, C.pale); R.point(v.w, h(v.w), C.s1, 6.5); cad.legende([]);
        R.survol([{ nom: 'hours supplied', f: h, col: C.s1, fv: function (y) { return fr(y, 1) + ' h'; } }], { fx: function (x) { return eurAvant(fr(x, 0)) + ' per hour'; } });
      }
      var sub = S.h - e0.h, rev = e1.h - S.h, tx = '<span><em>Labour supplied</em> <b>' + fr(e1.h, 1) + ' h</b> per day' + (chg ? ', against ' + fr(e0.h, 1) + ' h at the start' : '') + '</span>';
      if (chg) tx += '<span><em>Substitution effect</em> <b>' + signe(sub, 1) + ' h</b>; <em>income effect</em> <b>' + signe(rev, 1) + ' h</b></span>';
      var reg;
      if (!chg) reg = 'At €15 per hour, the individual divides their time into two equal parts: at the chosen point, the marginal rate of substitution is equal to the real wage.';
      else if (e1.h < 0.05) reg = 'Non-wage income is enough: the wage offered is below the reservation wage and the individual does not participate in the labour market.';
      else if (Math.abs(v.w - W0) < 0.01) reg = 'Non-wage income shifts the budget without changing the price of leisure: only the income effect operates, which reduces labour supplied.';
      else reg = (v.w > W0 ? 'The wage increase makes leisure more expensive (by ' : 'The wage cut reduces the price of leisure (by ') + htmlMath('$E_{0}$ to $S') + ') and ' + (v.w > W0 ? 'enriches' : 'impoverishes') + ' the individual (by ' + htmlMath('$S$ to $E_{1}') + '). ' + ((sub + rev) * (v.w - W0) > 0.02 ? 'The substitution effect prevails: labour supply increases with the wage.' : ((sub + rev) * (v.w - W0) < -0.02 ? 'The income effect prevails: labour supply bends back when the wage rises.' : 'The two effects offset each other: labour supply does not depend on the wage.'));
      cad.cotes(tx + '<span class="gc-regime">' + reg + (mode === 'supply' ? ' With an elasticity of substitution below 1, the curve is decreasing; with non-wage income, it first rises, then bends back.' : '') + ' Illustrative values.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- monopsone et salaire minimum (5.3.3.1) ---------- */
  G.monopsone = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'm', lab: 'Hourly minimum wage', min: 6, max: 24, step: 0.5, val: 12, f: function (x) { return eurAvant(fr(x, 1)) + ''; } },
      { k: 'b', lab: 'Slope of labour supply (employer’s power)', min: 0, max: 0.16, step: 0.01, val: 0.1, f: function (x) { return x < 0.005 ? 'zero (competition)' : fr(x, 2); } },
      { k: 'A', lab: 'Productivity of the first employee', min: 20, max: 32, step: 1, val: 26, f: function (x) { return eurAvant(fr(x, 0)) + ''; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var d = 0.12, b = v.b, A = v.A, wc = 14, Lc = (26 - wc) / d, a = wc - b * Lc;   // l'offre pivote autour de l'équilibre concurrentiel de départ (100 salariés, 14 €)
      var P = function (L) { return A - d * L; }, O = function (L) { return a + b * L; }, CM = function (L) { return a + 2 * b * L; };
      var Le = (A - a) / (b + d), we = O(Le), Lm = (A - a) / (2 * b + d), wm = O(Lm);
      var L, w, m = v.m;
      if (m <= wm) { L = Lm; w = wm; } else if (m <= we) { L = b < 0.005 ? Le : (m - a) / b; w = m; if (b < 0.005) { L = (A - m) / d; } } else { L = Math.max(0, (A - m) / d); w = m; }
      var R = Repere(cad.hote, { x0: 0, x1: 200, y0: 0, y1: 34, H: p.H || 410, lx: 'number of employees $L', ly: 'hourly wage and productivity, in euros', aria: 'Employment and wage of an employer in a monopsony situation according to the level of the minimum wage' });
      R.courbe(P, 0, 200, { stroke: C.s2, 'stroke-width': 2.6 }, 2); R.courbe(O, 0, 200, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      if (b > 0.005) R.courbe(CM, 0, 200, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' }, 2);
      R.segment(0, m, 200, m, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '3 4' });
      R.etiquette(198, m, 'minimum wage', { anchor: 'end', dy: -6, taille: 12, col: C.s1 });
      if (b > 0.005) { R.point(Lm, wm, C.gris, 5, true); R.etiquette(Lm, wm, '$M', { dx: -8, dy: 16, anchor: 'end', taille: 13, col: C.gris }); }
      R.point(Le, we, C.gris, 5); R.etiquette(Le, we, '$C', { dx: 8, dy: 16, taille: 13, col: C.gris });
      R.guide(L, w, null, null, C.pale); R.point(L, w, C.s1, 6.5);
      cad.legende([{ nom: 'marginal productivity (labour demand)', col: C.s2 }, { nom: 'labour supply', col: C.s3 }].concat(b > 0.005 ? [{ nom: 'marginal cost of hiring', col: C.s3, tirets: true }] : []));
      var tx = '<span><em>Employment</em> <b>' + fr(L, 0) + '</b>, against ' + fr(Lm, 0) + ' without a minimum wage and ' + fr(Le, 0) + ' under competition</span><span><em>Wage</em> <b>' + eurAvant(fr(w, 1)) + '</b>; <em>marginal productivity</em> ' + eurAvant(fr(P(L), 1)) + '</span>';
      var reg;
      if (b < 0.005) reg = m <= we + 1e-9 ? 'The employer has no market power: it pays the competitive wage, which is above the minimum, and the minimum wage has no effect.' : 'Without employer market power, any minimum wage above the competitive wage destroys jobs.';
      else if (m <= wm) reg = 'The minimum wage is lower than the wage already paid by the employer: it has no effect. The employer hires little (point M) because each hire obliges it to raise all wages.';
      else if (m <= we) reg = 'The minimum wage raises both the wage and employment: the employer can no longer push the wage down, and hiring one more employee no longer makes the others more expensive. The effect is at its maximum at the competitive wage (point C).';
      else reg = L >= Lm ? 'The minimum wage exceeds the competitive wage: employment falls relative to its maximum, but remains at least equal to its level without a minimum wage.' : 'The minimum wage is too high in relation to productivity: employment falls below its level without a minimum wage.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Illustrative values: the actual effect depends on employers’ market power and on the starting level of the minimum wage.</span>');
      R.survol([{ nom: 'marginal productivity', f: P, col: C.s2, fv: function (y) { return eurAvant(fr(y, 1)) + ''; } }, { nom: 'supply wage', f: O, col: C.s3, fv: function (y) { return eurAvant(fr(y, 1)) + ''; } }], { pas: 1, fx: function (x) { return fr(x, 0) + ' employees'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe de Phillips augmentée des anticipations (5.3.3.2) ---------- */
  G.phillips = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'u', lab: 'Unemployment targeted by economic policy $u', min: 4, max: 12, step: 0.5, val: 6, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'n', lab: 'Equilibrium unemployment (NAIRU) $u^{*}', min: 6, max: 10, step: 0.5, val: 8, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'b', lab: 'Sensitivity of inflation to unemployment $β', min: 0.2, max: 1, step: 0.1, val: 0.5, f: function (x) { return fr(x, 1); } },
      { k: 'e', lab: 'Supply shock in the first year $ε', min: -2, max: 4, step: 0.5, val: 0, f: function (x) { return signe(x, 1) + ' pt'; } },
      { k: 't', lab: 'Years elapsed', min: 1, max: 8, step: 1, val: 4, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var pi = [2], k; for (k = 1; k <= v.t; k++) pi.push(pi[k - 1] - v.b * (v.u - v.n) + (k === 1 ? v.e : 0));
      var hi = Math.max(8, Math.ceil(Math.max.apply(null, pi)) + 1), lo = Math.min(-1, Math.floor(Math.min.apply(null, pi)) - 1); hi = Math.min(hi, 24); lo = Math.max(lo, -20);
      var CT = function (an, e) { return function (u) { return an - v.b * (u - v.n) + e; }; };
      var R = Repere(cad.hote, { x0: 3, x1: 13, y0: lo, y1: hi, H: p.H || 420, lx: 'unemployment rate $u$, in %', ly: 'inflation $π$, in %', aria: 'Expectations-augmented Phillips curve: short-run curves and equilibrium unemployment rate' });
      R.segment(v.n, lo, v.n, hi, { stroke: C.s3, 'stroke-width': 2.4 }); R.etiquette(v.n, hi, 'long run', { dx: 6, dy: 15, taille: 12, col: C.s3 });
      for (k = 1; k <= v.t; k++) R.courbe(CT(pi[k - 1], k === 1 ? v.e : 0), 3, 13, { stroke: C.s2, 'stroke-width': k === v.t ? 2.6 : 1.3, 'stroke-opacity': k === v.t ? 1 : 0.4 }, 2);
      R.point(v.n, 2, C.gris, 5); R.etiquette(v.n, 2, 'start', { dx: 9, dy: 15, taille: 12, col: C.gris });
      for (k = 1; k <= v.t; k++) { if (pi[k] <= hi && pi[k] >= lo) { R.point(v.u, pi[k], C.s1, k === v.t ? 6.5 : 4, k !== v.t); if (v.t <= 6 && Math.abs(pi[k] - pi[k - 1]) * 12 > (hi - lo) / 2.2) R.etiquette(v.u, pi[k], 'year ' + k, { dx: -9, dy: 4, anchor: 'end', taille: 12, col: C.s1 }); } }
      cad.legende([{ nom: 'short-run curves, one per year', col: C.s2 }, { nom: 'long-run curve', col: C.s3 }, { nom: 'observed inflation', col: C.s1 }]);
      var tx = '<span><em>Inflation in the last year</em> <b>' + fr(pi[v.t], 1) + '%</b>, against 2% at the start</span><span><em>Change in inflation per year</em> ' + htmlMath('−$β$($u$ − $u^{*}$)') + ' = <b>' + signe(-v.b * (v.u - v.n), 2) + ' points</b></span>', reg;
      if (Math.abs(v.u - v.n) < 0.01) reg = v.e === 0 ? 'At equilibrium unemployment, inflation remains stable, whatever its level.' : 'Unemployment is at its equilibrium level: inflation settles at the level to which the shock took it, because expectations have incorporated it. To reduce it, higher unemployment must be accepted for a time.';
      else if (v.u < v.n) reg = 'Keeping unemployment below its equilibrium level requires ever higher inflation: each year, expectations catch up with prices and the short-run curve shifts upwards. The trade-off exists only in the short run.';
      else reg = 'Unemployment above its equilibrium level brings inflation down year after year: this is the cost of disinflation. It takes ' + fr(1 / v.b, 1) + ' point' + (1 / v.b !== 1 ? 's' : '') + ' of unemployment for one year to gain one point of inflation.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Adaptive expectations: ' + htmlMath('$π_{t}^{e}$ = $π_{t−1}') + '.</span>');
      R.survol([{ nom: 'inflation, last year’s curve', f: CT(pi[v.t - 1], v.t === 1 ? v.e : 0), col: C.s2, fv: function (y) { return fr(y, 1) + '%'; } }], { fx: function (x) { return 'unemployment ' + fr(x, 1) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- fonction de consommation keynésienne et multiplicateur (5.1.4.1) ---------- */
  G.keynes = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'conso';
    cad.choix('Show', [['conso', 'Consumption and saving'], ['equil', 'Equilibrium and multiplier']], mode, function (x) { G.keynes(zone, { mode: x, c: v.c }); });
    var defs = [{ k: 'c', lab: 'Marginal propensity to consume $c', min: 0.3, max: 0.95, step: 0.05, val: p.c || 0.7, f: function (x) { return fr(x, 2); } }];
    if (mode === 'conso') defs.push({ k: 'C0', lab: 'Autonomous consumption $C_{0}', min: 0, max: 50, step: 5, val: 30, f: function (x) { return fr(x, 0); } }, { k: 'Y', lab: 'Disposable income $Y_{d}', min: 20, max: 240, step: 10, val: 160, f: function (x) { return fr(x, 0); } });
    else defs.push({ k: 't', lab: 'Income tax rate $t', min: 0, max: 0.5, step: 0.05, val: p.t === undefined ? 0.2 : p.t, f: function (x) { return fr(100 * x, 0) + '%'; } }, { k: 'm', lab: 'Propensity to import $m', min: 0, max: 0.4, step: 0.05, val: p.m === undefined ? 0.1 : p.m, f: function (x) { return fr(x, 2); } }, { k: 'g', lab: 'Change in public expenditure $ΔG', min: -20, max: 30, step: 5, val: 20, f: function (x) { return signe(x, 0); } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var M = mode === 'conso' && v.C0 + v.c * v.Y > 245 ? 300 : 250, R, tx, reg;
      if (mode === 'conso') {
        var C1 = function (y) { return v.C0 + v.c * y; }, seuil = v.C0 / (1 - v.c), S = v.Y - C1(v.Y);
        R = Repere(cad.hote, { x0: 0, x1: M, y0: 0, y1: M, iso: 470, lx: 'disposable income $Y_{d}', ly: 'consumption $C', aria: 'Keynesian consumption function, zero-saving threshold and average propensity to consume' });
        R.aire(function (x) { return x; }, C1, Math.min(M, seuil), M, C.s2, 0.13); R.aire(C1, function (x) { return x; }, 0, Math.min(M, seuil), C.s3, 0.16);
        R.segment(0, 0, M, M, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
        R.segment(0, v.C0, M, C1(M), { stroke: C.s1, 'stroke-width': 2.8 });
        R.segment(0, 0, v.Y, C1(v.Y), { stroke: C.s1, 'stroke-width': 1.4, 'stroke-dasharray': '3 4' });
        R.guide(v.Y, C1(v.Y), null, null, C.pale); R.point(v.Y, C1(v.Y), C.s1, 6.5);
        if (seuil < M * 0.97) R.point(seuil, seuil, C.gris, 5, true);
        cad.legende([{ nom: 'consumption $C$ = $C_{0}$ + $cY_{d}', col: C.s1 }, { nom: 'consumption equal to income', col: C.gris, tirets: true }, { nom: 'saving', col: C.s2 }, { nom: 'dissaving', col: C.s3 }]);
        tx = '<span><em>Average propensity to consume</em> ' + htmlMath('$C$/$Y_{d}') + ' = <b>' + fr(C1(v.Y) / v.Y, 2) + '</b></span><span><em>Saving rate</em> <b>' + fr(100 * S / v.Y, 0) + '%</b></span><span><em>Zero saving</em> for an income of <b>' + fr(seuil, 0) + '</b></span>';
        reg = v.C0 === 0 ? 'Without autonomous consumption, consumption is proportional to income: the average propensity is constant, as in Kuznets’ long series.'
          : 'The average propensity is the slope of the dotted line joining the origin to the point. It falls as income rises, and the saving rate increases: this is the prediction that the long series belied.';
        R.survol([{ nom: 'consumption', f: C1, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return 'income ' + fr(x, 0); } });
      } else {
        var pente = v.c * (1 - v.t) - v.m, k = 1 / (1 - pente), A = 100 * (1 - pente), Y1 = 100 + k * v.g, D0 = function (y) { return A + pente * y; }, D1 = function (y) { return A + v.g + pente * y; };
        var X = Math.max(180, Math.min(320, Math.ceil((Y1 + 30) / 20) * 20)); if (Y1 < 0) Y1 = 0;
        R = Repere(cad.hote, { x0: 0, x1: X, y0: 0, y1: X, iso: 470, lx: 'output $Y', ly: 'aggregate demand', aria: 'Keynesian cross (45-degree) equilibrium and public expenditure multiplier' });
        R.segment(0, 0, X, X, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
        R.courbe(D0, 0, X, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.75 }, 2); R.courbe(D1, 0, X, { stroke: C.s1, 'stroke-width': 2.8 }, 2);
        if (v.g !== 0) { var y = 100, n, pts = [[100, 100]]; for (n = 0; n < 12; n++) { pts.push([y, D1(y)]); y = D1(y); pts.push([y, y]); } R.chemin(pts, { stroke: C.s3, 'stroke-width': 1.6 }); }
        R.point(100, 100, C.gris, 5); R.etiquette(100, 100, '$E_{0}', { dx: 9, dy: 16, taille: 13, col: C.gris });
        if (v.g !== 0) { R.point(Y1, Y1, C.s1, 6.5); R.etiquette(Y1, Y1, '$E_{1}', { dx: 9, dy: 17, gras: true, taille: 13, col: C.s1 }); }
        cad.legende([{ nom: 'aggregate demand after the change', col: C.s1 }, { nom: 'initial demand', col: C.s2, tirets: true }, { nom: 'demand equal to output', col: C.gris, tirets: true }, { nom: 'successive rounds', col: C.s3 }]);
        tx = '<span><em>Multiplier</em> 1/(1 − ' + htmlMath('$c$(1 − $t$) + $m') + ') = <b>' + fr(k, 2) + '</b></span><span><em>Change in output</em> <b>' + signe(k * v.g, 0) + '</b> for ' + htmlMath('$ΔG') + ' = ' + signe(v.g, 0) + '</span>';
        reg = 'Each expenditure is an income, part of which is spent in turn: the first round is ' + htmlMath('$ΔG') + ', the next ' + fr(100 * pente, 0) + '% of the first, and so on. ' + (k < 1.35 ? 'Leakages through tax and imports here absorb almost all the knock-on effect.' : 'A high propensity to consume increases the multiplier; tax and imports reduce it.') + ' Prices, the interest rate and expectations are assumed to be unchanged.';
        R.survol([{ nom: 'demand', f: D1, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return 'output ' + fr(x, 0); } });
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- relation de Fisher : valeur réelle d'un prêt (5.1.4.3) ---------- */
  G.fisher = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Desired real rate $r', min: 0, max: 5, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'e', lab: 'Expected inflation $π^{e}', min: 0, max: 8, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'p', lab: 'Actual inflation $π', min: -2, max: 12, step: 0.5, val: 5, f: function (x) { return signe(x, 1) + '%'; } },
      { k: 'T', lab: 'Length of the loan', min: 1, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0) + ' year' + (x !== 1 ? 's' : ''); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var i = (1 + v.r / 100) * (1 + v.e / 100) - 1, re = (1 + i) / (1 + v.p / 100) - 1, T = v.T;
      var att = function (t) { return 100 * Math.pow(1 + v.r / 100, t); }, eff = function (t) { return 100 * Math.pow(1 + re, t); };
      var hi = Math.max(att(T), eff(T), 110), lo = Math.min(eff(T), 90); hi = Math.ceil(hi / 10) * 10 + (hi > 200 ? 20 : 5); lo = Math.max(0, Math.floor(lo / 10) * 10 - 5);
      var R = Repere(cad.hote, { x0: 0, x1: T, y0: lo, y1: hi, H: p.H || 380, lx: 'years', ly: 'purchasing power of the claim, loan = 100', aria: 'Real value of a fixed-rate loan according to expected and actual inflation' });
      R.segment(0, 100, T, 100, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '4 4' });
      if (Math.abs(v.p - v.e) > 0.01) R.aire(function (t) { return Math.max(att(t), eff(t)); }, function (t) { return Math.min(att(t), eff(t)); }, 0, T, v.p > v.e ? C.s1 : C.s2, 0.13);
      R.courbe(att, 0, T, { stroke: C.s2, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }, 80); R.courbe(eff, 0, T, { stroke: C.s1, 'stroke-width': 2.8 }, 80);
      R.point(T, att(T), C.s2, 5); R.point(T, eff(T), C.s1, 6);
      cad.legende([{ nom: 'real value expected by the lender', col: C.s2, tirets: true }, { nom: 'real value obtained', col: C.s1 }]);
      var d = eff(T) - att(T), tx = '<span><em>Nominal rate</em> ' + htmlMath('$i') + ' = <b>' + fr(100 * i, 1) + '%</b></span><span><em>Real rate obtained</em> <b>' + signe(100 * re, 1) + '%</b>, against ' + fr(v.r, 1) + '% expected</span><span><em>Transfer at maturity</em> <b>' + fr(Math.abs(d), 0) + '%</b> of the amount lent</span>';
      var reg = Math.abs(v.p - v.e) < 0.01 ? 'Inflation is what the contracting parties had expected: the nominal rate incorporated it and no transfer takes place, whatever the level of inflation.'
        : (v.p > v.e ? 'Inflation exceeds that incorporated in the nominal rate: the lender is repaid in depreciated money and the difference goes to the borrower.' : 'Inflation is lower than expected: the real burden of the debt grows and the transfer goes from the borrower to the lender. This is the debt-deflation mechanism.');
      if (re < 0) reg += ' The real rate is negative: the lender recovers less purchasing power than was lent.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Principal and interest are repaid at maturity; a loan repaid in monthly instalments would give a smaller transfer.</span>');
      R.survol([{ nom: 'expected value', f: att, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'value obtained', f: eff, col: C.s1, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return fr(x, 1) + ' year' + (x !== 1 ? 's' : ''); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- désindustrialisation par la productivité (5.1.2.3) ---------- */
  G.desindus = function (zone, p) {
    var cad = Cadre(zone), PTS = p.points;
    var v = cad.curseurs([
      { k: 'e', lab: 'Productivity lead of industry $g_{I}$ − $g_{S}', min: 0, max: 5, step: 0.1, val: 1, f: function (x) { return fr(x, 1) + ' pts per year'; } },
      { k: 'l', lab: 'Industrial employment share in 1975', min: 20, max: 40, step: 0.2, val: PTS[0][1], f: function (x) { return fr(x, 1) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var o = v.l / (100 - v.l), L = function (e) { return function (x) { var z = o * Math.exp(-e / 100 * (x - 1975)); return 100 * z / (1 + z); }; }, f = L(v.e);
      var R = Repere(cad.hote, { x0: 1975, x1: 2040, y0: 0, y1: 40, H: p.H || 370, lx: 'years', ly: 'share of industry in employment, in %', xt: [1980, 1990, 2000, 2010, 2020, 2030, 2040], fx: function (x) { return String(x); }, aria: 'Share of industry in employment: path of the model and points observed in France' });
      R.courbe(f, 1975, 2040, { stroke: C.s2, 'stroke-width': 2.6 }, 120);
      PTS.forEach(function (q) { R.point(q[0], q[1], C.s1, 6); R.etiquette(q[0], q[1], fr(q[1], 1) + '%', { dx: 8, dy: q[0] === 1975 ? -8 : 20, taille: 12.5, col: C.s1 }); });
      cad.legende([{ nom: 'model: only productivity operates', col: C.s2 }, { nom: 'France, observed', col: C.s1 }]);
      var q1 = PTS[1], m1 = f(q1[0]), part = 100 * (v.l - m1) / (PTS[0][1] - q1[1]), ok = Math.abs(v.l - PTS[0][1]) < 0.05;
      var need = 100 * (Math.log(PTS[0][1] / (100 - PTS[0][1])) - Math.log(q1[1] / (100 - q1[1]))) / (q1[0] - 1975);
      var tx = '<span><em>Share predicted in ' + q1[0] + '</em> <b>' + fr(m1, 1) + '%</b>, against ' + fr(q1[1], 1) + '% observed</span>' + (ok ? '<span><em>Share of the decline reproduced from 1975 to ' + q1[0] + '</em> <b>' + fr(part, 0) + '%</b></span>' : '');
      var reg = v.e < 0.05 ? 'If productivity grows at the same pace in both sectors, the structure of employment does not change.'
        : 'The faster industrial productivity grows relative to that of services, the more employment shifts to the latter, with relative output unchanged in volume.';
      reg += ' To reproduce by itself the decline observed from 1975 to ' + q1[0] + ', the productivity lead would have to be ' + fr(need, 1) + ' points per year; below that, the rest of the decline is due to other causes, such as outsourcing and international trade.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'share of industry, model', f: f, col: C.s2, fv: function (y) { return fr(y, 1) + '%'; } }], { pas: 1, fx: function (x) { return String(Math.round(x)); } });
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
      { k: 'N', lab: 'Workers employed $N', min: 100, max: 3600, step: 25, val: 625, f: function (x) { return fr(x, 0); } },
      { k: 'w', lab: 'Natural wage $w', min: 0.6, max: 1.6, step: 0.1, val: 1, f: function (x) { return fr(x, 1) + ' unit of corn'; } },
      { k: 'A', lab: 'Level of technique $A', min: 80, max: 140, step: 5, val: 100, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f1 = function (N) { return N <= 0 ? 99 : v.A / 2 / Math.sqrt(N); }, Ns = Math.pow(v.A / 2 / v.w, 2), N = Math.min(v.N, Ns), m = f1(N), X = v.A * Math.sqrt(N), sal = v.w * N, prof = Math.max(0, N * (m - v.w)), rente = X - N * m;
      var R = Repere(cad.hote, { x0: 0, x1: 3600, y0: 0, y1: Math.max(6, 1.1 * m), H: p.H || 400, lx: 'workers employed $N', ly: 'output of the additional worker, in corn', aria: 'Division of the product between wages, profits and rent according to agricultural employment in Ricardo' });
      R.aire(f1, function () { return m; }, 0.5, N, C.s3, 0.2); R.aire(function () { return m; }, function () { return v.w; }, 0, N, C.s2, 0.18); R.aire(function () { return v.w; }, function () { return 0; }, 0, N, C.s1, 0.16);
      R.courbe(f1, 20, 3600, { stroke: C.s3, 'stroke-width': 2.6 }, 400);
      R.segment(0, v.w, 3600, v.w, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }); R.etiquette(3560, v.w, 'natural wage', { anchor: 'end', dy: -7, taille: 12, col: C.s1 });
      R.guide(N, m, null, null, C.pale); R.point(N, m, C.encre, 6); if (Ns <= 3600) { R.point(Ns, v.w, C.gris, 5, true); R.etiquette(Ns, v.w, 'stationary state', { dx: 0, dy: 19, anchor: 'middle', taille: 12, col: C.gris }); }
      cad.legende([{ nom: 'rent', col: C.s3 }, { nom: 'profits', col: C.s2 }, { nom: 'wages', col: C.s1 }]);
      var taux = 100 * (m - v.w) / v.w, tx = '<span><em>Rate of profit</em> <b>' + fr(taux, 0) + '%</b></span><span><em>Division of the product</em> wages ' + fr(100 * sal / X, 0) + '%, profits ' + fr(100 * prof / X, 0) + '%, rent <b>' + fr(100 * rente / X, 0) + '%</b></span><span><em>Stationary state</em> ' + fr(Ns, 0) + ' workers</span>';
      var reg = v.N >= Ns ? 'The economy has reached the stationary state: the marginal land barely feeds those who cultivate it, profit is zero and accumulation stops. The whole surplus goes to landowners.'
        : (N < Ns / 4 - 13 ? 'Employment increases with accumulation: total profit is still growing, although the rate of profit is already falling.' : (N <= Ns / 4 + 13 ? 'Total profit is at its maximum: beyond this point, each additional plot brought into cultivation enriches landowners at the expense of capitalists.' : 'Bringing less fertile land into cultivation raises rent and squeezes profits: accumulation slows down.'));
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Technical progress, like corn imports, pushes back the stationary state. Output: ' + htmlMath('$f$($N$) = $A$√$N') + '.</span>');
      R.survol([{ nom: 'marginal product', f: f1, col: C.s3, fv: function (y) { return fr(y, 2); } }], { fx: function (x) { return fr(x, 0) + ' workers'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Schumpeter : superposition des trois cycles (1.1.2.1) ---------- */
  G.cycles = function (zone, p) {
    var cad = Cadre(zone), vue = p.vue || 'sum';
    cad.choix('Show', [['sum', 'The resulting economic situation'], ['separes', 'The three cycles separately']], vue, function (x) { G.cycles(zone, { vue: x }); });
    var v = cad.curseurs([
      { k: 'K', lab: 'Kondratiev cycle', min: 45, max: 60, step: 1, val: 55, f: function (x) { return fr(x, 0) + ' years'; } },
      { k: 'J', lab: 'Juglar cycle', min: 7, max: 11, step: 0.5, val: 10, f: function (x) { return fr(x, 1) + ' years'; } },
      { k: 'k', lab: 'Kitchin cycle', min: 30, max: 50, step: 1, val: 40, f: function (x) { return fr(x, 0) + ' months'; } },
      { k: 't', lab: 'Year observed', min: 0, max: 110, step: 0.5, val: 35, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = [v.K, v.J, v.k / 12], A = [3, 1.6, 0.8], cy = P.map(function (T, i) { return function (t) { return A[i] * Math.sin(2 * Math.PI * t / T); }; }), S = function (t) { return cy[0](t) + cy[1](t) + cy[2](t); };
      var cols = [C.s3, C.s2, C.s1], noms = ['Kondratiev', 'Juglar', 'Kitchin'];
      var R = Repere(cad.hote, { x0: 0, x1: 110, y0: -6, y1: 6, H: p.H || 390, lx: 'years', ly: 'deviation from the long-run trend', yt: [-4, -2, 0, 2, 4], aria: 'Superposition of the Kondratiev, Juglar and Kitchin cycles according to Schumpeter' });
      if (vue === 'sum') { R.courbe(cy[0], 0, 110, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' }, 300); R.courbe(S, 0, 110, { stroke: C.s1, 'stroke-width': 2.4 }, 900); R.point(v.t, S(v.t), C.s1, 6); cad.legende([{ nom: 'economic activity: sum of the three cycles', col: C.s1 }, { nom: 'long cycle alone', col: C.s3, tirets: true }]); }
      else { cy.forEach(function (f, i) { R.courbe(f, 0, 110, { stroke: cols[i], 'stroke-width': i === 2 ? 1.4 : 2.4 }, 900); R.point(v.t, f(v.t), cols[i], 5); }); cad.legende(noms.map(function (n, i) { return { nom: 'cycle of ' + n, col: cols[i] }; })); }
      R.segment(v.t, -6, v.t, 6, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot');
      var phase = P.map(function (T) { return Math.cos(2 * Math.PI * v.t / T) >= 0; }), h = phase.filter(Boolean).length;
      var tx = '<span><em>Year ' + fr(v.t, 1) + '</em> ' + noms.map(function (n, i) { return n + ' in <b>' + (phase[i] ? 'rising' : 'falling') + '</b>'; }).join(', ') + '</span>';
      var reg = h === 3 ? 'The three movements reinforce one another: expansion is at its strongest.' : (h === 0 ? 'The three movements fall at the same time: the depression is at its deepest, because the downward phase of the long cycle amplifies an ordinary crisis.' : (phase[0] ? 'The long cycle is on the rise: recessions due to the shorter cycles remain brief.' : 'The long cycle is on the decline: recoveries due to the shorter cycles remain fragile.'));
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Schematic representation: the amplitudes are conventional, and the existence of regular long cycles remains debated.</span>');
      R.survol([{ nom: 'economic activity', f: S, col: C.s1, fv: function (y) { return signe(y, 1); } }, { nom: 'long cycle', f: cy[0], col: C.s3, fv: function (y) { return signe(y, 1); } }], { pas: 0.5, fx: function (x) { return 'year ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- paradoxe de l'épargne (1.1.2.3) ---------- */
  G.epargne = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'c', lab: 'Marginal propensity to consume $c', min: 0.5, max: 0.9, step: 0.05, val: 0.8, f: function (x) { return fr(x, 2); } },
      { k: 'd', lab: 'Voluntary fall in consumption $Δ', min: 0, max: 12, step: 1, val: 8, f: function (x) { return fr(x, 0); } },
      { k: 'i', lab: 'Response of investment to income', min: 0, max: 0.09, step: 0.01, val: 0, f: function (x) { return x < 0.005 ? 'zero' : fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = 1 - v.c, S0 = 30, Y0 = 150, S = function (Y) { return S0 + s * (Y - Y0); }, S1 = function (Y) { return S(Y) + v.d; }, I = function (Y) { return S0 + v.i * (Y - Y0); }, Y1 = Y0 - v.d / (s - v.i), bon = Y1 > 5;
      var R = Repere(cad.hote, { x0: 0, x1: 220, y0: 0, y1: 60, H: p.H || 390, lx: 'income $Y', ly: 'saving $S$ and investment $I$ + $G$ − $T', aria: 'Paradox of thrift: an increase in desired saving reduces income without increasing saving' });
      R.courbe(S, 0, 220, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, 2); R.courbe(S1, 0, 220, { stroke: C.s1, 'stroke-width': 2.8 }, 2); R.courbe(I, 0, 220, { stroke: C.s3, 'stroke-width': 2.6 }, 2);
      R.guide(Y0, S0, null, null, C.pale); R.point(Y0, S0, C.gris, 5); R.etiquette(Y0, S0, '$E_{0}', { dx: 9, dy: 17, taille: 13, col: C.gris });
      if (bon && v.d > 0) { R.guide(Y1, S1(Y1), null, null, C.pale); R.point(Y1, S1(Y1), C.s1, 6.5); R.etiquette(Y1, S1(Y1), '$E_{1}', { dx: -9, dy: -9, anchor: 'end', gras: true, taille: 13, col: C.s1 }); }
      cad.legende([{ nom: 'desired saving after the decision', col: C.s1 }, { nom: 'desired saving at the start', col: C.s2, tirets: true }, { nom: 'investment and public deficit', col: C.s3 }]);
      var tx = '<span><em>Income</em> ' + fr(Y0, 0) + ' → <b>' + (bon ? fr(Y1, 0) : 'collapse') + '</b></span>' + (bon ? '<span><em>Realised saving</em> ' + fr(S0, 0) + ' → <b>' + fr(S1(Y1), 1) + '</b></span>' : '') + '<span><em>Multiplier</em> <b>' + fr(1 / (s - v.i), 1) + '</b></span>';
      var reg = v.d === 0 ? 'At the start, the saving desired by households is equal to investment plus the public deficit.'
        : (v.i < 0.005 ? 'Households want to save ' + fr(v.d, 0) + ' more, but the expenditure that they cut was the income of other households: income falls until total saving returns to its initial level. The individual effort is cancelled out by the fall in incomes.'
          : 'Investment falls with income: total saving ends up below its starting level. Individual virtue produces collective impoverishment.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' This result assumes fixed prices and a fixed interest rate: if the interest rate falls and boosts investment, the paradox is attenuated.</span>');
      R.survol([{ nom: 'desired saving', f: S1, col: C.s1, fv: function (y) { return fr(y, 1); } }, { nom: 'investment and deficit', f: I, col: C.s3, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return 'income ' + fr(x, 0); } });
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
      { k: 'a', lab: 'First year', min: 1960, max: 2021, step: 1, val: p.a || 1960, f: function (x) { return String(x); } },
      { k: 'n', lab: 'Number of years', min: 5, max: 30, step: 1, val: p.n || 10, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var i0 = v.a - 1960, i1 = Math.min(65, i0 + v.n - 1), U = USA.u.slice(i0, i1 + 1), P = USA.pi.slice(i0, i1 + 1), m = moindres(U, P), fin = 1960 + i1;
      var R = Repere(cad.hote, { x0: 3, x1: 10, y0: -1, y1: 15, H: p.H || 420, lx: 'unemployment rate, in %', ly: 'inflation, in %', aria: 'Inflation and unemployment in the United States, year by year' });
      USA.u.forEach(function (x, i) { if (i < i0 || i > i1) R.point(x, USA.pi[i], C.grille, 3); });
      R.courbe(function (x) { return m.a + m.b * x; }, Math.min.apply(null, U), Math.max.apply(null, U), { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, 2);
      R.chemin(U.map(function (x, i) { return [x, P[i]]; }), { stroke: C.s1, 'stroke-width': 1.6, 'stroke-opacity': 0.7 });
      var poses = [], ordre = U.map(function (x, i) { return i; }); ordre.sort(function (i, j) { return (i === 0 || i === U.length - 1 ? 0 : 1) - (j === 0 || j === U.length - 1 ? 0 : 1) || i - j; });
      U.forEach(function (x, i) { R.point(x, P[i], C.s1, i === 0 || i === U.length - 1 ? 5.5 : 4); });
      ordre.forEach(function (i) {
        var px = R.X(U[i]), py = R.Y(P[i]);
        if (poses.every(function (q) { return Math.abs(q[0] - px) > 42 || Math.abs(q[1] - py) > 17; })) { poses.push([px, py]); R.etiquette(U[i], P[i], String(v.a + i), { dx: 7, dy: -6, taille: 11.5, col: C.s1 }); }
      });
      cad.legende([{ nom: v.a + ' to ' + fin, col: C.s1 }, { nom: 'fitted line', col: C.s3, tirets: true }, { nom: 'other years', col: '#CFC6B4' }]);
      var tx = '<span><em>From ' + v.a + ' to ' + fin + ', correlation</em> <b>' + signe(m.r, 2) + '</b></span><span><em>Slope</em> <b>' + signe(m.b, 2) + '</b> points of inflation per point of unemployment</span>';
      var reg = m.r < -0.6 ? 'Inflation and unemployment change in opposite directions: the trade-off seems stable, and the period seems to vindicate the Phillips curve.'
        : (m.r > 0.2 ? 'Inflation and unemployment rise or fall together: this is stagflation, which the original Phillips curve does not explain.' : 'No clear relationship appears: inflation expectations and supply shocks shift the curve from one year to the next.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Slide the first year from 1960 to 1970 to see the relationship disappear.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- règle de Taylor (1.2.1.2) ---------- */
  G.taylor = function (zone, p) {
    var cad = Cadre(zone), per = p.per || '1983-2007';
    cad.choix('Years observed', [['1960-1979', '1960 to 1979'], ['1980-1986', '1980 to 1986'], ['1983-2007', '1983 to 2007'], ['2008-2021', '2008 to 2021'], ['2022-2025', '2022 to 2025']], per, function (x) { G.taylor(zone, Object.assign({}, p, { per: x })); });
    var v = cad.curseurs([
      { k: 'a', lab: 'Response to inflation $φ_{π}', min: 0.5, max: 2.5, step: 0.1, val: 1.5, f: function (x) { return fr(x, 1); } },
      { k: 'b', lab: 'Response to activity $φ_{y}', min: 0, max: 1, step: 0.1, val: 0.5, f: function (x) { return fr(x, 1); } },
      { k: 'y', lab: 'Output gap $y', min: -6, max: 4, step: 0.5, val: 0, f: function (x) { return signe(x, 1) + '%'; } },
      { k: 'r', lab: 'Neutral real rate $r^{*}', min: 0, max: 3, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'c', lab: 'Inflation target $π^{*}', min: 0, max: 4, step: 0.5, val: 2, f: function (x) { return fr(x, 1) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var reg0 = function (x) { return v.r + v.c + v.a * (x - v.c) + v.b * v.y; }, bn = per.split('-').map(Number), i0 = bn[0] - 1960, i1 = bn[1] - 1960, P = USA.pi.slice(i0, i1 + 1), F = USA.ff.slice(i0, i1 + 1), m = moindres(P, F);
      var R = Repere(cad.hote, { x0: -1, x1: 14, y0: -2, y1: 18, H: p.H || 420, lx: 'inflation, in %', ly: 'policy rate, in %', aria: 'Taylor rule and observed federal funds rate according to inflation' });
      R.segment(-1, 0, 14, 0, { stroke: C.axe, 'stroke-width': 1.2 });
      R.courbe(function (x) { return x + v.r; }, -1, 14, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }, 2);
      R.courbe(function (x) { return Math.max(0, reg0(x)); }, -1, 14, { stroke: C.s1, 'stroke-width': 2.8 }, 300);
      P.forEach(function (x, i) { R.point(x, F[i], C.s2, 4.2); }); 
      var coins = R.etroit ? [0, P.length - 1] : P.map(function (x, i) { return i; }).filter(function (i) { return i === 0 || i === P.length - 1 || F[i] === Math.max.apply(null, F) || P[i] === Math.max.apply(null, P); });
      coins.forEach(function (i) { R.etiquette(P[i], F[i], String(bn[0] + i), { dx: 7, dy: -5, taille: 11.5, col: C.s2 }); });
      cad.legende([{ nom: 'rule, with the zero bound', col: C.s1 }, { nom: 'constant real rate', col: C.gris, tirets: true }, { nom: 'observed federal funds rate', col: C.s2 }]);
      var ecart = F.reduce(function (s, y, i) { return s + y - Math.max(0, reg0(P[i])); }, 0) / F.length;
      var tx = '<span><em>Rate prescribed</em> for 5% inflation: <b>' + fr(Math.max(0, reg0(5)), 1) + '%</b></span><span><em>From ' + bn[0] + ' to ' + bn[1] + ',</em> one point of inflation goes with <b>' + signe(m.b, 1) + ' points</b> of the policy rate</span><span><em>Average deviation from the rule</em> <b>' + signe(ecart, 1) + ' points</b></span>';
      var reg = v.a <= 1 ? 'The coefficient does not exceed 1: when inflation rises, the real rate falls, which stimulates demand and sustains the rise in prices. The Taylor principle is not satisfied.'
        : 'The coefficient exceeds 1: the policy rate rises more than inflation, the real rate goes up and slows demand. The Taylor principle is satisfied.';
      if (per === '1960-1979') reg += ' Before 1980, the observed rate rises less than inflation: the real rate fell when prices were accelerating.';
      if (per === '1983-2007') reg += ' During the Great Moderation, the observed rate reacts more than one-for-one to inflation.';
      if (per === '2008-2021') reg += ' The policy rate hits the zero bound: the rule can no longer be followed when it prescribes a negative rate.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Taylor (1993) used ' + htmlMath('$φ_{π}') + ' = 1.5, ' + htmlMath('$φ_{y}') + ' = 0.5 and 2% for ' + htmlMath('$r^{*}$ and $π^{*}') + '. The observed rate also depends on activity, which the graph does not show.</span>');
      R.survol([{ nom: 'prescribed rate', f: function (x) { return Math.max(0, reg0(x)); }, col: C.s1, fv: function (y) { return fr(y, 1) + '%'; } }], { fx: function (x) { return 'inflation ' + fr(x, 1) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- coûts de menu (1.2.1.2) ---------- */
  G.menu = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'A', lab: 'Demand after the shock $A', min: 38, max: 62, step: 1, val: 44, f: function (x) { return fr(x, 0) + ' (50 at the start)'; } },
      { k: 'z', lab: 'Cost of revising the price $z', min: 0, max: 40, step: 1, val: 12, f: function (x) { return fr(x, 0); } },
      { k: 'c', lab: 'Marginal cost $c', min: 0, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var c = v.c, p0 = (50 + c) / 2, p1 = (v.A + c) / 2, P0 = function (x) { return (x - c) * Math.max(0, 50 - x); }, P1 = function (x) { return (x - c) * Math.max(0, v.A - x); };
      var perte = P1(p1) - P1(p0), garde = perte <= v.z, q1 = v.A - p1, q0 = v.A - p0, W = function (q) { return v.A * q - q * q / 2 - c * q; }, dW = W(q1) - W(q0);
      var x0 = Math.max(c, p0 - 14), x1 = p0 + 14, hi = Math.ceil(Math.max(P0(p0), P1(p1)) * 1.12 / 50) * 50;
      var R = Repere(cad.hote, { x0: x0, x1: x1, y0: 0, y1: hi, H: p.H || 400, lx: 'price $p', ly: 'firm’s profit', aria: 'Firm’s profit according to its price before and after a demand shock, menu cost' });
      R.courbe(P0, x0, x1, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, 200); R.courbe(P1, x0, x1, { stroke: C.s1, 'stroke-width': 2.8 }, 200);
      R.segment(p0, 0, p0, hi, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '3 4' }, 'annot'); R.etiquette(p0, hi, 'old price', { dx: 5, dy: 14, taille: 12, col: C.gris });
      R.segment(x0, P1(p1), x1, P1(p1), { stroke: C.s1, 'stroke-width': 1, 'stroke-dasharray': '3 4' });
      R.segment(x0, P1(p1) - v.z, x1, P1(p1) - v.z, { stroke: C.s3, 'stroke-width': 1.6, 'stroke-dasharray': '7 5' });
      R.point(p1, P1(p1), C.s1, 6); R.point(p0, P1(p0), C.encre, 5.5, true);
      cad.legende([{ nom: 'profit after the shock', col: C.s1 }, { nom: 'profit before the shock', col: C.s2, tirets: true }, { nom: 'maximum profit minus the revision cost', col: C.s3, tirets: true }]);
      var tx = '<span><em>New optimal price</em> <b>' + fr(p1, 1) + '</b>, against ' + fr(p0, 1) + '</span><span><em>Firm’s loss if it keeps its price</em> <b>' + fr(perte, 1) + '</b></span><span><em>Effect on total surplus</em> <b>' + signe(-dW, 1) + '</b></span>';
      var reg = v.A === 50 ? 'No shock: the current price is the best one.' : (garde ? 'The firm keeps its price: the loss (' + fr(perte, 1) + ') is lower than the cost of revising it (' + fr(v.z, 0) + '). Output goes from ' + fr(50 - p0, 1) + ' to ' + fr(q0, 1) + ', instead of ' + fr(q1, 1) + ' with a revised price: the demand shock has a real effect.' : 'The firm revises its price: the loss (' + fr(perte, 1) + ') exceeds the cost of revising it (' + fr(v.z, 0) + '). The demand shock acts more on the price and less on output.');
      if (garde && v.A < 50) reg += ' The loss to society is ' + fr(dW / Math.max(perte, 0.01), 0) + ' times that of the firm.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Demand: ' + htmlMath('$q$ = $A$ − $p') + '. Near its maximum, the profit curve is almost flat: a small pricing error costs very little.</span>');
      R.survol([{ nom: 'profit after the shock', f: P1, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return 'price ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Becker : probabilité et montant de la sanction (1.2.1.3) ---------- */
  G.sanction = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Expected sanction targeted $pf', min: 5, max: 60, step: 0.5, val: 13.5, f: function (x) { return eurAvant(fr(x, 2)) + ''; } },
      { k: 'p', lab: 'Probability of being punished $p', min: 0.5, max: 20, step: 0.5, val: 10, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'm', lab: 'Maximum fine $f_{max}', min: 200, max: 2000, step: 50, val: 1350, f: function (x) { return eurAvant(fr(x, 0)) + ''; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var iso = function (x) { return x <= 0 ? 9999 : 100 * v.s / x; }, f = iso(v.p), possible = f <= v.m + 0.5, po = 100 * v.s / v.m;
      var R = Repere(cad.hote, { x0: 0, x1: 20, y0: 0, y1: 2100, H: p.H || 390, lx: 'probability of being punished, in %', ly: 'amount of the fine, in euros', aria: 'Combinations of probability and fine giving the same expected sanction in Becker' });
      R.aire(function () { return 2100; }, function () { return v.m; }, 0, 20, C.pale, 0.16); R.segment(0, v.m, 20, v.m, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }); R.etiquette(20, v.m, 'maximum fine', { anchor: 'end', dy: -7, taille: 12, col: C.gris });
      R.courbe(iso, 0.2, 20, { stroke: C.s2, 'stroke-width': 2.6 }, 400);
      if (f <= 2100) { R.guide(v.p, f, null, null, C.pale); R.point(v.p, f, C.s1, 6.5); R.etiquette(v.p, f, eurAvant(fr(f, 0)) + '', { dx: 9, dy: -8, taille: 12.5, col: C.s1, gras: true }); }
      if (po <= 20) { R.point(po, v.m, C.s3, 6); R.etiquette(po, v.m, 'Becker’s optimum', { dx: 9, dy: 17, taille: 12, col: C.s3 }); }
      cad.legende([{ nom: 'same expected sanction, hence same deterrence', col: C.s2 }, { nom: 'chosen policy', col: C.s1 }, { nom: 'least costly policy', col: C.s3 }]);
      var tx = '<span><em>Fine required</em> <b>' + eurAvant(fr(f, 0)) + '</b></span><span><em>Checks relative to the optimum</em> <b>' + fr(v.p / po, 1) + ' times</b> as many</span>';
      if (v.p < po) tx = '<span><em>Fine required</em> <b>' + eurAvant(fr(f, 0)) + '</b></span>';
      var reg = !possible ? 'This fine exceeds the applicable maximum: the deterrence sought requires more frequent checks, at least a ' + fr(po, 1) + '% chance of being punished.' : (Math.abs(v.p - po) < 0.3 ? 'The fine is at its maximum and checks are reduced to a minimum: this is the least costly policy for this level of deterrence.' : 'The same deterrence can be obtained with fewer checks and a higher fine: by moving up the curve to the maximum, the state saves on checks without changing the number of offences.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' The reasoning assumes risk-neutral, well-informed individuals, and a fine with no social cost.</span>');
      R.survol([{ nom: 'fine', f: function (x) { return x < 0.6 ? null : iso(x); }, col: C.s2, fv: function (y) { return eurAvant(fr(y, 0)) + ''; } }], { fx: function (x) { return 'probability ' + fr(x, 1) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- droite des moindres carrés, variable omise (1.2.2.1) ---------- */
  G.regression = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'mco';
    cad.choix('Show', [['mco', 'Fitting a line'], ['omise', 'Correlation without causation']], mode, function (x) { G.regression(zone, { mode: x }); });
    var defs = mode === 'mco'
      ? [{ k: 'b', lab: 'Propensity to consume in the population $b', min: 0, max: 1, step: 0.05, val: 0.7, f: function (x) { return fr(x, 2); } }, { k: 's', lab: 'Dispersion of the disturbance $u', min: 1, max: 20, step: 1, val: 8, f: function (x) { return fr(x, 0); } }]
      : [{ k: 'g', lab: 'Influence of the common cause', min: 0, max: 3, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }, { k: 'b', lab: 'True effect of $x$ on $y', min: -1, max: 1, step: 0.1, val: 0, f: function (x) { return signe(x, 1); } }];
    defs.push({ k: 'n', lab: 'Number of observations $n', min: 10, max: 200, step: 10, val: mode === 'mco' ? 60 : 150, f: function (x) { return fr(x, 0); } }, { k: 'e', lab: 'Sample drawn', min: 1, max: 50, step: 1, val: mode === 'mco' ? 1 : 2, f: function (x) { return 'no. ' + x; } });
    var v = cad.curseurs(defs, dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(v.e * 97 + 13), X = [], Y = [], Z = [], i, z, x, R, m, tx, reg;
      if (mode === 'mco') {
        for (i = 0; i < v.n; i++) { x = 20 + 80 * h.u(); X.push(x); Y.push(15 + v.b * x + v.s * h.n()); }
        m = moindres(X, Y);
        R = Repere(cad.hote, { x0: 0, x1: 110, y0: 0, y1: 120, H: p.H || 400, lx: 'income $R', ly: 'consumption $C', aria: 'Scatter plot and least squares line of consumption on income' });
        X.forEach(function (a, k) { R.segment(a, Y[k], a, m.a + m.b * a, { stroke: C.pale, 'stroke-width': 1, 'stroke-opacity': 0.45 }); });
        R.courbe(function (t) { return 15 + v.b * t; }, 0, 110, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, 2); R.courbe(function (t) { return m.a + m.b * t; }, 0, 110, { stroke: C.s1, 'stroke-width': 2.8 }, 2);
        X.forEach(function (a, k) { R.point(a, Y[k], C.encre, 3.4); });
        cad.legende([{ nom: 'estimated line', col: C.s1 }, { nom: 'relationship in the population', col: C.s2, tirets: true }]);
        var q = 1.96 + 2.4 / Math.max(3, v.n - 2), b0 = m.b - q * m.et, b1 = m.b + q * m.et;
        tx = '<span><em>Estimated slope</em> <b>' + fr(m.b, 2) + '</b>, for ' + fr(v.b, 2) + ' in the population</span><span><em>95% interval</em> from ' + fr(b0, 2) + ' to ' + fr(b1, 2) + '</span><span>' + htmlMath('$R^{2}') + ' = <b>' + fr(m.r2, 2) + '</b></span>';
        reg = 'The line minimises the sum of the squared vertical deviations. ' + (b0 > 0 || b1 < 0 ? 'The interval does not contain zero: the sample makes it possible to conclude that consumption depends on income.' : 'The interval contains zero: the sample does not allow a conclusion, either because it is too small or because the disturbance is too dispersed.') + (v.b < b0 || v.b > b1 ? ' The true value is here outside the interval, which happens in about one sample in twenty.' : '');
        R.survol([{ nom: 'estimated consumption', f: function (t) { return m.a + m.b * t; }, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (t) { return 'income ' + fr(t, 0); } });
      } else {
        for (i = 0; i < v.n; i++) { z = h.n(); x = v.g * z + h.n(); Z.push(z); X.push(x); Y.push(v.g * z + v.b * x + h.n()); }
        m = moindres(X, Y);
        var ax = moindres(Z, X), ay = moindres(Z, Y), rx = X.map(function (a, k) { return a - ax.a - ax.b * Z[k]; }), ry = Y.map(function (a, k) { return a - ay.a - ay.b * Z[k]; }), net = moindres(rx, ry), L = 9;
        R = Repere(cad.hote, { x0: -L, x1: L, y0: -L, y1: L, H: p.H || 400, lx: 'variable $x', ly: 'variable $y', aria: 'Correlation between two variables that depend on a common cause' });
        R.courbe(function (t) { return m.a + m.b * t; }, -L, L, { stroke: C.s1, 'stroke-width': 2.8 }, 2);
        X.forEach(function (a, k) { R.point(a, Y[k], Z[k] > 0.43 ? C.s3 : (Z[k] < -0.43 ? C.s2 : C.pale), 3.8); });
        cad.legende([{ nom: 'line estimated without the common cause', col: C.s1 }, { nom: 'weak common cause', col: C.s2 }, { nom: 'medium', col: C.pale }, { nom: 'strong', col: C.s3 }]);
        tx = '<span><em>Correlation between</em> ' + htmlMath('$x$ and $y') + ': <b>' + signe(m.r, 2) + '</b></span><span><em>Slope without the common cause</em> <b>' + signe(m.b, 2) + '</b></span><span><em>Slope for a given common cause</em> <b>' + signe(net.b, 2) + '</b>, for a true effect of ' + signe(v.b, 1) + '</span>';
        reg = v.g > 0.8 && Math.abs(v.b) < 0.05 ? 'The two variables are linked without either acting on the other: they both depend on the same cause. For a given common cause, the relationship disappears, apart from sampling variation.' : (Math.abs(m.b - v.b) > 0.25 ? 'The omitted common cause distorts the slope: it attributes to ' + htmlMath('$x') + ' an effect that is not its own. Taking it into account, we find the true effect again.' : 'The common cause plays little part: the estimated slope is close to the true effect.');
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Simulated data.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Boudon : effet cumulatif des bifurcations (1.2.3.1) ---------- */
  G.bifurcations = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'h', lab: 'Continuation at each stage, advantaged origin $p_{h}', min: 60, max: 100, step: 1, val: 90, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'l', lab: 'Continuation at each stage, modest origin $p_{ℓ}', min: 40, max: 100, step: 1, val: 70, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'k', lab: 'Number of selection stages $k', min: 1, max: 10, step: 1, val: 4, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var N = 10, A = [], B = [], j; for (j = 0; j <= N; j++) { A.push([j, 100 * Math.pow(v.h / 100, j)]); B.push([j, 100 * Math.pow(v.l / 100, j)]); }
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: 105, yt: [0, 20, 40, 60, 80, 100], H: p.H || 380, lx: 'selection stages passed', ly: 'pupils still in education, in %', xt: R0(), aria: 'Share of pupils continuing their studies according to social origin and number of stages' });
      R.aire(function (x) { return 100 * Math.pow(v.h / 100, x); }, function (x) { return 100 * Math.pow(v.l / 100, x); }, 0, v.k, C.s3, 0.12);
      R.chemin(A, { stroke: C.s2, 'stroke-width': 2.4 }); R.chemin(B, { stroke: C.s1, 'stroke-width': 2.4 });
      A.forEach(function (q) { R.point(q[0], q[1], C.s2, q[0] === v.k ? 6.5 : 3.4); }); B.forEach(function (q) { R.point(q[0], q[1], C.s1, q[0] === v.k ? 6.5 : 3.4); });
      var a = A[v.k][1], b = B[v.k][1]; R.etiquette(v.k, a, fr(a, 0) + '%', { dx: 8, dy: -9, taille: 12.5, col: C.s2, gras: true }); R.etiquette(v.k, b, fr(b, 0) + '%', { dx: 8, dy: -9, taille: 12.5, col: C.s1, gras: true });
      cad.legende([{ nom: 'advantaged origin', col: C.s2 }, { nom: 'modest origin', col: C.s1 }]);
      var r1 = v.h / v.l, tx = '<span><em>Odds ratio at each stage</em> <b>' + fr(r1, 2) + '</b></span><span><em>Ratio after ' + v.k + ' stage' + (v.k !== 1 ? 's' : '') + '</em> <b>' + fr(a / b, 1) + '</b></span><span><em>Gap</em> ' + fr(a - b, 0) + ' points</span>';
      var reg = Math.abs(v.h - v.l) < 0.5 ? 'With identical results, the two groups make the same choices: origin no longer plays any role in selection.' : (v.h < v.l ? 'Here pupils of modest origin continue more often: the inequality is reversed and accumulates in the same way.' : 'A modest gap at each decision is multiplied from stage to stage. Longer studies may therefore increase the final inequality, even if the gap at each stage narrows.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Try 75% and six stages instead of 70% and four: the final ratio increases. Illustrative values.</span>');
      R.survol([{ nom: 'advantaged origin', f: function (x) { return A[Math.round(x)][1]; }, col: C.s2, fv: function (y) { return fr(y, 0) + '%'; } }, { nom: 'modest origin', f: function (x) { return B[Math.round(x)][1]; }, col: C.s1, fv: function (y) { return fr(y, 0) + '%'; } }], { pas: 1, fx: function (x) { return fr(x, 0) + ' stage' + (x !== 1 ? 's' : ''); } });
    }
    function R0() { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- destinées sociales, France, 2023 (1.2.3.3) ---------- */
  G.mobilite = function (zone, p) {
    var cad = Cadre(zone), sx = p.sx || 'h', o1 = p.o1 === undefined ? 2 : +p.o1, o2 = p.o2 === undefined ? 5 : +p.o2;
    var T = p[sx], noms = sx === 'h' ? ['farmer', 'craftsman, shopkeeper, company head', 'manager', 'intermediate occupation', 'skilled white-collar or manual worker', 'low-skilled white-collar or manual worker'] : ['farmer', 'craftswoman, shopkeeper, company head', 'manager', 'intermediate occupation', 'skilled white-collar or manual worker', 'low-skilled white-collar or manual worker'];
    var re = function (x) { return function (val) { var q = { sx: sx, o1: o1, o2: o2 }; q[x] = val; G.mobilite(zone, Object.assign({}, p, q)); }; }, opt = noms.map(function (n, i) { return [String(i), n]; });
    cad.choix('Second origin', opt, String(o2), re('o2')); cad.choix('First origin', opt, String(o1), re('o1')); cad.choix('Population', [['h', 'Men, by their father'], ['f', 'Women, by their mother']], sx, re('sx'));
    function dessiner() {
      cad.vider();
      var court = ['Farmer', 'Self-emp.', 'Manager', 'Interm.', 'Skilled', 'Low sk.', 'All'];
      var R = Repere(cad.hote, { x0: 0, x1: 7, y0: 0, y1: 100, H: p.H || 430, d: 10, lx: sx === 'h' ? 'father’s category' : 'mother’s category', ly: sx === 'h' ? 'sons’ category, in %' : 'daughters’ category, in %', xt: [], yt: [0, 20, 40, 60, 80, 100], aria: 'Distribution of children according to their social category and that of their parent, France, 2023' });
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
      var enf = sx === 'h' ? 'sons' : 'daughters', par = sx === 'h' ? 'father: ' : 'mother: ', tx = '<span><em>Became managers</em> ' + a[2].toFixed(1) + '% of ' + enf + ' with ' + par + noms[o1] + ', ' + b[2].toFixed(1) + '% of ' + enf + ' with ' + par + noms[o2] + '</span><span><em>Odds ratio,</em> manager rather than white-collar or manual worker: <b>' + fr(rc, 1) + '</b></span>';
      if (sx === 'f') tx = tx.replace('Became', 'Became').replace('white-collar or manual worker:', 'white-collar or manual worker:');
      var reg = o1 === o2 ? 'Choose two different origins to compare their chances.' : (Math.abs(Math.log(rc)) < 0.2 ? 'The two origins offer almost the same chances of access to managerial positions.' : 'For a given structure of jobs, the relative chances of becoming a manager rather than a white-collar or manual worker are ' + fr(rc > 1 ? rc : 1 / rc, 1) + ' times as high for the ' + (rc > 1 ? 'first' : 'second') + ' origin. A ratio of 1 would signal a perfectly fluid society.');
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Each column breaks down 100 ' + (sx === 'h' ? 'sons' : 'daughters') + ' of the same origin; the last one covers the whole population.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- composer des taux, croître à taux constant (1.3.2.6) ---------- */
  G.taux = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'compose';
    cad.choix('Show', [['compose', 'Two successive changes'], ['constant', 'Growth at a constant rate']], mode, function (x) { G.taux(zone, { mode: x }); });
    var pc = function (x) { return signe(x, Math.abs(x % 1) > 0.01 ? 1 : 0) + '%'; };
    var v = cad.curseurs(mode === 'compose' ? [{ k: 'a', lab: 'First change $t_{1}', min: -50, max: 100, step: 1, val: 10, f: pc }, { k: 'b', lab: 'Second change $t_{2}', min: -50, max: 100, step: 1, val: -10, f: pc }]
      : [{ k: 'g', lab: 'Annual growth $g', min: 0.5, max: 10, step: 0.5, val: 2, f: pc }, { k: 'h', lab: 'Growth used for comparison', min: 0.5, max: 10, step: 0.5, val: 1, f: pc }, { k: 'n', lab: 'Number of years $n', min: 5, max: 100, step: 5, val: 50, f: function (x) { return fr(x, 0); } }], dessiner);
    function dessiner() {
      cad.vider(); var R, tx, reg;
      if (mode === 'compose') {
        var V1 = 100 * (1 + v.a / 100), V2 = V1 * (1 + v.b / 100), g = 100 * (Math.sqrt(V2 / 100) - 1), hi = Math.max(140, Math.ceil(Math.max(V1, V2, 100) / 20) * 20 + 10);
        R = Repere(cad.hote, { x0: 0, x1: 2, y0: 0, y1: hi, H: p.H || 370, lx: 'periods', ly: 'index, 100 at the start', xt: [0, 1, 2], aria: 'Compounding two successive rates of change' });
        R.segment(0, 100, 2, 100, { stroke: C.gris, 'stroke-width': 1.1, 'stroke-dasharray': '4 4' });
        R.courbe(function (x) { return 100 * Math.pow(1 + g / 100, x); }, 0, 2, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, 60); R.chemin([[0, 100], [1, V1], [2, V2]], { stroke: C.s1, 'stroke-width': 2.8 });
        R.point(0, 100, C.gris, 5); R.point(1, V1, C.s1, 5.5); R.point(2, V2, C.s1, 6.5); R.etiquette(1, V1, fr(V1, 1), { dx: 0, dy: -10, anchor: 'middle', taille: 13, col: C.s1 }); R.etiquette(2, V2, fr(V2, 1), { dx: -8, dy: V2 > V1 ? -10 : 20, anchor: 'end', taille: 13, col: C.s1, gras: true });
        cad.legende([{ nom: 'observed change', col: C.s1 }, { nom: 'change at the average rate', col: C.s2, tirets: true }]);
        tx = '<span><em>Total change</em> <b>' + signe(V2 - 100, 1) + '%</b></span><span><em>Sum of the two rates</em> ' + signe(v.a + v.b, 0) + '%</span><span><em>Average rate per period</em> <b>' + signe(g, 2) + '%</b>, against ' + signe((v.a + v.b) / 2, 1) + '% for the mean of the rates</span>';
        reg = 'Multiplying factors are multiplied together: ' + fr(1 + v.a / 100, 2) + ' × ' + fr(1 + v.b / 100, 2) + ' = ' + fr(V2 / 100, 3) + '. ' + (v.a === 0 && v.b === 0 ? '' : (Math.abs(V2 - 100 - v.a - v.b) < 0.05 ? 'The error is negligible here.' : 'Adding up the rates leads to an error of ' + fr(Math.abs(V2 - 100 - v.a - v.b), 1) + ' point' + (Math.abs(V2 - 100 - v.a - v.b) !== 1 ? 's' : '') + ', equal to the product of the two rates.'));
        if (v.b !== 0 && v.a !== 0 && Math.abs(v.a + v.b) < 0.5) reg += ' A fall of the same rate never offsets a rise: it applies to a higher value.';
      } else {
        var f = function (x) { return 100 * Math.pow(1 + v.g / 100, x); }, k = function (x) { return 100 * Math.pow(1 + v.h / 100, x); }, D = Math.log(2) / Math.log(1 + v.g / 100), top = Math.max(f(v.n), k(v.n)) * 1.08;
        R = Repere(cad.hote, { x0: 0, x1: v.n, y0: 0, y1: Math.max(220, top), H: p.H || 370, lx: 'years', ly: 'index, 100 at the start', aria: 'Growth at a constant rate and doubling time' });
        R.courbe(k, 0, v.n, { stroke: C.s2, 'stroke-width': 2 }, 100); R.courbe(f, 0, v.n, { stroke: C.s1, 'stroke-width': 2.8 }, 100);
        if (D <= v.n) { R.guide(D, 200, null, null, C.pale); R.point(D, 200, C.s3, 6); R.etiquette(D, 200, 'doubling', { dx: 9, dy: 17, taille: 12.5, col: C.s3 }); }
        cad.legende([{ nom: 'growth of ' + pc(v.g), col: C.s1 }, { nom: 'growth of ' + pc(v.h), col: C.s2 }]);
        tx = '<span><em>After ' + v.n + ' years</em> ' + fr(f(v.n), 0) + ' against ' + fr(k(v.n), 0) + '</span><span><em>Doubling time</em> <b>' + fr(D, 1) + ' years</b>; rule of 70: ' + fr(70 / v.g, 0) + ' years</span>';
        reg = 'Growth applies each year to a higher level: the curve is exponential, and ' + (Math.abs(v.g - v.h) < 0.01 ? 'two equal rates give the same path.' : 'a gap of ' + fr(Math.abs(v.g - v.h), 1) + ' points leads, in ' + v.n + ' years, to a level ' + fr(Math.max(f(v.n), k(v.n)) / Math.min(f(v.n), k(v.n)), 1) + ' times as high.') + (v.g > 7 ? ' The rule of 70 becomes less accurate when the rate is high.' : '');
        R.survol([{ nom: 'first rate', f: f, col: C.s1, fv: function (y) { return fr(y, 0); } }, { nom: 'comparison', f: k, col: C.s2, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'year ' + fr(x, 0); } });
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- indices de Laspeyres, de Paasche et de Fisher (1.3.2.6) ---------- */
  G.indices = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'p1', lab: 'Price of good 1 at date 1 (10 at the start)', min: 5, max: 20, step: 1, val: 12, f: function (x) { return fr(x, 0); } },
      { k: 'q1', lab: 'Quantity of good 1 (5 at the start)', min: 1, max: 10, step: 1, val: 5, f: function (x) { return fr(x, 0); } },
      { k: 'p2', lab: 'Price of good 2 at date 1 (20 at the start)', min: 10, max: 40, step: 1, val: 20, f: function (x) { return fr(x, 0); } },
      { k: 'q2', lab: 'Quantity of good 2 (5 at the start)', min: 1, max: 10, step: 1, val: 6, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var V00 = 150, V01 = 10 * v.q1 + 20 * v.q2, V10 = 5 * v.p1 + 5 * v.p2, V11 = v.p1 * v.q1 + v.p2 * v.q2, Lq = V01 / V00, Pq = V11 / V10, Lp = V10 / V00, Pp = V11 / V01, Fq = Math.sqrt(Lq * Pq), Fp = Math.sqrt(Lp * Pp), I = V11 / V00;
      var t = [Lq, Pq, Lp, Pp, I, 1], lo = Math.floor(Math.min.apply(null, t) * 10 - 0.5) / 10, hi = Math.ceil(Math.max.apply(null, t) * 10 + 0.5) / 10;
      var R = Repere(cad.hote, { x0: lo, x1: hi, y0: 0, y1: 3.4, g: 64, H: p.H || 300, lx: 'index, 1 at the start', yt: [0.7, 1.7, 2.7], fy: function (y) { return ['prices', 'volume', 'value'][Math.round(y - 0.7)]; }, aria: 'Laspeyres, Paasche and Fisher price, volume and value indices' });
      R.segment(1, 0, 1, 3.4, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      [[0.7, Lp, Pp, Fp], [1.7, Lq, Pq, Fq]].forEach(function (r) { R.segment(Math.min(r[1], r[2]), r[0], Math.max(r[1], r[2]), r[0], { stroke: C.pale, 'stroke-width': 3 }); R.point(r[3], r[0], C.s3, 5); R.point(r[1], r[0], C.s2, 6.5); R.point(r[2], r[0], C.s1, 6.5); });
      R.point(I, 2.7, C.encre, 6.5); R.etiquette(I, 2.7, fr(I, 2), { dx: 11, dy: 4, taille: 13, gras: true });
      cad.legende([{ nom: 'Laspeyres (starting weights)', col: C.s2 }, { nom: 'Paasche (final weights)', col: C.s1 }, { nom: 'Fisher', col: C.s3 }]);
      var F3 = function (x) { return fr(x, 3); }, tx = '<span><em>Prices</em> Laspeyres <b>' + F3(Lp) + '</b>, Paasche <b>' + F3(Pp) + '</b>, Fisher ' + F3(Fp) + '</span><span><em>Volume</em> Laspeyres <b>' + F3(Lq) + '</b>, Paasche <b>' + F3(Pq) + '</b>, Fisher ' + F3(Fq) + '</span><span><em>Value</em> ' + F3(Lq) + ' × ' + F3(Pp) + ' = ' + F3(Pq) + ' × ' + F3(Lp) + ' = <b>' + F3(I) + '</b></span>';
      var reg = Math.abs(Lp - Pp) < 0.0005 ? 'The Laspeyres and Paasche indices coincide: prices or quantities have changed in the same proportions.'
        : (Lp > Pp ? 'The Laspeyres price index exceeds that of Paasche: buyers have switched to the good that has become relatively cheaper, which the starting weights ignore. It then overestimates the rise in the cost of living.' : 'The Laspeyres price index is lower than that of Paasche: consumption of the good that has become relatively more expensive has increased, for example because tastes or incomes have changed.');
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
        el('title', {}, re).textContent = d.nom + ': ' + noms[j] + ', ' + fmt(x, dec);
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
    cad.choix('Period', [['0', 'All years']].concat(p.periodes.map(function (q) { return [String(q[0]), q[0] + '-' + q[1]]; })), per, function (x) { per = x; dessiner(); });
    cad.choix('Show', [['v1', 'Public debt'], ['v2', 'Expenditure and revenue']], vue, function (x) { vue = x; dessiner(); });
    function lire(L, a0) { return function (x) { var i = Math.round(x) - a0; return i < 0 || i >= L.length ? null : L[i]; }; }
    function droite(L, a0) { return function (x) { var i = Math.max(0, Math.min(L.length - 1, x - a0)), k = Math.min(L.length - 2, Math.floor(i)); return L[k] + (i - k) * (L[k + 1] - L[k]); }; }
    function dessiner() {
      cad.vider();
      var q = p.periodes.filter(function (z) { return String(z[0]) === per; })[0], pc = function (x) { return fr(x, 1) + '%'; }, an = function (x) { return String(Math.round(x)); }, R, tx, reg;
      var a0 = vue === 'v1' ? p.debut : d2, xt = []; for (var t = Math.ceil(a0 / 5) * 5; t <= fin; t += (cad.hote.clientWidth || 640) < 460 ? 10 : 5) xt.push(t);
      var a = q ? Math.max(a0, q[0]) : a0, b = q ? q[1] : fin, vide = q && q[1] <= a0; if (vide) { a = a0; b = fin; }
      if (vue === 'v1') {
        R = Repere(cad.hote, { x0: a0, x1: fin + 1.5, y0: 0, y1: 130, H: p.H || 360, xt: xt, fx: an, yt: [0, 20, 40, 60, 80, 100, 120], ly: 'public debt, % of GDP', aria: 'French public debt as a percentage of GDP, 1978 to 2025' });
        var D = droite(p.dette, a0), L = lire(p.dette, a0), da = L(a), db = L(b);
        R.aire(D, function () { return 0; }, a, b, C.s1, q ? 0.16 : 0.07);
        R.segment(a0, 60, fin, 60, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }); R.etiquette(a0, 60, 'European threshold of 60%', { dx: 8, dy: -6, taille: 12, col: C.gris });
        R.chemin(p.dette.map(function (y, i) { return [a0 + i, y]; }), { stroke: C.s1, 'stroke-width': 2.6 });
        R.point(a, da, C.s1, 5); R.point(b, db, C.s1, 5);
        R.etiquette(a, da, pc(da), { dx: q ? -8 : 4, dy: -10, anchor: q ? 'end' : 'start', gras: true, taille: 12.5 }); R.etiquette(b, db, pc(db), { dx: -8, dy: -10, anchor: 'end', gras: true, taille: 12.5 });
        cad.legende([]);
        R.survol([{ nom: 'public debt', f: L, col: C.s1, fv: pc }], { pas: 1, fx: an });
        var pic = null; for (t = a + 1; t <= b; t++) if (pic === null || L(t) - L(t - 1) > L(pic) - L(pic - 1)) pic = t;
        tx = '<span><em>' + a + '</em> <b>' + pc(da) + '</b></span><span><em>' + b + '</em> <b>' + pc(db) + '</b></span><span><em>Change</em> <b>' + signe(db - da, 1) + ' points of GDP</b></span><span><em>Largest annual increase</em> <b>' + signe(L(pic) - L(pic - 1), 1) + ' points</b> in ' + pic + '</span>';
        reg = 'Consolidated gross debt of general government at the end of each year, as defined in the Maastricht Treaty.';
      } else {
        R = Repere(cad.hote, { x0: a0, x1: fin + 1.5, y0: 48, y1: 64, H: p.H || 360, xt: xt, fx: an, yt: [48, 52, 56, 60, 64], ly: '% of GDP (the axis starts at 48)', aria: 'French public expenditure and revenue as a percentage of GDP, 1995 to 2025' });
        var Fd = droite(p.dep, a0), Fr = droite(p.rec, a0), Ld = lire(p.dep, a0), Lr = lire(p.rec, a0), Ls = lire(p.solde, a0), som = 0, n = 0, pire = a;
        R.aire(Fd, Fr, a, b, C.s3, 0.24);
        R.chemin(p.dep.map(function (y, i) { return [a0 + i, y]; }), { stroke: C.s1, 'stroke-width': 2.6 });
        R.chemin(p.rec.map(function (y, i) { return [a0 + i, y]; }), { stroke: C.s2, 'stroke-width': 2.6 });
        R.point(b, Ld(b), C.s1, 5); R.point(b, Lr(b), C.s2, 5);
        for (t = a; t <= b; t++) { som += Ls(t); n++; if (Ls(t) < Ls(pire)) pire = t; }
        cad.legende([{ nom: 'public expenditure', col: C.s1 }, { nom: 'public revenue', col: C.s2 }, { nom: 'deficit', col: C.s3 }]);
        R.survol([{ nom: 'expenditure', f: Ld, col: C.s1, fv: pc }, { nom: 'revenue', f: Lr, col: C.s2, fv: pc }], { pas: 1, fx: an });
        tx = '<span><em>Average deficit, ' + a + '-' + b + '</em> <b>' + fr(-som / n, 1) + '% of GDP</b></span><span><em>Highest deficit</em> <b>' + pc(-Ls(pire)) + '</b> in ' + pire + '</span><span><em>Deficit in ' + b + '</em> <b>' + pc(-Ls(b)) + '</b></span>';
        reg = (vide ? 'This series starts in 1995. ' : '') + 'The area between the two curves represents the deficit: it has never disappeared since 1995.';
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.detteCauses = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1';
    cad.choix('Show', [['v1', 'The “snowball” effect'], ['v2', 'Interest and growth separately']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var net = vue === 'v1', cols = net ? [C.s1, C.s3, '#8A8378'] : [C.s1, C.s3, C.s2, '#8A8378'];
      var noms = net ? ['deficits excluding interest', 'interest minus growth', 'other transactions'] : ['deficits excluding interest', 'interest paid', 'nominal GDP growth', 'other transactions'];
      var D = p.val.map(function (v, i) { return { nom: p.per[i][0] + '-' + p.per[i][1], v: net ? [v[0], v[1] + v[2], v[3]] : v.slice(0, 4), tot: v[4] }; });
      var haut = 0, bas = 0; D.forEach(function (d) { var a = 0, b = 0; d.v.forEach(function (x) { if (x > 0) a += x; else b += x; }); haut = Math.max(haut, a); bas = Math.min(bas, b); });
      var R = Repere(cad.hote, { x0: 0, x1: D.length, y0: Math.floor(bas / 5) * 5, y1: Math.ceil(haut / 5) * 5, H: p.H || 380, d: 12, xt: [], ly: 'change in debt, in points of GDP', aria: 'Causes of the change in public debt, by period' });
      piles(R, D, cols, noms, R.etroit ? 0.13 : 0.2, 1);
      sousColonnes(R, D.map(function (d) { return d.nom; }));
      cad.legende(noms.map(function (n, j) { return { nom: n, col: cols[j] }; }).concat([{ nom: 'total change', col: C.encre }]));
      cad.cotes(D.map(function (d) { return '<span><em>' + d.nom + '</em> <b>' + signe(d.tot, 1) + '</b></span>'; }).join('') + '<span class="gc-regime">' + (net ? 'When nominal GDP growth exceeds the apparent interest rate, the “interest minus growth” term is negative and lowers the ratio, as from 2019 to 2025.' : 'Interest always increases debt; nominal growth always reduces it as a proportion of GDP, except in a recession.') + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.hausseTaux = function (zone, p) {
    var cad = Cadre(zone), v = cad.curseurs([{ k: 'd', lab: 'Increase in all interest rates', min: 0.25, max: 3, step: 0.25, val: 1, f: function (x) { return fr(x, 2) + (x >= 2 || (x !== 1 && anglais()) ? ' points' : ' point'); } }], dessiner);
    function dessiner() {
      cad.vider();
      var N = p.an.length, m = 0.2, R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: 60, H: p.H || 330, d: 12, xt: [], yt: [0, 10, 20, 30, 40, 50, 60], ly: 'additional annual cost, in billion euros', aria: 'Additional annual cost to central government of a rise in interest rates, from the first to the fifth year' });
      var cum = 0;
      p.an.forEach(function (c, i) {
        var y = c * v.d, est = i === 2 || i === 3; cum += y;
        el('rect', { x: R.X(i + m), y: R.Y(y), width: R.X(i + 1 - m) - R.X(i + m), height: R.Y(0) - R.Y(y), fill: C.s1, 'fill-opacity': est ? 0.45 : 1, rx: 2 }, R.svg);
        R.etiquette(i + 0.5, y, fr(y, 1), { anchor: 'middle', dy: -7, gras: true, taille: 12.5 });
      });
      sousColonnes(R, p.an.map(function (c, i) { return R.etroit ? ['year ' + (i + 1)] : ['year ' + (i + 1)]; }));
      cad.legende([{ nom: 'official estimate', col: C.s1 }, { nom: 'interpolated years', col: '#CB8E97' }]);
      var y5 = p.an[N - 1] * v.d;
      cad.cotes('<span><em>First year</em> <b>' + fr(p.an[0] * v.d, 1) + ' billion euros</b></span><span><em>Fifth year</em> <b>' + fr(y5, 1) + ' billion</b>, or ' + fr(100 * y5 / p.ref, 0) + '% of the 2025 debt interest bill</span><span class="gc-regime">The cost rises from year to year, because only maturing securities and new borrowing are issued at the higher rate.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.milleEuros = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1', uni = 'u1';
    cad.choix('Unit', [['u1', 'Per 1,000 euros'], ['u2', 'In billion euros']], uni, function (x) { uni = x; dessiner(); });
    cad.choix('Show', [['v1', 'Where public money goes'], ['v2', 'Where public money comes from']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var L = vue === 'v1' ? p.dep : p.rec, W = Math.round(Math.min(720, Math.max(300, cad.hote.clientWidth || 640))), etroit = W < 520, h = etroit ? 37 : 25, g = etroit ? 0 : 292, H = L.length * h + 6, max = L[0][1];
      var f = uni === 'u1' ? function (x) { return fr(1000 * x / p.total, 0); } : function (x) { return fr(x, 1); };
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': vue === 'v1' ? 'Breakdown of public expenditure' : 'Breakdown of public revenue and borrowing', 'font-family': SANS }, cad.hote);
      svg.style.display = 'block';
      L.forEach(function (q, i) {
        var y = i * h + 4, l = (W - g - 58) * q[1] / max, emp = vue === 'v2' && i === p.emprunt;
        var t = el('text', etroit ? { x: 0, y: y + 11, 'font-size': 12.5, fill: C.encre } : { x: g - 10, y: y + 14, 'text-anchor': 'end', 'font-size': 13, fill: C.encre }, svg); t.textContent = q[0];
        el('rect', { x: g, y: y + (etroit ? 16 : 2), width: Math.max(2, l), height: etroit ? 13 : 17, fill: vue === 'v1' ? C.s1 : (emp ? C.s3 : C.s2), rx: 2 }, svg);
        var n = el('text', { x: g + l + 7, y: y + (etroit ? 27 : 15), 'font-size': 12.5, 'font-weight': 600, fill: C.encre }, svg); n.textContent = f(q[1]);
      });
      cad.legende(vue === 'v1' ? [] : [{ nom: 'revenue', col: C.s2 }, { nom: 'borrowing', col: C.s3 }]);
      cad.cotes('<span><em>Total public expenditure in 2025</em> <b>' + mil(p.total, 1) + ' billion euros</b></span><span class="gc-regime">' + (vue === 'v1' ? 'All general government is included: central government, local authorities and social security.' : 'The contributions of the State as an employer are an accounting entry: the State pays them to itself to finance the pensions of its staff. Borrowing corresponds to the deficit for the year.') + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.avantApres = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1';
    cad.choix('Show', [['v1', 'Before and after transfers'], ['v2', 'The gain or loss of each group']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var N = p.noms.length, v1 = vue === 'v1', net = p.av.map(function (x, i) { return p.ap[i] - x; });
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: v1 ? 0 : -65, y1: v1 ? 165 : 35, H: p.H || 370, d: 12, xt: [], yt: v1 ? [0, 40, 80, 120, 160] : [-60, -40, -20, 0, 20], ly: 'thousand euros per year and per consumption unit', aria: 'Extended standard of living of the five groups of households before and after transfers' });
      p.noms.forEach(function (n, i) {
        (v1 ? [[p.av[i], '#8A8378', 0.13, 0.49], [p.ap[i], C.s1, 0.51, 0.87]] : [[net[i], net[i] > 0 ? C.s2 : C.s1, 0.2, 0.8]]).forEach(function (q) {
          var y = q[0] / 1000, haut = Math.min(R.Y(0), R.Y(y));
          el('rect', { x: R.X(i + q[2]), y: haut, width: R.X(i + q[3]) - R.X(i + q[2]), height: Math.abs(R.Y(0) - R.Y(y)), fill: q[1], rx: 2 }, R.svg);
          R.etiquette(i + (q[2] + q[3]) / 2, y, v1 ? fr(y, 1) : signe(y, 1), { anchor: 'middle', dy: y >= 0 ? -6 : 16, taille: R.etroit ? 11 : 12.5, gras: !v1 || q[1] === C.s1, fond: false });
        });
      });
      if (!v1) el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(N), y2: R.Y(0), stroke: C.axe, 'stroke-width': 1.2 }, R.svg);
      sousColonnes(R, p.noms.map(function (n, i) { return [n, p.part[i] + '%']; }));
      cad.legende(v1 ? [{ nom: 'before transfers', col: '#8A8378' }, { nom: 'after transfers', col: C.s1 }] : [{ nom: 'gain', col: C.s2 }, { nom: 'loss', col: C.s1 }]);
      cad.cotes('<span><em>Ratio of well-off to poor before transfers</em> <b>' + fr(p.av[N - 1] / p.av[0], 1) + '</b></span><span><em>after transfers</em> <b>' + fr(p.ap[N - 1] / p.ap[0], 1) + '</b></span><span class="gc-regime">Below each group is its share of the population. The groups are defined relative to the median standard of living: below 60%, 60 to 90%, 90 to 120%, 120 to 180% and above 180%.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.ecartPIB = function (zone, p) {
    var cad = Cadre(zone), F = p.pays[0], c = p.pays[1][0];
    cad.choix('France compared with', p.pays.slice(1).map(function (q) { return [q[0], q[1]]; }), c, function (x) { c = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var A = p.pays.filter(function (q) { return q[0] === c; })[0], r = F[2] / A[2], k = 100 * (r - 1) / Math.log(r);
      var E = [5, 3, 4].map(function (j) { return k * Math.log(F[j] / A[j]); }), tot = 100 * (r - 1), cum = 0;
      var R = Repere(cad.hote, { x0: 0, x1: 4, y0: -35, y1: 25, H: p.H || 350, d: 12, xt: [], yt: [-30, -20, -10, 0, 10, 20], ly: 'contribution to the gap, in points', aria: 'Breakdown of the gap in GDP per capita between France and ' + A[1] });
      E.concat([tot]).forEach(function (x, i) {
        var y0 = i === 3 ? 0 : cum, y1 = y0 + x, m = 0.18; if (i < 3) cum = y1;
        el('rect', { x: R.X(i + m), y: Math.min(R.Y(y0), R.Y(y1)), width: R.X(i + 1 - m) - R.X(i + m), height: Math.max(1.5, Math.abs(R.Y(y0) - R.Y(y1))), fill: i === 3 ? C.encre : (x >= 0 ? C.s2 : C.s1), rx: 2 }, R.svg);
        if (i < 3) el('line', { x1: R.X(i + 1 - m), y1: R.Y(y1), x2: R.X(i + 1 + m), y2: R.Y(y1), stroke: C.gris, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, R.svg);
        R.etiquette(i + 0.5, x >= 0 ? Math.max(y0, y1) : Math.min(y0, y1), signe(x, 1), { anchor: 'middle', dy: x >= 0 ? -6 : 16, gras: true, taille: 13, fond: false });
      });
      el('line', { x1: R.X(0), y1: R.Y(0), x2: R.X(4), y2: R.Y(0), stroke: C.axe, 'stroke-width': 1.2 }, R.svg);
      sousColonnes(R, [['productivity', 'per hour'], ['hours', 'per job'], ['share in', 'employment'], ['total gap']], C.encre);
      cad.legende([{ nom: 'France ahead', col: C.s2 }, { nom: 'France behind', col: C.s1 }, { nom: 'gap in GDP per capita', col: C.encre }]);
      function deux(nom, j, d, u) { return '<span><em>' + nom + '</em> France <b>' + mil(F[j], d) + u + '</b>; ' + A[1] + ' <b>' + mil(A[j], d) + u + '</b></span>'; }
      cad.cotes(deux('GDP per capita (EU = 100)', 2, 1, '') + deux('Hourly productivity (EU = 100)', 5, 1, '') + deux('Hours per job and per year', 3, 0, '') + deux('Jobs per 100 inhabitants', 4, 1, '') + '<span class="gc-regime">The bars follow on from one another: each starts at the level reached by the previous one, and their sum gives the total gap, as a percentage of the comparison country’s GDP per capita.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.pisaPays = function (zone, p) {
    var cad = Cadre(zone), mat = 'm', pays = 1;
    cad.choix('Compared with', p.pays.slice(1).map(function (q, i) { return [String(i + 1), q]; }), '1', function (x) { pays = +x; dessiner(); });
    cad.choix('Subject', [['m', 'Mathematics'], ['l', 'Reading'], ['s', 'Science']], mat, function (x) { mat = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var V = p.val[mat], nF = p.pays[0], nA = p.pays[pays], T = p.cycles, n = T.length - 1, a0 = 0; while (V[0][a0] === null) a0++;
      var pe = (cad.hote.clientWidth || 640) < 460;
      var R = Repere(cad.hote, { x0: T[a0] - 0.5, x1: 2028, y0: 440, y1: 570, H: p.H || 370, xt: T.slice(a0).filter(function (t, i) { return !pe || i % 2 === 0; }), fx: function (x) { return String(x); }, yt: [440, 460, 480, 500, 520, 540, 560], ly: 'average score, in points (the axis starts at 440)', aria: 'Average PISA scores: ' + nF + ' and ' + nA });
      function pts(L) { return L.map(function (y, i) { return [T[i], y]; }).filter(function (q) { return q[1] !== null; }); }
      V.forEach(function (L, i) { if (i && i !== pays) R.chemin(pts(L), { stroke: '#D3CABA', 'stroke-width': 1 }); });
      [[pays, C.s2, 2.2], [0, C.s1, 2.8]].forEach(function (q) { R.chemin(pts(V[q[0]]), { stroke: q[1], 'stroke-width': q[2] }); pts(V[q[0]]).forEach(function (z) { R.point(z[0], z[1], q[1], 4); }); });
      var f = V[0][n], a = V[pays][n], haut = f >= a, pr = Math.abs(f - a) < 7;
      R.etiquette(T[n], f, fr(f, 0), { dx: 9, dy: pr ? (haut ? -4 : 13) : 4, gras: true, col: C.s1, taille: 13 }); R.etiquette(T[n], a, fr(a, 0), { dx: 9, dy: pr ? (haut ? 13 : -4) : 4, gras: true, col: C.s2, taille: 13 });
      cad.legende([{ nom: nF, col: C.s1 }, { nom: nA, col: C.s2 }, { nom: 'other countries', col: '#D3CABA' }]);
      function proche(x) { var m = a0; for (var i = a0; i <= n; i++) if (Math.abs(T[i] - x) < Math.abs(T[m] - x)) m = i; return m; }
      function lu(c) { return function (x) { return V[c][proche(x)]; }; }
      var pt = function (x) { return fr(x, 0) + ' points'; };
      R.survol([{ nom: nF, f: lu(0), col: C.s1, fv: pt }, { nom: nA, f: lu(pays), col: C.s2, fv: pt }], { snap: function (x) { return T[proche(x)]; }, fx: function (x) { return String(Math.round(x)); } });
      function evol(c) { var i = 0; while (V[c][i] === null) i++; return '<span><em>' + p.pays[c] + ', ' + T[i] + '-' + T[n] + '</em> <b>' + signe(V[c][n] - V[c][i], 0) + ' points</b></span>'; }
      cad.cotes(evol(0) + evol(pays) + '<span class="gc-regime">Fifteen-year-old students. The countries shown are only some of those taking part in the survey; a country missing from a cycle has no point for that year.</span>');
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
    var s = cad.choix('Step', p.et.map(function (q, i) { return [String(i), (i + 1) + '. ' + q[2]]; }), '0', function (x) { k = +x; dessiner(); });
    function dessiner() {
      cad.vider();
      var W = Math.round(Math.min(720, Math.max(300, cad.hote.clientWidth || 640))), etroit = W < 520, H = etroit ? 178 : 168, g = 12, T0 = 2, T1 = 30, X = function (m) { return g + (m - T0) / (T1 - T0) * (W - 2 * g); }, y = 92;
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': 'Calendar of the central government budget over thirty months', 'font-family': SANS }, cad.hote); svg.style.display = 'block';
      p.ph.forEach(function (q, i) {
        el('rect', { x: X(q[0]) + 1, y: y - 7, width: X(q[1]) - X(q[0]) - 2, height: 14, rx: 4, fill: COL[i], 'fill-opacity': i === p.et[k][1] ? 1 : 0.35 }, svg);
      });
      [[12, 'year N'], [24, 'year N + 1']].forEach(function (q) {
        el('line', { x1: X(q[0]), y1: y - 44, x2: X(q[0]), y2: y + 34, stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, svg);
        var t = el('text', { x: X(q[0]) + 5, y: y + 34, 'font-size': 12, fill: C.gris }, svg); t.textContent = q[1];
      });
      var t0 = el('text', { x: X(T0), y: y + 34, 'font-size': 12, fill: C.gris }, svg); t0.textContent = 'year N − 1';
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
    cad.choix('Show', [['v1', 'The resources of each group'], ['v2', 'The distribution of the debt']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      if (vue === 'v2') {
        var tot = p.dette.reduce(function (a, q) { return a + q[1]; }, 0);
        barresH(cad.hote, p.dette.map(function (q) { return [q[0], q[1], C.s1]; }), function (x) { return mil(x, 0); }, 250, 'Public debt at the end of 2025 by level of government');
        cad.legende([]);
        cad.cotes('<span><em>Public debt at the end of 2025</em> <b>' + mil(tot, 1) + ' billion euros</b></span><span><em>Central government share</em> <b>' + fr(100 * p.dette[0][1] / tot, 0) + '%</b></span><span class="gc-regime">Local authorities borrow only to invest: their share remains small.</span>');
        return;
      }
      var cols = [C.s2, '#0F8C78', '#8A8378', C.s3], noms = ['taxes and social contributions', 'transfers received', 'other revenue', 'borrowing'], N = p.adm.length;
      var R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: 900, H: p.H || 380, d: 12, xt: [], yt: [0, 200, 400, 600, 800], ly: 'billion euros', aria: 'Resources of general government in 2025' });
      piles(R, p.adm.map(function (q) { return { nom: q[0], v: q[2] }; }), cols, noms, R.etroit ? 0.16 : 0.24, 0, true);
      p.adm.forEach(function (q, i) { R.etiquette(i + 0.5, q[2].reduce(function (a, b) { return a + b; }, 0), fr(q[2].reduce(function (a, b) { return a + b; }, 0), 0), { anchor: 'middle', dy: -7, gras: true, taille: 13, fond: false }); });
      sousColonnes(R, p.adm.map(function (q) { return [].concat(q[1]); }), C.encre);
      cad.legende(noms.map(function (n, j) { return { nom: n, col: cols[j] }; }));
      cad.cotes(p.adm.map(function (q) { var s = q[2].reduce(function (a, b) { return a + b; }, 0); return '<span><em>' + q[0] + '</em> taxes and contributions <b>' + fr(100 * q[2][0] / s, 0) + '%</b> of expenditure, transfers paid to the others <b>' + fr(q[3], 1) + ' billion</b></span>'; }).join('') + '<span class="gc-regime">The height of each column equals expenditure for the year: what revenue does not cover is borrowed.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.composerBudget = function (zone, p) {
    /* p.fam : familles [nom, [[type, libellé, nature, montants, départ]]], les p.n premières rapportent, les suivantes coûtent ; p.ex : mesures qui s’excluent ; p.comp : compositions [nom, valeurs] */
    var cad = Cadre(zone), val = p.comp[0][1].map(function (L) { return L.slice(); }), maj = [], cols = [C.s2, C.s1, C.s3, '#6D4FA3', '#0B5F52', '#4FA08F'], volet = 0;
    var noms = ['expenditure and pensions', 'consumption and energy', 'household income and wealth', 'companies', 'new expenditure', 'tax cuts'];
    function lib(l, v) { return l[0] === 'an' ? fr(v, 0) + (v > 1 ? ' years' : ' year') : l[0] === 'is' || l[0] === 'pc' ? fr(v, 1) + '%' : fr(v, 1) + (v >= 2 || (v !== 1 && anglais()) ? ' points' : ' point'); }
    function un(x) { var s = fr(x, 1); return x < 0.05 ? '0' : /[.,]/.test(s) ? s : s + (anglais() ? '.0' : ',0'); }   // une décimale partout, pour aligner les colonnes
    function mrd(x) { return fr(x, 1) + (x < 2 && x > -2 ? ' billion' : ' billion'); }
    function montant(l, v) { return l[0] === 'an' ? (v ? l[3][v - 1] : 0) : l[0] === 'is' ? (v - 25) * l[3] / 8.5 : l[3] * v; }
    function mini(l) { return l[0] === 'is' ? 25 : 0; }
    var regl = zone.querySelector('.gc-reglages'), tete = document.createElement('div'), ong = document.createElement('div'), boites = [0, 1].map(function () { var b = document.createElement('div'); b.className = 'gcb-fam'; return b; });
    tete.className = 'gcb-comp'; ong.className = 'gcb-ong'; ong.setAttribute('role', 'group');
    [tete, ong, boites[0], boites[1]].forEach(function (b) { zone.insertBefore(b, regl); });
    var onglets = ['What raises money', 'What costs money'].map(function (n, i) {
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
    var v = cad.curseurs([{ k: 'm', lab: 'Fiscal multiplier', min: 0, max: 1.5, step: 0.1, val: 0.5, f: function (x) { return fr(x, 1); } }], function () { dessiner(); });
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
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': 'Amount of the measures chosen and effort to be financed', 'font-family': SANS }, cad.hote); svg.style.display = 'block';
      for (var t = 0; t <= max; t += max > 200 ? 100 : 40) { el('line', { x1: X(t), y1: 18, x2: X(t), y2: 142, stroke: C.grille, 'stroke-width': 1 }, svg); var tx = el('text', { x: X(t), y: 160, 'text-anchor': 'middle', 'font-size': 12, fill: C.gris }, svg); tx.textContent = fr(t, 0); }
      function titre(y, txt) { var o = el('text', { x: X(0), y: y, 'font-size': 13, 'font-weight': 600, fill: C.encre, stroke: C.fond, 'stroke-width': 4, 'paint-order': 'stroke' }, svg); o.textContent = txt; }
      function barre(y, L) { var x = 0; L.forEach(function (q) { if (q[0] <= 0) return; var g = X(x), w = X(x + q[0]) - g; el('rect', { x: g, y: y, width: Math.max(1, w - 2), height: 34, fill: q[1], rx: 2 }, svg); if (w > 34) { var e = el('text', { x: g + w / 2 - 1, y: y + 22, 'text-anchor': 'middle', 'font-size': 13, fill: '#fff' }, svg); e.textContent = fr(q[0], 1); } x += q[0]; }); }
      titre(14, 'Resources found: ' + mrd(gain) + ' euros'); barre(22, B.slice(0, 4).map(function (b, j) { return [b, cols[j]]; }));
      titre(82, 'Effort to be financed: ' + mrd(but) + ' euros'); barre(90, [[p.cible, C.gris], [B[4], cols[4]], [B[5], cols[5]]]);
      el('line', { x1: X(but) - 1, y1: 18, x2: X(but) - 1, y2: 142, stroke: C.encre, 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg);
      cad.legende(noms.slice(0, 4).map(function (n, j) { return { nom: n, col: cols[j] }; }).concat([{ nom: 'fiscal consolidation', col: C.gris }, { nom: noms[4], col: cols[4] }, { nom: noms[5], col: cols[5] }]));
      cad.cotes('<span><em>' + (ecart >= 0.05 ? 'Still to be found' : 'Margin above the target') + '</em> <b>' + mrd(Math.abs(ecart)) + '</b></span><span><em>Net effort, after costs</em> <b>' + mrd(brut) + ' euros</b>, or ' + fr(pib, 1) + '% of GDP</span><span><em>Share of spending cuts in the resources</em> <b>' + fr(gain ? 100 * B[0] / gain : 0, 0) + '%</b></span><span><em>Short-term activity</em> <b>' + signe(-v.m * pib, 1) + '%</b></span><span><em>Net short-term gain for the budget balance</em> <b>' + mrd(net) + '</b></span>'
        + '<span class="gc-regime">Choose the measures that raise money on one side and those that cost money on the other, or start from a ready-made combination: the first roughly corresponds to the effort envisaged for the first year. Stabilising the debt requires 126 billion euros, and every new expenditure or tax cut is added to it. These orders of magnitude, calculated for 2030 or 2035, cannot always be added together, because several measures affect the same people or overlap, and their effects on inequality are not counted.</span>');
    }
    dessiner(true); relancer(zone, function () { dessiner(true); });
  };
  G.detenteursDette = function (zone, p) {
    var cad = Cadre(zone), vue = 'v1', tot = p.det.reduce(function (a, q) { return a + q[1]; }, 0);
    cad.choix('Unit', [['v1', 'As a percentage of the debt'], ['v2', 'In billion euros']], vue, function (x) { vue = x; dessiner(); });
    function dessiner() {
      cad.vider();
      barresH(cad.hote, p.det.map(function (q, i) { return [q[0], q[1], i === 0 ? C.s1 : C.s2]; }), vue === 'v1' ? function (x) { return fr(100 * x / tot, 1) + '%'; } : function (x) { return mil(x, 1); }, 330, 'Holders of French public debt at the end of 2025');
      cad.legende([{ nom: 'non-residents', col: C.s1 }, { nom: 'residents', col: C.s2 }]);
      cad.cotes('<span><em>Public debt at the end of 2025</em> <b>' + mil(tot, 1) + ' billion euros</b></span><span class="gc-regime">The securities held by the Banque de France were bought mainly as part of euro area monetary policy. Households also hold public debt without realising it, through their life insurance contracts.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.emploiAge = function (zone, p) {
    var cad = Cadre(zone), k = 1;
    cad.choix('France compared with', p.pays.slice(1).map(function (q, i) { return [String(i + 1), q]; }), '1', function (x) { k = +x; dessiner(); });
    function dessiner() {
      cad.vider();
      var N = p.ages.length, F = p.val[0], A = p.val[k], R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: 100, H: p.H || 360, d: 12, xt: [], yt: [0, 20, 40, 60, 80, 100], ly: 'people in employment, % of the age group', aria: 'Employment rate by age in 2025: France and ' + p.pays[k] });
      p.ages.forEach(function (a, i) {
        [[F[i], C.s1, 0.13, 0.49], [A[i], C.s2, 0.51, 0.87]].forEach(function (q, j) {
          el('rect', { x: R.X(i + q[2]), y: R.Y(q[0]), width: R.X(i + q[3]) - R.X(i + q[2]), height: R.Y(0) - R.Y(q[0]), fill: q[1], rx: 2 }, R.svg);
          R.etiquette(i + (q[2] + q[3]) / 2, q[0], fr(q[0], R.etroit ? 0 : 1), { anchor: 'middle', dy: -6, taille: R.etroit ? 11 : 12.5, gras: j === 0, fond: false });
        });
      });
      sousColonnes(R, p.ages.map(function (a) { return R.etroit ? [a] : [a + ' years']; }));
      cad.legende([{ nom: p.pays[0], col: C.s1 }, { nom: p.pays[k], col: C.s2 }]);
      cad.cotes(p.ages.map(function (a, i) { return '<span><em>' + a + '</em> <b>' + signe(F[i] - A[i], 1) + '</b></span>'; }).join('') + '<span class="gc-regime">Gap between France and the country chosen, in points. The definition of employment differs slightly in France and Spain.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.coutTravail = function (zone, p) {
    var cad = Cadre(zone), eu = function (x) { return eurAvant(mil(x, 0)) + ''; };
    var v = cad.curseurs([{ k: 'w', lab: 'Gross monthly wage', min: p.smic, max: p.plafond, step: 1, val: p.smic, f: eu }], dessiner);
    function red(w) { return Math.max(0, w * (p.tmin + p.td * Math.pow(0.5 * (3 * p.ref / w - 1), 1.75))); }
    function net(w) { return w * (1 - p.sal); }
    function cout(w) { return w * (1 + p.pat) - red(w); }
    function dessiner() {
      cad.vider();
      var a = p.smic, b = p.plafond, w = v.w, brut = function (x) { return x; }, plein = function (x) { return x * (1 + p.pat); };
      var R = Repere(cad.hote, { x0: a, x1: b, y0: 0, y1: 6000, H: p.H || 380, d: 16, xt: [2000, 2500, 3000, 3500, 4000], fx: function (x) { return mil(x, 0); }, fy: function (x) { return mil(x, 0); }, lx: 'gross monthly wage, in euros', ly: 'euros per month', aria: 'From labour cost to net wage, by gross wage' });
      R.aire(net, function () { return 0; }, a, b, C.s2, 0.3); R.aire(brut, net, a, b, C.s3, 0.32); R.aire(cout, brut, a, b, C.s1, 0.3);
      R.courbe(net, a, b, { stroke: C.s2, 'stroke-width': 2.2 }); R.courbe(brut, a, b, { stroke: C.s3, 'stroke-width': 2.2 }); R.courbe(cout, a, b, { stroke: C.s1, 'stroke-width': 2.6 }); R.courbe(plein, a, b, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' });
      R.segment(w, 0, w, plein(w), { stroke: C.encre, 'stroke-width': 1.3, 'stroke-dasharray': '3 4' });
      R.point(w, net(w), C.s2, 5); R.point(w, w, C.s3, 5); R.point(w, cout(w), C.s1, 5);
      cad.legende([{ nom: 'net wage before income tax', col: C.s2 }, { nom: 'employee contributions and CSG', col: C.s3 }, { nom: 'employer contributions', col: C.s1 }, { nom: 'cost without the general reduction', col: C.gris, tirets: true }]);
      var m = 100 * (cout(w + 1) - cout(w)) / (1 - p.sal);
      cad.cotes('<span><em>Cost to the employer</em> <b>' + eu(cout(w)) + '</b></span><span><em>Net wage before income tax</em> <b>' + eu(net(w)) + '</b>, or ' + fr(100 * net(w) / cout(w), 0) + '% of the cost</span><span><em>General reduction</em> <b>' + eu(red(w)) + '</b></span><span><em>Cost of an extra 100 euros net</em> <b>' + eu(m) + '</b></span>'
        + '<span class="gc-regime">Non-managerial employee of a firm with fewer than eleven employees, scales of December 2026, occupational accident contribution assumed to be 2%, excluding the local transport levy and supplementary health cover.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.quatreMesures = function (zone, p) {
    var cad = Cadre(zone), COL = [C.s1, C.s2, C.s3, '#0F8C78'];
    function dessiner() {
      cad.vider();
      var N = p.val[0].length - 1, fin = p.debut + N, an = function (x) { return String(Math.round(x)); };
      var R = Repere(cad.hote, { x0: p.debut, x1: fin + (((cad.hote.clientWidth || 640) < 460) ? 3 : 1.6), y0: 98, y1: 120, H: p.H || 360, xt: [2013, 2016, 2019, 2022, 2025], fx: an, yt: [100, 105, 110, 115, 120], ly: 'purchasing power, 2013 = 100', aria: 'Household purchasing power from 2013 to 2025 using four measures' });
      p.val.forEach(function (L, j) {
        R.chemin(L.map(function (y, i) { return [p.debut + i, y]; }), { stroke: COL[j], 'stroke-width': 2.4 }); R.point(fin, L[N], COL[j], 4.5);
        R.etiquette(fin, L[N], signe(L[N] - 100, 1) + '%', { dx: 8, dy: 4, gras: true, col: COL[j], taille: 12.5, fond: false });
      });
      cad.legende(p.noms.map(function (n, j) { return { nom: n, col: COL[j] }; }));
      R.survol(p.noms.map(function (n, j) { return { nom: n, f: function (x) { return p.val[j][Math.max(0, Math.min(N, Math.round(x) - p.debut))]; }, col: COL[j], fv: function (y) { return fr(y, 1); } }; }), { pas: 1, fx: an });
      cad.cotes('<span class="gc-regime">The four curves start from the same disposable income and the same prices. Only the divisor changes: none, the population, consumption units or households, the number of which is growing faster than the population because they are getting smaller.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- lot 3 : séries annuelles (lignes, colonnes, colonnes empilées), colonnes groupées et rangs européens ---------- */
  var PAL = [C.s1, C.s2, C.s3, '#0F8C78', '#8A8378', '#6B4E9B'];
  G.seriesChoix = function (zone, p) {
    var cad = Cadre(zone), k = 0;
    if (p.v.length > 1) cad.choix('Show', p.v.map(function (q, i) { return ['v' + i, q.n]; }), 'v0', function (x) { k = +x.slice(1); dessiner(); });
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
        return '<span><em>' + s[0] + ', ' + c[1] + (c[2] === undefined ? '' : '-' + c[2]) + '</em> <b>' + (c[2] === undefined ? fv(u) : signe(100 * (w / u - 1), 0) + '%') + '</b></span>';
      }).join('') + (q.o ? '<span class="gc-regime">' + q.o + '</span>' : ''));
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.colonnesChoix = function (zone, p) {
    var cad = Cadre(zone), k = 0;
    if (p.v.length > 1) cad.choix('Show', p.v.map(function (q, i) { return ['v' + i, q.n]; }), 'v0', function (x) { k = +x.slice(1); dessiner(); });
    function dessiner() {
      cad.vider();
      var q = p.v[k], N = q.l.length, M = q.s.length, R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: q.y, H: p.H || 350, d: 10, xt: [], yt: q.yt, ly: q.ly, aria: q.n }), w = 0.8 / M;
      q.s.forEach(function (s, j) {
        s[2].forEach(function (y, i) {
          if (y === null) return;
          var a = i + 0.1 + j * w, re = el('rect', { x: R.X(a + 0.012), y: R.Y(y), width: R.X(a + w - 0.012) - R.X(a + 0.012), height: R.Y(0) - R.Y(y), fill: PAL[s[1]], rx: 1.5 }, R.svg);
          el('title', {}, re).textContent = q.l[i].replace(/-?\|/, '') + ', ' + s[0] + ': ' + fr(y, q.d) + (q.u || '');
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
    cad.choix('Indicator', p.v.map(function (q, i) { return ['v' + i, q.n]; }), 'v0', function (x) { k = +x.slice(1); dessiner(); });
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
      cad.legende([{ nom: 'France', col: C.s1 }, { nom: 'other countries of the Union', col: C.pale }, { nom: 'Union average', col: C.s2, tirets: true }]);
      R.survol([{ nom: '', f: function (x) { var z = L[Math.max(0, Math.min(N - 1, Math.floor(x)))]; return z.v; }, col: C.encre, fv: fv }], { snap: function (x) { return Math.max(0, Math.min(N - 1, Math.floor(x))) + 0.5; }, fx: function (x) { return L[Math.max(0, Math.min(N - 1, Math.floor(x)))].n; } });
      var r = 1 + L.filter(function (z) { return q.r > 0 ? z.v > f.v : z.v < f.v; }).length;
      cad.cotes('<span><em>France</em> <b>' + fv(f.v) + '</b></span><span><em>Union average</em> <b>' + fv(q.ue) + '</b></span><span><em>Rank of France</em> <b>' + r + '\u00a0/\u00a027</b></span><span class="gc-regime">' + q.o + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };
  G.contributions = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'france';
    cad.choix('Show', [['france', 'France, 2021 to 2025'], ['calcul', 'Calculate contributions']], mode, function (x) { G.contributions(zone, Object.assign({}, p, { mode: x })); });
    var pc = function (x) { return signe(x, 1) + '%'; };
    var v = mode === 'france' ? {} : cad.curseurs([
      { k: 'c', lab: 'Household consumption (weight 53%)', min: -8, max: 8, step: 0.5, val: 1, f: pc }, { k: 'g', lab: 'Government consumption (24%)', min: -8, max: 8, step: 0.5, val: 1.5, f: pc }, { k: 'i', lab: 'Investment (23%)', min: -12, max: 12, step: 0.5, val: -1.5, f: pc },
      { k: 'x', lab: 'Exports (32%)', min: -12, max: 12, step: 0.5, val: 2, f: pc }, { k: 'm', lab: 'Imports (32%)', min: -12, max: 12, step: 0.5, val: 1, f: pc }], dessiner);
    function dessiner() {
      cad.vider();
      var cols = [C.s2, C.s3, C.s1, '#0F8C78'], noms = ['consumption', 'investment', 'foreign trade', 'changes in inventories'], D, lab, tot, tx, reg;
      if (mode === 'france') { D = p.contrib; lab = p.annees.map(String); tot = p.pib; }
      else { D = [[0.53 * v.c + 0.24 * v.g, 0.23 * v.i, 0.32 * v.x - 0.32 * v.m, 0]]; lab = ['']; tot = [D[0][0] + D[0][1] + D[0][2]]; noms = noms.slice(0, 3); }
      var haut = 0, bas = 0; D.forEach(function (L) { var a = 0, b = 0; L.forEach(function (x) { if (x > 0) a += x; else b += x; }); haut = Math.max(haut, a); bas = Math.min(bas, b); });
      var R = Repere(cad.hote, { x0: 0, x1: D.length, y0: Math.floor(bas - 0.4), y1: Math.ceil(haut + 0.4), H: p.H || 380, d: 12, xt: [], lx: mode === 'france' ? 'years' : '', ly: 'contributions, in points of GDP', aria: 'Contributions of demand to GDP growth in volume' });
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
      cad.legende(noms.map(function (n, j) { return { nom: n, col: cols[j] }; }).concat([{ nom: 'GDP growth', col: C.encre }]));
      if (mode === 'france') { tx = lab.map(function (a, i) { return '<span><em>' + a + '</em> <b>' + signe(tot[i], 1) + '%</b></span>'; }).join(''); reg = 'The height of the positive blocks, less that of the negative ones, gives GDP growth. In 2024, foreign trade provides most of it; in 2025, it reduces it, while firms rebuild their inventories. As the contributions are rounded, their sum may differ by a tenth.'; }
      else { tx = '<span><em>GDP growth</em> <b>' + signe(tot[0], 2) + '%</b></span><span><em>Foreign trade</em> ' + signe(D[0][2], 2) + ' points</span>'; reg = 'Each contribution is the product of the component’s growth rate and its weight in the previous year’s GDP. ' + (v.m > 0 ? 'Imports are subtracted: their increase reduces the contribution of foreign trade, which does not mean that they harm production.' : 'Imports are subtracted: their fall increases the contribution of foreign trade.'); }
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- théorie des perspectives : valeur et poids de décision (3.1.1) ---------- */
  G.perspectives = function (zone, p) {
    var cad = Cadre(zone), mode = p.mode || 'valeur';
    cad.choix('Show', [['valeur', 'Value function'], ['weight', 'Probability weighting']], mode, function (x) { G.perspectives(zone, { mode: x }); });
    var v = cad.curseurs(mode === 'valeur' ? [{ k: 'a', lab: 'Diminishing sensitivity $α', min: 0.3, max: 1, step: 0.01, val: 0.88, f: function (x) { return fr(x, 2); } }, { k: 'l', lab: 'Loss aversion $λ', min: 1, max: 4, step: 0.05, val: 2.25, f: function (x) { return fr(x, 2); } }, { k: 'x', lab: 'Amount at stake', min: 10, max: 100, step: 5, val: 60, f: function (x) { return eurAvant(fr(x, 0)) + ''; } }]
      : [{ k: 'g', lab: 'Distortion of probabilities $γ', min: 0.3, max: 1, step: 0.01, val: 0.61, f: function (x) { return fr(x, 2); } }, { k: 'q', lab: 'Objective probability $p', min: 1, max: 99, step: 1, val: 5, f: function (x) { return fr(x, 0) + '%'; } }], dessiner);
    function dessiner() {
      cad.vider(); var R, tx, reg;
      if (mode === 'valeur') {
        var f = function (x) { return x >= 0 ? Math.pow(x, v.a) : -v.l * Math.pow(-x, v.a); }, b = Math.max(60, Math.ceil(v.l * Math.pow(100, v.a) / 50) * 50);
        R = Repere(cad.hote, { x0: -100, x1: 100, y0: -b, y1: Math.min(b, 120), H: p.H || 400, lx: 'gain or loss relative to the reference point, in euros', ly: 'perceived value', aria: 'Value function of prospect theory' });
        R.segment(0, -b, 0, Math.min(b, 120), { stroke: C.axe, 'stroke-width': 1.2 }); R.courbe(function (x) { return x; }, -100, 100, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }, 2);
        R.courbe(f, -100, 0, { stroke: C.s1, 'stroke-width': 2.8 }, 200); R.courbe(f, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 200);
        R.point(v.x, f(v.x), C.s2, 6); R.point(-v.x, f(-v.x), C.s1, 6); R.segment(v.x, 0, v.x, f(v.x), { stroke: C.s2, 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }); R.segment(-v.x, 0, -v.x, f(-v.x), { stroke: C.s1, 'stroke-width': 1.2, 'stroke-dasharray': '3 4' });
        cad.legende([{ nom: 'gains', col: C.s2 }, { nom: 'losses', col: C.s1 }, { nom: 'value equal to the amount', col: C.gris, tirets: true }]);
        var gmin = Math.pow(v.l, 1 / v.a) * v.x;
        tx = '<span><em>Gain of ' + eurAvant(fr(v.x, 0)) + '</em> ' + signe(f(v.x), 0) + '</span><span><em>Loss of ' + eurAvant(fr(v.x, 0)) + '</em> <b>' + signe(f(-v.x), 0) + '</b></span><span><em>Coin-toss bet accepted</em> if the gain reaches <b>' + eurAvant(fr(gmin, 0)) + '</b> for a loss of ' + eurAvant(fr(v.x, 0)) + '</span>';
        reg = (v.l < 1.03 ? 'Without loss aversion, gains and losses of the same amount offset each other.' : 'The curve is steeper on the side of losses: losing a sum hurts ' + fr(v.l, 2) + ' times as much as gaining it satisfies.') + (v.a < 0.99 ? ' Concave for gains and convex for losses, it makes people cautious in the face of gains and risk-seeking in the face of losses.' : '');
        R.survol([{ nom: 'perceived value', f: f, col: C.s1, fv: function (y) { return signe(y, 0); } }], { fx: function (x) { return eurAvant(signe(x, 0)) + ''; } });
      } else {
        var w = function (x) { x /= 100; if (x <= 0) return 0; if (x >= 1) return 100; var a = Math.pow(x, v.g); return 100 * a / Math.pow(a + Math.pow(1 - x, v.g), 1 / v.g); }, lo = 1, hi = 99, i, mm;
        for (i = 0; i < 50; i++) { mm = (lo + hi) / 2; if (w(mm) > mm) lo = mm; else hi = mm; }
        R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, iso: 470, lx: 'objective probability, in %', ly: 'decision weight, in %', aria: 'Probability weighting function of prospect theory' });
        R.segment(0, 0, 100, 100, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }); R.courbe(w, 0, 100, { stroke: C.s1, 'stroke-width': 2.8 }, 400); R.guide(v.q, w(v.q), null, null, C.pale); R.point(v.q, w(v.q), C.s1, 6.5);
        cad.legende([{ nom: 'decision weight', col: C.s1 }, { nom: 'undistorted probabilities', col: C.gris, tirets: true }]);
        tx = '<span><em>A probability of ' + fr(v.q, 0) + '%</em> weighs like <b>' + fr(w(v.q), 0) + '%</b></span>' + (v.g < 0.99 ? '<span><em>Overweighted up to</em> ' + fr(lo, 0) + '%</span>' : '');
        reg = v.g > 0.99 ? 'Without distortion, the weights are equal to the probabilities: we are back to expected utility.' : (w(v.q) > v.q ? 'This low probability is overweighted: it makes both the lottery ticket and insurance against a rare risk attractive.' : 'This probability is underweighted: moving from a very likely event to a certain one counts for a great deal, which explains Allais’ certainty effect.');
        R.survol([{ nom: 'weight', f: w, col: C.s1, fv: function (y) { return fr(y, 0) + '%'; } }], { fx: function (x) { return 'probability ' + fr(x, 0) + '%'; } });
      }
      cad.cotes(tx + '<span class="gc-regime">' + reg + ' Starting values: estimates by Tversky and Kahneman (1992) for gains.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- structure de la valeur ajoutée par branche depuis 1950 (2.1.3.1.2) ---------- */
  G.branches = function (zone, p) {
    var cad = Cadre(zone), S = p.series, noms = Object.keys(S), choisi = p.br || noms[0], n = S[noms[0]].length, AN = function (k) { return p.debut + k; };
    var COL = {}; ['#9E2638', '#0F8C78', '#C5731C', '#2C6DB5', '#8450B0'].forEach(function (c, i) { COL[noms[i]] = c; });
    var DE = { 'Industry': 'of industry', 'Agriculture': 'of agriculture', 'Construction': 'of construction', 'Market services': 'of market services', 'Non-market services': 'of non-market services' };
    cad.choix('Industry', noms.map(function (x) { return [x, x.toLowerCase()]; }), choisi, function (x) { G.branches(zone, Object.assign({}, p, { br: x, a: v.a, b: v.b })); });
    var v = cad.curseurs([
      { k: 'a', lab: 'First year', min: p.debut, max: p.debut + n - 2, step: 1, val: p.a || p.debut, f: function (x) { return String(x); } },
      { k: 'b', lab: 'Last year', min: p.debut + 1, max: p.debut + n - 1, step: 1, val: p.b || p.debut + n - 1, f: function (x) { return String(x); } }
    ], dessiner);
    function f(nom) { return function (x) { var k = Math.round(x) - p.debut; return k < 0 || k >= n ? null : S[nom][k]; }; }
    function dessiner() {
      cad.vider();
      var a = Math.min(v.a, v.b), b = Math.max(v.a, v.b); if (a === b) b = Math.min(a + 1, p.debut + n - 1);
      var R = Repere(cad.hote, { x0: p.debut, x1: p.debut + n - 1, y0: 0, y1: 60, H: p.H || 390, lx: 'years', ly: 'share of value added, in %', xt: [1950, 1965, 1980, 1995, 2010, 2025], g: 44, aria: 'Share of the main industries in value added in France from 1950 to 2025', fx: function (x) { return String(x); } });
      R.aire(function () { return 60; }, function () { return 0; }, a, b, C.s3, 0.10);
      noms.filter(function (x) { return x !== choisi; }).concat([choisi]).forEach(function (nom) {
        R.chemin(S[nom].map(function (y, k) { return [AN(k), y]; }), { stroke: COL[nom], 'stroke-width': nom === choisi ? 3.2 : 1.8, opacity: nom === choisi ? 1 : 0.55, 'stroke-linejoin': 'round' });
      });
      var s = f(choisi); [a, b].forEach(function (x) { R.point(x, s(x), COL[choisi], 5.5); });
      cad.legende(noms.map(function (x) { return { nom: x.toLowerCase(), col: COL[x] }; }));
      var d = s(b) - s(a), r = s(b) / s(a), tx = '';
      noms.forEach(function (x) { tx += '<span><em>' + x + '</em> ' + fr(f(x)(a), 1) + ' → <b>' + fr(f(x)(b), 1) + '%</b></span>'; });
      var reg = 'From ' + a + ' to ' + b + ', the share ' + DE[choisi] + ' in value added ' + (Math.abs(d) < 0.05 ? 'does not change.' : (d > 0 ? 'gains ' : 'loses ') + fr(Math.abs(d), 1) + ' point' + (Math.abs(d) !== 1 ? 's' : '') + (r > 1.02 || r < 0.98 ? ': it is multiplied by ' + fr(r, 2) + '.' : '.'));
      reg += ' A falling share does not imply that the industry produces less: value added is measured at each year’s prices, and those of industrial products have risen more slowly than those of services.';
      cad.cotes(tx + '<span class="gc-regime">' + reg + '</span>');
      R.survol(noms.map(function (x) { return { nom: x.toLowerCase(), f: f(x), col: COL[x], fv: function (y) { return fr(y, 1) + '%'; } }; }), { pas: 1, snap: function (x) { return Math.round(x); }, fx: function (x) { return String(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- politique agricole commune : prix garanti, aide à la tonne, aide découplée (3.2.3.2) ---------- */
  G.soutienAgricole = function (zone, p) {
    var cad = Cadre(zone), inst = p.instrument || 'price';
    var Pw = 40, Pmax = 100, P0 = 10;                      // prix mondial, prix maximal de la demande, prix minimal de l'offre
    cad.choix('Instrument', [['price', 'Guaranteed price'], ['tonne', 'Aid paid per tonne'], ['decouplee', 'Decoupled aid']], inst, function (x) { inst = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'pg', lab: 'Target price for producers $P_{g}', min: 40, max: 75, step: 1, val: 66, f: function (x) { return fr(x, 0); } },
      { k: 'delta', lab: 'Price sensitivity of supply $δ', min: 0.5, max: 1.5, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var de = v.delta, Pg = v.pg, t = Pg - Pw;
      var D = function (P) { return Math.max(0, Pmax - P); }, S = function (P) { return Math.max(0, de * (P - P0)); };
      var Dinv = function (q) { return Pmax - q; }, Sinv = function (q) { return P0 + q / de; };
      var Pa = (Pmax + de * P0) / (1 + de);                // prix d'équilibre intérieur sans échange
      var Q0 = S(Pw), C0 = D(Pw), Q1 = S(Pg), C1 = D(Pg);
      var gain = t * (Q0 + Q1) / 2, conso, budget, qs = Q1, qd = C1;
      if (inst === 'price') { conso = -t * (C0 + C1) / 2; budget = t * (C1 - Q1); }
      else if (inst === 'tonne') { conso = 0; budget = -t * Q1; qd = C0; }
      else { conso = 0; budget = -gain; qs = Q0; qd = C0; }
      var perte = -(gain + conso + budget);
      var R = Repere(cad.hote, { x0: 0, x1: 105, y0: 0, y1: 90, H: 400, xt: [], yt: [], g: 64, lx: 'quantity $Q', ly: 'price $P', aria: 'Farm income support: domestic supply and demand, world price, guaranteed price and surpluses' });
      if (t > 0.5) {
        if (inst !== 'decouplee') {
          R.aire(function () { return Pg; }, function (x) { return Math.max(Pw, Sinv(x)); }, 0, Q1, C.s2, 0.24);
          if (!(inst === 'price' && Q1 > C1)) R.aire(function (x) { return Sinv(x); }, function () { return Pw; }, Q0, Q1, C.s1, 0.32);
        } else R.aire(function () { return Pg; }, function (x) { return Math.max(Pw, Sinv(x)); }, 0, Q1, C.s2, 0.24);
        if (inst === 'price') {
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
      if (Math.abs(qd - qs) > 4) R.guide(qd, inst === 'price' ? Pg : Pw, '$Q_{d}', null);
      R.guide(0, Pw, null, '$P_{w}');
      if (t > 4) R.guide(0, Pg, null, '$P_{g}');
      var excedent = qs - qd;
      cad.legende([{ nom: 'producers’ gain', col: C.s2 }].concat(inst === 'decouplee' || (inst === 'price' && Q1 > C1) ? [] : [{ nom: 'deadweight losses', col: C.s1 }],
        inst === 'price' && t > 0.5 ? [Q1 > C1 ? { nom: 'export refunds paid', col: C.s4 || C.s3 } : { nom: 'import levies collected', col: C.s3 }] : []));
      var paye = -(conso + budget), reg;
      if (t < 0.5) reg = 'Without support, the domestic price is the world price: the country imports ' + fr(C0 - Q0, 0) + ' units.';
      else if (inst === 'price' && Pg < Pa - 0.5) reg = 'The Community still imports: consumers pay for the price increase, and the border levy even yields revenue. This is the CAP of the 1960s, whose cost remains invisible.';
      else if (inst === 'price') reg = 'Above ' + fr(Pa, 0) + ', the price at which domestic supply covers demand, the surplus must be bought up and then exported at a loss: each additional unit produced costs the budget ' + fr(t, 0) + '. This is the CAP of the 1980s.';
      else if (inst === 'tonne') reg = 'Consumers pay the world price and taxpayers finance the difference. The loss linked to consumption disappears, but aid tied to the tonne continues to stimulate production.';
      else reg = 'The same gain is paid with no production condition: supply and demand return to their levels at the world price, and each euro paid by taxpayers reaches the farmer. In reality, part of it is captured by land prices.';
      cad.cotes('<span><em>Production</em> <b>' + fr(qs, 0) + '</b>; <em>consumption</em> <b>' + fr(qd, 0) + '</b>; <em>' + (excedent >= 0 ? 'surplus' : 'imports') + '</em> <b>' + fr(Math.abs(excedent), 0) + '</b></span>'
        + '<span><em>Producers’ gain</em> ' + signe(gain, 0) + '; <em>consumers</em> ' + signe(conso, 0) + '; <em>budget</em> ' + signe(budget, 0) + '</span>'
        + '<span><em>Deadweight loss</em> <b>' + fr(Math.max(0, perte), 0) + '</b>' + (t > 0.5 ? '; for every 100 euros paid by consumers and taxpayers, producers gain <b>' + fr(100 * gain / paye, 0) + '</b>.' : '') + '</span>'
        + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'demand', f: function (q) { return q > 100 ? null : Dinv(q); }, col: C.encre }, { nom: 'supply', f: Sinv, col: C.gris }],
        { fx: function (x) { return htmlMath('$Q') + ' = ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- concurrence monopolistique : court terme, libre entrée et excès de capacité (3.4.2.3) ---------- */
  G.chamberlin = function (zone, p) {
    var cad = Cadre(zone), hor = p.horizon || 'court';
    var M = 1000, F = 100, c = 2, d = 0.5;                 // taille du marché et coût F + cq + dq²/2, comme dans l'exemple du texte
    cad.choix('Time horizon', [['court', 'Short run: given number of firms'], ['long', 'Long run: free entry']], hor, function (x) { hor = x; dessiner(); });
    var v = cad.curseurs([
      { k: 'n', lab: 'Number of firms $n', min: 55, max: 130, step: 1, val: 70, f: function (x) { return fr(x, 0); } },
      { k: 's', lab: 'Differentiation of varieties (slope of demand) $b/M', min: 0.05, max: 1.5, step: 0.05, val: 0.75, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = v.s, qLT = Math.sqrt(2 * F / (d + 2 * s)), qE = Math.sqrt(2 * F / d);
      var n = hor === 'long' ? M / qLT : v.n, q = M / n, P = c + (d + s) * q;
      var CM = function (x) { return x > 0.8 ? F / x + c + d * x / 2 : null; }, Cm = function (x) { return c + d * x; };
      var Dm = function (x) { var y = P + s * (q - x); return y < 0 ? null : y; }, Rm = function (x) { var y = P + s * q - 2 * s * x; return y < 0 ? null : y; };
      var cm = CM(q), pi = (P - cm) * q, XM = 28, YM = 36;
      var R = Repere(cad.hote, { x0: 0, x1: XM, y0: 0, y1: YM, H: 420, lx: 'quantity per firm $q', ly: 'unit prices and costs', aria: 'Equilibrium of a firm under monopolistic competition: demand, marginal revenue, marginal cost and average cost' });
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
      if (Math.abs(P - cm) > 2) R.etiquette(q / 2, (P + cm) / 2, pi >= 0 ? 'profit' : 'loss', { anchor: 'middle', dy: 4, taille: 12.5, col: pi >= 0 ? C.s2 : C.s1 });
      cad.legende([{ nom: 'demand facing the firm', col: C.encre }, { nom: 'marginal revenue', col: C.gris }, { nom: 'average cost', col: C.s2 }, { nom: 'marginal cost', col: C.s3 }]);
      var reg;
      if (hor === 'long') reg = 'Demand is tangent to average cost: profit is zero. Each firm produces ' + fr(100 * qLT / qE, 0) + '% of the quantity that would minimise its average cost. ' + (s < 0.12 ? 'As the varieties are almost identical, we come close to perfect competition.' : 'Bring the varieties closer together by reducing the slope of demand, and excess capacity falls.');
      else if (pi > 1) reg = 'The price exceeds average cost: profit attracts new firms. Increase their number: the demand facing each one shifts to the left and profit melts away.';
      else if (pi < -1) reg = 'Too many firms share the market: the price no longer covers average cost, and some will exit.';
      else reg = 'Profit is zero: no firm has any further interest in entering or exiting. This is the long-run equilibrium.';
      cad.cotes('<span><em>Firms</em> <b>' + fr(n, 0) + '</b>; <em>output of each</em> <b>' + fr(q, 1) + '</b> (efficient size ' + fr(qE, 0) + ')</span>'
        + '<span><em>Price</em> <b>' + fr(P, 2) + '</b>; <em>average cost</em> ' + fr(cm, 2) + '; <em>marginal cost</em> ' + fr(Cm(q), 2) + '</span>'
        + '<span><em>Profit per firm</em> <b>' + signe(Math.abs(pi) < 0.05 ? 0 : pi, 1) + '</b>; <em>minimum average cost</em> ' + fr(CM(qE), 2) + '</span>'
        + '<span class="gc-regime">' + reg + '</span>');
      R.survol([{ nom: 'demand', f: Dm, col: C.encre }, { nom: 'average cost', f: CM, col: C.s2 }, { nom: 'marginal cost', f: Cm, col: C.s3 }],
        { fx: function (x) { return htmlMath('$q') + ' = ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- infobulles des figures redessinées (attribut data-info) ---------- */
  /* ====================== section 1.4, mathématiques et statistiques (22 décembre 2026) ====================== */
  var pc = function (x, d) { return fr(x, d === undefined ? 1 : d) + '%'; };
  function bloc(nom, val, apres) { return '<span><em>' + nom + '</em> <b>' + val + '</b>' + (apres || '') + '</span>'; }
  function regime(t) { return '<span class="gc-regime">' + t + '</span>'; }
  function phi(x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); }
  function PhiN(x) { var t = 1 / (1 + 0.2316419 * Math.abs(x)), q = phi(x) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x >= 0 ? 1 - q : q; }

  /* ---------- une matrice 2 × 2 transforme le plan (1.4.1.1) ---------- */
  G.matrice2 = function (zone, p) {
    var cad = Cadre(zone), f = function (x) { return fr(x, 1); };
    var v = cad.curseurs([
      { k: 'a', lab: '$a$ (first row, first column)', min: -2, max: 2, step: 0.1, val: 1.5, f: f }, { k: 'b', lab: '$b$ (first row, second column)', min: -2, max: 2, step: 0.1, val: 0.5, f: f },
      { k: 'c', lab: '$c$ (second row, first column)', min: -2, max: 2, step: 0.1, val: 0.4, f: f }, { k: 'd', lab: '$d$ (second row, second column)', min: -2, max: 2, step: 0.1, val: 1.2, f: f }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var R = Repere(cad.hote, { x0: -4, x1: 4, y0: -3, y1: 3, iso: 480, lx: '$x', ly: '$y', aria: 'Image of the unit square under a matrix of order two' });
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
      cad.legende([{ nom: 'initial square', col: C.gris, tirets: true }, { nom: 'image of (1, 0), first column', col: C.s2 }, { nom: 'image of (0, 1), second column', col: C.s3 }].concat(reel && !homo ? [{ nom: 'eigendirections', col: C.encre, tirets: true }] : []));
      var reg = Math.abs(D) < 0.02 ? 'The determinant is zero: the two columns are proportional, the square is flattened onto a line and the matrix has no inverse. Several starting points have the same image, and there is no way back.'
        : 'The area of the square is multiplied by ' + fr(Math.abs(D), 2) + (D < 0 ? ', and the image is flipped, since the determinant is negative.' : '.') + ' The matrix is invertible: the inverse transformation divides areas by the same number.';
      cad.cotes(bloc('Determinant', fr(D, 2), ', that is, ' + htmlMath('$a$ × $d$ − $b$ × $c')) + bloc('Trace', fr(v.a + v.d, 1)) + bloc('Rank', Math.abs(D) < 0.02 ? (v.a || v.b || v.c || v.d ? '1' : '0') : '2') + bloc('Eigenvalues', !reel ? 'no real one' : (Math.abs(l1 - l2) < 0.005 ? fr(l1, 2) + ' (double)' : fr(l1, 2) + ' and ' + fr(l2, 2)))
        + regime(reg + ' The columns of the matrix are the images of the two basis vectors. ' + (!reel ? 'The matrix rotates every vector of the plane: no direction is preserved.' : (homo ? 'All vectors are multiplied by the same number: every direction is an eigendirection.' : 'A vector lying along an eigendirection stays on the same line: it is simply multiplied by the eigenvalue.'))));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- puissances d'une matrice de transition : emploi et chômage (1.4.1.2) ---------- */
  G.markov = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Probability of losing one’s job during the quarter', min: 0.5, max: 10, step: 0.5, val: 2, f: function (x) { return pc(x); } },
      { k: 'f', lab: 'Probability of finding a job again during the quarter', min: 5, max: 60, step: 1, val: 22, f: function (x) { return pc(x, 0); } },
      { k: 'u', lab: 'Initial unemployment rate', min: 0, max: 40, step: 1, val: 20, f: function (x) { return pc(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = v.s / 100, f = v.f / 100, lam = 1 - s - f, us = 100 * s / (s + f), T = 24, U = function (u0) { var t = [], u = u0, i; for (i = 0; i <= T; i++) { t.push([i, u]); u = us + lam * (u - us); } return t; };
      var hi = Math.max(12, Math.ceil(Math.max(v.u, us, 5) / 5) * 5 + 5), A = U(v.u), B = U(0);
      var R = Repere(cad.hote, { x0: 0, x1: T, y0: 0, y1: hi, H: p.H || 380, lx: 'quarters', ly: 'unemployment rate, in %', aria: 'Convergence of the unemployment rate to its stationary value' });
      R.segment(0, us, T, us, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.etiquette(T, us, 'stationary value ' + pc(us), { anchor: 'end', dy: -8, col: C.gris });
      R.chemin(B, { stroke: C.s2, 'stroke-width': 2.2 }); R.chemin(A, { stroke: C.s1, 'stroke-width': 2.6 });
      A.forEach(function (q) { R.point(q[0], q[1], C.s1, 3.6); }); B.forEach(function (q) { R.point(q[0], q[1], C.s2, 3); });
      cad.legende([{ nom: 'chosen start', col: C.s1 }, { nom: 'start with no unemployed', col: C.s2 }]);
      var demi = Math.log(0.5) / Math.log(Math.abs(lam));
      cad.cotes(bloc('Eigenvalues', '1 and ' + fr(lam, 2)) + bloc('Stationary rate', pc(us), ', that is, ' + htmlMath('$s$ / ($s$ + $f$)')) + bloc('Gap halved in', fr(demi, 1) + ' quarter' + (demi !== 1 ? 's' : ''))
        + regime('In each period, the gap from the stationary rate is multiplied by the second eigenvalue. The end point does not depend on the starting point: it is given by the eigenvector associated with the eigenvalue 1. Diagonalising the transition matrix amounts to separating what lasts from what fades away. Illustrative probabilities.'));
      var L = function (t) { return function (x) { return t[Math.max(0, Math.min(T, Math.round(x)))][1]; }; };
      R.survol([{ nom: 'chosen start', f: L(A), col: C.s1, fv: function (y) { return pc(y); } }, { nom: 'start with no unemployed', f: L(B), col: C.s2, fv: function (y) { return pc(y); } }], { pas: 1, fx: function (x) { return 'quarter ' + Math.round(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- projection orthogonale sur une droite (1.4.1.3) ---------- */
  G.projection = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Length of vector $y', min: 1, max: 5, step: 0.1, val: 4, f: function (x) { return fr(x, 1); } },
      { k: 't', lab: 'Angle between $y$ and the line', min: 0, max: 90, step: 1, val: 40, f: function (x) { return fr(x, 0) + '°'; } },
      { k: 'h', lab: 'Point tried on the line', min: 0, max: 5, step: 0.05, val: 1.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var inc = 12 * Math.PI / 180, a = inc + v.t * Math.PI / 180, ux = Math.cos(inc), uy = Math.sin(inc), y1 = v.n * Math.cos(a), y2 = v.n * Math.sin(a), h = v.n * Math.cos(v.t * Math.PI / 180);
      var R = Repere(cad.hote, { x0: -1.2, x1: 6, y0: -0.4, y1: 5.1, iso: 470, nu: true, xt: false, yt: false, aria: 'Orthogonal projection of a vector onto a line' });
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
      cad.legende([{ nom: 'distance from the projection', col: C.s1 }, { nom: 'distance from the trial point', col: C.s3, tirets: true }]);
      cad.cotes(bloc('Distance from the projection', fr(dp, 2)) + bloc('Distance from the trial point', fr(de, 2)) + bloc('Share of squared length explained', pc(100 * r2, 0))
        + regime((Math.abs(v.h - h) < 0.06 ? 'The trial point is the projection: no other point on the line is closer to the tip of the vector.' : 'The trial point is further away than the projection. The Pythagorean theorem explains this: the squared distance is increased by the square of the gap between the two points.') + ' Linear regression does the same thing with a large number of observations. The fit is the projection of the explained variable, and the coefficient of determination is the explained share displayed here.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- croissance linéaire et croissance exponentielle (1.4.2.1) ---------- */
  G.croissances = function (zone, p) {
    var cad = Cadre(zone), ech = p.echelle || 'normal';
    cad.choix('Vertical scale', [['normal', 'Normal'], ['log', 'Logarithmic']], ech, function (x) { G.croissances(zone, { echelle: x }); });
    var v = cad.curseurs([
      { k: 'g', lab: 'Annual growth rate', min: 0.5, max: 7, step: 0.1, val: 2, f: function (x) { return pc(x); } },
      { k: 'k', lab: 'Constant annual increase, in % of the initial level', min: 0.5, max: 10, step: 0.1, val: 3, f: function (x) { return pc(x); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = 100, L = ech === 'log', e = function (t) { return 100 * Math.pow(1 + v.g / 100, t); }, l = function (t) { return 100 + v.k * t; }, m = Math.max(e(T), l(T)), tr = function (h) { return L ? function (t) { return Math.log(h(t)) / Math.LN10; } : h; };
      var o = L ? { y0: 2, y1: Math.ceil(Math.log(m) / Math.LN10 * 2) / 2, yt: [2, 2.301, 2.699, 3, 3.301, 3.699, 4, 4.301, 4.699].filter(function (q) { return q <= Math.ceil(Math.log(m) / Math.LN10 * 2) / 2 + 0.001; }), fy: function (q) { return fr(Math.round(Math.pow(10, q) / 10) * 10, 0); } } : { y0: 0, y1: m * 1.05 };
      var R = Repere(cad.hote, { x0: 0, x1: T, y0: o.y0, y1: o.y1, yt: o.yt, fy: o.fy, g: 58, H: p.H || 390, lx: 'years', ly: 'level, start = 100', aria: 'Comparison of growth at a constant rate and a constant annual increase' });
      R.courbe(tr(l), 0, T, { stroke: C.s2, 'stroke-width': 2.4 }); R.courbe(tr(e), 0, T, { stroke: C.s1, 'stroke-width': 2.8 });
      var x = null, t; for (t = 1; t <= 400; t++) if (e(t - 1) <= l(t - 1) + 1e-9 && e(t) > l(t)) { x = t; break; }
      if (x && x <= T && x > 1) R.guide(x, tr(e)(x), 'year ' + x, null);
      cad.legende([{ nom: 'at a constant rate (geometric sequence)', col: C.s1 }, { nom: 'with a constant increase (arithmetic sequence)', col: C.s2 }]);
      cad.cotes(bloc('Doubling at a constant rate', fr(Math.log(2) / Math.log(1 + v.g / 100), 0) + ' years', ' (rule of 70: ' + fr(70 / v.g, 0) + ')') + bloc('Doubling with a constant increase', fr(100 / v.k, 0) + ' years') + bloc('After a century', '× ' + fr(e(100) / 100, 1), ' against × ' + fr(l(100) / 100, 1))
        + regime((x > 1 ? 'Growth at a constant rate starts more slowly and overtakes the other from year ' + x + '. ' : 'Growth at a constant rate prevails from the start. ') + (L ? 'On a logarithmic scale, it becomes a straight line whose slope is the growth rate: two countries growing at the same pace draw two parallel lines.' : 'On a normal scale, steady growth gives the illusion of acceleration: switch to the logarithmic scale to see it disappear.')));
      R.survol([{ nom: 'at a constant rate', f: tr(e), col: C.s1, fv: function (y) { return fr(L ? Math.pow(10, y) : y, 0); } }, { nom: 'with a constant increase', f: tr(l), col: C.s2, fv: function (y) { return fr(L ? Math.pow(10, y) : y, 0); } }], { pas: 1, fx: function (x) { return 'year ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- suite arithmético-géométrique : diagramme en escalier (1.4.2.2) ---------- */
  G.escalier = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Coefficient $a', min: -1.2, max: 1.2, step: 0.05, val: 0.7, f: function (x) { return fr(x, 2); } },
      { k: 'b', lab: 'Constant $b', min: 0, max: 60, step: 1, val: 30, f: function (x) { return fr(x, 0); } },
      { k: 'u', lab: 'First term $u_{0}', min: 0, max: 200, step: 5, val: 20, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (x) { return v.a * x + v.b; }, l = Math.abs(1 - v.a) > 1e-9 ? v.b / (1 - v.a) : null, S = [v.u], i, x = v.u, P = [[v.u, 0]];
      for (i = 0; i < 24; i++) { P.push([x, f(x)], [f(x), f(x)]); x = f(x); S.push(x); if (Math.abs(x) > 1e4) break; }
      var R = Repere(cad.hote, { x0: -20, x1: 200, y0: -20, y1: 200, iso: 480, lx: '$u_{n}', ly: '$u_{n+1}', aria: 'Cobweb diagram of an arithmetico-geometric sequence' });
      R.segment(-20, -20, 200, 200, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.courbe(f, -20, 200, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      R.chemin(P, { stroke: C.s1, 'stroke-width': 1.8 }); R.point(v.u, 0, C.s1, 5); R.etiquette(v.u, 0, '$u_{0}', { dx: 8, dy: -8, col: C.s1, gras: true });
      if (l !== null && l > -20 && l < 200) { R.point(l, l, C.encre, 6); R.etiquette(l, l, 'fixed point ' + fr(l, 1), { dx: 10, dy: 18, gras: true }); }
      cad.legende([{ nom: '$u_{n+1}$ = $a u_{n}$ + $b', col: C.s2 }, { nom: '45-degree line', col: C.gris, tirets: true }, { nom: 'path', col: C.s1 }]);
      var A = Math.abs(v.a), reg = A < 0.999 ? (v.a < 0 ? 'The sequence converges while oscillating on either side of the fixed point, since the coefficient is negative.' : 'The sequence converges monotonically to the fixed point, whatever the first term.') + ' The gap is multiplied by ' + fr(v.a, 2) + ' at each step.'
        : (A < 1.001 ? (v.a > 0 ? 'With a coefficient equal to 1, the sequence is arithmetic: it increases by the constant at each step and has no fixed point.' : 'With a coefficient equal to −1, the sequence alternates endlessly between two values.') : 'The coefficient exceeds 1 in absolute value: the sequence moves away from the fixed point, unless it starts exactly there.');
      cad.cotes(bloc('First terms', S.slice(0, 5).map(function (q) { return fr(q, 1); }).join('; ')) + (l !== null ? bloc('Fixed point', fr(l, 1), ', that is, ' + htmlMath('$b$ / (1 − $a$)')) : '') + regime(reg + ' Income in the multiplier model, a savings account topped up every year or the balance of a loan repaid in monthly instalments follow this type of sequence.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- valeur actuelle d'une rente (1.4.2.2) ---------- */
  G.rente2 = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Discount rate', min: 0.5, max: 10, step: 0.1, val: 4, f: function (x) { return pc(x); } },
      { k: 'g', lab: 'Annual growth of the payment', min: -2, max: 4, step: 0.1, val: 0, f: function (x) { return signe(x, 1) + '%'; } },
      { k: 'n', lab: 'Number of years', min: 1, max: 60, step: 1, val: 30, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var q = (1 + v.g / 100) / (1 + v.r / 100), va = function (t) { return 100 * Math.pow(1 + v.g / 100, t - 1) / Math.pow(1 + v.r / 100, t); }, S = 0, t, no = function (t) { return 100 * Math.pow(1 + v.g / 100, t - 1); };
      var hi = Math.max(110, no(60) * 1.05), R = Repere(cad.hote, { x0: 0, x1: 61, y0: 0, y1: hi, H: p.H || 380, lx: 'years', ly: 'payment, in euros', aria: 'Annual payments and their present value' });
      var w = Math.max(2, (R.X(1) - R.X(0)) * 0.7);
      for (t = 1; t <= 60; t++) {
        var on = t <= v.n; if (on) S += va(t);
        el('rect', { x: R.X(t) - w / 2, y: R.Y(no(t)), width: w, height: R.Y(0) - R.Y(no(t)), fill: C.s3, 'fill-opacity': on ? 0.28 : 0.08 }, R.svg);
        el('rect', { x: R.X(t) - w / 2, y: R.Y(va(t)), width: w, height: R.Y(0) - R.Y(va(t)), fill: C.s1, 'fill-opacity': on ? 0.9 : 0.15 }, R.svg);
      }
      cad.legende([{ nom: 'payment received', col: C.s3 }, { nom: 'its present value', col: C.s1 }]);
      var inf = v.r > v.g + 0.01 ? 100 / ((v.r - v.g) / 100) : null, tot = 0; for (t = 1; t <= v.n; t++) tot += no(t);
      cad.cotes(bloc('Total paid', eurAvant(fr(tot, 0)) + '') + bloc('Present value', eurAvant(fr(S, 0)) + '') + (inf ? bloc('Perpetuity', eurAvant(fr(inf, 0)) + '', ', that is, the payment divided by the difference between the two rates') : '')
        + regime(q >= 1 ? 'The payment grows at least as fast as the discount rate: the series does not converge and a perpetuity would not have a finite value.' : 'The present values form a geometric sequence with common ratio ' + fr(q, 3) + ', whose sum is finite. The first ' + v.n + ' years represent ' + pc(100 * S / inf, 0) + ' of the value of a perpetuity: the distant future counts for little, all the less so the higher the rate.'));
      R.survol([{ nom: 'payment', f: function (x) { return no(Math.max(1, Math.round(x))); }, col: C.s3, fv: function (y) { return eurAvant(fr(y, 0)) + ''; } }, { nom: 'present value', f: function (x) { return va(Math.max(1, Math.round(x))); }, col: C.s1, fv: function (y) { return eurAvant(fr(y, 1)) + ''; } }], { pas: 1, fx: function (x) { return 'year ' + Math.max(1, Math.round(x)); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- de la sécante à la tangente (1.4.2.3) ---------- */
  function tangenteUsuelle(zone, cad, fn) {
    var D = { carre: ['$x^{2}$', function (x) { return x * x; }, function (x) { return 2 * x; }, -1, 9, 1], exp: ['exp($x$)', Math.exp, Math.exp, -1, 16, 1], ln: ['ln($x$)', Math.log, function (x) { return 1 / x; }, -2.5, 2.5, -1], racine: ['√$x$', Math.sqrt, function (x) { return 0.5 / Math.sqrt(x); }, -0.5, 2.5, -1] }[fn], f = D[1];
    var v = cad.curseurs([
      { k: 'x', lab: 'Point $a', min: 0.2, max: 2.5, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'h', lab: 'Gap $h', min: 0.01, max: 1.5, step: 0.01, val: 1, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var a = v.x, b = v.x + v.h, s = (f(b) - f(a)) / v.h, m = D[2](a);
      var R = Repere(cad.hote, { x0: 0, x1: 4, y0: D[3], y1: D[4], H: 400, lx: '$x', ly: '$f$($x$)', aria: 'Secant and tangent to the curve of a standard function' });
      R.courbe(function (x) { return f(a) + s * (x - a); }, 0, 4, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 2); R.courbe(function (x) { return f(a) + m * (x - a); }, 0, 4, { stroke: C.s1, 'stroke-width': 2 }, 2);
      R.courbe(f, 0.001, 4, { stroke: C.s2, 'stroke-width': 2.8 }, 600); R.point(b, f(b), C.s3, 5); R.point(a, f(a), C.s1, 6);
      cad.legende([{ nom: D[0], col: C.s2 }, { nom: 'tangent at $a', col: C.s1 }, { nom: 'secant between $a$ and $a$ + $h', col: C.s3, tirets: true }]);
      cad.cotes(bloc('Difference quotient', fr(s, 3)) + bloc('Derivative', fr(m, 3))
        + regime((v.h < 0.05 ? 'The two lines almost coincide: the derivative is the limit of the rate of change when the gap tends to zero. ' : 'The two slopes differ by ' + fr(Math.abs(s - m), 3) + '. Reduce the gap to see the secant join the tangent. ') + (D[5] > 0 ? 'The function is convex: its curve stays above its tangents. ' : 'The function is concave: its curve stays below its tangents. ') + 'In the neighbourhood of the point, the tangent is the straight line closest to the curve.'));
      R.survol([{ nom: D[0], f: function (x) { return x > 0 ? f(x) : null; }, col: C.s2 }, { nom: 'tangent', f: function (x) { return f(a) + m * (x - a); }, col: C.s1 }], {});
    }
    dessiner(); relancer(zone, dessiner);
  }
  G.tangente = function (zone, p) {
    var cad = Cadre(zone), fn = p.fn || 'cout';
    cad.choix('Function', [['cout', 'Total cost of production'], ['carre', 'x²'], ['exp', 'exp(x)'], ['ln', 'ln(x)'], ['racine', '√x']], fn, function (x) { G.tangente(zone, { fn: x }); });
    if (fn !== 'cout') { tangenteUsuelle(zone, cad, fn); return; }
    var v = cad.curseurs([
      { k: 'x', lab: 'Quantity produced $q', min: 0.5, max: 9, step: 0.1, val: 3, f: function (x) { return fr(x, 1); } },
      { k: 'h', lab: 'Additional production $h', min: 0.01, max: 3, step: 0.01, val: 1.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (x) { return 20 + 12 * x - 2.4 * x * x + 0.2 * x * x * x; }, d = function (x) { return 12 - 4.8 * x + 0.6 * x * x; }, a = v.x, b = v.x + v.h, s = (f(b) - f(a)) / v.h, m = d(a), dd = -4.8 + 1.2 * a;
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 160, H: p.H || 400, lx: 'quantity $q', ly: 'total cost $C$($q$)', aria: 'Secant and tangent to a cost curve' });
      R.courbe(function (x) { return f(a) + s * (x - a); }, 0, 12, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 2); R.courbe(function (x) { return f(a) + m * (x - a); }, 0, 12, { stroke: C.s1, 'stroke-width': 2 }, 2);
      R.courbe(f, 0, 12, { stroke: C.s2, 'stroke-width': 2.8 }); R.point(4, f(4), C.gris, 4.5, true); R.etiquette(4, f(4), 'inflection point', { dx: 8, dy: 20, col: C.gris });
      R.point(b, f(b), C.s3, 5); R.point(a, f(a), C.s1, 6);
      cad.legende([{ nom: 'total cost', col: C.s2 }, { nom: 'tangent at $q', col: C.s1 }, { nom: 'secant between $q$ and $q$ + $h', col: C.s3, tirets: true }]);
      cad.cotes(bloc('Difference quotient', fr(s, 2)) + bloc('Derivative, marginal cost', fr(m, 2)) + bloc('Second derivative', signe(dd, 2))
        + regime((v.h < 0.1 ? 'The two lines almost coincide: the derivative is the limit of the difference quotient when the quantity added tends to zero. ' : 'The average cost of the ' + fr(v.h, 2) + ' units added differs from marginal cost by ' + fr(Math.abs(s - m), 2) + '. Reduce this quantity to see the secant join the tangent. ') + (Math.abs(dd) < 0.07 ? 'The second derivative is zero at the inflection point: marginal cost is at its minimum there.' : (dd < 0 ? 'The curve is concave here: marginal cost is falling.' : 'The curve is convex here: marginal cost is rising.')) + ' Illustrative function: 20 + 12' + htmlMath('$q$ − 2.4$q^{2}$ + 0.2$q^{3}$') + '.'));
      R.survol([{ nom: 'total cost', f: f, col: C.s2 }, { nom: 'tangent', f: function (x) { return f(a) + m * (x - a); }, col: C.s1 }], {});
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- développement limité (1.4.2.4) ---------- */
  G.developpement = function (zone, p) {
    var cad = Cadre(zone), fn = p.fonction || 'ln';
    cad.choix('Function', [['ln', 'Logarithm of 1 + x'], ['exp', 'Exponential of x']], fn, function (x) { G.developpement(zone, { fonction: x }); });
    var v = cad.curseurs([
      { k: 'n', lab: 'Order of the expansion', min: 1, max: 6, step: 1, val: 1, f: function (x) { return fr(x, 0); } },
      { k: 'x', lab: 'Value of $x', min: -60, max: 100, step: 1, val: 20, f: function (x) { return signe(x, 0) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var ln = fn === 'ln', f = ln ? function (x) { return Math.log(1 + x); } : Math.exp, T = function (x) { var s = ln ? 0 : 1, k, fa = 1; for (k = 1; k <= v.n; k++) { fa *= k; s += ln ? (k % 2 ? 1 : -1) * Math.pow(x, k) / k : Math.pow(x, k) / fa; } return s; };
      var R = Repere(cad.hote, { x0: -0.8, x1: 1.2, y0: ln ? -1.8 : 0, y1: ln ? 1.4 : 3.6, H: p.H || 390, lx: '$x', ly: ln ? 'ln(1 + $x$)' : 'exp($x$)', aria: 'A function and its Taylor expansion at zero' });
      R.courbe(f, -0.795, 1.2, { stroke: C.s2, 'stroke-width': 2.8 }, 300); R.courbe(T, -0.8, 1.2, { stroke: C.s1, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' });
      var x = v.x / 100; R.segment(x, f(x), x, T(x), { stroke: C.s3, 'stroke-width': 4 }); R.point(x, f(x), C.s2, 5); R.point(x, T(x), C.s1, 5);
      cad.legende([{ nom: 'function', col: C.s2 }, { nom: 'expansion of order ' + v.n, col: C.s1, tirets: true }, { nom: 'error', col: C.s3 }]);
      cad.cotes(bloc('Exact value', fr(f(x), 4)) + bloc('Approximation', fr(T(x), 4)) + bloc('Error', fr(Math.abs(T(x) - f(x)), 4))
        + regime(ln ? (v.n === 1 ? 'At order 1, the logarithm of 1 + x is replaced by x: an increase of ' + fr(Math.abs(v.x), 0) + '% is read as a logarithmic change of the same amount. The approximation is excellent below 5%, mediocre above 20%.' : 'Adding terms reduces the error near zero. Above 100%, the series no longer converges: raising the order makes the gap worse.')
          : 'The exponential is equal to its expansion taken to infinity: the error falls everywhere as the order increases, and all the faster the closer x is to zero.'));
      R.survol([{ nom: 'function', f: function (t) { return t > -0.99 ? f(t) : null; }, col: C.s2, fv: function (y) { return fr(y, 3); } }, { nom: 'approximation', f: T, col: C.s1, fv: function (y) { return fr(y, 3); } }], { fx: function (t) { return 'x = ' + signe(100 * t, 0) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- intégrale et sommes de rectangles (1.4.2.4) ---------- */
  G.riemann = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Number of rectangles', min: 1, max: 60, step: 1, val: 6, f: function (x) { return fr(x, 0); } },
      { k: 'q', lab: 'Quantity purchased $q^{*}', min: 1, max: 9, step: 0.5, val: 6, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (q) { return 100 / (1 + 0.35 * q); }, F = function (q) { return 100 / 0.35 * Math.log(1 + 0.35 * q); }, ps = f(v.q), h = v.q / v.n, S = 0, i;
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: 0, y1: 105, H: p.H || 390, lx: 'quantity $q', ly: 'price, in euros', aria: 'Consumer surplus calculated as an integral' });
      for (i = 0; i < v.n; i++) { S += f((i + 1) * h) * h; el('rect', { x: R.X(i * h), y: R.Y(f((i + 1) * h)), width: Math.max(0.5, R.X(h) - R.X(0) - (v.n > 30 ? 0.3 : 1)), height: R.Y(0) - R.Y(f((i + 1) * h)), fill: C.s2, 'fill-opacity': 0.22 }, R.svg); }
      R.aire(f, function () { return ps; }, 0, v.q, C.s1, 0.2); R.segment(0, ps, v.q, ps, { stroke: C.encre, 'stroke-width': 1.4 }); R.courbe(f, 0, 10, { stroke: C.s1, 'stroke-width': 2.8 }); R.guide(v.q, ps, '$q^{*}', '$p^{*}'); R.point(v.q, ps, C.encre, 5);
      cad.legende([{ nom: 'demand', col: C.s1 }, { nom: 'rectangles', col: C.s2 }]);
      var I = F(v.q);
      cad.cotes(bloc('Sum of the rectangles', eurAvant(fr(S, 1)) + '') + bloc('Integral', eurAvant(fr(I, 1)) + '') + bloc('Consumer surplus', eurAvant(fr(I - ps * v.q, 1)) + '', ', the area between the curve and the price')
        + regime('The rectangles, placed below the curve, underestimate the area by ' + pc(100 * (I - S) / I, 1) + '. The gap tends to zero as their number increases: this limit is the integral. Here it measures what buyers were willing to pay; subtracting the expenditure gives their surplus. Illustrative demand.'));
      R.survol([{ nom: 'demand price', f: f, col: C.s1, fv: function (y) { return eurAvant(fr(y, 1)) + ''; } }], { fx: function (x) { return fr(x, 1) + ' units' + (x !== 1 ? 's' : ''); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- fonction de Cobb-Douglas : isoquantes et productivités marginales (1.4.2.5) ---------- */
  G.isoquantes = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Exponent of capital $α', min: 0.1, max: 0.9, step: 0.05, val: 0.3, f: function (x) { return fr(x, 2); } },
      { k: 'b', lab: 'Exponent of labour $β', min: 0.1, max: 0.9, step: 0.05, val: 0.7, f: function (x) { return fr(x, 2); } },
      { k: 'K', lab: 'Capital $K', min: 1, max: 9, step: 0.5, val: 4, f: function (x) { return fr(x, 1); } }, { k: 'L', lab: 'Labour $L', min: 1, max: 9, step: 0.5, val: 5, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var Y = function (K, L) { return 10 * Math.pow(K, v.a) * Math.pow(L, v.b); }, y = Y(v.K, v.L), pk = v.a * y / v.K, pl = v.b * y / v.L, tm = pl / pk, iso = function (z) { return function (L) { return Math.pow(z / 10 / Math.pow(L, v.b), 1 / v.a); }; };
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 12, H: p.H || 420, lx: 'labour $L', ly: 'capital $K', aria: 'Isoquants of a Cobb-Douglas function' });
      [0.6, 1.4, 1.8].forEach(function (c) { R.courbe(iso(c * y), 0.05, 12, { stroke: C.pale, 'stroke-width': 1.3 }, 300); });
      R.courbe(iso(y), 0.05, 12, { stroke: C.s2, 'stroke-width': 2.8 }, 300); R.courbe(function (L) { return v.K - tm * (L - v.L); }, 0, 12, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 2);
      R.guide(v.L, v.K, '', ''); R.point(v.L, v.K, C.s1, 6);
      cad.legende([{ nom: 'same output', col: C.s2 }, { nom: 'tangent, slope −MRTS', col: C.s1, tirets: true }, { nom: 'other levels', col: C.pale }]);
      var r = v.a + v.b;
      cad.cotes(bloc('Output', fr(y, 1)) + bloc('Partial derivative with respect to K', fr(pk, 2)) + bloc('with respect to L', fr(pl, 2)) + bloc('MRTS', fr(tm, 2)) + bloc('Cross derivative', fr(v.a * v.b * y / v.K / v.L, 2))
        + regime('A partial derivative measures the effect of a single factor, the other being fixed. At this point, one additional unit of labour replaces ' + fr(tm, 2) + ' units of capital without changing output. ' + (Math.abs(r - 1) < 0.001 ? 'The exponents sum to 1: doubling both factors doubles output, and paying each its marginal productivity exactly exhausts the product (Euler’s theorem).' : (r > 1 ? 'The exponents sum to more than 1: returns to scale are increasing, and paying each factor its marginal productivity would cost more than the product.' : 'The exponents sum to less than 1: returns to scale are decreasing, and there remains a profit of ' + pc(100 * (1 - r), 0) + ' of the product.'))));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- forme quadratique : courbes de niveau et nature du point critique (1.4.2.7) ---------- */
  G.quadratique = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: '$a$ (coefficient of $x^{2}$)', min: -2, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }, { k: 'b', lab: '$b$ (half the coefficient of $xy$)', min: -2, max: 2, step: 0.1, val: 0.5, f: function (x) { return fr(x, 1); } },
      { k: 'c', lab: '$c$ (coefficient of $y^{2}$)', min: -2, max: 2, step: 0.1, val: 1.5, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var Q = function (x, y) { return v.a * x * x + 2 * v.b * x * y + v.c * y * y; }, R = Repere(cad.hote, { x0: -3, x1: 3, y0: -2.4, y1: 2.4, iso: 470, lx: '$x', ly: '$y', aria: 'Level curves of a quadratic form' });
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
      cad.legende([{ nom: 'positive values', col: C.s2 }, { nom: 'negative values', col: C.s1 }, { nom: 'zero level', col: C.encre }]);
      var nat = Math.abs(D) < 0.005 ? 'The determinant is zero: the form depends on only one direction, and the criterion does not allow a conclusion for a more general function.' : (D > 0 ? (v.a > 0 ? 'Both eigenvalues are positive: the form is positive definite, the level curves are ellipses and the origin is a minimum.' : 'Both eigenvalues are negative: the form is negative definite and the origin is a maximum. This is the second-order condition for maximum profit.') : 'The eigenvalues have opposite signs: we go up in one direction and down in the other. The origin is a saddle point, neither a maximum nor a minimum.');
      cad.cotes(bloc('Determinant', fr(D, 2), ', that is, ' + htmlMath('$a$ × $c$ − $b^{2}$')) + bloc('Eigenvalues', fr(l1, 2) + ' and ' + fr(l2, 2)) + regime(nat));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- moyenne, médiane et valeur extrême (1.4.3.1) ---------- */
  G.extreme = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([{ k: 'm', lab: 'Manager’s monthly salary', min: 2000, max: 30000, step: 500, val: 12000, f: function (x) { return eurAvant(fr(x, 0)) + ''; } }, { k: 'h', lab: 'Increase granted to the other eight', min: 0, max: 500, step: 25, val: 0, f: function (x) { return eurAvant(fr(x, 0)) + ''; } }], dessiner);
    function dessiner() {
      cad.vider();
      var S = [1600, 1700, 1800, 1900, 2100, 2300, 2500, 2900].map(function (x) { return x + v.h; }).concat([v.m]).sort(function (a, b) { return a - b; }), n = S.length, moy = S.reduce(function (a, b) { return a + b; }, 0) / n, med = S[4], et = Math.sqrt(S.reduce(function (a, b) { return a + (b - moy) * (b - moy); }, 0) / n), q1 = S[2], q3 = S[6], hi = Math.max(6000, Math.ceil(v.m / 2000) * 2000 + 1000);
      var R = Repere(cad.hote, { x0: 0, x1: hi, y0: 0, y1: 10, H: p.H || 300, yt: false, lx: 'monthly wage, in euros', aria: 'Nine wages, their mean, median and quartiles' });
      var by = R.Y(4.4), bh = R.Y(3) - R.Y(4.4);
      el('rect', { x: R.X(q1), y: by, width: Math.max(1, R.X(q3) - R.X(q1)), height: bh, fill: C.s2, 'fill-opacity': 0.18, stroke: C.s2, 'stroke-width': 1.6 }, R.svg);
      R.segment(S[0], 3.7, q1, 3.7, { stroke: C.s2, 'stroke-width': 1.6 }); R.segment(q3, 3.7, S[8], 3.7, { stroke: C.s2, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });
      S.forEach(function (x) { R.point(x, 1.3, x === v.m ? C.s3 : C.encre, x === v.m ? 6.5 : 5); });
      R.segment(med, 0, med, 7.2, { stroke: C.s2, 'stroke-width': 2.6 }); R.segment(moy, 0, moy, 8.8, { stroke: C.s1, 'stroke-width': 2.6 });
      R.etiquette(med, 7.2, 'median ' + fr(med, 0), { dy: -6, col: C.s2, gras: true, anchor: 'middle' }); R.etiquette(moy, 8.8, 'mean ' + fr(moy, 0), { dy: -6, col: C.s1, gras: true, anchor: 'middle' });
      cad.legende([{ nom: 'medium', col: C.s1 }, { nom: 'median and quartiles', col: C.s2 }, { nom: 'manager', col: C.s3 }]);
      cad.cotes(bloc('Mean', eurAvant(fr(moy, 0)) + '') + bloc('Median', eurAvant(fr(med, 0)) + '') + bloc('Standard deviation', eurAvant(fr(et, 0)) + '') + bloc('Interquartile range', eurAvant(fr(q3 - q1, 0)) + '') + bloc('Employees below the mean', S.filter(function (x) { return x < moy; }).length + ' out of 9')
        + regime('A single high salary shifts the mean and the standard deviation, without changing the median or the interquartile range. The median therefore better describes the ordinary employee, while the mean makes it possible to find the total wage bill. A mean clearly above the median signals a distribution stretched upwards, like those of income or wealth. Illustrative wages.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- diversifier deux placements (1.4.3.4) ---------- */
  G.deuxActifs = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Correlation $ρ', min: -1, max: 1, step: 0.05, val: 0.2, f: function (x) { return signe(x, 2); } },
      { k: 'w', lab: 'Share invested in the risky asset', min: 0, max: 100, step: 1, val: 40, f: function (x) { return pc(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var A = { m: 3, s: 6 }, B = { m: 7, s: 18 }, sg = function (w, r) { return Math.sqrt(Math.max(0, Math.pow((1 - w) * A.s, 2) + Math.pow(w * B.s, 2) + 2 * r * w * (1 - w) * A.s * B.s)); }, mu = function (w) { return (1 - w) * A.m + w * B.m; }, cour = function (r) { var t = [], i; for (i = 0; i <= 100; i++) t.push([sg(i / 100, r), mu(i / 100)]); return t; };
      var R = Repere(cad.hote, { x0: 0, x1: 20, y0: 2, y1: 8, H: p.H || 390, lx: 'risk (standard deviation), in %', ly: 'expected return, in %', aria: 'Return and risk of a portfolio of two assets according to their correlation' });
      R.chemin(cour(1), { stroke: C.pale, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }); R.chemin(cour(-1), { stroke: C.pale, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }); R.chemin(cour(v.r), { stroke: C.s2, 'stroke-width': 2.8 });
      var c = v.r * A.s * B.s, ws = (A.s * A.s - c) / (A.s * A.s + B.s * B.s - 2 * c); ws = isFinite(ws) ? Math.max(0, Math.min(1, ws)) : 0; var w = v.w / 100;
      R.point(A.s, A.m, C.encre, 5); R.etiquette(A.s, A.m, 'safe asset', { dx: 8, dy: 16 }); R.point(B.s, B.m, C.encre, 5); R.etiquette(B.s, B.m, 'risky asset', { dy: -10, anchor: 'end' });
      R.point(sg(ws, v.r), mu(ws), C.s3, 6); R.point(sg(w, v.r), mu(w), C.s1, 7);
      cad.legende([{ nom: 'possible portfolios', col: C.s2 }, { nom: 'chosen portfolio', col: C.s1 }, { nom: 'minimum risk', col: C.s3 }, { nom: 'correlations −1 and +1', col: C.pale, tirets: true }]);
      var moyp = (1 - w) * A.s + w * B.s;
      cad.cotes(bloc('Expected return', pc(mu(w))) + bloc('Standard deviation', pc(sg(w, v.r)), ', against ' + pc(moyp) + ' as a weighted average') + bloc('Share that reduces risk the most', pc(100 * ws, 0))
        + regime(v.r > 0.99 ? 'The two assets move together: the risk of the portfolio is the average of the risks, diversification brings nothing.' : (ws > 0.005 ? 'Adding a little of the risky asset reduces total risk while increasing the expected return. The losses of one are partly offset by the gains of the other, all the more so the lower the correlation.' : 'The correlation is too strong for the risky asset to reduce total risk. The portfolio remains less risky than the weighted average of the two.') + ' Illustrative returns and risks.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- lois usuelles, espérance et dispersion (1.4.3.5) ---------- */
  G.lois = function (zone, p) {
    var cad = Cadre(zone), loi = p.loi || 'binomial', e0 = function (x) { return fr(x, 0); }, e1 = function (x) { return fr(x, 1); }, e2 = function (x) { return fr(x, 2); };
    cad.choix('Distribution', [['binomial', 'Binomial'], ['poisson', 'Poisson'], ['uniforme', 'Uniform'], ['normal', 'Normal'], ['exponentielle', 'Exponential']], loi, function (x) { G.lois(zone, { loi: x }); });
    var v = cad.curseurs({
      binomial: [{ k: 'n', lab: 'Number of trials $n', min: 1, max: 30, step: 1, val: 10, f: e0 }, { k: 'p', lab: 'Probability of success $p', min: 0.05, max: 0.95, step: 0.05, val: 0.3, f: e2 }],
      poisson: [{ k: 'l', lab: 'Average number of events $λ', min: 0.5, max: 15, step: 0.5, val: 3, f: e1 }],
      uniforme: [{ k: 'a', lab: 'Lower bound $a', min: 0, max: 5, step: 0.5, val: 2, f: e1 }, { k: 'c', lab: 'Width of the interval $b$ − $a', min: 1, max: 10, step: 0.5, val: 6, f: e1 }],
      normal: [{ k: 'm', lab: 'Expected value $μ', min: -5, max: 5, step: 0.5, val: 0, f: e1 }, { k: 's', lab: 'Standard deviation $σ', min: 0.5, max: 4, step: 0.1, val: 1.5, f: e1 }],
      exponentielle: [{ k: 'l', lab: 'Parameter $λ', min: 0.1, max: 2, step: 0.1, val: 0.5, f: e1 }]
    }[loi], dessiner);
    function dessiner() {
      cad.vider();
      var disc = loi === 'binomial' || loi === 'poisson', lf = [0], i, m, va, f, a, b, hi, dans, txt;
      for (i = 1; i <= 80; i++) lf.push(lf[i - 1] + Math.log(i));
      if (loi === 'binomial') { m = v.n * v.p; va = m * (1 - v.p); a = 0; b = v.n; f = function (k) { return k < 0 || k > v.n ? 0 : Math.exp(lf[v.n] - lf[k] - lf[v.n - k] + k * Math.log(v.p) + (v.n - k) * Math.log(1 - v.p)); }; txt = 'The binomial distribution counts the successes obtained in ' + v.n + (v.n > 1 ? ' independent trials with the same probability' : ' single trial') + ', such as the number of customers who repay their loan. Its variance is greatest when success and failure are equally likely.'; }
      if (loi === 'poisson') { m = v.l; va = v.l; a = 0; b = Math.ceil(v.l + 4 * Math.sqrt(v.l)) + 1; f = function (k) { return k < 0 ? 0 : Math.exp(-v.l + k * Math.log(v.l) - lf[k]); }; txt = 'The Poisson distribution counts rare and independent events over a given period, such as breakdowns or claims. Its expected value and its variance are equal: data more dispersed than their mean do not follow it.'; }
      if (loi === 'uniforme') { m = v.a + v.c / 2; va = v.c * v.c / 12; a = -1; b = 16; f = function (x) { return x >= v.a && x <= v.a + v.c ? 1 / v.c : 0; }; txt = 'No value in the interval is more probable than another. The density is the inverse of the width, since the total area is equal to one.'; }
      if (loi === 'normal') { m = v.m; va = v.s * v.s; a = -12; b = 12; f = function (x) { return phi((x - m) / v.s) / v.s; }; txt = 'The expected value shifts the bell curve, the standard deviation spreads it out. A little more than two values in three always lie within one standard deviation of the expected value, and 95% within two.'; }
      if (loi === 'exponentielle') { m = 1 / v.l; va = m * m; a = 0; b = 15; f = function (x) { return x < 0 ? 0 : v.l * Math.exp(-v.l * x); }; txt = 'The exponential distribution measures a duration without ageing: the probability that the wait will end within the hour does not depend on the time already spent. Short values are the most frequent, but a few very long durations raise the mean.'; }
      var s = Math.sqrt(va), k;
      if (disc) { hi = 0; dans = 0; for (k = a; k <= Math.max(b, 60); k++) { hi = Math.max(hi, f(k)); if (Math.abs(k - m) <= s + 1e-9) dans += f(k); } hi *= 1.12; }
      else { hi = loi === 'normal' ? Math.max(0.3, 1.1 * phi(0) / v.s) : (loi === 'uniforme' ? Math.max(0.3, 1.15 / v.c) : Math.max(0.55, 1.08 * v.l)); dans = loi === 'normal' ? 2 * PhiN(1) - 1 : (loi === 'uniforme' ? 1 / Math.sqrt(3) : 1 - Math.exp(-2)); }
      var R = Repere(cad.hote, { x0: disc ? -0.7 : a, x1: disc ? b + 0.7 : b, y0: 0, y1: hi, H: 390, g: 56, lx: disc ? 'value $k' : 'value $x', ly: disc ? 'probability' : 'density', xt: disc ? graduations(0, b, 6).filter(function (t) { return t === Math.round(t); }) : undefined, aria: 'Probabilities or density of a standard distribution, expected value and standard deviation' });
      if (disc) { var w = Math.min(46, Math.max(3, (R.X(1) - R.X(0)) * 0.72)); for (k = 0; k <= b; k++) el('rect', { x: R.X(k) - w / 2, y: R.Y(f(k)), width: w, height: R.Y(0) - R.Y(f(k)), fill: C.s2, 'fill-opacity': Math.abs(k - m) <= s + 1e-9 ? 0.55 : 0.22 }, R.svg); }
      else {
        var g = Math.max(a, loi === 'normal' ? a : (loi === 'uniforme' ? v.a : 0), m - s), d = Math.min(b, m + s);
        R.aire(f, function () { return 0; }, g, d, C.s2, 0.2);
        if (loi === 'uniforme') R.chemin([[a, 0], [v.a, 0], [v.a, 1 / v.c], [v.a + v.c, 1 / v.c], [v.a + v.c, 0], [b, 0]], { stroke: C.s2, 'stroke-width': 2.8 }); else R.courbe(f, a, b, { stroke: C.s2, 'stroke-width': 2.8 }, 500);
      }
      R.segment(m, 0, m, hi, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      cad.legende([{ nom: disc ? 'probability (dark: within one standard deviation)' : 'density (shaded area: within one standard deviation)', col: C.s2 }, { nom: 'expected value', col: C.s1, tirets: true }]);
      cad.cotes(bloc('Expectation', fr(m, 2)) + bloc('Variance', fr(va, 2)) + bloc('Standard deviation', fr(s, 2)) + bloc('Probability of being within one standard deviation of the expected value', pc(100 * dans, 1)) + regime(txt));
      R.survol([disc ? { nom: 'probability', f: function (x) { return f(Math.round(x)); }, col: C.s2, fv: function (y) { return pc(100 * y, 2); } } : { nom: 'density', f: f, col: C.s2, fv: function (y) { return fr(y, 3); } }], disc ? { pas: 1, fx: function (x) { return String(Math.round(x)); } } : {});
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- loi binomiale et ses approximations (1.4.3.5) ---------- */
  G.binomiale = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Number of trials $n', min: 5, max: 200, step: 5, val: 50, f: function (x) { return fr(x, 0); } },
      { k: 'p', lab: 'Probability of success $p', min: 1, max: 99, step: 1, val: 10, f: function (x) { return pc(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var n = v.n, q = v.p / 100, m = n * q, s = Math.sqrt(n * q * (1 - q)), lf = [0], i; for (i = 1; i <= Math.max(n, 220); i++) lf.push(lf[i - 1] + Math.log(i));
      var B = function (k) { return k < 0 || k > n ? 0 : Math.exp(lf[n] - lf[k] - lf[n - k] + k * Math.log(q) + (n - k) * Math.log(1 - q)); }, Po = function (k) { return k < 0 ? 0 : Math.exp(-m + k * Math.log(m) - lf[k]); }, No = function (x) { return phi((x - m) / s) / s; };
      var a = Math.max(0, Math.floor(m - 4.2 * s) - 1), b = Math.min(n, Math.ceil(m + 4.2 * s) + 1), hi = 0, ep = 0, en = 0, k; for (k = a; k <= b; k++) hi = Math.max(hi, B(k), Po(k)); for (k = 0; k <= n; k++) { ep += Math.abs(B(k) - Po(k)) / 2; en += Math.abs(B(k) - (PhiN((k + 0.5 - m) / s) - PhiN((k - 0.5 - m) / s))) / 2; }
      var R = Repere(cad.hote, { x0: a - 0.7, x1: b + 0.7, y0: 0, y1: hi * 1.12, H: p.H || 390, g: 56, lx: 'number of successes', ly: 'probability', xt: graduations(a, b, 6).filter(function (t) { return t === Math.round(t); }), aria: 'Binomial, Poisson and normal distributions' });
      var w = Math.max(1.5, (R.X(1) - R.X(0)) * 0.72);
      for (k = a; k <= b; k++) el('rect', { x: R.X(k) - w / 2, y: R.Y(B(k)), width: w, height: R.Y(0) - R.Y(B(k)), fill: C.s2, 'fill-opacity': 0.3 }, R.svg);
      R.courbe(No, a - 0.7, b + 0.7, { stroke: C.s1, 'stroke-width': 2.4 }); for (k = a; k <= b; k++) R.point(k, Po(k), C.s3, 3.6);
      cad.legende([{ nom: 'binomial distribution', col: C.s2 }, { nom: 'normal distribution with the same moments', col: C.s1 }, { nom: 'Poisson distribution with the same expectation', col: C.s3 }]);
      cad.cotes(bloc('Expectation', fr(m, 1)) + bloc('Standard deviation', fr(s, 2)) + bloc('Deviation from the normal distribution', pc(100 * en, 1)) + bloc('from the Poisson distribution', pc(100 * ep, 1))
        + regime((ep < en ? 'Success is rare: the Poisson distribution is the better approximation here.' : 'The average number of successes and failures is high enough: the normal distribution is the better approximation here.') + ' With a probability of 1 or 2%, the distribution is asymmetric and comes close to the Poisson distribution; as the number of trials increases, it becomes symmetric and takes the shape of a bell. The deviation displayed is the largest possible difference in probability for the same event.'));
      R.survol([{ nom: 'binomial', f: function (x) { return B(Math.round(x)); }, col: C.s2, fv: function (y) { return pc(100 * y, 2); } }, { nom: 'Poisson', f: function (x) { return Po(Math.round(x)); }, col: C.s3, fv: function (y) { return pc(100 * y, 2); } }, { nom: 'normal', f: function (x) { return No(Math.round(x)); }, col: C.s1, fv: function (y) { return pc(100 * y, 2); } }], { pas: 1, fx: function (x) { return Math.round(x) + ' successes'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- théorème central limite (1.4.3.6) ---------- */
  G.tcl = function (zone, p) {
    var cad = Cadre(zone), loi = p.loi || 'expo', NOMS = { expo: 'Exponential', unif: 'Uniform', bern: 'Biased coin (10% success)' };
    cad.choix('Distribution of each observation', [['expo', NOMS.expo], ['unif', NOMS.unif], ['bern', NOMS.bern]], loi, function (x) { G.tcl(zone, { loi: x }); });
    var v = cad.curseurs([{ k: 'n', lab: 'Sample size $n', min: 1, max: 100, step: 1, val: 5, f: function (x) { return fr(x, 0); } }, { k: 'e', lab: 'Series of draws', min: 1, max: 20, step: 1, val: 1, f: function (x) { return 'no. ' + x; } }], dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(v.e * 131 + 7), M = 3000, n = v.n, tir = loi === 'expo' ? function () { return -Math.log(1 - h.u()) - 1; } : (loi === 'unif' ? function () { return (h.u() - 0.5) * Math.sqrt(12); } : function () { return ((h.u() < 0.1 ? 1 : 0) - 0.1) / 0.3; });
      var nb = 40, bins = [], i, j, inn = 0; for (i = 0; i < nb; i++) bins.push(0);
      for (i = 0; i < M; i++) { var s = 0; for (j = 0; j < n; j++) s += tir(); s /= Math.sqrt(n); if (Math.abs(s) <= 1.96) inn++; var b = Math.floor((s + 4) / 8 * nb); if (b >= 0 && b < nb) bins[b]++; }
      var d = bins.map(function (c) { return c / M / (8 / nb); }), hi = Math.max(0.5, Math.min(1.6, Math.max.apply(null, d) * 1.08));
      var R = Repere(cad.hote, { x0: -4, x1: 4, y0: 0, y1: hi, H: p.H || 390, lx: 'centred and standardised mean', ly: 'density', aria: 'Simulated distribution of a sample mean and normal distribution' });
      d.forEach(function (y, i) { var x = -4 + 8 / nb * i, yy = Math.min(y, hi); el('rect', { x: R.X(x) + 0.5, y: R.Y(yy), width: R.X(x + 8 / nb) - R.X(x) - 1, height: R.Y(0) - R.Y(yy), fill: C.s2, 'fill-opacity': 0.32 }, R.svg); });
      R.courbe(phi, -4, 4, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: '3,000 simulated means', col: C.s2 }, { nom: 'standard normal distribution', col: C.s1 }]);
      cad.cotes(bloc('Means between −1.96 and 1.96', pc(100 * inn / M, 1), ', against 95% expected') + bloc('Theoretical skewness', fr((loi === 'expo' ? 2 : (loi === 'unif' ? 0 : 0.8 / 0.3)) / Math.sqrt(n), 2), ', zero for the normal distribution') + bloc('Standard deviation of the mean', '1/√' + n + ' = ' + fr(1 / Math.sqrt(n), 2), ' times that of one observation')
        + regime((n === 1 ? 'With a single observation, we find the initial distribution, which looks nothing like a bell.' : (n < 20 ? 'The distribution of the mean is already close to a bell, but the initial asymmetry is still visible.' : 'The distribution of the mean is very close to the normal distribution, whatever the initial distribution.')) + ' The central limit theorem explains why the normal distribution is used to construct confidence intervals, even for incomes or durations that do not follow it. The more asymmetric the initial distribution, the larger the sample needed. Simulated data.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- intervalles de confiance simulés (1.4.3.7) ---------- */
  G.intervalles = function (zone, p) {
    var cad = Cadre(zone), Z = { 80: 1.282, 90: 1.645, 95: 1.96, 99: 2.576 }, niv = [80, 90, 95, 99];
    var v = cad.curseurs([
      { k: 'n', lab: 'Size of each sample $n', min: 10, max: 400, step: 10, val: 50, f: function (x) { return fr(x, 0); } },
      { k: 'c', lab: 'Confidence level', min: 0, max: 3, step: 1, val: 2, f: function (x) { return niv[x] + '%'; } }, { k: 'e', lab: 'Series of draws', min: 1, max: 30, step: 1, val: 1, f: function (x) { return 'no. ' + x; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(v.e * 211 + 3), MU = 2100, SI = 600, z = Z[niv[v.c]], K = 40, i, ok = 0, R = Repere(cad.hote, { x0: 1600, x1: 2600, y0: 0, y1: K + 1, H: p.H || 440, yt: false, lx: 'estimated average wage, in euros', aria: 'Forty simulated confidence intervals and the population mean' });
      R.segment(MU, 0, MU, K + 1, { stroke: C.encre, 'stroke-width': 1.8 });
      for (i = 1; i <= K; i++) { var m = MU + SI / Math.sqrt(v.n) * h.n(), d = z * SI / Math.sqrt(v.n), bon = Math.abs(m - MU) <= d; if (bon) ok++; R.segment(m - d, i, m + d, i, { stroke: bon ? C.s2 : C.s1, 'stroke-width': bon ? 2 : 3 }); R.point(m, i, bon ? C.s2 : C.s1, 2.8); }
      cad.legende([{ nom: 'interval that contains the true mean', col: C.s2 }, { nom: 'interval that misses it', col: C.s1 }]);
      cad.cotes(bloc('Correct intervals', ok + ' of ' + K, ', against ' + fr(K * niv[v.c] / 100, 0) + ' expected on average') + bloc('Margin of error', '± ' + eurAvant(fr(z * SI / Math.sqrt(v.n), 0)) + '')
        + regime('Each line is a different poll, conducted in the same population, whose average wage is €2,100. The confidence level concerns the method: over a large number of polls, ' + niv[v.c] + '% of the intervals contain the true value. We do not know whether the one that we have calculated is among them. Halving the margin requires four times as many observations. Simulated data, known standard deviation of €600.'));
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- test, seuil et puissance (1.4.3.7) ---------- */
  G.puissance = function (zone, p) {
    var cad = Cadre(zone), SE = [[1, 2.326], [2.5, 1.96], [5, 1.645], [10, 1.282]];
    var v = cad.curseurs([
      { k: 'd', lab: 'True effect, in % of a standard deviation', min: 0, max: 100, step: 5, val: 30, f: function (x) { return pc(x, 0); } }, { k: 'n', lab: 'Number of observations $n', min: 10, max: 400, step: 10, val: 50, f: function (x) { return fr(x, 0); } },
      { k: 'a', lab: 'Test level (one-sided)', min: 0, max: 3, step: 1, val: 2, f: function (x) { return pc(SE[x][0]); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var mu = v.d / 100 * Math.sqrt(v.n), z = SE[v.a][1], al = SE[v.a][0], pw = 1 - PhiN(z - mu), x1 = Math.max(6, Math.ceil(mu + 3.5)), H1 = function (x) { return phi(x - mu); };
      var R = Repere(cad.hote, { x0: -4, x1: x1, y0: 0, y1: 0.46, H: p.H || 380, yt: false, lx: 'test statistic', aria: 'Distributions of the statistic under the two hypotheses, threshold and power' });
      var zero = function () { return 0; };
      R.aire(H1, zero, z, x1, C.s2, 0.25); if (v.d > 0) R.aire(H1, zero, -4, z, C.s3, 0.2); R.aire(phi, zero, z, x1, C.s1, 0.55);
      R.courbe(phi, -4, x1, { stroke: C.s1, 'stroke-width': 2.4 }); if (v.d > 0) R.courbe(H1, -4, x1, { stroke: C.s2, 'stroke-width': 2.4 });
      R.segment(z, 0, z, 0.44, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }); R.etiquette(z, 0.43, 'critical value ' + fr(z, 2), { dx: 8, gras: true });
      cad.legende([{ nom: 'no effect', col: C.s1 }, { nom: 'with the chosen effect', col: C.s2 }, { nom: 'missed effect', col: C.s3 }]);
      var need = v.d > 0 ? Math.ceil(Math.pow((z + 0.8416) / (v.d / 100), 2)) : null;
      cad.cotes(bloc('Type I error', pc(al)) + (v.d > 0 ? bloc('Type II error', pc(100 * (1 - pw), 0)) + bloc('Power', pc(100 * pw, 0)) + bloc('Observations needed for 80% power', fr(need, 0)) : '')
        + regime(v.d === 0 ? 'There is no effect, and yet the test announces one in ' + pc(al) + ' of cases. Testing twenty ineffective measures at the 5% level, one will be found “effective” on average.' : (pw < 0.5 ? 'The effect exists, but the test will miss it more than half the time: the sample is too small. Not rejecting the null hypothesis does not prove the absence of an effect.' : (pw < 0.8 ? 'The test detects the effect most of the time, without reaching the 80% usually targeted in an evaluation.' : 'The sample is large enough to detect this effect.')) + ' Lowering the test level reduces false discoveries and increases missed effects: only a larger sample improves both.'));
      R.survol([{ nom: 'no effect', f: phi, col: C.s1, fv: function (y) { return fr(y, 3); } }, { nom: 'with effect', f: v.d > 0 ? H1 : zero, col: C.s2, fv: function (y) { return fr(y, 3); } }], { fx: function (x) { return fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 2, lot 2 (22 décembre 2026) ====================== */
  function euro(x, d) { return eurAvant(fr(x, d === undefined ? 0 : d)) + ''; }

  /* ---------- faire ou faire faire : coûts de transaction (2.1.1.1) ---------- */
  G.gouvernance = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'k', lab: 'Asset specificity', min: 0, max: 10, step: 0.1, val: 4, f: function (x) { return fr(x, 1); } },
      { k: 'e', lab: 'Cost advantage of specialised suppliers', min: 0, max: 40, step: 1, val: 18, f: function (x) { return fr(x, 0); } },
      { k: 'u', lab: 'Uncertainty (difficulty of writing the contract)', min: 0.5, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var M = function (k) { return 60 + v.u * (2 + 0.75 * k * k); }, H = function (k) { return 60 + v.e * Math.exp(-0.12 * k) + 8 + 0.8 * k; }, X = function (k) { return 60 + 0.45 * v.e * Math.exp(-0.12 * k) + 5 + v.u * 0.3 * k * k; }, k = v.k, C3 = [['market', M, C.s2], ['hybrid form', X, C.s3], ['integration', H, C.s1]];
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: 50, y1: 140, H: p.H || 390, yt: false, lx: 'asset specificity', ly: 'total production and transaction cost', aria: 'Costs of the market, the hybrid form and integration according to asset specificity' });
      C3.forEach(function (c) { R.courbe(c[1], 0, 10, { stroke: c[2], 'stroke-width': 2.4 }); });
      var best = C3.slice().sort(function (a, b) { return a[1](k) - b[1](k); })[0];
      R.segment(k, 50, k, best[1](k), { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); R.point(k, best[1](k), best[2], 7);
      cad.legende(C3.map(function (c) { return { nom: c[0], col: c[2] }; }));
      var s1 = null, s2 = null, x; for (x = 0; x <= 10; x += 0.01) { if (s1 === null && M(x) > Math.min(X(x), H(x))) s1 = x; if (s2 === null && H(x) < Math.min(X(x), M(x))) s2 = x; }
      cad.cotes('<span><em>Least costly solution</em> <b>' + best[0] + '</b></span>' + (s1 !== null ? '<span><em>The market prevails up to</em> <b>' + fr(s1, 1) + '</b></span>' : '') + (s2 !== null ? '<span><em>Integration from</em> <b>' + fr(s2, 1) + '</b></span>' : '')
        + '<span class="gc-regime">' + (best[0] === 'market' ? 'The good is standard: a supplier can sell it to others, produces on a large scale, and competition limits opportunism.' : (best[0] === 'integration' ? 'The investment has almost no value outside the relationship. Each party can threaten to break with the other, and renegotiations would cost more than the supplier’s cost advantage: the firm produces in-house.' : 'The relationship already commits both parties without justifying a merger: a long-term contract, a franchise or a joint venture is enough to protect them.')) + ' Greater uncertainty brings forward the point at which the firm integrates. Illustrative curves, in the spirit of Williamson.</span>');
      R.survol(C3.map(function (c) { return { nom: c[0], f: c[1], col: c[2], fv: function (y) { return fr(y, 0); } }; }), { fx: function (x) { return 'specificity ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- incitation optimale dans la relation d'agence (2.1.1.1) ---------- */
  G.agence = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Variable share $b$ paid to the agent', min: 0, max: 100, step: 1, val: 80, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'r', lab: 'Agent’s risk aversion', min: 0, max: 4, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 's', lab: 'Share of chance in the result (variance)', min: 0, max: 3, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var W = function (b) { return 100 * (b - b * b / 2 - v.r * v.s * b * b / 2) / 0.5; }, bs = 1 / (1 + v.r * v.s), b = v.b / 100;
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: Math.min(0, Math.max(-100, Math.floor(W(1) / 20) * 20), Math.max(-500, Math.floor(1.08 * W(b) / 20) * 20)), y1: 110, H: p.H || 380, lx: 'variable share, in %', ly: 'surplus of the relationship, in % of the maximum', aria: 'Surplus created according to the variable share of pay' });
      R.segment(0, 100, 100, 100, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }); R.etiquette(2, 100, 'observable effort', { dy: -6, col: C.gris });
      R.courbe(function (x) { return W(x / 100); }, 0, 100, { stroke: C.s1, 'stroke-width': 2.8 }); R.guide(100 * bs, W(bs), '', null); R.point(100 * bs, W(bs), C.encre, 5.5); R.etiquette(100 * bs, W(bs), 'optimum ' + fr(100 * bs, 0) + '%', { dy: -12, anchor: 'middle', gras: true }); R.point(v.b, W(b), C.s2, 7);
      cad.cotes('<span><em>Effort provided</em> <b>' + fr(100 * b, 0) + '%</b> of the useful maximum</span><span><em>Risk premium to be paid</em> <b>' + fr(100 * v.r * v.s * b * b, 0) + '%</b> of the maximum surplus</span><span><em>Surplus obtained</em> <b>' + fr(W(b), 0) + '%</b></span>'
        + '<span class="gc-regime">' + (v.r * v.s < 0.05 ? 'The agent does not fear risk, or the result depends only on their effort: they should be left the whole gain, like a franchisee or a self-employed worker.' : (b > bs + 0.03 ? 'The bonus is too large: the agent works harder, but demands to be paid for a risk that they do not control.' : (b < bs - 0.03 ? 'The bonus is too small: the agent is well insured, but provides little effort.' : 'The variable share balances incentive and insurance.'))) + ' The more the result depends on chance, the more fixed pay must be: this explains why an office worker or a teacher rarely receives a large variable share. Agent with constant risk aversion and quadratic cost of effort.</span>');
      R.survol([{ nom: 'surplus', f: function (x) { return W(x / 100); }, col: C.s1, fv: function (y) { return fr(y, 0) + '%'; } }], { fx: function (x) { return 'variable share ' + fr(x, 0) + '%'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- effets de réseau et masse critique (2.1.1.2) ---------- */
  G.reseau = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'p', lab: 'Membership price', min: 0, max: 30, step: 0.5, val: 16, f: function (x) { return euro(x, 1); } }, { k: 'a', lab: 'Strength of the network effect', min: 20, max: 160, step: 5, val: 100, f: function (x) { return fr(x, 0); } },
      { k: 'n', lab: 'Initial members', min: 0, max: 100, step: 1, val: 15, f: function (x) { return fr(x, 0) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      // l'usager d'indice i (de 1 à 0) valorise le réseau i·a·n ; adhésion voulue n' = 1 − p/(a n)
      var f = function (n) { return n <= 0 ? 0 : Math.max(0, 1 - v.p / (v.a * n)); }, D = 1 - 4 * v.p / v.a, lo = D >= 0 ? (1 - Math.sqrt(D)) / 2 : null, hi = D >= 0 ? (1 + Math.sqrt(D)) / 2 : null, P = [], n = v.n / 100, i;
      for (i = 0; i < 30; i++) { P.push([100 * n, i ? 100 * n : 0], [100 * n, 100 * f(n)]); n = f(n); P.push([100 * n, 100 * n]); if (n === 0) break; }
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, iso: 470, lx: 'expected members, in %', ly: 'actual members, in %', aria: 'Joining a platform according to the number of members expected' });
      R.segment(0, 0, 100, 100, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.courbe(function (x) { return 100 * f(x / 100); }, 0.1, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 500); R.chemin(P, { stroke: C.s1, 'stroke-width': 1.8 });
      if (lo !== null) { R.point(100 * lo, 100 * lo, C.s3, 6); R.etiquette(100 * lo, 100 * lo, 'critical mass ' + fr(100 * lo, 0) + '%', { dx: 10, dy: 16, gras: true, col: C.s3 }); R.point(100 * hi, 100 * hi, C.encre, 6); R.etiquette(100 * hi, 100 * hi, 'high equilibrium ' + fr(100 * hi, 0) + '%', { dx: -10, dy: -10, anchor: 'end', gras: true }); }
      R.point(v.n, 0, C.s1, 5);
      cad.legende([{ nom: 'membership', col: C.s2 }, { nom: 'fulfilled expectations', col: C.gris, tirets: true }, { nom: 'path', col: C.s1 }]);
      var ok = lo !== null && v.n / 100 >= lo;
      cad.cotes((lo !== null ? '<span><em>Critical mass</em> <b>' + fr(100 * lo, 0) + '%</b></span><span><em>Revenue at the high equilibrium</em> <b>' + eurAvant(fr(v.p * hi, 1)) + '</b> per potential user</span>' : '') + '<span><em>Outcome</em> <b>' + (ok ? fr(100 * hi, 0) + '%' : '0%') + '</b></span>'
        + '<span class="gc-regime">' + (lo === null ? 'The price exceeds a quarter of the strength of the network: no size can be sustained and the platform disappears, whatever its start.' : (ok ? 'The start exceeds critical mass: each arrival attracts others until the high equilibrium.' : 'The start is below critical mass: the first members find few people, leave again, and the network empties.') + ' Lowering the price reduces the threshold to be crossed. This is why platforms often offer free access to their first users, before charging for it. Illustrative model.') + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- courbe d'expérience (2.2.1.3) ---------- */
  G.experience = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Cost reduction with each doubling of cumulative output', min: 0, max: 35, step: 1, val: 20, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'm', lab: 'Leader’s cumulative output relative to the follower’s', min: 1, max: 8, step: 0.5, val: 3, f: function (x) { return '× ' + fr(x, 1); } }, { k: 'q', lab: 'Follower’s cumulative output (thousands)', min: 1, max: 30, step: 1, val: 8, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var b = Math.log(1 - v.t / 100) / Math.LN2, c = function (q) { return 100 * Math.pow(q, b); }, qs = v.q, qm = v.q * v.m, X1 = Math.max(60, Math.ceil(qm / 20) * 20 + 10), cs = c(qs), cm = c(qm);
      var R = Repere(cad.hote, { x0: 1, x1: X1, y0: 0, y1: 105, H: p.H || 380, lx: 'cumulative output, in thousands', ly: 'unit cost, first thousand = 100', aria: 'Experience curve and cost gap between two firms' });
      R.courbe(c, 1, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 300); R.segment(1, cs, qs, cs, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); R.segment(1, cm, qm, cm, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      R.point(qs, cs, C.s3, 6.5); R.etiquette(qs, cs, 'follower ' + fr(cs, 0), { dx: 9, dy: -8, col: C.s3, gras: true }); R.point(qm, cm, C.s2, 6.5); R.etiquette(qm, cm, 'leader ' + fr(cm, 0), { dx: 9, dy: v.m < 1.3 ? 20 : -8, col: C.s2, gras: true });
      cad.cotes('<span><em>Leader’s cost advantage</em> <b>' + fr(100 * (1 - cm / cs), 0) + '%</b></span><span><em>Doublings of output between the two</em> <b>' + fr(Math.log(v.m) / Math.LN2, 1) + '</b></span>'
        + '<span class="gc-regime">' + (v.t < 1 ? 'Without learning, cumulative size provides no cost advantage.' : 'The gap depends only on the ratio of cumulative outputs: the follower lowers its costs too, but catches up with the leader only if it grows faster. The effect wears off over time, because cumulative output must double each time to obtain the same reduction. It offers poor protection against a change of technique, which takes all competitors back to the start.') + ' Illustrative values.</span>');
      R.survol([{ nom: 'unit cost', f: c, col: C.s1, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return fr(x, 0) + ' thousand'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- quantité économique de commande (2.3.1.3) ---------- */
  G.wilson = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'D', lab: 'Annual demand $D', min: 1000, max: 30000, step: 500, val: 12000, f: function (x) { return fr(x, 0); } }, { k: 'S', lab: 'Cost of an order $S', min: 5, max: 200, step: 5, val: 60, f: function (x) { return euro(x); } },
      { k: 'c', lab: 'Unit purchase price $c', min: 2, max: 100, step: 1, val: 10, f: function (x) { return euro(x); } }, { k: 'i', lab: 'Annual holding rate $i', min: 5, max: 40, step: 1, val: 18, f: function (x) { return fr(x, 0) + '%'; } }, { k: 'Q', lab: 'Quantity ordered $Q', min: 50, max: 2500, step: 10, val: 1500, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var h = v.c * v.i / 100, A = function (q) { return v.D / q * v.S; }, B = function (q) { return q / 2 * h; }, T = function (q) { return A(q) + B(q); }, qs = Math.sqrt(2 * v.D * v.S / h), X1 = Math.max(2500, Math.min(6000, qs * 1.6)), hi = Math.min(T(qs) * 7, Math.max(T(v.Q) * 1.15, T(qs) * 2.2));
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: hi, H: p.H || 400, g: 60, lx: 'quantity ordered $Q', ly: 'annual cost, in euros', aria: 'Ordering cost, holding cost and total cost according to the quantity ordered' });
      R.courbe(A, 20, X1, { stroke: C.s2, 'stroke-width': 2 }, 400); R.courbe(B, 0, X1, { stroke: C.s3, 'stroke-width': 2 }, 2); R.courbe(T, 20, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 400);
      if (qs < X1) { R.guide(qs, T(qs), '', null); R.point(qs, T(qs), C.encre, 6); R.etiquette(qs, T(qs), '$Q^{*}$ = ' + fr(qs, 0), { dy: -12, anchor: 'middle', gras: true }); } R.point(v.Q, T(v.Q), C.s1, 6.5);
      cad.legende([{ nom: 'orders', col: C.s2 }, { nom: 'stock holding', col: C.s3 }, { nom: 'total', col: C.s1 }]);
      cad.cotes('<span><em>Annual cost chosen</em> <b>' + euro(T(v.Q)) + '</b></span><span><em>Minimum cost</em> <b>' + euro(T(qs)) + '</b></span><span><em>Additional cost</em> <b>' + fr(100 * (T(v.Q) / T(qs) - 1), 0) + '%</b></span><span><em>Orders per year at the optimum</em> <b>' + fr(v.D / qs, 1) + '</b></span>'
        + '<span class="gc-regime">At the minimum, the two costs are equal. The curve is flat around this point: ordering ' + fr(v.Q / qs, 1) + ' times the optimal quantity increases the cost by only ' + fr(100 * (T(v.Q) / T(qs) - 1), 0) + '%. An estimation error therefore has few consequences. Quadrupling demand only doubles the optimal quantity, which explains part of the advantage of large firms.</span>');
      R.survol([{ nom: 'orders', f: A, col: C.s2, fv: euro }, { nom: 'holding', f: B, col: C.s3, fv: euro }, { nom: 'total', f: T, col: C.s1, fv: euro }], { fx: function (x) { return fr(x, 0) + ' units'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le vendeur de journaux et le contrat de rachat (2.3.1.3) ---------- */
  G.vendeur = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'p', lab: 'Selling price', min: 60, max: 200, step: 5, val: 100, f: euro }, { k: 'c', lab: 'Purchase cost', min: 20, max: 90, step: 5, val: 50, f: euro }, { k: 'b', lab: 'Return or clearance value of an unsold item', min: 0, max: 45, step: 5, val: 10, f: euro },
      { k: 's', lab: 'Demand uncertainty (standard deviation)', min: 5, max: 60, step: 1, val: 30, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function inv(q) { var a = -5, b = 5, i; for (i = 0; i < 60; i++) { var m = (a + b) / 2; if (PhiN(m) < q) a = m; else b = m; } return (a + b) / 2; }
    function dessiner() {
      cad.vider();
      var b = Math.min(v.b, v.c - 5), pr = Math.max(v.p, v.c + 5), F = (pr - v.c) / (pr - b), z = inv(F), Q = 200 + z * v.s, d = function (x) { return phi((x - 200) / v.s) / v.s; }, hi = d(200) * 1.18, x0 = 0, x1 = 400;
      var R = Repere(cad.hote, { x0: x0, x1: x1, y0: 0, y1: hi, H: p.H || 370, yt: false, lx: 'demand', aria: 'Distribution of demand and quantity to order' });
      var zero = function () { return 0; }; R.aire(d, zero, x0, Q, C.s2, 0.25); R.aire(d, zero, Q, x1, C.s1, 0.35); R.courbe(d, x0, x1, { stroke: C.encre, 'stroke-width': 2.2 }, 300);
      R.segment(200, 0, 200, d(200), { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }); R.segment(Q, 0, Q, hi, { stroke: C.s1, 'stroke-width': 2.4 }); R.etiquette(Q, hi * 0.97, 'order ' + fr(Q, 0), { dx: z >= 0 ? 8 : -8, anchor: z >= 0 ? 'start' : 'end', col: C.s1, gras: true });
      cad.legende([{ nom: 'demand met', col: C.s2 }, { nom: 'stockout', col: C.s1 }]);
      cad.cotes('<span><em>Margin lost per missed sale</em> <b>' + euro(pr - v.c) + '</b></span><span><em>Loss per unsold item</em> <b>' + euro(v.c - b) + '</b></span><span><em>Critical fractile</em> <b>' + fr(100 * F, 0) + '%</b></span><span><em>Deviation from average demand</em> <b>' + signe(Q - 200, 0) + '</b></span>'
        + '<span class="gc-regime">' + (Math.abs(F - 0.5) < 0.02 ? 'The two errors cost the same: average demand should be ordered.' : (F > 0.5 ? 'Missing a sale costs more than an unsold item: more than average demand should be ordered, and leftovers accepted.' : 'An unsold item costs more than a missed sale: less than average demand should be ordered, and stockouts accepted.')) + ' A supplier that takes back unsold items at a better price encourages the distributor to order more. Uncertainty moves the order away from the average in the direction dictated by costs. Average demand of 200 units, normally distributed.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- CUMP et PEPS lorsque les prix varient (2.3.1.2) ---------- */
  G.stocks = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'g', lab: 'Change in the purchase price at each delivery', min: -10, max: 15, step: 1, val: 6, f: function (x) { return signe(x, 0) + '%'; } }, { k: 'q', lab: 'Units sold, out of 400 purchased', min: 50, max: 400, step: 10, val: 280, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = [0, 1, 2, 3].map(function (i) { return 10 * Math.pow(1 + v.g / 100, i); }), tot = P.reduce(function (a, b) { return a + 100 * b; }, 0), cump = tot / 400, r = v.q, cp = 0, i; for (i = 0; i < 4; i++) { var u = Math.min(100, r); cp += u * P[i]; r -= u; }
      var cc = cump * v.q, der = P[3], CA = 15 * v.q, L = [['FIFO', cp, tot - cp], ['WAC', cc, tot - cc], ['Replacement', der * v.q, null]], hi = Math.max(CA, tot, der * v.q) * 1.1;
      var R = Repere(cad.hote, { x0: 0, x1: 3, y0: 0, y1: hi, H: p.H || 370, g: 58, xt: false, ly: 'cost of sales and closing stock, in euros', aria: 'Cost of sales and closing stock according to the valuation method' });
      L.forEach(function (l, k) {
        var x = R.X(k + 0.22), w = R.X(0.56) - R.X(0); el('rect', { x: x, y: R.Y(l[1]), width: w, height: R.Y(0) - R.Y(l[1]), fill: C.s1, 'fill-opacity': k === 2 ? 0.35 : 0.85 }, R.svg);
        if (l[2] !== null && l[2] > 0.5) el('rect', { x: x, y: R.Y(l[1] + l[2]), width: w, height: R.Y(l[1]) - R.Y(l[1] + l[2]) - 2, fill: C.s2, 'fill-opacity': 0.55 }, R.svg);
        el('text', { x: x + w / 2, y: R.Y(l[1]) + 18, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600, fill: k === 2 ? C.encre : '#FFFFFF' }, R.svg).textContent = fr(l[1], 0); R.etiquette(k + 0.5, 0, l[0], { dy: 18, anchor: 'middle', gras: true, fond: false });
      });
      el('line', { x1: R.X(0), x2: R.X(3), y1: R.Y(CA), y2: R.Y(CA), stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, R.svg);
      cad.legende([{ nom: 'cost of sales', col: C.s1 }, { nom: 'closing stock', col: C.s2 }, { nom: 'turnover, ' + eurAvant(fr(CA, 0)) + '', col: C.encre, tirets: true }]);
      cad.cotes('<span><em>FIFO margin</em> <b>' + euro(CA - cp) + '</b></span><span><em>WAC margin</em> <b>' + euro(CA - cc) + '</b></span><span><em>Margin at replacement cost</em> <b>' + euro(CA - der * v.q) + '</b></span>'
        + '<span class="gc-regime">' + (Math.abs(v.g) < 0.5 ? 'With stable prices, the two methods give the same result.' : (v.g > 0 ? 'Prices are rising: the first-in, first-out method charges the oldest, and therefore cheapest, purchases to sales. It shows the highest margin and closing stock. Part of this margin will have to be spent on rebuilding the stock at the new price.' : 'Prices are falling: the first-in, first-out method charges the oldest, and therefore most expensive, purchases to sales, and shows the lowest margin.')) + ' Four deliveries of 100 units, the first at €10, resold at €15.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- seuil de rentabilité et levier opérationnel (2.3.2.4) ---------- */
  G.seuil = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'f', lab: 'Annual fixed costs', min: 0, max: 600, step: 10, val: 300, f: function (x) { return eurAvant(fr(x, 0)) + 'k'; } }, { k: 'm', lab: 'Contribution margin ratio', min: 10, max: 90, step: 1, val: 40, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'c', lab: 'Turnover', min: 50, max: 1500, step: 10, val: 1000, f: function (x) { return eurAvant(fr(x, 0)) + 'k'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var m = v.m / 100, ch = function (x) { return v.f + (1 - m) * x; }, sr = v.f / m, r = m * v.c - v.f, R = Repere(cad.hote, { x0: 0, x1: 1500, y0: 0, y1: 1500, H: p.H || 400, g: 56, lx: 'turnover, in thousands of euros', ly: 'thousands of euros', aria: 'Turnover, costs and break-even point' });
      if (sr < 1500) R.aire(function (x) { return x; }, ch, sr, 1500, C.s2, 0.14); R.aire(ch, function (x) { return x; }, 0, Math.min(1500, sr), C.s1, 0.12);
      R.segment(0, v.f, 1500, v.f, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.courbe(ch, 0, 1500, { stroke: C.s1, 'stroke-width': 2.6 }, 2); R.courbe(function (x) { return x; }, 0, 1500, { stroke: C.s2, 'stroke-width': 2.6 }, 2);
      if (sr < 1500) { R.guide(sr, sr, '', null); R.point(sr, sr, C.encre, 6); R.etiquette(sr, sr, 'threshold ' + fr(sr, 0), { dx: -10, dy: -8, anchor: 'end', gras: true }); }
      R.segment(v.c, ch(v.c), v.c, v.c, { stroke: r >= 0 ? C.s2 : C.s1, 'stroke-width': 5 });
      cad.legende([{ nom: 'turnover', col: C.s2 }, { nom: 'total costs', col: C.s1 }, { nom: 'fixed costs', col: C.gris, tirets: true }]);
      var lev = Math.abs(r) > 0.5 ? m * v.c / r : null, jour = Math.round(360 * sr / v.c);
      cad.cotes('<span><em>Break-even point</em> <b>' + eurAvant(fr(sr, 0)) + 'k</b></span><span><em>Profit</em> <b>' + eurAvant(signe(r, 0)) + 'k</b></span>' + (r > 0.5 ? '<span><em>Break-even date</em> <b>day ' + jour + '</b> of 360</span><span><em>Safety margin</em> <b>' + fr(100 * (v.c - sr) / v.c, 0) + '%</b></span><span><em>Operating leverage</em> <b>' + fr(lev, 1) + '</b></span>' : '')
        + '<span class="gc-regime">' + (r > 0.5 ? 'If sales increase by 1%, profit increases by ' + fr(lev, 1) + '%, and it falls by as much if they decline. A firm with high fixed costs earns a great deal above the break-even point and quickly loses below it.' : 'Sales do not cover fixed costs. The firm must sell more, raise its unit margin or reduce its fixed costs, for example by renting instead of buying.') + '</span>');
      R.survol([{ nom: 'costs', f: ch, col: C.s1, fv: function (y) { return eurAvant(fr(y, 0)) + 'k'; } }, { nom: 'profit', f: function (x) { return m * x - v.f; }, col: C.encre, fv: function (y) { return eurAvant(signe(y, 0)) + 'k'; } }], { fx: function (x) { return 'sales ' + eurAvant(fr(x, 0)) + 'k'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- effet de levier financier (2.3.2.3) ---------- */
  G.levier = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'e', lab: 'Return on capital employed (ROCE)', min: -4, max: 16, step: 0.5, val: 8, f: function (x) { return fr(x, 1) + '%'; } }, { k: 'i', lab: 'Cost of debt $i$', min: 1, max: 10, step: 0.5, val: 4, f: function (x) { return fr(x, 1) + '%'; } },
      { k: 'l', lab: 'Leverage (debt / equity)', min: 0, max: 3, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (e) { return function (l) { return e + (e - v.i) * l; }; }, a = f(v.e), hi = Math.max(20, Math.ceil(a(3) / 5) * 5 + 2), lo = Math.min(-10, Math.floor(Math.min(a(3), f(v.e - 4)(3)) / 5) * 5);
      var R = Repere(cad.hote, { x0: 0, x1: 3, y0: lo, y1: hi, H: p.H || 380, lx: 'debt / equity', ly: 'return on equity (ROE), in %', aria: 'Return on equity according to debt' });
      R.courbe(f(v.e - 4), 0, 3, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 200); R.courbe(f(v.e + 4), 0, 3, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 200); R.courbe(a, 0, 3, { stroke: C.s2, 'stroke-width': 2.8 }, 200); R.point(v.l, a(v.l), C.s2, 7);
      cad.legende([{ nom: 'expected return', col: C.s2 }, { nom: 'good year (+4 points)', col: C.s3, tirets: true }, { nom: 'bad year (−4 points)', col: C.s1, tirets: true }]);
      var bon = f(v.e + 4)(v.l), mau = f(v.e - 4)(v.l), d = v.e - v.i;
      cad.cotes('<span><em>Return on equity</em> <b>' + fr(a(v.l), 1) + '%</b>, against ' + fr(a(0), 1) + '% without debt</span><span><em>Depending on the year</em> from ' + fr(mau, 1) + ' to ' + fr(bon, 1) + '%</span>'
        + '<span class="gc-regime">' + (Math.abs(d) < 0.05 ? 'The return on capital employed equals the cost of debt: borrowing does not change shareholders’ average return, but increases its variability.' : (d > 0 ? 'The business yields more than debt costs: the difference goes to shareholders, and debt raises their return.' : 'The business yields less than debt costs: this is the negative leverage effect, each euro borrowed reduces shareholders’ return.')) + ' The range between the good and the bad year widens with debt: the average gain is paid for by higher risk. In reality, the cost of debt also increases with debt.</span>');
      R.survol([{ nom: 'expected', f: a, col: C.s2, fv: function (y) { return fr(y, 1) + '%'; } }, { nom: 'good year', f: f(v.e + 4), col: C.s3, fv: function (y) { return fr(y, 1) + '%'; } }, { nom: 'bad year', f: f(v.e - 4), col: C.s1, fv: function (y) { return fr(y, 1) + '%'; } }], { fx: function (x) { return 'leverage ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- besoin en fonds de roulement (2.3.2.3) ---------- */
  G.bfr = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'c', lab: 'Annual turnover', min: 100, max: 5000, step: 100, val: 1200, f: function (x) { return eurAvant(fr(x, 0)) + 'k'; } }, { k: 's', lab: 'Storage time', min: 0, max: 120, step: 1, val: 45, f: function (x) { return fr(x, 0) + ' days'; } },
      { k: 'k', lab: 'Credit period granted to customers', min: 0, max: 90, step: 1, val: 50, f: function (x) { return fr(x, 0) + ' days'; } }, { k: 'f', lab: 'Credit period obtained from suppliers', min: 0, max: 90, step: 1, val: 40, f: function (x) { return fr(x, 0) + ' days'; } }, { k: 'a', lab: 'Purchases, as a share of turnover', min: 10, max: 90, step: 1, val: 60, f: function (x) { return fr(x, 0) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = Math.max(220, v.s + v.k + 10), R = Repere(cad.hote, { x0: 0, x1: T, y0: 0, y1: 4.4, H: p.H || 310, yt: false, g: 8, lx: 'days since the supplier’s delivery', aria: 'Operating cycle: storage, customer credit and supplier credit' });
      function barre(a, b, y, col, t) { if (b - a < 0.01) return; el('rect', { x: R.X(a), y: R.Y(y + 0.62), width: R.X(b) - R.X(a), height: R.Y(y) - R.Y(y + 0.62), rx: 3, fill: col, 'fill-opacity': 0.8 }, R.svg); R.etiquette((a + b) / 2, y + 0.7, t, { dy: -3, anchor: 'middle', taille: 12.5, col: col, gras: true }); }
      barre(0, v.s, 2.7, C.s3, 'inventory ' + v.s + ' d'); barre(v.s, v.s + v.k, 2.7, C.s2, 'customer credit ' + v.k + ' d'); barre(0, v.f, 1.5, C.gris, 'supplier credit ' + v.f + ' d');
      var cy = v.s + v.k - v.f; if (cy > 0) barre(v.f, v.s + v.k, 0.3, C.s1, 'to be financed ' + cy + ' d'); else if (cy < 0) barre(v.s + v.k, v.f, 0.3, '#0F8C78', 'cash in advance ' + (-cy) + ' d');
      var a = v.a / 100, st = v.c * a * v.s / 360, cl = v.c * v.k / 360, fo = v.c * a * v.f / 360, b = st + cl - fo;
      cad.cotes('<span><em>Inventories</em> <b>' + eurAvant(fr(st, 0)) + 'k</b></span><span><em>Trade receivables</em> <b>' + eurAvant(fr(cl, 0)) + 'k</b></span><span><em>Trade payables</em> <b>' + eurAvant(fr(fo, 0)) + 'k</b></span><span><em>Working capital requirement</em> <b>' + eurAvant(signe(b, 0)) + 'k</b>, or ' + fr(360 * b / v.c, 0) + ' days of sales</span>'
        + '<span class="gc-regime">' + (b < 0 ? 'The requirement is negative: the firm collects payment before paying its suppliers, like a supermarket. Growth brings it cash, but a fall in sales takes it away.' : 'The firm pays before it collects payment and must finance the difference. The requirement increases with sales: 20% growth would require ' + fr(0.2 * b, 0) + ' thousand euros more, which explains why profitable firms can run short of cash.') + ' Calculation excluding tax, inventories and payables valued at purchase cost.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- la matrice BCG (2.2.1.1) ---------- */
  G.bcg = function (zone, p) {
    var cad = Cadre(zone), A = [['Alpha', 0.4, 14, 30], ['Beta', 2.5, 12, 45], ['Gamma', 3.2, 2, 60], ['Delta', 0.5, 1, 25]];
    var v = cad.curseurs([
      { k: 'c', lab: 'Growth of Alpha’s market', min: -2, max: 20, step: 0.5, val: 14, f: function (x) { return fr(x, 1) + '%'; } }, { k: 'r', lab: 'Alpha’s market share relative to that of its leading competitor', min: 0.1, max: 5, step: 0.1, val: 0.4, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var lx = function (r) { return -Math.log(r) / Math.LN10; }, R = Repere(cad.hote, { x0: -0.75, x1: 1, y0: -3, y1: 21, H: p.H || 420, xt: [lx(3), 0, lx(0.3), 1], fx: function (t) { return fr(Math.pow(10, -t), 1); }, lx: 'relative market share, from highest to lowest', ly: 'market growth, in %', aria: 'BCG matrix of four businesses' });
      R.segment(0, -3, 0, 21, { stroke: C.encre, 'stroke-width': 1.4 }); R.segment(-0.75, 10, 1, 10, { stroke: C.encre, 'stroke-width': 1.4 });
      [[0.97, 20, 'Question marks', 'end'], [-0.72, 20, 'Stars', 'start'], [-0.72, -2.4, 'Cash cows', 'start'], [0.97, -2.4, 'Dogs', 'end']].forEach(function (q) { R.etiquette(q[0], q[1], q[2], { anchor: q[3], col: C.gris, gras: true, fond: false }); });
      A[0][1] = v.r; A[0][2] = v.c;
      var nat = function (a) { return a[2] >= 10 ? (a[1] >= 1 ? 'star' : 'question mark') : (a[1] >= 1 ? 'cash cow' : 'dog'); };
      A.forEach(function (a, i) { el('circle', { cx: R.X(lx(a[1])), cy: R.Y(a[2]), r: Math.sqrt(a[3]) * 3.6, fill: i ? C.s2 : C.s1, 'fill-opacity': i ? 0.3 : 0.5, stroke: i ? C.s2 : C.s1, 'stroke-width': 1.6 }, R.svg); R.etiquette(lx(a[1]), a[2], a[0], { dy: 4, anchor: 'middle', gras: true, fond: false }); });
      var n = nat(A[0]), T = { star: 'Alpha is gaining share in a fast-growing market: it roughly finances its own investment and will become a cash cow if the market slows down.', 'question mark': 'Alpha is lagging behind in a growing market: it must invest heavily to catch up with the leader, or withdraw. This is the business that consumes the most cash.', 'cash cow': 'Alpha dominates a mature market: it yields more than it requires and finances the other businesses.', 'dog': 'Alpha is lagging behind in a market that is no longer growing: little can be expected from investment, except in a profitable niche.' };
      cad.cotes('<span><em>Alpha’s position</em> <b>' + n + '</b></span><span><em>Portfolio balance</em> ' + (function (n1, n2) { return n1 + (n1 > 1 ? ' businesses finance' : ' business finances') + ' the others, ' + n2 + (n2 > 1 ? ' require' : ' requires') + ' financing'; })(A.filter(function (a) { return nat(a) === 'cash cow'; }).length, A.filter(function (a) { return nat(a) === 'dilemme'; }).length) + '</span><span class="gc-regime">' + T[n] + ' The matrix assumes that market share reduces costs, through the experience effect, and that each business is independent of the others. A secondary business may nevertheless be necessary for selling another. The area of the discs represents turnover; illustrative data.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- valeur d'un outil de recrutement (2.4.1.1) ---------- */
  G.recrutement = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Validity ρ of the method', min: 0, max: 0.7, step: 0.01, val: 0.35, f: function (x) { return fr(x, 2); } }, { k: 's', lab: 'Share of candidates selected', min: 5, max: 95, step: 5, val: 20, f: function (x) { return fr(x, 0) + '%'; } },
      { k: 'c', lab: 'Cost per candidate examined', min: 0, max: 1500, step: 50, val: 300, f: euro }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(41), a = -4, b = 4, i, q = 1 - v.s / 100; for (i = 0; i < 60; i++) { var m = (a + b) / 2; if (PhiN(m) < q) a = m; else b = m; }
      var z = (a + b) / 2, lam = phi(z) / (v.s / 100), R = Repere(cad.hote, { x0: -3.2, x1: 3.2, y0: -3.2, y1: 3.2, H: p.H || 420, xt: false, yt: false, lx: 'selection score', ly: 'future performance', aria: 'Selection score and performance of two hundred and fifty simulated candidates' });
      el('rect', { x: R.X(z), y: R.Y(3.2), width: R.X(3.2) - R.X(z), height: R.Y(-3.2) - R.Y(3.2), fill: C.s2, 'fill-opacity': 0.08 }, R.svg); var ns = 0, sp = 0, bad = 0;
      for (i = 0; i < 250; i++) { var x = h.n(), y = v.r * x + Math.sqrt(1 - v.r * v.r) * h.n(), on = x >= z; if (on) { ns++; sp += y; if (y < 0) bad++; } if (Math.abs(x) < 3.2 && Math.abs(y) < 3.2) R.point(x, y, on ? C.s2 : C.pale, 3.3); }
      R.segment(z, -3.2, z, 3.2, { stroke: C.s2, 'stroke-width': 1.8 }); R.segment(-3.2, 0, 3.2, 0, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }); R.segment(z, v.r * lam, 3.2, v.r * lam, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: 'candidates selected', col: C.s2 }, { nom: 'candidates rejected', col: C.pale }, { nom: 'average performance of those selected', col: C.s1 }]);
      var SD = 24000, gain = v.r * lam * SD, net = gain - v.c / (v.s / 100);
      cad.cotes('<span><em>Average performance of those selected</em> <b>' + signe(v.r * lam, 2) + '</b> standard deviations</span><span><em>Annual gain per recruit</em> <b>' + euro(gain) + '</b></span><span><em>Selection cost per recruit</em> <b>' + euro(v.c / (v.s / 100)) + '</b></span><span><em>Net gain in the first year</em> <b>' + eurAvant(signe(net, 0)) + '</b></span>'
        + '<span class="gc-regime">' + (v.r < 0.05 ? 'The score predicts nothing: choosing amounts to drawing lots, and the expenditure is wasted.' : 'The gain depends on three factors multiplied together: validity, selectivity and the value of a good hire. A precise method is useless if almost all candidates have to be hired, and so is high selectivity if the method is poor.') + ' Even with a good method, some of those selected will disappoint. One standard deviation of performance is valued here at €24,000 per year, or 40% of a salary of €60,000; simulated candidates.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- point de commande et stock de sécurité (2.3.1.3) ---------- */
  G.securite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Target probability of not running out of stock', min: 50, max: 99.5, step: 0.5, val: 95, f: function (x) { return fr(x, 1) + '%'; } }, { k: 's', lab: 'Standard deviation of daily demand', min: 0, max: 80, step: 5, val: 40, f: function (x) { return fr(x, 0); } },
      { k: 'L', lab: 'Delivery time', min: 2, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0) + ' days'; } }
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
      var hi = Math.ceil((Math.max.apply(null, P.map(function (q) { return q[1]; })) + 200) / 500) * 500, R = Repere(cad.hote, { x0: 0, x1: T, y0: 0, y1: hi, H: p.H || 380, g: 56, lx: 'days', ly: 'stock, in units', aria: 'Simulated path of stock with a reorder point' });
      if (SS > 0) R.aire(function () { return SS; }, function () { return 0; }, 0, T, C.s3, 0.2);
      R.segment(0, Rc, T, Rc, { stroke: C.s1, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.etiquette(T - 2, Rc, 'reorder point ' + fr(Rc, 0), { dy: -7, anchor: 'end', col: C.s1, gras: true }); R.chemin(P, { stroke: C.s2, 'stroke-width': 2.2 });
      cad.legende([{ nom: 'stock', col: C.s2 }, { nom: 'safety stock', col: C.s3 }, { nom: 'reorder point', col: C.s1, tirets: true }]);
      cad.cotes('<span><em>Safety stock</em> <b>' + fr(SS, 0) + '</b> units, or ' + fr(SS / 100, 1) + ' days of sales</span><span><em>Reorder point</em> <b>' + fr(Rc, 0) + '</b></span><span><em>Deliveries preceded by a stockout</em> <b>' + rup + '</b> out of ' + cyc + '</span>'
        + '<span class="gc-regime">' + (v.s < 1 ? 'Demand is certain: it is enough to order when stock exactly covers the delivery time.' : 'Safety stock increases with the square root of the delivery time: it takes four times as long to double it. The last points of service are the most costly, since going from 95 to 99.5% requires more than half as much safety stock again.') + ' Simulation over 200 days: 100 units sold per day on average, orders of 2,500 units.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 3, lot 2 (22 décembre 2026) ====================== */
  var VERT3 = '#0F8C78';

  /* ---------- courbes d'indifférence et substitution (3.1.2.1) ---------- */
  G.indifference = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Elasticity of substitution $σ$', min: 0.1, max: 6, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }, { k: 'a', lab: 'Weight of good $x$ in tastes', min: 0.2, max: 0.8, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } },
      { k: 'x', lab: 'Quantity of $x$', min: 1.5, max: 10, step: 0.1, val: 4, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var r = Math.abs(v.s - 1) < 0.02 ? 0 : 1 - 1 / v.s, a = v.a;
      var U = function (x, y) { return r === 0 ? Math.pow(x, a) * Math.pow(y, 1 - a) : Math.pow(a * Math.pow(x, r) + (1 - a) * Math.pow(y, r), 1 / r); };
      var Yc = function (u) { return function (x) { if (r === 0) return Math.pow(u / Math.pow(x, a), 1 / (1 - a)); var t = (Math.pow(u, r) - a * Math.pow(x, r)) / (1 - a); return t <= 0 ? (r > 0 ? 0 : null) : Math.pow(t, 1 / r); }; };
      var yv = Yc(5)(v.x), R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: yv && yv > 11 ? Math.min(45, 1.12 * yv) : 12, H: p.H || 420, lx: 'quantity of $x$', ly: 'quantity of $y$', aria: 'Indifference curves and marginal rate of substitution' });
      [3, 7, 9].forEach(function (u) { R.courbe(Yc(u), 0.05, 12, { stroke: C.pale, 'stroke-width': 1.4 }, 600); }); R.courbe(Yc(5), 0.05, 12, { stroke: C.s2, 'stroke-width': 2.8 }, 800);
      var y = Yc(5)(v.x), ok = y !== null && y > 0.02, T = ok ? a / (1 - a) * Math.pow(y / v.x, 1 - r) : 0;
      if (ok) { R.segment(v.x - 3, y + 3 * T, v.x + 3, y - 3 * T, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.guide(v.x, y, '', ''); R.point(v.x, y, C.s1, 6.5); }
      cad.legende([{ nom: 'chosen curve', col: C.s2 }, { nom: 'other utility levels', col: C.pale }, { nom: 'tangent, slope −MRS', col: C.s1, tirets: true }]);
      cad.cotes((ok ? '<span><em>Quantity of</em> $y$ <b>' + fr(y, 2) + '</b></span><span><em>Marginal rate of substitution</em> <b>' + (T > 99 ? 'greater than 99' : fr(T, 2)) + '</b></span>' : '').replace(/\$y\$/g, '<i>y</i>')
        + '<span class="gc-regime">' + (v.s < 0.3 ? 'The two goods are almost complementary, like a pair of shoes: one more unit of a single good brings nothing, and the curve forms an angle.' : (v.s > 4 ? 'The two goods are almost substitutes, like two brands of water: the consumer exchanges them at an almost constant rate, and the curve looks like a straight line.' : 'The consumer agrees to give up ' + (ok ? fr(T, 2) : '') + ' units of <i>y</i> for one unit of <i>x</i>. This rate falls when they have more <i>x</i>, which makes the curve bulge towards the origin.')) + ' Changing the scale of utility would change neither the curves nor this rate.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- loi des rendements décroissants (3.1.3.1) ---------- */
  G.productivite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'K', lab: 'Installed capital', min: 1, max: 9, step: 0.5, val: 4, f: function (x) { return fr(x, 1); } }, { k: 'b', lab: 'Exponent of labour $β$', min: 0.3, max: 0.9, step: 0.05, val: 0.7, f: function (x) { return fr(x, 2); } },
      { k: 'w', lab: 'Real wage (in units produced)', min: 2, max: 12, step: 0.5, val: 6, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var A = 10, F = function (L) { return A * Math.pow(v.K, 1 - v.b) * Math.pow(L, v.b); }, m = function (L) { return v.b * F(L) / L; }, M = function (L) { return F(L) / L; }, L = Math.pow(v.b * A / v.w, 1 / (1 - v.b)) * v.K, X1 = 20;
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: Math.max(24, L <= X1 ? 1.15 * M(L) : 0), H: p.H || 390, lx: 'number of employees', ly: 'units produced per employee', aria: 'Average and marginal productivity of labour' });
      R.courbe(M, 0.05, X1, { stroke: C.s2, 'stroke-width': 2.2 }, 500); R.courbe(m, 0.05, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 500); R.segment(0, v.w, X1, v.w, { stroke: C.encre, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' });
      if (L <= X1) { R.guide(L, M(L), '', null); R.point(L, v.w, C.s1, 6.5); R.point(L, M(L), C.s2, 5); R.etiquette(L, v.w, 'hires ' + fr(L, 1), { dx: 10, dy: -10, gras: true, col: C.s1 }); }
      cad.legende([{ nom: 'average productivity', col: C.s2 }, { nom: 'marginal productivity', col: C.s1 }, { nom: 'real wage', col: C.encre, tirets: true }]);
      cad.cotes('<span><em>Profit-maximising employment</em> <b>' + fr(L, 1) + '</b></span><span><em>Output</em> <b>' + fr(F(L), 0) + '</b></span><span><em>Wage share</em> <b>' + fr(100 * v.b, 0) + '%</b></span>'
        + '<span class="gc-regime">Each additional employee produces less than the previous one, because they share the same machines. The firm hires as long as the next person yields more than they cost. More abundant capital raises both curves and employment. A wage increase moves the firm back to the left, where each employee is more productive. Cobb-Douglas function with constant returns to scale.</span>');
      R.survol([{ nom: 'medium', f: M, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'marginal', f: m, col: C.s1, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return fr(x, 1) + ' employees'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- prix plafond et mode de rationnement (3.2.1.3) ---------- */
  G.plafond = function (zone, p) {
    var cad = Cadre(zone), mode = 'hasard';
    var v = cad.curseurs([
      { k: 'p', lab: 'Price ceiling', min: 10, max: 60, step: 1, val: 38, f: function (x) { return euro(x); } }, { k: 'e', lab: 'Price sensitivity of supply', min: 0.1, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    cad.choix('Allocation of available quantities', [['hasard', 'At random among those who want them'], ['valeur', 'To those who value them most']], mode, function (x) { mode = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var b = v.e, S = function (q) { return 50 + (q - 50) / b; }, pp = Math.min(v.p, 50), Q = Math.max(0, 50 + b * (pp - 50)), D = 100 - pp, act = v.p < 50, sec = act ? 0.5 * (50 - Q) * ((100 - Q) - pp) : 0, mal = act && mode === 'hasard' ? 0.5 * Q * (D - Q) : 0;
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 420, lx: 'quantity', ly: 'price', aria: 'Market with a price ceiling' });
      var dem = function (q) { return 100 - q; };
      if (act) { R.aire(dem, S, Q, 50, C.s1, 0.28); if (mal) R.aire(dem, function (q) { return pp + (100 - pp) * (1 - q / Math.max(Q, 0.01)); }, 0, Q, C.s3, 0.35); }
      R.courbe(dem, 0, 100, { stroke: C.s2, 'stroke-width': 2.6 }, 2); R.courbe(function (q) { var s = S(q); return s < 0 ? null : s; }, 0, 100, { stroke: C.s1, 'stroke-width': 2.6 }, 400); R.segment(0, v.p, 100, v.p, { stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' });
      R.point(50, 50, C.encre, 5); if (act) { R.point(Q, pp, C.s1, 6); R.point(D, pp, C.s2, 6); R.segment(Q, pp, D, pp, { stroke: C.encre, 'stroke-width': 4 }); R.etiquette((Q + D) / 2, pp, 'shortage ' + fr(D - Q, 0), { dy: 20, anchor: 'middle', gras: true }); }
      cad.legende([{ nom: 'demand', col: C.s2 }, { nom: 'supply', col: C.s1 }].concat(act ? [{ nom: 'price ceiling', col: C.encre, tirets: true }] : []).concat(mal ? [{ nom: 'misallocation loss', col: C.s3 }] : []));
      cad.cotes(act ? '<span><em>Quantity traded</em> <b>' + fr(Q, 0) + '</b> instead of 50</span><span><em>Lost trades</em> <b>' + fr(sec, 0) + '</b></span><span><em>Misallocation</em> <b>' + fr(mal, 0) + '</b></span><span class="gc-regime">' + (mal > sec ? 'Misallocation costs more than the fall in trades: goods go to people who care little about them, while others, willing to pay more, find none. Near the equilibrium price, this effect always dominates.' : (mode === 'hasard' ? 'The fall in trades now costs more than misallocation.' : 'If the goods always went to those who want them most, the loss would be limited to the lost trades. In practice, queues, connections or chance decide.')) + ' The more price-sensitive supply is, the greater the shortage: rent control weighs mostly in the long run, when owners stop building or letting.</span>'
        : '<span class="gc-regime">The ceiling is above the equilibrium price of €50: it has no effect.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- l'ordre de mérite des centrales (3.2.3.1) ---------- */
  G.merite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'D', lab: 'Demand', min: 30, max: 95, step: 1, val: 62, f: function (x) { return fr(x, 0) + '\u00a0GW'; } }, { k: 'g', lab: 'Gas price', min: 10, max: 150, step: 5, val: 30, f: function (x) { return eurAvant(fr(x, 0)) + '/MWh'; } },
      { k: 'v', lab: 'Wind and solar output', min: 0, max: 35, step: 1, val: 12, f: function (x) { return fr(x, 0) + '\u00a0GW'; } }, { k: 'n', lab: 'Nuclear capacity available', min: 25, max: 60, step: 1, val: 42, f: function (x) { return fr(x, 0) + '\u00a0GW'; } }, { k: 'c', lab: 'Carbon price', min: 0, max: 200, step: 5, val: 75, f: function (x) { return eurAvant(fr(x, 0)) + '/t'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = [['wind and solar', v.v, 2, VERT3], ['run-of-river hydro', 6, 5, '#5AA9C9'], ['nuclear', v.n, 12, C.s2], ['gas', 13, v.g / 0.55 + 0.37 * v.c, C.s3], ['coal', 2, 45 + 0.9 * v.c, '#6B5B4B'], ['fuel oil and peaking plants', 12, 190 + 0.7 * v.c, C.s1]].filter(function (c) { return c[1] > 0; }).sort(function (a, b) { return a[2] - b[2]; });
      var tot = P.reduce(function (a, c) { return a + c[1]; }, 0), q = 0, marg = null, rente = 0, X1 = Math.max(105, Math.ceil((tot + 2) / 5) * 5); P.forEach(function (c) { if (marg === null && q + c[1] >= v.D) marg = c; q += c[1]; });
      var prix = marg ? marg[2] : null, hi = Math.max(260, (prix || 0) * 1.2, P[P.length - 1][2] * 1.1), R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: hi, H: p.H || 400, g: 54, lx: 'power demand, in GW', ly: 'marginal cost, in €/MWh', aria: 'Power plants ranked by increasing marginal cost' });
      q = 0; P.forEach(function (c) { var u = Math.max(0, Math.min(c[1], v.D - q)); el('rect', { x: R.X(q), y: R.Y(c[2]), width: Math.max(0, R.X(q + c[1]) - R.X(q) - 1), height: Math.max(2, R.Y(0) - R.Y(c[2])), fill: c[3], 'fill-opacity': 0.75 }, R.svg); if (marg) rente += u * (prix - c[2]); q += c[1]; });
      R.segment(v.D, 0, v.D, hi, { stroke: C.encre, 'stroke-width': 2.4 }); if (marg) { R.segment(0, prix, v.D, prix, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.point(v.D, prix, C.encre, 6); R.etiquette(v.D, prix, 'price ' + eurAvant(fr(prix, 0)) + '/MWh', { dx: -9, dy: -10, anchor: 'end', gras: true }); }
      cad.legende(P.map(function (c) { return { nom: c[0], col: c[3] }; }));
      cad.cotes(marg ? '<span><em>Marginal plant</em> <b>' + marg[0] + '</b></span><span><em>Wholesale price</em> <b>' + eurAvant(fr(prix, 0)) + '/MWh</b></span><span><em>Rent of the other plants</em> <b>' + uni(rente / 1000, 2, 'million', 'euros') + '</b> per hour</span><span class="gc-regime">' + (marg[0] === 'gas' ? 'The last plant called on runs on gas: it sets the price of all electricity, including that produced by nuclear or wind power. This is what happened in 2022, when gas prices soared while some French reactors were shut down.' : (marg[0] === 'fuel oil and peaking plants' ? 'Demand calls on peaking plants, the most expensive ones: it is during these few hours that these plants must cover their fixed costs.' : (prix < 15 ? 'Demand is covered by plants with almost zero marginal cost: the price collapses, and no one covers their fixed costs during these hours.' : 'The marginal plant sets the price paid to all the others.'))) + ' The generating fleet and the costs are illustrative orders of magnitude.</span>'
        : '<span class="gc-regime">The ' + fr(tot, 0) + ' GW available are not enough: without imports or consumers reducing their demand, part of the network must be cut off.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- tarification d'une plateforme biface (3.2.3.3) ---------- */
  G.biface = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Value of an advertiser to a user $α_{1}$', min: -0.4, max: 0.9, step: 0.05, val: 0, f: function (x) { return fr(x, 2); } }, { k: 'b', lab: 'Value of a user to an advertiser $α_{2}$', min: 0, max: 1, step: 0.05, val: 0.8, f: function (x) { return fr(x, 2); } },
      { k: 'c', lab: 'Cost of a user', min: 0, max: 20, step: 1, val: 5, f: function (x) { return euro(x); } }
    ], dessiner);
    var a1 = 40, a2 = 60;
    function eq(al, be) { var s = al + be, A1 = a1 - v.c, A2 = a2 - v.c, N1 = (2 * A1 + s * A2) / (4 - s * s), N2 = (2 * A2 + s * A1) / (4 - s * s); return { N1: N1, N2: N2, p1: a1 + al * N2 - N1, p2: a2 + be * N1 - N2 }; }
    function dessiner() {
      cad.vider();
      var E = eq(v.a, v.b), E0 = eq(0, 0), pr = (E.p1 - v.c) * E.N1 + (E.p2 - v.c) * E.N2, f1 = function (b) { return eq(v.a, b).p1; }, f2 = function (b) { return eq(v.a, b).p2; }, lo = Math.min(-20, Math.floor(f1(1) / 10) * 10);
      var R = Repere(cad.hote, { x0: 0, x1: 1, y0: lo, y1: 90, H: p.H || 390, lx: 'value of a user to an advertiser $α_{2}$', ly: 'prices chosen by the platform, in euros', aria: 'Prices charged to the two sides of a platform' });
      if (lo < 0) R.aire(function () { return 0; }, function () { return lo; }, 0, 1, C.s1, 0.07); R.segment(0, v.c, 1, v.c, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }); R.courbe(f1, 0, 1, { stroke: C.s1, 'stroke-width': 2.8 }); R.courbe(f2, 0, 1, { stroke: C.s2, 'stroke-width': 2.8 }); R.point(v.b, E.p1, C.s1, 6.5); R.point(v.b, E.p2, C.s2, 6.5);
      cad.legende([{ nom: 'price for users', col: C.s1 }, { nom: 'price for advertisers', col: C.s2 }, { nom: 'cost per member', col: C.gris, tirets: true }]);
      cad.cotes('<span><em>Users</em> <b>' + fr(E.N1, 0) + '</b> to <b>' + euro(E.p1, 1) + '</b></span><span><em>Advertisers</em> <b>' + fr(E.N2, 0) + '</b> to <b>' + euro(E.p2, 1) + '</b></span><span><em>Profit</em> <b>' + fr(pr, 0) + '</b></span>'
        + '<span class="gc-regime">' + (E.p1 < 0 ? 'It is in the platform’s interest to pay users to join. As a negative price is difficult to pay out, it offers free access and adds free services.' : (E.p1 < v.c ? 'Users pay less than they cost: their presence is sold on to advertisers. This price below cost has nothing predatory about it.' : 'The externality is too weak to subsidise one side: each pays more than its cost.')) + ' Without cross effects, users would pay ' + euro(E0.p1, 1) + '. ' + (v.a < 0 ? 'Here, advertising bothers users: their price must be lowered still further to keep them.' : '') + ' Linear membership, illustrative values.</span>');
      R.survol([{ nom: 'users', f: f1, col: C.s1, fv: function (y) { return euro(y, 1); } }, { nom: 'advertisers', f: f2, col: C.s2, fv: function (y) { return euro(y, 1); } }], { fx: function (x) { return 'value ' + fr(x, 2); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- condition de Samuelson et contributions volontaires (3.3.1.2) ---------- */
  G.bienpublic = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Number of consumers $n$', min: 2, max: 8, step: 1, val: 4, f: function (x) { return fr(x, 0); } }, { k: 'a', lab: 'Intensity of need $a$', min: 5, max: 20, step: 1, val: 10, f: function (x) { return fr(x, 0); } },
      { k: 'c', lab: 'Marginal cost of the public good', min: 0.5, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var ind = function (G_) { return v.a / G_; }, som = function (G_) { return v.n * v.a / G_; }, Gn = v.a / v.c, Ge = v.n * v.a / v.c, X1 = Math.max(60, Math.ceil(Ge * 1.25 / 20) * 20), k;
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: 5, H: p.H || 400, lx: 'quantity of public good $G$', ly: 'marginal benefit and marginal cost', aria: 'Vertical sum of marginal benefits and efficient quantity of the public good' });
      R.aire(som, function () { return v.c; }, Gn, Ge, C.s1, 0.18);
      for (k = 2; k < v.n; k++) (function (m) { R.courbe(function (x) { return m * v.a / x; }, 0.5, X1, { stroke: C.pale, 'stroke-width': 1 }, 400); })(k);
      R.courbe(ind, 0.5, X1, { stroke: C.s2, 'stroke-width': 2.4 }, 400); R.courbe(som, 0.5, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 400); R.segment(0, v.c, X1, v.c, { stroke: C.encre, 'stroke-width': 1.8 });
      R.guide(Gn, v.c, '', null); R.guide(Ge, v.c, '', null); R.point(Gn, v.c, C.s2, 6.5); R.etiquette(Gn, v.c, 'contributions ' + fr(Gn, 0), { dx: 8, dy: 20, col: C.s2, gras: true }); R.point(Ge, v.c, C.s1, 6.5); R.etiquette(Ge, v.c, 'efficient ' + fr(Ge, 0), { dy: -13, anchor: 'middle', col: C.s1, gras: true });
      cad.legende([{ nom: 'benefit of a single consumer', col: C.s2 }, { nom: 'sum of benefits', col: C.s1 }, { nom: 'marginal cost', col: C.encre }]);
      cad.cotes('<span><em>Voluntary contributions</em> <b>' + fr(Gn, 0) + '</b></span><span><em>Efficient quantity</em> <b>' + fr(Ge, 0) + '</b></span><span><em>Share provided</em> <b>' + fr(100 / v.n, 0) + '%</b></span><span><em>Benefit lost</em> <b>' + fr(v.n * v.a * Math.log(v.n) - v.c * (Ge - Gn), 1) + '</b></span>'
        + '<span class="gc-regime">A single dyke protects everyone at once: benefits are therefore added vertically, whereas for a private good quantities are added. Yet each person compares the cost only with their own benefit and lets the others pay. The failure gets worse with numbers: with ' + fr(v.n, 0) + ' people, spontaneous contributions provide only ' + fr(100 / v.n, 0) + '% of the efficient quantity. Utility ' + '<i>x</i> + <i>a</i> ln <i>G</i>.</span>');
      R.survol([{ nom: 'one consumer', f: ind, col: C.s2, fv: function (y) { return fr(y, 2); } }, { nom: 'sum', f: som, col: C.s1, fv: function (y) { return fr(y, 2); } }], { fx: function (x) { return 'quantity ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- la tragédie des biens communs (3.3.1.2) ---------- */
  G.peche = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Number of fishers $n$', min: 1, max: 30, step: 1, val: 5, f: function (x) { return fr(x, 0); } }, { k: 'w', lab: 'Cost of a day’s fishing $w$', min: 5, max: 80, step: 5, val: 20, f: function (x) { return euro(x); } },
      { k: 'p', lab: 'Price of fish $p$', min: 0.5, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var F = function (E) { return v.p * (100 * E - E * E / 2); }, K = function (E) { return v.w * E; }, Ei = Math.max(0, 2 * (100 - v.w / v.p)), Es = Ei / 2, En = Ei * v.n / (v.n + 1), hi = F(100) * 1.12;
      var R = Repere(cad.hote, { x0: 0, x1: 200, y0: 0, y1: hi, H: p.H || 400, g: 62, lx: 'total fishing effort $E$', ly: 'revenue and cost, in euros', aria: 'Revenue and cost according to fishing effort' });
      if (Es > 0) R.aire(F, K, 0, Ei, C.s2, 0.1); R.courbe(F, 0, 200, { stroke: C.s2, 'stroke-width': 2.8 }); R.courbe(K, 0, 200, { stroke: C.s1, 'stroke-width': 2.4 }, 2);
      if (Es > 0) { [[Es, VERT3, 'optimum'], [En, C.encre, v.n + (v.n > 1 ? ' fishers' : ' fisher')], [Ei, C.s3, 'open access']].forEach(function (q, i) { R.segment(q[0], K(q[0]), q[0], F(q[0]), { stroke: q[1], 'stroke-width': 3 }); R.point(q[0], F(q[0]), q[1], 6); if (i !== 1 || v.n > 1) R.etiquette(q[0], F(q[0]), q[2] + ' ' + fr(q[0], 0), { dy: i === 1 ? -28 : -12, anchor: 'middle', gras: true, col: q[1] }); }); }
      cad.legende([{ nom: 'fishing revenue', col: C.s2 }, { nom: 'cost', col: C.s1 }]); var rs = F(Es) - K(Es), rn = F(En) - K(En);
      cad.cotes(Es > 0 ? '<span><em>Maximum rent</em> <b>' + euro(rs) + '</b></span><span><em>Rent obtained</em> <b>' + euro(rn) + '</b></span><span><em>Rent lost</em> <b>' + fr(100 * (1 - rn / rs), 0) + '%</b></span><span><em>Catch per day</em> <b>' + fr(F(En) / v.p / En, 0) + '</b> against ' + fr(F(Es) / v.p / Es, 0) + ' at the optimum</span><span class="gc-regime">' + (v.n === 1 ? 'A sole operator takes account of the full effect of their fishing on the stock: they choose the optimum.' : 'Each fisher benefits from the whole of their catch, but bears only part of the depletion of the stock. With ' + v.n + ', their effort reaches ' + fr(En / Es, 1) + ' times the optimum. ' + (En > 100 ? 'Effort even exceeds the level that gives the largest catch: fishing less would yield more fish.' : 'Individual quotas or a tax per day would bring effort back towards the optimum.')) + '</span>' : '<span class="gc-regime">A day’s fishing costs more than it yields: no one goes out.</span>');
      R.survol([{ nom: 'revenue', f: F, col: C.s2, fv: function (y) { return euro(y); } }, { nom: 'cost', f: K, col: C.s1, fv: function (y) { return euro(y); } }], { fx: function (x) { return 'effort ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- actualisation et coût social du carbone (3.3.1.3) ---------- */
  G.climat = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Pure rate of time preference $ρ$', min: 0, max: 3, step: 0.1, val: 0.1, f: function (x) { return fr(x, 1) + '%'; } }, { k: 'e', lab: 'Aversion to intergenerational inequality $η$', min: 0.5, max: 3, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } },
      { k: 'g', lab: 'Growth of consumption $g$', min: 0, max: 3, step: 0.1, val: 1.3, f: function (x) { return fr(x, 1) + '%'; } }, { k: 'd', lab: 'Growth of damage $γ$', min: 0, max: 2, step: 0.1, val: 0, f: function (x) { return fr(x, 1) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var r = v.r + v.e * v.g, f = function (t) { return 100 * Math.exp(-(r - v.d) * t / 100); }, st = function (t) { return 100 * Math.exp(-(1.4 - v.d) * t / 100); }, no = function (t) { return 100 * Math.exp(-(4.1 - v.d) * t / 100); }, net = r - v.d, hi = Math.max(105, Math.min(400, Math.max(f(200), st(200)) * 1.05));
      var R = Repere(cad.hote, { x0: 0, x1: 200, y0: 0, y1: hi, H: p.H || 390, lx: 'years ahead', ly: 'present value of annual damage, base 100', aria: 'Present value of future damage according to the discount rate' });
      R.aire(f, function () { return 0; }, 0, 200, C.s1, 0.14); R.courbe(st, 0, 200, { stroke: C.s2, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.courbe(no, 0, 200, { stroke: C.s3, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.courbe(f, 0, 200, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: 'chosen rate', col: C.s1 }, { nom: 'Stern’s values, 1.4%', col: C.s2, tirets: true }, { nom: 'Nordhaus’ values, 4.1%', col: C.s3, tirets: true }]);
      cad.cotes('<span><em>Discount rate</em> <b>' + fr(r, 1) + '%</b></span><span><em>Social cost of one tonne</em> <b>' + (net > 0.05 ? fr(100 / net, 0) + ' times</b> today’s annual damage' : 'unlimited</b>') + '</span><span><em>Weight of damage in a century</em> <b>' + fr(f(100), 0) + '</b> per 100 today</span>'
        + '<span class="gc-regime">' + (net <= 0.05 ? 'Damage grows as fast as the discount rate: its sum no longer has a limit, and everything must be done to avoid it.' : 'The same damage is worth ' + fr(100 / net, 0) + ' times annual damage at this rate. Between Stern’s values and those of Nordhaus, the ratio is one to three, without any disagreement about the physics of climate.') + ' Discounting more amounts to assuming that our descendants will be richer, or to giving them less importance.</span>');
      R.survol([{ nom: 'chosen rate', f: f, col: C.s1, fv: function (y) { return fr(y, 0); } }, { nom: 'Stern', f: st, col: C.s2, fv: function (y) { return fr(y, 0); } }, { nom: 'Nordhaus', f: no, col: C.s3, fv: function (y) { return fr(y, 0); } }], { fx: function (x) { return 'in ' + fr(x, 0) + ' years'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- marché de permis d'émission (3.3.1.3) ---------- */
  G.permis = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'T', lab: 'Total reduction required', min: 10, max: 100, step: 2, val: 60, f: function (x) { return fr(x, 0) + '\u00a0t'; } }, { k: 'a', lab: 'Slope of firm A’s marginal cost', min: 0.5, max: 5, step: 0.5, val: 1, f: function (x) { return fr(x, 1); } }, { k: 'b', lab: 'Slope of firm B’s marginal cost', min: 0.5, max: 5, step: 0.5, val: 3, f: function (x) { return fr(x, 1); } },
      { k: 'd', lab: 'Share of the effort initially assigned to A', min: 0, max: 100, step: 5, val: 50, f: function (x) { return fr(x, 0) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = v.T, x = T * v.b / (v.a + v.b), pr = v.a * x, d = T * v.d / 100, A = function (z) { return v.a * z; }, B_ = function (z) { return v.b * (T - z); }, hi = Math.max(pr * 2, Math.min(Math.max(A(T), B_(0)), pr * 3)) * 1.05;
      var R = Repere(cad.hote, { x0: 0, x1: T, y0: 0, y1: hi, H: p.H || 400, g: 56, lx: 'reduction by A, in tonnes (that of B is read from right to left)', ly: 'marginal cost, in euros per tonne', aria: 'Allocation of an emission reduction between two firms' });
      R.aire(function (z) { return Math.max(A(z), B_(z)); }, function (z) { return Math.min(A(z), B_(z)); }, Math.min(x, d), Math.max(x, d), C.s3, 0.35);
      R.courbe(A, 0, T, { stroke: C.s1, 'stroke-width': 2.8 }, 2); R.courbe(B_, 0, T, { stroke: C.s2, 'stroke-width': 2.8 }, 2); R.segment(0, pr, T, pr, { stroke: C.encre, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }); R.segment(d, 0, d, hi, { stroke: C.gris, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' });
      R.point(x, pr, C.encre, 6.5); R.etiquette(x, pr, 'price ' + eurAvant(fr(pr, 0)) + '', { dy: -13, anchor: 'middle', gras: true });
      cad.legende([{ nom: 'marginal cost of A', col: C.s1 }, { nom: 'marginal cost of B', col: C.s2 }, { nom: 'initial obligation', col: C.gris, tirets: true }, { nom: 'saving from trade', col: C.s3 }]);
      var cs = v.a * d * d / 2 + v.b * (T - d) * (T - d) / 2, cm = v.a * x * x / 2 + v.b * (T - x) * (T - x) / 2, ach = x > d;
      cad.cotes('<span><em>Reductions</em> A <b>' + fr(x, 0) + '\u00a0t</b>, B <b>' + fr(T - x, 0) + '\u00a0t</b></span><span><em>Total cost</em> <b>' + euro(cm) + '</b> instead of ' + euro(cs) + '</span><span><em>Permits traded</em> <b>' + fr(Math.abs(x - d), 0) + '</b>' + (Math.abs(x - d) > 0.5 ? ', sold by ' + (ach ? 'A' : 'B') + ' for ' + euro(pr * Math.abs(x - d)) : '') + '</span>'
        + '<span class="gc-regime">' + (Math.abs(x - d) < 0.5 ? 'The initial allocation already equalises marginal costs: no one has an interest in trading.' : 'The firm whose abatement costs less does more of it and sells its permits to the other. Trade saves ' + fr(100 * (1 - cm / cs), 0) + '% of the cost.') + ' Move the initial obligation: each firm’s reductions and the price do not change, only the payments between them change. The allocation of permits is therefore a question of distribution, not of efficiency.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le marché des citrons (3.3.2.2) ---------- */
  G.citrons = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Value of a car to the buyer relative to that to the seller $β$', min: 1, max: 2.6, step: 0.05, val: 1.5, f: function (x) { return fr(x, 2); } }, { k: 's', lab: 'Share of buyers who have the car inspected', min: 0, max: 90, step: 5, val: 0, f: function (x) { return fr(x, 0) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (pr) { return v.b * Math.min(pr, 1) / 2; }, P = [], q = v.b / 2, i, n = 0; P.push([q, 0]);
      for (i = 0; i < 25; i++) { P.push([q, f(q)], [f(q), f(q)]); if (Math.abs(f(q) - q) < 0.002) break; q = f(q); n++; }
      var R = Repere(cad.hote, { x0: 0, x1: 1.4, y0: 0, y1: 1.4, iso: 470, lx: 'price offered $p$', ly: 'price that buyers are willing to pay', aria: 'Price offered and willingness to pay in the used car market' });
      R.segment(0, 0, 1.4, 1.4, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); R.courbe(f, 0, 1.4, { stroke: C.s2, 'stroke-width': 2.8 }, 280); R.chemin(P, { stroke: C.s1, 'stroke-width': 1.9 }); R.point(v.b / 2, 0, C.s1, 5);
      var ok = v.b >= 2, fin = ok ? v.b / 2 : 0; R.point(fin, fin, C.encre, 7); R.etiquette(fin, fin, ok ? 'all cars' : 'market disappeared', { dx: ok ? -10 : 12, dy: ok ? -8 : -12, anchor: ok ? 'end' : 'start', gras: true });
      cad.legende([{ nom: 'average value of cars offered', col: C.s2 }, { nom: 'price offered', col: C.gris, tirets: true }, { nom: 'price adjustment', col: C.s1 }]);
      var g = (v.b - 1) / 2, ob = ok ? g : g * v.s / 100;
      cad.cotes('<span><em>Possible gain with known quality</em> <b>' + fr(g, 3) + '</b></span><span><em>Gain realised</em> <b>' + fr(ob, 3) + '</b></span><span class="gc-regime">' + (ok ? 'Buyers value cars enough to pay the price of the best seller: all are traded, despite ignorance of quality.' : 'With each fall in the price, the owners of the best cars withdraw, average quality falls, and buyers offer still less. The market empties, although every trade would benefit both parties.') + (v.s > 0 && !ok ? ' Buyers who have the car inspected escape the trap: a trusted third party, a guarantee or a roadworthiness test restores part of the trades.' : '') + ' Qualities uniformly distributed between 0 and 1; the threshold is β = 2.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le signal de Spence (3.3.2.2) ---------- */
  G.spence = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'e', lab: 'Level of education required $e^{*}$', min: 0, max: 10, step: 0.1, val: 5, f: function (x) { return fr(x, 1) + ' years'; } }, { k: 'd', lab: 'Productivity gap (thousands of euros)', min: 5, max: 40, step: 1, val: 20, f: function (x) { return fr(x, 0); } },
      { k: 'b', lab: 'Cost of one year for type B', min: 2, max: 12, step: 0.5, val: 6, f: function (x) { return eurAvant(fr(x, 1)) + 'k'; } }, { k: 'h', lab: 'Cost of one year for type H', min: 1, max: 10, step: 0.5, val: 3, f: function (x) { return eurAvant(fr(x, 1)) + 'k'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var B0 = 25, H0 = 25 + v.d, tri = v.h < v.b, lo = v.d / v.b, hi = v.d / v.h, sep = tri && v.e >= lo - 1e-9 && v.e <= hi + 1e-9, R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 75, H: p.H || 400, lx: 'years of education $e$', ly: 'wage and cost of education, in thousands of euros', aria: 'Separating equilibrium of the Spence model' });
      if (tri) R.aire(function () { return 75; }, function () { return 0; }, Math.min(12, lo), Math.min(12, hi), VERT3, 0.1);
      R.chemin([[0, B0], [v.e, B0], [v.e, H0], [12, H0]], { stroke: C.encre, 'stroke-width': 2.8 }); R.courbe(function (x) { return B0 + v.b * x; }, 0, 12, { stroke: C.s1, 'stroke-width': 2.2 }, 2); R.courbe(function (x) { return B0 + v.h * x; }, 0, 12, { stroke: C.s2, 'stroke-width': 2.2 }, 2);
      R.point(0, B0, C.s1, 6); R.point(v.e, H0, C.s2, 6.5);
      cad.legende([{ nom: 'wage offered', col: C.encre }, { nom: 'wage required by B to study', col: C.s1 }, { nom: 'wage required by H to study', col: C.s2 }]);
      cad.cotes('<span><em>Education that separates the types</em> ' + (tri ? 'from <b>' + fr(lo, 1) + '</b> to <b>' + fr(hi, 1) + '</b> years' : '<b>none</b>') + '</span><span><em>H’s expenditure on education</em> <b>' + eurAvant(fr(v.h * v.e, 0)) + 'k</b></span><span><em>Wasted expenditure</em> <b>' + (sep ? eurAvant(fr(v.h * (v.e - lo), 0)) + 'k' : 'not applicable') + '</b></span>'
        + '<span class="gc-regime">' + (!tri ? 'Education costs productive workers as much or more: the qualification can signal nothing.' : (sep ? 'The qualification separates the two types: it is too costly for the less productive to imitate the others. Any requirement above ' + fr(lo, 1) + ' years is a waste, since it reveals nothing more.' : (v.e < lo ? 'The requirement is too low: the less productive also obtain the qualification, which no longer signals anything. Employers will raise it.' : 'The requirement is too high: even the most productive give up studying.'))) + ' In this model, education does not increase productivity: it reveals it.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le monopole naturel et ses tarifs (3.3.3.1) ---------- */
  G.monopoleNaturel = function (zone, p) {
    var cad = Cadre(zone), mode = 'moyen';
    var v = cad.curseurs([
      { k: 'F', lab: 'Fixed cost $F$', min: 0, max: 1500, step: 50, val: 900, f: function (x) { return euro(x); } }, { k: 'c', lab: 'Marginal cost $c$', min: 0, max: 50, step: 1, val: 20, f: function (x) { return euro(x); } }
    ], dessiner);
    cad.choix('Pricing', [['marginal', 'At marginal cost'], ['moyen', 'At average cost'], ['libre', 'Unregulated monopoly']], mode, function (x) { mode = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var A = 100 - v.c, disc = A * A - 4 * v.F, qm = disc >= 0 ? (A + Math.sqrt(disc)) / 2 : null, q = mode === 'marginal' ? A : (mode === 'libre' ? A / 2 : qm), CM = function (x) { return v.c + v.F / x; };
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 410, lx: 'quantity', ly: 'price, in euros', aria: 'Pricing of a natural monopoly' });
      if (q !== null) { var pr = 100 - q, m = CM(q); if (q < A) R.aire(function (x) { return 100 - x; }, function () { return v.c; }, q, A, C.s3, 0.35); if (Math.abs(m - pr) > 0.3) R.aire(function () { return Math.max(pr, m); }, function () { return Math.min(pr, m); }, 0, q, m > pr ? C.s1 : VERT3, 0.2); }
      R.courbe(function (x) { return 100 - x; }, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 2); R.courbe(CM, 0.5, 100, { stroke: C.s1, 'stroke-width': 2.4 }, 400); R.segment(0, v.c, 100, v.c, { stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      if (q !== null) { R.guide(q, 100 - q, '', ''); R.point(q, 100 - q, C.encre, 6.5); R.etiquette(q, 100 - q, 'price ' + eurAvant(fr(100 - q, 0)) + '', { dx: 9, dy: -9, gras: true }); }
      cad.legende([{ nom: 'demand', col: C.s2 }, { nom: 'average cost', col: C.s1 }, { nom: 'marginal cost', col: C.encre, tirets: true }, { nom: 'deadweight loss', col: C.s3 }]);
      if (q === null) { cad.cotes('<span class="gc-regime">No single price covers the fixed cost. The service may still be useful to society: use of it would create up to ' + euro(A * A / 2) + ' of surplus, for a fixed cost of ' + euro(v.F) + '. A subsidy, or a subscription, is then needed.</span>'); return; }
      var pi = (100 - q - v.c) * q - v.F, ds = (A - q) * (A - q) / 2;
      cad.cotes('<span><em>Quantity</em> <b>' + fr(q, 0) + '</b></span><span><em>Firm’s result</em> <b>' + eurAvant(signe(Math.abs(pi) < 0.5 ? 0 : pi, 0)) + '</b></span><span><em>Users’ surplus</em> <b>' + euro(q * q / 2) + '</b></span><span><em>Deadweight loss</em> <b>' + euro(ds) + '</b></span>'
        + '<span class="gc-regime">' + (mode === 'marginal' ? 'A price equal to marginal cost leaves no deadweight loss, but it does not cover the fixed cost: the state must make up a deficit equal to this cost, through a tax that itself has a cost.' : (mode === 'moyen' ? 'A price equal to average cost balances the accounts without a subsidy, at the cost of a moderate deadweight loss. This is the logic of network access tariffs.' : 'Left free, the monopoly halves the quantity and turns part of users’ surplus into profit.')) + ' Two firms would bear the fixed cost twice: here competition would be a waste.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- du monopole à la concurrence : Cournot, Stackelberg, Bertrand (3.4.2.2) ---------- */
  G.oligopole = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Number of Cournot firms $n$', min: 2, max: 15, step: 1, val: 2, f: function (x) { return fr(x, 0); } }, { k: 'c', lab: 'Marginal cost $c$', min: 0, max: 60, step: 1, val: 20, f: function (x) { return euro(x); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var A = 100 - v.c, L = [['Monopoly', A / 2, C.s3], ['Cournot with ' + v.n, A * v.n / (v.n + 1), C.s2], ['Stackelberg', 3 * A / 4, VERT3], ['Bertrand', A, C.s1]];
      var R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 420, lx: 'total quantity $Q$', ly: 'price $P$, in euros', aria: 'Price and quantities according to the form of competition' }), q = L[1][1];
      R.aire(function (x) { return 100 - x; }, function () { return v.c; }, q, A, C.s2, 0.2); R.courbe(function (x) { return 100 - x; }, 0, 100, { stroke: C.encre, 'stroke-width': 2.2 }, 2); R.segment(0, v.c, 100, v.c, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      L.forEach(function (l) { R.segment(l[1], 0, l[1], 100 - l[1], { stroke: l[2], 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }); R.point(l[1], 100 - l[1], l[2], 7); });
      cad.legende(L.map(function (l) { return { nom: l[0], col: l[2] }; }).concat([{ nom: 'marginal cost', col: C.gris, tirets: true }]));
      var pc_ = 100 - q, le = (pc_ - v.c) / pc_;
      cad.cotes('<span>' + L.map(function (l) { return '<em>' + l[0] + '</em> ' + fr(l[1], 0) + ' to <b>' + eurAvant(fr(100 - l[1], 0)) + '</b>'; }).join('</span><span>') + '</span><span><em>Each firm’s Cournot profit</em> <b>' + euro(A * A / ((v.n + 1) * (v.n + 1))) + '</b></span><span><em>Cournot margin</em> <b>' + fr(100 * le, 0) + '%</b> of the price</span><span><em>Cournot deadweight loss</em> <b>' + euro((A - q) * (A - q) / 2) + '</b></span>'
        + '<span class="gc-regime">' + (v.n === 2 ? 'With two firms, everything depends on what they choose: quantities leave a margin, prices eliminate it. The Stackelberg leader produces more than its competitor and brings the price down.' : (v.n === 3 ? 'With three firms, Cournot output reaches that of the Stackelberg duopoly.' : 'Each additional firm reduces the margin, but less and less: most of the gain for consumers comes from the first entries.')) + ' The deadweight loss falls with the square of the margin. Demand <i>P</i> = 100 − <i>Q</i>.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- fusion, gains d'efficacité et concentration (3.4.3.2) ---------- */
  G.fusion = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Firms before the merger $n$', min: 2, max: 10, step: 1, val: 4, f: function (x) { return fr(x, 0); } }, { k: 'e', lab: 'Reduction in the merged entity’s marginal cost $e$', min: 0, max: 40, step: 1, val: 6, f: function (x) { return euro(x); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var c = 40, A = 60, n = v.n, m = n - 1, qa = A / (n + 1), Pa = 100 - n * qa;
      function ap(e) { var ce = c - e, S = (m - 1) * c + ce, qf = (100 - (m + 1) * ce + S) / (m + 1), qo = (100 - (m + 1) * c + S) / (m + 1); if (qo < 0) { qo = 0; qf = (100 - ce) / 2; } var Q = qf + (m - 1) * qo; return { qf: qf, qo: qo, P: 100 - Q, pf: (100 - Q - ce) * qf, HH: 10000 * (qf * qf + (m - 1) * qo * qo) / (Q * Q) }; }
      var B1 = ap(v.e), dp = function (e) { return 100 * (ap(e).P / Pa - 1); }, dg = function (e) { return 100 * (ap(e).pf / (2 * qa * qa) - 1); }, seuil = A / (n + 1), lo = Math.min(-30, dp(40) * 1.1, dg(0) * 1.1), hi = Math.max(60, Math.min(160, dg(40)), 1.12 * dg(v.e));
      var R = Repere(cad.hote, { x0: 0, x1: 40, y0: lo, y1: hi, H: p.H || 390, lx: 'reduction in the merged entity’s marginal cost $e$, in euros', ly: 'change, in %', aria: 'Effect of a merger on price and profit according to efficiency gains' });
      R.courbe(dg, 0, 40, { stroke: C.s2, 'stroke-width': 2.4 }); R.courbe(dp, 0, 40, { stroke: C.s1, 'stroke-width': 2.8 }); R.segment(seuil, lo, seuil, hi, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }); R.etiquette(seuil, hi, 'seuil' + (R.X(seuil) - R.X(0) > 78 ? ' ' + eurAvant(fr(seuil, 1)) + '' : ''), { anchor: 'end', dx: -6, dy: 16, col: C.gris }); R.point(v.e, dp(v.e), C.s1, 6.5); R.point(v.e, dg(v.e), C.s2, 6.5);
      cad.legende([{ nom: 'price paid by customers', col: C.s1 }, { nom: 'profit of the merged firms', col: C.s2 }]);
      cad.cotes('<span><em>Price</em> <b>' + euro(Pa, 1) + '</b> before, <b>' + euro(B1.P, 1) + '</b> after</span><span><em>Concentration index</em> <b>' + fr(10000 / n, 0) + '</b> before, <b>' + fr(B1.HH, 0) + '</b> after</span><span><em>Profit of the merged firms</em> <b>' + signe(dg(v.e), 0) + '%</b></span>'
        + '<span class="gc-regime">' + (v.e > seuil + 0.01 ? 'The efficiency gain exceeds the pre-merger margin: the price falls despite concentration. The authority may authorise the transaction, if this gain is proven and specific to the merger.' : 'The price rises. The entity’s cost would have to fall by more than ' + fr(seuil, 1) + ' euros, the margin made before the merger, for customers not to lose out.') + (dg(v.e) < 0 ? ' The transaction is not even profitable: competitors increase their output while the entity reduces its own.' : '') + ' Competition in quantities, demand <i>P</i> = 100 − <i>Q</i>, cost of 40 euros.</span>');
      R.survol([{ nom: 'price', f: dp, col: C.s1, fv: function (y) { return signe(y, 1) + '%'; } }, { nom: 'profit', f: dg, col: C.s2, fv: function (y) { return signe(y, 0) + '%'; } }], { fx: function (x) { return 'gain of ' + eurAvant(fr(x, 0)) + ''; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- double marginalisation (3.4.3.2) ---------- */
  G.doubleMarge = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'c', lab: 'Producer’s cost $c$', min: 0, max: 60, step: 1, val: 20, f: function (x) { return euro(x); } }, { k: 'w', lab: 'Wholesale price $w$', min: 0, max: 95, step: 1, val: 60, f: function (x) { return euro(x); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var a = 100, w = Math.max(v.w, v.c), pd = (a + w) / 2, q = a - pd, pI = (a + v.c) / 2, qI = a - pI, ws = (a + v.c) / 2, R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 420, lx: 'quantity', ly: 'price, in euros', aria: 'Double marginalisation between a producer and a distributor' });
      var cst = function (y) { return function () { return y; }; }; R.aire(cst(w), cst(v.c), 0, q, C.s2, 0.28); R.aire(cst(pd), cst(w), 0, q, C.s3, 0.32); R.aire(function (x) { return a - x; }, cst(pd), 0, q, VERT3, 0.18);
      R.courbe(function (x) { return a - x; }, 0, 100, { stroke: C.encre, 'stroke-width': 2.4 }, 2); R.segment(0, v.c, 100, v.c, { stroke: C.gris, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.point(q, pd, C.s1, 6.5); R.etiquette(q, pd, 'separate chain ' + eurAvant(fr(pd, 0)) + '', { dx: 10, dy: -8, gras: true, col: C.s1 }); if (Math.abs(q - qI) > 1.5) { R.point(qI, pI, C.encre, 6, true); R.etiquette(qI, pI, 'integrated ' + eurAvant(fr(pI, 0)) + '', { dx: 10, dy: -8, gras: true }); }
      cad.legende([{ nom: 'producer’s profit', col: C.s2 }, { nom: 'distributor’s profit', col: C.s3 }, { nom: 'consumer surplus', col: VERT3 }]);
      var P1 = (w - v.c) * q, P2 = (pd - w) * q;
      cad.cotes('<span><em>Quantity</em> <b>' + fr(q, 0) + '</b>, against ' + fr(qI, 0) + ' with integration</span><span><em>Profits</em> producer <b>' + euro(P1) + '</b>, distributor <b>' + euro(P2) + '</b>, total ' + euro(P1 + P2) + '</span><span><em>Integrated profit</em> <b>' + euro(qI * qI) + '</b></span><span><em>Consumer surplus</em> <b>' + euro(q * q / 2) + '</b>, against ' + euro(qI * qI / 2) + '</span>'
        + '<span class="gc-regime">' + (w <= v.c + 0.5 ? 'The producer sells at cost: the distributor then chooses the price of an integrated firm. The producer recovers its share through a fixed fee, as in a franchise.' : (Math.abs(w - ws) < 1 ? 'This is the wholesale price chosen by a producer that thinks only of its own profit. Two margins pile up, and everyone loses: consumers, but also the chain as a whole.' : (w > ws ? 'The wholesale price is too high, even for the producer: the quantity sold collapses.' : 'A cut in the wholesale price increases the total profit of the chain, but reduces that of the producer, which will agree to it only in exchange for a fee.'))) + ' Demand <i>p</i> = 100 − <i>q</i>.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 4, lot 2 (22 décembre 2026) ====================== */
  function pct(x, d) { return fr(x, d === undefined ? 1 : d) + '%'; }

  /* ---------- demande de monnaie de Baumol et Tobin (4.1.1.2) ---------- */
  G.baumol = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'Y', lab: 'Annual income $Y$', min: 12000, max: 96000, step: 1000, val: 36000, f: euro }, { k: 'i', lab: 'Interest rate $i$', min: 0.2, max: 10, step: 0.1, val: 3, f: pct }, { k: 'b', lab: 'Cost of a withdrawal $b$', min: 0.2, max: 10, step: 0.2, val: 2, f: function (x) { return euro(x, 1); } }, { k: 'n', lab: 'Withdrawals per year $n$', min: 1, max: 60, step: 1, val: 8, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var i = v.i / 100, A = function (n) { return v.b * n; }, B_ = function (n) { return i * v.Y / (2 * n); }, T = function (n) { return A(n) + B_(n); }, ns = Math.sqrt(i * v.Y / (2 * v.b)), X1 = Math.max(40, Math.ceil(ns * 1.8 / 10) * 10, v.n + 5), hi = Math.max(T(ns) * 2.4, Math.min(T(v.n) * 1.1, T(ns) * 8));
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: hi, H: p.H || 390, g: 54, lx: 'number of withdrawals per year $n$', ly: 'annual cost, in euros', aria: 'Cost of withdrawals and interest forgone' });
      R.courbe(A, 0, X1, { stroke: C.s3, 'stroke-width': 2 }, 2); R.courbe(B_, 0.3, X1, { stroke: C.s2, 'stroke-width': 2 }, 400); R.courbe(T, 0.3, X1, { stroke: C.s1, 'stroke-width': 2.8 }, 400); R.guide(ns, T(ns), '', null); R.point(ns, T(ns), C.encre, 6); R.etiquette(ns, T(ns), '$n^{*}$ = ' + fr(ns, 0), { dy: -12, anchor: 'middle', gras: true }); R.point(v.n, T(v.n), C.s1, 6.5);
      cad.legende([{ nom: 'cost of withdrawals', col: C.s3 }, { nom: 'interest forgone', col: C.s2 }, { nom: 'total', col: C.s1 }]);
      cad.cotes('<span><em>Average cash balance chosen</em> <b>' + euro(v.Y / (2 * v.n)) + '</b></span><span><em>Optimal money demand</em> <b>' + euro(v.Y / (2 * ns)) + '</b></span><span><em>Velocity of circulation</em> <b>' + fr(2 * ns, 0) + '</b></span><span class="gc-regime">Holding money avoids trips but means forgoing interest. If the interest rate is multiplied by four, money demand is halved. If income is multiplied by four, it only doubles. An almost free payment, by phone or instant transfer, reduces the cost <i>b</i> and therefore the cash balance.</span>');
      R.survol([{ nom: 'withdrawals', f: A, col: C.s3, fv: euro }, { nom: 'interest forgone', f: B_, col: C.s2, fv: euro }, { nom: 'total', f: T, col: C.s1, fv: euro }], { fx: function (x) { return fr(x, 0) + ' withdrawals'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- multiplicateur et diviseur de crédit (4.1.1.3) ---------- */
  G.credit = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Share kept in banknotes', min: 0, max: 40, step: 1, val: 10, f: function (x) { return pct(x, 0); } }, { k: 'r', lab: 'Required reserves', min: 0, max: 20, step: 0.5, val: 1, f: pct }, { k: 'e', lab: 'Additional reserves held by banks', min: 0, max: 60, step: 1, val: 0, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var b = v.b / 100, r = Math.min(1, (v.r + v.e) / 100), q = (1 - b) * (1 - r), m = q < 0.9995 ? 1 / (1 - q) : Infinity, N = 14, V = [], S = 0, i, x = 100; for (i = 0; i < N; i++) { V.push([x, S]); S += x; x *= q; }
      var lim = isFinite(m) ? 100 * m : null, hi = Math.min(lim !== null ? lim * 1.12 : S * 1.1, Math.max(S * 1.35, 160)), R = Repere(cad.hote, { x0: 0, x1: N, y0: 0, y1: hi, H: p.H || 380, g: 56, xt: V.map(function (z, k) { return k + 0.5; }).filter(function (z, k) { return k % 2 === 0; }), fx: function (t) { return String(Math.round(t + 0.5)); }, lx: 'rounds of lending', ly: 'money created, in euros', aria: 'Money creation through successive rounds of lending' });
      V.forEach(function (z, k) { var X = R.X(k + 0.14), w = R.X(0.72) - R.X(0), t = Math.min(hi, z[0] + z[1]); el('rect', { x: X, y: R.Y(Math.min(hi, z[1])), width: w, height: Math.max(0, R.Y(0) - R.Y(Math.min(hi, z[1]))), fill: C.s2, 'fill-opacity': 0.25 }, R.svg); el('rect', { x: X, y: R.Y(t), width: w, height: Math.max(0.5, R.Y(Math.min(hi, z[1])) - R.Y(t)), fill: C.s1, 'fill-opacity': 0.85 }, R.svg); });
      if (lim !== null && lim < hi) { R.segment(0, lim, N, lim, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.etiquette(0.2, lim, 'limit ' + eurAvant(fr(lim, 0)) + '', { dy: -7, gras: true }); }
      cad.legende([{ nom: 'loan of the round', col: C.s1 }, { nom: 'money already created', col: C.pale }]);
      cad.cotes('<span><em>Multiplier</em> <b>' + (isFinite(m) ? fr(m, 2) : 'unlimited') + '</b></span><span><em>Total money per 100 euros lent</em> <b>' + (isFinite(m) ? euro(100 * m) : 'unlimited') + '</b></span><span><em>Central bank money needed per 100 euros of credit</em> <b>' + (isFinite(m) ? euro(100 / m, 1) : '€0') + '</b></span>'
        + '<span class="gc-regime">' + (v.e >= 20 ? 'When banks hold abundant reserves, for want of borrowers or confidence, the multiplier collapses: the central bank can supply money without credit increasing. ' : 'Each loan creates a deposit, part of which leaves as banknotes or reserves; the rest allows a new loan. ') + 'The divisor reading starts from the other end: banks first lend to creditworthy borrowers, then obtain the central bank money that they need. The arithmetic is the same, the causality is reversed. Reserve requirement of 1% in the euro area.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- les taux directeurs de la BCE depuis 1999 (4.1.2.2) ---------- */
  G.tauxBCE = function (zone, p) {
    var cad = Cadre(zone);
    function dessiner() {
      cad.vider();
      var D = p.d, dt = function (s) { var a = s.split('-'); return +a[0] + (+a[1] - 1) / 12 + (+a[2] - 1) / 365; }, fin = 2027.05, L = [['marginal lending', 3, C.pale], ['main refinancing', 2, C.s2], ['deposit facility', 1, C.s1]];
      var R = Repere(cad.hote, { x0: 1999, x1: fin, y0: -1, y1: 6, H: p.H || 400, xt: [2000, 2005, 2010, 2015, 2020, 2025], fx: function (t) { return String(t); }, ly: 'in % per year', aria: 'Key interest rates of the European Central Bank from 1999 to 2026' });
      function val(x, k) { var y = D[0][k], i; for (i = 0; i < D.length; i++) { if (dt(D[i][0]) <= x) y = D[i][k]; else break; } return y; }
      R.aire(function (x) { return val(x, 3); }, function (x) { return val(x, 1); }, 1999, fin, C.s2, 0.07);
      L.forEach(function (l) { var P = [], y = null; D.forEach(function (d) { var x = dt(d[0]); if (y !== null) P.push([x, y]); y = d[l[1]]; P.push([x, y]); }); P.push([fin, y]); R.chemin(P, { stroke: l[2], 'stroke-width': l[1] === 1 ? 2.8 : (l[1] === 2 ? 2 : 1.4) }); });
      cad.legende(L.slice().reverse().map(function (l) { return { nom: l[0], col: l[2] }; }));
      R.survol([{ nom: 'deposit facility', f: function (x) { return val(x, 1); }, col: C.s1, fv: function (y) { return fr(y, 2) + '%'; } }, { nom: 'refinancing', f: function (x) { return val(x, 2); }, col: C.s2, fv: function (y) { return fr(y, 2) + '%'; } }, { nom: 'marginal lending', f: function (x) { return val(x, 3); }, col: C.pale, fv: function (y) { return fr(y, 2) + '%'; } }], { fx: function (x) { var a = Math.floor(x), m = Math.floor((x - a) * 12); return ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m] + ' ' + a; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- solvabilité d'une banque après une perte (4.1.2.3) ---------- */
  G.bale = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'k', lab: 'Equity, in % of the balance sheet', min: 2, max: 15, step: 0.5, val: 6, f: pct }, { k: 'w', lab: 'Average risk weight', min: 20, max: 100, step: 5, val: 45, f: function (x) { return pct(x, 0); } }, { k: 'l', lab: 'Loss on assets', min: 0, max: 10, step: 0.1, val: 2, f: pct }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (l) { return 100 * (v.k - l) / (v.w / 100 * (100 - l)); }, S = f(v.l), S0 = f(0), hi = Math.max(20, Math.ceil(S0 / 5) * 5 + 2), z = Math.max(0, v.k), seuil = (v.k - 0.105 * v.w) / (1 - 0.105 * v.w / 100), bas = Math.min(-5, Math.floor(S / 5) * 5 - 3);
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: bas, y1: hi, H: p.H || 390, lx: 'loss, in % of assets', ly: 'capital ratio, in % of risk-weighted assets', aria: 'Capital ratio according to the loss incurred' });
      R.aire(function () { return hi; }, function () { return 10.5; }, 0, 10, VERT3, 0.07); R.aire(function () { return 0; }, function () { return bas; }, 0, 10, C.s1, 0.12); R.segment(0, 10.5, 10, 10.5, { stroke: VERT3, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.etiquette(9.9, 10.5, 'Basel III requirement, 10.5%', { dy: -7, anchor: 'end', col: VERT3 });
      R.courbe(f, 0, 10, { stroke: C.s2, 'stroke-width': 2.8 }); R.point(v.l, S, S < 0 ? C.s1 : C.s2, 7);
      var vend = S < 10.5 && S > 0 ? (100 - v.l) - (v.k - v.l) / (0.105 * v.w / 100) : 0;
      cad.cotes('<span><em>Ratio</em> <b>' + pct(S0) + '</b> before, <b>' + pct(S) + '</b> after</span><span><em>Leverage</em> <b>' + fr((100 - v.l) / Math.max(0.01, v.k - v.l), 0) + '</b> euros of assets per euro of equity</span>' + (vend > 0.5 ? '<span><em>Assets to be sold to return to the standard</em> <b>' + pct(vend, 0) + '</b> of the balance sheet</span>' : '')
        + '<span class="gc-regime">' + (S <= 0 ? 'Losses exceed equity: the bank is insolvent, and its creditors or the state must pay.' : (S < 10.5 ? 'The bank survives, but no longer meets the requirement. It must raise capital or shrink its balance sheet. If all banks sell at the same time, asset prices fall and losses get worse: the rule that protects each bank may weaken the whole system, hence countercyclical buffers.' : (seuil > 0 ? 'The bank meets the requirement. It could lose up to ' + pct(seuil) + ' of its assets before falling below it.' : ''))) + ' A lower weighting flatters the ratio without making the bank safer: Basel III therefore adds an unweighted leverage ratio.</span>');
      R.survol([{ nom: 'ratio', f: f, col: C.s2, fv: function (y) { return pct(y); } }], { fx: function (x) { return 'loss of ' + pct(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- valeur actuelle nette et taux de rentabilité interne (4.1.3.1) ---------- */
  G.van = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'I', lab: 'Initial investment', min: 20, max: 200, step: 5, val: 100, f: function (x) { return eurAvant(fr(x, 0)) + 'k'; } }, { k: 'F', lab: 'Annual net cash flow', min: 5, max: 60, step: 1, val: 28, f: function (x) { return eurAvant(fr(x, 0)) + 'k'; } }, { k: 'n', lab: 'Duration', min: 1, max: 15, step: 1, val: 5, f: function (x) { return fr(x, 0) + (x > 1 ? ' years' : ' year'); } }, { k: 'r', lab: 'Cost of capital', min: 0, max: 30, step: 0.5, val: 8, f: pct }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var V = function (r) { r /= 100; var s = r < 1e-6 ? v.n : (1 - Math.pow(1 + r, -v.n)) / r; return v.F * s - v.I; }, tri = null, a = 0, b = 30, i; if (V(0) > 0) { if (V(30) < 0) { for (i = 0; i < 60; i++) { var m = (a + b) / 2; if (V(m) > 0) a = m; else b = m; } tri = (a + b) / 2; } else tri = 99; }
      var lo = Math.min(-20, V(30) * 1.15), hi = Math.max(20, V(0) * 1.12), R = Repere(cad.hote, { x0: 0, x1: 30, y0: lo, y1: hi, H: p.H || 390, g: 56, lx: 'discount rate, in %', ly: 'net present value, in thousands of euros', aria: 'Net present value according to the discount rate' });
      R.aire(function (x) { return Math.max(0, V(x)); }, function () { return 0; }, 0, 30, VERT3, 0.13); R.aire(function () { return 0; }, function (x) { return Math.min(0, V(x)); }, 0, 30, C.s1, 0.1); R.courbe(V, 0, 30, { stroke: C.s2, 'stroke-width': 2.8 });
      if (tri !== null && tri < 30) { R.point(tri, 0, C.encre, 6); R.etiquette(tri, 0, 'IRR ' + pct(tri), { dx: 8, dy: -10, gras: true }); } R.point(v.r, V(v.r), V(v.r) >= 0 ? VERT3 : C.s1, 7);
      var dr = null, cum = -v.I; for (i = 1; i <= v.n; i++) { var x = v.F / Math.pow(1 + v.r / 100, i); if (cum + x >= 0) { dr = i - 1 + (-cum) / x; break; } cum += x; }
      cad.cotes('<span><em>NPV</em> <b>' + eurAvant(signe(V(v.r), 1)) + 'k</b></span><span><em>IRR</em> <b>' + (tri === null ? 'negative' : (tri > 30 ? 'above 30%' : pct(tri))) + '</b></span><span><em>Profitability index</em> <b>' + fr((V(v.r) + v.I) / v.I, 2) + '</b></span><span><em>Capital recovered</em> ' + (dr !== null ? 'in <b>' + fr(dr, 1) + ' years</b>' : '<b>never</b>') + '</span>'
        + '<span class="gc-regime">' + (V(v.r) >= 0 ? 'The project creates value: it yields more than the providers of funds require.' : 'The project destroys value: the same funds would yield more elsewhere, for equal risk.') + ' A rise in rates lowers the value of distant cash flows: it first eliminates long projects, such as infrastructure or renewable energy.</span>');
      R.survol([{ nom: 'NPV', f: V, col: C.s2, fv: function (y) { return eurAvant(signe(y, 1)) + 'k'; } }], { fx: function (x) { return 'rate ' + pct(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- emprunt à annuités constantes (4.1.3.3) ---------- */
  G.annuites = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'E', lab: 'Capital borrowed $E$', min: 50, max: 500, step: 10, val: 200, f: function (x) { return eurAvant(fr(x, 0)) + 'k'; } }, { k: 'i', lab: 'Interest rate $i$', min: 0.5, max: 8, step: 0.1, val: 3.5, f: pct }, { k: 'n', lab: 'Term $n$', min: 5, max: 30, step: 1, val: 20, f: function (x) { return fr(x, 0) + ' years'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var i = v.i / 100, a = i * v.E / (1 - Math.pow(1 + i, -v.n)), R = Repere(cad.hote, { x0: 0, x1: v.n, y0: 0, y1: a * 1.18, H: p.H || 380, g: 52, xt: [1, 5, 10, 15, 20, 25, 30].filter(function (t) { return t <= v.n; }).map(function (t) { return t - 0.5; }), fx: function (t) { return String(t + 0.5); }, lx: 'year', ly: 'annual payment, in thousands of euros', aria: 'Split of each annual payment between interest and principal' }), rest = v.E, k, moit = null;
      for (k = 0; k < v.n; k++) { var I = rest * i, K = a - I, x = R.X(k + 0.1), w = R.X(0.8) - R.X(0); el('rect', { x: x, y: R.Y(K), width: w, height: R.Y(0) - R.Y(K), fill: C.s2, 'fill-opacity': 0.8 }, R.svg); el('rect', { x: x, y: R.Y(a), width: w, height: Math.max(0.5, R.Y(K) - R.Y(a) - 1), fill: C.s1, 'fill-opacity': 0.8 }, R.svg); rest -= K; if (moit === null && rest <= v.E / 2) moit = k + 1; }
      cad.legende([{ nom: 'interest', col: C.s1 }, { nom: 'principal repaid', col: C.s2 }]);
      cad.cotes('<span><em>Annual payment</em> <b>' + eurAvant(fr(a, 1)) + 'k</b>, or ' + euro(1000 * a / 12) + ' per month</span><span><em>Total interest paid</em> <b>' + eurAvant(fr(a * v.n - v.E, 0)) + 'k</b>, or ' + pct(100 * (a * v.n / v.E - 1), 0) + ' of the principal</span><span><em>Interest in the first annual payment</em> <b>' + pct(100 * v.E * i / a, 0) + '</b></span><span><em>Half of the principal repaid</em> after <b>' + moit + ' years</b></span>'
        + '<span class="gc-regime">Interest is charged on the outstanding principal, which is highest at the beginning: the first annual payments repay little principal. Early repayment therefore saves a great deal of interest if it takes place early, and almost nothing at the end. Lengthening the term reduces the annual payment but increases the total cost. Annual repayment, excluding insurance.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- prix d'une obligation, sensibilité et convexité (4.2.2.1) ---------- */
  G.obligation = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'c', lab: 'Coupon', min: 0, max: 8, step: 0.25, val: 3, f: function (x) { return fr(x, 2) + '%'; } }, { k: 'n', lab: 'Maturity', min: 1, max: 50, step: 1, val: 10, f: function (x) { return fr(x, 0) + (x > 1 ? ' years' : ' year'); } }, { k: 'i', lab: 'Market rate at purchase', min: 0, max: 8, step: 0.1, val: 3, f: pct }, { k: 'd', lab: 'Change in the rate', min: -3, max: 4, step: 0.1, val: 1, f: function (x) { return signe(x, 1) + ' point' + (Math.abs(x) !== 1 ? 's' : ''); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      function P(i) { i /= 100; var s = 0, t; for (t = 1; t <= v.n; t++) s += v.c * Math.pow(1 + i, -t); return s + 100 * Math.pow(1 + i, -v.n); }
      function D(i) { i /= 100; var s = 0, t; for (t = 1; t <= v.n; t++) s += t * v.c * Math.pow(1 + i, -t); return (s + v.n * 100 * Math.pow(1 + i, -v.n)) / P(i * 100); }
      var P0 = P(v.i), d = D(v.i), S = d / (1 + v.i / 100), i1 = Math.max(-0.5, v.i + v.d), P1 = P(i1), T = function (x) { return P0 * (1 - S * (x - v.i) / 100); }, hi = Math.min(P(0) * 1.05, P0 * 2.2), lo = Math.max(0, Math.min(P(12), P1) * 0.85);
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: lo, y1: Math.max(hi, P1 * 1.05), H: p.H || 400, g: 50, lx: 'market rate, in %', ly: 'bond price, per 100 of face value', aria: 'Price of a bond according to the market rate' });
      R.courbe(T, 0, 12, { stroke: C.gris, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, 2); R.courbe(P, 0, 12, { stroke: C.s2, 'stroke-width': 2.8 }, 160); R.point(v.i, P0, C.encre, 6.5); R.etiquette(v.i, P0, fr(P0, 1), { dx: 9, dy: -8, gras: true }); if (Math.abs(v.d) > 0.05 && i1 >= 0) { R.point(i1, P1, C.s1, 6.5); R.etiquette(i1, P1, fr(P1, 1), { dx: 9, dy: -8, gras: true, col: C.s1 }); }
      cad.legende([{ nom: 'price', col: C.s2 }, { nom: 'approximation by sensitivity', col: C.gris, tirets: true }]);
      cad.cotes('<span><em>Duration</em> <b>' + fr(d, 1) + ' years</b></span><span><em>Sensitivity</em> <b>' + fr(S, 1) + '</b></span><span><em>Price change</em> <b>' + signe(100 * (P1 / P0 - 1), 1) + '%</b>, against ' + signe(-S * (i1 - v.i), 1) + '% according to the sensitivity</span>'
        + '<span class="gc-regime">' + (Math.abs(v.c - v.i) < 0.13 ? 'The coupon is equal to the market rate: the bond is worth its face value. ' : (v.c > v.i ? 'The coupon is higher than the market rate: the bond is worth more than its face value. ' : 'The coupon is lower than the market rate: the bond is worth less than its face value. ')) + 'The price falls when the rate rises, all the more so the more distant the maturity and the lower the coupon. The curve is convex: the actual fall is smaller than that announced by the sensitivity, and the rise larger. A bank that has bought long-dated securities at low rates suffers heavy losses when rates go back up, like Silicon Valley Bank in 2023.</span>');
      R.survol([{ nom: 'price', f: P, col: C.s2, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return 'rate ' + pct(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- valeur d'une action selon Gordon et Shapiro (4.2.2.2) ---------- */
  G.gordon = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'D', lab: 'Next dividend $D_{1}$', min: 0.5, max: 10, step: 0.1, val: 3, f: function (x) { return euro(x, 1); } }, { k: 'r', lab: 'Required return $r_{c}$', min: 4, max: 15, step: 0.25, val: 8, f: function (x) { return pct(x, 2); } }, { k: 'g', lab: 'Dividend growth $g$', min: -2, max: 7, step: 0.25, val: 3, f: function (x) { return pct(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P = function (g) { return g < v.r - 0.05 ? 100 * v.D / (v.r - g) : null; }, ok = v.g < v.r - 0.2, P0 = ok ? P(v.g) : null, hi = Math.max(100 * v.D / v.r * 4, ok ? Math.min(P0 * 1.2, 100 * v.D / v.r * 8) : 0);
      var R = Repere(cad.hote, { x0: -2, x1: 8, y0: 0, y1: hi, H: p.H || 380, g: 56, lx: 'expected dividend growth, in %', ly: 'share value, in euros', aria: 'Value of a share according to expected dividend growth' });
      R.courbe(P, -2, Math.min(8, v.r - 0.06), { stroke: C.s2, 'stroke-width': 2.8 }, 500); if (v.r <= 8) { R.segment(v.r, 0, v.r, hi, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }); R.etiquette(v.r, hi, '$r_{c}$', { dx: -6, dy: 14, anchor: 'end', col: C.gris }); }
      if (ok) { R.guide(v.g, P0, '', ''); R.point(v.g, P0, C.s1, 6.5); R.etiquette(v.g, P0, euro(P0), { dx: -9, dy: -9, anchor: 'end', gras: true, col: C.s1 }); }
      cad.cotes(ok ? '<span><em>Value of the share</em> <b>' + euro(P0, 1) + '</b></span><span><em>Part due to growth</em> <b>' + pct(100 * (1 - P(0) / P0), 0) + '</b></span><span><em>If expected growth falls by one point</em> <b>' + signe(100 * (P(v.g - 1) / P0 - 1), 0) + '%</b></span><span><em>If the required return rises by one point</em> <b>' + signe(100 * ((v.r - v.g) / (v.r + 1 - v.g) - 1), 0) + '%</b></span><span class="gc-regime">The closer expected growth comes to the required return, the more the value depends on it: one point less of growth is then enough to make the price plummet. Shares in technology firms, whose profits lie far ahead, therefore react strongly to interest rates and to disappointments.</span>'
        : '<span class="gc-regime">The formula no longer makes sense: no firm can grow indefinitely at a rate equal to or higher than the required return. Several phases of growth must be planned for.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- diversification selon le nombre de titres (4.2.2.3) ---------- */
  G.diversification = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'n', lab: 'Number of securities $n$', min: 1, max: 100, step: 1, val: 10, f: function (x) { return fr(x, 0); } }, { k: 's', lab: 'Volatility of one security', min: 10, max: 60, step: 1, val: 30, f: function (x) { return pct(x, 0); } }, { k: 'r', lab: 'Average correlation between securities', min: 0, max: 0.9, step: 0.05, val: 0.3, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (n) { return v.s * Math.sqrt(v.r + (1 - v.r) / n); }, L = v.s * Math.sqrt(v.r), y = f(v.n), R = Repere(cad.hote, { x0: 1, x1: 100, y0: 0, y1: v.s * 1.12, H: p.H || 380, xt: [1, 20, 40, 60, 80, 100], lx: 'number of securities in the portfolio', ly: 'portfolio volatility, in %', aria: 'Volatility of a portfolio according to the number of securities' });
      R.aire(function () { return L; }, function () { return 0; }, 1, 100, C.s1, 0.14); R.aire(f, function () { return L; }, 1, 100, C.s2, 0.2); R.courbe(f, 1, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 400); R.segment(1, L, 100, L, { stroke: C.s1, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.point(v.n, y, C.encre, 6.5); R.etiquette(v.n, y, pct(y), { dx: 9, dy: -9, gras: true });
      cad.legende([{ nom: 'specific risk', col: C.s2 }, { nom: 'market risk', col: C.s1 }]);
      cad.cotes('<span><em>Volatility</em> <b>' + pct(y) + '</b></span><span><em>Floor</em> <b>' + pct(L) + '</b></span><span><em>Specific risk already eliminated</em> <b>' + pct(v.n > 1 ? 100 * (v.s * v.s - y * y) / (v.s * v.s - L * L) : 0, 0) + '</b> (in variance)</span><span class="gc-regime">With ten securities, nine tenths of specific risk have already disappeared. The rest, common to all firms, cannot be eliminated: it is the only risk that the market rewards. In times of crisis, correlations increase, and protection shrinks just when it is needed. Securities with the same volatility, in equal shares.</span>');
      R.survol([{ nom: 'volatility', f: f, col: C.s2, fv: function (z) { return pct(z); } }], { fx: function (x) { return fr(x, 0) + ' securities'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- couvrir un risque de change (4.2.3.1) ---------- */
  G.couverture = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'S', lab: 'Euro exchange rate at maturity, in dollars', min: 0.85, max: 1.3, step: 0.005, val: 1, f: function (x) { return fr(x, 3); } }, { k: 'h', lab: 'Share hedged forward', min: 0, max: 100, step: 5, val: 100, f: function (x) { return pct(x, 0); } }, { k: 'q', lab: 'Option premium, in % of the amount', min: 0, max: 5, step: 0.1, val: 2, f: pct }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var N = 10, F = 1.055, rien = function (s) { return N / s; }, terme = function (s) { return v.h / 100 * N / F + (1 - v.h / 100) * N / s; }, opt = function (s) { return Math.min(N / s, N / F) + v.q / 100 * N / F; };
      var R = Repere(cad.hote, { x0: 0.85, x1: 1.3, y0: 7.5, y1: 12, H: p.H || 400, xt: [0.9, 1, 1.1, 1.2, 1.3], fx: function (t) { return fr(t, 1); }, lx: 'dollars per euro at maturity', ly: 'cost of the invoice, in millions of euros', aria: 'Cost of an invoice in dollars according to the currency hedge' });
      R.courbe(rien, 0.85, 1.3, { stroke: C.s1, 'stroke-width': 2.4 }); R.courbe(terme, 0.85, 1.3, { stroke: C.s2, 'stroke-width': 2.6 }); R.courbe(opt, 0.85, 1.3, { stroke: C.s3, 'stroke-width': 2.6 }, 400); R.segment(v.S, 7.5, v.S, 12, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' });
      [[rien, C.s1], [terme, C.s2], [opt, C.s3]].forEach(function (q) { R.point(v.S, q[0](v.S), q[1], 6); });
      cad.legende([{ nom: 'no hedge', col: C.s1 }, { nom: 'forward contract', col: C.s2 }, { nom: 'option to buy dollars', col: C.s3 }]);
      var B = [['going without a hedge', rien(v.S)], ['the forward contract', terme(v.S)], ['the option', opt(v.S)]].sort(function (a, b) { return a[1] - b[1]; });
      cad.cotes('<span><em>No hedge</em> <b>' + uni(rien(v.S), 2, 'million', 'euros') + '</b></span><span><em>Forward</em> <b>' + uni(terme(v.S), 2, 'million', 'euros') + '</b></span><span><em>With the option</em> <b>' + uni(opt(v.S), 2, 'million', 'euros') + '</b></span>'
        + '<span class="gc-regime">An importer owes 10 million dollars in three months; the forward rate is 1.055 dollars per euro. At the chosen rate, ' + B[0][0] + ' would have been the best choice, but this is known only afterwards. The forward contract removes both the risk and the hope of a gain. The option protects against a fall in the euro and lets the importer benefit from a rise, in exchange for a premium lost in every case. A hedge is judged by the certainty that it brings, not by the gain observed.</span>');
      R.survol([{ nom: 'no hedge', f: rien, col: C.s1, fv: function (y) { return fr(y, 2) + ' million euros'; } }, { nom: 'forward', f: terme, col: C.s2, fv: function (y) { return fr(y, 2) + ' million euros'; } }, { nom: 'option', f: opt, col: C.s3, fv: function (y) { return fr(y, 2) + ' million euros'; } }], { fx: function (x) { return fr(x, 3) + ' dollar'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- capacité d'emprunt immobilier (4.2.3.3) ---------- */
  G.capacite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'R', lab: 'Household’s net monthly income', min: 1500, max: 10000, step: 100, val: 4000, f: euro }, { k: 'i', lab: 'Loan rate', min: 0.8, max: 7, step: 0.1, val: 3.5, f: pct }, { k: 'n', lab: 'Duration', min: 10, max: 25, step: 1, val: 20, f: function (x) { return fr(x, 0) + ' years'; } }, { k: 'e', lab: 'Share of income devoted to the loan', min: 15, max: 35, step: 1, val: 35, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var m = v.R * v.e / 100, K = function (i) { var t = i / 1200; return m * (1 - Math.pow(1 + t, -12 * v.n)) / t / 1000; }, k0 = K(v.i), R = Repere(cad.hote, { x0: 0.8, x1: 7, y0: 0, y1: K(0.8) * 1.1, H: p.H || 380, g: 56, xt: [1, 2, 3, 4, 5, 6, 7], lx: 'loan rate, in %', ly: 'amount that can be borrowed, in thousands of euros', aria: 'Amount that can be borrowed according to the loan rate' });
      R.aire(K, function () { return 0; }, 0.8, 7, C.s2, 0.08); R.courbe(K, 0.8, 7, { stroke: C.s2, 'stroke-width': 2.8 }); R.guide(v.i, k0, '', ''); R.point(v.i, k0, C.s1, 7); R.point(1, K(1), C.gris, 5); R.etiquette(1, K(1), 'at 1%: ' + fr(K(1), 0), { dx: 9, dy: -7, col: C.gris });
      cad.cotes('<span><em>Monthly payment</em> <b>' + euro(m) + '</b></span><span><em>Amount that can be borrowed</em> <b>' + eurAvant(fr(k0, 0)) + 'k</b></span><span><em>Compared with a rate of 1%</em> <b>' + signe(100 * (k0 / K(1) - 1), 0) + '%</b></span><span><em>Cost of credit</em> <b>' + eurAvant(fr(m * 12 * v.n / 1000 - k0, 0)) + 'k</b></span>'
        + '<span class="gc-regime">For the same monthly payment, each additional point on the rate reduces the amount that can be borrowed by about ' + fr(100 * (1 - K(v.i + 1) / k0), 0) + '%. Property prices would then have to fall by as much for the same households to buy the same homes. In reality they fall little and slowly: sales collapse first. Constant monthly payments, excluding insurance and deposit.</span>');
      R.survol([{ nom: 'principal', f: K, col: C.s2, fv: function (y) { return eurAvant(fr(y, 0)) + 'k'; } }], { fx: function (x) { return 'rate ' + pct(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- prix d'un call selon Black et Scholes (4.3.1.2) ---------- */
  G.blackScholes = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'S', lab: 'Price of the underlying $S_{0}$', min: 50, max: 150, step: 1, val: 100, f: function (x) { return fr(x, 0); } }, { k: 'v', lab: 'Volatility $σ$', min: 5, max: 80, step: 1, val: 25, f: function (x) { return pct(x, 0); } }, { k: 'T', lab: 'Time remaining $T$', min: 0.02, max: 2, step: 0.02, val: 1, f: function (x) { return x < 0.99 ? fr(12 * x, 1) + ' months' : fr(x, 2) + (x >= 2 ? ' years' : ' year'); } }, { k: 'r', lab: 'Risk-free rate $r$', min: 0, max: 8, step: 0.25, val: 3, f: function (x) { return pct(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var K = 100, r = v.r / 100, s = v.v / 100, d1 = function (S) { return (Math.log(S / K) + (r + s * s / 2) * v.T) / (s * Math.sqrt(v.T)); }, F = function (S) { var d = d1(S); return S * PhiN(d) - K * Math.exp(-r * v.T) * PhiN(d - s * Math.sqrt(v.T)); }, I = function (S) { return Math.max(0, S - K); }, c = F(v.S), D = PhiN(d1(v.S));
      var R = Repere(cad.hote, { x0: 50, x1: 150, y0: 0, y1: Math.max(65, 1.08 * c), H: p.H || 400, lx: 'price of the underlying', ly: 'value of the *call* with a strike price of 100'.replace(/\*/g, ''), aria: 'Price of a European call according to the price of the underlying' });
      R.aire(F, I, 50, 150, C.s3, 0.22); R.courbe(I, 50, 150, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 200); R.courbe(F, 50, 150, { stroke: C.s2, 'stroke-width': 2.8 }); R.segment(v.S - 16, c - 16 * D, v.S + 16, c + 16 * D, { stroke: C.s1, 'stroke-width': 2 }); R.point(v.S, c, C.s1, 6.5); R.etiquette(v.S, c, fr(c, 1), { dx: -9, dy: -10, anchor: 'end', gras: true, col: C.s1 });
      cad.legende([{ nom: 'option price', col: C.s2 }, { nom: 'value at expiry', col: C.gris, tirets: true }, { nom: 'tangent, slope Δ', col: C.s1 }, { nom: 'time value', col: C.s3 }]);
      cad.cotes('<span><em>Price of the call</em> <b>' + fr(c, 2) + '</b></span><span><em>Delta</em> <b>' + fr(D, 2) + '</b></span><span><em>Time value</em> <b>' + fr(c - I(v.S), 2) + '</b></span><span><em>Put with the same strike</em> <b>' + fr(c - v.S + K * Math.exp(-r * v.T), 2) + '</b></span><span><em>For one more point of volatility</em> <b>+' + fr(v.S * phi(d1(v.S)) * Math.sqrt(v.T) / 100, 2) + '</b></span>'
        + '<span class="gc-regime">The price depends on volatility, not on the expected return on the security. The buyer benefits from large rises and their loss is limited to the premium: uncertainty is therefore favourable to them. Time value is highest when the price is close to the strike price, and disappears at expiry. The delta shows how many securities to hold in order to hedge an option that has been sold.</span>');
      R.survol([{ nom: 'price', f: F, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'at expiry', f: I, col: C.gris, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return 'price ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- appels de marge sur un contrat à terme (4.3.2.1) ---------- */
  G.marge = function (zone, p) {
    var cad = Cadre(zone), graine = 8;
    var v = cad.curseurs([
      { k: 'v', lab: 'Annual volatility of the underlying', min: 5, max: 60, step: 1, val: 25, f: function (x) { return pct(x, 0); } }, { k: 'm', lab: 'Initial margin, in % of the contract', min: 3, max: 30, step: 1, val: 10, f: function (x) { return pct(x, 0); } }, { k: 'd', lab: 'Trend over the period', min: -30, max: 30, step: 2, val: -10, f: function (x) { return signe(x, 0) + '%'; } }, { k: 'g', lab: 'Simulated scenario', min: 1, max: 20, step: 1, val: 9, f: function (x) { return 'no. ' + x; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var h = hasard(100 + v.g), S = 100, M = v.m, mn = 0.75 * v.m, verse = v.m, P = [[0, M]], A = [], t, cum = v.m, dt = 1 / 252, hi = v.m * 2.2, n = 60;
      for (t = 1; t <= n; t++) { var S1 = S * Math.exp((v.d / 100) / n + v.v / 100 * Math.sqrt(dt) * h.n()); M += S1 - S; S = S1; P.push([t, M]); if (M < mn) { A.push([t, M]); verse += v.m - M; M = v.m; P.push([t, M]); } }
      hi = Math.max(hi, Math.max.apply(null, P.map(function (q) { return q[1]; })) * 1.1); var lo = Math.min(0, Math.min.apply(null, P.map(function (q) { return q[1]; })) * 1.2);
      var R = Repere(cad.hote, { x0: 0, x1: n, y0: lo, y1: hi, H: p.H || 380, lx: 'trading days', ly: 'margin deposit, for a contract of 100', aria: 'Simulated path of the margin deposit of a futures buyer' });
      R.segment(0, v.m, n, v.m, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }); R.segment(0, mn, n, mn, { stroke: C.s1, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }); R.chemin(P, { stroke: C.s2, 'stroke-width': 2.4 }); A.forEach(function (q) { R.point(q[0], q[1], C.s1, 5.5); });
      cad.legende([{ nom: 'deposit', col: C.s2 }, { nom: 'initial margin', col: C.gris, tirets: true }, { nom: 'maintenance margin', col: C.s1, tirets: true }]);
      var g = S - 100; cad.cotes('<span><em>Final price</em> <b>' + fr(S, 1) + '</b></span><span><em>Margin calls</em> <b>' + A.length + '</b></span><span><em>Total paid in</em> <b>' + fr(verse, 1) + '</b></span><span><em>Result</em> <b>' + signe(g, 1) + '</b>, or ' + signe(100 * g / v.m, 0) + '% of the initial stake</span>'
        + '<span class="gc-regime">With a margin of ' + v.m + '%, a one per cent change in the price represents ' + fr(100 / v.m, 0) + '% of the stake: this is leverage. Each evening, the loss is taken from the deposit; below the maintenance margin, it must be topped up at once, otherwise the position is closed. This mechanism protects the clearing house, but it may force a solvent participant that is short of cash to sell at the worst moment. Simulated prices, maintenance margin at three quarters of the initial margin.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- swap de taux d'intérêt (4.3.2.2) ---------- */
  G.swap = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'f', lab: 'Fixed rate of the *swap*'.replace(/\*/g, ''), min: 0, max: 6, step: 0.05, val: 2.5, f: function (x) { return pct(x, 2); } }, { k: 'a', lab: 'Initial floating rate', min: 0, max: 6, step: 0.1, val: 2, f: pct }, { k: 'd', lab: 'Rise in the floating rate per year', min: -1, max: 1, step: 0.05, val: 0.25, f: function (x) { return signe(x, 2) + '\u00a0pt'; } }, { k: 'N', lab: 'Notional', min: 1, max: 100, step: 1, val: 10, f: function (x) { return uni(x, 0, 'million', 'euros'); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var T = 8, L = [], k, tot = 0, va = 0, ac = 1; for (k = 0; k < T; k++) { var r = Math.max(-0.5, v.a + v.d * k), x = v.N * 10 * (r - v.f); ac /= 1 + r / 100; L.push([r, x]); tot += x; va += x * ac; }
      var m = Math.max.apply(null, L.map(function (q) { return Math.abs(q[1]); }).concat([v.N * 5])) * 1.15, R = Repere(cad.hote, { x0: 0, x1: T, y0: -m, y1: m, H: p.H || 380, g: 62, xt: false, ly: 'balance received by the fixed-rate payer, in thousands of euros', aria: 'Net flows of an interest rate swap' });
      L.forEach(function (q, i) { var y = q[1], c = y >= 0 ? VERT3 : C.s1; el('rect', { x: R.X(i + 0.18), y: R.Y(Math.max(0, y)), width: R.X(0.64) - R.X(0), height: Math.max(1.2, Math.abs(R.Y(y) - R.Y(0))), fill: c, 'fill-opacity': 0.82 }, R.svg); R.etiquette(i + 0.5, y, signe(y, 0), { dy: y >= 0 ? -6 : 17, anchor: 'middle', taille: 12, gras: true }); R.etiquette(i + 0.5, -m, 'Y' + (i + 1), { dy: 18, anchor: 'middle', taille: 12, fond: false, col: C.gris }); });
      var eq = L.reduce(function (s, q, i) { return s; }, 0), num = 0, den = 0; ac = 1; L.forEach(function (q) { ac /= 1 + q[0] / 100; num += q[0] * ac; den += ac; }); eq = num / den;
      cad.cotes('<span><em>Sum of the balances</em> <b>' + eurAvant(signe(tot, 0)) + 'k</b></span><span><em>Present value</em> <b>' + eurAvant(signe(va, 0)) + 'k</b></span><span><em>Equilibrium fixed rate</em> <b>' + pct(eq, 2) + '</b></span><span><em>Actual cost of the hedged loan</em> <b>' + pct(v.f, 2) + '</b> each year</span>'
        + '<span class="gc-regime">A firm with floating-rate debt pays the fixed rate and receives the floating rate: what it gains or loses on the contract exactly offsets the change in its interest payments. Only the balance is paid, never the notional. The equilibrium fixed rate is the discounted average of expected floating rates: at this price, the contract is worth nothing at the outset. ' + (va < -1 ? 'Here, the fixed-rate payer has paid too much for its security.' : (va > 1 ? 'Here, the rise in rates proves it right.' : '')) + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- titrisation et tranches (4.3.2.3) ---------- */
  G.titrisation = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'd', lab: 'Probability of default of a loan', min: 1, max: 25, step: 0.5, val: 5, f: pct }, { k: 'c', lab: 'Correlation between borrowers', min: 0, max: 0.7, step: 0.02, val: 0.1, f: function (x) { return fr(x, 2); } }, { k: 'g', lab: 'Loss given default', min: 20, max: 100, step: 5, val: 60, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    var TR = [['tranche exposed to the first losses', 0, 3], ['intermediate tranche', 3, 10], ['senior tranche', 10, 100]];
    function inv(q) { var a = -7, b = 7, i; for (i = 0; i < 50; i++) { var m = (a + b) / 2; if (PhiN(m) < q) a = m; else b = m; } return (a + b) / 2; }
    function dessiner() {
      cad.vider();
      var c = Math.max(v.c, 0.0005), k = inv(v.d / 100), N = 4000, H = new Array(41).fill(0), E = [0, 0, 0], T = [0, 0, 0], i; // un grand portefeuille : modèle à un facteur (Vasicek)
      for (i = 0; i < N; i++) { var z = inv((i + 0.5) / N), pz = PhiN((k - Math.sqrt(c) * z) / Math.sqrt(1 - c)), L = v.g * pz; H[Math.min(40, Math.floor(L))]++; TR.forEach(function (t, j) { var x = Math.max(0, Math.min(1, (L - t[1]) / (t[2] - t[1]))); E[j] += x / N; if (x > 0.0001) T[j] += 1 / N; }); }
      var P = H.map(function (x) { return 100 * x / N; }), hi = Math.max.apply(null, P) * 1.12, R = Repere(cad.hote, { x0: 0, x1: 30, y0: 0, y1: hi, H: p.H || 380, lx: 'portfolio losses, in %', ly: 'probability, in %', aria: 'Distribution of the losses of a loan portfolio and tranches' }), col = [C.s1, C.s3, C.s2];
      TR.forEach(function (t, j) { R.aire(function () { return hi; }, function () { return 0; }, t[1], Math.min(30, t[2]), col[j], 0.1); });
      P.forEach(function (y, x) { if (x < 30 && y > 0) el('rect', { x: R.X(x) + 1, y: R.Y(y), width: Math.max(1, R.X(x + 1) - R.X(x) - 2), height: R.Y(0) - R.Y(y), fill: x < 3 ? col[0] : (x < 10 ? col[1] : col[2]), 'fill-opacity': 0.85 }, R.svg); });
      cad.legende(TR.map(function (t, j) { return { nom: t[0] + ' (' + t[1] + '-' + t[2] + '%)', col: col[j] }; }));
      cad.cotes('<span><em>Average portfolio loss</em> <b>' + pct(v.d * v.g / 100) + '</b></span>' + TR.map(function (t, j) { return '<span><em>' + ['First losses', 'Intermediate', 'Senior'][j] + '</em> hit <b>' + (100 * T[j] < 0.05 ? 'almost never' : pct(100 * T[j], 100 * T[j] < 10 ? 1 : 0) + ' of the time') + '</b>, average loss ' + pct(100 * E[j], 100 * E[j] < 1 ? 2 : 0) + '</span>'; }).join('')
        + '<span class="gc-regime">Tranching does not remove any loss, it distributes it. As long as defaults are independent, the senior tranche appears risk-free. Increase the correlation: the average loss does not change, but extreme cases multiply and reach the tranches considered safe. A general fall in house prices, as in the United States from 2006, makes borrowers default together. One-factor model, large number of identical loans.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- frais de gestion et performance nette (4.3.3.1) ---------- */
  G.frais = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'r', lab: 'Gross annual performance', min: 0, max: 20, step: 0.5, val: 9, f: pct }, { k: 'f', lab: 'Management fee', min: 0, max: 3, step: 0.1, val: 2, f: pct }, { k: 's', lab: 'Performance fee', min: 0, max: 30, step: 1, val: 20, f: function (x) { return pct(x, 0); } }, { k: 'n', lab: 'Duration of the investment', min: 1, max: 30, step: 1, val: 20, f: function (x) { return fr(x, 0) + (x > 1 ? ' years' : ' year'); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var r = v.r / 100, net = function () { var g = (1 + r) * (1 - v.f / 100) - 1; return g > 0 ? g * (1 - v.s / 100) : g; }, rn = net(), b = function (t) { return 100 * Math.pow(1 + r, t); }, n = function (t) { return 100 * Math.pow(1 + rn, t); }, ri = (1 + r) * 0.998 - 1, ind = function (t) { return 100 * Math.pow(1 + ri, t); };
      var R = Repere(cad.hote, { x0: 0, x1: v.n, y0: 0, y1: Math.max(120, b(v.n) * 1.08), H: p.H || 380, g: 56, lx: 'years', ly: 'value of an investment of 100 euros', aria: 'Value of an investment before and after fees' });
      R.aire(b, n, 0, v.n, C.s1, 0.2); R.courbe(b, 0, v.n, { stroke: C.gris, 'stroke-width': 2 }); R.courbe(ind, 0, v.n, { stroke: C.s2, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }); R.courbe(n, 0, v.n, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: 'before fees', col: C.gris }, { nom: 'index fund with 0.2% fees', col: C.s2, tirets: true }, { nom: 'after the fund’s fees', col: C.s1 }]);
      var gb = b(v.n) - 100, gn = n(v.n) - 100, al = 100 * ((v.s < 100 ? (ri / (1 - v.s / 100) + 1) / (1 - v.f / 100) - 1 : 0) - r);
      cad.cotes('<span><em>Net performance</em> <b>' + pct(100 * rn) + '</b> per year</span><span><em>Final value</em> <b>' + euro(n(v.n)) + '</b> instead of ' + euro(b(v.n)) + '</span><span><em>Share of the gain taken</em> <b>' + (gb > 0.5 ? pct(Math.min(999, 100 * (1 - gn / gb)), 0) : 'not applicable') + '</b></span><span><em>Gross outperformance needed to match the index</em> <b>' + fr(Math.max(0, al), 1) + ' points</b> per year</span>'
        + '<span class="gc-regime">Fees of “2 and 20” appear modest, but they compound every year: over a long period, they absorb a large part of the gain. The manager must beat the market by several points, every year, for the client to do as well as with an index fund. The performance fee is asymmetric, since the manager shares in the gains and not in the losses, which may encourage more risk-taking.</span>');
      R.survol([{ nom: 'before fees', f: b, col: C.gris, fv: euro }, { nom: 'index fund', f: ind, col: C.s2, fv: euro }, { nom: 'after fees', f: n, col: C.s1, fv: euro }], { fx: function (x) { return 'year ' + fr(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- attaque d'une chaîne de blocs (4.4.1.2) ---------- */
  G.attaque = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([{ k: 'q', lab: 'Attacker’s share of computing power $q$', min: 1, max: 60, step: 1, val: 10, f: function (x) { return pct(x, 0); } }, { k: 'z', lab: 'Expected confirmations $z$', min: 1, max: 20, step: 1, val: 6, f: function (x) { return fr(x, 0); } }], dessiner);
    function naka(q, z) { if (q >= 0.5) return 1; var P = 1 - q, l = z * q / P, s = 1, po = Math.exp(-l), k; for (k = 0; k <= z; k++) { if (k) po *= l / k; s -= po * (1 - Math.pow(q / P, z - k)); } return Math.max(0, Math.min(1, s)); }
    function dessiner() {
      cad.vider();
      var q = v.q / 100, lg = function (x) { return Math.log(Math.max(x, 1e-9)) / Math.LN10; }, R = Repere(cad.hote, { x0: 1, x1: 20, y0: -8, y1: 0.3, H: p.H || 390, g: 66, xt: [1, 5, 10, 15, 20], yt: [-8, -6, -4, -2, 0], fy: function (t) { return t === 0 ? '1' : (t === -2 ? '1%' : (t === -4 ? '0.01%' : (t === -6 ? '1 in 10⁶' : '1 in 10⁸'))); }, lx: 'confirmations awaited before delivery', ly: 'probability of success (logarithmic scale)', aria: 'Probability of success of an attack according to the number of confirmations' });
      [0.1, 0.2, 0.3, 0.4].forEach(function (s, i) { var P = [], z; for (z = 1; z <= 20; z++) P.push([z, lg(naka(s, z))]); R.chemin(P, { stroke: C.pale, 'stroke-width': 1.3 }); var j = P.filter(function (t) { return t[1] > -7.8; }).pop(); R.etiquette(j[0], j[1], fr(100 * s, 0) + '%', { dx: -6, dy: -7, anchor: 'end', taille: 12, col: C.gris }); });
      var A = [], z; for (z = 1; z <= 20; z++) A.push([z, lg(naka(q, z))]); R.chemin(A, { stroke: C.s1, 'stroke-width': 2.8 }); var y = naka(q, v.z); R.point(v.z, Math.max(-8, lg(y)), C.s1, 7);
      var bes = null; for (z = 1; z <= 400; z++) if (naka(q, z) < 0.001) { bes = z; break; }
      cad.cotes('<span><em>Probability of success</em> <b>' + (y > 0.0001 ? pct(100 * y, y > 0.01 ? 1 : 3) : 'one in ' + fr(Math.round(1 / Math.max(y, 1e-15)), 0)) + '</b></span><span><em>Confirmations needed to fall below 0.1%</em> <b>' + (bes || 'no number is enough') + '</b></span>' + (q < 0.5 ? '<span><em>Making up a lag of ' + v.z + ' block' + (v.z !== 1 ? 's' : '') + '</em> <b>' + (Math.pow(q / (1 - q), v.z) > 1e-4 ? pct(100 * Math.pow(q / (1 - q), v.z), 2) : 'one chance in ' + fr(Math.pow((1 - q) / q, v.z), 0)) + '</b></span>' : '')
        + '<span class="gc-regime">' + (q >= 0.5 ? 'The attacker controls half of the computing power: they always end up catching up with the honest chain and can erase their own payments.' : 'Each additional confirmation sharply reduces the attacker’s chances. Six are enough against a modest attacker, but many more are needed if the attacker comes close to half of the computing power.') + ' Security therefore depends on the number and independence of miners, and a small cryptocurrency can be attacked at low cost. Calculation from Nakamoto (2008).</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- échange décentralisé à produit constant (4.4.2.3) ---------- */
  G.piscine = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'L', lab: 'Initial reserve of the pool', min: 10, max: 1000, step: 10, val: 100, f: function (x) { return fr(x, 0) + '\u00a0ETH'; } }, { k: 'a', lab: 'Purchase', min: 1, max: 60, step: 1, val: 20, f: function (x) { return fr(x, 0) + '\u00a0ETH'; } }, { k: 'f', lab: 'Fee', min: 0, max: 1, step: 0.05, val: 0.3, f: function (x) { return pct(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var P0 = 2000, X = v.L, Y = X * P0, k = X * Y, a = Math.min(v.a, X * 0.95), X1 = X - a, Y1 = k / X1, pay = (Y1 - Y) / (1 - v.f / 100), moy = pay / a, P1 = Y1 / X1, f = function (x) { return k / x / 1000; }, xm = X * 2, ym = Math.min(f(X1) * 1.25, f(X * 0.2)), R = Repere(cad.hote, { x0: 0, x1: xm, y0: 0, y1: Math.max(ym, Y / 1000 * 2), H: p.H || 400, g: 60, lx: 'ether in the pool', ly: 'dollars in the pool, in thousands', aria: 'Constant product curve of a liquidity pool' });
      R.courbe(f, xm / 200, xm, { stroke: C.s2, 'stroke-width': 2.8 }, 600); R.segment(X, Y / 1000, X1, Y / 1000, { stroke: C.gris, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }); R.segment(X1, Y / 1000, X1, Y1 / 1000, { stroke: C.s1, 'stroke-width': 3 }); R.point(X, Y / 1000, C.encre, 6); R.point(X1, Y1 / 1000, C.s1, 6.5); R.etiquette(X, Y / 1000, 'before', { dx: 9, dy: -8, gras: true }); R.etiquette(X1, Y1 / 1000, 'after', { dx: 10, dy: -6, gras: true, col: C.s1 });
      var ratio = P1 / P0, pi = 100 * (2 * Math.sqrt(ratio) / (1 + ratio) - 1);
      cad.cotes('<span><em>Price before the purchase</em> <b>' + '$' + eurAvant(fr(P0, 0)).slice(1) + '</b></span><span><em>Average price paid</em> <b>' + '$' + eurAvant(fr(moy, 0)).slice(1) + '</b>, or ' + signe(100 * (moy / P0 - 1), 1) + '%</span><span><em>Price after the purchase</em> <b>' + '$' + eurAvant(fr(P1, 0)).slice(1) + '</b></span><span><em>Shortfall for liquidity providers if this price persists</em> <b>' + pct(-pi, 1) + '</b></span>'
        + '<span class="gc-regime">There is no order book: the contract requires the product of the two reserves to remain constant. Buying makes ether scarcer and raises its price. The larger the purchase relative to the pool, the further the price moves away from the market rate: a large reserve limits this gap. Those who provide the tokens receive the fees, but they earn less than by keeping the tokens when the price varies. Initial price of 2,000 dollars, illustrative value.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ====================== chapitre 6, lot 1 (22 décembre 2026) ====================== */

  /* ---------- droits de douane le long d'une chaîne de valeur (6.1.1.2) ---------- */
  G.chaine = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Tariff at each border $τ$', min: 0, max: 30, step: 0.5, val: 5, f: pct }, { k: 'n', lab: 'Number of stages $n$', min: 1, max: 12, step: 1, val: 5, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var t = v.t / 100, s = function (n, u) { return u < 1e-9 ? 0 : 100 * ((1 + u) * (Math.pow(1 + u, n) - 1) / (n * u) - 1); }, hi = Math.max(10, s(12, t) * 1.12), R = Repere(cad.hote, { x0: 0.4, x1: 12.6, y0: 0, y1: hi, H: p.H || 370, xt: [1, 2, 4, 6, 8, 10, 12], lx: 'number of manufacturing stages', ly: 'extra cost paid by the final buyer, in %', aria: 'Cumulative extra cost of tariffs according to the length of the value chain' }), k;
      for (k = 1; k <= 12; k++) el('rect', { x: R.X(k - 0.32), y: R.Y(s(k, t)), width: R.X(0.64) - R.X(0), height: Math.max(0.5, R.Y(0) - R.Y(s(k, t))), fill: k === v.n ? C.s1 : C.s2, 'fill-opacity': k === v.n ? 0.95 : 0.35 }, R.svg);
      R.segment(0.4, v.t, 12.6, v.t, { stroke: C.encre, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); R.etiquette(0.5, v.t, 'nominal tariff', { dy: -6 }); R.etiquette(v.n, s(v.n, t), pct(s(v.n, t)), { dy: -7, anchor: 'middle', gras: true, col: C.s1 });
      cad.cotes('<span><em>Final extra cost</em> <b>' + pct(s(v.n, t)) + '</b></span><span><em>Ratio to the nominal tariff</em> <b>' + (v.t ? '× ' + fr(s(v.n, t) / v.t, 1) : 'not applicable') + '</b></span><span><em>With a tariff cut by half</em> <b>' + pct(s(v.n, t / 2)) + '</b></span><span class="gc-regime">Each border taxes the total value of the product, including what has already been taxed. A modest tariff therefore becomes heavy for a good made in several countries. The reverse is also true: the fall in tariffs after 1990 strongly encouraged the dispersion of production, and their increase encourages firms to shorten chains. Each stage adds equal value.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le modèle de Melitz (6.1.3.2) ---------- */
  G.melitz = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Transport cost $τ$', min: 1, max: 2, step: 0.05, val: 1.2, f: function (x) { return fr(x, 2); } }, { k: 'x', lab: 'Fixed cost of exporting, relative to the domestic fixed cost', min: 0.5, max: 5, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }, { k: 'w', lab: 'Competition in the domestic market', min: 0.6, max: 1.8, step: 0.05, val: 1, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var s = 4, f = 10, B0 = 10 / v.w, d = function (z) { return B0 * z - f; }, e = function (z) { return B0 * Math.pow(v.t, 1 - s) * z - v.x * f; }, zd = f / B0, ze = v.x * f / (B0 * Math.pow(v.t, 1 - s)), X1 = Math.max(8, Math.min(20, ze * 1.5)), k = 4.25 / (s - 1), G_ = function (z) { return Math.pow(zd / z, k); };
      var tot = function (z) { return Math.max(d(z), 0) + Math.max(e(z), 0); }, R = Repere(cad.hote, { x0: 0, x1: X1, y0: -Math.max(22, v.x * f * 1.1), y1: tot(X1) * 1.05, H: p.H || 400, xt: false, lx: 'firm’s productivity', ly: 'profit', yt: [0], aria: 'Domestic and export profits according to productivity' });
      R.aire(function () { return tot(X1) * 1.05; }, function () { return -60; }, 0, zd, C.s1, 0.09); R.aire(function () { return tot(X1) * 1.05; }, function () { return -60; }, Math.min(X1, ze), X1, VERT3, 0.1);
      R.courbe(d, 0, X1, { stroke: C.s2, 'stroke-width': 2.4 }, 2); R.courbe(e, 0, X1, { stroke: C.s3, 'stroke-width': 2.4 }, 2); R.courbe(tot, zd, X1, { stroke: C.encre, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, 300); R.point(zd, 0, C.s2, 6); if (ze < X1) R.point(ze, 0, C.s3, 6);
      R.etiquette(zd, 0, 'survival', { dy: 20, anchor: 'middle', gras: true, col: C.s2 }); if (ze < X1) R.etiquette(ze, 0, 'export', { dy: 20, anchor: 'middle', gras: true, col: C.s3 });
      cad.legende([{ nom: 'domestic profit', col: C.s2 }, { nom: 'export profit', col: C.s3 }, { nom: 'total profit', col: C.encre, tirets: true }]);
      var rap = Math.pow(ze / zd, 1 / (s - 1));
      cad.cotes('<span><em>Export threshold relative to the survival threshold</em> <b>' + fr(rap, 2) + '</b></span><span><em>Share of active firms that export</em> <b>' + (ze > zd ? pct(100 * G_(ze), 0) : '100%') + '</b></span><span class="gc-regime">' + (ze <= zd ? 'Exporting costs so little that all active firms do it: the model no longer distinguishes two groups.' : 'The least productive firms disappear, average firms sell only in their own country, and only the best export.') + ' When trade opens up, exporters hire and drive wages up, and foreign competitors arrive: move the competition slider to see the survival threshold rise. Average productivity increases without any firm improving, through selection alone. Demand elasticity of 4; illustrative Pareto distribution.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- l'équation de gravité (6.1.3.3) ---------- */
  G.gravite = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'e', lab: 'Elasticity of trade with respect to distance', min: 0, max: 2, step: 0.1, val: 1, f: function (x) { return '−' + fr(x, 1); } }, { k: 'd', lab: 'Distance to the partner', min: 300, max: 15000, step: 100, val: 6000, f: function (x) { return fr(x, 0) + '\u00a0km'; } }, { k: 'y', lab: 'Partner’s GDP, in % of world GDP', min: 0.5, max: 26, step: 0.5, val: 5, f: pct }, { k: 'f', lab: 'Cost of the border, as a tariff equivalent', min: 0, max: 60, step: 5, val: 20, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var th = 5, b = Math.pow(1 + v.f / 100, -th), T = function (d) { return 100 * v.y / 5 * Math.pow(d / 1000, -v.e) * b; }, T0 = function (d) { return 100 * v.y / 5 * Math.pow(d / 1000, -v.e); }, hi = Math.max(T0(600), T(v.d)) * 1.05, R = Repere(cad.hote, { x0: 0, x1: 15000, y0: 0, y1: hi, H: p.H || 380, g: 54, lx: 'distance between the two countries, in kilometres', ly: 'bilateral trade, index', aria: 'Bilateral trade according to distance' });
      R.courbe(T0, 300, 15000, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 400); R.courbe(T, 300, 15000, { stroke: C.s2, 'stroke-width': 2.8 }, 400); R.guide(v.d, T(v.d), '', null); R.point(v.d, T(v.d), C.s1, 6.5);
      cad.legende([{ nom: 'predicted trade', col: C.s2 }, { nom: 'without border costs', col: C.gris, tirets: true }]);
      cad.cotes('<span><em>Predicted trade</em> <b>' + fr(T(v.d), 1) + '</b></span><span><em>If distance doubles</em> <b>' + signe(100 * (Math.pow(2, -v.e) - 1), 0) + '%</b></span><span><em>If the partner doubles in size</em> <b>+100%</b></span><span><em>Border effect</em> <b>' + signe(100 * (b - 1), 0) + '%</b></span><span class="gc-regime">Trade is proportional to the size of the two economies and falls with distance, with an elasticity close to one in most studies. Distance does not measure transport alone: it also sums up differences in language, law and trust. The equation gives the trade expected between two countries, and therefore makes it possible to assess an agreement or an exit from the Union through the gap observed. Elasticity of trade with respect to costs of 5.</span>');
      R.survol([{ nom: 'predicted', f: T, col: C.s2, fv: function (y) { return fr(y, 1); } }, { nom: 'without a border', f: T0, col: C.gris, fv: function (y) { return fr(y, 1); } }], { fx: function (x) { return fr(x, 0) + ' km'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- droit de douane optimal d'un grand pays (6.2.1.1) ---------- */
  G.douaneOptimale = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'e', lab: 'Elasticity of foreign supply $ε^{*}$', min: 0.5, max: 20, step: 0.5, val: 4, f: function (x) { return fr(x, 1); } }, { k: 'm', lab: 'Elasticity of import demand', min: 0.5, max: 6, step: 0.5, val: 2, f: function (x) { return fr(x, 1); } }, { k: 't', lab: 'Tariff applied $τ$', min: 0, max: 100, step: 1, val: 10, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      // demande M = p^-m, offre X = p*^e ; équilibre p* = (1+t)^(-m/(m+e))
      var ps = function (t) { return Math.pow(1 + t, -v.m / (v.m + v.e)); }, Q = function (t) { return Math.pow(ps(t), v.e); }, W = function (t) { var a = ps(t), pd = a * (1 + t), cs = Math.abs(v.m - 1) < 0.01 ? -Math.log(pd) : (1 - Math.pow(pd, 1 - v.m)) / (1 - v.m); return 100 * (cs + t * a * Q(t)); }, X = function (t) { return 100 * (Math.pow(ps(t), v.e + 1) - 1) / (v.e + 1); };
      var t = v.t / 100, to = 1 / v.e, wm = W(Math.min(1, to)), lo = Math.min(X(1), W(1)) * 1.05, R = Repere(cad.hote, { x0: 0, x1: 100, y0: lo, y1: Math.max(4, wm * 1.6), H: p.H || 390, lx: 'tariff, in %', ly: 'change in welfare, in % of initial imports', aria: 'National, foreign and world welfare according to the tariff' });
      R.courbe(function (x) { return W(x / 100); }, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }); R.courbe(function (x) { return X(x / 100); }, 0, 100, { stroke: C.s1, 'stroke-width': 2.2 }); R.courbe(function (x) { return W(x / 100) + X(x / 100); }, 0, 100, { stroke: C.encre, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      if (to <= 1) { R.point(100 * to, wm, C.encre, 5.5); R.etiquette(100 * to, wm, 'optimum ' + pct(100 * to, 0), { dy: -11, anchor: 'middle', gras: true }); } R.point(v.t, W(t), C.s2, 6.5); R.point(v.t, X(t), C.s1, 6);
      cad.legende([{ nom: 'taxing country', col: C.s2 }, { nom: 'exporting countries', col: C.s1 }, { nom: 'world', col: C.encre, tirets: true }]);
      cad.cotes('<span><em>Optimal tariff</em> <b>' + pct(100 * to, 0) + '</b></span><span><em>National gain</em> <b>' + signe(W(t), 1) + '%</b></span><span><em>Exporters’ loss</em> <b>' + signe(X(t), 1) + '%</b></span><span><em>Share of the tariff paid abroad</em> <b>' + (t ? pct(100 * (1 - ps(t)) / (ps(t) * t), 0) : 'not applicable') + '</b></span><span class="gc-regime">By buying less, a large country brings the world price down: part of the tariff is paid by foreign exporters. This gain disappears if the tariff is too high, and it is always smaller than the loss of other countries. If they retaliate, everyone loses. The more elastic foreign supply is, the lower the optimal tariff; it is zero for a small country.</span>');
      R.survol([{ nom: 'taxing country', f: function (x) { return W(x / 100); }, col: C.s2, fv: function (y) { return signe(y, 1); } }, { nom: 'exporters', f: function (x) { return X(x / 100); }, col: C.s1, fv: function (y) { return signe(y, 1); } }], { fx: function (x) { return 'tariff ' + pct(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- union douanière : création et détournement (6.2.3.1) ---------- */
  G.union = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Initial tariff $t$', min: 5, max: 45, step: 1, val: 25, f: euro }, { k: 'p', lab: 'Partner’s price $P_{P}$', min: 30, max: 75, step: 1, val: 42, f: euro }, { k: 's', lab: 'Price sensitivity of imports', min: 0.3, max: 2, step: 0.1, val: 1, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var W = 30, P0 = W + v.t, Pp = Math.max(W, v.p), M = function (x) { return Math.max(0, v.s * (90 - x)); }, m0 = M(P0), ok = Pp < P0, m1 = ok ? M(Pp) : m0, cr = ok ? (P0 - Pp) * (m1 - m0) / 2 : 0, de = ok ? (Pp - W) * m0 : 0, X1 = Math.max(60, Math.ceil(v.s * 65 / 10) * 10);
      var R = Repere(cad.hote, { x0: 0, x1: X1, y0: 20, y1: 95, H: p.H || 410, lx: 'imports', ly: 'price, in euros', aria: 'Effects of a customs union on imports' });
      if (ok) { R.aire(function (q) { return 90 - q / v.s; }, function () { return Pp; }, m0, m1, VERT3, 0.4); R.aire(function () { return Pp; }, function () { return W; }, 0, m0, C.s1, 0.3); }
      R.courbe(function (q) { return 90 - q / v.s; }, 0, X1, { stroke: C.encre, 'stroke-width': 2.4 }, 2); [[W, 'rest of the world ' + eurAvant(fr(W, 0)) + '', C.gris], [P0, 'rest of the world, tariff included ' + eurAvant(fr(P0, 0)) + '', C.s3], [Pp, 'partner ' + eurAvant(fr(Pp, 0)) + '', C.s2]].forEach(function (l) { R.segment(0, l[0], X1, l[0], { stroke: l[2], 'stroke-width': 1.8, 'stroke-dasharray': l[2] === C.s2 ? 'none' : '6 4' }); R.etiquette(X1, l[0], l[1], { dy: -6, anchor: 'end', taille: 12, col: l[2] }); });
      R.point(m0, P0, C.s3, 6); if (ok) R.point(m1, Pp, C.s2, 6.5);
      cad.legende([{ nom: 'trade creation', col: VERT3 }, { nom: 'trade diversion', col: C.s1 }]);
      cad.cotes('<span><em>Imports</em> <b>' + fr(m0, 0) + '</b> before, <b>' + fr(m1, 0) + '</b> after</span><span><em>Creation</em> <b>+' + fr(cr, 0) + '</b></span><span><em>Diversion</em> <b>−' + fr(de, 0) + '</b></span><span><em>Welfare</em> <b>' + signe(cr - de, 0) + '</b></span><span class="gc-regime">' + (!ok ? 'The partner remains more expensive than the rest of the world, even when the latter is taxed: the union changes nothing.' : (cr > de ? 'The union improves welfare: the additional purchases are worth more than the extra cost of the previous imports.' : 'The union reduces welfare: the country now buys at a higher price from its partner what it used to obtain cheaply elsewhere, and the state loses the tariff revenue.')) + ' A union is all the more favourable when initial tariffs were high, the partner is efficient and demand reacts to prices. Lowering tariffs towards the rest of the world reduces diversion.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- dynamique de la position extérieure (6.3.1.1) ---------- */
  G.positionExterieure = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Initial external position, in % of GDP', min: -150, max: 100, step: 5, val: -50, f: function (x) { return signe(x, 0) + '%'; } }, { k: 'r', lab: 'Return $r$', min: 0, max: 8, step: 0.25, val: 3, f: function (x) { return pct(x, 2); } }, { k: 'g', lab: 'Nominal GDP growth $g$', min: 0, max: 8, step: 0.25, val: 4, f: function (x) { return pct(x, 2); } }, { k: 'z', lab: 'Balance excluding income $z$, in % of GDP', min: -6, max: 6, step: 0.25, val: -1.5, f: function (x) { return signe(x, 2) + '%'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var k = (1 + v.r / 100) / (1 + v.g / 100), b = v.b, P = [[0, b]], t; for (t = 1; t <= 40; t++) { b = k * b + v.z; P.push([t, b]); }
      var lim = Math.abs(1 - k) > 1e-6 ? v.z / (1 - k) : null, zs = -(k - 1) * v.b, vals = P.map(function (q) { return q[1]; }), lo = Math.max(-400, Math.min(-20, Math.min.apply(null, vals) * 1.1)), hi = Math.min(400, Math.max(20, Math.max.apply(null, vals) * 1.1)), R = Repere(cad.hote, { x0: 0, x1: 40, y0: lo, y1: hi, H: p.H || 380, g: 54, lx: 'years', ly: 'net external position, in % of GDP', aria: 'Path of the net external position' });
      if (lim !== null && k < 1 && lim > lo && lim < hi) { R.segment(0, lim, 40, lim, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }); R.etiquette(39.5, lim, 'long-run level ' + signe(lim, 0) + '%', { dy: -6, anchor: 'end', col: C.gris }); }
      R.chemin(P, { stroke: C.s1, 'stroke-width': 2.8 }); R.point(0, v.b, C.s1, 6);
      cad.cotes('<span><em>Balance that stabilises the position</em> <b>' + signe(zs, 2) + '%</b> of GDP</span><span><em>Initial current account balance</em> <b>' + signe(v.z + v.r / 100 * v.b / (1 + v.g / 100), 1) + '%</b></span><span><em>Position in twenty years</em> <b>' + signe(P[20][1], 0) + '%</b></span><span class="gc-regime">' + (k < 1 ? 'Growth exceeds the return: the position stabilises by itself, even with a permanent deficit. But the level reached may be too high for creditors.' : (Math.abs(v.z - zs) < 0.1 ? 'The balance exactly offsets interest net of growth: the position is stable.' : 'The return exceeds growth: the position moves away from equilibrium faster and faster, in one direction or the other. Only a sufficient balance stops it.')) + ' Valuation effects are ignored.</span>');
      R.survol([{ nom: 'position', f: function (x) { return P[Math.max(0, Math.min(40, Math.round(x)))][1]; }, col: C.s1, fv: function (y) { return signe(y, 0) + '%'; } }], { fx: function (x) { return 'year ' + Math.round(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- effet Balassa-Samuelson (6.3.1.2) ---------- */
  G.balassa = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'a', lab: 'Productivity growth, tradable goods', min: 0, max: 10, step: 0.5, val: 5, f: pct }, { k: 'n', lab: 'Productivity growth, services', min: 0, max: 5, step: 0.5, val: 1, f: pct }, { k: 'q', lab: 'Weight of services in prices $θ$', min: 0.2, max: 0.8, step: 0.05, val: 0.6, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var et = 1, gw = v.a, ps = gw - v.n, inf = v.q * ps, par = v.q * et, reel = function (t) { return 100 * Math.exp((inf - par) * t / 100); }, w = function (t) { return 100 * Math.exp(gw * t / 100); }, s = function (t) { return 100 * Math.exp(ps * t / 100); }, hi = Math.max(w(20), 130) * 1.05, lo = Math.min(60, reel(20) * 0.9, s(20) * 0.9), R = Repere(cad.hote, { x0: 0, x1: 20, y0: lo, y1: hi, H: p.H || 380, g: 54, lx: 'years', ly: 'index, year 0 = 100', aria: 'Wages, service prices and real exchange rate according to productivity gains' });
      R.segment(0, 100, 20, 100, { stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }); R.courbe(w, 0, 20, { stroke: C.s3, 'stroke-width': 2 }); R.courbe(s, 0, 20, { stroke: C.s2, 'stroke-width': 2.2 }); R.courbe(reel, 0, 20, { stroke: C.s1, 'stroke-width': 2.8 });
      cad.legende([{ nom: 'wages', col: C.s3 }, { nom: 'service prices', col: C.s2 }, { nom: 'general price level relative to the partner', col: C.s1 }]);
      cad.cotes('<span><em>Annual wage growth</em> <b>' + pct(gw) + '</b></span><span><em>Increase in service prices</em> <b>' + signe(ps, 1) + '%</b></span><span><em>Real appreciation</em> <b>' + signe(inf - par, 1) + '%</b> per year</span><span class="gc-regime">' + (inf - par > 0.05 ? 'Industry progresses fast and raises wages. Services must follow in order to keep their employees, without gaining as much in productivity: their prices rise. The general price level gradually catches up with that of the partner, without any loss of competitiveness, since the price of traded goods has not changed.' : 'Productivity gains in tradable goods do not exceed those of services by enough: the country experiences no real appreciation.') + ' This is why a haircut costs less in a poor country, and why a country that is catching up often has higher inflation. Partner: productivity gap of one point per year.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- condition de Marshall-Lerner (6.3.1.3) ---------- */
  G.marshall = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'x', lab: 'Elasticity of exports $ε_{X}$', min: 0, max: 2, step: 0.05, val: 0.8, f: function (x) { return fr(x, 2); } }, { k: 'm', lab: 'Elasticity of imports $ε_{M}$', min: 0, max: 2, step: 0.05, val: 0.6, f: function (x) { return fr(x, 2); } }, { k: 'c', lab: 'Initial coverage ratio $TC$', min: 60, max: 130, step: 5, val: 100, f: function (x) { return pct(x, 0); } }, { k: 'd', lab: 'Depreciation of the currency', min: 0, max: 30, step: 1, val: 10, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var X = v.c, f = function (d) { var q = 1 + d / 100; return X * Math.pow(q, v.x) - 100 * Math.pow(q, 1 - v.m); }, prix = function (d) { return X - 100 * (1 + d / 100); }, s = v.c / 100 * v.x + v.m, all = [f(0), f(30), prix(30)], lo = Math.min.apply(null, all) - 5, hi = Math.max.apply(null, all.concat([5])) + 5, R = Repere(cad.hote, { x0: 0, x1: 30, y0: lo, y1: hi, H: p.H || 390, lx: 'depreciation, in %', ly: 'trade balance, in % of initial imports', aria: 'Trade balance according to the depreciation' });
      R.aire(f, prix, 0, 30, VERT3, 0.12); R.courbe(prix, 0, 30, { stroke: C.s1, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, 2); R.courbe(f, 0, 30, { stroke: C.s2, 'stroke-width': 2.8 }); R.point(v.d, f(v.d), C.s2, 6.5); R.point(0, f(0), C.encre, 5);
      cad.legende([{ nom: 'balance after volumes adjust', col: C.s2 }, { nom: 'price effect alone', col: C.s1, tirets: true }, { nom: 'volume effect', col: VERT3 }]);
      cad.cotes('<span><em>Sum to be compared with 1</em> <b>' + fr(s, 2) + '</b></span><span><em>Balance</em> <b>' + signe(f(0), 1) + '</b> before, <b>' + signe(f(v.d), 1) + '</b> after</span><span><em>Price effect</em> <b>' + signe(prix(v.d) - f(0), 1) + '</b></span><span><em>Volume effect</em> <b>' + signe(f(v.d) - prix(v.d), 1) + '</b></span><span class="gc-regime">' + (s > 1.01 ? 'The condition is met: volumes react enough to offset the higher cost of imports, and the depreciation improves the balance.' : (s < 0.99 ? 'The condition is not met: imports cost more and their quantity falls too little. The depreciation widens the deficit.' : 'The two effects offset each other almost exactly.')) + ' In the first months, contracts are already signed and volumes move little: the balance first follows the straight line of the price effect, then recovers. This is the origin of the J curve.</span>');
      R.survol([{ nom: 'balance', f: f, col: C.s2, fv: function (y) { return signe(y, 1); } }, { nom: 'price effect alone', f: prix, col: C.s1, fv: function (y) { return signe(y, 1); } }], { fx: function (x) { return 'depreciation of ' + pct(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le triangle d'incompatibilité (6.3.3.2) ---------- */
  G.trilemme = function (zone, p) {
    var cad = Cadre(zone), mode = 'mon';
    var T = { mon: ['Independent monetary policy', 'a monetary union or a currency board', 'The exchange rate is fixed and capital moves freely. If the central bank lowers its rate, capital leaves at once and threatens the parity: it must follow the foreign rate. This is the choice made by the members of the euro area, or by Denmark, whose krone is pegged to the euro.'], cap: ['Free movement of capital', 'capital controls', 'The central bank keeps its rate and its parity, because capital cannot leave freely. This was the Bretton Woods rule. China retains elements of it. Controls are difficult to maintain when trade opens up, and they discourage investors.'], cha: ['Fixed exchange rate', 'a floating exchange rate', 'The interest rate meets the needs of the national economy, and the exchange rate absorbs capital movements. This is the choice made by the United States, the United Kingdom, Japan and the euro area vis-à-vis the rest of the world. The price to pay is an unstable currency.'] };
    cad.choix('Objective given up', [['mon', 'Independent monetary policy'], ['cap', 'Free movement of capital'], ['cha', 'Fixed exchange rate']], mode, function (x) { mode = x; dessiner(); });
    function dessiner() {
      cad.vider();
      var R = Repere(cad.hote, { x0: 0, x1: 10, y0: 0, y1: 9, H: p.H || 390, xt: false, yt: false, g: 6, d: 6, aria: 'Policy trilemma' }), S = { mon: [5, 7], cap: [1.6, 1.3], cha: [8.4, 1.3] }, cote = { mon: ['cap', 'cha'], cap: ['mon', 'cha'], cha: ['mon', 'cap'] }[mode], nom = { mon: ['Independent', 'monetary policy'], cap: ['Free movement', 'of capital'], cha: ['Fixed exchange', 'rate'] };
      Array.prototype.slice.call(R.svg.querySelectorAll('g')).forEach(function (g, i) { if (i === 0) g.style.display = 'none'; });
      [['mon', 'cap'], ['cap', 'cha'], ['mon', 'cha']].forEach(function (c) { var on = c.every(function (k) { return k !== mode; }); R.segment(S[c[0]][0], S[c[0]][1], S[c[1]][0], S[c[1]][1], { stroke: on ? C.s2 : C.pale, 'stroke-width': on ? 7 : 2 }); });
      Object.keys(S).forEach(function (k) { var on = k !== mode, x = S[k][0], y = S[k][1]; R.point(x, y, on ? C.s2 : C.s1, 9, !on); R.etiquette(x, y, nom[k][0], { dy: k === 'mon' ? -32 : 26, anchor: 'middle', gras: true, col: on ? C.encre : C.s1 }); R.etiquette(x, y, nom[k][1], { dy: k === 'mon' ? -16 : 42, anchor: 'middle', gras: true, col: on ? C.encre : C.s1 }); });
      var mx = (S[cote[0]][0] + S[cote[1]][0]) / 2, my = (S[cote[0]][1] + S[cote[1]][1]) / 2; R.etiquette(mx, my, T[mode][1], { anchor: 'middle', dy: mode === 'mon' ? -12 : 4, gras: true, col: C.s2, taille: 13.5 });
      cad.cotes('<span><em>Objective given up</em> <b>' + T[mode][0].toLowerCase() + '</b></span><span class="gc-regime">' + T[mode][2] + '</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- date d'une attaque spéculative (6.4.1.1) ---------- */
  G.speculation = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'R', lab: 'Initial reserves $R_{0}$', min: 10, max: 100, step: 2, val: 60, f: function (x) { return uni(x, 0, 'billion', 'dollars'); } }, { k: 'm', lab: 'Credit creation per year $μ$', min: 2, max: 20, step: 1, val: 8, f: function (x) { return uni(x, 0, 'billion', 'dollars'); } }, { k: 'a', lab: 'Sensitivity of money demand to devaluation', min: 0, max: 5, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var fin = v.R / v.m, T = Math.max(0, fin - v.a), rest = Math.min(v.R, v.a * v.m), X1 = Math.max(6, Math.ceil(fin + 1)), R = Repere(cad.hote, { x0: 0, x1: X1, y0: 0, y1: v.R * 1.15, H: p.H || 380, g: 52, lx: 'years', ly: 'foreign exchange reserves, in billions of dollars', aria: 'Foreign exchange reserves and date of the speculative attack' });
      R.segment(T, rest, fin, 0, { stroke: C.gris, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.chemin([[0, v.R], [T, rest]], { stroke: C.s2, 'stroke-width': 2.8 }); R.segment(T, rest, T, 0, { stroke: C.s1, 'stroke-width': 3.4 }); R.point(T, rest, C.s1, 6.5); R.point(fin, 0, C.gris, 5);
      R.etiquette(T, rest, 'attack, year ' + fr(T, 1), { dx: 10, dy: -8, gras: true, col: C.s1 }); R.etiquette(fin, 0, 'natural exhaustion', { dx: 0, dy: -10, anchor: 'middle', col: C.gris });
      cad.legende([{ nom: 'reserves', col: C.s2 }, { nom: 'lost in one day', col: C.s1 }, { nom: 'without an attack', col: C.gris, tirets: true }]);
      cad.cotes('<span><em>Attack</em> after <b>' + fr(T, 1) + ' years</b>, instead of ' + fr(fin, 1) + '</span><span><em>Reserves lost all at once</em> <b>' + uni(rest, 0, 'billion', 'dollars') + '</b></span><span class="gc-regime">' + (T <= 0 ? 'Monetary policy is so expansionary that the parity is attacked from the very first day.' : 'The state finances its deficit by creating money, and reserves fall steadily. Everyone knows that the parity will collapse. No one wants to be the last to sell: everyone sells as soon as the floating currency would be worth as much as the parity, well before reserves are exhausted.') + ' The attack is not a panic, but the consequence of a policy incompatible with the fixed exchange rate. Additional reserves only delay it.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- crises autoréalisatrices (6.4.1.1) ---------- */
  G.autorealisation = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Fragility of the economy $s$', min: 0, max: 100, step: 1, val: 50, f: function (x) { return fr(x, 0); } }, { k: 'C', lab: 'Cost of abandonment $C$', min: 20, max: 95, step: 1, val: 70, f: function (x) { return fr(x, 0); } }, { k: 'k', lab: 'Rise in the cost if markets expect a devaluation $k d$', min: 0, max: 60, step: 1, val: 35, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var a = Math.max(0, v.C - v.k), b = v.C, R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 160, H: p.H || 380, lx: 'fragility of the economy $s$', ly: 'cost of defending the parity', aria: 'Cost of defence according to the fragility of the economy and expectations' });
      R.aire(function () { return 160; }, function () { return 0; }, 0, a, VERT3, 0.12); R.aire(function () { return 160; }, function () { return 0; }, a, b, C.s3, 0.18); R.aire(function () { return 160; }, function () { return 0; }, b, 100, C.s1, 0.12);
      R.courbe(function (s) { return s; }, 0, 100, { stroke: C.s2, 'stroke-width': 2.6 }, 2); R.courbe(function (s) { return s + v.k; }, 0, 100, { stroke: C.s1, 'stroke-width': 2.6 }, 2); R.segment(0, v.C, 100, v.C, { stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }); R.point(v.s, v.s, C.s2, 6); R.point(v.s, v.s + v.k, C.s1, 6);
      [[a / 2, 'safe parity'], [(a + b) / 2, 'zone of possible crisis'], [(b + 100) / 2, 'abandonment']].forEach(function (q, i) { if ([a, b - a, 100 - b][i] > 14) R.etiquette(q[0], 156, q[1], { dy: 12, anchor: 'middle', gras: true, taille: 12.5, fond: false }); });
      cad.legende([{ nom: 'cost if markets are confident', col: C.s2 }, { nom: 'cost if they expect a devaluation', col: C.s1 }, { nom: 'cost of abandonment', col: C.encre, tirets: true }]);
      cad.cotes('<span><em>Cost of defence</em> <b>' + fr(v.s, 0) + '</b> with confidence, <b>' + fr(v.s + v.k, 0) + '</b> without it</span><span><em>Outcome</em> <b>' + (v.s <= a ? 'the parity holds' : (v.s > b ? 'the parity is abandoned' : 'it depends on expectations')) + '</b></span><span class="gc-regime">' + (v.s <= a ? 'Defending the parity costs less than abandoning it, even in the midst of panic: speculators have nothing to gain.' : (v.s > b ? 'Defence would cost more than abandonment, even without speculation: devaluation is inevitable.' : 'Both outcomes are possible with the same economy. If markets believe in the devaluation, they drive interest rates up and make defence too costly: their forecast fulfils itself.')) + ' A credible promise of intervention shrinks the crisis zone, since it limits the rise in rates.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- Harris et Todaro (6.4.2.1) ---------- */
  G.harrisTodaro = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'w', lab: 'Urban wage, relative to rural income', min: 1, max: 4, step: 0.1, val: 2, f: function (x) { return '× ' + fr(x, 1); } }, { k: 'L', lab: 'Modern urban jobs', min: 5, max: 30, step: 1, val: 15, f: function (x) { return pct(x, 0) + ' of the labour force'; } }, { k: 'd', lab: 'Urban jobs created', min: 0, max: 10, step: 1, val: 5, f: function (x) { return pct(x, 0) + ' of the labour force'; } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      function eq(L) { var U = Math.min(100 - L, L * (v.w - 1)); return [L, U, 100 - L - U]; }
      var E = [eq(v.L), eq(Math.min(100, v.L + v.d))], R = Repere(cad.hote, { x0: 0, x1: 2, y0: 0, y1: 100, H: p.H || 380, xt: false, ly: 'labour force, in %', aria: 'Distribution of the labour force before and after the creation of urban jobs' }), col = [C.s2, C.s1, VERT3], N = ['modern urban employment', 'urban unemployment', 'countryside'];
      E.forEach(function (e, i) { var y = 0; e.forEach(function (x, j) { if (x > 0.05) { el('rect', { x: R.X(i + 0.25), y: R.Y(y + x), width: R.X(0.5) - R.X(0), height: Math.max(0.5, R.Y(y) - R.Y(y + x) - 2), fill: col[j], 'fill-opacity': 0.82 }, R.svg); if (x > 5) el('text', { x: R.X(i + 0.5), y: (R.Y(y) + R.Y(y + x)) / 2 + 4, 'text-anchor': 'middle', 'font-size': 13.5, 'font-weight': 600, fill: '#FFFFFF' }, R.svg).textContent = fr(x, 0) + '%'; } y += x; }); R.etiquette(i + 0.5, 0, i ? 'after' : 'before', { dy: 19, anchor: 'middle', gras: true, fond: false }); });
      cad.legende(N.map(function (n, j) { return { nom: n, col: col[j] }; }));
      var dm = E[0][2] - E[1][2], du = E[1][1] - E[0][1], tx = function (e) { return 100 * e[1] / (e[0] + e[1]); };
      cad.cotes('<span><em>Urban unemployment rate</em> <b>' + pct(tx(E[0]), 0) + '</b></span><span><em>Migrants attracted</em> <b>' + fr(dm, 1) + '%</b> of the labour force for ' + v.d + '% in jobs created</span><span><em>Additional unemployed</em> <b>' + signe(du, 1) + '%</b></span><span class="gc-regime">' + (v.w <= 1.05 ? 'The two incomes are equal: no one has an interest in waiting for a job in town.' : 'Rural workers migrate as long as the urban wage, multiplied by the probability of obtaining it, exceeds their income. Creating jobs in town therefore attracts more migrants than there are positions, and urban unemployment increases. Raising rural income, or narrowing the wage gap, acts instead at the source.') + ' Urban jobs allocated at random among town dwellers.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- la grande poussée (6.4.2.2) ---------- */
  G.poussee = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'F', lab: 'Fixed cost of modernisation $F$', min: 10, max: 100, step: 1, val: 50, f: function (x) { return fr(x, 0); } }, { k: 'e', lab: 'Spillover effect between sectors', min: 0, max: 100, step: 1, val: 60, f: function (x) { return fr(x, 0); } }, { k: 'n', lab: 'Initial share of modernised sectors', min: 0, max: 100, step: 1, val: 20, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var g = function (n) { return 20 + v.e * n / 100; }, s = v.e > 0 ? 100 * (v.F - 20) / v.e : (v.F > 20 ? 999 : -1), R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 125, H: p.H || 380, lx: 'share of modernised sectors, in %', ly: 'gain and cost of modernising a sector', aria: 'Gain from modernisation according to the share of sectors already modernised' }), up = v.n >= s;
      R.aire(function (x) { return Math.max(g(x), v.F); }, function () { return v.F; }, 0, 100, VERT3, 0.2); R.aire(function () { return v.F; }, function (x) { return Math.min(g(x), v.F); }, 0, 100, C.s1, 0.12); R.courbe(g, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 2); R.segment(0, v.F, 100, v.F, { stroke: C.encre, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      if (s > 0 && s < 100) { R.point(s, v.F, C.s3, 6.5); R.etiquette(s, v.F, 'threshold ' + pct(s, 0), { dy: -12, anchor: 'middle', gras: true, col: C.s3 }); } R.point(v.n, g(v.n), C.s1, 6.5); var fx = up ? 100 : 0; R.segment(v.n, 4, fx, 4, { stroke: C.s1, 'stroke-width': 3 }); R.point(fx, 4, C.s1, 6);
      cad.legende([{ nom: 'gain from modernisation', col: C.s2 }, { nom: 'fixed cost', col: C.encre, tirets: true }, { nom: 'evolution', col: C.s1 }]);
      cad.cotes('<span><em>Final situation</em> <b>' + (up ? 'industrialised economy' : 'no modern sector') + '</b></span><span><em>Share to be reached</em> <b>' + (s <= 0 ? '0%' : (s >= 100 ? 'out of reach' : pct(s, 0))) + '</b></span><span class="gc-regime">' + (s >= 100 ? 'Even if all sectors modernised, the gain would not cover the cost: no coordination would be enough.' : (s <= 0 ? 'Modernisation is profitable even for an isolated firm: the market gets there on its own.' : 'Two equilibria exist. Each factory creates income that is spent in the other sectors, but no entrepreneur takes this into account. Below the threshold, everyone waits for the others to start.')) + ' Coordinated, time-limited aid can push the economy over the threshold; if it is scattered or too small, it is lost.</span>');
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- dette extérieure en devises (6.4.3.1) ---------- */
  G.detteDevises = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'd', lab: 'Initial external debt, in % of GDP', min: 10, max: 120, step: 5, val: 50, f: function (x) { return pct(x, 0); } }, { k: 'i', lab: 'Interest rate in foreign currency $i^{*}$', min: 0, max: 15, step: 0.5, val: 6, f: pct }, { k: 'g', lab: 'Nominal GDP growth $γ$', min: 0, max: 20, step: 0.5, val: 8, f: pct }, { k: 'e', lab: 'Annual depreciation $ε$', min: -5, max: 20, step: 0.5, val: 3, f: function (x) { return signe(x, 1) + '%'; } }, { k: 'x', lab: 'External surplus excluding interest, in % of GDP', min: -5, max: 8, step: 0.5, val: 0.5, f: function (x) { return signe(x, 1) + '%'; } }, { k: 'c', lab: 'Sudden devaluation in the fifth year', min: 0, max: 60, step: 5, val: 30, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      function tr(c) { var P = [[0, v.d]], d = v.d, t; for (t = 1; t <= 20; t++) { var e = t === 5 ? Math.max(v.e, c) : v.e; d = (1 + v.i / 100) * (1 + e / 100) / (1 + v.g / 100) * d - v.x; P.push([t, Math.max(0, d)]); } return P; }
      var A = tr(0), B_ = tr(v.c), hi = Math.min(400, Math.max.apply(null, A.concat(B_).map(function (q) { return q[1]; })) * 1.1), k = (1 + v.i / 100) * (1 + v.e / 100) / (1 + v.g / 100), xs = (k - 1) * v.d, R = Repere(cad.hote, { x0: 0, x1: 20, y0: 0, y1: hi, H: p.H || 390, g: 52, lx: 'years', ly: 'external debt, in % of GDP', aria: 'Path of external debt in foreign currency' });
      R.chemin(A, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '6 4' }); R.chemin(B_, { stroke: C.s1, 'stroke-width': 2.8 }); R.point(0, v.d, C.encre, 5.5);
      cad.legende([{ nom: 'with the devaluation', col: C.s1 }, { nom: 'without devaluation', col: C.s2, tirets: true }]);
      cad.cotes('<span><em>Surplus that stabilises the debt</em> <b>' + signe(xs, 1) + '%</b> of GDP</span><span><em>Debt in the year of the shock</em> <b>' + pct(B_[5][1], 0) + '</b>, against ' + pct(A[5][1], 0) + '</span><span><em>In twenty years</em> <b>' + pct(B_[20][1], 0) + '</b></span><span class="gc-regime">' + (k > 1 ? 'The cost of the debt, depreciation included, exceeds growth: without a sufficient surplus, the ratio increases without end.' : 'Growth exceeds the cost of the debt: the ratio falls by itself, as long as nothing interrupts this situation.') + ' A devaluation makes the debt heavier overnight, without the country having borrowed one more dollar: this is the danger of borrowing in foreign currency. The country finds itself in difficulty just when its creditors withdraw.</span>');
      R.survol([{ nom: 'with devaluation', f: function (x) { return B_[Math.max(0, Math.min(20, Math.round(x)))][1]; }, col: C.s1, fv: function (y) { return pct(y, 0); } }, { nom: 'without', f: function (x) { return A[Math.max(0, Math.min(20, Math.round(x)))][1]; }, col: C.s2, fv: function (y) { return pct(y, 0); } }], { fx: function (x) { return 'year ' + Math.round(x); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- le syndrome hollandais (6.4.3.3) ---------- */
  G.hollandais = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'R', lab: 'Resource rent, in % of output excluding the rent', min: 0, max: 100, step: 1, val: 25, f: function (x) { return pct(x, 0); } }, { k: 'g', lab: 'Share of services in expenditure $γ$', min: 0.3, max: 0.8, step: 0.05, val: 0.6, f: function (x) { return fr(x, 2); } }, { k: 's', lab: 'Share of the rent invested abroad', min: 0, max: 100, step: 5, val: 0, f: function (x) { return pct(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var f = function (R_) { return Math.max(0, 100 * ((1 - v.g) - v.g * R_ / 100)); }, eff = v.R * (1 - v.s / 100), L = f(eff), R = Repere(cad.hote, { x0: 0, x1: 100, y0: 0, y1: 100, H: p.H || 380, lx: 'rent spent in the country, in % of output excluding the rent', ly: 'distribution of workers, in %', aria: 'Industrial employment and employment in services according to the rent' });
      R.aire(f, function () { return 0; }, 0, 100, C.s2, 0.28); R.aire(function () { return 100; }, f, 0, 100, C.s3, 0.18); R.courbe(f, 0, 100, { stroke: C.s2, 'stroke-width': 2.8 }, 400); R.segment(eff, 0, eff, 100, { stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }); R.point(eff, L, C.s1, 6.5); R.point(0, f(0), C.encre, 5);
      R.etiquette(3, 5, 'industry', { gras: true, col: C.s2, fond: false }); R.etiquette(97, 93, 'services and construction', { anchor: 'end', gras: true, col: C.s3, fond: false });
      cad.cotes('<span><em>Industrial employment</em> <b>' + pct(L, 0) + '</b>, against ' + pct(f(0), 0) + ' without the rent</span><span><em>Rent spent in the country</em> <b>' + pct(eff, 0) + '</b></span><span><em>Rent invested</em> <b>' + pct(v.R - eff, 0) + '</b></span><span class="gc-regime">' + (L <= 0 ? 'Industry has disappeared: all manufactured goods are imported and paid for by the rent. The day it runs out, everything will have to be rebuilt.' : (eff < 1 ? 'The rent is invested entirely abroad: the economy keeps the same structure.' : 'The rent increases spending. Industrial goods can be imported, services cannot: services hire, and industry loses its workers.')) + ' Investing the rent in a fund abroad protects industry and shares the wealth between generations.</span>');
      R.survol([{ nom: 'industrial employment', f: f, col: C.s2, fv: function (y) { return pct(y, 0); } }], { fx: function (x) { return 'rent spent ' + pct(x, 0); } });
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
      R.survol(L.map(function (s, i) { return { nom: s.nom, f: f(s), col: col[i], fv: function (y) { return y === null ? 'not available' : fr(y, 1) + (p.unite || ''); } }; }), { fx: function (x) { return String(Math.round(x)); } });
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
      { k: 'm', lab: 'Share of the population killed $m$', min: 0, max: 60, step: 1, val: 40, f: function (x) { return pct(x, 0); } },
      { k: 'a', lab: 'Labour share of output $α$', min: 0.3, max: 0.8, step: 0.05, val: 0.5, f: function (x) { return fr(x, 2); } }
    ], dessiner);
    function ecart(x) { var e = Math.round(x - 100); return (e > 0 ? '+' : (e < 0 ? '−' : '')) + Math.abs(e) + '%'; }
    function dessiner() {
      cad.vider();
      var w = function (m) { return 100 * Math.pow(1 - m / 100, v.a - 1); }, r = function (m) { return 100 * Math.pow(1 - m / 100, v.a); }, c = function (m) { return 100 * (Math.pow(1 - m / 100, v.a) - v.a * (1 - m / 100)) / (1 - v.a); };
      var R = Repere(cad.hote, { x0: 0, x1: 60, y0: 0, y1: 200, H: p.H || 390, lx: 'population killed by the epidemic, in %', ly: 'index, 100 before the epidemic', aria: 'Wage and rent by mortality' });
      R.segment(0, 100, 60, 100, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      R.courbe(w, 0, 60, { stroke: C.s1, 'stroke-width': 2.8 }); R.courbe(r, 0, 60, { stroke: C.s2, 'stroke-width': 2.4 }); R.courbe(c, 0, 60, { stroke: C.s3, 'stroke-width': 2.4, 'stroke-dasharray': '7 5' });
      R.segment(v.m, 0, v.m, 200, { stroke: C.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' });
      R.point(v.m, w(v.m), C.s1, 5.5); R.point(v.m, r(v.m), C.s2, 5.5); R.point(v.m, c(v.m), C.s3, 5.5);
      cad.legende([{ nom: 'wage on a free market', col: C.s1 }, { nom: 'rent on a free market', col: C.s2 }, { nom: 'rent if the old wage is imposed', col: C.s3, tirets: true }]);
      cad.cotes('<span><em>Wage</em> <b>' + ecart(w(v.m)) + '</b></span><span><em>Landowner’s rent</em> <b>' + ecart(r(v.m)) + '</b> on a free market, <b>' + ecart(c(v.m)) + '</b> if the old wage is imposed</span><span class="gc-regime">' + (v.m === 0 ? 'Without an epidemic, coercion brings nothing: the imposed wage is the market wage.' : 'Imposing the old wage would raise the rent by ' + pct(100 * (c(v.m) / r(v.m) - 1), 0) + ' compared with the free market. The scarcer labour is, the more tempting coercion becomes.') + '</span>');
      R.survol([{ nom: 'wage, free market', f: w, col: C.s1, fv: function (y) { return fr(y, 0); } }, { nom: 'rent, free market', f: r, col: C.s2, fv: function (y) { return fr(y, 0); } }, { nom: 'rent, imposed wage', f: c, col: C.s3, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return 'mortality ' + pct(x, 0); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- taille du marché et machinisme (1.1.3.2) : c0 = 10, c1 = 6, D = 100 ---------- */
  G.marcheUnifie = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 't', lab: 'Cost of trade between regions $t$', min: 0, max: 5, step: 0.1, val: 3, f: function (x) { return fr(x, 1); } },
      { k: 'n', lab: 'Number of regions $n$', min: 2, max: 8, step: 1, val: 4, f: function (x) { return fr(x, 0); } },
      { k: 'F', lab: 'Fixed cost of the factory $F$', min: 500, max: 2000, step: 50, val: 1000, f: function (x) { return fr(x, 0); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var g = function (t) { return 400 + (v.n - 1) * Math.max(0, 4 - t) * 100 - v.F; }, seuil = 4 - (v.F - 400) / ((v.n - 1) * 100), gt = g(v.t);
      var haut = Math.max(800, 400 * Math.ceil((g(0) * 1.1) / 400)), bas = Math.min(-800, 400 * Math.floor(g(5) * 1.1 / 400));
      var R = Repere(cad.hote, { x0: 0, x1: 5, y0: bas, y1: haut, H: p.H || 380, g: 58, lx: 'cost of trade $t$', ly: 'net gain of the factory', aria: 'Net gain of a factory by cost of trade between regions' });
      if (seuil > 0) { R.aire(g, function () { return 0; }, 0, seuil, C.s2, 0.16); R.courbe(g, 0, seuil, { stroke: C.s2, 'stroke-width': 2.8 }); }
      R.courbe(g, Math.max(0, seuil), 5, { stroke: C.s1, 'stroke-width': 2.8 }, 400);
      if (seuil > 0) { R.point(seuil, 0, C.encre, 5, true); R.etiquette(seuil, 0, '$t^{*}$ = ' + fr(seuil, 2), { dx: 8, dy: -10, gras: true }); }
      R.point(v.t, gt, gt >= 0 ? C.s2 : C.s1, 6.5);
      cad.cotes('<span><em>Net gain of the factory</em> <b>' + fr(gt, 0) + '</b></span><span><em>Market reached</em> <b>' + (v.t < 4 ? v.n + ' regions' : 'a single region') + '</b></span><span class="gc-regime">' + (gt >= 0 ? 'The factory is profitable: the fixed cost is spread over a large enough market.' : (seuil > 0 ? 'The factory loses money: craft production survives. It would become profitable if trade cost less than ' + fr(seuil, 2) + '.' : 'Even without any barrier to trade, the market is too small for this factory.')) + '</span>');
      R.survol([{ nom: 'net gain', f: g, col: C.s2, fv: function (y) { return fr(y, 0); } }], { pas: 0.1, fx: function (x) { return 'cost of trade ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- régression et variable omise (1.4.3.8) : données simulées, résidus orthogonaux aux deux variables ---------- */
  G.variableOmise = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'b', lab: 'Own effect of a year of schooling $β$', min: 0, max: 0.15, step: 0.005, val: 0.075, f: function (x) { return fr(x, 3); } },
      { k: 'g', lab: 'Effect of a graduate parent $γ$', min: 0, max: 0.6, step: 0.05, val: 0.25, f: function (x) { return fr(x, 2); } },
      { k: 'd', lab: 'Link between schooling and parental education $δ$', min: 0, max: 0.1, step: 0.01, val: 0.1, f: function (x) { return fr(x, 2); } }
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
      var R = Repere(cad.hote, { x0: 8, x1: 20, y0: 1, y1: 3.8, H: p.H || 400, xt: [8, 10, 12, 14, 16, 18, 20], lx: 'years of schooling', ly: 'logarithm of the hourly wage (simulated data)', aria: 'Wage and years of schooling by parental education, simulated data' });
      X.forEach(function (x, k) { var c = R.point(x + (Z[k] ? 0.13 : -0.13), Y[k], Z[k] ? C.s3 : C.s2, 3.6); if (c) { c.setAttribute('stroke-width', 0.8); c.setAttribute('fill-opacity', 0.72); } });
      R.segment(8.5, 2.4 + v.b * (8.5 - 14) + v.g / 2, 19.5, 2.4 + v.b * 5.5 + v.g / 2, { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' });
      R.segment(8.5, 2.4 + v.b * (8.5 - 14) - v.g / 2, 19.5, 2.4 + v.b * 5.5 - v.g / 2, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5' });
      R.segment(8.5, naif.my + naif.p * (8.5 - naif.mx), 19.5, naif.my + naif.p * (19.5 - naif.mx), { stroke: C.s1, 'stroke-width': 3 });
      cad.legende([{ nom: 'without a graduate parent', col: C.s2 }, { nom: 'with a graduate parent', col: C.s3 }, { nom: 'regression without the control', col: C.s1 }]);
      cad.cotes('<span><em>Slope without the control</em> <b>' + fr(naif.p, 3) + '</b></span><span><em>Slope for given parental education</em> <b>' + fr(v.b, 3) + '</b></span><span><em>Bias</em> <b>' + fr(v.g, 2) + ' × ' + fr(del, 3) + ' = ' + fr(naif.p - v.b, 3) + '</b></span><span class="gc-regime">' + (Math.abs(naif.p - v.b) < 0.0005 ? 'No bias: the omitted variable has no effect on the wage, or it is unrelated to schooling.' : 'The red line credits schooling with part of the effect of family background. The dashed lines compare people from the same background.') + '</span>');
      R.survol([{ nom: 'line without the control', f: function (x) { return naif.my + naif.p * (x - naif.mx); }, col: C.s1, fv: function (y) { return fr(y, 2); } }], { pas: 1, fx: function (x) { return fr(x, 0) + ' years of schooling'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- modèle de Ramsey, Cass et Koopmans (5.2.1.3) : f(k) = k^(1/3), δ = 5 %, γ = 2 %, n = 1 % ---------- */
  G.ramsey = function (zone, p) {
    var cad = Cadre(zone), al = 1 / 3, dep = 0.08;
    var v = cad.curseurs([
      { k: 'r', lab: 'Time preference $ρ$', min: 1.5, max: 8, step: 0.1, val: 2, f: function (x) { return pct(x, 1); } },
      { k: 't', lab: 'Aversion to changes in consumption $θ$', min: 1, max: 5, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } },
      { k: 'k', lab: 'Initial capital', min: 0.5, max: 14, step: 0.1, val: 1.5, f: function (x) { return fr(x, 1); } },
      { k: 'e', lab: 'Error on initial consumption', min: -20, max: 20, step: 1, val: 0, f: function (x) { return (x > 0 ? '+' : '') + pct(x, 0); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: 15, y0: 0, y1: 2.2, H: p.H || 410, lx: 'capital per unit of effective labour', ly: 'consumption per unit of effective labour', aria: 'Phase diagram of the Ramsey model' });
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
      R.etiquette(kor, 0.1, 'golden rule', { dx: 6, dy: 0, taille: 12, col: C.gris });
      cad.legende([{ nom: 'constant capital', col: C.s2 }, { nom: 'constant consumption', col: C.s3 }, { nom: 'optimal path', col: C.s1 }].concat(v.e !== 0 ? [{ nom: 'path with an error', col: C.encre, tirets: true }] : []));
      cad.cotes('<span><em>Long-run capital</em> <b>' + fr(ks, 2) + '</b>, against ' + fr(kor, 2) + ' at the golden rule</span><span><em>Long-run saving rate</em> <b>' + pct(100 * al * dep / seuil, 1) + '</b></span><span><em>Gap halved in</em> <b>' + fr(Math.log(2) / -la, 1) + ' years</b></span><span class="gc-regime">' + (v.e === 0 ? 'Initial consumption, ' + fr(c0, 2) + ', puts the economy on the path that leads to the steady state.' : (issue === 'haut' ? 'The economy consumes too much: it eventually runs out of capital, and output collapses.' : 'The economy consumes too little: it builds up capital that benefits no one, and consumption tends to zero.')) + '</span>');
      R.survol([{ nom: 'optimal path', f: selle, col: C.s1, fv: function (y) { return fr(y, 2); } }, { nom: 'constant capital', f: function (k_) { return f(k_) - dep * k_; }, col: C.s2, fv: function (y) { return fr(y, 2); } }], { pas: 0.1, fx: function (x) { return 'capital ' + fr(x, 1); } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- programmation linéaire à deux produits (1.4.2.8) ---------- */
  G.programmeLineaire = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 'px', lab: 'Profit per table', min: 10, max: 90, step: 5, val: 40, f: function (x) { return eurAvant(fr(x, 0)) + ''; } },
      { k: 'M', lab: 'Machine hours', min: 60, max: 200, step: 5, val: 100, f: function (x) { return fr(x, 0); } },
      { k: 'T', lab: 'Labour hours', min: 40, max: 120, step: 5, val: 80, f: function (x) { return fr(x, 0); } }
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
      var R = Repere(cad.hote, { x0: 0, x1: 120, y0: 0, y1: 120, H: p.H || 420, lx: 'tables $x$', ly: 'chairs $y$', aria: 'Feasible outputs and constant-profit lines' });
      R.aire(bord, function () { return 0; }, 0, xm, C.s2, 0.16);
      R.segment(0, v.M, v.M / 2, 0, { stroke: C.s2, 'stroke-width': 2.2 }); R.segment(0, v.T, v.T, 0, { stroke: VERT3, 'stroke-width': 2.2 });
      [0.5, 0.75].forEach(function (q) { R.segment(0, q * best / py, q * best / v.px, 0, { stroke: C.s1, 'stroke-width': 1.2, 'stroke-dasharray': '3 5' }); });
      R.segment(0, best / py, best / v.px, 0, { stroke: C.s1, 'stroke-width': 2.4, 'stroke-dasharray': '7 5' });
      S.forEach(function (s) { R.point(s[0], s[1], C.encre, 4, true); }); O.forEach(function (s) { R.point(s[0], s[1], C.s1, 7); });
      cad.legende([{ nom: 'machine hours', col: C.s2 }, { nom: 'labour hours', col: VERT3 }, { nom: 'constant profit', col: C.s1, tirets: true }]);
      var o = O[0];
      cad.cotes('<span><em>Production</em> <b>' + (O.length > 1 ? 'a whole side of the polygon' : fr(o[0], 0) + '\u00a0table' + (o[0] !== 1 ? 's' : '') + ' and ' + fr(o[1], 0) + '\u00a0chair' + (o[1] !== 1 ? 's' : '')) + '</b></span><span><em>Profit</em> <b>' + eurAvant(fr(best, 0)) + '</b></span><span><em>Value of one more hour</em> machine <b>' + eurAvant(fr(du[0], 1)) + '</b>, labour <b>' + eurAvant(fr(du[1], 1)) + '</b></span><span class="gc-regime">' + (O.length > 1 ? 'The profit line is parallel to a constraint: every output on that side earns the same.' : (du[0] > 0 && du[1] > 0 ? 'Both resources are used up: each has a value.' : 'Only one resource limits output: one more hour of the other would earn nothing.')) + '</span>');
      R.survol([{ nom: 'chairs at most', f: function (x) { return x <= xm ? bord(x) : null; }, col: C.s2, fv: function (y) { return fr(y, 0); } }], { pas: 1, fx: function (x) { return fr(x, 0) + ' tables'; } });
    }
    dessiner(); relancer(zone, dessiner);
  };

  /* ---------- quelle répartition choisir ? (3.2.2.2) : un revenu de 100, u_A = a√x, u_B = √(100 − x) ---------- */
  G.justice = function (zone, p) {
    var cad = Cadre(zone);
    var v = cad.curseurs([
      { k: 's', lab: 'Inequality aversion $η$', min: 0, max: 100, step: 1, val: 0, f: function (s) { return s === 100 ? 'infinite (Rawls)' : fr(s / (100 - s), 2) + (s === 0 ? ' (utilitarianism)' : ''); } },
      { k: 'a', lab: 'Ratio $a/b$: the first person derives more satisfaction from income', min: 1, max: 3, step: 0.1, val: 2, f: function (x) { return fr(x, 1); } }
    ], dessiner);
    function dessiner() {
      cad.vider();
      var q = Math.pow(v.a, 2 * (1 - 2 * v.s / 100)), x = 100 * q / (1 + q), A = v.a * Math.sqrt(x), B = Math.sqrt(100 - x), eta = v.s === 100 ? 60 : v.s / (100 - v.s), pw = 1 - Math.min(60, eta);
      var fr_ = function (u) { return u <= 10 * v.a ? Math.sqrt(Math.max(0, 100 - u * u / v.a / v.a)) : null; };
      var iso = function (u) { if (u <= 0) return null; if (Math.abs(pw) < 1e-6) return A * B / u; var k = 1 + Math.pow(A / B, pw) * (1 - Math.pow(u / A, pw)); return k > 0 ? B * Math.pow(k, 1 / pw) : null; };
      var R = Repere(cad.hote, { x0: 0, x1: 32, y0: 0, y1: 14, H: p.H || 400, lx: 'satisfaction of the first person', ly: 'satisfaction of the second', aria: 'Frontier of possible satisfaction levels and chosen distribution' });
      R.aire(function (u) { return fr_(u) || 0; }, function () { return 0; }, 0, 10 * v.a, C.s2, 0.12);
      R.courbe(fr_, 0, 10 * v.a, { stroke: C.s2, 'stroke-width': 2.8 }, 500);
      R.segment(0, 0, 14, 14, { stroke: C.pale, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }); R.etiquette(11.5, 11.5, 'equal satisfaction', { dx: 8, dy: 4, taille: 12, col: C.gris });
      R.courbe(iso, eta > 30 ? A : 0.05, 32, { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, 900);
      if (eta > 30) R.segment(A, B, A, 14, { stroke: C.s3, 'stroke-width': 2, 'stroke-dasharray': '7 5' });   // cas limite de Rawls : courbe en équerre
      var U = v.a * v.a / (1 + v.a * v.a) * 100, pt = function (y) { return [v.a * Math.sqrt(y), Math.sqrt(100 - y)]; };
      if (v.a > 1.05) { [[U, 'utilitarianism'], [50, 'equal income shares'], [100 - U, 'Rawls']].forEach(function (e) { var k = pt(e[0]); R.point(k[0], k[1], C.encre, 4, true); if (!R.etroit || e[0] !== 50) R.etiquette(k[0], k[1], e[1], { dx: 9, dy: -8, taille: 12 }); }); }
      R.point(A, B, C.s1, 7);
      cad.legende([{ nom: 'efficient distributions', col: C.s2 }, { nom: 'same social welfare', col: C.s3, tirets: true }, { nom: 'chosen distribution', col: C.s1 }]);
      cad.cotes('<span><em>Income of the first person</em> <b>' + fr(x, 0) + '</b>, of the second <b>' + fr(100 - x, 0) + '</b></span><span><em>Satisfaction levels</em> <b>' + fr(A, 1) + '</b> and <b>' + fr(B, 1) + '</b>, sum ' + fr(A + B, 1) + '</span><span class="gc-regime">' + (v.a < 1.05 ? 'Two identical people: all the theories recommend equal shares.' : (v.s < 45 ? 'Society attaches little importance to inequality: it gives more to the person who derives the most satisfaction.' : (v.s <= 55 ? 'Income is shared almost equally, whatever the satisfaction levels.' : 'Society cares mostly about the less satisfied person: it gives that person more income.'))) + '</span>');
      R.survol([{ nom: 'second person, at most', f: fr_, col: C.s2, fv: function (y) { return fr(y, 1); } }], { fx: function (u) { return 'first person ' + fr(u, 1); } });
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

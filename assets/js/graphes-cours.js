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
        if (!q || !isFinite(q[1])) { prem = true; return; }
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

  /* ---------- IS/LM (IS : i = 10 + d − Y ; LM : trappe à i = 2, phase normale i = Y − c, cas classique Y = 8 + c) ---------- */
  G.islm = function (zone, p) {
    var cad = Cadre(zone), defs = [];
    if (p.budget) defs.push({ k: 'd', lab: p.labBudget || 'Politique budgétaire : déplacement de IS', min: p.budget[0], max: p.budget[1], step: 0.25, val: p.d || 0, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 2); } });
    if (p.monnaie) defs.push({ k: 'c', lab: 'Politique monétaire : déplacement de LM', min: p.monnaie[0], max: p.monnaie[1], step: 0.25, val: p.c || 0, f: function (x) { return (x > 0 ? '+' : '') + fr(x, 2); } });
    var v = cad.curseurs(defs, dessiner);
    function IS(d) { return function (Y) { return 10 + d - Y; }; }
    function LM(c) { return function (Y) { return Y <= 2 + c ? 2 : (Y <= 8 + c ? Y - c : NaN); }; }
    function eq(d, c) {
      var Y = (10 + d + c) / 2, i = (10 + d - c) / 2, reg = 'normal';
      if (i < 2) { i = 2; Y = 8 + d; reg = 'trappe'; } else if (Y > 8 + c) { Y = 8 + c; i = 10 + d - Y; reg = 'classique'; }
      return { Y: Y, i: i, reg: reg };
    }
    function tracerLM(R, c, st) {
      R.chemin([[0, 2], [2 + c, 2], [8 + c, 8], [8 + c, 13]].map(function (q) { return [Math.max(0, q[0]), q[0] < 0 ? 2 : q[1]]; }), st);
    }
    function dessiner() {
      cad.vider();
      var d = p.budget ? v.d : (p.d || 0), c = p.monnaie ? v.c : (p.c || 0);
      var choc = (d !== 0 || c !== 0) && !p.base;
      var R = Repere(cad.hote, { x0: 0, x1: 12, y0: 0, y1: 12, H: p.H || 400, xt: false, yt: false, g: 30, lx: 'revenu $Y', ly: 'taux d’intérêt $i', aria: p.aria || 'Modèle IS/LM' });
      var E0 = eq(p.base ? d : 0, p.base ? c : 0), E1 = eq(d, c);
      var leg = [];
      if (choc) {
        R.courbe(IS(0), 0, 10, { stroke: C.s2, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.7 });
        tracerLM(R, 0, { stroke: C.s1, 'stroke-width': 2, 'stroke-dasharray': '7 5', 'stroke-opacity': 0.7 });
        leg.push({ nom: 'IS et LM initiales', col: C.pale, tirets: true });
      }
      R.courbe(IS(d), 0, 10 + d, { stroke: C.s2, 'stroke-width': 3 });
      tracerLM(R, c, { stroke: C.s1, 'stroke-width': 3 });
      leg.unshift({ nom: choc && d ? 'IS après la politique budgétaire' : 'IS', col: C.s2 }, { nom: choc && c ? 'LM après la politique monétaire' : 'LM', col: C.s1 });
      cad.legende(leg);
      R.etiquette(Math.min(10 + d, 11.6) - 0.15, IS(d)(Math.min(10 + d, 11.6)) + 0.45, d && choc ? 'IS′' : 'IS', { anchor: 'end', col: C.s2, gras: true });
      R.etiquette(8 + c + 0.2, 11.4, c && choc ? 'LM′' : 'LM', { col: C.s1, gras: true });
      if (p.base) {
        R.etiquette(Math.max(0.3, (2 + c) / 2), 2, 'trappe à liquidité', { anchor: 'middle', dy: 18, taille: 11.5, col: C.gris });
        R.etiquette(8 + c, 9.7, 'cas classique', { anchor: 'end', dx: -8, taille: 11.5, col: C.gris });
        R.etiquette((2 + c + 8 + c) / 2 + 0.3, (2 + 8) / 2, 'phase « normale »', { anchor: 'start', dx: 8, taille: 11.5, col: C.gris });
      }
      if (choc) {
        R.guide(E0.Y, E0.i, '$Y^{*}_{0}', '$i^{*}_{0}');
        R.guide(E1.Y, E1.i, Math.abs(E1.Y - E0.Y) > 0.2 ? '$Y^{*}_{1}' : null, Math.abs(E1.i - E0.i) > 0.2 ? '$i^{*}_{1}' : null);
        R.point(E0.Y, E0.i, C.pale, 5);
        if (d && !c && Math.abs(d) > 0.1) {
          var Ys = 10 + d - E0.i;
          if (Math.abs(Ys - E1.Y) > 0.15) {
            R.point(Ys, E0.i, C.s2, 4.5, true);
            R.segment(E0.Y, E0.i, Ys, E0.i, { stroke: C.pale, 'stroke-width': 1.2, 'stroke-dasharray': '2 3' }, 'annot');
            R.etiquette(Ys, E0.i, '$Y_{1}', { anchor: 'middle', dy: -10, col: C.s2, taille: 12.5 });
            R.fleche(Ys, E0.i - 0.0, E1.Y + (Ys > E1.Y ? 0.18 : -0.18), E1.i, C.gris, 1.3);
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
      var REG = { trappe: 'trappe à liquidité : la politique monétaire est inopérante, la politique budgétaire pleinement efficace', normal: 'phase « normale » de LM : politiques budgétaire et monétaire sont toutes deux efficaces (la relance budgétaire subit une éviction partielle)', classique: 'cas classique : la politique budgétaire ne fait que relever le taux (éviction totale)' };
      var t = '';
      if (choc) {
        var dY = E1.Y - E0.Y, di = E1.i - E0.i;
        t = '<span><em>Revenu</em> ' + fr(E0.Y, 2) + ' → <b>' + fr(E1.Y, 2) + '</b> (' + (dY >= 0 ? '+' : '') + fr(dY, 2) + ')</span><span><em>Taux d’intérêt</em> ' + fr(E0.i, 2) + ' → <b>' + fr(E1.i, 2) + '</b> (' + (di >= 0 ? '+' : '') + fr(di, 2) + ')</span>';
        if (d && !c) { var ev = (10 + d - E0.i) - E1.Y; if (Math.abs(ev) > 0.01) t += '<span><em>Effet d’éviction</em> ' + fr(Math.abs(ev), 2) + ' (à taux inchangé, le revenu aurait atteint ' + fr(10 + d - E0.i, 2) + ')</span>'; }
        t += '<span class="gc-regime">Équilibre final en ' + REG[E1.reg] + '.</span>';
      } else {
        t = '<span><em>Équilibre</em> ' + htmlMath('$Y^{*}') + ' = ' + fr(E1.Y, 2) + ', ' + htmlMath('$i^{*}') + ' = ' + fr(E1.i, 2) + '</span><span class="gc-regime">' + REG[E1.reg].charAt(0).toUpperCase() + REG[E1.reg].slice(1) + '.</span>';
      }
      cad.cotes(t);
      var series = [{ nom: choc && d ? 'IS′' : 'IS', f: IS(d), col: C.s2 }, { nom: choc && c ? 'LM′' : 'LM', f: LM(c), col: C.s1 }];
      if (choc) { if (d) series.push({ nom: 'IS initiale', f: IS(0), col: C.pale }); if (c) series.push({ nom: 'LM initiale', f: LM(0), col: C.pale }); }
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
    var cad = Cadre(zone), pts = p.points, mode = 'donnees';
    var v = { a: 2.2 };
    if (p.gini) {
      cad.choix('Répartition', [['donnees', p.nomDonnees || 'Données'], ['pareto', 'Loi de Pareto (paramètre réglable)']], 'donnees', function (m) { mode = m; reg.hidden = m !== 'pareto'; dessiner(); });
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
      cad.cotes((p.gini ? '<span><em>Indice de Gini</em> G = A / (A + B) = <b>' + fr(gini, 2) + '</b></span>' : '') +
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

  function lancer() {
    circuits();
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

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
      R.etiquette(44, IS(Gf, q1)(44), change ? 'IS′' : 'IS', { dy: -6, col: C.s2, gras: true });
      R.etiquette(108, LM(M1)(108), change ? 'LM′' : 'LM', { anchor: 'end', dx: -4, dy: 14, col: C.s1, gras: true });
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

  function lancer() {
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

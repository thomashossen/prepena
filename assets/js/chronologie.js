/* Prép'ENA — page « Chronologie » : frise en couloirs (zoom, filtres, détail), vue en liste,
   fiche imprimable par période, exercices « remettre dans l'ordre » et « quelle date ? ». */
(function () {
  'use strict';
  var racine = document.documentElement;
  var items = [].slice.call(document.querySelectorAll('.fr-ev'));
  var sections = [].slice.call(document.querySelectorAll('.fr-periode'));
  var frise = document.getElementById('fr-frise');
  var detail = document.getElementById('fr-detail');
  var liste = document.getElementById('fr-liste');
  if (!items.length || !frise) return;
  var NB = '\u00a0';
  function sansAccent(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  var COUL = [].slice.call(document.querySelectorAll('.fr-couloirs input')).map(function (i) {
    return { c: i.getAttribute('data-c'), nom: i.parentNode.textContent.trim(), coul: i.parentNode.style.getPropertyValue('--c') };
  });
  var evs = items.map(function (li) {
    return { li: li, id: li.id, a: parseFloat(li.getAttribute('data-a')), c: li.getAttribute('data-c'), ch: li.getAttribute('data-ch'),
      ess: li.getAttribute('data-ess') === '1', t: li.getAttribute('data-t'), d: li.getAttribute('data-d'),
      q: sansAccent(li.getAttribute('data-q') || ''), per: +li.closest('.fr-periode').getAttribute('data-per') };
  });
  var PER = sections.map(function (s) { return { lo: +s.getAttribute('data-lo'), hi: +s.getAttribute('data-hi'), lab: s.getAttribute('data-lab') }; });
  var etat = { vue: window.innerWidth < 700 ? 'liste' : 'frise', q: '', ch: '', ess: false, couloirs: {}, zoom: 1, sel: null };
  COUL.forEach(function (c) { etat.couloirs[c.c] = true; });

  function visible(e) {
    if (!etat.couloirs[e.c]) return false;
    if (etat.ch && e.ch !== etat.ch) return false;
    if (etat.ess && !e.ess) return false;
    if (etat.q) {
      var mots = sansAccent(etat.q).split(/\s+/).filter(Boolean);
      for (var i = 0; i < mots.length; i++) if (e.q.indexOf(mots[i]) < 0) return false;
    }
    return true;
  }

  // ---------------------------------------------------------------- frise
  function largeurEtiquette(t) { return Math.min(178, 7 * t.length + 26); }
  function dessiner() {
    var vis = evs.filter(visible);
    var LANE_W = 168, ROW = 26, HEAD = 46, PAD = 14;
    // domaine et largeur de chaque période
    var off = 0, geo = PER.map(function (p, i) {
      var dans = vis.filter(function (e) { return e.per === i; });
      var tous = evs.filter(function (e) { return e.per === i; });
      var lo = Math.max(p.lo, Math.min.apply(null, tous.map(function (e) { return e.a; }).concat([p.hi])) - 8);
      var w = Math.round(Math.max(300, dans.length * 64) * etat.zoom);
      var g = { lo: lo, hi: p.hi, x0: off, w: w, lab: p.lab };
      off += w;
      return g;
    });
    var W = off + PAD * 2;
    function X(a) {
      for (var i = 0; i < geo.length; i++) {
        var g = geo[i];
        if (a < g.hi || i === geo.length - 1) return PAD + g.x0 + Math.max(0, Math.min(1, (a - g.lo) / (g.hi - g.lo))) * g.w;
      }
    }
    // couloirs : placement en rangées sans chevauchement
    var lanes = COUL.filter(function (c) { return etat.couloirs[c.c]; }).map(function (c) {
      var rows = [], pos = [];
      vis.filter(function (e) { return e.c === c.c; }).sort(function (a, b) { return a.a - b.a; }).forEach(function (e) {
        var x = X(e.a), w = largeurEtiquette(e.t), r = 0;
        while (rows[r] !== undefined && rows[r] > x - 6) r++;
        rows[r] = x + w;
        pos.push({ e: e, x: x, r: r });
      });
      return { c: c, pos: pos, n: Math.max(1, rows.length) };
    });
    var h = ['<div class="fr-toile" style="width:' + (W + LANE_W) + 'px">'];
    // bandes de périodes et repères
    h.push('<div class="fr-tete" style="height:' + HEAD + 'px">');
    geo.forEach(function (g, i) {
      h.push('<div class="fr-bande-tete' + (i % 2 ? ' impaire' : '') + '" style="left:' + (LANE_W + PAD + g.x0) + 'px;width:' + g.w + 'px"><span>' + g.lab + '</span></div>');
      var pas = [1, 2, 5, 10, 20, 25, 50, 100].filter(function (p) { return g.w / ((g.hi - g.lo) / p) >= 58; })[0] || 200;
      for (var y = Math.ceil(g.lo / pas) * pas; y < g.hi; y += pas) {
        h.push('<span class="fr-an" style="left:' + (LANE_W + X(y)) + 'px">' + y + '</span>');
      }
    });
    h.push('</div>');
    var top = HEAD, H = HEAD + lanes.reduce(function (s, l) { return s + l.n * ROW + 18; }, 0);
    geo.forEach(function (g, i) {
      h.push('<div class="fr-bande' + (i % 2 ? ' impaire' : '') + '" style="left:' + (LANE_W + PAD + g.x0) + 'px;width:' + g.w + 'px;top:' + HEAD + 'px;height:' + (H - HEAD) + 'px"></div>');
    });
    lanes.forEach(function (l) {
      var hl = l.n * ROW + 18;
      h.push('<div class="fr-couloir" style="top:' + top + 'px;height:' + hl + 'px;--c:' + l.c.coul + '"><div class="fr-nom" style="width:' + LANE_W + 'px">' + l.c.nom + '</div></div>');
      l.pos.forEach(function (p) {
        var e = p.e;
        h.push('<button type="button" class="fr-point' + (e.ess ? ' ess' : '') + (etat.sel === e.id ? ' actif' : '') + '" data-id="' + e.id + '" style="left:' + (LANE_W + p.x) +
          'px;top:' + (top + 9 + p.r * ROW) + 'px;max-width:' + largeurEtiquette(e.t) + 'px;--c:' + l.c.coul + '" title="' + e.d + ' · ' + e.t.replace(/"/g, '&quot;') + '">' +
          '<span class="fr-pastille"></span><span class="fr-lib">' + e.t + '</span></button>');
      });
      top += hl;
    });
    h.push('</div>');
    var sx = frise.scrollLeft;
    frise.innerHTML = h.join('');
    frise.querySelector('.fr-toile').style.height = H + 'px';
    frise.scrollLeft = sx;
    return vis.length;
  }
  frise.addEventListener('click', function (ev) {
    var b = ev.target.closest('.fr-point');
    if (!b) return;
    choisir(b.getAttribute('data-id'));
  });
  function choisir(id) {
    etat.sel = id;
    frise.querySelectorAll('.fr-point').forEach(function (b) { b.classList.toggle('actif', b.getAttribute('data-id') === id); });
    var li = document.getElementById(id);
    if (!li) { detail.hidden = true; return; }
    detail.style.setProperty('--c', li.style.getPropertyValue('--c'));
    detail.innerHTML = '<button type="button" class="fr-fermer" aria-label="Fermer">×</button>' + li.innerHTML;
    detail.hidden = false;
    detail.querySelector('.fr-fermer').addEventListener('click', function () { detail.hidden = true; etat.sel = null; dessiner(); });
  }

  // ---------------------------------------------------------------- filtres et vues
  function appliquer() {
    var n = 0;
    evs.forEach(function (e) { var v = visible(e); e.li.hidden = !v; if (v) n++; });
    sections.forEach(function (s) { s.hidden = !s.querySelector('.fr-ev:not([hidden])'); });
    frise.hidden = etat.vue !== 'frise';
    document.querySelector('.fr-zoom').hidden = etat.vue !== 'frise';
    var lg = document.querySelector('.fr-legende'); if (lg) lg.hidden = etat.vue !== 'frise';
    liste.hidden = etat.vue !== 'liste';
    if (etat.vue === 'frise') dessiner(); else detail.hidden = true;
    if (etat.vue === 'frise' && etat.sel && !evs.some(function (e) { return e.id === etat.sel && visible(e); })) { detail.hidden = true; etat.sel = null; }
    document.getElementById('fr-vide').hidden = n > 0;
    document.querySelectorAll('.fr-barre .cc-bascule button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vue') === etat.vue ? 'true' : 'false'); });
  }
  document.querySelectorAll('.fr-barre .cc-bascule button').forEach(function (b) {
    b.addEventListener('click', function () { etat.vue = b.getAttribute('data-vue'); appliquer(); });
  });
  var q = document.getElementById('fr-q');
  q.addEventListener('input', function () { etat.q = q.value.trim(); appliquer(); });
  var sel = document.getElementById('fr-ch');
  sel.addEventListener('change', function () { etat.ch = sel.value; appliquer(); });
  var ess = document.getElementById('fr-ess');
  if (ess) ess.addEventListener('change', function () { etat.ess = ess.checked; appliquer(); });
  document.querySelectorAll('.fr-couloirs input').forEach(function (i) {
    i.addEventListener('change', function () { etat.couloirs[i.getAttribute('data-c')] = i.checked; appliquer(); });
  });
  function zoomer(f) {
    var centre = (frise.scrollLeft + frise.clientWidth / 2) / (frise.scrollWidth || 1);
    etat.zoom = Math.max(0.5, Math.min(4, etat.zoom * f));
    dessiner();
    frise.scrollLeft = centre * frise.scrollWidth - frise.clientWidth / 2;
  }
  document.getElementById('fr-plus').addEventListener('click', function () { zoomer(1.4); });
  document.getElementById('fr-moins').addEventListener('click', function () { zoomer(1 / 1.4); });

  // fiche imprimable d'une période
  document.querySelectorAll('.fr-periode .cc-imp').forEach(function (b) {
    b.addEventListener('click', function () {
      racine.classList.add('fr-imp-mode');
      b.closest('.fr-periode').classList.add('imp-sel');
      window.print();
    });
  });
  window.addEventListener('afterprint', function () {
    racine.classList.remove('fr-imp-mode');
    sections.forEach(function (s) { s.classList.remove('imp-sel'); });
  });

  // ---------------------------------------------------------------- exercices
  var zone = document.getElementById('fr-exo'), exo = 'ordre';
  function tirer(n, filtre) {
    var pool = evs.filter(function (e) { return visible(e) && (!filtre || filtre(e)); }), out = [], ans = {};
    while (pool.length && out.length < n) {
      var e = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      var an = Math.floor(e.a);
      if (!ans[an]) { ans[an] = 1; out.push(e); }
    }
    return out;
  }
  function melanger(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ordre() {
    var serie = tirer(5), ordreJuste = serie.slice().sort(function (a, b) { return a.a - b.a; });
    if (serie.length < 3) { zone.innerHTML = '<p class="cc-vide">Élargissez les filtres pour obtenir au moins trois événements.</p>'; return; }
    var cur = melanger(serie.slice());
    function rendre(corrige) {
      zone.innerHTML = '<p class="fr-consigne">Classez ces événements du plus ancien au plus récent.</p><ol class="fr-ordre">' +
        cur.map(function (e, i) {
          var ok = corrige ? (ordreJuste[i] === e ? ' juste' : ' faux') : '';
          return '<li class="' + ok + '" style="--c:' + e.li.style.getPropertyValue('--c') + '"><span class="fr-o-t">' + e.t + (corrige ? ' <b>(' + e.d + ')</b>' : '') + '</span>' +
            '<span class="fr-o-b"><button type="button" data-i="' + i + '" data-s="-1" aria-label="Monter"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
            '<button type="button" data-i="' + i + '" data-s="1" aria-label="Descendre"' + (i === cur.length - 1 ? ' disabled' : '') + '>↓</button></span></li>';
        }).join('') + '</ol><p class="fr-exo-actions"><button type="button" class="fr-verif">Vérifier</button> <button type="button" class="fr-nouv">Nouvelle série</button>' +
        (corrige ? ' <span class="fr-score">' + cur.filter(function (e, i) { return ordreJuste[i] === e; }).length + NB + '/' + NB + cur.length + ' à leur place</span>' : '') + '</p>';
      zone.querySelectorAll('.fr-o-b button').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-i'), j = i + (+b.getAttribute('data-s')), t = cur[i]; cur[i] = cur[j]; cur[j] = t; rendre(false);
          var nb = zone.querySelectorAll('.fr-o-b button')[2 * j + (b.getAttribute('data-s') === '1' ? 1 : 0)]; if (nb && !nb.disabled) nb.focus();
        });
      });
      zone.querySelector('.fr-verif').addEventListener('click', function () { rendre(true); });
      zone.querySelector('.fr-nouv').addEventListener('click', ordre);
    }
    rendre(false);
  }
  function quelleDate() {
    var e = tirer(1, function (x) { return !/\d{3,4}/.test(x.t) && x.a > 0; })[0];
    if (!e) { zone.innerHTML = '<p class="cc-vide">Élargissez les filtres pour obtenir un événement.</p>'; return; }
    zone.innerHTML = '<p class="fr-consigne">En quelle année ?</p><p class="fr-question" style="--c:' + e.li.style.getPropertyValue('--c') + '">' + e.t + '</p>' +
      '<p class="fr-exo-actions"><label>Année <input type="number" class="fr-annee" inputmode="numeric" min="1000" max="2030"></label> <button type="button" class="fr-verif">Vérifier</button> ' +
      '<button type="button" class="fr-nouv">Autre événement</button></p><div class="fr-reponse" aria-live="polite"></div>';
    var inp = zone.querySelector('.fr-annee'), rep = zone.querySelector('.fr-reponse');
    function verifier() {
      var v = parseInt(inp.value, 10), an = Math.floor(e.a);
      if (isNaN(v)) { inp.focus(); return; }
      var ecart = Math.abs(v - an);
      rep.innerHTML = '<p class="' + (ecart === 0 ? 'juste' : ecart <= 3 ? 'proche' : 'faux') + '">' +
        (ecart === 0 ? 'Exact.' : ecart <= 3 ? 'Presque : à ' + ecart + NB + 'an' + (ecart > 1 ? 's' : '') + ' près.' : 'Non.') + ' Réponse : ' + e.d + '.</p>' +
        '<div class="fr-ev-copie" style="--c:' + e.li.style.getPropertyValue('--c') + '">' + e.li.innerHTML + '</div>';
    }
    zone.querySelector('.fr-verif').addEventListener('click', verifier);
    inp.addEventListener('keydown', function (k) { if (k.key === 'Enter') verifier(); });
    zone.querySelector('.fr-nouv').addEventListener('click', quelleDate);
  }
  document.querySelectorAll('.fr-exos .cc-bascule button').forEach(function (b) {
    b.addEventListener('click', function () {
      exo = b.getAttribute('data-exo');
      document.querySelectorAll('.fr-exos .cc-bascule button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      (exo === 'ordre' ? ordre : quelleDate)();
    });
  });

  // ---------------------------------------------------------------- départ
  appliquer();
  ordre();
  var cible = location.hash && document.getElementById(location.hash.slice(1));
  if (cible && cible.classList.contains('fr-ev')) {
    if (etat.vue === 'frise') {
      choisir(cible.id);
      var b = frise.querySelector('.fr-point[data-id="' + cible.id + '"]');
      if (b) frise.scrollLeft = b.offsetLeft - frise.clientWidth / 2;
      detail.scrollIntoView({ block: 'nearest' });
    } else cible.scrollIntoView();
  }
})();

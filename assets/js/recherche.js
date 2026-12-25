/* Prép'ENA — page « Recherche » : toutes les occurrences d'un mot ou d'une expression dans le texte du site.
   L'index (assets/texte, écrit par recherche_texte.py) est chargé par lots ; les résultats s'affichent à mesure. */
(function () {
  'use strict';
  var T = window.PREPENA_TROUVER, champ = document.getElementById('rt-q'); if (!T || !champ) return;
  var RAC = document.body.getAttribute('data-racine') || '', ANGLAIS = document.documentElement.lang === 'en';
  var ici = document.currentScript, version = ici && ici.src.indexOf('?') > 0 ? ici.src.slice(ici.src.indexOf('?')) : '';
  var filtres = document.getElementById('rt-filtres'), etat = document.getElementById('rt-etat'), liste = document.getElementById('rt-liste'), suite = document.getElementById('rt-suite');
  var RUB = [['cours', 'Cours et QRC'], ['annales', 'Annales'], ['glossaire', 'Glossaire'], ['auteurs', 'Auteurs'], ['reperes', 'Chiffres et dates'], ['biblio', 'Bibliographie']];
  var POIDS = { cours: 30, glossaire: 25, auteurs: 15, reperes: 10, annales: 0, biblio: -40 };
  var pages = [], lots = null, faits = 0, J = [], X = null, q = '', rub = '', R = [], vus = 20, minuteur = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nb(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ANGLAIS ? ',' : '\u202f'); }

  /* ---------- index ---------- */
  function script(src, fin) { var s = document.createElement('script'); s.src = RAC + 'assets/texte/' + src + '.js' + version; s.onload = fin; s.onerror = fin; document.head.appendChild(s); }
  window.PREPENA_TEXTE = function (nom, L) { L.forEach(function (p) { pages.push(p); if (J.length) examiner(p); }); };
  function charger() {
    script('lots', function () {
      lots = window.PREPENA_LOTS || [];
      var file = lots.slice(), actifs = 0;
      (function suivant() {
        while (actifs < 3 && file.length) { actifs++; script(file.shift()[0], function () { actifs--; faits++; afficher(); suivant(); }); }
      })();
      if (!lots.length) afficher();
    });
  }

  /* ---------- recherche dans une page ---------- */
  function examiner(p) {
    var i, k, b, tous = [];
    for (k = 0; k < J.length; k++) {
      var present = false; for (i = 0; i < p[4].length && !present; i++) { J[k].re.lastIndex = 0; present = J[k].re.test(p[4][i][2]); }
      if (!present) { J[k].re.lastIndex = 0; if (!J[k].re.test(p[2])) return; }
    }
    var n = 0, passages = [], mots = {}, entete = 0;
    for (i = 0; i < p[4].length; i++) {
      b = p[4][i]; var O = T.occurrences(b[2], J), g = null;
      if (O.length && b[1] && T.occurrences(b[1], J).length) entete++;
      O.forEach(function (o) {
        n++; mots[o[2]] = 1;
        if (g && o[0] - g.a < 170 && b[2].slice(g.b, o[0]).indexOf('\n') < 0) { g.b = o[1]; g.O.push(o); g.m[o[2]] = 1; }
        else { g = { a: o[0], b: o[1], O: [o], m: {}, bloc: i, rang: n }; g.m[o[2]] = 1; passages.push(g); }
      });
    }
    var dansTitre = T.occurrences(p[2], J), mt = {}; dansTitre.forEach(function (o) { mt[o[2]] = 1; });
    for (k = 0; k < J.length; k++) if (!mots[k] && !mt[k]) return;                                       // tous les mots demandés, ou rien
    var max = 0, suivis = 0; passages.forEach(function (x) { x.c = Object.keys(x.m).length; if (x.c > max) max = x.c; });
    if (J.length > 1) {
      passages = passages.filter(function (x) { return x.c === max; });
      if (X && max === J.length) {                                                                         // l'expression telle qu'elle est écrite passe devant
        passages.forEach(function (x) { x.x = T.occurrences(p[4][x.bloc][2].slice(Math.max(0, x.a - 1), x.b + 1), X).length > 0; if (x.x) suivis++; });
        passages = passages.filter(function (x) { return x.x; }).concat(passages.filter(function (x) { return !x.x; }));
      }
    }
    var titre = Object.keys(mt).length === J.length;
    if (!n && !titre) return;
    R.push({ p: p, n: n, P: passages, reunis: max === J.length, score: (titre ? 1000 : 0) + (max === J.length ? 400 : 0) + (suivis ? 300 + Math.min(suivis, 40) * 6 : 0) + Math.min(entete, 5) * 20 + Math.min(passages.length, 40) * 2 + POIDS[p[3]] });
  }

  /* ---------- affichage ---------- */
  function lien(r, x) {
    var u = r.p[0].split('#'), b = x ? r.p[4][x.bloc] : null, ancre = (b && b[0]) || u[1] || '';
    return RAC + u[0] + '?cherche=' + encodeURIComponent(q) + (x ? '&o=' + x.rang + (u[1] ? '' : '&t=' + r.n) : '') + (ancre ? '#' + ancre : '');
  }
  function extrait(r, x) {
    var t = r.p[4][x.bloc][2], a = t.lastIndexOf('\n', x.a) + 1, z = t.indexOf('\n', x.b); if (z < 0) z = t.length;
    var d = Math.max(a, x.a - 90), f = Math.min(z, x.b + 110), h = '', p = 0;
    if (d > a) { var s = t.indexOf(' ', d); if (s >= 0 && s < x.a) d = s + 1; }
    if (f < z) { var e = t.lastIndexOf(' ', f); if (e > x.b) f = e; }
    p = d; x.O.forEach(function (o) { h += esc(t.slice(p, o[0])) + '<mark>' + esc(t.slice(o[0], o[1])) + '</mark>'; p = o[1]; });
    return (d > a ? '… ' : '') + (h + esc(t.slice(p, f))).replace(/[\x01\x02]/g, '') + (f < z ? ' …' : '');
  }
  function passage(r, x, avant) {
    var b = r.p[4][x.bloc], repris = b[1] && b[2].indexOf(b[1].slice(0, 60)) === 0 && x.a < b[1].length;      // le passage est le titre lui-même
    var t = b[1] && b[1] !== avant && !repris ? '<span class="rt-partie">' + esc(b[1]) + '</span>' : '';
    return '<li><a href="' + esc(lien(r, x)) + '">' + t + '<span class="rt-ext">' + extrait(r, x) + '</span></a></li>';
  }
  function passages(r, d, f) { var h = '', av = d ? r.p[4][r.P[d - 1].bloc][1] : ''; for (var i = d; i < f; i++) { h += passage(r, r.P[i], av); av = r.p[4][r.P[i].bloc][1]; } return h; }
  function bloc(r, i) {
    var N = r.P.length, m = Math.min(3, N), titre = T.occurrences(r.p[2], J), h = '', p = 0;
    titre.forEach(function (o) { h += esc(r.p[2].slice(p, o[0])) + '<mark>' + esc(r.p[2].slice(o[0], o[1])) + '</mark>'; p = o[1]; }); h += esc(r.p[2].slice(p));
    var et = r.p[3] === 'glossaire' ? 'Glossaire' : r.p[3] === 'auteurs' ? 'Auteur' : r.p[1];
    var compte = J.length > 1 && !r.reunis ? 'mots présents, mais séparés' : N > 1 ? nb(N) + (J.length > 1 ? ' passages' : ' occurrences') : '';
    if (J.length === 1) compte = r.n > 1 ? nb(r.n) + ' occurrences' : '';
    return '<li class="rt-page"><h2><a href="' + esc(lien(r, r.P[0])) + '">' + (et ? '<span class="n">' + esc(et) + '</span> ' : '') + h + '</a>' + (compte ? '<span class="rt-nb">' + compte + '</span>' : '') + '</h2><ul>' + passages(r, 0, m) + '</ul>'
      + (N > m ? '<button type="button" class="rt-plus" data-r="' + i + '">' + (N - m > 1 ? 'Afficher les ' + nb(N - m) + ' autres passages' : 'Afficher l’autre passage') + '</button>' : '') + '</li>';
  }
  var V = [];
  function ou(L) {
    var g = L.filter(function (r) { return r.p[3] === 'glossaire'; }).length, n = L.length - g, h = [];
    if (n) h.push(n > 1 ? nb(n) + ' pages' : 'une page');
    if (g) h.push(g > 1 ? nb(g) + ' notions du glossaire' : 'une notion du glossaire');
    return h.join(' et ');
  }
  function afficher() {
    var charge = !lots || faits < lots.length, C = {}, no = 0;
    R.forEach(function (r) { C[r.p[3]] = (C[r.p[3]] || 0) + 1; });
    if (rub && !C[rub] && !charge) rub = '';
    V = R.filter(function (r) { return !rub || r.p[3] === rub; }).sort(function (a, b) { return b.score - a.score; });
    V.forEach(function (r) { no += J.length > 1 ? (r.reunis ? r.P.length : 0) : r.n; });
    filtres.innerHTML = Object.keys(C).length > 1 ? [['', 'Tout']].concat(RUB).filter(function (x) { return !x[0] || C[x[0]]; }).map(function (x) {
      return '<button type="button" data-rub="' + x[0] + '" aria-pressed="' + (x[0] === rub) + '">' + x[1] + ' <span>' + nb(x[0] ? C[x[0]] : R.length) + '</span></button>'; }).join('') : '';
    var E = J.length > 1 ? V.filter(function (r) { return r.reunis; }) : V, S = V.length - E.length;
    var part = charge ? ' Lecture du site en cours…' : '';
    if (!J.length) etat.innerHTML = q ? 'Écrivez au moins deux lettres.' : '';
    else if (!R.length) etat.innerHTML = charge ? 'Recherche en cours…' : 'Aucune occurrence. Essayez un mot plus court, ou une autre forme.';
    else etat.innerHTML = (no ? (J.length > 1 ? (no > 1 ? nb(no) + ' passages' : 'Un passage') : (no > 1 ? nb(no) + ' occurrences' : 'Une occurrence')) + ' dans ' : '') + ou(no ? E : V) + '.' + (no && S ? (S > 1 ? ' Mots présents mais séparés dans ' + nb(S) + ' autres pages ou notions.' : ' Mots présents mais séparés dans une autre page ou notion.') : '') + part;
    liste.innerHTML = V.slice(0, vus).map(bloc).join('');
    suite.hidden = V.length <= vus; suite.textContent = 'Afficher la suite (' + nb(Math.max(0, V.length - vus)) + ')';
    if (!charge) retablir();
  }
  function lancer(garder) {
    q = champ.value.trim(); R = []; if (!garder) vus = 20;
    X = !/[«“”"»]/.test(q) && /\S\s+\S/.test(q) ? T.lire('"' + q + '"') : null;
    J = q.replace(/[^0-9A-Za-zÀ-ÿŒœ]/g, '').length >= 2 ? T.lire(q) : [];
    if (J.length) pages.forEach(examiner);
    try { var u = new URL(location.href); if (q) u.searchParams.set('q', q); else u.searchParams.delete('q'); if (rub) u.searchParams.set('r', rub); else u.searchParams.delete('r'); history.replaceState(null, '', u); } catch (e) { }
    document.title = document.title.replace(/^.*? — /, (q ? q + ' · ' : '') + document.querySelector('main h1').textContent + ' — ');
    afficher();
  }
  /* retour depuis une page : même nombre de résultats, même hauteur */
  var memoire = null; try { memoire = JSON.parse(sessionStorage.getItem('prepena-recherche') || 'null'); } catch (e) { }
  function retablir() { if (memoire && memoire.q === q) { var y = memoire.y; memoire = null; setTimeout(function () { window.scrollTo(0, y); }, 0); } }
  window.addEventListener('pagehide', function () { try { sessionStorage.setItem('prepena-recherche', JSON.stringify({ q: q, y: window.pageYOffset, v: vus })); } catch (e) { } });

  champ.addEventListener('input', function () { clearTimeout(minuteur); minuteur = setTimeout(function () { memoire = null; lancer(); }, 220); });
  champ.form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(minuteur); lancer(); champ.blur(); });
  filtres.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; rub = b.getAttribute('data-rub'); lancer(); });
  suite.addEventListener('click', function () { vus += 20; afficher(); });
  liste.addEventListener('click', function (e) {
    var b = e.target.closest('.rt-plus'); if (!b) return;
    var r = V[+b.getAttribute('data-r')], ul = b.previousElementSibling, d = ul.children.length, f = Math.min(r.P.length, d + 25);
    ul.insertAdjacentHTML('beforeend', passages(r, d, f));
    if (f < r.P.length) b.textContent = 'Afficher les ' + nb(r.P.length - f) + ' autres passages'; else b.remove();
  });
  var u0 = new URL(location.href); champ.value = u0.searchParams.get('q') || ''; rub = u0.searchParams.get('r') || '';
  if (memoire && memoire.q === champ.value.trim()) vus = memoire.v || 20; else memoire = null;
  if (!champ.value) champ.focus();
  lancer(true); charger();
})();

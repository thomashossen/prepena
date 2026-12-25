/* Prép'ENA — recherche dans le texte : lecture de la demande, occurrences, surlignage à l'arrivée sur une page.
   Chargé par recherche.html, et par site.js quand l'adresse porte « ?cherche=… ». Les éléments écartés sont ceux de recherche_texte.py. */
(function () {
  'use strict';
  var LET = { a: 'aàáâäãå', c: 'cç', e: 'eèéêë', i: 'iìíîï', n: 'nñ', o: 'oòóôöõø', u: 'uùúûü', y: 'yýÿ' };
  var VIDES = ' le la les l de du des d un une et en au aux a pour par sur dans ou que qui se ce ces son sa ses est the of and in to an on for by with is as at ';
  var MOT = /[0-9A-Za-zÀ-ÖØ-öø-ÿŒœ]/;
  function plat(s) { return s.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function motif(s) {
    var p = plat(s), out = '';
    for (var i = 0; i < p.length; i++) {
      var c = p[i], d = p[i + 1];
      if ((c === 'o' || c === 'a') && d === 'e') { out += c === 'o' ? '(?:[' + LET.o + '][' + LET.e + ']|œ)' : '(?:[' + LET.a + '][' + LET.e + ']|æ)'; i++; }
      else if (LET[c]) out += '[' + LET[c] + ']';
      else if (/\s/.test(c)) { out += '\\s+'; while (/\s/.test(p[i + 1] || '')) i++; }
      else if (/['’ʼ]/.test(c)) out += "['’ʼ]";
      else if (/[-‐‑–]/.test(c)) out += '[-‐‑–]';
      else out += c.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
    }
    return out;
  }
  /* « taux de change » entre guillemets : expression exacte ; sinon chaque mot est cherché en début de mot, au singulier comme au pluriel */
  function lire(q) {
    var L = [];
    q = String(q || '').replace(/[«“”"]\s*([^«»“”"]+?)\s*[»“”"]/g, function (m, x) { L.push({ t: x, exact: true }); return ' '; });
    q.replace(/[«»“”"]/g, ' ').split(/\s+/).forEach(function (m) {
      m = m.replace(/^(?:l|d|j|m|n|s|t|c|qu|jusqu|lorsqu|puisqu)['’ʼ](?=.)/i, '').replace(/^[.,;:!?()]+|[.,;:!?()]+$/g, '');
      if (m && !L.some(function (x) { return plat(x.t) === plat(m); })) L.push({ t: m });
    });
    var utiles = L.filter(function (x) { return x.exact || VIDES.indexOf(' ' + plat(x.t) + ' ') < 0; });
    return (utiles.length ? utiles : L).map(function (x) {
      var p = plat(x.t), entier = x.exact || p.length <= 3 || /^[0-9.,]+$/.test(p), racine = !entier && p.length >= 5 ? x.t.replace(/[sx]$/i, '') : x.t;
      return { t: x.t, exact: !!x.exact, entier: entier, re: new RegExp(motif(racine) + (entier && !x.exact && /[a-z]$/.test(p) ? 's?' : ''), 'gi') };
    });
  }
  /* occurrences dans un texte : [début, fin, rang du mot cherché], dans l'ordre et sans chevauchement ; ce qui est entre \x01 et \x02 est une formule */
  function occurrences(texte, J) {
    var R = [];
    J.forEach(function (j, k) {
      var m; j.re.lastIndex = 0;
      while ((m = j.re.exec(texte))) {
        var a = m.index, b = a + m[0].length;
        if (!m[0]) { j.re.lastIndex++; continue; }
        if (a && MOT.test(texte[a - 1]) && MOT.test(texte[a])) { j.re.lastIndex = a + 1; continue; }
        if (j.entier) { if (b < texte.length && MOT.test(texte[b]) && MOT.test(texte[b - 1])) { j.re.lastIndex = a + 1; continue; } }
        else while (b < texte.length && MOT.test(texte[b])) b++;
        var o = texte.lastIndexOf('\x01', a);
        if (o >= 0 && texte.indexOf('\x02', o) >= a) { j.re.lastIndex = b; continue; }
        R.push([a, b, k]); j.re.lastIndex = b;
      }
    });
    R.sort(function (x, y) { return x[0] - y[0] || y[1] - x[1]; });
    return R.filter(function (x, i) { for (var h = i - 1; h >= 0 && h > i - 4; h--) if (R[h] && x[0] < R[h][1]) { R[i] = null; return false; } return true; });
  }

  /* ---------- surlignage dans la page d'arrivée ---------- */
  var BALISES = ' SCRIPT STYLE SVG NOSCRIPT BUTTON IFRAME NAV SELECT INPUT TEXTAREA TEMPLATE H1 ';
  var ECARTES = /(?:^|\s)(?:fil|qexp|probleme|figure-seule|minuteur|glos-pages|cc-barre|cc-pied|lettres|voisins|marquer|sur-page|fr-liens|saut|sr|appel|lien-ref|katex)(?:\s|$)/;
  var ETIQUETTES = /(?:^|\s)(?:n|qn|ann-doc-n|fr-date|pb-n|taf-s|taf-n|gb-lib|gb-titre|dn-n|gt-odd-n|gt-lettre)(?:\s|$)/, PORTEURS = /(?:^|\s)(?:g-crit|g-total|ann-resume)(?:\s|$)/;
  var BLOCS = ' P DIV LI UL OL DL DT DD H2 H3 H4 H5 H6 TABLE THEAD TBODY TR TD TH SECTION ARTICLE DETAILS SUMMARY FIGURE FIGCAPTION BLOCKQUOTE PRE HEADER FOOTER MAIN LABEL HR ';
  function noeuds(main) {
    var L = [], s = '', colle = false;
    function etiquette(e, cl) { return ETIQUETTES.test(cl) || e.tagName === 'B' || PORTEURS.test(e.parentNode.className || '') || (e.getAttribute('href') || '').indexOf('#appel') === 0; }
    (function aller(e) {
      for (var c = e.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) {
          if (!c.nodeValue) continue;
          if (colle && MOT.test(s.slice(-1)) && MOT.test(c.nodeValue[0])) s += ' ';
          colle = false; L.push([c, s.length]); s += c.nodeValue; }
        else if (c.nodeType === 1) {
          var g = c.tagName.toUpperCase(), cl = typeof c.className === 'string' ? c.className : '';
          if (BALISES.indexOf(' ' + g + ' ') >= 0 || c.id === 'bibliographie') continue;
          if (ECARTES.test(cl)) { s += ' '; continue; }
          var b = BLOCS.indexOf(' ' + g + ' ') >= 0;
          if (b) s += '\n'; else if (g === 'BR') s += ' ';
          aller(c);
          if (b) s += '\n'; else if (etiquette(c, cl)) colle = true;
        }
      }
    })(main);
    return [L, s];
  }
  function ouvrir(m) {
    for (var e = m.parentElement; e && e.tagName !== 'MAIN'; e = e.parentElement) {
      if (e.tagName === 'DETAILS') e.open = true;
      if (e.hidden) {
        var q = e.closest('.qrc'), b = q && e.classList.contains('qrc-corrige') && q.querySelector('[data-qrc-corrige]');
        if (b) b.click(); else e.hidden = false;
      }
    }
  }
  function surligner(q, rang, total) {
    var main = document.querySelector('main'); if (!main) return;
    var J = lire(q), N = noeuds(main), O = occurrences(N[1], J), M = [];
    if (!O.length) return;
    for (var k = O.length - 1, i = N[0].length - 1; k >= 0; k--) {
      var a = O[k][0], b = O[k][1], morceaux = [];
      while (i >= 0 && N[0][i][1] >= b) i--;
      for (var h = i; h >= 0; h--) {
        var n = N[0][h][0], d = N[0][h][1], f = d + n.nodeValue.length;
        if (f <= a) break;
        if (d >= b) continue;
        var x = Math.max(a, d) - d, y = Math.min(b, f) - d;
        if (y <= x) continue;
        var t = x ? n.splitText(x) : n; if (y - x < t.nodeValue.length) t.splitText(y - x);
        var mk = document.createElement('mark'); mk.className = 'trouve'; t.parentNode.insertBefore(mk, t); mk.appendChild(t); morceaux.unshift(mk);
      }
      M.unshift(morceaux);
    }
    var ici = 0;
    if (rang && total && total === M.length) ici = Math.min(rang, M.length) - 1;
    else if (location.hash) {
      var c = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (c) for (var z = 0; z < M.length; z++) if (c.contains(M[z][0]) || c.compareDocumentPosition(M[z][0]) & 4) { ici = Math.min(z + (rang && !total ? rang - 1 : 0), M.length - 1); break; }
    }
    var bar = document.createElement('div'); bar.className = 'trouve-barre'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Occurrences dans la page');
    bar.innerHTML = '<span class="trouve-n" aria-live="polite"></span><button type="button" data-d="-1" aria-label="Occurrence précédente">‹</button><button type="button" data-d="1" aria-label="Occurrence suivante">›</button><button type="button" data-fin aria-label="Effacer le surlignage">×</button>';
    document.body.appendChild(bar);
    function aller(doux) {
      M.forEach(function (L, j) { L.forEach(function (m) { m.classList.toggle('ici', j === ici); }); });
      var m = M[ici][0]; ouvrir(m);
      bar.firstChild.textContent = (ici + 1) + ' sur ' + M.length;
      var r = m.getBoundingClientRect();
      if (r.height || r.width) window.scrollTo({ top: Math.max(0, r.top + window.pageYOffset - window.innerHeight * 0.35), behavior: doux ? 'smooth' : 'auto' });
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-fin')) {
        M.forEach(function (L) { L.forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); }); });
        bar.remove();
        var u = new URL(location.href); ['cherche', 'o', 't'].forEach(function (k) { u.searchParams.delete(k); }); history.replaceState(null, '', u);
        return;
      }
      ici = (ici + +b.getAttribute('data-d') + M.length) % M.length; aller(true);
    });
    aller(false);
    /* figures et polices décalent la page pendant le chargement : l'occurrence est tenue en place, jusqu'au premier geste du lecteur */
    var fin = Date.now() + 4000, haut = document.body.scrollHeight, tenir = setInterval(function () {
      if (Date.now() > fin) return clearInterval(tenir);
      if (document.body.scrollHeight !== haut) { haut = document.body.scrollHeight; aller(false); }
    }, 80);
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (k) { window.addEventListener(k, function () { clearInterval(tenir); }, { once: true, passive: true }); });
    window.addEventListener('load', function () { if (Date.now() < fin) aller(false); });
  }
  window.PREPENA_TROUVER = { lire: lire, occurrences: occurrences, plat: plat, surligner: surligner };
})();

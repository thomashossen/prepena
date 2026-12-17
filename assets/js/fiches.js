/* Fiches imprimables (17 décembre 2026) : impression, interrogation de dix questions tirées au hasard, corrigés de la
   feuille de problèmes. Les questions viennent de window.PREPENA_QCM ({url: [{q, o, ok, e, m}]}) ; les réponses sont
   enregistrées dans « Ma progression » (window.PrepenaProgression, clef url#rang), comme sur les pages du cours. */
(function () {
  'use strict';
  var NB = '\u00a0';
  var RAC = document.body.getAttribute('data-racine') || '';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function melange(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lettre(i) { return String.fromCharCode(97 + i); }

  /* ---------- impression : corrigés ouverts le temps de l'impression ---------- */
  var ouverts = [];
  window.addEventListener('beforeprint', function () {
    ouverts = [];
    document.querySelectorAll('.fiche-imp details:not([open])').forEach(function (d) { d.open = true; ouverts.push(d); });
  });
  window.addEventListener('afterprint', function () { ouverts.forEach(function (d) { d.open = false; }); ouverts = []; });
  document.querySelectorAll('[data-imprimer]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });

  /* ---------- feuille de problèmes : ouvrir ou fermer tous les corrigés ---------- */
  document.querySelectorAll('[data-corriges]').forEach(function (b) {
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      document.querySelectorAll('.fiche-corr').forEach(function (d) { d.open = on; });
      b.setAttribute('aria-pressed', String(on));
      b.textContent = on ? 'Fermer tous les corrigés' : 'Ouvrir tous les corrigés';
    });
  });

  /* ---------- interrogation ---------- */
  var box = document.querySelector('.fiche-interro');
  if (!box || !window.PREPENA_QCM) return;
  var Q = window.PREPENA_QCM, chap = box.getAttribute('data-chap');
  var pages = {};
  ((window.PREPENA && window.PREPENA.pages) || []).forEach(function (p) { pages[p.u] = p; });
  var tout = [];
  Object.keys(Q).forEach(function (u) {
    if (u.indexOf(chap) !== 0) return;
    Q[u].forEach(function (q, i) { tout.push({ u: u, i: i }); });
  });
  var P = window.PrepenaProgression;

  function noter(k, juste) {
    if (!P) return;
    var p = P.lire(); p.qcm[k] = juste ? 1 : 0; P.ecrire(p);
  }
  function score() {
    var qs = box.querySelectorAll('.qcm'), rep = box.querySelectorAll('.qcm.repondu').length, ok = box.querySelectorAll('.qcm.juste').length;
    box.querySelector('.qcm-score').textContent = rep
      ? ok + ' juste' + (ok > 1 ? 's' : '') + ' sur ' + rep + (qs.length - rep ? ' (' + (qs.length - rep) + ' restante' + (qs.length - rep > 1 ? 's' : '') + ')' : '')
      : qs.length + NB + 'questions';
  }
  function tirage() {
    var choix = melange(tout).slice(0, 10);
    var h = [], r = [];
    choix.forEach(function (x, n) {
      var q = Q[x.u][x.i], pg = pages[x.u], ordre = melange(q.o.map(function (_, i) { return i; }));
      var justes = String(q.ok).split(',').map(Number);
      h.push('<div class="qcm' + (q.m ? ' multi' : '') + '" data-ok="' + esc(q.ok) + '" data-k="' + esc(x.u + '#' + x.i) + '">' +
        (pg ? '<p class="pg-quiz-src">' + esc(pg.i) + ' · <a href="' + RAC + pg.u + '">' + esc(pg.t) + '</a></p>' : '') +
        '<p class="qq"><span class="qn">' + (n + 1) + '</span>' + q.q + (q.m ? ' <span class="fiche-multi">(plusieurs réponses)</span>' : '') + '</p><div class="qopts">' +
        ordre.map(function (i, rang) {
          return '<button class="qopt" data-i="' + i + '" type="button"' + (q.m ? ' aria-pressed="false"' : '') + '><span class="fiche-l">' + lettre(rang) + ')</span> ' + q.o[i] + '</button>';
        }).join('') + '</div>' +
        (q.m ? '<p class="qcm-actions"><button class="lien-bouton" data-valider type="button">Valider</button></p>' : '') +
        '<div class="qexp" hidden>' + q.e + '</div></div>');
      var bonnes = ordre.map(function (i, rang) { return justes.indexOf(i) >= 0 ? lettre(rang) + ')' : null; }).filter(Boolean);
      r.push('<li><p><b>' + bonnes.join(', ') + '</b> ' + ordre.filter(function (i) { return justes.indexOf(i) >= 0; }).map(function (i) { return q.o[i]; }).join(' ; ') + '</p>' + q.e + '</li>');
    });
    box.querySelector('.fiche-qcm').innerHTML = h.join('');
    box.querySelector('.fiche-rep-liste').innerHTML = r.join('');
    brancher();
    score();
  }
  function brancher() {
    box.querySelectorAll('.qcm').forEach(function (q) {
      var exp = q.querySelector('.qexp'), opts = Array.prototype.slice.call(q.querySelectorAll('.qopt'));
      var justes = q.getAttribute('data-ok').split(',').map(Number), k = q.getAttribute('data-k');
      if (q.classList.contains('multi')) {
        opts.forEach(function (b) {
          b.addEventListener('click', function () {
            if (q.classList.contains('repondu')) return;
            var on = b.getAttribute('aria-pressed') !== 'true';
            b.setAttribute('aria-pressed', String(on)); b.classList.toggle('choisi', on);
          });
        });
        q.querySelector('[data-valider]').addEventListener('click', function () {
          if (q.classList.contains('repondu')) return;
          var choix = opts.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return Number(b.getAttribute('data-i')); });
          var juste = choix.length === justes.length && choix.every(function (i) { return justes.indexOf(i) >= 0; });
          q.classList.add('repondu', juste ? 'juste' : 'faux');
          opts.forEach(function (b) {
            var i = Number(b.getAttribute('data-i')), bon = justes.indexOf(i) >= 0, pris = choix.indexOf(i) >= 0;
            if (bon) b.classList.add('bon'); if (pris && !bon) b.classList.add('mauvais'); if (bon && !pris) b.classList.add('oubli');
            b.setAttribute('aria-disabled', 'true');
          });
          this.hidden = true; exp.hidden = false;
          exp.insertAdjacentHTML('afterbegin', '<p class="qverdict">' + (juste ? 'Juste.' : 'Pas tout à fait : les bonnes réponses sont en vert.') + '</p>');
          noter(k, juste); score();
        });
        return;
      }
      var ok = justes[0];
      opts.forEach(function (b) {
        b.addEventListener('click', function () {
          if (q.classList.contains('repondu')) return;
          var i = Number(b.getAttribute('data-i')), juste = i === ok;
          q.classList.add('repondu', juste ? 'juste' : 'faux');
          b.classList.add(juste ? 'bon' : 'mauvais');
          q.querySelector('.qopt[data-i="' + ok + '"]').classList.add('bon');
          opts.forEach(function (x) { x.setAttribute('aria-disabled', 'true'); });
          exp.hidden = false;
          exp.insertAdjacentHTML('afterbegin', '<p class="qverdict">' + (juste ? 'Juste.' : 'Non : la bonne réponse est en vert.') + '</p>');
          noter(k, juste); score();
        });
      });
    });
  }
  document.querySelectorAll('[data-tirage]').forEach(function (b) { b.addEventListener('click', function () { tirage(); window.scrollTo(0, box.offsetTop - 120); }); });
  tirage();
})();

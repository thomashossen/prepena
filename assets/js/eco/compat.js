/* Prép'ENA — compatibilité avec les scripts repris du site d'économétrie (entraînements, figures, questions). */
(function () {
  'use strict';
  var ECO = (window.ECO = window.ECO || {});
  ECO.EN = false;
  ECO.L = function (fr) { return fr; };
  ECO.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  ECO.randomSeed = function () { return String(10000 + Math.floor(Math.random() * 89990000)); };
  ECO.root = ECO.shared = document.body.getAttribute('data-racine') || '';

  /* Questions de compréhension (une bonne réponse par question, ou plusieurs avec validation) */
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  document.addEventListener('DOMContentLoaded', function () {
    $$('.comprehension').forEach(function (sec) {
      var qs = $$('.qcm', sec), score = sec.querySelector('.qcm-score');
      function maj() {
        var rep = qs.filter(function (q) { return q.classList.contains('repondu'); });
        var ok = rep.filter(function (q) { return q.classList.contains('juste'); }).length;
        var reste = qs.length - rep.length;
        if (score) score.textContent = !rep.length ? '' : ok + ' bonne' + (ok > 1 ? 's' : '') + ' réponse' + (ok > 1 ? 's' : '') + ' sur ' + rep.length + (reste ? ' (' + reste + ' restante' + (reste > 1 ? 's' : '') + ')' : '');
        if (window.PrepenaProgression) {
          var P = window.PrepenaProgression, p = P.lire(), page = (document.querySelector('main[data-page]') || {}).getAttribute ? document.querySelector('main[data-page]').getAttribute('data-page') : location.pathname;
          qs.forEach(function (q, i) { if (q.classList.contains('repondu')) p.qcm[page + '#' + i] = q.classList.contains('juste') ? 1 : 0; });
          P.ecrire(p);
        }
      }
      qs.forEach(function (q) {
        var exp = q.querySelector('.qexp');
        if (q.classList.contains('multi')) {
          var justes = q.getAttribute('data-ok').split(',').map(Number);
          $$('.qopt', q).forEach(function (b) {
            b.addEventListener('click', function () {
              if (q.classList.contains('repondu')) return;
              var on = b.getAttribute('aria-pressed') !== 'true';
              b.setAttribute('aria-pressed', String(on)); b.classList.toggle('choisi', on);
            });
          });
          var v = q.querySelector('[data-action="qcm-valider"]');
          if (v) v.addEventListener('click', function () {
            if (q.classList.contains('repondu')) return;
            var choix = $$('.qopt', q).map(function (b, i) { return b.getAttribute('aria-pressed') === 'true' ? i : -1; }).filter(function (i) { return i >= 0; });
            var juste = choix.length === justes.length && choix.every(function (i) { return justes.indexOf(i) >= 0; });
            q.classList.add('repondu', juste ? 'juste' : 'faux');
            $$('.qopt', q).forEach(function (b, i) {
              var bon = justes.indexOf(i) >= 0, pris = choix.indexOf(i) >= 0;
              if (bon) b.classList.add('bon'); if (pris && !bon) b.classList.add('mauvais'); if (bon && !pris) b.classList.add('oubli');
              b.setAttribute('aria-disabled', 'true');
            });
            v.hidden = true;
            exp.hidden = false;
            exp.insertAdjacentHTML('afterbegin', '<p class="qverdict">' + (juste ? 'Juste.' : 'Pas tout à fait : les bonnes réponses sont en vert, les réponses cochées à tort en rouge.') + '</p>');
            maj();
          });
          return;
        }
        var ok = Number(q.getAttribute('data-ok'));
        $$('.qopt', q).forEach(function (b) {
          b.addEventListener('click', function () {
            if (q.classList.contains('repondu')) return;
            var i = Number(b.getAttribute('data-i'));
            q.classList.add('repondu', i === ok ? 'juste' : 'faux');
            b.classList.add(i === ok ? 'bon' : 'mauvais');
            $$('.qopt', q)[ok].classList.add('bon');
            $$('.qopt', q).forEach(function (x) { x.setAttribute('aria-disabled', 'true'); });
            exp.hidden = false;
            exp.insertAdjacentHTML('afterbegin', '<p class="qverdict">' + (i === ok ? 'Juste.' : 'Non : la réponse choisie est en rouge, la bonne réponse en vert.') + '</p>');
            maj();
          });
        });
      });
      var rb = sec.querySelector('[data-action="qcm-reset"]');
      if (rb) rb.addEventListener('click', function () {
        qs.forEach(function (q) {
          q.classList.remove('repondu', 'juste', 'faux');
          $$('.qopt', q).forEach(function (x) { x.classList.remove('bon', 'mauvais', 'oubli', 'choisi'); x.removeAttribute('aria-disabled'); if (q.classList.contains('multi')) x.setAttribute('aria-pressed', 'false'); });
          var vb = q.querySelector('[data-action="qcm-valider"]'); if (vb) vb.hidden = false;
          var ex = q.querySelector('.qexp'); ex.hidden = true; var vd = ex.querySelector('.qverdict'); if (vd) vd.remove();
        });
        maj();
      });
    });
  });
})();

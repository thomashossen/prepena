/* Prép’ENA — annales : minuteur d’épreuve et grilles d’autoévaluation (enregistrées dans ce navigateur). */
(function () {
  'use strict';
  var CLE = 'prepena-grilles';
  function lire() { try { return JSON.parse(localStorage.getItem(CLE) || '{}'); } catch (e) { return {}; } }
  function ecrire(o) { try { localStorage.setItem(CLE, JSON.stringify(o)); } catch (e) { /* stockage indisponible */ } }
  function fr(x) { return String(x).replace('.', ','); }

  /* ---------- grilles ---------- */
  document.querySelectorAll('.grille').forEach(function (g) {
    var id = g.getAttribute('data-grille');
    var champs = g.querySelectorAll('input[type=range]');
    var total = g.querySelector('[data-total]');
    var memo = lire()[id] || [];
    function maj(sauver) {
      var t = 0, vals = [];
      champs.forEach(function (c) {
        var v = parseFloat(c.value) || 0;
        t += v; vals.push(v);
        c.nextElementSibling.textContent = fr(v);
        c.style.setProperty('--p', (100 * v / parseFloat(c.max)) + '%');
      });
      total.textContent = fr(Math.round(t * 2) / 2);
      if (sauver) { var o = lire(); o[id] = vals; ecrire(o); }
    }
    champs.forEach(function (c, i) {
      if (memo[i] != null) c.value = memo[i];
      c.addEventListener('input', function () { maj(true); });
    });
    var raz = g.querySelector('[data-raz]');
    if (raz) raz.addEventListener('click', function () {
      champs.forEach(function (c) { c.value = 0; });
      var o = lire(); delete o[id]; ecrire(o); maj(false);
    });
    maj(false);
  });

  /* ---------- dossier : tout déplier ---------- */
  document.querySelectorAll('[data-deplier]').forEach(function (b) {
    b.addEventListener('click', function () {
      var ds = b.closest('.ann-dossier').querySelectorAll('details.ann-doc');
      var ouvrir = Array.prototype.some.call(ds, function (d) { return !d.open; });
      ds.forEach(function (d) { d.open = ouvrir; });
      b.textContent = ouvrir ? 'Tout replier' : 'Tout déplier';
    });
  });

  /* ---------- minuteur ---------- */
  document.querySelectorAll('.minuteur').forEach(function (m) {
    var duree = parseInt(m.getAttribute('data-duree'), 10);
    var aff = m.querySelector('.m-temps');
    var go = m.querySelector('[data-m=go]');
    var raz = m.querySelector('[data-m=raz]');
    var reste = duree, fin = null, tic = null;
    function hms(s) {
      s = Math.max(0, Math.round(s));
      var h = Math.floor(s / 3600), mi = Math.floor((s % 3600) / 60), se = s % 60;
      return h + ':' + (mi < 10 ? '0' : '') + mi + ':' + (se < 10 ? '0' : '') + se;
    }
    function rendu() {
      aff.textContent = hms(reste);
      m.classList.toggle('m-fin', reste <= 0);
      m.classList.toggle('m-alerte', reste > 0 && reste <= 900);
    }
    function pas() {
      reste = (fin - Date.now()) / 1000;
      if (reste <= 0) { reste = 0; arreter(); go.textContent = 'Terminé'; go.disabled = true; }
      rendu();
    }
    function arreter() { if (tic) { clearInterval(tic); tic = null; } }
    go.addEventListener('click', function () {
      if (tic) { arreter(); go.textContent = 'Reprendre'; return; }
      fin = Date.now() + reste * 1000;
      tic = setInterval(pas, 500);
      go.textContent = 'Pause';
    });
    raz.addEventListener('click', function () {
      arreter(); reste = duree; go.textContent = 'Démarrer'; go.disabled = false; rendu();
    });
    rendu();
  });
})();
/* QCM : correction et score */
(function () {
  'use strict';
  document.querySelectorAll('form.qcm').forEach(function (f) {
    var qs = f.querySelectorAll('.qcm-q');
    var score = f.querySelector('.qcm-score');
    f.querySelector('[data-qcm-corriger]').addEventListener('click', function () {
      var bons = 0, rep = 0;
      qs.forEach(function (q) {
        var b = q.getAttribute('data-bonne');
        var choix = q.querySelector('input:checked');
        q.classList.remove('juste', 'faux');
        q.querySelectorAll('.qcm-opt').forEach(function (o) {
          o.classList.toggle('bonne', o.querySelector('input').value === b);
        });
        if (choix) {
          rep++;
          if (choix.value === b) { bons++; q.classList.add('juste'); } else q.classList.add('faux');
        }
      });
      score.textContent = bons + ' bonne' + (bons > 1 ? 's' : '') + ' réponse' + (bons > 1 ? 's' : '') + ' sur ' + qs.length + (rep < qs.length ? ' (' + (qs.length - rep) + ' sans réponse)' : '');
      f.classList.add('corrige');
    });
    f.querySelector('[data-qcm-raz]').addEventListener('click', function () {
      f.reset(); f.classList.remove('corrige'); score.textContent = '';
      qs.forEach(function (q) { q.classList.remove('juste', 'faux'); q.querySelectorAll('.qcm-opt').forEach(function (o) { o.classList.remove('bonne'); }); });
    });
  });
})();

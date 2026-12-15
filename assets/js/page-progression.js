/* Prép'ENA — page « Ma progression ». */
(function () {
  'use strict';
  var D = window.PREPENA || { pages: [], chapitres: [], qrc: [] };
  var P = window.PrepenaProgression;
  var el = document.getElementById('progression');
  if (!el || !P) return;
  var RAC = document.body.getAttribute('data-racine') || '';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rendre() {
    var p = P.lire();
    var h = [];
    var total = D.pages.length, lus = D.pages.filter(function (x) { return p.lus[x.u]; }).length;
    var qrcFaites = Object.keys(p.qrc).filter(function (k) { return p.qrc[k].score !== undefined; });
    h.push('<div class="carte-grille">');
    h.push('<div class="carte"><div class="num">' + lus + '</div><div class="t">pages lues sur ' + total + '</div></div>');
    h.push('<div class="carte"><div class="num">' + qrcFaites.length + '</div><div class="t">QRC autoévaluées sur ' + D.qrc.length + '</div></div>');
    h.push('</div>');
    h.push('<h2 style="font-family:var(--sans)">Par chapitre</h2><div class="tableau"><table><thead><tr><th>Chapitre</th><th>Pages lues</th><th>Avancement</th></tr></thead><tbody>');
    D.chapitres.forEach(function (c) {
      if (c.prepa) return;
      var ps = D.pages.filter(function (x) { return x.c === c.n; });
      var n = ps.filter(function (x) { return p.lus[x.u]; }).length;
      h.push('<tr><td><a href="' + RAC + c.u + '">' + c.n + '. ' + esc(c.t) + '</a></td><td>' + n + ' / ' + ps.length + '</td><td>' + Math.round(100 * n / ps.length) + ' %</td></tr>');
    });
    h.push('</tbody></table></div>');
    if (qrcFaites.length) {
      h.push('<h2 style="font-family:var(--sans)">Entraînements aux QRC</h2><ul class="liste-pages">');
      qrcFaites.forEach(function (k) {
        var q = D.qrc.filter(function (x) { return x.id === k; })[0];
        if (!q) return;
        h.push('<li><a href="' + RAC + q.url + '#' + q.id + '"><span class="n">' + p.qrc[k].score + '/' + p.qrc[k].sur + '</span>' + esc(q.titre) + '</a> <span class="etiquette">' + (p.qrc[k].d || '') + '</span></li>');
      });
      h.push('</ul>');
    }
    var recents = Object.keys(p.lus).sort(function (a, b) { return p.lus[b] < p.lus[a] ? -1 : 1; }).slice(0, 10);
    if (recents.length) {
      h.push('<h2 style="font-family:var(--sans)">Dernières pages lues</h2><ul class="liste-pages">');
      recents.forEach(function (u) {
        var pg = D.pages.filter(function (x) { return x.u === u; })[0];
        if (pg) h.push('<li><a href="' + RAC + u + '"><span class="n">' + pg.i + '</span>' + esc(pg.t) + '</a> <span class="etiquette">' + p.lus[u] + '</span></li>');
      });
      h.push('</ul>');
    }
    h.push('<p style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="b-filet" data-export>Exporter</button>' +
      '<label class="b-filet" style="display:inline-flex;align-items:center">Importer<input type="file" accept="application/json" data-import hidden></label>' +
      '<button type="button" class="b-filet" data-raz>Réinitialiser</button></p>');
    el.innerHTML = h.join('');
    el.querySelector('[data-export]').addEventListener('click', function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(P.lire(), null, 1)], { type: 'application/json' }));
      a.download = 'progression-prepena-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
    });
    el.querySelector('[data-import]').addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return;
      f.text().then(function (t) {
        try {
          var n = JSON.parse(t), p = P.lire();
          ['lus', 'qrc', 'qcm'].forEach(function (k) { p[k] = Object.assign({}, p[k] || {}, n[k] || {}); });
          P.ecrire(p); rendre();
        } catch (err) { alert('Fichier illisible.'); }
      });
    });
    var raz = el.querySelector('[data-raz]');
    raz.addEventListener('click', function () {
      if (raz.dataset.ok) { P.ecrire({}); rendre(); return; }
      raz.dataset.ok = '1'; raz.textContent = 'Confirmer la réinitialisation';
    });
  }
  rendre();
})();

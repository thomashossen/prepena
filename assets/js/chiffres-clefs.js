/* Prép'ENA — page « Chiffres clefs » : indispensables / tous, filtres (chapitre, concours, recherche),
   mode révision, copie de la phrase sourcée, fiche imprimable par thème. */
(function () {
  'use strict';
  var racine = document.documentElement;
  var cartes = [].slice.call(document.querySelectorAll('.cc-carte'));
  var themes = [].slice.call(document.querySelectorAll('.cc-theme'));
  if (!cartes.length) return;
  function sansAccent(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  cartes.forEach(function (c) { c._q = sansAccent(c.getAttribute('data-q') || ''); });
  var etat = { vue: document.querySelector('.cc-bascule') ? 'ess' : 'tout', q: '', ch: '', conc: false, rev: false };
  var pagesConcours = null;

  // concours choisi dans « Ma progression »
  try {
    var P = window.PrepenaProgression, C = window.PREPENA_CONCOURS || [];
    var p = P && P.lire ? P.lire() : null;
    var c = p && p.concours ? C.filter(function (x) { return x.id === p.concours; })[0] : null;
    if (c) {
      pagesConcours = {};
      (c.themes || []).forEach(function (t) { (t.p || []).forEach(function (id) { pagesConcours[id] = 1; }); });
      document.getElementById('cc-conc-t').textContent = 'Programme du concours : ' + (c.court || c.nom);
      document.getElementById('cc-conc-l').hidden = false;
    }
  } catch (e) { /* stockage indisponible */ }

  function visible(c) {
    if (etat.vue === 'ess' && c.getAttribute('data-ess') !== '1') return false;
    if (etat.ch && c.getAttribute('data-ch') !== etat.ch) return false;
    if (etat.conc && pagesConcours && !pagesConcours[c.getAttribute('data-p')]) return false;
    if (etat.q) {
      var mots = sansAccent(etat.q).split(/\s+/).filter(Boolean);
      for (var i = 0; i < mots.length; i++) if (c._q.indexOf(mots[i]) < 0) return false;
    }
    return true;
  }
  function appliquer() {
    var total = 0;
    cartes.forEach(function (c) { var v = visible(c); c.hidden = !v; if (v) total++; });
    themes.forEach(function (s) {
      var n = s.querySelectorAll('.cc-carte:not([hidden])').length;
      s.hidden = !n;
      var a = document.querySelector('.cc-themes a[data-theme="' + s.getAttribute('data-theme') + '"]');
      if (a) a.classList.toggle('vide', !n);
    });
    document.getElementById('cc-vide').hidden = total > 0;
    racine.classList.toggle('cc-revision', etat.rev);
  }
  function vue(v) {
    etat.vue = v;
    document.querySelectorAll('.cc-bascule button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vue') === v ? 'true' : 'false'); });
  }
  document.querySelectorAll('.cc-bascule button').forEach(function (b) {
    b.addEventListener('click', function () { vue(b.getAttribute('data-vue')); appliquer(); });
  });
  var q = document.getElementById('cc-q');
  q.addEventListener('input', function () {
    etat.q = q.value.trim();
    if (etat.q && etat.vue === 'ess') vue('tout');   // la recherche porte sur tous les chiffres
    appliquer();
  });
  var sel = document.getElementById('cc-ch');
  if (sel) sel.addEventListener('change', function () { etat.ch = sel.value; appliquer(); });
  var conc = document.getElementById('cc-conc');
  conc.addEventListener('change', function () { etat.conc = conc.checked; appliquer(); });
  var rev = document.getElementById('cc-rev');
  rev.addEventListener('change', function () {
    etat.rev = rev.checked;
    cartes.forEach(function (c) { c.classList.remove('vu'); });
    appliquer();
  });
  cartes.forEach(function (c) {
    c.querySelector('.cc-voir').addEventListener('click', function () { c.classList.add('vu'); });
    var bt = c.querySelector('.cc-copier');
    if (bt) bt.addEventListener('click', function () {
      var t = c.querySelector('.cc-txt').textContent.replace(/\s+/g, ' ').trim();
      function ok() { bt.textContent = 'Phrase copiée'; bt.classList.add('ok'); setTimeout(function () { bt.textContent = 'Copier la phrase'; bt.classList.remove('ok'); }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () { secours(t); ok(); });
      else { secours(t); ok(); }
    });
  });
  function secours(t) {
    var z = document.createElement('textarea'); z.value = t; z.style.position = 'fixed'; z.style.opacity = '0';
    document.body.appendChild(z); z.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(z);
  }
  // fiche imprimable d'un thème : tous ses chiffres, sans filtres
  document.querySelectorAll('.cc-imp').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = b.closest('.cc-theme');
      racine.classList.add('cc-imp-mode'); s.classList.add('imp-sel');
      window.print();
    });
  });
  window.addEventListener('afterprint', function () {
    racine.classList.remove('cc-imp-mode');
    themes.forEach(function (s) { s.classList.remove('imp-sel'); });
  });

  // paramètres d'adresse : ?ch=5 (depuis l'encadré d'un chapitre), #c-… (lien vers un chiffre)
  var prm = new URLSearchParams(location.search);
  if (sel && prm.get('ch') && sel.querySelector('option[value="' + prm.get('ch') + '"]')) { sel.value = prm.get('ch'); etat.ch = sel.value; vue('tout'); }
  var cible = location.hash && document.getElementById(location.hash.slice(1));
  if (cible && cible.classList.contains('cc-carte') && cible.getAttribute('data-ess') !== '1') vue('tout');
  appliquer();
  if (cible && cible.classList.contains('cc-carte')) { cible.classList.add('cible'); setTimeout(function () { cible.scrollIntoView(); }, 60); }
})();

/* Prép’ENA — listes des annales et des QRC : barre fixe (concours ou chapitres) et filtre par thématique. */
(function () {
  'use strict';
  var barre = document.querySelector('.ann-barre');
  if (!barre) return;
  var racine = document.documentElement;
  var puces = barre.querySelector('.ann-chips');
  var liens = Array.prototype.slice.call(puces.querySelectorAll('a'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.ann-concours'));
  var choix = barre.querySelector('#ann-theme');
  var compte = barre.querySelector('.ann-compte');
  var sujets = Array.prototype.slice.call(document.querySelectorAll('.ann-s, .qrc-s'));
  var nom = barre.getAttribute('data-nom') || 'question';
  barre.querySelector('.ann-filtre').hidden = false;

  function hauteur() { racine.style.setProperty('--ann-h', barre.offsetHeight + 'px'); }

  /* ---------- filtre ---------- */
  function filtrer() {
    var t = choix.value, n = 0;
    sujets.forEach(function (s) {
      s.hidden = !!t && (' ' + (s.getAttribute('data-t') || '') + ' ').indexOf(' ' + t + ' ') < 0;
      if (!s.hidden) n += 1;
    });
    sections.forEach(function (sec) {
      var reste = 0;
      sec.querySelectorAll('.ann-liste > li, .qrc-s').forEach(function (li) {
        if (!li.classList.contains('qrc-s')) li.hidden = !li.querySelector('.ann-s:not([hidden])');
        if (!li.hidden) reste += 1;
      });
      sec.hidden = !reste;
      liens.forEach(function (a) {
        if (a.getAttribute('href') !== '#' + sec.id) return;
        a.classList.toggle('vide', !reste);
        if (reste) a.removeAttribute('aria-disabled'); else a.setAttribute('aria-disabled', 'true');
      });
    });
    compte.textContent = n + ' ' + nom + (n > 1 ? 's' : '');
    choix.classList.toggle('actif', !!t);
  }
  function memoriser() {
    var u = new URL(location.href);
    if (choix.value) u.searchParams.set('theme', choix.value); else u.searchParams.delete('theme');
    try { history.replaceState(null, '', u.pathname + u.search); } catch (e) { /* page ouverte depuis un fichier */ }
  }
  choix.addEventListener('change', function () {
    var fixe = barre.getBoundingClientRect().top <= parseFloat(getComputedStyle(barre).top) + 1;
    filtrer(); memoriser();
    var premiere = sections.filter(function (s) { return !s.hidden; })[0];
    if (fixe && premiere) premiere.scrollIntoView();   // la liste a changé : on repart de son début
    suivre();
  });

  /* ---------- concours en cours de lecture ---------- */
  var actif = null;
  function suivre() {
    var bas = barre.getBoundingClientRect().bottom + 24, vues = sections.filter(function (s) { return !s.hidden; }), cur = null;
    vues.forEach(function (s) { if (s.getBoundingClientRect().top <= bas) cur = s; });
    var fin = innerHeight + Math.ceil(scrollY) >= racine.scrollHeight - 2;
    if (fin && scrollY > 0 && vues.length) cur = vues[vues.length - 1];
    var id = cur ? cur.id : null;
    if (id === actif) return;
    actif = id;
    liens.forEach(function (a) {
      var oui = a.getAttribute('href') === '#' + id;
      a.classList.toggle('actif', oui);
      if (oui) {
        a.setAttribute('aria-current', 'true');
        puces.scrollTo({ left: a.offsetLeft - (puces.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
      } else a.removeAttribute('aria-current');
    });
  }
  liens.forEach(function (a) {
    a.addEventListener('click', function (e) { if (a.classList.contains('vide')) e.preventDefault(); });
  });

  var voulu = new URL(location.href).searchParams.get('theme');
  if (voulu && choix.querySelector('option[value="' + voulu.replace(/[^a-z]/g, '') + '"]')) choix.value = voulu;
  filtrer(); hauteur(); suivre();
  if (location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView();
  addEventListener('scroll', function () { requestAnimationFrame(suivre); }, { passive: true });
  addEventListener('resize', function () { hauteur(); suivre(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(hauteur);
})();

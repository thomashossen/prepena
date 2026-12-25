/* Plan du site : mémorise la profondeur choisie (localStorage) et l'accepte dans l'adresse (?prof=3, 4 ou 5). */
(function () {
  var radios = document.querySelectorAll('input[name="plan-prof"]');
  if (!radios.length) return;
  var cle = 'prepena-plan-prof';
  function choisir(v) {
    for (var i = 0; i < radios.length; i++) radios[i].checked = (radios[i].value === v);
  }
  var v = null;
  try { v = new URLSearchParams(location.search).get('prof'); } catch (e) {}
  if (!/^[345]$/.test(v || '')) { try { v = localStorage.getItem(cle); } catch (e) { v = null; } }
  if (/^[345]$/.test(v || '')) choisir(v);
  for (var i = 0; i < radios.length; i++) {
    radios[i].addEventListener('change', function () {
      try { localStorage.setItem(cle, this.value); } catch (e) {}
      try {
        var u = new URL(location.href);
        u.searchParams.set('prof', this.value);
        history.replaceState(null, '', u);
      } catch (e) {}
    });
  }
})();

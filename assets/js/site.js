/* Prép'ENA — comportements communs : menu, recherche, glossaire, progression, QRC. */
(function () {
  'use strict';
  /* hauteur réelle de la barre d'en-tête (éléments collants placés juste dessous) */
  (function () {
    var barre = document.querySelector('.barre');
    if (!barre) return;
    function maj() { document.documentElement.style.setProperty('--barre-h', barre.getBoundingClientRect().height + 'px'); }
    maj(); window.addEventListener('resize', maj);
    if (window.ResizeObserver) new ResizeObserver(maj).observe(barre);   // la hauteur change encore quand les polices arrivent
  })();
  var D = window.PREPENA || { pages: [], chapitres: [], qrc: [], auteurs: [] };
  var G = window.PREPENA_GLOSSAIRE || {};
  var RAC = document.body.getAttribute('data-racine') || '';
  var CLEF = 'prepena-progression';
  var NB = ' ';

  /* ---------- progression (localStorage) ---------- */
  function lire() {
    try { return JSON.parse(localStorage.getItem(CLEF)) || {}; } catch (e) { return {}; }
  }
  function ecrire(p) { try { localStorage.setItem(CLEF, JSON.stringify(p)); } catch (e) { } }
  function prog() { var p = lire(); p.lus = p.lus || {}; p.qrc = p.qrc || {}; p.qcm = p.qcm || {}; return p; }
  window.PrepenaProgression = { lire: prog, ecrire: ecrire };

  var main = document.querySelector('main[data-page]');
  var pageUrl = main ? main.getAttribute('data-page') : null;

  function majPlan() {
    var p = prog();
    document.querySelectorAll('[data-url]').forEach(function (a) {
      if (p.lus[a.getAttribute('data-url')]) a.classList.add('lu');
    });
    D.chapitres.forEach(function (c) {
      var ps = D.pages.filter(function (x) { return x.c === c.n; });
      if (!ps.length) return;
      var n = ps.filter(function (x) { return p.lus[x.u]; }).length;
      var pct = Math.round(100 * n / ps.length);
      document.querySelectorAll('[data-chapitre="' + c.n + '"] [data-pct], [data-pct-chap="' + c.n + '"]').forEach(function (el) { el.textContent = pct; });
      document.querySelectorAll('.ac-col [data-chapitre="' + c.n + '"]').forEach(function (el) {
        el.style.setProperty('--lu', pct + '%'); el.querySelector('.ac-lu').hidden = !pct; el.querySelector('.ac-n').hidden = !!pct;
      });
      document.querySelectorAll('.bandeau-prog[data-chapitre="' + c.n + '"] .jauge > div').forEach(function (el) { el.style.width = pct + '%'; });
    });
  }

  function marquer(lu) {
    if (!pageUrl) return;
    var p = prog();
    if (lu) p.lus[pageUrl] = new Date().toISOString().slice(0, 10); else delete p.lus[pageUrl];
    ecrire(p);
    var b = document.querySelector('[data-marquer]');
    if (b) { b.setAttribute('aria-pressed', lu ? 'true' : 'false'); b.textContent = lu ? 'Page lue ✓' : 'Marquer comme lue'; }
    majPlan();
  }
  if (pageUrl) {
    var p0 = prog();
    p0.derniere = { u: pageUrl, d: Date.now() };
    ecrire(p0);
    var bm = document.querySelector('[data-marquer]');
    if (bm) {
      if (p0.lus[pageUrl]) { bm.setAttribute('aria-pressed', 'true'); bm.textContent = 'Page lue ✓'; }
      bm.addEventListener('click', function () { marquer(bm.getAttribute('aria-pressed') !== 'true'); });
      // lecture complète : fin de page visible deux secondes
      var minuterie = null;
      if ('IntersectionObserver' in window && D.pages.some(function (x) { return x.u === pageUrl; })) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) { minuterie = setTimeout(function () { if (!prog().lus[pageUrl]) marquer(true); }, 2000); }
            else clearTimeout(minuterie);
          });
        }).observe(bm);
      }
    }
  }
  majPlan();

  /* ---------- reprendre la lecture (accueil) ---------- */
  var rep = document.getElementById('reprendre');
  if (rep) {
    var dp = prog().derniere;
    var pg = dp && D.pages.filter(function (x) { return x.u === dp.u; })[0];
    if (pg) rep.innerHTML = '<p style="font-family:var(--sans)"><a class="b-filet" style="display:inline-block" href="' + RAC + pg.u + '">Reprendre la lecture : ' + pg.i + ' ' + pg.t + '</a></p>';
  }

  /* ---------- menu (téléphone) ---------- */
  var plan = document.getElementById('plan');
  var bmenu = document.querySelector('.btn-menu');
  if (plan && bmenu) {
    bmenu.hidden = false;
    bmenu.addEventListener('click', function () {
      var o = plan.classList.toggle('ouvert');
      bmenu.setAttribute('aria-expanded', o ? 'true' : 'false');
      if (o) plan.scrollIntoView({ block: 'start' });
    });
  }

  /* ---------- sur cette page : partie courante ---------- */
  var liens = document.querySelectorAll('.sur-page a[href^="#"]');
  if (liens.length && 'IntersectionObserver' in window) {
    var cibles = [];
    liens.forEach(function (a) { var t = document.getElementById(a.getAttribute('href').slice(1)); if (t) cibles.push([t, a]); });
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          liens.forEach(function (a) { a.classList.remove('actif'); });
          cibles.forEach(function (c) { if (c[0] === e.target) c[1].classList.add('actif'); });
        }
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    cibles.forEach(function (c) { obs.observe(c[0]); });
  }

  /* ---------- filtres de liste ---------- */
  document.querySelectorAll('[data-filtre]').forEach(function (inp) {
    var sel = inp.getAttribute('data-filtre');
    inp.addEventListener('input', function () {
      var q = norm(inp.value);
      document.querySelectorAll(sel).forEach(function (el) {
        el.style.display = !q || norm(el.textContent).indexOf(q) >= 0 ? '' : 'none';
      });
      document.querySelectorAll('.groupe-lettre').forEach(function (g) {
        var vis = Array.prototype.some.call(g.querySelectorAll(sel), function (el) { return el.style.display !== 'none'; });
        g.style.display = vis ? '' : 'none';
      });
    });
  });
  function simple(s) { return norm(s); }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  /* ---------- infobulles du glossaire ---------- */
  var bulle = null, ouverte = 0, touche = 0;
  /* sur téléphone, un appui simule un survol, puis la sortie du survol : cette sortie ne doit pas refermer la définition */
  document.addEventListener('touchstart', function () { touche = Date.now(); }, { passive: true, capture: true });
  function auDoigt() { return Date.now() - touche < 1500; }
  function fermerBulle() { if (bulle) { bulle.remove(); bulle = null; } }
  var minuterie = null;
  function montrerBulle(el, g) {
    clearTimeout(minuterie);
    if (bulle && bulle.cible === el) return;
    fermerBulle();
    ouverte = Date.now();
    bulle = document.createElement('div');
    bulle.className = 'bulle';
    bulle.setAttribute('role', 'tooltip');
    bulle.cible = el;
    bulle.innerHTML = '<b></b><div></div><p class="bulle-liens"></p>';
    bulle.querySelector('b').textContent = g.t;
    bulle.querySelector('div').textContent = g.d;
    var pl = bulle.querySelector('.bulle-liens');
    function lien(href, txt) { var a = document.createElement('a'); a.href = href; a.textContent = txt; if (pl.childNodes.length) pl.appendChild(document.createTextNode(' · ')); pl.appendChild(a); }
    if (g.u && g.u !== pageUrl) lien(RAC + g.u, 'Voir dans le cours');
    lien(RAC + 'glossaire.html' + (g.a ? '#' + g.a : ''), 'Glossaire');
    bulle.addEventListener('mouseenter', function () { clearTimeout(minuterie); });
    bulle.addEventListener('mouseleave', function () { if (!auDoigt()) minuterie = setTimeout(fermerBulle, 250); });
    document.body.appendChild(bulle);
    var r = el.getBoundingClientRect();
    var larg = document.documentElement.clientWidth;
    var x = Math.min(window.scrollX + r.left, window.scrollX + larg - bulle.offsetWidth - 10);
    bulle.style.left = Math.max(window.scrollX + 8, x) + 'px';
    var haut = bulle.offsetHeight;
    var y = (r.bottom + 6 + haut > window.innerHeight && r.top - 6 - haut > 0) ? r.top - 6 - haut : r.bottom + 6;
    bulle.style.top = (window.scrollY + y) + 'px';
  }
  /* première occurrence, dans la page, de chaque notion du glossaire que le texte ne met pas déjà en valeur */
  function racineMot(w) {
    w = w.toLowerCase();
    if (EN) return /[^aeious]ies$/.test(w) && w.length > 4 ? w.slice(0, -3) + 'y' : (w.length > 3 && /[^sui]s$/.test(w) ? w.slice(0, -1) : w);
    if (/eaux$/.test(w)) return w.slice(0, -1);
    if (/aux$/.test(w) && w.length > 4) return w.slice(0, -3) + 'al';
    return w.length > 3 ? w.replace(/[sx]$/, '') : w;
  }
  function motsDe(t) {
    var l = [], m, rx = /[0-9A-Za-zÀ-ÖØ-öø-ÿŒœ]+/g;
    while ((m = rx.exec(t))) l.push({ m: m[0], a: m.index, b: m.index + m[0].length });
    return l;
  }
  var EN = document.documentElement.lang === 'en';
  function souligner() {
    var zones = document.querySelectorAll('.prose, .corrige-texte');
    if (!zones.length) return;
    var chap = (/chapitre-\d/.exec(pageUrl || '') || [''])[0], formes = {}, sigles = {}, vus = {}, cle, longueur = 1;
    function forme(t, k) {
      var l = motsDe(t);
      if (!l.length || l.length > 8 || /[α-ω]/.test(t)) return;      // « β-convergence » n'est pas « convergence »
      if (l.length === 1 && /^[A-Z0-9]{2,7}$/.test(t)) { sigles[t] = sigles[t] || k; return; }
      if (l.length === 1 && t.length < 4) return;
      var f = l.map(function (x) { return racineMot(x.m); }).join(' ');
      if (!formes.hasOwnProperty(f)) { formes[f] = k; longueur = Math.max(longueur, l.length); }
    }
    function initiales(t, s) {      // « Conseil des gouverneurs (BCE) » : la parenthèse n'est pas le sigle de la notion
      var l = motsDe(t).map(function (x) { return x.m.normalize('NFD').charAt(0).toUpperCase(); }).join('');
      return l.indexOf(s.charAt(0)) >= 0 && l.indexOf(s.charAt(s.length - 1)) >= 0;
    }
    var chemin = pageUrl || decodeURIComponent(location.pathname), ici = (/([^\/]*)\.html/.exec(chemin) || ['', ''])[1], num = /chapitre-(\d)\//.exec(chemin);      // fiches et annales n'ont pas de data-page
    if (num && !/^\d-/.test(ici)) ici = num[1] + '-' + ici;
    for (cle in G) {
      var g = G[cle];
      var ou = Math.max(g.x === 1 ? 3 : g.x || 0, EN && g.e ? (g.e === 1 ? 3 : 2) : 0);      // 3 : jamais ; 2 : dans le chapitre de la notion
      if (ou === 3 || (ou === 2 && (!chap || g.u.indexOf(chap + '/') < 0))) continue;
      var par = /^(.*?)\s*\(([^)]*)\)$/.exec(g.t);
      forme(par ? par[1] : g.t, cle);
      if (par && /^[A-Z][A-Z0-9]{1,6}$/.test(par[2]) && initiales(par[1], par[2])) forme(par[2], cle);
      if (!EN && !/[()]/.test(cle) && !(cle.length < 8 && g.t.indexOf(cle.toUpperCase()) >= 0)) forme(cle, cle);
    }
    document.querySelectorAll('strong.terme').forEach(function (x) { var y = G[x.getAttribute('data-terme')]; if (y) vus[y.a] = 1; });
    var hors = 'a,button,select,label,code,.terme,.katex,.biblio,.comprehension,.probleme,.demo,.corrige,.exercice,figure,table,.tableau,.formule,.timbre,.bloc-lab,.bloc-titre,h1,h2,h3,h4,h5,.appel,sup';
    zones.forEach(function (z) {
      z.querySelectorAll('p, li, dd').forEach(function (p) {
        if (p.closest('.biblio,.comprehension,.probleme,.demo,.exercice,.timbre,figure,table')) return;
        if (p.querySelector('p, li')) return;
        var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), n, l = [], tout = '';      // tout : texte du paragraphe, où l'on lit le contexte d'un mot en italique
        while ((n = w.nextNode())) { if (n.nodeValue.length > 3 && !(n.parentNode !== p && n.parentNode.closest(hors) && p.contains(n.parentNode.closest(hors)))) l.push({ n: n, o: tout.length }); tout += n.nodeValue; }
        l.forEach(function (y) {
          var noeud = y.n, t = noeud.nodeValue, mots = motsDe(t), i = 0, trouves = [];
          var gras = noeud.parentNode.closest && noeud.parentNode.closest('strong, b');
          while (i < mots.length) {
            var k = null, j, f = '', bout = i;
            if (sigles.hasOwnProperty(mots[i].m)) k = sigles[mots[i].m];
            for (j = i; j < mots.length && j < i + longueur; j++) {
              if (j > i && !/^[ \u00a0\u202f'’\-\u2011]$/.test(t.slice(mots[j - 1].b, mots[j].a))) break;
              f += (j > i ? ' ' : '') + racineMot(mots[j].m);
              if (formes.hasOwnProperty(f)) { k = formes[f]; bout = j; }
            }
            if (k !== null && gras && t.trim() !== t.slice(mots[i].a, mots[bout].b)) k = null;      // « convergence des prix » en gras : pas de demi-soulignement
            if (k !== null) {
              var id = G[k].a;
              if (!vus[id] && !(G[k].h && new RegExp(G[k].h).test(ici + ' ' + tout.slice(Math.max(0, y.o + mots[i].a - 25), y.o + mots[i].a) + '[' + t.slice(mots[i].a, mots[bout].b) + ']' + tout.slice(y.o + mots[bout].b, y.o + mots[bout].b + 25)))) { vus[id] = 1; trouves.push({ a: mots[i].a, b: mots[bout].b, k: k }); }
              i = bout + 1;
            } else i += 1;
          }
          for (i = trouves.length - 1; i >= 0; i--) {      // de la fin vers le début : les positions restent justes
            var x = trouves[i], reste = noeud.splitText(x.a);
            reste.splitText(x.b - x.a);
            var s = document.createElement('span');
            s.className = 'terme terme-auto';
            s.setAttribute('data-terme', x.k);
            reste.parentNode.replaceChild(s, reste);
            s.appendChild(reste);
          }
        });
      });
    });
  }
  souligner();
  document.querySelectorAll('strong.terme, span.terme-auto, a.notion[data-terme]').forEach(function (el) {
    var g = G[el.getAttribute('data-terme')];
    if (!g) { el.classList.remove('terme'); return; }
    var bouton = el.tagName !== 'A';
    if (el.tagName === 'STRONG') { el.setAttribute('tabindex', '0'); }
    el.addEventListener('mouseenter', function () { montrerBulle(el, g); });
    el.addEventListener('focus', function () { montrerBulle(el, g); });
    el.addEventListener('mouseleave', function () { if (!auDoigt()) minuterie = setTimeout(function () { if (bulle && !bulle.matches(':hover')) fermerBulle(); }, 250); });
    el.addEventListener('blur', function () { minuterie = setTimeout(function () { if (bulle && !bulle.contains(document.activeElement)) fermerBulle(); }, 200); });
    /* au toucher, le navigateur simule d'abord un survol, qui ouvre la définition : le clic qui suit ne doit pas la refermer */
    if (bouton) el.addEventListener('click', function (e) { e.stopPropagation(); if (bulle && bulle.cible === el) { if (Date.now() - ouverte > 600) fermerBulle(); } else montrerBulle(el, g); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermerBulle(); });

  /* ---------- aperçu des références : survol d'une citation auteur-date ---------- */
  function montrerRef(el, cible) {
    clearTimeout(minuterie);
    if (bulle && bulle.cible === el) return;
    fermerBulle();
    bulle = document.createElement('div');
    bulle.className = 'bulle bulle-ref';
    bulle.setAttribute('role', 'tooltip');
    bulle.cible = el;
    var copie = cible.cloneNode(true);
    copie.removeAttribute('id');
    bulle.appendChild(copie);
    bulle.addEventListener('mouseenter', function () { clearTimeout(minuterie); });
    bulle.addEventListener('mouseleave', function () { if (!auDoigt()) minuterie = setTimeout(fermerBulle, 250); });
    document.body.appendChild(bulle);
    var r = el.getBoundingClientRect();
    var larg = document.documentElement.clientWidth;
    var x = Math.min(window.scrollX + r.left, window.scrollX + larg - bulle.offsetWidth - 10);
    bulle.style.left = Math.max(window.scrollX + 8, x) + 'px';
    var haut = bulle.offsetHeight;
    var y = (r.bottom + 6 + haut > window.innerHeight && r.top - 6 - haut > 0) ? r.top - 6 - haut : r.bottom + 6;
    bulle.style.top = (window.scrollY + y) + 'px';
  }
  document.querySelectorAll('a.cite[href^="#"], sup.appel a[href^="#"]').forEach(function (el) {
    var id = decodeURIComponent(el.getAttribute('href').slice(1));
    var cible = document.getElementById(id);
    if (!cible) return;
    el.addEventListener('mouseenter', function () { montrerRef(el, cible); });
    el.addEventListener('focus', function () { montrerRef(el, cible); });
    el.addEventListener('mouseleave', function () { if (!auDoigt()) minuterie = setTimeout(function () { if (bulle && !bulle.matches(':hover')) fermerBulle(); }, 250); });
    el.addEventListener('blur', function () { minuterie = setTimeout(fermerBulle, 200); });
    el.addEventListener('click', function () {
      /* corrigé replié : on l'ouvre avant de descendre à la référence */
      var d = cible.closest('details');
      if (d && !d.open) d.open = true;
    });
  });
  document.addEventListener('click', function (e) { if (bulle && !bulle.contains(e.target)) fermerBulle(); });

  /* ---------- fenêtres ---------- */
  function fenetre(html, onClose) {
    document.querySelectorAll('.voile').forEach(function (w) { if (w.fermer) w.fermer(); else w.remove(); });
    var v = document.createElement('div');
    v.className = 'voile';
    v.innerHTML = '<div class="fenetre" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(v);
    function fermer() { v.remove(); document.removeEventListener('keydown', esc); if (onClose) onClose(); }
    function esc(e) { if (e.key === 'Escape') fermer(); }
    v.addEventListener('click', function (e) { if (e.target === v) fermer(); });
    document.addEventListener('keydown', esc);
    v.fermer = fermer;
    return v;
  }

  /* ---------- recherche ---------- */
  function recherche() {
    var ouverte = document.querySelector('.voile.voile-recherche');
    if (ouverte) { var champ = ouverte.querySelector('input'); champ.focus(); champ.select(); return; }
    var v = fenetre('<label class="saut" for="rq">Rechercher</label><input id="rq" type="search" placeholder="Rechercher une page, une notion, un auteur, une QRC, une figure" autocomplete="off"><ul class="resultats"></ul><a class="r-texte" href="#">Recherche approfondie dans tout le texte</a>');
    v.classList.add('voile-recherche');
    var inp = v.querySelector('input'), ul = v.querySelector('ul'), prof = v.querySelector('.r-texte');
    /* recherche dans le texte intégral (25 décembre 2026) : lien au bas de la fenêtre, ou touche Entrée */
    function approfondir() { prof.href = RAC + 'recherche.html' + (inp.value.trim() ? '?q=' + encodeURIComponent(inp.value.trim()) : ''); }
    approfondir(); inp.addEventListener('input', approfondir);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); location.href = prof.href; } });
    inp.focus();
    function norm(s) { return simple(String(s || '').replace(/[œŒ]/g, 'oe')); }
    /* un mot de quatre lettres ou moins est cherché en début de mot (« ISIN » ne trouve pas « voisin »), un mot plus long partout */
    function rang(k, m) { var i = k.search(new RegExp('(?:^|[^a-z0-9])' + m.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'))); return i > 0 ? i + 1 : i === 0 && k.indexOf(m) !== 0 ? 1 : i < 0 && m.length > 4 ? k.indexOf(m) : i; }
    var idx = [];
    D.pages.forEach(function (p) { idx.push({ t: p.t, n: p.i, u: p.u, s: p.p.join(' · '), k: norm(p.i + ' ' + p.t + ' ' + p.p.join(' ')) }); });
    D.qrc.forEach(function (q) { idx.push({ t: q.titre, n: 'QRC', u: q.url + '#' + q.id, s: 'Question à réponse courte · ' + q.page, k: norm(q.titre) }); });
    D.auteurs.forEach(function (a) { idx.push({ t: a.n, n: 'Auteur', u: a.u, s: a.d, k: norm(a.n) }); });
    (D.annales || []).forEach(function (a) { idx.push({ t: a.t, n: 'Annale', u: a.u, s: a.c, k: norm(a.t + ' ' + a.c) }); });
    Object.keys(G).forEach(function (k) { idx.push({ t: G[k].t, n: 'Notion', u: G[k].u, s: G[k].d.slice(0, 120) + '…', k: norm(G[k].t) }); });
    /* figures et tableaux numérotés du cours (17 décembre 2026) : index chargé à la première recherche */
    function ajouterFigures() {
      var titres = {}; D.pages.forEach(function (p) { titres[p.u] = p.i + ' ' + p.t; });
      (window.PREPENA_FIGURES || []).forEach(function (f) {
        idx.push({ t: f.t, n: f.n, u: f.u + (f.a ? '#' + f.a : ''), s: titres[f.u] || '', k: norm(f.n + ' ' + f.t) });
      });
    }
    if (window.PREPENA_FIGURES) ajouterFigures();
    else {
      var sf = document.createElement('script');
      sf.src = RAC + 'assets/js/figures-donnees.js';
      sf.onload = function () { ajouterFigures(); if (inp.value) inp.dispatchEvent(new Event('input')); };
      document.head.appendChild(sf);
    }
    inp.addEventListener('input', function () {
      var mots = norm(inp.value).split(/\s+/).filter(Boolean);
      if (!mots.length) { ul.innerHTML = ''; return; }
      var res = idx.map(function (it) {
        var sc = 0;
        mots.forEach(function (m) { var i = rang(it.k, m); if (i >= 0) sc += (i === 0 ? 3 : 1) + (rang(it.tn || (it.tn = norm(it.t)), m) >= 0 ? 2 : 0); else sc -= 10; });
        return [sc, it];
      }).filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 25);
      ul.innerHTML = res.map(function (x) {
        var it = x[1];
        return '<li><a href="' + RAC + it.u + '"><span class="n">' + it.n + '</span>' + esc(it.t) + '<small>' + esc(it.s || '') + '</small></a></li>';
      }).join('') || '<li style="padding:8px;color:var(--gris)">Aucun titre, aucune notion et aucun auteur ne correspond.</li>';
    });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  document.querySelectorAll('[data-recherche]').forEach(function (b) { b.addEventListener('click', recherche); });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); recherche(); }
  });

  /* ---------- QRC : corrigé et entraînement ---------- */
  document.querySelectorAll('.qrc').forEach(function (q) {
    var bc = q.querySelector('[data-qrc-corrige]'), corr = q.querySelector('.qrc-corrige');
    if (bc && corr) bc.addEventListener('click', function () {
      var o = corr.hidden;
      corr.hidden = !o;
      bc.setAttribute('aria-expanded', o ? 'true' : 'false');
      bc.textContent = o ? 'Masquer le corrigé' : 'Lire le corrigé';
    });
    var be = q.querySelector('[data-qrc-entrainer]');
    if (be) be.addEventListener('click', function () { entrainer(q); });
  });
  var GRILLE = ['J’ai défini les termes du sujet et délimité son champ',
    'Ma problématique pose une véritable question, qui ne se réduit pas à reformuler le sujet',
    'Mon plan répond à la problématique, en deux ou trois parties équilibrées',
    'J’ai mobilisé au moins deux auteurs ou théories, correctement présentés',
    'J’ai cité des chiffres récents, datés et sourcés',
    'J’ai expliqué les mécanismes économiques au lieu de les affirmer',
    'Ma conclusion répond à la question posée et ouvre une perspective'];
  function entrainer(q) {
    var id = q.getAttribute('data-qrc');
    var titre = q.querySelector('.qrc-titre').textContent;
    var p = prog();
    var notes = (p.qrc[id] && p.qrc[id].notes) || { pb: '', plan: '' };
    var v = fenetre('<div class="lab">Entraînement · question à réponse courte</div><h2 style="font-size:21px;margin:8px 0 12px">' + esc(titre) + '</h2>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px"><label for="duree" style="font-size:14px">Durée</label>' +
      '<select id="duree" style="font:inherit;font-size:14px;min-height:40px"><option value="15">15 min</option><option value="30" selected>30 min</option><option value="45">45 min</option><option value="60">1 h</option></select>' +
      '<button type="button" class="b-filet" data-go>Lancer le minuteur</button><span class="minuteur" aria-live="polite">30:00</span></div>' +
      '<label for="pb" style="font-weight:600">Problématique</label><textarea id="pb"></textarea>' +
      '<label for="pl" style="font-weight:600;display:block;margin-top:10px">Plan</label><textarea id="pl" style="min-height:160px"></textarea>' +
      '<div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap"><button type="button" class="b-plein" data-voir>Voir le corrigé et la grille</button><button type="button" class="b-filet" data-fermer>Fermer</button></div>' +
      '<div data-suite></div>');
    var pb = v.querySelector('#pb'), pl = v.querySelector('#pl'), m = v.querySelector('.minuteur'), sel = v.querySelector('#duree');
    pb.value = notes.pb; pl.value = notes.plan;
    var t = null, reste = 1800;
    function aff() { var mm = Math.floor(reste / 60), ss = reste % 60; m.textContent = (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss; }
    sel.addEventListener('change', function () { if (!t) { reste = +sel.value * 60; aff(); } });
    v.querySelector('[data-go]').addEventListener('click', function () {
      if (t) return;
      reste = +sel.value * 60; aff();
      t = setInterval(function () { reste--; aff(); if (reste <= 0) { clearInterval(t); m.textContent = 'Temps écoulé'; } }, 1000);
    });
    function sauver(extra) {
      var p = prog();
      p.qrc[id] = Object.assign(p.qrc[id] || {}, { notes: { pb: pb.value, plan: pl.value }, d: new Date().toISOString().slice(0, 10) }, extra || {});
      ecrire(p);
    }
    v.querySelector('[data-fermer]').addEventListener('click', function () { sauver(); clearInterval(t); v.fermer(); });
    v.querySelector('[data-voir]').addEventListener('click', function () {
      clearInterval(t); sauver();
      var corr = q.querySelector('.qrc-corrige');
      var suite = v.querySelector('[data-suite]');
      suite.innerHTML = '<h3 style="margin-top:20px">Grille d’autoévaluation</h3><div class="grille-auto">' +
        GRILLE.map(function (g, i) { return '<label><input type="checkbox" data-g="' + i + '">' + esc(g) + '</label>'; }).join('') +
        '</div><p style="margin:10px 0"><button type="button" class="b-plein" data-score>Enregistrer mon autoévaluation</button> <span data-res></span></p>' +
        '<h3>Corrigé</h3><div class="prose" style="font-family:var(--serif)"></div>';
      suite.querySelector('.prose').innerHTML = corr ? corr.innerHTML : '';
      suite.querySelector('[data-score]').addEventListener('click', function () {
        var n = suite.querySelectorAll('[data-g]:checked').length;
        sauver({ score: n, sur: GRILLE.length });
        suite.querySelector('[data-res]').textContent = n + ' critères sur ' + GRILLE.length + ' : enregistré dans Ma progression.';
      });
      suite.scrollIntoView({ behavior: 'smooth' });
    });
  }
  var m0 = location.search.match(/[?&]entrainer=([^&]+)/);
  if (m0) {
    var q0 = document.getElementById(decodeURIComponent(m0[1]));
    if (q0 && q0.classList.contains('qrc')) setTimeout(function () { entrainer(q0); }, 300);
  }

  /* ---------- arrivée depuis la page Recherche : occurrences surlignées ---------- */
  var ch = new URLSearchParams(location.search);
  if (ch.get('cherche')) {
    var st = document.createElement('script'); st.src = RAC + 'assets/js/trouver.js';
    st.onload = function () { window.PREPENA_TROUVER.surligner(ch.get('cherche'), +ch.get('o') || 0, +ch.get('t') || 0); };
    document.head.appendChild(st);
  }

  /* ---------- formules en ligne plus larges que la colonne : bande qui défile ---------- */
  function largeurs() {
    // mesure refaite à chaque fois, sur la mise en page sans bande : une largeur provisoire (rotation, aperçu) ne laisse pas de trace
    document.querySelectorAll('.katex.trop-large').forEach(function (k) { k.classList.remove('trop-large'); });
    var larges = [];
    document.querySelectorAll('.prose .katex').forEach(function (k) {
      if (k.closest('.formule, .katex-display, .math-bloc, .tableau')) return;
      var bloc = k.closest('p, li, dd, td, div');
      if (!bloc || bloc.clientWidth < 60) return;
      var cs = getComputedStyle(bloc);
      var dispo = bloc.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (k.getBoundingClientRect().width > dispo + 1) larges.push(k);
    });
    larges.forEach(function (k) { k.classList.add('trop-large'); });
  }
  /* formules centrées trop larges : même taille que les autres (jamais réduites), défilement horizontal aligné à gauche
     (demande de l'auteur, 17 décembre 2026 : toutes les lignes mathématiques à la même taille, sélectionnables) */
  function displays() {
    document.querySelectorAll('main .katex-display').forEach(function (d) {
      var k = d.querySelector(':scope > .katex');
      if (!k) return;
      d.classList.toggle('deborde', d.scrollWidth > d.clientWidth + 1);
    });
  }
  function tout() { largeurs(); displays(); }
  tout();
  window.addEventListener('load', tout);
  window.addEventListener('resize', tout);
  document.addEventListener('toggle', function (e) { if (e.target.tagName === 'DETAILS' && e.target.open) displays(); }, true);
})();
/* ---------- problèmes intégrés : barre sur la ligne de l'étiquette, numéro dans l'adresse, hauteur ---------- */
(function () {
  'use strict';
  var boites = Array.prototype.slice.call(document.querySelectorAll('.probleme[data-gen]'));
  if (!boites.length) return;
  var url = new URL(location.href);
  var n = url.searchParams.get('n');
  var nivUrl = url.searchParams.get('niv');
  var cible = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  function copie(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
    return new Promise(function (ok, ko) {
      var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { if (document.execCommand('copy')) ok(); else ko(); } catch (e) { ko(e); }
      document.body.removeChild(ta);
    });
  }
  function adresse(b) {
    var u = new URL(location.href);
    ['cherche', 'o', 't'].forEach(function (k) { u.searchParams.delete(k); });
    var v = (b.querySelector('.pb-n').value || '').trim();
    if (/^\d+$/.test(v)) u.searchParams.set('n', v); else u.searchParams.delete('n');
    var sel = b.querySelector('.pb-niv'), g = b.querySelector('.pb-g-niv');
    if (sel && g && !g.hidden && sel.selectedIndex > 0) u.searchParams.set('niv', sel.value); else u.searchParams.delete('niv');
    Array.prototype.slice.call(u.searchParams.keys()).filter(function (k) { return k.indexOf('o_') === 0; }).forEach(function (k) { u.searchParams.delete(k); });
    b.querySelectorAll('.pb-opt').forEach(function (s) { u.searchParams.set('o_' + s.getAttribute('data-opt'), s.value); });
    u.hash = b.id;
    return u.toString();
  }
  function noter(b) { try { history.replaceState(null, '', adresse(b)); } catch (e) { } }
  boites.forEach(function (b, i) {
    var f = b.querySelector('iframe');
    var src = f.getAttribute('data-src');
    var actif = (cible === b) || (!cible && i === 0);
    var inp = b.querySelector('.pb-n'), sel = b.querySelector('.pb-niv');
    if (n && /^\d+$/.test(n) && actif) { src += '&n=' + n; inp.value = n; }
    if (nivUrl && /^[\w-]+$/.test(nivUrl) && actif) src += '&niv=' + nivUrl;
    if (actif) url.searchParams.forEach(function (v, k) { if (/^o_[\w-]+$/.test(k) && /^[\w.,-]+$/.test(v)) src += '&' + k + '=' + encodeURIComponent(v); });
    f.src = src;
    function dire(m) { try { f.contentWindow.postMessage(m, '*'); } catch (e) { } }
    function generer() { var v = (inp.value || '').trim(); if (/^\d+$/.test(v)) { dire({ kitGenerate: v }); noter(b); } }
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); generer(); } });
    inp.addEventListener('change', generer);
    b.querySelector('.pb-autre').addEventListener('click', function () { dire({ kitAutre: 1 }); });
    if (sel) sel.addEventListener('change', function () { dire({ kitNiv: sel.value }); noter(b); });
    b.querySelector('.pb-pdf').addEventListener('click', function () { dire({ kitPdf: 1 }); });
    b.querySelector('.pb-word').addEventListener('click', function () { dire({ kitWord: 1 }); });
    var lien = b.querySelector('.pb-lien');
    lien.addEventListener('click', function () {
      var t = adresse(b);
      copie(t).then(function () { lien.textContent = 'Lien copié'; lien.classList.add('pb-ok'); },
                    function () { window.prompt('Adresse de cet énoncé :', t); })
        .then(function () { setTimeout(function () { lien.textContent = 'Copier le lien'; lien.classList.remove('pb-ok'); }, 1600); });
    });
  });
  window.addEventListener('message', function (ev) {
    var d = ev.data || {};
    boites.forEach(function (b) {
      var f = b.querySelector('iframe');
      if (ev.source !== f.contentWindow) return;
      if (d.kitHeight) f.style.height = Math.max(60, Math.min(Math.ceil(d.kitHeight) + 2, 20000)) + 'px';
      var inp = b.querySelector('.pb-n');
      if (d.kitNiveaux && d.kitNiveaux.length) {
        var sel = b.querySelector('.pb-niv'), g = b.querySelector('.pb-g-niv');
        if (sel && !sel.options.length) {
          d.kitNiveaux.forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = String(o[1]).replace(/\s*\(.*\)\s*$/, ''); op.title = o[1]; sel.appendChild(op); });
          g.hidden = false;
        }
        if (sel && d.kitNivVal !== undefined) sel.value = d.kitNivVal;
      }
      /* autres réglages du générateur : une liste par réglage, à la suite du niveau */
      if (d.kitOpts && d.kitOpts.length && !b.getAttribute('data-opts')) {
        b.setAttribute('data-opts', '1');
        var ref = b.querySelector('.pb-g-niv');
        d.kitOpts.forEach(function (o) {
          var lab = document.createElement('label'); lab.className = 'pb-g pb-g-opt';
          if (o.lab) lab.appendChild(document.createTextNode(o.lab));
          var s = document.createElement('select'); s.className = 'pb-opt'; s.setAttribute('data-opt', o.id); s.setAttribute('aria-label', o.lab || o.id);
          o.opts.forEach(function (x) { var op = document.createElement('option'); op.value = x[0]; op.textContent = x[1]; s.appendChild(op); });
          s.value = o.val;
          s.addEventListener('change', function () { try { f.contentWindow.postMessage({ kitOpt: [o.id, s.value] }, '*'); } catch (e) { } noter(b); });
          lab.appendChild(s);
          if (ref && ref.parentNode) { ref.parentNode.insertBefore(lab, ref.nextSibling); ref = lab; }
        });
      }
      if (d.kitSeed && /^\d+$/.test(String(d.kitSeed))) {
        if (document.activeElement !== inp) inp.value = d.kitSeed;
        if (!d.kitPret) noter(b);
      }
    });
  });
})();

/* image fixe du cours : un appui l'ouvre seule, pour pouvoir l'agrandir sur téléphone (22 décembre 2026, 20 h 12) */
(function () {
  'use strict';
  document.querySelectorAll('img.img-cours').forEach(function (im) {
    if (im.closest('a')) return;
    var a = document.createElement('a'); a.href = im.src; a.title = 'Agrandir l’image'; a.setAttribute('aria-label', 'Agrandir l’image'); a.style.cursor = 'zoom-in';
    im.parentNode.insertBefore(a, im); a.appendChild(im);
  });
})();

/* page d'accueil : figures en défilement automatique, lent et en boucle ; il s'arrête au toucher, au survol, au clavier ou par le bouton (26 décembre 2026) */
(function () {
  'use strict';
  var d = document.querySelector('.ac-defile');
  if (!d || !window.requestAnimationFrame) return;
  var ul = d.querySelector('ul'), n = ul.children.length, cmd = document.querySelector('.ac-cmd'), bouton = cmd.querySelector('[data-ac="0"]');
  var VITESSE = 26, REPRISE = 2500;                         // pixels par seconde ; attente après un geste, en millisecondes
  Array.prototype.slice.call(ul.children).forEach(function (li) {
    var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelector('a').tabIndex = -1; ul.appendChild(c);
  });
  cmd.hidden = false;
  var tour = function () { return ul.children[n].offsetLeft - ul.children[0].offsetLeft; };
  var x = 0, avant = 0, attente = 0, survol = false, clavier = false, visible = true;
  var arret = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var montrer = function () { bouton.setAttribute('aria-pressed', arret ? 'true' : 'false'); };
  var geste = function () { attente = Infinity; }, fin = function () { attente = performance.now() + REPRISE; };
  function pas(t) {
    var dt = Math.min(t - avant, 60); avant = t;
    if (!arret && !survol && !clavier && visible && t > attente) {
      if (Math.abs(d.scrollLeft - x) > 2) x = d.scrollLeft;   // la personne a déplacé la rangée
      x += VITESSE * dt / 1000;
      var s = tour(); if (x >= s) x -= s;
      d.scrollLeft = x;
    }
    requestAnimationFrame(pas);
  }
  d.addEventListener('touchstart', geste, { passive: true });
  d.addEventListener('touchend', fin); d.addEventListener('touchcancel', fin);
  d.addEventListener('wheel', fin, { passive: true });
  d.addEventListener('scroll', function () { if (attente !== Infinity && performance.now() < attente) fin(); }, { passive: true });
  d.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') survol = true; });
  d.addEventListener('pointerleave', function () { survol = false; });
  d.addEventListener('focusin', function (e) { clavier = !e.target.matches || e.target.matches(':focus-visible'); });
  d.addEventListener('focusout', function () { clavier = false; });
  cmd.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var sens = +b.getAttribute('data-ac');
    if (!sens) { arret = !arret; attente = 0; montrer(); return; }
    var li = ul.children[1].offsetLeft - ul.children[0].offsetLeft, s = tour(), saut = Math.max(1, Math.floor(d.clientWidth / li) - 1) * li;
    if (sens < 0 && d.scrollLeft < saut) d.scrollLeft += s;
    if (sens > 0 && d.scrollLeft >= s) d.scrollLeft -= s;
    d.scrollBy({ left: sens * saut, behavior: 'smooth' }); fin();
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(d);
  montrer(); requestAnimationFrame(pas);
})();

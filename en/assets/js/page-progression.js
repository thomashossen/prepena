/* Prép'ENA — page « Ma progression » : concours préparé, planning, programme, questions à revoir. */
(function () {
  'use strict';
  var D = window.PREPENA || { pages: [], chapitres: [], qrc: [], annales: [] };
  var C = window.PREPENA_CONCOURS || [];
  var Q = window.PREPENA_QCM || {};
  var P = window.PrepenaProgression;
  var el = document.getElementById('progression');
  if (!el || !P) return;
  var RAC = document.body.getAttribute('data-racine') || '';
  var NB = ' ';
  var MOIS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var ETATS = { partiel: 'Partly covered', ch3: 'Chapter 3 in preparation', ch6: 'Chapter 6 in preparation', hors: 'Not yet covered on the site' };
  var parId = {}, parUrl = {};
  D.pages.forEach(function (p) { parId[p.i] = p; parUrl[p.u] = p; });
  var etat = { tout: false, seulConcours: true, quiz: null, choix: false };
  function melange(n) { var a = [], i, j, t; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pl(n, s, p) { return n + NB + (n > 1 ? (p || s + 's') : s); }
  function concours(p) { return C.filter(function (c) { return c.id === p.concours; })[0] || null; }
  function lundi(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var j = (x.getDay() + 6) % 7; x.setDate(x.getDate() - j); return x; }
  function ajoute(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function jourMois(d) { return d.getDate() + NB + MOIS[d.getMonth()]; }
  function periode(a, b) {
    if (a.getMonth() === b.getMonth()) return 'from ' + a.getDate() + ' to ' + jourMois(b);
    return 'from ' + jourMois(a) + ' to ' + jourMois(b);
  }
  function dateLongue(s) { var d = new Date(s + 'T12:00:00'); return isNaN(d) ? s : jourMois(d) + ' ' + d.getFullYear(); }

  /* questions d'une page : clefs « adresse#indice » enregistrées par les pages de cours */
  function scorePage(p, u) {
    var qs = Q[u] || [], ok = 0, faux = 0;
    qs.forEach(function (q, i) { var v = p.qcm[u + '#' + i]; if (v === 1) ok++; else if (v === 0) faux++; });
    return { n: qs.length, ok: ok, faux: faux };
  }
  function planConcours(c) {
    var ordre = [];
    c.methode.concat.apply(c.methode, c.themes.map(function (t) { return t.p; })).forEach(function (i) { if (ordre.indexOf(i) < 0 && parId[i]) ordre.push(i); });
    return ordre;
  }
  function erreurs(p, filtre) {
    var out = [];
    Object.keys(p.qcm).forEach(function (k) {
      if (p.qcm[k] !== 0) return;
      var u = k.slice(0, k.lastIndexOf('#')), i = Number(k.slice(k.lastIndexOf('#') + 1));
      if (!Q[u] || !Q[u][i] || !parUrl[u]) return;
      if (filtre && filtre.indexOf(parUrl[u].i) < 0) return;
      out.push({ u: u, i: i });
    });
    out.sort(function (a, b) { return a.u < b.u ? -1 : a.u > b.u ? 1 : a.i - b.i; });
    return out;
  }
  function anneau(pct) {
    var r = 46, c = 2 * Math.PI * r, v = c * (1 - pct / 100);
    return '<svg class="pg-anneau" viewBox="0 0 110 110" role="img" aria-label="' + pct + '% of the syllabus read">' +
      '<circle cx="55" cy="55" r="' + r + '" fill="none" stroke="var(--filet)" stroke-width="9"></circle>' +
      '<circle cx="55" cy="55" r="' + r + '" fill="none" stroke="var(--bordeaux)" stroke-width="9" stroke-linecap="butt" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + v.toFixed(2) + '" transform="rotate(-90 55 55)"></circle>' +
      '<text x="55" y="53" text-anchor="middle" class="pg-anneau-n">' + pct + NB + '%</text><text x="55" y="72" text-anchor="middle" class="pg-anneau-t">read</text></svg>';
  }
  function lienPage(pg, lu) {
    return '<a href="' + RAC + pg.u + '" class="pg-page' + (lu ? ' lu' : '') + '"><span class="pg-coche" aria-hidden="true">' + (lu ? '✓' : '') + '</span>' +
      '<span class="pg-id">' + pg.i + '</span><span class="pg-titre">' + esc(pg.t) + '</span>' + (lu ? '<span class="saut">(lue)</span>' : '') + '</a>';
  }

  /* ---------- rendu ---------- */
  function rendre() {
    var p = P.lire();
    var c = concours(p);
    var h = [];
    h.push('<section class="pg-bloc" aria-labelledby="pg-je-prepare"><h2 id="pg-je-prepare" class="pg-h2">I am preparing for</h2>');
    if (c) h.push('<details class="pg-choix"' + (etat.choix ? ' open' : '') + '><summary><span class="pg-choix-nom">' + esc(c.nom) + '</span><span class="pg-choix-lien">Change exam</span></summary>');
    else h.push('<p class="pg-aide">Choose your exam: the page then brings together the course pages that cover its official syllabus, your schedule and your questions to review. You can change it at any time.</p>');
    h.push('<div class="pg-concours" role="group" aria-label="Exam prepared">');
    C.forEach(function (x) {
      var on = c && c.id === x.id;
      h.push('<button type="button" class="pg-carte-concours" data-concours="' + x.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="pg-cat">' + esc(x.cat) + '</span><span class="pg-nom">' + esc(x.nom) + '</span>' +
        '<span class="pg-ep">' + esc(x.duree) + ' · coeff.' + NB + esc(x.coeff) + '</span></button>');
    });
    h.push('</div>' + (c ? '</details>' : '') + '</section>');

    if (c) h.push(blocConcours(p, c)); else h.push(blocGeneral(p));
    h.push(blocErreurs(p, c));
    if (c) h.push(blocAnnales(c));
    h.push('<section class="pg-bloc"><h2 class="pg-h2">Backup</h2><p class="pg-aide">Your progress stays in this browser: nothing is sent over the internet. Export it to find it on another device.</p>' +
      '<p class="pg-actions"><button type="button" class="b-filet" data-export>Export</button>' +
      '<label class="b-filet pg-import">Import<input type="file" accept="application/json" data-import hidden></label>' +
      '<button type="button" class="b-filet" data-raz>Reset</button></p></section>');
    el.innerHTML = h.join('');
    brancher();
  }

  function blocConcours(p, c) {
    var plan = planConcours(c);
    var lus = plan.filter(function (i) { return p.lus[parId[i].u]; });
    var pct = plan.length ? Math.round(100 * lus.length / plan.length) : 0;
    var qn = 0, qok = 0;
    plan.forEach(function (i) { var s = scorePage(p, parId[i].u); qn += s.n; qok += s.ok; });
    var nErr = erreurs(p, plan).length;
    var suivante = plan.filter(function (i) { return !p.lus[parId[i].u]; })[0];
    var der = p.derniere && parUrl[p.derniere.u];
    var h = [];
    h.push('<section class="pg-bloc pg-tableau" aria-labelledby="pg-tb"><h2 id="pg-tb" class="pg-h2">' + esc(c.nom) + '</h2>');
    h.push('<div class="pg-tb"><div class="pg-tb-anneau">' + anneau(pct) + '</div><div class="pg-tb-chiffres">' +
      '<div><span class="pg-n">' + lus.length + '</span> / ' + plan.length + ' syllabus pages read</div>' +
      '<div><span class="pg-n">' + qok + '</span> / ' + qn + ' comprehension questions answered correctly</div>' +
      '<div><span class="pg-n">' + nErr + '</span> ' + (nErr > 1 ? 'questions' : 'question') + ' to review</div></div>' +
      '<dl class="pg-tb-epreuve"><dt>Economics paper</dt><dd>' + esc(c.epreuve) + '</dd><dt>Duration and weight</dt><dd>' + esc(c.duree) + ' · weight ' + esc(c.coeff) + '</dd>' +
      '<dt>Reference text</dt><dd>' + esc(c.ref) + '</dd></dl></div>');
    var liens = [];
    if (der) liens.push('<a class="b-filet" href="' + RAC + der.u + '">Resume: ' + der.i + '</a>');
    if (suivante) liens.push('<a class="b-plein" href="' + RAC + parId[suivante].u + '">Next page in the schedule: ' + suivante + '</a>');
    if (liens.length) h.push('<p class="pg-actions">' + liens.join('') + '</p>');
    h.push('</section>');
    h.push(blocPlanning(p, c, plan));
    h.push(blocProgramme(p, c));
    return h.join('');
  }

  function blocPlanning(p, c, plan) {
    var reste = plan.filter(function (i) { return !p.lus[parId[i].u]; });
    var auj = new Date(), l0 = lundi(auj);
    var rythme = Number(p.rythme) || 5, msg = '', revision = false;
    if (p.date) {
      var ex = new Date(p.date + 'T12:00:00');
      var sem = Math.floor((ex - l0) / (7 * 864e5));
      if (sem < 1) { msg = 'The date of the written paper has passed or is too close for a schedule: devote these last days to the questions to review and to past papers.'; rythme = reste.length || 1; }
      else {
        var etude = sem >= 3 ? sem - 1 : sem;
        revision = sem >= 3;
        rythme = Math.max(1, Math.ceil(reste.length / etude));
        msg = 'Written paper on ' + dateLongue(p.date) + ': ' + pl(sem, 'week') + ' ahead of you, that is ' + pl(rythme, 'page') + ' per week' + (revision ? ', then a week of revision.' : '.');
        if (rythme > 12) msg += ' The pace is demanding: start with the headings you know least well.';
      }
    } else msg = 'With no exam date, the schedule follows a pace of ' + pl(rythme, 'page') + ' per week.';
    var h = ['<section class="pg-bloc" aria-labelledby="pg-pl"><h2 id="pg-pl" class="pg-h2">My schedule</h2>'];
    h.push('<div class="pg-reglages"><label>Date of the written paper <input type="date" data-date value="' + esc(p.date || '') + '"></label>' +
      '<label>Pace with no date <select data-rythme' + (p.date ? ' disabled' : '') + '>' + [3, 5, 8, 12].map(function (n) {
        return '<option value="' + n + '"' + (n === (Number(p.rythme) || 5) ? ' selected' : '') + '>' + n + ' pages per week</option>';
      }).join('') + '</select></label>' + (p.date ? '<button type="button" class="lien-bouton" data-sans-date>Remove the date</button>' : '') + '</div>');
    h.push('<p class="pg-aide">' + esc(msg) + '</p>');
    if (!reste.length) {
      h.push('<p class="pg-fini">All the syllabus pages have been read. Now for past papers and the questions to review.</p></section>');
      return h.join('');
    }
    var semaines = [];
    for (var k = 0; k < reste.length; k += rythme) semaines.push(reste.slice(k, k + rythme));
    var max = etat.tout ? semaines.length : Math.min(semaines.length, 6);
    h.push('<ol class="pg-semaines">');
    for (var s = 0; s < max; s++) {
      var a = ajoute(l0, 7 * s), b = ajoute(a, 6);
      h.push('<li class="pg-semaine' + (s === 0 ? ' courante' : '') + '"><div class="pg-sem-tete"><span class="pg-sem-n">' + (s === 0 ? 'This week' : 'Week ' + (s + 1)) + '</span>' +
        '<span class="pg-sem-d">' + periode(a, b) + '</span></div><div class="pg-sem-pages">' +
        semaines[s].map(function (i) { return lienPage(parId[i], false); }).join('') + '</div></li>');
    }
    if (revision && etat.tout) {
      var ar = ajoute(l0, 7 * semaines.length);
      h.push('<li class="pg-semaine revision"><div class="pg-sem-tete"><span class="pg-sem-n">Revision</span><span class="pg-sem-d">from ' + jourMois(ar) + '</span></div>' +
        '<div class="pg-sem-pages pg-aide">Go over your questions to review and do a past paper in limited time.</div></li>');
    }
    h.push('</ol>');
    if (semaines.length > 6) h.push('<p><button type="button" class="lien-bouton" data-tout>' + (etat.tout ? 'Collapse the schedule' : 'Show the whole schedule (' + pl(semaines.length, 'semaine') + ')') + '</button></p>');
    var deja = plan.length - reste.length;
    if (deja) h.push('<p class="pg-aide">' + pl(deja, 'page already read', 'pages already read') + ' no longer appear in the schedule.</p>');
    h.push('</section>');
    return h.join('');
  }

  function blocProgramme(p, c) {
    var h = ['<section class="pg-bloc" aria-labelledby="pg-pr"><h2 id="pg-pr" class="pg-h2">The syllabus, heading by heading</h2>' +
      '<p class="pg-aide">Each heading of the official syllabus refers to the pages that cover it. The headings flagged belong to a chapter in preparation or are not yet covered.</p><div class="pg-rubriques">'];
    var groupes = [{ t: 'Method for the paper', p: c.methode, e: '', n: '' }].concat(c.themes);
    groupes.forEach(function (t, k) {
      var lus = t.p.filter(function (i) { return p.lus[parId[i].u]; }).length;
      var pct = t.p.length ? Math.round(100 * lus / t.p.length) : 0;
      h.push('<details class="pg-rubrique' + (t.e ? ' etat-' + t.e : '') + '"' + (k === 0 && !lus ? ' open' : '') + '><summary>' +
        '<span class="pg-rub-t">' + esc(t.t) + '</span>' +
        (t.e ? '<span class="pg-badge">' + ETATS[t.e] + '</span>' : '') +
        (t.p.length ? '<span class="pg-rub-av"><span class="pg-mini" aria-hidden="true"><span style="width:' + pct + '%"></span></span>' + lus + '/' + t.p.length + '</span>' : '') +
        '</summary><div class="pg-rub-corps">');
      if (t.p.length) {
        h.push('<ul class="pg-liste">');
        t.p.forEach(function (i) {
          var pg = parId[i], s = scorePage(p, pg.u);
          h.push('<li>' + lienPage(pg, !!p.lus[pg.u]) + (s.n ? '<span class="pg-score' + (s.faux ? ' a-revoir' : s.ok === s.n ? ' complet' : '') + '" title="Comprehension questions answered correctly">' + s.ok + '/' + s.n + '</span>' : '') + '</li>');
        });
        h.push('</ul>');
      }
      if (t.n) h.push('<p class="pg-note">' + esc(t.n) + '</p>');
      else if (!t.p.length && t.e) h.push('<p class="pg-note">' + ETATS[t.e] + '.</p>');
      h.push('</div></details>');
    });
    h.push('</div></section>');
    return h.join('');
  }

  function blocGeneral(p) {
    var total = D.pages.length, lus = D.pages.filter(function (x) { return p.lus[x.u]; }).length;
    var h = ['<section class="pg-bloc"><h2 class="pg-h2">The whole course</h2><div class="carte-grille">' +
      '<div class="carte"><div class="num">' + lus + '</div><div class="t">pages read out of ' + total + '</div></div>' +
      '<div class="carte"><div class="num">' + Object.keys(p.qcm).filter(function (k) { return p.qcm[k] === 1; }).length + '</div><div class="t">comprehension questions answered correctly</div></div></div>' +
      '<div class="tableau"><table><thead><tr><th>Chapter</th><th>Pages read</th><th>Progress</th></tr></thead><tbody>'];
    D.chapitres.forEach(function (ch) {
      if (ch.prepa) return;
      var ps = D.pages.filter(function (x) { return x.c === ch.n; });
      var n = ps.filter(function (x) { return p.lus[x.u]; }).length;
      h.push('<tr><td><a href="' + RAC + ch.u + '">' + ch.n + '. ' + esc(ch.t) + '</a></td><td>' + n + ' / ' + ps.length + '</td><td>' + Math.round(100 * n / ps.length) + NB + '%</td></tr>');
    });
    h.push('</tbody></table></div></section>');
    return h.join('');
  }

  function blocErreurs(p, c) {
    var filtre = c && etat.seulConcours ? planConcours(c) : null;
    var errs = erreurs(p, filtre);
    var h = ['<section class="pg-bloc" aria-labelledby="pg-er" id="questions-a-revoir"><h2 id="pg-er" class="pg-h2">Questions to review</h2>'];
    if (c) h.push('<p class="pg-reglages"><label class="pg-case"><input type="checkbox" data-seul' + (etat.seulConcours ? ' checked' : '') + '> Only the pages of the exam syllabus</label></p>');
    if (etat.quiz) { h.push(blocQuiz(p)); h.push('</section>'); return h.join(''); }
    if (!errs.length) {
      h.push('<p class="pg-aide">No questions to review' + (filtre ? ' in the pages for your exam' : '') + '. The comprehension questions missed at the bottom of the course pages are added here automatically; they disappear as soon as you answer them correctly.</p></section>');
      return h.join('');
    }
    var parPage = {};
    errs.forEach(function (x) { (parPage[x.u] = parPage[x.u] || []).push(x.i); });
    h.push('<p class="pg-aide">' + pl(errs.length, 'missed question', 'missed questions') + ' on ' + pl(Object.keys(parPage).length, 'page') + '. Do them again here: a correct answer removes them from the list.</p>');
    h.push('<p class="pg-actions"><button type="button" class="b-plein" data-refaire="*">Redo all my mistakes</button></p><ul class="pg-liste pg-erreurs">');
    Object.keys(parPage).forEach(function (u) {
      var pg = parUrl[u];
      h.push('<li>' + lienPage(pg, !!p.lus[u]) + '<span class="pg-score a-revoir">' + pl(parPage[u].length, 'question') + '</span>' +
        '<button type="button" class="lien-bouton" data-refaire="' + esc(u) + '">Redo them</button></li>');
    });
    h.push('</ul></section>');
    return h.join('');
  }

  function blocQuiz(p) {
    var qz = etat.quiz;
    var h = ['<div class="pg-quiz"><p class="pg-quiz-tete"><span class="qcm-score" aria-live="polite"></span>' +
      '<button type="button" class="b-filet" data-fin-quiz>Finish</button></p>'];
    qz.items.forEach(function (x, n) {
      var q = Q[x.u][x.i], pg = parUrl[x.u];
      h.push('<div class="qcm' + (q.m ? ' multi' : '') + '" data-ok="' + esc(q.ok) + '" data-k="' + esc(x.u + '#' + x.i) + '">' +
        '<p class="pg-quiz-src">' + pg.i + ' · <a href="' + RAC + pg.u + '#comprehension">' + esc(pg.t) + '</a></p>' +
        '<p class="qq"><span class="qn">' + (n + 1) + '</span>' + q.q + '</p><div class="qopts">' +
        melange(q.o.length).map(function (i) { return '<button class="qopt" data-i="' + i + '" type="button"' + (q.m ? ' aria-pressed="false"' : '') + '>' + q.o[i] + '</button>'; }).join('') +
        '</div>' + (q.m ? '<p class="qcm-actions"><button class="lien-bouton" data-valider type="button">Confirm</button></p>' : '') +
        '<div class="qexp" hidden>' + q.e + '</div></div>');
    });
    h.push('</div>');
    return h.join('');
  }

  function blocAnnales(c) {
    if (!c.annales.length) return '<section class="pg-bloc"><h2 class="pg-h2">Past papers</h2><p class="pg-aide">No past papers for this exam on the site yet.</p></section>';
    var sujets = (D.annales || []).filter(function (a) { return c.annales.some(function (pre) { return a.c.indexOf(pre) === 0; }); });
    if (!sujets.length) return '';
    var sessions = {};
    sujets.forEach(function (a) { (sessions[a.c] = sessions[a.c] || []).push(a); });
    var h = ['<section class="pg-bloc" aria-labelledby="pg-an"><h2 id="pg-an" class="pg-h2">Past papers for the exam</h2><p class="pg-aide">' +
      pl(sujets.length, 'question with a model answer', 'questions with model answers') + ' in ' + pl(Object.keys(sessions).length, 'paper') + ', to be done in limited time once the matching headings have been read.</p><div class="pg-rubriques">'];
    Object.keys(sessions).forEach(function (s) {
      h.push('<details class="pg-rubrique"><summary><span class="pg-rub-t">' + esc(s) + '</span><span class="pg-rub-av">' + pl(sessions[s].length, 'question') + '</span></summary><div class="pg-rub-corps"><ul class="pg-liste">' +
        sessions[s].map(function (a) { return '<li><a class="pg-page" href="' + RAC + a.u + '"><span class="pg-titre">' + esc(a.t) + '</span></a></li>'; }).join('') + '</ul></div></details>');
    });
    h.push('</div></section>');
    return h.join('');
  }

  /* ---------- comportements ---------- */
  function majScoreQuiz() {
    var box = el.querySelector('.pg-quiz'); if (!box) return;
    var qs = box.querySelectorAll('.qcm'), rep = box.querySelectorAll('.qcm.repondu').length, ok = box.querySelectorAll('.qcm.juste').length;
    box.querySelector('.qcm-score').textContent = rep ? ok + ' correct out of ' + rep + (qs.length - rep ? ' (' + (qs.length - rep) + ' left)' : '') : pl(qs.length, 'question') + ' to redo';
  }
  function noter(q, juste) {
    var p = P.lire();
    p.qcm[q.getAttribute('data-k')] = juste ? 1 : 0;
    P.ecrire(p);
  }
  function brancherQuiz() {
    var box = el.querySelector('.pg-quiz'); if (!box) return;
    majScoreQuiz();
    box.querySelectorAll('.qcm').forEach(function (q) {
      var exp = q.querySelector('.qexp');
      var opts = Array.prototype.slice.call(q.querySelectorAll('.qopt'));
      if (q.classList.contains('multi')) {
        var justes = q.getAttribute('data-ok').split(',').map(Number);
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
          opts.forEach(function (b) { var i = Number(b.getAttribute('data-i')), bon = justes.indexOf(i) >= 0, pris = choix.indexOf(i) >= 0; if (bon) b.classList.add('bon'); if (pris && !bon) b.classList.add('mauvais'); if (bon && !pris) b.classList.add('oubli'); b.setAttribute('aria-disabled', 'true'); });
          this.hidden = true; exp.hidden = false;
          exp.insertAdjacentHTML('afterbegin', '<p class="qverdict">' + (juste ? 'Correct: the question leaves your list.' : 'Not quite: the correct answers are in green.') + '</p>');
          noter(q, juste); majScoreQuiz();
        });
        return;
      }
      var ok = Number(q.getAttribute('data-ok'));
      opts.forEach(function (b) {
        b.addEventListener('click', function () {
          if (q.classList.contains('repondu')) return;
          var i = Number(b.getAttribute('data-i')), juste = i === ok;
          q.classList.add('repondu', juste ? 'juste' : 'faux');
          b.classList.add(juste ? 'bon' : 'mauvais'); q.querySelector('.qopt[data-i="' + ok + '"]').classList.add('bon');
          opts.forEach(function (x) { x.setAttribute('aria-disabled', 'true'); });
          exp.hidden = false;
          exp.insertAdjacentHTML('afterbegin', '<p class="qverdict">' + (juste ? 'Correct: the question leaves your list.' : 'No: the correct answer is in green.') + '</p>');
          noter(q, juste); majScoreQuiz();
        });
      });
    });
  }

  function brancher() {
    el.querySelectorAll('[data-concours]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = P.lire();
        p.concours = b.getAttribute('data-concours') === p.concours ? '' : b.getAttribute('data-concours');
        P.ecrire(p); etat.tout = false; etat.quiz = null; etat.choix = false; rendre();
        var t = el.querySelector('.pg-tableau'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    var ch = el.querySelector('.pg-choix');
    if (ch) ch.addEventListener('toggle', function () { etat.choix = ch.open; });
    var d = el.querySelector('[data-date]');
    if (d) d.addEventListener('change', function () { var p = P.lire(); p.date = d.value || ''; P.ecrire(p); rendre(); el.querySelector('[data-date]').focus(); });
    var sd = el.querySelector('[data-sans-date]');
    if (sd) sd.addEventListener('click', function () { var p = P.lire(); p.date = ''; P.ecrire(p); rendre(); });
    var r = el.querySelector('[data-rythme]');
    if (r) r.addEventListener('change', function () { var p = P.lire(); p.rythme = Number(r.value); P.ecrire(p); rendre(); });
    var t = el.querySelector('[data-tout]');
    if (t) t.addEventListener('click', function () { etat.tout = !etat.tout; rendre(); });
    var seul = el.querySelector('[data-seul]');
    if (seul) seul.addEventListener('change', function () { etat.seulConcours = seul.checked; etat.quiz = null; rendre(); document.getElementById('questions-a-revoir').scrollIntoView({ block: 'start' }); });
    el.querySelectorAll('[data-refaire]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = P.lire(), c = concours(p), u = b.getAttribute('data-refaire');
        var items = erreurs(p, c && etat.seulConcours ? planConcours(c) : null).filter(function (x) { return u === '*' || x.u === u; });
        etat.quiz = { items: items };
        rendre();
        var s = document.getElementById('questions-a-revoir'); if (s) s.scrollIntoView({ block: 'start' });
      });
    });
    var fin = el.querySelector('[data-fin-quiz]');
    if (fin) fin.addEventListener('click', function () { etat.quiz = null; rendre(); var s = document.getElementById('questions-a-revoir'); if (s) s.scrollIntoView({ block: 'start' }); });
    brancherQuiz();
    el.querySelector('[data-export]').addEventListener('click', function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(P.lire(), null, 1)], { type: 'application/json' }));
      a.download = 'progression-prepena-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
    });
    el.querySelector('[data-import]').addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return;
      f.text().then(function (txt) {
        try {
          var n = JSON.parse(txt), p = P.lire();
          ['lus', 'qrc', 'qcm'].forEach(function (k) { p[k] = Object.assign({}, p[k] || {}, n[k] || {}); });
          ['concours', 'date', 'rythme'].forEach(function (k) { if (n[k] && !p[k]) p[k] = n[k]; });
          P.ecrire(p); rendre();
        } catch (err) { alert('Unreadable file.'); }
      });
    });
    var raz = el.querySelector('[data-raz]');
    raz.addEventListener('click', function () {
      if (raz.dataset.ok) { P.ecrire({}); etat.quiz = null; rendre(); return; }
      raz.dataset.ok = '1'; raz.textContent = 'Confirm the reset';
    });
  }
  rendre();
})();

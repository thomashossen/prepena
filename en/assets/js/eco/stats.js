/* Outils numériques partagés : générateur pseudo-aléatoire à graine, lois de Student
   et de Fisher (fonctions de répartition et quantiles), formatage à la française. */
(function () {
  'use strict';
  var ECO = (window.ECO = window.ECO || {});

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rng(seed) {
    var r = mulberry32(Number(seed) || 1);
    var R = {
      u: r,
      int: function (a, b) { return a + Math.floor(r() * (b - a + 1)); },
      nz: function (a, b) { var x; do { x = R.int(a, b); } while (x === 0); return x; },
      pick: function (arr) { return arr[Math.floor(r() * arr.length)]; },
      real: function (a, b, d) { var p = Math.pow(10, d); return Math.round((a + (b - a) * r()) * p) / p; },
      sign: function () { return r() < 0.5 ? -1 : 1; },
      normal: function () { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    };
    return R;
  }

  function lgamma(x) {
    var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    var y = x, tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    var ser = 1.000000000190015;
    for (var j = 0; j < 6; j++) ser += c[j] / ++y;
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  }
  function betacf(a, b, x) {
    var MAXIT = 300, EPS = 3e-14, FPMIN = 1e-300;
    var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1 / d; var h = d;
    for (var m = 1; m <= MAXIT; m++) {
      var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d; var del = d * c; h *= del;
      if (Math.abs(del - 1) < EPS) break;
    }
    return h;
  }
  function ibeta(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betacf(a, b, x) / a;
    return 1 - bt * betacf(b, a, 1 - x) / b;
  }
  function studentCdf(t, df) {
    var x = df / (df + t * t);
    var p = 0.5 * ibeta(x, df / 2, 0.5);
    return t > 0 ? 1 - p : p;
  }
  function fisherCdf(f, d1, d2) {
    if (f <= 0) return 0;
    return ibeta(d1 * f / (d1 * f + d2), d1 / 2, d2 / 2);
  }
  function invert(cdf, p, lo, hi) {
    for (var i = 0; i < 200; i++) {
      var mid = (lo + hi) / 2;
      if (cdf(mid) < p) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }
  function studentQ(p, df) { return invert(function (t) { return studentCdf(t, df); }, p, -200, 200); }
  function fisherQ(p, d1, d2) { return invert(function (f) { return fisherCdf(f, d1, d2); }, p, 0, 2000); }
  function studentPdf(t, df) { return Math.exp(lgamma((df + 1) / 2) - lgamma(df / 2) - 0.5 * Math.log(df * Math.PI) - (df + 1) / 2 * Math.log(1 + t * t / df)); }
  function fisherPdf(f, d1, d2) {
    if (f <= 0) return 0;
    return Math.exp(0.5 * (d1 * Math.log(d1 * f) + d2 * Math.log(d2) - (d1 + d2) * Math.log(d1 * f + d2)) - Math.log(f) - (lgamma(d1 / 2) + lgamma(d2 / 2) - lgamma((d1 + d2) / 2)));
  }

  /* nombres : virgule décimale, zéros inutiles retirés */
  function round(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  function fr(x, d) {
    if (d === undefined) d = 4;
    var s = round(x, d).toFixed(d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    if (s === '-0') s = '0';
    s = s.replace('-', '−');
    return document.documentElement.lang === 'en' ? s : s.replace('.', ',');   /* anglais : point décimal */
  }
  function tx(x, d) { return fr(x, d).replace('−', '-').replace(',', '{,}'); }
  function parseNum(s) {
    if (s === null || s === undefined) return NaN;
    s = String(s).trim().replace(/\s/g, '').replace(/−/g, '-').replace(',', '.');
    if (!s) return NaN;
    var m = /^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(s);
    if (m) return parseFloat(m[1]) / parseFloat(m[2]);
    if (!/^-?\d*\.?\d+(e-?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  }

  ECO.stats = { rng: rng, studentCdf: studentCdf, fisherCdf: fisherCdf, studentQ: studentQ, fisherQ: fisherQ,
    studentPdf: studentPdf, fisherPdf: fisherPdf, round: round, fr: fr, tx: tx, parseNum: parseNum };

  /* rendu des formules \( … \) et \[ … \] dans une chaîne HTML */
  ECO.tex = function (html) {
    // une virgule décimale écrite pour une formule ({,}) mais placée dans le texte s'affiche normalement
    html = String(html).replace(/(\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\))|\{,\}/g, function (m, maths) { return maths || ','; });
    if (!window.katex) return html;
    return String(html).replace(/\\\[([\s\S]+?)\\\]/g, function (m, t) {
      try { return katex.renderToString(t, { displayMode: true, throwOnError: false }); } catch (e) { return t; }
    }).replace(/\\\(([\s\S]+?)\\\)([\u00a0\u202f ]?[%,.;:!?)\]»]+)?/g, function (m, t, ponct) {
      var r;
      try { r = katex.renderToString(t, { throwOnError: false }); } catch (e) { r = t; }
      // la ponctuation qui suit une formule ne commence jamais une ligne
      return ponct ? '<span class="colle">' + r + ponct + '</span>' : r;
    });
  };
})();

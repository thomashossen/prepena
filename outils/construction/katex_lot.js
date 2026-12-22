// Rendu KaTeX par lot : node katex_lot.js entree.json sortie.json
const fs = require('fs');
const katex = require('katex');
const [, , fin, fout] = process.argv;
const items = JSON.parse(fs.readFileSync(fin, 'utf8'));
const macros = {
  '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}', '\\Z': '\\mathbb{Z}', '\\Q': '\\mathbb{Q}', '\\C': '\\mathbb{C}', '\\K': '\\mathbb{K}',
  '\\Rs': '\\mathbb{R}^\\star', '\\Rp': '\\mathbb{R}_+', '\\Rm': '\\mathbb{R}_-', '\\Rps': '\\mathbb{R}^\\star_+', '\\Rms': '\\mathbb{R}^\\star_-',
  '\\Ns': '\\mathbb{N}^\\star', '\\Zs': '\\mathbb{Z}^\\star', '\\Cs': '\\mathbb{C}^\\star', '\\Qs': '\\mathbb{Q}^\\star',
  '\\Ind': '\\mathbf{1}', '\\mathds': '\\mathbb', '\\P': '\\mathbb{P}', '\\E': '\\mathbb{E}\\left[#1\\right]',
  '\\Var': '\\text{\\textbf{Var}}\\left(#1\\right)', '\\Cov': '\\text{\\textbf{Cov}}\\left(#1\\right)', '\\card': '\\text{Card}\\left(#1\\right)',
  '\\ee': '\\mathrm{e}', '\\dd': '\\mathrm{d}', '\\ii': '\\mathrm{i}', '\\jj': '\\mathrm{j}', '\\id': '\\text{id}', '\\GL': '\\text{GL}',
  '\\dsum': '\\displaystyle\\sum\\limits_{#1}^{#2}', '\\dprod': '\\displaystyle\\prod\\limits_{#1}^{#2}', '\\dint': '\\displaystyle\\int_{#1}^{#2}',
  '\\dcup': '\\displaystyle\\bigcup\\limits_{#1}^{#2}', '\\dcap': '\\displaystyle\\bigcap\\limits_{#1}^{#2}',
  '\\tp': '{}^t\\!', '\\prs': '\\left\\langle#1,#2\\right\\rangle', '\\norme': '\\left\\Vert #1\\right\\Vert',
  '\\Ker': '\\text{Ker}\\left(#1\\right)', '\\Img': '\\text{Im}\\left(#1\\right)', '\\Dim': '\\text{dim}\\left(#1\\right)', '\\Deg': '\\text{deg}\\left(#1\\right)',
  '\\ch': '\\operatorname{ch}', '\\sh': '\\operatorname{sh}', '\\cotan': '\\operatorname{cotan}', '\\pgcd': '\\operatorname{pgcd}', '\\ppcm': '\\operatorname{ppcm}',
  '\\Arcsin': '\\operatorname{arcsin}', '\\Arccos': '\\operatorname{arccos}', '\\Arctan': '\\operatorname{arctan}',
  '\\epsilon': '\\varepsilon', '\\euro': '\\text{€}', '\\up': '^{\\text{#1}}', '\\textup': '\\text{#1}', '\\uline': '\\underline{#1}',
  '\\cellcolor': '', '\\centering': '', '\\displaylines': '\\begin{gathered}#1\\end{gathered}',
  '\\leqslant': '\\leq', '\\geqslant': '\\geq', '\\Mat': '\\underset{#1}{\\mathcal{M}at}', '\\mbox': '\\text{#1}', '\\textsc': '\\text{#1}',
  '\\og': '\\text{«\u00a0}', '\\fg': '\\text{\u00a0»}', '\\oe': '\\text{œ}', '\\hfill': '\\quad', '\\noindent': '', '\\medskip': '', '\\bigskip': '', '\\smallskip': ''
};
const out = [];
let err = 0;
// une formule en ligne entièrement entourée d'accolades ne forme qu'une boîte insécable :
// on retire ce groupe extérieur pour laisser le navigateur couper après =, +, etc.
function sansGroupeExterieur(t) {
  for (;;) {
    const s = t.trim();
    if (!(s.startsWith('{') && s.endsWith('}'))) return t;
    let d = 0, ok = true;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '\\') { i++; continue; }
      if (c === '{') d++;
      else if (c === '}') { d--; if (d === 0 && i < s.length - 1) { ok = false; break; } }
    }
    if (!ok) return t;
    t = s.slice(1, -1);
  }
}
// intégrales toujours en style d'affichage, dans le texte comme dans une fraction (demande de l'auteur, 22 décembre 2026)
const INTEGRALE = /(\\displaystyle\s*)?\\(iiint|iint|oint|int)(?![a-zA-Z])/g;
function integrales(t, display) {
  if (!/\\(iiint|iint|oint|int|dint)(?![a-zA-Z])/.test(t)) return t;
  t = t.replace(INTEGRALE, (m, d, nom) => '\\displaystyle\\' + nom);
  return display || t.startsWith('\\displaystyle') ? t : '\\displaystyle ' + t;
}
for (let [tex, display, mathml] of items) {
  if (!display) tex = sansGroupeExterieur(tex);
  tex = integrales(tex, display);
  try {
    out.push(katex.renderToString(tex, { displayMode: display, throwOnError: true, macros: { ...macros }, strict: 'ignore', trust: false, output: mathml ? 'htmlAndMathml' : 'html' }));
  } catch (e) {
    err++;
    out.push({ erreur: String(e.message || e), tex });
  }
}
fs.writeFileSync(fout, JSON.stringify(out));
console.log(`${items.length} formules, ${err} erreurs`);

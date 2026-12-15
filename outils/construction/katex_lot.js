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
for (const [tex, display] of items) {
  try {
    out.push(katex.renderToString(tex, { displayMode: display, throwOnError: true, macros: { ...macros }, strict: 'ignore', trust: false, output: 'html' }));
  } catch (e) {
    err++;
    out.push({ erreur: String(e.message || e), tex });
  }
}
fs.writeFileSync(fout, JSON.stringify(out));
console.log(`${items.length} formules, ${err} erreurs`);

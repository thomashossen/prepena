"""Compilation des dessins TikZ en SVG (pdflatex puis pdftocairo), avec cache par empreinte."""
import os, json, subprocess, sys, tempfile, shutil
from concurrent.futures import ThreadPoolExecutor

ICI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
OUT = os.path.join(SITE, 'assets/img/dessins')
PREAMBULE = r"""\documentclass[tikz,border=3pt]{standalone}
\usepackage[utf8]{inputenc}\usepackage[T1]{fontenc}\usepackage{lmodern}
\usepackage{amsmath,amssymb,mathtools,bm,eurosym,pifont,array,multirow}
\pgfkeys{/pgf/number format/.cd,use comma,1000 sep={\,}}
\usepackage{pgfplots}\usepgfplotslibrary{fillbetween}\pgfplotsset{compat=1.18}
\pgfplotsset{soldot/.style={only marks,mark=*}}\pgfplotsset{holdot/.style={fill=white,only marks,mark=*}}
\usetikzlibrary{shapes,positioning,arrows,arrows.meta,calc,patterns,decorations.pathreplacing,decorations.markings,fit,backgrounds,matrix,shadows}
\definecolor{chapa}{RGB}{41,0,0}\definecolor{chapb}{RGB}{138,30,44}\definecolor{chapc}{RGB}{181,101,29}\definecolor{chapd}{RGB}{200,150,60}\definecolor{chape}{RGB}{94,19,32}\definecolor{chapf}{RGB}{168,65,78}
\definecolor{risklow}{rgb}{0.85,0.93,0.82}\definecolor{riskmed}{rgb}{1.00,0.95,0.80}\definecolor{riskhigh}{rgb}{0.97,0.80,0.67}
\definecolor{riskvhigh}{rgb}{0.96,0.70,0.50}\definecolor{riskcrit}{rgb}{0.88,0.40,0.40}
\providecommand{\mathds}{\mathbb}\newcommand{\R}{\mathds R}\newcommand{\N}{\mathds N}\newcommand{\ee}{\mathrm{e}}\newcommand{\dd}{\mathrm{d}}
\renewcommand{\P}{\mathds P}\newcommand{\E}[1]{\mathds E\left[#1\right]}
\newcommand{\myind}[1]{\textbf{#1}}\providecommand{\og}{«~}\providecommand{\fg}{~»}
\begin{document}
"""


def compiler(item):
    h, src = item
    svg = os.path.join(OUT, h + '.svg')
    if os.path.exists(svg):
        return h, 'cache'
    d = tempfile.mkdtemp()
    try:
        open(os.path.join(d, 'd.tex'), 'w', encoding='utf-8').write(PREAMBULE + src + '\n\\end{document}\n')
        r = subprocess.run(['pdflatex', '-interaction=nonstopmode', '-halt-on-error', 'd.tex'], cwd=d, capture_output=True, timeout=180)
        if r.returncode != 0:
            log = open(os.path.join(d, 'd.log'), encoding='latin-1').read()
            err = [l for l in log.split('\n') if l.startswith('!')][:3]
            return h, 'ERREUR ' + ' | '.join(err)
        subprocess.run(['pdftocairo', '-svg', 'd.pdf', 'd.svg'], cwd=d, check=True, capture_output=True)
        shutil.copy(os.path.join(d, 'd.svg'), svg)
        return h, 'ok'
    finally:
        shutil.rmtree(d, ignore_errors=True)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    items = json.load(open(os.path.join(ICI, 'travail', 'dessins.json'), encoding='utf-8'))
    with ThreadPoolExecutor(2) as ex:
        res = list(ex.map(compiler, items.items()))
    for h, r in res:
        if r.startswith('ERREUR'):
            print(h, r)
    print(sum(1 for _, r in res if r in ('ok', 'cache')), 'sur', len(res))

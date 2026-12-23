"""Questions de compréhension en bas des pages de cours.

Chaque module qcm_chN.py définit un dictionnaire Q : identifiant de page (« 1.1.1.1 ») ->
liste de questions (énoncé, bonne réponse, [réponses fausses], explication).
La bonne réponse est écrite en premier ; l'ordre affiché est mélangé de façon stable.
*texte* donne de l'italique.
"""
import hashlib, random, re, importlib
from latex2html import esc, typo_fr
import apostrophes

Q = {}
for _m in ('qcm_ch1', 'qcm_ch2', 'qcm_ch3', 'qcm_ch4', 'qcm_ch5', 'qcm_ch6', 'qcm_audit'):
    try:
        Q.update(importlib.import_module(_m).Q)
    except ModuleNotFoundError:
        pass


def _fmt(t):
    t = apostrophes.texte(typo_fr(esc(t)))
    return re.sub(r'\*(?!\s)([^*]+)\*', r'<em>\1</em>', t)   # « x1* = x2* » : une étoile suivie d'une espace n'ouvre pas l'italique


# inversion des pages 5.4.2.3 et 5.4.2.4 (reorg_542, 21 décembre 2026) : les questions suivent leur page
Q['5.4.2.3'], Q['5.4.2.4'] = Q['5.4.2.4'], Q['5.4.2.3']
# inversion des sous-sections 6.3.2 et 6.3.3 (reorg_63, 21 décembre 2026)
import reorg_63 as _r63
Q = {_r63.nouveau_numero(k): v for k, v in Q.items()}


def html(pid):
    qs = Q.get(pid)
    if not qs:
        return ''
    h = ['<section class="comprehension" id="comprehension"><h2>Questions de compréhension</h2>'
         '<p aria-live="polite" class="qcm-score"></p>']
    for n, (q, bonne, fausses, exp) in enumerate(qs, 1):
        opts = [bonne] + list(fausses)
        ordre = list(range(len(opts)))
        random.Random(int(hashlib.md5(f'{pid}#{n}'.encode()).hexdigest(), 16)).shuffle(ordre)
        ok = ordre.index(0)
        bt = ''.join(f'<button class="qopt" data-i="{i}" type="button">{_fmt(opts[j])}</button>' for i, j in enumerate(ordre))
        h.append(f'<div class="qcm" data-ok="{ok}"><p class="qq"><span class="qn">{n}</span>{_fmt(q)}</p>'
                 f'<div class="qopts">{bt}</div><div class="qexp" hidden=""><p>{_fmt(exp)}</p></div></div>')
    h.append('<p class="qcm-actions"><button class="lien-bouton" data-action="qcm-reset" type="button">Recommencer les questions</button></p></section>')
    return ''.join(h)

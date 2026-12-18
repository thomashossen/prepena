"""Blocs supprimés à la demande de l'auteur, repérés par une expression régulière plutôt que par leur texte exact (les
retouches successives en modifient le détail). SUPPRIMER : (page, motif) ; chaque motif doit retirer exactement un bloc.
FUSIONNER : (page, début du titre) ; la partie ainsi désignée perd son titre et rejoint la partie qui la précède."""
import re

SUPPRIMER = [
    # focus « Le regard d'un insider de la finance » (demande de l'auteur, 17 décembre 2026, 22 h 11)
    ('2.4.2.2', r"(?:\\medskip\s*)?\\begin\{focus\}\s*\\textbf\{Le regard d[’']un \\emph\{insider\}.*?\\end\{focus\}"),
    # barème de l'impôt et solution restés après le retrait de l'exercice « Capacité d'emprunt », couvert par le problème
    # mcaf4 (remarque de l'auteur, 18 décembre 2026, 0 h 50)
    ('4.1.3.3', r"\\begin\{table\}(?:(?!\\end\{table\}).)*?Tranches de revenus annuels.*?\\end\{table\}\s*\\begin\{proof\}\[Solution\].*?\\end\{proof\}"),
    # paragraphe « Lecture » de la figure du carnet d'ordres : repris dans la note de la figure, en petit sans empattement,
    # à la suite du commentaire (demande de l'auteur, 18 décembre 2026, 1 h 00 ; figures_tiers.carnet)
    ('4.2.2.2', r"\{\\footnotesize\s*\\textbf\{Lecture\s*:?\}.*?à proprement parler\.\}"),
]


FUSIONNER = [
    # 5.4.2.2 : « Comment préserver le système de retraite par répartition ? » rejoint « Le système redistributif français
    # en tension » (demande de l'auteur, 18 décembre 2026, 1 h 34 ; quatre paragraphes au total)
    ('5.4.2.2', "Comment préserver le système de retraite par répartition"),
]


def appliquer(pages):
    for pid, motif in SUPPRIMER:
        p = pages[pid]
        n = 0
        champs = [(p, 'intro')] + [(pa, 1) for pa in p['parties']]
        for c, k in champs:
            c[k], m = re.subn(motif, '', c[k], flags=re.S)
            n += m
        if n != 1:
            raise SystemExit(f'suppressions : {n} bloc(s) retiré(s) en {pid} au lieu de 1 ({motif[:50]})')
    for pid, debut in FUSIONNER:
        parties = pages[pid]['parties']
        idx = [i for i, pa in enumerate(parties) if pa[0].strip().startswith(debut)]
        if len(idx) != 1 or idx[0] == 0:
            raise SystemExit(f'suppressions : partie « {debut[:40]} » introuvable ou première en {pid}')
        i = idx[0]
        parties[i - 1][1] = parties[i - 1][1].rstrip() + '\n\n' + parties[i][1].lstrip()
        del parties[i]

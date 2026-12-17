"""Blocs supprimés à la demande de l'auteur, repérés par une expression régulière plutôt que par leur texte exact (les
retouches successives en modifient le détail). SUPPRIMER : (page, motif) ; chaque motif doit retirer exactement un bloc."""
import re

SUPPRIMER = [
    # focus « Le regard d'un insider de la finance » (demande de l'auteur, 17 décembre 2026, 22 h 11)
    ('2.4.2.2', r"(?:\\medskip\s*)?\\begin\{focus\}\s*\\textbf\{Le regard d[’']un \\emph\{insider\}.*?\\end\{focus\}"),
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

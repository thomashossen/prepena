"""Corrections de fond des corrigés d'annales (erreurs avérées), appliquées après l'import.
GLOBAL : passages repris dans plusieurs corrigés (et souvent dans le cours) ; PAR_EPREUVE : clef « id » ou « id#n ».
Chaque correction : (texte exact tel qu'affiché, remplacement). Voir le journal des corrections."""
import re

GLOBAL = [
    # Le Federal Reserve Act date de 1913 ; le mandat dual vient du Federal Reserve Reform Act de 1977.
    ('alors que le Federal Reserve Act de 1977 confie', 'alors que le Federal Reserve Act de 1913, modifié par le Federal Reserve Reform Act de 1977, confie'),
    ('alors que le <em>Federal Reserve Act</em> de 1977 confie', 'alors que le <em>Federal Reserve Act</em> de 1913, modifié par le <em>Federal Reserve Reform Act</em> de 1977, confie'),
]

PAR_EPREUVE = {
}


def _variantes(a):
    v = [a, re.sub(r' ([%;:!?»])', ' \\1', a).replace('« ', '« ')]
    return v + [x.replace("'", '’') for x in v]


def appliquer(html, cle_id, n):
    """Renvoie (html corrigé, nombre de corrections appliquées, corrections introuvables propres à l'épreuve)."""
    faites, manquantes = 0, []
    for a, b in GLOBAL:
        for v in _variantes(a):
            if v in html:
                html = html.replace(v, b)
                faites += 1
                break
    for cle in (cle_id, f'{cle_id}#{n}'):
        for a, b in PAR_EPREUVE.get(cle, []):
            for v in _variantes(a):
                if v in html:
                    html = html.replace(v, b)
                    faites += 1
                    break
            else:
                manquantes.append(a[:60])
    return html, faites, manquantes

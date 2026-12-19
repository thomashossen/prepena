"""Lettres APA rendues nécessaires par la propagation des renforts entre concours.
corriger() est appelé par annales_renfort.appliquer(), une fois tous les renforts appliqués."""
from annales_reprise import REPRISE

# (début du titre, passage, passage lettré, clef lettrée)
LETTRES = [
    ('pourquoi la france sest elle desindustrialisee', 'des personnes en emploi en 2024, selon l’INSEE (2025)',
     'des personnes en emploi en 2024, selon l’INSEE (2025a)', 'INSEE2025EmploiSecteurs@a'),
    ('pourquoi la france sest elle desindustrialisee', 'en moyenne dans l’Union, selon l’INSEE (2025)',
     'en moyenne dans l’Union, selon l’INSEE (2025b)', 'INSEE2025CoutTravail@b'),
    # note INSP CB4 2026 : deux publications INSEE de 2024 (« Exploitants agricoles » < « L’agriculture face… »)
    ('insp-cb4-2026#1', 'L’INSEE (2024) estime', 'L’INSEE (2024b) estime', 'INSEE2024EnvAgri@b'),
    ('insp-cb4-2026#1', 'selon l’INSEE (2024), 36 000', 'selon l’INSEE (2024b), 36 000', 'INSEE2024EnvAgri@b'),
    ('insp-cb4-2026#1', 'dont l’INSEE (2024) documente', 'dont l’INSEE (2024b) documente', 'INSEE2024EnvAgri@b'),
    # Police, « les risques pour l’innovation… » : deux publications de la Commission européenne de 2025
    ('les risques pour linnovation dune regulation', 'repris par la Commission européenne (2025).', 'repris par la Commission européenne (2025b).', 'CommissionUEI2025@b'),
]


def corriger():
    for titre, ancien, nouveau, clef in LETTRES:
        for c, r in REPRISE.items():
            if not c.split('|')[-1].startswith(titre):
                continue
            t = ' '.join(p for p in r['p'] if isinstance(p, str))
            # seulement si les deux publications de même auteur et même année sont citées dans ce corrigé
            if not all(a in t or n in t for _, a, n, _ in [x for x in LETTRES if x[0] == titre]):
                continue
            for i, p in enumerate(r['p']):
                if isinstance(p, str) and ancien in p:
                    r['p'][i] = p.replace(ancien, nouveau)
            base = clef.split('@')[0]
            if base in r['refs']:
                r['refs'][r['refs'].index(base)] = clef

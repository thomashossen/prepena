"""Lot C10 (19/12/2026) : libellés d'auteur des appels de citation écrits en clair dans les corrigés repris, alignés sur les
notices de la bibliographie (demandes de l'auteur : FMI → Fonds monétaire international, IRIS → Institut de relations
internationales et stratégiques, Ministère de la Transition écologique et solidaire → Ministère de la Transition écologique,
Observatoire français des conjonctures économiques → OFCE, Organisation des Nations unies pour l'alimentation et
l'agriculture → FAO, Service-public → Direction de l'information légale et administrative, Actu-juridique → Actu juridique).
Seuls les libellés suivis d'une année entre parenthèses, c'est-à-dire les appels de citation, sont touchés."""
import re
import annales_reprise as R

LIBELLES = [
    (r'(?:Entreprendre[ .])?Service[- .]?[Pp]ublic(?:\.(?:gouv\.)?fr)?', 'Direction de l’information légale et administrative'),
    (r'Organisation des Nations unies pour l’alimentation et l’agriculture', 'FAO'),
    (r'Actu-[Jj]uridique', 'Actu juridique'),
    (r'Direction générale des finances publiques', 'Direction générale des Finances publiques'),
    (r'\bFMI', 'Fonds monétaire international'),
    (r'\bIRIS', 'Institut de relations internationales et stratégiques'),
    (r'(?<=[Mm]inistère de la )Transition écologique et solidaire', 'Transition écologique'),
    (r'Observatoire français des conjonctures économiques(?: \(OFCE\))?', 'OFCE'),
]


def remplacer(t):
    for motif, nouveau in LIBELLES:
        t = re.sub(motif + r'(?= \(\d{4}[a-z]?[,)])', nouveau, t)
    return t


def corriger():
    n = 0
    for d in R.REPRISE.values():
        for i, p in enumerate(d['p']):
            if isinstance(p, str):
                q = remplacer(p)
                if q != p:
                    d['p'][i] = q
                    n += 1
    print('LIBELLÉS :', n, 'paragraphes de corrigés alignés sur les auteurs de la bibliographie')

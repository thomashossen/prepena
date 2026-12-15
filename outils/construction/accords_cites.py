"""Accord du verbe avec le nombre d'auteurs d'une citation (« comme le rappellent Smith (1776) » → « rappelle »).
Appliqué au texte LaTeX à la construction : le verbe qui précède ou suit immédiatement un \\cite{clef} unique."""
import re
import biblio

PAIRES = [('rappelle', 'rappellent'), ('souligne', 'soulignent'), ('note', 'notent'), ('montre', 'montrent'), ('explique', 'expliquent'),
          ('analyse', 'analysent'), ('mentionne', 'mentionnent'), ('ajoute', 'ajoutent'), ('précise', 'précisent'), ('indique', 'indiquent'),
          ('estime', 'estiment'), ('observe', 'observent'), ('insiste', 'insistent'), ('affirme', 'affirment'), ('considère', 'considèrent'),
          ('relève', 'relèvent'), ('constate', 'constatent'), ('démontre', 'démontrent'), ('propose', 'proposent'), ('suggère', 'suggèrent'),
          ('défend', 'défendent'), ('décrit', 'décrivent'), ('avance', 'avancent'), ('conclut', 'concluent'), ('expose', 'exposent'),
          ('développe', 'développent'), ('confirme', 'confirment'), ('résume', 'résument'), ('distingue', 'distinguent'), ('identifie', 'identifient'),
          ('met', 'mettent'), ('peut', 'peuvent'), ('voit', 'voient'), ('plaide', 'plaident'), ('écrit', 'écrivent'), ('définit', 'définissent'),
          ('retrace', 'retracent'), ('qualifie', 'qualifient'), ('juge', 'jugent'), ('caractérise', 'caractérisent'), ('explore', 'explorent'),
          ('étudie', 'étudient'), ('documente', 'documentent'), ('établit', 'établissent'), ('évalue', 'évaluent'), ('calcule', 'calculent'),
          ('chiffre', 'chiffrent'), ('rapporte', 'rapportent'), ('signale', 'signalent'), ('recense', 'recensent'), ('relate', 'relatent'),
          ('détaille', 'détaillent'), ('présente', 'présentent'), ('formalise', 'formalisent'), ('modélise', 'modélisent'), ('illustre', 'illustrent'),
          ('prévoit', 'prévoient'), ('anticipe', 'anticipent'), ('recommande', 'recommandent'), ('préconise', 'préconisent'), ('prône', 'prônent'),
          ('critique', 'critiquent'), ('conteste', 'contestent'), ('réfute', 'réfutent'), ('nuance', 'nuancent'), ('complète', 'complètent'),
          ('prolonge', 'prolongent'), ('reprend', 'reprennent'), ('fait', 'font'), ('dit', 'disent'), ('a', 'ont'), ('est', 'sont'),
          ('soutient', 'soutiennent'), ('obtient', 'obtiennent'), ('trouve', 'trouvent'), ('mesure', 'mesurent'), ('teste', 'testent'),
          ('compare', 'comparent'), ('interprète', 'interprètent'), ('rappelait', 'rappelaient'), ('montrait', 'montraient'),
          ('soulignait', 'soulignaient'), ('notait', 'notaient'), ('estimait', 'estimaient'), ('observait', 'observaient'),
          ('évoque', 'évoquent'), ('discute', 'discutent'), ('situe', 'situent'), ('décompose', 'décomposent'), ('attribue', 'attribuent'),
          ('associe', 'associent'), ('lie', 'lient'), ('relie', 'relient'), ('oppose', 'opposent'), ('insistait', 'insistaient')]
SG = {s: p for s, p in PAIRES}
PL = {p: s for s, p in PAIRES}
V = '|'.join(sorted(set(SG) | set(PL), key=len, reverse=True))
# verbe placé juste avant la citation (« comme le rappellent \cite{X} »), sans autre citation coordonnée ensuite
AVANT = re.compile(r'(?:(?<=\bl\')|(?<=\bl’)|(?<![\wÀ-ÿ’\'-]))(' + V + r')(\s+\\cite[tp]?\{([^},]+)\})(?!\s*(?:et|,)\s*(?:l[\'’]\s*|la\s+|le\s+|les\s+|du\s+|de\s+la\s+|de\s+l[\'’]\s*)?\\cite)')
# citation sujet suivie du verbe (« \cite{X} montrent que »), non précédée d'une autre citation ni d'un crochet
# seulement quand la citation ouvre la phrase ou la proposition (après « . », « ; », « : », « , » ou en début de ligne) :
# « les travaux de \cite{X} montrent » a pour sujet « les travaux », non la citation
APRES = re.compile(r'((?:^|(?<=[.;:!?,]\s)|(?<=\n))\\cite[tp]?\{([^},]+)\}\s+)(' + V + r')(?![\wÀ-ÿ’\'-])', re.M)


def _nombre(bib, k):
    e = bib.ent.get(k)
    if not e:
        return None
    a = e.get('author') or e.get('editor') or ''
    a_ = a
    while re.search(r'\{[^{}]*\}', a_):                 # institutions entre accolades : « and » interne ignoré
        a_ = re.sub(r'\{[^{}]*\}', 'X', a_)
    noms = [x for x in re.split(r'\s+and\s+', a_.strip()) if x.strip()]
    if not noms:
        return 1
    if len(noms) > 1 or noms[-1].strip() == 'others':
        return 2
    return 1


def accorder(t, bib, stats=None):
    def f_avant(m):
        v, k = m.group(1), m.group(3).strip()
        n = _nombre(bib, k)
        nv = SG.get(v) if (n == 2 and v in SG and v not in ('a', 'est', 'met', 'fait', 'dit', 'note', 'mesure', 'critique', 'juge', 'lie')) else (PL.get(v) if n == 1 and v in PL else v)
        if nv != v and stats is not None:
            stats.append((v, nv, k))
        return nv + m.group(2)

    def f_apres(m):
        v, k = m.group(3), m.group(2).strip()
        n = _nombre(bib, k)
        nv = SG.get(v) if (n == 2 and v in SG) else (PL.get(v) if n == 1 and v in PL else v)
        if nv != v and stats is not None:
            stats.append((v, nv, k))
        return m.group(1) + nv
    t = AVANT.sub(f_avant, t)
    t = APRES.sub(f_apres, t)
    return t

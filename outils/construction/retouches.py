"""Retouches du texte LaTeX (erreurs avérées), appliquées après le découpage.
Chaque retouche : (texte exact, remplacement, nombre attendu). Voir le journal des corrections."""

R = [
    # 1.1 — citation attribuée à Hayek (1945) : elle vient de « The Dilemma of Specialization » (1956) ; discours indirect.
    ("Un économiste qui n’est qu’économiste n’est pas un économiste; même, un économiste qui n’est qu’économiste peut devenir dangereux, selon \\cite{Hayek1945}.",
     "Selon \\cite{Hayek1956}, nul ne peut être un grand économiste s’il n’est qu’économiste, et un économiste qui n’est qu’économiste risque même de devenir une nuisance, sinon un réel danger.", 1),
    # QRC « Les rendements décroissants » : deux contresens.
    ("révélant l'accélération progressive du besoin de cultiver des terres moins productives",
     "hausse qui, loin de traduire la mise en culture de terres moins fertiles, témoigne déjà des progrès des techniques agricoles", 1),
    ("tendance déflationnaire qu'aurait logiquement produite la loi ricardienne",
     "hausse du prix du blé qu'aurait logiquement produite la loi ricardienne", 1),
    # 5.2.1.3 Solow : signe de la dépréciation dans le passage du discret au continu.
    ("&\\iff K(t+1)-K(t)=I(t)+\\delta K(t)\\\\", "&\\iff K(t+1)-K(t)=I(t)-\\delta K(t)\\\\", 1),
    ("&\\iff \\frac{K(t+1)-K(t)}{(t+1)-t}=I(t)+\\delta K(t)\\\\", "&\\iff \\frac{K(t+1)-K(t)}{(t+1)-t}=I(t)-\\delta K(t)\\\\", 1),
    ("&\\iff K'(t)+o(1)=I(t)+\\delta K(t)", "&\\iff K'(t)+o(1)=I(t)-\\delta K(t)", 1),
    # l'état stationnaire est à l'intersection avec l'investissement s k^alpha, non avec la production k^alpha
    ("coupe la courbe d'équation $\\widetilde{k}\\mapsto \\widetilde{k}^\\alpha$", "coupe la courbe d'équation $\\widetilde{k}\\mapsto s\\widetilde{k}^\\alpha$", 2),
    # la figure est tracée avec alpha = 0,25 (k* = 0,715)
    ("$\\alpha=0.2$ et $s=0.35$", "$\\alpha=0.25$ et $s=0.35$", 1),
    ("{{$s\\widetilde{k}^*$}}", "{{$s\\widetilde{y}^*$}}", 1),
    ("(1+\\gamma)(1+n)\\widetilde{k}(t+1)-(1+\\delta)\\widetilde{k}(t)", "(1+\\gamma)(1+n)\\widetilde{k}(t+1)-(1-\\delta)\\widetilde{k}(t)", 1),
    # 2.4.3.2 : SLI = service level indicators (indicateurs de niveau de service), non « soutien logistique intégré ».
    ("\\myind{soutien logistique intégré}, SLI", "\\emph{service level indicators}, SLI", 1),
    # 2.1.3.2 : dénomination officielle de l'APE
    ("Agence de participation de l'État", "Agence des participations de l'État", None),
    # mention de la préparation d'origine retirée (1.3.1.2)
    ("La connaissance du cours dispensé à l’ISP est donc indispensable", "La connaissance du cours est donc indispensable", 1),
    # coquilles
    ("McKinsley", "McKinsey", 2), ("citizenship bahaviour", "citizenship behaviour", None),
    # 4.1.2.1 : le Federal Reserve Act date de 1913 ; le mandat dual vient du Federal Reserve Reform Act de 1977.
    ("alors que le \\emph{Federal Reserve Act} de 1977 confie", "alors que le \\emph{Federal Reserve Act} de 1913, modifié par le \\emph{Federal Reserve Reform Act} de 1977, confie", 1),
    # 4.1.1.2 : le SMIG est créé en 1950 ; c'est son indexation sur les prix (échelle mobile) qui date de 1952.
    ("comme en 1952 en France, lors de l’introduction du SMIG (ancêtre du SMIC), alors que l’inflation dépassait les 20~\\%,",
     "comme en France en 1952, lorsque le SMIG (ancêtre du SMIC, créé en 1950) fut indexé sur les prix dans un contexte de forte inflation,", 1),
    # 4.1.2.2 : la BCE a adopté la forward guidance en juillet 2013 (et non dès 2012).
    ("Dès 2012, elle a commencé à annoncer explicitement", "À partir de juillet 2013, elle a commencé à annoncer explicitement", 1),
    # renvois de type « table » et numéros de page
    ("la table~\\ref", "le tableau~\\ref", None), ("de la table~\\ref", "du tableau~\\ref", None), ("des tables~\\ref", "des tableaux~\\ref", None),
    ("les tables~\\ref", "les tableaux~\\ref", None),
]
import re

PAGE_REF = re.compile(r',?\s*pages?~\\pageref\{[^}]*\}(--\\pageref\{[^}]*\})?')


def _champs(arbres):
    for ch in arbres:
        yield ch, 'intro'
        for se in ch['sections']:
            yield se, 'intro'
            for su in se['sous']:
                yield su, 'intro'
                for p in su['pages']:
                    yield p, 'intro'
                    for part in p['parties']:
                        yield part, 1


def appliquer(arbres):
    compte = {i: 0 for i in range(len(R))}
    for obj, k in _champs(arbres):
        t = obj[k]
        for i, (a, b, n) in enumerate(R):
            c = t.count(a)
            if c:
                compte[i] += c
                t = t.replace(a, b)
        t = PAGE_REF.sub('', t)
        obj[k] = t
    for i, (a, b, n) in enumerate(R):
        if n is not None and compte[i] != n:
            print(f'RETOUCHE {i} : {compte[i]} occurrence(s) au lieu de {n} : {a[:60]}')
    return arbres

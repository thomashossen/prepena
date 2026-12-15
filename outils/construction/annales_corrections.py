"""Corrections de fond des corrigés d'annales (erreurs avérées), appliquées après l'import.
GLOBAL : passages repris dans plusieurs corrigés (et souvent dans le cours) ; PAR_EPREUVE : clef « id » ou « id#n ».
Chaque correction : (texte exact tel qu'affiché, remplacement). Voir le journal des corrections."""
import re

GLOBAL = [
    # Le Federal Reserve Act date de 1913 ; le mandat dual vient du Federal Reserve Reform Act de 1977.
    ('alors que le Federal Reserve Act de 1977 confie', 'alors que le Federal Reserve Act de 1913, modifié par le Federal Reserve Reform Act de 1977, confie'),
    ('alors que le <em>Federal Reserve Act</em> de 1977 confie', 'alors que le <em>Federal Reserve Act</em> de 1913, modifié par le <em>Federal Reserve Reform Act</em> de 1977, confie'),
    # Coquilles (inspection du 15 décembre 2026)
    ('sans réel impact sur les taux de chômages implique', 'sans réel impact sur le taux de chômage impliquerait'),
    ('La révolution technologique qu’entraine l’Intelligence Artificielle', 'La révolution technologique qu’entraîne l’intelligence artificielle'),
    ('un actif intangibile source', 'un actif intangible source'),
    ('rechercher des efficacités internes', 'rechercher des gains d’efficacité internes'),
    ('un environnement règlementaire prévisible', 'un environnement réglementaire prévisible'),
    ('des défis de grandes ampleurs', 'des défis de grande ampleur'),
    ('elle fonc- tionne également', 'elle fonctionne également'),
    ('Altindag (2009,) instrumente', 'Altindag (2009) instrumente'),
    ('augmente les couts. Ces réseaux', 'augmente les coûts. Ces réseaux'),
    ('Une étude Européennes montre', 'Une étude européenne montre'),
    ('alors que le\xa0<em>Federal Reserve Act</em>\xa0de 1977 confie', 'alors que le\xa0<em>Federal Reserve Act</em>\xa0de 1913, modifié par le\xa0<em>Federal Reserve Reform Act</em>\xa0de 1977, confie'),
    # Dette publique fin 2024 : 3 305,3 Md€, soit 113,2 % du PIB (Insee Première n° 2054, mai 2025) ; « franchi le seuil de 3 305 milliards » n'a pas de sens
    ('a franchi en 2024 le seuil symbolique de 3\u202f305 milliards d’euros selon l’INSEE (2025), soit 113,2', 'atteignait fin 2024 3\u202f305 milliards d’euros selon l’INSEE (2025), soit 113,2'),
    ('a franchi en 2024 le seuil symbolique de 3 305 milliards d’euros selon l’INSEE (2025), soit 113,2', 'atteignait fin 2024 3 305 milliards d’euros selon l’INSEE (2025), soit 113,2'),
    ('a franchi en 2024 le seuil symbolique de 3\xa0305 milliards d’euros selon l’INSEE (2025), soit 113,2', 'atteignait fin 2024 3\xa0305 milliards d’euros selon l’INSEE (2025), soit 113,2'),
    # Références inexistantes ou erronées dans les corrigés (vérification du 15 décembre 2026)
    # « Duclos & Echevin (2020), Revue économique » n'existe pas : les chiffres cités sont ceux de l'Insee (France, portrait social 2019, fiche 4.4).
    ('(Duclos &amp; Echevin, 2020)', '(INSEE, 2019)'),
    ('(Duclos & Echevin, 2020)', '(INSEE, 2019)'),
    # Alesina, Favero et Giavazzi : l'article de synthèse est paru en 2019 (Journal of Economic Perspectives), non en 2018 dans le JEL.
    ('(Alesina et al., 2018)', '(Alesina et al., 2019)'),
    # Jackson et Pernoud, Annual Review of Economics, vol. 13 : 2021.
    ('Jackson et Pernoud (2020)', 'Jackson et Pernoud (2021)'),
    ('Jackson et Pernoud (2022)', 'Jackson et Pernoud (2021)'),
    # article cosigné par Bernard Hoekman
    ('(Bown, 2008)', '(Bown et Hoekman, 2008)'),
    # la première édition (1978) est de Kindleberger seul ; Aliber est coauteur à partir de 2005
    ('Kindleberger et Aliber (1978)', 'Kindleberger (1978)'),
    # l'étude MFA publiée dans Resources (2014) est de Giljum, Dittrich, Lieber et Lutter
    ('(Krausmann et al., 2014)', '(Giljum et al., 2014)'),
    ('Krausmann et al. (2014)', 'Giljum et al. (2014)'),
    # article paru en 2013 dans la Review of Environmental Economics and Policy
    ('(Ambec et al., 2011)', '(Ambec et al., 2013)'),
    # méta-analyse d'Oosterbeek, Sloof et van de Kuilen
    ('(Oosterbeek, 2004)', '(Oosterbeek et al., 2004)'),
    # « Baudry (2021), RFSP » introuvable : citation retirée ; doublons de mots
    ('caractérisées par caractérisées par', 'caractérisées par'),
    (' (Baudry, 2021)', ''),
    ('a ainsi chuté de de 11,9', 'a ainsi chuté de 11,9'),
    ('Covid-19 en 2020- 2021', 'Covid-19 en 2020-2021'),
    # l'article SSRN « Say's Law and the Classical Theory of Depressions » (2019) est de David Glasner ;
    # la lecture « pas de surproduction générale, mais des déséquilibres sectoriels » est celle de Kates (1998).
    ('l’examen historique proposé par Kates (2019)', 'l’examen historique proposé par Glasner (2019)'),
    ('L’interprétation proposée par Kates (2019)', 'L’interprétation défendue par Kates (1998)'),
]

PAR_EPREUVE = {
    # Sen, « Adam Smith and the Contemporary World », Erasmus Journal for Philosophy and Economics, 2010 (citée correctement ailleurs)
    'police-cb5-2027': [('ce qui conduit Kates (2003) à voir', 'ce qui conduit Johnson (2001) à voir')],
    'dgccrf-gea-cb2-2026': [('(Commission européenne, 2020)', '(Parlement européen et Conseil, 2020)')],
    # « Reddit AskEconomics » n'est pas une source : Krueger et Tuncer (1982) pour la Turquie, Amsden (1989) pour la discipline à l'exportation en Corée
    'dgccrf-officiel-2026#1': [
        ('des industries protégées, plusieurs secteurs demeurant non compétitifs après quinze à vingt ans de protection intensive (Reddit AskEconomics, 2024)', 'des industries protégées (Krueger et Tuncer, 1982)'),
        ('sans incitation à l’efficience (Reddit AskEconomics, 2024)', 'sans incitation à l’efficience (Amsden, 1989)'),
    ],
    # corrigé dont plusieurs références sont introuvables (Thoresen et Vattø 2020, Björklund et Freeman 2015, Bozio et Malgouyres 2018,
    # Bozio et Guillot 2021, Albouy et Legendre 2020, Landais 2020, CAE 2019, Godechot 2021, Banque de France 2022) : citations
    # remplacées par des travaux vérifiés ou retirées ; fiscalité du capital allemande et suédoise corrigée (taux proportionnels).
    'dh-cb4-2026': [
        ('En Norvège, par exemple, la taxation des dividendes est directement liée au niveau global de richesse du ménage, ce qui permet de redistribuer ces revenus de manière plus équitable (Thoresen &amp; Vattø, 2020).',
         'En Norvège, par exemple, la réforme fiscale de 2006 a soumis à l’impôt la part des dividendes excédant un rendement normal («\xa0modèle de l’actionnaire\xa0») tout en abaissant les taux marginaux supérieurs sur les salaires ; selon l’évaluation de Thoresen et al. (2012), cette réforme du système dual a renforcé l’effet redistributif de l’impôt.'),
        ('La Suède, de son côté, a mis en place des politiques fiscales encourageant les investissements à long terme tout en assurant une redistribution plus efficace des revenus issus des dividendes vers des programmes sociaux (Bjorklund &amp; Freeman, 2015).',
         'La Suède, de son côté, impose depuis la réforme de 1991 les revenus du capital à un taux proportionnel de 30\xa0% (impôt dual) et doit l’essentiel de sa faible inégalité à la compression des salaires et à l’ampleur de son État social (Björklund et Freeman, 1997).'),
        ('(Bozio &amp; Guillot, 2021\xa0; Piketty, 2019)', '(Piketty, 2019)'),
        ('(Bozio &amp; Guillot, 2021 ; Piketty, 2019)', '(Piketty, 2019)'),
        ('(Bozio &amp; Malgouyres, 2018)', '(France Stratégie, 2023)'),
        ('les mécanismes boursiers (Albouy &amp; Legendre, 2020)', 'les mécanismes boursiers (Arrondel et al., 2013)'),
        ('sont valorisés et enseignés (Albouy &amp; Legendre, 2020)', 'sont valorisés et enseignés'),
        ('pratiques anglo-saxonnes (Conseil d’Analyse Économique, 2019),', 'pratiques anglo-saxonnes,'),
        ('restant marginale (Conseil d’Analyse Économique, 2019)', 'restant marginale (France Stratégie, 2023)'),
        ('revenus du capital et du travail (Banque de France, 2022)', 'revenus du capital et du travail (France Stratégie, 2023)'),
        ('l’essentiel des dividendes distribués (Banque de France, 2022)', 'l’essentiel des dividendes distribués'),
        ('(Landais, 2020)', '(France Stratégie, 2023)'),
        ('(Godechot, 2021)', '(Godechot, 2007)'),
        ('À titre de comparaison, des pays comme l’Allemagne ou la Suède ont conservé une fiscalité plus progressive sur les revenus du capital, limitant ainsi partiellement la concentration des richesses au sommet (OCDE, 2021).',
         'À titre de comparaison, l’Allemagne (prélèvement libératoire de 25\xa0% depuis 2009) et la Suède (30\xa0% depuis 1991) imposent elles aussi les revenus du capital à un taux proportionnel\xa0: ce n’est donc pas la progressivité de l’impôt sur les dividendes, mais l’ensemble du système de prélèvements et de transferts, qui distingue ces pays (OCDE, 2018).'),
        ('services publics subventionnés (INSEE, 2020)', 'services publics subventionnés (INSEE, 2019)'),
        ('les écarts de richesse en France (INSEE, 2020)', 'les écarts de richesse en France (France Stratégie, 2023)'),
        ('parmi les ménages les plus aisés (Ministère de l’Économie et des Finances, 2018)', 'parmi les ménages les plus aisés'),
        ('(Piketty, 2014)', '(Piketty, 2013)'),
    ],
    'police-cb1-2027': [('comme le rappelle Sen (2013)', 'comme le rappelle Sen (2010)')],
}


def nettoyer_ponctuation(h):
    """Ponctuation mécanique des corrigés : « .. » → « . », « : : » → « : », espace manquante après un point (hors adresses)."""
    def texte(t):
        t = re.sub(r'(?<!\.)\.\.(?!\.)', '.', t)
        t = re.sub(r'(?<=\w)\.\s\.(?=\s|$)', '.', t)
        t = re.sub(r':(\s|\u00a0|\u202f)*:', ':', t)
        t = re.sub(r'(?<![/\w.@])([a-zà-ÿ]{3,})\.([A-ZÀ-Ý][a-zà-ÿ]{2,})(?![\w.]*/)', r'\1. \2', t)
        return t
    h = re.sub(r'([.!?…])((?:</[a-z]+>)+)\.(?!\.)', r'\1\2', h)       # « 2026.</strong>. »
    h = re.sub(r'([.!?…])<(em|strong|i|b)>\.</\2>', r'\1', h)            # « labellisées.<em>.</em> »
    h = re.sub(r'\[\s?\.\s\.\s\.\s?\]', '[…]', h).replace('. . .', '…')
    morceaux = re.split(r'(<[^>]+>)', h)
    dans_a = False
    for i, m in enumerate(morceaux):
        if m.startswith('<'):
            if re.match(r'<a\b', m): dans_a = True
            elif m.startswith('</a'): dans_a = False
            continue
        if not dans_a:
            morceaux[i] = texte(m)
    return ''.join(morceaux)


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

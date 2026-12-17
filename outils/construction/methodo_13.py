"""Pages de méthodologie 1.3.2 (demande de l'auteur, 17 décembre 2026) : les parties de compléments ajoutées en
fin de page (variantes de la composition, autres concours des questions courtes, commentaire aux douanes) sont
fondues dans l'introduction réécrite et dans les parties existantes, sans perte d'information ni redite ; leur
bloc « À retenir » passe à la fin de la nouvelle dernière partie. L'ordre des pages est fixé dans ajouts_audit.
Appliqué par ajouts_audit.apres, sur les numéros de construction (1.3.2.2 à 1.3.2.4)."""
import re

TITRES = {
    '1.3.2.2': "Méthodologie de la dissertation (DGDDI, DGCCRF, AAM)",
}

INTRO_1322 = r"""\noindent La dissertation, ou composition, d'économie est un exercice intellectuel et analytique: là où la note opérationnelle de l'INSP débouche sur des propositions, elle demande de comprendre, d'expliquer et de discuter les enjeux économiques d'une question en s'appuyant sur les outils conceptuels de la science économique. Trois concours la pratiquent sans dossier, selon des modalités qui commandent la gestion du temps et la préparation; la composition sur dossier des concours d'administrateur territorial et de directeur d'hôpital, qui obéit à une logique propre, fait l'objet de la page précédente.

Au concours d'\textbf{inspecteur de la DGCCRF}, l'épreuve à option consiste, selon l'arrêté du 10 février 2017, en une \og réponse à des questions et/ou commentaires d'un ou plusieurs textes\fg{}, en \textbf{trois heures} et pour un coefficient 1, qui représente pourtant la moitié des coefficients d'admissibilité. Le sujet prend en pratique la forme d'une dissertation unique, de deux dissertations ou d'une dissertation accompagnée d'une analyse de texte: la copie compte de \textbf{sept à douze pages} pour une dissertation unique, de \textbf{trois à six pages} par exercice lorsqu'il y en a deux. Les questions qui appellent un développement se traitent comme des compositions courtes, avec une introduction ramassée, un plan apparent en deux parties et une conclusion brève, et un soin particulier pour les notions d'économie industrielle (structures de marché, pouvoir de marché, concentration, régulation) qui correspondent au métier d'inspecteur; lorsque l'épreuve comporte un texte, c'est la méthode de l'analyse de textes, exposée plus loin, qui s'applique.

Au concours d'\textbf{inspecteur des douanes}, l'option \og analyse économique\fg{} prend la forme, selon l'arrêté du 8 janvier 2008 modifié, d'une \og composition sur un ou plusieurs sujets donnés et/ou [d'un] commentaire d'un ou plusieurs textes\fg{}, en \textbf{trois heures} et pour un coefficient 4. Le candidat doit s'attendre à deux configurations. Un sujet unique se traite comme une dissertation resserrée de \textbf{sept à douze pages}, avec une quarantaine de minutes de préparation, deux heures de rédaction et un quart d'heure de relecture; plusieurs sujets plus courts, voire un sujet et un texte, se partagent le temps au prorata du barème lorsqu'il est indiqué, à parts égales sinon. Le programme, qui date de 2008 et parle encore de \og Communauté économique européenne\fg{}, met au premier plan la comptabilité nationale, la monnaie, la répartition, l'économie internationale et les mouvements de l'activité économique: les exemples tirés du commerce extérieur, des politiques commerciales et des régimes de change y sont particulièrement bienvenus.

Au concours d'\textbf{administrateur des affaires maritimes}, enfin, la composition de l'option \og sciences économiques\fg{} dure \textbf{cinq heures}, ne s'appuie sur aucun document et pèse le coefficient 6, à égalité avec la composition d'histoire des idées et des faits du vingtième siècle et la note sur dossier. C'est la dissertation dans sa forme la plus exigeante: un plan de deux ou trois parties pleinement développées, une douzaine de pages et un stock personnel de chiffres, de dates et de références, puisque rien ne viendra les rappeler au candidat. L'économie des cinq heures s'en déduit: une heure environ pour analyser le sujet, mobiliser les connaissances et bâtir le plan détaillé, trois heures et demie de rédaction, une demi-heure de relecture; le jury lisant une copie longue, la lisibilité du plan (chapôs, transitions, titres soulignés) devient décisive. Les parties suivantes exposent la méthode commune à ces trois épreuves."""

INTRO_1323 = r"""\noindent Les questions à réponse courte constituent un exercice d'économie fondamentalement différent de la dissertation. Il s'agit de démontrer une maîtrise conceptuelle rapide et précise en répondant directement à une question posée, sans détour académique ni digression contextuelle. Cinq concours le pratiquent, dans des enveloppes de temps très différentes. Le concours d'\textbf{officier de police} propose généralement \textbf{quatre questions} en \textbf{deux heures}, et l'on attend environ \textbf{une page et demie à trois pages par sujet}. L'\textbf{inspection des Finances publiques} (IFP) propose \textbf{trois ou quatre questions} dans une épreuve de deux heures et demie qui comprend aussi, selon le guide de l'\cite{ENFiP2025GuideIFiP}, un questionnaire à choix multiples d'environ quarante questions, commun à toutes les options et portant sur l'environnement administratif, économique et financier, l'Union européenne, la culture numérique, le raisonnement logique et l'anglais; le candidat répartissant librement son temps entre les deux parties, il ne dispose guère, en pratique, que d'une heure et demie à une heure trois quarts pour les questions, dont chacune doit tenir en \textbf{vingt lignes environ}. Le concours de \textbf{contrôleur des finances publiques} (CFP) suit la même architecture en plus resserré: selon le guide de l'\cite{ENFiP2025GuideCFiP}, l'épreuve de deux heures s'ouvre sur une trentaine de questions à choix multiples, et chacune des trois ou quatre questions de l'option doit tenir dans le cadre prévu sur la copie, soit une \textbf{quinzaine de lignes}, tout dépassement étant sanctionné. Les concours d'\textbf{administrateur des Assemblées} offrent un traitement plus généreux: \textbf{quatre à cinq questions} à traiter en \textbf{quatre heures}, avec \textbf{trois à quatre pages par sujet}, dans une épreuve hybride qui porte à la fois sur l'économie et sur les finances publiques et peut comporter jusqu'à deux questions à dominante budgétaire selon la session; le Sénat a adopté ce format, sur le modèle de l'Assemblée nationale, depuis le concours ouvert en 2025."""

FIN_1323 = [
    ("Mobiliser les références et les chiffres avec efficacité", r"""Le format de quinze lignes, le plus contraignant, montre ce que cette densité signifie. Soit la question \og Qu'est-ce que l'effet d'éviction?\fg{}. Une réponse efficace commence par la définition, qui cadre le sujet: l'effet d'éviction désigne la réduction de la dépense privée, principalement de l'investissement, provoquée par une hausse de la dépense publique, de sorte que l'effet net de la relance sur l'activité est inférieur à ce qu'annonce le multiplicateur keynésien. Elle expose ensuite le mécanisme, en deux phrases: dans le modèle IS/LM, une hausse de la dépense publique financée par l'emprunt élève le revenu, donc la demande de monnaie de transaction, ce qui, à offre de monnaie donnée, élève le taux d'intérêt et décourage l'investissement privé; l'éviction est nulle dans la trappe à liquidité et totale lorsque la courbe LM est verticale, cas classique. Elle se termine par une donnée et une nuance: les multiplicateurs budgétaires estimés en période de taux plancher, durant la crise de la zone euro, ont été nettement supérieurs à ceux qu'anticipaient les organisations internationales, comme l'ont établi \cite{BlanchardLeigh2013}, ce qui montre que l'ampleur de l'éviction dépend de la politique monétaire et de la position dans le cycle. Définition, mécanisme, résultat empirique et nuance tiennent en une quinzaine de lignes: c'est la densité que le correcteur attend."""),
]

CFIP_1323 = r"""Le guide des contrôleurs publié par l'\cite{ENFiP2025GuideCFiP} résume les mêmes exigences pour le format le plus court: cadrer d'abord la question pour montrer qu'on l'a comprise, développer ensuite selon un ordre logique, éviter l'effet catalogue, distinguer les questions en \og pourquoi\fg{}, qui appellent une explication, de celles en \og quels sont\fg{}, qui appellent une typologie raisonnée, et, pour les exercices, présenter les calculs."""

TEMPS_1323 = r"""Pour les \textbf{concours de police et de l'Inspection des Finances publiques} (deux heures pour quatre questions au plus à la police, environ une heure trois quarts pour trois ou quatre questions à l'IFP une fois le questionnaire à choix multiples traité), la gestion recommandée du temps total est la suivante: environ un quart d'heure pour la lecture attentive des quatre questions et le choix éventuel de l'ordre de traitement, puis 20 à 25 minutes de rédaction pour chaque sujet proposé. Pour le concours Police en particulier, vous consacrerez environ cinq minutes à la rédaction de l'introduction, entre sept et dix minutes à rédiger chaque partie et autour de trois minutes pour conclure efficacement. Il vous restera alors de l'ordre d'une dizaine de minutes pour la relecture et les corrections finales en fin d'épreuve. Au vu de la difficulté de basculer rapidement entre quatre sujets intrinsèquement différents dans un laps de temps somme toute très restreint, il est évident que vous ne devriez pas chercher la perfection; recherchez plutôt la clarté et l'exhaustivité de votre réponse. Au concours de contrôleur, le même guide recommande de réserver au moins une heure aux trois ou quatre questions de l'option, soit une quinzaine de minutes par question, le reste de l'épreuve allant au questionnaire à choix multiples.

Pour les \textbf{concours d'administrateur des Assemblées} (quatre à cinq questions en quatre heures), la répartition demeure assez analogue en pourcentage: environ un quart d'heure pour la lecture attentive des quatre questions et le choix éventuel de l'ordre de traitement, puis environ 40 minutes (pour cinq questions à traiter) à 55 minutes (pour quatre questions à traiter) par sujet. Consacrez autour de douze minutes à votre introduction, six à sept minutes par sous-partie (pour cinq questions à traiter) ou neuf à dix minutes par sous-partie (pour quatre questions à traiter). Il devrait vous rester trois à quatre minutes pour rédiger une brève conclusion et de l'ordre d'une dizaine de minutes pour relire l'ensemble de votre copie. Cette enveloppe temporelle plus généreuse vous permet ainsi d'élaborer une mini-dissertation avec une véritable structure (introduction, deux parties comportant chacune deux sous-parties, conclusion), tout en maintenant une cadence de production soutenable.

Un point crucial: \textbf{ne répondez pas nécessairement aux questions dans l'ordre proposé} si cet ordre ne correspond pas à vos forces. Identifiez les deux ou trois sujets sur lesquels vous vous sentez les plus à l'aise, traitez-les d'abord en profondeur (c'est là que vous marquerez les points), puis abordez les sujets plus difficiles avec le temps restant. Les correcteurs ne vous tiendront pas rigueur d'un changement d'ordre; ils cherchent avant tout à évaluer votre maîtrise économique. Mieux vaut deux excellentes réponses et deux réponses honnêtes qu'une série uniforme de réponses tièdes: vous êtes noté assez globalement (il est faux de dire que chaque question est sur cinq points; le correcteur, en général, apprécie la copie dans son ensemble). En revanche, \textbf{traitez absolument l'intégralité des questions}: l'impasse totale sur un sujet est lourdement sanctionnée et peut conduire à une note éliminatoire, quand bien même les réponses aux autres sujets traités seraient exceptionnelles."""

INTRO_1324 = r"""\noindent L'analyse d'un ou de plusieurs textes est un exercice qui se fait de plus en plus rare: il n'est plus proposé qu'aux concours d'inspecteur de la DGCCRF et d'inspecteur des douanes, dont les textes prévoient respectivement une \og réponse à des questions et/ou commentaires d'un ou plusieurs textes\fg{} et une \og composition sur un ou plusieurs sujets donnés et/ou commentaire d'un ou plusieurs textes\fg{}, en trois heures dans les deux cas, et encore pas tous les ans. Aux douanes, le jury choisit ainsi entre une composition, un commentaire ou la combinaison des deux; lorsqu'il les combine, la tentation est de traiter le texte comme un simple document d'appoint, et c'est une erreur: le commentaire doit être traité pour lui-même, avec sa thèse, son contexte et sa discussion, et le temps réparti au prorata du barème lorsqu'il est indiqué, à parts égales sinon. L'exercice est pourtant des plus utiles au-delà de ces deux concours: même si j'ai voulu ce cours comme autosuffisant -- ce qui vous dispense d'acheter de coûteux manuels d'économie --, vous devez naturellement vous tenir informé de l'actualité économique, et de l'actualité tout court, votre concours ne se limitant pas au champ de l'économie. La presse de qualité en est le premier vecteur. Apprenez alors à lire l'actualité de manière active: lorsqu'un article retient votre attention, demandez-vous comment vous pourriez mobiliser son contenu dans vos notes opérationnelles, vos compositions ou vos questions courtes, et posez-vous des questions sur ce que vous lisez; ce sera la meilleure manière d'approfondir les notions de ce cours et de les mettre à l'épreuve du réel."""

FIN_1324 = [
    ("Première phase", r"""Aux douanes, cette lecture tient compte de la nature des textes proposés: le programme accordant une place centrale à l'économie internationale, à la monnaie et à la comptabilité nationale, il faut s'attendre à des extraits de rapports d'institutions (Organisation mondiale du commerce, Fonds monétaire international, Commission européenne, direction générale du Trésor) ou d'économistes classiques du commerce international, et savoir situer immédiatement la position de l'auteur dans le débat entre libre-échange et protection, ou entre changes fixes et flottants. Le commentaire gagne aussi à replacer le texte dans les ordres de grandeur du commerce extérieur français (solde des échanges de biens, poids de l'Union européenne dans les échanges, contribution des services), à condition de les dater et d'en citer la source."""),
]

RESUME_1324 = r"""Le commentaire n'est jamais un résumé: une copie qui se contente de reformuler l'argumentation de l'auteur, même fidèlement, n'obtient pas la moyenne, car elle ne montre ni la capacité à situer le texte dans un courant de pensée ni celle de le confronter aux faits et aux théories concurrentes."""

_RET = re.compile(r'\\begin\{retenir\}.*?\\end\{retenir\}', re.S)
DERNIERES = {
    '1.3.2.2': "Les variantes de la composition selon les concours",
    '1.3.2.3': "Les autres concours et un exemple de réponse en quinze lignes",
    '1.3.2.4': "Le commentaire de textes aux douanes",
}


def appliquer(pages):
    import enrichir_cours
    for pid, titre in TITRES.items():
        pages[pid]['titre'] = titre
    for pid, intro in (('1.3.2.2', INTRO_1322), ('1.3.2.3', INTRO_1323), ('1.3.2.4', INTRO_1324)):
        pages[pid]['intro'] = '\n' + intro + '\n'
    # retrait des parties de compléments ; leur « À retenir » passe à la fin de la nouvelle dernière partie
    for pid, titre in DERNIERES.items():
        parties = pages[pid]['parties']
        if not parties or not parties[-1][0].startswith(titre[:30]):
            raise SystemExit(f'methodo_13 : partie « {titre} » introuvable en fin de {pid}')
        ret = _RET.findall(parties[-1][1])
        parties.pop()
        if ret:
            if _RET.search(parties[-1][1]):
                raise SystemExit(f'methodo_13 : deux blocs « À retenir » en {pid}')
            parties[-1][1] = parties[-1][1].rstrip() + '\n\n' + ret[-1] + '\n'
    # demande de l'auteur (17 décembre 2026, 12 h 19) : le résumé du guide des contrôleurs prolonge, sans saut de
    # ligne, le paragraphe consacré au format de l'IFP
    for partie in pages['1.3.2.3']['parties']:
        if partie[0].startswith('Structure et formalisme'):
            nouveau, n = re.subn(r"(imposées par l[’']épreuve\.)", lambda m: m.group(1) + ' ' + CFIP_1323, partie[1], count=1)
            if n != 1:
                raise SystemExit('methodo_13 : paragraphe IFP introuvable en 1.3.2.3')
            partie[1] = nouveau
            break
    else:
        raise SystemExit('methodo_13 : partie « Structure et formalisme » introuvable en 1.3.2.3')
    # demande de l'auteur (17 décembre 2026, 12 h 21) : la partie sur la gestion du temps est remplacée par la
    # version réorganisée qu'il a fournie ; le bloc « À retenir » qui la suit est conservé
    for partie in pages['1.3.2.3']['parties']:
        if partie[0].startswith('Gérer le temps'):
            k = partie[1].find('\\begin{retenir}')
            avant = partie[1] if k < 0 else partie[1][:k]
            if 'Un point crucial' not in avant or '\\begin' in avant:
                raise SystemExit('methodo_13 : contenu inattendu dans « Gérer le temps » en 1.3.2.3')
            partie[1] = '\n' + TEMPS_1323 + '\n\n' + ('' if k < 0 else partie[1][k:])
            break
    else:
        raise SystemExit('methodo_13 : partie « Gérer le temps » introuvable en 1.3.2.3')
    # demande de l'auteur (17 décembre 2026, 12 h 24) : en 1.3.2.4, les deux paragraphes sur la lecture du texte
    # sont réunis, et la partie sur la question ouverte est réorganisée (la mise en garde contre le résumé rejoint
    # le premier paragraphe, l'introduction forme un paragraphe propre)
    faits = set()
    for partie in pages['1.3.2.4']['parties']:
        if partie[0].startswith('Première phase'):
            partie[1], n = re.subn(r"(plutôt que naïveté\.)\s*\n\s*\n\s*(Procédez enfin)", r"\1 \2", partie[1], count=1)
            if n == 1:
                faits.add('lecture')
        elif partie[0].startswith('Premier cas'):
            partie[1], n = re.subn(r"(entièrement rédigées\.)\s+(L['’]introduction doit présenter)",
                                   lambda m: m.group(1) + ' ' + RESUME_1324 + '\n\n' + m.group(2), partie[1], count=1)
            if n == 1:
                faits.add('question')
    if faits != {'lecture', 'question'}:
        raise SystemExit(f'methodo_13 : réorganisation de 1.3.2.4 incomplète ({sorted(faits)})')
    FIN = [('1.3.2.3', t, x) for t, x in FIN_1323] + [('1.3.2.4', t, x) for t, x in FIN_1324]
    enrichir_cours._appliquer(pages, [], [], FIN, {}, 'methodo_13')

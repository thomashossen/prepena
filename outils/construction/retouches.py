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
    ("de la table~\\ref", "du tableau~\\ref", None), ("des tables~\\ref", "des tableaux~\\ref", None),
    ("les tables~\\ref", "les tableaux~\\ref", None), ("la table~\\ref", "le tableau~\\ref", None),
    # MiCA est un règlement (applicable directement) : l'ordonnance du 15 octobre 2024 adapte le droit français, elle ne « transpose » pas
    ("applicable depuis 2024, transposé en droit français par l'ordonnance du 15 octobre 2024", "applicable depuis 2024 ; le droit français a été adapté par l'ordonnance n° 2024-936 du 15 octobre 2024", None),
    ("applicable depuis 2024, transposé en droit français par l’ordonnance du 15 octobre 2024", "applicable depuis 2024 ; le droit français a été adapté par l’ordonnance n° 2024-936 du 15 octobre 2024", None),
    # coquilles : mots doublés
    ("trimestre 2023 selon selon \\cite", "trimestre 2023 selon \\cite", 1),
    ("dichotomie entre  entre {monnaie", "dichotomie entre {monnaie", 1),
    # Actualisations (décembre 2026)
    ("dont le taux est fixé à 3~\\%{} jusqu'en janvier~2025, avec un plafond",
     "dont le taux, fixé à 3~\\%{} de février~2023 à janvier~2025, a été ramené à 2.4~\\%{} en février~2025, à 1.7~\\%{} en août~2025 puis à 1.5~\\%{} en février~2026, avant d'être relevé à 1.7~\\%{} au 1\\textsuperscript{er}~août~2026 selon la \\cite{DILA2026Epargne}, avec un plafond", 1),
    ("partage le taux du livret~A de 3~\\%, bien que", "partage le taux du livret~A (1.7~\\%{} depuis le 1\\textsuperscript{er}~août~2026), bien que", 1),
    ("au cours du premier semestre~2025 à l'issue d'une série de baisses successives.",
     "au cours du premier semestre~2025 à l'issue d'une série de baisses successives, avant que la BCE ne le relève à 2.25~\\%{} en juin~2026 puis à 2.5~\\%{} en septembre~2026, d'après la \\cite{BDF2026TauxDirecteurs}, en raison des tensions que le conflit au Moyen-Orient fait peser sur l'inflation, selon la \\cite{BCE2026Declaration0910}. La BCE l'a de nouveau relevé le 17~décembre~2026, à 2.75~\\%{} à compter du 23~décembre, selon la \\cite{BCE2026Decisions1217}.", 1),
    ("ainsi que le nuancent les chiffres de la \\cite{BCE2023}.",
     "ainsi que le nuancent les chiffres de la \\cite{BCE2023}. Après huit baisses entre juin~2024 et juin~2025, qui ont ramené le taux de dépôt de 4~\\%{} à 2~\\%{}, la BCE a de nouveau relevé ses taux en~2026, portant le taux de dépôt à 2.25~\\%{} en juin puis à 2.5~\\%{} en septembre et le maintenant en octobre, d'après la \\cite{BDF2026TauxDirecteurs}, alors que l'inflation de la zone euro, de 3.2~\\%{} en août~2026 selon \\cite{Eurostat2026IPCHAout}, atteignait 4.0~\\%{} en octobre sous l'effet du renchérissement de l'énergie, selon \\cite{Eurostat2026IPCHOct}. Le 17~décembre~2026, le Conseil des gouverneurs a relevé une troisième fois ses trois taux directeurs de 25~points de base, portant le taux de dépôt à 2.75~\\%{} à compter du 23~décembre, en invoquant la persistance du choc énergétique apparu en mars, selon la \\cite{BCE2026Decisions1217}.", 1),
    ("113.0~\\%{} fin 2024 puis 115.6~\\%{} fin 2025,",
     "112.6~\\%{} fin 2024 puis 115.7~\\%{} fin 2025 (séries révisées en 2026), et jusqu'à 119.0~\\%{} à la fin du deuxième trimestre~2026,", 1),
    ("la dette publique atteint 3305~milliards d'euros, soit 113.2~\\%{} du PIB,",
     "la dette publique atteint 3305~milliards d'euros, soit 113.2~\\%{} du PIB (112.6~\\%{} après la révision des comptes nationaux publiée en 2026 ; 115.7~\\%{} fin 2025),", 1),
    ("malgré la remontée simultanée du taux de chômage à 8.1~\\%{} selon l'\\cite{INSEE2026Chomage},",
     "malgré la remontée simultanée du taux de chômage à 8.1~\\%{} selon l'\\cite{INSEE2026Chomage} (puis 8.3~\\%{} au deuxième trimestre et 8.2~\\%{} au troisième trimestre~2026),", 1),
    ("Luna et Terra (qui ont aujourd’hui disparu de la circulation)", "Luna et Terra (effondrées en mai~2022 ; la chaîne d’origine survit sous le nom de Terra Classic)", 1),
    ("en juin 2019, le projet Terra a créé", "après le lancement de sa blockchain en avril~2019, le projet Terra a créé en septembre~2020", 1),
    ("alliance des cinq plus grandes économies de marché émergent", "alliance de cinq grandes économies émergentes", 1),
    # En 2008, la BCE était présidée par Jean-Claude Trichet (Mario Draghi lui succède le 1er novembre 2011).
    ("comme en 2008 avec la baisse des taux sous la présidence de Mario Draghi", "comme en 2008-2009 avec la baisse des taux sous la présidence de Jean-Claude Trichet, puis sous celle de Mario Draghi à partir de novembre~2011", 1),
    # Coquilles (inspection du 15 décembre 2026)
    ("commute l'erreur de composition", "commet l'erreur de composition", 1),
    ("dans des marchés concurrenciels. Ce primat", "dans des marchés concurrentiels. Ce primat", 1),
    ("plus long insitant à couvrir", "plus long incitant à couvrir", 1),
    ("qualifiée, et intègrerait des éléments", "qualifiée, et intégrerait des éléments", 1),
    ("de prévoire des \\textbf{moyens de contrôle}", "de prévoir des \\textbf{moyens de contrôle}", 1),
    ("\\emph{Réserves réglémentées}", "\\emph{Réserves réglementées}", 1),
    ("d’un salaire d’un an de stagé payé en", "d’un salaire d’un an de stage payé en", 1),
    ("\\emph{Summa di arithmetica, geometria, proportioni et proportionalita}", "\\emph{Summa de arithmetica, geometria, proportioni et proportionalità}", 1),
    ("les mesures de sauvégarde du Pilier~2", "les mesures de sauvegarde du Pilier~2", 1),
    ("n'ont pas ratifié les sauvégardes,", "n'ont pas ratifié les mesures de sauvegarde,", 1),
    ("de suivi et de sauvégarde des actifs", "de suivi et de sauvegarde des actifs", 1),
    ("à partir de 1996 a entrainé des risques", "à partir de 1996 a entraîné des risques", 1),
    ("en termes nominals (avec inflation incluse)", "en termes nominaux (avec inflation incluse)", 1),
    ("dans les marchés de commodités. La thèse", "sur les marchés de matières premières. La thèse", 1),
    ("de travail impropable sauf recours", "de travail improbable sauf recours", 1),
    ("La production initale est", "La production initiale est", 1),
    ("toutes choses égales par ailleurs entrainera à sa suite", "toutes choses égales par ailleurs entraînera à sa suite", 2),
    # clés de citation dont la casse ne correspond pas à ref.bib (s'affichaient « parkervanalstyne2005 (s. d.) »)
    ("\\cite{parkervanalstyne2005}", "\\cite{ParkerVanAlstyne2005}", 2),
    ("\\cite{Aurissergues2022}", "\\cite{aurissergues2022}", 2),
    # 5.3.2.1 : le comité a été installé en décembre 2018 ; son rapport final date d'octobre 2023 (chiffre de 4 Md€ vérifié).
    ("installé à \\cite{FranceStrategie2023FiscaliteCapital},  les travaux", "installé en décembre~2018 auprès de France Stratégie, dont le rapport final est publié par \\cite{FranceStrategie2023FiscaliteCapital}, les travaux", 1),
    # relecture : clefs de citation pointant vers une autre œuvre que celle décrite
    ("\\cite{AghionHowitt2014}", "\\cite{AghionAntoninBunel2021}", 3),
    ("\\cite{shankgov1993} plaide ainsi", "\\cite{shankgov1993} plaident ainsi", 1),
]
import os
import re

PAGE_REF = re.compile(r',?\s*pages?~\\pageref\{[^}]*\}(--\\pageref\{[^}]*\})?')



# relecture intégrale (décembre 2026) : corrections page par page, dans un fichier séparé
import retouches_lecture as _rl
R += _rl.R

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
    # titres de parties
    ct = {i: 0 for i in range(len(_rl.TITRES))}
    for obj, k in _champs(arbres):
        if k == 1:
            for i, (a, b, n) in enumerate(_rl.TITRES):
                if a in obj[0]:
                    ct[i] += obj[0].count(a)
                    obj[0] = obj[0].replace(a, b)
    for i, (a, b, n) in enumerate(_rl.TITRES):
        if ct[i] != n:
            print(f'RETOUCHE TITRE {i} : {ct[i]} occurrence(s) au lieu de {n} : {a[:60]}')
    return arbres


# 4.1.3.1 — théorème de Modigliani et Miller mis en forme d'hypothèses, de théorème et de proposition, chacun suivi
# de sa démonstration rédigée (demande de l'auteur, 17 décembre 2026, 11 h 13 et 11 h 28). Erreurs avérées corrigées au
# passage (journal) : « l'entreprise $A$ » pour $a$ ; « $R_{d_E}$ est la rentabilité exigée par les actionnaires ($R_{d_E}=r$) »,
# alors que $r$, taux sans risque, est la rentabilité de la dette sans risque ($R_{d_D}=r$) ; « termes nominals » ; « élevée ».
def _redaction(nom):
    return open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'redactions', nom), encoding='utf-8').read()

R.append((_redaction('mm_4131_ancien.tex'), _redaction('mm_4131_neuf.tex'), 1))

# Résultats démontrés dans le texte courant mis en forme de propositions, avec démonstrations rédigées (demande de l'auteur,
# 17 décembre 2026, 11 h 28). Erreurs avérées corrigées au passage (journal) : 4.1.3.3, récurrence de l'emprunt à annuités
# constantes (les deux dernières lignes revenaient de l'exposant k à k − 1) ; 4.1.3.4, « V_{n+1} = λV_n + μ − λx* − μ » puis
# « V_{n+1} = λ(V_n − x*) » au lieu de V_{n+1} − x*.
R.append((_redaction('aoa_4131_ancien.tex'), _redaction('aoa_4131_neuf.tex'), 1))
R.append((_redaction('annuites_4133_ancien.tex'), _redaction('annuites_4133_neuf.tex'), 1))
R.append((_redaction('placement_4134_ancien.tex'), _redaction('placement_4134_neuf.tex'), 1))
R.append((_redaction('parite_4312_ancien.tex'), _redaction('parite_4312_neuf.tex'), 1))
# 5.1.1.1 : taux de croissance annuel moyen mis en proposition (et « K^{1/T} » écrit pour k corrigé).
R.append((_redaction('tcam_5111_ancien.tex'), _redaction('tcam_5111_neuf.tex'), 1))
# 5.2.2.1 : équation de Bellman du modèle canonique des cycles réels mise en proposition ; la dérivation existante, déjà détaillée,
# devient sa démonstration.
R.append((r"Notons que $(K_0,A_0)$ constitue un \textbf{état suffisant}",
          r"""Le résultat central de cette approche récursive est le suivant:
\begin{proposition}[Équation de Bellman du modèle canonique]
La fonction valeur du ménage représentatif vérifie, pour tout état initial $(K_0,A_0)$:
$$V(K_0,A_0)=\max_{(N_0,\,K_1)}\Big\{u(C_0,1-N_0)+\beta\,\E{V(K_1,A_1)\,\big|\,(K_0,A_0)}\Big\}$$
où la consommation $C_0=A_0K_0^{\alpha}N_0^{1-\alpha}+(1-\delta)K_0-K_1$ est déterminée par la contrainte de ressources.
\end{proposition}
\begin{proof}
La démonstration consiste à séparer, dans la somme infinie des utilités, la période courante de toutes les suivantes, puis à reconnaître dans la valeur des périodes suivantes la même fonction valeur, évaluée en l'état atteint à la date 1.

Notons que $(K_0,A_0)$ constitue un \textbf{état suffisant}""", 1))
R.append((r"""La troisième reconnaît dans ce dernier la définition de la fonction valeur évaluée en $(K_1,A_1)$.
\end{itemize}""", r"""La troisième reconnaît dans ce dernier la définition de la fonction valeur évaluée en $(K_1,A_1)$.
\end{itemize}
\end{proof}""", 1))

# 4.3.1.2 (demande de l'auteur, 17 décembre 2026, 11 h 28) : le calcul du prix d'une option dans le modèle binomial à une
# période devient une proposition suivie de sa démonstration rédigée ; erreur de signe corrigée au passage (le
# dénominateur de B valait S_u - S_d, et non S_d - S_u)
R.append((_redaction('crr_4312_ancien.tex'), _redaction('crr_4312_neuf.tex'), 1))

# 5.2.2.1 (même demande) : la résolution du programme du ménage dans le modèle de cycles réels devient une proposition
# (condition intratemporelle et équation d'Euler) suivie de sa démonstration, qui reprend le texte de la page
R.append(("Résolvons à présent cette équation.", _redaction('rbc_5221_debut_neuf.tex'), 1))
R.append((_redaction('rbc_5221_fin_ancien.tex'), _redaction('rbc_5221_fin_neuf.tex'), 1))

# Auteur « République française » remplacé par « Légifrance » (demande de l'auteur, 17 décembre 2026, 13 h 22) :
# la phrase ne peut plus dire « créé par la Légifrance »
R.append((r"le plan d'épargne retraite (PER) créé par la \cite{LoiPACTE2019},", r"le plan d'épargne retraite (PER) créé par la loi PACTE du 22 mai 2019, consultable sur \cite{LoiPACTE2019},", 1))

# 5.4.1.2 (étape B, 19 décembre 2026) : moyennes recalculées sur la série annuelle du PIB en volume de l'INSEE, base 2020
# (moyennes géométriques : 2,33 % sur 1975-2007, 0,88 % sur 2008-2022 ; recul de 2,8 % en 2009). Les valeurs 2,27 %,
# 0,82 % et 2,9 % relevaient d'une base antérieure. À reporter dans le .tex.
R.append((r"2.27~\%{} par an entre 1975 et 2007, celui-ci a chuté à 0.82~\%{} sur la période 2008–2022, avec un taux de croissance ayant chuté de 2.9~\%{} durant la crise financière de 2009",
          r"2.33~\%{} par an entre 1975 et 2007, celui-ci a chuté à 0.88~\%{} sur la période 2008–2022, le PIB ayant reculé de 2.8~\%{} durant la crise financière de 2009", 1))

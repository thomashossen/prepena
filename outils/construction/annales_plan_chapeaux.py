# -*- coding: utf-8 -*-
"""Phrases d'annonce placées entre deux titres (deux titres ne se suivent jamais sans texte) : une par sous-partie
détaillée (I.A, I.B, II.A, II.B) ou une par partie (I, II) pour les secondes questions de la DGCCRF."""

CHAPEAUX = {
    # ---------------------------------------------------------------- DGCCRF et DGCCRF gestion : I, II
    'dgccrf|le low cost est il un modele economique viable': [
        'Le modèle combine une organisation tournée vers l’économie et une clientèle attentive au prix.',
        'L’avantage de coût protège mal des chocs, de l’imitation et des exigences de la société.'],
    'dgccrf|existe t il une taille optimale dentreprise': [
        'Produire davantage abaisse les coûts jusqu’à un certain point, au-delà duquel la coordination et le droit fixent des bornes.',
        'Ces bornes se déplacent avec l’expérience des dirigeants, les techniques et les règles.'],
    'dgccrf|emmanuel macron met la valeur travail au centre de son action 7 points': [
        'Les réformes agissent sur les choix des demandeurs d’emploi et sur les ressources qui financent la redistribution.',
        'Leur succès dépend de la qualité des emplois, de la conjoncture et du coût du travail.'],
    'dgccrf|va t on vers une de mondialisation': [
        'Deux évolutions nourrissent l’idée d’un retournement, l’une économique, l’autre politique.',
        'Les échanges continuent pourtant de croître, en changeant de routes et de contenu.'],
    'dgccrf|limmigration profite t elle a leconomie': [
        'Les études convergent vers des effets modestes, sur le marché du travail comme sur les comptes publics.',
        'Ces moyennes cachent de grandes différences selon le profil des arrivants et la situation du pays d’accueil.'],
    'dgccrf|la regulation des geants du numerique entre necessite et craintes pour linnovation': [
        'La structure de ces marchés favorise un petit nombre d’acteurs, que le droit commun atteint trop tard.',
        'Une règle trop lourde peut toutefois freiner ceux qu’elle voulait aider.'],
    'dgccrf|en quoi les monnaies virtuelles impactent le systeme monetaire': [
        'Les monnaies virtuelles sont encore peu utilisées pour payer, ce qui n’exclut pas des risques à terme.',
        'Les autorités répondent par des règles et par une offre publique.'],
    'dgccrf|apres avoir rappele la loi': [
        'Le prix de marché naît de la rencontre de deux forces, dont la sensibilité règle l’ampleur des variations.',
        'L’électricité obéit à la même loi, avec une règle de formation du prix qui lui est propre.'],
    'dgccrf|en vous appuyant notamment sur larticle des echos': [
        'Le record de 2022 mêle un accident énergétique et une faiblesse ancienne, qu’il faut savoir distinguer.',
        'Aucun instrument ne suffit seul ; deux leviers dépendent surtout de décisions nationales.'],
    'dgccrf-gea|analyse de documents en vous appuyant sur les documents fournis et vos connaissances vous analyserez les enjeux': [
        'La protection du consommateur en ligne porte sur ce qu’on lui dit et sur la capacité de le vérifier.',
        'L’autorité nationale agit dans un marché qui dépasse ses frontières.'],
    'dgccrf-gea|analyse de textes en vous appuyant': [
        'Deux autorités ont fait évoluer leurs méthodes, l’une par ses pouvoirs d’enquête, l’autre par ses décisions.',
        'Ces pouvoirs nouveaux ne garantissent pas l’efficacité et doivent rester proportionnés.'],
    'dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise lvmh': [
        'Le groupe répartit ses risques entre de nombreuses marques et garde la maîtrise de chacune.',
        'Le recul récent touche son activité principale et l’oblige à choisir entre volume et prestige.'],
    'dgccrf-gea|analyse de documents en vous appuyant notamment sur larticle du monde ci apres vous identifierez et analyserez la strategie de lentreprise monoprix': [
        'L’enseigne s’appuie sur ses emplacements et sur une offre que peu de concurrents réunissent.',
        'Deux contraintes pèsent sur elle, le comportement des clients et les moyens de son actionnaire.'],
    'dgccrf-gea|analyse de documents a partir de lextrait de laudition au senat': [
        'Le groupe veut transformer ses positions dans le gaz en atouts pour l’énergie décarbonée.',
        'La rentabilité de ces projets dépend de décisions publiques et de la concurrence étrangère.'],
    'dgccrf-gea|analyse de documents a partir des documents ci dessous proposez une analyse des forces': [
        'L’analyse sépare ce qui tient à l’entreprise de ce que son environnement lui offre.',
        'La même distinction vaut pour les points faibles, internes ou venus de l’extérieur.'],
    'dgccrf-gea|en vous appuyant sur les articles ci apres documents 1 a 3': [
        'Le premier critère de classement est le contrôle que l’opération donne sur l’autre entreprise.',
        'Le second est l’orientation choisie, dont dépendent les gains attendus et les risques.'],
    # ---------------------------------------------------------------- INET externe, concours blancs : I.A, I.B, II.A, II.B
    'inet-ext|prelevements obligatoires et redistribution': [
        'Faire payer davantage ceux qui ont davantage est un principe ancien, dont l’application reste discutée.',
        'L’argent prélevé corrige surtout les inégalités au moment où il est dépensé.',
        'Les impôts les plus connus ne sont pas ceux qui rapportent le plus.',
        'La loi désigne celui qui verse l’impôt, sans toujours décider de celui qui le supporte.'],
    'inet-ext|la transition energetique peut elle devenir le moteur dun nouveau cycle de croissance': [
        'Un nouveau cycle suppose des dépenses d’équipement assez importantes pour entraîner toute l’économie.',
        'Il suppose aussi des techniques nouvelles, dont la diffusion s’accélère à mesure que leur prix baisse.',
        'Remplacer des équipements qui fonctionnent n’a pas les mêmes effets qu’en inventer.',
        'Le marché seul irait trop lentement ; les choix publics fixent la vitesse et le partage des coûts.'],
    'inet-ext|la regulation prudentielle et la stabilite financiere mondiale enjeux instruments et limites': [
        'Une banque peut être saine et disparaître en quelques jours, ce qui la distingue d’une entreprise ordinaire.',
        'Les accords de Bâle ont renforcé les défenses de chaque banque et la surveillance de l’ensemble.',
        'Toute règle invite à chercher ce qu’elle ne couvre pas.',
        'La finance est mondiale, alors que les superviseurs restent nationaux ou européens.'],
    'inet-ext|les defis economiques poses par lessor des crypto actifs': [
        'Le danger dépend autant de la fragilité des actifs que de la taille du marché et de ceux qui y investissent.',
        'Les jetons adossés à une monnaie officielle touchent à une prérogative des États.',
        'L’Europe a légiféré plus tôt que d’autres, ce qui protège ses épargnants et complique la tâche de ses entreprises.',
        'Certains dommages retombent sur des personnes qui n’ont jamais acheté de crypto-actifs.'],
    'inet-ext|le financement par repartition des retraites en france frein ou gage de stabilite economique': [
        'Le système lie les pensions aux revenus du travail et de l’impôt, non à la valeur de titres.',
        'Verser les mêmes pensions en période de crise soutient la dépense, dans une certaine mesure.',
        'Le nombre des retraités augmente plus vite que celui des actifs, ce qui touche les régimes et l’État.',
        'La répartition peut s’adapter, à condition que l’effort soit prévisible et partagé.'],
    'inet-ext|quels sont les determinants socio economiques de la criminalite etude comparee entre leurope et les etats unis': [
        'L’économiste traite le délit comme un choix, ce qui permet de confronter la théorie aux statistiques.',
        'Le milieu où l’on vit pèse autant que le calcul individuel.',
        'Deux particularités américaines éclairent l’écart des homicides.',
        'Les deux rives de l’Atlantique n’ont pas réparti leur effort de la même façon entre la police, la prison et la prévention.'],
    # ---------------------------------------------------------------- INET externe, sujets officiels
    'inet-ext-officiel-2020#1': [
        'Quatre explications se complètent, qui touchent la production, l’innovation et la dépense.',
        'Aucune de ces explications ne permet pourtant d’affirmer que la croissance est finie.',
        'La planète impose des bornes que la technique repousse sans les supprimer.',
        'L’essentiel des équipements à transformer appartient aux collectivités ou dépend de leurs décisions.'],
    'inet-ext-officiel-2021#1': [
        'Pendant une décennie, emprunter a coûté si peu que la dette semblait ne plus compter.',
        'La hausse des taux a rendu visibles des dépenses déjà engagées et des promesses non tenues.',
        'Réduire le déficit demande de choisir un rythme, puis un contenu.',
        'Les collectivités n’ont ni les mêmes droits ni les mêmes risques que l’État.'],
    'inet-ext-officiel-2022#1': [
        'La critique porte sur deux terrains distincts, la nature et le bien-être.',
        'Renoncer à produire aurait un coût, que les plus pauvres paieraient d’abord.',
        'Il s’agit d’orienter la production plutôt que d’en fixer le volume.',
        'Les décisions qui comptent se prennent souvent dans un plan d’urbanisme ou un budget de transport.'],
    'inet-ext-officiel-2023#1': [
        'Une commune ne subit pas la même hausse des prix qu’un ménage, ni au même moment.',
        'Les recettes suivent les prix selon leur nature, si bien que les collectivités ne sont pas touchées également.',
        'Chaque variable a été utilisée, rarement après un choix explicite.',
        'Une hausse des prix se prépare, dans les contrats comme dans les règles de financement.'],
    'inet-ext-officiel-2024#1': [
        'Le solde commercial varie pour des raisons qui ne tiennent pas toutes aux entreprises françaises.',
        'Une fois ces variations écartées, il reste une faiblesse de l’appareil productif.',
        'Les compétences se partagent entre Paris et Bruxelles.',
        'Les territoires ne décident pas des droits de douane, mais ils accueillent les usines.'],
    'inet-ext-officiel-2025#1': [
        'Le déficit de la culture s’explique par la façon dont elle se produit, non par une mauvaise gestion.',
        'Un budget municipal n’enregistre qu’une partie de ce que la culture apporte.',
        'Les promesses de retombées doivent être vérifiées, pour l’économie comme pour le public.',
        'La qualité de la dépense se joue avant l’ouverture de l’équipement, puis dans son suivi.'],
    # ---------------------------------------------------------------- directeur d'hôpital et D3S
    'dh|prelevements obligatoires et redistribution': [
        'Faire payer davantage ceux qui ont davantage est un principe ancien, que la théorie justifie sans en fixer la mesure.',
        'L’argent prélevé corrige surtout les inégalités au moment où il est dépensé.',
        'Les impôts les plus connus ne sont pas ceux qui rapportent le plus.',
        'La loi désigne celui qui verse l’impôt, sans toujours décider de celui qui le supporte.'],
    'dh|la transition energetique peut elle devenir le moteur dun nouveau cycle de croissance': [
        'Un nouveau cycle suppose des dépenses d’équipement assez importantes pour entraîner toute l’économie.',
        'Il suppose aussi des techniques nouvelles, dont la diffusion s’accélère à mesure que leur prix baisse.',
        'Remplacer des équipements qui fonctionnent n’a pas les mêmes effets qu’en inventer.',
        'Le marché seul irait trop lentement ; les choix publics fixent la vitesse et le partage des coûts.'],
    'dh|la regulation prudentielle et la stabilite financiere mondiale enjeux instruments et limites': [
        'Une banque peut être saine et disparaître en quelques jours, ce qui la distingue d’une entreprise ordinaire.',
        'Les accords de Bâle ont renforcé les défenses de chaque banque et la surveillance de l’ensemble.',
        'Toute règle invite à chercher ce qu’elle ne couvre pas.',
        'La finance est mondiale, alors que les superviseurs restent nationaux ou européens.'],
    'dh|les defis economiques poses par lessor des crypto actifs': [
        'Le danger dépend autant de la fragilité des actifs que de leurs liens avec le reste de la finance.',
        'Les jetons adossés à une monnaie officielle touchent à une prérogative des États.',
        'L’Europe a légiféré plus tôt que d’autres, ce qui protège ses épargnants et complique la tâche de ses entreprises.',
        'Certains dommages retombent sur des personnes qui n’ont jamais acheté de crypto-actifs.'],
    'dh|le financement par repartition des retraites en france frein ou gage de stabilite economique': [
        'Le système lie les pensions aux revenus du travail et de l’impôt, non à la valeur de titres.',
        'Verser les mêmes pensions en période de crise soutient la dépense.',
        'Le nombre des retraités augmente plus vite que celui des actifs, ce qui compromet l’équilibre des régimes.',
        'La répartition peut s’adapter, à condition que l’effort soit prévisible et partagé.'],
    'dh-officiel-2025-externe#1': [
        'Le numérique rapproche les offres des acheteurs, sans toujours leur dire à qui ils ont affaire.',
        'Une avance acquise en ligne se conserve plus facilement qu’ailleurs.',
        'Les autorités jugent avec des instruments conçus pour d’autres marchés.',
        'Prévenir vaut mieux que réparer, à condition de choisir à qui la règle s’applique.'],
    'dh-officiel-2026-externe#1': [
        'Un droit de douane est un prélèvement sur ceux qui achètent, dont le poids varie selon le revenu.',
        'Les simulations et les précédents historiques vont dans le même sens.',
        'Trois critères aident à reconnaître les cas où l’échange libre protège mal l’intérêt général.',
        'L’intervention gagne à être étroite, temporaire et concertée.'],
    'd3s-officiel-2026-externe#1': [
        'L’épargne rend deux services, à l’économie et à celui qui la constitue.',
        'La hausse récente doit peu aux avantages offerts par l’État.',
        'Un avantage n’est utile que s’il change la situation de celui qui le reçoit.',
        'Le pays dispose des fonds nécessaires ; il reste à les diriger vers les bons projets.'],
    'd3s-officiel-2025-externe#1': [
        'Les instruments habituels agissent sur la demande, avec des résultats de moins en moins prévisibles.',
        'Une partie du chômage résiste à la reprise, et l’on en connaît mal la mesure.',
        'Une récession laisse moins de traces lorsque l’emploi et le revenu sont protégés à temps.',
        'Les progrès récents montrent qu’une action suivie donne des résultats.'],
    # ---------------------------------------------------------------- administrateur des affaires maritimes
    'aam|quelle politique de concurrence pour leurope communautaire de demain': [
        'La politique de concurrence tire sa légitimité de ses principes et de ce qu’elle a obtenu.',
        'Trois évolutions récentes mettent ces principes à l’épreuve.',
        'Un contrôle tourné vers l’avenir demande d’autres méthodes et d’autres preuves.',
        'La taille des entreprises européennes dépend surtout de celle de leur marché.'],
    'aam|contraintes et enjeux economiques de la mer et des oceans': [
        'Le commerce et l’internet passent par la mer, puis par des ports inégalement équipés.',
        'La mer fournit aussi de l’énergie et des ressources, dont la France détient une part.',
        'La navigation dépend de quelques passages, et la vie marine de seuils que l’on dépasse.',
        'Une ressource partagée se conserve par des règles, plus faciles à appliquer près des côtes qu’au large.'],
    'aam|le role de letat dans la defense de lenvironnement et la gestion des ressources naturelles': [
        'Le marché ne corrige pas un dommage que personne ne paie.',
        'L’État peut interdire, faire payer ou financer, avec des effets différents.',
        'L’action publique connaît aussi des échecs, que d’autres mécanismes peuvent compenser.',
        'Le bon niveau de décision dépend de l’étendue du dommage.'],
    'aam|lefficacite de la concurrence dans la regulation des marches': [
        'Un marché ouvert transmet l’information et redistribue les places.',
        'La menace de perdre des clients change la façon de produire.',
        'Le mécanisme échoue lorsque l’une des parties en sait trop peu ou pèse trop lourd.',
        'Des institutions doivent défendre la concurrence, et parfois la créer.'],
    'aam|lexces dendettement': [
        'Une même dette peut être utile ou ruineuse, selon son usage et son coût.',
        'L’endettement augmente par emballement ou par habitude.',
        'Le prix de l’excès est payé par les entreprises, les ménages et les États.',
        'Il est moins coûteux d’empêcher l’excès que d’en sortir.'],
    'aam|faut il reglementer les monopoles': [
        'Le monopole pèse sur ses clients aujourd’hui et sur ses rivaux de demain.',
        'Lorsque la concurrence est impossible, la règle doit la remplacer.',
        'Un monopole peut récompenser l’inventeur, et une règle protéger une rente.',
        'À chaque origine du pouvoir de marché correspond un remède.'],
    'aam|comment gerer les ressources communes ou les biens communs': [
        'La surexploitation vient de la nature du bien et de l’absence de règle.',
        'Les deux remèdes classiques ferment l’accès, par l’autorité ou par la propriété.',
        'Certaines communautés se passent de l’un et de l’autre.',
        'À l’échelle de la planète, personne ne peut exclure ni contraindre.'],
}

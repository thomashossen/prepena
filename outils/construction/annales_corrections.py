# -*- coding: utf-8 -*-
"""Documents des dossiers : fautes de saisie et restes de numérisation relevés à la traduction (23 décembre 2026).

Chaque couple (forme fautive, forme corrigée) porte sur le texte tel qu'il est affiché ; les espaces (ordinaires ou
insécables), les apostrophes et les traits d'union (ordinaires ou insécables) sont équivalents dans la forme fautive.
Le sens des documents n'est jamais modifié : seules les fautes prouvées (mot coupé, accord, appel de note orphelin,
date contredite par la source) sont corrigées."""
import re

FINES = [
    # INSP 2027, copie blanche 1 : Allègre, Périvier et Pucci, version simplifiée
    ('femmeshommes', 'femmes-hommes'), ('des politiques publiques liés à', 'des politiques publiques liées à'), ('via différent mécanismes', 'via différents mécanismes'),
    ('peuvent répartir les part fiscales', 'peuvent répartir les parts fiscales'), ('« vieillie » 2016', '« vieillie » en 2016'),
    ('consiste faire de', 'consiste à faire de'), ('à celle qui vivent', 'à celles qui vivent'), ('l’information disponibles', 'l’information disponible'),
    ('représentent presque les 65 %', 'représentent presque 65 %'), ('décile de niveau vie', 'décile de niveau de vie'), ('principale source revenu', 'principale source de revenu'),
    ('nombre de part attribué', 'nombre de parts attribuées'), ('le capacité redistributive', 'la capacité redistributive'), ('des couples sont perdant contre', 'des couples sont perdants contre'),
    ('pour le scenario 3', 'pour le scénario 3'), ('mariés/ pacsés', 'mariés/pacsés'),
    (' Autrement dit selon le revenu de son conjoint et le statut marital du couple. Cas d’un couple sans enfant et d’un couple avec 2 enfants (6 et 8 ans)', ''),
    # INSP 2025, copie blanche 2 (véhicules électriques)
    ('à la maitrise de la', 'à la maîtrise de la'), ('(–6 3 %)', '(–63 %)'),
    # mathématiques et productivité
    ('court ou moyen termes', 'court ou moyen terme'), ('Guadalupea, M. Ng B. (2022)', 'Guadalupe, M. et Ng, B. (2022)'), ('(Partie 1,2 ; 2 et 2,1)', '(première et deuxième parties, extraits)'),
    ('tendance gé nérale', 'tendance générale'), ('élèves c oncernés', 'élèves concernés'), ('recue illis', 'recueillis'), ('l’obj ectif', 'l’objectif'), ('diff érents', 'différents'),
    ('ta nt en termes', 'tant en termes'), ('potenti el associé', 'potentiel associé'), ('me nées par', 'menées par'), ('cross‐ sectionnelle', 'cross-sectionnelle'), ('de no s spécifications', 'de nos spécifications'),
    ('trav ail dans', 'travail dans'), ('Evaluation de l’impact', 'Évaluation de l’impact'), ('migratoire¹', 'migratoire'), ('obtenu²', 'obtenu'),
    ('problèmes.Notre', 'problèmes. Notre'), ('l’apprentissage.Cette', 'l’apprentissage. Cette'), ('afin de mieux les assimiler ;', 'afin de mieux les assimiler.'), ('c’est-àdire', 'c’est-à-dire'),
    ('hétérogénéité niveau', 'hétérogénéité de niveau'), ('il y un enjeu', 'il y a un enjeu'),
    # circuits courts, énergie, entreprises
    ('2019.En 2022', '2019. En 2022'), ('décennies.En moyenne', 'décennies. En moyenne'), ('légérement', 'légèrement'),
    ('Une succession des chocs', 'Une succession de chocs'), ('un un prix', 'un prix'), ('si vous êtes une TPE ou d’une PME', 'si vous êtes une TPE ou une PME'), ('modèle.On le voit', 'modèle. On le voit'),
    ('canaux de transmision', 'canaux de transmission'), ('affecte non seulement aux industries utilisant directement du gaz, mais les industries', 'affecte non seulement les industries utilisant directement du gaz, mais aussi les industries'),
    ('le revenu des européens', 'le revenu des Européens'), ('« nette »1', '« nette »'), ('main‑d’oeuvre', 'main-d’œuvre'), ('645,000 sociétés', '645 000 sociétés'), ('2020- 2022', '2020-2022'),
    ('« sur – amortisseur électricité »', '« suramortisseur électricité »'), ('stabilité 2023 2027', 'stabilité 2023-2027'), ('Commission de régulation de l’électricité (CRE)', 'Commission de régulation de l’énergie (CRE)'),
    # travail : France Travail, France Info, DARES, INSEE
    ('84 %à à considérer', '84 % à considérer'), ('mercredi 29 mai 2023', 'mercredi 29 mai 2024'), ('Cette situation créée des opportunités', 'Cette situation crée des opportunités'),
    ('h.bergement', 'hébergement'), ('du 15 mai au 2 juin, à l’exception', 'du 15 mars au 2 juin, à l’exception'), ('les niveaux atteint avant', 'les niveaux atteints avant'),
    # IGAS, mobilité des apprentis
    ('la commission Européenne', 'la Commission européenne'), ('l’un (le 4ème)', 'l’un (le 4<sup>e</sup>)'), ('Union Européenne', 'Union européenne'), ('États-membres', 'États membres'), ('États-Membres', 'États membres'),
    ('social européen (PSE) 13 ou', 'social européen (PSE) ou'), ('de qualité. ».', 'de qualité ».'), ('Traité de l’Elysée', 'Traité de l’Élysée'), ('l’OFA], finance', 'l’OFAJ, finance'),
    ('déclarer, en Juillet 2017', 'déclarer, en juillet 2017'), ('l’ancien Ministre jean Arthuis', 'l’ancien ministre Jean Arthuis'), ('d’une personnel dédié', 'd’un personnel dédié'), ('entraine', 'entraîne'), ('entre 1995 et 2021 tandis', 'entre 1995 et 2021) tandis'),
    ('chargé des Rh', 'chargé des ressources humaines'), ('en Grand EST', 'en Grand Est'), ('dont dispose souvent les référents', 'dont disposent souvent les référents'), ('sont très spécifique dans', 'sont très spécifiques dans'),
    ('Le point 4 d’article précité prévoir en effet', 'Le point 4 de l’article précité prévoit en effet'), ('apprentissagela', 'apprentissage – la'), ('du référent mobilité mais de tous', 'du référent mobilité mais aussi de tous'),
    ('l’anglais.Une étude Européennes', 'l’anglais. Une étude européenne'), ('se n’avère pas', 'ne s’avère pas'), ('formations professionnels', 'formations professionnelles'), ('Online langage Support', 'Online Language Support'),
    ('il y des CFA', 'il y a des CFA'), ('partir l’apprentis', 'partir l’apprenti'), ('de niveau Il ou IV', 'de niveau II ou IV'),
    # crédit à la consommation, logement, agriculture
    ('À TITRE PRIVÉS', 'À TITRE PRIVÉ'), ('14 mars 2016 – art. Le prêteur', '14 mars 2016. Le prêteur'), ('14 mars 2016 – art. Avant', '14 mars 2016. Avant'), 
    ('fillières', 'filières'), ('9,1milliards', '9,1 milliards'), ('1,1md€ par an', '1,1 milliard d’euros par an'), ('aux 10000 nouveaux', 'aux 10 000 nouveaux'), ('le 2nd pilier', 'le 2<sup>d</sup> pilier'),
    ('agricuteurs', 'agriculteurs'), ('mise en oeuvre', 'mise en œuvre'), ('met en oeuvre', 'met en œuvre'), ('en lien les autres secteurs', 'en lien avec les autres secteurs'), ('moyen ou long termes', 'moyen ou long terme'),
    # démographie et croissance
    ('de l’Atlantique un peu inférieure', 'de l’Atlantique, un peu inférieure'), ('quatre-vingtdix', 'quatre-vingt-dix'),
    # crypto-actifs (Trésor-Éco 309 et autres)
    ('sécurité défaillante – qui entrave son développement', 'sécurité défaillante – qui entravent son développement'), ('blockchain</em>2.', 'blockchain</em>.'), ('blockchain</em>13.', 'blockchain</em>.'), ('tokens</em>)6.', 'tokens</em>).'),
    ('le solana (XMR)', 'le solana (SOL)'), ('la période 2017- 2019', 'la période 2017-2019'), ('Euro Stoxx 6009', 'Euro Stoxx 600'), ('Adrian, lyer et', 'Adrian, Iyer et'), ('FMl', 'FMI'), ('d’lnternet', 'd’Internet'),
]
# paragraphes parasites, supprimés entiers (texte exact, balises ignorées)
PARAGRAPHES = {'Resultat economique des exploitations agricoles et revenu des agriculteurs, une tres grande heterogeneite'}


_F = None


def _regles():
    global _F
    if _F is None:
        _F = []
        for a, b in FINES:
            x = ''
            for c in a:
                if c in ' \u00a0\u202f':
                    x += r'[ \t\n\u00a0\u202f]+' if not x.endswith('+') else ''
                elif c in "’'":
                    x += "[’']"
                elif c in '-‐‑':
                    x += '[-‐‑]'
                else:
                    x += re.escape(c)
            _F.append((re.compile((r'(?<![\w])' if a[0].isalnum() else '') + x + (r'(?![\w])' if a[-1].isalnum() else '')), b))
    return _F


# paragraphes coupés en deux à la conversion (saut de page ou légende de graphique intercalée)
COUPES = [
    (re.compile(r'(\(y compris ceux ayant une)</p>\s*<p[^>]*>A\s*–\s*Perdants, gagnants(?:(?!</p>).)*?auteur-e-s\.\s*(organisation spécialisée\))', re.S), r'\1 \2'),
    (re.compile(r'(pour ne pas les aborder)</p>\s*<p[^>]*>\s*(: il ne faut pas laisser)'), '\\1\u00a0\\2'),
    (re.compile(r'(\(respectivement \+ 28 et)</p>\s*<p[^>]*>\s*(\+ 13)'), r'\1 \2'),
]


def corriger(s):
    for r, b in COUPES:
        s = r.sub(b, s)
    for r, b in _regles():
        s = r.sub(lambda m, b=b: b, s)
    # astérisques d'appel de note (les notes ne sont pas reproduites) : « la Dares* », « se reconvertir**. »
    s = re.sub(r'(?<=[\w»)])\*{1,8}(?=[\s.,;:)<]|$)', '', s)
    # guillemets droits par paires, dans un même fragment de texte : guillemets français
    s = re.sub(r'>([^<]*)<', lambda m: '>' + re.sub(r'(^|[\s(’\u00a0\u202f])"(?=\S)([^"]*?\S)"(?=[\s,.;:)!?]|$)', lambda k: k.group(1) + '«\u00a0' + k.group(2) + '\u00a0»', m.group(1)) + '<', s)
    s = re.sub(r'<p[^>]*>(?:(?!</p>).)*</p>', lambda m: '' if re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', m.group(0))).strip() in PARAGRAPHES else m.group(0), s, flags=re.S)
    # fin d'adresse détachée de la référence et laissée en tête du document (« …-de-lagriculture » : « lagriculture »)
    s = re.sub(r'(?m)^<a href="[^"]*?(\w[\w.]*)">\1</a>\s*$', '', s)
    # adresse coupée après un trait d'union : « assemblee- nationale.fr/… » (lien arrêté au tiret)
    s = re.sub(r'<a href="([^"]+-)">([^<]*-)</a>\s+([\w%][^\s<]*[\w/])', r'<a href="\1\3">\2\3</a>', s)
    s = s.replace('élèves de 2de générale', 'élèves de 2<sup>de</sup> générale')
    return s

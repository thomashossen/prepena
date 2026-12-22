"""QRC rédigées pour le site d'après les sujets d'oral d'ESH d'HEC et de l'ESCP (liste validée par l'auteur le
20 décembre 2026, document « prepena-qrc-liste » du projet).

QRC = [(page cible, identifiant, titre corrigé, texte), …]. La page cible est le numéro affiché (après
ajouts_audit.reordonner). Le texte est écrit en LaTeX léger, comme corriges_qrc.py, et rendu par la chaîne du
cours : chaque QRC devient un bloc qrc placé à la fin de la page, après les QRC déjà présentes et avant le cadre
« À retenir ». Les références citées (\\cite) entrent dans la bibliographie de la page et dans la bibliographie
générale. Les textes ne sont pas dans le .tex de l'auteur (à reporter s'il le souhaite).
"""
import re

from qrc_oraux_ch1 import QRC_CH1
from qrc_oraux_ch2 import QRC_CH2
from qrc_oraux_ch3 import QRC_CH3
from qrc_oraux_ch4 import QRC_CH4
from qrc_oraux_ch5 import QRC_CH5
from qrc_oraux_ch6 import QRC_CH6

QRC = QRC_CH1 + QRC_CH2 + QRC_CH3 + QRC_CH4 + QRC_CH5 + QRC_CH6

# titre attendu de chaque page cible (contrôle : un renumérotage du plan ne doit pas déplacer une QRC)
TITRES_ATTENDUS = {}


def _bloc(ident, titre, texte):
    return '\n\\begin{qrc}\\label{' + ident + '}\n\\textbf{' + titre + '}\n' + texte.strip() + '\n\\end{qrc}\n'


def appliquer(arbres):
    pages = {}
    for ch in arbres:
        for se in ch.get('sections', []):
            for su in se['sous']:
                for p in su['pages']:
                    pages[p['id']] = p
    vus = set()
    for pid, ident, titre, texte in QRC:
        if ident in vus:
            raise SystemExit(f'qrc_oraux : identifiant en double {ident}')
        vus.add(ident)
        # identifiant à cinq niveaux (« 5.1.2.3.2 ») : QRC placée en fin de la partie désignée (demande de l'auteur, 21 décembre 2026)
        num_partie = None
        # « page|ancre » : QRC placée juste après le paragraphe qui contient l'ancre (demande de l'auteur, 21 décembre 2026)
        if '|' in pid:
            pid, ancre = pid.split('|', 1)
            if pid not in pages:
                raise SystemExit(f'qrc_oraux : page {pid} introuvable ({ident})')
            cibles = [part for part in pages[pid]['parties'] if ancre in part[1]]
            if len(cibles) != 1 or cibles[0][1].count(ancre) != 1:
                raise SystemExit(f'qrc_oraux : ancre « {ancre[:40]} » absente ou non unique en {pid} ({ident})')
            part = cibles[0]
            i = part[1].find(ancre)
            j = part[1].find('\n\n', i)
            if j < 0:
                part[1] = part[1].rstrip() + '\n\n' + _bloc(ident, titre, texte)
            else:
                part[1] = part[1][:j] + '\n\n' + _bloc(ident, titre, texte) + part[1][j:]
            continue
        if pid.count('.') == 4:
            pid, num_partie = pid.rsplit('.', 1)
            num_partie = int(num_partie)
        if pid not in pages:
            raise SystemExit(f'qrc_oraux : page {pid} introuvable ({ident})')
        p = pages[pid]
        if num_partie is not None:
            if num_partie > len(p['parties']):
                raise SystemExit(f'qrc_oraux : partie {pid}.{num_partie} introuvable ({ident})')
            part = p['parties'][num_partie - 1]
            if '\\begin{retenir}' in part[1]:
                i = part[1].find('\\begin{retenir}')
                part[1] = part[1][:i] + _bloc(ident, titre, texte) + '\n' + part[1][i:]
            else:
                part[1] = part[1].rstrip() + '\n\n' + _bloc(ident, titre, texte)
            continue
        attendu = TITRES_ATTENDUS.get(pid)
        if attendu and attendu not in p['titre']:
            raise SystemExit(f'qrc_oraux : la page {pid} est « {p["titre"]} », et non « {attendu} »')
        bloc = _bloc(ident, titre, texte)
        parties = p['parties']
        # avant le premier cadre « À retenir » de la page, sinon à la fin de la dernière partie
        for part in parties:
            i = part[1].find('\\begin{retenir}')
            if i >= 0:
                part[1] = part[1][:i] + bloc + '\n' + part[1][i:]
                break
        else:
            parties[-1][1] = parties[-1][1].rstrip() + '\n' + bloc
    deplacer(pages)
    return arbres


# Déplacements de QRC déjà en place (QRC du cours ou QRC ci-dessus), dans l'ordre : (étiquette, cible).
# Cible : « 5.2.3.1.1 » (fin de la partie, avant un éventuel cadre « À retenir ») ; « 5.3.3.3|ancre » (juste après le
# paragraphe qui contient l'ancre) ; « 5.3.2.2:intro » (fin de l'introduction de la page, avant le titre de la première
# partie). Demandes de l'auteur du 21 décembre 2026.
DEPLACER = []


def _inserer_fin(texte, bloc):
    if '\\begin{retenir}' in texte:
        i = texte.find('\\begin{retenir}')
        return texte[:i].rstrip() + '\n\n' + bloc + '\n' + texte[i:]
    return texte.rstrip() + '\n\n' + bloc


def deplacer(pages):
    for label, cible in DEPLACER:
        motif = re.compile(r'\n?\\begin\{qrc\}\\label\{' + re.escape(label) + r'\}.*?\\end\{qrc\}\n?', re.S)
        trouves = [(p, part) for p in pages.values() for part in p['parties'] if motif.search(part[1])]
        if len(trouves) != 1:
            raise SystemExit(f'qrc_oraux : QRC {label} introuvable ou en double ({len(trouves)})')
        _, part = trouves[0]
        m = motif.search(part[1])
        bloc = m.group(0).strip() + '\n'
        part[1] = part[1][:m.start()].rstrip() + '\n\n' + part[1][m.end():].lstrip()
        if '<' in cible:
            pid, ancre = cible.split('<', 1)
            cibles = [q for q in pages[pid]['parties'] if ancre in q[1]]
            if len(cibles) != 1 or cibles[0][1].count(ancre) != 1:
                raise SystemExit(f'qrc_oraux : ancre « {ancre[:40]} » absente ou non unique en {pid} ({label})')
            q = cibles[0]
            i = q[1].find(ancre)
            j = q[1].rfind('\n\n', 0, i)
            j = 0 if j < 0 else j + 2
            q[1] = q[1][:j] + bloc + '\n' + q[1][j:]
        elif '|' in cible:
            pid, ancre = cible.split('|', 1)
            cibles = [q for q in pages[pid]['parties'] if ancre in q[1]]
            if len(cibles) != 1 or cibles[0][1].count(ancre) != 1:
                raise SystemExit(f'qrc_oraux : ancre « {ancre[:40]} » absente ou non unique en {pid} ({label})')
            q = cibles[0]
            i = q[1].find(ancre)
            j = q[1].find('\n\n', i)
            q[1] = q[1].rstrip() + '\n\n' + bloc if j < 0 else q[1][:j] + '\n\n' + bloc + q[1][j:]
        elif '@' in cible:   # « 6.3.3.3@début du titre » : fin de la partie désignée par son titre, quand les parties ont été réunies
            pid, debut = cible.split('@', 1)
            qs = [q for q in pages[pid]['parties'] if q[0].startswith(debut)]
            if len(qs) != 1:
                raise SystemExit(f'qrc_oraux : partie « {debut} » introuvable en {pid} ({label})')
            qs[0][1] = _inserer_fin(qs[0][1], bloc)
        elif cible.endswith(':intro'):
            pid = cible[:-6]
            pages[pid]['intro'] = pages[pid]['intro'].rstrip() + '\n\n' + bloc + '\n'
        else:
            pid, num = cible.rsplit('.', 1)
            q = pages[pid]['parties'][int(num) - 1]
            q[1] = _inserer_fin(q[1], bloc)


DEPLACER += [
    ('oral-5-2-3-1-transmission-crise-financiere', '5.2.3.1.1'),
    ('oral-5-2-3-1-crises-repartition-revenus', '5.1.2.1.3'),
    ('oral-5-2-3-1-stagnation-seculaire', '5.2.3.2.1'),
    ('dettes-qrc', '5.2.3.2.2'),
    ('oral-5-2-3-2-biodiversite', '5.1.1.2.3'),
    ('oral-5-1-1-2-indicateurs-bien-etre', '5.1.1.2.2'),
    ('oral-5-3-1-2-a-quoi-sert-impot', '5.3.1.2.2'),
    ('oral-5-3-1-3-financer-depenses-guerre', '5.3.1.3.2'),
    ('oral-5-3-2-2-regles-ou-discretion', '5.3.2.2:intro'),
    ('oral-5-3-3-1-travailleurs-pauvres', '5.3.3.1.1'),
    ('oral-5-3-3-1-baisse-charges-bas-salaires', '5.3.3.1.2'),
    ('chom-qrc', '5.3.3.2.2'),
    ('oral-5-3-3-3-flexicurite', '5.3.3.3.1'),
    ('pe-qrc', '5.3.4.3.1'),
    ('oral-5-3-3-3-elever-taux-activite', '5.3.4.3.2'),
    ('oral-5-3-3-3-ecarts-chomage-europe', '5.4.1.3.1'),
    ('ecart-croissance-qrc', '5.4.1.3:intro'),
    ('oral-5-4-1-3-modele-allemand', '5.4.1.3.2'),
    ('oral-5-1-4-1-critiques-consommation-keynesienne', '5.1.4.1.1'),   # 15 h 19
    ('oral-5-1-4-3-pouvoir-achat', '5.1.4.3.1'),   # 15 h 26
    # juste avant le paragraphe « Il en résulte… » (13 h 22) : rôle des syndicats, puis logique d'action collective
    ('oral-5-3-3-3-role-syndicats', '5.3.3.3<Il en résulte un paradoxe institutionnel unique'),
    # après le paragraphe « Il en résulte… », et non plus à la suite de la précédente (22 décembre 2026, 8 h 48)
    ('actioncollective-qrc', '5.3.3.3<Le niveau auquel se noue la négociation'),
]

# 22 décembre 2026, 8 h 48 : deux QRC ne se suivent plus jamais ; chacune est placée directement sur la partie ou le paragraphe
# qui traite son sujet. Numéros de construction (avant reorg_542 et reorg_63 : la page du dollar est encore 6.3.3.3).
DEPLACER += [
    # chapitre 1
    ('oral-1-1-2-2-formes-capitalisme', '1.2.1.2.1'),              # école de la régulation
    ('oral-1-2-1-1-equation-quantitative', '1.2.1.1.2'),           # monétarisme
    ('oral-1-2-2-3-economie-science', '1.2.2.3.1'),                # quête de scientificité
    ('oral-1-2-3-1-sens-commun', '1.2.3.1.1'),                     # rupture avec le sens commun
    ('socio-chiffres-qrc', '1.2.3.1<Reste alors la question du statut épistémologique'),   # après la codification
    ('oral-1-2-3-1-lois-sociologie', '1.2.3.1.2'),                 # établir des lois
    ('oral-1-2-3-2-cadres', '1.2.3.2.2'),                          # catégories socioprofessionnelles
    # chapitre 2
    ('oral-2-1-1-2-cooperation', '2.1.1.2.3'),                     # écosystèmes d'affaires
    ('oral-2-4-3-2-uberisation', '2.1.1.2.4'),                     # gouvernance des plateformes et équité
    ('oral-2-3-3-3-capitalisme-manageriel-actionnarial', '2.1.1.1.3'),   # théories actionnariale et partenariale
    ('oral-2-4-2-2-ecarts-remuneration', '2.4.2.2.1'),             # bandes salariales et compression
    ('oral-2-4-3-2-duree-travail', '2.4.3.2.2'),                   # semaine de quatre jours
    # chapitre 3
    ('oral-3-2-1-1-role-prix', '3.2.1.1.2'),                       # équilibre de concurrence
    ('oral-3-2-1-2-surplus', '3.2.1.2.2'),                         # mesurer le bien-être par les surplus
    ('oral-3-2-2-3-concurrence-parfaite', '3.2.2.3.1'),            # hypothèses du modèle
    ('oral-3-2-2-2-plan-marche', '3.2.2.3.4'),                     # débat sur le calcul économique
    ('oral-3-2-3-2-prix-matieres-premieres', '3.2.3.2.1'),         # instabilité des marchés
    ('oral-3-2-3-2-rente-petroliere', '4.2.3.2.1'),                # hydrocarbures
    ('oral-3-3-1-2-biens-communs', '3.3.1.2.3'),                   # tragédie des biens communs
    ('oral-3-3-1-2-gratuite', "3.3.1.2|Le financement des biens publics par l'impôt soulève"),
    ('oral-3-3-1-3-environnement-bien-collectif', '3.3.1.2.4'),    # biens publics mondiaux
    ('oral-3-3-1-3-couts-benefices-climat', '3.3.1.3.1'),          # coût social du carbone
    ('oral-3-3-2-1-risque-social', '3.3.2.1.1'),                   # mutualisation des risques
    ('oral-3-3-2-3-crise-alea-moral', '3.3.2.3.3'),                # aléa moral dans la finance
    ('oral-3-3-3-1-reguler-monopole-naturel', '3.3.3.1.2'),        # réguler le prix
    ('oral-3-3-3-1-chemin-de-fer', '3.3.3.1.3'),                   # industries de réseau
    ('oral-3-4-3-3-rendements-croissants', '3.3.3.1.1'),           # monopole naturel
    ('oral-3-3-3-3-paradis-fiscaux', '4.2.1.3.1'),                 # paradis fiscaux
    ('oral-3-4-2-1-apparition-monopoles', '3.4.2.1.1'),            # sources du monopole
    ('oral-3-4-3-1-economie-de-rentes', '3.4.2.1.2'),              # pouvoir de marché et coût social
    ('oral-3-4-3-1-vices-vertus-concurrence', '3.4.3.1.2'),        # de Harvard à Chicago
    ('oral-3-4-3-2-concentration-industrielle', '3.4.3.2.3'),      # contrôle des concentrations
    # chapitre 4
    ('oral-4-1-1-1-monnaie-sans-etat', '4.1.1.1.2'),               # histoire de la monnaie
    ('oral-4-1-2-1-independance-banques-centrales', '4.1.2.1<Dans les années 1990, un changement crucial'),   # après le débat
    ('oral-4-1-2-2-helicoptere-monetaire', '4.1.2.2.2'),           # Covid-19 et risque de déflation
    ('oral-4-1-2-3-preteur-dernier-ressort', '4.1.2.2<Enfin, la BCE a utilisé la'),   # accès aux liquidités
    ('oral-4-1-2-3-sauver-banques', '4.1.2.3.1'),                  # accords de Bâle
    ('oral-4-1-2-3-risque-systemique', '4.1.2.3.2'),               # tests de résistance
    ('oral-4-1-3-1-determination-taux', '4.1.3.1.1'),              # les différents taux d'intérêt
    ('oral-4-2-1-3-taxe-transactions-financieres', '4.2.1.1.2'),   # asymétries de la globalisation financière
    ('oral-4-2-2-2-concours-de-beaute', '4.2.2.2.2'),              # juste valeur d'une action
    # chapitre 5
    ('oral-5-1-3-3-epargne-investissement', '5.1.3.1.3'),          # identité épargne-investissement
    ('oral-5-2-1-3-connaissance-croissance', '5.4.1.1.1'),         # croissance endogène
    ('oral-5-3-1-3-sortir-crise-austerite', '5.3.1.3.1'),          # soldes et gouvernance
    ('oral-5-3-2-3-politiques-restrictives-stagflation', '5.3.2.3<Il convient enfin de mesurer les limites du cadre'),   # après les chocs d'offre
    ('oral-5-4-3-1-relance-infrastructures', '5.4.3.1.3'),         # investissement public
    ('oral-5-4-2-3-privatiser-assurance-maladie', '5.4.2.3@Organisation, financement'),   # assurance maladie (future page 5.4.2.4)
    # chapitre 6
    ('oral-6-2-3-3-convergence-fiscale-ue', '6.2.3.3.3'),          # marché unique inachevé
    ('oral-6-3-3-3-dedollarisation', '6.3.3.3@L’euro, le renminbi'),
    ('oral-6-3-3-3-guerre-monnaies', '6.3.3.3@Le privilège exorbitant'),
    ('oral-6-4-2-3-democratie-developpement', "6.4.2.3<D'autres travaux ont mis en évidence la persistance"),   # après les institutions inclusives
]

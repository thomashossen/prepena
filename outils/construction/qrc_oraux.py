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
    ('actioncollective-qrc', '5.3.3.3<Il en résulte un paradoxe institutionnel unique'),
]

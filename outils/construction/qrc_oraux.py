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
    return arbres

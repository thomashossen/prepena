# -*- coding: utf-8 -*-
"""Réorganisation des pages 5.4.2.3 « Soutenir le modèle de santé » et 5.4.2.4 « Économie de la santé » (demande de
l'auteur, 21 décembre 2026, 12 h 52, 12 h 53 et 13 h 22).

- la partie « L'hôpital et la régulation du système de soins » passe d'Économie de la santé à Soutenir le modèle de
  santé, juste avant « Dépendance, autonomie et enjeux du grand âge » ;
- la partie « Dépenses de santé, vieillissement et dynamique de la CSBM » passe de Soutenir le modèle de santé à
  Économie de la santé, après « Évaluer les soins et comparer les systèmes de santé » ;
- les deux pages sont inversées : Économie de la santé devient 5.4.2.3, Soutenir le modèle de santé 5.4.2.4 ;
- chapôs et cadres « À retenir » réécrits en conséquence, sans perte : chaque phrase des anciens cadres est reprise
  dans celui de la page qui traite désormais de son sujet.

Appelé dans construire.py juste après ajouts_cours.appliquer : les modules antérieurs (enrichir_54, sante_5424,
etoffage_56, qrc_oraux…) désignent ces pages par leurs anciens numéros ; les modules postérieurs (chronologie,
chiffres_clefs, qcm_ch5, qcm_audit, concours) par les nouveaux.
"""
import re
import ajouts_audit

INTRO_ECO = r"""
\noindent L'économie de la santé est une discipline à part entière, qui fait l'objet d'une épreuve spécifique au concours de directeur d'hôpital et éclaire des débats publics majeurs. Cette page en présente les fondements théoriques, les instruments d'évaluation et de comparaison des systèmes, puis la dynamique de la dépense de santé; la page suivante applique ces concepts au modèle français dans sa spécificité.
"""

DEBUT_INTRO_SOUTENIR = r"\noindent Le système de santé français concentre"
AJOUT_INTRO_SOUTENIR = r"\noindent La page précédente a présenté les fondements de l'économie de la santé, l'évaluation des soins et la dynamique de la dépense. Le système de santé français concentre"

_RET = re.compile(r'\\begin\{retenir\}\n?(.*?)\n?\\end\{retenir\}', re.S)


def _phrases(texte, debuts):
    """Renvoie, dans l'ordre des débuts donnés, les phrases (ou fragments) qui commencent par ces débuts."""
    out = []
    for i, d in enumerate(debuts):
        a = texte.find(d)
        if a < 0:
            raise SystemExit(f'reorg_542 : début de phrase introuvable : {d[:50]}')
        out.append(a)
    return out


def appliquer(arbres):
    su = [s for ch in arbres for se in ch.get('sections', []) for s in se.get('sous', []) if s.get('id') == '5.4.2']
    if len(su) != 1:
        raise SystemExit('reorg_542 : sous-section 5.4.2 introuvable')
    pages = su[0]['pages']
    idx = {p['id']: i for i, p in enumerate(pages)}
    S, E = pages[idx['5.4.2.3']], pages[idx['5.4.2.4']]
    if not S['titre'].startswith('Soutenir le modèle') or not E['titre'].startswith('Économie de la santé'):
        raise SystemExit('reorg_542 : pages 5.4.2.3 et 5.4.2.4 inattendues')

    def prendre(page, debut):
        k = [i for i, p in enumerate(page['parties']) if p[0].startswith(debut)]
        if len(k) != 1:
            raise SystemExit(f'reorg_542 : partie « {debut} » introuvable')
        return page['parties'].pop(k[0])

    # cadres « À retenir » des deux pages
    p_dep = [p for p in S['parties'] if p[0].startswith('Dépendance')][0]
    p_eva = [p for p in E['parties'] if p[0].startswith('Évaluer les soins')][0]
    m_s, m_e = _RET.search(p_dep[1]), _RET.search(p_eva[1])
    if not m_s or not m_e:
        raise SystemExit('reorg_542 : cadre « À retenir » introuvable')
    rs, re_ = m_s.group(1).strip(), m_e.group(1).strip()
    p_eva[1] = (p_eva[1][:m_e.start()].rstrip() + '\n' + p_eva[1][m_e.end():].lstrip()).rstrip() + '\n'

    # ancien cadre de Soutenir : CSBM et croissance (1), concentration et financement (2), système et ONDAM (3), dépendance (4)
    a1, a2, a3, a4 = _phrases(rs, ["La consommation de soins et de biens médicaux", "La dépense est très concentrée",
                                   "Le système bismarckien de 1945", "La perte d'autonomie reste"])
    s_csbm, s_conc, s_sys, s_dep = rs[a1:a2].strip(), rs[a2:a3].strip(), rs[a3:a4].strip(), rs[a4:].strip()
    coupe = " -- et financée à 79.4~\\%{} par l'assurance maladie obligatoire, ce qui laisse"
    if s_conc.count(coupe) != 1:
        coupe = " et financée à 79.4~\\%{} par l'assurance maladie obligatoire, ce qui laisse"
    if s_conc.count(coupe) != 1:
        raise SystemExit('reorg_542 : phrase sur la concentration de la dépense inattendue')
    c1, c2 = s_conc.split(coupe)
    s_conc_eco = c1.rstrip(' -') + '.'
    s_fin = "La consommation de soins est financée à 79.4~\\%{} par l'assurance maladie obligatoire, ce qui laisse" + c2
    # ancien cadre d'Économie : Arrow et Grossman (1), aléa moral (2), hôpital (3), évaluation et comparaisons (4)
    b1, b2, b3, b4 = _phrases(re_, ["\\cite{Arrow1963}", "L'aléa moral", "Le financement hospitalier",
                                    "Un traitement est justifié"])
    e_fond, e_alea, e_hop, e_eval = re_[b1:b2].strip(), re_[b2:b3].strip(), re_[b3:b4].strip(), re_[b4:].strip()

    ret_eco = '\\begin{retenir}\n' + ' '.join([e_fond, e_alea, e_eval, s_csbm, s_conc_eco]) + '\n\\end{retenir}\n'
    ret_sou = '\\begin{retenir}\n' + ' '.join([s_fin, s_sys, e_hop, s_dep]) + '\n\\end{retenir}\n'
    p_dep[1] = p_dep[1][:m_s.start()].rstrip() + '\n\n' + ret_sou + p_dep[1][m_s.end():].lstrip()

    # déplacement des parties
    hop = prendre(E, "L'hôpital et la régulation")
    csbm = prendre(S, "Dépenses de santé, vieillissement")
    k_dep = [i for i, p in enumerate(S['parties']) if p[0].startswith('Dépendance')][0]
    S['parties'].insert(k_dep, hop)
    csbm[1] = csbm[1].rstrip() + '\n\n' + ret_eco
    E['parties'].append(csbm)

    # chapôs
    if S['intro'].count(DEBUT_INTRO_SOUTENIR) != 1:
        raise SystemExit('reorg_542 : chapô de Soutenir le modèle de santé inattendu')
    S['intro'] = S['intro'].replace(DEBUT_INTRO_SOUTENIR, AJOUT_INTRO_SOUTENIR)
    if 'La page précédente a présenté' not in E['intro']:
        raise SystemExit("reorg_542 : chapô d'Économie de la santé inattendu")
    E['intro'] = INTRO_ECO

    # inversion des deux pages, numéros compris
    ajouts_audit._renumeroter(S, '5.4.2.3', '@@S')
    ajouts_audit._renumeroter(E, '5.4.2.4', '5.4.2.3')
    ajouts_audit._renumeroter(S, '@@S', '5.4.2.4')
    pages[idx['5.4.2.3']], pages[idx['5.4.2.4']] = E, S
    return arbres


def retenir_en_dernier(arbres):
    """Règle permanente « À retenir toujours en dernier » (demande de l'auteur pour 5.4.1.3, 21 décembre 2026, 13 h 27) :
    un cadre unique placé dans une partie autre que la dernière est reporté à la fin de la dernière partie de la page."""
    faits = []
    for ch in arbres:
        for se in ch.get('sections', []):
            for su in se.get('sous', []):
                for pg in su.get('pages', []):
                    ps = pg.get('parties', [])
                    k = [i for i, p in enumerate(ps) if '\\begin{retenir}' in p[1]]
                    if len(k) != 1 or k[0] == len(ps) - 1:
                        continue
                    p = ps[k[0]]
                    m = _RET.search(p[1])
                    bloc = m.group(0)
                    p[1] = (p[1][:m.start()].rstrip() + '\n\n' + p[1][m.end():].lstrip()).rstrip() + '\n'
                    ps[-1][1] = ps[-1][1].rstrip() + '\n\n' + bloc + '\n'
                    faits.append(pg['id'])
    print('cadres « À retenir » reportés en fin de page :', ', '.join(faits) or 'aucun')
    return arbres


# Déplacements de cadres « focus » (demandes de l'auteur du 21 décembre 2026, 13 h 00 et 13 h 01), numéros définitifs :
# (page, début du titre du focus, cible) ; cible = ('fin', début du titre de la partie) ou
# ('apres', début du titre de la partie, début du paragraphe après lequel placer le focus).
FOCUS_DEPLACES = [
    ('5.4.4.2', "Le dispositif Pinel", ('apres', "Politiques publiques du logement", "L'effort public consacré au logement")),
    ('5.4.4.2', "Les interdictions de louer les passoires", ('fin', "Formation des prix immobiliers")),
]


def deplacer_focus(arbres):
    pages = {p['id']: p for ch in arbres for se in ch.get('sections', []) for su in se.get('sous', []) for p in su.get('pages', [])}
    for pid, titre, cible in FOCUS_DEPLACES:
        motif = re.compile(r'\n?\\begin\{focus\}\s*\\textbf\{' + re.escape(titre) + r'.*?\\end\{focus\}\n?', re.S)
        trouves = [part for part in pages[pid]['parties'] if motif.search(part[1])]
        if len(trouves) != 1:
            raise SystemExit(f'reorg_542 : focus « {titre} » introuvable ou en double en {pid}')
        part = trouves[0]
        m = motif.search(part[1])
        bloc = m.group(0).strip()
        part[1] = (part[1][:m.start()].rstrip() + '\n\n' + part[1][m.end():].lstrip()).rstrip() + '\n'
        dest = [p for p in pages[pid]['parties'] if p[0].startswith(cible[1])]
        if len(dest) != 1:
            raise SystemExit(f'reorg_542 : partie « {cible[1]} » introuvable en {pid}')
        q = dest[0]
        if cible[0] == 'fin':
            q[1] = _inserer_avant_retenir(q[1], bloc)
        else:
            i = q[1].find(cible[2])
            j = q[1].find('\n\n', i)
            if i < 0:
                raise SystemExit(f'reorg_542 : paragraphe « {cible[2][:40]} » introuvable en {pid}')
            q[1] = q[1].rstrip() + '\n\n' + bloc + '\n' if j < 0 else q[1][:j] + '\n\n' + bloc + q[1][j:]
    return arbres


def _inserer_avant_retenir(texte, bloc):
    m = _RET.search(texte)
    if m:
        return texte[:m.start()].rstrip() + '\n\n' + bloc + '\n\n' + texte[m.start():]
    return texte.rstrip() + '\n\n' + bloc + '\n'

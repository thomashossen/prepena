# -*- coding: utf-8 -*-
"""Inversion des sous-sections 6.3.2 « Politiques macroéconomiques en économie ouverte » et 6.3.3 « Le système
monétaire international » (demande de l'auteur du 21 décembre 2026, 23 h 33).

Appelé dans construire.py juste après reorg_542, donc après ajouts_cours : les modules antérieurs (retouches,
etoffage_56, audit_parties_a et b, qrc_oraux_ch6, etoffage_6323…) désignent ces pages par leurs anciens numéros ;
les modules postérieurs (chiffres_clefs, chronologie, placement_problemes, concours) par les nouveaux. Les questions
de compréhension (qcm_ch6) suivent leur page grâce à NOUVEAU_NUMERO, appliqué dans qcm_cours.
"""
import ajouts_audit


def nouveau_numero(pid):
    """Numéro d'une page ou d'une partie après l'inversion (numéro de construction en entrée)."""
    for a, b in (('6.3.2', '6.3.3'), ('6.3.3', '6.3.2')):
        if pid == a or pid.startswith(a + '.'):
            return b + pid[len(a):]
    return pid


def appliquer(arbres):
    se = [s for ch in arbres for s in ch.get('sections', []) if s.get('id') == '6.3']
    if len(se) != 1:
        raise SystemExit('reorg_63 : section 6.3 introuvable')
    sous = se[0]['sous']
    idx = {s['id']: i for i, s in enumerate(sous)}
    P, S = sous[idx['6.3.2']], sous[idx['6.3.3']]
    if not P['titre'].startswith('Politiques macroéconomiques') or not S['titre'].startswith('Le système monétaire'):
        raise SystemExit('reorg_63 : sous-sections 6.3.2 et 6.3.3 inattendues')
    ajouts_audit._renumeroter(P, '6.3.2', '@@P')
    ajouts_audit._renumeroter(S, '6.3.3', '6.3.2')
    ajouts_audit._renumeroter(P, '@@P', '6.3.3')
    sous[idx['6.3.2']], sous[idx['6.3.3']] = S, P
    return arbres

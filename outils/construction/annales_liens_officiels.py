# -*- coding: utf-8 -*-
"""Sujets officiels publiés en ligne et documents qui n'existent en accès libre que dans ces sujets (23 décembre 2026, 11 h 32).

Un article de presse dont l'original est réservé aux abonnés, ou dont l'adresse n'a pas été retrouvée, renvoie à la page
du sujet officiel où il est reproduit (ancre « #page=N » du PDF ; pages vérifiées sur les fichiers du concours).
Adresses relevées dans les résultats de recherche du 23 décembre 2026."""

C = 'https://www.cnfpt.fr/sites/default/files/'
SUJET = {
    'inet-ext-officiel-2022': C + 'document/1673512951/sujet-concours-administrateur-territorial-2022-composition-sujet-deconomie.pdf',
    'inet-ext-officiel-2023': C + 'document/1710758549/sujet-concours-administrateur-territorial-2023-composition-sujet-deconomie.pdf',
    'inet-ext-officiel-2025': C + 'document/1773308930/Epreuve%201.composition%20%C3%A9conomie%20externe.pdf',
    'inet-int-officiel-2022': C + 'document/1673515268/sujet-concours-interne-administrateur-territorial-2022-note-synthese-propositions-sujet-deconomie.pdf',
    'inet-int-officiel-2023': C + 'document/1710759596/sujet-concours-interne-administrateur-territorial-2023-note-synthese-propositions-sujet-deconomie.pdf',
    'inet-int-officiel-2024': C + 'document/1737125976/sujet-concours-interne-administrateur-territorial-2024-note-synthese-propositions-sujet-deconomie.pdf',
    'inet-int-officiel-2025': C + 'document/1773310102/Epreuve%202.note%20de%20synth%C3%A8se%20%C3%A9conomie%20interne.pdf',
    'inet-int-officiel-2023-troisieme': C + 'document/1710760434/sujet-concours-administrateur-territorial-2023-troisieme-concours-note-synthese-propositions-sujet-deconomie.pdf',
    'inet-int-officiel-2024-troisieme': C + 'document/1737126267/sujet-concours-administrateur-territorial-2024-troisieme-concours-note-synthese-propositions-sujet-deconomie.pdf',
    'inet-int-officiel-2025-troisieme': C + 'document/1773310714/Epreuve%203.%20note%20de%20synth%C3%A8se%20%C3%A9conomie%203%C3%A8me%20concours.pdf',
}
_I = 'https://www.insp.gouv.fr/files/files/concours/ressources-utiles/sujets-meilleurs-copies/sujets-2026/voie-generale/'
SUJET.update({
    'insp-officiel-2026-concours-externe': _I + 'voie_generale_concours_externe_2026_economie.pdf',
    'insp-officiel-2026-concours-interne': _I + 'voie_generale_concours_interne_2026_economie.pdf',
    'insp-officiel-2026-troisième-concours': _I + 'voie_generale_troisieme_concours_2026_economie.pdf',
})
# sessions 2024 et 2025 de l'INSP (sujets joints par l'auteur le 23 décembre 2026 ; mêmes fichiers en ligne)
_I0 = 'https://www.insp.gouv.fr/files/files/concours/ressources-utiles/sujets-meilleurs-copies/'
_I24 = _I0 + 'sujets-copies-rapports/'
_I25 = _I24 + 'Sujets%202025/Voie%20g%C3%A9n%C3%A9rale/'
SUJET.update({
    'insp-officiel-2025-concours-externe': _I25 + '2_2025_ce_ce_talents_question_economie.pdf',
    'insp-officiel-2025-concours-interne': _I25 + '2_2025_ci_question_economie.pdf',
    'insp-officiel-2025-troisième-concours': _I25 + '2_2025_tc_question_economie.pdf',
    'insp-officiel-2024-concours-externe': _I24 + 'sujet_ce_2024_economie_light_1.pdf',
    'insp-officiel-2024-concours-interne': _I24 + 'sujet_ci_2024_economie_light.pdf',
    'insp-officiel-2024-troisième-concours': _I24 + 'sujet_tc_2024_economie_light.pdf',
})
RAPPORT = {   # rapport des jurys de la session
    'insp-officiel-2025': _I24 + 'rapport_de_la_presidente_des_jurys_de_concours_insp_2025.pdf',
    'insp-officiel-2024': _I24 + 'rapport_du_president_des_jurys_2024.pdf',
}
# sessions dont seule la page de téléchargement a été retrouvée (le PDF du sujet y est le fichier « économie »)
_P = 'https://www.cnfpt.fr/evoluer/preparation-aux-concours-concours-examens-professionnels/'
_D = _P + 'decouvrir-concours-examens-professionnels/concours-dadministrateur-ou-administratrice-territorial/'
_ANCIEN = 'decouvrir-differents-types-concours-examens-professionnels/'
_TOUS = _P + 'concours-dadministrateur-ou-administratrice-territorial/sujets-meilleures-copies/national'
PAGE_SUJETS = {
    'inet-ext-officiel-2020': _TOUS,
    'inet-ext-officiel-2021': _D + 'sujets-meilleures-copies/sujets-concours-externe-administrateur-ou-administratrice',
    'inet-ext-officiel-2024': _D + 'sujets-meilleures-copies-du-concours-dadministrateur-territorial/session-2024-sujets',
    'inet-int-officiel-2020': 'https://www2.cnfpt.fr/evoluer/preparation-aux-concours-concours-examens-professionnels/' + _ANCIEN + 'sujets-concours-interne-administrateur-ou-administratrice-territorial-session-2020/national',
    'inet-int-officiel-2020-troisieme': _P + _ANCIEN + 'sujets-du-troisieme-concours-administrateur-ou-administratrice-territorial-session-2020/national',
    'inet-int-officiel-2021': _D + 'sujets-meilleures-copies/sujets-concours-interne-administrateur-ou-administratrice',
    'inet-int-officiel-2021-troisieme': _TOUS,
    'inet-int-officiel-2022-troisieme': _TOUS,
}
# copies de candidats publiées par le CNFPT
COPIE = {
    'inet-ext-officiel-2024': C + 'standalone/1741190929/cadmexterne-externe-special-2024-economie.pdf',
    'inet-int-officiel-2021': C + 'cadmin2021.note_de_synthese_et_de_propositions_economie.pdf',
    'inet-int-officiel-2021-troisieme': C + 'economie_cadmtc21.pdf',
    'inet-int-officiel-2022': C + 'document/1673518757/concours-interne-note%20de%20synthese-economie.pdf',
    'inet-int-officiel-2022-troisieme': C + 'document/1673519136/3eme%20concours-Economie.pdf',
}
COPIE.update({
    'insp-officiel-2025-concours-externe': _I0 + 'concours-externe/concours-externe-2025/ce_2025_economie.pdf',
    'insp-officiel-2025-concours-interne': _I0 + 'concours-interne/concours-interne-2025/ci_2025_economie.pdf',
    'insp-officiel-2025-troisième-concours': _I0 + 'troisieme-concours/troisieme-concours-2025/tc_2025_economie.pdf',
    'insp-officiel-2024-concours-externe': _I0 + 'concours-externe/concours-externe-2024/ce_2024_meilleure_copie_note_operationnelle_en_economie.pdf',
    'insp-officiel-2024-concours-interne': _I0 + 'concours-interne/concours-interne-2024/ci_2024_meilleure_copie_note_operationnelle_en_economie.pdf',
    'insp-officiel-2024-troisième-concours': _I0 + 'troisieme-concours/troisieme-concours-2024/tc_2024_meilleure_copie_note_operationnelle_en_economie.pdf',
})
# (épreuve, n° du document) : page du sujet officiel
PAGES = {
    'insp-officiel-2025-concours-externe': {1: 4, 2: 7, 3: 9, 4: 11, 7: 31, 8: 33},
    'insp-officiel-2025-concours-interne': {1: 5, 2: 9, 5: 28, 6: 31, 8: 37},
    'insp-officiel-2025-troisième-concours': {1: 6, 2: 10, 3: 12, 4: 13, 5: 20, 7: 28, 8: 30, 9: 31, 10: 33},
    'insp-officiel-2024-concours-externe': {1: 4, 2: 8, 7: 29},
    'insp-officiel-2024-concours-interne': {1: 5, 2: 7, 3: 11, 7: 21, 8: 22, 9: 24, 10: 28, 11: 31, 12: 33},
    'insp-officiel-2024-troisième-concours': {2: 5, 4: 7, 7: 24, 8: 25, 9: 28, 10: 30, 11: 31, 12: 33, 13: 35, 14: 36},
    'inet-ext-officiel-2023': {3: 6},
    'inet-int-officiel-2022': {2: 5, 3: 7, 4: 9, 12: 30, 13: 32},
    'inet-int-officiel-2023': {1: 3, 4: 15, 6: 18, 7: 21, 9: 27},
    'inet-int-officiel-2023-troisieme': {3: 11, 5: 16, 6: 18, 7: 21, 8: 22},
    'inet-int-officiel-2024': {5: 15, 6: 17},
    'inet-int-officiel-2024-troisieme': {3: 14, 5: 26, 7: 29, 9: 35},
    'inet-int-officiel-2025-troisieme': {2: 17, 3: 19, 4: 21, 5: 23},
}
# originaux en accès libre
ORIGINAUX = {
    ('inet-int-officiel-2022', 7): 'https://www.weka.fr/actualite/?p=124664',
    ('inet-int-officiel-2023-troisieme', 11): 'https://www.fipeco.fr/pdf/InflationDette.pdf',
}


def completer(ep):
    """Lien des documents encore sans adresse."""
    i = ep['id']
    for d in ep.get('documents') or []:
        if d.get('lien'):
            continue
        k = d.get('k')
        if (i, k) in ORIGINAUX:
            d['lien'] = ORIGINAUX[(i, k)]
        elif k in PAGES.get(i, {}):
            d['lien'] = f'{SUJET[i]}#page={PAGES[i][k]}'
            d['lien_page'] = PAGES[i][k]
        elif i in PAGE_SUJETS:
            d['lien'] = PAGE_SUJETS[i]
            d['lien_lab'] = 'sujet officiel'


def ligne(ident):
    """Sous la description de l'épreuve : sujet officiel et copie publiée."""
    x = []
    if ident in SUJET:
        x.append(f'<a class="lien-ref" href="{SUJET[ident]}">Sujet officiel (pdf)</a>')
    elif ident in PAGE_SUJETS:
        x.append(f'<a class="lien-ref" href="{PAGE_SUJETS[ident]}">Sujet officiel</a>')
    if ident in COPIE:
        qui = 'l’INSP' if ident.startswith('insp-') else 'le CNFPT'
        x.append(f'<a class="lien-ref" href="{COPIE[ident]}">Copie publiée par {qui} (pdf)</a>')
    r = RAPPORT.get(ident[:18])
    if r:
        x.append(f'<a class="lien-ref" href="{r}">Rapport du jury (pdf)</a>')
    return f'<p class="ann-meta ann-officiel">{" · ".join(x)}</p>' if x else ''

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
    'inet-int-officiel-2024-troisieme': C + 'document/1737126267/sujet-concours-administrateur-territorial-2024-troisieme-concours-note-synthese-propositions-sujet-deconomie.pdf',
    'inet-int-officiel-2025-troisieme': C + 'document/1773310714/Epreuve%203.%20note%20de%20synth%C3%A8se%20%C3%A9conomie%203%C3%A8me%20concours.pdf',
}
_I = 'https://www.insp.gouv.fr/files/files/concours/ressources-utiles/sujets-meilleurs-copies/sujets-2026/voie-generale/'
SUJET.update({
    'insp-officiel-2026-concours-externe': _I + 'voie_generale_concours_externe_2026_economie.pdf',
    'insp-officiel-2026-concours-interne': _I + 'voie_generale_concours_interne_2026_economie.pdf',
    'insp-officiel-2026-troisième-concours': _I + 'voie_generale_troisieme_concours_2026_economie.pdf',
})
# copies de candidats publiées par le CNFPT
COPIE = {
    'inet-ext-officiel-2024': C + 'standalone/1741190929/cadmexterne-externe-special-2024-economie.pdf',
    'inet-int-officiel-2021': C + 'cadmin2021.note_de_synthese_et_de_propositions_economie.pdf',
    'inet-int-officiel-2021-troisieme': C + 'economie_cadmtc21.pdf',
    'inet-int-officiel-2022': C + 'document/1673518757/concours-interne-note%20de%20synthese-economie.pdf',
    'inet-int-officiel-2022-troisieme': C + 'document/1673519136/3eme%20concours-Economie.pdf',
}
# (épreuve, n° du document) : page du sujet officiel
PAGES = {
    'inet-ext-officiel-2023': {3: 6},
    'inet-int-officiel-2022': {2: 5, 3: 7, 4: 9, 12: 30, 13: 32},
    'inet-int-officiel-2023': {1: 3, 4: 15, 6: 18, 7: 21, 9: 27},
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


def ligne(ident):
    """Sous la description de l'épreuve : sujet officiel et copie publiée."""
    x = []
    if ident in SUJET:
        x.append(f'<a class="lien-ref" href="{SUJET[ident]}">Sujet officiel (pdf)</a>')
    if ident in COPIE:
        x.append(f'<a class="lien-ref" href="{COPIE[ident]}">Copie publiée par le CNFPT (pdf)</a>')
    return f'<p class="ann-meta ann-officiel">{" · ".join(x)}</p>' if x else ''

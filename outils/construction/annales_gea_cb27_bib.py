# -*- coding: utf-8 -*-
"""Références des concours blancs DGCCRF gestion n° 7 à 9 (24 décembre 2026), vérifiées à la source."""
from annales_cb27_bib import _m

_CP = 'https://ml-eu.globenewswire.com/Resource/Download/1dce5038-775b-4514-af82-a6c97c6f712d'
_CC = 'https://www.airfranceklm.com/sites/default/files/2026-05/rapport-des-commissaires-aux-comptes-sur-les-comptes-consolides-2025.pdf'
_AB = 'https://www.lobbyregister.bundestag.de/media/8c/58/788507/airbus_fy_2025_financial_statements.pdf'
_VI = 'https://company.vinted.com/newsroom/financial-results-2025'
BIB = {
    'AirFranceKLM2026Resultats': _m('{Air France-KLM}', 2026, 'Résultats annuels 2025', 'Communiqué de presse, 19 février 2026', _CP),
    'AirFranceKLM2026Comptes': _m('{Air France-KLM}', 2026, 'États financiers consolidés au 31 décembre 2025', 'Rapport des commissaires aux comptes', _CC),
    'Airbus2026Comptes': _m('{Airbus}', 2026, 'Financial Statements 2025', 'États financiers consolidés, 18 février 2026', _AB),
    'Vinted2026Resultats': _m('{Vinted}', 2026, 'Vinted Group financial results 2025', 'Communiqué de presse, 9 avril 2026', _VI),
    'LegiConso1117': _m('{Légifrance}', 2024, 'Code de la consommation, article L. 111-7', 'Information par les opérateurs de plateforme en ligne', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049571125'),
}

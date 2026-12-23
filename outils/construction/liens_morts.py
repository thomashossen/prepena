# -*- coding: utf-8 -*-
"""Liens morts relevés par outils/verifier_liens.py : remplacés ou retirés dans toutes les pages construites.

REMPLACER : ancienne adresse → nouvelle adresse, vérifiée ; None retire le lien, lorsque la référence en garde un autre.
Les adresses sont comparées sous leur forme normalisée (verifier_liens.nettoyer), telles que le rapport les donne."""
import glob
import html
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from verifier_liens import nettoyer

REMPLACER = {
    # contrôle du 23 décembre 2026 : documents déplacés, nouvelle adresse trouvée sur le site d'origine
    'https://cae-eco.fr/static/pdf/CAE091_Strategie-emploi-salaires_260616.pdf':
        'https://cae-eco.fr/static/pdf/CAE091_Strategie-emploi-salaires_260623.pdf',
    'https://www.autorite-transports.fr/wp-content/uploads/2026/06/dossier-de-presse.pdf':
        'https://www.autorite-transports.fr/wp-content/uploads/2026/06/dossier-de-presse-1.pdf',
    'https://www.autoritedelaconcurrence.fr/sites/default/files/2026-01/Etude%20de%20cle%CC%81mence_public_adlc.pdf':
        'https://www.autoritedelaconcurrence.fr/sites/default/files/2026-01/Etude-de-cle%CC%81mence_public_adlc_0.pdf',
    'https://www.ccomptes.fr/sites/default/files/2023-10/20230707-note-thematique-Aides-%C3%89tat-entreprises-face-aux-crises.pdf':
        'https://www.ccomptes.fr/sites/default/files/2023-10/20230707-note-thematique-Aides-Etat-entreprises-face-aux-crises.pdf',
    # la direction générale du Trésor a déménagé sur economie.gouv.fr/dgtresor vers le 21 décembre 2026 ; peu de documents y sont repris
    'https://www.tresor.economie.gouv.fr/Articles/2026/09/24/marche-du-travail-quelles-marges-pour-retrouver-le-chemin-du-plein-emploi':
        'https://www.economie.gouv.fr/files/files/directions_services/dgtresor/Publications/Tresor-eco/2026-27-404-Marche%20du%20travail.pdf',
    'https://www.tresor.economie.gouv.fr/Articles/2026/02/06/rapport-2026-sur-le-commerce-exterieur-de-la-france':
        'https://www.economie.gouv.fr/files/files/directions_services/dgtresor/Publications/Rapports/Rapport_annuel_commerce_exterieur_France_%202026.pdf',
    'https://www.tresor.economie.gouv.fr/Articles/2026/10/06/le-rapport-relatif-aux-mesures-prises-dans-le-cadre-du-mecanisme-de-correction-2027-est-publie':
        'https://www.economie.gouv.fr/files/files/directions_services/dgtresor/Publications/Rapports/PLF_2027_Rapport_mecanisme_correction.pdf',
    'https://www.tresor.economie.gouv.fr/Articles/c4e4f991-256d-4547-9835-70659a315ce5/files/58428a93-fb0f-4dae-a887-aac58cd554fa':
        'https://www.economie.gouv.fr/files/files/directions_services/dgtresor/Publications/Rapports/Synthese_chiffres_commerce_exterieur_France_2025.pdf',
    # copies disparues, alors que la référence garde un DOI (ou la page de l'éditeur) valide
    'https://doi.org/10.2806/15811': None,
    'https://eprints.soas.ac.uk/25262/1/fine-saad-filho-marx-200-the-abiding-relevance-of-the-labour-theory-of-value-RPE-2017.pdf': None,
    'https://home.ubalt.edu/tmitch/645/articles/Hunter%20and%20Hunter%20(1984)%20Revisited%20Interview%20Validity%20for%20Entry-Level%20Jobs.pdf': None,
    'https://liberalarts.oregonstate.edu/sites/liberalarts.oregonstate.edu/files/economics/2005_-_rio_-_beer-cr.pdf': None,
    'https://pages.stern.nyu.edu/~eofek/PhD/papers/BO_Diversification_JFE.pdf': None,
    'https://pages.stern.nyu.edu/~wbaumol/TheTransactionsDemandForCash.pdf': None,
    'https://positiveorgs.bus.umich.edu/wp-content/uploads/Crafting-a-Job_Revisioning-Employees.pdf': None,
    'https://stg-joshbersin.niit-mts.com/wp-content/uploads/2021/09/s41562-021-01196-4-1.pdf': None,
    'https://www.fi360.com/uploads/media/2013_handouts_watanabe.pdf': None,
    'https://www.fpeckert.me/teaching/readings/KrugmanJIE79.pdf': None,
    'https://www.hbs.edu/faculty/Shared%20Documents/conferences/2013-sustainability-and-corporation/Active_Ownership_-_Dimson_Karakas_Li_v131_complete.pdf': None,
    'https://www.hhs.se/contentassets/662e98040ed14d6c93b1119e5a9796a4/kaplanstrombergjep2009.pdf': None,
    'https://www.ioea.eu/pdf/textes_2006/oxley_ref2.pdf': None,
    'https://www.kkd.gov.my/pdf/KPI/Artikel4.pdf': None,
    'https://www.ofce.sciences-po.fr/pdf/revue/10-172OFCE.pdf': None,
    'https://www.ofce.sciences-po.fr/pdf/revue/2-015.pdf': None,
    'https://www.ofce.sciences-po.fr/pdf/revue/2-80.pdf': None,
    'https://www.terry.uga.edu/wp-content/uploads/ColquittScottRodellLongZapataConlonWesson_2013.pdf': None,
}
from liens_secours import SECOURS  # noqa: E402
REMPLACER.update(SECOURS)
ANCRE = re.compile(r'<a\b[^>]*?\bhref="(https?://[^"]+)"[^>]*>(.*?)</a>', re.S)
SEP = r'(?:\s|&nbsp;|\u00a0|\u202f)*·(?:\s|&nbsp;|\u00a0|\u202f)*'


def etiquette(u):
    return 'doi' if '//doi.org/' in u else 'pdf' if re.search(r'\.pdf(?:$|[?#])', u, re.I) else 'lien'


def corriger(s, vus, restes):
    def rep(m):
        k = nettoyer(m.group(1))
        if k not in REMPLACER:
            return m.group(0)
        vus[k] = vus.get(k, 0) + 1
        n = REMPLACER[k]
        if n is None:
            return '\ue000'
        t = m.group(0).replace(m.group(1), html.escape(n), 1)
        return t if m.group(2) not in ('lien', 'pdf', 'doi') else re.sub(r'>(?:lien|pdf|doi)</a>$', '>%s</a>' % etiquette(n), t)
    s = ANCRE.sub(rep, s)
    if '\ue000' in s:
        s = re.sub('\ue000' + SEP, '', s)
        s = re.sub(SEP + '\ue000', '', s)
        restes.extend(re.findall(r'.{0,160}\ue000', s, re.S))    # le lien était seul : la référence n'en aurait plus aucun
        s = s.replace('\ue000', '')
    return s


def passer(site):
    vus, restes, n = {}, [], 0
    for f in glob.glob(os.path.join(site, '**', '*.html'), recursive=True):
        if os.path.relpath(f, site).split(os.sep)[0] in ('outils', 'en', '.git'):
            continue
        with open(f, encoding='utf8') as h:
            s = h.read()
        # ailleurs que dans la bibliographie générale, completer_liens rendra à la référence le lien qui lui reste
        t = corriger(s, vus, restes if os.path.basename(f) == 'bibliographie.html' else [])
        if t != s:
            n += 1
            with open(f, 'w', encoding='utf8') as h:
                h.write(t)
    if restes:
        raise SystemExit('liens_morts : lien unique retiré : ' + ' | '.join(restes[:5]))
    print('LIENS MORTS : %d liens corrigés dans %d fichiers ; sans occurrence : %s'
          % (sum(vus.values()), n, [k for k in REMPLACER if k not in vus]))


if __name__ == '__main__':
    passer(sys.argv[1])

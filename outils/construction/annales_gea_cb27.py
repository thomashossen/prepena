# -*- coding: utf-8 -*-
"""Concours blancs DGCCRF, gestion et administration des entreprises, n° 7 à 9 (24 décembre 2026) : une question de cours et une étude
d'entreprise sur documents. Énoncés, documents (références, liens et résumés rédigés) et corrigés ; les documents mis en page dans Word ne
figurent pas dans ce dépôt. Les identifiants commencent à cb8 : cb5 à cb7 désignent des épreuves retirées (annales_import.EPREUVES_RETIREES)."""
from annales_reelles import epreuve
from annales_officiels import _doc
from annales_insp_cb27 import _nb
import annales_resumes_longs as R
from annales_gea_cb27_bib import _CP, _CC, _AB, _VI
from annales_gea_cb27_corriges import CORRIGES

DOCS = {
    'cb8': [
        ('Air France-KLM (2026, 19 février). <em>Résultats annuels 2025</em> (extraits). Communiqué de presse.', _CP, [
            'En 2025, le groupe a transporté 102,8 millions de passagers (+5,0 %) et réalisé un chiffre d’affaires de 33,0 milliards d’euros (+4,9 %). Le résultat opérationnel atteint 2 004 millions d’euros, 403 millions de plus qu’en 2024, et la marge 6,1 %. La recette par siège et par kilomètre augmente de 2,0 % sur le réseau passage et recule de 1,7 % chez Transavia, à change constant.',
            'La hausse du résultat vient de la recette unitaire (284 millions d’euros) et de la baisse du prix du carburant (394 millions), en partie compensées par celle du coût unitaire (324 millions). Les investissements nets s’élèvent à 3,1 milliards d’euros, la dette nette à 8,4 milliards, soit 1,7 fois l’excédent brut d’exploitation courant.',
            'Les avions de nouvelle génération forment 35 % de la flotte, pour un objectif de 80 % en 2030. Le groupe veut porter sa participation dans SAS de 19,9 à 60,5 %. Il a incorporé 2,9 % de carburant d’aviation durable, alors que l’obligation est d’environ 1,2 %, et n’a pas atteint son objectif de réduction de l’intensité de ses émissions, à cause de retards de livraison et de pannes de moteurs.']),
        ('Air France-KLM (2026). <em>États financiers consolidés au 31 décembre 2025</em> (extraits des notes 2 et 6).', _CC, [
            'Le carburant, durable compris, a coûté 6 406 millions d’euros en 2025, et les frais de personnel 9 888 millions. Le résultat d’exploitation courant vient du réseau (1 777 millions d’euros) et de la maintenance (267 millions) ; Transavia perd 49 millions.',
            'Les achats de carburant durable s’élèvent à 226 millions d’euros, contre 170 millions en 2024, et la dépense nette de quotas d’émission à 346 millions, contre 249 millions. Des contrats portent sur 3,5 millions de tonnes de carburant durable jusqu’en 2043. Une surcharge sur les billets et des contributions volontaires ont rapporté 232 millions d’euros.']),
        ('Air France-KLM (2026, 19 février). <em>Mise à jour de la politique de couverture carburant</em>. Extrait du communiqué sur les résultats annuels 2025.', _CP, [
            'Depuis le 1er janvier 2026, le groupe couvre son carburant sur huit trimestres au lieu de six. La part couverte est de 70 % pour le trimestre en cours et le suivant, puis de 60, 50, 40, 30, 20 et 10 % pour les trimestres d’après.',
            'Mesurée sur une année de consommation, la couverture passe de 68 à 87 %.']),
    ],
    'cb9': [
        ('Vinted en chiffres, d’après Vinted (2026, 9 avril). <em>Vinted Group financial results 2025</em>. Communiqué de presse.', _VI, [
            'En 2025, 10,8 milliards d’euros de marchandises se sont échangés sur la plateforme, contre 7,3 milliards en 2024 (+47 %). Le chiffre d’affaires atteint 1,1 milliard d’euros, contre 813 millions (+38 %). L’excédent brut d’exploitation ajusté recule de 159 à 151 millions, et le bénéfice net de 77 à 62 millions.',
            'L’entreprise explique ce recul par ses investissements : développement en Allemagne, ouverture au sport et aux objets de collection, arrivée de son transporteur Vinted Go en Espagne et au Portugal, lancement d’un portefeuille de paiement. Vinted Go est présent dans cinq pays, et les utilisateurs disposent de plus de 500 000 points de dépôt et de retrait en Europe, partenaires compris.']),
    ],
    'cb10': [
        ('Airbus (2026, 18 février). <em>Financial Statements 2025</em> (extraits des comptes et des notes 11 et 12). Tableaux traduits de l’anglais.', _AB, [
            'Le chiffre d’affaires d’Airbus passe de 69,2 milliards d’euros en 2024 à 73,4 milliards en 2025, et le bénéfice net part du groupe de 4,2 à 5,2 milliards. Le résultat opérationnel des avions de ligne recule de 5 133 à 4 555 millions d’euros, celui de la défense et de l’espace passe d’une perte de 656 millions à un gain de 639 millions.',
            'Le groupe a livré 793 avions, contre 766 en 2024, et enregistré 889 commandes nettes. Son carnet vaut 619 milliards d’euros. La marge brute recule de 15,4 à 14,9 %, sous l’effet du change et de la reprise d’activités de Spirit AeroSystems, qui a entraîné 749 millions d’euros de charges.']),
        ('Airbus (2026, 18 février). <em>Financial Statements 2025</em> (extraits des notes 2, 8, 23 et 36). Traduit de l’anglais.', _AB, [
            'La cadence de la famille A320 doit atteindre 70 à 75 avions par mois à la fin de 2027, puis se stabiliser à 75 ; un fournisseur de moteurs reste en tension. Les stocks sont passés de 37,7 à 41,7 milliards d’euros pour préparer cette hausse.',
            'Airbus, Leonardo et Thales veulent réunir leurs activités spatiales dans une société commune, détenue à 35, 32,5 et 32,5 %, qui pourrait fonctionner en 2027 si les autorités l’autorisent. La trésorerie nette du groupe s’élève à 9,7 milliards d’euros.']),
    ],
}
_S2 = 'En vous appuyant sur {} et vos connaissances, vous analyserez {}'
SUJETS = {
    'cb8': (7, [('La couverture du risque de prix de l’énergie par les entreprises', 12, ['entreprise', 'environnement']),
                (_S2.format('les documents fournis', 'les forces et les fragilités d’Air France-KLM'), 8, ['entreprise', 'environnement'])]),
    'cb9': (8, [('Les méthodes d’évaluation d’une entreprise', 12, ['entreprise', 'monnaie']),
                (_S2.format('le document fourni', 'le modèle économique de Vinted et les enjeux de la vente d’occasion en ligne'), 8, ['entreprise', 'numerique'])]),
    'cb10': (9, [('La transparence des rémunérations dans l’entreprise', 12, ['entreprise', 'travail']),
                 (_S2.format('les documents fournis', 'la situation et la stratégie industrielle d’Airbus'), 8, ['entreprise', 'international'])]),
}


def epreuves():
    for c, (n, sujets) in SUJETS.items():
        ident = f'dgccrf-gea-{c}-2027'
        e = epreuve('dgccrf-gea', 2027, [{'titre': t, 'points': p, 'themes': th} for t, p, th in sujets], type_='questions', duree=3, coef=1,
                    label=f'Concours blanc n° {n}')
        e.update(id=ident, cb=n, officielle=False)
        e['sujets'][1]['support'] = {'mots': [], 'docs': [_doc(j, r, l) for j, (r, l, _) in enumerate(DOCS[c], 1)]}
        for j, (_, _, res) in enumerate(DOCS[c], 1):
            R.RESUMES_DOC[f'{ident}#s2-{j}'] = [_nb(p) for p in res]
        yield e


def corriges(ajouter):
    for k, (blocs, refs) in CORRIGES.items():
        c, q = k.split('#')
        ajouter('', list(blocs), list(refs), cle=f'dgccrf-gea-{c}-2027#{q}')

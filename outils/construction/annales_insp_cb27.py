# -*- coding: utf-8 -*-
"""Concours blancs INSP n° 14 à 17 (24 décembre 2026) : natalité, leasing social, exportations d'armement, cannabis récréatif.

Énoncés, documents (références, liens et résumés rédigés) et corrigés. Les dossiers complets, mis en page dans Word,
ne figurent pas dans ce dépôt."""
from annales_reelles import epreuve
import annales_resumes_longs as R
import annales_timbres as T
import annales_cb14_docs as D14
import annales_cb15_docs as D15
import annales_cb16_docs as D16
import annales_cb17_docs as D17
from annales_cb27_corriges import CORRIGES
import annales_cb27_reperes  # chiffres cités, ajoutés à la fin des résumés

NOTES = {
    14: ('Baisse de la natalité : quels instruments pour la politique familiale ?', ['inegalites', 'budget', 'travail'], D14.DOCS,
         'Monsieur le Directeur de cabinet du ministre', [
        'Vous êtes chargé(e) de mission au bureau des prestations familiales de la Direction de la sécurité sociale. En 2025, l’indicateur conjoncturel de fécondité est tombé à 1,56 enfant par femme et, pour la première fois depuis la fin de la Seconde Guerre mondiale, la France a compté plus de décès que de naissances.',
        'Dans la perspective du projet de loi de financement de la sécurité sociale pour 2028, le cabinet du ministre doit arbitrer entre trois leviers : les prestations et la fiscalité familiales, les congés liés à la naissance, l’accueil du jeune enfant. Le Directeur de la sécurité sociale vous demande de rédiger une note opérationnelle à l’attention du cabinet.',
        'À partir des documents joints et de vos connaissances personnelles, vous présenterez : les causes économiques de la baisse de la natalité et ses conséquences sur la croissance et sur les finances sociales ; l’efficacité comparée des instruments de la politique familiale ; des propositions hiérarchisées, chiffrées et datées, dont une au moins à l’échelle européenne, assorties d’éléments de langage.']),
    15: ('Reconduire le leasing social de voitures électriques en 2027 ?', ['environnement', 'inegalites', 'croissance'], D15.DOCS,
         'Monsieur le Directeur de cabinet du ministre', [
        'Vous êtes chargé(e) de mission à la sous-direction de l’économie et de l’évaluation du Commissariat général au développement durable. La location sociale de voitures électriques, dite « leasing social », a connu trois éditions depuis janvier 2024. Elle est désormais financée par les certificats d’économies d’énergie, donc par les consommateurs d’énergie.',
        'Le ministre chargé de la Transition écologique doit décider si le dispositif est reconduit en 2027 et sous quelle forme, à enveloppe constante. Le Commissaire général vous demande de rédiger une note opérationnelle à l’attention du cabinet.',
        'À partir des documents joints et de vos connaissances, vous présenterez : la justification économique d’une aide publique réservée aux ménages modestes et le bilan des premières éditions ; les limites du dispositif, en matière de ciblage, de coût et de financement ; des propositions hiérarchisées, chiffrées et datées, dont une au moins à l’échelle européenne, assorties d’éléments de langage.']),
    16: ('Contrôle des exportations d’armement et compétitivité des entreprises', ['entreprise', 'international', 'europe'], D16.DOCS,
         'Monsieur le Directeur de cabinet du ministre', [
        'Vous êtes chargé(e) de mission au bureau de l’aéronautique et de la défense de la Direction générale des entreprises. Les commandes d’armement passées à la France dépassent 20 milliards d’euros par an depuis deux ans, mais le délai moyen d’instruction d’une licence d’exportation est remonté à 69 jours. Des entreprises de l’aéronautique et de la défense déclarent perdre des contrats.',
        'Le ministre chargé de l’Économie, dont les services siègent à la commission interministérielle pour l’étude des exportations de matériels de guerre, doit proposer au Premier ministre une réforme du contrôle des exportations. Le Directeur général des entreprises vous demande de rédiger une note opérationnelle à l’attention du cabinet.',
        'À partir des documents joints et de vos connaissances, vous présenterez : les raisons économiques et stratégiques qui justifient à la fois l’exportation et son contrôle ; les effets du dispositif actuel sur la compétitivité des entreprises, en particulier des petites et moyennes ; des propositions hiérarchisées, chiffrées et datées, dont une au moins à l’échelle européenne, assorties d’éléments de langage.']),
    17: ('Faut-il réglementer le cannabis récréatif ?', ['etat', 'marches', 'budget'], D17.DOCS,
         'Monsieur le Directeur de cabinet du ministre', [
        'Vous êtes chargé(e) de mission au bureau de la prévention des addictions de la Direction générale de la santé. Près de onze adultes sur cent ont consommé du cannabis au cours de l’année, et les consommateurs y consacrent environ 2,7 milliards d’euros par an, entièrement sur un marché illégal. Le Canada et l’Allemagne ont changé leur législation ; la Suisse conduit des essais de vente contrôlée.',
        'Le ministre chargé de la Santé doit présenter en réunion interministérielle la position du ministère sur la réglementation du cannabis récréatif. Le Directeur général de la santé vous demande de rédiger une note opérationnelle à l’attention du cabinet.',
        'À partir des documents joints et de vos connaissances, vous présenterez : les défaillances de marché qui justifient l’intervention publique, et les coûts sanitaires, budgétaires et sociaux du régime actuel ; ce que les expériences étrangères apprennent sur la consommation, le marché illégal et les recettes publiques ; une stratégie chiffrée et datée, qui précise le régime juridique retenu, le prix, la protection des mineurs et l’évaluation, assortie d’éléments de langage.']),
}


def _nb(p):
    for a in (':', ';', '?', '!', '%'):
        p = p.replace(' ' + a, '\u00a0' + a)
    return p.replace('« ', '«\u00a0').replace(' »', '\u00a0»')


for _n, (_objet, _service, _blocs, _refs) in CORRIGES.items():
    T.TIMBRES[f'insp-cb{_n}-2027'] = (_service, NOTES[_n][3], _objet)


def epreuves():
    for n, (titre, themes, docs, _, mise) in NOTES.items():
        ident = f'insp-cb{n}-2027'
        e = epreuve('insp', 2027, [{'titre': titre, 'themes': themes}], type_='note', duree=5, coef=None, label=f'Concours blanc n° {n}', consigne=mise)
        e.update(id=ident, cb=n, officielle=False)
        e['mise'] = list(mise)
        e['documents'] = [{'k': i, 'ref': r, 'lien': l, 'ouvert': False, 'html': '', 'resume': ''} for i, (r, l, _) in enumerate(docs, 1)]
        for i, (_, _, res) in enumerate(docs, 1):
            R.RESUMES_DOC[f'{ident}#{i}'] = [_nb(p) for p in res]
        yield e


def corriges(ajouter):
    for n, (_, _, blocs, refs) in CORRIGES.items():
        ajouter('', list(blocs), list(refs), cle=f'insp-cb{n}-2027#1')

# -*- coding: utf-8 -*-
"""Concours blancs FPH externe n° 6 à 8 (maladies chroniques, tarification à l'activité, perte d'autonomie) et FPH interne
n° 1 à 3 (attractivité des soignants, activité physique adaptée, inégalités sociales de santé), 24 décembre 2026.

Énoncés, documents (références, liens et résumés rédigés) et corrigés. Les dossiers complets, mis en page dans Word, ne
figurent pas dans ce dépôt. Les épreuves sont déclarées sous l'ancien code « dh » : annales_fph_rubriques.regrouper les
range ensuite dans FPH externe (compositions) et FPH interne (notes)."""
from annales_reelles import epreuve
from annales_insp_cb27 import _nb
import annales_resumes_longs as R
import annales_timbres as T
from annales_fph_cb27_docs import DOCS
from annales_fph_cb27_corriges import CORRIGES
import annales_cb27_reperes  # chiffres cités, ajoutés à la fin des résumés

_FIN = 'Vous proposerez ensuite des mesures que l’établissement peut décider lui-même, en indiquant pour chacune un pilote, une échéance, un coût et un élément de langage.'
SUJETS = {
    'ext6': (6, 'Le poids des maladies chroniques menace-t-il la soutenabilité du système de santé ?', ['budget', 'inegalites'], None),
    'ext7': (7, 'La tarification à l’activité a-t-elle rendu l’hôpital plus efficace ?', ['etat', 'marches'], None),
    'ext8': (8, 'Comment financer la perte d’autonomie ?', ['budget', 'inegalites'], None),
    'int1': (1, 'Attirer et garder les soignants', ['travail', 'etat'], [
        'Vous êtes directeur adjoint chargé des ressources humaines dans un centre hospitalier public. L’établissement peine à pourvoir ses postes d’infirmiers et d’aides-soignants : des lits sont fermés une partie de l’année et le recours à l’intérim pèse sur les comptes.',
        'Avant la présentation du budget au conseil de surveillance, votre directrice vous demande une note opérationnelle. Vous y analyserez, en mobilisant l’économie du travail, les causes de cette pénurie et les limites d’une réponse fondée sur les seuls salaires. ' + _FIN]),
    'int2': (2, 'Développer l’activité physique adaptée dans l’établissement', ['etat', 'budget'], [
        'Vous êtes directeur adjoint d’un établissement public qui réunit un hôpital de proximité et un établissement d’hébergement pour personnes âgées dépendantes de 110 résidents. L’activité physique adaptée y repose sur quelques séances, financées au coup par coup.',
        'Votre directeur souhaite savoir s’il doit en faire un axe du prochain projet d’établissement. Il vous demande une note opérationnelle. Vous y analyserez, en mobilisant l’économie de la santé et l’évaluation des politiques publiques, ce que cette activité peut rapporter aux patients, à l’établissement et à la collectivité, et les raisons pour lesquelles elle reste peu développée. ' + _FIN]),
    'int3': (3, 'Réduire les inégalités sociales de santé : que peut l’hôpital ?', ['inegalites', 'etat'], [
        'Vous êtes directeur adjoint chargé de la stratégie dans un centre hospitalier dont le territoire compte plusieurs quartiers prioritaires. Les médecins signalent des malades qui consultent tard, des rendez-vous manqués et des passages répétés aux urgences.',
        'Votre directrice prépare avec l’agence régionale de santé la partie du projet d’établissement consacrée à l’accès aux soins. Elle vous demande une note opérationnelle. Vous y analyserez, en mobilisant l’économie de la santé, l’origine des inégalités sociales de santé et la part qu’un hôpital peut réellement corriger. ' + _FIN]),
}


def _id(c):
    return f'fph-{c[:3]}-cb{c[3:]}-2027'


for _c, (_objet, _service, _dest, _blocs, _refs) in CORRIGES.items():
    if _objet:
        T.TIMBRES[_id(_c)] = (_service, _dest[0], _objet)


def epreuves():
    for c, (n, titre, themes, mise) in SUJETS.items():
        ident = _id(c)
        e = epreuve('dh', 2027, [{'titre': titre, 'themes': themes}], type_='note' if mise else 'dossier', duree=4, coef='4 (majeure) ou 2 (mineure)', label=f'Concours blanc n° {n}', consigne=mise)
        e.update(id=ident, cb=n, officielle=False)
        if mise:
            e['mise'] = list(mise)
        e['documents'] = [{'k': i, 'ref': r, 'lien': l, 'ouvert': False, 'html': '', 'resume': ''} for i, (r, l, _) in enumerate(DOCS[c], 1)]
        for i, (_, _, res) in enumerate(DOCS[c], 1):
            R.RESUMES_DOC[f'{ident}#{i}'] = [_nb(p) for p in res]
        yield e


def corriges(ajouter):
    for c, (_, _, _, blocs, refs) in CORRIGES.items():
        ajouter('', list(blocs), list(refs), cle=f'{_id(c)}#1')

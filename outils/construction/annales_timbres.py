# -*- coding: utf-8 -*-
"""En-têtes des notes de l'INSP (concours blancs), 23 décembre 2026.

Les en-têtes importés des archives ne correspondaient pas toujours à l'énoncé (direction, bureau ou
destinataire différents) et deux d'entre eux contenaient l'introduction d'une ancienne copie.
Ils sont refaits ici sur un modèle unique, à partir de ce que dit l'énoncé.
"""

MEF = 'Ministère de l’Économie, des Finances et de la Souveraineté industrielle et numérique'
MTE = 'Ministère de la Transition écologique'
DGT = 'Direction générale du Trésor'
DGFIP = 'Direction générale des Finances publiques'
DG_T = 'Monsieur le Directeur général du Trésor'
DG_F = 'Monsieur le Directeur général des Finances publiques'

# identifiant : (service, destinataire, objet)
TIMBRES = {
    'insp-cb1-2027': ([MEF, DGFIP, 'Bureau « Fiscalité et Redistribution »'], DG_F,
                      'Analyse et optimisation de la redistribution des prélèvements obligatoires en France'),
    'insp-cb2-2027': ([MEF, DGT, 'Bureau « Alimentation et Transitions »'], DG_T,
                      'Comment intégrer de façon cohérente et pérenne les circuits courts dans les stratégies alimentaires des grandes métropoles ?'),
    'insp-cb3-2027': ([MEF, DGFIP, 'Bureau « Emploi et Marché du Travail »'], DG_F,
                      'Évaluation de l’efficacité de l’apprentissage et de la formation professionnelle face aux défis du marché du travail européen'),
    'insp-cb4-2027': ([MEF, DGT, 'Bureau « Finances publiques, Croissance et Réformes structurelles »'], DG_T,
                      'Stratégie d’ajustement budgétaire soutenable et favorable à la croissance'),
    'insp-cb6-2027': ([MEF, DGT], DG_T,
                      'Défis et opportunités associés à la régulation des cryptomonnaies en France et en Europe'),
    'insp-cb2-2026': ([MEF, DGT, 'Bureau « Éducation, Compétences et Croissance »'], DG_T,
                      'Effets du système éducatif sur la croissance économique et leviers d’action'),
    'insp-cb3-2026': ([MEF, DGFIP, 'Bureau « Emploi et Marché du Travail »'], DG_F,
                      'Analyse des défis du marché du travail dans le contexte d’après Covid'),
    'insp-cb4-2026': (['Ministère de l’Agriculture', 'Direction générale de la Performance économique et environnementale des entreprises',
                       'Bureau « Agriculture, Transition et Compétitivité »'],
                      'Monsieur le Directeur général de la Performance économique et environnementale des entreprises',
                      'Analyse des défis environnementaux et économiques de la transformation du système agricole français et propositions d’accompagnement des acteurs de la filière'),
    'insp-cb2-2025': ([MTE, 'Direction générale de l’Énergie et du Climat', 'Bureau « Environnement et Mobilités »'],
                      'Monsieur le Directeur de cabinet du ministre de la Transition écologique',
                      'Le secteur automobile face à la transition écologique en France et en Europe'),
    'insp-cb3-2025': (['Ministère de l’Économie et des Finances', 'Bureau « Compétitivité et Soutien aux PME »'],
                      'Monsieur le ministre de l’Économie et des Finances',
                      'Impact de la conjoncture économique sur la compétitivité des PME en France'),
    'insp-cb4-2025': (['Ministère de la Cohésion des territoires', 'Direction générale de l’Aménagement, du Logement et de la Nature',
                       'Bureau « Logement et Politiques urbaines »'],
                      'Monsieur le Directeur général de l’Aménagement, du Logement et de la Nature',
                      None),
    'insp-cb5-2025': ([MTE, 'Direction de l’Eau et de la Biodiversité'], 'Monsieur le Directeur général',
                      'Analyse et optimisation de la gouvernance des ressources en eau sur le territoire'),
    'insp-cb5-2027': ([MEF, DGT, 'Bureau « Démographie, Immigration et Marché du Travail »'], DG_T,
                      'Immigration et évolution démographique : enjeux économiques et propositions'),
    # sessions 2025 et 2024 (23 décembre 2026)
    'insp-officiel-2025-concours-externe': (['Ministère de l’Économie et des Finances', DGT, 'Bureau « Union économique et monétaire »'],
                                            'Monsieur le Directeur de cabinet du ministre de l’Économie et des Finances',
                                            'Opportunité et modalités d’une dette européenne commune et pérenne'),
    'insp-officiel-2025-concours-interne': (['Ministère de l’Économie et des Finances', DGT, 'Sous-direction de la transition écologique', 'Bureau de la synthèse climat'], DG_T,
                                            'Valorisation du capital naturel : méthodes, coûts et bénéfices pour l’économie française'),
    'insp-officiel-2025-troisième-concours': (['Ministère de l’Industrie et de l’Énergie', 'Direction générale des entreprises'],
                                              'Monsieur le Directeur général des entreprises',
                                              'Politique industrielle et décarbonation : orientations françaises et ajustements au regard du rapport Draghi'),
    'insp-officiel-2024-concours-externe': ([MEF, DGT, 'Bureau « Politique économique France »'], DG_T,
                                            'Soutien au pouvoir d’achat des ménages et soutenabilité de la dette publique'),
    'insp-officiel-2024-concours-interne': (['Ministère de l’Éducation nationale', 'Direction financière'],
                                            'Monsieur le Directeur financier',
                                            'Éléments en faveur d’un investissement supplémentaire dans l’éducation'),
    'insp-officiel-2024-troisième-concours': (['France Stratégie'], 'Monsieur le Commissaire général de France Stratégie',
                                              'Attribuer une valeur à la biodiversité dans l’évaluation des investissements publics'),
}


def timbre(ep, s):
    """En-tête de la note : refait pour les concours blancs de l'INSP et créé pour les sessions 2024 et 2025, inchangé ailleurs."""
    actuel = s.get('timbre', '') or ''
    t = TIMBRES.get(ep.get('id', ''))
    if not t or (not actuel and t[2] is None):
        return actuel
    service, destinataire, objet = t
    if objet is None:
        import re
        m = re.search(r'Objet\s*[.:]?\s*(.*?)</p>', actuel, re.S)
        objet = re.sub(r'<[^>]+>', '', m.group(1)).strip(' .:\n') if m else ''
    return ('<div class="timbre"><p>' + '<br>'.join(service) + '</p>'
            '<p>Note : [référence]<br>Paris, le [date]</p>'
            '<p>Note à l’attention de :</p>'
            f'<p>{destinataire}</p>'
            '<p>s/c de la voie hiérarchique</p>'
            f'<p>Objet. {objet}</p></div>')

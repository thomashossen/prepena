# -*- coding: utf-8 -*-
"""Figure de 5.1.1.1.1, les trois approches du PIB (demande de l'auteur, 23 décembre 2026, 22 h 47).
France, 2025, compte provisoire, prix courants, base 2020 : tableau économique d'ensemble de l'INSEE transmis par l'auteur le 21 décembre 2026
(secteurs S1, S1M, S11, S12, S13 ; opérations B1g, D21, D31, P3, P51g, P5, P6, P61, P62, P7, P71, P72, D1, B2g, B3g, D2, D3), en milliards d'euros.
Chaque approche donne 2 991,0559 : vérifié à l'import."""
APPROCHES = [
    {'nom': 'Production', 'blocs': [
        {'s': 'ΣVA', 'n': 'somme des valeurs ajoutées brutes', 'v': 2664.8982, 'd': [['sociétés', 1656.4035], ['administrations publiques', 496.0535], ['ménages et associations', 512.4412]]},
        {'s': 'IP', 'n': 'impôts sur les produits', 'v': 340.454, 'd': []}],
     'moins': {'s': 'SP', 'n': 'subventions sur les produits', 'v': 14.2963, 'd': []}},
    {'nom': 'Demande', 'blocs': [
        {'s': 'CF', 'n': 'dépense de consommation finale', 'v': 2335.0462, 'd': [['ménages et associations', 1615.4168], ['administrations publiques', 719.6294]]},
        {'s': 'FBCF', 'n': 'formation brute de capital fixe, corrigée des variations de stocks', 'v': 670.4274, 'd': [['formation brute de capital fixe', 663.5845], ['variations de stocks et objets de valeur', 6.8429]]},
        {'s': 'X', 'n': 'exportations', 'v': 1009.3723, 'd': [['biens', 658.984], ['services', 350.3883]]}],
     'moins': {'s': 'M', 'n': 'importations', 'v': 1023.79, 'd': [['biens', 712.686], ['services', 311.104]]}},
    {'nom': 'Revenus', 'blocs': [
        {'s': 'RS', 'n': 'rémunération des salariés', 'v': 1536.2022, 'd': [['sociétés', 1088.1], ['administrations publiques', 370.012], ['ménages et associations', 78.0902]]},
        {'s': 'RM', 'n': 'revenu mixte des entrepreneurs individuels', 'v': 140.9433, 'd': []},
        {'s': 'EBE', 'n': 'excédent brut d’exploitation', 'v': 905.1472, 'd': [['sociétés', 524.4731], ['ménages et associations', 267.6816], ['administrations publiques', 112.9925]]},
        {'s': 'IPI', 'n': 'impôts sur la production et les importations', 'v': 473.255, 'd': [['impôts sur les produits', 340.454], ['autres impôts sur la production', 132.801]]}],
     'moins': {'s': 'SUB', 'n': 'subventions', 'v': 64.4918, 'd': [['subventions sur les produits', 14.2963], ['autres subventions sur la production', 50.1955]]}},
]
PIB = 2991.0559
for _a in APPROCHES:
    assert abs(sum(b['v'] for b in _a['blocs']) - _a['moins']['v'] - PIB) < 0.001, _a['nom']
    for _b in _a['blocs'] + [_a['moins']]:
        assert not _b['d'] or abs(sum(x for _, x in _b['d']) - _b['v']) < 0.01, _b['s']
FIGURE = ('troisPIB', {'pib': PIB, 'approches': APPROCHES},
          'Les trois approches du PIB : la France en 2025, d’après l’\\cite{INSEE2026TEE}')

"""Fusions de parties demandées par l'auteur au chapitre 2 (22 décembre 2026, 1 h 04 et 1 h 07).

Page 2.3.1.2 « Les travaux d'inventaire » (identifiant définitif) :
- « L'obligation d'inventaire et ses principes », réduite à un gros paragraphe, rejoint « L'inventaire des stocks » ;
- « Les amortissements » et « Dépréciations et provisions » sont réunies.
Appelé par etoffage_56, avant l'application des listes.
"""


def ajouter(FUSION_PARTIES, FUSIONS):
    FUSION_PARTIES.append(('2.3.1.2', "L'obligation d'inventaire", "L'inventaire des stocks",
                           "L'obligation d'inventaire et l'inventaire des stocks"))
    FUSIONS.append(('2.3.1.2', "L'obligation d'inventaire et l'inventaire des stocks", [[0, 1]]))
    FUSION_PARTIES.append(('2.3.1.2', "Les amortissements", "Dépréciations et provisions",
                           "Amortissements, dépréciations et provisions"))


def ajouter_paragraphes(FUSIONS):
    # « Amortissements, dépréciations et provisions » : cinq paragraphes après la fusion des parties ; on réunit les deux
    # paragraphes consacrés aux dépréciations (principe et créances, puis stocks)
    FUSIONS.append(('2.3.1.2', "Amortissements, dépréciations et provisions", [[2, 3]]))

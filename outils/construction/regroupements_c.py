"""Regroupements de paragraphes des chapitres 2 et 4 (22 décembre 2026, 8 h 11) : trois paragraphes par titre, quatre au
plus, sans perte de texte. Les parties subdivisées en (i), (ii), (iii) (Picard, cycles réels, Krugman) ne sont pas
regroupées : leurs subdivisions deviennent des titres numérotés (ecrire.sous_titres).
Appelé par etoffage_56, avant l'application des listes."""


def ajouter(ORDRE, FUSIONS):
    # 2.3.2.3.3 : le commentaire du tableau des délais de rotation rejoint l'introduction de la liquidité, celui du tableau
    # de liquidité rejoint la rentabilité ; le débat « 360 ou 365 jours » suit le tableau auquel il renvoie
    ORDRE.append(('2.3.2.3', "Les ratios financiers", [0, 1, 2, 3, 4, 6, ('join', [5, 7]), 8, ('join', [9, 11]), 10, 12]))
    # 2.4.2.2.4 : index et sanctions ; exemple chiffré et directive de 2023 ; partage de la valeur et données de la Dares
    FUSIONS.append(('2.4.2.2', "La politique sociale de l'entreprise", [[0, 1], [2, 3], [4, 5]]))
    # 4.1.1.2.3 : exemple de Baumol-Tobin et motif de précaution
    FUSIONS.append(('4.1.1.2', "L’analyse keynésienne des motifs", [[2, 3]]))
    # 4.1.3.1.3 : rétablissement de l'équilibre et résistance des faits
    FUSIONS.append(('4.1.3.1', "Le choix de la manière d’investir", [[1, 2]]))

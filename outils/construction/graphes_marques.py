"""Figures interactives placées dans le texte du cours par un marqueur : un paragraphe réduit à
@@GRAPHE-cle@@ dans le fichier LaTeX (chapitres rédigés pour le site). La clef renvoie au type de
graphique de assets/js/graphes-cours.js, à ses paramètres et à la légende affichée sous la figure."""

# clef -> (type de graphique, paramètres, légende)
MARQUES = {
    # chapitre 6, section 6.1
    'droit-douane': ('droitDouane', {'instrument': 'droit'}, 'Effets d’un droit de douane dans un petit pays : les consommateurs perdent a+b+c+d, les producteurs gagnent a, l’État perçoit c ; la perte sèche est b+d (le droit, les pentes de l’offre et de la demande et l’instrument peuvent être modifiés)'),
    'ricardo': ('ricardo', {'pays': 'A'}, 'Le modèle ricardien : frontière des possibilités de production, consommations accessibles au prix mondial et partage des gains (la part β et la taille du pays B peuvent être modifiées)'),
    # chapitre 6, section 6.3
    'surreaction': ('surreaction', {}, 'La surréaction du taux de change (modèle de Dornbusch) : effet d’une hausse permanente de la masse monétaire'),
    'courbe-j': ('courbeJ', {}, 'La courbe en J : évolution de la balance commerciale après une dévaluation'),
    'mundell-fleming-fixe': ('mundell', {'regime': 'fixe'}, 'Le modèle de Mundell-Fleming en changes fixes avec parfaite mobilité des capitaux (le régime peut être changé)'),
    'mundell-fleming': ('mundell', {'regime': 'flexible'}, 'Le modèle de Mundell-Fleming en changes flexibles avec parfaite mobilité des capitaux (le régime peut être changé)'),
    # chapitre 6, section 6.4
    'lewis': ('lewis', {}, 'Le modèle dualiste de Lewis : accumulation du capital et marché du travail du secteur moderne'),
}

"""Niveau de difficulté des exercices du cours (demande de l'auteur, 16 décembre 2026, 18 h 10) :
même pastille que les exercices de la section 1.4 (1 Facile, 2 Intermédiaire, 3 Approfondi).
Un exercice peut aussi porter son niveau dans la source, par \\niveau{k} au début de l'environnement ;
sinon le niveau est lu ici, d'après le titre. La construction signale tout exercice sans niveau.
Colonne « générateur » : l'exercice se prête-t-il à un générateur à numéro ? ('fait' : le problème de la
page le couvre déjà, et l'exercice est retiré à la demande de l'auteur (18 h 32, travail/ch6/retirer_exercices.py) ; 'oui' : à convertir ; 'non' : exercice de raisonnement ou de lecture de données)."""
import html, re

# titre -> (niveau, générateur)
NIVEAUX = {
    # chapitre 3
    "Équivalent certain et prime de risque": (2, 'fait'),
    "Renversement des préférences avec une actualisation quasi-hyperbolique": (2, 'fait'),
    "Détermination d’une courbe d’iso-utilité": (1, 'non'),
    "Élasticité de substitution d’une fonction CES": (3, 'non'),
    "Demandes de Cobb-Douglas": (1, 'fait'),
    "Programme du consommateur pour une fonction d’utilité quasi-linéaire": (2, 'fait'),
    "Décomposition de Hicks et de Slutsky": (3, 'fait'),
    "Élasticité et recette": (1, 'fait'),
    "Productivités et rendements d’une fonction de Cobb-Douglas": (1, 'non'),
    "Seuils de fermeture et de rentabilité": (2, 'fait'),
    "Équilibre et chocs sur un marché linéaire": (1, 'fait'),
    "Incidence et perte sèche d’un impôt unitaire": (2, 'fait'),
    "Équilibre d’une économie d’échange": (3, 'fait'),
    "Norme uniforme ou taxe ?": (2, 'fait'),
    "Le marché des citrons": (2, 'fait'),
    "Un équilibre séparateur à la Spence": (3, 'fait'),
    "Manipulation des préférences": (2, 'non'),
    "Taux marginal supérieur optimal": (3, 'fait'),
    "Monopole et perte sèche": (1, 'fait'),
    "Discrimination du troisième degré": (2, 'fait'),
    "Nombre d’entreprises dans la ville circulaire": (3, 'fait'),
    # chapitre 4
    "Modèle OLG et demande de monnaie": (3, 'non'),
    "QCM sur les taux d’intérêt et placements": (1, 'non'),
    "Ratio de Sharpe et diversification": (2, 'oui'),
    "Carry trade EUR/JPY": (2, 'oui'),
    "Modèle trinomial à une période": (3, 'oui'),
    # chapitre 5
    "Calcul du PIB, déflateur du PIB": (1, 'oui'),
    "Produit intérieur brut : calcul et composantes": (1, 'oui'),
    "Élasticités d’une fonction de production Cobb-Douglas": (2, 'non'),
    "Croissance intensive versus croissance extensive": (2, 'oui'),
    # chapitre 6
    "Mesurer l’ouverture": (1, 'fait'),
    "Commerce en valeur brute et en valeur ajoutée": (1, 'fait'),
    "Taux de droit moyen et effets de substitution": (2, 'fait'),
    "L’exemple de Ricardo": (1, 'non'),
    "Un équilibre ricardien complet": (2, 'fait'),
    "Les théorèmes de Stolper-Samuelson et de Rybczynski avec des coefficients fixes": (3, 'fait'),
    "Indice de Grubel et Lloyd": (1, 'fait'),
    "La formule des gains à l’échange": (2, 'fait'),
    "Une application de l’équation de gravité": (1, 'fait'),
    "Les effets d’un droit de douane": (2, 'fait'),
    "La politique commerciale stratégique": (3, 'fait'),
    "Le coût d’un emploi protégé": (1, 'fait'),
    "Droits consolidés et droits appliqués": (1, 'non'),
    "Une guerre tarifaire": (2, 'fait'),
    "Règles d’origine et utilisation des préférences": (2, 'fait'),
    "Création et détournement de commerce": (2, 'fait'),
    "Les effets de l’ALENA": (2, 'non'),
    "Mesurer une barrière non tarifaire": (2, 'fait'),
    "Lisser la consommation par le solde courant": (3, 'fait'),
    "La stabilisation d’une position débitrice": (2, 'fait'),
    "La surréaction en chiffres": (3, 'fait'),
    "Élasticités et absorption": (2, 'fait'),
    "Multiplicateur et balance commerciale": (2, 'fait'),
    "Guerre des monnaies et locomotive": (3, 'non'),
    "Un choc asymétrique": (2, 'fait'),
    "Quel régime pour quels chocs ?": (3, 'non'),
    "Le mécanisme de Hume": (1, 'non'),
    "Le rendement du privilège exorbitant": (2, 'fait'),
    "Une crise autoréalisatrice": (3, 'non'),
    "Un arrêt brutal": (2, 'fait'),
    "Réserves et panique des créanciers": (3, 'non'),
    "Le paradoxe de Todaro": (2, 'fait'),
    "Coordonner l’industrialisation": (2, 'non'),
    "Évaluer un programme par tirage au sort": (1, 'fait'),
    "Dépréciation et dette extérieure": (2, 'fait'),
    "Fongibilité de l’aide": (2, 'non'),
    "Un boom des ressources": (3, 'non'),
}


def _norm(t):
    t = html.unescape(re.sub(r'<[^>]+>', '', t or ''))
    t = t.replace("'", '’').replace(' ', ' ').replace(' ', ' ')
    t = re.sub(r'\s+', ' ', t).strip().rstrip('.').strip()
    return re.sub(r'\s*([?!:;])', r' \1', t)


_TABLE = {_norm(k): v for k, v in NIVEAUX.items()}


def niveau_de(titre):
    v = _TABLE.get(_norm(titre))
    return v[0] if v else 0

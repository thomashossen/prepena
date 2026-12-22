"""Étape C, section 1.4 (mathématiques et statistiques) : figures interactives et tableau (22 décembre 2026).

Les pages de la section 1.4 sont reprises en HTML par import_eco ; la figure est posée en fin de partie, avant les exercices.
Clefs déclarées dans graphes_marques.py, dessins dans assets/js/graphes-cours.js (bloc « section 1.4 »).
"""
T_LOIS = """<figure class="fig table"><div class="tableau"><table><thead><tr><th>Loi</th><th>Usage</th><th class="num">Espérance</th><th class="num">Variance</th></tr></thead><tbody>
<tr><td>Bernoulli (<em>p</em>)</td><td>Un succès ou un échec</td><td class="num"><em>p</em></td><td class="num"><em>p</em>(1 − <em>p</em>)</td></tr>
<tr><td>Binomiale (<em>n</em>, <em>p</em>)</td><td>Nombre de succès en <em>n</em> épreuves</td><td class="num"><em>np</em></td><td class="num"><em>np</em>(1 − <em>p</em>)</td></tr>
<tr><td>Géométrique (<em>p</em>)</td><td>Rang du premier succès</td><td class="num">1/<em>p</em></td><td class="num">(1 − <em>p</em>)/<em>p</em><sup>2</sup></td></tr>
<tr><td>Poisson (<em>λ</em>)</td><td>Nombre d’événements rares</td><td class="num"><em>λ</em></td><td class="num"><em>λ</em></td></tr>
<tr><td>Uniforme sur [<em>a</em>, <em>b</em>]</td><td>Aucune valeur privilégiée</td><td class="num">(<em>a</em> + <em>b</em>)/2</td><td class="num">(<em>b</em> − <em>a</em>)<sup>2</sup>/12</td></tr>
<tr><td>Exponentielle (<em>λ</em>)</td><td>Durée sans vieillissement</td><td class="num">1/<em>λ</em></td><td class="num">1/<em>λ</em><sup>2</sup></td></tr>
<tr><td>Normale (<em>μ</em>, <em>σ</em><sup>2</sup>)</td><td>Somme de nombreux aléas</td><td class="num"><em>μ</em></td><td class="num"><em>σ</em><sup>2</sup></td></tr>
<tr><td>Khi-deux (<em>k</em>)</td><td>Somme de carrés, test de variance</td><td class="num"><em>k</em></td><td class="num">2<em>k</em></td></tr>
<tr><td>Student (<em>k</em>)</td><td>Moyenne, variance estimée</td><td class="num">0 si <em>k</em> &gt; 1</td><td class="num"><em>k</em>/(<em>k</em> − 2) si <em>k</em> &gt; 2</td></tr>
</tbody></table></div><figcaption><span class="fig-num">Tableau</span> Les lois usuelles, leur emploi et leurs deux premiers moments</figcaption></figure>"""

PLACES = {   # page : [(début du titre de la partie, clef de figure ou bloc HTML)]
    '1.4.1.1': [('Inverse d’une matrice', 'matrice-plan')],
    '1.4.1.2': [('Pourquoi diagonaliser', 'transition-emploi')],
    '1.4.1.3': [('Projection orthogonale', 'projection')],
    '1.4.2.1': [('Fonctions exponentielle et logarithme', 'croissances')],
    '1.4.2.2': [('Suites arithmético-géométriques', 'escalier'), ('Séries numériques', 'valeur-actuelle')],
    '1.4.2.3': [('Dérivabilité et continuité', 'tangente')],
    '1.4.2.4': [('Développements limités', 'developpement'), ('Intégrale', 'riemann')],
    '1.4.2.5': [('Dérivées partielles secondes', 'isoquantes')],
    '1.4.2.7': [('Forme quadratique', 'forme-quadratique')],
    '1.4.3.1': [('Paramètres de dispersion', 'valeur-extreme')],
    '1.4.3.4': [('Covariance et corrélation', 'deux-actifs')],
    '1.4.3.5': [('Lois continues usuelles', 'lois-usuelles'), ('Lois dérivées de la loi normale', T_LOIS), ('Approximations usuelles', 'binomiale')],
    '1.4.3.6': [('Loi des grands nombres', 'theoreme-central-limite')],
    '1.4.3.7': [('Intervalle de confiance', 'intervalles-de-confiance'), ('Tests statistiques', 'puissance')],
}


def placer(pid, parties):
    """parties : liste [titre, [fragments HTML]] de la page pid."""
    for debut, quoi in PLACES.get(pid, []):
        cibles = [p for p in parties if p[0].replace('\u00a0', ' ').startswith(debut)]
        if not cibles:
            raise SystemExit(f'figures_ch14 : partie « {debut} » introuvable en {pid} : {[p[0] for p in parties]}')
        cibles[0][1].append(quoi if quoi.startswith('<') else f'<p>@@GRAPHE-{quoi}@@</p>')

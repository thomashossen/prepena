"""Graphiques des dossiers d'annales dessinés dans Word (graphiques natifs, perdus à la conversion) :
reconstruits en HTML à partir des données du fichier Word (word/charts/chartN.xml).
Chaque entrée : (motif cherché dans la référence du document, fonction qui rend le HTML du document)."""
import html as _h
import re


def _nombre(x, dec=2):
    return f'{x:.{dec}f}'.replace('.', ',')


def barres(titre, unite, donnees, source='', note='', dec=2):
    """Barres horizontales classées (une seule série) : libellé, barre, valeur au bout ; tableau des données repliable."""
    vmax = max(v for _, v in donnees) or 1
    lignes = []
    for lib, v in donnees:
        larg = 100 * v / vmax
        lignes.append(
            f'<div class="gb-ligne" tabindex="0" aria-label="{_h.escape(lib)} : {_nombre(v, dec)} {_h.escape(unite)}">'
            f'<span class="gb-lib">{_h.escape(lib)}</span>'
            f'<span class="gb-piste"><span class="gb-barre" style="--p:{larg / 100:.4f}"></span>'
            f'<span class="gb-val">{_nombre(v, dec)}</span></span></div>')
    tableau = ''.join(f'<tr><td>{_h.escape(lib)}</td><td>{_nombre(v, dec)}</td></tr>' for lib, v in donnees)
    return (f'<figure class="graphe-barres">'
            f'<figcaption><span class="gb-titre">{_h.escape(titre)}</span><span class="gb-unite">{_h.escape(unite)}</span></figcaption>'
            f'<div class="gb-corps">{"".join(lignes)}</div>'
            + (f'<p class="gb-source">{source}</p>' if source else '')
            + (f'<p class="gb-source">{note}</p>' if note else '')
            + f'<details class="gb-donnees"><summary>Données du graphique</summary>'
            f'<table><thead><tr><th>Dépense fiscale</th><th>{_h.escape(unite)}</th></tr></thead><tbody>{tableau}</tbody></table></details>'
            f'</figure>')


# Projet de loi de finances pour 2023 : les douze dépenses fiscales les plus coûteuses (données du graphique Word du dossier)
NICHES_2023 = [
    ('Crédit d’impôt pour l’emploi d’un salarié à domicile', 7.95),
    ('Crédit d’impôt recherche (CIR)', 7.06),
    ('TVA à 10 % sur les travaux de rénovation', 4.54),
    ('Abattement de 10 % sur les pensions', 4.42),
    ('TVA à 10 % dans la restauration', 4.18),
    ('Entreprises de transport maritime', 3.81),
    ('TVA à taux réduit dans les DOM-TOM', 3.15),
    ('Exonération des sommes versées au titre de l’épargne salariale', 2.06),
    ('Taux de 5,5 % sur les travaux d’amélioration énergétique', 2.00),
    ('Exonération des heures supplémentaires', 1.86),
    ('Exonération des prestations familiales', 1.82),
    ('Réduction d’impôt au titre des dons', 1.74),
]

GRAPHES = [
    (r'niches fiscales les plus coûteuses pour 2023',
     lambda: barres('Les douze dépenses fiscales les plus coûteuses en 2023', 'coût, en milliards d’euros', NICHES_2023,
                    source='Graphique établi à partir des données du projet de loi de finances pour 2023 (évaluation des voies et moyens, tome II).')),
]


def appliquer(doc):
    ref = re.sub(r'<[^>]+>', '', doc.get('ref', ''))
    for motif, rendu in GRAPHES:
        if re.search(motif, ref):
            doc['html'] = rendu()
            doc['ouvert'] = True
            doc['resume'] = ''
            return True
    return False

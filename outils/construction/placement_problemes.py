"""Placement des problèmes (générateurs) dans le fil du texte (étape 4 quater, demande de l'auteur du 16 décembre 2026,
23 h 23, mise en œuvre le 17 décembre 2026).

Chaque problème quitte le bas de page et se place juste après la partie qui traite les notions qu'il fait travailler ;
s'il en couvre plusieurs, après la dernière d'entre elles, niveau approfondi compris. Quand cette partie se trouve sur une
autre page que celle où le générateur était rattaché (par un exercice du LaTeX ou par generateurs.PAR_PAGE), le problème
change de page.

PLACEMENT : générateur -> liste de (page, fragment du titre de la partie). L'ordre du dictionnaire est l'ordre
d'affichage quand plusieurs problèmes suivent la même partie. Un générateur sans placement, ou dont le fragment ne
correspond à aucune partie, reste en bas de page (signalé à la construction)."""
import html
import re

PLACEMENT = {
    'quant1': [('1.4.3.2', 'Contributions à la croissance et lecture')],
    'gest6': [('2.1.3.2', 'secteur privé')],
    # gestion et évaluation des stocks (PEPS, DEPS, CUMP, écritures d'inventaire) : après la valorisation des stocks de la page
    # des travaux d'inventaire, remontée en 2.3.1.3 (17 décembre 2026, 21 h 31), plutôt qu'après le modèle EOQ
    'gest5': [('2.3.1.2', 'Valoriser les stocks')],
    'fin2': [('2.3.2.2', 'Les soldes intermédiaires de gestion')],
    'fin1': [('2.3.2.2', "capacité d'autofinancement")],
    'fin3': [('2.3.2.3', 'vers le bilan fonctionnel')],
    'fin6': [('2.3.2.3', "L'analyse des flux de trésorerie")],
    'fin8': [('2.3.2.3', "L'analyse des flux de trésorerie")],
    'fin4': [('2.3.2.3', 'Les ratios financiers')],
    'fin5': [('2.3.2.3', 'Les ratios financiers')],
    'gest1': [('2.3.2.4', 'Seuil de rentabilité et point mort')],
    'gest2': [('2.3.2.4', 'Seuil de rentabilité et point mort')],
    'gest3': [('2.3.2.4', 'Une typologie des charges')],   # coût marginal : remonté (22 décembre 2026, 20 h 10)
    'gest4': [('2.3.2.4', 'imputation rationnelle')],
    'gest8': [('2.3.2.4', 'imputation rationnelle')],
    'cpt1': [('2.3.1.2', 'régularisations de charges')],
    'mic1': [('3.1.1.3', "L'espérance d'utilité")],
    'mic2': [('3.1.1.3', 'Choisir dans le temps')],
    'mic3': [('3.1.2.3', 'équation de Slutsky')],      # variation compensatrice : compensation de Hicks (3.1.2.3)
    'mic4': [('3.1.2.3', 'équation de Slutsky')],
    'mic23': [('3.1.2.3', 'équation de Slutsky')],     # décomposition de Hicks d'une hausse du salaire
    'mic5': [('3.1.2.3', 'Élasticités : mesurer')],
    'mic22': [('3.1.3.2', 'Coûts de court et de long terme')],   # demandes conditionnelles, coût de court terme
    'mic6': [('3.1.3.2', "De l'offre individuelle à l'offre de marché")],
    'mic7': [('3.2.1.1', 'Statique comparative')],
    'mic8': [('3.2.1.3', 'Prix plafonds')],            # prix plafond et rationnement aléatoire
    'mic9': [('3.2.2.2', 'second théorème du bien-être')],
    'mic10': [('3.3.1.1', 'le choix des instruments')],
    'mic11': [('3.3.2.2', "voitures d'occasion")],
    'mic12': [('3.3.2.2', 'le modèle de Spence')],
    'mic24': [('3.3.3.2', 'votant médian')],           # Samuelson, souscription, puis vote à la majorité
    'mic25': [('3.3.3.3', 'règle de Ramsey')],
    'mic13': [('3.3.3.3', "L'impôt optimal sur le revenu")],
    'mic14': [('3.4.1.1', 'Stratégies mixtes')],
    'mic15': [('3.4.1.2', 'Équilibre parfait en sous-jeux')],
    'mic16': [('3.4.1.3', 'Cartels et collusion tacite')],
    'mic17': [('3.4.2.1', 'Pouvoir de marché et coût social')],
    'mic18': [('3.4.2.1', 'La discrimination par les prix')],
    'mic19': [('3.4.2.2', 'Le modèle de Stackelberg')],
    'mic20': [('3.4.2.3', 'différenciation spatiale')],
    'mic26': [('3.4.2.3', 'différenciation spatiale')],   # entrée libre et nombre optimal d'entreprises
    'mic21': [('3.4.3.2', 'Le contrôle des concentrations')],
    'cycl11': [('4.1.1.3', 'Multiplicateur versus diviseur')],
    'mcaf1': [('4.1.3.1', 'valeur actuelle nette')],
    'mcaf6': [('4.1.3.1', 'Modigliani-Miller')],
    'mcaf7': [('4.1.3.2', 'Picard')],
    'mcaf4': [('4.1.3.3', 'annuités constantes')],
    'fin9': [('4.1.3.3', 'annuités constantes')],
    'mcaf2': [('4.1.3.3', 'Différé de remboursement')],
    'mcaf8': [('4.1.3.4', 'planification financière à court terme')],
    'gest7': [('4.1.3.4', 'planification financière à court terme')],
    'fin7': [('4.1.3.4', 'planification financière à court terme')],
    'mcaf3': [('4.2.2.1', 'duration et sensibilité'), ('4.2.2.2', "juste valeur d'une action")],
    'mcaf5': [('4.2.2.3', 'théorie de portefeuille')],
    'der1': [('4.3.1.1', 'options barrières')],
    'der2': [('4.3.1.2', 'Cox-Ross-Rubinstein')],
    'der3': [('4.3.1.2', 'Le modèle de Black et Scholes')],
    'der8': [('4.3.1.3', 'grecques')],
    'der4': [('4.3.1.3', "Combinaisons d'options")],
    'der7': [('4.3.2.2', 'swaps sur matières premières')],
    'der6': [('4.3.2.3', 'swaptions')],
    'der5': [('4.3.2.3', 'démocratisation du levier')],   # forwards, appels de marge, puis CFD
    'cycl3': [('5.1.1.1', 'trois approches du PIB')],
    'cycl4': [('5.1.1.1', 'trois approches du PIB')],
    'cycl5': [('5.1.1.1', 'Taux de croissance annuel moyen')],
    'cycl6': [('5.1.2.1', 'indice de Gini et courbe de Lorenz')],
    'cycl2': [('5.2.1.3', 'état stationnaire')],
    'cycl7': [('5.3.2.2', 'Retour sur la politique monétaire')],
    'cycl1': [('5.3.2.2', 'policy mix')],
    'cycl9': [('5.3.2.3', 'analyse des chocs')],
    'cycl8': [('5.3.3.2', 'conjoncturel et chômage structurel')],
    'cycl10': [('5.3.3.2', 'conjoncturel et chômage structurel')],
    'cro1': [('5.4.1.2', "préservation de l'environnement")],
    'cro2': [('5.4.2.1', 'effets économiques ambivalents')],
    'cro3': [('5.4.2.2', 'retraite en tension')],
    'cro6': [('5.4.3.3', "L'arithmétique de la dette")],
    'cro4': [('5.4.4.1', 'comme investissement en capital humain')],
    'cro5': [('5.4.4.2', 'Politiques publiques du logement')],
    'com5': [('6.1.1.1', "Mesurer l'ouverture")],
    'com6': [('6.1.1.2', 'chaînes de valeur mondiales')],
    'com7': [('6.1.1.3', 'choc tarifaire américain')],
    'com1': [('6.1.2.2', 'Salaires, productivité')],
    'com2': [('6.1.2.3', 'Stolper-Samuelson')],
    'com8': [('6.1.3.1', 'Le commerce intra-branche')],
    'com9': [('6.1.3.2', "gains à l'échange revisités")],
    'com10': [('6.1.3.3', "L'équation de gravité")],
    'com3': [('6.2.1.1', 'protection effective')],
    'com11': [('6.2.1.2', 'La politique commerciale stratégique')],
    'com12': [('6.2.1.3', 'coût des guerres commerciales')],
    'com13': [('6.2.2.2', 'dilemme du prisonnier')],
    'com14': [('6.2.2.3', "vaste réseau d'accords")],
    'com4': [('6.2.3.1', 'Création et détournement')],
    'com15': [('6.2.3.3', 'marché unique inachevé')],
    'int7': [('6.3.1.1', 'approche intertemporelle')],
    'int1': [('6.3.1.1', 'position extérieure et sa soutenabilité')],
    'int2': [('6.3.1.2', 'parité des taux')],
    'int8': [('6.3.1.2', 'surréaction')],
    'int3': [('6.3.1.3', 'courbe en J')],
    'int9': [('6.3.3.1', 'dilemmes de politique')],
    'int4': [('6.3.3.2', 'Mundell-Fleming en changes flexibles')],
    'int10': [('6.3.3.3', 'théorie des zones monétaires optimales')],
    'int11': [('6.3.2.3', 'privilège exorbitant')],
    'int5': [('6.4.1.1', 'première génération')],
    'int12': [('6.4.1.2', 'Arrêts brutaux')],
    'int13': [('6.4.2.1', 'Harris et Todaro')],
    'int14': [('6.4.2.3', 'révolution des expérimentations')],
    'int6': [('6.4.3.1', 'Évaluer la soutenabilité')],
}
import gen_licence
PLACEMENT.update(gen_licence.PLACEMENT)   # problèmes de niveau licence (23 décembre 2026)


def norm(t):
    t = html.unescape(re.sub(r'<[^>]+>', '', t or ''))
    t = re.sub(r'\\[a-zA-Z]+\s*', '', t).replace('{', '').replace('}', '')
    t = t.replace('’', "'").replace('\u00a0', ' ').replace('\u202f', ' ')
    return re.sub(r'\s+', ' ', t).strip().lower()


def appliquer(pages, titres_gen):
    """Déplace les problèmes vers leur page cible et note après quelle partie chacun se place
    (p['problemes_apres'] : générateur -> fragment de titre). Renvoie la liste des avertissements."""
    par_id = {p['id']: p for p in pages}
    avert = []
    rang = {c: i for i, c in enumerate(PLACEMENT)}
    for code, cibles in PLACEMENT.items():
        if code not in titres_gen:
            continue
        ids = {pid for pid, _ in cibles}
        for p in pages:
            if p['id'] not in ids and any(c == code for c, _ in p.get('problemes', [])):
                p['problemes'] = [(c, t) for c, t in p['problemes'] if c != code]
        for pid, frag in cibles:
            p = par_id.get(pid)
            if p is None:
                avert.append(f'{code} : page {pid} introuvable')
                continue
            if not any(c == code for c, _ in p.get('problemes', [])):
                p.setdefault('problemes', []).append((code, titres_gen[code]))
            p.setdefault('problemes_apres', {})[code] = frag
    for p in pages:
        if p.get('problemes'):
            p['problemes'].sort(key=lambda ct: rang.get(ct[0], 10 ** 6))
            for c, _ in p['problemes']:
                if c not in p.get('problemes_apres', {}):
                    avert.append(f'{c} ({p["id"]}) : sans placement, laissé en bas de page')
    return avert


def partie_de(p, code):
    """Indice (dans p['parties_h']) de la partie après laquelle placer le problème, ou None."""
    frag = p.get('problemes_apres', {}).get(code)
    if not frag:
        return None
    f = norm(frag)
    for k, (t, _) in enumerate(p.get('parties_h', [])):
        if f in norm(t):
            return k
    return None

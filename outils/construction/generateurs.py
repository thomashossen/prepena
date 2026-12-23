"""Copie des générateurs d'ecogest dans generateurs/, avec :
- l'adresse partageable (?n=…, ?seed=…, ?q=…, ?embed=1 ; numéro recopié dans l'adresse, hauteur transmise à la page) ;
- l'habillage aux couleurs du site (assets/css/generateur-theme.css) ;
- « N° » au lieu de « seed » dans l'interface."""
import os, re, shutil

ICI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
# sources des générateurs : copie d'ecogest relue et corrigée pour le site (16 décembre 2026)
ECOGEST = os.environ.get('PREPENA_ECOGEST', os.path.join(ICI, 'generateurs_src'))
ECONO = os.environ.get('PREPENA_ECO', '/home/claude/src/econometrie/econometrie-main')

# générateur -> (titre court, pages du cours où il est proposé)
GENERATEURS = {
    'cycl11': ('Agrégats monétaires et création monétaire', ['agreg-mon-exo']),
    'mcaf1': ('Choix d’investissement', ['inv-exo']),
    'mcaf6': ('Coût du capital et effet de levier', ['cmpc-exo']),
    'mcaf7': ('Valorisation par les flux de trésorerie actualisés', ['dcf-exo']),
    'mcaf2': ('Prêts bancaires : amortissement, annuités, différé', ['amor-const-exo', 'ann-cons-exo', 'diff-exo', 'liss-exo', 'pret-carte-exo']),
    'mcaf4': ('Capacité d’emprunt et arbitrage immobilier', ['cap-empr-exo']),
    'mcaf8': ('Coût de la dette à court terme', ['fin-forme-exo']),
    'mcaf3': ('Évaluation des actifs financiers', ['obl-fix-exo', 'gor-sha-exo', 'capm-exo']),
    'mcaf5': ('Frontière efficiente et droite de marché des capitaux', ['fro-eff-exo']),
    'der1': ('Options barrières', ['opt-barr-exo']),
    'der2': ('Options : le modèle binomial', ['opt-bin-exo', 'call-deux-exo', 'call-trois-exo']),
    'der3': ('Options : le modèle de Black et Scholes', ['bs-exo']),
    'der4': ('Stratégies de couverture optionnelle', ['butter-exo', 'condor-exo']),
    'der8': ('Couverture en delta et résultat par les grecques', ['delta-hedging-exo']),
    'der5': ('Contrats à terme : futures, forwards et CFD', ['forw-exo', 'margin-exo', 'cfd-exo']),
    'der6': ('Les swaptions', ['swaption-exo']),
    'der7': ('Les swaps', ['irs-exo', 'swap-dev-exo', 'cds-exo', 'com-swap-exo']),
    'cycl3': ('PIB nominal et PIB réel', ['pib-re-nom']),
    'cycl4': ('Contributions à la croissance', ['contr-exo']),
    'cycl5': ('Différentiels de taux de croissance', ['taux-crois-exo']),
    'cycl6': ('Courbe de Lorenz et indice de Gini', ['gini-exo']),
    'cycl2': ('Le modèle de Solow', ['solow-exo']),
    'cycl7': ('Crédibilité de la politique monétaire', ['cred-exo']),
    'cycl1': ('Le modèle IS/LM', ['islm-exo']),
    'cycl9': ('Le modèle AS/AD', ['asad-exo']),
    'cycl8': ('Arbitrage entre inflation et chômage', ['infl-exo']),
    'cycl10': ('Le rôle des anticipations', ['antici-exo']),
    'fin1': ('Soldes intermédiaires de gestion et capacité d’autofinancement', []),
    'fin2': ('Retraitements et valeur ajoutée', []),
    'fin3': ('Le bilan fonctionnel', []),
    'fin4': ('Équilibre financier et ratios', []),
    'fin5': ('Ratios et liquidité', []),
    'fin6': ('Le tableau de financement', []),
    'fin7': ('Le plan de financement', []),
    'fin8': ('Le tableau des flux de trésorerie', []),
    'fin9': ('Emprunt ou crédit-bail', []),
    'gest1': ('Le résultat différentiel', []),
    'gest2': ('Le seuil de rentabilité', []),
    'gest3': ('Le coût marginal', []),
    'gest4': ('L’imputation rationnelle des charges fixes', []),
    'gest5': ('La gestion des stocks', []),
    'gest6': ('Le choix de la structure juridique', []),
    'gest7': ('Le budget de trésorerie', []),
    'gest8': ('Les centres d’analyse', []),
    # générateurs écrits pour le site (gen_socle.py, gen_js/), chapitre 6
    'int1': ('Balance des paiements et position extérieure', []),
    'int2': ('Parités de pouvoir d’achat et de taux d’intérêt', []),
    'int3': ('Dévaluation, condition de Marshall-Lerner et courbe en J', []),
    'int4': ('Le modèle de Mundell-Fleming', []),
    'int5': ('Crise de change de première génération', []),
    'int6': ('Soutenabilité de la dette extérieure', []),
    'com1': ('Le modèle ricardien', []),
    'com2': ('Le modèle d’Heckscher-Ohlin-Samuelson', []),
    'com3': ('Droit de douane et protection effective', []),
    'com4': ('Union douanière : création et détournement de commerce', []),
    'com5': ('Mesurer l’ouverture', []),
    'com6': ('Commerce en valeur brute et en valeur ajoutée', []),
    'com7': ('Taux de droit moyen et substitution', []),
    'com8': ('L’indice de Grubel et Lloyd', []),
    'com9': ('La formule des gains à l’échange', []),
    'com10': ('L’équation de gravité', []),
    'com11': ('Politique commerciale stratégique', []),
    'com12': ('Le coût d’un emploi protégé', []),
    'com13': ('Une guerre tarifaire', []),
    'com14': ('Règles d’origine', []),
    'com15': ('Mesurer une barrière non tarifaire', []),
    'mic1': ('Équivalent certain, prime de risque et assurance', []),
    'mic2': ('Actualisation quasi-hyperbolique et renversement des préférences', []),
    'mic3': ('Le programme du consommateur', []),
    'mic4': ('Effet de substitution et effet de revenu', []),
    'mic5': ('Élasticité-prix et recette', []),
    'mic6': ('Seuils de fermeture et de rentabilité', []),
    'mic7': ('Équilibre, chocs et cobweb sur un marché linéaire', []),
    'mic8': ('Incidence fiscale, perte sèche et prix plafond', []),
    'mic9': ('Équilibre d’une économie d’échange', []),
    'mic10': ('Norme, taxe ou permis', []),
    'mic11': ('Le marché des citrons', []),
    'mic12': ('Le signal d’éducation', []),
    'mic13': ('Le taux marginal supérieur optimal', []),
    'mic14': ('Jeux sous forme normale', []),
    'mic15': ('Jeu simultané et jeu séquentiel', []),
    'mic16': ('Collusion dans un oligopole répété', []),
    'mic17': ('Monopole, perte sèche et impôt', []),
    'mic18': ('Discrimination du troisième degré', []),
    'mic19': ('Cournot, Stackelberg et cartel', []),
    'mic20': ('Hotelling et Salop', []),
    'mic21': ('Fusion horizontale et concentration', []),
    'mic22': ('Technologie, demandes de facteurs et coût', []),
    'mic23': ('Arbitrage travail-loisir', []),
    'mic24': ('Bien collectif : optimum, souscription et vote', []),
    'mic25': ('Impôt sur un bien ou impôt forfaitaire', []),
    'mic26': ('Oligopole, coûts fixes et subvention', []),
    'cro1': ('Décomposition de Kaya et budget carbone', []),
    'cro2': ('Immigration, salaires et surplus', []),
    'cro3': ('Équilibre d’un régime par répartition', []),
    'cro4': ('Rendement de l’éducation', []),
    'cro5': ('Acheter ou louer : le coût d’usage', []),
    'cro6': ('Dynamique de la dette publique', []),
    'quant1': ('Taux, indices et contributions', []),
    'cpt1': ('Travaux d’inventaire', []),
    'int7': ('Lisser la consommation', []),
    'int8': ('La surréaction du change', []),
    'int9': ('Multiplicateur et balance commerciale', []),
    'int10': ('Un choc asymétrique', []),
    'int11': ('Le privilège exorbitant', []),
    'int12': ('Un arrêt brutal', []),
    'int13': ('Le paradoxe de Todaro', []),
    'int14': ('Évaluer par tirage au sort', []),
}
import gen_licence
GENERATEURS.update(gen_licence.LISTE)
# exercices statiques du LaTeX remplacés par le problème correspondant (chapitre 4 : finance ; chapitre 5 : croissance et cycles), pour éviter les doublons
REMPLACES = {lab for code, (t, labs) in GENERATEURS.items() for lab in labs
             if code.startswith(('mcaf', 'der', 'cycl'))}
# problèmes placés sur une autre page que celle de leurs exercices d'origine (générateur -> titre de page)
PAGE_IMPOSEE = {
    'der2': "Détermination du prix d'une option européenne",   # le modèle binomial y est exposé (demande de l'auteur, 16 décembre 2026)
    'der5': "L'engagement directionnel ferme: \\emph{futures} et \\emph{forwards}",   # une seule fois, là où sont traités futures et forwards (il figurait aussi en 4.3.2.3)
}
# placement par page pour les générateurs sans exercice du LaTeX correspondant (titre de page -> générateurs)
PAR_PAGE = {
    "Décision d'achats et coûts de stockage": ['gest5'],
    "Risque, incertitude et temps": ['mic1', 'mic2'],
    "Le programme du consommateur": ['mic3', 'mic23'],
    "Demande, effets revenu et substitution, élasticités": ['mic4', 'mic5'],
    "Technologie de production et rendements": ['mic22'],
    "Coûts et offre de la firme concurrentielle": ['mic6'],
    "Offre, demande et équilibre": ['mic7'],
    "Surplus, efficacité et incidence fiscale": ['mic8'],
    "De Walras à Arrow et Debreu": ['mic9'],
    "Les externalités: de Pigou à Coase": ['mic10'],
    "Biens publics et biens communs": ['mic24'],
    "Sélection adverse, signal et filtrage": ['mic11', 'mic12'],
    "Fiscalité optimale et incidence": ['mic13', 'mic25'],
    "Jeux statiques et équilibre de Nash": ['mic14'],
    "Jeux séquentiels et crédibilité": ['mic15'],
    "Jeux répétés, collusion et information incomplète": ['mic16'],
    "Le monopole et la discrimination par les prix": ['mic17', 'mic18'],
    "Cournot, Stackelberg et Bertrand": ['mic19', 'mic26'],
    "Concurrence monopolistique et différenciation": ['mic20'],
    "Ententes, abus et concentrations": ['mic21'],
    "La transition énergétique: vers une croissance verte?": ['cro1'],
    "Les enjeux économiques liés à l'immigration": ['cro2'],
    "La soutenabilité des systèmes de retraite": ['cro3'],
    "Éducation et capital humain": ['cro4'],
    "Le logement, un enjeu économique et social": ['cro5'],
    "La dette publique peut-elle financer la croissance de demain?": ['cro6'],
    "Les outils quantitatifs: taux, indices et contributions": ['quant1'],
    "Les travaux d'inventaire": ['cpt1'],
    "L'analyse du compte de résultat et les SIG": ['fin1', 'fin2'],
    "L'analyse du bilan": ['fin3', 'fin4', 'fin5'],
    "Quelques mots sur la comptabilité de gestion": ['gest1', 'gest2', 'gest3', 'gest4', 'gest8'],
    "La fonction comptable et financière dans l'entreprise": ['fin6', 'fin7', 'fin8', 'gest7'],
    "Le statut des entreprises": ['gest6'],
    "Les crédits indivis": ['fin9'],
    "Détermination du prix d'une option européenne": ['der3'],
    "Stratégies de couverture optionnelle": ['der4'],
    "L'engagement directionnel ferme: \\emph{futures} et \\emph{forwards}": ['der5'],
    "L'échange de flux continus: les \\emph{swaps}": ['der7'],
    "La balance des paiements et la position extérieure": ['int1', 'int7'],
    "La détermination du taux de change": ['int2', 'int8'],
    "Taux de change et compétitivité": ['int3'],
    "Changes flexibles et triangle d'incompatibilité": ['int4'],
    "Les crises de change": ['int5'],
    "Dette extérieure et soutenabilité": ['int6'],
    "Le modèle ricardien: autarcie, échange et gains": ['com1'],
    "Le modèle d'Heckscher, Ohlin et Samuelson": ['com2'],
    "Les instruments de la protection et leurs effets": ['com3'],
    "Création et détournement de commerce": ['com4'],
    "Deux mondialisations": ['com5'],
    "Firmes multinationales, investissements directs et chaînes de valeur": ['com6'],
    "Fragmentation géoéconomique: vers une démondialisation?": ['com7'],
    "Rendements croissants et commerce intra-branche": ['com8'],
    "Firmes hétérogènes et marges du commerce": ['com9'],
    "Le modèle de gravité et la géographie économique": ['com10'],
    "Les arguments en faveur de la protection": ['com11'],
    "Ouverture et croissance: le bilan empirique": ['com12'],
    "Économie politique de la politique commerciale": ['com13'],
    "La politique commerciale de l'Union européenne": ['com14'],
    "Le marché unique européen": ['com15'],
    "Le modèle IS-LM-BP et les changes fixes": ['int9'],
    "Les zones monétaires optimales et la zone euro": ['int10'],
    "Le dollar et les monnaies internationales": ['int11'],
    "Crises de dette, arrêts brutaux et contagion": ['int12'],
    "Croissance et développement: les approches fondatrices": ['int13'],
    "Institutions, géographie et évaluation des politiques": ['int14'],
}


def bloc_v3():
    src = open(os.path.join(ECONO, 'generateurs', 'econ1.html'), encoding='utf-8').read()
    a = src.index('/* ==========================================================================\n   Adresse partageable')
    b = src.index('</script>', a)
    js = src[a:b]
    js = js.replace("var seed = P.get('seed');",
                    "var seed = P.get('n') || P.get('seed');\n    if (!seed) { seed = '1'; DEFAUT = true; }  /* ouverture sur l'énoncé n° 1 */")
    js = js.replace("var EMBED = P.get('embed') === '1';", "var EMBED = P.get('embed') === '1';\n  var DEFAUT = false;")
    # hauteur transmise à la page : celle du contenu, et non scrollHeight (qui ne descend jamais sous la hauteur courante
    # du cadre) ; le cadre du cours prend ainsi exactement la place du problème (demande de l'auteur, 17 décembre 2026)
    js = js.replace("  function postHeight() {", "  function hauteurContenu() {\n    var m = document.querySelector('main') || document.body;\n    var cs = getComputedStyle(document.body);\n    return Math.ceil(m.getBoundingClientRect().bottom + (window.scrollY || 0) + (parseFloat(cs.paddingBottom) || 0) + (parseFloat(cs.marginBottom) || 0));\n  }\n  function postHeight() {")
    js = js.replace("var h = Math.ceil(document.documentElement.scrollHeight);", "var h = hauteurContenu();")
    js = js.replace("    var s = currentSeed();\n    if (!s) return;", "    var s = currentSeed();\n    if (!s) return;\n    if (DEFAUT && s === '1') return;")
    js = js.replace("      btn.click();\n      if (P.get('sol')", "      btn.click();\n      btn.addEventListener('click', function () { DEFAUT = false; });\n      if (P.get('sol')")
    js = js.replace("if (u.searchParams.get('seed') === s) return;\n    u.searchParams.set('seed', s);",
                    "if (u.searchParams.get('n') === s) return;\n    u.searchParams.delete('seed');\n    u.searchParams.set('n', s);")
    return js


CSS_EMBED = """
html.kit-embed header .header-top, html.kit-embed header h1, html.kit-embed header .subtitle { display: none !important; }
html.kit-embed header { padding-top: 1rem !important; }
html.kit-embed body { min-height: 0 !important; }
.kit-focus { outline: 2px solid #8A1E2C; outline-offset: 6px; }
/* intégré dans une page du cours : un seul fond (celui de l'encadré), pas de panneau coloré pour les réglages */
html.kit-embed, html.kit-embed body, html.kit-embed header, html.kit-embed main, html.kit-embed .card { background: #FFFDF8 !important; }
html.kit-embed body .ctrls, html.kit-embed header .ctrls { background: transparent !important; border: 0 !important; border-bottom: 1px solid #D9D2C3 !important; border-radius: 0 !important; box-shadow: none !important; padding: 0 0 1rem !important; }
html.kit-embed header { border-bottom: 0 !important; box-shadow: none !important; }
html.kit-embed header .header-inner { padding-bottom: 0 !important; }
/* même corps de texte que les exercices du cours */
html.kit-embed .context-block, html.kit-embed .context-block p, html.kit-embed .q-text, html.kit-embed .q-content,
html.kit-embed .enum-list > li, html.kit-embed .card-body > p, html.kit-embed .sol-card p, html.kit-embed .sol-card li,
html.kit-embed .calc-box p, html.kit-embed .calc-box li { font-size: 18px !important; line-height: 31px !important; }
html.kit-embed .context-block { background: transparent !important; border-left: 3px solid #8A1E2C !important; padding: .2rem 0 .2rem 1.1rem !important; }
"""

BARRE_CSS = r"""
/* --- Prép'ENA : problème intégré dans une page du cours, présentation sobre (17 décembre 2026) --- */
[data-k="k-work"] { display: none !important; }
html.kit-embed header, html.kit-embed #welcome, html.kit-embed #ex-area > .top-bar { display: none !important; }
html.kit-embed main { padding: 0 !important; }
html.kit-embed, html.kit-embed body, html.kit-embed main { background: #FFFDF8 !important; }
html.kit-embed .card-header { display: none !important; }
html.kit-embed .card-body > :first-child { margin-top: 0 !important; }
.kit-barre { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin: 0 0 14px; padding: 0 0 10px; border-bottom: 1px solid #D9D2C3;
  font-family: 'Public Sans', system-ui, sans-serif; font-size: 13.5px; line-height: 1.3; color: #5E584F; }
.kit-barre .kit-g { display: inline-flex; align-items: center; gap: 7px; margin: 0; font-weight: 500; }
.kit-barre #seed-input { width: 78px !important; min-width: 0 !important; height: 30px !important; padding: 0 8px !important; border: 1px solid #CFC6B4 !important;
  border-radius: 0 !important; background: #FFFDF8 !important; font: 500 14px 'Public Sans', system-ui, sans-serif !important; color: #1D1B18 !important; box-shadow: none !important; margin: 0 !important; }
.kit-barre #seed-input::-webkit-inner-spin-button, .kit-barre #seed-input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.kit-barre #seed-input { -moz-appearance: textfield; appearance: textfield; }
.kit-barre select { height: 30px !important; padding: 0 6px !important; border: 1px solid #CFC6B4 !important; border-radius: 0 !important; background-color: #FFFDF8 !important;
  font: 14px 'Public Sans', system-ui, sans-serif !important; color: #1D1B18 !important; width: auto !important; max-width: 230px; margin: 0 !important; }
.kit-barre button { background: none !important; border: 0 !important; padding: 2px 0 !important; margin: 0 !important; height: auto !important; box-shadow: none !important;
  color: #8A1E2C !important; font: 600 13.5px 'Public Sans', system-ui, sans-serif !important; cursor: pointer; }
.kit-barre button:hover, .kit-barre button:focus-visible { color: #5E1320 !important; }
.kit-barre button.kit-tirer { font-size: 20px !important; line-height: 1 !important; padding: 0 2px !important; margin-left: -6px !important; }
.kit-barre .kit-esp { flex: 1 1 auto; }
.kit-barre button.kit-ok { color: #5E584F !important; font-weight: 500 !important; }
html.kit-embed .sol-toggle-wrap { display: block !important; margin: 22px 0 0 !important; padding: 8px 0 0 !important; border: 0 !important; border-top: 1px solid #D9D2C3 !important; text-align: left !important; }
html.kit-embed .sol-toggle-wrap .btn-toggle { background: none !important; border: 0 !important; border-radius: 0 !important; padding: 0 !important; margin: 0 !important; top: 0 !important;
  box-shadow: none !important; color: #8A1E2C !important; font: 600 15px 'Public Sans', system-ui, sans-serif !important; cursor: pointer; }
html.kit-embed #sol-card { border: 0 !important; margin-top: 6px !important; }
/* pastilles numérotées centrées sur la hauteur d'x de la première ligne, et non sur la boîte de ligne (≈ 3 px plus haut) */
#ex-area :is(ul.event-list, ol.q-list, ol.kit-list, ol.enum-list, ul.enum-list) > li::before,
#sol-content :is(ul.event-list, ol.q-list, ol.kit-list, ol.enum-list, ul.enum-list) > li::before { transform: translateY(3px); }
#ex-area :is(ol.enum-sublist, ol.sub-list) > li::before, #sol-content :is(ol.enum-sublist, ol.sub-list) > li::before { transform: translateY(7px); }
#sol-content .kt .rn, #sol-content .kt .rv { margin-top: 3px; }
html.kit-embed .sol-toggle-wrap .btn-toggle::before { display: none !important; content: none !important; }
html.kit-embed .sol-toggle-wrap .btn-toggle:hover { text-decoration: none !important; color: #5E1320 !important; }
html.kit-embed #events-list, html.kit-embed .event-list, html.kit-embed ol.q-list { margin-top: 14px !important; }
html.kit-embed #pdf-modal { top: 48px !important; transform: translateX(-50%) !important; }
"""

# Problème intégré dans une page du cours : la barre (numéro, autre énoncé, niveau, copier le lien, PDF, Word) est sur la
# ligne de l'étiquette « Problème », dans la page (site.js) ; le cadre n'affiche que l'énoncé et le corrigé et obéit aux
# messages de la page. Bouton du corrigé au format des exercices du cours (demandes de l'auteur, 17 décembre 2026).
BARRE_JS = r"""
(function () {
  var P = new URLSearchParams(location.search);
  if (P.get('embed') !== '1') return;
  var inp = document.getElementById('seed-input'), disp = document.getElementById('seed-disp');
  var niv = document.getElementById('opt-niveau');
  var vNiv = P.get('niv');
  if (niv && vNiv && Array.prototype.some.call(niv.options, function (o) { return o.value === vNiv; })) niv.value = vNiv;
  function seed() { var s = (disp && disp.textContent || '').trim(); return /^\d+$/.test(s) ? s : (inp && inp.value || '').trim(); }
  /* autres réglages du générateur (type d'option, nombre de pas, cas étudié…) : listes reprises dans la barre de la page,
     à côté du numéro (demandes de l'auteur, 18 décembre 2026, 1 h 04 à 1 h 09) */
  var hdr = document.querySelector('header');
  var opts = hdr ? Array.prototype.filter.call(hdr.querySelectorAll('select'), function (s) { return s.id && s.id !== 'opt-niveau'; }) : [];
  opts.forEach(function (s) { var v = P.get('o_' + s.id); if (v !== null && Array.prototype.some.call(s.options, function (o) { return o.value === v; })) s.value = v; });
  function libelle(s) {
    var g = s.closest('.ctrl-g'), l = g && g.querySelector('.ctrl-lbl'), t = l ? l.textContent : '';
    if (!t) { var lab = document.querySelector('label[for="' + s.id + '"]') || s.closest('label'); t = lab ? lab.textContent : (s.getAttribute('aria-label') || ''); }
    return t.replace(/\s*:\s*$/, '').replace(/\s+/g, ' ').trim();
  }
  /* paramètres numériques (structure juridique, par exemple) : le bloc « Modifier les paramètres » reste dans le cadre, en tête */
  function parametresNumeriques() {
    if (!hdr || !hdr.querySelector('input[type="number"]:not(#seed-input)')) return;
    var det = hdr.querySelector('details.kit-params'), main = document.querySelector('main');
    if (det && main && det.parentNode !== main) main.insertBefore(det, main.firstChild);
  }
  function envoyer(m) { if (window.parent !== window) { try { window.parent.postMessage(m, '*'); } catch (e) { } } }
  function annoncer() {
    var m = { kitPret: 1, kitSeed: seed() };
    if (niv) { m.kitNiveaux = Array.prototype.map.call(niv.options, function (o) { return [o.value, o.textContent.trim()]; }); m.kitNivVal = niv.value; }
    if (opts.length) m.kitOpts = opts.map(function (s) { return { id: s.id, lab: libelle(s), opts: Array.prototype.map.call(s.options, function (o) { return [o.value, o.textContent.replace(/\s+/g, ' ').trim()]; }), val: s.value }; });
    envoyer(m);
  }
  window.addEventListener('message', function (ev) {
    var d = ev.data || {};
    if (d.kitAutre && typeof generateExercise === 'function') generateExercise(true);
    if (d.kitNiv !== undefined && niv) {
      niv.value = d.kitNiv;
      if (inp) inp.value = seed();
      if (typeof generateExercise === 'function') generateExercise(false);
    }
    if (d.kitOpt && d.kitOpt.length === 2) {
      var so = document.getElementById(d.kitOpt[0]);
      if (so && opts.indexOf(so) >= 0) {
        so.value = d.kitOpt[1];
        try { so.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) { }
        if (inp) inp.value = seed();
        if (typeof generateExercise === 'function') generateExercise(false);
      }
    }
    if (d.kitPdf && typeof openPdfModal === 'function') openPdfModal();
    if (d.kitWord && typeof exportWord === 'function') exportWord();
  });
  if (document.readyState === 'complete') setTimeout(function () { parametresNumeriques(); annoncer(); }, 200);
  else window.addEventListener('load', function () { setTimeout(function () { parametresNumeriques(); annoncer(); }, 200); });
  var tg = document.getElementById('toggle-btn'), sc = document.getElementById('sol-card');
  function etiquette() { if (!tg) return; var t = (sc && sc.classList.contains('visible') ? '\u25BE ' : '\u25B8 ') + 'Corrigé'; if (tg.textContent !== t) tg.textContent = t; }
  if (tg && window.MutationObserver) {
    new MutationObserver(etiquette).observe(tg, { childList: true, characterData: true, subtree: true });
    if (sc) new MutationObserver(etiquette).observe(sc, { attributes: true, attributeFilter: ['class'] });
    etiquette();
  }
})();
"""



def theme_css():
    src = open(os.path.join(ECONO, 'assets/css/generateur-theme.css'), encoding='utf-8').read()
    rep = [('@import url(site-fonts.css);', '@import url(polices.css);'),
           ('%232448c7', '%238A1E2C'), ('#2448c7', '#8A1E2C'), ('#16318f', '#5E1320'), ('#eef2fd', '#EFE6DA'),
           ('#16181d', '#1D1B18'), ('#5f6573', '#5E584F'), ('#8a8f9b', '#8A8377'), ('#e7e9ee', '#D9D2C3'), ('#eceef2', '#D9D2C3'),
           ('#d6d9e0', '#CFC6B4'), ('#f6f7f9', '#F1EBDF'), ('#b3261e', '#A3271B'), ("'Source Serif 4'", "'Literata'"), ("'Inter'", "'Public Sans'"),
           ('background: #fff !important', 'background: #F8F5EE !important'), ('--cream: #ffffff', '--cream: #F8F5EE'),
           ('border-radius: 8px', 'border-radius: 0'), ('border-radius: 14px', 'border-radius: 0'), ('border-radius: 10px', 'border-radius: 0')]
    for a, b in rep:
        src = src.replace(a, b)
    src = src + CORRIGE_CSS
    # en-têtes de tableaux en capitales : la casse des formules ne doit pas changer (T_i ≠ T_I)
    src = src + '\nmjx-container, mjx-container * { text-transform: none !important; letter-spacing: normal !important; }\n'
    # pleine page : même allègement qu'en page de cours (règles « kit-embed » dupliquées en « kit-plein »)
    regles = re.findall(r'([^{}]*html\.kit-embed[^{}]*)\{([^{}]*)\}', src)
    plein = ''.join(sel.replace('html.kit-embed', 'html.kit-plein') + '{' + corps + '}\n' for sel, corps in regles
                    if 'header .header-top' not in sel and 'header h1' not in sel)
    plein += ':root:root.kit-plein body main { max-width: 960px !important; margin: 0 auto !important; padding: 0 24px 4rem !important; box-sizing: content-box; }\n'
    # l'énoncé et la première question ne se touchent plus (23 décembre 2026)
    plein += ':root:root.kit-plein body main :is(p, .context-block, .card-body > div) + :is(.event-list, .kit-list, .question-list, .enum-list, .q-list) { margin-top: 22px !important; }\n'
    css = sobre(src + '\n/* --- pleine page --- */\n' + plein) + SOBRE_CSS
    # tableaux : pas d'alternance de couleur d'une ligne à l'autre, comme dans le cours (demande de l'auteur, 22 décembre 2026, 10 h 35)
    css = re.sub(r'[^{}\n]*tr:nth-child\(even\) td[^{}]*\{[^{}]*\}\n?', '', css)
    return css + '\ntable tbody tr:nth-child(even):not([style*="background"]) { background: transparent !important; }\n'



def sobre(css):
    """Problèmes sobres (demande de l'auteur, 17 décembre 2026, 11 h 20-11 h 25) : les variables de couleur des
    générateurs passent à l'encre, et les titres d'énoncé ne sont plus en bordeaux."""
    css = css.replace("--navy: #8A1E2C; --navy-mid: #8A1E2C;", "--navy: #1D1B18; --navy-mid: #1D1B18;")
    css = css.replace("--gold: #8A1E2C; --gold-light: #5E1320; --green: #8A1E2C; --red: #A3271B;",
                      "--gold: #1D1B18; --gold-light: #5E584F; --green: #1D1B18; --red: #1D1B18;")
    css = css.replace("line-height: 1.35 !important; color: #8A1E2C !important; text-align: left !important; }",
                      "line-height: 1.35 !important; color: #1D1B18 !important; text-align: left !important; }")
    return css


SOBRE_CSS = """
/* ==========================================================================
   Problèmes sobres (demande de l'auteur, 17 décembre 2026, 11 h 20-11 h 25) : énoncés et corrigés en noir,
   tableaux, titres d'étape, formules, gras et encadrés compris ; le bordeaux est réservé aux numéros de
   questions (1, 2, 3 pleins ; a, b, c creux). Formules sans cadre. Filets d'accent en gris.
   ========================================================================== */
:root:root:root body td, :root:root:root body th, :root:root:root body td *, :root:root:root body th *,
:root:root:root body .formula, :root:root:root body strong, :root:root:root body b,
:root:root:root body .box-title, :root:root:root body .v-title, :root:root:root body .v-main,
:root:root:root body .sol-sub, :root:root:root body .q-lbl, :root:root:root body .aide-t, :root:root:root body .dossier-title,
:root:root:root body .sn, :root:root:root body .opt-lbl, :root:root:root body .tag, :root:root:root body .card-header .tag,
:root:root:root body .ltab-s, :root:root:root body .ltab summary, :root:root:root body .step-heading, :root:root:root body .sol-sec h3,
:root:root:root body main h2, :root:root:root body main h3, :root:root:root body main h4, :root:root:root body .card-header h2,
:root:root:root body main p, :root:root:root body main li, :root:root:root body main span { color: #1D1B18 !important; }
/* « ▸ Corrigé » en rouge du site, comme le « Corrigé » des exercices du cours (demande de l'auteur, 17 décembre 2026, 21 h 21) */
:root:root:root body .btn-toggle, :root:root:root body .btn-toggle.shown { color: #8A1E2C !important; }
:root:root:root body .btn-toggle:hover { color: #5E1320 !important; }
/* chiffres des tableaux en Public Sans, comme le reste du tableau : les montants (.amt, .num, .pct) passaient en police à chasse fixe
   ou en serif hors de main (demande de l'auteur, 17 décembre 2026, 21 h 52, problème « La gestion des stocks ») */
:root:root:root body table td, :root:root:root body table th, :root:root:root body table :is(td, th):is(.amt, .num, .pct, .det, .lib, .txt-left)
{ font-family: 'Public Sans', sans-serif !important; font-variant-numeric: lining-nums tabular-nums; }
/* espaces des textes de formule (\\text{stock moyen}) dans les tableaux : la remise à zéro des marges des glyphes leur ôtait toute
   largeur, d'où « stockmoyen » (demande de l'auteur, 17 décembre 2026, 22 h 01) */
:root:root:root body main table mjx-container :is(mjx-mtext, mjx-mi, mjx-mo, mjx-mn) > mjx-c.mjx-c20::before, :root:root:root body main table mjx-container :is(mjx-mtext, mjx-mi, mjx-mo, mjx-mn) > mjx-c.mjx-cA0::before
{ padding: 0 .26em 0 0 !important; }
/* consigne de l'énoncé (« Travail à faire ») en romain, et non en italique (demande de l'auteur, 17 décembre 2026, 22 h 03,
   problèmes « Le résultat différentiel » et « Le seuil de rentabilité ») */
:root:root:root body #question-text, :root:root:root body #question-text p { font-style: normal !important; }
/* interligne constant malgré les exposants (1er, XXIe, no) : l'exposant ne doit pas agrandir sa ligne
   (demande de l'auteur, 17 décembre 2026, 23 h 50) */
/* légendes en petit sans empattement sous les tableaux et graphiques : de l'air avant le texte qui suit, et blocs titrés
   (« Dossier 1 », « Dossier 2 »…) mieux séparés (demandes de l'auteur, 18 décembre 2026, 0 h 53 et 0 h 55) */
:root:root:root body p[style*="color:var(--text-muted)"][style*="font-style:italic"], :root:root:root body .table-caption { margin-bottom: 1.3rem !important; }
:root:root:root body .calc-box:not(.kn):not(.kl):not(:first-child) { margin-top: 2.2rem !important; }
:root:root:root body sup { font-size: .72em !important; line-height: 0 !important; vertical-align: baseline !important; position: relative !important; top: -.48em !important; }
/* « Pour aller plus loin » en rouge du site, comme « ▸ Corrigé » (demande de l'auteur, 17 décembre 2026, 21 h 48) */
:root:root:root body main .persp-box .sol-sub, :root:root:root body .persp-box > .sol-sub { color: #8A1E2C !important; }
:root:root:root body .tag, :root:root:root body .sol-card .card-header .tag { background: transparent !important; }
:root:root:root body .verdict-box, :root:root:root body .persp-box, :root:root:root body .info-block, :root:root:root body .calc-box,
:root:root:root body .aide, :root:root:root body .method-box, :root:root:root body .context-block { border-left-color: #5E584F !important; }
:root:root:root body .ltab-t td.x { box-shadow: inset 0 0 0 2px #1D1B18 !important; }
:root:root:root body .btn-toggle::before, :root:root:root body .btn-toggle::after { filter: grayscale(1) brightness(.35); }
:root:root:root body .formula { background: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; padding: .2rem 0 !important; margin: .7rem 0 !important; }
/* numéros de questions pleins (1, 2, 3) */
:root:root .kit-list > li::before, :root:root .st > ol > li::before, :root:root .questions > ol > li::before,
:root:root #events-list:not(.kit-simple):not(.kit-nobullet):not(.sub-ol):not(.sub-list):not(.alpha-list) > li::before,
:root:root .event-list:not(.kit-simple):not(.kit-nobullet):not(.sub-ol):not(.sub-list):not(.alpha-list) > li::before,
:root:root .question-list > li::before, :root:root .enum-list > li::before, :root:root .q-list > li::before,
:root:root p.kit-num::before { background: #8A1E2C !important; color: #fff !important; }
/* numéros de sous-questions creux (a, b, c) */
:root:root .enum-sublist > li::before, :root:root .kit-sublist > li::before, :root:root .sub-list > li::before, :root:root .sub-ol > li::before,
:root:root .alpha-list > li::before, :root:root .enum-subsublist > li::before, :root:root .st ol.sub-ol > li::before, :root:root .questions ol ol > li::before,
:root:root .st ol ol > li::before, :root:root .kit-list ol > li::before, :root:root .q-list ol > li::before, :root:root .question-list ol > li::before,
:root:root p.kit-sub::before, :root:root p.kit-subnum::before { color: #8A1E2C !important; border-color: #8A1E2C !important; background: transparent !important; }
/* sous-questions a, b, c des corrigés : lettres entourées en bordeaux, comme dans l'énoncé (demande de l'auteur, 18 décembre 2026, 1 h 33) */
:root:root:root body .sq { color: #8A1E2C !important; border-color: #8A1E2C !important; }
/* listes dont une ligne contient une formule haute (fraction) : la lettre entourée suit la ligne de base de la première ligne
   au lieu de rester collée en haut de l'élément (demande de l'auteur, 18 décembre 2026, 1 h 26) */
:root:root:root body li.kit-mk-ligne::before { position: relative !important; left: auto !important; top: -1px !important; transform: none !important;
  display: inline-flex !important; vertical-align: middle !important;
  margin: 0 var(--kit-mk-gap, 11px) 0 calc(-1 * var(--kit-mk-pad, 33px)) !important; }
/* numéros des corrigés : mêmes pastilles que l'énoncé */
:root:root body .kt .rn { background: #8A1E2C !important; color: #fff !important; }
:root:root body .kt .rl, :root:root:root body .kt .rl { color: #8A1E2C !important; border-color: #8A1E2C !important; }
"""


# Corrigés : aucun fond coloré ; numérotation entourée identique à celle de l'énoncé (1 plein, a creux),
# texte aligné sur le centre des pastilles.
CORRIGE_CSS = """
/* --- Prép'ENA : corrigés --- */
html .calc-box, html .method-box, html .aide, html.kit-embed .calc-box, html.kit-embed .method-box, html.kit-embed .aide { background: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
html .calc-box, html.kit-embed .calc-box, html .sol-card .calc-box { padding: 0 !important; margin: 0 0 1.6rem !important; }
html .method-box, html.kit-embed .method-box { border-left: 3px solid #8A1E2C !important; padding: 2px 0 2px 1.1rem !important; margin: 0 0 1.8rem !important; }
.calc-box > .sol-sub:first-child, .method-box > .sol-sub:first-child, .calc-box > :first-child, .method-box > :first-child { margin-top: 0 !important; }
.method-box .sol-sub { display: block; margin: 0 0 .4rem !important; }
html .sol-card .calc-box.kn, html .calc-box.kn { padding-left: 2.6rem !important; }
html .sol-card .calc-box.kl, html .calc-box.kl { padding-left: 4.7rem !important; }
.sol-sub.kt { display: flex !important; align-items: flex-start; margin: 0 0 .5rem !important; text-align: left; }
.calc-box.kn > .sol-sub.kt { margin-left: -2.6rem !important; }
.calc-box.kl > .sol-sub.kt { margin-left: -4.7rem !important; }
.kt .rn, .kt .rv { flex: none; width: 28px; height: 28px; margin-right: calc(2.6rem - 28px); }
.kt .rn { border-radius: 50%; background: var(--navy); color: var(--cream); display: flex; align-items: center; justify-content: center;
  font-family: 'JetBrains Mono', monospace; font-size: .72rem; font-weight: 500; }
.kt .rl { flex: none; width: 22px; height: 22px; margin: 3px calc(2.1rem - 22px) 0 0; border-radius: 50%; border: 1px solid var(--gold); color: var(--navy);
  display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: .65rem; font-weight: 400; box-sizing: border-box; }
.kt .tt { padding-top: 4px; line-height: 1.35; }
html .sol-card th, html .sol-card thead td, html .sol-card tr.total-row td, html .sol-card .total-row, html .sol-card td.amt, html .sol-card td { background: transparent !important; }
/* --- Prép'ENA : même typographie que le cours, d'un générateur à l'autre --- */
/* corps de texte (énoncé et corrigé) : Literata 18 px, interligne 31 px, justifié */
main .context-block, main .context-block p, main .q-text, main .q-content, main .qt, main .enum-list > li, main .card-body > p,
main .calc-box, main .calc-box p, main .calc-box li, main .method-box, main .method-box p, main .method-box li,
main .persp-box, main .persp-box p, main .persp-box li, main .verdict-box, main .verdict-box p, main .dossier-inline,
main .sol-card p, main .sol-card li, main [id="sol-content"] p, main [id="sol-content"] li, main .sol-q, main .card-body li, main .event-list > li
{ font-family: 'Literata', Georgia, serif !important; font-size: 18px !important; line-height: 31px !important; font-weight: 400; text-align: justify; hyphens: auto; -webkit-hyphens: auto; }
main .calc-box :is(strong, b, em, i, span.pos, span.neg), main .method-box :is(strong, b, em, i), main .persp-box :is(strong, b, em, i),
main .verdict-box :is(strong, b, em, i), main .sol-card li :is(strong, b, em, i), main .sol-card p :is(strong, b, em, i)
{ font-size: inherit !important; font-family: inherit !important; line-height: inherit !important; }
main .calc-box span.formula { font-size: 17px !important; line-height: 1.6 !important; }
/* titres d'étape du corrigé : comme les titres d'encadrés du cours */
:root:root body main .sol-sub, :root:root body main .sol-sub .tt, :root:root body main .box-title, :root:root body main .sol-q, :root:root body main .persp-box .sol-sub:not(.persp-titre)
{ font-family: 'Public Sans', sans-serif !important; font-size: 17px !important; font-weight: 600 !important; line-height: 1.35 !important; color: #8A1E2C !important; text-align: left !important; }
main .box-title { display: block; margin: 0 0 .5rem !important; }
/* intertitres de l'énoncé (« Paramètres… », « Travail à faire ») et titre de la carte : même style que les titres d'étape */
:root:root body main p[style*="font-weight:600"][style*="color:var(--navy)"], :root:root body main p[style*="font-weight: 600"][style*="color: var(--navy)"], main .card-body > p[style*="font-weight:600"], main .card-body > p[style*="font-weight: 600"], main .card-body h3, main .card-body h4, :root:root body main .card-header h2
{ font-family: 'Public Sans', sans-serif !important; font-size: 17px !important; font-weight: 600 !important; line-height: 1.35 !important; color: #8A1E2C !important; text-align: left !important; }
main .card-body > p[style*="font-weight:600"], main .card-body > p[style*="font-weight: 600"] { margin: 1.4rem 0 .6rem !important; }
/* légendes et notes sous les tableaux et graphiques */
:root:root body main :is(.table-caption, .chart-cap, .fig-caption, .table-note), :root:root body main .dtable caption,
:root:root body main :is(p[style*="font-size:.8"], p[style*="font-size: .8"], p[style*="font-size:0.8"], p[style*="font-size: 0.8"])
{ font-family: 'Public Sans', sans-serif !important; font-size: 14px !important; line-height: 1.5 !important; font-style: normal !important; color: #5E584F !important; }
:root:root body main :is(.table-caption, .chart-cap, .fig-caption) { text-align: center !important; }
/* encadré de conclusion : étiquette et phrase-clef comme les encadrés du site */
main .verdict-box .v-title { font-family: 'Public Sans', sans-serif !important; font-size: 12px !important; font-weight: 700 !important; letter-spacing: .08em; text-transform: uppercase; color: #8A1E2C !important; line-height: 1.4 !important; }
main .verdict-box .v-main { display: block; font-family: 'Public Sans', sans-serif !important; font-size: 18px !important; font-weight: 600 !important; line-height: 1.4 !important; color: #8A1E2C !important; margin: .3rem 0 .4rem; }
/* tableaux : même présentation que ceux du cours (.tableau de site.css) : corps 13,5 px, interligne 1,4, marges de cellule 5 px et 9 px,
   largeur du contenu, tableau centré, filets fins, en-têtes centrés (demande de l'auteur, 22 décembre 2026, 11 h 59) */
:root:root:root body main table { width: auto !important; min-width: 0 !important; max-width: none; margin-left: auto !important; margin-right: auto !important; border-collapse: collapse !important; background: #FFFDF8; border: 0 !important; box-shadow: none !important; border-radius: 0 !important; }
:root:root:root body main table :is(th, td)
{ font-family: 'Public Sans', sans-serif !important; font-size: 13.5px !important; line-height: 1.4 !important; padding: 5px 9px !important; border: 1px solid #D9D2C3 !important; letter-spacing: normal !important; text-transform: none !important; height: auto !important; }
:root:root:root body main table :is(th, td)[style*="padding-left"] { padding-left: 22px !important; }
:root:root:root body main table thead th { text-align: center !important; vertical-align: bottom !important; font-weight: 600 !important; }
:root:root:root body main table :is(th, td) :is(p, div) { margin-top: 0; margin-bottom: 0; }
:root:root:root body main table td { font-variant-numeric: tabular-nums; }
:root:root:root body main .data-table tbody td:first-child:not([style*="font-weight"]) { font-weight: 400 !important; }
:root:root:root body main table caption { caption-side: bottom; font-family: 'Public Sans', sans-serif !important; font-size: 14px !important; letter-spacing: normal !important; text-transform: none !important; color: #5E584F !important; text-align: center !important; padding: 10px 0 0 !important; }
:root:root:root body main table tr:not(.total-row):not(.total) > td.txt-left:not([style*="font-weight"]) { font-weight: 400 !important; }
main table td strong, main table th strong { font-family: inherit !important; }
/* formules MathJax dans les tableaux : chiffres, opérateurs et texte dans la police du tableau (tableau homogène) */
main table mjx-container :is(mjx-mn:not(mjx-sqrt mjx-mn), mjx-mtext, mjx-mo:not(.mjx-sop):not(.mjx-lop):not(mjx-surd > *)) > mjx-c,
main table mjx-container mjx-mi > mjx-c { font-family: 'Public Sans', sans-serif !important; }
main table mjx-container :is(mjx-mn:not(mjx-sqrt mjx-mn), mjx-mtext, mjx-mo:not(.mjx-sop):not(.mjx-lop):not(mjx-surd > *), mjx-mi) > mjx-c:not(mjx-msubsup > mjx-script *)::before
{ font-family: 'Public Sans', sans-serif !important; display: inline !important; width: auto !important; padding: 0 !important; }
/* indice et exposant superposés (a_1^A) : la hauteur des signes, donnée par la marge de MathJax, sépare les deux ; elle est gardée */
main table mjx-container mjx-msubsup > mjx-script mjx-c::before { font-family: 'Public Sans', sans-serif !important; }
main table mjx-container mjx-mi > mjx-c { font-style: italic; }
main table mjx-container[jax="CHTML"] { font-size: 100% !important; }
/* graphiques des corrigés : axes et légendes en Public Sans, comme les figures du cours */
:root:root body main svg text, :root:root body main svg tspan, :root:root body main svg text * { font-family: 'Public Sans', sans-serif !important; }
/* --- Prép'ENA : barre de réglages allégée (paramètres repliés, numéro redondant masqué) --- */
html header .ctrls, html.kit-embed body header .ctrls { background: transparent !important; border: 0 !important; border-bottom: 1px solid #D9D2C3 !important; border-radius: 0 !important; box-shadow: none !important; padding: 0 0 12px !important; gap: 8px 14px !important; }
html .seed-badge { display: none !important; }
/* figures : sans cadre ni fond propres, posées sur la page comme les figures du cours */
:root:root body main svg { background: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
:root:root body main :is(.chart-container, .chart-wrap, .tree-container, .fig-wrap) { background: transparent !important; border: 0 !important; box-shadow: none !important; }
:root:root body main #enonce-actions { color: #1D1B18 !important; }
:root:root.kit-embed, :root:root.kit-embed body, :root:root.kit-plein, :root:root.kit-plein body { background: #FFFDF8 !important; }
.kit-params { flex-basis: 100%; margin: 2px 0 0; }
.kit-params > summary { list-style: none; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; font-family: 'Public Sans', sans-serif; font-size: 13.5px; font-weight: 600; color: #8A1E2C; }
.kit-params > summary::-webkit-details-marker { display: none; }
.kit-params > summary::before { content: ''; width: 6px; height: 6px; border-right: 1.5px solid currentColor; border-bottom: 1.5px solid currentColor; transform: rotate(-45deg); transition: transform .15s; margin-right: 2px; }
.kit-params[open] > summary::before { transform: rotate(45deg); }
.kit-params-corps { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: flex-end; padding: 12px 0 2px; }
.kit-params-corps .ctrl-sep { flex-basis: 100%; height: 0 !important; background: none !important; border-top: 1px solid #EDE7DB; margin: 2px 0 !important; }
.kit-params-corps .ctrl-note { flex-basis: 100%; font-family: 'Public Sans', sans-serif !important; font-size: 12.5px !important; color: #5E584F !important; margin: 0 !important; }
/* filet rouge des encadrés de méthode : il commence et finit au niveau du texte (demande de l'auteur, 16 décembre 2026, 21 h 35) */
html main .method-box, html main [id="sol-content"] .method-box { padding-top: 0 !important; padding-bottom: 0 !important; margin-top: 26px !important; margin-bottom: calc(1.8rem + 8px) !important; }
html main .method-box > :first-child, html main [id="sol-content"] .method-box > :first-child { margin-top: 0 !important; }
html main .method-box > :last-child, html main [id="sol-content"] .method-box > :last-child { margin-bottom: 0 !important; }
@supports (text-box-trim: trim-both) {
  html main [id="sol-content"] .method-box > p:first-child, html main .method-box > p:first-child { text-box-trim: trim-start; text-box-edge: cap alphabetic; }
  html main [id="sol-content"] .method-box > p:last-child, html main .method-box > p:last-child { text-box-trim: trim-end; text-box-edge: cap alphabetic; }
  html main [id="sol-content"] .method-box > p:only-child, html main .method-box > p:only-child { text-box-trim: trim-both; text-box-edge: cap alphabetic; }
}
@supports not (text-box-trim: trim-both) {
  html main [id="sol-content"] .method-box > p:first-child, html main .method-box > p:first-child { margin-top: -6.5px !important; }
  html main [id="sol-content"] .method-box > p:last-child, html main .method-box > p:last-child { margin-bottom: -6.5px !important; }
}
"""

# Sur téléphone, le corps du texte du site passe à 17 px / 29 px (site.css, max-width 900 px) : les générateurs,
# affichés dans un cadre, suivent la même règle d’après la largeur de la page qui les contient (demande de l’auteur,
# 17 décembre 2026, 17 h 32). Le cadre empêche aussi l’agrandissement automatique du texte par Safari sur iOS.
ETROIT_JS = r"""(function(){var h=document.documentElement;function maj(){var w;try{w=(window.top===window.self)?window.innerWidth:window.parent.innerWidth;}catch(e){w=window.innerWidth<=640?0:2000;}h.classList.toggle('kit-etroit',w<=900);}maj();window.addEventListener('resize',maj);try{if(window.parent!==window)window.parent.addEventListener('resize',maj);}catch(e){}})();"""


def etroit_css():
    """Règles 17 px / 29 px pour les sélecteurs que les feuilles des générateurs mettent à 18 px / 31 px."""
    regles = []
    for feuille in (CSS_EMBED, BARRE_CSS, SOBRE_CSS, CORRIGE_CSS):
        sans_comm = re.sub(r'/\*.*?\*/', '', feuille, flags=re.S)
        for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', sans_comm):
            corps = m.group(2)
            if re.search(r'font-size:\s*18px\s*!important', corps) and re.search(r'line-height:\s*31px', corps):
                sel = ' '.join(m.group(1).split())
                regles.append('html.kit-etroit :is(' + sel + ')')
    return ('html{-webkit-text-size-adjust:100%;text-size-adjust:100%}\n'
            + (',\n'.join(regles) + '{font-size:17px !important;line-height:29px !important}' if regles else ''))


CORRIGE_JS = r"""
(function () {
  if (!/[?&]embed=1/.test(location.search)) document.documentElement.classList.add('kit-plein');
  /* titres du corrigé « 2. a) Titre » : pastilles comme dans l'énoncé */
  function numeroter(racine) {
    var dernier = null;
    racine.querySelectorAll('.sol-sub:not([data-kt])').forEach(function (h) {
      h.setAttribute('data-kt', '1');
      var boite = h.parentElement;
      if (!boite || !boite.classList.contains('calc-box') || boite.firstElementChild !== h) return;
      var m = /^\s*(\d+)\s*[.)]\s*(?:([a-z])\s*\)\s*)?([\s\S]*)$/.exec(h.textContent);
      if (!m) return;
      var n = m[1], l = m[2], t = m[3].trim();
      var avant = boite.previousElementSibling, prec = avant && avant.querySelector(':scope > .sol-sub.kt');
      var meme = prec && prec.getAttribute('data-n') === n;
      var html = '';
      if (l) html += meme ? '<span class="rv"></span>' : '<span class="rn">' + n + '</span>';
      else html += '<span class="rn">' + n + '</span>';
      if (l) html += '<span class="rl">' + l + '</span>';
      var tete = document.createElement('span');
      tete.className = 'sol-sub kt'; tete.setAttribute('data-kt', '1'); tete.setAttribute('data-n', n);
      tete.innerHTML = html + '<span class="tt"></span>';
      /* on conserve le contenu (MathJax éventuel) en retirant le préfixe numéroté du premier nœud texte */
      var tt = tete.querySelector('.tt');
      while (h.firstChild) tt.appendChild(h.firstChild);
      var w = document.createTreeWalker(tt, NodeFilter.SHOW_TEXT), nd = w.nextNode();
      while (nd && !nd.nodeValue.trim()) nd = w.nextNode();
      if (nd) nd.nodeValue = nd.nodeValue.replace(/^\s*\d+\s*[.)]\s*(?:[a-z]\s*\)\s*)?/, '');
      h.replaceWith(tete);
      boite.classList.add(l ? 'kl' : 'kn');
    });
  }
  /* apostrophes droites → apostrophes typographiques (texte affiché seulement) */
  function apostrophes(racine) {
    var w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var p = n.parentNode;
      if (!p || (n.nodeValue.indexOf("'") < 0 && n.nodeValue.indexOf('\u202f') < 0)) return NodeFilter.FILTER_REJECT;
      if (p.closest && p.closest('script, style, textarea, input, code, pre, mjx-container, .MathJax, [contenteditable]')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT; } });
    var l = [], n;
    while ((n = w.nextNode())) l.push(n);
    /* et espace fine insécable des milliers (absente de Literata) → espace insécable, comme dans le cours */
    l.forEach(function (t) { t.nodeValue = t.nodeValue.replace(/([A-Za-zÀ-ÖØ-öø-ÿŒœ])'(?=[A-Za-zÀ-ÖØ-öø-ÿŒœ0-9])/g, '$1\u2019').replace(/\u202f/g, '\u00a0'); });
  }
  /* réglages : on ne laisse dans la barre que le numéro et « Générer » ; le reste se replie sous « Modifier les paramètres » */
  function alleger() {
    var c = document.querySelector('header .ctrls');
    if (!c || c.getAttribute('data-allege')) return;
    c.setAttribute('data-allege', '1');
    var kids = Array.prototype.slice.call(c.children), gen = c.querySelector('.btn-gen');
    var iGen = kids.indexOf(gen);
    var params = kids.filter(function (k, i) { return (iGen >= 0 && i > iGen) || k.classList.contains('btn-preset'); });
    if (!params.length) return;
    var det = document.createElement('details'); det.className = 'kit-params';
    var sum = document.createElement('summary');
    sum.textContent = (document.documentElement.lang || '').indexOf('en') === 0 ? 'Change the parameters' : 'Modifier les paramètres';
    var corps = document.createElement('div'); corps.className = 'kit-params-corps';
    params.forEach(function (k) { corps.appendChild(k); });
    det.appendChild(sum); det.appendChild(corps); c.appendChild(det);
  }
  /* figures : couleurs et police de la charte du site */
  var COUL = {'#0d1b2a': '#1D1B18', '#1a2e42': '#1D1B18', '#1e1e1e': '#1D1B18', '#16181d': '#1D1B18', '#5a5a5a': '#5E584F',
    '#b94040': '#8A1E2C', '#b3261e': '#8A1E2C', '#c0392b': '#8A1E2C', '#a3271b': '#8A1E2C',
    '#1a4f8a': '#2F6690', '#1f4e79': '#2F6690', '#1f5fa6': '#2F6690', '#2a6bc9': '#2F6690', '#2448c7': '#2F6690', '#7bafd4': '#8DB0CB',
    '#2d6b4a': '#1f7a4d', '#2e7d32': '#1f7a4d', '#c9952a': '#d98e04', '#b07d1e': '#d98e04', '#d2711a': '#d98e04',
    '#8a8a8a': '#8A8377', '#9a9a9a': '#8A8377', '#9a9488': '#8A8377',
    '#e2ded5': '#E3DCCD', '#e2ddd2': '#E3DCCD', '#e2ded4': '#E3DCCD', '#e4e0d7': '#E3DCCD', '#d4cfc4': '#D9D2C3', '#eeeae0': '#EDE7DB', '#eee': '#EDE7DB', '#eeeeee': '#EDE7DB',
    '#ffffff': '#FFFDF8', '#fff': '#FFFDF8', '#fcfcfc': '#FFFDF8', 'white': '#FFFDF8'};
  var MOTS = {vert: '#1f7a4d', verte: '#1f7a4d', green: '#1f7a4d', bleu: '#2F6690', bleue: '#2F6690', blue: '#2F6690', rouge: '#8A1E2C', red: '#8A1E2C', orange: '#d98e04'};
  /* problèmes sobres : textes en encre, les rouges ne restent que dans les figures */
  var COULT = {'#8a1e2c': '#1D1B18', '#b94040': '#1D1B18', '#b3261e': '#1D1B18', '#c0392b': '#1D1B18', '#a3271b': '#1D1B18'};
  function harmoniserTexte(racine) {
    racine.querySelectorAll('[style*="color"]').forEach(function (e) {
      if (e.getAttribute('data-harmo') || (e.closest && e.closest('svg, header, button'))) return;
      e.setAttribute('data-harmo', '1');
      var st = e.getAttribute('style');
      st = st.replace(/#[0-9a-fA-F]{3,6}\b/g, function (m) { return COULT[m.toLowerCase()] || COUL[m.toLowerCase()] || m; });
      var mot = (e.textContent || '').trim().toLowerCase();
      if (MOTS[mot]) st = st.replace(/(^|;)\s*color\s*:[^;]*/i, '$1color:' + MOTS[mot]);
      e.setAttribute('style', st);
    });
  }
  function harmoniser(racine) {
    harmoniserTexte(racine);
    racine.querySelectorAll('svg').forEach(function (s) {
      if (s.getAttribute('data-harmo') || (s.closest && s.closest('button, header, .flag-btn'))) return;
      s.setAttribute('data-harmo', '1');
      s.querySelectorAll('*').forEach(function (e) {
        ['stroke', 'fill', 'stop-color'].forEach(function (a) {
          var v = e.getAttribute(a); if (!v) return;
          var k = v.trim().toLowerCase(); if (COUL[k]) e.setAttribute(a, COUL[k]);
        });
        var st = e.getAttribute('style');
        if (st && /#[0-9a-fA-F]{3,6}/.test(st)) e.setAttribute('style', st.replace(/#[0-9a-fA-F]{3,6}\b/g, function (m) { return COUL[m.toLowerCase()] || m; }));
        if (e.tagName === 'text' || e.tagName === 'tspan') e.setAttribute('font-family', 'Public Sans, sans-serif');
      });
    });
  }
  /* encadrés « Pour aller plus loin » : titre cliquable, contenu (nœuds texte compris) replié dans un conteneur */
  function perspectives(racine) {
    racine.querySelectorAll('.persp-box:not([data-persp])').forEach(function (bx) {
      var t = bx.querySelector(':scope > .sol-sub') || bx.firstElementChild;
      if (!t) return;
      bx.setAttribute('data-persp', '1');
      t.classList.add('persp-titre'); t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0'); t.setAttribute('aria-expanded', 'false');
      var corps = document.createElement('div'); corps.className = 'persp-corps';
      Array.prototype.slice.call(bx.childNodes).forEach(function (n) { if (n !== t) corps.appendChild(n); });
      bx.appendChild(corps);
      function basculer() { var o = bx.classList.toggle('ouvert'); t.setAttribute('aria-expanded', o ? 'true' : 'false'); }
      t.addEventListener('click', basculer);
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); basculer(); } });
    });
  }
  /* ponctuation collée aux formules (demande de l'auteur, 17 décembre 2026) : ni point, virgule ou deux-points
     orphelin en début de ligne après une formule, ni parenthèse ouvrante isolée en fin de ligne avant elle ; une espace
     ordinaire parasite avant le point, la virgule ou la parenthèse fermante est supprimée, celle qui précède « ; : ! ? % »
     devient insécable */
  function ponctuation(racine) {
    racine.querySelectorAll('mjx-container:not([display="true"]):not([data-ponct])').forEach(function (m) {
      m.setAttribute('data-ponct', '1');
      if (!m.parentNode || m.closest('svg')) return;
      var apres = m.nextSibling, avant = m.previousSibling, fin = '', debut = '';
      if (apres && apres.nodeType === 3) {
        var r = /^([ \u00a0\u202f]*)([.,;:!?\u2026)\]\u00bb%]+)/.exec(apres.data);
        if (r) {
          fin = (r[1].length && /^[;:!?\u00bb%]/.test(r[2]) ? '\u00a0' : '') + r[2];
          apres.data = apres.data.slice(r[0].length);
        }
      }
      if (avant && avant.nodeType === 3) {
        var s = /([(\[\u00ab][ \u00a0\u202f]*)$/.exec(avant.data);
        if (s) { debut = s[1].replace(/ /g, '\u00a0'); avant.data = avant.data.slice(0, avant.data.length - s[1].length); }
      }
      if (!fin && !debut) return;
      var sp = document.createElement('span');
      sp.className = 'kit-insec'; sp.style.whiteSpace = 'nowrap';
      m.parentNode.insertBefore(sp, m);
      if (debut) sp.appendChild(document.createTextNode(debut));
      sp.appendChild(m);
      if (fin) sp.appendChild(document.createTextNode(fin));
    });
  }
  /* tableaux : première colonne de libellés assez large pour que chaque libellé tienne sur deux lignes environ,
     quitte à faire défiler le tableau horizontalement (demande de l'auteur, 18 décembre 2026, 1 h 27) */
  function libelles(racine) {
    racine.querySelectorAll('table:not([data-lib])').forEach(function (t) {
      var rows = t.rows; if (!rows || rows.length < 2) return;
      var cells = [], max = 0;
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].cells.length < 3) continue;
        var c = rows[i].cells[0]; if (!c || c.colSpan > 1) continue;
        var tx = (c.textContent || '').replace(/\s+/g, ' ').trim();
        if (/^[\d\s.,%€$+\-\u2212\u00a0\u202f]*$/.test(tx)) continue;
        cells.push(c); if (tx.length > max) max = tx.length;
      }
      t.setAttribute('data-lib', '1');
      if (max < 28) return;
      var em = Math.min(20, Math.ceil(max / 2) * 0.52 + 1.2);
      cells.forEach(function (c) { c.style.minWidth = em + 'em'; c.style.hyphens = 'manual'; c.style.webkitHyphens = 'manual'; });
    });
  }
  if (document.readyState !== 'loading') alleger(); else document.addEventListener('DOMContentLoaded', alleger);
  /* lettres entourées alignées sur la première ligne quand la liste contient des formules hautes */
  var LISTES_SQ = '.enum-sublist, .kit-sublist, .sub-list, .sub-ol, .alpha-list, .enum-subsublist';
  function marquesLignes(racine) {
    racine.querySelectorAll(LISTES_SQ).forEach(function (ul) {
      if (ul.getAttribute('data-mk')) return;
      var lis = Array.prototype.filter.call(ul.children, function (li) { return li.tagName === 'LI'; });
      if (!lis.length) return;
      var haute = lis.some(function (li) { return li.querySelector('mjx-container:not([display="true"]) mjx-mfrac'); });
      if (!haute) return;
      ul.setAttribute('data-mk', '1');
      lis.forEach(function (li) {
        var n = li.firstChild;
        while (n && n.nodeType === 3 && !n.data.trim()) n = n.nextSibling;
        if (n && n.nodeType === 1 && /^(block|flex|grid|table|list-item)$/.test(getComputedStyle(n).display)) return;
        var cs = getComputedStyle(li), mk = getComputedStyle(li, '::before');
        var pad = parseFloat(cs.paddingLeft) || 0, w = parseFloat(mk.width) || 0;
        if (!pad || !w || mk.position !== 'absolute') return;
        li.style.setProperty('--kit-mk-pad', pad + 'px');
        li.style.setProperty('--kit-mk-gap', Math.max(4, pad - w) + 'px');
        li.classList.add('kit-mk-ligne');
      });
    });
  }
  function tout() {
    ponctuation(document);
    marquesLignes(document);
    libelles(document);
    document.querySelectorAll('#sol-content, .sol-card, .card-body').forEach(numeroter);
    perspectives(document);
    var mm = document.querySelector('main') || document.body;
    if (mm) harmoniser(mm);
    var m = document.querySelector('main') || document.body;
    if (m) apostrophes(m);
    var hd = document.querySelector('header');
    if (hd) apostrophes(hd);
  }
  new MutationObserver(function () { tout(); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') tout(); else document.addEventListener('DOMContentLoaded', tout);
})();
"""



def polices_css():
    s = open(os.path.join(SITE, 'assets/css/site.css'), encoding='utf-8').read()
    faces = [l for l in s.split('\n') if l.startswith('@font-face')]
    # alias : les générateurs d'ecogest demandent Source Serif 4 et Playfair Display (Google Fonts) ;
    # on leur sert Literata et Public Sans, déjà hébergées par le site.
    alias = [l.replace("font-family:'Literata'", "font-family:'Source Serif 4'") for l in faces if "'Literata'" in l]
    alias += [l.replace("font-family:'Public Sans'", "font-family:'Playfair Display'") for l in faces if "'Public Sans'" in l and ('600' in l or '700' in l)]
    return '\n'.join(faces + alias) + '\n'


def mathjax():
    """MathJax 3 servi localement (sous-ensemble utile du paquet npm mathjax@3)."""
    import shutil, subprocess, tarfile, tempfile
    cible = os.path.join(SITE, 'assets/vendor/mathjax')
    if os.path.exists(os.path.join(cible, 'tex-mml-chtml.js')):
        return
    tmp = tempfile.mkdtemp()
    subprocess.run(['npm', 'pack', 'mathjax@3', '--silent'], cwd=tmp, check=True)
    tgz = [f for f in os.listdir(tmp) if f.endswith('.tgz')][0]
    tarfile.open(os.path.join(tmp, tgz)).extractall(tmp)
    es5 = os.path.join(tmp, 'package/es5')
    os.makedirs(cible, exist_ok=True)
    shutil.copy(os.path.join(es5, 'tex-mml-chtml.js'), cible)
    shutil.copy(os.path.join(tmp, 'package/LICENSE'), os.path.join(cible, 'LICENCE.txt'))
    for d in ('input/tex/extensions', 'output/chtml', 'a11y', 'ui'):
        shutil.copytree(os.path.join(es5, d), os.path.join(cible, d), dirs_exist_ok=True)


# Calculs en ligne trop longs (demandes de l'auteur, 17 décembre 2026, 21 h 56 et 21 h 58) : MathJax 3 ne coupe pas une formule
# en ligne ; avant chaque composition, une formule en ligne d'au moins 40 signes qui enchaîne au moins trois opérations
# (+, −, =, \approx…) au premier niveau est découpée en formules successives, séparées par une espace sans chasse où la
# ligne peut se couper ; « {} » devant l'opérateur conserve son espacement d'opérateur binaire.
COUPE_JS = r"""
window.MathJax = window.MathJax || {};
(function () {
  var MJ = window.MathJax; MJ.startup = MJ.startup || {};
  var pret = MJ.startup.ready;
  function couperTex(t) {
    if (t.length < 40 || /\\\\|&|\\begin/.test(t)) return null;
    var m = [], prof = 0, deb = 0, i = 0, n = t.length;
    while (i < n) {
      var c = t.charAt(i);
      if (c === '\\') {
        var r = /^\\([a-zA-Z]+|[\s\S])/.exec(t.slice(i)), cmd = r ? r[1] : '';
        if (cmd === 'left') prof++;
        else if (cmd === 'right') prof--;
        else if (prof === 0 && /^(approx|leq|geq|neq|simeq)$/.test(cmd) && /\S/.test(t.slice(deb, i))) { m.push(t.slice(deb, i)); deb = i; }
        i += r ? r[0].length : 1; continue;
      }
      if (c === '{') prof++;
      else if (c === '}') prof--;
      else if (prof === 0 && (c === '+' || c === '-' || c === '\u2212' || c === '=')) {
        var av = t.slice(deb, i).replace(/\s+$/, '');
        if (av.length && !/[(\[{=+\-\u2212^_,:;]$/.test(av) && !/\\(left|times|cdot|approx|leq|geq|neq|simeq)$/.test(av)) { m.push(t.slice(deb, i)); deb = i; }
      }
      i++;
    }
    m.push(t.slice(deb));
    return m.length >= 4 ? m : null;
  }
  function couper(racine) {
    racine = racine || document.body; if (!racine || !racine.nodeType) return;
    var w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, null), l = [], x;
    while ((x = w.nextNode())) {
      if (/\$|\\\(/.test(x.nodeValue) && x.parentNode && !x.parentNode.closest('script,style,textarea,code,pre,mjx-container')) l.push(x);
    }
    l.forEach(function (x) {
      var v = x.nodeValue, nv = v.replace(/\\\(([\s\S]+?)\\\)|(?<!\$)\$([^$]+?)\$(?!\$)/g, function (tout, a, b) {
        var m = couperTex(a != null ? a : b);
        if (!m) return tout;
        return '\\(' + m[0] + '\\)' + m.slice(1).map(function (y) { return '\u200b\\({}' + y + '\\)'; }).join('');
      });
      if (nv !== v) x.nodeValue = nv;
    });
  }
  function liste(els) { return els && els.length ? Array.prototype.slice.call(els) : [document.body]; }
  MJ.startup.ready = function () {
    couper(document.body);
    if (pret) pret(); else MathJax.startup.defaultReady();
    var tp = MathJax.typesetPromise, ts = MathJax.typeset;
    if (tp) MathJax.typesetPromise = function (els) { liste(els).forEach(couper); return tp.call(MathJax, els); };
    if (ts) MathJax.typeset = function (els) { liste(els).forEach(couper); return ts.call(MathJax, els); };
  };
})();
"""

def copier():
    import gen_socle
    faits = set(gen_socle.tout())
    for code in [c for c in GENERATEURS if c in gen_socle.GENERATEURS_SITE and c not in faits]:
        del GENERATEURS[code]          # générateur annoncé mais pas encore écrit
    mathjax()
    out = os.path.join(SITE, 'generateurs')
    os.makedirs(out, exist_ok=True)
    js = bloc_v3()
    open(os.path.join(SITE, 'assets/css/generateur-theme.css'), 'w', encoding='utf-8').write(theme_css())
    open(os.path.join(SITE, 'assets/css/polices.css'), 'w', encoding='utf-8').write(polices_css())
    for code in GENERATEURS:
        s = open(os.path.join(ECOGEST, code + '.html'), encoding='utf-8').read()
        s = re.sub(r'(\\{1,2})(iint|oint|int)(?![a-zA-Z])', lambda m: f'{m.group(1)}displaystyle{m.group(1)}{m.group(2)}', s)   # intégrales en style d'affichage (22 décembre 2026)
        if 'Adresse partageable' not in s:
            s = s.replace('<!-- KIT2:JS:END -->', '<script>\n' + js + '</script>\n<!-- KIT2:JS:END -->', 1)
        s = re.sub(r'<link rel="preconnect" href="https://fonts\.(googleapis|gstatic)\.com"[^>]*>\n?', '', s)
        s = re.sub(r'<link href="https://fonts\.googleapis\.com/css2[^"]*" rel="stylesheet">\n?', '', s)
        s = s.replace('https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js', '../assets/vendor/mathjax/tex-mml-chtml.js')
        s = s.replace('</body>', '<script>' + CORRIGE_JS + '</script>\n</body>', 1)
        s = s.replace('<script id="MathJax-script"', '<script>' + COUPE_JS + '</script>\n<script id="MathJax-script"', 1)
        s = s.replace('</body>', '<script>' + BARRE_JS + '</script>\n</body>', 1)
        plein = '\n'.join(l.replace('html.kit-embed', 'html.kit-plein') for l in CSS_EMBED.strip().split('\n')
                          if l.startswith('html.kit-embed') and 'header .header-top' not in l and 'header {' not in l and 'body { min-height' not in l)
        s = s.replace('</head>', f'<style>{CSS_EMBED}\n{plein}</style>\n<link rel="stylesheet" href="../assets/css/generateur-theme.css">\n<style>{BARRE_CSS}</style>\n<style>{etroit_css()}</style>\n<script>{ETROIT_JS}</script>\n</head>', 1)
        # module typographique d'ECOGEST : Literata n'a pas d'espace fine insécable (U+202F), rendue sans largeur ;
        # on emploie l'espace insécable, comme dans le cours, et la regex des milliers traite tous les groupes (sans chevauchement)
        for a, b in [("var NBSP = '\\u00a0', NNBSP = '\\u202f';", "var NBSP = '\\u00a0', NNBSP = '\\u00a0';"),
                     ("L === 'fr' ? '$1\\u202f' : '$1,'", "L === 'fr' ? '$1\\u00a0' : '$1,'"),
                     ("s = s.replace(/(\\d)[ \\u00a0\\u202f](\\d{3})(?![\\d])/g, '$1' + NNBSP + '$2');",
                      "s = s.replace(/(?<=\\d)[ \\u00a0\\u202f](?=\\d{3}(?!\\d))/g, NNBSP);"),
                     ("s = s.replace(/(\\d)[ \\u00a0\\u202f](\\d{3})(?![\\d])/g, '$1,$2');",
                      "s = s.replace(/(?<=\\d)[ \\u00a0\\u202f](?=\\d{3}(?!\\d))/g, ',');")]:
            s = s.replace(a, b)
        for a, b in [('Seed de reproductibilité', 'N° de l’énoncé'), ('Seed active :', 'N° :'), ('Seed active', 'N°'), ('>Seed<', '>N°<'),
                     ('Seed :', 'N° :'), ('Reproducibility seed', 'Problem no.'), ('Active seed:', 'No.:')]:
            s = s.replace(a, b)
        # titre d'onglet : celui du générateur (certains fichiers d'origine portent un titre erroné, ex. mcaf4)
        s = re.sub(r'<title>[^<]*</title>', lambda m: '<title>' + GENERATEURS[code][0] + ' · Prép’ENA</title>', s, count=1)
        open(os.path.join(out, code + '.html'), 'w', encoding='utf-8').write(s)
    return GENERATEURS, PAR_PAGE


if __name__ == '__main__':
    copier()
    print(len(GENERATEURS), 'générateurs copiés')

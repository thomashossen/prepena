"""Construction du site Prép’ENA à partir du LaTeX.

    python3 construire.py            (variables : PREPENA_LATEX, dossier du cours LaTeX)
"""
import os, re, json, subprocess, html, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cours, biblio, gabarit
from latex2html import Contexte, Conv, esc, typo_fr

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE_SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
LATEX = os.environ.get('PREPENA_LATEX', '/home/claude/src/ena/ENA')
TRAVAIL = os.path.join(ICI, 'travail')
os.makedirs(TRAVAIL, exist_ok=True)

import corrections_bib
import retouches


def racine_de(url):
    return '../' * url.count('/')


def url_page(p):
    return f"chapitre-{p['id'].split('.')[0]}/{p['id'].replace('.', '-')}-{cours.slug(re.sub(r'[{}]|\\\\[a-z]+', '', p['titre']), 55)}.html"


def main():
    bib = biblio.Biblio(os.path.join(LATEX, 'ref.bib'))
    corrections_bib.appliquer(bib)
    arbres, niveaux = cours.charger(os.path.join(LATEX, '02_chapitres'))
    arbres = retouches.appliquer(arbres)
    # compléments rédigés pour le site (parties et pages ajoutées, 16 décembre 2026)
    import ajouts_cours
    arbres = ajouts_cours.appliquer(arbres)
    # inversion des pages 5.4.2.3 et 5.4.2.4 et échange de deux parties (21 décembre 2026)
    import reorg_542
    arbres = reorg_542.appliquer(arbres)
    arbres = reorg_542.deplacer_focus(arbres)
    arbres = reorg_542.retenir_en_dernier(arbres)
    # inversion des sous-sections 6.3.2 et 6.3.3 (21 décembre 2026, 23 h 33)
    import reorg_63
    arbres = reorg_63.appliquer(arbres)
    # doublons de références : une seule clef par document (18 décembre 2026)
    for obj_, k_ in retouches._champs(arbres):
        v_ = obj_.get(k_) if isinstance(obj_, dict) else obj_[k_]
        if isinstance(v_, str) and '\\cite' in v_:
            obj_[k_] = corrections_bib.fusionner_cles(v_, bib)
    # citations intégrées à la phrase (21 décembre 2026) : plus de citation posée en parenthèse ni de \citep
    import integration_cites
    j_int = []
    for obj_, k_ in retouches._champs(arbres):
        v_ = obj_.get(k_) if isinstance(obj_, dict) else obj_[k_]
        if isinstance(v_, str) and '\\cite' in v_:
            obj_[k_] = integration_cites.integrer(v_, bib, j_int, obj_.get('id', '') if isinstance(obj_, dict) else '')
    print(len([x for x in j_int if x[0] != 'ERREUR']), 'citations intégrées à la phrase ;', len([x for x in j_int if x[0] == 'ERREUR']), 'erreurs d\'intégration')
    integration_cites.garder_tournures()
    for x_ in j_int:
        if x_[0] == 'ERREUR':
            print('INTEGRATION', x_)
    import json as _json
    _json.dump(j_int, open('/tmp/integration_cites.json', 'w'), ensure_ascii=False, indent=0)
    for a_, _b in integration_cites.SPECIAUX:
        if a_ not in integration_cites.SPECIAUX_VUS:
            print('INTEGRATION spécial sans occurrence :', a_[:110])
    import redites_main
    for a_ in redites_main.manquants():
        print('INTEGRATION redite sans occurrence :', str(a_)[:110])
    _json.dump(integration_cites.ORPHELINES, open('/tmp/orphelines.json', 'w'), ensure_ascii=False, indent=0)
    # articles devant deux auteurs renommés par l'auteur (23 décembre 2026, 18 h 24 et 18 h 26)
    for obj_, k_ in retouches._champs(arbres):
        v_ = obj_.get(k_) if isinstance(obj_, dict) else obj_[k_]
        if isinstance(v_, str) and ('ONU2025' in v_ or 'UsineNouvelle2026Bilan' in v_):
            v_ = re.sub(r"\bles (\\cite\{ONU2025(?:SNA|BBNJ|Migrants)\})( ont révisées)?", lambda m: "l'" + m.group(1) + (' a révisées' if m.group(2) else ''), v_)
            obj_[k_] = v_.replace("de l'\\cite{UsineNouvelle2026Bilan}", "de \\cite{UsineNouvelle2026Bilan}")
    if os.environ.get('PREPENA_ARRET'):   # essai : s'arrête après l'intégration des citations
        raise SystemExit('arrêt demandé')
    # sept figures sur les finances publiques, la redistribution, le niveau de vie et PISA, et chiffres mis à jour (25 décembre 2026)
    import lot1_figures
    arbres = lot1_figures.appliquer(arbres)
    import lot2_figures
    arbres = lot2_figures.appliquer(arbres)
    import lot3_figures
    arbres = lot3_figures.appliquer(arbres)
    import lot4_contenu   # quatre figures, cinq titres et huit questions d'oral (26 décembre 2026, 10 h 17)
    arbres = lot4_contenu.appliquer(arbres)
    if os.environ.get('PREPENA_DUMP'):
        import pickle as _pk
        _pk.dump(arbres, open(os.environ['PREPENA_DUMP'], 'wb'))
        print('arbres enregistrés :', os.environ['PREPENA_DUMP'])
        return
    # propositions, démonstrations et corrigés d'exercices relus et recalculés ; références sans lien remplacées (22 décembre 2026)
    import corrections_demonstrations
    for a_ in corrections_demonstrations.appliquer(arbres):
        print('CORRECTION de démonstration sans occurrence :', a_[0], a_[1][:110])
    # textes juridiques : « nom du texte, accessible sur Légifrance (année) » (21 décembre 2026)
    import juridique_cours
    j_jur = []
    for obj_, k_ in retouches._champs(arbres):
        v_ = obj_.get(k_) if isinstance(obj_, dict) else obj_[k_]
        if isinstance(v_, str) and '\\cite' in v_:
            obj_[k_] = juridique_cours.reecrire(v_, bib, j_jur, obj_.get('id', '') if isinstance(obj_, dict) else '')
    print(len(j_jur), 'citations de textes juridiques réécrites')
    _json.dump(j_jur, open('/tmp/juridique_cours.json', 'w'), ensure_ascii=False, indent=0)
    # accord du verbe avec le nombre d'auteurs cités (« comme le rappellent Smith (1776) » → « rappelle »)
    import accords_cites
    n_acc = []
    for obj_, k_ in retouches._champs(arbres):
        if isinstance(obj_.get(k_) if isinstance(obj_, dict) else obj_[k_], str):
            obj_[k_] = accords_cites.accorder(obj_[k_], bib, n_acc)
    print(len(n_acc), 'accords verbe-auteurs corrigés')
    # section 1.4 : rappels mathématiques repris d'econometrie
    import import_eco
    eco = import_eco.pages(RACINE_SITE)
    se14 = arbres[0]['sections'][3]
    for su in se14['sous']:
        su['pages'] = [dict(e, titre=e['titre']) for e in eco if e['id'].startswith(su['id'] + '.')]
    # les outils quantitatifs (1.3.2.6) rejoignent les statistiques, en 1.4.3.2 (demande de l'auteur, 17 décembre 2026)
    import ajouts_audit
    su_132 = [su for se in arbres[0]['sections'] for su in se['sous'] if su['id'] == '1.3.2'][0]
    p_quant = [p for p in su_132['pages'] if p['id'] == '1.3.2.6'][0]
    su_132['pages'].remove(p_quant)
    ajouts_audit._renumeroter(p_quant, '1.3.2.6', '1.4.3.2')
    su_143 = [su for su in se14['sous'] if su['id'] == '1.4.3'][0]
    su_143['pages'].insert(1, p_quant)
    # dynamique (1.3.2.7 à la construction) : dernière page d'analyse, en 1.4.2.9 (23 décembre 2026)
    p_dyn = [p for p in su_132['pages'] if p['id'] == '1.3.2.7'][0]
    su_132['pages'].remove(p_dyn)
    ajouts_audit._renumeroter(p_dyn, '1.3.2.7', '1.4.2.9')
    [su for su in se14['sous'] if su['id'] == '1.4.2'][0]['pages'].append(p_dyn)
    # droite de régression (1.3.2.8 à la construction) : dernière page de statistiques, en 1.4.3.8 (23 décembre 2026, 18 h 05)
    p_reg = [p for p in su_132['pages'] if p['id'] == '1.3.2.8'][0]
    su_132['pages'].remove(p_reg)
    ajouts_audit._renumeroter(p_reg, '1.3.2.8', '1.4.3.8')
    su_143['pages'].append(p_reg)
    # parties ajoutées aux pages de mathématiques reprises en HTML : converties plus bas, après leur dernière partie
    import etoffage_licence3
    for su in se14['sous']:
        for p in su['pages']:
            if p['id'] in etoffage_licence3.PARTIES_ECO:
                assert p.get('eco'), p['id']
                p['ajouts_tex'] = etoffage_licence3.PARTIES_ECO[p['id']]
                fin_ = p['extras_h'].index('</ul>', p['extras_h'].index('eco-retenir'))
                p['extras_h'] = p['extras_h'][:fin_] + '<li><p>' + etoffage_licence3.RETENIR_ECO[p['id']] + '</p></li>' + p['extras_h'][fin_:]
    # pages de garde : chapôs réécrits, définitions et références déplacées dans les pages de cours (24 décembre 2026, 20 h 53)
    import gardes
    arbres = gardes.appliquer(arbres, lambda t: accords_cites.accorder(t, bib, n_acc))
    pages, chapitres = [], []
    for ch in arbres:
        ch['url'] = f"chapitre-{ch['num']}/index.html"
        chapitres.append(ch)
        for se in ch['sections']:
            for su in se['sous']:
                for p in su['pages']:
                    p['url'] = p.get('url') or url_page(p)
                    p['chap'], p['sec'], p['sub'] = ch, se, su
                    pages.append(p)
    # étiquettes
    etiq = {}
    for ch in chapitres:
        nfig = ntab = 0
        morceaux = [(ch['intro'], ch['url'])]
        for se in ch['sections']:
            morceaux.append((se['intro'], ch['url']))
            if se.get('label'):
                etiq[se['label']] = (ch['url'], 'sec-' + se['id'].replace('.', '-'), 'partie ' + se['id'])
            for su in se['sous']:
                morceaux.append((su['intro'], ch['url']))
                if su.get('label'):
                    etiq[su['label']] = (ch['url'], 'sec-' + su['id'].replace('.', '-'), su['id'])
                for p in su['pages']:
                    if p.get('label'):
                        etiq[p['label']] = (p['url'], 'contenu', p['id'])
                    if not p.get('eco'):
                        morceaux.append((p['intro'] + ''.join(t for _, t in p['parties']), p['url']))
        for tex, u in morceaux:
            for m in re.finditer(r'\\begin\{(figure|table)\*?\}(.*?)\\end\{\1\*?\}', tex, re.S):
                if m.group(1) == 'figure':
                    nfig += 1
                    num = f"{ch['num']}.{nfig}"
                    nom = 'figure'
                else:
                    ntab += 1
                    num = f"{ch['num']}.{ntab}"
                    nom = 'tableau'
                for lab in re.findall(r'\\label\{([^}]*)\}', m.group(2)):
                    etiq[lab] = (u, lab, f'{nom} {num}')
            for lab in re.findall(r'\\label\{([^}]*)\}', tex):
                etiq.setdefault(lab, (u, lab, 'ici'))
    etiq.setdefault('stats', ('chapitre-1/index.html', 'sec-1-4-3', 'partie 1.4.3'))
    # renvois internes au cours : « voir section … et la QRC associée » (22 décembre 2026)
    import renvois_internes
    j_rv, abs_rv = renvois_internes.appliquer(pages, etiq)
    print(len(j_rv), 'renvois internes au cours ;', len(abs_rv), 'formules de renvoi sans occurrence')
    for a_ in abs_rv:
        print('RENVOI sans occurrence :', a_)
    _json.dump(j_rv, open('/tmp/renvois_internes.json', 'w'), ensure_ascii=False, indent=0)
    ctx = Contexte(bib, etiq)
    ctx.niveaux = niveaux
    # suffixes a, b… des citations
    tout = ''.join(ch['intro'] + ''.join(se['intro'] + ''.join(su['intro'] + ''.join(p.get('intro', '') + ''.join(t for _, t in p.get('parties', [])) for p in su['pages'] if not p.get('eco')) for su in se['sous']) for se in ch['sections']) for ch in chapitres)
    tout += ''.join(x for ch in chapitres for se in ch['sections'] for su in se['sous'] for p in su['pages'] for _, x in p.get('ajouts_tex', []))
    import graphes_marques as _gm
    tout += ''.join(v[2] for v in _gm.MARQUES.values())
    cles = set()
    for m in re.finditer(r'\\cite[a-z]*(?:\[[^\]]*\])*\{([^}]+)\}', tout):
        cles.update(k.strip() for k in m.group(1).split(','))
    bib.preparer_suffixes(sorted(cles))
    # lettres fixées par la bibliographie générale, où les références des corrigés rejoignent celles du cours
    try:
        for k, L in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lettres_generales.json'), encoding='utf-8')).items():
            if k in cles:
                bib.suffixe[k] = L
    except (OSError, ValueError):
        pass
    # conversion
    for p in pages:
        if p.get('eco'):
            if p.get('ajouts_tex'):
                cv = Conv(ctx, p['id'], p['url'])
                p['parties_h'] = list(p['parties_h']) + [(cv.inline(t.replace("'", '’')), cv.blocs('\n' + x.strip() + '\n')) for t, x in p['ajouts_tex']]
                p['cites'], p['notes'], p['qrcs'], p['exercices'] = cv.cites, cv.notes, cv.qrcs, cv.exercices
            continue
        cv = Conv(ctx, p['id'], p['url'])
        p['titre_h'] = cv.inline(p['titre'])
        p['intro_h'] = cv.blocs(p['intro'])
        p['parties_h'] = [(cv.inline(t), cv.blocs(x)) for t, x in p['parties']]
        p['cites'], p['notes'], p['qrcs'], p['exercices'] = cv.cites, cv.notes, cv.qrcs, cv.exercices
        # règle permanente (22 décembre 2026) : l'encadré « À retenir » ferme toujours la page, rien ne le suit
        for k_, (t_, h_) in enumerate(p['parties_h']):
            i_ = h_.rfind('class="bloc retenir')
            if i_ < 0:
                continue
            reste_ = h_[h_.index('</section>', i_) + 10:] + ''.join(x_ for _, x_ in p['parties_h'][k_ + 1:])
            if re.sub(r'<[^>]*>', '', reste_).strip() or re.search(r'<(?:figure|img|svg|table|div)|GRAPHE', reste_):
                raise ValueError(f"« À retenir » suivi d'un autre contenu en {p['id']} : {reste_[:200]}")
    for ch in chapitres:
        cv = Conv(ctx, ch['num'], ch['url'])
        ch['intro_h'] = cv.blocs(ch['intro'])
        for se in ch['sections']:
            se['titre_h'] = cv.inline(se['titre'])
            se['intro_h'] = cv.blocs(se['intro'])
            for su in se['sous']:
                su['titre_h'] = cv.inline(su['titre'])
                su['intro_h'] = cv.blocs(su['intro'])
        ch['cites'], ch['notes'] = cv.cites, cv.notes
        ch['qrcs'] = cv.qrcs
    import graphes_marques
    graphes_marques.convertir_legendes(pages, lambda p: Conv(ctx, p['id'], p['url']))
    # chiffres clefs (étape 6) : convertis comme le cours, puis repris dans l'encadré de chaque chapitre
    import chiffres_clefs
    cv = Conv(ctx, 'chiffres-clefs', 'chiffres-clefs.html')
    ctx.chiffres = chiffres_clefs.convertir(cv)
    ctx.chiffres_cites = cv.cites
    # demande de l'auteur (17 décembre 2026, 12 h 38) : plus d'encadré « Chiffres à connaître » sur la page d'ouverture
    # des chapitres, les chiffres restent dans l'onglet « Chiffres clefs »
    for ch in chapitres:
        ch['chiffres_h'] = ''
    # chronologie (étape 6)
    import chronologie
    cv = Conv(ctx, 'chronologie', 'chronologie.html')
    ctx.chronologie = chronologie.convertir(cv)
    ctx.chronologie_cites = cv.cites
    # problèmes (générateurs d'ecogest)
    import generateurs
    GEN, PAR_PAGE = generateurs.copier()
    par_label = {lab: code for code, (t, labs) in GEN.items() for lab in labs}
    for p in pages:
        codes = []
        norm = lambda t: t.replace("'", '’')
        for code, titre in generateurs.PAGE_IMPOSEE.items():
            if norm(titre) == norm(p['titre']):
                codes.append(code)
        for ex in p.get('exercices', []):
            if ex['id'] in par_label and par_label[ex['id']] not in codes and par_label[ex['id']] not in generateurs.PAGE_IMPOSEE:
                codes.append(par_label[ex['id']])
        for code in next((v for k, v in PAR_PAGE.items() if norm(k) == norm(p['titre'])), []):
            if code not in codes:
                codes.append(code)
        p['problemes'] = [(c, GEN[c][0]) for c in codes]
    # chaque problème se place juste après la partie qui traite ses notions (étape 4 quater)
    import placement_problemes
    for a in placement_problemes.appliquer(pages, {c: GEN[c][0] for c in GEN}):
        print('placement des problèmes :', a)
    ctx.generateurs = GEN
    # formules
    with open(os.path.join(TRAVAIL, 'maths_in.json'), 'w') as f:
        json.dump(ctx.maths, f)
    subprocess.run(['node', os.path.join(ICI, 'katex_lot.js'), os.path.join(TRAVAIL, 'maths_in.json'), os.path.join(TRAVAIL, 'maths_out.json')], check=True)
    rendus = json.load(open(os.path.join(TRAVAIL, 'maths_out.json')))
    erreurs = [r for r in rendus if isinstance(r, dict)]
    import tasser

    def en_display(texs):
        json.dump([[t, True] for t in texs], open(os.path.join(TRAVAIL, 'promo_in.json'), 'w'))
        subprocess.run(['node', os.path.join(ICI, 'katex_lot.js'), os.path.join(TRAVAIL, 'promo_in.json'), os.path.join(TRAVAIL, 'promo_out.json')], check=True)
        return json.load(open(os.path.join(TRAVAIL, 'promo_out.json')))
    rendus, promues = tasser.appliquer(ctx.maths, rendus, en_display)
    json.dump([ctx.maths[i][0] for i in promues], open(os.path.join(TRAVAIL, 'formules_a_la_ligne.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(promues), 'formules en ligne trop hautes passées sur une ligne à part')
    print(tasser.appliquer_html(pages, en_display), 'formules des pages de maths passées sur une ligne à part')
    json.dump(erreurs, open(os.path.join(TRAVAIL, 'maths_erreurs.json'), 'w'), ensure_ascii=False, indent=1)

    def maths(h):
        def rep(m):
            r = rendus[int(m.group(1))]
            if isinstance(r, dict):
                return f'<code class="tex-brut">{esc(r["tex"])}</code>'
            return r
        # clefs de recherche des chiffres clefs et de la chronologie, mises en minuscules : la formule y est écrite en clair
        h = re.sub(r'\x00m(\d+)\x00', lambda m: re.sub(r'(?<=\d)\.(?=\d)', ',', re.sub(r'\\[a-zA-Z]+|[{}$\\~^_]', '', ctx.maths[int(m.group(1))][0])).strip(), h)
        return re.sub(r'\x00M(\d+)\x00', rep, h)
    json.dump(ctx.dessins, open(os.path.join(TRAVAIL, 'dessins.json'), 'w'), ensure_ascii=False)
    json.dump(sorted(ctx.images), open(os.path.join(TRAVAIL, 'images.json'), 'w'), ensure_ascii=False)
    json.dump(ctx.avert, open(os.path.join(TRAVAIL, 'avertissements.json'), 'w'), ensure_ascii=False, indent=1)
    # écriture (on repart de dossiers vides)
    for d in os.listdir(RACINE_SITE):
        if d.startswith('chapitre-') or d == 'auteurs':
            shutil.rmtree(os.path.join(RACINE_SITE, d))
    import ecrire
    ecrire.tout(RACINE_SITE, chapitres, pages, ctx, bib, maths)
    import finitions
    finitions.tout(RACINE_SITE)
    import lier_sections
    lier_sections.passer(RACINE_SITE)
    # liens morts relevés par outils/verifier_liens.py (23 décembre 2026) : avant completer_liens, qui rend un lien à ceux qui n'en ont plus
    import liens_morts
    liens_morts.passer(RACINE_SITE)
    # aucune référence sans lien (demande de l'auteur, 22 décembre 2026)
    import completer_liens
    completer_liens.passer(RACINE_SITE)
    # ni date de consultation, ni date de mise à jour dans la bibliographie (demande de l'auteur, 23 décembre 2026, 22 h 09)
    import mentions_biblio
    mentions_biblio.passer(RACINE_SITE)
    # numérotation (1), (a), (i) en rouge de tous les exercices du cours (demande de l'auteur, 17 décembre 2026, 21 h 25)
    import numerotation_exos
    numerotation_exos.tout(RACINE_SITE)
    # numéros de toutes les figures, figures interactives et tableaux, et index pour la recherche (17 décembre 2026, 22 h 00)
    import numeros_figures
    numeros_figures.tout(RACINE_SITE)
    # citations des questions de compréhension reliées à la bibliographie de la page (18 décembre 2026)
    import liens_qcm
    liens_qcm.tout(RACINE_SITE)
    # fiches imprimables par chapitre : synthèse, interrogation, feuille de problèmes (17 décembre 2026, 22 h 31)
    import fiches
    fiches.tout(RACINE_SITE)
    # table des figures et des tableaux, reliée au plan du site (23 décembre 2026, 22 h 47)
    import table_figures
    table_figures.ecrire(RACINE_SITE)
    # page « Recherche » dans tout le texte (25 décembre 2026, 14 h 10) ; l'index est écrit à la fin de i18n/rendre.py
    import recherche_texte
    recherche_texte.ecrire(RACINE_SITE)
    # page d'accueil : le temple et les figures à manipuler (26 décembre 2026)
    import accueil
    accueil.ecrire(RACINE_SITE)
    import progression_donnees
    progression_donnees.tout(RACINE_SITE)
    # majuscules et particules dans le texte (ministère, Assemblée nationale, police, de Gaulle), 16 décembre 2026
    import majuscules
    majuscules.tout(RACINE_SITE)
    import noms_sigles
    noms_sigles.passer(RACINE_SITE)
    print(len(pages), 'pages ;', len(ctx.maths), 'formules ;', len(erreurs), 'erreurs KaTeX ;', len(ctx.dessins), 'dessins ;', len(ctx.avert), 'avertissements')


if __name__ == '__main__':
    main()

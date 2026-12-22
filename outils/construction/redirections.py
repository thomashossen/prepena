"""Pages de redirection pour les adresses déjà publiées des pages renumérotées (22 décembre 2026).

À lancer en tout dernier, après progression_donnees.py : les étapes précédentes parcourent toutes les pages HTML des
chapitres (fiches, numérotation des figures, progression) et ne doivent pas voir ces pages d'aiguillage.

    python3 redirections.py
"""
import os, html

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.abspath(os.path.join(ICI, '..', '..'))

# ancienne adresse -> nouvelle adresse (chemins relatifs à la racine du site)
REDIRECTIONS = {
    # sujet IFP publié d'abord sous l'année 2026 (22 décembre 2026)
    'annales/ifp-officiel-2026-qrc.html': 'annales/ifp-officiel-2027.html',
    # concours blancs IFP en double, supprimés (22 décembre 2026)
    'annales/ifp-cb3-2027.html': 'annales/ifp-cb1-2026.html',
    'annales/ifp-cb4-2027.html': 'annales/ifp-cb2-2026.html',
    # titres étendus aux concours interne et externe de la FPH (22 décembre 2026)
    'chapitre-1/1-3-2-1-methodologie-de-la-note-operationnelle-insp.html': 'chapitre-1/1-3-2-1-methodologie-de-la-note-operationnelle-insp-fph-interne.html',
    'chapitre-1/1-3-2-2-methodologie-de-la-composition-sur-dossier-inet-directe.html': 'chapitre-1/1-3-2-2-methodologie-de-la-composition-sur-dossier-inet-fph-ext.html',
    # inversion de 6.3.2 et 6.3.3 (reorg_63)
    'chapitre-6/6-3-2-1-le-modele-is-lm-bp-et-les-changes-fixes.html': 'chapitre-6/6-3-3-1-le-modele-is-lm-bp-et-les-changes-fixes.html',
    'chapitre-6/6-3-2-2-changes-flexibles-et-triangle-dincompatibilite.html': 'chapitre-6/6-3-3-2-changes-flexibles-et-triangle-dincompatibilite.html',
    'chapitre-6/6-3-2-3-les-zones-monetaires-optimales-et-la-zone-euro.html': 'chapitre-6/6-3-3-3-les-zones-monetaires-optimales-et-la-zone-euro.html',
    'chapitre-6/6-3-3-1-les-regimes-de-change.html': 'chapitre-6/6-3-2-1-les-regimes-de-change.html',
    'chapitre-6/6-3-3-2-de-letalon-or-aux-changes-flottants.html': 'chapitre-6/6-3-2-2-de-letalon-or-aux-changes-flottants.html',
    'chapitre-6/6-3-3-3-le-dollar-et-les-monnaies-internationales.html': 'chapitre-6/6-3-2-3-le-dollar-et-les-monnaies-internationales.html',
    # inversion de 5.4.2.3 et 5.4.2.4 (reorg_542)
    'chapitre-5/5-4-2-3-soutenir-le-modele-de-sante.html': 'chapitre-5/5-4-2-4-soutenir-le-modele-de-sante.html',
    'chapitre-5/5-4-2-4-economie-de-la-sante.html': 'chapitre-5/5-4-2-3-economie-de-la-sante.html',
}

GABARIT = """<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Page déplacée — Prép’ENA</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="{cible}">
<meta http-equiv="refresh" content="0; url={cible}">
</head>
<body>
<p>Cette page a été renumérotée : <a href="{cible}">{titre}</a>.</p>
</body>
</html>
"""


def tout(racine=RACINE):
    faits = 0
    for ancienne, nouvelle in REDIRECTIONS.items():
        cible_abs = os.path.join(racine, nouvelle)
        source_abs = os.path.join(racine, ancienne)
        if not os.path.exists(cible_abs):
            raise SystemExit(f'redirections : page cible absente : {nouvelle}')
        if os.path.exists(source_abs):
            continue   # l'ancienne adresse est de nouveau une vraie page
        rel = os.path.relpath(cible_abs, os.path.dirname(source_abs))
        import re
        m = re.search(r'<title>(.*?)</title>', open(cible_abs, encoding='utf-8').read(), re.S)
        titre = m.group(1).replace(' — Prép’ENA', '').strip() if m else html.escape(os.path.basename(nouvelle)[:-5])
        open(source_abs, 'w', encoding='utf-8').write(GABARIT.format(cible=rel, titre=titre))
        faits += 1
    print(faits, 'pages de redirection écrites')


if __name__ == '__main__':
    tout()

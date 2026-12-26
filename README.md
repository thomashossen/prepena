# Prép'ENA — économie pour les concours de la haute fonction publique

Site statique (GitHub Pages) tiré du cours LaTeX « Cours économie ENA » : chapitres, questions à réponse courte (QRC),
problèmes aux valeurs renouvelables, glossaire, auteurs, bibliographie, progression enregistrée dans le navigateur.

## Mise en ligne (première fois)

1. Sur github.com : **New repository**, nom `prepena`, public, sans README ni licence.
2. Jeton d'accès : **Settings > Developer settings > Personal access tokens**.
   - Jeton à grain fin (*fine-grained*) : *Repository access* > *Only select repositories* > `prepena` (ou ajouter `prepena` au jeton existant d'`econometrie`), *Permissions* > *Contents* : *Read and write*.
   - Ou jeton classique avec la case `repo`.
3. Sur le Mac, dans le Terminal :

```
cd ~/Downloads/prepena-site
git init
git checkout -b main
git add -A
git commit -m "Première version du site Prép'ENA"
git remote add origin https://github.com/thomashossen/prepena.git
git push -u origin main
```

   Identifiant : `thomashossen` ; mot de passe : coller le jeton (il ne s'affiche pas). Si Git réutilise sans demander
   un ancien jeton limité à `econometrie` (erreur 403), l'effacer du trousseau puis relancer `git push` :

```
printf "protocol=https\nhost=github.com\n\n" | git credential-osxkeychain erase
```

4. Sur github.com, dans le dépôt : **Settings > Pages > Build and deployment > Source : Deploy from a branch**, branche `main`,
   dossier `/ (root)`, **Save**. Le site est en ligne une à deux minutes plus tard à l'adresse `https://thomashossen.github.io/prepena/`.

Le fichier `.nojekyll` doit rester à la racine.

## Mises à jour

Chaque mise à jour arrive sous la forme d'un zip `prepena-maj.zip` (dossier `prepena-maj` à l'intérieur). Le placer dans `Téléchargements` sans l'ouvrir (si Safari l'a décompressé tout seul, supprimer le dossier créé), puis dans le Terminal :

```
cd ~/Downloads
rm -rf prepena-maj
unzip -q prepena-maj.zip
cd ~/Downloads/prepena-site
test -d .git && find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} + && cp -R ~/Downloads/prepena-maj/. . && git add -A && git commit -m "Mise à jour du site" && git push
```

Le dossier caché `.git`, qui relie le dossier au dépôt GitHub, reste en place : on vide le dossier sauf `.git`, puis on y copie la nouvelle version. Si `.git` manque, la ligne s'arrête sans rien effacer ; reconnecter alors le dossier : `git init -q`, `git checkout -q -b main`, `git remote add origin https://github.com/thomashossen/prepena.git`, `git fetch -q origin`, `git reset -q origin/main`, puis `git push -u origin main` au premier envoi. Au moment du `git push`, coller le jeton GitHub si le mot de passe est demandé. Le site en ligne est à jour une à deux minutes plus tard.

## Organisation

```
index.html                 accueil
chapitre-N/                une page par sous-sous-section (N.s.u.p) ; chapitres 3 et 6 en préparation
glossaire.html             notions du cours (entrées \myind du LaTeX), avec infobulles dans le texte
auteurs.html, auteurs/     fiches des auteurs ; portraits à déposer dans assets/portraits/ (voir portraits.csv)
qrc.html                   sommaire des questions à réponse courte et tirage au hasard (mode entraînement)
problemes.html             problèmes (générateurs à numéro, dossier generateurs/)
bibliographie.html         bibliographie générale filtrable
progression.html           ma progression (localStorage, clef prepena-progression)
annales.html, chiffres-clefs.html, chronologie.html   rubriques en cours de rédaction
assets/css/site.css        feuille de style unique
assets/js/site.js          menu, recherche (Ctrl K), glossaire, progression, QRC, problèmes intégrés
assets/js/eco/             scripts repris du site d'économétrie (section 1.4 : entraînements, figures, questions)
generateurs/               générateurs d'exercices (ecogest), habillés aux couleurs du site ; ?n=… rouvre un énoncé
outils/construction/       scripts qui produisent le site à partir du LaTeX
```

## Portraits

`assets/portraits/portraits.csv` donne, pour chaque auteur, le nom du fichier attendu (`adam-smith.jpg`…). Déposer l'image
(carrée, au moins 400 × 400 px) dans `assets/portraits/` et remplir les colonnes `auteur_de_l_image`, `licence` et
`adresse_de_la_source` : la fiche affiche alors le portrait et son crédit à la prochaine construction. Les images publiées
sont recadrées à partir des originaux.

## Reconstruire le site

```
cd outils/construction
npm install                       # KaTeX et polices (une fois)
PREPENA_LATEX=/chemin/vers/Cours_economie_ENA python3 construire.py
python3 dessins.py                # dessins TikZ -> SVG (pdflatex, pdftocairo)
python3 images.py                 # images du cours -> WebP
```

Variables : `PREPENA_LATEX` (cours LaTeX), `PREPENA_ECO` (site econometrie, pour la section 1.4),
`PREPENA_ECOGEST` (générateurs). Les retouches du texte (erreurs corrigées) sont dans `retouches.py`, celles de la
bibliographie dans `corrections_bib.py`.

© Thomas Hossen · Tous droits réservés

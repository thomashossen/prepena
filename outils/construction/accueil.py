# -*- coding: utf-8 -*-
"""Page d'accueil : le temple du logo (six colonnes, les chapitres ; les marches, les rubriques), puis les figures à manipuler.

FIGURES : clef de la figure (data-graphe), page, question posée, ce que l'on peut y faire. L'ancre est cherchée dans la page construite.
Vignettes : assets/img/accueil/<clef>.svg, produites par vignettes_accueil.py. Défilement : fin de assets/js/site.js.
Choix de l'auteur (26 décembre 2026, 0 h 17 et 0 h 19) : le temple, puis les figures en défilement automatique, lent et en boucle."""
import glob
import json
import os
import re

FIGURES = [
    ('composerBudget', 'chapitre-5/5-3-1-3-*.html', 'Comment redresser les comptes publics ?', 'Choisissez parmi 65 mesures'),
    ('tauxPays', 'chapitre-4/4-2-2-1-*.html', 'À quel taux chaque pays emprunte-t-il ?', 'La zone euro depuis 1993'),
    ('merite', 'chapitre-3/3-2-3-1-*.html', 'Qui fixe le prix de l’électricité ?', 'Changez la demande et le prix du gaz'),
    ('milleEuros', 'chapitre-5/5-3-1-2-*.html', 'Où vont 1 000 euros d’argent public ?', 'Dépenses et recettes de 2025'),
    ('phillipsUS', 'chapitre-1/1-2-1-1-*.html', 'Faut-il choisir entre inflation et chômage ?', 'Les États-Unis depuis 1960'),
    ('capacite', 'chapitre-4/4-2-3-3-*.html', 'Combien peut-on emprunter pour se loger ?', 'Selon le taux, la durée et le revenu'),
    ('detteHistoire', 'chapitre-5/5-4-3-3-*.html', 'Comment la dette publique a-t-elle grimpé ?', 'La France depuis 1978'),
    ('droitDouane', 'chapitre-6/6-2-1-1-*.html', 'Qui paie un droit de douane ?', 'Les gagnants et les perdants'),
    ('seuil', 'chapitre-2/2-3-2-4-*.html', 'Quand une entreprise devient-elle rentable ?', 'Selon ses charges et sa marge'),
    ('longue', 'chapitre-5/5-1-1-3-*.html', 'Qui s’est enrichi depuis 1820 ?', 'Six pays, deux siècles de croissance'),
    ('pisaPays', 'chapitre-5/5-4-4-1-*.html', 'Le niveau des élèves baisse-t-il ?', 'La France et un autre pays à PISA'),
    ('peche', 'chapitre-3/3-3-1-2-*.html', 'Pourquoi pêche-t-on trop ?', 'Une ressource en accès libre'),
]
NB = '\u00a0'


def adresse(base, clef, motif):
    """Page et ancre de la figure, lues dans la page construite : un changement de numéro ne casse pas le lien."""
    f, = glob.glob(os.path.join(base, motif))
    s = open(f, encoding='utf-8').read()
    ancres = re.findall(r'<figure[^>]* id="([^"]+)"', s[:s.index(f'data-graphe="{clef}"')])
    if not ancres or not os.path.exists(os.path.join(base, 'assets/img/accueil', clef + '.svg')):
        raise SystemExit(f'ERREUR accueil : figure {clef} sans ancre ou sans vignette')
    return os.path.relpath(f, base).replace(os.sep, '/') + '#' + ancres[-1]


def ecrire(base):
    lire = lambda n: open(os.path.join(base, n), encoding='utf-8').read()
    index = lire('index.html')
    site = lire('assets/js/site-donnees.js')
    D = json.loads(site[site.index('=') + 1:].rstrip().rstrip(';'))
    n_ch = {}
    for p in D['pages']:
        n_ch[p['c']] = n_ch.get(p['c'], 0) + 1
    maxi = max(n_ch.values())
    titres = {c['n']: c['t'] for c in D['chapitres']}
    col = ''
    for n in sorted(n_ch):
        col += (f'<a href="chapitre-{n}/index.html" data-chapitre="{n}" style="--p:{n_ch[n] / maxi * 92:.1f}%"><b>{n}</b><span>{titres[n]}</span>'
                f'<small class="ac-n">{n_ch[n]} pages</small><small class="ac-lu" hidden>Lu à <i data-pct-chap="{n}">0</i>{NB}%</small></a>')
    pb = lire('problemes.html').count('<li class')
    marches = [[('annales.html', 'Annales', f'{len(D["annales"])} sujets corrigés'), ('qrc.html', 'QRC', f'{len(D["qrc"])} questions corrigées'),
                ('problemes.html', 'Problèmes', f'{pb} exercices chiffrés'), ('progression.html', 'Ma progression', 'Planning et révisions')],
               [('glossaire.html', 'Glossaire', 'Les notions du cours'), ('auteurs.html', 'Auteurs', f'{len(D["auteurs"])} fiches'),
                ('chiffres-clefs.html', 'Chiffres clefs', 'Datés et sourcés'), ('chronologie.html', 'Chronologie', 'Auteurs et faits')]]
    m = ''.join(f'<nav class="ac-m ac-m{i}">' + ''.join(f'<a href="{u}"><b>{t}</b><span>{d}</span></a>' for u, t, d in l) + '</nav>' for i, l in enumerate(marches, 1))
    cartes = ''.join(f'<li><a href="{adresse(base, k, u)}"><img src="assets/img/accueil/{k}.svg" alt="" width="272" height="160"><b>{t}</b><span>{d}</span></a></li>'
                     for k, u, t, d in FIGURES)
    corps = (f'<div class="cadre ac"><main class="contenu" id="contenu"><div id="reprendre"></div><div class="ac-temple"><div class="ac-fronton"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'
             f'<path d="M50 0L100 100H0z"/></svg><h1>Prép’ENA</h1></div><p class="ac-archi">Économie pour les concours de la haute fonction publique</p>'
             f'<nav class="ac-col">{col}</nav><div class="ac-base"></div>{m}</div>'
             f'<section class="ac-fig"><div class="ac-tete"><h2>Figures à manipuler</h2><div class="ac-cmd" role="group" aria-label="Défilement des figures" hidden><button type="button" data-ac="-1" aria-label="Figures précédentes">'
             f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-ac="0" aria-pressed="false" aria-label="Arrêter le défilement"><svg viewBox="0 0 24 24" aria-hidden="true">'
             f'<path class="ac-pause" d="M9 6v12M15 6v12"/><path class="ac-lire" d="M8 5l11 7-11 7z"/></svg></button><button type="button" data-ac="1" aria-label="Figures suivantes"><svg viewBox="0 0 24 24" aria-hidden="true">'
             f'<path d="M9 5l7 7-7 7"/></svg></button></div></div><div class="ac-defile"><ul>{cartes}</ul></div>'
             f'<p class="ac-toutes"><a href="figures-et-tableaux.html">Toutes les figures du cours</a></p></section></main></div>')
    i = index.index('<div class="cadre')
    j = index.index('</main></div>', i) + len('</main></div>')
    open(os.path.join(base, 'index.html'), 'w', encoding='utf-8').write(index[:i] + corps + index[j:])
    print('accueil :', len(FIGURES), 'figures,', n_ch, len(D['annales']), 'sujets,', len(D['qrc']), 'QRC,', pb, 'problèmes')


if __name__ == '__main__':
    import sys
    ecrire(sys.argv[1])

"""Gabarits HTML communs (en-tête, bandeau, pied)."""
import html

LOGO = ('<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><polygon points="4,13.5 20,4.5 36,13.5" fill="#8A1E2C"></polygon>'
        '<rect x="4" y="15" width="32" height="2.5" fill="#8A1E2C"></rect><rect x="8" y="26" width="5" height="8" fill="#8A1E2C"></rect>'
        '<rect x="17.5" y="22" width="5" height="12" fill="#8A1E2C"></rect><rect x="27" y="19" width="5" height="15" fill="#8A1E2C"></rect>'
        '<rect x="4" y="34.5" width="32" height="2.5" fill="#8A1E2C"></rect></svg>')

ONGLETS = [('cours', 'Cours', 'index.html'), ('glossaire', 'Glossaire', 'glossaire.html'), ('auteurs', 'Auteurs', 'auteurs.html'),
           ('qrc', 'QRC', 'qrc.html'), ('annales', 'Annales', 'annales.html'), ('problemes', 'Problèmes', 'problemes.html'),
           ('chiffres', 'Chiffres clefs', 'chiffres-clefs.html'), ('chronologie', 'Chronologie', 'chronologie.html')]

import time as _t
VERSION = '?v=' + _t.strftime('%Y%m%d%H%M')


def e(s):
    return html.escape(s, quote=True)


def entete(racine, actif):
    ong = ''.join(f'<a href="{racine}{u}"{" aria-current=\"page\"" if k == actif else ""}>{t}</a>' for k, t, u in ONGLETS)
    return (f'<a class="saut" href="#contenu">Aller au contenu</a>'
            f'<header class="barre"><div class="barre-in">'
            f'<button type="button" class="btn-menu" aria-label="Sommaire du chapitre" aria-expanded="false" hidden>'
            f'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1B18" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg></button>'
            f'<a class="marque" href="{racine}index.html">{LOGO}<span>Prép’ENA</span></a>'
            f'<nav class="onglets" aria-label="Navigation principale">{ong}</nav>'
            f'<div class="outils-barre"><div class="langue" role="group" aria-label="Langue"><a class="actif" href="#" aria-current="true">FR</a>'
            f'<span aria-disabled="true" title="Version anglaise en préparation" lang="en">EN</span></div>'
            f'<button type="button" class="btn-recherche" data-recherche><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5E584F" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg><span>Rechercher</span><kbd>Ctrl K</kbd></button>'
            f'</div></div></header>')


def bandeau(racine, num, titre, url_chap):
    return (f'<div class="bandeau"><div class="bandeau-in"><div class="bandeau-num">{int(num):02d}</div>'
            f'<div class="bandeau-titre"><div class="lab">Chapitre</div><a href="{racine}{url_chap}">{e(titre)}</a></div>'
            f'<div class="bandeau-prog" data-chapitre="{num}">Chapitre lu à <span data-pct>0</span> % · <a href="{racine}progression.html">Ma progression</a>'
            f'<div class="jauge"><div></div></div></div></div></div>')


def pied(racine):
    return (f'<footer class="pied">© Thomas Hossen · Tous droits réservés · <a href="{racine}plan-du-site.html">Plan du site</a> · '
            f'<a href="{racine}bibliographie.html">Bibliographie générale</a> · <a href="{racine}progression.html">Ma progression</a></footer>')


def document(titre, racine, corps, actif='cours', description='', katex=True, scripts=()):
    css_k = f'<link rel="stylesheet" href="{racine}assets/vendor/katex/katex.min.css{VERSION}">' if katex else ''
    sc = ''.join(f'<script src="{racine}{s}{VERSION}" defer></script>' for s in ('assets/js/site-donnees.js', 'assets/js/glossaire-donnees.js', 'assets/js/site.js') + tuple(scripts))
    desc = f'<meta name="description" content="{e(description)}">' if description else ''
    return (f'<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            f'<title>{e(titre)}</title>\n{desc}\n<link rel="icon" href="{racine}assets/img/logo.svg" type="image/svg+xml">\n{css_k}\n'
            f'<link rel="stylesheet" href="{racine}assets/css/site.css{VERSION}">\n</head>\n<body data-racine="{racine}">\n'
            f'{entete(racine, actif)}\n{corps}\n{pied(racine)}\n{sc}\n</body>\n</html>\n')

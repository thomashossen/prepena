"""Reconstruit seulement les pages Annales (après une construction complète, qui a laissé travail/annales_ctx.pkl)."""
import os, pickle, sys
ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ICI)
import annales, cours
from ecrire import page_simple, ecrire_fichier
SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
fiches, aut = pickle.load(open(os.path.join(ICI, 'travail', 'annales_ctx.pkl'), 'rb'))
ident = lambda k: 'g-' + cours.slug(fiches[k]['aff'], 60)
annales.ecrire(SITE, ecrire_fichier, page_simple, fiches, ident, aut)
import biblio_generale
biblio_generale.ecrire(SITE, ecrire_fichier, page_simple, None, annales.BIB_ANNALES)
import finitions
for f in os.listdir(os.path.join(SITE, 'annales')):
    finitions.traiter_fichier(os.path.join(SITE, 'annales', f))
finitions.traiter_fichier(os.path.join(SITE, 'bibliographie.html'))
import liens_morts
liens_morts.passer(SITE)
import completer_liens
completer_liens.passer(SITE)

"""Corrections de ref.bib appliquées à la construction (le fichier de l'auteur n'est pas modifié).
Chaque correction est notée dans le journal des corrections."""
import re

CORRECTIONS = {
    # The Road to Serfdom : première édition Routledge, mars 1944 (l'entrée indiquait 1945 et « JSTOR »).
    'Hayek1945': {'year': '1944', 'publisher': 'Routledge', 'address': 'Londres', 'note': ''},
    # Le Capital, livre III : publié par Engels en 1894 (l'entrée indiquait 1867, date du livre I).
    'Marx18673': {'year': '1894'},
    # titre manifestement tronqué (« eu ») : retiré en attendant le titre exact (à confirmer par l'auteur).
    'Desreumaux1992': {'title': '', 'publisher': 'Vuibert', 'address': 'Paris'},
}
NOUVELLES = {
    'Swan1956': {'type': 'article', 'author': 'Swan, Trevor W.', 'year': '1956', 'title': 'Economic Growth and Capital Accumulation',
                 'journal': 'Economic Record', 'volume': '32', 'number': '2', 'pages': '334--361', 'doi': '10.1111/j.1475-4932.1956.tb00434.x'},
    'Phelps1961': {'type': 'article', 'author': 'Phelps, Edmund S.', 'year': '1961', 'title': 'The Golden Rule of Accumulation: A Fable for Growthmen',
                   'journal': 'The American Economic Review', 'volume': '51', 'number': '4', 'pages': '638--643'},
    'Hayek1956': {'type': 'incollection', 'author': 'Hayek, Friedrich A.', 'year': '1956', 'title': 'The Dilemma of Specialization',
                  'booktitle': 'The State of the Social Sciences', 'editor': 'White, Leonard D.', 'publisher': 'University of Chicago Press'},
}
# Hébergeurs de copies non autorisées ou de documents re-téléversés : le lien est retiré en attendant une source légitime.
HOTES_RETIRES = ('digamo.free.fr', 'digamoo.free.fr', 'scribd.com')


def appliquer(bib):
    for k, ch in CORRECTIONS.items():
        if k in bib.ent:
            bib.ent[k].update(ch)
    for k, e in NOUVELLES.items():
        bib.ent[k] = {'key': k, **e}
    retires = []
    for k, e in bib.ent.items():
        for f in ('note', 'howpublished', 'url'):
            v = e.get(f, '')
            if any(h in v for h in HOTES_RETIRES):
                e[f] = re.sub(r'\\url\{[^}]*\}', '', v) if f != 'url' else ''
                retires.append(k)
    bib.liens_retires = sorted(set(retires))

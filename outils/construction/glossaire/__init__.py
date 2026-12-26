"""Définitions du glossaire, rédigées pour le site (tranches defs_01 à defs_22)."""
import importlib, re, unicodedata

DEFS = {}
for i in range(1, 23):
    DEFS.update(importlib.import_module(f'glossaire.defs_{i:02d}').D)


def norm(k):
    k = unicodedata.normalize('NFC', k).lower().replace(' ', ' ').replace(' ', ' ').replace("'", '’').replace('&amp;', '&')
    k = re.sub(r'(\d),(\d)', r'\1.\2', k)
    return re.sub(r'\s+', ' ', k).strip()


INDEX = {norm(k): k for k in DEFS}


def chercher(cle):
    """Renvoie (clé canonique, intitulé, définition) en suivant les renvois, ou None."""
    k = INDEX.get(norm(cle))
    vus = set()
    while k is not None and k not in vus:
        vus.add(k)
        aff, d = DEFS[k]
        if aff != '→':
            return k, aff, d
        k = INDEX.get(norm(d))
    return None


# doublons réunis le 25 décembre 2026 : ces formes ne sont plus des entrées, mais le texte du cours les souligne encore
AUSSI = {'panique bancaire': 'bankrun', 'différence de différences': 'did', 'expérience aléatoire': INDEX[norm('expérimentations aléatoires')],
         'aversion à la perte': INDEX[norm('aversion aux pertes')], 'biens de veblen': 'bien de veblen'}
# renvois de peu d'intérêt dans la version anglaise : sigles français que l'anglais n'emploie pas
SANS_ANGLAIS = {'MEDAF (CAPM)', 'NCD (CRS)', 'Power of postponement'}


def renvoi_utile(t, cible):
    """Un renvoi ne sert que s'il mène ailleurs dans la liste (auteur, 25 décembre 2026, 15 h 05) : ni pluriel (« Zombie firms » → « Zombie firm »),
    ni variante du même mot, ni même début de titre, ni mêmes mots dans un autre ordre."""
    import difflib

    def mots(x):
        x = unicodedata.normalize('NFKD', x.lower().replace('œ', 'oe')).encode('ascii', 'ignore').decode()
        return [re.sub(r'ie$', 'y', re.sub(r's$', '', w)) if len(w) > 3 else w for w in re.findall(r'[a-z0-9]+', x)
                if w not in ('de', 'des', 'du', 'd', 'l', 'la', 'le', 'les', 'of', 'the', 'a', 'to', 'theory', 'theorie', 'projet', 'project', 'strategie', 'strategy')]
    a, b = mots(t), mots(cible)
    if not a or not b:
        return True
    r = difflib.SequenceMatcher(None, ' '.join(a), ' '.join(b)).ratio()
    voisins = a[0] == b[0] or a[0][:5] == b[0][:5]
    if set(a) == set(b) or voisins and (set(a) < set(b) or set(b) < set(a) or r > 0.6):
        return False
    return not (a[0][0] == b[0][0] and r > 0.85)

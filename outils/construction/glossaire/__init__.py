"""Définitions du glossaire, rédigées pour le site (tranches defs_01 à defs_21)."""
import importlib, re, unicodedata

DEFS = {}
for i in range(1, 22):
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

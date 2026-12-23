"""Thématiques des problèmes : même sélecteur que les pages Annales et QRC (demande de l'auteur, 23 décembre 2026, 12 h 34)."""
from annales_themes import THEMES   # noqa: F401

_PAR_THEME = {
    'entreprise': 'gest1 gest2 gest3 gest4 gest5 gest6 gest7 gest8 fin1 fin2 fin3 fin4 fin5 fin6 fin7 fin8 fin9 cpt1 mcaf1 mcaf6 mcaf7 mcaf8 mic27 mic35',
    'marches': 'mic3 mic4 mic5 mic6 mic7 mic8 mic9 mic11 mic12 mic14 mic15 mic16 mic17 mic18 mic19 mic20 mic21 mic22 mic26 mic28 mic29 mic30 com11 mic31 mic32 mic33 mic34 mic35 com16',
    'etat': 'mic8 mic10 mic17 mic24 mic25 mic28 cro13 cro14 int14 mic33 cro21 cro22',
    'numerique': 'mic30 cro21',
    'monnaie': 'cycl7 cycl11 mcaf1 mcaf2 mcaf3 mcaf4 mcaf5 mcaf6 mcaf7 mcaf8 der1 der2 der3 der4 der5 der6 der7 der8 fin9 mic1 mic2 mon1 mon2 mon3 mic27 mon4 mon5',
    'croissance': 'quant1 cycl1 cycl2 cycl3 cycl4 cycl5 cycl8 cycl9 cycl10 cro7 cro8 cro9 cro10 cro15 cro17 cro18 cro21 cro23 cro24',
    'budget': 'cro6 cro11 cro12 mic13 mic25 cycl1 mon5 cro22',
    'travail': 'mic12 mic23 cro2 cro4 cro15 cycl8 cycl10 cro17 cro19 cro20',
    'inegalites': 'mic13 cycl6 cro3 cro12 cro13 mic24 int14 cro24 mic33 com16',
    'environnement': 'mic10 mic29 cro1 cro14 cro22',
    'territoires': 'cro5 cro16 mcaf4 cro22',
    'international': 'com1 com2 com3 com4 com5 com6 com7 com8 com9 com10 com11 com12 com13 com14 com15 com16 '
                     'int1 int2 int3 int4 int5 int6 int7 int8 int9 int10 int11 int12 int13 int14',
    'europe': 'com4 com15 int10 mon1',
}


def themes(code):
    return [k for k, _ in THEMES if code in _PAR_THEME.get(k, '').split()]


def verifier(codes):
    """Problèmes sans thème et codes inconnus."""
    tous = {c for v in _PAR_THEME.values() for c in v.split()}
    return sorted(c for c in codes if not themes(c)), sorted(tous - set(codes))

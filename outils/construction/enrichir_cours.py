"""Passe d'enrichissement des chapitres 1, 2, 4 et 5 (17 décembre 2026), sur le modèle d'enrichir_54.py.

Chaque module enrichir_chN.py définit quatre listes :
REMPL : (id de page, texte exact, remplacement), une seule occurrence attendue dans la page ;
INS : (id de page, ancre, texte LaTeX), inséré après le paragraphe qui contient l'ancre ;
FIN : (id de page, début du titre de la partie, texte LaTeX), ajouté à la fin de la partie ;
RET : {id de page : bloc retenir}. Tous les environnements retenir de la page sont supprimés et le bloc
      rédigé prend la place du dernier (à la fin de la dernière partie s'il n'y en avait aucun) : un seul
      « À retenir » par page, rédigé, références dans les phrases (exigences de l'auteur du 16 décembre).
"""
import importlib
import re

MODULES = ['enrichir_ch5', 'enrichir_ch4', 'enrichir_ch2', 'enrichir_ch1']
_RET = re.compile(r'\\begin\{retenir\}.*?\\end\{retenir\}', re.S)


def _champs(p):
    out = [(p, 'intro')]
    for i in range(len(p['parties'])):
        out.append((p['parties'][i], 1))
    return out


def _appliquer(pages, REMPL, INS, FIN, RET, nom):
    for pid, avant, apres in REMPL:
        p = pages[pid]
        n = sum(c[k].count(avant) for c, k in _champs(p))
        if n != 1:
            raise SystemExit(f'{nom} : remplacement introuvable ou ambigu en {pid} ({n}) : {avant[:70]}')
        for c, k in _champs(p):
            if avant in c[k]:
                c[k] = c[k].replace(avant, apres)
    for pid, ancre, tex in INS:
        p = pages[pid]
        n = sum(c[k].count(ancre) for c, k in _champs(p))
        if n != 1:
            raise SystemExit(f'{nom} : ancre introuvable ou ambiguë en {pid} ({n}) : {ancre[:70]}')
        for c, k in _champs(p):
            i = c[k].find(ancre)
            if i < 0:
                continue
            j = c[k].find('\n\n', i)
            if j < 0:
                j = len(c[k])
            c[k] = c[k][:j] + '\n\n' + tex + '\n\n' + c[k][j:]
            break
    for pid, debut, tex in FIN:
        p = pages[pid]
        cibles = [pa for pa in p['parties'] if pa[0].startswith(debut)]
        if len(cibles) != 1:
            raise SystemExit(f'{nom} : partie introuvable en {pid} : {debut}')
        corps = cibles[0][1]
        m = re.search(r'\\begin\{retenir\}', corps)
        if m:
            cibles[0][1] = corps[:m.start()] + tex + '\n\n' + corps[m.start():]
        else:
            cibles[0][1] = corps.rstrip() + '\n\n' + tex + '\n'
    for pid, tex in RET.items():
        p = pages[pid]
        champs = _champs(p)
        derniers = [i for i, (c, k) in enumerate(champs) if _RET.search(c[k])]
        if derniers:
            dern = derniers[-1]
            for i, (c, k) in enumerate(champs):
                blocs = list(_RET.finditer(c[k]))
                if not blocs:
                    continue
                if i == dern:
                    der = blocs[-1]
                    avant = _RET.sub('', c[k][:der.start()])
                    c[k] = avant + tex + c[k][der.end():]
                else:
                    c[k] = _RET.sub('', c[k])
        else:
            p['parties'][-1][1] = p['parties'][-1][1].rstrip() + '\n\n' + tex + '\n'


def appliquer(pages):
    for nom in MODULES:
        try:
            m = importlib.import_module(nom)
        except ModuleNotFoundError:
            continue
        _appliquer(pages, m.REMPL, m.INS, m.FIN, m.RET, nom)

# -*- coding: utf-8 -*-
"""Mémoire de traduction : i18n/en/*.tsv, une ligne par unité (empreinte, français masqué, anglais masqué)."""
import glob
import os
import re

import unites as U

ICI = os.path.dirname(os.path.abspath(__file__))
DOSSIER = os.path.join(ICI, 'en')
NUM = re.compile(r'^((?:\d\.)+\d(?:\.\d+)*|Chapitre \d+ ?[·:.]|Figure (?:interactive )?\d\.\d+[ .:]*|Tableau \d\.\d+[ .:]*)\s*(?=\S)')
LEG = re.compile(r'^<1>(?:Figure (?:interactive )?|Tableau )\d+\.\d+</1> (?=\S)')      # légende : le numéro peut changer
FIN = re.compile(r'\s*[—·]\s*Prép’ENA$')


def noyau(m):
    """Sépare le numéro de section placé en tête et la signature du site placée en fin."""
    a = b = ''
    x = LEG.match(m)
    if x:
        return m[:x.end()], m[x.end():], ''
    x = NUM.match(m)
    if x and U.LETTRES.search(m[x.end():]):
        a, m = m[:x.end()], m[x.end():]
    x = FIN.search(m)
    if x and x.start() > 0:
        m, b = m[:x.start()], m[x.start():]
    return a, m, b


def _tete(a):
    return (a.replace('Chapitre', 'Chapter').replace('Figure interactive', 'Interactive figure').replace('Tableau', 'Table'))


COMPTE = re.compile(r'^(.*\S) (\(\d+\))$')
VIE = re.compile(r'^(vers )?(\d+)-(vers )?(\d+)( avant l’ère chrétienne)?( · \d+ pages?)?$')
NE = re.compile(r'^née? en (\d+)( · \d+ pages?)?$')


def regle(m):
    """Unités traduites sans mémoire : dates de vie, comptes de pages, initiales."""
    x = VIE.match(m)
    if x:
        return ('c. ' if x.group(1) else '') + x.group(2) + '–' + ('c. ' if x.group(3) else '') + x.group(4) \
            + (' BCE' if x.group(5) else '') + (x.group(6) or '')
    x = NE.match(m)
    if x:
        return 'born ' + x.group(1) + (x.group(2) or '')
    if re.match(r'^[A-ZÉÈ]{1,2}$|^\d+ pages?$|^\d+$', m):
        return m
    x = re.match(r'^Chapitre (\d+)$', m)
    if x:
        return 'Chapter ' + x.group(1)
    return source(m)


CONCOURS = {'Assemblée nationale et Sénat': 'Assemblée nationale and Sénat', 'CFP': 'CFP', 'IFP': 'IFP', 'INSP': 'INSP', 'Police': 'Police',
            'D3S': 'D3S', 'Douanes': 'Customs', 'Affaires maritimes': 'Maritime affairs', 'Directeur d’hôpital': 'Hospital director', 'DH': 'DH', 'FPH externe': 'FPH external', 'FPH interne': 'FPH internal',
            'INET externe': 'INET external', 'INET interne': 'INET internal', 'DGCCRF': 'DGCCRF', 'Économie': 'Economics',
            'Gestion': 'Management', 'concours externe': 'external exam', 'concours interne': 'internal exam',
            'troisième concours': 'third-track exam', 'concours Talents': 'Talents exam', 'Assemblée nationale': 'Assemblée nationale',
            'Sénat': 'Sénat', 'INET': 'INET'}


NIVEAUX = {'Facile': 'Easy', 'Intermédiaire': 'Intermediate', 'Difficile': 'Difficult'}


def source(m):
    """« Douanes · Concours blanc n° 4 », « D3S · Session 2026, concours externe et concours Talents »."""
    if not re.search(r'(?:Concours blanc n° \d+|[Ss]ession \d{4}|[Cc]oncours \d{4})', m):
        return None
    out = []
    for x in re.split(r'( · |, | et (?=concours|troisième))', m):
        y = {' et ': ' and '}.get(x, x)
        z = re.match(r'^Concours blanc n° (\d+)$', x)
        if z:
            y = 'Mock exam no. ' + z.group(1)
        z = re.match(r'^[Ss]ession (\d{4})$', x)
        if z:
            y = z.group(1) + ' session'
        z = re.match(r'^[Cc]oncours (\d{4})$', x)
        if z:
            y = z.group(1) + ' exam'
        if y == x and x not in (' · ', ', '):
            if x not in CONCOURS:
                return None
            y = CONCOURS[x]
        out.append(y)
    return ''.join(out)


class Memoire:
    def __init__(self):
        self.t = {}
        for f in sorted(glob.glob(os.path.join(DOSSIER, '*.tsv'))):
            for l in open(f, encoding='utf8'):
                l = l.rstrip('\n')
                if l:
                    k, fr, en = l.split('\t')
                    self.t[k] = en
                    x = LEG.match(fr)
                    if x:
                        self.t.setdefault(U.empreinte(fr[x.end():]), re.sub(r'^<1>[^<]*</1> ', '', en))

    def chercher(self, masque):
        x = re.match(r'^Portrait (?:de |d’)(.+)$', masque)
        if x:
            en = self.chercher(x.group(1))
            return en and 'Portrait of ' + en
        x = re.match(r'^Exercice (\d+)(<1>\{1\})(Facile|Intermédiaire|Difficile)(</1>.*)$', masque)
        if x:
            return 'Exercise ' + x.group(1) + x.group(2) + NIVEAUX[x.group(3)] + x.group(4)
        x = re.match(r'^(Exercice \d+|Problème)( ·| :) (.+)$', masque)
        if x:
            en = self.chercher(x.group(3))
            if en:
                return x.group(1).replace('Exercice', 'Exercise').replace('Problème', 'Problem') + x.group(2).replace(' :', ':') + ' ' + en
        x = re.match(r'^(Suivant →|← Précédent)\s*<b>(.+)</b>$', masque)
        if x:
            en = self.chercher(x.group(2))
            return en and {'S': 'Next →', '←': '← Previous'}[masque[0]] + '<b>' + en + '</b>'
        if ' › ' in masque:                       # fil d'Ariane
            out = []
            for y in masque.split(' › '):
                z = re.match(r'^(<(\w+)>)(.*)(</\2>)$', y)
                en = self.chercher(z.group(3) if z else y)
                if not en:
                    return None
                out.append(z.group(1) + en + z.group(4) if z else en)
            return ' › '.join(out)
        a, m, b = noyau(masque)
        en = self.t.get(U.empreinte(m)) or regle(m)
        if en is None:
            x = COMPTE.match(m)
            en = x and self.t.get(U.empreinte(x.group(1)))
            if not en:
                return None
            en += ' ' + x.group(2)
        return _tete(a) + en + b


def ecrire(lot, triplets):
    """Ajoute (ou remplace) des unités dans le fichier d'un lot."""
    f = os.path.join(DOSSIER, lot + '.tsv')
    d = {}
    if os.path.exists(f):
        for l in open(f, encoding='utf8'):
            l = l.rstrip('\n')
            if l:
                k, fr, en = l.split('\t')
                d[k] = (fr, en)
    for k, fr, en in triplets:
        d[k] = (fr, en)
    with open(f, 'w', encoding='utf8') as s:
        for k, (fr, en) in d.items():
            s.write('\t'.join((k, fr, en)) + '\n')
    return len(d)

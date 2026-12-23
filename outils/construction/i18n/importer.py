# -*- coding: utf-8 -*-
"""Range les traductions d'une feuille dans la mémoire, après contrôle.

Usage : python3 importer.py NOM fichier_anglais [lot]
Le fichier anglais a une ligne « numéro|anglais » par unité. Contrôles : repères et balises conservés, mêmes nombres,
pas de guillemets ni de virgule décimale à la française."""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import memoire as M

MOTS_NB = {}


def typo(t):
    t = re.sub(r'(</[^>]+>)"', r'\1”', t)  # après une balise fermante, le guillemet ferme
    t = re.sub(r'(^|[\s(\[—–>/])"', r'\1“', t)
    t = t.replace('"', '”')
    t = re.sub(r"(^|[\s(\[—–>“])'(?=\w)", r'\1‘', t)
    t = t.replace("'", '’')
    t = re.sub(r'\s+([,;:.!?])(?=\s|$)', r'\1', t)
    return t.strip()


def nombres(t, fr):
    t = re.sub(r'\{\d+\}|</?\w+>', ' ', t)
    if fr:
        t = re.sub(r'(?<=\d) (?=\d{3}(?!\d))', '', t)
        t = re.sub(r'(?<=\d),(?=\d)', '.', t)
    else:
        t = re.sub(r'(?<=\d),(?=\d{3}(?!\d))', '', t)
    return sorted(re.findall(r'\d+(?:\.\d+)?', t))


def controler(fr, en):
    e = []
    for r in (r'\{\d+\}', r'</?\d+>'):
        a, b = sorted(re.findall(r, fr)), sorted(re.findall(r, en))
        if a != b:
            e.append('repères %s → %s' % (a, b))
    if len(re.findall(r'<(b|i|sup|sub)>', en)) != len(re.findall(r'</(b|i|sup|sub)>', en)):
        e.append('balises')
    if re.search(r'[«»]|\d,\d{1,2}(?!\d)|\d,\d{4}', en):
        e.append('typographie française')
    a, b = nombres(fr, True), nombres(en, False)
    if a != b:
        from collections import Counter
        x, y = Counter(a), Counter(b)
        e.append('nombres : manquent %s, en trop %s' % (list((x - y).elements()), list((y - x).elements())))
    return e


def formules(nom):
    """Pour chaque unité, la parenthèse et la ponctuation que porte déjà chaque formule (« n) », « A, »)."""
    r = {}
    for l in open(f'/tmp/tr/lots/{nom}.txt', encoding='utf8'):
        n, _, t = l.rstrip('\n').partition('|')
        for k, v in re.findall(r'\{(\d+)=((?:[^{}]|\{[^{}]*\})*)\}', t):
            v = v.replace('\u200b', '').rstrip()
            if len(v) >= 59:
                continue
            p = re.search(r'[,.;:]$', v)
            r.setdefault(n, {})[k] = (v.count(')') > v.count('('), bool(p), v.startswith('(') and v.count('(') > v.count(')'))
    return r


def sans_double(en, form):
    """« ({3}) » → « ({3} » quand la formule {3} porte déjà la parenthèse ; de même pour la ponctuation."""
    for k, (par, ponct, ouvr) in form.items():
        if ouvr:
            en = re.sub(r'\(\{%s\}' % k, '{%s}' % k, en)
        if par:
            en = re.sub(r'\{%s\}\)' % k, '{%s}' % k, en)
        if ponct:
            en = re.sub(r'\{%s\}[,.;:](?=\s|$)' % k, '{%s}' % k, en)
    return en


def main():
    nom, f = sys.argv[1], sys.argv[2]
    form = formules(nom)
    lot = sys.argv[3] if len(sys.argv) > 3 else nom
    table = json.load(open(f'/tmp/tr/lots/{nom}.json'))
    ok, alertes, vus = [], [], set()
    lignes = []
    for l in open(f, encoding='utf8'):
        n, _, en = l.rstrip('\n').partition('|')
        x = re.match(r'^(\d+)-(\d+)$', n)
        if x and en == '=':                      # « 12-30|= » : identiques au français
            lignes += [(str(i), '=') for i in range(int(x.group(1)), int(x.group(2)) + 1)]
        elif n.strip():
            lignes.append((n.strip(), en))
    for n, en in lignes:
        if n not in table:
            alertes.append('numéro inconnu : %s|%s' % (n, en[:60]))
            continue
        k, fr = table[n]
        libre = en.startswith('!')          # « numéro|!anglais » : titre français cité tel quel (« … », 7,3 %), typographie non contrôlée
        en = fr if en == '=' else sans_double(en[1:] if libre else typo(en), form.get(n, {}))
        c = [x for x in controler(fr, en) if not (libre and x.startswith(('typographie', 'nombres')))]
        vus.add(n)
        dur = [x for x in c if not x.startswith('nombres')]
        if c:
            alertes.append('%s %s | %s' % (n, '; '.join(c), en[:90]))
        if not dur:
            ok.append((k, fr, en))
    t = M.ecrire(lot, ok)
    manq = [int(n) for n in table if n not in vus]
    print(nom, ':', len(ok), 'rangées sur', len(table), '; lot', t, '; manquantes', manq[:20], len(manq))
    for a in alertes:
        print('  ', a)


if __name__ == '__main__':
    main()

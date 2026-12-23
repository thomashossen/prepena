"""Apostrophes typographiques dans le texte affiché (23 décembre 2026).

Les questions de compréhension et quelques titres d'exercices étaient écrits avec l'apostrophe droite, alors que
le reste du site emploie l'apostrophe courbe. On corrige le texte des pages et les attributs lus à l'écran, sans
toucher aux scripts, aux styles ni aux formules.
"""
import glob, os, re

LETTRES = 'A-Za-zÀ-ÖØ-öø-ÿŒœ'
R_MOT = re.compile(rf"(?<=[{LETTRES}])'(?=[{LETTRES}0-9«“])")
R_FIN = re.compile(rf"(?<![{LETTRES}])((?:[ldjmtncs]|qu|jusqu|lorsqu|puisqu|quoiqu))'(?=\s*$)", re.I)
R_BLOC = re.compile(r'(<script\b.*?</script>|<style\b.*?</style>|<math\b.*?</math>|<textarea\b.*?</textarea>|<!--.*?-->|<[^>]+>)', re.S)
R_ATTR = re.compile(r'(\s(?:title|aria-label|placeholder|alt|content)=")([^"]*)(")')
R_MATHS = re.compile(r'(\$[^$]*\$|\\\(.*?\\\)|\\\[.*?\\\])', re.S)


def texte(t):
    if "'" not in t:
        return t
    m = R_MATHS.split(t)
    for i in range(0, len(m), 2):
        m[i] = R_FIN.sub('\\1’', R_MOT.sub('’', m[i]))
    return ''.join(m)


def page(s):
    if "'" not in s:
        return s
    m = R_BLOC.split(s)
    for i, x in enumerate(m):
        if i % 2 == 0:
            m[i] = texte(x)
        elif x[:5] == '<meta' or (x[:2] != '<!' and not x.startswith(('<script', '<style', '<math', '<textarea'))):
            m[i] = R_ATTR.sub(lambda a: a.group(1) + texte(a.group(2)) + a.group(3), x)
    return ''.join(m)


def tout(racine):
    n = 0
    for f in glob.glob(os.path.join(os.path.abspath(racine), '**/*.html'), recursive=True):
        if '/outils/' in f or '/vendor/' in f or '/en/' in f:
            continue
        s = open(f, encoding='utf-8').read()
        t = page(s)
        if t != s:
            open(f, 'w', encoding='utf-8').write(t)
            n += 1
    print(n, 'pages aux apostrophes droites remplacées')


if __name__ == '__main__':
    import sys
    tout(sys.argv[1])

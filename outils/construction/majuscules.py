"""Majuscules et particules dans le texte du site (demande de l'auteur, 16 décembre 2026, 22 h 32).

- « ministère », « ministre » en minuscule dans le texte, avec une majuscule au premier mot du domaine :
  le ministère de l'Économie, la ministre du Travail ; la majuscule reste en début de phrase ou de notice ;
- l'Assemblée nationale ; le préfet de police, la préfecture de police, l'officier de police ;
- les particules en minuscule dans le texte : de Gaulle, de La Brosse ; « De » reste en début de ligne
  (bibliographie) et de phrase ;
- les capitales accentuées après élision : l'État, l'Économie, l'Éducation.
La passe ne touche que des suites de mots séparés par des espaces : les adresses et les identifiants,
écrits sans espace, ne sont pas modifiés.
"""
import glob
import os
import re

DET = r"(?:[Ll]e|[Ll]a|[Ll]es|[Dd]u|[Aa]u|[Aa]ux|[Dd]es|[Uu]n|[Uu]ne|[Cc]e|[Cc]et|[Ss]on|[Ss]a|[Ss]es|[Ll]eur|[Ll]eurs|[Pp]ar|[Cc]haque|[Nn]otre|[Vv]otre|[Cc]es|[Pp]our|[Ee]t)"
TAGS = r"(?:<[^>]+>)*"
TAGS_SANS_ITAL = r"(?:<(?!/?(?:i|em)\b)[^>]+>)*"
ESP = r"(?: | |&nbsp;)"
ARRET = {'tutelle', 'branche', 'zone', 'plein', 'pleine'}

R_MIN = re.compile(r"(\b" + DET + ESP + TAGS + r")(Ministères?|Ministres?)\b")
# citation entre parenthèses dans le texte : « (ministère de l’Intérieur, 2023) »
R_PAR = re.compile(r"(\()(Ministères?|Ministres?)(?= )")
R_DOM = re.compile(r"\b(ministères?|ministres?|Ministères?|Ministres?)" + ESP + r"(de l’|de l'|de la |du |des )(" + TAGS + r")([a-zéèêàâîôûç])([a-zéèêàâîôûç’'-]*)")
# particules françaises seulement : les particules flamandes ou néerlandaises gardent leur capitale (De Grauwe, De Loecker)
NOMS_FR = r"(?:Gaulle|La Brosse|La Raudière|Sèze|Singly|Larosière|Villepin|Tocqueville|Gouges|Boisguilbert|Montchrestien|Gournay|Galhau)\b"
R_PART = re.compile(r"([a-zà-ÿ,;(’'] " + TAGS_SANS_ITAL + r")De (?=" + NOMS_FR + r")")
FIXES = [
    (re.compile(r"Assemblée Nationale"), "Assemblée nationale"),
    (re.compile(r"\b([Pp]réfet|[Pp]réfecture|[Pp]réfets|[Pp]réfectures|[Oo]fficiers?|[Cc]ommissaires?|[Cc]oncours|[Dd]irecteur|[Ll]ieutenants?) de Police\b"), r"\1 de police"),
    (re.compile(r"Éducation Nationale|Education Nationale"), "Éducation nationale"),
    (re.compile(r"Transition Écologique"), "Transition écologique"),
    (re.compile(r"([lLdD][’'])E(tat|conomie|ducation|cologie|nergie|urope?)\b"), lambda m: m.group(1) + ('É' if m.group(2) != 'urope' and m.group(2) != 'urop' else 'E') + m.group(2)),
]


def corriger(s, compte=None):
    n0 = s
    for r, rep in FIXES:
        s = r.sub(rep, s)
    s = R_MIN.sub(lambda m: m.group(1) + m.group(2).lower(), s)
    s = R_PAR.sub(lambda m: m.group(1) + m.group(2).lower(), s)

    def dom(m):
        mot = m.group(4) + m.group(5)
        if mot.lower() in ARRET:
            return m.group(0)
        return m.group(1) + ' ' + m.group(2) + m.group(3) + m.group(4).upper() + m.group(5)
    s = R_DOM.sub(dom, s)
    s = R_PART.sub(lambda m: m.group(1) + 'de ', s)
    if compte is not None and s != n0:
        compte.append(1)
    return s


def tout(racine):
    racine = os.path.abspath(racine)
    fichiers = [f for f in glob.glob(os.path.join(racine, '**/*.html'), recursive=True) if '/outils/' not in f and '/vendor/' not in f]
    fichiers += [f for f in glob.glob(os.path.join(racine, 'assets/js/*.js')) if f.endswith('-donnees.js') or os.path.basename(f) in ('recherche.js',)]
    fichiers += glob.glob(os.path.join(racine, 'assets/js/recherche*.json')) + glob.glob(os.path.join(racine, 'assets/*.json'))
    modifies = []
    for f in fichiers:
        t = open(f, encoding='utf-8').read()
        u = corriger(t)
        if u != t:
            open(f, 'w', encoding='utf-8').write(u)
            modifies.append(f)
    print(len(modifies), 'fichiers corrigés pour les majuscules (ministère, Assemblée nationale, police, particules)')
    return modifies


if __name__ == '__main__':
    import sys
    tout(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

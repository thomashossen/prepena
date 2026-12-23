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
# particule allemande « von » : minuscule dans le corps de la phrase (« selon von Stackelberg (1934) »)
R_VON = re.compile(r"([a-zà-ÿ,;(’'] " + TAGS_SANS_ITAL + r")Von (?=[A-ZÀ-Ý])")
FIXES = [
    # DARES en capitales, hors adresses et identifiants (demande de l'auteur, 23 décembre 2026, 18 h 13)
    (re.compile(r"(?<![\w/%.#])Dares(?![\w%]|\.\w)"), "DARES"),
    # auteur développé dans les renvois et la bibliographie (demande de l'auteur, 23 décembre 2026, 18 h 15)
    (re.compile(r"(?<![\w(])AMF(?= \(\d{4})"), "Autorité des marchés financiers"),
    (re.compile(r"(?<![\w(])BCE(?= \(\d{4})"), "Banque centrale européenne"),   # 18 h 16
    (re.compile(r"\b([Ll])a finance pour tous\b"), r"\1a Finance pour tous"),   # 18 h 21
    (re.compile(r"Assemblée Nationale"), "Assemblée nationale"),
    (re.compile(r"\b([Pp]réfet|[Pp]réfecture|[Pp]réfets|[Pp]réfectures|[Oo]fficiers?|[Cc]ommissaires?|[Cc]oncours|[Dd]irecteur|[Ll]ieutenants?) de Police\b"), r"\1 de police"),
    (re.compile(r"Éducation Nationale|Education Nationale"), "Éducation nationale"),
    (re.compile(r"Transition Écologique"), "Transition écologique"),
    (re.compile(r"([lLdD][’'])E(tat|conomie|ducation|cologie|nergie|urope?)\b"), lambda m: m.group(1) + ('É' if m.group(2) != 'urope' and m.group(2) != 'urop' else 'E') + m.group(2)),
]


# Particule en début de ligne ou de phrase : capitale (« Van der Ploeg, F. (2011) », « De Montgolfier (2026) montre… »),
# demande de l’auteur du 17 décembre 2026, 17 h 28 ; elle reste en minuscule dans le corps de la phrase.
PARTIC = r"(?:van|von|de|der|den|da|di|del|della|ter|ten)"
SUITE = r"(?=(?: | |&nbsp;)(?:(?:van|von|der|den|de|da|di|del|della|ter|ten|la|le) )*[A-ZÀ-Ý])"
R_BLOC = re.compile(r"(<(?:p|li|dd|dt|h[1-6]|figcaption)\b[^>]*>(?:<(?:a|span|i|em|b|strong)\b[^>]*>)*)(" + PARTIC + r")" + SUITE)
R_BLOC_D = re.compile(r"(<(?:p|li|dd|dt|h[1-6]|figcaption)\b[^>]*>(?:<(?:a|span|i|em|b|strong)\b[^>]*>)*)d(?=[’'][A-ZÀ-Ý])")
R_PHRASE = re.compile(r"((?<=[a-zà-ÿ0-9)»”%\]])[.!?](?:</[a-z]+>)*(?: | |&nbsp;)+(?:<(?:a|span|i|em|b|strong)\b[^>]*>)*)(" + PARTIC + r")" + SUITE)
ABREV = {'cf', 'al', 'p', 'pp', 'vol', 'éd', 'ed', 'fig', 'chap', 'art', 'coll', 'dir', 'trad', 'env', 'av', 'apr', 'n', 'no', 'op', 'cit', 'ibid', 'ss', 'sq', 'resp'}


def _phrase(s):
    def rep(m):
        avant = re.search(r"([A-Za-zÀ-ÿ]+)$", s[max(0, m.start() - 12):m.start()])
        if avant and avant.group(1).lower() in ABREV:
            return m.group(0)
        return m.group(1) + m.group(2)[0].upper() + m.group(2)[1:]
    return R_PHRASE.sub(rep, s)


# Intitulés de ministères uniformisés (demande de l'auteur, 21 décembre 2026, 13 h 44) : « ministère de l'Agriculture »
# et « ministère de l'Éducation nationale » tout court, quel que soit l'intitulé du gouvernement du moment.
MINISTERES = [
    (re.compile(r"([Mm]inistère de l[’'])Agriculture(?:,\s+de\s+l[’']Agro-?alimentaire\s+et\s+de\s+la\s+(?:Souveraineté\s+alimentaire|Forêt)|\s+et\s+de\s+la\s+Souveraineté\s+alimentaire)"), r"\1Agriculture"),
    # sigles développés lorsqu'ils servent d'auteur à une citation « Sigle (année) » (13 h 49 à 13 h 53)
    (re.compile(r"\bSDES(?:,\s+[Mm]inistère\s+de\s+la\s+Transition\s+écologique)?(?=\s+\(\d{4})"), "Service des données et études statistiques"),
    (re.compile(r"\bOMC(?=\s+\(\d{4})"), "Organisation mondiale du commerce"),
    (re.compile(r"\bOFDT(?=\s+\(\d{4})"), "Observatoire français des drogues et des tendances addictives"),
    (re.compile(r"Vie-publique\.fr"), "Vie publique"),
    (re.compile(r"([Mm]inistère de l[’'])Éducation\s+nationale\s+et\s+de\s+la\s+Jeunesse"), r"\1Éducation nationale"),
    (re.compile(r"([Mm]inistère de l[’'])[Ii]ndustrie\s+et\s+de\s+l[’']énergie"), r"\1Industrie et de l’Énergie"),
]


def corriger(s, compte=None):
    n0 = s
    for r, rep in MINISTERES:
        s = r.sub(rep, s)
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
    s = R_VON.sub(lambda m: m.group(1) + 'von ', s)
    s = R_BLOC.sub(lambda m: m.group(1) + m.group(2)[0].upper() + m.group(2)[1:], s)
    s = R_BLOC_D.sub(lambda m: m.group(1) + 'D', s)
    s = _phrase(s)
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
    import abreviations   # pas d'abréviations dans le texte (20 décembre 2026)
    abreviations.tout(racine)
    import renvois_figures   # numéros des figures et des tableaux cités dans le texte (22 décembre 2026)
    renvois_figures.tout(racine)
    import apostrophes   # apostrophes courbes partout (23 décembre 2026)
    apostrophes.tout(racine)
    return modifies


if __name__ == '__main__':
    import sys
    tout(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

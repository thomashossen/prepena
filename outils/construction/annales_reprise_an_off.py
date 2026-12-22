"""Administrateur de l’Assemblée nationale (2019, 2021, 2024) et du Sénat (2025) : questions à réponse courte d’économie et de finances publiques.
Énoncés (22/12/2026) ; les corrigés sont dans annales_an_off_corriges.py."""

NB = '\u00a0'


def _table(titre, entetes, lignes, note=''):
    th = ''.join(f'<th>{x}</th>' for x in entetes)
    tr = ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in li) + '</tr>' for li in lignes)
    return (f'<p><strong>{titre}</strong></p><div class="tableau"><table><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>'
            + (f'<p>{note}</p>' if note else ''))


def _fig(src, alt, legende):
    return f'<figure class="ann-figure"><img src="../assets/img/annales/{src}" alt="{alt}" loading="lazy"><figcaption>{legende}</figcaption></figure>'


_CDC = 'Source : Cour des comptes, <em>Rapport sur les finances publiques locales</em> (septembre 2018).'
E2019 = (_fig('an-2019-recettes.svg', 'Surcroît de recettes : 3,4 milliards d’euros en 2014, 2,8 en 2015, 1,4 en 2016 et 2,7 en 2017',
              '<strong>Graphique 1</strong> : surcroît de recettes des collectivités territoriales (2014-2017). ' + _CDC)
         + _fig('an-2019-depenses.svg', 'Dépenses en milliards d’euros : 199,1 en 2010, 204,9, 210,9, 218,1 en 2013, 217,9, 215,7, 212,8 en 2016 et 218,7 en 2017 ; évolution annuelle de 3,4 % en 2013 et de −1,3 % en 2016',
                '<strong>Graphique 2</strong> : dépenses des collectivités territoriales (2010-2017). ' + _CDC)
         + _fig('an-2019-desendettement.svg', 'Capacité de désendettement en années : 5,00 en 2013, 5,51 en 2014, 5,49 en 2015, 5,38 en 2016 et 5,21 en 2017',
                '<strong>Graphique 3</strong> : capacité de désendettement des collectivités locales, en années (2013-2017). ' + _CDC))

_AUT = 'Source : Autor, D. H. (2019). Work of the Past, Work of the Future. <em>AEA Papers and Proceedings</em>, 109, 1-32. Graphique retracé par lecture numérique du document.'
E2021 = (_fig('an-2021-emplois.svg', 'Variation de la part de l’emploi, en points, de 1970 à 2016 : peu qualifiés −1,0, −0,9, 0 et +0,7 ; moyennement qualifiés −2,3, −4,5, −4,8 et −2,3 ; très qualifiés +3,3, +5,3, +4,8 et +1,6',
              '<strong>Graphique a</strong> : variation de la part de l’emploi selon la qualification aux États-Unis de 1970 à 2016, en points. ' + _AUT)
         + _fig('an-2021-diplomes.svg', 'Variation de la part de l’emploi, en points, de 1980 à 2016. Sans diplôme supérieur : peu qualifiés +2,8, +3,5 et +3,7 ; moyennement qualifiés −4,7, −4,5 et −2,9 ; très qualifiés +1,9, +0,8 et −0,9. '
                'Diplômés : −0,1, +1,0 et +1,5 ; −1,6, −3,5 et −1,0 ; +1,7, +2,4 et −0,5',
                '<strong>Graphique b</strong> : variation de la part de l’emploi selon la qualification et le niveau d’éducation aux États-Unis de 1980 à 2016, en points. ' + _AUT))

_SRC24 = 'D’après Bozio, Breda et Guillot (2020). Graphique retracé par lecture numérique du document.'
E2024 = (_fig('an-2024-cotisations.svg', 'Taux de contributions sociales de 1967 à 2015 : le taux du premier décile passe de 29 à 43 % en 1994 puis redescend à 34 % ; celui du neuvième décile monte de 21 à 47 %',
              '<strong>Graphique 1</strong> : contributions sociales des employeurs et des salariés, en % du coût salarial, au premier décile, à la médiane et au neuvième décile. ' + _SRC24)
         + _fig('an-2024-d9d1.svg', 'Rapport entre le neuvième et le premier décile : il baisse de 3,69 à 2,92 pour le salaire net et remonte de 2,75 en 1984 à 3,59 en 2015 pour le coût salarial',
                '<strong>Graphique 2 a</strong> : plus haut sur plus bas décile (D9/D1). ' + _SRC24)
         + _fig('an-2024-d5d1.svg', 'Rapport entre la médiane et le premier décile : 1,46 pour les salaires et 1,73 pour le coût salarial en 2015',
                '<strong>Graphique 2 b</strong> : médiane sur plus bas décile (D5/D1). Les séries du salaire net et du salaire brut se confondent. ' + _SRC24)
         + _fig('an-2024-d9d5.svg', 'Rapport entre le neuvième décile et la médiane : 2,00 pour le salaire net et 2,08 pour le coût salarial en 2015',
                '<strong>Graphique 2 c</strong> : plus haut décile sur médiane (D9/D5). ' + _SRC24))

_c = ['Chaque question est notée sur cinq points. La réponse ne doit pas dépasser deux pages.']
SUJETS = [
    (2019, '', 'Assemblée nationale, session 2019', _c, [
        dict(titre='Vous apprécierez la contribution des collectivités locales à l’effort de réduction du déficit public en France, notamment à l’appui des graphiques ci-dessous', enonce=E2019, themes='budget territoires', points='5'),
        dict(titre='La TVA peut-elle être un instrument de politique économique efficace ?', themes='budget etat', points='5'),
        dict(titre='Les politiques de relance budgétaire sont-elles encore des politiques publiques pertinentes aujourd’hui ?', themes='budget', points='5'),
        dict(titre='L’État est-il un bon actionnaire ?', themes='etat entreprise', points='5')]),
    (2021, '', 'Assemblée nationale, session 2021', _c, [
        dict(titre='Les relèvements du SMIC réduisent-ils nécessairement les inégalités de revenus ?', themes='inegalites travail', points='5'),
        dict(titre='Décrivez les principales innovations introduites par la loi organique relative aux lois de finances du 1er août 2001. Portée et limites de ces changements', themes='budget etat', points='5'),
        dict(titre='Commentez les évolutions en 2020 du déficit public et du solde des transactions courantes en France, puis les relations entre eux', themes='budget international', points='5'),
        dict(titre='Quelles interprétations des notions de déclassement et de polarisation des emplois aux États-Unis tirez-vous des deux graphiques suivants ?', enonce=E2021, themes='travail inegalites', points='5')]),
    (2024, '', 'Assemblée nationale, session 2024', ['Chaque question est notée sur cinq points.'], [
        dict(titre='Distinguez les effets de la récente inflation sur les différents types de ménage en France et en Europe', themes='monnaie inegalites', points='5'),
        dict(titre='Décrivez puis expliquez la différence entre les évolutions de dispersion des salaires nets et des coûts salariaux en France à l’aide des graphiques ci-dessous et des modifications de cotisations sociales que vous connaissez', enonce=E2024, themes='travail inegalites', points='5'),
        dict(titre='Quels sont le coût, l’efficacité et les limites des dépenses fiscales en France ?', themes='budget etat', points='5'),
        dict(titre='Qu’apporte le compte général de l’État (CGE), annexé au projet de loi relative aux résultats de la gestion et portant approbation des comptes de l’année, à l’analyse de la situation des finances publiques ?', themes='budget', points='5')]),
    (2025, '-senat', 'Sénat, concours 2025', ['Pour chaque question, la réponse ne doit pas dépasser trois pages.'], [
        dict(titre='L’intelligence artificielle est-elle source de gains de productivité ?', themes='numerique croissance', points='5'),
        dict(titre='La prévision des recettes publiques doit-elle évoluer ?', themes='budget', points='5'),
        dict(titre='Comment sortir des dispositifs de crise ?', themes='budget entreprise', points='5'),
        dict(titre='Les droits de douane sont-ils un bon instrument de politique économique ?', themes='international', points='5')]),
]


import annales_an_off_corriges  # noqa: E402,F401 : corrigés développés, deux sous-parties par partie (22 décembre 2026)

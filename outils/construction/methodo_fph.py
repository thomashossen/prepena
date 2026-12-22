r"""Épreuve d'économie des concours interne et troisième concours de directeur d'hôpital : une note opérationnelle,
comme à l'INSP (message de l'auteur du 22 décembre 2026, 9 h 52 ; arrêté du 19 juin 2024 modifié par l'arrêté du
26 décembre 2024 ; sujets des sessions 2025 et 2026). Appelé par etoffage_56."""

NOTE_FPH = r"""La même épreuve existe désormais dans la fonction publique hospitalière. L'arrêté du 26 décembre 2024 modifiant l'arrêté du 19 juin 2024 relatif aux concours d'admission au cycle de formation des élèves directeurs d'hôpital \cite{Legifrance2024ArreteDH} conserve au concours externe une composition, mais demande aux candidats du concours interne et du troisième concours de rédiger, sur la base d'un dossier d'une dizaine de pages, une \textbf{note opérationnelle} portant sur des problématiques de droit public, de santé publique, de finances publiques ou d'économie, en \textbf{quatre heures}, avec un coefficient de 4 si la matière est choisie comme majeure et de 2 si elle l'est comme mineure. Les deux premiers sujets d'économie montrent ce qui distingue cette note de celle de l'INSP. Le commanditaire n'est plus un ministre mais le \textbf{directeur de l'établissement}, qui réunit autour de la question deux directions fonctionnelles: en 2025, celles des finances et du système d'information, sur les liens entre l'essor de l'économie numérique et la concurrence; en 2026, celles des achats et de la stratégie, sur les effets du protectionnisme et des tensions commerciales sur la sécurité d'approvisionnement et la trajectoire financière de l'hôpital. Le dossier est court, de trois à cinq documents. Le plan attendu reste celui de la note: un bilan des effets positifs et négatifs, appuyé sur des mécanismes économiques, puis des propositions; mais chaque proposition doit relever de ce qu'un établissement public de santé peut décider, seul ou avec son groupement hospitalier de territoire: allotissement et clauses des marchés publics, achats groupés, stocks de sécurité, réversibilité et interopérabilité des logiciels, diversification des fournisseurs, programmation des investissements, dialogue avec l'agence régionale de santé. Ce qui dépend de l'État ou de l'Union européenne trouve sa place dans un dernier point, consacré aux évolutions que l'établissement peut défendre auprès de ses tutelles."""


def ajouter(AJOUTS, SUBSTITUER):
    AJOUTS.append(('1.3.2.1', "Présentation de la nouvelle épreuve", 'fin', NOTE_FPH))
    s = "pour la composition sur dossier de l'épreuve n\\up{o}~3 (quatre heures, sur la base d'un dossier d'une dizaine de pages)"
    SUBSTITUER.append(('1.3.1.1', s, "pour l'épreuve n\\up{o}~3 (quatre heures, sur la base d'un dossier d'une dizaine de pages, composition au concours externe, note opérationnelle au concours interne et au troisième concours)"))
    s = "Au concours de directeur d'hôpital, la fiche de présentation du concours publiée par le"
    SUBSTITUER.append(('1.3.2.2', s, "Au concours externe de directeur d'hôpital, la fiche de présentation du concours publiée par le"))


def introduction(pages):
    """Introduction de 1.3.2.1 : la note opérationnelle vaut aussi pour la FPH interne."""
    o = "constitue un enjeu stratégique majeur pour les candidats au concours de l'INSP. Alors que l'épreuve d'économie a connu"
    p = pages['1.3.2.1']
    assert p['intro'].count(o) == 1
    p['intro'] = p['intro'].replace(o, "constitue un enjeu stratégique majeur pour les candidats au concours de l'INSP et, depuis 2025, pour ceux du concours interne et du troisième concours de directeur d'hôpital. Alors que l'épreuve d'économie de l'INSP a connu")

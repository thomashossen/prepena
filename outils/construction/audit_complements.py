"""Compléments de l'audit de couverture (17 décembre 2026) greffés par ajouts_audit.py : sous-sections et
pages nouvelles hors section 5.5, parties, propositions et focus ajoutés aux pages existantes."""
import audit_513
import audit_534
import audit_545
import audit_5223
import audit_parties_a
import audit_parties_b
import audit_pages_lot3
import etoffage_licence2
import etoffage_licence3
import fp_534
import sante_5424

SECTIONS = []
SOUS = [
    ('5.1', audit_513.SOUS_513),
    ('5.3', audit_534.SOUS_534),
    # finances publiques : ancienne section 5.5 remontée d'un niveau (5.3.5 à la construction, 5.3.4 après le
    # déplacement de 5.3.4 en 5.1.4) ; demande de l'auteur du 17 décembre 2026
    ('5.3', fp_534.SOUS_FP),
]
PAGES = [
    ('5.2.2', audit_5223.PAGE_5223),
    ('1.3.2', audit_pages_lot3.PAGE_1326),
    # outils dynamiques : greffés en 1.3.2.7, déplacés en 1.4.2.9 par construire.py (23 décembre 2026)
    ('1.3.2', etoffage_licence2.PAGE_1429),
    ('1.3.2', etoffage_licence3.PAGE_1438),   # droite de régression : greffée en 1.3.2.8, déplacée en 1.4.3.8
    # travaux d'inventaire : page remontée de 2.3.2.5 en 2.3.1.3 (demande de l'auteur, 17 décembre 2026, 21 h 31) ;
    # greffée en 2.3.1.4 puis placée en troisième position par ajouts_audit.ORDRES_PAGES
    ('2.3.1', audit_pages_lot3.PAGE_2325),
    # économie de la santé : ancienne sous-section 5.4.5 remontée d'un niveau (demande de l'auteur, 17 décembre 2026)
    ('5.4.2', sante_5424.PAGE_5424),
]
PARTIES = audit_parties_a.PARTIES + audit_parties_b.PARTIES
RET_AJOUT = dict(audit_parties_a.RET_AJOUT)
for _pid, _ph in audit_parties_b.RET_AJOUT.items():
    RET_AJOUT[_pid] = (RET_AJOUT[_pid] + ' ' + _ph) if _pid in RET_AJOUT else _ph
INS = audit_parties_a.INS + audit_parties_b.INS
# Focus demandé par l'auteur (17 décembre 2026, 8 h 01) : la page sur le logement ne traitait pas des interdictions de
# louer les passoires énergétiques (le diagnostic lui-même est étudié comme signal en 3.3.2.2).
FOCUS_PASSOIRES = r"""\begin{focus}
\textbf{Les interdictions de louer les passoires énergétiques.} La loi Climat et résilience de 2021 a fait de la performance énergétique un critère de décence du logement, donc une condition de sa mise en location. D'après un rapport de la commission des affaires économiques de l'\cite{AN2024Rapport478}, les logements consommant plus de 450~kWh d'énergie finale par mètre carré et par an sont indécents depuis le 1\up{er}~janvier 2023; tous les logements classés G le sont devenus le 1\up{er}~janvier 2025, et l'interdiction doit s'étendre aux logements classés F le 1\up{er}~janvier 2028, puis E le 1\up{er}~janvier 2034. \cite{ServicePublic2025Passoires} précise qu'elle vise les baux signés, renouvelés ou tacitement reconduits à partir de cette date, les baux en cours n'étant pas concernés. Depuis le 24 août 2022, les loyers des logements classés F ou G sont en outre gelés, en vertu d'un décret publié le 30 juillet 2022, rappelle la \cite{BanqueTerritoires2022GelLoyers}. L'enjeu est considérable: au 1\up{er}~janvier 2025, le \cite{SDES2025ParcDPE} dénombrait 3.9~millions de passoires énergétiques, 12.7~\%{} des 30.9~millions de résidences principales, dont 1.1~million dans le parc locatif privé, soit 13.8~\%{} de ce parc; un an plus tard, la part des passoires dans le parc locatif privé était tombée à 10~\%, d'après les chiffres de l'Observatoire national de la rénovation énergétique repris par \cite{Batiweb2026ONRE}, sous l'effet surtout de la révision du mode de calcul du diagnostic, présentée à la page consacrée à la sélection adverse et au signal. Le calendrier est devenu un enjeu politique: le projet de loi visant la relance et la décentralisation du logement, adopté par le \cite{Senat2026PJLLogement} le 8 juillet 2026, a été amendé à l'Assemblée nationale, le 17 novembre, pour supprimer les interdictions par classe, par 108 voix contre 102, selon \cite{Mediaterranee2026DPE}; la commission mixte paritaire du 2 décembre a échoué par sept voix contre sept, rapportent \cite{LCP2026CMPLogement}, et le texte est revenu en nouvelle lecture à l'Assemblée le 15 décembre, selon l'\cite{AFP2026LoiLogement}, le calendrier de 2021 restant applicable tant qu'aucune loi nouvelle n'est promulguée. L'analyse économique éclaire les termes du débat. L'interdiction répond à un problème d'incitations partagées: le bailleur supporte le coût des travaux, le locataire en recueille l'essentiel du bénéfice par des factures plus faibles, si bien que, sans règle, la rénovation est sous-financée lorsque le loyer ne capitalise pas la performance énergétique. Mais une norme de qualité minimale retire du marché les logements dont la rénovation coûte plus qu'elle ne rapporte, réduit l'offre locative dans les zones tendues et renchérit les loyers des logements conformes, au détriment des ménages modestes qu'elle entend protéger; son efficacité dépend enfin de la fiabilité du diagnostic qui en trace la frontière, que chaque révision de méthode déplace sans qu'aucun travail ait été fait.
\end{focus}"""
FIN = [('5.4.3.2', "Politiques publiques du logement", FOCUS_PASSOIRES)]

# Focus et QRC du cours : pas de mention de la source d'un sujet de concours dans les titres (demande de l'auteur,
# 17 décembre 2026) ; « La santé est-elle un bien public ? » devient une question à réponse courte.
REMPL = [
    ('5.4.2.3', "\\begin{focus}\n\\textbf{La santé est-elle un bien public? (HEC 2015).}",
     "\\begin{qrc}\\label{sante-bien-public-qrc}\n\\textbf{La santé est-elle un bien public?}"),
    ('5.4.2.3', "est la condition de sa pérennité politique.\n\\end{focus}",
     "est la condition de sa pérennité politique.\n\\end{qrc}"),
    # même traitement pour la question ESCP 2022 (demande de l'auteur, 17 décembre 2026, 7 h 59)
    ('5.4.1.3', "\\begin{focus}\n\\textbf{Comment expliquer l'écart de croissance entre les États-Unis et la zone euro? (ESCP 2022).}",
     "\\begin{qrc}\\label{ecart-croissance-qrc}\n\\textbf{Comment expliquer l'écart de croissance entre les États-Unis et la zone euro?}"),
    ('5.4.1.3', "la négociation du prochain cadre financier constitueront le test décisif.\n\\end{focus}",
     "la négociation du prochain cadre financier constitueront le test décisif.\n\\end{qrc}"),
]

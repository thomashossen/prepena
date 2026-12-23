"""Citations intégrées à la phrase (demande de l'auteur, 21 décembre 2026).

Une citation posée comme une parenthèse en fin de proposition (« … les héritiers réservataires \\cite{X}, et … »),
ou une \\citep, devient un complément rédigé : « …, d'après X », « …, selon X », « …, comme l'indique X » ;
pour un texte de loi publié par Légifrance : « …, aux termes de l'article 912 du code civil publié par Légifrance (2007) ».
Le choix de l'article devant un auteur institutionnel (« l'INSEE », « la Cour des comptes ») suit la table ARTICLES.
Appliqué au texte LaTeX à la construction, avant l'accord des verbes (accords_cites)."""
import re

GOUVERNE = set("""selon d’après d'après par de d’ d' du des chez que qu’ qu' comme avec pour dans sur entre et ou mais puis donc or
à au aux en la le les l’ l' un une voir cf. contre depuis dont où sauf via ni dès avant après vers sous envers malgré parmi hors outre
suivant jusqu’à jusqu'à lorsque quand si""".split())
INCISE = set("""note notent confirme confirment observe observent précise précisent rappelle rappellent souligne soulignent écrit écrivent
estime estiment ajoute ajoutent relève relèvent explique expliquent résume résument insiste insistent montre montrent indique indiquent
analyse analysent constate constatent remarque remarquent conclut concluent calcule calculent rapporte rapportent décrit décrivent
présente présentent détaille détaillent documente documentent établit établissent définit définissent retrace retracent mentionne
mentionnent relate relatent démontre démontrent nuance nuancent propose proposent suggère suggèrent formalise formalisent illustre
illustrent cite citent publie publient recense recensent évalue évaluent chiffre chiffrent mesure mesurent trouve trouvent
montré établi souligné exergue évidence lumière préviennent prévient avertissent avertit affirme affirment juge jugent soutient soutiennent
résumait notait écrivait expliquait montrait concluait ajoutait affirmait rappelait observaient estimaient soulignaient
est sont était étaient fut furent demeure demeurent reste restent devient deviennent semble paraît
analysé analysée analysés analysées observé observée observés observées décrit décrite décrits proposé proposée formulé formulée
exemple notamment aussi également ainsi""".split())
# noms qui annoncent une apposition (« pour le cabinet X », « le baromètre X ») : la citation est déjà intégrée
APPOSITION = set("""cabinet institut office baromètre agence site journal quotidien hebdomadaire revue magazine ministère observatoire
économiste économistes sociologue sociologues historien historienne historiens philosophe auteur auteurs chercheur chercheurs chercheuse
think-tank organisme association fédération syndicat groupe fondation laboratoire statisticien statisticiens démographe juriste
politiste anthropologue géographe psychologue mathématicien physicien écrivain romancier banquier ingénieur assureur cabinets médecin penseur
physiocrate rapporteur rapporteure président présidente ministre député députée sénateur sénatrice gouverneur gouverneure directeur directrice
recherche think-tanks""".split())
# noms qui n'annoncent une apposition que s'ils précèdent immédiatement la citation (« par le règlement X »)
APPOSITION_DERNIER = set("""institutions organisations plateforme rapport étude enquête ouvrage note règlement directive loi décret traité ordonnance arrêté code programme
centre service commission conseil autorité cour fonds sondage blog média travaux livre article""".split())

# verbes qui portent la citation (« que décrit X », « comme le rappelle X ») : seule issue qui dispense d'une introduction
# après un « que ». Une proposition en « que » qui s'achève autrement (« tandis que les prix baissaient de 10 % \cite{X} ») en appelle une.
VERBES_CITATION = set("""admettent affirmé ajoute ajoutent alertent analysait analyse analysent analysé analysée annonce anticipé
appliqué argumente compare confirmaient confirme confirment confirmé conseillent consigne constaté discutent documente
documentent documentaient donne décrit décrivent définissent définit démontrent démontré détaille détaillent développe
emploie exemple exergue explique expliquent expose exposent fait font formalise formalisent formalisé
formule garde illustre illustrent indique indiquent insiste interroge lumière mentionne mentionnent mesure
mesurent montre montrent montré note notent notait nuance nuancent observe observent observé
popularise pose prolonge proposait propose proposent prouve prouvent précise précisent préconise présente
présentent préviennent prône rappelle rappellent rapportait rapporte rapportent recense recensent recommande recommandent
reconstituent redoutait reformule relatait relate relatent relevé relève relèvent remarque remarquera représente
retient retrace retracent récapitule réfuté résume résument signale signalent soulevés soulignait souligne
soulignent souligné soutiennent soutient soutenu stipulent suggère suggèrent suggérait suit synthétise synthétisent
systématise théorise théorisée théorisées écrit énonce énoncent énumère énumèrent établi établissent établit
étudié évidence défend défendent cartographie discute origine juge jugent estime estiment décrivait déjà""".split())
# noms propres de lieux ou d'institutions qui peuvent clore une phrase : la citation qui les suit n'est pas une apposition
LIEUX = set("""france europe allemagne italie espagne portugal grèce irlande belgique luxembourg suède norvège finlande danemark islande
royaume-uni angleterre suisse autriche pologne hongrie russie ukraine turquie chine japon inde corée brésil argentine mexique canada
australie états-unis amérique afrique asie corse alsace bretagne normandie réunion guadeloupe martinique guyane mayotte paris lyon marseille
bruxelles londres berlin état états gouvernement parlement sénat union occident nord sud est ouest erevan meta apple google amazon enedis
rte sncf edf outre-mer monde""".split())


ORPHELINES = []     # citations qui suivent directement un nom : à relire (écrites dans /tmp/orphelines.json)
ARTICLES = {}      # rempli par la table plus bas : auteur institutionnel → article (« l' », « la », « le », « les », « »)
INTROS = ["d'après {a}", "selon {a}", "comme l'indique {a}", "comme le rapporte {a}"]
INTROS_THEORIE = ["selon {a}", "comme l'explique {a}", "d'après {a}", "comme le montre {a}"]

ARTICLES.update({
    'Institut de recherches et d’études publicitaires': "l'",
    'Direction de la sécurité sociale': 'la',
    'Cour des comptes européenne': 'la',
    'Agence Europe': 'la',
    'Cour de cassation': 'la',
    'Convention sur la diversité biologique': 'la',
    'Haut Conseil pour le climat': 'le',
    'Observatoire des inégalités': 'le',
    'Autorité bancaire européenne': 'la',
    'FAO': 'la',
    'Associated Press': 'la',
    'Anglo American': '',
    'Climate Home News': '',
    'Cour de justice de l’Union européenne': 'la',
    'Thomas d’Aquin': '',
    'Low Pay Commission': 'la',
    'Bureau of Labor Statistics': 'le',
    'The Economist': '',
    'The Brussels Times': '',
    'Bureau du recensement des États-Unis': 'le',
    'Business France': '',
    'Agence nationale de la cohésion des territoires': "l'",
    'Direction générale des entreprises': "la",
    'Préfecture de la région Auvergne-Rhône-Alpes': "la",
    'La finance pour tous': '',
    'Option Finance': '',
    'Observatoire français des drogues et des tendances addictives': "l'",
    'Ministère de l’Agriculture': 'le',
    "Ministère de l'Agriculture": 'le',
    'Ministère de l’Éducation nationale': 'le',
    "Ministère de l'Éducation nationale": 'le',
    'La Lettre Vernimmen': '',
    'Norges Bank': 'la',
    'Norges Bank Investment Management': 'la',
    'BOFiP-Impôts': 'le',
    'URSSAF': "l'",
    'Climate Action 100+': '',
    'Eurofound': '',
    'Communautés européennes': 'les',
    'Santander': '',
    'Défenseur des droits': 'le',
    'Centre Inffo': 'le',
    'CRÉDOC': 'le',
    'Conseil constitutionnel': 'le',
    "Conseil d'orientation des retraites": 'le',
    'Conseil d’orientation des retraites': 'le',
    "Conseil de l'Union européenne": 'le',
    'Conseil de l’Union européenne': 'le',
    'Conseil de résolution unique': 'le',
    'Conseil européen': 'le',
    'Congressional Research Service': 'le',
    'Haut Conseil de stabilité financière': 'le',
    'Ministère de la Transition écologique': 'le',
    'Ministère de l’Enseignement supérieur et de la Recherche, SIES': 'le',
    'Ministère de l’Enseignement supérieur et de la Recherche': 'le',
    'Ministère de l’Économie': 'le',
    'Ministère des Finances de Norvège': 'le',
    'Ministère des Finances du Japon': 'le',
    'Ministère du Travail et des Solidarités': 'le',
    'Parlement européen et Conseil': 'le',
    'Parlement européen et Conseil de l’Union européenne': 'le',
    'Programme des Nations Unies pour le développement': 'le',
    'Programme des Nations unies pour le développement': 'le',
    'Service des données et études statistiques': 'le',
    'Service d’information du Gouvernement': 'le',
    'Sénat': 'le',
    'Sénat, commission des affaires européennes': 'le',
    'Stockholm International Peace Research Institute': 'le',
    'Financial Stability Board': 'le',
    'Federal Open Market Committee': 'le',
    'National Institute for Health and Care Excellence': 'le',
    'Gouvernement français': 'le',
    'Bureau national des statistiques de Chine': 'le',
    'Boletín Oficial del Estado': 'le',
    'Central Statistics Office': 'le',
    'Global Carbon Project': 'le',
    'Fonds monétaire international': 'le',
    'Institut de relations internationales et stratégiques': 'le',
    'Institut des politiques publiques': 'le',
    'Institut international du développement durable': 'le',
    'Groupe d’experts sur le Smic': 'le',
    'Haut-commissariat à la stratégie et au plan': 'le',
    'Conseil d’analyse économique': 'le',
    "Conseil d'analyse économique": 'le',
    'Haut Conseil des finances publiques': 'le',
    'Conseil national de productivité': 'le',
    'Agence de la biomédecine': 'la',
    'Autorité de la concurrence': 'la',
    'Autorité de régulation des transports': 'la',
    'Autorité des marchés financiers': "l'",
    'BCE': 'la',
    'Banque centrale européenne': 'la',
    'Banque de France': 'la',
    'Banque des règlements internationaux': 'la',
    'Reuters': '',
    'Gouvernement du Canada': 'le',
    'Al Jazeera': '',
    'The Korea Times': '',
    'Bureau indépendant d’évaluation du FMI': 'le',
    'Banco Central do Brasil': 'le',
    'CVCE': 'le',
    'Bureau of Economic Analysis': 'le',
    'Administration d’État des changes de Chine': 'l\'',
    'Institut universitaire européen': 'l\'',
    'Banque des territoires': 'la',
    'Banque des Territoires': 'la',
    'Banque mondiale': 'la',
    'Bank of England': 'la',
    'Caisse nationale des allocations familiales': 'la',
    'Commission de régulation de l’énergie': 'la',
    'Commission européenne': 'la',
    'Cour des comptes': 'la',
    'DARES': 'la',
    'Dares': 'la',
    'DEPP': 'la',
    'DREES': 'la',
    'Deutsche Bundesbank': 'la',
    "Direction de l'information légale et administrative": 'la',
    'Direction de l’information légale et administrative': 'la',
    'Direction générale de la concurrence, de la consommation et de la répression des fraudes': 'la',
    'Direction générale des Finances publiques': 'la',
    'Direction générale des douanes et droits indirects': 'la',
    'Direction générale du Trésor': 'la',
    'Federal Deposit Insurance Corporation': 'la',
    'Federal Reserve': 'la',
    'Federal Reserve Bank of New York': 'la',
    'Fondation Nobel': 'la',
    'Présidence de la République': 'la',
    'République fédérale d’Allemagne': 'la',
    'Réserve fédérale': 'la',
    'Organisation mondiale du commerce': 'la',
    'Organisation du traité de l’Atlantique Nord': 'la',
    'Organisation internationale du travail et UNICEF': "l'",
    'Organisation internationale du travail': 'la',
    'Académie royale des sciences de Suède': "l'",
    'Agence France-Presse': "l'",
    'AMF': "l'",
    'Anses': "l'",
    'Apec': "l'",
    'Assemblée nationale': "l'",
    'ESMA': "l'",
    'INSEE': "l'",
    'Internal Revenue Service': "l'",
    'OCDE': "l'",
    'OFCE': "l'",
    'OMC': "l'",
    'Observatoire des sociétés à mission': "l'",
    'Observatoire législatif du Parlement européen': "l'",
    'Observatoire national du suicide': "l'",
    'Observatoire national interministériel de la sécurité routière': "l'",
    'Office européen des brevets': "l'",
    'Union européenne': "l'",
    'Unédic': "l'",
    'OIT': "l'",
    'AIE': "l'",
    'Agence internationale de l’énergie': "l'",
    'Nations unies': 'les',
    'Organisation des Nations unies': "l'",
    'Organisation des Nations unies, Département des affaires économiques et sociales': "l'",
    'L’Usine nouvelle': '',
    'Partenaires sociaux': 'les',
    'Agefi-Dow Jones': '',
    'Airbus': '',
    'BNN Bloomberg': '',
    'Bloomberg Tax': '',
    'Commerce Équitable France': '',
    'Computerworld': '',
    'Destatis': '',
    'Euronews': '',
    'Eurostat': '',
    'FIPECO': '',
    'France Stratégie': '',
    'Glencore': '',
    'Goldman Sachs': '',
    'Kantar': '',
    'L’Essentiel de l’éco': '',
    'MoneyVox': '',
    'National Public Radio': '',
    'Opalesque': '',
    'Proxinvest': '',
    'RTE': '',
    'Réussir': '',
    'Santé publique France': '',
    'The Federal': '',
    'The Motley Fool': '',
    'The Pharmaceutical Journal': '',
    "Toute l'Europe": '',
    'Toute l’Europe': '',
    'Vie publique': '',
    'Vie-publique.fr': '',
    'Xinhua': '',
    'Bpifrance': '',
    'Légifrance': '',
})

CITE = re.compile(r'(?:\[\s*\\cite\{([^}]+)\}\s*\])|\\cite(p?)\{([^}]+)\}')

# cas où la tournure générique serait maladroite : réécriture dédiée
SPECIAUX = [
    ("Plusieurs entreprises comme HSBC [\\cite{HSBC_Gloat_2022}] ou MasterCard [\\cite{Mastercard_Gloat_2022}] ont expérimenté",
     "Plusieurs entreprises, comme HSBC et MasterCard selon les études de cas de \\cite{HSBC_Gloat_2022} et de \\cite{Mastercard_Gloat_2022}, ont expérimenté"),
    ("Le \\og colbertisme high-tech\\fg{} [\\cite{Cohen1992}] a favorisé",
     "Le \\og colbertisme high-tech\\fg{}, selon l'expression de \\cite{Cohen1992}, a favorisé"),
    ("vérifie [\\cite{Nanterre2019}]:", "vérifie la relation suivante, que présente \\cite{Nanterre2019}:"),
    ("le règlement européen relatif au système européen des comptes \\cite{UE2013SEC2010} considère",
     "le règlement européen relatif au système européen des comptes, adopté par le \\cite{UE2013SEC2010}, considère"),
    ("actionnaire majoritaire \\cite{Decret2012Remunerations} a rendu",
     "actionnaire majoritaire, par un décret publié par \\cite{Decret2012Remunerations}, a rendu"),
    ("la directive de 2022 sur des salaires minimaux adéquats \\cite{Directive2022SalairesMinimaux} incite",
     "la directive de 2022 sur des salaires minimaux adéquats, adoptée par le \\cite{Directive2022SalairesMinimaux}, incite"),
    ("Le règlement européen sur le travail forcé \\cite{UE2024TravailForce} prévoit",
     "Le règlement européen sur le travail forcé, publié par l'\\cite{UE2024TravailForce}, prévoit"),
    ("en 2027 \\cite{CE2026AutomneFrance} relèvent", "en 2027, selon la \\cite{CE2026AutomneFrance}, relèvent"),
    # l'effet porte le nom de l'auteur cité : « l'effet Penrose (1955) » (décision de l'auteur, 21 décembre 2026)
    ("mise en évidence de l'effet \\cite{OpenEditions2013},",
     "mise en évidence de l'effet \\cite{OpenEditions2013}{},"),
    ("plusieurs années par le baromètre \\cite{FAIR2025barometre}.",
     "plusieurs années par le baromètre de la finance solidaire que publie, avec FAIR, \\cite{FAIR2025barometre}."),
    ("keynésienne -- pour laquelle \\cite{Keynes1936} définit",
     "keynésienne -- dans laquelle \\cite{Keynes1936} définit"),
    ("conduit par le groupe de recherche \\cite{Autonomy2023UK4DW},",
     "conduit par le groupe de recherche Autonomy, dont \\cite{Autonomy2023UK4DW} présentent les résultats,"),
]
# documents juridiques nommés juste avant la citation : « par la directive X » devient « par la directive publiée par l'X »
LEGAL = {'règlement': 'publié', 'traité': 'publié', 'décret': 'publié', 'code': 'publié', 'directive': 'publiée', 'loi': 'publiée',
         'ordonnance': 'publiée'}
# noms suivis d'un auteur institutionnel : « les données X » devient « les données de X »
DE_NOMS = set("données notations chiffres estimations statistiques projections prévisions calculs enquêtes".split())
# mots qui, après la citation, montrent qu'elle est posée en incise au milieu de la phrase
FIN_CHIFFRE = set("""euros dollars points pib heures ans emploi ajoutée disponible lucratif janvier février mars avril mai juin juillet août
septembre octobre novembre décembre""".split())
SUITE_INCISE = set("et ou mais alors puis tandis qui dont soit avant après contre".split())


# phrases où l'introduction automatique répéterait le sujet ou le nom déjà présent : récrites à la main (22 décembre 2026)
SPECIAUX += [
    ("élaboré par les institutions \\cite{GHG_Corporate}", "élaboré par le \\cite{GHG_Corporate}"),
    # l'organisme, désormais nommé en toutes lettres, n'est pas répété dans la phrase (23 décembre 2026, 20 h 45)
    ("le {Système d'information sur les marchés agricoles} (\\emph{Agricultural Market Information System}, \\myind{AMIS}) a été lancé",
     "le \\cite{AMISLaunch2011}, ou \\myind{AMIS}, a été lancé"),
    (", comme l'explique le site officiel de l'\\cite{AMISLaunch2011}", ""),
    ("\\cite{ARCOMRapport2023} -- Autorité de régulation de la communication audiovisuelle et numérique, héritière des missions de la HADOPI depuis~2022 -- a enregistré",
     "\\cite{ARCOMRapport2023}, héritière des missions de la HADOPI depuis~2022, a enregistré"),
    ("Simon Kuznets, l'un des pères de la comptabilité nationale américaine, avertissait que le bien-être d'une nation ne pouvait guère se déduire d'une mesure du revenu national \\cite{Kuznets1934}",
     "\\cite{Kuznets1934}, l'un des pères de la comptabilité nationale américaine, avertissait que le bien-être d'une nation ne pouvait guère se déduire d'une mesure du revenu national"),
    ("l'approche par les capacités d'Amartya Sen, pour qui le développement consiste à élargir les possibilités réelles des personnes de mener la vie qu'elles ont des raisons de valoriser \\cite{Sen1993}",
     "l'approche par les capacités de \\cite{Sen1993}, pour qui le développement consiste à élargir les possibilités réelles des personnes de mener la vie qu'elles ont des raisons de valoriser"),
    ("que les projections du Conseil d'orientation des retraites mettent sous tension à long terme \\cite{COR2026}",
     "que les projections du \\cite{COR2026} mettent sous tension à long terme"),
    ("alors qu'elle l'évaluait en janvier 2024 entre 155 et 192~milliards de dollars par an \\cite{OCDE2024ImpactGMT}",
     "alors que l'\\cite{OCDE2024ImpactGMT} l'évaluait en janvier 2024 entre 155 et 192~milliards de dollars par an"),
    ("tandis que la Cour des comptes relevait en octobre 2026 que le plan avait été lancé sans étude d'impact préalable \\cite{CourComptes2026France2030}",
     "tandis que la \\cite{CourComptes2026France2030} relevait en octobre 2026 que le plan avait été lancé sans étude d'impact préalable"),
    ("la Cour des comptes a relevé en octobre 2026 que France 2030 avait été lancé sans étude d'impact préalable \\cite{CourComptes2026France2030}",
     "la \\cite{CourComptes2026France2030} a relevé en octobre 2026 que France 2030 avait été lancé sans étude d'impact préalable"),
    ("selon l'INSEE \\cite{INSEE2026ComptesNation}. L'INSEE estimait", "selon \\cite{INSEE2026ComptesNation}. L'INSEE estimait"),
    ("selon les comptes nationaux de 2025 \\cite{INSEE2026ComptesNation}", "selon les comptes nationaux de 2025 que présentent \\cite{INSEE2026ComptesNation}"),
    ("selon l'INSEE \\cite{Morello2025}", "selon \\cite{Morello2025}"),
    ("selon l'INSEE \\cite{INSEE2026NiveauVie2024}", "selon \\cite{INSEE2026NiveauVie2024}"),
    ("la Banque de France souligne que le nombre de défaillances doit être rapporté à une population d'entreprises qui ne cesse de croître \\cite{BDF2026Defaillances}",
     "\\cite{BDF2026Defaillances} soulignent, pour la Banque de France, que le nombre de défaillances doit être rapporté à une population d'entreprises qui ne cesse de croître"),
    ("selon son communiqué du lendemain \\cite{FMI2025Argentine}", "selon le communiqué publié le lendemain par le \\cite{FMI2025Argentine}"),
    ("L'accord de 2020 reconnaît lui-même qu'il n'existe pas \\og de définition univoque du cadre\\fg{} et laisse chaque branche définir ce qu'est un cadre selon ses propres critères \\cite{ANI2020Cadres}",
     "L'accord de 2020 conclu par les \\cite{ANI2020Cadres} reconnaît lui-même qu'il n'existe pas \\og de définition univoque du cadre\\fg{} et laisse chaque branche définir ce qu'est un cadre selon ses propres critères"),
    ("puis celle entre une plateforme de transport et un chauffeur en 2020, en relevant que le chauffeur intégrait un service organisé dont il ne fixait ni les tarifs ni les conditions \\cite{Cass2020Uber}",
     "puis, dans l'arrêt de la \\cite{Cass2020Uber}, celle entre une plateforme de transport et un chauffeur, en relevant que celui-ci intégrait un service organisé dont il ne fixait ni les tarifs ni les conditions"),
    ("le Conseil de l'Union européenne estime que plus de 28~millions de personnes travaillent dans l'Union via une plateforme \\cite{ConseilUE2027Plateformes}",
     "le \\cite{ConseilUE2027Plateformes} estime que plus de 28~millions de personnes travaillent dans l'Union via une plateforme"),
    ("selon une formule qui ajoute à l'inflation un facteur prédéfini et un terme de régularisation \\cite{CRE2026TURPE}, afin de financer",
     "selon une formule qui ajoute à l'inflation un facteur prédéfini et un terme de régularisation, comme l'indique la \\cite{CRE2026TURPE}, afin de financer"),
    ("selon une formule qui ajoute à l'inflation un facteur prédéfini et un terme de régularisation \\cite{CRE2026TURPE}.",
     "selon une formule qui ajoute à l'inflation un facteur prédéfini et un terme de régularisation, comme l'indique la \\cite{CRE2026TURPE}."),
    ("de 6 à 13~\\% selon les régions en 2024 \\cite{ART2025Bilan2024}", "de 6 à 13~\\% selon les régions en 2024, comme l'indique la \\cite{ART2025Bilan2024}"),
    ("selon un rapport du Sénat de mai 2026 \\cite{ViePublique2026Ferroviaire}", "selon un rapport du Sénat de mai 2026 que présente \\cite{ViePublique2026Ferroviaire}"),
    ("comme TikTok devait être prise en compte \\cite{AP2025Meta}", "comme TikTok devait être prise en compte, d'après la \\cite{AP2025Meta}"),
    ("son monopole sur la recherche en ligne \\cite{CRS2025Google}", "son monopole sur la recherche en ligne, comme le rappelle le \\cite{CRS2025Google}"),
    ("Le Royaume-Uni a désigné en octobre 2025 Apple et Google comme détenteurs d'un statut de marché stratégique pour leurs plateformes mobiles \\cite{CMA2025SMS}",
     "Au Royaume-Uni, la \\cite{CMA2025SMS} a désigné en octobre 2025 Apple et Google comme détenteurs d'un statut de marché stratégique pour leurs plateformes mobiles"),
    ("selon la cotation \\cite{NasdaqNQH2O2026}", "selon la cotation que relève \\cite{NasdaqNQH2O2026}"),
    ("selon l'enquête annuelle \\cite{HodesWeill2024}", "selon l'enquête annuelle de \\cite{HodesWeill2024}"),
    ("selon l'association des marchés financiers européens \\cite{AFME2026Snapshot}", "selon les données de l'association des marchés financiers européens que présente \\cite{AFME2026Snapshot}"),
    ("communiqué officiel de \\cite{AMFPremierVisa2019}", "communiqué officiel de l'\\cite{AMFPremierVisa2019}"),
    ("que les Nations unies ont révisées en mars 2025 \\cite{ONU2025SNA}", "que l'\\cite{ONU2025SNA} a révisées en mars 2025"),
    ("selon les estimations de la Banque de France \\cite{Svartzman2021BdF}", "selon les estimations de \\cite{Svartzman2021BdF} pour la Banque de France"),
    ("selon les projections du FMI \\cite{Euronews2026PIBHab}", "selon les projections du FMI que rapporte \\cite{Euronews2026PIBHab}"),
    ("selon le Conseil d'analyse économique \\cite{CAE2021Heritage}", "selon \\cite{CAE2021Heritage}, pour le Conseil d'analyse économique"),
    ("selon l'exposé d'une proposition de loi déposée au Sénat en 2025 \\cite{Senat2025PPL190}", "selon l'exposé d'une proposition de loi déposée en 2025 et publié par le \\cite{Senat2025PPL190}"),
    ("comme la France fin 2025 \\cite{INSEE2026IP2106}", "comme la France à la fin de 2025 selon l'\\cite{INSEE2026IP2106}"),
    ("soumis à des frictions de recherche \\cite{Nobel2010Communique}", "soumis à des frictions de recherche, comme le rappelle la \\cite{Nobel2010Communique}"),
    ("représente le chômage comme le résultat d'équilibre de flux permanents de créations et de destructions d'emplois \\cite{MortensenPissarides1994}",
     "représente le chômage, chez \\cite{MortensenPissarides1994}, comme le résultat d'équilibre de flux permanents de créations et de destructions d'emplois"),
    ("le Haut Conseil pour le climat estime que le rythme de baisse doit au moins doubler et dépasser 4~\\% par an en 2026-2028 \\cite{HCC2026RA}",
     "le \\cite{HCC2026RA} estime que le rythme de baisse doit au moins doubler et dépasser 4~\\% par an en 2026-2028"),
    ("selon la ministre des Armées \\cite{Vautrin2026Eurosatory}", "selon le \\cite{Vautrin2026Eurosatory}"),
    ("jusqu'à 2.5~SMIC, comme le CICE \\cite{IPP2026CICE}, voire au-delà", "jusqu'à 2.5~SMIC, comme le CICE qu'a évalué l'\\cite{IPP2026CICE}, voire au-delà"),
    ("à long terme selon son ampleur \\cite{Aiyar2023}", "à long terme selon son ampleur, comme l'estiment \\cite{Aiyar2023}"),
    ("à la fin d'octobre 2026 \\cite{Agefi2026Spread}", "à la fin d'octobre 2026, relevé par l'\\cite{Agefi2026Spread}"),
    ("plutôt que comme une rigidité \\cite{ToutelEurope2025Emploi}", "plutôt que comme une rigidité, ainsi que l'explique \\cite{ToutelEurope2025Emploi}"),
    ("comme le montre la base \\cite{OECDTiVA2021}", "comme le montre la base de l'\\cite{OECDTiVA2021}"),
    ("Le Mécanisme européen de stabilité dispose d'un capital de 709.4~milliards d'euros, dont 81.1~milliards versés, selon son \\cite{MES2026RapportAnnuel}",
     "Le \\cite{MES2026RapportAnnuel} dispose d'un capital de 709.4~milliards d'euros, dont 81.1~milliards versés"),
    ("Le FMI relève que les restructurations récentes", "Le \\cite{FMI2020Architecture} relève que les restructurations récentes"),
    ("n'a pas encore été utilisé, d'après son \\cite{FMI2020Architecture}", "n'avait alors pas encore été utilisé"),
    ("de l'année 2026, selon son \\cite{AFT2026Bulletin}", "de l'année 2026, selon l'\\cite{AFT2026Bulletin}"),
    ("chez les femmes comme chez les hommes \\cite{SPF2025Suicide}", "chez les femmes comme chez les hommes, d'après \\cite{SPF2025Suicide}"),
]
SPECIAUX_VUS = set()


def _auteur(bib, k):
    e = bib.ent.get(k) or {}
    return (e.get('author') or e.get('editor') or '').strip()


def _institution(a):
    return a.startswith('{') and a.endswith('}') and a.count('{') == 1


def _article(bib, k):
    a = _auteur(bib, k)
    if not _institution(a):
        return ''
    nom = a[1:-1]
    art = ARTICLES.get(nom)
    if art is None:
        raise KeyError(f'integration_cites : article inconnu pour l’auteur institutionnel « {nom} » ({k})')
    return art


def _loi(bib, k):
    e = bib.ent.get(k) or {}
    t = (e.get('title') or '').strip()
    m = re.match(r"Code ([^,]+), (articles?) (.+)$", t)
    if not m:
        return None
    code = 'code ' + m.group(1)
    if m.group(2) == 'articles':
        return f"aux termes des articles {m.group(3)} du {code} publiés par"
    return f"aux termes de l'article {m.group(3)} du {code} publié par"


# Auteurs dont le nom a été développé le 23 décembre 2026 (18 h 15 à 18 h 26) : le texte les nomme souvent par leur forme courte
FORMES = {'Banque centrale européenne': ['BCE'], 'Autorité des marchés financiers': ['AMF'], 'Organisation des Nations unies': ['Nations unies'], 'DARES': ['Dares'], 'ARCEP': ['Arcep'], 'Caisse des Dépôts': ['Caisse des dépôts'], 'Programme des Nations unies pour le développement': ['Programme des Nations Unies pour le développement']}
# sigles développés à 20 h 23 : le texte garde souvent le sigle, et la citation donne le nom complet
import noms_sigles as _ns
ARTICLES.update(_ns.ARTICLES)
FORMES.pop('DARES', None)
FORMES.pop('ARCEP', None)
for _n, _f in _ns._FORMES_DE.items():
    FORMES[_n] = FORMES.get(_n, []) + _f


def _formes(nom, apostrophes=False):
    L = FORMES.get(nom, []) + [nom]
    if apostrophes:
        return '(?:' + '|'.join(''.join("['’]" if c in "'’" else re.escape(c) for c in x) for x in L) + ')'
    return '(?:' + '|'.join(re.escape(x) for x in L) + ')'


# Tournure retenue pour chaque citation (« selon », « d'après », « comme l'indique »…) : gardée d'une construction à l'autre, pour qu'un
# ajout au début du cours ne change pas les phrases qui suivent.
import json as _json
import os as _os
F_TOURNURES = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'tournures_citations.json')
TOURNURES = _json.load(open(F_TOURNURES, encoding='utf-8')) if _os.path.exists(F_TOURNURES) else {}
VUES = {}


def _rang(k, n, contexte):
    cle = k + '|' + re.sub(r'\s+', ' ', contexte)[-80:]
    VUES[cle] = TOURNURES.get(cle, n % 4)
    return VUES[cle]


def garder_tournures():
    _json.dump({**TOURNURES, **VUES}, open(F_TOURNURES, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)


def _intro(bib, k, n, contexte):
    """Complément rédigé pour la clef k ; n sert à alterner les tournures."""
    a = _auteur(bib, k)
    if a == '{Légifrance}':
        loi = _loi(bib, k)
        phrase = re.split(r'(?<=[.!?])\s+(?=[A-ZÀ-Ý\\])', contexte)[-1]
        if loi and '(' not in loi and not re.search(r'\b(article|articles|code)\b', phrase, re.I):
            return loi + ' '
        return 'selon le texte publié par '
    art = _article(bib, k)
    pref = {'': '', "l'": "l'", 'la': 'la ', 'le': 'le ', 'les': 'les '}.get(art, art + ' ')
    e = bib.ent.get(k) or {}
    savant = (e.get('type') in ('article', 'book', 'incollection', 'inproceedings', 'phdthesis') and not _institution(a))
    modele = (INTROS_THEORIE if savant else INTROS)[_rang(k, n, contexte)]
    if art == 'les':
        modele = modele.replace("l'indique", "l'indiquent").replace("le rapporte", "le rapportent").replace("l'explique", "l'expliquent").replace("le montre", "le montrent")
    if art in ('le', 'les') and modele.startswith("d'après"):
        pass
    return modele.format(a=pref)


def _suspecte(avant, apres):
    """Citation posée en parenthèse : précédée d'un mot ordinaire, suivie d'une ponctuation ou de la fin."""
    if not re.match(r'\s*([,.;:)]|$|\\\\|\n)', apres):
        return False
    ligne = re.split(r'\n\s*\n|\\item|\\par\b|\\footnote\{', avant)[-1]
    if re.search(r'\\(begin|end|section|subsection|paragraph|textbf|label)\{[^}]*\}\s*$', ligne):
        return False
    nu = re.sub(r'\\(emph|textit|textbf|og|fg)\b\{?', '', ligne)
    nu = re.sub(r'[{}]', '', nu).rstrip()
    if not nu or not re.search(r'[\wÀ-ÿ%»0-9’\']$', nu):
        return False
    mots = nu.split()
    d = mots[-1]
    dl = d.lower().strip('«»')
    base = re.sub(r"^(l|d|qu)[’']", '', dl)
    if base in APPOSITION_DERNIER or dl in GOUVERNE or dl in INCISE or dl in APPOSITION or dl in APPOSITION_DERNIER or re.search(r"[’']$", d):
        return False
    if base not in LIEUX and (dl.endswith('ant') or (d[:1].isupper() and not d.isupper()) or re.search(r"(’|')[A-ZÀ-Ý][\wÀ-ÿ-]*$", d)):
        return False
    clause = re.split(r'[,.;:!?«»()]', nu)[-1].lower()
    # « selon l'\cite{Y} » plus haut dans la proposition gouverne une autre citation
    clause = re.sub(r"(selon|d’après|d'après|comme l[’']indique|comme le rapporte)\s+(l[’']|la |le |les )?\\cite\w+", ' ', clause)
    if re.search(r"(^|\s)(comme|selon|d’après|d'après)(\s|$)", clause):
        return False
    if re.search(r"(^|\s)(que(\s|$)|qu[’'])", clause) and re.sub(r"^(l|d|qu|s|n)[’']", '', dl) in VERBES_CITATION:
        return False
    # apposition : « le groupe de recherche X », « par le rapporteur X » (nom d'annonce parmi les derniers mots, précédé d'un déterminant)
    m4 = [w.lower().strip('«»') for w in mots[-5:]]
    for i_, w in enumerate(m4):
        if w in APPOSITION and i_ > 0 and re.match(r"^(le|la|les|l[’']\w*|du|des|un|une|son|sa|ses|leur|leurs|ce|cet|cette|au|aux)$", m4[i_ - 1]):
            return False
        if re.match(r"^l[’']", w) and w[2:] in APPOSITION:
            return False
    return True


def ic_institution(bib, k):
    return _institution(_auteur(bib, k))


_ART_AVANT = r"(?<![\w’'])(l['’]|L['’]|la |La |le |Le |les |Les |)"
_VERBE_SUJET = r"(?=\s+(?:a|ont|avait|avaient|y|n['’]|s['’]|est|était|estim\w+|relev\w+|relèv\w+|observ\w+|constat\w+|soulign\w+|indiqu\w+|prévoi\w+|prévoyai\w+|jug\w+|recens\w+|inflig\w+|infligeai\w+|examin\w+|fixe\w*|calcul\w+|ajout\w+|montr\w+|not\w+|rappel\w+|rapport\w+|annon\w+|évalu\w+|chiffr\w+|publi\w+|établi\w+|considèr\w+|conclu\w+|recommand\w+|préconis\w+|propos\w+|mesur\w+|compt\w+|dénombr\w+|mobilis\w+|compar\w+|décri\w+|défini\w+|regrett\w+|reconna\w+|affirm\w+|anticip\w+|attribu\w+|sanctionn\w+|lui|leur|en|même|lui-même)\b)"
_INCISE_K = r"\s*,?\s+(?:selon|d['’]après|comme (?:l['’]|le |la )\w+|ainsi que (?:l['’]|le |la )\w+|comme en \w+)\s+(?:l['’]|la |le |les )?\\cite\{%s\}"


def _redites(t, bib, journal, lieu):
    """« l'Autorité de la concurrence a sanctionné …, selon l'Autorité de la concurrence (2026) » : la phrase nomme déjà
    l'institution comme sujet ; l'année s'attache à cette mention et l'incise disparaît (remarque de l'auteur, 22/12/2026, 11 h 05)."""
    for m in list(re.finditer(r'\\cite\{([^},]+)\}', t)):
        k = m.group(1)
        a = _auteur(bib, k)
        if not _institution(a):
            continue
        nom = a[1:-1]
        if len(nom) < 3 or nom in ('Légifrance', 'Union européenne'):
            continue
        # le texte a pu changer depuis le relevé : on repart de la dernière occurrence de cette clef avec incise
        for mi in re.finditer(_INCISE_K % re.escape(k), t):
            debut = max([0] + [x.end() for x in re.finditer(r'(?<![A-Z])[.!?]\s+(?=[A-ZÀ-Ý\\])|\n\s*\n|\\item\b|\\begin\{\w+\}|\\noindent|[.?!]\}|\s;\s|\\label\{[^}]*\}', t[:mi.start()])])
            phrase = t[debut:mi.start()]
            forme = _formes(nom, True)
            if re.search(r"(?:[:;(]|\b(?:et|que|qui|mais|où|car|puis|or|donc))\s*$", phrase):
                continue   # incise en tête de proposition : « et, selon X, … »
            sujets = [x for x in re.finditer(_ART_AVANT + r'(' + forme + r')' + _VERBE_SUJET, phrase)]
            if not sujets:
                continue
            x = sujets[-1]
            av_ = phrase[:x.start()].rstrip()
            if '\\cite' in phrase[x.end():] or av_.endswith((' de', ' à', ' par', ' ou', ' pour', ' dans')) or (av_.endswith(' et') and not av_.endswith((', et', '; et'))):
                continue
            suite = t[mi.end():]
            corps = phrase[:x.start(2)] + '\\cite{' + k + '}' + phrase[x.end(2):]
            suite = re.sub(r"^,(?=\s+(?:par|de(?!\s+(?:sorte|façon|manière|même|plus))|d['’](?!autant|abord|ailleurs)|à|au|aux|du|dans|sur)\b)", '', suite)
            neuf = t[:debut] + corps + suite
            journal.append((lieu, 'redite', phrase[max(0, x.start() - 30):] + mi.group(0), corps[max(0, x.start() - 30):] + suite[:40]))
            t = neuf
            break
    return t


def integrer(t, bib, journal, lieu=''):
    if '\\cite' not in t:
        return t
    sortie, pos, n = [], 0, len(journal)
    for a_, b_ in SPECIAUX:
        if a_ in t:
            t = t.replace(a_, b_)
            SPECIAUX_VUS.add(a_)
            journal.append((lieu, 'spécial', a_[:80], b_[:80]))
    # redondance : « selon l'INSEE, … \cite{X} » devient « selon l'\cite{X}, … »
    for k_ in sorted(set(re.findall(r'\\cite\{([^},]+)\}', t))):
        nom_ = _auteur(bib, k_).strip('{}').split(' and ')[0].split(',')[0].strip()
        if not nom_ or len(nom_) < 3:
            continue
        motif = re.compile(r"(selon|d’après|d'après)(\s+)(l[’']|la |le |les )?" + _formes(nom_) + r"\b((?:[^.;!?]|\.(?=\d))*?)\s*\\cite\{" + re.escape(k_) + r"\}")
        m_ = motif.search(t)
        if m_ and '\\cite' not in m_.group(4):
            rempl = m_.group(1) + m_.group(2) + (m_.group(3) or '') + '\\cite{' + k_ + '}' + m_.group(4)
            journal.append((lieu, k_, m_.group(0)[:90], rempl[:90]))
            t = t[:m_.start()] + rempl + t[m_.end():]
    for m in CITE.finditer(t):
        if m.group(1):
            p, cles = 'p', m.group(1)
        else:
            p, cles = m.group(2), m.group(3)
        avant, apres = t[:m.start()], t[m.end():]
        k = cles.split(',')[0].strip()
        debut = m.start()
        mots_av = re.sub(r'[{}]', '', avant[-200:]).split()
        dernier = mots_av[-1].lower() if mots_av else ''
        mot_suiv = (re.match(r'\s*([\wÀ-ÿ’\']+)', apres) or [None, ''])[1].lower() if re.match(r'\s*[a-zà-ÿ]', apres) else ''
        art = None
        if p != 'p' and (dernier in LEGAL or dernier in DE_NOMS) and ic_institution(bib, k):
            try:
                art = _article(bib, k)
            except KeyError as ex:
                journal.append(('ERREUR', lieu, str(ex)))
                continue
        # « par la directive \cite{X} » : document juridique nommé juste avant la citation
        if p != 'p' and dernier in LEGAL and art is not None and re.match(r'\s*([,.;:)}]|--|$)', apres):
            pref = {'': '', "l'": "l'", 'la': 'la ', 'le': 'le ', 'les': 'les '}.get(art, art + ' ')
            nouveau = f" {LEGAL[dernier]} par {pref}\\cite{{{cles}}}"
            coupe = pos + re.search(r'\s*$', t[pos:debut]).start()
            journal.append((lieu, k, t[max(0, coupe - 90):coupe].replace('\n', ' '), nouveau))
            sortie.append(t[pos:coupe] + nouveau)
            pos = m.end(); n += 1
            continue
        # « les données \cite{X} suggèrent » : « les données de X »
        if p != 'p' and dernier in DE_NOMS and art is not None:
            nom0 = _auteur(bib, k).strip('{}')
            de = {'': ("d'" if re.match(r'[AEIOUYÉÈaeiouyéè]', nom0) else 'de '), "l'": "de l'", 'la': 'de la ', 'le': 'du ', 'les': 'des '}.get(art, "de " + art + ' ')
            nouveau = f" {de}\\cite{{{cles}}}"
            coupe = pos + re.search(r'\s*$', t[pos:debut]).start()
            journal.append((lieu, k, t[max(0, coupe - 90):coupe].replace('\n', ' '), nouveau))
            sortie.append(t[pos:coupe] + nouveau)
            pos = m.end(); n += 1
            continue
        milieu = False
        if p == 'p':
            pass
        elif _suspecte(avant, apres):
            pass
        elif mot_suiv in SUITE_INCISE and (re.search(r'\d', dernier) or dernier.strip('~') in FIN_CHIFFRE) and _suspecte(avant, ', ' + apres):
            milieu = True
        else:
            continue
        mm = re.search(r'\s*\(?\s*$', t[pos:debut])
        coupe = pos + mm.start() if mm else debut
        fin = m.end()
        mf = re.match(r'\s*\)', t[fin:])
        if p == 'p' and mf and t[pos:debut].rstrip().endswith('('):
            fin += mf.end()
        phrase = re.split(r'(?<=[.!?])\s+(?=[A-ZÀ-Ý\\])', t[:coupe])[-1]
        nom = _auteur(bib, k).strip('{}').split(' and ')[0].split(',')[0].strip()
        if p != 'p' and nom and len(nom) > 2 and re.search(r"(selon|d’après|d'après)\s+(l[’']|la |le |les )?" + _formes(nom), phrase):
            continue
        try:
            intro = _intro(bib, k, n, t[:coupe])
        except KeyError as ex:
            journal.append(('ERREUR', lieu, str(ex)))
            continue
        suite = t[fin:fin + 3]
        virgule_apres = '' if re.match(r'\s*([,.;:)}]|$|\\\\|\n)', suite) else ','
        prec = t[pos:coupe]
        sep = '' if prec.rstrip().endswith((',', ':')) or not prec.strip() else ','
        nouveau = f"{sep} {intro}\\cite{{{cles}}}{virgule_apres}"
        journal.append((lieu, k, t[max(0, coupe - 90):coupe].replace('\n', ' '), nouveau))
        sortie.append(t[pos:coupe] + nouveau)
        pos = fin
        n += 1
    sortie.append(t[pos:])
    t = _redites(''.join(sortie), bib, journal, lieu)
    import redites_main
    t = redites_main.appliquer(t, journal, lieu)
    for m in CITE.finditer(t):
        nu = re.sub(r'\\(emph|textit|textbf|og|fg)\b\{?|[{}]', '', re.split(r'\n\s*\n|\\item|\\par\b', t[:m.start()])[-1]).rstrip()
        w = (nu.split() or [''])[-1]
        wl = re.sub(r"^(l|d|qu|s|n)[’']", '', w.lower().strip('«»'))
        if not nu or w[-1:] in ".;:,!?(’'–-" or w.lower() in GOUVERNE or wl in VERBES_CITATION:
            continue
        ORPHELINES.append((lieu, m.group(3) or m.group(1), nu[-150:], t[m.end():m.end() + 60]))
    return t

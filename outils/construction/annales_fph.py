"""Fonction publique hospitalière : les huit sujets d'économie des sessions 2025 et 2026 (22 décembre 2026).

Directeur d'hôpital (concours « dh ») et directeur d'établissement sanitaire, social et médico-social (« d3s »).
Chaque épreuve reçoit ses documents (référence, lien vers la publication, résumé rédigé d'après le dossier) ; les
sujets internes portent leur mise en situation. Corrigés dans annales_reprise_fph.py.
"""
from annales_reelles import epreuve
import annales_resumes_longs as R

EXT, INT = 'Session {}, concours externe et concours Talents', 'Session {}, concours interne et troisième concours'

# ------------------------------------------------------------------ documents
COLIN = ('Colin, N., Landier, A., Mohnen, P. et Perrot, A. (2015). <em>Économie numérique</em>. Les notes du Conseil d’analyse économique, n° 26 (extrait).',
         'https://cae-eco.fr/static/pdf/cae-note026.pdf')
BARANES = ('Baranes, E. et Cosnita-Langlais, A. (2016). Les défis posés par l’économie numérique aux politiques de concurrence. <em>Annales des Mines – Réalités industrielles</em>, août 2016, 28–31 (extrait).',
           'https://www.annales.org/ri/2016/ri-aout-2016/RI-aout-2016-Baranes-Cosnita_Langlais.pdf')
DONNEES = ('Autorité de la concurrence et Bundeskartellamt (2016, 10 mai). <em>Droit de la concurrence et données</em> (extrait).',
           'https://www.autoritedelaconcurrence.fr/sites/default/files/2019-05/rapport-concurrence-donnees-vf-mai2016.pdf')
AFEC = ('Association française d’étude de la concurrence (2016, février). <em>Rapport sur l’économie numérique</em> (extrait).',
        'https://afec.asso.fr/rapport-sur-leconomie-numerique-de-lassociation-francaise-de-letude-de-la-concurrence/')
BELLEGO = ('Bellégo, C. et Mahieu, R. (2016). La place d’Internet dans la description et l’analyse de l’économie. Dans <em>L’économie française, édition 2016</em> (extrait). INSEE.',
           'https://www.insee.fr/fr/statistiques/fichier/2017586/ECOFRA16b_D1_internet.pdf')
TRESOR250 = ('Direction générale du Trésor (2019, novembre). <em>Plateformes numériques et concurrence</em>. Trésor-Éco, n° 250 (extrait).',
             'https://www.tresor.economie.gouv.fr/Articles/2019/11/26/tresor-eco-n-250-plateformes-numeriques-et-concurrence')
DMA = ('Vie publique (2024, 13 mai). <em>DMA : le règlement sur les marchés numériques veut mettre fin à la domination des géants du Net</em>.',
       'https://www.vie-publique.fr/eclairage/284907-dma-le-reglement-sur-les-marches-numeriques-ou-digital-markets-act')
CORIS = ('Coris, M., Piveteau, A., Gorry, P. et Montalban, M. (2021). Sécurité sanitaire sous dépendance. Une construction politique à repenser. <em>Revue de la régulation</em>, <em>29</em> (extrait).',
         'https://journals.openedition.org/regulation/20065')
JARAVEL = ('Jaravel, X. et Méjean, I. (2021, avril). <em>Quelle stratégie de résilience dans la mondialisation ?</em> Les notes du Conseil d’analyse économique, n° 64 (extrait).',
           'https://cae-eco.fr/static/pdf/cae-note064.pdf')
BOUET = ('Bouët, A., Guimbard, H., Mitaritonna, C., de Vaulchier, B. et Zheng, Y. (2025, juin). <em>Protectionnisme américain : les enjeux du 9 juillet 2025</em>. La Lettre du CEPII, n° 456.',
         'https://www.cepii.fr/PDF_PUB/lettre/2025/let456.pdf')
FONTAINE = ('Fontaine, F. et Rathelot, R. (2022, mars). <em>Le marché du travail français à l’épreuve de la crise sanitaire</em>. Les notes du Conseil d’analyse économique, n° 71.',
            'https://cae-eco.fr/static/pdf/cae-note071.pdf')
PLEIN = ('Vie publique (2025, 10 mars). <em>Marché du travail : comment atteindre le « plein emploi » ?</em>',
         'https://www.vie-publique.fr/en-bref/297571-marche-du-travail-comment-atteindre-le-plein-emploi')
INSEE34 = ('INSEE (2025, 11 février). <em>Au quatrième trimestre 2024, le taux de chômage est quasi stable (7,3 %) et le taux d’emploi se replie de 0,2 point (68,9 %)</em>. Informations rapides, n° 34.',
           'https://www.insee.fr/fr/statistiques/8351234')
ARTUS = ('Artus, P. (2017, 13 avril). <em>Il faut arrêter de dire que le marché du travail est rigide en France</em>. Natixis, Flash Économie, n° 481 (extrait).',
         'https://ses.ens-lyon.fr/actualites/rapports-etudes-et-4-pages/le-marche-du-travail-en-france-est-il-rigide-natixis-avril-2017')
CARROY = ('Carroy, A. et Thubin, C. (2025, 21 mars). <em>Dans quelle mesure les revenus financiers ont-ils soutenu le taux d’épargne en France ?</em> Banque de France, Bloc-notes Éco, n° 397.',
          'https://www.banque-france.fr/fr/publications-et-statistiques/publications/dans-quelle-mesure-les-revenus-financiers-ont-ils-soutenu-le-taux-depargne-en-france')
CENTRAL = ('Banque de France (2024). Le mécanisme de centralisation permet le financement de projets désignés comme prioritaires par l’État. Dans <em>L’épargne réglementée : rapport annuel 2023</em> (extrait).',
           'https://www.vie-publique.fr/files/rapport/pdf/294956.pdf')
FLASH = ('Doré Graslin, F. et Lindegaard, L. (2025, 6 juin). <em>Quels facteurs pourraient expliquer le taux d’épargne élevé en France ?</em> Direction générale du Trésor, Flash conjoncture France.',
         'https://www.tresor.economie.gouv.fr/Articles/2025/06/06/flash-conjoncture-france-quels-facteurs-pourraient-expliquer-le-taux-d-epargne-eleve-en-france')

RES = {
    'COLIN': [
        'Les auteurs partent des rendements croissants\u00a0: plus une entreprise numérique a de clients, plus son service est bon à prix égal, et plus elle en attire. Ce cercle tient aux effets de réseau, directs lorsque l’utilité dépend du nombre d’usagers du même côté, indirects lorsqu’elle dépend du nombre d’usagers de l’autre côté. Les technologies de l’information, en abaissant les coûts de transaction, ont multiplié les activités de ce type et les marchés bifaces, où une plateforme met en relation deux groupes d’utilisateurs.',
        'Ces marchés tendent donc vers la concentration, souvent résumée par la formule «\u00a0le gagnant rafle la mise\u00a0». Les positions acquises restent pourtant plus fragiles que dans les industries de réseau traditionnelles. Netscape a cédé la place à Internet Explorer, puis à Chrome\u00a0: les coûts d’entrée sont faibles, les utilisateurs changent vite de service et leur confiance peut se perdre.',
        'La domination d’une plateforme ne dit donc pas, à elle seule, que la concurrence est absente. Pour garder sa place, l’entreprise doit innover sans cesse et préserver la qualité du service. L’enjeu pour les pouvoirs publics est moins d’empêcher la concentration que de maintenir la possibilité d’une entrée, en surveillant les comportements qui verrouillent les utilisateurs.',
    ],
    'BARANES': [
        'L’article explique pourquoi les conclusions établies sur les marchés traditionnels ne se transposent pas aux plateformes. Un prix inférieur au coût, voire nul, d’un côté du marché n’y prouve pas une prédation, et une marge élevée de l’autre côté ne prouve pas un abus\u00a0: la structure des prix sert à attirer simultanément les deux groupes d’utilisateurs.',
        'Les outils du contrôle des concentrations en sortent modifiés. La fusion horizontale de deux plateformes peut accroître l’utilité des usagers en réunissant leurs réseaux, même si les principes habituels gardent leur valeur lorsque les services sont très substituables. Les fusions verticales présentent moins de risques d’éviction quand les externalités croisées sont fortes. La collusion est plus difficile à maintenir, parce qu’il faut coordonner les prix sur deux faces, comme l’a montré la presse italienne.',
        'La délimitation du marché pertinent, première étape de toute analyse, devient incertaine\u00a0: faut-il retenir un marché ou deux, et comment mesurer un pouvoir de marché quand le prix est nul\u00a0? Les auteurs invitent les autorités à étudier les modèles d’affaires et le rôle des données, plutôt qu’à appliquer mécaniquement des seuils de part de marché.',
    ],
    'DONNEES': [
        'Les deux autorités, française et allemande, examinent quand la détention de données confère un pouvoir de marché. Elles posent deux questions. La première porte sur la rareté\u00a0: une donnée est un bien non rival, que plusieurs entreprises peuvent collecter, mais certaines ne sont ni reproductibles ni disponibles auprès de courtiers. La seconde porte sur le volume et la variété nécessaires pour concurrencer l’entreprise en place.',
        'La réponse se donne au cas par cas. La valeur marginale d’une donnée supplémentaire reste à peu près constante pour des coordonnées, mais décroît au-delà d’un seuil lorsqu’il s’agit d’affiner une prédiction. Un nouvel entrant n’a donc pas toujours besoin d’autant de données que le leader, sauf si l’activité dépend de requêtes rares ou exige une mise à jour permanente.',
        'L’étude recense ensuite les stratégies d’éviction possibles\u00a0: refus d’accès à des données indispensables, accès discriminatoire, contrats d’exclusivité, ventes liées, utilisation croisée de bases constituées sur un autre marché. Les fusions entre détenteurs de grandes bases méritent une attention particulière, même lorsque leurs parts de marché sont modestes.',
    ],
    'AFEC': [
        'Le texte analyse la gratuité, fréquente sur les plateformes. Un service peut être offert sur une face du marché s’il est financé par l’autre\u00a0: le moteur de recherche est payé par les annonceurs, la réservation d’hôtels par les hôteliers. Le modèle «\u00a0freemium\u00a0» en est une variante, la version enrichie finançant la version de base. Cette répartition maximise le résultat global de la plateforme et amplifie les effets de réseau dont profitent les deux faces.',
        'La gratuité n’est donc pas suspecte par nature. L’association rappelle l’avis n° 14-A-18 rendu par l’Autorité de la concurrence dans l’affaire Bottin Cartographes contre Google\u00a0: un opérateur présent sur de nombreux marchés amortit mieux ses coûts et peut proposer un prix inférieur à celui de ses concurrents sans que ce prix soit prédateur. L’exclusivité acceptée par des consommateurs informés peut, elle aussi, améliorer le bien-être.',
        'Trois risques demeurent\u00a0: des prix prédateurs sur la face gratuite, des prix excessifs ou discriminatoires sur la face payante, et l’éviction de concurrents par des exclusivités ou des ventes liées. Les autorités doivent examiner l’effet d’une pratique sur l’ensemble de la plateforme, et non sur une seule de ses faces.',
    ],
    'BELLEGO': [
        'Internet devrait faire baisser les prix et les rapprocher les uns des autres, puisqu’il réduit les coûts de distribution et de comparaison. Les études donnent un résultat plus nuancé. Les prix en ligne sont plus bas pour les livres, les voitures neuves ou l’assurance dans plusieurs travaux américains, mais d’autres ne trouvent aucun écart, et les distributeurs présents sur les deux canaux y pratiquent souvent les mêmes prix.',
        'La dispersion des prix persiste aussi, même pour des biens identiques. Les auteurs en donnent trois raisons. Les vendeurs diffèrent par leur réputation et leurs conditions de vente. Les coûts de recherche restent élevés\u00a0: une étude sur les sites d’hôtels situe le coût médian à environ dix dollars par page de résultats. Enfin, certains vendeurs compliquent leur offre, attirent le client par un prix d’appel ou manipulent les avis en ligne.',
        'L’INSEE suit les prix des sites marchands dans son indice des prix à la consommation, mais les services gratuits n’y figurent pas, puisque l’indice ne couvre que des biens et services marchands. Le bénéfice que les consommateurs tirent de la gratuité échappe donc à la mesure du pouvoir d’achat.',
    ],
    'TRESOR250': [
        'La note de la Direction générale du Trésor décrit la place prise par quelques plateformes. Les marges des entreprises ont augmenté entre 2001 et 2014 dans vingt-six pays de l’OCDE, surtout dans les secteurs numériques, et l’activité se concentre sur des entreprises très productives. Les plateformes occupent souvent une position de passage obligé, soit entre leurs utilisateurs et des vendeurs tiers, soit entre leurs utilisateurs et des contenus.',
        'Le droit de la concurrence a déjà réagi. Google a été condamné par la Commission à trois amendes, de 2,42, 4,34 et 1,49\u00a0milliards d’euros, entre 2017 et 2019, et Facebook à 110\u00a0millions d’euros. Mais les procédures sont longues, les mesures conservatoires rares et les rachats de jeunes entreprises échappent aux seuils fondés sur le chiffre d’affaires, ce qui a conduit l’Allemagne et l’Autriche à retenir aussi la valeur de la transaction.',
        'Les auteurs proposent deux voies. La première renforce les moyens des autorités\u00a0: expertise sur les données, mesures d’urgence plus faciles, contrôle a posteriori de certains rachats. La seconde ajoute une régulation préventive et asymétrique, réservée aux plateformes structurantes, avec des obligations d’interopérabilité, de portabilité des données et de non-discrimination, à décider au niveau européen.',
    ],
    'DMA': [
        'L’article présente le règlement européen du 14\u00a0septembre 2022 sur les marchés numériques, dont les obligations s’imposent depuis le 6\u00a0mars 2024. Il répond à un constat\u00a0: plus de dix mille plateformes opèrent en Europe, dont neuf sur dix sont des petites et moyennes entreprises, mais quelques-unes captent l’essentiel de la valeur et contrôlent l’accès au marché.',
        'Le texte vise les «\u00a0contrôleurs d’accès\u00a0», désignés selon leur chiffre d’affaires, leur capitalisation et leur nombre d’utilisateurs dans dix catégories de services. La Commission en a retenu six le 6\u00a0septembre 2023\u00a0: Alphabet, Amazon, Apple, Meta, Microsoft et ByteDance. Une vingtaine d’obligations leur sont faites, comme l’interopérabilité des messageries, la désinstallation facile des applications ou l’interdiction de favoriser leurs propres services.',
        'La logique est celle d’une régulation a priori, distincte du droit de la concurrence, qui sanctionne après enquête. Les amendes peuvent atteindre 10\u00a0% du chiffre d’affaires mondial, 20\u00a0% en cas de récidive, et des mesures structurelles sont possibles après trois violations en huit ans.',
    ],
    'CORIS': [
        'Les auteurs discutent une évidence du débat de 2020\u00a0: relocaliser la production suffirait à garantir la sécurité sanitaire. Les pénuries de médicaments existaient bien avant la pandémie. Depuis 2015, 1\u00a0017 présentations ont été en rupture en France, soit 6,1\u00a0% en moyenne et jusqu’à 23,8\u00a0% pour les vaccins, avec une durée médiane de 194\u00a0jours.',
        'L’explication est industrielle. Depuis l’accord de 1995 sur la propriété intellectuelle, les grands laboratoires se concentrent sur leurs médicaments brevetés et confient les autres à des sous-traitants situés dans des pays à bas coûts. L’Union européenne dépend de la Chine et de l’Inde pour 60 à 80\u00a0% de ses principes actifs, contre 20\u00a0% il y a trente ans, et un seul composant manquant arrête toute la chaîne. Le rationnement du paracétamol, le 18\u00a0mars 2020, l’a rendu visible.',
        'Relocaliser ou améliorer la compétitivité ne règle pas la contradiction entre la recherche du moindre coût et la sécurité des patients. Les auteurs plaident pour un compromis entre industriels, pouvoirs publics, soignants et assurance maladie, qui fasse de la sécurité sanitaire un objectif de la politique industrielle, et voient dans la région l’une des échelles où le construire.',
    ],
    'JARAVEL': [
        'La note du Conseil d’analyse économique examine les arguments en faveur d’une plus grande autonomie. L’ouverture n’accroît pas nécessairement la volatilité d’une économie\u00a0: elle l’expose à des chocs étrangers, mais lui permet aussi de compenser un choc national. Il n’existe pas de relation stable entre le degré d’ouverture et l’instabilité du PIB, et une politique de relocalisation générale coûterait cher au consommateur.',
        'La vulnérabilité est réelle mais limitée. Sur environ dix mille produits, les auteurs en repèrent 644 dont l’approvisionnement vient surtout de l’extérieur de l’Union et dépend de quelques pays. Ils ne pèsent que 4\u00a0% des importations en valeur, et la chimie et la pharmacie y sont très présentes.',
        'La stratégie proposée comporte trois axes\u00a0: diversifier les fournisseurs, d’abord en Europe\u00a0; stocker les produits à faible valeur ajoutée quand la diversification est impossible\u00a0; soutenir l’innovation pour produire en France ceux qui se situent à la frontière technologique. Une politique mal ciblée serait coûteuse et passerait aux yeux des partenaires pour un protectionnisme déguisé.',
    ],
    'BOUET': [
        'La lettre du CEPII mesure les droits de douane américains décidés au premier semestre 2025. Leur niveau moyen est passé de 5\u00a0% en janvier à plus de 20\u00a0% après le «\u00a0jour de la libération\u00a0» du 2\u00a0avril, avant de redescendre à 16,1\u00a0% fin mai. La «\u00a0pause\u00a0» du 9\u00a0avril n’en est donc pas une\u00a0: les produits français sont taxés à 13\u00a0% en moyenne, contre 3\u00a0% auparavant.',
        'Le modèle MIRAGE compare deux scénarios à une situation sans mesure nouvelle, à l’horizon 2040. Les États-Unis et la Chine perdraient de l’ordre de 1\u00a0% de PIB, le Mexique davantage. La France perdrait 0,3\u00a0% si les droits du 2\u00a0avril étaient appliqués, 0,1\u00a0% avec la pause. L’Allemagne, plus exposée par son automobile, perdrait 0,9\u00a0% dans le premier cas.',
        'Les effets sont concentrés. En France, la valeur ajoutée des équipements de transport reculerait de 14,1\u00a0% dans le premier scénario et de 4,4\u00a0% dans le second. Les États-Unis connaîtraient une réindustrialisation modérée, au prix d’un recul de l’agriculture, de l’énergie et des services. Les auteurs jugent un retour au monde d’avant peu probable.',
    ],
    'FONTAINE': [
        'Le marché du travail français a bien résisté à la crise de 2020\u00a0: au troisième trimestre 2021, la part des actifs dépassait d’un point son niveau de 2019, avec de forts écarts entre secteurs, l’hébergement-restauration restant très affecté quand la santé progressait. La situation ressemble à celle d’avant\u00a0: des difficultés de recrutement coexistent avec un chômage élevé.',
        'La note mesure la part de ce chômage due à l’inadéquation entre offre et demande de travail. Égaliser les tensions entre territoires n’augmenterait l’emploi que de 2\u00a0%, et entre métiers de 6 à 7\u00a0%. En combinant les deux, le chômage passerait au plus de 8,1 à 6,9\u00a0%. La formation doit donc viser les moins qualifiés plutôt que s’étendre. L’apprentissage, porté à plus de 710\u00a0000 contrats en 2021, a surtout profité aux diplômés du supérieur (+\u00a0188\u00a0% au niveau bac + 3 et plus, contre + 17\u00a0% au niveau CAP).',
        'La piste jugée la plus prometteuse est l’aide au recrutement des petites entreprises, qui manquent d’information sur les candidats. Les auteurs proposent aussi des tests de compétences certifiés, l’intégration de l’activité partielle, qui a coûté environ 35\u00a0milliards d’euros, dans un bonus-malus élargi, et des baisses de charges ciblées et temporaires en temps de crise.',
    ],
    'PLEIN': [
        'L’article résume une étude du Conseil d’analyse économique parue le 4\u00a0mars 2025. Sur cinquante-cinq ans, l’écart de la France avec ses voisins ne vient pas de la durée du travail de ceux qui ont un emploi, mais du nombre de personnes en emploi. Il manque environ cent heures travaillées par habitant et par an par rapport à l’Allemagne et au Royaume-Uni, et trois cents par rapport aux États-Unis.',
        'Deux groupes expliquent ce retard. Deux ans après une sortie d’études à 18\u00a0ans, le taux d’emploi des jeunes Français est inférieur de 15\u00a0points à celui des Allemands et de 30\u00a0points à celui des Britanniques. Le taux d’emploi des 55-59\u00a0ans est comparable à celui des voisins, mais celui des 60-64\u00a0ans, remonté grâce aux réformes des retraites, reste faible.',
        'L’étude relève enfin deux signaux préoccupants\u00a0: la contribution de l’emploi des femmes à la hausse des heures travaillées s’essouffle, et l’emploi des non-qualifiés recule. Elle demande de faire des jeunes sans emploi ni formation une priorité et de revoir l’organisation des parcours éducatifs.',
    ],
    'INSEE34': [
        'Au quatrième trimestre 2024, la France hors Mayotte compte 2,3\u00a0millions de chômeurs au sens du Bureau international du travail, soit 63\u00a0000 de moins qu’au trimestre précédent. Le taux de chômage s’établit à 7,3\u00a0% de la population active, proche de son point bas de 7,1\u00a0% atteint fin 2022 et début 2023, et 3,2\u00a0points au-dessous du pic de la mi-2015.',
        'La moyenne cache de forts écarts. Le taux de chômage des 15-24\u00a0ans atteint 19,0\u00a0%, celui des 25-49\u00a0ans 6,5\u00a0% et celui des 50\u00a0ans ou plus 4,8\u00a0%. Celui des femmes (7,1\u00a0%) est un peu inférieur à celui des hommes (7,5\u00a0%). Le taux d’emploi des 15-64\u00a0ans recule de 0,2\u00a0point, à 68,9\u00a0%\u00a0: la stabilité du chômage s’accompagne donc d’une participation un peu plus faible.',
    ],
    'ARTUS': [
        'Patrick Artus conteste une idée répandue. Le marché du travail français est rigide en moyenne, parce que les trois quarts des salariés disposent d’un contrat à durée indéterminée très protégé. Il est au contraire très flexible à la marge\u00a0: les entreprises ajustent leurs effectifs par les contrats courts et l’intérim, et les emplois nouveaux prennent surtout la forme de contrats très courts, de temps partiels ou de travail indépendant.',
        'Le problème n’est donc pas la rigidité, mais la dualité\u00a0: une partie des actifs supporte seule les variations de l’activité.',
    ],
    'CARROY': [
        'Le taux d’épargne des ménages français reste supérieur de plus de trois points à son niveau d’avant la crise sanitaire. Les auteures de la Banque de France expliquent sa hausse de 1,5\u00a0point entre le début de 2023 et la fin de 2024 par la composition du revenu. Les revenus du patrimoine ont augmenté de 17,1\u00a0% en 2023, contre 8,0\u00a0% pour l’ensemble du revenu disponible, et leur part est passée de 21 à 23\u00a0%.',
        'Or ces revenus sont davantage épargnés que les salaires. Ils vont à des ménages aisés, dont la propension à consommer est plus faible, et une partie des intérêts reste placée sur les livrets ou les contrats d’assurance-vie. Un point de plus de revenus du patrimoine dans le revenu élève le taux d’épargne d’environ 0,4\u00a0point, ce qui rend compte de près de la moitié de la hausse observée.',
        'Le mouvement devait s’inverser avec la baisse des taux d’intérêt et la progression des salaires réels, plus favorable à la consommation. Le niveau de l’épargne dépend donc autant de qui reçoit le revenu que de la confiance des ménages.',
    ],
    'CENTRAL': [
        'L’extrait décrit le circuit de l’épargne réglementée. Les banques transfèrent au Fonds d’épargne, géré par la Caisse des Dépôts, 59,5\u00a0% des sommes déposées sur les livrets A et de développement durable, et 50\u00a0% de celles du livret d’épargne populaire. L’encours ainsi centralisé atteignait 370,8\u00a0milliards d’euros fin 2023, en hausse de 14\u00a0%.',
        'Ces dépôts à vue sont transformés en prêts de très long terme. Les prêts représentaient 201,7\u00a0milliards d’euros, soit la moitié de l’actif du Fonds contre 72\u00a0% en 2016, le reste étant placé en actifs financiers pour garantir la liquidité. En 2023, 16,1\u00a0milliards de nouveaux prêts ont été accordés, dont 12,6\u00a0milliards au logement social et 3,5\u00a0milliards au secteur public local, dont les offres sont indexées sur le taux du livret A majoré de 0,40 à 1,30\u00a0point.',
        'Le secteur médico-social a reçu 306\u00a0millions d’euros, en baisse de 37\u00a0%. Les prêts contribuant à la transformation écologique atteignent 10,8\u00a0milliards, dont 2,8\u00a0milliards pour le secteur public local, notamment la rénovation des bâtiments.',
    ],
    'FLASH': [
        'La Direction générale du Trésor recense les causes du niveau élevé de l’épargne. Le taux d’épargne, stable entre 14 et 15\u00a0% depuis les années 1990, a atteint 18,2\u00a0% en 2024 et 18,8\u00a0% au premier trimestre 2025. Le premier facteur est le lissage\u00a0: après une hausse d’un point du revenu réel, la consommation n’augmente que de 0,54\u00a0point au bout d’un an. Or le pouvoir d’achat a progressé de 2,5\u00a0% en 2024.',
        'La composition du revenu joue aussi, les revenus de la propriété allant aux ménages qui consomment le moins. L’inflation a enfin modifié les comportements\u00a0: les ménages reconstituent la valeur réelle de leurs avoirs, épargnent par précaution et surestiment la hausse des prix, qu’ils percevaient à 13,9\u00a0% au premier trimestre 2025 alors qu’elle était de 2,3\u00a0%.',
        'Ces facteurs devaient se dissiper progressivement, à mesure que l’inflation se normalise, que le crédit à la consommation devient moins cher et que les revenus salariaux et les prestations sociales prennent le relais des revenus du patrimoine.',
    ],
}

# identifiant du corrigé -> (concours, année, suffixe, type, étiquette, titre, thèmes, documents)
SUJETS = [
    ('dh', 2026, '-externe', 'dossier', EXT, 'Dans quelle mesure la montée des politiques protectionnistes constitue-t-elle un risque économique pour la croissance et le bien-être, '
     'ou peut-elle au contraire répondre à certaines limites du libre-échange et de la mondialisation ?', 'international croissance', ['CORIS', 'JARAVEL', 'BOUET']),
    ('dh', 2026, '-interne', 'note', INT, 'Protectionnisme, sécurité d’approvisionnement et trajectoire financière de l’hôpital', 'international etat', ['CORIS', 'JARAVEL', 'BOUET']),
    ('dh', 2025, '-externe', 'dossier', EXT, 'Numérique et concurrence', 'numerique marches', ['COLIN', 'BARANES', 'DONNEES', 'AFEC', 'BELLEGO', 'TRESOR250', 'DMA']),
    ('dh', 2025, '-interne', 'note', INT, 'L’essor de l’économie numérique et la concurrence', 'numerique marches', ['COLIN', 'BARANES', 'DONNEES', 'TRESOR250', 'DMA']),
    ('d3s', 2026, '-externe', 'dossier', EXT, 'Faut-il soutenir l’épargne des ménages en France ?', 'monnaie croissance', ['CARROY', 'CENTRAL', 'FLASH']),
    ('d3s', 2026, '-interne', 'note', INT, 'L’épargne des ménages et le financement du secteur hospitalier', 'monnaie etat', ['CARROY', 'CENTRAL', 'FLASH']),
    ('d3s', 2025, '-externe', 'dossier', EXT, 'Le chômage en France est-il réellement contrôlable ou seulement régulable ?', 'travail', ['FONTAINE', 'PLEIN', 'INSEE34', 'ARTUS']),
    ('d3s', 2025, '-interne', 'note', INT, 'Améliorer l’insertion professionnelle et l’accès durable à l’emploi', 'travail', ['FONTAINE', 'PLEIN', 'INSEE34', 'ARTUS']),
]

MISES = {
    'dh-officiel-2025-interne': [
        'Dans le cadre d’une collaboration associant les directions fonctionnelles de gestion financière et de système d’information, votre Directeur vous demande de rédiger une note opérationnelle sur les liens entre l’essor de l’économie numérique et la concurrence.',
        'En effet, votre structure est en forte interaction avec les firmes du secteur numérique. Elle dépend ainsi de bases de données et de logiciels médicaux. Par ailleurs, l’activité administrative et médicale repose sur un réseau informatique, un système d’exploitation, etc. Les comportements des acteurs du numérique peuvent donc avoir des conséquences lourdes sur le plan budgétaire pour la structure hospitalière.',
        'Vous ferez un bilan des principaux effets positifs ou négatifs que peuvent créer les entreprises du secteur numérique sur la concurrence. Par la suite, vous examinerez en quoi les outils traditionnels d’analyse concurrentielle devraient être repensés afin de permettre une meilleure régulation des marchés et secteurs concernés.',
    ],
    'dh-officiel-2026-interne': [
        'Dans le cadre d’une collaboration associant la direction des achats et la direction de la stratégie, votre Directeur vous demande de rédiger une note opérationnelle sur les effets de la montée des politiques protectionnistes et des tensions commerciales internationales sur la sécurité d’approvisionnement et la trajectoire financière de votre établissement hospitalier.',
        'En effet, l’hôpital public évolue dans un environnement marqué par\u00a0: une hausse des mesures protectionnistes (droits de douane, restrictions d’exportations, préférence nationale, normes techniques)\u00a0; une intensification des tensions géopolitiques et commerciales\u00a0; une fragilisation des chaînes de valeur mondiales, révélant des risques de pénuries sur certains produits essentiels\u00a0; une dépendance accrue à des zones de production concentrées (notamment pour les médicaments, principes actifs et dispositifs médicaux)\u00a0; et une recherche croissante de souveraineté sanitaire et de résilience des systèmes de santé.',
        'Dans ce contexte, les établissements hospitaliers peuvent être directement affectés par ces évolutions, notamment à travers la hausse des prix d’achat, l’instabilité des approvisionnements, l’augmentation des ruptures de stock, la nécessité de constituer des stocks stratégiques, ou encore l’obligation de revoir les stratégies de marchés publics et de gestion des risques fournisseurs.',
    ],
    'd3s-officiel-2025-interne': [
        'Vous êtes adjoint(e) à la direction des études et de la prospective du Ministère du Travail. Face aux défis persistants du marché du travail français, notamment le taux d’emploi des jeunes et des seniors, la précarisation de certaines catégories de travailleurs et l’évolution des formes d’emploi, votre ministère doit réfléchir à des propositions de réformes pour favoriser l’emploi et assurer une meilleure adaptation aux transformations économiques.',
        'Avant son rendez-vous avec la direction du budget, votre directeur(trice) souhaite disposer d’éléments pour justifier des mesures visant à améliorer l’insertion professionnelle et l’accès durable à l’emploi.',
        'Pour ce faire, vous vous appuierez sur vos connaissances ainsi que sur les documents suivants afin de rédiger une note opérationnelle. Celle-ci devra comporter une analyse des défis actuels du marché du travail en France, en mobilisant les approches théoriques du marché de l’emploi. Vous mettrez en perspective ces analyses avec les principales réformes mises en place ces dernières années en France, en identifiant leurs effets et en proposant des pistes d’évolution adaptées aux enjeux contemporains.',
    ],
    'd3s-officiel-2026-interne': [
        'Dans le cadre d’une collaboration associant la direction des finances et la direction de la stratégie, votre Directeur vous demande de rédiger une note opérationnelle sur les liens entre l’épargne des ménages en France et le financement du secteur hospitalier.',
        'Vous ferez un bilan des principaux effets (positifs et négatifs) que peut produire l’épargne des ménages en France sur le financement et le fonctionnement économique des hôpitaux.',
    ],
}


def _docs(noms):
    g = globals()
    alias = {'CORIS': CORIS, 'JARAVEL': JARAVEL, 'BOUET': BOUET, 'COLIN': COLIN, 'BARANES': BARANES, 'DONNEES': DONNEES, 'AFEC': AFEC, 'BELLEGO': BELLEGO,
             'TRESOR250': TRESOR250, 'DMA': DMA, 'FONTAINE': FONTAINE, 'PLEIN': PLEIN, 'INSEE34': INSEE34, 'ARTUS': ARTUS, 'CARROY': CARROY, 'CENTRAL': CENTRAL, 'FLASH': FLASH}
    return [{'k': i, 'ref': alias[n][0], 'lien': alias[n][1], 'ouvert': False, 'html': '', 'resume': ''} for i, n in enumerate(noms, 1)]


def epreuves():
    for conc, an, suf, typ, lab, titre, th, docs in SUJETS:
        e = epreuve(conc, an, [{'titre': titre, 'themes': th}], type_=typ, duree=4, coef='4 (majeure) ou 2 (mineure)', label=lab.format(an), suffixe=suf)
        e['documents'] = _docs(docs)
        for i, n in enumerate(docs, 1):
            R.RESUMES_DOC[f"{e['id']}#{i}"] = RES[n]
        if e['id'] in MISES:
            e['mise'] = MISES[e['id']]
            e['consigne'] = list(MISES[e['id']])
        yield e

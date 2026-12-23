"""Lot C3 : corrigés DGCCRF (économie) renforcés."""
from annales_renfort import R
from annales_reprise import REPRISE

def D(debut, pref='dgccrf|'):
    c = [x for x in REPRISE if x.startswith(pref + debut)]
    assert len(c) == 1, debut
    return c[0]

R(D('lefficacite de la politique monetaire'),
  "La transmission de la politique monétaire diffère en outre selon les pays,",
  "Les situations divergent : l’inflation de la zone euro atteint 4,0 % en octobre 2026, selon Eurostat (2026), avec de forts écarts entre pays. La transmission de la politique monétaire diffère en outre selon les pays,",
  ['Eurostat2026IPCHOct'])
R(D('les inegalites sont elles un obstacle'),
  "Longtemps, les économistes ont considéré qu’il fallait choisir entre l’efficacité et l’égalité,",
  "La redistribution corrige une part importante de ces écarts : le taux de pauvreté reste néanmoins de 15,4 % en 2023, selon les mêmes auteurs. Longtemps, les économistes ont considéré qu’il fallait choisir entre l’efficacité et l’égalité,")
R(D('le low cost'),
  "Ses marges unitaires sont faibles, ce qui interroge sa solidité face aux chocs et à l’imitation.",
  "Ses marges unitaires sont faibles, alors que le taux de marge moyen des sociétés non financières atteint 32,2 % de leur valeur ajoutée en 2025 selon Eguienta et al. (2026), ce qui interroge sa solidité face aux chocs et à l’imitation.",
  ['INSEE2026ComptesNation'])
R(D('emmanuel macron met la valeur travail'),
  "Le modèle de redistribution à la française repose sur un niveau élevé de prélèvements obligatoires,",
  "Le modèle de redistribution à la française repose sur un niveau élevé de prélèvements obligatoires, 45,3 % du PIB en 2024 selon Eurostat (2025),",
  ['Eurostat2025Tax'])
R(D('emmanuel macron met la valeur travail'),
  "surtout lorsque les entreprises peinent à recruter.",
  "surtout lorsque les entreprises peinent à recruter : elles déclarent environ 435 800 emplois vacants au premier trimestre 2026, selon la Direction de l’animation de la recherche, des études et des statistiques (2026).",
  ['DARES2026Vacancies'])
R(D('emmanuel macron met la valeur travail'),
  "alors même que les contrats courts dominent les embauches.",
  "alors même que les contrats courts dominent les embauches : sur 45,9 millions de contrats signés en 2024 dans le secteur privé, on ne compte que 4,2 millions de CDI, selon l’INSEE (2025).",
  ['INSEE2025Embauches'])
R(D('limmigration profite t elle'),
  "La troisième tient à l’adéquation aux besoins :",
  "La troisième tient à l’adéquation aux besoins, dans un pays où les entreprises déclarent environ 435 800 emplois vacants au premier trimestre 2026 selon la Direction de l’animation de la recherche, des études et des statistiques (2026) :",
  ['DARES2026Vacancies'])
R(D('la regulation des geants du numerique'),
  "Cunningham et al. (2021) montrent que certaines acquisitions visent à supprimer des projets concurrents.",
  "Cunningham et al. (2021) montrent que certaines acquisitions visent à supprimer des projets concurrents, et les géants du numérique ont racheté quatre-vingt-dix sociétés en 2016, contre dix-huit en 2000, selon Hyppolite et Michon (2018).",
  ['HyppoliteMichon2018'])
R(D('leconomie sociale et solidaire'),
  "L’ESS reste concentrée dans quelques secteurs, surtout de services aux personnes,",
  "L’ESS reste concentrée dans quelques secteurs, surtout de services aux personnes, alors que les grandes entreprises et les entreprises de taille intermédiaire produisent 58 % de la valeur ajoutée des entreprises françaises, selon l’INSEE (2025),",
  ['INSEE2025Entreprises'])
R(D('lexistence dentreprises publiques'),
  "Les secteurs stratégiques, comme l’énergie nucléaire ou la défense, engagent la sécurité nationale,",
  "Les secteurs stratégiques, comme l’énergie nucléaire ou la défense, dont le budget atteint 63 milliards d’euros en 2027 selon Vie publique (2026), engagent la sécurité nationale,",
  ['ViePublique2026LPM'])
R(D('lexistence dentreprises publiques'),
  "La compatibilité dépend surtout du poids des entreprises publiques.",
  "La compatibilité dépend surtout du poids des entreprises publiques, faible en France au regard des 5,2 millions d’entreprises recensées par l’INSEE (2025).")
R(D('le protectionnisme economique'),
  "Les économies d’Asie de l’Est ont de même combiné protection sélective, discipline des exportations et politique industrielle.",
  "Les économies d’Asie de l’Est ont de même combiné protection sélective, discipline des exportations et politique industrielle, et les aides publiques aux entreprises atteignent encore 211 milliards d’euros en France en 2023, selon le Sénat (2025).",
  ['Senat2025AidesEntreprises'])
R(D('le protectionnisme economique'),
  "L’escalade réduit les échanges,",
  "L’épisode récent l’a confirmé : le droit de douane moyen des États-Unis est remonté entre 18 et 20 % en 2025, selon la Banque de France (2025). L’escalade réduit les échanges,")
R(D('leconomie circulaire'),
  "L’économie circulaire crée de nouvelles activités,",
  "L’économie circulaire crée de nouvelles activités, dans un pays dont l’empreinte carbone atteint encore 571 millions de tonnes en 2025 selon Grenier et al. (2026),",
  ['INSEE2026Empreinte'])
R(D('leconomie circulaire'),
  "c’est l’effet rebond.",
  "c’est l’effet rebond. Le prix du carbone vise à le contenir : la valeur tutélaire du carbone retenue en France atteint 256 euros la tonne, selon Sequeira et Reynès (2025).",
  ['SequeiraReynes2025'])
R(D('la guerre commerciale sino americaine'),
  "La rivalité technologique et sécuritaire fait",
  "La Chine a d’ailleurs dégagé en 2025 un excédent commercial record d’environ 1 190 milliards de dollars, selon Reuters (2026b). La rivalité technologique et sécuritaire fait",
  ['Reuters2026Chine@b', 'Reuters2026Treve@a'])
R(D('la guerre commerciale sino americaine'),
  "prolongée jusqu’au 10 janvier 2027 selon Reuters (2026).",
  "prolongée jusqu’au 10 janvier 2027 selon Reuters (2026a).")
R(D('prelevements obligatoires et redistribution'),
  "Les cotisations sociales, qui représentent une part importante des prélèvements,",
  "Les cotisations sociales, qui représentent 48,7 % des recettes de la sécurité sociale en 2025 selon le Sénat, commission des finances (2026),",
  ['Senat2026PLACSS'])
R(D('intelligence artificielle et marche du travail'),
  "et l’histoire ne l’a jamais confirmée à l’échelle de l’économie entière.",
  "et l’histoire ne l’a jamais confirmée à l’échelle de l’économie entière, alors même que le tertiaire, qui regroupe les tâches les plus exposées, rassemble désormais 76,6 % des emplois en France selon l’INSEE (2025).",
  ['INSEE2025EmploiSecteurs'])

# --- DGCCRF, gestion ---
def G(debut):
    return D(debut, 'dgccrf-gea|')

R(D('prelevements obligatoires et redistribution'),
  "Mirrlees (1971) montre cependant",
  "En France, une fois les services publics pris en compte, 56 % des personnes reçoivent plus qu’elles ne versent, selon l’INSEE (2026). Mirrlees (1971) montre cependant")
R(G('forces et faiblesses de lorganisation taylorienne'),
  "Elle rend la production prévisible et contrôlable,",
  "Gordon (2016) relève que la productivité horaire du travail américain a progressé de 2,8 % par an entre 1920 et 1970, au moment où ces méthodes se diffusaient dans l’industrie. Elle rend la production prévisible et contrôlable,",
  ['Gordon2016'])
R(G('le role de lautofinancement'),
  "S’en tenir à l’autofinancement reviendrait alors",
  "Lé et Vinas (2020) estiment ainsi que les bénéfices mis en réserve financent 20 à 30 % des petits investissements en France, une part qui décroît fortement pour les grandes entreprises et les gros investissements. S’en tenir à l’autofinancement reviendrait alors",
  ['LeVinas2020'])
R(G('rse et performance financiere'),
  "qui synthétise les résultats de 52 études,",
  "qui synthétise les résultats de 52 études et 33 878 observations,")
R(G('la strategie des entreprises face a la reglementation'),
  "Elles peuvent se limiter à une conformité minimale, au moindre coût,",
  "Elles peuvent se limiter à une conformité minimale, au moindre coût, au risque de sanctions qui atteignent, pour une violation du règlement sur la protection des données, 20 millions d’euros ou 4 % du chiffre d’affaires mondial, selon la Commission nationale de l’informatique et des libertés (2023),",
  ['CNIL2023'])
R(G('la gestion des stocks'),
  "Elles ont diversifié leurs fournisseurs, pour ne plus dépendre d’une seule source,",
  "Elles ont diversifié leurs fournisseurs, pour ne plus dépendre d’une seule source, leçon déjà tirée de la catastrophe de Fukushima en 2011, qui avait arrêté des usines de Toyota, Nissan et Honda faute de composants produits dans la région, comme le rappellent Brulhart et Favoreu (2016),",
  ['Brulhart2016'])

"""Lot C3 : corrigés CFP renforcés (questions courtes : un chiffre sourcé ajouté dans l'introduction)."""
from annales_renfort import R, k

C = lambda t: k('cfp', t)

R(C('Techniques quantitatives élémentaires. Valeur, volume et indices'),
  "un indice de 108 signale une hausse de 8 % depuis la base.",
  "un indice de 108 signale une hausse de 8 % depuis la base. L’écart entre valeur et volume est sensible en période d’inflation : les prix à la consommation ont progressé de 2,8 % sur un an au dernier mois connu, selon l’INSEE (2026).",
  ['INSEE2026TableauBord', 'INSEE2026ComptesNation'])
R(C('Croissance, capital et progrès technique. Les sources de la croissance économique'),
  "que mesure la productivité globale des facteurs.",
  "que mesure la productivité globale des facteurs. En France, le PIB n’a progressé que de 0,8 % en volume en 2025, après 1,5 % en 2024, selon Eguienta et al. (2026).",
  ['INSEE2026ComptesNation'])
R(C('Organisation du travail et croissance. Forces et faiblesses de l’organisation taylorienne du travail'),
  "et de l’exécution, confiée aux ouvriers, rémunérés au rendement.",
  "et de l’exécution, confiée aux ouvriers, rémunérés au rendement. Le modèle a reculé avec la tertiarisation : l’industrie ne regroupe plus que 12,6 % des personnes en emploi en 2024, contre 76,6 % pour le tertiaire, selon l’INSEE (2025).",
  ['INSEE2025EmploiSecteurs'])
R(C('Techniques quantitatives élémentaires. La mesure des inégalités de revenus'),
  "à celui au-dessous duquel se situent les 10 % les plus modestes.",
  "à celui au-dessous duquel se situent les 10 % les plus modestes. Le taux de pauvreté, part des personnes dont le niveau de vie est inférieur à 60 % du niveau de vie médian, atteint 15,4 % en 2023, selon Rieg et Rousset (2025).",
  [])
R(C('Monnaie et financement de l’économie. La monnaie et sa création'),
  "les billets et les pièces n’en représentant qu’une faible part.",
  "les billets et les pièces n’en représentant qu’une faible part, même si les espèces servent encore à régler 43 % des achats en magasin en France en 2024, selon Bacos et al. (2025).",
  ['BDF2025Paiements'])
R(C('Travail et emploi. Salaire minimum et emploi'),
  "Son effet sur l’emploi est débattu.",
  "Environ 2,2 millions de salariés y sont rémunérés, selon la Direction de l’animation de la recherche, des études et des statistiques (2025). Son effet sur l’emploi est débattu.",
  ['DARES2025SMIC'])
R(C('Croissance, capital et progrès technique. Le ralentissement des gains de productivité'),
  "ses gains sont la source principale de l’élévation du niveau de vie.",
  "ses gains sont la source principale de l’élévation du niveau de vie, et l’OCDE (2026) en attend un nouveau souffle de l’intelligence artificielle.",
  [])
R(C('Monnaie et financement de l’économie. Le financement de l’investissement des entreprises'),
  "En 2025, le taux d’autofinancement des sociétés non financières atteint 88,8 %, selon Eguienta et al. (2026).",
  "En 2025, le taux d’autofinancement des sociétés non financières atteint 88,8 %, pour un taux de marge de 32,2 %, selon Eguienta et al. (2026), et leur endettement brut 76,5 % du PIB au deuxième trimestre 2026, contre 53,8 % dans la zone euro, selon la Banque de France (2026b).",
  ['BDF2026Endettement@b', 'BDF2026Financement@a'])
R(C('Croissance, progrès technique et emploi. Progrès technique et emploi'),
  "La question porte sur le solde de ces effets et sur leur répartition entre les travailleurs.",
  "La question porte sur le solde de ces effets et sur leur répartition entre les travailleurs, alors que 18 % seulement des entreprises implantées en France utilisent l’intelligence artificielle en 2025, selon l’INSEE (2026).",
  ['INSEE2026TIC'])
R(C('Fluctuations économiques. La prévision des crises'),
  "mais les crises surprennent presque toujours, ce qui interroge les outils de prévision.",
  "mais les crises surprennent presque toujours, comme celle de 2020, où le PIB français a reculé de 13,8 % au deuxième trimestre selon l’INSEE (2020), ce qui interroge les outils de prévision.",
  ['INSEE2020PIBT2'])
R(C('Internationalisation des échanges et mondialisation. Les gains à l’échange et leur répartition'),
  "même s’il est moins efficace que son partenaire dans toutes les productions.",
  "même s’il est moins efficace que son partenaire dans toutes les productions. Ces gains ont porté l’essor du commerce, passé d’environ un quart du PIB mondial en 1970 à plus de 60 % en 2008, selon la Banque mondiale (2026).",
  ['BanqueMondiale2026WDI'])
R(C('Travail et emploi. Travail et intégration sociale'),
  "parce qu’il procure un revenu, un statut, des droits sociaux et des relations.",
  "parce qu’il procure un revenu, un statut, des droits sociaux et des relations ; le taux d’emploi des 15-64 ans atteint 69,5 % au premier trimestre 2026, selon l’INSEE (2026a).",
  ['INSEE2026Chomage@a', 'INSEE2026Chomage3T@b', 'INSEE2025Embauches'])
R(C('Sources et limites de la croissance économique. Croissance et contrainte écologique'),
  "La question est de savoir si la croissance peut être découplée de ses dommages.",
  "L’empreinte carbone de la France atteindrait encore 571 millions de tonnes en 2025, soit 8,3 tonnes par personne, selon Grenier et al. (2026). La question est de savoir si la croissance peut être découplée de ses dommages.",
  ['INSEE2026Empreinte'])
R(C('Politiques de régulation économique. Les limites de l’endettement public'),
  "L’endettement permet d’amortir les chocs et de financer l’investissement, mais il rencontre des limites.",
  "Le déficit public atteint encore 5,1 % du PIB en 2025, selon l’INSEE (2026b). L’endettement permet d’amortir les chocs et de financer l’investissement, mais il rencontre des limites.",
  ['INSEE2026Dette@a', 'INSEE2026IP2106@b'])
R(C('Monnaie et financement de l’économie. Fed et BCE : similitudes et différences'),
  "Toutes deux fixent des taux directeurs, refinancent les banques et veillent à la stabilité financière.",
  "Toutes deux fixent des taux directeurs, refinancent les banques et veillent à la stabilité financière ; la BCE a ainsi relevé son taux de dépôt à 2,75 % à compter du 23 décembre 2026, selon la Banque centrale européenne (2026a).",
  ['BCE2026Bulgarie@b', 'BCE2026Decisions1217@a'])
R(C('Croissance, progrès technique et emploi. La réindustrialisation de la France'),
  "au nom de la souveraineté, de l’emploi dans les territoires et de l’innovation.",
  "au nom de la souveraineté, de l’emploi dans les territoires et de l’innovation, d’autant que le déficit des échanges de biens atteint encore 69,2 milliards d’euros en 2025, selon la Direction générale des douanes et droits indirects (2026).",
  ['Douane2026Bilan2025'])
R(C('Stratégies internationales des entreprises. L’internationalisation des entreprises'),
  "comme la licence, la franchise ou la sous-traitance.",
  "comme la licence, la franchise ou la sous-traitance. Les flux mondiaux d’investissements directs étrangers ont atteint 1 600 milliards de dollars en 2025, selon la CNUCED (2026).",
  ['CNUCED2026WIR'])
R(C('Union européenne et dynamique de l’intégration régionale. L’euro : acquis et fragilités'),
  "Ses fragilités tiennent à ce que la zone n’est pas une zone monétaire optimale au sens de Mundell (1961) :",
  "Ses fragilités tiennent à ce que la zone n’est pas une zone monétaire optimale au sens de Mundell (1961), malgré une dette publique moyenne de 87,4 % du PIB qui masque de forts écarts, selon Eurostat (2025) :",
  ['EurostatQ42024'])

# lettres APA rendues nécessaires par les ajouts
R(C('Monnaie et financement de l’économie. Le financement de l’investissement des entreprises'),
  "contre 4,6 % pour les grandes entreprises, selon la Banque de France (2026).",
  "contre 4,6 % pour les grandes entreprises, selon la Banque de France (2026a).")
R(C('Travail et emploi. Travail et intégration sociale'),
  "qui atteint 8,2 % au troisième trimestre 2026 selon l’INSEE (2026),",
  "qui atteint 8,2 % au troisième trimestre 2026 selon l’INSEE (2026b),")
R(C('Politiques de régulation économique. Les limites de l’endettement public'),
  "à la fin du troisième trimestre 2026, selon l’INSEE (2026).",
  "à la fin du troisième trimestre 2026, selon l’INSEE (2026a).")
R(C('Monnaie et financement de l’économie. Fed et BCE : similitudes et différences'),
  "selon la Banque centrale européenne (2026), face à autant",
  "selon la Banque centrale européenne (2026b), face à autant")

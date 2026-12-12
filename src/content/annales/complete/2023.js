import { answer, python, sql } from '../helpers.js';

// Inventaires recopiés indépendamment des tableaux de questions depuis les sujets.
const a = (question, title, prompt, value, hints, resolution, writingPrompt) =>
  answer(title, prompt, value, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: 'Vérifie les hypothèses et le format demandé avant de conclure.',
    ...(writingPrompt ? { writingPrompt } : {})
  });
const p = (question, title, prompt, name, starter, solution, cases, hints, resolution) =>
  python(title, prompt, name, starter, solution, cases, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: 'Teste aussi un cas limite ; un exemple réussi ne suffit pas.'
  });
const s = (question, title, prompt, setup, solution, expected, hints, resolution, extras = {}) =>
  sql(title, prompt, setup, solution, expected, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: 'Distingue les colonnes affichées, les filtres et les liens entre tables.',
    ...extras
  });

const themes = [
  'Le système d’enseignement supérieur français est-il juste et efficace ?',
  'Trois innovations pour la croissance future (1/3) : La révolution blockchain.',
  'Travailleurs de plateformes : vers un nouveau prolétariat ?',
  'Le poids de la souveraineté numérique française',
  'Dans le cloud en Islande, terre des data center'
];
const resumes = [
  'Autrefois réservé à une élite, l’enseignement supérieur français s’est profondément démocratisé : donne-t-il pour autant les mêmes chances à chacun ?',
  'Quelles sont leurs conditions de travail et quels sont leurs moyens de contestation ?',
  'La promesse de la blockchain, c’est la suppression des intermédiaires et la confiance à grande échelle.'
];
const quote = (txt) => `'${txt.replaceAll("'", "''")}'`;
const radio = `CREATE TABLE emission(id_emission INTEGER PRIMARY KEY,nom TEXT,radio TEXT,animateur TEXT);
CREATE TABLE podcast(id_podcast INTEGER PRIMARY KEY,theme TEXT,annee INTEGER,id_emission INTEGER REFERENCES emission(id_emission));
CREATE TABLE description(id_description INTEGER PRIMARY KEY,resume TEXT,duree INTEGER,id_emission INTEGER REFERENCES emission(id_emission));
INSERT INTO emission VALUES (10081,'Entendez-vous l’éco ?','France culture','Tiphaine De R.'),(10175,'Le Temps du débat','France culture','Léa S.'),(10183,'Soft power','France culture','Frédéric M.'),(10212,'La tête au carré','France inter','Mathieu V.');
INSERT INTO podcast VALUES (1,${quote(themes[0])},2022,10081),(2,${quote(themes[1])},2021,10081),(3,${quote(themes[2])},2021,10175),(4,${quote(themes[3])},2019,10183),(40,${quote(themes[3])},2019,10183),(5,${quote(themes[4])},2019,10212);
INSERT INTO description VALUES (101,${quote(resumes[0])},4,10081),(102,${quote(resumes[1])},58,10175),(103,${quote(resumes[2])},4,10081);`;
const files = `def creer_file_vide():
    return []
def est_vide(f):
    return len(f) == 0
def enfiler(f, element):
    f.append(element)
def defiler(f):
    return f.pop(0)
def taille(f):
    return len(f)
`;
const reservation = [
  {
    num_reservation: 44,
    date_debut_reservation: '2022-08-23',
    date_fin_reservation: '2022-08-25',
    num_client: 26,
    num_animal: 12,
    num_cage: 12
  },
  {
    num_reservation: 45,
    date_debut_reservation: '2022-07-11',
    date_fin_reservation: '2022-07-22',
    num_client: 345,
    num_animal: 491,
    num_cage: 23
  },
  {
    num_reservation: 46,
    date_debut_reservation: '2022-08-11',
    date_fin_reservation: '2022-08-22',
    num_client: 345,
    num_animal: 491,
    num_cage: 23
  },
  {
    num_reservation: 47,
    date_debut_reservation: '2022-08-23',
    date_fin_reservation: '2022-09-10',
    num_client: 345,
    num_animal: 491,
    num_cage: 23
  },
  {
    num_reservation: 48,
    date_debut_reservation: '2022-10-11',
    date_fin_reservation: '2022-10-22',
    num_client: 345,
    num_animal: 491,
    num_cage: 23
  }
];
const treeHelpers = `def est_vide(arb):
    return arb is None
def racine(arb):
    return arb[0]
def gauche(arb):
    return arb[1]
def droit(arb):
    return arb[2]
`;

export default {
  'annale-2023-centres-etrangers-podcasts': {
    title: 'Sujet intégral 2023 — Podcasts, routage et Simon',
    introduction:
      'Les trois exercices passent des relations SQL aux chemins de réseau, puis à la conservation de files dans le jeu Simon.',
    prerequisites: [
      'Clés et jointures SQL.',
      'IPv4, RIP et coût OSPF.',
      'Une file respecte FIFO ; ses opérations modifient son contenu.'
    ],
    adaptation:
      'Sujet 23-NSIJ1G11 complet. Graphes transcrits en arêtes. Les dessins et justifications disposent d’un brouillon et d’un contrôle ciblé qui ne note pas la rédaction. Simon utilise une file simulée par une liste ; les tests remplacent le hasard, l’affichage et la saisie pour être reproductibles. La relation description est reliée à emission par id_emission, exactement comme dans le sujet : cette modélisation associe plusieurs résumés aux podcasts d’une même émission.',
    inventory: [
      'e1:1',
      'e1:2a',
      'e1:2b',
      'e1:2c',
      'e1:3a',
      'e1:3b',
      'e1:4a',
      'e1:4b',
      'e1:5',
      'e2:1a',
      'e2:1b',
      'e2:2',
      'e2:3a',
      'e2:3b',
      'e2:3c',
      'e3:1',
      'e3:2',
      'e3:3',
      'e3:4a',
      'e3:4b'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Podcasts et SQL',
        context: `Schémas : podcast(id_podcast,theme,annee,id_emission), emission(id_emission,nom,radio,animateur), description(id_description,resume,duree,id_emission). Les clés primaires sont les trois identifiants de ligne ; id_emission référence emission dans les deux autres relations. Les données complètes figurent dans chaque éditeur SQL. Podcasts : ${JSON.stringify(themes)}. Description : (101,résumé enseignement,4,10081), (102,résumé travailleurs,58,10175), (103,résumé blockchain,4,10081). Chaque atelier repart de l’état initial.`,
        questions: [
          a(
            '1',
            'Décrire la relation description',
            'Après avoir rédigé le schéma, donne le nom de l’attribut qui référence une autre relation.',
            'id_emission',
            [
              'Distingue l’identifiant d’une description de celui de son émission.',
              'Un type dépend du sens des valeurs, pas seulement de leur affichage.'
            ],
            [
              'description possède id_description entier, resume textuel, duree entier (minutes) et id_emission entier.',
              'id_description identifie chaque ligne et constitue la clé primaire ; ni resume ni duree ne garantissent l’unicité.',
              'id_emission est une clé étrangère vers emission(id_emission) : elle interdit de référencer une émission absente lorsque l’intégrité référentielle est appliquée.'
            ],
            'Écris le schéma relationnel de description, les types probables des quatre attributs, sa clé primaire et sa clé étrangère. Le contrôle vérifie uniquement le nom de cette dernière.'
          ),
          a(
            '2a',
            'Lire une sélection',
            'Que renvoie SELECT theme,annee FROM podcast WHERE id_emission=10081 ? Saisis les deux lignes sous forme de tableau JSON.',
            JSON.stringify([
              [themes[0], 2022],
              [themes[1], 2021]
            ]),
            [
              'Repère les lignes ayant la bonne valeur d’id_emission.',
              'Conserve seulement les deux colonnes demandées.'
            ],
            [
              'Les podcasts 1 et 2 portent id_emission=10081 ; les autres sont exclus.',
              'SELECT retient theme et annee, et non l’identifiant qui a servi au filtre.',
              'On obtient le thème sur l’enseignement avec 2022 et le thème blockchain avec 2021. L’absence d’ORDER BY ne garantit aucun ordre SQL ; l’atelier demande l’ordre de l’extrait.'
            ]
          ),
          { question: '2b', reuse: 0 },
          s(
            '2c',
            'Classer les années',
            'Affiche le thème et l’année de tous les podcasts par année croissante.',
            radio,
            'SELECT theme,annee FROM podcast ORDER BY annee;',
            [
              [themes[3], 2019],
              [themes[3], 2019],
              [themes[4], 2019],
              [themes[1], 2021],
              [themes[2], 2021],
              [themes[0], 2022]
            ],
            [
              'Le tri suit la sélection et ne supprime aucune ligne.',
              'La direction croissante est celle utilisée par défaut.'
            ],
            [
              'FROM podcast fournit les six lignes, y compris les deux occurrences du même thème.',
              'SELECT theme,annee projette les deux attributs utiles ; ORDER BY annee les classe par date croissante.',
              'Les groupes sont 2019,2021,2022. À année égale, le sujet ne fixe pas l’ordre ; plusieurs ordres internes sont acceptables.'
            ],
            {
              ordered: false,
              writingPrompt:
                'Écris la requête avec ORDER BY et justifie le sens du tri. Le contrôle de résultat conserve les doublons ; relis la présence du tri dans ta requête.'
            }
          ),
          a(
            '3a',
            'Comprendre DISTINCT',
            'SELECT DISTINCT theme FROM podcast : combien de lignes produit cette requête sur l’extrait ?',
            5,
            [
              'Compare les valeurs projetées plutôt que les identifiants.',
              'Deux lignes différentes peuvent produire le même thème.'
            ],
            [
              'La table contient six podcasts, mais les identifiants 4 et 40 ont le même thème.',
              'DISTINCT élimine les répétitions après sélection de theme : une seule de ces deux valeurs reste.',
              'La requête fournit les cinq thèmes différents, sans année ni identifiant et sans ordre imposé.'
            ],
            'Décris en français le résultat de SELECT DISTINCT theme FROM podcast ; explique pourquoi le nombre de lignes diffère de celui de la table. Le contrôle porte uniquement sur ce nombre.'
          ),
          { question: '3b', reuse: 1 },
          { question: '4a', reuse: 2 },
          s(
            '4b',
            'Ajouter Hashtag',
            'Ajoute l’émission Hashtag, id_emission 12850, radio France inter, animateur Mathieu V.',
            radio,
            "INSERT INTO emission(id_emission,nom,radio,animateur) VALUES (12850,'Hashtag','France inter','Mathieu V.');",
            [[12850, 'Hashtag', 'France inter', 'Mathieu V.']],
            [
              'La ligne n’existe pas encore : choisis une insertion.',
              'Associe chaque valeur à sa colonne avant VALUES.'
            ],
            [
              'L’identifiant 12850 distingue cette nouvelle émission ; il ne remplace aucune émission existante.',
              'INSERT INTO nomme la table et les quatre colonnes, puis VALUES donne les quatre données dans le même ordre.',
              'Les chaînes sont citées et l’identifiant est numérique. La relecture vérifie l’ensemble de la nouvelle ligne.'
            ],
            { verifyQuery: 'SELECT * FROM emission WHERE id_emission=12850;' }
          ),
          s(
            '5',
            'Joindre les trois relations',
            'Affiche theme, emission.nom et resume pour les descriptions de durée strictement inférieure à 5 minutes. Utilise les clés id_emission du schéma donné.',
            radio,
            'SELECT podcast.theme,emission.nom,description.resume FROM podcast JOIN emission ON podcast.id_emission=emission.id_emission JOIN description ON description.id_emission=emission.id_emission WHERE description.duree<5;',
            [
              [themes[0], 'Entendez-vous l’éco ?', resumes[0]],
              [themes[0], 'Entendez-vous l’éco ?', resumes[2]],
              [themes[1], 'Entendez-vous l’éco ?', resumes[0]],
              [themes[1], 'Entendez-vous l’éco ?', resumes[2]]
            ],
            [
              'Dessine les deux liens vers emission avant les jointures.',
              'Le filtre porte sur description, alors que le thème provient de podcast.'
            ],
            [
              'On joint podcast à emission sur id_emission, puis description à cette même émission avec sa clé étrangère.',
              'WHERE description.duree<5 garde les descriptions 101 et 103, qui durent chacune quatre minutes.',
              'Les deux podcasts de l’émission 10081 sont chacun associés aux deux descriptions : le schéma fourni produit quatre lignes. Il ne contient aucune clé id_podcast dans description permettant d’associer un seul résumé à un seul podcast.'
            ]
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — RIP et OSPF',
        context:
          'Graphe non orienté : AB (111.45.66.0/24, Fast-Ethernet), AD (202.194.76.0/24, Ethernet), BC (99.0.130.0/24, Ethernet), BE (36.4.1.0/24, Ethernet), CH (127.172.166.0/24, Fibre), DE (95.61.240.0/24, Fibre), DF (46.13.79.0/24, Fast-Ethernet), EG (42.2.56.0/24, Ethernet), FG (151.29.13.0/24, Fast-Ethernet), GH (54.31.47.0/24, Fast-Ethernet). RIP minimise le nombre de liaisons. Pour OSPF : coût=10^9/BP ; BP Ethernet=10^8, Fast-Ethernet=10^9, Fibre=10^10 bit/s.',
        questions: [
          a(
            '1a',
            'Compléter les octets',
            'Complète 164.178.2.13 en binaire : donne les deux derniers octets séparés par un point.',
            '00000010.00001101',
            [
              'Un octet comporte huit bits, y compris les zéros de gauche.',
              'Décompose chaque entier en somme de puissances de deux.'
            ],
            [
              '2=2^1 : seul le bit de poids 2 est présent, soit 00000010.',
              '13=8+4+1 : les bits de poids 8,4,1 sont présents, soit 00001101.',
              'L’adresse complète est 10100100.10110010.00000010.00001101 ; chaque bloc conserve huit bits.'
            ]
          ),
          a(
            '1b',
            'Trouver le réseau /24',
            'Quelle est l’adresse réseau de 164.178.2.13/24 ?',
            '164.178.2.0',
            [
              'Un préfixe /24 fixe les trois premiers octets.',
              'Mets tous les bits de la partie hôte à zéro.'
            ],
            [
              'IPv4 contient 32 bits, dont 24 de réseau et huit d’hôte ici.',
              'Le masque 255.255.255.0 conserve 164.178.2 et annule le dernier octet.',
              'L’adresse réseau est donc 164.178.2.0 ; l’adresse de la machine n’est pas celle du réseau.'
            ],
            'Donne et justifie l’adresse réseau en séparant les parties réseau et hôte. Le contrôle compare seulement l’adresse.'
          ),
          a(
            '2',
            'Énumérer tous les meilleurs chemins RIP',
            'Donne tous les chemins minimaux de A à G : tableau JSON de listes de routeurs, classées par deuxième routeur puis troisième.',
            '[ ["A","B","E","G"], ["A","D","E","G"], ["A","D","F","G"] ]',
            [
              'Explore le réseau par couches à partir de A.',
              'Une seule route minimale trouvée ne prouve pas qu’elle est unique.'
            ],
            [
              'Les voisins de A sont B et D ; G n’est voisin ni de A ni de ces deux routeurs : deux liaisons ne suffisent pas.',
              'On atteint G en trois liaisons par E depuis B, par E depuis D ou par F depuis D.',
              'Les trois chemins sont A-B-E-G, A-D-E-G et A-D-F-G. A-B-C-H-G utilise quatre liaisons et ne convient pas.'
            ]
          ),
          a(
            '3a',
            'Pondérer le dessin',
            'Pour [Ethernet,Fast-Ethernet,Fibre], donne les coûts OSPF sous forme JSON.',
            '[10,1,0.1]',
            [
              'Applique la même formule aux trois bandes passantes.',
              'Une bande passante plus élevée donne un coût plus faible.'
            ],
            [
              '10^9/10^8=10 pour Ethernet ; 10^9/10^9=1 pour Fast-Ethernet ; 10^9/10^10=0,1 pour Fibre.',
              'On remplace les étiquettes des arêtes par ces nombres : AB1, AD10, BC10, BE10, CH0,1, DE0,1, DF1, EG10, FG1, GH1.',
              'Le graphe garde exactement les mêmes connexions ; seuls les poids changent. Les coûts d’un chemin s’additionnent.'
            ],
            'Dessine le graphe du contexte en remplaçant tous les types de connexion par leur coût, sans changer ses arêtes. Le contrôle vérifie seulement les trois coûts élémentaires.'
          ),
          a(
            '3b',
            'Choisir le chemin OSPF',
            'Donne le chemin de coût minimal de A à G sous forme JSON.',
            '["A","D","F","G"]',
            [
              'Additionne les poids sur les chemins candidats.',
              'Un chemin plus court en sauts peut avoir un coût supérieur.'
            ],
            [
              'A-D-F-G coûte 10+1+1=12 ; A-B-C-H-G coûte 1+10+0,1+1=12,1.',
              'A-B-E-G coûte 21 ; A-D-E-G coûte 20,1 ; passer de B à E puis D et F donne 13,1.',
              'Le coût minimal est 12, obtenu par A-D-F-G. Les coûts étant positifs, ajouter un cycle ne peut améliorer une route.'
            ]
          ),
          a(
            '3c',
            'Recalculer après une panne',
            'F est en panne : donne le nouveau chemin minimal OSPF A→G en JSON.',
            '["A","B","C","H","G"]',
            [
              'Supprime F et toutes ses arêtes avant de comparer.',
              'Recalcule les coûts au lieu de garder le deuxième chemin RIP.'
            ],
            [
              'La panne supprime DF et FG ; A-D-F-G est désormais impossible.',
              'A-B-C-H-G coûte 12,1, tandis que A-D-E-G coûte 20,1 et A-B-E-G coûte 21.',
              'Le meilleur itinéraire restant est A-B-C-H-G, bien qu’il comporte davantage de sauts que les deux routes passant par E.'
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Files et jeu Simon',
        context:
          'couleurs=("bleu","rouge","jaune","vert"). Une file FIFO propose creer_file_vide(), est_vide(f), enfiler(f,x), defiler(f), taille(f). Un tour ajoute une couleur, affiche la séquence dans l’ordre avec une pause de 0,5 seconde, puis compare les saisies du joueur. Après succès, la séquence est conservée ; après erreur, elle est vide. Les primitives sont fournies dans les éditeurs, sous forme de listes.',
        questions: [
          p(
            '1',
            'Tirer puis enfiler',
            'Écris ajout(f) avec randint, puis enfiler, et renvoie f. L’adaptateur impose un indice et contrôle que randint reçoit les bornes correctes.',
            'tester_ajout',
            `${files}\nfrom random import randint\ndef ajout(f):\n    couleurs = ('bleu','rouge','jaune','vert')\n    pass\ndef tester_ajout(f, indice):\n    global randint\n    randint = lambda a,b: indice if (a,b)==(0,3) else 99\n    return ajout(f)`,
            `${files}\ndef ajout(f):\n    couleurs = ('bleu','rouge','jaune','vert')\n    indice = randint(0,3)\n    enfiler(f,couleurs[indice])\n    return f\ndef tester_ajout(f, indice):\n    global randint\n    randint = lambda a,b: indice if (a,b)==(0,3) else 99\n    return ajout(f)`,
            [
              [[[], 0], ['bleu']],
              [
                [['rouge'], 3],
                ['rouge', 'vert']
              ],
              [
                [['vert', 'bleu'], 2],
                ['vert', 'bleu', 'jaune']
              ]
            ],
            [
              'Les indices d’un tuple commencent à zéro.',
              'La file reçoit une couleur, pas son indice numérique.'
            ],
            [
              'Le tuple contient quatre valeurs : randint(0,3) couvre tous ses indices et n’en produit aucun autre.',
              'On lit couleurs[indice] puis on l’ajoute en queue avec enfiler(f,couleurs[indice]).',
              'return f restitue la file modifiée ; les anciennes couleurs gardent leur ordre. Le hasard est remplacé uniquement par l’adaptateur de test.'
            ]
          ),
          p(
            '2',
            'Vider la file sur place',
            'Écris vider(f) en utilisant uniquement est_vide et defiler ; ne renvoie rien. L’adaptateur contrôle à la fois la file et la valeur de retour.',
            'tester_vider',
            `${files}\ndef vider(f):\n    pass\ndef tester_vider(f):\n    retour = vider(f)\n    return [f,retour]`,
            `${files}\ndef vider(f):\n    while not est_vide(f):\n        defiler(f)\ndef tester_vider(f):\n    retour = vider(f)\n    return [f,retour]`,
            [
              [[[]], [[], null]],
              [[['bleu']], [[], null]],
              [[['rouge', 'vert', 'jaune']], [[], null]]
            ],
            [
              'Le contenu doit diminuer tant que la file contient un élément.',
              'Une affectation locale f=[] ne modifie pas la file reçue par l’appelant.'
            ],
            [
              'On teste la vacuité avant chaque retrait pour ne jamais défiler une file vide.',
              'Chaque defiler supprime un élément : la taille entière diminue et atteint zéro.',
              'Sans return explicite, Python renvoie None. L’objet initial est désormais vide ; il n’a pas seulement été remplacé localement.'
            ]
          ),
          a(
            '3',
            'Afficher et restaurer',
            'Complète les lignes 5,6,8,9,10 du squelette ci-dessous. Pour le contrôle ciblé, indique le nombre de défilements nécessaires pour afficher puis restaurer une séquence de 5 couleurs (après ajout).',
            10,
            [
              'Stocke les éléments retirés dans une seconde file.',
              'Pour restaurer l’ordre FIFO, transfère les éléments dans le même ordre une seconde fois.'
            ],
            [
              'Ligne5 : c=defiler(sequence). Ligne6 : affichage(c). La pause time.sleep(0.5) s’effectue ensuite.',
              'Ligne8 : enfiler(stock,c). Après affichage, sequence est vide mais stock contient toutes les couleurs dans l’ordre initial.',
              'Ligne9 : while not est_vide(stock): ; ligne10 : enfiler(sequence,defiler(stock)). Chaque couleur subit un défilement à l’aller et un au retour : cinq couleurs donnent dix défilements.'
            ],
            'Recopie et complète :\ndef affich_seq(sequence):\n    stock=creer_file_vide()\n    ajout(sequence)\n    while not est_vide(sequence):\n        c=...\n        ...\n        time.sleep(0.5)\n        ...\n    while ...:\n        ...\nLa séquence doit être identique après l’affichage, en plus de la nouvelle couleur. Le contrôle numérique ne note pas ce programme.'
          ),
          a(
            '4a',
            'Construire le tour de jeu',
            'Rédige le tour complet à partir du squelette ci-dessous. Pour vérifier la comparaison centrale, donne l’opérateur vrai lorsque le joueur s’est trompé.',
            '!=',
            [
              'Un élément correctement reconnu doit être conservé pour la restauration.',
              'Sur erreur, vide aussi les éléments déjà validés, sinon ils seront restaurés.'
            ],
            [
              'A=affich_seq(sequence), B=defiler(sequence), puis if c_joueur != c_seq:. C=vider(sequence) en cas d’erreur.',
              'Dans la branche else, D=enfiler(stock,c_seq). Cela mémorise toutes les couleurs correctement reconnues.',
              'E=while not est_vide(stock): et F=enfiler(sequence,defiler(stock)). Pour respecter réellement le cahier des charges après une erreur tardive, ajouter vider(stock) dans la branche d’erreur : sans cette précaution, le squelette restaure à tort le préfixe réussi.'
            ],
            'Complète et corrige si nécessaire :\ndef tour_de_jeu(sequence):\n    # A\n    stock=creer_file_vide()\n    while not est_vide(sequence):\n        c_joueur=saisie_joueur()\n        c_seq=... # B\n        if c_joueur ... c_seq:\n            ... # C\n        else:\n            ... # D\n    ... # E\n        ... # F\nExplique le cas d’une erreur après plusieurs bonnes réponses. Le contrôle vérifie uniquement l’opérateur, pas le programme rédigé.'
          ),
          a(
            '4b',
            'Enchaîner les tours',
            'Quel mot-clé Python permet de répéter indéfiniment les tours dans la boucle extérieure ?',
            'while',
            [
              'Sépare la boucle qui vérifie une séquence de celle qui démarre une nouvelle manche.',
              'Une nouvelle partie doit repartir de la même file vidée après erreur.'
            ],
            [
              'On conserve la version corrigée de tour_de_jeu : succès conserve la séquence et erreur la vide entièrement.',
              'On crée sequence une seule fois puis on écrit while True: suivi de tour_de_jeu(sequence) indenté.',
              'Chaque appel commence par affich_seq qui ajoute une couleur : après un échec, la file vide reçoit donc une première couleur ; après un succès, elle s’allonge. Cette boucle volontairement infinie correspond au jeu continu, avec arrêt externe.'
            ],
            'Propose un programme qui enchaîne les tours après succès comme après erreur. Explique pourquoi la nouvelle couleur est ajoutée une seule fois par tour et comment une erreur redémarre la partie. Le contrôle vérifie uniquement le mot-clé de la boucle extérieure.'
          )
        ]
      }
    ]
  },
  'annale-2023-groupe2-pension': {
    title: 'Sujet intégral 2023 — Liban : palindromes, pension et NPI',
    introduction:
      'Un même sujet relie récursivité sur les chaînes, données d’une pension et évaluation d’arbres d’expression.',
    prerequisites: [
      'Chaînes et récursivité.',
      'Clés SQL et parcours de listes de dictionnaires.',
      'Pile LIFO et arbres binaires.'
    ],
    adaptation:
      'Sujet 23-NSIJ1LI1 complet, code et figures du PDF relus. Les arbres sont notés [racine,gauche,droite] et null représente le vide en JSON ; les fonctions Python reçoivent None. Les preuves et dessins sont préparés dans le brouillon avec contrôle ciblé. Les anciens ateliers SQL conservent leur jeu pédagogique annoncé ; le contexte Python reprend les numéros 26 et 12 du sujet, distincts de ce jeu SQL.',
    inventory: [
      'e1:1',
      'e1:2a',
      'e1:2b',
      'e1:3a',
      'e1:3b',
      'e1:4',
      'e2:1a',
      'e2:1b',
      'e2:1c',
      'e2:2a',
      'e2:2b',
      'e2:2c',
      'e2:3a',
      'e2:3b',
      'e2:4a',
      'e2:4b',
      'e3:1',
      'e3:2',
      'e3:3a',
      'e3:3b',
      'e3:3c',
      'e3:4'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Palindrome récursif',
        context: `def tester_palindrome(chaine):
    if len(chaine)<2:
        return True
    elif chaine[0]!=chaine[-1]:
        return False
    else:
        chaine=chaine[1:-1]
        return tester_palindrome(chaine)
Un palindrome se lit dans les deux sens. La tranche [1:-1] enlève le premier et le dernier caractère.`,
        questions: [
          a(
            '1',
            'Compter les appels',
            'Combien d’appels, appel initial compris, provoque tester_palindrome("kayak") ?',
            3,
            [
              'Écris les chaînes successivement transmises.',
              'Compte aussi le dernier appel qui rencontre le cas de base.'
            ],
            [
              'Le premier appel reçoit kayak, dont les extrémités k sont égales.',
              'Le deuxième reçoit aya puis le troisième reçoit y.',
              'La longueur de y est inférieure à deux ; ce troisième appel renvoie True sans autre appel. Le total est trois.'
            ]
          ),
          a(
            '2a',
            'Reconnaître la récursivité',
            'À quelle ligne du code reproduit (1 à 8) la fonction s’appelle-t-elle elle-même ?',
            8,
            [
              'Cherche un appel dont le nom est celui de la fonction en cours.',
              'Une répétition n’a pas besoin d’une boucle pour être récursive.'
            ],
            [
              'La fonction définie est tester_palindrome.',
              'La dernière instruction invoque tester_palindrome sur une chaîne plus courte.',
              'Cet auto-appel à la ligne8 rend la fonction récursive ; un simple appel à len ne suffirait pas.'
            ],
            'Justifie précisément que tester_palindrome est récursive. Le contrôle porte seulement sur la ligne de l’auto-appel.'
          ),
          a(
            '2b',
            'Prouver l’arrêt',
            'De combien la longueur diminue-t-elle à chaque auto-appel ?',
            2,
            [
              'Utilise une quantité entière qui ne peut pas décroître indéfiniment.',
              'Vérifie que l’auto-appel n’a lieu que sur une chaîne de longueur au moins deux.'
            ],
            [
              'Si la longueur est inférieure à deux, l’appel s’arrête immédiatement ; si les extrémités diffèrent, il s’arrête aussi.',
              'Sinon, la tranche supprime exactement deux caractères et laisse une longueur naturelle strictement inférieure.',
              'Cette diminution atteint nécessairement une longueur de zéro ou un en un nombre fini d’étapes. La preuve mathématique d’arrêt n’efface pas la limite pratique de profondeur de récursion de Python sur de très longues chaînes.'
            ],
            'Explique pourquoi chaque chaîne donne un calcul fini en indiquant le cas de base et un variant entier. Le contrôle porte sur la diminution du variant.'
          ),
          a(
            '3a',
            'Identifier l’exception',
            'Quelle exception provoque tester_palindrome(53235) : ZeroDivisionError, ValueError, TypeError ou IndexError ?',
            'TypeError',
            [
              'Regarde la première opération appliquée à l’argument.',
              'Un entier n’est pas une séquence de caractères.'
            ],
            [
              'L’exécution essaie d’abord len(53235).',
              'La fonction len ne s’applique pas aux entiers ; l’erreur est liée au type de l’argument.',
              'Python lève donc TypeError avant tout accès aux indices et avant tout auto-appel.'
            ]
          ),
          a(
            '3b',
            'Signaler un mauvais argument',
            'Pour contrôler que chaine est une chaîne, quel type faut-il passer en second argument à isinstance ?',
            'str',
            [
              'Teste le contrat dès l’entrée de la fonction.',
              'Signaler une erreur doit empêcher de continuer avec un entier.'
            ],
            [
              'On peut ajouter if not isinstance(chaine,str): juste après la définition.',
              'Dans ce bloc, raise TypeError("Une chaîne de caractères est attendue") fournit un message explicite et interrompt le calcul.',
              'Une autre solution scolaire est assert isinstance(chaine,str), "Une chaîne est attendue" ; elle lève AssertionError et peut être désactivée. Le contrôle explicite avec TypeError est plus robuste.'
            ],
            'Rédige les instructions à insérer avant len pour afficher une erreur claire et éviter la poursuite du calcul avec un entier. Le contrôle compare seulement le type attendu.'
          ),
          p(
            '4',
            'Écrire la version itérative',
            'Écris est_palindrome(chaine), sans récursivité, en comparant les caractères symétriques.',
            'est_palindrome',
            'def est_palindrome(chaine):\n    pass',
            'def est_palindrome(chaine):\n    i=0\n    j=len(chaine)-1\n    while i<j:\n        if chaine[i]!=chaine[j]:\n            return False\n        i+=1\n        j-=1\n    return True',
            [
              [['kayak'], true],
              [[''], true],
              [['abba'], true],
              [['abca'], false],
              [['a'], true]
            ],
            [
              'Deux indices peuvent se rapprocher depuis les extrémités.',
              'Ne renvoie True qu’après toutes les comparaisons nécessaires.'
            ],
            [
              'i commence à zéro et j au dernier indice ; tant que i<j, il reste une paire à comparer.',
              'Une différence suffit à renvoyer False. Sinon on incrémente i et décrémente j, ce qui réduit l’intervalle non vérifié.',
              'Quand les indices se croisent ou se rejoignent, toutes les paires sont égales : on renvoie True. Les chaînes vide et singleton satisfont aussi cette définition.'
            ]
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Pension, données et routage',
        context: `Schéma : client(num_client,nom_client,prenom_client,mail_client,tel_client) ; animal(num_animal,nom_animal,categorie_animal,taille_animal,num_client) ; cage(num_cage,taille_cage,secteur_cage) ; reservation(num_reservation,date_debut_reservation,date_fin_reservation,num_client,num_animal,num_cage). Cages : (4,grand,chien),(12,petit,chien),(23,moyen,chien),(31,moyen,chien),(32,petit,rongeur),(33,grand,chat). Les trois ateliers SQL reprennent le jeu pédagogique existant ; les données Python exactes du sujet sont : ${JSON.stringify(reservation)}. Réseau non orienté : R1-R2 Fast-Ethernet, R2-R5 Fibre, R1-R3 Ethernet, R3-R4 Fast-Ethernet, R1-R4 Ethernet, R4-R5 Fast-Ethernet. L1 est relié à R1 et L2 à R5. Coût=10^8/d, avec Fibre 10^9, Fast-Ethernet 10^8, Ethernet 10^7 bit/s.`,
        questions: [
          a(
            '1a',
            'Typer la table cage',
            'Donne les types de num_cage, taille_cage, secteur_cage sous forme de liste JSON. Choisis INT pour l’identifiant et VARCHAR(20) pour les textes.',
            '["INT","VARCHAR(20)","VARCHAR(20)"]',
            [
              'Le numéro est une quantité entière ; les catégories sont du texte.',
              'Choisis une taille maximale qui couvre toutes les valeurs de l’extrait.'
            ],
            [
              'num_cage est un identifiant entier : INT convient.',
              'taille_cage contient petit, moyen ou grand ; secteur_cage contient notamment rongeur : ce sont des textes de longueurs variables.',
              'VARCHAR(20) convient aux deux colonnes et laisse une marge. D’autres capacités suffisantes sont valides en SQL ; l’atelier fixe 20 pour son contrôle.'
            ]
          ),
          a(
            '1b',
            'Choisir la clé primaire',
            'Quel attribut de reservation identifie chaque réservation ?',
            'num_reservation',
            [
              'Deux séjours peuvent concerner le même client et la même cage.',
              'La clé doit rester unique pour chaque réservation.'
            ],
            [
              'Le client345 réserve plusieurs fois ; num_client ne peut donc pas identifier un séjour.',
              'Une cage et un animal peuvent également apparaître dans plusieurs réservations.',
              'num_reservation désigne une réservation unique : c’est la clé primaire appropriée.'
            ]
          ),
          a(
            '1c',
            'Relier les réservations',
            'Donne les trois clés étrangères de reservation en JSON, dans l’ordre client, animal, cage.',
            '["num_client","num_animal","num_cage"]',
            [
              'Chaque numéro doit correspondre à une ligne d’une autre table.',
              'Explique aussi ce qui serait interdit par l’intégrité référentielle.'
            ],
            [
              'num_client référence client(num_client), num_animal référence animal(num_animal), num_cage référence cage(num_cage).',
              'Ces liens permettent les jointures vers les informations du propriétaire, de l’animal et de son hébergement.',
              'Les contraintes empêchent une réservation de référencer un client, un animal ou une cage inexistant ; elles ne garantissent pas à elles seules que le client choisi possède bien cet animal.'
            ],
            'Indique les trois clés étrangères, les attributs qu’elles référencent et leur utilité. Le contrôle vérifie seulement leurs noms.'
          ),
          { question: '2a', reuse: 0 },
          { question: '2b', reuse: 1 },
          { question: '2c', reuse: 2 },
          a(
            '3a',
            'Exécuter mystere',
            'mystere(table,date) parcourt table et ajoute ligne["num_client"] au résultat lorsque ligne["date_debut_reservation"]==date. Que vaut mystere(reservation,"2022-08-23") ? Réponds en JSON.',
            '[26,345]',
            [
              'Le filtre porte sur la date de début, pas sur la date de fin.',
              'L’ordre des lignes du tableau est conservé.'
            ],
            [
              'La réservation44 commence le 23 août2022 et ajoute le client26.',
              'Les réservations45 et46 ont d’autres dates ; la47 commence aussi le 23 août et ajoute345 ; la48 est en octobre.',
              'Le résultat est [26,345]. La fonction ne calcule ni les clients présents durant toute cette date ni les numéros de réservation.'
            ]
          ),
          p(
            '3b',
            'Compter les réservations d’un client',
            'Écris nombre_reservation(table,numero_client), qui compte les lignes dont num_client correspond.',
            'nombre_reservation',
            'def nombre_reservation(table,numero_client):\n    pass',
            'def nombre_reservation(table,numero_client):\n    nombre=0\n    for ligne in table:\n        if ligne["num_client"]==numero_client:\n            nombre+=1\n    return nombre',
            [
              [[reservation, 345], 4],
              [[reservation, 26], 1],
              [[reservation, 999], 0],
              [[[], 345], 0]
            ],
            [
              'Un compteur commence à zéro avant le parcours.',
              'Incrémente une fois pour chaque ligne correspondante.'
            ],
            [
              'Le compteur représente le nombre de lignes déjà parcourues appartenant au client demandé.',
              'La boucle lit num_client dans chaque dictionnaire et incrémente uniquement en cas d’égalité.',
              'Le retour se place après la boucle pour examiner toutes les réservations ; un client absent ou une table vide donne zéro.'
            ]
          ),
          a(
            '4a',
            'Calculer le coût initial',
            'Calcule le coût OSPF R1-R2-R5. Donne un nombre décimal avec un point.',
            1.1,
            [
              'Applique la formule à chaque liaison séparément.',
              'Le chemin ne contient pas deux fibres : relis la transcription de la figure.'
            ],
            [
              'R1-R2 est Fast-Ethernet : 10^8/10^8=1.',
              'R2-R5 est une fibre : 10^8/10^9=0,1.',
              'Le total vaut1,1. Le chemin utilise une fibre mais son premier lien est Fast-Ethernet sur la figure ; additionner0,1+0,1 serait incorrect.'
            ]
          ),
          a(
            '4b',
            'Contourner la coupure',
            'Après coupure de R2-R5, donne le chemin minimal de R1 à R5 en JSON.',
            '["R1","R4","R5"]',
            [
              'Élimine la liaison coupée avant d’explorer les routes.',
              'Additionne les coûts plutôt que les seules longueurs.'
            ],
            [
              'La branche R1-R2 devient une impasse pour rejoindre R5.',
              'R1-R4-R5 coûte10+1=11 ; R1-R3-R4-R5 coûte10+1+1=12.',
              'Le chemin minimal est R1-R4-R5 avec un coût11. On justifie le choix en comparant les deux chemins simples encore disponibles.'
            ],
            'Détermine la route OSPF après coupure et justifie-la avec le coût des routes concurrentes. Le contrôle vérifie seulement les routeurs.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Notation polonaise inversée',
        context:
          'En NPI, les opérateurs suivent leurs deux opérandes. Une pile empile les nombres ; un opérateur dépile d’abord l’opérande droit puis le gauche. Arbre de la question2 : ["-",[20,null,null],["/",["+",[11,null,null],[3,null,null]],["+",[5,null,null],[2,null,null]]]]. Liste des questions3 : [6,2,3,"+","x",94,1,"-","+"]. Représentation des arbres : [racine,gauche,droite], None pour le vide en Python. Le pseudo-code crée une feuille pour chaque entier ; pour chaque opérateur, il dépile droit puis gauche, construit leur parent, puis empile cet arbre.',
        questions: [
          a(
            '1',
            'Évaluer une expression NPI',
            'Quelle est la valeur de 15 5 − 4 12 + × ?',
            160,
            [
              'Réduis chaque opérateur avec les deux valeurs qui le précèdent.',
              'Conserve l’ordre des opérandes de la soustraction.'
            ],
            [
              '15 5 − donne10 et remplace ces trois symboles.',
              '4 12 + donne16 ; l’expression restante est10 16 ×.',
              '10×16=160. Calculer5−15 changerait le signe et inverserait à tort les opérandes.'
            ]
          ),
          a(
            '2',
            'Reconnaître le parcours',
            'Quel parcours donne 20 11 3 + 5 2 + / − : largeur, préfixe, infixe ou postfixe ?',
            'postfixe',
            [
              'L’opérateur d’un sous-arbre apparaît après ses deux opérandes.',
              'Regarde la place de la racine de l’arbre entier.'
            ],
            [
              'Le sous-arbre gauche est visité avant le sous-arbre droit.',
              'La racine opérateur est émise seulement après les deux sous-arbres : gauche,droite,racine.',
              'Ce parcours en profondeur postfixe, aussi appelé suffixe, produit exactement la NPI. La racine − se trouve en dernier.'
            ]
          ),
          a(
            '3a',
            'Nommer la pile',
            'Quel acronyme décrit la pile : LIFO ou FIFO ?',
            'LIFO',
            [
              'Le dernier objet empilé occupe le sommet.',
              'Le prochain retrait concerne ce sommet.'
            ],
            [
              'L’empilement place un nouvel objet au sommet, au-dessus des précédents.',
              'Le dépilement retire cet objet le plus récemment ajouté.',
              'LIFO signifie Last In First Out : dernier entré,premier sorti. FIFO décrit une file et ne convient pas.'
            ],
            'Donne l’acronyme caractérisant une pile et développe ses quatre lettres. Le contrôle vérifie seulement l’acronyme.'
          ),
          a(
            '3b',
            'Suivre le cinquième tour',
            'Après traitement de 6,2,3,+,x, combien d’arbres contient la pile ?',
            1,
            [
              'Écris l’état de la pile après chaque symbole.',
              'Un opérateur consomme deux arbres et en remet un seul.'
            ],
            [
              'Après6,2,3, la pile contient trois feuilles. + retire3 puis2 et empile l’arbre ["+",[2,null,null],[3,null,null]].',
              'Au quatrième tour, la pile contient donc la feuille6 puis cet arbre +.',
              'Au cinquième tour, x les dépile et construit ["x",[6,null,null],["+",[2,null,null],[3,null,null]]]. La pile contient un unique arbre.'
            ],
            'Dessine la pile après le cinquième tour, en indiquant son sommet et tous les nœuds de son arbre. Le contrôle porte uniquement sur le nombre d’arbres.'
          ),
          a(
            '3c',
            'Construire l’arbre complet',
            'Quel est l’opérateur à la racine de l’arbre final de [6,2,3,+,x,94,1,-,+] ?',
            '+',
            [
              'Le dernier opérateur combine les deux dernières expressions.',
              'La première expression doit rester le sous-arbre gauche.'
            ],
            [
              'La partie6 2 3 + x produit un sous-arbre de racine x, avec6 à gauche et + à droite, lui-même parent de2 et3.',
              'La partie94 1 − produit un sous-arbre de racine −, avec94 à gauche et1 à droite.',
              'Le dernier + combine ces deux sous-arbres : ["+",["x",[6,null,null],["+",[2,null,null],[3,null,null]]],["-",[94,null,null],[1,null,null]]].'
            ],
            'Dessine l’arbre binaire complet de la liste NPI, avec les positions gauche/droite de tous les opérandes. Le contrôle vérifie uniquement sa racine.'
          ),
          p(
            '4',
            'Évaluer récursivement l’arbre',
            'Écris evaluer(arb). Une feuille contient un entier ; un nœud interne contient +, -, x ou /. Les primitives est_vide, racine, gauche et droit sont fournies.',
            'evaluer',
            `${treeHelpers}\ndef evaluer(arb):\n    pass`,
            `${treeHelpers}\ndef evaluer(arb):\n    if est_vide(gauche(arb)) and est_vide(droit(arb)):\n        return racine(arb)\n    v1=evaluer(gauche(arb))\n    v2=evaluer(droit(arb))\n    if racine(arb)=='+':\n        return v1+v2\n    if racine(arb)=='-':\n        return v1-v2\n    if racine(arb)=='x':\n        return v1*v2\n    return v1/v2`,
            [
              [[[8, null, null]], 8],
              [[['-', [12, null, null], [5, null, null]]], 7],
              [[['/', [12, null, null], [2, null, null]]], 6],
              [
                [
                  [
                    '+',
                    ['x', [6, null, null], ['+', [2, null, null], [3, null, null]]],
                    ['-', [94, null, null], [1, null, null]]
                  ]
                ],
                123
              ]
            ],
            [
              'Le cas de base est une feuille, sans enfants.',
              'Calcule les deux sous-arbres avant d’appliquer l’opérateur de leur parent.'
            ],
            [
              'Une feuille représente directement un nombre : on renvoie racine(arb) lorsque les deux sous-arbres sont vides.',
              'Sinon v1=evaluer(gauche(arb)) et v2=evaluer(droit(arb)) donnent les deux opérandes dans leur ordre.',
              'On applique ensuite +,−,× ou / à v1 et v2. Les quatre compléments du squelette du sujet sont ainsi : renvoyer la racine, évaluer gauche, évaluer droit, renvoyer v1/v2 pour la division. La récursion suit des sous-arbres strictement plus petits.'
            ]
          )
        ]
      }
    ]
  }
};

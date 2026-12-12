import { answer, python, sql } from '../helpers.js';

// Références indépendantes des tableaux de questions, relevées sur les sujets ministériels.
const inventory1 = [
  'e1:1',
  'e1:2',
  'e1:3',
  'e1:4',
  'e1:5',
  'e1:6',
  'e1:7',
  'e1:8',
  'e1:9',
  'e1:10',
  'e1:11',
  'e1:12',
  'e2:1',
  'e2:2',
  'e2:3',
  'e2:4',
  'e2:5',
  'e2:6',
  'e2:7',
  'e2:8',
  'e3:1',
  'e3:2',
  'e3:3',
  'e3:4',
  'e3:5',
  'e3:6',
  'e3:7',
  'e3:8',
  'e3:9',
  'e3:10',
  'e3:11',
  'e3:12',
  'e3:13',
  'e3:14',
  'e3:15',
  'e3:16'
];
const inventory2 = [
  'e1:1',
  'e1:2',
  'e1:3',
  'e1:4',
  'e1:5',
  'e1:6',
  'e1:7',
  'e1:8',
  'e1:9',
  'e1:10',
  'e1:11',
  'e2:1',
  'e2:2',
  'e2:3',
  'e2:4',
  'e2:5',
  'e2:6',
  'e2:7',
  'e2:8',
  'e2:9',
  'e2:10',
  'e2:11',
  'e2:12',
  'e3:1',
  'e3:2',
  'e3:3',
  'e3:4',
  'e3:5',
  'e3:6',
  'e3:7',
  'e3:8',
  'e3:9',
  'e3:10',
  'e3:11',
  'e3:12'
];

function a(question, title, prompt, value, hints, resolution, writingPrompt) {
  return answer(title, prompt, value, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1],
    ...(writingPrompt ? { writingPrompt } : {})
  });
}
function p(question, title, prompt, name, params, solution, cases, hints, resolution, extras = {}) {
  return python(
    title,
    prompt,
    name,
    `def ${name}(${params}):\n    pass`,
    solution,
    cases,
    hints,
    resolution,
    {
      question,
      guidance: hints[0],
      pitfall: hints[1],
      ...extras
    }
  );
}
function s(question, title, prompt, setup, solution, expected, hints, resolution) {
  return sql(title, prompt, setup, solution, expected, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1]
  });
}
const balises = `La forêt des chênes : graphe non orienté. Arêtes (extrémités ; minutes) : (1,2;5), (1,3;12), (2,4;13), (3,6;11), (4,5;21), (4,6;15), (5,10;6), (6,7;10), (6,11;8), (7,10;12), (8,9;9), (9,11;16), (9,12;4), (10,12;7).
Couleurs : 1=vert/rouge/noir ; 2=rouge ; 3=vert/noir ; 4=rouge/noir ; 5=noir ; 6=vert/rouge/noir ; 7=vert ; 8=rouge ; 9=rouge ; 10=vert/noir ; 11=rouge ; 12=vert/noir.
Chaque objet Balise possède num_balise, couleurs_balise (liste), voisines (liste d’objets), visitee (False au départ). Le constructeur Balise(numero,couleurs) initialise ces attributs. methode1 renvoie [b.num_balise for b in self.voisines]. methode2(couleur) remplace couleurs_balise par les couleurs différentes de couleur ; methode3(couleur) ajoute couleur à cette liste. Les voisines sont rangées par numéro croissant. Partie B seulement : voisines devient une liste de couples (objet voisin,temps). La fonction donnée mystere(balise) choisit, parmi les voisins non visités, celui dont le temps est minimal (premier en cas d’égalité), ou None.`;
const plateau = [
  [6, 7, 11, 6],
  [8, 14, 6, 7],
  [12, 9, 8, 15]
];
const sondeDb = `CREATE TABLE abonne(id_abonne INTEGER PRIMARY KEY,nom TEXT,prenom TEXT,email TEXT);
CREATE TABLE sonde(num_serie INTEGER PRIMARY KEY,modele TEXT,constructeur TEXT,date_lancement TEXT);
CREATE TABLE info_recuperation(ref INTEGER PRIMARY KEY,num_serie INTEGER REFERENCES sonde(num_serie),id_abonne INTEGER REFERENCES abonne(id_abonne),date_recup TEXT,latitude REAL,longitude REAL);
INSERT INTO abonne VALUES(32,'Détoile','Diane','D.Detoile@nsi.fr'),(15,'Petit','Claire','P.Claire@nsi.fr'),(24,'Girard','Antoine','A.Girard@nsi.fr'),(16,'Lemoine','Martin','M.Lemoine@huit.fr');
INSERT INTO sonde VALUES(623,'RS41','Vaisala','2024-07-10'),(500,'M10','Météomodem','2024-07-05'),(900,'M20','Météomodem','2024-07-17'),(480,'RS41','Vaisala','2024-06-20'),(810,'WxR','Weathex','2024-06-05');
INSERT INTO info_recuperation VALUES(10,900,15,'2024-08-05',47.999,2.549),(11,500,24,'2024-07-06',47.159,3.151),(12,623,15,'2024-07-18',47.257,11.974),(13,810,32,'2024-06-10',44.374,22.448);`;
const judoDb = `CREATE TABLE adherent("numero-licence" TEXT PRIMARY KEY,"taille-adherent" INTEGER,nom TEXT,prenom TEXT);
CREATE TABLE kimono("id-kimono" INTEGER PRIMARY KEY,"taille-kimono" INTEGER);
CREATE TABLE location("numero-licence" TEXT REFERENCES adherent("numero-licence"),"id-kimono" INTEGER REFERENCES kimono("id-kimono"),debut TEXT,fin TEXT);
INSERT INTO adherent VALUES('L1',130,'Dupond','Clémence'),('L2',160,'Martin','Luc'),('L3',150,'Nirrer','Eddie');
INSERT INTO kimono VALUES(42,130),(25,130),(13,160),(14,130);
INSERT INTO location VALUES('L1',42,'2024-09-01','2025-01-01'),('L2',42,'2025-01-02',''),('L3',25,'2024-09-01','');`;

export default {
  'annale-2025-centres-etrangers-sondes': {
    title: 'Centres étrangers 2025 — les trois exercices',
    introduction:
      'Parcours intégral du sujet 25-NSIJ1G11 : balises, soupe de nombres et radiosondes.',
    prerequisites: [
      'Listes, dictionnaires et objets Python.',
      'Parcours de graphes et files.',
      'Arbres binaires de recherche et SQL.'
    ],
    adaptation:
      'Les figures sont transcrites en arêtes, tableaux et liens parent-enfant. Les méthodes sont parfois testées par une fonction sur données JSON ; le contrat précise chaque changement. Les brouillons rédigés sont sauvegardés ; les contrôles ciblés ne notent pas une copie. Les requêtes utilisent les noms cohérents abonne et info_recuperation malgré les variantes typographiques du sujet. Les exercices officiels sont les unités de déverrouillage.',
    inventory: inventory1,
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Courses d’orientation',
        context: balises,
        questions: [
          a(
            '1',
            'Instancier la dernière balise',
            'Complète balise12 = … ; saisis seulement l’expression à droite du signe =, avec les couleurs dans l’ordre vert puis noir.',
            "Balise(12, ['vert', 'noir'])",
            [
              'Relis la signature du constructeur.',
              'La liste contient des chaînes de caractères, pas des variables.'
            ],
            [
              'Le premier argument est le numéro de la balise.',
              'Les symboles de la figure 1 indiquent vert et noir pour la balise 12.',
              "On obtient balise12 = Balise(12, ['vert', 'noir'])."
            ]
          ),
          a(
            '2',
            'Relier la balise 9',
            'La ligne 38 est balise9.voisines = … . Donne la liste des numéros des voisines, dans l’ordre croissant, en JSON.',
            '[8,11,12]',
            [
              'Repère les arêtes incidentes au sommet 9.',
              'Une arête est utilisable dans les deux sens.'
            ],
            [
              'Trois arêtes touchent la balise 9 : 8–9, 9–11 et 9–12.',
              'En Python l’attribut contient les objets et non leurs numéros.',
              'La ligne est balise9.voisines = [balise8, balise11, balise12]. Le contrôle [8,11,12] porte sur ces trois objets.'
            ],
            'Écris la ligne 38 complète de l’annexe en utilisant les instances balise8, balise11 et balise12.'
          ),
          a(
            '3',
            'Lire les voisines',
            'Que renvoie balise4.methode1() ? Réponse JSON.',
            '[2,5,6]',
            [
              'Détermine d’abord ce que renvoie la compréhension.',
              'La méthode lit les numéros, elle ne renvoie pas les objets.'
            ],
            [
              'La liste des voisines de 4 contient les objets 2, 5 et 6 dans cet ordre.',
              'methode1 extrait num_balise pour chaque objet.',
              'Le résultat est donc [2,5,6].'
            ]
          ),
          a(
            '4',
            'Modifier les couleurs',
            'Après balise4.methode2("rouge"), puis balise4.methode3("vert"), que vaut balise4.couleurs_balise ? Liste JSON.',
            '["noir","vert"]',
            ['Suis les deux appels dans leur ordre.', 'append ajoute à la fin de la liste.'],
            [
              'Au départ les couleurs sont rouge et noir.',
              'methode2 enlève rouge et conserve noir.',
              'methode3 ajoute vert en fin : ["noir","vert"].'
            ]
          ),
          p(
            '5',
            'Compléter l’itinéraire coloré',
            'Écris itineraire(graphe,couleurs,debut,fin,couleur). Adaptation des objets : graphe associe un numéro à ses voisins ; couleurs associe un numéro à ses couleurs. Suis la couleur en excluant les numéros déjà dans le chemin. Les tests garantissent un itinéraire sans ambiguïté et une arrivée atteignable. Renvoie les numéros du chemin.',
            'itineraire',
            'graphe, couleurs, debut, fin, couleur',
            `def itineraire(graphe, couleurs, debut, fin, couleur):
    balise = debut
    chemin = [balise]
    while balise != fin:
        for b in graphe[str(balise)]:
            if couleur in couleurs[str(b)] and b not in chemin:
                balise = b
                chemin.append(balise)
    return chemin`,
            [
              [
                [{ 1: [2], 2: [1] }, { 1: ['a'], 2: ['a'] }, 1, 2, 'a'],
                [1, 2]
              ],
              [
                [
                  { 1: [2, 3], 2: [1], 3: [1, 4], 4: [3] },
                  { 1: ['a'], 2: ['b'], 3: ['a'], 4: ['a'] },
                  1,
                  4,
                  'a'
                ],
                [1, 3, 4]
              ],
              [[{ 1: [] }, { 1: ['a'] }, 1, 1, 'a'], [1]]
            ],
            [
              'Identifie le sommet qui doit arrêter la boucle.',
              'Examine les couleurs du voisin et sa présence dans le chemin.'
            ],
            [
              'La boucle s’arrête lorsque balise.num_balise vaut balise_fin.num_balise.',
              'La condition est couleur in b.couleurs_balise and b not in chemin : elle respecte le niveau et évite le retour.',
              'Dans le code officiel on affecte ensuite balise = b et on ajoute balise au chemin ; l’adaptation manipule directement les numéros.'
            ]
          ),
          a(
            '6',
            'Parcourir en profondeur',
            'En partant de 1, donne les balises à leur première visite par profondeur, en choisissant chaque fois le plus petit numéro disponible. Liste JSON.',
            '[1,2,4,5,10,7,6,3,11,9,8,12]',
            [
              'Continue dans une branche jusqu’à ne plus pouvoir avancer.',
              'Ne confonds pas le retour arrière et une nouvelle découverte.'
            ],
            [
              'Les premières découvertes sont 1,2,4,5,10, puis 7,6,3.',
              'On revient de 3 à 6 et on découvre 11,9,8 ; on revient ensuite à 9.',
              'La dernière nouvelle balise est 12. L’ordre des premières visites est [1,2,4,5,10,7,6,3,11,9,8,12].'
            ]
          ),
          a(
            '7',
            'Pondérer les voisines',
            'Dans la partie B, donne [[numéro,temps],…] pour balise4.voisines, par numéro croissant.',
            '[[2,13],[5,21],[6,15]]',
            [
              'Relis les poids des arêtes incidentes à 4.',
              'Le temps accompagne l’objet voisin et non la balise de départ.'
            ],
            [
              'Les voisines sont 2,5 et 6.',
              'Les temps respectifs sont 13,21 et 15 minutes.',
              'La ligne Python est balise4.voisines = [(balise2,13),(balise5,21),(balise6,15)].'
            ],
            'Écris la ligne Python qui remplace l’instruction 33 de l’annexe dans le graphe pondéré.'
          ),
          a(
            '8',
            'Lire mystere',
            'Toutes les balises sont non visitées. Que vaut mystere(balise10).num_balise ?',
            '5',
            [
              'Compare les temps depuis 10.',
              'Le plus petit numéro n’est pas le critère de cette fonction.'
            ],
            [
              'Depuis 10 on peut aller en 5,7 ou 12.',
              'Les temps sont respectivement 6,12 et 7.',
              'Le minimum est 6 : la fonction renvoie l’objet balise5 et son numéro est 5.'
            ]
          ),
          a(
            '9',
            'Suivre les choix locaux',
            'Du départ 1 vers 12, choisis à chaque étape le voisin non visité le plus proche en temps. Donne la liste JSON des balises rencontrées.',
            '[1,2,4,6,11,9,12]',
            [
              'Compare uniquement les voisins encore disponibles.',
              'Un chemin rapide localement n’est pas forcément le plus court au total.'
            ],
            [
              'De 1 on choisit 2 (5), puis 4 (13). Depuis 4, 2 est interdit et 6 (15) précède 5 (21).',
              'Depuis 6 on choisit 11 (8), puis 9 (16).',
              'Depuis 9 on choisit 12 (4) plutôt que 8 (9). Le chemin est [1,2,4,6,11,9,12].'
            ]
          ),
          p(
            '10',
            'Construire le trail',
            'Écris itineraire_trail(graphe,debut,fin) : graphe associe un numéro (clé chaîne) à des couples [voisin,temps]. Choisis le voisin non visité de temps minimal, marque-le, ajoute-le au chemin et recommence ; renvoie None si bloqué. Adaptation : reproduis ici le contrat de mystere ou recopie ton propre auxiliaire, sans modèle fourni.',
            'itineraire_trail',
            'graphe, debut, fin',
            `def itineraire_trail(graphe, debut, fin):
    chemin = [debut]
    balise = debut
    while fin not in chemin:
        prochaine = None
        mini = -1
        for b, t in graphe[str(balise)]:
            if b not in chemin and (mini == -1 or t < mini):
                prochaine, mini = b, t
        if prochaine is None:
            return None
        balise = prochaine
        chemin.append(balise)
    return chemin`,
            [
              [
                [
                  {
                    1: [
                      [2, 2],
                      [3, 5]
                    ],
                    2: [
                      [1, 2],
                      [3, 1]
                    ],
                    3: [
                      [1, 5],
                      [2, 1]
                    ]
                  },
                  1,
                  3
                ],
                [1, 2, 3]
              ],
              [[{ 1: [[2, 1]], 2: [[1, 1]], 3: [] }, 1, 3], null],
              [[{ 1: [] }, 1, 1], [1]]
            ],
            [
              'Suis simultanément la balise courante et les visites.',
              'Il faut traiter explicitement le cas où aucun voisin ne convient.'
            ],
            [
              'À la ligne 6, prochaine = mystere(balise) sélectionne le voisin disponible.',
              'Si prochaine existe, on lui attribue visitee = True, on affecte balise = prochaine et on ajoute cette balise au chemin.',
              'Sinon on renvoie None ; lorsque la fin est atteinte on convertit les objets en numéros. La version testée représente les marques par la présence dans chemin.'
            ]
          ),
          a(
            '11',
            'Nommer la stratégie',
            'Choisis A (glouton), B (force brute) ou C (k plus proches voisins). Saisis uniquement la lettre.',
            'A',
            [
              'Observe si le choix local est remis en cause.',
              'Une proximité de voisin ne suffit pas à identifier kNN.'
            ],
            [
              'Le programme sélectionne un meilleur voisin selon le temps immédiat.',
              'Il ne compare pas tous les itinéraires et ne revient pas sur son choix.',
              'Il s’agit donc de la proposition A : un algorithme glouton.'
            ]
          ),
          a(
            '12',
            'Évaluer cette stratégie',
            'Après ton brouillon, vérification ciblée : ce type d’algorithme garantit-il toujours une solution optimale ? Réponds oui ou non.',
            'non',
            [
              'Distingue vitesse de décision et optimalité globale.',
              'Un avantage pratique ne constitue pas une preuve d’optimalité.'
            ],
            [
              'Le choix local rend généralement l’algorithme simple et rapide : il n’énumère pas tous les chemins.',
              'Mais une décision prise sans anticipation peut empêcher une meilleure suite, voire bloquer le trajet.',
              'Il ne garantit donc ni le meilleur temps global ni, ici, l’existence d’un itinéraire jusqu’à la cible.'
            ],
            'Donne et justifie un avantage et un inconvénient de cette stratégie dans le contexte des trails. Le contrôle ne note que l’absence de garantie d’optimalité.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Soupe de nombres',
        context: `Plateau (lignes et colonnes indexées à partir de 0) : ${JSON.stringify(plateau)}. Deux cartes sont voisines si leurs lignes et colonnes diffèrent chacune d’au plus 1 ; une carte n’est pas voisine d’elle-même. Une chaîne utilise des cases distinctes, consécutivement voisines, et sa valeur est la somme des cartes. On recherche une chaîne de somme cible avec le moins de cartes. e1=[(2,1),(1,0),(0,0),(0,1)] ; e2=[(1,1),(1,2),(2,0)] ; e3=[(0,2),(0,3),(1,4)]. Les plateaux sont rectangulaires non vides, leurs valeurs positives.`,
        questions: [
          a(
            '1',
            'Lire une case',
            'Que vaut plateau[1][2] ?',
            '6',
            ['Les indices commencent à zéro.', 'Le premier indice désigne la ligne.'],
            [
              'L’indice 1 sélectionne la deuxième ligne [8,14,6,7].',
              'L’indice 2 sélectionne sa troisième carte.',
              'La valeur lue est 6.'
            ]
          ),
          p(
            '2',
            'Initialiser sans remise',
            'Complète le plateau de n lignes et m colonnes avec cartes[i+j*n]. Adaptation déterministe : cartes a déjà été mélangée, ne rappelle pas shuffle ; renvoie plateau_init(n,m,cartes). La liste contient au moins n*m éléments.',
            'plateau_init',
            'n, m, cartes',
            `def plateau_init(n, m, cartes):
    plateau = []
    for i in range(n):
        plateau.append([cartes[i+j*n] for j in range(m)])
    return plateau`,
            [
              [
                [2, 3, [1, 2, 3, 4, 5, 6]],
                [
                  [1, 3, 5],
                  [2, 4, 6]
                ]
              ],
              [[1, 2, [9, 8, 7]], [[9, 8]]],
              [
                [3, 1, [2, 4, 6]],
                [[2], [4], [6]]
              ]
            ],
            [
              'Distingue la boucle sur les lignes et celle sur les colonnes.',
              'L’indice imposé n’est pas celui d’un remplissage ligne par ligne.'
            ],
            [
              'plateau démarre comme une liste vide.',
              'La boucle extérieure parcourt range(n), puis la compréhension produit m cartes d’indices i+j*n.',
              'On renvoie plateau. Dans le sujet, shuffle(cartes) précède ces lignes afin d’échantillonner sans remise.'
            ]
          ),
          p(
            '3',
            'Trouver les cartes voisines',
            'Écris cartes_voisines(n,m,i,j). Renvoie les coordonnées voisines en parcourant i2 puis j2 par ordre croissant ; pour les tests JSON renvoie des listes [i2,j2].',
            'cartes_voisines',
            'n, m, i, j',
            `def cartes_voisines(n, m, i, j):
    voisines = []
    for i2 in range(i-1, i+2):
        for j2 in range(j-1, j+2):
            if (i2,j2) != (i,j) and i2 in range(n) and j2 in range(m):
                voisines.append([i2,j2])
    return voisines`,
            [
              [
                [2, 2, 0, 0],
                [
                  [0, 1],
                  [1, 0],
                  [1, 1]
                ]
              ],
              [[1, 1, 0, 0], []],
              [
                [2, 3, 0, 1],
                [
                  [0, 0],
                  [0, 2],
                  [1, 0],
                  [1, 1],
                  [1, 2]
                ]
              ]
            ],
            [
              'Considère le carré de côté trois centré sur la carte.',
              'Élimine les coordonnées hors plateau et la carte elle-même.'
            ],
            [
              'j2 parcourt range(j-1,j+2), comme i2 pour les lignes.',
              'Les trois conditions sont une autre case, i2 dans range(n) et j2 dans range(m).',
              'On ajoute (i2,j2) puis on renvoie voisines ; seuls les tuples sont adaptés en listes pour les tests.'
            ]
          ),
          a(
            '4',
            'Valider les chaînes',
            'Pour e1,e2,e3, donne [valeur ou null] en JSON ; null signifie que la chaîne n’existe pas.',
            '[30,null,null]',
            [
              'Contrôle les coordonnées et chaque passage avant d’additionner.',
              'Un total ne rend pas valide une transition interdite.'
            ],
            [
              'e1 est valide et vaut 9+8+6+7 = 30.',
              'Dans e2 le passage (1,2) vers (2,0) saute deux colonnes : les cartes ne sont pas voisines.',
              'e3 contient (1,4), hors du plateau à quatre colonnes. Ces deux enchaînements ne sont pas des chaînes.'
            ]
          ),
          p(
            '5',
            'Évaluer une chaîne',
            'Écris chaine_evalue(plateau,chaine), pour une chaîne valide donnée par des listes [ligne,colonne]. Renvoie la somme de ses cartes.',
            'chaine_evalue',
            'plateau, chaine',
            `def chaine_evalue(plateau, chaine):
    total = 0
    for i, j in chaine:
        total += plateau[i][j]
    return total`,
            [
              [
                [
                  [
                    [2, 4],
                    [5, 7]
                  ],
                  [
                    [0, 0],
                    [1, 1]
                  ]
                ],
                9
              ],
              [[[[8]], [[0, 0]]], 8],
              [[[[1, 2]], []], 0]
            ],
            [
              'Parcours les coordonnées de la chaîne et non toutes les cartes.',
              'Une coordonnée n’est pas directement une valeur à additionner.'
            ],
            [
              'On initialise un accumulateur à zéro.',
              'Chaque paire i,j donne la carte plateau[i][j], que l’on ajoute.',
              'On renvoie le total ; la validité de la chaîne est une précondition.'
            ]
          ),
          a(
            '6',
            'Choisir un parcours',
            'Après justification, vérification ciblée : quel parcours traite les chaînes dans l’ordre de leurs longueurs ? Réponds largeur ou profondeur.',
            'largeur',
            [
              'Pense à la structure qui traite les découvertes les plus anciennes en premier.',
              'La première somme trouvée en profondeur peut utiliser trop de cartes.'
            ],
            [
              'En largeur, les chaînes à une carte sont examinées avant celles à deux cartes.',
              'Chaque extension ajoute exactement une carte : une file maintient cet ordre par longueur.',
              'La première solution trouvée est donc de longueur minimale ; la profondeur ne donne pas cette garantie.'
            ],
            'Explique pourquoi le parcours en largeur convient à la recherche d’une chaîne la plus courte, contrairement au parcours en profondeur.'
          ),
          p(
            '7',
            'Explorer en largeur',
            'Écris explore(plateau,cible). Initialise une file de chaînes à une carte, dans l’ordre ligne puis colonne. Défile une chaîne, teste sa somme puis enfile ses extensions voisines non répétées, dans l’ordre croissant ligne/colonne. Renvoie la première solution ou None. Adaptation : code autonome ; recopie tes propres auxiliaires des questions 3 et 5 si nécessaire. Utilise des listes [i,j].',
            'explore',
            'plateau, cible',
            `def explore(plateau, cible):
    n, m = len(plateau), len(plateau[0])
    file = [[[i,j]] for i in range(n) for j in range(m)]
    while file:
        chemin = file.pop(0)
        if sum(plateau[i][j] for i,j in chemin) == cible:
            return chemin
        i0, j0 = chemin[-1]
        for i in range(max(0,i0-1),min(n,i0+2)):
            for j in range(max(0,j0-1),min(m,j0+2)):
                if [i,j] not in chemin:
                    file.append(chemin+[[i,j]])
    return None`,
            [
              [
                [[[2, 3]], 5],
                [
                  [0, 0],
                  [0, 1]
                ]
              ],
              [[[[4, 2]], 2], [[0, 1]]],
              [[[[1]], 3], null]
            ],
            [
              'La file contient des chemins entiers, pas seulement des sommets.',
              'Chaque extension crée une nouvelle liste pour éviter de modifier les autres chemins.'
            ],
            [
              'Dans les blancs officiels : a_visiter = file_init(), puis while not file_est_vide(a_visiter).',
              'On compare chaine_evalue(plateau,chemin) à cible. La condition de prolongement est (i,j) not in chemin.',
              'Le renvoi immédiat garantit la longueur minimale par l’ordre de la file ; après épuisement, None signale l’absence de solution.'
            ]
          ),
          a(
            '8',
            'Obtenir toutes les solutions',
            'Dans ton brouillon décris les modifications. Vérification ciblée : faut-il continuer l’exploration après la première solution ? oui/non.',
            'oui',
            [
              'Repère la ligne qui arrête toute la fonction.',
              'Toutes les solutions n’ont pas nécessairement la même longueur.'
            ],
            [
              'On crée une liste solutions avant la boucle.',
              'Au lieu de return chemin, on ajoute le chemin trouvé à solutions ; on poursuit les extensions pour garder toutes les longueurs (ou on coupe une branche si positivité et cible déjà atteinte).',
              'Après vidage de la file on renvoie solutions, vide si aucune chaîne ne convient. La simple suppression du return ne suffit pas à mémoriser les résultats.'
            ],
            'Décris sans écrire de code comment modifier explore pour renvoyer la liste de tous les chemins solutions, et pas seulement des plus courts.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Radiosondes et inventaire',
        context: `Un relevé est un dictionnaire : {'num_serie':623,'altitude':1150.0,'datetime':'2024-06-27T23:36:01.000000Z','latitude':38.38825,'longitude':27.09004}. frames contient quatre relevés : numéros 623,500,623,700 ; altitudes 620.1,6375.75,622.6,60000.0 ; chaque relevé possède les cinq clés de l’exemple. Une altitude valide est dans [0,35000].
Fonction donnée : nettoyage_datetime(chaine) concatène chaine[i] pour i de 0 à 9 dans date, puis chaine[i+11] pour i de 0 à 7 dans horaire, et renvoie date,horaire.
ABR de la figure 2 : racine 623, enfant gauche 500, enfant droit 700 ; 500 possède un enfant droit 575. Sonde(num_serie,latitude,longitude,date,gauche,droit) initialise ces attributs. L’arbre vide est Sonde(None,None,None,None,None,None), est_vide teste num_serie is None. Une feuille possède deux sous-arbres vides.
Schéma SQL : abonne(id_abonne,nom,prenom,email), sonde(num_serie,modele,constructeur,date_lancement), info_recuperation(ref,num_serie,id_abonne,date_recup,latitude,longitude). Les extraits complets sont dans les données SQL des ateliers concernés. Abonnés : (32,Détoile,Diane),(15,Petit,Claire),(24,Girard,Antoine),(16,Lemoine,Martin).`,
        questions: [
          a(
            '1',
            'Afficher une latitude',
            'Complète print(…) ; saisis l’expression donnant la latitude du dictionnaire enregistrement, avec des apostrophes.',
            "enregistrement['latitude']",
            [
              'Repère la clé qui décrit cette mesure.',
              'Le nom d’une clé textuelle doit être entouré de guillemets.'
            ],
            [
              'La valeur cherchée est associée à latitude.',
              'Un accès à un dictionnaire s’écrit dictionnaire[clé].',
              "La ligne complète est print(enregistrement['latitude'])."
            ]
          ),
          { question: '2', reuse: 0 },
          a(
            '3',
            'Compter les données',
            'Donne [len(frames),len(frames[1])] en JSON.',
            '[4,5]',
            [
              'Le premier len compte des relevés.',
              'Le second len porte sur un dictionnaire, donc compte ses clés.'
            ],
            [
              'frames est une liste de quatre dictionnaires.',
              'frames[1] est un seul relevé, qui comporte cinq paires clé-valeur.',
              'Les valeurs sont donc [4,5], indépendamment de la longueur des textes stockés.'
            ]
          ),
          { question: '4', reuse: 1 },
          { question: '5', reuse: 2 },
          p(
            '6',
            'Additionner les étapes',
            'Complète distance_totale. Adaptation : les positions sont fournies par dep et la distance de chaque paire successive par distances, de longueur max(0,len(dep)-1). Renvoie leur somme. Dans la copie, chaque terme doit être distance_haversine(dep[i],dep[i+1]) ; cette fonction géographique donnée n’est pas à réécrire.',
            'distance_totale',
            'dep, distances',
            `def distance_totale(dep, distances):
    total = 0
    for i in range(len(dep)-1):
        total += distances[i]
    return total`,
            [
              [
                [
                  [
                    [0, 0],
                    [1, 1],
                    [2, 2]
                  ],
                  [10, 7]
                ],
                17
              ],
              [[[[0, 0]], []], 0],
              [[[], []], 0]
            ],
            [
              'Une étape relie deux positions consécutives.',
              'Le dernier indice de départ n’est pas celui de la dernière position.'
            ],
            [
              'Pour n positions il y a n−1 segments, donc range(len(dep)-1).',
              'La ligne d’accumulation officielle est total += distance_haversine(dep[i],dep[i+1]).',
              'On renvoie total ; une liste à zéro ou une position donne zéro distance.'
            ]
          ),
          a(
            '7',
            'Créer une sonde',
            'Pour créer sonde623, quelle valeur doit porter num_serie ? Contrôle ciblé numérique.',
            '623',
            [
              'Le constructeur attend les données puis deux sous-arbres.',
              'Un sous-arbre vide est un objet Sonde, pas une sonde réelle de numéro nul.'
            ],
            [
              'On prépare un arbre vide v = Sonde(None,None,None,None,None,None).',
              "On utilise les données 623,38.38825,27.09004,'2024-06-27'.",
              "Une écriture est sonde623 = Sonde(623,38.38825,27.09004,'2024-06-27',v,v). Deux objets v distincts peuvent aussi être construits pour éviter tout partage si on les modifie ensuite."
            ],
            'Écris l’instruction créant sonde623 avec les quatre données fournies et deux sous-arbres vides conformes au modèle de la classe.'
          ),
          a(
            '8',
            'Insérer trois sondes',
            'Dessine l’ABR après insertion de 900,650,300. Contrôle : donne en JSON leurs parents respectifs dans cet ordre.',
            '[700,700,500]',
            [
              'À chaque comparaison choisis le sous-arbre gauche ou droit.',
              'Repars de la racine pour chaque nouvelle insertion.'
            ],
            [
              '900 dépasse 623 puis 700 : il devient fils droit de 700.',
              '650 dépasse 623 mais est inférieur à 700 : il devient fils gauche de 700.',
              '300 est inférieur à 623 puis à 500 : il devient fils gauche de 500. Les anciens nœuds restent en place.'
            ],
            'Reproduis l’arbre transcrit dans le contexte, ajoute successivement 900,650,300 et justifie les comparaisons de chaque insertion.'
          ),
          a(
            '9',
            'Lire les séries en ordre',
            'Quel parcours permet de lire les numéros dans l’ordre croissant ?',
            'infixe',
            [
              'Utilise la propriété d’ordre de chaque sous-arbre.',
              'La racine ne doit pas être visitée avant toutes les valeurs plus petites.'
            ],
            [
              'Un ABR place les petites valeurs dans son sous-arbre gauche.',
              'Le parcours gauche-racine-droite traite donc les valeurs dans l’ordre.',
              'Ce parcours est appelé infixe.'
            ]
          ),
          p(
            '10',
            'Rechercher récursivement',
            'Adaptation JSON : un arbre non vide est {num_serie,gauche,droit}, un arbre vide vaut None. Écris rechercher(arbre,numero) qui renvoie le numéro trouvé, ou None. La copie officielle doit renvoyer self au succès ; la version testée renvoie son numéro pour transporter le résultat.',
            'rechercher',
            'arbre, numero',
            `def rechercher(arbre, numero):
    if arbre is None:
        return None
    if numero == arbre['num_serie']:
        return arbre['num_serie']
    if numero < arbre['num_serie']:
        return rechercher(arbre['gauche'], numero)
    return rechercher(arbre['droit'], numero)`,
            [
              [[null, 2], null],
              [
                [
                  {
                    num_serie: 4,
                    gauche: { num_serie: 2, gauche: null, droit: null },
                    droit: null
                  },
                  2
                ],
                2
              ],
              [
                [
                  {
                    num_serie: 4,
                    gauche: null,
                    droit: { num_serie: 8, gauche: null, droit: null }
                  },
                  7
                ],
                null
              ]
            ],
            [
              'Traite l’arbre vide avant de lire son numéro.',
              'Une seule branche peut contenir le numéro recherché.'
            ],
            [
              'La signature officielle est rechercher(self,numero) ; si self.est_vide(), on renvoie None.',
              'On compare numero à self.num_serie ; en cas d’égalité, on renvoie self.',
              'Si numero est plus petit, on renvoie self.gauche.rechercher(numero), sinon self.droit.rechercher(numero).'
            ]
          ),
          a(
            '11',
            'Reconnaître la récursivité',
            'Vérification ciblée : la méthode rechercher s’appelle-t-elle sur des sous-arbres ? oui/non.',
            'oui',
            [
              'Compare le nom de la méthode définie et celui de la méthode appelée.',
              'Un appel à une autre méthode quelconque ne suffit pas à être récursif.'
            ],
            [
              'La méthode rechercher est invoquée depuis son propre corps.',
              'L’appel utilise un sous-arbre gauche ou droit : le problème devient plus petit.',
              'L’arbre vide est le cas d’arrêt ; cela constitue une définition récursive.'
            ],
            'Explique pourquoi rechercher est récursive et précise son cas d’arrêt.'
          ),
          a(
            '12',
            'Choisir une clé primaire',
            'Cite l’attribut prévu comme identifiant de abonne.',
            'id_abonne',
            [
              'Cherche un identifiant stable et unique.',
              'Un nom ou un prénom peut être partagé par plusieurs personnes.'
            ],
            [
              'Une clé primaire identifie chaque ligne sans ambiguïté et ne peut être nulle.',
              'id_abonne est conçu pour différencier les abonnés, contrairement aux noms et prénoms.',
              'On choisit id_abonne en imposant sa contrainte d’unicité ; l’extrait seul ne prouve pas qu’un autre attribut restera unique.'
            ],
            'Justifie pourquoi id_abonne peut servir de clé primaire et pourquoi la seule unicité observée sur quatre lignes ne suffit pas à définir une clé.'
          ),
          a(
            '13',
            'Identifier les références',
            'Donne les deux clés étrangères de info_recuperation, dans l’ordre num_serie puis identifiant abonné, sous forme de liste JSON.',
            '["num_serie","id_abonne"]',
            [
              'Une clé étrangère référence une clé d’une autre table.',
              'Ne confonds pas ref, identifiant de récupération, et une référence vers une autre relation.'
            ],
            [
              'num_serie fait référence à sonde.num_serie.',
              'id_abonne fait référence à abonne.id_abonne.',
              'ref identifie au contraire une récupération ; les clés étrangères demandées sont num_serie et id_abonne.'
            ]
          ),
          a(
            '14',
            'Lire une sélection SQL',
            'SELECT nom,prenom FROM abonne WHERE id_abonne>20 ; donne les lignes par id croissant en JSON [[nom,prenom],…].',
            '[["Girard","Antoine"],["Détoile","Diane"]]',
            [
              'Filtre les identifiants avant de projeter les colonnes.',
              'Le sujet ne demande pas les numéros dans le résultat.'
            ],
            [
              'Les identifiants strictement supérieurs à 20 sont 24 et 32.',
              'Les lignes correspondantes sont Girard Antoine et Détoile Diane.',
              'Seuls nom et prenom figurent dans SELECT. Un SQL sans ORDER BY ne garantit pas leur ordre ; le contrôle fixe ici l’ordre des identifiants.'
            ]
          ),
          s(
            '15',
            'Enregistrer une récupération',
            'Ajoute ref=14 : la sonde 480 a été retrouvée par Antoine Girard (id=24), le 2024-07-10, latitude 47.230, longitude 12.244. Termine par SELECT ref,num_serie,id_abonne,date_recup,latitude,longitude FROM info_recuperation WHERE ref=14 pour vérifier l’ajout.',
            sondeDb,
            `INSERT INTO info_recuperation VALUES(14,480,24,'2024-07-10',47.230,12.244);
SELECT ref,num_serie,id_abonne,date_recup,latitude,longitude FROM info_recuperation WHERE ref=14;`,
            [[14, 480, 24, '2024-07-10', 47.23, 12.244]],
            [
              'Associe chaque donnée à une colonne de la relation.',
              'Utilise l’identifiant de la personne, pas son nom.'
            ],
            [
              'L’abonné Antoine Girard porte id_abonne=24.',
              'La ligne à insérer respecte l’ordre ref,num_serie,id_abonne,date_recup,latitude,longitude.',
              "INSERT INTO info_recuperation VALUES(14,480,24,'2024-07-10',47.230,12.244) ajoute la récupération ; le SELECT final ne fait que vérifier l’état."
            ]
          ),
          s(
            '16',
            'Relier les récupérations aux abonnés',
            'Affiche le numéro de série, le nom de l’abonné et la date de récupération pour chaque récupération, dans l’ordre de ref.',
            sondeDb,
            `SELECT r.num_serie,a.nom,r.date_recup FROM info_recuperation AS r JOIN abonne AS a ON r.id_abonne=a.id_abonne ORDER BY r.ref;`,
            [
              [900, 'Petit', '2024-08-05'],
              [500, 'Girard', '2024-07-06'],
              [623, 'Petit', '2024-07-18'],
              [810, 'Détoile', '2024-06-10']
            ],
            [
              'Quelle relation contient le nom et quelle relation contient la date ?',
              'Relie les tables par l’identifiant abonné plutôt que par des valeurs de texte.'
            ],
            [
              'info_recuperation fournit le numéro et la date.',
              'abonne fournit le nom, grâce à la jointure r.id_abonne=a.id_abonne.',
              'On sélectionne les trois colonnes demandées. ORDER BY r.ref fixe uniquement l’ordre du contrôle.'
            ]
          )
        ]
      }
    ]
  },
  'annale-2025-groupe2-terminaison': {
    title: 'Asie 2025 — les trois exercices',
    introduction:
      'Parcours intégral du sujet 25-NSIJ1JA1 : arrêt des programmes, compression de Huffman et club de judo.',
    prerequisites: [
      'Boucles et analyse de chaînes.',
      'Arbres binaires et codage binaire.',
      'Dictionnaires et requêtes SQL.'
    ],
    adaptation:
      'La preuve d’indécidabilité se travaille sans exécuter de programme divergent. Les constructions de Huffman sont rédigées et contrôlées par un résultat ciblé ; une convention de départage explicite rend le codage reproductible. Les jeux SQL sont pédagogiques lorsque le sujet ne donne pas de lignes. Les deux premiers ateliers de terminaison sont conservés ; l’heuristique est retestée sans fournir les contre-exemples de la question suivante.',
    inventory: inventory2,
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Le problème de l’arrêt',
        context: `Un programme peut être stocké en chaîne et exécuté par exec. Étudie les programmes sur papier, sans lancer de boucle divergente.
Programme1 : x=10 ; y=10 ; tant que x>0 : x=x-1 puis y=y+1. Programme2 définit et appelle boucle_infinie(), dont le corps est while True: pass.
Les programmes 3 à 6 démarrent chacun avec x=10 : 3) while x!=0: x=x-2 ; 4) while x>0: x=x+2 ; 5) while x<0: x=x+4 ; 6) while x!=0: x=x-4.
On cherche arret(programme), qui doit toujours terminer et dire si exec(programme) termine. Essai1 : def arret_essai1(programme): exec(programme); return True. recherche(mot,texte), supposée disponible, indique si mot est une sous-chaîne de texte.`,
        questions: [
          { question: '1', reuse: 0 },
          a(
            '2',
            'Le code comme texte',
            'Après rédaction, contrôle ciblé : un fichier source Python contient-il une suite de caractères ? oui/non.',
            'oui',
            [
              'Distingue une représentation et son exécution.',
              'Stocker du code ne signifie pas lancer ce code.'
            ],
            [
              'Les instructions Python sont écrites avec des caractères : lettres, chiffres, espaces et signes.',
              'Une chaîne peut représenter ces caractères, y compris les sauts de ligne et l’indentation.',
              'Ainsi un programme source peut être stocké comme chaîne ; exec en interprète ensuite le contenu.'
            ],
            'Explique pourquoi tout programme Python source peut être vu comme une chaîne de caractères.'
          ),
          { question: '3', reuse: 1 },
          a(
            '4',
            'Critiquer un détecteur naïf',
            'arret_essai1 satisfait-elle l’exigence de toujours terminer ? oui/non.',
            'non',
            [
              'La deuxième instruction attend la fin de la première.',
              'Une expérience d’exécution n’est pas un décideur qui termine toujours.'
            ],
            [
              'La fonction lance effectivement le programme avec exec.',
              'S’il termine, elle atteint return True ; s’il ne termine pas, exec ne rend jamais la main.',
              'Elle ne répond donc pas False aux programmes divergents et n’est pas le décideur recherché.'
            ],
            'Décris ce que fait arret_essai1 et explique pourquoi elle ne résout pas le problème posé.'
          ),
          a(
            '5',
            'Expliquer Boyer-Moore',
            'Contrôle ciblé : dans une fenêtre, compare-t-on d’abord le motif depuis la droite ou depuis la gauche ? Réponds droite/gauche.',
            'droite',
            [
              'Pense au sens des comparaisons dans une fenêtre du texte.',
              'Un décalage peut éviter plusieurs positions sans les tester une à une.'
            ],
            [
              'On aligne le motif sur une fenêtre du texte et on compare les caractères de droite à gauche.',
              'En cas d’échec, une information pré-calculée sur le caractère rencontré et/ou le suffixe déjà reconnu permet un décalage sûr.',
              'On reprend sur la nouvelle fenêtre, jusqu’à trouver le motif ou dépasser le texte. Cette stratégie saute certaines positions au lieu de tester tous les départs.'
            ],
            'Explique succinctement le principe de Boyer-Moore : comparaison, décalage et arrêt. Le contrôle porte seulement sur le sens de comparaison.'
          ),
          p(
            '6',
            'Coder l’heuristique textuelle',
            'Écris arret_essai2(programme) : True si la sous-chaîne exacte "while" est absente, False sinon. N’exécute pas ce texte.',
            'arret_essai2',
            'programme',
            `def arret_essai2(programme):
    return 'while' not in programme`,
            [
              [['print(1)'], true],
              [['x=2\nprint(x)'], true],
              [['while x > 0:\n    x -= 1'], false]
            ],
            [
              'Cherche une sous-chaîne dans le paramètre texte.',
              'La réponse demandée est l’inverse du test de présence.'
            ],
            [
              "recherche('while',programme) renvoie la présence du motif.",
              'Il faut inverser ce booléen pour obtenir la règle de l’énoncé.',
              "return not recherche('while',programme) convient ; Python permet aussi return 'while' not in programme. Cela ne prouve rien sur l’exécution réelle."
            ],
            { revisionId: 'integral-2025-text-only-v2' }
          ),
          a(
            '7',
            'Réfuter les deux implications',
            'Dans ton brouillon donne les deux contre-exemples demandés. Contrôle : l’absence de while garantit-elle la terminaison ? oui/non.',
            'non',
            [
              'Une recherche de texte ignore le sens des instructions.',
              'Considère aussi les mécanismes de répétition autres que while.'
            ],
            [
              'Un programme contenant while False: pass termine alors que l’heuristique répond False.',
              'Sans while, from itertools import count suivi de for n in count(): pass parcourt indéfiniment un itérateur dans le modèle théorique, alors que l’heuristique répond True.',
              'Ces deux contre-exemples montrent que ni la présence ni l’absence du mot ne décide la terminaison. Une récursion infinie en Python réel atteint souvent RecursionError : mieux vaut ne pas la présenter comme une exécution sans arrêt.'
            ],
            'Produis un programme sans while qui ne termine pas et un programme contenant while qui termine ; justifie les deux comportements sans les exécuter.'
          ),
          a(
            '8',
            'Inverser la terminaison',
            'En supposant arret correcte et totale, écris terminaison_inverse dans ton brouillon. Contrôle : si arret(programme) vaut True, doit-elle boucler ou terminer ? Réponds boucler/terminer.',
            'boucler',
            [
              'Traduis exactement la négation du comportement annoncé.',
              'La fonction hypothétique arret doit être appelée, pas exec.'
            ],
            [
              'On appelle le décideur supposé pour connaître la terminaison de programme.',
              'Si arret(programme) vaut True, on entre dans boucle_infinie(), sinon on termine sans boucler.',
              'Un modèle est def terminaison_inverse(programme): suivi de if arret(programme): boucle_infinie(). Cette fonction n’est définissable que sous l’hypothèse du décideur.'
            ],
            'Écris une fonction terminaison_inverse(programme) qui termine si programme ne termine pas et ne termine pas dans le cas contraire, en supposant arret disponible et en utilisant boucle_infinie.'
          ),
          a(
            '9',
            'Étudier l’autoréférence',
            'programme_paradoxal est la chaîne "terminaison_inverse(programme_paradoxal)". Dans la branche où arret déclare qu’il termine, son exécution termine-t-elle ? oui/non.',
            'non',
            [
              'Raisonne séparément sur les deux réponses possibles du décideur.',
              'Le texte analysé et le texte exécuté sont ici le même programme.'
            ],
            [
              'Si arret(programme_paradoxal) répond True, l’exécution appelle terminaison_inverse, qui boucle : contradiction.',
              'Si elle répond False, terminaison_inverse termine immédiatement : contradiction encore.',
              'Les deux cas contredisent la correction supposée de arret ; il n’existe aucune réponse cohérente sous cette hypothèse.'
            ],
            'Étudie les deux cas possibles pour exec(programme_paradoxal), en montrant la contradiction dans chacun. Il ne s’agit pas de lancer réellement ce programme hypothétique.'
          ),
          a(
            '10',
            'Conclure la preuve',
            'Existe-t-il un algorithme total décidant la terminaison de tous les programmes ? oui/non.',
            'non',
            [
              'Reviens à l’hypothèse qui a produit les deux contradictions.',
              'Des détecteurs sur certains cas ne sont pas des décideurs universels.'
            ],
            [
              'On a supposé l’existence d’un décideur correct qui termine toujours.',
              'Cette hypothèse permet une construction autoréférente qui la contredit dans tous les cas.',
              'On rejette donc l’hypothèse : le problème général de l’arrêt est indécidable.'
            ],
            'Formule précisément la conclusion de la preuve sur la fonction arret et distingue-la d’une analyse de programmes particuliers.'
          ),
          a(
            '11',
            'Portée de l’impossibilité',
            'Cette impossibilité est-elle propre au langage Python ? oui/non.',
            'non',
            [
              'La preuve utilise le pouvoir de calcul général du langage.',
              'Changer de syntaxe ne supprime pas l’autoréférence.'
            ],
            [
              'La contradiction ne dépend pas des détails de syntaxe Python.',
              'Elle vaut pour les modèles de calcul universels et les langages ayant ce pouvoir d’expression.',
              'Des sous-langages restreints peuvent être décidables, mais aucun langage universel ne fournit un décideur général de l’arrêt.'
            ],
            'Explique si l’impossibilité est due aux limitations de Python ou à une limite théorique du calcul.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Compression de Huffman',
        context: `Texte étudié : txt="SIX ANANAS" (l’espace est un caractère). En Latin-1, chaque caractère occupe 8 bits. Codes utiles de la table : espace=20, A=41, I=49, N=4E, S=53, X=58 (hexadécimal).
Huffman : créer une feuille par symbole avec son effectif ; extraire les deux arbres de poids les plus faibles, les greffer sous une nouvelle racine portant leur somme, puis réinsérer le résultat. Les deux arbres extraits deviennent respectivement fils gauche et droit. Codage gauche=0, droite=1. Convention d’atelier pour lever les égalités : ordre initial des feuilles par première apparition dans txt ; poids croissants, ordre stable initial ; un arbre nouvellement créé est inséré avant les arbres de même poids (comme dans le sujet). Un arbre peut être transcrit [poids,gauche,droite] ou par les codes de ses feuilles. La réduction de taille s’entend ici hors stockage de la table et des métadonnées.`,
        questions: [
          a(
            '1',
            'Mesurer le texte Latin-1',
            'Donne [octets,bits] en JSON.',
            '[10,80]',
            ['Compte aussi l’espace entre les deux mots.', 'Ne confonds pas octets et bits.'],
            [
              'Le texte contient trois lettres, un espace et six lettres : dix caractères.',
              'Chaque caractère Latin-1 occupe un octet, soit huit bits.',
              'Il faut donc 10 octets, soit 80 bits.'
            ]
          ),
          a(
            '2',
            'Encoder en hexadécimal',
            'Écris les octets hexadécimaux de SIX ANANAS, séparés par des espaces.',
            '53 49 58 20 41 4E 41 4E 41 53',
            [
              'Traduis caractère après caractère avec la table.',
              'L’espace doit lui aussi être encodé.'
            ],
            [
              'S,I,X sont codés 53,49,58.',
              'L’espace donne 20 puis ANANAS donne 41 4E 41 4E 41 53.',
              'La concaténation est 53 49 58 20 41 4E 41 4E 41 53.'
            ]
          ),
          a(
            '3',
            'Compter les occurrences',
            'Donne le dictionnaire JSON symbole→effectif, en utilisant " " pour l’espace.',
            '{"S":2,"I":1,"X":1," ":1,"A":3,"N":2}',
            [
              'Compte les répétitions de chaque caractère distinct.',
              'Deux occurrences séparées dans le texte appartiennent au même symbole.'
            ],
            [
              'S apparaît au début et à la fin, I et X une fois chacun.',
              'L’espace apparaît une fois, A trois fois et N deux fois.',
              'Les effectifs sont S:2,I:1,X:1,espace:1,A:3,N:2.'
            ]
          ),
          a(
            '4',
            'Interpréter la somme',
            'La somme des effectifs compte-t-elle les caractères ou les symboles distincts ? Réponds caractères/symboles.',
            'caractères',
            [
              'Chaque position du texte est comptée exactement une fois.',
              'Le nombre de catégories est la taille du dictionnaire, pas la somme des valeurs.'
            ],
            [
              'Chaque effectif compte les positions portant un symbole.',
              'Ces groupes de positions ne se chevauchent pas et couvrent tout le texte.',
              'La somme est donc le nombre de caractères, ici 10.'
            ],
            'Précise à quoi correspond la somme des nombres d’occurrences et justifie-le.'
          ),
          p(
            '5',
            'Construire le dictionnaire',
            'Écris occurrence(texte), qui associe à chaque caractère son nombre d’apparitions. L’espace est conservé.',
            'occurrence',
            'texte',
            `def occurrence(texte):
    dico = {}
    for lettre in texte:
        if lettre in dico:
            dico[lettre] += 1
        else:
            dico[lettre] = 1
    return dico`,
            [
              [['aba'], { a: 2, b: 1 }],
              [[''], {}],
              [['x x'], { x: 2, ' ': 1 }]
            ],
            [
              'Distingue un caractère déjà rencontré d’un nouveau.',
              'Une nouvelle clé commence à une occurrence, pas à zéro.'
            ],
            [
              'La boucle parcourt texte et teste lettre in dico.',
              'Si la clé existe on augmente dico[lettre] ; sinon on lui attribue 1.',
              'On renvoie le dictionnaire après le parcours. Les blancs sont texte,dico,dico[lettre]=1,dico.'
            ]
          ),
          a(
            '6',
            'Construire l’arbre',
            'Construis l’arbre avec la convention du contexte. Contrôle : donne les poids des nouvelles racines, dans l’ordre des cinq greffes, en JSON.',
            '[2,3,4,6,10]',
            [
              'Maintiens la file triée après chaque greffe.',
              'Une égalité impose de respecter la convention de réinsertion.'
            ],
            [
              'L’ordre initial est I(1),X(1),espace(1),S(2),N(2),A(3). I et X fusionnent en 2, réinséré avant S et N.',
              'Espace(1) fusionne avec (I,X)(2) en 3. S et N fusionnent en 4 ; les deux poids 3 fusionnent en 6.',
              'Les poids 4 et 6 fusionnent en 10. L’arbre final est [[S,N],[[espace,[I,X]],A]], avec gauche=0 et droite=1.'
            ],
            'Dessine l’arbre de Huffman de SIX ANANAS en indiquant symboles, poids et arêtes 0/1 ; conserve-le pour les questions suivantes. Une autre convention d’égalité peut donner un autre arbre valide, mais cet atelier fixe la convention du contexte.'
          ),
          a(
            '7',
            'Lire le poids racine',
            'Que représente le poids de la racine ? Pour le contrôle, donne sa valeur.',
            '10',
            [
              'Chaque greffe additionne les effectifs de deux groupes disjoints.',
              'Un poids n’est ni la hauteur ni le nombre de feuilles.'
            ],
            [
              'Une feuille porte le nombre d’occurrences de son symbole.',
              'Chaque nœud interne porte la somme des effectifs de toutes ses feuilles.',
              'La racine couvre tous les caractères : son poids vaut donc la longueur du texte, 10.'
            ],
            'Explique à quoi correspond le poids de la racine de l’arbre construit.'
          ),
          a(
            '8',
            'Choisir un parcours',
            'Pour construire la table de codes en transportant le préfixe depuis la racine, choisis profondeur ou largeur.',
            'profondeur',
            [
              'Un code est le chemin complet de la racine à une feuille.',
              'Un simple parcours qui oublie le chemin ne produit pas les codes.'
            ],
            [
              'On part de la racine avec un préfixe vide.',
              'Un parcours en profondeur propage ce préfixe en ajoutant 0 ou 1 et l’enregistre aux feuilles.',
              'C’est l’approche usuelle, préfixe avec mémorisation du chemin ; un parcours en largeur portant aussi les préfixes serait également possible.'
            ],
            'Indique un type de parcours permettant de construire la table de codes et explique quelle information il faut conserver.',
            {}
          ),
          a(
            '9',
            'Construire la table de codage',
            'Avec la convention fixée, donne le dictionnaire JSON des codes de S,I,X,espace,A,N.',
            '{"S":"00","I":"1010","X":"1011"," ":"100","A":"11","N":"01"}',
            [
              'Lis chaque chemin sans perdre les premiers bits.',
              'Les codes sont des chaînes afin de conserver les zéros initiaux.'
            ],
            [
              'Le sous-arbre gauche de la racine contient S puis N : codes 00 et 01.',
              'À droite, A reçoit 11 ; le sous-arbre espace,(I,X) donne espace=100,I=1010,X=1011.',
              'La table ainsi obtenue est préfixe : aucun code de feuille n’est le début d’un autre.'
            ]
          ),
          a(
            '10',
            'Comparer les longueurs',
            'Les codes de cet arbre ont-ils tous la même longueur ? oui/non.',
            'non',
            [
              'Compare une feuille proche de la racine et une feuille profonde.',
              'Ne confonds pas longueur variable et décodage ambigu.'
            ],
            [
              'La longueur d’un code est la profondeur de sa feuille.',
              'S,N,A portent deux bits, l’espace trois et I,X quatre.',
              'Le code de Huffman est donc de longueur variable tout en restant décodable grâce à sa propriété préfixe.'
            ],
            'Justifie pourquoi ce code de Huffman est de longueur variable.'
          ),
          a(
            '11',
            'Encoder le texte compressé',
            'Donne la suite de bits de SIX ANANAS, sans séparateurs, avec la table construite selon la convention du contexte.',
            '0010101011100110111011100',
            [
              'Remplace chaque caractère dans son ordre d’apparition.',
              'Ne supprime pas l’espace avant d’encoder.'
            ],
            [
              'Les codes successifs sont 00 | 1010 | 1011 | 100 | 11 | 01 | 11 | 01 | 11 | 00.',
              'On les concatène sans séparateur, car le code est préfixe.',
              'Le résultat est 0010101011100110111011100, soit 25 bits.'
            ]
          ),
          a(
            '12',
            'Calculer la réduction',
            'Donne le taux de compression en %, sans le symbole %, avec un point décimal.',
            '68.75',
            [
              'Reprends le nombre de bits initial et le nombre de bits compressé.',
              'Le taux demandé mesure la réduction, pas la proportion restante.'
            ],
            [
              'La représentation initiale occupe 80 bits.',
              'Le codage Huffman utilise 25 bits : la réduction vaut 55 bits.',
              'Le taux est (80−25)/80 × 100 = 68.75 %, dans l’intervalle annoncé de 20 % à 90 %. Ce calcul omet le coût de la table de codage.'
            ],
            'Calcule le taux de compression avec la formule de l’énoncé et vérifie l’affirmation introductive, en indiquant que la table de codes n’est pas comptée.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Gestion du club de judo',
        context: `Schéma : adherent(numero-licence,taille-adherent,nom,prenom), kimono(id-kimono,taille-kimono), location(numero-licence,id-kimono,debut,fin). Les noms comportant un tiret sont cités entre guillemets doubles en SQL. Les identifiants de location sont des clés étrangères. Dates AAAA-MM-JJ ; fin='' signifie une location en cours. Les tailles sont en cm, multiples de 10.
Une licence : sexe (F/M), puis jour+mois+année (JJMMAAAA), cinq premières lettres du nom en majuscules, puis un nombre de 01 à 99 pour différencier les homonymes. Les noms ont plus de cinq caractères. Données illustratives : tab_adherents[0] = {'nom':'DUPOND','prenom':'CLEMENCE','annee':'1997','mois':'07','jour':'03','sexe':'F','numero-licence':'F03071997DUPON01'} ; tab_adherents[1] contient STEPHANIE, mêmes données, suffixe 02. extraire(s,i,j) renvoie s[i:j].`,
        questions: [
          s(
            '1',
            'Trouver les kimonos loués',
            'Affiche les numéros des kimonos actuellement loués, par numéro croissant.',
            judoDb,
            `SELECT "id-kimono" FROM location WHERE fin='' ORDER BY "id-kimono";`,
            [[25], [42]],
            [
              'Le statut est déduit de la date de fin.',
              'Une location historique avec une fin renseignée ne convient pas.'
            ],
            [
              'Une location active possède fin égale à la chaîne vide.',
              'Le numéro du kimono se trouve directement dans location.',
              'SELECT "id-kimono" FROM location WHERE fin=\'\' sélectionne donc les bons numéros ; l’ordre est fixé pour le contrôle.'
            ]
          ),
          s(
            '2',
            'Compter une taille',
            'Affiche le nombre de kimonos de taille 130 possédés par le club.',
            judoDb,
            `SELECT COUNT(*) FROM kimono WHERE "taille-kimono"=130;`,
            [[3]],
            [
              'La possession du club se lit dans kimono.',
              'Compter les locations compterait éventuellement plusieurs fois un même kimono.'
            ],
            [
              'On filtre la relation kimono sur taille-kimono=130.',
              'COUNT(*) compte les lignes obtenues, donc les kimonos de cette taille.',
              'Sur les données pédagogiques il y en a trois ; le sujet demande cette forme de requête indépendamment de leur location.'
            ]
          ),
          s(
            '3',
            'Identifier le locataire courant',
            'Affiche nom et prenom de la personne qui loue actuellement le kimono 42, en excluant ses anciens locataires.',
            judoDb,
            `SELECT a.nom,a.prenom FROM adherent a JOIN location l ON a."numero-licence"=l."numero-licence" WHERE l."id-kimono"=42 AND l.fin='';`,
            [['Martin', 'Luc']],
            [
              'Il faut à la fois une jointure et un filtre de location active.',
              'Le numéro 42 seul ne distingue pas l’historique de la location courante.'
            ],
            [
              'La jointure associe location et adherent par numero-licence.',
              "Le filtre impose id-kimono=42 et fin=''.",
              'Seul le locataire actuel est conservé, ici Martin Luc, et non Dupond Clémence.'
            ]
          ),
          s(
            '4',
            'Modifier les tailles',
            'Augmente de 10 cm les tailles des adhérents strictement inférieures à 160. Termine par SELECT "numero-licence","taille-adherent" FROM adherent ORDER BY "numero-licence".',
            judoDb,
            `UPDATE adherent SET "taille-adherent"="taille-adherent"+10 WHERE "taille-adherent"<160;
SELECT "numero-licence","taille-adherent" FROM adherent ORDER BY "numero-licence";`,
            [
              ['L1', 140],
              ['L2', 160],
              ['L3', 160]
            ],
            [
              'UPDATE doit lire l’ancienne valeur dans le calcul.',
              'La taille 160 n’est pas concernée par le filtre strict.'
            ],
            [
              'On cible adherent avec UPDATE.',
              'SET "taille-adherent"="taille-adherent"+10 conserve la valeur propre à chaque personne.',
              'WHERE "taille-adherent"<160 empêche de modifier les personnes déjà à 160 ou plus. Le SELECT final vérifie la mutation.'
            ]
          ),
          s(
            '5',
            'Supprimer un kimono',
            'Supprime le kimono 25 et les locations qui le référencent. Termine par SELECT "id-kimono" FROM kimono ORDER BY "id-kimono".',
            judoDb,
            `DELETE FROM location WHERE "id-kimono"=25;
DELETE FROM kimono WHERE "id-kimono"=25;
SELECT "id-kimono" FROM kimono ORDER BY "id-kimono";`,
            [[13], [14], [42]],
            [
              'Considère les références avant la suppression de la ligne principale.',
              'Ne supprime pas les adhérents ayant loué ce kimono.'
            ],
            [
              'location contient des références vers kimono.',
              'On supprime donc d’abord les locations où id-kimono=25.',
              'Puis on supprime le kimono lui-même ; les autres kimonos et adhérents restent présents.'
            ]
          ),
          a(
            '6',
            'Construire une licence',
            'Donne un numéro de licence possible pour Eddie Nirrer, masculin, né le 12/10/2021 ; utilise le suffixe 01.',
            'M12102021NIRRE01',
            ['Découpe le numéro en quatre zones.', 'Le prénom n’intervient pas dans la licence.'],
            [
              'Le sexe donne M et la date donne 12102021.',
              'Les cinq premières lettres de Nirrer sont NIRRE.',
              'Avec le suffixe choisi 01, on obtient M12102021NIRRE01.'
            ]
          ),
          a(
            '7',
            'Décoder une licence',
            'Pour M23091974MARTI01, donne [date au format JJ/MM/AAAA, nom possible] en JSON, en choisissant MARTIN comme nom.',
            '["23/09/1974","MARTIN"]',
            [
              'Repère les positions du jour, du mois et de l’année.',
              'La licence ne permet pas de retrouver de manière unique tout le nom.'
            ],
            [
              'Après M, les huit caractères 23091974 indiquent le 23 septembre 1974.',
              'Le préfixe du nom est MARTI.',
              'MARTIN est donc un nom possible, parmi d’autres commençant par MARTI.'
            ]
          ),
          a(
            '8',
            'Lire le deuxième prénom',
            'Que vaut tab_adherents[1]["prenom"] ? Donne le texte sans guillemets.',
            'STEPHANIE',
            [
              'L’indice 1 désigne le deuxième dictionnaire.',
              'La clé prenom ne désigne pas le nom de famille.'
            ],
            [
              'tab_adherents[1] correspond à la seconde sœur.',
              'Son champ prenom est STEPHANIE.',
              'C’est cette chaîne qui est lue, sans modifier le tableau.'
            ]
          ),
          a(
            '9',
            'Accéder à une licence',
            'Écris l’expression donnant la licence de la première adhérente ; utilise des apostrophes pour la clé.',
            "tab_adherents[0]['numero-licence']",
            [
              'Commence par choisir l’élément du tableau.',
              'Le tiret appartient ici au texte de la clé.'
            ],
            [
              'La première adhérente est à l’indice 0.',
              'Sa licence est stockée sous la clé numero-licence.',
              "L’expression est tab_adherents[0]['numero-licence'], dont la valeur est F03071997DUPON01."
            ]
          ),
          p(
            '10',
            'Compter par année',
            'Écris nombre_adherents(table,annee) : compte les dictionnaires dont la clé annee correspond à l’année demandée, donnée comme chaîne.',
            'nombre_adherents',
            'table, annee',
            `def nombre_adherents(table, annee):
    compteur = 0
    for adherent in table:
        if adherent['annee'] == annee:
            compteur += 1
    return compteur`,
            [
              [[[{ annee: '2000' }, { annee: '2001' }, { annee: '2000' }], '2000'], 2],
              [[[], '1990'], 0],
              [[[{ annee: '2002' }], '1990'], 0]
            ],
            [
              'Un compteur est augmenté seulement pour les lignes satisfaisant le critère.',
              'Compare des chaînes à des chaînes.'
            ],
            [
              'Le compteur commence à zéro.',
              "Pour chaque adherent, on teste adherent['annee']==annee puis on augmente compteur d’une unité.",
              'On renvoie le compteur après la boucle, y compris quand le tableau est vide.'
            ]
          ),
          p(
            '11',
            'Trouver tous les plus âgés',
            'Écris adherent_plus_age(table), pour un tableau non vide. Compare seulement les années et renvoie tous les dictionnaires portant la plus petite année, dans l’ordre initial.',
            'adherent_plus_age',
            'table',
            `def adherent_plus_age(table):
    annee_min = table[0]['annee']
    resultat = []
    for adherent in table:
        if adherent['annee'] < annee_min:
            annee_min = adherent['annee']
            resultat = [adherent]
        elif adherent['annee'] == annee_min:
            resultat.append(adherent)
    return resultat`,
            [
              [
                [[{ annee: '2000' }, { annee: '1990' }, { annee: '1990' }]],
                [{ annee: '1990' }, { annee: '1990' }]
              ],
              [[[{ annee: '2002' }]], [{ annee: '2002' }]],
              [[[{ annee: '1980' }, { annee: '1990' }]], [{ annee: '1980' }]]
            ],
            [
              'L’année la plus petite correspond aux personnes les plus âgées.',
              'Un nouveau minimum remplace la liste courante ; une égalité la complète.'
            ],
            [
              'On initialise l’année minimale avec celle de la première personne.',
              'Si on trouve une année plus ancienne, on remplace le minimum et sa liste de personnes.',
              'En cas d’égalité on ajoute la personne ; ainsi tous les ex æquo sont conservés sans mélanger les années.'
            ]
          ),
          p(
            '12',
            'Vérifier une licence',
            'Écris verification_licence(adherent). Vérifie les zones sexe, jour, mois, année et cinq lettres du nom (majuscule) dans numero-licence. On suppose le format 16 caractères et le suffixe 01…99 valides ; on contrôle ici la cohérence avec les descripteurs. Les tranches Python sont autorisées pour extraire.',
            'verification_licence',
            'adherent',
            `def verification_licence(adherent):
    no = adherent['numero-licence']
    return (no[0:1] == adherent['sexe'] and
            no[1:3] == adherent['jour'] and
            no[3:5] == adherent['mois'] and
            no[5:9] == adherent['annee'] and
            no[9:14] == adherent['nom'][:5].upper())`,
            [
              [
                [
                  {
                    nom: 'DUPOND',
                    sexe: 'F',
                    jour: '03',
                    mois: '07',
                    annee: '1997',
                    'numero-licence': 'F03071997DUPON01'
                  }
                ],
                true
              ],
              [
                [
                  {
                    nom: 'DUPOND',
                    sexe: 'M',
                    jour: '03',
                    mois: '07',
                    annee: '1997',
                    'numero-licence': 'F03071997DUPON01'
                  }
                ],
                false
              ],
              [
                [
                  {
                    nom: 'MARTIN',
                    sexe: 'M',
                    jour: '23',
                    mois: '09',
                    annee: '1974',
                    'numero-licence': 'M23091974DUPON01'
                  }
                ],
                false
              ],
              [
                [
                  {
                    nom: 'MARTIN',
                    sexe: 'M',
                    jour: '24',
                    mois: '09',
                    annee: '1974',
                    'numero-licence': 'M23091974MARTI01'
                  }
                ],
                false
              ]
            ],
            [
              'Écris les bornes de chaque zone avant les comparaisons.',
              'Toutes les zones doivent être correctes simultanément.'
            ],
            [
              'On extrait [0:1] pour le sexe, [1:3] pour le jour et [3:5] pour le mois.',
              'L’année est [5:9] et le début du nom [9:14], comparé aux cinq premières lettres en majuscules.',
              'On relie les cinq égalités par and ; une seule incohérence suffit à renvoyer False. Le contrôle du suffixe est supposé acquis par le contrat.'
            ]
          )
        ]
      }
    ]
  }
};

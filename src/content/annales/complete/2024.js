import { answer, python, sql } from '../helpers.js';
import { tuple } from '../../../domain/python-value.js';

const a = (question, title, prompt, value, hints, resolution, writingPrompt) =>
  answer(title, prompt, value, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: 'Relis les hypothèses et vérifie les bornes avant de conclure.',
    ...(writingPrompt ? { writingPrompt } : {})
  });
const p = (question, title, prompt, name, starter, solution, cases, hints, resolution) =>
  python(title, prompt, name, starter, solution, cases, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: 'Vérifie le cas limite et place le retour au bon niveau d’indentation.'
  });
const s = (question, title, prompt, setup, solution, expected, hints, resolution, extras = {}) =>
  sql(title, prompt, setup, solution, expected, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: 'Vérifie la cible du filtre et les colonnes effectivement renvoyées.',
    ...extras
  });
const state = `def etat_suivant(etat):
    suivant=[len(etat)]
    for v in etat:
        if v>1:
            suivant.append(v-1)
    suivant.sort()
    return suivant
`;
const trace = [
  { lat: 46.03494, lon: 7.09953, alt: 1457, tsp: 1689008478 },
  { lat: 46.03522, lon: 7.09947, alt: 1447, tsp: 1689008481 },
  { lat: 46.03588, lon: 7.09885, alt: 1440, tsp: 1689008484 },
  { lat: 46.03635, lon: 7.09819, alt: 1439, tsp: 1689008487 },
  { lat: 46.03695, lon: 7.09812, alt: 1433, tsp: 1689008490 }
];
const tabTrace = trace.map((pt) => [
  String(pt.lat),
  String(pt.lon),
  String(pt.alt),
  String(pt.tsp)
]);
const trails = `CREATE TABLE trails(id INTEGER PRIMARY KEY,lieu TEXT,dist REAL,temps REAL,denivele_p INTEGER,denivele_n INTEGER);
INSERT INTO trails VALUES (1,'Mont Blanc',21.3,3,1919,1898),(5,'Saint Pardoux',24,2,40,40),(2,'Mont Blanc',171,30,10000,10000),(6,'Ile de Ré',92,7.5,320,320);`;
const distance = `import math
def distance(p1,p2):
    a=math.radians(p1['lat'])
    b=math.radians(p2['lat'])
    delta=math.radians(p1['lon']-p2['lon'])
    v=math.sin(a)*math.sin(b)+math.cos(a)*math.cos(b)*math.cos(delta)
    return 6371000*math.acos(max(-1,min(1,v)))
`;
const people = `class Personne:
    def __init__(self,num,n,p,a_naiss,a_entree):
        self.num_badge=num
        self.nom=n
        self.prenom=p
        self.annee_naissance=a_naiss
        self.annee_entree=a_entree
`;
const staff = [
  [112, 'LESIEUR', 'Isabelle', 1982, 2005],
  [2122, 'VASSEUR', 'Adrien', 1962, 1980],
  [135, 'HADJI', 'Hakim', 1992, 2015]
];
const personnel = `CREATE TABLE Centre(num INTEGER PRIMARY KEY,nom TEXT,num_tel TEXT,ville TEXT);
CREATE TABLE Personnel(num_badge INTEGER PRIMARY KEY,nom TEXT,prenom TEXT,num_centre INTEGER REFERENCES Centre(num),annee_naiss INTEGER,annee_debut INTEGER);
INSERT INTO Centre VALUES (1,'Normandie','0450646859','Caen'),(2,'PACA','0450646859','Marseille'),(3,'Nord','0320000000','Lille');
INSERT INTO Personnel VALUES (112,'LESIEUR','Isabelle',1,1982,2005),(2122,'VASSEUR','Adrien',2,1962,1980),(135,'HADJI','Hakim',1,1992,2015),(200,'MARTIN','Sara',3,1988,2015),(201,'DUPONT','Lina',3,1990,2020),(202,'ROUX','Paul',3,1989,2021),(203,'PETIT','Anne',3,1980,2014);`;
const staffMethod = (question, title, prompt, signature, body, call, cases, hints, resolution) => {
  const prefix = `${people}\nclass Personnel:\n    def __init__(self):\n        self.liste=[]\n`;
  const adapter = `\ndef tester(lignes${signature.includes('annee)') ? ',annee' : signature.includes('num)') ? ',num' : ''}):\n    personnel=Personnel()\n    personnel.liste=[Personne(*ligne) for ligne in lignes]\n    return ${call}`;
  return p(
    question,
    title,
    prompt,
    'tester',
    `${prefix}    def ${signature}:\n        pass\n${adapter}`,
    `${prefix}    def ${signature}:\n${body}\n${adapter}`,
    cases,
    hints,
    resolution
  );
};

export default {
  'annale-2024-centres-etrangers-solitaire': {
    title: 'Sujet bis intégral 2024 — Solitaire, routage et trails',
    introduction:
      'Ce sujet bis étudie les répétitions d’un jeu de cartes, les réseaux IPv4 et les statistiques de traces de trail.',
    prerequisites: [
      'Listes triées, objets et historique d’états.',
      'Masques IPv4 et tables de routage.',
      'Dictionnaires, différences successives, trigonométrie et SQL.'
    ],
    adaptation:
      'Sujet 24-NSIG11BIS conservé et identifié explicitement. Toutes les questions des trois exercices sont couvertes. Les tableaux de routage et dessins deviennent des listes et un brouillon de justification ; le contrôle ciblé ne note pas la rédaction libre. Les fonctions de distance sont contrôlées via un adaptateur arrondissant à trois décimales, sans arrondir leur résultat réel. Les données GPS sont fournies sans lecture de fichier.',
    inventory: [
      'e1:1',
      'e1:2',
      'e1:3',
      'e1:4',
      'e1:5',
      'e1:6',
      'e1:7',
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
      'e3:11'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Solitaire bulgare',
        context:
          'Un état est la liste triée des tailles des piles, toutes strictement positives. À chaque tour, on retire une carte de chaque pile, les piles vidées disparaissent et les cartes prélevées forment une nouvelle pile. Exemple : [4,6,10]→[3,3,5,9]. Un état stable se reproduit dès le tour suivant ; un cycle non stable comporte plusieurs états. La classe Partie initialise self.courant=[nb_cartes] et self.precedents=[]. suivante mémorise l’ancien état puis remplace courant ; est_cyclique renvoie self.courant in self.precedents.',
        questions: [
          { question: '1', reuse: 0 },
          a(
            '2',
            'Observer le cycle de neuf cartes',
            'Pars de [9], poursuis jusqu’à la première répétition. Donne la longueur du cycle non stable.',
            4,
            [
              'Trie les tailles après chaque tour et garde l’historique.',
              'Distingue les états avant l’entrée dans le cycle de ceux qui se répètent.'
            ],
            [
              'Les premiers états sont [9],[1,8],[2,7],[1,2,6],[1,3,5],[2,3,4].',
              'On obtient ensuite [1,2,3,3], puis [1,2,2,4], puis [1,1,3,4], et de nouveau [2,3,4].',
              'Le cycle contient donc quatre états distincts : [2,3,4]→[1,2,3,3]→[1,2,2,4]→[1,1,3,4]→[2,3,4]. Aucune répétition n’est immédiate : il n’y a pas de stabilité.'
            ],
            'Écris tous les états depuis [9] jusqu’à la première répétition, délimite le cycle et justifie qu’il est non stable. Le contrôle vérifie uniquement sa longueur.'
          ),
          p(
            '3',
            'Compléter la méthode suivante',
            'Complète suivante : enregistre l’état courant, puis calcule et affecte l’état suivant. L’adaptateur renvoie [courant,precedents] après un tour.',
            'tester_suivante',
            'class Partie:\n    def __init__(self,etat):\n        self.courant=etat\n        self.precedents=[]\n    def suivante(self):\n        self.precedents.append(...)\n        valeurs=self.courant\n        suiv=[len(valeurs)]\n        for v in valeurs:\n            if v>1:\n                suiv.append(v-1)\n        suiv.sort()\n        self.courant=...\ndef tester_suivante(etat):\n    partie=Partie(etat)\n    partie.suivante()\n    return [partie.courant,partie.precedents]',
            'class Partie:\n    def __init__(self,etat):\n        self.courant=etat\n        self.precedents=[]\n    def suivante(self):\n        self.precedents.append(self.courant)\n        valeurs=self.courant\n        suiv=[len(valeurs)]\n        for v in valeurs:\n            if v>1:\n                suiv.append(v-1)\n        suiv.sort()\n        self.courant=suiv\ndef tester_suivante(etat):\n    partie=Partie(etat)\n    partie.suivante()\n    return [partie.courant,partie.precedents]',
            [
              [[[4, 6, 10]], [[3, 3, 5, 9], [[4, 6, 10]]]],
              [[[1, 1, 1]], [[3], [[1, 1, 1]]]],
              [[[1, 2, 3]], [[1, 2, 3], [[1, 2, 3]]]]
            ],
            [
              'L’historique doit recevoir l’état d’avant la transformation.',
              'Le nouvel état est une nouvelle liste : l’ancien reste accessible dans precedents.'
            ],
            [
              'La ligne15 devient self.precedents.append(self.courant). Comme l’algorithme ne modifie pas cette liste sur place, sa référence historique est conservée correctement.',
              'suiv commence avec le nombre initial de piles ; les restes positifs sont ajoutés puis triés.',
              'La ligne22 devient self.courant=suiv. Affecter valeurs ici annulerait toute l’évolution et rendrait à tort toute partie stable.'
            ]
          ),
          p(
            '4',
            'Tester la stabilité',
            'Écris est_stable(self). Elle compare courant au dernier état précédent ; s’il n’y en a pas, elle renvoie False.',
            'tester_stable',
            'class Partie:\n    def est_stable(self):\n        pass\ndef tester_stable(courant,precedents):\n    partie=Partie()\n    partie.courant=courant\n    partie.precedents=precedents\n    return partie.est_stable()',
            'class Partie:\n    def est_stable(self):\n        return len(self.precedents)>0 and self.courant==self.precedents[-1]\ndef tester_stable(courant,precedents):\n    partie=Partie()\n    partie.courant=courant\n    partie.precedents=precedents\n    return partie.est_stable()',
            [
              [[[1, 2, 3], []], false],
              [
                [
                  [1, 2, 3],
                  [[6], [1, 2, 3]]
                ],
                true
              ],
              [
                [
                  [2, 3, 4],
                  [
                    [2, 3, 4],
                    [1, 1, 3, 4]
                  ]
                ],
                false
              ]
            ],
            [
              'Vérifie d’abord si un dernier état précédent existe.',
              'Une répétition ancienne ne signifie pas stabilité.'
            ],
            [
              'Un historique vide ne permet aucune comparaison avec un tour antérieur ; le garde évite aussi l’IndexError sur [-1].',
              'L’égalité de listes compare toutes les tailles dans l’ordre ; puisque les listes sont triées, elle compare bien les états.',
              'Seul precedents[-1] doit être comparé à courant. Un test d’appartenance général reconnaîtrait aussi les cycles de longueur supérieure à un.'
            ]
          ),
          { question: '5', reuse: 2 },
          a(
            '6',
            'Concevoir les tests',
            'Après avoir proposé des tests justifiés, donne les réponses attendues de partie_stable pour [1,2,9,10,12,15], en JSON.',
            '[true,false,false,true,false,true]',
            [
              'Choisis au moins un point fixe, un cycle et une partie avec plusieurs étapes.',
              'Une série de tests peut détecter des erreurs mais ne prouve pas toute correction.'
            ],
            [
              'Une carte est déjà stable ; deux cartes alternent [2] et [1,1] : ces cas vérifient les petites entrées.',
              'Neuf et douze cartes finissent en cycles non stables ; dix et quinze se stabilisent sur les partitions triangulaires.',
              'Les assertions sont respectivement True,False,False,True,False,True. Elles contrôlent les deux issues et évitent une fonction constante, sans constituer une preuve générale.'
            ],
            'Propose des assertions pour partie_stable en expliquant la propriété contrôlée par chaque cas. Le contrôle vérifie seulement les six résultats attendus.'
          ),
          a(
            '7',
            'Choisir un tri adapté',
            'Quel tri classique est adapté lorsque seule la nouvelle valeur len(valeurs) est mal placée ? Donne « insertion ».',
            'insertion',
            [
              'Les restes v−1 gardent déjà leur ordre relatif.',
              'Cherche un tri qui profite d’un tableau presque trié.'
            ],
            [
              'Les tailles initiales sont triées ; soustraire un puis supprimer les zéros conserve cet ordre.',
              'Il suffit donc d’insérer la valeur len(valeurs) à sa place dans cette suite ordonnée.',
              'Le tri par insertion est adapté : un parcours et quelques décalages suffisent ici, en temps linéaire dans le nombre de piles. Un tri par sélection ne profite pas de cet ordre et garde un coût quadratique.'
            ],
            'Nomme un tri classique plus efficace pour ce cas presque trié et justifie avec le nombre d’éléments à repositionner. La comparaison vise les tris scolaires classiques ; Python utilise déjà un tri adaptatif performant.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Adressage et tables RIP',
        context:
          'Réseaux : A=192.168.64.0/21 (255.255.248.0), B=192.168.192.0/24, C=192.168.193.0/24, D=192.168.128.0/23 (255.255.254.0). R1 relie A et D : D=192.168.128.1. R2 relie A (192.168.64.2) et B (192.168.192.1). R3 relie B et C : C=192.168.193.1. Après la question4, R4 relie D (192.168.128.2) et C (192.168.193.2). Une route directe a passerelle0.0.0.0 et coût0 ; le franchissement d’un routeur supplémentaire ajoute un saut. On utilise les plus petites IP hôtes libres pour compléter les interfaces. Les questions5et6 précèdent le découpage de D.',
        questions: [
          a(
            '1',
            'Identifier les réseaux des postes',
            'Pour 192.168.129.3 ;192.168.194.2 ;192.168.192.7 ;192.168.72.25, donne [réseau1,réseau2,réseau3,réseau4] en JSON (AUCUN si nécessaire).',
            '["D","AUCUN","B","AUCUN"]',
            [
              'Calcule les intervalles du troisième octet couverts par chaque masque.',
              'Le bloc /21 de A ne commence pas à zéro.'
            ],
            [
              'A couvre les troisièmes octets64 à71 ; D couvre128 et129 ; B couvre192 ; C couvre193.',
              '129.3 est donc dans D et192.7 dans B.',
              '194.2 n’appartient à aucun bloc et72.25 est juste après A. La réponse est [D,AUCUN,B,AUCUN].'
            ]
          ),
          a(
            '2',
            'Compter les hôtes',
            'Donne [nombre maximal d’hôtes de A,nombre maximal d’hôtes de D] en JSON.',
            '[2046,510]',
            [
              'Le nombre de bits hôtes est32 moins la longueur du préfixe.',
              'Retire l’adresse réseau et l’adresse de diffusion.'
            ],
            [
              'A laisse11bits d’hôtes :2^11=2048 adresses.',
              'D laisse9bits d’hôtes :2^9=512 adresses.',
              'En retranchant les deux adresses réservées, A permet2046 hôtes et D510 ; les interfaces des routeurs consomment aussi des adresses dans ces capacités.'
            ]
          ),
          a(
            '3',
            'Compléter les interfaces',
            'Donne [IP de R1 sur A,IP de R3 sur B] avec les plus petites adresses hôtes libres.',
            '["192.168.64.1","192.168.192.2"]',
            [
              'La première adresse du bloc est réservée au réseau.',
              'Vérifie les interfaces déjà utilisées par R2.'
            ],
            [
              'Sur A,192.168.64.0 est le réseau et192.168.64.2 est occupée parR2.',
              'La plus petite adresse disponible pourR1 est192.168.64.1.',
              'Sur B,192.168.192.1 est déjà attribuée àR2 : R3 prend192.168.192.2.'
            ]
          ),
          a(
            '4',
            'Construire la table de R2',
            'Pour les destinations [A,B,C,D], donne les couples [passerelle,sauts] en JSON.',
            '[["0.0.0.0",0],["0.0.0.0",0],["192.168.192.2",1],["192.168.64.1",1]]',
            [
              'Une destination directement connectée ne demande aucune passerelle.',
              'La passerelle doit être joignable sur un réseau directement connecté.'
            ],
            [
              'A et B sont les deux réseaux auxquelsR2 est connecté : les routes sont directes, coût0.',
              'Pour C, R2 envoie auR3 via192.168.192.2 ; pour D, il envoie auR1 via192.168.64.1.',
              'La table complète reprend les masques de A/21,B/24,C/24,D/23 et les quatre couples : (0.0.0.0,0),(0.0.0.0,0),(192.168.192.2,1),(192.168.64.1,1).'
            ],
            'Rédige la table complète de R2 avec réseau,masque,passerelle et sauts. Le contrôle vérifie passerelles et sauts dans l’ordre A,B,C,D.'
          ),
          a(
            '5',
            'Échanger une fois avec R4',
            'Après réception des tables de R1 et R3, donne les couples [passerelle,sauts] de R4 pour [A,B,C,D].',
            '[["192.168.128.1",1],["192.168.193.1",1],["0.0.0.0",0],["0.0.0.0",0]]',
            [
              'Ajoute un saut aux distances annoncées par les voisins.',
              'Garde les routes directes plutôt qu’une route indirecte plus longue.'
            ],
            [
              'R4 connaît directement C et D : ces routes restent de coût0 et sans passerelle.',
              'R1 annonce A à distance0 : via son interface192.168.128.1, R4 apprend A à distance1. R3 annonce B à distance0 : R4 apprend B via192.168.193.1 à distance1.',
              'Les autres annonces donnent des distances plus grandes et ne remplacent pas ces routes. La table conserve les masques /21,/24,/24,/23 des quatre réseaux.'
            ],
            'Construis la nouvelle table de R4 après un seul échange. Justifie les routes retenues face aux annonces concurrentes ; le contrôle porte sur les quatre couples dans l’ordre A,B,C,D.'
          ),
          a(
            '6',
            'Suivre les datagrammes',
            'Le poste B192.168.192.17 utilise par défaut R2. Donne les routeurs traversés vers193.17,129.17,65.17 puis192.27 (préfixe192.168), sous forme JSON.',
            '[["R2","R3"],["R2","R1"],["R2"],[]]',
            [
              'Le poste choisit sa passerelle avant que les routeurs choisissent leur route.',
              'Une destination du même réseau B se rejoint directement.'
            ],
            [
              'Vers C, le poste envoie àR2, puisR2 àR3 ; vers D, R2 choisit R1.',
              'Vers192.168.65.17 qui appartient àA, seulR2 est traversé car il est directement connecté àA.',
              'Vers192.168.192.27, le poste reste dans B et ne traverse aucun routeur. La proximité deR3 surB ne remplace pas la passerelle statique explicitement choisie.'
            ]
          ),
          a(
            '7',
            'Couper D en deux',
            'Donne [[réseau1,masque1],[réseau2,masque2]] après découpage de D en deux blocs égaux.',
            '[["192.168.128.0","255.255.255.0"],["192.168.129.0","255.255.255.0"]]',
            [
              'Un découpage en deux utilise un bit supplémentaire pour le préfixe.',
              'D contient exactement deux valeurs du troisième octet.'
            ],
            [
              'Le réseauD/23 contient512 adresses ; deux blocs égaux en contiennent256 chacun.',
              'Le nouveau préfixe est /24, donc le masque255.255.255.0.',
              'Les deux sous-réseaux sont192.168.128.0/24 et192.168.129.0/24, avec respectivement254 adresses hôtes utilisables.'
            ]
          ),
          a(
            '8',
            'Stabiliser les nouvelles tables',
            'D1=128.0/24 relieR1 etR4 ; D2=129.0/24 relie seulementR1. Donne les couples passerelle/sauts de R1 puis R4 pour [A,B,C,D1,D2].',
            '[[["0.0.0.0",0],["192.168.64.2",1],["192.168.128.2",1],["0.0.0.0",0],["0.0.0.0",0]],[["192.168.128.1",1],["192.168.193.1",1],["0.0.0.0",0],["0.0.0.0",0],["192.168.128.1",1]]]',
            [
              'Distingue les deux nouvelles destinations au lieu de garder l’ancien /23.',
              'Depuis chaque routeur, cherche d’abord les réseaux directement raccordés.'
            ],
            [
              'On choisit192.168.129.1 pour la nouvelle interface deR1 surD2. Ses interfaces surA etD1 restent64.1 et128.1 ; R4 garde128.2 surD1 et193.2 surC.',
              'R1 dessert directement A,D1,D2 ; B passe parR2 avec un saut et C parR4 avec un saut. Le détour parR2,R3 pourC coûte deux sauts et est abandonné.',
              'R4 dessert directement C,D1 ; A etD2 passent parR1 avec un saut ; B passe parR3 avec un saut. Les masques sont A/21 et /24 pour toutes les autres destinations.'
            ],
            'Écris les tables complètes deR1 etR4 après convergence RIP, en donnant une IP possible pour toute nouvelle interface. Le contrôle compare les passerelles et sauts ; vérifie aussi les masques dans ta rédaction.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Traces GPS et trails',
        context: `Une trace est une liste d’au moins deux points. Chaque ligne CSV contient latitude(degrés),longitude(degrés),altitude(mètres),timestamp(secondes depuis1970). Après lecture, les quatre valeurs sont des chaînes : ${JSON.stringify(tabTrace)}. Après conversion : ${JSON.stringify(trace)}. Pour les fonctions générales de liste, l’atelier ajoute des cas vide/singleton lorsque leur sens est évident. Relation trails(id,lieu,dist,temps,denivele_p,denivele_n) : (1,Mont Blanc,21.3,3,1919,1898),(5,Saint Pardoux,24,2,40,40),(2,Mont Blanc,171,30,10000,10000),(6,Ile de Ré,92,7.5,320,320).`,
        questions: [
          a(
            '1',
            'Lire la dernière longitude',
            'Donne l’instruction Python qui affiche la longitude du dernier point de tab_trace.',
            'print(tab_trace[-1][1])',
            [
              'Le dernier élément peut se lire avec un indice négatif.',
              'Les indices des quatre colonnes commencent à zéro.'
            ],
            [
              'tab_trace[-1] sélectionne la dernière ligne, indépendamment du nombre de points.',
              'La longitude est sa deuxième valeur : indice1.',
              'print(tab_trace[-1][1]) affiche donc uniquement7.09812 sur l’extrait. Écrire[2] sélectionnerait l’altitude.'
            ]
          ),
          p(
            '2',
            'Convertir les lignes en points',
            'Complète creation_trace(tab_trace) : lat et lon deviennent float, alt et tsp deviennent int ; chaque point est un nouveau dictionnaire.',
            'creation_trace',
            'def creation_trace(tab_trace):\n    trace=[]\n    for enregistrement in tab_trace:\n        pt={}\n        pt["lat"]=float(enregistrement[0])\n        # complète les trois autres champs\n        trace.append(pt)\n    return trace',
            'def creation_trace(tab_trace):\n    trace=[]\n    for enregistrement in tab_trace:\n        pt={}\n        pt["lat"]=float(enregistrement[0])\n        pt["lon"]=float(enregistrement[1])\n        pt["alt"]=int(enregistrement[2])\n        pt["tsp"]=int(enregistrement[3])\n        trace.append(pt)\n    return trace',
            [
              [[tabTrace], trace],
              [[[]], []],
              [[[['-1.5', '0', '-20', '12']]], [{ lat: -1.5, lon: 0, alt: -20, tsp: 12 }]]
            ],
            [
              'Associe chaque colonne à la bonne clé.',
              'Crée le dictionnaire dans la boucle pour ne pas partager le même objet entre points.'
            ],
            [
              'Une ligne contient quatre chaînes ; lat et lon utilisent float pour conserver leurs décimales.',
              'alt et tsp utilisent int car ce sont des nombres entiers ; on ajoute ces valeurs sous les clés demandées.',
              'Le dictionnaire est ajouté à trace à chaque tour. Les valeurs sont désormais calculables et chaque point conserve ses propres champs.'
            ]
          ),
          p(
            '3',
            'Extraire les altitudes',
            'Écris valeurs_altitude(trace), qui renvoie toutes les valeurs alt dans leur ordre.',
            'valeurs_altitude',
            'def valeurs_altitude(trace):\n    pass',
            'def valeurs_altitude(trace):\n    altitudes=[]\n    for pt in trace:\n        altitudes.append(pt["alt"])\n    return altitudes',
            [
              [[trace], [1457, 1447, 1440, 1439, 1433]],
              [[[]], []],
              [[[{ alt: 0 }, { alt: -5 }, { alt: 10 }]], [0, -5, 10]]
            ],
            [
              'Parcours les points, pas les clés d’un point unique.',
              'Le résultat est une liste de nombres.'
            ],
            [
              'On initialise une liste vide pour recevoir les valeurs.',
              'Chaque dictionnaire pt fournit l’altitude par pt["alt"], ajoutée en fin de liste.',
              'L’ordre des mesures est préservé, ce qui est indispensable pour calculer ensuite les différences entre points consécutifs.'
            ]
          ),
          p(
            '4',
            'Cumuler les dénivelés',
            'Écris denivele(altitudes) : renvoie (dénivelé positif,dénivelé négatif en valeur absolue).',
            'denivele',
            'def denivele(altitudes):\n    pass',
            'def denivele(altitudes):\n    positif=0\n    negatif=0\n    for i in range(1,len(altitudes)):\n        d=altitudes[i]-altitudes[i-1]\n        if d>0:\n            positif+=d\n        else:\n            negatif-=d\n    return positif,negatif',
            [
              [[[1400, 1420, 1450, 1450, 1440, 1390, 1380, 1420]], tuple(90, 70)],
              [[[3, 3, 3]], tuple(0, 0)],
              [[[10, 5, 8]], tuple(3, 5)],
              [[[]], tuple(0, 0)]
            ],
            [
              'Il y a une différence de moins que de points.',
              'Les descentes doivent contribuer positivement au second compteur.'
            ],
            [
              'Pour chaque segment, d=altitudes[i]−altitudes[i−1] mesure la variation signée.',
              'Si d>0, on l’ajoute aux montées ; sinon on ajoute−d aux descentes. Un segment plat contribue zéro.',
              'Sur l’exemple, les montées valent20+30+40=90 et les descentes10+50+10=70. Le résultat ne se réduit pas à l’altitude finale moins l’altitude initiale.'
            ]
          ),
          p(
            '5',
            'Cumuler les temps par pente',
            'Écris asc_desc(trace), qui renvoie (secondes de montée,secondes de descente,secondes sur plat). Les timestamps sont croissants.',
            'asc_desc',
            'def asc_desc(trace):\n    pass',
            'def asc_desc(trace):\n    montee=descente=plat=0\n    for i in range(1,len(trace)):\n        duree=trace[i]["tsp"]-trace[i-1]["tsp"]\n        delta=trace[i]["alt"]-trace[i-1]["alt"]\n        if delta>0:\n            montee+=duree\n        elif delta<0:\n            descente+=duree\n        else:\n            plat+=duree\n    return montee,descente,plat',
            [
              [[trace], tuple(0, 12, 0)],
              [
                [
                  [
                    { alt: 1, tsp: 0 },
                    { alt: 2, tsp: 3 },
                    { alt: 2, tsp: 8 },
                    { alt: 0, tsp: 15 }
                  ]
                ],
                tuple(3, 7, 5)
              ],
              [
                [
                  [
                    { alt: 0, tsp: 1 },
                    { alt: 0, tsp: 10 }
                  ]
                ],
                tuple(0, 0, 9)
              ]
            ],
            [
              'Le signe de la variation d’altitude choisit une catégorie.',
              'La contribution est une durée, pas une différence d’altitude.'
            ],
            [
              'Chaque paire de points consécutifs donne une durée par différence des timestamps.',
              'On classe cette durée selon le signe de la différence d’altitude : positif,montée ; négatif,descente ; nul,plat.',
              'Les trois sommes forment une partition du temps total. Sur l’extrait, tous les segments descendent et couvrent12secondes : (0,12,0).'
            ]
          ),
          p(
            '6',
            'Calculer la distance sur la sphère',
            'Écris distance(p1,p2) en mètres : R×acos(sin(lat1)sin(lat2)+cos(lat1)cos(lat2)cos(lon1−lon2)), R=6371000. Convertis les degrés en radians. L’adaptateur arrondit seulement pour comparer.',
            'tester_distance',
            'import math\ndef distance(p1,p2):\n    pass\ndef tester_distance(p1,p2):\n    return round(distance(p1,p2),3)',
            `${distance}\ndef tester_distance(p1,p2):\n    return round(distance(p1,p2),3)`,
            [
              [
                [
                  { lat: 0, lon: 0 },
                  { lat: 0, lon: 0 }
                ],
                0
              ],
              [
                [
                  { lat: 0, lon: 0 },
                  { lat: 0, lon: 90 }
                ],
                10007543.398
              ],
              [
                [
                  { lat: 0, lon: 0 },
                  { lat: 90, lon: 0 }
                ],
                10007543.398
              ]
            ],
            [
              'Les fonctions trigonométriques utilisent des radians.',
              'Une même conversion doit être appliquée aux deux latitudes et à la différence de longitude.'
            ],
            [
              'math.radians transforme chaque angle donné en degrés ; on forme ensuite le produit scalaire sphérique indiqué.',
              'math.acos fournit l’angle au centre en radians ; multiplié parR, il donne une longueur en mètres.',
              'On borne numériquement l’argument à[−1,1] pour éviter une erreur d’arrondi hors domaine. Un quart de grand cercle vautπR/2, soit environ10007543,398m. L’altitude est ignorée ici.'
            ]
          ),
          p(
            '7',
            'Ajouter la différence d’altitude',
            'Reprends ta fonction distance, puis écris distance_precise(p1,p2) en appliquant Pythagore à la distance horizontale et à la différence d’altitude.',
            'tester_precise',
            'import math\ndef distance(p1,p2):\n    # reprends ton travail de la question6\n    pass\ndef distance_precise(p1,p2):\n    pass\ndef tester_precise(p1,p2):\n    return round(distance_precise(p1,p2),3)',
            `${distance}\ndef distance_precise(p1,p2):\n    horizontal=distance(p1,p2)\n    vertical=p2['alt']-p1['alt']\n    return math.sqrt(horizontal**2+vertical**2)\ndef tester_precise(p1,p2):\n    return round(distance_precise(p1,p2),3)`,
            [
              [
                [
                  { lat: 0, lon: 0, alt: 0 },
                  { lat: 0, lon: 0, alt: 30 }
                ],
                30
              ],
              [
                [
                  { lat: 0, lon: 0, alt: 100 },
                  { lat: 0, lon: 0, alt: 0 }
                ],
                100
              ],
              [
                [
                  { lat: 0, lon: 0, alt: 0 },
                  { lat: 0, lon: 90, alt: 0 }
                ],
                10007543.398
              ]
            ],
            [
              'Les deux longueurs perpendiculaires jouent les rôles des côtés de l’angle droit.',
              'Le carré rend sans importance le signe de la variation verticale.'
            ],
            [
              'La distance horizontale vient de distance(p1,p2), tandis que l’écart vertical est p2["alt"]−p1["alt"].',
              'Le modèle demandé les traite comme les deux côtés d’un triangle rectangle ; la longueur cherchée vaut leur somme quadratique sous une racine.',
              'math.sqrt(horizontal**2+vertical**2) reste positive pour une descente. Cette approximation locale suit le schéma du sujet ; elle ne calcule pas une géodésique exacte en trois dimensions.'
            ]
          ),
          a(
            '8',
            'Lire la sélection de trails',
            'Que renvoie SELECT lieu,dist FROM trails WHERE denivele_p>1000 ? Donne les lignes dans l’ordre de l’extrait.',
            '[["Mont Blanc",21.3],["Mont Blanc",171]]',
            ['Repère les lignes qui passent la borne stricte.', 'Projette seulement lieu et dist.'],
            [
              'Les dénivelés1919 et10000 sont supérieurs à1000 ;40 et320 ne le sont pas.',
              'Les identifiants1 et2 sont donc retenus, bien qu’ils partagent le même lieu.',
              'Le résultat contient (Mont Blanc,21.3) et(Mont Blanc,171). Sans ORDER BY, SQL ne garantit pas l’ordre ; l’atelier demande celui de l’extrait.'
            ]
          ),
          s(
            '9',
            'Filtrer les longues distances',
            'Affiche uniquement id et lieu des trails de distance strictement supérieure à50km.',
            trails,
            'SELECT id,lieu FROM trails WHERE dist>50;',
            [
              [2, 'Mont Blanc'],
              [6, 'Ile de Ré']
            ],
            [
              'Le filtre et l’affichage utilisent des colonnes différentes.',
              'La borne50 est exclue.'
            ],
            [
              'FROM trails choisit la relation ; WHERE dist>50 garde les distances171 et92 de l’extrait.',
              'SELECT id,lieu choisit uniquement l’identifiant et le lieu, comme demandé.',
              'Les deux lignes sont (2,Mont Blanc) et(6,Ile de Ré). Ajouter dist au SELECT changerait la forme du résultat.'
            ]
          ),
          s(
            '10',
            'Exclure les balades parfaites',
            'Affiche lieu et dist des courses dont les dénivelés positif et négatif sont différents.',
            trails,
            'SELECT lieu,dist FROM trails WHERE denivele_p<>denivele_n;',
            [['Mont Blanc', 21.3]],
            [
              'Compare les deux colonnes d’une même ligne.',
              'La valeur de dénivelé n’est pas un texte à placer entre apostrophes.'
            ],
            [
              'Une balade parfaite vérifie denivele_p=denivele_n.',
              'On cherche le complément de cette égalité : WHERE denivele_p<>denivele_n.',
              'Seule la ligne1919/1898 diffère sur l’extrait ; le résultat contient Mont Blanc et21.3. Le filtre ne suppose pas que tous les parcours au même lieu sont semblables.'
            ]
          ),
          s(
            '11',
            'Additionner les distances sélectionnées',
            'Donne la distance cumulée des trails de dénivelé positif strictement supérieur à1000m.',
            trails,
            'SELECT SUM(dist) FROM trails WHERE denivele_p>1000;',
            [[192.3]],
            [
              'Filtre les lignes avant d’additionner la colonne.',
              'Une agrégation renvoie une somme, pas la liste des distances.'
            ],
            [
              'WHERE denivele_p>1000 conserve les courses de21.3 et171km.',
              'SUM(dist) additionne ces deux valeurs dans une unique cellule.',
              'Le total vaut192.3km. Le filtre porte bien sur denivele_p, alors que la somme porte sur dist.'
            ]
          )
        ]
      }
    ]
  },
  'annale-2024-groupe2-antennes': {
    title: 'Sujet intégral 2024 — Asie : antennes, graphes et personnel',
    introduction:
      'La programmation objet sert à couvrir une rue, puis un parcours en profondeur organise des tâches et une base relationnelle décrit le personnel.',
    prerequisites: [
      'Objets, constructeurs et accesseurs.',
      'Graphes orientés, matrices, pile et récursivité.',
      'Recherche de minimum et jointures SQL.'
    ],
    adaptation:
      'Sujet 24-NSIJ1JA1 intégral. Les dessins deviennent des listes et un brouillon accompagné d’un contrôle ciblé. Les méthodes sont exécutées dans des classes avec un adaptateur sérialisant leurs résultats. La base du personnel conserve les trois salariés de l’extrait et ajoute un centre à Lille et des salariés aux bornes2015/2020 pour tester la requête13. Les tableaux ouverts/fermes sont détaillés dans la résolution8.',
    inventory: [
      'e1:1',
      'e1:2',
      'e1:3',
      'e1:4',
      'e1:5',
      'e1:6',
      'e1:7',
      'e1:8',
      'e1:9',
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
      'e3:14'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Antennes et stratégie gloutonne',
        context:
          'Maison(position) conserve _position et propose get_pos_maison(). Antenne(position,rayon) conserve _position,_rayon et propose get_pos_antenne(),get_rayon(). Une antenne couvre une maison lorsque leur distance est inférieure ou égale au rayon. Rue commune : [0,2,3,4,5,7,9,10.5,11.5], rayon2. Strategie1 place une antenne sur la première maison puis sur chaque nouvelle maison non couverte par la dernière antenne. Strategie2 décale cette nouvelle antenne de +rayon. Les maisons sont déjà triées pour les stratégies.',
        questions: [
          a(
            '1',
            'Instancier les maisons',
            'Après rédaction des deux instructions, donne les positions de m1 et m2 en JSON.',
            '[1,3.5]',
            [
              'Chaque constructeur reçoit une position.',
              'En Python, un nombre décimal utilise un point.'
            ],
            [
              'm1=Maison(1) construit la première maison à l’abscisse1.',
              'm2=Maison(3.5) construit une seconde instance à l’abscisse3,5.',
              'Les variables désignent deux objets indépendants. Écrire m2=3.5 stockerait seulement un nombre et ne fournirait aucun accesseur.'
            ],
            'Écris le code qui crée m1 et m2 comme deux instances de Maison aux positions1 et3,5. Le contrôle vérifie uniquement les positions.'
          ),
          a(
            '2',
            'Instancier l’antenne',
            'Donne l’instruction créant a à la position2.5 avec un rayon1.',
            'a = Antenne(2.5, 1)',
            [
              'Respecte l’ordre des deux paramètres du constructeur.',
              'Une instance se construit en appelant le nom de la classe.'
            ],
            [
              'Le premier paramètre de Antenne est la position et le second le rayon.',
              'L’appel Antenne(2.5,1) initialise donc _position à2.5 et _rayon à1.',
              'L’affectation a=... conserve l’instance dans la variable demandée ; inverser1 et2.5 produirait une autre couverture.'
            ]
          ),
          a(
            '3',
            'Placer les maisons sur l’axe',
            'Combien de maisons le dessin de la rue commune doit-il contenir ?',
            9,
            [
              'Chaque position de la liste donne une maison.',
              'Les deux dernières positions sont entre des graduations entières.'
            ],
            [
              'Les sept premières maisons sont en0,2,3,4,5,7,9.',
              'Les deux dernières sont en10,5 et11,5 : on les place au milieu des intervalles[10,11] et[11,12].',
              'Le schéma comporte neuf maisons, sans antenne à ce stade. Le tri ne fusionne ni ne crée les positions.'
            ],
            'Dessine l’axe et ses neuf maisons aux positions de la rue commune. Le contrôle vérifie seulement le nombre de maisons ; compare toi-même chaque abscisse à la liste.'
          ),
          { question: '4', reuse: 0 },
          { question: '5', reuse: 1 },
          a(
            '6',
            'Simuler la première stratégie',
            'Donne les positions des antennes obtenues par strategie_1 sur la rue commune de rayon2.',
            '[0,3,7,10.5]',
            [
              'Une antenne est créée sur la maison qui n’est pas encore couverte.',
              'La borne du rayon est incluse dans la couverture.'
            ],
            [
              'L’antenne en0 couvre0 et2 ;3 est la première maison suivante hors portée, d’où une antenne en3.',
              'Cette antenne couvre3,4,5 ; on crée ensuite une antenne en7 qui couvre7 et9.',
              '10.5 est hors de la portée de7 : la quatrième antenne en10.5 couvre aussi11.5. Le résultat est[0,3,7,10.5].'
            ]
          ),
          a(
            '7',
            'Dessiner la stratégie améliorée',
            'Donne les positions d’antennes de la stratégie2 pour la même rue.',
            '[2,7,12.5]',
            [
              'Pour la première maison non couverte en x, place l’antenne en x+rayon.',
              'Trace la portée jusqu’à x+2×rayon avant de continuer.'
            ],
            [
              'La maison0 impose une antenne en2, couvrant l’intervalle[0,4].',
              'La première maison non couverte est5 : une antenne en7 couvre[5,9].',
              'La maison10.5 impose une antenne en12.5, couvrant[10.5,14.5]. Trois antennes suffisent, aux positions2,7,12.5.'
            ],
            'Complète le schéma avec les antennes et leurs intervalles de couverture pour la stratégie2 et le rayon2. Le contrôle vérifie les abscisses des antennes.'
          ),
          { question: '8', reuse: 2 },
          a(
            '9',
            'Comparer les coûts',
            'Pour une rue déjà triée, les deux stratégies ont-elles un coût linéaire, quadratique ou logarithmique en n ? Donne « linéaire ».',
            'linéaire',
            [
              'Compte les passages sur les maisons plutôt que les antennes seules.',
              'append, les accesseurs et couvre sont de coût constant dans ce modèle.'
            ],
            [
              'Chaque stratégie parcourt une fois les maisons et effectue un nombre borné d’opérations par maison.',
              'La création éventuelle d’une antenne et append ont un coût constant ; au pire on crée une antenne par maison.',
              'Les deux coûts sont donc O(n), et même Θ(n) pour une entrée non vide déjà triée. La stratégie2 économise des antennes, mais pas l’ordre de grandeur du calcul. Un tri préalable ferait intervenir son propre coût.'
            ],
            'Justifie le coût des deux stratégies en fonction du nombre n de maisons ; distingue le nombre d’antennes produites du nombre d’opérations. Le contrôle vérifie seulement la classe de coût.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Graphes de dépendances et piles',
        context: `Graphe orienté de la recette : d→f,b→e,e→f,f→g,g→l,a→i,h→i,h→j,c→j,i→k,j→k,k→l,l→m,m→n,n→r,q→r,r→s,s→t,t→u,n→p,o→p,p→u. Une flèche impose la tâche source avant la tâche destination. Second graphe : 0→1,2→1,3→1,3→5,5→4,3→4. Matrice M=[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,1,0,0,1],[0,0,0,0,0]].
Fonction mystere : si ouverts[s], renvoyer False ; sinon, si non fermes[s], poser ouverts[s]=True, visiter récursivement tous les i tels que graphe[s][i]==1 en ordre croissant et propager False ; après tous ces appels, poser ouverts[s]=False, fermes[s]=True ; emplacement ligne24 ; renvoyer True. Les tableaux ouverts et fermes sont partagés entre les appels.`,
        questions: [
          a(
            '1',
            'Qualifier le graphe',
            'Le graphe de la recette est-il orienté ou non orienté ?',
            'orienté',
            [
              'Les dépendances ont un sens chronologique.',
              'Une flèche de i vers j ne permet pas de faire j avant i.'
            ],
            [
              'Les arêtes portent des flèches de la tâche préalable vers la tâche suivante.',
              'La relation peut être vraie de i vers j et fausse de j vers i.',
              'Le graphe est donc orienté ; oublier le sens empêcherait de représenter les dépendances.'
            ]
          ),
          a(
            '2',
            'Respecter les dépendances',
            'Donne les possibilités pour f puis g ;g puis f ;i puis j ;j puis i : liste JSON de booléens.',
            '[true,false,true,true]',
            [
              'Une dépendance peut être directe ou transitive.',
              'Deux tâches sans relation d’antériorité peuvent être permutées après leurs prérequis.'
            ],
            [
              'L’arc f→g imposef avantg : le premier ordre est possible, le second impossible.',
              'i et j doivent tous deux précéderk mais aucun arc ni chemin n’impose un ordre entre eux.',
              'Après leurs prérequis respectifs, i puisj etj puisi sont donc possibles. La liste est[true,false,true,true].'
            ]
          ),
          a(
            '3',
            'Retrouver tous les prérequis',
            'Donne les tâches nécessairement réalisées avant k, triées alphabétiquement en JSON.',
            '["a","c","h","i","j"]',
            [
              'Remonte les arcs entrants de k.',
              'Remonte aussi les prérequis de ces prédécesseurs.'
            ],
            [
              'Les prédécesseurs directs dek sonti etj.',
              'i exigea eth ; j exigec eth. Il faut donc égalementa,c,h.',
              'L’union sans répétition est{a,c,h,i,j}. Les tâches de levure n’en font pas partie : elles convergent versl plus tard.'
            ]
          ),
          a(
            '4',
            'Chercher un cycle',
            'Le graphe de la recette contient-il un cycle ? Réponds oui ou non.',
            'non',
            [
              'Un cycle permettrait de revenir au point de départ en suivant les flèches.',
              'Suis les branches vers leur convergence et leur sortie.'
            ],
            [
              'Toutes les branches préparatoires progressent versl puism,n et enfinu.',
              'Aucun arc ne renvoie d’une tâche tardive vers une tâche préalable.',
              'Le graphe ne contient donc aucun cycle : un ordre de réalisation existe.'
            ]
          ),
          a(
            '5',
            'Donner un ordre compatible',
            'Pour le second graphe, donne l’ordre topologique obtenu en choisissant à chaque étape le plus petit indice disponible.',
            '[0,2,3,1,5,4]',
            [
              'Un sommet est disponible lorsque tous ses prédécesseurs sont déjà placés.',
              'La règle du plus petit indice fixe un résultat parmi plusieurs ordres possibles.'
            ],
            [
              'Au départ0,2,3 sont sans prédécesseur : la règle choisit0 puis2 puis3.',
              'Le sommet1 est alors disponible, de même que5 ; on choisit1 puis5.',
              '4 dépend de3 et5 : il termine la liste. Chaque arc va bien d’un sommet placé avant à un sommet placé après.'
            ],
            'Trouve un ordre respectant tous les arcs du second graphe et justifie sa validité. Plusieurs ordres existent ; pour le contrôle, applique le départage par plus petit indice.'
          ),
          a(
            '6',
            'Dessiner la matrice',
            'Donne tous les arcs de M sous forme de liste JSON [origine,destination], ordonnée par origine puis destination.',
            '[[0,1],[1,2],[2,3],[3,1],[3,4]]',
            [
              'La ligne donne l’origine et la colonne la destination.',
              'Une valeur1 correspond à un arc, une valeur0 à une absence d’arc.'
            ],
            [
              'La ligne0 donne0→1 ; la ligne1 donne1→2 ; la ligne2 donne2→3.',
              'La ligne3 contient deux1 :3→1 et3→4 ; la ligne4 n’en contient aucun.',
              'Le dessin comporte cinq sommets et cinq arcs. Il contient notamment le retour3→1 ; inverser lignes et colonnes donnerait le graphe transposé.'
            ],
            'Dessine le graphe de M avec les sommets0à4 et toutes les flèches. Le contrôle compare sa liste d’arcs.'
          ),
          a(
            '7',
            'Décider si un ordre existe',
            'Est-il possible d’ordonner les tâches de M ? Réponds oui ou non.',
            'non',
            [
              'Cherche une suite de dépendances revenant à son sommet initial.',
              'Une contradiction sur trois sommets suffit, même si les autres sont réalisables.'
            ],
            [
              'M contient le cycle1→2→3→1.',
              'Un ordre imposerait1 avant2,2 avant3 et3 avant1 : en transitivité,1 devrait précéder lui-même.',
              'Cette contradiction rend tout ordre topologique impossible, même si0 est une tâche initiale et4 une tâche terminale.'
            ],
            'Explique pourquoi les tâches de M peuvent ou ne peuvent pas être totalement ordonnées. Le contrôle vérifie seulement la conclusion ; identifie le cycle dans le brouillon.'
          ),
          a(
            '8',
            'Tracer les appels récursifs',
            'Lors de mystere(M,1,5,ouverts,fermes,None), donne la succession des sommets reçus par les appels en JSON.',
            '[1,2,3,1]',
            [
              'Les voisins sont explorés dans l’ordre croissant des indices.',
              'Un sommet déjà ouvert est détecté avant de fermer les appels précédents.'
            ],
            [
              'Le premier appel ouvre1 : ouverts=[F,T,F,F,F], fermes=[F,F,F,F,F]. Le suivant ouvre2 : ouverts=[F,T,T,F,F], fermes reste toutF.',
              'L’appel sur3 donne ouverts=[F,T,T,T,F] et fermes toutF. Son premier voisin est1 : ce quatrième appel voit ouverts[1]=True et renvoieFalse sans modifier les tableaux.',
              'False remonte par3,2,1 ; aucun de ces appels n’atteint la fermeture. ok=False et les tableaux finaux sont ouverts=[F,T,T,T,F], fermes=[F,F,F,F,F]. Le sommet4 n’est pas visité.'
            ],
            'Recopie le tableau des appels de mystere avec ouverts et fermes à chaque étape, puis donne ok et les tableaux finaux. Le contrôle compare seulement les indices des appels.'
          ),
          a(
            '9',
            'Interpréter False',
            'Quel phénomène détecté rend mystere faux ? Donne « cycle ».',
            'cycle',
            [
              'Un sommet ouvert appartient à la chaîne d’appels récursifs active.',
              'Un sommet fermé déjà terminé n’a pas le même statut.'
            ],
            [
              'Lorsqu’un appel atteint un sommet ouvert, un chemin suivi depuis ce sommet y revient avant la fin de son traitement.',
              'Ce retour constitue un cycle orienté atteignable depuis le sommet de départ ; False remonte alors tous les appels en cours.',
              'Une arête vers un sommet fermé ne prouve pas un cycle : ce sommet a déjà été entièrement traité. La distinction ouverts/fermes évite ce faux positif.'
            ],
            'Explique précisément dans quel cas mystere renvoie False, en interprétant les tableaux ouverts et fermes. Le contrôle vérifie seulement le phénomène nommé.'
          ),
          a(
            '10',
            'Dépiler deux fois',
            'Après empiler(3),empiler(2),empiler(10),puis deux affectations elt=depiler(), que vaut elt ?',
            2,
            [
              'Le premier retrait récupère l’élément ajouté en dernier.',
              'La seconde affectation remplace la première valeur de elt.'
            ],
            [
              'La pile contient du fond au sommet3,2,10.',
              'Le premier depiler retire10 et l’affecte àelt ; la pile devient3,2.',
              'Le second retire2, qui remplace10 danselt. La valeur finale est2 et il reste3 dans la pile.'
            ]
          ),
          a(
            '11',
            'Construire la pile de l’ordre',
            'Quelle instruction faut-il placer ligne24 de mystere ?',
            'resultat.empiler(s)',
            [
              'La ligne24 est exécutée après le traitement de tous les successeurs.',
              'L’objet resultat est une pile et doit être modifié sur place.'
            ],
            [
              'Quand la ligne24 est atteinte, tous les successeurs des ont été terminés et empilés.',
              'On écrit resultat.empiler(s) :s est placé au-dessus des tâches qui doivent suivre.',
              'En dépilant ensuite la pile retournée par ordre_realisation, on obtient les prédécesseurs avant leurs successeurs. Si un cycle existe, False empêche de renvoyer un ordre prétendument valide.'
            ],
            'Complète la ligne24 et explique pourquoi l’ordre obtenu par dépilement respecte les dépendances. Le contrôle compare uniquement l’instruction.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Personnel et base relationnelle',
        context: `Classe Personne(num,n,p,a_naiss,a_entree) : attributs num_badge,nom,prenom,annee_naissance,annee_entree. Personnel initialise self.liste=[]. Extrait : ${JSON.stringify(staff)}. L’année de référence de la question3 est2024 ; la question7 reçoit son année en paramètre. Schéma SQL : Personnel(num_badge clé primaire,nom,prenom,num_centre,annee_naiss,annee_debut), Centre(num clé primaire,nom,num_tel,ville). num_centre référence Centre(num). Chaque exercice SQL repart de l’état initial. Le centre3 Lille et quatre salariés supplémentaires servent à vérifier les deux bornes et les exclusions de la question13.`,
        questions: [
          a(
            '1',
            'Créer personneA',
            'Donne l’instruction qui crée personneA pour LESIEUR Isabelle.',
            'personneA = Personne(112, "LESIEUR", "Isabelle", 1982, 2005)',
            [
              'Suis l’ordre exact des cinq paramètres du constructeur.',
              'Les années sont des entiers et le nom/prénom des chaînes.'
            ],
            [
              'Le numéro de badge est112, le nomLESIEUR et le prénomIsabelle.',
              'La naissance est1982 et l’entrée dans l’entreprise2005.',
              'personneA=Personne(112,"LESIEUR","Isabelle",1982,2005) construit l’objet complet sans confondre les deux années.'
            ]
          ),
          a(
            '2',
            'Lire le badge',
            'Quelle expression donne le numéro de badge de personneA ?',
            'personneA.num_badge',
            [
              'Un attribut se lit à l’aide du point après le nom de l’objet.',
              'Le constructeur indique le nom exact de l’attribut.'
            ],
            [
              'Le paramètre num est affecté à self.num_badge dans le constructeur.',
              'Pour l’instance personneA, self est remplacé par personneA lors de la lecture.',
              'L’expression personneA.num_badge vaut112 ; personneA.num n’existe pas dans cette classe.'
            ]
          ),
          p(
            '3',
            'Calculer l’ancienneté en2024',
            'Ajoute annee_anciennete(self), calculée avec l’année2024 du sujet.',
            'tester_anciennete',
            `${people}    def annee_anciennete(self):\n        pass\ndef tester_anciennete(entree):\n    return Personne(1,'N','P',1980,entree).annee_anciennete()`,
            `${people}    def annee_anciennete(self):\n        return 2024-self.annee_entree\ndef tester_anciennete(entree):\n    return Personne(1,'N','P',1980,entree).annee_anciennete()`,
            [
              [[2005], 19],
              [[2024], 0],
              [[1980], 44]
            ],
            [
              'L’ancienneté dépend de l’entrée dans l’entreprise.',
              'L’année est fixée par l’énoncé et ne vient pas de l’horloge actuelle.'
            ],
            [
              'On calcule une différence entre l’année de référence2024 et l’année d’entrée.',
              'La méthode lit self.annee_entree et renvoie2024−self.annee_entree.',
              'Pour Isabelle,2024−2005=19. Utiliser la naissance donnerait un âge ; utiliser l’année réelle d’exécution ne respecterait pas le sujet.'
            ]
          ),
          p(
            '4',
            'Ajouter une personne',
            'Écris ajouter(self,personne), qui ajoute cet objet à la liste du personnel. L’adaptateur vérifie le badge ajouté.',
            'tester_ajout',
            `${people}\nclass Personnel:\n    def __init__(self):\n        self.liste=[]\n    def ajouter(self,personne):\n        pass\ndef tester_ajout(badges,nouveau):\n    personnel=Personnel()\n    personnel.liste=[Personne(n,'N','P',2000,2020) for n in badges]\n    personne=Personne(nouveau,'N','P',2000,2020)\n    personnel.ajouter(personne)\n    return [p.num_badge for p in personnel.liste]`,
            `${people}\nclass Personnel:\n    def __init__(self):\n        self.liste=[]\n    def ajouter(self,personne):\n        self.liste.append(personne)\ndef tester_ajout(badges,nouveau):\n    personnel=Personnel()\n    personnel.liste=[Personne(n,'N','P',2000,2020) for n in badges]\n    personne=Personne(nouveau,'N','P',2000,2020)\n    personnel.ajouter(personne)\n    return [p.num_badge for p in personnel.liste]`,
            [
              [[[], 112], [112]],
              [
                [[112], 135],
                [112, 135]
              ],
              [
                [[112, 135], 2122],
                [112, 135, 2122]
              ]
            ],
            [
              'La liste appartient à l’instance Personnel.',
              'On ajoute l’objet complet, pas seulement un de ses attributs.'
            ],
            [
              'La méthode reçoit la nouvelle instance Personne dans son paramètre personne.',
              'self.liste.append(personne) l’ajoute en fin de liste sans supprimer les personnes existantes.',
              'La méthode modifie le personnel sur place. Ajouter seulement personne.num_badge empêcherait les méthodes suivantes de lire nom ou annee_entree.'
            ]
          ),
          staffMethod(
            '5',
            'Compter l’effectif',
            'Écris effectif(self), qui renvoie le nombre de personnes présentes.',
            'effectif(self)',
            '        return len(self.liste)',
            'personnel.effectif()',
            [
              [[[]], 0],
              [[[staff[0]]], 1],
              [[staff], 3]
            ],
            [
              'La liste contient un objet par personne.',
              'Une fonction Python donne directement la longueur d’une liste.'
            ],
            [
              'L’effectif est le nombre d’éléments de self.liste, pas une somme de badges.',
              'len(self.liste) calcule ce nombre sans modifier la liste.',
              'On renvoie ce résultat ; un personnel vide donne0.'
            ]
          ),
          staffMethod(
            '6',
            'Chercher le nom par badge',
            'Écris donne_nom(self,num) : renvoie le nom associé au badge ou None si absent.',
            'donne_nom(self,num)',
            '        for elt in self.liste:\n            if elt.num_badge==num:\n                return elt.nom\n        return None',
            'personnel.donne_nom(num)',
            [
              [[staff, 112], 'LESIEUR'],
              [[staff, 135], 'HADJI'],
              [[staff, 999], null],
              [[[], 112], null]
            ],
            [
              'Teste l’attribut num_badge de chaque objet.',
              'L’absence n’est connue qu’après le parcours entier.'
            ],
            [
              'La boucle parcourt les objets stockés ; si elt.num_badge==num, on renvoie elt.nom.',
              'La clé de badge est unique, donc le premier résultat est le seul correspondant.',
              'return None se place après la boucle ; le mettre dans le premier else empêcherait de trouver une personne située plus loin.'
            ]
          ),
          staffMethod(
            '7',
            'Compter les dix ans d’ancienneté',
            'Écris nb_personne_honneur(self,annee), qui compte les personnes ayant exactement dix ans dans cette année.',
            'nb_personne_honneur(self,annee)',
            '        nombre=0\n        for personne in self.liste:\n            if annee-personne.annee_entree==10:\n                nombre+=1\n        return nombre',
            'personnel.nb_personne_honneur(annee)',
            [
              [[staff, 2015], 1],
              [[staff, 2025], 1],
              [[staff, 2024], 0],
              [[[], 2025], 0]
            ],
            [
              'Compare une différence d’années à10 exactement.',
              'Une personne ayant plus de dix ans n’est pas honorée par cette règle.'
            ],
            [
              'Pour chaque personne, l’ancienneté dans l’année donnée vaut annee−personne.annee_entree.',
              'On incrémente le compteur seulement lorsque cette différence vaut10.',
              'Le résultat se renvoie après le parcours ; la référence2024 de la question3 ne doit pas être réutilisée car cette méthode reçoit une autre année possible.'
            ]
          ),
          staffMethod(
            '8',
            'Trouver les plus anciens',
            'Écris plus_anciens(self), qui renvoie tous les badges d’ancienneté maximale dans l’ordre du personnel. Ajout pédagogique : personnel vide donne[].',
            'plus_anciens(self)',
            '        if not self.liste:\n            return []\n        premiere=self.liste[0].annee_entree\n        badges=[]\n        for personne in self.liste:\n            if personne.annee_entree<premiere:\n                premiere=personne.annee_entree\n                badges=[personne.num_badge]\n            elif personne.annee_entree==premiere:\n                badges.append(personne.num_badge)\n        return badges',
            'personnel.plus_anciens()',
            [
              [[staff], [2122]],
              [[[staff[0], [9, 'A', 'B', 1970, 1980], staff[1]]], [9, 2122]],
              [[[]], []],
              [[[staff[0]]], [112]]
            ],
            [
              'La plus grande ancienneté correspond à la plus petite année d’entrée.',
              'Si une personne plus ancienne est trouvée, les anciens candidats deviennent caducs.'
            ],
            [
              'On initialise l’année minimale à celle de la première personne après avoir traité le cas vide.',
              'Une année plus faible remplace le minimum et réinitialise la liste à ce badge ; une égalité ajoute le badge.',
              'On conserve ainsi toutes les personnes ex æquo, dans leur ordre initial. Chercher l’année de naissance donnerait les plus âgées et répondrait à une autre question.'
            ]
          ),
          a(
            '9',
            'Traduire une requête',
            'SELECT nom,prenom FROM Personnel WHERE num_centre=2 : quel numéro de centre est retenu ?',
            2,
            [
              'Lis séparément les colonnes affichées et la condition.',
              'Le résultat décrit les salariés, pas les coordonnées du centre.'
            ],
            [
              'FROM Personnel indique qu’on parcourt les personnes de l’entreprise.',
              'WHERE num_centre=2 ne conserve que celles rattachées au centre2.',
              'SELECT nom,prenom fournit leur nom et prénom, sans le badge ni les autres attributs. Dans l’extrait, il s’agit de VASSEUR Adrien.'
            ],
            'Décris en une phrase française ce que renvoie la requête et applique-la à l’extrait. Le contrôle vérifie uniquement le numéro de centre.'
          ),
          s(
            '10',
            'Enregistrer une mutation',
            'Modifie le salarié de badge135 pour l’affecter au centre3.',
            personnel,
            'UPDATE Personnel SET num_centre=3 WHERE num_badge=135;',
            [
              [112, 1],
              [135, 3],
              [200, 3],
              [201, 3],
              [202, 3],
              [203, 3],
              [2122, 2]
            ],
            [
              'La personne existe déjà : il faut modifier un attribut.',
              'Sa clé primaire permet de cibler une seule ligne.'
            ],
            [
              'UPDATE Personnel choisit la table à modifier ; SET num_centre=3 donne la nouvelle affectation.',
              'WHERE num_badge=135 vise précisément Hakim HADJI.',
              'La relecture de tous les badges et centres vérifie que les autres affectations sont conservées.'
            ],
            {
              verifyQuery: 'SELECT num_badge,num_centre FROM Personnel ORDER BY num_badge;',
              ordered: true
            }
          ),
          a(
            '11',
            'Éviter les répétitions',
            'Quel mot décrit les informations de centre répétées pour chaque salarié dans une table unique ? Donne « redondance ».',
            'redondance',
            [
              'Plusieurs personnes peuvent travailler dans le même centre.',
              'Changer un téléphone ne devrait pas obliger à modifier chaque salarié du centre.'
            ],
            [
              'Une table unique répéterait nom,ville et téléphone du centre sur chaque ligne de salarié.',
              'Cette redondance consomme de la place et crée des anomalies : certaines lignes pourraient garder un ancien téléphone après une mise à jour incomplète.',
              'Une relationCentre conserve ces informations une seule fois ; Personnel ne stocke que la référence du centre. La jointure permet de retrouver ensuite les détails.'
            ],
            'Explique l’intérêt de deux tables avec un exemple concret d’anomalie évitée. Le contrôle compare seulement le nom du phénomène.'
          ),
          a(
            '12',
            'Énoncer le lien relationnel',
            'Quel attribut de Personnel référence Centre(num) ?',
            'num_centre',
            [
              'Le nom de la clé étrangère peut différer de celui de la clé primaire référencée.',
              'Une jointure doit comparer les deux numéros.'
            ],
            [
              'Centre.num identifie un centre unique et constitue sa clé primaire.',
              'Personnel.num_centre est une clé étrangère qui prend une valeur existante de Centre.num.',
              'La mise en relation s’exprime par Personnel.num_centre=Centre.num ; elle relie plusieurs salariés à un même centre sans copier les coordonnées.'
            ],
            'Décris les clés primaire et étrangère qui relient les tables ainsi que leur condition de jointure. Le contrôle vérifie uniquement la clé étrangère.'
          ),
          s(
            '13',
            'Joindre et filtrer sur deux bornes',
            'Affiche les noms des salariés du centre situé à Lille, embauchés de2015 à2020 inclus.',
            personnel,
            "SELECT Personnel.nom FROM Personnel JOIN Centre ON Personnel.num_centre=Centre.num WHERE Centre.ville='Lille' AND Personnel.annee_debut>=2015 AND Personnel.annee_debut<=2020;",
            [['MARTIN'], ['DUPONT']],
            [
              'La ville est dans Centre, l’année d’embauche dans Personnel.',
              'Les deux comparaisons temporelles sont inclusives.'
            ],
            [
              'On joint Personnel àCentre sur num_centre=num, puis on filtre la ville Lille.',
              'Les conditions annee_debut>=2015 et annee_debut<=2020 gardent les deux bornes ; BETWEEN2015AND2020 serait équivalent.',
              'SELECT Personnel.nom fournit uniquement les noms. MARTIN(2015) etDUPONT(2020) sont retenues ; PETIT(2014) etROUX(2021) sont exclus.'
            ]
          ),
          a(
            '14',
            'Expliquer l’erreur de suppression',
            "Dans DELETE * FROM Centre WHERE nom='Normandie', quel symbole rend la syntaxe incorrecte ?",
            '*',
            [
              'La syntaxe de suppression de lignes diffère de celle de SELECT.',
              'Examine aussi ce qui se produirait après correction de la syntaxe.'
            ],
            [
              "DELETE ne reçoit pas une liste de colonnes : on écrit DELETE FROM Centre WHERE nom='Normandie'. L’astérisque est donc une première erreur syntaxique.",
              'Même cette syntaxe corrigée ne peut supprimer le centre si des lignesPersonnel le référencent et qu’une clé étrangère avec refus de suppression est appliquée.',
              'Les salariés deNormandie n’ont pas encore été réaffectés : il faut d’abord traiter ces références selon la politique choisie, puis supprimer le centre. Sans contrainte effectivement déclarée, le moteur pourrait accepter la suppression et laisser des références orphelines.'
            ],
            'Explique les deux obstacles possibles : la syntaxe DELETE*, puis l’intégrité référentielle après correction. Le contrôle vérifie seulement le symbole fautif et ne note pas cette explication.'
          )
        ]
      }
    ]
  }
};

// Sujets Métropole 2021 complets (jour 1 et jour 2) : voir le contrat dans
// docs/superpowers/plans/2026-11-03-annales-integrales.md.
// Références officielles : 21-NSIJ1ME3 et 21-NSIJ2ME3 (session de remplacement).
import { answer, python, sql } from '../helpers.js';

function a(question, title, prompt, value, hints, resolution, writingPrompt, extras = {}) {
  return answer(title, prompt, value, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1],
    ...(writingPrompt ? { writingPrompt } : {}),
    ...extras
  });
}
function withErrors(exercise, errors) {
  exercise.tests.push(
    ...errors.map(([args, expectedError]) => ({ args, expected: null, expectedError }))
  );
  return exercise;
}
// Fonction à écrire entièrement : l’élève part de la signature.
function p(question, title, prompt, name, params, body, cases, hints, resolution, errors = []) {
  const signature = `def ${name}(${params}):\n`;
  return withErrors(
    python(
      title,
      prompt,
      name,
      signature + '    pass\n',
      signature + body + '\n',
      cases,
      hints,
      resolution,
      { question, guidance: hints[0], pitfall: hints[1] }
    ),
    errors
  );
}
// Code fourni à modifier (classe ou fonction du sujet) : départ et solution complets.
function c(
  question,
  title,
  prompt,
  name,
  starter,
  solution,
  cases,
  hints,
  resolution,
  errors = []
) {
  return withErrors(
    python(title, prompt, name, starter, solution, cases, hints, resolution, {
      question,
      guidance: hints[0],
      pitfall: hints[1]
    }),
    errors
  );
}
function s(question, title, prompt, setup, solution, expected, hints, resolution, extras = {}) {
  return sql(title, prompt, setup, solution, expected, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1],
    ...extras
  });
}

// ---------- Jour 1 : 21-NSIJ1ME3 ----------
const airone = `CREATE TABLE Aeroport(codeIATA TEXT PRIMARY KEY, nomA TEXT, ville TEXT, pays TEXT);
CREATE TABLE Type(nomT TEXT PRIMARY KEY, nbPlaces INTEGER, constructeur TEXT);
CREATE TABLE Avion(numA TEXT PRIMARY KEY, dateMiseService TEXT, type TEXT REFERENCES Type(nomT));
CREATE TABLE Pilote(numP TEXT PRIMARY KEY, nomP TEXT, prenom TEXT, adresse TEXT, dateEmb TEXT);
CREATE TABLE Vol(numVol INTEGER PRIMARY KEY, dateVol TEXT, hrDep TEXT, hrArr TEXT, codeIATADep TEXT REFERENCES Aeroport(codeIATA), codeIATAArr TEXT REFERENCES Aeroport(codeIATA), numPilote TEXT REFERENCES Pilote(numP), numAvion TEXT REFERENCES Avion(numA));
INSERT INTO Aeroport VALUES ('CDG','Charles de Gaulle','Paris','France'),('DUB','Dublin International','Dublin','Irlande'),('DWC','Al Maktoum','Dubai','UAE'),('JFK','John-F Kennedy','New York','USA'),('LHR','Heathrow','Londres','Royaume-Uni'),('ORY','Orly','Paris','France'),('TLS','Blagnac','Toulouse','France');
INSERT INTO Type VALUES ('747',416,'Boeing'),('A320',180,'Airbus'),('A330',375,'Airbus'),('A380',516,'Airbus'),('DHC-8',90,'Bombardier');
INSERT INTO Avion VALUES ('F-KI452','25/01/1990','DHC-8'),('R-YY45F','10/10/2002','A320'),('F-JJ254','14/01/2005','A320'),('US-KKR2','08/05/2005','A330'),('F-X25D8F','10/01/2006','A380'),('F-G458F','08/02/2006','747');
INSERT INTO Pilote VALUES ('120','PALAPATTE','NATACHA','PARIS','05/05/2000'),('121','LEFRANCOIS','JEAN MICHEL','LONDRES','12/08/2000'),('122','SMITH','JOHN','LYON','10/10/2000'),('123','DUPOND','JEAN','PARIS','07/07/2004'),('124','DUPOND','PATRICK','PARIS','15/01/2005');
INSERT INTO Vol VALUES (1044,'09/01/2020','12:20','13:40','ORY','TLS','120','R-YY45F'),(1233,'10/01/2021','8:00','16:00','LHR','JFK','121','F-G458F'),(1248,'10/01/2021','12:00','23:10','CDG','DWC','123','F-X25D8F'),(1462,'10/01/2021','23:00','0:20','TLS','DUB','120','R-YY45F'),(1520,'11/01/2021','15:00','15:50','DUB','LHR','120','R-YY45F'),(1562,'11/01/2021','20:00','7:25','DWC','CDG','123','F-X25D8F'),(1589,'12/01/2021','8:10','16:20','JFK','LHR','121','F-G458F'),(2544,'12/01/2021','10:10','11:30','LHR','ORY','124','R-YY45F');`;
const chambre = `class Chambre:
    def __init__(self, nom):
        self._nom = nom
        self._occupation = [False for i in range(365)]

    def get_nom(self):
        return self._nom

    def get_occupation(self):
        return self._occupation
`;
const reserver = `
    def reserver(self, date):
        self._occupation[date - 1] = True
`;
const jours = `

def verifier(reservations, annulations):
    ch = Chambre('Ch1')
    for d in reservations:
        ch.reserver(d)
    for d in annulations:
        ch.AnnulerReserver(d)
    return [i + 1 for i in range(365) if ch.get_occupation()[i]]
`;
const gite = `class Gite:
    def __init__(self, nom):
        self._nom = nom
        self._chambres = []

    def get_chambres(self):
        return self._chambres

    def get_nchambres(self):
        return [ch.get_nom() for ch in self._chambres]
`;
const arbre = [
  15,
  [6, [3, [2, null, null], [4, null, null]], [7, null, [13, [9, null, null], null]]],
  [18, [17, null, null], [20, null, null]]
];
const interfaceArbre = `def est_vide(A):
    return A is None

def racine(A):
    return A[0]

def sag(A):
    return A[1]

def sad(A):
    return A[2]
`;

// ---------- Jour 2 : 21-NSIJ2ME3 ----------
const liaisonsJoueur1 = [
  ['Toulouse', 'Muret'],
  ['Toulouse', 'Montauban'],
  ['Gaillac', 'St Sulpice'],
  ['Muret', 'Pamiers']
];
const construireDict = `def construireDict(listeLiaisons):
    Dict = {}
    for liaison in listeLiaisons:
        villeA = liaison[0]
        villeB = liaison[1]
        if not villeA in Dict.keys():
            Dict[villeA] = [villeB]
        else:
            destinationsA = Dict[villeA]
            if not villeB in destinationsA:
                destinationsA.append(villeB)
    return Dict
`;
// Z, nom, Sym, L, C, masse_atom (virgules décimales remplacées par des points).
const atomes = [
  [11, 'sodium', 'Na', 3, 1, 22.9897693],
  [12, 'magnesium', 'Mg', 3, 2, 24.305],
  [13, 'aluminium', 'Al', 3, 13, 26.9815386],
  [14, 'silicium', 'Si', 3, 14, 28.0855],
  [15, 'phosphore', 'P', 3, 15, 30.973762],
  [16, 'soufre', 'S', 3, 16, 32.065],
  [17, 'chlore', 'Cl', 3, 17, 35.453],
  [18, 'argon', 'Ar', 3, 18, 29.948],
  [19, 'potassium', 'K', 4, 1, 39.0983],
  [20, 'calcium', 'Ca', 4, 2, 40.078],
  [21, 'scandium', 'Sc', 4, 3, 44.955912],
  [22, 'titane', 'Ti', 4, 4, 47.867],
  [23, 'vanadium', 'V', 4, 5, 50.9415],
  [24, 'chrome', 'Cr', 4, 6, 51.9961],
  [25, 'manganese', 'Mn', 4, 7, 54.938045],
  [26, 'fer', 'Fe', 4, 8, 55.845],
  [27, 'cobalt', 'Co', 4, 9, 58.933195],
  [28, 'nickel', 'Ni', 4, 10, 58.6934],
  [29, 'cuivre', 'Cu', 4, 11, 63.546],
  [30, 'zinc', 'Zn', 4, 12, 65.409],
  [31, 'gallium', 'Ga', 4, 13, 69.723],
  [32, 'germanium', 'Ge', 4, 14, 72.64],
  [33, 'arsenic', 'As', 4, 15, 74.9216],
  [34, 'selenium', 'Se', 4, 16, 78.96],
  [35, 'brome', 'Br', 4, 17, 79.904],
  [36, 'krypton', 'Kr', 4, 18, 83.798],
  [37, 'rubidium', 'Rb', 5, 1, 85.4678],
  [38, 'strontium', 'Sr', 5, 2, 87.62],
  [39, 'yttrium', 'Y', 5, 3, 88.90585],
  [40, 'zirconium', 'Zr', 5, 4, 91.224],
  [41, 'niobium', 'Nb', 5, 5, 92.90638],
  [42, 'molybdene', 'Mo', 5, 6, 95.94],
  [43, 'technetium', 'Tc', 5, 7, 98],
  [44, 'ruthenium', 'Ru', 5, 8, 101.07],
  [45, 'rhodium', 'Rh', 5, 9, 102.9055],
  [46, 'palladium', 'Pd', 5, 10, 106.42],
  [47, 'argent', 'Ag', 5, 11, 107.8682],
  [48, 'cadmium', 'Cd', 5, 12, 112.411],
  [49, 'indium', 'In', 5, 13, 114.818],
  [50, 'etain', 'Sn', 5, 14, 118.71],
  [51, 'Antimoine', 'Sb', 5, 15, 121.76],
  [52, 'Tellure', 'Te', 5, 16, 127.6],
  [53, 'Iode', 'I', 5, 17, 126.90447],
  [54, 'Xenon', 'Xe', 5, 18, 131.293]
];
const couches = Array.from({ length: 18 }, (_, i) => [i + 1, i < 2 ? 's' : i < 12 ? 'd' : 'p']);
const mendeleiev = `CREATE TABLE VALENCE(Col INTEGER PRIMARY KEY, Couche TEXT);
CREATE TABLE ATOMES(Z INTEGER PRIMARY KEY, nom TEXT, Sym TEXT, L INTEGER, C INTEGER REFERENCES VALENCE(Col), masse_atom REAL);
INSERT INTO VALENCE VALUES ${couches.map(([col, couche]) => `(${col},'${couche}')`).join(',')};
INSERT INTO ATOMES VALUES ${atomes
  .map(([z, nom, sym, l, col, m]) => `(${z},'${nom}','${sym}',${l},${col},${m})`)
  .join(',')};`;
const yaourtDebut = `class Yaourt:
    def __init__(self, arome, duree):
`;
const yaourtInit = `        self.__arome = arome
        self.__duree = duree
        if arome == 'aucun':
            self.__genre = 'nature'
        else:
            self.__genre = 'aromatise'
`;
const yaourtSuite = `
    def GetDuree(self):
        return self.__duree

    def GetGenre(self):
        return self.__genre

    def SetDuree(self, duree):
        if duree > 0:
            self.__duree = duree

    def __SetGenre(self, arome):
        if arome == 'aucun':
            self.__genre = 'nature'
        else:
            self.__genre = 'aromatise'
`;
const yaourt = yaourtDebut + yaourtInit + yaourtSuite;
const listes = `    liste_M = ['f', 'd', 'c', 'b', 'o', 'n', 'm', 'l', 'k',
               'j', 'é', 'h', 'w', 'v', 'u', 't', 's', 'r',
               'q', 'p', 'i', 'þ', 'z', 'x', 'ç', 'ö', 'ã',
               'â', 'ï', 'g']
    liste_F = ['e', 'a', 'ä', 'ü', 'y', 'ë']
`;
const conditionnelle = `    if prenom[len(prenom)-1].lower() in liste_M:
        return "M"
    elif prenom[len(prenom)-1].lower() in liste_F:
        return "F"
    else:
        return "I"
`;
const genre = `def genre(prenom):\n${listes}\n${conditionnelle}`;

export default {
  'annale-2021-ecrit-dichotomie': {
    title: 'Métropole 2021 jour 1 — les cinq exercices',
    introduction:
      'Sujet intégral 21-NSIJ1ME3 : adressage réseau, recherche dichotomique, base de données AirOne, classes Chambre et Gite, arbre binaire de recherche.',
    prerequisites: [
      'Adresse IPv4, masque et identifiant de réseau.',
      'Boucles, fonctions récursives, classes et méthodes Python.',
      'Modèle relationnel, contraintes d’intégrité et requêtes SQL.'
    ],
    adaptation:
      'Référence : sujet officiel 21-NSIJ1ME3 (13 pages : énoncés pages 2 à 9, annexes pages 10 à 13). Les schémas de réseau et l’arbre sont transcrits en listes ; l’arbre est codé [valeur, gauche, droit] avec None pour l’arbre vide. Les méthodes des classes Chambre et Gite sont écrites dans la classe fournie et contrôlées par une fonction verifier. L’indentation de la méthode mystere, décalée dans l’annexe, est rétablie. Les dates restent des textes jj/mm/aaaa comme dans le sujet. Les explications, définitions et dessins ont un brouillon sauvegardé et une vérification courte ciblée. Les trois anciens ateliers (trace, indice et version récursive de l’exercice 2) sont conservés.',
    inventory: [
      'e1:A1',
      'e1:A2a',
      'e1:A2b',
      'e1:B1',
      'e1:B2',
      'e1:B3',
      'e1:B4',
      'e2:A1',
      'e2:A2',
      'e2:A3',
      'e2:B1',
      'e2:B2',
      'e2:B3',
      'e2:B4',
      'e2:C1',
      'e2:C2',
      'e3:A1a',
      'e3:A1b',
      'e3:A2a',
      'e3:A2b',
      'e3:B1',
      'e3:B2',
      'e3:B3',
      'e3:C1',
      'e3:C2',
      'e3:C3',
      'e4:A1',
      'e4:A2',
      'e4:A3',
      'e4:B1',
      'e4:B2',
      'e4:B3a',
      'e4:B3b',
      'e4:B3c',
      'e4:B4a',
      'e4:B4b',
      'e5:1a',
      'e5:1b',
      'e5:1c',
      'e5:2',
      'e5:3',
      'e5:4'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Adressage et architecture réseau',
        context: `Partie A : un ordinateur a l’adresse 200.100.10.60 et le masque 255.255.255.0.
Partie B (schéma transcrit) :
Réseau 1, masque 255.255.0.0 pour toutes les machines : A 172.16.1.1 ; B 172.16.1.2 ; C 172.16.1.3 ; D 172.16.22.4 ; E 172.16.1.5. Elles sont reliées par un même câble à un routeur dont l’interface est 172.16.1.254 / 255.255.0.0.
Réseau 2, masque 255.0.0.0 pour toutes les machines : F 10.100.0.2 ; G 10.30.0.3 ; H 10.20.0.4 ; I 10.10.0.5 ; J 8.10.0.6. Le dessin ne montre aucun câble entre ces machines (un simple trait vertical sépare H de I).`,
        questions: [
          a(
            'A1',
            'Rôles de TCP et d’IP',
            'Partie A, question 1. Explique dans ton brouillon le rôle de TCP et celui d’IP. Vérification courte : lequel des deux protocoles achemine les paquets de machine en machine à l’aide des adresses ? Réponds TCP ou IP.',
            'IP',
            [
              'Sépare ce qui se passe entre les deux programmes qui dialoguent et ce qui se passe dans chaque routeur traversé.',
              'Le contrôle de la bonne réception et de l’ordre des données n’est pas un travail d’aiguillage.'
            ],
            [
              'TCP travaille de bout en bout : il découpe les données en segments, les numérote, vérifie leur réception avec des accusés et retransmet ce qui manque.',
              'IP travaille sur le chemin : chaque paquet porte une adresse source et une adresse destination, et les routeurs s’en servent pour choisir la route.',
              'Réponse modèle : TCP assure un transport fiable et ordonné entre deux applications ; IP adresse et achemine chaque paquet à travers les réseaux. La vérification attend donc IP.'
            ],
            'Rédige deux phrases : le rôle de TCP (fiabilité, ordre, accusés de réception) puis celui d’IP (adressage et routage des paquets).'
          ),
          a(
            'A2a',
            'Identifiant du réseau',
            'Partie A, question 2a. Donne l’adresse du réseau de l’ordinateur 200.100.10.60 de masque 255.255.255.0.',
            '200.100.10.0',
            [
              'Un octet 255 du masque conserve l’octet correspondant de l’adresse.',
              'Un octet 0 du masque met l’octet correspondant à zéro.'
            ],
            [
              'Le masque 255.255.255.0 garde les trois premiers octets : ils forment la partie réseau.',
              'Le dernier octet, 60, appartient à la partie hôte : on le remplace par 0.',
              'L’adresse du réseau est 200.100.10.0.'
            ]
          ),
          a(
            'A2b',
            'Plage des hôtes',
            'Partie A, question 2b. Donne en JSON la première adresse d’hôte, la dernière, puis le nombre d’hôtes possibles, par exemple ["1.2.3.4","1.2.3.9",6].',
            '["200.100.10.1","200.100.10.254",254]',
            [
              'Avec un seul octet pour les hôtes, combien de valeurs différentes existe-t-il ?',
              'Deux de ces valeurs sont réservées : l’adresse du réseau et l’adresse de diffusion.'
            ],
            [
              'Le dernier octet peut prendre 256 valeurs, de 0 à 255.',
              'La valeur 0 désigne le réseau et la valeur 255 la diffusion : elles ne sont pas attribuables.',
              'Les hôtes vont de 200.100.10.1 à 200.100.10.254, soit 256 − 2 = 254 machines.'
            ]
          ),
          a(
            'B1',
            'Réseaux de A et de F',
            'Partie B, question 1. Donne en JSON l’identifiant réseau de la machine A puis celui de la machine F.',
            '["172.16.0.0","10.0.0.0"]',
            [
              'Le masque n’est pas le même dans les deux réseaux : compte ses octets 255.',
              'Seuls les octets couverts par 255 sont recopiés.'
            ],
            [
              'A a l’adresse 172.16.1.1 et le masque 255.255.0.0 : on garde 172.16.',
              'F a l’adresse 10.100.0.2 et le masque 255.0.0.0 : on ne garde que 10.',
              'Les identifiants sont 172.16.0.0 pour A et 10.0.0.0 pour F.'
            ]
          ),
          a(
            'B2',
            'Un seul réseau IP ?',
            'Partie B, question 2. Pour le réseau 1 puis pour le réseau 2, toutes les machines appartiennent-elles au même réseau IP ? Réponds en JSON par deux booléens, par exemple [false,true], et justifie dans ton brouillon.',
            '[true,false]',
            [
              'Calcule l’identifiant réseau de chaque machine avec son masque, puis compare-les.',
              'Une adresse dont le troisième octet diffère n’est pas forcément dans un autre réseau : regarde le masque.'
            ],
            [
              'Réseau 1 : avec 255.255.0.0, seuls les deux premiers octets comptent. A, B, C, D (172.16.22.4) et E donnent tous 172.16.0.0.',
              'Réseau 2 : avec 255.0.0.0, seul le premier octet compte. F, G, H et I donnent 10.0.0.0, mais J (8.10.0.6) donne 8.0.0.0.',
              'Réponse modèle : oui pour le réseau 1 ; non pour le réseau 2, car J appartient au réseau 8.0.0.0 et ne peut pas communiquer directement avec les autres.'
            ],
            'Justifie pour chaque réseau à partir des identifiants calculés, en nommant la machine qui pose problème s’il y en a une.'
          ),
          a(
            'B3',
            'Nombre d’hôtes du réseau 1',
            'Partie B, question 3. Choisis le nombre d’hôtes adressables sur le réseau 1 : a) 255² ; b) 255² − 1 ; c) 256² − 1 ; d) 256² − 2. Réponds par la lettre.',
            'd',
            [
              'Compte les octets laissés libres par le masque, et le nombre de valeurs d’un octet.',
              'Retire ensuite les adresses qui ne peuvent pas être données à une machine.'
            ],
            [
              'Le masque 255.255.0.0 laisse deux octets à la partie hôte, soit 256 × 256 = 256² combinaisons.',
              'L’adresse dont la partie hôte vaut uniquement des 0 désigne le réseau ; celle qui ne contient que des 1 sert à la diffusion.',
              'Il reste 256² − 2 = 65 534 hôtes : réponse d.'
            ]
          ),
          a(
            'B4',
            'Interconnecter les réseaux',
            'Partie B, question 4. Sans changer les adresses, propose dans ton brouillon une architecture qui relie toutes les machines, en nommant les composants. Vérification courte : combien d’interfaces au minimum doit avoir un routeur unique pour relier tous les réseaux IP présents sur le schéma ?',
            '3',
            [
              'Liste d’abord tous les identifiants de réseau différents trouvés aux questions précédentes.',
              'Un commutateur relie des machines d’un même réseau ; il ne fait pas passer d’un réseau IP à un autre.'
            ],
            [
              'Le schéma contient trois réseaux IP : 172.16.0.0/16, 10.0.0.0/8 et 8.0.0.0/8.',
              'Dans chaque réseau, un commutateur relie les machines entre elles. Un routeur doit posséder une interface dans chacun de ces réseaux, avec une adresse libre de ce réseau, servant de passerelle aux machines.',
              'Réponse modèle : un commutateur pour le réseau 1, un pour F, G, H, I et un pour J, reliés à un routeur à 3 interfaces (par exemple 172.16.1.254, 10.0.0.254 et 8.0.0.254).'
            ],
            'Décris les commutateurs, le routeur et ses interfaces (une adresse par réseau), puis le rôle de passerelle.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Recherche dichotomique',
        context: `Annexe 1, fonction rechercheDicho (lignes numérotées) :
1  deb = 0
2  fin = len(liste)-1
3  m = (deb+fin)//2
4  while deb <= fin :
5      if liste[m] == elem :
6          return True
7      elif liste[m] > elem :
8          fin = m-1
9      else :
10         deb = m+1
11     m = (deb+fin)//2
12 return False
Elle reçoit elem (une chaîne) et liste (des chaînes triées par ordre croissant) et renvoie la présence de elem.
Partie B : Lnoms = ["alice", "bob", "etienne", "hector", "lea", "nathan", "paul"].`,
        questions: [
          a(
            'A1',
            'Condition d’usage',
            'Partie A, question 1. « La recherche dichotomique n’est possible que dans un tableau trié » : a) Vrai ; b) Faux. Réponds par la lettre.',
            'a',
            [
              'Demande-toi ce qui permet d’éliminer toute une moitié après une seule comparaison.',
              'Dans un tableau en désordre, une valeur plus grande peut se trouver n’importe où.'
            ],
            [
              'Après comparaison avec le milieu, on écarte une moitié parce que l’ordre garantit que la cible ne peut pas s’y trouver.',
              'Sans tri, cette garantie disparaît : la moitié écartée pourrait contenir la cible.',
              'L’affirmation est vraie : réponse a.'
            ]
          ),
          a(
            'A2',
            'Coût de la recherche',
            'Partie A, question 2. Le coût de la recherche dichotomique est : a) constant O(1) ; b) linéaire O(n) ; c) logarithmique O(log(n)). Réponds par la lettre.',
            'c',
            [
              'Observe comment évolue la taille de la zone de recherche à chaque tour.',
              'Doubler la taille du tableau n’ajoute pas beaucoup de tours.'
            ],
            [
              'Chaque tour divise environ par deux le nombre de cases encore possibles.',
              'Après k tours il reste environ n/2^k cases ; la boucle s’arrête quand il en reste au plus une, donc pour k proche de log₂(n).',
              'Le coût est logarithmique : réponse c.'
            ]
          ),
          a(
            'A3',
            'Un variant de boucle',
            'Partie A, question 3. Justifie dans ton brouillon que fin − deb est un variant qui prouve la terminaison. Vérification courte : au début d’un tour, deb = 2 et fin = 9, et liste[m] < elem. Que vaut fin − deb à la fin de ce tour ?',
            '3',
            [
              'Calcule d’abord m, puis applique la branche correspondant à liste[m] < elem.',
              'Une seule des deux bornes change pendant un tour.'
            ],
            [
              'm = (2 + 9) // 2 = 5. Comme liste[m] < elem, la branche else exécute deb = m + 1 = 6 ; fin reste 9.',
              'fin − deb passe de 7 à 3. Dans l’autre branche, fin = m − 1 fait aussi diminuer strictement l’écart, car deb ≤ m ≤ fin.',
              'Réponse modèle : fin − deb est un entier, il diminue strictement à chaque tour qui ne renvoie pas, et la boucle s’arrête dès qu’il devient négatif (deb > fin). Une suite d’entiers strictement décroissante ne peut pas rester positive indéfiniment : la boucle termine. Ici il vaut 3.'
            ],
            'Rédige la justification : nature entière, décroissance stricte dans chaque branche, condition d’arrêt.'
          ),
          a(
            'B1',
            'Pourquoi len(liste) − 1 ?',
            'Partie B, question 1. Explique dans ton brouillon pourquoi la ligne 2 utilise fin = len(liste)-1 et non fin = 6. Vérification courte : quelle valeur prend fin pour une liste de 10 noms ?',
            '9',
            [
              'La fonction doit fonctionner avec n’importe quelle liste reçue, pas seulement Lnoms.',
              'Les indices commencent à 0 : le dernier indice n’est pas la longueur.'
            ],
            [
              'Pour Lnoms, de longueur 7, le dernier indice est 6 : les deux écritures coïncident.',
              'Pour une autre liste, 6 serait faux : trop petit, on ignorerait des cases ; trop grand, liste[m] provoquerait une erreur d’indice.',
              'Réponse modèle : len(liste)-1 est le dernier indice de la liste reçue, quelle que soit sa taille ; pour 10 noms, fin vaut 9.'
            ],
            'Explique le lien entre longueur et dernier indice, et ce qui se passerait avec une liste d’une autre taille.'
          ),
          p(
            'B2',
            'Quotient sans //',
            'Partie B, question 2. Propose un algorithme qui calcule le quotient de la division euclidienne de deux entiers sans utiliser //. Écris quotient(a, b) pour a ≥ 0 et b > 0, en procédant par soustractions successives.',
            'quotient',
            'a, b',
            `    q = 0
    while a >= b:
        a = a - b
        q = q + 1
    return q`,
            [
              [[17, 5], 3],
              [[20, 4], 5],
              [[3, 7], 0],
              [[0, 3], 0]
            ],
            [
              'Le quotient compte combien de fois on peut retirer b de a.',
              'Arrête-toi au bon moment : on peut encore retirer b tant que a vaut au moins b.'
            ],
            [
              'On garde un compteur q initialisé à 0 et on retire b à a tant que c’est possible.',
              'La condition a >= b permet le cas exact (20 = 4 × 5) ; a diminue strictement car b > 0, donc la boucle termine.',
              'À la sortie, a contient le reste (0 ≤ a < b) et q le quotient : on renvoie q.'
            ]
          ),
          { question: 'B3', reuse: 0 },
          { question: 'B4', reuse: 1 },
          a(
            'C1',
            'Définir la récursivité',
            'Partie C, question 1. Donne dans ton brouillon la définition d’une fonction récursive. Vérification courte : avec def f(n): return 0 if n == 0 else n + f(n - 1), que vaut f(4) ?',
            '10',
            [
              'Déroule les appels jusqu’à celui qui ne s’appelle plus lui-même.',
              'Les additions se font au retour des appels, de l’intérieur vers l’extérieur.'
            ],
            [
              'f(4) = 4 + f(3), f(3) = 3 + f(2), f(2) = 2 + f(1), f(1) = 1 + f(0).',
              'f(0) = 0 est le cas de base : il arrête les appels. Les retours donnent 1, 3, 6 puis 10.',
              'Réponse modèle : une fonction récursive est une fonction qui s’appelle elle-même sur un problème plus petit et possède un cas de base qui arrête les appels. Ici f(4) = 10.'
            ],
            'Rédige la définition en citant l’appel à elle-même et le cas de base.'
          ),
          { question: 'C2', reuse: 2 }
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Base de données AirOne',
        context: `Schéma relationnel (annexe 1) :
Aeroport(codeIATA, nomA, ville, pays) — clé primaire codeIATA ; tous les attributs sont des chaînes.
Type(nomT, nbPlaces, constructeur) — clé primaire nomT ; nbPlaces est un entier.
Avion(numA, dateMiseService, type) — clé primaire numA ; type référence Type(nomT) ; dateMiseService est une date.
Pilote(numP, nomP, prenom, adresse, dateEmb) — clé primaire numP ; dateEmb est une date.
Vol(numVol, dateVol, hrDep, hrArr, codeIATADep, codeIATAArr, numPilote, numAvion) — clé primaire numVol (entier) ; codeIATADep et codeIATAArr référencent Aeroport(codeIATA), numPilote référence Pilote(numP), numAvion référence Avion(numA).
Extrait (annexe 2) :
Aeroport : CDG Charles de Gaulle (Paris, France) ; DUB Dublin International (Dublin, Irlande) ; DWC Al Maktoum (Dubai, UAE) ; JFK John-F Kennedy (New York, USA) ; LHR Heathrow (Londres, Royaume-Uni) ; ORY Orly (Paris, France) ; TLS Blagnac (Toulouse, France).
Type : 747 416 Boeing ; A320 180 Airbus ; A330 375 Airbus ; A380 516 Airbus ; DHC-8 90 Bombardier.
Avion : F-KI452 25/01/1990 DHC-8 ; R-YY45F 10/10/2002 A320 ; F-JJ254 14/01/2005 A320 ; US-KKR2 08/05/2005 A330 ; F-X25D8F 10/01/2006 A380 ; F-G458F 08/02/2006 747.
Pilote : 120 PALAPATTE NATACHA PARIS 05/05/2000 ; 121 LEFRANCOIS JEAN MICHEL LONDRES 12/08/2000 ; 122 SMITH JOHN LYON 10/10/2000 ; 123 DUPOND JEAN PARIS 07/07/2004 ; 124 DUPOND PATRICK PARIS 15/01/2005.
Vol (numVol dateVol hrDep hrArr dép. arr. pilote avion) :
1044 09/01/2020 12:20 13:40 ORY TLS 120 R-YY45F
1233 10/01/2021 8:00 16:00 LHR JFK 121 F-G458F
1248 10/01/2021 12:00 23:10 CDG DWC 123 F-X25D8F
1462 10/01/2021 23:00 0:20 TLS DUB 120 R-YY45F
1520 11/01/2021 15:00 15:50 DUB LHR 120 R-YY45F
1562 11/01/2021 20:00 7:25 DWC CDG 123 F-X25D8F
1589 12/01/2021 8:10 16:20 JFK LHR 121 F-G458F
2544 12/01/2021 10:10 11:30 LHR ORY 124 R-YY45F
Dans l’atelier, les dates sont stockées comme textes jj/mm/aaaa.`,
        questions: [
          a(
            'A1a',
            'Exemple de table',
            'Partie A, question 1a. Associe au mot « table » un exemple pris dans le schéma (brouillon). Vérification courte : combien de tables compte le schéma d’AirOne ?',
            '5',
            [
              'Une table (relation) porte un nom suivi de la liste de ses attributs entre parenthèses.',
              'Ne compte pas les attributs, ni les lignes de l’extrait.'
            ],
            [
              'Le schéma décrit successivement Aeroport, Type, Avion, Pilote et Vol.',
              'Chacune est une relation : un ensemble d’enregistrements de même structure.',
              'Exemple de table : Pilote. Le schéma en compte 5.'
            ],
            'Donne un exemple de table du schéma et dis en une phrase ce qu’elle représente.'
          ),
          a(
            'A1b',
            'Exemple d’attribut',
            'Partie A, question 1b. Associe au mot « attribut » un exemple pris dans le schéma (brouillon). Vérification courte : combien d’attributs possède la table Vol ?',
            '8',
            [
              'Un attribut est une colonne : il nomme une information commune à tous les enregistrements.',
              'Les clés primaires et étrangères sont aussi des attributs.'
            ],
            [
              'Vol contient numVol, dateVol, hrDep, hrArr, codeIATADep, codeIATAArr, numPilote et numAvion.',
              'Chacun est une colonne de la table, avec un domaine (entier, chaîne, date).',
              'Exemple d’attribut : dateVol de la table Vol. Vol possède 8 attributs.'
            ],
            'Donne un exemple d’attribut en précisant sa table et son domaine.'
          ),
          a(
            'A2a',
            'Définir la clé primaire',
            'Partie A, question 2a. Parmi les descriptions : 1) attribut(s) identifiant de façon unique chaque occurrence de la table ; 2) attribut dont le domaine est obligatoirement numérique ; 3) attribut d’une table qui tire ses valeurs de l’attribut d’une autre table ; 4) zone mémoire nommée contenant une valeur unique. Quel numéro correspond à la clé primaire ?',
            '1',
            [
              'Pense à ce qui interdit d’avoir deux vols identiques dans la table Vol.',
              'Une clé peut être une chaîne, comme codeIATA.'
            ],
            [
              'Une clé primaire sert à distinguer chaque ligne : sa valeur ne peut pas se répéter.',
              'Elle n’est pas forcément numérique (codeIATA, numA sont des chaînes) ; la description 4 décrit une variable.',
              'La clé primaire correspond à la description 1.'
            ]
          ),
          a(
            'A2b',
            'Définir la clé étrangère',
            'Partie A, question 2b. Avec les mêmes descriptions numérotées, quel numéro correspond à la clé étrangère ?',
            '3',
            [
              'Regarde numAvion dans Vol : d’où viennent ses valeurs autorisées ?',
              'Une clé étrangère n’identifie pas les lignes de sa propre table.'
            ],
            [
              'numAvion de Vol ne peut prendre que des valeurs existant dans numA de la table Avion.',
              'C’est ce lien entre deux tables qui définit une clé étrangère.',
              'La clé étrangère correspond à la description 3.'
            ]
          ),
          a(
            'B1',
            'Un vol vers BCN',
            'Partie B, question 1. On saisit dans Vol : 2549, 13/01/2021, 12:00, 13:45, ORY, BCN, 121, F-X25D8F. Décris l’anomalie dans ton brouillon. Vérification courte : quelle contrainte est violée ? Réponds par un mot : domaine, clé ou référentielle.',
            'référentielle',
            [
              'Vérifie chaque valeur qui doit exister dans une autre table.',
              'Le numéro 2549 n’existe pas encore : la clé primaire n’est pas en cause.'
            ],
            [
              'Le pilote 121 existe, l’avion F-X25D8F existe, l’aéroport ORY existe.',
              'codeIATAArr vaut BCN, qui n’apparaît pas dans la table Aeroport : la clé étrangère référence une ligne absente.',
              'Réponse modèle : l’aéroport d’arrivée BCN n’existe pas dans Aeroport ; c’est la contrainte d’intégrité référentielle qui est violée.'
            ],
            'Décris précisément la valeur fautive, la table où elle devrait exister et la contrainte concernée.',
            { accepted: ['referentielle'] }
          ),
          a(
            'B2',
            'Un avion en double',
            'Partie B, question 2. On saisit dans Avion : F-KI452, 12/12/2020, A380. Décris l’anomalie dans ton brouillon. Vérification courte : quelle contrainte est violée ? Réponds par un mot : domaine, clé ou référentielle.',
            'clé',
            [
              'Compare la valeur de la clé primaire saisie avec les lignes déjà présentes.',
              'Le type A380 existe bien dans la table Type.'
            ],
            [
              'La clé primaire de Avion est numA.',
              'F-KI452 existe déjà (un DHC-8 de 1990) : deux lignes auraient la même clé.',
              'Réponse modèle : numA F-KI452 est déjà utilisé ; c’est la contrainte d’intégrité de clé (de relation) qui est violée.'
            ],
            'Indique la valeur en double, l’attribut concerné et la contrainte violée.',
            { accepted: ['cle'] }
          ),
          a(
            'B3',
            'Un nombre de places approximatif',
            'Partie B, question 3. On saisit dans Type : A310, « environ 200 », Airbus. Décris l’anomalie dans ton brouillon. Vérification courte : quelle contrainte est violée ? Réponds par un mot : domaine, clé ou référentielle.',
            'domaine',
            [
              'Relis le type annoncé pour chaque attribut de Type.',
              'A310 n’existe pas encore dans la table.'
            ],
            [
              'Dans le schéma, nbplaces est un entier.',
              '« environ 200 » est un texte, qui n’appartient pas au domaine des entiers.',
              'Réponse modèle : nbPlaces reçoit une chaîne au lieu d’un entier ; c’est la contrainte d’intégrité de domaine qui est violée.'
            ],
            'Indique l’attribut, son domaine attendu et la valeur fautive.'
          ),
          a(
            'C1',
            'Lire une suppression',
            'Partie C, question 1. Explique dans ton brouillon ce que fait DELETE FROM Vol WHERE dateVol < "11/01/2021". Vérification courte : donne en JSON la liste croissante des numVol supprimés de l’extrait.',
            '[1044,1233,1248,1462]',
            [
              'DELETE retire des lignes entières ; WHERE dit lesquelles.',
              'Le 11/01/2021 lui-même n’est pas strictement antérieur.'
            ],
            [
              'La requête supprime de la table Vol tous les vols dont la date est antérieure au 11 janvier 2021.',
              'Dans l’extrait, ce sont le vol du 09/01/2020 et les trois vols du 10/01/2021. Attention : comparer des textes jj/mm/aaaa suit l’ordre alphabétique et ne respecte pas toujours l’ordre des dates (12/01/2020 serait jugé postérieur) ; un vrai type DATE évite ce piège.',
              'Réponse modèle : elle efface les vols antérieurs au 11/01/2021, ici 1044, 1233, 1248 et 1462.'
            ],
            'Décris l’effet de la requête en une phrase, en citant la table et la condition.'
          ),
          s(
            'C2',
            'Corriger l’insertion',
            'Partie C, question 2. La requête INSERT VALUES ("A310",250, "Airbus") est incorrecte. Écris la requête corrigée qui ajoute ce type d’avion.',
            airone,
            "INSERT INTO Type VALUES ('A310', 250, 'Airbus');",
            [
              ['747', 416, 'Boeing'],
              ['A310', 250, 'Airbus'],
              ['A320', 180, 'Airbus'],
              ['A330', 375, 'Airbus'],
              ['A380', 516, 'Airbus'],
              ['DHC-8', 90, 'Bombardier']
            ],
            [
              'Il manque un élément indispensable : dans quelle table insère-t-on ?',
              'Le nombre de places est un entier : il ne se met pas entre apostrophes.'
            ],
            [
              'La syntaxe est INSERT INTO table VALUES (…).',
              'Les valeurs suivent l’ordre des attributs nomT, nbPlaces, constructeur ; en SQL standard, les chaînes s’écrivent entre apostrophes simples.',
              "INSERT INTO Type VALUES ('A310', 250, 'Airbus'); ajoute la ligne sans toucher aux autres."
            ],
            { verifyQuery: 'SELECT * FROM Type ORDER BY nomT;', ordered: true }
          ),
          s(
            'C3',
            'Types d’avion du 10/01/2021',
            'Partie C, question 3. Écris la requête qui donne les types d’avion des vols du 10/01/2021 (une colonne type).',
            airone,
            "SELECT type FROM Vol JOIN Avion ON Vol.numAvion = Avion.numA WHERE dateVol = '10/01/2021';",
            [['747'], ['A380'], ['A320']],
            [
              'Le type n’est pas dans la table Vol : quelle clé étrangère mène à l’information ?',
              'La date est stockée comme texte : compare-la à une chaîne.'
            ],
            [
              'Vol.numAvion référence Avion.numA, et Avion contient l’attribut type.',
              "On joint les deux tables sur cette égalité, puis on filtre dateVol = '10/01/2021'.",
              "SELECT type FROM Vol JOIN Avion ON Vol.numAvion = Avion.numA WHERE dateVol = '10/01/2021'; renvoie 747, A380 et A320."
            ]
          )
        ]
      },
      {
        id: 'e4',
        title: 'Exercice 4 — Classes Chambre et Gite',
        context: `Annexe 1 (indentation de mystere rétablie) :
class Chambre:
    __init__(self, nom: str) : self._nom = nom ; self._occupation = [False for i in range(365)]
    get_nom(self) : return self._nom
    get_occupation(self) : return self._occupation
    reserver(self, date: int) : self._occupation[date - 1] = True
class Gite:
    __init__(self, nom: str) : self._nom = nom ; self._chambres = []
    __str__(self) : "L’hôtel <nom> n’a aucune chambre." ou "L’hôtel <nom> a <n> chambre(s)"
    get_chambres(self) : return self._chambres
    get_nchambres(self) : return [ch.get_nom() for ch in self._chambres]
    ajouter_chambres(self, nom_ch: str) : self._chambres.append(Chambre(nom_ch))
    mystere(self, date) :
        l_ch = []
        for ch in self._chambres:
            if ch.get_occupation()[date - 1] == False:
                l_ch.append(ch.get_nom())
        return l_ch
Le gîte « BonneNuit » a 5 chambres 'Ch1', 'Ch2', 'Ch3', 'Ch4', 'Ch5', ajoutées dans cet ordre ; GiteBN = Gite("BonneNuit"). Les jours sont numérotés de 1 (1er janvier) à 365.`,
        questions: [
          a(
            'A1',
            'Attributs de Chambre',
            'Partie A, question 1. Liste dans ton brouillon les attributs de Chambre avec leur type, et dis s’ils sont modifiables dans la classe et par quelle méthode. Vérification courte : quel attribut est modifié par une méthode de la classe ?',
            '_occupation',
            [
              'Les attributs sont créés dans __init__ avec self.',
              'Une méthode get_ ne fait que lire une valeur.'
            ],
            [
              'Chambre a deux attributs : _nom, une chaîne, et _occupation, une liste de 365 booléens.',
              'Aucune méthode ne réaffecte _nom ; reserver modifie une case de _occupation.',
              'Réponse modèle : _nom (str) n’est pas modifiable par la classe ; _occupation (liste de booléens) est modifiée par reserver. L’attribut modifié est _occupation.'
            ],
            'Pour chaque attribut, donne son nom, son type, et la méthode qui le modifie ou l’absence de modificateur.',
            { accepted: ['occupation', 'self._occupation'] }
          ),
          c(
            'A2',
            'Protéger reserver',
            'Partie A, question 2. Ajoute dans reserver un assert qui vérifie que date est comprise entre 1 et 365. La fonction verifier, fournie, réserve des jours dans une chambre et renvoie les jours occupés.',
            'verifier',
            `${chambre}
    def reserver(self, date):
        # Ajoute l’assertion ici
        self._occupation[date - 1] = True


def verifier(dates):
    ch = Chambre('Ch1')
    for d in dates:
        ch.reserver(d)
    return [i + 1 for i in range(365) if ch.get_occupation()[i]]
`,
            `${chambre}
    def reserver(self, date):
        assert 1 <= date <= 365, 'date hors de l’année'
        self._occupation[date - 1] = True


def verifier(dates):
    ch = Chambre('Ch1')
    for d in dates:
        ch.reserver(d)
    return [i + 1 for i in range(365) if ch.get_occupation()[i]]
`,
            [
              [[[10, 365]], [10, 365]],
              [[[1]], [1]],
              [[[]], []]
            ],
            [
              'Un assert est suivi d’une condition qui doit être vraie ; sinon le programme s’arrête.',
              'Sans assertion, date = 0 ne provoque pas d’erreur : l’indice -1 désigne la dernière case.'
            ],
            [
              'La date sert d’indice date - 1 : elle doit valoir de 1 à 365 pour viser une case de 0 à 364.',
              'L’assertion se place avant la modification, pour ne jamais écrire une case erronée.',
              "assert 1 <= date <= 365, 'date hors de l’année' arrête le programme avec AssertionError si la date est invalide."
            ],
            [
              [[[0]], 'AssertionError'],
              [[[366]], 'AssertionError']
            ]
          ),
          c(
            'A3',
            'Annuler une réservation',
            'Partie A, question 3. Écris la méthode AnnulerReserver(self, date) qui annule la réservation du jour date. verifier réserve puis annule des jours et renvoie les jours encore occupés.',
            'verifier',
            `${chambre}${reserver}
    def AnnulerReserver(self, date):
        pass
${jours}`,
            `${chambre}${reserver}
    def AnnulerReserver(self, date):
        self._occupation[date - 1] = False
${jours}`,
            [
              [
                [[5, 6, 7], [6]],
                [5, 7]
              ],
              [[[1], [1]], []],
              [[[3], [4]], [3]]
            ],
            [
              'Inspire-toi de reserver : même case, valeur contraire.',
              'Annuler un jour libre ne doit rien casser.'
            ],
            [
              'Le jour date correspond à l’indice date - 1 de _occupation.',
              'Réserver met True ; annuler remet False, que la case ait été réservée ou non.',
              'La méthode est def AnnulerReserver(self, date): self._occupation[date - 1] = False.'
            ]
          ),
          a(
            'B1',
            'Ajouter la chambre Ch1',
            "Partie B, question 1. Écris l’instruction Python qui ajoute la chambre 'Ch1' à l’objet GiteBN.",
            "GiteBN.ajouter_chambres('Ch1')",
            [
              'Une méthode s’appelle avec la notation objet.methode(arguments).',
              'Le paramètre self n’est pas écrit lors de l’appel.'
            ],
            [
              'La méthode d’ajout de Gite est ajouter_chambres(self, nom_ch).',
              'self reçoit automatiquement l’objet placé avant le point ; il reste à fournir le nom.',
              "L’instruction est GiteBN.ajouter_chambres('Ch1')."
            ],
            null,
            { accepted: ['GiteBN.ajouter_chambres("Ch1")'] }
          ),
          c(
            'B2',
            'Éviter les doublons',
            'Partie B, question 2. Modifie ajouter_chambres pour qu’elle n’ajoute pas une chambre dont le nom existe déjà. verifier ajoute une suite de noms puis renvoie get_nchambres().',
            'verifier',
            `${chambre}

${gite}
    def ajouter_chambres(self, nom_ch):
        self._chambres.append(Chambre(nom_ch))


def verifier(noms):
    g = Gite('BonneNuit')
    for nom in noms:
        g.ajouter_chambres(nom)
    return g.get_nchambres()
`,
            `${chambre}

${gite}
    def ajouter_chambres(self, nom_ch):
        if nom_ch not in self.get_nchambres():
            self._chambres.append(Chambre(nom_ch))


def verifier(noms):
    g = Gite('BonneNuit')
    for nom in noms:
        g.ajouter_chambres(nom)
    return g.get_nchambres()
`,
            [
              [[['Ch1', 'Ch2', 'Ch1']], ['Ch1', 'Ch2']],
              [[[]], []],
              [[['A', 'A', 'A']], ['A']],
              [[['X', 'Y']], ['X', 'Y']]
            ],
            [
              'Une méthode de Gite donne déjà la liste des noms existants.',
              'Comparer nom_ch à des objets Chambre ne fonctionne pas : il faut comparer des noms.'
            ],
            [
              'get_nchambres renvoie la liste des noms des chambres déjà enregistrées.',
              'On n’ajoute que si nom_ch n’appartient pas à cette liste ; sinon on ne fait rien.',
              'Le corps devient : if nom_ch not in self.get_nchambres(): self._chambres.append(Chambre(nom_ch)).'
            ]
          ),
          a(
            'B3a',
            'Type de get_chambres',
            'Partie B, question 3a. Quel est le type renvoyé par GiteBN.get_chambres() ? a) String ; b) Objet Chambre ; c) Tableau de String ; d) Tableau d’objets Chambre. Réponds par la lettre.',
            'd',
            [
              'Regarde ce que ajouter_chambres place dans _chambres.',
              'get_chambres renvoie l’attribut sans le transformer.'
            ],
            [
              '_chambres est initialisé à [], donc c’est un tableau (une liste Python).',
              'ajouter_chambres y ajoute Chambre(nom_ch), c’est-à-dire des objets Chambre et non des noms.',
              'get_chambres renvoie donc un tableau d’objets Chambre : réponse d.'
            ]
          ),
          a(
            'B3b',
            'Lire une chambre',
            'Partie B, question 3b. Qu’affichent Ch = GiteBN.get_chambres()[1] puis print(Ch.get_nom()) ?',
            'Ch2',
            [
              'Les chambres sont rangées dans l’ordre d’ajout.',
              'L’indice 1 n’est pas le premier élément.'
            ],
            [
              'La liste contient les objets des chambres Ch1, Ch2, Ch3, Ch4, Ch5 dans cet ordre.',
              'L’indice 1 désigne le deuxième objet, la chambre Ch2.',
              'get_nom renvoie son nom : le programme affiche Ch2.'
            ]
          ),
          a(
            'B3c',
            'Deux méthodes voisines',
            'Partie B, question 3c. Explique dans ton brouillon la différence entre get_nchambres() et get_chambres(). Vérification courte : donne en JSON ce que renvoie GiteBN.get_nchambres().',
            '["Ch1","Ch2","Ch3","Ch4","Ch5"]',
            [
              'Compare le contenu des deux listes renvoyées : objets ou chaînes ?',
              'La compréhension de liste applique get_nom à chaque chambre.'
            ],
            [
              'get_chambres renvoie la liste des objets Chambre eux-mêmes.',
              'get_nchambres construit une nouvelle liste avec le nom de chaque chambre.',
              'Réponse modèle : get_chambres donne des objets (on peut appeler leurs méthodes), get_nchambres seulement leurs noms, ici ["Ch1","Ch2","Ch3","Ch4","Ch5"].'
            ],
            'Rédige la différence en précisant le type des éléments renvoyés par chaque méthode.'
          ),
          a(
            'B4a',
            'Exécuter mystere',
            'Partie B, question 4a. Ch1, Ch3 et Ch5 sont réservées tout le mois de janvier 2021. Que renvoie GiteBN.mystere(3) ? Réponds en JSON.',
            '["Ch2","Ch4"]',
            [
              'Le jour 3 correspond à quelle case de _occupation ?',
              'La méthode garde les chambres dont la case vaut False.'
            ],
            [
              'mystere(3) lit la case d’indice 2, celle du 3 janvier, pour chaque chambre.',
              'Ch1, Ch3 et Ch5 sont occupées ce jour-là ; Ch2 et Ch4 sont libres.',
              'Les noms libres sont ajoutés dans l’ordre des chambres : ["Ch2","Ch4"].'
            ]
          ),
          a(
            'B4b',
            'Spécifier mystere',
            'Partie B, question 4b. Donne dans ton brouillon le type du paramètre et du résultat de mystere, et les méthodes ou attributs utilisés. Vérification courte : donne en JSON les méthodes de Chambre appelées par mystere, dans leur ordre d’apparition.',
            '["get_occupation","get_nom"]',
            [
              'Repère les appels de la forme ch.methode().',
              'L’attribut _chambres appartient à Gite, pas à Chambre.'
            ],
            [
              'Le paramètre date est un entier entre 1 et 365 ; le résultat l_ch est une liste de chaînes (des noms de chambres).',
              'mystere parcourt l’attribut _chambres du gîte et appelle, sur chaque chambre, get_occupation puis get_nom.',
              'Réponse modèle : mystere(date: int) renvoie la liste (str) des chambres libres ce jour-là ; elle utilise _chambres, get_occupation et get_nom.'
            ],
            'Rédige la spécification : types en entrée et en sortie, rôle de la méthode, attributs et méthodes nécessaires.'
          )
        ]
      },
      {
        id: 'e5',
        title: 'Exercice 5 — Arbre binaire de recherche',
        context: `Arbre binaire de recherche des temps d’attente (dessin transcrit) :
15 a pour fils gauche 6 et pour fils droit 18.
6 a pour fils gauche 3 et pour fils droit 7.
3 a pour fils gauche 2 et pour fils droit 4.
7 n’a pas de fils gauche ; son fils droit est 13.
13 a pour fils gauche 9 et pas de fils droit.
18 a pour fils gauche 17 et pour fils droit 20.
2, 4, 9, 17 et 20 sont des feuilles.
Interface : EstVide(A) → booléen ; Racine(A) → valeur ; Sag(A) et Sad(A) → sous-arbres gauche et droit.
En Python, un arbre est codé [valeur, gauche, droit] et l’arbre vide par None : l’arbre ci-dessus est [15, [6, [3, [2, None, None], [4, None, None]], [7, None, [13, [9, None, None], None]]], [18, [17, None, None], [20, None, None]]].`,
        questions: [
          a(
            '1a',
            'Qu’est-ce qu’un ABR ?',
            'Question 1a. Rappelle dans ton brouillon ce qu’est un arbre binaire de recherche. Vérification courte : combien de valeurs de l’arbre se trouvent dans le sous-arbre gauche de la racine ?',
            '7',
            [
              'Dans un ABR, la position d’une valeur dépend de sa comparaison avec chaque nœud.',
              'Compte tous les descendants du fils gauche, pas seulement ses fils.'
            ],
            [
              'Dans un ABR, chaque nœud a au plus deux fils ; les valeurs du sous-arbre gauche sont inférieures à la sienne et celles du sous-arbre droit supérieures.',
              'Le sous-arbre gauche de 15 contient 6, 3, 7, 2, 4, 13 et 9 : toutes inférieures à 15.',
              'Réponse modèle : un arbre binaire où, pour chaque nœud, les clés à gauche sont plus petites et les clés à droite plus grandes. Le sous-arbre gauche de la racine contient 7 valeurs.'
            ],
            'Rédige la définition : arbre binaire, puis propriété d’ordre valable pour chaque nœud.'
          ),
          a(
            '1b',
            'Première valeur insérée',
            'Question 1b. Quelle est la première valeur placée dans cet arbre ?',
            '15',
            [
              'Une nouvelle valeur s’accroche toujours sous un nœud existant.',
              'Le nœud qui n’a pas de parent n’a pu être ajouté sous aucun autre.'
            ],
            [
              'L’insertion dans un ABR ajoute chaque nouvelle valeur comme feuille.',
              'Une valeur insérée plus tard aurait un parent ; seule la racine n’en a pas.',
              'La première valeur insérée est la racine : 15.'
            ]
          ),
          a(
            '1c',
            'Hauteur de l’arbre',
            'Question 1c. La racine est au niveau 0. Quelle est la hauteur de cet arbre ?',
            '4',
            [
              'Cherche la feuille la plus éloignée de la racine.',
              'Compte les arêtes, pas les nœuds, puisque la racine est au niveau 0.'
            ],
            [
              'Le chemin le plus long est 15 → 6 → 7 → 13 → 9.',
              'Les niveaux valent 0 pour 15, 1 pour 6, 2 pour 7, 3 pour 13 et 4 pour 9.',
              'La hauteur est le plus grand niveau : 4.'
            ]
          ),
          a(
            '2',
            'Insérer 16 puis 12',
            'Question 2. Recopie l’arbre dans ton brouillon en ajoutant successivement 16 puis 12. Vérification courte : pour 16 puis 12, donne en JSON le parent et le côté, par exemple [[5,"gauche"],[8,"droite"]].',
            '[[17,"gauche"],[9,"droite"]]',
            [
              'Pars de la racine à chaque insertion et descends selon la comparaison.',
              'Arrête-toi quand la place visée est vide.'
            ],
            [
              '16 : plus grand que 15 → à droite (18) ; plus petit que 18 → à gauche (17) ; plus petit que 17 → place vide à gauche de 17.',
              '12 : plus petit que 15 → 6 ; plus grand que 6 → 7 ; plus grand que 7 → 13 ; plus petit que 13 → 9 ; plus grand que 9 → place vide à droite de 9.',
              '16 devient le fils gauche de 17 et 12 le fils droit de 9 : [[17,"gauche"],[9,"droite"]].'
            ],
            'Dessine le nouvel arbre (ou décris chaque nœud avec ses fils) après les deux insertions.'
          ),
          a(
            '3',
            'Parcours infixe',
            'Question 3. Donne en JSON la liste des valeurs de l’arbre initial dans l’ordre d’un parcours en profondeur infixe, puis explique dans ton brouillon ce que permet ce parcours.',
            '[2,3,4,6,7,9,13,15,17,18,20]',
            [
              'Infixe : sous-arbre gauche, puis le nœud, puis sous-arbre droit, récursivement.',
              'Le fils gauche 9 de 13 passe avant 13.'
            ],
            [
              'On parcourt d’abord tout le sous-arbre gauche de 15 : 2, 3, 4, puis 6, puis 7, 9, 13.',
              'On visite ensuite 15, puis le sous-arbre droit : 17, 18, 20.',
              'Réponse modèle : [2,3,4,6,7,9,13,15,17,18,20]. Dans un ABR, le parcours infixe donne les valeurs triées par ordre croissant.'
            ],
            'Explique ce que l’on obtient avec un parcours infixe sur un arbre binaire de recherche.'
          ),
          c(
            '4',
            'Rechercher une valeur',
            'Question 4. Complète l’algorithme Recherche(A, x) en écrivant recherche(A, x), qui renvoie True si x est dans l’ABR A et False sinon. Utilise uniquement les fonctions d’interface est_vide, racine, sag et sad fournies au début du code.',
            'recherche',
            `${interfaceArbre}
def recherche(A, x):
    pass
`,
            `${interfaceArbre}
def recherche(A, x):
    if est_vide(A):
        return False
    if racine(A) == x:
        return True
    if x < racine(A):
        return recherche(sag(A), x)
    return recherche(sad(A), x)
`,
            [
              [[arbre, 9], true],
              [[arbre, 5], false],
              [[arbre, 20], true],
              [[null, 3], false],
              [[arbre, 15], true]
            ],
            [
              'L’ordre de l’ABR indique un seul sous-arbre où la valeur peut se trouver.',
              'L’appel récursif doit être renvoyé avec return.'
            ],
            [
              'Arbre vide : x est absent. Racine égale à x : il est présent.',
              'Si x < Racine(A), il ne peut être que dans Sag(A) ; sinon, que dans Sad(A).',
              'Algorithme complété : Si Racine(A)=x alors Vrai ; Si x<Racine(A) alors Recherche(Sag(A),x) ; Sinon Recherche(Sad(A),x). Le coût est au plus la hauteur de l’arbre.'
            ]
          )
        ]
      }
    ]
  },
  'annale-2021-metropole-j2': {
    title: 'Métropole 2021 jour 2 — les cinq exercices',
    introduction:
      'Sujet intégral 21-NSIJ2ME3 : réseau et routage, Aventuriers du Rail avec dictionnaires, base Mendeleïev en SQL, classe Yaourt et pile, genre d’un prénom à partir d’un fichier CSV.',
    prerequisites: [
      'Adresse IP, masque, passerelle et tables de routage.',
      'Listes, dictionnaires, assertions, classes et piles en Python.',
      'Schéma relationnel et requêtes SELECT, jointure, UPDATE.'
    ],
    adaptation:
      'Référence : sujet officiel 21-NSIJ2ME3 (13 pages : énoncés pages 2 à 10, annexes pages 11 à 13). Les schémas de réseau, la carte des liaisons et le graphe des routeurs sont transcrits en texte. Pour la vérification automatique, les liaisons et destinations sont rangées par ordre alphabétique, et construireDict est contrôlée sur des tableaux triés. Les méthodes de Yaourt sont écrites dans la classe fournie et contrôlées par verifier ; le paramètre Yaourt de empiler est renommé yaourt, et la coquille mon_Yaourt 2 est lue mon_Yaourt2. Les masses atomiques utilisent le point décimal. Les listes de terminaisons de la question 3 de l’exercice 5 deviennent des paramètres. Les explications ont un brouillon sauvegardé et une vérification courte ciblée.',
    inventory: [
      'e1:A1',
      'e1:A2a',
      'e1:A2b',
      'e1:A3',
      'e1:B1',
      'e1:B2',
      'e1:B3',
      'e2:1',
      'e2:2a',
      'e2:2b',
      'e2:3a',
      'e2:3b',
      'e2:3c',
      'e3:1',
      'e3:2a',
      'e3:2b',
      'e3:2c',
      'e3:3a',
      'e3:3b',
      'e3:4a',
      'e3:4b',
      'e3:5',
      'e4:1a',
      'e4:1b',
      'e4:1c',
      'e4:2',
      'e4:3a',
      'e4:3b',
      'e4:3c',
      'e4:3d',
      'e5:1a',
      'e5:1b',
      'e5:2a',
      'e5:2b',
      'e5:2c',
      'e5:3'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Réseau de l’entreprise Lambda et routage',
        context: `Partie A, schéma transcrit : l’élément A a trois ports. Port 1 → Internet ; Port 2 → l’élément C, qui relie les postes 1, 2 et 3 ; Port 3 → l’élément B, qui relie le serveur de fichiers et le serveur de données.
Tableau d’adressage (matériel : adresse IP / masque / passerelle) :
Routeur Port 1 : 172.16.0.1 / 255.255.0.0
Routeur Port 2 : 192.168.11.1 / 255.255.255.0
Routeur Port 3 : 192.168.11.254 / 255.255.255.0
Serveur fichiers : 192.168.11.10 / 255.255.255.0 / 192.168.11.1
Serveur données : 192.168.11.11 / 255.255.255.0 / 192.168.11.1
Poste 1 : 192.168.11.20 / 255.255.255.0 / 192.168.11.1
Poste 2 : 192.168.11.21 / 255.255.255.0 / 192.168.11.1
Poste 3 : à compléter
Partie B, extrait de la table de routage de R1 (réseau / masque / passerelle / interface / métrique) :
10.0.0.0 / 255.0.0.0 / 10.0.0.1 / 10.0.0.1 / 0
172.16.0.0 / 255.255.0.0 / 172.16.0.1 / 172.16.0.1 / 0
192.168.0.0 / 255.255.255.0 / 192.168.0.1 / 192.168.0.1 / 0
11.0.0.0 / 255.0.0.0 / 192.168.0.2 / 192.168.0.1 / 1
172.17.0.0 / 255.255.0.0 / 192.168.0.2 / 192.168.0.1 / 1
172.18.0.0 / 255.255.0.0 / 172.15.0.2 / 172.15.0.1 / 1
192.168.1.0 / 255.255.255.0 / 192.168.0.2 / 192.168.0.1 / 1
192.168.2.0 / 255.255.255.0 / 172.15.0.2 / 172.15.0.1 / 1
Graphe de la question 3 (liaisons entre routeurs) : R1–R2, R1–R3, R2–R4, R3–R5, R3–R6, R4–R5, R4–R7, R5–R6, R6–R7.`,
        questions: [
          a(
            'A1',
            'Règles de communication',
            'Partie A, question 1. Parmi architecture, protocole et paquet, quel terme désigne l’ensemble des règles de communication utilisées pour réaliser un service sur le réseau ?',
            'protocole',
            [
              'HTTP, TCP ou IP sont des exemples de ce terme.',
              'Un paquet est une unité de données transportée, pas un ensemble de règles.'
            ],
            [
              'L’architecture décrit l’organisation matérielle du réseau.',
              'Un paquet est un morceau de données qui circule.',
              'Les règles que doivent suivre les machines pour dialoguer forment un protocole.'
            ]
          ),
          a(
            'A2a',
            'Identifier l’élément A',
            'Partie A, question 2a. Parmi routeur, commutateur, contrôleur WIFI et serveur, que représente l’élément A ?',
            'routeur',
            [
              'L’élément A est relié à Internet et à deux parties distinctes du réseau local.',
              'Le tableau d’adressage donne une adresse IP différente à chacun de ses ports.'
            ],
            [
              'A possède trois ports dotés chacun d’une adresse IP, dont 172.16.0.1 vers Internet.',
              'Les postes l’utilisent comme passerelle (192.168.11.1) : il fait passer les paquets d’un réseau à un autre.',
              'L’élément A est un routeur.'
            ]
          ),
          a(
            'A2b',
            'Identifier l’élément B',
            'Partie A, question 2b. Parmi routeur, commutateur, contrôleur WIFI et serveur, que représente l’élément B ?',
            'commutateur',
            [
              'B relie plusieurs machines filaires d’un même réseau local.',
              'Les serveurs sont branchés sur B : B n’est donc pas lui-même un serveur.'
            ],
            [
              'B ne figure pas dans le tableau d’adressage : il n’a pas besoin d’adresse IP pour fonctionner.',
              'Il distribue les trames entre les serveurs et le port 3 du routeur, dans le même réseau.',
              'L’élément B est un commutateur (switch).'
            ],
            null,
            { accepted: ['switch'] }
          ),
          a(
            'A3',
            'Configurer le poste 3',
            'Partie A, question 3. Complète dans ton brouillon la ligne du poste 3 (adresse IP, masque, passerelle). Vérification courte : donne en JSON son masque puis sa passerelle.',
            '["255.255.255.0","192.168.11.1"]',
            [
              'Le poste 3 est branché sur le même élément C que les postes 1 et 2.',
              'Son adresse IP doit être libre : elle ne peut reprendre aucune adresse du tableau.'
            ],
            [
              'Le poste 3 appartient au réseau 192.168.11.0/24, comme les postes 1 et 2 : même masque 255.255.255.0.',
              'Il sort du réseau par le port 2 du routeur, auquel C est relié : passerelle 192.168.11.1.',
              'Ligne modèle : Poste 3 — 192.168.11.22 (toute adresse libre de 192.168.11.2 à 192.168.11.253 convient) — 255.255.255.0 — 192.168.11.1.'
            ],
            'Écris la ligne complète du poste 3 et justifie le choix de l’adresse IP libre.'
          ),
          a(
            'B1',
            'Réseaux directement connectés',
            'Partie B, question 1. Donne en JSON, dans l’ordre du tableau, les adresses des réseaux directement connectés à R1.',
            '["10.0.0.0","172.16.0.0","192.168.0.0"]',
            [
              'Repère dans la table la colonne qui mesure la distance.',
              'Un réseau directement connecté ne nécessite de traverser aucun autre routeur.'
            ],
            [
              'La métrique compte les routeurs supplémentaires à traverser.',
              'Les lignes de métrique 0 sont celles où R1 possède lui-même une interface dans le réseau (passerelle égale à l’interface).',
              'Ce sont 10.0.0.0, 172.16.0.0 et 192.168.0.0.'
            ]
          ),
          a(
            'B2',
            'Choisir l’interface',
            'Partie B, question 2. Donne en JSON l’interface utilisée pour les destinations 192.168.1.55 puis 172.18.10.10.',
            '["192.168.0.1","172.15.0.1"]',
            [
              'Applique le masque de chaque ligne à l’adresse destination et compare au réseau de la ligne.',
              'La passerelle n’est pas l’interface : lis la bonne colonne.'
            ],
            [
              '192.168.1.55 avec le masque 255.255.255.0 donne 192.168.1.0 : ligne d’interface 192.168.0.1.',
              '172.18.10.10 avec le masque 255.255.0.0 donne 172.18.0.0 : ligne d’interface 172.15.0.1.',
              'Les interfaces sont ["192.168.0.1","172.15.0.1"].'
            ]
          ),
          a(
            'B3',
            'Table de routage de Routeur1',
            'Partie B, question 3. La métrique est le nombre de routeurs traversés avant d’atteindre le réseau de destination (R2 : métrique 0, route R1 – R2). Complète la table dans ton brouillon. Vérification courte : donne en JSON les métriques des routeurs R3 à R7, par exemple {"R3":0,"R4":5,…}.',
            '{"R3":0,"R4":1,"R5":1,"R6":1,"R7":2}',
            [
              'Pour chaque destination, cherche le chemin qui passe par le moins de routeurs.',
              'Avec cette convention, un voisin direct a la métrique 0 : la métrique vaut le nombre de liaisons moins 1.'
            ],
            [
              'Voisins directs de R1 : R2 et R3, métrique 0. À deux liaisons : R4 (par R2), R5 et R6 (par R3), métrique 1.',
              'R7 n’est voisin ni de R1, ni de R2, ni de R3 : il faut trois liaisons, par R2 et R4 ou par R3 et R6, métrique 2.',
              'Table modèle : R3 0 R1–R3 ; R4 1 R1–R2–R4 ; R5 1 R1–R3–R5 ; R6 1 R1–R3–R6 ; R7 2 R1–R2–R4–R7 (ou R1–R3–R6–R7).'
            ],
            'Recopie et complète la table : routeur destination, métrique et route pour R3 à R7.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Les Aventuriers du Rail',
        context: `Carte des liaisons directes possibles en Occitanie (annexe 1, transcrite) : Toulouse–Montauban, Toulouse–Auch, Toulouse–St Sulpice, St Sulpice–Gaillac, Gaillac–Albi, Albi–Rodez, Toulouse–Castres, Castres–Mazamet, Toulouse–Muret, Muret–Pamiers, Pamiers–Foix, Foix–Ax les Thermes, Muret–St Gaudens, St Gaudens–Tarbes, Tarbes–Lourdes, St Gaudens–Luchon, Toulouse–Castelnaudary, Castelnaudary–Carcassonne, Carcassonne–Limoux, Limoux–Quillan, Carcassonne–Narbonne, Narbonne–Perpignan, Narbonne–Béziers, Béziers–Millau, Millau–Severac.
Annexe 2 (transcrite) : le joueur 1 possède Toulouse–Muret, Toulouse–Montauban, Gaillac–St Sulpice et Muret–Pamiers. Le joueur 2 possède la ligne de Toulouse à Castres et son prolongement jusqu’à Mazamet, la ligne de Toulouse à Carcassonne en passant par Castelnaudary, et la ligne de Tarbes à St Gaudens.
Codage : une liaison directe est un tableau de deux villes ; une ligne qui passe par une ville intermédiaire n’est pas une liaison.
liaisonsJoueur1 = [["Toulouse","Muret"], ["Toulouse","Montauban"], ["Gaillac","St Sulpice"], ["Muret","Pamiers"]]
DictJoueur1 = {"Toulouse":["Muret","Montauban"], "Montauban":["Toulouse"], "Gaillac":["St Sulpice"], "St Sulpice":["Gaillac"], "Muret":["Toulouse","Pamiers"], "Pamiers":["Muret"]}
Fonction construireDict(listeLiaisons) proposée (numéros de lignes du sujet) :
6  Dict = {}
7  for liaison in listeLiaisons:
8      villeA = liaison[0]
9      villeB = liaison[1]
10     if not villeA in Dict.keys():
11         Dict[villeA] = [villeB]
12     else:
13         destinationsA = Dict[villeA]
14         if not villeB in destinationsA:
15             destinationsA.append(villeB)
16 return Dict`,
        questions: [
          a(
            '1',
            'Une liste invalide',
            'Question 1. Explique dans ton brouillon pourquoi tableauliaisons = [["Toulouse","Auch"], ["Luchon","Muret"], ["Quillan","Limoux"]] n’est pas valide. Vérification courte : donne en JSON la liaison fautive, telle qu’elle est écrite.',
            '["Luchon","Muret"]',
            [
              'Vérifie chaque couple sur la liste des liaisons directes de la carte.',
              'L’ordre des deux villes dans un couple n’a pas d’importance.'
            ],
            [
              'Toulouse–Auch et Limoux–Quillan figurent bien parmi les liaisons directes.',
              'Pour aller de Luchon à Muret, il faut passer par St Gaudens : ce n’est pas une liaison directe.',
              'Réponse modèle : la liste contient ["Luchon","Muret"], qui n’est pas une liaison directe (elle passe par St Gaudens).'
            ],
            'Explique quelle liaison est fautive et pourquoi elle ne respecte pas le codage.',
            { accepted: ['["Muret","Luchon"]'] }
          ),
          a(
            '2a',
            'Les liaisons du joueur 2',
            'Question 2a. Écris dans ton brouillon le tableau liaisonsJoueur2. Vérification courte : donne-le en JSON en écrivant dans chaque liaison les deux villes par ordre alphabétique, et en rangeant les liaisons par ordre alphabétique.',
            '[["Carcassonne","Castelnaudary"],["Castelnaudary","Toulouse"],["Castres","Mazamet"],["Castres","Toulouse"],["St Gaudens","Tarbes"]]',
            [
              'Découpe chaque ligne du joueur 2 en liaisons directes, ville par ville.',
              'Une ligne qui passe par une ville intermédiaire donne deux liaisons.'
            ],
            [
              'Toulouse → Castres → Mazamet donne Toulouse–Castres et Castres–Mazamet.',
              'Toulouse → Castelnaudary → Carcassonne donne Toulouse–Castelnaudary et Castelnaudary–Carcassonne ; il reste Tarbes–St Gaudens.',
              'Réponse modèle : liaisonsJoueur2 = [["Toulouse","Castres"], ["Castres","Mazamet"], ["Toulouse","Castelnaudary"], ["Castelnaudary","Carcassonne"], ["Tarbes","St Gaudens"]] ; rangée pour la vérification, elle donne la réponse attendue.'
            ],
            'Écris liaisonsJoueur2 avec le même codage que liaisonsJoueur1.'
          ),
          a(
            '2b',
            'Le dictionnaire du joueur 2',
            'Question 2b. Complète dans ton brouillon DictJoueur2 = {"Toulouse":["Castres","Castelnaudary"], …}. Vérification courte : donne-le en JSON en rangeant chaque tableau de destinations par ordre alphabétique.',
            '{"Toulouse":["Castelnaudary","Castres"],"Castres":["Mazamet","Toulouse"],"Mazamet":["Castres"],"Castelnaudary":["Carcassonne","Toulouse"],"Carcassonne":["Castelnaudary"],"Tarbes":["St Gaudens"],"St Gaudens":["Tarbes"]}',
            [
              'Chaque liaison se parcourt dans les deux sens : elle apparaît dans deux entrées.',
              'Une ville atteinte par une seule liaison a tout de même sa clé.'
            ],
            [
              'Les villes touchées par le joueur 2 sont Toulouse, Castres, Mazamet, Castelnaudary, Carcassonne, Tarbes et St Gaudens : sept clés.',
              'Toulouse mène à Castres et Castelnaudary ; Castres à Toulouse et Mazamet ; Castelnaudary à Toulouse et Carcassonne ; les autres villes à une seule destination.',
              'Réponse modèle : {"Toulouse":["Castres","Castelnaudary"], "Castres":["Toulouse","Mazamet"], "Mazamet":["Castres"], "Castelnaudary":["Toulouse","Carcassonne"], "Carcassonne":["Castelnaudary"], "Tarbes":["St Gaudens"], "St Gaudens":["Tarbes"]}.'
            ],
            'Recopie et complète DictJoueur2 avec une clé par ville.'
          ),
          c(
            '3a',
            'Refuser une liste vide',
            'Question 3a. Ajoute à construireDict un assert qui vérifie que listeLiaisons n’est pas vide. verifier appelle construireDict et renvoie True si aucune erreur ne se produit.',
            'verifier',
            `${construireDict}

def verifier(liaisons):
    construireDict(liaisons)
    return True
`,
            `${construireDict.replace(
              '    Dict = {}\n',
              "    assert len(listeLiaisons) > 0, 'liste de liaisons vide'\n    Dict = {}\n"
            )}

def verifier(liaisons):
    construireDict(liaisons)
    return True
`,
            [
              [[[['A', 'B']]], true],
              [[liaisonsJoueur1], true],
              [[[['Foix', 'Pamiers']]], true]
            ],
            [
              'L’assertion doit être vérifiée avant le parcours.',
              'Une liste vide est fausse dans un test, mais la condition doit rester lisible.'
            ],
            [
              'La condition attendue est « la liste contient au moins une liaison ».',
              'On la place au début du corps, juste après la documentation (avant la ligne 6).',
              "assert len(listeLiaisons) > 0, 'liste de liaisons vide' déclenche AssertionError pour []."
            ],
            [[[[]], 'AssertionError']]
          ),
          a(
            '3b',
            'Une fonction incomplète',
            'Question 3b. Donne en JSON le résultat de construireDict(liaisonsJoueur1), puis explique dans ton brouillon en quoi la fonction ne répond que partiellement à la demande.',
            '{"Toulouse":["Muret","Montauban"],"Gaillac":["St Sulpice"],"Muret":["Pamiers"]}',
            [
              'Suis la boucle liaison par liaison : quelle ville devient une clé ?',
              'Seule la première ville d’un couple est utilisée comme clé.'
            ],
            [
              'Toulouse–Muret crée la clé Toulouse ; Toulouse–Montauban ajoute Montauban à Toulouse.',
              'Gaillac–St Sulpice crée Gaillac ; Muret–Pamiers crée Muret avec Pamiers.',
              'Réponse modèle : {"Toulouse":["Muret","Montauban"], "Gaillac":["St Sulpice"], "Muret":["Pamiers"]}. Chaque liaison n’est enregistrée que dans un sens : Montauban, St Sulpice et Pamiers manquent comme clés, et Muret ne mène pas à Toulouse.'
            ],
            'Explique ce qui manque par rapport à DictJoueur1 et pourquoi.'
          ),
          c(
            '3c',
            'Compléter construireDict',
            'Question 3c. Complète construireDict pour qu’elle construise le dictionnaire complet (liaisons dans les deux sens, sans doublon). Indique dans ton brouillon après quelle ligne tu insères le code. verifier renvoie le dictionnaire avec chaque tableau trié.',
            'verifier',
            `${construireDict}

def verifier(liaisons):
    d = construireDict(liaisons)
    return {ville: sorted(destinations) for ville, destinations in d.items()}
`,
            `${construireDict.replace(
              '    return Dict\n',
              `        if not villeB in Dict.keys():
            Dict[villeB] = [villeA]
        else:
            destinationsB = Dict[villeB]
            if not villeA in destinationsB:
                destinationsB.append(villeA)
    return Dict
`
            )}

def verifier(liaisons):
    d = construireDict(liaisons)
    return {ville: sorted(destinations) for ville, destinations in d.items()}
`,
            [
              [
                [liaisonsJoueur1],
                {
                  Toulouse: ['Montauban', 'Muret'],
                  Montauban: ['Toulouse'],
                  Gaillac: ['St Sulpice'],
                  'St Sulpice': ['Gaillac'],
                  Muret: ['Pamiers', 'Toulouse'],
                  Pamiers: ['Muret']
                }
              ],
              [
                [
                  [
                    ['A', 'B'],
                    ['B', 'A']
                  ]
                ],
                { A: ['B'], B: ['A'] }
              ],
              [
                [
                  [
                    ['A', 'B'],
                    ['A', 'C']
                  ]
                ],
                { A: ['B', 'C'], B: ['A'], C: ['A'] }
              ]
            ],
            [
              'Le traitement existant enregistre villeA → villeB ; il manque son symétrique.',
              'Le nouveau bloc doit rester dans la boucle, au même niveau que le if de la ligne 10.'
            ],
            [
              'Chaque liaison doit aussi ajouter villeA aux destinations de villeB.',
              'On reproduit les lignes 10 à 15 en échangeant les rôles de villeA et villeB, avec le même test de doublon.',
              'Après la ligne 15, dans la boucle : if not villeB in Dict.keys(): Dict[villeB] = [villeA] ; else : destinationsB = Dict[villeB] puis, si villeA n’y est pas, destinationsB.append(villeA).'
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Base de données Mendeleïev',
        context: `Relation ATOMES (Z | nom | Sym | L | C | masse_atom) — Z : numéro atomique, Sym : symbole, L : ligne, C : colonne :
${atomes.map((row) => row.join(' | ')).join('\n')}
Relation VALENCE (Col | Couche) : colonnes 1 et 2 → s ; colonnes 3 à 12 → d ; colonnes 13 à 18 → p.
Dans l’atelier : ATOMES(Z INTEGER PRIMARY KEY, nom TEXT, Sym TEXT, L INTEGER, C INTEGER, masse_atom REAL) et VALENCE(Col INTEGER PRIMARY KEY, Couche TEXT).`,
        questions: [
          a(
            '1',
            'Le langage des bases',
            'Question 1. Quel langage informatique est utilisé pour accéder aux données d’une base de données ? Donne son sigle.',
            'SQL',
            [
              'Les questions suivantes utilisent SELECT, FROM et WHERE.',
              'Il s’agit d’un langage de requêtes, pas d’un langage de programmation généraliste.'
            ],
            [
              'Une base relationnelle s’interroge par des requêtes déclaratives.',
              'Ce langage normalisé décrit les données voulues plutôt que l’algorithme pour les trouver.',
              'C’est SQL (Structured Query Language).'
            ]
          ),
          a(
            '2a',
            'Attributs et domaines',
            'Question 2a. Liste dans ton brouillon les attributs des tables ATOMES et VALENCE avec leur domaine. Vérification courte : quel attribut a pour domaine les nombres décimaux (flottants) ?',
            'masse_atom',
            [
              'Regarde les valeurs de chaque colonne : entiers, textes ou nombres à virgule ?',
              'Le numéro atomique Z est un entier.'
            ],
            [
              'ATOMES : Z (entier), nom (texte), Sym (texte), L (entier), C (entier), masse_atom (réel).',
              'VALENCE : Col (entier), Couche (texte).',
              'Seul masse_atom contient des nombres décimaux.'
            ],
            'Écris la liste des huit attributs avec leur domaine.'
          ),
          a(
            '2b',
            'Clés de ATOMES',
            'Question 2b. Justifie dans ton brouillon quels attributs de ATOMES peuvent être clé primaire ou clé étrangère. Vérification courte : donne en JSON la clé primaire numérique puis la clé étrangère, par exemple ["X","Y"].',
            '["Z","C"]',
            [
              'Une clé primaire ne prend jamais deux fois la même valeur dans la table.',
              'Une clé étrangère prend ses valeurs dans un attribut d’une autre table.'
            ],
            [
              'Z est différent pour chaque atome : il identifie chaque ligne (nom et Sym le pourraient aussi, mais ce sont des textes). L et C se répètent.',
              'Les valeurs de C sont des numéros de colonne présents dans VALENCE.Col.',
              'Réponse modèle : Z est la clé primaire ; C est une clé étrangère qui référence Col de VALENCE.'
            ],
            'Justifie pour Z, Sym, L et C : unicité des valeurs, ou provenance depuis une autre table.'
          ),
          a(
            '2c',
            'Schéma relationnel',
            'Question 2c. Écris dans ton brouillon le schéma relationnel des deux tables (clés primaires soulignées ou signalées, clé étrangère précisée). Vérification courte : vers quel attribut pointe la clé étrangère ? Réponds sous la forme TABLE.attribut.',
            'VALENCE.Col',
            [
              'Un schéma relationnel s’écrit Nom(attribut1, attribut2, …).',
              'La clé primaire de VALENCE est la colonne qui identifie chaque couche.'
            ],
            [
              'ATOMES(Z, nom, Sym, L, C, masse_atom), clé primaire Z.',
              'VALENCE(Col, Couche), clé primaire Col ; C de ATOMES est une clé étrangère.',
              'Schéma modèle : ATOMES(#Z, nom, Sym, L, C→VALENCE.Col, masse_atom) et VALENCE(#Col, Couche).'
            ],
            'Écris les deux relations avec les clés primaires et la référence de la clé étrangère.',
            { accepted: ['VALENCE(Col)'] }
          ),
          a(
            '3a',
            'Lire une requête triée',
            "Question 3a. Donne en JSON la liste des noms renvoyés par SELECT nom FROM ATOMES WHERE L='3' ORDER BY Sym, dans l’ordre d’affichage.",
            '["aluminium","argon","chlore","magnesium","sodium","phosphore","soufre","silicium"]',
            [
              'Sélectionne d’abord les atomes de la ligne 3, puis trie-les selon leur symbole et non selon leur nom.',
              'Le tri de chaînes compare caractère par caractère : « S » passe avant « Si ».'
            ],
            [
              'La ligne 3 contient Na, Mg, Al, Si, P, S, Cl, Ar.',
              'Par ordre alphabétique des symboles : Al, Ar, Cl, Mg, Na, P, S, Si.',
              'Les noms affichés sont donc aluminium, argon, chlore, magnesium, sodium, phosphore, soufre, silicium.'
            ]
          ),
          a(
            '3b',
            'Colonnes distinctes',
            'Question 3b. Donne en JSON, rangées par ordre croissant, les valeurs renvoyées par SELECT DISTINCT C FROM ATOMES.',
            '[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]',
            [
              'DISTINCT supprime les doublons du résultat.',
              'La ligne 3 n’a pas de colonnes 3 à 12, mais les autres lignes en ont.'
            ],
            [
              'La ligne 4 occupe toutes les colonnes de 1 à 18, la ligne 5 aussi.',
              'Chaque numéro de colonne apparaît plusieurs fois, mais DISTINCT ne le garde qu’une fois.',
              'Le résultat contient les 18 valeurs de 1 à 18.'
            ]
          ),
          s(
            '4a',
            'Noms et masses',
            'Question 4a. Écris la requête qui affiche le nom et la masse atomique de tous les atomes.',
            mendeleiev,
            'SELECT nom, masse_atom FROM ATOMES;',
            atomes.map(([, nom, , , , masse]) => [nom, masse]),
            [
              'Aucune condition n’est demandée : toutes les lignes sont concernées.',
              'Seules deux colonnes sont à afficher, dans l’ordre demandé.'
            ],
            [
              'SELECT liste les colonnes voulues : nom puis masse_atom.',
              'FROM ATOMES indique la table ; l’absence de WHERE conserve les 44 lignes.',
              'SELECT nom, masse_atom FROM ATOMES;'
            ]
          ),
          s(
            '4b',
            'Couche de valence s',
            'Question 4b. Écris la requête qui affiche le symbole des atomes dont la couche de valence est s.',
            mendeleiev,
            "SELECT Sym FROM ATOMES JOIN VALENCE ON ATOMES.C = VALENCE.Col WHERE Couche = 's';",
            [['Na'], ['Mg'], ['K'], ['Ca'], ['Rb'], ['Sr']],
            [
              'La couche n’est pas dans ATOMES : relie les deux tables.',
              'La colonne de l’atome correspond à l’attribut Col de VALENCE.'
            ],
            [
              'On joint ATOMES et VALENCE sur l’égalité ATOMES.C = VALENCE.Col.',
              "On garde les lignes où Couche = 's' et on affiche Sym.",
              "SELECT Sym FROM ATOMES JOIN VALENCE ON ATOMES.C = VALENCE.Col WHERE Couche = 's'; renvoie Na, Mg, K, Ca, Rb, Sr."
            ]
          ),
          s(
            '5',
            'Corriger la masse de l’argon',
            'Question 5. La masse atomique de l’argon (Ar) vaut 39,948 et non 29,948. Écris la requête qui corrige cette erreur de saisie.',
            mendeleiev,
            "UPDATE ATOMES SET masse_atom = 39.948 WHERE Sym = 'Ar';",
            [
              [17, 35.453],
              [18, 39.948],
              [19, 39.0983]
            ],
            [
              'Une correction de valeur existante n’est ni une insertion ni une suppression.',
              'Sans condition, toutes les lignes seraient modifiées.'
            ],
            [
              'UPDATE table SET attribut = valeur modifie des lignes existantes.',
              "WHERE Sym = 'Ar' (ou Z = 18) limite la modification à l’argon ; en SQL le séparateur décimal est le point.",
              "UPDATE ATOMES SET masse_atom = 39.948 WHERE Sym = 'Ar';"
            ],
            {
              verifyQuery: 'SELECT Z, masse_atom FROM ATOMES WHERE Z BETWEEN 17 AND 19 ORDER BY Z;',
              ordered: true
            }
          )
        ]
      },
      {
        id: 'e4',
        title: 'Exercice 4 — La classe Yaourt et une pile',
        context: `Un yaourt a un genre (nature ou aromatisé), un arôme (fraise, abricot, vanille ou aucun) et une durée de durabilité minimale (DDM), entier de 1 à 365 (15 signifie le 15 janvier).
Annexe 1, code existant :
${yaourt}
Pile : def creer_pile(): pile = [] ; return pile.
Question 3d :
mon_Yaourt1 = Yaourt('aucun', 18)
mon_Yaourt2 = Yaourt('fraise', 24)
ma_pile = creer_pile()
empiler(ma_pile, mon_Yaourt1)
empiler(ma_pile, mon_Yaourt2)
print(depiler(ma_pile).GetDuree())
print(estVide(ma_pile))`,
        questions: [
          c(
            '1a',
            'Assertions du constructeur',
            "Question 1a. Ajoute au début de __init__ les assertions qui vérifient que l’arôme vaut 'fraise', 'abricot', 'vanille' ou 'aucun', et que la durée est strictement positive, avec un message explicite pour chacune. verifier crée un yaourt et renvoie True s’il est accepté.",
            'verifier',
            `${yaourtDebut}        # Assertions à ajouter ici
${yaourtInit}${yaourtSuite}

def verifier(arome, duree):
    Yaourt(arome, duree)
    return True
`,
            `${yaourtDebut}        assert arome in ['fraise', 'abricot', 'vanille', 'aucun'], 'arôme inconnu'
        assert duree > 0, 'la durée doit être positive'
${yaourtInit}${yaourtSuite}

def verifier(arome, duree):
    Yaourt(arome, duree)
    return True
`,
            [
              [['fraise', 24], true],
              [['aucun', 365], true],
              [['abricot', 1], true]
            ],
            [
              'Une assertion par condition rend le message d’erreur précis.',
              "Tester arome != 'chocolat' ne suffit pas : il faut énumérer les valeurs acceptées."
            ],
            [
              'Les arômes acceptés forment une liste : on vérifie l’appartenance avec in.',
              'La durée doit être strictement positive : duree > 0.',
              "assert arome in ['fraise', 'abricot', 'vanille', 'aucun'], 'arôme inconnu' puis assert duree > 0, 'la durée doit être positive' ; chaque message s’affiche avec l’AssertionError."
            ],
            [
              [['chocolat', 10], 'AssertionError'],
              [['vanille', 0], 'AssertionError'],
              [['aucun', -3], 'AssertionError']
            ]
          ),
          a(
            '1b',
            'Genre d’un yaourt à la fraise',
            "Question 1b. Après Mon_Yaourt = Yaourt('fraise', 24), quelle valeur contient l’attribut genre ? Écris-la exactement comme dans le code.",
            'aromatise',
            [
              'Le genre n’est pas passé en paramètre : il est calculé dans __init__.',
              'Respecte l’orthographe de la chaîne du code, sans accent.'
            ],
            [
              "__init__ teste si arome vaut 'aucun'.",
              "Ici arome vaut 'fraise' : on passe dans la branche else.",
              "L’attribut __genre reçoit la chaîne 'aromatise'."
            ]
          ),
          c(
            '1c',
            'Accesseur de l’arôme',
            'Question 1c. Écris la méthode GetArome(self) qui renvoie l’arôme du yaourt. verifier crée un yaourt et renvoie le résultat de GetArome().',
            'verifier',
            yaourt.replace(
              '\n    def GetDuree',
              '\n    def GetArome(self):\n        pass\n\n    def GetDuree'
            ) +
              `

def verifier(arome, duree):
    return Yaourt(arome, duree).GetArome()
`,
            yaourt.replace(
              '\n    def GetDuree',
              '\n    def GetArome(self):\n        return self.__arome\n\n    def GetDuree'
            ) +
              `

def verifier(arome, duree):
    return Yaourt(arome, duree).GetArome()
`,
            [
              [['fraise', 24], 'fraise'],
              [['aucun', 18], 'aucun'],
              [['vanille', 30], 'vanille']
            ],
            [
              'Inspire-toi de GetDuree, déjà écrite.',
              'L’attribut s’appelle self.__arome, avec deux soulignés.'
            ],
            [
              'Un accesseur renvoie la valeur d’un attribut sans la modifier.',
              'L’arôme est stocké dans self.__arome par le constructeur.',
              'def GetArome(self): return self.__arome'
            ]
          ),
          c(
            '2',
            'Mutateur de l’arôme',
            'Question 2. Écris le mutateur SetArome(self, arome) qui modifie l’arôme en gardant la cohérence avec le genre. verifier crée un yaourt, change son arôme et renvoie [nouvel arôme stocké, genre identique à celui d’un yaourt neuf de cet arôme].',
            'verifier',
            yaourt.replace(
              '\n    def __SetGenre',
              '\n    def SetArome(self, arome):\n        pass\n\n    def __SetGenre'
            ) +
              `

def verifier(arome_initial, nouvel_arome):
    y = Yaourt(arome_initial, 10)
    y.SetArome(nouvel_arome)
    return [y._Yaourt__arome, y.GetGenre() == Yaourt(nouvel_arome, 10).GetGenre()]
`,
            yaourt.replace(
              '\n    def __SetGenre',
              '\n    def SetArome(self, arome):\n        self.__arome = arome\n        self.__SetGenre(arome)\n\n    def __SetGenre'
            ) +
              `

def verifier(arome_initial, nouvel_arome):
    y = Yaourt(arome_initial, 10)
    y.SetArome(nouvel_arome)
    return [y._Yaourt__arome, y.GetGenre() == Yaourt(nouvel_arome, 10).GetGenre()]
`,
            [
              [
                ['aucun', 'fraise'],
                ['fraise', true]
              ],
              [
                ['vanille', 'aucun'],
                ['aucun', true]
              ],
              [
                ['abricot', 'vanille'],
                ['vanille', true]
              ]
            ],
            [
              'Changer l’arôme peut changer le genre : une méthode privée s’en charge déjà.',
              'Une méthode privée s’appelle depuis la classe avec self.'
            ],
            [
              'Le mutateur commence par affecter le nouvel arôme à self.__arome.',
              'Passer de « aucun » à un arôme (ou l’inverse) change le genre : on appelle self.__SetGenre(arome).',
              'def SetArome(self, arome): self.__arome = arome puis self.__SetGenre(arome). On peut aussi y reprendre l’assertion sur l’arôme.'
            ]
          ),
          p(
            '3a',
            'Empiler',
            'Question 3a. Écris empiler(p, yaourt) qui ajoute yaourt à la fin de la pile p (une liste) et renvoie p.',
            'empiler',
            'p, yaourt',
            `    p.append(yaourt)
    return p`,
            [
              [[[], 'y1'], ['y1']],
              [
                [['y1'], 'y2'],
                ['y1', 'y2']
              ],
              [
                [[1, 2], 3],
                [1, 2, 3]
              ]
            ],
            [
              'Le sommet de la pile est la fin de la liste.',
              'La fonction doit aussi renvoyer la pile.'
            ],
            [
              'Avec une liste Python, la fin de la liste joue le rôle de sommet.',
              'append ajoute un élément à la fin et modifie la liste sur place.',
              'p.append(yaourt) puis return p.'
            ]
          ),
          p(
            '3b',
            'Dépiler',
            'Question 3b. Écris depiler(p) qui retire et renvoie l’élément au sommet de la pile p.',
            'depiler',
            'p',
            '    return p.pop()',
            [
              [[['y1', 'y2']], 'y2'],
              [[[5]], 5],
              [[[1, 2, 3]], 3]
            ],
            ['Le sommet est le dernier élément ajouté.', 'Lire p[-1] ne retire pas l’élément.'],
            [
              'Une pile suit le principe « dernier entré, premier sorti ».',
              'pop() sans argument retire le dernier élément de la liste et le renvoie.',
              'return p.pop()'
            ]
          ),
          p(
            '3c',
            'Pile vide ?',
            'Question 3c. Écris estVide(p) qui renvoie True si la pile est vide et False sinon.',
            'estVide',
            'p',
            '    return len(p) == 0',
            [
              [[[]], true],
              [[['y']], false],
              [[[1, 2]], false]
            ],
            [
              'Une pile vide ne contient aucun élément.',
              'Renvoie directement le résultat de la comparaison.'
            ],
            [
              'La longueur d’une pile vide vaut 0.',
              'La comparaison len(p) == 0 vaut déjà True ou False.',
              'return len(p) == 0'
            ]
          ),
          a(
            '3d',
            'Exécuter le programme',
            'Question 3d. Qu’affichent les deux print du programme du contexte ? Écris les deux affichages séparés par une espace, comme Python les écrit.',
            '24 False',
            [
              'Le dernier yaourt empilé est le premier dépilé.',
              'Après un seul dépilement, que reste-t-il dans la pile ?'
            ],
            [
              'mon_Yaourt1 (DDM 18) est empilé, puis mon_Yaourt2 (DDM 24) au sommet.',
              'depiler renvoie mon_Yaourt2 : GetDuree() donne 24. La pile contient encore mon_Yaourt1.',
              'Le programme affiche 24 puis False.'
            ]
          )
        ]
      },
      {
        id: 'e5',
        title: 'Exercice 5 — Deviner le genre d’un prénom',
        context: `Un fichier CSV associe plus de 60 000 prénoms à un genre. En utilisant la dernière lettre, la fonction suivante réussit dans 72,9 % des cas (lignes numérotées du sujet) :
1  def genre(prenom):
2-5    liste_M = ['f','d','c','b','o','n','m','l','k','j','é','h','w','v','u','t','s','r','q','p','i','þ','z','x','ç','ö','ã','â','ï','g']
6      liste_F = ['e','a','ä','ü','y','ë']
8      if prenom[len(prenom)-1].lower() in liste_M :
9          return "M"
10     elif prenom[len(prenom)-1].lower() in liste_F :
11         return "F"
12     else :
13         return "I"
C.lower() convertit le caractère C en minuscule. Avec les deux dernières lettres, le taux monte à 74,4 % : l’étude fournit liste_M2 (terminaisons de deux lettres masculines) et liste_F2 (féminines).`,
        questions: [
          a(
            '1a',
            'Qu’est-ce qu’un fichier CSV ?',
            'Question 1a. Explique dans ton brouillon ce qu’est un fichier CSV. Vérification courte : que signifie le sigle CSV en anglais ?',
            'Comma-Separated Values',
            [
              'Le nom décrit la façon dont les valeurs d’une ligne sont séparées.',
              'Le séparateur le plus courant est un signe de ponctuation.'
            ],
            [
              'Un fichier CSV est un fichier texte qui représente une table : une ligne par enregistrement.',
              'Sur chaque ligne, les valeurs des champs sont séparées par un séparateur, souvent la virgule (parfois le point-virgule) ; la première ligne contient souvent les noms des champs.',
              'Réponse modèle : un fichier texte de données tabulaires, valeurs séparées par des virgules ; CSV signifie Comma-Separated Values.'
            ],
            'Décris le format : nature du fichier, rôle des lignes, rôle du séparateur, éventuelle ligne d’en-tête.',
            { accepted: ['Comma Separated Values'] }
          ),
          a(
            '1b',
            'Types de genre',
            'Question 1b. Donne en JSON le type Python de l’argument prenom puis celui de la valeur renvoyée, par exemple ["int","bool"].',
            '["str","str"]',
            [
              'Regarde les opérations appliquées à prenom : indice, lower().',
              'Regarde les valeurs écrites après chaque return.'
            ],
            [
              'prenom est indexé et sa lettre reçoit .lower() : c’est une chaîne de caractères.',
              'Les trois return renvoient "M", "F" ou "I" : des chaînes aussi.',
              'Les deux types sont str : ["str","str"].'
            ]
          ),
          a(
            '2a',
            'Importer le module csv',
            'Question 2a. Donne l’instruction qui importe le module natif csv.',
            'import csv',
            [
              'Un module natif est disponible sans installation.',
              'Un seul mot-clé suffit, suivi du nom du module.'
            ],
            [
              'Les modules de la bibliothèque standard se chargent avec import.',
              'On peut ensuite écrire csv.reader ou csv.DictReader.',
              'L’instruction est import csv.'
            ]
          ),
          c(
            '2b',
            'Vérifier le type de l’argument',
            'Question 2b. Ajoute au début de genre une assertion sur le type de prenom, qui arrête le programme avec un message si ce n’est pas une chaîne.',
            'genre',
            genre.replace(
              'def genre(prenom):\n',
              'def genre(prenom):\n    # Assertion à ajouter ici\n'
            ),
            genre.replace(
              'def genre(prenom):\n',
              "def genre(prenom):\n    assert type(prenom) == str, 'le prénom doit être une chaîne'\n"
            ),
            [
              [['Paul'], 'M'],
              [['Emma'], 'F'],
              [['Zoë'], 'F']
            ],
            [
              'type(x) donne le type d’une valeur ; isinstance(x, str) est une autre possibilité.',
              'Sans assertion, une liste de lettres passe : son dernier élément est une lettre.'
            ],
            [
              'L’assertion doit précéder tout accès à prenom.',
              'Elle compare le type de prenom à str et fournit un message explicite.',
              "assert type(prenom) == str, 'le prénom doit être une chaîne' : genre(42) ou genre(['P','a','u','l']) déclenchent AssertionError."
            ],
            [
              [[42], 'AssertionError'],
              [[['P', 'a', 'u', 'l']], 'AssertionError']
            ]
          ),
          c(
            '2c',
            'Une fonction robuste',
            'Question 2c. Remplace l’assertion par une gestion de l’argument : genre doit toujours se terminer et renvoyer "I" dès que prenom n’est pas une chaîne non vide.',
            'genre',
            genre,
            genre.replace(
              'def genre(prenom):\n',
              'def genre(prenom):\n    if type(prenom) != str or len(prenom) == 0:\n        return "I"\n'
            ),
            [
              [[42], 'I'],
              [[''], 'I'],
              [[null], 'I'],
              [['Lucie'], 'F'],
              [['Hugo'], 'M']
            ],
            [
              'Traite les cas problématiques avant la ligne 8, qui lit la dernière lettre.',
              'Une chaîne vide est bien une chaîne, mais elle n’a pas de dernière lettre.'
            ],
            [
              'Un argument qui n’est pas une chaîne provoquerait une erreur sur prenom[len(prenom)-1] ou sur lower().',
              'Une chaîne vide provoquerait une IndexError ; on renvoie "I" dans ces deux situations.',
              'Au début du corps : if type(prenom) != str or len(prenom) == 0: return "I". La fonction se termine alors quel que soit l’argument.'
            ]
          ),
          c(
            '3',
            'Deux dernières lettres',
            'Question 3. Modifie la structure conditionnelle (lignes 8 à 13) pour tester d’abord la terminaison de deux lettres dans liste_M2 puis liste_F2, et sinon la dernière lettre comme avant. Adaptation : liste_M2 et liste_F2 sont des paramètres.',
            'genre',
            `def genre(prenom, liste_M2, liste_F2):\n${listes}\n${conditionnelle}`,
            `def genre(prenom, liste_M2, liste_F2):\n${listes}
    fin2 = prenom[len(prenom)-2:].lower()
    if fin2 in liste_M2:
        return "M"
    elif fin2 in liste_F2:
        return "F"
    elif prenom[len(prenom)-1].lower() in liste_M:
        return "M"
    elif prenom[len(prenom)-1].lower() in liste_F:
        return "F"
    else:
        return "I"
`,
            [
              [['Noa', ['oa'], ['ie']], 'M'],
              [['Lou', [], ['ou']], 'F'],
              [['Jean', ['oa'], ['ie']], 'M'],
              [['Emma', [], []], 'F'],
              [['MARIE', ['oa'], ['ie']], 'F']
            ],
            [
              'Les deux dernières lettres s’obtiennent avec une tranche à partir de len(prenom)-2.',
              'L’ordre des tests compte : la règle à deux lettres, plus précise, passe en premier.'
            ],
            [
              'On calcule fin2 = prenom[len(prenom)-2:].lower(), les deux dernières lettres en minuscules.',
              'On teste fin2 dans liste_M2 puis liste_F2 ; si aucune ne convient, on garde les tests d’une lettre des lignes 8 à 13.',
              'Structure modèle : if fin2 in liste_M2: return "M" ; elif fin2 in liste_F2: return "F" ; elif dernière lettre in liste_M: return "M" ; elif dernière lettre in liste_F: return "F" ; else: return "I".'
            ]
          )
        ]
      }
    ]
  }
};

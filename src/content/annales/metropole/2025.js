// Sujets Métropole 2025 complets (jour 1 et jour 2) : voir le contrat dans
// docs/superpowers/plans/2026-11-03-annales-integrales.md.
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
    { question, guidance: hints[0], pitfall: hints[1], ...extras }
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
const refs = (section, count) => Array.from({ length: count }, (_, i) => `${section}:${i + 1}`);

const guitars = `CREATE TABLE inventaire(id INTEGER PRIMARY KEY, marque TEXT, modele TEXT, annee INTEGER, num_ser TEXT, prix INTEGER);
INSERT INTO inventaire VALUES
(1,'Gibson','Les Paul Goldtop',1956,'@70562',100000),
(2,'Gibson','Les Paul Goldtop',1988,'81738349',20000),
(3,'Gibson','Les Paul Standard',1959,'@90663',250000),
(4,'Gibson','Les Paul Standard',1987,'81757532',25000),
(5,'Fender','Telecaster',1952,'000230',150000),
(6,'Fender','Telecaster',1965,'81345673',10000),
(7,'Fender','Stratocaster',1956,'001359',200000),
(8,'Fender','Stratocaster',1965,'81757532',15000);
CREATE TABLE marque(id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE modele(id INTEGER PRIMARY KEY, nom TEXT, id_marque INTEGER REFERENCES marque(id));
CREATE TABLE guitare(id INTEGER PRIMARY KEY, id_modele INTEGER REFERENCES modele(id), annee INTEGER, num_ser TEXT, prix INTEGER);
INSERT INTO marque VALUES(1,'Gibson'),(2,'Fender');
INSERT INTO modele VALUES(1,'Les Paul Goldtop',1),(2,'Les Paul Standard',1),(3,'Telecaster',2),(4,'Stratocaster',2);
INSERT INTO guitare SELECT id, CASE WHEN id<=2 THEN 1 WHEN id<=4 THEN 2 WHEN id<=6 THEN 3 ELSE 4 END, annee, num_ser, prix FROM inventaire;`;

const ludo = `CREATE TABLE jeu(nomJeu TEXT PRIMARY KEY, editeur TEXT, anneeSortie INTEGER, ageMinimum INTEGER, categorie TEXT);
CREATE TABLE adherent(idAdherent INTEGER PRIMARY KEY, nom TEXT, prenom TEXT, dateNaissance TEXT, adresse TEXT);
CREATE TABLE emprunt(idEmprunt INTEGER PRIMARY KEY, nomJeu TEXT REFERENCES jeu(nomJeu), idAdherent INTEGER REFERENCES adherent(idAdherent), dateEmprunt TEXT, dateRendu TEXT);
CREATE TABLE avis(idAvis INTEGER PRIMARY KEY, nomJeu TEXT REFERENCES jeu(nomJeu), idAdherent INTEGER REFERENCES adherent(idAdherent), commentaire TEXT);
INSERT INTO jeu VALUES
('Catan','Kosmos',1995,10,'Stratégie'),
('Dixit','Libellud',2008,8,'Ambiance'),
('Codenames','Iello',2015,10,'Ambiance'),
('Azul','Plan B Games',2017,8,'Réflexion'),
('Kingdomino','Blue Orange',2016,8,'Famille'),
('Terraforming Mars','Intrafin',2016,12,'Stratégie'),
('Dobble','Asmodee',2009,6,'Rapidité'),
('Hanabi','Cocktail Games',2010,8,'Coopératif');
INSERT INTO adherent VALUES
(1,'VOYANT','Claire','1980-04-12','Lyon'),
(2,'MARTIN','Lucas','2008-09-01','Lyon'),
(3,'DURAND','Inès','1995-02-17','Villeurbanne'),
(4,'MARTIN','Emma','2010-06-30','Lyon');
INSERT INTO emprunt VALUES
(1501,'Catan',2,'2025-03-01','2025-03-15'),
(1512,'Dixit',3,'2025-04-02','2025-04-20'),
(1520,'Catan',3,'2025-04-25','2025-05-10'),
(1531,'Azul',4,'2025-05-12',NULL),
(1538,'Catan',1,'2025-05-20',NULL),
(1540,'Dobble',2,'2025-05-28',NULL),
(1545,'Dixit',4,'2025-06-01','2025-06-02');
INSERT INTO avis VALUES(1,'Dixit',3,'Très poétique'),(2,'Catan',2,'Long mais passionnant');`;

const vide = { adresse_ip: '', interface: '', passerelle: '', cout: 0 };
const ipA = '11000000.10101000.00001010.00000000';
const ipB = '11000000.10101000.00011110.00000000';
const ipC = '10101100.00010000.00000000.00000000';
const ipD = '10101100.00010000.00000100.00000000';
const ipE = '11000000.10101000.00101000.00000000';
const ipF = '11000000.10101000.00001111.00000000';
const vf = { adresse_ip: '' };
const routes = {
  adresse_ip: ipA,
  gauche: { adresse_ip: ipC, gauche: vf, droite: vf },
  droite: { adresse_ip: ipB, gauche: vf, droite: vf }
};

const precedeCode = `def precede(ip_1, ip_2):
    for i in range(35):
        if ip_1[i] < ip_2[i]:
            return True
        elif ip_1[i] > ip_2[i]:
            return False
    return False
`;
const ajouterCode = `def ajouter_file_prio(f, t, p):
    f_aux = []
    while len(f) > 0 and f[0][1] >= p:
        f_aux.append(f.pop(0))
    f_aux.append([t, p])
    while not len(f) == 0:
        f_aux.append(f.pop(0))
    while not len(f_aux) == 0:
        f.append(f_aux.pop(0))
    return f
`;
const shannonBase = `def creer_dico_occ(texte):
    dico = {}
    for symbole in texte:
        if symbole in dico:
            dico[symbole] = dico[symbole] + 1
        else:
            dico[symbole] = 1
    return dico

def creer_tab_trie(dico):
    tab = [(symbole, nb) for symbole, nb in dico.items()]
    tab.reverse()
    return sorted(tab, key=lambda couple: couple[1])

def somme_occ(tab):
    s = 0
    for elt in tab:
        s = s + elt[1]
    return s

def separe(tab):
    moitie = somme_occ(tab) // 2
    somme = 0
    i = 0
    while moitie > somme:
        somme = somme + tab[i][1]
        i = i + 1
    tab1 = [tab[k] for k in range(0, i)]
    tab2 = [tab[k] for k in range(i, len(tab))]
    return tab1, tab2

def shannon(symbole, tab):
    if len(tab) == 1:
        return ""
    else:
        t1, t2 = separe(tab)
        if symbole in [elt[0] for elt in t1]:
            return "1" + shannon(symbole, t1)
        else:
            return "0" + shannon(symbole, t2)
`;
const masqueBase = `alphabet = [chr(65 + k) for k in range(26)]

def indice(L, element):
    for i in range(len(L)):
        if L[i] == element:
            return i

def lettres_vers_indices(chaine):
    return [indice(alphabet, lettre) for lettre in chaine]

def indices_vers_lettres(L):
    return ''.join(alphabet[i] for i in L)
`;

export default {
  'annale-2025-ecrit-guitares': {
    title: 'Métropole 2025 jour 1 — les trois exercices',
    introduction:
      'Sujet intégral 25-NSIJ1ME1 (17 juin 2025) : collection de guitares en SQL, planification de tâches avec une file de priorité, puis réseau d’une chaîne de cafés avec routage et arbre binaire de recherche.',
    prerequisites: [
      'Requêtes SQL : sélection, jointure, mise à jour, suppression, insertion et agrégation.',
      'Programmation objet, files et coût d’un algorithme.',
      'Adressage IPv4, tables de routage RIP/OSPF, binaire et arbres binaires de recherche.'
    ],
    adaptation:
      'Référence : sujet officiel 25-NSIJ1ME1 de 17 pages (exercice 1 pages 2–5, exercice 2 pages 6–10, exercice 3 pages 11–17). Les questions 3, 7 et 10 de l’exercice 1 reprennent les ateliers déjà publiés. Les deux schémas de réseau sont transcrits en listes d’interfaces et de liaisons ; la seconde figure inverse les étiquettes « café 1 » et « café 2 », sans effet sur les calculs. Les méthodes et la classe File sont adaptées en fonctions sur des dictionnaires et des listes (indice 0 = début de file) ; une fonction écrite à une question précédente doit être recopiée depuis son propre travail. Dans l’arbre de la question 17, les adresses sont déjà stockées en binaire. Les justifications, tableaux et rédactions comportent un brouillon sauvegardé et une vérification courte ciblée.',
    inventory: [...refs('e1', 10), ...refs('e2', 10), ...refs('e3', 17)],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — La collection de guitares',
        context: `Partie A : inventaire(id, marque, modele, annee, num_ser, prix), clé primaire id. num_ser est unique pour les guitares d’une même marque ; prix est en euros.
id | marque | modele | annee | num_ser | prix
1 | Gibson | Les Paul Goldtop | 1956 | @70562 | 100000
2 | Gibson | Les Paul Goldtop | 1988 | 81738349 | 20000
3 | Gibson | Les Paul Standard | 1959 | @90663 | 250000
4 | Gibson | Les Paul Standard | 1987 | 81757532 | 25000
5 | Fender | Telecaster | 1952 | 000230 | 150000
6 | Fender | Telecaster | 1965 | 81345673 | 10000
7 | Fender | Stratocaster | 1956 | 001359 | 200000
8 | Fender | Stratocaster | 1965 | 81757532 | 15000
Partie B : marque(id, nom) ; modele(id, nom, #id_marque) ; guitare(id, #id_modele, annee, num_ser, prix).
modele.id_marque référence marque.id ; guitare.id_modele référence modele.id.
marque : (1, Gibson), (2, Fender).
modele : (1, Les Paul Goldtop, 1), (2, Les Paul Standard, 1), (3, Telecaster, 2), (4, Stratocaster, 2).
guitare : mêmes id, annee, num_ser et prix que l’inventaire ; id_modele vaut 1 pour les id 1–2, 2 pour 3–4, 3 pour 5–6 et 4 pour 7–8.
Le laboratoire SQL contient les deux représentations en même temps.`,
        questions: [
          a(
            '1',
            'Écarter num_ser comme clé primaire',
            'Explique pourquoi num_ser ne peut pas être la clé primaire de inventaire. Vérification : donne en JSON, par ordre croissant, les id des deux guitares de l’extrait qui mettent ce choix en défaut.',
            '[4,8]',
            [
              'Rappelle la propriété indispensable d’une clé primaire, puis parcours la colonne num_ser.',
              'Relis la phrase de l’énoncé sur l’unicité du numéro de série : elle porte sur un périmètre précis.'
            ],
            [
              'Une clé primaire doit prendre une valeur différente pour chaque ligne de la relation.',
              'Le numéro de série n’est garanti unique que pour une même marque ; deux marques peuvent l’utiliser toutes les deux.',
              'Dans l’extrait, 81757532 apparaît pour la Gibson id 4 et la Fender id 8 : num_ser ne peut donc pas identifier une guitare.'
            ],
            'Rédige une justification d’une ou deux phrases en t’appuyant sur un exemple de l’extrait.'
          ),
          a(
            '2',
            'Lire le résultat d’une sélection',
            'On exécute SELECT marque, modele FROM inventaire WHERE annee = 1956. Donne le résultat en JSON, une liste par ligne, dans l’ordre des id : [["marque","modele"],...].',
            '[["Gibson","Les Paul Goldtop"],["Fender","Stratocaster"]]',
            [
              'Repère d’abord les lignes qui vérifient la condition, puis ne garde que les colonnes demandées.',
              'Le résultat ne contient ni l’année ni le prix : seules les colonnes après SELECT apparaissent.'
            ],
            [
              'WHERE annee = 1956 conserve les lignes d’id 1 et 7.',
              'SELECT marque, modele ne garde que ces deux colonnes, dans cet ordre.',
              'Le tableau résultat a deux lignes : (Gibson, Les Paul Goldtop) et (Fender, Stratocaster).'
            ],
            'Dessine le tableau résultat avec son en-tête de colonnes.'
          ),
          { question: '3', reuse: 0 },
          s(
            '4',
            'Trier les modèles Gibson',
            'Dans inventaire, renvoie la seule colonne modele des guitares de marque Gibson, une ligne par guitare, de la plus ancienne à la plus récente.',
            guitars,
            "SELECT modele FROM inventaire WHERE marque = 'Gibson' ORDER BY annee;",
            [
              ['Les Paul Goldtop'],
              ['Les Paul Standard'],
              ['Les Paul Standard'],
              ['Les Paul Goldtop']
            ],
            [
              'Sépare le filtre (quelles lignes ?) et le classement (dans quel ordre ?).',
              'On peut trier selon une colonne qui n’est pas affichée.'
            ],
            [
              "WHERE marque = 'Gibson' garde les quatre guitares Gibson.",
              'ORDER BY annee les classe par année croissante : 1956, 1959, 1987, 1988.',
              "La requête SELECT modele FROM inventaire WHERE marque = 'Gibson' ORDER BY annee renvoie Goldtop, Standard, Standard, Goldtop."
            ],
            { ordered: true }
          ),
          s(
            '5',
            'Corriger une année',
            'La guitare d’id 1 date en réalité de 1957. Écris la requête qui corrige inventaire. Le contrôle relit ensuite les couples (id, annee).',
            guitars,
            'UPDATE inventaire SET annee = 1957 WHERE id = 1;',
            [
              [1, 1957],
              [2, 1988],
              [3, 1959],
              [4, 1987],
              [5, 1952],
              [6, 1965],
              [7, 1956],
              [8, 1965]
            ],
            [
              'Une modification de valeur existante n’ajoute pas de ligne.',
              'Sans condition, la modification toucherait toutes les lignes de la table.'
            ],
            [
              'UPDATE inventaire désigne la table à modifier.',
              'SET annee = 1957 donne la nouvelle valeur de la colonne.',
              'WHERE id = 1 limite la correction à cette guitare : UPDATE inventaire SET annee = 1957 WHERE id = 1.'
            ],
            { verifyQuery: 'SELECT id, annee FROM inventaire ORDER BY id;', ordered: true }
          ),
          a(
            '6',
            'Ordonner la création des tables',
            'Dans quel ordre faut-il créer marque, modele et guitare ? Donne les trois noms en JSON, du premier au dernier créé.',
            '["marque","modele","guitare"]',
            [
              'Une clé étrangère doit pointer vers une table qui existe déjà.',
              'Repère, pour chaque table, les tables dont elle dépend.'
            ],
            [
              'marque ne contient aucune clé étrangère : elle peut être créée en premier.',
              'modele référence marque par id_marque, et guitare référence modele par id_modele.',
              'L’ordre est donc marque, modele, puis guitare, pour respecter les contraintes de référence.'
            ],
            'Justifie brièvement l’ordre en citant les deux clés étrangères.'
          ),
          { question: '7', reuse: 1 },
          s(
            '8',
            'Retirer une guitare',
            'Dans la représentation de la partie B, retire la guitare d’id 3. Le contrôle relit ensuite les id restants de guitare.',
            guitars,
            'DELETE FROM guitare WHERE id = 3;',
            [[1], [2], [4], [5], [6], [7], [8]],
            [
              'L’instruction de suppression porte sur des lignes entières.',
              'Vérifie la table visée : l’inventaire de la partie A n’est pas concerné.'
            ],
            [
              'DELETE FROM guitare désigne la table où se trouve la ligne à retirer.',
              'WHERE id = 3 limite la suppression à la Les Paul Standard de 1959.',
              'DELETE FROM guitare WHERE id = 3 laisse les sept autres guitares intactes.'
            ],
            { verifyQuery: 'SELECT id FROM guitare ORDER BY id;', ordered: true }
          ),
          a(
            '9',
            'Ajouter une nouvelle marque',
            'Il faut ajouter une BC Rich Mockingbird de 1992, numéro 92R, prix 5000 ; on utilise l’id 3 dans marque, 5 dans modele et 9 dans guitare. Rédige les requêtes dans le brouillon. Vérification : donne en JSON la ligne insérée dans guitare, dans l’ordre des colonnes (id, id_modele, annee, num_ser, prix).',
            '[9,5,1992,"92R",5000]',
            [
              'La marque et le modèle n’existent pas encore : ils doivent être créés avant la guitare.',
              'Dans guitare, le modèle est désigné par son identifiant et non par son nom.'
            ],
            [
              "On insère d’abord la marque : INSERT INTO marque VALUES (3, 'BC Rich').",
              "On insère ensuite le modèle qui la référence : INSERT INTO modele VALUES (5, 'Mockingbird', 3).",
              "Enfin INSERT INTO guitare VALUES (9, 5, 1992, '92R', 5000) ajoute la guitare, dont id_modele vaut 5."
            ],
            'Écris l’ensemble des requêtes d’insertion, dans un ordre qui respecte les clés étrangères.'
          ),
          { question: '10', reuse: 2 }
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Planifier ses tâches avec une file de priorité',
        context: `Tâches d’Alice (numéro, nom, durée en minutes) : 1 Répondre aux e-mails 45 ; 2 Ranger ma chambre 60 ; 3 Réviser la NSI 90 ; 4 S’entraîner aux échecs 30 ; 5 Apprendre le vocabulaire de chinois 30 ; 6 Lire Fondation 60 ; 7 Écrire ma lettre au Père Noël 20.
class Tache:
    def __init__(self, numero, nom, duree):
        self.numero = numero
        self.nom = nom
        self.duree_initiale = duree
        self.duree_restante = duree
    def __repr__(self):
        return '<t' + str(self.numero) + '>'
Avancer de n minutes diminue duree_restante de n. Une tâche est terminée si sa durée restante est négative ou nulle.
File de tuples (tache, priorite) : condition 1, priorités décroissantes du début à la fin ; condition 2, à priorité égale, ordre d’insertion.
Exemple : [début] (<t3>, 4) (<t1>, 3) (<t2>, 3) (<t4>, 1) (<t5>, 1) [fin].
Classe File : File() crée une file vide ; enfiler(e) ajoute à la fin ; defiler() renvoie et retire le premier élément ; examiner() renvoie le premier élément sans le retirer ; est_vide().
ajouter_file_prio(f, t, p) : on défile f dans une file auxiliaire f_aux tant que la priorité du premier élément est supérieure ou égale à p, on enfile (t, p) dans f_aux, on défile le reste de f dans f_aux, puis on renvoie tous les éléments de f_aux dans f.
Pomodoro : on défile la tâche de tête, on l’avance de 25 minutes ; si elle n’est pas terminée, on la rajoute avec sa priorité initiale par ajouter_file_prio ; sinon Alice se repose jusqu’à la fin des 25 minutes. On continue tant que la file n’est pas vide.
Priorités, dans l’ordre d’ajout à la file : t3 (90 min) 4 ; t7 (20 min) 4 ; t1 (45 min) 3 ; t2 (60 min) 3 ; t6 (60 min) 2 ; t4 (30 min) 1 ; t5 (30 min) 1.
Adaptation des fonctions testables : une tâche est un dictionnaire {'numero', 'nom', 'duree_initiale', 'duree_restante'} ; une file est une liste Python dont l’indice 0 est le début.`,
        questions: [
          a(
            '1',
            'Instancier deux tâches',
            'Écris dans le brouillon les deux affectations de tache1 et tache2. Vérification : donne en JSON les arguments passés au constructeur pour chacune : [[arguments de tache1],[arguments de tache2]].',
            '[[1,"Répondre aux e-mails",45],[2,"Ranger ma chambre",60]]',
            [
              'Relis la signature de __init__ : self n’est jamais écrit à l’appel.',
              'La durée restante n’est pas un argument : elle est initialisée par le constructeur.'
            ],
            [
              'Le constructeur attend numero, nom et duree, dans cet ordre.',
              'La tâche 1 utilise 1, le nom de la tâche et 45 ; la tâche 2 utilise 2, son nom et 60.',
              "On écrit tache1 = Tache(1, 'Répondre aux e-mails', 45) et tache2 = Tache(2, 'Ranger ma chambre', 60)."
            ],
            'Écris le code Python qui crée tache1 et tache2.'
          ),
          p(
            '2',
            'Avancer une tâche',
            'Adaptation de la méthode avancer(self, n) : écris avancer(tache, n), qui diminue de n la durée restante du dictionnaire tache puis le renvoie.',
            'avancer',
            'tache, n',
            `def avancer(tache, n):
    tache['duree_restante'] = tache['duree_restante'] - n
    return tache`,
            [
              [
                [{ numero: 1, nom: 'A', duree_initiale: 45, duree_restante: 45 }, 25],
                { numero: 1, nom: 'A', duree_initiale: 45, duree_restante: 20 }
              ],
              [
                [{ numero: 2, nom: 'B', duree_initiale: 30, duree_restante: 10 }, 25],
                { numero: 2, nom: 'B', duree_initiale: 30, duree_restante: -15 }
              ],
              [
                [{ numero: 3, nom: 'C', duree_initiale: 5, duree_restante: 5 }, 0],
                { numero: 3, nom: 'C', duree_initiale: 5, duree_restante: 5 }
              ]
            ],
            [
              'Un seul attribut change ; la durée initiale doit rester intacte.',
              'Ne bloque pas la valeur à zéro : l’énoncé autorise une durée restante négative.'
            ],
            [
              'La méthode modifie l’état de l’objet : elle met à jour self.duree_restante.',
              'La nouvelle valeur est l’ancienne diminuée de n.',
              'Dans la classe : def avancer(self, n): self.duree_restante = self.duree_restante - n (ou -= n).'
            ]
          ),
          p(
            '3',
            'Tester la fin d’une tâche',
            'Adaptation de est_terminee(self) : écris est_terminee(tache), qui renvoie True si la tâche est terminée et False sinon.',
            'est_terminee',
            'tache',
            `def est_terminee(tache):
    return tache['duree_restante'] <= 0`,
            [
              [[{ numero: 1, nom: 'A', duree_initiale: 45, duree_restante: 20 }], false],
              [[{ numero: 1, nom: 'A', duree_initiale: 45, duree_restante: 0 }], true],
              [[{ numero: 1, nom: 'A', duree_initiale: 45, duree_restante: -5 }], true]
            ],
            [
              'Relis la définition d’une tâche terminée dans le contexte.',
              'Le cas où la durée restante vaut exactement zéro doit être traité.'
            ],
            [
              'Une tâche est terminée quand sa durée restante est négative ou nulle.',
              'Cette condition est directement une expression booléenne : pas besoin de if.',
              'Dans la classe : def est_terminee(self): return self.duree_restante <= 0.'
            ]
          ),
          a(
            '4',
            'Insérer deux tâches dans la file',
            'À partir de la file d’exemple, on ajoute la tâche 6 avec la priorité 2, puis la tâche 7 avec la priorité 4, en respectant les deux conditions. Donne la file finale en JSON du début à la fin : [[numero,priorite],...].',
            '[[3,4],[7,4],[1,3],[2,3],[6,2],[4,1],[5,1]]',
            [
              'Traite les deux ajouts l’un après l’autre, chacun dans la file obtenue au pas précédent.',
              'À priorité égale, l’élément arrivé le plus tard passe derrière les autres.'
            ],
            [
              'La tâche 6 de priorité 2 se place après les priorités 4 et 3 et avant les priorités 1.',
              'La tâche 7 de priorité 4 se place après t3, déjà présente avec la même priorité, et avant les priorités 3.',
              'La file devient (<t3>,4) (<t7>,4) (<t1>,3) (<t2>,3) (<t6>,2) (<t4>,1) (<t5>,1).'
            ]
          ),
          a(
            '5',
            'Défiler la file',
            'À partir de la file d’exemple, on exécute f.defiler()[0]. Donne en JSON [numéro de la tâche obtenue, file restante [[numero,priorite],...]].',
            '[3,[[1,3],[2,3],[4,1],[5,1]]]',
            [
              'defiler renvoie un tuple : l’indice 0 en sélectionne la première composante.',
              'Cette opération modifie la file.'
            ],
            [
              'defiler() renvoie le premier tuple (<t3>, 4) et le retire de la file.',
              'L’indice [0] du tuple donne la tâche <t3>.',
              'La file devient [début] (<t1>,3) (<t2>,3) (<t4>,1) (<t5>,1) [fin].'
            ]
          ),
          a(
            '6',
            'Examiner la file',
            'À partir de la file d’exemple, on exécute f.examiner()[1]. Donne en JSON [valeur obtenue, file après l’instruction [[numero,priorite],...]].',
            '[4,[[3,4],[1,3],[2,3],[4,1],[5,1]]]',
            [
              'Compare la description de examiner avec celle de defiler.',
              'L’indice 1 du tuple ne désigne pas la tâche.'
            ],
            [
              'examiner() renvoie le premier tuple (<t3>, 4) sans le retirer.',
              'L’indice [1] donne la priorité, soit 4.',
              'La file reste inchangée : (<t3>,4) (<t1>,3) (<t2>,3) (<t4>,1) (<t5>,1).'
            ]
          ),
          p(
            '7',
            'Écrire ajouter_file_prio',
            'Adaptation : f est une liste de couples [t, p] dont l’indice 0 est le début ; défiler revient à f.pop(0), enfiler à append. Écris ajouter_file_prio(f, t, p) selon l’algorithme du contexte (file auxiliaire en trois boucles), puis renvoie f.',
            'ajouter_file_prio',
            'f, t, p',
            ajouterCode,
            [
              [
                [
                  [
                    [8, 5],
                    [9, 2]
                  ],
                  10,
                  3
                ],
                [
                  [8, 5],
                  [10, 3],
                  [9, 2]
                ]
              ],
              [[[], 1, 2], [[1, 2]]],
              [
                [
                  [
                    [1, 2],
                    [2, 2]
                  ],
                  3,
                  2
                ],
                [
                  [1, 2],
                  [2, 2],
                  [3, 2]
                ]
              ],
              [
                [[[1, 2]], 4, 7],
                [
                  [4, 7],
                  [1, 2]
                ]
              ]
            ],
            [
              'La première boucle a deux conditions d’arrêt : file vide ou priorité de tête trop faible.',
              'À priorité égale, le nouvel élément doit passer derrière les anciens : choisis la comparaison en conséquence.'
            ],
            [
              'Ligne 3 : while not f.est_vide() and f.examiner()[1] >= p:, et ligne 4 : f_aux.enfiler(f.defiler()).',
              'Ligne 5 : f_aux.enfiler((t, p)) ; lignes 6–7 : while not f.est_vide(): f_aux.enfiler(f.defiler()).',
              'Lignes 8–9 : while not f_aux.est_vide(): f.enfiler(f_aux.defiler()). Le test de vacuité doit précéder examiner() pour éviter une erreur sur une file vide.'
            ],
            {
              writingPrompt:
                'Recopie et complète les lignes 3 à 9 du code officiel avec les méthodes de la classe File.'
            }
          ),
          a(
            '8',
            'Évaluer le coût de l’insertion',
            'Dans le pire des cas, comment évolue le coût de ajouter_file_prio en fonction du nombre m d’éléments de f ? Réponds par un mot : constant, logarithmique, linéaire ou quadratique.',
            'linéaire',
            [
              'Compte combien de fois chaque élément est déplacé d’une file à l’autre.',
              'Les trois boucles se suivent : elles ne sont pas imbriquées.'
            ],
            [
              'Chaque élément de f est défilé une fois vers f_aux, par la première ou la deuxième boucle.',
              'Chaque élément de f_aux, soit m+1 éléments, est ensuite renvoyé une fois dans f.',
              'Le nombre d’opérations est proportionnel à m : le coût est linéaire, en O(m).'
            ],
            'Justifie le coût en comptant les opérations de chaque boucle.',
            { accepted: ['lineaire'] }
          ),
          a(
            '9',
            'Dérouler la méthode Pomodoro',
            'Avec les sept tâches et priorités du contexte, indique la tâche qui avance à chaque bloc de 25 minutes jusqu’à la fin. Donne en JSON la liste des numéros de tâches.',
            '[3,7,3,3,3,1,2,1,2,2,6,6,6,4,5,4,5]',
            [
              'Tiens à jour, après chaque bloc, la file et la durée restante de la tâche traitée.',
              'Une tâche réinsérée passe derrière les tâches de même priorité encore dans la file.'
            ],
            [
              't3 avance (reste 65) et repasse derrière t7 ; t7 se termine ; t3, seule en priorité 4, avance encore trois fois.',
              't1 et t2 (priorité 3) alternent : t1, t2, t1 (terminée), puis t2 deux fois. t6 avance ensuite trois fois.',
              't4 et t5 alternent pour finir. La suite est t3, t7, t3, t3, t3, t1, t2, t1, t2, t2, t6, t6, t6, t4, t5, t4, t5.'
            ],
            'Présente le planning sous forme de tableau : bloc, tâche qui avance, durée restante, état de la file.'
          ),
          p(
            '10',
            'Programmer le planning',
            'Adaptation : f est une liste de couples [tache, prio] où tache est un dictionnaire contenant au moins numero et duree_restante. Écris planning(f), qui renvoie la liste des numéros des tâches dans l’ordre des blocs de 25 minutes. Recopie ta fonction ajouter_file_prio de la question 7. Exemple officiel : t1 (45 min, priorité 3), t2 (60 min, priorité 3), t3 (90 min, priorité 4) donnent [3, 3, 3, 3, 1, 2, 1, 2, 2].',
            'planning',
            'f',
            `${ajouterCode}
def planning(f):
    ordre = []
    while len(f) > 0:
        tache, prio = f.pop(0)
        ordre.append(tache['numero'])
        tache['duree_restante'] = tache['duree_restante'] - 25
        if not tache['duree_restante'] <= 0:
            ajouter_file_prio(f, tache, prio)
    return ordre`,
            [
              [
                [
                  [
                    [{ numero: 3, duree_restante: 90 }, 4],
                    [{ numero: 1, duree_restante: 45 }, 3],
                    [{ numero: 2, duree_restante: 60 }, 3]
                  ]
                ],
                [3, 3, 3, 3, 1, 2, 1, 2, 2]
              ],
              [[[]], []],
              [[[[{ numero: 5, duree_restante: 25 }, 1]]], [5]],
              [
                [
                  [
                    [{ numero: 2, duree_restante: 10 }, 5],
                    [{ numero: 1, duree_restante: 50 }, 1]
                  ]
                ],
                [2, 1, 1]
              ]
            ],
            [
              'Chaque tour de boucle correspond à un bloc de 25 minutes et ajoute exactement un numéro au résultat.',
              'Une tâche terminée ne doit pas être remise dans la file, sinon la boucle ne s’arrête jamais.'
            ],
            [
              'On crée la liste ordre, puis on boucle tant que la file n’est pas vide.',
              'À chaque tour : tache, prio = f.defiler(), ordre.append(tache), tache.avancer(25).',
              'Si not tache.est_terminee(), on appelle ajouter_file_prio(f, tache, prio) ; après la boucle, return ordre.'
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Le réseau des cafés CaféNet',
        context: `Figure 1 transcrite. Tous les masques sont 255.255.255.0 (/24).
Siège social (réseau 192.168.10.0) : poste 192.168.10.2, serveur de sauvegarde 192.168.10.10, imprimante 192.168.10.3, reliés par un switch au routeur 4.
Café 1 (réseau 192.168.20.0) : deux bornes 192.168.20.10 et 192.168.20.11, reliées par un switch au routeur 2.
Café 2 (réseau 192.168.30.0) : deux bornes 192.168.30.10 et 192.168.30.11, reliées par un switch au routeur 3.
Interfaces : routeur 1 : 172.16.1.2 (vers R4), 172.16.0.2 (vers R3), 172.16.3.2 (vers R2), 203.0.113.1 (Internet).
Routeur 2 : 172.16.3.1 (vers R1), 172.16.4.1 (vers R3), 192.168.20.1 (café 1).
Routeur 3 : 172.16.2.2 (vers R4), 172.16.0.1 (vers R1), 172.16.4.2 (vers R2), 192.168.30.1 (café 2).
Routeur 4 : 192.168.10.1 (siège), 172.16.2.1 (vers R3), 172.16.1.1 (vers R1).
L’adresse de diffusion est la dernière adresse d’un réseau local.
Table RIP du routeur 2 (destination | interface | prochain routeur | sauts) :
192.168.20.0 | 192.168.20.1 | aucun | 0
172.16.3.0 | 172.16.3.1 | aucun | 0
172.16.4.0 | 172.16.4.1 | aucun | 0
192.168.10.0 | 172.16.3.1 | 172.16.3.2 | 2
172.16.0.0 | 172.16.4.1 | 172.16.4.2 | 1
172.16.2.0 | 172.16.4.1 | 172.16.4.2 | 1
192.168.30.0 | … | … | …
172.16.1.0 | … | … | …
OSPF : cout = 10^9 / débit (bit/s). Ethernet 10^7 bit/s → 100 ; Fast Ethernet 10^8 bit/s ; fibre 10^9 bit/s.
Figure 2 (liaisons) : R4–R3 fibre ; R4–R1 Ethernet ; R1–R3 Ethernet ; R3–R2 Fast Ethernet ; R1–R2 Fast Ethernet.
ip_bin('192.168.10.1') renvoie '11000000.10101000.00001010.00000001' (35 caractères).
precede(a, b) compare bit à bit de gauche à droite et renvoie True si a précède b, False sinon. Exemple : precede('11000000.10101000.00001010.00000001', '11000000.10101000.00001111.00000001') vaut True.
def precede(ip_1, ip_2):
    for i in range(35):
        if ip_1[i] < ip_2[i]:
            return ...
        elif ip_1[i] > ip_2[i]:
            return ...
    return ...
class Abr:
    def __init__(self, adresse_ip, interface, passerelle, cout):
        self.adresse_ip = adresse_ip
        self.interface = interface
        self.passerelle = passerelle
        self.cout = cout
        if adresse_ip != '':
            self.gauche = Abr('', '', '', 0)
            self.droite = Abr('', '', '', 0)
    def est_vide(self):
        return ...
L’arbre vide est un Abr dont adresse_ip vaut ''. Un arbre non vide a deux sous-arbres gauche et droite, éventuellement vides ; l’adresse du sous-arbre gauche précède celle du parent, qui précède celle du sous-arbre droit.`,
        questions: [
          a(
            '1',
            'Choisir l’adresse d’une borne',
            'Parmi (a) 192.168.20.2, (b) 192.168.20.157, (c) 192.168.20.261 et (d) 192.168.24.10, lesquelles conviennent pour une troisième borne du café 1 ? Donne les deux lettres en JSON, par ordre alphabétique.',
            '["a","b"]',
            [
              'Vérifie d’abord que chaque octet est un nombre possible, puis que l’adresse appartient au bon réseau.',
              'Avec un masque /24, les trois premiers octets doivent être ceux du réseau du café 1.'
            ],
            [
              '192.168.20.261 est invalide : un octet ne dépasse pas 255.',
              '192.168.24.10 appartient au réseau 192.168.24.0, pas au réseau 192.168.20.0 du café 1.',
              '192.168.20.2 et 192.168.20.157 sont libres et dans le réseau : les réponses (a) et (b) conviennent.'
            ]
          ),
          a(
            '2',
            'Trouver l’adresse de diffusion',
            'Donne l’adresse de diffusion du réseau du café 1.',
            '192.168.20.255',
            [
              'Le masque fixe les octets du réseau ; seule la partie machine varie.',
              'La diffusion utilise la plus grande valeur possible de la partie machine.'
            ],
            [
              'Le réseau du café 1 est 192.168.20.0/24.',
              'La partie machine est le dernier octet, de 0 à 255.',
              'L’adresse de diffusion est 192.168.20.255.'
            ]
          ),
          a(
            '3',
            'Compter les adresses encore libres',
            'Combien de machines peut-on encore connecter au réseau du café 1 après l’installation de la troisième borne ? Donne un entier.',
            '250',
            [
              'Pars du nombre de valeurs possibles pour la partie machine.',
              'N’oublie aucun équipement qui possède déjà une adresse dans ce réseau.'
            ],
            [
              'Un octet machine offre 256 adresses ; on retire l’adresse du réseau et celle de diffusion : 254.',
              'Sont déjà utilisées : les trois bornes et l’interface 192.168.20.1 du routeur 2, soit 4 adresses.',
              'Il reste 254 − 4 = 250 adresses pour de nouvelles machines.'
            ],
            'Rédige le décompte complet des adresses réservées et utilisées.'
          ),
          a(
            '4',
            'Réduire le réseau du café 1',
            'Le café 1 n’a pas besoin de plus de 8 adresses, adresses réservées comprises. Quelle est la longueur maximale du masque, en nombre de bits ?',
            '29',
            [
              'Cherche combien de bits machine sont nécessaires pour former 8 adresses différentes.',
              'Un masque plus long laisse moins de bits pour les machines.'
            ],
            [
              'Avec k bits machine, on forme 2^k adresses : il faut 2^k ≥ 8.',
              'Le plus petit k convenable est 3, car 2^3 = 8.',
              'Le masque peut donc compter jusqu’à 32 − 3 = 29 bits (/29).'
            ],
            'Explique le calcul qui mène à cette longueur maximale.'
          ),
          a(
            '5',
            'Compléter la table du routeur 2',
            'Complète les deux dernières lignes de la table RIP. Donne-les en JSON : [["192.168.30.0",interface,prochain,sauts],["172.16.1.0",interface,prochain,sauts]], les adresses entre guillemets et les sauts en nombre.',
            '[["192.168.30.0","172.16.4.1","172.16.4.2",1],["172.16.1.0","172.16.3.1","172.16.3.2",1]]',
            [
              'Repère le routeur directement relié à chaque réseau de destination.',
              'Observe la convention des lignes remplies : un réseau directement relié au routeur voisin compte 1 saut.'
            ],
            [
              '192.168.30.0 est le réseau du café 2, relié au routeur 3, voisin du routeur 2 par 172.16.4.0.',
              '172.16.1.0 relie les routeurs 1 et 4 ; le routeur 1 est voisin du routeur 2 par 172.16.3.0.',
              'Lignes : 192.168.30.0 | 172.16.4.1 | 172.16.4.2 | 1 et 172.16.1.0 | 172.16.3.1 | 172.16.3.2 | 1.'
            ],
            'Recopie et complète les deux lignes de la table.'
          ),
          a(
            '6',
            'Repérer une route équivalente',
            'Parmi les lignes déjà remplies de la table, une destination correspondant au réseau d’un site de l’entreprise (siège ou café) peut être atteinte par une autre route de même nombre de sauts. Donne en JSON la ligne modifiée : [destination, interface, prochain, sauts].',
            '["192.168.10.0","172.16.4.1","172.16.4.2",2]',
            [
              'Pour chaque réseau distant, cherche les chemins passant par le routeur 1 et par le routeur 3.',
              'RIP ne départage pas deux chemins qui traversent le même nombre de routeurs.'
            ],
            [
              'Le siège 192.168.10.0 est relié au routeur 4, voisin des routeurs 1 et 3.',
              'Le chemin R2 → R1 → R4 et le chemin R2 → R3 → R4 comptent tous deux 2 sauts.',
              'On peut donc écrire 192.168.10.0 | 172.16.4.1 | 172.16.4.2 | 2.'
            ],
            'Identifie la destination et explique comment sa ligne pourrait être modifiée.'
          ),
          a(
            '7',
            'Ajouter la route par défaut',
            'Les adresses absentes de la table doivent partir vers Internet. Donne en JSON [interface de sortie, prochain routeur] de la ligne « autre » du routeur 2.',
            '["172.16.3.1","172.16.3.2"]',
            [
              'Repère le routeur qui possède la liaison vers Internet.',
              'L’interface de sortie appartient au routeur 2 ; le prochain routeur appartient au voisin.'
            ],
            [
              'Le routeur 1 est relié à Internet par 203.0.113.1.',
              'Le routeur 2 joint le routeur 1 par le réseau 172.16.3.0.',
              'La ligne est : autre | 172.16.3.1 | 172.16.3.2.'
            ]
          ),
          a(
            '8',
            'Calculer les coûts OSPF',
            'Complète le tableau des coûts. Donne en JSON [coût Fast Ethernet, coût fibre optique].',
            '[10,1]',
            [
              'Applique la formule en écrivant les débits en puissances de 10.',
              'Un débit plus grand donne un coût plus petit.'
            ],
            [
              'Fast Ethernet : 10^9 / 10^8 = 10.',
              'Fibre : 10^9 / 10^9 = 1.',
              'Les coûts manquants sont 10 et 1, contre 100 pour Ethernet.'
            ]
          ),
          a(
            '9',
            'Trouver la route OSPF optimale',
            'Détermine la route de coût minimal du routeur 1 au routeur 4, puis son coût. Donne en JSON [[routeurs dans l’ordre],coût].',
            '[[1,2,3,4],21]',
            [
              'Associe d’abord un coût à chaque liaison de la figure 2.',
              'Le chemin le plus court en nombre de sauts n’est pas forcément le moins coûteux.'
            ],
            [
              'Coûts : R4–R3 1, R4–R1 100, R1–R3 100, R3–R2 10, R1–R2 10.',
              'Direct : 100 ; par R3 : 100 + 1 = 101 ; par R2 puis R3 : 10 + 10 + 1 = 21.',
              'La route 1 → 2 → 3 → 4 a le coût minimal 21.'
            ],
            'Liste les routes envisagées avec leur coût et conclus.'
          ),
          a(
            '10',
            'Convertir une adresse en binaire',
            "Donne la chaîne renvoyée par ip_bin('192.168.20.12'), sans apostrophes.",
            '11000000.10101000.00010100.00001100',
            [
              'Les deux premiers octets sont identiques à ceux de l’exemple.',
              'Chaque octet s’écrit sur exactement 8 bits, zéros de tête compris.'
            ],
            [
              '192 et 168 donnent 11000000 et 10101000, comme dans l’exemple.',
              '20 = 16 + 4 s’écrit 00010100 ; 12 = 8 + 4 s’écrit 00001100.',
              'ip_bin renvoie 11000000.10101000.00010100.00001100.'
            ]
          ),
          a(
            '11',
            'Comprendre le dernier return',
            'Dans quel cas precede exécute-t-elle le return de la ligne 7 ? Vérification : dans ce cas, comment sont les deux chaînes comparées ? Réponds par un mot.',
            'égales',
            [
              'Le return final n’est atteint que si la boucle se termine sans renvoyer de valeur.',
              'Demande-toi quand aucun des deux tests de la boucle n’est jamais vrai.'
            ],
            [
              'Les lignes 4 et 6 interrompent la fonction dès qu’un caractère diffère.',
              'La boucle va jusqu’au bout seulement si les 35 caractères sont deux à deux égaux.',
              'La ligne 7 est exécutée lorsque les deux adresses IP sont identiques.'
            ],
            'Explique précisément la situation qui conduit à la ligne 7.',
            { accepted: ['egales', 'identiques', 'égaux', 'egaux'] }
          ),
          p(
            '12',
            'Compléter precede',
            'Écris la fonction precede complète du contexte : elle renvoie True si ip_1 précède strictement ip_2 et False sinon.',
            'precede',
            'ip_1, ip_2',
            precedeCode,
            [
              [
                ['11000000.10101000.00001010.00000001', '11000000.10101000.00001111.00000001'],
                true
              ],
              [
                ['11000000.10101000.00001111.00000001', '11000000.10101000.00001010.00000001'],
                false
              ],
              [
                ['10101100.00010000.00000011.00000010', '11000000.10101000.00001010.00000001'],
                true
              ],
              [
                ['11000000.10101000.00001010.00000001', '11000000.10101000.00001010.00000001'],
                false
              ]
            ],
            [
              'Le premier caractère différent décide du résultat.',
              'Pense aussi au cas où la boucle se termine sans trouver de différence.'
            ],
            [
              'Ligne 4 : si le caractère de ip_1 est plus petit, ip_1 précède : return True.',
              'Ligne 6 : s’il est plus grand, ip_1 ne précède pas : return False.',
              'Ligne 7 : les adresses sont égales, donc la première ne précède pas la seconde : return False.'
            ]
          ),
          a(
            '13',
            'Distinguer attribut et méthode',
            'Cite dans le brouillon un attribut et une méthode de Abr. Vérification : parmi adresse_ip, est_vide, gauche et cout, lequel est une méthode ?',
            'est_vide',
            [
              'Un attribut stocke une donnée de l’objet ; une méthode est définie par def dans la classe.',
              'gauche et droite sont créés par une affectation dans __init__.'
            ],
            [
              'adresse_ip, interface, passerelle, cout, gauche et droite sont des attributs affectés par self.… = ….',
              'est_vide est définie par def est_vide(self) : c’est une méthode (comme __init__).',
              'Réponse type : adresse_ip est un attribut et est_vide est une méthode.'
            ],
            'Cite un attribut et une méthode de la classe Abr.'
          ),
          p(
            '14',
            'Tester l’arbre vide',
            'Adaptation de la ligne 14 : un arbre est un dictionnaire ayant une clé adresse_ip. Écris est_vide(arbre), qui renvoie True pour l’arbre vide et False sinon.',
            'est_vide',
            'arbre',
            `def est_vide(arbre):
    return arbre['adresse_ip'] == ''`,
            [
              [[{ ...vide }], true],
              [
                [
                  {
                    adresse_ip: '172.16.4.0',
                    interface: '172.16.4.1',
                    passerelle: 'aucun',
                    cout: 0,
                    gauche: vide,
                    droite: vide
                  }
                ],
                false
              ],
              [[{ adresse_ip: '0' }], false]
            ],
            [
              'Relis la convention qui définit l’arbre vide.',
              'Renvoie un booléen : une comparaison suffit.'
            ],
            [
              'Par convention, l’arbre vide est l’instance dont adresse_ip est la chaîne vide.',
              "La comparaison self.adresse_ip == '' vaut True exactement dans ce cas.",
              "Ligne 14 : return self.adresse_ip == ''."
            ]
          ),
          a(
            '15',
            'Justifier le choix d’un ABR',
            'Justifie l’intérêt d’un arbre binaire de recherche pour une table de routage. Vérification : quel est le coût d’une recherche dans un ABR équilibré de n nœuds ? Réponds par un mot : constant, logarithmique, linéaire ou quadratique.',
            'logarithmique',
            [
              'Compare le nombre de nœuds visités dans un arbre et le nombre de cases parcourues dans un tableau non trié.',
              'L’efficacité dépend de la hauteur de l’arbre.'
            ],
            [
              'Dans un ABR, chaque comparaison élimine un sous-arbre entier.',
              'La recherche suit un seul chemin depuis la racine : son coût est proportionnel à la hauteur.',
              'Si l’arbre est équilibré, la hauteur est de l’ordre de log n : recherche logarithmique, contre linéaire dans un tableau.'
            ],
            'Rédige la justification en mobilisant le coût des recherches.'
          ),
          p(
            '16',
            'Factoriser modifie',
            "Adaptation : l’arbre vide est {adresse_ip:'', interface:'', passerelle:'', cout:0} sans sous-arbres. Écris modifie(arbre, adresse_ip, interface, passerelle, cout) sans répéter les quatre affectations : si l’arbre est vide, il reçoit d’abord deux sous-arbres vides (clés gauche et droite), puis ses quatre champs sont mis à jour. Renvoie l’arbre.",
            'modifie',
            'arbre, adresse_ip, interface, passerelle, cout',
            `def modifie(arbre, adresse_ip, interface, passerelle, cout):
    if arbre['adresse_ip'] == '':
        arbre['gauche'] = {'adresse_ip': '', 'interface': '', 'passerelle': '', 'cout': 0}
        arbre['droite'] = {'adresse_ip': '', 'interface': '', 'passerelle': '', 'cout': 0}
    arbre['adresse_ip'] = adresse_ip
    arbre['interface'] = interface
    arbre['passerelle'] = passerelle
    arbre['cout'] = cout
    return arbre`,
            [
              [
                [{ ...vide }, '192.168.10.0', '172.16.3.1', '172.16.3.2', 2],
                {
                  adresse_ip: '192.168.10.0',
                  interface: '172.16.3.1',
                  passerelle: '172.16.3.2',
                  cout: 2,
                  gauche: vide,
                  droite: vide
                }
              ],
              [
                [
                  {
                    adresse_ip: '172.16.4.0',
                    interface: '172.16.4.1',
                    passerelle: 'aucun',
                    cout: 0,
                    gauche: { ...vide, adresse_ip: '172.16.0.0', gauche: vide, droite: vide },
                    droite: vide
                  },
                  '172.16.4.0',
                  '172.16.4.1',
                  'aucun',
                  1
                ],
                {
                  adresse_ip: '172.16.4.0',
                  interface: '172.16.4.1',
                  passerelle: 'aucun',
                  cout: 1,
                  gauche: { ...vide, adresse_ip: '172.16.0.0', gauche: vide, droite: vide },
                  droite: vide
                }
              ],
              [
                [{ ...vide, adresse_ip: '10', gauche: vide, droite: vide }, '20', 'i', 'p', 3],
                {
                  adresse_ip: '20',
                  interface: 'i',
                  passerelle: 'p',
                  cout: 3,
                  gauche: vide,
                  droite: vide
                }
              ]
            ],
            [
              'Repère ce qui est commun aux deux branches et ce qui n’existe que dans le cas vide.',
              'Les sous-arbres déjà présents ne doivent pas être remplacés.'
            ],
            [
              'Les quatre affectations sont exécutées dans les deux cas : elles peuvent sortir du if.',
              'Seule la création des sous-arbres vides dépend du test self.est_vide().',
              "On écrit : if self.est_vide(): self.gauche = Abr('','','',0) ; self.droite = Abr('','','',0), puis, hors du if, les quatre affectations ; le else disparaît."
            ]
          ),
          p(
            '17',
            'Compléter la recherche dans l’ABR',
            "Code : rechercher renvoie self si l’arbre est vide ou si l’adresse est trouvée ; elif precede(...) : recherche à gauche ; sinon à droite. Adaptation : les adresses de l’arbre et l’adresse cherchée sont déjà en binaire ; un nœud est {adresse_ip, gauche, droite} et l’arbre vide {adresse_ip:''}. Écris rechercher(arbre, adresse_ip), qui renvoie le chemin suivi jusqu’au nœud renvoyé ('G' pour gauche, 'D' pour droite, '' pour la racine). Recopie ta fonction precede de la question 12.",
            'rechercher',
            'arbre, adresse_ip',
            `${precedeCode}
def rechercher(arbre, adresse_ip):
    if arbre['adresse_ip'] == '' or adresse_ip == arbre['adresse_ip']:
        return ''
    elif precede(adresse_ip, arbre['adresse_ip']):
        return 'G' + rechercher(arbre['gauche'], adresse_ip)
    else:
        return 'D' + rechercher(arbre['droite'], adresse_ip)`,
            [
              [[routes, ipA], ''],
              [[routes, ipD], 'GD'],
              [[routes, ipB], 'D'],
              [[routes, ipE], 'DD'],
              [[routes, ipF], 'DG']
            ],
            [
              'La branche gauche contient les adresses qui précèdent celle du nœud courant.',
              'L’ordre des arguments de precede compte : précise qui doit précéder qui.'
            ],
            [
              'On descend à gauche lorsque l’adresse cherchée précède l’adresse du nœud.',
              'Dans le sujet, les adresses sont stockées en notation décimale : il faut les convertir avant de les comparer.',
              'Ligne 35 : elif precede(ip_bin(adresse_ip), ip_bin(self.adresse_ip)):'
            ],
            {
              writingPrompt:
                'Recopie et complète la ligne 35 de la méthode rechercher du sujet, où les adresses sont stockées en notation décimale.'
            }
          )
        ]
      }
    ]
  },
  'annale-2025-metropole-j2': {
    title: 'Métropole 2025 jour 2 — les trois exercices',
    introduction:
      'Sujet intégral 25-NSIJ2ME1 (18 juin 2025) : codage de Shannon-Fano avec des arbres binaires, base de données d’une ludothèque, puis masque jetable, sécurisation et sous-réseaux.',
    prerequisites: [
      'Arbres binaires, parcours, récursivité et dictionnaires Python.',
      'Clés primaires et étrangères, requêtes SQL d’interrogation et de mise à jour.',
      'Chiffrement symétrique et asymétrique, HTTPS, masques de sous-réseau et binaire.'
    ],
    adaptation:
      'Référence : sujet officiel 25-NSIJ2ME1 de 15 pages (exercice 1 pages 2–6, exercice 2 pages 7–10, exercice 3 pages 10–15). Les arbres des figures 1 et 3 sont transcrits sous forme de liste de branches. La fonction creer_tab_trie, non fournie, est donnée dans une version qui reproduit l’exemple officiel. La base de la ludothèque est remplie avec des données inventées, et les noms d’attributs suivent le schéma (idEmprunt, dateRendu…) ; le contenu de participation n’est pas imposé. Les scripts des questions 8 et 9 de l’exercice 2 sont adaptés en fonctions ; dans le podium, les jeux ex æquo suivent l’ordre du dictionnaire. Les fonctions écrites à une question précédente sont à recopier depuis son propre travail. Dessins et rédactions comportent un brouillon sauvegardé et une vérification courte ciblée.',
    inventory: [...refs('e1', 12), ...refs('e2', 9), ...refs('e3', 18)],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Le codage de Shannon-Fano',
        context: `Un arbre de codage est un arbre binaire dont chaque feuille porte un symbole ; le code d’un symbole concatène les étiquettes 1 ou 0 des branches de la racine jusqu’à sa feuille. On décode en descendant depuis la racine jusqu’à une feuille, puis on recommence. Le symbole _ représente l’espace.
Figure 1 transcrite (nœud –étiquette→ fils) :
R –1→ N1 ; R –0→ N2
N1 –1→ N3 ; N1 –0→ N4
N2 –1→ N5 ; N2 –0→ feuille e
N3 –1→ N6 ; N3 –0→ N7
N4 –1→ N8 ; N4 –0→ N9
N5 –1→ feuille s ; N5 –0→ feuille _
N6 –1→ feuille i ; N6 –0→ feuille u
N7 –1→ feuille c ; N7 –0→ N10
N10 –1→ feuille o ; N10 –0→ feuille d
N8 –1→ feuille , ; N8 –0→ feuille p
N9 –1→ feuille n ; N9 –0→ feuille j
Exemples : c est codé 1101 et d est codé 11000.
Algorithme de Shannon-Fano : (1) classer les symboles par nombre d’occurrences croissant ; (2) en gardant ce classement, séparer les symboles en deux sous-groupes dont les totaux d’occurrences sont les plus proches possible ; (3) le premier groupe va dans le fils étiqueté 1, le second dans le fils étiqueté 0 ; (4) recommencer récursivement jusqu’à des groupes d’un seul symbole.
Texte : je pense, donc je suis. Occurrences classées : i 1, u 1, c 1, o 1, d 1, « , » 1, p 1, n 2, j 2, s 3, _ 4, e 4.
Figure 2 : premier groupe i, u, c, o, d, « , », p, n, j ; second groupe s, _, e.
Figure 3 : l’arbre obtenu par Shannon-Fano a exactement la même forme et les mêmes feuilles que la figure 1 ; chaque nœud interne y porte le groupe de symboles de son sous-arbre. Un arbre réduit à une feuille est de hauteur 0. En ASCII, chaque symbole occupe un octet.
def creer_dico_occ(texte):
    dico = {}
    for symbole in texte:
        if symbole in dico:
            dico[symbole] = ...
        else:
            dico[symbole] = ...
    return dico
creer_tab_trie(dico) renvoie la liste des couples (symbole, nb_occ) par occurrences croissantes ; pour 'je pense, donc je suis' : [('i',1),('u',1),('c',1),('o',1),('d',1),(',',1),('p',1),('n',2),('j',2),('s',3),(' ',4),('e',4)]. Version utilisable (adaptation) :
def creer_tab_trie(dico):
    tab = [(symbole, nb) for symbole, nb in dico.items()]
    tab.reverse()
    return sorted(tab, key=lambda couple: couple[1])
def separe(tab):
    moitie = somme_occ(tab) // 2
    somme = 0
    i = 0
    while moitie > somme:
        somme = somme + tab[i][1]
        i = i + 1
    tab1 = [tab[k] for k in range(0, i)]
    tab2 = [tab[k] for k in range(i, len(tab))]
    return tab1, tab2
def shannon(symbole, tab):
    if len(tab) == 1:
        return ""
    else:
        t1, t2 = separe(tab)
        if symbole in [elt[0] for elt in t1]:
            return "1" + ...
        else:
            return "0" + ...`,
        questions: [
          a(
            '1',
            'Coder l’espace',
            'Donne le mot binaire qui code l’espace (symbole _) dans l’arbre de la figure 1.',
            '010',
            [
              'Remonte de la feuille _ jusqu’à la racine, puis lis les étiquettes dans l’autre sens.',
              'Le code se lit de la racine vers la feuille.'
            ],
            [
              'Depuis la racine, on prend la branche 0 vers N2.',
              'Puis la branche 1 vers N5, et la branche 0 vers la feuille _.',
              'Le code de l’espace est 010.'
            ]
          ),
          a(
            '2',
            'Décoder un message',
            'Détermine le texte codé par 0001110101111110011001 avec l’arbre de la figure 1.',
            'espion',
            [
              'Descends dans l’arbre bit par bit et reviens à la racine dès qu’une feuille est atteinte.',
              'Les codes n’ont pas tous la même longueur : ne découpe pas le message en blocs réguliers.'
            ],
            [
              '00 mène à e, puis 011 à s.',
              '1010 mène à p, 1111 à i, 11001 à o.',
              'Enfin 1001 mène à n : le texte est espion.'
            ]
          ),
          a(
            '3',
            'Choisir un parcours',
            'Quel type de parcours de l’arbre donne les symboles par taille d’encodage croissante ? Réponds par un mot : préfixe, infixe, suffixe ou largeur.',
            'largeur',
            [
              'La taille du code d’un symbole est la profondeur de sa feuille.',
              'Cherche le parcours qui visite les nœuds niveau par niveau.'
            ],
            [
              'Un code de longueur k correspond à une feuille de profondeur k.',
              'Le parcours en largeur visite tous les nœuds de profondeur 1, puis de profondeur 2, etc.',
              'Il rencontre donc les feuilles par profondeur croissante : c’est un parcours en largeur.'
            ],
            undefined,
            { accepted: ['parcours en largeur'] }
          ),
          a(
            '4',
            'Justifier la première séparation',
            'Justifie par le calcul la séparation de la figure 2. Vérification : donne en JSON [total du premier groupe, total du second groupe].',
            '[11,11]',
            [
              'Calcule d’abord le total des occurrences du texte.',
              'Garde l’ordre du classement : un groupe est formé de symboles consécutifs.'
            ],
            [
              'Le total des occurrences est 7×1 + 2 + 2 + 3 + 4 + 4 = 22.',
              'Les neuf premiers symboles totalisent 1+1+1+1+1+1+1+2+2 = 11.',
              'Les trois derniers totalisent 3 + 4 + 4 = 11 : les deux groupes sont égaux, la séparation est la meilleure possible.'
            ],
            'Rédige le calcul qui justifie la séparation de la figure 2.'
          ),
          a(
            '5',
            'Interpréter la hauteur',
            'Donne la hauteur de l’arbre de la figure 3 et explique ce qu’elle représente.',
            '5',
            [
              'Cherche la feuille la plus profonde.',
              'Avec la convention donnée, une feuille seule a une hauteur nulle : compte les branches.'
            ],
            [
              'Les feuilles o et d sont les plus profondes.',
              'Leur chemin depuis la racine compte cinq branches (codes 11001 et 11000).',
              'La hauteur est 5 : c’est le nombre maximal de bits utilisés pour coder un symbole.'
            ],
            'Précise dans le contexte de l’exercice ce que représente cette hauteur.'
          ),
          a(
            '6',
            'Comparer ASCII et Shannon-Fano',
            'Pour le texte « je pense, donc je suis », donne en JSON [nombre d’octets en ASCII, nombre de bits avec Shannon-Fano].',
            '[22,75]',
            [
              'En ASCII, compte les symboles, espaces et virgule compris.',
              'Pour Shannon-Fano, multiplie la longueur de chaque code par le nombre d’occurrences du symbole.'
            ],
            [
              'Le texte compte 22 symboles : 22 octets en ASCII.',
              'Avec l’arbre : 7 symboles uniques de codes 4 ou 5 bits (4+4+4+5+5+4+4 = 30), n et j : 2×4 + 2×4 = 16, s : 3×3 = 9, _ : 4×3 = 12, e : 4×2 = 8.',
              'Total 75 bits, soit 10 octets : environ deux fois moins que 22 octets.'
            ],
            'Rédige la comparaison complète entre les deux codages.'
          ),
          a(
            '7',
            'Construire l’arbre de « chiffrer »',
            'Dessine un arbre de Shannon-Fano pour le mot chiffrer. Vérification : combien de bits faut-il pour coder tout le mot avec ton arbre ?',
            '20',
            [
              'Compte les occurrences de chaque lettre et applique les étapes de l’algorithme.',
              'Les lettres les plus fréquentes doivent avoir les codes les plus courts.'
            ],
            [
              'Occurrences : c 1, h 1, i 1, e 1, f 2, r 2, soit 8 au total.',
              'Première séparation : {c, h, i, e} (4) et {f, r} (4) ; puis {c, h} et {i, e}, et f, r séparés.',
              'f et r ont des codes de 2 bits, les quatre autres de 3 bits : 2×2 + 2×2 + 4×3 = 20 bits.'
            ],
            'Dessine sous forme de texte l’arbre de codage obtenu, avec les étiquettes 1 et 0.'
          ),
          p(
            '8',
            'Compter les occurrences',
            'Écris la fonction creer_dico_occ(texte) complète (lignes 8 et 10 à compléter).',
            'creer_dico_occ',
            'texte',
            `def creer_dico_occ(texte):
    dico = {}
    for symbole in texte:
        if symbole in dico:
            dico[symbole] = dico[symbole] + 1
        else:
            dico[symbole] = 1
    return dico`,
            [
              [['abca'], { a: 2, b: 1, c: 1 }],
              [[''], {}],
              [['xx y'], { x: 2, ' ': 1, y: 1 }]
            ],
            [
              'Distingue la première rencontre d’un symbole et les suivantes.',
              'Une clé absente ne peut pas être lue avant d’être créée.'
            ],
            [
              'Si le symbole est déjà une clé, on augmente son compteur de 1.',
              'Sinon, c’est sa première occurrence : son compteur vaut 1.',
              'Ligne 8 : dico[symbole] = dico[symbole] + 1 ; ligne 10 : dico[symbole] = 1.'
            ]
          ),
          p(
            '9',
            'Additionner les occurrences',
            'Écris somme_occ(tab), qui renvoie la somme des nombres d’occurrences d’un tableau de couples (symbole, nb_occ). Dans les tests, les couples sont des listes.',
            'somme_occ',
            'tab',
            `def somme_occ(tab):
    s = 0
    for elt in tab:
        s = s + elt[1]
    return s`,
            [
              [
                [
                  [
                    ['a', 2],
                    ['b', 3]
                  ]
                ],
                5
              ],
              [[[]], 0],
              [[[['x', 1]]], 1]
            ],
            [
              'Utilise un accumulateur initialisé avant la boucle.',
              'Le nombre d’occurrences est la seconde composante de chaque couple.'
            ],
            [
              'On initialise s = 0.',
              'Pour chaque couple elt du tableau, on ajoute elt[1] à s.',
              'Après la boucle, return s.'
            ]
          ),
          p(
            '10',
            'Compléter shannon',
            'Écris shannon(symbole, tab) complète (lignes 9 et 11). Recopie au-dessus ta fonction somme_occ (question 9) et la fonction separe du contexte.',
            'shannon',
            'symbole, tab',
            shannonBase,
            [
              [
                [
                  'a',
                  [
                    ['a', 1],
                    ['b', 1],
                    ['c', 2]
                  ]
                ],
                '11'
              ],
              [
                [
                  'b',
                  [
                    ['a', 1],
                    ['b', 1],
                    ['c', 2]
                  ]
                ],
                '10'
              ],
              [
                [
                  'c',
                  [
                    ['a', 1],
                    ['b', 1],
                    ['c', 2]
                  ]
                ],
                '0'
              ],
              [['z', [['z', 5]]], '']
            ],
            [
              'Après avoir choisi le premier bit, il reste à coder le symbole dans le sous-groupe qui le contient.',
              'L’appel récursif doit porter sur un sous-tableau, pas sur tab entier.'
            ],
            [
              'separe découpe tab en t1 (branche 1) et t2 (branche 0).',
              'Si le symbole est dans t1, son code est 1 suivi de son code dans t1 ; sinon 0 suivi de son code dans t2.',
              'Ligne 9 : return "1" + shannon(symbole, t1) ; ligne 11 : return "0" + shannon(symbole, t2).'
            ]
          ),
          a(
            '11',
            'Justifier la terminaison',
            'Décris ce qui garantit la terminaison de shannon. Vérification : quelle longueur de tab provoque l’arrêt des appels récursifs ?',
            '1',
            [
              'Identifie le cas de base, puis compare la taille du tableau d’un appel à l’autre.',
              'Une grandeur entière qui décroît strictement ne peut pas décroître indéfiniment.'
            ],
            [
              'Le cas de base est len(tab) == 1 : la fonction renvoie alors la chaîne vide sans appel récursif.',
              'Chaque appel récursif reçoit t1 ou t2, strictement plus petit que tab lorsque separe forme deux groupes non vides.',
              'La taille décroît donc strictement jusqu’à 1 : la récursion termine (sur des tableaux comme ceux de l’exercice).'
            ],
            'Rédige l’argument de terminaison (cas de base et grandeur qui décroît).'
          ),
          p(
            '12',
            'Encoder un texte',
            'Écris encode_shannon(texte), qui renvoie le mot binaire obtenu par Shannon-Fano. Recopie au-dessus tes fonctions creer_dico_occ, somme_occ et shannon, ainsi que creer_tab_trie et separe du contexte.',
            'encode_shannon',
            'texte',
            `${shannonBase}
def encode_shannon(texte):
    dico = creer_dico_occ(texte)
    tab = creer_tab_trie(dico)
    dico_shannon = {}
    for symbole in dico:
        dico_shannon[symbole] = shannon(symbole, tab)
    code = ''
    for caractere in texte:
        code = code + dico_shannon[caractere]
    return code`,
            [
              [['abba'], '0110'],
              [['aab'], '001'],
              [['aaa'], ''],
              [['abcc'], '101100']
            ],
            [
              'Construis d’abord le tableau trié une seule fois, puis le code de chaque symbole.',
              'Le résultat concatène les codes dans l’ordre des caractères du texte.'
            ],
            [
              'dico = creer_dico_occ(texte) puis tab = creer_tab_trie(dico).',
              'On mémorise le code de chaque symbole dans un dictionnaire : dico_shannon[symbole] = shannon(symbole, tab).',
              'On parcourt texte en concaténant dico_shannon[caractere], puis on renvoie le mot binaire.'
            ]
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — La base de données de la ludothèque',
        context: `Schéma (clé primaire en premier, # = clé étrangère) :
jeu(nomJeu, editeur, anneeSortie, ageMinimum, categorie) — un seul exemplaire par jeu.
adherent(idAdherent, nom, prenom, dateNaissance, adresse).
emprunt(idEmprunt, #nomJeu, #idAdherent, dateEmprunt, dateRendu) — dateRendu vaut NULL tant que le jeu n’est pas rendu.
avis(idAvis, #nomJeu, #idAdherent, commentaire).
Les clés étrangères nomJeu référencent jeu.nomJeu et idAdherent référence adherent.idAdherent. Dates au format 'AAAA-MM-JJ'.
Exemple : SELECT COUNT(nomJeu) FROM jeu; donne le nombre de jeux.
Extension : evenement(nom, dateEvenement, heure) et participation(idParticipation, …) pour garder la trace des adhérents ayant participé à chaque événement.
Script fourni : connexion à ludotheque.db, curseur.execute("SELECT nomJeu FROM emprunt"), jeux = curseur.fetchall(), puis liste = [] et, pour chaque jeu de jeux, liste.append(jeu[0]) ; un jeu apparaît dans liste autant de fois qu’il a été emprunté.
Podium : liste de trois listes. Exemple : {"Terraforming Mars": 25, "Codenames": 22, "Agricola": 18, "Puerto Rico": 18, "Caylus": 18, "Dominion": 22, "Dixit": 12} donne [["Agricola", "Puerto Rico", "Caylus"], ["Dominion", "Codenames"], ["Terraforming Mars"]].
Données du laboratoire (inventées) :
jeu : Catan (Kosmos, 1995, 10, Stratégie) ; Dixit (Libellud, 2008, 8, Ambiance) ; Codenames (Iello, 2015, 10, Ambiance) ; Azul (Plan B Games, 2017, 8, Réflexion) ; Kingdomino (Blue Orange, 2016, 8, Famille) ; Terraforming Mars (Intrafin, 2016, 12, Stratégie) ; Dobble (Asmodee, 2009, 6, Rapidité) ; Hanabi (Cocktail Games, 2010, 8, Coopératif).
adherent : 1 VOYANT Claire ; 2 MARTIN Lucas ; 3 DURAND Inès ; 4 MARTIN Emma.
emprunt (id, jeu, adhérent, emprunt, rendu) : 1501 Catan 2 2025-03-01 2025-03-15 ; 1512 Dixit 3 2025-04-02 2025-04-20 ; 1520 Catan 3 2025-04-25 2025-05-10 ; 1531 Azul 4 2025-05-12 NULL ; 1538 Catan 1 2025-05-20 NULL ; 1540 Dobble 2 2025-05-28 NULL ; 1545 Dixit 4 2025-06-01 2025-06-02.`,
        questions: [
          a(
            '1',
            'Écarter nom comme clé primaire',
            'Explique pourquoi nom ne peut pas être la clé primaire de adherent. Vérification : donne en JSON, par ordre croissant, les idAdherent des données du laboratoire qui le montrent.',
            '[2,4]',
            [
              'Une clé primaire doit être différente pour chaque ligne de la table.',
              'Cherche dans les données deux personnes distinctes qui partagent une valeur.'
            ],
            [
              'Une clé primaire identifie une seule ligne : ses valeurs doivent être uniques.',
              'Deux adhérents différents peuvent porter le même nom de famille.',
              'Dans le laboratoire, Lucas (2) et Emma (4) s’appellent tous deux MARTIN : nom n’est pas unique.'
            ],
            'Rédige l’explication en une ou deux phrases.'
          ),
          a(
            '2',
            'Décrire une requête triée',
            'Décris ce que renvoie SELECT nomJeu, editeur FROM jeu ORDER BY nomJeu;. Vérification : sur les données du laboratoire, donne en JSON [nombre de lignes, nombre de colonnes, nomJeu de la première ligne].',
            '[8,2,"Azul"]',
            [
              'Aucune clause WHERE : examine combien de jeux sont concernés.',
              'ORDER BY agit sur l’ordre des lignes, pas sur leur nombre.'
            ],
            [
              'La requête lit tous les jeux de la table jeu, sans filtre.',
              'Elle affiche deux colonnes, le nom et l’éditeur, triées par nom dans l’ordre alphabétique.',
              'Ici : 8 lignes, 2 colonnes, en commençant par Azul. En général : la liste des noms et éditeurs de tous les jeux, par ordre alphabétique.'
            ],
            'Décris en une phrase le résultat de cette requête.'
          ),
          s(
            '3',
            'Lister les jeux empruntés',
            'Renvoie le nomJeu de tous les jeux en cours d’emprunt (non rendus). Aucun ordre n’est demandé.',
            ludo,
            'SELECT nomJeu FROM emprunt WHERE dateRendu IS NULL;',
            [['Azul'], ['Catan'], ['Dobble']],
            [
              'Le contexte explique comment est noté un jeu non rendu.',
              'En SQL, une comparaison avec = ne fonctionne pas avec l’absence de valeur.'
            ],
            [
              'Un emprunt en cours est une ligne de emprunt dont dateRendu vaut NULL.',
              'Le test d’absence de valeur s’écrit IS NULL : dateRendu = NULL ne sélectionne aucune ligne.',
              'SELECT nomJeu FROM emprunt WHERE dateRendu IS NULL renvoie Azul, Catan et Dobble.'
            ]
          ),
          s(
            '4',
            'Retrouver les emprunteurs de Catan',
            'Renvoie nom puis prenom de tous les adhérents qui ont emprunté le jeu Catan. Aucun ordre n’est demandé.',
            ludo,
            "SELECT adherent.nom, adherent.prenom FROM adherent JOIN emprunt ON emprunt.idAdherent = adherent.idAdherent WHERE emprunt.nomJeu = 'Catan';",
            [
              ['MARTIN', 'Lucas'],
              ['DURAND', 'Inès'],
              ['VOYANT', 'Claire']
            ],
            [
              'Les noms des adhérents et les jeux empruntés sont dans deux tables différentes.',
              'Relie les tables par la colonne qui désigne le même adhérent des deux côtés.'
            ],
            [
              'emprunt contient nomJeu et idAdherent ; adherent contient nom et prenom.',
              'JOIN emprunt ON emprunt.idAdherent = adherent.idAdherent associe chaque emprunt à son adhérent.',
              "WHERE emprunt.nomJeu = 'Catan' filtre les emprunts de Catan ; SELECT adherent.nom, adherent.prenom projette le résultat."
            ]
          ),
          s(
            '5',
            'Enregistrer un retour',
            'Claire VOYANT a rendu Catan le 3 juin 2025 ; l’emprunt porte l’identifiant 1538. Écris la requête de mise à jour. Le contrôle relit les emprunts rendus depuis le 1er juin 2025.',
            ludo,
            "UPDATE emprunt SET dateRendu = '2025-06-03' WHERE idEmprunt = 1538;",
            [
              [1538, 'Catan', '2025-06-03'],
              [1545, 'Dixit', '2025-06-02']
            ],
            [
              'On modifie une ligne existante : ce n’est ni une insertion ni une suppression.',
              'Respecte le format des dates et cible un seul emprunt.'
            ],
            [
              'La table à modifier est emprunt et la colonne est dateRendu.',
              "La nouvelle valeur s’écrit '2025-06-03' au format AAAA-MM-JJ.",
              "UPDATE emprunt SET dateRendu = '2025-06-03' WHERE idEmprunt = 1538 ne modifie que cet emprunt."
            ],
            {
              verifyQuery:
                "SELECT idEmprunt, nomJeu, dateRendu FROM emprunt WHERE dateRendu >= '2025-06-01' ORDER BY idEmprunt;",
              ordered: true
            }
          ),
          s(
            '6',
            'Filtrer les jeux récents pour enfants',
            'Renvoie nomJeu puis categorie des jeux sortis à partir de 2010 dont l’âge minimum est strictement inférieur à 10 ans. Aucun ordre n’est demandé.',
            ludo,
            'SELECT nomJeu, categorie FROM jeu WHERE anneeSortie >= 2010 AND ageMinimum < 10;',
            [
              ['Azul', 'Réflexion'],
              ['Kingdomino', 'Famille'],
              ['Hanabi', 'Coopératif']
            ],
            [
              'Traduis séparément les deux conditions, puis combine-les.',
              'Attention aux bornes : « à partir de » et « strictement inférieur » ne s’écrivent pas de la même façon.'
            ],
            [
              '« Sortis à partir de 2010 » se traduit par anneeSortie >= 2010.',
              '« Âge minimum strictement inférieur à 10 » se traduit par ageMinimum < 10 ; les deux conditions sont reliées par AND.',
              'La requête renvoie Azul, Kingdomino et Hanabi ; Codenames (10 ans) et Dobble (2009) sont exclus.'
            ]
          ),
          a(
            '7',
            'Relier les participations',
            'Propose les clés étrangères de participation et les attributs qu’elles référencent. Vérification : donne en JSON, par ordre alphabétique, les noms des deux tables référencées.',
            '["adherent","evenement"]',
            [
              'Une participation associe deux entités : demande-toi lesquelles.',
              'Une clé étrangère référence la clé primaire d’une autre table.'
            ],
            [
              'Une participation indique qu’un adhérent a participé à un événement.',
              'Elle contient donc #idAdherent, qui référence adherent.idAdherent.',
              'Elle contient aussi #nomEvenement (par exemple), qui référence evenement.nom.'
            ],
            'Écris le schéma de participation en précisant chaque clé étrangère et l’attribut référencé.'
          ),
          p(
            '8',
            'Compter les emprunts de chaque jeu',
            'Adaptation du script : écris compter_emprunts(liste), qui renvoie le dictionnaire dict_emprunts associant à chaque jeu de liste son nombre d’apparitions.',
            'compter_emprunts',
            'liste',
            `def compter_emprunts(liste):
    dict_emprunts = {}
    for jeu in liste:
        if jeu in dict_emprunts:
            dict_emprunts[jeu] += 1
        else:
            dict_emprunts[jeu] = 1
    return dict_emprunts`,
            [
              [[['Catan', 'Dixit', 'Catan']], { Catan: 2, Dixit: 1 }],
              [[[]], {}],
              [[['Azul']], { Azul: 1 }]
            ],
            [
              'Parcours la liste une seule fois en mettant à jour un dictionnaire.',
              'Lire un compteur qui n’existe pas encore provoque une erreur.'
            ],
            [
              'On part d’un dictionnaire vide dict_emprunts.',
              'Pour chaque jeu de liste : s’il est déjà une clé, on ajoute 1 ; sinon on crée la clé avec la valeur 1.',
              'Après la boucle, dict_emprunts contient le nombre d’emprunts de chaque jeu.'
            ]
          ),
          p(
            '9',
            'Construire le podium',
            'Écris podium(dico), qui renvoie la liste de trois listes décrite dans le contexte (même organisation que l’exemple). Adaptation : dans chaque sous-liste, les jeux ex æquo suivent l’ordre des clés du dictionnaire.',
            'podium',
            'dico',
            `def podium(dico):
    valeurs = []
    for nb in dico.values():
        if nb not in valeurs:
            valeurs.append(nb)
    valeurs.sort(reverse=True)
    resultat = [[], [], []]
    for rang in range(min(3, len(valeurs))):
        for jeu in dico:
            if dico[jeu] == valeurs[rang]:
                resultat[2 - rang].append(jeu)
    return resultat`,
            [
              [
                [
                  {
                    'Terraforming Mars': 25,
                    Codenames: 22,
                    Agricola: 18,
                    'Puerto Rico': 18,
                    Caylus: 18,
                    Dominion: 22,
                    Dixit: 12
                  }
                ],
                [
                  ['Agricola', 'Puerto Rico', 'Caylus'],
                  ['Codenames', 'Dominion'],
                  ['Terraforming Mars']
                ]
              ],
              [[{ A: 5, B: 3, C: 4, D: 1 }], [['B'], ['C'], ['A']]],
              [[{ X: 2, Y: 2, Z: 7, W: 1, V: 2 }], [['W'], ['X', 'Y', 'V'], ['Z']]]
            ],
            [
              'Observe l’exemple : quelle place correspond à la première sous-liste ?',
              'Les égalités se règlent en travaillant sur les valeurs distinctes du dictionnaire.'
            ],
            [
              'Dans l’exemple, la dernière sous-liste contient le jeu le plus emprunté : la liste va de la troisième à la première place.',
              'On détermine les trois plus grandes valeurs distinctes (25, 22 et 18 dans l’exemple).',
              'Chaque jeu dont la valeur est la k-ième plus grande va dans la sous-liste d’indice 2 − k (k = 0, 1, 2).'
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Masque jetable, sécurisation et réseaux',
        context: `Masque jetable : la clé est au moins aussi longue que le message, choisie au hasard, utilisée une seule fois. Rangs : A 0, B 1, C 2, D 3, E 4, F 5, G 6, H 7, I 8, J 9, K 10, L 11, M 12, N 13, O 14, P 15, Q 16, R 17, S 18, T 19, U 20, V 21, W 22, X 23, Y 24, Z 25.
Chiffrement : on additionne le rang de chaque lettre du message et celui de la lettre correspondante de la clé ; si le résultat dépasse 25, on soustrait 26.
Exemple : HELLO avec la clé WMCKL : 7+22=29→3 (D), 4+12=16 (Q), 11+2=13 (N), 11+10=21 (V), 14+11=25 (Z) : DQNVZ. Le déchiffrement de DQNVZ avec WMCKL redonne HELLO.
On ne travaille qu’avec les 26 majuscules non accentuées. alphabet = ['A', 'B', …, 'Z'] est une variable globale.
indice(L, element) renvoie l’indice de element dans L (présent une seule fois) : indice(alphabet, 'K') vaut 10.
lettres_vers_indices('HELLO') vaut [7, 4, 11, 11, 14] ; indices_vers_lettres([3, 16, 13, 21, 25]) vaut 'DQNVZ'.
Version fournie (adaptation) : def indices_vers_lettres(L): return ''.join(alphabet[i] for i in L)
def chiffrement(msg, cle):
    assert len(cle) >= len(msg), 'impossible'
    indices_msg = lettres_vers_indices(msg)
    indices_cle = lettres_vers_indices(cle)
    n = len(msg)
    indices_msg_chiffre = []
    for k in range(n):
        ind = ...
        if ind >= 26:
            ind = ...
        indices_msg_chiffre.append(ind)
    msg_chiffre = indices_vers_lettres(...)
    return msg_chiffre
dechiffrement garde les paramètres et les lignes 2 à 5 de chiffrement ; la ligne 6 crée indices_msg_dechiffre.
Partie B : Alice veut écrire à Bob avec un chiffrement asymétrique. Bob envoie sa clé publique à Alice ; Alice chiffre le message avec cette clé et envoie le message chiffré à Bob.
Partie C : Bob et Marc sont sur le réseau local 192.168.110.0/24 (masque 255.255.255.0, 256 adresses). Partie hôte : 115 pour Bob, 153 pour Marc.
Marc lance ping 192.168.100.115 et obtient : 4 packets transmitted, 0 received, 100% packet loss.
L’administratrice découpe ensuite le réseau en sous-réseaux avec le masque 11111111.11111111.11111111.11100000. L’adresse du sous-réseau d’une machine s’obtient par un ET bit à bit entre le masque et l’adresse.`,
        questions: [
          a(
            '1',
            'Chiffrer LIBRE',
            'Chiffre le message LIBRE avec la clé EYQMT par la méthode du masque jetable.',
            'PGRDX',
            [
              'Travaille lettre par lettre avec le tableau des rangs.',
              'N’oublie pas de soustraire 26 lorsque la somme dépasse 25.'
            ],
            [
              'L(11)+E(4) = 15 → P ; I(8)+Y(24) = 32 → 6 → G.',
              'B(1)+Q(16) = 17 → R ; R(17)+M(12) = 29 → 3 → D.',
              'E(4)+T(19) = 23 → X : le message chiffré est PGRDX.'
            ]
          ),
          p(
            '2',
            'Trouver un indice',
            'Écris indice(L, element), qui renvoie l’indice de element dans la liste L. On suppose element présent une seule fois.',
            'indice',
            'L, element',
            `def indice(L, element):
    for i in range(len(L)):
        if L[i] == element:
            return i`,
            [
              [[['A', 'B', 'C'], 'C'], 2],
              [[[5, 7, 9], 5], 0],
              [[['x'], 'x'], 0],
              [[['Q', 'W', 'E', 'R'], 'W'], 1]
            ],
            [
              'Parcours les positions de la liste, pas seulement ses valeurs.',
              'Renvoie la position dès que l’élément est trouvé.'
            ],
            [
              'On parcourt i de 0 à len(L) − 1.',
              'On compare L[i] à element.',
              'Dès que L[i] == element, on renvoie i ; l’élément étant présent, la fonction renvoie toujours un indice.'
            ]
          ),
          p(
            '3',
            'Convertir des lettres en indices',
            'Écris lettres_vers_indices(chaine), qui renvoie la liste des indices des caractères dans l’alphabet. Définis alphabet et recopie ta fonction indice de la question 2.',
            'lettres_vers_indices',
            'chaine',
            `alphabet = [chr(65 + k) for k in range(26)]

def indice(L, element):
    for i in range(len(L)):
        if L[i] == element:
            return i

def lettres_vers_indices(chaine):
    liste_indices = []
    for lettre in chaine:
        liste_indices.append(indice(alphabet, lettre))
    return liste_indices`,
            [
              [['ABC'], [0, 1, 2]],
              [[''], []],
              [['ZOO'], [25, 14, 14]]
            ],
            [
              'Construis la liste résultat au fil d’un parcours de la chaîne.',
              'L’ordre des indices doit suivre l’ordre des lettres.'
            ],
            [
              'On crée une liste vide liste_indices.',
              'Pour chaque lettre de la chaîne, on ajoute indice(alphabet, lettre).',
              'On renvoie liste_indices une fois la chaîne entièrement parcourue.'
            ]
          ),
          p(
            '4',
            'Compléter le chiffrement',
            'Écris chiffrement(msg, cle) complet (lignes 7 à 13). Recopie au-dessus alphabet, indice, lettres_vers_indices et la version fournie de indices_vers_lettres.',
            'chiffrement',
            'msg, cle',
            `${masqueBase}
def chiffrement(msg, cle):
    assert len(cle) >= len(msg), 'impossible'
    indices_msg = lettres_vers_indices(msg)
    indices_cle = lettres_vers_indices(cle)
    n = len(msg)
    indices_msg_chiffre = []
    for k in range(n):
        ind = indices_msg[k] + indices_cle[k]
        if ind >= 26:
            ind = ind - 26
        indices_msg_chiffre.append(ind)
    msg_chiffre = indices_vers_lettres(indices_msg_chiffre)
    return msg_chiffre`,
            [
              [['HELLO', 'WMCKL'], 'DQNVZ'],
              [['AZ', 'BB'], 'BA'],
              [['ABC', 'AAAA'], 'ABC']
            ],
            [
              'Le k-ième caractère du message est combiné avec le k-ième caractère de la clé.',
              'La correction modulo 26 ne s’applique que si la somme est trop grande.'
            ],
            [
              'Ligne 8 : ind = indices_msg[k] + indices_cle[k].',
              'Ligne 10 : ind = ind - 26 lorsque ind >= 26.',
              'Ligne 12 : msg_chiffre = indices_vers_lettres(indices_msg_chiffre), puis return msg_chiffre.'
            ]
          ),
          a(
            '5',
            'Anticiper une clé trop courte',
            "Qu’observe-t-on lors de l’appel chiffrement('RESEAU', 'GFTZ') ? Justifie dans le brouillon. Vérification : donne le nom de l’exception levée.",
            'AssertionError',
            [
              'Compare les longueurs du message et de la clé.',
              'Relis la première instruction de la fonction.'
            ],
            [
              'Le message RESEAU a 6 lettres, la clé GFTZ seulement 4.',
              'La condition len(cle) >= len(msg) de la ligne 2 est donc fausse.',
              'L’instruction assert interrompt l’exécution en levant une AssertionError avec le message impossible.'
            ],
            'Indique ce qui se passe et justifie à partir du code.'
          ),
          a(
            '6',
            'Déchiffrer GMEDH',
            'Déchiffre le message GMEDH avec la clé FVEIT.',
            'BRAVO',
            [
              'Le déchiffrement défait l’opération de chiffrement lettre par lettre.',
              'Une différence négative doit être ramenée entre 0 et 25.'
            ],
            [
              'G(6)−F(5) = 1 → B ; M(12)−V(21) = −9 → 17 → R.',
              'E(4)−E(4) = 0 → A ; D(3)−I(8) = −5 → 21 → V.',
              'H(7)−T(19) = −12 → 14 → O : le message clair est BRAVO.'
            ]
          ),
          a(
            '7',
            'Expliquer le déchiffrement',
            'Explique comment déchiffrer un message quand on connaît la clé. Vérification : quel nombre ajoute-t-on lorsque la différence obtenue est négative ?',
            '26',
            [
              'Pars de la relation entre lettre claire, lettre de clé et lettre chiffrée.',
              'Le résultat doit redevenir un rang valide de l’alphabet.'
            ],
            [
              'Le chiffrement ajoute les rangs : on retrouve le rang clair en soustrayant le rang de la clé.',
              'Si la différence est négative, on ajoute 26 pour revenir entre 0 et 25.',
              'On convertit enfin chaque rang en lettre pour obtenir le message clair.'
            ],
            'Décris la méthode de déchiffrement étape par étape.'
          ),
          p(
            '8',
            'Programmer le déchiffrement',
            'Écris dechiffrement(msg, cle) en adaptant les lignes 6 à 13 de chiffrement (variable indices_msg_dechiffre). Recopie au-dessus alphabet, indice, lettres_vers_indices et indices_vers_lettres.',
            'dechiffrement',
            'msg, cle',
            `${masqueBase}
def dechiffrement(msg, cle):
    assert len(cle) >= len(msg), 'impossible'
    indices_msg = lettres_vers_indices(msg)
    indices_cle = lettres_vers_indices(cle)
    n = len(msg)
    indices_msg_dechiffre = []
    for k in range(n):
        ind = indices_msg[k] - indices_cle[k]
        if ind < 0:
            ind = ind + 26
        indices_msg_dechiffre.append(ind)
    msg_dechiffre = indices_vers_lettres(indices_msg_dechiffre)
    return msg_dechiffre`,
            [
              [['DQNVZ', 'WMCKL'], 'HELLO'],
              [['BA', 'AZ'], 'BB'],
              [['ABC', 'AAAA'], 'ABC']
            ],
            [
              'Change l’opération et la condition de correction, pas la structure de la boucle.',
              'Le test de correction doit détecter une valeur trop petite, et non trop grande.'
            ],
            [
              'Ligne 6 : indices_msg_dechiffre = [] ; la boucle reste for k in range(n).',
              'ind = indices_msg[k] − indices_cle[k] ; si ind < 0, ind = ind + 26 ; puis indices_msg_dechiffre.append(ind).',
              'msg_dechiffre = indices_vers_lettres(indices_msg_dechiffre) puis return msg_dechiffre.'
            ]
          ),
          a(
            '9',
            'Comparer symétrique et asymétrique',
            'Explique la différence entre un chiffrement symétrique et un chiffrement asymétrique. Vérification : combien de clés différentes forment la paire d’un utilisateur en chiffrement asymétrique ?',
            '2',
            [
              'Demande-toi si la clé qui chiffre est aussi celle qui déchiffre.',
              'Une seule des clés d’une paire asymétrique peut être diffusée.'
            ],
            [
              'En symétrique, la même clé secrète sert à chiffrer et à déchiffrer ; elle doit être partagée.',
              'En asymétrique, chaque utilisateur possède une paire : une clé publique diffusée et une clé privée gardée secrète.',
              'Ce qui est chiffré avec la clé publique ne se déchiffre qu’avec la clé privée associée.'
            ],
            'Rédige la différence entre les deux familles d’algorithmes.'
          ),
          a(
            '10',
            'Déchiffrer côté Bob',
            'Comment Bob déchiffre-t-il le message d’Alice ? Vérification : quelle clé de Bob utilise-t-il ? Réponds par un mot : publique ou privée.',
            'privée',
            [
              'Alice a chiffré avec la clé publique de Bob.',
              'La clé qui permet de déchiffrer ne doit être connue que du destinataire.'
            ],
            [
              'Le message a été chiffré avec la clé publique de Bob.',
              'Seule la clé privée associée permet de le déchiffrer.',
              'Bob utilise sa clé privée, qu’il est le seul à connaître.'
            ],
            'Explique comment Bob déchiffre le message.',
            { accepted: ['privee'] }
          ),
          a(
            '11',
            'Usurper l’identité d’Alice',
            'Explique comment une tierce personne pourrait se faire passer pour Alice sans que Bob s’en aperçoive. Vérification : avec quelle clé l’usurpateur chiffre-t-il son faux message ? Réponds : publique de Bob, privée de Bob ou publique d’Alice.',
            'publique de Bob',
            [
              'Demande-toi ce que n’importe qui peut obtenir dans ce protocole.',
              'Rien dans le message chiffré ne prouve qui l’a écrit.'
            ],
            [
              'La clé publique de Bob circule en clair : tout le monde peut l’obtenir.',
              'Un tiers intercepte le message d’Alice et le remplace par un autre, chiffré lui aussi avec la clé publique de Bob.',
              'Bob le déchiffre normalement avec sa clé privée, sans pouvoir savoir qu’il ne vient pas d’Alice : il manque une authentification.'
            ],
            'Rédige le scénario de l’usurpation.',
            { accepted: ['publique de bob'] }
          ),
          a(
            '12',
            'Expliquer HTTPS',
            'Explique brièvement le fonctionnement de HTTPS. Vérification : une fois la connexion établie, les messages sont-ils chiffrés avec un algorithme symétrique ou asymétrique ?',
            'symétrique',
            [
              'Distingue la phase d’établissement de la connexion et la phase d’échange des données.',
              'Pense au rôle du certificat du serveur.'
            ],
            [
              'Au début, le serveur envoie un certificat signé par un tiers de confiance, qui prouve son identité et contient sa clé publique.',
              'Grâce au chiffrement asymétrique, client et serveur conviennent d’une clé secrète de session.',
              'Les échanges suivants sont chiffrés avec un algorithme symétrique utilisant cette clé partagée.'
            ],
            'Décris les deux phases d’une connexion HTTPS.',
            { accepted: ['symetrique'] }
          ),
          a(
            '13',
            'Justifier le recours à HTTPS',
            'Explique pourquoi on sécurise les communications avec HTTPS plutôt qu’avec un chiffrement asymétrique seul. Vérification : le chiffrement asymétrique est-il plus ou moins coûteux en calcul que le symétrique ? Réponds par plus ou moins.',
            'plus',
            [
              'Compare le coût des deux familles d’algorithmes pour de gros volumes de données.',
              'Pense aussi au problème d’authentification soulevé à la question 11.'
            ],
            [
              'Les algorithmes asymétriques demandent beaucoup plus de calculs que les symétriques.',
              'Chiffrer toutes les données en asymétrique serait trop lent et trop gourmand en ressources.',
              'HTTPS n’utilise l’asymétrique que pour authentifier le serveur et échanger une clé, puis chiffre en symétrique.'
            ],
            'Rédige la justification.'
          ),
          a(
            '14',
            'Corriger le ping de Marc',
            'Explique l’affichage obtenu par Marc et corrige son erreur. Vérification : donne l’adresse qu’il aurait dû utiliser.',
            '192.168.110.115',
            [
              'Compare l’adresse utilisée dans la commande avec le bloc d’adresses de l’entreprise.',
              'Aucun paquet n’est revenu : l’adresse visée a-t-elle un destinataire ?'
            ],
            [
              '100 % de pertes signifie qu’aucune réponse n’est revenue.',
              'Marc a visé 192.168.100.115, alors que le réseau de l’entreprise est 192.168.110.0/24 : le troisième octet est faux.',
              'La bonne commande est ping 192.168.110.115.'
            ],
            'Explique l’affichage et la correction.'
          ),
          a(
            '15',
            'Écrire le masque en décimal',
            'Donne la représentation décimale pointée du masque 11111111.11111111.11111111.11100000.',
            '255.255.255.224',
            [
              'Convertis chaque octet séparément.',
              'Un octet entièrement à 1 vaut la plus grande valeur possible sur 8 bits.'
            ],
            [
              '11111111 vaut 255 pour les trois premiers octets.',
              '11100000 vaut 128 + 64 + 32 = 224.',
              'Le masque s’écrit 255.255.255.224.'
            ]
          ),
          a(
            '16',
            'Compter les adresses du sous-réseau',
            'Indique le nombre total d’adresses IPv4 du sous-réseau 192.168.110.96, adresses de réseau et de diffusion comprises.',
            '32',
            ['Compte les bits à 0 du masque.', 'Chaque bit machine double le nombre d’adresses.'],
            [
              'Le masque 11100000 laisse 5 bits pour la partie machine.',
              '2^5 = 32 adresses : de 192.168.110.96 à 192.168.110.127.',
              'Le sous-réseau compte 32 adresses ; 30 peuvent être données à des machines si l’on retire réseau et diffusion.'
            ],
            undefined,
            {
              context: `Exemple du sujet : ET bit à bit entre l’octet du masque et l’octet 115 de Bob.
  1 1 1 0 0 0 0 0 (224)
ET 0 1 1 1 0 0 1 1 (115)
  0 1 1 0 0 0 0 0 (96)
Le poste de Bob est donc sur le sous-réseau 192.168.110.96. Zoé reçoit ensuite l’adresse 192.168.110.134.`
            }
          ),
          a(
            '17',
            'Écrire 134 en binaire',
            'Donne la représentation binaire de 134 sur 8 bits.',
            '10000110',
            [
              'Décompose 134 en somme de puissances de 2.',
              'Écris 8 bits, du poids 128 au poids 1.'
            ],
            [
              '134 = 128 + 6.',
              '6 = 4 + 2 : les poids 128, 4 et 2 sont à 1.',
              '134 s’écrit 10000110.'
            ]
          ),
          a(
            '18',
            'Identifier la commande réussie',
            'Zoé lance ping 192.168.110.115 (commande 1) et ping 192.168.110.153 (commande 2). L’une affiche 4 packets transmitted, 4 received, 0% packet loss. Laquelle ? Donne son numéro et justifie dans le brouillon.',
            '2',
            [
              'Un ping réussit ici si les deux postes sont dans le même sous-réseau.',
              'Applique le masque au dernier octet de chaque adresse.'
            ],
            [
              'Zoé : 10000110 ET 11100000 = 10000000, soit le sous-réseau 192.168.110.128.',
              'Marc : 153 = 10011001, et 10011001 ET 11100000 = 10000000 : même sous-réseau. Bob est sur 192.168.110.96.',
              'Zoé et Marc partagent le sous-réseau : la commande n°2 a produit l’affichage.'
            ],
            'Justifie en calculant le sous-réseau de chaque poste.'
          )
        ]
      }
    ]
  }
};

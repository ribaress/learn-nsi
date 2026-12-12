import { answer, python, sql } from '../helpers.js';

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
  'e2:9',
  'e2:10',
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
  'e3:13'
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
  'e3:13'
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
    { question, guidance: hints[0], pitfall: hints[1], ...extras }
  );
}
function s(question, title, prompt, setup, solution, expected, hints, resolution) {
  return sql(title, prompt, setup, solution, expected, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1]
  });
}
const scoresDb = `CREATE TABLE Joueur(id_joueur INTEGER PRIMARY KEY,pseudo TEXT,mot_de_passe TEXT);
CREATE TABLE Demineur(niveau TEXT PRIMARY KEY,dimension TEXT,pourcentage_mines REAL);
CREATE TABLE Meilleur_score(joueur INTEGER REFERENCES Joueur(id_joueur),niveau TEXT REFERENCES Demineur(niveau) DEFERRABLE INITIALLY DEFERRED,score INTEGER,temps INTEGER,PRIMARY KEY(joueur,niveau));
INSERT INTO Joueur VALUES(1,'Grimdal','EgxGB6a3bRinllon'),(2,'Raptor','J17NtfMS3Dudjjln'),(3,'PetiteFée','UuukBSvj01VrGoGD'),(4,'Kirna','7NcDFPNl0Xy1MEPb');
INSERT INTO Demineur VALUES('facile','8x8',15.6),('intermédiaire','16x16',15.6),('expert','30x16',20.6);
INSERT INTO Meilleur_score VALUES(1,'facile',1200,72),(2,'expert',1196,366),(3,'intermédiaire',997,230),(2,'intermédiaire',997,200),(4,'expert',1097,400);`;
const danseDb = `CREATE TABLE personne(id INTEGER PRIMARY KEY,nom TEXT,adresse TEXT,codep TEXT);
CREATE TABLE spectacle(id INTEGER PRIMARY KEY,jour TEXT,lieu TEXT,codep TEXT,titre TEXT);
CREATE TABLE choregraphie(nomchore TEXT PRIMARY KEY,annee INTEGER,choregraphe INTEGER REFERENCES personne(id));
CREATE TABLE participe(idpersonne INTEGER REFERENCES personne(id),idspectacle INTEGER REFERENCES spectacle(id),idchoregraphie TEXT REFERENCES choregraphie(nomchore),PRIMARY KEY(idpersonne,idspectacle,idchoregraphie));
INSERT INTO personne VALUES(9,'Rachid Ouramdane','Paris','75000'),(1,'Léa','Lyon','69000'),(2,'Noé','Paris','75000');
INSERT INTO spectacle VALUES(10,'2026-06-01','Lyon','69000','Tout autour'),(11,'2026-06-02','Paris','75000','Autre');
INSERT INTO choregraphie VALUES('Alpha',1983,9),('Beta',1983,9),('Gamma',2000,9);
INSERT INTO participe VALUES(1,10,'Alpha'),(1,10,'Beta'),(2,11,'Gamma');`;

export default {
  'annale-2026-centres-etrangers-athletes': {
    title: 'Centres étrangers 2026 — les trois exercices',
    introduction:
      'Sujet intégral 26-NSIJ1G11 : classement sportif, chiffrement de Polybe et démineur.',
    prerequisites: [
      'Listes, dictionnaires et programmation objet.',
      'Tris, arbres binaires et récursivité.',
      'Requêtes et intégrité des bases SQL.'
    ],
    adaptation:
      'Référence : version ministérielle de 17 pages. Sa première grille de Polybe est conservée (la copie recomposée diffère). Les méthodes sont adaptées en fonctions testables sur données lorsque nécessaire ; les auxiliaires correspondant à une autre question sont à recopier depuis son propre travail. Les tests de barème n’utilisent pas les performances d’Alex. Dessins et comparaisons comportent un brouillon sauvegardé et un contrôle ciblé, sans notation automatique de la rédaction.',
    inventory: inventory1,
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Classer les athlètes',
        context: `Barème : 100m=(20−temps)*10 ; longueur=distance*20 ; poids=distance*10 ; 1500m=500−temps. Alex : 13.0 s,5.2 m,9.0 m,310.0 s. Un dictionnaire d’athlète contient nom, performances (épreuve→valeur), score. Exemple de performances : {'100m':13.0,'longueur':5.2,'poids':9.0,'1500m':310.0}.
La classe Athlete(nom,m100,longueur,poids,m1500) stocke ces cinq attributs et initialise score par self.calculer_score(). Dans un ABR, les scores du sous-arbre gauche sont strictement inférieurs et ceux du sous-arbre droit sont supérieurs ou égaux. Ordre d’insertion demandé : Martin(354),Lena(351),Rayan(350),Yanis(355),Ninon(351),Ana(356). Un Noeud possède valeur (Athlete), gauche et droite (None ou Noeud).`,
        questions: [
          { question: '1', reuse: 0 },
          p(
            '2',
            'Traduire les barèmes',
            'Écris nb_points(epreuve,valeur) avec les quatre formules du contexte. Renvoie les points sans arrondir ni plafonner.',
            'nb_points',
            'epreuve, valeur',
            `def nb_points(epreuve, valeur):
    if epreuve == '100m':
        return (20-valeur)*10
    if epreuve == 'longueur':
        return valeur*20
    if epreuve == 'poids':
        return valeur*10
    return 500-valeur`,
            [
              [['100m', 15], 50],
              [['longueur', 4], 80],
              [['poids', 7], 70],
              [['1500m', 250], 250]
            ],
            [
              'Choisis d’abord la formule avec la clé de l’épreuve.',
              'Une valeur locale calculée doit être renvoyée.'
            ],
            [
              'Les deux courses soustraient le temps à une référence, puis appliquent le coefficient prévu.',
              'Les distances sont multipliées par leur coefficient.',
              'Les blancs officiels sont points=valeur*20, points=valeur*10, points=500−valeur et return points.'
            ],
            { revisionId: 'integral-2026-tests-sans-alex-v2' }
          ),
          a(
            '3',
            'Compléter le calcul du score',
            'La fonction score(athlete) initialise total=0, lit performances=athlete[…], parcourt for epreuve in performances, lit valeur=performances[…] puis ajoute nb_points(…,valeur). Donne les trois éléments manquants en JSON, la première chaîne étant la clé sans guillemets internes.',
            '["performances","epreuve","epreuve"]',
            [
              'Repère les deux niveaux de dictionnaires.',
              'La clé d’itération et la valeur de performance ne sont pas interchangeables.'
            ],
            [
              "performances = athlete['performances'] sélectionne le dictionnaire des résultats.",
              'valeur = performances[epreuve] lit la performance de l’épreuve en cours.',
              "total += nb_points(epreuve,valeur) additionne les points ; athlete['score']=total met à jour l’objet."
            ],
            'Recopie et complète les lignes 3,5,6 de score. Si tu l’exécutes localement, recopie ta propre fonction nb_points de la question 2.'
          ),
          p(
            '4',
            'Compléter la comparaison',
            'Le programme parcourt i de 0 à n−1, conserve max_index=i, parcourt j de i+1 à n−1, met à jour max_index si nécessaire puis échange l[i] et l[max_index]. Écris classer(l), qui renvoie la liste de noms après avoir classé les scores décroissants. Adaptation : le retour des noms permet de vérifier la ligne de comparaison et ses effets.',
            'classer',
            'l',
            `def classer(l):
    for i in range(len(l)):
        max_index = i
        for j in range(i+1,len(l)):
            if l[j]['score'] > l[max_index]['score']:
                max_index = j
        l[i],l[max_index] = l[max_index],l[i]
    return [a['nom'] for a in l]`,
            [
              [
                [
                  [
                    { nom: 'A', score: 4 },
                    { nom: 'B', score: 9 },
                    { nom: 'C', score: 6 }
                  ]
                ],
                ['B', 'C', 'A']
              ],
              [[[]], []],
              [[[{ nom: 'A', score: 1 }]], ['A']]
            ],
            [
              'La meilleure valeur doit être comparée au candidat de l’itération.',
              'Le classement décroissant privilégie le plus grand score.'
            ],
            [
              'max_index désigne le plus grand score du suffixe déjà examiné.',
              "La ligne 6 est if l[j]['score'] > l[max_index]['score']:.",
              'Après la recherche, l’échange place le meilleur restant au début du suffixe ; le retour ajouté sert seulement aux tests.'
            ],
            { revisionId: 'integral-2026-starter-sans-nom-tri-v2' }
          ),
          a(
            '5',
            'Identifier le tri',
            'Parmi insertion,sélection,bulles,fusion, donne le nom du tri utilisé.',
            'sélection',
            [
              'Observe la recherche d’un extrême dans le suffixe.',
              'Une permutation finale n’est pas une série d’échanges de voisins.'
            ],
            [
              'À chaque étape on cherche l’indice du meilleur score restant.',
              'On permute une fois ce candidat avec la position à remplir.',
              'Cette méthode est le tri par sélection.'
            ]
          ),
          a(
            '6',
            'Compter les comparaisons',
            'Donne le nombre exact de comparaisons pour n athlètes, sous la forme n*(n-1)/2.',
            'n*(n-1)/2',
            [
              'Compte les passages de la boucle intérieure pour chaque i.',
              'Le nombre d’échanges n’est pas le nombre de comparaisons.'
            ],
            [
              'Pour i=0 il y a n−1 comparaisons ; pour i=1 il y en a n−2.',
              'La somme est (n−1)+(n−2)+…+1+0.',
              'Elle vaut n(n−1)/2 : le coût est quadratique, en Θ(n²).'
            ],
            'Détaille la somme des comparaisons, puis donne son expression exacte et son ordre de grandeur.'
          ),
          a(
            '7',
            'Instancier Alex',
            'Donne l’expression à droite de alex =, avec le nom entre apostrophes.',
            "Athlete('Alex', 13.0, 5.2, 9.0, 310.0)",
            [
              'Relis l’ordre des paramètres du constructeur.',
              'Les nombres représentent les performances, pas les points déjà convertis.'
            ],
            [
              'Le premier argument est le nom Alex.',
              'Les quatre suivants correspondent dans l’ordre au 100m,à la longueur,au poids et au 1500m.',
              "alex = Athlete('Alex',13.0,5.2,9.0,310.0) crée l’objet et son score est calculé par le constructeur."
            ]
          ),
          p(
            '8',
            'Calculer le score d’un objet',
            'Adaptation : écris calculer_score(m100,longueur,poids,m1500), correspondant à la méthode qui lirait les quatre attributs de self. Renvoie la somme des points.',
            'calculer_score',
            'm100, longueur, poids, m1500',
            `def calculer_score(m100, longueur, poids, m1500):
    return (20-m100)*10+longueur*20+poids*10+500-m1500`,
            [
              [[15, 4, 7, 250], 450],
              [[20, 0, 0, 500], 0],
              [[10, 3, 5, 400], 310]
            ],
            [
              'Applique une formule à chaque attribut avant l’addition.',
              'La méthode ne doit pas rappeler son constructeur.'
            ],
            [
              'La contribution du 100m est (20−self.m100)*10.',
              'Les autres contributions sont self.longueur*20,self.poids*10 et 500−self.m1500.',
              'La méthode calculer_score(self) renvoie leur somme ; les tests remplacent seulement les attributs par des paramètres.'
            ]
          ),
          a(
            '9',
            'Dessiner l’ABR sportif',
            'Construis l’ABR des six insertions du contexte. Vérification : donne en JSON les parents de Lena,Rayan,Yanis,Ninon,Ana, dans cet ordre.',
            '["Martin","Lena","Martin","Lena","Yanis"]',
            [
              'Repars de la racine pour chaque insertion.',
              'En cas d’égalité le nouvel athlète part à droite.'
            ],
            [
              'Martin est la racine ; Lena(351) va à gauche, Rayan(350) à gauche de Lena.',
              'Yanis(355) est à droite de Martin ; Ninon(351) va à droite de Lena car elle a le même score.',
              'Ana(356) est à droite de Yanis. Les parents demandés sont donc Martin,Lena,Martin,Lena,Yanis.'
            ],
            'Dessine l’arbre obtenu après les six insertions. Indique chaque athlète et son score, et justifie le placement de l’ex æquo Ninon.'
          ),
          p(
            '10',
            'Insérer un score',
            'Adaptation : un nœud est {score,gauche,droite} et None est vide. Écris inserer(arbre,score) : insère récursivement avec les égalités à droite, puis renvoie l’arbre. Dans la copie, Noeud stocke un Athlete et renvoie implicitement None.',
            'inserer',
            'arbre, score',
            `def inserer(arbre, score):
    if arbre is None:
        return {'score':score,'gauche':None,'droite':None}
    if score < arbre['score']:
        arbre['gauche'] = inserer(arbre['gauche'],score)
    else:
        arbre['droite'] = inserer(arbre['droite'],score)
    return arbre`,
            [
              [[null, 5], { score: 5, gauche: null, droite: null }],
              [
                [{ score: 5, gauche: null, droite: null }, 2],
                { score: 5, gauche: { score: 2, gauche: null, droite: null }, droite: null }
              ],
              [
                [{ score: 5, gauche: null, droite: null }, 5],
                { score: 5, gauche: null, droite: { score: 5, gauche: null, droite: null } }
              ]
            ],
            [
              'Chaque comparaison détermine un seul sous-arbre.',
              'Si le sous-arbre existe, la méthode doit être appelée sur lui.'
            ],
            [
              'Les tests des lignes 9 et 14 comparent respectivement self.gauche et self.droite à None.',
              'Si le fils n’existe pas, on crée Noeud(athlete).',
              'Sinon les appels sont self.gauche.inserer(athlete) et self.droite.inserer(athlete), en respectant le choix strict gauche et large droite.'
            ]
          ),
          a(
            '11',
            'Comprendre le classement de l’ABR',
            'Une méthode visite le sous-arbre droit, ajoute self.valeur.nom, puis visite le gauche. Donne l’ordre sous la forme droite-racine-gauche.',
            'droite-racine-gauche',
            [
              'La propriété d’ordre de l’ABR indique le côté des grands scores.',
              'Le parcours infixe usuel doit être inversé pour décroître.'
            ],
            [
              'Les scores plus grands ou égaux sont dans le sous-arbre droit.',
              'La méthode le traite avant la racine, puis traite le sous-arbre gauche.',
              'C’est un parcours en profondeur infixe inversé, droite-racine-gauche, donnant les scores décroissants.'
            ],
            'Explique le type de parcours réalisé, l’ordre de visite des nœuds et son lien avec le classement par score décroissant.'
          ),
          a(
            '12',
            'Comparer les approches',
            'Après comparaison rédigée, contrôle : un ABR non équilibré peut-il avoir une hauteur linéaire ? oui/non.',
            'oui',
            [
              'Compare simplicité du stockage et coût des mises à jour.',
              'Ne suppose pas l’arbre équilibré sans mécanisme prévu.'
            ],
            [
              'Dictionnaires et tri donnent une solution simple, mais le tri par sélection coûte Θ(n²) et un ajout peut imposer de retrier.',
              'Un ABR permet insertion et classement par parcours ; dans un arbre équilibré les insertions coûtent O(log n) et le parcours O(n).',
              'L’approche objet est plus complexe et un ABR non équilibré peut dégénérer en chaîne : insertion O(n), construction O(n²).'
            ],
            'Donne un avantage et un inconvénient pour chacune des deux approches : dictionnaires avec tri, puis objets avec ABR. Précise les hypothèses nécessaires pour parler d’efficacité.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Chiffrement de Polybe',
        context: `Grille officielle, numérotée de 1 à 6 : [Q,7,A,X,2,J] ; [9,E,H,0,R,M] ; [L,Z,4,W,D,O] ; [6,V,N,B,8,K] ; [P,Y,1,S,T,F] ; [G,C,3,I,U,5]. Un couple (ligne,colonne) désigne un caractère.
Avec une clé sans caractère répété, l’ordre d’insertion commence par la clé puis ajoute les caractères encore absents de ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 dans cet ordre ; on remplit ensuite les six lignes successives. Exemple donné : clé 2048ALGORITHMES, ordre 2048ALGORITHMESBCDFJKNPQUVWXYZ135679.
La fonction donnée generer_ordre(cle) initialise ordre_insertion=cle, parcourt cet alphabet et ajoute une lettre si elle est absente de ordre_insertion, puis renvoie la chaîne. Tous les messages de l’exercice sont constitués de majuscules et de chiffres.`,
        questions: [
          a(
            '1',
            'Déchiffrer les quatre couples',
            'Déchiffre (6,2),(3,6),(3,5),(2,2) avec la première grille officielle.',
            'CODE',
            ['La première coordonnée est la ligne.', 'Les coordonnées commencent à 1.'],
            [
              '(6,2) désigne C et (3,6) désigne O.',
              '(3,5) donne D et (2,2) donne E.',
              'Le texte clair est CODE.'
            ]
          ),
          a(
            '2',
            'Utiliser une autre clé',
            'Avec la clé SECURITY1024, chiffre BAC. Réponse JSON de couples [[ligne,colonne],…].',
            '[[3,2],[3,1],[1,3]]',
            [
              'Construis d’abord les six lignes à partir de la clé.',
              'Les lettres déjà présentes dans la clé ne sont pas ajoutées une seconde fois.'
            ],
            [
              'L’ordre obtenu est SECURITY1024ABDFGHJKLMNOPQVWXZ356789.',
              'Le début des lignes est SECURI / TY1024 / ABDFGH : B est en (3,2),A en (3,1),C en (1,3).',
              'BAC se chiffre donc [(3,2),(3,1),(1,3)].'
            ]
          ),
          a(
            '3',
            'Qualifier Polybe',
            'Le déchiffrement utilise-t-il la même clé secrète que le chiffrement ? oui/non.',
            'oui',
            [
              'Observe comment les correspondants reconstruisent la grille.',
              'L’inversion du sens de lecture ne crée pas une autre clé.'
            ],
            [
              'La clé détermine une grille commune.',
              'L’émetteur lit la position d’un caractère et le destinataire lit le caractère à cette position.',
              'Les deux opérations reposent sur la même clé secrète : ce chiffrement est symétrique.'
            ],
            'Explique pourquoi le chiffrement de Polybe est qualifié de symétrique.'
          ),
          a(
            '4',
            'Suivre generer_ordre',
            'Que renvoie generer_ordre("AXU7") ? Saisis la chaîne sans guillemets.',
            'AXU7BCDEFGHIJKLMNOPQRSTVWYZ012345689',
            [
              'Conserve la clé en tête de chaîne.',
              'Un caractère déjà présent n’est pas ajouté en parcourant l’alphabet.'
            ],
            [
              'On commence par AXU7.',
              'On ajoute les lettres dans l’ordre, en sautant A,X,U.',
              'On termine par les chiffres sauf 7 : AXU7BCDEFGHIJKLMNOPQRSTVWYZ012345689.'
            ]
          ),
          p(
            '5',
            'Créer une grille vide',
            'Écris grille_vide(n), qui renvoie n lignes distinctes de n chaînes vides chacune.',
            'grille_vide',
            'n',
            `def grille_vide(n):
    return [['' for j in range(n)] for i in range(n)]`,
            [
              [[0], []],
              [[1], [['']]],
              [
                [2],
                [
                  ['', ''],
                  ['', '']
                ]
              ]
            ],
            [
              'La liste extérieure représente les lignes.',
              'Créer plusieurs références vers la même ligne poserait un problème lors du remplissage.'
            ],
            [
              'On crée une ligne de n chaînes vides.',
              'Une compréhension extérieure crée n lignes indépendantes.',
              "return [['' for j in range(n)] for i in range(n)] évite le partage accidentel de lignes."
            ]
          ),
          p(
            '6',
            'Remplir une grille',
            'Adaptation : generer_grille(ordre) reçoit directement une chaîne de longueur 36 déjà produite par generer_ordre. Renvoie sa grille 6×6 remplie ligne par ligne. Écris la création de la grille ou recopie ta propre grille_vide.',
            'generer_grille',
            'ordre',
            `def generer_grille(ordre):
    grille = []
    indice = 0
    for i in range(6):
        ligne = []
        for j in range(6):
            ligne.append(ordre[indice])
            indice += 1
        grille.append(ligne)
    return grille`,
            [
              [
                ['ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'],
                [
                  ['A', 'B', 'C', 'D', 'E', 'F'],
                  ['G', 'H', 'I', 'J', 'K', 'L'],
                  ['M', 'N', 'O', 'P', 'Q', 'R'],
                  ['S', 'T', 'U', 'V', 'W', 'X'],
                  ['Y', 'Z', '0', '1', '2', '3'],
                  ['4', '5', '6', '7', '8', '9']
                ]
              ],
              [
                ['000000111111222222333333444444555555'],
                Array.from({ length: 6 }, (_, i) => Array(6).fill(String(i)))
              ],
              [
                ['abcdefghijklmnopqrstuvwxyz0123456789'],
                [
                  ['a', 'b', 'c', 'd', 'e', 'f'],
                  ['g', 'h', 'i', 'j', 'k', 'l'],
                  ['m', 'n', 'o', 'p', 'q', 'r'],
                  ['s', 't', 'u', 'v', 'w', 'x'],
                  ['y', 'z', '0', '1', '2', '3'],
                  ['4', '5', '6', '7', '8', '9']
                ]
              ]
            ],
            [
              'Indice suit la position dans la chaîne d’insertion.',
              'La numérotation interne Python commence à zéro.'
            ],
            [
              'Les lignes 5 et 6 parcourent toutes deux range(6).',
              'La ligne 7 affecte grille[i][j] = ordre_insertion[indice], puis on augmente indice.',
              'Le code original appelle au préalable generer_ordre(cle) et grille_vide(6) ; l’adaptation isole le remplissage sans livrer l’autre fonction à écrire.'
            ]
          ),
          p(
            '7',
            'Retrouver les caractères',
            'Adaptation : dechiffrer(grille,message) reçoit directement la grille calculée avec la clé. message est une liste de couples à indices commençant à 1. Renvoie le texte.',
            'dechiffrer',
            'grille, message',
            `def dechiffrer(grille, message):
    resultat = ''
    for t in message:
        resultat += grille[t[0]-1][t[1]-1]
    return resultat`,
            [
              [
                [
                  [
                    ['A', 'B'],
                    ['C', 'D']
                  ],
                  [
                    [2, 2],
                    [1, 1]
                  ]
                ],
                'DA'
              ],
              [[[['X']], []], ''],
              [
                [
                  [['K']],
                  [
                    [1, 1],
                    [1, 1]
                  ]
                ],
                'KK'
              ]
            ],
            [
              'Convertis les coordonnées du message en indices Python.',
              'La première coordonnée n’est pas la colonne.'
            ],
            [
              'Le code officiel crée grille par generer_grille(cle).',
              'Chaque tuple t contient ligne puis colonne, tous deux numérotés à partir de 1.',
              'La ligne 5 devient resultat = resultat + grille[t[0]-1][t[1]-1].'
            ]
          ),
          p(
            '8',
            'Indexer les positions',
            'Adaptation : generer_dico(grille) reçoit la grille déjà construite. Renvoie un dictionnaire caractère→[ligne,colonne], coordonnées à partir de 1. Les caractères sont distincts.',
            'generer_dico',
            'grille',
            `def generer_dico(grille):
    dico = {}
    for i in range(len(grille)):
        for j in range(len(grille[i])):
            dico[grille[i][j]] = [i+1,j+1]
    return dico`,
            [
              [
                [
                  [
                    ['A', 'B'],
                    ['C', 'D']
                  ]
                ],
                { A: [1, 1], B: [1, 2], C: [2, 1], D: [2, 2] }
              ],
              [[[['Z']]], { Z: [1, 1] }],
              [[[]], {}]
            ],
            [
              'Parcours chaque case en conservant ses deux indices.',
              'La clé du dictionnaire est le caractère, pas sa position.'
            ],
            [
              'Dans le sujet la fonction commence par grille = generer_grille(cle).',
              'Pour chaque i,j, le caractère grille[i][j] reçoit le couple (i+1,j+1).',
              'Les indices convertis en coordonnées sont mémorisés dans un dictionnaire ; les couples deviennent listes pour les tests.'
            ]
          ),
          p(
            '9',
            'Chiffrer par dictionnaire',
            'Adaptation : chiffrer(dico,message) reçoit directement le dictionnaire de la clé. Renvoie la liste des positions des caractères du message. Tous sont présents dans dico.',
            'chiffrer',
            'dico, message',
            `def chiffrer(dico, message):
    resultat = []
    for lettre in message:
        resultat.append(dico[lettre])
    return resultat`,
            [
              [
                [{ A: [1, 1], B: [1, 2] }, 'ABA'],
                [
                  [1, 1],
                  [1, 2],
                  [1, 1]
                ]
              ],
              [[{ X: [2, 3] }, 'X'], [[2, 3]]],
              [[{}, ''], []]
            ],
            [
              'Le dictionnaire évite une recherche dans toute la grille.',
              'Conserve l’ordre et les répétitions du message.'
            ],
            [
              'La version officielle obtient dico par generer_dico(cle).',
              'On parcourt ensuite les lettres du message, en ajoutant dico[lettre] au résultat.',
              'On renvoie la liste complète ; l’adaptation fournit les positions en entrée sans donner le code de la question 8.'
            ]
          ),
          a(
            '10',
            'Comparer les chiffrements',
            'En chiffrement asymétrique de confidentialité, Alice chiffre pour Bob avec la clé publique ou privée de Bob ? Réponds publique/privée.',
            'publique',
            [
              'Distingue la clé partagée et la paire de clés.',
              'La clé permettant à Bob de déchiffrer doit rester secrète.'
            ],
            [
              'Un système symétrique utilise une clé secrète commune pour chiffrer et déchiffrer.',
              'Un système asymétrique utilise une paire liée : clé publique diffusable et clé privée secrète.',
              'Pour envoyer un secret à Bob, Alice utilise sa clé publique et Bob déchiffre avec sa clé privée ; ils peuvent ainsi transmettre la future clé symétrique.'
            ],
            'Explique la différence entre chiffrement symétrique et asymétrique et applique-la à l’échange de clé d’Alice et Bob.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Programmer le démineur',
        context: `Demineur(hauteur,largeur,pourcentage_mines) reçoit la proportion de mines sous forme décimale, par exemple 0.156. Les attributs portent ces mêmes noms. Une case de grille_demineur vaut -1 si elle contient une mine ; sinon son entier indique les mines parmi au maximum huit cases voisines. voisines((i,j)), méthode donnée, renvoie les coordonnées voisines valides ; elle n’est pas à programmer. grille_visibilite est un tableau de booléens, tous False au départ.
Niveaux : débutant 8×8 et 10 mines (~15.6%) ; intermédiaire 16×16 et 40 mines (~15.6%) ; expert 30×16 et 99 mines (~20.6%).
Figure 3, grille 6×6 : [[-1,1,0,0,0,0],[2,2,1,0,1,1],[1,-1,1,1,-1,1],[1,1,1,1,1,1],[1,-1,1,0,0,0],[1,1,1,0,0,0]]. Choisir une mine révèle toute la grille. Sinon on révèle la case ; si elle vaut 0 on propage aux voisines, jusqu’aux cases numérotées comprises.
Schéma SQL : Joueur(id_joueur,pseudo,mot_de_passe), Meilleur_score(joueur,niveau,score,temps), Demineur(niveau,dimension,pourcentage_mines). Les extraits du sujet sont chargés dans chaque atelier SQL ; la question 12 les rappelle localement.`,
        questions: [
          a(
            '1',
            'Vérifier la proportion',
            'Complète assert … ; donne la condition sous la forme 0.1 <= pourcentage_mines <= 0.3.',
            '0.1 <= pourcentage_mines <= 0.3',
            [
              'Les bornes sont incluses et exprimées comme proportions.',
              '10 ne représente pas 10% dans ce constructeur.'
            ],
            [
              '10% correspond à 0.1 et 30% à 0.3.',
              'Le constructeur autorise les deux bornes.',
              'assert 0.1 <= pourcentage_mines <= 0.3 impose la précondition recommandée.'
            ]
          ),
          a(
            '2',
            'Stocker les paramètres',
            'Quel préfixe commun complète …hauteur=hauteur, …largeur=largeur et …pourcentage_mines=pourcentage_mines ?',
            'self.',
            [
              'Un attribut appartient à l’instance en construction.',
              'Une variable locale seule ne conserve pas la donnée sur l’objet.'
            ],
            [
              'self désigne l’instance courante.',
              'Une affectation self.hauteur=hauteur crée son attribut hauteur.',
              'On écrit de même self.largeur=largeur et self.pourcentage_mines=pourcentage_mines.'
            ],
            'Écris les trois affectations complètes du constructeur.'
          ),
          a(
            '3',
            'Créer le niveau intermédiaire',
            'Donne l’expression à droite de demineur_intermediaire =, avec la proportion arrondie recommandée 0.156.',
            'Demineur(16, 16, 0.156)',
            [
              'Prends les dimensions de la ligne intermédiaire.',
              'Le troisième argument est une proportion, pas le nombre de mines.'
            ],
            [
              'Le niveau intermédiaire comporte 16 lignes et 16 colonnes.',
              'Sa proportion recommandée est environ 15.6%, codée 0.156.',
              'demineur_intermediaire = Demineur(16,16,0.156) respecte ces recommandations. Le code de placement donné utilise une comparaison à un produit réel.'
            ]
          ),
          p(
            '4',
            'Créer la grille de zéros',
            'Adaptation : écris grille_demineur_vide(hauteur,largeur), qui renvoie des lignes indépendantes de largeur zéros.',
            'grille_demineur_vide',
            'hauteur, largeur',
            `def grille_demineur_vide(hauteur, largeur):
    return [[0 for j in range(largeur)] for i in range(hauteur)]`,
            [
              [
                [2, 3],
                [
                  [0, 0, 0],
                  [0, 0, 0]
                ]
              ],
              [[1, 1], [[0]]],
              [[0, 3], []]
            ],
            [
              'La compréhension intérieure décrit une ligne.',
              'Inverser les dimensions ne change rien sur une grille carrée, mais échoue sur un rectangle.'
            ],
            [
              'La boucle intérieure utilise self.largeur.',
              'La boucle extérieure utilise self.hauteur.',
              'La méthode renvoie [[0 for _ in range(self.largeur)] for _ in range(self.hauteur)] ; la version testée reçoit ces dimensions comme paramètres.'
            ]
          ),
          p(
            '5',
            'Placer les mines sans doublon',
            'Adaptation déterministe : placer_mines(grille,tirages,nombre_bombes) lit successivement des couples [ligne,colonne] valides à la place de randint. Place -1 seulement si la case vaut 0 et arrête lorsque le compteur atteint ou dépasse nombre_bombes. Les tirages suffisent. Renvoie la grille modifiée.',
            'placer_mines',
            'grille, tirages, nombre_bombes',
            `def placer_mines(grille, tirages, nombre_bombes):
    compteur = 0
    k = 0
    while compteur < nombre_bombes:
        ligne,colonne = tirages[k]
        k += 1
        if grille[ligne][colonne] == 0:
            grille[ligne][colonne] = -1
            compteur += 1
    return grille`,
            [
              [
                [
                  [
                    [0, 0],
                    [0, 0]
                  ],
                  [
                    [0, 0],
                    [0, 0],
                    [1, 1]
                  ],
                  2
                ],
                [
                  [-1, 0],
                  [0, -1]
                ]
              ],
              [[[[0]], [], 0], [[0]]],
              [
                [
                  [[0, 0]],
                  [
                    [0, 1],
                    [0, 0]
                  ],
                  1.2
                ],
                [[-1, -1]]
              ]
            ],
            [
              'Un tirage d’une case déjà minée ne doit pas augmenter le compteur.',
              'randint inclut ses deux bornes.'
            ],
            [
              'La colonne se tire entre 0 et self.largeur−1.',
              'Les indices de lecture et d’écriture sont ligne,colonne ; si la case est zéro on lui affecte −1.',
              'compteur_mines augmente alors d’une unité. La boucle officielle réalise un plafond lorsque nombre_bombes n’est pas entier, car elle continue tant que le compteur entier est strictement inférieur au produit.'
            ]
          ),
          p(
            '6',
            'Compter les voisines minées',
            'Adaptation : nombre_voisines_avec_mines(grille,voisines) reçoit la liste des coordonnées déjà fournie par self.voisines. Compte celles portant -1.',
            'nombre_voisines_avec_mines',
            'grille, voisines',
            `def nombre_voisines_avec_mines(grille, voisines):
    nombre = 0
    for i,j in voisines:
        if grille[i][j] == -1:
            nombre += 1
    return nombre`,
            [
              [
                [
                  [
                    [-1, 0],
                    [0, -1]
                  ],
                  [
                    [0, 0],
                    [1, 0],
                    [1, 1]
                  ]
                ],
                2
              ],
              [[[[0]], []], 0],
              [[[[0, -1]], [[0, 0]]], 0]
            ],
            [
              'Utilise les coordonnées renvoyées par la méthode donnée.',
              'La case choisie n’est pas incluse dans ses propres voisines.'
            ],
            [
              'Dans la méthode on parcourt self.voisines(coordonnees_case).',
              'Chaque voisin dont self.grille_demineur[i][j] vaut −1 ajoute une unité.',
              'On renvoie le compteur ; il n’est pas nécessaire de recalculer les voisinages.'
            ]
          ),
          p(
            '7',
            'Renseigner les cases libres',
            'Adaptation : écris generer_demineur(grille), où les mines sont déjà placées et les autres cases valent 0. Pour chaque case libre, compte les mines adjacentes horizontalement, verticalement ou diagonalement. Préserve les mines et renvoie la grille. Recopie ton propre auxiliaire si souhaité.',
            'generer_demineur',
            'grille',
            `def generer_demineur(grille):
    h,w = len(grille),len(grille[0])
    for i in range(h):
        for j in range(w):
            if grille[i][j] != -1:
                compte = 0
                for a in range(max(0,i-1),min(h,i+2)):
                    for b in range(max(0,j-1),min(w,j+2)):
                        if grille[a][b] == -1:
                            compte += 1
                grille[i][j] = compte
    return grille`,
            [
              [
                [
                  [
                    [-1, 0],
                    [0, 0]
                  ]
                ],
                [
                  [-1, 1],
                  [1, 1]
                ]
              ],
              [
                [
                  [
                    [0, 0],
                    [0, 0]
                  ]
                ],
                [
                  [0, 0],
                  [0, 0]
                ]
              ],
              [[[[0, -1, 0]]], [[1, -1, 1]]]
            ],
            [
              'Parcours toutes les cases en préservant le marqueur des mines.',
              'Un nombre déjà calculé n’est pas une mine.'
            ],
            [
              'La méthode parcourt tous les indices de grille_demineur.',
              'Pour chaque case autre que −1, elle affecte le résultat de self.nombre_voisines_avec_mines((i,j)).',
              'Les mines restent inchangées ; l’adaptation calcule les voisinages sur place sans fournir une solution d’auxiliaire dans le starter.'
            ]
          ),
          p(
            '8',
            'Révéler la zone choisie',
            'Adaptation : visibilite(grille,visible,i,j) reçoit les deux grilles de même taille et la case choisie. Si mine, révèle tout ; sinon révèle la case puis propage aux huit voisines seulement depuis les zéros. Une case déjà visible doit arrêter la propagation. Renvoie visible.',
            'visibilite',
            'grille, visible, i, j',
            `def visibilite(grille, visible, i, j):
    h,w = len(grille),len(grille[0])
    if grille[i][j] == -1:
        for a in range(h):
            for b in range(w):
                visible[a][b] = True
        return visible
    def ouvrir(a,b):
        if visible[a][b]:
            return
        visible[a][b] = True
        if grille[a][b] == 0:
            for x in range(max(0,a-1),min(h,a+2)):
                for y in range(max(0,b-1),min(w,b+2)):
                    ouvrir(x,y)
    ouvrir(i,j)
    return visible`,
            [
              [
                [
                  [
                    [0, 0],
                    [0, 0]
                  ],
                  [
                    [false, false],
                    [false, false]
                  ],
                  0,
                  0
                ],
                [
                  [true, true],
                  [true, true]
                ]
              ],
              [[[[1, -1]], [[false, false]], 0, 0], [[true, false]]],
              [[[[1, -1]], [[false, false]], 0, 1], [[true, true]]]
            ],
            [
              'Marque une case avant de visiter ses voisines.',
              'La propagation continue depuis les zéros, pas depuis les nombres positifs.'
            ],
            [
              'Si la case choisie contient −1, on rend toutes les valeurs de grille_visibilite vraies.',
              'Sinon un appel récursif ignore les cases déjà visibles et révèle la case courante.',
              'Si son contenu vaut zéro, il visite les voisines ; les nombres sont révélés mais ne propagent pas. Le marquage garantit l’arrêt des allers-retours.'
            ]
          ),
          a(
            '9',
            'Repérer les clés étrangères',
            'Donne les colonnes étrangères de Meilleur_score dans l’ordre joueur,niveau, en JSON.',
            '["joueur","niveau"]',
            [
              'Chaque valeur doit désigner une ligne d’une autre relation.',
              'Le score et le temps sont des mesures, pas des identifiants.'
            ],
            [
              'joueur référence la clé Joueur.id_joueur.',
              'niveau référence la clé Demineur.niveau.',
              'Ces deux clés étrangères maintiennent l’existence du joueur et du niveau associés à chaque score.'
            ],
            'Donne les clés étrangères et indique pour chacune la table et la clé primaire référencées.'
          ),
          s(
            '10',
            'Retrouver les scores de Raptor',
            'Écris une requête donnant les colonnes niveau,score pour Raptor (id=2). Lignes dans l’ordre alphabétique de niveau.',
            scoresDb,
            `SELECT niveau,score FROM Meilleur_score WHERE joueur=2 ORDER BY niveau;`,
            [
              ['expert', 1196],
              ['intermédiaire', 997]
            ],
            [
              'Les deux lignes attendues appartiennent au même joueur.',
              'La colonne joueur contient un identifiant et non le pseudo.'
            ],
            [
              'Les valeurs expert=1196 et intermédiaire=997 correspondent au joueur 2.',
              'Le filtre WHERE joueur=2 isole ses scores.',
              'SELECT niveau,score renvoie les deux informations demandées ; une jointure avec Joueur filtrée sur Raptor conviendrait aussi.'
            ]
          ),
          s(
            '11',
            'Changer un mot de passe',
            "Kirna remplace son mot de passe par cGhhxDE4. Écris la mise à jour puis SELECT pseudo,mot_de_passe FROM Joueur WHERE pseudo='Kirna'.",
            scoresDb,
            `UPDATE Joueur SET mot_de_passe='cGhhxDE4' WHERE pseudo='Kirna';
SELECT pseudo,mot_de_passe FROM Joueur WHERE pseudo='Kirna';`,
            [['Kirna', 'cGhhxDE4']],
            ['Cible une seule ligne avec WHERE.', 'Le nouveau mot de passe est une chaîne.'],
            [
              'La relation concernée est Joueur et la colonne mot_de_passe.',
              'SET affecte la nouvelle valeur cGhhxDE4.',
              "WHERE pseudo='Kirna' protège les autres joueurs ; le SELECT final vérifie cette mise à jour."
            ]
          ),
          a(
            '12',
            'Lire une jointure filtrée',
            "Scores expert : Raptor=1196 en 366 s,Kirna=1097 en 400 s. Que renvoie SELECT pseudo FROM Joueur JOIN Meilleur_score ON Joueur.id_joueur=Meilleur_score.joueur WHERE niveau='expert' AND score>1000 AND temps<400 ? Donne une liste JSON de pseudos.",
            '["Raptor"]',
            [
              'Les trois conditions reliées par AND doivent être satisfaites.',
              'Le temps limite est strictement inférieur à 400.'
            ],
            [
              'Raptor et Kirna ont bien des scores expert supérieurs à 1000.',
              'Le temps de Kirna vaut 400, donc il ne satisfait pas temps<400.',
              'Raptor satisfait aussi cette condition : le résultat ne contient que Raptor.'
            ]
          ),
          s(
            '13',
            'Renommer un niveau cohérent',
            "Renomme facile en débutant dans Demineur et dans Meilleur_score. Termine par SELECT d.niveau,m.joueur FROM Demineur d JOIN Meilleur_score m ON d.niveau=m.niveau WHERE d.niveau='débutant'. Tu peux utiliser une transaction pour préserver les clés étrangères.",
            scoresDb,
            `BEGIN;
UPDATE Demineur SET niveau='débutant' WHERE niveau='facile';
UPDATE Meilleur_score SET niveau='débutant' WHERE niveau='facile';
COMMIT;
SELECT d.niveau,m.joueur FROM Demineur d JOIN Meilleur_score m ON d.niveau=m.niveau WHERE d.niveau='débutant';`,
            [['débutant', 1]],
            [
              'La même valeur est stockée dans la table des niveaux et dans les scores.',
              'Une mise à jour d’un seul côté laisserait une référence incohérente.'
            ],
            [
              'On met à jour Demineur.niveau de facile vers débutant.',
              'On met aussi à jour les lignes de Meilleur_score portant facile.',
              'Dans une base avec contrôle des références, une transaction avec contrainte différée (utilisée ici) ou une cascade adaptée permet de garder les deux modifications cohérentes.'
            ]
          )
        ]
      }
    ]
  },
  'annale-2026-groupe2-chargement': {
    title: 'Asie 2026 — les trois exercices',
    introduction:
      'Sujet intégral 26-NSIJ1JA1 : logistique d’une compagnie de danse, perceptron et simulation de RIP.',
    prerequisites: [
      'Dictionnaires, mutations et programmation objet.',
      'SQL et relations entre tables.',
      'IPv4, files et algorithmes de routage.'
    ],
    adaptation:
      'Source ministérielle de 16 pages. Les données SQL sont pédagogiques faute de lignes fournies dans le sujet. Les méthodes de perceptron et de réseau sont adaptées sur des paramètres sérialisables ; les programmes qui assemblent plusieurs méthodes sont rédigés intégralement avec contrôle ciblé de leur boucle. Les figures sont transcrites en formules, tableaux et liaisons. Les trois anciens ateliers de chargement sont conservés.',
    inventory: inventory2,
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Compagnie L’air de l’art',
        context: `Schéma : personne(id,nom,adresse,codep), spectacle(id,jour,lieu,codep,titre), choregraphie(nomchore,annee,choregraphe→personne.id), participe(idpersonne→personne.id,idspectacle→spectacle.id,idchoregraphie→choregraphie.nomchore). Le triplet de participe est sa clé primaire. Un code postal comporte cinq chiffres et jour est au format AAAA-MM-JJ.
Matériel du sujet : costume_A={nb:3,volume:2,poids:1}, costume_B={nb:1,volume:6,poids:2}, chaise_bois={nb:40,volume:50,poids:4}, chapeau_A={nb:2,volume:3,poids:1}, chapeau_B={nb:4,volume:7,poids:1}. Les dictionnaires sont imbriqués sous ces clés. Le volume est unitaire ; la capacité vmax porte sur la somme des volumes.
clefs_triees_selon_volume(dmatos), supposée disponible, renvoie les clés par volume unitaire croissant. La stratégie choisit les plus gros objets qui tiennent d’abord ; remplissage modifie les quantités et renvoie la liste chargée.`,
        questions: [
          s(
            '1',
            'Ajouter une chorégraphie',
            "Ajoute Tout autour, créée en 2015 par Rachid Ouramdane (id=9). Termine par SELECT nomchore,annee,choregraphe FROM choregraphie WHERE nomchore='Tout autour'.",
            danseDb,
            `INSERT INTO choregraphie VALUES('Tout autour',2015,9);
SELECT nomchore,annee,choregraphe FROM choregraphie WHERE nomchore='Tout autour';`,
            [['Tout autour', 2015, 9]],
            [
              'Respecte l’ordre du schéma ou nomme les colonnes.',
              'Le chorégraphe est référencé par son identifiant.'
            ],
            [
              'INSERT INTO cible la relation choregraphie.',
              'Les trois valeurs sont le titre, l’année et l’identifiant 9.',
              "INSERT INTO choregraphie VALUES('Tout autour',2015,9) ajoute la ligne, que le SELECT vérifie ensuite."
            ]
          ),
          s(
            '2',
            'Compter une année',
            'Affiche le nombre de chorégraphies créées en 1983.',
            danseDb,
            `SELECT COUNT(*) FROM choregraphie WHERE annee=1983;`,
            [[2]],
            [
              'Le filtre porte sur l’année de création.',
              'SELECT annee compterait mal : il faut une agrégation.'
            ],
            [
              'On sélectionne les lignes dont annee=1983.',
              'COUNT(*) les compte.',
              'Sur le jeu pédagogique Alpha et Beta conviennent ; la requête renvoie 2.'
            ]
          ),
          a(
            '3',
            'Interpréter une jointure',
            'SELECT choregraphie.nomchore,personne.nom FROM choregraphie JOIN personne ON choregraphie.choregraphe=personne.id. Le nom affiché est-il celui du chorégraphe ou d’un danseur participant ? Réponds chorégraphe/danseur.',
            'chorégraphe',
            [
              'Lis la condition de jointure plutôt que le seul nom de table.',
              'La relation participe n’apparaît pas dans la requête.'
            ],
            [
              'La jointure relie choregraphie.choregraphe à personne.id.',
              'Le nom projeté est donc celui de l’auteur de la chorégraphie.',
              'Chaque ligne contient le nom d’une chorégraphie et le nom de son chorégraphe.'
            ],
            'Décris par une phrase le résultat de la requête SQL, en nommant précisément les deux informations associées.'
          ),
          s(
            '4',
            'Trouver les danseurs d’un spectacle',
            'Affiche sans doublon le nom des danseurs ayant dansé dans un spectacle dont le titre est Tout autour. Trie par nom.',
            danseDb,
            `SELECT DISTINCT personne.nom FROM personne JOIN participe ON personne.id=participe.idpersonne JOIN spectacle ON participe.idspectacle=spectacle.id WHERE spectacle.titre='Tout autour' ORDER BY personne.nom;`,
            [['Léa']],
            [
              'Le nom des danseurs passe par la relation de participation.',
              'Une personne peut danser plusieurs chorégraphies dans le même spectacle.'
            ],
            [
              'On relie personne à participe par idpersonne.',
              'On relie ensuite participe à spectacle par idspectacle et on filtre le titre.',
              'DISTINCT élimine les répétitions du nom dues aux plusieurs participations ; ici Léa est la seule personne retenue.'
            ]
          ),
          a(
            '5',
            'Supprimer avec précaution',
            'Avant de supprimer un spectacle, faut-il traiter les lignes de participe qui le référencent ? oui/non.',
            'oui',
            [
              'Repère les clés étrangères pointant vers spectacle.',
              'Effacer le spectacle ne justifie pas d’effacer les personnes.'
            ],
            [
              'participe.idspectacle référence spectacle.id.',
              'On vérifie l’impact sur les participations et on les supprime ou les réaffecte selon la politique choisie, éventuellement en cascade.',
              'Une transaction préserve l’intégrité ; on ne supprime le spectacle qu’après avoir traité ses références.'
            ],
            'Précise les précautions à prendre avant de supprimer un spectacle, sans écrire de requête.'
          ),
          { question: '6', reuse: 0 },
          { question: '7', reuse: 1 },
          a(
            '8',
            'Nommer le choix de chargement',
            'Quel type de stratégie choisit chaque fois le plus gros élément disponible qui tient ? Réponds glouton.',
            'glouton',
            [
              'Le choix est local et irrévocable.',
              'Ce procédé n’explore pas toutes les combinaisons.'
            ],
            [
              'On choisit le plus gros objet qui peut être chargé immédiatement.',
              'On ne revient pas sur les objets déjà choisis.',
              'Il s’agit donc d’une stratégie gloutonne, sans garantie générale de remplissage optimal.'
            ]
          ),
          a(
            '9',
            'Citer un tri et son coût',
            'Dans ton brouillon cite un tri étudié et son coût. Contrôle : pour le tri par sélection, le coût est-il linéaire ou quadratique ?',
            'quadratique',
            [
              'Relie un nom d’algorithme à son propre coût.',
              'Un nom de fonction Python ne décrit pas à lui seul la méthode étudiée.'
            ],
            [
              'Le tri par sélection recherche successivement un extrême dans le suffixe.',
              'Il effectue n(n−1)/2 comparaisons.',
              'Son coût est Θ(n²), donc quadratique ; on pouvait aussi citer le tri fusion en O(n log n) avec sa justification.'
            ],
            'Cite un algorithme de tri vu en cours et donne un ordre de grandeur de son coût en fonction de la taille n de la liste.'
          ),
          { question: '10', reuse: 2 },
          a(
            '11',
            'Compter les voitures',
            'Dans nb_voitures, faut-il rappeler remplissage jusqu’à obtenir une liste chargée vide ? oui/non.',
            'oui',
            [
              'Chaque appel de remplissage consomme une partie du stock.',
              'Un compteur ne doit pas compter l’appel final qui ne charge rien.'
            ],
            [
              'On initialise n=0, puis on appelle remplissage(dmatos,vmax).',
              'Tant que la liste renvoyée n’est pas vide, on augmente n et on recommence ; on renvoie n lorsque plus rien n’est chargé.',
              'Modèle : n=0 ; while remplissage(dmatos,vmax) != []: n+=1 ; return n. Pour interpréter cela comme un transport complet, chaque objet restant doit pouvoir tenir seul dans une voiture ; sinon un stock inaccessible pourrait rester.'
            ],
            'Écris nb_voitures(dmatos,vmax) qui compte les voitures en appelant remplissage et en tenant compte de la mutation du stock. Précise l’hypothèse nécessaire sur le volume de chaque objet. Recopie ton propre code de remplissage pour un essai local.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Détecteur de spam',
        context: `Perceptron : somme = x1*p1 + … + xn*pn + biais ; la fonction seuil renvoie 1 si somme>=0, sinon 0. Premier exemple : poids [0.7,-0.2], biais 0.1, entrées [1,3].
Classe DetecteurSpam(nb_entrees) : biais=0.0,poids=[0.0 pour chaque entrée]. Méthodes données : get_biais() renvoie le biais ; set_biais(nouveau_biais) le remplace ; get_poids() renvoie les poids ; set_poids(nouveaux_poids) commence par assert len(nouveaux_poids)==len(self.poids) puis remplace la liste.
Une époque parcourt chaque exemple : prediction renvoie le seuil de la somme pondérée ; si predict diffère de cible, erreur=cible−predict, puis poids[j] += taux*erreur*entrees[j] et biais += taux*erreur. L’entraînement renvoie le nombre d’erreurs de cette époque.
Pour la lecture de tableau : echantillon=[[0.5,0.3],[0.2,0.1],[0.4,0.8],[0.7,0.9]] ; cibles=[0,1,1,1].`,
        questions: [
          a(
            '1',
            'Calculer une sortie',
            'Donne [somme,sortie] en JSON pour le premier exemple.',
            '[0.2,1]',
            [
              'Calcule les produits avant d’ajouter le biais.',
              'La fonction d’activation inclut zéro dans la sortie 1.'
            ],
            [
              'Les produits sont 1*0.7=0.7 et 3*(−0.2)=−0.6.',
              'Avec le biais, somme=0.7−0.6+0.1=0.2.',
              'Cette somme est positive : la sortie vaut 1.'
            ]
          ),
          a(
            '2',
            'Distinguer méthode et attribut',
            'Donne [nom d’une méthode,nom d’un attribut] en JSON ; choisis get_biais et biais.',
            '["get_biais","biais"]',
            [
              'Une méthode est une opération appelée sur un objet.',
              'Un attribut est une donnée conservée par l’instance.'
            ],
            [
              'get_biais est une méthode, définie par def et appelée avec des parenthèses.',
              'biais est un attribut stocké par self.biais.',
              'La paire demandée est donc ["get_biais","biais"] ; d’autres exemples de la classe conviendraient dans une copie.'
            ]
          ),
          a(
            '3',
            'Configurer le détecteur',
            'Après rédaction, contrôle : avec combien d’entrées faut-il construire detecteur ?',
            '2',
            [
              'Le constructeur reçoit un nombre d’entrées, pas les poids eux-mêmes.',
              'Les méthodes set permettent de changer les attributs.'
            ],
            [
              'On crée detecteur = DetecteurSpam(2).',
              'On appelle detecteur.set_poids([0.7,-0.2]).',
              'On appelle detecteur.set_biais(0.1), ce qui reproduit le premier exemple.'
            ],
            'Écris les instructions créant detecteur puis fixant ses poids à [0.7,-0.2] et son biais à 0.1 en utilisant les méthodes de la classe.'
          ),
          a(
            '4',
            'Comprendre assert',
            'Si les tailles diffèrent, l’assertion interrompt-elle l’appel ? oui/non.',
            'oui',
            [
              'Identifie l’invariant lié au nombre d’entrées.',
              'L’assertion ne vérifie ni la qualité du modèle ni ses prédictions.'
            ],
            [
              'Chaque entrée doit avoir un poids correspondant.',
              'L’assertion vérifie que la nouvelle liste conserve le nombre de poids.',
              'En cas d’échec elle lève AssertionError et empêche le remplacement incohérent (en exécution Python normale sans suppression des assertions).'
            ],
            'Explique le rôle de assert len(nouveaux_poids)==len(self.poids).'
          ),
          p(
            '5',
            'Programmer le seuil',
            'Adaptation : écris fonction_activation(valeur), correspondant à la méthode demandée. Renvoie 1 si valeur>=0, sinon 0.',
            'fonction_activation',
            'valeur',
            `def fonction_activation(valeur):
    if valeur >= 0:
        return 1
    return 0`,
            [
              [[-1], 0],
              [[0], 1],
              [[2.4], 1]
            ],
            [
              'Distingue bien le cas frontière zéro.',
              'Le résultat est une classe entière, pas la somme elle-même.'
            ],
            [
              'On teste valeur>=0.',
              'Si le test réussit on renvoie 1.',
              'Dans l’autre cas on renvoie 0 ; la méthode officielle ajoute seulement le paramètre self.'
            ]
          ),
          p(
            '6',
            'Calculer une prédiction',
            'Adaptation : prediction(poids,biais,entrees) reçoit les attributs en paramètres. Calcule la somme pondérée, ajoute le biais puis applique le seuil. Les tailles sont égales. Recopie ta fonction d’activation si nécessaire.',
            'prediction',
            'poids, biais, entrees',
            `def prediction(poids, biais, entrees):
    somme = 0
    for i in range(len(entrees)):
        somme += entrees[i]*poids[i]
    somme += biais
    return 1 if somme >= 0 else 0`,
            [
              [[[1, 2], -1, [0, 0]], 0],
              [[[1, 2], -1, [1, 0]], 1],
              [[[-2], 0, [3]], 0]
            ],
            [
              'Associe chaque entrée au poids du même indice.',
              'Le biais est ajouté une seule fois, après la boucle.'
            ],
            [
              'La ligne 4 est somme += entrees[i]*self.poids[i].',
              'La ligne 5 ajoute self.biais.',
              'On appelle self.fonction_activation(somme) puis on renvoie sortie ; la version testée isole les attributs et n’expose pas d’auxiliaire dans le starter.'
            ]
          ),
          a(
            '7',
            'Estimer le coût',
            'La méthode prediction parcourt n entrées. Son coût est-il constant,linéaire ou quadratique ?',
            'linéaire',
            [
              'Compte les itérations et le travail d’une itération.',
              'Le nombre de poids change, mais le nombre de boucles imbriquées ne change pas.'
            ],
            [
              'La boucle réalise n produits et n additions.',
              'Le biais et la fonction seuil demandent un temps constant.',
              'Le coût total est Θ(n), donc linéaire.'
            ]
          ),
          a(
            '8',
            'Lire un échantillon',
            'Donne [echantillon[1],echantillon[2][1]] en JSON.',
            '[[0.2,0.1],0.8]',
            ['Le premier indice choisit une liste.', 'Les indices Python commencent à zéro.'],
            [
              'echantillon[1] est le deuxième exemple [0.2,0.1].',
              'echantillon[2] vaut [0.4,0.8].',
              'Sa composante d’indice 1 est 0.8 ; le résultat est [[0.2,0.1],0.8].'
            ]
          ),
          a(
            '9',
            'Compléter une époque',
            'Pour les lignes cible=…,predict=…,if … et mise à jour poids[j], donne en JSON les quatre expressions, en respectant les espaces du modèle : cibles[i] ; self.prediction(entrees) ; predict != cible ; taux * erreur * entrees[j].',
            '["cibles[i]","self.prediction(entrees)","predict != cible","taux * erreur * entrees[j]"]',
            [
              'L’exemple et sa cible portent le même indice.',
              'Le poids j est ajusté avec l’entrée j, pas avec la somme de toutes les entrées.'
            ],
            [
              'On lit cible=cibles[i] et predict=self.prediction(entrees).',
              'Si predict != cible, on incrémente nb_erreurs et on pose erreur=cible−predict.',
              'Pour chaque j on ajoute taux*erreur*entrees[j] à self.poids[j], puis taux*erreur au biais. La méthode renvoie nb_erreurs.'
            ],
            'Recopie intégralement entrainement(self,echantillon,cibles,taux=0.1) en complétant les lignes demandées. Les mises à jour se font après chaque exemple ; utilise ton propre prediction pour une exécution locale.'
          ),
          a(
            '10',
            'Entraîner jusqu’à convergence',
            'Écris le programme du brouillon. Contrôle ciblé : après une époque renvoyant zéro erreur, faut-il continuer ? oui/non.',
            'non',
            [
              'Compte les époques à partir de la première réellement exécutée.',
              'La borne 1000 doit aussi fonctionner quand aucune convergence ne survient.'
            ],
            [
              'On crée detecteur=DetecteurSpam(2),emails=[[0,0],[0,1],[1,0],[1,1]] et spams=[0,0,0,1].',
              'On initialise resultat=-1, puis pour epoque dans range(1,1001), on appelle entrainement(emails,spams). Si ce nombre vaut 0, on affecte resultat=epoque et on sort.',
              'Enfin print(resultat) affiche soit le nombre d’époques exécutées jusqu’à une époque sans erreur, soit −1. Le contrôle ne prétend pas noter la syntaxe du programme rédigé.'
            ],
            'Écris un programme créant et entraînant le détecteur ET sur les quatre exemples du contexte, au plus 1000 époques, puis affichant le nombre d’époques requis pour ne plus faire d’erreur ou −1. Réutilise tes propres méthodes ; aucune solution d’entraînement n’est fournie avant correction.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Simuler le routage RIP',
        context: `Figure réseau transcrite : LAN192.168.20.0/24 (PC1=192.168.20.1) relié à R1 par 192.168.20.254 ; R1(172.24.0.1) — réseau172.24.0.0/30 — R2(172.24.0.2) ; R2(172.24.1.2) — réseau172.24.1.0/30 — R3(172.24.1.1) ; R3(192.168.40.254) relié au LAN192.168.40.0/24 (PC2=192.168.40.1). RIP mesure ici le nombre de routeurs à traverser, un réseau directement connecté ayant distance0.
Une adresse est un tuple de quatre octets. Suffixe s : les s premiers bits sont la partie réseau ; les autres sont la partie machine. Deux adresses réseau et diffusion sont réservées. L’opérateur & est le ET bit à bit.
File : enfiler(e),defiler(),est_vide(). Reseau possède adresse,masque,machines (adresse→file) et file (paquets en attente). Un paquet (orig,donnees) doit être distribué à toutes les machines sauf orig.
Routeur possède interfaces et table. Une Interface possède adresse,masque,file de réception et sortie (file du réseau). table associe réseau→(indice_interface,passerelle,distance). Une route directe a passerelle=None,distance=0. Les vecteurs reçus sont des couples (réseau,distance), transmis avec l’adresse de leur émetteur.`,
        questions: [
          a(
            '1',
            'Lire un préfixe réseau',
            'Quelle partie fixe en décimal pointé partagent les machines de 192.168.20.0/24 ? Donne les trois premiers octets.',
            '192.168.20',
            ['Un octet représente huit bits.', 'Le suffixe n’est pas un nombre de machines.'],
            [
              'Le préfixe /24 fixe 24 bits.',
              'Cela correspond aux trois premiers octets.',
              'La partie fixe est donc 192.168.20, tandis que le dernier octet désigne la partie machine.'
            ]
          ),
          a(
            '2',
            'Compter les machines',
            'Combien de machines au maximum dans un réseau de suffixe 30, après les deux adresses réservées ?',
            '2',
            [
              'Soustrais la taille du préfixe aux 32 bits IPv4.',
              'Retire les deux adresses réservées après avoir compté toutes les combinaisons.'
            ],
            [
              'Il reste 32−30=2 bits pour les adresses du réseau.',
              'Ils donnent 2²=4 adresses.',
              'Deux sont réservées : il reste 4−2=2 machines.'
            ]
          ),
          a(
            '3',
            'Construire la table de R2',
            'Rédige les quatre lignes de R2. Contrôle : donne les distances vers 192.168.20.0,172.24.0.0,172.24.1.0,192.168.40.0 dans cet ordre, en JSON.',
            '[1,0,0,1]',
            [
              'Les deux réseaux de transit touchent directement R2.',
              'Pour un LAN distant, la passerelle est l’interface du routeur voisin sur le même transit.'
            ],
            [
              'R2 est directement relié à 172.24.0.0/30 via 172.24.0.2 et à 172.24.1.0/30 via 172.24.1.2 : distances 0,passerelles absentes.',
              'Vers 192.168.20.0/24, il utilise interface172.24.0.2,passerelle172.24.0.1,distance1.',
              'Vers 192.168.40.0/24, il utilise interface172.24.1.2,passerelle172.24.1.1,distance1.'
            ],
            'Donne la table complète de R2 avec Destination,Interface,Passerelle,Distance, selon la figure réseau transcrite. La vérification numérique ne contrôle que les quatre distances.'
          ),
          a(
            '4',
            'Construire un masque',
            'Donne le masque /30 comme liste JSON de quatre octets.',
            '[255,255,255,252]',
            [
              'Place trente bits à 1, puis les deux bits machine à 0.',
              'Le dernier octet n’est pas tout à 1.'
            ],
            [
              'Les trois premiers octets contiennent 24 bits à 1 : 255 chacun.',
              'Il reste six bits à 1 suivis de deux zéros : 11111100.',
              'Ce dernier octet vaut 252 ; le masque est (255,255,255,252).'
            ]
          ),
          a(
            '5',
            'Comprendre le masque 255',
            '255 en binaire sur huit bits contient-il seulement des 1 ? oui/non.',
            'oui',
            [
              'Utilise la table de vérité du ET avec 1.',
              'A reste dans l’intervalle des valeurs d’un octet.'
            ],
            [
              '255 vaut 11111111 sur huit bits.',
              'Pour chaque bit a, l’égalité a ET 1 = a laisse la valeur inchangée.',
              'Ainsi 255 & A = A pour tout entier A entre 0 et 255.'
            ],
            'Explique bit par bit pourquoi 255 & A = A pour tout entier A compris entre 0 et 255.'
          ),
          a(
            '6',
            'Comparer deux réseaux',
            'Les adresses (172,20,189,8) et (172,20,191,203) appartiennent-elles au même réseau avec masque (255,255,252,0) ? oui/non.',
            'oui',
            [
              'Calcule les quatre ET avec le masque.',
              'Ne compare pas directement les octets variables des adresses.'
            ],
            [
              'Les deux premiers octets restent 172 et 20.',
              '189=10111101 et 191=10111111 donnent tous deux 10111100=188 avec 252=11111100.',
              'Le dernier octet masqué vaut 0 dans les deux cas : le réseau commun est 172.20.188.0.'
            ],
            'Justifie l’appartenance au même réseau en calculant les résultats du masquage des deux adresses.'
          ),
          p(
            '7',
            'Programmer le masquage',
            'Écris meme_reseau(adresse1,adresse2,masque), qui compare les quatre octets masqués et renvoie un booléen.',
            'meme_reseau',
            'adresse1, adresse2, masque',
            `def meme_reseau(adresse1, adresse2, masque):
    for i in range(4):
        octet1 = adresse1[i] & masque[i]
        octet2 = adresse2[i] & masque[i]
        if octet1 != octet2:
            return False
    return True`,
            [
              [
                [
                  [192, 168, 1, 2],
                  [192, 168, 1, 9],
                  [255, 255, 255, 0]
                ],
                true
              ],
              [
                [
                  [10, 0, 0, 1],
                  [10, 1, 0, 1],
                  [255, 255, 0, 0]
                ],
                false
              ],
              [
                [
                  [1, 2, 3, 4],
                  [9, 8, 7, 6],
                  [0, 0, 0, 0]
                ],
                true
              ]
            ],
            [
              'Une seule différence suffit pour exclure un réseau commun.',
              'Le renvoi True doit attendre les quatre comparaisons.'
            ],
            [
              'Les indices de adresse1 et masque sont i ; octet2 = adresse2[i] & masque[i].',
              'Si octet1 != octet2 on renvoie False immédiatement.',
              'Après la boucle, sans aucune différence trouvée, on renvoie True.'
            ]
          ),
          p(
            '8',
            'Diffuser les paquets',
            'Adaptation : diffuser(paquets,machines) reçoit une file FIFO représentée par une liste de [orig,donnees] et un dictionnaire adresse→liste de réception. Vide paquets, distribue chaque paquet aux adresses différentes de orig, et renvoie machines. Les adresses sont ici des chaînes pour JSON.',
            'diffuser',
            'paquets, machines',
            `def diffuser(paquets, machines):
    while paquets:
        paquet = paquets.pop(0)
        orig,donnees = paquet
        for m in machines:
            if m != orig:
                machines[m].append(paquet)
    return machines`,
            [
              [[[['a', 'x']], { a: [], b: [] }], { a: [], b: [['a', 'x']] }],
              [[[], { a: [] }], { a: [] }],
              [
                [
                  [
                    ['z', 1],
                    ['a', 2]
                  ],
                  { a: [], b: [] }
                ],
                {
                  a: [['z', 1]],
                  b: [
                    ['z', 1],
                    ['a', 2]
                  ]
                }
              ]
            ],
            [
              'Défile toujours le paquet le plus ancien.',
              'Le destinataire à exclure est l’émetteur du paquet courant.'
            ],
            [
              'La boucle officielle est while not self.file.est_vide(), puis paquet=self.file.defiler().',
              'Après orig,donnees=paquet, on parcourt self.machines.',
              'Si m != orig, on appelle self.machines[m].enfiler(paquet). La version testée utilise des listes pour les files.'
            ]
          ),
          a(
            '9',
            'Mettre à jour une table concrète',
            'Contexte local : table initiale {172.64.0.0:[1,null,0],172.60.0.0:[0,172.58.0.2,1],192.168.47.0:[0,172.58.0.2,2],172.62.0.0:[0,172.58.0.2,2]}. Vecteurs reçus de 172.64.0.2 sur interface1 : (192.168.72.0,0),(172.62.0.0,0),(172.64.0.0,0),(172.60.0.0,1),(192.168.47.0,1). Donne en JSON le triplet du nouveau réseau 192.168.72.0 après la mise à jour, avec passerelle en chaîne.',
            '[1,"172.64.0.2",1]',
            [
              'Ajoute le coût de traversée du voisin à chaque distance annoncée.',
              'Une distance égale à la route connue ne l’améliore pas.'
            ],
            [
              '192.168.72.0 est nouveau : il reçoit (1,(172,64,0,2),1).',
              '172.62.0.0 passe de distance2 à1 via la même interface et passerelle.',
              'Les autres routes restent inchangées : 172.64.0.0 est directement connecté,172.60.0.0 a déjà distance1,192.168.47.0 conserve sa route de distance2.'
            ],
            'Écris le dictionnaire routeur_m.table complet après m_a_j((172,64,0,2),1,vecteurs), en justifiant chaque modification ou conservation. La donnée textuelle emploie des adresses pointées pour rendre les tuples lisibles.'
          ),
          p(
            '10',
            'Programmer Bellman-Ford',
            'Adaptation : m_a_j(table,passerelle,i_interf,vecteurs) reçoit des réseaux nommés par chaînes et des triplets [interface,passerelle,distance]. Ajoute les réseaux inconnus ou améliore les distances strictement. Renvoie [table,a_ete_modif] pour vérifier quand une annonce serait déclenchée.',
            'm_a_j',
            'table, passerelle, i_interf, vecteurs',
            `def m_a_j(table, passerelle, i_interf, vecteurs):
    a_ete_modif = False
    for adresse,d in vecteurs:
        if adresse not in table or d+1 < table[adresse][2]:
            table[adresse] = [i_interf,passerelle,d+1]
            a_ete_modif = True
    return [table,a_ete_modif]`,
            [
              [
                [{}, 'voisin', 1, [['A', 0]]],
                [{ A: [1, 'voisin', 1] }, true]
              ],
              [
                [{ A: [0, null, 0] }, 'voisin', 1, [['A', 0]]],
                [{ A: [0, null, 0] }, false]
              ],
              [
                [{ A: [0, 'ancien', 4] }, 'nouveau', 2, [['A', 1]]],
                [{ A: [2, 'nouveau', 2] }, true]
              ]
            ],
            [
              'Teste l’absence d’une clé avant de lire son ancienne distance.',
              'L’amélioration doit être stricte, en ajoutant un saut à la distance reçue.'
            ],
            [
              'La condition officielle est adresse not in self.table or d+1 < self.table[adresse][2].',
              'Quand elle est vraie on écrit le triplet (i_interf,passerelle,d+1) et a_ete_modif=True.',
              'Après le parcours, la méthode officielle appelle envoyer_vecteurs(i_interf) seulement si la table a changé ; la version testée renvoie cet indicateur.'
            ]
          ),
          p(
            '11',
            'Éviter les annonces de retour',
            'Adaptation : vecteurs(table,i) renvoie [adresse,distance] pour les routes dont l’interface mémorisée diffère de i, dans l’ordre du dictionnaire.',
            'vecteurs',
            'table, i',
            `def vecteurs(table, i):
    res = []
    for adresse in table:
        i_interf,passerelle,dist = table[adresse]
        if i_interf != i:
            res.append([adresse,dist])
    return res`,
            [
              [[{ A: [0, null, 0], B: [1, 'v', 2] }, 0], [['B', 2]]],
              [[{}, 1], []],
              [[{ A: [0, null, 0] }, -1], [['A', 0]]]
            ],
            [
              'Le filtre porte sur l’interface de la route, pas sur sa distance.',
              'L’annonce transporte seulement le réseau et sa distance.'
            ],
            [
              'On extrait i_interf,passerelle,dist de chaque triplet.',
              'La ligne 5 est if i_interf != i:.',
              'La ligne 6 ajoute (adresse,dist) : une route apprise sur l’interface d’envoi n’est pas annoncée par cette interface.'
            ]
          ),
          p(
            '12',
            'Envoyer par les autres interfaces',
            'Adaptation : envoyer_vecteurs(adresses,vecteurs_par_interface,i_interf) reçoit les adresses de chaque interface et ses vecteurs déjà calculés. Renvoie les paquets à envoyer sous la forme [[indice,[adresse,vecteurs]],…], dans l’ordre des interfaces sauf i_interf. -1 ne supprime aucune interface.',
            'envoyer_vecteurs',
            'adresses, vecteurs_par_interface, i_interf',
            `def envoyer_vecteurs(adresses, vecteurs_par_interface, i_interf):
    paquets = []
    for i in range(len(adresses)):
        if i != i_interf:
            paquet = [adresses[i],vecteurs_par_interface[i]]
            paquets.append([i,paquet])
    return paquets`,
            [
              [[['a', 'b'], [[['X', 0]], [['Y', 1]]], 0], [[1, ['b', [['Y', 1]]]]]],
              [[['a'], [[]], -1], [[0, ['a', []]]]],
              [[['a'], [[]], 0], []]
            ],
            [
              'Le paquet doit porter l’adresse de l’interface qui l’émet.',
              'La file d’envoi et la file de réception d’une interface ont des rôles différents.'
            ],
            [
              'On filtre avec if i != i_interf, puis adresse=self.interfaces[i].adresse.',
              'Les vecteurs sont calculés par self.vecteurs(i) ; on forme paquet=(adresse,v).',
              'On enfile dans self.interfaces[i].sortie, la file du réseau. La version testée expose les paquets au lieu d’utiliser les objets File.'
            ]
          ),
          a(
            '13',
            'Simuler la convergence',
            'Dans la boucle générale : après diffuser sur chaque réseau puis traitement sur chaque routeur, doit-on continuer si au moins une file de réseau est non vide ? oui/non.',
            'oui',
            [
              'Un traitement peut produire de nouvelles annonces.',
              'Le test d’arrêt doit être fait après leur production.'
            ],
            [
              'Avant la boucle, chaque routeur appelle envoyer_vecteurs(-1).',
              'À chaque tour on appelle reseau.diffuser() pour tous les réseaux puis routeur.traitement() pour tous les routeurs.',
              'On pose continuer=False puis on le remet à True si un reseau.file n’est pas vide. La boucle s’arrête seulement quand aucun paquet n’attend dans les réseaux.'
            ],
            'Complète le script à partir de continuer=True et while continuer:, en écrivant les deux parcours puis le calcul du booléen d’arrêt. Utilise les méthodes données ; les réponses des autres questions ne sont pas fournies dans un auxiliaire de test.'
          )
        ]
      }
    ]
  }
};

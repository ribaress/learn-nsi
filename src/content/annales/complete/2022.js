import { answer, python, sql } from '../helpers.js';
import { tuple } from '../../../domain/python-value.js';

function a(question, title, prompt, value, hints, resolution, writingPrompt) {
  return answer(title, prompt, value, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1],
    ...(writingPrompt ? { writingPrompt } : {})
  });
}
function p(
  question,
  title,
  prompt,
  name,
  parameters,
  body,
  cases,
  hints,
  resolution,
  prefix = '',
  suffix = ''
) {
  const signature = `def ${name}(${parameters}):\n`;
  return python(
    title,
    prompt,
    suffix ? 'verifier' : name,
    prefix + signature + '    pass\n' + suffix,
    prefix + signature + body + '\n' + suffix,
    cases,
    hints,
    resolution,
    { question, guidance: hints[0], pitfall: hints[1] }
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
const file = `def creer_file_vide(): return []
def est_vide(F): return len(F) == 0
def enfiler(F, e): F.append(e)
def defiler(F): return F.pop(0)
`;
const panier = `class Panier:
    def __init__(self): self.articles = []
    def est_vide(self): return len(self.articles) == 0
    def enfiler(self, e): self.articles.append(e)
    def defiler(self): return self.articles.pop(0)
`;
const article1 = [31002, 'café noir', 1.5, 50525];
const article2 = [52, 'pain', 2, 50625];
const article3 = [53, 'lait', 1, 50900];
const documents = {
  Administratif: { 'certificat JDC.pdf': 1500, 'attestation recensement.pdf': 850 },
  Cours: {
    NSI: { 'TP.html': 60, 'dm.odt': 345 },
    Philo: { 'Tractatus logico-philosophicus.epub': 2600 }
  },
  'liste de courses.txt': 24
};
const parcourir = `def Parcourir(racine, adr):
    dossier = racine
    for nom_dossier in adr:
        dossier = dossier[nom_dossier]
    return dossier
`;
const centres = [
  [213, 'Amiens', 49.894, 2.293, 60],
  [138, 'Grenoble', 45.185, 5.723, 550],
  [263, 'Brest', 48.388, -4.49, 52],
  [185, 'Tignes', 45.469, 6.909, 2594],
  [459, 'Nice', 43.706, 7.262, 260],
  [126, 'Le Puy-en-Velay', 45.042, 3.888, 744],
  [317, 'Gérardmer', 48.073, 6.879, 855]
];
const mesures = [
  [1566, 138, '2021-10-29', 8, 1015, 3],
  [1568, 213, '2021-10-29', 15.1, 1011, 0],
  [2174, 126, '2021-10-30', 18.2, 1023, 0],
  [2200, 185, '2021-10-30', 5.6, 989, 20],
  [2232, 459, '2021-10-31', 25, 1035, 0],
  [2514, 213, '2021-10-31', 17.4, 1020, 0],
  [2563, 126, '2021-11-01', 10.1, 1005, 15],
  [2592, 459, '2021-11-01', 23.3, 1028, 2],
  [3425, 317, '2021-11-02', 9, 1012, 13],
  [3430, 138, '2021-11-02', 7.5, 996, 16],
  [3611, 263, '2021-11-03', 13.9, 1005, 8],
  [3625, 126, '2021-11-03', 10.8, 1008, 8]
];
const meteo = `CREATE TABLE Centres(id_centre INTEGER PRIMARY KEY,nom_ville TEXT,latitude REAL,longitude REAL,altitude REAL);
CREATE TABLE Mesures(id_mesure INTEGER PRIMARY KEY,id_centre INTEGER REFERENCES Centres(id_centre),date TEXT,temperature REAL,pression INTEGER,pluviometrie REAL);
INSERT INTO Centres VALUES (213,'Amiens',49.894,2.293,60),(138,'Grenoble',45.185,5.723,550),(263,'Brest',48.388,-4.49,52),(185,'Tignes',45.469,6.909,2594),(459,'Nice',43.706,7.262,260),(126,'Le Puy-en-Velay',45.042,3.888,744),(317,'Gérardmer',48.073,6.879,855);
INSERT INTO Mesures VALUES (1566,138,'2021-10-29',8,1015,3),(1568,213,'2021-10-29',15.1,1011,0),(2174,126,'2021-10-30',18.2,1023,0),(2200,185,'2021-10-30',5.6,989,20),(2232,459,'2021-10-31',25,1035,0),(2514,213,'2021-10-31',17.4,1020,0),(2563,126,'2021-11-01',10.1,1005,15),(2592,459,'2021-11-01',23.3,1028,2),(3425,317,'2021-11-02',9,1012,13),(3430,138,'2021-11-02',7.5,996,16),(3611,263,'2021-11-03',13.9,1005,8),(3625,126,'2021-11-03',10.8,1008,8);`;
const vacances = `CREATE TABLE Station(nomStation TEXT PRIMARY KEY,ville TEXT,region TEXT);
CREATE TABLE Sport(nomSport TEXT,nomStation TEXT REFERENCES Station(nomStation),prix INTEGER,PRIMARY KEY(nomSport,nomStation));
CREATE TABLE Client(cID INTEGER PRIMARY KEY,nom TEXT,prenom TEXT,mail TEXT);
CREATE TABLE Sejour(cID INTEGER REFERENCES Client(cID),semaine INTEGER,annee INTEGER,nomStation TEXT,nomSport TEXT,FOREIGN KEY(nomSport,nomStation) REFERENCES Sport(nomSport,nomStation));
INSERT INTO Station VALUES ('La tramontane catalane','Leucate','Occitanie'),('La baie sauvage','La Torche','Bretagne'),('La pinède','Calvi','Corse');
INSERT INTO Sport VALUES ('planche à voile','La tramontane catalane',1200),('kitesurf','La tramontane catalane',1100),('plongée','La baie sauvage',950);
INSERT INTO Client VALUES (1,'GENEREUX','Eric','eric.genereux@mail.fr'),(2,'PIERRE','Daniel','daniel.pierre@mail.fr'),(3,'JOLY','Emilie','emilie.joly@mail.fr');
INSERT INTO Sejour VALUES (1,26,2020,'La tramontane catalane','planche à voile'),(1,38,2020,'La tramontane catalane','planche à voile'),(2,33,2020,'La baie sauvage','plongée');`;
const pays = [
  'Italie',
  ['France', ['Autriche', null, null], ['Hongrie', null, null]],
  ['Suede', ['Norvege', null, null], null]
];
const arbreAPI = `def est_vide(arb): return arb is None
def racine(arb): return arb[0]
def gauche(arb): return arb[1]
def droite(arb): return arb[2]
`;

export default {
  'annale-2022-centres-etrangers-dates': {
    title: 'Centres étrangers 2022 — sujet intégral, groupe 1',
    introduction:
      'Les cinq exercices officiels : calendrier, panier FIFO, arborescence de fichiers, relevés SQL, systèmes sur puce et réseaux.',
    prerequisites: [
      'Listes, tuples, dictionnaires et programmation objet Python.',
      'Structures FIFO et effets de bord.',
      'Requêtes SQL, IPv4 et critères de routage.'
    ],
    adaptation:
      'La syntaxe jours.index[element] du sujet est corrigée en jours.index(element). Les scripts deviennent des fonctions testables ; les méthodes de Panier sont rédigées dans un corps de fonction recevant self puis attachées à la classe par l’enveloppe. Les dessins et justifications sont conservés en brouillon et accompagnés de contrôles de résultats. Les espaces finaux accidentels des noms de fichiers du sujet sont retirés pour rester cohérent avec ses appels. Les anciens ateliers du calendrier sont conservés.',
    inventory: [
      'e1:1a',
      'e1:1b',
      'e1:2',
      'e1:3a',
      'e1:3b',
      'e1:4a',
      'e1:4b',
      'e2:1',
      'e2:2',
      'e2:3',
      'e2:4',
      'e3:1',
      'e3:2a',
      'e3:2b',
      'e3:3a',
      'e3:3b',
      'e3:4',
      'e4:1a',
      'e4:1b',
      'e4:2a',
      'e4:2b',
      'e4:2c',
      'e4:3a',
      'e4:3b',
      'e4:4a',
      'e4:4b',
      'e5:1a',
      'e5:1b',
      'e5:1c',
      'e5:2a',
      'e5:2b',
      'e5:2c',
      'e5:3a',
      'e5:3b',
      'e5:4'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Calendrier',
        context:
          'jours=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"]. mois associe 1..12 à (nom,durée) : janvier31, février28, mars31, avril30, mai31, juin30, juillet31, aout31, septembre30, octobre31, novembre30, décembre31. Une date est (nom_jour,numero_jour,numero_mois,annee). Février compte toujours 28 jours.',
        questions: [
          a(
            '1a',
            'Accéder au lundi',
            'Quelle expression Python, utilisant un indice numérique, obtient lundi dans jours ?',
            'jours[1]',
            [
              'Le premier élément possède l’indice zéro.',
              'Le deuxième élément ne porte donc pas l’indice 2.'
            ],
            [
              'dimanche est à l’indice 0.',
              'lundi est le deuxième élément, à l’indice 1.',
              'L’expression demandée est jours[1].'
            ]
          ),
          { question: '1b', reuse: 0 },
          a(
            '2',
            'Avancer de n jours',
            'Complète numero_jour = (jours.index(...) + ...) % ... . Donne uniquement les trois expressions à insérer, sous forme de liste JSON de chaînes.',
            '["j","n","7"]',
            [
              'Il faut partir de la position du jour nommé j.',
              'La longueur du cycle est sept, indépendamment du mois.'
            ],
            [
              'jours.index(j) donne l’indice du jour actuel.',
              'Ajouter n déplace cet indice de n positions.',
              'Le modulo 7 ramène le résultat entre 0 et 6 : numero_jour=(jours.index(j)+n)%7. La méthode index utilise des parenthèses.'
            ]
          ),
          a(
            '3a',
            'Lire la durée de mars',
            'Donne l’expression Python qui lit le nombre de jours de mars dans mois.',
            'mois[3][1]',
            [
              'Le numéro du mois est une clé du dictionnaire.',
              'Dans le tuple, l’indice 0 donne le nom et l’indice 1 la durée.'
            ],
            [
              'La clé de mars est 3.',
              'mois[3] donne le tuple ("mars",31).',
              'Le deuxième élément se lit avec [1] : mois[3][1] vaut 31.'
            ]
          ),
          { question: '3b', reuse: 1 },
          a(
            '4a',
            'Lire le mois d’une date',
            'Pour date=("samedi",21,10,1995), que renvoie mois[date[2]][1] ?',
            '31',
            [
              'Repère d’abord la troisième composante du tuple date.',
              'date[2] est le mois, pas le jour du mois.'
            ],
            [
              'date[2] vaut 10.',
              'mois[10] vaut ("octobre",31).',
              'Son élément d’indice 1 vaut 31 : c’est la durée du mois d’octobre.'
            ]
          ),
          { question: '4b', reuse: 2 }
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Panier automatique',
        context:
          panier +
          '\nChaque article est (code_barre,designation,prix,horaire_scan). Le prix est à l’indice 2 et l’horaire en secondes à l’indice 3. Exemple (31002,"café noir",1.50,50525). Utilise uniquement est_vide, enfiler, defiler et le constructeur dans les méthodes à écrire ; les enveloppes de test relisent ensuite les données.',
        questions: [
          a(
            '1',
            'Scanner un article',
            'Donne l’instruction Python qui ajoute (31002,"café noir",1.50,50525) au panier1. Utilise des guillemets doubles et aucun espace superflu.',
            'panier1.enfiler((31002,"café noir",1.50,50525))',
            [
              'On ajoute à la fin de la file avec la primitive appropriée.',
              'Le tuple est un seul argument : garde ses propres parenthèses.'
            ],
            [
              'panier1 est l’objet qui reçoit le nouvel article.',
              'enfiler place un élément à la fin de la file.',
              'L’appel est panier1.enfiler((31002,"café noir",1.50,50525)). Aucun résultat n’est renvoyé par cette méthode.'
            ]
          ),
          p(
            '2',
            'Transférer un autre panier',
            'Écris remplir(self, panier_temp), adaptation de la méthode : transfère tous les articles de panier_temp à la fin de self. L’enveloppe construit les objets puis contrôle les deux paniers.',
            'remplir',
            'self, panier_temp',
            '    while not panier_temp.est_vide():\n        article = panier_temp.defiler()\n        self.enfiler(article)',
            [
              [
                [[], []],
                [[], []]
              ],
              [
                [[article1], [article2, article3]],
                [[article1, article2, article3], []]
              ],
              [
                [[], [article1]],
                [[article1], []]
              ]
            ],
            [
              'La boucle teste le panier source.',
              'Défiler le destinataire supprimerait ses achats déjà présents.'
            ],
            [
              'On boucle tant que panier_temp n’est pas vide.',
              'Chaque tour retire son premier article puis l’ajoute à la fin de self.',
              'L’ordre des articles est préservé et panier_temp termine vide. Les trois blancs du sujet sont est_vide(),defiler(),enfiler.'
            ],
            panier,
            '\ndef verifier(articles, temporaires):\n    P, Q = Panier(), Panier()\n    for a in articles: P.enfiler(a)\n    for a in temporaires: Q.enfiler(a)\n    remplir(P, Q)\n    return [P.articles, Q.articles]\n'
          ),
          p(
            '3',
            'Totaliser sans perdre les articles',
            'Écris prix_total(self), la méthode de Panier qui renvoie la somme des prix et conserve tous les articles dans le même ordre. L’enveloppe contrôle montant et contenu.',
            'prix_total',
            'self',
            '    temp = Panier()\n    total = 0\n    while not self.est_vide():\n        article = self.defiler()\n        total += article[2]\n        temp.enfiler(article)\n    while not temp.est_vide():\n        self.enfiler(temp.defiler())\n    return total',
            [
              [[[]], [0, []]],
              [[[article1]], [1.5, [article1]]],
              [[[article1, article2, article3]], [4.5, [article1, article2, article3]]]
            ],
            [
              'Sauvegarde chaque article dans un panier temporaire.',
              'Additionne le prix à l’indice 2, pas l’horaire à l’indice 3.'
            ],
            [
              'On initialise un total et un panier temporaire.',
              'On défile les articles, on ajoute leur prix, puis on les conserve dans le panier temporaire.',
              'Un second transfert reconstitue self dans son ordre initial avant de renvoyer le total. Le panier vide donne 0.'
            ],
            panier,
            '\ndef verifier(articles):\n    P = Panier()\n    for a in articles: P.enfiler(a)\n    total = prix_total(P)\n    return [total, P.articles]\n'
          ),
          p(
            '4',
            'Mesurer la durée des courses',
            'Écris duree_courses(self). Renvoie dernier horaire moins premier horaire, ou 0 pour un panier vide. Tu peux consommer la file.',
            'duree_courses',
            'self',
            '    if self.est_vide():\n        return 0\n    premier = self.defiler()[3]\n    dernier = premier\n    while not self.est_vide():\n        dernier = self.defiler()[3]\n    return dernier - premier',
            [
              [[[]], 0],
              [[[article1]], 0],
              [[[article1, article2, article3]], 375]
            ],
            [
              'Conserve l’horaire du premier article avant de continuer.',
              'Un panier d’un seul article a une durée nulle.'
            ],
            [
              'Le cas vide renvoie immédiatement 0.',
              'Pour un panier non vide, on mémorise le premier horaire puis on actualise le dernier à chaque retrait.',
              'La différence dernier-premier est la durée, ici 50900-50525=375 secondes. On accepte de vider le panier.'
            ],
            panier,
            '\ndef verifier(articles):\n    P = Panier()\n    for a in articles: P.enfiler(a)\n    return duree_courses(P)\n'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Dossiers et fichiers',
        context:
          'Documents = ' +
          JSON.stringify(documents, null, 2) +
          '\nUn dictionnaire est un dossier ; une valeur numérique est la taille en ko d’un fichier. L’adresse est une liste des noms de dossiers depuis la racine. Pour Ajouter, on suppose que le nouveau nom n’existe pas encore. Les noms sont normalisés sans espaces finaux pour correspondre aux appels du sujet.',
        questions: [
          a(
            '1',
            'Dessiner l’arborescence',
            'Dessine l’arbre de Documents en indiquant dossiers et fichiers avec leurs tailles. Contrôle : combien de fichiers contient toute cette arborescence ?',
            '6',
            [
              'Ne confonds pas les dictionnaires de dossiers avec les tailles de fichiers.',
              'Compte aussi les fichiers situés dans les sous-dossiers imbriqués.'
            ],
            [
              'Administratif contient certificat JDC.pdf (1500) et attestation recensement.pdf (850).',
              'Cours contient NSI avec TP.html (60) et dm.odt (345), puis Philo avec Tractatus logico-philosophicus.epub (2600).',
              'La racine contient aussi liste de courses.txt (24). Il y a six fichiers en tout.'
            ],
            'Dessine Documents, ses trois entrées, les sous-dossiers Cours/NSI et Cours/Philo, puis chaque feuille avec sa taille. Le nombre de fichiers est une vérification ciblée.'
          ),
          p(
            '2a',
            'Descendre dans une adresse',
            'Écris Parcourir(racine, adr), qui renvoie le contenu du dossier ciblé. Les adresses sont valides ; une adresse vide désigne la racine.',
            'Parcourir',
            'racine, adr',
            '    dossier = racine\n    for nom_dossier in adr:\n        dossier = dossier[nom_dossier]\n    return dossier',
            [
              [[documents, ['Cours', 'Philo']], { 'Tractatus logico-philosophicus.epub': 2600 }],
              [[documents, []], documents],
              [[documents, ['Cours', 'NSI']], { 'TP.html': 60, 'dm.odt': 345 }]
            ],
            [
              'La variable dossier désigne le niveau courant.',
              'À chaque tour, pars du dossier courant plutôt que de recommencer à la racine.'
            ],
            [
              'On commence avec dossier=racine.',
              'Chaque nom de adr remplace dossier par dossier[nom_dossier].',
              'Après la dernière étape, dossier est le sous-dictionnaire ciblé. La ligne 4 attend donc dossier=dossier[nom_dossier].'
            ]
          ),
          a(
            '2b',
            'Afficher la taille d’un fichier',
            'Afficher appelle Parcourir puis print(dossier[nom_fichier]). Qu’affiche Afficher(Documents,["Cours","NSI"],"TP.html") ?',
            '60',
            [
              'Parcours d’abord Cours, puis NSI.',
              'La fonction affiche la valeur du fichier, pas son nom.'
            ],
            [
              'Parcourir atteint Documents["Cours"]["NSI"].',
              'Le nom TP.html y est associé à 60.',
              'L’instruction print affiche 60, exprimé en ko.'
            ]
          ),
          a(
            '3a',
            'Corriger l’affectation',
            'Ajouter_fichier calcule dossier=Parcourir(racine,adr), puis écrit à tort taille=dossier[nom_fichier]. Donne la ligne correcte sans espaces.',
            'dossier[nom_fichier]=taille',
            [
              'Le côté gauche d’une affectation est la destination modifiée.',
              'Lire une clé encore absente provoquerait KeyError au lieu d’ajouter le fichier.'
            ],
            [
              'La fonction doit modifier le dictionnaire atteint, pas la variable taille.',
              'L’instruction erronée inverse la source et la destination et tente de lire une clé nouvelle.',
              'La correction de la ligne 3 est dossier[nom_fichier]=taille. Elle associe le nom à la taille fournie.'
            ],
            'Identifie la ligne erronée, explique ce qu’elle essaie de faire et propose sa correction.'
          ),
          p(
            '3b',
            'Créer un sous-dossier vide',
            'Écris Ajouter_dossier(racine,adr,nom_dossier). Elle modifie racine en ajoutant un dictionnaire vide à l’adresse donnée. L’enveloppe renvoie toute la racine pour contrôler la modification.',
            'Ajouter_dossier',
            'racine, adr, nom_dossier',
            '    dossier = Parcourir(racine, adr)\n    dossier[nom_dossier] = {}',
            [
              [[{}, [], 'A'], { A: {} }],
              [[{ A: { 'x.txt': 4 } }, ['A'], 'B'], { A: { 'x.txt': 4, B: {} } }],
              [[{ A: {} }, [], 'C'], { A: {}, C: {} }]
            ],
            [
              'Atteins le dossier parent avant d’affecter le nouveau nom.',
              'Un dossier vide est {}, pas une liste et pas la valeur 0.'
            ],
            [
              'Parcourir renvoie le dictionnaire parent visé.',
              'On lui ajoute la clé nom_dossier associée à {}.',
              'Comme on modifie l’objet déjà contenu dans racine, le changement y est visible. Aucun return n’est nécessaire dans la fonction originale.'
            ],
            parcourir,
            '\ndef verifier(racine, adr, nom):\n    Ajouter_dossier(racine, adr, nom)\n    return racine\n'
          ),
          p(
            '4',
            'Sommer un dossier sans sous-dossier',
            'Écris taille(dossier), lorsque toutes les valeurs sont des tailles de fichiers numériques. Renvoie leur somme en ko.',
            'taille',
            'dossier',
            '    total = 0\n    for nom in dossier:\n        total += dossier[nom]\n    return total',
            [
              [[{}], 0],
              [[{ a: 60, b: 345 }], 405],
              [[{ 'rapport.pdf': 450, 'jingle.mp3': 4800 }], 5250]
            ],
            [
              'La boucle parcourt les noms et lit leurs valeurs.',
              'Le sujet exclut les sous-dossiers pour cette question : pas besoin de récursivité.'
            ],
            [
              'On initialise total à 0.',
              'On ajoute chaque valeur du dictionnaire, correspondant à une taille de fichier.',
              'On renvoie après la boucle ; le dossier vide donne 0 et NSI totalise 405 ko.'
            ]
          )
        ]
      },
      {
        id: 'e4',
        title: 'Exercice 4 — Base météorologique',
        context:
          'Schémas : Centres(id_centre,nom_ville,latitude,longitude,altitude) ; Mesures(id_mesure,id_centre,date,temperature,pression,pluviometrie). Les valeurs sont les extraits officiels, reproduits dans le laboratoire SQL.\nCentres : ' +
          JSON.stringify(centres) +
          '\nMesures : ' +
          JSON.stringify(mesures),
        questions: [
          a(
            '1a',
            'Identifier chaque mesure',
            'Propose la clé primaire de Mesures et justifie. Donne son nom.',
            'id_mesure',
            [
              'Une même station peut avoir plusieurs mesures.',
              'La date n’est pas unique entre les centres.'
            ],
            [
              'id_mesure est l’identifiant attribué à chaque relevé.',
              'Dans l’extrait il distingue toutes les lignes ; id_centre et date se répètent.',
              'On le choisit comme clé primaire avec contrainte d’unicité et de non-nullité.'
            ],
            'Explique les deux propriétés de la clé primaire et pourquoi id_centre seul ne convient pas.'
          ),
          a(
            '1b',
            'Relier les deux tables',
            'Quel attribut sert à joindre Centres et Mesures ?',
            'id_centre',
            [
              'Chaque mesure appartient à un centre.',
              'Des noms de ville identiques ne sont pas une garantie d’identité.'
            ],
            [
              'Centres identifie ses lignes par id_centre.',
              'Mesures stocke ce même identifiant pour indiquer le centre ayant effectué le relevé.',
              'La condition de jointure est Centres.id_centre=Mesures.id_centre.'
            ]
          ),
          s(
            '2a',
            'Lire le filtre d’altitude',
            'Reproduis SELECT * FROM Centres WHERE altitude>500 et indique dans le brouillon ses quatre lignes.',
            meteo,
            'SELECT * FROM Centres WHERE altitude>500;',
            [centres[1], centres[3], centres[5], centres[6]],
            [
              'La comparaison est stricte.',
              'SELECT * conserve toutes les colonnes des lignes retenues.'
            ],
            [
              '550,2594,744 et 855 sont supérieurs à 500.',
              'Les centres sont Grenoble,Tignes,Le Puy-en-Velay et Gérardmer.',
              'Les quatre lignes complètes sont renvoyées ; Amiens,Brest et Nice sont exclus.'
            ],
            {
              writingPrompt:
                'Prévois les quatre lignes complètes du résultat avant de lancer la requête.'
            }
          ),
          s(
            '2b',
            'Encadrer une altitude',
            'Écris la requête donnant seulement les noms des villes dont le centre est situé entre 700 et 1200 mètres, bornes incluses.',
            meteo,
            'SELECT nom_ville FROM Centres WHERE altitude>=700 AND altitude<=1200;',
            [['Le Puy-en-Velay'], ['Gérardmer']],
            [
              'Combine les deux bornes avec AND.',
              'OR conserverait quasiment toutes les altitudes.'
            ],
            [
              'On sélectionne la colonne nom_ville.',
              'On exige altitude>=700 et altitude<=1200 simultanément.',
              'Seuls Le Puy-en-Velay (744) et Gérardmer (855) conviennent.'
            ]
          ),
          s(
            '2c',
            'Trier les villes à l’est',
            'Renvoie longitude puis nom_ville pour longitude>5, en ordre alphabétique croissant des villes.',
            meteo,
            'SELECT longitude,nom_ville FROM Centres WHERE longitude>5 ORDER BY nom_ville;',
            [
              [5.723, 'Grenoble'],
              [6.879, 'Gérardmer'],
              [7.262, 'Nice'],
              [6.909, 'Tignes']
            ],
            [
              'Le tri porte sur le nom, même si la longitude est la première colonne affichée.',
              'La borne 5 n’est pas incluse dans >5.'
            ],
            [
              'On conserve Grenoble,Gérardmer,Nice,Tignes.',
              'SELECT longitude,nom_ville impose l’ordre des deux colonnes.',
              'ORDER BY nom_ville impose leur classement alphabétique. Le laboratoire utilise la collation SQLite pour les accents.'
            ],
            { ordered: true }
          ),
          s(
            '3a',
            'Lire une journée de mesures',
            'Reproduis la sélection de toutes les mesures du 30 octobre 2021 et écris ses deux lignes dans le brouillon.',
            meteo,
            "SELECT * FROM Mesures WHERE date='2021-10-30';",
            [mesures[2], mesures[3]],
            [
              'La date est écrite année-mois-jour.',
              'Il faut conserver tous les attributs, pas seulement la température.'
            ],
            [
              'Le filtre compare l’attribut date à 2021-10-30.',
              'Les mesures 2174 et 2200 portent cette date.',
              'La requête renvoie leurs lignes complètes, respectivement au Puy-en-Velay et à Tignes.'
            ]
          ),
          s(
            '3b',
            'Insérer un nouveau relevé',
            'Ajoute la mesure 3650 au centre 138 le 8 novembre 2021 : 11 °C,1013 hPa,0 mm.',
            meteo,
            "INSERT INTO Mesures VALUES (3650,138,'2021-11-08',11,1013,0);",
            [...mesures, [3650, 138, '2021-11-08', 11, 1013, 0]],
            [
              'Respecte l’ordre des six colonnes.',
              'Le centre existe déjà : seule la table Mesures reçoit une nouvelle ligne.'
            ],
            [
              'Le nouvel identifiant est 3650 et la référence du centre 138.',
              'La date est 2021-11-08 ; les trois grandeurs valent 11,1013,0.',
              'INSERT ajoute cette ligne sans changer les douze mesures initiales. Le contrôle relit toutes les mesures.'
            ],
            { verifyQuery: 'SELECT * FROM Mesures ORDER BY id_mesure;', ordered: true }
          ),
          s(
            '4a',
            'Comprendre une sous-requête',
            'Reproduis SELECT * FROM Centres WHERE latitude=(SELECT MIN(latitude) FROM Centres). Explique le sens géographique du résultat.',
            meteo,
            'SELECT * FROM Centres WHERE latitude=(SELECT MIN(latitude) FROM Centres);',
            [centres[4]],
            [
              'La sous-requête calcule d’abord une valeur unique minimale.',
              'Sous ces latitudes de l’hémisphère nord, une latitude plus petite signifie plus au sud.'
            ],
            [
              'MIN(latitude) calcule 43.706.',
              'La requête externe conserve les centres dont la latitude est égale à ce minimum.',
              'Elle renvoie la ligne de Nice, centre le plus au sud dans l’extrait. En cas d’égalité, plusieurs lignes pourraient être renvoyées.'
            ],
            {
              writingPrompt:
                'Explique les rôles de la sous-requête et de la requête externe, puis interprète géographiquement la ligne obtenue.'
            }
          ),
          s(
            '4b',
            'Croiser dates, températures et villes',
            'Donne sans doublons les villes où une température strictement inférieure à 10 °C a été relevée en octobre 2021.',
            meteo,
            "SELECT DISTINCT C.nom_ville FROM Centres C JOIN Mesures M ON C.id_centre=M.id_centre WHERE M.temperature<10 AND M.date>='2021-10-01' AND M.date<'2021-11-01';",
            [['Grenoble'], ['Tignes']],
            [
              'La ville est dans Centres, les températures et dates dans Mesures.',
              'Un relevé de novembre ne doit pas passer le filtre, même s’il fait froid.'
            ],
            [
              'On joint les tables sur id_centre.',
              'On combine température<10 et l’intervalle de dates allant du 1er octobre inclus au 1er novembre exclu.',
              'Grenoble (8 °C) et Tignes (5,6 °C) conviennent. DISTINCT élimine d’éventuels doublons de ville.'
            ]
          )
        ]
      },
      {
        id: 'e5',
        title: 'Exercice 5 — SoC et protocoles réseau',
        context:
          'SoC du sujet : BCM271, ARMv8 64 bits,4 cœurs,1.5 GHz,cache 1 MB,mémoire max 8 GB,GPU VideoCore VI,Ethernet 10/100/1000,USB2/3,HDMI2,Wi-Fi et Bluetooth ; BCM2835, ARMv6 32 bits,1 cœur,700 MHz (turbo 1 GHz),cache 128 KB,mémoire max 512 MB,sans interface réseau indiquée,USB2,HDMI1.3.\nifconfig : eth0 inet 10.0.2.15,netmask 255.255.255.0,broadcast 10.0.2.255,ether 08:00:27:8b:c3:91. Premier saut traceroute : _gateway(10.0.2.2).\nTables RIP résumées destination:direction/distance : R1={R2:R2/1,R3:R3/1,R4:R2/2,R5:R5/1}; R2={R1:R1/1,R3:R3/1,R4:R4/1,R5:R1/2}; R3={R1:R1/1,R2:R2/1,R4:R2/2,R5:R1/2}; R4={R1:R2/2,R2:R2/1,R3:R2/2,R5:R2/3}; R5={R1:R1/1,R2:R1/2,R3:R1/2,R4:R1/3}. Les débits directs sont R1-R2:10,R1-R3:100,R1-R5:10,R2-R3:100,R2-R4:10 Mbit/s. Pour OSPF, coût=100/débit en Mbit/s.',
        questions: [
          a(
            '1a',
            'Distinguer SoC et processeur',
            'Explique la différence. Contrôle ciblé : un SoC intègre-t-il seulement le processeur ? Réponds oui ou non.',
            'non',
            [
              'Le tableau contient des fonctions de calcul et de communication.',
              'Un nano-ordinateur comprend encore une carte et une alimentation autour du SoC.'
            ],
            [
              'Un microprocesseur classique assure principalement les fonctions de calcul et de commande.',
              'Un SoC rassemble sur une même puce le processeur et d’autres fonctions comme contrôleurs,interfaces et parfois mémoire ou GPU.',
              'Il n’est donc pas limité au processeur. Cette intégration rend possible une carte compacte.'
            ],
            'Compare précisément les fonctions intégrées d’un SoC à celles d’un microprocesseur classique.'
          ),
          a(
            '1b',
            'Identifier la connexion filaire',
            'Quel SoC du tableau fournit une interface réseau filaire ? Donne son identifiant tel qu’il figure dans ce tableau.',
            'BCM271',
            [
              'Cherche la ligne Interface réseau.',
              'USB seul n’est pas l’interface Ethernet intégrée demandée.'
            ],
            [
              'La colonne BCM271 mentionne Ethernet 10/100/1000M.',
              'La colonne BCM2835 porte un tiret sur cette ligne.',
              'D’après le tableau, BCM271 peut être raccordé directement à un réseau Ethernet. Un éventuel adaptateur externe n’est pas décrit.'
            ],
            'Justifie la réponse en citant la ligne du tableau et le type de port.'
          ),
          a(
            '1c',
            'Comparer la capacité de calcul',
            'Cite deux caractéristiques de calcul pertinentes. Contrôle : combien de cœurs possède le SoC le plus récent dans le tableau ?',
            '4',
            [
              'Compare le nombre de cœurs et la fréquence, par exemple.',
              'La fréquence seule ne mesure pas toutes les performances entre architectures différentes.'
            ],
            [
              'Le premier SoC a quatre cœurs contre un.',
              'Sa fréquence de base est 1.5 GHz contre 700 MHz ; son cache est également plus grand.',
              'Nombre de cœurs et fréquence sont deux critères pertinents, à compléter par l’architecture et les mesures de charge réelle.'
            ],
            'Donne deux caractéristiques chiffrées pour les deux SoC et explique leur intérêt pour la puissance de calcul.'
          ),
          a(
            '2a',
            'Comprendre l’adresse MAC',
            'Quel type d’interface est identifié par 08:00:27:8b:c3:91 dans la sortie ? Réponds Ethernet.',
            'Ethernet',
            [
              'La ligne commence par ether.',
              'Une adresse MAC identifie une interface de liaison, pas un réseau IP entier.'
            ],
            [
              '08:00:27:8b:c3:91 est une adresse MAC sur 48 bits.',
              'Elle identifie ici l’interface Ethernet eth0 au niveau liaison.',
              'Elle sert notamment à l’acheminement des trames sur le réseau local ; elle ne décrit pas l’adresse de la passerelle.'
            ],
            'Explique ce que représente une adresse MAC et distingue-la d’une adresse IPv4.'
          ),
          a(
            '2b',
            'Comprendre inet',
            '10.0.2.15 est l’adresse de quelle interface nommée dans la sortie ?',
            'eth0',
            [
              'Relis l’en-tête de la section ifconfig.',
              'L’adresse broadcast n’est pas l’adresse de l’ordinateur.'
            ],
            [
              'inet annonce l’adresse IPv4 configurée.',
              'Elle appartient ici à eth0 et vaut 10.0.2.15.',
              'Avec le masque 255.255.255.0, cette interface appartient au réseau 10.0.2.0/24.'
            ],
            'Précise ce que représente 10.0.2.15 et son rôle dans les échanges IP.'
          ),
          a(
            '2c',
            'Identifier la passerelle',
            'Quel type de matériel correspond au premier saut 10.0.2.2 ? Donne son rôle réseau en un mot.',
            'routeur',
            [
              'Le premier saut est nommé _gateway.',
              'Un switch local ne constitue généralement pas un saut IP de traceroute.'
            ],
            [
              'Les paquets destinés à un autre réseau passent par la passerelle.',
              'Le premier saut de traceroute identifie cette passerelle à 10.0.2.2.',
              'Il s’agit du routeur du réseau local, ici la box jouant ce rôle.'
            ],
            'Explique pourquoi le premier saut correspond à la box/routeur et non au destinataire final.'
          ),
          a(
            '3a',
            'Reconstituer le graphe RIP',
            'Reproduis le réseau à cinq routeurs. Contrôle : combien possède-t-il de liaisons directes non orientées ?',
            '5',
            [
              'Une destination de distance 1 est voisine directe.',
              'Ne compte pas deux fois une arête présente dans deux tables.'
            ],
            [
              'R1 est directement relié à R2,R3,R5.',
              'R2 est aussi relié à R3 et R4.',
              'Les cinq arêtes sont R1-R2,R1-R3,R1-R5,R2-R3,R2-R4. R5 n’a qu’un voisin.'
            ],
            'Dessine les routeurs et les cinq liaisons ; reporte leurs débits à partir du contexte.'
          ),
          a(
            '3b',
            'Choisir la route RIP',
            'Donne en JSON le chemin de R4 à R5 selon les tables RIP.',
            '["R4","R2","R1","R5"]',
            [
              'Lis la colonne direction pour la destination R5 à chaque routeur.',
              'RIP minimise le nombre de sauts, sans considérer les débits.'
            ],
            [
              'R4 envoie vers son unique voisin R2.',
              'R2 indique R1 pour R5, puis R1 joint directement R5.',
              'Le chemin R4-R2-R1-R5 a trois sauts, plus court que le détour par R3.'
            ]
          ),
          a(
            '4',
            'Choisir la route OSPF',
            'Donne en JSON le chemin de coût minimal de R4 à R5 en utilisant coût=100/débit(Mbit/s). Justifie les sommes dans le brouillon.',
            '["R4","R2","R3","R1","R5"]',
            [
              'Calcule le coût de chaque lien avant de comparer les chemins.',
              'Un chemin avec davantage de sauts peut avoir un coût total inférieur.'
            ],
            [
              'Un lien à 10 Mbit/s coûte 10 et un lien à 100 Mbit/s coûte 1.',
              'La route RIP coûte 10+10+10=30. Le détour R4-R2-R3-R1-R5 coûte 10+1+1+10=22.',
              'OSPF choisit donc le détour de coût 22, qui est le plus petit dans ce graphe. Les liens R4-R2 et R1-R5 sont imposés par les extrémités.'
            ],
            'Calcule les coûts des liens et compare toutes les routes simples de R4 à R5 utiles ; justifie le minimum obtenu.'
          )
        ]
      }
    ]
  },
  'annale-2022-groupe2-adn': {
    title: 'Centres étrangers 2022 — sujet intégral, groupe 2 (22-NSIJ1AN1)',
    introduction:
      'Les cinq exercices officiels : séjours sportifs SQL, protocoles RIP/OSPF, arbres de pays, palindromes et relevés de températures FIFO.',
    prerequisites: [
      'Schémas relationnels, jointures et intégrité.',
      'Parcours et récursivité dans un arbre binaire.',
      'Manipulation de chaînes, listes et files.'
    ],
    adaptation:
      'Les figures sont transcrites en données. Les tables de routage et dessins sont à rédiger dans un brouillon avec une vérification ciblée. Les programmes utilisent de vraies fonctions Python et des tests, les files étant transmises dans l’ordre premier sorti puis suivants. Le texte interieur du programme palindrome doit commencer par la chaîne vide : les espaces de présentation du PDF ne sont pas des lettres à ajouter. Pour la composition palindromique, les auxiliaires ne sont pas dévoilés : il faut reprendre son propre travail. Les trois anciens ateliers ADN gardent leurs identifiants.',
    inventory: [
      'e1:1a',
      'e1:1b',
      'e1:2a',
      'e1:2b',
      'e1:3a',
      'e1:3b',
      'e1:4a',
      'e1:4b',
      'e2:1',
      'e2:2a',
      'e2:2b',
      'e2:3a',
      'e2:3b',
      'e2:4a',
      'e2:4b',
      'e3:1a',
      'e3:1b',
      'e3:1c',
      'e3:2',
      'e3:3',
      'e3:4',
      'e4:1a',
      'e4:1b',
      'e4:2',
      'e4:3',
      'e4:4a',
      'e4:4b',
      'e4:4c',
      'e5:1a',
      'e5:1b',
      'e5:2',
      'e5:3',
      'e5:4'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Séjours sportifs',
        context:
          vacances +
          '\nClés du sujet : Station nomStation ; Sport (nomSport,nomStation) ; Client cID. Sejour référence les clients et les couples sport/station. Les relations affichées sont des extraits indépendants. Les exercices repartent tous de ces données initiales ; une insertion de la question précédente ne se propage pas.',
        questions: [
          a(
            '1a',
            'Lire la clé composée',
            'Écris la clé primaire et les clés étrangères de Sport. Contrôle : donne les deux attributs de sa clé primaire, dans l’ordre du schéma, en JSON.',
            '["nomSport","nomStation"]',
            [
              'Un sport peut être proposé dans plusieurs stations.',
              'Le nom d’une station seul ne distingue pas ses différentes activités.'
            ],
            [
              'Sport identifie une offre par le couple (nomSport,nomStation).',
              'nomStation est une clé étrangère vers Station(nomStation).',
              'nomSport seul n’est pas une clé étrangère dans les relations fournies, puisqu’aucune table séparée des disciplines n’est définie.'
            ],
            'Rédige la clé primaire composée et la référence étrangère avec sa table et sa colonne cibles.'
          ),
          a(
            '1b',
            'Distinguer trois intégrités',
            'Donne un exemple d’intégrité de domaine, de relation et de référence pour Sport. Contrôle ciblé : quelle table doit contenir la station référencée ?',
            'Station',
            [
              'Le domaine concerne le type des valeurs, la relation l’identité des lignes.',
              'Une clé étrangère contrôle l’existence de sa cible, pas uniquement son type.'
            ],
            [
              'Domaine : prix doit être un entier ; une chaîne comme "cher" ne respecte pas ce domaine.',
              'Relation : le couple (nomSport,nomStation) est unique et non nul pour la clé primaire.',
              'Référence : chaque nomStation de Sport doit apparaître dans Station. Ce sont trois contraintes différentes.'
            ],
            'Rédige les trois exemples et explique pour chacun quelle anomalie il empêche.'
          ),
          s(
            '2a',
            'Modifier un tarif existant',
            'Explique dans le brouillon pourquoi INSERT d’un second couple planche à voile/La tramontane catalane échoue. Écris la modification qui fait passer ce tarif de 1200 à 1350 sans changer les autres offres.',
            vacances,
            "UPDATE Sport SET prix=1350 WHERE nomSport='planche à voile' AND nomStation='La tramontane catalane';",
            [
              ['kitesurf', 'La tramontane catalane', 1100],
              ['planche à voile', 'La tramontane catalane', 1350],
              ['plongée', 'La baie sauvage', 950]
            ],
            [
              'La ligne existe : on doit la mettre à jour.',
              'Filtrer seulement sur la station changerait aussi son tarif kitesurf.'
            ],
            [
              'INSERT tente de créer une seconde ligne avec la même clé composée, ce qui viole l’unicité.',
              'UPDATE Sport SET prix=1350 modifie un attribut de la ligne existante.',
              'Le WHERE impose simultanément le sport et la station pour cibler exactement l’offre. Les autres tarifs restent inchangés.'
            ],
            {
              verifyQuery: 'SELECT * FROM Sport ORDER BY nomSport,nomStation;',
              ordered: true,
              writingPrompt:
                'Explique le refus de INSERT en citant la contrainte violée, puis décris la portée du WHERE de ta mise à jour.'
            }
          ),
          s(
            '2b',
            'Ajouter une station et son offre',
            'Ajoute la station Soleil Rouge à Bastia en Corse, puis son offre plongée à 900 €. Écris les deux INSERT dans l’ordre permettant de respecter les références.',
            vacances,
            "INSERT INTO Station VALUES ('Soleil Rouge','Bastia','Corse');\nINSERT INTO Sport VALUES ('plongée','Soleil Rouge',900);",
            [
              ['La baie sauvage', 'La Torche', 'Bretagne', 'plongée', 950],
              ['La tramontane catalane', 'Leucate', 'Occitanie', 'kitesurf', 1100],
              ['La tramontane catalane', 'Leucate', 'Occitanie', 'planche à voile', 1200],
              ['Soleil Rouge', 'Bastia', 'Corse', 'plongée', 900]
            ],
            [
              'Crée la ligne référencée avant la ligne qui la référence.',
              'Le prix appartient à Sport, pas à Station.'
            ],
            [
              'On insère d’abord (Soleil Rouge,Bastia,Corse) dans Station.',
              'On insère ensuite (plongée,Soleil Rouge,900) dans Sport.',
              'Le contrôle joint toutes les offres à leurs stations et vérifie que les anciennes offres sont conservées.'
            ],
            {
              verifyQuery:
                'SELECT T.nomStation,T.ville,T.region,S.nomSport,S.prix FROM Station T JOIN Sport S ON T.nomStation=S.nomStation ORDER BY T.nomStation,S.nomSport;',
              ordered: true
            }
          ),
          s(
            '3a',
            'Extraire les adresses électroniques',
            'Écris la requête renvoyant les adresses mail de tous les clients.',
            vacances,
            'SELECT mail FROM Client;',
            [['eric.genereux@mail.fr'], ['daniel.pierre@mail.fr'], ['emilie.joly@mail.fr']],
            [
              'La table Client contient directement la colonne demandée.',
              'Aucun filtre de sport ou de séjour n’est demandé.'
            ],
            [
              'FROM Client désigne les personnes enregistrées.',
              'SELECT mail conserve seulement leur adresse.',
              'Sans WHERE, les trois clients de l’extrait sont retenus, même ceux sans séjour affiché.'
            ]
          ),
          s(
            '3b',
            'Trouver les stations de plongée',
            'Renvoie le nom des stations proposant la plongée.',
            vacances,
            "SELECT nomStation FROM Sport WHERE nomSport='plongée';",
            [['La baie sauvage']],
            [
              'Le sport est une offre de la relation Sport.',
              'Les ateliers repartent de l’extrait initial : Soleil Rouge n’est pas encore ajouté ici.'
            ],
            [
              'On filtre les lignes de Sport par nomSport=plongée.',
              'On projette uniquement nomStation.',
              'Dans l’extrait initial, seule La baie sauvage est renvoyée.'
            ]
          ),
          s(
            '4a',
            'Associer activités et villes',
            'Renvoie ville puis nomStation pour toutes les stations proposant la plongée.',
            vacances,
            "SELECT T.ville,T.nomStation FROM Station T JOIN Sport S ON T.nomStation=S.nomStation WHERE S.nomSport='plongée';",
            [['La Torche', 'La baie sauvage']],
            [
              'La ville est dans Station et le filtre sportif dans Sport.',
              'Une jointure sans condition pourrait combiner des stations sans rapport.'
            ],
            [
              'On joint les tables sur nomStation.',
              'On ne garde que les offres de plongée.',
              'La projection donne La Torche puis La baie sauvage. Le couple sport/station garantit une seule offre plongée par station.'
            ]
          ),
          s(
            '4b',
            'Compter les séjours en Corse',
            'Compte le nombre total de séjours effectués en Corse pendant 2020.',
            vacances,
            "SELECT COUNT(*) FROM Sejour S JOIN Station T ON S.nomStation=T.nomStation WHERE T.region='Corse' AND S.annee=2020;",
            [[0]],
            [
              'Il faut compter des lignes de Sejour, pas des clients distincts.',
              'L’absence de séjour correspondant donne 0, pas une absence de ligne de résultat.'
            ],
            [
              'On joint Sejour à Station pour connaître la région du séjour.',
              'On filtre Corse et annee=2020.',
              'COUNT(*) renvoie le nombre de séjours retenus : 0 dans l’extrait. La station de Calvi existe mais aucun de ses séjours n’est affiché.'
            ]
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Réseau à sept routeurs',
        context:
          'Liaisons directes non orientées transcrites du graphe : R1-R2,R1-R4,R2-R3,R3-R4,R4-R5,R4-R6,R4-R7,R5-R6,R6-R7. Tables RIP utiles : R2 vers R7→R1 ; R1 vers R7→R4 ; R4 vers R7→R7. Retour : R7 vers R2→R4 ; R4 vers R2→R3 ; R3 vers R2→R2.\nToutes les tables initiales destination:prochain saut/distance : R1={R2:R2/1,R3:R4/2,R4:R4/1,R5:R4/2,R6:R4/2,R7:R4/2};R2={R1:R1/1,R3:R3/1,R4:R1/2,R5:R3/3,R6:R3/3,R7:R1/3};R3={R1:R2/2,R2:R2/1,R4:R4/1,R5:R4/2,R6:R4/2,R7:R4/2};R4={R1:R1/1,R2:R3/2,R3:R3/1,R5:R5/1,R6:R6/1,R7:R7/1};R5={R1:R4/2,R2:R4/3,R3:R4/2,R4:R4/1,R6:R6/1,R7:R6/2};R6={R1:R4/2,R2:R4/3,R3:R4/2,R4:R4/1,R5:R5/1,R7:R7/1};R7={R1:R4/2,R2:R4/3,R3:R4/2,R4:R4/1,R5:R4/2,R6:R6/1}.\nOSPF : coût=10^8/bande passante en bit/s. Types de liaisons : R1-R2 E1,R1-R4 T1,R2-R3 T1,R3-R4 Ethernet,R4-R5 E1,R4-R6 Ethernet,R4-R7 FastEthernet,R5-R6 Ethernet,R6-R7 FastEthernet. Coûts E1=49,T1=65 ; Ethernet 10 Mbit/s ; FastEthernet coût1.',
        questions: [
          a(
            '1',
            'Observer deux chemins asymétriques',
            'Donne [chemin aller R2→R7,chemin de l’accusé R7→R2] en JSON.',
            '[["R2","R1","R4","R7"],["R7","R4","R3","R2"]]',
            [
              'Consulte les tables séparément pour chaque direction.',
              'Un retour ne suit pas nécessairement le chemin aller en sens inverse.'
            ],
            [
              'L’aller suit R2→R1, puis R1→R4, puis R4→R7.',
              'Le retour suit R7→R4, puis R4→R3, puis R3→R2.',
              'Les chemins ont chacun trois sauts mais ne sont pas symétriques ; les décisions locales des tables l’expliquent.'
            ]
          ),
          a(
            '2a',
            'Retirer un routeur critique',
            'Explique l’effet de la panne de R4. Contrôle : en combien de composantes connexes le réseau restant se sépare-t-il ?',
            '2',
            [
              'Supprime R4 et toutes ses arêtes.',
              'Les autres routeurs d’un même côté peuvent continuer à communiquer entre eux.'
            ],
            [
              'Sans R4, R1,R2,R3 restent reliés par R1-R2-R3.',
              'R5,R6,R7 restent reliés par R5-R6-R7.',
              'Aucune liaison ne relie ces deux groupes. Il reste deux composantes : R4 est un point d’articulation du réseau.'
            ],
            'Décris précisément quelles communications sont interrompues et lesquelles restent possibles.'
          ),
          a(
            '2b',
            'Ajouter une liaison de secours',
            'Propose une liaison pour maintenir la communication entre les deux groupes même si R4 tombe en panne. Contrôle : la liaison R2-R6 suffit-elle ? Réponds oui ou non.',
            'oui',
            [
              'Relie un routeur du groupe R1,R2,R3 à un du groupe R5,R6,R7.',
              'Ajouter une liaison entièrement dans un seul groupe ne supprime pas la coupure.'
            ],
            [
              'La faiblesse est l’absence de lien entre les deux groupes hors de R4.',
              'Ajouter R2-R6 crée une passerelle alternative entre ces groupes.',
              'Après panne de R4, tout routeur peut encore atteindre les autres par ce lien et les arêtes restantes, après convergence du routage.'
            ],
            'Dessine une solution de secours et justifie la connexité du réseau après suppression de R4.'
          ),
          a(
            '3a',
            'Construire la table de R8',
            'Ajoute R8 relié à R2 et R6. Écris sa table RIP complète. Contrôle : donne ses distances vers R1,R2,R3,R4,R5,R6,R7 dans cet ordre, en JSON.',
            '[2,1,2,2,2,1,2]',
            [
              'Les deux voisins directs sont à un saut.',
              'Plusieurs passerelles peuvent être ex æquo ; une table correcte choisit un prochain saut parmi les chemins minimaux.'
            ],
            [
              'R2 et R6 sont à distance 1 de R8.',
              'R1 et R3 sont à distance 2 via R2 ; R4,R5,R7 sont à distance 2 via R6.',
              'Une table minimale est R1:R2/2,R2:R2/1,R3:R2/2,R4:R6/2,R5:R6/2,R6:R6/1,R7:R6/2.'
            ],
            'Écris pour chaque destination la passerelle et la distance, pas seulement les distances contrôlées.'
          ),
          a(
            '3b',
            'Mettre à jour la table de R2',
            'Avec R8 ajouté, rédige la nouvelle table de R2. Contrôle : donne les distances vers R1,R3,R4,R5,R6,R7,R8 dans cet ordre.',
            '[1,1,2,3,2,3,1]',
            [
              'Le nouveau voisin R8 offre un trajet de deux sauts vers R6.',
              'Un lien supplémentaire peut créer une égalité sans diminuer chaque distance.'
            ],
            [
              'R1,R3,R8 sont des voisins directs de R2.',
              'R4 reste à 2 via R1 ou R3 ; R6 passe à 2 via R8.',
              'R5 et R7 restent à 3, par exemple via R8. Une table possible est R1:R1/1,R3:R3/1,R4:R1/2,R5:R8/3,R6:R8/2,R7:R8/3,R8:R8/1.'
            ],
            'Donne la table complète avec une passerelle valide pour chaque destination. Justifie notamment R6 et les égalités possibles.'
          ),
          a(
            '4a',
            'Calculer débits et coûts',
            'Sans R8, calcule la bande passante FastEthernet en Mbit/s puis le coût Ethernet. Donne les deux nombres en JSON.',
            '[100,10]',
            [
              'Transforme 10 Mbit/s en 10×10^6 bit/s.',
              'Le coût est inversement proportionnel au débit, pas proportionnel.'
            ],
            [
              'FastEthernet a un coût 1 donc sa bande passante vaut 10^8 bit/s.',
              '10^8 bit/s correspond à 100 Mbit/s.',
              'Ethernet à 10 Mbit/s coûte 10^8/(10×10^6)=10.'
            ],
            'Pose les deux calculs avec leurs unités et justifie les conversions.'
          ),
          a(
            '4b',
            'Minimiser un coût OSPF',
            'Donne en JSON [chemin de R2 à R5,coût total] pour la route la moins coûteuse sans R8.',
            '[["R2","R3","R4","R7","R6","R5"],87]',
            [
              'Entre R4 et R6, compare la liaison directe et le détour par R7.',
              'Ne choisis pas automatiquement le trajet avec le moins de routeurs.'
            ],
            [
              'Depuis R2, passer par R3 vers R4 coûte 65+10=75, contre 49+65=114 par R1.',
              'De R4 à R5, le lien direct coûte 49 ; passer par R6 coûte 10+10=20 ; passer par R7 puis R6 coûte 1+1+10=12.',
              'Le minimum est donc R2-R3-R4-R7-R6-R5, coût 75+12=87. Chaque branche non choisie coûte davantage.'
            ],
            'Présente les comparaisons des branches vers R4 puis vers R5 et additionne les coûts de la route retenue.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Arbre de pays',
        context:
          'Arbre initial : ' +
          JSON.stringify(pays) +
          '\nTriplet [valeur,gauche,droite], null/None pour un arbre vide. Ordre alphabétique Python des noms sans accents. Aucun doublon. La hauteur d’une feuille vaut 1. Seule la question 1c modifie l’arbre : les suivantes repartent de l’initial.\n' +
          arbreAPI,
        questions: [
          a(
            '1a',
            'Hauteur de l’arbre',
            'Quelle est la hauteur de l’arbre initial selon la convention du sujet ?',
            '3',
            [
              'Compte les niveaux à partir de 1 pour la racine.',
              'La convention compte les nœuds du chemin, pas ses arêtes.'
            ],
            [
              'Italie est au niveau 1.',
              'France et Suede sont au niveau 2.',
              'Autriche,Hongrie,Norvege sont au niveau 3 : la hauteur est 3.'
            ]
          ),
          a(
            '1b',
            'Comparer deux chaînes',
            'Que vaut "Allemagne" < "Portugal" ? Réponds True ou False.',
            'True',
            [
              'La première lettre suffit ici à décider.',
              'On compare les chaînes alphabétiquement, pas leur longueur.'
            ],
            [
              'A et P sont les premières lettres distinctes.',
              'A précède P dans l’ordre des caractères utilisé.',
              'L’expression vaut donc True.'
            ]
          ),
          a(
            '1c',
            'Insérer trois pays',
            'Dessine l’arbre après Allemagne,Portugal,Luxembourg dans cet ordre. Contrôle : donne en JSON le parent de chaque nouveau nœud dans ce même ordre.',
            '["Autriche","Norvege","Norvege"]',
            [
              'Suis à chaque comparaison le sous-arbre gauche ou droit.',
              'La relation au parent ne dispense pas de respecter les ancêtres.'
            ],
            [
              'Allemagne<Italie<non pertinent ensuite> : on passe par France puis Autriche ; Allemagne devient fils gauche d’Autriche.',
              'Portugal>Italie,Portugal<Suede,Portugal>Norvege : il devient fils droit de Norvege.',
              'Luxembourg>Italie,Luxembourg<Suede,Luxembourg<Norvege : il devient fils gauche de Norvege. Les deux derniers partagent le parent Norvege.'
            ],
            'Reproduis l’arbre et place les trois nouveaux pays en indiquant le côté gauche/droit de chaque insertion. Le contrôle ne note que les parents.'
          ),
          a(
            '2',
            'Parcourir par niveaux',
            'Donne le parcours en largeur de l’arbre initial sous forme de liste JSON.',
            '["Italie","France","Suede","Autriche","Hongrie","Norvege"]',
            [
              'Visite les niveaux successifs du haut vers le bas.',
              'Le parcours en largeur n’est pas un tri alphabétique.'
            ],
            [
              'On visite d’abord Italie.',
              'On visite ensuite France puis Suede.',
              'On termine le troisième niveau de gauche à droite : Autriche,Hongrie,Norvege.'
            ]
          ),
          p(
            '3',
            'Compléter la recherche',
            'Écris recherche(arb,val) avec une docstring, le cas vide et les comparaisons orientant la récursivité. Utilise les primitives.',
            'recherche',
            'arb, val',
            '    """Renvoie True si val est présente dans l’ABR arb."""\n    if est_vide(arb):\n        return False\n    if val == racine(arb):\n        return True\n    if val < racine(arb):\n        return recherche(gauche(arb), val)\n    return recherche(droite(arb), val)',
            [
              [[pays, 'Hongrie'], true],
              [[pays, 'Portugal'], false],
              [[null, 'Italie'], false],
              [[pays, 'Italie'], true]
            ],
            [
              'La propriété de recherche permet d’éliminer un sous-arbre entier.',
              'La présence se teste avant de choisir le côté.'
            ],
            [
              'Un arbre vide ne contient pas val ; une racine égale à val donne True.',
              'Si val est plus petite que la racine, on poursuit uniquement à gauche.',
              'Sinon on poursuit à droite. Chaque appel réduit le sous-arbre et atteint soit la valeur soit un arbre vide.'
            ],
            arbreAPI
          ),
          p(
            '4',
            'Compter les pays récursivement',
            'Écris taille(arb), qui renvoie le nombre de nœuds, y compris pour un arbre vide.',
            'taille',
            'arb',
            '    if est_vide(arb):\n        return 0\n    return 1 + taille(gauche(arb)) + taille(droite(arb))',
            [
              [[pays], 6],
              [[null], 0],
              [[['A', null, null]], 1]
            ],
            [
              'Décompose le total en racine plus deux sous-arbres.',
              'La hauteur et la taille ne sont pas la même quantité.'
            ],
            [
              'Le cas vide a une taille nulle.',
              'Un nœud non vide contribue pour 1.',
              'Les tailles des sous-arbres s’ajoutent car leurs nœuds sont distincts : l’arbre du sujet contient six pays.'
            ],
            arbreAPI
          )
        ]
      },
      {
        id: 'e4',
        title: 'Exercice 4 — Palindromes et ADN',
        context:
          'Un palindrome est identique dans les deux sens ; la chaîne vide et toute chaîne d’une lettre conviennent. Algorithme récursif : cas de base à compléter ; taille=len(txt) ; interieur="" ; pour i dans range(1,taille-1), ajouter txt[i] ; renvoyer (txt[0]==txt[taille-1]) and palindrome(interieur). Propositions de base : 1 len<=2→True ;2 len<2→False ;3 len<2→True ;4 len<=2→False. Complémentaire ADN : A↔T,C↔G, sans inversion de l’ordre. txt est palindromique si txt+complementaire(txt) est un palindrome.',
        questions: [
          a(
            '1a',
            'Choisir le cas de base récursif',
            'Quel numéro de proposition complète correctement les lignes 3 et 4 ?',
            '3',
            [
              'La chaîne vide et une lettre sont déjà des palindromes.',
              'Deux lettres peuvent différer : ce cas doit encore être comparé.'
            ],
            [
              'Pour len(txt)<2, aucune paire de lettres n’est à comparer.',
              'La définition demande alors True.',
              'La proposition 3 convient. Accepter toute chaîne de longueur 2 ferait accepter AB ; renvoyer False ferait refuser les cas de base.'
            ]
          ),
          a(
            '1b',
            'Dérouler un appel',
            'Pour palindrome("bonjour"), donne [txt[0],txt[taille-1],interieur] au premier passage à la ligne de retour.',
            '["b","r","onjou"]',
            [
              'La boucle exclut le premier et le dernier caractère.',
              'interieur doit partir de la chaîne vide, sans espace ajouté.'
            ],
            [
              'bonjour contient sept caractères : les extrémités sont b et r.',
              'Les indices 1 à 5 donnent o,n,j,o,u.',
              'interieur vaut onjou ; b!=r fait renvoyer False sans appel récursif supplémentaire grâce au and court-circuité.'
            ]
          ),
          a(
            '2',
            'Choisir des tests discriminants',
            'Propose deux tests de cas différents et justifie-les. Contrôle : donne les résultats attendus de palindrome("ABBA") et palindrome("ABCA") en JSON.',
            '[true,false]',
            [
              'Choisis au moins un succès et un échec.',
              'Un échec sur une paire intérieure vérifie autre chose qu’un simple désaccord aux extrémités.'
            ],
            [
              'ABBA doit renvoyer True : les deux paires sont égales.',
              'ABCA doit renvoyer False : les extrémités sont égales mais B et C diffèrent.',
              'Ces deux tests distinguent un vrai palindrome d’un faux dont le centre est incorrect. Ajouter vide et une lettre vérifie les cas de base.'
            ],
            'Écris au moins deux appels, leurs valeurs attendues et la propriété différente que chaque test vérifie.'
          ),
          { question: '3', reuse: 0 },
          { question: '4a', reuse: 1 },
          a(
            '4b',
            'Tester une séquence ADN donnée',
            'GATCGT est-elle palindromique au sens de la concaténation avec son complémentaire ? Réponds True ou False.',
            'False',
            [
              'Construis le complémentaire dans le même ordre.',
              'Teste la concaténation, et non uniquement le mot d’origine.'
            ],
            [
              'Le complémentaire de GATCGT est CTAGCA.',
              'La concaténation est GATCGTCTAGCA.',
              'Ses première et dernière lettres sont G et A, différentes : elle n’est pas palindrome, donc GATCGT n’est pas palindromique.'
            ]
          ),
          {
            question: '4c',
            reuse: 2,
            prompt:
              'Écris est_palindromique(txt) selon la définition du sujet. Reprends aussi tes fonctions palindrome et complementaire dans les deux emplacements : leurs solutions ne sont pas fournies avant la réussite de l’exercice.',
            starter:
              'def palindrome(txt):\n    # Reprends ta fonction de la question 3\n    pass\n\ndef complementaire(txt):\n    # Reprends ta fonction de la question 4a\n    pass\n\ndef est_palindromique(txt):\n    pass'
          }
        ]
      },
      {
        id: 'e5',
        title: 'Exercice 5 — Températures dans une file',
        context:
          'Les températures arrivent 15 puis17 puis14. Les tests transmettent une file F sous forme [premier à sortir,...,dernier à sortir]. Primitives : creer_file_vide(),est_vide(F),enfiler(F,e),defiler(F). Le schéma papier a l’entrée à gauche et la sortie à droite : la représentation visuelle correcte place donc 14,17,15 de gauche à droite, avec 15 sortant en premier. Seule longueur_file doit conserver la file ; variations peut la consommer.',
        questions: [
          a(
            '1a',
            'Représenter l’ordre FIFO',
            'Quelle proposition est correcte ? 1 : dessin 15,17,14 et premier14 ;2 : dessin14,17,15 et premier15 ;3 : dessin15,17,14 et premier15 ;4 : dessin14,17,15 et premier14. Entrée à gauche, sortie à droite.',
            '2',
            [
              'Le premier relevé doit sortir le premier.',
              'Vérifie à la fois l’ordre du dessin et la légende du premier élément.'
            ],
            [
              '15 est arrivé avant 17 et 14.',
              'La sortie étant à droite, 15 doit figurer à droite du dessin.',
              'La proposition 2 réunit le bon dessin 14,17,15 et le bon premier élément 15.'
            ]
          ),
          p(
            '1b',
            'Créer la file des relevés',
            'Écris creer_releves(valeurs), adaptation paramétrée : crée une file vide puis enfile les valeurs dans leur ordre d’arrivée. Pour l’énoncé initial, valeurs=[15,17,14].',
            'creer_releves',
            'valeurs',
            '    F = creer_file_vide()\n    for v in valeurs:\n        enfiler(F, v)\n    return F',
            [
              [[[15, 17, 14]], [15, 17, 14]],
              [[[]], []],
              [[[10]], [10]]
            ],
            [
              'Crée la structure avant le premier ajout.',
              'Les valeurs doivent être enfilées dans l’ordre chronologique, sans inversion.'
            ],
            [
              'On écrit F=creer_file_vide().',
              'Pour le sujet, on appelle successivement enfiler(F,15),enfiler(F,17),enfiler(F,14).',
              'La boucle reproduit ces instructions pour n’importe quelle liste ; le premier élément sorti reste le premier reçu.'
            ],
            file
          ),
          p(
            '2',
            'Longueur sans destruction',
            'Écris longueur_file(F) avec une file temporaire G et deux boucles de transfert. L’enveloppe vérifie le résultat et l’état final de F.',
            'longueur_file',
            'F',
            '    G = creer_file_vide()\n    n = 0\n    while not est_vide(F):\n        enfiler(G, defiler(F))\n        n += 1\n    while not est_vide(G):\n        enfiler(F, defiler(G))\n    return n',
            [
              [[[]], [0, []]],
              [[[10]], [1, [10]]],
              [[[10, 10, 12, 12]], [4, [10, 10, 12, 12]]]
            ],
            [
              'Chaque transfert vers G permet un incrément du compteur.',
              'Sans le second transfert, F serait vide après le calcul.'
            ],
            [
              'On transfère chaque élément de F dans G tout en incrémentant n.',
              'Le transfert FIFO préserve l’ordre ; on transfère ensuite G vers F.',
              'On renvoie n après restauration. Les cases à compléter sont les transferts, l’incrément et return n.'
            ],
            file,
            '\ndef verifier(F):\n    n = longueur_file(F)\n    return [n, F]\n'
          ),
          p(
            '3',
            'Calculer les variations successives',
            'Écris variations(F) pour une file non vide : renvoie température suivante moins température précédente pour chaque paire. Un seul relevé donne []. La fonction peut vider F ; aucune solution de longueur_file n’est fournie.',
            'variations',
            'F',
            '    precedent = defiler(F)\n    tab = []\n    while not est_vide(F):\n        suivant = defiler(F)\n        tab.append(suivant - precedent)\n        precedent = suivant\n    return tab',
            [
              [[[15, 17, 14]], [2, -3]],
              [[[8]], []],
              [[[10, 10, 12, 9]], [0, 2, -3]]
            ],
            [
              'Mémorise un premier relevé avant de rechercher la première différence.',
              'Après chaque différence, le relevé suivant devient le précédent du tour à venir.'
            ],
            [
              'Avec un seul élément, la boucle ne s’exécute pas et la liste reste vide.',
              'Pour chaque nouvel élément, on ajoute suivant-precedent puis on actualise precedent.',
              'Pour le code à trous, le cas taille==1 renvoie [], la case tab[i] vaut element2-element1, puis element1=element2 ; on termine par return tab. La version proposée évite de recalculer la longueur.'
            ],
            file
          ),
          p(
            '4',
            'Compter les baisses et leur amplitude',
            'Écris nombre_baisses(tab), pour une liste non vide de variations. Renvoie (nombre de valeurs strictement négatives,minimum négatif), ou (0,0) s’il n’y a aucune baisse. Les zéros ne sont pas des baisses.',
            'nombre_baisses',
            'tab',
            '    nombre = 0\n    minimum = 0\n    for variation in tab:\n        if variation < 0:\n            nombre += 1\n            if variation < minimum:\n                minimum = variation\n    return nombre, minimum',
            [
              [[[1, -4, 2, -1, 3]], tuple(2, -4)],
              [[[1, 5, 3, 1]], tuple(0, 0)],
              [[[0, 0]], tuple(0, 0)],
              [[[-2, -2, -5]], tuple(3, -5)]
            ],
            [
              'Le compteur et l’amplitude sont deux accumulateurs différents.',
              'Une variation nulle n’est pas une baisse ; teste <0.'
            ],
            [
              'On initialise nombre et minimum à 0, ce qui représente le résultat sans baisse.',
              'Chaque valeur négative augmente nombre et peut remplacer minimum.',
              'À la fin, nombre compte tous les jours de baisse et minimum est la plus forte baisse signée. Pour [1,-4,2,-1,3], on obtient (2,-4).'
            ]
          )
        ]
      }
    ]
  }
};

import { answer, python, sql } from '../helpers.js';

// Les références sont celles des sujets 21-NSIJ1G11 et 21-NSIJ1AN1.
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
const pile = `def creer_pile(): return []
def creer_pile_vide(): return []
def empiler(P, e): P.append(e)
def depiler(P): return P.pop()
def est_vide(P): return len(P) == 0
`;
const file =
  pile +
  `def creer_file_vide(): return []
def enfiler(F, e): F.append(e)
def defiler(F): return F.pop(0)
`;
const cesar = `class CodeCesar:
    def __init__(self, cle):
        self.cle = cle
        self.alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    def decale(self, lettre):
        num2 = self.alphabet.find(lettre) + self.cle
        if num2 >= 26: num2 -= 26
        if num2 < 0: num2 += 26
        return self.alphabet[num2]
`;
const flotte = {
  12: { type: 'electrique', etat: 1, station: 'Prefecture' },
  80: { type: 'classique', etat: 0, station: 'Saint-Leu' },
  45: { type: 'classique', etat: 1, station: 'Baraban' },
  41: { type: 'classique', etat: -1, station: 'Citadelle' },
  26: { type: 'classique', etat: 1, station: 'Coliseum' },
  28: { type: 'electrique', etat: 0, station: 'Coliseum' },
  74: { type: 'electrique', etat: 1, station: 'Jacobins' },
  13: { type: 'classique', etat: 0, station: 'Citadelle' },
  83: { type: 'classique', etat: -1, station: 'Saint-Leu' },
  22: { type: 'electrique', etat: -1, station: 'Joffre' }
};
const b = [
  'Lea',
  [
    'Lea',
    ['Lea', ['Marc', null, null], ['Lea', null, null]],
    ['Theo', ['Claire', null, null], ['Theo', null, null]]
  ],
  [
    'Louis',
    ['Louis', ['Marie', null, null], ['Louis', null, null]],
    ['Anne', ['Anne', null, null], ['Kevin', null, null]]
  ]
];
const treeAPI = `def racine(arb): return arb[0]
def gauche(arb): return arb[1]
def droit(arb): return arb[2]
def est_vide(arb): return arb is None
`;
const informatique = `CREATE TABLE Ordinateur(nom_ordi TEXT PRIMARY KEY,salle TEXT,marque_ordi TEXT,modele_ordi TEXT,annee INTEGER,video BOOLEAN);
CREATE TABLE Videoprojecteur(salle TEXT PRIMARY KEY,marque_video TEXT,modele_video TEXT,tni BOOLEAN);
CREATE TABLE Imprimante(nom_imprimante TEXT,marque_imp TEXT,modele_imp TEXT,salle TEXT,nom_ordi TEXT REFERENCES Ordinateur(nom_ordi),PRIMARY KEY(nom_imprimante,nom_ordi));
INSERT INTO Ordinateur VALUES ('Gen-24','012','HP','compaq pro 6300',2012,1),('Tech-62','114','Lenovo','p300',2015,1),('Gen-132','223','Dell','Inspiron Compact',2019,1),('Gen-133','223','Dell','Inspiron Compact',2019,0),('Gen-134','223','Dell','Inspiron Compact',2019,0);
INSERT INTO Videoprojecteur VALUES ('012','Epson','xb27',1),('114','Sanyo','PLV-Z3',0),('223','Optoma','HD143X',0),('225','Optoma','HD143X',1);
INSERT INTO Imprimante VALUES ('imp_BTS_NB','HP','Laserjet pro M15w','114','Tech-62'),('imp_BTS_Couleur','Canon','Megatank Pixma G5050','114','Tech-62'),('imp_salle-info1','Brother','2360DN','223','Gen-132'),('imp_salle-info1','Brother','2360DN','223','Gen-133'),('imp_salle-info1','Brother','2360DN','223','Gen-134');`;

export default {
  'annale-2021-centres-etrangers-arbres': {
    title: 'Centres étrangers 2021 — sujet intégral, groupe 1',
    introduction:
      'Les cinq exercices du sujet : César, vélos partagés, arbres de recherche, adressage IPv4 et piles. Chaque référence officielle possède une activité guidée et une résolution.',
    prerequisites: [
      'Savoir lire une classe et écrire une boucle Python.',
      'Manipuler dictionnaires, arbres et piles.',
      'Distinguer adresse IPv4, masque et préfixe réseau.'
    ],
    adaptation:
      'Les dessins et rédactions deviennent des brouillons accompagnés de contrôles ciblés. Les scripts avec affichage deviennent des fonctions qui renvoient les résultats. Les piles sont transmises du bas vers le sommet ; seules leurs primitives sont à utiliser. Pour les GPS, le sujet suppose distance disponible : les tests utilisent une distance simulée fournie. La syntaxe depile/empile de la question 5.2 est harmonisée avec depiler/empiler. Les anciens ateliers de l’exercice 3 sont conservés.',
    inventory: [
      'e1:1',
      'e1:2',
      'e1:3',
      'e1:4',
      'e2:1a',
      'e2:1b',
      'e2:1c',
      'e2:2a',
      'e2:2b',
      'e2:3a',
      'e2:3b',
      'e2:4',
      'e3:1',
      'e3:2',
      'e3:3a',
      'e3:3b',
      'e3:4',
      'e4:A1',
      'e4:A2a',
      'e4:A2b',
      'e4:A2c',
      'e4:A2d',
      'e4:A2d.i',
      'e4:A2d.ii',
      'e4:A3',
      'e4:B',
      'e5:1',
      'e5:2',
      'e5:3',
      'e5:4a',
      'e5:4b'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Code de César',
        context:
          cesar +
          '\nLa clé est comprise entre -25 et 25, les messages contiennent uniquement A..Z. cryptage applique decale à chaque lettre. transforme inverse temporairement self.cle, appelle cryptage, puis restaure la clé.',
        questions: [
          a(
            '1',
            'Deux décalages',
            'Avec code1 = CodeCesar(3), donne les deux affichages de decale("A") puis decale("X"), sous forme de liste JSON.',
            '["D","A"]',
            [
              'Repère les indices des deux lettres avant de les décaler.',
              'Après Z, le parcours revient à A : ne dépasse pas l’indice 25.'
            ],
            [
              'A a l’indice 0 ; ajouter 3 donne 3, donc D.',
              'X a l’indice 23 ; ajouter 3 donne 26. Le test retranche alors 26.',
              'Le deuxième indice devient 0, donc A. Les deux affichages sont D puis A.'
            ]
          ),
          p(
            '2',
            'Chiffrer tout un message',
            'Écris cryptage(cle, texte). Adaptation de la méthode : crée CodeCesar(cle), puis utilise sa méthode decale pour chaque lettre. Renvoie la chaîne chiffrée.',
            'cryptage',
            'cle, texte',
            "    code = CodeCesar(cle)\n    resultat = ''\n    for lettre in texte:\n        resultat += code.decale(lettre)\n    return resultat",
            [
              [[3, 'NSI'], 'QVL'],
              [[3, 'XYZ'], 'ABC'],
              [[-3, 'ABC'], 'XYZ'],
              [[0, ''], '']
            ],
            [
              'Un accumulateur chaîne permet de réunir les lettres obtenues.',
              'Un return dans la boucle arrêterait le chiffrement trop tôt.'
            ],
            [
              'On construit une chaîne vide et on parcourt toutes les lettres du texte.',
              'Chaque appel à decale utilise la clé stockée dans l’objet ; on concatène la nouvelle lettre.',
              'On renvoie après la boucle. Dans la classe originale, la même boucle appelle self.decale(lettre).'
            ],
            cesar
          ),
          a(
            '3',
            'Piloter la classe',
            'Rédige le programme interactif qui lit la clé, crée l’objet, lit le message et affiche son chiffrement. Contrôle ciblé : quel nom de fonction convertit la clé saisie en entier ?',
            'int',
            [
              'input renvoie une chaîne même si l’utilisateur tape des chiffres.',
              'Créer un objet avant d’avoir lu sa clé empêche de lui transmettre la bonne valeur.'
            ],
            [
              'On lit cle = int(input("Clé : ")) pour fournir un entier au constructeur.',
              'On crée code = CodeCesar(cle), puis texte = input("Texte : ").',
              'Enfin print(code.cryptage(texte)) affiche le résultat. La fonction de conversion attendue est int.'
            ],
            'Écris le programme Python complet avec les deux saisies, l’instanciation et l’affichage demandé. Ce brouillon est conservé ; le contrôle court vérifie seulement la conversion de la clé.'
          ),
          a(
            '4',
            'Déchiffrer et restaurer la clé',
            'Que fait afficher CodeCesar(10).transforme("PSX") ? Donne seulement la chaîne et explique dans le brouillon le rôle des deux inversions.',
            'FIN',
            [
              'Pendant cryptage, le décalage est l’opposé de la clé initiale.',
              'Le deuxième changement de signe restaure l’objet ; il ne chiffre pas une deuxième fois.'
            ],
            [
              'La première instruction remplace la clé 10 par -10.',
              'P, S et X ont les indices 15,18,23. Retrancher 10 donne 5,8,13, donc F,I,N.',
              'La seconde inversion remet la clé à 10. La valeur retournée et affichée est FIN.'
            ],
            'Justifie les lettres obtenues et l’état final de l’attribut cle.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Flotte de vélos',
        context:
          'flotte = ' +
          JSON.stringify(flotte, null, 2) +
          '\nLes identifiants sont des entiers Python. etat : 1 disponible, 0 en déplacement, -1 en panne. proposition(choix) parcourt les identifiants et renvoie immédiatement la station du premier vélo du type demandé et disponible ; sinon aucun return explicite.\nStations GPS du sujet : Prefecture (49.8905,2.2967), Saint-Leu (49.8982,2.3017), Coliseum (49.8942,2.2874), Jacobins (49.8912,2.3016).',
        questions: [
          a(
            '1a',
            'Lire un dictionnaire imbriqué',
            'Que renvoie flotte[26] ? Donne le dictionnaire en JSON.',
            '{"type":"classique","etat":1,"station":"Coliseum"}',
            [
              'Le premier accès choisit le vélo, pas un attribut particulier.',
              'Ne renvoie pas uniquement la station : aucune deuxième clé n’est demandée.'
            ],
            [
              'La clé 26 existe dans flotte.',
              'Sa valeur est le dictionnaire qui décrit ce vélo.',
              'On obtient les trois associations type:classique, etat:1 et station:Coliseum.'
            ]
          ),
          a(
            '1b',
            'Lire un attribut',
            'Que renvoie flotte[80]["etat"] ?',
            '0',
            [
              'Le premier crochet choisit l’objet vélo 80.',
              'La valeur 0 signifie en déplacement, pas disponible.'
            ],
            [
              'On lit le dictionnaire associé à 80.',
              'La clé etat y est associée à l’entier 0.',
              'L’expression renvoie donc 0 ; la station Saint-Leu ne change pas cette lecture.'
            ]
          ),
          a(
            '1c',
            'Repérer une clé absente',
            'Quel type d’exception produit flotte[99]["etat"] ? Donne son nom Python.',
            'KeyError',
            [
              'Vérifie l’existence de la clé extérieure avant l’attribut intérieur.',
              'Un dictionnaire ne fabrique pas une valeur par défaut pour un accès avec crochets.'
            ],
            [
              'Aucun identifiant 99 ne figure dans l’extrait.',
              'Le premier accès flotte[99] échoue avant de rechercher etat.',
              'Python lève KeyError. Un test 99 in flotte permettrait de traiter cette absence.'
            ]
          ),
          a(
            '2a',
            'Choisir un type de vélo',
            'Donne les deux valeurs de choix utiles, dans l’ordre classique puis électrique, en JSON.',
            '["classique","electrique"]',
            [
              'Observe les valeurs de l’attribut type.',
              'Utilise les chaînes exactes de la table, sans accent ajouté.'
            ],
            [
              'Le filtre compare flotte[v]["type"] à choix.',
              'Les seules valeurs présentes dans cette colonne sont classique et electrique.',
              'Ces deux chaînes correspondent aux types proposés ; une autre chaîne ne trouverait aucun vélo.'
            ]
          ),
          a(
            '2b',
            'Comprendre un retour anticipé',
            'Explique ce que renvoie proposition. Contrôle : donne [proposition("electrique"), proposition("classique")] avec l’ordre de parcours affiché.',
            '["Prefecture","Baraban"]',
            [
              'Le filtre doit satisfaire à la fois le type et la disponibilité.',
              'Le return arrête la recherche : la fonction ne dresse pas la liste de toutes les stations.'
            ],
            [
              'La fonction visite les identifiants dans l’ordre du dictionnaire.',
              'Le premier électrique disponible est 12 à Prefecture. Pour classique, 80 est indisponible puis 45 convient à Baraban.',
              'Elle renvoie une station pour chaque appel, ou None si aucune ligne ne convient. Elle ne garantit pas une station proche.'
            ],
            'Décris la valeur renvoyée pour chaque type et le comportement en l’absence de vélo disponible. La vérification contrôle uniquement les deux résultats sur l’extrait.'
          ),
          p(
            '3a',
            'Trouver les vélos de Citadelle',
            'Écris disponibles_citadelle(flotte), qui renvoie la liste des identifiants des vélos disponibles à Citadelle, dans l’ordre du dictionnaire. Cela remplace les affichages du sujet.',
            'disponibles_citadelle',
            'flotte',
            "    resultat = []\n    for v in flotte:\n        if flotte[v]['station'] == 'Citadelle' and flotte[v]['etat'] == 1:\n            resultat.append(v)\n    return resultat",
            [
              [[flotte], []],
              [
                [{ 7: { etat: 1, station: 'Citadelle' }, 8: { etat: 0, station: 'Citadelle' } }],
                ['7']
              ],
              [[{}], []]
            ],
            [
              'Il faut deux conditions : station et état.',
              'Un vélo en déplacement garde sa dernière station mais n’est pas disponible.'
            ],
            [
              'On parcourt toutes les clés de flotte.',
              'On garde uniquement les vélos dont station vaut Citadelle et etat vaut 1.',
              'On ajoute leur identifiant. Dans l’extrait, 41 est en panne et 13 en déplacement : la liste est vide. Les clés JSON des tests deviennent des chaînes.'
            ]
          ),
          p(
            '3b',
            'Lister les électriques utilisables',
            'Écris electriques(flotte), qui renvoie les couples [identifiant, station] des vélos électriques non en panne, dans l’ordre du dictionnaire. Les déplacements sont inclus, comme dans le sujet.',
            'electriques',
            'flotte',
            "    resultat = []\n    for v in flotte:\n        if flotte[v]['type'] == 'electrique' and flotte[v]['etat'] != -1:\n            resultat.append([v, flotte[v]['station']])\n    return resultat",
            [
              [
                [flotte],
                [
                  ['12', 'Prefecture'],
                  ['28', 'Coliseum'],
                  ['74', 'Jacobins']
                ]
              ],
              [[{}], []],
              [
                [
                  {
                    2: { type: 'electrique', etat: -1, station: 'A' },
                    3: { type: 'classique', etat: 1, station: 'B' }
                  }
                ],
                []
              ]
            ],
            [
              'Non en panne veut dire état différent de -1.',
              'Limiter le filtre à etat == 1 exclurait les vélos en déplacement.'
            ],
            [
              'On exige type == electrique puis etat != -1.',
              'Les identifiants 12,28,74 passent les deux tests ; 22 est exclu.',
              'Chaque résultat contient la clé et la station. Les tests transmettent les dictionnaires en JSON : leurs clés sont des chaînes.'
            ]
          ),
          p(
            '4',
            'Proposer les stations proches',
            'Écris proches(position, stations, flotte). Renvoie [station, distance, identifiants] pour les stations strictement à moins de 800 mètres et possédant au moins un vélo disponible. Les listes respectent l’ordre des dictionnaires. distance est fournie ci-dessous ; pour ces tests, les positions sont des points métriques et non des GPS réels.',
            'proches',
            'position, stations, flotte',
            "    resultat = []\n    for nom in stations:\n        d = distance(position, stations[nom])\n        if d < 800:\n            ids = []\n            for v in flotte:\n                if flotte[v]['station'] == nom and flotte[v]['etat'] == 1:\n                    ids.append(v)\n            if ids:\n                resultat.append([nom, d, ids])\n    return resultat",
            [
              [
                [
                  [0, 0],
                  { A: [100, 0], B: [900, 0] },
                  { 1: { station: 'A', etat: 1 }, 2: { station: 'B', etat: 1 } }
                ],
                [['A', 100, ['1']]]
              ],
              [[[0, 0], { A: [800, 0] }, { 1: { station: 'A', etat: 1 } }], []],
              [[[0, 0], { A: [10, 0] }, { 1: { station: 'A', etat: 0 } }], []]
            ],
            [
              'Sépare le filtrage géographique et la recherche de vélos disponibles.',
              'Une station proche sans vélo disponible ne doit produire aucune ligne.'
            ],
            [
              'Pour chaque station, on calcule la distance et on ne poursuit que si elle est strictement inférieure à 800.',
              'On parcourt ensuite flotte pour réunir les identifiants disponibles dans cette station.',
              'On ajoute une ligne seulement si la liste n’est pas vide. La distance simulée sert à vérifier le filtrage sans modifier l’algorithme prévu pour la fonction GPS supposée par le sujet.'
            ],
            'def distance(p1, p2):\n    return round(((p1[0]-p2[0])**2 + (p1[1]-p2[1])**2)**0.5)\n'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Arbre binaire de recherche',
        context:
          'Arbre initial [valeur,gauche,droite], null vide : [26,[3,[1,null,null],[15,[13,null,null],[19,null,null]]],[42,[29,null,[32,[30,null,null],[37,null,null]]],null]]. Insertion initiale : 26,3,42,15,29,19,13,1,32,37,30. Les nœuds sont numérotés à partir de noeud00. À gauche : strictement plus petit ; à droite : supérieur ou égal. Parcours(A) affiche la racine, puis parcourt la gauche, puis la droite. Chaque question repart de l’arbre initial.',
        questions: [
          {
            question: '1',
            reuse: 0,
            writingPrompt:
              'Reproduis l’arbre, place le nouveau nœud 25, colore son chemin et justifie chaque comparaison. Le contrôle valide la liste du chemin ; il ne note pas le dessin.'
          },
          { question: '2', reuse: 1 },
          a(
            '3a',
            'Dérouler Parcours',
            'Donne la liste JSON des valeurs affichées par Parcours sur l’arbre initial.',
            '[26,3,1,15,13,19,42,29,32,30,37]',
            [
              'À chaque appel, la racine locale est affichée avant ses enfants.',
              'Termine le sous-arbre gauche avant de commencer le droit.'
            ],
            [
              'On affiche 26, puis tout le sous-arbre de 3 : 3,1,15,13,19.',
              'On rejoint ensuite le sous-arbre droit : 42,29,32,30,37.',
              'La concaténation donne [26,3,1,15,13,19,42,29,32,30,37]. Les appels sur les enfants vides sont implicitement arrêtés.'
            ]
          ),
          a(
            '3b',
            'Nommer le parcours',
            'Quel parcours est réalisé : préfixe, suffixe ou infixe ?',
            'préfixe',
            [
              'Le nom dépend de la place de l’affichage de la racine.',
              'Un arbre de recherche ne rend pas tous ses parcours triés.'
            ],
            [
              'La racine est visitée en premier.',
              'Le parcours poursuit par la gauche puis la droite.',
              'L’ordre racine-gauche-droite se nomme préfixe. Le parcours infixe placerait la racine entre ses deux sous-arbres.'
            ]
          ),
          { question: '4', reuse: 2 }
        ]
      },
      {
        id: 'e4',
        title: 'Exercice 4 — Adressage IPv4',
        context:
          'Schéma transcrit : SWITCH1 relie PC1 172.16.1.10/16, PC2 172.16.1.11/16, PC3 172.16.2.10/16 à R2 172.16.0.1/16. SWITCH2 relie PC6 192.168.20.11/24, PC7 192.168.20.10/24 et PC8 à R1 192.168.20.1/24. SWITCH3 relie PC4 192.168.0.20/24, PC5 192.168.0.21/24 à R3 192.168.0.1/24. Interrouteurs : R2—R1 avec .100.2 et .100.3 ; R1—R3 avec .100.4 et .100.5 ; R2—R3 avec .100.1 et .100.6, toutes en 192.168.100.x/24. Le dessin affecte donc un même préfixe aux trois liens : on les compte comme une seule plage d’adressage, sans supposer trois nouveaux préfixes. PC8 rejoint SWITCH2.',
        questions: [
          a(
            'A1',
            'Délimiter les sous-réseaux',
            'Dessine les regroupements du document réponse. Contrôle ciblé : combien de préfixes réseau distincts sont employés ?',
            '4',
            [
              'Un routeur relie des réseaux ; un switch regroupe les hôtes d’un réseau local.',
              'Les trois liaisons entre routeurs portent ici le même /24 : compte les préfixes donnés.'
            ],
            [
              'Les postes de SWITCH1 partagent 172.16.0.0/16 ; ceux de SWITCH2 partagent 192.168.20.0/24.',
              'Les postes de SWITCH3 partagent 192.168.0.0/24. Les interfaces interrouteurs ont toutes le préfixe 192.168.100.0/24.',
              'On identifie donc quatre préfixes distincts. Ce dessin pédagogique ne précise pas la réalisation de la couche liaison commune des liens interrouteurs.'
            ],
            'Reproduis le schéma et encadre les trois réseaux de postes ainsi que les interfaces portant 192.168.100.0/24. Le contrôle porte sur le nombre de préfixes, pas sur la qualité des contours.'
          ),
          a(
            'A2a',
            'Taille d’une adresse IPv4',
            'Combien d’octets composent une adresse IPv4 ?',
            '4',
            ['Une adresse possède 32 bits.', 'Un octet contient 8 bits, pas 4.'],
            [
              'Une adresse IPv4 contient 32 bits.',
              'Chaque groupe décimal représente un octet de 8 bits.',
              '32/8 = 4 : il faut quatre octets.'
            ]
          ),
          a(
            'A2b',
            'Coder PC7 en binaire',
            'Donne 192.168.20.10 en quatre groupes binaires de 8 bits, séparés par des points.',
            '11000000.10101000.00010100.00001010',
            [
              'Décompose chaque octet selon les poids 128,64,32,16,8,4,2,1.',
              'Conserve les zéros initiaux pour obtenir huit bits par groupe.'
            ],
            [
              '192 = 128+64, donc 11000000 ; 168 = 128+32+8, donc 10101000.',
              '20 = 16+4 donne 00010100 ; 10 = 8+2 donne 00001010.',
              'L’adresse complète est 11000000.10101000.00010100.00001010.'
            ]
          ),
          a(
            'A2c',
            'Masque /24 en binaire',
            'Donne le masque /24 en quatre groupes binaires de huit bits.',
            '11111111.11111111.11111111.00000000',
            [
              'Le nombre après / désigne les bits de réseau mis à 1.',
              'Les bits de réseau sont les bits de poids fort, à gauche.'
            ],
            [
              'Un /24 met les 24 premiers bits à 1.',
              'Ils occupent trois octets complets ; les huit derniers bits valent 0.',
              'On obtient 11111111.11111111.11111111.00000000.'
            ]
          ),
          a(
            'A2d',
            'Masque décimal',
            'Convertis ce masque en notation décimale pointée.',
            '255.255.255.0',
            [
              'Un octet entièrement à 1 vaut la somme de ses huit poids.',
              '24 est une longueur de préfixe, pas la valeur du dernier octet.'
            ],
            [
              '11111111 vaut 128+64+32+16+8+4+2+1 = 255.',
              '00000000 vaut 0.',
              'Le masque décimal est 255.255.255.0.'
            ]
          ),
          a(
            'A2d.i',
            'ET logique en binaire',
            'Donne l’adresse réseau binaire de PC7 après ET avec le masque.',
            '11000000.10101000.00010100.00000000',
            [
              'Un ET avec 1 conserve le bit ; avec 0 il le met à zéro.',
              'L’octet de l’hôte ne participe pas au préfixe /24.'
            ],
            [
              'Le masque conserve les trois premiers octets.',
              'Il annule tous les bits du quatrième octet, initialement 00001010.',
              'Le résultat est 11000000.10101000.00010100.00000000.'
            ]
          ),
          a(
            'A2d.ii',
            'Adresse du réseau',
            'Donne l’adresse réseau en décimal pointé.',
            '192.168.20.0',
            [
              'Reconvertis les quatre octets issus du ET.',
              'L’adresse d’un hôte n’est pas celle de son réseau.'
            ],
            [
              'Les trois premiers octets restent 192,168,20.',
              'Le quatrième octet a été mis à zéro.',
              'PC7 appartient à 192.168.20.0/24 ; l’adresse du réseau est 192.168.20.0.'
            ]
          ),
          a(
            'A3',
            'Connecter PC8',
            'Parmi 192.168.20.0 ; 192.256.20.11 ; 192.168.20.30 ; 192.168.20.230 ; 192.168.20.260 ; 192.168.27.11, donne en JSON les adresses utilisables pour PC8, dans l’ordre proposé.',
            '["192.168.20.30","192.168.20.230"]',
            [
              'Une adresse doit appartenir au /24 de SWITCH2 et avoir des octets de 0 à 255.',
              'L’adresse réseau .0 est réservée ; les nombres 256 et 260 ne sont pas des octets.'
            ],
            [
              'Le préfixe requis est 192.168.20 ; 192.168.27.11 appartient à un autre réseau.',
              'Les propositions avec 256 ou 260 sont invalides ; .0 désigne le réseau.',
              'Seules .30 et .230 sont des adresses d’hôte valides et non déjà utilisées dans le schéma.'
            ]
          ),
          p(
            'B',
            'Convertir les quatre octets',
            'Écris IP_bin(ip), qui prend quatre entiers de 0 à 255 et renvoie quatre listes de huit bits. Utilise dec_bin, fournie.',
            'IP_bin',
            'ip',
            '    resultat = []\n    for octet in ip:\n        resultat.append(dec_bin(octet))\n    return resultat',
            [
              [
                [[192, 168, 0, 1]],
                [
                  [1, 1, 0, 0, 0, 0, 0, 0],
                  [1, 0, 1, 0, 1, 0, 0, 0],
                  [0, 0, 0, 0, 0, 0, 0, 0],
                  [0, 0, 0, 0, 0, 0, 0, 1]
                ]
              ],
              [[[0, 0, 0, 0]], Array(4).fill(Array(8).fill(0))],
              [[[255, 255, 255, 255]], Array(4).fill(Array(8).fill(1))]
            ],
            [
              'Chaque octet devient un élément de la liste résultat.',
              'append conserve les sous-listes ; une concaténation les aplatirait.'
            ],
            [
              'On crée une liste vide pour les quatre résultats.',
              'On appelle dec_bin sur chacun des octets et on ajoute la liste obtenue.',
              'Le retour contient quatre listes de huit bits, dans l’ordre initial. La fonction donnée gère le remplissage par des zéros.'
            ],
            'def dec_bin(n):\n    return [int(c) for c in format(n, "08b")]\n'
          )
        ]
      },
      {
        id: 'e5',
        title: 'Exercice 5 — Piles',
        context:
          'Les piles sont représentées [bas,...,sommet]. La pile du sujet est donc [5,1,7,4]. Utilise exclusivement creer_pile, empiler, depiler et est_vide. maximum reçoit une pile non vide ; taille peut recevoir une pile vide. Les fonctions sont autorisées à vider la pile dans cet exercice.',
        questions: [
          a(
            '1',
            'Suivre trois opérations',
            'Depuis P=[5,1,7,4], on exécute empiler(P,8), depiler(P), est_vide(P). Donne en JSON les trois valeurs de retour (None devient null). Reproduis aussi les piles dans le brouillon.',
            '[null,8,false]',
            [
              'Les opérations se suivent sur la même pile.',
              'empiler modifie la pile mais ne renvoie pas le nouvel élément.'
            ],
            [
              'empiler ajoute 8 au sommet ; le retour vaut None et P devient [5,1,7,4,8].',
              'depiler retire et renvoie 8 : P retrouve [5,1,7,4].',
              'P contient encore quatre éléments : est_vide renvoie False. Les retours sont donc [None,8,False].'
            ],
            'Dessine la pile après chaque opération et indique chaque retour. Le contrôle porte uniquement sur les retours.'
          ),
          a(
            '2',
            'Renverser une pile',
            'transforme crée Q vide, dépile entièrement P et empile chaque valeur dans Q, puis renvoie (P,Q). Pour P=[5,1,7,4], donne les deux piles finales en JSON, chacune du bas vers le sommet.',
            '[[],[4,7,1,5]]',
            [
              'Le premier sommet retiré devient le fond de la nouvelle pile.',
              'P est consommée : elle ne conserve aucun élément.'
            ],
            [
              'Les dépilements fournissent 4,7,1,5 dans cet ordre.',
              'Les empilements successifs construisent Q=[4,7,1,5].',
              'P est vide et Q est inversée ; le couple de piles est ([],[4,7,1,5]).'
            ]
          ),
          p(
            '3',
            'Maximum d’une pile',
            'Écris maximum(P) pour une pile non vide d’entiers positifs. Utilise seulement les primitives ; tu peux vider P.',
            'maximum',
            'P',
            '    m = depiler(P)\n    while not est_vide(P):\n        v = depiler(P)\n        if v > m:\n            m = v\n    return m',
            [
              [[[5, 1, 7, 4]], 7],
              [[[9]], 9],
              [[[2, 8, 8, 1]], 8]
            ],
            [
              'Initialise le maximum avec un véritable élément de la pile.',
              'Il faut comparer chaque valeur dépilée, pas seulement le premier sommet.'
            ],
            [
              'On retire un premier élément pour initialiser m.',
              'On dépile ensuite tous les autres et on remplace m lorsqu’une valeur est plus grande.',
              'À la fin, m est supérieur ou égal à tous les éléments rencontrés : c’est le maximum. La pile peut être vide après cette opération.'
            ],
            pile
          ),
          a(
            '4a',
            'Compter par dépilements',
            'Décris une stratégie pour calculer la taille. Contrôle : si la pile non vide contient cinq éléments, combien de dépilements réussis faut-il pour la vider ?',
            '5',
            [
              'Un compteur s’incrémente après chaque retrait.',
              'Le sommet ne contient pas la taille : sa valeur peut être quelconque.'
            ],
            [
              'On initialise un compteur à zéro.',
              'Tant que la pile n’est pas vide, on retire un élément et on ajoute 1 au compteur.',
              'Cinq éléments demandent cinq retraits. Le compteur final est la taille ; cette stratégie consomme la pile, ce que le sujet permet.'
            ],
            'Présente la stratégie, sa condition d’arrêt et l’interprétation du compteur. Précise si elle conserve la pile.'
          ),
          p(
            '4b',
            'Programmer taille',
            'Écris taille(P) avec les primitives de pile. La pile peut être vidée ; une pile vide a pour taille 0.',
            'taille',
            'P',
            '    n = 0\n    while not est_vide(P):\n        depiler(P)\n        n += 1\n    return n',
            [
              [[[]], 0],
              [[[12, 1, 7, 4, 9]], 5],
              [[[8]], 1]
            ],
            [
              'La valeur du compteur avant la boucle est aussi le résultat du cas vide.',
              'Le return se place après la boucle pour compter tous les éléments.'
            ],
            [
              'On initialise n à 0.',
              'Chaque dépilement retire exactement un élément et incrémente n.',
              'Lorsque la pile est vide, n est le nombre initial d’éléments. La boucle termine parce que la taille diminue à chaque tour.'
            ],
            pile
          )
        ]
      }
    ]
  },
  'annale-2021-groupe2-panier': {
    title: 'Centres étrangers 2021 — sujet intégral, groupe 2 (21-NSIJ1AN1)',
    introduction:
      'Les cinq exercices : parc informatique SQL, systèmes et routage, promotions, arbre de compétition et files/piles.',
    prerequisites: [
      'Lire un schéma relationnel et écrire des requêtes SQL.',
      'Utiliser boucles, récursivité et structures de données.',
      'Distinguer matériel, processus et routage.'
    ],
    adaptation:
      'Les dessins et justifications ont un brouillon et une vérification ciblée. Les arbres sont des triplets [valeur,gauche,droit], None pour le vide ; les files sont fournies du premier au dernier élément, les piles du bas au sommet. Les fonctions de restauration sont testées avec une enveloppe qui relit la file. Les anciens ateliers de l’exercice 3 sont réutilisés. Les requêtes SQL s’exécutent sur les extraits officiels.',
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
      'e3:1a',
      'e3:1b',
      'e3:2',
      'e3:3a',
      'e3:3b',
      'e3:4a',
      'e3:4b',
      'e3:4c',
      'e4:1a',
      'e4:1b',
      'e4:1c',
      'e4:2a',
      'e4:2b',
      'e4:3a',
      'e4:3b',
      'e4:4',
      'e5:1a',
      'e5:1b',
      'e5:2',
      'e5:3',
      'e5:4'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Parc informatique',
        context:
          informatique +
          '\nUn ordinateur peut être relié à plusieurs imprimantes et une imprimante à plusieurs ordinateurs. Chaque salle a au plus un vidéoprojecteur ; video indique si l’ordinateur y est effectivement connecté. Les numéros de salle sont des textes pour conserver leurs zéros initiaux.',
        questions: [
          s(
            '1a',
            'Projeter deux attributs',
            'Reproduis la requête SELECT salle, marque_ordi FROM Ordinateur et examine son résultat. Dans le brouillon, écris les cinq lignes produites.',
            informatique,
            'SELECT salle, marque_ordi FROM Ordinateur;',
            [
              ['012', 'HP'],
              ['114', 'Lenovo'],
              ['223', 'Dell'],
              ['223', 'Dell'],
              ['223', 'Dell']
            ],
            [
              'SELECT choisit les colonnes dans l’ordre écrit.',
              'Sans DISTINCT, les lignes identiques sont conservées.'
            ],
            [
              'Chaque ligne d’Ordinateur contribue au résultat.',
              'On garde salle puis marque_ordi et on abandonne les autres attributs.',
              'Le résultat contient (012,HP),(114,Lenovo) puis trois fois (223,Dell). Les répétitions correspondent à trois ordinateurs distincts.'
            ],
            {
              writingPrompt:
                'Prévois et écris les cinq lignes avant d’exécuter la requête ; explique les répétitions.'
            }
          ),
          s(
            '1b',
            'Filtrer les connexions vidéo',
            'Exécute une requête donnant nom_ordi et salle pour les ordinateurs dont video vaut true, puis explique les trois lignes.',
            informatique,
            'SELECT nom_ordi,salle FROM Ordinateur WHERE video = true;',
            [
              ['Gen-24', '012'],
              ['Tech-62', '114'],
              ['Gen-132', '223']
            ],
            [
              'Le filtre s’applique aux lignes avant de lire les colonnes demandées.',
              'La présence d’un vidéoprojecteur dans la salle ne signifie pas que chaque ordinateur y est connecté.'
            ],
            [
              'video vaut true pour Gen-24,Tech-62 et Gen-132.',
              'Gen-133 et Gen-134 sont exclus, même s’ils partagent la salle 223.',
              'La projection donne les couples (Gen-24,012),(Tech-62,114),(Gen-132,223).'
            ]
          ),
          s(
            '2',
            'Sélectionner et trier par année',
            'Écris la requête donnant tous les attributs des ordinateurs d’année supérieure ou égale à 2017, classés par année croissante.',
            informatique,
            'SELECT * FROM Ordinateur WHERE annee >= 2017 ORDER BY annee;',
            [
              ['Gen-132', '223', 'Dell', 'Inspiron Compact', 2019, 1],
              ['Gen-133', '223', 'Dell', 'Inspiron Compact', 2019, 0],
              ['Gen-134', '223', 'Dell', 'Inspiron Compact', 2019, 0]
            ],
            [
              'Le filtre et le tri sont deux clauses différentes.',
              'N’utilise pas > si la borne 2017 doit être incluse.'
            ],
            [
              'SELECT * conserve tous les attributs.',
              'WHERE annee >= 2017 conserve les trois Dell de 2019 dans l’extrait.',
              'ORDER BY annee impose l’ordre croissant ; des années égales peuvent apparaître dans n’importe quel ordre relatif.'
            ]
          ),
          a(
            '3a',
            'Évaluer une clé primaire',
            'Pourquoi salle ne peut-elle être clé primaire d’Ordinateur ? Contrôle : combien de lignes de l’extrait ont la salle 223 ?',
            '3',
            [
              'Une clé primaire identifie une seule ligne.',
              'Le numéro d’une salle peut être partagé par plusieurs ordinateurs.'
            ],
            [
              'Gen-132,Gen-133 et Gen-134 sont tous en 223.',
              'La valeur de salle n’est donc pas unique.',
              'Une clé primaire ne tolère pas ces doublons ; nom_ordi, unique sur le réseau, est adapté.'
            ],
            'Explique la propriété de clé primaire violée et donne un contre-exemple précis dans la table.'
          ),
          a(
            '3b',
            'Schéma d’Imprimante',
            'Écris le schéma relationnel complet et précise la clé primaire composée. Contrôle : quel attribut d’Imprimante est clé étrangère vers Ordinateur ?',
            'nom_ordi',
            [
              'Une association imprimante–ordinateur peut occuper plusieurs lignes.',
              'La salle d’un ordinateur n’est pas unique : elle ne peut servir de cible de référence.'
            ],
            [
              'Le schéma est Imprimante(nom_imprimante:texte, marque_imp:texte, modele_imp:texte, salle:texte, nom_ordi:texte).',
              'La clé primaire est le couple (nom_imprimante,nom_ordi) : il distingue chaque association.',
              'nom_ordi référence Ordinateur(nom_ordi). salle n’est pas une clé étrangère de cette table vers Ordinateur car salle n’y est pas unique.'
            ],
            'Rédige le schéma avec types, clé primaire composée et référence étrangère explicite.'
          ),
          s(
            '4a',
            'Ajouter un vidéoprojecteur',
            'Insère le vidéoprojecteur de salle 315 : marque NEC, modèle ME402X, sans TNI.',
            informatique,
            "INSERT INTO Videoprojecteur VALUES ('315','NEC','ME402X',false);",
            [
              ['012', 'Epson', 'xb27', 1],
              ['114', 'Sanyo', 'PLV-Z3', 0],
              ['223', 'Optoma', 'HD143X', 0],
              ['225', 'Optoma', 'HD143X', 1],
              ['315', 'NEC', 'ME402X', 0]
            ],
            [
              'Une insertion doit donner une valeur pour chaque attribut annoncé.',
              'false représente l’absence de TNI ; ce n’est pas une chaîne de caractères.'
            ],
            [
              'La relation attend salle,marque_video,modele_video,tni.',
              'On fournit les quatre valeurs dans cet ordre, avec false pour tni.',
              'La nouvelle ligne s’ajoute sans changer les quatre lignes existantes.'
            ],
            { verifyQuery: 'SELECT * FROM Videoprojecteur ORDER BY salle;', ordered: true }
          ),
          s(
            '4b',
            'Joindre les équipements',
            'Donne salle, nom_ordi, marque_video des ordinateurs connectés à un vidéoprojecteur équipé d’un TNI.',
            informatique,
            'SELECT O.salle,O.nom_ordi,V.marque_video FROM Ordinateur O JOIN Videoprojecteur V ON O.salle=V.salle WHERE O.video=true AND V.tni=true;',
            [['012', 'Gen-24', 'Epson']],
            [
              'Les salles associent les ordinateurs à leur vidéoprojecteur.',
              'Filtrer seulement tni oublierait de vérifier la connexion réelle de l’ordinateur.'
            ],
            [
              'On joint O et V par O.salle=V.salle.',
              'On impose O.video=true et V.tni=true : la salle 225 n’a ici aucun ordinateur et les autres TNI ne conviennent pas.',
              'Gen-24 est le seul ordinateur de l’extrait qui satisfait toutes les conditions ; on renvoie 012,Gen-24,Epson.'
            ]
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — SoC, processus et routage',
        context:
          'Applications : traitement de texte détient D1 et attend D2 ; tableur détient D5 et attend D1 ; SGBD détient D2 et attend D3,D4 ; CAO détient D4 et attend D3,D5.\nTables RIP, chaque entrée destination:passerelle : A={B:B,C:C,D:C,E:B,F:B}; B={A:A,C:C,D:C,E:E,F:E}; C={A:A,B:B,D:D,E:B,F:D}; D={A:C,B:C,C:C,E:E,F:F}; E={A:B,B:B,C:B,D:D,F:F}; F={A:D,B:E,C:D,D:D,E:E}.',
        questions: [
          a(
            '1',
            'Intégrer les fonctions dans une puce',
            'Cite deux avantages d’un SoC embarqué. Contrôle ciblé : donne le terme qui désigne une moindre énergie utilisée, sous la forme « faible … ».',
            'faible consommation',
            [
              'Pense aux contraintes d’un véhicule : place et alimentation.',
              'Un SoC n’est pas nécessairement plus puissant que tout ordinateur classique.'
            ],
            [
              'Un SoC rassemble processeur, contrôleurs et souvent mémoire dans un circuit.',
              'Cette intégration réduit l’encombrement et la longueur des communications internes.',
              'Une faible consommation et une petite taille sont deux avantages pertinents pour un système embarqué.'
            ],
            'Cite et explique deux avantages parmi encombrement réduit, consommation réduite, coût de fabrication adapté et intégration simplifiée.'
          ),
          a(
            '2',
            'Détecter l’attente circulaire',
            'Montre l’attente mutuelle des applications. Comment nomme-t-on cette situation ?',
            'interblocage',
            [
              'Construis un arc d’une application vers le détenteur de la donnée attendue.',
              'D3 n’a pas de détenteur indiqué : utilise un cycle entièrement justifié par le tableau.'
            ],
            [
              'Le traitement de texte attend D2 détenue par le SGBD.',
              'Le SGBD attend D4 détenue par la CAO, qui attend D5 détenue par le tableur ; le tableur attend D1 détenue par le traitement de texte.',
              'On obtient un cycle d’attente traitement de texte→SGBD→CAO→tableur→traitement de texte. Dans les hypothèses de rétention des données, c’est un interblocage.'
            ],
            'Écris la chaîne complète des attentes, identifie les données et explique pourquoi aucune application du cycle ne progresse.'
          ),
          a(
            '3',
            'Acheminer A vers F',
            'Donne la liste JSON du chemin suivi de A vers F en appliquant successivement les tables.',
            '["A","B","E","F"]',
            [
              'À chaque étape, consulte la destination finale F dans la table du routeur courant.',
              'Une passerelle n’est pas nécessairement la destination finale.'
            ],
            [
              'La table de A choisit B pour joindre F.',
              'La table de B choisit E pour joindre F.',
              'La table de E choisit directement F : le chemin est A→B→E→F.'
            ]
          ),
          a(
            '4',
            'Reconstruire les liaisons',
            'Reproduis le graphe à partir des tables. Contrôle : donne le nombre de liaisons non orientées directes.',
            '8',
            [
              'Une destination égale à sa propre passerelle correspond à un voisin direct.',
              'Ne compte chaque liaison qu’une fois, même si elle apparaît dans les deux tables.'
            ],
            [
              'A est voisin de B et C ; B est aussi voisin de C et E.',
              'C est voisin de D ; D est voisin de E et F ; E est voisin de F.',
              'Les huit arêtes sont AB,AC,BC,BE,CD,DE,DF,EF. Elles suffisent à retrouver les chemins RIP annoncés.'
            ],
            'Dessine les six routeurs et les huit liaisons, en justifiant chaque arête par une entrée directe de table.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Promotions sur un panier',
        context:
          'Panier du sujet : [30.5,15,6,20,5,35,10.5], total 122 €. Chaque offre est indépendante. Déstockage : chaque groupe successif de trois articles complets offre son article le moins cher ; les zéro, un ou deux derniers articles restent au prix normal. Les paniers supplémentaires servent à vérifier les frontières.',
        questions: [
          { question: '1a', reuse: 0 },
          { question: '1b', reuse: 1 },
          { question: '2', reuse: 2 },
          p(
            '3a',
            'Minimum du panier',
            'Écris minimum(tab) pour une liste non vide de nombres, sans appeler min.',
            'minimum',
            'tab',
            '    m = tab[0]\n    for v in tab:\n        if v < m:\n            m = v\n    return m',
            [
              [[[30.5, 15, 6, 20, 5, 35, 10.5]], 5],
              [[[7]], 7],
              [[[-2, -7, 0]], -7]
            ],
            [
              'Initialise la valeur avec un élément réellement présent.',
              'Partir de zéro échoue sur un panier dont tous les prix sont positifs.'
            ],
            [
              'm commence à tab[0].',
              'Chaque valeur inférieure à m remplace le minimum courant.',
              'À la fin, m est le plus petit élément du tableau. Une liste d’un seul élément est traitée sans cas spécial.'
            ]
          ),
          p(
            '3b',
            'Offre bon client',
            'Écris offre_bon_client(tab) : à partir de deux articles, offre exactement un article de prix minimal. Zéro ou un article ne reçoit pas cette remise.',
            'offre_bon_client',
            'tab',
            '    total = 0\n    for prix in tab:\n        total += prix\n    if len(tab) >= 2:\n        plus_petit = tab[0]\n        for prix in tab:\n            if prix < plus_petit:\n                plus_petit = prix\n        total -= plus_petit\n    return total',
            [
              [[[]], 0],
              [[[20]], 20],
              [[[20, 5, 5]], 25],
              [[[30.5, 15, 6, 20, 5, 35, 10.5]], 117]
            ],
            [
              'Calcule le total puis retire une seule valeur minimale.',
              'Deux articles au même prix minimal ne sont pas tous les deux gratuits.'
            ],
            [
              'On additionne tous les articles.',
              'On recherche le minimum seulement si le panier contient au moins deux articles.',
              'On le soustrait une fois : [20,5,5] coûte 25 et le panier du sujet coûte 117. Le panier à un article reste inchangé.'
            ]
          ),
          a(
            '4a',
            'Changer l’ordre change la remise',
            'Propose dans le brouillon un autre ordre des sept articles dont le prix déstockage diffère de 111 €. Contrôle : quel prix donne [35,30.5,20,15,10.5,6,5] ?',
            '96',
            [
              'Calcule le minimum de chaque groupe de trois.',
              'Le dernier article isolé n’est pas offert.'
            ],
            [
              'Le premier groupe [35,30.5,20] offre 20.',
              'Le second [15,10.5,6] offre 6 ; le dernier 5 reste payant.',
              'La somme initiale est 122, donc le prix est 122-20-6=96 €, différent de 111 €.'
            ],
            'Propose un ordre, écris ses deux groupes complets et calcule les deux remises. Le contrôle utilise l’ordre proposé dans la question.'
          ),
          a(
            '4b',
            'Atteindre le meilleur prix',
            'Propose un panier de prix minimal avec les mêmes articles et justifie-le. Contrôle : quel est ce prix minimal en euros ?',
            '96',
            [
              'Pour offrir un prix élevé, il faut l’accompagner de deux prix au moins aussi élevés.',
              'On ne peut pas offrir les deux plus chers : chacun aurait besoin de deux articles plus chers.'
            ],
            [
              'Après tri décroissant, les prix sont 35,30.5,20,15,10.5,6,5.',
              'Le premier prix offert ne peut dépasser 20, car seules deux valeurs le dépassent. Le second ne peut dépasser 6 après avoir constitué deux groupes de trois : les deux minimums offerts sont bornés par les rangs 3 et 6.',
              'Le groupement décroissant atteint ces bornes, donc la remise maximale est 26 et le prix minimal vaut 96 €.'
            ],
            'Donne un ordre optimal et démontre qu’aucun groupement ne peut offrir davantage. Le contrôle valide seulement le prix final.'
          ),
          a(
            '4c',
            'Choisir un algorithme de classement',
            'Quel sens de tri permet de former directement les groupes optimaux, les articles les plus chers d’abord ? Réponds croissant ou décroissant.',
            'décroissant',
            [
              'Il faut regrouper les articles chers pour offrir un minimum élevé.',
              'Un tri croissant laisserait potentiellement les plus chers dans le reste payant.'
            ],
            [
              'On trie les articles par prix décroissant.',
              'On forme les groupes successifs de trois ; leur troisième article est alors le moins cher de son groupe.',
              'On offre ainsi les articles de rangs 3,6,9… en conservant pour le reste les moins chers. Les bornes sur ces rangs prouvent l’optimalité.'
            ],
            'Nomme l’algorithme de tri, précise son sens et explique pourquoi il maximise la somme des articles offerts. Aucun code de tri n’est demandé.'
          )
        ]
      },
      {
        id: 'e4',
        title: 'Exercice 4 — Arbre de compétition',
        context:
          'B = ' +
          JSON.stringify(b) +
          '\nChaque feuille représente un participant ; chaque nœud interne porte le vainqueur du match entre les racines de ses deux sous-arbres. Tous les joueurs ont un nom distinct et les feuilles sont à la même hauteur. Primitives Python :\n' +
          treeAPI,
        questions: [
          a(
            '1a',
            'Lire la finale et les participants',
            'Indique la racine puis les feuilles de B. Donne [racine,[feuilles de gauche à droite]] en JSON.',
            '["Lea",["Marc","Lea","Claire","Theo","Marie","Louis","Anne","Kevin"]]',
            [
              'Les feuilles n’ont pas d’enfant.',
              'Un prénom peut figurer plusieurs fois dans l’arbre mais une seule fois parmi les feuilles.'
            ],
            [
              'La racine est Lea : elle gagne le tournoi.',
              'Les feuilles sont les huit joueurs inscrits, lus de gauche à droite.',
              'Le résultat est Lea puis [Marc,Lea,Claire,Theo,Marie,Louis,Anne,Kevin]. Les noms internes représentent des victoires, pas de nouveaux participants.'
            ]
          ),
          p(
            '1b',
            'Renvoyer le vainqueur',
            'Écris vainqueur(arb) pour un arbre non vide avec les primitives.',
            'vainqueur',
            'arb',
            '    return racine(arb)',
            [
              [[b], 'Lea'],
              [[['A', null, null]], 'A'],
              [[['X', ['X', null, null], ['Y', null, null]]], 'X']
            ],
            [
              'Le résultat du dernier match est stocké tout en haut.',
              'Un parcours entier serait inutile pour lire ce résultat.'
            ],
            [
              'Chaque nœud interne mémorise le gagnant du match représenté.',
              'La racine représente la finale, ou le seul joueur lorsqu’il n’y a pas de match.',
              'Il suffit de renvoyer racine(arb), sans parcourir les descendants.'
            ],
            treeAPI
          ),
          p(
            '1c',
            'Renvoyer les finalistes',
            'Écris finale(arb), pour un tournoi d’au moins deux joueurs, renvoyant les deux finalistes dans l’ordre gauche puis droite.',
            'finale',
            'arb',
            '    return [racine(gauche(arb)), racine(droit(arb))]',
            [
              [[b], ['Lea', 'Louis']],
              [[['A', ['A', null, null], ['B', null, null]]], ['A', 'B']],
              [[['C', ['D', null, null], ['C', null, null]]], ['D', 'C']]
            ],
            [
              'Les sous-arbres immédiats correspondent aux deux moitiés du tournoi.',
              'Les finalistes ne sont pas nécessairement des feuilles de la racine.'
            ],
            [
              'Le gagnant du sous-tournoi gauche atteint la finale.',
              'Le gagnant du sous-tournoi droit est son adversaire.',
              'On lit donc les deux racines des enfants et on les réunit dans une liste.'
            ],
            treeAPI
          ),
          p(
            '2a',
            'Compter les apparitions',
            'Écris occurrences(arb, nom), récursivement, y compris pour un arbre vide.',
            'occurrences',
            'arb, nom',
            '    if est_vide(arb):\n        return 0\n    ici = 1 if racine(arb) == nom else 0\n    return ici + occurrences(gauche(arb), nom) + occurrences(droit(arb), nom)',
            [
              [[b, 'Anne'], 2],
              [[b, 'Lea'], 4],
              [[null, 'A'], 0],
              [[b, 'Absent'], 0]
            ],
            [
              'Décompose les occurrences entre racine, gauche et droite.',
              'Sans cas vide, les appels finissent par demander la racine de None.'
            ],
            [
              'Un arbre vide contient zéro occurrence.',
              'Pour un nœud, on compte 1 si sa valeur est nom, sinon 0.',
              'On ajoute les deux résultats récursifs : tous les nœuds sont comptés exactement une fois. Anne apparaît deux fois et Lea quatre fois.'
            ],
            treeAPI
          ),
          p(
            '2b',
            'Savoir si un joueur a gagné',
            'Écris a_gagne(arb, nom) sans fonction auxiliaire de solution fournie. Un joueur a gagné s’il apparaît dans un nœud interne.',
            'a_gagne',
            'arb, nom',
            '    if est_vide(arb):\n        return False\n    if not est_vide(gauche(arb)) and racine(arb) == nom:\n        return True\n    return a_gagne(gauche(arb), nom) or a_gagne(droit(arb), nom)',
            [
              [[b, 'Louis'], true],
              [[b, 'Marc'], false],
              [[null, 'A'], false],
              [[['A', null, null], 'A'], false]
            ],
            [
              'Une apparition dans une feuille prouve la participation, pas une victoire.',
              'Un arbre réduit à une feuille ne représente aucun match.'
            ],
            [
              'Les nœuds internes représentent précisément les matchs gagnés.',
              'On vérifie donc si la racine est interne et porte nom, puis on cherche dans les sous-arbres.',
              'Une autre solution pour un tournoi d’au moins deux joueurs teste occurrences(arb,nom)>1. La version proposée traite aussi un tournoi sans match.'
            ],
            treeAPI
          ),
          a(
            '3a',
            'Distinguer apparitions et matchs joués',
            'Pourquoi renvoyer occurrences(arb,nom) donne-t-il un nombre de matchs erroné ? Contrôle : combien d’apparitions a Lea dans B ?',
            '4',
            [
              'Compare les victoires du vainqueur et son apparition comme participant.',
              'Pour un perdant, l’apparition comme feuille compense son dernier match perdu.'
            ],
            [
              'Lea apparaît dans sa feuille, après son premier match, après sa demi-finale et à la racine.',
              'Cela fait quatre occurrences mais seulement trois matchs : la racine compte la victoire finale en plus de la présence initiale.',
              'Pour un non-vainqueur, occurrences compte les victoires plus la présence initiale, ce qui correspond à ses victoires plus sa défaite. Il faut donc corriger le cas du vainqueur.'
            ],
            'Identifie le nœud qui conduit au décalage pour le vainqueur et explique pourquoi les autres joueurs n’ont pas le même décalage.'
          ),
          p(
            '3b',
            'Compter les matchs effectivement joués',
            'Écris nombre_matchs(arb, nom) récursivement : un nœud interne compte un match pour nom si nom est la racine d’un de ses enfants. Renvoie 0 pour un absent ou un tournoi vide.',
            'nombre_matchs',
            'arb, nom',
            '    if est_vide(arb) or est_vide(gauche(arb)):\n        return 0\n    ici = int(racine(gauche(arb)) == nom or racine(droit(arb)) == nom)\n    return ici + nombre_matchs(gauche(arb), nom) + nombre_matchs(droit(arb), nom)',
            [
              [[b, 'Lea'], 3],
              [[b, 'Marc'], 1],
              [[b, 'Anne'], 2],
              [[b, 'Absent'], 0],
              [[['A', null, null], 'A'], 0]
            ],
            [
              'Chaque nœud interne représente exactement un match.',
              'Le nom de sa racine ne donne que le vainqueur ; les deux enfants identifient les joueurs du match.'
            ],
            [
              'Une feuille ou un arbre vide ne représente aucun match.',
              'À chaque nœud interne, on ajoute 1 si l’un des gagnants des deux sous-arbres porte nom.',
              'On additionne les comptes récursifs. Cette méthode compte aussi bien les victoires que la défaite finale éventuelle et gère le tournoi à un joueur.'
            ],
            treeAPI
          ),
          p(
            '4',
            'Lister les participants une seule fois',
            'Complète liste_joueurs(arb) : renvoie uniquement les valeurs des feuilles de gauche à droite. Les participants sont tous distincts.',
            'liste_joueurs',
            'arb',
            '    if est_vide(arb):\n        return []\n    if est_vide(gauche(arb)) and est_vide(droit(arb)):\n        return [racine(arb)]\n    return liste_joueurs(gauche(arb)) + liste_joueurs(droit(arb))',
            [
              [[b], ['Marc', 'Lea', 'Claire', 'Theo', 'Marie', 'Louis', 'Anne', 'Kevin']],
              [[null], []],
              [[['A', null, null]], ['A']]
            ],
            [
              'Distingue arbre vide, feuille et nœud interne.',
              'Ajouter les racines internes créerait plusieurs copies des vainqueurs.'
            ],
            [
              'Le cas vide renvoie [].',
              'Une feuille renvoie la liste contenant son unique valeur.',
              'Un nœud interne concatène les listes des deux sous-arbres. Puisque chaque participant possède une seule feuille, aucun dédoublonnage n’est nécessaire.'
            ],
            treeAPI
          )
        ]
      },
      {
        id: 'e5',
        title: 'Exercice 5 — Files et piles',
        context:
          'L’illustration présente de gauche à droite rouge,vert,jaune,rouge,jaune, avec la sortie à droite. Dans les tests, F est donc [jaune,rouge,jaune,vert,rouge], du premier au dernier à sortir. Les piles sont [bas,...,sommet]. Utilise les primitives de file et de pile fournies, sans accès direct à la représentation dans le code à rédiger.',
        questions: [
          a(
            '1a',
            'Transférer la file vers une pile',
            'P est vide. Tant que F n’est pas vide, empiler(P,defiler(F)). Donne [P,F] en JSON ; P est écrite du bas au sommet.',
            '[["jaune","rouge","jaune","vert","rouge"],[]]',
            [
              'Le jaune à droite du dessin sort en premier.',
              'Le dernier élément sorti sera le sommet de P.'
            ],
            [
              'Les éléments sortent jaune,rouge,jaune,vert,rouge.',
              'Ils sont empilés dans cet ordre : le premier jaune devient le fond.',
              'La file est vide et la pile vaut [jaune,rouge,jaune,vert,rouge] du fond au sommet.'
            ]
          ),
          p(
            '1b',
            'Compter en conservant la file',
            'Écris taille_file(F) en utilisant une file temporaire. L’enveloppe verifier renvoie [taille,F] pour vérifier la restauration exacte.',
            'taille_file',
            'F',
            '    G = creer_file_vide()\n    n = 0\n    while not est_vide(F):\n        enfiler(G, defiler(F))\n        n += 1\n    while not est_vide(G):\n        enfiler(F, defiler(G))\n    return n',
            [
              [[[]], [0, []]],
              [[['a']], [1, ['a']]],
              [[['a', 'b', 'a']], [3, ['a', 'b', 'a']]]
            ],
            [
              'Un premier transfert permet de compter ; un second restaure l’ordre.',
              'Restaurer au moyen d’une pile inverserait l’ordre de la file.'
            ],
            [
              'On transfère F vers G en ajoutant 1 au compteur pour chaque retrait.',
              'Le transfert FIFO conserve l’ordre des éléments dans G.',
              'On transfère G vers F puis on renvoie n. Les tests contrôlent à la fois le nombre et l’ordre initial de F.'
            ],
            file,
            '\ndef verifier(F):\n    n = taille_file(F)\n    return [n, F]\n'
          ),
          p(
            '2',
            'Former une pile dans le même ordre de sortie',
            'Écris former_pile(F), qui peut consommer F. Le premier élément sorti de F doit être au sommet de la pile renvoyée. Utilise une pile temporaire puis une seconde pile.',
            'former_pile',
            'F',
            '    Q = creer_pile_vide()\n    while not est_vide(F):\n        empiler(Q, defiler(F))\n    P = creer_pile_vide()\n    while not est_vide(Q):\n        empiler(P, depiler(Q))\n    return P',
            [
              [[[]], []],
              [[['a']], ['a']],
              [
                [['jaune', 'rouge', 'jaune', 'vert', 'rouge']],
                ['rouge', 'vert', 'jaune', 'rouge', 'jaune']
              ]
            ],
            [
              'Un seul transfert place le premier élément au fond de la pile.',
              'Un deuxième transfert de pile à pile inverse à nouveau cette disposition.'
            ],
            [
              'On vide la file dans Q : le premier élément de F est alors au fond de Q.',
              'On dépile Q dans une nouvelle pile P.',
              'Le premier élément initial termine au sommet de P. Les dépilements de P suivront l’ordre original des défilements de F.'
            ],
            file
          ),
          p(
            '3',
            'Compter une couleur sans modifier F',
            'Écris nb_elements(F, elt) avec une file temporaire. L’enveloppe verifier retourne [nombre,F] pour contrôler la conservation.',
            'nb_elements',
            'F, elt',
            '    G = creer_file_vide()\n    n = 0\n    while not est_vide(F):\n        v = defiler(F)\n        if v == elt:\n            n += 1\n        enfiler(G, v)\n    while not est_vide(G):\n        enfiler(F, defiler(G))\n    return n',
            [
              [
                [[], 'rouge'],
                [0, []]
              ],
              [
                [['rouge', 'vert', 'rouge'], 'rouge'],
                [2, ['rouge', 'vert', 'rouge']]
              ],
              [
                [['jaune', 'vert'], 'rouge'],
                [0, ['jaune', 'vert']]
              ]
            ],
            [
              'Chaque élément doit être sauvegardé, qu’il soit égal à elt ou non.',
              'Ne sors pas de la boucle dès la première occurrence.'
            ],
            [
              'On retire chaque élément, on incrémente seulement s’il est égal à elt.',
              'On enfile tous les éléments dans G pour ne rien perdre.',
              'On reconstitue F depuis G avant le retour. Le compteur mesure toutes les occurrences et la file retrouve exactement son ordre.'
            ],
            file,
            '\ndef verifier(F, elt):\n    n = nb_elements(F, elt)\n    return [n, F]\n'
          ),
          p(
            '4',
            'Vérifier trois plafonds de couleurs',
            'Écris verifier_contenu(F, nb_rouge, nb_vert, nb_jaune). Renvoie True si chaque couleur apparaît au plus son plafond, False sinon. Conserve F ; aucune solution des questions précédentes n’est fournie. L’enveloppe vérifie aussi l’état.',
            'verifier_contenu',
            'F, nb_rouge, nb_vert, nb_jaune',
            "    limites = {'rouge': nb_rouge, 'vert': nb_vert, 'jaune': nb_jaune}\n    comptes = {'rouge': 0, 'vert': 0, 'jaune': 0}\n    G = creer_file_vide()\n    while not est_vide(F):\n        v = defiler(F)\n        if v in comptes:\n            comptes[v] += 1\n        enfiler(G, v)\n    while not est_vide(G):\n        enfiler(F, defiler(G))\n    return all(comptes[c] <= limites[c] for c in comptes)",
            [
              [
                [[], 0, 0, 0],
                [true, []]
              ],
              [
                [['rouge', 'jaune'], 1, 0, 1],
                [true, ['rouge', 'jaune']]
              ],
              [
                [['rouge', 'rouge'], 1, 5, 5],
                [false, ['rouge', 'rouge']]
              ]
            ],
            [
              'Les trois contraintes doivent être vraies simultanément.',
              'Au plus signifie <=, pas une égalité exacte.'
            ],
            [
              'On compte les trois couleurs au cours d’un transfert dans une file temporaire.',
              'On restaure la file avant de conclure, même si un plafond a été dépassé.',
              'On compare chaque compteur à son plafond avec <= et on combine par et. On pourrait aussi réutiliser trois appels à nb_elements après avoir écrit cette fonction.'
            ],
            file,
            '\ndef verifier(F, r, v, j):\n    resultat = verifier_contenu(F, r, v, j)\n    return [resultat, F]\n'
          )
        ]
      }
    ]
  }
};

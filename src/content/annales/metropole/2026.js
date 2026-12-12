// Sujets Métropole 2026 complets (jour 1 et jour 2) : voir le contrat dans
// docs/superpowers/plans/2026-11-03-annales-integrales.md.
import { answer, python, sql } from '../helpers.js';

const refs = (section, count) =>
  Array.from({ length: count }, (_, index) => `${section}:${index + 1}`);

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
function s(question, title, prompt, setup, solution, expected, hints, resolution, extras = {}) {
  return sql(title, prompt, setup, solution, expected, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1],
    ...extras
  });
}
// Une affirmation du jour 1, adaptée en dictionnaire sérialisable.
const aff = (contenu, sorte, likes = 0, dislikes = 0, args = []) => ({
  contenu,
  sorte,
  arguments: args,
  nb_likes: likes,
  nb_dislikes: dislikes
});

const debatDb = `CREATE TABLE utilisateur(pseudo TEXT PRIMARY KEY,email TEXT UNIQUE,nom TEXT,prenom TEXT);
CREATE TABLE affirmation(id_aff INTEGER PRIMARY KEY,contenu TEXT,auteur TEXT REFERENCES utilisateur(pseudo),sorte TEXT,aff_repondue INTEGER REFERENCES affirmation(id_aff),nb_likes INTEGER,nb_dislikes INTEGER);
CREATE TABLE reaction(aff_reagie INTEGER REFERENCES affirmation(id_aff),utilisateur TEXT REFERENCES utilisateur(pseudo),sorte TEXT,PRIMARY KEY(aff_reagie,utilisateur));
INSERT INTO utilisateur VALUES('alice','alice@exemple.fr','Martin','Alice'),('bob','bob@exemple.fr','Leroy','Bob'),('pdurand','pierre.durand@exemple.fr','Durand','Pierre'),('pdurand2','p.durand@exemple.fr','Durand','Pierre'),('jdurand','jeanne.durand@exemple.fr','Durand','Jeanne'),('pmartin','pierre.martin@exemple.fr','Martin','Pierre'),('i<3descartes','rene@exemple.fr','Descartes','René'),('i<3rgpd','anonyme@exemple.fr','Dupont','Camille');
INSERT INTO affirmation VALUES(0,'La Science est une activité humaine objective.','pdurand','sujet',NULL,42,17),(1,'La Science se base sur les faits.','alice','pour',0,20,20),(2,'La Science promeut l’objectivité dans sa méthode.','bob','pour',0,40,10),(3,'La Science est faite par des humains.','i<3rgpd','contre',0,13,12),(4,'La Science subit des pressions.','bob','contre',0,18,6),(7,'Les faits observés restent interprétés.','i<3rgpd','contre',1,15,16),(50,'Les réseaux sociaux nuisent au débat.','pdurand2','sujet',NULL,75,30),(51,'Les algorithmes favorisent les contenus clivants.','pdurand','pour',50,50,4),(52,'Le télétravail améliore la productivité.','jdurand','sujet',NULL,12,3),(53,'Les jeux vidéo sont un art.','pmartin','sujet',NULL,60,9),(54,'Un art suppose une intention d’auteur.','alice','contre',53,49,2),(108,'Cogito ergo sum','alice','pour',53,8,1);
INSERT INTO reaction VALUES(0,'alice','like'),(1,'alice','dislike'),(0,'bob','dislike'),(1,'bob','dislike'),(2,'i<3rgpd','like'),(50,'i<3rgpd','dislike');`;

const covoitBase = `CREATE TABLE utilisateur(id_utilisateur INTEGER PRIMARY KEY,nom TEXT,prenom TEXT);
CREATE TABLE trajet(id_trajet INTEGER PRIMARY KEY,depart TEXT,arrivee TEXT,heure TEXT,nb_places INTEGER,conducteur INTEGER REFERENCES utilisateur(id_utilisateur));
CREATE TABLE inscription(trajet INTEGER REFERENCES trajet(id_trajet),passager INTEGER REFERENCES utilisateur(id_utilisateur),PRIMARY KEY(trajet,passager));
INSERT INTO utilisateur VALUES(4,'Mizab','Yasmine'),(10,'Di Maria','Alexis'),(15,'Rey','Maxime'),(18,'Nguema','Basil'),(25,'Daniel','Valérie'),(30,'Sanches','Nathalie'),(38,'Fabre','Clément');
INSERT INTO trajet VALUES(1280,'Toul','Nancy','2026-06-18 07:30:00',3,30),(1291,'Liverdun','Toul','2026-06-19 07:30:00',3,25),(1292,'Allain','Nancy','2026-06-19 07:45:00',2,30),(1293,'Messein','Nancy','2026-06-19 08:00:00',2,10),(1294,'Nancy','Messein','2026-06-19 18:20:00',2,10),(1296,'Toul','Liverdun','2026-06-19 18:00:00',2,30),(1297,'Toul','Nancy','2026-06-19 07:10:00',3,18),(1301,'Allain','Nancy','2026-06-20 07:45:00',2,30);
INSERT INTO inscription VALUES(1280,25),(1291,4),(1291,15),(1291,38),(1292,18),(1296,18),(1297,10);`;
const covoitDb = `${covoitBase}
INSERT INTO trajet VALUES(1295,'Nancy','Allain','2026-06-19 17:45:00',3,25);
INSERT INTO inscription VALUES(1295,4),(1295,15),(1295,38);`;

export default {
  'annale-2026-ecrit-reseau': {
    title: 'Métropole 2026 jour 1 — les trois exercices',
    introduction:
      'Sujet intégral 26-NSIJ1ME1 : réseau d’un lycée (adressage, routage, chiffrement), jeu du Recto-Verso (binaire, graphes, récursivité) et plateforme de débat (arbres, objets, SQL).',
    prerequisites: [
      'Adressage IPv4, masques et protocoles RIP et OSPF.',
      'Écriture binaire, ou exclusif et parcours de graphes.',
      'Arbres, programmation objet récursive et requêtes SQL.'
    ],
    adaptation:
      'Référence : sujet officiel 26-NSIJ1ME1 de 16 pages (Métropole, Réunion, Mayotte, 16 juin 2026). Les figures (réseau, plateaux, arbre de débat, schéma relationnel) sont transcrites en texte. Les méthodes des classes sont adaptées en fonctions sur des dictionnaires ; le graphe des configurations est donné comme liste d’adjacence indexée par les entiers. Les tables SQL complètent les extraits du sujet par des lignes pédagogiques ; la requête de la question 12 de l’exercice 3 utilise les noms du schéma (aff_repondue, id_aff) au lieu de ceux, différents, imprimés dans le sujet. Les justifications, schémas et requêtes multiples comportent un brouillon sauvegardé avec une vérification courte ciblée. Les trois premiers ateliers de l’ancien extrait sont conservés pour les questions 1 à 3 de l’exercice 1.',
    inventory: [...refs('e1', 10), ...refs('e2', 11), ...refs('e3', 15)],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Réseau, routage et sécurité du lycée',
        context: `Réseau (figure 1 transcrite) : liaisons R1-R2, R1-R3, R1-R4, R2-R3, R2-R4, R3-R4 et R4-R5 ; R5 est relié à Internet. Le lien R2-R4 utilise le réseau 192.168.0.8/30.
Sites : site1 172.16.0.0/20 et site2 172.16.16.0/20 reliés à R1 ; site3 172.16.32.0/20 et site4 172.16.48.0/20 reliés à R2 ; site5 172.16.64.0/20 et site6 172.16.80.0/20 reliés à R3.
Convention : la passerelle d’un site est la dernière adresse IP disponible du sous-réseau, affectée à l’interface du routeur relié au site. Exemple : site6, réseau 172.16.80.0, passerelle 172.16.95.254 sur R3.
Hôte du site3 : address 172.16.32.15, netmask 255.255.240.0, gateway 172.16.48.254. Il atteint les machines du site3 mais pas Internet ; un test vers 172.16.47.254 réussit.
traceroute education.gouv.fr depuis le site3 : 1 R2 [172.16.47.254] ; 2 R3 [192.168.0.14] ; 3 R4 [192.168.0.6] ; 4 R5 [192.168.0.1] ; 5 internet-router.
RIP : coût = nombre de liens traversés. OSPF : coût = 10^8 / débit (débit en bit/s).
Liaisons : R1-R2 Fast Ethernet ; R1-R3 fibre ; R1-R4 Fast Ethernet ; R2-R3 Ethernet ; R2-R4 Ethernet ; R3-R4 fibre ; R4-R5 fibre. Débits : Ethernet 10 Mbit/s, Fast Ethernet 100 Mbit/s, fibre 4 Gbit/s.
Partie C : un pirate contrôle un ordinateur de l’internat (site2) et accède au réseau avant qu’Alice (site4) et Bob (site5) ne commencent leur conversation privée.`,
        questions: [
          { question: '1', reuse: 0 },
          { question: '2', reuse: 1 },
          { question: '3', reuse: 2 },
          a(
            '4',
            'Adresser le lien R2-R4',
            'Propose deux adresses pour les interfaces de R2 et R4 dans 192.168.0.8/30. Réponse JSON des deux adresses dans l’ordre croissant : ["…","…"].',
            '["192.168.0.9","192.168.0.10"]',
            [
              'Compte les bits laissés à la partie machine par un /30, puis le nombre d’adresses du bloc.',
              'Les deux adresses extrêmes d’un bloc ne s’attribuent pas à une interface.'
            ],
            [
              'Un /30 laisse 2 bits machine : le bloc contient 4 adresses, de 192.168.0.8 à 192.168.0.11.',
              '192.168.0.8 est l’adresse du réseau et 192.168.0.11 l’adresse de diffusion.',
              'Il reste 192.168.0.9 et 192.168.0.10, par exemple .9 pour R2 et .10 pour R4.'
            ]
          ),
          a(
            '5',
            'Lire la route RIP',
            'D’après le traceroute, donne le chemin suivi de R2 à R5 et son coût RIP. Réponse JSON : [["R2",…,"R5"],coût].',
            '[["R2","R3","R4","R5"],3]',
            [
              'Chaque ligne du traceroute correspond à un routeur traversé, dans l’ordre.',
              'Le coût RIP compte des liens, pas des routeurs ni des millisecondes.'
            ],
            [
              'Après R2, les paquets passent par R3, puis R4, puis R5.',
              'Le chemin R2 → R3 → R4 → R5 emprunte trois liens.',
              'Le chemin est R2-R3-R4-R5, de coût 3.'
            ]
          ),
          a(
            '6',
            'Diagnostiquer le routage',
            'Après ton explication, vérification : quelle liaison semble hors service ou mal configurée ? Réponds sous la forme Rx-Ry, numéros croissants.',
            'R2-R4',
            [
              'Cherche dans la figure un chemin de R2 à R5 de coût RIP plus faible que celui observé.',
              'RIP choisit toujours une route de coût minimal parmi les liens qui fonctionnent.'
            ],
            [
              'R2 est directement relié à R4 : la route R2-R4-R5 ne coûte que 2.',
              'RIP aurait dû la choisir ; il utilise une route de coût 3, donc il ne connaît pas ce lien.',
              'Le lien R2-R4 (192.168.0.8/30) est probablement coupé ou ses interfaces sont mal adressées : c’est un dysfonctionnement.'
            ],
            'Explique en quoi le chemin observé révèle un dysfonctionnement, puis propose une cause possible.'
          ),
          a(
            '7',
            'Débit et coût',
            'Pour une liaison, veut-on maximiser ou minimiser le débit, puis le coût ? Réponse JSON : ["…","…"] avec maximiser ou minimiser, dans l’ordre débit, coût.',
            '["maximiser","minimiser"]',
            [
              'Le débit mesure la quantité de données transmises par seconde.',
              'La formule rend le coût inversement proportionnel au débit.'
            ],
            [
              'Un débit élevé transmet plus de données par seconde : on cherche à l’augmenter.',
              'Comme coût = 10^8/débit, un débit élevé donne un coût faible.',
              'On maximise le débit et on minimise le coût ; OSPF choisit la route de coût total minimal.'
            ]
          ),
          a(
            '8',
            'Route OSPF du site4',
            'Avec OSPF, donne le chemin d’un paquet du site4 jusqu’à Internet et son coût total. Réponse JSON : [["R2",…,"R5"],coût] avec le coût en écriture décimale.',
            '[["R2","R1","R3","R4","R5"],1.075]',
            [
              'Calcule d’abord le coût de chaque type de liaison en convertissant les débits en bit/s.',
              'Compare tous les chemins menant à R5, pas seulement le plus court en nombre de liens.'
            ],
            [
              'Ethernet : 10^8/10^7 = 10 ; Fast Ethernet : 10^8/10^8 = 1 ; fibre : 10^8/(4×10^9) = 0,025.',
              'Le site4 est relié à R2. R2-R4-R5 coûte 10,025 ; R2-R1-R4-R5 coûte 2,025 ; R2-R1-R3-R4-R5 coûte 1 + 0,025 × 3.',
              'OSPF choisit R2 → R1 → R3 → R4 → R5, de coût 1,075.'
            ],
            'Indique le coût de chaque type de liaison, compare les chemins candidats puis donne le chemin retenu et son coût.'
          ),
          a(
            '9',
            'Choisir le chiffrement',
            'Après ta justification, vérification : quel chiffrement Alice et Bob doivent-ils préférer ? Réponds symétrique ou asymétrique.',
            'asymétrique',
            [
              'Demande-toi comment les deux interlocuteurs obtiendraient une clé commune.',
              'Le pirate est déjà sur le réseau quand l’échange commence.'
            ],
            [
              'En chiffrement symétrique, la même clé secrète doit être transmise à l’autre : le pirate pourrait l’intercepter.',
              'En chiffrement asymétrique, seule la clé publique circule ; la clé privée qui déchiffre n’est jamais transmise.',
              'Il faut préférer le chiffrement asymétrique (au moins pour échanger ensuite une clé de session).'
            ],
            'Justifie ton choix en expliquant ce que le pirate pourrait intercepter dans chacun des deux cas.'
          ),
          a(
            '10',
            'HTTPS face à HTTP',
            'Après ton explication, vérification : quel protocole de sécurité HTTPS ajoute-t-il sous HTTP ? Donne son sigle.',
            'TLS',
            [
              'Compare ce qu’un observateur du réseau voit passer dans les deux cas.',
              'Pense aussi à la façon dont le client vérifie l’identité du serveur.'
            ],
            [
              'Avec HTTP, les données circulent en clair : le pirate peut les lire ou les modifier.',
              'HTTPS encapsule HTTP dans TLS : échange de clés asymétrique, puis chiffrement symétrique des données.',
              'Le certificat authentifie le serveur ; HTTPS assure donc confidentialité, intégrité et authentification grâce à TLS.'
            ],
            'Explique ce que HTTPS apporte par rapport à HTTP pour la conversation d’Alice et Bob.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Le jeu du Recto-Verso',
        context: `Plateau de 3 lignes et 3 colonnes, neuf jetons. Face Recto = noire = bit 1 ; face Verso = blanche = bit 0. Une configuration se lit ligne par ligne, de haut en bas, en liste de 9 bits, puis comme l’écriture binaire d’un entier. Exemple (figure 2) : [0,0,1,0,0,0,0,1,1] représente 67.
Figure 1 transcrite (N = noir, B = blanc), ligne par ligne : B B N / B B N / N N B.
Un coup retourne tous les jetons d’une ligne, d’une colonne ou d’une diagonale. But : tous les jetons sur Recto.
xor(b1,b2) renvoie 0 si b1 == b2, sinon 1. X ⊕ 1 retourne un jeton, X ⊕ 0 le laisse. Les coups de la configuration 67 donnent 387, 123, 68, 359, 209, 10, 338, 23, dans l’ordre du dictionnaire.
coups_possibles = {"ligne 1":[1,1,1,0,0,0,0,0,0], "ligne 2":[0,0,0,1,1,1,0,0,0], "ligne 3":[0,0,0,0,0,0,1,1,1], "colonne 1":[1,0,0,1,0,0,1,0,0], "colonne 2":[0,1,0,0,1,0,0,1,0], "colonne 3":[0,0,1,0,0,1,0,0,1], "diagonale 1":[1,0,0,0,1,0,0,0,1], "diagonale 2":[0,0,1,0,1,0,1,0,0]}
binaire(n), supposée disponible, renvoie la liste des 9 bits de n. Version utilisable :
def binaire(n):
    return [(n // 2**(8-k)) % 2 for k in range(9)]
Le graphe des configurations a une arête c1 → c2 si un coup mène de c1 à c2 ; il est stocké en dictionnaire, par exemple 67 : [387, 123, 68, 359, 209, 10, 338, 23]. Une configuration est perdante si aucune suite de coups ne mène à la victoire.
parcours_profondeur(graphe, configuration, vus) ajoute configuration à vus, puis parcourt récursivement les voisins non encore vus.`,
        questions: [
          a(
            '1',
            'Compter les configurations',
            'Après ta justification, vérification : combien de configurations différentes existe-t-il ? Donne l’entier en écriture décimale.',
            '512',
            [
              'Chaque jeton est indépendant des autres.',
              'Ne compte pas seulement les configurations de la figure.'
            ],
            [
              'Chacun des 9 jetons a deux états possibles, Recto ou Verso.',
              'Les choix se multiplient : 2 × 2 × … × 2, neuf fois.',
              'Il y a 2^9 = 512 configurations.'
            ],
            'Justifie que le nombre total de configurations est 2^9.'
          ),
          a(
            '2',
            'Tester une séquence',
            'Depuis la configuration de la figure 1, la séquence ligne 1, ligne 2, colonne 2 mène-t-elle à la victoire ? Réponds oui ou non.',
            'non',
            [
              'Écris la grille après chaque coup, en retournant exactement trois jetons.',
              'Un jeton retourné deux fois revient à son état de départ.'
            ],
            [
              'Après ligne 1 : N N B / B B N / N N B.',
              'Après ligne 2 : N N B / N N B / N N B.',
              'Après colonne 2 : N B B / N B B / N B B ; tous les jetons ne sont pas noirs, la séquence ne mène pas à la victoire.'
            ],
            'Justifie en donnant la grille obtenue après chacun des trois coups.'
          ),
          a(
            '3',
            'Encoder la figure 1',
            'Donne l’entier qui représente la configuration de la figure 1.',
            '78',
            [
              'Écris d’abord les 9 bits ligne par ligne.',
              'Le premier bit de la liste a le poids le plus fort, 2^8.'
            ],
            [
              'La configuration se lit 001 001 110, soit 001001110.',
              'Les bits à 1 ont les poids 2^6, 2^3, 2^2 et 2^1.',
              '64 + 8 + 4 + 2 = 78.'
            ],
            'Détaille le calcul : liste de bits, puis somme des puissances de 2.'
          ),
          p(
            '4',
            'Fonction representant',
            'Écris representant(bits) qui renvoie l’entier dont bits est l’écriture binaire, premier bit de poids fort.',
            'representant',
            'bits',
            `def representant(bits):
    n = 0
    for b in bits:
        n = 2 * n + b
    return n`,
            [
              [[[0, 0, 1, 0, 0, 0, 0, 1, 1]], 67],
              [[[1, 1, 1, 1, 1, 1, 1, 1, 1]], 511],
              [[[0, 0, 0, 0, 0, 0, 0, 0, 0]], 0],
              [[[1, 0, 1]], 5]
            ],
            [
              'Chaque nouveau bit décale les précédents d’un rang vers la gauche.',
              'Le poids d’un bit dépend de sa position par rapport à la fin de la liste.'
            ],
            [
              'On peut sommer bits[i] × 2^(len(bits)−1−i).',
              'Plus simplement, on parcourt les bits en multipliant l’accumulateur par 2 avant d’ajouter le bit.',
              'n = 0 ; pour chaque b : n = 2*n + b ; on renvoie n.'
            ]
          ),
          p(
            '5',
            'Fonction xor_etendu',
            'Écris xor_etendu(l_x, l_y) qui renvoie la liste des ou exclusifs bit à bit de deux listes de même longueur. Tu peux définir xor comme dans le contexte.',
            'xor_etendu',
            'l_x, l_y',
            `def xor(b1, b2):
    if b1 == b2:
        return 0
    return 1

def xor_etendu(l_x, l_y):
    resultat = []
    for i in range(len(l_x)):
        resultat.append(xor(l_x[i], l_y[i]))
    return resultat`,
            [
              [
                [
                  [1, 1],
                  [0, 1]
                ],
                [1, 0]
              ],
              [
                [
                  [0, 0, 1, 1],
                  [0, 1, 0, 1]
                ],
                [0, 1, 1, 0]
              ],
              [[[], []], []]
            ],
            [
              'Parcours les indices communs des deux listes.',
              'La fonction renvoie une nouvelle liste sans modifier l_x ni l_y.'
            ],
            [
              'On crée une liste résultat vide.',
              'Pour chaque indice i, on ajoute xor(l_x[i], l_y[i]).',
              'On renvoie la liste obtenue, de même longueur que les entrées.'
            ]
          ),
          p(
            '6',
            'Configurations suivantes',
            'Écris configurations_suivantes(config) qui renvoie la liste des entiers accessibles en un coup, dans l’ordre du dictionnaire coups_possibles. Adaptation : la fonction doit être autonome ; recopie binaire et coups_possibles du contexte et tes propres fonctions representant et xor_etendu.',
            'configurations_suivantes',
            'config',
            `coups_possibles = {
    "ligne 1": [1, 1, 1, 0, 0, 0, 0, 0, 0],
    "ligne 2": [0, 0, 0, 1, 1, 1, 0, 0, 0],
    "ligne 3": [0, 0, 0, 0, 0, 0, 1, 1, 1],
    "colonne 1": [1, 0, 0, 1, 0, 0, 1, 0, 0],
    "colonne 2": [0, 1, 0, 0, 1, 0, 0, 1, 0],
    "colonne 3": [0, 0, 1, 0, 0, 1, 0, 0, 1],
    "diagonale 1": [1, 0, 0, 0, 1, 0, 0, 0, 1],
    "diagonale 2": [0, 0, 1, 0, 1, 0, 1, 0, 0]
}

def binaire(n):
    return [(n // 2**(8-k)) % 2 for k in range(9)]

def representant(bits):
    n = 0
    for b in bits:
        n = 2 * n + b
    return n

def xor_etendu(l_x, l_y):
    return [0 if l_x[i] == l_y[i] else 1 for i in range(len(l_x))]

def configurations_suivantes(config):
    config_bin = binaire(config)
    voisins = []
    for nom in coups_possibles:
        coup = coups_possibles[nom]
        suivante = xor_etendu(config_bin, coup)
        voisins.append(representant(suivante))
    return voisins`,
            [
              [[67], [387, 123, 68, 359, 209, 10, 338, 23]],
              [[0], [448, 56, 7, 292, 146, 73, 273, 84]],
              [[511], [63, 455, 504, 219, 365, 438, 238, 427]]
            ],
            [
              'Convertis d’abord l’entier en liste de bits pour pouvoir appliquer un coup.',
              'Parcourir un dictionnaire donne ses clés : il faut encore lire la liste associée.'
            ],
            [
              'Ligne 2 : config_bin = binaire(config).',
              'Ligne 4 : for nom in coups_possibles: ; ligne 5 : coup = coups_possibles[nom].',
              'Ligne 6 : suivante = xor_etendu(config_bin, coup) ; ligne 7 : voisins.append(representant(suivante)).'
            ]
          ),
          a(
            '7',
            'Un graphe symétrique',
            'Après ta démonstration, vérification : si c2 est obtenue depuis c1 par le coup « colonne 3 », quel coup ramène de c2 à c1 ? Réponds avec le nom du coup.',
            'colonne 3',
            [
              'Un coup s’écrit c ⊕ m, où m est la liste du coup.',
              'Observe ce que vaut un bit combiné deux fois avec le même bit.'
            ],
            [
              'Si c1 → c2, il existe un coup m tel que c2 = c1 ⊕ m.',
              'Alors c2 ⊕ m = c1 ⊕ m ⊕ m = c1 ⊕ 0 = c1, car m ⊕ m = 0 bit à bit.',
              'Rejouer le même coup ramène à c1 : l’arête c2 → c1 existe ; ici c’est encore colonne 3.'
            ],
            'Montre que si l’arête c1 → c2 existe, l’arête c2 → c1 existe aussi.'
          ),
          a(
            '8',
            'Dictionnaire ou matrice',
            'Après ta comparaison, vérification : combien d’entiers contient la matrice d’adjacence du graphe des configurations ? Réponds sous la forme 2^k.',
            '2^18',
            [
              'Une matrice d’adjacence a une ligne et une colonne par sommet.',
              'Pour le dictionnaire, compte les clés et les voisins de chacune.'
            ],
            [
              'Le graphe a 2^9 sommets : la matrice contient 2^9 × 2^9 = 2^18 entiers.',
              'Le dictionnaire contient 2^9 clés, chacune associée à 8 voisins : 2^9 × 9 = 4608 entiers.',
              'Le dictionnaire stocke environ 57 fois moins d’entiers ; la matrice serait presque vide.'
            ],
            'Compare le nombre d’entiers stockés par chacune des deux représentations et conclus.'
          ),
          p(
            '9',
            'Parcours en profondeur',
            'Complète parcours_profondeur(graphe, configuration, vus). Adaptation : ajoute return vus à la fin pour que les tests lisent la liste ; les sommets des tests sont des chaînes.',
            'parcours_profondeur',
            'graphe, configuration, vus',
            `def parcours_profondeur(graphe, configuration, vus):
    vus.append(configuration)
    for s in graphe[configuration]:
        if s not in vus:
            parcours_profondeur(graphe, s, vus)
    return vus`,
            [
              [
                [{ a: ['b'], b: ['a', 'c'], c: ['b'] }, 'a', []],
                ['a', 'b', 'c']
              ],
              [
                [{ a: ['b', 'c'], b: ['a'], c: ['a'], d: [] }, 'a', []],
                ['a', 'b', 'c']
              ],
              [[{ a: ['b', 'c'], b: ['a'], c: ['a'], d: [] }, 'd', []], ['d']],
              [
                [{ a: ['b', 'c'], b: ['d'], c: [], d: [] }, 'a', []],
                ['a', 'b', 'd', 'c']
              ]
            ],
            [
              'Le sommet courant est marqué avant d’explorer ses voisins.',
              'L’appel récursif doit transmettre la même liste vus.'
            ],
            [
              'Ligne 2 : vus.append(configuration).',
              'Ligne 3 : for s in graphe[configuration]:.',
              'Ligne 5 : parcours_profondeur(graphe, s, vus) ; la liste partagée accumule tous les sommets atteints.'
            ]
          ),
          p(
            '10',
            'Prouver qu’une configuration est perdante',
            'Adaptation : graphe est une liste d’adjacence indexée par les configurations et la configuration de victoire est la dernière, d’indice len(graphe) − 1. Écris est_perdante(graphe, config) qui utilise ton parcours en profondeur (à recopier) et renvoie un booléen.',
            'est_perdante',
            'graphe, config',
            `def parcours_profondeur(graphe, configuration, vus):
    vus.append(configuration)
    for s in graphe[configuration]:
        if s not in vus:
            parcours_profondeur(graphe, s, vus)

def est_perdante(graphe, config):
    vus = []
    parcours_profondeur(graphe, config, vus)
    return (len(graphe) - 1) not in vus`,
            [
              [[[[1], [0], [3], [2]], 0], true],
              [[[[1], [0], [3], [2]], 2], false],
              [[[[1], [0, 3], [3], [1, 2]], 0], false],
              [[[[], [2], [1], []], 1], true]
            ],
            [
              'Le parcours depuis config liste toutes les configurations atteignables.',
              'Être perdante, c’est ne jamais atteindre la victoire, pas seulement ne pas l’atteindre en un coup.'
            ],
            [
              'On initialise vus = [] puis on appelle parcours_profondeur(graphe, config, vus).',
              'La victoire est la configuration 511 (tous les bits à 1), dernière du graphe.',
              'Dans le jeu : vus = [] ; parcours_profondeur(graphe, 4, vus) ; assert 511 not in vus.'
            ]
          ),
          a(
            '11',
            'Chemin le plus court',
            'Après ta justification, vérification : quel parcours trouve une victoire en un minimum de coups ? Réponds largeur ou profondeur.',
            'largeur',
            [
              'Demande-toi dans quel ordre chaque parcours découvre les sommets.',
              'Un parcours peut atteindre la victoire par un très long détour.'
            ],
            [
              'Le parcours en profondeur suit un chemin jusqu’au bout avant de revenir : le premier chemin trouvé peut être long.',
              'Le parcours en largeur visite les sommets par distance croissante au départ.',
              'Le parcours en largeur trouve donc la victoire avec un nombre minimal de coups.'
            ],
            'Indique le parcours le plus approprié et justifie en décrivant l’ordre de visite des sommets.'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Plateforme de débat',
        context: `Arbre de débat (figure 1 transcrite) ; S = sujet, P = pour, C = contre, l’indentation donne les fils :
S « La Science est une activité humaine objective. »
  P « La Science se base sur les faits, qui sont objectifs par définition. »
    C « Les faits observés restent interprétés par des scientifiques. »
      P « Les théories scientifiques constituent une généralisation des faits. »
  P « La Science promeut l’objectivité dans sa méthode. »
    P « La méthode scientifique s’efforce de corriger les biais existants. »
  C « La Science est faite par des humains, qui ont leur propre subjectivité. »
    C « Les théories scientifiques établies se vérifient quelles que soient les personnes. »
  C « La Science subit des pressions sociales et institutionnelles. »
    P « La recherche financée par des organismes commerciaux peut tordre les faits. »
      P « Les géants pétroliers ont minimisé l’impact de l’effet de serre. »
      P « Les méfaits du tabagisme ont longtemps été sous-estimés. »
      C « La recherche dispose de financements publics. »
    C « La communauté scientifique est une institution qui fait valoir l’objectivité. »
Classe Affirmation : __init__(self, phrase) pose self.contenu = phrase, self.sorte = "" (puis "sujet", "pour" ou "contre"), self.arguments = [], self.nb_likes = 0, self.nb_dislikes = 0. soutenir(self, argument) ajoute un argument pour ; sa précondition : argument n’a encore aucune sorte. contrer est similaire.
mystere(self) : m = self.nb_contre() ; pour chaque arg de self.arguments, candidat = arg.mystere() et m prend candidat s’il est plus grand ; renvoie m.
Évaluation : likes de l’affirmation + évaluations de ses arguments pour − dislikes − évaluations de ses arguments contre.
Adaptation Python : une affirmation est un dictionnaire {"contenu", "sorte", "arguments", "nb_likes", "nb_dislikes"}, self.x devient affirmation["x"].
Schéma : utilisateur(pseudo, email, nom, prenom) ; affirmation(id_aff, contenu, #auteur, sorte, #aff_repondue, nb_likes, nb_dislikes) ; reaction(#aff_reagie, #utilisateur, sorte). Clés primaires : pseudo, id_aff, (aff_reagie, utilisateur). auteur et utilisateur référencent pseudo ; aff_repondue et aff_reagie référencent id_aff. reaction.sorte vaut 'like' ou 'dislike'.
Extraits : affirmation (id_aff, sorte, aff_repondue, nb_likes, nb_dislikes) = (0,'sujet',NULL,42,17), (1,'pour',0,20,20), (2,'pour',0,40,10), (3,'contre',0,13,12), (4,'contre',0,18,6), (7,'contre',1,15,16). reaction = (0,'alice','like'), (1,'alice','dislike'), (0,'bob','dislike'), (1,'bob','dislike').
Requête étudiée : SELECT aff.contenu, rep.contenu FROM affirmation AS aff JOIN affirmation AS rep ON rep.aff_repondue = aff.id_aff WHERE rep.nb_likes >= 2 * aff.nb_likes AND rep.sorte = 'contre'.
Les exercices SQL utilisent une base pédagogique qui complète ces extraits (plusieurs utilisateurs Durand, d’autres sujets, l’affirmation 108 « Cogito ergo sum »).`,
        questions: [
          a(
            '1',
            'Nommer le point de départ',
            'Quel nom porte, dans le vocabulaire des arbres, le nœud « point de départ du débat » ?',
            'racine',
            ['Ce nœud n’a pas de parent.', 'Une feuille est au contraire un nœud sans enfant.'],
            [
              'Le sujet est le seul nœud qui ne répond à aucune affirmation.',
              'Tous les autres nœuds descendent de lui.',
              'C’est la racine de l’arbre.'
            ]
          ),
          a(
            '2',
            'Arbre binaire ?',
            'Après ta justification, vérification : un arbre de débat est-il nécessairement binaire ? Réponds oui ou non.',
            'non',
            [
              'Rappelle le nombre maximal d’enfants d’un nœud dans un arbre binaire.',
              'Compte les enfants de chaque nœud de la figure.'
            ],
            [
              'Dans un arbre binaire, chaque nœud a au plus deux enfants.',
              'Dans la figure, le sujet a quatre arguments et une autre affirmation en a trois.',
              'Un arbre de débat n’est donc pas binaire : le nombre d’arguments n’est pas limité.'
            ],
            'Justifie à l’aide d’un nœud de la figure 1.'
          ),
          a(
            '3',
            'Attributs et types',
            'Donne le type Python de chaque attribut de Affirmation, en JSON : {"contenu":"…","sorte":"…","arguments":"…","nb_likes":"…","nb_dislikes":"…"} avec str, int ou list.',
            '{"contenu":"str","sorte":"str","arguments":"list","nb_likes":"int","nb_dislikes":"int"}',
            [
              'Regarde la valeur affectée à chaque attribut dans le constructeur.',
              'Une valeur initiale vide garde le type de la structure.'
            ],
            [
              'contenu reçoit la phrase et sorte une chaîne, vide au départ : ce sont des str.',
              'arguments est initialisé à [] : c’est une list (d’Affirmation).',
              'nb_likes et nb_dislikes valent 0 : ce sont des int.'
            ]
          ),
          (() => {
            const question = p(
              '4',
              'Méthode soutenir',
              'Adaptation : écris soutenir(affirmation, argument) qui vérifie la précondition par assert, ajoute argument aux arguments de affirmation, lui donne sa sorte, puis renvoie affirmation pour les tests.',
              'soutenir',
              'affirmation, argument',
              `def soutenir(affirmation, argument):
    assert argument["sorte"] == ""
    affirmation["arguments"].append(argument)
    argument["sorte"] = "pour"
    return affirmation`,
              [
                [[aff('S', 'sujet'), aff('a', '')], aff('S', 'sujet', 0, 0, [aff('a', 'pour')])],
                [
                  [aff('S', 'sujet', 3, 1, [aff('x', 'contre')]), aff('b', '', 2, 0)],
                  aff('S', 'sujet', 3, 1, [aff('x', 'contre'), aff('b', 'pour', 2, 0)])
                ],
                [[aff('x', 'contre'), aff('c', '')], aff('x', 'contre', 0, 0, [aff('c', 'pour')])]
              ],
              [
                'Relis la documentation : quelle valeur de sorte prouve qu’une affirmation n’a jamais servi ?',
                'L’argument s’ajoute à la liste de self, pas à celle de l’argument.'
              ],
              [
                'Ligne 10 : assert argument.sorte == "".',
                'Ligne 11 : self.arguments.append(argument).',
                'Ligne 12 : argument.sorte = "pour".'
              ]
            );
            question.tests.push({
              args: [aff('S', 'sujet'), aff('d', 'contre')],
              expectedError: 'AssertionError'
            });
            return question;
          })(),
          p(
            '5',
            'Méthode nb_contre',
            'Adaptation : écris nb_contre(affirmation) qui renvoie le nombre d’arguments contre directement rattachés à affirmation.',
            'nb_contre',
            'affirmation',
            `def nb_contre(affirmation):
    n = 0
    for arg in affirmation["arguments"]:
        if arg["sorte"] == "contre":
            n = n + 1
    return n`,
            [
              [[aff('S', 'sujet')], 0],
              [
                [
                  aff('S', 'sujet', 0, 0, [
                    aff('a', 'pour'),
                    aff('b', 'contre'),
                    aff('c', 'contre')
                  ])
                ],
                2
              ],
              [[aff('S', 'sujet', 0, 0, [aff('a', 'pour', 0, 0, [aff('b', 'contre')])])], 0]
            ],
            [
              'Seuls les enfants directs sont concernés.',
              'La sorte de chaque argument dit s’il est pour ou contre.'
            ],
            [
              'On initialise un compteur à 0.',
              'Pour chaque arg de self.arguments, on ajoute 1 si arg.sorte == "contre".',
              'def nb_contre(self): n = 0 ; for arg in self.arguments: if arg.sorte == "contre": n = n + 1 ; return n.'
            ]
          ),
          a(
            '6',
            'Comprendre mystere',
            'Après ta phrase d’explication, vérification : que renvoie mystere appelée sur le sujet de la figure 1 ?',
            '2',
            [
              'La méthode compare la valeur du nœud courant aux valeurs renvoyées par ses sous-arbres.',
              'nb_contre ne compte que les arguments contre directement rattachés.'
            ],
            [
              'mystere renvoie le maximum de nb_contre sur tous les nœuds du sous-arbre.',
              'Dans la figure, le sujet a 2 arguments contre directs ; aucun autre nœud n’en a plus d’un.',
              'mystere renvoie le plus grand nombre d’arguments contre rattachés directement à une même affirmation du débat : ici 2.'
            ],
            'Explique en une phrase ce que renvoie la méthode mystere.'
          ),
          p(
            '7',
            'Évaluer une affirmation',
            'Adaptation : écris evaluation(affirmation), version fonction de la méthode à assembler avec les lignes proposées, qui renvoie le résultat de la formule du contexte.',
            'evaluation',
            'affirmation',
            `def evaluation(affirmation):
    total = affirmation["nb_likes"] - affirmation["nb_dislikes"]
    for arg in affirmation["arguments"]:
        if arg["sorte"] == "pour":
            total = total + evaluation(arg)
        else:
            total = total - evaluation(arg)
    return total`,
            [
              [[aff('S', 'sujet', 5, 2)], 3],
              [[aff('S', 'sujet', 10, 1, [aff('a', 'pour', 4, 1), aff('b', 'contre', 6, 0)])], 6],
              [
                [
                  aff('S', 'sujet', 0, 0, [
                    aff('a', 'contre', 1, 0, [aff('b', 'contre', 5, 0), aff('c', 'pour', 2, 0)])
                  ])
                ],
                2
              ]
            ],
            [
              'Initialise le total avec les réactions de l’affirmation elle-même.',
              'L’évaluation d’un argument tient compte de tout son sous-arbre : c’est un appel récursif.'
            ],
            [
              'def evaluation(self): puis total = self.nb_likes - self.nb_dislikes.',
              'for arg in self.arguments: ; if arg.sorte == "pour": total = total + arg.evaluation() ; else: total = total - arg.evaluation().',
              'return total, après la boucle.'
            ],
            {
              writingPrompt:
                'Écris la méthode evaluation de la classe Affirmation en n’utilisant que des lignes de la liste proposée par le sujet.'
            }
          ),
          a(
            '8',
            'Rôles d’un SGBD',
            'Parmi a) sécuriser les accès, b) alimenter les serveurs en électricité, c) assurer la persistance des données malgré une panne, d) gérer les accès simultanés, e) assurer les connexions HTTPS, lesquelles sont des rôles d’un SGBD ? Réponse JSON des lettres en ordre alphabétique.',
            '["a","c","d"]',
            [
              'Un SGBD est un logiciel qui gère des données.',
              'Le matériel et la couche réseau ne relèvent pas de ce logiciel.'
            ],
            [
              'Le SGBD gère les droits d’accès aux données (a).',
              'Il garantit la persistance des données validées (c) et la cohérence des accès concurrents (d).',
              'L’alimentation (b) et HTTPS (e) relèvent du matériel et du serveur web : la réponse est a, c, d.'
            ]
          ),
          a(
            '9',
            'Une autre clé possible',
            'Quel autre attribut de utilisateur aurait pu servir de clé primaire ?',
            'email',
            [
              'Une clé primaire identifie chaque ligne de façon unique.',
              'Deux personnes peuvent porter le même nom.'
            ],
            [
              'nom et prenom ne sont pas uniques : des homonymes existent.',
              'Une adresse électronique appartient à un seul compte.',
              'email aurait pu être la clé primaire.'
            ],
            'Justifie pourquoi cet attribut peut identifier un utilisateur.'
          ),
          s(
            '10',
            'Compter les affirmations populaires',
            'Écris la requête donnant le nombre d’affirmations ayant 50 likes ou plus.',
            debatDb,
            'SELECT COUNT(*) FROM affirmation WHERE nb_likes >= 50;',
            [[3]],
            ['Filtre les lignes avant de les compter.', '« 50 ou plus » inclut la valeur 50.'],
            [
              'La table concernée est affirmation.',
              'La condition est nb_likes >= 50.',
              'SELECT COUNT(*) FROM affirmation WHERE nb_likes >= 50;'
            ]
          ),
          s(
            '11',
            'Sujets de Pierre Durand',
            'Écris la requête donnant le contenu et le nombre de likes des sujets créés par les utilisateurs de prénom Pierre et de nom Durand.',
            debatDb,
            "SELECT affirmation.contenu, affirmation.nb_likes FROM affirmation JOIN utilisateur ON affirmation.auteur = utilisateur.pseudo WHERE utilisateur.prenom = 'Pierre' AND utilisateur.nom = 'Durand' AND affirmation.sorte = 'sujet';",
            [
              ['La Science est une activité humaine objective.', 42],
              ['Les réseaux sociaux nuisent au débat.', 75]
            ],
            [
              'Le nom de l’auteur est dans une autre table que ses affirmations.',
              'Seules les affirmations initiales d’un débat sont demandées.'
            ],
            [
              'On joint affirmation et utilisateur sur auteur = pseudo.',
              "On filtre prénom, nom et sorte = 'sujet'.",
              "SELECT affirmation.contenu, affirmation.nb_likes FROM affirmation JOIN utilisateur ON affirmation.auteur = utilisateur.pseudo WHERE utilisateur.prenom = 'Pierre' AND utilisateur.nom = 'Durand' AND affirmation.sorte = 'sujet';"
            ]
          ),
          a(
            '12',
            'Interpréter une auto-jointure',
            'Après ton interprétation, vérification : combien de lignes la requête étudiée renvoie-t-elle sur les seuls extraits de la table affirmation donnés dans le contexte ?',
            '0',
            [
              'Identifie le rôle des deux alias aff et rep à partir de la condition de jointure.',
              'Applique la condition sur les likes à chaque argument contre de l’extrait.'
            ],
            [
              'La requête associe chaque affirmation à ses arguments contre ayant au moins deux fois plus de likes qu’elle.',
              'Dans l’extrait : 3 (13 likes) et 4 (18) répondent à 0 (42) ; 7 (15) répond à 1 (20). Aucun n’atteint le double.',
              'Elle donne les contenus des affirmations et de leurs arguments contre au moins deux fois plus likés ; ici 0 ligne.'
            ],
            'Donne en français l’interprétation de la requête étudiée.'
          ),
          s(
            '13',
            'Enregistrer un like',
            'i<3descartes like l’affirmation 108. Écris la mise à jour de nb_likes (seule requête vérifiée ici ; l’insertion dans reaction va dans le brouillon).',
            debatDb,
            'UPDATE affirmation SET nb_likes = nb_likes + 1 WHERE id_aff = 108;',
            [[108, 9]],
            [
              'Le nouveau nombre dépend de l’ancien.',
              'Sans condition, toutes les affirmations seraient modifiées.'
            ],
            [
              "La réaction s’enregistre avec INSERT INTO reaction VALUES (108, 'i<3descartes', 'like');",
              'Le compteur s’incrémente avec SET nb_likes = nb_likes + 1.',
              'UPDATE affirmation SET nb_likes = nb_likes + 1 WHERE id_aff = 108;'
            ],
            {
              verifyQuery: 'SELECT id_aff, nb_likes FROM affirmation WHERE id_aff = 108;',
              writingPrompt:
                'Recopie et complète les deux requêtes : l’insertion dans reaction et la mise à jour de affirmation.'
            }
          ),
          a(
            '14',
            'Ordre des suppressions',
            'Après ton explication, vérification : quelle contrainte serait violée si l’on supprimait d’abord l’utilisateur ? Réponds clé primaire, clé étrangère ou domaine.',
            'clé étrangère',
            [
              'Regarde quelles tables mentionnent un pseudo.',
              'Une ligne ne doit jamais référencer une ligne absente.'
            ],
            [
              'reaction.utilisateur référence utilisateur.pseudo.',
              'Supprimer l’utilisateur en premier laisserait des réactions pointant vers un pseudo inexistant.',
              'La contrainte de clé étrangère (intégrité référentielle) l’interdit : on supprime d’abord les réactions.'
            ],
            'Explique pourquoi les réactions doivent être supprimées avant l’utilisateur.'
          ),
          s(
            '15',
            'Droit à l’effacement',
            'Écris la première requête de la procédure : anonymiser toutes les affirmations de i<3rgpd (seule requête vérifiée ici ; les deux suppressions vont dans le brouillon).',
            debatDb,
            "UPDATE affirmation SET auteur = NULL WHERE auteur = 'i<3rgpd';",
            [
              [3, null],
              [7, null]
            ],
            [
              'Anonymiser, c’est modifier une colonne, pas supprimer la ligne.',
              'Seules les affirmations de cet utilisateur doivent changer.'
            ],
            [
              "UPDATE affirmation SET auteur = NULL WHERE auteur = 'i<3rgpd';",
              "DELETE FROM reaction WHERE utilisateur = 'i<3rgpd';",
              "DELETE FROM utilisateur WHERE pseudo = 'i<3rgpd'; : l’ordre respecte les clés étrangères."
            ],
            {
              verifyQuery:
                "SELECT id_aff, auteur FROM affirmation WHERE auteur IS NULL OR auteur = 'i<3rgpd' ORDER BY id_aff;",
              ordered: true,
              writingPrompt: 'Écris les trois requêtes de la procédure, dans l’ordre.'
            }
          )
        ]
      }
    ]
  },
  'annale-2026-metropole-j2': {
    title: 'Métropole 2026 jour 2 — les trois exercices',
    introduction:
      'Sujet intégral 26-NSIJ2ME1 : routage d’une entreprise et classe Routage, mise au point d’un taquin, puis covoiturage en SQL et choix d’un point de rendez-vous par parcours de graphe.',
    prerequisites: [
      'Adresses IPv4, RIP et OSPF, classes Python.',
      'Listes de listes, assertions, tests et listes d’adjacence.',
      'Requêtes SQL avec jointures, files et parcours en largeur.'
    ],
    adaptation:
      'Référence : sujet officiel 26-NSIJ2ME1 de 16 pages (Métropole, Réunion, Mayotte, 17 juin 2026). Le schéma du réseau, les grilles de taquin et les graphes sont transcrits en texte. La classe Routage est testée par une fonction d’essai ; l’affichage est rendu sous forme de liste de lignes. melange_graphe remplace le tirage aléatoire par une liste d’indices imposés et part de la liste aplatie 1..n² (16 = tuile vide). excentricite reçoit le dictionnaire des distances. Les tables SQL complètent les extraits du sujet par quelques trajets pédagogiques. Les justifications et propositions de test comportent un brouillon sauvegardé avec une vérification courte ciblée.',
    inventory: [...refs('e1', 11), ...refs('e2', 12), ...refs('e3', 14)],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Routage et classe Routage',
        context: `Réseau (figure transcrite) : liaisons entre routeurs R1-R3, R1-R4, R2-R3, R3-R4, R2-R5 et R4-R5. Le site A (PC A01, PC A02) est relié à R1 par le switch A ; le site B (PC B01 à B03) à R2 par le switch B ; le site C (PC C01, PC C02) à R4 par le switch C.
RIP minimise le nombre de sauts (un saut = passage d’un routeur à un routeur voisin). OSPF minimise la somme des coûts, coût = 10^8 / débit, débit en bit/s.
Adresse IP/S : les S premiers bits forment la partie fixe. Adresse réseau : partie fixe suivie de bits à 0 ; adresse de diffusion : partie fixe suivie de bits à 1. PC C01 : 172.16.2.1/16.
Débits : Ethernet 10^7 bit/s, Fast Ethernet 10^8 bit/s, fibre 10^9 bit/s. Liaisons : R1-R3 fibre ; R1-R4 Ethernet ; R2-R3 Ethernet ; R5-R4 Fast Ethernet ; R3-R4 Fast Ethernet ; R5-R2 Fast Ethernet.
Code initial : liste_routes = [] ; MAX_ROUTES = 5 ; def ajouter_route(route): liste_routes.append(route).
Classe à compléter :
class Routage:
    def __init__(self, capacite = 5):
        self.capacite = ...
        self.routes = []
    def ajouter(self, route):
        if ...
            ...
        else:
            ...
ajouter n’ajoute la route que si la capacité maximale n’est pas atteinte, sinon affiche un message d’erreur. afficher affiche chaque routeur de chaque route sur une ligne, puis --- après chaque route.`,
        questions: [
          a(
            '1',
            'Adresse du réseau du site C',
            'Donne l’adresse IP du réseau local du site C.',
            '172.16.0.0',
            [
              'Le suffixe /16 indique combien de bits forment la partie fixe.',
              'Seuls les bits de la partie machine sont remplacés.'
            ],
            [
              '/16 : les deux premiers octets, 172.16, sont fixes.',
              'Les deux derniers octets forment la partie machine, mise à 0.',
              'L’adresse du réseau est 172.16.0.0.'
            ]
          ),
          a(
            '2',
            'Adresse de diffusion',
            'Donne l’adresse de diffusion du réseau local du site C.',
            '172.16.255.255',
            [
              'Garde la même partie fixe que pour l’adresse du réseau.',
              'Un octet dont les huit bits valent 1 s’écrit 255.'
            ],
            [
              'La partie fixe reste 172.16.',
              'Les 16 bits de la partie machine passent à 1.',
              'L’adresse de diffusion est 172.16.255.255.'
            ]
          ),
          a(
            '3',
            'Nombre de machines',
            'Donne le nombre maximal de machines connectables sur le réseau du site C.',
            '65534',
            ['Compte les bits de la partie machine.', 'Deux adresses du réseau sont réservées.'],
            [
              'Il reste 32 − 16 = 16 bits pour la partie machine.',
              'Cela fait 2^16 = 65536 adresses.',
              'En retirant l’adresse du réseau et celle de diffusion : 65534 machines.'
            ]
          ),
          a(
            '4',
            'Table de routage RIP de R1',
            'Complète la table RIP de R1. Réponse JSON {"R2":["passe par",sauts],"R3":[…],"R4":[…],"R5":[…]} ; pour un voisin direct, « passe par » est ce voisin.',
            '{"R2":["R3",2],"R3":["R3",1],"R4":["R4",1],"R5":["R4",2]}',
            [
              'Liste d’abord les voisins directs de R1.',
              'Pour une destination lointaine, « passe par » désigne le premier routeur du chemin, pas la destination.'
            ],
            [
              'R1 est relié directement à R3 et R4 : 1 saut chacun.',
              'R2 s’atteint via R3 (R1-R3-R2, 2 sauts) ; R5 via R4 (R1-R4-R5, 2 sauts).',
              'Table : R2 par R3, 2 ; R3 par R3, 1 ; R4 par R4, 1 ; R5 par R4, 2.'
            ]
          ),
          a(
            '5',
            'Chemin de A01 vers B01',
            'Avec RIP, donne la suite des routeurs traversés par un paquet de PC A01 vers PC B01. Réponse JSON : ["R1",…].',
            '["R1","R3","R2"]',
            [
              'Le site A est relié à R1, le site B à R2.',
              'RIP ne regarde pas le type des liaisons.'
            ],
            [
              'Il faut aller de R1 à R2.',
              'R1-R3-R2 compte 2 sauts, R1-R4-R5-R2 en compte 3.',
              'Le paquet suit PC A01 → switch A → R1 → R3 → R2 → switch B → PC B01.'
            ]
          ),
          a(
            '6',
            'Panne de R3',
            'Si R3 tombe en panne, quelle route RIP relie R1 à R2 ? Réponse JSON : ["R1",…,"R2"].',
            '["R1","R4","R5","R2"]',
            [
              'Retire du réseau R3 et toutes ses liaisons.',
              'Cherche ensuite le chemin restant au plus petit nombre de sauts.'
            ],
            [
              'Sans R3, R1 n’a plus que R4 comme voisin.',
              'R4 atteint R2 seulement par R5.',
              'La nouvelle route est R1 → R4 → R5 → R2.'
            ]
          ),
          a(
            '7',
            'Coûts OSPF',
            'Donne les coûts OSPF d’une liaison Ethernet, Fast Ethernet puis fibre. Réponse JSON : [coût, coût, coût], en écriture décimale.',
            '[10,1,0.1]',
            [
              'Applique la formule à chaque débit.',
              'Diviser deux puissances de 10 revient à soustraire les exposants.'
            ],
            [
              'Ethernet : 10^8 / 10^7 = 10.',
              'Fast Ethernet : 10^8 / 10^8 = 1.',
              'Fibre : 10^8 / 10^9 = 0,1.'
            ]
          ),
          a(
            '8',
            'Chemin OSPF de R1 à R4',
            'Donne le chemin choisi par OSPF entre R1 et R4 et son coût. Réponse JSON : [["R1",…,"R4"],coût], coût en écriture décimale.',
            '[["R1","R3","R4"],1.1]',
            [
              'Énumère les chemins possibles entre R1 et R4 avant de choisir.',
              'Additionne les coûts de toutes les liaisons d’un chemin.'
            ],
            [
              'La liaison directe R1-R4 est en Ethernet : coût 10.',
              'R1-R3 (fibre, 0,1) puis R3-R4 (Fast Ethernet, 1) coûtent 1,1 ; R1-R3-R2-R5-R4 coûte 12,1.',
              'OSPF choisit R1 → R3 → R4, de coût 1,1.'
            ],
            'Justifie en comparant les coûts des chemins possibles.'
          ),
          a(
            '9',
            'Contrainte non vérifiée',
            'Après ta justification, vérification : combien de routes contient liste_routes après 6 appels à ajouter_route ?',
            '6',
            [
              'Relis ce que fait ajouter_route avant d’appeler append.',
              'Une constante définie mais jamais lue ne contraint rien.'
            ],
            [
              'ajouter_route appelle append sans condition.',
              'MAX_ROUTES n’est jamais comparé à len(liste_routes).',
              'Après 6 appels la liste contient 6 routes : la contrainte n’est pas respectée.'
            ],
            'Justifie que ce code ne garantit pas le nombre maximal de routes.'
          ),
          p(
            '10',
            'Compléter Routage',
            'Écris la classe Routage complète, puis la fonction d’essai essai(capacite, routes) : elle crée Routage() si capacite vaut None, Routage(capacite) sinon, appelle ajouter pour chaque route et renvoie [objet.capacite, objet.routes].',
            'essai',
            'capacite, routes',
            `class Routage:
    def __init__(self, capacite = 5):
        self.capacite = capacite
        self.routes = []

    def ajouter(self, route):
        if len(self.routes) < self.capacite:
            self.routes.append(route)
        else:
            print("Erreur : capacité maximale atteinte")

def essai(capacite, routes):
    if capacite is None:
        objet = Routage()
    else:
        objet = Routage(capacite)
    for route in routes:
        objet.ajouter(route)
    return [objet.capacite, objet.routes]`,
            [
              [
                [
                  2,
                  [
                    ['R1', 'R3'],
                    ['R1', 'R4'],
                    ['R2', 'R5']
                  ]
                ],
                [
                  2,
                  [
                    ['R1', 'R3'],
                    ['R1', 'R4']
                  ]
                ]
              ],
              [
                [null, [['R1'], ['R2'], ['R3'], ['R4'], ['R5'], ['R6']]],
                [5, [['R1'], ['R2'], ['R3'], ['R4'], ['R5']]]
              ],
              [
                [3, []],
                [3, []]
              ]
            ],
            [
              'Le paramètre du constructeur doit être conservé dans un attribut.',
              'Compare le nombre de routes déjà stockées à la capacité avant d’ajouter.'
            ],
            [
              'Ligne 3 : self.capacite = capacite.',
              'Ligne 7 : if len(self.routes) < self.capacite: ; ligne 8 : self.routes.append(route).',
              'Ligne 10 : print("Erreur : capacité maximale atteinte").'
            ]
          ),
          p(
            '11',
            'Méthode afficher',
            'Adaptation : écris lignes_affichage(routes) qui renvoie la liste des lignes que la méthode afficher imprimerait, dans l’ordre.',
            'lignes_affichage',
            'routes',
            `def lignes_affichage(routes):
    lignes = []
    for route in routes:
        for routeur in route:
            lignes.append(routeur)
        lignes.append("---")
    return lignes`,
            [
              [
                [
                  [
                    ['R1', 'R3', 'R2'],
                    ['R1', 'R4', 'R5', 'R2']
                  ]
                ],
                ['R1', 'R3', 'R2', '---', 'R1', 'R4', 'R5', 'R2', '---']
              ],
              [[[]], []],
              [[[['R5']]], ['R5', '---']]
            ],
            [
              'Il faut deux boucles : sur les routes, puis sur les routeurs d’une route.',
              'Le séparateur suit chaque route, pas chaque routeur.'
            ],
            [
              'On parcourt self.routes.',
              'Pour chaque routeur de la route, on l’affiche sur sa ligne.',
              'def afficher(self): for route in self.routes: for routeur in route: print(routeur) ; puis print("---") après la boucle intérieure.'
            ],
            {
              writingPrompt:
                'Écris la méthode afficher de la classe Routage avec des appels à print.'
            }
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Mise au point d’un taquin',
        context: `Grille rangée : rangee = [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]] ; 16 représente la tuile vide.
Grille mélangée de la figure 1, ligne par ligne : 14, vide, 15, 12 / 5, 3, 7, 1 / 2, 10, 9, 4 / 13, 11, 6, 8 (la tuile vide vaut 16).
Démarche : créer la liste aplatie valeurs des entiers de 1 à 16, la mélanger avec random.shuffle (qui modifie la liste en place et renvoie None), puis la convertir en grille.
Instruction fautive : valeurs = [k for k in range(16)]. Ligne fautive : valeurs = shuffle(valeurs).
def en_grille(valeurs, n):
    assert ...
    grille = [[0 for j in range(n)] for i in range(n)]
    for i in range(n):
        for j in range(n):
            grille[i][j] = valeurs[j * n + i]
    return grille
en_grille([1,2,3,4], 2) renvoie [[1,3],[2,4]] au lieu de [[1,2],[3,4]].
Inversion : couple d’indices (i, j) avec i < j et valeurs[i] > valeurs[j] ; [6,9,7,8] compte 2 inversions. Distance de la tuile vide : nombre de lignes + nombre de colonnes la séparant du coin inférieur droit (5 pour la grille mélangée). Une grille est résoluble si et seulement si inversions + distance est pair.
def compte_inversions(valeurs):
    total = 0
    for i in range(len(valeurs)):
        for j in range(len(valeurs)):
            if valeurs[i] > valeurs[j]:
                total = total + 1
    return total
Test fourni : assert compte_inversions([1, 2, 3, 4]) == 0.
def distance_tuile_vide(grille, n): num_tuile_vide = n * n, puis deux boucles i, j et les lignes 5 et 6 à compléter.
def est_resoluble(valeurs, n): grille = en_grille(valeurs, n) ; inv = ...(...) ; dis = ...(...) ; return (... + ...) ... == ...
Graphe des déplacements : sommets = indices de la liste aplatie ; i et j sont reliés si la tuile vide en i peut s’échanger avec la tuile en j. Pour 3×3 (cases 0 à 8, ligne par ligne) : 0-1, 1-2, 3-4, 4-5, 6-7, 7-8, 0-3, 3-6, 1-4, 4-7, 2-5, 5-8 ; graphe_3_3[8] vaut [5, 7].
def melange_graphe(nb_dep, n, graphe): valeurs = liste aplatie rangée ; num_tuile_vide = n * n ; actuelle = num_tuile_vide - 1 ; for k in range(...): prochaine = choice(...) ; valeurs[actuelle] = valeurs[...] ; valeurs[prochaine] = ... ; actuelle = prochaine ; return en_grille(valeurs, n).`,
        questions: [
          a(
            '1',
            'Lire la grille',
            'Donne la valeur de melangee[2][1].',
            '10',
            [
              'Le premier indice choisit la ligne, le second la colonne.',
              'Les indices commencent à 0.'
            ],
            [
              'melangee[2] est la troisième ligne : [2, 10, 9, 4].',
              'L’indice 1 désigne son deuxième élément.',
              'melangee[2][1] vaut 10.'
            ]
          ),
          p(
            '2',
            'Corriger la liste aplatie',
            'Adaptation : écris liste_aplatie(n) qui renvoie, par une liste en compréhension, les entiers de 1 à n×n (de 1 à 16 pour n = 4).',
            'liste_aplatie',
            'n',
            `def liste_aplatie(n):
    return [k for k in range(1, n * n + 1)]`,
            [
              [[4], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]],
              [[2], [1, 2, 3, 4]],
              [[1], [1]]
            ],
            [
              'Affiche ce que produit range(16) : où commence-t-il, où s’arrête-t-il ?',
              'La borne de fin de range est exclue.'
            ],
            [
              'range(16) produit 0 à 15 : il manque 16 et 0 est en trop.',
              'range(1, 17) produit 1 à 16.',
              'valeurs = [k for k in range(1, 17)] ; en général range(1, n*n + 1).'
            ]
          ),
          a(
            '3',
            'Mélanger en place',
            'Par quelle instruction remplacer valeurs = shuffle(valeurs) ?',
            'shuffle(valeurs)',
            [
              'Relis la documentation : que renvoie une fonction qui agit en place ?',
              'L’affectation écrase la liste avec la valeur renvoyée.'
            ],
            [
              'shuffle modifie directement la liste reçue.',
              'Elle renvoie None, que l’affectation range dans valeurs.',
              'Il suffit d’écrire shuffle(valeurs), sans affectation.'
            ]
          ),
          p(
            '4',
            'Une assertion sur la taille',
            'Adaptation : écris condition_taille(valeurs, n) qui renvoie le booléen à placer après assert à la ligne 2 de en_grille.',
            'condition_taille',
            'valeurs, n',
            `def condition_taille(valeurs, n):
    return len(valeurs) == n * n`,
            [
              [[[1, 2, 3, 4], 2], true],
              [[[1, 2, 3], 2], false],
              [[[1, 2, 3, 4, 5, 6, 7, 8, 9], 3], true],
              [[[1, 2, 3, 4], 4], false]
            ],
            [
              'La grille comporte n lignes de n éléments.',
              'L’assertion doit échouer dès que la taille est différente, en plus comme en moins.'
            ],
            [
              'Une grille n×n contient n*n éléments.',
              'On compare la longueur de la liste à ce nombre.',
              'Ligne 2 : assert len(valeurs) == n * n.'
            ]
          ),
          p(
            '5',
            'Corriger en_grille',
            'Écris en_grille(valeurs, n) corrigée pour que en_grille([1,2,3,4], 2) renvoie [[1,2],[3,4]].',
            'en_grille',
            'valeurs, n',
            `def en_grille(valeurs, n):
    assert len(valeurs) == n * n
    grille = [[0 for j in range(n)] for i in range(n)]
    for i in range(n):
        for j in range(n):
            grille[i][j] = valeurs[i * n + j]
    return grille`,
            [
              [
                [[1, 2, 3, 4], 2],
                [
                  [1, 2],
                  [3, 4]
                ]
              ],
              [
                [[1, 2, 3, 4, 5, 6, 7, 8, 9], 3],
                [
                  [1, 2, 3],
                  [4, 5, 6],
                  [7, 8, 9]
                ]
              ],
              [[[7], 1], [[7]]]
            ],
            [
              'Cherche l’indice dans la liste aplatie de la case ligne i, colonne j.',
              'Les lignes précédentes contiennent chacune n éléments.'
            ],
            [
              'Avant la ligne i se trouvent i lignes complètes, soit i*n éléments.',
              'Dans la ligne i, la case j est la j-ième : on ajoute j.',
              'Ligne 6 : grille[i][j] = valeurs[i * n + j].'
            ]
          ),
          a(
            '6',
            'Une grille résoluble ?',
            'La grille [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,16,15,14]] est-elle résoluble ? Réponds oui ou non.',
            'non',
            [
              'Compte les inversions de la liste aplatie, tuile vide comprise.',
              'Puis compte les lignes et les colonnes jusqu’au coin inférieur droit.'
            ],
            [
              'Seules 16, 15 et 14 sont mal ordonnées : (16,15), (16,14), (15,14) donnent 3 inversions.',
              'La tuile vide est sur la dernière ligne, deux colonnes avant la fin : distance 2.',
              '3 + 2 = 5 est impair : la grille n’est pas résoluble.'
            ],
            'Justifie en donnant le nombre d’inversions, la distance et la conclusion.'
          ),
          a(
            '7',
            'Proposer un test',
            'Après avoir écrit ton test, vérification : donne la permutation de [1,2,3,4] qui commence par 3, se termine par 4 et compte exactement deux inversions. Réponse JSON.',
            '[3,1,2,4]',
            [
              'Pour chaque élément, compte les éléments plus petits situés après lui.',
              'Le 4 en dernière position ne crée aucune inversion.'
            ],
            [
              'Avec 3 en tête et 4 en fin, il reste à placer 1 et 2 au milieu.',
              '[3,1,2,4] : (3,1) et (3,2), soit 2 inversions ; [3,2,1,4] en compte 3.',
              'Test possible : assert compte_inversions([3, 1, 2, 4]) == 2.'
            ],
            'Écris un test avec assert, sur une liste de quatre éléments comptant deux inversions.'
          ),
          p(
            '8',
            'Corriger compte_inversions',
            'Écris compte_inversions(valeurs) corrigée.',
            'compte_inversions',
            'valeurs',
            `def compte_inversions(valeurs):
    total = 0
    for i in range(len(valeurs)):
        for j in range(i + 1, len(valeurs)):
            if valeurs[i] > valeurs[j]:
                total = total + 1
    return total`,
            [
              [[[1, 2, 3, 4]], 0],
              [[[6, 9, 7, 8]], 2],
              [[[4, 3, 2, 1]], 6],
              [[[]], 0]
            ],
            [
              'Relis la définition : quelle relation doit lier i et j ?',
              'Avec deux boucles complètes, chaque paire est examinée dans les deux sens.'
            ],
            [
              'La version fautive compare aussi les couples où j ≤ i.',
              'Pour deux valeurs distinctes, l’un des deux sens est toujours compté : on obtient n(n−1)/2.',
              'Ligne 4 : for j in range(i + 1, len(valeurs)):.'
            ]
          ),
          p(
            '9',
            'Distance de la tuile vide',
            'Écris distance_tuile_vide(grille, n) complète.',
            'distance_tuile_vide',
            'grille, n',
            `def distance_tuile_vide(grille, n):
    num_tuile_vide = n * n
    for i in range(n):
        for j in range(n):
            if grille[i][j] == num_tuile_vide:
                return (n - 1 - i) + (n - 1 - j)`,
            [
              [
                [
                  [
                    [1, 2, 3, 4],
                    [5, 6, 7, 8],
                    [9, 10, 11, 12],
                    [13, 14, 15, 16]
                  ],
                  4
                ],
                0
              ],
              [
                [
                  [
                    [14, 16, 15, 12],
                    [5, 3, 7, 1],
                    [2, 10, 9, 4],
                    [13, 11, 6, 8]
                  ],
                  4
                ],
                5
              ],
              [
                [
                  [
                    [4, 1],
                    [2, 3]
                  ],
                  2
                ],
                2
              ]
            ],
            [
              'Repère la case qui contient la valeur n*n.',
              'La position finale est la ligne n−1 et la colonne n−1.'
            ],
            [
              'Ligne 5 : if grille[i][j] == num_tuile_vide:.',
              'L’écart en lignes est n−1−i et l’écart en colonnes n−1−j.',
              'Ligne 6 : return (n - 1 - i) + (n - 1 - j).'
            ]
          ),
          p(
            '10',
            'Fonction est_resoluble',
            'Écris est_resoluble(valeurs, n). Adaptation : la fonction doit être autonome ; recopie tes propres en_grille, compte_inversions et distance_tuile_vide.',
            'est_resoluble',
            'valeurs, n',
            `def en_grille(valeurs, n):
    return [[valeurs[i * n + j] for j in range(n)] for i in range(n)]

def compte_inversions(valeurs):
    total = 0
    for i in range(len(valeurs)):
        for j in range(i + 1, len(valeurs)):
            if valeurs[i] > valeurs[j]:
                total = total + 1
    return total

def distance_tuile_vide(grille, n):
    for i in range(n):
        for j in range(n):
            if grille[i][j] == n * n:
                return (n - 1 - i) + (n - 1 - j)

def est_resoluble(valeurs, n):
    grille = en_grille(valeurs, n)
    inv = compte_inversions(valeurs)
    dis = distance_tuile_vide(grille, n)
    return (inv + dis) % 2 == 0`,
            [
              [[[1, 2, 3, 4], 2], true],
              [[[2, 1, 3, 4], 2], false],
              [[[1, 2, 4, 3], 2], true],
              [[[14, 16, 15, 12, 5, 3, 7, 1, 2, 10, 9, 4, 13, 11, 6, 8], 4], true]
            ],
            [
              'Les inversions se comptent sur la liste aplatie, la distance sur la grille.',
              'Un nombre est pair quand son reste dans la division par 2 est nul.'
            ],
            [
              'Ligne 3 : inv = compte_inversions(valeurs).',
              'Ligne 4 : dis = distance_tuile_vide(grille, n).',
              'Ligne 5 : return (inv + dis) % 2 == 0.'
            ]
          ),
          a(
            '11',
            'Voisins de la case 9',
            'Donne une valeur possible de graphe_4_4[9], avec les indices dans l’ordre croissant. Réponse JSON.',
            '[5,8,10,13]',
            [
              'Situe la case 9 dans la grille 4×4 : ligne 9 // 4, colonne 9 % 4.',
              'Les échanges se font uniquement en haut, en bas, à gauche ou à droite.'
            ],
            [
              'La case 9 est en ligne 2, colonne 1 : elle n’est sur aucun bord.',
              'Haut et bas : 9 − 4 = 5 et 9 + 4 = 13 ; gauche et droite : 8 et 10.',
              'graphe_4_4[9] vaut par exemple [5, 8, 10, 13].'
            ]
          ),
          p(
            '12',
            'Mélange réaliste',
            'Adaptation : melange_graphe(nb_dep, n, graphe, choix) remplace choice(liste) par liste[choix[k]], part de la liste aplatie 1..n² (n² = tuile vide, en dernière position) et renvoie la liste aplatie finale.',
            'melange_graphe',
            'nb_dep, n, graphe, choix',
            `def melange_graphe(nb_dep, n, graphe, choix):
    valeurs = [i for i in range(1, n * n + 1)]
    num_tuile_vide = n * n
    actuelle = num_tuile_vide - 1
    for k in range(nb_dep):
        prochaine = graphe[actuelle][choix[k]]
        valeurs[actuelle] = valeurs[prochaine]
        valeurs[prochaine] = num_tuile_vide
        actuelle = prochaine
    return valeurs`,
            [
              [
                [
                  1,
                  2,
                  [
                    [1, 2],
                    [0, 3],
                    [0, 3],
                    [1, 2]
                  ],
                  [0]
                ],
                [1, 4, 3, 2]
              ],
              [
                [
                  3,
                  2,
                  [
                    [1, 2],
                    [0, 3],
                    [0, 3],
                    [1, 2]
                  ],
                  [0, 0, 1]
                ],
                [3, 1, 4, 2]
              ],
              [
                [
                  2,
                  3,
                  [
                    [1, 3],
                    [0, 2, 4],
                    [1, 5],
                    [0, 4, 6],
                    [1, 3, 5, 7],
                    [2, 4, 8],
                    [3, 7],
                    [4, 6, 8],
                    [5, 7]
                  ],
                  [0, 1]
                ],
                [1, 2, 3, 4, 9, 5, 7, 8, 6]
              ],
              [
                [
                  0,
                  2,
                  [
                    [1, 2],
                    [0, 3],
                    [0, 3],
                    [1, 2]
                  ],
                  []
                ],
                [1, 2, 3, 4]
              ]
            ],
            [
              'Le prochain indice est choisi parmi les voisins de la position actuelle de la tuile vide.',
              'Une fois la tuile voisine recopiée, l’ancienne valeur de valeurs[actuelle] est perdue.'
            ],
            [
              'Ligne 7 : for k in range(nb_dep):.',
              'Ligne 8 : prochaine = choice(graphe[actuelle]) ; ligne 9 : valeurs[actuelle] = valeurs[prochaine].',
              'Ligne 10 : valeurs[prochaine] = num_tuile_vide : la tuile vide prend la place de la tuile déplacée.'
            ],
            {
              writingPrompt:
                'Recopie et complète les lignes 7 à 10 de melange_graphe du sujet, avec choice.'
            }
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Covoiturage, file et graphe',
        context: `Schéma : utilisateur(id_utilisateur, nom, prenom) ; trajet(id_trajet, depart, arrivee, heure, nb_places, #conducteur) ; inscription(#trajet, #passager). conducteur et passager référencent utilisateur.id_utilisateur ; trajet référence trajet.id_trajet. id_utilisateur et id_trajet sont des entiers.
Trajets du 19 juin 2026 (id, départ, arrivée, heure, places, conducteur) : 1291 Liverdun→Toul 07:30:00, 3, 25 ; 1292 Allain→Nancy 07:45:00, 2, 30 ; 1293 Messein→Nancy 08:00:00, 2, 10 ; 1294 Nancy→Messein 18:20:00, 2, 10 ; 1295 Nancy→Allain 17:45:00, 3, 25 ; 1296 Toul→Liverdun 18:00:00, 2, 30. L’heure est stockée sous la forme '2026-06-19 07:30:00'.
inscription (trajet, passager) : (1291,4), (1291,15), (1291,38), (1292,18), (1295,4), (1295,15), (1295,38), (1296,18).
utilisateur : 4 Mizab Yasmine ; 10 Di Maria Alexis ; 15 Rey Maxime ; 18 Nguema Basil ; 25 Daniel Valérie ; 30 Sanches Nathalie ; 38 Fabre Clément.
DELETE FROM trajet WHERE id_trajet=1296 provoque : Cannot delete or update a parent row: a foreign key constraint fails.
Base pédagogique des requêtes : ces lignes plus les trajets 1280 (18 juin, Toul→Nancy), 1297 (19 juin 07:10:00, Toul→Nancy, conducteur 18) et 1301 (20 juin, Allain→Nancy), avec quelques inscriptions.
Graphe de la figure 2 (arêtes) : C-P1, C-P2, P1-A, A-P2, A-P3, P2-M, P3-M, V-M. A, M, C, V sont les domiciles ; P1, P2, P3 les points de rendez-vous.
def dico_distance(graphe, depart): file = File() ; file.inserer(depart) ; dico = {depart: 0} ; tant que la file n’est pas vide : sommet = file.extraire() ; pour chaque voisin de graphe[sommet] absent de dico : dico[voisin] = dico[sommet] + 1 puis file.inserer(voisin) ; renvoie dico.
File : __init__ (file vide), consulter, est_vide, extraire (renvoie et retire le premier élément disponible), inserer(element).
Excentricité d’un sommet : plus grande distance entre ce sommet et un autre sommet du graphe.`,
        questions: [
          a(
            '1',
            'Pourquoi pas nom et prénom ?',
            'Après ton explication, vérification : deux salariés peuvent-ils avoir les mêmes nom et prénom ? Réponds oui ou non.',
            'oui',
            [
              'Rappelle la propriété exigée d’une clé primaire.',
              'Pense à l’arrivée future de nouveaux salariés.'
            ],
            [
              'Une clé primaire doit identifier chaque ligne de façon unique.',
              'Des homonymes peuvent exister dans l’entreprise.',
              'Le couple (nom, prenom) n’est donc pas garanti unique : on lui préfère un identifiant entier.'
            ],
            'Explique pourquoi nom et prenom ne conviennent pas comme clé primaire.'
          ),
          a(
            '2',
            'Type des attributs d’inscription',
            'Indique l’attribut référencé par chaque clé étrangère de inscription. Réponse JSON : {"trajet":"…","passager":"…"}.',
            '{"trajet":"id_trajet","passager":"id_utilisateur"}',
            [
              'Une clé étrangère prend ses valeurs parmi celles d’une clé primaire.',
              'Relis le schéma pour savoir quelle table chaque attribut désigne.'
            ],
            [
              'trajet référence trajet.id_trajet.',
              'passager référence utilisateur.id_utilisateur.',
              'Une clé étrangère a le domaine de l’attribut référencé : ce sont des entiers.'
            ],
            'Justifie que les attributs de inscription sont des entiers.'
          ),
          s(
            '3',
            'Compter les passagers',
            'Complète SELECT COUNT(*) FROM … WHERE … pour obtenir le nombre de passagers inscrits sur le trajet 1291.',
            covoitDb,
            'SELECT COUNT(*) FROM inscription WHERE trajet = 1291;',
            [[3]],
            [
              'Chaque passager inscrit correspond à une ligne d’une table.',
              'Le nombre de places proposées n’est pas le nombre d’inscrits.'
            ],
            [
              'Les inscriptions sont dans la table inscription.',
              'On garde les lignes du trajet 1291.',
              'SELECT COUNT(*) FROM inscription WHERE trajet = 1291;'
            ]
          ),
          s(
            '4',
            'Arrivées à Nancy',
            'Écris la requête donnant tous les attributs des trajets arrivant à Nancy le 19 juin 2026, par heure de départ croissante.',
            covoitDb,
            "SELECT * FROM trajet WHERE arrivee = 'Nancy' AND heure > '2026-06-19 00:00:00' AND heure < '2026-06-20 00:00:00' ORDER BY heure;",
            [
              [1297, 'Toul', 'Nancy', '2026-06-19 07:10:00', 3, 18],
              [1292, 'Allain', 'Nancy', '2026-06-19 07:45:00', 2, 30],
              [1293, 'Messein', 'Nancy', '2026-06-19 08:00:00', 2, 10]
            ],
            [
              'Reprends l’encadrement des heures de la requête du sujet.',
              'Le tri se fait sur l’heure, pas sur l’identifiant.'
            ],
            [
              "On filtre arrivee = 'Nancy'.",
              'On encadre heure entre le 19 et le 20 juin à minuit.',
              "SELECT * FROM trajet WHERE arrivee = 'Nancy' AND heure > '2026-06-19 00:00:00' AND heure < '2026-06-20 00:00:00' ORDER BY heure;"
            ],
            { ordered: true }
          ),
          s(
            '5',
            'Créer le trajet 1295',
            'Dans cette base, le trajet 1295 n’existe pas encore. Écris la requête qui l’ajoute tel qu’il apparaît dans le contexte.',
            covoitBase,
            "INSERT INTO trajet VALUES (1295, 'Nancy', 'Allain', '2026-06-19 17:45:00', 3, 25);",
            [[1295, 'Nancy', 'Allain', '2026-06-19 17:45:00', 3, 25]],
            [
              'Respecte l’ordre des attributs du schéma.',
              'Les chaînes s’écrivent entre apostrophes, les entiers sans.'
            ],
            [
              'On utilise INSERT INTO trajet VALUES (…).',
              'Les six valeurs suivent l’ordre id_trajet, depart, arrivee, heure, nb_places, conducteur.',
              "INSERT INTO trajet VALUES (1295, 'Nancy', 'Allain', '2026-06-19 17:45:00', 3, 25);"
            ],
            { verifyQuery: 'SELECT * FROM trajet WHERE id_trajet = 1295;' }
          ),
          s(
            '6',
            'Décaler un départ',
            'Écris la requête qui fixe à 18h40 le départ du trajet 1294.',
            covoitDb,
            "UPDATE trajet SET heure = '2026-06-19 18:40:00' WHERE id_trajet = 1294;",
            [
              [1293, '2026-06-19 08:00:00'],
              [1294, '2026-06-19 18:40:00'],
              [1295, '2026-06-19 17:45:00']
            ],
            [
              'L’heure contient aussi la date : garde le même format.',
              'Sans WHERE, tous les trajets seraient modifiés.'
            ],
            [
              'On modifie la table trajet avec UPDATE … SET.',
              "La nouvelle valeur est '2026-06-19 18:40:00'.",
              "UPDATE trajet SET heure = '2026-06-19 18:40:00' WHERE id_trajet = 1294;"
            ],
            {
              verifyQuery:
                'SELECT id_trajet, heure FROM trajet WHERE id_trajet BETWEEN 1293 AND 1295 ORDER BY id_trajet;',
              ordered: true
            }
          ),
          a(
            '7',
            'Expliquer l’erreur',
            'Après ton explication, vérification : quelle table contient la ligne qui empêche la suppression ?',
            'inscription',
            [
              'Le message parle d’une ligne « parent » et d’une clé étrangère.',
              'Cherche qui fait référence au trajet 1296.'
            ],
            [
              'inscription.trajet est une clé étrangère vers trajet.id_trajet.',
              'La ligne (1296, 18) de inscription référence le trajet 1296.',
              'Supprimer le trajet laisserait une référence vers une ligne absente : le SGBD refuse pour garantir l’intégrité référentielle.'
            ],
            'Explique en détail la cause de l’erreur.'
          ),
          s(
            '8',
            'Passagers de l’utilisatrice 25',
            'Écris la requête donnant, sans doublon, les noms et prénoms des passagers transportés au moins une fois par l’utilisatrice 25.',
            covoitDb,
            'SELECT DISTINCT utilisateur.nom, utilisateur.prenom FROM utilisateur JOIN inscription ON inscription.passager = utilisateur.id_utilisateur JOIN trajet ON trajet.id_trajet = inscription.trajet WHERE trajet.conducteur = 25;',
            [
              ['Mizab', 'Yasmine'],
              ['Rey', 'Maxime'],
              ['Fabre', 'Clément']
            ],
            [
              'Il faut traverser trois tables : conducteur, inscriptions, passagers.',
              'Un passager présent sur deux trajets ne doit apparaître qu’une fois.'
            ],
            [
              'On joint inscription à trajet pour connaître le conducteur de chaque inscription.',
              'On joint utilisateur sur passager pour obtenir les noms ; DISTINCT supprime les doublons.',
              'SELECT DISTINCT utilisateur.nom, utilisateur.prenom FROM utilisateur JOIN inscription ON inscription.passager = utilisateur.id_utilisateur JOIN trajet ON trajet.id_trajet = inscription.trajet WHERE trajet.conducteur = 25;'
            ]
          ),
          a(
            '9',
            'Dictionnaire du graphe',
            'Écris le dictionnaire du graphe de la figure 2, chaque liste de voisins étant triée dans l’ordre alphabétique (A < C < M < P1 < P2 < P3 < V). Réponse JSON.',
            '{"A":["P1","P2","P3"],"C":["P1","P2"],"M":["P2","P3","V"],"P1":["A","C"],"P2":["A","C","M"],"P3":["A","M"],"V":["M"]}',
            [
              'Chaque arête non orientée apparaît dans les listes de ses deux extrémités.',
              'Compte les arêtes : la somme des longueurs des listes doit valoir le double.'
            ],
            [
              'Il y a 8 arêtes, donc 16 entrées dans les listes.',
              'P2 est relié à A, C et M ; M est relié à P2, P3 et V.',
              'graphe = {"A": ["P1","P2","P3"], "C": ["P1","P2"], "M": ["P2","P3","V"], "P1": ["A","C"], "P2": ["A","C","M"], "P3": ["A","M"], "V": ["M"]}.'
            ]
          ),
          a(
            '10',
            'Principe d’une file',
            'Après ton explication, vérification : donne le sigle anglais de ce principe.',
            'FIFO',
            [
              'Compare l’ordre d’insertion et l’ordre d’extraction.',
              'Une pile suit le principe inverse.'
            ],
            [
              'On insère les éléments à une extrémité de la file.',
              'On les extrait à l’autre extrémité, dans leur ordre d’arrivée.',
              'Premier entré, premier sorti : FIFO (First In, First Out).'
            ],
            'Rappelle le principe de fonctionnement d’une file.'
          ),
          a(
            '11',
            'Ordre d’insertion depuis P1',
            'Avec le dictionnaire trié de la question 9, donne l’ordre d’insertion des sommets dans la file par dico_distance(graphe, "P1"), P1 compris. Réponse JSON.',
            '["P1","A","C","P2","P3","M","V"]',
            [
              'Un sommet n’est inséré qu’une fois : au moment où il reçoit sa distance.',
              'Les sommets sont extraits dans leur ordre d’insertion.'
            ],
            [
              'P1 est inséré, puis extrait : ses voisins A et C sont insérés.',
              'A est extrait : P2 et P3 sont insérés ; C n’apporte rien de nouveau.',
              'P2 apporte M, P3 rien, puis M apporte V : P1, A, C, P2, P3, M, V.'
            ]
          ),
          a(
            '12',
            'Type de parcours',
            'Quel type de parcours réalise dico_distance ? Réponds largeur ou profondeur.',
            'largeur',
            [
              'Regarde la structure qui stocke les sommets à explorer.',
              'Les distances attribuées augmentent-elles au fil de l’exploration ?'
            ],
            [
              'Les sommets à explorer sont gérés par une file.',
              'On traite tous les sommets à distance d avant ceux à distance d+1.',
              'C’est un parcours en largeur.'
            ]
          ),
          p(
            '13',
            'Calculer l’excentricité',
            'Adaptation : écris excentricite_depuis(dico), qui reçoit le dictionnaire renvoyé par dico_distance et renvoie la plus grande distance, sans utiliser max.',
            'excentricite_depuis',
            'dico',
            `def excentricite_depuis(dico):
    plus_grande = 0
    for s in dico:
        if dico[s] > plus_grande:
            plus_grande = dico[s]
    return plus_grande`,
            [
              [[{ a: 0, b: 1, c: 2 }], 2],
              [[{ x: 0 }], 0],
              [[{ a: 0, b: 3, c: 1, d: 2 }], 3]
            ],
            [
              'Il faut parcourir toutes les distances du dictionnaire.',
              'Initialise le maximum avec une valeur qui ne dépasse aucune distance.'
            ],
            [
              'Ligne 7 : plus_grande = 0 (la distance du sommet à lui-même).',
              'Lignes 8 à 10 : for s in dico: if dico[s] > plus_grande: plus_grande = dico[s].',
              'Ligne 11 : return plus_grande.'
            ],
            {
              writingPrompt:
                'Recopie et complète les lignes 7 à 11 de excentricite(graphe, sommet), qui appelle d’abord dico_distance.'
            }
          ),
          a(
            '14',
            'Meilleur point de rendez-vous',
            'Quel est le meilleur point de rendez-vous selon l’excentricité ? Réponds P1, P2 ou P3.',
            'P2',
            [
              'Calcule les distances de chaque point de rendez-vous à tous les sommets.',
              'Un bon point de rendez-vous ne laisse personne trop loin.'
            ],
            [
              'Depuis P1, V est à distance 4 : excentricité 4.',
              'Depuis P3, C est à distance 3 : excentricité 3. Depuis P2, tout sommet est à distance 2 au plus.',
              'P2 a la plus petite excentricité (2) : c’est le meilleur point de rendez-vous.'
            ],
            'Justifie avec l’excentricité de chacun des trois points de rendez-vous.'
          )
        ]
      }
    ]
  }
};

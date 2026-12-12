// Sujets Métropole 2023 complets (jour 1 et jour 2) : voir le contrat dans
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

// ---------- Jour 1 (23-NSIJ1ME1) ----------
const magasin = `CREATE TABLE Clients(id INTEGER PRIMARY KEY, nom TEXT, prenom TEXT, adresse TEXT, ville TEXT);
CREATE TABLE Meubles(id INTEGER PRIMARY KEY, intitule TEXT, prix REAL, stock INTEGER, description TEXT);
CREATE TABLE Commandes(id INTEGER PRIMARY KEY, idClient INTEGER REFERENCES Clients(id), idMeuble INTEGER REFERENCES Meubles(id), quantite INTEGER, date TEXT);
INSERT INTO Clients VALUES (1,'Martin','Lina','10 rue des Fleurs','Paris'),(2,'Petit','Noé','4 rue du Parc','Lyon'),(3,'Diallo','Sara','2 rue Haute','Paris'),(4,'Roux','Tom','8 quai Sud','Marseille');
INSERT INTO Meubles VALUES (62,'skap',69.99,2,'Armoire blanche 3 portes'),(63,'skap',69.99,3,'Armoire noire 3 portes'),(74,'stol',39.99,10,'Chaise en bois avec tissu bleu'),(98,'hylla',99.99,0,'Bibliothèque 5 étages blanche');
INSERT INTO Commandes VALUES (1,1,62,1,'30/04/2021'),(2,2,74,4,'29/04/2021'),(3,3,98,1,'30/04/2021'),(4,4,63,2,'30/04/2022');`;

const couleurs = ['rouge', 'vert', 'bleu', 'jaune', 'orange', 'marron'];
const region = (nom, voisines, disponibles = couleurs, couleur = null) => ({
  nom,
  tab_voisines: voisines,
  tab_couleurs_disponibles: [...disponibles],
  couleur_attribuee: couleur
});

// ---------- Jour 2 (23-NSIJ2ME1) ----------
const espace = `CREATE TABLE Astronaute(id_astronaute INTEGER PRIMARY KEY, nom TEXT, prenom TEXT, nationalite TEXT, nb_vols INTEGER);
CREATE TABLE Fusee(id_fusee INTEGER PRIMARY KEY, modele TEXT, constructeur TEXT, nb_places INTEGER);
CREATE TABLE Vol(id_vol INTEGER PRIMARY KEY, id_fusee INTEGER REFERENCES Fusee(id_fusee), Date TEXT);
CREATE TABLE Equipe(id_vol INTEGER REFERENCES Vol(id_vol), id_astronaute INTEGER REFERENCES Astronaute(id_astronaute), PRIMARY KEY(id_vol, id_astronaute));
INSERT INTO Astronaute VALUES (1,'PESQUET','Thomas','français',2),(2,'AMSTRONG','Neil','américain',8),(3,'MAURER','Mathias','allemand',1),(4,'MCARTHUR','Megan','américain',5);
INSERT INTO Fusee VALUES (1,'Falcon 9','SpaceX',6),(2,'Starship','SpaceX',100),(3,'Soyouz','TsSKB Progress',2),(4,'SLS','Boeing',6);
INSERT INTO Vol VALUES (1,1,'12/09/2022'),(2,4,'25/10/2022'),(3,3,'18/11/2022'),(4,2,'23/12/2022');
INSERT INTO Equipe VALUES (1,1),(1,2),(1,3),(2,1),(2,3),(3,1),(3,2),(3,4),(4,2),(4,4);`;

const feuille = (valeur) => ({ valeur, sg: null, sd: null });
const figure1 = {
  valeur: 'dfifi',
  sg: { valeur: 'annieji', sg: feuille('aalice'), sd: feuille('celine') },
  sd: feuille('helene')
};

// File représentée comme dans le sujet : liste lue de gauche (queue) à droite (tête).
const primitivesFile = `def creer_file():
    return []

def est_vide(f):
    return len(f) == 0

def enfiler(f, e):
    f.insert(0, e)

def defiler(f):
    return f.pop()
`;
const estValide = `def est_valide(mot):
    if len(mot) < 8:
        return False
    for c in mot:
        if c in ['!', '#', '@', ';', ':']:
            return True
    return False
`;
function pf(
  question,
  title,
  prompt,
  target,
  params,
  body,
  tester,
  cases,
  hints,
  resolution,
  extra = ''
) {
  const prelude = primitivesFile + extra;
  return p(
    question,
    title,
    prompt,
    `tester_${target}`,
    'f, *autres',
    `${prelude}\n${body}\n\n${tester}`,
    cases,
    hints,
    resolution,
    { starter: `${prelude}\ndef ${target}(${params}):\n    pass\n\n${tester}` }
  );
}

export default {
  'annale-2023-ecrit-meubles': {
    title: 'Métropole 2023 jour 1 — les trois exercices',
    introduction:
      'Sujet intégral 23-NSIJ1ME1 (lundi 20 mars 2023) : base de données d’un magasin de meubles, routage RIP et OSPF dans un réseau d’entreprise, puis coloration des régions d’une carte en programmation objet.',
    prerequisites: [
      'Clés primaires, clés étrangères, requêtes SELECT, UPDATE, INSERT et jointures.',
      'Tables de routage, protocoles RIP (sauts) et OSPF (coûts).',
      'Classes, attributs, méthodes et parcours de listes en Python.'
    ],
    adaptation:
      'Référence : 23-NSIJ1ME1, 10 pages (exercice 1 pages 2–3, exercice 2 pages 4–5, exercice 3 pages 6–10). Les questions 3 à 5 de l’exercice 1 reprennent les ateliers SQL existants. La relation Commandes et les clients sont des données pédagogiques ajoutées pour exécuter les requêtes. Les schémas de réseau sont transcrits en listes de liaisons. Dans l’exercice 3, les objets Region deviennent des dictionnaires de mêmes clés, tab_voisines contient des noms de régions et les méthodes sont adaptées en fonctions testables ; certaines renvoient une valeur supplémentaire pour les tests. Les justifications disposent d’un brouillon sauvegardé et d’un contrôle ciblé, sans notation automatique de la rédaction.',
    inventory: [
      'e1:1a',
      'e1:1b',
      'e1:1c',
      'e1:2',
      'e1:3',
      'e1:4',
      'e1:5',
      'e1:6',
      'e2:1',
      'e2:2',
      'e2:3',
      'e2:4',
      'e2:5a',
      'e2:5b',
      'e2:5c',
      'e3:1',
      'e3:2',
      'e3:3',
      'e3:4',
      'e3:5',
      'e3:6',
      'e3:7',
      'e3:8',
      'e3:9',
      'e3:10a',
      'e3:10b',
      'e3:11'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Le magasin de meubles en SQL',
        context: `Mots-clés autorisés : AND, FROM, INSERT, INTO, JOIN, ON, SELECT, SET, UPDATE, VALUES, WHERE.
Schéma : Clients(id, nom, prenom, adresse, ville) ; Commandes(id, #idClient, #idMeuble, quantite, date). Les clés primaires sont id ; # signale une clé étrangère.
Extrait de Meubles (id, intitule, prix, stock, description) :
62 | 'skap' | 69.99 | 2 | 'Armoire blanche 3 portes'
63 | 'skap' | 69.99 | 3 | 'Armoire noire 3 portes'
74 | 'stol' | 39.99 | 10 | 'Chaise en bois avec tissu bleu'
98 | 'hylla' | 99.99 | 0 | 'Bibliothèque 5 étages blanche'
Dans Commandes, les dates sont des chaînes comme '21/08/2002'.`,
        questions: [
          a(
            '1a',
            'Choisir une clé primaire',
            'Quelle caractéristique un attribut doit-il avoir pour être choisi comme clé primaire ? Contrôle : donne l’adjectif qui qualifie ses valeurs dans la relation.',
            'unique',
            [
              'Pense à ce qu’il se passerait si deux lignes partageaient la même valeur de clé.',
              'Le type de l’attribut (entier ou texte) ne suffit pas à en faire une clé.'
            ],
            [
              'Une clé primaire sert à désigner une ligne précise de la relation.',
              'Si deux lignes avaient la même valeur, cette désignation serait ambiguë.',
              'L’attribut doit donc prendre une valeur unique (et définie) pour chaque enregistrement : deux lignes ne peuvent pas partager la même clé.'
            ],
            'Rédige une phrase qui énonce la caractéristique d’une clé primaire et explique à quoi elle sert.'
          ),
          a(
            '1b',
            'Expliquer les clés étrangères',
            'Explique le rôle des deux clés étrangères de Commandes. Contrôle : donne en JSON les relations référencées par idClient puis par idMeuble.',
            '["Clients","Meubles"]',
            [
              'Une clé étrangère contient la clé primaire d’une ligne située dans une autre relation.',
              'Lis le nom de chaque attribut : il annonce l’entité qu’il désigne.'
            ],
            [
              'idClient contient un identifiant présent dans la colonne id de Clients : il indique qui a passé la commande.',
              'idMeuble contient un identifiant présent dans la colonne id de Meubles : il indique quel meuble est commandé.',
              'Ces deux clés relient chaque commande à un client et à un meuble existants ; le SGBD refuse une valeur qui ne correspond à aucune ligne référencée (contrainte de référence).'
            ],
            'Explique, en deux ou trois phrases, ce que représentent idClient et idMeuble et quelle contrainte elles imposent.'
          ),
          a(
            '1c',
            'Écrire le schéma de Meubles',
            'Donne le schéma relationnel de Meubles en précisant clé primaire et clés étrangères éventuelles. Contrôle : réponds en JSON [clé primaire, nombre de clés étrangères].',
            '["id",0]',
            [
              'Reprends les colonnes de l’extrait dans l’ordre.',
              'Une clé étrangère référence une autre relation : en vois-tu une parmi ces colonnes ?'
            ],
            [
              'Les attributs sont id, intitule, prix, stock et description.',
              'id identifie chaque meuble et sert de clé primaire ; aucune colonne ne désigne une ligne d’une autre relation.',
              'Schéma : Meubles(id, intitule, prix, stock, description), id souligné, aucun attribut précédé de # ; domaines possibles INT, TEXT, FLOAT, INT, TEXT.'
            ],
            'Écris le schéma de Meubles en soulignant (ou en signalant) la clé primaire, avec si tu le souhaites le domaine de chaque attribut.'
          ),
          a(
            '2',
            'Lire une sélection',
            "En utilisant seulement l’extrait de Meubles, donne le résultat de SELECT id, stock, description FROM Meubles WHERE intitule = 'skap'; sous forme JSON d’une liste de lignes, dans l’ordre de l’extrait.",
            '[[62,2,"Armoire blanche 3 portes"],[63,3,"Armoire noire 3 portes"]]',
            [
              'Garde d’abord les lignes qui vérifient la condition, puis seulement les colonnes demandées.',
              'Plusieurs lignes peuvent porter le même intitulé.'
            ],
            [
              "La condition intitule = 'skap' retient les lignes 62 et 63 ; 74 et 98 ont un autre intitulé.",
              'La projection conserve id, stock et description, dans cet ordre ; prix et intitule disparaissent.',
              'Résultat : (62, 2, Armoire blanche 3 portes) et (63, 3, Armoire noire 3 portes).'
            ]
          ),
          { question: '3', reuse: 0 },
          { question: '4', reuse: 1 },
          { question: '5', reuse: 2 },
          s(
            '6',
            'Retrouver les clients du 30 avril 2021',
            "Écris une requête qui renvoie les colonnes nom puis prenom des clients ayant passé une commande le 30 avril 2021 (date '30/04/2021'). Les données de l’éditeur sont des exemples pédagogiques.",
            magasin,
            "SELECT Clients.nom, Clients.prenom FROM Clients JOIN Commandes ON Clients.id = Commandes.idClient WHERE Commandes.date = '30/04/2021';",
            [
              ['Martin', 'Lina'],
              ['Diallo', 'Sara']
            ],
            [
              'Le nom est dans une relation, la date dans une autre : il faut les relier.',
              'La condition de jointure associe une clé étrangère à la clé primaire qu’elle référence.'
            ],
            [
              'FROM Clients JOIN Commandes associe chaque commande à son client grâce à ON Clients.id = Commandes.idClient.',
              "WHERE Commandes.date = '30/04/2021' garde les commandes de ce jour, écrites comme une chaîne au format du sujet.",
              "SELECT Clients.nom, Clients.prenom affiche les deux colonnes demandées : SELECT Clients.nom, Clients.prenom FROM Clients JOIN Commandes ON Clients.id = Commandes.idClient WHERE Commandes.date = '30/04/2021';"
            ]
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Routage dans un réseau d’entreprise',
        context: `Sites reliés à un routeur : SiteA–R1, SiteB–R2, SiteC–R5, SiteD–R4.
Liaisons entre routeurs : Liaison1 R1–R2 ; Liaison2 R2–R5 ; Liaison3 R2–R3 ; Liaison4 R1–R3 ; Liaison5 R3–R4 ; Liaison6 R4–R5.
Tables configurées manuellement (destination → suivant) :
R1 : SiteA Local, SiteB R2, SiteC R3, SiteD R3
R2 : SiteA R1, SiteB Local, SiteC R3, SiteD R3
R3 : SiteA R1, SiteB R2, SiteC R4, SiteD R4
R4 : SiteA R3, SiteB R3, SiteC R5, SiteD Local
R5 : SiteA R4, SiteB R4, SiteC Local, SiteD R4
RIP minimise le nombre de routeurs traversés ; dans la table RIP de R1, SiteA est Local avec 0 saut.
OSPF minimise la somme des coûts, avec coût = 10^10 / D (D débit en bit/s) ; une liaison routeur–site coûte 0.
Coûts : Liaison1 100 000 ; Liaison2 1 000 000 ; Liaison3 5 ; Liaison4 50 000 ; Liaison5 5 ; Liaison6 10.`,
        questions: [
          a(
            '1',
            'Justifier la redondance',
            'Justifie que le réseau reste fonctionnel si une seule des six liaisons est coupée. Contrôle : si Liaison1 est coupée, donne en JSON le chemin de routeurs de R1 à R2 qui traverse le moins de routeurs.',
            '["R1","R3","R2"]',
            [
              'Cherche, pour chaque liaison, un autre trajet entre ses deux extrémités.',
              'Un chemin de remplacement peut passer par plusieurs routeurs.'
            ],
            [
              'Chaque liaison appartient à une boucle : R1–R2–R3 pour Liaison1, Liaison3 et Liaison4 ; R2–R3–R4–R5 pour Liaison2, Liaison3, Liaison5 et Liaison6.',
              'Si une liaison est coupée, ses deux routeurs restent reliés par le reste de la boucle, donc tous les sites restent accessibles.',
              'Par exemple, sans Liaison1, R1 rejoint R2 par Liaison4 puis Liaison3 : R1 → R3 → R2.'
            ],
            'Justifie en quelques lignes que la coupure de n’importe quelle liaison laisse chaque site joignable, en citant au moins un chemin de secours.'
          ),
          a(
            '2',
            'Suivre les tables manuelles',
            'Avec les tables configurées manuellement, donne en JSON la suite des routeurs traversés par un paquet envoyé de SiteB à SiteC.',
            '["R2","R3","R4","R5"]',
            [
              'Commence au routeur relié à SiteB et lis sa ligne SiteC.',
              'Chaque routeur décide seul, d’après sa propre table : ne cherche pas le chemin le plus court.'
            ],
            [
              'SiteB est relié à R2, dont la table indique SiteC → R3.',
              'R3 indique SiteC → R4, puis R4 indique SiteC → R5.',
              'R5 indique Local : le paquet suit SiteB → R2 → R3 → R4 → R5 → SiteC.'
            ]
          ),
          a(
            '3',
            'Compléter la table RIP de R1',
            'Complète la table RIP de R1 pour SiteB, SiteC et SiteD. Réponds en JSON [[suivant, sauts], …] dans cet ordre, avec la même convention que SiteA (Local, 0).',
            '[["R2",1],["R2",2],["R3",2]]',
            [
              'Compte les liaisons entre routeurs à franchir, en partant de R1.',
              'Compare tous les chemins possibles vers une destination avant de choisir le suivant.'
            ],
            [
              'SiteB est derrière R2, voisin direct de R1 : suivant R2, 1 saut.',
              'SiteC est derrière R5 : R1 → R2 → R5 fait 2 sauts, contre 3 par R3 et R4 ; suivant R2, 2 sauts.',
              'SiteD est derrière R4 : R1 → R3 → R4 fait 2 sauts, contre 3 par R2 ; table : SiteB R2 1, SiteC R2 2, SiteD R3 2.'
            ],
            'Recopie et complète la table RIP du routeur R1 (destination, suivant, nombre de sauts).'
          ),
          a(
            '4',
            'Critiquer RIP',
            'Liaison2 a un débit très inférieur aux autres. Explique pourquoi RIP n’est pas judicieux ici. Contrôle : en RIP, quelle liaison emprunte un paquet de SiteA vers SiteC en quittant R2 ?',
            'Liaison2',
            [
              'Relis ce que RIP cherche à minimiser.',
              'Utilise ta table RIP de la question précédente.'
            ],
            [
              'RIP ne compte que les sauts : il ignore le débit des liaisons.',
              'Vers SiteC, R1 passe par R2, et le chemin le plus court en sauts continue directement de R2 vers R5.',
              'Ce chemin emprunte Liaison2, la plus lente : le trafic vers SiteC passe donc par le goulot d’étranglement alors qu’un détour par R3 et R4 serait plus rapide.'
            ],
            'Explique en quelques lignes pourquoi le critère de RIP conduit à utiliser une liaison lente, avec un exemple de trajet.'
          ),
          a(
            '5a',
            'Repérer le débit le plus faible',
            'Indique la liaison dont le débit est le plus faible.',
            'Liaison2',
            [
              'Le débit D est au dénominateur dans la formule du coût.',
              'Un petit débit ne donne pas un petit coût.'
            ],
            [
              'coût = 10^10 / D : plus D est petit, plus le coût est grand.',
              'Le plus grand coût du tableau est 1 000 000.',
              'Il correspond à Liaison2 : D = 10^10 / 10^6 = 10 000 bit/s, le plus faible débit.'
            ]
          ),
          a(
            '5b',
            'Comparer les chemins de SiteA à SiteC',
            'Il existe quatre chemins de SiteA à SiteC sans repasser par un même routeur. Calcule leurs coûts. Contrôle : donne en JSON les quatre coûts par ordre croissant.',
            '[50015,100020,1050005,1100000]',
            [
              'Le départ est R1 et l’arrivée R5 : énumère les deux premiers pas possibles depuis R1.',
              'Les liaisons routeur–site coûtent 0 : additionne seulement les liaisons entre routeurs.'
            ],
            [
              'Depuis R2 : R1–R2–R5 coûte 100 000 + 1 000 000 = 1 100 000 ; R1–R2–R3–R4–R5 coûte 100 000 + 5 + 5 + 10 = 100 020.',
              'Depuis R3 : R1–R3–R2–R5 coûte 50 000 + 5 + 1 000 000 = 1 050 005 ; R1–R3–R4–R5 coûte 50 000 + 5 + 10 = 50 015.',
              'Par ordre croissant : 50 015 (R1–R3–R4–R5, le chemin retenu par OSPF), 100 020, 1 050 005 et 1 100 000.'
            ],
            'Écris les quatre chemins (suite de routeurs) et le calcul détaillé de leur coût.'
          ),
          a(
            '5c',
            'Compléter la table OSPF de R1',
            'Complète la table OSPF de R1 pour SiteB, SiteC et SiteD. Réponds en JSON [[suivant, coût total], …] dans cet ordre.',
            '[["R3",50005],["R3",50015],["R3",50005]]',
            [
              'Pour chaque destination, compare le chemin direct et les détours.',
              'Un chemin qui traverse plus de routeurs peut coûter beaucoup moins cher.'
            ],
            [
              'SiteB : R1–R2 coûte 100 000, alors que R1–R3–R2 coûte 50 000 + 5 = 50 005 ; suivant R3.',
              'SiteC : la question 5b donne 50 015 par R1–R3–R4–R5 ; suivant R3.',
              'SiteD : R1–R3–R4 coûte 50 000 + 5 = 50 005, moins que tout chemin par R2 ; table : SiteB R3 50 005, SiteC R3 50 015, SiteD R3 50 005.'
            ],
            'Recopie et complète la table OSPF du routeur R1 (destination, suivant, coût total du chemin).'
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Colorier les régions d’une carte',
        context: `But : attribuer une couleur à chaque région, deux régions voisines n’ayant jamais la même couleur.
Classe Region du sujet : __init__(self, nom_region) définit self.nom = nom_region, self.tab_voisines = [], self.tab_couleurs_disponibles = ['rouge', 'vert', 'bleu', 'jaune', 'orange', 'marron'] et self.couleur_attribuee = None.
Rappels : len(tab), tab.append(elt), tab.remove(elt) retire la première occurrence de elt et provoque une erreur si elt est absent.
Classe Pays : unique attribut tab_regions, tableau d’instances de Region dont tab_voisines est renseigné.
Méthode renvoie_max(self) de Pays (question 10) :
nb_voisines_max = -1
region_max = None
for reg in self.renvoie_tab_regions_non_coloriees():
    if reg.renvoie_nb_voisines() > nb_voisines_max:
        nb_voisines_max = reg.renvoie_nb_voisines()
        region_max = reg
return region_max
Adaptation pour les tests : une région est un dictionnaire {'nom', 'tab_voisines', 'tab_couleurs_disponibles', 'couleur_attribuee'} ; tab_voisines contient les noms des régions voisines et None est la couleur non attribuée. Un pays est une liste de tels dictionnaires.`,
        questions: [
          a(
            '1',
            'Nommer les éléments de la classe',
            'Associe nom, tab_voisines, tab_couleurs_disponibles et couleur_attribuee à l’un des termes objet, attribut, méthode ou classe. Réponds en JSON, dans cet ordre.',
            '["attribut","attribut","attribut","attribut"]',
            [
              'Regarde comment ces noms apparaissent dans __init__ : après quel préfixe ?',
              'Une méthode se définit avec def ; une classe avec class.'
            ],
            [
              'Les quatre noms apparaissent sous la forme self.nom = …, self.tab_voisines = …, etc.',
              'Ils stockent des données propres à chaque instance de Region, sans être appelés comme des fonctions.',
              'Ce sont donc quatre attributs de la classe Region.'
            ]
          ),
          a(
            '2',
            'Typer le paramètre',
            'Quel est le type Python du paramètre nom_region de __init__ ? Donne le nom du type.',
            'str',
            [
              'La docstring du constructeur l’indique entre parenthèses.',
              'Un nom de région est un texte.'
            ],
            [
              'Le commentaire du constructeur indique : param nom_region (str).',
              'La valeur est rangée dans self.nom, qui contient par exemple « Grand Est ».',
              'nom_region est donc une chaîne de caractères, de type str.'
            ],
            undefined,
            { accepted: ['chaîne de caractères', 'chaine de caractères', 'string'] }
          ),
          a(
            '3',
            'Créer une instance',
            'Écris l’instruction qui crée l’instance ge de Region pour la région « Grand Est ».',
            "ge = Region('Grand Est')",
            [
              'Une instance se crée en appelant le nom de la classe comme une fonction.',
              'self n’est jamais passé explicitement.'
            ],
            [
              'Appeler Region(...) exécute __init__ avec self désignant le nouvel objet.',
              'Le seul argument à fournir est nom_region, ici la chaîne « Grand Est ».',
              "L’instruction est ge = Region('Grand Est')."
            ],
            undefined,
            {
              accepted: [
                'ge = Region("Grand Est")',
                "ge=Region('Grand Est')",
                'ge=Region("Grand Est")'
              ]
            }
          ),
          p(
            '4',
            'Renvoyer la première couleur disponible',
            'Adaptation de la méthode renvoie_premiere_couleur_disponible : écris premiere_couleur(region) qui renvoie le premier élément de la liste des couleurs disponibles, supposée non vide.',
            'premiere_couleur',
            'region',
            `def premiere_couleur(region):
    return region['tab_couleurs_disponibles'][0]`,
            [
              [[region('Bretagne', [], ['rouge', 'vert'])], 'rouge'],
              [[region('Corse', [], ['bleu', 'jaune'])], 'bleu'],
              [[region('Normandie', [], ['marron'])], 'marron']
            ],
            [
              'La « première » couleur est celle d’un indice précis.',
              'On ne doit pas retirer la couleur, seulement la lire.'
            ],
            [
              'Les couleurs disponibles sont rangées dans un tableau ; son premier élément a l’indice 0.',
              "Dans la méthode, ce tableau est self.tab_couleurs_disponibles ; dans l’adaptation, region['tab_couleurs_disponibles'].",
              'Ligne 6 complétée : return self.tab_couleurs_disponibles[0].'
            ]
          ),
          p(
            '5',
            'Compter les voisines',
            'Adaptation de renvoie_nb_voisines : écris nb_voisines(region) qui renvoie le nombre de régions voisines.',
            'nb_voisines',
            'region',
            `def nb_voisines(region):
    return len(region['tab_voisines'])`,
            [
              [[region('Bretagne', ['Normandie', 'Pays de la Loire'])], 2],
              [[region('Corse', [])], 0],
              [[region('Centre-Val de Loire', ['A', 'B', 'C', 'D', 'E', 'F'])], 6]
            ],
            [
              'Une fonction rappelée dans le contexte donne la taille d’un tableau.',
              'Le nombre de couleurs disponibles n’est pas le nombre de voisines.'
            ],
            [
              'Les voisines sont stockées dans le tableau tab_voisines.',
              'len renvoie le nombre d’éléments d’un tableau, y compris 0 pour un tableau vide.',
              'Ligne 6 complétée : return len(self.tab_voisines).'
            ]
          ),
          p(
            '6',
            'Tester si une région est coloriée',
            'Adaptation de est_coloriee : écris est_coloriee(region) qui renvoie True si une couleur a été attribuée, False sinon.',
            'est_coloriee',
            'region',
            `def est_coloriee(region):
    return region['couleur_attribuee'] is not None`,
            [
              [[region('Bretagne', [])], false],
              [[region('Corse', [], couleurs, 'rouge')], true],
              [[region('Normandie', [], ['vert'], 'bleu')], true]
            ],
            [
              'Repère la valeur de couleur_attribuee tant qu’aucune couleur n’a été choisie.',
              'La liste des couleurs disponibles ne dit pas si la région est coloriée.'
            ],
            [
              'Au départ, couleur_attribuee vaut None.',
              'Dès qu’une couleur est attribuée, cet attribut contient une chaîne.',
              'Méthode complétée : return self.couleur_attribuee is not None (ou != None).'
            ]
          ),
          p(
            '7',
            'Retirer une couleur',
            'Adaptation de retire_couleur : écris retire_couleur(region, couleur) qui retire couleur des couleurs disponibles si elle y est, sans rien faire sinon. Pour les tests, renvoie ensuite la liste des couleurs disponibles.',
            'retire_couleur',
            'region, couleur',
            `def retire_couleur(region, couleur):
    if couleur in region['tab_couleurs_disponibles']:
        region['tab_couleurs_disponibles'].remove(couleur)
    return region['tab_couleurs_disponibles']`,
            [
              [
                [region('Bretagne', [], ['rouge', 'vert', 'bleu']), 'vert'],
                ['rouge', 'bleu']
              ],
              [
                [region('Corse', [], ['rouge', 'vert']), 'marron'],
                ['rouge', 'vert']
              ],
              [[region('Normandie', [], ['jaune']), 'jaune'], []]
            ],
            [
              'Relis le rappel sur remove : que se passe-t-il si l’élément est absent ?',
              'La méthode agit par effet de bord sur le tableau de l’objet.'
            ],
            [
              'remove provoque une erreur si la couleur est absente : il faut d’abord tester sa présence.',
              'Le test couleur in self.tab_couleurs_disponibles protège l’appel.',
              'Méthode complétée : if couleur in self.tab_couleurs_disponibles: self.tab_couleurs_disponibles.remove(couleur). Le return final n’existe que dans l’adaptation.'
            ]
          ),
          p(
            '8',
            'Reconnaître une voisine avec une boucle',
            'Adaptation de est_voisine : écris est_voisine(region, autre) qui renvoie True si autre (un dictionnaire de région) est une voisine de region, False sinon, en parcourant tab_voisines avec une boucle. Seules les clés utiles sont fournies.',
            'est_voisine',
            'region, autre',
            `def est_voisine(region, autre):
    for nom in region['tab_voisines']:
        if nom == autre['nom']:
            return True
    return False`,
            [
              [
                [
                  { nom: 'Bretagne', tab_voisines: ['Normandie', 'Pays de la Loire'] },
                  { nom: 'Pays de la Loire', tab_voisines: ['Bretagne'] }
                ],
                true
              ],
              [
                [
                  { nom: 'Bretagne', tab_voisines: ['Normandie', 'Pays de la Loire'] },
                  { nom: 'Corse', tab_voisines: [] }
                ],
                false
              ],
              [
                [
                  { nom: 'Corse', tab_voisines: [] },
                  { nom: 'Bretagne', tab_voisines: [] }
                ],
                false
              ]
            ],
            [
              'Compare chaque élément du tableau des voisines avec la région cherchée.',
              'Renvoyer False dès le premier élément différent arrête la recherche trop tôt.'
            ],
            [
              'On parcourt les voisines une à une ; si l’une est la région cherchée, on peut renvoyer True immédiatement.',
              'Ce n’est qu’après la boucle, une fois toutes les voisines examinées, qu’on sait que la réponse est False.',
              'Méthode complétée : for voisine in self.tab_voisines: if voisine == region: return True, puis return False après la boucle.'
            ]
          ),
          p(
            '9',
            'Lister les régions non coloriées',
            'Adaptation de renvoie_tab_regions_non_coloriees : écris non_coloriees(tab_regions) qui renvoie, dans l’ordre du pays, les noms des régions sans couleur attribuée.',
            'non_coloriees',
            'tab_regions',
            `def non_coloriees(tab_regions):
    resultat = []
    for reg in tab_regions:
        if reg['couleur_attribuee'] is None:
            resultat.append(reg['nom'])
    return resultat`,
            [
              [
                [[region('A', []), region('B', [], couleurs, 'rouge'), region('C', [])]],
                ['A', 'C']
              ],
              [[[region('A', [], couleurs, 'vert')]], []],
              [[[]], []]
            ],
            [
              'Construis un nouveau tableau en ajoutant les régions qui conviennent.',
              'La question 6 dit comment reconnaître une région coloriée.'
            ],
            [
              'On part d’un tableau vide qu’on remplit avec append.',
              'On parcourt self.tab_regions et on garde reg si not reg.est_coloriee().',
              'Méthode complétée : tab = [] ; for reg in self.tab_regions: if not reg.est_coloriee(): tab.append(reg) ; return tab. L’adaptation renvoie les noms pour faciliter les tests.'
            ]
          ),
          a(
            '10a',
            'Quand renvoie_max renvoie None',
            'Explique dans quel cas renvoie_max renvoie None. Contrôle : combien de régions non coloriées reste-t-il alors ?',
            '0',
            [
              'Regarde quand region_max est modifiée.',
              'Toute région, même sans voisine, a un nombre de voisines supérieur à -1.'
            ],
            [
              'region_max vaut None au départ et ne change que dans la boucle.',
              'Dès qu’une région non coloriée existe, son nombre de voisines (au moins 0) dépasse -1, donc region_max devient cette région.',
              'renvoie_max renvoie None seulement quand la boucle ne s’exécute pas : toutes les régions sont coloriées (0 région non coloriée).'
            ],
            'Explique, à partir des lignes 2 à 7, le seul cas où la méthode renvoie None.'
          ),
          a(
            '10b',
            'Caractériser la région renvoyée',
            'Indique les deux particularités de la région renvoyée. Contrôle (données fictives) : les régions non coloriées sont, dans l’ordre, P (2 voisines), Q (6), R (3) et S (6). Laquelle est renvoyée ?',
            'Q',
            [
              'Relis la liste parcourue par la boucle.',
              'La comparaison est stricte : que se passe-t-il en cas d’égalité ?'
            ],
            [
              'La boucle ne parcourt que les régions non coloriées : la région renvoyée n’a pas de couleur.',
              'region_max change seulement pour un nombre de voisines strictement plus grand : elle a le plus grand nombre de voisines, et en cas d’égalité c’est la première rencontrée.',
              'Avec P, Q, R, S : Q atteint 6, S n’a pas strictement plus ; la méthode renvoie Q, non coloriée et ayant le plus de voisines.'
            ],
            'Rédige les deux particularités de la région renvoyée par renvoie_max.'
          ),
          p(
            '11',
            'Colorier tout le pays',
            'Adaptation de colorie : écris colorie(tab_regions) qui applique l’algorithme du sujet (choisir la région non coloriée ayant le plus de voisines, lui attribuer sa première couleur disponible, retirer cette couleur des voisines, recommencer). Renvoie un dictionnaire nom → couleur attribuée. Tu peux écrire tes propres fonctions auxiliaires à l’intérieur.',
            'colorie',
            'tab_regions',
            `def colorie(tab_regions):
    par_nom = {r['nom']: r for r in tab_regions}
    def renvoie_max():
        nb_max = -1
        region_max = None
        for reg in tab_regions:
            if reg['couleur_attribuee'] is None and len(reg['tab_voisines']) > nb_max:
                nb_max = len(reg['tab_voisines'])
                region_max = reg
        return region_max
    region = renvoie_max()
    while region is not None:
        couleur = region['tab_couleurs_disponibles'][0]
        region['couleur_attribuee'] = couleur
        for nom in region['tab_voisines']:
            voisine = par_nom[nom]
            if couleur in voisine['tab_couleurs_disponibles']:
                voisine['tab_couleurs_disponibles'].remove(couleur)
        region = renvoie_max()
    return {r['nom']: r['couleur_attribuee'] for r in tab_regions}`,
            [
              [
                [
                  [
                    region('A', ['B', 'C']),
                    region('B', ['A', 'C']),
                    region('C', ['A', 'B', 'D']),
                    region('D', ['C'])
                  ]
                ],
                { A: 'vert', B: 'bleu', C: 'rouge', D: 'vert' }
              ],
              [[[region('X', [])]], { X: 'rouge' }],
              [
                [[region('X', ['Y']), region('Y', ['X', 'Z']), region('Z', ['Y'])]],
                { X: 'vert', Y: 'rouge', Z: 'vert' }
              ]
            ],
            [
              'Écris d’abord la boucle « tant que la région existe », puis son corps dans l’ordre de l’énoncé.',
              'Après avoir colorié une région, il faut récupérer à nouveau la région suivante, sinon la boucle ne s’arrête pas.'
            ],
            [
              'On initialise region = self.renvoie_max(), puis while region is not None.',
              'Dans la boucle : couleur = region.renvoie_premiere_couleur_disponible() ; region.couleur_attribuee = couleur ; pour chaque voisine de region.tab_voisines, voisine.retire_couleur(couleur) (qui ne fait rien si la couleur est absente).',
              'On termine le tour par region = self.renvoie_max() ; quand toutes les régions sont coloriées, renvoie_max renvoie None et la boucle s’arrête. L’adaptation retrouve les voisines par leur nom et renvoie les couleurs pour les tests.'
            ]
          )
        ]
      }
    ]
  },
  'annale-2023-metropole-j2': {
    title: 'Métropole 2023 jour 2 — les trois exercices',
    introduction:
      'Sujet intégral 23-NSIJ2ME1 (mardi 21 mars 2023) : protocoles RIP et OSPF sur l’ancien réseau ARPANET, base de données de vols spatiaux, puis arbre binaire de recherche et files de mots de passe.',
    prerequisites: [
      'Tables de routage RIP (sauts) et OSPF (somme des coûts).',
      'Clés, requêtes SQL avec COUNT, ORDER BY, INSERT et jointures.',
      'Arbres binaires de recherche, récursivité et file (FIFO).'
    ],
    adaptation:
      'Référence : 23-NSIJ2ME1, version officielle en caractères agrandis (19 pages, mêmes questions que la version de 10 pages) : exercice 1 pages 2–5, exercice 2 pages 6–11, exercice 3 pages 12–19. Les graphes sont transcrits en listes de liaisons. La méthode present de la classe ABR est adaptée en fonction sur un arbre de dictionnaires {valeur, sg, sd}, None représentant l’arbre vide. Les files sont des listes Python lues comme dans le sujet, de la queue (à gauche) vers la tête (à droite) ; les fonctions creer_file, est_vide, enfiler et defiler sont fournies, et un adaptateur tester_… renvoie aussi l’état final de la file. Les fonctions écrites dans une autre question sont à recopier depuis son propre travail. Les dessins et justifications disposent d’un brouillon sauvegardé et d’un contrôle ciblé.',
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
      'e2:2c',
      'e2:3a',
      'e2:3b',
      'e3:1',
      'e3:2',
      'e3:3',
      'e3:4',
      'e3:5a',
      'e3:5b',
      'e3:5c',
      'e3:6',
      'e3:7',
      'e3:8',
      'e3:9',
      'e3:10'
    ],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Protocoles de routage sur ARPANET',
        context: `ARPANET (partie ouest, 1971) est schématisé par huit routeurs A à H, chacun relié à un réseau du même nom.
Liaisons (figure 2) : G–H, G–E, G–B, G–A, E–F, F–A, B–A, A–D, D–C, C–H.
RIP minimise le nombre de sauts. Table de A : B 1, C 2, D 1, E 2, F 1, G 1, H 2.
Nouveau nœud Z (question 3), table de coûts : A 3, B 3, C 1, D 2, E 3, F 4, G 2, H 1.
OSPF minimise la somme des coûts. Coûts (figure 3) : G–H 100 ; G–E 1 ; G–B 1 ; G–A 10 ; E–F 1 ; F–A 1 ; B–A 10 ; A–D 10 ; D–C 10 ; C–H 10.`,
        questions: [
          a(
            '1',
            'Écrire les tables RIP de B et F',
            'Écris les tables de coûts (en sauts) des nœuds B et F. Réponds en JSON {"B": {destination: coût, …}, "F": {…}}.',
            '{"B":{"A":1,"C":3,"D":2,"E":2,"F":2,"G":1,"H":2},"F":{"A":1,"B":2,"C":3,"D":2,"E":1,"G":2,"H":3}}',
            [
              'Commence par les voisins directs (coût 1), puis les voisins de ces voisins.',
              'Pour chaque destination, garde le plus petit nombre de sauts, pas le premier chemin trouvé.'
            ],
            [
              'B est relié à A et G (coût 1) ; par eux il atteint D, F, E, H en 2 sauts, et C en 3 (B–A–D–C ou B–G–H–C).',
              'F est relié à A et E (coût 1) ; il atteint B, D, G en 2 sauts, puis C (F–A–D–C) et H (F–A–G–H ou F–E–G–H) en 3.',
              'Tables : B → A 1, C 3, D 2, E 2, F 2, G 1, H 2 ; F → A 1, B 2, C 3, D 2, E 1, G 2, H 3.'
            ],
            'Recopie les tables de coûts des nœuds B et F (destination, coût).'
          ),
          a(
            '2',
            'Tous les chemins RIP de F vers H',
            'Avec RIP, donne tous les chemins possibles d’un paquet de F vers H. Réponds en JSON, chaque chemin étant une liste de nœuds, les chemins rangés par ordre alphabétique de leur deuxième nœud.',
            '[["F","A","G","H"],["F","E","G","H"]]',
            [
              'Ta table de F donne le nombre minimal de sauts vers H.',
              'Plusieurs chemins peuvent avoir ce même nombre de sauts.'
            ],
            [
              'La table de F indique 3 sauts vers H : seuls les chemins de 3 liaisons sont retenus par RIP.',
              'Depuis F, on part vers A ou E ; G est voisin de A, de E et de H.',
              'Les deux chemins sont F–A–G–H et F–E–G–H ; F–A–D–C–H, avec 4 sauts, n’est pas choisi.'
            ]
          ),
          a(
            '3',
            'Placer le nœud Z',
            'Trace le réseau avec Z pour respecter sa table. Contrôle : donne en JSON, par ordre alphabétique, les nœuds directement reliés à Z.',
            '["C","H"]',
            [
              'Un coût de 1 désigne un voisin direct.',
              'Vérifie ensuite les autres coûts de la table avec tes liaisons.'
            ],
            [
              'La table de Z donne un coût 1 seulement vers C et H : Z est relié à ces deux nœuds.',
              'Vérification : D (Z–C–D) et G (Z–H–G) sont à 2 ; A, B, E à 3 ; F à 4 (Z–H–G–E–F).',
              'On ajoute donc les liaisons Z–C et Z–H au schéma, sans autre liaison.'
            ],
            'Décris ou dessine le réseau de la figure 2 complété par le nœud Z et ses liaisons, puis vérifie trois coûts de sa table.'
          ),
          a(
            '4',
            'Suivre OSPF de B à H',
            'Avec OSPF et les coûts de la figure 3, donne en justifiant le chemin d’un paquet de B vers H. Contrôle : la liste JSON des nœuds traversés.',
            '["B","G","E","F","A","D","C","H"]',
            [
              'Compare le coût total de plusieurs chemins : le plus court en nombre de liaisons n’est pas forcément le moins cher.',
              'Remarque les liaisons de coût 1 et la liaison de coût 100.'
            ],
            [
              'B–G–H coûte 1 + 100 = 101 et B–A–D–C–H coûte 10 + 10 + 10 + 10 = 40.',
              'En empruntant les liaisons de coût 1 : B–G–E–F–A coûte 4, puis A–D–C–H ajoute 30, soit 34 ; B–G–A–D–C–H coûte 41.',
              'Le chemin de coût minimal est B → G → E → F → A → D → C → H, de coût 34.'
            ],
            'Donne le chemin choisi par OSPF et justifie-le en comparant les coûts d’au moins trois chemins.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Les voyages dans l’espace en SQL',
        context: `Mots-clés utilisables : COUNT, FROM, INSERT, INTO, JOIN, ON, ORDER BY, SELECT, VALUES, WHERE. Clés primaires soulignées, # pour les clés étrangères.
Astronaute(id_astronaute, nom, prenom, nationalite, nb_vols) :
1 'PESQUET' 'Thomas' 'français' 2 ; 2 'AMSTRONG' 'Neil' 'américain' 8 ; 3 'MAURER' 'Mathias' 'allemand' 1 ; 4 'MCARTHUR' 'Megan' 'américain' 5.
Fusee(id_fusee, modele, constructeur, nb_places) :
1 'Falcon 9' 'SpaceX' 6 ; 2 'Starship' 'SpaceX' 100 ; 3 'Soyouz' 'TsSKB Progress' 2 ; 4 'SLS' 'Boeing' 6.
Equipe(id_vol, #id_astronaute) : (1,1) (1,2) (1,3) (2,1) (2,3) (3,1) (3,2) (3,4) (4,2) (4,4).
Vol(id_vol, #id_fusee, Date) : 1 1 '12/09/2022' ; 2 4 '25/10/2022' ; 3 3 '18/11/2022' ; 4 2 '23/12/2022'.
Exemples du sujet : SELECT COUNT(*) FROM Astronaute; renvoie 4. SELECT modele FROM Fusee ORDER BY modele; renvoie Falcon 9, SLS, Soyouz, Starship.
Schéma donné : Astronaute(id_astronaute : INT, nom : TEXT, prenom : TEXT, nationalite : TEXT, nb_vols : INT).`,
        questions: [
          a(
            '1a',
            'Définir une clé primaire',
            'Donne la définition d’une clé primaire. Contrôle : une clé primaire peut-elle avoir la même valeur dans deux lignes d’une table ? oui/non.',
            'non',
            [
              'Pense au rôle d’une clé : retrouver une ligne précise.',
              'Ne confonds pas avec une clé étrangère, dont les valeurs peuvent se répéter.'
            ],
            [
              'Une clé primaire est un attribut (ou un ensemble d’attributs) choisi pour identifier chaque enregistrement.',
              'Pour que l’identification soit sans ambiguïté, sa valeur doit être unique dans la relation.',
              'Deux lignes ne peuvent donc jamais partager la même clé primaire : la réponse est non.'
            ],
            'Rédige la définition d’une clé primaire en une ou deux phrases.'
          ),
          a(
            '1b',
            'Expliquer l’erreur d’insertion',
            "Explique pourquoi INSERT INTO Astronaute VALUES (3, 'HAIGNERE', 'Claudie', 'français', 3); provoque une erreur. Contrôle : donne le nom de l’astronaute qui empêche cette insertion.",
            'MAURER',
            [
              'Regarde la première valeur insérée et la clé primaire de la table.',
              'Le contenu des autres colonnes n’est pas en cause.'
            ],
            [
              'La première valeur, 3, est rangée dans id_astronaute, la clé primaire.',
              'La table contient déjà la ligne d’identifiant 3 : celle de MAURER Mathias.',
              'Insérer un second identifiant 3 violerait l’unicité de la clé primaire : le SGBD refuse la requête (contrainte d’intégrité de relation).'
            ],
            'Explique en une ou deux phrases la contrainte violée par cette requête.'
          ),
          a(
            '1c',
            'Écrire le schéma de Fusee',
            'Écris le schéma relationnel de Fusee avec le domaine de chaque attribut, sur le modèle de celui d’Astronaute. Contrôle : donne en JSON les domaines de id_fusee, modele, constructeur et nb_places.',
            '["INT","TEXT","TEXT","INT"]',
            [
              'Observe les valeurs de chaque colonne : nombres ou textes entre apostrophes ?',
              'Reprends les noms de domaines employés dans le schéma d’Astronaute.'
            ],
            [
              'id_fusee et nb_places contiennent des entiers : domaine INT.',
              'modele et constructeur contiennent des chaînes entre apostrophes : domaine TEXT.',
              'Schéma : Fusee (id_fusee : INT, modele : TEXT, constructeur : TEXT, nb_places : INT), avec id_fusee souligné comme clé primaire.'
            ],
            'Écris le schéma relationnel complet de Fusee, clé primaire signalée.'
          ),
          a(
            '2a',
            'Lire un comptage',
            "Quel résultat renvoie SELECT COUNT(*) FROM Fusee WHERE constructeur = 'SpaceX'; ? Donne un entier.",
            '2',
            [
              'Le filtre est appliqué avant le comptage.',
              'COUNT compte des lignes, pas des places.'
            ],
            [
              "WHERE constructeur = 'SpaceX' garde les lignes 1 (Falcon 9) et 2 (Starship).",
              'COUNT(*) compte ces lignes, sans regarder nb_places.',
              'Le résultat est une seule valeur : 2.'
            ]
          ),
          s(
            '2b',
            'Fusées d’au moins quatre places',
            'Écris une requête qui renvoie modele puis constructeur des fusées ayant au moins quatre places.',
            espace,
            'SELECT modele, constructeur FROM Fusee WHERE nb_places >= 4;',
            [
              ['Falcon 9', 'SpaceX'],
              ['Starship', 'SpaceX'],
              ['SLS', 'Boeing']
            ],
            [
              'Choisis d’abord les colonnes affichées, puis la condition sur une autre colonne.',
              '« Au moins quatre » inclut la valeur 4.'
            ],
            [
              'Les colonnes demandées sont modele et constructeur, dans la table Fusee.',
              'La condition porte sur nb_places : nb_places >= 4 garde Falcon 9, Starship et SLS, pas Soyouz.',
              'Requête : SELECT modele, constructeur FROM Fusee WHERE nb_places >= 4;'
            ]
          ),
          s(
            '2c',
            'Trier les astronautes',
            'Écris une requête qui renvoie nom puis prenom de tous les astronautes, dans l’ordre alphabétique du nom.',
            espace,
            'SELECT nom, prenom FROM Astronaute ORDER BY nom;',
            [
              ['AMSTRONG', 'Neil'],
              ['MAURER', 'Mathias'],
              ['MCARTHUR', 'Megan'],
              ['PESQUET', 'Thomas']
            ],
            [
              'Le sujet donne un exemple de tri avec ORDER BY.',
              'Le tri porte sur le nom, pas sur le prénom ni sur l’identifiant.'
            ],
            [
              'Aucune condition : toutes les lignes d’Astronaute sont gardées.',
              'SELECT nom, prenom fixe les deux colonnes et leur ordre.',
              'ORDER BY nom range les lignes par ordre alphabétique : SELECT nom, prenom FROM Astronaute ORDER BY nom;'
            ],
            { ordered: true }
          ),
          a(
            '3a',
            'Ajouter le cinquième vol',
            "Complète les trois requêtes INSERT qui ajoutent le vol 5 avec la fusée 'Soyouz' le 12/04/2023 et l’équipage PESQUET Thomas puis MCARTHUR Megan. Contrôle : donne en JSON la liste des trois tuples insérés, dans l’ordre des requêtes.",
            '[[5,3,"12/04/2023"],[5,1],[5,4]]',
            [
              'Chaque tuple suit l’ordre des colonnes de sa table ; remplace les noms par les identifiants.',
              'Un vol avec deux astronautes demande deux lignes dans la table d’association.'
            ],
            [
              "Le nouveau vol a l’identifiant 5 ; la fusée Soyouz a id_fusee 3 ; la date suit le format des autres vols : (5, 3, '12/04/2023').",
              'PESQUET a l’identifiant 1 et MCARTHUR l’identifiant 4 : la table Equipe reçoit (5, 1) puis (5, 4).',
              "Requêtes : INSERT INTO Vol VALUES (5, 3, '12/04/2023'); INSERT INTO Equipe VALUES (5, 1); INSERT INTO Equipe VALUES (5, 4);"
            ],
            'Recopie et complète les trois requêtes INSERT INTO … VALUES (…); du sujet.',
            { accepted: ['[[5,3,"12/04/2023"],[5,4],[5,1]]'] }
          ),
          s(
            '3b',
            'Retrouver l’équipage du 25/10/2022',
            "Écris une requête qui renvoie nom puis prenom des astronautes ayant décollé le '25/10/2022'.",
            espace,
            "SELECT Astronaute.nom, Astronaute.prenom FROM Astronaute JOIN Equipe ON Astronaute.id_astronaute = Equipe.id_astronaute JOIN Vol ON Equipe.id_vol = Vol.id_vol WHERE Vol.Date = '25/10/2022';",
            [
              ['PESQUET', 'Thomas'],
              ['MAURER', 'Mathias']
            ],
            [
              'Trouve le chemin entre la table qui contient la date et celle qui contient les noms.',
              'La table Equipe sert d’intermédiaire : deux jointures sont nécessaires.'
            ],
            [
              'Vol contient la date et id_vol ; Equipe associe id_vol à id_astronaute ; Astronaute contient nom et prenom.',
              'On joint Astronaute et Equipe sur id_astronaute, puis Equipe et Vol sur id_vol.',
              "On filtre WHERE Vol.Date = '25/10/2022' (vol 2) : SELECT Astronaute.nom, Astronaute.prenom FROM Astronaute JOIN Equipe ON Astronaute.id_astronaute = Equipe.id_astronaute JOIN Vol ON Equipe.id_vol = Vol.id_vol WHERE Vol.Date = '25/10/2022';"
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Arbre binaire de recherche et files de mots de passe',
        context: `Partie 1. Dans l’ABR, chaque valeur est une chaîne, strictement supérieure (ordre lexicographique) aux valeurs du sous-arbre gauche et strictement inférieure à celles du sous-arbre droit. Taille = nombre de nœuds ; hauteur = nombre de nœuds du plus long chemin de la racine à une feuille (1 pour un seul nœud, 0 pour l’arbre vide).
Figure 1 : racine 'dfifi' ; fils gauche 'annieji' (fils gauche 'aalice', fils droit 'celine') ; fils droit 'helene'.
Méthodes de la classe ABR : est_vide(), racine(), sg(), sd(). Méthode present à compléter :
def present(self, identifiant):
    if self.est_vide():
        return False
    elif self.racine() == identifiant:
        return ...
    elif self.racine() < identifiant:
        return self.sd(). ...
    else:
        return ...
Partie 2. Une file est représentée en ligne : tête à droite, queue à gauche. f1 = 'bac' 'nsi' '2023' 'file'.
Fonctions : creer_file(), est_vide(f), enfiler(f, e) ajoute e en queue, defiler(f) renvoie et retire la tête.
Fonction longueur(f) à compléter (lignes 4, 6, 7) :
def longueur(f):
    resultat = 0
    g = creer_file()
    while ... :
        elt = defiler(f)
        resultat = ...
        enfiler(... , ...)
    while not(est_vide(g)):
        enfiler(f, defiler(g))
    return resultat
Fonction est_valide (question 7) :
def est_valide(mot):
    if len(mot) < 8:
        return False
    for c in mot:
        if c in ['!', '#', '@', ';', ':']:
            return True
    return False
Exemples de ajouter_mot(f3, 'super') : 'bac' 'nsi' '2023' devient 'super' 'bac' 'nsi' ; 'test' 'info' devient 'super' 'test' 'info'.
Fonction mot_file(f, mdp) à compléter (lignes 7 et 8) :
def mot_file(f, mdp):
    g = creer_file()
    present = False
    while not(est_vide(f)):
        elt = defiler(f)
        enfiler(g, elt)
        if ...:
            present = ...
    while not(est_vide(g)):
        enfiler(f, defiler(g))
    return present
Adaptation : une file est une liste Python dans l’ordre du dessin (indice 0 = queue, dernier indice = tête) ; un arbre est None ou un dictionnaire {'valeur', 'sg', 'sd'}.`,
        questions: [
          a(
            '1',
            'Mesurer l’arbre',
            'Donne la taille et la hauteur de l’ABR de la figure 1, en JSON [taille, hauteur].',
            '[5,3]',
            [
              'Compte tous les nœuds, feuilles comprises.',
              'Avec la convention du sujet, la hauteur compte des nœuds, pas des arêtes.'
            ],
            [
              'Les nœuds sont dfifi, annieji, helene, aalice et celine : la taille vaut 5.',
              'Le plus long chemin de la racine à une feuille est dfifi → annieji → aalice (ou celine).',
              'Ce chemin contient 3 nœuds : la hauteur vaut 3, d’où [5, 3].'
            ]
          ),
          a(
            '2',
            'Insérer deux identifiants',
            "Recopie l’arbre après l’ajout de 'davidbg' puis 'papicoeur'. Contrôle : donne en JSON [[parent de davidbg, côté], [parent de papicoeur, côté]], le côté valant gauche ou droite.",
            '[["celine","droite"],["helene","droite"]]',
            [
              'Chaque insertion part de la racine et compare les chaînes lettre par lettre.',
              'Un nouvel identifiant devient toujours une feuille.'
            ],
            [
              "'davidbg' < 'dfifi' (a avant f en deuxième lettre) : à gauche ; 'davidbg' > 'annieji' : à droite ; 'davidbg' > 'celine' : à droite de celine.",
              "'papicoeur' > 'dfifi' : à droite ; 'papicoeur' > 'helene' : à droite de helene.",
              'davidbg devient le fils droit de celine et papicoeur le fils droit de helene.'
            ],
            'Dessine (ou décris nœud par nœud) l’arbre obtenu après les deux insertions.'
          ),
          a(
            '3',
            'Choisir le parcours',
            'Quel parcours donne les identifiants dans l’ordre lexicographique ? Réponds par la lettre : A largeur, B préfixe, C infixe, D suffixe.',
            'C',
            [
              'Dans un ABR, où sont les valeurs plus petites que la racine ?',
              'La racine doit apparaître après tout son sous-arbre gauche.'
            ],
            [
              'Toutes les valeurs du sous-arbre gauche précèdent la racine, toutes celles du droit la suivent.',
              'Il faut donc traiter le sous-arbre gauche, puis la racine, puis le sous-arbre droit, récursivement.',
              'C’est le parcours en profondeur infixe : réponse C (aalice, annieji, celine, dfifi, helene pour la figure 1).'
            ]
          ),
          p(
            '4',
            'Rechercher un identifiant',
            'Adaptation de la méthode present : écris present(arbre, identifiant) récursive, où arbre est None (vide) ou un dictionnaire {valeur, sg, sd}. Elle renvoie True si identifiant est dans l’arbre, False sinon, en n’explorant qu’un seul sous-arbre à chaque étape.',
            'present',
            'arbre, identifiant',
            `def present(arbre, identifiant):
    if arbre is None:
        return False
    elif arbre['valeur'] == identifiant:
        return True
    elif arbre['valeur'] < identifiant:
        return present(arbre['sd'], identifiant)
    else:
        return present(arbre['sg'], identifiant)`,
            [
              [[figure1, 'celine'], true],
              [[figure1, 'dfifi'], true],
              [[figure1, 'bob'], false],
              [[null, 'aalice'], false]
            ],
            [
              'Si la racine est plus petite que l’identifiant cherché, de quel côté peut-il se trouver ?',
              'Chaque cas doit renvoyer une valeur : un appel récursif sans return perd le résultat.'
            ],
            [
              'Si la racine est égale à l’identifiant, on l’a trouvé : ligne 5, return True.',
              'Si la racine est plus petite, l’identifiant ne peut être qu’à droite : ligne 7, return self.sd().present(identifiant).',
              'Sinon il ne peut être qu’à gauche : ligne 9, return self.sg().present(identifiant).'
            ]
          ),
          a(
            '5a',
            'Tester si f1 est vide',
            'Quel résultat renvoie est_vide(f1) ?',
            'False',
            ['Compte les éléments de f1.', 'La fonction renvoie un booléen.'],
            [
              'f1 contient quatre éléments : bac, nsi, 2023 et file.',
              'est_vide renvoie True seulement pour une file sans élément.',
              'est_vide(f1) renvoie donc False.'
            ]
          ),
          a(
            '5b',
            'Défiler f1',
            'Représente f1 après defiler(f1). Réponds en JSON, de gauche (queue) à droite (tête), comme dans le sujet.',
            '["bac","nsi","2023"]',
            [
              'Repère de quel côté se trouve la tête de la file.',
              'Une file est FIFO : on retire le plus ancien élément.'
            ],
            [
              'Dans la représentation du sujet, la tête est à droite : c’est l’élément file.',
              'defiler renvoie file et le retire ; les autres éléments ne bougent pas.',
              'f1 devient bac, nsi, 2023, avec 2023 en tête.'
            ]
          ),
          a(
            '5c',
            'Construire f2',
            "Représente f2 après f2 = creer_file() puis enfiler(f2, elt) pour elt dans ['castor', 'python', 'poule']. Réponds en JSON, de gauche (queue) à droite (tête).",
            '["poule","python","castor"]',
            [
              'enfiler ajoute du côté de la queue.',
              'Le premier élément enfilé sera le premier défilé.'
            ],
            [
              'castor, enfilé en premier, est en tête, donc tout à droite.',
              'python puis poule sont ajoutés successivement à gauche, côté queue.',
              'De gauche à droite, f2 contient poule, python, castor.'
            ]
          ),
          pf(
            '6',
            'Mesurer une file sans la perdre',
            'Écris longueur(f) qui renvoie le nombre d’éléments de f en n’utilisant que les fonctions de file fournies ; après l’appel, f doit retrouver son état d’origine. L’adaptateur tester_longueur renvoie [résultat, file après l’appel].',
            'longueur',
            'f',
            `def longueur(f):
    resultat = 0
    g = creer_file()
    while not est_vide(f):
        elt = defiler(f)
        resultat = resultat + 1
        enfiler(g, elt)
    while not est_vide(g):
        enfiler(f, defiler(g))
    return resultat`,
            `def tester_longueur(f, *autres):
    return [longueur(f), f]`,
            [
              [[['bac', 'nsi', '2023', 'file']], [4, ['bac', 'nsi', '2023', 'file']]],
              [[[]], [0, []]],
              [[['un']], [1, ['un']]]
            ],
            [
              'Pour compter, on retire les éléments un par un ; mais il faut les garder quelque part.',
              'La seconde boucle remet les éléments de g dans f : regarde ce qu’elle suppose sur le contenu de g.'
            ],
            [
              'La boucle continue tant que f n’est pas vide : ligne 4, while not(est_vide(f)):.',
              'Chaque élément retiré compte pour 1 : ligne 6, resultat = resultat + 1.',
              'Il est conservé dans g dans le même ordre : ligne 7, enfiler(g, elt) ; la boucle finale reconstruit f.'
            ]
          ),
          a(
            '7',
            'Choisir le mot de passe valide',
            "Parmi A 'best@', B 'paptap23' et C '2!@59fgds', recopie celui que est_valide accepte.",
            '2!@59fgds',
            [
              'Applique les deux tests dans l’ordre du code.',
              'Il faut au moins 8 caractères et au moins un caractère spécial de la liste.'
            ],
            [
              "'best@' n’a que 5 caractères : la ligne 3 renvoie False.",
              "'paptap23' a 8 caractères mais aucun des caractères ! # @ ; : : la boucle se termine et la ligne 7 renvoie False.",
              "'2!@59fgds' a 9 caractères et contient '!' : la fonction renvoie True. C'est la proposition C."
            ],
            undefined,
            { accepted: ["'2!@59fgds'", 'C'] }
          ),
          pf(
            '8',
            'Ajouter un mot de passe en gardant trois éléments',
            'Écris ajouter_mot(f, mdp) : f a au plus 3 éléments ; ajoute mdp et défile si nécessaire pour garder au plus trois éléments. Les fonctions de file sont fournies ; si tu veux utiliser longueur, recopie ta fonction de la question 6. L’adaptateur tester_ajouter_mot renvoie la file après l’appel.',
            'ajouter_mot',
            'f, mdp',
            `def longueur(f):
    resultat = 0
    g = creer_file()
    while not est_vide(f):
        resultat = resultat + 1
        enfiler(g, defiler(f))
    while not est_vide(g):
        enfiler(f, defiler(g))
    return resultat

def ajouter_mot(f, mdp):
    if longueur(f) == 3:
        defiler(f)
    enfiler(f, mdp)`,
            `def tester_ajouter_mot(f, *autres):
    ajouter_mot(f, *autres)
    return f`,
            [
              [
                [['bac', 'nsi', '2023'], 'super'],
                ['super', 'bac', 'nsi']
              ],
              [
                [['test', 'info'], 'super'],
                ['super', 'test', 'info']
              ],
              [[[], 'mdp#2023'], ['mdp#2023']]
            ],
            [
              'Le défilement n’est nécessaire que si la file est déjà pleine.',
              'defiler retire la tête, donc le mot de passe le plus ancien.'
            ],
            [
              'Si f contient déjà 3 éléments, on retire le plus ancien avec defiler(f).',
              'On ajoute ensuite le nouveau mot de passe en queue avec enfiler(f, mdp).',
              'Code : def ajouter_mot(f, mdp): if longueur(f) == 3: defiler(f) puis enfiler(f, mdp). Enfiler d’abord puis défiler si longueur(f) > 3 est aussi correct.'
            ]
          ),
          pf(
            '9',
            'Chercher un mot de passe dans la file',
            'Écris mot_file(f, mdp) qui renvoie True si mdp est un élément de f, False sinon ; f doit retrouver son état d’origine. Seules les lignes 7 et 8 du contexte sont à compléter. L’adaptateur tester_mot_file renvoie [résultat, file après l’appel].',
            'mot_file',
            'f, mdp',
            `def mot_file(f, mdp):
    g = creer_file()
    present = False
    while not(est_vide(f)):
        elt = defiler(f)
        enfiler(g, elt)
        if elt == mdp:
            present = True
    while not(est_vide(g)):
        enfiler(f, defiler(g))
    return present`,
            `def tester_mot_file(f, *autres):
    resultat = mot_file(f, *autres)
    return [resultat, f]`,
            [
              [
                [['a1!aaaaa', 'b2#bbbbb', 'c3@ccccc'], 'b2#bbbbb'],
                [true, ['a1!aaaaa', 'b2#bbbbb', 'c3@ccccc']]
              ],
              [
                [['a1!aaaaa', 'b2#bbbbb'], 'zzz'],
                [false, ['a1!aaaaa', 'b2#bbbbb']]
              ],
              [
                [[], 'x'],
                [false, []]
              ]
            ],
            [
              'Chaque élément défilé est comparé au mot de passe cherché.',
              'Ne renvoie pas le résultat dans la boucle : la file f doit d’abord être reconstruite.'
            ],
            [
              'Tous les éléments passent par elt, puis sont rangés dans g pour reconstruire f.',
              'Ligne 7 : if elt == mdp: détecte le mot de passe ; ligne 8 : present = True mémorise qu’on l’a trouvé.',
              'La boucle continue jusqu’au bout ; la seconde boucle remet les éléments dans f, puis on renvoie present.'
            ]
          ),
          pf(
            '10',
            'Modifier le mot de passe',
            'Écris modification(f, nv_mdp) : si nv_mdp est valide (question 7) et absent de la file f (question 9), elle l’ajoute à f comme à la question 8 et renvoie True ; sinon elle renvoie False sans modifier f. est_valide est fournie ; recopie tes fonctions mot_file, ajouter_mot (et longueur si besoin). L’adaptateur tester_modification renvoie [résultat, file après l’appel].',
            'modification',
            'f, nv_mdp',
            `def longueur(f):
    resultat = 0
    g = creer_file()
    while not est_vide(f):
        resultat = resultat + 1
        enfiler(g, defiler(f))
    while not est_vide(g):
        enfiler(f, defiler(g))
    return resultat

def ajouter_mot(f, mdp):
    if longueur(f) == 3:
        defiler(f)
    enfiler(f, mdp)

def mot_file(f, mdp):
    g = creer_file()
    present = False
    while not est_vide(f):
        elt = defiler(f)
        enfiler(g, elt)
        if elt == mdp:
            present = True
    while not est_vide(g):
        enfiler(f, defiler(g))
    return present

def modification(f, nv_mdp):
    if est_valide(nv_mdp) and not mot_file(f, nv_mdp):
        ajouter_mot(f, nv_mdp)
        return True
    return False`,
            `def tester_modification(f, *autres):
    resultat = modification(f, *autres)
    return [resultat, f]`,
            [
              [
                [['soleil;01', 'lune@2023', 'mars#4242'], 'nuage!777'],
                [true, ['nuage!777', 'soleil;01', 'lune@2023']]
              ],
              [
                [['soleil;01', 'lune@2023', 'mars#4242'], 'lune@2023'],
                [false, ['soleil;01', 'lune@2023', 'mars#4242']]
              ],
              [
                [['soleil;01'], 'courtmot'],
                [false, ['soleil;01']]
              ]
            ],
            [
              'Deux conditions doivent être vraies en même temps pour accepter le nouveau mot de passe.',
              'Dans le cas refusé, la file ne doit pas être modifiée.'
            ],
            [
              'La première exigence (question 7) se teste avec est_valide(nv_mdp).',
              'La seconde (question 9) demande que nv_mdp ne soit pas déjà stocké : not mot_file(f, nv_mdp).',
              'Code : if est_valide(nv_mdp) and not mot_file(f, nv_mdp): ajouter_mot(f, nv_mdp) puis return True ; sinon return False.'
            ],
            estValide
          )
        ]
      }
    ]
  }
};

// Sujets Métropole 2024 complets (jour 1 et jour 2) : voir le contrat dans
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
function p(
  question,
  title,
  prompt,
  name,
  starter,
  solution,
  cases,
  hints,
  resolution,
  extras = {}
) {
  return python(title, prompt, name, starter, solution, cases, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1],
    ...extras
  });
}
function s(question, title, prompt, setup, solution, expected, hints, resolution, extras = {}) {
  return sql(title, prompt, setup, solution, expected, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1],
    ...extras
  });
}
// Les résultats flottants sont comparés avec une tolérance.
const approx = (cases, tolerance = 1e-9) => ({
  tests: cases.map(([args, expected]) => ({ args, expected, tolerance }))
});
const refs = (section, count) => Array.from({ length: count }, (_, i) => `${section}:${i + 1}`);

// ───────────────────────── Jour 1 : 24-NSIJ1ME1 ─────────────────────────
const croisieres = `CREATE TABLE villes(nom TEXT PRIMARY KEY,latitude REAL,longitude REAL);
CREATE TABLE clients(id_client INTEGER PRIMARY KEY,nom TEXT,prenom TEXT,date_naissance TEXT,pays TEXT);
CREATE TABLE croisieres(nom TEXT PRIMARY KEY,escale_1 TEXT REFERENCES villes(nom),escale_2 TEXT REFERENCES villes(nom),escale_3 TEXT REFERENCES villes(nom),escale_4 TEXT REFERENCES villes(nom));
CREATE TABLE reservations(id_reservation INTEGER PRIMARY KEY,id_client INTEGER REFERENCES clients(id_client),nom_croisiere TEXT REFERENCES croisieres(nom));
INSERT INTO villes VALUES('Marseille',43.30,5.37),('Gênes',44.41,8.93),('Naples',40.85,14.27),('Palerme',38.12,13.36),('Barcelone',41.39,2.17),('Puerto saibo',10.0,-70.0),('Puerto kifecho',11.0,-71.0),('Puerto kifebo',12.0,-72.0),('Puerto repo',13.0,-73.0);
INSERT INTO croisieres VALUES('Croisière Piano','Marseille','Gênes','Naples','Palerme'),('Croisière Azur','Barcelone','Marseille','Gênes','Naples'),('Croisière Puerto','Puerto saibo','Puerto kifecho','Puerto kifebo','Puerto repo');
INSERT INTO clients VALUES(1243,'Barc','Jean','1972/06/29','Allemagne'),(1244,'Barc','Jean','1980/02/11','France'),(1245,'Barc','Jean','1972/06/30','Allemagne'),(1500,'Martin','Léa','1990/03/15','France'),(1501,'Schmidt','Anna','1965/11/02','Allemagne'),(1502,'Rossi','Marco','2001/07/30','Italie');
INSERT INTO reservations VALUES(20450,1243,'Croisière Azur'),(20451,1244,'Croisière Piano'),(20452,1243,'Croisière Piano'),(20456,1501,'Croisière Azur'),(20460,1502,'Croisière Puerto'),(20461,1500,'Croisière Azur'),(20470,1245,'Croisière Azur');`;

const chienClass = `class Chien:
    def __init__(self, id_chien, nom, role, id_prop):
        self.id_chien = id_chien
        self.nom = nom
        self.role = role
        self.id_proprietaire = id_prop
`;
const convertCode = `def convert(chaine):
    heure_dec = int(chaine[0]) + int(chaine[2] + chaine[3])/60
    return heure_dec
`;
const noeudClass = `class Noeud:
    def __init__(self, equipe, gauche = None, droit = None):
        self.racine = equipe
        self.gauche = gauche
        self.droit = droit
`;
const inserer = (line6, line8, line13) => `${convertCode}
class Equipe:
    def __init__(self, nom_equipe, temps_etape):
        self.nom_equipe = nom_equipe
        self.temps_etape = temps_etape

${noeudClass}
def inserer(arb, eq):
    if convert(eq.temps_etape) < convert(arb.racine.temps_etape):
        if arb.gauche is None:
            arb.gauche = ${line6}
        else:
            inserer(${line8}, eq)
    else:
        if arb.droit is None:
            arb.droit = Noeud(eq)
        else:
            ${line13}

# Adaptateur de test : construit l’ABR puis le décrit en listes [nom, gauche, droit].
def decrire(arb):
    if arb is None:
        return None
    return [arb.racine.nom_equipe, decrire(arb.gauche), decrire(arb.droit)]

def tester(equipes):
    a = Noeud(Equipe(*equipes[0]))
    for nom, temps in equipes[1:]:
        inserer(a, Equipe(nom, temps))
    return decrire(a)
`;
const gagnante = (line3, line5) => `class Equipe:
    def __init__(self, nom_equipe):
        self.nom_equipe = nom_equipe

${noeudClass}
def est_gagnante(arbre):
    if arbre.gauche == None:
        return ${line3}
    else:
        return ${line5}

# Adaptateur de test : l’arbre est décrit par des listes [nom, gauche, droit].
def construire(desc):
    if desc is None:
        return None
    return Noeud(Equipe(desc[0]), construire(desc[1]), construire(desc[2]))

def tester(desc):
    return est_gagnante(construire(desc))
`;
const rechercherCode = (body) => `class Equipe:
    def __init__(self, nom_equipe, temps_total):
        self.nom_equipe = nom_equipe
        self.temps_total = temps_total

${noeudClass}
def rechercher(arbre, equipe):
${body}

# Adaptateur de test : l’arbre est décrit par des listes [nom, temps_total, gauche, droit].
# Une équipe présente est l’objet même de l’arbre ; une équipe absente est un nouvel objet.
def construire(desc, index):
    if desc is None:
        return None
    eq = Equipe(desc[0], desc[1])
    index[desc[0]] = eq
    return Noeud(eq, construire(desc[2], index), construire(desc[3], index))

def tester(desc, nom, temps):
    index = {}
    arbre = construire(desc, index)
    equipe = index.get(nom, Equipe(nom, temps))
    return rechercher(arbre, equipe)
`;
const arbreTest = ['A', 30, ['B', 20, null, null], ['C', 40, ['D', 35, null, null], null]];
const arbreEgal = ['A', 10, null, ['B', 10, null, null]];

// ───────────────────────── Jour 2 : 24-NSIJ2ME1 ─────────────────────────
const cdBase = `CREATE TABLE Artiste(Nom_artiste TEXT PRIMARY KEY NOT NULL,Pays TEXT,Style TEXT);
CREATE TABLE CD(id_album INTEGER PRIMARY KEY AUTOINCREMENT,Titre_album TEXT,Nom_artiste TEXT REFERENCES Artiste(Nom_artiste),Annee INTEGER);
CREATE TABLE Rangement(id_album INTEGER PRIMARY KEY NOT NULL REFERENCES CD(id_album),Numero_etagere INTEGER);
INSERT INTO Artiste VALUES('Nightwish','Finlande','Metal'),('Foo Fighters','Etats-Unis','Rock'),('Metallica','Etats-Unis','Metal'),('Iron Maiden','Royaume-Uni','Metal'),('Eminem','Etats-Unis','Rap'),('The Rasmus','Finlande','Rock');
INSERT INTO CD VALUES(1,'Master of Puppets','Metallica',1986),(2,'The Marshall Mathers LP','Eminem',2000),(3,'Wasting Light','Foo Fighters',2011),(4,'Wishmaster','Nightwish',2001),(5,'Dead Letters','The Rasmus',2003),(6,'Somewhere in Time','Iron Maiden',1986);
INSERT INTO Rangement VALUES(1,2),(2,1),(3,1),(4,3),(5,3),(6,2);`;
const cdEtendu = `${cdBase}
INSERT INTO CD VALUES(7,'Ride the Lightning','Metallica',1984),(8,'Once','Nightwish',2004);
INSERT INTO Rangement VALUES(7,1),(8,3);`;

const marchandiseSimple = `class Marchandise:
    def __init__(self, p, v):
        self.prix = p
        self.volume = v
`;
const ratioACopier = `${marchandiseSimple}
    def ratio(self) -> float:
        pass  # recopie ici ta méthode de la question 3
`;
const ratioSolution = `${marchandiseSimple}
    def ratio(self) -> float:
        return self.prix / self.volume
`;
const triSolution = `def tri(tab: list) -> None:
    n = len(tab)
    for i in range(1, n):
        marchandise = tab[i]
        j = i-1
        while j >= 0 and marchandise.ratio() > tab[j].ratio():
            tab[j+1] = tab[j]
            j = j-1
        tab[j+1] = marchandise
`;
const adaptateurCharge = (call) => `
# Adaptateur de test : les marchandises sont données par des couples [prix, volume].
def tester(couples, volume):
    tab = [Marchandise(prix, vol) for prix, vol in couples]
    resultat = ${call}
    return [[m.prix, m.volume] for m in resultat]
`;

const pisteClasses = (setCouleur) => `class Piste:
    def __init__(self, nom, denivele, longueur):
        self.nom = nom
        self.denivele = denivele   # en mètres
        self.longueur = longueur   # en kilomètres
        self.couleur = ''
        self.ouverte = True

    def get_nom(self):
        return self.nom

    def get_longueur(self):
        return self.longueur

    def set_couleur(self):
${setCouleur}

    def get_couleur(self):
        return self.couleur

class Domaine:
    def __init__(self, a):
        self.nom = a
        self.pistes = []

    def ajouter_piste(self, nom_piste, denivele, longueur):
        self.pistes.append(Piste(nom_piste, denivele, longueur))

    def get_pistes(self):
        return self.pistes
`;
const sansCouleur = '        pass  # question 2, non nécessaire ici';
const domaineCouleurs = (call) => `
# Adaptateur de test : chaque piste est donnée par [nom, couleur] déjà attribuée.
def tester(pistes${call.includes('couleur)') ? ', couleur' : ''}):
    d = Domaine('Test')
    for nom, coul in pistes:
        d.ajouter_piste(nom, 0, 1.0)
        d.get_pistes()[-1].couleur = coul
    ${call}
`;
const lievreBlanc = `lievre_blanc = Domaine("Le Lièvre Blanc")
lievre_blanc.ajouter_piste('Aveyrole', 62, 9.2)
lievre_blanc.ajouter_piste('Verneys', 10, 2.5)
lievre_blanc.ajouter_piste('Vincendières', 45, 3)
lievre_blanc.ajouter_piste('Ribon', 70, 6.1)
lievre_blanc.ajouter_piste('Esseillon', 8, 1.8)
lievre_blanc.ajouter_piste('Petit Bonheur', 310, 4.6)
lievre_blanc.ajouter_piste('Aigle Royal', 85, 10.1)
lievre_blanc.ajouter_piste('Château enneigé', 54, 10.7)
lievre_blanc.ajouter_piste('Sallanches', 78, 12.7)
lievre_blanc.ajouter_piste('Forêt', 145, 2.6)
lievre_blanc.ajouter_piste('Hermine', 27, 7.5)
lievre_blanc.ajouter_piste('Rois mages', 42, 5.5)
lievre_blanc.ajouter_piste('Diablotin', 76, 6.8)
lievre_blanc.ajouter_piste('Duvallon', 200, 3.4)
`;
const domaine = {
  A: { G: 7.5, H: 6.8 },
  B: { C: 3.0, D: 9.2, E: 1.8, F: 4.6 },
  C: { B: 3.0, D: 2.5, E: 6.1, G: 10.7 },
  D: { B: 9.2, C: 2.5 },
  E: { B: 1.8, C: 6.1, F: 10.1, G: 12.7 },
  F: { B: 4.6, E: 10.1, G: 2.6, H: 3.4 },
  G: { A: 7.5, C: 10.7, E: 12.7, F: 2.6, H: 5.5 },
  H: { A: 6.8, F: 3.4, G: 5.5 }
};
const carre = {
  A: { B: 1, C: 1 },
  B: { A: 1, C: 1, D: 1 },
  C: { A: 1, B: 1, D: 1 },
  D: { B: 1, C: 1 }
};
const ligne = { X: { Y: 2 }, Y: { X: 2, Z: 3 }, Z: { Y: 3 } };
const detour = { S: { T: 5, U: 1 }, T: { S: 5, V: 1 }, U: { S: 1, V: 2 }, V: { T: 1, U: 2 } };
const voisinsSolution = `def voisins(G, s):
    return list(G[s].keys())
`;
const longueurSolution = `def longueur_chemin(G, chemin):
    precedent = chemin[0]
    longueur = 0
    for i in range(1, len(chemin)):
        longueur = longueur + G[precedent][chemin[i]]
        precedent = chemin[i]
    return longueur
`;
const parcoursDonne = `# Fonction donnée ; adaptation : lst_chemins=None remplace la liste par défaut partagée.
def parcours(G, depart, chemin = [], lst_chemins = None):
    if lst_chemins is None:
        lst_chemins = []
    if chemin == []:
        chemin = [depart]
    for sommet in voisins(G, depart):
        if sommet not in chemin:
            lst_chemins.append(chemin + [sommet])
            parcours(G, sommet, chemin + [sommet], lst_chemins)
    return lst_chemins
`;
const depArrSolution = `def parcours_dep_arr(G, depart, arrivee):
    liste = parcours(G, depart)
    resultat = []
    for chemin in liste:
        if chemin[-1] == arrivee and chemin not in resultat:
            resultat.append(chemin)
    return resultat
`;

export default {
  'annale-2024-ecrit-sites': {
    title: 'Métropole 2024 jour 1 — les trois exercices',
    introduction:
      'Sujet intégral 24-NSIJ1ME1 (19 juin 2024) : popularité de sites Web dans un graphe, réseau et base de réservations de croisières, puis course de chiens de traîneaux avec objets et arbres binaires de recherche.',
    prerequisites: [
      'Programmation objet : attributs, méthodes, instanciation.',
      'Graphes orientés pondérés, file et parcours en largeur ; routage RIP et OSPF.',
      'Requêtes SQL avec jointure et mise à jour ; ABR, récursivité et suppression de nœud.'
    ],
    adaptation:
      'Référence : 24-NSIJ1ME1, 15 pages ; exercice 1 pages 2–5, exercice 2 pages 6–8, exercice 3 pages 9–15. Exercice 1 : le code donne un poids 3 à l’arc site1→site5 alors que la figure indique 2 ; l’atelier suit le code. Les questions 4 et 5 reprennent les ateliers de l’ancien extrait ; lePlusPopulaire est testée sur des objets réduits (nom, popularité). Exercice 2 : le schéma annonce nom_croisiere en INT alors qu’il référence un nom texte ; la base d’essai utilise TEXT et contient des clients, villes et réservations fictifs. Exercice 3 : les méthodes sont testées par de petits adaptateurs (tester, decrire, construire) qui créent les objets et décrivent les arbres en listes [nom, gauche, droit] ; pour rechercher, chaque équipe porte un attribut temps_total (cumul calculé à la question 7). Dessins, explications et justifications ont un brouillon sauvegardé et un contrôle court ciblé.',
    inventory: [...refs('e1', 11), ...refs('e2', 10), ...refs('e3', 14)],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Popularité de sites Web',
        context: `Graphe orienté pondéré : le poids d’un arc est le nombre de liens hypertextes d’un site vers un autre.
Classe Site : __init__(self, nom) crée nom, predecesseurs = [], successeurs = [], popularite = 0 et couleur = 'blanche' ; la méthode calculPopularite(self) est à écrire.
Description du graphe (code du sujet) :
1  # Description du graphe
2  s1, s2, s3, s4, s5 = Site('site1'), Site('site2'), Site('site3'), Site('site4'), Site('site5')
3  s1.successeurs   = [(s3,3), (s4,1), (s5,3)]
4  s2.successeurs   = [(s1,4), (s3,5), (s4,2)]
5  s3.successeurs   = [(s5,3)]
6  s4.successeurs   = [(s1,2), (s5,6)]
7  s5.successeurs   = [(s3,4)]
8  s1.predecesseurs = [(s2,4), (s4,2)]
9  s2.predecesseurs = []
10 s3.predecesseurs = [(s1,3), (s2,5), (s5,4)]
11 s4.predecesseurs = ...
12 s5.predecesseurs = ...
Remarque : la figure du sujet indique 2 pour l’arc site1→site5, la ligne 3 indique 3 ; on suit le code.
La popularité d’un site est le nombre total de liens qui pointent vers lui (exemple : site4 a une popularité de 3).

parcoursGraphe(sommetDepart) : parcours = [] ; sommetDepart.couleur = 'noire' ; listeS = [sommetDepart] ; tant que listeS n’est pas vide : site = listeS.pop(0), site.calculPopularite(), parcours.append(site), puis pour chaque successeur de site.successeurs dont successeur[0].couleur vaut 'blanche' : le colorier en 'noire' et faire listeS.append(successeur[0]). On renvoie parcours.

lePlusPopulaire(listeSites) (liste non vide d’objets Site) :
1 def lePlusPopulaire(listeSites):
2     maxPopularite = 0
3     siteLePlusPopulaire=listeSites[0]
4     for site in listeSites:
5         if site.popularite > maxPopularite:
6             ...
7             ...
8     return siteLePlusPopulaire`,
        questions: [
          a(
            '1',
            'Lire une liste vide',
            'Explique la ligne 9 : s2.predecesseurs = []. Contrôle : combien de sites contiennent au moins un lien vers site2 ? Donne un entier.',
            '0',
            [
              'Un prédécesseur de site2 est un site dont un arc arrive sur site2.',
              'Une liste vide ne signifie pas que site2 n’a aucun lien : regarde aussi ses successeurs.'
            ],
            [
              'L’attribut predecesseurs liste les couples (site, poids) des sites qui pointent vers l’objet.',
              'Dans le graphe, aucune flèche n’arrive sur site2 : ses trois arcs partent vers site1, site3 et site4.',
              'La ligne 9 indique donc qu’aucun site ne cite site2 : sa liste de prédécesseurs est vide, et sa popularité vaudra 0.'
            ],
            'Explique en une ou deux phrases ce que signifie la ligne 9 pour le site site2 dans le graphe.'
          ),
          a(
            '2',
            'Compléter les prédécesseurs',
            'Complète les lignes 11 et 12. Contrôle : donne en JSON un objet {"s4": …, "s5": …} dont chaque valeur est la liste des couples [nom, poids], rangés par numéro de site croissant (poids du code pour site1→site5).',
            '{"s4":[["s1",1],["s2",2]],"s5":[["s1",3],["s3",3],["s4",6]]}',
            [
              'Cherche, dans les lignes 3 à 7, tous les couples dont le premier élément est s4, puis s5.',
              'Le poids d’un prédécesseur est celui de l’arc qui arrive : il se lit dans la liste du site de départ.'
            ],
            [
              's4 apparaît dans s1.successeurs avec le poids 1 et dans s2.successeurs avec le poids 2.',
              's5 apparaît dans s1.successeurs (3), s3.successeurs (3) et s4.successeurs (6).',
              'Ligne 11 : s4.predecesseurs = [(s1,1), (s2,2)] ; ligne 12 : s5.predecesseurs = [(s1,3), (s3,3), (s4,6)]. On vérifie la cohérence : la popularité de site4 vaut bien 1 + 2 = 3.'
            ],
            'Recopie et complète les lignes 11 et 12 en Python, avec les objets s1… et les poids.'
          ),
          a(
            '3',
            'Évaluer une double indexation',
            'Que vaut l’expression s2.successeurs[1][1] ? Donne un entier.',
            '5',
            [
              'Évalue de gauche à droite : d’abord s2.successeurs[1], puis l’indice suivant.',
              'Les indices Python commencent à 0, pour la liste comme pour le couple.'
            ],
            [
              's2.successeurs vaut [(s1,4), (s3,5), (s4,2)].',
              'L’indice 1 désigne le deuxième couple, (s3,5).',
              'Dans ce couple, l’indice 1 désigne le poids : l’expression vaut 5, le nombre de liens de site2 vers site3.'
            ],
            'Explique la valeur obtenue en détaillant les deux indexations et ce que représente le résultat.'
          ),
          { question: '4', reuse: 0 },
          { question: '5', reuse: 1 },
          a(
            '6',
            'Reconnaître la structure',
            'listeS n’est manipulée que par listeS.append(sommet) et listeS.pop(0). Quelle structure de données est ainsi réalisée ? Un seul mot.',
            'file',
            [
              'Demande-toi quel élément sort en premier : le plus ancien ou le plus récent ?',
              'pop() sans argument et pop(0) ne retirent pas le même élément.'
            ],
            [
              'append ajoute un élément à la fin de la liste.',
              'pop(0) retire l’élément situé au début, c’est-à-dire le plus anciennement ajouté.',
              'Premier entré, premier sorti (FIFO) : c’est une file.'
            ]
          ),
          a(
            '7',
            'Nommer le parcours',
            'Complète : parcoursGraphe réalise un parcours en … (un mot).',
            'largeur',
            [
              'La structure de la question 6 décide de l’ordre de visite.',
              'Une pile donnerait l’autre parcours classique.'
            ],
            [
              'Avec une file, tous les successeurs du départ sont traités avant leurs propres successeurs.',
              'On explore donc le graphe niveau par niveau, par distance croissante au départ.',
              'C’est un parcours en largeur (BFS).'
            ]
          ),
          a(
            '8',
            'Dérouler le parcours',
            'Quelle liste renvoie parcoursGraphe(s1) ? Donne en JSON la liste des noms de variables des objets, par exemple ["s2"].',
            '["s1","s3","s4","s5"]',
            [
              'Tiens deux colonnes : contenu de listeS et contenu de parcours.',
              'Un site déjà colorié en noir n’est plus ajouté à la file.'
            ],
            [
              's1 est retiré et ajouté au parcours ; ses successeurs blancs s3, s4, s5 sont coloriés et enfilés dans cet ordre.',
              's3 puis s4 puis s5 sont retirés ; leurs successeurs (s5, s1, s5, s3) sont déjà noirs.',
              'La fonction renvoie [s1, s3, s4, s5]. s2 n’est jamais atteint : aucun arc n’y mène.'
            ]
          ),
          p(
            '9',
            'Mémoriser le maximum',
            'Complète les lignes 6 et 7 de lePlusPopulaire. Adaptation : la classe Site est réduite à nom et popularite ; tester construit les objets et renvoie le nom du site trouvé.',
            'tester',
            `class Site:
    def __init__(self, nom, popularite):
        self.nom = nom
        self.popularite = popularite

def lePlusPopulaire(listeSites):
    maxPopularite = 0
    siteLePlusPopulaire=listeSites[0]
    for site in listeSites:
        if site.popularite > maxPopularite:
            ...
            ...
    return siteLePlusPopulaire

# Adaptateur de test : couples [nom, popularite]
def tester(couples):
    return lePlusPopulaire([Site(nom, pop) for nom, pop in couples]).nom
`,
            `class Site:
    def __init__(self, nom, popularite):
        self.nom = nom
        self.popularite = popularite

def lePlusPopulaire(listeSites):
    maxPopularite = 0
    siteLePlusPopulaire=listeSites[0]
    for site in listeSites:
        if site.popularite > maxPopularite:
            maxPopularite = site.popularite
            siteLePlusPopulaire = site
    return siteLePlusPopulaire

def tester(couples):
    return lePlusPopulaire([Site(nom, pop) for nom, pop in couples]).nom
`,
            [
              [
                [
                  [
                    ['a', 3],
                    ['b', 7],
                    ['c', 5]
                  ]
                ],
                'b'
              ],
              [
                [
                  [
                    ['a', 4],
                    ['b', 4]
                  ]
                ],
                'a'
              ],
              [
                [
                  [
                    ['x', 0],
                    ['y', 0]
                  ]
                ],
                'x'
              ]
            ],
            [
              'Deux informations doivent être mises à jour ensemble quand on trouve mieux.',
              'Si seul le site change, la comparaison suivante se fait encore avec l’ancien maximum.'
            ],
            [
              'Lorsque site.popularite dépasse strictement le maximum connu, ce site devient le meilleur candidat.',
              'Ligne 6 : maxPopularite = site.popularite, pour que les comparaisons suivantes utilisent la nouvelle référence.',
              'Ligne 7 : siteLePlusPopulaire = site. Avec la comparaison stricte, en cas d’égalité le premier site rencontré est conservé.'
            ]
          ),
          a(
            '10',
            'Combiner les deux fonctions',
            'Que renvoie lePlusPopulaire(parcoursGraphe(s1)).nom ? Donne la chaîne sans guillemets.',
            'site3',
            [
              'parcoursGraphe calcule la popularité de chaque site visité, dans l’ordre de visite.',
              'Pense à ce que fait la comparaison stricte quand deux sites ont la même popularité.'
            ],
            [
              'Le parcours visite s1, s3, s4, s5 ; leurs popularités sont 4+2=6, 3+5+4=12, 1+2=3 et 3+3+6=12.',
              'lePlusPopulaire retient s1 (6) puis s3 (12) ; s4 (3) ne dépasse pas, s5 (12) n’est pas strictement supérieur.',
              "Le site renvoyé est s3, dont le nom est 'site3' (avec le poids 2 de la figure, s5 vaudrait 11 et le résultat serait le même)."
            ]
          ),
          a(
            '11',
            'Passer à des milliers de sites',
            'Après ta justification, contrôle : le temps de calcul de ces fonctions reste-t-il raisonnable pour quelques milliers de sites ? oui/non.',
            'oui',
            [
              'Compte combien de fois chaque site et chaque arc sont traités pendant le parcours.',
              'Distingue le coût en temps et ce que le parcours atteint réellement.'
            ],
            [
              'Chaque site est enfilé une seule fois grâce à la couleur, et chaque arc est examiné une fois : le parcours est linéaire en sites + arcs ; lePlusPopulaire est linéaire en sites.',
              'Pour quelques milliers de sites, cela représente au plus quelques millions d’opérations élémentaires, ce qui reste rapide (pop(0) coûte un décalage de la liste, mais le total reste acceptable ; une vraie file l’éviterait).',
              'Oui, le code est adapté en temps. Limite à signaler : partant de s1, il ne visite que les sites accessibles (site2 n’est jamais traité) ; il faut lancer le parcours depuis chaque site encore blanc pour tous les traiter.'
            ],
            'Justifie si ce code est adapté à quelques milliers de sites : coût du parcours et de la recherche du maximum, et sites éventuellement oubliés.'
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Routage et base de croisières',
        context: `Base de l’agence (clé primaire soulignée dans le sujet, clé étrangère précédée de #) :
clients(id_client, nom, prenom, date_naissance, pays)
reservations(id_reservation, #id_client, #nom_croisiere)
croisieres(nom, #escale_1, #escale_2, #escale_3, #escale_4)
villes(nom, latitude, longitude)
Chaque croisière a un nom unique et passe par quatre escales qui sont des villes au nom unique.

Réseau (partie A), liaisons et coûts :
Prestataire–A ; A–D 1 ; A–E 10 ; D–E 1 ; D–F 0,1 ; E–G 0,01 ; F–G 0,1 ; F–H 0,1 ; E–B 10 ; G–I 1 ; H–I 1 ; H–C 2 ; B–I 0,01 ; I–C 0,1 ; Bureau 1–B ; Bureau 2–C.
RIP minimise le nombre de routeurs traversés ; OSPF minimise la somme des coûts.

Les ateliers SQL utilisent une base d’essai fictive : villes (dont les quatre « Puerto »), croisières Piano, Azur et Puerto, six clients (dont trois Jean Barc) et des réservations.`,
        questions: [
          a(
            '1',
            'Services d’un SGBD',
            'Parmi A : persistance des données, B : routage des paquets, C : gestion des accès concurrents, D : attribution d’adresses IP, E : compilation du code, donne les deux lettres correspondant à des services d’un SGBD relationnel, dans l’ordre alphabétique et sans séparateur.',
            'AC',
            [
              'Un SGBD gère des données ; écarte ce qui relève du réseau ou de la programmation.',
              'Pense à ce qui se passe quand plusieurs utilisateurs écrivent en même temps.'
            ],
            [
              'Le routage et l’attribution d’adresses IP sont des services du réseau, la compilation relève des outils de programmation.',
              'Un SGBD stocke durablement les données (persistance) et coordonne les accès simultanés (transactions, verrous).',
              'Réponse : A et C. On peut citer aussi le contrôle des droits d’accès, l’intégrité des contraintes ou l’efficacité des requêtes.'
            ],
            'Cite deux services rendus par un système de gestion de bases de données relationnelles, chacun avec une phrase d’explication.'
          ),
          a(
            '2',
            'Route RIP',
            'Avec RIP, quelle route suit une requête du bureau 1 vers le prestataire ? Donne les routeurs séparés par des tirets, par exemple X-Y-Z.',
            'B-E-A',
            [
              'Avec RIP, seuls comptent les sauts, pas les coûts écrits sur les liaisons.',
              'Le bureau 1 est relié à un seul routeur, le prestataire aussi.'
            ],
            [
              'Le bureau 1 est derrière B et le prestataire derrière A.',
              'B est voisin de E, et E est voisin de A : deux liaisons suffisent ; tout autre chemin en demande au moins trois.',
              'La route RIP est B → E → A, même si les liaisons B–E et E–A coûtent 10 chacune.'
            ]
          ),
          a(
            '3',
            'Routes OSPF',
            'Avec OSPF, deux routes de même coût minimal relient le bureau 2 au prestataire. Donne-les en JSON, chaque route étant une chaîne de routeurs séparés par des tirets, les deux routes dans l’ordre alphabétique.',
            '["C-I-G-F-D-A","C-I-H-F-D-A"]',
            [
              'Calcule le coût de plusieurs chemins de C vers A en additionnant les coûts des liaisons.',
              'La liaison directe C–H coûte 2 : vérifie si un détour par I est moins cher.'
            ],
            [
              'Depuis C, aller à I coûte 0,1 ; de I on rejoint F par G (1 + 0,1) ou par H (1 + 0,1), puis F–D–A coûte 0,1 + 1.',
              'C-I-G-F-D-A et C-I-H-F-D-A coûtent tous deux 0,1 + 1 + 0,1 + 0,1 + 1 = 2,3. Les autres candidats sont plus chers : C-H-F-D-A coûte 3,2, C-I-G-E-D-A coûte 3,11.',
              'OSPF peut donc suivre l’une ou l’autre de ces deux routes, de coût 2,3.'
            ],
            'Écris les deux routes possibles et le calcul de leur coût.'
          ),
          a(
            '4',
            'Justifier la clé primaire',
            'Après ta justification, contrôle : deux lignes de clients peuvent-elles avoir le même id_client ? oui/non.',
            'non',
            [
              'Une clé primaire doit identifier une ligne et une seule.',
              'Cherche un exemple de deux clients que les autres attributs ne distinguent pas.'
            ],
            [
              'Deux clients peuvent porter le même nom, le même prénom, et même être nés le même jour dans le même pays.',
              'Aucun attribut naturel n’est donc garanti unique ; un numéro attribué par l’agence l’est.',
              'id_client a été choisi comme clé primaire car sa valeur est unique pour chaque client : deux lignes ne peuvent pas la partager.'
            ],
            'Explique pourquoi id_client a été choisi comme clé primaire de clients.'
          ),
          a(
            '5',
            'Recenser les clés étrangères',
            'Après ta rédaction, contrôle : combien d’attributs clés étrangères compte le schéma au total ? Donne un entier.',
            '6',
            [
              'Une clé étrangère d’une relation prend ses valeurs parmi la clé primaire d’une autre relation.',
              'Repère les attributs précédés de # dans chacune des quatre relations.'
            ],
            [
              'Une clé étrangère est un attribut dont chaque valeur doit exister comme clé primaire dans la relation référencée : c’est la contrainte d’intégrité référentielle.',
              'reservations.id_client référence clients.id_client et reservations.nom_croisiere référence croisieres.nom.',
              'croisieres.escale_1 à escale_4 référencent villes.nom ; clients et villes n’en ont pas. Total : 2 + 4 = 6.'
            ],
            'Définis une clé étrangère, puis donne pour chaque relation concernée ses clés étrangères et la clé primaire qu’elles référencent.'
          ),
          a(
            '6',
            'Comprendre le refus du SGBD',
            'L’IA propose d’insérer la croisière avec ses quatre escales et le SGBD répond FOREIGN KEY constraint failed. Contrôle : dans quelle table faut-il ajouter des lignes avant cette insertion ? Un nom de table.',
            'villes',
            [
              'Le message parle d’une contrainte de clé étrangère : quelles colonnes de croisieres sont des clés étrangères ?',
              'Relis aussi l’orthographe des villes dans la requête de l’IA.'
            ],
            [
              'Les colonnes escale_1 à escale_4 doivent contenir des noms déjà présents dans villes.',
              'Les quatre villes sont nouvelles : elles n’existent pas encore dans villes. De plus, l’IA a écrit « Puerto sebo » au lieu de « Puerto saibo ».',
              'Solution : insérer d’abord les quatre villes dans villes (INSERT INTO villes VALUES (…)), avec leur nom exact, puis exécuter l’insertion de la croisière en corrigeant l’orthographe.'
            ],
            'Explique l’erreur commise et propose une solution complète, requêtes comprises.'
          ),
          a(
            '7',
            'Expliquer deux requêtes',
            'La gestionnaire lance la première requête sur Jean Barc, puis la seconde avec id_client = 1243. Contrôle : quel identifiant de client la première requête lui a-t-elle renvoyé ? Un entier.',
            '1243',
            [
              'La première requête cherche une information sur une personne précise ; la seconde utilise cette information.',
              'Remarque que la colonne s’appelle id_client dans le schéma.'
            ],
            [
              'La première requête sélectionne dans clients l’identifiant du client nommé Barc, prénommé Jean, né le 29/06/1972, de nationalité allemande (le sujet écrit SELECT id : la colonne du schéma est id_client).',
              'Cet identifiant, 1243, est ensuite recopié à la main dans la seconde requête.',
              'La seconde renvoie les identifiants de toutes les réservations de ce client, ce qui permet d’évaluer sa fidélité.'
            ],
            'Explique ce que fait chacune des deux requêtes et le lien entre elles.'
          ),
          s(
            '8',
            'Fusionner en une requête',
            'Écris une requête unique qui renvoie les id_reservation de Jean Barc, né le 1972/06/29, d’Allemagne, sans utiliser son identifiant numérique.',
            croisieres,
            "SELECT reservations.id_reservation FROM reservations JOIN clients ON reservations.id_client = clients.id_client WHERE clients.nom = 'Barc' AND clients.prenom = 'Jean' AND clients.date_naissance = '1972/06/29' AND clients.pays = 'Allemagne';",
            [[20450], [20452]],
            [
              'Les critères sur la personne sont dans une table, les réservations dans une autre.',
              'Tous les critères sont nécessaires : la base contient d’autres Jean Barc.'
            ],
            [
              'On relie reservations et clients par JOIN clients ON reservations.id_client = clients.id_client.',
              'Le WHERE reprend les quatre conditions de la première requête, combinées par AND.',
              'SELECT reservations.id_reservation renvoie 20450 et 20452 ; le Jean Barc français et celui né le 30 juin sont exclus.'
            ]
          ),
          s(
            '9',
            'Changer de croisière',
            'La réservation 20456 doit désormais porter sur la Croisière Puerto. Écris la requête de mise à jour.',
            croisieres,
            "UPDATE reservations SET nom_croisiere = 'Croisière Puerto' WHERE id_reservation = 20456;",
            [
              [20450, 'Croisière Azur'],
              [20451, 'Croisière Piano'],
              [20452, 'Croisière Piano'],
              [20456, 'Croisière Puerto'],
              [20460, 'Croisière Puerto'],
              [20461, 'Croisière Azur'],
              [20470, 'Croisière Azur']
            ],
            [
              'La réservation existe déjà : on modifie une valeur, on n’insère pas de ligne.',
              'Sans condition, toutes les réservations seraient modifiées.'
            ],
            [
              'UPDATE reservations désigne la table modifiée.',
              "SET nom_croisiere = 'Croisière Puerto' donne la nouvelle valeur, qui existe bien dans croisieres.",
              'WHERE id_reservation = 20456 cible la seule réservation voulue ; la relecture montre les autres lignes inchangées.'
            ],
            {
              verifyQuery:
                'SELECT id_reservation, nom_croisiere FROM reservations ORDER BY id_reservation;',
              ordered: true
            }
          ),
          s(
            '10',
            'Lister les passagers de deux croisières',
            'Renvoie nom, prenom et date_naissance des clients ayant choisi la Croisière Piano ou la Croisière Puerto.',
            croisieres,
            "SELECT clients.nom, clients.prenom, clients.date_naissance FROM clients JOIN reservations ON clients.id_client = reservations.id_client WHERE reservations.nom_croisiere = 'Croisière Piano' OR reservations.nom_croisiere = 'Croisière Puerto';",
            [
              ['Barc', 'Jean', '1980/02/11'],
              ['Barc', 'Jean', '1972/06/29'],
              ['Rossi', 'Marco', '2001/07/30']
            ],
            [
              'Le choix de croisière est dans reservations, l’identité dans clients.',
              'Une même colonne ne peut pas valoir deux textes à la fois : choisis bien entre AND et OR.'
            ],
            [
              'La jointure clients.id_client = reservations.id_client associe chaque réservation à son client.',
              "Le filtre nom_croisiere = 'Croisière Piano' OR nom_croisiere = 'Croisière Puerto' garde les réservations de l’une ou l’autre croisière.",
              'On projette les trois colonnes demandées : deux Jean Barc différents (Piano) et Marco Rossi (Puerto).'
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Course de chiens de traîneaux',
        context: `Classe Chien(id_chien, nom, role, id_prop) : attributs id_chien, nom, role, id_proprietaire ; méthode changer_role(self, nouveau_role) à compléter.
Chiens inscrits (id_chien, nom, role, id_proprietaire) : 40 Duke wheel dog 10 ; 41 Sadie team dog 10 ; 42 Zeus swing dog 11 ; 43 Roxie swing dog 11 ; 44 Scout team dog 11 ; 45 Ginger team dog 11 ; 46 Helka team dog 11. L’objet de numéro 40 est stocké dans chien40, etc.

Classe Equipe(num_dossard, nom_equipe) : attributs num_dossard, nom_equipe, liste_chiens = [], temps_etape = '', liste_temps = [] ; méthodes ajouter_chien(self, chien) (append dans liste_chiens), retirer_chien(self, numero) à compléter, ajouter_temps_etape(self, temps) (append dans liste_temps).
eq11 = Equipe(11, 'Malamutes Endurants') puis eq11.ajouter_chien(chien42), (chien44), (chien45), (chien46).
convert(chaine) renvoie int(chaine[0]) + int(chaine[2] + chaine[3])/60 (durée « XhMM » inférieure à 10 h).

ABR de classement : à gauche les équipes strictement plus rapides, à droite les équipes plus lentes ou à égalité.
Temps de la première étape : eq1 4h36, eq2 3h57, eq3 3h09, eq4 5h49, eq5 4h45, eq6 3h26, eq7 4h51, eq8 5h52, eq9 4h31, eq10 3h44, eq11 4h26 ; insertion dans l’ordre eq1, eq2, …, eq11 (eq2 est le fils gauche de eq1).
Classe Noeud(equipe, gauche=None, droit=None) : attributs racine, gauche, droit. construction_arbre(liste) crée a = Noeud(liste[0]) puis appelle inserer(a, liste[i]) pour les suivants.
inserer(arb, eq) : si convert(eq.temps_etape) < convert(arb.racine.temps_etape) : si arb.gauche is None, ligne 6 « arb.gauche = ... », sinon ligne 8 « inserer(..., eq) » ; sinon : si arb.droit is None, arb.droit = Noeud(eq), sinon ligne 13 « ... ».
est_gagnante(arbre) : si arbre.gauche == None, ligne 3 « return ... », sinon ligne 5 « return ... ».

ABR du classement général (figure 2), décrit nœud : gauche, droit :
eq1 : eq2, eq5 ; eq2 : —, eq3 ; eq3 : eq11, eq4 ; eq5 : eq8, eq6 ; eq8 : eq10, — ; eq6 : eq9, eq7 ; eq11, eq4, eq10, eq9, eq7 sont des feuilles.
Suppression d’un nœud N : feuille → on la retire ; un seul fils → on relie ce fils au père de N ; deux fils → on remplace N par son successeur, le minimum de son sous-arbre droit.
rechercher(arbre, equipe) renvoie True si equipe est un nœud de l’ABR non vide arbre, False sinon.`,
        questions: [
          a(
            '1',
            'Instancier Duke',
            'Écris l’instruction qui crée chien40, avec des apostrophes et une espace après chaque virgule.',
            "chien40 = Chien(40, 'Duke', 'wheel dog', 10)",
            [
              'Relis l’ordre des paramètres du constructeur.',
              'Le dernier paramètre est le numéro du propriétaire, pas celui du chien.'
            ],
            [
              'Le constructeur attend id_chien, nom, role, id_prop.',
              'La ligne du tableau pour 40 donne Duke, wheel dog et le propriétaire 10.',
              "chien40 = Chien(40, 'Duke', 'wheel dog', 10)."
            ],
            undefined,
            {
              accepted: [
                "chien40=Chien(40,'Duke','wheel dog',10)",
                'chien40 = Chien(40, "Duke", "wheel dog", 10)'
              ]
            }
          ),
          p(
            '2',
            'Changer de rôle',
            'Complète la méthode changer_role. Adaptation : tester crée un chien, appelle la méthode et renvoie ses quatre attributs.',
            'tester',
            `${chienClass}
    def changer_role(self, nouveau_role):
        """Change le rôle du chien avec la valeur passée en paramètre."""
        pass

# Adaptateur de test
def tester(role, nouveau_role):
    c = Chien(1, 'Test', role, 7)
    c.changer_role(nouveau_role)
    return [c.id_chien, c.nom, c.role, c.id_proprietaire]
`,
            `${chienClass}
    def changer_role(self, nouveau_role):
        """Change le rôle du chien avec la valeur passée en paramètre."""
        self.role = nouveau_role

def tester(role, nouveau_role):
    c = Chien(1, 'Test', role, 7)
    c.changer_role(nouveau_role)
    return [c.id_chien, c.nom, c.role, c.id_proprietaire]
`,
            [
              [
                ['team dog', 'swing dog'],
                [1, 'Test', 'swing dog', 7]
              ],
              [
                ['wheel dog', 'team dog'],
                [1, 'Test', 'team dog', 7]
              ],
              [
                ['swing dog', 'swing dog'],
                [1, 'Test', 'swing dog', 7]
              ]
            ],
            [
              'La méthode doit modifier l’objet lui-même, accessible par self.',
              'Une variable locale role = nouveau_role disparaît à la fin de la méthode.'
            ],
            [
              'L’attribut à modifier est self.role.',
              'Il reçoit la valeur du paramètre nouveau_role ; les autres attributs ne changent pas.',
              'Corps de la méthode : self.role = nouveau_role (aucun return n’est nécessaire).'
            ]
          ),
          a(
            '3',
            'Promouvoir Duke',
            'Écris l’instruction qui donne à Duke le rôle leader, avec des apostrophes.',
            "chien40.changer_role('leader')",
            [
              'Duke est le chien numéro 40 : retrouve la variable qui le désigne.',
              'Passe par la méthode écrite plutôt que de modifier l’attribut directement.'
            ],
            [
              'Duke est stocké dans la variable chien40.',
              'La méthode changer_role s’appelle sur l’objet avec la notation pointée.',
              "chien40.changer_role('leader')."
            ],
            undefined,
            { accepted: ['chien40.changer_role("leader")'] }
          ),
          p(
            '4',
            'Retirer un chien',
            'Complète retirer_chien(self, numero) : liste_chiens ne doit plus contenir le chien dont id_chien vaut numero. Adaptation : tester crée une équipe avec des chiens de numéros donnés et renvoie les numéros restants.',
            'tester',
            `${chienClass}
class Equipe:
    def __init__(self, num_dossard, nom_equipe):
        self.num_dossard = num_dossard
        self.nom_equipe = nom_equipe
        self.liste_chiens = []
        self.temps_etape = ''
        self.liste_temps = []

    def ajouter_chien(self, chien):
        self.liste_chiens.append(chien)

    def retirer_chien(self, numero):
        pass

# Adaptateur de test
def tester(numeros, numero):
    eq = Equipe(1, 'Test')
    for n in numeros:
        eq.ajouter_chien(Chien(n, 'c' + str(n), 'team dog', 1))
    eq.retirer_chien(numero)
    return [c.id_chien for c in eq.liste_chiens]
`,
            `${chienClass}
class Equipe:
    def __init__(self, num_dossard, nom_equipe):
        self.num_dossard = num_dossard
        self.nom_equipe = nom_equipe
        self.liste_chiens = []
        self.temps_etape = ''
        self.liste_temps = []

    def ajouter_chien(self, chien):
        self.liste_chiens.append(chien)

    def retirer_chien(self, numero):
        nouvelle = []
        for chien in self.liste_chiens:
            if chien.id_chien != numero:
                nouvelle.append(chien)
        self.liste_chiens = nouvelle

def tester(numeros, numero):
    eq = Equipe(1, 'Test')
    for n in numeros:
        eq.ajouter_chien(Chien(n, 'c' + str(n), 'team dog', 1))
    eq.retirer_chien(numero)
    return [c.id_chien for c in eq.liste_chiens]
`,
            [
              [
                [[1, 2, 3], 2],
                [1, 3]
              ],
              [[[5], 5], []],
              [
                [[7, 8], 9],
                [7, 8]
              ],
              [
                [[3, 1, 4], 4],
                [3, 1]
              ]
            ],
            [
              'La liste contient des objets : compare leur attribut id_chien au numéro.',
              'Supprimer un élément pendant qu’on parcourt la même liste avec for peut en faire sauter un.'
            ],
            [
              'On parcourt self.liste_chiens et on compare chien.id_chien à numero.',
              'Une méthode sûre construit une nouvelle liste avec les chiens dont le numéro est différent ; une autre cherche l’indice puis utilise pop(i) et s’arrête.',
              'On termine par self.liste_chiens = nouvelle. Un numéro absent laisse l’équipe inchangée.'
            ]
          ),
          a(
            '5',
            'Retirer Helka',
            'Écris l’instruction qui retire Helka de l’attelage de eq11.',
            'eq11.retirer_chien(46)',
            [
              'La méthode attend un numéro, pas un objet ni un nom.',
              'Retrouve le numéro d’inscription de Helka dans le tableau.'
            ],
            [
              'Helka porte le numéro 46.',
              'La méthode retirer_chien s’applique à l’équipe eq11.',
              'eq11.retirer_chien(46).'
            ]
          ),
          a(
            '6',
            'Convertir une durée',
            "Que renvoie convert('4h36') ? Donne un nombre décimal avec un point.",
            '4.6',
            [
              'Repère les indices : chaine[0] est le chiffre des heures, chaine[2] et chaine[3] les minutes.',
              'Les minutes sont divisées par 60 : ce n’est pas une simple juxtaposition des chiffres.'
            ],
            [
              'int(chaine[0]) vaut 4.',
              "chaine[2] + chaine[3] vaut la chaîne '36', donc int(…) / 60 vaut 0,6.",
              "convert('4h36') renvoie 4.6, la durée en heures décimales."
            ],
            undefined,
            { accepted: ['4,6'] }
          ),
          p(
            '7',
            'Cumuler les temps',
            'Écris temps_course(equipe) qui renvoie le cumul, en heures décimales, des temps de equipe.liste_temps. Adaptation : tester crée l’équipe et y ajoute les temps donnés.',
            'tester',
            `${convertCode}
class Equipe:
    def __init__(self, num_dossard, nom_equipe):
        self.num_dossard = num_dossard
        self.nom_equipe = nom_equipe
        self.liste_chiens = []
        self.temps_etape = ''
        self.liste_temps = []

    def ajouter_temps_etape(self, temps):
        self.liste_temps.append(temps)

def temps_course(equipe):
    pass

# Adaptateur de test
def tester(temps):
    eq = Equipe(1, 'Test')
    for t in temps:
        eq.ajouter_temps_etape(t)
    return temps_course(eq)
`,
            `${convertCode}
class Equipe:
    def __init__(self, num_dossard, nom_equipe):
        self.num_dossard = num_dossard
        self.nom_equipe = nom_equipe
        self.liste_chiens = []
        self.temps_etape = ''
        self.liste_temps = []

    def ajouter_temps_etape(self, temps):
        self.liste_temps.append(temps)

def temps_course(equipe):
    total = 0
    for temps in equipe.liste_temps:
        total = total + convert(temps)
    return total

def tester(temps):
    eq = Equipe(1, 'Test')
    for t in temps:
        eq.ajouter_temps_etape(t)
    return temps_course(eq)
`,
            [],
            [
              'Les temps sont des chaînes : il faut les convertir avant d’additionner.',
              'Additionner les chaînes les concatène au lieu de les sommer.'
            ],
            [
              'On initialise un total à 0.',
              'Pour chaque chaîne de equipe.liste_temps, on ajoute convert(temps).',
              'On renvoie le total ; pour l’exemple du sujet (9 étapes), on obtient environ 41,03 heures.'
            ],
            approx(
              [
                [[['1h30', '2h30']], 4.0],
                [[['0h06']], 0.1],
                [[[]], 0],
                [[['9h59', '1h01']], 11.0],
                [
                  [['4h36', '3h57', '3h09', '5h49', '4h45', '3h26', '4h57', '5h52', '4h31']],
                  41.0333333333
                ]
              ],
              1e-6
            )
          ),
          a(
            '8',
            'Construire l’ABR de l’étape',
            'Insère les 11 équipes. Contrôle : donne en JSON la liste des pères de eq3, eq4, …, eq11, dans cet ordre.',
            '["eq2","eq1","eq4","eq3","eq5","eq4","eq2","eq6","eq9"]',
            [
              'Convertis tous les temps en minutes pour comparer plus facilement.',
              'Chaque insertion repart de la racine ; une égalité part à droite.'
            ],
            [
              'En minutes : eq1 276, eq2 237, eq3 189, eq4 349, eq5 285, eq6 206, eq7 291, eq8 352, eq9 271, eq10 224, eq11 266.',
              'eq3 va à gauche de eq2, eq4 à droite de eq1, eq5 à gauche de eq4, eq6 à droite de eq3, eq7 à droite de eq5, eq8 à droite de eq4.',
              'eq9 va à droite de eq2, eq10 à droite de eq6, eq11 à gauche de eq9. Pères : eq2, eq1, eq4, eq3, eq5, eq4, eq2, eq6, eq9.'
            ],
            'Dessine l’arbre complet (sous forme de texte : chaque nœud avec ses fils gauche et droit).'
          ),
          a(
            '9',
            'Choisir le parcours de classement',
            'Quel parcours en profondeur donne les équipes de la plus rapide à la plus lente ? Un mot : préfixe, infixe ou suffixe.',
            'infixe',
            [
              'Les équipes plus rapides que la racine sont toutes dans le sous-arbre gauche.',
              'La racine doit être affichée entre ses deux sous-arbres.'
            ],
            [
              'Dans l’ABR, sous-arbre gauche < racine ≤ sous-arbre droit.',
              'Visiter récursivement le gauche, puis la racine, puis le droit énumère les temps dans l’ordre croissant.',
              'C’est le parcours infixe ; il classe de la plus rapide à la plus lente.'
            ]
          ),
          a(
            '10',
            'Reconnaître la récursivité',
            'Après ton explication, contrôle : quand on insère eq11 dans l’ABR contenant déjà eq1 à eq10, combien d’appels récursifs à inserer sont effectués, sans compter l’appel initial ? Un entier.',
            '2',
            [
              'Suis le chemin de eq11 depuis la racine : chaque descente dans un sous-arbre non vide est un nouvel appel.',
              'Quand le fils visé est vide, on crée le nœud sans nouvel appel.'
            ],
            [
              'inserer est récursive car elle s’appelle elle-même sur un sous-arbre (lignes 8 et 13), chaque appel portant sur un arbre plus petit.',
              'Pour eq11 (4h26) : appel initial sur eq1, appel récursif sur eq2 (à gauche), puis sur eq9 (à droite).',
              'eq9 n’a pas de fils gauche : on crée le nœud. Il y a donc 2 appels récursifs ; la récursion s’arrête toujours sur un fils vide.'
            ],
            'Explique en quoi la fonction inserer est récursive et pourquoi elle se termine.'
          ),
          p(
            '11',
            'Compléter inserer',
            'Remplace les trois ... des lignes 6, 8 et 13 de inserer. Adaptation : tester construit l’arbre et le renvoie sous forme de listes [nom, gauche, droit].',
            'tester',
            inserer('...', '...', '...'),
            inserer('Noeud(eq)', 'arb.gauche', 'inserer(arb.droit, eq)'),
            [
              [
                [
                  [
                    ['A', '2h00'],
                    ['B', '1h30'],
                    ['C', '3h00'],
                    ['D', '2h00']
                  ]
                ],
                ['A', ['B', null, null], ['C', ['D', null, null], null]]
              ],
              [
                [
                  [
                    ['X', '1h00'],
                    ['Y', '1h10'],
                    ['Z', '1h20']
                  ]
                ],
                ['X', null, ['Y', null, ['Z', null, null]]]
              ],
              [
                [
                  [
                    ['M', '5h00'],
                    ['N', '4h00'],
                    ['O', '3h00'],
                    ['P', '4h30']
                  ]
                ],
                ['M', ['N', ['O', null, null], ['P', null, null]], null]
              ]
            ],
            [
              'Inspire-toi de la branche droite, déjà complète pour le cas « fils vide ».',
              'Le fils gauche doit recevoir un nœud, pas directement une équipe.'
            ],
            [
              'Ligne 6 : le fils gauche est vide, on y place un nouveau nœud : arb.gauche = Noeud(eq).',
              'Ligne 8 : le fils gauche existe, on poursuit l’insertion dans ce sous-arbre : inserer(arb.gauche, eq).',
              'Ligne 13 : symétriquement, inserer(arb.droit, eq). Les égalités vont bien à droite car le test est strict.'
            ]
          ),
          p(
            '12',
            'Trouver l’équipe gagnante',
            'Complète les lignes 3 et 5 de est_gagnante, qui renvoie le nom de l’équipe gagnante de l’étape. Adaptation : tester construit l’arbre décrit par des listes [nom, gauche, droit].',
            'tester',
            gagnante('...', '...'),
            gagnante('arbre.racine.nom_equipe', 'est_gagnante(arbre.gauche)'),
            [
              [[['A', ['B', null, null], null]], 'B'],
              [[['A', null, ['C', null, null]]], 'A'],
              [[['A', ['B', ['D', null, ['E', null, null]], null], ['C', null, null]]], 'D']
            ],
            [
              'L’équipe la plus rapide est la plus petite valeur de l’ABR : où se trouve-t-elle ?',
              'La ligne 3 doit renvoyer un nom, pas un nœud ni un objet Equipe.'
            ],
            [
              'Le minimum d’un ABR est le nœud le plus à gauche.',
              'Si le nœud n’a pas de fils gauche, c’est lui : ligne 3, return arbre.racine.nom_equipe.',
              'Sinon on descend : ligne 5, return est_gagnante(arbre.gauche).'
            ]
          ),
          a(
            '13',
            'Supprimer eq2 et eq5',
            'Applique les règles de suppression à la figure 2. Contrôle : donne en JSON les pères de eq3, eq9 et eq6 dans a_final, dans cet ordre.',
            '["eq1","eq1","eq9"]',
            [
              'Compte d’abord les fils de chacun des deux nœuds supprimés.',
              'Pour deux fils, cherche le minimum du sous-arbre droit en descendant toujours à gauche.'
            ],
            [
              'eq2 n’a qu’un fils, eq3 : on rattache eq3 (et ses fils eq11 et eq4) à gauche de eq1.',
              'eq5 a deux fils : son successeur est le minimum du sous-arbre droit (eq6, eq9, eq7), soit eq9, une feuille. eq9 prend la place de eq5 et est retiré de sa position.',
              'a_final : eq1 (gauche eq3 [eq11, eq4], droit eq9) ; eq9 a pour fils eq8 [gauche eq10] et eq6 [droit eq7]. Pères demandés : eq1, eq1, eq9.'
            ],
            'Dessine l’arbre a_final sous forme de texte, nœud par nœud avec ses fils gauche et droit.'
          ),
          p(
            '14',
            'Rechercher une équipe',
            'Écris le corps de rechercher(arbre, equipe), qui renvoie True si l’objet equipe est un nœud de l’ABR, False sinon. Adaptation : chaque équipe porte un attribut temps_total (son cumul), clé de l’ABR ; tester construit l’arbre décrit par [nom, temps_total, gauche, droit].',
            'tester',
            rechercherCode('    pass'),
            rechercherCode(`    if arbre is None:
        return False
    if arbre.racine is equipe:
        return True
    if equipe.temps_total < arbre.racine.temps_total:
        return rechercher(arbre.gauche, equipe)
    return rechercher(arbre.droit, equipe)`),
            [
              [[arbreTest, 'D', 35], true],
              [[arbreTest, 'E', 25], false],
              [[arbreTest, 'A', 30], true],
              [[arbreEgal, 'B', 10], true],
              [[arbreEgal, 'C', 10], false]
            ],
            [
              'Utilise la propriété d’ordre pour ne descendre que d’un côté.',
              'Deux équipes peuvent avoir le même temps : un temps égal ne suffit pas à conclure.'
            ],
            [
              'Cas de base : un sous-arbre vide ne contient pas l’équipe (False) ; si la racine est l’équipe cherchée, on renvoie True.',
              'Sinon, une équipe strictement plus rapide ne peut être qu’à gauche, une équipe plus lente ou à égalité qu’à droite.',
              'On renvoie donc rechercher(arbre.gauche, equipe) ou rechercher(arbre.droit, equipe) selon la comparaison des temps. Le coût est proportionnel à la hauteur de l’arbre.'
            ]
          )
        ]
      }
    ]
  },
  'annale-2024-metropole-j2': {
    title: 'Métropole 2024 jour 2 — les trois exercices',
    introduction:
      'Sujet intégral 24-NSIJ2ME1 (20 juin 2024) : collection de CD en SQL et chiffrement, chargement de marchandises par algorithme glouton puis récursif, domaine skiable modélisé par des objets et un graphe.',
    prerequisites: [
      'SQL : SELECT avec jointures, UPDATE, DELETE et intégrité référentielle ; chiffrements symétrique et asymétrique.',
      'Programmation objet, assertions, tri par insertion, algorithme glouton et récursivité.',
      'Dictionnaires et graphes pondérés : voisins, longueur de chemin, recherche exhaustive.'
    ],
    adaptation:
      'Référence : 24-NSIJ2ME1, 15 pages ; exercice 1 pages 2–4, exercice 2 pages 5–8, exercice 3 pages 9–13 et annexe pages 14–15. Exercice 1 : la question 5 utilise deux albums ajoutés (Ride the Lightning, étagère 1, et Once, étagère 3) pour que le résultat ne soit pas vide ; la question 6 se place à l’étape de suppression dans CD. Exercice 2 : les méthodes sont testées par un adaptateur tester qui crée les objets à partir de couples [prix, volume] ; les fonctions auxiliaires d’autres questions (ratio, tri, prixListe) sont à recopier depuis son propre travail. Exercice 3 : les programmes sur les pistes sont placés dans des fonctions testables ; la liste d’entraînement du sujet écrit « Chateau enneigé » sans accent, l’atelier utilise le nom exact de l’annexe ; pistes_de_couleur suit l’ordre de l’exemple (liste, couleur) ; la fonction parcours fournie remplace sa liste par défaut partagée par None, afin que chaque appel reparte d’une liste vide. Les justifications ont un brouillon sauvegardé et un contrôle court ciblé.',
    inventory: [...refs('e1', 9), ...refs('e2', 10), ...refs('e3', 13)],
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Collection de CD et sécurisation',
        context: `Relations (clé primaire en premier, # pour une clé étrangère) :
CD(id_album INT AUTO_INCREMENT, Titre_album, #Nom_artiste, Annee)
Artiste(Nom_artiste, Pays, Style)
Rangement(#id_album, Numero_etagere)
CD.Nom_artiste référence Artiste.Nom_artiste ; Rangement.id_album référence CD.id_album.

CD : (1, Master of Puppets, Metallica, 1986) ; (2, The Marshall Mathers LP, Eminem, 2000) ; (3, Wasting Light, Foo Fighters, 2011) ; (4, Wishmaster, Nightwish, 2001) ; (5, Dead Letters, The Rasmus, 2003) ; (6, Somewhere in Time, Iron Maiden, 1986).
Artiste : (Nightwish, Finlande, Metal) ; (Foo Fighters, Etats-Unis, Rock) ; (Metallica, Etats-Unis, Metal) ; (Iron Maiden, Royaume-Uni, Metal) ; (Eminem, Etats-Unis, Rap) ; (The Rasmus, Finlande, Rock).
Rangement (id_album, étagère) : (1, 2) ; (2, 1) ; (3, 1) ; (4, 3) ; (5, 3) ; (6, 2).

Partie B : la connexion entre le client de Bob et le serveur est chiffrée par un algorithme symétrique ; la clé C est choisie aléatoirement par le serveur à chaque connexion et doit être transmise au client de façon sécurisée. Bob possède une paire de clés (publique, privée) ; sa clé publique est connue du serveur.`,
        questions: [
          a(
            '1',
            'Tester une clé primaire',
            'Après ta justification, contrôle : Nom_artiste aurait-il pu être la clé primaire de CD ? oui/non.',
            'non',
            [
              'Une clé primaire doit prendre une valeur différente sur chaque ligne de la relation.',
              'Imagine la collection d’un amateur qui possède plusieurs albums du même groupe.'
            ],
            [
              'Une clé primaire identifie de façon unique chaque enregistrement.',
              'Un artiste peut avoir sorti plusieurs albums : plusieurs lignes de CD pourraient porter la même valeur de Nom_artiste.',
              'Nom_artiste ne convient donc pas comme clé primaire de CD ; c’est une clé étrangère vers Artiste.'
            ],
            'Indique, avec une justification, s’il aurait été possible de choisir Nom_artiste comme clé primaire de CD.'
          ),
          a(
            '2',
            'Lire une sélection simple',
            'Que renvoie SELECT Nom_artiste FROM Artiste WHERE Pays = "Finlande" sur l’extrait ? Donne en JSON la liste des noms, dans l’ordre de la table.',
            '["Nightwish","The Rasmus"]',
            [
              'Passe en revue chaque ligne de Artiste et garde celles qui vérifient la condition.',
              'Seule la colonne nommée après SELECT apparaît dans le résultat.'
            ],
            [
              'La condition Pays = "Finlande" est vraie pour Nightwish et The Rasmus.',
              'La projection ne garde que Nom_artiste.',
              'Le résultat contient deux lignes : Nightwish et The Rasmus.'
            ]
          ),
          a(
            '3',
            'Lire une jointure',
            'Que renvoie la requête qui sélectionne CD.Annee en joignant CD et Artiste sur Nom_artiste, avec Artiste.Style = "Metal" ? Donne en JSON la liste des années, dans l’ordre des lignes de CD.',
            '[1986,2001,1986]',
            [
              'Repère d’abord les artistes Metal, puis leurs albums dans CD.',
              'SELECT n’élimine pas les doublons sans DISTINCT.'
            ],
            [
              'Les artistes de style Metal sont Nightwish, Metallica et Iron Maiden.',
              'Leurs albums sont Master of Puppets (1986), Wishmaster (2001) et Somewhere in Time (1986).',
              'La requête renvoie trois lignes : 1986, 2001 et 1986 ; l’année 1986 apparaît deux fois.'
            ]
          ),
          s(
            '4',
            'Corriger une année',
            'Wishmaster est en réalité sorti en 2000. Écris la requête qui met à jour la base.',
            cdBase,
            "UPDATE CD SET Annee = 2000 WHERE Titre_album = 'Wishmaster';",
            [
              [1, 1986],
              [2, 2000],
              [3, 2011],
              [4, 2000],
              [5, 2003],
              [6, 1986]
            ],
            [
              'On modifie une valeur d’une ligne existante : quel mot-clé SQL ?',
              'Sans condition, tous les albums recevraient l’année 2000.'
            ],
            [
              'UPDATE CD désigne la relation à modifier.',
              'SET Annee = 2000 donne la nouvelle valeur.',
              "WHERE Titre_album = 'Wishmaster' (ou WHERE id_album = 4) ne cible que cet album ; la relecture montre les autres années inchangées."
            ],
            { verifyQuery: 'SELECT id_album, Annee FROM CD ORDER BY id_album;', ordered: true }
          ),
          s(
            '5',
            'Albums Metal de l’étagère 1',
            'Affiche les titres de tous les albums de style Metal rangés sur l’étagère numéro 1. La base de l’atelier contient deux albums supplémentaires : Ride the Lightning (Metallica, 1984, étagère 1) et Once (Nightwish, 2004, étagère 3).',
            cdEtendu,
            "SELECT CD.Titre_album FROM CD JOIN Artiste ON CD.Nom_artiste = Artiste.Nom_artiste JOIN Rangement ON CD.id_album = Rangement.id_album WHERE Artiste.Style = 'Metal' AND Rangement.Numero_etagere = 1;",
            [['Ride the Lightning']],
            [
              'Le style, le titre et l’étagère sont dans trois relations différentes.',
              'Chaque jointure doit relier une clé étrangère à la clé primaire qu’elle référence.'
            ],
            [
              'CD JOIN Artiste ON CD.Nom_artiste = Artiste.Nom_artiste donne accès au style.',
              'JOIN Rangement ON CD.id_album = Rangement.id_album donne accès à l’étagère.',
              "WHERE Artiste.Style = 'Metal' AND Rangement.Numero_etagere = 1, puis SELECT CD.Titre_album. Sur l’extrait officiel seul, le résultat serait vide."
            ]
          ),
          s(
            '6',
            'Supprimer dans le bon ordre',
            'Bob a vendu Dead Letters, seul album de The Rasmus. Dans l’atelier, les suppressions qui doivent précéder celle dans CD ont déjà été faites : écris la requête qui supprime l’album de la relation CD.',
            `${cdBase}\nDELETE FROM Rangement WHERE id_album = 5;`,
            "DELETE FROM CD WHERE Titre_album = 'Dead Letters';",
            [[1], [2], [3], [4], [6]],
            [
              'Une ligne référencée par une clé étrangère ne peut pas être supprimée tant que la référence existe.',
              'DELETE supprime des lignes entières : on n’y indique pas de colonnes.'
            ],
            [
              'Rangement référence CD et CD référence Artiste : on supprime d’abord la ligne de Rangement (id_album 5), puis l’album dans CD, enfin l’artiste The Rasmus dans Artiste.',
              'Dans l’ordre inverse, le SGBD refuserait la suppression d’une ligne encore référencée.',
              "Requête pour CD : DELETE FROM CD WHERE Titre_album = 'Dead Letters'; (ou WHERE id_album = 5)."
            ],
            {
              verifyQuery: 'SELECT id_album FROM CD ORDER BY id_album;',
              ordered: true,
              writingPrompt:
                'Donne l’ordre des trois suppressions (Rangement, CD, Artiste) en l’expliquant par les clés étrangères. Le contrôle exécute seulement la suppression dans CD.'
            }
          ),
          a(
            '7',
            'Chiffrement symétrique',
            'Après ta définition, contrôle : combien de clés distinctes un chiffrement symétrique utilise-t-il pour chiffrer puis déchiffrer un message ? Un entier.',
            '1',
            [
              'Le mot symétrique décrit le rôle identique des deux correspondants.',
              'Ne confonds pas avec la paire de clés d’un autre type de chiffrement.'
            ],
            [
              'Dans un chiffrement symétrique, l’émetteur et le destinataire partagent un même secret.',
              'Cette clé unique sert à chiffrer puis à déchiffrer (exemple : AES).',
              'Il y a donc une seule clé, qui doit rester secrète et être échangée de façon sûre.'
            ],
            'Explique brièvement ce qu’est un algorithme de chiffrement symétrique.'
          ),
          a(
            '8',
            'Chiffrement asymétrique',
            'Après ta définition, contrôle : combien de clés comporte la paire d’un utilisateur dans un chiffrement asymétrique ? Un entier.',
            '2',
            [
              'Une des clés peut être diffusée à tous, l’autre jamais.',
              'Ce qui est chiffré avec l’une ne se déchiffre qu’avec l’autre.'
            ],
            [
              'Chaque utilisateur possède une clé publique, diffusable, et une clé privée, qu’il garde secrète.',
              'Un message chiffré avec la clé publique ne peut être déchiffré qu’avec la clé privée associée (exemple : RSA).',
              'La paire compte donc 2 clés ; ce chiffrement est plus coûteux que le symétrique.'
            ],
            'Rappelle brièvement ce qu’est un algorithme de chiffrement asymétrique.'
          ),
          a(
            '9',
            'Transmettre la clé C',
            'Après ta proposition, contrôle : quelle clé de Bob le serveur utilise-t-il pour chiffrer la clé C ?',
            'publique',
            [
              'Le serveur ne connaît qu’une des deux clés de Bob.',
              'Seul Bob doit pouvoir déchiffrer : quelle clé est en sa seule possession ?'
            ],
            [
              'Le serveur connaît la clé publique de Bob ; seul Bob détient la clé privée.',
              'Le serveur chiffre C avec la clé publique de Bob et envoie le résultat.',
              'Bob déchiffre avec sa clé privée ; ensuite les échanges utilisent le chiffrement symétrique avec C, plus rapide.'
            ],
            'Propose une solution pour que le serveur envoie la clé C à Bob de façon que seul Bob puisse la déchiffrer.',
            {
              choices: [
                { value: 'publique', label: 'Sa clé publique' },
                { value: 'privée', label: 'Sa clé privée' }
              ]
            }
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Chargement de marchandises',
        context: `Une marchandise est caractérisée par son prix (euros) et son volume indivisible (litres) ; un moyen de transport est limité par son volume. Les en-têtes de fonctions indiquent les types, par exemple puissance(x: float, n: int) -> float.
Classe Marchandise : attributs entiers prix et volume ; constructeur __init__(self, p: int, v: int) à écrire.
Partie B : m1 = (40, 20), m2 = (210, 70), m3 = (160, 40), m4 = (50, 50), en (prix, volume).
ChargementGlouton : trier les marchandises par prix volumique (prix/volume) décroissant, puis pour i de 0 à n−1, si le volume de m_i ≤ v_restant, charger m_i et retirer son volume de v_restant. Sur m1 à m4 avec 100 L, le tri donne m3, m2, m1, m4 et l’algorithme charge m3 et m1 pour 200 €.
Qualificatifs proposés : dichotomique, glouton, graphique, insertion, maximum, récursif, tri.

tri(tab) : n = len(tab) ; pour i de 1 à n−1 : marchandise = tab[i] ; j = i-1 ; while ... and ... > ... : tab[j+1] = ... ; j = ... ; puis tab[j+1] = marchandise.
charge(tab, volume) : tri(tab) ; chargement = [] ; n = len(tab) ; boucle for et test à écrire ; return ...

chargeOptimale(tab, v_restant, i) : si i ≥ n, renvoie la liste vide ; si tab[i].volume > v_restant, renvoie chargeOptimale(tab, v_restant, i+1) ; sinon compare deux options : ne pas prendre tab[i] (option1) ou le prendre (option2 = [tab[i]] + appel avec le volume restant diminué) et garde celle dont prixListe est la plus grande (option2 en cas d’égalité).`,
        questions: [
          p(
            '1',
            'Constructeur avec assertion',
            'Écris le constructeur de Marchandise : il stocke p dans prix et v dans volume, et utilise assert pour lever une exception si v n’est pas strictement positif. Adaptation : tester renvoie [prix, volume] de l’objet créé.',
            'tester',
            `class Marchandise:
    def __init__(self, p: int, v: int) -> 'Marchandise':
        pass

# Adaptateur de test
def tester(p, v):
    m = Marchandise(p, v)
    return [m.prix, m.volume]
`,
            `class Marchandise:
    def __init__(self, p: int, v: int) -> 'Marchandise':
        assert v > 0
        self.prix = p
        self.volume = v

def tester(p, v):
    m = Marchandise(p, v)
    return [m.prix, m.volume]
`,
            [],
            [
              'assert est suivi de la condition qui doit être vraie pour continuer.',
              'Strictement positif exclut la valeur 0.'
            ],
            [
              'assert v > 0 déclenche une AssertionError dès que v ≤ 0.',
              'Les attributs sont ensuite créés : self.prix = p et self.volume = v.',
              'Un constructeur ne renvoie rien explicitement : l’annotation indique seulement le type d’objet construit.'
            ],
            {
              tests: [
                { args: [100, 10], expected: [100, 10] },
                { args: [20, 7], expected: [20, 7] },
                { args: [5, 0], expectedError: 'AssertionError' },
                { args: [5, -3], expectedError: 'AssertionError' }
              ]
            }
          ),
          a(
            '2',
            'Créer une marchandise',
            'Écris l’instruction qui crée m1, marchandise de 7 litres coûtant 20 €, avec une espace après la virgule.',
            'm1 = Marchandise(20, 7)',
            [
              'Le constructeur reçoit d’abord le prix, puis le volume.',
              'Ne confonds pas les litres et les euros.'
            ],
            ['Le prix p vaut 20.', 'Le volume v vaut 7.', 'm1 = Marchandise(20, 7).'],
            undefined,
            { accepted: ['m1=Marchandise(20,7)', 'm1 = Marchandise(20,7)'] }
          ),
          p(
            '3',
            'Calculer le ratio',
            'Écris la méthode ratio(self) -> float qui renvoie le rapport prix/volume. Adaptation : tester crée la marchandise et renvoie son ratio.',
            'tester',
            `${marchandiseSimple}
    def ratio(self) -> float:
        pass

# Adaptateur de test
def tester(p, v):
    return Marchandise(p, v).ratio()
`,
            `${ratioSolution}
def tester(p, v):
    return Marchandise(p, v).ratio()
`,
            [
              [[100, 10], 10.0],
              [[250, 20], 12.5],
              [[7, 2], 3.5]
            ],
            [
              'La méthode lit deux attributs de l’objet.',
              'La division entière // perdrait la partie décimale.'
            ],
            [
              'Une méthode reçoit l’objet en premier paramètre self.',
              'Le ratio est self.prix / self.volume ; l’opérateur / donne un flottant.',
              'return self.prix / self.volume ; le volume est non nul grâce à l’assertion du constructeur.'
            ]
          ),
          p(
            '4',
            'Additionner les prix',
            'Écris prixListe(tab: list) -> int qui renvoie le prix cumulé des marchandises de tab. Adaptation : tester crée les marchandises à partir de couples [prix, volume].',
            'tester',
            `${marchandiseSimple}
def prixListe(tab: list) -> int:
    pass

# Adaptateur de test
def tester(couples):
    return prixListe([Marchandise(p, v) for p, v in couples])
`,
            `${marchandiseSimple}
def prixListe(tab: list) -> int:
    total = 0
    for m in tab:
        total = total + m.prix
    return total

def tester(couples):
    return prixListe([Marchandise(p, v) for p, v in couples])
`,
            [
              [[[]], 0],
              [
                [
                  [
                    [100, 10],
                    [250, 20]
                  ]
                ],
                350
              ],
              [[[[7, 3]]], 7]
            ],
            [
              'Le tableau contient des objets : c’est leur attribut prix qui s’additionne.',
              'Un tableau vide doit donner 0.'
            ],
            [
              'On initialise total = 0.',
              'Pour chaque marchandise m de tab, on ajoute m.prix.',
              'On renvoie total ; sum(m.prix for m in tab) est une écriture équivalente.'
            ]
          ),
          a(
            '5',
            'Énumérer les chargements',
            'Liste toutes les combinaisons de m1 à m4 qui tiennent dans 100 litres et leur prix. Contrôle : donne en JSON la combinaison de prix maximal, par exemple ["m2","m4"], dans l’ordre des numéros.',
            '["m1","m2"]',
            [
              'Commence par les marchandises seules, puis les paires, puis les triplets.',
              'Élimine une combinaison dès que son volume dépasse 100 litres.'
            ],
            [
              'Seules : m1 (20 L, 40 €), m2 (70 L, 210 €), m3 (40 L, 160 €), m4 (50 L, 50 €).',
              'Paires possibles : m1+m2 (90 L, 250 €), m1+m3 (60 L, 200 €), m1+m4 (70 L, 90 €), m3+m4 (90 L, 210 €) ; m2+m3, m2+m4 et tous les triplets dépassent 100 L.',
              'Le maximum est m1+m2 pour 250 €, mieux que les 200 € du chargement glouton.'
            ],
            'Écris toutes les combinaisons possibles avec leur volume et leur prix, puis la combinaison qui maximise le prix.'
          ),
          a(
            '6',
            'Qualifier l’algorithme',
            'Quel qualificatif de la liste s’applique le mieux à ChargementGlouton ? Un mot.',
            'glouton',
            [
              'L’algorithme fait à chaque étape le choix qui semble le meilleur sur le moment.',
              'Il ne revient jamais sur un choix, même si cela empêche un meilleur total.'
            ],
            [
              'À chaque étape, on prend la marchandise de meilleur prix volumique qui rentre encore.',
              'Ce choix localement optimal n’est jamais remis en cause.',
              'C’est un algorithme glouton ; l’exemple montre qu’il ne donne pas toujours l’optimum.'
            ]
          ),
          p(
            '7',
            'Compléter le tri',
            'Complète tri(tab) pour trier en place par ratio décroissant. Recopie d’abord ta méthode ratio de la question 3. Adaptation : tester renvoie les couples [prix, volume] après le tri.',
            'tester',
            `${ratioACopier}
def tri(tab: list) -> None:
    n = len(tab)
    for i in range(1, n):
        marchandise = tab[i]
        j = i-1
        while ... and ... > ... :
            tab[j+1] = ...
            j = ...
        tab[j+1] = marchandise

# Adaptateur de test
def tester(couples):
    tab = [Marchandise(p, v) for p, v in couples]
    tri(tab)
    return [[m.prix, m.volume] for m in tab]
`,
            `${ratioSolution}
${triSolution}
def tester(couples):
    tab = [Marchandise(p, v) for p, v in couples]
    tri(tab)
    return [[m.prix, m.volume] for m in tab]
`,
            [
              [
                [
                  [
                    [100, 10],
                    [250, 20],
                    [30, 1]
                  ]
                ],
                [
                  [30, 1],
                  [250, 20],
                  [100, 10]
                ]
              ],
              [[[]], []],
              [
                [
                  [
                    [10, 1],
                    [20, 2],
                    [50, 1]
                  ]
                ],
                [
                  [50, 1],
                  [10, 1],
                  [20, 2]
                ]
              ]
            ],
            [
              'L’élément mis de côté remonte tant que son voisin de gauche est moins intéressant que lui.',
              'Vérifie l’indice j avant d’accéder à tab[j].'
            ],
            [
              'La condition est j >= 0 and marchandise.ratio() > tab[j].ratio() : on s’arrête au début du tableau ou devant un ratio au moins égal.',
              'Dans la boucle, tab[j+1] = tab[j] décale l’élément vers la droite, puis j = j-1.',
              'À la sortie, tab[j+1] = marchandise place l’élément ; la comparaison stricte conserve l’ordre des ratios égaux.'
            ]
          ),
          a(
            '8',
            'Nommer le tri et son coût',
            'Donne le nom du tri et son coût dans le pire des cas, séparés par une virgule (par exemple « fusion, logarithmique »).',
            'insertion, quadratique',
            [
              'Observe comment chaque nouvel élément est placé dans la partie déjà triée.',
              'Dans le pire cas, chaque élément remonte jusqu’au début.'
            ],
            [
              'On insère tab[i] dans la partie gauche déjà triée en décalant les éléments : c’est le tri par insertion.',
              'Dans le pire cas, l’élément i nécessite i décalages, soit 1 + 2 + … + (n−1) = n(n−1)/2 opérations.',
              'Le coût est quadratique, en O(n²).'
            ],
            undefined,
            { accepted: ['insertion,quadratique'] }
          ),
          p(
            '9',
            'Programmer le chargement glouton',
            'Complète charge(tab, volume) selon ChargementGlouton et renvoie la liste des marchandises chargées. Recopie ta méthode ratio (question 3) et ta fonction tri (question 7). Adaptation : tester renvoie les couples [prix, volume] chargés.',
            'tester',
            `${ratioACopier}
def tri(tab: list) -> None:
    pass  # recopie ici ta fonction de la question 7

def charge(tab: list, volume: int) -> list:
    tri(tab)
    chargement = []
    n = len(tab)
    # for ... :
    #     if ... :
    #         ...
    #         ...
    return ...
${adaptateurCharge('charge(tab, volume)')}`,
            `${ratioSolution}
${triSolution}
def charge(tab: list, volume: int) -> list:
    tri(tab)
    chargement = []
    n = len(tab)
    for i in range(n):
        if tab[i].volume <= volume:
            chargement.append(tab[i])
            volume = volume - tab[i].volume
    return chargement
${adaptateurCharge('charge(tab, volume)')}`,
            [
              [
                [
                  [
                    [100, 10],
                    [100, 10],
                    [250, 20]
                  ],
                  25
                ],
                [[250, 20]]
              ],
              [
                [
                  [
                    [40, 20],
                    [210, 70],
                    [160, 40],
                    [50, 50]
                  ],
                  100
                ],
                [
                  [160, 40],
                  [40, 20]
                ]
              ],
              [[[[5, 1]], 0], []]
            ],
            [
              'Le paramètre volume joue le rôle de v_restant : il doit diminuer.',
              'Une marchandise trop grosse est seulement ignorée : on continue avec les suivantes.'
            ],
            [
              'Après le tri, on parcourt les indices i de 0 à n−1.',
              'Si tab[i].volume <= volume, on ajoute tab[i] à chargement et on retire son volume.',
              'On renvoie chargement. Sur m1 à m4 et 100 L, on retrouve m3 puis m1 pour 200 €.'
            ]
          ),
          p(
            '10',
            'Chargement optimal récursif',
            'Complète chargeOptimale(tab, v_restant, i). Recopie ta fonction prixListe (question 4). Adaptation : tester appelle chargeOptimale(tab, volume, 0) et renvoie les couples [prix, volume] choisis.',
            'tester',
            `${marchandiseSimple}
def prixListe(tab: list) -> int:
    pass  # recopie ici ta fonction de la question 4

def chargeOptimale(tab: list, v_restant: int, i: int) -> list:
    if i>=...:
        return ...
    else:
        if tab[i].volume > v_restant:
            return chargeOptimale(tab, v_restant, i+1)
        else:
            option1 = chargeOptimale(tab, ..., ...)
            option2 = [tab[i]] + chargeOptimale(tab, ..., ...)
            if prixListe(option1) > prixListe(option2):
                return ...
            else:
                return ...
${adaptateurCharge('chargeOptimale(tab, volume, 0)')}`,
            `${marchandiseSimple}
def prixListe(tab: list) -> int:
    total = 0
    for m in tab:
        total = total + m.prix
    return total

def chargeOptimale(tab: list, v_restant: int, i: int) -> list:
    if i>=len(tab):
        return []
    else:
        if tab[i].volume > v_restant:
            return chargeOptimale(tab, v_restant, i+1)
        else:
            option1 = chargeOptimale(tab, v_restant, i+1)
            option2 = [tab[i]] + chargeOptimale(tab, v_restant - tab[i].volume, i+1)
            if prixListe(option1) > prixListe(option2):
                return option1
            else:
                return option2
${adaptateurCharge('chargeOptimale(tab, volume, 0)')}`,
            [
              [
                [
                  [
                    [100, 10],
                    [100, 10],
                    [250, 20]
                  ],
                  25
                ],
                [[250, 20]]
              ],
              [
                [
                  [
                    [60, 10],
                    [50, 8],
                    [45, 7],
                    [10, 1]
                  ],
                  16
                ],
                [
                  [50, 8],
                  [45, 7],
                  [10, 1]
                ]
              ],
              [[[], 10], []]
            ],
            [
              'Le cas de base correspond à l’épuisement des marchandises.',
              'Seule l’option qui prend tab[i] réduit le volume disponible.'
            ],
            [
              'Cas de base : if i >= len(tab): return [].',
              'option1 ne prend pas tab[i] : chargeOptimale(tab, v_restant, i+1) ; option2 le prend : [tab[i]] + chargeOptimale(tab, v_restant - tab[i].volume, i+1).',
              'On renvoie option1 si son prix est strictement supérieur, sinon option2. Cette exploration de toutes les possibilités est exacte mais exponentielle en n.'
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Domaine skiable Le Lièvre Blanc',
        context: `Annexe : classe Piste(nom, denivele, longueur) avec les attributs nom, denivele (mètres), longueur (kilomètres), couleur = '' et ouverte = True ; méthodes get_nom, get_longueur, set_couleur (à compléter) et get_couleur. Classe Domaine(a) avec nom = a et pistes = [] ; méthodes ajouter_piste(nom_piste, denivele, longueur), qui ajoute un objet Piste, et get_pistes(), qui renvoie self.pistes.
Pistes ajoutées à lievre_blanc = Domaine("Le Lièvre Blanc"), (nom, dénivelé, longueur) : Aveyrole 62 9.2 ; Verneys 10 2.5 ; Vincendières 45 3 ; Ribon 70 6.1 ; Esseillon 8 1.8 ; Petit Bonheur 310 4.6 ; Aigle Royal 85 10.1 ; Château enneigé 54 10.7 ; Sallanches 78 12.7 ; Forêt 145 2.6 ; Hermine 27 7.5 ; Rois mages 42 5.5 ; Diablotin 76 6.8 ; Duvallon 200 3.4.
Couleur selon le dénivelé : 'noire' si ≥ 100 m ; 'rouge' si < 100 et ≥ 70 ; 'bleue' si < 70 et ≥ 40 ; 'verte' si < 40. Les couleurs sont attribuées par : for piste in lievre_blanc.get_pistes(): piste.set_couleur().

semi_marathon(L) : distance = ... ; liste_pistes = lievre_blanc.get_pistes() ; for nom in L : for piste in liste_pistes : if piste.get_nom() == ... : distance = distance + ... ; return ... (True si la distance totale dépasse strictement 21,1 km).

Graphe (sommets = postes de secours, arêtes = pistes en km) :
domaine = {'A': {'G': 7.5, 'H': 6.8}, 'B': {'C': 3.0, 'D': 9.2, 'E': 1.8, 'F': 4.6}, 'C': {'B': 3.0, 'D': 2.5, 'E': 6.1, 'G': 10.7}, 'D': {'B': 9.2, 'C': 2.5}, 'E': {'B': 1.8, 'C': 6.1, 'F': 10.1, 'G': 12.7}, 'F': {'B': 4.6, 'E': 10.1, 'G': 2.6, 'H': 3.4}, 'G': {'A': 7.5, 'C': 10.7, 'E': 12.7, 'F': 2.6, 'H': 5.5}, 'H': {'A': 6.8, 'F': 3.4, 'G': 5.5}}
Pistes des arêtes : D–C Verneys, C–G Château enneigé, G–A Hermine, D–B Aveyrole, B–C Vincendières, C–E Ribon, B–E Esseillon, E–G Sallanches, E–F Aigle Royal, G–F Forêt, G–H Rois mages, A–H Diablotin, F–H Duvallon, B–F Petit Bonheur.

parcours(G, depart, chemin=[], lst_chemins=[]) (8 lignes) : si chemin est vide, chemin = [depart] ; pour chaque sommet de voisins(G, depart) absent de chemin : ligne 6, lst_chemins.append(chemin + [sommet]) ; ligne 7, parcours(G, sommet, chemin + [sommet]) ; ligne 8, return lst_chemins. Elle renvoie tous les chemins partant de depart sans repasser par un sommet.
plus_court(G, depart, arrivee) : liste_chemins = parcours_dep_arr(G, depart, arrivee) ; chemin_plus_court = ... ; minimum = longueur_chemin(G, chemin_plus_court) ; boucle sur liste_chemins avec mise à jour si ... ; return chemin_plus_court.
Un pisteur doit aller de D à A en ski de fond en minimisant la distance.`,
        questions: [
          a(
            '1',
            'Inventorier les attributs',
            'Après avoir listé les attributs de Piste avec leur type, contrôle : combien d’attributs possède un objet Piste ? Un entier.',
            '5',
            [
              'Les attributs sont créés dans __init__ avec la notation self.',
              'Les paramètres du constructeur ne sont pas les seuls attributs.'
            ],
            [
              'Trois attributs viennent des paramètres : nom (str), denivele (int, en mètres), longueur (float, en kilomètres).',
              'Deux sont initialisés par défaut : couleur (str, vide au départ) et ouverte (bool, True).',
              'Un objet Piste a donc 5 attributs.'
            ],
            'Liste les attributs de la classe Piste en précisant le type de chacun.'
          ),
          p(
            '2',
            'Attribuer la couleur',
            'Écris la méthode set_couleur(self) qui affecte à couleur la chaîne correspondant au dénivelé. Adaptation : tester crée une piste du dénivelé donné et renvoie sa couleur.',
            'tester',
            `${pisteClasses('        pass  # À compléter')}
# Adaptateur de test
def tester(denivele):
    piste = Piste('Test', denivele, 1.0)
    piste.set_couleur()
    return piste.get_couleur()
`,
            `${pisteClasses(`        if self.denivele >= 100:
            self.couleur = 'noire'
        elif self.denivele >= 70:
            self.couleur = 'rouge'
        elif self.denivele >= 40:
            self.couleur = 'bleue'
        else:
            self.couleur = 'verte'`)}
def tester(denivele):
    piste = Piste('Test', denivele, 1.0)
    piste.set_couleur()
    return piste.get_couleur()
`,
            [
              [[100], 'noire'],
              [[99], 'rouge'],
              [[70], 'rouge'],
              [[69], 'bleue'],
              [[40], 'bleue'],
              [[39], 'verte']
            ],
            [
              'Teste les seuils du plus grand au plus petit pour n’écrire qu’une comparaison par cas.',
              'Vérifie les valeurs exactement égales aux seuils 100, 70 et 40.'
            ],
            [
              'Si self.denivele >= 100, la piste est noire.',
              'Sinon, elif self.denivele >= 70 donne rouge, puis elif self.denivele >= 40 donne bleue : les bornes supérieures sont garanties par les tests précédents.',
              'Le cas restant (else) donne verte. La méthode modifie self.couleur et ne renvoie rien.'
            ]
          ),
          a(
            '3',
            'Type renvoyé par get_pistes',
            'Quel est le type de lievre_blanc.get_pistes() ?',
            'D',
            [
              'Regarde l’attribut renvoyé et la manière dont il est rempli.',
              'ajouter_piste reçoit un nom mais n’ajoute pas ce nom.'
            ],
            [
              'get_pistes renvoie self.pistes, initialisée à [] : c’est une liste.',
              'ajouter_piste y ajoute Piste(nom_piste, denivele, longueur), un objet.',
              'Proposition D : une liste d’objets de type Piste.'
            ],
            undefined,
            {
              choices: [
                { value: 'A', label: 'A : une chaîne de caractères' },
                { value: 'B', label: 'B : un objet de type Piste' },
                { value: 'C', label: 'C : une liste de chaînes de caractères' },
                { value: 'D', label: 'D : une liste d’objets de type Piste' }
              ]
            }
          ),
          p(
            '4',
            'Fermer les pistes vertes',
            'Écris le programme qui affecte False à l’attribut ouverte de toutes les pistes vertes. Adaptation : place-le dans fermer_vertes(lievre_blanc) ; tester crée un domaine dont les couleurs sont déjà attribuées et renvoie [nom, ouverte] pour chaque piste.',
            'tester',
            `${pisteClasses(sansCouleur)}
def fermer_vertes(lievre_blanc):
    pass
${domaineCouleurs(`fermer_vertes(d)
    return [[p.get_nom(), p.ouverte] for p in d.get_pistes()]`)}`,
            `${pisteClasses(sansCouleur)}
def fermer_vertes(lievre_blanc):
    for piste in lievre_blanc.get_pistes():
        if piste.get_couleur() == 'verte':
            piste.ouverte = False
${domaineCouleurs(`fermer_vertes(d)
    return [[p.get_nom(), p.ouverte] for p in d.get_pistes()]`)}`,
            [
              [
                [
                  [
                    ['P1', 'verte'],
                    ['P2', 'noire'],
                    ['P3', 'verte']
                  ]
                ],
                [
                  ['P1', false],
                  ['P2', true],
                  ['P3', false]
                ]
              ],
              [
                [
                  [
                    ['Q', 'bleue'],
                    ['R', 'rouge']
                  ]
                ],
                [
                  ['Q', true],
                  ['R', true]
                ]
              ],
              [[[]], []]
            ],
            [
              'Parcours la liste des pistes du domaine, comme pour l’attribution des couleurs.',
              'Seules les pistes vertes changent : les autres doivent rester ouvertes.'
            ],
            [
              'for piste in lievre_blanc.get_pistes(): parcourt tous les objets Piste.',
              "if piste.get_couleur() == 'verte': sélectionne les pistes concernées.",
              'piste.ouverte = False les ferme ; les couleurs doivent avoir été attribuées auparavant par set_couleur.'
            ]
          ),
          p(
            '5',
            'Lister les pistes d’une couleur',
            'Écris pistes_de_couleur(lst, couleur) qui renvoie la liste des noms des pistes de lst ayant cette couleur (ordre des paramètres de l’exemple du sujet). Adaptation : tester crée des pistes de couleurs déjà attribuées.',
            'tester',
            `${pisteClasses(sansCouleur)}
def pistes_de_couleur(lst, couleur):
    pass
${domaineCouleurs('return pistes_de_couleur(d.get_pistes(), couleur)')}`,
            `${pisteClasses(sansCouleur)}
def pistes_de_couleur(lst, couleur):
    noms = []
    for piste in lst:
        if piste.get_couleur() == couleur:
            noms.append(piste.get_nom())
    return noms
${domaineCouleurs('return pistes_de_couleur(d.get_pistes(), couleur)')}`,
            [
              [
                [
                  [
                    ['P1', 'verte'],
                    ['P2', 'noire'],
                    ['P3', 'noire']
                  ],
                  'noire'
                ],
                ['P2', 'P3']
              ],
              [
                [
                  [
                    ['P1', 'verte'],
                    ['P2', 'noire']
                  ],
                  'rouge'
                ],
                []
              ],
              [[[['X', 'bleue']], 'bleue'], ['X']]
            ],
            [
              'La fonction renvoie des noms : extrais-les des objets retenus.',
              'Ajouter l’objet piste lui-même ne donnerait pas une liste de chaînes.'
            ],
            [
              'On crée une liste vide de noms.',
              'Pour chaque piste de lst dont get_couleur() vaut couleur, on ajoute piste.get_nom().',
              'On renvoie la liste ; l’ordre des pistes de lst est conservé.'
            ]
          ),
          p(
            '6',
            'Compléter semi_marathon',
            'Complète semi_marathon(L) : True si la longueur totale des pistes nommées dans L dépasse strictement 21,1 km. Les classes et le domaine lievre_blanc de l’annexe sont fournis.',
            'semi_marathon',
            `${pisteClasses(sansCouleur)}
${lievreBlanc}
def semi_marathon(L):
    distance = ...
    liste_pistes = lievre_blanc.get_pistes()
    for nom in L:
        for piste in liste_pistes:
            if piste.get_nom() == ...:
                distance = distance + ...
    return ...
`,
            `${pisteClasses(sansCouleur)}
${lievreBlanc}
def semi_marathon(L):
    distance = 0
    liste_pistes = lievre_blanc.get_pistes()
    for nom in L:
        for piste in liste_pistes:
            if piste.get_nom() == nom:
                distance = distance + piste.get_longueur()
    return distance > 21.1
`,
            [
              [[['Verneys', 'Château enneigé', 'Rois mages', 'Diablotin']], true],
              [[['Esseillon', 'Aigle Royal', 'Duvallon']], false],
              [[[]], false],
              [[['Sallanches', 'Aigle Royal']], true]
            ],
            [
              'Pour chaque nom de L, il faut retrouver l’objet Piste correspondant.',
              'Le résultat attendu est un booléen, pas une distance.'
            ],
            [
              'distance commence à 0.',
              'On compare piste.get_nom() au nom cherché, puis on ajoute piste.get_longueur().',
              'return distance > 21.1 : 2,5 + 10,7 + 5,5 + 6,8 = 25,5 donne True ; 1,8 + 10,1 + 3,4 = 15,3 donne False.'
            ]
          ),
          a(
            '7',
            'Lire un poids dans le dictionnaire',
            'Écris l’instruction qui affiche la longueur de la piste allant de E à F, avec des apostrophes.',
            "print(domaine['E']['F'])",
            [
              'domaine[s] est lui-même un dictionnaire des voisins de s.',
              'La longueur est la valeur associée au voisin.'
            ],
            [
              "domaine['E'] vaut {'B': 1.8, 'C': 6.1, 'F': 10.1, 'G': 12.7}.",
              "domaine['E']['F'] vaut 10.1, la longueur de la piste Aigle Royal.",
              "L’instruction est print(domaine['E']['F'])."
            ],
            undefined,
            { accepted: ['print(domaine["E"]["F"])'] }
          ),
          p(
            '8',
            'Lister les voisins',
            'Écris voisins(G, s) qui renvoie la liste des voisins du sommet s dans le graphe G.',
            'voisins',
            'def voisins(G, s):\n    pass',
            voisinsSolution,
            [
              [
                [domaine, 'B'],
                ['C', 'D', 'E', 'F']
              ],
              [
                [domaine, 'A'],
                ['G', 'H']
              ],
              [[{ X: {} }, 'X'], []]
            ],
            [
              'Les voisins sont les clés du dictionnaire associé à s.',
              'La fonction doit renvoyer une liste, pas un dictionnaire.'
            ],
            [
              'G[s] est le dictionnaire {voisin: longueur} du sommet s.',
              'Ses clés sont les voisins ; parcourir un dictionnaire donne ses clés.',
              'return list(G[s].keys()) (ou [v for v in G[s]]).'
            ]
          ),
          p(
            '9',
            'Mesurer un chemin',
            'Complète longueur_chemin(G, chemin) qui renvoie la longueur totale en kilomètres d’un chemin donné par la liste de ses sommets.',
            'longueur_chemin',
            `def longueur_chemin(G, chemin):
    precedent = ...
    longueur = 0
    for i in range(1, len(chemin)):
        longueur = longueur + ...
        precedent = ...
    return ...
`,
            longueurSolution,
            [],
            [
              'Chaque tour de boucle ajoute une arête : celle qui va de precedent à chemin[i].',
              'Si precedent n’est pas mis à jour, toutes les arêtes partent du premier sommet.'
            ],
            [
              'precedent = chemin[0] : le premier sommet du chemin.',
              'Dans la boucle : longueur = longueur + G[precedent][chemin[i]], puis precedent = chemin[i].',
              'return longueur. Pour B, E, F, H : 1,8 + 10,1 + 3,4 = 15,3.'
            ],
            approx([
              [[domaine, ['B', 'E', 'F', 'H']], 15.3],
              [[domaine, ['D']], 0],
              [[domaine, ['D', 'C', 'G']], 13.2],
              [[ligne, ['X', 'Y', 'X']], 4]
            ])
          ),
          a(
            '10',
            'Repérer l’appel récursif',
            'Après ton explication, contrôle : quel numéro de ligne de parcours contient l’appel récursif ?',
            '7',
            [
              'Une fonction récursive contient un appel à elle-même.',
              'Ne confonds pas l’appel de voisins avec un appel récursif.'
            ],
            [
              'parcours appelle parcours(G, sommet, chemin + [sommet]) à la ligne 7.',
              'Chaque appel prolonge le chemin d’un sommet non encore visité ; le chemin ne peut pas dépasser le nombre de sommets.',
              'La récursion s’arrête quand tous les voisins sont déjà dans le chemin : la boucle ne fait alors plus d’appel.'
            ],
            'Explique en quoi la fonction parcours est récursive et pourquoi ses appels se terminent.'
          ),
          p(
            '11',
            'Filtrer les chemins vers l’arrivée',
            'Complète parcours_dep_arr(G, depart, arrivee) : liste sans doublon des chemins partant de depart et se terminant par arrivee. Recopie ta fonction voisins (question 8) ; parcours est fournie.',
            'parcours_dep_arr',
            `def voisins(G, s):
    pass  # recopie ici ta fonction de la question 8

${parcoursDonne}
def parcours_dep_arr(G, depart, arrivee):
    liste = parcours(G, depart)
    ...
`,
            `${voisinsSolution}
${parcoursDonne}
${depArrSolution}`,
            [
              [
                [carre, 'A', 'D'],
                [
                  ['A', 'B', 'C', 'D'],
                  ['A', 'B', 'D'],
                  ['A', 'C', 'B', 'D'],
                  ['A', 'C', 'D']
                ]
              ],
              [[ligne, 'X', 'Z'], [['X', 'Y', 'Z']]],
              [[{ P: { Q: 1 }, Q: { P: 1 }, R: {} }, 'P', 'R'], []]
            ],
            [
              'Un chemin se termine par arrivee quand son dernier élément vaut arrivee.',
              'Avant d’ajouter un chemin au résultat, vérifie qu’il n’y est pas déjà.'
            ],
            [
              'On crée une liste resultat vide.',
              'Pour chaque chemin de liste : si chemin[-1] == arrivee et chemin not in resultat, on l’ajoute.',
              'return resultat. Avec la liste par défaut partagée du sujet, des appels successifs accumulent les chemins : c’est l’origine des doublons.'
            ]
          ),
          p(
            '12',
            'Choisir le plus court',
            'Complète plus_court(G, depart, arrivee). Recopie voisins (question 8), longueur_chemin (question 9) et parcours_dep_arr (question 11) ; parcours est fournie.',
            'plus_court',
            `def voisins(G, s):
    pass  # recopie ici ta fonction de la question 8

def longueur_chemin(G, chemin):
    pass  # recopie ici ta fonction de la question 9

${parcoursDonne}
def parcours_dep_arr(G, depart, arrivee):
    pass  # recopie ici ta fonction de la question 11

def plus_court(G, depart, arrivee):
    liste_chemins = parcours_dep_arr(G, depart, arrivee)
    chemin_plus_court = ...
    minimum = longueur_chemin(G, chemin_plus_court)
    for chemin in liste_chemins:
        longueur = longueur_chemin(G, chemin)
        if ...:
            minimum = ...
            chemin_plus_court = ...
    return chemin_plus_court
`,
            `${voisinsSolution}
${longueurSolution}
${parcoursDonne}
${depArrSolution}
def plus_court(G, depart, arrivee):
    liste_chemins = parcours_dep_arr(G, depart, arrivee)
    chemin_plus_court = liste_chemins[0]
    minimum = longueur_chemin(G, chemin_plus_court)
    for chemin in liste_chemins:
        longueur = longueur_chemin(G, chemin)
        if longueur < minimum:
            minimum = longueur
            chemin_plus_court = chemin
    return chemin_plus_court
`,
            [
              [
                [domaine, 'D', 'A'],
                ['D', 'C', 'B', 'F', 'G', 'A']
              ],
              [
                [detour, 'S', 'V'],
                ['S', 'U', 'V']
              ],
              [
                [ligne, 'X', 'Z'],
                ['X', 'Y', 'Z']
              ]
            ],
            [
              'On initialise le meilleur candidat avec un chemin existant de la liste.',
              'La mise à jour du minimum et celle du chemin doivent se faire ensemble.'
            ],
            [
              'chemin_plus_court = liste_chemins[0] : un premier candidat, dont on calcule la longueur.',
              'Dans la boucle, if longueur < minimum: minimum = longueur et chemin_plus_court = chemin.',
              'De D à A, on obtient D, C, B, F, G, A pour 20,2 km (Verneys, Vincendières, Petit Bonheur, Forêt, Hermine).'
            ]
          ),
          a(
            '13',
            'Critiquer le critère de distance',
            'Après ta rédaction, contrôle : quelle donnée de l’annexe, absente du dictionnaire domaine, faudrait-il intégrer au poids des arêtes pour mieux estimer la durée du trajet ?',
            'denivele',
            [
              'En ski de fond, un kilomètre ne prend pas le même temps selon le relief.',
              'Le dictionnaire ne connaît que les longueurs.'
            ],
            [
              'Le chemin le plus court en distance peut emprunter des pistes très pentues ou difficiles (Petit Bonheur : 310 m de dénivelé), plus lentes à parcourir, voire fermées.',
              'L’objectif réel est d’arriver le plus vite : il faut estimer une durée par piste.',
              'Un meilleur poids combine longueur et dénivelé (ou difficulté), en écartant les pistes fermées ; on cherche alors le chemin de durée minimale.'
            ],
            'Explique pourquoi le choix de la distance minimale est discutable, puis propose un meilleur critère.',
            {
              choices: [
                { value: 'nom', label: 'Le nom de la piste' },
                { value: 'denivele', label: 'Le dénivelé de la piste' },
                { value: 'longueur', label: 'La longueur de la piste' }
              ]
            }
          )
        ]
      }
    ]
  }
};

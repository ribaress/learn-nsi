// Sujets Métropole 2022 complets (jour 1 et jour 2) : voir le contrat dans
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
function p(question, title, prompt, name, params, solution, cases, hints, resolution) {
  return python(
    title,
    prompt,
    name,
    `def ${name}(${params}):\n    pass`,
    solution,
    cases,
    hints,
    resolution,
    { question, guidance: hints[0], pitfall: hints[1] }
  );
}
// Variante avec un code de départ fourni (classe, primitives, fonction de vérification).
function pc(question, title, prompt, name, starter, solution, cases, hints, resolution) {
  return python(title, prompt, name, starter, solution, cases, hints, resolution, {
    question,
    guidance: hints[0],
    pitfall: hints[1]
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

// ---------------------------------------------------------------- Jour 1
const inventory1 = [
  'e1:1',
  'e1:2',
  'e1:3',
  'e1:4a',
  'e1:4b',
  'e1:5',
  'e2:1a',
  'e2:1b',
  'e2:2a',
  'e2:2b',
  'e2:3a',
  'e2:3b',
  'e2:4a',
  'e2:4b',
  'e3:1a',
  'e3:1b',
  'e3:2a',
  'e3:2b',
  'e3:3',
  'e3:4a',
  'e3:4b',
  'e3:4c',
  'e4:1',
  'e4:2',
  'e4:3',
  'e4:4',
  'e4:5',
  'e4:6',
  'e4:7',
  'e4:8',
  'e5:1',
  'e5:2a',
  'e5:2b',
  'e5:3a',
  'e5:3b',
  'e5:4'
];
const cinemaDb = `CREATE TABLE individu(id_ind INTEGER PRIMARY KEY,nom TEXT,prenom TEXT,naissance TEXT);
CREATE TABLE realisation(id_rea INTEGER PRIMARY KEY,titre TEXT,annee INTEGER,type TEXT);
CREATE TABLE emploi(id_emp INTEGER PRIMARY KEY,description TEXT,id_ind INTEGER REFERENCES individu(id_ind),id_rea INTEGER REFERENCES realisation(id_rea));
INSERT INTO individu VALUES(105,'Hulka','Daniel','01-06-1968'),(403,'Travis','Daniel','10-03-1968'),(688,'Crog','Daniel','07-07-1968'),(695,'Pollock','Daniel','24-08-1968'),(812,'Johnson','Denis','12-10-1962'),(813,'Johnson','Rita','05-02-1975');
INSERT INTO realisation VALUES(105,'Casino Imperial',2006,'action'),(325,'Ciel tombant',2012,'action'),(655,'Fantôme',2015,'action'),(950,'Mourir pour attendre',2021,'action');
INSERT INTO emploi VALUES(5398,'Acteur(James Bond)',688,655),(5399,'Acteur(James Bond)',688,950),(5410,'Scénariste',812,655),(5411,'Producteur',812,950),(5412,'Actrice',813,325);`;
const arbrePrimitives = `# Représentation adaptée : arbre vide = None ; nœud = [gauche, valeur, droit].
def est_vide(arbre):
    return arbre is None

def valeur_racine(arbre):
    return arbre[1]

def arbre_gauche(arbre):
    return arbre[0]

def arbre_droit(arbre):
    return arbre[2]

`;
const baseHelpers = `# Adaptation : la Base et le Joueur sont des dictionnaires ; les méthodes deviennent des fonctions.
def est_un_id_allie(base, identifiant):
    return identifiant in base['liste_des_id_de_l_equipe']

def incremente_score(base, n):
    base['score'] = base['score'] + n

def est_determine(participant):
    return participant['nb_de_tirs_emis'] > 500

`;
const collecteDebut = `def collecte_information(base, participant):
    if participant['equipe'] == base['equipe']:  # test 1
        for id in participant['liste_id_tirs_recus']:
            if est_un_id_allie(base, id):  # test 2
                incremente_score(base, -20)
            else:
                incremente_score(base, -10)
`;

// ---------------------------------------------------------------- Jour 2
const inventory2 = [
  'e1:1a',
  'e1:1b',
  'e1:1c',
  'e1:1d',
  'e1:1e',
  'e1:2a',
  'e1:2b',
  'e1:3a',
  'e1:3b',
  'e2:1a',
  'e2:1b',
  'e2:2',
  'e2:3a',
  'e2:3b',
  'e2:4',
  'e3:1a',
  'e3:1b',
  'e3:1c',
  'e3:1d',
  'e3:2a',
  'e3:2b',
  'e3:3a',
  'e3:3b',
  'e3:3c',
  'e3:3d',
  'e3:4a',
  'e3:4b',
  'e3:4c',
  'e3:4d',
  'e4:1a',
  'e4:1b',
  'e4:1c',
  'e4:1d',
  'e4:1e',
  'e4:2a',
  'e4:2b',
  'e4:2c',
  'e4:3a',
  'e4:3b',
  'e4:3c',
  'e4:4',
  'e5:1',
  'e5:2',
  'e5:3',
  'e5:4',
  'e5:5',
  'e5:6'
];
const noeudClass = `class Noeud:
    def __init__(self, g, v, d):
        self.gauche = g
        self.valeur = v
        self.droit = d

`;
const insVerif = `

# Vérification (ne pas modifier) : construit l'arbre avec ins puis le décrit en listes.
def forme(abr):
    if abr is None:
        return None
    return [forme(abr.gauche), abr.valeur, forme(abr.droit)]

def verifier(valeurs, v):
    abr = None
    for x in valeurs:
        abr = ins(x, abr)
    return forme(ins(v, abr))
`;
const construireArbre = `# Construit un arbre à partir de la forme [gauche, valeur, droit] (None = arbre vide).
def construire(forme):
    if forme is None:
        return None
    return Noeud(construire(forme[0]), forme[1], construire(forme[2]))

`;
const nbSupVerif = `

# Vérification (ne pas modifier) : renvoie [résultat, moins d'appels que la version initiale ?]
def verifier(forme, v):
    abr = construire(forme)
    def taille(a):
        return 0 if a is None else 1 + taille(a.gauche) + taille(a.droit)
    fonction = globals()['nb_sup']
    appels = [0]
    def compte(v, a):
        appels[0] += 1
        return fonction(v, a)
    globals()['nb_sup'] = compte
    try:
        resultat = compte(v, abr)
    finally:
        globals()['nb_sup'] = fonction
    return [resultat, appels[0] < 2 * taille(abr) + 1]
`;
const pileInterface = `# Interface de pile (adaptation : liste Python dont le sommet est la fin).
def creer_pile_vide():
    return []

def est_vide(p):
    return len(p) == 0

def empiler(p, element):
    p.append(element)

def depiler(p):
    return p.pop()

def sommet(p):
    return p[-1]

def taille(p):
    return len(p)

`;
const reduireSolution = `def reduire_triplet_au_sommet(p):
    a = depiler(p)
    b = depiler(p)
    c = sommet(p)
    if a % 2 != c % 2:
        empiler(p, b)
    empiler(p, a)
`;
const parcourirSolution = `def parcourir_pile_en_reduisant(p):
    q = creer_pile_vide()
    while taille(p) >= 3:
        reduire_triplet_au_sommet(p)
        e = depiler(p)
        empiler(q, e)
    while not est_vide(q):
        e = depiler(q)
        empiler(p, e)
    return p
`;
const pileVerif = (call) => `

# Vérification (ne pas modifier) : les piles sont écrites du haut vers le bas.
def verifier(haut_vers_bas):
    p = creer_pile_vide()
    for e in reversed(haut_vers_bas):
        empiler(p, e)
    r = ${call}
    return r[::-1]
`;
const celluleClass = `class Cellule:
    def __init__(self, murNord, murEst, murSud, murOuest):
        self.murs = {'N': murNord, 'E': murEst, 'S': murSud, 'O': murOuest}

`;
const grilleVerif = `

# Vérification (ne pas modifier) : [hauteur, longueurs des lignes, tous les murs présents, cellules distinctes]
def verifier(hauteur, longueur):
    g = construire_grille(hauteur, longueur)
    cellules = [c for ligne in g for c in ligne]
    complet = all(c.murs == {'N': True, 'E': True, 'S': True, 'O': True} for c in cellules)
    return [len(g), [len(ligne) for ligne in g], complet, len({id(c) for c in cellules}) == len(cellules)]
`;
const passageVerif = `

# Vérification (ne pas modifier) : murs [N, E, S, O] de chaque cellule après le passage.
def verifier(murs, c1_lig, c1_col, c2_lig, c2_col):
    grille = [[Cellule(*m) for m in ligne] for ligne in murs]
    creer_passage(grille, c1_lig, c1_col, c2_lig, c2_col)
    return [[[c.murs['N'], c.murs['E'], c.murs['S'], c.murs['O']] for c in ligne] for ligne in grille]
`;
const labyrintheDebut = `# Adaptation : creer_passage enregistre seulement le passage demandé.
passages = []

def creer_passage(c1_lig, c1_col, c2_lig, c2_col):
    passages.append(sorted([[c1_lig, c1_col], [c2_lig, c2_col]]))

`;
const labyrintheVerif = `

# Vérification (ne pas modifier) : liste triée des passages créés.
def verifier(ligne, colonne, haut, long):
    passages.clear()
    creer_labyrinthe(ligne, colonne, haut, long)
    return sorted(passages)
`;
const musiqueDb = `CREATE TABLE interpretes(id_interprete INTEGER PRIMARY KEY,nom TEXT,pays TEXT);
CREATE TABLE morceaux(id_morceau INTEGER PRIMARY KEY,titre TEXT,annee INTEGER,id_interprete INTEGER REFERENCES interpretes(id_interprete));
INSERT INTO interpretes VALUES(1,'Bob Dylan','États-Unis'),(2,'Aretha Franklin','États-Unis'),(3,'John Lennon','Angleterre'),(4,'The Beatles','Angleterre'),(5,'Nirvana','États-Unis');
INSERT INTO morceaux VALUES(1,'Like a Rolling Stone',1965,1),(2,'Respect',1967,2),(3,'Imagine',1970,3),(4,'Hey Jude',1968,4),(5,'Smells Like Teen Spirit',1991,5),(6,'I Want To hold Your Hand',1963,4);`;
const T = true,
  F = false;

export default {
  'annale-2022-ecrit-parentheses': {
    title: 'Métropole 2022 jour 1 — les cinq exercices',
    introduction:
      'Sujet intégral 22-NSIJ1ME1 (11 mai 2022) : parenthésage et piles, base de données de films, binaire et routage, arbres et « diviser pour régner », programmation objet.',
    prerequisites: [
      'Piles, files, parcours d’arbres et récursivité.',
      'Requêtes SQL, clés primaires et étrangères, jointures.',
      'Adresses IPv4, protocoles RIP et OSPF, classes Python.'
    ],
    adaptation:
      'Référence : 22-NSIJ1ME1, 14 pages, exercices pages 2 à 14. Au bac, le candidat traite 3 exercices sur 5 ; ici les cinq sont proposés. L’atelier Python de la question 3 de l’exercice 1 est repris de l’ancien extrait. Exercice 2 : six lignes d’emploi et deux individus Johnson sont des données ajoutées pour exécuter les requêtes. Exercice 4 : un arbre est représenté par None ou par une liste [gauche, valeur, droit]. Exercice 5 : les méthodes deviennent des fonctions sur des dictionnaires. Dessins, justifications et explications ont un brouillon sauvegardé et un contrôle court ciblé, sans notation automatique de la rédaction.',
    inventory: inventory1,
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Parenthèses, balises et piles',
        context: `Partie A. Une expression simplifiée ne garde que les parenthèses d’une expression arithmétique, dans l’ordre d’apparition : "(2+3)×(18/(4+2))" donne ( ) ( ( ) ).
La variable controleur vaut 0 au départ, augmente de 1 pour "(" et diminue de 1 pour ")". Pour A = "()(())" elle prend les valeurs 1, 0, 1, 2, 1, 0 : le parenthésage est correct.
B = "((()()" et C = "(()))(".
Partie B. Un texte HTML simplifié ne contient que des balises ouvrantes <nom> et fermantes </nom> (on ignore <br> ou <img>). Algorithme avec une pile initialement vide : une balise ouvrante est empilée ; pour une balise fermante, si la pile est vide le balisage est incorrect, sinon on dépile et on vérifie que les deux balises ont le même nom (sinon, balisage incorrect).
Exemple : pour "<p><em></p></em>", on empile <p> puis <em> ; </p> dépile <em> : les noms diffèrent, l’analyse s’arrête.`,
        questions: [
          a(
            '1',
            'File ou pile ?',
            'Les parenthèses de l’expression simplifiée sont retirées (pour être lues) dans le même ordre que celui de leur enregistrement. Ce comportement est-il celui d’une file ou d’une pile ? Réponds par un mot.',
            'file',
            [
              'Demande-toi quel élément sort en premier : le plus ancien ou le plus récent.',
              'Ne te laisse pas influencer par la suite de l’exercice, qui utilise une autre structure.'
            ],
            [
              'Les éléments sont lus dans l’ordre d’arrivée : le premier enregistré est le premier relu.',
              'C’est le principe FIFO (premier entré, premier sorti) ; une pile suit au contraire le principe LIFO.',
              'La structure décrite est une file, car le premier élément ajouté est le premier retiré (FIFO).'
            ],
            'Justifie ton choix en une ou deux phrases en citant le principe FIFO ou LIFO. La vérification ne porte que sur le nom de la structure.'
          ),
          a(
            '2',
            'Tracer B et C',
            'Écris les valeurs successives de controleur pendant l’analyse de B, puis de C, sous la forme [[valeurs pour B],[valeurs pour C]].',
            '[[1,2,3,2,3,2],[1,2,1,0,-1,0]]',
            [
              'Écris une valeur après chaque caractère, en partant de 0.',
              'Le controleur peut devenir négatif : ne t’arrête pas au premier problème pour cette trace.'
            ],
            [
              'Pour B = "((()()" : trois ouvertures donnent 1, 2, 3 ; puis ")" donne 2, "(" donne 3, ")" donne 2.',
              'Pour C = "(()))(" : 1, 2, puis trois fermetures 1, 0, −1, puis l’ouverture finale ramène à 0.',
              'B finit à 2 (fermetures manquantes) et C passe par −1 (fermeture prématurée) : [[1,2,3,2,3,2],[1,2,1,0,-1,0]].'
            ]
          ),
          { question: '3', reuse: 1 },
          a(
            '4a',
            'États successifs de la pile',
            'Pour l’expression "<p><em></em></p>", donne l’état de la pile après chaque balise lue. Chaque état est la liste des balises du bas vers le haut ; réponds par une liste JSON de quatre listes.',
            '[["<p>"],["<p>","<em>"],["<p>"],[]]',
            [
              'Une balise ouvrante s’ajoute au sommet ; une balise fermante retire le sommet.',
              'Écris un état après chacune des quatre balises, y compris la dernière.'
            ],
            [
              '<p> est empilée : [<p>] ; puis <em> : [<p>, <em>].',
              '</em> dépile <em> : les noms correspondent, il reste [<p>].',
              '</p> dépile <p> : la pile devient vide. États : [["<p>"],["<p>","<em>"],["<p>"],[]].'
            ],
            'Dessine les quatre piles successives comme dans l’exemple du sujet. La vérification compare seulement la liste des états.'
          ),
          a(
            '4b',
            'Condition de fin',
            'L’expression a été entièrement parcourue sans que l’analyse s’arrête. Quel doit être l’état de la pile pour conclure que le balisage est correct ? Réponds par un mot.',
            'vide',
            [
              'Chaque balise ouvrante encore dans la pile attend sa fermeture.',
              'Un parcours sans arrêt garantit seulement qu’aucune fermeture n’était fausse.'
            ],
            [
              'Pendant le parcours, chaque fermeture a trouvé l’ouverture correspondante au sommet.',
              'S’il reste un élément dans la pile, une balise ouvrante n’a jamais été fermée, par exemple "<p>".',
              'Le balisage est correct si la pile est vide à la fin du parcours.'
            ],
            'Rédige la condition et explique pourquoi une pile non vide signale une erreur. Le contrôle porte sur le mot attendu.'
          ),
          a(
            '5',
            'Taille maximale de la pile',
            'Une expression HTML correctement balisée contient 12 balises. Combien d’éléments la pile peut-elle contenir au maximum pendant l’analyse ?',
            '6',
            [
              'Dans une expression correcte, combien y a-t-il de balises ouvrantes ?',
              'Cherche l’expression qui empile le plus avant de dépiler.'
            ],
            [
              '12 balises correctement appariées comprennent 6 ouvrantes et 6 fermantes.',
              'Seules les ouvrantes sont empilées ; la pile est la plus haute si les 6 ouvrantes précèdent toutes les fermantes.',
              'La pile contient au maximum 6 éléments.'
            ]
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — Base de données de films',
        context: `Schéma : individu(id_ind, nom, prenom, naissance) ; realisation(id_rea, titre, annee, type) ; emploi(id_emp, description, #id_ind, #id_rea). Les clés primaires sont id_ind, id_rea et id_emp ; emploi.id_ind référence individu.id_ind et emploi.id_rea référence realisation.id_rea.
Extrait d’individu : (105,'Hulka','Daniel','01-06-1968'), (403,'Travis','Daniel','10-03-1968'), (688,'Crog','Daniel','07-07-1968'), (695,'Pollock','Daniel','24-08-1968').
Extrait de realisation : (105,'Casino Imperial',2006,'action'), (325,'Ciel tombant',2012,'action'), (655,'Fantôme',2015,'action'), (950,'Mourir pour attendre',2021,'action').
Requête 1 : UPDATE individu SET naissance = '02-03-1968' WHERE id_ind = 688 AND nom = 'Crog' AND prenom = 'Daniel';
Requête 2 : INSERT INTO individu VALUES (688, 'Crog', 'Daniel', '02-03-1968');
Adaptation : pour exécuter les requêtes, la base d’essai ajoute Denis Johnson (812), Rita Johnson (813) et cinq lignes d’emploi.`,
        questions: [
          a(
            '1a',
            'Lire une sélection',
            "Écris la ligne renvoyée par SELECT nom, prenom, naissance FROM individu WHERE nom = 'Crog'; sous la forme d’une liste JSON.",
            '["Crog","Daniel","07-07-1968"]',
            [
              'Le filtre ne garde que les lignes dont le nom vaut exactement Crog.',
              'Respecte l’ordre des colonnes écrit après SELECT.'
            ],
            [
              'Une seule ligne de l’extrait a pour nom Crog : celle d’identifiant 688.',
              'SELECT nom, prenom, naissance garde ces trois colonnes dans cet ordre et laisse id_ind de côté.',
              'Le résultat est ["Crog","Daniel","07-07-1968"].'
            ]
          ),
          s(
            '1b',
            'Films sortis après 2020',
            'Écris une requête qui renvoie le titre puis la clé primaire de chaque film sorti strictement après 2020.',
            cinemaDb,
            'SELECT titre, id_rea FROM realisation WHERE annee > 2020;',
            [['Mourir pour attendre', 950]],
            [
              'Repère la table qui contient l’année de sortie et la clé id_rea.',
              '« Strictement supérieure » exclut l’année 2020 elle-même.'
            ],
            [
              'Les films sont dans realisation ; la clé primaire de cette table est id_rea.',
              'Le filtre annee > 2020 ne garde que le film de 2021.',
              'Requête : SELECT titre, id_rea FROM realisation WHERE annee > 2020;'
            ]
          ),
          a(
            '2a',
            'Modifier une date de naissance',
            'Pour modifier la date de naissance de Daniel Crog, faut-il utiliser la requête 1 ou la requête 2 ? Réponds par le numéro.',
            '1',
            [
              'Une ligne existe déjà pour Daniel Crog : faut-il la modifier ou en créer une autre ?',
              'Regarde la clé primaire utilisée par la requête 2.'
            ],
            [
              'UPDATE modifie une ligne existante, ce que demande l’énoncé.',
              'La requête 2 insère une ligne de clé 688 alors que cette clé existe déjà : la contrainte de clé primaire la fait échouer.',
              'Il faut utiliser la requête 1 ; la requête 2 est refusée car id_ind = 688 est déjà utilisé.'
            ],
            'Justifie ton choix et explique pourquoi l’autre requête échoue. Le contrôle porte seulement sur le numéro de requête.'
          ),
          a(
            '2b',
            'Homonymes parfaits',
            'La relation individu peut-elle contenir deux individus ayant le même nom, le même prénom et la même date de naissance ? Réponds par oui ou non.',
            'oui',
            [
              'Quel attribut doit être unique dans individu ?',
              'Les autres attributs ne sont soumis à aucune contrainte d’unicité.'
            ],
            [
              'La clé primaire de individu est id_ind : seule cette valeur doit être différente d’une ligne à l’autre.',
              'nom, prenom et naissance peuvent donc se répéter.',
              'Oui : deux individus identiques sur ces trois attributs sont acceptés s’ils ont des id_ind différents.'
            ],
            'Rédige ta justification en citant la clé primaire. Le contrôle porte seulement sur oui ou non.'
          ),
          s(
            '3a',
            'Ajouter deux rôles',
            "Complète les insertions : ajoute dans emploi les lignes 5400 et 5401, de description 'Acteur(James Bond)', pour Daniel Crog dans 'Casino Imperial' puis dans 'Ciel tombant'. Tu peux écrire deux instructions INSERT.",
            cinemaDb,
            "INSERT INTO emploi VALUES (5400, 'Acteur(James Bond)', 688, 105), (5401, 'Acteur(James Bond)', 688, 325);",
            [
              [5400, 'Acteur(James Bond)', 688, 105],
              [5401, 'Acteur(James Bond)', 688, 325]
            ],
            [
              'Les deux valeurs manquantes sont des clés étrangères : id_ind puis id_rea.',
              'Utilise les identifiants numériques, pas les noms ni les titres.'
            ],
            [
              'Daniel Crog a pour id_ind 688.',
              'Casino Imperial a pour id_rea 105 et Ciel tombant 325.',
              "Les lignes complètes sont (5400, 'Acteur(James Bond)', 688, 105) et (5401, 'Acteur(James Bond)', 688, 325)."
            ],
            {
              verifyQuery: 'SELECT * FROM emploi WHERE id_emp IN (5400, 5401) ORDER BY id_emp;',
              ordered: true
            }
          ),
          a(
            '3b',
            'Ordre des insertions',
            'Pour ajouter un rôle de Daniel Crog dans le film « Docteur Yes », quelle relation faut-il compléter en premier : realisation ou emploi ?',
            'realisation',
            [
              'La ligne d’emploi doit contenir un id_rea : à quoi doit-il faire référence ?',
              'Une clé étrangère ne peut pas désigner une ligne qui n’existe pas encore.'
            ],
            [
              'emploi.id_rea est une clé étrangère vers realisation.id_rea.',
              'Insérer d’abord l’emploi ferait référence à un film absent : la contrainte d’intégrité serait violée.',
              'Il faut d’abord créer le film dans realisation, puis le rôle dans emploi.'
            ],
            'Explique l’ordre des deux insertions en citant la contrainte de clé étrangère. Le contrôle porte sur le nom de la relation.'
          ),
          s(
            '4a',
            'Jointure des rôles de James Bond',
            "Complète la requête : elle renvoie le nom de l’acteur, le titre du film et son année pour tous les emplois de description 'Acteur(James Bond)'. Utilise FROM emploi et deux JOIN.",
            cinemaDb,
            "SELECT individu.nom, realisation.titre, realisation.annee FROM emploi JOIN individu ON emploi.id_ind = individu.id_ind JOIN realisation ON emploi.id_rea = realisation.id_rea WHERE emploi.description = 'Acteur(James Bond)';",
            [
              ['Crog', 'Fantôme', 2015],
              ['Crog', 'Mourir pour attendre', 2021]
            ],
            [
              'Chaque JOIN relie une clé étrangère d’emploi à la clé primaire d’une autre table.',
              'Préfixe les attributs ambigus par le nom de leur table.'
            ],
            [
              'emploi.id_ind = individu.id_ind associe chaque emploi à la personne.',
              'emploi.id_rea = realisation.id_rea associe chaque emploi au film.',
              'On sélectionne individu.nom, realisation.titre, realisation.annee et on filtre sur emploi.description.'
            ]
          ),
          s(
            '4b',
            'Emplois de Denis Johnson',
            'Écris une requête qui renvoie uniquement la description de tous les emplois de Denis Johnson (prénom Denis, nom Johnson).',
            cinemaDb,
            "SELECT emploi.description FROM emploi JOIN individu ON emploi.id_ind = individu.id_ind WHERE individu.nom = 'Johnson' AND individu.prenom = 'Denis';",
            [['Scénariste'], ['Producteur']],
            [
              'Le nom et le prénom sont dans individu, la description dans emploi.',
              'Une autre personne s’appelle aussi Johnson : filtre aussi sur le prénom.'
            ],
            [
              'Une jointure entre emploi et individu sur id_ind relie chaque description à une personne.',
              "Le filtre individu.nom = 'Johnson' AND individu.prenom = 'Denis' écarte Rita Johnson.",
              'SELECT emploi.description garde seulement la description, sans le film.'
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Binaire et routage',
        context: `Tables RIP (destination : métrique) d’un réseau de 5 routeurs A à E :
A : A 0, B 1, C 1, D 1, E 2.  B : A 1, B 0, C 2, D 1, E 2.  C : A 1, B 2, C 0, D 1, E 2.
D : A 1, B 1, C 1, D 0, E 1.  E : A 2, B 2, C 2, D 1, E 0.
OSPF : métrique = 10^8 / débit (en bps) ; 1 kbps = 10^3 bps, 1 Mbps = 10^6 bps. Tableau à compléter : 100 kbps → 1 000 ; 500 kbps → ? ; ? → 10 ; 100 Mbps → 1.
Réseau OSPF de la question 4 (liaisons et coûts) : F–G 10, F–H 5, F–I 20, H–I 10, H–J 1, G–J 2, G–L 10, J–L 5, I–J 10, I–K 5, J–K 2. Table incomplète de F : F 0, G 8, H 5, I ?, J ?, K ?, L ?.
Adaptation : le schéma du réseau OSPF est transcrit en liste de liaisons.`,
        questions: [
          a(
            '1a',
            'Binaire vers décimal',
            'Donne en écriture décimale pointée l’adresse IPv4 11000000.10101000.10000000.10000011.',
            '192.168.128.131',
            [
              'Convertis chaque octet séparément avec les poids 128, 64, 32, 16, 8, 4, 2, 1.',
              'Le dernier octet a deux bits à 1 à droite.'
            ],
            [
              '11000000 = 128 + 64 = 192 et 10101000 = 128 + 32 + 8 = 168.',
              '10000000 = 128 et 10000011 = 128 + 2 + 1 = 131.',
              'L’adresse est 192.168.128.131.'
            ]
          ),
          a(
            '1b',
            'Adresses du réseau A',
            'Les adresses du réseau A sont de la forme 192.168.128.x où seul le dernier octet change. Combien d’adresses différentes ce réseau comporte-t-il ?',
            '256',
            [
              'Combien de valeurs différentes un octet peut-il prendre ?',
              'La question porte sur les adresses possibles, pas sur le nombre de machines.'
            ],
            [
              'Le dernier octet occupe 8 bits.',
              'Il peut prendre 2^8 valeurs, de 0 à 255.',
              'Le réseau A comporte 256 adresses (dont l’adresse du réseau et celle de diffusion).'
            ]
          ),
          a(
            '2a',
            'Voisins du routeur A',
            'Donne, en liste JSON triée, les routeurs directement reliés au routeur A.',
            '["B","C","D"]',
            [
              'Avec RIP, la métrique compte les routeurs traversés.',
              'Un voisin direct est à une distance de 1.'
            ],
            [
              'Dans la table de A, les destinations à métrique 1 sont B, C et D.',
              'E est à métrique 2 : on l’atteint en passant par un intermédiaire.',
              'A est directement relié à ["B","C","D"].'
            ]
          ),
          a(
            '2b',
            'Liaisons entre les routeurs',
            'Donne la liste JSON triée de toutes les liaisons directes, chacune écrite avec ses deux lettres dans l’ordre alphabétique (exemple "AB").',
            '["AB","AC","AD","BD","CD","DE"]',
            [
              'Parcours chaque table et relève les destinations à métrique 1.',
              'Chaque liaison apparaît dans deux tables : ne la compte qu’une fois.'
            ],
            [
              'A est relié à B, C et D ; B à A et D ; C à A et D.',
              'D est relié à A, B, C et E ; E seulement à D.',
              'Les six liaisons sont ["AB","AC","AD","BD","CD","DE"].'
            ],
            'Dessine les 5 routeurs et leurs liaisons. Le contrôle vérifie seulement la liste des liaisons.'
          ),
          a(
            '3',
            'Compléter le tableau OSPF',
            'Donne la métrique associée à 500 kbps, puis le débit associé à la métrique 10 exprimé en Mbps, sous la forme [métrique, débit en Mbps].',
            '[200,10]',
            [
              'Convertis d’abord les débits en bps.',
              'La relation se renverse : débit = 10^8 / métrique.'
            ],
            [
              '500 kbps = 5 × 10^5 bps, donc métrique = 10^8 / (5 × 10^5) = 200.',
              'Métrique 10 : débit = 10^8 / 10 = 10^7 bps.',
              '10^7 bps = 10 Mbps : la réponse est [200,10].'
            ]
          ),
          a(
            '4a',
            'Chemin de F vers I',
            'Donne, sous forme de liste JSON de routeurs, le chemin suivi par OSPF de F jusqu’à I.',
            '["F","H","J","K","I"]',
            [
              'OSPF choisit le chemin dont la somme des coûts est minimale, pas le plus court en sauts.',
              'Compare la liaison directe à des chemins qui passent par H.'
            ],
            [
              'Liaison directe F–I : 20 ; F–H–I : 5 + 10 = 15 ; F–H–J–I : 5 + 1 + 10 = 16.',
              'F–H–J–K–I : 5 + 1 + 2 + 5 = 13 ; les chemins par G coûtent plus.',
              'Le chemin choisi est F, H, J, K, I, de coût 13.'
            ],
            'Rédige la justification en comparant les coûts des chemins. Le contrôle vérifie seulement le chemin.'
          ),
          a(
            '4b',
            'Table de routage de F',
            'Complète les métriques de la table de F pour I, J, K et L. Réponds par un objet JSON {"I":…, "J":…, "K":…, "L":…}.',
            '{"I":13,"J":6,"K":8,"L":11}',
            [
              'Pars de F–H (5) puis H–J (1) : J est un carrefour bon marché.',
              'La valeur pour G (8) te permet de vérifier ta méthode.'
            ],
            [
              'J : F–H–J = 6. G : F–H–J–G = 8, comme dans la table.',
              'K : F–H–J–K = 8 ; L : F–H–J–L = 11, moins que F–G–L = 20.',
              'I : 13 par K (question 4a). Table : {"I":13,"J":6,"K":8,"L":11}.'
            ]
          ),
          a(
            '4c',
            'Une panne qui fait passer par G',
            'Quel routeur, s’il tombe en panne, suffit pour que tous les échanges des autres réseaux vers F transitent par G ? Donne sa lettre.',
            'H',
            [
              'Sans panne, presque tous les meilleurs chemins vers F arrivent par H.',
              'Après la panne, compare pour I la liaison directe I–F au chemin I–K–J–G–F.'
            ],
            [
              'Si H tombe, F n’a plus que deux voisins : G (coût 10) et I (coût 20).',
              'Depuis I : I–F coûte 20 alors que I–K–J–G–F coûte 5 + 2 + 2 + 10 = 19. Depuis J, K, L et G, le passage par G est aussi le moins cher.',
              'La panne du routeur H suffit (la coupure de la seule liaison F–H donne le même effet).'
            ],
            'Explique en détail ta réponse en comparant les coûts depuis I. Le contrôle porte seulement sur la lettre du routeur.'
          )
        ]
      },
      {
        id: 'e4',
        title: 'Exercice 4 — Somme d’un arbre et diviser pour régner',
        context: `Arbre étudié (racine 3) : 3 a pour fils gauche 6 et pour fils droit 2 ; 6 a pour fils 7 (gauche) et 4 (droit) ; 2 a pour fils 9 (gauche) et 1 (droit).
Lettres de la figure : A désigne le nœud 3 en haut ; B désigne le nœud 6 ; C désigne le nœud 7 ; D encadre le sous-arbre de racine 6 ; E encadre le sous-arbre de racine 2.
Parcours proposés : A : 7-6-4-3-9-2-1 ; B : 3-6-7-4-2-9-1 ; C : 3-6-2-7-4-9-1 ; D : 7-4-6-9-1-2-3.
Algorithme parcourir(A) : L = liste vide ; F = file vide ; enfiler A ; tant que F n’est pas vide : défiler S, ajouter la valeur de la racine de S à L, enfiler chaque sous-arbre non vide de S ; renvoyer L.
Diviser pour régner, propositions : A diviser une fonction en deux fonctions plus petites ; B utiliser plusieurs modules ; C séparer les informations selon leur type ; D diviser un problème en deux problèmes plus petits et indépendants.
Adaptation : en Python, un arbre est None (vide) ou une liste [gauche, valeur, droit].`,
        questions: [
          a(
            '1',
            'Somme de l’arbre',
            'Donne la somme de l’arbre étudié.',
            '32',
            [
              'Additionne toutes les valeurs, niveau par niveau.',
              'L’arbre contient sept nœuds : n’en oublie aucun.'
            ],
            [
              'Racine : 3. Deuxième niveau : 6 + 2 = 8.',
              'Feuilles : 7 + 4 + 9 + 1 = 21.',
              'Somme : 3 + 8 + 21 = 32.'
            ],
            'Écris le calcul complet qui justifie la somme. Le contrôle porte sur le résultat.'
          ),
          a(
            '2',
            'Vocabulaire des arbres',
            'Donne les lettres correspondant, dans cet ordre, à : racine, feuille, nœud, SAG, SAD. Réponds par une liste JSON.',
            '["A","C","B","D","E"]',
            [
              'Une flèche désigne un nœud seul ; un cadre désigne un sous-arbre entier.',
              'Une feuille n’a aucun fils.'
            ],
            [
              'A désigne le sommet : la racine. C désigne 7, sans fils : une feuille. B désigne 6, un nœud interne.',
              'D encadre le sous-arbre à gauche de la racine, E celui de droite.',
              'Réponse : ["A","C","B","D","E"].'
            ]
          ),
          a(
            '3',
            'Parcours en largeur',
            'Laquelle des propositions A, B, C ou D est un parcours en largeur d’abord de l’arbre ? Donne la lettre.',
            'C',
            [
              'Un parcours en largeur visite l’arbre niveau par niveau.',
              'Il commence nécessairement par la racine.'
            ],
            [
              'Niveau 1 : 3 ; niveau 2 : 6 puis 2 ; niveau 3 : 7, 4, 9, 1.',
              'B est un parcours préfixe, A infixe et D suffixe.',
              'La proposition C, 3-6-2-7-4-9-1, est le parcours en largeur.'
            ]
          ),
          p(
            '4',
            'Somme d’une liste',
            'Écris somme(liste) qui renvoie la somme des nombres de la liste (0 pour une liste vide), sans utiliser la fonction sum.',
            'somme',
            'liste',
            `def somme(liste):
    total = 0
    for x in liste:
        total = total + x
    return total`,
            [
              [[[1, 2, 3, 4]], 10],
              [[[]], 0],
              [[[5]], 5],
              [[[-2, 7, 0]], 5]
            ],
            [
              'Un accumulateur initialisé avant la boucle reçoit chaque élément.',
              'Le return doit être placé après la boucle, pas dedans.'
            ],
            [
              'total = 0 est le résultat correct pour une liste vide.',
              'La boucle for x in liste ajoute chaque élément à total.',
              'Après la boucle, return total renvoie la somme.'
            ]
          ),
          a(
            '5',
            'Reconnaître le parcours',
            'Quel type de parcours la fonction parcourir réalise-t-elle ? Réponds par un mot (préfixe, infixe, suffixe ou largeur).',
            'largeur',
            [
              'Observe la structure de données utilisée pour mémoriser les sous-arbres.',
              'Une file restitue les sous-arbres dans leur ordre d’arrivée.'
            ],
            [
              'La racine est traitée d’abord, puis ses sous-arbres sont enfilés.',
              'La file fait traiter tous les nœuds d’un niveau avant ceux du niveau suivant.',
              'parcourir réalise un parcours en largeur.'
            ],
            undefined,
            { accepted: ['en largeur', 'parcours en largeur'] }
          ),
          a(
            '6',
            'Diviser pour régner',
            'Quelle proposition (A, B, C ou D) définit le principe « diviser pour régner » ? Donne la lettre.',
            'D',
            [
              'Le principe porte sur le problème à résoudre, pas sur l’organisation du code.',
              'Les sous-problèmes doivent pouvoir être résolus séparément.'
            ],
            [
              'Diviser pour régner découpe un problème en sous-problèmes plus petits.',
              'On résout ces sous-problèmes indépendamment puis on combine les résultats.',
              'C’est la proposition D.'
            ]
          ),
          a(
            '7',
            'Égalité récursive',
            'Pour l’arbre étudié, donne la valeur de la racine, la somme du SAG puis la somme du SAD, sous la forme [racine, somme SAG, somme SAD].',
            '[3,17,12]',
            [
              'Chaque sous-arbre a lui-même une racine et deux sous-arbres.',
              'La somme de l’arbre doit être égale au total de ces trois nombres.'
            ],
            [
              'SAG de racine 6 : 6 + 7 + 4 = 17.',
              'SAD de racine 2 : 2 + 9 + 1 = 12.',
              'somme(arbre) = valeur(racine) + somme(SAG) + somme(SAD), ici [3,17,12].'
            ],
            'Écris l’égalité générale donnant la somme d’un arbre en fonction de la racine et des sous-arbres. Le contrôle vérifie les trois nombres de l’arbre étudié.'
          ),
          pc(
            '8',
            'Somme récursive',
            'Écris la fonction récursive calcul_somme(arbre) avec les fonctions fournies est_vide, valeur_racine, arbre_gauche et arbre_droit. Un arbre vide a une somme nulle.',
            'calcul_somme',
            arbrePrimitives + 'def calcul_somme(arbre):\n    pass\n',
            arbrePrimitives +
              `def calcul_somme(arbre):
    if est_vide(arbre):
        return 0
    return valeur_racine(arbre) + calcul_somme(arbre_gauche(arbre)) + calcul_somme(arbre_droit(arbre))
`,
            [
              [[[[null, 1, null], 2, [null, 5, null]]], 8],
              [[null], 0],
              [[[[[null, 4, null], 2, null], 1, [null, 3, [null, 10, null]]]], 20],
              [[[null, 7, null]], 7]
            ],
            [
              'Le cas de base est l’arbre vide.',
              'Utilise uniquement les fonctions fournies : la représentation interne peut changer.'
            ],
            [
              'Si l’arbre est vide, il n’y a rien à additionner : on renvoie 0.',
              'Sinon, deux appels récursifs calculent la somme du sous-arbre gauche et celle du droit.',
              'On renvoie valeur_racine(arbre) + calcul_somme(arbre_gauche(arbre)) + calcul_somme(arbre_droit(arbre)).'
            ]
          )
        ]
      },
      {
        id: 'e5',
        title: 'Exercice 5 — LaserGame en programmation objet',
        context: `Classe Joueur : le constructeur __init__(self, pseudo, identifiant, equipe) initialise pseudo, equipe, id = identifiant, nb_de_tirs_emis = 0, liste_id_tirs_recus = [] et est_actif = True.
tire(self) : si le joueur est actif, nb_de_tirs_emis augmente de 1. est_determine(self) renvoie nb_de_tirs_emis > 500. subit_un_tir(self, id_recu) : si le joueur est actif, il devient inactif et id_recu est ajouté à liste_id_tirs_recus.
Instructions de la question 1 : (1) joueur1 = ["Sniper", 319, "A"] ; (2) joueur1 = new Joueur["Sniper", 319, "A"] ; (3) joueur1 = Joueur("Sniper", 319, "A") ; (4) joueur1 = Joueur{"pseudo":"Sniper", "id":319, "equipe":"A"}.
Classe Base : attributs equipe, liste_des_id_de_l_equipe, score (initialement 1000) ; méthodes est_un_id_allie(id), incremente_score(n), collecte_information(participant).
collecte_information : si participant.equipe == self.equipe (test 1), pour chaque id de participant.liste_id_tirs_recus : si self.est_un_id_allie(id) (test 2), incremente_score(-20), sinon incremente_score(-10).
Adaptation : en Python, joueurs et bases sont des dictionnaires dont les clés reprennent les noms d’attributs ; les méthodes deviennent des fonctions qui reçoivent ce dictionnaire.`,
        questions: [
          a(
            '1',
            'Créer une instance',
            'Quel est le numéro de l’instruction qui crée correctement l’objet joueur1 ?',
            '3',
            [
              'En Python, on crée un objet en appelant la classe comme une fonction.',
              'Les arguments suivent l’ordre des paramètres du constructeur, après self.'
            ],
            [
              'L’instruction 1 crée une liste, pas un objet Joueur.',
              'Les instructions 2 et 4 n’ont pas une syntaxe Python valide pour créer une instance.',
              'L’instruction 3, Joueur("Sniper", 319, "A"), appelle le constructeur avec pseudo, identifiant et equipe.'
            ]
          ),
          p(
            '2a',
            'Redevenir actif',
            'Écris redevenir_actif(joueur) : si le joueur est désactivé, il redevient actif. Adaptation : joueur est un dictionnaire et la fonction le renvoie pour la vérification.',
            'redevenir_actif',
            'joueur',
            `def redevenir_actif(joueur):
    if not joueur['est_actif']:
        joueur['est_actif'] = True
    return joueur`,
            [
              [
                [{ est_actif: false, liste_id_tirs_recus: [12] }],
                { est_actif: true, liste_id_tirs_recus: [12] }
              ],
              [
                [{ est_actif: true, liste_id_tirs_recus: [] }],
                { est_actif: true, liste_id_tirs_recus: [] }
              ],
              [
                [{ est_actif: false, liste_id_tirs_recus: [3, 8] }],
                { est_actif: true, liste_id_tirs_recus: [3, 8] }
              ]
            ],
            [
              'Seul l’attribut est_actif doit changer.',
              'La liste des tirs reçus est un historique : ne la vide pas.'
            ],
            [
              'La condition teste si le joueur est désactivé : not joueur["est_actif"].',
              'Dans ce cas, on affecte True à est_actif.',
              'En classe, la méthode s’écrit : def redevenir_actif(self): if self.est_actif == False: self.est_actif = True.'
            ]
          ),
          p(
            '2b',
            'Compter les tirs reçus',
            'Écris nb_de_tirs_recus(joueur) qui renvoie le nombre de tirs reçus à partir de liste_id_tirs_recus.',
            'nb_de_tirs_recus',
            'joueur',
            `def nb_de_tirs_recus(joueur):
    return len(joueur['liste_id_tirs_recus'])`,
            [
              [[{ est_actif: false, liste_id_tirs_recus: [12] }], 1],
              [[{ est_actif: true, liste_id_tirs_recus: [] }], 0],
              [[{ est_actif: true, liste_id_tirs_recus: [3, 8, 3] }], 3]
            ],
            [
              'Chaque tir reçu ajoute un identifiant à la liste.',
              'Un même tireur peut toucher plusieurs fois : ne supprime pas les doublons.'
            ],
            [
              'Le nombre de tirs reçus est le nombre d’éléments de la liste.',
              'La fonction len donne directement cette longueur.',
              'En classe : def nb_de_tirs_recus(self): return len(self.liste_id_tirs_recus).'
            ]
          ),
          a(
            '3a',
            'Le bon camp de base',
            'Quel test (1 ou 2) vérifie qu’un participant égaré n’a pas rejoint par erreur la base adverse ? Donne le numéro.',
            '1',
            [
              'Un participant égaré n’appartient pas à l’équipe de la base.',
              'Un des tests porte sur le participant, l’autre sur ses tireurs.'
            ],
            [
              'Le test 2 examine l’identifiant de chaque tireur, pas l’équipe du participant.',
              'Le test 1 compare participant.equipe à self.equipe.',
              'C’est le test 1 qui écarte un participant de l’autre équipe.'
            ],
            undefined,
            { accepted: ['test 1'] }
          ),
          a(
            '3b',
            'Tir d’un coéquipier',
            'De combien le score de la base varie-t-il pour chaque tir reçu d’un coéquipier par un joueur de l’équipe ? Donne un entier relatif.',
            '-20',
            [
              'Un coéquipier a un identifiant connu de la base.',
              'Le signe de la variation compte.'
            ],
            [
              'Le joueur appartient à l’équipe : le test 1 est vrai.',
              'L’identifiant du tireur est allié : le test 2 est vrai et incremente_score(-20) est exécuté.',
              'Le score diminue de 20 pour chaque tir d’un coéquipier.'
            ],
            'Décris en une phrase la variation du score dans ce cas. Le contrôle porte sur la valeur.'
          ),
          pc(
            '4',
            'Bonus du joueur déterminé',
            'Complète collecte_information(base, participant) : à la fin, si le participant réalise un grand nombre de tirs, le score de la base augmente de 40. Utilise les fonctions fournies. La fonction renvoie le score pour la vérification.',
            'collecte_information',
            baseHelpers +
              collecteDebut +
              "    # Ajoute ici les deux lignes du bonus\n    return base['score']\n",
            baseHelpers +
              collecteDebut +
              "    if est_determine(participant):\n        incremente_score(base, 40)\n    return base['score']\n",
            [
              [
                [
                  { equipe: 'A', liste_des_id_de_l_equipe: [1, 2, 3], score: 1000 },
                  { equipe: 'A', liste_id_tirs_recus: [2, 7], nb_de_tirs_emis: 600 }
                ],
                1010
              ],
              [
                [
                  { equipe: 'A', liste_des_id_de_l_equipe: [1, 2, 3], score: 1000 },
                  { equipe: 'A', liste_id_tirs_recus: [], nb_de_tirs_emis: 10 }
                ],
                1000
              ],
              [
                [
                  { equipe: 'B', liste_des_id_de_l_equipe: [4, 5], score: 900 },
                  { equipe: 'B', liste_id_tirs_recus: [9], nb_de_tirs_emis: 501 }
                ],
                930
              ],
              [
                [
                  { equipe: 'A', liste_des_id_de_l_equipe: [1, 2], score: 1000 },
                  { equipe: 'A', liste_id_tirs_recus: [1], nb_de_tirs_emis: 500 }
                ],
                980
              ]
            ],
            [
              'Une fonction existante indique déjà si un joueur tire beaucoup.',
              'Le bonus doit passer par incremente_score, pas par une affectation directe.'
            ],
            [
              'La condition est est_determine(participant), c’est-à-dire plus de 500 tirs.',
              'Le bonus s’applique avec incremente_score(base, 40).',
              'En classe : if participant.est_determine(): self.incremente_score(40).'
            ]
          )
        ]
      }
    ]
  },
  'annale-2022-metropole-j2': {
    title: 'Métropole 2022 jour 2 — les cinq exercices',
    introduction:
      'Sujet intégral 22-NSIJ2ME1 (12 mai 2022) : arbres binaires de recherche, jeu de la poussette avec une pile, réseaux et routage, base de données musicale, labyrinthe en programmation objet.',
    prerequisites: [
      'Arbres binaires de recherche, récursivité et classes Python.',
      'Piles, adresses IPv4, protocoles RIP et OSPF.',
      'Requêtes SQL de lecture, de mise à jour et d’insertion.'
    ],
    adaptation:
      'Référence : 22-NSIJ2ME1, 14 pages, exercices pages 2 à 14. Au bac, le candidat traite 3 exercices sur 5 ; ici les cinq sont proposés. Le schéma du réseau, les arbres et les piles sont transcrits en texte ; les piles sont écrites du haut vers le bas. Les méthodes à compléter sont exécutées avec une fonction verifier fournie ; les fonctions déjà demandées dans une autre question sont à recopier depuis son propre travail. Exercice 2, question 4 : comme parcourir_pile_en_reduisant modifie p en place, la taille est mémorisée avant l’appel. Exercice 5, question 5 : creer_passage enregistre seulement les passages. Dessins et justifications ont un brouillon sauvegardé et un contrôle court ciblé.',
    inventory: inventory2,
    sections: [
      {
        id: 'e1',
        title: 'Exercice 1 — Arbres binaires de recherche',
        context: `La taille d’un arbre est son nombre de nœuds ; sa hauteur est le nombre de nœuds du plus long chemin de la racine à une feuille (un seul nœud : hauteur 1 ; arbre vide : 0).
Figure 1 : racine 15 ; 15 a pour fils gauche 13 et pour fils droit 21 ; 13 a pour fils 11 (gauche) et 14 (droit) ; 21 a pour fils 18 (gauche) et 27 (droit) ; 18 n’a qu’un fils droit, 20.
class Noeud : __init__(self, g, v, d) affecte self.gauche = g, self.valeur = v, self.droit = d.
Instructions de la question 2a (arbre 15 avec 13 à gauche et 21 à droite) :
(A) abr=Noeud(Noeud(Noeud(None,13,None),15,None),21,None)
(B) abr=Noeud(None,13,Noeud(Noeud(None,15,None),21,None))
(C) abr=Noeud(Noeud(None,13,None),15,Noeud(None,21,None))
nb_sup(v, abr) : si abr est None, renvoie 0 ; sinon, si abr.valeur >= v, renvoie 1 + nb_sup(v, abr.gauche) + nb_sup(v, abr.droit), sinon renvoie nb_sup(v, abr.gauche) + nb_sup(v, abr.droit).`,
        questions: [
          a(
            '1a',
            'Taille',
            'Donne la taille de l’arbre de la figure 1.',
            '8',
            ['Compte tous les nœuds, feuilles comprises.', 'Le nœud 20 est placé sous 18.'],
            [
              'Niveaux 1 et 2 : 15, 13, 21.',
              'Niveaux 3 et 4 : 11, 14, 18, 27, puis 20.',
              'L’arbre contient 8 nœuds : sa taille est 8.'
            ]
          ),
          a(
            '1b',
            'Hauteur',
            'Donne la hauteur de l’arbre de la figure 1 (convention de l’énoncé).',
            '4',
            [
              'La hauteur compte des nœuds, pas des arêtes.',
              'Cherche la feuille la plus éloignée de la racine.'
            ],
            [
              'La feuille la plus profonde est 20.',
              'Le chemin 15 → 21 → 18 → 20 contient 4 nœuds.',
              'La hauteur vaut 4.'
            ]
          ),
          a(
            '1c',
            'Sous-arbre droit de 15',
            'Pour vérifier ton dessin du sous-arbre droit du nœud 15, donne son parcours préfixe (racine, sous-arbre gauche, sous-arbre droit) en liste JSON.',
            '[21,18,20,27]',
            [
              'Le sous-arbre droit commence au fils droit de 15.',
              'Il contient tous les descendants de ce fils.'
            ],
            [
              'Le fils droit de 15 est 21 : c’est la racine du sous-arbre.',
              'Il contient aussi 18 (avec son fils droit 20) et 27.',
              'Parcours préfixe : 21, 18, 20, 27.'
            ],
            'Dessine le sous-arbre droit du nœud 15. Le contrôle vérifie son parcours préfixe.'
          ),
          a(
            '1d',
            'Un arbre binaire de recherche',
            'Un arbre binaire est de recherche si, pour chaque nœud, les valeurs du sous-arbre gauche sont inférieures et celles du sous-arbre droit supérieures. Donne le parcours infixe de la figure 1 en liste JSON : il permet de le constater.',
            '[11,13,14,15,18,20,21,27]',
            [
              'Le parcours infixe visite le sous-arbre gauche, puis la racine, puis le sous-arbre droit.',
              'Vérifie la propriété pour chaque nœud, pas seulement pour la racine.'
            ],
            [
              'Sous-arbre gauche de 15 en infixe : 11, 13, 14 ; tous inférieurs à 15.',
              'Sous-arbre droit : 18, 20, 21, 27 ; tous supérieurs à 15, et la propriété vaut aussi en 13, 21 et 18.',
              'Le parcours infixe [11,13,14,15,18,20,21,27] est croissant : l’arbre est un ABR.'
            ],
            'Rédige la justification nœud par nœud. Le contrôle vérifie seulement le parcours infixe.'
          ),
          a(
            '1e',
            'Insérer 17',
            'On insère 17 comme nouvelle feuille en conservant un ABR. Donne la valeur de son père et le côté où il est placé, sous la forme [père, "gauche" ou "droit"].',
            '[18,"gauche"]',
            [
              'Descends depuis la racine en comparant 17 à chaque nœud.',
              'Arrête-toi à la première place vide rencontrée.'
            ],
            [
              '17 > 15 : on descend à droite vers 21 ; 17 < 21 : on descend à gauche vers 18.',
              '17 < 18 et 18 n’a pas de fils gauche : la place est libre.',
              '17 devient le fils gauche de 18 : [18,"gauche"].'
            ],
            'Dessine le nouvel arbre complet. Le contrôle vérifie la position de 17.'
          ),
          a(
            '2a',
            'Construire un petit ABR',
            'Laquelle des instructions (A), (B) ou (C) construit l’arbre de racine 15, de fils gauche 13 et de fils droit 21 ?',
            'C',
            [
              'Les arguments de Noeud sont dans l’ordre gauche, valeur, droit.',
              'Repère la valeur placée en deuxième argument de l’appel extérieur.'
            ],
            [
              'L’appel extérieur doit avoir 15 en deuxième argument.',
              'Son premier argument doit être une feuille 13 et son troisième une feuille 21.',
              'C’est l’instruction (C) : Noeud(Noeud(None,13,None),15,Noeud(None,21,None)).'
            ]
          ),
          pc(
            '2b',
            'Compléter l’insertion',
            'Complète la ligne 7 de ins(v, abr) : elle renvoie l’arbre obtenu après insertion de v à gauche. La fonction verifier, fournie, insère une liste de valeurs puis décrit l’arbre en listes [gauche, valeur, droit].',
            'verifier',
            noeudClass +
              `def ins(v, abr):
    if abr is None:
        return Noeud(None, v, None)
    if v > abr.valeur:
        return Noeud(abr.gauche, abr.valeur, ins(v, abr.droit))
    elif v < abr.valeur:
        return ...  # ligne 7 à compléter
    else:
        return abr` +
              insVerif,
            noeudClass +
              `def ins(v, abr):
    if abr is None:
        return Noeud(None, v, None)
    if v > abr.valeur:
        return Noeud(abr.gauche, abr.valeur, ins(v, abr.droit))
    elif v < abr.valeur:
        return Noeud(ins(v, abr.gauche), abr.valeur, abr.droit)
    else:
        return abr` +
              insVerif,
            [
              [
                [[15, 13, 21], 10],
                [[[null, 10, null], 13, null], 15, [null, 21, null]]
              ],
              [
                [[8, 3, 10, 1, 6], 4],
                [[[null, 1, null], 3, [[null, 4, null], 6, null]], 8, [null, 10, null]]
              ],
              [
                [[50, 40, 30], 35],
                [[[null, 30, [null, 35, null]], 40, null], 50, null]
              ],
              [
                [[5], 5],
                [null, 5, null]
              ]
            ],
            [
              'La ligne 5 traite le cas symétrique : inspire-toi de sa structure.',
              'Seul le sous-arbre gauche change ; la valeur et le sous-arbre droit sont conservés.'
            ],
            [
              'Si v < abr.valeur, v doit aller dans le sous-arbre gauche.',
              'L’appel récursif ins(v, abr.gauche) renvoie ce sous-arbre après insertion.',
              'Ligne 7 : return Noeud(ins(v, abr.gauche), abr.valeur, abr.droit).'
            ]
          ),
          a(
            '3a',
            'Compter les appels',
            'On exécute nb_sup(16, abr) avec l’arbre de la figure 1. Combien d’appels à nb_sup sont effectués au total, appel initial compris ?',
            '17',
            [
              'La fonction appelle nb_sup sur les deux sous-arbres de chaque nœud, quelle que soit sa valeur.',
              'Les appels sur un sous-arbre vide (None) comptent aussi.'
            ],
            [
              'Chacun des 8 nœuds donne lieu à exactement un appel.',
              'Un arbre binaire de 8 nœuds possède 9 sous-arbres vides, chacun recevant aussi un appel.',
              'Total : 8 + 9 = 17 appels.'
            ]
          ),
          pc(
            '3b',
            'Moins d’appels grâce à l’ABR',
            'Modifie nb_sup(v, abr) pour réduire le nombre d’appels en utilisant la propriété des ABR. La fonction verifier renvoie [résultat, moins d’appels que la version initiale].',
            'verifier',
            noeudClass +
              construireArbre +
              `def nb_sup(v, abr):
    if abr is None:
        return 0
    else:
        if abr.valeur >= v:
            return 1 + nb_sup(v, abr.gauche) + nb_sup(v, abr.droit)
        else:
            return nb_sup(v, abr.gauche) + nb_sup(v, abr.droit)` +
              nbSupVerif,
            noeudClass +
              construireArbre +
              `def nb_sup(v, abr):
    if abr is None:
        return 0
    else:
        if abr.valeur >= v:
            return 1 + nb_sup(v, abr.gauche) + nb_sup(v, abr.droit)
        else:
            return nb_sup(v, abr.droit)` +
              nbSupVerif,
            [
              [
                [
                  [
                    [[null, 2, null], 5, [null, 7, null]],
                    10,
                    [[null, 12, null], 15, [null, 20, null]]
                  ],
                  11
                ],
                [3, true]
              ],
              [
                [
                  [
                    [[null, 2, null], 5, [null, 7, null]],
                    10,
                    [[null, 12, null], 15, [null, 20, null]]
                  ],
                  100
                ],
                [0, true]
              ],
              [
                [[[null, 3, null], 8, [[null, 9, null], 12, null]], 9],
                [2, true]
              ]
            ],
            [
              'Dans un ABR, que sait-on du sous-arbre gauche d’un nœud dont la valeur est inférieure à v ?',
              'Le cas abr.valeur >= v ne change pas : seul l’autre cas peut être allégé.'
            ],
            [
              'Si abr.valeur < v, toutes les valeurs du sous-arbre gauche sont encore plus petites : aucune n’est comptée.',
              'Il suffit donc d’explorer le sous-arbre droit dans ce cas.',
              'Ligne 8 modifiée : return nb_sup(v, abr.droit).'
            ]
          )
        ]
      },
      {
        id: 'e2',
        title: 'Exercice 2 — La poussette avec une pile',
        context: `Règle : quand la pile contient, du haut vers le bas, un triplet dont le premier et le dernier élément ont la même parité, on supprime l’élément central (1 0 3 → on supprime 0 ; 1 0 8 reste inchangé). On parcourt la pile du haut vers le bas en réduisant, puis on recommence depuis le sommet jusqu’à ce que la pile ne soit plus réductible. Une partie est gagnante si la pile finale a exactement deux éléments.
Exemple (piles écrites du haut vers le bas) : 7 5 4 3 8 9 6 → premier parcours : 7 5 3 9 6 → parcours suivant : 7 3 9 6 → dernier parcours : 7 9 6.
Question 1a : pile 4 9 8 7 4 2. Question 1b : pile A = 5 4 5 4 2 1 ; pile B = 4 5 4 9 2 0 ; pile C = 3 4 8 7 6 1.
Interface : creer_pile_vide(), est_vide(p), empiler(p, element), depiler(p) (retire et renvoie le sommet), sommet(p) (sans retirer), taille(p).
Code à compléter (question 2) : a = depiler(p) ; b = depiler(p) ; c = sommet(p) ; if a % 2 != .... : empiler(p, ...) ; puis empiler(p, ...).
Code à compléter (question 3b) : q = creer_pile_vide() ; while taille(p) >= ....: reduire_triplet_au_sommet(p) ; e = depiler(p) ; empiler(q, e) ; puis while not est_vide(q): deux lignes à écrire ; return p.
Code à compléter (question 4) : q = parcourir_pile_en_reduisant(p) ; if ..... : return p ; else : return jouer(...).
Adaptation : une pile est une liste Python dont le sommet est la fin ; la fonction verifier reçoit et renvoie les piles écrites du haut vers le bas.`,
        questions: [
          a(
            '1a',
            'Réduire une pile',
            'Donne la pile obtenue après chaque parcours réducteur de la pile 4 9 8 7 4 2, jusqu’à ce qu’elle ne soit plus réductible. Chaque pile est écrite du haut vers le bas ; réponds par une liste JSON de piles.',
            '[[4,8,4,2],[4,4,2],[4,2]]',
            [
              'Après une suppression, le parcours reprend avec l’élément suivant comme haut du triplet.',
              'Compare la parité des deux éléments extérieurs du triplet, jamais celle du centre.'
            ],
            [
              'Premier parcours : 4 9 8 → 4 et 8 pairs, on supprime 9 ; puis 8 7 4 → on supprime 7 ; il reste 4 8 4 2.',
              'Deuxième parcours : 4 8 4 → on supprime 8 : 4 4 2. Troisième : 4 4 2 → on supprime 4 : 4 2.',
              'Les étapes sont [4,8,4,2], [4,4,2], [4,2] ; la pile finale a deux éléments.'
            ],
            'Écris les piles successives en entourant les triplets réduits. Le contrôle vérifie seulement la suite des piles.'
          ),
          a(
            '1b',
            'Pile gagnante',
            'Laquelle des piles A, B ou C est gagnante ? Donne la lettre.',
            'B',
            [
              'Réduis chaque pile jusqu’à ce qu’elle ne bouge plus.',
              'Une pile qui ne change plus pendant tout un parcours est définitive.'
            ],
            [
              'A : 5 4 5 4 2 1 → 5 5 4 2 1, qui n’est plus réductible : 5 éléments.',
              'C : 3 4 8 7 6 1 → 3 4 8 6 1 → 3 4 6 1 : 4 éléments.',
              'B : 4 5 4 9 2 0 → 4 4 2 0 → 4 2 0 → 4 0 : deux éléments, la pile B est gagnante.'
            ]
          ),
          pc(
            '2',
            'Réduire le triplet du sommet',
            'Complète reduire_triplet_au_sommet(p) : elle supprime l’élément central des trois éléments du sommet si le premier et le troisième ont la même parité, et replace les autres dans le bon ordre. Elle modifie p et ne renvoie rien.',
            'verifier',
            pileInterface +
              `def reduire_triplet_au_sommet(p):
    a = depiler(p)
    b = depiler(p)
    c = sommet(p)
    if a % 2 != ...:
        empiler(p, ...)
    empiler(p, ...)` +
              pileVerif('reduire_triplet_au_sommet(p) or p'),
            pileInterface + reduireSolution + pileVerif('reduire_triplet_au_sommet(p) or p'),
            [
              [[[1, 0, 3]], [1, 3]],
              [[[1, 0, 8]], [1, 0, 8]],
              [[[2, 7, 4, 5]], [2, 4, 5]],
              [[[6, 3, 9, 1]], [6, 3, 9, 1]]
            ],
            [
              'c reste dans la pile : seuls a et b ont été retirés.',
              'Rempile dans l’ordre inverse des dépilements pour retrouver l’ordre initial.'
            ],
            [
              'b ne doit être remis que si a et c ont des parités différentes : a % 2 != c % 2.',
              'Dans ce cas on empile b d’abord, car il était sous a.',
              'Lignes complétées : if a % 2 != c % 2: empiler(p, b), puis empiler(p, a) dans tous les cas.'
            ]
          ),
          a(
            '3a',
            'Taille minimale',
            'Quelle est la taille minimale d’une pile pour qu’elle soit réductible ?',
            '3',
            [
              'La règle porte sur un groupe d’éléments consécutifs.',
              'Une réduction supprime un élément situé entre deux autres.'
            ],
            [
              'Une réduction examine un triplet.',
              'Avec moins de trois éléments, aucun élément n’a de voisin de chaque côté.',
              'Une pile doit contenir au moins 3 éléments pour être réductible.'
            ]
          ),
          pc(
            '3b',
            'Parcourir en réduisant',
            'Complète parcourir_pile_en_reduisant(p). Recopie d’abord ta fonction reduire_triplet_au_sommet de la question 2. Les éléments placés dans q sont remis dans p à la fin.',
            'verifier',
            pileInterface +
              `# Recopie ici ta fonction de la question 2.
def reduire_triplet_au_sommet(p):
    pass

def parcourir_pile_en_reduisant(p):
    q = creer_pile_vide()
    while taille(p) >= ...:
        reduire_triplet_au_sommet(p)
        e = depiler(p)
        empiler(q, e)
    while not est_vide(q):
        # lignes 8 et 9 à écrire (supprime break)
        break
    return p` +
              pileVerif('parcourir_pile_en_reduisant(p)'),
            pileInterface +
              reduireSolution +
              '\n' +
              parcourirSolution +
              pileVerif('parcourir_pile_en_reduisant(p)'),
            [
              [[[7, 5, 4, 3, 8, 9, 6]], [7, 5, 3, 9, 6]],
              [[[1, 2, 3, 4, 5, 6]], [1, 3, 5, 6]],
              [[[8, 1, 6, 3, 2]], [8, 6, 2]],
              [[[2, 5]], [2, 5]]
            ],
            [
              'La première boucle s’arrête quand il ne reste plus de triplet complet.',
              'q a inversé l’ordre des éléments : la seconde boucle doit le rétablir.'
            ],
            [
              'Ligne 3 : while taille(p) >= 3, car un triplet est nécessaire.',
              'Ligne 8 : e = depiler(q) récupère le dernier élément mis de côté.',
              'Ligne 9 : empiler(p, e) le replace ; les éléments retrouvent leur ordre initial au-dessus du reste de p.'
            ]
          ),
          pc(
            '4',
            'Jouer jusqu’au bout',
            'Complète la fonction récursive jouer(p) : si le parcours n’a rien réduit, elle renvoie p ; sinon elle rejoue sur la pile réduite. Recopie d’abord tes fonctions des questions 2 et 3. Adaptation : la taille de p est mémorisée dans n avant le parcours, qui modifie p en place.',
            'verifier',
            pileInterface +
              `# Recopie ici tes fonctions des questions 2 et 3.
def reduire_triplet_au_sommet(p):
    pass

def parcourir_pile_en_reduisant(p):
    return p

def jouer(p):
    n = taille(p)
    q = parcourir_pile_en_reduisant(p)
    if ...:
        return p
    else:
        return jouer(...)` +
              pileVerif('jouer(p)'),
            pileInterface +
              reduireSolution +
              '\n' +
              parcourirSolution +
              `
def jouer(p):
    n = taille(p)
    q = parcourir_pile_en_reduisant(p)
    if taille(q) == n:
        return p
    else:
        return jouer(q)` +
              pileVerif('jouer(p)'),
            [
              [[[7, 5, 4, 3, 8, 9, 6]], [7, 9, 6]],
              [[[1, 2, 3, 4, 5, 6]], [1, 5, 6]],
              [[[8, 1, 6, 3, 2]], [8, 2]],
              [[[2, 5, 4, 7, 1]], [2, 4, 7, 1]]
            ],
            [
              'Une pile qui n’a pas été réduite a gardé la même taille.',
              'L’appel récursif doit recevoir la pile déjà réduite.'
            ],
            [
              'Le cas de base est atteint quand le parcours ne supprime rien : taille(q) == n.',
              'Sinon, la pile réduite q peut encore contenir des triplets réductibles.',
              'Lignes complétées : if taille(q) == n: return p, sinon return jouer(q).'
            ]
          )
        ]
      },
      {
        id: 'e3',
        title: 'Exercice 3 — Réseaux et routage',
        context: `Rappels : une adresse IPv4 a 4 octets ; dans a.b.c.d/n, les n premiers bits forment la partie réseau. Tous les bits machine à 0 : adresse du réseau ; tous à 1 : adresse de diffusion.
Figure 1 transcrite. Réseau 192.168.1.0/24 (machines 192.168.1.1 et 192.168.1.3, switch SW1) relié au routeur A. Réseau 192.168.2.0/24 (machines .2.1, .2.2, .2.3, switch SW2) relié au routeur B. Réseau 192.168.4.0/24 (machines .4.1, .4.2, switch SW4) relié au routeur D. Les switchs sont reliés en Ethernet.
Liaisons entre routeurs : A–B Fast-Ethernet ; A–C Fibre ; A–E Fast-Ethernet ; B–C Ethernet ; C–E Fibre ; C–F Fast-Ethernet ; E–D Fibre ; F–D Fibre.
Tables RIP (destination : passe par) : A : B …, C …, D E, E …, F C. B : A A, C C, D C, E C, F C. C : A A, B B, D E, E E, F F. D : A E, B F, C F, E E, F F. E : A A, B C, C C, D D, F C. F : A C, B C, C C, D D, E C.
OSPF : coût d’une liaison = 10^8 / d, où d est le débit en bit/s. Ethernet : 10^7 bit/s ; Fast-Ethernet : 10^8 bit/s ; Fibre : 10^9 bit/s.
Adaptation : le schéma est transcrit en liste de liaisons ; les routes sont écrites comme des listes de routeurs.`,
        questions: [
          a(
            '1a',
            'Adresse du réseau',
            'Donne l’adresse du réseau de la machine 192.168.1.1/24.',
            '192.168.1.0',
            [
              '/24 signifie que les trois premiers octets forment la partie réseau.',
              'La partie machine est mise à 0.'
            ],
            [
              'Les 24 premiers bits correspondent à 192.168.1.',
              'Le dernier octet est la partie machine ; on le met à 0.',
              'L’adresse du réseau est 192.168.1.0.'
            ]
          ),
          a(
            '1b',
            'Adresse de diffusion',
            'Donne l’adresse de diffusion de ce réseau.',
            '192.168.1.255',
            [
              'La partie réseau est la même qu’à la question précédente.',
              'Tous les bits de la partie machine passent à 1.'
            ],
            [
              'La partie réseau reste 192.168.1.',
              'Un octet dont les 8 bits valent 1 vaut 255.',
              'L’adresse de diffusion est 192.168.1.255.'
            ]
          ),
          a(
            '1c',
            'Nombre de machines',
            'Combien de machines au maximum peut-on connecter sur ce réseau ?',
            '254',
            [
              'Calcule d’abord le nombre d’adresses possibles avec 8 bits machine.',
              'Deux de ces adresses sont réservées.'
            ],
            [
              'Avec 8 bits machine, il y a 2^8 = 256 adresses.',
              'L’adresse du réseau et celle de diffusion ne peuvent pas être attribuées à une machine.',
              'On peut connecter au maximum 256 − 2 = 254 machines.'
            ]
          ),
          a(
            '1d',
            'Une adresse libre',
            'Parmi 192.168.1.0, 192.168.1.3, 192.168.1.42, 192.168.1.255 et 192.168.2.42, quelle adresse peut être donnée à une nouvelle machine du réseau 192.168.1.0/24 ?',
            '192.168.1.42',
            [
              'L’adresse doit appartenir au réseau et ne pas être réservée.',
              'Une adresse déjà utilisée par une machine du schéma ne convient pas.'
            ],
            [
              '192.168.1.0 et 192.168.1.255 sont l’adresse du réseau et celle de diffusion.',
              '192.168.1.3 est déjà utilisée et 192.168.2.42 est dans un autre réseau.',
              '192.168.1.42 convient (toute adresse libre de 192.168.1.2 à 192.168.1.254 est possible).'
            ],
            'Propose ta propre adresse pour la nouvelle machine et justifie-la. Le contrôle est un choix parmi les adresses proposées.'
          ),
          a(
            '2a',
            'Toutes les routes',
            'Un paquet va de 192.168.1.1 à 192.168.4.2, sans traverser deux fois le même routeur. Combien de routes différentes sont possibles ?',
            '6',
            [
              'Le paquet part du routeur A et doit atteindre le routeur D.',
              'D n’est relié qu’à E et F : chaque route se termine par E–D ou F–D.'
            ],
            [
              'Routes directes depuis A : A-E-D, A-C-E-D, A-C-F-D, A-E-C-F-D.',
              'Routes passant par B, qui ne mène qu’à C : A-B-C-E-D, A-B-C-F-D.',
              'Il y a 6 routes possibles.'
            ],
            'Écris la liste des six routes (routeurs traversés). Le contrôle porte seulement sur leur nombre.'
          ),
          a(
            '2b',
            'Intérêt de plusieurs routes',
            'Si la liaison A–E tombe en panne, combien de routes de la question 2a restent utilisables ?',
            '4',
            [
              'Élimine les routes qui contiennent la liaison A–E.',
              'Pense à ce que cela montre sur la continuité du service.'
            ],
            [
              'A-E-D et A-E-C-F-D utilisent la liaison A–E.',
              'Il reste A-C-E-D, A-C-F-D, A-B-C-E-D et A-B-C-F-D.',
              '4 routes restent : plusieurs routes assurent la redondance face aux pannes et permettent de répartir le trafic.'
            ],
            'Explique l’utilité d’avoir plusieurs routes entre 192.168.1.0/24 et 192.168.4.0/24. Le contrôle compte les routes restantes après une panne.'
          ),
          a(
            '3a',
            'Table RIP du routeur A',
            'Complète la table de A : donne, dans l’ordre des destinations B, C et E, le routeur par lequel passer, sous forme de liste JSON.',
            '["B","C","E"]',
            [
              'RIP minimise le nombre de sauts.',
              'Un voisin direct s’atteint en passant par lui-même.'
            ],
            [
              'A est relié directement à B, C et E.',
              'Une route directe compte un seul saut : aucune autre ne fait mieux.',
              'Table : B par B, C par C, E par E, soit ["B","C","E"].'
            ]
          ),
          a(
            '3b',
            'Parcours de B vers D',
            'En suivant les tables de routage, donne le parcours d’un paquet du routeur B au routeur D, sous forme de liste JSON de routeurs.',
            '["B","C","E","D"]',
            [
              'Lis la ligne D de la table du routeur courant, puis recommence au routeur suivant.',
              'Chaque routeur ne connaît que le prochain saut.'
            ],
            [
              'Table de B : D passe par C.',
              'Table de C : D passe par E ; table de E : D passe par D.',
              'Le parcours est B, C, E, D.'
            ]
          ),
          a(
            '3c',
            'Tables après deux coupures',
            'Les liaisons B–C et A–E sont coupées. Donne la colonne « passe par » des nouvelles tables de A (destinations B, C, D, E, F), de B (A, C, D, E, F) et de C (A, B, D, E, F), sous la forme de trois chaînes. En cas d’égalité, le routeur garde la route qu’il connaissait.',
            '["BCCCC","AAAAA","AAEEF"]',
            ['Réécris d’abord la liste des liaisons restantes.', 'B n’a plus qu’un seul voisin.'],
            [
              'Liaisons restantes : A–B, A–C, C–E, C–F, E–D, F–D. A atteint B directement et tout le reste par C.',
              'B n’est plus relié qu’à A : toutes ses routes passent par A.',
              'C atteint B par A ; pour D, E et F sont à égalité (2 sauts), il garde E. Réponse : ["BCCCC","AAAAA","AAEEF"].'
            ],
            'Réécris les trois tables de routage complètes. Le contrôle vérifie la colonne « passe par ».'
          ),
          a(
            '3d',
            'Nouveau parcours de B vers D',
            'Avec les nouvelles tables, donne le parcours du paquet de B vers D, sous forme de liste JSON.',
            '["B","A","C","E","D"]',
            [
              'Suis les tables modifiées de B, A et C.',
              'Les tables de D, E et F n’interviennent qu’en fin de parcours.'
            ],
            [
              'B envoie vers A, son seul voisin.',
              'A envoie vers C, puis C envoie vers E.',
              'E est relié à D : le parcours est B, A, C, E, D.'
            ]
          ),
          a(
            '4a',
            'Coût des liaisons',
            'Donne le coût OSPF des liaisons Ethernet, Fast-Ethernet et Fibre, sous la forme [Ethernet, Fast-Ethernet, Fibre].',
            '[10,1,0.1]',
            [
              'Applique coût = 10^8 / d à chaque débit.',
              'Un débit plus élevé donne un coût plus faible.'
            ],
            [
              'Ethernet : 10^8 / 10^7 = 10.',
              'Fast-Ethernet : 10^8 / 10^8 = 1.',
              'Fibre : 10^8 / 10^9 = 0,1. Réponse : [10,1,0.1].'
            ]
          ),
          a(
            '4b',
            'Schéma des routeurs',
            'Pour contrôler ton schéma, donne le nombre de liaisons entre routeurs puis la somme de leurs coûts, sous la forme [nombre, somme].',
            '[8,13.4]',
            [
              'Reprends la liste des liaisons entre routeurs du contexte, sans les switchs.',
              'Associe à chaque liaison le coût de son type.'
            ],
            [
              'Liaisons : A–B 1, A–C 0,1, A–E 1, B–C 10, C–E 0,1, C–F 1, E–D 0,1, F–D 0,1.',
              'Il y a 8 liaisons.',
              'Somme : 1 + 0,1 + 1 + 10 + 0,1 + 1 + 0,1 + 0,1 = 13,4. Réponse : [8,13.4].'
            ],
            'Recopie le schéma des routeurs A à F et trace chaque liaison avec son coût. Le contrôle porte sur le nombre de liaisons et leur coût total.'
          ),
          a(
            '4c',
            'Routes de 192.168.2.1 à 192.168.4.1',
            'Un paquet va de 192.168.2.1 à 192.168.4.1 sans traverser deux fois le même routeur. Combien de routes sont possibles ?',
            '7',
            [
              'Le paquet part du routeur B et arrive au routeur D.',
              'B a deux voisins : examine séparément les routes commençant par A et par C.'
            ],
            [
              'Par A : B-A-E-D coûte 2,1 ; B-A-C-E-D 1,3 ; B-A-C-F-D 2,2 ; B-A-E-C-F-D 3,2.',
              'Par C : B-C-E-D coûte 10,2 ; B-C-F-D 11,1 ; B-C-A-E-D 11,2.',
              'Il y a 7 routes possibles.'
            ],
            'Écris chaque route avec son coût. Le contrôle porte seulement sur le nombre de routes.'
          ),
          a(
            '4d',
            'Route choisie par OSPF',
            'Quelle route OSPF choisit-il pour aller de 192.168.2.1 à 192.168.4.1 ? Réponds par une liste JSON de routeurs.',
            '["B","A","C","E","D"]',
            [
              'OSPF choisit la route de coût total minimal.',
              'La liaison B–C en Ethernet est très coûteuse.'
            ],
            [
              'Les routes qui commencent par B–C coûtent plus de 10.',
              'Parmi les routes par A, B-A-C-E-D coûte 1 + 0,1 + 0,1 + 0,1 = 1,3, le plus petit coût.',
              'La route empruntée est B, A, C, E, D.'
            ],
            'Justifie le choix en comparant les coûts. Le contrôle vérifie seulement la route.'
          )
        ]
      },
      {
        id: 'e4',
        title: 'Exercice 4 — Base de données musicale',
        context: `Table morceaux(id_morceau, titre, annee, id_interprete) : (1,'Like a Rolling Stone',1965,1), (2,'Respect',1967,2), (3,'Imagine',1970,3), (4,'Hey Jude',1968,4), (5,'Smells Like Teen Spirit',1991,5), (6,'I Want To hold Your Hand',1963,4).
Table interpretes(id_interprete, nom, pays) : (1,'Bob Dylan','États-Unis'), (2,'Aretha Franklin','États-Unis'), (3,'John Lennon','Angleterre'), (4,'The Beatles','Angleterre'), (5,'Nirvana','États-Unis').
id_morceau et id_interprete sont les clés primaires de leur table ; morceaux.id_interprete fait référence à interpretes.id_interprete. ORDER BY trie par ordre croissant ; COUNT(*) compte les lignes.
Requête de la question 2c : INSERT INTO interpretes VALUES (1, 'Trust', 'France');`,
        questions: [
          a(
            '1a',
            'Lire un filtre',
            'Écris le résultat de SELECT titre FROM morceaux WHERE id_interprete = 4; sous forme de liste JSON des titres, dans l’ordre des lignes de la table.',
            '["Hey Jude","I Want To hold Your Hand"]',
            [
              'Cherche les lignes de morceaux dont l’interprète a l’identifiant 4.',
              'Seule la colonne titre est affichée.'
            ],
            [
              'L’identifiant 4 correspond aux morceaux 4 et 6.',
              'La requête ne garde que leur titre.',
              'Résultat : Hey Jude et I Want To hold Your Hand.'
            ]
          ),
          s(
            '1b',
            'Interprètes anglais',
            'Écris une requête qui affiche les noms des interprètes originaires d’Angleterre.',
            musiqueDb,
            "SELECT nom FROM interpretes WHERE pays = 'Angleterre';",
            [['John Lennon'], ['The Beatles']],
            [
              'Le pays est une information de la table interpretes.',
              'La valeur recherchée est une chaîne : entoure-la d’apostrophes.'
            ],
            [
              'On interroge la table interpretes.',
              "Le filtre pays = 'Angleterre' garde John Lennon et The Beatles.",
              "Requête : SELECT nom FROM interpretes WHERE pays = 'Angleterre';"
            ]
          ),
          a(
            '1c',
            'Lire un tri',
            'Pour SELECT titre, annee FROM morceaux ORDER BY annee;, donne la suite des id_morceau des lignes obtenues, dans l’ordre, en liste JSON.',
            '[6,1,2,4,3,5]',
            [
              'ORDER BY annee trie du plus ancien au plus récent.',
              'Classe les six années avant d’écrire les identifiants.'
            ],
            [
              'Années : 1963 (6), 1965 (1), 1967 (2), 1968 (4), 1970 (3), 1991 (5).',
              'Le résultat affiche titre et annee dans cet ordre.',
              'Ordre des lignes : [6,1,2,4,3,5], de I Want To hold Your Hand (1963) à Smells Like Teen Spirit (1991).'
            ],
            'Écris le résultat complet (titre et année de chaque ligne). Le contrôle vérifie l’ordre des lignes.'
          ),
          s(
            '1d',
            'Compter les morceaux',
            'Écris une requête qui calcule le nombre de morceaux de la table morceaux.',
            musiqueDb,
            'SELECT COUNT(*) FROM morceaux;',
            [[6]],
            [
              'Une fonction d’agrégation renvoie une seule ligne.',
              'Aucun filtre n’est nécessaire.'
            ],
            [
              'COUNT(*) compte les lignes de la table indiquée après FROM.',
              'Il n’y a pas de WHERE : toutes les lignes sont comptées.',
              'Requête : SELECT COUNT(*) FROM morceaux;'
            ]
          ),
          s(
            '1e',
            'Titres par ordre alphabétique',
            'Écris une requête qui affiche les titres des morceaux par ordre alphabétique.',
            musiqueDb,
            'SELECT titre FROM morceaux ORDER BY titre;',
            [
              ['Hey Jude'],
              ['I Want To hold Your Hand'],
              ['Imagine'],
              ['Like a Rolling Stone'],
              ['Respect'],
              ['Smells Like Teen Spirit']
            ],
            ['Le tri porte sur une colonne de texte.', 'L’ordre croissant est l’ordre par défaut.'],
            [
              'On sélectionne la colonne titre de morceaux.',
              'ORDER BY titre trie les chaînes par ordre alphabétique croissant.',
              'Requête : SELECT titre FROM morceaux ORDER BY titre;'
            ],
            { ordered: true }
          ),
          a(
            '2a',
            'Clé étrangère',
            'Quel attribut de la table morceaux est une clé étrangère ?',
            'id_interprete',
            [
              'Une clé étrangère fait référence à la clé primaire d’une autre table.',
              'id_morceau est la clé primaire de morceaux elle-même.'
            ],
            [
              'morceaux contient id_morceau, titre, annee, id_interprete.',
              'id_interprete fait référence à la clé primaire de interpretes.',
              'La clé étrangère de morceaux est id_interprete.'
            ],
            'Cite la clé étrangère et justifie ton choix. Le contrôle porte sur le nom de l’attribut.'
          ),
          a(
            '2b',
            'Schéma relationnel',
            'Dans le schéma relationnel des deux tables, quelle relation porte une clé étrangère (notée #) ?',
            'morceaux',
            [
              'Un schéma relationnel indique, pour chaque relation, ses attributs, sa clé primaire soulignée et ses clés étrangères.',
              'Reprends la réponse de la question précédente.'
            ],
            [
              'interpretes(id_interprete, nom, pays) : clé primaire id_interprete, aucune clé étrangère.',
              'morceaux(id_morceau, titre, annee, #id_interprete) : clé primaire id_morceau.',
              'La relation morceaux porte la clé étrangère #id_interprete.'
            ],
            'Écris le schéma relationnel complet des deux tables avec les types des attributs. Le contrôle porte sur la relation qui contient la clé étrangère.'
          ),
          a(
            '2c',
            'Une insertion refusée',
            "INSERT INTO interpretes VALUES (1, 'Trust', 'France'); produit une erreur. Quel interprète possède déjà l’identifiant utilisé ? Donne son nom.",
            'Bob Dylan',
            [
              'Regarde la première valeur insérée : à quel attribut correspond-elle ?',
              'Deux lignes ne peuvent pas avoir la même clé primaire.'
            ],
            [
              'La première valeur, 1, est l’id_interprete.',
              'La table contient déjà la ligne (1, Bob Dylan, États-Unis).',
              'L’insertion viole l’unicité de la clé primaire, déjà prise par Bob Dylan.'
            ],
            'Explique pourquoi cette requête produit une erreur. Le contrôle porte sur l’interprète en conflit.'
          ),
          s(
            '3a',
            'Corriger une année',
            'Écris une requête qui remplace l’année du titre « Imagine » par 1971.',
            musiqueDb,
            "UPDATE morceaux SET annee = 1971 WHERE titre = 'Imagine';",
            [
              [1, 'Like a Rolling Stone', 1965, 1],
              [2, 'Respect', 1967, 2],
              [3, 'Imagine', 1971, 3],
              [4, 'Hey Jude', 1968, 4],
              [5, 'Smells Like Teen Spirit', 1991, 5],
              [6, 'I Want To hold Your Hand', 1963, 4]
            ],
            [
              'Il s’agit de modifier une ligne existante.',
              'Sans condition, tous les morceaux changeraient d’année.'
            ],
            [
              'UPDATE morceaux annonce la modification de cette table.',
              'SET annee = 1971 donne la nouvelle valeur.',
              "WHERE titre = 'Imagine' limite la modification à ce morceau."
            ],
            { verifyQuery: 'SELECT * FROM morceaux ORDER BY id_morceau;', ordered: true }
          ),
          s(
            '3b',
            'Ajouter The Who',
            'Écris une requête qui ajoute l’interprète « The Who », venant d’Angleterre, avec l’id_interprete 6.',
            musiqueDb,
            "INSERT INTO interpretes VALUES (6, 'The Who', 'Angleterre');",
            [
              [1, 'Bob Dylan', 'États-Unis'],
              [2, 'Aretha Franklin', 'États-Unis'],
              [3, 'John Lennon', 'Angleterre'],
              [4, 'The Beatles', 'Angleterre'],
              [5, 'Nirvana', 'États-Unis'],
              [6, 'The Who', 'Angleterre']
            ],
            [
              'Respecte l’ordre des colonnes : id_interprete, nom, pays.',
              'Les chaînes sont entre apostrophes, pas le nombre.'
            ],
            [
              'INSERT INTO interpretes ajoute une ligne à cette table.',
              "VALUES (6, 'The Who', 'Angleterre') fournit les trois valeurs dans l’ordre.",
              "Requête : INSERT INTO interpretes VALUES (6, 'The Who', 'Angleterre');"
            ],
            { verifyQuery: 'SELECT * FROM interpretes ORDER BY id_interprete;', ordered: true }
          ),
          s(
            '3c',
            'Ajouter My Generation',
            'The Who (id_interprete 6) est déjà dans la base d’essai. Écris une requête qui ajoute le titre « My Generation », sorti en 1965, avec l’id_morceau 7 et l’interprète qui convient.',
            musiqueDb + "\nINSERT INTO interpretes VALUES(6,'The Who','Angleterre');",
            "INSERT INTO morceaux VALUES (7, 'My Generation', 1965, 6);",
            [[7, 'My Generation', 1965, 6]],
            [
              'La dernière valeur est une clé étrangère : quel identifiant a The Who ?',
              'Respecte l’ordre id_morceau, titre, annee, id_interprete.'
            ],
            [
              'The Who a l’id_interprete 6.',
              'La ligne à insérer est (7, My Generation, 1965, 6).',
              "Requête : INSERT INTO morceaux VALUES (7, 'My Generation', 1965, 6);"
            ],
            { verifyQuery: 'SELECT * FROM morceaux WHERE id_morceau = 7;' }
          ),
          s(
            '4',
            'Titres des interprètes américains',
            'Écris une requête qui liste les titres des morceaux dont l’interprète vient des États-Unis.',
            musiqueDb,
            "SELECT titre FROM morceaux JOIN interpretes ON morceaux.id_interprete = interpretes.id_interprete WHERE pays = 'États-Unis';",
            [['Like a Rolling Stone'], ['Respect'], ['Smells Like Teen Spirit']],
            [
              'Le titre et le pays sont dans deux tables différentes.',
              'La jointure relie la clé étrangère à la clé primaire.'
            ],
            [
              'JOIN interpretes ON morceaux.id_interprete = interpretes.id_interprete associe chaque morceau à son interprète.',
              "WHERE pays = 'États-Unis' garde Bob Dylan, Aretha Franklin et Nirvana.",
              'SELECT titre affiche Like a Rolling Stone, Respect et Smells Like Teen Spirit.'
            ]
          )
        ]
      },
      {
        id: 'e5',
        title: 'Exercice 5 — Labyrinthe et diviser pour régner',
        context: `Un labyrinthe est une grille de cellules ; la cellule en haut à gauche a les coordonnées (0, 0) (ligne, colonne). Chaque cellule a quatre murs.
class Cellule : __init__(self, murNord, murEst, murSud, murOuest) crée self.murs = {'N': murNord, 'E': murEst, 'S': murSud, 'O': murOuest} (True si le mur est présent).
class Labyrinthe : __init__(self, hauteur, longueur) fait self.grille = self.construire_grille(hauteur, longueur). construire_grille : grille = [] ; for i in range(...) : ligne = [] ; for j in range(...) : cellule = ... ; ligne.append(...) ; puis grille.append(ligne) ; return grille.
creer_passage(self, c1_lig, c1_col, c2_lig, c2_col) : cellule1 = self.grille[c1_lig][c1_col] ; cellule2 = self.grille[c2_lig][c2_col] ; si c1_lig − c2_lig == 1 et c1_col == c2_col (cellule2 au Nord de cellule1) : cellule1.murs['N'] = False, puis ligne 19 à écrire ; elif …. (cellule2 à l’Ouest de cellule1) : lignes 22 et 23 à écrire.
creer_labyrinthe(self, ligne, colonne, haut, long) crée un labyrinthe de hauteur haut et de longueur long dont la cellule en haut à gauche est (ligne, colonne). Cas de base (haut = 1 ou long = 1) : supprimer tous les murs intérieurs. Sinon : couper la grille en deux, appliquer récursivement creer_labyrinthe, puis ouvrir un passage entre les deux moitiés.
Lignes 25 à 30 : if haut == 1 : for k in range(...) : self.creer_passage(ligne, k, ligne, k+1) ; elif long == 1 : for k in range(...) : self.creer_passage(...).
Question 6 : grille 4 × 8, tous les murs présents. Si haut ≥ long, coupe horizontale en deux moitiés égales ; sinon coupe verticale. Passage le plus au Nord pour une coupe verticale, le plus à l’Ouest pour une coupe horizontale.
Adaptation : les méthodes deviennent des fonctions (grille passée en paramètre ou passages enregistrés) ; une fonction verifier fournie décrit le résultat.`,
        questions: [
          a(
            '1',
            'Une cellule ouverte à l’Est',
            'Complète cellule = Cellule(...) pour créer une cellule qui possède tous ses murs sauf le mur Est. Donne l’appel complet, par exemple Cellule(…, …, …, …).',
            'Cellule(True, False, True, True)',
            [
              'L’ordre des paramètres est Nord, Est, Sud, Ouest.',
              'True signifie que le mur est présent.'
            ],
            [
              'Nord présent : True ; Est absent : False.',
              'Sud et Ouest présents : True, True.',
              'cellule = Cellule(True, False, True, True).'
            ],
            undefined,
            {
              accepted: [
                'Cellule(True,False,True,True)',
                'cellule = Cellule(True, False, True, True)',
                'cellule=Cellule(True,False,True,True)'
              ]
            }
          ),
          pc(
            '2',
            'Construire la grille',
            'Complète construire_grille(hauteur, longueur) (adaptée en fonction, sans self) : elle renvoie une liste de hauteur lignes, chacune contenant longueur cellules distinctes possédant leurs quatre murs.',
            'verifier',
            celluleClass +
              `def construire_grille(hauteur, longueur):
    grille = []
    for i in range(...):
        ligne = []
        for j in range(...):
            cellule = ...
            ligne.append(...)
        grille.append(ligne)
    return grille` +
              grilleVerif,
            celluleClass +
              `def construire_grille(hauteur, longueur):
    grille = []
    for i in range(hauteur):
        ligne = []
        for j in range(longueur):
            cellule = Cellule(True, True, True, True)
            ligne.append(cellule)
        grille.append(ligne)
    return grille` +
              grilleVerif,
            [
              [
                [2, 3],
                [2, [3, 3], true, true]
              ],
              [
                [1, 4],
                [1, [4], true, true]
              ],
              [
                [3, 1],
                [3, [1, 1, 1], true, true]
              ],
              [
                [0, 5],
                [0, [], true, true]
              ]
            ],
            [
              'La boucle extérieure crée les lignes, la boucle intérieure les cellules d’une ligne.',
              'Crée une nouvelle cellule à chaque tour : une même cellule partagée serait modifiée partout.'
            ],
            [
              'for i in range(hauteur) produit une ligne par tour.',
              'for j in range(longueur) remplit cette ligne.',
              'Lignes 9 et 10 : cellule = Cellule(True, True, True, True) puis ligne.append(cellule).'
            ]
          ),
          a(
            '3',
            'Passage vers le Nord',
            'cellule2 est au Nord de cellule1 et la ligne 18 supprime le mur Nord de cellule1. Écris l’instruction de la ligne 19.',
            "cellule2.murs['S'] = False",
            [
              'Un passage traverse deux murs : un dans chaque cellule.',
              'Le mur Nord de cellule1 fait face à quel mur de cellule2 ?'
            ],
            [
              'cellule2 est juste au-dessus de cellule1.',
              'Le mur qui les sépare est le mur Sud de cellule2.',
              "Ligne 19 : cellule2.murs['S'] = False."
            ],
            undefined,
            {
              accepted: [
                'cellule2.murs["S"] = False',
                "cellule2.murs['S']=False",
                'cellule2.murs["S"]=False'
              ]
            }
          ),
          pc(
            '4',
            'Passage vers l’Ouest',
            'Complète les lignes 21 à 23 de creer_passage (adaptée en fonction recevant la grille) pour le cas où cellule2 est à l’Ouest de cellule1. La ligne 19 de la question 3 n’est pas vérifiée ici.',
            'verifier',
            celluleClass +
              `def creer_passage(grille, c1_lig, c1_col, c2_lig, c2_col):
    cellule1 = grille[c1_lig][c1_col]
    cellule2 = grille[c2_lig][c2_col]
    # cellule2 au Nord de cellule1
    if c1_lig - c2_lig == 1 and c1_col == c2_col:
        cellule1.murs['N'] = False
        pass  # ligne 19 : ta réponse à la question 3
    # cellule2 à l'Ouest de cellule1
    elif ...:
        pass  # lignes 22 et 23` +
              passageVerif,
            celluleClass +
              `def creer_passage(grille, c1_lig, c1_col, c2_lig, c2_col):
    cellule1 = grille[c1_lig][c1_col]
    cellule2 = grille[c2_lig][c2_col]
    # cellule2 au Nord de cellule1
    if c1_lig - c2_lig == 1 and c1_col == c2_col:
        cellule1.murs['N'] = False
        cellule2.murs['S'] = False
    # cellule2 à l'Ouest de cellule1
    elif c1_lig == c2_lig and c1_col - c2_col == 1:
        cellule1.murs['O'] = False
        cellule2.murs['E'] = False` +
              passageVerif,
            [
              [
                [
                  [
                    [
                      [T, T, T, T],
                      [T, T, T, T]
                    ]
                  ],
                  0,
                  1,
                  0,
                  0
                ],
                [
                  [
                    [T, F, T, T],
                    [T, T, T, F]
                  ]
                ]
              ],
              [
                [
                  [
                    [
                      [T, T, T, T],
                      [T, T, T, T]
                    ],
                    [
                      [T, T, T, T],
                      [T, T, T, T]
                    ]
                  ],
                  1,
                  1,
                  1,
                  0
                ],
                [
                  [
                    [T, T, T, T],
                    [T, T, T, T]
                  ],
                  [
                    [T, F, T, T],
                    [T, T, T, F]
                  ]
                ]
              ],
              [
                [
                  [
                    [
                      [T, T, T, T],
                      [T, T, T, T]
                    ],
                    [
                      [T, T, T, T],
                      [T, T, T, T]
                    ]
                  ],
                  1,
                  1,
                  0,
                  0
                ],
                [
                  [
                    [T, T, T, T],
                    [T, T, T, T]
                  ],
                  [
                    [T, T, T, T],
                    [T, T, T, T]
                  ]
                ]
              ]
            ],
            [
              'À l’Ouest signifie même ligne et colonne inférieure d’une unité.',
              'Une cellule en diagonale n’est pas à l’Ouest : vérifie aussi la ligne.'
            ],
            [
              'Condition : c1_lig == c2_lig and c1_col - c2_col == 1.',
              'Le mur Ouest de cellule1 et le mur Est de cellule2 séparent les deux cellules.',
              "Lignes 21 à 23 : elif c1_lig == c2_lig and c1_col - c2_col == 1: cellule1.murs['O'] = False ; cellule2.murs['E'] = False."
            ]
          ),
          pc(
            '5',
            'Cas de base du labyrinthe',
            'Complète les lignes 25 à 30 de creer_labyrinthe (adaptée en fonction). Adaptation : creer_passage enregistre seulement chaque passage ; verifier renvoie la liste triée des passages créés.',
            'verifier',
            labyrintheDebut +
              `def creer_labyrinthe(ligne, colonne, haut, long):
    if haut == 1:  # Cas de base
        for k in range(...):
            creer_passage(ligne, k, ligne, k+1)
    elif long == 1:  # Cas de base
        for k in range(...):
            creer_passage(...)
    else:  # Appels récursifs
        pass  # Code non étudié` +
              labyrintheVerif,
            labyrintheDebut +
              `def creer_labyrinthe(ligne, colonne, haut, long):
    if haut == 1:  # Cas de base
        for k in range(colonne, colonne + long - 1):
            creer_passage(ligne, k, ligne, k+1)
    elif long == 1:  # Cas de base
        for k in range(ligne, ligne + haut - 1):
            creer_passage(k, colonne, k+1, colonne)
    else:  # Appels récursifs
        pass  # Code non étudié` +
              labyrintheVerif,
            [
              [
                [0, 0, 1, 4],
                [
                  [
                    [0, 0],
                    [0, 1]
                  ],
                  [
                    [0, 1],
                    [0, 2]
                  ],
                  [
                    [0, 2],
                    [0, 3]
                  ]
                ]
              ],
              [
                [2, 3, 1, 3],
                [
                  [
                    [2, 3],
                    [2, 4]
                  ],
                  [
                    [2, 4],
                    [2, 5]
                  ]
                ]
              ],
              [
                [1, 5, 4, 1],
                [
                  [
                    [1, 5],
                    [2, 5]
                  ],
                  [
                    [2, 5],
                    [3, 5]
                  ],
                  [
                    [3, 5],
                    [4, 5]
                  ]
                ]
              ],
              [[3, 3, 1, 1], []]
            ],
            [
              'Une rangée de long cellules a long − 1 murs intérieurs.',
              'La sous-grille ne commence pas forcément en (0, 0) : pars de colonne ou de ligne.'
            ],
            [
              'Cas haut == 1 : k va de colonne à colonne + long − 2, donc range(colonne, colonne + long - 1).',
              'Cas long == 1 : k parcourt range(ligne, ligne + haut - 1), une cellule et celle du dessous.',
              'Ligne 30 : creer_passage(k, colonne, k+1, colonne).'
            ]
          ),
          a(
            '6',
            'Dessiner le labyrinthe 4 × 8',
            'Pour contrôler ton dessin, compte les passages verticaux ouverts (entre une cellule et celle située juste en dessous) dans le labyrinthe final.',
            '10',
            [
              'Déroule les coupes : 4 × 8 → deux 4 × 4 → 2 × 4 → 2 × 2 → 1 × 2.',
              'Chaque coupe horizontale ouvre un passage vertical, dans sa colonne la plus à l’Ouest.'
            ],
            [
              'Chaque bloc 2 × 2 est coupé horizontalement : ses deux rangées 1 × 2 s’ouvrent, puis un passage vertical est créé à l’Ouest. Il y a 8 blocs 2 × 2, donc 8 passages verticaux.',
              'Chaque bloc 4 × 4 est coupé horizontalement en deux 2 × 4 reliés à l’Ouest : 2 passages verticaux de plus. Les coupes verticales ouvrent des passages horizontaux, en première ligne de leur zone.',
              'Total : 8 + 2 = 10 passages verticaux, parmi les 31 passages du labyrinthe.'
            ],
            'Dessine le labyrinthe complet obtenu sur la grille 4 × 8. Le contrôle vérifie seulement le nombre de passages verticaux.'
          )
        ]
      }
    ]
  }
};

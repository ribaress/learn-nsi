// Liste des vidéos par niveau et par thème (chapitre).
// Titres et chaînes : valeurs exactes renvoyées par l’oEmbed YouTube.
// Durées : champ lengthSeconds de la page de la vidéo. Relevés du 12 décembre 2026.
// fit : « intro » pour découvrir le thème, « approfondissement » pour aller plus loin.

const v = (id, title, channel, seconds, fit, summary) => ({
  id,
  title,
  channel,
  seconds,
  fit,
  summary
});

export const videoList = {
  snt: {
    programmation: [
      v(
        'dmLTk2lNlfM',
        'Programmation Python - SNT - Seconde - Les Bons Profs',
        'Les Bons Profs',
        300,
        'intro',
        'Une courte leçon de SNT sur les bases de la programmation en Python.'
      ),
      v(
        'vgiD6EPXt0Y',
        'Comment est né l’ordinateur ? - C’est pas sorcier',
        'C’est pas sorcier',
        1565,
        'approfondissement',
        'Fred et Jamy racontent l’histoire de l’ordinateur, des premières machines à calculer aux ordinateurs modernes.'
      )
    ],
    internet: [
      v(
        's18KtOLpCg4',
        'MOOC SNT / Internet, IP un protocole universel ?',
        'Inria - Médiation Scientifique',
        394,
        'intro',
        'Une vidéo du MOOC SNT de Class’Code et Inria : le protocole IP comme langage commun pour acheminer les données entre les machines.'
      ),
      v(
        'c-lGdqsktOE',
        'Le routage - SNT - Seconde - Les Bons Profs',
        'Les Bons Profs',
        179,
        'approfondissement',
        'Comment les routeurs font passer les paquets de proche en proche jusqu’à leur destination.'
      ),
      v(
        'KBBQThjupB0',
        'L’annuaire DNS, l’adresse symbolique - SNT - Seconde - Les Bons Profs',
        'Les Bons Profs',
        139,
        'approfondissement',
        'Le rôle du DNS, l’annuaire qui associe un nom de domaine à une adresse IP.'
      )
    ],
    web: [
      v(
        'GqD6AiaRo3U',
        'MOOC SNT / Le web, "site internet" ou "site web" ?',
        'Inria - Médiation Scientifique',
        318,
        'intro',
        'Une vidéo du MOOC SNT de Class’Code et Inria pour entrer dans le thème du Web et ne plus le confondre avec Internet.'
      ),
      v(
        'ZNyflFntnq4',
        'Le fonctionnement du Web - SNT - Seconde - Les Bons Profs',
        'Les Bons Profs',
        260,
        'approfondissement',
        'Le fonctionnement du Web : pages, liens, URL et échanges entre le navigateur et le serveur.'
      ),
      v(
        '-hJpuSoS2KA',
        'Les moteurs de recherche - SNT - Seconde - Les Bons Profs',
        'Les Bons Profs',
        201,
        'approfondissement',
        'Comment un moteur de recherche parcourt, indexe et classe les pages du Web.'
      )
    ],
    reseaux: [
      v(
        'nn1mIqW9oYQ',
        'MOOC SNT / Réseaux sociaux, le monde est-il si petit ?',
        'Inria - Médiation Scientifique',
        250,
        'intro',
        'Une vidéo du MOOC SNT de Class’Code et Inria sur les réseaux sociaux et la notion de « petit monde » dans les graphes de relations.'
      ),
      v(
        'ltTHAE_C-XI',
        'Réseaux sociaux, tous accros ? - Décod’actu',
        'Lumni',
        211,
        'approfondissement',
        'Un décryptage Lumni de la place des réseaux sociaux dans la journée des jeunes : une bonne entrée vers l’économie de l’attention.'
      )
    ],
    donnees: [
      v(
        'IJJgcZ2DEs0',
        'MOOC SNT / Données, comment les manipuler ?',
        'Inria - Médiation Scientifique',
        293,
        'intro',
        'Une vidéo du MOOC SNT de Class’Code et Inria sur les données structurées : comment les organiser et les traiter.'
      ),
      v(
        'y0seF6g95yo',
        'Cliquer, c’est polluer - Décod’actu',
        'Lumni',
        190,
        'approfondissement',
        'Un décryptage Lumni de l’impact écologique d’Internet et du nuage : équipements et centres de données consomment beaucoup d’énergie.'
      )
    ],
    cartographie: [
      v(
        'iTfNhcC2vBA',
        'MOOC SNT / Géolocalisation, comment s’y retrouver ?',
        'Inria - Médiation Scientifique',
        374,
        'intro',
        'Une vidéo du MOOC SNT de Class’Code et Inria pour entrer dans le thème localisation, cartographie et mobilité.'
      ),
      v(
        'e79tSIpLiDk',
        '#Galileo : fonctionnement du GPS européen',
        'CNES',
        213,
        'approfondissement',
        'Le CNES explique comment une constellation de satellites permet de se localiser partout sur Terre grâce à une mesure très précise du temps.'
      )
    ],
    embarquee: [
      v(
        'DOECi_ZKaYI',
        'MOOC SNT / Objets connectés, des robots dans nos maisons ?',
        'Inria - Médiation Scientifique',
        271,
        'intro',
        'Une vidéo du MOOC SNT de Class’Code et Inria sur l’informatique embarquée et les objets connectés du quotidien.'
      ),
      v(
        'UTJK8liwHKY',
        'Informatique embarquée et objets connectés (SNT 2de)',
        'Éditions Lelivrescolaire.fr',
        244,
        'approfondissement',
        'Un bilan du thème : programmes embarqués dans un microprocesseur, capteurs, actionneurs, interface homme-machine et définition d’un objet connecté.'
      )
    ],
    photographie: [
      v(
        'UnNPNc-F9ks',
        'MOOC SNT / Photographie numérique, du réel aux pixels ?',
        'Inria - Médiation Scientifique',
        256,
        'intro',
        'Une vidéo du MOOC SNT de Class’Code et Inria : comment la lumière captée devient une image faite de pixels.'
      ),
      v(
        'UgtzJRKPoWY',
        'Smartphones vs appareils photo : qui fait les meilleures photos ? - C’est pas sorcier',
        'C’est pas sorcier',
        1582,
        'approfondissement',
        'De la première photographie de Niépce au capteur numérique, puis une comparaison entre smartphones et appareils photo, qui mène vers la photographie computationnelle.'
      )
    ]
  },
  premiere: {
    histoire: [
      v(
        '76DE_ucL4SE',
        'Histoire de l’informatique - NSI - Première - Les Bons Profs',
        'Les Bons Profs',
        496,
        'intro',
        'Un panorama des grandes étapes de l’histoire de l’informatique au programme de première NSI, des machines à leurs pionniers.'
      ),
      v(
        'P66h8D5Lkwk',
        'La machine de Turing, une révolution des mathématiques et de l’informatique - Passe-science #11',
        'Passe-Science',
        551,
        'approfondissement',
        'Qu’est-ce qu’un calcul, qu’est-ce qu’un programme ? La vidéo présente la machine de Turing et l’idée de machine universelle.'
      )
    ],
    representations: [
      v(
        'zFZxyl19oS8',
        'Nombres entiers en base 2, 10, 16 - NSI - Première - Les Bons Profs',
        'Les Bons Profs',
        714,
        'intro',
        'Écrire les entiers en binaire, en décimal et en hexadécimal, et passer d’une base à l’autre.'
      ),
      v(
        'v6Y40T9CJMA',
        'Nombres flottants (partie 1) - NSI - Première - Les Bons Profs',
        'Les Bons Profs',
        820,
        'approfondissement',
        'Comment la machine représente les nombres réels par des flottants, et pourquoi cette représentation reste approchée.'
      ),
      v(
        'YvOK7WvwKeY',
        'ASCII, UNICODE et UTF8 - Spé NSI - Première Informatique',
        'NOVELCLASS',
        335,
        'approfondissement',
        'Comment les caractères sont codés en octets : la table ASCII, le standard Unicode et l’encodage UTF-8.'
      )
    ],
    construits: [
      v(
        'uy8lZihuOvs',
        'LISTES et TUPLES - Spé NSI - Première Informatique',
        'NOVELCLASS',
        557,
        'intro',
        'Les listes et les tuples en Python, les opérations sur les listes et leur parcours avec une boucle for, avec des exercices à faire en même temps.'
      ),
      v(
        'a10AeJ_o-44',
        'Python : Les dictionnaires',
        'Docstring',
        628,
        'approfondissement',
        'L’essentiel des dictionnaires Python : création, accès par clé, modification, suppression et erreurs fréquentes.'
      )
    ],
    tables: [
      v(
        'bR1AI7DKXMo',
        'Introduction sur les données en table',
        'MOOC NSI : Numérique et Sciences Informatiques',
        377,
        'intro',
        'Première vidéo d’une série du MOOC NSI : ouvrir un fichier de données en table et le charger en Python pour le manipuler.'
      ),
      v(
        'CSuCo3erbE8',
        'Manipuler les donnés sur plusieurs tables : fusion, concaténation',
        'MOOC NSI : Numérique et Sciences Informatiques',
        1111,
        'approfondissement',
        'Travailler sur plusieurs tables en Python : fusion, concaténation, puis enregistrement du résultat dans un fichier.'
      )
    ],
    web: [
      v(
        'pS-KnC_u44A',
        'Interagir avec un utilisateur en HTML, CSS et JAVASCRIPT - Spé NSI - Première Informatique',
        'NOVELCLASS',
        469,
        'intro',
        'Rendre une page interactive : un programme JavaScript réagit aux actions de l’utilisateur et modifie la page.'
      ),
      v(
        'WGdOWtKL5nA',
        'HTTP : comprendre l’essentiel en 4 minutes',
        'Cookie connecté',
        240,
        'intro',
        'Le rôle du protocole HTTP : les URL et le dialogue de requêtes et de réponses entre le client et le serveur.'
      ),
      v(
        '7W7WPMX7arI',
        'Comprendre le chiffrement SSL / TLS avec des emojis (et le HTTPS)',
        'Cookie connecté',
        573,
        'approfondissement',
        'Ce qui se passe lors d’une connexion HTTPS : chiffrement symétrique et asymétrique, et rôle des certificats.'
      )
    ],
    machines: [
      v(
        'RXoijfD_Hc8',
        'Architectures Von Neumann et Harvard - ch 2.2',
        'MOOC NSI : Numérique et Sciences Informatiques',
        202,
        'intro',
        'Un enseignant de l’ENS Paris-Saclay distingue l’architecture de von Neumann, où programme et données partagent la mémoire, de l’architecture Harvard.'
      ),
      v(
        '26jazyc7VNk',
        'Comprendre les modèles OSI et TCP/IP',
        'Cookie connecté',
        670,
        'approfondissement',
        'Les couches des modèles OSI et TCP/IP, et ce que chacune ajoute pour faire circuler les données sur un réseau.'
      )
    ],
    programmation: [
      v(
        'Jc9c0LOZg7I',
        'Mise au point d’un programme - NSI - Première - Les Bons Profs',
        'Les Bons Profs',
        311,
        'intro',
        'Mettre au point un programme : repérer les erreurs, tester son code et le rendre plus fiable.'
      ),
      v(
        'JDjZeLuT59s',
        'À quoi servent les tests unitaires ?',
        'Docstring',
        455,
        'approfondissement',
        'Pourquoi écrire des tests qui vérifient automatiquement qu’une fonction donne les résultats attendus, expliqué pour les débutants.'
      )
    ],
    algorithmique: [
      v(
        'U_6uVWWqMNQ',
        'Tri par insertion - NSI - Première - Les Bons Profs',
        'Les Bons Profs',
        355,
        'intro',
        'Le principe et le déroulement pas à pas du tri par insertion.'
      ),
      v(
        '42dxcXgKDCA',
        'Algorithmes gloutons. 1/5 : un problème d’optimisation',
        'MOOC NSI : Numérique et Sciences Informatiques',
        667,
        'approfondissement',
        'Un problème d’optimisation pour introduire les algorithmes gloutons : choisir à chaque étape ce qui paraît le meilleur, et se demander si le résultat est optimal.'
      )
    ]
  },
  terminale: {
    histoire: [
      v(
        'vgiD6EPXt0Y',
        'Comment est né l’ordinateur ? - C’est pas sorcier',
        'C’est pas sorcier',
        1565,
        'intro',
        'Des machines à calculer mécaniques de Pascal aux grands ordinateurs des années 1950, puis aux machines modernes : l’histoire de l’ordinateur racontée par Fred et Jamy.'
      ),
      v(
        'o_swEgbBhMU',
        'Les Machines de Turing',
        'ScienceEtonnante',
        1710,
        'approfondissement',
        'Ce qu’est une machine de Turing, comment elle exécute un calcul et pourquoi elle sert de modèle à tous les ordinateurs.'
      )
    ],
    structures: [
      v(
        '0r-pSf3PwVQ',
        'LES STRUCTURES DE DONNÉES : PILE, FILE et LISTE - NSI Terminale',
        'NOVELCLASS',
        278,
        'intro',
        'Les interfaces et les opérations des listes, des piles et des files, telles qu’au programme de terminale NSI.'
      ),
      v(
        'h6jciR8K43E',
        'Python : La programmation orientée objet',
        'Docstring',
        1519,
        'approfondissement',
        'Les bases de la programmation orientée objet en Python : classes, instances, attributs, méthodes et self.'
      ),
      v(
        'n9bTyNapnOs',
        'Structures de données relationnelles : les graphes - NSI - Terminale - Les Bons Profs',
        'Les Bons Profs',
        423,
        'approfondissement',
        'Les graphes comme structure de données relationnelle : sommets, arêtes et façons de les représenter.'
      )
    ],
    bases: [
      v(
        'jfN68J1xj4w',
        'Base de données - NSI - Terminale - Les Bons Profs',
        'Les Bons Profs',
        244,
        'intro',
        'Une courte leçon sur les bases de données et le modèle relationnel.'
      ),
      v(
        '0vJoRP6_5tI',
        'Apprendre et maitriser SQL : Clés étrangères et jointures',
        'Grafikart.fr',
        1376,
        'approfondissement',
        'Passer d’une table à plusieurs tables reliées par des clés étrangères, puis les interroger ensemble avec des jointures (JOIN).'
      )
    ],
    architectures: [
      v(
        'vKxpBDsKWO4',
        'PROCESSUS ET INTERBLOCAGE - Terminale NSI',
        'NOVELCLASS',
        246,
        'intro',
        'Ce qu’est un processus, comment le système partage le processeur, et comment des processus peuvent se bloquer mutuellement.'
      ),
      v(
        'bslQLLzzxcg',
        'LES PROTOCOLES DE ROUTAGE RIP et OSPF - NSI Terminale',
        'NOVELCLASS',
        567,
        'approfondissement',
        'Comment les routeurs choisissent une route : le nombre de sauts avec RIP, le coût des liaisons avec OSPF.'
      ),
      v(
        '7W7WPMX7arI',
        'Comprendre le chiffrement SSL / TLS avec des emojis (et le HTTPS)',
        'Cookie connecté',
        573,
        'approfondissement',
        'Ce qui se passe lors d’une connexion HTTPS : chiffrement symétrique et asymétrique, échange de clés et rôle de TLS.'
      )
    ],
    programmation: [
      v(
        'pg5YeSsOLZU',
        'Récursivité - NSI - Terminale - Les Bons Profs',
        'Les Bons Profs',
        424,
        'intro',
        'Le principe d’une fonction récursive : un cas de base et un appel de la fonction sur un problème plus petit.'
      ),
      v(
        'Zci9m08HQws',
        'L’ Entscheidungsproblem ou la fin des mathématiques ? | Voyages au pays des maths | ARTE',
        'ARTE',
        638,
        'approfondissement',
        'Church, Gödel et Turing se demandent si un algorithme peut décider de tout énoncé mathématique : la question qui fonde la calculabilité.'
      ),
      v(
        'fhn2WUemOYM',
        'Terminale NSI - Notion de programme en tant que donnée. Calculabilité, décidabilité. Pb de l’arrêt',
        'Cédric GERLAND',
        1101,
        'approfondissement',
        'Un cours de terminale : un programme est aussi une donnée, et le problème de l’arrêt est indécidable, montré sans formalisme.'
      )
    ],
    algorithmique: [
      v(
        'e6m__g6Be9A',
        'Construire et parcourir un arbre binaire de recherche (ABR) - préfixe, postfixe, infixe, en largeur.',
        'Méthode Maths',
        902,
        'intro',
        'Un exercice corrigé : construire un arbre binaire de recherche, puis le parcourir en ordres préfixe, infixe, suffixe et en largeur.'
      ),
      v(
        'kcedjJOjDpg',
        'Parcours en profondeur d’un graphe',
        'À la découverte des graphes',
        923,
        'approfondissement',
        'Le parcours en profondeur d’un graphe déroulé pas à pas : aller le plus loin possible, puis revenir en arrière.'
      ),
      v(
        'cjPv3fyarxU',
        'Term NSI - Algorithme de Boyer-Moore',
        'Cédric GERLAND',
        952,
        'approfondissement',
        'L’algorithme de recherche textuelle de Boyer-Moore, puis un exemple d’implémentation en Python.'
      )
    ]
  }
};

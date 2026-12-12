// Vidéos explicatives par thème (chapitre) des trois parcours.
//
// La liste des vidéos est dans video-list.js. Chaque vidéo a été vérifiée le 12 décembre
// 2026 : identifiant existant, intégration autorisée (oEmbed YouTube), titre et chaîne
// repris de l’oEmbed, durée relevée sur la page de la vidéo. Les vidéos restent la
// propriété de leurs auteurs ; le site les intègre sans les copier.
//
// Les questions de visionnage portent sur les notions du programme : elles guident un
// visionnage actif. Leurs réponses proposées reprennent le cours du site, pas une
// transcription des vidéos.
import { videoList } from './video-list.js';

export const VIDEOS_CHECKED_ON = '12 décembre 2026';

const q = (question, answer) => ({ question, answer });

const themeQuestions = {
  snt: {
    programmation: {
      questions: [
        q(
          'Qu’est-ce qu’une variable dans un programme ?',
          'Un nom associé à une valeur rangée en mémoire. Le programme peut lire cette valeur et la remplacer : score = 0, puis score = score + 1.'
        ),
        q(
          'À quoi sert une instruction conditionnelle (if … else) ?',
          'À n’exécuter certaines instructions que si une condition est vraie, et éventuellement d’autres instructions sinon.'
        ),
        q(
          'Quelle différence entre une boucle for et une boucle while ?',
          'for répète un nombre de fois connu ou parcourt une séquence ; while répète tant qu’une condition reste vraie, sans connaître forcément le nombre de tours à l’avance.'
        )
      ]
    },
    internet: {
      questions: [
        q(
          'Pourquoi les données sont-elles découpées en paquets ?',
          'Pour partager les liaisons entre de nombreux échanges : chaque paquet circule séparément, peut emprunter un chemin disponible, et seul un paquet perdu doit être renvoyé.'
        ),
        q(
          'À quoi sert une adresse IP ?',
          'À identifier une machine sur le réseau, pour que les routeurs puissent acheminer les paquets de proche en proche jusqu’à elle.'
        ),
        q(
          'Quel est le rôle du DNS ?',
          'Traduire un nom de domaine lisible, comme www.exemple.fr, en adresse IP, à la manière d’un annuaire.'
        )
      ]
    },
    web: {
      questions: [
        q(
          'Internet et le Web, est-ce la même chose ?',
          'Non. Internet est le réseau qui transporte les données ; le Web est un service qui l’utilise : des pages reliées par des liens hypertextes, consultées avec un navigateur grâce au protocole HTTP.'
        ),
        q(
          'Quels rôles jouent HTML et CSS ?',
          'HTML décrit la structure et le contenu de la page (titres, paragraphes, liens) ; CSS décrit sa mise en forme (couleurs, tailles, disposition).'
        ),
        q(
          'Que se passe-t-il quand on saisit une URL ?',
          'Le navigateur obtient l’adresse IP du serveur grâce au DNS, lui envoie une requête HTTP, puis affiche la réponse : un code d’état et le contenu demandé.'
        )
      ]
    },
    reseaux: {
      questions: [
        q(
          'Comment un réseau social gratuit gagne-t-il de l’argent ?',
          'Surtout par la publicité ciblée, rendue possible par les données d’usage. Plus l’attention est retenue longtemps, plus il y a de publicités à afficher.'
        ),
        q(
          'Que signifie l’effet « petit monde » ?',
          'Dans un très grand réseau, deux personnes sont souvent reliées par une courte chaîne de connaissances. Dans un graphe, cette distance est le nombre minimal de liens à parcourir.'
        ),
        q(
          'Que faire face au cyberharcèlement ?',
          'Ne pas répondre ni relayer, garder des preuves (captures d’écran), bloquer et signaler sur la plateforme, en parler à un adulte de confiance et appeler le 3018, numéro national gratuit.'
        )
      ]
    },
    donnees: {
      questions: [
        q(
          'Qu’est-ce qu’une donnée structurée ?',
          'Une donnée rangée selon une organisation commune, par exemple une table : chaque ligne décrit un objet, chaque colonne correspond à un descripteur.'
        ),
        q(
          'Comment est organisé un fichier CSV ?',
          'C’est un fichier texte : une ligne par enregistrement, des valeurs séparées par une virgule ou un point-virgule, et souvent une première ligne qui nomme les colonnes.'
        ),
        q(
          'Qu’est-ce qu’une métadonnée, et le « nuage » est-il immatériel ?',
          'Une métadonnée décrit une autre donnée : date, auteur, format, position… Le nuage repose sur des centres de données bien réels, qui consomment de l’électricité.'
        )
      ]
    },
    cartographie: {
      questions: [
        q(
          'Comment un récepteur GPS calcule-t-il sa position ?',
          'Il reçoit les signaux datés de plusieurs satellites (au moins quatre), en déduit sa distance à chacun grâce au temps de trajet, puis calcule sa position par trilatération.'
        ),
        q(
          'Pourquoi une carte numérique est-elle organisée en couches ?',
          'Chaque couche porte un type d’information (routes, relief, bâtiments, transports) que l’on peut afficher, masquer ou superposer selon le besoin.'
        ),
        q(
          'Comment un calculateur d’itinéraire choisit-il un trajet ?',
          'Il représente le réseau routier par un graphe dont les arêtes portent une distance ou une durée, puis cherche un plus court chemin, par exemple avec l’algorithme de Dijkstra.'
        )
      ]
    },
    embarquee: {
      questions: [
        q(
          'Quelle différence entre un capteur et un actionneur ?',
          'Le capteur mesure une grandeur physique et la transforme en donnée ; l’actionneur agit sur l’environnement (moteur, lampe, haut-parleur) sur ordre du programme.'
        ),
        q(
          'Qu’est-ce qu’un système embarqué ?',
          'Un système informatique intégré à un objet pour une tâche précise, souvent avec des contraintes de taille, d’énergie et de temps de réaction.'
        ),
        q(
          'Quel cycle suit le programme d’un objet connecté ?',
          'Acquérir des mesures, les traiter, décider puis agir, en boucle ; il peut aussi communiquer par réseau et proposer une interface (IHM) à l’utilisateur.'
        )
      ]
    },
    photographie: {
      questions: [
        q(
          'Que mesure le capteur d’un appareil photo ?',
          'Ses photosites mesurent la quantité de lumière reçue. Un filtre coloré, souvent une matrice de Bayer, fait que chacun ne mesure qu’une couleur ; un algorithme reconstruit ensuite les pixels.'
        ),
        q(
          'Comment la couleur d’un pixel est-elle codée ?',
          'Par trois valeurs Rouge, Vert et Bleu (RVB), le plus souvent comprises entre 0 et 255.'
        ),
        q(
          'Que contiennent les métadonnées EXIF ?',
          'La date, l’appareil, les réglages de prise de vue et parfois la position GPS : à vérifier avant de partager une photo.'
        )
      ]
    }
  },
  premiere: {
    histoire: {
      questions: [
        q(
          'Les algorithmes sont-ils nés avec les ordinateurs ?',
          'Non. Un algorithme est une suite finie d’instructions précises pour résoudre un problème ; on en trouve dès l’Antiquité, comme l’algorithme d’Euclide.'
        ),
        q(
          'Quelle idée importante associe-t-on à Alan Turing ?',
          'La machine universelle : une seule machine peut imiter n’importe quelle autre si on lui fournit la description de cette machine comme une donnée, c’est-à-dire un programme.'
        ),
        q(
          'Que change l’architecture de von Neumann ?',
          'Le programme est rangé dans la même mémoire que les données : on peut changer de programme sans recâbler la machine.'
        )
      ]
    },
    representations: {
      questions: [
        q(
          'Pourquoi les ordinateurs utilisent-ils le binaire ?',
          'Leurs circuits distinguent facilement deux états, notés 0 et 1. Toute information est donc codée par des suites de bits.'
        ),
        q(
          'Comment écrire 13 en binaire ?',
          '13 = 8 + 4 + 1, donc 1101 en base 2 : un bit à 1 pour chaque puissance de 2 utilisée.'
        ),
        q(
          'Pourquoi 0.1 + 0.2 ne donne-t-il pas exactement 0.3 en Python ?',
          'Les flottants sont stockés sur un nombre limité de bits et 0.1 n’a pas d’écriture binaire finie : le calcul porte sur des valeurs approchées.'
        )
      ]
    },
    construits: {
      questions: [
        q(
          'Quelle différence entre un tuple et une liste en Python ?',
          'Un tuple n’est pas modifiable après sa création ; une liste (tableau) peut être modifiée : ajout, suppression, remplacement d’éléments.'
        ),
        q(
          'Comment accéder à un élément d’une liste ?',
          'Par son indice, qui commence à 0 : t[0] est le premier élément et t[len(t) - 1] le dernier.'
        ),
        q(
          'À quoi sert un dictionnaire ?',
          'À associer des clés à des valeurs : on accède à une valeur par sa clé, par exemple eleve["nom"], et non par une position.'
        )
      ]
    },
    tables: {
      questions: [
        q(
          'Comment représenter une table en Python ?',
          'Souvent par une liste de dictionnaires : un dictionnaire par ligne, avec les mêmes clés (les descripteurs) pour toutes les lignes.'
        ),
        q(
          'Que faut-il vérifier après la lecture d’un fichier CSV ?',
          'Les valeurs lues sont des chaînes de caractères : il faut convertir les nombres avec int ou float avant de comparer ou calculer.'
        ),
        q(
          'Comment fusionner deux tables ?',
          'On associe les lignes qui ont la même valeur pour un descripteur commun, appelé clé, puis on regroupe leurs informations dans une nouvelle ligne.'
        )
      ]
    },
    web: {
      questions: [
        q(
          'Quel rôle joue JavaScript dans une page Web ?',
          'Il s’exécute dans le navigateur et rend la page interactive : il réagit à des événements (clic, saisie) et modifie le contenu affiché.'
        ),
        q(
          'Quelle différence entre les méthodes GET et POST ?',
          'GET place les paramètres dans l’URL, visibles et faciles à partager ; POST les envoie dans le corps de la requête. Seul HTTPS les protège en les chiffrant.'
        ),
        q(
          'Que garantit HTTPS ?',
          'Le chiffrement des échanges et l’authentification du serveur par un certificat. Il ne garantit pas que le site soit honnête.'
        )
      ]
    },
    machines: {
      questions: [
        q(
          'Quels sont les éléments de l’architecture de von Neumann ?',
          'Une unité arithmétique et logique, une unité de commande, une mémoire qui contient programme et données, des entrées-sorties, reliées par des bus.'
        ),
        q(
          'Que signifie « encapsulation » dans un réseau ?',
          'Chaque couche ajoute ses propres informations (un en-tête) autour des données de la couche du dessus : application, transport (TCP), réseau (IP), liaison.'
        ),
        q(
          'Que signifient les droits rwx sous Linux ?',
          'Lecture, écriture et exécution, définies séparément pour le propriétaire, le groupe et les autres ; la commande chmod les modifie.'
        )
      ]
    },
    programmation: {
      questions: [
        q(
          'Que contient la spécification d’une fonction ?',
          'Ce qu’elle attend de ses paramètres (préconditions) et ce qu’elle garantit en retour (postconditions), souvent écrits dans sa docstring.'
        ),
        q(
          'À quoi sert l’instruction assert ?',
          'À vérifier qu’une condition est vraie : si elle est fausse, le programme s’arrête avec une AssertionError. On l’utilise pour tester.'
        ),
        q(
          'Un jeu de tests réussi prouve-t-il qu’un programme est correct ?',
          'Non : il montre seulement que le programme fonctionne sur les cas essayés. On choisit donc des cas variés, dont les cas limites.'
        )
      ]
    },
    algorithmique: {
      questions: [
        q(
          'Comment fonctionne le tri par sélection ?',
          'On cherche le minimum de la partie non triée et on l’échange avec le premier élément de cette partie, puis on recommence. Le coût est quadratique.'
        ),
        q(
          'Quelle condition impose la recherche dichotomique ?',
          'Le tableau doit être trié. On compare la valeur cherchée à l’élément du milieu et on élimine une moitié à chaque étape : le coût est logarithmique.'
        ),
        q(
          'Un algorithme glouton donne-t-il toujours la meilleure solution ?',
          'Non. Il fait à chaque étape le choix qui semble le meilleur sur le moment, sans revenir en arrière : il est rapide mais pas toujours optimal.'
        )
      ]
    }
  },
  terminale: {
    histoire: {
      questions: [
        q(
          'Qu’est-ce qu’un programme enregistré ?',
          'Un programme rangé en mémoire comme une donnée : la même machine peut charger et exécuter des programmes différents.'
        ),
        q(
          'Pourquoi la machine de Turing reste-t-elle importante ?',
          'Elle donne une définition précise de ce qu’est un calcul, permet de penser une machine universelle et de démontrer qu’il existe des problèmes qu’aucun programme ne résout.'
        ),
        q(
          'Quelles évolutions techniques ont rendu les ordinateurs personnels possibles ?',
          'Le transistor, puis le circuit intégré et le microprocesseur ont réduit la taille, le coût et la consommation des machines.'
        )
      ]
    },
    structures: {
      questions: [
        q(
          'Quelle différence entre une interface et une implémentation ?',
          'L’interface dit quelles opérations on peut faire et ce qu’elles garantissent ; l’implémentation est la façon concrète de les réaliser. On peut changer l’une sans changer l’autre.'
        ),
        q(
          'Quelle différence entre une pile et une file ?',
          'Une pile rend d’abord le dernier élément ajouté (LIFO) ; une file rend d’abord le premier arrivé (FIFO).'
        ),
        q(
          'Comment représenter un graphe ?',
          'Par une matrice d’adjacence (une case par couple de sommets) ou par des listes de voisins (pour chaque sommet, la liste des sommets reliés).'
        )
      ]
    },
    bases: {
      questions: [
        q(
          'À quoi sert une clé primaire ?',
          'À identifier chaque ligne d’une relation de façon unique : deux lignes ne peuvent pas avoir la même valeur de clé primaire.'
        ),
        q(
          'Qu’est-ce qu’une clé étrangère ?',
          'Un attribut qui fait référence à la clé primaire d’une autre relation. Le SGBD refuse une valeur qui ne correspond à aucune ligne existante : c’est l’intégrité référentielle.'
        ),
        q(
          'À quoi sert une jointure (JOIN) ?',
          'À relier deux tables en associant les lignes dont la clé étrangère correspond à la clé primaire, pour réunir leurs informations dans un même résultat.'
        )
      ]
    },
    architectures: {
      questions: [
        q(
          'Que fait l’ordonnanceur d’un système d’exploitation ?',
          'Il partage le processeur entre les processus : chacun passe par les états prêt, élu et bloqué, selon une politique d’ordonnancement.'
        ),
        q(
          'Quelle différence entre RIP et OSPF ?',
          'RIP choisit la route avec le moins de sauts (routeurs traversés) ; OSPF choisit la route de coût total minimal, le coût dépendant du débit des liaisons.'
        ),
        q(
          'Comment HTTPS combine-t-il chiffrement asymétrique et symétrique ?',
          'Le chiffrement asymétrique (clé publique, clé privée) sert à authentifier le serveur et à convenir d’une clé de session ; les données sont ensuite chiffrées, plus rapidement, avec cette clé symétrique.'
        )
      ]
    },
    programmation: {
      questions: [
        q(
          'Que dit le problème de l’arrêt ?',
          'Aucun programme ne peut décider, pour tout programme et toute entrée, si ce programme finira par s’arrêter : certains problèmes sont indécidables.'
        ),
        q(
          'Que faut-il pour qu’une fonction récursive se termine ?',
          'Un cas de base qui renvoie un résultat sans nouvel appel, et des appels récursifs qui s’en rapprochent. Les appels en attente s’empilent dans la pile d’appels.'
        ),
        q(
          'Quels paradigmes de programmation distingue-t-on ?',
          'Impératif (suite d’instructions qui modifient un état), fonctionnel (composition de fonctions sans effet de bord) et objet (objets qui regroupent données et méthodes).'
        )
      ]
    },
    algorithmique: {
      questions: [
        q(
          'Quelle différence entre un parcours en largeur et un parcours en profondeur ?',
          'En largeur, on visite les sommets par distance croissante au départ, avec une file ; en profondeur, on va le plus loin possible avant de revenir, avec une pile ou la récursivité.'
        ),
        q(
          'Pourquoi le tri fusion est-il plus rapide qu’un tri par insertion sur de grandes listes ?',
          'Il divise la liste en deux, trie chaque moitié puis fusionne les résultats : son coût est en n log n au lieu de n² dans le pire cas.'
        ),
        q(
          'Quelle idée commune à la programmation dynamique et à Boyer-Moore ?',
          'Préparer ou mémoriser de l’information pour éviter de refaire un travail : les résultats des sous-problèmes pour l’une, une table de décalages du motif pour l’autre.'
        )
      ]
    }
  }
};

export const themeVideos = Object.fromEntries(
  Object.entries(themeQuestions).map(([level, chapters]) => [
    level,
    Object.fromEntries(
      Object.entries(chapters).map(([chapter, theme]) => [
        chapter,
        { ...theme, videos: videoList[level]?.[chapter] || [] }
      ])
    )
  ])
);

export const videoKey = (level, chapter, id) => `${level}/${chapter}/${id}`;
export const themeFor = (level, chapter) => themeVideos[level]?.[chapter] || null;
export function allVideos() {
  return Object.entries(themeVideos).flatMap(([level, chapters]) =>
    Object.entries(chapters).flatMap(([chapter, theme]) =>
      theme.videos.map((video) => ({ ...video, level, chapter }))
    )
  );
}
export const embedUrl = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=fr&cc_lang_pref=fr&cc_load_policy=1`;
export const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
export function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60),
    rest = seconds % 60;
  if (minutes >= 60)
    return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')}`;
  return rest ? `${minutes} min ${String(rest).padStart(2, '0')}` : `${minutes} min`;
}

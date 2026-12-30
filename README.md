# Atelier NSI

Une plateforme pédagogique interactive en français, de la seconde à la terminale : comprendre, prévoir, manipuler, programmer, tester et expliquer.

Les trois sections proposent **82 leçons**, **5 projets de synthèse** et **261 exercices**. Une matrice indépendante relie **154 capacités attendues** des programmes officiels aux leçons : 54 en SNT, 52 en première NSI et 48 en terminale NSI. Les sept thèmes SNT et la programmation transversale, les huit rubriques de première et les six rubriques de terminale sont présents. Les durées sont indicatives ; cette couverture documentaire ne constitue ni une certification de maîtrise ni une validation sur une classe réelle.

L’ancien chapitre « Du problème à la solution » reste disponible comme atelier introductif de six missions : livres et boîtes, robot, sous-tâches et dépendances, traces d’exécution, contre-exemples et Python. Ses anciennes adresses et les deux prolongements sur les contrats et la récursivité restent accessibles.

## Les trois parcours

- **Seconde SNT** : programmation, Internet, Web, réseaux sociaux, données structurées, localisation et cartographie, informatique embarquée et photographie numérique.
- **Première NSI** : histoire, représentations des données, types construits, tables, interactions Web, machines et systèmes, programmation et algorithmique.
- **Terminale NSI** : histoire, structures, bases de données et SQL, architectures et réseaux, langages et programmation, algorithmique.

L’accueil donne accès aux niveaux ; **Vidéos** regroupe les vidéos explicatives de chaque thème ; **Les programmes** affiche la correspondance capacité → leçon et la page du programme officiel. L’accueil et chaque niveau proposent de reprendre la dernière leçon ouverte. Sur téléphone, le bouton **Menu** affiche toutes les rubriques avec leur nom. Les sommaires sont légers ; le contenu complet est chargé par chapitre lors de son ouverture.

Les cinq projets sont un reportage numérique responsable en SNT, un tableau de bord CSV et un quiz Web en première, un labyrinthe et une médiathèque SQL en terminale. Leurs étapes, données, exemples, outils, tests et corrigés restent dans le site.

## Les vidéos explicatives

Chaque thème des trois parcours, soit les **22 chapitres**, propose **deux ou trois vidéos explicatives en français**. Une vidéo permet de découvrir le thème et les autres de l’approfondir. Elles sont accessibles :

- dans la page **Vidéos** du menu : **http://localhost:4173/#/videos** en développement, **http://localhost:4174/#/videos** pour le build. Ajouter `?niveau=snt`, `?niveau=premiere` ou `?niveau=terminale` pour ouvrir directement un niveau ;
- dans chaque chapitre de la page d’un niveau, et à l’étape « Comprendre » de chaque leçon, sous la forme d’un bloc « Le thème en vidéo » replié par défaut ;
- depuis l’accueil.

**Fonctionnement pédagogique.** La page rappelle une méthode de visionnage actif : lire les questions avant, mettre en pause pendant, reformuler après. Chaque thème propose trois questions de visionnage. Leur réponse possible reste repliée jusqu’à ce que l’élève choisisse de comparer. Chaque vidéo comporte une case « J’ai regardé cette vidéo en entier » et un champ « Ce que je retiens ». Ces deux éléments sont sauvegardés dans `progress.videos`, inclus dans l’export JSON et vérifiés à l’import. Ils ne donnent pas d’XP et ne valident aucune leçon : la vidéo complète le cours sans le remplacer.

**Respect de la vie privée.** Rien n’est demandé à YouTube avant le clic de l’élève : la carte affiche un aperçu local, sans miniature distante. Au clic, le lecteur est chargé depuis `youtube-nocookie.com`, avec sous-titres français demandés quand ils existent. Un lien « Ouvrir sur YouTube » est aussi proposé.

**Organisation.** `src/content/video-list.js` contient les vidéos par niveau et par chapitre : identifiant YouTube, titre et chaîne repris de l’oEmbed, durée, rôle (`intro` ou `approfondissement`) et résumé. `src/content/videos.js` contient les questions de visionnage et les fonctions utilitaires. Les composants sont `src/components/courses/ThemeVideos.vue` et `VideoCard.vue`, la page `src/views/VideosView.vue` et les styles `src/videos.css`.

**Ajouter ou remplacer une vidéo.**

1. Vérifier que l’intégration est autorisée. L’adresse `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=IDENTIFIANT&format=json` doit répondre en JSON ; une erreur 401 signifie que l’intégration est interdite.
2. Recopier le titre et la chaîne renvoyés.
3. Relever la durée en secondes.
4. Ajouter l’entrée dans `video-list.js`.
5. Lancer les vérifications :

```sh
npm test -- tests/unit/videos.test.js
npm run test:e2e -- videos.spec.js
```

Le test unitaire vérifie que chaque chapitre a au moins une vidéo et trois questions, que les identifiants et durées sont valides, et que la sauvegarde refuse des données mal formées. Le test navigateur vérifie qu’aucune requête vers YouTube ne part avant le clic. Il vérifie aussi la conservation de la marque « vue » après rechargement, la présence du bloc dans chaque chapitre et l’affichage à 360 px. Il intercepte les appels à YouTube et ne nécessite donc pas Internet.

**Limites.**

- Les vidéos appartiennent à leurs auteurs et nécessitent Internet.
- Un réseau d’établissement peut bloquer YouTube, et une vidéo peut être retirée ou rendue non intégrable après la vérification du 12 décembre 2026. Relancer la vérification oEmbed avant une séance importante.
- Les questions et réponses sont rédigées à partir du cours du site, pas d’une transcription : une vidéo peut employer un vocabulaire un peu différent ou simplifier.
- Pour plusieurs vidéos dont la description YouTube est vide (notamment Les Bons Profs), le résumé a été rédigé à partir du titre.
- Les vidéos n’ont pas été visionnées intégralement par un enseignant : un visionnage préalable reste recommandé avant de les proposer en classe.

## Les annales guidées

La rubrique **Annales guidées**, dans la navigation et depuis la terminale, propose **28 tutoriels** sur des sujets officiels de **2021 à 2026** : **12 sujets complets de Métropole** (jours 1 et 2 de chaque année, 44 exercices officiels, 428 questions et sous-questions), **12 sujets complets des Centres étrangers** (44 exercices officiels, 373 questions) et **4 extraits guidés** de la banque pratique (12 ateliers). Elle est accessible à **http://localhost:4173/#/annales** en développement, ou **http://localhost:4174/#/annales** dans l’aperçu du build. Des filtres permettent de choisir le centre, le groupe des Centres étrangers, l’année, le format écrit/pratique et le thème ou la référence. La recherche reconnaît aussi le nom de la session et la zone, avec ou sans accents.

### Centres étrangers

La sélection **Centres étrangers** comporte **12 sujets, un par groupe et par année de 2021 à 2026**, traités **en entier** : tous les exercices et toutes leurs sous-questions, soit 44 exercices officiels et 373 questions. Dans le catalogue, chaque carte s’intitule « Sujet complet · » suivi de la référence. La fiche affiche un exercice officiel à la fois ; des boutons permettent de passer de l’un à l’autre dans l’ordre choisi, avec le nombre de questions réussies. Accès direct : **http://localhost:4173/#/annales?centre=centres-etrangers** en développement ou **http://localhost:4174/#/annales?centre=centres-etrangers** pour le build. Les deux groupes sont affichés par défaut. Les filtres Centre et Groupe sont conservés dans l’adresse et se combinent avec l’année et la recherche. Ajouter `&groupe=1` ou `&groupe=2` au lien sélectionne un groupe directement. Changer de centre efface le filtre de groupe. La banque pratique est nationale : elle est distincte des centres d’examen de l’écrit et possède sa propre option dans le filtre.

**Groupe 1** :

| Année | Référence      | Exercices du sujet                                                                                |
| ----- | -------------- | ------------------------------------------------------------------------------------------------- |
| 2021  | `21-NSIJ1G11`  | Code de César ; flotte de vélos ; arbre binaire de recherche ; adressage IPv4 ; piles.            |
| 2022  | `22-NSIJ1G11`  | Calendrier ; panier automatique ; dossiers et fichiers ; base météorologique ; SoC et protocoles. |
| 2023  | `23-NSIJ1G11`  | Podcasts et SQL ; RIP et OSPF ; files et jeu Simon.                                               |
| 2024  | `24-NSIG11BIS` | **Sujet bis** : solitaire bulgare ; adressage et tables RIP ; traces GPS et trails.               |
| 2025  | `25-NSIJ1G11`  | Courses d’orientation ; soupe de nombres ; radiosondes et inventaire.                             |
| 2026  | `26-NSIJ1G11`  | Classement des athlètes ; chiffrement de Polybe ; programmation du démineur.                      |

**Groupe 2** :

| Année | Référence     | Zone retenue     | Exercices du sujet                                                                         |
| ----- | ------------- | ---------------- | ------------------------------------------------------------------------------------------ |
| 2021  | `21-NSIJ1AN1` | Amérique du Nord | Parc informatique ; SoC, processus et routage ; promotions ; arbre de compétition ; files. |
| 2022  | `22-NSIJ1AN1` | Amérique du Nord | Séjours sportifs ; réseau à sept routeurs ; arbre de pays ; palindromes et ADN ; file.     |
| 2023  | `23-NSIJ1LI1` | Liban            | Palindrome récursif ; pension, données et routage ; notation polonaise inversée.           |
| 2024  | `24-NSIJ1JA1` | Asie / Japon     | Antennes et stratégie gloutonne ; graphes de dépendances et piles ; base du personnel.     |
| 2025  | `25-NSIJ1JA1` | Asie / Japon     | Problème de l’arrêt ; compression de Huffman ; gestion du club de judo.                    |
| 2026  | `26-NSIJ1JA1` | Asie / Japon     | Compagnie de danse et chargement ; détecteur de spam ; simulation du routage RIP.          |

Le groupe 2 comprend plusieurs zones et ne correspond pas au jour 2 d’une épreuve. Le rattachement dépend de la session : le Liban appartient au groupe 2 dans le [tableau officiel de 2023](https://cache.media.education.gouv.fr/file/45/75/0/ensel620_annexe1_1428750.pdf), tandis qu’il figure dans le groupe 1 en 2026. Le Japon reste dans le groupe 2 du [tableau officiel de 2026](https://www.education.gouv.fr/media/230070/download). La fiche indique donc toujours la zone et le code réel du sujet, sans inventer de référence « G2 » commune.

Chaque sujet est couvert en entier, mais la sélection ne retient qu’un sujet par groupe et par année : elle ne couvre ni les deux jours ni toutes les zones de chaque groupe. Les fiches indiquent les adaptations (dessins transcrits en données, méthodes converties en fonctions testables) ; les questions rédigées disposent d’un brouillon sauvegardé et d’une vérification ciblée, sans notation de la rédaction. Les ateliers des anciens extraits sont réutilisés pour les questions correspondantes, ce qui conserve les réussites déjà enregistrées. Pour 2025 et 2026, le verrou s’applique **exercice par exercice**, dans les deux groupes : la correction d’un exercice officiel s’ouvre quand toutes ses questions sont réussies, et les autres exercices restent verrouillés. Les tests d’une question récente n’utilisent pas comme données les réponses à trouver dans une autre question de la même fiche.

### Métropole

La sélection **Métropole** comporte **12 sujets complets : le jour 1 et le jour 2 de la même session pour chaque année de 2021 à 2026**, soit 44 exercices officiels et 428 questions. Accès direct : **http://localhost:4173/#/annales?centre=metropole** en développement ou **http://localhost:4174/#/annales?centre=metropole** pour le build ; rechercher `NSIJ2` n’affiche que les jours 2. Les fiches fonctionnent comme celles des Centres étrangers : un exercice officiel affiché à la fois, toutes ses sous-questions guidées, une résolution expliquée par question et, pour 2025 et 2026, une correction débloquée exercice par exercice.

| Année | Jour 1                                                                                                    | Jour 2                                                                                                           |
| ----- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 2021  | `21-NSIJ1ME3` : adressage réseau ; dichotomie ; base AirOne ; classes Chambre et Gite ; arbre binaire.    | `21-NSIJ2ME3` : réseau et routage ; Aventuriers du Rail ; base Mendeleïev ; classe Yaourt et pile ; prénoms CSV. |
| 2022  | `22-NSIJ1ME1` : parenthèses et piles ; base de films ; binaire et routage ; somme d’un arbre ; LaserGame. | `22-NSIJ2ME1` : arbres binaires de recherche ; poussette et pile ; routage ; base musicale ; labyrinthe.         |
| 2023  | `23-NSIJ1ME1` : magasin de meubles en SQL ; routage d’entreprise ; coloriage d’une carte.                 | `23-NSIJ2ME1` : routage sur ARPANET ; vols spatiaux en SQL ; arbre binaire et files de mots de passe.            |
| 2024  | `24-NSIJ1ME1` : popularité de sites Web ; routage et croisières ; course de chiens de traîneaux.          | `24-NSIJ2ME1` : collection de CD et sécurité ; chargement glouton ; domaine skiable.                             |
| 2025  | `25-NSIJ1ME1` : guitares en SQL ; file de priorité ; réseau CaféNet.                                      | `25-NSIJ2ME1` : codage de Shannon-Fano ; ludothèque en SQL ; masque jetable et réseaux.                          |
| 2026  | `26-NSIJ1ME1` : réseau du lycée ; jeu du Recto-Verso ; plateforme de débat.                               | `26-NSIJ2ME1` : routage ; mise au point d’un taquin ; covoiturage, file et graphe.                               |

Pour 2021, la session retenue est celle de remplacement (`ME3`), dont les deux jours sont publiés. Les anciens ateliers des extraits du jour 1 sont réutilisés pour les questions correspondantes : les réussites déjà enregistrées sont conservées. Quand le sujet officiel contient une coquille (nom de colonne, indentation, donnée contradictoire), la fiche suit l’intention de l’énoncé et le signale dans « Périmètre et adaptations ». Limites connues : la seule version officielle trouvée du jour 2 de 2023 est la version en caractères agrandis (mêmes questions) ; le lien officiel du jour 2 de 2024 (`education.gouv.fr`) affiche une vérification anti-robot et n’a pas pu être contrôlé automatiquement.

### Banque pratique

Les pratiques portent sur le tri et les votes (sujet 01 de 2023), les arbres et le tri par sélection (sujet 01 de 2024), les voisins entrants et les groupes de chiffres (sujet 01 de 2025) et le codage RLE (sujet 1 de 2026).

Chaque fiche précise le code du sujet, la session, les questions et pages retenues, les adaptations et le lien direct vers le document du ministère. Les énoncés sont reformulés ; les résolutions sont des propositions pédagogiques d’Atelier NSI, pas des corrigés officiels. Pour la banque pratique, les fiches sont des extraits qui ne couvrent pas l’intégralité du sujet ; le catalogue ne couvre pas toutes les annales disponibles. Les sujets ne sont pas attribués à la licence des ressources libres de Gilles Lassus.

Le tutoriel présente les données et rappels, puis ses ateliers (trois pour un extrait, toutes les questions de l’exercice affiché pour un sujet complet) avec conseils, indices, réponses ou code à tester, résolution expliquée et erreur fréquente. **Pour 2021 à 2024**, les corrections sont consultables pendant le travail et leur consultation marque l’aide apportée. **Pour 2025 et 2026**, les corrections restent masquées jusqu’à la réussite des trois ateliers d’un extrait, ou de toutes les questions de l’exercice officiel affiché pour un sujet complet : deux pistes restent proposées, mais ni troisième indice résolu, ni modèle, ni explication donnant la réponse. Les tableaux de tests montrent les résultats du programme de l’élève et les réussites/échecs, en masquant la colonne des résultats attendus jusqu’au déblocage. Une tentative, une autoévaluation ou la lecture du sujet ne débloque rien. Les réussites sont reconnues par les vérifications de réponses et les tests Python/SQL existants.

Les réponses, programmes, indices, réussites et notes sont sauvegardés avec la terminale, sous des identifiants `annale-…`, et inclus dans l’export/import JSON habituel. Le déblocage acquis reste disponible après rechargement ou import d’une sauvegarde. Après la réussite de tous les ateliers ou de toutes les questions de la fiche, l’élève peut cocher trois critères de relecture ; les règles habituelles de XP s’appliquent. Ces tutoriels restent distincts du décompte des 82 leçons du programme.

Les réponses courtes vérifient des résultats ciblés ; la rédaction libre n’est pas notée. Les tests de sortie ne prouvent pas que le code utilise effectivement une méthode imposée : une relecture du raisonnement reste nécessaire. Le verrou est **pédagogique et local** : une modification volontaire des sources ou de la sauvegarde peut le contourner. Les corrigés ne constituent pas un secret protégé par un serveur. Les liens officiels nécessitent Internet et peuvent évoluer. Le RLE s’exerce sur des listes de pixels : la manipulation des fichiers PNG avec Pillow n’est pas incluse.

Pour vérifier cette rubrique :

```sh
npm test -- tests/unit/annales.test.js
npm run test:e2e -- annales.spec.js
npm run test:solutions
```

La dernière commande vérifie aussi toutes les solutions Python et SQL des annales avec le vrai Pyodide, en complément des cours et projets. La publication reste celle du site complet : compiler, puis transférer `dist/` et ses fichiers Python vers l’hébergement statique.

## Ouvrir le site

Sur cet ordinateur Windows, double-cliquer sur **lancer.cmd**. Il utilise la version récente de Node fournie par Codex lorsqu’elle est disponible, sinon le Node du système. Si ce dernier est trop ancien (moins de 22.18), `scripts/start.mjs` cherche une version compatible déjà installée avec **nvm-windows** (dossier `NVM_HOME` ou `%APPDATA%\nvm`), choisit la plus récente et l’annonce dans le terminal, sans changer l’installation système ni la version active de nvm. Puis ouvrir **http://localhost:4173/**. Si un serveur est déjà ouvert sur ce port, utiliser cette adresse directement. Garder son terminal ouvert pendant l’utilisation ; Ctrl+C l’arrête.

Depuis PowerShell, le même lancement se fait avec :

```powershell
Set-Location -LiteralPath 'D:\Data Perso\Asa\learn-nsi'
.\lancer.cmd
```

Pour une installation classique : **Node.js 24 LTS** recommandé (minimum 22.18), npm récent, puis :

```sh
npm install
npm run dev
```

La version Node 14 initialement installée sur cette machine est trop ancienne. Avec un nouveau Node installé, rouvrir le terminal avant de lancer npm.

Le serveur de développement écoute aussi sur le réseau local : ne le lancer que sur un réseau de confiance, et garder Vite à jour (`npm audit`, puis `npm audit fix` pour les correctifs compatibles). Pour essayer sur un téléphone connecté au même réseau, utiliser l’adresse « Network » affichée par Vite, avec le port 4173. L’accès dépend des règles réseau et du pare-feu de l’ordinateur.

## Vérifier et compiler

Exécuter les commandes depuis la racine du projet, là où se trouve `package.json`.

| Commande                 | Rôle                                                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `node --version`         | Vérifier la version de Node.js utilisée dans le terminal.                                                                                                                      |
| `npm --version`          | Vérifier que npm est disponible.                                                                                                                                               |
| `npm install`            | Installer les dépendances ; préparer automatiquement les fichiers Python locaux.                                                                                               |
| `npm ci`                 | Réinstaller exactement les versions du fichier `package-lock.json`, par exemple sur une autre machine ou en intégration continue. Remplace le dossier `node_modules` existant. |
| `npm run dev`            | Démarrer le serveur de développement sur **http://localhost:4173/** avec rechargement après modification des sources.                                                          |
| `npm test`               | Exécuter les tests unitaires des exercices, de la progression et des sauvegardes.                                                                                              |
| `npm run test:e2e`       | Vérifier le parcours dans Chrome, y compris Python, les sauvegardes et l’affichage mobile.                                                                                     |
| `npm run test:solutions` | Exécuter toutes les corrections Python et SQL des cours et projets dans le vrai Pyodide local. Préparer le runtime avec `npm install` ou `npm run build` auparavant.           |
| `npm run content:index`  | Régénérer les sommaires après ajout ou modification d’une leçon. Le build le fait automatiquement.                                                                             |
| `npm run format:check`   | Vérifier la mise en forme des fichiers sans les modifier.                                                                                                                      |
| `npm run format`         | Appliquer la mise en forme avec Prettier ; cette commande modifie les fichiers concernés.                                                                                      |
| `npm run build`          | Préparer Python et produire la version publiable dans `dist/`.                                                                                                                 |
| `npm run preview`        | Servir le dernier build sur **http://localhost:4174/** pour le vérifier localement. Ne recompile pas les sources.                                                              |

Pour vérifier une modification puis regarder son résultat compilé :

```sh
npm test
npm run test:e2e
npm run test:solutions
npm run format:check
npm run build
npm run preview
```

Arrêter le serveur avec **Ctrl+C** dans son terminal. Après une modification des sources, relancer `npm run build` avant de consulter le résultat avec `npm run preview`.

### Vérifications automatiques sur GitHub

Le workflow GitHub Actions `.github/workflows/verifications.yml` relance ces vérifications sur une machine Ubuntu neuve, avec Node.js 24, à chaque envoi de commits sur `main` et à chaque création ou mise à jour d’une pull request. Il signale une régression sans dépendre d’un lancement manuel. Il dispose seulement d’un accès en lecture au dépôt et **ne publie pas le site**.

Trois tâches s’exécutent en parallèle, chacune après son propre `npm ci` :

| Tâche affichée sur GitHub               | Commandes locales équivalentes                      | Ce qu’un échec signale                                                            |
| --------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------- |
| Mise en forme, tests unitaires et build | `npm run format:check`, `npm test`, `npm run build` | Fichier mal mis en forme, règle ou contenu incorrect, site impossible à compiler. |
| Solutions Python et SQL                 | `npm run test:solutions`                            | Correction d’un exercice refusée par ses propres tests dans le vrai Pyodide.      |
| Tests navigateur                        | `npm run test:e2e`                                  | Parcours cassé dans Chrome.                                                       |

Le résultat apparaît dans l’onglet **Actions** du dépôt et au bas de chaque pull request. Dans la première tâche, les trois commandes sont toutes lancées même si l’une échoue. Un nouveau commit sur une pull request annule la vérification précédente devenue inutile.

Si un test navigateur échoue, ouvrir l’exécution concernée dans **Actions** : la section **Artifacts** propose pendant 7 jours l’archive `captures-playwright-` suivie du numéro de tentative, avec la capture d’écran de chaque test en échec. Pour reproduire le problème, lancer la commande équivalente sur l’ordinateur, par exemple `npm run test:e2e -- videos.spec.js` pour un seul fichier.

L’installation télécharge les dépendances npm (conservées en cache d’une exécution à l’autre) et la roue SQLite : une panne de ces services peut faire échouer une tâche sans erreur dans le projet. Dans ce cas, relancer la tâche depuis **Actions**.

### Résoudre les problèmes de lancement

- **Version de Node trop ancienne** : vérifier `node --version`. Utiliser le lanceur Windows fourni sur cet ordinateur, ou installer une version compatible puis rouvrir le terminal.
- **Dépendances absentes** : exécuter `npm install` depuis la racine du projet.
- **Build interrompu après « Sommaires légers des trois niveaux préparés. »** : cette ligne confirme seulement la génération des sommaires des cours. Consulter la suite du journal Vite pour trouver le fichier et la ligne en erreur. Après une modification des annales, exécuter `npm test -- tests/unit/annales.test.js`, puis `npm run build` : le premier charge les sujets du catalogue, le second compile aussi leurs modules chargés à la demande. Une erreur de syntaxe dans une annale peut donc bloquer la publication de tout le site.
- **Avertissement `npm warn old lockfile`** : le verrou actuel est au format 1. Dans ce cas, npm complète ses métadonnées pendant l’installation ; si l’installation se termine et que le build démarre, chercher la cause de l’échec dans les lignes suivantes du journal.
- **Port 4173 déjà utilisé** : consulter le site déjà ouvert sur ce port s’il s’agit d’Atelier NSI, ou arrêter son serveur dans le terminal qui l’a lancé avant de recommencer.
- **Pas de dossier `dist/`** : exécuter `npm run build` avant `npm run preview`.
- **Python ne se charge pas** : vérifier la connexion et relancer l’exercice. Si les fichiers `public/python/` manquent, exécuter `npm install` ou `npm run build` pour les recréer.

Les tests navigateur utilisent Google Chrome installé et un serveur dédié sur http://localhost:4180. Ce port distinct évite de tester par erreur un ancien build ouvert sur le port 4173. Ils couvrent le parcours complet, la reprise, les variantes accompagnées, le transfert JSON, les prolongements, l’exécution réelle de Python, les erreurs, l’arrêt, le délai maximal et le format 360 px. Playwright peut lancer le serveur de test automatiquement si aucun n’est déjà ouvert. Les résultats temporaires, dont les captures d’écran des tests en échec, sont écrits dans le sous-dossier `atelier-nsi-test-results` du dossier temporaire du système (`%TEMP%` sous Windows, `/tmp` sous Linux) et remplacés à chaque lancement.

Pour vérifier seulement les trois améliorations pédagogiques :

```sh
npm test -- tests/unit/interactive-learning.test.js
npm run test:e2e -- interactive-learning.spec.js
```

Le script de préparation, exécuté par `postinstall` et avant chaque build, copie le runtime **Pyodide 0.29.3** depuis le paquet npm vers `public/python/`. Il télécharge aussi la roue SQLite correspondant au verrou Pyodide, vérifie son empreinte SHA256 et la conserve localement. Une connexion est nécessaire lors de la première préparation de cette roue ; les préparations suivantes réutilisent le fichier vérifié.

La distribution sert ses propres fichiers Python et SQLite, sans appel à un CDN pendant les exercices. Python est chargé à la demande, SQLite au premier exercice SQL. Un seul moteur Python reste actif à la fois pour limiter la mémoire. Les programmes reçoivent des paramètres et renvoient leurs résultats sans `input()`. Nombres, booléens, chaînes, listes, tuples et dictionnaires sont comparés structurellement ; un booléen n’est pas confondu avec un entier. Les tuples renvoyés sont représentés comme des listes JSON. Les modules et fichiers de données fournis sont recréés dans un répertoire virtuel pour chaque essai.

SQL est réellement exécuté avec SQLite en mémoire. Chaque essai repart de ses données initiales, avec contraintes de clés étrangères actives. Pour les requêtes de modification, une requête de contrôle vérifie le contenu final ; sinon, l’élève peut enchaîner plusieurs instructions (par exemple `UPDATE` puis `SELECT`) et seul le résultat de la dernière est comparé. Les lignes sont comparées sans imposer un ordre, sauf si l’exercice le demande explicitement. Arrêt manuel, limite de cinq secondes et limitation des sorties restent actifs.

Pour publier, transférer tout le contenu de **dist/**, y compris **python/**, vers un hébergement statique HTTPS qui sert les fichiers `.wasm` avec le type `application/wasm`. Le routage hash et les chemins relatifs permettent l’hébergement dans un sous-dossier. Ne pas ouvrir `index.html` directement en `file://` : les modules et workers nécessitent un serveur HTTP. La publication n’est pas effectuée automatiquement.

## Fonctionnement pédagogique

- Les cours partent de zéro : une situation familière pose la question avant le vocabulaire ou les formules. L’introduction explique l’utilité de la notion et annonce le chemin de compréhension. Les notions préalables sont réexpliquées sur place, avec de petits exemples, sans imposer de consulter un autre cours.
- Les raisonnements sont déroulés étape par étape. Des tableaux rendent visibles les calculs ou les états successifs ; des pauses de compréhension proposent une réponse et un retour expliqué, que l’élève peut revoir. Deux exemples de vie quotidienne accompagnent les exemples scolaires, avec leur lien précis à la notion et la limite de chaque comparaison.
- La leçon « Bases, octets et hexadécimal » repart de 13 billes et des centaines/dizaines/unités. Elle construit ensuite le binaire avec quatre interrupteurs, explique l’octet puis l’hexadécimal, et seulement ensuite les puissances, les limites de stockage et la syntaxe Python nécessaire. Le petit laboratoire intégré ne présente pas les nombres négatifs avant la leçon qui les introduit.
- Chaque leçon contient des objectifs et prérequis, des explications en petites étapes, trois exemples variés, une manipulation et trois exercices guidé/application/transfert, puis une reformulation et trois critères d’autoévaluation.
- Les niveaux et leçons restent accessibles librement. **À l’intérieur d’une leçon**, une première reformulation ouvre la manipulation ; une prévision, une action et une observation expliquée ouvrent les exercices. Répondre à un exercice ouvre le suivant ; après trois essais, le bilan devient accessible. Une mauvaise réponse permet donc de poursuivre l’entraînement, mais ne valide pas la leçon.
- Une leçon est terminée après trois exercices réussis et trois critères de relecture cochés. Les réponses libres sont autoévaluées : le site vérifie qu’elles sont renseignées, sans prétendre noter leur justesse.
- L’atelier introductif suit Découvrir, Manipuler, Expliquer et Bilan. Il demande une reformulation avant de manipuler, les activités réussies avant d’expliquer, et une explication écrite ou déclarée à voix haute avant le bilan.
- Les termes techniques soulignés en pointillés ouvrent une définition courte au survol, au focus clavier ou au toucher. Échap ou la perte du focus ferme la définition. Les acronymes sont reconnus comme des mots entiers ; les termes à l’intérieur des URL et du code ne sont pas réécrits.
- Les réponses aux pauses et les états des petits laboratoires de lecture sont sauvegardés. Ils ne rapportent pas de points supplémentaires et ne modifient pas les réussites des exercices. Les XP restent calculés sur les réussites uniques. Les étoiles et flèches de navigation utilisent des icônes vectorielles centrées dans leurs pastilles.
- Les indices utilisent un fond ivoire doré, une bordure or, un texte sombre et une indication du niveau d’aide. Deux premières pistes guident ; le troisième indice ou le corrigé distingue une réussite accompagnée. Lire une correction ne valide pas un exercice.
- Les exercices jugent des résultats et des contraintes, pas la ressemblance avec une réponse modèle. Plusieurs chemins et ordres sont acceptés quand ils respectent les dépendances.
- Trois aides : question de guidage, indice concret, exemple résolu. La consultation du troisième niveau classe la variante comme accompagnée. Une nouvelle variante peut être réussie sans corrigé.
- Une mission est terminée lorsque tous ses exercices sont réussis et que les quatre critères de relecture sont cochés. Les réponses libres ne sont pas notées automatiquement ; elles peuvent aussi être formulées à voix haute.
- Les badges Décomposer, Prévoir et Tester signalent un entraînement réussi. Expliquer repose sur une autoévaluation, clairement indiquée. Ils ne constituent pas une certification de maîtrise.
- Les simulations préparées proposent lecture, pause et pas-à-pas. Le code Python libre est exécuté et testé ; il ne dispose pas d’un débogueur générique pas-à-pas.

### XP, niveaux, badges et défis

L’aventure affiche les XP et le rang sur l’accueil et dans les leçons ; le bilan des compétences présente les six badges supplémentaires et le prochain défi. Une réussite sans corrigé vaut **30 XP**, une réussite accompagnée **15 XP**, une leçon ou mission terminée ajoute **40 XP** et un projet terminé **80 XP**. Les deux premières aides ne diminuent pas les points.

Les points sont dérivés des réussites enregistrées : rejouer ou relancer les tests ne multiplie pas les récompenses. Aucun classement, compte, pénalité d’erreur ou série quotidienne obligatoire. Les sauvegardes transportent les réussites ; XP et badges sont recalculés après import. Ils représentent un entraînement et une autoévaluation, pas une certification.

### Ressources libres

Les rubriques thématiques de première et terminale comportent chacune au moins deux exercices adaptés de ressources de Gilles Lassus, soit **25 adaptations**. Chaque exercice indique son auteur, le fichier GitHub à un SHA précis, la licence annoncée et les modifications. Les dépôts [première](https://github.com/glassus/premiere_nsi) et [terminale](https://github.com/glassus/terminale_nsi) annoncent CC-BY-SA sans numéro de version : le site conserve cette précision et n’invente pas une version. Les contenus tiers, notamment les sujets de bac hébergés dans les dépôts, ne sont pas automatiquement couverts par cette attribution.

Les exercices originaux sont identifiés. Les énoncés et les données sont intégrés localement ; les liens sources servent à retrouver l’origine. Les adaptations conservent les conditions de partage annoncées ; celles-ci ne doivent pas être confondues avec une licence générale du code de l’application.

## Manipuler les livres et suivre le code

### Mission 1 : un rangement que l’élève construit

L’atelier commence avec les livres sur la table et une seule boîte vide. Sélectionner un livre, puis **Placer ici** dans la boîte choisie. Après chaque placement, le prochain livre disponible est sélectionné. Chaque livre garde son numéro pour pouvoir suivre son déplacement.

- **Ajouter une boîte** prépare une nouvelle boîte vide, sans calculer la solution à la place de l’élève.
- Cliquer sur un livre rangé le remet sur la table ; on peut alors le placer ailleurs.
- **Retirer la boîte vide** permet de comparer un rangement avec plus ou moins de boîtes. Une boîte contenant encore des livres ne peut pas être retirée.
- Une boîte pleine refuse un livre supplémentaire et explique pourquoi. Aucun livre n’est dupliqué ou perdu.
- **Tout remettre sur la table** demande confirmation et recommence seulement le rangement de cette variante ; la réponse et les réussites restent conservées.

Les commandes fonctionnent au clic, au toucher et avec Tab/Entrée/Espace. Le rangement est sauvegardé automatiquement par variante. Il reste facultatif : l’élève peut aussi prévoir la réponse de tête et la vérifier directement.

### Mission 4 : deux façons de comprendre l’exécution

**Faire mes prédictions** conserve l’exercice par tour : prévoir les livres restants et le nombre de boîtes, vérifier, puis avancer.

**Observer le code** affiche en même temps :

- les sept lignes du corps d’une fonction Python, avec la ligne qui vient d’être exécutée surlignée ;
- les valeurs de `restants`, `boites` et `ranges`, avec une mise en évidence de celles qui changent ;
- les livres encore sur la table et ceux qui sont rangés dans les boîtes ;
- une explication de l’étape et le résultat vrai/faux de la condition de boucle.

Les commandes **Précédent**, **Suivant**, **Lire/Pause** et **Revenir au début du code** permettent d’avancer à son rythme. Le curseur est conservé après rechargement ; rouvrir la vue « Observer le code » pour le retrouver. Le symbole `—` indique qu’une variable n’a pas encore été initialisée. La variable intermédiaire `ranges` rend le calcul du minimum visible avant de retirer les livres.

Cette vue est une trace préparée de l’algorithme du chapitre. Elle ne débogue pas le code libre de la mission Python. Observer toute la simulation ne valide pas automatiquement les prédictions : revenir à l’autre vue pour les effectuer.

### Des retours adaptés à la réponse

Les messages distinguent une donnée manquante, un détail inutile, un nombre invalide, un manque de places et des boîtes en trop. Exemple : pour 13 livres et des boîtes de 6, proposer 2 boîtes fait apparaître les 12 places et le livre sans place. Les prédictions distinguent une erreur sur les livres restants d’un oubli du compteur, notamment pour la dernière boîte incomplète. La mission de tests réutilise ces explications lorsque le résultat attendu est incorrect.

## Progression et données

Un seul espace élève par navigateur, sans compte, serveur applicatif, analytics ni IA. Réponses, explications, code, aides, essais, réussites, états des manipulations, vidéos vues et notes de visionnage restent dans `localStorage`. YouTube n’est contacté que lorsque l’élève lance une vidéo. Les progrès des cours et projets sont séparés de ceux de l’atelier introductif. En cas de stockage indisponible ou plein, le site continue en mémoire et propose l’export.

**Une sauvegarde reste toujours relisible.** Avant chaque écriture, les nombres sont ramenés entre −100 000 et 100 000 et les textes à 100 000 caractères ; un message prévient l’élève si un texte est raccourci. Si une sauvegarde est malgré tout abîmée, le site écarte seulement les éléments incorrects et récupère le reste. L’original est d’abord mis de côté sous la clé `atelier-nsi.progress.v1.recuperation` : la page **Ma sauvegarde** permet de le télécharger, puis de le supprimer. S’il n’y a plus de place pour cette copie, la sauvegarde d’origine n’est pas modifiée.

**Plusieurs onglets.** Les onglets du même navigateur se synchronisent : chaque changement enregistré dans l’un est repris par les autres. Deux onglets ouverts sur la même leçon affichent donc la même étape et le même code.

L’export JSON UTF-8 au **format 2** contient `formatVersion`, `contentVersion`, `exportedAt` et `progress`. Les sauvegardes historiques au format 1 (`2026-10-chapitre-1`) sont migrées en conservant missions, réponses et prolongements. La clé navigateur historique est conservée. L’import, limité à 5 Mo, valide le fichier, affiche un résumé et demande confirmation avant remplacement ; il ne fusionne pas les parcours. Un fichier abîmé est récupéré en partie : la fenêtre de confirmation annonce le nombre d’éléments ignorés. Un fichier étranger au site ou d’une version inconnue est refusé, sans remplacer le travail courant. La réinitialisation efface aussi les cours, projets et récompenses. Sur un appareil partagé, exporter avant de réinitialiser ou de fermer le navigateur.

Le rangement manuel et le curseur de la trace sont inclus dans la sauvegarde. Ces champs sont facultatifs : les fichiers créés avant ces améliorations restent compatibles. Les affectations impossibles, les boîtes surchargées et les curseurs de forme incorrecte sont écartés lors de l’import.

Les essais restent illimités. Le carnet des exercices de tests conserve les 100 derniers essais par variante pour garder les sauvegardes légères et réimportables.

Le site suppose un navigateur récent compatible WebAssembly et une connexion pour charger les fichiers. Aucun mode hors ligne ni synchronisation entre appareils n’est garanti. Le fonctionnement sur téléphone est vérifié en émulation Chrome ; le clavier virtuel et les performances d’un téléphone réel restent à essayer sur les appareils des élèves.

## Organisation

```text
src/content/       Missions, variantes, indices, corrigés et sources
src/content/courses/ Parcours par niveau et chapitre, capacités officielles et projets
src/content/annales/ Catalogue des sujets, tutoriels, indices et résolutions
src/content/annales/complete/  Sujets complets des Centres étrangers
src/content/annales/metropole/ Sujets complets de Métropole (jours 1 et 2)
src/content/glossary.js Définitions contextuelles des termes informatiques
src/content/videos.js   Questions de visionnage par thème et utilitaires vidéo
src/content/video-list.js Vidéos explicatives vérifiées, par niveau et chapitre
src/domain/        Validation des exercices et des sauvegardes
src/domain/annales.js Déblocage des corrigés et filtrage des annales
src/domain/python-value.js Affichage des valeurs comme en Python (tuples, True, None)
src/composables/   État Vue, persistance et titre de la page
src/components/    Illustrations, activités, éditeur et éléments partagés
src/components/courses/ Cadre des leçons, laboratoires, définitions, aides, vidéos et récompenses
src/python/        Worker Pyodide et gestion des exécutions
src/views/         Parcours, missions, vidéos, bilan, sauvegarde, sources, défis
tests/unit/        Contrats des validateurs et de la progression
tests/e2e/         Scénarios navigateur
.github/workflows/ Vérifications automatiques sur GitHub
```

Pour modifier l’atelier introductif, commencer par `src/content/missions.js`. Pour les nouveaux parcours, lire [le contrat de contenu](docs/course-authoring.md), puis modifier le chapitre du niveau concerné. Chaque `coverage.js` recense indépendamment les capacités officielles ; les tests détectent une capacité sans leçon, des références inconnues, une rubrique vide ou un nombre insuffisant d’exemples, d’exercices et d’adaptations. Exécuter `npm run content:index` après une modification du sommaire, puis les tests et le build.

## Limites des laboratoires

Les réseaux, le terminal Linux, les objets connectés, le processeur et la cryptographie sont des modèles pédagogiques explicités, pas des équipements réels. La pratique Linux sur un système libre, les capteurs physiques, certaines manipulations de logiciels et le travail collectif nécessitent une mise en situation complémentaire ; les leçons distinguent cette pratique de l’entraînement dans le site.

L’aperçu Web exécute HTML, CSS et JavaScript dans une iframe isolée sans accès au document parent. Les images et scripts externes, `fetch` et formulaires sont bloqués par la politique de contenu. Cela n’interdit pas toute navigation de l’iframe elle-même : l’aperçu n’est pas un environnement réseau totalement fermé. Les exemples fournis utilisent des ressources locales et les échanges client-serveur du cours sont simulés.

La couverture des programmes a été reliée aux capacités des textes officiels en vigueur, vérifiés le **1er novembre 2026**. Les chiffres et usages qui évoluent sont datés et sourcés dans les leçons. Une validation en classe, sur appareils réels et avec un enseignant reste nécessaire pour évaluer la qualité des apprentissages.

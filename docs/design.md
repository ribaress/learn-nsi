# Atelier NSI — conception validée

Premier chapitre commun : comprendre, ordonner, décomposer, prévoir, tester, programmer. Autonomie complète, 2–3 h estimées, extensions première/terminale. Site français, ordinateur et téléphone à égalité. Relecture guidée des explications, sans IA. Python réel avec Pyodide. Sans compte : stockage local et fichier portable.

## Système visuel

Référence de conception générée avec Image Gen (image locale, non incluse dans le dépôt).

Fond gris lavande très clair #f7f7fc ; surfaces blanches ; encre #25233f ; accent #7160d8 ; menthe, pêche et jaune pâle pour les étapes. Plus Jakarta Sans auto-hébergée. Sidebar blanche, parcours en lignes numérotées, panneau de chapitre lavande, colonne des compétences. Rayon 16–20 px, bordures légères, ombres limitées. Animations motivées par les actions, reduced-motion respecté. Sur mobile : navigation compacte et activité en colonne. Les livres, boîtes et grilles sont natifs et manipulables.

### Lisibilité et repères

- **Texte** : les tailles passent par les variables `--text-xs` (12 px, minimum absolu) à `--text-lg` (16 px) de `src/style.css`, en `rem` pour suivre le réglage du navigateur. Ne pas écrire de taille en `px`, sauf dans les schémas SVG qui ont leurs propres unités. Le texte de lecture ne rapetisse pas sur téléphone, et les champs y font au moins 16 px pour éviter le zoom automatique de Safari ; seul l’éditeur de code reste plus petit.
- **Longueur de ligne** : `--measure` limite les paragraphes à environ 80 caractères ; les laboratoires et tableaux gardent toute la largeur.
- **Navigation** : une icône n’est jamais seule, chaque rubrique porte son nom. Sous 768 px, la liste s’ouvre avec le bouton « Menu ». Le fil d’Ariane et l’onglet affichent le titre réel de la leçon (`usePageTitle`).
- **Leçon** : l’XP tient sur une ligne. Une étape verrouillée reste lisible et porte un cadenas.
- **Couleur** : la couleur d’un niveau se lit sur le bandeau de sa carte ; le texte garde la même encre, pour qu’aucune carte ne paraisse désactivée.

## Architecture

Vue 3 / Vite / JavaScript / Vue Router hash / CSS natif. Contenus dans `src/content`, logique pure dans `src/domain`, état et persistance dans `src/composables`, activités par composants. Runtime Pyodide local dans worker avec arrêt et délai maximal. Tests unitaires Vitest et navigateur Playwright.

## Livraison

Application locale, build statique et instructions. Aucun compte, collecte de données, backend, publication automatique ou garantie hors ligne. Programmes officiels liés dans l'application ; lien terminale corrigé vers eduscol.education.gouv.fr (le plan contenait une faute de domaine).

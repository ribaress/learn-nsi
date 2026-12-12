import { test, expect } from '@playwright/test';
import { loadAnnale } from '../../src/content/annales/catalog.js';

// Les sujets complets des Centres étrangers affichent un exercice officiel à la fois ;
// la réussite de toutes ses questions débloque seulement la correction de cet exercice.
async function officialExercise(id, sectionId = 'e1') {
  const annale = await loadAnnale(id);
  return annale.sections.find((section) => section.id === sectionId).exercises;
}

async function solve(exercise, question) {
  if (question.kind === 'answer') {
    await exercise.getByLabel('Ta réponse', { exact: true }).fill(question.answer);
    await exercise.getByRole('button', { name: 'Vérifier ma réponse' }).click();
  } else {
    await exercise.locator('.python-editor textarea').fill(question.solution);
    await exercise.getByRole('button', { name: 'Exécuter les tests', exact: true }).click();
  }
  await expect(exercise.locator('.course-status.done')).toBeVisible({ timeout: 20000 });
}

test('filtrer les annales et ouvrir une référence officielle', async ({ page }) => {
  await page.goto('/#/annales');
  await expect(
    page.getByRole('heading', { name: 'Les annales guidées', exact: true })
  ).toBeVisible();
  await page.getByLabel('Année').selectOption('2026');
  // Centres étrangers groupes 1 et 2, Métropole jours 1 et 2, banque pratique.
  await expect(page.locator('.annale-card')).toHaveCount(5);
  await page.getByLabel('Format').selectOption('pratique');
  await expect(page.locator('.annale-card')).toHaveCount(1);
  await page.getByRole('link', { name: /Codage RLE/ }).click();
  await expect(page.getByRole('link', { name: /Ouvrir le sujet officiel/ })).toHaveAttribute(
    'href',
    /^https:\/\/sujets.examens-concours.gouv.fr\//
  );
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
});

test('les Centres étrangers sont accessibles par lien direct, année et recherche', async ({
  page
}) => {
  await page.goto('/#/annales?centre=centres-etrangers');
  await expect(page.getByRole('combobox', { name: 'Centre', exact: true })).toHaveValue(
    'centres-etrangers'
  );
  await expect(page.locator('.annale-card')).toHaveCount(12);
  await expect(page.locator('.annale-card').filter({ hasText: 'Métropole' })).toHaveCount(0);
  await page.getByRole('combobox', { name: 'Groupe', exact: true }).selectOption('1');
  await expect(page).toHaveURL(/groupe=1/);
  await expect(page.locator('.annale-card')).toHaveCount(6);
  await page.getByRole('combobox', { name: 'Année', exact: true }).selectOption('2026');
  await expect(page.locator('.annale-card')).toHaveCount(1);
  await expect(page.locator('.annale-card')).toContainText(
    'Corrigés débloqués exercice par exercice après réussite'
  );
  await page.getByRole('link', { name: 'Sujet complet · 26-NSIJ1G11', exact: true }).click();
  await expect(
    page.getByText('26-NSIJ1G11 · Centres étrangers · groupe 1 · jour 1', { exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole('navigation', { name: 'Exercices du sujet' }).getByRole('button')
  ).toHaveCount(3);
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
  await page.goto('/#/annales');
  await page.getByLabel('Rechercher', { exact: true }).fill('centres etrangers');
  await expect(page.locator('.annale-card')).toHaveCount(12);
});

test('groupe 2 : lien direct, filtres combinés et retour aux autres centres', async ({ page }) => {
  await page.goto('/#/annales?centre=centres-etrangers&groupe=2');
  await expect(page.getByRole('combobox', { name: 'Groupe', exact: true })).toHaveValue('2');
  await expect(page.locator('.annale-card')).toHaveCount(6);
  await page.reload();
  await expect(page.locator('.annale-card')).toHaveCount(6);
  await page.getByRole('combobox', { name: 'Année', exact: true }).selectOption('2023');
  await page.getByLabel('Rechercher', { exact: true }).fill('Liban');
  await expect(page.locator('.annale-card')).toHaveCount(1);
  await expect(page.locator('.annale-card')).toContainText('23-NSIJ1LI1');
  await page.getByLabel('Rechercher', { exact: true }).fill('');
  await page.getByRole('combobox', { name: 'Centre', exact: true }).selectOption('metropole');
  await expect(page.getByRole('combobox', { name: 'Groupe', exact: true })).toHaveCount(0);
  await expect(page).not.toHaveURL(/groupe=/);
  // Métropole 2023 : jour 1 et jour 2.
  await expect(page.locator('.annale-card')).toHaveCount(2);
});

test('groupe 2 en 2025 : un exercice entièrement réussi débloque sa seule correction, avec persistance', async ({
  page
}) => {
  test.setTimeout(120000);
  const questions = await officialExercise('annale-2025-groupe2-terminaison');
  const heuristic = questions.findIndex((question) => question.officialQuestion === '6');
  await page.goto('/#/annales/annale-2025-groupe2-terminaison');
  const exercises = page.locator('.course-exercise');
  await expect(exercises).toHaveCount(questions.length);
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
  await exercises
    .nth(heuristic)
    .locator('.python-editor textarea')
    .fill('def arret_essai2(programme):\n    return True');
  await exercises
    .nth(heuristic)
    .getByRole('button', { name: 'Exécuter les tests', exact: true })
    .click();
  await expect(exercises.nth(heuristic).locator('.python-results')).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Attendu', exact: true })).toHaveCount(0);
  await expect(page.locator('.annale-resolution')).toHaveCount(0);
  for (const [index, question] of questions.entries()) {
    if (index === heuristic) continue;
    await solve(exercises.nth(index), question);
  }
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
  await solve(exercises.nth(heuristic), questions[heuristic]);
  await expect(page.getByText('Corrigé débloqué', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(questions.length);
  await page.reload();
  await expect(page.getByText('Corrigé débloqué', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /Exercice 2 — Compression de Huffman/ }).click();
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
});

test('Centres étrangers 2026 : les essais de tri ne révèlent pas le score à trouver et les réussites débloquent le corrigé', async ({
  page
}) => {
  test.setTimeout(120000);
  const questions = await officialExercise('annale-2026-centres-etrangers-athletes');
  const position = (number) =>
    questions.findIndex((question) => question.officialQuestion === number);
  await page.goto('/#/annales/annale-2026-centres-etrangers-athletes');
  const exercises = page.locator('.course-exercise');
  await expect(exercises).toHaveCount(questions.length);
  const attempts = [
    ['2', 'def nb_points(epreuve, valeur):\n    return 0'],
    ['4', 'def classer(l):\n    return []']
  ];
  for (const [number, code] of attempts) {
    const exercise = exercises.nth(position(number));
    await exercise.locator('.python-editor textarea').fill(code);
    await exercise.getByRole('button', { name: 'Exécuter les tests', exact: true }).click();
    await expect(exercise.locator('.python-results')).toBeVisible();
    await expect(exercise.locator('.python-results')).not.toContainText('454');
  }
  await expect(page.getByRole('columnheader', { name: 'Attendu', exact: true })).toHaveCount(0);
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
  const last = questions.length - 1;
  for (const [index, question] of questions.entries()) {
    if (index === last) continue;
    await solve(exercises.nth(index), question);
  }
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
  await solve(exercises.nth(last), questions[last]);
  await expect(page.getByText('Corrigé débloqué', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(questions.length);
  await page.reload();
  await expect(page.getByText('Corrigé débloqué', { exact: true })).toBeVisible();
});

test('Métropole 2026 : seul un exercice entièrement réussi débloque sa résolution, avec reprise', async ({
  page
}) => {
  test.setTimeout(180000);
  const questions = await officialExercise('annale-2026-ecrit-reseau');
  await page.goto('/#/annales/annale-2026-ecrit-reseau');
  const exercises = page.locator('.course-exercise');
  await expect(exercises).toHaveCount(questions.length);
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
  await expect(page.locator('.annale-resolution')).toHaveCount(0);
  await exercises.nth(0).getByRole('button', { name: 'Afficher un indice', exact: true }).click();
  await exercises.nth(0).getByRole('button', { name: 'Afficher un indice', exact: true }).click();
  await expect(
    exercises.nth(0).getByRole('button', { name: 'Afficher un indice', exact: true })
  ).toHaveCount(0);
  await expect(page.getByText(/Exemple résolu consulté/)).toHaveCount(0);
  await exercises.nth(0).getByLabel('Ta réponse', { exact: true }).fill('incorrect');
  await exercises.nth(0).getByRole('button', { name: 'Vérifier ma réponse' }).click();
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  const last = questions.length - 1;
  for (const [index, question] of questions.entries()) {
    if (index === last) continue;
    await solve(exercises.nth(index), question);
  }
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
  await solve(exercises.nth(last), questions[last]);
  await expect(page.getByText('Corrigé débloqué', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(questions.length);
  await page.locator('.annale-resolution summary').first().click();
  await expect(
    page
      .locator('.annale-resolution')
      .first()
      .getByText(/172 se décompose/)
  ).toBeVisible();
  await page.reload();
  await expect(page.getByText('Corrigé débloqué', { exact: true })).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Exercices du sujet' })
    .getByRole('button')
    .nth(1)
    .click();
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
});

test('Métropole : chaque année propose les sujets complets des deux jours', async ({ page }) => {
  await page.goto('/#/annales?centre=metropole');
  await expect(page.locator('.annale-card')).toHaveCount(12);
  await page.getByLabel('Rechercher', { exact: true }).fill('NSIJ2');
  await expect(page.locator('.annale-card')).toHaveCount(6);
  await page.getByRole('link', { name: 'Sujet complet · 26-NSIJ2ME1', exact: true }).click();
  await expect(page.getByRole('link', { name: /Ouvrir le sujet officiel/ })).toHaveAttribute(
    'href',
    /^https:\/\/sti\.eduscol\.education\.fr\//
  );
  await expect(
    page.getByRole('navigation', { name: 'Exercices du sujet' }).getByRole('button')
  ).toHaveCount(3);
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
});

test('2025 : pas de modèle ni de résolution après un essai SQL incorrect', async ({ page }) => {
  await page.goto('/#/annales/annale-2025-ecrit-guitares');
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(0);
  await page.locator('.python-editor textarea').first().fill('SELECT 0;');
  await page.getByRole('button', { name: 'Exécuter les tests', exact: true }).first().click();
  await expect(page.locator('.python-results').first()).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Attendu', exact: true })).toHaveCount(0);
  await expect(page.getByText('Corrigé verrouillé', { exact: true })).toBeVisible();
  await expect(page.locator('.annale-resolution')).toHaveCount(0);
});

test('2025 pratique : le vrai Python débloque les corrigés seulement après toutes les réussites', async ({
  page
}) => {
  await page.goto('/#/annales/annale-2025-pratique-graphes');
  const exercises = page.locator('.course-exercise');
  await expect(exercises).toHaveCount(3);
  await exercises.nth(0).getByLabel('Ta réponse', { exact: true }).fill('[2,3]');
  await exercises.nth(0).getByRole('button', { name: 'Vérifier ma réponse' }).click();
  const codes = [
    'def voisins_entrants(adj, x):\n    return [y for y in range(len(adj)) if x in adj[y]]',
    `def nombre_suivant(s):
    groupes = []
    i = 0
    while i < len(s):
        j = i + 1
        while j < len(s) and s[j] == s[i]:
            j += 1
        groupes.append(str(j-i) + s[i])
        i = j
    return ''.join(groupes)`
  ];
  for (const [index, code] of codes.entries()) {
    const exercise = exercises.nth(index + 1);
    await exercise.locator('.python-editor textarea').fill(code);
    await exercise.getByRole('button', { name: 'Exécuter les tests', exact: true }).click();
    await expect(exercise.locator('.course-status.done')).toBeVisible();
    if (index === 0) {
      await expect(page.locator('.exercise-solution')).toHaveCount(0);
      await expect(page.getByRole('columnheader', { name: 'Attendu', exact: true })).toHaveCount(0);
    }
  }
  await expect(page.getByText('Corrigé débloqué', { exact: true })).toBeVisible();
  await expect(page.locator('.exercise-solution')).toHaveCount(3);
  await expect(page.getByRole('columnheader', { name: 'Attendu', exact: true })).toHaveCount(2);
  await page.reload();
  await expect(page.getByText('Corrigé débloqué', { exact: true })).toBeVisible();
});

test('une annale ancienne propose les corrections, sans réussite automatique, et tient sur mobile', async ({
  page
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/#/annales/annale-2023-pratique-vote');
  await expect(page.locator('.exercise-solution')).toHaveCount(3);
  await page.locator('.exercise-solution summary').first().click();
  await expect(page.getByText('0 / 3 ateliers réussis', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true
  );
  await page.goto('/#/annales/inconnu');
  await expect(page.getByRole('heading', { name: 'Tutoriel introuvable' })).toBeVisible();
});

import { test, expect } from '@playwright/test';

const KEY = 'atelier-nsi.progress.v1';
const lesson = (reflection) => ({
  exercises: {},
  discoveryAnswer: '',
  reflection,
  selfReview: [],
  activity: {},
  step: 3
});
function backup() {
  return {
    formatVersion: 2,
    contentVersion: '2026-11-programmes-complets',
    progress: {
      contentVersion: '2026-11-programmes-complets',
      lastMission: 'prevoir',
      missions: { prevoir: { step: 1, round: 0, discoveryAnswer: 'Je prévois.' } },
      extensions: {},
      courses: { terminale: { lessons: { 'lecon-1': lesson('Un'), 'lecon-2': lesson('Deux') } } }
    }
  };
}
async function seed(page, value) {
  await page.goto('/');
  await page.evaluate(
    ([key, text]) => localStorage.setItem(key, text),
    [KEY, typeof value === 'string' ? value : JSON.stringify(value)]
  );
  await page.reload();
}
const stored = (page) => page.evaluate((key) => JSON.parse(localStorage.getItem(key)), KEY);

test('un nombre démesuré dans une activité n’efface pas le travail au rechargement', async ({
  page
}) => {
  await seed(page, backup());
  await page.goto('/#/mission/prevoir');
  await page.getByLabel('Livres restants').fill('123456');
  await page.reload();
  await expect(page.getByLabel('Livres restants')).toBeVisible();
  await expect(page.locator('.storage-warning')).toHaveCount(0);
  const { progress } = await stored(page);
  expect(Object.keys(progress.courses.terminale.lessons)).toEqual(['lecon-1', 'lecon-2']);
});

test('une sauvegarde abîmée est récupérée en partie et sa copie intacte reste disponible', async ({
  page
}) => {
  const damaged = backup();
  damaged.progress.courses.terminale.lessons['lecon-2'].activity = { color: 'rouge' };
  await seed(page, damaged);
  await expect(page.locator('.storage-warning')).toContainText('Une partie de ta sauvegarde');
  await page.locator('.storage-warning').getByRole('link').click();
  await expect(
    page.getByRole('heading', { name: 'Une copie de ton ancienne sauvegarde' })
  ).toBeVisible();
  const { progress } = await stored(page);
  expect(progress.courses.terminale.lessons['lecon-1'].reflection).toBe('Un');
  expect(progress.courses.terminale.lessons['lecon-2'].reflection).toBe('Deux');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Télécharger la copie', exact: true }).click()
  ]);
  const chunks = [];
  for await (const chunk of await download.createReadStream()) chunks.push(chunk);
  expect(JSON.parse(Buffer.concat(chunks).toString('utf8'))).toEqual(damaged);
  await page.getByRole('button', { name: 'Supprimer la copie', exact: true }).click();
  await page.getByRole('button', { name: 'Supprimer définitivement', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Télécharger la copie' })).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.storage-warning')).toHaveCount(0);
});

test('une sauvegarde totalement illisible est mise de côté avant de repartir', async ({ page }) => {
  await seed(page, '{"progress": abîmé');
  await expect(page.locator('.storage-warning')).toContainText('n’a pas pu être lue');
  await page.goto('/#/videos');
  await page.getByRole('checkbox').first().check();
  await page.goto('/#/sauvegarde');
  await expect(page.getByRole('button', { name: 'Télécharger la copie' })).toBeVisible();
  const copies = await page.evaluate(() => Object.values({ ...localStorage }));
  expect(copies).toContain('{"progress": abîmé');
});

test('importer un fichier abîmé annonce ce qui sera ignoré', async ({ page }) => {
  const damaged = backup();
  damaged.progress.missions.inconnue = {};
  await page.goto('/#/sauvegarde');
  await page.getByLabel('Choisir une sauvegarde').setInputFiles({
    name: 'abimee.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(damaged))
  });
  await expect(page.getByRole('dialog')).toContainText('1 élément illisible sera ignoré');
  await page.getByRole('button', { name: 'Remplacer et reprendre', exact: true }).click();
  const { progress } = await stored(page);
  expect(Object.keys(progress.courses.terminale.lessons)).toHaveLength(2);
});

test('deux onglets ouverts gardent le travail de chacun', async ({ context }) => {
  const first = await context.newPage();
  await first.goto('/#/videos');
  const second = await context.newPage();
  await second.goto('/#/videos');
  await second.getByRole('checkbox').nth(1).check();
  await expect(first.getByRole('checkbox').nth(1)).toBeChecked();
  await first.getByRole('checkbox').nth(0).check();
  await expect(second.getByRole('checkbox').nth(0)).toBeChecked();
  const { progress } = await stored(first);
  expect(Object.values(progress.videos).filter((video) => video.watched)).toHaveLength(2);

  // Sans modification, aucun onglet ne doit réécrire la sauvegarde en boucle.
  const { exportedAt } = await stored(first);
  await first.waitForTimeout(600);
  expect((await stored(first)).exportedAt).toBe(exportedAt);
});

test('sur téléphone, le lien d’aide garde un nom lisible', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Comment ça marche', exact: true })).toBeVisible();
});

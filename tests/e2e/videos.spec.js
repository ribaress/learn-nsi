import { test, expect } from '@playwright/test';

test('les vidéos ne contactent YouTube qu’après le clic et la marque « vue » est conservée', async ({
  page
}) => {
  const youtube = [];
  // Aucun appel réel à YouTube pendant le test : on enregistre seulement les demandes.
  await page.route(/youtube(-nocookie)?\.com|ytimg\.com|googlevideo\.com/, (route) => {
    youtube.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'text/html', body: '<p>lecteur</p>' });
  });
  await page.goto('/#/videos?niveau=snt');
  await expect(page.getByRole('heading', { name: 'Les vidéos explicatives' })).toBeVisible();
  const card = page.locator('#video-internet .video-card').first();
  await expect(card).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(youtube).toEqual([]);

  await card.getByRole('button', { name: /Lancer la vidéo/ }).click();
  const frame = card.locator('iframe');
  await expect(frame).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
  await expect(frame).toHaveAttribute('title', /^Vidéo : /);

  await card.getByLabel('J’ai regardé cette vidéo en entier').check();
  await card
    .getByLabel('Ce que je retiens, en une ou deux phrases')
    .fill('Les paquets voyagent seuls.');
  await page.reload();
  const again = page.locator('#video-internet .video-card').first();
  await expect(again.getByLabel('J’ai regardé cette vidéo en entier')).toBeChecked();
  await expect(again.getByLabel('Ce que je retiens, en une ou deux phrases')).toHaveValue(
    'Les paquets voyagent seuls.'
  );
  await expect(page.locator('.videos-counter')).toContainText('1 /');

  await page.getByRole('button', { name: 'Terminale NSI', exact: true }).click();
  await expect(page).toHaveURL(/niveau=terminale/);
  await expect(page.locator('#video-bases')).toBeVisible();
});

test('chaque chapitre et chaque leçon proposent le thème en vidéo, replié par défaut', async ({
  page
}) => {
  await page.route(/youtube(-nocookie)?\.com|ytimg\.com/, (route) => route.abort());
  await page.goto('/#/niveau/premiere');
  const blocks = page.locator('.course-chapter details.theme-videos');
  await expect(blocks).toHaveCount(8);
  await expect(blocks.first()).not.toHaveAttribute('open', '');
  await blocks.first().locator(':scope > summary').click();
  await expect(blocks.first().locator('.video-card').first()).toBeVisible();
  await expect(blocks.first().getByText('Pendant le visionnage, cherche…')).toBeVisible();

  await page.goto('/#/niveau/terminale/chapitre/bases/lecon/terminale-modele-relationnel');
  await expect(page.locator('details.theme-videos')).toHaveCount(1);
});

test('la page des vidéos reste lisible sur un téléphone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/#/videos?niveau=premiere');
  await expect(page.locator('.video-card').first()).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

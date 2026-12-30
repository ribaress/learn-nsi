import { test, expect } from '@playwright/test';
const lesson = '/#/niveau/premiere/chapitre/construits/lecon/premiere-tuples';
test.describe('sur téléphone', () => {
  test.use({ viewport: { width: 360, height: 780 }, hasTouch: true, isMobile: true });
  test('le menu nomme toutes les rubriques et se referme', async ({ page }) => {
    await page.goto('/');
    const menu = page.getByRole('button', { name: 'Menu', exact: true });
    const nav = page.getByRole('navigation', { name: 'Navigation principale' });
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(nav).toBeHidden();
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    for (const name of [
      'Mon parcours',
      'Les programmes',
      'Vidéos',
      'Annales guidées',
      'Mes compétences',
      'Ma sauvegarde',
      'Les sources'
    ])
      await expect(nav.getByText(name, { exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(nav).toBeHidden();
    await expect(menu).toBeFocused();
    await menu.click();
    await nav.getByRole('link', { name: 'Vidéos', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Les vidéos explicatives');
    await expect(nav).toBeHidden();
  });
});
test('l’accueil propose de reprendre la dernière leçon ouverte', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Reprendre la leçon' })).toHaveCount(0);
  await page.goto(lesson);
  const title = 'Renvoyer plusieurs résultats avec un tuple';
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  await expect(page).toHaveTitle(`${title} — Atelier NSI`);
  const crumbs = page.getByRole('navigation', { name: 'Fil d’Ariane' });
  await expect(crumbs).toContainText(title);
  await crumbs.getByRole('link', { name: 'L’atelier' }).click();
  await expect(page).toHaveTitle('Mon parcours — Atelier NSI');
  const card = page.getByRole('article').filter({ hasText: 'Première NSI' });
  await expect(card).toContainText(title);
  await expect(card.getByRole('link', { name: 'Voir les 8 chapitres' })).toBeVisible();
  await card.getByRole('link', { name: 'Reprendre la leçon' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
});

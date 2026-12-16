import { test, expect } from '@playwright/test';


test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('home page has its three sections', async ({page}) => {
    await page.goto('/');
    await expect(page.getByRole('heading', {name: 'Flash sale'})).toBeVisible();
    await expect(page.getByRole('heading', {name: 'Shop by category'})).toBeVisible();
    await expect(page.getByRole('heading', {name: 'Featured products'})).toBeVisible();
});

test('home page has three level 2 headings', async ({page}) => {
    await page.goto('/');
    await expect(page.getByRole('heading', {level: 2})).toHaveCount(3);
});

test('cookie banner can be accepted', async ({page}) => {
    await page.goto('/');
    const cookieBanner = page.getByTestId('cookie-banner'); 
    await expect(cookieBanner).toBeVisible();   // proves the banner is really there
    await page.getByRole('button', {name: 'Accept all'}).click();
    await expect(cookieBanner).toBeHidden(); // proves it went away
});


import { test, expect } from '@playwright/test';

test('search shows matching products', async ({ page , request}) => {
    // 1. Ask the API how many products match. This is the expected value.
    const response = await request.get('/api/products?q=lamp');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const total: number = body.total;
    expect(total).toBeGreaterThan(0); 
    
    // 2. Do the search in the UI.
    await page.goto('/');
    const search = page.getByTestId('search-input');
    await search.fill('lamp');
    await search.press('Enter');
    // Assert the URL contains q=lamp
    await expect(page).toHaveURL(/q=lamp/);

    // 3. The page should show that many cards (at most 12, one page)
    await expect(page.getByTestId(/^product-card-\d+$/)).toHaveCount(Math.min(total, 12));

});

test('products with the same name are both found', async ({ page }) => {
    await page.goto('/');
    const search = page.getByTestId('search-input');
    await search.fill('lamp');
    await search.press('Enter');
    // from those results, assert that cards with the text "Smart Lamp" number exactly 2.
    const cards = page.getByTestId(/^product-card-\d+$/);
    const smartLamps = cards.filter({
        has: page.getByRole('heading', { name: 'Smart Lamp', exact: true }),
    });
    await expect(smartLamps).toHaveCount(2);
});


test('search suggestions appear after typing two letters', async ({ page }) => {
    await page.goto('/');
    const search = page.getByTestId('search-input');
    const options = page.getByRole('listbox').getByRole('option');

    await search.fill('la');
    await expect(options).not.toHaveCount(0);   // two letters: suggestions appear

    await search.fill('l');
    await expect(options).toHaveCount(0);       // back to one: they go away
});

test('autocomplete can be used with the keyboard', async ({ page }) => {
    // type lamp, press ArrowDown and Enter. 
    await page.goto('/');
    const search = page.getByTestId('search-input');
    const options = page.getByRole('listbox').getByRole('option');

    await search.fill('lamp');
    await expect(options).not.toHaveCount(0); // wait for suggestions to appear
    await search.press('ArrowDown');
    
    const highlighted = options.first();
    await expect(highlighted).toHaveAttribute('aria-selected', 'true');
    const text = (await highlighted.textContent())?.trim() ?? '';
    const match = text.match(/^(.+) in (.+)$/); // the text is like "Smart Lamp in Electronics"
    if (!match) {
        throw new Error(`Unexpected suggestion text: "${text}"`);
    }
    const productName = match[1];   // "Smart Lamp"

    await search.press('Enter');
    await expect(page).toHaveURL(/\/products\/\d+$/); // Assert you landed on a product page (/products/ plus a number in the URL)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(productName); // Assert page heading have the same text as the highlighted option
});   

 
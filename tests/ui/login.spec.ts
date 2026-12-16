import { test, expect } from '@playwright/test';
import { customer1, lockedCustomer } from '../../src/data/users';

test('customer can log in with valid credentials', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Email', exact: true }).fill(customer1.email); // exact : true  as names match partially
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(customer1.password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL(/\/account/);        // navigated to account page
  await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible(); // proves we are in the account page
  await expect(page.getByTestId('account-email')).toContainText(customer1.email);  // proves we are logged in to correct account
});



test('customer cannot log in with invalid credentials', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Email', exact: true }).fill(customer1.email); 
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('wrong_password');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByTestId('login-error')).toContainText('Invalid email or password.');
  await expect(page).toHaveURL(/\/login/);        // still in login page
});


test('customer cannot log in with a locked account', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Email', exact: true }).fill(lockedCustomer.email);
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(lockedCustomer.password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByTestId('login-error')).toContainText(/locked/i); // error message contain the word locked , case insensitive
  await expect(page).toHaveURL(/\/login/);        // still in login page
}); 


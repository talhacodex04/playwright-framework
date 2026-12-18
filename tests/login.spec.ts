import { test, expect } from './fixtures';
import { InventoryPage } from './pages/InventoryPage';

test('standard user can log in and sees the products page', { tag: ['@smoke', '@regression'] }, async ({ page, loginPage }) => {
  const inventoryPage = new InventoryPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(inventoryPage.title).toHaveText('Products');
});

test('wrong password shows an error message', { tag: '@regression' }, async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong');
  await expect(loginPage.errorMessage).toHaveText(/do not match/);
});

test('locked out user cannot log in', { tag: '@regression' }, async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(loginPage.errorMessage).toHaveText(/locked out/);
  await expect(page).not.toHaveURL(/inventory\.html/);
});

test('user can log out and returns to the login page', { tag: '@regression' }, async ({ inventoryPage, loginPage }) => {
  await inventoryPage.logout();
  await expect(loginPage.loginButton).toBeVisible();
});
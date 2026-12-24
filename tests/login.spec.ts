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

const invalidLogins: { name: string; username: string; password: string; message: string }[] = [
  { name: 'empty username', username: '', password: 'secret_sauce', message: 'Epic sadface: Username is required' },
  { name: 'empty password', username: 'standard_user', password: '', message: 'Epic sadface: Password is required' },
  { name: 'unknown user', username: 'standard_user_1', password: 'secret_sauce_1', message: 'Epic sadface: Username and password do not match any user in this service' },
];

for (const row of invalidLogins) {
  test(`login with ${row.name} shows an error`, { tag: '@regression' }, async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(row.username, row.password);
    await expect(loginPage.errorMessage).toHaveText(row.message);
    await expect(loginPage.loginButton).toBeVisible();
  });
}

test('products page cannot be opened without logging in', { tag: '@regression' }, async ({ page, loginPage }) => {
  await page.goto('/inventory.html');
  await expect(loginPage.errorMessage).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
  await expect(loginPage.loginButton).toBeVisible();
});

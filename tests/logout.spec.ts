import { test, expect } from './fixtures';

test('user can log out and returns to the login page', { tag: '@regression' }, async ({ inventoryPage, loginPage }) => {
    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
});
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { users } from './users';

for (const user of Object.values(users)) {
    setup(`log in as ${user.username}`, async ({ page }) => {
        expect(user.password, `password for ${user.username} is missing`).not.toBe('');

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(user.username, user.password);
        await expect(page).toHaveURL(/inventory\.html/);
        await page.context().storageState({ path: user.stateFile });
    });
}
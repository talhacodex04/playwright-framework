import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test.describe('cart', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/inventory\.html/);
    });
    
    test('adding a product shows it in the cart', async ({ page }) => {
        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
        await page.getByTestId('shopping-cart-link').click();
        await expect(page).toHaveURL(/cart\.html/);
        await expect(page.getByTestId('title')).toHaveText('Your Cart');
        await expect(page.getByTestId('inventory-item-name')).toContainText('Sauce Labs Backpack');
    });

    test('removing a product empties the cart', async ({ page }) => {
        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
        await page.getByTestId('shopping-cart-link').click();
        await expect(page).toHaveURL(/cart\.html/);
        await expect(page.getByTestId('title')).toHaveText('Your Cart');
        await page.getByTestId('remove-sauce-labs-backpack').click();
        await expect(page.getByTestId('inventory-item-name')).toHaveCount(0);
        await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
    });
});
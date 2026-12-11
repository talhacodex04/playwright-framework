import { test, expect } from './fixtures';

test.describe('cart', () => {
    test('adding a product shows it in the cart', async ({ loggedInPage: page }) => {
        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
        await page.getByTestId('shopping-cart-link').click();
        await expect(page).toHaveURL(/cart\.html/);
        await expect(page.getByTestId('title')).toHaveText('Your Cart');
        await expect(page.getByTestId('inventory-item-name')).toContainText('Sauce Labs Backpack');
    });

    test('removing a product empties the cart', async ({ loggedInPage: page }) => {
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
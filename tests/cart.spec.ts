import { test, expect } from './fixtures';

test.describe('cart', () => {
    test('adding a product shows it in the cart', async ({ loggedInPage: page, inventoryPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCart();
        await expect(page).toHaveURL(/cart\.html/);
        await expect(page.getByTestId('title')).toHaveText('Your Cart');
        await expect(page.getByTestId('inventory-item-name')).toContainText('Sauce Labs Backpack');
    });

    test('removing a product empties the cart', async ({ loggedInPage: page, inventoryPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCart();
        await expect(page).toHaveURL(/cart\.html/);
        await expect(page.getByTestId('title')).toHaveText('Your Cart');
        await page.getByTestId('remove-sauce-labs-backpack').click();
        await expect(page.getByTestId('inventory-item-name')).toHaveCount(0);
        await expect(inventoryPage.cartBadge).toHaveCount(0);    
    });
});
import { test, expect } from './fixtures';

test.describe('cart', () => {
    test('adding a product shows it in the cart', async ({ loggedInPage: page, inventoryPage, cartPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCart();
        await expect(cartPage.title).toHaveText('Your Cart');
        await expect(cartPage.itemNames).toContainText('Sauce Labs Backpack');
    });

    test('removing a product empties the cart', async ({ loggedInPage: page, inventoryPage, cartPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCart();
        await expect(cartPage.title).toHaveText('Your Cart');
        await cartPage.removeProduct('sauce-labs-backpack');
        await expect(cartPage.itemNames).toHaveCount(0);
        await expect(inventoryPage.cartBadge).toHaveCount(0);    
    });
});
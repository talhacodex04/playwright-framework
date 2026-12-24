import { test, expect } from './fixtures';

test.describe('cart', { tag: '@regression' }, () => {
    test('adding a product shows it in the cart', { tag: '@smoke' }, async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCart();
        await expect(cartPage.title).toHaveText('Your Cart');
        await expect(cartPage.itemNames).toContainText('Sauce Labs Backpack');
    });

    test('removing a product empties the cart', async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCart();
        await expect(cartPage.title).toHaveText('Your Cart');
        await cartPage.removeProduct('sauce-labs-backpack');
        await expect(cartPage.itemNames).toHaveCount(0);
        await expect(inventoryPage.cartBadge).toHaveCount(0);    
    });

    test('cart badge shows the number of added products', async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await inventoryPage.addProduct('sauce-labs-bike-light');
        await inventoryPage.addProduct('sauce-labs-onesie');
        await expect(inventoryPage.cartBadge).toHaveText('3');
        await inventoryPage.openCart();
        await expect(cartPage.title).toHaveText('Your Cart');
        await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Onesie']);
    });

    test('product can be removed from the inventory page', async ({ inventoryPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await inventoryPage.addProduct('sauce-labs-bike-light');
        await expect(inventoryPage.cartBadge).toHaveText('2');
        await inventoryPage.removeProduct('sauce-labs-backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('cart keeps its products after continuing shopping', async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addProduct('sauce-labs-backpack');
        await inventoryPage.openCart();
        await cartPage.continueShopping();
        await expect(inventoryPage.title).toHaveText('Products');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCart();
        await expect(cartPage.title).toHaveText('Your Cart');
        await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
    });
});

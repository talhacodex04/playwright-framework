import { test, expect } from './fixtures';

test.describe('product details', { tag: '@regression' }, () => {
    test('product details page shows the name and price', async ({ inventoryPage, productPage }) => {
        await inventoryPage.openProduct('Sauce Labs Backpack');
        await expect(productPage.backButton).toBeVisible();
        await expect(productPage.itemName).toHaveText('Sauce Labs Backpack');
        await expect(productPage.itemPrice).toHaveText('$29.99');
    });

    test('back to products returns to the inventory page', async ({ inventoryPage, productPage }) => {
        await inventoryPage.openProduct('Sauce Labs Backpack');
        await productPage.backToProducts();
        await expect(inventoryPage.title).toHaveText('Products');
    });

    test('product can be added to the cart from its details page', async ({ inventoryPage, productPage }) => {
        await inventoryPage.openProduct('Sauce Labs Backpack');
        await productPage.addToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await expect(productPage.removeButton).toBeVisible();
    });

    test('product can be removed from the cart from its details page', async ({ inventoryPage, productPage }) => {
        await inventoryPage.openProduct('Sauce Labs Backpack');
        await productPage.addToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await productPage.removeFromCart();
        await expect(inventoryPage.cartBadge).toHaveCount(0);
        await expect(productPage.addToCartButton).toBeVisible();
    });
});

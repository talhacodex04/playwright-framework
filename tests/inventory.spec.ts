import { test, expect } from './fixtures';

test('products can be sorted by price from low to high', { tag: '@regression' }, async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.itemPrices.first()).toHaveText('$7.99');
    await expect(inventoryPage.itemPrices.last()).toHaveText('$49.99');
});

test('products page lists six products', { tag: '@regression' }, async ({ inventoryPage }) => {
    await expect(inventoryPage.itemNames).toHaveCount(6);
});

const sortCases: { name: string; option: string; firstProduct: string; lastProduct: string }[] = [
    { name: 'name A to Z', option: 'az', firstProduct: 'Sauce Labs Backpack', lastProduct: 'Test.allTheThings() T-Shirt (Red)' },
    { name: 'name Z to A', option: 'za', firstProduct: 'Test.allTheThings() T-Shirt (Red)', lastProduct: 'Sauce Labs Backpack' },
    { name: 'price high to low', option: 'hilo', firstProduct: 'Sauce Labs Fleece Jacket', lastProduct: 'Sauce Labs Onesie' },
];

for (const row of sortCases) {
    test(`products can be sorted by ${row.name}`, { tag: '@regression' }, async ({ inventoryPage }) => {
        await inventoryPage.sortBy(row.option);
        await expect(inventoryPage.itemNames.first()).toHaveText(row.firstProduct);
        await expect(inventoryPage.itemNames.last()).toHaveText(row.lastProduct);
    });
}
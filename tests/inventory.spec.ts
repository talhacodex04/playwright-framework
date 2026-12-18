import { test, expect } from './fixtures';

test('products can be sorted by price from low to high', { tag: '@regression' }, async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.itemPrices.first()).toHaveText('$7.99');
    await expect(inventoryPage.itemPrices.last()).toHaveText('$49.99');
});
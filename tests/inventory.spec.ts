import { test, expect } from './fixtures';

test('products can be sorted by price from low to high', async ({ loggedInPage: page }) => {
    await page.getByTestId('product-sort-container').selectOption('lohi');
    await expect(page.getByTestId('inventory-item-price').first()).toHaveText('$7.99');
    await expect(page.getByTestId('inventory-item-price').last()).toHaveText('$49.99');
});
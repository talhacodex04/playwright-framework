import { test, expect } from './fixtures';
import { InventoryPage } from './pages/InventoryPage';
import { users } from './users';

test('two users have separate carts', { tag: '@regression' }, async ({ browser }) => {
    const firstContext = await browser.newContext({ storageState: users.standard.stateFile });
    const secondContext = await browser.newContext({ storageState: users.visual.stateFile });
    const firstUser = new InventoryPage(await firstContext.newPage());
    const secondUser = new InventoryPage(await secondContext.newPage());

    await firstUser.page.goto('/inventory.html');
    await secondUser.page.goto('/inventory.html');

    await firstUser.addProduct('sauce-labs-backpack');
    await expect(firstUser.cartBadge).toHaveText('1');

    await secondUser.page.reload();
    await expect(secondUser.title).toHaveText('Products');
    await expect(secondUser.cartBadge).toHaveCount(0);

    await firstContext.close();
    await secondContext.close();
});
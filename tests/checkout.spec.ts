import { test, expect } from './fixtures';

test('user can complete a purchase', async ({ loggedInPage: page, inventoryPage }) => {

  await test.step('add a product', async () => {
    await inventoryPage.addProduct('sauce-labs-backpack');
  });

  await test.step('open the cart and start checkout', async () => {
    await inventoryPage.openCart();
    await expect(page.getByTestId('title')).toHaveText('Your Cart');
    await page.getByTestId('checkout').click();
  });

  await test.step('fill in the customer details', async () => {
    await expect(page.getByTestId('title')).toHaveText('Checkout: Your Information');
    await page.getByTestId('firstName').fill('Test');
    await page.getByTestId('lastName').fill('User');
    await page.getByTestId('postalCode').fill('12345');
    await page.getByTestId('continue').click();
  });

  await test.step('finish the order', async () => {
    await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    await page.getByTestId('finish').click();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  });
});
import { test, expect } from './fixtures';

test('user can complete a purchase', { tag: ['@smoke', '@regression'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {

  await test.step('add a product', async () => {
    await inventoryPage.addProduct('sauce-labs-backpack');
  });

  await test.step('open the cart and start checkout', async () => {
    await inventoryPage.openCart();
    await expect(cartPage.title).toHaveText('Your Cart');
    await cartPage.startCheckout();
  });

  await test.step('fill in the customer details', async () => {
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
    await checkoutPage.fillCustomerDetails('Test', 'User', '12345');
  });

  await test.step('finish the order', async () => {
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});
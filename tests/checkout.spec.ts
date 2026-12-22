import { test, expect } from './fixtures';
import { createCustomer, type Customer } from './factories/customer';

test('user can complete a purchase', { tag: ['@smoke', '@regression'] }, async ({ inventoryPage, cartPage, checkoutPage }) => {

  const customer = createCustomer();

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
    await checkoutPage.fillCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);
  });

  await test.step('finish the order', async () => {
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});

const invalidCases: { name: string; overrides: Partial<Customer>; message: string }[] = [
  { name: 'first name', overrides: { firstName: '' }, message: 'Error: First Name is required' },
  { name: 'last name', overrides: { lastName: '' }, message: 'Error: Last Name is required' },
  { name: 'postal code', overrides: { postalCode: '' }, message: 'Error: Postal Code is required' },
];

for (const row of invalidCases) {
  test(`checkout without ${row.name} shows an error`, { tag: '@regression' }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const customer = createCustomer(row.overrides);

    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.startCheckout();
    await checkoutPage.fillCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);

    await expect(checkoutPage.errorMessage).toHaveText(row.message);
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
  });

}
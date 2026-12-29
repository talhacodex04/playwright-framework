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
    await expect(cartPage.title).toHaveText('Your Cart');
    await cartPage.startCheckout();
    await checkoutPage.fillCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);

    await expect(checkoutPage.errorMessage).toHaveText(row.message);
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
  });

}

test('checkout overview shows the item total, tax and total', { tag: '@regression' }, async ({ inventoryPage, cartPage, checkoutPage }) => {
  const customer = createCustomer();

  await inventoryPage.addProduct('sauce-labs-backpack');
  await inventoryPage.addProduct('sauce-labs-bike-light');
  await inventoryPage.openCart();
  await cartPage.startCheckout();
  await checkoutPage.fillCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);

  await expect(checkoutPage.itemTotal).toHaveText('Item total: $39.98');
  await expect(checkoutPage.tax).toHaveText('Tax: $3.20');
  await expect(checkoutPage.total).toHaveText('Total: $43.18');
});

test('cancelling on the information step returns to the cart', { tag: '@regression' }, async ({ inventoryPage, cartPage, checkoutPage }) => {
  await inventoryPage.addProduct('sauce-labs-backpack');
  await inventoryPage.openCart();
  await cartPage.startCheckout();
  await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
  await checkoutPage.cancel();

  await expect(cartPage.title).toHaveText('Your Cart');
  await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
});

test('cancelling on the overview step returns to the products and keeps the cart', { tag: '@regression' }, async ({ inventoryPage, cartPage, checkoutPage }) => {
  const customer = createCustomer();

  await inventoryPage.addProduct('sauce-labs-backpack');
  await inventoryPage.openCart();
  await cartPage.startCheckout();
  await checkoutPage.fillCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);
  await expect(checkoutPage.title).toHaveText('Checkout: Overview');
  await checkoutPage.cancel();

  await expect(inventoryPage.title).toHaveText('Products');
  await expect(inventoryPage.cartBadge).toHaveText('1');
});

test('completing an order empties the cart', { tag: '@regression' }, async ({ inventoryPage, cartPage, checkoutPage }) => {
  const customer = createCustomer();

  await inventoryPage.addProduct('sauce-labs-backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');
  await inventoryPage.openCart();
  await cartPage.startCheckout();
  await checkoutPage.fillCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);
  await checkoutPage.finishOrder();

  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  await expect(inventoryPage.cartBadge).toHaveCount(0);
  await inventoryPage.openCart();
  await expect(cartPage.title).toHaveText('Your Cart');
  await expect(cartPage.itemNames).toHaveCount(0);
});

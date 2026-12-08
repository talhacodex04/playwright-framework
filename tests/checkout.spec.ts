import { test, expect } from '@playwright/test';

test('user can complete a purchase', async ({ page }) => {
  await test.step('log in and add a product', async () => {
    await page.goto('/');
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL(/inventory\.html/);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  });

  await test.step('open the cart and start checkout', async () => {
    await page.getByTestId('shopping-cart-link').click();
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
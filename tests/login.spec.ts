import { test, expect } from './fixtures';

test('standard user can log in and sees the products page', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

test('wrong password shows an error message', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong');
  await expect(page.getByTestId('error')).toHaveText(/do not match/);
});

test('locked out user cannot log in', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(page.getByTestId('error')).toHaveText(/locked out/);
  await expect(page).not.toHaveURL(/inventory\.html/);
});

test('user can log out and returns to the login page', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByTestId('logout-sidebar-link').click();
  await expect(page.getByTestId('login-button')).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);
});
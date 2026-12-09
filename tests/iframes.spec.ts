import { test, expect } from '@playwright/test';

test.describe('iframes', { tag: '@external' }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testpages.eviltester.com/pages/embedded-pages/iframes/');
  });

  test('first iframe shows its heading and list', async ({ page }) => {
    const listFrame = page.frameLocator('#iframe-container1 iframe');
    await expect(listFrame.getByRole('heading', { name: 'iFrame'})).toBeVisible();
    await expect(listFrame.getByText('iFrame List Item 0', {exact: true})).toBeVisible();
    await expect(listFrame.locator('#iframe1')).toHaveText('iFrame List Item 1');
  });

  test('increment iframe adds the amount to the total', async ({ page }) => {
    const incrementFrame = page.frameLocator('#iframe-container2 iframe');
    await expect(incrementFrame.locator('#numField')).toHaveValue('0');
    await incrementFrame.getByRole('button', {name: 'Add Amount'}).click();
    await expect(incrementFrame.locator('#numField')).toHaveValue('5');
  });
});
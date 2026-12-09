import { test, expect } from '@playwright/test';

test('uploading a general file shows the results page', { tag: '@external' }, async ({ page }) => {
  await page.goto('https://testpages.eviltester.com/pages/files/file-upload/');

  await page.locator('#fileinput').setInputFiles('tests/data/sample.txt');
  await page.getByRole('radio', { name: 'A General File' }).check();
  await page.getByRole('button', { name: 'Upload' }).click();
  await expect(page.getByRole('heading', {name: 'You uploaded this file:'})).toBeVisible();
});
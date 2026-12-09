import { test, expect } from '@playwright/test';

test.describe('confirm dialog', { tag: '@external' }, () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://testpages.eviltester.com/pages/basics/alerts-javascript/');
    });

    test('accepting a confirm dialog returns true', async ({ page }) => {
        page.once('dialog', async (dialog) => {
            expect(dialog.message()).toBe('I am a confirm alert');
            await dialog.accept();
        });

        await page.getByRole('button', { name: 'Show confirm box' }).click();
        await expect(page.locator('#confirmreturn')).toHaveText('true');
    });

    test('dismissing a confirm dialog returns false', async ({ page }) => {
        page.once('dialog', async (dialog) => {
            expect(dialog.message()).toBe('I am a confirm alert');
            await dialog.dismiss();
        });

        await page.getByRole('button', { name: 'Show confirm box' }).click();
        await expect(page.locator('#confirmreturn')).toHaveText('false');
    });
});

import { test, expect } from '@playwright/test';

const pageUrl = 'https://demo.playwright.dev/api-mocking/';
const fruitsApi = '**/api/v1/fruits';

test.describe('network mocking', { tag: '@external' }, () => {
    test('page shows only the mocked fruits', async ({ page }) => {
        await page.route(fruitsApi, async (route) => {
            await route.fulfill({ json: [{ name: 'Mango', id: 1 }, { name: 'Cherry', id: 2 }] });
        });
        await page.goto(pageUrl);
        await expect(page.getByRole('listitem')).toHaveText(['Mango', 'Cherry']);
    });

    test('empty response shows an empty list', async ({ page }) => {
        await page.route(fruitsApi, async (route) => {
            await route.fulfill({ json: [] });
        });
        await page.goto(pageUrl);
        await expect(page.getByRole('list')).toBeAttached();
        await expect(page.getByRole('listitem')).toHaveCount(0);
    });

    test('extra fruit is added to the real response', async ({ page }) => {
        await page.route(fruitsApi, async (route) => {
            const response = await route.fetch();
            const fruits = (await response.json()) as { name: string; id: number }[];
            fruits.push({ name: 'Loquat', id: 1000 });
            await route.fulfill({ response, json: fruits });
        });
        await page.goto(pageUrl);
        await expect(page.getByRole('listitem').first()).toHaveText('Strawberry');
        await expect(page.getByRole('listitem').last()).toHaveText('Loquat');
    });

    test('slow response shows the loading text first', async ({ page }) => {
        await page.route(fruitsApi, async (route) => {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            await route.fulfill({ json: [{ name: 'Mango', id: 1 }] });
        });
        await page.goto(pageUrl);
        await expect(page.getByText('Loading...')).toBeVisible();
        await expect(page.getByRole('listitem')).toHaveText(['Mango']);
        await expect(page.getByText('Loading...')).toBeHidden();
    });

    test('server error shows no fruits', async ({ page }) => {
        await page.route(fruitsApi, async (route) => {
            await route.fulfill({ status: 500, body: 'Server error' });
        });
        const responsePromise = page.waitForResponse(fruitsApi);
        await page.goto(pageUrl);
        const response = await responsePromise;
        expect(response.status()).toBe(500);
        await expect(page.getByText('Loading...')).toBeVisible();
        await expect(page.getByRole('listitem')).toHaveCount(0);
    });
});
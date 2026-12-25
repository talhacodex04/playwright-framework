import { test, expect } from '@playwright/test';

test.describe('booking api', { tag: '@external' }, () => {
    test('health check responds', async ({ request }) => {
        const response = await request.get('/ping');
        expect(response.status()).toBe(201);
    });

    test('booking list returns booking ids', async ({ request }) => {
        const response = await request.get('/booking');
        expect(response.status()).toBe(200);
        const bookings = (await response.json()) as { bookingid: number }[];
        expect(bookings.length).toBeGreaterThan(0);
    });
});
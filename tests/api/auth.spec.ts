import { test, expect } from './fixtures';

test.describe('auth api', { tag: '@external' }, () => {
    test('valid credentials return a token', async ({ request }) => {
        const response = await request.post('/auth', { data: { username: 'admin', password: 'password123' } });
        expect(response.status()).toBe(200);
        const body = (await response.json()) as { token: string };
        expect(body.token).toBeTruthy();
    });

    const invalidLogins = [
        { name: 'wrong password', data: { username: 'admin', password: 'wrong' } },
        { name: 'unknown user', data: { username: 'nobody', password: 'password123' } },
    ];

    for (const row of invalidLogins) {
        test(`${row.name} does not return a token`, async ({ request }) => {
            const response = await request.post('/auth', { data: row.data });
            expect(await response.json()).toEqual({ reason: 'Bad credentials' });
        });
    }
});
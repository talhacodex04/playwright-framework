import { test as base, expect } from '@playwright/test';
import { createBooking, type Booking } from '../factories/booking';

export type SavedBooking = { bookingid: number; booking: Booking };

type ApiFixtures = {
    token: string;
    savedBooking: SavedBooking;
};

export const test = base.extend<ApiFixtures>({
    token: async ({ request }, use) => {
        const response = await request.post('/auth', { data: { username: 'admin', password: 'password123' } });
        const { token } = (await response.json()) as { token: string };
        await use(token);
    },

    savedBooking: async ({ request, token }, use) => {
        const response = await request.post('/booking', { data: createBooking() });
        expect(response.status()).toBe(200);
        const saved = (await response.json()) as SavedBooking;
        await use(saved);
        await request.delete(`/booking/${saved.bookingid}`, { headers: { Cookie: `token=${token}` } });
    },
});

export { expect };
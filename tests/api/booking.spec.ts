import { test, expect } from '@playwright/test';
import { createBooking, type Booking } from '../factories/booking';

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

    test('created booking is saved', async ({ request }) => {
        const booking = createBooking();

        const createResponse = await request.post('/booking', { data: booking });
        expect(createResponse.status()).toBe(200);
        const created = (await createResponse.json()) as { bookingid: number; booking: Booking };
        expect(created.booking).toEqual(booking);

        const getResponse = await request.get(`/booking/${created.bookingid}`);
        expect(getResponse.status()).toBe(200);
        expect(await getResponse.json()).toEqual(booking);
    });
});
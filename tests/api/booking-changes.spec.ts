import { test, expect } from './fixtures';
import { createBooking } from '../factories/booking';

test.describe('booking changes api', { tag: '@external' }, () => {
    test('booking can be found by name', async ({ request, savedBooking }) => {
        const { firstname, lastname } = savedBooking.booking;
        const response = await request.get('/booking', { params: { firstname, lastname } });
        expect(response.status()).toBe(200);
        expect(await response.json()).toContainEqual({ bookingid: savedBooking.bookingid });
    });

    test('PUT replaces the whole booking', async ({ request, token, savedBooking }) => {
        const newBooking = createBooking({ depositpaid: false, additionalneeds: 'Dinner' });
        const url = `/booking/${savedBooking.bookingid}`;

        const response = await request.put(url, { data: newBooking, headers: { Cookie: `token=${token}` } });
        expect(response.status()).toBe(200);

        const getResponse = await request.get(url);
        expect(await getResponse.json()).toEqual(newBooking);
    });

    test('PATCH changes only the sent fields', async ({ request, token, savedBooking }) => {
        const url = `/booking/${savedBooking.bookingid}`;

        const response = await request.patch(url, { data: { totalprice: 999 }, headers: { Cookie: `token=${token}` } });
        expect(response.status()).toBe(200);

        const getResponse = await request.get(url);
        expect(await getResponse.json()).toEqual({ ...savedBooking.booking, totalprice: 999 });
    });

    test('deleted booking cannot be found', async ({ request, token, savedBooking }) => {
        const url = `/booking/${savedBooking.bookingid}`;

        const response = await request.delete(url, { headers: { Cookie: `token=${token}` } });
        expect(response.status()).toBe(201);

        const getResponse = await request.get(url);
        expect(getResponse.status()).toBe(404);
    });
});

test.describe('booking errors api', { tag: '@external' }, () => {
    test('unknown booking returns 404', async ({ request }) => {
        const response = await request.get('/booking/999999999');
        expect(response.status()).toBe(404);
    });

    test('creating a booking with missing fields returns 500', async ({ request }) => {
        const response = await request.post('/booking', { data: { lastname: 'Khan' } });
        expect(response.status()).toBe(500);
    });

    test('updating a booking with missing fields returns 400', async ({ request, token, savedBooking }) => {
        const response = await request.put(`/booking/${savedBooking.bookingid}`, {
            data: { lastname: 'Khan' },
            headers: { Cookie: `token=${token}` },
        });
        expect(response.status()).toBe(400);
    });

    for (const method of ['PUT', 'PATCH', 'DELETE']) {
        test(`${method} without a token returns 403`, async ({ request, savedBooking }) => {
            const url = `/booking/${savedBooking.bookingid}`;

            const response = await request.fetch(url, { method, data: createBooking() });
            expect(response.status()).toBe(403);

            const getResponse = await request.get(url);
            expect(await getResponse.json()).toEqual(savedBooking.booking);
        });
    }
});
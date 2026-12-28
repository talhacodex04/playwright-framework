import { faker } from '@faker-js/faker';

export type Booking = {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: { checkin: string; checkout: string };
    additionalneeds: string;
};

export function createBooking(overrides: Partial<Booking> = {}): Booking {
    return {
        firstname: faker.person.firstName(),
        lastname: faker.person.lastName(),
        totalprice: faker.number.int({ min: 50, max: 500 }),
        depositpaid: true,
        bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
        additionalneeds: 'Breakfast',
        ...overrides,
    };
}
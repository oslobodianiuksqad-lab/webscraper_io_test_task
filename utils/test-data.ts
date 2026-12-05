import { faker } from '@faker-js/faker';

export function generateBillingData() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    country: 'Ukraine',                    
    city: faker.location.city(),
    address1: faker.location.streetAddress(),
    zip: faker.location.zipCode(),
    phone: faker.string.numeric(10),
  };
}

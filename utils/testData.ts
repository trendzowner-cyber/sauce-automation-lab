/**
 * Shared test data. Kept out of the specs so data changes happen in one place.
 */
export const CHECKOUT_CUSTOMER = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  postalCode: '1000',
} as const;

export const SORT_OPTIONS = ['Name (A to Z)', 'Name (Z to A)', 'Price (low to high)', 'Price (high to low)'] as const;

/** Every product on the SauceDemo inventory page — used for parameterized tests. */
export const ALL_PRODUCTS = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
] as const;

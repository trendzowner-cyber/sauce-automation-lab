import { test, expect } from '../../fixtures/base';

function isSortedAscending(values: number[]): boolean {
  return values.every((v, i) => i === 0 || v >= values[i - 1]);
}

function isSortedDescending(values: number[]): boolean {
  return values.every((v, i) => i === 0 || v <= values[i - 1]);
}

test.describe('Product sorting', () => {
  test('sort by price low-to-high @regression', async ({ app }) => {
    await app.inventoryPage.sortBy('Price (low to high)');
    const prices = await app.inventoryPage.visiblePrices();
    expect(isSortedAscending(prices)).toBe(true);
  });

  test('sort by price high-to-low @regression', async ({ app }) => {
    await app.inventoryPage.sortBy('Price (high to low)');
    const prices = await app.inventoryPage.visiblePrices();
    expect(isSortedDescending(prices)).toBe(true);
  });

  test('sort by name A-Z @regression', async ({ app }) => {
    await app.inventoryPage.sortBy('Name (A to Z)');
    const names = await app.inventoryPage.visibleProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  test('sort by name Z-A @regression', async ({ app }) => {
    await app.inventoryPage.sortBy('Name (Z to A)');
    const names = await app.inventoryPage.visibleProductNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  });
});

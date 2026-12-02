import { test } from '../../fixtures/base';
import { ALL_PRODUCTS } from '../../utils/testData';

test.describe('Shopping cart', () => {
  test('adding a product increments the cart badge @smoke', async ({ app }) => {
    await app.inventoryPage.addProductToCart('Sauce Labs Backpack');
    await app.inventoryPage.expectCartCount(1);
  });

  test('every product on the page can be added to the cart @regression', async ({ app }) => {
    for (const product of ALL_PRODUCTS) {
      await app.inventoryPage.addProductToCart(product);
    }
    await app.inventoryPage.expectCartCount(ALL_PRODUCTS.length);
  });

  test('cart page shows the added product @smoke', async ({ app }) => {
    await app.inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await app.cartPage.goto();
    await app.cartPage.expectItemCount(1);
    await app.cartPage.expectItemInCart('Sauce Labs Bike Light');
  });

  test('removing an item empties the cart @regression', async ({ app }) => {
    await app.inventoryPage.addProductToCart('Sauce Labs Bolt T-Shirt');
    await app.cartPage.goto();
    await app.cartPage.removeItem('Sauce Labs Bolt T-Shirt');
    await app.cartPage.expectItemCount(0);
  });
});

import { test, expect } from '../../fixtures/base';
import { CHECKOUT_CUSTOMER } from '../../utils/testData';

test.describe('Checkout flow', () => {
  test('happy path: complete a full purchase @smoke', async ({ app, page }) => {
    await app.inventoryPage.addProductToCart('Sauce Labs Backpack');
    await app.cartPage.goto();
    await app.cartPage.goToCheckout();

    await app.checkoutPage.fillInformation(
      CHECKOUT_CUSTOMER.firstName,
      CHECKOUT_CUSTOMER.lastName,
      CHECKOUT_CUSTOMER.postalCode,
    );

    // Overview step: totals are computed before finishing
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator('.summary_total_label')).toContainText('$');

    await app.checkoutPage.finishButton.click();
    await app.checkoutPage.expectOrderCompleted();
  });

  test.each([['firstName'], ['lastName'], ['postalCode']] as const)(
    'missing %s blocks checkout with a validation error @regression',
    async (field, { app }) => {
      await app.inventoryPage.addProductToCart('Sauce Labs Onesie');
      await app.cartPage.goto();
      await app.cartPage.goToCheckout();

      const customer = { ...CHECKOUT_CUSTOMER, [field]: '' };
      await app.checkoutPage.firstNameInput.fill(customer.firstName);
      await app.checkoutPage.lastNameInput.fill(customer.lastName);
      await app.checkoutPage.postalCodeInput.fill(customer.postalCode);
      await app.checkoutPage.continueButton.click();

      await app.checkoutPage.expectFormError(
        field === 'postalCode' ? 'Postal Code is required' : `${field} is required`,
      );
    },
  );
});

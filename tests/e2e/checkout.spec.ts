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

  // One test per required field — generates three independently reported cases.
  // Expected messages match the application's actual validation copy.
  const FIELD_ERRORS = {
    firstName: 'First Name is required',
    lastName: 'Last Name is required',
    postalCode: 'Postal Code is required',
  } as const;

  for (const field of Object.keys(FIELD_ERRORS) as Array<keyof typeof FIELD_ERRORS>) {
    test(`missing ${field} blocks checkout with a validation error @regression`, async ({ app }) => {
      await app.inventoryPage.addProductToCart('Sauce Labs Onesie');
      await app.cartPage.goto();
      await app.cartPage.goToCheckout();

      const customer = { ...CHECKOUT_CUSTOMER, [field]: '' };
      await app.checkoutPage.firstNameInput.fill(customer.firstName);
      await app.checkoutPage.lastNameInput.fill(customer.lastName);
      await app.checkoutPage.postalCodeInput.fill(customer.postalCode);
      await app.checkoutPage.continueButton.click();

      await app.checkoutPage.expectFormError(FIELD_ERRORS[field]);
    });
  }
});

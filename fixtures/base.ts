import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ENV } from '../utils/env';

/**
 * Custom test fixtures.
 *
 * Tests import `test`/`expect` from THIS file, not from @playwright/test,
 * so every test gets typed, ready-to-use page objects and API contexts.
 */

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

type Fixtures = Pages & {
  /** Page authenticated as standard_user — skips the login UI for focused tests. */
  app: Pages;
  /** Pre-configured API client pointing at the API base URL. */
  api: APIRequestContext;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  /**
   * The `app` fixture performs login through the UI once per test,
   * then hands over already-authenticated page objects.
   */
  app: async ({ page, loginPage, inventoryPage, cartPage, checkoutPage }, use) => {
    await loginPage.goto();
    await loginPage.login(ENV.VALID_USER, ENV.VALID_PASSWORD);
    await inventoryPage.expectLoaded();
    await use({ loginPage, inventoryPage, cartPage, checkoutPage });
  },

  api: async ({ playwright }, use) => {
    const requestContext = await playwright.request.newContext({
      baseURL: ENV.API_BASE_URL,
      extraHTTPHeaders: { Accept: 'application/json' },
    });
    await use(requestContext);
    await requestContext.dispose();
  },
});

export { expect };

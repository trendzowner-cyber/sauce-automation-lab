import { test, expect } from '../../fixtures/base';
import { ENV } from '../../utils/env';

test.describe('Login', () => {
  test('valid user lands on the inventory page @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(ENV.VALID_USER, ENV.VALID_PASSWORD);
    await inventoryPage.expectLoaded();
  });

  test('locked-out user sees an error @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(ENV.LOCKED_USER, ENV.VALID_PASSWORD);
    await loginPage.expectError('Sorry, this user has been locked out');
  });

  test('wrong password shows an error @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(ENV.VALID_USER, 'wrong_password');
    await loginPage.expectError('Username and password do not match');
  });

  test('empty credentials show an error @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.loginButton.click();
    await loginPage.expectError('Username is required');
  });

  test('logout returns to the login page @regression', async ({ app, page }) => {
    await app.inventoryPage.logout();
    await expect(page).toHaveURL('/');
    await expect(app.loginPage.loginButton).toBeVisible();
  });
});

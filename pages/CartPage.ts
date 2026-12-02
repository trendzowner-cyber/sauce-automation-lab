import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object for the SauceDemo cart page.
 */
export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  async expectItemCount(count: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(count);
  }

  async expectItemInCart(productName: string): Promise<void> {
    await expect(
      this.cartItems.filter({ hasText: productName })
    ).toHaveCount(1);
  }

  async removeItem(productName: string): Promise<void> {
    await this.cartItems
      .filter({ hasText: productName })
      .getByRole('button', { name: /remove/i })
      .click();
  }

  async goToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}

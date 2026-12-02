import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object for the SauceDemo inventory (product listing) page.
 */
export class InventoryPage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  /** The "Add to cart" button for a specific product card. */
  addToCartButton(productName: string): Locator {
    return this.page
      .locator('.inventory_item', { hasText: productName })
      .getByRole('button', { name: /add to cart/i });
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.addToCartButton(productName).click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.productCards.first()).toBeVisible();
  }

  async expectCartCount(count: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  /** Return the visible prices in display order, as numbers. */
  async visiblePrices(): Promise<number[]> {
    const texts = await this.page.locator('.inventory_item_price').allTextContents();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }

  /** Return the visible product names in display order. */
  async visibleProductNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption({ label: option });
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

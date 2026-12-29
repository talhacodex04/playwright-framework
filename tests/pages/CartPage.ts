import { expect, Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly title: Locator;
  readonly itemNames: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  async removeProduct(productId: string) {
    await this.page.getByTestId(`remove-${productId}`).click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async startCheckout() {
    await expect(async () => {
        if (await this.checkoutButton.isVisible()) {
            await this.checkoutButton.click({ timeout: 1000 });
        }
        await expect(this.title).toHaveText('Checkout: Your Information', { timeout: 2000 });
    }).toPass({ timeout: 20000 });
}
}
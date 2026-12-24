import { Page, Locator } from '@playwright/test';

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
    await this.checkoutButton.click();
  }
}
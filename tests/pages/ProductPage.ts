import { Page, Locator } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly itemName: Locator;
    readonly itemPrice: Locator;
    readonly addToCartButton: Locator;
    readonly removeButton: Locator;
    readonly backButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.itemName = page.getByTestId('inventory-item-name');
        this.itemPrice = page.getByTestId('inventory-item-price');
        this.addToCartButton = page.getByTestId('add-to-cart');
        this.removeButton = page.getByTestId('remove');
        this.backButton = page.getByTestId('back-to-products');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async removeFromCart() {
        await this.removeButton.click();
    }

    async backToProducts() {
        await this.backButton.click();
    }
}

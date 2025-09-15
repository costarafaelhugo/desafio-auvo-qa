const { expect } = require('@playwright/test');

class ProductDetailPage {
  constructor(page) {
    this.page = page;
    this.productTitle = page.locator('.inventory_details_name');
    this.productPrice = page.locator('.inventory_details_price');
    this.productDescription = page.locator('.inventory_details_desc');
    this.addToCartButton = page.locator('button').filter({ hasText: 'Add to cart' });
    this.removeButton = page.locator('button').filter({ hasText: 'Remove' });
    this.backButton = page.locator('#back-to-products');
  }

  async getProductTitle() {
    return await this.productTitle.textContent();
  }

  async getProductPrice() {
    return await this.productPrice.textContent();
  }

  async getProductDescription() {
    return await this.productDescription.textContent();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async removeFromCart() {
    await this.removeButton.click();
  }

  async goBackToProducts() {
    await this.backButton.click();
  }

  async validateProductDetails(expectedTitle, expectedPrice) {
    await expect(this.productTitle).toHaveText(expectedTitle);
    await expect(this.productPrice).toHaveText(expectedPrice);
    await expect(this.productDescription).toBeVisible();
  }
}

module.exports = ProductDetailPage;
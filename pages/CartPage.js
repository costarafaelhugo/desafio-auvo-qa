const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.itemName = page.locator('.inventory_item_name');
    this.itemPrice = page.locator('.inventory_item_price');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
    this.removeButtons = page.locator('button').filter({ hasText: 'Remove' });
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  async getItemName(index = 0) {
    return await this.itemName.nth(index).textContent();
  }

  async getItemPrice(index = 0) {
    return await this.itemPrice.nth(index).textContent();
  }

  async removeItem(index = 0) {
    await this.removeButtons.nth(index).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async validateCartContainsProduct(productName) {
    await expect(this.itemName.first()).toContainText(productName);
  }
}

module.exports = CartPage;
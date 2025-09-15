const { expect } = require('@playwright/test');

class ProductsPage {
  constructor(page) {
    this.page = page;
    this.productTitle = page.locator('.inventory_item_name');
    this.productPrice = page.locator('.inventory_item_price');
    this.addToCartButton = page.locator('button').filter({ hasText: 'Add to cart' });
    this.cartIcon = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('.product_sort_container');
    this.productNames = page.locator('.inventory_item_name');
  }

  async selectProduct(productName) {
    await this.page.locator(`text=${productName}`).click();
  }

  async addProductToCart(productName) {
    const productItem = this.page.locator('.inventory_item', { hasText: productName });
    await productItem.locator('button').click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async sortProducts(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
  }

  async filterProducts(filterOption) {
    await this.sortDropdown.selectOption(filterOption);
  }

  async getAllProductNames() {
    return await this.productNames.allTextContents();
  }

  async validateProductsSorted(sortType) {
    const productNames = await this.getAllProductNames();
    let sortedNames;
    
    switch(sortType) {
      case 'az':
        sortedNames = [...productNames].sort();
        break;
      case 'za':
        sortedNames = [...productNames].sort().reverse();
        break;
      case 'lohi':
        // Lógica para preço low to high seria implementada aqui
        break;
      case 'hilo':
        // Lógica para preço high to low seria implementada aqui
        break;
    }
    
    expect(productNames).toEqual(sortedNames);
  }
}

module.exports = ProductsPage;
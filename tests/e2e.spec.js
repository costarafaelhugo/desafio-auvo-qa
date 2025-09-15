const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const ProductDetailPage = require('../pages/ProductDetailPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const CheckoutOverviewPage = require('../pages/CheckoutOverviewPage');

test.describe('Saucedemo E2E Flow', () => {
  let loginPage;
  let productsPage;
  let productDetailPage;
  let cartPage;
  let checkoutPage;
  let checkoutOverviewPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    productDetailPage = new ProductDetailPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);
  });

  test('Complete purchase flow from login to order confirmation', async ({ page }) => {
    // 1. LOGIN (Passo 1 do desafio)
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.isLoggedIn();

    // 2. NAVEGAÇÃO E PESQUISA/FILTRO (Passo 2 do desafio - ATUALIZADO)
    await productsPage.filterProducts('hilo'); // Filtro por preço: high to low
    
    const productName = 'Sauce Labs Fleece Jacket'; // Produto mais caro após filtro
    await productsPage.selectProduct(productName);

    // 3. VALIDAÇÃO DO PRODUTO (Passo 3 do desafio)
    const productTitle = await productDetailPage.getProductTitle();
    const productPrice = await productDetailPage.getProductPrice();
    const productDescription = await productDetailPage.getProductDescription();
    
    await expect(productTitle).toContain('Sauce Labs Fleece Jacket');
    await expect(productPrice).toContain('$49.99');
    await expect(productDescription).toBeTruthy();

    // 4. ADICIONAR AO CARRINHO E CHECKOUT (Passo 4 do desafio)
    await productDetailPage.addToCart();
    await productDetailPage.goBackToProducts();

    // 5. ACESSAR CARRINHO E VALIDAR
    await productsPage.goToCart();
    await cartPage.validateCartContainsProduct(productName);
    
    const cartItemsCount = await cartPage.getCartItemsCount();
    await expect(cartItemsCount).toBe(1);

    // 6. CHECKOUT
    await cartPage.proceedToCheckout();

    // 7. PREENCHER INFORMAÇÕES DE CHECKOUT (Passo 5 do desafio)
    await checkoutPage.fillShippingInformation('John', 'Doe', '12345');
    await checkoutPage.continueToOverview();

    // 8. VALIDAÇÃO DO OVERVIEW E FINALIZAÇÃO
    const total = await checkoutOverviewPage.getTotal();
    await expect(total).toContain('$');
    
    await checkoutOverviewPage.finishOrder();
    await checkoutOverviewPage.isOrderComplete();

    // 9. VALIDAÇÃO FINAL
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('Test filter functionality - Name Z to A', async ({ page }) => {
    // Login
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.isLoggedIn();

    // Aplicar filtro Z to A
    await productsPage.filterProducts('za');
    
    // Validar que os produtos estão ordenados corretamente
    const firstProduct = await productsPage.productNames.first().textContent();
    await expect(firstProduct).toContain('Test.allTheThings() T-Shirt (Red)');
  });
});

import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly subtotal: Locator;
  readonly termsCheckbox: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart-item-row');
    this.subtotal = page.getByRole('row', { name: /Sub-Total/ }).locator('.product-price');
    this.termsCheckbox = page.locator('.terms-of-service').getByRole('checkbox');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
    
  }

  // get product name and price from the cart (same shape as getProductData)
  async getItemData() {
    const title = await this.cartItems.locator('.product-name').innerText();
    const price = await this.cartItems.locator('.product-unit-price').innerText();

    return {
      title: title.trim(),
      price: price.trim(),
    };
  }

  async startCheckout() {
  await this.termsCheckbox.check();
  await this.checkoutButton.click();
}
}
import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;
  readonly products: Locator;
  
  
   constructor(page: Page) {
   this.page = page;    
   this.products = page.locator('.product-item');
   
}
 
 // get product locator by index (0 - first, 1 - second, ets)
 getProduct(index: number) {
    return this.products.nth(index);
  }
 
 // get product name and price and save into variable
  async getProductData(index: number) {
    const product = this.getProduct(index);
    const title = await product.getByRole('heading').innerText();
    const price = await product.locator('.actual-price').innerText();

    return {
      title: title.trim(),
      price: price.trim(),
    };
  }

   // add product to the cart
  async addProductToCart(index: number) {
    const product = this.getProduct(index);
    await product.getByRole('button', { name: 'Add to cart' }).click();
    await this.page.waitForURL(/build-your-own-computer/);

  }

  


 }

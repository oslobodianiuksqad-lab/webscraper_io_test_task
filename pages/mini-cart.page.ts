import { Page, Locator, expect } from '@playwright/test';

export class MiniCartPage {
  readonly page: Page;  
  readonly cartLink: Locator;
  readonly items: Locator;

  constructor(page: Page) {
    this.page = page;    
    this.cartLink = page.locator('.header-links').getByRole('link', { name: /shopping cart/i });
    this.items = page.locator('#flyout-cart .item');
  }

  // hover over the header cart link to open the popup
  async open() {
    await this.cartLink.hover();
    await expect(this.items).toBeVisible();  
  }

  async getItemData() {
    const title = await this.items.locator('.name').innerText();
    const price = await this.items.locator('.price span').innerText();

    return { title: title.trim(), price: price.trim() };
  }
}
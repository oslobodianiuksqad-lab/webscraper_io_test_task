
import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;    
    this.searchInput = page.locator('.search-box').getByRole('textbox');    
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async open() {
    await this.page.goto('https://demowebshop.tricentis.com/');
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }
}
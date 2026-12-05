import { Page, Locator, expect } from '@playwright/test';

type BillingData = {
  firstName: string; lastName: string; email: string; country: string;
  city: string; address1: string; zip: string; phone: string;
};

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutAsGuestButton: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly country: Locator;
  readonly city: Locator;
  readonly address1: Locator;
  readonly zip: Locator;
  readonly phone: Locator;
  readonly confirmButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutAsGuestButton = page.getByRole('button', { name: 'Checkout as Guest' });
    this.firstName = page.getByLabel('First name');
    this.lastName = page.getByLabel('Last name');
    this.email = page.getByLabel('Email');
    this.country = page.getByLabel('Country');
    this.city = page.getByLabel('City');
    this.address1 = page.getByLabel('Address 1');
    this.zip = page.getByLabel('Zip / postal code');
    this.phone = page.getByLabel('Phone number');
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });
  }

  async checkoutAsGuest() {
    await this.checkoutAsGuestButton.click();
  }

  async fillBillingAddress(data: BillingData) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.country.selectOption({ label: data.country });
    await this.city.fill(data.city);
    await this.address1.fill(data.address1);
    await this.zip.fill(data.zip);
    await this.phone.fill(data.phone);
  }

  
  private step(title: string) {
    return this.page.getByRole('listitem').filter({
      has: this.page.getByRole('heading', { name: title, exact: true }),
    });
  }

  private async continueFrom(title: string) {
    const continueButton = this.step(title).getByRole('button', { name: 'Continue' });
    await continueButton.click();
    await expect(continueButton).toBeHidden();   
  }

  async continueToConfirmOrder() {
    for (const title of [
      'Billing address',
      'Shipping address',
      'Shipping method',
      'Payment method',
      'Payment information',
    ]) {
      await this.continueFrom(title);
    }
    await expect(this.confirmButton).toBeVisible();  
  }
}
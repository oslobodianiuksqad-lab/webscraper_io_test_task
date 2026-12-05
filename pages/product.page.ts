import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly processorDropdown: Locator;
  readonly microsoftOfficeCheckbox: Locator;
  readonly addToCart: Locator;  
  readonly addedToCartMessage:Locator;  
  readonly shoppingCartLink: Locator;
  readonly cartQuantityCounter: Locator;


  constructor(page: Page) {
    this.page = page;   
    this.processorDropdown = page.getByRole('combobox').filter({has:page.getByRole('option',{name:'2.2 GHz Intel Pentium Dual-Core E2200'})});
    this.microsoftOfficeCheckbox = page.getByRole('checkbox', { name: 'Microsoft Office' });
    this.addToCart = page.locator('.add-to-cart-panel').getByRole('button', { name: 'Add to cart' });    
    this.addedToCartMessage = page.getByText('The product has been added to your');    
    this.shoppingCartLink = page.locator('.header-links').getByRole('link', { name: /shopping cart/i });
    this.cartQuantityCounter = page.getByRole('link', { name: 'Shopping cart (1)' });

 }

 /*
 select Processor option
 default is '2.2 GHz', to have the price be the same as on search results page 
 */ 
 async selectProcessor(processorOption: string = '2.2 GHz Intel Pentium Dual-Core E2200'){
  await this.processorDropdown.selectOption({ label : processorOption});
 }
 
  /*
 uncheck software option
 default is 'Microsoft Office [+50.00]',since it is automatically checked after click add to cart  
 - to have the price be the same as on search results page 
 */ 
 async uncheckSoftwareOption(){
  await this.microsoftOfficeCheckbox.uncheck();
 }


 /* 
   selects HDD size. 
   default is '320 GB', to have the price be the same as on search results page
 */
 async selectHDD(hddOption: string = '320 GB'){
  await this.page.getByLabel(hddOption).check(); 
 } 

 

 async addProductToCart() {
  await this.addToCart.click();  
 } 

 async navigateToShoppingCart () {
  await this.shoppingCartLink.click();
 }

}
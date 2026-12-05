import { test, expect } from '@playwright/test';
import { HomePage} from '../pages/home.page';
import { SearchResultsPage } from '../pages/search-results.page';
import { ProductPage } from '../pages/product.page';
import { CartPage } from '../pages/cart.page';
import { MiniCartPage } from '../pages/mini-cart.page';
import { generateBillingData } from '../Utils/test-data';
import { CheckoutPage } from '../pages/checkout.page';


test ('Hybrid cart scenario' , async ({page}) => {
    const homePage = new HomePage (page);
    await  homePage.open();

    await homePage.search('computer');

    const searchResultPage = new SearchResultsPage (page);   
    await expect(searchResultPage.products.nth(1)).toBeVisible();

    // save data for the product from search result page
    const expected = await searchResultPage.getProductData(1);  
    await searchResultPage.addProductToCart(1);    

    const productPage = new ProductPage (page);
    await productPage.selectProcessor();   
    await productPage.selectHDD();
    await productPage.uncheckSoftwareOption();

    await productPage.addProductToCart();

    await expect(productPage.addedToCartMessage).toBeVisible();
    await expect(productPage.cartQuantityCounter).toBeVisible();

     // check the mini Cart name and price equals product name and price from search results page
    const miniCart = new MiniCartPage(page);
    await miniCart.open();
    const actualMiniCart = await miniCart.getItemData();

    expect(actualMiniCart, 'Mini-cart data is different from the search result page data').toEqual(expected);
    
    await productPage.navigateToShoppingCart();

    // check the Cart name and price equals product name and price from search results page
    const cartPage = new CartPage(page);
    await expect(cartPage.cartItems).toHaveCount(1);         
    const actualCart = await cartPage.getItemData();

    expect.soft(actualCart.title, 'Product Name').toBe(expected.title);
    expect.soft(actualCart.price, 'Product Price').toBe(expected.price);    

    // check the Subtotal equals product price from search results page   
    await expect(cartPage.subtotal, 'Subtotal equals product price (qty = 1)').toHaveText(expected.price);

    //guest checkout
    await cartPage.startCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.checkoutAsGuest();
    await checkoutPage.fillBillingAddress(generateBillingData());
    await checkoutPage.continueToConfirmOrder();

} )
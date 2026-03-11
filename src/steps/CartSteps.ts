import test, { Page, expect } from "@playwright/test";
import LoginPage from "../pages/LoginPage"; //for Locators
import HomePage from "../pages/HomePage"; //for Locators
import CartPage from "../pages/CartPage"; //for Locators
import ProductPage from "../pages/ProductPage"; //for Locators
import UIActions from "../actions/UIActions";
import Assert from "../asserts/Assert";

export default class CartSteps {    
   private ui: UIActions;

    constructor(private page: Page) {
        this.ui = new UIActions(page);
    }

      /**
     * Add Products
     */
    

    public async cartPageVerification() {
    await test.step('Cart Page Verification', async ({}) => {
        try{
    
        await this.page.locator(CartPage.CART).getByText('View Cart').first().click();
        await this.page.locator(CartPage.PRODUCT1).isVisible();
        await this.page.locator(CartPage.PRODUCT2).isVisible();
       }
         catch (error)
              {
                 console.error("An error occurred during the test:", error);
                 throw error; // Re-throw the error if you want the test to fail
             }

     });
    }
  
  
}

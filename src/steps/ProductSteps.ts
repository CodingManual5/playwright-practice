import test, { Page, expect } from "@playwright/test";
import LoginPage from "../pages/LoginPage"; //for Locators
import HomePage from "../pages/HomePage"; //for Locators
import CartPage from "../pages/CartPage"; //for Locators
import ProductPage from "../pages/ProductPage"; //for Locators
import UIActions from "../actions/UIActions";
import Assert from "../asserts/Assert";

export default class ProductSteps {    
   private ui: UIActions;

    constructor(private page: Page) {
        this.ui = new UIActions(page);
    }

      /**
     * Add Products
     */
    

    public async addProducts() {
    await test.step('Add Products to Cart and Validate Cart Details', async ({}) => {
        try{
    
        await this.page.locator(ProductPage.PRODUCT).click();
        await this.page.locator(ProductPage.PROD_HOVER).hover();
       //await this.page.locator(ProductPage.PROD_ADDCART).getByText('Add to cart').first().click();
       await this.page.locator(ProductPage.PROD_ADDCART).getByText('Add to cart').nth(1).click();
        await this.page.locator(ProductPage.CONTINUE_ADDCART).click();
        await this.page.locator(ProductPage.PROD_HOVER1).hover();
        await this.page.locator(ProductPage.PROD_ADDCART1).getByText('Add to cart').nth(1).click();

        }
         catch (error)
              {
                 console.error("An error occurred during the test:", error);
                 throw error; // Re-throw the error if you want the test to fail
             }

     });
    }
  
  
}

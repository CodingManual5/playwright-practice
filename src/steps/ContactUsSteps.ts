import test, { Page, expect } from "@playwright/test";
import LoginPage from "../pages/LoginPage"; //for Locators
import HomePage from "../pages/HomePage"; //for Locators
import CartPage from "../pages/CartPage"; //for Locators
import ProductPage from "../pages/ProductPage"; //for Locators
import ContactUsPage from "../pages/ContactUsPage"; //for Locators
import UIActions from "../actions/UIActions";
import AlertActions from "../actions/AlertActions";
import Assert from "../asserts/Assert";

export default class ContactUsSteps {    
   private ui: UIActions;
   private alerts: AlertActions;

    constructor(private page: Page) {
        this.ui = new UIActions(page);
        this.alerts = new AlertActions(page);
    }

      /**
     * Add Products
     */
    

    public async contactUSpageVerification() {
    await test.step('ContactUS Page Verification', async ({}) => {
        try{
    
        await this.page.locator(ContactUsPage.CONTACTUS).click();
        await this.page.locator(ContactUsPage.NAME).fill('TESTName');
        await this.page.locator(ContactUsPage.EMAIL).fill('test@email.com');
        await this.page.locator(ContactUsPage.NAME).fill('Subject-Test');
        await this.page.locator(ContactUsPage.YOURMESSAGE).fill('BIGTEXT');
        await this.page.locator(ContactUsPage.SUBMIT).click();

       // await this.alerts.accept();
        await this.page.locator(ContactUsPage.SUSUCCESSMSG).innerText();

       }
         catch (error)
              {
                 console.error("An error occurred during the test:", error);
                 throw error; // Re-throw the error if you want the test to fail
             }

     });
    }
  
  
}

import test, { Page, expect } from "@playwright/test";
import LoginPage from "../pages/LoginPage"; //for Locators
import HomePage from "../pages/HomePage"; //for Locators
import CartPage from "../pages/CartPage"; //for Locators
import ProductPage from "../pages/ProductPage"; //for Locators
import CheckOutPage from "../pages/CheckOutPage"; //for Locators
import PaymentPage from "../pages/PaymentPage"; //for Locators
import UIActions from "../actions/UIActions";
import Assert from "../asserts/Assert";

export default class CheckoutSteps {    
   private ui: UIActions;

    constructor(private page: Page) {
        this.ui = new UIActions(page);
    }

      /**
     * Add Products
     */
    

    public async checkOutPageVerification() {
    await test.step('CheckOut Process Verification', async ({}) => {
        try{
    
            const cardnumber = "534672635";
            const cvc = "123";
            const eMonth = "9";
            const eYear = "2000";
        await this.page.locator(CheckOutPage.CHECKOUT).click();
        //await this.page.locator(CheckOutPage.DELIVERYADDRESS).first().isVisible()
        //await this.page.locator(CheckOutPage.BILLINGADDRESS).isVisible();
        await this.page.locator(CheckOutPage.PLACEORDER).click();
        await this.page.locator(PaymentPage.NAMEONCARD).fill('Test User');
        await this.page.locator(PaymentPage.CARDNUMBER).fill(cardnumber);
        await this.page.locator(PaymentPage.CVC).fill(cvc);
        await this.page.locator(PaymentPage.EXPIRATIONM).fill(eMonth);
        await this.page.locator(PaymentPage.EXPIRATIONY).fill(eYear.toString());
        await this.page.locator(PaymentPage.PAYORDERBTN).click;
        await this.page.locator(PaymentPage.ORDERPLACED).isVisible();




       }
         catch (error)
              {
                 console.error("An error occurred during the test:", error);
                 throw error; // Re-throw the error if you want the test to fail
             }

     });
    }
  
  
}

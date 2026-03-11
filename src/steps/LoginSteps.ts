import test, { Page, expect } from "@playwright/test";
import LoginPage from "../pages/LoginPage"; //for Locators
import HomePage from "../pages/HomePage"; //for Locators
import UIActions from "../actions/UIActions";
import Assert from "../asserts/Assert";

export default class LoginSteps {    
   private ui: UIActions;

    constructor(private page: Page) {
        this.ui = new UIActions(page);
    }

      /**
     * verify created account is logged in automatically
     */
    

    public async loginWithInvalidCredential() {
    await test.step('Enter an invalid email and password', async ({}) => {
        try{
    
        await this.page.locator(LoginPage.SIGNUP_LOGIN_BUTTON).click();
        await this.page.locator(LoginPage.LOGIN_EMAIL_INPUT).fill('test_user_1773162405906@example.com');
        await this.page.locator(LoginPage.LOGIN_PASSWORD_INPUT).fill('Password1234');
        await this.page.locator(LoginPage.LOGIN).click();       
        const loginError = await this.page.locator(LoginPage.LOGN_ERROR).innerText();
        await Assert.assertEquals(loginError, 'Your email or password is incorrect!', 'login error message',true);
        }
         catch (error)
              {
                 console.error("An error occurred during the test:", error);
                 throw error; // Re-throw the error if you want the test to fail
             }

     });
    }
  
  
}

import test, { Page, expect } from "@playwright/test";
import HomePage from "../pages/HomePage"; //for Locators
import UIActions from "../actions/UIActions";
import LoginPage from "../pages/LoginPage"; //for Locators
import Assert from "../asserts/Assert";

export default class HomeSteps {    
   private ui: UIActions;

    constructor(private page: Page) {
        this.ui = new UIActions(page);
    }

    /**
     * Launch the Application
     */
    public async launchApplication() {
        await test.step(`Launching the application`, async () => {
            try
            {
                 await this.page.goto('https://automationexercise.com/');
             } 
             catch (error)
            {
                 console.error("An error occurred during the test:", error);
                 throw error; // Re-throw the error if you want the test to fail
            }
        });
    }

     /**
     * Sign up 
     */
 
    public async signup() {
    await test.step('should allow a new user to signup and create an account', async ({}) => {
     try{
        await this.page.locator(HomePage.SIGNUP_LOGIN_BUTTON).click();

        // New User Signup
        await this.page.locator(HomePage.SIGNUP_NAME_INPUT).fill('Test User');
        await this.page.locator(HomePage.SIGNUP_EMAIL_INPUT).fill(`test_user_${Date.now()}@example.com`);
        await this.page.locator(HomePage.SIGNUP_BUTTON).click();
        // Fill in required details
        await this.page.locator(HomePage.TITLE_RADIO_MR).check();
        await this.page.locator(HomePage.PASSWORD_INPUT).fill('Password123');
        await this.page.locator(HomePage.DAYS_DROPDOWN).selectOption('15');
        await this.page.locator(HomePage.MONTHS_DROPDOWN).selectOption('8'); // August
        await this.page.locator(HomePage.YEARS_DROPDOWN).selectOption('1990');
        await this.page.locator(HomePage.FIRST_NAME_INPUT).fill('Test');
        await this.page.locator(HomePage.LAST_NAME_INPUT).fill('User');
        await this.page.locator(HomePage.ADDRESS1_INPUT).fill('123 Main St');
        await this.page.locator(HomePage.COUNTRY_DROPDOWN).selectOption('United States');
        await this.page.locator(HomePage.STATE_INPUT).fill('California');
        await this.page.locator(HomePage.CITY_INPUT).fill('Los Angeles');
        await this.page.locator(HomePage.ZIPCODE_INPUT).fill('90001');
        await this.page.locator(HomePage.MOBILE_NUMBER_INPUT).fill('1234567890');
        await this.page.locator(HomePage.CREATE_ACCOUNT_BUTTON).click();
        }
        catch (error)
         {
            console.error("An error occurred during the test:", error);
            throw error; // Re-throw the error if you want the test to fail
         }
      });
    }


    
     /**
     * logout 
     */
 
    public async logout() {
    await test.step('logout the application', async ({}) => {
     try{
        await this.page.locator(LoginPage.LOGOUT).click();
        }
        catch (error)
         {
            console.error("An error occurred during the test:", error);
            throw error; // Re-throw the error if you want the test to fail
         }
      });
    }

     /**
     * verify created account is logged in automatically
     */

    public async createdAccoutLoggedIn() {
    await test.step('verify created account is logged in automatically', async ({}) => {
        try{
            // Verify account creation 
        const acctStatus = await this.page.locator(HomePage.ACCOUNT_CREATED_MESSAGE).innerText();
        await Assert.assertEquals(acctStatus, 'ACCOUNT CREATED!', 'Account creation page',true);
        
        await this.page.locator(HomePage.CONTINUE_BUTTON).click();
        }
         catch (error)
              {
                 console.error("An error occurred during the test:", error);
                 throw error; // Re-throw the error if you want the test to fail
             }

     });
    }
    
      /**
     * verify created account is logged in automatically
     */
     public async loginWithInvalidCredential() {
        await test.step('Enter an invalid email and password', async ({}) => {
            try{
                // Verify User Registration with Valid Details 
        
            await this.page.locator(LoginPage.SIGNUP_LOGIN_BUTTON).click();
            await this.page.locator(LoginPage.LOGIN_EMAIL_INPUT).click();
            await this.page.locator(LoginPage.LOGIN_PASSWORD_INPUT).fill('Password1234');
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

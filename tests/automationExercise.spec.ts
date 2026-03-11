import { test } from '@playwright/test';
import HomeSteps from "../src/steps/HomeSteps";
import LoginSteps from "../src/steps/LoginSteps";
import CartSteps from "../src/steps/CartSteps";
import ProductSteps from "../src/steps/ProductSteps";
import ContactUsSteps from '../src/steps/ContactUsSteps';
import CheckoutSteps from '../src/steps/CheckoutSteps';

test('User Registration with Valid Details', async ({ page }) => {
     const home = new HomeSteps(page);
     try {
        await home.launchApplication();
        await home.signup();
        await home.createdAccoutLoggedIn();
         } 
     catch (error) {
     console.error("An error occurred during the test:", error);
     throw error; 
  }
});



test('User Login with Invalid Credentials ', async ({ page }) => {
     const home = new HomeSteps(page);
     const login = new LoginSteps(page);
     try {
        await home.launchApplication();
        await home.signup();
        await home.createdAccoutLoggedIn();
        await home.logout();
        await login.loginWithInvalidCredential();
         } 
     catch (error) {
     console.error("An error occurred during the test:", error);
     throw error; 
  }
});


test('Add Products to Cart and Validate Cart Details', async ({ page }) => {
     const home = new HomeSteps(page);
     const login = new LoginSteps(page);
     const cart = new CartSteps(page);
     const product = new ProductSteps(page);
     try {
        await home.launchApplication();
        await home.signup();
        await home.createdAccoutLoggedIn();
        await product.addProducts();
        await cart.cartPageVerification();
         } 
     catch (error) {
     console.error("An error occurred during the test:", error);
     throw error; 
  }
});


test('Contact Us Form Submission', async ({ page }) => {
     const home = new HomeSteps(page);
     const login = new LoginSteps(page); 
     const contactUs = new ContactUsSteps(page);
     try {
        await home.launchApplication();
        await home.signup();
        await home.createdAccoutLoggedIn();
        await contactUs.contactUSpageVerification();
       
      } 
     catch (error) {
     console.error("An error occurred during the test:", error);
     throw error; 
  }
});


test('Place an Order – Register Before Checkout', async ({ page }) => {
     const home = new HomeSteps(page);
     const login = new LoginSteps(page);
     const cart = new CartSteps(page);
     const product = new ProductSteps(page);
     const checkOut = new CheckoutSteps(page);
     
     try {
        await home.launchApplication();
        await home.signup();
        await home.createdAccoutLoggedIn();
        await product.addProducts();
        await cart.cartPageVerification();
        await checkOut.checkOutPageVerification();
        
       
      } 
     catch (error) {
     console.error("An error occurred during the test:", error);
     throw error; 
  }
});


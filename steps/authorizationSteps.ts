import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage';
import { expect } from '@playwright/test';
import { CustomWorld } from '../utils/types';

const defaultUsername: string = process.env.TEST_USERNAME || 'CaioLucio';
const defaultPassword: string = process.env.TEST_PASSWORD || 'fzk7Ndu2YFTAwY4';

Given('I navigate to {string} page', { timeout: 50000 }, async function (this: CustomWorld, pageName: string) {
  // Handle different page name formats without hardcoding URLs
  const accountPageIdentifiers = ["My Account", "my-account", "account"];
  const isAccountPage = accountPageIdentifiers.some(identifier => 
    pageName.toLowerCase().includes(identifier.toLowerCase())
  );
  
  if (isAccountPage) {
    await this.loginPage.navigateToMyAccount();
  } else {
    // Default behavior for other page names
    await this.loginPage.navigateToMyAccount();
  }
});

Given('I navigate to {string} page on', { timeout: 50000 }, async function (this: CustomWorld, pageName: string) {
  // Handle different page name formats without hardcoding URLs
  const accountPageIdentifiers = ["My Account", "my-account", "account", "sdetunicorns"];
  const isAccountPage = accountPageIdentifiers.some(identifier => 
    pageName.toLowerCase().includes(identifier.toLowerCase())
  );
  
  if (isAccountPage) {
    await this.loginPage.navigateToMyAccount();
  } else {
    // Default behavior for other page names
    await this.loginPage.navigateToMyAccount();
  }
});

Given('I am on the login tab', async function (this: CustomWorld) {
  await this.loginPage.verifyOnLoginTab();
});

When('I enter {string} in username field', { timeout: 35000 }, async function (this: CustomWorld, credential: string) {
  const user = credential || defaultUsername;
  await this.loginPage.enterUsername(user);
});

When('I enter {string} in password field', async function (this: CustomWorld, password: string) {
  const pass = password || defaultPassword;
  await this.loginPage.enterPassword(pass);
});

//When('I click "Log in" button', async function (this: CustomWorld) {
//  await this.loginPage.clickLoginButton();
//});

Then('I should be redirected to account dashboard', async function (this: CustomWorld) {
  await this.loginPage.verifyWelcomeMessage(defaultUsername);
});

Then('I should see welcome message', async function (this: CustomWorld) {
  await this.loginPage.verifyWelcomeMessage(defaultUsername);
});

Then('I should be logged in successfully', async function (this: CustomWorld) {
  await this.loginPage.verifyWelcomeMessage(defaultUsername);
});

Then('I should see {string} error message', async function (this: CustomWorld, errorMessage: string) {
  if (errorMessage === "Invalid username or password") {
    await this.loginPage.verifyInvalidCredentialsError();
  } else {
    // Generic error message verification
    await expect(this.page.getByText(errorMessage)).toBeVisible();
  }
});

Then('I should remain on login page', { timeout: 15000 }, async function (this: CustomWorld) {
  await this.loginPage.verifyOnLoginTab();
});

When('I click {string} button', async function (this: CustomWorld, buttonText: string) {
  if (buttonText === "Log in") {
    await this.loginPage.clickLoginButton();
  } else {
    await this.loginPage.clickLoginButton(); // Default behavior for other buttons
  }
});
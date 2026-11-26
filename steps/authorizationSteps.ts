import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage';
import { expect } from '@playwright/test';
import { CustomWorld } from '../utils/types';

const defaultUsername = process.env.TEST_USERNAME;
const defaultPassword = process.env.TEST_PASSWORD;

const testEmail = process.env.TEST_EMAIL;
const testEmailPassword = process.env.TEST_EMAIL_PASSWORD;

if (defaultUsername === undefined || defaultPassword === undefined) {
    throw new Error('Missing TEST_USERNAME or TEST_PASSWORD in .env');
}

if (testEmail === undefined || testEmailPassword === undefined) {
    throw new Error('Missing TEST_EMAIL or TEST_EMAIL_PASSWORD in .env');
}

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
    await this.loginPage.enterPassword(password);
});

When('I enter my configured username', async function (this: CustomWorld) {
    await this.loginPage.enterUsername(defaultUsername);
});

When('I enter my configured password', async function (this: CustomWorld) {
    await this.loginPage.enterPassword(defaultPassword);
});

When('I enter my configured email', async function (this: CustomWorld) {
    if (!testEmail) {
        throw new Error('Missing TEST_EMAIL in .env');
    }

    await this.loginPage.enterUsername(testEmail);
});

When('I enter my configured email password', async function (this: CustomWorld) {
    if (!testEmailPassword) {
        throw new Error('Missing TEST_EMAIL_PASSWORD in .env');
    }

    await this.loginPage.enterPassword(testEmailPassword);
});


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
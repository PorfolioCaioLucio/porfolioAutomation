import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly baseUrl: string = 'https://practice.sdetunicorns.com/';
  private readonly myAccountLink: Locator;
  private readonly usernameField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.myAccountLink = page.locator('#menu-item-619 a');
    this.usernameField = page.locator('#username');
    this.passwordField = page.locator('#password');
    this.loginButton = page.locator('button[name="login"]');
  }

  async navigateToMyAccount(): Promise<void> {
    await this.page.goto(this.baseUrl);
    await this.page.waitForLoadState('domcontentloaded');
    await this.myAccountLink.click();
  }

  async verifyOnLoginTab(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameField.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordField.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  async verifyWelcomeMessage(username: string): Promise<void> {
    const welcomeText = `Hello ${username} (not ${username}? Log out)`;
    await expect(this.page.getByText(welcomeText)).toBeVisible();
  }

  async verifyInvalidCredentialsError(): Promise<void> {
    const errorText = /The username .+ is not registered on this site|The password you entered for the username .+ is incorrect/i;
    await expect(this.page.getByText(errorText)).toBeVisible();
  }
}
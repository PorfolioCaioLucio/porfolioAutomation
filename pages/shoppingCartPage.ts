import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShoppingCartPage extends BasePage {
  private readonly shopUrl: string = 'https://practice.sdetunicorns.com/shop/';
  private readonly productLink: Locator;
  private readonly addToCartButton: Locator;
  private readonly cartCount: Locator;
  private readonly confirmationAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.productLink = page.locator('ul.products li.product a.woocommerce-LoopProduct-link');
    this.addToCartButton = page.locator('button.single_add_to_cart_button');
    this.cartCount = page.locator('a.cart-page-link span.count').first();
    this.confirmationAlert = page.locator('.woocommerce-message');
  }

  async navigate(): Promise<void> {
    await this.page.goto(this.shopUrl);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyProductIsVisible(): Promise<void> {
    await expect(this.productLink.first()).toBeVisible();
  }

  async getCartCountValue(): Promise<number> {
    await this.cartCount.waitFor({ state: 'visible', timeout: 5000 });
    const text = await this.cartCount.innerText();
    return parseInt(text.trim(), 10) || 0;
  }

  async addFirstProductToCart(): Promise<void> {
    await this.productLink.first().click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.addToCartButton.click();
  }

  async addMultipleProducts(count: number): Promise<void> {
    for (let i = 0; i < count; i++) {
      await this.navigate();
      await this.productLink.nth(i).click();
      await this.page.waitForLoadState('domcontentloaded');
      await this.addToCartButton.click();
    }
  }

  async verifyCartIconUpdated(expectedCount: number): Promise<void> {
    await expect(this.cartCount).toHaveText(expectedCount.toString());
    console.log(`Contador después del click: ${expectedCount}`);
  }

  async verifyConfirmationMessage(): Promise<void> {
    await this.confirmationAlert.waitFor({ state: 'visible', timeout: 5000 });
    const pattern = /[“"](.+)[”"] has been added to your cart/;
    await expect(this.confirmationAlert).toContainText(pattern);
  }

  async navigateToCartPage(): Promise<void> {
    await this.cartCount.click();
  }
}
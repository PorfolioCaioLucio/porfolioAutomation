import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  private readonly removeProductButton: Locator;
  private readonly productThumbnail: Locator;
  private readonly productName: Locator;
  private readonly productPrice: Locator;
  private readonly productQuantity: Locator;
  private readonly productSubtotal: Locator;

  constructor(page: Page) {
    super(page);
    this.removeProductButton = page.locator('table.shop_table td.product-remove a.remove');
    this.productThumbnail = page.locator('table.shop_table td.product-thumbnail img');
    this.productName = page.locator('table.shop_table td.product-name a');
    this.productPrice = page.locator('table.shop_table td.product-price span.woocommerce-Price-amount');
    this.productQuantity = page.locator('table.shop_table td.product-quantity input.qty');
    this.productSubtotal = page.locator('table.shop_table td.product-subtotal span.woocommerce-Price-amount');
  }

  async verifyCartTableStructure(): Promise<void> {
    await expect(this.removeProductButton.first()).toBeVisible();
    await expect(this.productThumbnail.first()).toBeVisible();
    await expect(this.productName.first()).toBeVisible();
    await expect(this.productPrice.first()).toBeVisible();
    await expect(this.productQuantity.first()).toBeVisible();
    await expect(this.productSubtotal.first()).toBeVisible();
  }

  async verifyImagesCountAndVisibility(expectedCount: number): Promise<void> {
    await expect(this.productThumbnail).toHaveCount(expectedCount);
    for (let i = 0; i < expectedCount; i++) {
      await expect(this.productThumbnail.nth(i)).toBeVisible();
    }
  }

  async verifyNamesAndPricesCountAndVisibility(expectedCount: number): Promise<void> {
    await expect(this.productName).toHaveCount(expectedCount);
    await expect(this.productPrice).toHaveCount(expectedCount);
    for (let i = 0; i < expectedCount; i++) {
      await expect(this.productName.nth(i)).toBeVisible();
      await expect(this.productPrice.nth(i)).toBeVisible();
    }
  }

  async verifyQuantitySelectorsCountAndVisibility(expectedCount: number): Promise<void> {
    await expect(this.productQuantity).toHaveCount(expectedCount);
    for (let i = 0; i < expectedCount; i++) {
      await expect(this.productQuantity.nth(i)).toBeVisible();
    }
  }

  async verifyRemoveButtonsCountAndVisibility(expectedCount: number): Promise<void> {
    await expect(this.removeProductButton).toHaveCount(expectedCount);
    for (let i = 0; i < expectedCount; i++) {
      await expect(this.removeProductButton.nth(i)).toBeVisible();
    }
  }
}
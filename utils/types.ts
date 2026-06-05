import { Page, BrowserContext } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/productPage';
import { ShoppingCartPage } from '../pages/shoppingCartPage';

// Unified CustomWorld interface for all step definition files
export interface CustomWorld {
  page: Page;
  context: BrowserContext;
  loginPage: LoginPage;
  shopPage: ShoppingCartPage;
  cartPage: ProductPage;
  initialValue?: number;
}
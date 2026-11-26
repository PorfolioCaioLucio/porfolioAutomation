import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/productPage';
import { ShoppingCartPage } from '../pages/shoppingCartPage';
import { CustomWorld } from '../utils/types';
import dotenv from 'dotenv';

dotenv.config();

let browser: Browser;
let context: BrowserContext;

BeforeAll({ timeout: 30000 }, async function () {
  console.log('Init browser for BDD tests...');

  browser = await chromium.launch({
    headless: false,
    slowMo: 1000
  });

  console.log('Browser initialized successfully!');
});

Before(async function () {
  context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    recordVideo: {
      dir: 'temp/videos/',
    },
  });
  
const page = await context.newPage();
  this.page = page;
  this.context = context;
  
// Initialize page objects
  this.loginPage = new LoginPage(page);
  this.shopPage = new ShoppingCartPage(page);
  this.cartPage = new ProductPage(page);
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ 
      path: `temp/screenshots/${scenario.pickle.name}-${Date.now()}.png`,
      fullPage: true
    });
    await this.attach(screenshot, 'image/png');
  }

  if (this.context) {
    await this.context.close();
  }
});

AfterAll(async function () {
  if (browser) {
    await browser.close();
    console.log('Browser Close');
  }
});
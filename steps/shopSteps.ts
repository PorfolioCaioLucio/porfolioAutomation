import { Given, When, Then } from '@cucumber/cucumber';
import { ProductPage } from '../pages/productPage';
import { ShoppingCartPage } from '../pages/shoppingCartPage';
import { CustomWorld } from '../utils/types';

Given('I am on the Shop page', { timeout: 15000 }, async function (this: CustomWorld) {
    await this.shopPage.navigate();
});

Given('I see a product I want to purchase', async function (this: CustomWorld) {
    await this.shopPage.verifyProductIsVisible();
});

Given('I have added products to my cart', { timeout: 20000 }, async function (this: CustomWorld) {
    await this.shopPage.addMultipleProducts(2);
});

When('I click Add to cart on that product', { timeout: 20000 }, async function (this: CustomWorld) {
    this.initialValue = await this.shopPage.getCartCountValue();
    console.log(`[Shop] Contador antes del click: ${this.initialValue}`);
    await this.shopPage.addFirstProductToCart();
});

When('I navigate to the cart page', { timeout: 50000 }, async function (this: CustomWorld) {
    await this.shopPage.navigateToCartPage();
});

Then('the cart icon in header should update with item count', async function (this: CustomWorld) {
    const valorEsperado = (this.initialValue || 0) + 1;
    await this.shopPage.verifyCartIconUpdated(valorEsperado);
});

Then('I should see a confirmation message', { timeout: 10000 }, async function (this: CustomWorld) {
    await this.shopPage.verifyConfirmationMessage();
});

/* --- PASOS DEL CARRITO --- */

Then('I should see all added items with details', { timeout: 50000 }, async function (this: CustomWorld) {
    await this.cartPage.verifyCartTableStructure();
});

Then('I should see {int} product images', { timeout: 50000 }, async function (this: CustomWorld, expectedCount: number) {
    await this.cartPage.verifyImagesCountAndVisibility(expectedCount);
});

Then('I should see {int} product names and prices', { timeout: 50000 }, async function (this: CustomWorld, expectedCount: number) {
    await this.cartPage.verifyNamesAndPricesCountAndVisibility(expectedCount);
});

Then('I should see {int} quantity selectors', { timeout: 50000 }, async function (this: CustomWorld, expectedCount: number) {
    await this.cartPage.verifyQuantitySelectorsCountAndVisibility(expectedCount);
});

Then('I should see {int} remove item buttons', { timeout: 50000 }, async function (this: CustomWorld, expectedCount: number) {
    await this.cartPage.verifyRemoveButtonsCountAndVisibility(expectedCount);
});
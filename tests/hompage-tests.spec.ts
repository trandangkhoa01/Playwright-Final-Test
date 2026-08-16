import test, { expect } from '@core/fixtures/all-fixtures';
import * as allure from "allure-js-commons";
import accounts from '../resources/accounts.json';
import products from '../resources/products.json';
import { ReportUtils } from '@core/utils/report-utils';

test.describe('Homepage Tests - Customer role', () => {
    var account = accounts.find(account => account.role === 'customer') || { username: '', password: '' };
    var product = products.find(product => product.action === 'add') ||  {productname: ''};

    test.beforeEach('Navigate to the homepage', async ({ loginPage}) => {
        await allure.step('Step 1: Navigate to the login page', async () => {
            await loginPage.openUrl();
        });

        await allure.step('Step 2: Enter valid username and password', async () => {
            await loginPage.doLogin(account.username, account.password);
            
        });

        await allure.step('Step 3: Verify successful login and homepage is displayed', async () => {
            await expect(loginPage.page).toHaveURL('/home');
        });
    });

    test('CUSTOMER - Verify cart item count increase after adding product to cart successfully', { tag: "@addToCart" }, async ({ page, homePage, cartPage }) => {
        var currentCartCount = 0;

        await allure.step('Step 1: Get current cart item count', async () => {
            currentCartCount = await homePage.getCartItemCount();
        });

        await allure.step('Step 2: Add product to cart', async () => {
            await homePage.addProductToCartByName(product.productname); 
        });

        await allure.step('Step 3: Verify cart item count is incremented', async () => {
            await ReportUtils.attachScreenshot("Verify cart item count incremented", homePage.page, async () => {
                const newCartCount = await homePage.getCartItemCount();
                expect(newCartCount).toBe(currentCartCount + 1);
            });
        });

       await allure.step('Step 4: Go to cart page', async () => {
            await homePage.clickOnHeaderCartIcon();
        });

        await allure.step('Step 5: Verify the cart page is displayed', async () => {
            await expect(page).toHaveURL('/cart');
        });

        await allure.step('Step 6: Verify the selected product is displayed in the cart', async () => { 
            await ReportUtils.attachScreenshot("Verify product in cart", page, async () => {
                const isProductInCart = await cartPage.isProductInCart(product.productname);
                expect(isProductInCart).toBe(true);
            });
        });
    });
});
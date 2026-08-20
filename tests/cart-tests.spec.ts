import test, { expect } from '@core/fixtures/all-fixtures';
import * as allure from 'allure-js-commons';
import accounts from '../resources/accounts.json';
import products from '../resources/products.json';
import { ReportUtils } from '@core/utils/report-utils'; 
import { CartApi } from '@api/cartApi';

test.describe('Cart Page Tests', () => {
    var account = accounts.find(account => account.role === 'customer') || { username: '', password: '' };
    var product = products.find(product => product.status === 'add')|| { productId : '', name : '', price : 0, emoji : '', quantity : 0};

    test.beforeEach('Navigate to the homepage', async ({ page, loginPage, homePage }) => {
        await allure.step('Step 1: Navigate to the login page', async () => {
                    await loginPage.openUrl();
                });
        
        await allure.step('Step 2: Enter valid username and password', async () => {
                    await loginPage.doLogin(account.username, account.password);
                    
        });
        
        await allure.step('Step 3: Go to user profile page', async () => {
            await homePage.clickOnHeaderCartIcon();
            await expect(page).toHaveURL('/cart');
        });
    });

    test('Customer - Verify Checkout page is displayed after clicking on Proceed to Checkout button', { tag: ["@cartpage", "@customer"] }, async ({ page, cartPage, request }) => {

        await allure.step('Step 1: Add product to cart via API', async () => {
                    const cartApi = new CartApi(request);
                    await cartApi.addProductToCart(product.productId, product.name, product.price, product.emoji, product.quantity);
                });

        await allure.step('Step 2: Refresh the cart page to see the added product', async () => {
            await page.reload();
        });
        
        await allure.step('Step 1: Click on checkout button', async () => {
            await cartPage.clickOnCheckoutButton();
        });

        await allure.step('Step 2: Verify checkout page is displayed', async () => { 
            await ReportUtils.attachScreenshot("Should see checkout page", page, async () => {
                await expect(page).toHaveURL('/checkout');
            });
        });
    }); 
});
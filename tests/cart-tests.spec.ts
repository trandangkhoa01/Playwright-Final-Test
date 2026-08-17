import test, { expect } from '@core/fixtures/all-fixtures';
import * as allure from 'allure-js-commons';
import accounts from '../resources/accounts.json';
import { ReportUtils } from '@core/utils/report-utils'; 

test.describe('Cart Page Tests', () => {
    var account = accounts.find(account => account.role === 'customer') || { username: '', password: '' };

    test.beforeEach('Navigate to the homepage', async ({ page, loginPage, homePage, cartPage }) => {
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

    test('Customer - Verify Checkout page is displayed after clicking on Proceed to Checkout button', { tag: "@cartpage" }, async ({ page, cartPage }) => {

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
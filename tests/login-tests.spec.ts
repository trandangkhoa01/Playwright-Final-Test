import test, { expect } from '@core/fixtures/all-fixtures';
import * as allure from "allure-js-commons";
import accounts from '../resources/accounts.json';
import { ReportUtils } from '@core/utils/report-utils';

test.describe('Login Tests - Customer Role', () => {
    var account = accounts.find(account => account.role === 'customer') || { username: '', password: '' };

    test.beforeEach('Navigate to Login Page and perform login', async ({ loginPage }) => {
        await allure.step('Step 1: Navigate to the login page', async () => {
            await loginPage.openUrl();
        });

        await allure.step('Step 2: Enter valid username and password', async () => {
            await loginPage.doLogin(account.username, account.password);
        });
    });

    test('CUSTOMER - Login successfully with valid username and password', { tag: [ "@login","@customer"] }, async ({ page }) => {
        await allure.step('Verify successful login', async () => {
            await ReportUtils.attachScreenshot("should see home page", page, async () => {
                await expect(page).toHaveURL('/home');
            });
        });
    });
});
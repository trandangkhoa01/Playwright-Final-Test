import test, { expect } from '@core/fixtures/all-fixtures';
import * as allure from "allure-js-commons";
import accounts from '../resources/accounts.json';

test.describe('Homepage Tests - Admin Role', () => {
    var account = accounts.find(account => account.role === 'admin') || { username: '', password: '' };

    test.beforeEach('Navigate to the homepage', async ({ homePage }) => {
        await allure.step('Step 1: Navigate to the homepage', async () => {
            await homePage.openUrl('/home');
        });
    });
});
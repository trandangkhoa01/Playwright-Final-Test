import test, { expect } from '@core/fixtures/all-fixtures';
import * as allure from "allure-js-commons";
import profileInformation from '../resources/profile-information.json';
import accounts from '../resources/accounts.json';
import { ReportUtils } from '@core/utils/report-utils';
import { ProfileApi } from '@api/profileApi';

test.describe('Profile Tests', () => {

    var newProfileInfo = { name: 'Dang Khoa' };
    var account = accounts.find(account => account.role === 'customer') || { username: '', password: '' };
    var currentProfileInfo = profileInformation.find(profile => profile.role === 'customer' ) || { name: ''};

    test.beforeEach('Navigate to the homepage', async ({ page, loginPage, homePage }) => {
        await allure.step('Step 1: Navigate to the login page', async () => {
            await loginPage.openUrl();
        });

        await allure.step('Step 2: Enter valid username and password', async () => {
            await loginPage.doLogin(account.username, account.password);
            
        });

        await allure.step('Step 3: Go to user profile page', async () => {
            await homePage.clickOnHeaderUsername();
            expect(page).toHaveURL('/profile');
        });
    });

    test('Customer - view profile', { tag: ["@viewProfile", "@customer"] }, async ({ page, profilePage }) => {

        await allure.step('Step 1: Verify profile page is displayed', async () => {
            expect(page).toHaveURL('/profile');
        });

        await allure.step('Step 2: Verify user profile information is displayed correctly', async () => {
            await ReportUtils.attachScreenshot("should see profile information", page, async () => {
                const fullnameInputValue = await profilePage.getFullnameInputValue();
                expect(fullnameInputValue).toBe(currentProfileInfo.name);
            });
        });
    });    

    test('Customer - update profile information', { tag: ["@updateProfile", "@customer"] }, async ({ page, profilePage, request }) => {
        
        await allure.step('Step 2: Update user fullname', async () => {
            await profilePage.updateFullname(newProfileInfo.name);
        });

        await allure.step('Step 3: Verify user profile information is updated successfully', async () => {
            await ReportUtils.attachScreenshot("should see updated profile information", page, async () => {
                const fullnameInputValue = await profilePage.getFullnameInputValue();
                expect(fullnameInputValue).toBe(newProfileInfo.name);
            });
        });

        await allure.step('Step 4: Revert user fullname to original value', async () => {
            const profileApi = new ProfileApi(request);

            await profileApi.updateProfile(currentProfileInfo.name);
        });
    });
});
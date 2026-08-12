import test, { expect } from '@core/fixtures/all-fixtures';
import * as allure from "allure-js-commons";
import profileInformation from '../resources/profile-information.json';
import { ReportUtils } from '@core/utils/report-utils';

test.describe('Profile Tests - Admin Role', () => {

    var currentProfileInfo = profileInformation.find(profile => profile.status === 'current') || { fullname: '', status: '' };
    var newProfileInfo = profileInformation.find(profile => profile.status === 'new') || { fullname: '', status: '' };

    test.beforeEach('Navigate to the login page', async ({ loginPage }) => {
        await allure.step('Step 1: Navigate to the login page', async () => {
            await loginPage.openUrl('/login');
        });
    });

    test('Admin - Update fullname', { tag: "@admin" }, async ({ page, profilePage, homePage }) => {
        await allure.step('Step 1: Go to user profile page', async () => {
            await homePage.clickOnHeaderUsername();
        });

        await allure.step('Step 2: Verify user profile page is displayed', async () => {
            await ReportUtils.attachScreenshot("should see profile page", page, async () => {
                await expect(page).toHaveURL('/profile');
            });
        });

        await allure.step('Step 3: Verify user profile information is displayed correctly', async () => {
            await ReportUtils.attachScreenshot("should see profile information", page, async () => {
                const usernameInputValue = await profilePage.getUserNameInputValue();
                expect(usernameInputValue).toBe('ate.user1');
            });
        });
    });    
});
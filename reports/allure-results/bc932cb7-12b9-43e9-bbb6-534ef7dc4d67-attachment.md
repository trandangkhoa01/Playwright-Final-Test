# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: profile-tests.spec.ts >> Profile Tests - Admin Role >> Customer - update profile information
- Location: tests\profile-tests.spec.ts:43:9

# Error details

```
TypeError: profilePage.updateFullname is not a function
```

# Page snapshot

```yaml
- generic [active] [ref=e1]: Loading...
```

# Test source

```ts
  1  | import test, { expect } from '@core/fixtures/all-fixtures';
  2  | import * as allure from "allure-js-commons";
  3  | import profileInformation from '../resources/profile-information.json';
  4  | import accounts from '../resources/accounts.json';
  5  | import { ReportUtils } from '@core/utils/report-utils';
  6  | 
  7  | test.describe('Profile Tests - Admin Role', () => {
  8  | 
  9  |     var account = accounts.find(account => account.role === 'customer') || { username: '', password: '' };
  10 |     var currentProfileInfo = profileInformation.find(profile => profile.role === 'customer' ) || { fullname: ''};
  11 |     var newProfileInfo = profileInformation.find(profile => profile.status === 'new') || { fullname: ''};
  12 | 
  13 |     test.beforeEach('Navigate to the homepage', async ({ loginPage}) => {
  14 |         await allure.step('Step 1: Navigate to the login page', async () => {
  15 |             await loginPage.openUrl();
  16 |         });
  17 | 
  18 |         await allure.step('Step 2: Enter valid username and password', async () => {
  19 |             await loginPage.doLogin(account.username, account.password);
  20 |             
  21 |         });
  22 |     });
  23 | 
  24 |     test('Customer - view profile', { tag: "@viewProfile" }, async ({ page, profilePage, homePage }) => {
  25 |         await allure.step('Step 1: Go to user profile page', async () => {
  26 |             await homePage.clickOnHeaderUsername();
  27 |         });
  28 | 
  29 |         await allure.step('Step 2: Verify user profile page is displayed', async () => {
  30 |             await ReportUtils.attachScreenshot("should see profile page", page, async () => {
  31 |                 await expect(page).toHaveURL('/profile');
  32 |             });
  33 |         });
  34 | 
  35 |         await allure.step('Step 3: Verify user profile information is displayed correctly', async () => {
  36 |             await ReportUtils.attachScreenshot("should see profile information", page, async () => {
  37 |                 const fullnameInputValue = await profilePage.getUserNameInputValue();
  38 |                 expect(fullnameInputValue).toBe(currentProfileInfo.fullname);
  39 |             });
  40 |         });
  41 |     });    
  42 | 
  43 |     test('Customer - update profile information', { tag: "@updateProfile" }, async ({ page, profilePage, homePage }) => {
  44 |         await allure.step('Step 1: Go to user profile page', async () => {
  45 |             await homePage.clickOnHeaderUsername();
  46 |             expect(page).toHaveURL('/profile');
  47 |         });
  48 | 
  49 |         await allure.step('Step 2: Update user fullname', async () => {
> 50 |             await profilePage.updateFullname(newProfileInfo.fullname);
     |                               ^ TypeError: profilePage.updateFullname is not a function
  51 |         });
  52 | 
  53 |         await allure.step('Step 3: Verify user profile information is updated successfully', async () => {
  54 |             await ReportUtils.attachScreenshot("should see updated profile information", page, async () => {
  55 |                 const fullnameInputValue = await profilePage.getUserNameInputValue();
  56 |                 expect(fullnameInputValue).toBe(newProfileInfo.fullname);
  57 |             });
  58 |         });
  59 |     });
  60 | });
```
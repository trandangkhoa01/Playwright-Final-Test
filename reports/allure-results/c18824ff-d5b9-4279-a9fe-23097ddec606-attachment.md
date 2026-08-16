# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: profile-tests.spec.ts >> Profile Tests - Admin Role >> Customer - view profile
- Location: tests\profile-tests.spec.ts:24:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Tran Dang Khoa"
Received: "Tran Dăng Khoa"
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e5]:
    - button "← Home" [ref=e6] [cursor=pointer]
    - heading "My Profile" [level=1] [ref=e7]
  - generic [ref=e8]:
    - generic [ref=e9]:
      - generic "Change Photo" [ref=e10] [cursor=pointer]:
        - generic [ref=e11]: 👤
        - generic [ref=e12]: 📷
      - paragraph [ref=e14]: JPG, PNG, GIF up to 5MB. Click to change.
    - generic [ref=e15]:
      - generic [ref=e16]: Username
      - textbox [ref=e17]: Danos
    - generic [ref=e18]:
      - generic [ref=e19]: Full Name
      - textbox "John Doe" [ref=e20]: Tran Dăng Khoa
    - button "Save Changes" [ref=e21] [cursor=pointer]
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
  37 |                 const usernameInputValue = await profilePage.getUserNameInputValue();
> 38 |                 expect(usernameInputValue).toBe(currentProfileInfo.fullname);
     |                                            ^ Error: expect(received).toBe(expected) // Object.is equality
  39 |             });
  40 |         });
  41 |     });    
  42 | });
```
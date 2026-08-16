# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hompage-tests.spec.ts >> Homepage Tests - Customer role >> CUSTOMER - Verify cart item count increase after adding product to cart successfully
- Location: tests\hompage-tests.spec.ts:28:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: 0
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - button "Switch to Tiếng Việt" [ref=e6] [cursor=pointer]: 🇺🇸
  - generic [ref=e7]:
    - generic [ref=e8]: 🛍️
    - heading "ShopVN" [level=1] [ref=e9]
  - heading "Login" [level=2] [ref=e10]
  - paragraph [ref=e11]: Login — ShopVN
  - generic [ref=e12]:
    - generic [ref=e13]:
      - generic [ref=e14]: Username
      - textbox "Username" [ref=e15]: admin
    - generic [ref=e16]:
      - generic [ref=e17]: Password
      - textbox "Password" [ref=e18]: password123
    - button "..." [disabled] [ref=e19]
  - paragraph [ref=e20]:
    - text: "Demo:"
    - strong [ref=e21]: admin
    - text: /
    - strong [ref=e22]: password123
  - paragraph [ref=e23]:
    - text: Don't have an account?
    - link "Register" [ref=e24] [cursor=pointer]:
      - /url: /register
```

# Test source

```ts
  1  | import test, { expect } from '@core/fixtures/all-fixtures';
  2  | import * as allure from "allure-js-commons";
  3  | import accounts from '../resources/accounts.json';
  4  | import products from '../resources/products.json';
  5  | import { ReportUtils } from '@core/utils/report-utils';
  6  | 
  7  | test.describe('Homepage Tests - Customer role', () => {
  8  |     var account = accounts.find(account => account.role === 'admin') || { username: '', password: '' };
  9  |     var product = products.find(product => product.action === 'add') ||  {productname: ''};
  10 | 
  11 |     test.beforeEach('Navigate to the homepage', async ({ loginPage}) => {
  12 |         await allure.step('Step 1: Navigate to the login page', async () => {
  13 |             await loginPage.openUrl();
  14 |         });
  15 | 
  16 |         await allure.step('Step 2: Enter valid username and password', async () => {
  17 |             await loginPage.doLogin(account.username, account.password);
  18 |             
  19 |         });
  20 |     });
  21 | 
  22 |     test('CUSTOMER - Verify homepage is displayed after login', { tag: "@customer" }, async ({ page }) => {
  23 |         await allure.step('Verify successful login and homepage is displayed', async () => {
  24 |             await expect(page).toHaveURL('/home');
  25 |         });
  26 |     });
  27 | 
  28 |     test('CUSTOMER - Verify cart item count increase after adding product to cart successfully', { tag: "@addToCart" }, async ({ homePage }) => {
  29 |         var currentCartCount = 0;
  30 |         await allure.step('Step 1: Get current cart item count', async () => {
  31 |             currentCartCount = await homePage.getCartItemCount();
  32 |         });
  33 | 
  34 |         await allure.step('Step 2: Add product to cart', async () => {
  35 |             await homePage.addProductToCartByName(product.productname);
  36 |         });
  37 | 
  38 |         await allure.step('Step 3: Verify cart item count is incremented', async () => {
  39 |             await ReportUtils.attachScreenshot("Verify cart item count incremented", homePage.page, async () => {
  40 |                 const newCartCount = await homePage.getCartItemCount();
> 41 |                 expect(newCartCount).toBe(currentCartCount + 1);
     |                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  42 |             });
  43 |         });
  44 |     });
  45 | 
  46 |     test('CUSTOMER - Verify the selected product is displayed in the cart', { tag: "@viewCart" }, async ({ page, homePage, cartPage }) => {
  47 |         await allure.step('Step 1: Go to cart page', async () => {
  48 |             await homePage.clickOnHeaderCartIcon();
  49 |         });
  50 | 
  51 |         await allure.step('Step 2: Verify the cart page is displayed', async () => {
  52 |             await expect(page).toHaveURL('/cart');
  53 |         });
  54 | 
  55 |         await allure.step('Step 3: Verify the selected product is displayed in the cart', async () => { 
  56 |             await ReportUtils.attachScreenshot("Verify product in cart", page, async () => {
  57 |                 const isProductInCart = await cartPage.isProductInCart(product.productname);
  58 |                 expect(isProductInCart).toBe(true);
  59 |             });
  60 |         });
  61 |     });
  62 | });
```
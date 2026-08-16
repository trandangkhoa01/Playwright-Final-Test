# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hompage-tests.spec.ts >> Homepage Tests - Customer role >> CUSTOMER - Verify the selected product is displayed in the cart
- Location: tests\hompage-tests.spec.ts:48:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - button "← Continue Shopping" [ref=e6] [cursor=pointer]
      - generic [ref=e7]:
        - generic [ref=e8]: 🛍️
        - generic [ref=e9]: ShopVN
  - main [ref=e10]:
    - heading "Your Cart (0)" [level=1] [ref=e11]
    - generic [ref=e12]:
      - generic [ref=e13]: 🛒
      - paragraph [ref=e14]: Your cart is empty
      - button "Shop Now" [ref=e15] [cursor=pointer]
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
  8  |     var account = accounts.find(account => account.role === 'customer') || { username: '', password: '' };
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
  31 |             await ReportUtils.attachScreenshot("Current cart item count", homePage.page, async () => {
  32 |                 currentCartCount = await homePage.getCartItemCount();
  33 |             });
  34 |         });
  35 | 
  36 |         await allure.step('Step 2: Add product to cart', async () => {
  37 |             await homePage.addproductToCardByName(product.productname);
  38 |         });
  39 | 
  40 |         await allure.step('Step 3: Verify cart item count is incremented', async () => {
  41 |             await ReportUtils.attachScreenshot("Verify cart item count incremented", homePage.page, async () => {
  42 |                 const newCartCount = await homePage.getCartItemCount();
  43 |                 expect(newCartCount).toBe(currentCartCount + 1);
  44 |             });
  45 |         });
  46 |     });
  47 | 
  48 |     test('CUSTOMER - Verify the selected product is displayed in the cart', { tag: "@addToCart" }, async ({ page, homePage, cartPage }) => {
  49 |         await allure.step('Step 1: Go to cart page', async () => {
  50 |             await homePage.clickOnHeaderCartIcon();
  51 |         });
  52 | 
  53 |         await allure.step('Step 2: Verify the cart page is displayed', async () => {
  54 |             await expect(page).toHaveURL('/cart');
  55 |         });
  56 | 
  57 |         await allure.step('Step 3: Verify the selected product is displayed in the cart', async () => { 
  58 |             await ReportUtils.attachScreenshot("Verify product in cart", page, async () => {
  59 |                 const isProductInCart = await cartPage.isProductInCart(product.productname);
> 60 |                 expect(isProductInCart).toBe(true);
     |                                         ^ Error: expect(received).toBe(expected) // Object.is equality
  61 |             });
  62 |         });
  63 |     });
  64 | });
```
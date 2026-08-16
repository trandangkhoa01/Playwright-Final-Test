# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hompage-tests.spec.ts >> Homepage Tests - Customer role >> CUSTOMER - Verify cart item count increase after adding product to cart successfully
- Location: tests\hompage-tests.spec.ts:26:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: 0
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]: 🛍️
        - generic [ref=e8]: ShopVN
      - generic [ref=e9]:
        - link "👤 Hello, Dang Khoa" [ref=e10] [cursor=pointer]:
          - /url: /profile
          - generic [ref=e11]: 👤
          - generic [ref=e12]:
            - text: Hello,
            - strong [ref=e13]: Dang Khoa
        - button "📦 Orders" [ref=e14] [cursor=pointer]
        - button "🛒" [ref=e15] [cursor=pointer]
        - button "Logout" [ref=e16] [cursor=pointer]
        - button "Switch to Tiếng Việt" [ref=e17] [cursor=pointer]: 🇺🇸
  - generic [ref=e19]:
    - heading "Shop to your heart's content 🎉" [level=1] [ref=e20]
    - paragraph [ref=e21]: Thousands of genuine products, nationwide delivery
    - button "Explore Now" [ref=e22] [cursor=pointer]
  - main [ref=e23]:
    - heading "Featured Products" [level=2] [ref=e24]
    - paragraph [ref=e25]: Loading products...
  - contentinfo [ref=e26]:
    - paragraph [ref=e27]: © 2024 ShopVN. All rights reserved.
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
  20 | 
  21 |         await allure.step('Step 3: Verify successful login and homepage is displayed', async () => {
  22 |             await expect(loginPage.page).toHaveURL('/home');
  23 |         });
  24 |     });
  25 | 
  26 |     test('CUSTOMER - Verify cart item count increase after adding product to cart successfully', { tag: "@addToCart" }, async ({ page, homePage, cartPage }) => {
  27 |         var currentCartCount = 0;
  28 | 
  29 |         await allure.step('Step 1: Get current cart item count', async () => {
  30 |             currentCartCount = await homePage.getCartItemCount();
  31 |         });
  32 | 
  33 |         await allure.step('Step 2: Add product to cart', async () => {
  34 |             await homePage.addProductToCartByName(product.productname); 
  35 |         });
  36 | 
  37 |         await allure.step('Step 3: Verify cart item count is incremented', async () => {
  38 |             await ReportUtils.attachScreenshot("Verify cart item count incremented", homePage.page, async () => {
  39 |                 const newCartCount = await homePage.getCartItemCount();
> 40 |                 expect(newCartCount).toBe(currentCartCount + 1);
     |                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  41 |             });
  42 |         });
  43 | 
  44 |        await allure.step('Step 4: Go to cart page', async () => {
  45 |             await homePage.clickOnHeaderCartIcon();
  46 |         });
  47 | 
  48 |         await allure.step('Step 5: Verify the cart page is displayed', async () => {
  49 |             await expect(page).toHaveURL('/cart');
  50 |         });
  51 | 
  52 |         await allure.step('Step 6: Verify the selected product is displayed in the cart', async () => { 
  53 |             await ReportUtils.attachScreenshot("Verify product in cart", page, async () => {
  54 |                 const isProductInCart = await cartPage.isProductInCart(product.productname);
  55 |                 expect(isProductInCart).toBe(true);
  56 |             });
  57 |         });
  58 | 
  59 |     });
  60 | 
  61 |     test('CUSTOMER - Verify the selected product is displayed in the cart', { tag: "@viewCart" }, async ({ page, homePage, cartPage }) => {
  62 |         await allure.step('Step 1: Go to cart page', async () => {
  63 |             await homePage.clickOnHeaderCartIcon();
  64 |         });
  65 | 
  66 |         await allure.step('Step 2: Verify the cart page is displayed', async () => {
  67 |             await expect(page).toHaveURL('/cart');
  68 |         });
  69 | 
  70 |         await allure.step('Step 3: Verify the selected product is displayed in the cart', async () => { 
  71 |             await ReportUtils.attachScreenshot("Verify product in cart", page, async () => {
  72 |                 const isProductInCart = await cartPage.isProductInCart(product.productname);
  73 |                 expect(isProductInCart).toBe(true);
  74 |             });
  75 |         });
  76 |     });
  77 | });
```
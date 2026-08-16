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
        - link "👤 Hello, Meo meo" [ref=e10] [cursor=pointer]:
          - /url: /profile
          - generic [ref=e11]: 👤
          - generic [ref=e12]:
            - text: Hello,
            - strong [ref=e13]: Meo meo
        - button "⚙️ Manage Products" [ref=e14] [cursor=pointer]
        - button "👥 Manage Users" [ref=e15] [cursor=pointer]
        - button "📦 Orders" [ref=e16] [cursor=pointer]
        - button "🛒" [ref=e17] [cursor=pointer]
        - button "Logout" [ref=e18] [cursor=pointer]
        - button "Switch to Tiếng Việt" [ref=e19] [cursor=pointer]: 🇺🇸
  - generic [ref=e21]:
    - heading "Shop to your heart's content 🎉" [level=1] [ref=e22]
    - paragraph [ref=e23]: Thousands of genuine products, nationwide delivery
    - button "Explore Now" [ref=e24] [cursor=pointer]
  - main [ref=e25]:
    - heading "Featured Products" [level=2] [ref=e26]
    - generic [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e29]: 👕
        - generic [ref=e30]: Mới
        - heading "Áo thun nam" [level=3] [ref=e31]
        - paragraph [ref=e32]: 199.000đ
        - button "Add to Cart 🛒" [ref=e33] [cursor=pointer]
      - generic [ref=e34]:
        - generic [ref=e35]: 👟
        - generic [ref=e36]: Hot
        - heading "Giày sneaker" [level=3] [ref=e37]
        - paragraph [ref=e38]: 599.000đ
        - button "Add to Cart 🛒" [ref=e39] [cursor=pointer]
      - generic [ref=e40]:
        - generic [ref=e41]: 👜
        - generic [ref=e42]: Sale
        - heading "Túi xách nữ" [level=3] [ref=e43]
        - paragraph [ref=e44]: 349.000đ
        - button "Add to Cart 🛒" [ref=e45] [cursor=pointer]
      - generic [ref=e46]:
        - generic [ref=e47]: ⌚
        - generic [ref=e48]: Mới
        - heading "Đồng hồ thời trang" [level=3] [ref=e49]
        - paragraph [ref=e50]: 899.000đ
        - button "Add to Cart 🛒" [ref=e51] [cursor=pointer]
      - generic [ref=e52]:
        - generic [ref=e53]: 🕶️
        - generic [ref=e54]: Hot
        - heading "Kính mát" [level=3] [ref=e55]
        - paragraph [ref=e56]: 249.000đ
        - button "Add to Cart 🛒" [ref=e57] [cursor=pointer]
      - generic [ref=e58]:
        - generic [ref=e59]: 👖
        - generic [ref=e60]: Sale
        - heading "Quần jeans" [level=3] [ref=e61]
        - paragraph [ref=e62]: 459.000đ
        - button "Add to Cart 🛒" [ref=e63] [cursor=pointer]
  - contentinfo [ref=e64]:
    - paragraph [ref=e65]: © 2024 ShopVN. All rights reserved.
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
  20 | 
  21 |         await allure.step('Step 3: Verify successful login and homepage is displayed', async () => {
  22 |             await expect(loginPage.page).toHaveURL('/home');
  23 |         });
  24 |     });
  25 | 
  26 |     test('CUSTOMER - Verify cart item count increase after adding product to cart successfully', { tag: "@addToCart" }, async ({ homePage }) => {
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
  43 |     });
  44 | 
  45 |     test('CUSTOMER - Verify the selected product is displayed in the cart', { tag: "@viewCart" }, async ({ page, homePage, cartPage }) => {
  46 |         await allure.step('Step 1: Go to cart page', async () => {
  47 |             await homePage.clickOnHeaderCartIcon();
  48 |         });
  49 | 
  50 |         await allure.step('Step 2: Verify the cart page is displayed', async () => {
  51 |             await expect(page).toHaveURL('/cart');
  52 |         });
  53 | 
  54 |         await allure.step('Step 3: Verify the selected product is displayed in the cart', async () => { 
  55 |             await ReportUtils.attachScreenshot("Verify product in cart", page, async () => {
  56 |                 const isProductInCart = await cartPage.isProductInCart(product.productname);
  57 |                 expect(isProductInCart).toBe(true);
  58 |             });
  59 |         });
  60 |     });
  61 | });
```
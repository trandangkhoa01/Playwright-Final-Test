# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hompage-tests.spec.ts >> Homepage Tests - Admin Role >> ADMIN - Verify cart item count increase after adding product to cart successfully
- Location: tests\hompage-tests.spec.ts:27:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('button.cart-btn').locator('span.cart-badge')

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
        - link "👤 Hello, Admin User update" [ref=e10] [cursor=pointer]:
          - /url: /profile
          - generic [ref=e11]: 👤
          - generic [ref=e12]:
            - text: Hello,
            - strong [ref=e13]: Admin User update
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
  1  | import {expect, type Locator, type Page} from '@playwright/test';
  2  | 
  3  | export class BasePage {
  4  |   readonly page: Page;
  5  |   constructor(page: Page) {
  6  |     this.page = page;
  7  |     } 
  8  | 
  9  |     async openUrl(path: string ="") {
  10 |         await this.page.goto(path);
  11 |     }
  12 | 
  13 |     async enterText(element: Locator, text: string) {
  14 |         await element.clear();
  15 |         await element.fill(text);
  16 |     }
  17 | 
  18 |     async typeText(element: Locator, text: string, delay: number = 100) {
  19 |         await element.pressSequentially(text, { delay });
  20 |     }
  21 | 
  22 |     async clickOnElement(element: Locator) {
  23 |         await element.click();
  24 |     }
  25 | 
  26 |     async getContent(element: Locator){
  27 |         return await element.textContent();
  28 |     }
  29 | 
  30 |     async getInputValue(element: Locator,){
  31 |         return await element.inputValue();
  32 |     }
  33 | 
  34 |     async hoverOnElement(element: string)   {
  35 |         await this.page.hover(element);
  36 |     }
  37 | 
  38 |     async waitForElementToBeVisible(element: Locator, timeout: number = 5000, message?:string) {
  39 |         await expect(element,message).toBeVisible({ timeout });
  40 |     }
  41 | 
  42 |     async waitForElementToBeHidden(element: Locator, timeout: number = 5000, message?:string) {
  43 |         await expect(element,message).toBeHidden({ timeout });
  44 |     }
  45 | 
  46 |     async waitForPageLoad(loadState?: 'networkidle' | 'load' | 'domcontentloaded') {
  47 |         return await this.page.waitForLoadState(loadState);
  48 |     }
  49 | 
  50 |     async getText(element: Locator) {
> 51 |         const text = await element.innerText();
     |                                    ^ Error: locator.innerText: Test timeout of 30000ms exceeded.
  52 |         return text;        
  53 |     }
  54 | 
  55 |     async countElements(element: Locator) : Promise<number> {
  56 |         return await element.count();
  57 |     }
  58 | 
  59 |     async verifyLoginSuccess() {
  60 |         await expect(this.page).not.toHaveURL(/login/i);
  61 |     }
  62 | }
```
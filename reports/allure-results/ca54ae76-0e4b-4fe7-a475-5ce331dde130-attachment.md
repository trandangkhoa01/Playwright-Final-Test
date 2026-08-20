# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart-tests.spec.ts >> Cart Page Tests >> Customer - Verify Checkout page is displayed after clicking on Proceed to Checkout button
- Location: tests\cart-tests.spec.ts:25:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('button.checkout-btn')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('button.checkout-btn')

```

```yaml
- banner:
  - button "← Continue Shopping"
  - text: 🛍️ ShopVN
- main:
  - heading "Your Cart (0)" [level=1]
  - text: 🛒
  - paragraph: Your cart is empty
  - button "Shop Now"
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
> 39 |         await expect(element,message).toBeVisible({ timeout });
     |                                       ^ Error: expect(locator).toBeVisible() failed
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
  51 |         const text = await element.innerText();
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
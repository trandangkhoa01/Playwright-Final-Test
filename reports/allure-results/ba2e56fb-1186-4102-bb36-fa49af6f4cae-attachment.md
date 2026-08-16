# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hompage-tests.spec.ts >> Homepage Tests - Customer Role >> ADMIN - Verify the selected product is displayed in the cart
- Location: tests\hompage-tests.spec.ts:47:9

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.clear: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('id=username')
    - locator resolved to <input value="" type="text" id="username" placeholder="Username" autocomplete="username" data-testid="login-username"/>
    - fill("")
  - attempting fill action
    - waiting for element to be visible, enabled and editable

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
      - textbox "Username" [ref=e15]
    - generic [ref=e16]:
      - generic [ref=e17]: Password
      - textbox "Password" [ref=e18]
    - button "Login" [ref=e19] [cursor=pointer]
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
> 14 |         await element.clear();
     |                       ^ Error: locator.clear: Test timeout of 30000ms exceeded.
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
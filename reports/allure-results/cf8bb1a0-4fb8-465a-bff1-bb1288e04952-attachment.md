# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login-tests.spec.ts >> Login Tests - Admin Role >> Admin - Login successfully with valid username and password
- Location: tests\login-tests.spec.ts:15:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#login-button')

```

# Page snapshot

```yaml
- generic [ref=f1e4]:
  - button "Switch to Tiếng Việt" [ref=f1e6] [cursor=pointer]: 🇺🇸
  - generic [ref=f1e7]:
    - generic [ref=f1e8]: 🛍️
    - heading "ShopVN" [level=1] [ref=f1e9]
  - heading "Login" [level=2] [ref=f1e10]
  - paragraph [ref=f1e11]: Login — ShopVN
  - generic [ref=f1e12]:
    - generic [ref=f1e13]:
      - generic [ref=f1e14]: Username
      - textbox "Username" [ref=f1e15]: admin
    - generic [ref=f1e16]:
      - generic [ref=f1e17]: Password
      - textbox "Password" [active] [ref=f1e18]: password123
    - button "Login" [ref=f1e19] [cursor=pointer]
  - paragraph [ref=f1e20]:
    - text: "Demo:"
    - strong [ref=f1e21]: admin
    - text: /
    - strong [ref=f1e22]: password123
  - paragraph [ref=f1e23]:
    - text: Don't have an account?
    - link "Register" [ref=f1e24] [cursor=pointer]:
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
  14 |         await element.clear();
  15 |         await element.fill(text);
  16 |     }
  17 | 
  18 |     async typeText(element: Locator, text: string, delay: number = 100) {
  19 |         await element.pressSequentially(text, { delay });
  20 |     }
  21 | 
  22 |     async clickElement(element: Locator) {
> 23 |         await element.click();
     |                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
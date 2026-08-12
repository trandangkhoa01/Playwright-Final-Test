import {expect, type Locator, type Page} from '@playwright/test';

export class BasePage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
    } 

    async openUrl(path: string ="") {
        await this.page.goto(path);
    }

    async enterText(element: Locator, text: string) {
        await element.clear();
        await element.fill(text);
    }

    async typeText(element: Locator, text: string, delay: number = 100) {
        await element.pressSequentially(text, { delay });
    }

    async clickOnElement(element: Locator) {
        await element.click();
    }

    async getContent(element: Locator){
        return await element.textContent();
    }

    async getInputValue(element: Locator,){
        return await element.inputValue();
    }

    async hoverOnElement(element: string)   {
        await this.page.hover(element);
    }

    async waitForElementToBeVisible(element: Locator, timeout: number = 5000, message?:string) {
        await expect(element,message).toBeVisible({ timeout });
    }

    async waitForElementToBeHidden(element: Locator, timeout: number = 5000, message?:string) {
        await expect(element,message).toBeHidden({ timeout });
    }

    async waitForPageLoad(loadState?: 'networkidle' | 'load' | 'domcontentloaded') {
        return await this.page.waitForLoadState(loadState);
    }

    async getText(element: Locator) {
        const text = await element.innerText();
        return text;        
    }

    async countElements(element: Locator) : Promise<number> {
        return await element.count();
    }

    async verifyLoginSuccess() {
        await expect(this.page).not.toHaveURL(/login/i);
    }
}
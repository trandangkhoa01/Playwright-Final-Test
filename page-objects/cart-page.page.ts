import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    private readonly cartItemGridSection = this.page.locator('div.cart-items');
    private readonly cartItemCards = this.cartItemGridSection.locator('div.cart-item');
    private readonly cartItemTitle = this.cartItemCards.locator('h3.item-name');
    private readonly checkoutButton = this.page.locator('button.checkout-btn');

    async getCartItemCardsCount(): Promise<number> {
        await this.waitForElementToBeVisible(this.cartItemGridSection);
        return await this.countElements(this.cartItemCards);
    }   

    async isProductInCart(productName: string): Promise<boolean> {
        const cartItemCount = await this.getCartItemCardsCount();   
        for (let i = 0; i < cartItemCount; i++) {
            const title = await this.cartItemTitle.nth(i).innerText();
            if (title === productName) {
                return true;
            }
        }
        return false;
    }

    async clickOnCheckoutButton() {
        await this.waitForElementToBeVisible(this.checkoutButton);
        await this.clickOnElement(this.checkoutButton);
    }   
}
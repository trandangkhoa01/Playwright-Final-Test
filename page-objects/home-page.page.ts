import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    private readonly productGridSection = this.page.locator('div.product-grid');
    private readonly productCards = this.productGridSection.locator('div.product-card');
    private readonly productCardTitle = this.productCards.locator('h3.product-name');
    private readonly productCardAddToCartButton = this.productCards.locator('button.add-to-cart');
    private readonly headerUsername = this.page.getByTestId('header-username');
    private readonly headerCartIcon = this.page.locator('button.cart-btn');
    private readonly cartItemCount = this.headerCartIcon.locator('span.cart-badge');

    async clickOnHeaderUsername() {
        await this.clickOnElement(this.headerUsername);
    }

    async clickOnHeaderCartIcon() {
        await this.clickOnElement(this.headerCartIcon);
    }

    async getProductCardsCount(): Promise<number> {
        await this.waitForElementToBeVisible(this.productGridSection);
        return await this.countElements(this.productCards);
    }

    async getCartItemCount(): Promise<number> {
        if (await this.cartItemCount.count() === 0) {
            return 0;
        }

        const countText = await this.getText(this.cartItemCount);
        return parseInt(countText) || 0;
    }

    async addProductToCartByName(productName: string) {
        const productCount = await this.getProductCardsCount();
        for (let i = 0; i < productCount; i++) {
            const title = await this.productCardTitle.nth(i).innerText();
            if (title === productName) {
                await this.clickOnElement(this.productCardAddToCartButton.nth(i));
                break;
            }
        }
    }
}

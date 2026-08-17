import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }
    
    private readonly fullNameInput = this.page.getByTestId('checkout-name');
    private readonly deliveryAddressInput = this.page.getByTestId('checkout-address');
    private readonly phoneNumberInput = this.page.getByTestId('checkout-phone');
    private readonly paymentmethodSelect = this.page.locator('input[name="paymentMethod"]');
    private readonly placeOrderButton = this.page.getByTestId('checkout-submit');
    private readonly checkoutSuccessForm = this.page.locator('div.checkout-success');

    async getPaymentMethodCount(): Promise<number> {
        return await this.countElements(this.paymentmethodSelect);
    }
    
    async fillFullname(fullName: string) {
        await this.waitForElementToBeVisible(this.fullNameInput);
        await this.fullNameInput.fill(fullName);
    }

    async fillDeliveryAddress(address: string) {
        await this.waitForElementToBeVisible(this.deliveryAddressInput);
        await this.deliveryAddressInput.fill(address);
    }

    async fillPhoneNumber(phoneNumber: string) {
        await this.waitForElementToBeVisible(this.phoneNumberInput);
        await this.phoneNumberInput.fill(phoneNumber);
    }

    async selectPaymentMethod(method: string) {
        const paymentMethodCount = await this.getPaymentMethodCount();
        for (let i = 0; i < paymentMethodCount; i++) {
            const methodValue = await this.paymentmethodSelect.nth(i).getAttribute('value');
            if (methodValue === method) {
                await this.clickOnElement(this.paymentmethodSelect.nth(i));
                break;
            }
        }   
    }

    async clickPlaceOrderButton() {
        await this.waitForElementToBeVisible(this.placeOrderButton);
        await this.placeOrderButton.click();
    }

    async doCheckout(fullName: string, address: string, phoneNumber: string, paymentMethod: string) {
        await this.fillFullname(fullName);
        await this.fillDeliveryAddress(address);
        await this.fillPhoneNumber(phoneNumber);
        await this.selectPaymentMethod(paymentMethod);
        await this.clickPlaceOrderButton();
    }

    async isCheckoutSuccessFormVisible(): Promise<boolean> {
        await this.waitForElementToBeVisible(this.checkoutSuccessForm);
        return await this.checkoutSuccessForm.isVisible();
    }
}
import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class ProfilePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    private readonly fullnameInput = this.page.getByTestId('profile-name');
    private readonly saveButton = this.page.getByTestId('profile-save');

    async fillFullname(fullName: string){
        await this.enterText(this.fullnameInput, fullName);
    }

    async clickOnSaveButton(){
        await this.clickOnElement(this.saveButton);
    }

    async getFullnameInputValue(): Promise<string> {
        return await this.getInputValue(this.fullnameInput);
    }

    async updateFullname(fullName: string) {
        await this.fillFullname(fullName);
        await this.clickOnSaveButton();
    }   
}
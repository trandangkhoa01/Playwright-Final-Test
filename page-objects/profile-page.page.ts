import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class ProfilePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    private readonly userNameInput = this.page.getByTestId('profile-name');
    private readonly saveButton = this.page.getByTestId('profile-save');

    async fillUserName(userName: string){
        await this.enterText(this.userNameInput, userName);
    }

    async clickSave(){
        await this.clickOnElement(this.saveButton);
    }

    async getUserNameInputValue(): Promise<string> {
        return await this.getInputValue(this.userNameInput);
    }

    async updateUserName(userName: string) {
        await this.fillUserName(userName);
        await this.clickSave();
    }   
}
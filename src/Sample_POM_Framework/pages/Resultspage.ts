
import { Locator, Page } from "@playwright/test";

export class Resultspage {

    readonly page: Page;
    readonly Reqlink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.Reqlink = page.getByRole('link', {name:'Playwright by Testers Talk'}).first();
    }

    async clickOnPlayListLink() {
        await this.Reqlink.click();
       
    }

};
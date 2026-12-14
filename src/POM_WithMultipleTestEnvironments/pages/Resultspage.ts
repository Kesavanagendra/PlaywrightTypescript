
import { Locator, Page } from "@playwright/test";

export class Resultspage {

    readonly page: Page;
    // readonly Reqlink: Locator;

    constructor(page: Page) {
        this.page = page;
        // this.Reqlink = page.getByRole('link', {name:'Playwright by Testers Talk YouTube'}).first();
    }

    async clickOnPlayListLink(link : string) {
        await this.page.getByRole('link', {name:link}).first().click();
        // await this.Reqlink.click();
       
    }

};
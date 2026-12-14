
import { expect, Locator, Page } from "@playwright/test";

export class Playlistpage{

    readonly page : Page;
    

    constructor(page : Page){

        this.page = page;
    }

    async expectedTitile(title : string){
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page).toHaveTitle(title);
    }
};
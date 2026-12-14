import { Locator, Page } from '@playwright/test';

export class Homepage{

    readonly page: Page;
    readonly searchbox: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchbox = page.locator('.gLFyf');
    }

    async baseurl(){
        await this.page.goto(`${process.env.POMtest1_GOOGLE_URL}`);
    };

    
    async navigateTo(Keyword:string) {
        await this.searchbox.click();
        await this.searchbox.fill(Keyword);
        await this.searchbox.press('Enter');
    };
};
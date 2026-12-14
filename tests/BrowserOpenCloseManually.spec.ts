import {test , expect} from '@playwright/test'
// import { chromium } from 'playwright'
/*test('Manually written code for openning the Browser', async() => {

    const browser = await chromium.launch({ headless : false});

    //const window = await browser.newContext();
    //const page = await window.newPage();
    // ---------------- or ---------------------------------
    const page = await browser.newPage();

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Left click from mouse
    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();

    await browser.close();
    
});*/
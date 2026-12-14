import { test, expect } from '@playwright/test'
import { Agent } from 'node:http';
import { promiseHooks } from 'node:v8';
/*
test('To open Multiple Browsers', async ({ page, browser }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');


    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();
    await page.waitForLoadState();

    // Opens in new browser window.
    const context = await browser.newContext();
    const page2 = await context.newPage();
    await page2.goto('https://github.com/login');

    await expect(page2).toHaveTitle('Sign in to GitHub · GitHub');

    await page2.waitForLoadState();
    let title = await page2.title();
    console.log(title);

});*/


/*
test('To open Multiple tabs in Browser', async ({ page, browser }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');


    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();
    await page.waitForLoadState();

    // Opens in second browser window.
    const context = await browser.newContext();
    const page2 = await context.newPage();
    await page2.goto('https://github.com/login');

    await expect(page2).toHaveTitle('Sign in to GitHub · GitHub');

    await page2.waitForLoadState();
    let title = await page2.title();
    console.log(title);

    // creates new tab in second browser window
    const page3 = await context.newPage();
    await page3.goto('https://www.youtube.com/')

    await page3.waitForLoadState();
    let YT_title = await page3.title();
    console.log(YT_title);

   // to jump to the req tab
    const context1 = page2.context(); // to get the page context
    const pages = context1.pages();  // to get all the opened tabs/pages

    console.log(pages.length);  // to get the tabs count
    
    const sec_tab = pages[0];  // to focus on the tab. starts index from '0' based.
    context1.waitForEvent('page') // just to wait to load the page
    sec_tab.bringToFront();  // to bring the focus tab to front.

});
*/


/*
test('Opens new tab after click link and focus on req tab to perform actions', async ({ page }) => {

    // await page.setViewportSize({width:1920 , height:1080});
    await page.goto('https://www.google.com/');

    await page.goto('https://www.google.com/search?q=Playwright+by+testers+talk&sca_esv=4ae20d8bd47daad1&source=hp&ei=zJO5aYbFGrCY4-EPqN-r2A0&iflsig=AFdpzrgAAAAAabmh3PjRSWi6QEDztu2KrShI42_g9zp4&ved=0ahUKEwiG2-j7vqeTAxUwzDgGHajvCtsQ4dUDCBY&uact=5&oq=Playwright+by+testers+talk&gs_lp=Egdnd3Mtd2l6IhpQbGF5d3JpZ2h0IGJ5IHRlc3RlcnMgdGFsa0j4OFAAWN4ycAB4AJABAJgBnwKgAY8hqgEGMC4yMS41uAEDyAEA-AEBmAISoAKYF8ICCxAAGIAEGLEDGIMBwgIOEAAYgAQYsQMYgwEYigXCAggQABiABBixA8ICBRAAGIAEwgILEC4YgAQYsQMYgwHCAgUQLhiABMICCxAAGIAEGJIDGIoFwgIIEAAYgAQYyQPCAggQABgWGAoYHsICBhAAGBYYHsICCBAAGIAEGKIEwgIFEAAY7wXCAgsQABiABBiGAxiKBZgDAJIHBjAuMTUuM6AH13CyBwYwLjE1LjO4B5gXwgcGMi0xNC40yAd4gAgA&sclient=gws-wiz');



    // After clicking, It will opens in new tab, Here there is connection between tabs as here its opening one tab from other tab
    // to focus and to perform actions on that new tab we need to use below one await promise.all([])
    const context = page.context();

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        await page.getByRole('link', { name: 'Playwright by Testers Talk' }).first().click({ button: 'middle' })
    ]);

    await newPage.bringToFront();
    await newPage.waitForLoadState();
    await newPage.getByPlaceholder('Search', { exact: true }).click();
    await newPage.getByPlaceholder('Search', { exact: true }).fill('Tutorial');


    // Here again I'm pointing to first tab from second tab, just to click link to open on another new tab..
    // This time not performing any actions on newly opened tab. just focusing.. if want we can perfoem actions also
    const pages = context.pages();
    let firstTab = pages[0];  // Here pages means tab
    await firstTab.bringToFront();

    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        await page.locator('.zReHs').filter({ has: page.getByText('Testers Talk', { exact: true }) }).click({ button: 'middle' })
    ]);
    await newTab.bringToFront();

});*/



/*
test('Opens new tab after click link To focus on req tab', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.goto('https://www.redbus.com/');

    // ------It listens for all network responses as they happen.Every time the page makes an HTTP request (XHR, fetch, image, script, etc.), the callback runs with res.
    // page.on('request', r => console.log('➡️', r.url())); 

    //-------------------------or------------------------------------------//

    // page.on('response', res => {
    //     if (res.url().includes('/SolarSearch')) {
    //         console.log('✅ RESPONSE:', res.url(), res.status());
    //     }
    // });

    const src = await page.locator('#src');
    await src.clear();
    await src.click();
    // await src.fill('Hyd');
    await page.keyboard.type('Hyd', { delay: 150 });  // It will types the keys as Keyboard actios


    //--- This Promise will resolve only when a network response occurs that matches the condition of API call-------------
    // const responsePromise = page.waitForResponse(resp =>
    //     resp.url().includes('SolarSearch')
    // );
    
    // await src.pressSequentially('Hyderabad', {delay : 100});   // type the keys one after one as human

    // ---- This pauses execution until the matching response is received
    // await responsePromise;

    const suggestions1 = page.locator("[class='autoFill autosuggest-ul rdc-src']");
    await suggestions1.waitFor();
    await page.locator("[class='autoFill autosuggest-ul rdc-src']").filter({hasText : 'Hyderabad'}).first().click();



    const dest = await page.locator('#dest');
    await dest.clear();
    await dest.click();
    await dest.fill('London');
    const suggestions2 = await page.locator("[class='autoFill autosuggest-ul rdc-dest']");
    await suggestions2.waitFor();
    await page.locator("[class='autoFill autosuggest-ul rdc-dest']").filter({hasText : 'Pulai Chondong, Kelantan, Malaysia'}).click();


    await page.locator('#onward_cal').click();

    while (true) {
        let month = await page.locator("[class='DayNavigator__IconBlock-sc-1tlckkc-2 eTppvw']").nth(1).innerText();
        if (month === "October 2026") {
            await page.getByText('30', { exact: true }).nth(1).click();
            break;
        }
        await page.locator("//div[@id='next']").click();
    }


    await page.locator('#search_butn').waitFor({state:'attached'});
    await page.waitForTimeout(2000);

    // await page.locator('#search_butn').click({force:true});    // to click the elemet forcelly
    // console.log(await page.locator('#search_butn').click({trial:true}));   // Debug point - just to check the target is visibled, enabled, attached etc
    
    const btn = await page.locator('#search_butn');
    await btn.scrollIntoViewIfNeeded();
    await btn.click({button:'left' , delay : 1000});
    
    await page.waitForSelector("//button[@aria-label='Account']"); // just to whether confirm req page loaded after perform action

   const context = page.context();   
   // It will open data in new tab so using promise.all methods.
    const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByText('Bookings').click()
    ]);

    await newpage.getByRole('link', { name: 'Login now' }).click();

});*/




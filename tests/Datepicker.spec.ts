import { test, expect } from '@playwright/test';

test('Date picking from calendar', async ({ page }) => {

    await page.goto('https://jqueryui.com/datepicker/');

    const frame1 = await page.frameLocator('.demo-frame');
    await frame1.locator('#datepicker').fill('02/16/2026');

    // selecting prev month dates
    /*await frame1.locator('#datepicker').click();
    await frame1.getByTitle('Prev').click();
    await frame1.getByText('15').click();*/

    //selecting future month dates
    /*await frame1.locator('#datepicker').click();
    await frame1.getByTitle('Next').click();
    await frame1.getByText('15').click();*/


});
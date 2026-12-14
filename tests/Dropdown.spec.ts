import {test , expect} from '@playwright/test'
 test ('selecting drop down options', async({ page }) => {

    // await page.goto('https:// www.google.com/');
    await page.goto('https://www.facebook.com/');

    await page.getByRole('button', {name : 'Create new account'}).click();

    // handling drop down by value
    await page.locator('#day').selectOption({value : '30'});

    // handling drop down by index
    await page.locator('#month').selectOption({index : 9});


    await expect(page.locator("//select[@id = 'month']/option")).toHaveText(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']);
    /*  ------------------------or --------------------------*/
    // await expect(page.locator('#month>option')).toHaveText(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']);

 });
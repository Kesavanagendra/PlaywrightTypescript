import { test, expect } from '@playwright/test';

test('KeyBoard Actions using', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', {exact : true}).first().fill('playwright by testers talk');
 
    await page.getByLabel('Search', {exact : true}).first().press('Enter');        // Enter from keyboards  

    await page.getByLabel('Search', {exact : true}).first().click();
    
    await page.getByLabel('Search', {exact : true}).first().press('Control+A');         // ctrl + A from keyboards

    
    await page.getByLabel('Search', {exact : true}).first().press('Delete');       // Delete from keyboards

    // await page.getByLabel('Search', {exact : true}).first().click();
    // await page.keyboard.press('Tab');
    // await page.keyboard.press('Enter');

});
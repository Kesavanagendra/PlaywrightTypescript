import { test, expect } from '@playwright/test';

/*
syntax example
==============
test.describe('Group name' , () =>{
    Inside we need to write the methods..
});
*/

// Grouping the few test cases
test.describe('Smoke testing', () => {

    test('Left click on link', async ({ page }) => {

        // await page.goto('https://www.google.com/');

        await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
        await page.getByLabel('Search', { exact: true }).press('Enter');

        // Left click from mouse
        await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();

        await page.waitForLoadState();

    });

    test('Double click left mouse button', async ({ page }) => {

        await page.goto('https://www.google.com/');

        await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
        await page.getByLabel('Search', { exact: true }).press('Enter');

        // Mouse left button double click
        await page.getByLabel('Search by voice').dblclick();

        await page.waitForEvent('domcontentloaded');
        // await page.waitForLoadState();

    });

});


// Grouping the few more test cases
test.describe('Regression testing', () => {

    test('Middle button click from mouse', async ({ page }) => {

        await page.goto('https://www.google.com/');

        await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
        await page.getByLabel('Search', { exact: true }).press('Enter');

        // Middle button fom mouse -> it will open in new tab
        await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click({ button: 'middle' });

    });

});







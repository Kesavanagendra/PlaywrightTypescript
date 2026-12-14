import { test, expect } from '@playwright/test';

test.beforeAll(async() => {
    console.log("Process Started....");

});

test.beforeEach(async({page}) => {
    console.log("Test case started...");
    await page.goto('https://www.google.com/');
});

test('Before After Hooks', async ({ page }) => {

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube'}).first().click();
    await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube');
    
});

test.afterEach(async() => {
    console.log("Test case Completed...");
});

test.afterAll(async() => {
    console.log("Process Completed....")

});


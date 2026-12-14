import { test, expect } from '@playwright/test';

test.beforeAll(async() => {
    console.log("Process Started....")

});

test('Before After All Hooks', async ({ page }) => {

    console.log("Test case started...");
    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube'}).first().click();

    await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube');
    console.log("Test case Completed...");

});

test.afterAll(async() => {
    console.log("Process Completed....")

});


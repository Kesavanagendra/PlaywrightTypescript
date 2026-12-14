import { test, expect } from '@playwright/test';

// we can run any script required no. of times from terminal using below cmd..If headed not given will run in headless mode.
// npx playwright test spec_filePath --repeat-each=2 --headed

test('Repetition of test case', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Left click from mouse
    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();

});



// Below is the example if we want to run only speecific test cases from spec file.
/*test.describe('Repeatig specific test case', () => {
    test.describe.configure({ repeatEach:5 });
    test('Repetition of test case', async ({ page }) => {
        await page.goto('https://www.google.com/');

        await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
        await page.getByLabel('Search', { exact: true }).press('Enter');

        // Left click from mouse
        await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();

    });

});*/



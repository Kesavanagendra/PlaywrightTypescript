import { test, expect } from '@playwright/test';

test.describe('Rerun failed test case', () => { 
    test.describe.configure({ retries: 1 });
    test('Repetition of test case', async ({ page }) => {
        await page.goto('https://www.google.com/');

        await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');

        await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();

        // await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube');
        await expect(page).toHaveTitle('Playwright by Tester Talk ✅ - YouTube');   // Intentionally make it as wrong.

    });

});


/*
- to rerun the failed test case from terminal.. need to update the value (retries: process.env.CI ? 2 : 0,)
- And then run this cmd. npx playwright test spec_filepath
- But it will re-run all the failed test cases..
- If we want to re-run only specific failed test cases above given scenario.
*/


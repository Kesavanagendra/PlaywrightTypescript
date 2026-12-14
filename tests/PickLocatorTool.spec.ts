import { test, expect } from '@playwright/test';

test('Pick Locator tool', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');

    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube'}).first().click();

    // await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube');
    await expect(page).toHaveTitle('Playwright by Tester Talk ✅ - YouTube');   // Intentionally make it as wrong.

});



/* Click on nelow icon of extension
Below Expand the playwright Tools besides the account icon.
Click on 'Pick Locator' option.. it will record the steps */


/*Similarly 'Record at cursor' as same as above.. with help of few icons we can perform validations, toBevisible */


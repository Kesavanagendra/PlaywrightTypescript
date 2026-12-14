import { test, expect } from '@playwright/test';

test('Assertions Hard and soft', async ({ page }) => {


    await page.goto('https://www.youtube.com/');

    await page.getByPlaceholder('Search').first().click();

    // Hard Asseertions
    await expect(page.getByPlaceholder('Search').first()).toBeVisible();
    await expect(page.getByPlaceholder('Search').first()).toBeEnabled();
    await expect(page.getByPlaceholder('Search').first()).toBeEmpty();
    await expect(page.getByPlaceholder('Search').first()).toBeEditable();

    await page.getByPlaceholder('Search').first().fill('playwright by testers talk');
    await page.getByPlaceholder('Search').first().press('Enter');

    await expect(page).toHaveTitle('playwright by testers talk - YouTube')

    await expect(page).toHaveURL('https://www.youtube.com/results?search_query=playwright+by+testers+talk');

    await page.keyboard.press('Control+R');

    await expect(page.getByText('Playwright by Testers Talk ✅').first()).toHaveText('Playwright by Testers Talk ✅');

    await expect(page.getByText('Playwright by Testers Talk ✅').first()).toHaveCount(1);

    // for soft Assertions..
    /*await expect.soft(page.getByPlaceholder('Search').first()).toBeVisible();
    await expect.soft(page.getByPlaceholder('Search').first()).toBeEnabled();
    await expect.soft(page.getByPlaceholder('Search').first()).toBeEmpty();
    await expect.soft(page.getByPlaceholder('Search').first()).toBeEditable();

    await page.getByPlaceholder('Search').first().fill('playwright by testers talk');
    await page.getByPlaceholder('Search').first().press('Enter');

    await expect.soft(page).toHaveTitle('playwright by testers talk - YouTube')

    await expect.soft(page).toHaveURL('https://www.youtube.com/results?search_query=playwright+by+testers+talk');

    await page.keyboard.press('Control+R');
    
    await expect.soft(page.getByText('Playwright by Testers Talk ✅').first()).toHaveText('Playwright by Testers Talk ✅');

    await expect.soft(page.getByText('Playwright by Testers Talk ✅').first()).toHaveCount(1);*/


});
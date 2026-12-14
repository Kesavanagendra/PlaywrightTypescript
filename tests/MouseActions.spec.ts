import { test, expect } from '@playwright/test';

test('Mouse Actions', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Left click from mouse
    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();
    
    // Right click from mouse
    // await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click({ button: 'right' });

    // Middle button fom mouse -> it will open in new tab
    // await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click({ button: 'middle' });

    // mouse hovering
    // await page.goto('https://www.google.com/');
    // await page.getByLabel('Search by voice').hover();

    // // Mouse left button double click
    // await page.getByLabel('Search by voice').dblclick();

});
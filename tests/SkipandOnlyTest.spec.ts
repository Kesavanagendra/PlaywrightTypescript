import { test, expect } from '@playwright/test';

test('Scenario1', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Left click from mouse
    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();

});

test.skip('Scenario2 for Skip the test case', async ({ page }) => {    // to skip the test case

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Middle button fom mouse -> it will open in new tab
    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click({ button: 'middle' });

});

// 'Only'  -- It Declares a focused test. If there are some focused tests or suites, all of them will be run but nothing else.
test.only('Scenario3 for Only run the test case', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Mouse left button double click
    await page.getByLabel('Search by voice').dblclick();

});
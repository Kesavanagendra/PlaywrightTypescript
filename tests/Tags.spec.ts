import { test, expect } from '@playwright/test';

// cmd to run tags (if headed not metion, it will run in headless mode)
// npx playwright test --grep '@tagname' --headed                           (to run specific tagname)
// npx playwright test --grep '@tagname1|@tagname2' --headed                (to run tests with tagname1 or tagname2)
// npx playwright test --grep '(?=.*@tagname1)(?=.*tagname2)' --headed      (to run tests with tagname1 And tagname2)

test('Scenario1', {tag:'@Smoke testing'}, async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Left click from mouse
    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click();

});

test('Scenario2', {tag:['@Regression testing', '@Smoke testing']}, async ({ page }) => { 

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Middle button fom mouse -> it will open in new tab
    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube' }).first().click({ button: 'middle' });

});


test('Scenario3',{tag:'@Regression testing'}, async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    // Mouse left button double click
    await page.getByLabel('Search by voice').dblclick();

});
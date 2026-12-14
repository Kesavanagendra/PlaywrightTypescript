import { test, expect } from '@playwright/test'

test('Locators script', async ({ page }) => {

    await page.goto('https://github.com/BakkappaN/');

    // getByRole (need to give the role of the req inspect element)
    await page.getByRole('link', { name: 'Sign in' }).click();
    await page.waitForTimeout(5000)
    await page.goBack({ waitUntil: 'domcontentloaded' });

    // getByLabel
    await page.getByLabel('Homepage').nth(1).click();
    await page.waitForTimeout(5000)
    await page.goBack({ waitUntil: 'domcontentloaded' });

    // getByAlt
    await page.getByAltText("View BakkappaN's full-sized avatar").click();
    await page.waitForTimeout(5000)
    await page.goBack({ waitUntil: 'domcontentloaded' });

    //getByTestId  -- Need to set attribute in playwright config -> user Ex:-testIdAttribute : 'data-tab-item'
    await page.getByTestId('repositories').first().click();
    await page.waitForTimeout(3000)

    //getByText
    await page.getByText('Sign up').click();

});

test('Locators2 script', async ({ page }) => {

    await page.goto('https://www.youtube.com/@testerstalk');

    //getByPlaceholder
    await page.getByPlaceholder('Search').click();

    //getByxpath
    await page.locator("//div[@class='yt-tab-shape__tab']").first().click();
    await page.waitForTimeout(3000);

    //getBycss
    await page.locator('.yt-tab-shape__tab').first().click();

});

test('Locators3 script', async ({ page }) => {

    await page.goto('https://www.google.com/');

    //getBytitle
    await page.getByTitle('Search').fill('youtube');
    await page.getByTitle('Search').press('Enter');

});
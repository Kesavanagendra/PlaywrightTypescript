import { test, expect } from '@playwright/test'

// Handling Alerts msg
test('Handling Alerts pop-up', async ({ page }) => {

    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    page.once('dialog', dialog => {
        console.log(`=======Dialog type is ${dialog.type()}=======`);     // It will gives the name of pop up type.
        dialog.accept();
        // dialog.dismiss();
        console.log(`popup info:- ${dialog.message()}`);  // to get the text of pop up message 
    });

    await page.getByText('See an example alert').first().click();
});


test('Handling confirm pop-up', async ({ page }) => {

    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    page.once('dialog', dialog => {
        console.log(`=======Dialog type is ${dialog.type()}=======`);     // It will gives the name of pop up type
        dialog.accept();
        // dialog.dismiss();
        console.log(`popup info:- ${dialog.message()}`);  // to get the text of pop up message
    });

    await page.getByText('See a sample confirm', { exact: true }).click();
});


test('Handling prompts pop-up', async ({ page }) => {

    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    page.once('dialog', async (dialog) => {
        console.log(`=======Dialog type is ${dialog.type()}=======`);     // It will gives the name of pop up type
        dialog.accept("Playwright");
        // dialog.dismiss();
        console.log(`popup info:- ${dialog.message()}`);  // to get the text of pop up message
    });

    await page.getByText('See a sample prompt', { exact: true }).click();
});


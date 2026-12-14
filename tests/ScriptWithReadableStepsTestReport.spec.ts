import { test, expect } from '@playwright/test';

test('Generate Readable playwright html test report', async ({ page }) => {

    await test.step('navigating tp URL', async () => {
        await page.goto('https://github.com/');
        await page.getByRole('link', { name: 'Sign in' }).click();

    });

    await test.step('Enter username & password', async () => {
        await page.getByRole('textbox', { name: 'Username or email address' }).click();
        await page.getByRole('textbox', { name: 'Username or email address' }).fill('qwerty');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('123456');

    });

    await test.step('Click on sign in button', async () => {
        await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    });

    await test.step('validate error msg', async () => {
        await expect(page.locator('#js-flash-container')).toContainText('Incorrect username or password.');
    });

});



// Below is the code to display the steps in HTML Report.. Inside this, we need to write the req code

/*await test.step('navigating tp URL', async () => {
    
});*/













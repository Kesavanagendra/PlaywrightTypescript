
import {test , expect}from '@playwright/test'

/*
- If want to set timeout globally for Test, Assertions, Actions.. we need to make configure in playwright.connfig.ts file
- timeout : 120000                          // for test case timeout
- expect : { timeout : 10000 },             // for Assertion timeout
- actionTimeout : 2000,                     // for Action timeout, But need to set these in use dataset
- globalTimeout : 1000,                     // for spec file time out. timeout for all test cases in spec file.
*/

// Timeout for test case
test('Time out for test case', async({ page }) =>{

    test.setTimeout(4000);   // If test case not finish within mention time.. test case will fail with timeout error.

    await page.goto('https://github.com/login');

    // await page.waitForTimeout(2000);     // This line makes the page to wait for specific given time before perform next action.

});


// Timeout for Assertions
test('Time out for Assertion', async({ page }) =>{

    await page.goto('https://github.com/login');
    
    await expect(page).toHaveTitle('Sign in to GitHub · GitHub' , {timeout : 1000});

});


// Timeout for Actions
test('Time out for Actions', async({ page }) =>{

    await page.goto('https://github.com/login');

    await page.locator('[id="login_field"]').fill('testers talk', {timeout : 1000});

});
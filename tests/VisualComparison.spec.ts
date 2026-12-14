import {test , expect} from '@playwright/test'

/*
- Visual comparision means, it takes the screenshot of that page or element.
- And it will store in the folder where it creates in the same path of that spec.ts file. And that foldername ends with -snapshots.
- first run it will fail as there would be no stored screenshots of that page or element.. 
even if it fail it will store screenshot, so second time it will pass as screenshot stored from first time run. 
*/

// for page visual comparison
test('Visual comparision testing', async({ page }) =>{

    await page.goto('https://github.com/login');

    await expect(page).toHaveScreenshot('GithubLoginPage.png');

});

// for element comparison
test('Visual comparision testing2', async({ page }) =>{

    await page.goto('https://github.com/login');

    // await expect(page).toHaveScreenshot('GithubLoginPage.png');

    const element = page.locator('[class="authentication-body authentication-body--with-form new-session"]');
    await expect(element).toHaveScreenshot('GithubLoginform.png');

});



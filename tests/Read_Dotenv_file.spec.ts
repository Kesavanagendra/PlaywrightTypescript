import {test , expect} from '@playwright/test'

/*
- umcomment the below details from playwright.config.ts file
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

- download the plugin/package npm install dotenv --save

- If it's first time using .env, need to create the .env file in Main folder of project.
*/

test('Read values from .env file' , async({page}) => {

    page.goto(`${process.env.URL}`);

    const frame1 = await page.frameLocator('.demo-frame');
    await expect(frame1.locator('[for="radio-1"]').first()).not.toBeChecked();
    await frame1.locator('[for="radio-1"]').first().check();

    const status = await frame1.locator('[for="radio-1"]').first().isChecked();
    expect(true).toBe(status);

    // checkbox
    await frame1.locator('[for="checkbox-1"]').click();

});
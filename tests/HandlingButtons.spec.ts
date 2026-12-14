import {test , expect} from '@playwright/test'

test('Text content' , async({page}) => {

    page.goto('https://jqueryui.com/checkboxradio/');

    const frame1 = await page.frameLocator('.demo-frame');
    await expect(frame1.locator('[for="radio-1"]').first()).not.toBeChecked();
    await frame1.locator('[for="radio-1"]').first().check();

    const status = await frame1.locator('[for="radio-1"]').first().isChecked();
    expect(true).toBe(status);

    // checkbox
    await frame1.locator('[for="checkbox-1"]').click();

});
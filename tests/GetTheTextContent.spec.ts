import {test , expect} from '@playwright/test'

test('Text content' , async({page}) => {

    page.goto('https://github.com/BakkappaN/');

    const name = await page.locator('[itemprop="name"]').innerText();
    console.log(name.trim());

    // TextContent() method returns the hidden text which was not visible on the webpage.

    const AttributeValue = await page.getByTestId('repositories').first().getAttribute('data-tab-item');
    console.log(`Attribute value is ${AttributeValue}`);
    

});
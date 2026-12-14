import {test , expect} from '@playwright/test'
 test ('selecting drop down options', async({ page }) => {

    await page.goto('https://jqueryui.com/droppable/');

    const iframe = await page.frameLocator('.demo-frame');
    const item1 = iframe.locator('#draggable').nth(0);

    const item2 = iframe.locator('#droppable').nth(0);

    item1.dragTo(item2);

    
 });
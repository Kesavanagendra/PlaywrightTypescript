import { test, expect } from '@playwright/test';

/*test('Parameterize in test case', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');

    await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube'}).first().click();
    await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube');

});*/
 
// Example 1  (Above code is modified into parameterized test)
test('Parameterize in test case', async ({ page }) => {

    const url = 'https://www.google.com/';              // declared inside test case.. so it's a Local variable. not accessible to other test case.
    const Inputtext = "Playwright by Testers Talk";  

    await page.goto(url);

    await page.getByLabel('Search', { exact: true }).fill(Inputtext);
    await page.getByLabel('Search', { exact: true }).press('Enter');

     await page.getByRole('link', { name: `${Inputtext} YouTube`}).first().click();
     await expect(page).toHaveTitle(`${Inputtext} ✅ - YouTube`);

}); 


// Example 2
const keywords = ['Playwright by Testers Talk', 'API Testing by Testers Talk'];

keywords.forEach((course) => {
    test(`Parameterize test for ${course}`, async ({ page }) => {

        console.log(`Opening link of ${course}`);
        await page.goto('https://www.google.com/');

        await page.getByLabel('Search', { exact: true }).fill(course);
        await page.getByLabel('Search', { exact: true }).press('Enter');

        await page.getByRole('link', { name: `${course} YouTube`}).first().click();
        await page.waitForLoadState();

        let pagetitle =  await page.title();
        console.log(`${pagetitle}`);


    });
});


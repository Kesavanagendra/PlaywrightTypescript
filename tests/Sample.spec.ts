import { test, expect } from '@playwright/test';
import {Homepage} from '../Selectors/CommonSelectors.json'
import { resolve } from 'node:dns';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  console.log('Test 1 completed.....');

});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  console.log('Test 2 completed.....');


});

export const stringFormat = (str: string, ...args: (string | number)[]): string =>
    str.replace(/{(\d+)}/g, (match, index) => args[index]?.toString() || "");

test('Trail test' , async({ page })=>{

  await page.goto('https://www.google.com/')
  await page.locator(stringFormat(Homepage.Searchbox)).click();
})

// Another way for waiting insted of using static waits.
/*export async function(serachbtn){

  let clicked = false;

  while (!clicked) {
    try {
      await serachbtn.click();
      clicked = true;
    }
    catch (e) {
      console.log('waiting for element to be available');
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
}*/


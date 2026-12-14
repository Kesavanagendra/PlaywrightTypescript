import { test, expect } from '@playwright/test';

test('RecordScript', async ({ page }) => {
  await page.goto('https://github.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).fill('qwerty');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.locator('#js-flash-container')).toContainText('Incorrect username or password.');

});


/* 
Click on below icon of extension
Below Expand the playwright Tools besides the account icon.
Click on 'Record new' option.. it will record the steps
*/



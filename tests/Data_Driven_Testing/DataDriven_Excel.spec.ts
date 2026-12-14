import {test , expect} from '@playwright/test'
import path from 'path'
import {readExcelFile} from '../../src/utils/Excelhelper.ts'

const testDataPath = path.join(__dirname , '../../test-data/QA/testdata.xlsx');
const records = readExcelFile(testDataPath);

for (const record of records) {
    test(`Data driven testing using CSV file in playwright ${record.Skill1}`, async({ page }) => {
        
        await page.goto('https://www.google.com/');

        await page.getByLabel('Search', { exact: true }).fill(record.Skill1);
        await page.getByLabel('Search', { exact: true }).press('Enter');

        await page.getByRole('link', { name: record.Skill1}).first().click();

        await page.waitForLoadState('domcontentloaded');
        await expect(page).toHaveTitle(`${record.Skill1}☑️ - YouTube`);

    });
}
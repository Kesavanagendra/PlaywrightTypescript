import { test, expect } from '@playwright/test'
import path, { dirname } from 'path'
import * as Excel from 'xlsx';
import { readExcelFile1 } from '../../src/utils/ReadWriteExcel.ts';

const filePath = path.join(__dirname,'../../test-data/QA/Trailtestdata.xlsx');
const { records, workbookType, sheetName} = readExcelFile1(filePath);

for (const record of records) {

    test(`Testing for cross checking ${record.Skill1}`, async ({ page }) => {
        try {
            await page.goto('https://www.google.com/');

            await page.getByLabel('Search', { exact: true }).fill(record.Skill1);
            await page.getByLabel('Search', { exact: true }).press('Enter');

            await page.getByRole('link', { name: record.Skill1 }).first().click();

            await page.waitForLoadState('domcontentloaded');
            await expect(page).toHaveTitle(`${record.Skill1}☑️ - YouTube`);
            record.status = 'Pass';
        }
        catch (error) {
                record.status = 'Fail';
                throw error;
        }

    });

}

test.afterAll(() => {
    const sheet = workbookType.Sheets[sheetName]; 
    records.forEach(value => { 
        const cellAddress = `C${value.rowIndex + 1}`; 
        sheet[cellAddress] = { t: 's', v: value.status }; 
    });
    Excel.writeFile(workbookType, filePath); 
    console.log("Excel updated with Pass/Fail ✅")
});
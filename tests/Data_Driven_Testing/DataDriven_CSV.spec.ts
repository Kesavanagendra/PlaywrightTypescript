import {test , expect} from '@playwright/test'
import {parse} from 'csv-parse/sync'
import fs from 'fs'
import path, { dirname } from 'path'

// 👉 CSV file → Read it → Convert into objects → Store in records array
// need to download the plugin npm install csv-parse

type TestRecords = {
    Skill1 : string,
    Skill2 : string
}

const records = parse(
    fs.readFileSync(path.join(__dirname, '../../test-data/QA/testdata.csv')),
    {
        columns : true,
        skip_empty_lines : true
    }
) as TestRecords[];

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


import {test , expect} from '@playwright/test'
import testData from '../../test-data/QA/testdata.json';

type TestData = {
    TestDataSet1:{
        Skill1 : string,
        Skill2 : string
    },
    TestDataSet2:{
        Skill1 : string,
        Skill2 : string 
    },
}
 
// loading imported testData into structure defined TestData interface
const typedData = testData as TestData;
for (const data in typedData) {

    //using Array[index] methods type used 
    const DataObjects = typedData[data as keyof TestData]

    test(`Data driven testing using JSON file in playwright ${DataObjects.Skill1}`, async({ page }) => {
        
        await page.goto('https://www.google.com/');

        await page.getByLabel('Search', { exact: true }).fill(DataObjects.Skill1);
        await page.getByLabel('Search', { exact: true }).press('Enter');

        await page.getByRole('link', { name: DataObjects.Skill1}).first().click();

        await page.waitForLoadState('domcontentloaded');
        await expect(page).toHaveTitle(`${DataObjects.Skill1}☑️ - YouTube`);

    });
}
    
    

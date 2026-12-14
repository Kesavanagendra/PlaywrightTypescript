import {test , expect} from '@playwright/test';

test('Working on table accessing', async({ page }) =>{

    await page.goto('http://www.uitestingplayground.com/dynamictable');
     
    const headers = await page.locator("//span[@role='columnheader']");  // getting the list of all selectors for headers
    console.log("no. of headings", headers.count);

    const headersList = await headers.allTextContents();
    console.log("Headers List", headersList);
    const column = (await headersList).indexOf('CPU');

    const row = await page.locator("//div[@role='row']").filter({hasText : 'Chrome'});

    const CPU = await row.locator("//span[@role='cell']").nth(column).allInnerTexts();
    console.log(CPU);

});


test('Working on Progress bar', async({ page }) =>{

    /*await page.goto('http://www.uitestingplayground.com/progressbar');
     
    await page.getByRole('button', {name : 'Start'}).first().click();

    while(true){
        const text = await page.locator('#progressBar').innerText();
        const value = parseInt(text.replace("%", ""));

        if(value >= 75){
            await page.getByRole('button', {name : 'Stop'}).first().click();
            break;
        }

    }*/

    
    // ======================================================================================================================
    // To perform action actions on overlapped element

    // await page.goto('http://www.uitestingplayground.com/overlapped');
    // const text = await page.getByPlaceholder('Name', { exact: true });
    // await text.scrollIntoViewIfNeeded();
    // await text.click();
    // await text.fill('Typing');


    // ======================================================================================================================
    // Animated Button.. first it will be moving after sometime, It will stable at one plac with new selector

    // await page.goto('http://www.uitestingplayground.com/animation');
    // await page.getByRole('button', { name: 'Start Animation' }).first().click();
    // while (true) {
    //     const classAtr = await page.getByRole('button', { name: 'Moving Target' }).getAttribute('class');
    //     console.log(classAtr);
    //     if (classAtr == "btn btn-primary") {
    //         await page.locator('#movingTarget').click();
    //         break;
    //     }
    // }


    // ======================================================================================================================
    // waiting for target state should be visible, enabled etc then perform the req action

    // await page.goto('http://www.uitestingplayground.com/disabledinput');
    // await page.getByRole('button' , {name : 'Enable Edit Field with 5 seconds delay'}).first().click();
    // const textfiled = await page.getByPlaceholder('Change me...').first();
    // await textfiled.waitFor();
    // await textfiled.fill('Playwright');

});




/*
Example structure
<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>John</td>
    <td>30</td>
  </tr>
</table>



// Select Rows
const rows = page.locator('table tr');
await expect(rows).toHaveCount(2);

================================================================================================================================

// Get cells in arow
const firstRowCells = page.locator('table tr').nth(1).locator('td');
await expect(firstRowCells).toHaveCount(2);

================================================================================================================================


// Access Specific Cell (Row + Column)
const cell = page.locator('table tr').nth(1).locator('td').nth(0);
await expect(cell).toHaveText('John');


================================================================================================================================

// Loop Through Table Data to print all cell values
const rows = page.locator('table tr');

for (let i = 1; i < await rows.count(); i++) {
  const cells = rows.nth(i).locator('td');
  for (let j = 0; j < await cells.count(); j++) {
    console.log(await cells.nth(j).innerText());
  }
}


================================================================================================================================


// Get Column Values.  Example - Get all values from 2nd column
const rows = page.locator('table tr');

const columnValues: string[] = [];

for (let i = 1; i < await rows.count(); i++) {
  const cell = rows.nth(i).locator('td').nth(1);
  columnValues.push(await cell.innerText());
}

console.log(columnValues);


================================================================================================================================

// Use Locator Filters (Best Practice ✅)
const row = page.locator('table tr').filter({ hasText: 'John' });
await row.locator('td').nth(1).click();


================================================================================================================================


// Using getByRole (Recommended for accessibility)
const table = page.getByRole('table');
const rows = table.getByRole('row');

const cell = rows.nth(1).getByRole('cell').nth(0);
await expect(cell).toHaveText('John');


================================================================================================================================


// Work with Header-Based Column Access (Advanced ⭐) If column order changes, map headers dynamically:
const headers = page.locator('table th');
const headerTexts = await headers.allTextContents();

const ageIndex = headerTexts.indexOf('Age');

const rows = page.locator('table tr');

for (let i = 1; i < await rows.count(); i++) {
  const ageCell = rows.nth(i).locator('td').nth(ageIndex);
  console.log(await ageCell.innerText());
}



*/
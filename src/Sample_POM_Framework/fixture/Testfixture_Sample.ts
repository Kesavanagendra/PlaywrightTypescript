import {test as base} from '@playwright/test'

export const test = base.extend<{saveLogs : void}>({
    saveLogs : [async({} , use) =>{
        console.log('Global before is running...');

        await use();  // Above lines will execute as Before All. And below given lines will execute as After all.

        console.log('Global after is running...');
    },
    {auto : true}],
});

export {expect} from '@playwright/test';
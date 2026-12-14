import {test as base} from '@playwright/test'
import { Homepage } from '../../POM_WithMultipleTestEnvironments/pages/Homepage.ts';
import { Resultspage } from '../../POM_WithMultipleTestEnvironments/pages/Resultspage.ts';
import { Playlistpage } from '../../POM_WithMultipleTestEnvironments/pages/Playlistpage.ts';

import { loadTestData } from '../../POM_WithMultipleTestEnvironments/utils/Module1JsonHelper.ts';
import { TestData } from '../../POM_WithMultipleTestEnvironments/interface/Module1TestDataInterface.ts';

export const test = base.extend<{
    saveLogs : void; 
    homeobj:Homepage; 
    resultobj:Resultspage; 
    playobj:Playlistpage;
    testDataobj:TestData; }>({
    
    saveLogs : [async({ } , use) =>{
        console.log('Global before is running...');

        await use();  

        console.log('Global after is running...');
    },
    {auto : true}],

    homeobj : async({page} , use) => {
        const homeobj = new Homepage(page);
        await use(homeobj);
        //-------or ----------
        // await use(new Homepage(page)); 
    },

    resultobj : async({page} , use) => {
        const resultobj = new Resultspage(page);
        await use(resultobj);
    },

    playobj : async({page} , use) => {
        const playobj = new Playlistpage(page);
        await use(playobj);
    },

    testDataobj : async({ }, use) => {
        const data = await loadTestData();
        await use(data);
    }


});

export {expect} from '@playwright/test';
import {test as base} from '@playwright/test'
import { Homepage } from '../../POM_FrameworkWithFixtures/pages/Homepage';
import { Resultspage } from '../../POM_FrameworkWithFixtures/pages/Resultspage';
import { Playlistpage } from '../../POM_FrameworkWithFixtures/pages/Playlistpage';

export const test = base.extend<{saveLogs : void; homeobj1:Homepage ; resultobj1:Resultspage ; playobj1:Playlistpage }>({
    
    saveLogs : [async({} , use) =>{
        console.log('Global before is running...');

        await use();  

        console.log('Global after is running...');
    },
    {auto : true}],

    homeobj1 : async({page} , use) =>{
        const homeobj1 = new Homepage(page);
        await use(homeobj1);
        //-------or ----------
        // await use(new Homepage(page)); 
    },

    resultobj1 : async({page} , use) =>{
        const resultobj1 = new Resultspage(page);
        await use(resultobj1);
    },

    playobj1 : async({page} , use) =>{
        const playobj1 = new Playlistpage(page);
        await use(playobj1);
    }


});

export {expect} from '@playwright/test';